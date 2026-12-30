// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="operationAvailability",ag="resolved",ah="$name",aj="character",ak="referenceId",al="technique",am="primaryFaction",ao="change",ap="push",aq="faction",ar="diverged",au="slice",av="$referenceId",aw="location",ax="specialization",ay="stringify",az="status",aA="core_power",aB="ultimate_slot",aC="techniques",aD="joins_faction",aE="some",aF="replace",aG="update",aH="start_day",aI="people",aJ="goes_to",aK="toLowerCase",aL="startsWith",aM="concat",aN="entries",aO="number",aP="equipped",aQ="flatMap",aR="available",aS="accessories",aT="threat_rank",aU="cannot_be_there",aV="name",aW="last_fired_day",aX=". Run Do First for the exact update().",aY="attributes",aZ="indexOf",a$="text",a_="scheduled",a0="active",a1="delete",a2="inventory",a3="test",a4="findIndex",a5="next_occurrence",a6="list",a7="Calendar",a8="captured",a9="max_stamina",bb="stamina",bc="reduce",bd="string",bf="values",bg="fileTypeSlug",bh="factionTies",bi="advancement_history",bj="level",bk="spend: ",bl="join",bm="slug",bo="trackers",bp="headline",bq="result",br="find",bu="chg: ",bv="grows",bw="sources",bx="npc_type",by="paradise",bz="master",bA="skills",bB=": ",bC="quantity",bD="Story moves",bE="Last world update turn",bF="dead",bG="forEach",bH="uncertain",bI="Dangers",bJ="soldier",bK="skill",bL=", ",bM="item",bN="Canon day ",bO="place",bP="remembered",bQ="$slug",bR=".",bS="fields",bT="source",bU="disbanded",bV="offhand",bW="split",bX="isArray",bY="items",bZ="event",b$="relationships",b_="size",b0="Next canon event",b1="rank",b2=" ",b3="Not established",b4="world_changes_applied",b5="weapon",b6="moves",b7="resource_devil_fruits",b8="label",b9="records",cb="Player faction",cc="keys",cd="faction_stance",cf="upgrade_cost",cg="toUpperCase",ch="open",ci="faction_falls",cj="cactus-island",ck="marks",cl="isPlayer",cm=" at ",co="Day ",cp=" (",cq="wait: ",cr="replaces",cu="maximum_core_power",cv="flunky",cw="summon",cx="causes",cy="Sail voyage",cz="situation",cA="Items moved",cB="|",cC="remembered_older",cD="file",cE="Event",cF=")",cG="grand line",cH=" → ",cI="not_formed",cJ="eats_fruit",cK="obligation",cL="gains_item",cM="off: ",cN="mem: ",cO="currentState",cP="travel",cQ="Quest log",cR="island",cS="new world",cT="east-blue",cU="updates",cV="Where now",cW="played",cX="conflicts",cY="person",cZ="Character",c$="current",c_="history",c0="scale",c1="due",c2="until",c3="threat_level",c4="edition",c5="Canon day",c6="GM only. ",c7="refused",c8="-",c9="start",db="Location",dc="Deckhand",dd="game",df="instead",dg="defeated",dh="threatLevel",di="bond",dj="faction_status",dk="changed",dl=" is now ",dm="civilian",dp="go: ",dq="days_remaining",dr="is dead",du="Dormant",dv="ended_by",dw="source_mastery",dx="other_faction",dy="equip",dz="flaw_files",dA="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,b2).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[ay](a))},f=(game,e)=>u(game,ck,e),h=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[ck]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aG]({[e]:s})}(game,ck,e,t),p=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,m=e=>(e||[])[aQ](e=>String(e)[bW](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[a3](e),weight:t[bc]((e,t)=>e+Math.abs(t[2]),p[a3](e)&&!/^Day \d+: fought /[a3](e)?3:0)}})
function g(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=m(n[au](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[a$])[bl]("; ")
for(;t()[ab]>600&&e[1]?.dated;)e.splice(e[aZ](e[ac](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[au](0,600),...n[au](2)]}return n}const w=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cB+s)[ab]>160?(n[ap](e+a),a=s):a=a?a+cB+s:s
return a&&n[ap](e+a),n},y=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],v=/^(chg|spend|mem|go|off): /,b=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),_=y.slice(1,5),k="Next canon event",$="what changed",x="travels with the player",S=" Write what happened in outcome.",j=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,q={Igaram:"Mr. 8"},O=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],C=e=>e&&(e[ak]||e[av]),M=t=>e(t||"")[bW](c8).map(e=>e[au](0,1)[cg]()+e[au](1))[bl](b2),N=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[a3](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a3](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a3](t)?t[aF](/#[0-9a-f]+$/i,"")[bW](c8)[ac](Boolean).map(e=>e[0][cg]()+e[au](1))[bl](b2):e},I=(e,t)=>{const n=String(e??"")[aF](/\s+/g,b2).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},T=I,D=["place","island","sea","world"]
function A(e,t,n){const a="["+(D[ad](n)?n:bO)+"] "+String(t??"")[aF](/\s+/g,b2).trim()[au](0,180),s=(e[bP]||[])[au](),i=(e[cC]||[])[au]()
if(s[aM](i)[aE](e=>String(e)[aK]()===a[aK]()))return null
for(s[ap](a);s[ab]>8;)i[ap](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let E={}
async function F(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return E=t?JSON.parse(t[1]):{},E}const z=e=>String(e??"")[aK]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,c8)[aF](/^-|-$/g,""),W=e=>{const t=z(e)
return E[t]||t},L=z,R=e=>e&&Array[bX](e[cx])&&e[cx][ab]?e[cx].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=W(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aL](n+c8)||a[ad](c8+n)||n[aL](a+c8))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ap]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ac](e=>e.last>=(n||0))
return r[br](t=>e[au](t[c9],t.last+1)[aE](e=>/arriv/i[a3](e[0])))||r[0]||i[i[ab]-1]}const P=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,J=e=>[e[am],e[aq]][aM](e[bh]||[])[aE](e=>P[a3](e?.[bm]||(bd==typeof e?e[bW]("#")[0]:""))),U=e=>e&&e[bQ]&&e[av]?e[bQ]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,f=i[4*o+r%4],h=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(h<<f|h>>>32-f)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bl](""))[bl]("")}(e[av])[au](0,8):null,G={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Straw Hats' path only. Default: the island's saga."},island:{type:"string",optional:true,description:"The island when docked. Default: scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[bf](t||{})[aE](e=>null!=e))return a
const s=JSON[ay](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+bR+i,o=game.currentTurn,l=await d(game,!0),c=l[ck]?.["Bare runs"],u=c?.t===o?c.s:{},f=u[e]===r,h="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(h)
return await l[aG]({marks:{...l[ck],"Bare runs":{t:o,s:{...u,[e]:r+(f?"!":"")}}}}),f?{...a,tell_them:h}:a}(game,"nextCanonEvent",c,async()=>{let{today:p,day:m,saga:D,island:z,leaving:P,left:H,happened:V,diverged:Z,reviewed:K,instead:Q,timing:ee,world_update_turn:te,ms:ne}=c,ae=ne?20:null!=te?24:28,se=ne?64:96
const ie={today:p??m,island:z,saga:D,leaving:P,left:H,world_update_turn:te},re=[...Object[bf]({...ie,today:p}),m,V,Z,Q,K].every(e=>null==e),oe=Date.now(),le=()=>Date.now()-oe>(ne||2e3)
let ce=0,de=0
const ue=e=>ce+e+de<=se
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[av]||e[ak]
if(s)a.add(s)
else for(const s of Array[bX](e)?e:Object[bf](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bX](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b_]}
game={currentState:e[cO],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{ce++
const s=await a.get(e,t)
return ce+=n(s,t),s},getMany:async(e,t)=>{ce+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)ce+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const fe=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bO]?.[cD]?.[ak]&&(await f(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,fe))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=b(e.content,"json"),i=b(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||!i[bY][ab]||!i.films||4!==t[ab]||4!==s(t.map(e=>e[2]))[b_]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||bd==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=y[aQ](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const he=await async function(game,e){const t=e[aI][br](e=>e[cl]),n=G[t?.[cD]?.[ak]]
if(!n||e[cP]||e[bo][aE](e=>"Valor combat"===e[aV]))return null
const[a,s,i,r=db]=n,o=(t,n)=>e[bo][br](e=>e[aV]===t)?.[bS][br](e=>e[b8]===n),l="Set the opening in "+a+cm+s+" with "+i+aX,c=o("Do first","Now")?.[a$],d="Place "+t[aV]+cm+s+" in "+a+aX,u=c===l||c===d,f="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bO]?.[cD]?.[ak]
if(!u&&(game.currentTurn>1||!o(cQ,"Main quest")?.[bY]?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a$]&&(!e.state||ch===e.state))))return null
if("Not set"!==o(cQ,"Current season")?.[a$]||"No season planned."!==o("Episode","Question")?.[a$]||b3!==o(b0,cE)?.[a$])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bO]?.[cD]?.[ak]!==h[av]
if(p&&!f)return null
const m=e[aI][br](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cD]?.[ak]),g=dc===i?null:await game.files("Character").get(i)
if(!g&&dc!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+bR}
const w=e[aI][aE](e=>g?e[cD]?.[ak]===g[av]:e[aV]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[ap]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aI,m[aV]),p&&b("set",bO,U(h)),!p&&w||b("add",aI,{...g?{id:U(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aV]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:dd,fields:[{kind:a$,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+cm+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[ay]({edits:v})+cF}}(game,fe)
if(he)return he
const pe=!fe[cP]&&fe[bo][br](e=>"Sail confirmation"===e[aV]),me=pe?.[bS]?.[0]?.[a$],ge=/^Starting /[a3](me)
if(pe&&!ge&&(P||H||(V||[])[aE](e=>/departure from/i[a3](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const we=ge&&!H&&null==te&&(P||V||Z||Q||K)&&await(game=>u(game,"jobs",cy))(game),ye=we?.departure&&!we.started
ye&&(ie[cR]=z=we.port||z,ie.leaving=P=!0),P&&(ee=null)
const ve=fe[bO]?.[aV]||"",be=fe[cP]?.from
z=N(z),o[aE](e=>e[2]&&e[2]===W(z||ve||be))||await F(game)
const _e=fe[bo],ke=/\d+/.exec(p??m??fe.time?.day??/\bday\s+(\d+)/i.exec(fe.time?.[b8]||fe.time)?.[1])
if(!ke)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
ie.today=p=t(ke[0]),ee&&(ee=I(ee,150))
const $e=e=>W(N(e)),xe=(e,t)=>!!e&&!!t&&(e===t||e[aL](t+c8)||t[aL](e+c8)),Se=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aL](t[2]+c8))
z||=[P&&be,ve,!ve&&be][br](e=>e&&o[aE](t=>Se($e(e),t)))||""
const je=_e[br](e=>"On Ship"===e[aV]),qe=je?.[bS][br](e=>b9===e.kind&&"Current Sea"===e[b8]),Oe=e(qe?.[aN]?.[0]?.ref?.[aV]||""),Ce=Oe[aK]()
if(!H&&D){const e=Ce[ad](cS),t=e||Ce[ad](cG)||Ce[ad](by),n=(e,t,n)=>new Error("The crew is in "+Oe+bB+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cT===D&&t)throw n("the East Blue saga",by,cT)
if(_[ad](D)&&e)throw n(D,"fish-man-island",D)}if(!D&&z){let e=1e9
for(const t of y)for(const n of r[t]||[])Se($e(z),n)&&Math.abs(n[1]-p)<e&&(e=Math.abs(n[1]-p),D=t)}const Me=_e[br](e=>b0===e[aV]),Ne=(e,t=a6)=>Me?.[bS][br](n=>n.kind===t&&n[b8]===e),Ie=t=>(t?.[bY]||[]).map(t=>e(t[a$]||"")),Te=Ie(Ne(a7)),De=e=>Te[ac](t=>t[aL](e))[aQ](t=>t[au](e[ab])[bW](cB))[ac](Boolean),Ae=s(De(bu)),Ee=e=>(e?.world_changes||[])[ac](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aH]<=n&&(ci===t[ao]&&i===a+"-pirates"&&t[aq]?.[bm]===i&&e[aH]===n||t[aj]?.[bm]===a&&(aD===t[ao]&&t[aq]?.[bm]===s||aJ===t[ao]&&"crew"===t.to)))),Fe=e=>Ee(e)[ac](t=>ar===ct(e)?Lt[e[ah]]&&bv===t[ao]&&!j[a3](t[aj]?.[bm]):aJ!==t[ao]),ze=[],We=t=>![$,""][ad](e(t.outcome||"")[aK]()[aF](/^\s+|[\s.!?]+$/g,"")),Le=s((Q||[])[ac](e=>e[bZ]&&!We(e)).map(e=>e[bZ])),Re=[...(Q||[])[ac](e=>e[bZ]&&We(e)).map(e=>({name:e[bZ],to:ar,result:T(e.outcome,400),updates:e[cU]||[]})),...(V||[]).map(e=>({name:e,to:ag})),...(Z||[]).map(e=>({name:e,to:ar}))]
if(!ne){const e=await scripts.otherShips({calendar:JSON[ay]({stay:{island:z,leaving:!(!P&&!H)}})})
se-=e.looks,ae-=e.saves}const Be=await f(game,cV)||{},Pe=Be[bF]||{},Je=e=>o[a4](t=>t[0]===e),Ue=[],Ge=[],He=[],Ve=s(),Ze=new Map,Ke=[],Qe=new Map,Ye=new Map,Xe=s(),et=s(),tt=s(),nt=async e=>{const t=[...s(e[ac](e=>!Ye.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bG]((t,n)=>Ye.set(t,e[n]||null))}return e.map(e=>Ye.get(e)||null)},at=e=>e?.[cx]?.[aE](e=>e[az]&&"intact"!==e[az]),st=[],it=[]
let rt=0
const ot=e=>game.files("Character").get(e),lt=e=>game.files("Faction").get(e),ct=e=>Ze.get(e[ah])||e[az],dt=async(e,t)=>{await e[aG]({status:ag,last_fired_day:t}),rt++,Ze.set(e[ah],ag),Qe.set(e[ah],t),Xe.add(e[ah])},ut=async(e,t)=>Xe[b_]>=16||rt>=(Qn?14:21)?(Kn[ap](e[ah]),!1):await bn(e,t,!1,Qn?37:25)&&!await dt(e,t),ft=(e=>e[aI][ac](e=>e[cl]).map(e=>({name:e[aV],referenceId:C(e[cD]),player:1}))[aM](e[bo][ac](e=>"Party"===e[aV])[aQ](e=>e[bS]||[])[ac](e=>b9===e.kind&&cb!==e[b8])[aQ](e=>(e[aN]||[]).map(e=>e.ref)[ac](Boolean))))(fe),ht=ft.map(e=>e[aV])[ac](Boolean),pt=ht[aE](e=>j[a3](e)),mt=(e,t)=>{const n=C(e)||C(e?.[cD])
return n?n===C(t):L(e?.[aV])===t[bm]},gt=fe[bo][aQ](e=>/^(Split Party|Guests aboard)$/[a3](e[aV])&&e[bS]||[])[aQ](e=>e[aN]||[]).map(e=>e.ref)[ac](Boolean),wt=e=>[...ft,...gt][aE](t=>mt(t,e)),yt=fe[bo][br](e=>"Party"===e[aV])?.[bS]?.[br](e=>cb===e[b8])?.[aN]?.[0]?.ref,vt=yt&&!/^straw hat/i[a3](yt[aV])?await lt(C(yt)||C(yt[cD])||yt[aV]):null,bt=vt?.treasury_closed&&!fe[aI][aE](e=>e[cl]&&e[cD]&&C(e[cD])===C(vt.boss)),_t=e=>vt&&!bt&&e?.[am]&&mt(yt,e[am]),kt=Be[cW]=[...s([...Be[cW]||[],...!ne&&V||[]])][au](-12)
kt[ab]||delete Be[cW]
const $t=(e,t,n)=>Pe[e]||[t?.vital_status,t?.[af]][ad](bF)?dr:/^(captured|neutralized)$/[a3](t?.[af])&&t[af]!==i.base[C(n)]?.[2]?"is "+t[af]:n&&(wt(n)||_t(t))?x:"",xt=(e,t)=>{const n=t&&!mn(e)[aE](e=>C(e)===C(t))&&$t(t[ah],t,t)
return dr!==n&&kt[ad](e[ah])?"":n},St=[],jt=[]
for(const e of Le)St[ap]("Not ruled: "+e+bR+S)
const qt=Ne(cE,a$)?.[a$],Ot=e=>Te[br](t=>t[aL](e+bB))?.[au](e[ab]+2),Ct=Ot(c9),Mt=!Me||!qt||b3===qt,Nt=/^\d+$/[a3](Ct)?t(Ct):Mt?p:0,It=z||ve||be||"",Tt=e=>{const t=W(e)
return"arlong-park"===t?"conomi-archipelago":t},Dt=e=>Tt(o[Je(e[ah])]?.[2]||e[aw]?.[bm]||e[aw]?.[bQ]||e[aw]?.[aV]||(bd==typeof e[aw]?e[aw]:"")),At=[It,ve][ac](Boolean).map(Tt),Et=e=>At[aE](t=>xe(t,e)),Ft=JSON[ay](Be),zt=Be.states||{},Wt=Be.review||{},Lt=Be[df]||{},Rt=s([...fe[aI].map(e=>e[cD]),...ft].map(C)[ac](Boolean)),Bt=e=>Rt.has(C(e))||ht[aE](t=>L(t)===(e[bQ]||e[bm])),Pt=e=>(i.needs[Je(e)]||[]).map(e=>o[e][0]),Jt=Be[cX]||{},Ut=e=>{en.add(e),an()},Gt=e=>{en.has(e)||(St[ap]("Missing World Event: "+e),Ut(e))},Ht=e=>en.has(e[ah])||Vt&&"*"!==(o[Je(e[ah])]?.[3]||"*")||Et(Dt(e)),Vt=Be.hat,Zt=Be.freed,Kt=s(),Qt=s(),Yt=e=>e[1]<=p&&e[1]>=Nt
if(delete Be.freed,Vt){const e=async e=>(await nt(e[ac](e=>e[1]>=Nt).map(e=>e[0])))[aE](e=>/^(scheduled|active)$/[a3](e?.[az]))
for(const t of Be[ch]||[]){const n=o[ac](e=>e[3]===t&&Yt(e))
if(await e(n))for(const e of n)Kt.add(e[0])}for(const t of o)"*"===t[3]&&Yt(t)&&!await e(Pt(t[0]).map(e=>o[Je(e)]))&&Qt.add(t[0])}const Xt=e=>{const t=Vt&&o[Je(e)]
return!!t?.[3]&&Yt(t)&&!Kt.has(e)&&!Qt.has(e)}
for(const e of Object[cc](Wt))Xt(e)&&delete Wt[e]
const en=s((Be.local||[])[ac](e=>!Xt(e))),tn=Be.passengers||{},nn=s(),an=()=>{nn.clear()
for(const e of Object[cc](Wt))nn.add(e)
for(let e=-1;e!==nn[b_];){e=nn[b_]
for(const[e,t]of Object[aN](i.needs))!Xt(o[e][0])&&t[aE](e=>en.has(o[e][0])||nn.has(o[e][0]))&&nn.add(o[e][0])}}
an()
const sn=new Map,rn=new Map,on=[],ln=s(),cn=s(),dn=new Map
let un=!1
const fn=e=>st[aE](t=>t[aV]===e&&ag===t.to)?2:Xe.has(e)?1:0,hn=()=>i[bY][aE](([e])=>2===fn(e)&&Xe.has(e)),pn=e=>C(e)&&aj===e[bg],mn=e=>[...new Map([e.subject,...e.requires_people||[]][ac](pn).map(e=>[C(e),e]))[bf]()],gn=async(e,t)=>{t<40&&hn()&&(t=52)
const n=o[Je(e[ah])],a=new Map,s=new Map,r=i.outcomes[e[ah]]||{}
for(const t of[...mn(e),...(e.cast||[])[ac](e=>r[e[bm]]),...Ee(e)[aQ](e=>b1===e[ao]?[]:[e[aj],e[cY]])])pn(t)&&a.set(C(t),t)
for(const t of[n?.[2],...Ee(e).map(e=>L(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:aw})}aw===e[aw]?.[bg]&&s.set(C(e[aw]),e[aw])
const l=[...a[cc](),...s[cc]()]
if(!ue(t+l[ac](e=>!sn.has(e))[ab])||le())return null
for(const[e,t]of[[cZ,a],[db,s]]){const n=[...t[bf]()][ac](e=>!sn.has(C(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>sn.set(C(n[t]),e))}return l.map(e=>[sn.get(e),s.has(e),e,(a.get(e)||s.get(e))[bm]])},wn=e=>/ - (Departure|Straw Hats depart) /[a3](e),yn=(e,t)=>{const n=_e[br](e=>"Split Party"===e[aV])?.[bS][aQ](e=>e[aN]||[])[ac](e=>!e[bS]?.[aE](e=>"Whereabouts & Task"===e[b8]&&/^with the party/i[a3](e[a$]))),a=mn(e)[ac](e=>j[a3](e?.[bm])),s=e=>ft[aE](t=>mt(t,e)),i=t&&a[aE](s)
return a.map(e=>[C(e),s(e)||!!i&&fe[aI][aE](t=>"ally"===t.side&&mt(t,e)),!!n?.[aE](t=>mt(t.ref,e))])},vn=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),bn=async(e,t,n,a,s,r,c=0)=>{const d=e[ah],u=Je(d),f=Pt(d),h=n&&!t&&!r&&!Wt[d],m=h?[]:f[ac](e=>en.has(e)||nn.has(e)),g=e=>(n&&(jt[ap](...e),St[ap](d+" waits. Rule first on "+e[bl](" and ")+bR)),!1)
if(m[ab])return g(m)
if(c&&e[aH]>p)return St[ap](d+" comes first. If both happened, send both."),!1
if(!h&&f[aE](e=>ln.has(e)))return ln.add(d),!1
if((n&&t||c)&&f[ab]){if(!ue(a+f[ac](e=>!Ye.has(e))[ab]))return ln.add(d),!1
for(const[e,t]of(await nt(f))[aN]()){if(!t)return Gt(f[e]),!1
if(!Ze.has(t[ah])&&!Xt(t[ah])&&[a_,a0][ad](t[az])&&!await bn(t,null,!1,a,!1,null,c+1))return ln.has(t[ah])?(ln.add(d),!1):g([t[ah]])}}if(c>1&&e[aH]<Nt&&!at(e)&&!f[aE](e=>Lt[e]))return!0
const y=wn(d)
let v
if(y&&(v=yn(e,n),t&&(n||s||e[aH]>=Nt)&&vn(v)))return St[ap](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Ut(d),!!s
const b=Be[bH]?.[ad](d)?f[ac](e=>!Ye.has(e)):[]
if(!ue(a+b[ab]))return s||ln.add(d),!1
await nt(b)
const _=await gn(e,a)
if(!_)return s||ln.add(d),!1
const k=f[ac](e=>Lt[e]||ar===(Ze.get(e)||Ye.get(e)?.[az])).map(e=>e+cH+(Lt[e]||"did not happen"))
y&&(n&&t||Wt[d])&&(e[aH]>p||Et(Dt(e)))&&k[ap]((e[aH]>p?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const $=[],S=[],q={people:[],places:[],names:{}},O=Ee(e),N=fe[bO]?.[aV],I={people:[],places:[],names:{}},D=o[u]?.[2],A=N&&D&&!Kt.has(d)&&!xe($e(N),$e(D))
for(const[a,c,f,h]of _){const m=i.base[f],g=mn(e)[aE](e=>C(e)===f)
if(!a||!m){!a&&g||k[ap](h+" needs a live record check")
continue}const w=c?cO:cz,y=a[w]||"",v=l(y),b=zt[f],_=[],E=v!==(b?b[0]:m[0]),F=!c&&$t(a[ah],a,a),z=!c&&xt(e,a),W=E&&!c&&!s&&(Be.noted?.[f]?.[0]!==v||Be.noted[f][1]===u)&&!j[a3](a[bQ]);(W||z&&O[aE](e=>aJ===e[ao]&&C(e[aj])===f))&&(q[aI][ap](f),q.names[f]=a[ah],W&&((Be.noted||={})[f]=[v,u]))
const L=s||c||g&&F!==x&&(F||A&&Bt(a))
!c&&A&&Bt(a)&&(n||e[aH]>=p||!ht[ad](a[ah]))&&_[ap]("Here in "+N+", away from "+M(D)),E&&_[ap](y||w+" cleared"),s&&Be.at[f]?.[1]>u&&_[ap]("Later confirmed stop at "+Be.at[f][0]),(a[af]||aR)!==(b?.[2]||m[2])&&_[ap](a[af]||aR),L&&_[ab]&&!s&&(c?I.places[ap](h):(I[aI][ap](f),I.names[f]=a[ah])),l(a.notes)!==m[1]&&_[ap](a.notes||"Notes cleared"),(a[am]?.[bm]||"")!==(b?.[3]??m[3])&&_[ap](a[am]?.[bm]||"faction changed")
const R=c?[...a[cC]||[],...a[bP]||[],a.placeMemoryState]:(a[b$]||[])[aQ](e=>[e[c$],...e[c_]||[],...e.told||[]])
for(const e of R.reverse())!e||m[ad](l(e))||Be.printed?.[ad](l(e))||_[ap](e)
L&&_[ab]&&k[ap](a[ah]+" — "+_[bl](" / "))
const B=O[br](e=>C(e[aj])===f&&aJ===e[ao]&&/^with /[a3](e.to))
if(B&&n&&t&&N&&D&&!A&&!_[ab]&&Bt(a)&&!ht[ad](a[ah])&&S[ap]([f,[B.to,u]]),!t&&!r||E||z||!c&&(Bt(a)||Pe[a[ah]])||b&&b[1]>=u||(t||p)<=Be.joinDay?.[f]||s&&(b||_[ab]))continue
const P=O[ac](e=>C(e[aj])===f),J=P[br](e=>[bF,dg,a8][ad](e[ao])),U=P[br](e=>aJ===e[ao])?.to,G=P[br](e=>aD===e[ao])
let H=i.outcomes[d]?.[h]
J&&(H=J[ao]+(J.whereabouts?". "+J.whereabouts:bR)),H||!c||!e[bp]||f!==C(e[aw])&&h!==o[u]?.[2]||(H=e[bp]),!H&&U&&(H="crew"===U?"Travels with the Straw Hats.":"gone"===U?"Out of reach.":/^with |^At sea:/[a3](U)?"Travels "+U[aF](/^At sea: /,"at sea in ")+bR:"At "+U+bR),!H&&G&&(H="Now with the "+M(G[aq][bm])+bR),r&&(H=r[br](e=>e[aV]===a[ah])?.[a$]),H&&$[ap]({f:a,id:f,field:w,i:u,alternate:!!r,text:T((co+(t||p)+(J&&!r?bB:". ")+H)[bW](/\s+/)[au](0,50)[bl](b2),480)})}if(s&&k[ab])return St[ap](d+". Check the live records. "+T(k[bl](" / "),340)),!0
const E=Ht(e),F=mn(e),z=[],W=F.map(t=>{const n=sn.get(C(t)),a=n?.[ah]||t[bm],s=n&&e[aH]>=Nt?$t(a,n,t):""
return!s||E&&s==x||z[ap](a+b2+s),a+cp+(n?s||"free":"broken link")+"): "+T(n?.[cz],140)}),L=E&&F[aE](wt),R=z[bl]("; ")
if(!s&&(k[ab]||R||Wt[d])){if(I[aI][ab]||I.places[ab]?Jt[d]=I:delete Jt[d],h)return!0
const t=[...f,...(e[cx]||[]).map(e=>e.condition+cp+e[az]+cF)],a=l(JSON[ay]([d,k,t,e.description,O,R,...v||[]]))
if(!n||Wt[d]!==a||!K?.[ad](a)){if(n||Wt[d]!==a||(un||Le.has(d))&&!on[aE](e=>e[bZ]===d)){if(on[ab]>=3)return n&&ln.add(d),!1
delete Wt[d],on[ap]({event:d,reviewed:a,proposed:T(e.description,320),people:W[au](0,6),...R&&{cannot_be_there:R},requires:t[au](0,6).map(e=>T(e,220)),changed:k[au](0,6).map(e=>T(e,380))}),Wt[d]=a,an(),E&&dn.set(d,L)}return!1}}if(c&&(at(e)||e[aH]>=Nt&&Ht(e)))return Ut(d),!1
if(rt+$[ac](e=>!rn.has(e.id))[ab]>20)return ln.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Fe(e)[ab]>0&&!e[b4])(e)&&!Ae.has(e[ah])&&(w(bu,[...Ae,e[ah]])[ab]>2||(Ae.add(e[ah]),0))))(e))return ln.add(d),!1
if((n&&en[a1](d)||Wt[d])&&(delete Wt[d],an()),h&&q[aI][ab]&&(Jt[d]=q),t&&!s){q[aI][ab]?Jt[d]=q:delete Jt[d]
for(const[e,t]of Object[aN](Jt))Je(e)<u&&(t[aI]=t[aI][ac](e=>!O[aE](t=>C(t[aj])===e&&[aJ,aD][ad](t[ao]))||(delete t.names[e],!1)),t[aI][ab]||t.places[ab]||delete Jt[e])}if(!k[ab])for(const[e,t]of S)tn[e]=t
cn.add(d)
for(const e of $)(!rn.has(e.id)||rn.get(e.id).i<u)&&(rn.has(e.id)||rt++,rn.set(e.id,e))
return!0},_n=s([...Le,...Re[ac](e=>ag!==e.to).map(e=>e[aV]),...Object[cc](Wt),...Object[cc](Be.ruled||{})]),kn=s(Re[ac](e=>ag===e.to).map(e=>e[aV])),$n=async e=>e&&e[aH]<=p&&!at(e)&&!(wn(e[ah])&&vn(yn(e,!0)))&&!!await gn(e,se-39)&&!mn(e)[aE](t=>{const n=sn.get(C(t)),a=n&&$t(n[ah],n,t)
return a&&!(a==x&&Ht(e))})
for(const e of[...kn]){const t=[e]
for(const n of t){const a=Pt(n)[ac](e=>!kn.has(e)&&!t[ad](e)&&(en.has(e)||nn.has(e)))
if(a[aE](e=>_n.has(e))||(a[ab]||n!==e)&&!await $n((await nt([n]))[0])){t[ab]=0
break}t[ap](...a)}for(const e of t)kn.has(e)||(kn.add(e),Re[ap]({name:e,to:ag}))}if(Re.sort((e,t)=>Je(e[aV])-Je(t[aV])),st[ap](...Re[au](0,16)),it[ap](...Re[au](16)),st[ab]){const t=await nt(st.map(e=>e[aV]))
for(let n=0;n<st[ab];n++){const a=t[n],s=st[n]
if(a)if(et.add(a[ah]),Be.ruled&&delete Be.ruled[a[ah]],Je(a[ah])<0&&a.world_changes?.[aE](e=>aD===e[ao]))St[ap]("Use World Update with recruit for "+a[ah]+bR)
else if(ag!==a[az]&&ar!==a[az]||a[az]===s.to){if(!Ze.has(a[ah]))if(a[az]===s.to||await bn(a,ag===s.to?p:null,!0,se-39,!1,s[cU])){if(Ze.set(a[ah],s.to),Ye.set(a[ah],a),Ye.set(s[aV],a),a[az]!==s.to&&(ag===s.to&&e(a[bp]||"").trim()&&Ke[ap](a),s[bq]&&(Lt[a[ah]]=s[bq]),await a[aG](ag===s.to?{status:ag,last_fired_day:p}:{status:ar,...s[bq]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+p+". "+s[bq]}:{}}),ag===s.to?(Qe.set(a[ah],p),Xe.add(a[ah])):Ve.add(a[ah]),rt++,Ue[ap](a[ah]+bB+s.to),s[bq])){const e=[...mn(a),...Ee(a)[ac](e=>aJ===e[ao]).map(e=>e[aj])].map(e=>sn.get(C(e))?.[ah])[aM]((s[bq].match(new RegExp(j[bT]+"(?! (?:family|house))","gi"))||[]).map(e=>e[0][cg]()+e[au](1)[aK]()))
for(const t of e)!t||ht[ad](t)||fe[aI][aE](e=>e[cl]&&e[aV]===t)||[...rn[bf]()][aE](e=>e.f[ah]===t)||tt.add(t)}}else s[bq]&&((Be.ruled||={})[a[ah]]={outcome:s[bq],updates:s[cU]}),ln.has(a[ah])&&ze[ap](s)}else He[ap](a[ah]+" is already "+a[az])
else Ge[ap](s[aV])}}if(Le[b_])for(const e of await nt([...Le][au](0,3)))e&&await bn(e,null,!1,50)
const xn=[],Sn=D?r[D]:null
let jn=null
if(pt&&Sn){const e=Sn[a4](e=>e[1]>=p),t=e<0?Sn[ab]:e
jn=B(Sn,It,n(0,t-(P?1:0)))
const a=ve?B(Sn,ve,n(0,t)):null
P||null==te||!z||!jn||a&&a[c9]===jn[c9]||(P=!0,jn=B(Sn,It,n(0,t-1)))}const qn=Ot("scan")
let On=qn&&!Zt?n(0,Je(qn)):0
"end"!==qn||Zt||(On=o[ab])
for(const e of Be.wait||[])!nn.has(e)&&!en.has(e)&&!Xt(e)&&Je(e)>=0&&(!Be[bH]?.[ad](e)||o[Je(e)][1]<=p&&!Te[ad](cq+e))&&(On=a(On,Je(e)))
const Cn=[...s([...Te[ac](e=>e[aL](cq)).map(e=>e[au](6)),...en])][ac](e=>Je(e)>=0&&!Xt(e)),Mn=[]
let Nn=On
for(;Nn<o[ab]&&o[Nn][1]<=p&&Mn[ab]<(hn()||Be.thin?7:16);Nn++)Xt(o[Nn][0])||Mn[ap](o[Nn])
for(const e of o)Qt.has(e[0])&&!Mn[ad](e)&&Mn[ap](e)
const In=o[a4](e=>e[1]>p),Tn=Ot("ahead"),Dn=Tn?Je(Tn):-1,An=In<0?-1:n(In,Dn>=0&&o[Dn][1]>p?Dn:In)
let En=An<0?[]:o[au](An,An+8)
const Fn=Cn.map(e=>o[Je(e)]),zn=[...o[ac](e=>Kt.has(e[0])),...jn?Sn[au](jn[c9],jn.last+1)[ac](e=>!Xt(e[0])&&!Kt.has(e[0])):[]],Wn=s(zn.map(e=>e[0]))
for(const e of Ve)delete Wt[e],en[a1](e)
an()
const Ln=[...new Map([...Fn,...Mn,...En,...zn].map(e=>[e[0],e]))[bf]()],Rn=Ln.map(e=>e[0]),Bn=Rn[ab]?await nt(Rn):[],Pn=new Map(Rn.map((e,t)=>[e,Bn[t]])),Jn=e=>{const t=Pn.get(e),n=t&&ct(t)
return a_===n||a0===n}
for(let e=1;e<(Be.thin?1:3)&&An>=0&&!(En[ac](e=>Jn(e[0]))[ab]>=5);e++){const e=o[au](An+En[ab],An+En[ab]+8)
if(!e[ab])break
const t=await nt(e.map(e=>e[0]))
e[bG]((e,n)=>Pn.set(e[0],t[n])),En=En[aM](e)
for(const t of e)Ln[ad](t)||Ln[ap](t)}Ln.sort((e,t)=>Je(e[0])-Je(t[0]))
const Un=Ln.map(e=>Pn.get(e[0])),Gn=e=>Jn(Ln[e]?.[0]),Hn=[cj,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ad](L(ve))?ve:It,Vn=cj===L(Hn),Zn=i[bY][ac](([e,t])=>!Xt(e)&&t<=p||Ye.has(e)).map(e=>e[0])
await nt([...Ae,...Zn])
const Kn=[],Qn=pt&&!H&&!Vn&&Ln[aE](([e],t)=>Gn(t)&&Wn.has(e)&&/ - Arrival (at|in) /[a3](e))
for(let e=0;e<Ln[ab];e++){const t=Un[e],[n,a]=Ln[e]
if(!t&&a<=p&&Gt(n),Gn(e)&&!ln.has(n)&&!nn.has(n))if(a<=p&&at(t))await bn(t,null,!1,25)&&Ut(n)
else if(a<Nt&&!Wn.has(n)&&!en.has(n))await ut(t,a)
else if(pt&&!H&&!Vn&&Wn.has(n)&&/ - Arrival (at|in) /[a3](n)){if(!await bn(t,p,!1,25))continue
await dt(t,p),Ue[ap](t[ah]+": resolved (the crew reached it)")}else(a<=p||(P||H)&&Wn.has(n))&&await bn(t,null,!1,25)&&a<=p&&Ht(t)&&Ut(n)}const Yn=e=>nn.has(e)||ln.has(e),Xn=[]
if(pt&&(P||H))for(let e=0;e<Ln[ab];e++)Gn(e)&&!Yn(Ln[e][0])&&Wn.has(Ln[e][0])&&Xn[ap]({name:Ln[e][0],day:Ln[e][1],causes:R(Un[e])})
const ea=s(Xn.map(e=>e[aV])),ta=It?Tt(It):"",na=e=>{const t=Tt(e)
return xe(ta,t)},aa=!!z&&!P&&!H,sa=[],ia=[]
for(let t=0;t<Ln[ab];t++){const[n,a]=Ln[t],s=at(Un[t])
if(!Gn(t)||Yn(n)||a>p||a<Nt&&!s&&!en.has(n)||ea.has(n))continue
const i=Un[t]&&Un[t].danger
if(i&&i.id&&cR===i[c0]&&c1===(i.starts||c1)&&aa&&e(i.where||"")[bW]("+")[aE](na)&&!s){sa[ap]({name:n,day:a})
continue}if(pt&&!P&&Wn.has(n))continue
const r=Un[t],o=Dt(r)
if(en.has(n)||s||Et(o))ia[ap]({name:n,day:a,causes:R(r)})
else{if(!await ut(r,a))continue
a>Nt&&e(r[bp]||"").trim()&&Ke[ap](r),Ue[ap](r[ah]+": resolved (off-screen)")}}const ra=Ln[ac]((e,t)=>e[1]<=p&&Gn(t)&&!nn.has(e[0])&&(Cn[ad](e[0])||Mn[ad](e))).map(e=>e[0])[au](0,9),oa=Mn[br](e=>{const t=Ln[aZ](e)
return t>=0&&Gn(t)&&!nn.has(e[0])&&e[1]<=p&&!ra[ad](e[0])}),la=oa?Je(oa[0]):Nn,ca=la>=o[ab]?"end":o[la][0],da=la<o[ab]&&o[la][1]<=p&&!oa&&ra[ab]<9
let ua="",fa=!1
for(let e=0;e<Ln[ab];e++)if(Ln[e][1]>p&&Gn(e)){ua=Ln[e][0]
break}!ua&&An>=0&&An+En[ab]<o[ab]&&(ua=o[An+En[ab]][0],fa=!0)
const ha=await nt(i.films.map(e=>e[0]))
for(let e=0;e<i.films[ab];e++){const[t,n]=i.films[e],a=ha[e]
if(!a||H)continue
const s=ct(a),r=aO==typeof a[a5]?a[a5]:n
if(!(a_!==s&&a0!==s||r>p))if(r<Nt&&!at(a)&&rt<16){if(!await bn(a,r,!1,20))continue
await dt(a,r)}else(r>=Nt||at(a))&&await bn(a,null,!1,10)&&ia[ap]({name:t,day:r,causes:R(a)})}if(!st[ab]&&!rt&&ue(30)&&Be.at){const e=Object[aN](tn)[br](([e])=>!Rt.has(e)),t=e||Object[aN](Be.at)[br](([e,[,t]])=>!zt[e]&&o[t]&&!Be.inspected?.[ad](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await nt([i]))[0],l=ag===r?.[az]&&r[aW]&&Ee(r)[aE](e=>aJ===e[ao]&&C(e[aj])===n&&e.to===a)
l||St[ap]("Confirm "+i+" against the live records."),l&&!await bn(r,r[aW],!1,23,!0)||((Be.inspected||=[])[ap](s),e&&(rn.has(n)&&(Be.at[n]=[a,s]),delete tn[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of rn[bf]()){await e[aG]({[n]:s})
const r=zt[t]||[]
r[0]=i?cW:l(s),r[1]=a,zt[t]=r}const pa=Date.now()-oe>(ne||2200),ma=Ne(bI),ga=new Map(Ie(ma)[ac](Boolean).map(e=>[e[bW](cB)[0],e])),wa=[...ga[bf]()][bl]("\n"),ya=e=>{const[n,a,s,i,r,o,l,...c]=e[bW](cB)
return{id:n,scale:a,where:s,until:i,chance:t(r)||0,seen:o,faction:l,meet:c[bl](cB)}},va=e=>[e.id,e[c0],e.where,e[c2],e.chance,e.seen,e[aq]||"",e.meet][bl](cB),ba=new Map,_a=async e=>(ba.has(e)||ba.set(e,await lt(e)),ba.get(e)),ka=["destroyed",bU,"remnant"],$a=[],xa=async(e,t,n)=>{if(!e||ka[ad](e[az]))return
const a={}
n&&cI===e[az]&&(a[az]=a0)
for(const n of[c3,dh])O[aZ](t)>O[aZ](e[n]||du)&&(a[n]=t)
Object[cc](a)[ab]&&(await e[aG](a),rt++,$a[ap](e[ah]+(a[az]?" is now active":"")+(a[c3]||a[dh]?(a[az]?", threat ":" threat rises to ")+t:"")))},Sa=s()
for(const e of Ye[bf]())if(e&&Array[bX](e.ends_danger)&&ag===ct(e))for(const t of e.ends_danger)Sa.add(t),ga[a1](t)
for(const n of s(Ye[bf]())){const s=n&&n.danger
if(!s||Yn(n[ah])||!s.id||!s[c0]||Sa.has(s.id)||pa&&!Xe.has(n[ah]))continue
if(s[dv]&&e(s[dv])!==n[ah]){const[t]=await nt([e(s[dv])])
if(t&&ag===ct(t)){ga[a1](e(s.id))
continue}}const r=n[ah],l=e(s.id),c=s[c0],d=e(s.where||""),u=t(s.days)||0,f=t(s.chance)||0,h=s[aq]||null,m=s.threat||du,g=s.starts||c1,w=e(s.meet||"")[aF](/\|/g,"/"),y=ct(n)
if(![a_,a0,ag][ad](y)){ga[a1](l)
continue}const v=at(n),b=o[br](e=>e[0]===r),_=i.films[br](e=>e[0]===r),k=b?b[1]:_?aO==typeof n[a5]?n[a5]:_[1]:p,$=ag===y
if(!$&&!cn.has(r)&&!v)continue
const x=!h||!Xe.has(n[ah])&&ga.has(l)&&null==te?null:await _a(h)
if(x&&$&&(Xe.has(n[ah])||cI===x[az])&&await xa(x,m,!0),x&&ka[ad](x[az])){ga[a1](l)
continue}if(!($||c1===g&&k<=p&&!v)){ga[a1](l)
continue}const S=ga.has(l)?ya(ga.get(l)):null,j=aa&&d[bW]("+")[aE](na),q=Qe.has(n[ah])?Qe.get(n[ah]):aO==typeof n[aW]?n[aW]:k,O=$?j&&Xe.has(n[ah])?q:a(q,k):k
if($&&!Xe.has(n[ah])&&!S&&u&&a(q,k)+u<p){ga[a1](l)
continue}const C=u?$&&S&&!Xe.has(n[ah])&&aq!==S[c2]?t(S[c2]):O+u:aq
aO==typeof C&&C<p?ga[a1](l):ga.set(l,va({id:l,scale:c,where:d,until:C,chance:f,seen:S?S.seen:"",faction:h||"",meet:w}))}for(const[e,n]of[...ga]){const a=ya(n)
if(aq!==a[c2]&&t(a[c2])<p)ga[a1](e)
else if(null!=te){const t=a[aq]?await _a(a[aq]):null
t&&ka[ad](t[az])&&ga[a1](e)}}const ja=Ce[ad](cS)?"new_world":Ce[ad](by)||Ce[ad](cG)?by:Ce[ad]("blue")?"four_blues":"",qa=[],Oa=[],Ca=[],Ma=s()
for(const[e,t]of[...ga]){const n=ya(t),a=n.meet+(aq===n[c2]?"":" (until Day "+n[c2]+cF),s=cR===n[c0]&&n.where[bW]("+")[aE](na)
s&&aa?n.seen||(qa[ap](a),Ma.add(e),ga.set(e,va({...n,seen:"1"}))):!n.seen||aa&&s||ga.set(e,va({...n,seen:""})),"sea"===n[c0]&&ja&&n.where===ja&&!aa?Oa[ap](a):"world"===n[c0]&&Ca[ap](a)}for(const t of sa[au]()){const n=Ye.get(t[aV]),a=n&&n.danger?[t[aV],e(n.danger.id)]:null
a&&ga.has(a[1])?t.tell=Ma.has(a[1]):(sa.splice(sa[aZ](t),1),ia[ap]({name:t[aV],day:t.day,causes:n?R(n):[]}))}const Na=[...ga[bf]()][au](-16).map(e=>({text:T(e,160),state:ch})),Ia=Na.map(e=>e[a$])[bl]("\n")!==wa,Ta=/grand line|paradise|new world/[a3](Ce)&&p>42&&p<54?["Grand Line Storm Season (days 43 to 53)"]:[],Da=[],Aa=[],Ea=[]
de=1+(Ae[b_]>=3&&!st[ab]&&!Qn?14:0)
const Fa=ue(2)?await f(game,"Forms")||{}:null,za=s(Fa&&Fa.done||[]),Wa=s(Fa&&Fa.wait||[]),La=Fa?[...za][bl](cB)+"/"+[...Wa][bl](cB):"",Ra=Fa?i.forms[ac](([e,t,,n])=>!za.has(e)&&(n||!Xt(e))&&(Ye.has(e)||Wa.has(e)||p>=t)):[]
let Ba=0
for(;Ba<Ra[ab]&&ue(1+Ra[au](0,Ba+1)[ac](e=>!Ye.has(e[0]))[ab]);)Ba++
Ra[au](Ba)[bG](e=>Wa.add(e[0]))
const Pa=await nt(Ra[au](0,Ba).map(e=>e[0])),Ja=[]
for(Ra[au](0,Ba)[bG](([e,t,n,a],s)=>{const i=Pa[s]
if(!i||Yn(e))return
const r=ct(i)
if(ar===r)return za.add(e),void Wa[a1](e)
ag===r||a&&p>=t&&(Xt(e)||cn.has(e))?Ja[ap]([e,n]):(Xn[aE](t=>t[aV]===e)||ia[aE](t=>t[aV]===e))&&Ea[ap](e+" opens "+n[bl](bL))});Ja[ab]&&!ue(1+Ja[aQ](e=>e[1])[ab]);){const[e,t]=Ja.pop()
Aa[ap](...t),Wa.add(e)}const Ua=Ja[aQ](e=>e[1])
if(Ua[ab]){const t=await game.files("Form").getMany(Ua)
let n=0
for(const[a,s]of Ja){let r=!0
for(let o=0;o<s[ab];o++){const s=t[n++]
if(!s)continue
if(s.awakened){"era"===s.kind&&i.forms[aE](([e,,t])=>e!==a&&za.has(e)&&t[ad](s[ah]))&&(Aa[ab]?(Aa[ap](s[ah]),r=!1):Da[ap]({form:s[ah],kind:"era"}))
continue}if(s[bT]&&s[aj]&&!ue(2)){Aa[ap](s[ah]),r=!1
continue}let o=0
const l=s[bT]&&s[aj]?await ot(s[aj])||{}:null
!l||l[bw]?.[aE](e=>C(e)===C(s[bT]))?rt+2>=ae||le()?(Aa[ap](s[ah]),r=!1):(await s[aG]({awakened:!0}),rt++,l?.[dw]?.[aE](e=>C(e[bT])===C(s[bT])&&(e.tier||0)<s.unlock_tier)&&(o=s.unlock_tier,await l[aG]({source_mastery:l[dw].map(t=>C(t[bT])===C(s[bT])?{...t,tier:o,unlocked_day:e(p),milestone_note:"Tier "+o+cm+a+bR}:t),advancement_history:[...l[bi]||[],{day:p,kind:"mastery",label:"Mastery Tier "+o+bB+a}]}),rt++),Da[ap]({form:s[ah],kind:s.kind||"",tier:o})):r=!1}r?(za.add(a),Wa[a1](a)):Wa.add(a)}}de--,Fa&&La!==[...za][bl](cB)+"/"+[...Wa][bl](cB)&&rt<ae&&ue(1)&&(await h(game,"Forms",{done:[...za],wait:[...Wa]}),rt++)
const Ga=e=>Ee(e)[ac](e=>aJ===e[ao]&&e[aj]&&e.to),Ha=[...Xe][ac](e=>ag===(Ze.get(e)||ag)&&Ga(Ye.get(e))[ab]),Va=Ha[ab]>0||[...Ve][aE](e=>Ga(Ye.get(e))[ab])||Te[aE](e=>/^(go|off): /[a3](e)),Za=Ne(cA),Ka=s((Za&&Za[bY]||[]).map(e=>e[a$])),Qa=[],Ya=[],Xa=[],es=i[bY].map(([e])=>Ye.get(e)),ts=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[av]||e[bm]===t[bQ]),ns=(e,t)=>({slug:e[bQ],referenceId:e[av],fileTypeSlug:t}),as={},ss=async e=>{if(!ue(3))return as
const t=await ot(e)||(q[e]?await ot(q[e]):null),n=t?null:await lt(e),a=t||n,s=t?a2:"resource_stash"
return a?ue(1+(a[s]||[])[ab])?{file:await game.files(t?cZ:"Faction").get(a.$id,{include:[s]}),field:s}:as:null}
for(const e of i[bY].map((e,t)=>t).sort((e,t)=>fn(i[bY][t][0])-fn(i[bY][e][0]))){const[t,n,a,s]=i[bY][e],r=es[e]
if(!r||Yn(t))continue
const o=ct(r)
if((!r[cx]?.[ab]&&cn.has(t)||ag===o)&&ar!==o&&(pt&&ag===o||(s||!pt)&&p>=n))for(const[e,n,s]of a){const a=T(e+bB+n+cH+(s||"gone"),150)
if(Ka.has(a))continue
if(rt+2>ae||Qa[ab]>=(Va?2:3)||!ue(2)||le()){Ya[ap](a)
continue}const i=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=i&&await ss(n),l=i&&s&&o&&o!==as?await ss(s):null
if(o===as||l===as){Ya[ap](a)
continue}if([o,l][aE](e=>a2===e?.field&&xt(r,e[cD]))){Xa[ap](a),Ka.add(a)
continue}const c=o?(o[cD][o.field]||[]).map(e=>({...e})):[],d=i?c[br](e=>ts(e[bM],i)&&(e[bC]||0)>0):null
if(Xa[ap](a),Ka.add(a),!d)continue
d[bC]-=1
const u={}
if(a2===o.field&&!c[aE](e=>ts(e[bM],i)&&(e[bC]||0)>0)){const e={...o[cD][aP]||{}}
let t=!1
for(const n of[b5,bV,"worn"])e[n]&&ts(e[n],i)&&(e[n]=null,t=!0)
const n=e[aS]||[]
n[aE](e=>ts(e,i))&&(e[aS]=n[ac](e=>!ts(e,i)),t=!0),t&&(u[aP]=e)}if(await o[cD][aG]({[o.field]:c[ac](e=>(e[bC]||0)>0).map(e=>({...e,item:e[bM]})),...u}),rt++,s&&l){const e=(l[cD][l.field]||[]).map(e=>({...e})),t=e[br](e=>ts(e[bM],i))
t?t[bC]=(t[bC]||0)+1:e[ap]({item:i,quantity:1}),await l[cD][aG]({[l.field]:e.map(e=>({...e,item:e[bM]}))}),rt++}Qa[ap](e+(s?cH+s:" leaves play")+cp+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cF)}}de=0
const is=[...s([...De(bu),...Xe,...[...Ve][ac](e=>Fe(Ye.get(e))[ab])])]
let rs=null
const os=[],ls=[]
let cs=0,ds=0,us=Va?1:0,fs=!1
const hs=e=>{os[ap](e)},ps=De(bk),ms=is[ab]?await nt(is):[]
for(let t=0;t<is[ab];t++){const r=ms[t],o=Fe(r)
if(!r||/^(sch|act)/[a3](ct(r))||r[b4]||!o[ab])continue
const l=o[bc]((e,t)=>e+(/s_fr/[a3](t[ao])?3:/s_fa/[a3](t[ao])?2:1),0),c=o[bc]((e,t)=>e+(t[aj]?1:0)+(t[aq]?1:0)+(di===t[ao]||cd===t[ao]?1:0)+(cJ===t[ao]?3:0)+(t[b6]||[])[ab],0)
if(cs>=4||cs&&us+o[ab]>12||!ue(c)||rt+l+1>ae||le()){ls[ap](is[t])
continue}const d=o[ac](e=>bv===e[ao]&&e[aj]).map(t=>e(t[aj][bm]||t[aj][aV]||t[aj])+"  ")
if(fs||d[ab]&&ps[ab]&&w(bk,[...s([...ps,...d])])[ab]>2){fs=!0,ls[ap](is[t])
continue}cs++,us+=o[ab]
const u=r[ah][aF](/^\[[A-Z0-9]+\] \d+ - /,""),m=e=>hs("Not applied: "+e+u+cF),y={}
for(const t of o){const s=t[aj]?await ot(t[aj]):null,o=t[aq]?await lt(t[aq]):null,l={},c=t[aj]&&!s&&(t[aj][bm]||t[aj])||t[aq]&&!o&&(t[aq][bm]||t[aq])
if(c){m(t[ao]+": no file "+e(c)+cp)
continue}if(s&&(Pe[s[ah]]||bF===s[af])){m(s[ah]+" is dead ("+t[ao]+bL)
continue}const d=bv===t[ao]?j[a3](t[aj]?.[bm])&&xt(r,s):xt(r,s)||aD===t[ao]&&s&&_t(s)&&x,h=bv===t[ao]&&s&&($t(s[ah],s,s)===x||ht[aE](t=>e(t)[aK]()===e(s[ah])[aK]()))
if(h&&t[b6]?.[ab]&&ar!==ct(r)&&(y[C(s)]||={who:s[ah],moves:[]})[b6][ap](...t[b6][ac](e=>e?.[al])),d!==x||bv!==t[ao])if(d)m(s[ah]+b2+d+cp+t[ao]+bL)
else{if(aD===t[ao]&&s&&o){const e=(s[bh]||[])[ac](e=>e),n=ns(o,aq)
e[aE](e=>ts(e,o))||(l[bh]=[...e,n]),t.primary&&(l[am]=n),a8===s[af]&&a8===i.base[C(s)]?.[2]&&(l[af]=aR)
const a=(o.roster||[])[ac](e=>e),r=e=>ts(e.member,s)
a[aE](r)||(await o[aG]({roster:[...a,{member:ns(s,aj)}]}),rt++),hs(s[ah]+" joins "+o[ah])}else if("leaves_faction"===t[ao]&&s&&o){const e=e=>ts(e,o)
l[bh]=(s[bh]||[])[ac](t=>!e(t)),e(s[am])&&(l[am]=null)
const t=(o.roster||[])[ac](e=>e&&!ts(e.member,s))
t[ab]!==(o.roster||[])[ac](e=>e)[ab]&&(await o[aG]({roster:t}),rt++),hs(s[ah]+" leaves "+o[ah])}else if([dg,a8,bF][ad](t[ao])&&s)(bF===t[ao]||a8===t[ao]&&aR===(s[af]||aR))&&(l[af]=t[ao]),hs(s[ah]+b2+t[ao])
else{if(ci===t[ao]&&o&&!ka[ad](o[az])){await o[aG]({status:t[dj]||bU}),rt++,hs(o[ah]+b2+(t[dj]||bU))
continue}if(di===t[ao]&&s&&t[cY]){const e=await ot(t[cY])
if(e){const i=(s[b$]||[])[au](),o=t=>t&&ts(t[cY],e),c=i[a4](o),d=c<0?{person:ns(e,aj),bond:"",status:a0,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][c_]||[])[au]()}
d[aV]=e[ah]
for(const e of["trust","affection","respect","fear",cK])aO==typeof t[e]&&(d[e]=n("fear"===e||cK===e?0:-5,a(5,t[e])))
t[di]&&(d[di]=t[di]),t[c$]&&(d[c$]=t[c$]),d[c_]=g(d[c_],co+(Qe.get(r[ah])||p)+bB+u),c<0?i[ap](d):i[c]=d,l[b$]=i,hs(s[ah]+" now sees "+e[ah]+" as "+(t[di]||dk))}}else if(cd===t[ao]&&o&&t[dx]&&t.stance){const e=await lt(t[dx])
if(e){const n=(e.relations||[])[au](),a=n[a4](e=>e&&ts(e[aq],o)),s={...a<0?{}:n[a],faction:ns(o,aq),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[ap](s):n[a]=s,await e[aG]({relations:n}),rt++,hs(e[ah]+dl+t.stance[aF]("_",b2)+" toward "+o[ah])
continue}}else if((cL===t[ao]||"loses_item"===t[ao])&&s&&t[bM]){const n=e=>e&&(e[ak]&&t[bM][ak]?e[ak]===t[bM][ak]:(e[bm]||e)===(t[bM][bm]||t[bM])),a=(s[a2]||[])[au](),i=a[aE](e=>n(e[bM])),r=e(t[bM][bm]||t[bM])[aF](/-/g,b2)
if(cL===t[ao]){i||(l[a2]=a[aM]([{item:t[bM],quantity:1,key:e(t[bM][bm]||t[bM][ak]||bM)}]))
const o={...s[aP]||{}}
b5!==t[dy]||n(o[b5])||(l[aP]={...o,...l[aP]||{},weapon:t[bM]}),bV!==t[dy]||n(o[bV])||(l[aP]={...o,...l[aP]||{},offhand:t[bM]}),"accessory"!==t[dy]||(o[aS]||[])[aE](n)||(l[aP]={...o,...l[aP]||{},accessories:(o[aS]||[])[aM]([t[bM]])}),Object[cc](l)[ab]&&hs(s[ah]+" now has the "+r+(t[dy]&&"carried"!==t[dy]?cp+t[dy]+cF:""))}else if(i){l[a2]=a[ac](e=>!n(e[bM]))
const e={...s[aP]||{}}
let t=!1
for(const a of[b5,bV])n(e[a])&&(e[a]=null,t=!0);(e[aS]||[])[aE](n)&&(e[aS]=(e[aS]||[])[ac](e=>!n(e)),t=!0),t&&(l[aP]=e),hs(s[ah]+" no longer has the "+r)}}else if(cJ===t[ao]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[br](e=>e.kit_name===t.fruit),r=o||await ot(t[cY]),c=s&&s[aC]||[],d=e&&r&&!(s&&(s[bw]||[])[aE](e=>/-no-mi/[a3](e&&(e[bm]||e[bQ]))))&&(i?ch===i.state&&C(i[aq]||i[aj])===r[av]&&(r[b7]||[])[aE](e=>e.id===i.id):bF===r.vital_status||/: dead\b/[a3](r[cz]||""))
d&&s&&(l[bw]=[...s[bw]||[],e],l[aC]=[...c,...(t[b6]||[])[ac](e=>!c[aE](t=>C(t[al])===C(e[al])))]),d&&i&&(await r[aG]({resource_devil_fruits:r[b7][ac](e=>e.id!==i.id)}),await n[aG]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),rt+=2),hs((s?s[ah]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bv===t[ao]&&s){const n=s[bj]||1
if(!h&&t[bj]>n){l[bj]=t[bj],ps[ap](s[ah])
const e=t[bj]-n
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bx]]??10)),s[bb]>=s[a9]&&(l[bb]=s[bb]+e*(bz===s[bx]?8:4)),l[bi]=[...s[bi]||[],{kind:bj,label:"Canon: "+u+": level "+n+" -> "+t[bj]}]}if(!h&&t[b6]?.[ab]){const n=e=>e&&(e[ak]||e[av]||e[bm]||e[bQ]),a=(e,t)=>e&&t&&(e[ak]&&t[ak]&&e[ak]===t[ak]||e[bm]&&t[bm]&&e[bm]===t[bm]),i=(s[aC]||[]).map(e=>({...e})),r=[],o=[...s[bw]||[]],c=await game.files("Technique").getMany(t[b6].map(e=>e&&e[al]||""))
for(const[l,d]of t[b6][aN]()){if(!d||!d[al]||i[aE](e=>a(e[al],d[al])))continue
if(!c[l]){hs("Technique "+e(d[al][bm]||"?")+" is gone: "+s[ah]+" did not learn it ("+u+cF)
continue}const t={technique:d[al],core_power:d[aA]||1,ultimate_slot:d[aB]||0}
let h=d[cr],p=h?i[a4](e=>a(e[al],h)):-1
for(let e=0;h&&p<0&&e<9;e++){rs||=await f(game,bD)||{}
const e=rs[C(s)]?.[b6][br](e=>a(e[al],h))
if(!e)break
h=e[cr],p=h?i[a4](e=>a(e[al],h)):-1}if(h&&p<0)hs(s[ah]+bB+e(d[cr][bm]||n(d[cr]))+" is not on the sheet, so "+e(d[al][bm]||n(d[al]))+" was not added ("+u+cF)
else{p>=0?i[p]=t:i[ap](t),r[ap](e(d[al][bm]||n(d[al]))[aF](/-/g,b2))
for(const t of c[l][bw]||[])/^(armament|observation|conquerors)-haki$/[a3](e(t&&(t[bm]||t[bQ])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bm]||n[bQ]))===e(t[bm]||t[bQ]))&&o[ap](t)}}o[ab]>(s[bw]||[])[ab]&&(l[bw]=o),r[ab]&&(l[aC]=i,l[bj]||ps[ap](s[ah]),hs(s[ah]+" learns "+r[bl](bL)))}const a=[dm,"grunt",bJ,"officer","boss","saga-boss","legend"]
t[aT]&&a[aZ](t[aT])>a[aZ](s[aT]||dm)&&(l[aT]=t[aT]),Object[cc](l)[ab]&&hs(s[ah]+" grows"+(l[bj]?" to level "+l[bj]:"")+(l[aT]?cp+l[aT]+cF:""))}}if(s&&null!=t[b1]&&ar!==ct(r)&&!xt(r,s)){const e=C(s),n=Je(r[ah])
n>=(Be.ranks?.[e]??-1)&&((Be.ranks||={})[e]=n,t[b1]&&!J({primaryFaction:l[am]||s[am]})?(Be.owed||={})[e]=t[b1]:(s.rank_held||"")!==t[b1]&&(l.rank_held=t[b1],hs(s[ah]+(t[b1]?dl+t[b1]:" holds no rank now"))))}if(s&&Object[cc](l)[ab]&&(await s[aG](l),rt++,l[af]||am in l)){const e=zt[C(s)]||[i.base[C(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[C(s)]?.[2]||aR,am in l&&(e[3]=l[am]?.[bm]||""),zt[C(s)]=e}}}if(Object[cc](y)[ab]){rs||=await f(game,bD)||{}
for(const[e,t]of Object[aN](y))rs[e]={who:t.who,moves:[...rs[e]?.[b6]||[],...t[b6]]}
await h(game,bD,rs),rt++}await r[aG]({world_changes_applied:!0}),rt++,os[ab]&&hs("("+u+cF)}const gs=[]
for(const e of s(ps)){if(gs[ab]||cs||ds>1||!ue(32)||rt+2>ae||le()){gs[ap](e)
continue}const t=await ot(e)
if(!t)continue
const n={$type:aj,name:t[ah]}
for(const e of[bj,bx,aY,bA,aC,"flaws","hp",bb,"race_mods","stat_mods",dz,"innate"])n[e]=t[e]
const{sheet:a}=Y(JSON.parse(JSON[ay](n)),t[bj]||1,t[bx],await X(game,n)),s={}
for(const e of[aY,bA,aC,t.hp>=t.max_hp&&"hp",t[bb]>=t[a9]&&bb])null!=a[e]&&(s[e]=a[e])
Object[cc](s)[ab]&&(await t[aG](s),rt++),ds++}let ws=null
try{const e=ue(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,p)-1)/365)
e&&t>(e.current_year||1522)&&rt<ae&&(await e[aG]({current_year:t}),rt++,ws=t)}catch(e){}let ys=-1
for(let e=0;e<Ln[ab];e++)if(Gn(e)&&Ln[e][1]>p){ys=e
break}const vs=[]
for(let e=0;e<Ln[ab]&&vs[ab]<5;e++)Gn(e)&&Ln[e][1]>p&&vs[ap]({name:Ln[e][0],day:Ln[e][1],days_remaining:Ln[e][1]-p})
const bs=De(dp),_s=De(cM),ks=[...s(bs[aM](Ha))],$s=[...s(_s[aM]([...Ve][ac](e=>Ga(Ye.get(e))[ab])))],xs=[...s(De(cN)[aM](Ke.map(e=>e[ah])))],Ss=[],js=13-ra[ab]-w(bu,ls)[ab]-w(bk,gs)[ab]>0
let qs=0
for(const t of xs){const n=ue(6)&&rt+3<=ae
if(js&&w(cN,Ss[aM]([t]))[ab]<2&&(!n||qs>=2||le())){Ss[ap](t)
continue}if(!n){hs("Not remembered at its place: "+t)
continue}const a=Ke[br](e=>e[ah]===t)||(await nt([t]))[0],s=a&&ag===(Ze.get(t)||a[az])&&e(a[bp]||"").trim()?Dt(a):"",i=a&&a[aw]&&aw===a[aw][bg]?a[aw]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&ue(1)?await e(i):null)}catch(e){r=null}const o=r&&A(r,co+(Qe.get(t)||a[aW]||p)+bB+e(a[bp]).trim(),"world")
try{o&&(await r[aG](o),rt++,qs++,(Be.printed||=[])[ap](l(o[bP][o[bP][ab]-1])))}catch(e){}}const Os=[],Cs=[]
let Ms=!1
for(const e of[...Be[c4]||[],...Ke.map(e=>[Dt(e),e[bp].trim()])])Et(e[0])?Be[c4]?.[ad](e)&&Cs[ap](e):Os[ab]<5?Os[ap](e[1]):(Cs[ap](e),Ms=!0)
if((Cs[ab]||Be[c4])&&(Be[c4]=Cs),ue(7)&&rt+3<=ae){const e=await d(game,!1),t=e?.[ck]?.News
if(t?.[ab]){Object[cc](E)[ab]||await F(game)
const n=e=>{const t=Tt(N(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[a3](t)?"dawn-island":t},a=!ve||["ship","ship-compartment"][ad](fe[bO][cD]?.[bg]),s=be||(a?z:ve),i=e.jobs?.[cy],r=be&&fe[cP].to?n(be)!==n(fe[cP].to):a&&(i?.started||i?.left)
let o=s
const l=t[ac](({t:e,i:t})=>!(r||!(!s||Array[bX](t)&&t[aE](e=>n(e)===n(s))))||!Os[ad](e)&&(Os[ab]>=5?(o="",!0):(Os[ap](e),!1)))
l[ab]!==t[ab]&&(await h(game,"News",l[ab]?l:null),rt++),Be.calendarNewsFrom=l[ab]?o:""}}let Ns=[],Is=[]
if(ks[ab]||$s[ab]){const t=13-ra[ab]-w(bu,ls)[ab]-w(bk,gs)[ab]-(Ss[ab]?1:0)
if((cs>=2||Qa[ab]>=2||ds||!ue(4)||le())&&w(dp,ks)[ab]+w(cM,$s)[ab]<=t)Ns=ks,Is=$s
else{let t=0
const s=n(0,a(8,se-ce-3)),i=ks[ac](e=>Ye.has(e)||t++<s)
Ns=ks[ac](e=>!i[ad](e))
const r=await nt(i),o=Be.at||={},l=Be.off||=[]
i[bG]((t,n)=>{for(const a of Ga(r[n])){const n=C(a[aj]),s=Je(t)
!n||Bt(a[aj])||Jt[t]?.[aI][ad](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],xn[ap](e(a[aj][bm]||n)+bB+a.to))}})
for(const e of $s)l[ad](e)||l[ap](e)}}Object[cc](zt)[ab]&&(Be.states=zt),Object[cc](Lt)[ab]&&(Be[df]=Lt)
const Ts=s(Be[bH]||[])
for(const e of Ve){for(const[t,n]of Object[aN](i.needs))n[ad](Je(e))&&Ts.add(o[t][0])
const t=Be.off||=[]
Lt[e]&&!t[ad](e)&&t[ap](e)}for(const e of Ts)[ag,ar][ad](Ze.get(e)||Ye.get(e)?.[az])&&Ts[a1](e);(Be[bH]||Ts[b_])&&(Be[bH]=[...Ts])
const Ds=[...it,...ze],As=!!Be.thin
let Es=Ms||ln[b_]||Ds[ab]||Ns[ab]||Is[ab]||pa||Kn[ab]||da||fa||ls[ab]||gs[ab]||Aa[ab]||Ya[ab],Fs=rt||Ue[ab]||!H&&(la!=On||ua!=Tn)||Os[ab]||xn[ab]||Ns[ab]<bs[ab]||Is[ab]<_s[ab]||le()
const zs=!P&&!H&&(re||st[ab]||Be.refill)
delete Be.refill
let Ws=!1
const Ls=()=>{Es=!ne,Be.refill=1,Ws=!0,As||(Fs=1)}
if(zs&&Es)Be.refill=1
else if(zs){const e=Object[cc](Wt)[ac](e=>!on[aE](t=>t[bZ]===e)&&!et.has(e))
for(let t=0;t<e[ab]&&on[ab]<3;){const n=e[au](t,t+(3-on[ab]))
if(t+=n[ab],!ue(2+n[ac](e=>!Ye.has(e))[ab])||le()){Ls()
break}un=1
const a=await nt(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[a_,a0][ad](ct(s))?(await bn(s,null,!1,2),Wt[t]||(Fs=1)):(delete Wt[t],an(),Fs=1)}if(un=0,ln[b_]){Ls()
break}}}(Be[cX]||Object[cc](Jt)[ab])&&(Be[cX]=Jt),(Be.local||en[b_])&&(Be.local=[...en])
for(const[e,[,t]]of Object[aN](tn))(Be.at?.[e]?.[1]>=t||zt[e]?.[1]>t)&&delete tn[e]
Object[cc](tn)[ab]&&(Be.passengers=tn),(Be.wait||en[b_]||nn[b_]||Ts[b_])&&(Be.wait=[...s([...nn,...Ts,...en])],Be.review=Wt),Es||H||(Be.calendarDay=p,P||delete Be.fresh),Ws||Es&&!Fs?Be.thin=1:delete Be.thin
const Rs=ia[ac]((e,t)=>t<8||e[aV][aL]("[MOV]")),Bs=[...Rs,...Xn[au](0,12)].map(e=>e[aV]),Ps=(e,t,n=e=>e[bZ])=>{const a=on[ac](t).map(n)
return a[ab]?bL+e+bB+JSON[ay](a):""},Js=e=>!e[aU]&&dn.get(e[bZ]),Us=on[ab]?"Run Next Canon Event with reviewed: "+JSON[ay](on.map(e=>e.reviewed))+Ps("happened",Js)+Ps(df,e=>!e[aU]&&!Js(e),e=>({event:e[bZ],outcome:$}))+Ps(ar,e=>e[aU])+bR:Bs[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Bs.map(e=>JSON[ay](e))[bl](bL)+bR:null,Gs=!Es&&ye,Hs=Gs&&!Xn[aE](e=>e.day<=p),Vs=on[ab]||ia[ab]||Xn[ab],Zs=Be.asked===me
!Hs||Vs&&!Zs&&Be.sail!==me?Gs&&(Be.asked=me,Be.ask=Us):(Be.sail=me,delete Be.asked,delete Be.ask)
const Ks=Hs&&Vs&&Be.sail===me,Qs=Gs&&(Ks||Zs||/^ship/[a3](fe[bO]?.[cD]?.[bg]))?"Run Sail with progress true.":null
JSON[ay](Be)!==Ft&&await h(game,cV,Be)
const Ys=e=>game.currentState.update({trackers:{[k]:e}})
let Xs=null
const ei=w(bu,ls)[aM](w(bk,gs),w(cN,Ss))[aM](w(dp,Ns),w(cM,Is)),ti=e=>({text:T(e,160),state:ch})
if(H){if(Me&&Ia||ei[bl]("\n")!==Te[ac](e=>v[a3](e))[bl]("\n")){const t=(Me&&Me[bS]||[])[ac](e=>!(a6===e.kind&&bI===e[b8])).map(t=>a6===t.kind&&a7===t[b8]?{...t,items:(t[bY]||[])[ac](t=>!v[a3](e(t[a$]||"")))[aM](ei.map(ti))[au](0,16)}:t)
ei[ab]&&!t[aE](e=>a6===e.kind&&a7===e[b8])&&t[ap]({kind:a6,label:a7,hidden:!0,items:ei.map(ti)}),await Ys({lasts:dd,fields:Na[ab]?t[aM]([{kind:a6,label:bI,hidden:!0,items:Na}]):t})}}else{const e=Ne(bE,a$),t=null!=te?"Turn "+te:e?e[a$]:"Not yet run"
let a,s,i,r
if(ys>=0){const[e,t,o]=Ln[ys]
Xs={name:e,day:t,days_remaining:n(0,t-p),place:o?M(o):null,causes:R(Un[ys])}
const l=o&&!(Wn.has(e)&&!P)
a=e,s=Xs[dq],i=ee||(pt?l?bN+t+". It waits for the crew at "+M(o)+(Vt&&Ln[ys][3]?bR:" until that day, then check its causes."):bN+t+". It happens when its causes hold, not by date.":bN+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Un[ys]},fields:[{kind:a$,label:c5,text:co+t}]}]}else a=da||fa?"Reading the calendar":"None left in the calendar",s=0,i=ee||(da||fa?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:dd,fields:[{kind:a$,label:cE,text:T(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aO},{kind:a$,label:"Timing",text:T(i,160)},{kind:b9,label:"Canon event file",each:[{kind:a$,label:c5,text:"Unknown"}],entries:e},{kind:a$,label:bE,text:T(t,160)},{kind:a6,label:a7,hidden:!0,items:["scan: "+ca,"ahead: "+ua,"start: "+Nt][aM](ra.map(e=>cq+e))[aM](ei)[au](0,16).map(ti)},...Ka[b_]?[{kind:a6,label:cA,hidden:!0,items:[...Ka][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Na[ab]?[{kind:a6,label:bI,hidden:!0,items:Na}]:[]]})
try{await Ys(o(r))}catch(e){await Ys(o(r.map(e=>({...e,ref:{name:e.ref[aV]}}))))}}const ni=St.map(e=>c6+e),ai=(e,t,n)=>e[ab]&&ni[ap](t+e[bl]("; ")+n)
tt[b_]&&ni[ap]("An event went another way. For each of "+[...tt][bl](bL)+' and anyone else it moved: if their place changed, update() their situation: "Day '+p+'. " and where they are now.'),Os[ab]&&ni[ap]("Give the news in one brief News Coo delivery. Let the crew respond."),on[ab]&&ni[ap](c6+on.map(e=>e[bZ]+(e[aU]?" cannot happen off-screen: "+e[aU]+". Rule it diverged unless played.":dn.has(e[bZ])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+S:" happens off-screen unless played: its people are free."+S)+(e[dk][0]?b2+T(e[dk][0],210)[aF](/[^.…]$/,"$&."):""))[bl](b2)),ai(He,"Not changed: ",". A settled canon event keeps its ruling."),ai(Ge,"No World Event file is called: ",". Use the exact names given.")
const si=e=>Da[ac](t=>"era"===t.kind===e).map(e=>e.form)[ac]((e,t,n)=>n.lastIndexOf(e)===t),ii=si(!0),ri=si(!1)
ii[ab]&&ni[ap]("New lasting looks opened: "+ii[bl](bL)+". Run Transform with the character and that form when they are in a scene."),ri[ab]&&ni[ap]("Forms now Ready: "+ri[bl](bL)+bR)
for(const e of Da)e.tier&&ni[ap](e.form+": mastery Tier "+e.tier+" is on the sheet already.")
if(ws&&ni[ap]("A new year began: it is now "+ws+bR),ai(os,"The world changed: ",". Tell the player only what their character would hear."),ai(Qa,"Canon items changed hands: ",bR),ln[b_]&&ni[ap]("World changes are waiting, so "+ln[b_]+" canon event(s) wait for the next run."),ai(Ea,"If it took place in play, name it in happened: ",bR),Kt[b_]&&!P&&!H)for(const[e]of zn)sa[ab]<6&&Kt.has(e)&&Jn(e)&&!Yn(e)&&!sa[aE](t=>t[aV]===e)&&sa[ap]({name:e,day:p,tell:1})
if(sa[ab]){const e=sa[ac](e=>e.tell),t=e[ab]
ni[ap]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:sa).map(e=>e[aV])[bl]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}ai($a,"Factions changed: ",bR),ai(qa,"Danger on this island: ",". Put it in a scene during this stay."),ai(Oa,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),ai(Ca,"World danger: ",". Use it in news and rumor."),ai(Ta,"Weather now: ",". Play its rough seas on every voyage while it lasts."),Ks?ni[ap]("The port check is done. Open rulings wait for the next calendar check."):ia[ab]&&ni[ap](ia[ab]+" canon event(s) are due without the crew and need a ruling."),Xn[ab]&&!Ks&&ni[ap](Xn[ab]+" event(s) of the stay just left need a ruling. One whose canon day has not come may wait."),ni[ap](H?Xn[ab]?"":"Nothing of that stay is open.":Xs?"Next: "+Xs[aV]+" (canon day "+Xs.day+bL+Xs[dq]+" days by the calendar).":fa||da?"Still reading the calendar.":"No canon event is still to come.")
const oi={reviewed:Ds[ab]?K:null,instead:Ds[ac](e=>e[bq]).map(e=>({event:e[aV],outcome:e[bq],updates:e[cU]})),happened:Ds[ac](e=>ag===e.to).map(e=>e[aV]),diverged:Ds[ac](e=>ar===e.to&&!e[bq]).map(e=>e[aV])},li=Object[aN]({...ie,...oi})[ac](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bX](e)&&!e[ab])).map(([e,t])=>e+bB+JSON[ay](t))
return{tell_them:ni[ac](Boolean)[bl](b2),...on[ab]?{review:on}:{},...ne&&{firsts:jt,say:ni},next_call:Ks?Qs:on[ab]?Us+" If all rulings must wait, stop without calling again.":Us||Qs,run_again:Es&&Fs?"Run Next Canon Event again with "+(li[ab]?li[bl](bL):"no input")+bR:null,next:Xs,upcoming:vs,due_now:Rs,behind_you:Xn[au](0,12),marked:Ue,news:Os,due_here:sa.map(e=>({name:e[aV],day:e.day})),dangers:qa[ab]||Oa[ab]||Ca[ab]?{here:qa,at_sea:Oa,world:Ca}:null,forms_opened:Da.map(e=>e.form),items_moved:Qa,world_changes:os,moved:xn[au](0,12)}})})
const H=e=>null==e?null:bd==typeof e?e:e[ak]||e[bm]||null,V=(e,t)=>(e?.innate?.[bA]||[])[ac](e=>{return a=t,H((n=e)[bK])===H(a[bK])&&(n[ax]||"")===(a[ax]||"")
var n,a})[bc]((e,t)=>e+(t[b1]||1),0),Z=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cf]||0):0,K=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Q=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aM](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>H(t.flaw)===H(n.flaw)&&((t[ax]||"")===(n[ax]||"")||!(t[ax]&&n[ax])&&new Set(e[ac](e=>H(e.flaw)===H(t.flaw)&&e[ax]).map(e=>e[ax]))[b_]<2))(s,e,n))?0:Z(t,Math.max(1,n[b1]||1),0)}
function Y(e,t,s,i){const r=JSON.parse(JSON[ay](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bd==typeof t?t:t[ak]]||n[bd==typeof t?t:t[bm]]||null},c=e=>l(i[bK],e),d=e=>l(i[al],e),u=r[bj]||1,f=r[bx]||"normal",h=n(1,a(30,t)),p=s||f,m={name:r[aV],old_level:u,new_level:h,old_type:f,new_type:p,refused:[]}
r[bj]=h,r[bx]=p
const g=e=>{const t=d(e[al])
return t?(t.technique_level||0)-(t[aA]||0):null},w=e=>{const t=g(e)
return null==t?null:e[aA]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bK])
if(!e)return null
t+=Z(e,n(1,a[b1]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[al])
return Boolean(t)&&("none"===t.core||t.mode&&al!==t.mode)},b=e=>{const t=d(e[al])
if(v(e))return e[aA]
const n=y(t)
return null!=n?n:a(23,t&&aO==typeof t[cu]?t[cu]:23)}
if((()=>{for(const e of r[aC]||[]){const t=y(d(e[al]))
null!=t&&(e[aA]=t)}})(),o){for(const e of r[aC]||[]){const t=g(e)
if(null==t){m[c7][ap]("no Technique file for a row")
continue}const n=(e[aB]||0)>0?h+3:h,s=a(b(e),n-t)
s>e[aA]&&(e[aA]=s)}return{sheet:r,report:m}}const _=25+3*(h-1),k=h+7,$=(r.flaws||[])[bc]((e,t)=>{return e+Q(r,(n=t.flaw,l(i.flaw,n)||(r[dz]||[])[br](e=>H(e.flaw)===H(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=h,(bz===(t=p)?25+7*(e-1):[bJ,cv,cw][ad](t)?10+3*(e-1):20+6*(e-1))+a(h+7,$)+j
var e,t},O=()=>(r[bA]||[])[bc]((e,t)=>e+Z(c(t[bK])||{},t[b1],V(r,t)),0),C=(e,t=r[bA])=>(t||[])[bc]((t,a)=>t+((c(a[bK])||{}).stat_adjustments||[])[ac](t=>t.stat===e)[bc]((e,t)=>e+t.initial+n(0,a[b1]-1)*t.per_rank,0),0),M=()=>r[aC]||[],N=["strength","agility","mind","spirit","guts"],I={...r[aY]||{}},T=N[bc]((e,t)=>e+(I[t]||0),0)
if(T>_)m[c7][ap]("attributes over budget ("+T+"/"+_+"): unchanged")
else if(T>0){const e={}
for(const t of N)e[t]=(I[t]||0)/T
for(const t of N)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-N[bc]((e,t)=>e+I[t],0)
for(;t>0;){const n=N[ac](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||N[aZ](t)-N[aZ](n)),I[n[0]]++,t--}r[aY]=I}for(let e=!0;e;){e=!1
const t=(r[bA]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[b1]-e.k[b1]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bK])
t&&!["boost-only","weaken-only"][ad](t.availability)&&(n[b1]+V(r,n)+1>K(t,h)||(t[cf]||0)<=0||q()-O()<t[cf]||(n[b1]++,e=!0))}}const D=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bz===t?l+2+(e-1):[bJ,"swarm",cw][ad](t)?6+2*s+3*i+3*r+4*o:cv===t?3+s+2*n(0,e-5):l})(h,p)+C("technique_points")-M()[bc]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[aB]>0?n(0,a-(5*t[aB]+3)):a)},0),A=()=>M()[ac](e=>!(e[aB]>0||null==w(e)||v(e))),E=(e,t)=>e[aA]+1<=b(e)&&w(e)+1<=t
for(;;){const e=A()[ac](e=>w(e)<h&&E(e,h))
if(!e[ab]||D()<1)break
e.sort((e,t)=>w(e)-w(t)||M()[aZ](e)-M()[aZ](t)),e[0][aA]++}const F=A().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&D()>=1;){e=!1
for(const t of F)D()>=1&&E(t,h+3)&&(t[aA]++,e=!0)}for(const e of M()[ac](e=>e[aB]>0&&null!=w(e)))for(;E(e,h+3)&&!((w(e)+1>5*e[aB]+3?1:0)>D());)e[aA]++
D()<0&&m[c7][ap]("technique points overspent before build-up ("+D()+cF)
for(const e of M()){const t=w(e)
null!=t&&t>h+3&&m[c7][ap]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},W=t=>C(t)-C(t,e[bA]||[]),L=r[aY]||{},R=cv===p?15:Math.ceil((50+5*L.strength+10*L.guts+10*h+(z[dA]||0)+W(dA))*(bz===p?2:[bJ,cw][ad](p)?.5:1))+S("healthBonus"),B=(8+2*L.spirit+2*L.mind+4*h+(z[a9]||0)+W(a9))*(bz===p?2:1)+S("staminaBonus")
return aO==typeof e.hp&&(r.hp=R),aO==typeof e[bb]&&(r[bb]=B),m.attributes_left=_-N[bc]((e,t)=>e+((r[aY]||{})[t]||0),0),m.skill_left=q()-O(),m.technique_left=D(),m.ultimate_slots_empty=n(0,a(4,Math.floor(h/5))-M()[ac](e=>e[aB]>0)[ab]),m.max_hp=R,m[a9]=B,{sheet:r,report:m}}async function X(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bm]))[ac](Boolean),n=t(e[aC],al),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bG]((e,t)=>{e&&(i[al][n[t]]=e)})
const r=a[aQ](e=>e&&"boost"===e.core?t(e.skill_grants,bK):[]),o=[...s(t(e[bA],bK)[aM](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bG]((e,t)=>{e&&(i[bK][o[t]]=e)}),i}
