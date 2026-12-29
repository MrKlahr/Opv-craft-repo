// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="includes",ad="filter",af="operationAvailability",ag="resolved",ah="character",ai="$name",aj="referenceId",ak="primaryFaction",al="push",am="technique",ao="change",ap="faction",aq="diverged",ar="slice",au="$referenceId",av="location",aw="specialization",ax="core_power",ay="ultimate_slot",az="status",aA="techniques",aB="joins_faction",aC="stringify",aD="replace",aE="some",aF="start_day",aG="update",aH="startsWith",aI="people",aJ="goes_to",aK="concat",aL="number",aM="entries",aN="equipped",aO="toLowerCase",aP="available",aQ="accessories",aR="threat_rank",aS="cannot_be_there",aT="name",aU="last_fired_day",aV=". Run Do First for the exact update().",aW="attributes",aX="flatMap",aY="scheduled",aZ="active",a$="delete",a_="inventory",a0="join",a1="text",a2="indexOf",a3="next_occurrence",a4="paradise",a5="list",a6="Calendar",a7="captured",a8="max_stamina",a9="stamina",bb="string",bc="grand line",bd="fileTypeSlug",bf="factionTies",bg="level",bh="test",bi="spend: ",bj="slug",bk="trackers",bl="findIndex",bm="headline",bo="reduce",bp="; ",bq="Not applied: ",br="find",bu="chg: ",bv="forEach",bw="sources",bx="npc_type",by="values",bz="master",bA="skills",bB="quantity",bC="Last world update turn",bD="dead",bE="uncertain",bF="Dangers",bG="soldier",bH="skill",bI=": ",bJ="grows",bK="item",bL="Canon day ",bM="place",bN="offhand",bO="remembered",bP="$slug",bQ="fields",bR="new world",bS="disbanded",bT=", ",bU="isArray",bV="event",bW="relationships",bX="replaces",bY="Next canon event",bZ="rank",b$=" ",b_="split",b0=".",b1="Not established",b2="world_changes_applied",b3="result",b4="weapon",b5="resource_devil_fruits",b6="size",b7="label",b8="records",b9="Player faction",cb="faction_stance",cc="upgrade_cost",cd=")",cf="faction_falls",cg="cactus-island",ch="advancement_history",ci="marks",cj="open",ck="Day ",cl=" (",cm="wait: ",co="maximum_core_power",cp="flunky",cq="summon",cr="causes",cu="Sail voyage",cv="keys",cw="situation",cx="Items moved",cy="|",cz="remembered_older",cA="file",cB="Event",cC=" → ",cD="not_formed",cE="eats_fruit",cF="obligation",cG="gains_item",cH="off: ",cI="mem: ",cJ="currentState",cK="travel",cL="Quest log",cM="island",cN="east-blue",cO="Where now",cP="played",cQ="conflicts",cR="person",cS="Character",cT="current",cU="history",cV="scale",cW="due",cX="until",cY="threat_level",cZ="edition",c$="refill",c_="Canon day",c0="GM only. ",c1="refused",c2="-",c3="start",c4="Location",c5=" at ",c6="Deckhand",c7="game",c8="instead",c9="defeated",db="threatLevel",dc="bond",dd="faction_status",df="changed",dg=" is now ",dh="civilian",di="go: ",dj="days_remaining",dk="isPlayer",dl="is dead",dm="Dormant",dp="ended_by",dq="other_faction",dr="equip",du="flaw_files",dv="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aD](/\s+/g,b$).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[aC](a))},h=(game,e)=>u(game,ci,e),f=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[ci]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aG]({[e]:s})}(game,ci,e,t)
function p(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=n[0]+bp+n[1]
n=[e[ab]>600?e[ar](0,599).trimEnd()+"…":e,...n[ar](2)]}return n}const m=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cy+s)[ab]>160?(n[al](e+a),a=s):a=a?a+cy+s:s
return a&&n[al](e+a),n},g=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],w=/^(chg|spend|mem|go|off): /,y=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),v=g.slice(1,5),b="Next canon event",_="what changed",k="travels with the player",$=" Write what happened in outcome.",x=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,S=[["[MOV] Z resigns — the Neo Marines form",300],["[MOV] Gran Tesoro opens",320],["[MOV] Buena Festa announces the Pirates Festival",340]],j=[["Grand Line Storm Season",43,53,"grand line"]],q={Igaram:"Mr. 8"},C=[["[EB] 35 - Loguetown — the town of the beginning and the end",35,[["Sandai Kitetsu","Ipponmatsu","Zoro"],["Yubashiri","Ipponmatsu","Zoro"]],!1],["[PAR] 43 - Whisky Peak ambush",43,[["Eternal Pose — Alabasta","Igaram","Nami"]],!1],["[PAR] 50 - Arrival at Alabasta",50,[["Vivre Card","Ace","Luffy"]],!1],["[W7] 66 - CP9 battles — the crew fights the assassins",66,[["Yubashiri","Zoro",null]],!1],["[TB] 91 - Ryuma — the samurai zombie with Brook's shadow",91,[["Shusui","Ryuma","Zoro"]],!1],["[SW] 125 - Ace falls",125,[["Vivre Card","Luffy",null]],!0],["[WAN] 950 - The raid on Onigashima",950,[["Enma","Tenguyama Hitetsu","Zoro"],["Shusui","Zoro",null]],!1]],N=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],O=t=>e(t??"")[aO]().normalize("NFD")[aD](/[\u0300-\u036f]/g,"")[aD](/['’"]/g,"")[aD](/[^a-z0-9]+/g,c2)[aD](/^-+|-+$/g,""),M=e=>e&&(e[aj]||e[au]),I=t=>e(t||"")[b_](c2).map(e=>e[ar](0,1).toUpperCase()+e[ar](1))[a0](b$),A=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[bh](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bh](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bh](t)?t[aD](/#[0-9a-f]+$/i,"")[b_](c2)[ad](Boolean).map(e=>e[0].toUpperCase()+e[ar](1))[a0](b$):e},E=(e,t)=>{const n=String(e??"")[aD](/\s+/g,b$).trim()
return n[ab]>t?n[ar](0,t-1).trimEnd()+"…":n},T=E,D=["place","island","sea","world"]
function F(e,t,n){const a="["+(D[ac](n)?n:bM)+"] "+String(t??"")[aD](/\s+/g,b$).trim()[ar](0,180),s=(e[bO]||[])[ar](),i=(e[cz]||[])[ar]()
if(s[aK](i)[aE](e=>String(e)[aO]()===a[aO]()))return null
for(s[al](a);s[ab]>8;)i[al](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[ar](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let W={}
async function z(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return W=t?JSON.parse(t[1]):{},W}const R=e=>{const t=O(e)
return W[t]||t},P=e=>e&&Array[bU](e[cr])&&e[cr][ab]?e[cr].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=R(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aH](n+c2)||a[ac](c2+n)||n[aH](a+c2))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[al]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ad](e=>e.last>=(n||0))
return r[br](t=>e[ar](t[c3],t.last+1)[aE](e=>/arriv/i[bh](e[0])))||r[0]||i[i[ab]-1]}const L=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,J=e=>[e[ak],e[ap]][aK](e[bf]||[])[aE](e=>L[bh](e?.[bj]||(bb==typeof e?e[b_]("#")[0]:""))),Z=e=>e&&e[bP]&&e[au]?e[bP]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,h=i[4*o+r%4],f=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(f<<h|f>>>32-h)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[a0](""))[a0]("")}(e[au])[ar](0,8):null,G={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Only on the Straw Hats' path. Default: the saga of the island."},island:{type:"string",optional:true,description:"Give the island when docked. Defaults to scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"Only when the full world update runs: the current turn number."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[by](t||{})[aE](e=>null!=e))return a
const s=JSON[aC](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+b0+i,o=game.currentTurn,l=await d(game,!0),c=l[ci]?.["Bare runs"],u=c?.t===o?c.s:{},h=u[e]===r,f="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(f)
return await l[aG]({marks:{...l[ci],"Bare runs":{t:o,s:{...u,[e]:r+(h?"!":"")}}}}),h?{...a,tell_them:f}:a}(game,"nextCanonEvent",c,async()=>{let{today:D,day:L,saga:V,island:H,leaving:U,left:K,happened:Q,diverged:ee,reviewed:te,instead:ne,timing:ae,world_update_turn:se}=c
const ie=null!=se?24:28,re=[D,L,H,V,U,K,Q,ee,ne,te,se].every(e=>null==e),oe={today:D??L,island:H,saga:V,leaving:U,left:K,world_update_turn:se},le=Date.now(),ce=()=>Date.now()-le>2e3
let de=0,ue=0
const he=e=>de+e+ue<=96
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[au]||e[aj]
if(s)a.add(s)
else for(const s of Array[bU](e)?e:Object[by](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bU](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b6]}
game={currentState:e[cJ],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{de++
const s=await a.get(e,t)
return de+=n(s,t),s},getMany:async(e,t)=>{de+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)de+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const fe=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bM]?.[cA]?.[aj]&&(await h(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,fe))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=y(e.content,"json"),i=y(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||4!==t[ab]||4!==s(t.map(e=>e[2]))[b6]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||bb==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=g[aX](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const pe=await async function(game,e){const t=e[aI][br](e=>e[dk]),n=G[t?.[cA]?.[aj]]
if(!n||e[cK]||e[bk][aE](e=>"Valor combat"===e[aT]))return null
const[a,s,i,r=c4]=n,o=(t,n)=>e[bk][br](e=>e[aT]===t)?.[bQ][br](e=>e[b7]===n),l="Set the opening in "+a+c5+s+" with "+i+aV,c=o("Do first","Now")?.[a1],d="Place "+t[aT]+c5+s+" in "+a+aV,u=c===l||c===d,h="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bM]?.[cA]?.[aj]
if(!u&&(game.currentTurn>1||!o(cL,"Main quest")?.items?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a1]&&(!e.state||cj===e.state))))return null
if("Not set"!==o(cL,"Current season")?.[a1]||"No season planned."!==o("Episode","Question")?.[a1]||b1!==o(bY,cB)?.[a1])return null
const f=await game.files(r).get(a)
if(!f)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bM]?.[cA]?.[aj]!==f[au]
if(p&&!h)return null
const m=e[aI][br](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cA]?.[aj]),g=c6===i?null:await game.files("Character").get(i)
if(!g&&c6!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+b0}
const w=e[aI][aE](e=>g?e[cA]?.[aj]===g[au]:e[aT]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[al]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aI,m[aT]),p&&b("set",bM,Z(f)),!p&&w||b("add",aI,{...g?{id:Z(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aT]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:c7,fields:[{kind:a1,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+c5+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[aC]({edits:v})+cd}}(game,fe)
if(pe)return pe
const me=!fe[cK]&&fe[bk][br](e=>"Sail confirmation"===e[aT]),ge=me?.[bQ]?.[0]?.[a1],we=/^Starting /[bh](ge)
if(me&&!we&&(U||K||(Q||[])[aE](e=>/departure from/i[bh](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const ye=we&&!K&&null==se&&(U||Q||ee||ne||te)&&await(game=>u(game,"jobs",cu))(game),ve=ye?.departure&&!ye.started
ve&&(oe[cM]=H=ye.port||H,oe.leaving=U=!0),U&&(ae=null)
const be=fe[bM]?.[aT]||"",_e=fe[cK]?.from
H=A(H),o[aE](e=>e[2]&&e[2]===R(H||be||_e))||await z(game)
const ke=fe[bk],$e=/\d+/.exec(D??L??fe.time?.day??/\bday\s+(\d+)/i.exec(fe.time?.[b7]||fe.time)?.[1])
if(!$e)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
oe.today=D=t($e[0]),ae&&(ae=E(ae,150))
const xe=e=>R(A(e)),Se=(e,t)=>!!e&&!!t&&(e===t||e[aH](t+c2)||t[aH](e+c2)),je=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aH](t[2]+c2))
H||=[U&&_e,be,!be&&_e][br](e=>e&&o[aE](t=>je(xe(e),t)))||""
const qe=ke[br](e=>"On Ship"===e[aT]),Ce=qe?.[bQ][br](e=>b8===e.kind&&"Current Sea"===e[b7]),Ne=e(Ce?.[aM]?.[0]?.ref?.[aT]||""),Oe=Ne[aO]()
if(!K&&V){const e=Oe[ac](bR),t=e||Oe[ac](bc)||Oe[ac](a4),n=(e,t,n)=>new Error("The crew is in "+Ne+bI+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cN===V&&t)throw n("the East Blue saga",a4,cN)
if(v[ac](V)&&e)throw n(V,"fish-man-island",V)}if(!V&&H){let e=1e9
for(const t of g)for(const n of r[t]||[])je(xe(H),n)&&Math.abs(n[1]-D)<e&&(e=Math.abs(n[1]-D),V=t)}const Me=ke[br](e=>bY===e[aT]),Ie=(e,t=a5)=>Me?.[bQ][br](n=>n.kind===t&&n[b7]===e),Ae=t=>(t?.items||[]).map(t=>e(t[a1]||"")),Ee=Ae(Ie(a6)),Te=e=>Ee[ad](t=>t[aH](e))[aX](t=>t[ar](e[ab])[b_](cy))[ad](Boolean),De=s(Te(bu)),Fe=e=>(e?.world_changes||[])[ad](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aF]<=n&&(cf===t[ao]&&i===a+"-pirates"&&t[ap]?.[bj]===i&&e[aF]===n||t[ah]?.[bj]===a&&(aB===t[ao]&&t[ap]?.[bj]===s||aJ===t[ao]&&"crew"===t.to)))),We=e=>Fe(e)[ad](t=>aq===ct(e)?zt[e[ai]]&&bJ===t[ao]&&!x[bh](t[ah]?.[bj]):aJ!==t[ao]),ze=[],Re=t=>![_,""][ac](e(t.outcome||"")[aO]()[aD](/^\s+|[\s.!?]+$/g,"")),Pe=s((ne||[])[ad](e=>e[bV]&&!Re(e)).map(e=>e[bV])),Be=[...(ne||[])[ad](e=>e[bV]&&Re(e)).map(e=>({name:e[bV],to:aq,result:T(e.outcome,400),updates:e.updates||[]})),...(Q||[]).map(e=>({name:e,to:ag})),...(ee||[]).map(e=>({name:e,to:aq}))],Le=await h(game,cO)||{},Je=Le[bD]||{},Ze=e=>o[bl](t=>t[0]===e),Ge=[],Ve=[],He=[],Ue=s(),Ke=new Map,Qe=[],Ye=new Map,Xe=new Map,et=s(),tt=s(),nt=async e=>{const t=[...s(e[ad](e=>!Xe.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bv]((t,n)=>Xe.set(t,e[n]||null))}return e.map(e=>Xe.get(e)||null)},at=e=>e?.[cr]?.[aE](e=>e[az]&&"intact"!==e[az]),st=[],it=[]
let rt=0
const ot=e=>game.files("Character").get(e),lt=e=>game.files("Faction").get(e),ct=e=>Ke.get(e[ai])||e[az],dt=async(e,t)=>{await e[aG]({status:ag,last_fired_day:t}),rt++,Ke.set(e[ai],ag),Ye.set(e[ai],t),et.add(e[ai])},ut=async(e,t)=>et[b6]>=16||rt>=(Zn?14:21)?(Jn[al](e[ai]),!1):await fn(e,t,!1,Zn?37:25)&&!await dt(e,t),ht=(e=>e[aI][ad](e=>e[dk]).map(e=>({name:e[aT],referenceId:M(e[cA]),player:1}))[aK](e[bk][ad](e=>"Party"===e[aT])[aX](e=>e[bQ]||[])[ad](e=>b8===e.kind&&b9!==e[b7])[aX](e=>(e[aM]||[]).map(e=>e.ref)[ad](Boolean))))(fe),ft=ht.map(e=>e[aT])[ad](Boolean),pt=ft[aE](e=>x[bh](e)),mt=(e,t)=>{const n=M(e)||M(e?.[cA])
return n?n===M(t):O(e?.[aT])===t[bj]},gt=fe[bk][aX](e=>/^(Split Party|Guests aboard)$/[bh](e[aT])&&e[bQ]||[])[aX](e=>e[aM]||[]).map(e=>e.ref)[ad](Boolean),wt=e=>[...ht,...gt][aE](t=>mt(t,e)),yt=fe[bk][br](e=>"Party"===e[aT])?.[bQ]?.[br](e=>b9===e[b7])?.[aM]?.[0]?.ref,vt=yt&&!/^straw hat/i[bh](yt[aT])?await lt(M(yt)||M(yt[cA])||yt[aT]):null,bt=vt?.treasury_closed&&!fe[aI][aE](e=>e[dk]&&e[cA]&&M(e[cA])===M(vt.boss)),_t=e=>vt&&!bt&&e?.[ak]&&mt(yt,e[ak]),kt=Le[cP]=[...s([...Le[cP]||[],...Q||[]])][ar](-12)
kt[ab]||delete Le[cP]
const $t=(e,t,n)=>Je[e]||[t?.vital_status,t?.[af]][ac](bD)?dl:/^(captured|neutralized)$/[bh](t?.[af])&&t[af]!==i.base[M(n)]?.[2]?"is "+t[af]:n&&(wt(n)||_t(t))?k:"",xt=(e,t)=>{const n=t&&!ln(e)[aE](e=>M(e)===M(t))&&$t(t[ai],t,t)
return dl!==n&&kt[ac](e[ai])?"":n},St=[]
for(const e of Pe)St[al]("Not ruled: "+e+b0+$)
const jt=Ie(cB,a1)?.[a1],qt=e=>Ee[br](t=>t[aH](e+bI))?.[ar](e[ab]+2),Ct=qt(c3),Nt=!Me||!jt||b1===jt,Ot=/^\d+$/[bh](Ct)?t(Ct):Nt?D:0,Mt=H||be||_e||"",It=e=>{const t=R(e)
return"arlong-park"===t?"conomi-archipelago":t},At=e=>It(o[Ze(e[ai])]?.[2]||e[av]?.[bj]||e[av]?.[bP]||e[av]?.[aT]||(bb==typeof e[av]?e[av]:"")),Et=[Mt,be][ad](Boolean).map(It),Tt=e=>Et[aE](t=>Se(t,e)),Dt=JSON[aC](Le),Ft=Le.states||{},Wt=Le.review||{},zt=Le[c8]||{},Rt=s([...fe[aI].map(e=>e[cA]),...ht].map(M)[ad](Boolean)),Pt=e=>Rt.has(M(e))||ft[aE](t=>O(t)===(e[bP]||e[bj])),Bt=e=>(i.needs[Ze(e)]||[]).map(e=>o[e][0]),Lt=Le[cQ]||{},Jt=e=>{Vt.add(e),Kt()},Zt=e=>{Vt.has(e)||(St[al]("Missing World Event: "+e),Jt(e))},Gt=e=>Vt.has(e[ai])||Tt(At(e)),Vt=s(Le.local||[]),Ht=Le.passengers||{},Ut=s(),Kt=()=>{Ut.clear()
for(const e of Object[cv](Wt))Ut.add(e)
for(let e=-1;e!==Ut[b6];){e=Ut[b6]
for(const[e,t]of Object[aM](i.needs))t[aE](e=>Vt.has(o[e][0])||Ut.has(o[e][0]))&&Ut.add(o[e][0])}}
Kt()
const Qt=new Map,Yt=new Map,Xt=[],en=s(),tn=s(),nn=new Map
let an=!1
const sn=e=>st[aE](t=>t[aT]===e&&ag===t.to)?2:et.has(e)?1:0,rn=()=>C[aE](([e])=>2===sn(e)&&et.has(e)),on=e=>M(e)&&ah===e[bd],ln=e=>[...new Map([e.subject,...e.requires_people||[]][ad](on).map(e=>[M(e),e]))[by]()],cn=async(e,t)=>{t<40&&rn()&&(t=52)
const n=o[Ze(e[ai])],a=new Map,s=new Map,r=i.outcomes[e[ai]]||{}
for(const t of[...ln(e),...(e.cast||[])[ad](e=>r[e[bj]]),...Fe(e)[aX](e=>bZ===e[ao]?[]:[e[ah],e[cR]])])on(t)&&a.set(M(t),t)
for(const t of[n?.[2],...Fe(e).map(e=>O(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:av})}av===e[av]?.[bd]&&s.set(M(e[av]),e[av])
const l=[...a[cv](),...s[cv]()]
if(!he(t+l[ad](e=>!Qt.has(e))[ab])||ce())return null
for(const[e,t]of[[cS,a],[c4,s]]){const n=[...t[by]()][ad](e=>!Qt.has(M(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>Qt.set(M(n[t]),e))}return l.map(e=>[Qt.get(e),s.has(e),e,(a.get(e)||s.get(e))[bj]])},dn=e=>/ - (Departure|Straw Hats depart) /[bh](e),un=(e,t)=>{const n=ke[br](e=>"Split Party"===e[aT])?.[bQ][aX](e=>e[aM]||[])[ad](e=>!e[bQ]?.[aE](e=>"Whereabouts & Task"===e[b7]&&/^with the party/i[bh](e[a1]))),a=ln(e)[ad](e=>x[bh](e?.[bj])),s=e=>ht[aE](t=>mt(t,e)),i=t&&a[aE](s)
return a.map(e=>[M(e),s(e)||!!i&&fe[aI][aE](t=>"ally"===t.side&&mt(t,e)),!!n?.[aE](t=>mt(t.ref,e))])},hn=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),fn=async(e,t,n,a,s,r,c=0)=>{const d=e[ai],u=Ze(d),h=Bt(d),f=n&&!t&&!r&&!Wt[d],p=f?[]:h[ad](e=>Vt.has(e)||Ut.has(e)),g=e=>(n&&St[al](d+" waits. Rule first on "+e[a0](" and ")+b0),!1)
if(p[ab])return g(p)
if(c&&e[aF]>D)return St[al]("Leave the later event open until "+d+" happens. If both happened, send both in happened."),!1
if(!f&&h[aE](e=>en.has(e)))return en.add(d),!1
if((n&&t||c)&&h[ab]){if(!he(a+h[ad](e=>!Xe.has(e))[ab]))return en.add(d),!1
for(const[e,t]of(await nt(h))[aM]()){if(!t)return Zt(h[e]),!1
if(!Ke.has(t[ai])&&[aY,aZ][ac](t[az])&&!await fn(t,null,!1,a,!1,null,c+1))return en.has(t[ai])?(en.add(d),!1):g([t[ai]])}}if(c>1&&e[aF]<Ot&&!at(e)&&!h[aE](e=>zt[e]))return!0
const w=dn(d)
let y
if(w&&(y=un(e,n),t&&(n||s||e[aF]>=Ot)&&hn(y)))return St[al](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Jt(d),!!s
const v=Le[bE]?.[ac](d)?h[ad](e=>!Xe.has(e)):[]
if(!he(a+v[ab]))return s||en.add(d),!1
await nt(v)
const b=await cn(e,a)
if(!b)return s||en.add(d),!1
const _=h[ad](e=>zt[e]||aq===(Ke.get(e)||Xe.get(e)?.[az])).map(e=>e+cC+(zt[e]||"did not happen"))
w&&(n&&t||Wt[d])&&(e[aF]>D||Tt(At(e)))&&_[al]((e[aF]>D?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const $=[],S=[],j={people:[],places:[],names:{}},q=Fe(e),C=fe[bM]?.[aT],N={people:[],places:[],names:{}},O=o[u]?.[2],A=C&&O&&!Se(xe(C),xe(O))
for(const[a,c,h,f]of b){const p=i.base[h],m=ln(e)[aE](e=>M(e)===h)
if(!a||!p){!a&&m||_[al](f+" needs a live record check")
continue}const g=c?cJ:cw,w=a[g]||"",y=l(w),v=Ft[h],b=[],E=y!==(v?v[0]:p[0]),F=!c&&$t(a[ai],a,a),W=!c&&xt(e,a),z=E&&!c&&!s&&(Le.noted?.[h]?.[0]!==y||Le.noted[h][1]===u)&&!x[bh](a[bP]);(z||W&&q[aE](e=>aJ===e[ao]&&M(e[ah])===h))&&(j[aI][al](h),j.names[h]=a[ai],z&&((Le.noted||={})[h]=[y,u]))
const R=s||c||m&&F!==k&&(F||A&&Pt(a))
!c&&A&&Pt(a)&&(n||e[aF]>=D||!ft[ac](a[ai]))&&b[al]("Here in "+C+", away from "+I(O)),E&&b[al](w||g+" cleared"),s&&Le.at[h]?.[1]>u&&b[al]("Later confirmed stop at "+Le.at[h][0]),(a[af]||aP)!==(v?.[2]||p[2])&&b[al](a[af]||aP),R&&b[ab]&&!s&&(c?N.places[al](f):(N[aI][al](h),N.names[h]=a[ai])),l(a.notes)!==p[1]&&b[al](a.notes||"Notes cleared"),(a[ak]?.[bj]||"")!==(v?.[3]??p[3])&&b[al](a[ak]?.[bj]||"faction changed")
const P=c?[...a[cz]||[],...a[bO]||[],a.placeMemoryState]:(a[bW]||[])[aX](e=>[e[cT],...e[cU]||[],...e.told||[]])
for(const e of P.reverse())!e||p[ac](l(e))||Le.printed?.[ac](l(e))||b[al](e)
R&&b[ab]&&_[al](a[ai]+" — "+b[a0](" / "))
const B=q[br](e=>M(e[ah])===h&&aJ===e[ao]&&/^with /[bh](e.to))
if(B&&n&&t&&C&&O&&!A&&!b[ab]&&Pt(a)&&!ft[ac](a[ai])&&S[al]([h,[B.to,u]]),!t&&!r||E||W||!c&&(Pt(a)||Je[a[ai]])||v&&v[1]>=u||(t||D)<=Le.joinDay?.[h]||s&&(v||b[ab]))continue
const L=q[ad](e=>M(e[ah])===h),J=L[br](e=>[bD,c9,a7][ac](e[ao])),Z=L[br](e=>aJ===e[ao])?.to,G=L[br](e=>aB===e[ao])
let V=i.outcomes[d]?.[f]
J&&(V=J[ao]+(J.whereabouts?". "+J.whereabouts:b0)),V||!c||!e[bm]||h!==M(e[av])&&f!==o[u]?.[2]||(V=e[bm]),!V&&Z&&(V="crew"===Z?"Travels with the Straw Hats.":"gone"===Z?"Out of reach.":/^with |^At sea:/[bh](Z)?"Travels "+Z[aD](/^At sea: /,"at sea in ")+b0:"At "+Z+b0),!V&&G&&(V="Now with the "+I(G[ap][bj])+b0),r&&(V=r[br](e=>e[aT]===a[ai])?.[a1]),V&&$[al]({f:a,id:h,field:g,i:u,alternate:!!r,text:T((ck+(t||D)+(J&&!r?bI:". ")+V)[b_](/\s+/)[ar](0,50)[a0](b$),480)})}if(s&&_[ab])return St[al](d+". Check the live records before changing any old description. "+T(_[a0](" / "),340)),!0
const E=Gt(e),F=ln(e),W=[],z=F.map(t=>{const n=Qt.get(M(t)),a=n?.[ai]||t[bj],s=n&&e[aF]>=Ot?$t(a,n,t):""
return!s||E&&s==k||W[al](a+b$+s),a+cl+(n?s||"free":"broken link")+"): "+T(n?.[cw],140)}),R=E&&F[aE](wt),P=W[a0](bp)
if(!s&&(_[ab]||P||Wt[d])){if(N[aI][ab]||N.places[ab]?Lt[d]=N:delete Lt[d],f)return!0
const t=[...h,...(e[cr]||[]).map(e=>e.condition+cl+e[az]+cd)],a=l(JSON[aC]([d,_,t,e.description,q,P,...y||[]]))
if(!n||Wt[d]!==a||!te?.[ac](a)){if(n||Wt[d]!==a||(an||Pe.has(d))&&!Xt[aE](e=>e[bV]===d)){if(Xt[ab]>=3)return n&&en.add(d),!1
delete Wt[d],Xt[al]({event:d,reviewed:a,proposed:T(e.description,320),people:z[ar](0,6),...P&&{cannot_be_there:P},requires:t[ar](0,6).map(e=>T(e,220)),changed:_[ar](0,6).map(e=>T(e,380))}),Wt[d]=a,Kt(),E&&nn.set(d,R)}return!1}}if(c&&(at(e)||e[aF]>=Ot&&Gt(e)))return Jt(d),!1
if(rt+$[ad](e=>!Yt.has(e.id))[ab]>20)return en.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&We(e)[ab]>0&&!e[b2])(e)&&!De.has(e[ai])&&(m(bu,[...De,e[ai]])[ab]>2||(De.add(e[ai]),0))))(e))return en.add(d),!1
if((n&&Vt[a$](d)||Wt[d])&&(delete Wt[d],Kt()),f&&j[aI][ab]&&(Lt[d]=j),t&&!s){j[aI][ab]?Lt[d]=j:delete Lt[d]
for(const[e,t]of Object[aM](Lt))Ze(e)<u&&(t[aI]=t[aI][ad](e=>!q[aE](t=>M(t[ah])===e&&[aJ,aB][ac](t[ao]))||(delete t.names[e],!1)),t[aI][ab]||t.places[ab]||delete Lt[e])}if(!_[ab])for(const[e,t]of S)Ht[e]=t
tn.add(d)
for(const e of $)(!Yt.has(e.id)||Yt.get(e.id).i<u)&&(Yt.has(e.id)||rt++,Yt.set(e.id,e))
return!0},pn=s([...Pe,...Be[ad](e=>ag!==e.to).map(e=>e[aT]),...Object[cv](Wt)]),mn=s(Be[ad](e=>ag===e.to).map(e=>e[aT])),gn=async e=>e&&e[aF]<=D&&!at(e)&&!(dn(e[ai])&&hn(un(e,!0)))&&!!await cn(e,57)&&!ln(e)[aE](t=>{const n=Qt.get(M(t)),a=n&&$t(n[ai],n,t)
return a&&!(a==k&&Gt(e))})
for(const e of[...mn]){const t=[e]
for(const n of t){const a=Bt(n)[ad](e=>!mn.has(e)&&!t[ac](e)&&(Vt.has(e)||Ut.has(e)))
if(a[aE](e=>pn.has(e))||(a[ab]||n!==e)&&!await gn((await nt([n]))[0])){t[ab]=0
break}t[al](...a)}for(const e of t)mn.has(e)||(mn.add(e),Be[al]({name:e,to:ag}))}if(Be.sort((e,t)=>Ze(e[aT])-Ze(t[aT])),st[al](...Be[ar](0,16)),it[al](...Be[ar](16)),st[ab]){const t=await nt(st.map(e=>e[aT]))
for(let n=0;n<st[ab];n++){const a=t[n],s=st[n]
a?(tt.add(a[ai]),Ze(a[ai])<0&&a.world_changes?.[aE](e=>aB===e[ao])?St[al]("Use World Update with recruit for "+a[ai]+b0):ag!==a[az]&&aq!==a[az]||a[az]===s.to?Ke.has(a[ai])||(a[az]===s.to||await fn(a,ag===s.to?D:null,!0,57,!1,s.updates)?(Ke.set(a[ai],s.to),Xe.set(a[ai],a),Xe.set(s[aT],a),a[az]!==s.to&&(ag===s.to&&e(a[bm]||"").trim()&&Qe[al](a),s[b3]&&(zt[a[ai]]=s[b3]),await a[aG](ag===s.to?{status:ag,last_fired_day:D}:{status:aq,...s[b3]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+D+". "+s[b3]}:{}}),ag===s.to?(Ye.set(a[ai],D),et.add(a[ai])):Ue.add(a[ai]),rt++,Ge[al](a[ai]+bI+s.to))):en.has(a[ai])&&ze[al](s)):He[al](a[ai]+" is already "+a[az])):Ve[al](s[aT])}}if(Pe[b6])for(const e of await nt([...Pe][ar](0,3)))e&&await fn(e,null,!1,50)
const wn=[],yn=V?r[V]:null
let vn=null
if(pt&&yn){const e=yn[bl](e=>e[1]>=D),t=e<0?yn[ab]:e
vn=B(yn,Mt,n(0,t-(U?1:0)))
const a=be?B(yn,be,n(0,t)):null
U||null==se||!H||!vn||a&&a[c3]===vn[c3]||(U=!0,vn=B(yn,Mt,n(0,t-1)))}const bn=Ze,_n=qt("scan")
let kn=_n?n(0,bn(_n)):0
"end"===_n&&(kn=o[ab])
for(const e of Le.wait||[])!Ut.has(e)&&!Vt.has(e)&&Ze(e)>=0&&(!Le[bE]?.[ac](e)||o[Ze(e)][1]<=D&&!Ee[ac](cm+e))&&(kn=a(kn,Ze(e)))
const $n=[...s([...Ee[ad](e=>e[aH](cm)).map(e=>e[ar](6)),...Vt])][ad](e=>bn(e)>=0),xn=[]
for(let e=kn;e<o[ab]&&o[e][1]<=D&&xn[ab]<(rn()||Le.thin?7:16);e++)xn[al](o[e])
const Sn=kn+xn[ab],jn=o[bl](e=>e[1]>D),qn=qt("ahead"),Cn=qn?bn(qn):-1,Nn=jn<0?-1:n(jn,Cn>=0&&o[Cn][1]>D?Cn:jn)
let On=Nn<0?[]:o[ar](Nn,Nn+8)
const Mn=$n.map(e=>o[bn(e)]),In=vn?yn[ar](vn[c3],vn.last+1):[],An=s(In.map(e=>e[0]))
for(const e of Ue)delete Wt[e],Vt[a$](e)
Kt()
const En=[...new Map([...Mn,...xn,...On,...In].map(e=>[e[0],e]))[by]()],Tn=En.map(e=>e[0]),Dn=Tn[ab]?await nt(Tn):[],Fn=new Map(Tn.map((e,t)=>[e,Dn[t]])),Wn=e=>{const t=Fn.get(e),n=t&&ct(t)
return aY===n||aZ===n}
for(let e=1;e<(Le.thin?1:3)&&Nn>=0&&!(On[ad](e=>Wn(e[0]))[ab]>=5);e++){const e=o[ar](Nn+On[ab],Nn+On[ab]+8)
if(!e[ab])break
const t=await nt(e.map(e=>e[0]))
e[bv]((e,n)=>Fn.set(e[0],t[n])),On=On[aK](e)
for(const t of e)En[ac](t)||En[al](t)}En.sort((e,t)=>bn(e[0])-bn(t[0]))
const zn=En.map(e=>Fn.get(e[0])),Rn=e=>Wn(En[e]?.[0]),Pn=[cg,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ac](O(be))?be:Mt,Bn=cg===O(Pn),Ln=C[ad](([e,t])=>t<=D||Xe.has(e)).map(e=>e[0])
await nt([...De,...Ln])
const Jn=[],Zn=pt&&!K&&!Bn&&En[aE](([e],t)=>Rn(t)&&An.has(e)&&/ - Arrival (at|in) /[bh](e))
for(let e=0;e<En[ab];e++){const t=zn[e],[n,a]=En[e]
if(!t&&a<=D&&Zt(n),Rn(e)&&!en.has(n)&&!Ut.has(n))if(a<=D&&at(t))await fn(t,null,!1,25)&&Jt(n)
else if(a<Ot&&!An.has(n)&&!Vt.has(n))await ut(t,a)
else if(pt&&!K&&!Bn&&An.has(n)&&/ - Arrival (at|in) /[bh](n)){if(!await fn(t,D,!1,25))continue
await dt(t,D),Ge[al](t[ai]+": resolved (the crew reached it)")}else(a<=D||(U||K)&&An.has(n))&&await fn(t,null,!1,25)&&a<=D&&Gt(t)&&Jt(n)}const Gn=e=>Ut.has(e)||en.has(e),Vn=[]
if(pt&&(U||K)&&vn)for(let e=0;e<En[ab];e++)Rn(e)&&!Gn(En[e][0])&&An.has(En[e][0])&&Vn[al]({name:En[e][0],day:En[e][1],causes:P(zn[e])})
const Hn=s(Vn.map(e=>e[aT])),Un=Mt?It(Mt):"",Kn=e=>{const t=It(e)
return Se(Un,t)},Qn=!!H&&!U&&!K,Yn=[],Xn=[]
for(let t=0;t<En[ab];t++){const[n,a]=En[t],s=at(zn[t])
if(!Rn(t)||Gn(n)||a>D||a<Ot&&!s&&!Vt.has(n)||Hn.has(n))continue
const i=zn[t]&&zn[t].danger
if(i&&i.id&&cM===i[cV]&&cW===(i.starts||cW)&&Qn&&e(i.where||"")[b_]("+")[aE](Kn)&&!s){Yn[al]({name:n,day:a})
continue}if(pt&&!U&&An.has(n))continue
const r=zn[t],o=At(r)
if(Vt.has(n)||s||Tt(o))Xn[al]({name:n,day:a,causes:P(r)})
else{if(!await ut(r,a))continue
a>Ot&&e(r[bm]||"").trim()&&Qe[al](r),Ge[al](r[ai]+": resolved (off-screen)")}}const ea=En[ad]((e,t)=>e[1]<=D&&Rn(t)&&!Ut.has(e[0])&&($n[ac](e[0])||xn[ac](e))).map(e=>e[0])[ar](0,9),ta=xn[br](e=>{const t=En[a2](e)
return t>=0&&Rn(t)&&!Ut.has(e[0])&&e[1]<=D&&!ea[ac](e[0])}),na=ta?bn(ta[0]):Sn,aa=na>=o[ab]?"end":o[na][0],sa=na<o[ab]&&o[na][1]<=D&&!ta&&ea[ab]<9
let ia="",ra=!1
for(let e=0;e<En[ab];e++)if(En[e][1]>D&&Rn(e)){ia=En[e][0]
break}!ia&&Nn>=0&&Nn+On[ab]<o[ab]&&(ia=o[Nn+On[ab]][0],ra=!0)
const oa=await nt(S.map(e=>e[0]))
for(let e=0;e<S[ab];e++){const[t,n]=S[e],a=oa[e]
if(!a||K)continue
const s=ct(a),i=aL==typeof a[a3]?a[a3]:n
if(!(aY!==s&&aZ!==s||i>D))if(i<Ot&&!at(a)&&rt<16){if(!await fn(a,i,!1,20))continue
await dt(a,i)}else(i>=Ot||at(a))&&await fn(a,null,!1,10)&&Xn[al]({name:t,day:i,causes:P(a)})}if(!st[ab]&&!rt&&he(30)&&Le.at){const e=Object[aM](Ht)[br](([e])=>!Rt.has(e)),t=e||Object[aM](Le.at)[br](([e,[,t]])=>!Ft[e]&&o[t]&&!Le.inspected?.[ac](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await nt([i]))[0],l=ag===r?.[az]&&r[aU]&&Fe(r)[aE](e=>aJ===e[ao]&&M(e[ah])===n&&e.to===a)
l||St[al]("Confirm "+i+" against the live records. No current status was inferred."),l&&!await fn(r,r[aU],!1,23,!0)||((Le.inspected||=[])[al](s),e&&(Yt.has(n)&&(Le.at[n]=[a,s]),delete Ht[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of Yt[by]()){await e[aG]({[n]:s})
const r=Ft[t]||[]
r[0]=i?cP:l(s),r[1]=a,Ft[t]=r}const la=Date.now()-le>2200,ca=Ie(bF),da=new Map(Ae(ca)[ad](Boolean).map(e=>[e[b_](cy)[0],e])),ua=[...da[by]()][a0]("\n"),ha={buggy:"Buggy Pirates",krieg:"Krieg Pirates",arlong:"Arlong Pirates",wapol:"Wapol's Regime","neo-marines":"Neo Marines"},fa=e=>{const n=e[b_](cy),[a,s,i,r,o,l]=n,c=n[ab]>=8
return{id:a,scale:s,where:i,until:r,chance:t(o)||0,seen:l||"",faction:c?n[6]:ha[a]||"",meet:n[ar](c?7:6)[a0](cy)}},pa=e=>[e.id,e[cV],e.where,e[cX],e.chance,e.seen,e[ap]||"",e.meet][a0](cy),ma=new Map,ga=async e=>(ma.has(e)||ma.set(e,await lt(e)),ma.get(e)),wa=["destroyed",bS,"remnant"],ya=[],va=async(e,t,n)=>{if(!e||wa[ac](e[az]))return
const a={}
n&&cD===e[az]&&(a[az]=aZ)
for(const n of[cY,db])N[a2](t)>N[a2](e[n]||dm)&&(a[n]=t)
Object[cv](a)[ab]&&(await e[aG](a),rt++,ya[al](e[ai]+(a[az]?" is now active":"")+(a[cY]||a[db]?(a[az]?", threat ":" threat rises to ")+t:"")))},ba=s()
for(const e of Xe[by]())if(e&&Array[bU](e.ends_danger)&&ag===ct(e))for(const t of e.ends_danger)ba.add(t),da[a$](t)
for(const n of s(Xe[by]())){const s=n&&n.danger
if(!s||Gn(n[ai])||!s.id||!s[cV]||ba.has(s.id)||la&&!et.has(n[ai]))continue
if(s[dp]&&e(s[dp])!==n[ai]){const[t]=await nt([e(s[dp])])
if(t&&ag===ct(t)){da[a$](e(s.id))
continue}}const i=n[ai],r=e(s.id),l=s[cV],c=e(s.where||""),d=t(s.days)||0,u=t(s.chance)||0,h=s[ap]||null,f=s.threat||dm,p=s.starts||cW,m=e(s.meet||"")[aD](/\|/g,"/"),g=ct(n)
if(![aY,aZ,ag][ac](g)){da[a$](r)
continue}const w=at(n),y=o[br](e=>e[0]===i),v=S[br](e=>e[0]===i),b=y?y[1]:v?aL==typeof n[a3]?n[a3]:v[1]:D,_=ag===g
if(!_&&!tn.has(i)&&!w)continue
const k=!h||!et.has(n[ai])&&da.has(r)&&null==se?null:await ga(h)
if(k&&_&&(et.has(n[ai])||cD===k[az])&&await va(k,f,!0),k&&wa[ac](k[az])){da[a$](r)
continue}if(!(_||cW===p&&b<=D&&!w)){da[a$](r)
continue}const $=da.has(r)?fa(da.get(r)):null,x=Qn&&c[b_]("+")[aE](Kn),j=Ye.has(n[ai])?Ye.get(n[ai]):aL==typeof n[aU]?n[aU]:b,q=_?x&&et.has(n[ai])?j:a(j,b):b
if(_&&!et.has(n[ai])&&!$&&d&&a(j,b)+d<D){da[a$](r)
continue}const C=d?_&&$&&!et.has(n[ai])&&ap!==$[cX]?t($[cX]):q+d:ap
aL==typeof C&&C<D?da[a$](r):da.set(r,pa({id:r,scale:l,where:c,until:C,chance:u,seen:$?$.seen:"",faction:h||"",meet:m}))}for(const[e,n]of[...da]){const a=fa(n)
if(ap!==a[cX]&&t(a[cX])<D)da[a$](e)
else if(null!=se){const t=a[ap]?await ga(a[ap]):null
t&&wa[ac](t[az])&&da[a$](e)}}const _a=Oe[ac](bR)?"new_world":Oe[ac](a4)||Oe[ac](bc)?a4:Oe[ac]("blue")?"four_blues":"",ka=[],$a=[],xa=[],Sa=s()
for(const[e,t]of[...da]){const n=fa(t),a=n.meet+(ap===n[cX]?"":" (until Day "+n[cX]+cd),s=cM===n[cV]&&n.where[b_]("+")[aE](Kn)
s&&Qn?n.seen||(ka[al](a),Sa.add(e),da.set(e,pa({...n,seen:"1"}))):!n.seen||Qn&&s||da.set(e,pa({...n,seen:""})),"sea"===n[cV]&&_a&&n.where===_a&&!Qn?$a[al](a):"world"===n[cV]&&xa[al](a)}for(const t of Yn[ar]()){const n=Xe.get(t[aT]),a=n&&n.danger?[t[aT],e(n.danger.id)]:null
a&&da.has(a[1])?t.tell=Sa.has(a[1]):(Yn.splice(Yn[a2](t),1),Xn[al]({name:t[aT],day:t.day,causes:n?P(n):[]}))}const ja=[...da[by]()][ar](-16).map(e=>({text:T(e,160),state:cj})),qa=ja.map(e=>e[a1])[a0]("\n")!==ua,Ca=Oe[ac](bc)||Oe[ac](a4)||Oe[ac](bR),Na=j[ad](([,e,t,n])=>D>=e&&D<=t&&(bc!==n||Ca)).map(([e,t,n])=>e+" (days "+t+" to "+n+cd),Oa=[],Ma=[],Ia=[]
ue=1+(De[b6]>=3&&!st[ab]&&!Zn?14:0)
const Aa=he(2)?await h(game,"Forms")||{}:null,Ea=s(Aa&&Aa.done||[]),Ta=s(Aa&&Aa.wait||[]),Da=Aa?[...Ea][a0](cy)+"/"+[...Ta][a0](cy):"",Fa=Aa?i.forms[ad](([e,t])=>!Ea.has(e)&&(Xe.has(e)||Ta.has(e)||D>=t)):[]
let Wa=0
for(;Wa<Fa[ab]&&he(1+Fa[ar](0,Wa+1)[ad](e=>!Xe.has(e[0]))[ab]);)Wa++
Fa[ar](Wa)[bv](e=>Ta.add(e[0]))
const za=await nt(Fa[ar](0,Wa).map(e=>e[0])),Ra=[]
Fa[ar](0,Wa)[bv](([e,t,n,a],s)=>{const i=za[s]
if(!i||Gn(e))return
const r=ct(i)
if(aq===r)return Ea.add(e),void Ta[a$](e)
ag===r||a&&D>=t&&tn.has(e)?Ra[al]([e,n]):(Vn[aE](t=>t[aT]===e)||Xn[aE](t=>t[aT]===e))&&Ia[al](e+" opens "+n[a0](bT))})
const Pa=Ra[aX](e=>e[1])
if(Pa[ab]&&!he(1+Pa[ab]))Ma[al](...Pa),Ra[bv](e=>Ta.add(e[0]))
else if(Pa[ab]){const e=await game.files("Form").getMany(Pa)
let t=0
for(const[n,a]of Ra){let s=!0
for(let n=0;n<a[ab];n++){const n=e[t++]
n&&!n.awakened&&(n.source&&n[ah]&&!he(2)?(Ma[al](n[ai]),s=!1):n.source&&n[ah]&&!(await ot(n[ah])||{sources:[]})[bw]?.[aE](e=>M(e)===M(n.source))?s=!1:rt+1>=ie||ce()?(Ma[al](n[ai]),s=!1):(await n[aG]({awakened:!0}),rt++,Oa[al]({form:n.form_name||n[ai],kind:n.kind||""})))}s?(Ea.add(n),Ta[a$](n)):Ta.add(n)}}ue--,Aa&&Da!==[...Ea][a0](cy)+"/"+[...Ta][a0](cy)&&rt<ie&&he(1)&&(await f(game,"Forms",{done:[...Ea],wait:[...Ta]}),rt++)
const Ba=e=>Fe(e)[ad](e=>aJ===e[ao]&&e[ah]&&e.to),La=[...et][ad](e=>ag===(Ke.get(e)||ag)&&Ba(Xe.get(e))[ab]),Ja=La[ab]>0||[...Ue][aE](e=>Ba(Xe.get(e))[ab])||Ee[aE](e=>/^(go|off): /[bh](e)),Za=Ie(cx),Ga=s((Za&&Za.items||[]).map(e=>e[a1])),Va=[],Ha=[],Ua=[],Ka=C.map(([e])=>Xe.get(e)),Qa=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[aj]===t[au]||e[bj]===t[bP]),Ya=(e,t)=>({slug:e[bP],referenceId:e[au],fileTypeSlug:t}),Xa={},es=async e=>{if(!he(3))return Xa
const t=await ot(e)||(q[e]?await ot(q[e]):null),n=t?null:await lt(e),a=t||n,s=t?a_:"resource_stash"
return a?he(1+(a[s]||[])[ab])?{file:await game.files(t?cS:"Faction").get(a.$id,{include:[s]}),field:s}:Xa:null}
for(const e of C.map((e,t)=>t).sort((e,t)=>sn(C[t][0])-sn(C[e][0]))){const[t,n,a,s]=C[e],i=Ka[e]
if(!i||Gn(t))continue
const r=ct(i)
if((!i[cr]?.[ab]&&tn.has(t)||ag===r)&&aq!==r&&(pt&&ag===r||(s||!pt)&&D>=n))for(const[e,n,s]of a){const a=T(e+bI+n+cC+(s||"gone"),150)
if(Ga.has(a))continue
if(rt+2>ie||Va[ab]>=(Ja?2:3)||!he(2)||ce()){Ha[al](a)
continue}const r=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=r&&await es(n),l=r&&s&&o&&o!==Xa?await es(s):null
if(o===Xa||l===Xa){Ha[al](a)
continue}if([o,l][aE](e=>a_===e?.field&&xt(i,e[cA]))){Ua[al](a),Ga.add(a)
continue}const c=o?(o[cA][o.field]||[]).map(e=>({...e})):[],d=r?c[br](e=>Qa(e[bK],r)&&(e[bB]||0)>0):null
if(Ua[al](a),Ga.add(a),!d)continue
d[bB]-=1
const u={}
if(a_===o.field&&!c[aE](e=>Qa(e[bK],r)&&(e[bB]||0)>0)){const e={...o[cA][aN]||{}}
let t=!1
for(const n of[b4,bN,"worn"])e[n]&&Qa(e[n],r)&&(e[n]=null,t=!0)
const n=e[aQ]||[]
n[aE](e=>Qa(e,r))&&(e[aQ]=n[ad](e=>!Qa(e,r)),t=!0),t&&(u[aN]=e)}if(await o[cA][aG]({[o.field]:c[ad](e=>(e[bB]||0)>0).map(e=>({...e,item:e[bK]})),...u}),rt++,s&&l){const e=(l[cA][l.field]||[]).map(e=>({...e})),t=e[br](e=>Qa(e[bK],r))
t?t[bB]=(t[bB]||0)+1:e[al]({item:r,quantity:1}),await l[cA][aG]({[l.field]:e.map(e=>({...e,item:e[bK]}))}),rt++}Va[al](e+(s?cC+s:" leaves play")+cl+t[aD](/^\[[A-Z0-9]+\] \d+ - /,"")+cd)}}ue=0
const ts=[...s([...Te(bu),...et,...[...Ue][ad](e=>We(Xe.get(e))[ab])])],ns=[],as=[]
let ss=0,is=0,rs=Ja?1:0,os=!1
const ls=Te(bi),cs=ts[ab]?await nt(ts):[]
for(let t=0;t<ts[ab];t++){const r=cs[t],o=We(r)
if(!r||/^(sch|act)/[bh](ct(r))||r[b2]||!o[ab])continue
const l=o[bo]((e,t)=>e+(/^(grows|rank)$/[bh](t[ao])?1:3),0),c=o[bo]((e,t)=>e+(t[ah]?1:0)+(t[ap]?1:0)+(dc===t[ao]||cb===t[ao]?1:0)+(cE===t[ao]?3:0)+(t.moves||[])[ab],0)
if(ss>=4||ss&&rs+o[ab]>12||!he(c)||rt+l+1>ie||ce()){as[al](ts[t])
continue}const d=o[ad](e=>bJ===e[ao]&&e[ah]).map(t=>e(t[ah][bj]||t[ah][aT]||t[ah])+"  ")
if(os||d[ab]&&ls[ab]&&m(bi,[...s([...ls,...d])])[ab]>2){os=!0,as[al](ts[t])
continue}ss++,rs+=o[ab]
const u=r[ai][aD](/^\[[A-Z0-9]+\] \d+ - /,"")
for(const t of o){const s=t[ah]?await ot(t[ah]):null,o=t[ap]?await lt(t[ap]):null,l={},c=t[ah]&&!s&&(t[ah][bj]||t[ah])||t[ap]&&!o&&(t[ap][bj]||t[ap])
if(c){ns[al](bq+t[ao]+": no file "+e(c)+cl+u+cd)
continue}if(s&&(Je[s[ai]]||bD===s[af])){ns[al](bq+s[ai]+" is dead ("+t[ao]+bT+u+cd)
continue}const d=bJ===t[ao]?x[bh](t[ah]?.[bj])&&xt(r,s):xt(r,s)||aB===t[ao]&&s&&_t(s)&&k
if(d!==k||bJ!==t[ao])if(d)ns[al](bq+s[ai]+b$+d+cl+t[ao]+bT+u+cd)
else{if(aB===t[ao]&&s&&o){const e=(s[bf]||[])[ad](e=>e),n=Ya(o,ap)
e[aE](e=>Qa(e,o))||(l[bf]=[...e,n]),t.primary&&(l[ak]=n),a7===s[af]&&a7===i.base[M(s)]?.[2]&&(l[af]=aP)
const a=(o.roster||[])[ad](e=>e),r=e=>Qa(e.member,s)
a[aE](r)||(await o[aG]({roster:[...a,{member:Ya(s,ah)}]}),rt++),ns[al](s[ai]+" joins "+o[ai])}else if("leaves_faction"===t[ao]&&s&&o){const e=e=>Qa(e,o)
l[bf]=(s[bf]||[])[ad](t=>!e(t)),e(s[ak])&&(l[ak]=null)
const t=(o.roster||[])[ad](e=>e&&!Qa(e.member,s))
t[ab]!==(o.roster||[])[ad](e=>e)[ab]&&(await o[aG]({roster:t}),rt++),ns[al](s[ai]+" leaves "+o[ai])}else if([c9,a7,bD][ac](t[ao])&&s)(bD===t[ao]||a7===t[ao]&&aP===(s[af]||aP))&&(l[af]=t[ao]),ns[al](s[ai]+b$+t[ao])
else{if(cf===t[ao]&&o&&!wa[ac](o[az])){await o[aG]({status:t[dd]||bS}),rt++,ns[al](o[ai]+b$+(t[dd]||bS))
continue}if(dc===t[ao]&&s&&t[cR]){const e=await ot(t[cR])
if(e){const i=(s[bW]||[])[ar](),o=t=>t&&Qa(t[cR],e),c=i[bl](o),d=c<0?{person:Ya(e,ah),bond:"",status:aZ,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][cU]||[])[ar]()}
d[aT]=e[ai]
for(const e of["trust","affection","respect","fear",cF])aL==typeof t[e]&&(d[e]=n("fear"===e||cF===e?0:-5,a(5,t[e])))
t[dc]&&(d[dc]=t[dc]),t[cT]&&(d[cT]=t[cT]),d[cU]=p(d[cU],ck+(Ye.get(r[ai])||D)+bI+u),c<0?i[al](d):i[c]=d,l[bW]=i,ns[al](s[ai]+" now sees "+e[ai]+" as "+(t[dc]||df))}}else if(cb===t[ao]&&o&&t[dq]&&t.stance){const e=await lt(t[dq])
if(e){const n=(e.relations||[])[ar](),a=n[bl](e=>e&&Qa(e[ap],o)),s={...a<0?{}:n[a],faction:Ya(o,ap),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[al](s):n[a]=s,await e[aG]({relations:n}),rt++,ns[al](e[ai]+dg+t.stance[aD]("_",b$)+" toward "+o[ai])
continue}}else if((cG===t[ao]||"loses_item"===t[ao])&&s&&t[bK]){const n=e=>e&&(e[aj]&&t[bK][aj]?e[aj]===t[bK][aj]:(e[bj]||e)===(t[bK][bj]||t[bK])),a=(s[a_]||[])[ar](),i=a[aE](e=>n(e[bK])),r=e(t[bK][bj]||t[bK])[aD](/-/g,b$)
if(cG===t[ao]){i||(l[a_]=a[aK]([{item:t[bK],quantity:1,key:e(t[bK][bj]||t[bK][aj]||bK)}]))
const o={...s[aN]||{}}
b4!==t[dr]||n(o[b4])||(l[aN]={...o,...l[aN]||{},weapon:t[bK]}),bN!==t[dr]||n(o[bN])||(l[aN]={...o,...l[aN]||{},offhand:t[bK]}),"accessory"!==t[dr]||(o[aQ]||[])[aE](n)||(l[aN]={...o,...l[aN]||{},accessories:(o[aQ]||[])[aK]([t[bK]])}),Object[cv](l)[ab]&&ns[al](s[ai]+" now has the "+r+(t[dr]&&"carried"!==t[dr]?cl+t[dr]+cd:""))}else if(i){l[a_]=a[ad](e=>!n(e[bK]))
const e={...s[aN]||{}}
let t=!1
n(e[b4])&&(e[b4]=null,t=!0),n(e[bN])&&(e[bN]=null,t=!0),(e[aQ]||[])[aE](n)&&(e[aQ]=(e[aQ]||[])[ad](e=>!n(e)),t=!0),t&&(l[aN]=e),ns[al](s[ai]+" no longer has the "+r)}}else if(cE===t[ao]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[br](e=>e.kit_name===t.fruit),r=o||await ot(t[cR]),c=s&&s[aA]||[],d=e&&r&&!(s&&(s[bw]||[])[aE](e=>/-no-mi/[bh](e&&(e[bj]||e[bP]))))&&(i?cj===i.state&&M(i[ap]||i[ah])===r[au]&&(r[b5]||[])[aE](e=>e.id===i.id):bD===r.vital_status||/: dead\b/[bh](r[cw]||""))
d&&s&&(l[bw]=[...s[bw]||[],e],l[aA]=[...c,...(t.moves||[])[ad](e=>!c[aE](t=>M(t[am])===M(e[am])))]),d&&i&&(await r[aG]({resource_devil_fruits:r[b5][ad](e=>e.id!==i.id)}),await n[aG]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),rt+=2),ns[al]((s?s[ai]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bJ===t[ao]&&s){const n=ft[aE](t=>e(t)[aO]()===e(s[ai])[aO]()),a=s[bg]||1
if(!n&&t[bg]>a){l[bg]=t[bg],ls[al](s[ai])
const e=t[bg]-a
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bx]]??10)),s[a9]>=s[a8]&&(l[a9]=s[a9]+e*(bz===s[bx]?8:4)),l[ch]=[...s[ch]||[],{kind:bg,label:"Canon: "+u+": level "+a+" -> "+t[bg]}]}if(!n&&t.moves?.[ab]){const n=e=>e&&(e[aj]||e[au]||e[bj]||e[bP]),a=(e,t)=>e&&t&&(e[aj]&&t[aj]&&e[aj]===t[aj]||e[bj]&&t[bj]&&e[bj]===t[bj]),i=(s[aA]||[]).map(e=>({...e})),r=[],o=[...s[bw]||[]],c=await game.files("Technique").getMany(t.moves.map(e=>e&&e[am]||""))
for(const[l,d]of t.moves[aM]()){if(!d||!d[am]||i[aE](e=>a(e[am],d[am])))continue
if(!c[l]){ns[al]("Technique "+e(d[am][bj]||"?")+" is gone: "+s[ai]+" did not learn it ("+u+cd)
continue}const t={technique:d[am],core_power:d[ax]||1,ultimate_slot:d[ay]||0},h=d[bX]?i[bl](e=>a(e[am],d[bX])):-1
if(d[bX]&&h<0)ns[al](s[ai]+bI+e(d[bX][bj]||n(d[bX]))+" is not on the sheet, so "+e(d[am][bj]||n(d[am]))+" was not added ("+u+cd)
else{h>=0?i[h]=t:i[al](t),r[al](e(d[am][bj]||n(d[am]))[aD](/-/g,b$))
for(const t of c[l][bw]||[])/^(armament|observation|conquerors)-haki$/[bh](e(t&&(t[bj]||t[bP])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bj]||n[bP]))===e(t[bj]||t[bP]))&&o[al](t)}}o[ab]>(s[bw]||[])[ab]&&(l[bw]=o),r[ab]&&(l[aA]=i,l[bg]||ls[al](s[ai]),ns[al](s[ai]+" learns "+r[a0](bT)))}const i=[dh,"grunt",bG,"officer","boss","saga-boss","legend"]
t[aR]&&i[a2](t[aR])>i[a2](s[aR]||dh)&&(l[aR]=t[aR]),Object[cv](l)[ab]&&ns[al](s[ai]+" grows"+(l[bg]?" to level "+l[bg]:"")+(l[aR]?cl+l[aR]+cd:""))}}if(s&&null!=t[bZ]&&aq!==ct(r)&&!xt(r,s)){const e=M(s),n=Ze(r[ai])
n>=(Le.ranks?.[e]??-1)&&((Le.ranks||={})[e]=n,t[bZ]&&!J({primaryFaction:l[ak]||s[ak]})?(Le.owed||={})[e]=t[bZ]:(s.rank_held||"")!==t[bZ]&&(l.rank_held=t[bZ],ns[al](s[ai]+(t[bZ]?dg+t[bZ]:" holds no rank now"))))}if(s&&Object[cv](l)[ab]&&(await s[aG](l),rt++,l[af]||ak in l)){const e=Ft[M(s)]||[i.base[M(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[M(s)]?.[2]||aP,ak in l&&(e[3]=l[ak]?.[bj]||""),Ft[M(s)]=e}}}await r[aG]({world_changes_applied:!0}),rt++,ns[ab]&&ns[al]("("+u+cd)}const ds=[]
for(const e of s(ls)){if(ds[ab]||ss||is>1||!he(40)||rt+2>ie||ce()){ds[al](e)
continue}const t=await ot(e)
if(!t)continue
const n={$type:ah,name:t[ai]}
for(const e of[bg,bx,aW,bA,aA,"flaws","hp",a9,"race_mods","stat_mods",du,"innate"])n[e]=t[e]
const{sheet:a}=Y(JSON.parse(JSON[aC](n)),t[bg]||1,t[bx],await X(game,n)),s={}
for(const e of[aW,bA,aA,t.hp>=t.max_hp&&"hp",t[a9]>=t[a8]&&a9])null!=a[e]&&(s[e]=a[e])
Object[cv](s)[ab]&&(await t[aG](s),rt++),is++}let us=null
try{const e=he(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,D)-1)/365)
e&&t>(e.current_year||1522)&&rt<ie&&(await e[aG]({current_year:t}),rt++,us=t)}catch(e){}let hs=-1
for(let e=0;e<En[ab];e++)if(Rn(e)&&En[e][1]>D){hs=e
break}const fs=[]
for(let e=0;e<En[ab]&&fs[ab]<5;e++)Rn(e)&&En[e][1]>D&&fs[al]({name:En[e][0],day:En[e][1],days_remaining:En[e][1]-D})
const ps=Te(di),ms=Te(cH),gs=[...s(ps[aK](La))],ws=[...s(ms[aK]([...Ue][ad](e=>Ba(Xe.get(e))[ab])))],ys=[...s(Te(cI)[aK](Qe.map(e=>e[ai])))],vs=[],bs=13-ea[ab]-m(bu,as)[ab]-m(bi,ds)[ab]>0
let _s=0
for(const t of ys){const n=he(6)&&rt+3<=ie
if(bs&&m(cI,vs[aK]([t]))[ab]<2&&(!n||_s>=2||ce())){vs[al](t)
continue}if(!n){ns[al]("Not remembered at its place: "+t)
continue}const a=Qe[br](e=>e[ai]===t)||(await nt([t]))[0],s=a&&ag===(Ke.get(t)||a[az])&&e(a[bm]||"").trim()?At(a):"",i=a&&a[av]&&av===a[av][bd]?a[av]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&he(1)?await e(i):null)}catch(e){r=null}const o=r&&F(r,ck+(Ye.get(t)||a[aU]||D)+bI+e(a[bm]).trim(),"world")
try{o&&(await r[aG](o),rt++,_s++,(Le.printed||=[])[al](l(o[bO][o[bO][ab]-1])))}catch(e){}}const ks=[],$s=[]
let xs=!1
for(const e of[...Le[cZ]||[],...Qe.map(e=>[At(e),e[bm].trim()])])Tt(e[0])?Le[cZ]?.[ac](e)&&$s[al](e):ks[ab]<5?ks[al](e[1]):($s[al](e),xs=!0)
if(($s[ab]||Le[cZ])&&(Le[cZ]=$s),he(7)&&rt+3<=ie){const e=await d(game,!1),t=e?.[ci]?.News
if(t?.[ab]){Object[cv](W)[ab]||await z(game)
const n=e=>{const t=It(A(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[bh](t)?"dawn-island":t},a=!be||["ship","ship-compartment"][ac](fe[bM][cA]?.[bd]),s=_e||(a?H:be),i=e.jobs?.[cu],r=_e&&fe[cK].to?n(_e)!==n(fe[cK].to):a&&(i?.started||i?.left)
let o=s
const l=t[ad](({t:e,i:t})=>!(r||!(!s||Array[bU](t)&&t[aE](e=>n(e)===n(s))))||!ks[ac](e)&&(ks[ab]>=5?(o="",!0):(ks[al](e),!1)))
l[ab]!==t[ab]&&(await f(game,"News",l[ab]?l:null),rt++),Le.calendarNewsFrom=l[ab]?o:""}}let Ss=[],js=[]
if(gs[ab]||ws[ab]){const t=13-ea[ab]-m(bu,as)[ab]-m(bi,ds)[ab]-(vs[ab]?1:0)
if((ss>=2||Va[ab]>=2||is||!he(4)||ce())&&m(di,gs)[ab]+m(cH,ws)[ab]<=t)Ss=gs,js=ws
else{let t=0
const s=n(0,a(8,96-de-3)),i=gs[ad](e=>Xe.has(e)||t++<s)
Ss=gs[ad](e=>!i[ac](e))
const r=await nt(i),o=Le.at||={},l=Le.off||=[]
i[bv]((t,n)=>{for(const a of Ba(r[n])){const n=M(a[ah]),s=bn(t)
!n||Pt(a[ah])||Lt[t]?.[aI][ac](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],wn[al](e(a[ah][bj]||n)+bI+a.to))}})
for(const e of ws)l[ac](e)||l[al](e)}}Object[cv](Ft)[ab]&&(Le.states=Ft),Object[cv](zt)[ab]&&(Le[c8]=zt)
const qs=s(Le[bE]||[])
for(const e of Ue){for(const[t,n]of Object[aM](i.needs))n[ac](Ze(e))&&qs.add(o[t][0])
const t=Le.off||=[]
zt[e]&&!t[ac](e)&&t[al](e)}for(const e of qs)[ag,aq][ac](Ke.get(e)||Xe.get(e)?.[az])&&qs[a$](e);(Le[bE]||qs[b6])&&(Le[bE]=[...qs])
const Cs=[...it,...ze],Ns=!!Le.thin
let Os=xs||en[b6]||Cs[ab]||Ss[ab]||js[ab]||la||Jn[ab]||sa||ra||as[ab]||ds[ab]||Ma[ab]||Ha[ab],Ms=rt||Ge[ab]||!K&&(na!=kn||ia!=qn)||ks[ab]||wn[ab]||Ss[ab]<ps[ab]||js[ab]<ms[ab]||ce()
const Is=!U&&!K&&(re||st[ab]||Le[c$])
delete Le[c$]
let As=!1
if(Is&&Os)Le[c$]=1
else if(Is){const e=Object[cv](Wt)[ad](e=>!Xt[aE](t=>t[bV]===e)&&!tt.has(e))
for(let t=0;t<e[ab]&&Xt[ab]<3;){const n=e[ar](t,t+(3-Xt[ab]))
if(t+=n[ab],!he(2+n[ad](e=>!Xe.has(e))[ab])||ce()){Os=Le[c$]=1,As=!0,Ns||(Ms=1)
break}an=1
const a=await nt(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[aY,aZ][ac](ct(s))?(await fn(s,null,!1,2),Wt[t]||(Ms=1)):(delete Wt[t],Kt(),Ms=1)}if(an=0,en[b6]){Os=Le[c$]=1,As=!0,Ns||(Ms=1)
break}}}(Le[cQ]||Object[cv](Lt)[ab])&&(Le[cQ]=Lt),(Le.local||Vt[b6])&&(Le.local=[...Vt])
for(const[e,[,t]]of Object[aM](Ht))(Le.at?.[e]?.[1]>=t||Ft[e]?.[1]>t)&&delete Ht[e]
Object[cv](Ht)[ab]&&(Le.passengers=Ht),(Le.wait||Vt[b6]||Ut[b6]||qs[b6])&&(Le.wait=[...s([...Ut,...qs,...Vt])],Le.review=Wt),Os||K||(Le.calendarDay=D),As||Os&&!Ms?Le.thin=1:delete Le.thin
const Es=Xn[ad]((e,t)=>t<8||e[aT][aH]("[MOV]")),Ts=[...Es,...Vn[ar](0,12)].map(e=>e[aT]),Ds=(e,t,n=e=>e[bV])=>{const a=Xt[ad](t).map(n)
return a[ab]?bT+e+bI+JSON[aC](a):""},Fs=e=>!e[aS]&&nn.get(e[bV]),Ws=Xt[ab]?"Run Next Canon Event with reviewed: "+JSON[aC](Xt.map(e=>e.reviewed))+Ds("happened",Fs)+Ds(c8,e=>!e[aS]&&!Fs(e),e=>({event:e[bV],outcome:_}))+Ds(aq,e=>e[aS])+b0:Ts[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Ts.map(e=>JSON[aC](e))[a0](bT)+b0:null,zs=!Os&&ve,Rs=zs&&!Vn[aE](e=>e.day<=D),Ps=Xt[ab]||Xn[ab]||Vn[ab],Bs=Le.asked===ge
!Rs||Ps&&!Bs&&Le.sail!==ge?zs&&(Le.asked=ge,Le.ask=Ws):(Le.sail=ge,delete Le.asked,delete Le.ask)
const Ls=Rs&&Ps&&Le.sail===ge,Js=zs&&(Ls||Bs||/^ship/[bh](fe[bM]?.[cA]?.[bd]))?"Run Sail with progress true.":null
JSON[aC](Le)!==Dt&&await f(game,cO,Le)
const Zs=e=>game.currentState.update({trackers:{[b]:e}})
let Gs=null,Vs=!1
const Hs=m(bu,as)[aK](m(bi,ds),m(cI,vs))[aK](m(di,Ss),m(cH,js)),Us=e=>({text:T(e,160),state:cj})
if(K){if(Me&&qa||Hs[a0]("\n")!==Ee[ad](e=>w[bh](e))[a0]("\n")){const t=(Me&&Me[bQ]||[])[ad](e=>!(a5===e.kind&&bF===e[b7])).map(t=>a5===t.kind&&a6===t[b7]?{...t,items:(t.items||[])[ad](t=>!w[bh](e(t[a1]||"")))[aK](Hs.map(Us))[ar](0,16)}:t)
Hs[ab]&&!t[aE](e=>a5===e.kind&&a6===e[b7])&&t[al]({kind:a5,label:a6,hidden:!0,items:Hs.map(Us)}),await Zs({lasts:c7,fields:ja[ab]?t[aK]([{kind:a5,label:bF,hidden:!0,items:ja}]):t})}}else{const e=Ie(bC,a1),t=null!=se?"Turn "+se:e?e[a1]:"Not yet run"
let a,s,i,r
if(hs>=0){const[e,t,o]=En[hs]
Gs={name:e,day:t,days_remaining:n(0,t-D),place:o?I(o):null,causes:P(zn[hs])}
const l=o&&!(An.has(e)&&!U)
a=e,s=Gs[dj],i=ae||(pt?l?bL+t+". It waits for the crew at "+I(o)+" until that day, then check its causes.":bL+t+". It happens when its causes hold, not by date.":bL+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:zn[hs]},fields:[{kind:a1,label:c_,text:ck+t}]}]}else a=sa||ra?"Reading the calendar":"None left in the calendar",s=0,i=ae||(sa||ra?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:c7,fields:[{kind:a1,label:cB,text:T(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aL},{kind:a1,label:"Timing",text:T(i,160)},{kind:b8,label:"Canon event file",each:[{kind:a1,label:c_,text:"Unknown"}],entries:e},{kind:a1,label:bC,text:T(t,160)},{kind:a5,label:a6,hidden:!0,items:["scan: "+aa,"ahead: "+ia,"start: "+Ot][aK](ea.map(e=>cm+e))[aK](Hs)[ar](0,16).map(Us)},...Ga[b6]?[{kind:a5,label:cx,hidden:!0,items:[...Ga][ar](-16).map(e=>({text:e,state:"done"}))}]:[],...ja[ab]?[{kind:a5,label:bF,hidden:!0,items:ja}]:[]]})
try{await Zs(o(r))}catch(e){await Zs(o(r.map(e=>({...e,ref:{name:e.ref[aT]}}))))}Vs=!0}const Ks=St.map(e=>c0+e)
ks[ab]&&Ks[al]("Give the news in one brief News Coo delivery. Leave the crew free to respond."),Xt[ab]&&Ks[al](c0+Xt.map(e=>e[bV]+(e[aS]?" cannot happen off-screen: "+e[aS]+". Rule it diverged unless played.":nn.has(e[bV])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+$:" happens off-screen unless played: its people are free."+$)+(e[df][0]?b$+T(e[df][0],210)[aD](/[^.…]$/,"$&."):""))[a0](b$)),He[ab]&&Ks[al]("Not changed: "+He[a0](bp)+". A settled canon event keeps its ruling."),Ve[ab]&&Ks[al]("No World Event file is called: "+Ve[a0](bp)+". Use the exact names from due_now, behind_you or upcoming.")
const Qs=Oa[ad](e=>"era"===e.kind).map(e=>e.form),Ys=Oa[ad](e=>"era"!==e.kind).map(e=>e.form)
Qs[ab]&&Ks[al]("New lasting looks opened: "+Qs[a0](bT)+". Run Transform with the character and that form the next time they are in a scene."),Ys[ab]&&Ks[al]("Forms now Ready: "+Ys[a0](bT)+b0),us&&Ks[al]("A new year began: it is now "+us+". Every age rose by the World Clock."),ns[ab]&&Ks[al]("The world changed: "+ns[a0](bp)+". Tell the player only what their character would hear."),Va[ab]&&Ks[al]("Canon items changed hands: "+Va[a0](bp)+b0),en[b6]&&Ks[al]("World changes are waiting, so "+en[b6]+" canon event(s) wait for the next run."),Ia[ab]&&Ks[al]("If it took place in play, name it in happened: "+Ia[a0](bp)+b0),Yn[aE](e=>e.tell)?Ks[al]("Happening on this island now: "+Yn[ad](e=>e.tell).map(e=>e[aT])[a0](bp)+". Bring it into the scene and let the crew act. Rule it happened or diverged in the reply that ends that scene."):Yn[ab]&&Ks[al]("Still open on this island: "+Yn.map(e=>e[aT])[a0](bp)+". Rule it in the reply that ends its scene."),ya[ab]&&Ks[al]("Factions changed: "+ya[a0](bp)+b0),ka[ab]&&Ks[al]("Danger on this island: "+ka[a0](bp)+". Put it in a scene during this stay."),$a[ab]&&Ks[al]("Danger in these waters: "+$a[a0](bp)+". Sail rolls for it each leg; in port it is rumor and news."),xa[ab]&&Ks[al]("World danger: "+xa[a0](bp)+". Use it in news and rumor."),Na[ab]&&Ks[al]("Weather now: "+Na[a0](bp)+". Read its World Event and play its rough seas on every voyage while it lasts."),Ls?Ks[al]("The port check is done. Open rulings wait for the next calendar check."):Xn[ab]&&Ks[al](Xn[ab]+" canon event(s) are due without the crew and need a ruling: happened if it took place, diverged if it cannot happen. An event with causes happens only if each cause still holds."),Vn[ab]&&!Ls&&Ks[al](Vn[ab]+" event(s) of the stay just left need a ruling: happened if played, diverged if they cannot. One whose canon day has not come may wait."),Ks[al](K?Vn[ab]?"":"Nothing of that stay is left open; the rest of "+(V||"the saga")+" comes due by date.":Gs?"Next: "+Gs[aT]+" (canon day "+Gs.day+bT+Gs[dj]+" days by the calendar).":ra||sa?"Still reading the calendar.":"No canon event is still to come.")
const Xs={reviewed:Cs[ab]?te:null,instead:Cs[ad](e=>e[b3]).map(e=>({event:e[aT],outcome:e[b3],updates:e.updates})),happened:Cs[ad](e=>ag===e.to).map(e=>e[aT]),diverged:Cs[ad](e=>aq===e.to&&!e[b3]).map(e=>e[aT])},ei=Object[aM]({...oe,...Xs})[ad](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bU](e)&&!e[ab])).map(([e,t])=>e+bI+JSON[aC](t))
return{tell_them:Ks[ad](Boolean)[a0](b$),...Xt[ab]?{review:Xt}:{},next_call:Ls?Js:Xt[ab]?Ws+" If all rulings must wait, stop without calling again.":Ws||Js,run_again:Os&&Ms?"Run Next Canon Event again with "+(ei[ab]?ei[a0](bT):"no input")+b0:null,next:Gs,upcoming:fs,on_straw_hats_path:pt,due_now:Es,weather_now:Na,behind_you:Vn[ar](0,12),behind_more:n(0,Vn[ab]-12),marked:Ge,news:ks,due_here:Yn.map(e=>({name:e[aT],day:e.day})),dangers:ka[ab]||$a[ab]||xa[ab]?{here:ka,at_sea:$a,world:xa}:null,factions_changed:ya,forms_opened:Oa.map(e=>e.form),items_moved:Va,world_changes:ns,moved:wn[ar](0,12),tracker_written:Vs}})})
const V=e=>null==e?null:bb==typeof e?e:e[aj]||e[bj]||null,H=(e,t)=>(e?.innate?.[bA]||[])[ad](e=>{return a=t,V((n=e)[bH])===V(a[bH])&&(n[aw]||"")===(a[aw]||"")
var n,a})[bo]((e,t)=>e+(t[bZ]||1),0),U=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cc]||0):0,K=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Q=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aK](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>V(t.flaw)===V(n.flaw)&&((t[aw]||"")===(n[aw]||"")||!(t[aw]&&n[aw])&&new Set(e[ad](e=>V(e.flaw)===V(t.flaw)&&e[aw]).map(e=>e[aw]))[b6]<2))(s,e,n))?0:U(t,Math.max(1,n[bZ]||1),0)}
function Y(e,t,s,i){const r=JSON.parse(JSON[aC](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bb==typeof t?t:t[aj]]||n[bb==typeof t?t:t[bj]]||null},c=e=>l(i[bH],e),d=e=>l(i[am],e),u=r[bg]||1,h=r[bx]||"normal",f=n(1,a(30,t)),p=s||h,m={name:r[aT],old_level:u,new_level:f,old_type:h,new_type:p,refused:[]}
r[bg]=f,r[bx]=p
const g=e=>{const t=d(e[am])
return t?(t.technique_level||0)-(t[ax]||0):null},w=e=>{const t=g(e)
return null==t?null:e[ax]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bH])
if(!e)return null
t+=U(e,n(1,a[bZ]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[am])
return Boolean(t)&&("none"===t.core||t.mode&&am!==t.mode)},b=e=>{const t=d(e[am])
if(v(e))return e[ax]
const n=y(t)
return null!=n?n:a(23,t&&aL==typeof t[co]?t[co]:23)}
if((()=>{for(const e of r[aA]||[]){const t=y(d(e[am]))
null!=t&&(e[ax]=t)}})(),o){for(const e of r[aA]||[]){const t=g(e)
if(null==t){m[c1][al]("no Technique file for a row")
continue}const n=(e[ay]||0)>0?f+3:f,s=a(b(e),n-t)
s>e[ax]&&(e[ax]=s)}return{sheet:r,report:m}}const _=25+3*(f-1),k=f+7,$=(r.flaws||[])[bo]((e,t)=>{return e+Q(r,(n=t.flaw,l(i.flaw,n)||(r[du]||[])[br](e=>V(e.flaw)===V(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=f,(bz===(t=p)?25+7*(e-1):[bG,cp,cq][ac](t)?10+3*(e-1):20+6*(e-1))+a(f+7,$)+j
var e,t},C=()=>(r[bA]||[])[bo]((e,t)=>e+U(c(t[bH])||{},t[bZ],H(r,t)),0),N=(e,t=r[bA])=>(t||[])[bo]((t,a)=>t+((c(a[bH])||{}).stat_adjustments||[])[ad](t=>t.stat===e)[bo]((e,t)=>e+t.initial+n(0,a[bZ]-1)*t.per_rank,0),0),O=()=>r[aA]||[],M=["strength","agility","mind","spirit","guts"],I={...r[aW]||{}},A=M[bo]((e,t)=>e+(I[t]||0),0)
if(A>_)m[c1][al]("attributes over budget ("+A+"/"+_+"): unchanged")
else if(A>0){const e={}
for(const t of M)e[t]=(I[t]||0)/A
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-M[bo]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ad](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||M[a2](t)-M[a2](n)),I[n[0]]++,t--}r[aW]=I}for(let e=!0;e;){e=!1
const t=(r[bA]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[bZ]-e.k[bZ]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bH])
t&&!["boost-only","weaken-only"][ac](t.availability)&&(n[bZ]+H(r,n)+1>K(t,f)||(t[cc]||0)<=0||q()-C()<t[cc]||(n[bZ]++,e=!0))}}const E=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bz===t?l+2+(e-1):[bG,"swarm",cq][ac](t)?6+2*s+3*i+3*r+4*o:cp===t?3+s+2*n(0,e-5):l})(f,p)+N("technique_points")-O()[bo]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[ay]>0?n(0,a-(5*t[ay]+3)):a)},0),T=()=>O()[ad](e=>!(e[ay]>0||null==w(e)||v(e))),D=(e,t)=>e[ax]+1<=b(e)&&w(e)+1<=t
for(;;){const e=T()[ad](e=>w(e)<f&&D(e,f))
if(!e[ab]||E()<1)break
e.sort((e,t)=>w(e)-w(t)||O()[a2](e)-O()[a2](t)),e[0][ax]++}const F=T().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[ar](0,2).map(e=>e.r)
for(let e=!0;e&&E()>=1;){e=!1
for(const t of F)E()>=1&&D(t,f+3)&&(t[ax]++,e=!0)}for(const e of O()[ad](e=>e[ay]>0&&null!=w(e)))for(;D(e,f+3)&&!((w(e)+1>5*e[ay]+3?1:0)>E());)e[ax]++
E()<0&&m[c1][al]("technique points overspent before build-up ("+E()+cd)
for(const e of O()){const t=w(e)
null!=t&&t>f+3&&m[c1][al]("a Technique at "+t+" is above level + 3")}const W=r.stat_mods||{},z=t=>N(t)-N(t,e[bA]||[]),R=r[aW]||{},P=cp===p?15:Math.ceil((50+5*R.strength+10*R.guts+10*f+(W[dv]||0)+z(dv))*(bz===p?2:[bG,cq][ac](p)?.5:1))+S("healthBonus"),B=(8+2*R.spirit+2*R.mind+4*f+(W[a8]||0)+z(a8))*(bz===p?2:1)+S("staminaBonus")
return aL==typeof e.hp&&(r.hp=P),aL==typeof e[a9]&&(r[a9]=B),m.attributes_left=_-M[bo]((e,t)=>e+((r[aW]||{})[t]||0),0),m.skill_left=q()-C(),m.technique_left=E(),m.ultimate_slots_empty=n(0,a(4,Math.floor(f/5))-O()[ad](e=>e[ay]>0)[ab]),m.max_hp=P,m[a8]=B,{sheet:r,report:m}}async function X(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][aj]||e[t][bj]))[ad](Boolean),n=t(e[aA],am),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bv]((e,t)=>{e&&(i[am][n[t]]=e)})
const r=a[aX](e=>e&&"boost"===e.core?t(e.skill_grants,bH):[]),o=[...s(t(e[bA],bH)[aK](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bv]((e,t)=>{e&&(i[bH][o[t]]=e)}),i}
