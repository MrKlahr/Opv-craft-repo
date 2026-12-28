// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="includes",ad="filter",af="operationAvailability",ag="character",ah="resolved",ai="$name",aj="referenceId",ak="push",al="technique",am="change",ao="primaryFaction",ap="faction",aq="slice",ar="diverged",au="$referenceId",av="location",aw="specialization",ax="core_power",ay="ultimate_slot",az="status",aA="techniques",aB="joins_faction",aC="stringify",aD="replace",aE="some",aF="update",aG="startsWith",aH="start_day",aI="people",aJ="goes_to",aK="number",aL="entries",aM="equipped",aN="toLowerCase",aO="concat",aP="accessories",aQ="threat_rank",aR="cannot_be_there",aS="last_fired_day",aT="name",aU=". Run Do First for the exact update().",aV="attributes",aW="flatMap",aX="scheduled",aY="active",aZ="delete",a$="inventory",a_="text",a0="join",a1="indexOf",a2="next_occurrence",a3="paradise",a4="list",a5="Calendar",a6="max_stamina",a7="stamina",a8="grand line",a9="fileTypeSlug",bb="level",bc="spend: ",bd="trackers",bf="slug",bg="findIndex",bh="available",bi="headline",bj="reduce",bk="; ",bl="test",bm="Not applied: ",bo="find",bp="chg: ",bq="grows",br="forEach",bu="dead",bv="sources",bw="npc_type",bx="values",by="string",bz="captured",bA="master",bB="skills",bC="quantity",bD="Last world update turn",bE="uncertain",bF="Dangers",bG="factionTies",bH="soldier",bI="skill",bJ=": ",bK="item",bL="Canon day ",bM="place",bN="offhand",bO="remembered",bP="$slug",bQ="fields",bR="new world",bS="disbanded",bT=", ",bU="isArray",bV="event",bW="relationships",bX="replaces",bY="Next canon event",bZ=" ",b$="Not established",b_="world_changes_applied",b0="result",b1="weapon",b2="resource_devil_fruits",b3=".",b4="size",b5="label",b6="records",b7="Player faction",b8="faction_stance",b9="upgrade_cost",cb="split",cc=")",cd="faction_falls",cf="cactus-island",cg="advancement_history",ch="marks",ci="open",cj="Day ",ck=" (",cl="wait: ",cm="maximum_core_power",co="flunky",cp="summon",cq="causes",cr="Sail voyage",cu="situation",cv="Items moved",cw="|",cx="remembered_older",cy="file",cz="Event",cA="keys",cB=" → ",cC="not_formed",cD="eats_fruit",cE="obligation",cF="gains_item",cG="off: ",cH="mem: ",cI="currentState",cJ="travel",cK="Quest log",cL="island",cM="east-blue",cN="Where now",cO="played",cP="conflicts",cQ="person",cR="Character",cS="current",cT="history",cU="scale",cV="due",cW="until",cX="threat_level",cY="edition",cZ="refill",c$="Canon day",c_="GM only. ",c0="refused",c1="-",c2="start",c3="Location",c4=" at ",c5="Deckhand",c6="game",c7="instead",c8="defeated",c9="threatLevel",db="bond",dc="faction_status",dd="changed",df="civilian",dg="go: ",dh="days_remaining",di="isPlayer",dj="is dead",dk="Dormant",dl="ended_by",dm="other_faction",dp="equip",dq="flaw_files",dr="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aD](/\s+/g,bZ).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[aC](a))},h=(game,e)=>u(game,ch,e),f=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[ch]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aF]({[e]:s})}(game,ch,e,t)
function p(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=n[0]+bk+n[1]
n=[e[ab]>600?e[aq](0,599).trimEnd()+"…":e,...n[aq](2)]}return n}const m=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cw+s)[ab]>160?(n[ak](e+a),a=s):a=a?a+cw+s:s
return a&&n[ak](e+a),n},g=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],w=/^(chg|spend|mem|go|off): /,y=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),v=g.slice(1,5),b="Next canon event",_="what changed",k="travels with the player",$=" Write what happened in outcome.",x=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,S=[["[MOV] Z resigns — the Neo Marines form",300],["[MOV] Gran Tesoro opens",320],["[MOV] Buena Festa announces the Pirates Festival",340]],j=[["Grand Line Storm Season",43,53,"grand line"]],q={Igaram:"Mr. 8"},C=[["[EB] 35 - Loguetown — the town of the beginning and the end",35,[["Sandai Kitetsu","Ipponmatsu","Zoro"],["Yubashiri","Ipponmatsu","Zoro"]],!1],["[PAR] 43 - Whisky Peak ambush",43,[["Eternal Pose — Alabasta","Igaram","Nami"]],!1],["[PAR] 50 - Arrival at Alabasta",50,[["Vivre Card","Ace","Luffy"]],!1],["[W7] 66 - CP9 battles — the crew fights the assassins",66,[["Yubashiri","Zoro",null]],!1],["[TB] 91 - Ryuma — the samurai zombie with Brook's shadow",91,[["Shusui","Ryuma","Zoro"]],!1],["[SW] 125 - Ace falls",125,[["Vivre Card","Luffy",null]],!0],["[WAN] 950 - The raid on Onigashima",950,[["Enma","Tenguyama Hitetsu","Zoro"],["Shusui","Zoro",null]],!1]],N=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],O=t=>e(t??"")[aN]().normalize("NFD")[aD](/[\u0300-\u036f]/g,"")[aD](/['’"]/g,"")[aD](/[^a-z0-9]+/g,c1)[aD](/^-+|-+$/g,""),M=e=>e&&(e[aj]||e[au]),I=t=>e(t||"")[cb](c1).map(e=>e[aq](0,1).toUpperCase()+e[aq](1))[a0](bZ),A=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[bl](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bl](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bl](t)?t[aD](/#[0-9a-f]+$/i,"")[cb](c1)[ad](Boolean).map(e=>e[0].toUpperCase()+e[aq](1))[a0](bZ):e},T=(e,t)=>{const n=String(e??"")[aD](/\s+/g,bZ).trim()
return n[ab]>t?n[aq](0,t-1).trimEnd()+"…":n},E=T,D=["place","island","sea","world"]
function W(e,t,n){const a="["+(D[ac](n)?n:bM)+"] "+String(t??"")[aD](/\s+/g,bZ).trim()[aq](0,180),s=(e[bO]||[])[aq](),i=(e[cx]||[])[aq]()
if(s[aO](i)[aE](e=>String(e)[aN]()===a[aN]()))return null
for(s[ak](a);s[ab]>8;)i[ak](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[aq](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let z={}
async function F(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return z=t?JSON.parse(t[1]):{},z}const P=e=>{const t=O(e)
return z[t]||t},R=e=>e&&Array[bU](e[cq])&&e[cq][ab]?e[cq].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=P(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aG](n+c1)||a[ac](c1+n)||n[aG](a+c1))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ak]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ad](e=>e.last>=(n||0))
return r[bo](t=>e[aq](t[c2],t.last+1)[aE](e=>/arriv/i[bl](e[0])))||r[0]||i[i[ab]-1]}const L=e=>e&&e[bP]&&e[au]?e[bP]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,h=i[4*o+r%4],f=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(f<<h|f>>>32-h)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[a0](""))[a0]("")}(e[au])[aq](0,8):null,J={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Only on the Straw Hats' path. Default: the saga of the island."},island:{type:"string",optional:true,description:"Give the island when docked. Defaults to scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Give the exact event name and outcome. Optional updates [{name,text}] can refresh unedited places and offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"Only when the full world update runs: the current turn number."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[bx](t||{})[aE](e=>null!=e))return a
const s=JSON[aC](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+b3+i,o=game.currentTurn,l=await d(game,!0),c=l[ch]?.["Bare runs"],u=c?.t===o?c.s:{},h=u[e]===r,f="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(f)
return await l[aF]({marks:{...l[ch],"Bare runs":{t:o,s:{...u,[e]:r+(h?"!":"")}}}}),h?{...a,tell_them:f}:a}(game,"nextCanonEvent",c,async()=>{let{today:D,day:G,saga:Z,island:V,leaving:H,left:U,happened:Y,diverged:X,reviewed:ee,instead:te,timing:ne,world_update_turn:ae}=c
const se=[D,G,V,Z,H,U,Y,X,te,ee,ae].every(e=>null==e),ie={today:D??G,island:V,saga:Z,leaving:H,left:U,world_update_turn:ae},re=Date.now(),oe=()=>Date.now()-re>2e3
let le=0,ce=0
const de=e=>le+e+ce<=96
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[au]||e[aj]
if(s)a.add(s)
else for(const s of Array[bU](e)?e:Object[bx](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bU](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b4]}
game={currentState:e[cI],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{le++
const s=await a.get(e,t)
return le+=n(s,t),s},getMany:async(e,t)=>{le+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)le+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const ue=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bM]?.[cy]?.[aj]&&(await h(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,ue))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=y(e.content,"json"),i=y(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||4!==t[ab]||4!==s(t.map(e=>e[2]))[b4]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||by==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. This game cannot read the Lore page Canon Calendar with its four recruitment decisions. Open Get updates and take the visible Canon Calendar page.")}o=g[aW](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const he=await async function(game,e){const t=e[aI][bo](e=>e[di]),n=J[t?.[cy]?.[aj]]
if(!n||e[cJ]||e[bd][aE](e=>"Valor combat"===e[aT]))return null
const[a,s,i,r=c3]=n,o=(t,n)=>e[bd][bo](e=>e[aT]===t)?.[bQ][bo](e=>e[b5]===n),l="Set the opening in "+a+c4+s+" with "+i+aU,c=o("Do first","Now")?.[a_],d="Place "+t[aT]+c4+s+" in "+a+aU,u=c===l||c===d,h="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bM]?.[cy]?.[aj]
if(!u&&(game.currentTurn>1||!o(cK,"Main quest")?.items?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a_]&&(!e.state||ci===e.state))))return null
if("Not set"!==o(cK,"Current season")?.[a_]||"No season planned."!==o("Episode","Question")?.[a_]||b$!==o(bY,cz)?.[a_])return null
const f=await game.files(r).get(a)
if(!f)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bM]?.[cy]?.[aj]!==f[au]
if(p&&!h)return null
const m=e[aI][bo](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cy]?.[aj]),g=c5===i?null:await game.files("Character").get(i)
if(!g&&c5!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+b3}
const w=e[aI][aE](e=>g?e[cy]?.[aj]===g[au]:e[aT]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[ak]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aI,m[aT]),p&&b("set",bM,L(f)),!p&&w||b("add",aI,{...g?{id:L(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aT]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:c6,fields:[{kind:a_,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+c4+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[aC]({edits:v})+cc}}(game,ue)
if(he)return he
const fe=!ue[cJ]&&ue[bd][bo](e=>"Sail confirmation"===e[aT]),pe=fe?.[bQ]?.[0]?.[a_],me=/^Starting /[bl](pe)
if(fe&&!me&&(H||U||(Y||[])[aE](e=>/departure from/i[bl](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const ge=me&&!U&&null==ae&&(H||Y||X||te||ee)&&await(game=>u(game,"jobs",cr))(game),we=ge?.departure&&!ge.started
we&&(ie[cL]=V=ge.port||V,ie.leaving=H=!0),H&&(ne=null)
const ye=ue[bM]?.[aT]||"",ve=ue[cJ]?.from
V=A(V),o[aE](e=>e[2]&&e[2]===P(V||ye||ve))||await F(game)
const be=ue[bd],_e=/\d+/.exec(D??G??ue.time?.day??/\bday\s+(\d+)/i.exec(ue.time?.[b5]||ue.time)?.[1])
if(!_e)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event again with today: the day number (today: 1 on the first day).")
ie.today=D=t(_e[0]),ne&&(ne=T(ne,150))
const ke=e=>P(A(e)),$e=(e,t)=>!!e&&!!t&&(e===t||e[aG](t+c1)||t[aG](e+c1)),xe=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aG](t[2]+c1))
V||=[H&&ve,ye,!ye&&ve][bo](e=>e&&o[aE](t=>xe(ke(e),t)))||""
const Se=be[bo](e=>"On Ship"===e[aT]),je=Se?.[bQ][bo](e=>b6===e.kind&&"Current Sea"===e[b5]),qe=e(je?.[aL]?.[0]?.ref?.[aT]||""),Ce=qe[aN]()
if(!U&&Z){const e=Ce[ac](bR),t=e||Ce[ac](a8)||Ce[ac](a3),n=(e,t,n)=>new Error("The crew is in "+qe+bJ+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cM===Z&&t)throw n("the East Blue saga",a3,cM)
if(v[ac](Z)&&e)throw n(Z,"fish-man-island",Z)}if(!Z&&V){let e=1e9
for(const t of g)for(const n of r[t]||[])xe(ke(V),n)&&Math.abs(n[1]-D)<e&&(e=Math.abs(n[1]-D),Z=t)}const Ne=be[bo](e=>bY===e[aT]),Oe=(e,t=a4)=>Ne?.[bQ][bo](n=>n.kind===t&&n[b5]===e),Me=t=>(t?.items||[]).map(t=>e(t[a_]||"")),Ie=Me(Oe(a5)),Ae=e=>Ie[ad](t=>t[aG](e))[aW](t=>t[aq](e[ab])[cb](cw))[ad](Boolean),Te=s(Ae(bp)),Ee=e=>(e?.world_changes||[])[ad](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aH]<=n&&(cd===t[am]&&i===a+"-pirates"&&t[ap]?.[bf]===i&&e[aH]===n||t[ag]?.[bf]===a&&(aB===t[am]&&t[ap]?.[bf]===s||aJ===t[am]&&"crew"===t.to)))),De=e=>Ee(e)[ad](t=>ar===st(e)?Dt[e[ai]]&&bq===t[am]&&!x[bl](t[ag]?.[bf]):aJ!==t[am]),We=[],ze=t=>![_,""][ac](e(t.outcome||"")[aN]()[aD](/^\s+|[\s.!?]+$/g,"")),Fe=s((te||[])[ad](e=>e[bV]&&!ze(e)).map(e=>e[bV])),Pe=[...(te||[])[ad](e=>e[bV]&&ze(e)).map(e=>({name:e[bV],to:ar,result:E(e.outcome,400),updates:e.updates||[]})),...(Y||[]).map(e=>({name:e,to:ah})),...(X||[]).map(e=>({name:e,to:ar}))],Re=e=>o[bg](t=>t[0]===e)
Pe.sort((e,t)=>Re(e[aT])-Re(t[aT]))
const Be=Pe[aq](0,16),Le=Pe[aq](16),Je=[],Ge=[],Ze=[],Ve=s(),He=new Map,Ue=[],Ke=new Map,Qe=new Map,Ye=s(),Xe=s(),et=async e=>{const t=[...s(e[ad](e=>!Qe.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[br]((t,n)=>Qe.set(t,e[n]||null))}return e.map(e=>Qe.get(e)||null)}
let tt=0
const nt=e=>game.files("Character").get(e),at=e=>game.files("Faction").get(e),st=e=>He.get(e[ai])||e[az],it=async(e,t)=>{await e[aF]({status:ah,last_fired_day:t}),tt++,He.set(e[ai],ah),Ke.set(e[ai],t),Ye.add(e[ai])},rt=async(e,t)=>Ye[b4]>=16||tt>=(En?14:21)?(Tn[ak](e[ai]),!1):await rn(e,t,!1,En?37:25)&&!await it(e,t),ot=(e=>e[aI][ad](e=>e[di]).map(e=>({name:e[aT],referenceId:M(e[cy]),player:1}))[aO](e[bd][ad](e=>"Party"===e[aT])[aW](e=>e[bQ]||[])[ad](e=>b6===e.kind&&b7!==e[b5])[aW](e=>(e[aL]||[]).map(e=>e.ref)[ad](Boolean))))(ue),lt=ot.map(e=>e[aT])[ad](Boolean),ct=lt[aE](e=>x[bl](e)),dt=await h(game,cN)||{},ut=dt[bu]||{},ht=(e,t)=>{const n=M(e)||M(e?.[cy])
return n?n===M(t):O(e?.[aT])===t[bf]},ft=ue[bd][aW](e=>/^(Split Party|Guests aboard)$/[bl](e[aT])&&e[bQ]||[])[aW](e=>e[aL]||[]).map(e=>e.ref)[ad](Boolean),pt=e=>[...ot,...ft][aE](t=>ht(t,e)),mt=ue[bd][bo](e=>"Party"===e[aT])?.[bQ]?.[bo](e=>b7===e[b5])?.[aL]?.[0]?.ref,gt=mt&&!/^straw hat/i[bl](mt[aT])?await at(M(mt)||M(mt[cy])||mt[aT]):null,wt=gt?.treasury_closed&&!ue[aI][aE](e=>e[di]&&e[cy]&&M(e[cy])===M(gt.boss)),yt=e=>gt&&!wt&&e?.[ao]&&ht(mt,e[ao]),vt=dt[cO]=[...s([...dt[cO]||[],...Y||[]])][aq](-12)
vt[ab]||delete dt[cO]
const bt=(e,t,n)=>ut[e]||[t?.vital_status,t?.[af]][ac](bu)?dj:/^(captured|neutralized)$/[bl](t?.[af])&&t[af]!==i.base[M(n)]?.[2]?"is "+t[af]:n&&(pt(n)||yt(t))?k:"",_t=(e,t)=>{const n=t&&!sn(e)[aE](e=>M(e)===M(t))&&bt(t[ai],t,t)
return dj!==n&&vt[ac](e[ai])?"":n},kt=[]
for(const e of Fe)kt[ak]("Not ruled: "+e+b3+$)
const $t=Oe(cz,a_)?.[a_],xt=e=>Ie[bo](t=>t[aG](e+bJ))?.[aq](e[ab]+2),St=xt(c2),jt=!Ne||!$t||b$===$t,qt=/^\d+$/[bl](St)?t(St):jt?D:0,Ct=V||ye||ve||"",Nt=e=>{const t=P(e)
return"arlong-park"===t?"conomi-archipelago":t},Ot=e=>Nt(o[Re(e[ai])]?.[2]||e[av]?.[bf]||e[av]?.[bP]||e[av]?.[aT]||(by==typeof e[av]?e[av]:"")),Mt=[Ct,ye][ad](Boolean).map(Nt),It=e=>Mt[aE](t=>$e(t,e)),At=JSON[aC](dt),Tt=dt.states||{},Et=dt.review||{},Dt=dt[c7]||{},Wt=s([...ue[aI].map(e=>e[cy]),...ot].map(M)[ad](Boolean)),zt=e=>Wt.has(M(e))||lt[aE](t=>O(t)===(e[bP]||e[bf])),Ft=dt[cP]||{},Pt=e=>e?.[cq]?.[aE](e=>e[az]&&"intact"!==e[az]),Rt=e=>{Jt.add(e),Vt()},Bt=e=>{Jt.has(e)||(kt[ak]("Missing World Event: "+e),Rt(e))},Lt=e=>Jt.has(e[ai])||It(Ot(e)),Jt=s(dt.local||[]),Gt=dt.passengers||{},Zt=s(),Vt=()=>{Zt.clear()
for(const e of Object[cA](Et))Zt.add(e)
for(let e=-1;e!==Zt[b4];){e=Zt[b4]
for(const[e,t]of Object[aL](i.needs))t[aE](e=>Jt.has(o[e][0])||Zt.has(o[e][0]))&&Zt.add(o[e][0])}}
Vt()
const Ht=new Map,Ut=new Map,Kt=[],Qt=s(),Yt=s(),Xt=new Map
let en=!1
const tn=e=>Be[aE](t=>t[aT]===e&&ah===t.to)?2:Ye.has(e)?1:0,nn=()=>C[aE](([e])=>2===tn(e)&&Ye.has(e)),an=e=>M(e)&&ag===e[a9],sn=e=>[...new Map([e.subject,...e.requires_people||[]][ad](an).map(e=>[M(e),e]))[bx]()],rn=async(e,t,n,a,s,r,c=0)=>{const d=e[ai],u=Re(d),h=(e=>(i.needs[Re(e)]||[]).map(e=>o[e][0]))(d),f=n&&!t&&!r&&!Et[d]
if(!f&&h[aE](e=>Jt.has(e)||Zt.has(e)))return!1
if(c&&e[aH]>D)return kt[ak]("Leave the later event open until "+d+" happens. If both happened in play, send both names in happened."),!1
if(!f&&h[aE](e=>Qt.has(e)))return Qt.add(d),!1
if((n&&t||c)&&h[ab]){if(!de(a+h[ad](e=>!Qe.has(e))[ab]))return Qt.add(d),!1
for(const[e,t]of(await et(h))[aL]()){if(!t)return Bt(h[e]),!1
if(!He.has(t[ai])&&[aX,aY][ac](t[az])&&!await rn(t,null,!1,a,!1,null,c+1))return Qt.has(t[ai])&&Qt.add(d),!1}}if(c>1&&e[aH]<qt&&!Pt(e)&&!h[aE](e=>Dt[e]))return!0
const p=/ - (Departure|Straw Hats depart) /[bl](d)
let g
if(p){const a=be[bo](e=>"Split Party"===e[aT])?.[bQ][aW](e=>e[aL]||[])[ad](e=>!e[bQ]?.[aE](e=>"Whereabouts & Task"===e[b5]&&/^with the party/i[bl](e[a_])))
if(g=sn(e)[ad](e=>x[bl](e?.[bf])).map(e=>{const t=t=>ht(t,e)
return[M(e),ot[aE](t),!!a?.[aE](e=>t(e.ref))]}),t&&(n||s||e[aH]>=qt)&&(g[aE](e=>e[2])||g[aE](e=>e[1])&&!g.every(e=>e[1])))return kt[ak](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Rt(d),!!s}const w=dt[bE]?.[ac](d)?h[ad](e=>!Qe.has(e)):[]
if(!de(a+w[ab]))return s||Qt.add(d),!1
await et(w)
const y=await(async(e,t)=>{t<40&&nn()&&(t=52)
const n=o[Re(e[ai])],a=new Map,s=new Map,r=i.outcomes[e[ai]]||{}
for(const t of[...sn(e),...(e.cast||[])[ad](e=>r[e[bf]]),...Ee(e)[aW](e=>[e[ag],e[cQ]])])an(t)&&a.set(M(t),t)
for(const t of[n?.[2],...Ee(e).map(e=>O(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:av})}av===e[av]?.[a9]&&s.set(M(e[av]),e[av])
const l=[...a[cA](),...s[cA]()]
if(!de(t+l[ad](e=>!Ht.has(e))[ab])||oe())return null
for(const[e,t]of[[cR,a],[c3,s]]){const n=[...t[bx]()][ad](e=>!Ht.has(M(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>Ht.set(M(n[t]),e))}return l.map(e=>[Ht.get(e),s.has(e),e,(a.get(e)||s.get(e))[bf]])})(e,a)
if(!y)return s||Qt.add(d),!1
const v=h[ad](e=>Dt[e]||ar===(He.get(e)||Qe.get(e)?.[az])).map(e=>e+cB+(Dt[e]||"did not happen"))
p&&(n&&t||Et[d])&&(e[aH]>D||It(Ot(e)))&&v[ak]((e[aH]>D?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const b=[],_=[],$={people:[],places:[],names:{}},S=Ee(e),j=ue[bM]?.[aT],q={people:[],places:[],names:{}},C=o[u]?.[2],N=j&&C&&!$e(ke(j),ke(C))
for(const[a,c,h,f]of y){const p=i.base[h],m=sn(e)[aE](e=>M(e)===h)
if(!a||!p){!a&&m||v[ak](f+" needs a live record check")
continue}const g=c?cI:cu,w=a[g]||"",y=l(w),O=Tt[h],A=[],T=y!==(O?O[0]:p[0]),W=!c&&bt(a[ai],a,a),z=!c&&_t(e,a),F=T&&!c&&!s&&(dt.noted?.[h]?.[0]!==y||dt.noted[h][1]===u)&&!x[bl](a[bP]);(F||z&&S[aE](e=>aJ===e[am]&&M(e[ag])===h))&&($[aI][ak](h),$.names[h]=a[ai],F&&((dt.noted||={})[h]=[y,u]))
const P=s||c||m&&W!==k&&(W||N&&zt(a))
!c&&N&&zt(a)&&(n||e[aH]>=D||!lt[ac](a[ai]))&&A[ak]("Here in "+j+", away from "+I(C)),T&&A[ak](w||g+" cleared"),s&&dt.at[h]?.[1]>u&&A[ak]("Later confirmed stop at "+dt.at[h][0]),(a[af]||bh)!==(O?.[2]||p[2])&&A[ak](a[af]||bh),P&&A[ab]&&!s&&(c?q.places[ak](f):(q[aI][ak](h),q.names[h]=a[ai])),l(a.notes)!==p[1]&&A[ak](a.notes||"Notes cleared"),(a[ao]?.[bf]||"")!==(O?.[3]??p[3])&&A[ak](a[ao]?.[bf]||"faction changed")
const R=c?[...a[cx]||[],...a[bO]||[],a.placeMemoryState]:(a[bW]||[])[aW](e=>[e[cS],...e[cT]||[],...e.told||[]])
for(const e of R.reverse())!e||p[ac](l(e))||dt.printed?.[ac](l(e))||A[ak](e)
P&&A[ab]&&v[ak](a[ai]+" — "+A[a0](" / "))
const B=S[bo](e=>M(e[ag])===h&&aJ===e[am]&&/^with /[bl](e.to))
if(B&&n&&t&&j&&C&&!N&&!A[ab]&&zt(a)&&!lt[ac](a[ai])&&_[ak]([h,[B.to,u]]),!t&&!r||T||z||!c&&(zt(a)||ut[a[ai]])||O&&O[1]>=u||(t||D)<=dt.joinDay?.[h]||s&&(O||A[ab]))continue
const L=S[ad](e=>M(e[ag])===h),J=L[bo](e=>[bu,c8,bz][ac](e[am])),G=L[bo](e=>aJ===e[am])?.to,Z=L[bo](e=>aB===e[am])
let V=i.outcomes[d]?.[f]
J&&(V=J[am]+(J.whereabouts?". "+J.whereabouts:b3)),V||!c||!e[bi]||h!==M(e[av])&&f!==o[u]?.[2]||(V=e[bi]),!V&&G&&(V="crew"===G?"Travels with the Straw Hats.":"gone"===G?"Out of reach.":/^with |^At sea:/[bl](G)?"Travels "+G[aD](/^At sea: /,"at sea in ")+b3:"At "+G+b3),!V&&Z&&(V="Now with the "+I(Z[ap][bf])+b3),r&&(V=r[bo](e=>e[aT]===a[ai])?.[a_]),V&&b[ak]({f:a,id:h,field:g,i:u,alternate:!!r,text:E((cj+(t||D)+(J&&!r?bJ:". ")+V)[cb](/\s+/)[aq](0,50)[a0](bZ),480)})}if(s&&v[ab])return kt[ak](d+". Check the live records before changing any old description. "+E(v[a0](" / "),340)),!0
const A=Lt(e),T=sn(e),W=[],z=T.map(t=>{const n=Ht.get(M(t)),a=n?.[ai]||t[bf],s=n&&e[aH]>=qt?bt(a,n,t):""
return!s||A&&s==k||W[ak](a+bZ+s),a+ck+(n?s||"free":"broken link")+"): "+E(n?.[cu],140)}),F=A&&T[aE](pt),P=W[a0](bk)
if(!s&&(v[ab]||P||Et[d])){if(q[aI][ab]||q.places[ab]?Ft[d]=q:delete Ft[d],f)return!0
const t=[...h,...(e[cq]||[]).map(e=>e.condition+ck+e[az]+cc)],a=l(JSON[aC]([d,v,t,e.description,S,P,...g||[]]))
if(!n||Et[d]!==a||!ee?.[ac](a)){if(n||Et[d]!==a||(en||Fe.has(d))&&!Kt[aE](e=>e[bV]===d)){if(Kt[ab]>=3)return n&&Qt.add(d),!1
delete Et[d],Kt[ak]({event:d,reviewed:a,proposed:E(e.description,320),people:z[aq](0,6),...P&&{cannot_be_there:P},requires:t[aq](0,6).map(e=>E(e,220)),changed:v[aq](0,6).map(e=>E(e,380))}),Et[d]=a,Vt(),A&&Xt.set(d,F)}return!1}}if(c&&(Pt(e)||e[aH]>=qt&&Lt(e)))return Rt(d),!1
if(tt+b[ad](e=>!Ut.has(e.id))[ab]>20)return Qt.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&De(e)[ab]>0&&!e[b_])(e)&&!Te.has(e[ai])&&(m(bp,[...Te,e[ai]])[ab]>2||(Te.add(e[ai]),0))))(e))return Qt.add(d),!1
if((n&&Jt[aZ](d)||Et[d])&&(delete Et[d],Vt()),f&&$[aI][ab]&&(Ft[d]=$),t&&!s){$[aI][ab]?Ft[d]=$:delete Ft[d]
for(const[e,t]of Object[aL](Ft))Re(e)<u&&(t[aI]=t[aI][ad](e=>!S[aE](t=>M(t[ag])===e&&[aJ,aB][ac](t[am]))||(delete t.names[e],!1)),t[aI][ab]||t.places[ab]||delete Ft[e])}if(!v[ab])for(const[e,t]of _)Gt[e]=t
Yt.add(d)
for(const e of b)(!Ut.has(e.id)||Ut.get(e.id).i<u)&&(Ut.has(e.id)||tt++,Ut.set(e.id,e))
return!0}
if(Be[ab]){const t=await et(Be.map(e=>e[aT]))
for(let n=0;n<Be[ab];n++){const a=t[n],s=Be[n]
a?(Xe.add(a[ai]),Re(a[ai])<0&&a.world_changes?.[aE](e=>aB===e[am])?kt[ak]("Use World Update with recruit for "+a[ai]+b3):ah!==a[az]&&ar!==a[az]||a[az]===s.to?He.has(a[ai])||(a[az]===s.to||await rn(a,ah===s.to?D:null,!0,57,!1,s.updates)?(He.set(a[ai],s.to),Qe.set(a[ai],a),Qe.set(s[aT],a),a[az]!==s.to&&(ah===s.to&&e(a[bi]||"").trim()&&Ue[ak](a),s[b0]&&(Dt[a[ai]]=s[b0]),await a[aF](ah===s.to?{status:ah,last_fired_day:D}:{status:ar,...s[b0]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+D+". "+s[b0]}:{}}),ah===s.to?(Ke.set(a[ai],D),Ye.add(a[ai])):Ve.add(a[ai]),tt++,Je[ak](a[ai]+bJ+s.to))):Qt.has(a[ai])&&We[ak](s)):Ze[ak](a[ai]+" is already "+a[az])):Ge[ak](s[aT])}}if(Fe[b4])for(const e of await et([...Fe][aq](0,3)))e&&await rn(e,null,!1,50)
const on=[],ln=Z?r[Z]:null
let cn=null
if(ct&&ln){const e=ln[bg](e=>e[1]>=D),t=e<0?ln[ab]:e
cn=B(ln,Ct,n(0,t-(H?1:0)))
const a=ye?B(ln,ye,n(0,t)):null
H||null==ae||!V||!cn||a&&a[c2]===cn[c2]||(H=!0,cn=B(ln,Ct,n(0,t-1)))}const dn=Re,un=xt("scan")
let hn=un?n(0,dn(un)):0
"end"===un&&(hn=o[ab])
for(const e of dt.wait||[])!Zt.has(e)&&!Jt.has(e)&&Re(e)>=0&&(!dt[bE]?.[ac](e)||o[Re(e)][1]<=D&&!Ie[ac](cl+e))&&(hn=a(hn,Re(e)))
const fn=Ie[ad](e=>e[aG](cl)).map(e=>e[aq](6))[ad](e=>dn(e)>=0),pn=[]
for(let e=hn;e<o[ab]&&o[e][1]<=D&&pn[ab]<(nn()||dt.thin?7:16);e++)pn[ak](o[e])
const mn=hn+pn[ab],gn=o[bg](e=>e[1]>D),wn=xt("ahead"),yn=wn?dn(wn):-1,vn=gn<0?-1:n(gn,yn>=0&&o[yn][1]>D?yn:gn)
let bn=vn<0?[]:o[aq](vn,vn+8)
const _n=fn.map(e=>o[dn(e)]),kn=cn?ln[aq](cn[c2],cn.last+1):[],$n=s(kn.map(e=>e[0]))
for(const e of Ve)delete Et[e],Jt[aZ](e)
Vt()
const xn=[...new Map([..._n,...pn,...bn,...kn].map(e=>[e[0],e]))[bx]()],Sn=xn.map(e=>e[0]),jn=Sn[ab]?await et(Sn):[],qn=new Map(Sn.map((e,t)=>[e,jn[t]])),Cn=e=>{const t=qn.get(e),n=t&&st(t)
return aX===n||aY===n}
for(let e=1;e<(dt.thin?1:3)&&vn>=0&&!(bn[ad](e=>Cn(e[0]))[ab]>=5);e++){const e=o[aq](vn+bn[ab],vn+bn[ab]+8)
if(!e[ab])break
const t=await et(e.map(e=>e[0]))
e[br]((e,n)=>qn.set(e[0],t[n])),bn=bn[aO](e)
for(const t of e)xn[ac](t)||xn[ak](t)}xn.sort((e,t)=>dn(e[0])-dn(t[0]))
const Nn=xn.map(e=>qn.get(e[0])),On=e=>Cn(xn[e]?.[0]),Mn=[cf,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ac](O(ye))?ye:Ct,In=cf===O(Mn),An=C[ad](([e,t])=>t<=D||Qe.has(e)).map(e=>e[0])
await et([...Te,...An])
const Tn=[],En=ct&&!U&&!In&&xn[aE](([e],t)=>On(t)&&$n.has(e)&&/ - Arrival (at|in) /[bl](e))
for(let e=0;e<xn[ab];e++){const t=Nn[e],[n,a]=xn[e]
if(!t&&a<=D&&Bt(n),On(e)&&!Qt.has(n)&&!Zt.has(n))if(a<=D&&Pt(t))await rn(t,null,!1,25)&&Rt(n)
else if(a<qt&&!$n.has(n)&&!Jt.has(n))await rt(t,a)
else if(ct&&!U&&!In&&$n.has(n)&&/ - Arrival (at|in) /[bl](n)){if(!await rn(t,D,!1,25))continue
await it(t,D),Je[ak](t[ai]+": resolved (the crew reached it)")}else(a<=D||(H||U)&&$n.has(n))&&await rn(t,null,!1,25)&&a<=D&&Lt(t)&&Rt(n)}const Dn=e=>Zt.has(e)||Qt.has(e),Wn=[]
if(ct&&(H||U)&&cn)for(let e=0;e<xn[ab];e++)On(e)&&!Dn(xn[e][0])&&$n.has(xn[e][0])&&Wn[ak]({name:xn[e][0],day:xn[e][1],causes:R(Nn[e])})
const zn=s(Wn.map(e=>e[aT])),Fn=Ct?Nt(Ct):"",Pn=e=>{const t=Nt(e)
return $e(Fn,t)},Rn=!!V&&!H&&!U,Bn=[],Ln=[]
for(let t=0;t<xn[ab];t++){const[n,a]=xn[t],s=Pt(Nn[t])
if(!On(t)||Dn(n)||a>D||a<qt&&!s&&!Jt.has(n)||zn.has(n))continue
const i=Nn[t]&&Nn[t].danger
if(i&&i.id&&cL===i[cU]&&cV===(i.starts||cV)&&Rn&&e(i.where||"")[cb]("+")[aE](Pn)&&!s){Bn[ak]({name:n,day:a})
continue}if(ct&&!H&&$n.has(n))continue
const r=Nn[t],o=Ot(r)
if(Jt.has(n)||s||It(o))Ln[ak]({name:n,day:a,causes:R(r)})
else{if(!await rt(r,a))continue
a>qt&&e(r[bi]||"").trim()&&Ue[ak](r),Je[ak](r[ai]+": resolved (off-screen)")}}const Jn=xn[ad]((e,t)=>e[1]<=D&&On(t)&&!Zt.has(e[0])&&(fn[ac](e[0])||pn[ac](e))).map(e=>e[0])[aq](0,9),Gn=pn[bo](e=>{const t=xn[a1](e)
return t>=0&&On(t)&&!Zt.has(e[0])&&e[1]<=D&&!Jn[ac](e[0])}),Zn=Gn?dn(Gn[0]):mn,Vn=Zn>=o[ab]?"end":o[Zn][0],Hn=Zn<o[ab]&&o[Zn][1]<=D&&!Gn&&Jn[ab]<9
let Un="",Kn=!1
for(let e=0;e<xn[ab];e++)if(xn[e][1]>D&&On(e)){Un=xn[e][0]
break}!Un&&vn>=0&&vn+bn[ab]<o[ab]&&(Un=o[vn+bn[ab]][0],Kn=!0)
const Qn=await et(S.map(e=>e[0]))
for(let e=0;e<S[ab];e++){const[t,n]=S[e],a=Qn[e]
if(!a||U)continue
const s=st(a),i=aK==typeof a[a2]?a[a2]:n
if(!(aX!==s&&aY!==s||i>D))if(i<qt&&!Pt(a)&&tt<16){if(!await rn(a,i,!1,20))continue
await it(a,i)}else(i>=qt||Pt(a))&&await rn(a,null,!1,10)&&Ln[ak]({name:t,day:i,causes:R(a)})}if(!Be[ab]&&!tt&&de(30)&&dt.at){const e=Object[aL](Gt)[bo](([e])=>!Wt.has(e)),t=e||Object[aL](dt.at)[bo](([e,[,t]])=>!Tt[e]&&o[t]&&!dt.inspected?.[ac](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await et([i]))[0],l=ah===r?.[az]&&r[aS]&&Ee(r)[aE](e=>aJ===e[am]&&M(e[ag])===n&&e.to===a)
l||kt[ak]("Confirm "+i+" against the live records. No current status was inferred."),l&&!await rn(r,r[aS],!1,23,!0)||((dt.inspected||=[])[ak](s),e&&(Ut.has(n)&&(dt.at[n]=[a,s]),delete Gt[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of Ut[bx]()){await e[aF]({[n]:s})
const r=Tt[t]||[]
r[0]=i?cO:l(s),r[1]=a,Tt[t]=r}const Yn=Date.now()-re>2200,Xn=Oe(bF),ea=new Map(Me(Xn)[ad](Boolean).map(e=>[e[cb](cw)[0],e])),ta=[...ea[bx]()][a0]("\n"),na={buggy:"Buggy Pirates",krieg:"Krieg Pirates",arlong:"Arlong Pirates",wapol:"Wapol's Regime","neo-marines":"Neo Marines"},aa=e=>{const n=e[cb](cw),[a,s,i,r,o,l]=n,c=n[ab]>=8
return{id:a,scale:s,where:i,until:r,chance:t(o)||0,seen:l||"",faction:c?n[6]:na[a]||"",meet:n[aq](c?7:6)[a0](cw)}},sa=e=>[e.id,e[cU],e.where,e[cW],e.chance,e.seen,e[ap]||"",e.meet][a0](cw),ia=new Map,ra=async e=>(ia.has(e)||ia.set(e,await at(e)),ia.get(e)),oa=["destroyed",bS,"remnant"],la=[],ca=async(e,t,n)=>{if(!e||oa[ac](e[az]))return
const a={}
n&&cC===e[az]&&(a[az]=aY)
for(const n of[cX,c9])N[a1](t)>N[a1](e[n]||dk)&&(a[n]=t)
Object[cA](a)[ab]&&(await e[aF](a),tt++,la[ak](e[ai]+(a[az]?" is now active":"")+(a[cX]||a[c9]?(a[az]?", threat ":" threat rises to ")+t:"")))},da=s()
for(const e of Qe[bx]())if(e&&Array[bU](e.ends_danger)&&ah===st(e))for(const t of e.ends_danger)da.add(t),ea[aZ](t)
for(const n of s(Qe[bx]())){const s=n&&n.danger
if(!s||Dn(n[ai])||!s.id||!s[cU]||da.has(s.id)||Yn&&!Ye.has(n[ai]))continue
if(s[dl]&&e(s[dl])!==n[ai]){const[t]=await et([e(s[dl])])
if(t&&ah===st(t)){ea[aZ](e(s.id))
continue}}const i=n[ai],r=e(s.id),l=s[cU],c=e(s.where||""),d=t(s.days)||0,u=t(s.chance)||0,h=s[ap]||null,f=s.threat||dk,p=s.starts||cV,m=e(s.meet||"")[aD](/\|/g,"/"),g=st(n)
if(![aX,aY,ah][ac](g)){ea[aZ](r)
continue}const w=Pt(n),y=o[bo](e=>e[0]===i),v=S[bo](e=>e[0]===i),b=y?y[1]:v?aK==typeof n[a2]?n[a2]:v[1]:D,_=ah===g
if(!_&&!Yt.has(i)&&!w)continue
const k=!h||!Ye.has(n[ai])&&ea.has(r)&&null==ae?null:await ra(h)
if(k&&_&&(Ye.has(n[ai])||cC===k[az])&&await ca(k,f,!0),k&&oa[ac](k[az])){ea[aZ](r)
continue}if(!(_||cV===p&&b<=D&&!w)){ea[aZ](r)
continue}const $=ea.has(r)?aa(ea.get(r)):null,x=Rn&&c[cb]("+")[aE](Pn),j=Ke.has(n[ai])?Ke.get(n[ai]):aK==typeof n[aS]?n[aS]:b,q=_?x&&Ye.has(n[ai])?j:a(j,b):b
if(_&&!Ye.has(n[ai])&&!$&&d&&a(j,b)+d<D){ea[aZ](r)
continue}const C=d?_&&$&&!Ye.has(n[ai])&&ap!==$[cW]?t($[cW]):q+d:ap
aK==typeof C&&C<D?ea[aZ](r):ea.set(r,sa({id:r,scale:l,where:c,until:C,chance:u,seen:$?$.seen:"",faction:h||"",meet:m}))}for(const[e,n]of[...ea]){const a=aa(n)
if(ap!==a[cW]&&t(a[cW])<D)ea[aZ](e)
else if(null!=ae){const t=a[ap]?await ra(a[ap]):null
t&&oa[ac](t[az])&&ea[aZ](e)}}const ua=Ce[ac](bR)?"new_world":Ce[ac](a3)||Ce[ac](a8)?a3:Ce[ac]("blue")?"four_blues":"",ha=[],fa=[],pa=[],ma=s()
for(const[e,t]of[...ea]){const n=aa(t),a=n.meet+(ap===n[cW]?"":" (until Day "+n[cW]+cc),s=cL===n[cU]&&n.where[cb]("+")[aE](Pn)
s&&Rn?n.seen||(ha[ak](a),ma.add(e),ea.set(e,sa({...n,seen:"1"}))):!n.seen||Rn&&s||ea.set(e,sa({...n,seen:""})),"sea"===n[cU]&&ua&&n.where===ua&&!Rn?fa[ak](a):"world"===n[cU]&&pa[ak](a)}for(const t of Bn[aq]()){const n=Qe.get(t[aT]),a=n&&n.danger?[t[aT],e(n.danger.id)]:null
a&&ea.has(a[1])?t.tell=ma.has(a[1]):(Bn.splice(Bn[a1](t),1),Ln[ak]({name:t[aT],day:t.day,causes:n?R(n):[]}))}const ga=[...ea[bx]()][aq](-16).map(e=>({text:E(e,160),state:ci})),wa=ga.map(e=>e[a_])[a0]("\n")!==ta,ya=Ce[ac](a8)||Ce[ac](a3)||Ce[ac](bR),va=j[ad](([,e,t,n])=>D>=e&&D<=t&&(a8!==n||ya)).map(([e,t,n])=>e+" (days "+t+" to "+n+cc),ba=[],_a=[],ka=[]
ce=1+(Te[b4]>=3&&!Be[ab]&&!En?14:0)
const $a=de(2)?await h(game,"Forms")||{}:null,xa=s($a&&$a.done||[]),Sa=s($a&&$a.wait||[]),ja=$a?[...xa][a0](cw)+"/"+[...Sa][a0](cw):"",qa=$a?i.forms[ad](([e,t])=>!xa.has(e)&&(Qe.has(e)||Sa.has(e)||D>=t)):[]
let Ca=0
for(;Ca<qa[ab]&&de(1+qa[aq](0,Ca+1)[ad](e=>!Qe.has(e[0]))[ab]);)Ca++
qa[aq](Ca)[br](e=>Sa.add(e[0]))
const Na=await et(qa[aq](0,Ca).map(e=>e[0])),Oa=[]
qa[aq](0,Ca)[br](([e,t,n,a],s)=>{const i=Na[s]
if(!i||Dn(e))return
const r=st(i)
if(ar===r)return xa.add(e),void Sa[aZ](e)
ah===r||a&&D>=t&&Yt.has(e)?Oa[ak]([e,n]):(Wn[aE](t=>t[aT]===e)||Ln[aE](t=>t[aT]===e))&&ka[ak](e+" opens "+n[a0](bT))})
const Ma=Oa[aW](e=>e[1])
if(Ma[ab]&&!de(1+Ma[ab]))_a[ak](...Ma),Oa[br](e=>Sa.add(e[0]))
else if(Ma[ab]){const e=await game.files("Form").getMany(Ma)
let t=0
for(const[n,a]of Oa){let s=!0
for(let n=0;n<a[ab];n++){const n=e[t++]
n&&!n.awakened&&(n.source&&n[ag]&&!de(2)?(_a[ak](n[ai]),s=!1):n.source&&n[ag]&&!(await nt(n[ag])||{sources:[]})[bv]?.[aE](e=>M(e)===M(n.source))?s=!1:tt+1>=28||oe()?(_a[ak](n[ai]),s=!1):(await n[aF]({awakened:!0}),tt++,ba[ak]({form:n.form_name||n[ai],kind:n.kind||""})))}s?(xa.add(n),Sa[aZ](n)):Sa.add(n)}}ce--,$a&&ja!==[...xa][a0](cw)+"/"+[...Sa][a0](cw)&&tt<28&&de(1)&&(await f(game,"Forms",{done:[...xa],wait:[...Sa]}),tt++)
const Ia=e=>Ee(e)[ad](e=>aJ===e[am]&&e[ag]&&e.to),Aa=[...Ye][ad](e=>ah===(He.get(e)||ah)&&Ia(Qe.get(e))[ab]),Ta=Aa[ab]>0||[...Ve][aE](e=>Ia(Qe.get(e))[ab])||Ie[aE](e=>/^(go|off): /[bl](e)),Ea=Oe(cv),Da=s((Ea&&Ea.items||[]).map(e=>e[a_])),Wa=[],za=[],Fa=[],Pa=C.map(([e])=>Qe.get(e)),Ra=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[aj]===t[au]||e[bf]===t[bP]),Ba=(e,t)=>({slug:e[bP],referenceId:e[au],fileTypeSlug:t}),La={},Ja=async e=>{if(!de(3))return La
const t=await nt(e)||(q[e]?await nt(q[e]):null),n=t?null:await at(e),a=t||n,s=t?a$:"resource_stash"
return a?de(1+(a[s]||[])[ab])?{file:await game.files(t?cR:"Faction").get(a.$id,{include:[s]}),field:s}:La:null}
for(const e of C.map((e,t)=>t).sort((e,t)=>tn(C[t][0])-tn(C[e][0]))){const[t,n,a,s]=C[e],i=Pa[e]
if(!i||Dn(t))continue
const r=st(i)
if((!i[cq]?.[ab]&&Yt.has(t)||ah===r)&&ar!==r&&(ct&&ah===r||(s||!ct)&&D>=n))for(const[e,n,s]of a){const a=E(e+bJ+n+cB+(s||"gone"),150)
if(Da.has(a))continue
if(tt+2>28||Wa[ab]>=(Ta?2:3)||!de(2)||oe()){za[ak](a)
continue}const r=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=r&&await Ja(n),l=r&&s&&o&&o!==La?await Ja(s):null
if(o===La||l===La){za[ak](a)
continue}if([o,l][aE](e=>a$===e?.field&&_t(i,e[cy]))){Fa[ak](a),Da.add(a)
continue}const c=o?(o[cy][o.field]||[]).map(e=>({...e})):[],d=r?c[bo](e=>Ra(e[bK],r)&&(e[bC]||0)>0):null
if(Fa[ak](a),Da.add(a),!d)continue
d[bC]-=1
const u={}
if(a$===o.field&&!c[aE](e=>Ra(e[bK],r)&&(e[bC]||0)>0)){const e={...o[cy][aM]||{}}
let t=!1
for(const n of[b1,bN,"worn"])e[n]&&Ra(e[n],r)&&(e[n]=null,t=!0)
const n=e[aP]||[]
n[aE](e=>Ra(e,r))&&(e[aP]=n[ad](e=>!Ra(e,r)),t=!0),t&&(u[aM]=e)}if(await o[cy][aF]({[o.field]:c[ad](e=>(e[bC]||0)>0).map(e=>({...e,item:e[bK]})),...u}),tt++,s&&l){const e=(l[cy][l.field]||[]).map(e=>({...e})),t=e[bo](e=>Ra(e[bK],r))
t?t[bC]=(t[bC]||0)+1:e[ak]({item:r,quantity:1}),await l[cy][aF]({[l.field]:e.map(e=>({...e,item:e[bK]}))}),tt++}Wa[ak](e+(s?cB+s:" leaves play")+ck+t[aD](/^\[[A-Z0-9]+\] \d+ - /,"")+cc)}}ce=0
const Ga=[...s([...Ae(bp),...Ye,...[...Ve][ad](e=>De(Qe.get(e))[ab])])],Za=[],Va=[]
let Ha=0,Ua=0,Ka=Ta?1:0,Qa=!1
const Ya=Ae(bc),Xa=Ga[ab]?await et(Ga):[]
for(let t=0;t<Ga[ab];t++){const r=Xa[t],o=De(r)
if(!r||/^(sch|act)/[bl](st(r))||r[b_]||!o[ab])continue
const l=o[bj]((e,t)=>e+(bq===t[am]?1:3),0),c=o[bj]((e,t)=>e+(t[ag]?1:0)+(t[ap]?1:0)+(db===t[am]||b8===t[am]?1:0)+(cD===t[am]?3:0)+(t.moves||[])[ab],0)
if(Ha>=4||Ha&&Ka+o[ab]>12||!de(c)||tt+l+1>28||oe()){Va[ak](Ga[t])
continue}const d=o[ad](e=>bq===e[am]&&e[ag]).map(t=>e(t[ag][bf]||t[ag][aT]||t[ag])+"  ")
if(Qa||d[ab]&&Ya[ab]&&m(bc,[...s([...Ya,...d])])[ab]>2){Qa=!0,Va[ak](Ga[t])
continue}Ha++,Ka+=o[ab]
const u=r[ai][aD](/^\[[A-Z0-9]+\] \d+ - /,"")
for(const t of o){const s=t[ag]?await nt(t[ag]):null,o=t[ap]?await at(t[ap]):null,l={},c=t[ag]&&!s&&(t[ag][bf]||t[ag])||t[ap]&&!o&&(t[ap][bf]||t[ap])
if(c){Za[ak](bm+t[am]+": no file "+e(c)+ck+u+cc)
continue}if(s&&(ut[s[ai]]||bu===s[af])){Za[ak](bm+s[ai]+" is dead ("+t[am]+bT+u+cc)
continue}const d=bq===t[am]?x[bl](t[ag]?.[bf])&&_t(r,s):_t(r,s)||aB===t[am]&&s&&yt(s)&&k
if(d!==k||bq!==t[am])if(d)Za[ak](bm+s[ai]+bZ+d+ck+t[am]+bT+u+cc)
else{if(aB===t[am]&&s&&o){const e=(s[bG]||[])[ad](e=>e),n=Ba(o,ap)
e[aE](e=>Ra(e,o))||(l[bG]=[...e,n]),t.primary&&(l[ao]=n),bz===s[af]&&bz===i.base[M(s)]?.[2]&&(l[af]=bh)
const a=(o.roster||[])[ad](e=>e),r=e=>Ra(e.member,s)
a[aE](r)||(await o[aF]({roster:[...a,{member:Ba(s,ag)}]}),tt++),Za[ak](s[ai]+" joins "+o[ai])}else if("leaves_faction"===t[am]&&s&&o){const e=e=>Ra(e,o)
l[bG]=(s[bG]||[])[ad](t=>!e(t)),e(s[ao])&&(l[ao]=null)
const t=(o.roster||[])[ad](e=>e&&!Ra(e.member,s))
t[ab]!==(o.roster||[])[ad](e=>e)[ab]&&(await o[aF]({roster:t}),tt++),Za[ak](s[ai]+" leaves "+o[ai])}else if([c8,bz,bu][ac](t[am])&&s)bu===t[am]&&(l[af]=bu),Za[ak](s[ai]+bZ+t[am])
else{if(cd===t[am]&&o&&!oa[ac](o[az])){await o[aF]({status:t[dc]||bS}),tt++,Za[ak](o[ai]+bZ+(t[dc]||bS))
continue}if(db===t[am]&&s&&t[cQ]){const e=await nt(t[cQ])
if(e){const i=(s[bW]||[])[aq](),o=t=>t&&Ra(t[cQ],e),c=i[bg](o),d=c<0?{person:Ba(e,ag),bond:"",status:aY,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][cT]||[])[aq]()}
d[aT]=e[ai]
for(const e of["trust","affection","respect","fear",cE])aK==typeof t[e]&&(d[e]=n("fear"===e||cE===e?0:-5,a(5,t[e])))
t[db]&&(d[db]=t[db]),t[cS]&&(d[cS]=t[cS]),d[cT]=p(d[cT],cj+(Ke.get(r[ai])||D)+bJ+u),c<0?i[ak](d):i[c]=d,l[bW]=i,Za[ak](s[ai]+" now sees "+e[ai]+" as "+(t[db]||dd))}}else if(b8===t[am]&&o&&t[dm]&&t.stance){const e=await at(t[dm])
if(e){const n=(e.relations||[])[aq](),a=n[bg](e=>e&&Ra(e[ap],o)),s={...a<0?{}:n[a],faction:Ba(o,ap),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[ak](s):n[a]=s,await e[aF]({relations:n}),tt++,Za[ak](e[ai]+" is now "+t.stance[aD]("_",bZ)+" toward "+o[ai])
continue}}else if((cF===t[am]||"loses_item"===t[am])&&s&&t[bK]){const n=e=>e&&(e[aj]&&t[bK][aj]?e[aj]===t[bK][aj]:(e[bf]||e)===(t[bK][bf]||t[bK])),a=(s[a$]||[])[aq](),i=a[aE](e=>n(e[bK])),r=e(t[bK][bf]||t[bK])[aD](/-/g,bZ)
if(cF===t[am]){i||(l[a$]=a[aO]([{item:t[bK],quantity:1,key:e(t[bK][bf]||t[bK][aj]||bK)}]))
const o={...s[aM]||{}}
b1!==t[dp]||n(o[b1])||(l[aM]={...o,...l[aM]||{},weapon:t[bK]}),bN!==t[dp]||n(o[bN])||(l[aM]={...o,...l[aM]||{},offhand:t[bK]}),"accessory"!==t[dp]||(o[aP]||[])[aE](n)||(l[aM]={...o,...l[aM]||{},accessories:(o[aP]||[])[aO]([t[bK]])}),Object[cA](l)[ab]&&Za[ak](s[ai]+" now has the "+r+(t[dp]&&"carried"!==t[dp]?ck+t[dp]+cc:""))}else if(i){l[a$]=a[ad](e=>!n(e[bK]))
const e={...s[aM]||{}}
let t=!1
n(e[b1])&&(e[b1]=null,t=!0),n(e[bN])&&(e[bN]=null,t=!0),(e[aP]||[])[aE](n)&&(e[aP]=(e[aP]||[])[ad](e=>!n(e)),t=!0),t&&(l[aM]=e),Za[ak](s[ai]+" no longer has the "+r)}}else if(cD===t[am]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[bo](e=>e.kit_name===t.fruit),r=o||await nt(t[cQ]),c=s&&s[aA]||[],d=e&&r&&!(s&&(s[bv]||[])[aE](e=>/-no-mi/[bl](e&&(e[bf]||e[bP]))))&&(i?ci===i.state&&M(i[ap]||i[ag])===r[au]&&(r[b2]||[])[aE](e=>e.id===i.id):bu===r.vital_status||/: dead\b/[bl](r[cu]||""))
d&&s&&(l[bv]=[...s[bv]||[],e],l[aA]=[...c,...(t.moves||[])[ad](e=>!c[aE](t=>M(t[al])===M(e[al])))]),d&&i&&(await r[aF]({resource_devil_fruits:r[b2][ad](e=>e.id!==i.id)}),await n[aF]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),tt+=2),Za[ak]((s?s[ai]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bq===t[am]&&s){const n=lt[aE](t=>e(t)[aN]()===e(s[ai])[aN]()),a=s[bb]||1
if(!n&&t[bb]>a){l[bb]=t[bb],Ya[ak](s[ai])
const e=t[bb]-a
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bw]]??10)),s[a7]>=s[a6]&&(l[a7]=s[a7]+e*(bA===s[bw]?8:4)),l[cg]=[...s[cg]||[],{kind:bb,label:"Canon: "+u+": level "+a+" -> "+t[bb]}]}if(!n&&t.moves?.[ab]){const n=e=>e&&(e[aj]||e[au]||e[bf]||e[bP]),a=(e,t)=>e&&t&&(e[aj]&&t[aj]&&e[aj]===t[aj]||e[bf]&&t[bf]&&e[bf]===t[bf]),i=(s[aA]||[]).map(e=>({...e})),r=[],o=[...s[bv]||[]],c=await game.files("Technique").getMany(t.moves.map(e=>e&&e[al]||""))
for(const[l,d]of t.moves[aL]()){if(!d||!d[al]||i[aE](e=>a(e[al],d[al])))continue
if(!c[l]){Za[ak]("Technique "+e(d[al][bf]||"?")+" is gone: "+s[ai]+" did not learn it ("+u+cc)
continue}const t={technique:d[al],core_power:d[ax]||1,ultimate_slot:d[ay]||0},h=d[bX]?i[bg](e=>a(e[al],d[bX])):-1
if(d[bX]&&h<0)Za[ak](s[ai]+bJ+e(d[bX][bf]||n(d[bX]))+" is not on the sheet, so "+e(d[al][bf]||n(d[al]))+" was not added ("+u+cc)
else{h>=0?i[h]=t:i[ak](t),r[ak](e(d[al][bf]||n(d[al]))[aD](/-/g,bZ))
for(const t of c[l][bv]||[])/^(armament|observation|conquerors)-haki$/[bl](e(t&&(t[bf]||t[bP])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bf]||n[bP]))===e(t[bf]||t[bP]))&&o[ak](t)}}o[ab]>(s[bv]||[])[ab]&&(l[bv]=o),r[ab]&&(l[aA]=i,l[bb]||Ya[ak](s[ai]),Za[ak](s[ai]+" learns "+r[a0](bT)))}const i=[df,"grunt",bH,"officer","boss","saga-boss","legend"]
t[aQ]&&i[a1](t[aQ])>i[a1](s[aQ]||df)&&(l[aQ]=t[aQ]),Object[cA](l)[ab]&&Za[ak](s[ai]+" grows"+(l[bb]?" to level "+l[bb]:"")+(l[aQ]?ck+l[aQ]+cc:""))}}if(s&&Object[cA](l)[ab]&&(await s[aF](l),tt++,l[af]||ao in l)){const e=Tt[M(s)]||[i.base[M(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[M(s)]?.[2]||bh,ao in l&&(e[3]=l[ao]?.[bf]||""),Tt[M(s)]=e}}}await r[aF]({world_changes_applied:!0}),tt++,Za[ab]&&Za[ak]("("+u+cc)}const es=[]
for(const e of s(Ya)){if(es[ab]||Ha||Ua>1||!de(40)||tt+2>28||oe()){es[ak](e)
continue}const t=await nt(e)
if(!t)continue
const n={$type:ag,name:t[ai]}
for(const e of[bb,bw,aV,bB,aA,"flaws","hp",a7,"race_mods","stat_mods",dq,"innate"])n[e]=t[e]
const{sheet:a}=K(JSON.parse(JSON[aC](n)),t[bb]||1,t[bw],await Q(game,n)),s={}
for(const e of[aV,bB,aA,t.hp>=t.max_hp&&"hp",t[a7]>=t[a6]&&a7])null!=a[e]&&(s[e]=a[e])
Object[cA](s)[ab]&&(await t[aF](s),tt++),Ua++}let ts=null
try{const e=de(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,D)-1)/365)
e&&t>(e.current_year||1522)&&tt<28&&(await e[aF]({current_year:t}),tt++,ts=t)}catch(e){}let ns=-1
for(let e=0;e<xn[ab];e++)if(On(e)&&xn[e][1]>D){ns=e
break}const as=[]
for(let e=0;e<xn[ab]&&as[ab]<5;e++)On(e)&&xn[e][1]>D&&as[ak]({name:xn[e][0],day:xn[e][1],days_remaining:xn[e][1]-D})
const ss=Ae(dg),is=Ae(cG),rs=[...s(ss[aO](Aa))],os=[...s(is[aO]([...Ve][ad](e=>Ia(Qe.get(e))[ab])))],ls=[...s(Ae(cH)[aO](Ue.map(e=>e[ai])))],cs=[],ds=13-Jn[ab]-m(bp,Va)[ab]-m(bc,es)[ab]>0
let us=0
for(const t of ls){const n=de(6)&&tt+3<=28
if(ds&&m(cH,cs[aO]([t]))[ab]<2&&(!n||us>=2||oe())){cs[ak](t)
continue}if(!n){Za[ak]("Not remembered at its place: "+t)
continue}const a=Ue[bo](e=>e[ai]===t)||(await et([t]))[0],s=a&&ah===(He.get(t)||a[az])&&e(a[bi]||"").trim()?Ot(a):"",i=a&&a[av]&&av===a[av][a9]?a[av]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&de(1)?await e(i):null)}catch(e){r=null}const o=r&&W(r,cj+(Ke.get(t)||a[aS]||D)+bJ+e(a[bi]).trim(),"world")
try{o&&(await r[aF](o),tt++,us++,(dt.printed||=[])[ak](l(o[bO][o[bO][ab]-1])))}catch(e){}}const hs=[],fs=[]
let ps=!1
for(const e of[...dt[cY]||[],...Ue.map(e=>[Ot(e),e[bi].trim()])])It(e[0])?dt[cY]?.[ac](e)&&fs[ak](e):hs[ab]<5?hs[ak](e[1]):(fs[ak](e),ps=!0)
if((fs[ab]||dt[cY])&&(dt[cY]=fs),de(7)&&tt+3<=28){const e=await d(game,!1),t=e?.[ch]?.News
if(t?.[ab]){Object[cA](z)[ab]||await F(game)
const n=e=>{const t=Nt(A(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[bl](t)?"dawn-island":t},a=!ye||["ship","ship-compartment"][ac](ue[bM][cy]?.[a9]),s=ve||(a?V:ye),i=e.jobs?.[cr],r=ve&&ue[cJ].to?n(ve)!==n(ue[cJ].to):a&&(i?.started||i?.left)
let o=s
const l=t[ad](({t:e,i:t})=>!(r||!(!s||Array[bU](t)&&t[aE](e=>n(e)===n(s))))||!hs[ac](e)&&(hs[ab]>=5?(o="",!0):(hs[ak](e),!1)))
l[ab]!==t[ab]&&(await f(game,"News",l[ab]?l:null),tt++),dt.calendarNewsFrom=l[ab]?o:""}}let ms=[],gs=[]
if(rs[ab]||os[ab]){const t=13-Jn[ab]-m(bp,Va)[ab]-m(bc,es)[ab]-(cs[ab]?1:0)
if((Ha>=2||Wa[ab]>=2||Ua||!de(4)||oe())&&m(dg,rs)[ab]+m(cG,os)[ab]<=t)ms=rs,gs=os
else{let t=0
const s=n(0,a(8,96-le-3)),i=rs[ad](e=>Qe.has(e)||t++<s)
ms=rs[ad](e=>!i[ac](e))
const r=await et(i),o=dt.at||={},l=dt.off||=[]
i[br]((t,n)=>{for(const a of Ia(r[n])){const n=M(a[ag]),s=dn(t)
!n||zt(a[ag])||Ft[t]?.[aI][ac](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],on[ak](e(a[ag][bf]||n)+bJ+a.to))}})
for(const e of os)l[ac](e)||l[ak](e)}}Object[cA](Tt)[ab]&&(dt.states=Tt),Object[cA](Dt)[ab]&&(dt[c7]=Dt)
const ws=s(dt[bE]||[])
for(const e of Ve){for(const[t,n]of Object[aL](i.needs))n[ac](Re(e))&&ws.add(o[t][0])
const t=dt.off||=[]
Dt[e]&&!t[ac](e)&&t[ak](e)}for(const e of ws)[ah,ar][ac](He.get(e)||Qe.get(e)?.[az])&&ws[aZ](e);(dt[bE]||ws[b4])&&(dt[bE]=[...ws])
const ys=[...Le,...We],vs=!!dt.thin
let bs=ps||Qt[b4]||ys[ab]||ms[ab]||gs[ab]||Yn||Tn[ab]||Hn||Kn||Va[ab]||es[ab]||_a[ab]||za[ab],_s=tt||Je[ab]||!U&&(Zn!=hn||Un!=wn)||hs[ab]||on[ab]||ms[ab]<ss[ab]||gs[ab]<is[ab]||oe()
const ks=!H&&!U&&(se||Be[ab]||dt[cZ])
delete dt[cZ]
let $s=!1
if(ks&&bs)dt[cZ]=1
else if(ks){const e=Object[cA](Et)[ad](e=>!Kt[aE](t=>t[bV]===e)&&!Xe.has(e))
for(let t=0;t<e[ab]&&Kt[ab]<3;){const n=e[aq](t,t+(3-Kt[ab]))
if(t+=n[ab],!de(2+n[ad](e=>!Qe.has(e))[ab])||oe()){bs=dt[cZ]=1,$s=!0,vs||(_s=1)
break}en=1
const a=await et(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[aX,aY][ac](st(s))?(await rn(s,null,!1,2),Et[t]||(_s=1)):(delete Et[t],Vt(),_s=1)}if(en=0,Qt[b4]){bs=dt[cZ]=1,$s=!0,vs||(_s=1)
break}}}(dt[cP]||Object[cA](Ft)[ab])&&(dt[cP]=Ft),(dt.local||Jt[b4])&&(dt.local=[...Jt])
for(const[e,[,t]]of Object[aL](Gt))(dt.at?.[e]?.[1]>=t||Tt[e]?.[1]>t)&&delete Gt[e]
Object[cA](Gt)[ab]&&(dt.passengers=Gt),(dt.wait||Jt[b4]||Zt[b4]||ws[b4])&&(dt.wait=[...s([...Zt,...ws,...Jt])],dt.review=Et),bs||U||(dt.calendarDay=D),$s||bs&&!_s?dt.thin=1:delete dt.thin
const xs=Ln[ad]((e,t)=>t<8||e[aT][aG]("[MOV]")),Ss=[...xs,...Wn[aq](0,12)].map(e=>e[aT]),js=(e,t,n=e=>e[bV])=>{const a=Kt[ad](t).map(n)
return a[ab]?bT+e+bJ+JSON[aC](a):""},qs=e=>!e[aR]&&Xt.get(e[bV]),Cs=Kt[ab]?"Run Next Canon Event with reviewed: "+JSON[aC](Kt.map(e=>e.reviewed))+js("happened",qs)+js(c7,e=>!e[aR]&&!qs(e),e=>({event:e[bV],outcome:_}))+js(ar,e=>e[aR])+b3:Ss[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Ss.map(e=>JSON[aC](e))[a0](bT)+b3:null,Ns=!bs&&we,Os=Ns&&!Wn[aE](e=>e.day<=D),Ms=Kt[ab]||Ln[ab]||Wn[ab],Is=dt.asked===pe
!Os||Ms&&!Is&&dt.sail!==pe?Ns&&(dt.asked=pe,dt.ask=Cs):(dt.sail=pe,delete dt.asked,delete dt.ask)
const As=Os&&Ms&&dt.sail===pe,Ts=Ns&&(As||Is||/^ship/[bl](ue[bM]?.[cy]?.[a9]))?"Run Sail with progress true.":null
JSON[aC](dt)!==At&&await f(game,cN,dt)
const Es=e=>game.currentState.update({trackers:{[b]:e}})
let Ds=null,Ws=!1
const zs=m(bp,Va)[aO](m(bc,es),m(cH,cs))[aO](m(dg,ms),m(cG,gs)),Fs=e=>({text:E(e,160),state:ci})
if(U){if(Ne&&wa||zs[a0]("\n")!==Ie[ad](e=>w[bl](e))[a0]("\n")){const t=(Ne&&Ne[bQ]||[])[ad](e=>!(a4===e.kind&&bF===e[b5])).map(t=>a4===t.kind&&a5===t[b5]?{...t,items:(t.items||[])[ad](t=>!w[bl](e(t[a_]||"")))[aO](zs.map(Fs))[aq](0,16)}:t)
zs[ab]&&!t[aE](e=>a4===e.kind&&a5===e[b5])&&t[ak]({kind:a4,label:a5,hidden:!0,items:zs.map(Fs)}),await Es({lasts:c6,fields:ga[ab]?t[aO]([{kind:a4,label:bF,hidden:!0,items:ga}]):t})}}else{const e=Oe(bD,a_),t=null!=ae?"Turn "+ae:e?e[a_]:"Not yet run"
let a,s,i,r
if(ns>=0){const[e,t,o]=xn[ns]
Ds={name:e,day:t,days_remaining:n(0,t-D),place:o?I(o):null,causes:R(Nn[ns])}
const l=o&&!($n.has(e)&&!H)
a=e,s=Ds[dh],i=ne||(ct?l?bL+t+". It waits for the crew at "+I(o)+" until that day, then check its causes.":bL+t+". It happens when its causes hold, not by date.":bL+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Nn[ns]},fields:[{kind:a_,label:c$,text:cj+t}]}]}else a=Hn||Kn?"Reading the calendar":"None left in the calendar",s=0,i=ne||(Hn||Kn?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:c6,fields:[{kind:a_,label:cz,text:E(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aK},{kind:a_,label:"Timing",text:E(i,160)},{kind:b6,label:"Canon event file",each:[{kind:a_,label:c$,text:"Unknown"}],entries:e},{kind:a_,label:bD,text:E(t,160)},{kind:a4,label:a5,hidden:!0,items:["scan: "+Vn,"ahead: "+Un,"start: "+qt][aO](Jn.map(e=>cl+e))[aO](zs)[aq](0,16).map(Fs)},...Da[b4]?[{kind:a4,label:cv,hidden:!0,items:[...Da][aq](-16).map(e=>({text:e,state:"done"}))}]:[],...ga[ab]?[{kind:a4,label:bF,hidden:!0,items:ga}]:[]]})
try{await Es(o(r))}catch(e){await Es(o(r.map(e=>({...e,ref:{name:e.ref[aT]}}))))}Ws=!0}const Ps=kt.map(e=>c_+e)
hs[ab]&&Ps[ak]("Give the news in one brief News Coo delivery. Leave the crew free to respond."),Kt[ab]&&Ps[ak](c_+Kt.map(e=>e[bV]+(e[aR]?" cannot happen off-screen: "+e[aR]+". Rule it diverged unless played.":Xt.has(e[bV])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+$:" happens off-screen unless played: its people are free."+$)+(e[dd][0]?bZ+E(e[dd][0],210)[aD](/[^.…]$/,"$&."):""))[a0](bZ)),Ze[ab]&&Ps[ak]("Not changed: "+Ze[a0](bk)+". A settled canon event keeps its ruling."),Ge[ab]&&Ps[ak]("No World Event file is called: "+Ge[a0](bk)+". Use the exact names from due_now, behind_you or upcoming.")
const Rs=ba[ad](e=>"era"===e.kind).map(e=>e.form),Bs=ba[ad](e=>"era"!==e.kind).map(e=>e.form)
Rs[ab]&&Ps[ak]("New lasting looks opened: "+Rs[a0](bT)+". Run Transform with the character and that form the next time they are in a scene."),Bs[ab]&&Ps[ak]("Forms now Ready: "+Bs[a0](bT)+b3),ts&&Ps[ak]("A new year began: it is now "+ts+". Every age rose by the World Clock."),Za[ab]&&Ps[ak]("The world changed: "+Za[a0](bk)+". Tell the player only what their character would hear."),Wa[ab]&&Ps[ak]("Canon items changed hands: "+Wa[a0](bk)+b3),Qt[b4]&&Ps[ak]("World changes are waiting, so "+Qt[b4]+" canon event(s) wait for the next run."),ka[ab]&&Ps[ak]("If it took place in play, name it in happened: "+ka[a0](bk)+b3),Bn[aE](e=>e.tell)?Ps[ak]("Happening on this island now: "+Bn[ad](e=>e.tell).map(e=>e[aT])[a0](bk)+". Bring it into the scene and let the crew act. Rule it happened or diverged in the reply that ends that scene."):Bn[ab]&&Ps[ak]("Still open on this island: "+Bn.map(e=>e[aT])[a0](bk)+". Rule it in the reply that ends its scene."),la[ab]&&Ps[ak]("Factions changed: "+la[a0](bk)+b3),ha[ab]&&Ps[ak]("Danger on this island: "+ha[a0](bk)+". Put it in a scene during this stay."),fa[ab]&&Ps[ak]("Danger in these waters: "+fa[a0](bk)+". Sail rolls for it each leg; in port it is rumor and news."),pa[ab]&&Ps[ak]("World danger: "+pa[a0](bk)+". Use it in news and rumor."),va[ab]&&Ps[ak]("Weather now: "+va[a0](bk)+". Read its World Event and play its rough seas on every voyage while it lasts."),As?Ps[ak]("The port check is done. Open rulings wait for the next calendar check."):Ln[ab]&&Ps[ak](Ln[ab]+" canon event(s) are due without the crew and need a ruling: happened if it took place off-screen, diverged if it cannot happen as things stand. An event with causes happens only if each cause still holds."),Wn[ab]&&!As&&Ps[ak](Wn[ab]+" event(s) of the stay just left need a ruling: happened if played, diverged if they can no longer happen. One whose canon day has not come may wait."),Ps[ak](U?Wn[ab]?"":"Nothing of that stay is left open; the rest of "+(Z||"the saga")+" comes due by date.":Ds?"Next: "+Ds[aT]+" (canon day "+Ds.day+bT+Ds[dh]+" days by the calendar).":Kn||Hn?"Still reading the calendar.":"No canon event is still to come.")
const Ls={reviewed:ys[ab]?ee:null,instead:ys[ad](e=>e[b0]).map(e=>({event:e[aT],outcome:e[b0],updates:e.updates})),happened:ys[ad](e=>ah===e.to).map(e=>e[aT]),diverged:ys[ad](e=>ar===e.to&&!e[b0]).map(e=>e[aT])},Js=Object[aL]({...ie,...Ls})[ad](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bU](e)&&!e[ab])).map(([e,t])=>e+bJ+JSON[aC](t))
return{tell_them:Ps[ad](Boolean)[a0](bZ),...Kt[ab]?{review:Kt}:{},next_call:As?Ts:Kt[ab]?Cs+" If all rulings must wait, stop without calling again.":Cs||Ts,run_again:bs&&_s?"Run Next Canon Event again with "+(Js[ab]?Js[a0](bT):"no input")+b3:null,next:Ds,upcoming:as,on_straw_hats_path:ct,due_now:xs,weather_now:va,behind_you:Wn[aq](0,12),behind_more:n(0,Wn[ab]-12),marked:Je,news:hs,due_here:Bn.map(e=>({name:e[aT],day:e.day})),dangers:ha[ab]||fa[ab]||pa[ab]?{here:ha,at_sea:fa,world:pa}:null,factions_changed:la,forms_opened:ba.map(e=>e.form),items_moved:Wa,world_changes:Za,moved:on[aq](0,12),tracker_written:Ws}})})
const G=e=>null==e?null:by==typeof e?e:e[aj]||e[bf]||null,Z=(e,t)=>(e?.innate?.[bB]||[])[ad](e=>{return a=t,G((n=e)[bI])===G(a[bI])&&(n[aw]||"")===(a[aw]||"")
var n,a})[bj]((e,t)=>e+(t.rank||1),0),V=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[b9]||0):0,H=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},U=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aO](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>G(t.flaw)===G(n.flaw)&&((t[aw]||"")===(n[aw]||"")||!(t[aw]&&n[aw])&&new Set(e[ad](e=>G(e.flaw)===G(t.flaw)&&e[aw]).map(e=>e[aw]))[b4]<2))(s,e,n))?0:V(t,Math.max(1,n.rank||1),0)}
function K(e,t,s,i){const r=JSON.parse(JSON[aC](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[by==typeof t?t:t[aj]]||n[by==typeof t?t:t[bf]]||null},c=e=>l(i[bI],e),d=e=>l(i[al],e),u=r[bb]||1,h=r[bw]||"normal",f=n(1,a(30,t)),p=s||h,m={name:r[aT],old_level:u,new_level:f,old_type:h,new_type:p,refused:[]}
r[bb]=f,r[bw]=p
const g=e=>{const t=d(e[al])
return t?(t.technique_level||0)-(t[ax]||0):null},w=e=>{const t=g(e)
return null==t?null:e[ax]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bI])
if(!e)return null
t+=V(e,n(1,a.rank||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[al])
return Boolean(t)&&("none"===t.core||t.mode&&al!==t.mode)},b=e=>{const t=d(e[al])
if(v(e))return e[ax]
const n=y(t)
return null!=n?n:a(23,t&&aK==typeof t[cm]?t[cm]:23)}
if((()=>{for(const e of r[aA]||[]){const t=y(d(e[al]))
null!=t&&(e[ax]=t)}})(),o){for(const e of r[aA]||[]){const t=g(e)
if(null==t){m[c0][ak]("no Technique file for a row")
continue}const n=(e[ay]||0)>0?f+3:f,s=a(b(e),n-t)
s>e[ax]&&(e[ax]=s)}return{sheet:r,report:m}}const _=25+3*(f-1),k=f+7,$=(r.flaws||[])[bj]((e,t)=>{return e+U(r,(n=t.flaw,l(i.flaw,n)||(r[dq]||[])[bo](e=>G(e.flaw)===G(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=f,(bA===(t=p)?25+7*(e-1):[bH,co,cp][ac](t)?10+3*(e-1):20+6*(e-1))+a(f+7,$)+j
var e,t},C=()=>(r[bB]||[])[bj]((e,t)=>e+V(c(t[bI])||{},t.rank,Z(r,t)),0),N=(e,t=r[bB])=>(t||[])[bj]((t,a)=>t+((c(a[bI])||{}).stat_adjustments||[])[ad](t=>t.stat===e)[bj]((e,t)=>e+t.initial+n(0,a.rank-1)*t.per_rank,0),0),O=()=>r[aA]||[],M=["strength","agility","mind","spirit","guts"],I={...r[aV]||{}},A=M[bj]((e,t)=>e+(I[t]||0),0)
if(A>_)m[c0][ak]("attributes over budget ("+A+"/"+_+"): unchanged")
else if(A>0){const e={}
for(const t of M)e[t]=(I[t]||0)/A
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-M[bj]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ad](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||M[a1](t)-M[a1](n)),I[n[0]]++,t--}r[aV]=I}for(let e=!0;e;){e=!1
const t=(r[bB]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k.rank-e.k.rank||e.i-t.i)
for(const{k:n}of t){const t=c(n[bI])
t&&!["boost-only","weaken-only"][ac](t.availability)&&(n.rank+Z(r,n)+1>H(t,f)||(t[b9]||0)<=0||q()-C()<t[b9]||(n.rank++,e=!0))}}const T=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bA===t?l+2+(e-1):[bH,"swarm",cp][ac](t)?6+2*s+3*i+3*r+4*o:co===t?3+s+2*n(0,e-5):l})(f,p)+N("technique_points")-O()[bj]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[ay]>0?n(0,a-(5*t[ay]+3)):a)},0),E=()=>O()[ad](e=>!(e[ay]>0||null==w(e)||v(e))),D=(e,t)=>e[ax]+1<=b(e)&&w(e)+1<=t
for(;;){const e=E()[ad](e=>w(e)<f&&D(e,f))
if(!e[ab]||T()<1)break
e.sort((e,t)=>w(e)-w(t)||O()[a1](e)-O()[a1](t)),e[0][ax]++}const W=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[aq](0,2).map(e=>e.r)
for(let e=!0;e&&T()>=1;){e=!1
for(const t of W)T()>=1&&D(t,f+3)&&(t[ax]++,e=!0)}for(const e of O()[ad](e=>e[ay]>0&&null!=w(e)))for(;D(e,f+3)&&!((w(e)+1>5*e[ay]+3?1:0)>T());)e[ax]++
T()<0&&m[c0][ak]("technique points overspent before build-up ("+T()+cc)
for(const e of O()){const t=w(e)
null!=t&&t>f+3&&m[c0][ak]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},F=t=>N(t)-N(t,e[bB]||[]),P=r[aV]||{},R=co===p?15:Math.ceil((50+5*P.strength+10*P.guts+10*f+(z[dr]||0)+F(dr))*(bA===p?2:[bH,cp][ac](p)?.5:1))+S("healthBonus"),B=(8+2*P.spirit+2*P.mind+4*f+(z[a6]||0)+F(a6))*(bA===p?2:1)+S("staminaBonus")
return aK==typeof e.hp&&(r.hp=R),aK==typeof e[a7]&&(r[a7]=B),m.attributes_left=_-M[bj]((e,t)=>e+((r[aV]||{})[t]||0),0),m.skill_left=q()-C(),m.technique_left=T(),m.ultimate_slots_empty=n(0,a(4,Math.floor(f/5))-O()[ad](e=>e[ay]>0)[ab]),m.max_hp=R,m[a6]=B,{sheet:r,report:m}}async function Q(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][aj]||e[t][bf]))[ad](Boolean),n=t(e[aA],al),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[br]((e,t)=>{e&&(i[al][n[t]]=e)})
const r=a[aW](e=>e&&"boost"===e.core?t(e.skill_grants,bI):[]),o=[...s(t(e[bB],bI)[aO](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[br]((e,t)=>{e&&(i[bI][o[t]]=e)}),i}
