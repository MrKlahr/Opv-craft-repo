// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="includes",ad="filter",af="operationAvailability",ag="resolved",ah="character",aj="$name",ak="referenceId",al="primaryFaction",am="change",ao="technique",ap="push",aq="faction",ar="diverged",au="slice",av="$referenceId",aw="location",ax="specialization",ay="core_power",az="ultimate_slot",aA="status",aB="techniques",aC="joins_faction",aD="stringify",aE="some",aF="replace",aG="start_day",aH="update",aI="startsWith",aJ="people",aK="goes_to",aL="concat",aM="number",aN="entries",aO="equipped",aP="toLowerCase",aQ="available",aR="accessories",aS="threat_rank",aT="cannot_be_there",aU="last_fired_day",aV="name",aW=". Run Do First for the exact update().",aX="attributes",aY="flatMap",aZ="scheduled",a$="active",a_="delete",a0="inventory",a1="text",a2="indexOf",a3="next_occurrence",a4="paradise",a5="list",a6="Calendar",a7="captured",a8="max_stamina",a9="stamina",bb="string",bc="grand line",bd="fileTypeSlug",bf="test",bg="factionTies",bh="level",bi="spend: ",bj="slug",bk="trackers",bl="findIndex",bm="headline",bo="reduce",bp="Not applied: ",bq="join",br="find",bu="chg: ",bv="forEach",bw="sources",bx="npc_type",by="values",bz="master",bA="skills",bB="quantity",bC="Last world update turn",bD="dead",bE="uncertain",bF="result",bG="Dangers",bH="soldier",bI="skill",bJ=": ",bK="grows",bL="item",bM="Canon day ",bN="place",bO="offhand",bP="remembered",bQ="$slug",bR="fields",bS="new world",bT="disbanded",bU=", ",bV="isArray",bW="event",bX="relationships",bY="replaces",bZ="Next canon event",b$="rank",b_=" ",b0="split",b1=".",b2="Not established",b3="world_changes_applied",b4="weapon",b5="resource_devil_fruits",b6="size",b7="label",b8="records",b9="Player faction",cb="faction_stance",cc="upgrade_cost",cd=")",cf="faction_falls",cg="cactus-island",ch="advancement_history",ci="marks",cj="open",ck="keys",cl="Day ",cm=" (",co="wait: ",cp="maximum_core_power",cq="flunky",cr="summon",cu="causes",cv="Sail voyage",cw="situation",cx="Items moved",cy="|",cz="remembered_older",cA="file",cB="Event",cC=" → ",cD="not_formed",cE="eats_fruit",cF="obligation",cG="gains_item",cH="off: ",cI="mem: ",cJ="currentState",cK="travel",cL="Quest log",cM="island",cN="east-blue",cO="updates",cP="Where now",cQ="played",cR="conflicts",cS="person",cT="Character",cU="current",cV="history",cW="scale",cX="due",cY="until",cZ="threat_level",c$="edition",c_="Canon day",c0="GM only. ",c1="refused",c2="-",c3="start",c4="Location",c5=" at ",c6="Deckhand",c7="game",c8="instead",c9="defeated",db="threatLevel",dc="bond",dd="faction_status",df="changed",dg=" is now ",dh="civilian",di="go: ",dj="days_remaining",dk="isPlayer",dl="is dead",dm="Dormant",dp="ended_by",dq="other_faction",dr="equip",du="flaw_files",dv="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,b_).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[aD](a))},h=(game,e)=>u(game,ci,e),f=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[ci]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aH]({[e]:s})}(game,ci,e,t)
function p(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=n[0]+"; "+n[1]
n=[e[ab]>600?e[au](0,599).trimEnd()+"…":e,...n[au](2)]}return n}const m=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cy+s)[ab]>160?(n[ap](e+a),a=s):a=a?a+cy+s:s
return a&&n[ap](e+a),n},g=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],w=/^(chg|spend|mem|go|off): /,y=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),v=g.slice(1,5),b="Next canon event",_="what changed",k="travels with the player",$=" Write what happened in outcome.",x=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,S=[["[MOV] Z resigns — the Neo Marines form",300],["[MOV] Gran Tesoro opens",320],["[MOV] Buena Festa announces the Pirates Festival",340]],j=[["Grand Line Storm Season",43,53,"grand line"]],q={Igaram:"Mr. 8"},C=[["[EB] 35 - Loguetown — the town of the beginning and the end",35,[["Sandai Kitetsu","Ipponmatsu","Zoro"],["Yubashiri","Ipponmatsu","Zoro"]],!1],["[PAR] 43 - Whisky Peak ambush",43,[["Eternal Pose — Alabasta","Igaram","Nami"]],!1],["[PAR] 50 - Arrival at Alabasta",50,[["Vivre Card","Ace","Luffy"]],!1],["[W7] 66 - CP9 battles — the crew fights the assassins",66,[["Yubashiri","Zoro",null]],!1],["[TB] 91 - Ryuma — the samurai zombie with Brook's shadow",91,[["Shusui","Ryuma","Zoro"]],!1],["[SW] 125 - Ace falls",125,[["Vivre Card","Luffy",null]],!0],["[WAN] 950 - The raid on Onigashima",950,[["Enma","Tenguyama Hitetsu","Zoro"],["Shusui","Zoro",null]],!1]],N=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],O=e=>P(e),M=e=>e&&(e[ak]||e[av]),I=t=>e(t||"")[b0](c2).map(e=>e[au](0,1).toUpperCase()+e[au](1))[bq](b_),A=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[bf](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bf](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bf](t)?t[aF](/#[0-9a-f]+$/i,"")[b0](c2)[ad](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[bq](b_):e},E=(e,t)=>{const n=String(e??"")[aF](/\s+/g,b_).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},T=E,D=["place","island","sea","world"]
function F(e,t,n){const a="["+(D[ac](n)?n:bN)+"] "+String(t??"")[aF](/\s+/g,b_).trim()[au](0,180),s=(e[bP]||[])[au](),i=(e[cz]||[])[au]()
if(s[aL](i)[aE](e=>String(e)[aP]()===a[aP]()))return null
for(s[ap](a);s[ab]>8;)i[ap](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let W={}
async function z(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return W=t?JSON.parse(t[1]):{},W}const P=e=>String(e??"")[aP]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,c2)[aF](/^-|-$/g,""),R=e=>{const t=O(e)
return W[t]||t},L=e=>e&&Array[bV](e[cu])&&e[cu][ab]?e[cu].map(e=>({condition:e.condition||"",status:e[aA]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=R(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aI](n+c2)||a[ac](c2+n)||n[aI](a+c2))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ap]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ad](e=>e.last>=(n||0))
return r[br](t=>e[au](t[c3],t.last+1)[aE](e=>/arriv/i[bf](e[0])))||r[0]||i[i[ab]-1]}const J=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,Z=e=>[e[al],e[aq]][aL](e[bg]||[])[aE](e=>J[bf](e?.[bj]||(bb==typeof e?e[b0]("#")[0]:""))),G=e=>e&&e[bQ]&&e[av]?e[bQ]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,h=i[4*o+r%4],f=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(f<<h|f>>>32-h)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bq](""))[bq]("")}(e[av])[au](0,8):null,U={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Only on the Straw Hats' path. Default: the saga of the island."},island:{type:"string",optional:true,description:"Give the island when docked. Defaults to scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[by](t||{})[aE](e=>null!=e))return a
const s=JSON[aD](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+b1+i,o=game.currentTurn,l=await d(game,!0),c=l[ci]?.["Bare runs"],u=c?.t===o?c.s:{},h=u[e]===r,f="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(f)
return await l[aH]({marks:{...l[ci],"Bare runs":{t:o,s:{...u,[e]:r+(h?"!":"")}}}}),h?{...a,tell_them:f}:a}(game,"nextCanonEvent",c,async()=>{let{today:D,day:P,saga:J,island:V,leaving:H,left:K,happened:Q,diverged:Y,reviewed:te,instead:ne,timing:ae,world_update_turn:se,ms:ie}=c
const re=ie?20:null!=se?24:28,oe=ie?64:96,le=[D,P,V,J,H,K,Q,Y,ne,te,se].every(e=>null==e),ce={today:D??P,island:V,saga:J,leaving:H,left:K,world_update_turn:se},de=Date.now(),ue=()=>Date.now()-de>(ie||2e3)
let he=0,fe=0
const pe=e=>he+e+fe<=oe
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[av]||e[ak]
if(s)a.add(s)
else for(const s of Array[bV](e)?e:Object[by](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bV](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b6]}
game={currentState:e[cJ],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{he++
const s=await a.get(e,t)
return he+=n(s,t),s},getMany:async(e,t)=>{he+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)he+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const me=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bN]?.[cA]?.[ak]&&(await h(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,me))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=y(e.content,"json"),i=y(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||4!==t[ab]||4!==s(t.map(e=>e[2]))[b6]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||bb==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=g[aY](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const ge=await async function(game,e){const t=e[aJ][br](e=>e[dk]),n=U[t?.[cA]?.[ak]]
if(!n||e[cK]||e[bk][aE](e=>"Valor combat"===e[aV]))return null
const[a,s,i,r=c4]=n,o=(t,n)=>e[bk][br](e=>e[aV]===t)?.[bR][br](e=>e[b7]===n),l="Set the opening in "+a+c5+s+" with "+i+aW,c=o("Do first","Now")?.[a1],d="Place "+t[aV]+c5+s+" in "+a+aW,u=c===l||c===d,h="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bN]?.[cA]?.[ak]
if(!u&&(game.currentTurn>1||!o(cL,"Main quest")?.items?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a1]&&(!e.state||cj===e.state))))return null
if("Not set"!==o(cL,"Current season")?.[a1]||"No season planned."!==o("Episode","Question")?.[a1]||b2!==o(bZ,cB)?.[a1])return null
const f=await game.files(r).get(a)
if(!f)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bN]?.[cA]?.[ak]!==f[av]
if(p&&!h)return null
const m=e[aJ][br](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cA]?.[ak]),g=c6===i?null:await game.files("Character").get(i)
if(!g&&c6!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+b1}
const w=e[aJ][aE](e=>g?e[cA]?.[ak]===g[av]:e[aV]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[ap]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aJ,m[aV]),p&&b("set",bN,G(f)),!p&&w||b("add",aJ,{...g?{id:G(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aV]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:c7,fields:[{kind:a1,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+c5+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[aD]({edits:v})+cd}}(game,me)
if(ge)return ge
const we=!me[cK]&&me[bk][br](e=>"Sail confirmation"===e[aV]),ye=we?.[bR]?.[0]?.[a1],ve=/^Starting /[bf](ye)
if(we&&!ve&&(H||K||(Q||[])[aE](e=>/departure from/i[bf](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const be=ve&&!K&&null==se&&(H||Q||Y||ne||te)&&await(game=>u(game,"jobs",cv))(game),_e=be?.departure&&!be.started
_e&&(ce[cM]=V=be.port||V,ce.leaving=H=!0),H&&(ae=null)
const ke=me[bN]?.[aV]||"",$e=me[cK]?.from
V=A(V),o[aE](e=>e[2]&&e[2]===R(V||ke||$e))||await z(game)
const xe=me[bk],Se=/\d+/.exec(D??P??me.time?.day??/\bday\s+(\d+)/i.exec(me.time?.[b7]||me.time)?.[1])
if(!Se)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
ce.today=D=t(Se[0]),ae&&(ae=E(ae,150))
const je=e=>R(A(e)),qe=(e,t)=>!!e&&!!t&&(e===t||e[aI](t+c2)||t[aI](e+c2)),Ce=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aI](t[2]+c2))
V||=[H&&$e,ke,!ke&&$e][br](e=>e&&o[aE](t=>Ce(je(e),t)))||""
const Ne=xe[br](e=>"On Ship"===e[aV]),Oe=Ne?.[bR][br](e=>b8===e.kind&&"Current Sea"===e[b7]),Me=e(Oe?.[aN]?.[0]?.ref?.[aV]||""),Ie=Me[aP]()
if(!K&&J){const e=Ie[ac](bS),t=e||Ie[ac](bc)||Ie[ac](a4),n=(e,t,n)=>new Error("The crew is in "+Me+bJ+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cN===J&&t)throw n("the East Blue saga",a4,cN)
if(v[ac](J)&&e)throw n(J,"fish-man-island",J)}if(!J&&V){let e=1e9
for(const t of g)for(const n of r[t]||[])Ce(je(V),n)&&Math.abs(n[1]-D)<e&&(e=Math.abs(n[1]-D),J=t)}const Ae=xe[br](e=>bZ===e[aV]),Ee=(e,t=a5)=>Ae?.[bR][br](n=>n.kind===t&&n[b7]===e),Te=t=>(t?.items||[]).map(t=>e(t[a1]||"")),De=Te(Ee(a6)),Fe=e=>De[ad](t=>t[aI](e))[aY](t=>t[au](e[ab])[b0](cy))[ad](Boolean),We=s(Fe(bu)),ze=e=>(e?.world_changes||[])[ad](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aG]<=n&&(cf===t[am]&&i===a+"-pirates"&&t[aq]?.[bj]===i&&e[aG]===n||t[ah]?.[bj]===a&&(aC===t[am]&&t[aq]?.[bj]===s||aK===t[am]&&"crew"===t.to)))),Pe=e=>ze(e)[ad](t=>ar===ut(e)?Lt[e[aj]]&&bK===t[am]&&!x[bf](t[ah]?.[bj]):aK!==t[am]),Re=[],Le=t=>![_,""][ac](e(t.outcome||"")[aP]()[aF](/^\s+|[\s.!?]+$/g,"")),Be=s((ne||[])[ad](e=>e[bW]&&!Le(e)).map(e=>e[bW])),Je=[...(ne||[])[ad](e=>e[bW]&&Le(e)).map(e=>({name:e[bW],to:ar,result:T(e.outcome,400),updates:e[cO]||[]})),...(Q||[]).map(e=>({name:e,to:ag})),...(Y||[]).map(e=>({name:e,to:ar}))],Ze=await h(game,cP)||{},Ge=Ze[bD]||{},Ue=e=>o[bl](t=>t[0]===e),Ve=[],He=[],Ke=[],Qe=s(),Ye=new Map,Xe=[],et=new Map,tt=new Map,nt=s(),at=s(),st=async e=>{const t=[...s(e[ad](e=>!tt.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bv]((t,n)=>tt.set(t,e[n]||null))}return e.map(e=>tt.get(e)||null)},it=e=>e?.[cu]?.[aE](e=>e[aA]&&"intact"!==e[aA]),rt=[],ot=[]
let lt=0
const ct=e=>game.files("Character").get(e),dt=e=>game.files("Faction").get(e),ut=e=>Ye.get(e[aj])||e[aA],ht=async(e,t)=>{await e[aH]({status:ag,last_fired_day:t}),lt++,Ye.set(e[aj],ag),et.set(e[aj],t),nt.add(e[aj])},ft=async(e,t)=>nt[b6]>=16||lt>=(Vn?14:21)?(Un[ap](e[aj]),!1):await gn(e,t,!1,Vn?37:25)&&!await ht(e,t),pt=(e=>e[aJ][ad](e=>e[dk]).map(e=>({name:e[aV],referenceId:M(e[cA]),player:1}))[aL](e[bk][ad](e=>"Party"===e[aV])[aY](e=>e[bR]||[])[ad](e=>b8===e.kind&&b9!==e[b7])[aY](e=>(e[aN]||[]).map(e=>e.ref)[ad](Boolean))))(me),mt=pt.map(e=>e[aV])[ad](Boolean),gt=mt[aE](e=>x[bf](e)),wt=(e,t)=>{const n=M(e)||M(e?.[cA])
return n?n===M(t):O(e?.[aV])===t[bj]},yt=me[bk][aY](e=>/^(Split Party|Guests aboard)$/[bf](e[aV])&&e[bR]||[])[aY](e=>e[aN]||[]).map(e=>e.ref)[ad](Boolean),vt=e=>[...pt,...yt][aE](t=>wt(t,e)),bt=me[bk][br](e=>"Party"===e[aV])?.[bR]?.[br](e=>b9===e[b7])?.[aN]?.[0]?.ref,_t=bt&&!/^straw hat/i[bf](bt[aV])?await dt(M(bt)||M(bt[cA])||bt[aV]):null,kt=_t?.treasury_closed&&!me[aJ][aE](e=>e[dk]&&e[cA]&&M(e[cA])===M(_t.boss)),$t=e=>_t&&!kt&&e?.[al]&&wt(bt,e[al]),xt=Ze[cQ]=[...s([...Ze[cQ]||[],...!ie&&Q||[]])][au](-12)
xt[ab]||delete Ze[cQ]
const St=(e,t,n)=>Ge[e]||[t?.vital_status,t?.[af]][ac](bD)?dl:/^(captured|neutralized)$/[bf](t?.[af])&&t[af]!==i.base[M(n)]?.[2]?"is "+t[af]:n&&(vt(n)||$t(t))?k:"",jt=(e,t)=>{const n=t&&!un(e)[aE](e=>M(e)===M(t))&&St(t[aj],t,t)
return dl!==n&&xt[ac](e[aj])?"":n},qt=[],Ct=[]
for(const e of Be)qt[ap]("Not ruled: "+e+b1+$)
const Nt=Ee(cB,a1)?.[a1],Ot=e=>De[br](t=>t[aI](e+bJ))?.[au](e[ab]+2),Mt=Ot(c3),It=!Ae||!Nt||b2===Nt,At=/^\d+$/[bf](Mt)?t(Mt):It?D:0,Et=V||ke||$e||"",Tt=e=>{const t=R(e)
return"arlong-park"===t?"conomi-archipelago":t},Dt=e=>Tt(o[Ue(e[aj])]?.[2]||e[aw]?.[bj]||e[aw]?.[bQ]||e[aw]?.[aV]||(bb==typeof e[aw]?e[aw]:"")),Ft=[Et,ke][ad](Boolean).map(Tt),Wt=e=>Ft[aE](t=>qe(t,e)),zt=JSON[aD](Ze),Pt=Ze.states||{},Rt=Ze.review||{},Lt=Ze[c8]||{},Bt=s([...me[aJ].map(e=>e[cA]),...pt].map(M)[ad](Boolean)),Jt=e=>Bt.has(M(e))||mt[aE](t=>O(t)===(e[bQ]||e[bj])),Zt=e=>(i.needs[Ue(e)]||[]).map(e=>o[e][0]),Gt=Ze[cR]||{},Ut=e=>{Kt.add(e),Xt()},Vt=e=>{Kt.has(e)||(qt[ap]("Missing World Event: "+e),Ut(e))},Ht=e=>Kt.has(e[aj])||Wt(Dt(e)),Kt=s(Ze.local||[]),Qt=Ze.passengers||{},Yt=s(),Xt=()=>{Yt.clear()
for(const e of Object[ck](Rt))Yt.add(e)
for(let e=-1;e!==Yt[b6];){e=Yt[b6]
for(const[e,t]of Object[aN](i.needs))t[aE](e=>Kt.has(o[e][0])||Yt.has(o[e][0]))&&Yt.add(o[e][0])}}
Xt()
const en=new Map,tn=new Map,nn=[],an=s(),sn=s(),rn=new Map
let on=!1
const ln=e=>rt[aE](t=>t[aV]===e&&ag===t.to)?2:nt.has(e)?1:0,cn=()=>C[aE](([e])=>2===ln(e)&&nt.has(e)),dn=e=>M(e)&&ah===e[bd],un=e=>[...new Map([e.subject,...e.requires_people||[]][ad](dn).map(e=>[M(e),e]))[by]()],hn=async(e,t)=>{t<40&&cn()&&(t=52)
const n=o[Ue(e[aj])],a=new Map,s=new Map,r=i.outcomes[e[aj]]||{}
for(const t of[...un(e),...(e.cast||[])[ad](e=>r[e[bj]]),...ze(e)[aY](e=>b$===e[am]?[]:[e[ah],e[cS]])])dn(t)&&a.set(M(t),t)
for(const t of[n?.[2],...ze(e).map(e=>O(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:aw})}aw===e[aw]?.[bd]&&s.set(M(e[aw]),e[aw])
const l=[...a[ck](),...s[ck]()]
if(!pe(t+l[ad](e=>!en.has(e))[ab])||ue())return null
for(const[e,t]of[[cT,a],[c4,s]]){const n=[...t[by]()][ad](e=>!en.has(M(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>en.set(M(n[t]),e))}return l.map(e=>[en.get(e),s.has(e),e,(a.get(e)||s.get(e))[bj]])},fn=e=>/ - (Departure|Straw Hats depart) /[bf](e),pn=(e,t)=>{const n=xe[br](e=>"Split Party"===e[aV])?.[bR][aY](e=>e[aN]||[])[ad](e=>!e[bR]?.[aE](e=>"Whereabouts & Task"===e[b7]&&/^with the party/i[bf](e[a1]))),a=un(e)[ad](e=>x[bf](e?.[bj])),s=e=>pt[aE](t=>wt(t,e)),i=t&&a[aE](s)
return a.map(e=>[M(e),s(e)||!!i&&me[aJ][aE](t=>"ally"===t.side&&wt(t,e)),!!n?.[aE](t=>wt(t.ref,e))])},mn=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),gn=async(e,t,n,a,s,r,c=0)=>{const d=e[aj],u=Ue(d),h=Zt(d),f=n&&!t&&!r&&!Rt[d],p=f?[]:h[ad](e=>Kt.has(e)||Yt.has(e)),g=e=>(n&&(Ct[ap](...e),qt[ap](d+" waits. Rule first on "+e[bq](" and ")+b1)),!1)
if(p[ab])return g(p)
if(c&&e[aG]>D)return qt[ap]("Leave the later event open until "+d+" happens. If both happened, send both in happened."),!1
if(!f&&h[aE](e=>an.has(e)))return an.add(d),!1
if((n&&t||c)&&h[ab]){if(!pe(a+h[ad](e=>!tt.has(e))[ab]))return an.add(d),!1
for(const[e,t]of(await st(h))[aN]()){if(!t)return Vt(h[e]),!1
if(!Ye.has(t[aj])&&[aZ,a$][ac](t[aA])&&!await gn(t,null,!1,a,!1,null,c+1))return an.has(t[aj])?(an.add(d),!1):g([t[aj]])}}if(c>1&&e[aG]<At&&!it(e)&&!h[aE](e=>Lt[e]))return!0
const w=fn(d)
let y
if(w&&(y=pn(e,n),t&&(n||s||e[aG]>=At)&&mn(y)))return qt[ap](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Ut(d),!!s
const v=Ze[bE]?.[ac](d)?h[ad](e=>!tt.has(e)):[]
if(!pe(a+v[ab]))return s||an.add(d),!1
await st(v)
const b=await hn(e,a)
if(!b)return s||an.add(d),!1
const _=h[ad](e=>Lt[e]||ar===(Ye.get(e)||tt.get(e)?.[aA])).map(e=>e+cC+(Lt[e]||"did not happen"))
w&&(n&&t||Rt[d])&&(e[aG]>D||Wt(Dt(e)))&&_[ap]((e[aG]>D?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const $=[],S=[],j={people:[],places:[],names:{}},q=ze(e),C=me[bN]?.[aV],N={people:[],places:[],names:{}},O=o[u]?.[2],A=C&&O&&!qe(je(C),je(O))
for(const[a,c,h,f]of b){const p=i.base[h],m=un(e)[aE](e=>M(e)===h)
if(!a||!p){!a&&m||_[ap](f+" needs a live record check")
continue}const g=c?cJ:cw,w=a[g]||"",y=l(w),v=Pt[h],b=[],E=y!==(v?v[0]:p[0]),F=!c&&St(a[aj],a,a),W=!c&&jt(e,a),z=E&&!c&&!s&&(Ze.noted?.[h]?.[0]!==y||Ze.noted[h][1]===u)&&!x[bf](a[bQ]);(z||W&&q[aE](e=>aK===e[am]&&M(e[ah])===h))&&(j[aJ][ap](h),j.names[h]=a[aj],z&&((Ze.noted||={})[h]=[y,u]))
const P=s||c||m&&F!==k&&(F||A&&Jt(a))
!c&&A&&Jt(a)&&(n||e[aG]>=D||!mt[ac](a[aj]))&&b[ap]("Here in "+C+", away from "+I(O)),E&&b[ap](w||g+" cleared"),s&&Ze.at[h]?.[1]>u&&b[ap]("Later confirmed stop at "+Ze.at[h][0]),(a[af]||aQ)!==(v?.[2]||p[2])&&b[ap](a[af]||aQ),P&&b[ab]&&!s&&(c?N.places[ap](f):(N[aJ][ap](h),N.names[h]=a[aj])),l(a.notes)!==p[1]&&b[ap](a.notes||"Notes cleared"),(a[al]?.[bj]||"")!==(v?.[3]??p[3])&&b[ap](a[al]?.[bj]||"faction changed")
const R=c?[...a[cz]||[],...a[bP]||[],a.placeMemoryState]:(a[bX]||[])[aY](e=>[e[cU],...e[cV]||[],...e.told||[]])
for(const e of R.reverse())!e||p[ac](l(e))||Ze.printed?.[ac](l(e))||b[ap](e)
P&&b[ab]&&_[ap](a[aj]+" — "+b[bq](" / "))
const L=q[br](e=>M(e[ah])===h&&aK===e[am]&&/^with /[bf](e.to))
if(L&&n&&t&&C&&O&&!A&&!b[ab]&&Jt(a)&&!mt[ac](a[aj])&&S[ap]([h,[L.to,u]]),!t&&!r||E||W||!c&&(Jt(a)||Ge[a[aj]])||v&&v[1]>=u||(t||D)<=Ze.joinDay?.[h]||s&&(v||b[ab]))continue
const B=q[ad](e=>M(e[ah])===h),J=B[br](e=>[bD,c9,a7][ac](e[am])),Z=B[br](e=>aK===e[am])?.to,G=B[br](e=>aC===e[am])
let U=i.outcomes[d]?.[f]
J&&(U=J[am]+(J.whereabouts?". "+J.whereabouts:b1)),U||!c||!e[bm]||h!==M(e[aw])&&f!==o[u]?.[2]||(U=e[bm]),!U&&Z&&(U="crew"===Z?"Travels with the Straw Hats.":"gone"===Z?"Out of reach.":/^with |^At sea:/[bf](Z)?"Travels "+Z[aF](/^At sea: /,"at sea in ")+b1:"At "+Z+b1),!U&&G&&(U="Now with the "+I(G[aq][bj])+b1),r&&(U=r[br](e=>e[aV]===a[aj])?.[a1]),U&&$[ap]({f:a,id:h,field:g,i:u,alternate:!!r,text:T((cl+(t||D)+(J&&!r?bJ:". ")+U)[b0](/\s+/)[au](0,50)[bq](b_),480)})}if(s&&_[ab])return qt[ap](d+". Check the live records before changing any old description. "+T(_[bq](" / "),340)),!0
const E=Ht(e),F=un(e),W=[],z=F.map(t=>{const n=en.get(M(t)),a=n?.[aj]||t[bj],s=n&&e[aG]>=At?St(a,n,t):""
return!s||E&&s==k||W[ap](a+b_+s),a+cm+(n?s||"free":"broken link")+"): "+T(n?.[cw],140)}),P=E&&F[aE](vt),R=W[bq]("; ")
if(!s&&(_[ab]||R||Rt[d])){if(N[aJ][ab]||N.places[ab]?Gt[d]=N:delete Gt[d],f)return!0
const t=[...h,...(e[cu]||[]).map(e=>e.condition+cm+e[aA]+cd)],a=l(JSON[aD]([d,_,t,e.description,q,R,...y||[]]))
if(!n||Rt[d]!==a||!te?.[ac](a)){if(n||Rt[d]!==a||(on||Be.has(d))&&!nn[aE](e=>e[bW]===d)){if(nn[ab]>=3)return n&&an.add(d),!1
delete Rt[d],nn[ap]({event:d,reviewed:a,proposed:T(e.description,320),people:z[au](0,6),...R&&{cannot_be_there:R},requires:t[au](0,6).map(e=>T(e,220)),changed:_[au](0,6).map(e=>T(e,380))}),Rt[d]=a,Xt(),E&&rn.set(d,P)}return!1}}if(c&&(it(e)||e[aG]>=At&&Ht(e)))return Ut(d),!1
if(lt+$[ad](e=>!tn.has(e.id))[ab]>20)return an.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Pe(e)[ab]>0&&!e[b3])(e)&&!We.has(e[aj])&&(m(bu,[...We,e[aj]])[ab]>2||(We.add(e[aj]),0))))(e))return an.add(d),!1
if((n&&Kt[a_](d)||Rt[d])&&(delete Rt[d],Xt()),f&&j[aJ][ab]&&(Gt[d]=j),t&&!s){j[aJ][ab]?Gt[d]=j:delete Gt[d]
for(const[e,t]of Object[aN](Gt))Ue(e)<u&&(t[aJ]=t[aJ][ad](e=>!q[aE](t=>M(t[ah])===e&&[aK,aC][ac](t[am]))||(delete t.names[e],!1)),t[aJ][ab]||t.places[ab]||delete Gt[e])}if(!_[ab])for(const[e,t]of S)Qt[e]=t
sn.add(d)
for(const e of $)(!tn.has(e.id)||tn.get(e.id).i<u)&&(tn.has(e.id)||lt++,tn.set(e.id,e))
return!0},wn=s([...Be,...Je[ad](e=>ag!==e.to).map(e=>e[aV]),...Object[ck](Rt),...Object[ck](Ze.ruled||{})]),yn=s(Je[ad](e=>ag===e.to).map(e=>e[aV])),vn=async e=>e&&e[aG]<=D&&!it(e)&&!(fn(e[aj])&&mn(pn(e,!0)))&&!!await hn(e,oe-39)&&!un(e)[aE](t=>{const n=en.get(M(t)),a=n&&St(n[aj],n,t)
return a&&!(a==k&&Ht(e))})
for(const e of[...yn]){const t=[e]
for(const n of t){const a=Zt(n)[ad](e=>!yn.has(e)&&!t[ac](e)&&(Kt.has(e)||Yt.has(e)))
if(a[aE](e=>wn.has(e))||(a[ab]||n!==e)&&!await vn((await st([n]))[0])){t[ab]=0
break}t[ap](...a)}for(const e of t)yn.has(e)||(yn.add(e),Je[ap]({name:e,to:ag}))}if(Je.sort((e,t)=>Ue(e[aV])-Ue(t[aV])),rt[ap](...Je[au](0,16)),ot[ap](...Je[au](16)),rt[ab]){const t=await st(rt.map(e=>e[aV]))
for(let n=0;n<rt[ab];n++){const a=t[n],s=rt[n]
a?(at.add(a[aj]),Ze.ruled&&delete Ze.ruled[a[aj]],Ue(a[aj])<0&&a.world_changes?.[aE](e=>aC===e[am])?qt[ap]("Use World Update with recruit for "+a[aj]+b1):ag!==a[aA]&&ar!==a[aA]||a[aA]===s.to?Ye.has(a[aj])||(a[aA]===s.to||await gn(a,ag===s.to?D:null,!0,oe-39,!1,s[cO])?(Ye.set(a[aj],s.to),tt.set(a[aj],a),tt.set(s[aV],a),a[aA]!==s.to&&(ag===s.to&&e(a[bm]||"").trim()&&Xe[ap](a),s[bF]&&(Lt[a[aj]]=s[bF]),await a[aH](ag===s.to?{status:ag,last_fired_day:D}:{status:ar,...s[bF]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+D+". "+s[bF]}:{}}),ag===s.to?(et.set(a[aj],D),nt.add(a[aj])):Qe.add(a[aj]),lt++,Ve[ap](a[aj]+bJ+s.to))):(s[bF]&&((Ze.ruled||={})[a[aj]]={outcome:s[bF],updates:s[cO]}),an.has(a[aj])&&Re[ap](s))):Ke[ap](a[aj]+" is already "+a[aA])):He[ap](s[aV])}}if(Be[b6])for(const e of await st([...Be][au](0,3)))e&&await gn(e,null,!1,50)
const bn=[],_n=J?r[J]:null
let kn=null
if(gt&&_n){const e=_n[bl](e=>e[1]>=D),t=e<0?_n[ab]:e
kn=B(_n,Et,n(0,t-(H?1:0)))
const a=ke?B(_n,ke,n(0,t)):null
H||null==se||!V||!kn||a&&a[c3]===kn[c3]||(H=!0,kn=B(_n,Et,n(0,t-1)))}const $n=Ue,xn=Ot("scan")
let Sn=xn?n(0,$n(xn)):0
"end"===xn&&(Sn=o[ab])
for(const e of Ze.wait||[])!Yt.has(e)&&!Kt.has(e)&&Ue(e)>=0&&(!Ze[bE]?.[ac](e)||o[Ue(e)][1]<=D&&!De[ac](co+e))&&(Sn=a(Sn,Ue(e)))
const jn=[...s([...De[ad](e=>e[aI](co)).map(e=>e[au](6)),...Kt])][ad](e=>$n(e)>=0),qn=[]
for(let e=Sn;e<o[ab]&&o[e][1]<=D&&qn[ab]<(cn()||Ze.thin?7:16);e++)qn[ap](o[e])
const Cn=Sn+qn[ab],Nn=o[bl](e=>e[1]>D),On=Ot("ahead"),Mn=On?$n(On):-1,In=Nn<0?-1:n(Nn,Mn>=0&&o[Mn][1]>D?Mn:Nn)
let An=In<0?[]:o[au](In,In+8)
const En=jn.map(e=>o[$n(e)]),Tn=kn?_n[au](kn[c3],kn.last+1):[],Dn=s(Tn.map(e=>e[0]))
for(const e of Qe)delete Rt[e],Kt[a_](e)
Xt()
const Fn=[...new Map([...En,...qn,...An,...Tn].map(e=>[e[0],e]))[by]()],Wn=Fn.map(e=>e[0]),zn=Wn[ab]?await st(Wn):[],Pn=new Map(Wn.map((e,t)=>[e,zn[t]])),Rn=e=>{const t=Pn.get(e),n=t&&ut(t)
return aZ===n||a$===n}
for(let e=1;e<(Ze.thin?1:3)&&In>=0&&!(An[ad](e=>Rn(e[0]))[ab]>=5);e++){const e=o[au](In+An[ab],In+An[ab]+8)
if(!e[ab])break
const t=await st(e.map(e=>e[0]))
e[bv]((e,n)=>Pn.set(e[0],t[n])),An=An[aL](e)
for(const t of e)Fn[ac](t)||Fn[ap](t)}Fn.sort((e,t)=>$n(e[0])-$n(t[0]))
const Ln=Fn.map(e=>Pn.get(e[0])),Bn=e=>Rn(Fn[e]?.[0]),Jn=[cg,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ac](O(ke))?ke:Et,Zn=cg===O(Jn),Gn=C[ad](([e,t])=>t<=D||tt.has(e)).map(e=>e[0])
await st([...We,...Gn])
const Un=[],Vn=gt&&!K&&!Zn&&Fn[aE](([e],t)=>Bn(t)&&Dn.has(e)&&/ - Arrival (at|in) /[bf](e))
for(let e=0;e<Fn[ab];e++){const t=Ln[e],[n,a]=Fn[e]
if(!t&&a<=D&&Vt(n),Bn(e)&&!an.has(n)&&!Yt.has(n))if(a<=D&&it(t))await gn(t,null,!1,25)&&Ut(n)
else if(a<At&&!Dn.has(n)&&!Kt.has(n))await ft(t,a)
else if(gt&&!K&&!Zn&&Dn.has(n)&&/ - Arrival (at|in) /[bf](n)){if(!await gn(t,D,!1,25))continue
await ht(t,D),Ve[ap](t[aj]+": resolved (the crew reached it)")}else(a<=D||(H||K)&&Dn.has(n))&&await gn(t,null,!1,25)&&a<=D&&Ht(t)&&Ut(n)}const Hn=e=>Yt.has(e)||an.has(e),Kn=[]
if(gt&&(H||K)&&kn)for(let e=0;e<Fn[ab];e++)Bn(e)&&!Hn(Fn[e][0])&&Dn.has(Fn[e][0])&&Kn[ap]({name:Fn[e][0],day:Fn[e][1],causes:L(Ln[e])})
const Qn=s(Kn.map(e=>e[aV])),Yn=Et?Tt(Et):"",Xn=e=>{const t=Tt(e)
return qe(Yn,t)},ea=!!V&&!H&&!K,ta=[],na=[]
for(let t=0;t<Fn[ab];t++){const[n,a]=Fn[t],s=it(Ln[t])
if(!Bn(t)||Hn(n)||a>D||a<At&&!s&&!Kt.has(n)||Qn.has(n))continue
const i=Ln[t]&&Ln[t].danger
if(i&&i.id&&cM===i[cW]&&cX===(i.starts||cX)&&ea&&e(i.where||"")[b0]("+")[aE](Xn)&&!s){ta[ap]({name:n,day:a})
continue}if(gt&&!H&&Dn.has(n))continue
const r=Ln[t],o=Dt(r)
if(Kt.has(n)||s||Wt(o))na[ap]({name:n,day:a,causes:L(r)})
else{if(!await ft(r,a))continue
a>At&&e(r[bm]||"").trim()&&Xe[ap](r),Ve[ap](r[aj]+": resolved (off-screen)")}}const aa=Fn[ad]((e,t)=>e[1]<=D&&Bn(t)&&!Yt.has(e[0])&&(jn[ac](e[0])||qn[ac](e))).map(e=>e[0])[au](0,9),sa=qn[br](e=>{const t=Fn[a2](e)
return t>=0&&Bn(t)&&!Yt.has(e[0])&&e[1]<=D&&!aa[ac](e[0])}),ia=sa?$n(sa[0]):Cn,ra=ia>=o[ab]?"end":o[ia][0],oa=ia<o[ab]&&o[ia][1]<=D&&!sa&&aa[ab]<9
let la="",ca=!1
for(let e=0;e<Fn[ab];e++)if(Fn[e][1]>D&&Bn(e)){la=Fn[e][0]
break}!la&&In>=0&&In+An[ab]<o[ab]&&(la=o[In+An[ab]][0],ca=!0)
const da=await st(S.map(e=>e[0]))
for(let e=0;e<S[ab];e++){const[t,n]=S[e],a=da[e]
if(!a||K)continue
const s=ut(a),i=aM==typeof a[a3]?a[a3]:n
if(!(aZ!==s&&a$!==s||i>D))if(i<At&&!it(a)&&lt<16){if(!await gn(a,i,!1,20))continue
await ht(a,i)}else(i>=At||it(a))&&await gn(a,null,!1,10)&&na[ap]({name:t,day:i,causes:L(a)})}if(!rt[ab]&&!lt&&pe(30)&&Ze.at){const e=Object[aN](Qt)[br](([e])=>!Bt.has(e)),t=e||Object[aN](Ze.at)[br](([e,[,t]])=>!Pt[e]&&o[t]&&!Ze.inspected?.[ac](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await st([i]))[0],l=ag===r?.[aA]&&r[aU]&&ze(r)[aE](e=>aK===e[am]&&M(e[ah])===n&&e.to===a)
l||qt[ap]("Confirm "+i+" against the live records. No current status was inferred."),l&&!await gn(r,r[aU],!1,23,!0)||((Ze.inspected||=[])[ap](s),e&&(tn.has(n)&&(Ze.at[n]=[a,s]),delete Qt[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of tn[by]()){await e[aH]({[n]:s})
const r=Pt[t]||[]
r[0]=i?cQ:l(s),r[1]=a,Pt[t]=r}const ua=Date.now()-de>(ie||2200),ha=Ee(bG),fa=new Map(Te(ha)[ad](Boolean).map(e=>[e[b0](cy)[0],e])),pa=[...fa[by]()][bq]("\n"),ma={buggy:"Buggy Pirates",krieg:"Krieg Pirates",arlong:"Arlong Pirates",wapol:"Wapol's Regime","neo-marines":"Neo Marines"},ga=e=>{const n=e[b0](cy),[a,s,i,r,o,l]=n,c=n[ab]>=8
return{id:a,scale:s,where:i,until:r,chance:t(o)||0,seen:l||"",faction:c?n[6]:ma[a]||"",meet:n[au](c?7:6)[bq](cy)}},wa=e=>[e.id,e[cW],e.where,e[cY],e.chance,e.seen,e[aq]||"",e.meet][bq](cy),ya=new Map,va=async e=>(ya.has(e)||ya.set(e,await dt(e)),ya.get(e)),ba=["destroyed",bT,"remnant"],_a=[],ka=async(e,t,n)=>{if(!e||ba[ac](e[aA]))return
const a={}
n&&cD===e[aA]&&(a[aA]=a$)
for(const n of[cZ,db])N[a2](t)>N[a2](e[n]||dm)&&(a[n]=t)
Object[ck](a)[ab]&&(await e[aH](a),lt++,_a[ap](e[aj]+(a[aA]?" is now active":"")+(a[cZ]||a[db]?(a[aA]?", threat ":" threat rises to ")+t:"")))},$a=s()
for(const e of tt[by]())if(e&&Array[bV](e.ends_danger)&&ag===ut(e))for(const t of e.ends_danger)$a.add(t),fa[a_](t)
for(const n of s(tt[by]())){const s=n&&n.danger
if(!s||Hn(n[aj])||!s.id||!s[cW]||$a.has(s.id)||ua&&!nt.has(n[aj]))continue
if(s[dp]&&e(s[dp])!==n[aj]){const[t]=await st([e(s[dp])])
if(t&&ag===ut(t)){fa[a_](e(s.id))
continue}}const i=n[aj],r=e(s.id),l=s[cW],c=e(s.where||""),d=t(s.days)||0,u=t(s.chance)||0,h=s[aq]||null,f=s.threat||dm,p=s.starts||cX,m=e(s.meet||"")[aF](/\|/g,"/"),g=ut(n)
if(![aZ,a$,ag][ac](g)){fa[a_](r)
continue}const w=it(n),y=o[br](e=>e[0]===i),v=S[br](e=>e[0]===i),b=y?y[1]:v?aM==typeof n[a3]?n[a3]:v[1]:D,_=ag===g
if(!_&&!sn.has(i)&&!w)continue
const k=!h||!nt.has(n[aj])&&fa.has(r)&&null==se?null:await va(h)
if(k&&_&&(nt.has(n[aj])||cD===k[aA])&&await ka(k,f,!0),k&&ba[ac](k[aA])){fa[a_](r)
continue}if(!(_||cX===p&&b<=D&&!w)){fa[a_](r)
continue}const $=fa.has(r)?ga(fa.get(r)):null,x=ea&&c[b0]("+")[aE](Xn),j=et.has(n[aj])?et.get(n[aj]):aM==typeof n[aU]?n[aU]:b,q=_?x&&nt.has(n[aj])?j:a(j,b):b
if(_&&!nt.has(n[aj])&&!$&&d&&a(j,b)+d<D){fa[a_](r)
continue}const C=d?_&&$&&!nt.has(n[aj])&&aq!==$[cY]?t($[cY]):q+d:aq
aM==typeof C&&C<D?fa[a_](r):fa.set(r,wa({id:r,scale:l,where:c,until:C,chance:u,seen:$?$.seen:"",faction:h||"",meet:m}))}for(const[e,n]of[...fa]){const a=ga(n)
if(aq!==a[cY]&&t(a[cY])<D)fa[a_](e)
else if(null!=se){const t=a[aq]?await va(a[aq]):null
t&&ba[ac](t[aA])&&fa[a_](e)}}const xa=Ie[ac](bS)?"new_world":Ie[ac](a4)||Ie[ac](bc)?a4:Ie[ac]("blue")?"four_blues":"",Sa=[],ja=[],qa=[],Ca=s()
for(const[e,t]of[...fa]){const n=ga(t),a=n.meet+(aq===n[cY]?"":" (until Day "+n[cY]+cd),s=cM===n[cW]&&n.where[b0]("+")[aE](Xn)
s&&ea?n.seen||(Sa[ap](a),Ca.add(e),fa.set(e,wa({...n,seen:"1"}))):!n.seen||ea&&s||fa.set(e,wa({...n,seen:""})),"sea"===n[cW]&&xa&&n.where===xa&&!ea?ja[ap](a):"world"===n[cW]&&qa[ap](a)}for(const t of ta[au]()){const n=tt.get(t[aV]),a=n&&n.danger?[t[aV],e(n.danger.id)]:null
a&&fa.has(a[1])?t.tell=Ca.has(a[1]):(ta.splice(ta[a2](t),1),na[ap]({name:t[aV],day:t.day,causes:n?L(n):[]}))}const Na=[...fa[by]()][au](-16).map(e=>({text:T(e,160),state:cj})),Oa=Na.map(e=>e[a1])[bq]("\n")!==pa,Ma=Ie[ac](bc)||Ie[ac](a4)||Ie[ac](bS),Ia=j[ad](([,e,t,n])=>D>=e&&D<=t&&(bc!==n||Ma)).map(([e,t,n])=>e+" (days "+t+" to "+n+cd),Aa=[],Ea=[],Ta=[]
fe=1+(We[b6]>=3&&!rt[ab]&&!Vn?14:0)
const Da=pe(2)?await h(game,"Forms")||{}:null,Fa=s(Da&&Da.done||[]),Wa=s(Da&&Da.wait||[]),za=Da?[...Fa][bq](cy)+"/"+[...Wa][bq](cy):"",Pa=Da?i.forms[ad](([e,t])=>!Fa.has(e)&&(tt.has(e)||Wa.has(e)||D>=t)):[]
let Ra=0
for(;Ra<Pa[ab]&&pe(1+Pa[au](0,Ra+1)[ad](e=>!tt.has(e[0]))[ab]);)Ra++
Pa[au](Ra)[bv](e=>Wa.add(e[0]))
const La=await st(Pa[au](0,Ra).map(e=>e[0])),Ba=[]
Pa[au](0,Ra)[bv](([e,t,n,a],s)=>{const i=La[s]
if(!i||Hn(e))return
const r=ut(i)
if(ar===r)return Fa.add(e),void Wa[a_](e)
ag===r||a&&D>=t&&sn.has(e)?Ba[ap]([e,n]):(Kn[aE](t=>t[aV]===e)||na[aE](t=>t[aV]===e))&&Ta[ap](e+" opens "+n[bq](bU))})
const Ja=Ba[aY](e=>e[1])
if(Ja[ab]&&!pe(1+Ja[ab]))Ea[ap](...Ja),Ba[bv](e=>Wa.add(e[0]))
else if(Ja[ab]){const e=await game.files("Form").getMany(Ja)
let t=0
for(const[n,a]of Ba){let s=!0
for(let n=0;n<a[ab];n++){const n=e[t++]
n&&!n.awakened&&(n.source&&n[ah]&&!pe(2)?(Ea[ap](n[aj]),s=!1):n.source&&n[ah]&&!(await ct(n[ah])||{sources:[]})[bw]?.[aE](e=>M(e)===M(n.source))?s=!1:lt+1>=re||ue()?(Ea[ap](n[aj]),s=!1):(await n[aH]({awakened:!0}),lt++,Aa[ap]({form:n[aj],kind:n.kind||""})))}s?(Fa.add(n),Wa[a_](n)):Wa.add(n)}}fe--,Da&&za!==[...Fa][bq](cy)+"/"+[...Wa][bq](cy)&&lt<re&&pe(1)&&(await f(game,"Forms",{done:[...Fa],wait:[...Wa]}),lt++)
const Za=e=>ze(e)[ad](e=>aK===e[am]&&e[ah]&&e.to),Ga=[...nt][ad](e=>ag===(Ye.get(e)||ag)&&Za(tt.get(e))[ab]),Ua=Ga[ab]>0||[...Qe][aE](e=>Za(tt.get(e))[ab])||De[aE](e=>/^(go|off): /[bf](e)),Va=Ee(cx),Ha=s((Va&&Va.items||[]).map(e=>e[a1])),Ka=[],Qa=[],Ya=[],Xa=C.map(([e])=>tt.get(e)),es=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[av]||e[bj]===t[bQ]),ts=(e,t)=>({slug:e[bQ],referenceId:e[av],fileTypeSlug:t}),ns={},as=async e=>{if(!pe(3))return ns
const t=await ct(e)||(q[e]?await ct(q[e]):null),n=t?null:await dt(e),a=t||n,s=t?a0:"resource_stash"
return a?pe(1+(a[s]||[])[ab])?{file:await game.files(t?cT:"Faction").get(a.$id,{include:[s]}),field:s}:ns:null}
for(const e of C.map((e,t)=>t).sort((e,t)=>ln(C[t][0])-ln(C[e][0]))){const[t,n,a,s]=C[e],i=Xa[e]
if(!i||Hn(t))continue
const r=ut(i)
if((!i[cu]?.[ab]&&sn.has(t)||ag===r)&&ar!==r&&(gt&&ag===r||(s||!gt)&&D>=n))for(const[e,n,s]of a){const a=T(e+bJ+n+cC+(s||"gone"),150)
if(Ha.has(a))continue
if(lt+2>re||Ka[ab]>=(Ua?2:3)||!pe(2)||ue()){Qa[ap](a)
continue}const r=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=r&&await as(n),l=r&&s&&o&&o!==ns?await as(s):null
if(o===ns||l===ns){Qa[ap](a)
continue}if([o,l][aE](e=>a0===e?.field&&jt(i,e[cA]))){Ya[ap](a),Ha.add(a)
continue}const c=o?(o[cA][o.field]||[]).map(e=>({...e})):[],d=r?c[br](e=>es(e[bL],r)&&(e[bB]||0)>0):null
if(Ya[ap](a),Ha.add(a),!d)continue
d[bB]-=1
const u={}
if(a0===o.field&&!c[aE](e=>es(e[bL],r)&&(e[bB]||0)>0)){const e={...o[cA][aO]||{}}
let t=!1
for(const n of[b4,bO,"worn"])e[n]&&es(e[n],r)&&(e[n]=null,t=!0)
const n=e[aR]||[]
n[aE](e=>es(e,r))&&(e[aR]=n[ad](e=>!es(e,r)),t=!0),t&&(u[aO]=e)}if(await o[cA][aH]({[o.field]:c[ad](e=>(e[bB]||0)>0).map(e=>({...e,item:e[bL]})),...u}),lt++,s&&l){const e=(l[cA][l.field]||[]).map(e=>({...e})),t=e[br](e=>es(e[bL],r))
t?t[bB]=(t[bB]||0)+1:e[ap]({item:r,quantity:1}),await l[cA][aH]({[l.field]:e.map(e=>({...e,item:e[bL]}))}),lt++}Ka[ap](e+(s?cC+s:" leaves play")+cm+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cd)}}fe=0
const ss=[...s([...Fe(bu),...nt,...[...Qe][ad](e=>Pe(tt.get(e))[ab])])],is=[],rs=[]
let os=0,ls=0,cs=Ua?1:0,ds=!1
const us=Fe(bi),hs=ss[ab]?await st(ss):[]
for(let t=0;t<ss[ab];t++){const r=hs[t],o=Pe(r)
if(!r||/^(sch|act)/[bf](ut(r))||r[b3]||!o[ab])continue
const l=o[bo]((e,t)=>e+(/s_fr/[bf](t[am])?3:/s_fa/[bf](t[am])?2:1),0),c=o[bo]((e,t)=>e+(t[ah]?1:0)+(t[aq]?1:0)+(dc===t[am]||cb===t[am]?1:0)+(cE===t[am]?3:0)+(t.moves||[])[ab],0)
if(os>=4||os&&cs+o[ab]>12||!pe(c)||lt+l+1>re||ue()){rs[ap](ss[t])
continue}const d=o[ad](e=>bK===e[am]&&e[ah]).map(t=>e(t[ah][bj]||t[ah][aV]||t[ah])+"  ")
if(ds||d[ab]&&us[ab]&&m(bi,[...s([...us,...d])])[ab]>2){ds=!0,rs[ap](ss[t])
continue}os++,cs+=o[ab]
const u=r[aj][aF](/^\[[A-Z0-9]+\] \d+ - /,"")
for(const t of o){const s=t[ah]?await ct(t[ah]):null,o=t[aq]?await dt(t[aq]):null,l={},c=t[ah]&&!s&&(t[ah][bj]||t[ah])||t[aq]&&!o&&(t[aq][bj]||t[aq])
if(c){is[ap](bp+t[am]+": no file "+e(c)+cm+u+cd)
continue}if(s&&(Ge[s[aj]]||bD===s[af])){is[ap](bp+s[aj]+" is dead ("+t[am]+bU+u+cd)
continue}const d=bK===t[am]?x[bf](t[ah]?.[bj])&&jt(r,s):jt(r,s)||aC===t[am]&&s&&$t(s)&&k
if(d!==k||bK!==t[am])if(d)is[ap](bp+s[aj]+b_+d+cm+t[am]+bU+u+cd)
else{if(aC===t[am]&&s&&o){const e=(s[bg]||[])[ad](e=>e),n=ts(o,aq)
e[aE](e=>es(e,o))||(l[bg]=[...e,n]),t.primary&&(l[al]=n),a7===s[af]&&a7===i.base[M(s)]?.[2]&&(l[af]=aQ)
const a=(o.roster||[])[ad](e=>e),r=e=>es(e.member,s)
a[aE](r)||(await o[aH]({roster:[...a,{member:ts(s,ah)}]}),lt++),is[ap](s[aj]+" joins "+o[aj])}else if("leaves_faction"===t[am]&&s&&o){const e=e=>es(e,o)
l[bg]=(s[bg]||[])[ad](t=>!e(t)),e(s[al])&&(l[al]=null)
const t=(o.roster||[])[ad](e=>e&&!es(e.member,s))
t[ab]!==(o.roster||[])[ad](e=>e)[ab]&&(await o[aH]({roster:t}),lt++),is[ap](s[aj]+" leaves "+o[aj])}else if([c9,a7,bD][ac](t[am])&&s)(bD===t[am]||a7===t[am]&&aQ===(s[af]||aQ))&&(l[af]=t[am]),is[ap](s[aj]+b_+t[am])
else{if(cf===t[am]&&o&&!ba[ac](o[aA])){await o[aH]({status:t[dd]||bT}),lt++,is[ap](o[aj]+b_+(t[dd]||bT))
continue}if(dc===t[am]&&s&&t[cS]){const e=await ct(t[cS])
if(e){const i=(s[bX]||[])[au](),o=t=>t&&es(t[cS],e),c=i[bl](o),d=c<0?{person:ts(e,ah),bond:"",status:a$,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][cV]||[])[au]()}
d[aV]=e[aj]
for(const e of["trust","affection","respect","fear",cF])aM==typeof t[e]&&(d[e]=n("fear"===e||cF===e?0:-5,a(5,t[e])))
t[dc]&&(d[dc]=t[dc]),t[cU]&&(d[cU]=t[cU]),d[cV]=p(d[cV],cl+(et.get(r[aj])||D)+bJ+u),c<0?i[ap](d):i[c]=d,l[bX]=i,is[ap](s[aj]+" now sees "+e[aj]+" as "+(t[dc]||df))}}else if(cb===t[am]&&o&&t[dq]&&t.stance){const e=await dt(t[dq])
if(e){const n=(e.relations||[])[au](),a=n[bl](e=>e&&es(e[aq],o)),s={...a<0?{}:n[a],faction:ts(o,aq),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[ap](s):n[a]=s,await e[aH]({relations:n}),lt++,is[ap](e[aj]+dg+t.stance[aF]("_",b_)+" toward "+o[aj])
continue}}else if((cG===t[am]||"loses_item"===t[am])&&s&&t[bL]){const n=e=>e&&(e[ak]&&t[bL][ak]?e[ak]===t[bL][ak]:(e[bj]||e)===(t[bL][bj]||t[bL])),a=(s[a0]||[])[au](),i=a[aE](e=>n(e[bL])),r=e(t[bL][bj]||t[bL])[aF](/-/g,b_)
if(cG===t[am]){i||(l[a0]=a[aL]([{item:t[bL],quantity:1,key:e(t[bL][bj]||t[bL][ak]||bL)}]))
const o={...s[aO]||{}}
b4!==t[dr]||n(o[b4])||(l[aO]={...o,...l[aO]||{},weapon:t[bL]}),bO!==t[dr]||n(o[bO])||(l[aO]={...o,...l[aO]||{},offhand:t[bL]}),"accessory"!==t[dr]||(o[aR]||[])[aE](n)||(l[aO]={...o,...l[aO]||{},accessories:(o[aR]||[])[aL]([t[bL]])}),Object[ck](l)[ab]&&is[ap](s[aj]+" now has the "+r+(t[dr]&&"carried"!==t[dr]?cm+t[dr]+cd:""))}else if(i){l[a0]=a[ad](e=>!n(e[bL]))
const e={...s[aO]||{}}
let t=!1
n(e[b4])&&(e[b4]=null,t=!0),n(e[bO])&&(e[bO]=null,t=!0),(e[aR]||[])[aE](n)&&(e[aR]=(e[aR]||[])[ad](e=>!n(e)),t=!0),t&&(l[aO]=e),is[ap](s[aj]+" no longer has the "+r)}}else if(cE===t[am]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[br](e=>e.kit_name===t.fruit),r=o||await ct(t[cS]),c=s&&s[aB]||[],d=e&&r&&!(s&&(s[bw]||[])[aE](e=>/-no-mi/[bf](e&&(e[bj]||e[bQ]))))&&(i?cj===i.state&&M(i[aq]||i[ah])===r[av]&&(r[b5]||[])[aE](e=>e.id===i.id):bD===r.vital_status||/: dead\b/[bf](r[cw]||""))
d&&s&&(l[bw]=[...s[bw]||[],e],l[aB]=[...c,...(t.moves||[])[ad](e=>!c[aE](t=>M(t[ao])===M(e[ao])))]),d&&i&&(await r[aH]({resource_devil_fruits:r[b5][ad](e=>e.id!==i.id)}),await n[aH]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),lt+=2),is[ap]((s?s[aj]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bK===t[am]&&s){const n=mt[aE](t=>e(t)[aP]()===e(s[aj])[aP]()),a=s[bh]||1
if(!n&&t[bh]>a){l[bh]=t[bh],us[ap](s[aj])
const e=t[bh]-a
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bx]]??10)),s[a9]>=s[a8]&&(l[a9]=s[a9]+e*(bz===s[bx]?8:4)),l[ch]=[...s[ch]||[],{kind:bh,label:"Canon: "+u+": level "+a+" -> "+t[bh]}]}if(!n&&t.moves?.[ab]){const n=e=>e&&(e[ak]||e[av]||e[bj]||e[bQ]),a=(e,t)=>e&&t&&(e[ak]&&t[ak]&&e[ak]===t[ak]||e[bj]&&t[bj]&&e[bj]===t[bj]),i=(s[aB]||[]).map(e=>({...e})),r=[],o=[...s[bw]||[]],c=await game.files("Technique").getMany(t.moves.map(e=>e&&e[ao]||""))
for(const[l,d]of t.moves[aN]()){if(!d||!d[ao]||i[aE](e=>a(e[ao],d[ao])))continue
if(!c[l]){is[ap]("Technique "+e(d[ao][bj]||"?")+" is gone: "+s[aj]+" did not learn it ("+u+cd)
continue}const t={technique:d[ao],core_power:d[ay]||1,ultimate_slot:d[az]||0},h=d[bY]?i[bl](e=>a(e[ao],d[bY])):-1
if(d[bY]&&h<0)is[ap](s[aj]+bJ+e(d[bY][bj]||n(d[bY]))+" is not on the sheet, so "+e(d[ao][bj]||n(d[ao]))+" was not added ("+u+cd)
else{h>=0?i[h]=t:i[ap](t),r[ap](e(d[ao][bj]||n(d[ao]))[aF](/-/g,b_))
for(const t of c[l][bw]||[])/^(armament|observation|conquerors)-haki$/[bf](e(t&&(t[bj]||t[bQ])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bj]||n[bQ]))===e(t[bj]||t[bQ]))&&o[ap](t)}}o[ab]>(s[bw]||[])[ab]&&(l[bw]=o),r[ab]&&(l[aB]=i,l[bh]||us[ap](s[aj]),is[ap](s[aj]+" learns "+r[bq](bU)))}const i=[dh,"grunt",bH,"officer","boss","saga-boss","legend"]
t[aS]&&i[a2](t[aS])>i[a2](s[aS]||dh)&&(l[aS]=t[aS]),Object[ck](l)[ab]&&is[ap](s[aj]+" grows"+(l[bh]?" to level "+l[bh]:"")+(l[aS]?cm+l[aS]+cd:""))}}if(s&&null!=t[b$]&&ar!==ut(r)&&!jt(r,s)){const e=M(s),n=Ue(r[aj])
n>=(Ze.ranks?.[e]??-1)&&((Ze.ranks||={})[e]=n,t[b$]&&!Z({primaryFaction:l[al]||s[al]})?(Ze.owed||={})[e]=t[b$]:(s.rank_held||"")!==t[b$]&&(l.rank_held=t[b$],is[ap](s[aj]+(t[b$]?dg+t[b$]:" holds no rank now"))))}if(s&&Object[ck](l)[ab]&&(await s[aH](l),lt++,l[af]||al in l)){const e=Pt[M(s)]||[i.base[M(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[M(s)]?.[2]||aQ,al in l&&(e[3]=l[al]?.[bj]||""),Pt[M(s)]=e}}}await r[aH]({world_changes_applied:!0}),lt++,is[ab]&&is[ap]("("+u+cd)}const fs=[]
for(const e of s(us)){if(fs[ab]||os||ls>1||!pe(32)||lt+2>re||ue()){fs[ap](e)
continue}const t=await ct(e)
if(!t)continue
const n={$type:ah,name:t[aj]}
for(const e of[bh,bx,aX,bA,aB,"flaws","hp",a9,"race_mods","stat_mods",du,"innate"])n[e]=t[e]
const{sheet:a}=X(JSON.parse(JSON[aD](n)),t[bh]||1,t[bx],await ee(game,n)),s={}
for(const e of[aX,bA,aB,t.hp>=t.max_hp&&"hp",t[a9]>=t[a8]&&a9])null!=a[e]&&(s[e]=a[e])
Object[ck](s)[ab]&&(await t[aH](s),lt++),ls++}let ps=null
try{const e=pe(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,D)-1)/365)
e&&t>(e.current_year||1522)&&lt<re&&(await e[aH]({current_year:t}),lt++,ps=t)}catch(e){}let ms=-1
for(let e=0;e<Fn[ab];e++)if(Bn(e)&&Fn[e][1]>D){ms=e
break}const gs=[]
for(let e=0;e<Fn[ab]&&gs[ab]<5;e++)Bn(e)&&Fn[e][1]>D&&gs[ap]({name:Fn[e][0],day:Fn[e][1],days_remaining:Fn[e][1]-D})
const ws=Fe(di),ys=Fe(cH),vs=[...s(ws[aL](Ga))],bs=[...s(ys[aL]([...Qe][ad](e=>Za(tt.get(e))[ab])))],_s=[...s(Fe(cI)[aL](Xe.map(e=>e[aj])))],ks=[],$s=13-aa[ab]-m(bu,rs)[ab]-m(bi,fs)[ab]>0
let xs=0
for(const t of _s){const n=pe(6)&&lt+3<=re
if($s&&m(cI,ks[aL]([t]))[ab]<2&&(!n||xs>=2||ue())){ks[ap](t)
continue}if(!n){is[ap]("Not remembered at its place: "+t)
continue}const a=Xe[br](e=>e[aj]===t)||(await st([t]))[0],s=a&&ag===(Ye.get(t)||a[aA])&&e(a[bm]||"").trim()?Dt(a):"",i=a&&a[aw]&&aw===a[aw][bd]?a[aw]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&pe(1)?await e(i):null)}catch(e){r=null}const o=r&&F(r,cl+(et.get(t)||a[aU]||D)+bJ+e(a[bm]).trim(),"world")
try{o&&(await r[aH](o),lt++,xs++,(Ze.printed||=[])[ap](l(o[bP][o[bP][ab]-1])))}catch(e){}}const Ss=[],js=[]
let qs=!1
for(const e of[...Ze[c$]||[],...Xe.map(e=>[Dt(e),e[bm].trim()])])Wt(e[0])?Ze[c$]?.[ac](e)&&js[ap](e):Ss[ab]<5?Ss[ap](e[1]):(js[ap](e),qs=!0)
if((js[ab]||Ze[c$])&&(Ze[c$]=js),pe(7)&&lt+3<=re){const e=await d(game,!1),t=e?.[ci]?.News
if(t?.[ab]){Object[ck](W)[ab]||await z(game)
const n=e=>{const t=Tt(A(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[bf](t)?"dawn-island":t},a=!ke||["ship","ship-compartment"][ac](me[bN][cA]?.[bd]),s=$e||(a?V:ke),i=e.jobs?.[cv],r=$e&&me[cK].to?n($e)!==n(me[cK].to):a&&(i?.started||i?.left)
let o=s
const l=t[ad](({t:e,i:t})=>!(r||!(!s||Array[bV](t)&&t[aE](e=>n(e)===n(s))))||!Ss[ac](e)&&(Ss[ab]>=5?(o="",!0):(Ss[ap](e),!1)))
l[ab]!==t[ab]&&(await f(game,"News",l[ab]?l:null),lt++),Ze.calendarNewsFrom=l[ab]?o:""}}let Cs=[],Ns=[]
if(vs[ab]||bs[ab]){const t=13-aa[ab]-m(bu,rs)[ab]-m(bi,fs)[ab]-(ks[ab]?1:0)
if((os>=2||Ka[ab]>=2||ls||!pe(4)||ue())&&m(di,vs)[ab]+m(cH,bs)[ab]<=t)Cs=vs,Ns=bs
else{let t=0
const s=n(0,a(8,oe-he-3)),i=vs[ad](e=>tt.has(e)||t++<s)
Cs=vs[ad](e=>!i[ac](e))
const r=await st(i),o=Ze.at||={},l=Ze.off||=[]
i[bv]((t,n)=>{for(const a of Za(r[n])){const n=M(a[ah]),s=$n(t)
!n||Jt(a[ah])||Gt[t]?.[aJ][ac](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],bn[ap](e(a[ah][bj]||n)+bJ+a.to))}})
for(const e of bs)l[ac](e)||l[ap](e)}}Object[ck](Pt)[ab]&&(Ze.states=Pt),Object[ck](Lt)[ab]&&(Ze[c8]=Lt)
const Os=s(Ze[bE]||[])
for(const e of Qe){for(const[t,n]of Object[aN](i.needs))n[ac](Ue(e))&&Os.add(o[t][0])
const t=Ze.off||=[]
Lt[e]&&!t[ac](e)&&t[ap](e)}for(const e of Os)[ag,ar][ac](Ye.get(e)||tt.get(e)?.[aA])&&Os[a_](e);(Ze[bE]||Os[b6])&&(Ze[bE]=[...Os])
const Ms=[...ot,...Re],Is=!!Ze.thin
let As=qs||an[b6]||Ms[ab]||Cs[ab]||Ns[ab]||ua||Un[ab]||oa||ca||rs[ab]||fs[ab]||Ea[ab]||Qa[ab],Es=lt||Ve[ab]||!K&&(ia!=Sn||la!=On)||Ss[ab]||bn[ab]||Cs[ab]<ws[ab]||Ns[ab]<ys[ab]||ue()
const Ts=!H&&!K&&(le||rt[ab]||Ze.refill)
delete Ze.refill
let Ds=!1
const Fs=()=>{As=!ie,Ze.refill=1,Ds=!0,Is||(Es=1)}
if(Ts&&As)Ze.refill=1
else if(Ts){const e=Object[ck](Rt)[ad](e=>!nn[aE](t=>t[bW]===e)&&!at.has(e))
for(let t=0;t<e[ab]&&nn[ab]<3;){const n=e[au](t,t+(3-nn[ab]))
if(t+=n[ab],!pe(2+n[ad](e=>!tt.has(e))[ab])||ue()){Fs()
break}on=1
const a=await st(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[aZ,a$][ac](ut(s))?(await gn(s,null,!1,2),Rt[t]||(Es=1)):(delete Rt[t],Xt(),Es=1)}if(on=0,an[b6]){Fs()
break}}}(Ze[cR]||Object[ck](Gt)[ab])&&(Ze[cR]=Gt),(Ze.local||Kt[b6])&&(Ze.local=[...Kt])
for(const[e,[,t]]of Object[aN](Qt))(Ze.at?.[e]?.[1]>=t||Pt[e]?.[1]>t)&&delete Qt[e]
Object[ck](Qt)[ab]&&(Ze.passengers=Qt),(Ze.wait||Kt[b6]||Yt[b6]||Os[b6])&&(Ze.wait=[...s([...Yt,...Os,...Kt])],Ze.review=Rt),As||K||(Ze.calendarDay=D),Ds||As&&!Es?Ze.thin=1:delete Ze.thin
const Ws=na[ad]((e,t)=>t<8||e[aV][aI]("[MOV]")),zs=[...Ws,...Kn[au](0,12)].map(e=>e[aV]),Ps=(e,t,n=e=>e[bW])=>{const a=nn[ad](t).map(n)
return a[ab]?bU+e+bJ+JSON[aD](a):""},Rs=e=>!e[aT]&&rn.get(e[bW]),Ls=nn[ab]?"Run Next Canon Event with reviewed: "+JSON[aD](nn.map(e=>e.reviewed))+Ps("happened",Rs)+Ps(c8,e=>!e[aT]&&!Rs(e),e=>({event:e[bW],outcome:_}))+Ps(ar,e=>e[aT])+b1:zs[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+zs.map(e=>JSON[aD](e))[bq](bU)+b1:null,Bs=!As&&_e,Js=Bs&&!Kn[aE](e=>e.day<=D),Zs=nn[ab]||na[ab]||Kn[ab],Gs=Ze.asked===ye
!Js||Zs&&!Gs&&Ze.sail!==ye?Bs&&(Ze.asked=ye,Ze.ask=Ls):(Ze.sail=ye,delete Ze.asked,delete Ze.ask)
const Us=Js&&Zs&&Ze.sail===ye,Vs=Bs&&(Us||Gs||/^ship/[bf](me[bN]?.[cA]?.[bd]))?"Run Sail with progress true.":null
JSON[aD](Ze)!==zt&&await f(game,cP,Ze)
const Hs=e=>game.currentState.update({trackers:{[b]:e}})
let Ks=null,Qs=!1
const Ys=m(bu,rs)[aL](m(bi,fs),m(cI,ks))[aL](m(di,Cs),m(cH,Ns)),Xs=e=>({text:T(e,160),state:cj})
if(K){if(Ae&&Oa||Ys[bq]("\n")!==De[ad](e=>w[bf](e))[bq]("\n")){const t=(Ae&&Ae[bR]||[])[ad](e=>!(a5===e.kind&&bG===e[b7])).map(t=>a5===t.kind&&a6===t[b7]?{...t,items:(t.items||[])[ad](t=>!w[bf](e(t[a1]||"")))[aL](Ys.map(Xs))[au](0,16)}:t)
Ys[ab]&&!t[aE](e=>a5===e.kind&&a6===e[b7])&&t[ap]({kind:a5,label:a6,hidden:!0,items:Ys.map(Xs)}),await Hs({lasts:c7,fields:Na[ab]?t[aL]([{kind:a5,label:bG,hidden:!0,items:Na}]):t})}}else{const e=Ee(bC,a1),t=null!=se?"Turn "+se:e?e[a1]:"Not yet run"
let a,s,i,r
if(ms>=0){const[e,t,o]=Fn[ms]
Ks={name:e,day:t,days_remaining:n(0,t-D),place:o?I(o):null,causes:L(Ln[ms])}
const l=o&&!(Dn.has(e)&&!H)
a=e,s=Ks[dj],i=ae||(gt?l?bM+t+". It waits for the crew at "+I(o)+" until that day, then check its causes.":bM+t+". It happens when its causes hold, not by date.":bM+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Ln[ms]},fields:[{kind:a1,label:c_,text:cl+t}]}]}else a=oa||ca?"Reading the calendar":"None left in the calendar",s=0,i=ae||(oa||ca?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:c7,fields:[{kind:a1,label:cB,text:T(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aM},{kind:a1,label:"Timing",text:T(i,160)},{kind:b8,label:"Canon event file",each:[{kind:a1,label:c_,text:"Unknown"}],entries:e},{kind:a1,label:bC,text:T(t,160)},{kind:a5,label:a6,hidden:!0,items:["scan: "+ra,"ahead: "+la,"start: "+At][aL](aa.map(e=>co+e))[aL](Ys)[au](0,16).map(Xs)},...Ha[b6]?[{kind:a5,label:cx,hidden:!0,items:[...Ha][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Na[ab]?[{kind:a5,label:bG,hidden:!0,items:Na}]:[]]})
try{await Hs(o(r))}catch(e){await Hs(o(r.map(e=>({...e,ref:{name:e.ref[aV]}}))))}Qs=!0}const ei=qt.map(e=>c0+e),ti=(e,t,n)=>e[ab]&&ei[ap](t+e[bq]("; ")+n)
Ss[ab]&&ei[ap]("Give the news in one brief News Coo delivery. Let the crew respond."),nn[ab]&&ei[ap](c0+nn.map(e=>e[bW]+(e[aT]?" cannot happen off-screen: "+e[aT]+". Rule it diverged unless played.":rn.has(e[bW])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+$:" happens off-screen unless played: its people are free."+$)+(e[df][0]?b_+T(e[df][0],210)[aF](/[^.…]$/,"$&."):""))[bq](b_)),ti(Ke,"Not changed: ",". A settled canon event keeps its ruling."),ti(He,"No World Event file is called: ",". Use the exact names from due_now, behind_you or upcoming.")
const ni=Aa[ad](e=>"era"===e.kind).map(e=>e.form),ai=Aa[ad](e=>"era"!==e.kind).map(e=>e.form)
if(ni[ab]&&ei[ap]("New lasting looks opened: "+ni[bq](bU)+". Run Transform with the character and that form the next time they are in a scene."),ai[ab]&&ei[ap]("Forms now Ready: "+ai[bq](bU)+b1),ps&&ei[ap]("A new year began: it is now "+ps+". Every age rose by the World Clock."),ti(is,"The world changed: ",". Tell the player only what their character would hear."),ti(Ka,"Canon items changed hands: ",b1),an[b6]&&ei[ap]("World changes are waiting, so "+an[b6]+" canon event(s) wait for the next run."),ti(Ta,"If it took place in play, name it in happened: ",b1),ta[ab]){const e=ta[ad](e=>e.tell),t=e[ab]
ei[ap]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:ta).map(e=>e[aV])[bq]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}ti(_a,"Factions changed: ",b1),ti(Sa,"Danger on this island: ",". Put it in a scene during this stay."),ti(ja,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),ti(qa,"World danger: ",". Use it in news and rumor."),ti(Ia,"Weather now: ",". Read its World Event and play its rough seas on every voyage while it lasts."),Us?ei[ap]("The port check is done. Open rulings wait for the next calendar check."):na[ab]&&ei[ap](na[ab]+" canon event(s) are due without the crew and need a ruling: happened if it took place and each cause still holds, diverged if it cannot happen."),Kn[ab]&&!Us&&ei[ap](Kn[ab]+" event(s) of the stay just left need a ruling: happened if played, diverged if they cannot. One whose canon day has not come may wait."),ei[ap](K?Kn[ab]?"":"Nothing of that stay is left open; the rest of "+(J||"the saga")+" comes due by date.":Ks?"Next: "+Ks[aV]+" (canon day "+Ks.day+bU+Ks[dj]+" days by the calendar).":ca||oa?"Still reading the calendar.":"No canon event is still to come.")
const si={reviewed:Ms[ab]?te:null,instead:Ms[ad](e=>e[bF]).map(e=>({event:e[aV],outcome:e[bF],updates:e[cO]})),happened:Ms[ad](e=>ag===e.to).map(e=>e[aV]),diverged:Ms[ad](e=>ar===e.to&&!e[bF]).map(e=>e[aV])},ii=Object[aN]({...ce,...si})[ad](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bV](e)&&!e[ab])).map(([e,t])=>e+bJ+JSON[aD](t))
return{tell_them:ei[ad](Boolean)[bq](b_),...nn[ab]?{review:nn}:{},...ie&&{firsts:Ct,say:ei},next_call:Us?Vs:nn[ab]?Ls+" If all rulings must wait, stop without calling again.":Ls||Vs,run_again:As&&Es?"Run Next Canon Event again with "+(ii[ab]?ii[bq](bU):"no input")+b1:null,next:Ks,upcoming:gs,on_straw_hats_path:gt,due_now:Ws,weather_now:Ia,behind_you:Kn[au](0,12),behind_more:n(0,Kn[ab]-12),marked:Ve,news:Ss,due_here:ta.map(e=>({name:e[aV],day:e.day})),dangers:Sa[ab]||ja[ab]||qa[ab]?{here:Sa,at_sea:ja,world:qa}:null,factions_changed:_a,forms_opened:Aa.map(e=>e.form),items_moved:Ka,world_changes:is,moved:bn[au](0,12),tracker_written:Qs}})})
const V=e=>null==e?null:bb==typeof e?e:e[ak]||e[bj]||null,H=(e,t)=>(e?.innate?.[bA]||[])[ad](e=>{return a=t,V((n=e)[bI])===V(a[bI])&&(n[ax]||"")===(a[ax]||"")
var n,a})[bo]((e,t)=>e+(t[b$]||1),0),K=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cc]||0):0,Q=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Y=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aL](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>V(t.flaw)===V(n.flaw)&&((t[ax]||"")===(n[ax]||"")||!(t[ax]&&n[ax])&&new Set(e[ad](e=>V(e.flaw)===V(t.flaw)&&e[ax]).map(e=>e[ax]))[b6]<2))(s,e,n))?0:K(t,Math.max(1,n[b$]||1),0)}
function X(e,t,s,i){const r=JSON.parse(JSON[aD](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bb==typeof t?t:t[ak]]||n[bb==typeof t?t:t[bj]]||null},c=e=>l(i[bI],e),d=e=>l(i[ao],e),u=r[bh]||1,h=r[bx]||"normal",f=n(1,a(30,t)),p=s||h,m={name:r[aV],old_level:u,new_level:f,old_type:h,new_type:p,refused:[]}
r[bh]=f,r[bx]=p
const g=e=>{const t=d(e[ao])
return t?(t.technique_level||0)-(t[ay]||0):null},w=e=>{const t=g(e)
return null==t?null:e[ay]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bI])
if(!e)return null
t+=K(e,n(1,a[b$]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[ao])
return Boolean(t)&&("none"===t.core||t.mode&&ao!==t.mode)},b=e=>{const t=d(e[ao])
if(v(e))return e[ay]
const n=y(t)
return null!=n?n:a(23,t&&aM==typeof t[cp]?t[cp]:23)}
if((()=>{for(const e of r[aB]||[]){const t=y(d(e[ao]))
null!=t&&(e[ay]=t)}})(),o){for(const e of r[aB]||[]){const t=g(e)
if(null==t){m[c1][ap]("no Technique file for a row")
continue}const n=(e[az]||0)>0?f+3:f,s=a(b(e),n-t)
s>e[ay]&&(e[ay]=s)}return{sheet:r,report:m}}const _=25+3*(f-1),k=f+7,$=(r.flaws||[])[bo]((e,t)=>{return e+Y(r,(n=t.flaw,l(i.flaw,n)||(r[du]||[])[br](e=>V(e.flaw)===V(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=f,(bz===(t=p)?25+7*(e-1):[bH,cq,cr][ac](t)?10+3*(e-1):20+6*(e-1))+a(f+7,$)+j
var e,t},C=()=>(r[bA]||[])[bo]((e,t)=>e+K(c(t[bI])||{},t[b$],H(r,t)),0),N=(e,t=r[bA])=>(t||[])[bo]((t,a)=>t+((c(a[bI])||{}).stat_adjustments||[])[ad](t=>t.stat===e)[bo]((e,t)=>e+t.initial+n(0,a[b$]-1)*t.per_rank,0),0),O=()=>r[aB]||[],M=["strength","agility","mind","spirit","guts"],I={...r[aX]||{}},A=M[bo]((e,t)=>e+(I[t]||0),0)
if(A>_)m[c1][ap]("attributes over budget ("+A+"/"+_+"): unchanged")
else if(A>0){const e={}
for(const t of M)e[t]=(I[t]||0)/A
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-M[bo]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ad](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||M[a2](t)-M[a2](n)),I[n[0]]++,t--}r[aX]=I}for(let e=!0;e;){e=!1
const t=(r[bA]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[b$]-e.k[b$]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bI])
t&&!["boost-only","weaken-only"][ac](t.availability)&&(n[b$]+H(r,n)+1>Q(t,f)||(t[cc]||0)<=0||q()-C()<t[cc]||(n[b$]++,e=!0))}}const E=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bz===t?l+2+(e-1):[bH,"swarm",cr][ac](t)?6+2*s+3*i+3*r+4*o:cq===t?3+s+2*n(0,e-5):l})(f,p)+N("technique_points")-O()[bo]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[az]>0?n(0,a-(5*t[az]+3)):a)},0),T=()=>O()[ad](e=>!(e[az]>0||null==w(e)||v(e))),D=(e,t)=>e[ay]+1<=b(e)&&w(e)+1<=t
for(;;){const e=T()[ad](e=>w(e)<f&&D(e,f))
if(!e[ab]||E()<1)break
e.sort((e,t)=>w(e)-w(t)||O()[a2](e)-O()[a2](t)),e[0][ay]++}const F=T().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&E()>=1;){e=!1
for(const t of F)E()>=1&&D(t,f+3)&&(t[ay]++,e=!0)}for(const e of O()[ad](e=>e[az]>0&&null!=w(e)))for(;D(e,f+3)&&!((w(e)+1>5*e[az]+3?1:0)>E());)e[ay]++
E()<0&&m[c1][ap]("technique points overspent before build-up ("+E()+cd)
for(const e of O()){const t=w(e)
null!=t&&t>f+3&&m[c1][ap]("a Technique at "+t+" is above level + 3")}const W=r.stat_mods||{},z=t=>N(t)-N(t,e[bA]||[]),P=r[aX]||{},R=cq===p?15:Math.ceil((50+5*P.strength+10*P.guts+10*f+(W[dv]||0)+z(dv))*(bz===p?2:[bH,cr][ac](p)?.5:1))+S("healthBonus"),L=(8+2*P.spirit+2*P.mind+4*f+(W[a8]||0)+z(a8))*(bz===p?2:1)+S("staminaBonus")
return aM==typeof e.hp&&(r.hp=R),aM==typeof e[a9]&&(r[a9]=L),m.attributes_left=_-M[bo]((e,t)=>e+((r[aX]||{})[t]||0),0),m.skill_left=q()-C(),m.technique_left=E(),m.ultimate_slots_empty=n(0,a(4,Math.floor(f/5))-O()[ad](e=>e[az]>0)[ab]),m.max_hp=R,m[a8]=L,{sheet:r,report:m}}async function ee(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bj]))[ad](Boolean),n=t(e[aB],ao),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bv]((e,t)=>{e&&(i[ao][n[t]]=e)})
const r=a[aY](e=>e&&"boost"===e.core?t(e.skill_grants,bI):[]),o=[...s(t(e[bA],bI)[aL](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bv]((e,t)=>{e&&(i[bI][o[t]]=e)}),i}
