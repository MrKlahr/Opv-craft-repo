// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="operationAvailability",ag="resolved",ah="character",aj="$name",ak="referenceId",al="primaryFaction",am="change",ao="technique",ap="push",aq="faction",ar="diverged",au="slice",av="$referenceId",aw="location",ax="specialization",ay="stringify",az="status",aA="core_power",aB="ultimate_slot",aC="techniques",aD="joins_faction",aE="some",aF="replace",aG="start_day",aH="update",aI="startsWith",aJ="people",aK="goes_to",aL="concat",aM="number",aN="entries",aO="equipped",aP="toLowerCase",aQ="available",aR="accessories",aS="threat_rank",aT="cannot_be_there",aU="flatMap",aV="name",aW="last_fired_day",aX=". Run Do First for the exact update().",aY="attributes",aZ="scheduled",a$="active",a_="delete",a0="inventory",a1="text",a2="indexOf",a3="next_occurrence",a4="list",a5="Calendar",a6="captured",a7="max_stamina",a8="test",a9="stamina",bb="string",bc="fileTypeSlug",bd="factionTies",bf="level",bg="spend: ",bh="slug",bi="values",bj="trackers",bk="findIndex",bl="headline",bm="reduce",bo="join",bp="find",bq="chg: ",br="sources",bu="npc_type",bv="paradise",bw="master",bx="skills",by="quantity",bz="Last world update turn",bA="dead",bB="forEach",bC="uncertain",bD="result",bE="Dangers",bF="soldier",bG="skill",bH=": ",bI="grows",bJ="item",bK="Canon day ",bL="place",bM="remembered",bN="$slug",bO="fields",bP="disbanded",bQ=", ",bR="offhand",bS="isArray",bT=".",bU="items",bV="event",bW="relationships",bX="replaces",bY="Next canon event",bZ="rank",b$=" ",b_="split",b0="size",b1="Not established",b2="world_changes_applied",b3="weapon",b4="resource_devil_fruits",b5="label",b6="records",b7="Player faction",b8="faction_stance",b9="upgrade_cost",cb="open",cc="faction_falls",cd="keys",cf="cactus-island",cg="advancement_history",ch="marks",ci="Day ",cj=" (",ck="wait: ",cl="maximum_core_power",cm="flunky",co="summon",cp="causes",cq="Sail voyage",cr="situation",cu="Items moved",cv="|",cw="remembered_older",cx="file",cy="Event",cz=")",cA="grand line",cB=" → ",cC="not_formed",cD="eats_fruit",cE="obligation",cF="gains_item",cG="off: ",cH="mem: ",cI="currentState",cJ="travel",cK="Quest log",cL="island",cM="new world",cN="east-blue",cO="updates",cP="Where now",cQ="played",cR="conflicts",cS="person",cT="Character",cU="current",cV="history",cW="scale",cX="due",cY="until",cZ="threat_level",c$="edition",c_="Canon day",c0="GM only. ",c1="refused",c2="-",c3="start",c4="Location",c5=" at ",c6="Deckhand",c7="game",c8="instead",c9="defeated",db="threatLevel",dc="bond",dd="faction_status",df="changed",dg=" is now ",dh="civilian",di="go: ",dj="days_remaining",dk="isPlayer",dl="is dead",dm="Dormant",dp="ended_by",dq="other_faction",dr="equip",du="flaw_files",dv="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,b$).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[ay](a))},f=(game,e)=>u(game,ch,e),h=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[ch]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aH]({[e]:s})}(game,ch,e,t)
function p(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=n[0]+"; "+n[1]
n=[e[ab]>600?e[au](0,599).trimEnd()+"…":e,...n[au](2)]}return n}const m=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cv+s)[ab]>160?(n[ap](e+a),a=s):a=a?a+cv+s:s
return a&&n[ap](e+a),n},g=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],w=/^(chg|spend|mem|go|off): /,y=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),v=g.slice(1,5),b="Next canon event",_="what changed",k="travels with the player",$=" Write what happened in outcome.",x=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,S={Igaram:"Mr. 8"},j=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],q=e=>e&&(e[ak]||e[av]),C=t=>e(t||"")[b_](c2).map(e=>e[au](0,1).toUpperCase()+e[au](1))[bo](b$),O=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[a8](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a8](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a8](t)?t[aF](/#[0-9a-f]+$/i,"")[b_](c2)[ac](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[bo](b$):e},N=(e,t)=>{const n=String(e??"")[aF](/\s+/g,b$).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},M=N,I=["place","island","sea","world"]
function T(e,t,n){const a="["+(I[ad](n)?n:bL)+"] "+String(t??"")[aF](/\s+/g,b$).trim()[au](0,180),s=(e[bM]||[])[au](),i=(e[cw]||[])[au]()
if(s[aL](i)[aE](e=>String(e)[aP]()===a[aP]()))return null
for(s[ap](a);s[ab]>8;)i[ap](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let E={}
async function D(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return E=t?JSON.parse(t[1]):{},E}const A=e=>String(e??"")[aP]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,c2)[aF](/^-|-$/g,""),F=e=>{const t=A(e)
return E[t]||t},z=A,W=e=>e&&Array[bS](e[cp])&&e[cp][ab]?e[cp].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function L(e,t,n){const a=F(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aI](n+c2)||a[ad](c2+n)||n[aI](a+c2))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ap]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ac](e=>e.last>=(n||0))
return r[bp](t=>e[au](t[c3],t.last+1)[aE](e=>/arriv/i[a8](e[0])))||r[0]||i[i[ab]-1]}const R=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,B=e=>[e[al],e[aq]][aL](e[bd]||[])[aE](e=>R[a8](e?.[bh]||(bb==typeof e?e[b_]("#")[0]:""))),P=e=>e&&e[bN]&&e[av]?e[bN]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,f=i[4*o+r%4],h=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(h<<f|h>>>32-f)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bo](""))[bo]("")}(e[av])[au](0,8):null,J={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Straw Hats' path only. Default: the island's saga."},island:{type:"string",optional:true,description:"The island when docked. Default: scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[bi](t||{})[aE](e=>null!=e))return a
const s=JSON[ay](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+bT+i,o=game.currentTurn,l=await d(game,!0),c=l[ch]?.["Bare runs"],u=c?.t===o?c.s:{},f=u[e]===r,h="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(h)
return await l[aH]({marks:{...l[ch],"Bare runs":{t:o,s:{...u,[e]:r+(f?"!":"")}}}}),f?{...a,tell_them:h}:a}(game,"nextCanonEvent",c,async()=>{let{today:I,day:A,saga:R,island:U,leaving:G,left:H,happened:V,diverged:Z,reviewed:Y,instead:X,timing:ee,world_update_turn:te,ms:ne}=c,ae=ne?20:null!=te?24:28,se=ne?64:96
const ie={today:I??A,island:U,saga:R,leaving:G,left:H,world_update_turn:te},re=[...Object[bi]({...ie,today:I}),A,V,Z,X,Y].every(e=>null==e),oe=Date.now(),le=()=>Date.now()-oe>(ne||2e3)
let ce=0,de=0
const ue=e=>ce+e+de<=se
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[av]||e[ak]
if(s)a.add(s)
else for(const s of Array[bS](e)?e:Object[bi](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bS](n.include))return 0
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
try{r=y(e.content,"json"),i=y(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||!i[bU][ab]||!i.films||4!==t[ab]||4!==s(t.map(e=>e[2]))[b0]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||bb==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=g[aU](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const he=await async function(game,e){const t=e[aJ][bp](e=>e[dk]),n=J[t?.[cx]?.[ak]]
if(!n||e[cJ]||e[bj][aE](e=>"Valor combat"===e[aV]))return null
const[a,s,i,r=c4]=n,o=(t,n)=>e[bj][bp](e=>e[aV]===t)?.[bO][bp](e=>e[b5]===n),l="Set the opening in "+a+c5+s+" with "+i+aX,c=o("Do first","Now")?.[a1],d="Place "+t[aV]+c5+s+" in "+a+aX,u=c===l||c===d,f="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bL]?.[cx]?.[ak]
if(!u&&(game.currentTurn>1||!o(cK,"Main quest")?.[bU]?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a1]&&(!e.state||cb===e.state))))return null
if("Not set"!==o(cK,"Current season")?.[a1]||"No season planned."!==o("Episode","Question")?.[a1]||b1!==o(bY,cy)?.[a1])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bL]?.[cx]?.[ak]!==h[av]
if(p&&!f)return null
const m=e[aJ][bp](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cx]?.[ak]),g=c6===i?null:await game.files("Character").get(i)
if(!g&&c6!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+bT}
const w=e[aJ][aE](e=>g?e[cx]?.[ak]===g[av]:e[aV]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[ap]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aJ,m[aV]),p&&b("set",bL,P(h)),!p&&w||b("add",aJ,{...g?{id:P(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aV]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:c7,fields:[{kind:a1,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+c5+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[ay]({edits:v})+cz}}(game,fe)
if(he)return he
const pe=!fe[cJ]&&fe[bj][bp](e=>"Sail confirmation"===e[aV]),me=pe?.[bO]?.[0]?.[a1],ge=/^Starting /[a8](me)
if(pe&&!ge&&(G||H||(V||[])[aE](e=>/departure from/i[a8](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const we=ge&&!H&&null==te&&(G||V||Z||X||Y)&&await(game=>u(game,"jobs",cq))(game),ye=we?.departure&&!we.started
ye&&(ie[cL]=U=we.port||U,ie.leaving=G=!0),G&&(ee=null)
const ve=fe[bL]?.[aV]||"",be=fe[cJ]?.from
U=O(U),o[aE](e=>e[2]&&e[2]===F(U||ve||be))||await D(game)
const _e=fe[bj],ke=/\d+/.exec(I??A??fe.time?.day??/\bday\s+(\d+)/i.exec(fe.time?.[b5]||fe.time)?.[1])
if(!ke)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
ie.today=I=t(ke[0]),ee&&(ee=N(ee,150))
const $e=e=>F(O(e)),xe=(e,t)=>!!e&&!!t&&(e===t||e[aI](t+c2)||t[aI](e+c2)),Se=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aI](t[2]+c2))
U||=[G&&be,ve,!ve&&be][bp](e=>e&&o[aE](t=>Se($e(e),t)))||""
const je=_e[bp](e=>"On Ship"===e[aV]),qe=je?.[bO][bp](e=>b6===e.kind&&"Current Sea"===e[b5]),Ce=e(qe?.[aN]?.[0]?.ref?.[aV]||""),Oe=Ce[aP]()
if(!H&&R){const e=Oe[ad](cM),t=e||Oe[ad](cA)||Oe[ad](bv),n=(e,t,n)=>new Error("The crew is in "+Ce+bH+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cN===R&&t)throw n("the East Blue saga",bv,cN)
if(v[ad](R)&&e)throw n(R,"fish-man-island",R)}if(!R&&U){let e=1e9
for(const t of g)for(const n of r[t]||[])Se($e(U),n)&&Math.abs(n[1]-I)<e&&(e=Math.abs(n[1]-I),R=t)}const Ne=_e[bp](e=>bY===e[aV]),Me=(e,t=a4)=>Ne?.[bO][bp](n=>n.kind===t&&n[b5]===e),Ie=t=>(t?.[bU]||[]).map(t=>e(t[a1]||"")),Te=Ie(Me(a5)),Ee=e=>Te[ac](t=>t[aI](e))[aU](t=>t[au](e[ab])[b_](cv))[ac](Boolean),De=s(Ee(bq)),Ae=e=>(e?.world_changes||[])[ac](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aG]<=n&&(cc===t[am]&&i===a+"-pirates"&&t[aq]?.[bh]===i&&e[aG]===n||t[ah]?.[bh]===a&&(aD===t[am]&&t[aq]?.[bh]===s||aK===t[am]&&"crew"===t.to)))),Fe=e=>Ae(e)[ac](t=>ar===lt(e)?Wt[e[aj]]&&bI===t[am]&&!x[a8](t[ah]?.[bh]):aK!==t[am]),ze=[],We=t=>![_,""][ad](e(t.outcome||"")[aP]()[aF](/^\s+|[\s.!?]+$/g,"")),Le=s((X||[])[ac](e=>e[bV]&&!We(e)).map(e=>e[bV])),Re=[...(X||[])[ac](e=>e[bV]&&We(e)).map(e=>({name:e[bV],to:ar,result:M(e.outcome,400),updates:e[cO]||[]})),...(V||[]).map(e=>({name:e,to:ag})),...(Z||[]).map(e=>({name:e,to:ar}))]
if(!ne){const e=await scripts.otherShips({calendar:JSON[ay]({stay:{island:U,leaving:!(!G&&!H)}})})
se-=e.looks,ae-=e.saves}const Be=await f(game,cP)||{},Pe=Be[bA]||{},Je=e=>o[bk](t=>t[0]===e),Ue=[],Ge=[],He=[],Ve=s(),Ze=new Map,Ke=[],Qe=new Map,Ye=new Map,Xe=s(),et=s(),tt=async e=>{const t=[...s(e[ac](e=>!Ye.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bB]((t,n)=>Ye.set(t,e[n]||null))}return e.map(e=>Ye.get(e)||null)},nt=e=>e?.[cp]?.[aE](e=>e[az]&&"intact"!==e[az]),at=[],st=[]
let it=0
const rt=e=>game.files("Character").get(e),ot=e=>game.files("Faction").get(e),lt=e=>Ze.get(e[aj])||e[az],ct=async(e,t)=>{await e[aH]({status:ag,last_fired_day:t}),it++,Ze.set(e[aj],ag),Qe.set(e[aj],t),Xe.add(e[aj])},dt=async(e,t)=>Xe[b0]>=16||it>=(Kn?14:21)?(Zn[ap](e[aj]),!1):await vn(e,t,!1,Kn?37:25)&&!await ct(e,t),ut=(e=>e[aJ][ac](e=>e[dk]).map(e=>({name:e[aV],referenceId:q(e[cx]),player:1}))[aL](e[bj][ac](e=>"Party"===e[aV])[aU](e=>e[bO]||[])[ac](e=>b6===e.kind&&b7!==e[b5])[aU](e=>(e[aN]||[]).map(e=>e.ref)[ac](Boolean))))(fe),ft=ut.map(e=>e[aV])[ac](Boolean),ht=ft[aE](e=>x[a8](e)),pt=(e,t)=>{const n=q(e)||q(e?.[cx])
return n?n===q(t):z(e?.[aV])===t[bh]},mt=fe[bj][aU](e=>/^(Split Party|Guests aboard)$/[a8](e[aV])&&e[bO]||[])[aU](e=>e[aN]||[]).map(e=>e.ref)[ac](Boolean),gt=e=>[...ut,...mt][aE](t=>pt(t,e)),wt=fe[bj][bp](e=>"Party"===e[aV])?.[bO]?.[bp](e=>b7===e[b5])?.[aN]?.[0]?.ref,yt=wt&&!/^straw hat/i[a8](wt[aV])?await ot(q(wt)||q(wt[cx])||wt[aV]):null,vt=yt?.treasury_closed&&!fe[aJ][aE](e=>e[dk]&&e[cx]&&q(e[cx])===q(yt.boss)),bt=e=>yt&&!vt&&e?.[al]&&pt(wt,e[al]),_t=Be[cQ]=[...s([...Be[cQ]||[],...!ne&&V||[]])][au](-12)
_t[ab]||delete Be[cQ]
const kt=(e,t,n)=>Pe[e]||[t?.vital_status,t?.[af]][ad](bA)?dl:/^(captured|neutralized)$/[a8](t?.[af])&&t[af]!==i.base[q(n)]?.[2]?"is "+t[af]:n&&(gt(n)||bt(t))?k:"",$t=(e,t)=>{const n=t&&!pn(e)[aE](e=>q(e)===q(t))&&kt(t[aj],t,t)
return dl!==n&&_t[ad](e[aj])?"":n},xt=[],St=[]
for(const e of Le)xt[ap]("Not ruled: "+e+bT+$)
const jt=Me(cy,a1)?.[a1],qt=e=>Te[bp](t=>t[aI](e+bH))?.[au](e[ab]+2),Ct=qt(c3),Ot=!Ne||!jt||b1===jt,Nt=/^\d+$/[a8](Ct)?t(Ct):Ot?I:0,Mt=U||ve||be||"",It=e=>{const t=F(e)
return"arlong-park"===t?"conomi-archipelago":t},Tt=e=>It(o[Je(e[aj])]?.[2]||e[aw]?.[bh]||e[aw]?.[bN]||e[aw]?.[aV]||(bb==typeof e[aw]?e[aw]:"")),Et=[Mt,ve][ac](Boolean).map(It),Dt=e=>Et[aE](t=>xe(t,e)),At=JSON[ay](Be),Ft=Be.states||{},zt=Be.review||{},Wt=Be[c8]||{},Lt=s([...fe[aJ].map(e=>e[cx]),...ut].map(q)[ac](Boolean)),Rt=e=>Lt.has(q(e))||ft[aE](t=>z(t)===(e[bN]||e[bh])),Bt=e=>(i.needs[Je(e)]||[]).map(e=>o[e][0]),Pt=Be[cR]||{},Jt=e=>{Xt.add(e),nn()},Ut=e=>{Xt.has(e)||(xt[ap]("Missing World Event: "+e),Jt(e))},Gt=e=>Xt.has(e[aj])||Ht&&"*"!==(o[Je(e[aj])]?.[3]||"*")||Dt(Tt(e)),Ht=Be.hat,Vt=Be.freed,Zt=s(),Kt=s(),Qt=e=>e[1]<=I&&e[1]>=Nt
if(delete Be.freed,Ht){const e=async e=>(await tt(e[ac](e=>e[1]>=Nt).map(e=>e[0])))[aE](e=>/^(scheduled|active)$/[a8](e?.[az]))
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
const un=e=>at[aE](t=>t[aV]===e&&ag===t.to)?2:Xe.has(e)?1:0,fn=()=>i[bU][aE](([e])=>2===un(e)&&Xe.has(e)),hn=e=>q(e)&&ah===e[bc],pn=e=>[...new Map([e.subject,...e.requires_people||[]][ac](hn).map(e=>[q(e),e]))[bi]()],mn=async(e,t)=>{t<40&&fn()&&(t=52)
const n=o[Je(e[aj])],a=new Map,s=new Map,r=i.outcomes[e[aj]]||{}
for(const t of[...pn(e),...(e.cast||[])[ac](e=>r[e[bh]]),...Ae(e)[aU](e=>bZ===e[am]?[]:[e[ah],e[cS]])])hn(t)&&a.set(q(t),t)
for(const t of[n?.[2],...Ae(e).map(e=>z(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:aw})}aw===e[aw]?.[bc]&&s.set(q(e[aw]),e[aw])
const l=[...a[cd](),...s[cd]()]
if(!ue(t+l[ac](e=>!an.has(e))[ab])||le())return null
for(const[e,t]of[[cT,a],[c4,s]]){const n=[...t[bi]()][ac](e=>!an.has(q(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>an.set(q(n[t]),e))}return l.map(e=>[an.get(e),s.has(e),e,(a.get(e)||s.get(e))[bh]])},gn=e=>/ - (Departure|Straw Hats depart) /[a8](e),wn=(e,t)=>{const n=_e[bp](e=>"Split Party"===e[aV])?.[bO][aU](e=>e[aN]||[])[ac](e=>!e[bO]?.[aE](e=>"Whereabouts & Task"===e[b5]&&/^with the party/i[a8](e[a1]))),a=pn(e)[ac](e=>x[a8](e?.[bh])),s=e=>ut[aE](t=>pt(t,e)),i=t&&a[aE](s)
return a.map(e=>[q(e),s(e)||!!i&&fe[aJ][aE](t=>"ally"===t.side&&pt(t,e)),!!n?.[aE](t=>pt(t.ref,e))])},yn=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),vn=async(e,t,n,a,s,r,c=0)=>{const d=e[aj],u=Je(d),f=Bt(d),h=n&&!t&&!r&&!zt[d],p=h?[]:f[ac](e=>Xt.has(e)||tn.has(e)),g=e=>(n&&(St[ap](...e),xt[ap](d+" waits. Rule first on "+e[bo](" and ")+bT)),!1)
if(p[ab])return g(p)
if(c&&e[aG]>I)return xt[ap](d+" comes first. If both happened, send both."),!1
if(!h&&f[aE](e=>on.has(e)))return on.add(d),!1
if((n&&t||c)&&f[ab]){if(!ue(a+f[ac](e=>!Ye.has(e))[ab]))return on.add(d),!1
for(const[e,t]of(await tt(f))[aN]()){if(!t)return Ut(f[e]),!1
if(!Ze.has(t[aj])&&!Yt(t[aj])&&[aZ,a$][ad](t[az])&&!await vn(t,null,!1,a,!1,null,c+1))return on.has(t[aj])?(on.add(d),!1):g([t[aj]])}}if(c>1&&e[aG]<Nt&&!nt(e)&&!f[aE](e=>Wt[e]))return!0
const w=gn(d)
let y
if(w&&(y=wn(e,n),t&&(n||s||e[aG]>=Nt)&&yn(y)))return xt[ap](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Jt(d),!!s
const v=Be[bC]?.[ad](d)?f[ac](e=>!Ye.has(e)):[]
if(!ue(a+v[ab]))return s||on.add(d),!1
await tt(v)
const b=await mn(e,a)
if(!b)return s||on.add(d),!1
const _=f[ac](e=>Wt[e]||ar===(Ze.get(e)||Ye.get(e)?.[az])).map(e=>e+cB+(Wt[e]||"did not happen"))
w&&(n&&t||zt[d])&&(e[aG]>I||Dt(Tt(e)))&&_[ap]((e[aG]>I?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const $=[],S=[],j={people:[],places:[],names:{}},O=Ae(e),N=fe[bL]?.[aV],T={people:[],places:[],names:{}},E=o[u]?.[2],D=N&&E&&!Zt.has(d)&&!xe($e(N),$e(E))
for(const[a,c,f,h]of b){const p=i.base[f],m=pn(e)[aE](e=>q(e)===f)
if(!a||!p){!a&&m||_[ap](h+" needs a live record check")
continue}const g=c?cI:cr,w=a[g]||"",y=l(w),v=Ft[f],b=[],A=y!==(v?v[0]:p[0]),F=!c&&kt(a[aj],a,a),z=!c&&$t(e,a),W=A&&!c&&!s&&(Be.noted?.[f]?.[0]!==y||Be.noted[f][1]===u)&&!x[a8](a[bN]);(W||z&&O[aE](e=>aK===e[am]&&q(e[ah])===f))&&(j[aJ][ap](f),j.names[f]=a[aj],W&&((Be.noted||={})[f]=[y,u]))
const L=s||c||m&&F!==k&&(F||D&&Rt(a))
!c&&D&&Rt(a)&&(n||e[aG]>=I||!ft[ad](a[aj]))&&b[ap]("Here in "+N+", away from "+C(E)),A&&b[ap](w||g+" cleared"),s&&Be.at[f]?.[1]>u&&b[ap]("Later confirmed stop at "+Be.at[f][0]),(a[af]||aQ)!==(v?.[2]||p[2])&&b[ap](a[af]||aQ),L&&b[ab]&&!s&&(c?T.places[ap](h):(T[aJ][ap](f),T.names[f]=a[aj])),l(a.notes)!==p[1]&&b[ap](a.notes||"Notes cleared"),(a[al]?.[bh]||"")!==(v?.[3]??p[3])&&b[ap](a[al]?.[bh]||"faction changed")
const R=c?[...a[cw]||[],...a[bM]||[],a.placeMemoryState]:(a[bW]||[])[aU](e=>[e[cU],...e[cV]||[],...e.told||[]])
for(const e of R.reverse())!e||p[ad](l(e))||Be.printed?.[ad](l(e))||b[ap](e)
L&&b[ab]&&_[ap](a[aj]+" — "+b[bo](" / "))
const B=O[bp](e=>q(e[ah])===f&&aK===e[am]&&/^with /[a8](e.to))
if(B&&n&&t&&N&&E&&!D&&!b[ab]&&Rt(a)&&!ft[ad](a[aj])&&S[ap]([f,[B.to,u]]),!t&&!r||A||z||!c&&(Rt(a)||Pe[a[aj]])||v&&v[1]>=u||(t||I)<=Be.joinDay?.[f]||s&&(v||b[ab]))continue
const P=O[ac](e=>q(e[ah])===f),J=P[bp](e=>[bA,c9,a6][ad](e[am])),U=P[bp](e=>aK===e[am])?.to,G=P[bp](e=>aD===e[am])
let H=i.outcomes[d]?.[h]
J&&(H=J[am]+(J.whereabouts?". "+J.whereabouts:bT)),H||!c||!e[bl]||f!==q(e[aw])&&h!==o[u]?.[2]||(H=e[bl]),!H&&U&&(H="crew"===U?"Travels with the Straw Hats.":"gone"===U?"Out of reach.":/^with |^At sea:/[a8](U)?"Travels "+U[aF](/^At sea: /,"at sea in ")+bT:"At "+U+bT),!H&&G&&(H="Now with the "+C(G[aq][bh])+bT),r&&(H=r[bp](e=>e[aV]===a[aj])?.[a1]),H&&$[ap]({f:a,id:f,field:g,i:u,alternate:!!r,text:M((ci+(t||I)+(J&&!r?bH:". ")+H)[b_](/\s+/)[au](0,50)[bo](b$),480)})}if(s&&_[ab])return xt[ap](d+". Check the live records. "+M(_[bo](" / "),340)),!0
const A=Gt(e),F=pn(e),z=[],W=F.map(t=>{const n=an.get(q(t)),a=n?.[aj]||t[bh],s=n&&e[aG]>=Nt?kt(a,n,t):""
return!s||A&&s==k||z[ap](a+b$+s),a+cj+(n?s||"free":"broken link")+"): "+M(n?.[cr],140)}),L=A&&F[aE](gt),R=z[bo]("; ")
if(!s&&(_[ab]||R||zt[d])){if(T[aJ][ab]||T.places[ab]?Pt[d]=T:delete Pt[d],h)return!0
const t=[...f,...(e[cp]||[]).map(e=>e.condition+cj+e[az]+cz)],a=l(JSON[ay]([d,_,t,e.description,O,R,...y||[]]))
if(!n||zt[d]!==a||!Y?.[ad](a)){if(n||zt[d]!==a||(dn||Le.has(d))&&!rn[aE](e=>e[bV]===d)){if(rn[ab]>=3)return n&&on.add(d),!1
delete zt[d],rn[ap]({event:d,reviewed:a,proposed:M(e.description,320),people:W[au](0,6),...R&&{cannot_be_there:R},requires:t[au](0,6).map(e=>M(e,220)),changed:_[au](0,6).map(e=>M(e,380))}),zt[d]=a,nn(),A&&cn.set(d,L)}return!1}}if(c&&(nt(e)||e[aG]>=Nt&&Gt(e)))return Jt(d),!1
if(it+$[ac](e=>!sn.has(e.id))[ab]>20)return on.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Fe(e)[ab]>0&&!e[b2])(e)&&!De.has(e[aj])&&(m(bq,[...De,e[aj]])[ab]>2||(De.add(e[aj]),0))))(e))return on.add(d),!1
if((n&&Xt[a_](d)||zt[d])&&(delete zt[d],nn()),h&&j[aJ][ab]&&(Pt[d]=j),t&&!s){j[aJ][ab]?Pt[d]=j:delete Pt[d]
for(const[e,t]of Object[aN](Pt))Je(e)<u&&(t[aJ]=t[aJ][ac](e=>!O[aE](t=>q(t[ah])===e&&[aK,aD][ad](t[am]))||(delete t.names[e],!1)),t[aJ][ab]||t.places[ab]||delete Pt[e])}if(!_[ab])for(const[e,t]of S)en[e]=t
ln.add(d)
for(const e of $)(!sn.has(e.id)||sn.get(e.id).i<u)&&(sn.has(e.id)||it++,sn.set(e.id,e))
return!0},bn=s([...Le,...Re[ac](e=>ag!==e.to).map(e=>e[aV]),...Object[cd](zt),...Object[cd](Be.ruled||{})]),_n=s(Re[ac](e=>ag===e.to).map(e=>e[aV])),kn=async e=>e&&e[aG]<=I&&!nt(e)&&!(gn(e[aj])&&yn(wn(e,!0)))&&!!await mn(e,se-39)&&!pn(e)[aE](t=>{const n=an.get(q(t)),a=n&&kt(n[aj],n,t)
return a&&!(a==k&&Gt(e))})
for(const e of[..._n]){const t=[e]
for(const n of t){const a=Bt(n)[ac](e=>!_n.has(e)&&!t[ad](e)&&(Xt.has(e)||tn.has(e)))
if(a[aE](e=>bn.has(e))||(a[ab]||n!==e)&&!await kn((await tt([n]))[0])){t[ab]=0
break}t[ap](...a)}for(const e of t)_n.has(e)||(_n.add(e),Re[ap]({name:e,to:ag}))}if(Re.sort((e,t)=>Je(e[aV])-Je(t[aV])),at[ap](...Re[au](0,16)),st[ap](...Re[au](16)),at[ab]){const t=await tt(at.map(e=>e[aV]))
for(let n=0;n<at[ab];n++){const a=t[n],s=at[n]
a?(et.add(a[aj]),Be.ruled&&delete Be.ruled[a[aj]],Je(a[aj])<0&&a.world_changes?.[aE](e=>aD===e[am])?xt[ap]("Use World Update with recruit for "+a[aj]+bT):ag!==a[az]&&ar!==a[az]||a[az]===s.to?Ze.has(a[aj])||(a[az]===s.to||await vn(a,ag===s.to?I:null,!0,se-39,!1,s[cO])?(Ze.set(a[aj],s.to),Ye.set(a[aj],a),Ye.set(s[aV],a),a[az]!==s.to&&(ag===s.to&&e(a[bl]||"").trim()&&Ke[ap](a),s[bD]&&(Wt[a[aj]]=s[bD]),await a[aH](ag===s.to?{status:ag,last_fired_day:I}:{status:ar,...s[bD]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+I+". "+s[bD]}:{}}),ag===s.to?(Qe.set(a[aj],I),Xe.add(a[aj])):Ve.add(a[aj]),it++,Ue[ap](a[aj]+bH+s.to))):(s[bD]&&((Be.ruled||={})[a[aj]]={outcome:s[bD],updates:s[cO]}),on.has(a[aj])&&ze[ap](s))):He[ap](a[aj]+" is already "+a[az])):Ge[ap](s[aV])}}if(Le[b0])for(const e of await tt([...Le][au](0,3)))e&&await vn(e,null,!1,50)
const $n=[],xn=R?r[R]:null
let Sn=null
if(ht&&xn){const e=xn[bk](e=>e[1]>=I),t=e<0?xn[ab]:e
Sn=L(xn,Mt,n(0,t-(G?1:0)))
const a=ve?L(xn,ve,n(0,t)):null
G||null==te||!U||!Sn||a&&a[c3]===Sn[c3]||(G=!0,Sn=L(xn,Mt,n(0,t-1)))}const jn=qt("scan")
let qn=jn&&!Vt?n(0,Je(jn)):0
"end"!==jn||Vt||(qn=o[ab])
for(const e of Be.wait||[])!tn.has(e)&&!Xt.has(e)&&!Yt(e)&&Je(e)>=0&&(!Be[bC]?.[ad](e)||o[Je(e)][1]<=I&&!Te[ad](ck+e))&&(qn=a(qn,Je(e)))
const Cn=[...s([...Te[ac](e=>e[aI](ck)).map(e=>e[au](6)),...Xt])][ac](e=>Je(e)>=0&&!Yt(e)),On=[]
let Nn=qn
for(;Nn<o[ab]&&o[Nn][1]<=I&&On[ab]<(fn()||Be.thin?7:16);Nn++)Yt(o[Nn][0])||On[ap](o[Nn])
for(const e of o)Kt.has(e[0])&&!On[ad](e)&&On[ap](e)
const Mn=o[bk](e=>e[1]>I),In=qt("ahead"),Tn=In?Je(In):-1,En=Mn<0?-1:n(Mn,Tn>=0&&o[Tn][1]>I?Tn:Mn)
let Dn=En<0?[]:o[au](En,En+8)
const An=Cn.map(e=>o[Je(e)]),Fn=[...o[ac](e=>Zt.has(e[0])),...Sn?xn[au](Sn[c3],Sn.last+1)[ac](e=>!Yt(e[0])&&!Zt.has(e[0])):[]],zn=s(Fn.map(e=>e[0]))
for(const e of Ve)delete zt[e],Xt[a_](e)
nn()
const Wn=[...new Map([...An,...On,...Dn,...Fn].map(e=>[e[0],e]))[bi]()],Ln=Wn.map(e=>e[0]),Rn=Ln[ab]?await tt(Ln):[],Bn=new Map(Ln.map((e,t)=>[e,Rn[t]])),Pn=e=>{const t=Bn.get(e),n=t&&lt(t)
return aZ===n||a$===n}
for(let e=1;e<(Be.thin?1:3)&&En>=0&&!(Dn[ac](e=>Pn(e[0]))[ab]>=5);e++){const e=o[au](En+Dn[ab],En+Dn[ab]+8)
if(!e[ab])break
const t=await tt(e.map(e=>e[0]))
e[bB]((e,n)=>Bn.set(e[0],t[n])),Dn=Dn[aL](e)
for(const t of e)Wn[ad](t)||Wn[ap](t)}Wn.sort((e,t)=>Je(e[0])-Je(t[0]))
const Jn=Wn.map(e=>Bn.get(e[0])),Un=e=>Pn(Wn[e]?.[0]),Gn=[cf,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ad](z(ve))?ve:Mt,Hn=cf===z(Gn),Vn=i[bU][ac](([e,t])=>!Yt(e)&&t<=I||Ye.has(e)).map(e=>e[0])
await tt([...De,...Vn])
const Zn=[],Kn=ht&&!H&&!Hn&&Wn[aE](([e],t)=>Un(t)&&zn.has(e)&&/ - Arrival (at|in) /[a8](e))
for(let e=0;e<Wn[ab];e++){const t=Jn[e],[n,a]=Wn[e]
if(!t&&a<=I&&Ut(n),Un(e)&&!on.has(n)&&!tn.has(n))if(a<=I&&nt(t))await vn(t,null,!1,25)&&Jt(n)
else if(a<Nt&&!zn.has(n)&&!Xt.has(n))await dt(t,a)
else if(ht&&!H&&!Hn&&zn.has(n)&&/ - Arrival (at|in) /[a8](n)){if(!await vn(t,I,!1,25))continue
await ct(t,I),Ue[ap](t[aj]+": resolved (the crew reached it)")}else(a<=I||(G||H)&&zn.has(n))&&await vn(t,null,!1,25)&&a<=I&&Gt(t)&&Jt(n)}const Qn=e=>tn.has(e)||on.has(e),Yn=[]
if(ht&&(G||H))for(let e=0;e<Wn[ab];e++)Un(e)&&!Qn(Wn[e][0])&&zn.has(Wn[e][0])&&Yn[ap]({name:Wn[e][0],day:Wn[e][1],causes:W(Jn[e])})
const Xn=s(Yn.map(e=>e[aV])),ea=Mt?It(Mt):"",ta=e=>{const t=It(e)
return xe(ea,t)},na=!!U&&!G&&!H,aa=[],sa=[]
for(let t=0;t<Wn[ab];t++){const[n,a]=Wn[t],s=nt(Jn[t])
if(!Un(t)||Qn(n)||a>I||a<Nt&&!s&&!Xt.has(n)||Xn.has(n))continue
const i=Jn[t]&&Jn[t].danger
if(i&&i.id&&cL===i[cW]&&cX===(i.starts||cX)&&na&&e(i.where||"")[b_]("+")[aE](ta)&&!s){aa[ap]({name:n,day:a})
continue}if(ht&&!G&&zn.has(n))continue
const r=Jn[t],o=Tt(r)
if(Xt.has(n)||s||Dt(o))sa[ap]({name:n,day:a,causes:W(r)})
else{if(!await dt(r,a))continue
a>Nt&&e(r[bl]||"").trim()&&Ke[ap](r),Ue[ap](r[aj]+": resolved (off-screen)")}}const ia=Wn[ac]((e,t)=>e[1]<=I&&Un(t)&&!tn.has(e[0])&&(Cn[ad](e[0])||On[ad](e))).map(e=>e[0])[au](0,9),ra=On[bp](e=>{const t=Wn[a2](e)
return t>=0&&Un(t)&&!tn.has(e[0])&&e[1]<=I&&!ia[ad](e[0])}),oa=ra?Je(ra[0]):Nn,la=oa>=o[ab]?"end":o[oa][0],ca=oa<o[ab]&&o[oa][1]<=I&&!ra&&ia[ab]<9
let da="",ua=!1
for(let e=0;e<Wn[ab];e++)if(Wn[e][1]>I&&Un(e)){da=Wn[e][0]
break}!da&&En>=0&&En+Dn[ab]<o[ab]&&(da=o[En+Dn[ab]][0],ua=!0)
const fa=await tt(i.films.map(e=>e[0]))
for(let e=0;e<i.films[ab];e++){const[t,n]=i.films[e],a=fa[e]
if(!a||H)continue
const s=lt(a),r=aM==typeof a[a3]?a[a3]:n
if(!(aZ!==s&&a$!==s||r>I))if(r<Nt&&!nt(a)&&it<16){if(!await vn(a,r,!1,20))continue
await ct(a,r)}else(r>=Nt||nt(a))&&await vn(a,null,!1,10)&&sa[ap]({name:t,day:r,causes:W(a)})}if(!at[ab]&&!it&&ue(30)&&Be.at){const e=Object[aN](en)[bp](([e])=>!Lt.has(e)),t=e||Object[aN](Be.at)[bp](([e,[,t]])=>!Ft[e]&&o[t]&&!Be.inspected?.[ad](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await tt([i]))[0],l=ag===r?.[az]&&r[aW]&&Ae(r)[aE](e=>aK===e[am]&&q(e[ah])===n&&e.to===a)
l||xt[ap]("Confirm "+i+" against the live records."),l&&!await vn(r,r[aW],!1,23,!0)||((Be.inspected||=[])[ap](s),e&&(sn.has(n)&&(Be.at[n]=[a,s]),delete en[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of sn[bi]()){await e[aH]({[n]:s})
const r=Ft[t]||[]
r[0]=i?cQ:l(s),r[1]=a,Ft[t]=r}const ha=Date.now()-oe>(ne||2200),pa=Me(bE),ma=new Map(Ie(pa)[ac](Boolean).map(e=>[e[b_](cv)[0],e])),ga=[...ma[bi]()][bo]("\n"),wa=e=>{const[n,a,s,i,r,o,l,...c]=e[b_](cv)
return{id:n,scale:a,where:s,until:i,chance:t(r)||0,seen:o,faction:l,meet:c[bo](cv)}},ya=e=>[e.id,e[cW],e.where,e[cY],e.chance,e.seen,e[aq]||"",e.meet][bo](cv),va=new Map,ba=async e=>(va.has(e)||va.set(e,await ot(e)),va.get(e)),_a=["destroyed",bP,"remnant"],ka=[],$a=async(e,t,n)=>{if(!e||_a[ad](e[az]))return
const a={}
n&&cC===e[az]&&(a[az]=a$)
for(const n of[cZ,db])j[a2](t)>j[a2](e[n]||dm)&&(a[n]=t)
Object[cd](a)[ab]&&(await e[aH](a),it++,ka[ap](e[aj]+(a[az]?" is now active":"")+(a[cZ]||a[db]?(a[az]?", threat ":" threat rises to ")+t:"")))},xa=s()
for(const e of Ye[bi]())if(e&&Array[bS](e.ends_danger)&&ag===lt(e))for(const t of e.ends_danger)xa.add(t),ma[a_](t)
for(const n of s(Ye[bi]())){const s=n&&n.danger
if(!s||Qn(n[aj])||!s.id||!s[cW]||xa.has(s.id)||ha&&!Xe.has(n[aj]))continue
if(s[dp]&&e(s[dp])!==n[aj]){const[t]=await tt([e(s[dp])])
if(t&&ag===lt(t)){ma[a_](e(s.id))
continue}}const r=n[aj],l=e(s.id),c=s[cW],d=e(s.where||""),u=t(s.days)||0,f=t(s.chance)||0,h=s[aq]||null,p=s.threat||dm,m=s.starts||cX,g=e(s.meet||"")[aF](/\|/g,"/"),w=lt(n)
if(![aZ,a$,ag][ad](w)){ma[a_](l)
continue}const y=nt(n),v=o[bp](e=>e[0]===r),b=i.films[bp](e=>e[0]===r),_=v?v[1]:b?aM==typeof n[a3]?n[a3]:b[1]:I,k=ag===w
if(!k&&!ln.has(r)&&!y)continue
const $=!h||!Xe.has(n[aj])&&ma.has(l)&&null==te?null:await ba(h)
if($&&k&&(Xe.has(n[aj])||cC===$[az])&&await $a($,p,!0),$&&_a[ad]($[az])){ma[a_](l)
continue}if(!(k||cX===m&&_<=I&&!y)){ma[a_](l)
continue}const x=ma.has(l)?wa(ma.get(l)):null,S=na&&d[b_]("+")[aE](ta),j=Qe.has(n[aj])?Qe.get(n[aj]):aM==typeof n[aW]?n[aW]:_,q=k?S&&Xe.has(n[aj])?j:a(j,_):_
if(k&&!Xe.has(n[aj])&&!x&&u&&a(j,_)+u<I){ma[a_](l)
continue}const C=u?k&&x&&!Xe.has(n[aj])&&aq!==x[cY]?t(x[cY]):q+u:aq
aM==typeof C&&C<I?ma[a_](l):ma.set(l,ya({id:l,scale:c,where:d,until:C,chance:f,seen:x?x.seen:"",faction:h||"",meet:g}))}for(const[e,n]of[...ma]){const a=wa(n)
if(aq!==a[cY]&&t(a[cY])<I)ma[a_](e)
else if(null!=te){const t=a[aq]?await ba(a[aq]):null
t&&_a[ad](t[az])&&ma[a_](e)}}const Sa=Oe[ad](cM)?"new_world":Oe[ad](bv)||Oe[ad](cA)?bv:Oe[ad]("blue")?"four_blues":"",ja=[],qa=[],Ca=[],Oa=s()
for(const[e,t]of[...ma]){const n=wa(t),a=n.meet+(aq===n[cY]?"":" (until Day "+n[cY]+cz),s=cL===n[cW]&&n.where[b_]("+")[aE](ta)
s&&na?n.seen||(ja[ap](a),Oa.add(e),ma.set(e,ya({...n,seen:"1"}))):!n.seen||na&&s||ma.set(e,ya({...n,seen:""})),"sea"===n[cW]&&Sa&&n.where===Sa&&!na?qa[ap](a):"world"===n[cW]&&Ca[ap](a)}for(const t of aa[au]()){const n=Ye.get(t[aV]),a=n&&n.danger?[t[aV],e(n.danger.id)]:null
a&&ma.has(a[1])?t.tell=Oa.has(a[1]):(aa.splice(aa[a2](t),1),sa[ap]({name:t[aV],day:t.day,causes:n?W(n):[]}))}const Na=[...ma[bi]()][au](-16).map(e=>({text:M(e,160),state:cb})),Ma=Na.map(e=>e[a1])[bo]("\n")!==ga,Ia=/grand line|paradise|new world/[a8](Oe)&&I>42&&I<54?["Grand Line Storm Season (days 43 to 53)"]:[],Ta=[],Ea=[],Da=[]
de=1+(De[b0]>=3&&!at[ab]&&!Kn?14:0)
const Aa=ue(2)?await f(game,"Forms")||{}:null,Fa=s(Aa&&Aa.done||[]),za=s(Aa&&Aa.wait||[]),Wa=Aa?[...Fa][bo](cv)+"/"+[...za][bo](cv):"",La=Aa?i.forms[ac](([e,t,,n])=>!Fa.has(e)&&(n||!Yt(e))&&(Ye.has(e)||za.has(e)||I>=t)):[]
let Ra=0
for(;Ra<La[ab]&&ue(1+La[au](0,Ra+1)[ac](e=>!Ye.has(e[0]))[ab]);)Ra++
La[au](Ra)[bB](e=>za.add(e[0]))
const Ba=await tt(La[au](0,Ra).map(e=>e[0])),Pa=[]
for(La[au](0,Ra)[bB](([e,t,n,a],s)=>{const i=Ba[s]
if(!i||Qn(e))return
const r=lt(i)
if(ar===r)return Fa.add(e),void za[a_](e)
ag===r||a&&I>=t&&(Yt(e)||ln.has(e))?Pa[ap]([e,n]):(Yn[aE](t=>t[aV]===e)||sa[aE](t=>t[aV]===e))&&Da[ap](e+" opens "+n[bo](bQ))});Pa[ab]&&!ue(1+Pa[aU](e=>e[1])[ab]);){const[e,t]=Pa.pop()
Ea[ap](...t),za.add(e)}const Ja=Pa[aU](e=>e[1])
if(Ja[ab]){const e=await game.files("Form").getMany(Ja)
let t=0
for(const[n,a]of Pa){let s=!0
for(let n=0;n<a[ab];n++){const n=e[t++]
n&&!n.awakened&&(n.source&&n[ah]&&!ue(2)?(Ea[ap](n[aj]),s=!1):n.source&&n[ah]&&!(await rt(n[ah])||{sources:[]})[br]?.[aE](e=>q(e)===q(n.source))?s=!1:it+1>=ae||le()?(Ea[ap](n[aj]),s=!1):(await n[aH]({awakened:!0}),it++,Ta[ap]({form:n[aj],kind:n.kind||""})))}s?(Fa.add(n),za[a_](n)):za.add(n)}}de--,Aa&&Wa!==[...Fa][bo](cv)+"/"+[...za][bo](cv)&&it<ae&&ue(1)&&(await h(game,"Forms",{done:[...Fa],wait:[...za]}),it++)
const Ua=e=>Ae(e)[ac](e=>aK===e[am]&&e[ah]&&e.to),Ga=[...Xe][ac](e=>ag===(Ze.get(e)||ag)&&Ua(Ye.get(e))[ab]),Ha=Ga[ab]>0||[...Ve][aE](e=>Ua(Ye.get(e))[ab])||Te[aE](e=>/^(go|off): /[a8](e)),Va=Me(cu),Za=s((Va&&Va[bU]||[]).map(e=>e[a1])),Ka=[],Qa=[],Ya=[],Xa=i[bU].map(([e])=>Ye.get(e)),es=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[av]||e[bh]===t[bN]),ts=(e,t)=>({slug:e[bN],referenceId:e[av],fileTypeSlug:t}),ns={},as=async e=>{if(!ue(3))return ns
const t=await rt(e)||(S[e]?await rt(S[e]):null),n=t?null:await ot(e),a=t||n,s=t?a0:"resource_stash"
return a?ue(1+(a[s]||[])[ab])?{file:await game.files(t?cT:"Faction").get(a.$id,{include:[s]}),field:s}:ns:null}
for(const e of i[bU].map((e,t)=>t).sort((e,t)=>un(i[bU][t][0])-un(i[bU][e][0]))){const[t,n,a,s]=i[bU][e],r=Xa[e]
if(!r||Qn(t))continue
const o=lt(r)
if((!r[cp]?.[ab]&&ln.has(t)||ag===o)&&ar!==o&&(ht&&ag===o||(s||!ht)&&I>=n))for(const[e,n,s]of a){const a=M(e+bH+n+cB+(s||"gone"),150)
if(Za.has(a))continue
if(it+2>ae||Ka[ab]>=(Ha?2:3)||!ue(2)||le()){Qa[ap](a)
continue}const i=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=i&&await as(n),l=i&&s&&o&&o!==ns?await as(s):null
if(o===ns||l===ns){Qa[ap](a)
continue}if([o,l][aE](e=>a0===e?.field&&$t(r,e[cx]))){Ya[ap](a),Za.add(a)
continue}const c=o?(o[cx][o.field]||[]).map(e=>({...e})):[],d=i?c[bp](e=>es(e[bJ],i)&&(e[by]||0)>0):null
if(Ya[ap](a),Za.add(a),!d)continue
d[by]-=1
const u={}
if(a0===o.field&&!c[aE](e=>es(e[bJ],i)&&(e[by]||0)>0)){const e={...o[cx][aO]||{}}
let t=!1
for(const n of[b3,bR,"worn"])e[n]&&es(e[n],i)&&(e[n]=null,t=!0)
const n=e[aR]||[]
n[aE](e=>es(e,i))&&(e[aR]=n[ac](e=>!es(e,i)),t=!0),t&&(u[aO]=e)}if(await o[cx][aH]({[o.field]:c[ac](e=>(e[by]||0)>0).map(e=>({...e,item:e[bJ]})),...u}),it++,s&&l){const e=(l[cx][l.field]||[]).map(e=>({...e})),t=e[bp](e=>es(e[bJ],i))
t?t[by]=(t[by]||0)+1:e[ap]({item:i,quantity:1}),await l[cx][aH]({[l.field]:e.map(e=>({...e,item:e[bJ]}))}),it++}Ka[ap](e+(s?cB+s:" leaves play")+cj+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cz)}}de=0
const ss=[...s([...Ee(bq),...Xe,...[...Ve][ac](e=>Fe(Ye.get(e))[ab])])],is=[],rs=[]
let os=0,ls=0,cs=Ha?1:0,ds=!1
const us=e=>{is[ap](e)},fs=Ee(bg),hs=ss[ab]?await tt(ss):[]
for(let t=0;t<ss[ab];t++){const r=hs[t],o=Fe(r)
if(!r||/^(sch|act)/[a8](lt(r))||r[b2]||!o[ab])continue
const l=o[bm]((e,t)=>e+(/s_fr/[a8](t[am])?3:/s_fa/[a8](t[am])?2:1),0),c=o[bm]((e,t)=>e+(t[ah]?1:0)+(t[aq]?1:0)+(dc===t[am]||b8===t[am]?1:0)+(cD===t[am]?3:0)+(t.moves||[])[ab],0)
if(os>=4||os&&cs+o[ab]>12||!ue(c)||it+l+1>ae||le()){rs[ap](ss[t])
continue}const d=o[ac](e=>bI===e[am]&&e[ah]).map(t=>e(t[ah][bh]||t[ah][aV]||t[ah])+"  ")
if(ds||d[ab]&&fs[ab]&&m(bg,[...s([...fs,...d])])[ab]>2){ds=!0,rs[ap](ss[t])
continue}os++,cs+=o[ab]
const u=r[aj][aF](/^\[[A-Z0-9]+\] \d+ - /,""),f=e=>us("Not applied: "+e+u+cz)
for(const t of o){const s=t[ah]?await rt(t[ah]):null,o=t[aq]?await ot(t[aq]):null,l={},c=t[ah]&&!s&&(t[ah][bh]||t[ah])||t[aq]&&!o&&(t[aq][bh]||t[aq])
if(c){f(t[am]+": no file "+e(c)+cj)
continue}if(s&&(Pe[s[aj]]||bA===s[af])){f(s[aj]+" is dead ("+t[am]+bQ)
continue}const d=bI===t[am]?x[a8](t[ah]?.[bh])&&$t(r,s):$t(r,s)||aD===t[am]&&s&&bt(s)&&k
if(d!==k||bI!==t[am])if(d)f(s[aj]+b$+d+cj+t[am]+bQ)
else{if(aD===t[am]&&s&&o){const e=(s[bd]||[])[ac](e=>e),n=ts(o,aq)
e[aE](e=>es(e,o))||(l[bd]=[...e,n]),t.primary&&(l[al]=n),a6===s[af]&&a6===i.base[q(s)]?.[2]&&(l[af]=aQ)
const a=(o.roster||[])[ac](e=>e),r=e=>es(e.member,s)
a[aE](r)||(await o[aH]({roster:[...a,{member:ts(s,ah)}]}),it++),us(s[aj]+" joins "+o[aj])}else if("leaves_faction"===t[am]&&s&&o){const e=e=>es(e,o)
l[bd]=(s[bd]||[])[ac](t=>!e(t)),e(s[al])&&(l[al]=null)
const t=(o.roster||[])[ac](e=>e&&!es(e.member,s))
t[ab]!==(o.roster||[])[ac](e=>e)[ab]&&(await o[aH]({roster:t}),it++),us(s[aj]+" leaves "+o[aj])}else if([c9,a6,bA][ad](t[am])&&s)(bA===t[am]||a6===t[am]&&aQ===(s[af]||aQ))&&(l[af]=t[am]),us(s[aj]+b$+t[am])
else{if(cc===t[am]&&o&&!_a[ad](o[az])){await o[aH]({status:t[dd]||bP}),it++,us(o[aj]+b$+(t[dd]||bP))
continue}if(dc===t[am]&&s&&t[cS]){const e=await rt(t[cS])
if(e){const i=(s[bW]||[])[au](),o=t=>t&&es(t[cS],e),c=i[bk](o),d=c<0?{person:ts(e,ah),bond:"",status:a$,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][cV]||[])[au]()}
d[aV]=e[aj]
for(const e of["trust","affection","respect","fear",cE])aM==typeof t[e]&&(d[e]=n("fear"===e||cE===e?0:-5,a(5,t[e])))
t[dc]&&(d[dc]=t[dc]),t[cU]&&(d[cU]=t[cU]),d[cV]=p(d[cV],ci+(Qe.get(r[aj])||I)+bH+u),c<0?i[ap](d):i[c]=d,l[bW]=i,us(s[aj]+" now sees "+e[aj]+" as "+(t[dc]||df))}}else if(b8===t[am]&&o&&t[dq]&&t.stance){const e=await ot(t[dq])
if(e){const n=(e.relations||[])[au](),a=n[bk](e=>e&&es(e[aq],o)),s={...a<0?{}:n[a],faction:ts(o,aq),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[ap](s):n[a]=s,await e[aH]({relations:n}),it++,us(e[aj]+dg+t.stance[aF]("_",b$)+" toward "+o[aj])
continue}}else if((cF===t[am]||"loses_item"===t[am])&&s&&t[bJ]){const n=e=>e&&(e[ak]&&t[bJ][ak]?e[ak]===t[bJ][ak]:(e[bh]||e)===(t[bJ][bh]||t[bJ])),a=(s[a0]||[])[au](),i=a[aE](e=>n(e[bJ])),r=e(t[bJ][bh]||t[bJ])[aF](/-/g,b$)
if(cF===t[am]){i||(l[a0]=a[aL]([{item:t[bJ],quantity:1,key:e(t[bJ][bh]||t[bJ][ak]||bJ)}]))
const o={...s[aO]||{}}
b3!==t[dr]||n(o[b3])||(l[aO]={...o,...l[aO]||{},weapon:t[bJ]}),bR!==t[dr]||n(o[bR])||(l[aO]={...o,...l[aO]||{},offhand:t[bJ]}),"accessory"!==t[dr]||(o[aR]||[])[aE](n)||(l[aO]={...o,...l[aO]||{},accessories:(o[aR]||[])[aL]([t[bJ]])}),Object[cd](l)[ab]&&us(s[aj]+" now has the "+r+(t[dr]&&"carried"!==t[dr]?cj+t[dr]+cz:""))}else if(i){l[a0]=a[ac](e=>!n(e[bJ]))
const e={...s[aO]||{}}
let t=!1
for(const a of[b3,bR])n(e[a])&&(e[a]=null,t=!0);(e[aR]||[])[aE](n)&&(e[aR]=(e[aR]||[])[ac](e=>!n(e)),t=!0),t&&(l[aO]=e),us(s[aj]+" no longer has the "+r)}}else if(cD===t[am]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[bp](e=>e.kit_name===t.fruit),r=o||await rt(t[cS]),c=s&&s[aC]||[],d=e&&r&&!(s&&(s[br]||[])[aE](e=>/-no-mi/[a8](e&&(e[bh]||e[bN]))))&&(i?cb===i.state&&q(i[aq]||i[ah])===r[av]&&(r[b4]||[])[aE](e=>e.id===i.id):bA===r.vital_status||/: dead\b/[a8](r[cr]||""))
d&&s&&(l[br]=[...s[br]||[],e],l[aC]=[...c,...(t.moves||[])[ac](e=>!c[aE](t=>q(t[ao])===q(e[ao])))]),d&&i&&(await r[aH]({resource_devil_fruits:r[b4][ac](e=>e.id!==i.id)}),await n[aH]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),it+=2),us((s?s[aj]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bI===t[am]&&s){const n=ft[aE](t=>e(t)[aP]()===e(s[aj])[aP]()),a=s[bf]||1
if(!n&&t[bf]>a){l[bf]=t[bf],fs[ap](s[aj])
const e=t[bf]-a
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bu]]??10)),s[a9]>=s[a7]&&(l[a9]=s[a9]+e*(bw===s[bu]?8:4)),l[cg]=[...s[cg]||[],{kind:bf,label:"Canon: "+u+": level "+a+" -> "+t[bf]}]}if(!n&&t.moves?.[ab]){const n=e=>e&&(e[ak]||e[av]||e[bh]||e[bN]),a=(e,t)=>e&&t&&(e[ak]&&t[ak]&&e[ak]===t[ak]||e[bh]&&t[bh]&&e[bh]===t[bh]),i=(s[aC]||[]).map(e=>({...e})),r=[],o=[...s[br]||[]],c=await game.files("Technique").getMany(t.moves.map(e=>e&&e[ao]||""))
for(const[l,d]of t.moves[aN]()){if(!d||!d[ao]||i[aE](e=>a(e[ao],d[ao])))continue
if(!c[l]){us("Technique "+e(d[ao][bh]||"?")+" is gone: "+s[aj]+" did not learn it ("+u+cz)
continue}const t={technique:d[ao],core_power:d[aA]||1,ultimate_slot:d[aB]||0},f=d[bX]?i[bk](e=>a(e[ao],d[bX])):-1
if(d[bX]&&f<0)us(s[aj]+bH+e(d[bX][bh]||n(d[bX]))+" is not on the sheet, so "+e(d[ao][bh]||n(d[ao]))+" was not added ("+u+cz)
else{f>=0?i[f]=t:i[ap](t),r[ap](e(d[ao][bh]||n(d[ao]))[aF](/-/g,b$))
for(const t of c[l][br]||[])/^(armament|observation|conquerors)-haki$/[a8](e(t&&(t[bh]||t[bN])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bh]||n[bN]))===e(t[bh]||t[bN]))&&o[ap](t)}}o[ab]>(s[br]||[])[ab]&&(l[br]=o),r[ab]&&(l[aC]=i,l[bf]||fs[ap](s[aj]),us(s[aj]+" learns "+r[bo](bQ)))}const i=[dh,"grunt",bF,"officer","boss","saga-boss","legend"]
t[aS]&&i[a2](t[aS])>i[a2](s[aS]||dh)&&(l[aS]=t[aS]),Object[cd](l)[ab]&&us(s[aj]+" grows"+(l[bf]?" to level "+l[bf]:"")+(l[aS]?cj+l[aS]+cz:""))}}if(s&&null!=t[bZ]&&ar!==lt(r)&&!$t(r,s)){const e=q(s),n=Je(r[aj])
n>=(Be.ranks?.[e]??-1)&&((Be.ranks||={})[e]=n,t[bZ]&&!B({primaryFaction:l[al]||s[al]})?(Be.owed||={})[e]=t[bZ]:(s.rank_held||"")!==t[bZ]&&(l.rank_held=t[bZ],us(s[aj]+(t[bZ]?dg+t[bZ]:" holds no rank now"))))}if(s&&Object[cd](l)[ab]&&(await s[aH](l),it++,l[af]||al in l)){const e=Ft[q(s)]||[i.base[q(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[q(s)]?.[2]||aQ,al in l&&(e[3]=l[al]?.[bh]||""),Ft[q(s)]=e}}}await r[aH]({world_changes_applied:!0}),it++,is[ab]&&us("("+u+cz)}const ps=[]
for(const e of s(fs)){if(ps[ab]||os||ls>1||!ue(32)||it+2>ae||le()){ps[ap](e)
continue}const t=await rt(e)
if(!t)continue
const n={$type:ah,name:t[aj]}
for(const e of[bf,bu,aY,bx,aC,"flaws","hp",a9,"race_mods","stat_mods",du,"innate"])n[e]=t[e]
const{sheet:a}=K(JSON.parse(JSON[ay](n)),t[bf]||1,t[bu],await Q(game,n)),s={}
for(const e of[aY,bx,aC,t.hp>=t.max_hp&&"hp",t[a9]>=t[a7]&&a9])null!=a[e]&&(s[e]=a[e])
Object[cd](s)[ab]&&(await t[aH](s),it++),ls++}let ms=null
try{const e=ue(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,I)-1)/365)
e&&t>(e.current_year||1522)&&it<ae&&(await e[aH]({current_year:t}),it++,ms=t)}catch(e){}let gs=-1
for(let e=0;e<Wn[ab];e++)if(Un(e)&&Wn[e][1]>I){gs=e
break}const ws=[]
for(let e=0;e<Wn[ab]&&ws[ab]<5;e++)Un(e)&&Wn[e][1]>I&&ws[ap]({name:Wn[e][0],day:Wn[e][1],days_remaining:Wn[e][1]-I})
const ys=Ee(di),vs=Ee(cG),bs=[...s(ys[aL](Ga))],_s=[...s(vs[aL]([...Ve][ac](e=>Ua(Ye.get(e))[ab])))],ks=[...s(Ee(cH)[aL](Ke.map(e=>e[aj])))],$s=[],xs=13-ia[ab]-m(bq,rs)[ab]-m(bg,ps)[ab]>0
let Ss=0
for(const t of ks){const n=ue(6)&&it+3<=ae
if(xs&&m(cH,$s[aL]([t]))[ab]<2&&(!n||Ss>=2||le())){$s[ap](t)
continue}if(!n){us("Not remembered at its place: "+t)
continue}const a=Ke[bp](e=>e[aj]===t)||(await tt([t]))[0],s=a&&ag===(Ze.get(t)||a[az])&&e(a[bl]||"").trim()?Tt(a):"",i=a&&a[aw]&&aw===a[aw][bc]?a[aw]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&ue(1)?await e(i):null)}catch(e){r=null}const o=r&&T(r,ci+(Qe.get(t)||a[aW]||I)+bH+e(a[bl]).trim(),"world")
try{o&&(await r[aH](o),it++,Ss++,(Be.printed||=[])[ap](l(o[bM][o[bM][ab]-1])))}catch(e){}}const js=[],qs=[]
let Cs=!1
for(const e of[...Be[c$]||[],...Ke.map(e=>[Tt(e),e[bl].trim()])])Dt(e[0])?Be[c$]?.[ad](e)&&qs[ap](e):js[ab]<5?js[ap](e[1]):(qs[ap](e),Cs=!0)
if((qs[ab]||Be[c$])&&(Be[c$]=qs),ue(7)&&it+3<=ae){const e=await d(game,!1),t=e?.[ch]?.News
if(t?.[ab]){Object[cd](E)[ab]||await D(game)
const n=e=>{const t=It(O(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[a8](t)?"dawn-island":t},a=!ve||["ship","ship-compartment"][ad](fe[bL][cx]?.[bc]),s=be||(a?U:ve),i=e.jobs?.[cq],r=be&&fe[cJ].to?n(be)!==n(fe[cJ].to):a&&(i?.started||i?.left)
let o=s
const l=t[ac](({t:e,i:t})=>!(r||!(!s||Array[bS](t)&&t[aE](e=>n(e)===n(s))))||!js[ad](e)&&(js[ab]>=5?(o="",!0):(js[ap](e),!1)))
l[ab]!==t[ab]&&(await h(game,"News",l[ab]?l:null),it++),Be.calendarNewsFrom=l[ab]?o:""}}let Os=[],Ns=[]
if(bs[ab]||_s[ab]){const t=13-ia[ab]-m(bq,rs)[ab]-m(bg,ps)[ab]-($s[ab]?1:0)
if((os>=2||Ka[ab]>=2||ls||!ue(4)||le())&&m(di,bs)[ab]+m(cG,_s)[ab]<=t)Os=bs,Ns=_s
else{let t=0
const s=n(0,a(8,se-ce-3)),i=bs[ac](e=>Ye.has(e)||t++<s)
Os=bs[ac](e=>!i[ad](e))
const r=await tt(i),o=Be.at||={},l=Be.off||=[]
i[bB]((t,n)=>{for(const a of Ua(r[n])){const n=q(a[ah]),s=Je(t)
!n||Rt(a[ah])||Pt[t]?.[aJ][ad](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],$n[ap](e(a[ah][bh]||n)+bH+a.to))}})
for(const e of _s)l[ad](e)||l[ap](e)}}Object[cd](Ft)[ab]&&(Be.states=Ft),Object[cd](Wt)[ab]&&(Be[c8]=Wt)
const Ms=s(Be[bC]||[])
for(const e of Ve){for(const[t,n]of Object[aN](i.needs))n[ad](Je(e))&&Ms.add(o[t][0])
const t=Be.off||=[]
Wt[e]&&!t[ad](e)&&t[ap](e)}for(const e of Ms)[ag,ar][ad](Ze.get(e)||Ye.get(e)?.[az])&&Ms[a_](e);(Be[bC]||Ms[b0])&&(Be[bC]=[...Ms])
const Is=[...st,...ze],Ts=!!Be.thin
let Es=Cs||on[b0]||Is[ab]||Os[ab]||Ns[ab]||ha||Zn[ab]||ca||ua||rs[ab]||ps[ab]||Ea[ab]||Qa[ab],Ds=it||Ue[ab]||!H&&(oa!=qn||da!=In)||js[ab]||$n[ab]||Os[ab]<ys[ab]||Ns[ab]<vs[ab]||le()
const As=!G&&!H&&(re||at[ab]||Be.refill)
delete Be.refill
let Fs=!1
const zs=()=>{Es=!ne,Be.refill=1,Fs=!0,Ts||(Ds=1)}
if(As&&Es)Be.refill=1
else if(As){const e=Object[cd](zt)[ac](e=>!rn[aE](t=>t[bV]===e)&&!et.has(e))
for(let t=0;t<e[ab]&&rn[ab]<3;){const n=e[au](t,t+(3-rn[ab]))
if(t+=n[ab],!ue(2+n[ac](e=>!Ye.has(e))[ab])||le()){zs()
break}dn=1
const a=await tt(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[aZ,a$][ad](lt(s))?(await vn(s,null,!1,2),zt[t]||(Ds=1)):(delete zt[t],nn(),Ds=1)}if(dn=0,on[b0]){zs()
break}}}(Be[cR]||Object[cd](Pt)[ab])&&(Be[cR]=Pt),(Be.local||Xt[b0])&&(Be.local=[...Xt])
for(const[e,[,t]]of Object[aN](en))(Be.at?.[e]?.[1]>=t||Ft[e]?.[1]>t)&&delete en[e]
Object[cd](en)[ab]&&(Be.passengers=en),(Be.wait||Xt[b0]||tn[b0]||Ms[b0])&&(Be.wait=[...s([...tn,...Ms,...Xt])],Be.review=zt),Es||H||(Be.calendarDay=I,G||delete Be.fresh),Fs||Es&&!Ds?Be.thin=1:delete Be.thin
const Ws=sa[ac]((e,t)=>t<8||e[aV][aI]("[MOV]")),Ls=[...Ws,...Yn[au](0,12)].map(e=>e[aV]),Rs=(e,t,n=e=>e[bV])=>{const a=rn[ac](t).map(n)
return a[ab]?bQ+e+bH+JSON[ay](a):""},Bs=e=>!e[aT]&&cn.get(e[bV]),Ps=rn[ab]?"Run Next Canon Event with reviewed: "+JSON[ay](rn.map(e=>e.reviewed))+Rs("happened",Bs)+Rs(c8,e=>!e[aT]&&!Bs(e),e=>({event:e[bV],outcome:_}))+Rs(ar,e=>e[aT])+bT:Ls[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Ls.map(e=>JSON[ay](e))[bo](bQ)+bT:null,Js=!Es&&ye,Us=Js&&!Yn[aE](e=>e.day<=I),Gs=rn[ab]||sa[ab]||Yn[ab],Hs=Be.asked===me
!Us||Gs&&!Hs&&Be.sail!==me?Js&&(Be.asked=me,Be.ask=Ps):(Be.sail=me,delete Be.asked,delete Be.ask)
const Vs=Us&&Gs&&Be.sail===me,Zs=Js&&(Vs||Hs||/^ship/[a8](fe[bL]?.[cx]?.[bc]))?"Run Sail with progress true.":null
JSON[ay](Be)!==At&&await h(game,cP,Be)
const Ks=e=>game.currentState.update({trackers:{[b]:e}})
let Qs=null
const Ys=m(bq,rs)[aL](m(bg,ps),m(cH,$s))[aL](m(di,Os),m(cG,Ns)),Xs=e=>({text:M(e,160),state:cb})
if(H){if(Ne&&Ma||Ys[bo]("\n")!==Te[ac](e=>w[a8](e))[bo]("\n")){const t=(Ne&&Ne[bO]||[])[ac](e=>!(a4===e.kind&&bE===e[b5])).map(t=>a4===t.kind&&a5===t[b5]?{...t,items:(t[bU]||[])[ac](t=>!w[a8](e(t[a1]||"")))[aL](Ys.map(Xs))[au](0,16)}:t)
Ys[ab]&&!t[aE](e=>a4===e.kind&&a5===e[b5])&&t[ap]({kind:a4,label:a5,hidden:!0,items:Ys.map(Xs)}),await Ks({lasts:c7,fields:Na[ab]?t[aL]([{kind:a4,label:bE,hidden:!0,items:Na}]):t})}}else{const e=Me(bz,a1),t=null!=te?"Turn "+te:e?e[a1]:"Not yet run"
let a,s,i,r
if(gs>=0){const[e,t,o]=Wn[gs]
Qs={name:e,day:t,days_remaining:n(0,t-I),place:o?C(o):null,causes:W(Jn[gs])}
const l=o&&!(zn.has(e)&&!G)
a=e,s=Qs[dj],i=ee||(ht?l?bK+t+". It waits for the crew at "+C(o)+(Ht&&Wn[gs][3]?bT:" until that day, then check its causes."):bK+t+". It happens when its causes hold, not by date.":bK+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Jn[gs]},fields:[{kind:a1,label:c_,text:ci+t}]}]}else a=ca||ua?"Reading the calendar":"None left in the calendar",s=0,i=ee||(ca||ua?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:c7,fields:[{kind:a1,label:cy,text:M(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aM},{kind:a1,label:"Timing",text:M(i,160)},{kind:b6,label:"Canon event file",each:[{kind:a1,label:c_,text:"Unknown"}],entries:e},{kind:a1,label:bz,text:M(t,160)},{kind:a4,label:a5,hidden:!0,items:["scan: "+la,"ahead: "+da,"start: "+Nt][aL](ia.map(e=>ck+e))[aL](Ys)[au](0,16).map(Xs)},...Za[b0]?[{kind:a4,label:cu,hidden:!0,items:[...Za][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Na[ab]?[{kind:a4,label:bE,hidden:!0,items:Na}]:[]]})
try{await Ks(o(r))}catch(e){await Ks(o(r.map(e=>({...e,ref:{name:e.ref[aV]}}))))}}const ei=xt.map(e=>c0+e),ti=(e,t,n)=>e[ab]&&ei[ap](t+e[bo]("; ")+n)
js[ab]&&ei[ap]("Give the news in one brief News Coo delivery. Let the crew respond."),rn[ab]&&ei[ap](c0+rn.map(e=>e[bV]+(e[aT]?" cannot happen off-screen: "+e[aT]+". Rule it diverged unless played.":cn.has(e[bV])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+$:" happens off-screen unless played: its people are free."+$)+(e[df][0]?b$+M(e[df][0],210)[aF](/[^.…]$/,"$&."):""))[bo](b$)),ti(He,"Not changed: ",". A settled canon event keeps its ruling."),ti(Ge,"No World Event file is called: ",". Use the exact names given.")
const ni=e=>Ta[ac](t=>"era"===t.kind===e).map(e=>e.form),ai=ni(!0),si=ni(!1)
if(ai[ab]&&ei[ap]("New lasting looks opened: "+ai[bo](bQ)+". Run Transform with the character and that form when they are in a scene."),si[ab]&&ei[ap]("Forms now Ready: "+si[bo](bQ)+bT),ms&&ei[ap]("A new year began: it is now "+ms+bT),ti(is,"The world changed: ",". Tell the player only what their character would hear."),ti(Ka,"Canon items changed hands: ",bT),on[b0]&&ei[ap]("World changes are waiting, so "+on[b0]+" canon event(s) wait for the next run."),ti(Da,"If it took place in play, name it in happened: ",bT),Zt[b0]&&!G&&!H)for(const[e]of Fn)aa[ab]<6&&Zt.has(e)&&Pn(e)&&!Qn(e)&&!aa[aE](t=>t[aV]===e)&&aa[ap]({name:e,day:I,tell:1})
if(aa[ab]){const e=aa[ac](e=>e.tell),t=e[ab]
ei[ap]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:aa).map(e=>e[aV])[bo]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}ti(ka,"Factions changed: ",bT),ti(ja,"Danger on this island: ",". Put it in a scene during this stay."),ti(qa,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),ti(Ca,"World danger: ",". Use it in news and rumor."),ti(Ia,"Weather now: ",". Play its rough seas on every voyage while it lasts."),Vs?ei[ap]("The port check is done. Open rulings wait for the next calendar check."):sa[ab]&&ei[ap](sa[ab]+" canon event(s) are due without the crew and need a ruling."),Yn[ab]&&!Vs&&ei[ap](Yn[ab]+" event(s) of the stay just left need a ruling. One whose canon day has not come may wait."),ei[ap](H?Yn[ab]?"":"Nothing of that stay is open.":Qs?"Next: "+Qs[aV]+" (canon day "+Qs.day+bQ+Qs[dj]+" days by the calendar).":ua||ca?"Still reading the calendar.":"No canon event is still to come.")
const ii={reviewed:Is[ab]?Y:null,instead:Is[ac](e=>e[bD]).map(e=>({event:e[aV],outcome:e[bD],updates:e[cO]})),happened:Is[ac](e=>ag===e.to).map(e=>e[aV]),diverged:Is[ac](e=>ar===e.to&&!e[bD]).map(e=>e[aV])},ri=Object[aN]({...ie,...ii})[ac](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bS](e)&&!e[ab])).map(([e,t])=>e+bH+JSON[ay](t))
return{tell_them:ei[ac](Boolean)[bo](b$),...rn[ab]?{review:rn}:{},...ne&&{firsts:St,say:ei},next_call:Vs?Zs:rn[ab]?Ps+" If all rulings must wait, stop without calling again.":Ps||Zs,run_again:Es&&Ds?"Run Next Canon Event again with "+(ri[ab]?ri[bo](bQ):"no input")+bT:null,next:Qs,upcoming:ws,due_now:Ws,behind_you:Yn[au](0,12),marked:Ue,news:js,due_here:aa.map(e=>({name:e[aV],day:e.day})),dangers:ja[ab]||qa[ab]||Ca[ab]?{here:ja,at_sea:qa,world:Ca}:null,forms_opened:Ta.map(e=>e.form),items_moved:Ka,world_changes:is,moved:$n[au](0,12)}})})
const U=e=>null==e?null:bb==typeof e?e:e[ak]||e[bh]||null,G=(e,t)=>(e?.innate?.[bx]||[])[ac](e=>{return a=t,U((n=e)[bG])===U(a[bG])&&(n[ax]||"")===(a[ax]||"")
var n,a})[bm]((e,t)=>e+(t[bZ]||1),0),H=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[b9]||0):0,V=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Z=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aL](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>U(t.flaw)===U(n.flaw)&&((t[ax]||"")===(n[ax]||"")||!(t[ax]&&n[ax])&&new Set(e[ac](e=>U(e.flaw)===U(t.flaw)&&e[ax]).map(e=>e[ax]))[b0]<2))(s,e,n))?0:H(t,Math.max(1,n[bZ]||1),0)}
function K(e,t,s,i){const r=JSON.parse(JSON[ay](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bb==typeof t?t:t[ak]]||n[bb==typeof t?t:t[bh]]||null},c=e=>l(i[bG],e),d=e=>l(i[ao],e),u=r[bf]||1,f=r[bu]||"normal",h=n(1,a(30,t)),p=s||f,m={name:r[aV],old_level:u,new_level:h,old_type:f,new_type:p,refused:[]}
r[bf]=h,r[bu]=p
const g=e=>{const t=d(e[ao])
return t?(t.technique_level||0)-(t[aA]||0):null},w=e=>{const t=g(e)
return null==t?null:e[aA]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bG])
if(!e)return null
t+=H(e,n(1,a[bZ]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[ao])
return Boolean(t)&&("none"===t.core||t.mode&&ao!==t.mode)},b=e=>{const t=d(e[ao])
if(v(e))return e[aA]
const n=y(t)
return null!=n?n:a(23,t&&aM==typeof t[cl]?t[cl]:23)}
if((()=>{for(const e of r[aC]||[]){const t=y(d(e[ao]))
null!=t&&(e[aA]=t)}})(),o){for(const e of r[aC]||[]){const t=g(e)
if(null==t){m[c1][ap]("no Technique file for a row")
continue}const n=(e[aB]||0)>0?h+3:h,s=a(b(e),n-t)
s>e[aA]&&(e[aA]=s)}return{sheet:r,report:m}}const _=25+3*(h-1),k=h+7,$=(r.flaws||[])[bm]((e,t)=>{return e+Z(r,(n=t.flaw,l(i.flaw,n)||(r[du]||[])[bp](e=>U(e.flaw)===U(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=h,(bw===(t=p)?25+7*(e-1):[bF,cm,co][ad](t)?10+3*(e-1):20+6*(e-1))+a(h+7,$)+j
var e,t},C=()=>(r[bx]||[])[bm]((e,t)=>e+H(c(t[bG])||{},t[bZ],G(r,t)),0),O=(e,t=r[bx])=>(t||[])[bm]((t,a)=>t+((c(a[bG])||{}).stat_adjustments||[])[ac](t=>t.stat===e)[bm]((e,t)=>e+t.initial+n(0,a[bZ]-1)*t.per_rank,0),0),N=()=>r[aC]||[],M=["strength","agility","mind","spirit","guts"],I={...r[aY]||{}},T=M[bm]((e,t)=>e+(I[t]||0),0)
if(T>_)m[c1][ap]("attributes over budget ("+T+"/"+_+"): unchanged")
else if(T>0){const e={}
for(const t of M)e[t]=(I[t]||0)/T
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-M[bm]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ac](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||M[a2](t)-M[a2](n)),I[n[0]]++,t--}r[aY]=I}for(let e=!0;e;){e=!1
const t=(r[bx]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[bZ]-e.k[bZ]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bG])
t&&!["boost-only","weaken-only"][ad](t.availability)&&(n[bZ]+G(r,n)+1>V(t,h)||(t[b9]||0)<=0||q()-C()<t[b9]||(n[bZ]++,e=!0))}}const E=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bw===t?l+2+(e-1):[bF,"swarm",co][ad](t)?6+2*s+3*i+3*r+4*o:cm===t?3+s+2*n(0,e-5):l})(h,p)+O("technique_points")-N()[bm]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[aB]>0?n(0,a-(5*t[aB]+3)):a)},0),D=()=>N()[ac](e=>!(e[aB]>0||null==w(e)||v(e))),A=(e,t)=>e[aA]+1<=b(e)&&w(e)+1<=t
for(;;){const e=D()[ac](e=>w(e)<h&&A(e,h))
if(!e[ab]||E()<1)break
e.sort((e,t)=>w(e)-w(t)||N()[a2](e)-N()[a2](t)),e[0][aA]++}const F=D().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&E()>=1;){e=!1
for(const t of F)E()>=1&&A(t,h+3)&&(t[aA]++,e=!0)}for(const e of N()[ac](e=>e[aB]>0&&null!=w(e)))for(;A(e,h+3)&&!((w(e)+1>5*e[aB]+3?1:0)>E());)e[aA]++
E()<0&&m[c1][ap]("technique points overspent before build-up ("+E()+cz)
for(const e of N()){const t=w(e)
null!=t&&t>h+3&&m[c1][ap]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},W=t=>O(t)-O(t,e[bx]||[]),L=r[aY]||{},R=cm===p?15:Math.ceil((50+5*L.strength+10*L.guts+10*h+(z[dv]||0)+W(dv))*(bw===p?2:[bF,co][ad](p)?.5:1))+S("healthBonus"),B=(8+2*L.spirit+2*L.mind+4*h+(z[a7]||0)+W(a7))*(bw===p?2:1)+S("staminaBonus")
return aM==typeof e.hp&&(r.hp=R),aM==typeof e[a9]&&(r[a9]=B),m.attributes_left=_-M[bm]((e,t)=>e+((r[aY]||{})[t]||0),0),m.skill_left=q()-C(),m.technique_left=E(),m.ultimate_slots_empty=n(0,a(4,Math.floor(h/5))-N()[ac](e=>e[aB]>0)[ab]),m.max_hp=R,m[a7]=B,{sheet:r,report:m}}async function Q(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bh]))[ac](Boolean),n=t(e[aC],ao),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bB]((e,t)=>{e&&(i[ao][n[t]]=e)})
const r=a[aU](e=>e&&"boost"===e.core?t(e.skill_grants,bG):[]),o=[...s(t(e[bx],bG)[aL](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bB]((e,t)=>{e&&(i[bG][o[t]]=e)}),i}
