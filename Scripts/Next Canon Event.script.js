// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="operationAvailability",ag="resolved",ah="$name",aj="character",ak="referenceId",al="technique",am="primaryFaction",ao="change",ap="push",aq="faction",ar="diverged",au="slice",av="$referenceId",aw="specialization",ax="location",ay="stringify",az="status",aA="core_power",aB="ultimate_slot",aC="techniques",aD="some",aE="joins_faction",aF="replace",aG="update",aH="start_day",aI="people",aJ="goes_to",aK="toLowerCase",aL="startsWith",aM="concat",aN="entries",aO="number",aP="equipped",aQ="flatMap",aR="indexOf",aS="available",aT="accessories",aU="threat_rank",aV="cannot_be_there",aW="last_fired_day",aX="name",aY=". Run Do First for the exact update().",aZ="attributes",a$="text",a_="scheduled",a0="active",a1="delete",a2="inventory",a3="test",a4="findIndex",a5="next_occurrence",a6="list",a7="Calendar",a8="captured",a9="max_stamina",bb="stamina",bc="reduce",bd="string",bf="values",bg="factionTies",bh="fileTypeSlug",bi="advancement_history",bj="level",bk="spend: ",bl="join",bm="slug",bo="trackers",bp="headline",bq="result",br="find",bu="chg: ",bv="grows",bw="sources",bx="npc_type",by="paradise",bz="master",bA="skills",bB=": ",bC="quantity",bD="Story moves",bE="Last world update turn",bF="dead",bG="forEach",bH="uncertain",bI="Dangers",bJ="soldier",bK="skill",bL=", ",bM="item",bN="Canon day ",bO="place",bP="remembered",bQ="$slug",bR=".",bS="fields",bT="rank",bU="source",bV="disbanded",bW="offhand",bX="split",bY="isArray",bZ="items",b$="event",b_="relationships",b0="size",b1="Next canon event",b2=" ",b3="Not established",b4="world_changes_applied",b5="weapon",b6="moves",b7="resource_devil_fruits",b8="label",b9="records",cb="Player faction",cc="keys",cd="faction_stance",cf="upgrade_cost",cg="toUpperCase",ch="open",cj="faction_falls",ck="cactus-island",cl="marks",cm="isPlayer",co=" at ",cp="Day ",cq=" (",cr="wait: ",cu="replaces",cv="maximum_core_power",cw="flunky",cx="summon",cy="causes",cz="Sail voyage",cA="situation",cB="Items moved",cC="|",cD="remembered_older",cE="file",cF="Event",cG=")",cH="grand line",cI=" → ",cJ="not_formed",cK="eats_fruit",cL="obligation",cM="gains_item",cN="off: ",cO="mem: ",cP="currentState",cQ="travel",cR="Quest log",cS="island",cT="new world",cU="east-blue",cV="updates",cW="Where now",cX="played",cY="conflicts",cZ="person",c$="Character",c_="current",c0="history",c1="scale",c2="due",c3="until",c4="threat_level",c5="rank_held",c6="edition",c7="Canon day",c8="GM only. ",c9="refused",db="-",dc="content",dd="start",df="Location",dg="Deckhand",dh="game",dj="instead",dk="defeated",dl="threatLevel",dm="bond",dp="faction_status",dq="changed",dr=" is now ",du="civilian",dv="go: ",dw="days_remaining",dx="parse",dy="is dead",dz="Dormant",dA="ended_by",dB="source_mastery",dC="other_faction",dD="equip",dE="flaw_files",dF="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,b2).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON[dx](JSON[ay](a))},f=(game,e)=>u(game,cl,e),h=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[cl]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aG]({[e]:s})}(game,cl,e,t),p=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,m=e=>(e||[])[aQ](e=>String(e)[bX](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[a3](e),weight:t[bc]((e,t)=>e+Math.abs(t[2]),p[a3](e)&&!/^Day \d+: fought /[a3](e)?3:0)}})
function g(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=m(n[au](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[a$])[bl]("; ")
for(;t()[ab]>600&&e[1]?.dated;)e.splice(e[aR](e[ac](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[au](0,600),...n[au](2)]}return n}const w=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cC+s)[ab]>160?(n[ap](e+a),a=s):a=a?a+cC+s:s
return a&&n[ap](e+a),n},y=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],v=/^(chg|spend|mem|go|off): /,_=(t,n)=>JSON[dx](new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),b=y.slice(1,5),k="Next canon event",$="what changed",x="travels with the player",S=" Write what happened in outcome.",j=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,q={Igaram:"Mr. 8"},O=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],C=e=>e&&(e[ak]||e[av]),N=t=>e(t||"")[bX](db).map(e=>e[au](0,1)[cg]()+e[au](1))[bl](b2),M=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[a3](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a3](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a3](t)?t[aF](/#[0-9a-f]+$/i,"")[bX](db)[ac](Boolean).map(e=>e[0][cg]()+e[au](1))[bl](b2):e},I=(e,t)=>{const n=String(e??"")[aF](/\s+/g,b2).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},T=I,D=["place","island","sea","world"]
function E(e,t,n){const a="["+(D[ad](n)?n:bO)+"] "+String(t??"")[aF](/\s+/g,b2).trim()[au](0,180),s=(e[bP]||[])[au](),i=(e[cD]||[])[au]()
if(s[aM](i)[aD](e=>String(e)[aK]()===a[aK]()))return null
for(s[ap](a);s[ab]>8;)i[ap](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let A={}
async function F(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e[dc]||""))
return A=t?JSON[dx](t[1]):{},A}const z=e=>String(e??"")[aK]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,db)[aF](/^-|-$/g,""),W=e=>{const t=z(e)
return A[t]||t},R=z,L=e=>e&&Array[bY](e[cy])&&e[cy][ab]?e[cy].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=W(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aL](n+db)||a[ad](db+n)||n[aL](a+db))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ap]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ac](e=>e.last>=(n||0))
return r[br](t=>e[au](t[dd],t.last+1)[aD](e=>/arriv/i[a3](e[0])))||r[0]||i[i[ab]-1]}const P=async(game,e,t)=>{const n=await game.files("Lore").get("Script Data - Ranks"),a=/```json\s*([\s\S]*?)```/.exec(n?.[dc]||"")
return a&&JSON[dx](a[1]).ladders[aD](n=>{const a=n.rungs.map(e=>e[0]),s=a[aR](t)
return s>=0&&a[aR](e)>=s})},J=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,U=e=>[e[am],e[aq]][aM](e[bg]||[])[aD](e=>J[a3](e?.[bm]||(bd==typeof e?e[bX]("#")[0]:""))),G=e=>e&&e[bQ]&&e[av]?e[bQ]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,f=i[4*o+r%4],h=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(h<<f|h>>>32-f)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bl](""))[bl]("")}(e[av])[au](0,8):null,H={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Straw Hats' path only. Default: the island's saga."},island:{type:"string",optional:true,description:"The island when docked. Default: scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[bf](t||0)[aD](e=>null!=e))return a
const s=JSON[ay](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+bR+i,o=game.currentTurn,l=await d(game,!0),c=l[cl]?.["Bare runs"],u=c?.t===o?c.s:{},f=u[e]===r,h=a.next_call,p=!h||RegExp("run"+e,"i")[a3](h[aF](/\W/g,"")),m=p?"Nothing more. Write the story.":"Same answer. "+h
if(u[e]===r+"!")throw new Error(m)
return await l[aG]({marks:{...l[cl],"Bare runs":{t:o,s:{...u,[e]:r+(f?"!":"")}}}}),f?{...a,tell_them:m,next_call:p?null:h}:a}(game,"nextCanonEvent",c,async()=>{let{today:p,day:m,saga:D,island:z,leaving:J,left:V,happened:Z,diverged:K,reviewed:Q,instead:Y,timing:te,world_update_turn:ne,ms:ae}=c,se=ae?20:null!=ne?24:28,ie=ae?64:96
const re={today:p??m,island:z,saga:D,leaving:J,left:V,world_update_turn:ne},oe=[...Object[bf]({...re,today:p}),m,Z,K,Y,Q].every(e=>null==e),le=Date.now(),ce=()=>Date.now()-le>(ae||2e3)
let de=0,ue=0
const fe=e=>de+e+ue<=ie
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[av]||e[ak]
if(s)a.add(s)
else for(const s of Array[bY](e)?e:Object[bf](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bY](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b0]}
game={currentState:e[cP],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{de++
const s=await a.get(e,t)
return de+=n(s,t),s},getMany:async(e,t)=>{de+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)de+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const he=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bO]?.[cE]?.[ak]&&(await f(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,he))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=_(e[dc],"json"),i=_(e[dc],"state")
const t=i.recruitments
if(!i.forms[ab]||!i[bZ][ab]||!i.films||4!==t[ab]||4!==s(t.map(e=>e[2]))[b0]||t[aD](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aD]((e,t)=>!(1===t||t>3&&null===e||bd==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=y[aQ](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const pe=await async function(game,e){const t=e[aI][br](e=>e[cm]),n=H[t?.[cE]?.[ak]]
if(!n||e[cQ]||e[bo][aD](e=>"Valor combat"===e[aX]))return null
const[a,s,i,r=df]=n,o=(t,n)=>e[bo][br](e=>e[aX]===t)?.[bS][br](e=>e[b8]===n),l="Set the opening in "+a+co+s+" with "+i+aY,c=o("Do first","Now")?.[a$],d="Place "+t[aX]+co+s+" in "+a+aY,u=c===l||c===d,f="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bO]?.[cE]?.[ak]
if(!u&&(game.currentTurn>1||!o(cR,"Main quest")?.[bZ]?.[aD](e=>"Decide what to do about the trouble in front of you."===e[a$]&&(!e.state||ch===e.state))))return null
if("Not set"!==o(cR,"Current season")?.[a$]||"No season planned."!==o("Episode","Question")?.[a$]||b3!==o(b1,cF)?.[a$])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bO]?.[cE]?.[ak]!==h[av]
if(p&&!f)return null
const m=e[aI][br](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cE]?.[ak]),g=dg===i?null:await game.files("Character").get(i)
if(!g&&dg!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+bR}
const w=e[aI][aD](e=>g?e[cE]?.[ak]===g[av]:e[aX]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],_=(e,t,n)=>v[ap]({id:"current-state",op:e,field:t,value:n})
m&&_("remove",aI,m[aX]),p&&_("set",bO,G(h)),!p&&w||_("add",aI,{...g?{id:G(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&_("set","people["+t[aX]+"].position",s)
const b=y?d:l
return c!==b&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:dh,fields:[{kind:a$,label:"Now",text:b}]}}}),{tell_them:"Open in "+a+co+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[ay]({edits:v})+cG}}(game,he)
if(pe)return pe
const me=!he[cQ]&&he[bo][br](e=>"Sail confirmation"===e[aX]),ge=me?.[bS]?.[0]?.[a$],we=/^Starting /[a3](ge)
if(me&&!we&&(J||V||(Z||[])[aD](e=>/departure from/i[a3](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const ye=we&&!V&&null==ne&&(J||Z||K||Y||Q)&&await(game=>u(game,"jobs",cz))(game),ve=ye?.departure&&!ye.started
ve&&(re[cS]=z=ye.port||z,re.leaving=J=!0),J&&(te=null)
const _e=he[bO]?.[aX]||"",be=he[cQ]?.from
z=M(z),o[aD](e=>e[2]&&e[2]===W(z||_e||be))||await F(game)
const ke=he[bo],$e=/\d+/.exec(p??m??he.time?.day??/\bday\s+(\d+)/i.exec(he.time?.[b8]||he.time)?.[1])
if(!$e)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
re.today=p=t($e[0]),te&&(te=I(te,150))
const xe=e=>W(M(e)),Se=(e,t)=>!!e&&!!t&&(e===t||e[aL](t+db)||t[aL](e+db)),je=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aL](t[2]+db))
z||=[J&&be,_e,!_e&&be][br](e=>e&&o[aD](t=>je(xe(e),t)))||""
const qe=ke[br](e=>"On Ship"===e[aX]),Oe=qe?.[bS][br](e=>b9===e.kind&&"Current Sea"===e[b8]),Ce=e(Oe?.[aN]?.[0]?.ref?.[aX]||""),Ne=Ce[aK]()
if(!V&&D){const e=Ne[ad](cT),t=e||Ne[ad](cH)||Ne[ad](by),n=(e,t,n)=>new Error("The crew is in "+Ce+bB+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cU===D&&t)throw n("the East Blue saga",by,cU)
if(b[ad](D)&&e)throw n(D,"fish-man-island",D)}if(!D&&z){let e=1e9
for(const t of y)for(const n of r[t]||[])je(xe(z),n)&&Math.abs(n[1]-p)<e&&(e=Math.abs(n[1]-p),D=t)}const Me=ke[br](e=>b1===e[aX]),Ie=(e,t=a6)=>Me?.[bS][br](n=>n.kind===t&&n[b8]===e),Te=t=>(t?.[bZ]||[]).map(t=>e(t[a$]||"")),De=Te(Ie(a7)),Ee=e=>De[ac](t=>t[aL](e))[aQ](t=>t[au](e[ab])[bX](cC))[ac](Boolean),Ae=s(Ee(bu)),Fe=e=>(e?.world_changes||[])[ac](t=>t&&!i.recruitments?.[aD](([,n,a,s,,i])=>e[aH]<=n&&(cj===t[ao]&&i===a+"-pirates"&&t[aq]?.[bm]===i&&e[aH]===n||t[aj]?.[bm]===a&&(aE===t[ao]&&t[aq]?.[bm]===s||aJ===t[ao]&&"crew"===t.to)))),ze=e=>Fe(e)[ac](t=>ar===dt(e)?Lt[e[ah]]&&bv===t[ao]&&!j[a3](t[aj]?.[bm]):aJ!==t[ao]),We=[],Re=t=>![$,""][ad](e(t.outcome||"")[aK]()[aF](/^\s+|[\s.!?]+$/g,"")),Le=s((Y||[])[ac](e=>e[b$]&&!Re(e)).map(e=>e[b$])),Be=[...(Y||[])[ac](e=>e[b$]&&Re(e)).map(e=>({name:e[b$],to:ar,result:T(e.outcome,400),updates:e[cV]||[]})),...(Z||[]).map(e=>({name:e,to:ag})),...(K||[]).map(e=>({name:e,to:ar}))]
if(!ae){const e=await scripts.otherShips({calendar:JSON[ay]({stay:{island:z,leaving:!(!J&&!V)}})})
ie-=e.looks,se-=e.saves}const Pe=await f(game,cW)||{},Je=Pe[bF]||{},Ue=e=>o[a4](t=>t[0]===e),Ge=[],He=[],Ve=[],Ze=s(),Ke=new Map,Qe=[],Ye=new Map,Xe=new Map,et=s(),tt=s(),nt=s(),at=async e=>{const t=[...s(e[ac](e=>!Xe.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bG]((t,n)=>Xe.set(t,e[n]||null))}return e.map(e=>Xe.get(e)||null)},st=e=>e?.[cy]?.[aD](e=>e[az]&&"intact"!==e[az]),it=[],rt=[]
let ot=0
const lt=e=>game.files("Character").get(e),ct=e=>game.files("Faction").get(e),dt=e=>Ke.get(e[ah])||e[az],ut=async(e,t)=>{await e[aG]({status:ag,last_fired_day:t}),ot++,Ke.set(e[ah],ag),Ye.set(e[ah],t),et.add(e[ah])},ft=async(e,t)=>et[b0]>=16||ot>=(Yn?14:21)?(Qn[ap](e[ah]),!1):await bn(e,t,!1,Yn?37:25)&&!await ut(e,t),ht=(e=>e[aI][ac](e=>e[cm]).map(e=>({name:e[aX],referenceId:C(e[cE]),player:1}))[aM](e[bo][ac](e=>"Party"===e[aX])[aQ](e=>e[bS]||[])[ac](e=>b9===e.kind&&cb!==e[b8])[aQ](e=>(e[aN]||[]).map(e=>e.ref)[ac](Boolean))))(he),pt=ht.map(e=>e[aX])[ac](Boolean),mt=pt[aD](e=>j[a3](e)),gt=(e,t)=>{const n=C(e)||C(e?.[cE])
return n?n===C(t):R(e?.[aX])===t[bm]},wt=he[bo][aQ](e=>/^(Split Party|Guests aboard)$/[a3](e[aX])&&e[bS]||[])[aQ](e=>e[aN]||[]).map(e=>e.ref)[ac](Boolean),yt=e=>[...ht,...wt][aD](t=>gt(t,e)),vt=he[bo][br](e=>"Party"===e[aX])?.[bS]?.[br](e=>cb===e[b8])?.[aN]?.[0]?.ref,_t=vt&&!/^straw hat/i[a3](vt[aX])?await ct(C(vt)||C(vt[cE])||vt[aX]):null,bt=_t?.treasury_closed&&!he[aI][aD](e=>e[cm]&&e[cE]&&C(e[cE])===C(_t.boss)),kt=e=>_t&&!bt&&e?.[am]&&gt(vt,e[am]),$t=Pe[cX]=[...s([...Pe[cX]||[],...!ae&&Z||[]])][au](-12)
$t[ab]||delete Pe[cX]
const xt=(e,t,n)=>Je[e]||[t?.vital_status,t?.[af]][ad](bF)?dy:/^(captured|neutralized)$/[a3](t?.[af])&&t[af]!==i.base[C(n)]?.[2]?"is "+t[af]:n&&(yt(n)||kt(t))?x:"",St=(e,t)=>{const n=t&&!gn(e)[aD](e=>C(e)===C(t))&&xt(t[ah],t,t)
return dy!==n&&$t[ad](e[ah])?"":n},jt=[],qt=[]
for(const e of Le)jt[ap]("Not ruled: "+e+bR+S)
const Ot=Ie(cF,a$)?.[a$],Ct=e=>De[br](t=>t[aL](e+bB))?.[au](e[ab]+2),Nt=Ct(dd),Mt=!Me||!Ot||b3===Ot,It=/^\d+$/[a3](Nt)?t(Nt):Mt?p:0,Tt=z||_e||be||"",Dt=e=>{const t=W(e)
return"arlong-park"===t?"conomi-archipelago":t},Et=e=>Dt(o[Ue(e[ah])]?.[2]||e[ax]?.[bm]||e[ax]?.[bQ]||e[ax]?.[aX]||(bd==typeof e[ax]?e[ax]:"")),At=[Tt,_e][ac](Boolean).map(Dt),Ft=e=>At[aD](t=>Se(t,e)),zt=JSON[ay](Pe),Wt=Pe.states||{},Rt=Pe.review||{},Lt=Pe[dj]||{},Bt=s([...he[aI].map(e=>e[cE]),...ht].map(C)[ac](Boolean)),Pt=e=>Bt.has(C(e))||pt[aD](t=>R(t)===(e[bQ]||e[bm])),Jt=e=>(i.needs[Ue(e)]||[]).map(e=>o[e][0]),Ut=Pe[cY]||{},Gt=e=>{tn.add(e),sn()},Ht=e=>{tn.has(e)||(jt[ap]("Missing World Event: "+e),Gt(e))},Vt=e=>tn.has(e[ah])||Zt&&"*"!==(o[Ue(e[ah])]?.[3]||"*")||Ft(Et(e)),Zt=Pe.hat,Kt=Pe.freed,Qt=s(),Yt=s(),Xt=e=>e[1]<=p&&e[1]>=It
if(delete Pe.freed,Zt){const e=async e=>(await at(e[ac](e=>e[1]>=It).map(e=>e[0])))[aD](e=>/^(scheduled|active)$/[a3](e?.[az]))
for(const t of Pe[ch]||[]){const n=o[ac](e=>e[3]===t&&Xt(e))
if(await e(n))for(const e of n)Qt.add(e[0])}for(const t of o)"*"===t[3]&&Xt(t)&&!await e(Jt(t[0]).map(e=>o[Ue(e)]))&&Yt.add(t[0])}const en=e=>{const t=Zt&&o[Ue(e)]
return!!t?.[3]&&Xt(t)&&!Qt.has(e)&&!Yt.has(e)}
for(const e of Object[cc](Rt))en(e)&&delete Rt[e]
const tn=s((Pe.local||[])[ac](e=>!en(e))),nn=Pe.passengers||{},an=s(),sn=()=>{an.clear()
for(const e of Object[cc](Rt))an.add(e)
for(let e=-1;e!==an[b0];){e=an[b0]
for(const[e,t]of Object[aN](i.needs))!en(o[e][0])&&t[aD](e=>tn.has(o[e][0])||an.has(o[e][0]))&&an.add(o[e][0])}}
sn()
const rn=new Map,on=new Map,ln=[],cn=s(),dn=s(),un=new Map
let fn=!1
const hn=e=>it[aD](t=>t[aX]===e&&ag===t.to)?2:et.has(e)?1:0,pn=()=>i[bZ][aD](([e])=>2===hn(e)&&et.has(e)),mn=e=>C(e)&&aj===e[bh],gn=e=>[...new Map([e.subject,...e.requires_people||[]][ac](mn).map(e=>[C(e),e]))[bf]()],wn=async(e,t)=>{t<40&&pn()&&(t=52)
const n=o[Ue(e[ah])],a=new Map,s=new Map,r=i.outcomes[e[ah]]||{}
for(const t of[...gn(e),...(e.cast||[])[ac](e=>r[e[bm]]),...Fe(e)[aQ](e=>bT===e[ao]?[]:[e[aj],e[cZ]])])mn(t)&&a.set(C(t),t)
for(const t of[n?.[2],...Fe(e).map(e=>R(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:ax})}ax===e[ax]?.[bh]&&s.set(C(e[ax]),e[ax])
const l=[...a[cc](),...s[cc]()]
if(!fe(t+l[ac](e=>!rn.has(e))[ab])||ce())return null
for(const[e,t]of[[c$,a],[df,s]]){const n=[...t[bf]()][ac](e=>!rn.has(C(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>rn.set(C(n[t]),e))}return l.map(e=>[rn.get(e),s.has(e),e,(a.get(e)||s.get(e))[bm]])},yn=e=>/ - (Departure|Straw Hats depart) /[a3](e),vn=(e,t)=>{const n=ke[br](e=>"Split Party"===e[aX])?.[bS][aQ](e=>e[aN]||[])[ac](e=>!e[bS]?.[aD](e=>"Whereabouts & Task"===e[b8]&&/^with the party/i[a3](e[a$]))),a=gn(e)[ac](e=>j[a3](e?.[bm])),s=e=>ht[aD](t=>gt(t,e)),i=t&&a[aD](s)
return a.map(e=>[C(e),s(e)||!!i&&he[aI][aD](t=>"ally"===t.side&&gt(t,e)),!!n?.[aD](t=>gt(t.ref,e))])},_n=e=>e[aD](e=>e[2])||e[aD](e=>e[1])&&!e.every(e=>e[1]),bn=async(e,t,n,a,s,r,c=0)=>{const d=e[ah],u=Ue(d),f=Jt(d),h=n&&!t&&!r&&!Rt[d],m=h?[]:f[ac](e=>tn.has(e)||an.has(e)),g=e=>(n&&(qt[ap](...e),jt[ap](d+" waits. Rule first on "+e[bl](" and ")+bR)),!1)
if(m[ab])return g(m)
if(c&&e[aH]>p)return jt[ap](d+" comes first. If both happened, send both."),!1
if(!h&&f[aD](e=>cn.has(e)))return cn.add(d),!1
if((n&&t||c)&&f[ab]){if(!fe(a+f[ac](e=>!Xe.has(e))[ab]))return cn.add(d),!1
for(const[e,t]of(await at(f))[aN]()){if(!t)return Ht(f[e]),!1
if(!Ke.has(t[ah])&&!en(t[ah])&&[a_,a0][ad](t[az])&&!await bn(t,null,!1,a,!1,null,c+1))return cn.has(t[ah])?(cn.add(d),!1):g([t[ah]])}}if(c>1&&e[aH]<It&&!st(e)&&!f[aD](e=>Lt[e]))return!0
const y=yn(d)
let v
if(y&&(v=vn(e,n),t&&(n||s||e[aH]>=It)&&_n(v)))return jt[ap](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Gt(d),!!s
const _=Pe[bH]?.[ad](d)?f[ac](e=>!Xe.has(e)):[]
if(!fe(a+_[ab]))return s||cn.add(d),!1
await at(_)
const b=await wn(e,a)
if(!b)return s||cn.add(d),!1
const k=f[ac](e=>Lt[e]||ar===(Ke.get(e)||Xe.get(e)?.[az])).map(e=>e+cI+(Lt[e]||"did not happen"))
y&&(n&&t||Rt[d])&&(e[aH]>p||Ft(Et(e)))&&k[ap]((e[aH]>p?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const $=[],S=[],q={people:[],places:[],names:{}},O=Fe(e),M=he[bO]?.[aX],I={people:[],places:[],names:{}},D=o[u]?.[2],E=M&&D&&!Qt.has(d)&&!Se(xe(M),xe(D))
for(const[a,c,f,h]of b){const m=i.base[f],g=gn(e)[aD](e=>C(e)===f)
if(!a||!m){!a&&g||k[ap](h+" needs a live record check")
continue}const w=c?cP:cA,y=a[w]||"",v=l(y),_=Wt[f],b=[],A=v!==(_?_[0]:m[0]),F=!c&&xt(a[ah],a,a),z=!c&&St(e,a),W=A&&!c&&!s&&(Pe.noted?.[f]?.[0]!==v||Pe.noted[f][1]===u)&&!j[a3](a[bQ]);(W||z&&O[aD](e=>aJ===e[ao]&&C(e[aj])===f))&&(q[aI][ap](f),q.names[f]=a[ah],W&&((Pe.noted||={})[f]=[v,u]))
const R=s||c||g&&F!==x&&(F||E&&Pt(a))
!c&&E&&Pt(a)&&(n||e[aH]>=p||!pt[ad](a[ah]))&&b[ap]("Here in "+M+", away from "+N(D)),A&&b[ap](y||w+" cleared"),s&&Pe.at[f]?.[1]>u&&b[ap]("Later confirmed stop at "+Pe.at[f][0]),(a[af]||aS)!==(_?.[2]||m[2])&&b[ap](a[af]||aS),R&&b[ab]&&!s&&(c?I.places[ap](h):(I[aI][ap](f),I.names[f]=a[ah])),l(a.notes)!==m[1]&&b[ap](a.notes||"Notes cleared"),(a[am]?.[bm]||"")!==(_?.[3]??m[3])&&b[ap](a[am]?.[bm]||"faction changed")
const L=c?[...a[cD]||[],...a[bP]||[],a.placeMemoryState]:(a[b_]||[])[aQ](e=>[e[c_],...e[c0]||[],...e.told||[]])
for(const e of L.reverse())!e||m[ad](l(e))||Pe.printed?.[ad](l(e))||b[ap](e)
R&&b[ab]&&k[ap](a[ah]+" — "+b[bl](" / "))
const B=O[br](e=>C(e[aj])===f&&aJ===e[ao]&&/^with /[a3](e.to))
if(B&&n&&t&&M&&D&&!E&&!b[ab]&&Pt(a)&&!pt[ad](a[ah])&&S[ap]([f,[B.to,u]]),!t&&!r||A||z||!c&&(Pt(a)||Je[a[ah]])||_&&_[1]>=u||(t||p)<=Pe.joinDay?.[f]||s&&(_||b[ab]))continue
const P=O[ac](e=>C(e[aj])===f),J=P[br](e=>[bF,dk,a8][ad](e[ao])),U=P[br](e=>aJ===e[ao])?.to,G=P[br](e=>aE===e[ao])
let H=i.outcomes[d]?.[h]
J&&(H=J[ao]+(J.whereabouts?". "+J.whereabouts:bR)),H||!c||!e[bp]||f!==C(e[ax])&&h!==o[u]?.[2]||(H=e[bp]),!H&&U&&(H="crew"===U?"Travels with the Straw Hats.":"gone"===U?"Out of reach.":/^with |^At sea:/[a3](U)?"Travels "+U[aF](/^At sea: /,"at sea in ")+bR:"At "+U+bR),!H&&G&&(H="Now with the "+N(G[aq][bm])+bR),r&&(H=r[br](e=>e[aX]===a[ah])?.[a$]),H&&$[ap]({f:a,id:f,field:w,i:u,alternate:!!r,text:T((cp+(t||p)+(J&&!r?bB:". ")+H)[bX](/\s+/)[au](0,50)[bl](b2),480)})}if(s&&k[ab])return jt[ap](d+". Check the live records. "+T(k[bl](" / "),340)),!0
const A=Vt(e),F=gn(e),z=[],W=F.map(t=>{const n=rn.get(C(t)),a=n?.[ah]||t[bm],s=n&&e[aH]>=It?xt(a,n,t):""
return!s||A&&s==x||z[ap](a+b2+s),a+cq+(n?s||"free":"broken link")+"): "+T(n?.[cA],140)}),R=A&&F[aD](yt),L=z[bl]("; ")
if(!s&&(k[ab]||L||Rt[d])){if(I[aI][ab]||I.places[ab]?Ut[d]=I:delete Ut[d],h)return!0
const t=[...f,...(e[cy]||[]).map(e=>e.condition+cq+e[az]+cG)],a=l(JSON[ay]([d,k,t,e.description,O,L,...v||[]]))
if(!n||Rt[d]!==a||!Q?.[ad](a)){if(n||Rt[d]!==a||(fn||Le.has(d))&&!ln[aD](e=>e[b$]===d)){if(ln[ab]>=3)return n&&cn.add(d),!1
delete Rt[d],ln[ap]({event:d,reviewed:a,proposed:T(e.description,320),people:W[au](0,6),...L&&{cannot_be_there:L},requires:t[au](0,6).map(e=>T(e,220)),changed:k[au](0,6).map(e=>T(e,380))}),Rt[d]=a,sn(),A&&un.set(d,R)}return!1}}if(c&&(st(e)||e[aH]>=It&&Vt(e)))return Gt(d),!1
if(ot+$[ac](e=>!on.has(e.id))[ab]>20)return cn.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&ze(e)[ab]>0&&!e[b4])(e)&&!Ae.has(e[ah])&&(w(bu,[...Ae,e[ah]])[ab]>2||(Ae.add(e[ah]),0))))(e))return cn.add(d),!1
if((n&&tn[a1](d)||Rt[d])&&(delete Rt[d],sn()),h&&q[aI][ab]&&(Ut[d]=q),t&&!s){q[aI][ab]?Ut[d]=q:delete Ut[d]
for(const[e,t]of Object[aN](Ut))Ue(e)<u&&(t[aI]=t[aI][ac](e=>!O[aD](t=>C(t[aj])===e&&[aJ,aE][ad](t[ao]))||(delete t.names[e],!1)),t[aI][ab]||t.places[ab]||delete Ut[e])}if(!k[ab])for(const[e,t]of S)nn[e]=t
dn.add(d)
for(const e of $)(!on.has(e.id)||on.get(e.id).i<u)&&(on.has(e.id)||ot++,on.set(e.id,e))
return!0},kn=s([...Le,...Be[ac](e=>ag!==e.to).map(e=>e[aX]),...Object[cc](Rt),...Object[cc](Pe.ruled||{})]),$n=s(Be[ac](e=>ag===e.to).map(e=>e[aX])),xn=async e=>e&&e[aH]<=p&&!st(e)&&!(yn(e[ah])&&_n(vn(e,!0)))&&!!await wn(e,ie-39)&&!gn(e)[aD](t=>{const n=rn.get(C(t)),a=n&&xt(n[ah],n,t)
return a&&!(a==x&&Vt(e))})
for(const e of[...$n]){const t=[e]
for(const n of t){const a=Jt(n)[ac](e=>!$n.has(e)&&!t[ad](e)&&(tn.has(e)||an.has(e)))
if(a[aD](e=>kn.has(e))||(a[ab]||n!==e)&&!await xn((await at([n]))[0])){t[ab]=0
break}t[ap](...a)}for(const e of t)$n.has(e)||($n.add(e),Be[ap]({name:e,to:ag}))}if(Be.sort((e,t)=>Ue(e[aX])-Ue(t[aX])),it[ap](...Be[au](0,16)),rt[ap](...Be[au](16)),it[ab]){const t=await at(it.map(e=>e[aX]))
for(let n=0;n<it[ab];n++){const a=t[n],s=it[n]
if(a)if(tt.add(a[ah]),Pe.ruled&&delete Pe.ruled[a[ah]],Ue(a[ah])<0&&a.world_changes?.[aD](e=>aE===e[ao]))jt[ap]("Use World Update with recruit for "+a[ah]+bR)
else if(ag!==a[az]&&ar!==a[az]||a[az]===s.to){if(!Ke.has(a[ah]))if(a[az]===s.to||await bn(a,ag===s.to?p:null,!0,ie-39,!1,s[cV])){if(Ke.set(a[ah],s.to),Xe.set(a[ah],a),Xe.set(s[aX],a),a[az]!==s.to&&(ag===s.to&&e(a[bp]||"").trim()&&Qe[ap](a),s[bq]&&(Lt[a[ah]]=s[bq]),await a[aG](ag===s.to?{status:ag,last_fired_day:p}:{status:ar,...s[bq]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+p+". "+s[bq]}:{}}),ag===s.to?(Ye.set(a[ah],p),et.add(a[ah])):Ze.add(a[ah]),ot++,Ge[ap](a[ah]+bB+s.to),s[bq])){const e=[...gn(a),...Fe(a)[ac](e=>aJ===e[ao]).map(e=>e[aj])].map(e=>rn.get(C(e))?.[ah])[aM]((s[bq].match(new RegExp(j[bU]+"(?! (?:family|house))","gi"))||[]).map(e=>e[0][cg]()+e[au](1)[aK]()))
for(const t of e)!t||pt[ad](t)||he[aI][aD](e=>e[cm]&&e[aX]===t)||[...on[bf]()][aD](e=>e.f[ah]===t)||nt.add(t)}}else s[bq]&&((Pe.ruled||={})[a[ah]]={outcome:s[bq],updates:s[cV]}),cn.has(a[ah])&&We[ap](s)}else Ve[ap](a[ah]+" is already "+a[az])
else He[ap](s[aX])}}if(Le[b0])for(const e of await at([...Le][au](0,3)))e&&await bn(e,null,!1,50)
const Sn=[],jn=D?r[D]:null
let qn=null
if(mt&&jn){const e=jn[a4](e=>e[1]>=p),t=e<0?jn[ab]:e
qn=B(jn,Tt,n(0,t-(J?1:0)))
const a=_e?B(jn,_e,n(0,t)):null
J||null==ne||!z||!qn||a&&a[dd]===qn[dd]||(J=!0,qn=B(jn,Tt,n(0,t-1)))}const On=Ct("scan")
let Cn=On&&!Kt?n(0,Ue(On)):0
"end"!==On||Kt||(Cn=o[ab])
for(const e of Pe.wait||[])!an.has(e)&&!tn.has(e)&&!en(e)&&Ue(e)>=0&&(!Pe[bH]?.[ad](e)||o[Ue(e)][1]<=p&&!De[ad](cr+e))&&(Cn=a(Cn,Ue(e)))
const Nn=[...s([...De[ac](e=>e[aL](cr)).map(e=>e[au](6)),...tn])][ac](e=>Ue(e)>=0&&!en(e)),Mn=[]
let In=Cn
for(;In<o[ab]&&o[In][1]<=p&&Mn[ab]<(pn()||Pe.thin?7:16);In++)en(o[In][0])||Mn[ap](o[In])
for(const e of o)Yt.has(e[0])&&!Mn[ad](e)&&Mn[ap](e)
const Tn=o[a4](e=>e[1]>p),Dn=Ct("ahead"),En=Dn?Ue(Dn):-1,An=Tn<0?-1:n(Tn,En>=0&&o[En][1]>p?En:Tn)
let Fn=An<0?[]:o[au](An,An+8)
const zn=Nn.map(e=>o[Ue(e)]),Wn=[...o[ac](e=>Qt.has(e[0])),...qn?jn[au](qn[dd],qn.last+1)[ac](e=>!en(e[0])&&!Qt.has(e[0])):[]],Rn=s(Wn.map(e=>e[0]))
for(const e of Ze)delete Rt[e],tn[a1](e)
sn()
const Ln=[...new Map([...zn,...Mn,...Fn,...Wn].map(e=>[e[0],e]))[bf]()],Bn=Ln.map(e=>e[0]),Pn=Bn[ab]?await at(Bn):[],Jn=new Map(Bn.map((e,t)=>[e,Pn[t]])),Un=e=>{const t=Jn.get(e),n=t&&dt(t)
return a_===n||a0===n}
for(let e=1;e<(Pe.thin?1:3)&&An>=0&&!(Fn[ac](e=>Un(e[0]))[ab]>=5);e++){const e=o[au](An+Fn[ab],An+Fn[ab]+8)
if(!e[ab])break
const t=await at(e.map(e=>e[0]))
e[bG]((e,n)=>Jn.set(e[0],t[n])),Fn=Fn[aM](e)
for(const t of e)Ln[ad](t)||Ln[ap](t)}Ln.sort((e,t)=>Ue(e[0])-Ue(t[0]))
const Gn=Ln.map(e=>Jn.get(e[0])),Hn=e=>Un(Ln[e]?.[0]),Vn=[ck,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ad](R(_e))?_e:Tt,Zn=ck===R(Vn),Kn=i[bZ][ac](([e,t])=>!en(e)&&t<=p||Xe.has(e)).map(e=>e[0])
await at([...Ae,...Kn])
const Qn=[],Yn=mt&&!V&&!Zn&&Ln[aD](([e],t)=>Hn(t)&&Rn.has(e)&&/ - Arrival (at|in) /[a3](e))
for(let e=0;e<Ln[ab];e++){const t=Gn[e],[n,a]=Ln[e]
if(!t&&a<=p&&Ht(n),Hn(e)&&!cn.has(n)&&!an.has(n))if(a<=p&&st(t))await bn(t,null,!1,25)&&Gt(n)
else if(a<It&&!Rn.has(n)&&!tn.has(n))await ft(t,a)
else if(mt&&!V&&!Zn&&Rn.has(n)&&/ - Arrival (at|in) /[a3](n)){if(!await bn(t,p,!1,25))continue
await ut(t,p),Ge[ap](t[ah]+": resolved (the crew reached it)")}else(a<=p||(J||V)&&Rn.has(n))&&await bn(t,null,!1,25)&&a<=p&&Vt(t)&&Gt(n)}const Xn=e=>an.has(e)||cn.has(e),ea=[]
if(mt&&(J||V))for(let e=0;e<Ln[ab];e++)Hn(e)&&!Xn(Ln[e][0])&&Rn.has(Ln[e][0])&&ea[ap]({name:Ln[e][0],day:Ln[e][1],causes:L(Gn[e])})
const ta=s(ea.map(e=>e[aX])),na=Tt?Dt(Tt):"",aa=e=>{const t=Dt(e)
return Se(na,t)},sa=!!z&&!J&&!V,ia=[]
let ra
const oa=[]
for(let t=0;t<Ln[ab];t++){const[n,a]=Ln[t],s=st(Gn[t])
if(ra||=cn.has(n),!Hn(t)||Xn(n)||a>p||a<It&&!s&&!tn.has(n)||ta.has(n))continue
const i=Gn[t]&&Gn[t].danger
if(i&&i.id&&cS===i[c1]&&c2===(i.starts||c2)&&sa&&e(i.where||"")[bX]("+")[aD](aa)&&!s){ia[ap]({name:n,day:a})
continue}if(mt&&!J&&Rn.has(n))continue
const r=Gn[t],o=Et(r)
if(sa&&a===p&&!s&&Ft(o))[...ia,...oa][aD](e=>e.day===a)||(ia[ap]({name:n,day:a,met:1,tell:Pe.met!==n}),Pe.met=n)
else if(tn.has(n)||s||Ft(o))oa[ap]({name:n,day:a,causes:L(r)})
else{if(ra||!await ft(r,a)){ra||=cn.has(n)||Qn[ab]
continue}a>It&&e(r[bp]||"").trim()&&Qe[ap](r),Ge[ap](r[ah]+": resolved (off-screen)")}}const la=Ln[ac]((e,t)=>e[1]<=p&&Hn(t)&&!an.has(e[0])&&(Nn[ad](e[0])||Mn[ad](e))).map(e=>e[0])[au](0,9),ca=Mn[br](e=>{const t=Ln[aR](e)
return t>=0&&Hn(t)&&!an.has(e[0])&&e[1]<=p&&!la[ad](e[0])}),da=ca?Ue(ca[0]):In,ua=da>=o[ab]?"end":o[da][0],fa=da<o[ab]&&o[da][1]<=p&&!ca&&la[ab]<9
let ha="",pa=!1
for(let e=0;e<Ln[ab];e++)if(Ln[e][1]>p&&Hn(e)){ha=Ln[e][0]
break}!ha&&An>=0&&An+Fn[ab]<o[ab]&&(ha=o[An+Fn[ab]][0],pa=!0)
const ma=await at(i.films.map(e=>e[0]))
for(let e=0;e<i.films[ab];e++){const[t,n]=i.films[e],a=ma[e]
if(!a||V)continue
const s=dt(a),r=aO==typeof a[a5]?a[a5]:n
if(!(a_!==s&&a0!==s||r>p))if(r<It&&!st(a)&&ot<16){if(!await bn(a,r,!1,20))continue
await ut(a,r)}else(r>=It||st(a))&&await bn(a,null,!1,10)&&oa[ap]({name:t,day:r,causes:L(a)})}if(!it[ab]&&!ot&&fe(30)&&Pe.at){const e=Object[aN](nn)[br](([e])=>!Bt.has(e)),t=e||Object[aN](Pe.at)[br](([e,[,t]])=>!Wt[e]&&o[t]&&!Pe.inspected?.[ad](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await at([i]))[0],l=ag===r?.[az]&&r[aW]&&Fe(r)[aD](e=>aJ===e[ao]&&C(e[aj])===n&&e.to===a)
l||jt[ap]("Confirm "+i+" against the live records."),l&&!await bn(r,r[aW],!1,23,!0)||((Pe.inspected||=[])[ap](s),e&&(on.has(n)&&(Pe.at[n]=[a,s]),delete nn[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of on[bf]()){await e[aG]({[n]:s})
const r=Wt[t]||[]
r[0]=i?cX:l(s),r[1]=a,Wt[t]=r}const ga=Date.now()-le>(ae||2200),wa=Ie(bI),ya=new Map(Te(wa)[ac](Boolean).map(e=>[e[bX](cC)[0],e])),va=[...ya[bf]()][bl]("\n"),_a=e=>{const[n,a,s,i,r,o,l,...c]=e[bX](cC)
return{id:n,scale:a,where:s,until:i,chance:t(r)||0,seen:o,faction:l,meet:c[bl](cC)}},ba=e=>[e.id,e[c1],e.where,e[c3],e.chance,e.seen,e[aq]||"",e.meet][bl](cC),ka=new Map,$a=async e=>(ka.has(e)||ka.set(e,await ct(e)),ka.get(e)),xa=["destroyed",bV,"remnant"],Sa=[],ja=async(e,t,n)=>{if(!e||xa[ad](e[az]))return
const a={}
n&&cJ===e[az]&&(a[az]=a0)
for(const n of[c4,dl])O[aR](t)>O[aR](e[n]||dz)&&(a[n]=t)
Object[cc](a)[ab]&&(await e[aG](a),ot++,Sa[ap](e[ah]+(a[az]?" is now active":"")+(a[c4]||a[dl]?(a[az]?", threat ":" threat rises to ")+t:"")))},qa=s()
for(const e of Xe[bf]())if(e&&Array[bY](e.ends_danger)&&ag===dt(e))for(const t of e.ends_danger)qa.add(t),ya[a1](t)
for(const n of s(Xe[bf]())){const s=n&&n.danger
if(!s||Xn(n[ah])||!s.id||!s[c1]||qa.has(s.id)||ga&&!et.has(n[ah]))continue
if(s[dA]&&e(s[dA])!==n[ah]){const[t]=await at([e(s[dA])])
if(t&&ag===dt(t)){ya[a1](e(s.id))
continue}}const r=n[ah],l=e(s.id),c=s[c1],d=e(s.where||""),u=t(s.days)||0,f=t(s.chance)||0,h=s[aq]||null,m=s.threat||dz,g=s.starts||c2,w=e(s.meet||"")[aF](/\|/g,"/"),y=dt(n)
if(![a_,a0,ag][ad](y)){ya[a1](l)
continue}const v=st(n),_=o[br](e=>e[0]===r),b=i.films[br](e=>e[0]===r),k=_?_[1]:b?aO==typeof n[a5]?n[a5]:b[1]:p,$=ag===y
if(!$&&!dn.has(r)&&!v)continue
const x=!h||!et.has(n[ah])&&ya.has(l)&&null==ne?null:await $a(h)
if(x&&$&&(et.has(n[ah])||cJ===x[az])&&await ja(x,m,!0),x&&xa[ad](x[az])){ya[a1](l)
continue}if(!($||c2===g&&k<=p&&!v)){ya[a1](l)
continue}const S=ya.has(l)?_a(ya.get(l)):null,j=sa&&d[bX]("+")[aD](aa),q=Ye.has(n[ah])?Ye.get(n[ah]):aO==typeof n[aW]?n[aW]:k,O=$?j&&et.has(n[ah])?q:a(q,k):k
if($&&!et.has(n[ah])&&!S&&u&&a(q,k)+u<p){ya[a1](l)
continue}const C=u?$&&S&&!et.has(n[ah])&&aq!==S[c3]?t(S[c3]):O+u:aq
aO==typeof C&&C<p?ya[a1](l):ya.set(l,ba({id:l,scale:c,where:d,until:C,chance:f,seen:S?S.seen:"",faction:h||"",meet:w}))}for(const[e,n]of[...ya]){const a=_a(n)
if(aq!==a[c3]&&t(a[c3])<p)ya[a1](e)
else if(null!=ne){const t=a[aq]?await $a(a[aq]):null
t&&xa[ad](t[az])&&ya[a1](e)}}const Oa=Ne[ad](cT)?"new_world":Ne[ad](by)||Ne[ad](cH)?by:Ne[ad]("blue")?"four_blues":"",Ca=[],Na=[],Ma=[],Ia=s()
for(const[e,t]of[...ya]){const n=_a(t),a=n.meet+(aq===n[c3]?"":" (until Day "+n[c3]+cG),s=cS===n[c1]&&n.where[bX]("+")[aD](aa)
s&&sa?n.seen||(Ca[ap](a),Ia.add(e),ya.set(e,ba({...n,seen:"1"}))):!n.seen||sa&&s||ya.set(e,ba({...n,seen:""})),"sea"===n[c1]&&Oa&&n.where===Oa&&!sa?Na[ap](a):"world"===n[c1]&&Ma[ap](a)}for(const t of ia[ac](e=>!e.met)){const n=Xe.get(t[aX]),a=n?.danger&&e(n.danger.id)
ya.has(a)?t.tell=Ia.has(a):(ia.splice(ia[aR](t),1),oa[ap]({...t,causes:L(n)}))}const Ta=[...ya[bf]()][au](-16).map(e=>({text:T(e,160),state:ch})),Da=Ta.map(e=>e[a$])[bl]("\n")!==va,Ea=/grand line|paradise|new world/[a3](Ne)&&p>42&&p<54?["Grand Line Storm Season (days 43 to 53)"]:[],Aa=[],Fa=[],za=[]
ue=1+(Ae[b0]>=3&&!it[ab]&&!Yn?14:0)
const Wa=fe(2)?await f(game,"Forms")||{}:null,Ra=s(Wa&&Wa.done||[]),La=s(Wa&&Wa.wait||[]),Ba=Wa?[...Ra][bl](cC)+"/"+[...La][bl](cC):"",Pa=Wa?i.forms[ac](([e,t,,n])=>!Ra.has(e)&&(n||!en(e))&&(Xe.has(e)||La.has(e)||p>=t)):[]
let Ja=0
for(;Ja<Pa[ab]&&fe(1+Pa[au](0,Ja+1)[ac](e=>!Xe.has(e[0]))[ab]);)Ja++
Pa[au](Ja)[bG](e=>La.add(e[0]))
const Ua=await at(Pa[au](0,Ja).map(e=>e[0])),Ga=[]
for(Pa[au](0,Ja)[bG](([e,t,n,a],s)=>{const i=Ua[s]
if(!i||Xn(e))return
const r=dt(i)
if(ar===r)return Ra.add(e),void La[a1](e)
ag===r||a&&p>=t&&(en(e)||dn.has(e))?Ga[ap]([e,n]):(ea[aD](t=>t[aX]===e)||oa[aD](t=>t[aX]===e))&&za[ap](e+" opens "+n[bl](bL))});Ga[ab]&&!fe(1+Ga[aQ](e=>e[1])[ab]);){const[e,t]=Ga.pop()
Fa[ap](...t),La.add(e)}const Ha=Ga[aQ](e=>e[1])
if(Ha[ab]){const t=await game.files("Form").getMany(Ha)
let n=0
for(const[a,s]of Ga){let r=!0
for(let o=0;o<s[ab];o++){const s=t[n++]
if(!s)continue
if(s.awakened){"era"===s.kind&&i.forms[aD](([e,,t])=>e!==a&&Ra.has(e)&&t[ad](s[ah]))&&(Fa[ab]?(Fa[ap](s[ah]),r=!1):Aa[ap]({form:s[ah],kind:"era"}))
continue}if(s[bU]&&s[aj]&&!fe(2)){Fa[ap](s[ah]),r=!1
continue}let o=0
const l=s[bU]&&s[aj]?await lt(s[aj])||{}:null
!l||l[bw]?.[aD](e=>C(e)===C(s[bU]))?ot+2>=se||ce()?(Fa[ap](s[ah]),r=!1):(await s[aG]({awakened:!0}),ot++,l?.[dB]?.[aD](e=>C(e[bU])===C(s[bU])&&(e.tier||0)<s.unlock_tier)&&(o=s.unlock_tier,await l[aG]({source_mastery:l[dB].map(t=>C(t[bU])===C(s[bU])?{...t,tier:o,unlocked_day:e(p),milestone_note:"Tier "+o+co+a+bR}:t),advancement_history:[...l[bi]||[],{day:p,kind:"mastery",label:"Mastery Tier "+o+bB+a}]}),ot++),Aa[ap]({form:s[ah],kind:s.kind||"",tier:o})):r=!1}r?(Ra.add(a),La[a1](a)):La.add(a)}}ue--,Wa&&Ba!==[...Ra][bl](cC)+"/"+[...La][bl](cC)&&ot<se&&fe(1)&&(await h(game,"Forms",{done:[...Ra],wait:[...La]}),ot++)
const Va=e=>Fe(e)[ac](e=>aJ===e[ao]&&e[aj]&&e.to),Za=[...et][ac](e=>ag===(Ke.get(e)||ag)&&Va(Xe.get(e))[ab]),Ka=Za[ab]>0||[...Ze][aD](e=>Va(Xe.get(e))[ab])||De[aD](e=>/^(go|off): /[a3](e)),Qa=Ie(cB),Ya=s((Qa&&Qa[bZ]||[]).map(e=>e[a$])),Xa=[],es=[],ts=[],ns=i[bZ].map(([e])=>Xe.get(e)),as=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[av]||e[bm]===t[bQ]),ss=(e,t)=>({slug:e[bQ],referenceId:e[av],fileTypeSlug:t}),is={},rs=async e=>{if(!fe(3))return is
const t=await lt(e)||(q[e]?await lt(q[e]):null),n=t?null:await ct(e),a=t||n,s=t?a2:"resource_stash"
return a?fe(1+(a[s]||[])[ab])?{file:await game.files(t?c$:"Faction").get(a.$id,{include:[s]}),field:s}:is:null}
for(const e of i[bZ].map((e,t)=>t).sort((e,t)=>hn(i[bZ][t][0])-hn(i[bZ][e][0]))){const[t,n,a,s]=i[bZ][e],r=ns[e]
if(!r||Xn(t))continue
const o=dt(r)
if((!r[cy]?.[ab]&&dn.has(t)||ag===o)&&ar!==o&&(mt&&ag===o||(s||!mt)&&p>=n))for(const[e,n,s]of a){const a=T(e+bB+n+cI+(s||"gone"),150)
if(Ya.has(a))continue
if(ot+2>se||Xa[ab]>=(Ka?2:3)||!fe(2)||ce()){es[ap](a)
continue}const i=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=i&&await rs(n),l=i&&s&&o&&o!==is?await rs(s):null
if(o===is||l===is){es[ap](a)
continue}if([o,l][aD](e=>a2===e?.field&&St(r,e[cE]))){ts[ap](a),Ya.add(a)
continue}const c=o?(o[cE][o.field]||[]).map(e=>({...e})):[],d=i?c[br](e=>as(e[bM],i)&&(e[bC]||0)>0):null
if(ts[ap](a),Ya.add(a),!d)continue
d[bC]-=1
const u={}
if(a2===o.field&&!c[aD](e=>as(e[bM],i)&&(e[bC]||0)>0)){const e={...o[cE][aP]||{}}
let t=!1
for(const n of[b5,bW,"worn"])e[n]&&as(e[n],i)&&(e[n]=null,t=!0)
const n=e[aT]||[]
n[aD](e=>as(e,i))&&(e[aT]=n[ac](e=>!as(e,i)),t=!0),t&&(u[aP]=e)}if(await o[cE][aG]({[o.field]:c[ac](e=>(e[bC]||0)>0).map(e=>({...e,item:e[bM]})),...u}),ot++,s&&l){const e=(l[cE][l.field]||[]).map(e=>({...e})),t=e[br](e=>as(e[bM],i))
t?t[bC]=(t[bC]||0)+1:e[ap]({item:i,quantity:1}),await l[cE][aG]({[l.field]:e.map(e=>({...e,item:e[bM]}))}),ot++}Xa[ap](e+(s?cI+s:" leaves play")+cq+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cG)}}ue=0
const os=[...s([...Ee(bu),...et,...[...Ze][ac](e=>ze(Xe.get(e))[ab])])]
let ls=null
const cs=[],ds=[]
let us=0,fs=0,hs=Ka?1:0,ps=!1
const ms=e=>{cs[ap](e)},gs=Ee(bk),ws=os[ab]?await at(os):[]
for(let t=0;t<os[ab];t++){const r=ws[t],o=ze(r)
if(!r||/^(sch|act)/[a3](dt(r))||r[b4]||!o[ab])continue
const l=o[bc]((e,t)=>e+(/s_fr/[a3](t[ao])?3:/s_fa/[a3](t[ao])?2:1),0),c=o[bc]((e,t)=>e+(t[aj]?1:0)+(t[aq]?1:0)+(dm===t[ao]||cd===t[ao]?1:0)+(cK===t[ao]?3:0)+(t[b6]||[])[ab],0)
if(us>=4||us&&hs+o[ab]>12||!fe(c)||ot+l+1>se||ce()){ds[ap](os[t])
continue}const d=o[ac](e=>bv===e[ao]&&e[aj]).map(t=>e(t[aj][bm]||t[aj][aX]||t[aj])+"  ")
if(ps||d[ab]&&gs[ab]&&w(bk,[...s([...gs,...d])])[ab]>2){ps=!0,ds[ap](os[t])
continue}us++,hs+=o[ab]
const u=r[ah][aF](/^\[[A-Z0-9]+\] \d+ - /,""),m=e=>ms("Not applied: "+e+u+cG),y={}
for(const t of o){const s=t[aj]?await lt(t[aj]):null,o=t[aq]?await ct(t[aq]):null,l={},c=t[aj]&&!s&&(t[aj][bm]||t[aj])||t[aq]&&!o&&(t[aq][bm]||t[aq])
if(c){m(t[ao]+": no file "+e(c)+cq)
continue}if(s&&(Je[s[ah]]||bF===s[af])){m(s[ah]+" is dead ("+t[ao]+bL)
continue}const d=bv===t[ao]?j[a3](t[aj]?.[bm])&&St(r,s):St(r,s)||aE===t[ao]&&s&&kt(s)&&x,h=bv===t[ao]&&s&&(xt(s[ah],s,s)===x||pt[aD](t=>e(t)[aK]()===e(s[ah])[aK]()))
if(h&&t[b6]?.[ab]&&ar!==dt(r)&&(y[C(s)]||={who:s[ah],moves:[]})[b6][ap](...t[b6][ac](e=>e?.[al])),d!==x||bv!==t[ao])if(d)m(s[ah]+b2+d+cq+t[ao]+bL)
else{if(aE===t[ao]&&s&&o){const e=(s[bg]||[])[ac](e=>e),n=ss(o,aq)
e[aD](e=>as(e,o))||(l[bg]=[...e,n]),t.primary&&(l[am]=n),a8===s[af]&&a8===i.base[C(s)]?.[2]&&(l[af]=aS)
const a=(o.roster||[])[ac](e=>e),r=e=>as(e.member,s)
a[aD](r)||(await o[aG]({roster:[...a,{member:ss(s,aj)}]}),ot++),ms(s[ah]+" joins "+o[ah])}else if("leaves_faction"===t[ao]&&s&&o){const e=e=>as(e,o)
l[bg]=(s[bg]||[])[ac](t=>!e(t)),e(s[am])&&(l[am]=null)
const t=(o.roster||[])[ac](e=>e&&!as(e.member,s))
t[ab]!==(o.roster||[])[ac](e=>e)[ab]&&(await o[aG]({roster:t}),ot++),ms(s[ah]+" leaves "+o[ah])}else if([dk,a8,bF][ad](t[ao])&&s)(bF===t[ao]||a8===t[ao]&&aS===(s[af]||aS))&&(l[af]=t[ao]),ms(s[ah]+b2+t[ao])
else{if(cj===t[ao]&&o&&!xa[ad](o[az])){await o[aG]({status:t[dp]||bV}),ot++,ms(o[ah]+b2+(t[dp]||bV))
continue}if(dm===t[ao]&&s&&t[cZ]){const e=await lt(t[cZ])
if(e){const i=(s[b_]||[])[au](),o=t=>t&&as(t[cZ],e),c=i[a4](o),d=c<0?{person:ss(e,aj),bond:"",status:a0,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][c0]||[])[au]()}
d[aX]=e[ah]
for(const e of["trust","affection","respect","fear",cL])aO==typeof t[e]&&(d[e]=n("fear"===e||cL===e?0:-5,a(5,t[e])))
t[dm]&&(d[dm]=t[dm]),t[c_]&&(d[c_]=t[c_]),d[c0]=g(d[c0],cp+(Ye.get(r[ah])||p)+bB+u),c<0?i[ap](d):i[c]=d,l[b_]=i,ms(s[ah]+" now sees "+e[ah]+" as "+(t[dm]||dq))}}else if(cd===t[ao]&&o&&t[dC]&&t.stance){const e=await ct(t[dC])
if(e){const n=(e.relations||[])[au](),a=n[a4](e=>e&&as(e[aq],o)),s={...a<0?{}:n[a],faction:ss(o,aq),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[ap](s):n[a]=s,await e[aG]({relations:n}),ot++,ms(e[ah]+dr+t.stance[aF]("_",b2)+" toward "+o[ah])
continue}}else if((cM===t[ao]||"loses_item"===t[ao])&&s&&t[bM]){const n=e=>e&&(e[ak]&&t[bM][ak]?e[ak]===t[bM][ak]:(e[bm]||e)===(t[bM][bm]||t[bM])),a=(s[a2]||[])[au](),i=a[aD](e=>n(e[bM])),r=e(t[bM][bm]||t[bM])[aF](/-/g,b2)
if(cM===t[ao]){i||(l[a2]=a[aM]([{item:t[bM],quantity:1,key:e(t[bM][bm]||t[bM][ak]||bM)}]))
const o={...s[aP]||{}}
b5!==t[dD]||n(o[b5])||(l[aP]={...o,...l[aP]||{},weapon:t[bM]}),bW!==t[dD]||n(o[bW])||(l[aP]={...o,...l[aP]||{},offhand:t[bM]}),"accessory"!==t[dD]||(o[aT]||[])[aD](n)||(l[aP]={...o,...l[aP]||{},accessories:(o[aT]||[])[aM]([t[bM]])}),Object[cc](l)[ab]&&ms(s[ah]+" now has the "+r+(t[dD]&&"carried"!==t[dD]?cq+t[dD]+cG:""))}else if(i){l[a2]=a[ac](e=>!n(e[bM]))
const e={...s[aP]||{}}
let t=!1
for(const a of[b5,bW])n(e[a])&&(e[a]=null,t=!0);(e[aT]||[])[aD](n)&&(e[aT]=(e[aT]||[])[ac](e=>!n(e)),t=!0),t&&(l[aP]=e),ms(s[ah]+" no longer has the "+r)}}else if(cK===t[ao]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[br](e=>e.kit_name===t.fruit),r=o||await lt(t[cZ]),c=s&&s[aC]||[],d=e&&r&&!(s&&(s[bw]||[])[aD](e=>/-no-mi/[a3](e&&(e[bm]||e[bQ]))))&&(i?ch===i.state&&C(i[aq]||i[aj])===r[av]&&(r[b7]||[])[aD](e=>e.id===i.id):bF===r.vital_status||/: dead\b/[a3](r[cA]||""))
d&&s&&(l[bw]=[...s[bw]||[],e],l[aC]=[...c,...(t[b6]||[])[ac](e=>!c[aD](t=>C(t[al])===C(e[al])))]),d&&i&&(await r[aG]({resource_devil_fruits:r[b7][ac](e=>e.id!==i.id)}),await n[aG]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),ot+=2),ms((s?s[ah]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bv===t[ao]&&s){const n=s[bj]||1
if(!h&&t[bj]>n){l[bj]=t[bj],gs[ap](s[ah])
const e=t[bj]-n
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bx]]??10)),s[bb]>=s[a9]&&(l[bb]=s[bb]+e*(bz===s[bx]?8:4)),l[bi]=[...s[bi]||[],{kind:bj,label:"Canon: "+u+": level "+n+" -> "+t[bj]}]}if(!h&&t[b6]?.[ab]){const n=e=>e&&(e[ak]||e[av]||e[bm]||e[bQ]),a=(e,t)=>e&&t&&(e[ak]&&t[ak]&&e[ak]===t[ak]||e[bm]&&t[bm]&&e[bm]===t[bm]),i=(s[aC]||[]).map(e=>({...e})),r=[],o=[...s[bw]||[]],c=await game.files("Technique").getMany(t[b6].map(e=>e&&e[al]||""))
for(const[l,d]of t[b6][aN]()){if(!d||!d[al]||i[aD](e=>a(e[al],d[al])))continue
if(!c[l]){ms("Technique "+e(d[al][bm]||"?")+" is gone: "+s[ah]+" did not learn it ("+u+cG)
continue}const t={technique:d[al],core_power:d[aA]||1,ultimate_slot:d[aB]||0}
let h=d[cu],p=h?i[a4](e=>a(e[al],h)):-1
for(let e=0;h&&p<0&&e<9;e++){ls||=await f(game,bD)||{}
const e=ls[C(s)]?.[b6][br](e=>a(e[al],h))
if(!e)break
h=e[cu],p=h?i[a4](e=>a(e[al],h)):-1}if(h&&p<0)ms(s[ah]+bB+e(d[cu][bm]||n(d[cu]))+" is not on the sheet, so "+e(d[al][bm]||n(d[al]))+" was not added ("+u+cG)
else{p>=0?i[p]=t:i[ap](t),r[ap](e(d[al][bm]||n(d[al]))[aF](/-/g,b2))
for(const t of c[l][bw]||[])/^(armament|observation|conquerors)-haki$/[a3](e(t&&(t[bm]||t[bQ])||""))&&!o[aD](n=>a(n,t)||e(n&&(n[bm]||n[bQ]))===e(t[bm]||t[bQ]))&&o[ap](t)}}o[ab]>(s[bw]||[])[ab]&&(l[bw]=o),r[ab]&&(l[aC]=i,l[bj]||gs[ap](s[ah]),ms(s[ah]+" learns "+r[bl](bL)))}const a=[du,"grunt",bJ,"officer","boss","saga-boss","legend"]
t[aU]&&a[aR](t[aU])>a[aR](s[aU]||du)&&(l[aU]=t[aU]),Object[cc](l)[ab]&&ms(s[ah]+" grows"+(l[bj]?" to level "+l[bj]:"")+(l[aU]?cq+l[aU]+cG:""))}}if(s&&null!=t[bT]&&ar!==dt(r)&&!St(r,s)){const e=C(s),n=Ue(r[ah])
n>=(Pe.ranks?.[e]??-1)&&((Pe.ranks||={})[e]=n,t[bT]&&!U({primaryFaction:l[am]||s[am]})?(Pe.owed||={})[e]=t[bT]:(s[c5]||"")===t[bT]||t[bT]&&null!=s.service?.rung&&await P(game,s[c5],t[bT])||(l[c5]=t[bT],ms(s[ah]+(t[bT]?dr+t[bT]:" holds no rank now"))))}if(s&&Object[cc](l)[ab]&&(await s[aG](l),ot++,l[af]||am in l)){const e=Wt[C(s)]||[i.base[C(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[C(s)]?.[2]||aS,am in l&&(e[3]=l[am]?.[bm]||""),Wt[C(s)]=e}}}if(Object[cc](y)[ab]){ls||=await f(game,bD)||{}
for(const[e,t]of Object[aN](y))ls[e]={who:t.who,moves:[...ls[e]?.[b6]||[],...t[b6]]}
await h(game,bD,ls),ot++}await r[aG]({world_changes_applied:!0}),ot++,cs[ab]&&ms("("+u+cG)}const ys=[]
for(const e of s(gs)){if(ys[ab]||us||fs>1||!fe(32)||ot+2>se||ce()){ys[ap](e)
continue}const t=await lt(e)
if(!t)continue
const n={$type:aj,name:t[ah]}
for(const e of[bj,bx,aZ,bA,aC,"flaws","hp",bb,"race_mods","stat_mods",dE,"innate"])n[e]=t[e]
const{sheet:a}=X(JSON[dx](JSON[ay](n)),t[bj]||1,t[bx],await ee(game,n)),s={}
for(const e of[aZ,bA,aC,t.hp>=t.max_hp&&"hp",t[bb]>=t[a9]&&bb])null!=a[e]&&(s[e]=a[e])
Object[cc](s)[ab]&&(await t[aG](s),ot++),fs++}let vs=null
try{const e=fe(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,p)-1)/365)
e&&t>(e.current_year||1522)&&ot<se&&(await e[aG]({current_year:t}),ot++,vs=t)}catch{}let _s=-1
for(let e=0;e<Ln[ab];e++)if(Hn(e)&&Ln[e][1]>p){_s=e
break}const bs=[]
for(let e=0;e<Ln[ab]&&bs[ab]<5;e++)Hn(e)&&Ln[e][1]>p&&bs[ap]({name:Ln[e][0],day:Ln[e][1],days_remaining:Ln[e][1]-p})
const ks=Ee(dv),$s=Ee(cN),xs=[...s(ks[aM](Za))],Ss=[...s($s[aM]([...Ze][ac](e=>Va(Xe.get(e))[ab])))],js=[...s(Ee(cO)[aM](Qe.map(e=>e[ah])))],qs=[],Os=13-la[ab]-w(bu,ds)[ab]-w(bk,ys)[ab]>0
let Cs=0
for(const t of js){const n=fe(6)&&ot+3<=se
if(Os&&w(cO,qs[aM]([t]))[ab]<2&&(!n||Cs>=2||ce())){qs[ap](t)
continue}if(!n){ms("Not remembered at its place: "+t)
continue}const a=Qe[br](e=>e[ah]===t)||(await at([t]))[0],s=a&&ag===(Ke.get(t)||a[az])&&e(a[bp]||"").trim()?Et(a):"",i=ax===a?.[ax]?.[bh]?a[ax]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&fe(1)?await e(i):null)}catch{}const o=r&&E(r,cp+(Ye.get(t)||a[aW]||p)+bB+e(a[bp]).trim(),"world")
try{o&&(await r[aG](o),ot++,Cs++,(Pe.printed||=[])[ap](l(o[bP][o[bP][ab]-1])))}catch{}}const Ns=[],Ms=[]
let Is=!1
for(const e of[...Pe[c6]||[],...Qe.map(e=>[Et(e),e[bp].trim()])])Ft(e[0])?Pe[c6]?.[ad](e)&&Ms[ap](e):Ns[ab]<5?Ns[ap](e[1]):(Ms[ap](e),Is=!0)
if((Ms[ab]||Pe[c6])&&(Pe[c6]=Ms),fe(7)&&ot+3<=se){const e=await d(game,!1),t=e?.[cl]?.News
if(t?.[ab]){Object[cc](A)[ab]||await F(game)
const n=e=>{const t=Dt(M(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[a3](t)?"dawn-island":t},a=!_e||["ship","ship-compartment"][ad](he[bO][cE]?.[bh]),s=be||(a?z:_e),i=e.jobs?.[cz],r=be&&he[cQ].to?n(be)!==n(he[cQ].to):a&&(i?.started||i?.left)
let o=s
const l=t[ac](({t:e,i:t})=>!(r||!(!s||Array[bY](t)&&t[aD](e=>n(e)===n(s))))||!Ns[ad](e)&&(Ns[ab]>=5?(o="",!0):(Ns[ap](e),!1)))
l[ab]!==t[ab]&&(await h(game,"News",l[ab]?l:null),ot++),Pe.calendarNewsFrom=l[ab]?o:""}}let Ts=[],Ds=[]
if(xs[ab]||Ss[ab]){const t=13-la[ab]-w(bu,ds)[ab]-w(bk,ys)[ab]-(qs[ab]?1:0)
if((us>=2||Xa[ab]>=2||fs||!fe(4)||ce())&&w(dv,xs)[ab]+w(cN,Ss)[ab]<=t)Ts=xs,Ds=Ss
else{let t=0
const s=n(0,a(8,ie-de-3)),i=xs[ac](e=>Xe.has(e)||t++<s)
Ts=xs[ac](e=>!i[ad](e))
const r=await at(i),o=Pe.at||={},l=Pe.off||=[]
i[bG]((t,n)=>{for(const a of Va(r[n])){const n=C(a[aj]),s=Ue(t)
!n||Pt(a[aj])||Ut[t]?.[aI][ad](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],Sn[ap](e(a[aj][bm]||n)+bB+a.to))}})
for(const e of Ss)l[ad](e)||l[ap](e)}}Object[cc](Wt)[ab]&&(Pe.states=Wt),Object[cc](Lt)[ab]&&(Pe[dj]=Lt)
const Es=s(Pe[bH]||[])
for(const e of Ze){for(const[t,n]of Object[aN](i.needs))n[ad](Ue(e))&&Es.add(o[t][0])
const t=Pe.off||=[]
Lt[e]&&!t[ad](e)&&t[ap](e)}for(const e of Es)[ag,ar][ad](Ke.get(e)||Xe.get(e)?.[az])&&Es[a1](e);(Pe[bH]||Es[b0])&&(Pe[bH]=[...Es])
const As=[...rt,...We],Fs=!!Pe.thin
let zs=Is||cn[b0]||As[ab]||Ts[ab]||Ds[ab]||ga||Qn[ab]||fa||pa||ds[ab]||ys[ab]||Fa[ab]||es[ab],Ws=ot||Ge[ab]||!V&&(da!=Cn||ha!=Dn)||Ns[ab]||Sn[ab]||Ts[ab]<ks[ab]||Ds[ab]<$s[ab]||ce()
const Rs=!J&&!V&&(oe||it[ab]||Pe.refill)
delete Pe.refill
let Ls=!1
const Bs=()=>{zs=!ae,Pe.refill=1,Ls=!0,Fs||(Ws=1)}
if(Rs&&zs)Pe.refill=1
else if(Rs){const e=Object[cc](Rt)[ac](e=>!ln[aD](t=>t[b$]===e)&&!tt.has(e))
for(let t=0;t<e[ab]&&ln[ab]<3;){const n=e[au](t,t+(3-ln[ab]))
if(t+=n[ab],!fe(2+n[ac](e=>!Xe.has(e))[ab])||ce()){Bs()
break}fn=1
const a=await at(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[a_,a0][ad](dt(s))?(await bn(s,null,!1,2),Rt[t]||(Ws=1)):(delete Rt[t],sn(),Ws=1)}if(fn=0,cn[b0]){Bs()
break}}}(Pe[cY]||Object[cc](Ut)[ab])&&(Pe[cY]=Ut),(Pe.local||tn[b0])&&(Pe.local=[...tn])
for(const[e,[,t]]of Object[aN](nn))(Pe.at?.[e]?.[1]>=t||Wt[e]?.[1]>t)&&delete nn[e]
Object[cc](nn)[ab]&&(Pe.passengers=nn),(Pe.wait||tn[b0]||an[b0]||Es[b0])&&(Pe.wait=[...s([...an,...Es,...tn])],Pe.review=Rt),zs||V||(Pe.calendarDay=p,J||delete Pe.fresh),Ls||zs&&!Ws?Pe.thin=1:delete Pe.thin
const Ps=oa[ac]((e,t)=>t<8||e[aX][aL]("[MOV]")),Js=[...Ps,...ea[au](0,12)].map(e=>e[aX]),Us=(e,t,n=e=>e[b$])=>{const a=ln[ac](t).map(n)
return a[ab]?bL+e+bB+JSON[ay](a):""},Gs=e=>!e[aV]&&un.get(e[b$]),Hs=ln[ab]?"Run Next Canon Event with reviewed: "+JSON[ay](ln.map(e=>e.reviewed))+Us("happened",Gs)+Us(dj,e=>!e[aV]&&!Gs(e),e=>({event:e[b$],outcome:$}))+Us(ar,e=>e[aV])+bR:Js[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Js.map(e=>JSON[ay](e))[bl](bL)+bR:null,Vs=!zs&&ve,Zs=Vs&&!ea[aD](e=>e.day<=p),Ks=ln[ab]||oa[ab]||ea[ab],Qs=Pe.asked===ge
!Zs||Ks&&!Qs&&Pe.sail!==ge?Vs&&(Pe.asked=ge,Pe.ask=Hs):(Pe.sail=ge,delete Pe.asked,delete Pe.ask)
const Ys=Zs&&Ks&&Pe.sail===ge,Xs=Vs&&(Ys||Qs||/^ship/[a3](he[bO]?.[cE]?.[bh]))?"Run Sail with progress true.":null
JSON[ay](Pe)!==zt&&await h(game,cW,Pe)
const ei=e=>game.currentState.update({trackers:{[k]:e}})
let ti=null
const ni=w(bu,ds)[aM](w(bk,ys),w(cO,qs))[aM](w(dv,Ts),w(cN,Ds)),ai=e=>({text:T(e,160),state:ch})
if(V){if(Me&&Da||ni[bl]("\n")!==De[ac](e=>v[a3](e))[bl]("\n")){const t=(Me&&Me[bS]||[])[ac](e=>!(a6===e.kind&&bI===e[b8])).map(t=>a6===t.kind&&a7===t[b8]?{...t,items:(t[bZ]||[])[ac](t=>!v[a3](e(t[a$]||"")))[aM](ni.map(ai))[au](0,16)}:t)
ni[ab]&&!t[aD](e=>a6===e.kind&&a7===e[b8])&&t[ap]({kind:a6,label:a7,hidden:!0,items:ni.map(ai)}),await ei({lasts:dh,fields:Ta[ab]?t[aM]([{kind:a6,label:bI,hidden:!0,items:Ta}]):t})}}else{const e=Ie(bE,a$),t=null!=ne?"Turn "+ne:e?e[a$]:"Not yet run"
let a,s,i,r
if(_s>=0){const[e,t,o]=Ln[_s]
ti={name:e,day:t,days_remaining:n(0,t-p),place:o?N(o):null,causes:L(Gn[_s])}
const l=o&&!(Rn.has(e)&&!J)
a=e,s=ti[dw],i=te||(mt?l?bN+t+". It waits for the crew at "+N(o)+(Zt&&Ln[_s][3]?bR:" until that day, then check its causes."):bN+t+". It happens when its causes hold, not by date.":bN+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Gn[_s]},fields:[{kind:a$,label:c7,text:cp+t}]}]}else a=fa||pa?"Reading the calendar":"None left in the calendar",s=0,i=te||(fa||pa?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:dh,fields:[{kind:a$,label:cF,text:T(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aO},{kind:a$,label:"Timing",text:T(i,160)},{kind:b9,label:"Canon event file",each:[{kind:a$,label:c7,text:"Unknown"}],entries:e},{kind:a$,label:bE,text:T(t,160)},{kind:a6,label:a7,hidden:!0,items:["scan: "+ua,"ahead: "+ha,"start: "+It][aM](la.map(e=>cr+e))[aM](ni)[au](0,16).map(ai)},...Ya[b0]?[{kind:a6,label:cB,hidden:!0,items:[...Ya][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Ta[ab]?[{kind:a6,label:bI,hidden:!0,items:Ta}]:[]]})
try{await ei(o(r))}catch(e){await ei(o(r.map(e=>({...e,ref:{name:e.ref[aX]}}))))}}const si=jt.map(e=>c8+e),ii=(e,t,n)=>e[ab]&&si[ap](t+e[bl]("; ")+n)
nt[b0]&&si[ap]("An event went another way. Run Other Ships with moved [{name, place, text}] for each of "+[...nt][bl](bL)+" and anyone else whose place it changed."),Ns[ab]&&si[ap]("Give the news in one brief News Coo delivery. Let the crew respond."),ln[ab]&&si[ap](c8+ln.map(e=>e[b$]+(e[aV]?" cannot happen off-screen: "+e[aV]+". Rule it diverged unless played.":un.has(e[b$])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+S:" happens off-screen unless played: its people are free."+S)+(e[dq][0]?b2+T(e[dq][0],210)[aF](/[^.…]$/,"$&."):""))[bl](b2)),ii(Ve,"Not changed: ",". A settled canon event keeps its ruling."),ii(He,"No World Event file is called: ",". Use the exact names given.")
const ri=e=>Aa[ac](t=>"era"===t.kind===e).map(e=>e.form)[ac]((e,t,n)=>n.lastIndexOf(e)===t),oi=ri(!0),li=ri(!1)
oi[ab]&&si[ap]("New lasting looks opened: "+oi[bl](bL)+". Run Transform with the character and that form when they are in a scene."),li[ab]&&si[ap]("Forms now Ready: "+li[bl](bL)+bR)
for(const e of Aa)e.tier&&si[ap](e.form+": mastery Tier "+e.tier+" is on the sheet already.")
if(vs&&si[ap]("A new year began: it is now "+vs+bR),ii(cs,"The world changed: ",". Tell the player only what their character would hear."),ii(Xa,"Canon items changed hands: ",bR),cn[b0]&&si[ap](cn[b0]+" canon event(s) wait for the next run."),ii(za,"If it took place in play, name it in happened: ",bR),Qt[b0]&&!J&&!V)for(const[e]of Wn)ia[ab]<6&&Qt.has(e)&&Un(e)&&!Xn(e)&&!ia[aD](t=>t[aX]===e)&&ia[ap]({name:e,day:p,tell:1})
if(ia[ab]){const e=ia[ac](e=>e.tell),t=e[ab]
si[ap]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:ia).map(e=>e[aX])[bl]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}ii(Sa,"Factions changed: ",bR),ii(Ca,"Danger on this island: ",". Put it in a scene during this stay."),ii(Na,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),ii(Ma,"World danger: ",". Use it in news and rumor."),ii(Ea,"Weather now: ",". Play its rough seas on every voyage while it lasts."),Ys?si[ap]("The port check is done. Open rulings wait for the next calendar check."):oa[ab]&&si[ap](oa[ab]+" canon event(s) are due without the crew and need a ruling."),ea[ab]&&!Ys&&si[ap](ea[ab]+" event(s) of the stay just left need a ruling. One whose canon day has not come may wait."),si[ap](V?ea[ab]?"":"Nothing of that stay is open.":ti?"Next: "+ti[aX]+" (canon day "+ti.day+bL+ti[dw]+" days by the calendar).":pa||fa?"Still reading the calendar.":"No canon event is still to come.")
const ci={reviewed:As[ab]?Q:null,instead:As[ac](e=>e[bq]).map(e=>({event:e[aX],outcome:e[bq],updates:e[cV]})),happened:As[ac](e=>ag===e.to).map(e=>e[aX]),diverged:As[ac](e=>ar===e.to&&!e[bq]).map(e=>e[aX])},di=Object[aN]({...re,...ci})[ac](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bY](e)&&!e[ab])).map(([e,t])=>e+bB+JSON[ay](t))
return{tell_them:si[ac](Boolean)[bl](b2),...ln[ab]?{review:ln}:{},...ae&&{firsts:qt,say:si},next_call:Ys?Xs:ln[ab]?Hs+" If all rulings must wait, stop without calling again.":Hs||Xs,run_again:zs&&Ws?"Run Next Canon Event again with "+(di[ab]?di[bl](bL):"no input")+bR:null,next:ti,upcoming:bs,due_now:Ps,behind_you:ea[au](0,12),marked:Ge,news:Ns,due_here:ia.map(e=>({name:e[aX],day:e.day})),dangers:Ca[ab]||Na[ab]||Ma[ab]?{here:Ca,at_sea:Na,world:Ma}:null,forms_opened:Aa.map(e=>e.form),items_moved:Xa,world_changes:cs,moved:Sn[au](0,12)}})})
const V=e=>null==e?null:bd==typeof e?e:e[ak]||e[bm]||null,Z=(e,t)=>(e?.innate?.[bA]||[])[ac](e=>{return a=t,V((n=e)[bK])===V(a[bK])&&(n[aw]||"")===(a[aw]||"")
var n,a})[bc]((e,t)=>e+(t[bT]||1),0),K=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cf]||0):0,Q=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Y=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aM](e?.flaws||[],a)
return a[aD](e=>((e,t,n)=>V(t.flaw)===V(n.flaw)&&((t[aw]||"")===(n[aw]||"")||!(t[aw]&&n[aw])&&new Set(e[ac](e=>V(e.flaw)===V(t.flaw)&&e[aw]).map(e=>e[aw]))[b0]<2))(s,e,n))?0:K(t,Math.max(1,n[bT]||1),0)}
function X(e,t,s,i){const r=JSON[dx](JSON[ay](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bd==typeof t?t:t[ak]]||n[bd==typeof t?t:t[bm]]||null},c=e=>l(i[bK],e),d=e=>l(i[al],e),u=r[bj]||1,f=r[bx]||"normal",h=n(1,a(30,t)),p=s||f,m={name:r[aX],old_level:u,new_level:h,old_type:f,new_type:p,refused:[]}
r[bj]=h,r[bx]=p
const g=e=>{const t=d(e[al])
return t?(t.technique_level||0)-(t[aA]||0):null},w=e=>{const t=g(e)
return null==t?null:e[aA]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bK])
if(!e)return null
t+=K(e,n(1,a[bT]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[al])
return Boolean(t)&&("none"===t.core||t.mode&&al!==t.mode)},_=e=>{const t=d(e[al])
if(v(e))return e[aA]
const n=y(t)
return null!=n?n:a(23,t&&aO==typeof t[cv]?t[cv]:23)}
if((()=>{for(const e of r[aC]||[]){const t=y(d(e[al]))
null!=t&&(e[aA]=t)}})(),o){for(const e of r[aC]||[]){const t=g(e)
if(null==t){m[c9][ap]("no Technique file for a row")
continue}const n=(e[aB]||0)>0?h+3:h,s=a(_(e),n-t)
s>e[aA]&&(e[aA]=s)}return{sheet:r,report:m}}const b=25+3*(h-1),k=h+7,$=(r.flaws||[])[bc]((e,t)=>{return e+Y(r,(n=t.flaw,l(i.flaw,n)||(r[dE]||[])[br](e=>V(e.flaw)===V(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=h,(bz===(t=p)?25+7*(e-1):[bJ,cw,cx][ad](t)?10+3*(e-1):20+6*(e-1))+a(h+7,$)+j
var e,t},O=()=>(r[bA]||[])[bc]((e,t)=>e+K(c(t[bK])||{},t[bT],Z(r,t)),0),C=(e,t=r[bA])=>(t||[])[bc]((t,a)=>t+((c(a[bK])||{}).stat_adjustments||[])[ac](t=>t.stat===e)[bc]((e,t)=>e+t.initial+n(0,a[bT]-1)*t.per_rank,0),0),N=()=>r[aC]||[],M=["strength","agility","mind","spirit","guts"],I={...r[aZ]||{}},T=M[bc]((e,t)=>e+(I[t]||0),0)
if(T>b)m[c9][ap]("attributes over budget ("+T+"/"+b+"): unchanged")
else if(T>0){const e={}
for(const t of M)e[t]=(I[t]||0)/T
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*b)))
let t=b-M[bc]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ac](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*b-I[n]-(e[t]*b-I[t])||M[aR](t)-M[aR](n)),I[n[0]]++,t--}r[aZ]=I}for(let e=!0;e;){e=!1
const t=(r[bA]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[bT]-e.k[bT]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bK])
t&&!["boost-only","weaken-only"][ad](t.availability)&&(n[bT]+Z(r,n)+1>Q(t,h)||(t[cf]||0)<=0||q()-O()<t[cf]||(n[bT]++,e=!0))}}const D=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bz===t?l+2+(e-1):[bJ,"swarm",cx][ad](t)?6+2*s+3*i+3*r+4*o:cw===t?3+s+2*n(0,e-5):l})(h,p)+C("technique_points")-N()[bc]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[aB]>0?n(0,a-(5*t[aB]+3)):a)},0),E=()=>N()[ac](e=>!(e[aB]>0||null==w(e)||v(e))),A=(e,t)=>e[aA]+1<=_(e)&&w(e)+1<=t
for(;;){const e=E()[ac](e=>w(e)<h&&A(e,h))
if(!e[ab]||D()<1)break
e.sort((e,t)=>w(e)-w(t)||N()[aR](e)-N()[aR](t)),e[0][aA]++}const F=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&D()>=1;){e=!1
for(const t of F)D()>=1&&A(t,h+3)&&(t[aA]++,e=!0)}for(const e of N()[ac](e=>e[aB]>0&&null!=w(e)))for(;A(e,h+3)&&!((w(e)+1>5*e[aB]+3?1:0)>D());)e[aA]++
D()<0&&m[c9][ap]("technique points overspent before build-up ("+D()+cG)
for(const e of N()){const t=w(e)
null!=t&&t>h+3&&m[c9][ap]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},W=t=>C(t)-C(t,e[bA]||[]),R=r[aZ]||{},L=cw===p?15:Math.ceil((50+5*R.strength+10*R.guts+10*h+(z[dF]||0)+W(dF))*(bz===p?2:[bJ,cx][ad](p)?.5:1))+S("healthBonus"),B=(8+2*R.spirit+2*R.mind+4*h+(z[a9]||0)+W(a9))*(bz===p?2:1)+S("staminaBonus")
return aO==typeof e.hp&&(r.hp=L),aO==typeof e[bb]&&(r[bb]=B),m.attributes_left=b-M[bc]((e,t)=>e+((r[aZ]||{})[t]||0),0),m.skill_left=q()-O(),m.technique_left=D(),m.ultimate_slots_empty=n(0,a(4,Math.floor(h/5))-N()[ac](e=>e[aB]>0)[ab]),m.max_hp=L,m[a9]=B,{sheet:r,report:m}}async function ee(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bm]))[ac](Boolean),n=t(e[aC],al),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bG]((e,t)=>{e&&(i[al][n[t]]=e)})
const r=a[aQ](e=>e&&"boost"===e.core?t(e.skill_grants,bK):[]),o=[...s(t(e[bA],bK)[aM](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bG]((e,t)=>{e&&(i[bK][o[t]]=e)}),i}
