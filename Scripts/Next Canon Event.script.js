// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="includes",ad="filter",af="operationAvailability",ag="character",ah="resolved",ai="$name",aj="referenceId",ak="primaryFaction",al="push",am="technique",ao="change",ap="faction",aq="diverged",ar="slice",au="$referenceId",av="location",aw="specialization",ax="core_power",ay="ultimate_slot",az="status",aA="techniques",aB="joins_faction",aC="stringify",aD="replace",aE="some",aF="update",aG="startsWith",aH="start_day",aI="people",aJ="goes_to",aK="concat",aL="number",aM="entries",aN="equipped",aO="toLowerCase",aP="accessories",aQ="threat_rank",aR="cannot_be_there",aS="last_fired_day",aT="name",aU=". Run Do First for the exact update().",aV="attributes",aW="flatMap",aX="scheduled",aY="active",aZ="delete",a$="inventory",a_="text",a0="join",a1="indexOf",a2="next_occurrence",a3="paradise",a4="list",a5="Calendar",a6="max_stamina",a7="stamina",a8="string",a9="grand line",bb="fileTypeSlug",bc="factionTies",bd="level",bf="test",bg="spend: ",bh="slug",bi="trackers",bj="findIndex",bk="available",bl="headline",bm="reduce",bo="; ",bp="Not applied: ",bq="find",br="chg: ",bu="forEach",bv="dead",bw="sources",bx="npc_type",by="values",bz="captured",bA="master",bB="skills",bC="quantity",bD="Last world update turn",bE="uncertain",bF="Dangers",bG="soldier",bH="skill",bI=": ",bJ="grows",bK="item",bL="Canon day ",bM="place",bN="offhand",bO="remembered",bP="$slug",bQ="fields",bR="new world",bS="disbanded",bT=", ",bU="isArray",bV="event",bW="relationships",bX="replaces",bY="Next canon event",bZ="rank",b$=" ",b_="split",b0="Not established",b1="world_changes_applied",b2="result",b3="weapon",b4="resource_devil_fruits",b5=".",b6="size",b7="label",b8="records",b9="Player faction",cb="faction_stance",cc="upgrade_cost",cd=")",cf="faction_falls",cg="cactus-island",ch="advancement_history",ci="marks",cj="open",ck="Day ",cl=" (",cm="wait: ",co="maximum_core_power",cp="flunky",cq="summon",cr="causes",cu="Sail voyage",cv="situation",cw="Items moved",cx="|",cy="remembered_older",cz="file",cA="Event",cB="keys",cC=" → ",cD="not_formed",cE="eats_fruit",cF="obligation",cG="gains_item",cH="off: ",cI="mem: ",cJ="currentState",cK="travel",cL="Quest log",cM="island",cN="east-blue",cO="Where now",cP="played",cQ="conflicts",cR="person",cS="Character",cT="current",cU="history",cV="scale",cW="due",cX="until",cY="threat_level",cZ="edition",c$="refill",c_="Canon day",c0="GM only. ",c1="refused",c2="-",c3="start",c4="Location",c5=" at ",c6="Deckhand",c7="game",c8="instead",c9="defeated",db="threatLevel",dc="bond",dd="faction_status",df="changed",dg=" is now ",dh="civilian",di="go: ",dj="days_remaining",dk="isPlayer",dl="is dead",dm="Dormant",dp="ended_by",dq="other_faction",dr="equip",du="flaw_files",dv="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aD](/\s+/g,b$).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[aC](a))},h=(game,e)=>u(game,ci,e),f=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[ci]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aF]({[e]:s})}(game,ci,e,t)
function p(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=n[0]+bo+n[1]
n=[e[ab]>600?e[ar](0,599).trimEnd()+"…":e,...n[ar](2)]}return n}const m=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cx+s)[ab]>160?(n[al](e+a),a=s):a=a?a+cx+s:s
return a&&n[al](e+a),n},g=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],w=/^(chg|spend|mem|go|off): /,y=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),v=g.slice(1,5),b="Next canon event",_="what changed",k="travels with the player",$=" Write what happened in outcome.",x=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,S=[["[MOV] Z resigns — the Neo Marines form",300],["[MOV] Gran Tesoro opens",320],["[MOV] Buena Festa announces the Pirates Festival",340]],j=[["Grand Line Storm Season",43,53,"grand line"]],q={Igaram:"Mr. 8"},C=[["[EB] 35 - Loguetown — the town of the beginning and the end",35,[["Sandai Kitetsu","Ipponmatsu","Zoro"],["Yubashiri","Ipponmatsu","Zoro"]],!1],["[PAR] 43 - Whisky Peak ambush",43,[["Eternal Pose — Alabasta","Igaram","Nami"]],!1],["[PAR] 50 - Arrival at Alabasta",50,[["Vivre Card","Ace","Luffy"]],!1],["[W7] 66 - CP9 battles — the crew fights the assassins",66,[["Yubashiri","Zoro",null]],!1],["[TB] 91 - Ryuma — the samurai zombie with Brook's shadow",91,[["Shusui","Ryuma","Zoro"]],!1],["[SW] 125 - Ace falls",125,[["Vivre Card","Luffy",null]],!0],["[WAN] 950 - The raid on Onigashima",950,[["Enma","Tenguyama Hitetsu","Zoro"],["Shusui","Zoro",null]],!1]],N=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],O=t=>e(t??"")[aO]().normalize("NFD")[aD](/[\u0300-\u036f]/g,"")[aD](/['’"]/g,"")[aD](/[^a-z0-9]+/g,c2)[aD](/^-+|-+$/g,""),M=e=>e&&(e[aj]||e[au]),I=t=>e(t||"")[b_](c2).map(e=>e[ar](0,1).toUpperCase()+e[ar](1))[a0](b$),A=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[bf](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bf](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bf](t)?t[aD](/#[0-9a-f]+$/i,"")[b_](c2)[ad](Boolean).map(e=>e[0].toUpperCase()+e[ar](1))[a0](b$):e},T=(e,t)=>{const n=String(e??"")[aD](/\s+/g,b$).trim()
return n[ab]>t?n[ar](0,t-1).trimEnd()+"…":n},E=T,D=["place","island","sea","world"]
function F(e,t,n){const a="["+(D[ac](n)?n:bM)+"] "+String(t??"")[aD](/\s+/g,b$).trim()[ar](0,180),s=(e[bO]||[])[ar](),i=(e[cy]||[])[ar]()
if(s[aK](i)[aE](e=>String(e)[aO]()===a[aO]()))return null
for(s[al](a);s[ab]>8;)i[al](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[ar](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let W={}
async function z(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return W=t?JSON.parse(t[1]):{},W}const P=e=>{const t=O(e)
return W[t]||t},R=e=>e&&Array[bU](e[cr])&&e[cr][ab]?e[cr].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=P(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aG](n+c2)||a[ac](c2+n)||n[aG](a+c2))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[al]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ad](e=>e.last>=(n||0))
return r[bq](t=>e[ar](t[c3],t.last+1)[aE](e=>/arriv/i[bf](e[0])))||r[0]||i[i[ab]-1]}const L=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,J=e=>[e[ak],e[ap]][aK](e[bc]||[])[aE](e=>L[bf](e?.[bh]||(a8==typeof e?e[b_]("#")[0]:""))),G=e=>e&&e[bP]&&e[au]?e[bP]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,h=i[4*o+r%4],f=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(f<<h|f>>>32-h)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[a0](""))[a0]("")}(e[au])[ar](0,8):null,Z={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Only on the Straw Hats' path. Default: the saga of the island."},island:{type:"string",optional:true,description:"Give the island when docked. Defaults to scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Give the exact event name and outcome. Optional updates [{name,text}] can refresh unedited places and offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"Only when the full world update runs: the current turn number."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[by](t||{})[aE](e=>null!=e))return a
const s=JSON[aC](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+b5+i,o=game.currentTurn,l=await d(game,!0),c=l[ci]?.["Bare runs"],u=c?.t===o?c.s:{},h=u[e]===r,f="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(f)
return await l[aF]({marks:{...l[ci],"Bare runs":{t:o,s:{...u,[e]:r+(h?"!":"")}}}}),h?{...a,tell_them:f}:a}(game,"nextCanonEvent",c,async()=>{let{today:D,day:L,saga:V,island:H,leaving:U,left:K,happened:Q,diverged:ee,reviewed:te,instead:ne,timing:ae,world_update_turn:se}=c
const ie=[D,L,H,V,U,K,Q,ee,ne,te,se].every(e=>null==e),re={today:D??L,island:H,saga:V,leaving:U,left:K,world_update_turn:se},oe=Date.now(),le=()=>Date.now()-oe>2e3
let ce=0,de=0
const ue=e=>ce+e+de<=96
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[au]||e[aj]
if(s)a.add(s)
else for(const s of Array[bU](e)?e:Object[by](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bU](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b6]}
game={currentState:e[cJ],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{ce++
const s=await a.get(e,t)
return ce+=n(s,t),s},getMany:async(e,t)=>{ce+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)ce+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const he=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bM]?.[cz]?.[aj]&&(await h(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,he))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=y(e.content,"json"),i=y(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||4!==t[ab]||4!==s(t.map(e=>e[2]))[b6]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||a8==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. This game cannot read the Lore page Canon Calendar with its four recruitment decisions. Open Get updates and take the visible Canon Calendar page.")}o=g[aW](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const fe=await async function(game,e){const t=e[aI][bq](e=>e[dk]),n=Z[t?.[cz]?.[aj]]
if(!n||e[cK]||e[bi][aE](e=>"Valor combat"===e[aT]))return null
const[a,s,i,r=c4]=n,o=(t,n)=>e[bi][bq](e=>e[aT]===t)?.[bQ][bq](e=>e[b7]===n),l="Set the opening in "+a+c5+s+" with "+i+aU,c=o("Do first","Now")?.[a_],d="Place "+t[aT]+c5+s+" in "+a+aU,u=c===l||c===d,h="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bM]?.[cz]?.[aj]
if(!u&&(game.currentTurn>1||!o(cL,"Main quest")?.items?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a_]&&(!e.state||cj===e.state))))return null
if("Not set"!==o(cL,"Current season")?.[a_]||"No season planned."!==o("Episode","Question")?.[a_]||b0!==o(bY,cA)?.[a_])return null
const f=await game.files(r).get(a)
if(!f)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bM]?.[cz]?.[aj]!==f[au]
if(p&&!h)return null
const m=e[aI][bq](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cz]?.[aj]),g=c6===i?null:await game.files("Character").get(i)
if(!g&&c6!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+b5}
const w=e[aI][aE](e=>g?e[cz]?.[aj]===g[au]:e[aT]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[al]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aI,m[aT]),p&&b("set",bM,G(f)),!p&&w||b("add",aI,{...g?{id:G(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aT]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:c7,fields:[{kind:a_,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+c5+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[aC]({edits:v})+cd}}(game,he)
if(fe)return fe
const pe=!he[cK]&&he[bi][bq](e=>"Sail confirmation"===e[aT]),me=pe?.[bQ]?.[0]?.[a_],ge=/^Starting /[bf](me)
if(pe&&!ge&&(U||K||(Q||[])[aE](e=>/departure from/i[bf](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const we=ge&&!K&&null==se&&(U||Q||ee||ne||te)&&await(game=>u(game,"jobs",cu))(game),ye=we?.departure&&!we.started
ye&&(re[cM]=H=we.port||H,re.leaving=U=!0),U&&(ae=null)
const ve=he[bM]?.[aT]||"",be=he[cK]?.from
H=A(H),o[aE](e=>e[2]&&e[2]===P(H||ve||be))||await z(game)
const _e=he[bi],ke=/\d+/.exec(D??L??he.time?.day??/\bday\s+(\d+)/i.exec(he.time?.[b7]||he.time)?.[1])
if(!ke)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event again with today: the day number (today: 1 on the first day).")
re.today=D=t(ke[0]),ae&&(ae=T(ae,150))
const $e=e=>P(A(e)),xe=(e,t)=>!!e&&!!t&&(e===t||e[aG](t+c2)||t[aG](e+c2)),Se=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aG](t[2]+c2))
H||=[U&&be,ve,!ve&&be][bq](e=>e&&o[aE](t=>Se($e(e),t)))||""
const je=_e[bq](e=>"On Ship"===e[aT]),qe=je?.[bQ][bq](e=>b8===e.kind&&"Current Sea"===e[b7]),Ce=e(qe?.[aM]?.[0]?.ref?.[aT]||""),Ne=Ce[aO]()
if(!K&&V){const e=Ne[ac](bR),t=e||Ne[ac](a9)||Ne[ac](a3),n=(e,t,n)=>new Error("The crew is in "+Ce+bI+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cN===V&&t)throw n("the East Blue saga",a3,cN)
if(v[ac](V)&&e)throw n(V,"fish-man-island",V)}if(!V&&H){let e=1e9
for(const t of g)for(const n of r[t]||[])Se($e(H),n)&&Math.abs(n[1]-D)<e&&(e=Math.abs(n[1]-D),V=t)}const Oe=_e[bq](e=>bY===e[aT]),Me=(e,t=a4)=>Oe?.[bQ][bq](n=>n.kind===t&&n[b7]===e),Ie=t=>(t?.items||[]).map(t=>e(t[a_]||"")),Ae=Ie(Me(a5)),Te=e=>Ae[ad](t=>t[aG](e))[aW](t=>t[ar](e[ab])[b_](cx))[ad](Boolean),Ee=s(Te(br)),De=e=>(e?.world_changes||[])[ad](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aH]<=n&&(cf===t[ao]&&i===a+"-pirates"&&t[ap]?.[bh]===i&&e[aH]===n||t[ag]?.[bh]===a&&(aB===t[ao]&&t[ap]?.[bh]===s||aJ===t[ao]&&"crew"===t.to)))),Fe=e=>De(e)[ad](t=>aq===it(e)?Ft[e[ai]]&&bJ===t[ao]&&!x[bf](t[ag]?.[bh]):aJ!==t[ao]),We=[],ze=t=>![_,""][ac](e(t.outcome||"")[aO]()[aD](/^\s+|[\s.!?]+$/g,"")),Pe=s((ne||[])[ad](e=>e[bV]&&!ze(e)).map(e=>e[bV])),Re=[...(ne||[])[ad](e=>e[bV]&&ze(e)).map(e=>({name:e[bV],to:aq,result:E(e.outcome,400),updates:e.updates||[]})),...(Q||[]).map(e=>({name:e,to:ah})),...(ee||[]).map(e=>({name:e,to:aq}))],Be=e=>o[bj](t=>t[0]===e)
Re.sort((e,t)=>Be(e[aT])-Be(t[aT]))
const Le=Re[ar](0,16),Je=Re[ar](16),Ge=[],Ze=[],Ve=[],He=s(),Ue=new Map,Ke=[],Qe=new Map,Ye=new Map,Xe=s(),et=s(),tt=async e=>{const t=[...s(e[ad](e=>!Ye.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bu]((t,n)=>Ye.set(t,e[n]||null))}return e.map(e=>Ye.get(e)||null)}
let nt=0
const at=e=>game.files("Character").get(e),st=e=>game.files("Faction").get(e),it=e=>Ue.get(e[ai])||e[az],rt=async(e,t)=>{await e[aF]({status:ah,last_fired_day:t}),nt++,Ue.set(e[ai],ah),Qe.set(e[ai],t),Xe.add(e[ai])},ot=async(e,t)=>Xe[b6]>=16||nt>=(Dn?14:21)?(En[al](e[ai]),!1):await on(e,t,!1,Dn?37:25)&&!await rt(e,t),lt=(e=>e[aI][ad](e=>e[dk]).map(e=>({name:e[aT],referenceId:M(e[cz]),player:1}))[aK](e[bi][ad](e=>"Party"===e[aT])[aW](e=>e[bQ]||[])[ad](e=>b8===e.kind&&b9!==e[b7])[aW](e=>(e[aM]||[]).map(e=>e.ref)[ad](Boolean))))(he),ct=lt.map(e=>e[aT])[ad](Boolean),dt=ct[aE](e=>x[bf](e)),ut=await h(game,cO)||{},ht=ut[bv]||{},ft=(e,t)=>{const n=M(e)||M(e?.[cz])
return n?n===M(t):O(e?.[aT])===t[bh]},pt=he[bi][aW](e=>/^(Split Party|Guests aboard)$/[bf](e[aT])&&e[bQ]||[])[aW](e=>e[aM]||[]).map(e=>e.ref)[ad](Boolean),mt=e=>[...lt,...pt][aE](t=>ft(t,e)),gt=he[bi][bq](e=>"Party"===e[aT])?.[bQ]?.[bq](e=>b9===e[b7])?.[aM]?.[0]?.ref,wt=gt&&!/^straw hat/i[bf](gt[aT])?await st(M(gt)||M(gt[cz])||gt[aT]):null,yt=wt?.treasury_closed&&!he[aI][aE](e=>e[dk]&&e[cz]&&M(e[cz])===M(wt.boss)),vt=e=>wt&&!yt&&e?.[ak]&&ft(gt,e[ak]),bt=ut[cP]=[...s([...ut[cP]||[],...Q||[]])][ar](-12)
bt[ab]||delete ut[cP]
const _t=(e,t,n)=>ht[e]||[t?.vital_status,t?.[af]][ac](bv)?dl:/^(captured|neutralized)$/[bf](t?.[af])&&t[af]!==i.base[M(n)]?.[2]?"is "+t[af]:n&&(mt(n)||vt(t))?k:"",kt=(e,t)=>{const n=t&&!rn(e)[aE](e=>M(e)===M(t))&&_t(t[ai],t,t)
return dl!==n&&bt[ac](e[ai])?"":n},$t=[]
for(const e of Pe)$t[al]("Not ruled: "+e+b5+$)
const xt=Me(cA,a_)?.[a_],St=e=>Ae[bq](t=>t[aG](e+bI))?.[ar](e[ab]+2),jt=St(c3),qt=!Oe||!xt||b0===xt,Ct=/^\d+$/[bf](jt)?t(jt):qt?D:0,Nt=H||ve||be||"",Ot=e=>{const t=P(e)
return"arlong-park"===t?"conomi-archipelago":t},Mt=e=>Ot(o[Be(e[ai])]?.[2]||e[av]?.[bh]||e[av]?.[bP]||e[av]?.[aT]||(a8==typeof e[av]?e[av]:"")),It=[Nt,ve][ad](Boolean).map(Ot),At=e=>It[aE](t=>xe(t,e)),Tt=JSON[aC](ut),Et=ut.states||{},Dt=ut.review||{},Ft=ut[c8]||{},Wt=s([...he[aI].map(e=>e[cz]),...lt].map(M)[ad](Boolean)),zt=e=>Wt.has(M(e))||ct[aE](t=>O(t)===(e[bP]||e[bh])),Pt=ut[cQ]||{},Rt=e=>e?.[cr]?.[aE](e=>e[az]&&"intact"!==e[az]),Bt=e=>{Gt.add(e),Ht()},Lt=e=>{Gt.has(e)||($t[al]("Missing World Event: "+e),Bt(e))},Jt=e=>Gt.has(e[ai])||At(Mt(e)),Gt=s(ut.local||[]),Zt=ut.passengers||{},Vt=s(),Ht=()=>{Vt.clear()
for(const e of Object[cB](Dt))Vt.add(e)
for(let e=-1;e!==Vt[b6];){e=Vt[b6]
for(const[e,t]of Object[aM](i.needs))t[aE](e=>Gt.has(o[e][0])||Vt.has(o[e][0]))&&Vt.add(o[e][0])}}
Ht()
const Ut=new Map,Kt=new Map,Qt=[],Yt=s(),Xt=s(),en=new Map
let tn=!1
const nn=e=>Le[aE](t=>t[aT]===e&&ah===t.to)?2:Xe.has(e)?1:0,an=()=>C[aE](([e])=>2===nn(e)&&Xe.has(e)),sn=e=>M(e)&&ag===e[bb],rn=e=>[...new Map([e.subject,...e.requires_people||[]][ad](sn).map(e=>[M(e),e]))[by]()],on=async(e,t,n,a,s,r,c=0)=>{const d=e[ai],u=Be(d),h=(e=>(i.needs[Be(e)]||[]).map(e=>o[e][0]))(d),f=n&&!t&&!r&&!Dt[d]
if(!f&&h[aE](e=>Gt.has(e)||Vt.has(e)))return!1
if(c&&e[aH]>D)return $t[al]("Leave the later event open until "+d+" happens. If both happened in play, send both names in happened."),!1
if(!f&&h[aE](e=>Yt.has(e)))return Yt.add(d),!1
if((n&&t||c)&&h[ab]){if(!ue(a+h[ad](e=>!Ye.has(e))[ab]))return Yt.add(d),!1
for(const[e,t]of(await tt(h))[aM]()){if(!t)return Lt(h[e]),!1
if(!Ue.has(t[ai])&&[aX,aY][ac](t[az])&&!await on(t,null,!1,a,!1,null,c+1))return Yt.has(t[ai])&&Yt.add(d),!1}}if(c>1&&e[aH]<Ct&&!Rt(e)&&!h[aE](e=>Ft[e]))return!0
const p=/ - (Departure|Straw Hats depart) /[bf](d)
let g
if(p){const a=_e[bq](e=>"Split Party"===e[aT])?.[bQ][aW](e=>e[aM]||[])[ad](e=>!e[bQ]?.[aE](e=>"Whereabouts & Task"===e[b7]&&/^with the party/i[bf](e[a_])))
if(g=rn(e)[ad](e=>x[bf](e?.[bh])).map(e=>{const t=t=>ft(t,e)
return[M(e),lt[aE](t),!!a?.[aE](e=>t(e.ref))]}),t&&(n||s||e[aH]>=Ct)&&(g[aE](e=>e[2])||g[aE](e=>e[1])&&!g.every(e=>e[1])))return $t[al](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Bt(d),!!s}const w=ut[bE]?.[ac](d)?h[ad](e=>!Ye.has(e)):[]
if(!ue(a+w[ab]))return s||Yt.add(d),!1
await tt(w)
const y=await(async(e,t)=>{t<40&&an()&&(t=52)
const n=o[Be(e[ai])],a=new Map,s=new Map,r=i.outcomes[e[ai]]||{}
for(const t of[...rn(e),...(e.cast||[])[ad](e=>r[e[bh]]),...De(e)[aW](e=>bZ===e[ao]?[]:[e[ag],e[cR]])])sn(t)&&a.set(M(t),t)
for(const t of[n?.[2],...De(e).map(e=>O(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:av})}av===e[av]?.[bb]&&s.set(M(e[av]),e[av])
const l=[...a[cB](),...s[cB]()]
if(!ue(t+l[ad](e=>!Ut.has(e))[ab])||le())return null
for(const[e,t]of[[cS,a],[c4,s]]){const n=[...t[by]()][ad](e=>!Ut.has(M(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>Ut.set(M(n[t]),e))}return l.map(e=>[Ut.get(e),s.has(e),e,(a.get(e)||s.get(e))[bh]])})(e,a)
if(!y)return s||Yt.add(d),!1
const v=h[ad](e=>Ft[e]||aq===(Ue.get(e)||Ye.get(e)?.[az])).map(e=>e+cC+(Ft[e]||"did not happen"))
p&&(n&&t||Dt[d])&&(e[aH]>D||At(Mt(e)))&&v[al]((e[aH]>D?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const b=[],_=[],$={people:[],places:[],names:{}},S=De(e),j=he[bM]?.[aT],q={people:[],places:[],names:{}},C=o[u]?.[2],N=j&&C&&!xe($e(j),$e(C))
for(const[a,c,h,f]of y){const p=i.base[h],m=rn(e)[aE](e=>M(e)===h)
if(!a||!p){!a&&m||v[al](f+" needs a live record check")
continue}const g=c?cJ:cv,w=a[g]||"",y=l(w),O=Et[h],A=[],T=y!==(O?O[0]:p[0]),F=!c&&_t(a[ai],a,a),W=!c&&kt(e,a),z=T&&!c&&!s&&(ut.noted?.[h]?.[0]!==y||ut.noted[h][1]===u)&&!x[bf](a[bP]);(z||W&&S[aE](e=>aJ===e[ao]&&M(e[ag])===h))&&($[aI][al](h),$.names[h]=a[ai],z&&((ut.noted||={})[h]=[y,u]))
const P=s||c||m&&F!==k&&(F||N&&zt(a))
!c&&N&&zt(a)&&(n||e[aH]>=D||!ct[ac](a[ai]))&&A[al]("Here in "+j+", away from "+I(C)),T&&A[al](w||g+" cleared"),s&&ut.at[h]?.[1]>u&&A[al]("Later confirmed stop at "+ut.at[h][0]),(a[af]||bk)!==(O?.[2]||p[2])&&A[al](a[af]||bk),P&&A[ab]&&!s&&(c?q.places[al](f):(q[aI][al](h),q.names[h]=a[ai])),l(a.notes)!==p[1]&&A[al](a.notes||"Notes cleared"),(a[ak]?.[bh]||"")!==(O?.[3]??p[3])&&A[al](a[ak]?.[bh]||"faction changed")
const R=c?[...a[cy]||[],...a[bO]||[],a.placeMemoryState]:(a[bW]||[])[aW](e=>[e[cT],...e[cU]||[],...e.told||[]])
for(const e of R.reverse())!e||p[ac](l(e))||ut.printed?.[ac](l(e))||A[al](e)
P&&A[ab]&&v[al](a[ai]+" — "+A[a0](" / "))
const B=S[bq](e=>M(e[ag])===h&&aJ===e[ao]&&/^with /[bf](e.to))
if(B&&n&&t&&j&&C&&!N&&!A[ab]&&zt(a)&&!ct[ac](a[ai])&&_[al]([h,[B.to,u]]),!t&&!r||T||W||!c&&(zt(a)||ht[a[ai]])||O&&O[1]>=u||(t||D)<=ut.joinDay?.[h]||s&&(O||A[ab]))continue
const L=S[ad](e=>M(e[ag])===h),J=L[bq](e=>[bv,c9,bz][ac](e[ao])),G=L[bq](e=>aJ===e[ao])?.to,Z=L[bq](e=>aB===e[ao])
let V=i.outcomes[d]?.[f]
J&&(V=J[ao]+(J.whereabouts?". "+J.whereabouts:b5)),V||!c||!e[bl]||h!==M(e[av])&&f!==o[u]?.[2]||(V=e[bl]),!V&&G&&(V="crew"===G?"Travels with the Straw Hats.":"gone"===G?"Out of reach.":/^with |^At sea:/[bf](G)?"Travels "+G[aD](/^At sea: /,"at sea in ")+b5:"At "+G+b5),!V&&Z&&(V="Now with the "+I(Z[ap][bh])+b5),r&&(V=r[bq](e=>e[aT]===a[ai])?.[a_]),V&&b[al]({f:a,id:h,field:g,i:u,alternate:!!r,text:E((ck+(t||D)+(J&&!r?bI:". ")+V)[b_](/\s+/)[ar](0,50)[a0](b$),480)})}if(s&&v[ab])return $t[al](d+". Check the live records before changing any old description. "+E(v[a0](" / "),340)),!0
const A=Jt(e),T=rn(e),F=[],W=T.map(t=>{const n=Ut.get(M(t)),a=n?.[ai]||t[bh],s=n&&e[aH]>=Ct?_t(a,n,t):""
return!s||A&&s==k||F[al](a+b$+s),a+cl+(n?s||"free":"broken link")+"): "+E(n?.[cv],140)}),z=A&&T[aE](mt),P=F[a0](bo)
if(!s&&(v[ab]||P||Dt[d])){if(q[aI][ab]||q.places[ab]?Pt[d]=q:delete Pt[d],f)return!0
const t=[...h,...(e[cr]||[]).map(e=>e.condition+cl+e[az]+cd)],a=l(JSON[aC]([d,v,t,e.description,S,P,...g||[]]))
if(!n||Dt[d]!==a||!te?.[ac](a)){if(n||Dt[d]!==a||(tn||Pe.has(d))&&!Qt[aE](e=>e[bV]===d)){if(Qt[ab]>=3)return n&&Yt.add(d),!1
delete Dt[d],Qt[al]({event:d,reviewed:a,proposed:E(e.description,320),people:W[ar](0,6),...P&&{cannot_be_there:P},requires:t[ar](0,6).map(e=>E(e,220)),changed:v[ar](0,6).map(e=>E(e,380))}),Dt[d]=a,Ht(),A&&en.set(d,z)}return!1}}if(c&&(Rt(e)||e[aH]>=Ct&&Jt(e)))return Bt(d),!1
if(nt+b[ad](e=>!Kt.has(e.id))[ab]>20)return Yt.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Fe(e)[ab]>0&&!e[b1])(e)&&!Ee.has(e[ai])&&(m(br,[...Ee,e[ai]])[ab]>2||(Ee.add(e[ai]),0))))(e))return Yt.add(d),!1
if((n&&Gt[aZ](d)||Dt[d])&&(delete Dt[d],Ht()),f&&$[aI][ab]&&(Pt[d]=$),t&&!s){$[aI][ab]?Pt[d]=$:delete Pt[d]
for(const[e,t]of Object[aM](Pt))Be(e)<u&&(t[aI]=t[aI][ad](e=>!S[aE](t=>M(t[ag])===e&&[aJ,aB][ac](t[ao]))||(delete t.names[e],!1)),t[aI][ab]||t.places[ab]||delete Pt[e])}if(!v[ab])for(const[e,t]of _)Zt[e]=t
Xt.add(d)
for(const e of b)(!Kt.has(e.id)||Kt.get(e.id).i<u)&&(Kt.has(e.id)||nt++,Kt.set(e.id,e))
return!0}
if(Le[ab]){const t=await tt(Le.map(e=>e[aT]))
for(let n=0;n<Le[ab];n++){const a=t[n],s=Le[n]
a?(et.add(a[ai]),Be(a[ai])<0&&a.world_changes?.[aE](e=>aB===e[ao])?$t[al]("Use World Update with recruit for "+a[ai]+b5):ah!==a[az]&&aq!==a[az]||a[az]===s.to?Ue.has(a[ai])||(a[az]===s.to||await on(a,ah===s.to?D:null,!0,57,!1,s.updates)?(Ue.set(a[ai],s.to),Ye.set(a[ai],a),Ye.set(s[aT],a),a[az]!==s.to&&(ah===s.to&&e(a[bl]||"").trim()&&Ke[al](a),s[b2]&&(Ft[a[ai]]=s[b2]),await a[aF](ah===s.to?{status:ah,last_fired_day:D}:{status:aq,...s[b2]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+D+". "+s[b2]}:{}}),ah===s.to?(Qe.set(a[ai],D),Xe.add(a[ai])):He.add(a[ai]),nt++,Ge[al](a[ai]+bI+s.to))):Yt.has(a[ai])&&We[al](s)):Ve[al](a[ai]+" is already "+a[az])):Ze[al](s[aT])}}if(Pe[b6])for(const e of await tt([...Pe][ar](0,3)))e&&await on(e,null,!1,50)
const ln=[],cn=V?r[V]:null
let dn=null
if(dt&&cn){const e=cn[bj](e=>e[1]>=D),t=e<0?cn[ab]:e
dn=B(cn,Nt,n(0,t-(U?1:0)))
const a=ve?B(cn,ve,n(0,t)):null
U||null==se||!H||!dn||a&&a[c3]===dn[c3]||(U=!0,dn=B(cn,Nt,n(0,t-1)))}const un=Be,hn=St("scan")
let fn=hn?n(0,un(hn)):0
"end"===hn&&(fn=o[ab])
for(const e of ut.wait||[])!Vt.has(e)&&!Gt.has(e)&&Be(e)>=0&&(!ut[bE]?.[ac](e)||o[Be(e)][1]<=D&&!Ae[ac](cm+e))&&(fn=a(fn,Be(e)))
const pn=Ae[ad](e=>e[aG](cm)).map(e=>e[ar](6))[ad](e=>un(e)>=0),mn=[]
for(let e=fn;e<o[ab]&&o[e][1]<=D&&mn[ab]<(an()||ut.thin?7:16);e++)mn[al](o[e])
const gn=fn+mn[ab],wn=o[bj](e=>e[1]>D),yn=St("ahead"),vn=yn?un(yn):-1,bn=wn<0?-1:n(wn,vn>=0&&o[vn][1]>D?vn:wn)
let _n=bn<0?[]:o[ar](bn,bn+8)
const kn=pn.map(e=>o[un(e)]),$n=dn?cn[ar](dn[c3],dn.last+1):[],xn=s($n.map(e=>e[0]))
for(const e of He)delete Dt[e],Gt[aZ](e)
Ht()
const Sn=[...new Map([...kn,...mn,..._n,...$n].map(e=>[e[0],e]))[by]()],jn=Sn.map(e=>e[0]),qn=jn[ab]?await tt(jn):[],Cn=new Map(jn.map((e,t)=>[e,qn[t]])),Nn=e=>{const t=Cn.get(e),n=t&&it(t)
return aX===n||aY===n}
for(let e=1;e<(ut.thin?1:3)&&bn>=0&&!(_n[ad](e=>Nn(e[0]))[ab]>=5);e++){const e=o[ar](bn+_n[ab],bn+_n[ab]+8)
if(!e[ab])break
const t=await tt(e.map(e=>e[0]))
e[bu]((e,n)=>Cn.set(e[0],t[n])),_n=_n[aK](e)
for(const t of e)Sn[ac](t)||Sn[al](t)}Sn.sort((e,t)=>un(e[0])-un(t[0]))
const On=Sn.map(e=>Cn.get(e[0])),Mn=e=>Nn(Sn[e]?.[0]),In=[cg,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ac](O(ve))?ve:Nt,An=cg===O(In),Tn=C[ad](([e,t])=>t<=D||Ye.has(e)).map(e=>e[0])
await tt([...Ee,...Tn])
const En=[],Dn=dt&&!K&&!An&&Sn[aE](([e],t)=>Mn(t)&&xn.has(e)&&/ - Arrival (at|in) /[bf](e))
for(let e=0;e<Sn[ab];e++){const t=On[e],[n,a]=Sn[e]
if(!t&&a<=D&&Lt(n),Mn(e)&&!Yt.has(n)&&!Vt.has(n))if(a<=D&&Rt(t))await on(t,null,!1,25)&&Bt(n)
else if(a<Ct&&!xn.has(n)&&!Gt.has(n))await ot(t,a)
else if(dt&&!K&&!An&&xn.has(n)&&/ - Arrival (at|in) /[bf](n)){if(!await on(t,D,!1,25))continue
await rt(t,D),Ge[al](t[ai]+": resolved (the crew reached it)")}else(a<=D||(U||K)&&xn.has(n))&&await on(t,null,!1,25)&&a<=D&&Jt(t)&&Bt(n)}const Fn=e=>Vt.has(e)||Yt.has(e),Wn=[]
if(dt&&(U||K)&&dn)for(let e=0;e<Sn[ab];e++)Mn(e)&&!Fn(Sn[e][0])&&xn.has(Sn[e][0])&&Wn[al]({name:Sn[e][0],day:Sn[e][1],causes:R(On[e])})
const zn=s(Wn.map(e=>e[aT])),Pn=Nt?Ot(Nt):"",Rn=e=>{const t=Ot(e)
return xe(Pn,t)},Bn=!!H&&!U&&!K,Ln=[],Jn=[]
for(let t=0;t<Sn[ab];t++){const[n,a]=Sn[t],s=Rt(On[t])
if(!Mn(t)||Fn(n)||a>D||a<Ct&&!s&&!Gt.has(n)||zn.has(n))continue
const i=On[t]&&On[t].danger
if(i&&i.id&&cM===i[cV]&&cW===(i.starts||cW)&&Bn&&e(i.where||"")[b_]("+")[aE](Rn)&&!s){Ln[al]({name:n,day:a})
continue}if(dt&&!U&&xn.has(n))continue
const r=On[t],o=Mt(r)
if(Gt.has(n)||s||At(o))Jn[al]({name:n,day:a,causes:R(r)})
else{if(!await ot(r,a))continue
a>Ct&&e(r[bl]||"").trim()&&Ke[al](r),Ge[al](r[ai]+": resolved (off-screen)")}}const Gn=Sn[ad]((e,t)=>e[1]<=D&&Mn(t)&&!Vt.has(e[0])&&(pn[ac](e[0])||mn[ac](e))).map(e=>e[0])[ar](0,9),Zn=mn[bq](e=>{const t=Sn[a1](e)
return t>=0&&Mn(t)&&!Vt.has(e[0])&&e[1]<=D&&!Gn[ac](e[0])}),Vn=Zn?un(Zn[0]):gn,Hn=Vn>=o[ab]?"end":o[Vn][0],Un=Vn<o[ab]&&o[Vn][1]<=D&&!Zn&&Gn[ab]<9
let Kn="",Qn=!1
for(let e=0;e<Sn[ab];e++)if(Sn[e][1]>D&&Mn(e)){Kn=Sn[e][0]
break}!Kn&&bn>=0&&bn+_n[ab]<o[ab]&&(Kn=o[bn+_n[ab]][0],Qn=!0)
const Yn=await tt(S.map(e=>e[0]))
for(let e=0;e<S[ab];e++){const[t,n]=S[e],a=Yn[e]
if(!a||K)continue
const s=it(a),i=aL==typeof a[a2]?a[a2]:n
if(!(aX!==s&&aY!==s||i>D))if(i<Ct&&!Rt(a)&&nt<16){if(!await on(a,i,!1,20))continue
await rt(a,i)}else(i>=Ct||Rt(a))&&await on(a,null,!1,10)&&Jn[al]({name:t,day:i,causes:R(a)})}if(!Le[ab]&&!nt&&ue(30)&&ut.at){const e=Object[aM](Zt)[bq](([e])=>!Wt.has(e)),t=e||Object[aM](ut.at)[bq](([e,[,t]])=>!Et[e]&&o[t]&&!ut.inspected?.[ac](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await tt([i]))[0],l=ah===r?.[az]&&r[aS]&&De(r)[aE](e=>aJ===e[ao]&&M(e[ag])===n&&e.to===a)
l||$t[al]("Confirm "+i+" against the live records. No current status was inferred."),l&&!await on(r,r[aS],!1,23,!0)||((ut.inspected||=[])[al](s),e&&(Kt.has(n)&&(ut.at[n]=[a,s]),delete Zt[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of Kt[by]()){await e[aF]({[n]:s})
const r=Et[t]||[]
r[0]=i?cP:l(s),r[1]=a,Et[t]=r}const Xn=Date.now()-oe>2200,ea=Me(bF),ta=new Map(Ie(ea)[ad](Boolean).map(e=>[e[b_](cx)[0],e])),na=[...ta[by]()][a0]("\n"),aa={buggy:"Buggy Pirates",krieg:"Krieg Pirates",arlong:"Arlong Pirates",wapol:"Wapol's Regime","neo-marines":"Neo Marines"},sa=e=>{const n=e[b_](cx),[a,s,i,r,o,l]=n,c=n[ab]>=8
return{id:a,scale:s,where:i,until:r,chance:t(o)||0,seen:l||"",faction:c?n[6]:aa[a]||"",meet:n[ar](c?7:6)[a0](cx)}},ia=e=>[e.id,e[cV],e.where,e[cX],e.chance,e.seen,e[ap]||"",e.meet][a0](cx),ra=new Map,oa=async e=>(ra.has(e)||ra.set(e,await st(e)),ra.get(e)),la=["destroyed",bS,"remnant"],ca=[],da=async(e,t,n)=>{if(!e||la[ac](e[az]))return
const a={}
n&&cD===e[az]&&(a[az]=aY)
for(const n of[cY,db])N[a1](t)>N[a1](e[n]||dm)&&(a[n]=t)
Object[cB](a)[ab]&&(await e[aF](a),nt++,ca[al](e[ai]+(a[az]?" is now active":"")+(a[cY]||a[db]?(a[az]?", threat ":" threat rises to ")+t:"")))},ua=s()
for(const e of Ye[by]())if(e&&Array[bU](e.ends_danger)&&ah===it(e))for(const t of e.ends_danger)ua.add(t),ta[aZ](t)
for(const n of s(Ye[by]())){const s=n&&n.danger
if(!s||Fn(n[ai])||!s.id||!s[cV]||ua.has(s.id)||Xn&&!Xe.has(n[ai]))continue
if(s[dp]&&e(s[dp])!==n[ai]){const[t]=await tt([e(s[dp])])
if(t&&ah===it(t)){ta[aZ](e(s.id))
continue}}const i=n[ai],r=e(s.id),l=s[cV],c=e(s.where||""),d=t(s.days)||0,u=t(s.chance)||0,h=s[ap]||null,f=s.threat||dm,p=s.starts||cW,m=e(s.meet||"")[aD](/\|/g,"/"),g=it(n)
if(![aX,aY,ah][ac](g)){ta[aZ](r)
continue}const w=Rt(n),y=o[bq](e=>e[0]===i),v=S[bq](e=>e[0]===i),b=y?y[1]:v?aL==typeof n[a2]?n[a2]:v[1]:D,_=ah===g
if(!_&&!Xt.has(i)&&!w)continue
const k=!h||!Xe.has(n[ai])&&ta.has(r)&&null==se?null:await oa(h)
if(k&&_&&(Xe.has(n[ai])||cD===k[az])&&await da(k,f,!0),k&&la[ac](k[az])){ta[aZ](r)
continue}if(!(_||cW===p&&b<=D&&!w)){ta[aZ](r)
continue}const $=ta.has(r)?sa(ta.get(r)):null,x=Bn&&c[b_]("+")[aE](Rn),j=Qe.has(n[ai])?Qe.get(n[ai]):aL==typeof n[aS]?n[aS]:b,q=_?x&&Xe.has(n[ai])?j:a(j,b):b
if(_&&!Xe.has(n[ai])&&!$&&d&&a(j,b)+d<D){ta[aZ](r)
continue}const C=d?_&&$&&!Xe.has(n[ai])&&ap!==$[cX]?t($[cX]):q+d:ap
aL==typeof C&&C<D?ta[aZ](r):ta.set(r,ia({id:r,scale:l,where:c,until:C,chance:u,seen:$?$.seen:"",faction:h||"",meet:m}))}for(const[e,n]of[...ta]){const a=sa(n)
if(ap!==a[cX]&&t(a[cX])<D)ta[aZ](e)
else if(null!=se){const t=a[ap]?await oa(a[ap]):null
t&&la[ac](t[az])&&ta[aZ](e)}}const ha=Ne[ac](bR)?"new_world":Ne[ac](a3)||Ne[ac](a9)?a3:Ne[ac]("blue")?"four_blues":"",fa=[],pa=[],ma=[],ga=s()
for(const[e,t]of[...ta]){const n=sa(t),a=n.meet+(ap===n[cX]?"":" (until Day "+n[cX]+cd),s=cM===n[cV]&&n.where[b_]("+")[aE](Rn)
s&&Bn?n.seen||(fa[al](a),ga.add(e),ta.set(e,ia({...n,seen:"1"}))):!n.seen||Bn&&s||ta.set(e,ia({...n,seen:""})),"sea"===n[cV]&&ha&&n.where===ha&&!Bn?pa[al](a):"world"===n[cV]&&ma[al](a)}for(const t of Ln[ar]()){const n=Ye.get(t[aT]),a=n&&n.danger?[t[aT],e(n.danger.id)]:null
a&&ta.has(a[1])?t.tell=ga.has(a[1]):(Ln.splice(Ln[a1](t),1),Jn[al]({name:t[aT],day:t.day,causes:n?R(n):[]}))}const wa=[...ta[by]()][ar](-16).map(e=>({text:E(e,160),state:cj})),ya=wa.map(e=>e[a_])[a0]("\n")!==na,va=Ne[ac](a9)||Ne[ac](a3)||Ne[ac](bR),ba=j[ad](([,e,t,n])=>D>=e&&D<=t&&(a9!==n||va)).map(([e,t,n])=>e+" (days "+t+" to "+n+cd),_a=[],ka=[],$a=[]
de=1+(Ee[b6]>=3&&!Le[ab]&&!Dn?14:0)
const xa=ue(2)?await h(game,"Forms")||{}:null,Sa=s(xa&&xa.done||[]),ja=s(xa&&xa.wait||[]),qa=xa?[...Sa][a0](cx)+"/"+[...ja][a0](cx):"",Ca=xa?i.forms[ad](([e,t])=>!Sa.has(e)&&(Ye.has(e)||ja.has(e)||D>=t)):[]
let Na=0
for(;Na<Ca[ab]&&ue(1+Ca[ar](0,Na+1)[ad](e=>!Ye.has(e[0]))[ab]);)Na++
Ca[ar](Na)[bu](e=>ja.add(e[0]))
const Oa=await tt(Ca[ar](0,Na).map(e=>e[0])),Ma=[]
Ca[ar](0,Na)[bu](([e,t,n,a],s)=>{const i=Oa[s]
if(!i||Fn(e))return
const r=it(i)
if(aq===r)return Sa.add(e),void ja[aZ](e)
ah===r||a&&D>=t&&Xt.has(e)?Ma[al]([e,n]):(Wn[aE](t=>t[aT]===e)||Jn[aE](t=>t[aT]===e))&&$a[al](e+" opens "+n[a0](bT))})
const Ia=Ma[aW](e=>e[1])
if(Ia[ab]&&!ue(1+Ia[ab]))ka[al](...Ia),Ma[bu](e=>ja.add(e[0]))
else if(Ia[ab]){const e=await game.files("Form").getMany(Ia)
let t=0
for(const[n,a]of Ma){let s=!0
for(let n=0;n<a[ab];n++){const n=e[t++]
n&&!n.awakened&&(n.source&&n[ag]&&!ue(2)?(ka[al](n[ai]),s=!1):n.source&&n[ag]&&!(await at(n[ag])||{sources:[]})[bw]?.[aE](e=>M(e)===M(n.source))?s=!1:nt+1>=28||le()?(ka[al](n[ai]),s=!1):(await n[aF]({awakened:!0}),nt++,_a[al]({form:n.form_name||n[ai],kind:n.kind||""})))}s?(Sa.add(n),ja[aZ](n)):ja.add(n)}}de--,xa&&qa!==[...Sa][a0](cx)+"/"+[...ja][a0](cx)&&nt<28&&ue(1)&&(await f(game,"Forms",{done:[...Sa],wait:[...ja]}),nt++)
const Aa=e=>De(e)[ad](e=>aJ===e[ao]&&e[ag]&&e.to),Ta=[...Xe][ad](e=>ah===(Ue.get(e)||ah)&&Aa(Ye.get(e))[ab]),Ea=Ta[ab]>0||[...He][aE](e=>Aa(Ye.get(e))[ab])||Ae[aE](e=>/^(go|off): /[bf](e)),Da=Me(cw),Fa=s((Da&&Da.items||[]).map(e=>e[a_])),Wa=[],za=[],Pa=[],Ra=C.map(([e])=>Ye.get(e)),Ba=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[aj]===t[au]||e[bh]===t[bP]),La=(e,t)=>({slug:e[bP],referenceId:e[au],fileTypeSlug:t}),Ja={},Ga=async e=>{if(!ue(3))return Ja
const t=await at(e)||(q[e]?await at(q[e]):null),n=t?null:await st(e),a=t||n,s=t?a$:"resource_stash"
return a?ue(1+(a[s]||[])[ab])?{file:await game.files(t?cS:"Faction").get(a.$id,{include:[s]}),field:s}:Ja:null}
for(const e of C.map((e,t)=>t).sort((e,t)=>nn(C[t][0])-nn(C[e][0]))){const[t,n,a,s]=C[e],i=Ra[e]
if(!i||Fn(t))continue
const r=it(i)
if((!i[cr]?.[ab]&&Xt.has(t)||ah===r)&&aq!==r&&(dt&&ah===r||(s||!dt)&&D>=n))for(const[e,n,s]of a){const a=E(e+bI+n+cC+(s||"gone"),150)
if(Fa.has(a))continue
if(nt+2>28||Wa[ab]>=(Ea?2:3)||!ue(2)||le()){za[al](a)
continue}const r=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=r&&await Ga(n),l=r&&s&&o&&o!==Ja?await Ga(s):null
if(o===Ja||l===Ja){za[al](a)
continue}if([o,l][aE](e=>a$===e?.field&&kt(i,e[cz]))){Pa[al](a),Fa.add(a)
continue}const c=o?(o[cz][o.field]||[]).map(e=>({...e})):[],d=r?c[bq](e=>Ba(e[bK],r)&&(e[bC]||0)>0):null
if(Pa[al](a),Fa.add(a),!d)continue
d[bC]-=1
const u={}
if(a$===o.field&&!c[aE](e=>Ba(e[bK],r)&&(e[bC]||0)>0)){const e={...o[cz][aN]||{}}
let t=!1
for(const n of[b3,bN,"worn"])e[n]&&Ba(e[n],r)&&(e[n]=null,t=!0)
const n=e[aP]||[]
n[aE](e=>Ba(e,r))&&(e[aP]=n[ad](e=>!Ba(e,r)),t=!0),t&&(u[aN]=e)}if(await o[cz][aF]({[o.field]:c[ad](e=>(e[bC]||0)>0).map(e=>({...e,item:e[bK]})),...u}),nt++,s&&l){const e=(l[cz][l.field]||[]).map(e=>({...e})),t=e[bq](e=>Ba(e[bK],r))
t?t[bC]=(t[bC]||0)+1:e[al]({item:r,quantity:1}),await l[cz][aF]({[l.field]:e.map(e=>({...e,item:e[bK]}))}),nt++}Wa[al](e+(s?cC+s:" leaves play")+cl+t[aD](/^\[[A-Z0-9]+\] \d+ - /,"")+cd)}}de=0
const Za=[...s([...Te(br),...Xe,...[...He][ad](e=>Fe(Ye.get(e))[ab])])],Va=[],Ha=[]
let Ua=0,Ka=0,Qa=Ea?1:0,Ya=!1
const Xa=Te(bg),es=Za[ab]?await tt(Za):[]
for(let t=0;t<Za[ab];t++){const r=es[t],o=Fe(r)
if(!r||/^(sch|act)/[bf](it(r))||r[b1]||!o[ab])continue
const l=o[bm]((e,t)=>e+(/^(grows|rank)$/[bf](t[ao])?1:3),0),c=o[bm]((e,t)=>e+(t[ag]?1:0)+(t[ap]?1:0)+(dc===t[ao]||cb===t[ao]?1:0)+(cE===t[ao]?3:0)+(t.moves||[])[ab],0)
if(Ua>=4||Ua&&Qa+o[ab]>12||!ue(c)||nt+l+1>28||le()){Ha[al](Za[t])
continue}const d=o[ad](e=>bJ===e[ao]&&e[ag]).map(t=>e(t[ag][bh]||t[ag][aT]||t[ag])+"  ")
if(Ya||d[ab]&&Xa[ab]&&m(bg,[...s([...Xa,...d])])[ab]>2){Ya=!0,Ha[al](Za[t])
continue}Ua++,Qa+=o[ab]
const u=r[ai][aD](/^\[[A-Z0-9]+\] \d+ - /,"")
for(const t of o){const s=t[ag]?await at(t[ag]):null,o=t[ap]?await st(t[ap]):null,l={},c=t[ag]&&!s&&(t[ag][bh]||t[ag])||t[ap]&&!o&&(t[ap][bh]||t[ap])
if(c){Va[al](bp+t[ao]+": no file "+e(c)+cl+u+cd)
continue}if(s&&(ht[s[ai]]||bv===s[af])){Va[al](bp+s[ai]+" is dead ("+t[ao]+bT+u+cd)
continue}const d=bJ===t[ao]?x[bf](t[ag]?.[bh])&&kt(r,s):kt(r,s)||aB===t[ao]&&s&&vt(s)&&k
if(d!==k||bJ!==t[ao])if(d)Va[al](bp+s[ai]+b$+d+cl+t[ao]+bT+u+cd)
else{if(aB===t[ao]&&s&&o){const e=(s[bc]||[])[ad](e=>e),n=La(o,ap)
e[aE](e=>Ba(e,o))||(l[bc]=[...e,n]),t.primary&&(l[ak]=n),bz===s[af]&&bz===i.base[M(s)]?.[2]&&(l[af]=bk)
const a=(o.roster||[])[ad](e=>e),r=e=>Ba(e.member,s)
a[aE](r)||(await o[aF]({roster:[...a,{member:La(s,ag)}]}),nt++),Va[al](s[ai]+" joins "+o[ai])}else if("leaves_faction"===t[ao]&&s&&o){const e=e=>Ba(e,o)
l[bc]=(s[bc]||[])[ad](t=>!e(t)),e(s[ak])&&(l[ak]=null)
const t=(o.roster||[])[ad](e=>e&&!Ba(e.member,s))
t[ab]!==(o.roster||[])[ad](e=>e)[ab]&&(await o[aF]({roster:t}),nt++),Va[al](s[ai]+" leaves "+o[ai])}else if([c9,bz,bv][ac](t[ao])&&s)bv===t[ao]&&(l[af]=bv),Va[al](s[ai]+b$+t[ao])
else{if(cf===t[ao]&&o&&!la[ac](o[az])){await o[aF]({status:t[dd]||bS}),nt++,Va[al](o[ai]+b$+(t[dd]||bS))
continue}if(dc===t[ao]&&s&&t[cR]){const e=await at(t[cR])
if(e){const i=(s[bW]||[])[ar](),o=t=>t&&Ba(t[cR],e),c=i[bj](o),d=c<0?{person:La(e,ag),bond:"",status:aY,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][cU]||[])[ar]()}
d[aT]=e[ai]
for(const e of["trust","affection","respect","fear",cF])aL==typeof t[e]&&(d[e]=n("fear"===e||cF===e?0:-5,a(5,t[e])))
t[dc]&&(d[dc]=t[dc]),t[cT]&&(d[cT]=t[cT]),d[cU]=p(d[cU],ck+(Qe.get(r[ai])||D)+bI+u),c<0?i[al](d):i[c]=d,l[bW]=i,Va[al](s[ai]+" now sees "+e[ai]+" as "+(t[dc]||df))}}else if(cb===t[ao]&&o&&t[dq]&&t.stance){const e=await st(t[dq])
if(e){const n=(e.relations||[])[ar](),a=n[bj](e=>e&&Ba(e[ap],o)),s={...a<0?{}:n[a],faction:La(o,ap),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[al](s):n[a]=s,await e[aF]({relations:n}),nt++,Va[al](e[ai]+dg+t.stance[aD]("_",b$)+" toward "+o[ai])
continue}}else if((cG===t[ao]||"loses_item"===t[ao])&&s&&t[bK]){const n=e=>e&&(e[aj]&&t[bK][aj]?e[aj]===t[bK][aj]:(e[bh]||e)===(t[bK][bh]||t[bK])),a=(s[a$]||[])[ar](),i=a[aE](e=>n(e[bK])),r=e(t[bK][bh]||t[bK])[aD](/-/g,b$)
if(cG===t[ao]){i||(l[a$]=a[aK]([{item:t[bK],quantity:1,key:e(t[bK][bh]||t[bK][aj]||bK)}]))
const o={...s[aN]||{}}
b3!==t[dr]||n(o[b3])||(l[aN]={...o,...l[aN]||{},weapon:t[bK]}),bN!==t[dr]||n(o[bN])||(l[aN]={...o,...l[aN]||{},offhand:t[bK]}),"accessory"!==t[dr]||(o[aP]||[])[aE](n)||(l[aN]={...o,...l[aN]||{},accessories:(o[aP]||[])[aK]([t[bK]])}),Object[cB](l)[ab]&&Va[al](s[ai]+" now has the "+r+(t[dr]&&"carried"!==t[dr]?cl+t[dr]+cd:""))}else if(i){l[a$]=a[ad](e=>!n(e[bK]))
const e={...s[aN]||{}}
let t=!1
n(e[b3])&&(e[b3]=null,t=!0),n(e[bN])&&(e[bN]=null,t=!0),(e[aP]||[])[aE](n)&&(e[aP]=(e[aP]||[])[ad](e=>!n(e)),t=!0),t&&(l[aN]=e),Va[al](s[ai]+" no longer has the "+r)}}else if(cE===t[ao]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[bq](e=>e.kit_name===t.fruit),r=o||await at(t[cR]),c=s&&s[aA]||[],d=e&&r&&!(s&&(s[bw]||[])[aE](e=>/-no-mi/[bf](e&&(e[bh]||e[bP]))))&&(i?cj===i.state&&M(i[ap]||i[ag])===r[au]&&(r[b4]||[])[aE](e=>e.id===i.id):bv===r.vital_status||/: dead\b/[bf](r[cv]||""))
d&&s&&(l[bw]=[...s[bw]||[],e],l[aA]=[...c,...(t.moves||[])[ad](e=>!c[aE](t=>M(t[am])===M(e[am])))]),d&&i&&(await r[aF]({resource_devil_fruits:r[b4][ad](e=>e.id!==i.id)}),await n[aF]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),nt+=2),Va[al]((s?s[ai]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bJ===t[ao]&&s){const n=ct[aE](t=>e(t)[aO]()===e(s[ai])[aO]()),a=s[bd]||1
if(!n&&t[bd]>a){l[bd]=t[bd],Xa[al](s[ai])
const e=t[bd]-a
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bx]]??10)),s[a7]>=s[a6]&&(l[a7]=s[a7]+e*(bA===s[bx]?8:4)),l[ch]=[...s[ch]||[],{kind:bd,label:"Canon: "+u+": level "+a+" -> "+t[bd]}]}if(!n&&t.moves?.[ab]){const n=e=>e&&(e[aj]||e[au]||e[bh]||e[bP]),a=(e,t)=>e&&t&&(e[aj]&&t[aj]&&e[aj]===t[aj]||e[bh]&&t[bh]&&e[bh]===t[bh]),i=(s[aA]||[]).map(e=>({...e})),r=[],o=[...s[bw]||[]],c=await game.files("Technique").getMany(t.moves.map(e=>e&&e[am]||""))
for(const[l,d]of t.moves[aM]()){if(!d||!d[am]||i[aE](e=>a(e[am],d[am])))continue
if(!c[l]){Va[al]("Technique "+e(d[am][bh]||"?")+" is gone: "+s[ai]+" did not learn it ("+u+cd)
continue}const t={technique:d[am],core_power:d[ax]||1,ultimate_slot:d[ay]||0},h=d[bX]?i[bj](e=>a(e[am],d[bX])):-1
if(d[bX]&&h<0)Va[al](s[ai]+bI+e(d[bX][bh]||n(d[bX]))+" is not on the sheet, so "+e(d[am][bh]||n(d[am]))+" was not added ("+u+cd)
else{h>=0?i[h]=t:i[al](t),r[al](e(d[am][bh]||n(d[am]))[aD](/-/g,b$))
for(const t of c[l][bw]||[])/^(armament|observation|conquerors)-haki$/[bf](e(t&&(t[bh]||t[bP])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bh]||n[bP]))===e(t[bh]||t[bP]))&&o[al](t)}}o[ab]>(s[bw]||[])[ab]&&(l[bw]=o),r[ab]&&(l[aA]=i,l[bd]||Xa[al](s[ai]),Va[al](s[ai]+" learns "+r[a0](bT)))}const i=[dh,"grunt",bG,"officer","boss","saga-boss","legend"]
t[aQ]&&i[a1](t[aQ])>i[a1](s[aQ]||dh)&&(l[aQ]=t[aQ]),Object[cB](l)[ab]&&Va[al](s[ai]+" grows"+(l[bd]?" to level "+l[bd]:"")+(l[aQ]?cl+l[aQ]+cd:""))}}if(s&&null!=t[bZ]&&aq!==it(r)&&!kt(r,s)){const e=M(s),n=Be(r[ai])
n>=(ut.ranks?.[e]??-1)&&((ut.ranks||={})[e]=n,t[bZ]&&!J({primaryFaction:l[ak]||s[ak]})?(ut.owed||={})[e]=t[bZ]:(s.rank_held||"")!==t[bZ]&&(l.rank_held=t[bZ],Va[al](s[ai]+(t[bZ]?dg+t[bZ]:" holds no rank now"))))}if(s&&Object[cB](l)[ab]&&(await s[aF](l),nt++,l[af]||ak in l)){const e=Et[M(s)]||[i.base[M(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[M(s)]?.[2]||bk,ak in l&&(e[3]=l[ak]?.[bh]||""),Et[M(s)]=e}}}await r[aF]({world_changes_applied:!0}),nt++,Va[ab]&&Va[al]("("+u+cd)}const ts=[]
for(const e of s(Xa)){if(ts[ab]||Ua||Ka>1||!ue(40)||nt+2>28||le()){ts[al](e)
continue}const t=await at(e)
if(!t)continue
const n={$type:ag,name:t[ai]}
for(const e of[bd,bx,aV,bB,aA,"flaws","hp",a7,"race_mods","stat_mods",du,"innate"])n[e]=t[e]
const{sheet:a}=Y(JSON.parse(JSON[aC](n)),t[bd]||1,t[bx],await X(game,n)),s={}
for(const e of[aV,bB,aA,t.hp>=t.max_hp&&"hp",t[a7]>=t[a6]&&a7])null!=a[e]&&(s[e]=a[e])
Object[cB](s)[ab]&&(await t[aF](s),nt++),Ka++}let ns=null
try{const e=ue(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,D)-1)/365)
e&&t>(e.current_year||1522)&&nt<28&&(await e[aF]({current_year:t}),nt++,ns=t)}catch(e){}let as=-1
for(let e=0;e<Sn[ab];e++)if(Mn(e)&&Sn[e][1]>D){as=e
break}const ss=[]
for(let e=0;e<Sn[ab]&&ss[ab]<5;e++)Mn(e)&&Sn[e][1]>D&&ss[al]({name:Sn[e][0],day:Sn[e][1],days_remaining:Sn[e][1]-D})
const is=Te(di),rs=Te(cH),os=[...s(is[aK](Ta))],ls=[...s(rs[aK]([...He][ad](e=>Aa(Ye.get(e))[ab])))],cs=[...s(Te(cI)[aK](Ke.map(e=>e[ai])))],ds=[],us=13-Gn[ab]-m(br,Ha)[ab]-m(bg,ts)[ab]>0
let hs=0
for(const t of cs){const n=ue(6)&&nt+3<=28
if(us&&m(cI,ds[aK]([t]))[ab]<2&&(!n||hs>=2||le())){ds[al](t)
continue}if(!n){Va[al]("Not remembered at its place: "+t)
continue}const a=Ke[bq](e=>e[ai]===t)||(await tt([t]))[0],s=a&&ah===(Ue.get(t)||a[az])&&e(a[bl]||"").trim()?Mt(a):"",i=a&&a[av]&&av===a[av][bb]?a[av]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&ue(1)?await e(i):null)}catch(e){r=null}const o=r&&F(r,ck+(Qe.get(t)||a[aS]||D)+bI+e(a[bl]).trim(),"world")
try{o&&(await r[aF](o),nt++,hs++,(ut.printed||=[])[al](l(o[bO][o[bO][ab]-1])))}catch(e){}}const fs=[],ps=[]
let ms=!1
for(const e of[...ut[cZ]||[],...Ke.map(e=>[Mt(e),e[bl].trim()])])At(e[0])?ut[cZ]?.[ac](e)&&ps[al](e):fs[ab]<5?fs[al](e[1]):(ps[al](e),ms=!0)
if((ps[ab]||ut[cZ])&&(ut[cZ]=ps),ue(7)&&nt+3<=28){const e=await d(game,!1),t=e?.[ci]?.News
if(t?.[ab]){Object[cB](W)[ab]||await z(game)
const n=e=>{const t=Ot(A(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[bf](t)?"dawn-island":t},a=!ve||["ship","ship-compartment"][ac](he[bM][cz]?.[bb]),s=be||(a?H:ve),i=e.jobs?.[cu],r=be&&he[cK].to?n(be)!==n(he[cK].to):a&&(i?.started||i?.left)
let o=s
const l=t[ad](({t:e,i:t})=>!(r||!(!s||Array[bU](t)&&t[aE](e=>n(e)===n(s))))||!fs[ac](e)&&(fs[ab]>=5?(o="",!0):(fs[al](e),!1)))
l[ab]!==t[ab]&&(await f(game,"News",l[ab]?l:null),nt++),ut.calendarNewsFrom=l[ab]?o:""}}let gs=[],ws=[]
if(os[ab]||ls[ab]){const t=13-Gn[ab]-m(br,Ha)[ab]-m(bg,ts)[ab]-(ds[ab]?1:0)
if((Ua>=2||Wa[ab]>=2||Ka||!ue(4)||le())&&m(di,os)[ab]+m(cH,ls)[ab]<=t)gs=os,ws=ls
else{let t=0
const s=n(0,a(8,96-ce-3)),i=os[ad](e=>Ye.has(e)||t++<s)
gs=os[ad](e=>!i[ac](e))
const r=await tt(i),o=ut.at||={},l=ut.off||=[]
i[bu]((t,n)=>{for(const a of Aa(r[n])){const n=M(a[ag]),s=un(t)
!n||zt(a[ag])||Pt[t]?.[aI][ac](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],ln[al](e(a[ag][bh]||n)+bI+a.to))}})
for(const e of ls)l[ac](e)||l[al](e)}}Object[cB](Et)[ab]&&(ut.states=Et),Object[cB](Ft)[ab]&&(ut[c8]=Ft)
const ys=s(ut[bE]||[])
for(const e of He){for(const[t,n]of Object[aM](i.needs))n[ac](Be(e))&&ys.add(o[t][0])
const t=ut.off||=[]
Ft[e]&&!t[ac](e)&&t[al](e)}for(const e of ys)[ah,aq][ac](Ue.get(e)||Ye.get(e)?.[az])&&ys[aZ](e);(ut[bE]||ys[b6])&&(ut[bE]=[...ys])
const vs=[...Je,...We],bs=!!ut.thin
let _s=ms||Yt[b6]||vs[ab]||gs[ab]||ws[ab]||Xn||En[ab]||Un||Qn||Ha[ab]||ts[ab]||ka[ab]||za[ab],ks=nt||Ge[ab]||!K&&(Vn!=fn||Kn!=yn)||fs[ab]||ln[ab]||gs[ab]<is[ab]||ws[ab]<rs[ab]||le()
const $s=!U&&!K&&(ie||Le[ab]||ut[c$])
delete ut[c$]
let xs=!1
if($s&&_s)ut[c$]=1
else if($s){const e=Object[cB](Dt)[ad](e=>!Qt[aE](t=>t[bV]===e)&&!et.has(e))
for(let t=0;t<e[ab]&&Qt[ab]<3;){const n=e[ar](t,t+(3-Qt[ab]))
if(t+=n[ab],!ue(2+n[ad](e=>!Ye.has(e))[ab])||le()){_s=ut[c$]=1,xs=!0,bs||(ks=1)
break}tn=1
const a=await tt(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[aX,aY][ac](it(s))?(await on(s,null,!1,2),Dt[t]||(ks=1)):(delete Dt[t],Ht(),ks=1)}if(tn=0,Yt[b6]){_s=ut[c$]=1,xs=!0,bs||(ks=1)
break}}}(ut[cQ]||Object[cB](Pt)[ab])&&(ut[cQ]=Pt),(ut.local||Gt[b6])&&(ut.local=[...Gt])
for(const[e,[,t]]of Object[aM](Zt))(ut.at?.[e]?.[1]>=t||Et[e]?.[1]>t)&&delete Zt[e]
Object[cB](Zt)[ab]&&(ut.passengers=Zt),(ut.wait||Gt[b6]||Vt[b6]||ys[b6])&&(ut.wait=[...s([...Vt,...ys,...Gt])],ut.review=Dt),_s||K||(ut.calendarDay=D),xs||_s&&!ks?ut.thin=1:delete ut.thin
const Ss=Jn[ad]((e,t)=>t<8||e[aT][aG]("[MOV]")),js=[...Ss,...Wn[ar](0,12)].map(e=>e[aT]),qs=(e,t,n=e=>e[bV])=>{const a=Qt[ad](t).map(n)
return a[ab]?bT+e+bI+JSON[aC](a):""},Cs=e=>!e[aR]&&en.get(e[bV]),Ns=Qt[ab]?"Run Next Canon Event with reviewed: "+JSON[aC](Qt.map(e=>e.reviewed))+qs("happened",Cs)+qs(c8,e=>!e[aR]&&!Cs(e),e=>({event:e[bV],outcome:_}))+qs(aq,e=>e[aR])+b5:js[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+js.map(e=>JSON[aC](e))[a0](bT)+b5:null,Os=!_s&&ye,Ms=Os&&!Wn[aE](e=>e.day<=D),Is=Qt[ab]||Jn[ab]||Wn[ab],As=ut.asked===me
!Ms||Is&&!As&&ut.sail!==me?Os&&(ut.asked=me,ut.ask=Ns):(ut.sail=me,delete ut.asked,delete ut.ask)
const Ts=Ms&&Is&&ut.sail===me,Es=Os&&(Ts||As||/^ship/[bf](he[bM]?.[cz]?.[bb]))?"Run Sail with progress true.":null
JSON[aC](ut)!==Tt&&await f(game,cO,ut)
const Ds=e=>game.currentState.update({trackers:{[b]:e}})
let Fs=null,Ws=!1
const zs=m(br,Ha)[aK](m(bg,ts),m(cI,ds))[aK](m(di,gs),m(cH,ws)),Ps=e=>({text:E(e,160),state:cj})
if(K){if(Oe&&ya||zs[a0]("\n")!==Ae[ad](e=>w[bf](e))[a0]("\n")){const t=(Oe&&Oe[bQ]||[])[ad](e=>!(a4===e.kind&&bF===e[b7])).map(t=>a4===t.kind&&a5===t[b7]?{...t,items:(t.items||[])[ad](t=>!w[bf](e(t[a_]||"")))[aK](zs.map(Ps))[ar](0,16)}:t)
zs[ab]&&!t[aE](e=>a4===e.kind&&a5===e[b7])&&t[al]({kind:a4,label:a5,hidden:!0,items:zs.map(Ps)}),await Ds({lasts:c7,fields:wa[ab]?t[aK]([{kind:a4,label:bF,hidden:!0,items:wa}]):t})}}else{const e=Me(bD,a_),t=null!=se?"Turn "+se:e?e[a_]:"Not yet run"
let a,s,i,r
if(as>=0){const[e,t,o]=Sn[as]
Fs={name:e,day:t,days_remaining:n(0,t-D),place:o?I(o):null,causes:R(On[as])}
const l=o&&!(xn.has(e)&&!U)
a=e,s=Fs[dj],i=ae||(dt?l?bL+t+". It waits for the crew at "+I(o)+" until that day, then check its causes.":bL+t+". It happens when its causes hold, not by date.":bL+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:On[as]},fields:[{kind:a_,label:c_,text:ck+t}]}]}else a=Un||Qn?"Reading the calendar":"None left in the calendar",s=0,i=ae||(Un||Qn?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:c7,fields:[{kind:a_,label:cA,text:E(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aL},{kind:a_,label:"Timing",text:E(i,160)},{kind:b8,label:"Canon event file",each:[{kind:a_,label:c_,text:"Unknown"}],entries:e},{kind:a_,label:bD,text:E(t,160)},{kind:a4,label:a5,hidden:!0,items:["scan: "+Hn,"ahead: "+Kn,"start: "+Ct][aK](Gn.map(e=>cm+e))[aK](zs)[ar](0,16).map(Ps)},...Fa[b6]?[{kind:a4,label:cw,hidden:!0,items:[...Fa][ar](-16).map(e=>({text:e,state:"done"}))}]:[],...wa[ab]?[{kind:a4,label:bF,hidden:!0,items:wa}]:[]]})
try{await Ds(o(r))}catch(e){await Ds(o(r.map(e=>({...e,ref:{name:e.ref[aT]}}))))}Ws=!0}const Rs=$t.map(e=>c0+e)
fs[ab]&&Rs[al]("Give the news in one brief News Coo delivery. Leave the crew free to respond."),Qt[ab]&&Rs[al](c0+Qt.map(e=>e[bV]+(e[aR]?" cannot happen off-screen: "+e[aR]+". Rule it diverged unless played.":en.has(e[bV])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+$:" happens off-screen unless played: its people are free."+$)+(e[df][0]?b$+E(e[df][0],210)[aD](/[^.…]$/,"$&."):""))[a0](b$)),Ve[ab]&&Rs[al]("Not changed: "+Ve[a0](bo)+". A settled canon event keeps its ruling."),Ze[ab]&&Rs[al]("No World Event file is called: "+Ze[a0](bo)+". Use the exact names from due_now, behind_you or upcoming.")
const Bs=_a[ad](e=>"era"===e.kind).map(e=>e.form),Ls=_a[ad](e=>"era"!==e.kind).map(e=>e.form)
Bs[ab]&&Rs[al]("New lasting looks opened: "+Bs[a0](bT)+". Run Transform with the character and that form the next time they are in a scene."),Ls[ab]&&Rs[al]("Forms now Ready: "+Ls[a0](bT)+b5),ns&&Rs[al]("A new year began: it is now "+ns+". Every age rose by the World Clock."),Va[ab]&&Rs[al]("The world changed: "+Va[a0](bo)+". Tell the player only what their character would hear."),Wa[ab]&&Rs[al]("Canon items changed hands: "+Wa[a0](bo)+b5),Yt[b6]&&Rs[al]("World changes are waiting, so "+Yt[b6]+" canon event(s) wait for the next run."),$a[ab]&&Rs[al]("If it took place in play, name it in happened: "+$a[a0](bo)+b5),Ln[aE](e=>e.tell)?Rs[al]("Happening on this island now: "+Ln[ad](e=>e.tell).map(e=>e[aT])[a0](bo)+". Bring it into the scene and let the crew act. Rule it happened or diverged in the reply that ends that scene."):Ln[ab]&&Rs[al]("Still open on this island: "+Ln.map(e=>e[aT])[a0](bo)+". Rule it in the reply that ends its scene."),ca[ab]&&Rs[al]("Factions changed: "+ca[a0](bo)+b5),fa[ab]&&Rs[al]("Danger on this island: "+fa[a0](bo)+". Put it in a scene during this stay."),pa[ab]&&Rs[al]("Danger in these waters: "+pa[a0](bo)+". Sail rolls for it each leg; in port it is rumor and news."),ma[ab]&&Rs[al]("World danger: "+ma[a0](bo)+". Use it in news and rumor."),ba[ab]&&Rs[al]("Weather now: "+ba[a0](bo)+". Read its World Event and play its rough seas on every voyage while it lasts."),Ts?Rs[al]("The port check is done. Open rulings wait for the next calendar check."):Jn[ab]&&Rs[al](Jn[ab]+" canon event(s) are due without the crew and need a ruling: happened if it took place off-screen, diverged if it cannot happen as things stand. An event with causes happens only if each cause still holds."),Wn[ab]&&!Ts&&Rs[al](Wn[ab]+" event(s) of the stay just left need a ruling: happened if played, diverged if they can no longer happen. One whose canon day has not come may wait."),Rs[al](K?Wn[ab]?"":"Nothing of that stay is left open; the rest of "+(V||"the saga")+" comes due by date.":Fs?"Next: "+Fs[aT]+" (canon day "+Fs.day+bT+Fs[dj]+" days by the calendar).":Qn||Un?"Still reading the calendar.":"No canon event is still to come.")
const Js={reviewed:vs[ab]?te:null,instead:vs[ad](e=>e[b2]).map(e=>({event:e[aT],outcome:e[b2],updates:e.updates})),happened:vs[ad](e=>ah===e.to).map(e=>e[aT]),diverged:vs[ad](e=>aq===e.to&&!e[b2]).map(e=>e[aT])},Gs=Object[aM]({...re,...Js})[ad](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bU](e)&&!e[ab])).map(([e,t])=>e+bI+JSON[aC](t))
return{tell_them:Rs[ad](Boolean)[a0](b$),...Qt[ab]?{review:Qt}:{},next_call:Ts?Es:Qt[ab]?Ns+" If all rulings must wait, stop without calling again.":Ns||Es,run_again:_s&&ks?"Run Next Canon Event again with "+(Gs[ab]?Gs[a0](bT):"no input")+b5:null,next:Fs,upcoming:ss,on_straw_hats_path:dt,due_now:Ss,weather_now:ba,behind_you:Wn[ar](0,12),behind_more:n(0,Wn[ab]-12),marked:Ge,news:fs,due_here:Ln.map(e=>({name:e[aT],day:e.day})),dangers:fa[ab]||pa[ab]||ma[ab]?{here:fa,at_sea:pa,world:ma}:null,factions_changed:ca,forms_opened:_a.map(e=>e.form),items_moved:Wa,world_changes:Va,moved:ln[ar](0,12),tracker_written:Ws}})})
const V=e=>null==e?null:a8==typeof e?e:e[aj]||e[bh]||null,H=(e,t)=>(e?.innate?.[bB]||[])[ad](e=>{return a=t,V((n=e)[bH])===V(a[bH])&&(n[aw]||"")===(a[aw]||"")
var n,a})[bm]((e,t)=>e+(t[bZ]||1),0),U=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cc]||0):0,K=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Q=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aK](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>V(t.flaw)===V(n.flaw)&&((t[aw]||"")===(n[aw]||"")||!(t[aw]&&n[aw])&&new Set(e[ad](e=>V(e.flaw)===V(t.flaw)&&e[aw]).map(e=>e[aw]))[b6]<2))(s,e,n))?0:U(t,Math.max(1,n[bZ]||1),0)}
function Y(e,t,s,i){const r=JSON.parse(JSON[aC](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[a8==typeof t?t:t[aj]]||n[a8==typeof t?t:t[bh]]||null},c=e=>l(i[bH],e),d=e=>l(i[am],e),u=r[bd]||1,h=r[bx]||"normal",f=n(1,a(30,t)),p=s||h,m={name:r[aT],old_level:u,new_level:f,old_type:h,new_type:p,refused:[]}
r[bd]=f,r[bx]=p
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
s>e[ax]&&(e[ax]=s)}return{sheet:r,report:m}}const _=25+3*(f-1),k=f+7,$=(r.flaws||[])[bm]((e,t)=>{return e+Q(r,(n=t.flaw,l(i.flaw,n)||(r[du]||[])[bq](e=>V(e.flaw)===V(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=f,(bA===(t=p)?25+7*(e-1):[bG,cp,cq][ac](t)?10+3*(e-1):20+6*(e-1))+a(f+7,$)+j
var e,t},C=()=>(r[bB]||[])[bm]((e,t)=>e+U(c(t[bH])||{},t[bZ],H(r,t)),0),N=(e,t=r[bB])=>(t||[])[bm]((t,a)=>t+((c(a[bH])||{}).stat_adjustments||[])[ad](t=>t.stat===e)[bm]((e,t)=>e+t.initial+n(0,a[bZ]-1)*t.per_rank,0),0),O=()=>r[aA]||[],M=["strength","agility","mind","spirit","guts"],I={...r[aV]||{}},A=M[bm]((e,t)=>e+(I[t]||0),0)
if(A>_)m[c1][al]("attributes over budget ("+A+"/"+_+"): unchanged")
else if(A>0){const e={}
for(const t of M)e[t]=(I[t]||0)/A
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-M[bm]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ad](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||M[a1](t)-M[a1](n)),I[n[0]]++,t--}r[aV]=I}for(let e=!0;e;){e=!1
const t=(r[bB]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[bZ]-e.k[bZ]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bH])
t&&!["boost-only","weaken-only"][ac](t.availability)&&(n[bZ]+H(r,n)+1>K(t,f)||(t[cc]||0)<=0||q()-C()<t[cc]||(n[bZ]++,e=!0))}}const T=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bA===t?l+2+(e-1):[bG,"swarm",cq][ac](t)?6+2*s+3*i+3*r+4*o:cp===t?3+s+2*n(0,e-5):l})(f,p)+N("technique_points")-O()[bm]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[ay]>0?n(0,a-(5*t[ay]+3)):a)},0),E=()=>O()[ad](e=>!(e[ay]>0||null==w(e)||v(e))),D=(e,t)=>e[ax]+1<=b(e)&&w(e)+1<=t
for(;;){const e=E()[ad](e=>w(e)<f&&D(e,f))
if(!e[ab]||T()<1)break
e.sort((e,t)=>w(e)-w(t)||O()[a1](e)-O()[a1](t)),e[0][ax]++}const F=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[ar](0,2).map(e=>e.r)
for(let e=!0;e&&T()>=1;){e=!1
for(const t of F)T()>=1&&D(t,f+3)&&(t[ax]++,e=!0)}for(const e of O()[ad](e=>e[ay]>0&&null!=w(e)))for(;D(e,f+3)&&!((w(e)+1>5*e[ay]+3?1:0)>T());)e[ax]++
T()<0&&m[c1][al]("technique points overspent before build-up ("+T()+cd)
for(const e of O()){const t=w(e)
null!=t&&t>f+3&&m[c1][al]("a Technique at "+t+" is above level + 3")}const W=r.stat_mods||{},z=t=>N(t)-N(t,e[bB]||[]),P=r[aV]||{},R=cp===p?15:Math.ceil((50+5*P.strength+10*P.guts+10*f+(W[dv]||0)+z(dv))*(bA===p?2:[bG,cq][ac](p)?.5:1))+S("healthBonus"),B=(8+2*P.spirit+2*P.mind+4*f+(W[a6]||0)+z(a6))*(bA===p?2:1)+S("staminaBonus")
return aL==typeof e.hp&&(r.hp=R),aL==typeof e[a7]&&(r[a7]=B),m.attributes_left=_-M[bm]((e,t)=>e+((r[aV]||{})[t]||0),0),m.skill_left=q()-C(),m.technique_left=T(),m.ultimate_slots_empty=n(0,a(4,Math.floor(f/5))-O()[ad](e=>e[ay]>0)[ab]),m.max_hp=R,m[a6]=B,{sheet:r,report:m}}async function X(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][aj]||e[t][bh]))[ad](Boolean),n=t(e[aA],am),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bu]((e,t)=>{e&&(i[am][n[t]]=e)})
const r=a[aW](e=>e&&"boost"===e.core?t(e.skill_grants,bH):[]),o=[...s(t(e[bB],bH)[aK](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bu]((e,t)=>{e&&(i[bH][o[t]]=e)}),i}
