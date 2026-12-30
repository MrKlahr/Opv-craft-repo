// $craft {"referenceId":"01a21717-ac61-7731-9e4d-6935406ba555","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="length",ac="includes",ad="filter",af="fileTypeSlug",ag="$referenceId",ah="replace",ai="place",aj="startsWith",ak="people",al="name",am="landing",an="LIMIT_EXCEEDED",ao="$name",ap="Landing tried",aq="isPlayer",ar="split",au="slice",av="some",aw="concat",ax="Voyage underway",ay="start",az="unknown",aA="number",aB="Scene cast",aC="Start a Fight",aD=". Run Do First for the exact update().",aE="relationships",aF="test",aG="Valor combat",aH="Sail voyage",aI="unshift",aJ="character",aK="operationAvailability",aL="Known place",aM="file",aN="location",aO="Run ",aP="push",aQ="departure",aR="trails",aS="max_stamina",aT="settled",aU="advancement_history",aV="Current season",aW="trackers",aX="Where now",aY="Scene end",aZ="Quest log",a$="text",a_="join",a0="Landing fails",a1="with ",a2="string",a3="status",a4="technique",a5="Episode pace",a6="find",a7="time",a8="skill",a9="toLowerCase",ba="flatMap",bb="region",bc="Play an open choice: ",bd="enemy",bf="fields",bg="entries",bh="departureVisit",bi="travel",bj="person",bk="object",bl="No season planned.",bm="Next beat",bn="Character",bo="dead",bp="fight",bq="xp_next_level",br="ship-compartment",bs="learned",bu=".",bv="Next canon event",bw="waits",bx="stringify",bz="$slug",bA="places",bB="written",bC="Challenge Meter",bD="side",bE="Fight",bF="episodes",bG="|",bH="Episode",bI="Corrida",bJ="Episode review",bK="tell_them",bL="label",bM="exec",bN=" knows about ",bO="stamina",bP="Sail boarding",bQ="Season finale",bR="own-kit-built",bS="destination",bT="Episode watch",bU="forEach",bV="SERVER_ERROR",bW="update",bX="review",bY="gone",bZ="; ",b$="max_hp",b_="skills",b0="fast-healing",b1="hidden",b2="unseen",b3="Fight return",b4="restored",b5=" of ",b6=" at ",b7=" with ",b8="World update",b9="played",ca="Landfall due",cb="This episode",cc="calendar",cd="crew",cf="medic",cg="started",ch="season true",ci=" Kit points",cj="Leaves port",ck="Split Party",cl="message",cm="Scene knows",cn="marks",co="Recovery",cp=" ",cq="slug",cr=", ",cs="effective_skills",cu="Fight spot",cv=". ",cw="techniques",cx="Main quest",cy="'s choice.",cz=" has ",cA="if_ignored",cB="start-gear",cC="reverse",cD="npc",cE="Sail plan",cF="turn",cG="creation_status",cH="Kit start",cI="|given-up",cJ="Kit offer",cK="landThrew",cL="run_again",cM="NPC",cN="CONFLICT",cO="heard of",cP="ally",cQ="Do first",cR="Question",cS="Deckhand",cT="call",cU="null",cV="records",cW="#",cX="-",cY="knows_as",cZ="away",c$="rungs",c_="offered",c0="creation_mode",c1="landfall",c2="joinHint",c3="serving",c4="starting_gear"
const e=Object.entries,t=Object.values,n=Object.keys,a=Array.isArray,i=JSON.stringify,s=JSON.parse,r=Number.isFinite,o=Math.max,l=Math.min,c=Math.floor,f=String,u=Boolean,d=Number,h=e=>new Set(e),p=Date.now,m=e=>console.log(e),g=e=>aA==typeof e,w=(e,t)=>{if((t?[an,cN,bV]:[an])[ac](e?.code))throw e},y="Plan Season with no input",k="Plan Season with new_arc true",b="Next Canon Event with no input",S="Sail with progress true",v="World Update with ",_="The player's character ",x="Wait for the player",I="Run Fight.",$="Run Fight with no input to finish initiative.",T=(e,t)=>(e[aW]||[])[a6](e=>e[al]===t),C=e=>e[ak]||[],N=e=>e[ai]?.[al],M=e=>e.currentTurn,P=e=>f(e||"").trim()[a9](),j=(e,t)=>$e(e||"",t),E=(e,t)=>e?.[bf]?.[a6](e=>e[bL]===t),D=e=>h(e[ak].map(e=>ge(e[al]))),R=(e,t)=>f(E(e,t)?.[a$]||""),W=e=>e?.[ao]?e[ao]+" is the player. Omit every **"+e[ao]+"** line. Only NPCs may speak. ":"",F=[[0,"Full moon"],[1,"Waning gibbous"],[7,"Last quarter"],[9,"Waning crescent"],[15,"New moon"],[16,"Waxing crescent"],[22,"First quarter"],[24,"Waxing gibbous"]]
function L(e){const t=String(e||""),n=/\bday\s+(\d+)/i[bM](t),a=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[bM](t)
let i=a?Number(a[1])%12+(/pm/i[aF](a[3]||"")?12:0):12
a&&!a[3]&&(i=Number(a[1]))
const s=n?Number(n[1]):1,r=i<6?Math.max(1,s-1):s,o=r%30,l=F[ad](e=>e[0]<=o).pop()[1],c=0===o,f=(30-o)%30
return{day:s,phase:l,full:c,night:i>=18||i<6,days_to_full:f,next_full_day:r+f,next:c?"tonight":1===f?"tomorrow night":"in "+f+" days"}}const A=(e,t)=>({text:e,call:t||null}),O=(e,t)=>({text:e,call:t||null,waits:1}),q=": say so in one line of table talk. Upgrade Kit opens their Kit card when they ask.",H=" help one of their own. Pirates and criminals treat them as the enemy.",B=["Decide what to do about the trouble in front of you.","Choose a first lead at your starting place."],K=e=>'Meet with place "'+f(e)[ah](/"/g,"'")+'"',V="Script Memory",Q=async(game,e)=>await game.files(V).get(V)||(e?await game.files(V).create({name:V,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),U=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[bx](a))}
async function J(game,e,t,n){const a=await Q(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[bW]({[e]:i})}const G=(game,e)=>U(game,cn,e),z=(game,e,t)=>J(game,cn,e,t),X=(game,e,t)=>J(game,"jobs",e,t),Y=e=>cV===e.kind&&"Vessel"===e[bL],Z=e=>e[aW][a6](e=>"On Ship"===e[al]),ee=e=>e?.[bf]?.[a6](Y)?.[bg]||[],te=e=>["ship",br][ac](e[ai]?.[aM]?.[af])
function ne([e,t]){return!(!t||"Battleground left"===e)&&(aH===e?t.manual:co===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}const ae=e=>{const t=e&&e.details||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bM](n??"")
return aA==typeof n?n:a?+a[1]:null},ie=e=>e[ai]?.[aM]?.[aa]||e[ai]?.[al]||JSON[bx](e[bi]||null),se=e=>P(e[al])[ah](/ \d+$/,""),re=(e,t)=>P(e[al])===P(t[al])||e.count>1&&se(e)===se(t),oe=e=>e&&e[bz]&&e[ag]?e[bz]+cW+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const i=[],s=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)i[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,f=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,d=s[4*o+r%4],h=t+(0===o?n&f|~n&u:1===o?n&u|f&~u:2===o?n^f^u:f^(n|~u))+i[r]+a[e+l]|0
u=f,f=n,n=n+(h<<d|h>>>32-d)|0,t=c}r=r+t|0,o=o+n|0,l=l+f|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[a_](""))[a_]("")}(e[ag])[au](0,8):null
async function le(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bM](String(n.content||"")),i=a&&JSON.parse(a[1])
if(!i?.[aR]||!i[ak])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const s=await G(game,aX)||{},r=e(s.wait||[])
for(const e of r)for(const t of i.needed_by?.[e]||[])r.add(t)
const o=e(),l=e()
for(const e of Object.values(s.conflicts||{})){for(const n of e[ak]||[]){const a=e.names?.[n]||t(i[ak])[a6](e=>i[ak][e][7]===n)
a&&(o.add(a),i[aR][a]||=[])}for(const t of e[bA]||[])l.add(t)}return{unplaced:o,places:l,wait:r,review:t(s[bX]||{}),local:s.local||[],uncertain:s.uncertain||[],passengers:s.passengers||{},instead:e(t(s.instead||{})),trails:i[aR],people:i[ak],at:s.at||{},off:e(s.off||[]),dead:s[bo]||{}}}const ce=e=>{const t=e&&e[a7]
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[bM](String(t&&(t[bL]||t)||""))||[0,1])[1])}
function fe(e,t,n){if(e.unplaced?.has(t))return az
const a=e[ak][t]?.[7],i=e[aR][t]||[],s=e.at[a]
if(e.passengers?.[a]?.[1]>(s?.[1]??-1))return az
let r=s?.[0]||null
if(r?.[aj](a1)){const t=i[a6](e=>e[0]===s[1]&&e[2]===r);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(r=null)}for(const[t,a,o,l]of i)t>(s?.[1]??-1)&&a<=n&&(e.instead?.has(l)?r=az:e.off.has(l)||e.wait?.has(l)?r?.[aj](a1)&&(r=az):o[aj](a1)||(r=o))
return r}function ue(e,t,n,a){if(!a&&e[bo]?.[t])return bY
const i=fe(e,t,n)
if(i?.[aj](a1)){const t=i[au](5)
return!a&&!e[bo]?.[t]&&ue(e,t,n,1)||az}return cd===i?(a||0)<2&&ue(e,"Luffy",n,(a||0)+1)||null:i}function de(e,t,n,a){const i=[ue(e,t,n)]
if(a<=n)return i
const s=e[aR][t]||[],r=cd===e.at[e[ak][t]?.[7]]?.[0]||s[av](e=>cd===e[2]),o=fe(e,t,n),l=o?.[aj](a1)?o[au](5):null,c=r||l?s[aw](r&&e[aR].Luffy||[],e[aR][l]||[]).sort((e,t)=>e[1]-t[1]):s
for(const[,s]of c)if(s>n&&s<=a){const n=ue(e,t,s)
i[ac](n)||i[aP](n)}return i}function he(e,t,n){if(e[bA]?.size)for(const[a,i]of Object[bg](t))if(e[bA].has(ge(a)))for(const[t]of i)ue(e,t,n)||(e.unplaced.add(t),e[aR][t]||=[])}const pe=e=>(T(e,"Party")?.[bf]||[])[ba](e=>e[bg]||[]).map(e=>P(e.ref?.[al]))
function me(e,t,n){const a=e[bF][a6](e=>e[aA]>t&&e[bB])
return{...a&&{next_draft:[a[ai],a.what_happens,a.choice,a.cliffhanger][ad](Boolean)[a_](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(bp===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.outcome?" Keep this witnessed outcome: "+n.outcome:"")+" Follow next_call."}}const ge=e=>P(e).normalize("NFD")[ah](/[̀-ͯ]/g,"")[ah](/['’"]/g,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,cX)[ah](/^-+|-+$/g,""),we=e=>ge(e)[ar](cX)[ad](e=>e[ab]>3).map(e=>e[ab]>4&&e.endsWith("s")?e[au](0,-1):e),ye={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},ke=h(["legend","saga-boss","boss","crew"]),be=/\b(infants?|baby|toddler|pets?|dogs?|puppy|cats?|parrots?|animals?|wolf|beasts?|bird|deceased|dead|corpse|ghost)\b/i,Se=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face|nose)\b/i,ve=h("that this with from they them their what have will been into when where which there would about other".split(" "))
async function _e(game,e){const t=/```json\s*([\s\S]*?)```/[bM](await xe(game,"Script Data - People of "+e))
return t&&(s(t[1]).regions||{})}async function xe(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return f(t&&t.content||"")}async function Ie(game){const e={},n={}
for(const t of["Index - Places 1","Index - Places 2"])for(const a of(await xe(game,t))[ar]("\n")){if(!a[aj]("- place | "))continue
const t=a[au](2)[ar](" | "),i=/^(.*) \[([^\]]*)\]$/[bM](t[1]||"")
if(!i)continue
const s=(t[6]||"")[ar](";"),r=(t[3]||"")[ar](cp),[o,l]=(t[2]||"")[ar](";"),c={name:i[1],file:i[2],island:o||i[2],parent:l||null,region:s[0]||i[1],sea:ye[r[0]]||null}
n[c[aM]]=c
for(const t of[c[aM],ge(c[al]),...s[au](1).map(ge)])t&&!e[t]&&(e[t]=c)}return{file:n,find:t=>{const n=f(t||"")[ar](cW)[0],a=ge(n[ah](/^the\s+/i,""))
return a&&(e[a]||e[ge(n)])||null},all:t(n)}}const $e=(e,t)=>{const n=String(e??"")[ah](/\s+/g,cp).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},Te=e=>String(e??"")[a9]()[ah](/ \(heard of\)$/,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,cX)[ah](/^-|-$/g,"")
function Ce(e,t){return!(!e||!t)&&(e[bj]?function(e,t){if(!e||!t)return!1
const n=t[ag]||t[aa],a=t[bz]||t[cq],i=t.$fileTypeSlug||t[af]
if(a2==typeof e){const i=e[ar](cW)[0]
return i===a||i===n||i===t.$id}const s=e[aa]||e[ag]
return n&&s?n===s:e===t||!!a&&(e[cq]||e[bz])===a&&(!e[af]||!i||e[af]===i)}(e[bj],t):!!e[al]&&Te(e[al])===Te(a2==typeof t?t:t[ao]||t[al]))}const Ne=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i
function Me(e,t,n,a={}){const{none:i,head:s,past:r,recent:o,old:l,fixed:c,moments:f}=function(e,t){const n=(e[aE]||[])[a6](e=>Ce(e,t)),a=e[ao]+bN+t[ao]+": "
if(!n)return{none:a+"nothing: they have not met."}
if(cO===n[a3]&&!(n.told||[])[ab]&&!(n[bs]||[])[ab]&&!(n.older||[])[ab])return{none:a+"the name, from hearsay only."}
const i=n.history||[],s=!(!n.bond&&!n.current)&&(!i[ab]||i[av](e=>!/^\s*day\s*\d/i[aF](String(e)))),r=n.bond&&"New acquaintance"!==n.bond?n.bond:"",o=n.has_seen||[],l=n[bs]||[],c=n.older||[],f=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),u=(d=i,(d||[])[ba](e=>String(e)[ar](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aF](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),Ne[aF](e)&&!/^Day \d+: fought /[aF](e)?3:0)}}))[ad](e=>e.dated&&!/^Day \d+: met\b/i[aF](e[a$]))
var d
return{head:a,past:s,recent:l,old:c,fixed:e=>(r||s?[(r||"a bond")+(s?", from before the story: knows them well":"")]:[])[aw](n[cY]?["knows them as "+String(n[cY])[ah]("; real name: ",", real name ")]:[])[aw](o[ab]?["has seen: "+o[ad](t=>e||!/^move: /[aF](t)).map(f)[aw](e?[]:o[ad](e=>/^move: /[aF](e))[ab]?[o[ad](e=>/^move: /[aF](e))[ab]+" moves"]:[])[a_](cr)]:[])[aw]((n.told||[]).map(e=>"told "+e)),moments:u}}(e,t)
if(i)return i
const u=e=>Te((/^Day \d+, ([^:]*): /[bM](e)||[0,""])[1]),d=n||300,h=Te($e(String(a[ai]||"")[ar](cW)[0][ah](/:/g,""),30))
let p=c(!0);(s+p[a_](bZ))[ab]>d&&(p=c(!1))
const m=Math.max(0,...o[aw](l).map(e=>Number((/^Day (\d+)/[bM](e)||[0,0])[1]))),g=[]
for(const e of l[au]()[cC]())g[ab]<2&&h&&u(e)===h&&g[aP](["Here before: ",e])
if(a.day&&m&&a.day-m>=5)for(const e of l[au]()[cC]())g[ab]<2&&!g[av](t=>t[1]===e)&&g[aP](["Last time: ",e])
const w=e=>e.moved.reduce((e,[,t,n])=>e+("fear"===t?-n:+n),0),y=f[ad](e=>e.weight)[cC]().sort((e,t)=>t.weight-e.weight),k=y.shift(),b=k&&(y[a6](e=>w(e)*w(k)<0)||y[0]),S=f[ad](e=>e===k||e===b),v=()=>o[ad](e=>!_()[ac](e[ah](/^(Day \d+), ([^:]+): (.*?)\.?$/,"$1: $3 ($2)."))),_=()=>"mattered most: "+S.map(e=>e[a$])[a_](bZ)
b&&(s+p[a_](bZ)+_()+(v().at(-1)||""))[ab]+4>d&&S.splice(S.indexOf(b),1),k&&p[aP](_())
let x=(s+p[a_](bZ))[ab],I=[],$=[]
const T=e=>x+e[ab]+2<=d,C=v()[cC]()
C[ab]&&(I[aP](C[0]),x+=C[0][ab]+2)
for(const[e,t]of g){const n=e+t
T(n)&&($[aP](n),x+=n[ab]+2)}for(const e of C[au](1)){if(!T(e))break
I[aI](e),x+=e[ab]+2}const N=!(I[ab]!==C[ab]||l[ab]||k&&S[ab]!==f[ab])
return s+(p[aw](I,$)[a_](bZ)||"the name and face only")+bu+(r?"":N?" Nothing else.":" Older memories exist.")}const Pe=e=>C(e)[ad](e=>e&&!e[aq]&&!e.of&&e[aM]&&[aJ,cD][ac](e[aM][af]))
function je(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function Ee(e,t){return e?e.next?{...e,next:Ee(e.next,t)}:e[ai]&&t[ai]&&e[ai][al]!==t[ai][al]?{...e,next:t}:{...je(e,t),t:e.t,ok:e.ok||t.ok}:t}const De=/parched|thirst|dehydrated|no water/i,Re=e=>{const t=Number(String(e??"")[ar]("/")[0].trim())
return Number.isFinite(t)?t:0}
function We(e,t,n,a,i,s){const{min:r,max:o,ceil:l,floor:c}=Math,f=3===t&&s.cook&&!i&&!a,u=Re(e.hp),d=Re(e[b$]),h=Re(e[bO]),p=Re(e[aS]),m=Re(e.health_increment),g=Re(e.stamina_increment)
let w=u,y=h,k=""
const b=e=>{k=k?k+bZ+e:e}
if(i)k="thirst: rest restores nothing"
else if(4===t)w=a?u:d,y=a?r(p,h+l((p-h)/2)):p,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*m,c=a?l(e*g/2):e*g
w=r(d,u+i+(s[cf]&&!a&&e?m:0)),s[cf]&&!a&&e&&(k="treated by "+s[cf]+" (Field Medic): +1 Health Increment"),y=r(p,h+c),a&&(k="hungry: no Health, half Stamina"),n>0&&b("already recovered this scene")}if(f&&(y=p,b("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cs]||e[b_]||[])[av](e=>e&&e[a8]&&(b0===e[a8][cq]||b0===e[a8][bz]||/^fast healing$/i[aF](String(e[a8][al]||e[a8][ao]||""))))&&w<d){const e=l(1.5*m)
w=r(d,w+e),b("Fast Healing +"+e+" Health")}if(w>u&&(e.flaw_files||[])[av](e=>e&&"slow-healing"===e.key)){const e=c((w-u)/2)
b("Slow Healing: half the Health back (+"+e+", not +"+(w-u)+")"),w=u+e}return{hp0:u,st0:h,maxSt:p,newHp:w,newSt:y,note:k,fed:f}}const Fe=e=>ge(f(e||"")[ar](cW)[0])[ah](/-battle-map$/,""),Le=e=>e&&bo!==e.vital_status&&bo!==e[aK]
async function Ae(game,e,t,a,s,r){const c=d(M(game)||0),u=Pe(e).map(e=>e[al]),h=Fe(a),p=await G(game,aB)||{},m=await Q(game,!0),g={...m[cn]}
let w=g[aY]
const y=(p.all||p.who||[])[ad]((e,t,n)=>e&&n.indexOf(e)===t),k=null!=p[ai]&&p[ai]!==h,b=y[ab]&&(k||!u[ab])&&c-(p.since||0)>=4,S=w
for(;w&&(!w.who?.[ab]&&!w.facts?.[ab]||!w.ok&&(w.t||0)-(p.since||0)<4);)w=w.next||null
w&&!w.ok&&(w={...w,ok:!0}),b&&(w=Ee(w,{...p.record,who:y,t:c,ok:!0})),w?g[aY]=w:delete g[aY]
const v=null==p[ai]||k||!y[ab]&&u[ab]>0||b,_=v?{...p,place:h,who:u,all:u,since:c}:{...p,who:u,all:y[aw](u[ad](e=>!y[ac](e)))},x=p[bh],I=e[bi]||s?.jobs?.[aH]?.[cg]
I&&x&&!x[cZ]&&(_[bh]={...x,away:!0}),I||!e[ai]||aN!==e[ai][aM]?.[af]||x&&!x[cZ]&&x[ai]===a||(_[bh]={place:a,turn:c})
const $=function(e){const t=(e[ak]||[])[ad](e=>!e[b1]||b2!==e[b1].how)
return{place:e[ai]&&{name:e[ai][al],file:e[ai][aM]||null},time:e[a7],present:t.map(e=>e[al]),who:t[ad](e=>!e[aq]&&e[aM]&&[aJ,cD][ac](e[aM][af])).map(e=>e[al]),facts:[]}}(e),C=p.record,N=C?.[ai],E=$[ai]?.[aM],D=Fe(N?.[al])===h,R=N?.[aM]
if(E?.[aa]&&E[aa]===R?.[aa]?$[ai][aM]=R:D&&R&&!E&&($[ai]=N),_.record=(!v||null==p[ai]&&D)&&C?je(C,$):$,_.recovery=await async function(game,e,t,a,i,s,r,c,u,d,h){const p=a.recovery,m=c?.jobs||{},g=c?.[bp]?.now||{}
if(p?.hold||m[co]?.pending)return p||null
const w=e[ai]
if(!w?.[al]||ee(Z(e))[av](e=>P(e.ref?.[al])===P(w[al]))||e[bi]||te(e)||He[aF](w[al])||/(^Battleground$| Battle Map$)/i[aF](w[al])||u.sea||u[am]||c?.[cn]?.[ax]||e[aW][av](e=>[aG,bC][ac](e[al]))||m[aC]||[cu,b3][av](e=>m[e]&&h-(m[e].n||0)<=2)||g[ay]||g.on||g.close||g.next)return null
const y=t[ag],k=function(e,t){const n=(a=T(e,"Party"),(a?.[bf]||[])[ad](e=>cV===e.kind&&"Player faction"!==e[bL])[ba](e=>e[bg]||[])).map(e=>e.ref)
var a
const i=new Map
for(const a of e[ak])a.of||a.out||bd===a[bD]||b2===a[b1]?.how||(a[aq]?i.set(t[ag],a[aM]):aJ===a[aM]?.[af]&&a[aM][aa]&&(cP===a[bD]||n[av](e=>e?.[aa]?e[aa]===a[aM][aa]:P(e?.[al])===P(a[al])))&&i.set(a[aM][aa],a[aM]))
return i}(e,t),b=[...k.keys()]
if(!k.has(y))return null
const S={since:!r&&p?p.since:h,crew:b},v=p&&h-o(a.since,p.since)>=4,_=!a.who?.[ab]&&c?.[cn]?.[aY]?.[ai]?.[al]===a.record?.[ai]?.[al]
if(v&&!_&&(i||s&&a.who?.[ab])&&p[cd][ac](y)){const t=[y,...p[cd][ad](e=>e!==y&&k.has(e))]
S.paid={t:h,time:e[a7],ids:[],due:t}}else p?.paid&&(p.paid.t===h||p.paid.due[ab]||!r&&p.paid[a7]===e[a7])&&(S.paid=p.paid)
return S.paid?.due[ab]&&!u.met&&await async function(game,e,t,a,i,s){const r=e[ag],c=a.due[ad](e=>t.has(e)),u=c[au](0,6)
a.due=c[au](u[ab])
const d=u[ad](e=>e!==r).map(e=>t.get(e)),h=(u[ac](r)?[e]:[])[aw](d[ab]?await game.files("Character").getMany(d):[])[ad](Le)
a[cf]||(a[cf]=h[a6](e=>((e,t)=>(e.skill_files||[])[av](e=>e&&e.key===t)||(e[cs]||e[b_]||[])[av](e=>e&&e[a8]&&(e[a8][cq]===t||e[a8][bz]===t)))(e,"field-medic"))?.[ao]||null,a[cf]&&a.due[aP](...n(a.extra||{})))
const p=[],m=s.Wounded&&(s.Wounded={...s.Wounded})
for(const e of h){const t=e[ag],n=(e.conditions||[]).map(f),i=t=>We(e,1,0,n[av](e=>/hungry|no food|^starving$/i[aF](e)),n[av](e=>De[aF](e)),{medic:t})
let{hp0:s,st0:r,newHp:c,newSt:u}=i(a[cf])
if(a.extra?.[t])c=l(Re(e[b$]),s+a.extra[t]),u=r
else if(a.ids[aP](t),!a[cf]&&a.due[ab]){const e=i(!0).newHp-c
e>0&&((a.extra||={})[t]=e)}const d={}
c>s&&(d.hp=c),u>r&&(d[bO]=u),null==d.hp&&null==d[bO]||(await e[bW](d),p[aP](e[ao]+" +"+o(0,c-s)+" Health, +"+o(0,u-r)+" Stamina")),m&&t in m&&(c>=e[b$]&&u>=e[aS]?delete m[t]:m[t]=a[a7]||null)}a.due[ab]||delete a.extra,p[ab]&&(i[b4]=p)}(game,t,k,S.paid,u,d),S}(game,e,t,p,k,b,v,s,r,g,c),w===S&&i(_)===i(g[aB])||await m[bW]({marks:{...g,"Scene cast":_}}),!w)return null
const W=w.who[a_](cr)||t[ao],F=["Place: "+(w[ai]&&w[ai][al]||a||az),"Present: "+(w.present||[t[ao],...w.who])[a_](cr),...w.facts||[]],L="The scene with "+j(W,46)+" is over: run Meet with scene as scene_call shows."
return{end:w,step:A(L,"Meet with scene for the finished scene in scene_call"),how:"Finished scene. "+F[a_](cv)+". If a bond changed (incl. companion-to-companion), send a, b, change, why, current to Meet (b_change: none if only a changed). Use place_saw for public events. Else use scene {nothing: true}."}}const Oe=e=>Number.isSafeInteger(e)&&e>=0
function qe(e){const t=e?.[bL]??e,n=a2==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bM](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][a9]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return Oe(i)?i:null}const He=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,Be=["Sea","Battle Map","Ship"]
async function Ke(game,e,t,n){if(!e||aN!==e[af])return!1
if(n[av](e=>e&&ge(e)===ge(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!Be[ac](t.type)}catch(e){if(e&&an===e.code)throw e
return!1}}const Ve=(e,t)=>{const[n,a]=f(e||"")[ar](bG)
return n===f(t)&&d(a)||0},Qe=(e=" to bring the voyage up to date.")=>A(aO+S+e,S)
async function Ue(game,e,t){if(!e?.[aa]||!t)return!1
try{const n=br===e[af]?(await game.files("Ship Compartment").get(e))?.ship?.referenceId:e[aa]
return!!n&&n===(await game.files("Ship").get(t))?.$referenceId}catch(e){return w(e,1),!1}}function Je(e,t){const n=e?.chart,a=t[ai]?.[aM]
return!(t[bi]||aN!==a?.[af]||!a[aa])&&(n?!n.deck&&t[ai][al]===n[al]&&(n.ref?n.ref===a[aa]:n.id===oe({$slug:ge(n[al]),$referenceId:a[aa]})):He[aF](t[ai][al]))}const Ge={marine:["marines","a Marine","Marines and Government officials salute and"+H,"Marines and officials"+H],revolutionary:["revolutionary-army","a Revolutionary, in secret","Revolutionaries are comrades; Marines, officials and Cipher Pol arrest or attack them if known."],"cipher-pol":["cipher-pol","a Cipher Pol agent, in secret","Officials obey the badge; pirates, criminals and Revolutionaries are targets."],civilian:["","a civilian","Marines and townsfolk treat them as a citizen until they break the law."],pirate:["","","","Its crew are crewmates; Marines hunt them with that crew; rival crews are foes."]},ze=(e,t,n)=>e[c$][t+1]?"Merit "+(n||0)+b5+(e[c$][t+1][5]||0)+" for "+e[c$][t+1][0]:"The top of the ladder",Xe={marine:["the Marines",_+"deserted the Marines: no rank. Marines arrest them on sight and a bounty can follow."],"cipher-pol":["Cipher Pol",_+"is rogue Cipher Pol: no rank. Cipher Pol and Marines hunt them; a bounty can follow."],revolutionary:["the Revolutionary Army",_+"was cast out of the Revolutionary Army: no rank. Its cells are closed to them; the Government still hunts them."]}
const Ye=["valor-skill","valor-flaw","technique"],Ze=["effective_skills","effective_flaws","technique_entries","technique_files","kit_files","innate","race_mods"],et=["skill_grants","ego_major_grants","technique_grants","wielder_techniques","ego_techniques"],tt={slug:"world-clock",referenceId:"01a20862-791c-759e-bdbf-fef7646a4462",fileTypeSlug:"world-clock"}
function nt(e,t,n){if(e&&bk==typeof e&&!(n>6))if(Array.isArray(e))for(const a of e)nt(a,t,n+1)
else if(!t(e))for(const a in e)nt(e[a],t,n+1)}function at(e,t,n){const a=new Set,i=new Map,s=e=>{for(const t of[][aw](e||[]))t&&bk==typeof t&&t[aa]&&a.add(t[aa])}
for(const[t,n]of[[b_,a8],["flaws","flaw"],[cw,a4]])for(const a of e[t]||[])s(a?.[n])
const r=e=>!(!e[aa]||!Ye[ac](e[af])||(a.has(e[aa])||i.has(e[aa])||i.set(e[aa],{slug:e[cq],referenceId:e[aa],fileTypeSlug:e[af]}),0))
for(const t of Ze)nt(e[t],r,0)
for(const e of t||[])if(e)for(const t of et)nt(e[t],r,0)
for(const e of n||[])e&&nt(e.skill_grants,r,0)
const o=[...i.values()].sort((e,t)=>e[af]+e[cq]<t[af]+t[cq]?-1:1)
return null!=e.profile?.birth_year&&o[aP]({...tt}),o}const it=e=>(e.inventory||[]).map(e=>e?.item)[ad](Boolean),st=e=>{const t=[]
for(const n of e||[])if(n)for(const e of et[au](2))nt(n[e],e=>e[aa]&&a4===e[af]&&(t[aP](e),!0),0)
return t},rt=e=>(e||[]).map(e=>e?.[aa]||e?.[cq]||e||"").sort()[a_](","),ot={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:'Run first every reply, with input {reply: "now"}. Follow its first step.',beforeNarrationTrigger:'Every reply: run it first with input {reply: "now"}, before you write.',afterNarrationTrigger:"A reply was just told.",visibility:"gm",input:{reply:{type:"string",optional:true,description:'Always "now".'}},async run(F,{game}){const H=p()
let V=await game.currentState.get()
const J=["Now","Then","Around","Also around","Moon","Side"],Y=(...e)=>game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:e[ba]((e,t)=>e||t<2?[{kind:a$,label:J[t],text:e}]:[])}}})
let se=null,ye=!1
const $e=!!T(V,aG),Te=e=>G(game,e),Ne=(e,t)=>z(game,e,t),je=await Q(game,!1),Ee=je?.[bp]?.now||{},De=async(e,t=I)=>(await Y(t),{tell_them:e,next_call:t})
if(Ee.close)return De("The last fight's wrap-up is waiting (XP, loot, what people saw). Run Fight: it finishes that and starts no new fight.")
if(Ee.on&&!$e){const e="Run Fight with break_off set to why the fight stopped, in one line."
return De("The fight was never closed. "+e,e)}if($e&&null!=Ee.wait)return De(I)
const Re=$e?{}:je?.jobs||{},We=Re[cu],Le=V[ai]?.[aM]?.[aa],Be=M(game)||0
if(We&&Be-(We.n||0)<=2&&Le&&Le===We.to)return De("The fight at "+We[al]+" has not started. "+I+" It brings the fighters along and starts the fight.")
const Ye=Re[b3]
if(Ye?.c&&Be-(Ye.n||0)<=2&&(Le===Ye.at||Le===Ye.back))return De("The fight is over but nobody is back in "+Ye[al]+" yet. "+I+" It "+(Le===Ye.at?"gives the update() that goes back.":"brings everyone back onto their squares."))
const Ze=Re[aC]
if(Ze?.f?.[ab]&&Ze.r?.[ab]){if(function(e,t,n){if(!(n>=t.n&&n-t.n<=2))return!1
const a=t.f.map(t=>e[ak][a6](e=>re(t,e))),i=function(e,t){return t.map(t=>JSON[bx]([ie(e),e[a7],e.purpose,e[ak][ad](e=>re(t,e)).map(e=>[e[al],(e[aM]||e.of)?.[aa],e[bD],!!e[aq],b2===e[b1]?.how]).sort()]))}(e,t.f)
return a.every((e,n)=>e?!(e.out||!((ae(e)??1)>0)||e[b1]&&"sensed"!==e[b1].how||t.stamp&&t.stamp[n]!==i[n]):void 0)&&a[av](e=>e[aq])&&a[av](e=>!e[aq]&&bd===e[bD])&&(t.stamp||t.r.every(e=>a[av](t=>t[al]===e[al]&&(t[aq]?cP:t[bD])===e[bD])))}(V,Ze,Be))return De($)
await X(game,aC,null)}const et=await async function(game,e){const t=e[ak][a6](e=>e[aq]),n=ot[t?.[aM]?.[aa]]
if(!n||e[bi]||e[aW][av](e=>aG===e[al]))return null
const[a,i,s,r="Location"]=n,o=(t,n)=>e[aW][a6](e=>e[al]===t)?.[bf][a6](e=>e[bL]===n),l="Set the opening in "+a+b6+i+b7+s+aD,c=o(cQ,"Now")?.[a$],f="Place "+t[al]+b6+i+" in "+a+aD,u=c===l||c===f,d="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[ai]?.[aM]?.[aa]
if(!u&&(game.currentTurn>1||!o(aZ,cx)?.items?.[av](e=>"Decide what to do about the trouble in front of you."===e[a$]&&(!e.state||"open"===e.state))))return null
if("Not set"!==o(aZ,aV)?.[a$]||bl!==o(bH,cR)?.[a$]||"Not established"!==o(bv,"Event")?.[a$])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[ai]?.[aM]?.[aa]!==h[ag]
if(p&&!d)return null
const m=e[ak][a6](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[aM]?.[aa]),g=cS===s?null:await game.files("Character").get(s)
if(!g&&cS!==s)return{tell_them:"Find the original Character file for "+s+" before opening at "+a+bu}
const w=e[ak][av](e=>g?e[aM]?.[aa]===g[ag]:e[al]===s),y=!p&&!m&&w
if(y&&(t.area===i||c===f||!t.area&&!e.map&&u))return null
const k=[],b=(e,t,n)=>k[aP]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",ak,m[al]),p&&b("set",ai,oe(h)),!p&&w||b("add",ak,{...g?{id:oe(g)}:{name:s,what:"A deckhand on a moored pirate launch"},position:i,how:"here",side:"Rika"===s?cP:"neutral"}),(p||t.area!==i)&&b("set","people["+t[al]+"].position",i)
const S=y?f:l
return c!==S&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:[{kind:a$,label:"Now",text:S}]}}}),{tell_them:"Open in "+a+b6+i+b7+s+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[bx]({edits:k})+")"}}(game,V)
if(et)return et
if(!$e&&await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ai]?.[aM]?.[aa]&&(await G(game,bI)||"High Noon — Corrida Colosseum Combat Crucible"===e[a7])}(game,V)){const e=V[ak][a6](e=>e[aq])
if(!e)return{tell_them:"No player character has joined yet. "+x+bu,next_call:null}
await Te(bI)||await Ne(bI,!0)
const t=Ee[ay],n=t?$:'For a duel, run Fight with fighters: [{"name":"<exact scene name>"}]. Fight sets sides. Ask who to face if unset.'
await Y(n)
const a=t?"":" If absent, add them to Arena Floor with update() first."
return{player_voice:W({$name:e[al]}),tell_them:"Corrida Combat Trials. Skip the calendar and season. "+n+a,next_call:t?I:null}}if(!$e&&(V[ak][av](e=>!(e[aq]||e[aM]||e.of||e.out))||await Te("Promoted"))){ye=!0
try{const e=await scripts.meet({extras:!0})
se=e[aT]?e[aT]:null,V=await game.currentState.get()}catch(e){if(e?.code)throw e}}const tt={met:ye,start:H},nt=await async function(game,a,s={}){const r=[],o=(e,t)=>r[aP](A(e,t)),l=(e,t)=>z(game,e,t),c=M(game),m=a[aW]||[],w=e=>T(a,e),_=a[bi],$=a[a7],D=await game.playerCharacter()
if(s.pc=D,!D)return[A("No player character has joined yet: greet the player and wait.")]
const W=D[ao],F=w(aG)
s[bp]=!!F
const H=F?.[bf]?.[a6](e=>"order"===e.kind),V=F?null:await Q(game,!1),U=V?.[cn]||{}
let J=V?.jobs||{}
const Y=J[aH],se=U[ax]&&Y,re=!se&&w(bH),oe=R(re,cR),fe=R(re,bm),de=n(U[aX]?.[bo]||{})
s[bo]=h(de.map(ge))
const we=/^No season planned/i[aF](oe),ye=se||F||we?null:await async function(game,e,t){const n=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a6](e=>aZ===e[al])||{})[bf]||[],i=n&&n[al]?n[al]:String((a[a6](e=>aV===e[bL])||{})[a$]||"").trim()
return!i||/^not set$/i[aF](i)?null:game.files("Arc").get(i)}(game,t,e)
return n&&"active"===n[a3]?n:null}(game,m,U),ke=w(aZ),be=E(ke,"Current Arc & Adventure")
if(ye&&a$===be?.kind){const{name:e,...t}=ke,n=t[bf][ad](e=>e!==be)
await game.currentState.update({trackers:{"Quest log":{...t,fields:n}}})}const Se=J[cE],ve=E(w("Sail confirmation"),"Plan")?.[a$],xe=D.scene_state?.card_marks||[],$e=!_&&ve&&xe[a6](e=>e[aj]("sail:"+ve+bG))
!Se||Se.accepted||$e||_||Y?.[aQ]||Se[a7]===$||ve&&ve!==Se.id||(J={...J,"Sail plan":null},await X(game,cE,null),ve&&await game.currentState.update({trackers:{"Sail confirmation":null}}))
const Te=a[ai]?.[aM],Ce=te(a),Ne=se&&Ce&&await Ue(game,Te,Y.ship),Me=V?.[bp]?.now,Pe=w(bC),je=Me?.[ay]||Me?.next,Ee=!U.Defeat?.[bY]&&U.Defeat,De=function(game,e,n,a,i){const s=n[b8]
if(a||=n["Sea offer"],a?.key&&a.key!==s?.key&&!(s?.[cF]>a[cF])&&e[ac]("wu:"+a.key+":yes"))return a
const[r,o]=f(n["World offer"]||"")[ar](bG),l=[{turn:i?.[c_]||0,key:i?.key},...t(n["World departures"]||{}),{turn:d(r),key:"after "+o+" at turn "+r}].sort((e,t)=>t[cF]-e[cF])[0]
if(!l[cF]||s?.key===l.key||s?.[cF]>l[cF]||l.key?.[aj]("season:"))return!1
const c="wu:"+l.key+":"
return e[ac](c+"yes")?l:M(game)<=l[cF]+2&&!e[ac](c+"no")}(game,xe,U,J[b8]||U["Defeat update"],Ee)
if(Ee&&(!Ee.key||De?.key===Ee.key))return[Le(Ee.ready&&De?.key)]
if(Ee?.[c_]===c&&!0===De)return[O("Wait for the World Update choice.")]
const Re=F||(se||$e)&&(je||Pe||C(a)[av](e=>bd===e[bD]&&!e.out))||se&&(Ce&&!Ne||null!=Y.stopped||Y.manual?.stop),We=se&&!Re&&Je(Y,a)
if((se||$e)&&!Re){const e=qe($)
if(null==e&&We&&U[bP]!==c)return await l(bP,c),[Qe(" to board. Ask for Day N, HH:MM if unknown.")]
if(se&&null!=e&&!Oe(Y[ay]))return[O("Ask when this leg began. Wait for the answer. Run "+S+" and departed Day N, HH:MM.")]
if(null==e||se&&e<Y[ay])return[O("Wait for the current Day N, HH:MM. Ask if unknown. Set it.")]}if(!Re&&!_){if(Y?.manual&&xe[av](e=>e[aj]("watch:")))return[Qe(" for the chosen heading.")]
if($e){const e=$e.endsWith("|hand")?"will steer by hand":"confirmed the Set sail card",t="Sail with cast_off true"
return[A("The player "+e+": run "+t+" alone. Follow its next_call first.",t)]}if(Ne&&Y[aQ]?.onDeck&&!Y[cg]&&ve){if(U[aX]?.sail===ve)return[Qe()]
const e="Next Canon Event with leaving true"
return[A(aO+e+". Leave travel unset.",e)]}if(!(U[ax]||Pe||je||De||U[bQ])){const e=(await game.messages()).at(-1)
if("player"===e?.role&&e[cF]>=c-1&&e[aJ]===W&&/\b(set sail|cast off|weigh anchor|sailing card|plot (?:a|our|my|the) (?:next )?(?:course|leg)|push (?:the|my|our) (?:boat|ship|skiff|raft) off|push off (?:from )?the (?:pier|dock))\b/i[aF](e[a$])&&!/\b(don['’]t|not|never|won['’]t)\b/i[aF](e[a$])){const e="Sail with "+(Se?"cast_off":"plan")+" true"
return[O(Se?aO+e+cv+x+bu:aO+e+". Add only a named destination. "+x+bu,e)]}}}function Le(e,t){if(je||J[aC])return A(I,bE)
const n=J[co]?.pending
if(n){const e="Rest and Recover with pause_id: "+i(n[0])
return A(aO+e+bu,e)}if(Pe||U[aB]?.recovery?.hold)return A((Pe?"After the Challenge, when safe,":"When safe,")+" run Rest and Recover with pause breather.")
if(!e){if(Ee.ready||Ee.chosen)return A(aO+v+"no input to finish the aftermath.",v+"no input")
const e=v+"defeat_id "+i(Ee.id)+", victor their full name and defeat capture, leave or kill"
return A(aO+e+". Decide for "+Ee.winners.map(e=>e[al])[a_](cr)+" by motive and opportunity. Leave the player's words and actions to them.",e)}const a=v+"update_key "+e
return A((t?"The player pressed Yes on the finale's update. ":"")+aO+a+" until it says done.",a)}const Be=e=>[A((e?"The finale":"Every episode")+" is played. Run "+v+"season true: it closes the season and offers its card."+(e?" Stop at the choice.":""),v+ch)],Ge=U[bQ]
if(!F&&Ge){if(!Ge.closed||null==Ge[c_])return Be(!0)
const e="finale:"+Ge.update_key+":",t=A("Open the next season with Plan Season new_arc true.",k)
if(!Ge.done&&!xe[ac](e+"no"))return xe[ac](e+"yes")?[Le(Ge.update_key,!0)]:Ge[c_]!==game.currentTurn?[O("The finale's World Update card is unanswered: run World Update with season true to show it again. "+x+cy,v+ch)]:[O("The finale's World Update card is ready. "+x+cy)]
if(!se)return[t]}if(ye?.[bF]?.[ab]&&ye[bF].every(e=>b9===e[a3]))return Be(!1)
const ze=(e=>e?.[bF]?.[a6](e=>e&&b9!==e[a3])||null)(ye),Xe=ze?.[ai]||ye?.[aN]?.[cq],Ye=_&&!a[ai],Ze=N(a)||"",et=Xe&&(Ye||Ze&&ge(Xe)!==ge(Ze))?await Ie(game):null
s.atlas=et
const tt=et?.[a6](Xe)||et?.[a6](ye?.[aN]?.[cq])
let nt=et?.[a6](Ze)
Ze&&(nt||Xe&&ge(Xe)===ge(Ze))?Ce||U[aL]===Ze||await l(aL,Ze):tt&&!Ye&&U[aL]&&(nt=et[a6](U[aL]))
const at=tt&&(Ye||nt&&tt.island!==nt.island&&ge(tt[bb])!==ge(nt[bb]))
if(F){const e=H?.current,t=function(e,t){const n=e=>t[av](t=>P(e[al])===P(t[al])||P(e[al])[aj](P(t[al])+cp)),a=e=>!e[aM]&&e.of&&(e.of[aa]||e.of[al]),i=e[ak][ad](n).map(a)[ad](Boolean)
return e=>n(e)||i[ac](a(e))}(a,H?.[bg]||[]),n=C(a)[ad](e=>bd===e[bD]&&t(e)),i=H&&n.every(e=>e.out||(ae(e)??1)<=0)&&(n[0]||(await async function(game,e,t){const n=await G(game,"Cleared Flunkies")
return n?.[ai]===ie(e)&&n[bp]===(e=>e?.[bf][a6](e=>"Fight ID"===e[bL])?.[a$]||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,a,F))[av](e=>bd===e[bD])),s="A fight is running",r=", round "+(H?.round||1)
i?o(s+" and no foe stands: run Fight to close it.",bE):xe[av](e=>e[aj]("act:"))?o("Run Fight with {}. The player's choices are saved.",bE):P(e)===P(W)&&D.hp>0&&!C(a)[av](e=>e[aq]&&e.out)?o(s+r+", and it is "+W+"'s turn: run Fight first when their press said so, else hand the turn to them (Player's combat turn: the card)."):o(s+r+": run Fight.",bE)}const it=D[aU]||[],st=e=>it[av](t=>t?.kind===e),rt="draft"===D[cG],ot=D.level||1,lt="Upgrade Kit with who "+W,ct=" with character "+W,ft="Spend Points"+ct,ut="Build Technique"+ct,dt=(e,t,n="")=>O(W+e+": run "+t+n+" and say in one line that the card is ready.",t),ht=st(ay),pt=D.creation_start_location,mt=pt?.[aa]||pt?.[cq]?pt:null,gt=st("build"),wt=D.technique_view?.[av](e=>bs===e?.grant_source&&P(e[al])[aj](P(W)+":")),yt=!gt&&(D[bD]||ot<=1&&!mt),kt=D.points||{},bt=kt[a8]?.remaining||0,St=!wt&&kt[a4]?.remaining>0,vt=!gt&&!ht&&!wt,_t="quick"===D[c0],xt=D[bD]&&ot>1&&kt.attribute?.remaining>0&&!st("start-level"),It=!gt||!ht||St||xt
if(!F&&!gt&&st("own-kit")&&!st(bR))return r[aP](dt(" builds their own Kit first",lt)),r
if(_t&&It&&!F)return o(W+" chose Quick Start when they were made: run Quick Start.","Quick Start"),r
const $t=bt>0||yt&&D[bD]
if($t&&vt&&(rt||yt)&&"guided"!==D[c0])return r[aP]({...O("Ask: Quick Start or step by step? Quick, or they asked for a fast setup: run Quick Start. Step by step: run "+ft+bu),card:1}),r
$t&&(rt||yt)?r[aP](dt(bt>0?cz+bt+" Skill Points to spend":" has not chosen Skills and Flaws yet",ft)):rt&&r[aP](O(W+"'s sheet is a draft: show the build and wait for the player to accept it."))
const Tt=oe&&!we,Ct=R(ke,aV).trim(),Nt=/^not set$/i[aF](Ct)&&bl===oe,Mt=g(D.kit_points)?D.kit_points:3,Pt=f(U[cH]||"")[ar](bG),jt=f(D.$id||W),Et=f(c||0),Dt=Pt[0]===jt&&d(Pt[2])||0,Rt=Dt>0&&Pt[1]===Et,Wt=!F&&St&&Mt>0&&(Rt||Dt<3)&&ht&&!st("kit-start")&&!st(bR)
let Ft=!1
const Lt=w(bv),At=R(Lt,"Event").trim(),Ot=!At||/^Not established$/i[aF](At),qt=!ht&&(gt||!mt&&["ready","draft"][ac](D[cG]))
if(!F&&!se&&!Tt&&(Nt||(!Ct||/^not set$/i[aF](Ct))&&Ot)&&(ot<=1||gt||rt)){const e=mt?f(mt[cq]||"")[ar](cX)[ad](u).map(e=>e[0].toUpperCase()+e[au](1))[a_](cp):""
if(qt)Ft=!0,r[aP](dt(" has not chosen where the story starts",ft+" and start true",","))
else if(Te?.[aa]&&mt?.[aa]&&Te[aa]!==mt[aa]){Ft=!0
const t=Wt?lt:St?ut:Ot?b:Nt?k:null
o("The story starts in "+e+": set place to "+e+" with update(), with only "+W+" there."+(t?" Then run "+t+bu:""),t)}}if(s.busy=Ft||rt||(ot<=1||D[bD])&&!gt,!Ft&&Wt)return Rt?(o(W+"'s Kit card is open: play on from where the story stood."),r):(r[aP](Dt?A(W+" still has "+Mt+ci+q):dt(cz+Mt+ci,lt)),await l(cH,jt+bG+Et+bG+(Dt+1)),r)
if(!Ft&&St&&(Ft=!0,o(W+" has no move of their own yet: run "+ut+bu,ut)),!F&&!Ft&&gt&&ht&&xt&&(Ft=!0,r[aP](dt(" starts at level "+D.level+" with points to spend","apply-level"+ct+" and spend true",","))),F||Ft||s.busy||!Ot||o("The canon clock is not set: run "+b+bu,b),F||Ft||(Nt?o("No season is planned: run "+k+" and follow its next_call.",k):/^Skeleton:/[aF](oe)&&o("The season is rolled but not written: run "+y+", then write the season and episodes it asks for in one call.",y)),!F){const e=Te
if(se&&!Re){const t=Ne&&qe($)>=Y[ay]+60*Y.hours,n=t?await async function(game,e,t){const n=qe(t)
if(!e||!e.ship||null!==n&&null!=e[ay]&&(n-e[ay])/60<e.hours-.5)return null
let a=null
try{const t=await game.files("Ship").get(e.ship)
a=t&&(await t.relations()).inside}catch(e){if([an,cN,bV][ac](e&&e.code))throw e
return null}return a&&a[ao]&&a[ag]!==e.berth&&![e.port,e.from][av](e=>e&&ge(e)===ge(a[ao]))&&await Ke(game,{referenceId:a[ag],slug:a[bz],fileTypeSlug:aN},a[ao],[e[c1],e[bS],e.goal?.[al]])?a:null}(game,Y,$):null,o=n?{...a,place:{name:n[ao]}}:a
if(t&&(s.dock=n?i({$name:n[ao],$referenceId:n[ag],$slug:n[bz]}):"none"),function(e,t,n){const a=qe(t[a7]),i=(a-e[ay])/60,s=t[ai],r=!(!s||n||t[bi]||He[aF](s[al]))
return e[aQ]&&!e.left?!r||i>=6||[e[c1],e.goal?.[al],e[bS]][av](e=>e&&ge(e)===ge(s[al])):r&&!Je(e,t)||i>=e.hours||null!=e.rationDays&&(e=>Math.floor((e+24-12)/24))((a-(e.rationStart??e[ay]))/60)>e.rationDays}(Y,o,(Ce||!e&&(!Y[aQ]||Y.left))&&!n)){const t=!!o[ai]&&!_&&!He[aF](o[ai][al])&&(!!n||await Ke(game,e,o[ai][al],[Y[c1],Y[bS],Y.goal?.[al]])),a=ge(o[ai]?.[al])+bG+Y[ay]+bG+($||"")
t?U[ap]===a||Se&&!Se.accepted&&Se[a7]===$&&ve===Se.id||(Ve(U[a0],Y[ay])<3?s[am]=a:U[ap]===Y[ay]+cI||r[0]?.[bw]||(await l(ap,Y[ay]+cI),r[aI](A("The voyage stays open: Sail failed 3 times to end it. To sail on, run Sail with plan true for a new voyage.")))):r[aP](Qe())}}else!Re&&U[ax]&&r[aP](Qe())
const t=f(U[ca]||"")
if(t&&!Re){const[n,a,i]=t[ar](bG)
if(s[am]&&s.dock&&"none"!==s.dock);else if(se?Ne&&Y.ship===n:e?Ce&&await Ue(game,e,n):P(Ze)===P(n)){se||o("When "+n+" reaches "+(a||"land")+", set place to "+(a||"the island")+b7+n+" as the ride: it carries the ship to its dock.")
const e=L($).day;/\bday\s+\d+/i[aF](f($||""))&&/^\d+$/[aF](i||"")&&e>d(i)&&(s.sea=!0)}else _||se||await l(ca,null)}!Re&&U["Sheets due"]&&(s.sea=!0)
const n=Ze,c=U["Dossier given"],h=e=>ge(f(e||"")[ar](cW)[0])
if(!s.busy){s.end=await Ae(game,a,D,n,V,s)
const e=ze?.[bB]&&!at?await async function(game,e){const t=j(R(e,cb),50)[ah](/\|/g,"/")
if(!t)return 0
const n=f(await G(game,bT)||"")[ar](bG),a=f(M(game)||0),i=n[0]!==t?1:n[2]===a?d(n[1])||1:(d(n[1])||0)+1
return n[0]===t&&n[1]===f(i)&&n[2]===a||await z(game,bT,t+bG+i+bG+a),i}(game,re):0
s[bX]=await async function(game,e,t,n,a,i,s){if(!e||!t?.[bB])return null
const r=a?.arc===e[ao]&&a.episode===t[aA]?a:null
if(r&&!r.handled)return{...r,...me(e,t[aA],r)}
const o=d(i?.t||M(game)||0)
if(a?.arc===e[ao]&&o<=a[cF]||!i&&(!(s>=10)||r))return null
const l={arc:e[ao],episode:t[aA],turn:o,place:i?.[ai]?.[al]||N(n)||"At sea",source:i?"scene":"watch"}
return await z(game,bJ,l),{...l,...me(e,t[aA])}}(game,ye,ze,a,U[bJ],s.end?.end,e),s[bX]&&o("Check episode "+ze[aA]+" against what actually played. Run Plan Season with check as shown in episode_check.","Plan Season with check as shown in episode_check")}se||!n||Ft||h(c)===h(n)||o("The scene is in "+n+" and has had no dossier: run "+K(n)+bu,K(n))
const p=[D[ag],D.$id,D[bz]][ad](u),m=e=>!!e&&(a2==typeof e?p[ac](e)||P(e)===P(W):p[ac](e[aa])||p[ac](e.$id)||p[ac](e[cq])||P(e[ao])===P(W));(D[aE]||[])[av](e=>e&&m(e[bj]))&&o(W+"'s sheet has a relationships row for "+W+": remove that row with update(). Bonds are written by Meet with scene."),s.end&&r[aP](s.end.step),g(D.experience)&&g(D[bq])&&D[bq]>0&&D.experience>=D[bq]&&(D.level||1)<30&&r[aP]({...O(W+" has earned a level: say so in one line of table talk and offer to spend a turn on it. apply-level opens when they agree."),card:1}),Mt>=3&&U[cJ]!==f(Mt)&&r[ab]<2&&!r[av](e=>e?.card||/^(Spend Points|Upgrade Kit|Build Technique|apply-level|Quick Start)/[aF](e?.[cT]||""))&&(o(W+cz+Mt+" Kit points for their own Kit"+q),await l(cJ,f(Mt))),Tt&&!/^Skeleton:/i[aF](oe)&&(!1===ze?.[bB]||/Not written yet/[aF](fe)?o("This episode is not written out: run "+y+" and write the current episode from the last outcome before play.",y):((e,t)=>{const n=e[ad](e=>!1===e?.[bB]&&b9!==e[a3])
return n[0]?.[aA]<=t+2?n:[]})(ye?.[bF]||[],ze?.[aA])[ab]&&o("The season's next episodes are not written: at the next quiet moment run "+y+" and write them in one call.",y))}Re||s.busy||s.sea||s[am]||!(r[ab]<2)||r[av](e=>e[cT]||e[bw]||e.card)||Y?.[aQ]||!await async function(game,e){return!(!e||e.n>3)&&(e[cF]===game.currentTurn||(await z(game,cj,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,U[cj])||r[aI](Qe(" alone: it takes the ship's record out of her old port."))
const Ht=e=>e[cT]||e.card||e[bw],Bt=!(F||Ot||s.busy||s.met||s.sea||s[am]),Kt=Bt&&!s.end&&!s[bX]&&!r[av](Ht),Vt=Bt&&!De&&!Pe&&!e(J)[av](ne)
if(Kt&&De?.key&&(!Re||Pe||je))return[Le(De.key)]
if(Kt&&Vt){const e=Ne&&!Re&&Y[cg]&&(!Y.chart||Y.resume)&&!_
e&&r[aI](Qe())
const t=se&&!Re&&!e&&Y[cg]&&!Y[aQ]&&await scripts.sailPlan({by:"continue",ship:Y.ship,turn:c})
t?.[a7]&&(s[a7]=t[a7])
const n=U["Other ships"]?.due
if(Oe(n)&&!Re&&!e&&p()-s[ay]<1300&&n<qe(s[a7]||$)&&await scripts.otherShips({}),t?.[bK]){const e=t.progress||_||We,n=A(t[bK]+(e&&!t.progress?" Run "+S+bu:""),e&&S)
e?r[aI](n):r[aP](n)}}if(!We||s.busy||s.end||s.sea||s[am]||r[av](e=>e.card||e[bw]||e[cT]===S)||r[aI](Qe()),!F&&!1!==ze?.[bB]&&Tt){const e=ce(a),t=ee(Z(a)),n=Ce&&1===t[ab]&&await Ue(game,Te,t[0].ref),i=U[a5],r=function(e,t,n,a,i){return e&&t&&n&&e.arc===t[ag]&&e.ep===n[aA]?e:{arc:t?.[ag],ep:n?.[aA],day:1===n?.[aA]&&t?.opened_day?t.opened_day:a,turn:i||0,cont:0,lastTurn:0,cued:null}}(i,ye,ze,e,c)
Ye||!ye||i&&i.arc===ye[ag]&&i.ep===ze[aA]||await l(a5,r)
const u=!Ye&&ye?function(e,t,n,a,i){const s=e.cued,r=s?s.day:e.day,o=(e.cont||0)-(s?.cont||0),l=s?s[cF]:e[cF],c=r>0?n-r:0
if(!(c>=1||o>=2||l>0&&a-l>=12))return null
const f=(s?.n||0)+1,u={...e,cued:{day:n,turn:a,cont:e.cont||0,n:f}},d="Episode "+t[aA],h="run Plan Season with replan true."
if(i[cZ])return{next:u,cue:d+" open since Day "+e.day+" (at "+(i[ai]||"sea")+"): "+(i.aboard&&!i.ownShip?"land at "+i.site+", captain acts, or ":"move to "+i.site+" or ")+h}
const p=c>=1?c+"d":o>=2?o+"x":"6+ replies"
return{next:u,cue:d+(f>=2?" still stalled ("+p+"): resolve or "+h:" stalled ("+p+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[cA]?": "+String(t[cA])[au](0,90):"")+").")}}(r,ze,e,c,{away:!!at,aboard:Ce,ownShip:n,place:Ze,site:tt?.[al]}):null
if(u&&await l(a5,u.next),Ye)o("Play the journey with the travellers and others whose arrival is established.")
else if(at)o(u?u.cue:"The episode is set in "+tt[al]+". Play this scene with locals and people whose presence here is established.")
else{s.cast=s.busy||Ft?[]:(await async function(game,e,t,n,a){const i=N(e)
if(!t?.[bB]||!i||e[bi]||te(e))return[]
const s=ge(t[ai]),r=ge(i)
if(!s||![r,Fe(i)][ac](s))return[]
const o=h(C(e).map(e=>P(e[al]))[aw](P(n[ao])))
for(const t of pe(e))o.add(t)
for(const e of n[aE]||[])e&&e[al]&&cO!==e[a3]&&(!e[bj]||(e[bs]||[])[ab]||(e.older||[])[ab])&&o.add(P(e[al]))
const l=[...h(t.cast||[])][ad](e=>e&&!o.has(P(e))),c=await async function(game,e,t,n){const a=pe(e),i=(e=>new Set((e[aW]?.[a6](e=>ck===e[al])?.[bf]||[])[ba](e=>e[bg]||[])[ad](e=>!e[bf]?.[av](e=>"Whereabouts & Task"===e[bL]&&/^with the party/i[aF](e[a$]||""))).map(e=>String(e.ref?.[al]||"")[a9]())))(e),s=C(e),r=t[ad](e=>e&&!s[av](t=>P(t[al])===P(e))&&(i.has(P(e))||!a[ac](P(e))))
if(!r[ab])return h()
const o=await le(game),l=ce(e)
if(!o[bA].size&&!r[av](e=>o[aR][e]||o[bo][e]))return h()
n||=await Ie(game)
const c=N(e)&&n[a6](N(e)),f=c&&(n[aM][c.island]||c)
if(c&&o[bA].size&&[c[bb],f[bb]][av](e=>o[bA].has(ge(e)))){const e=await _e(game,c.sea||f.sea)
e&&he(o,e,l)}const u=r[ad](e=>o[aR][e]||o[bo][e])
if(!c)return h(u[ad](e=>[az,bY][ac](ue(o,e,l))).map(P))
const d=o[ak].Luffy?.[7]
d&&s[av](e=>e[aM]?.[aa]===d&&!e.out)&&(o.at={...o.at,[d]:[c[bb],1/0]})
const p=h([c[bb],f[bb]].map(ge))
return h(u[ad](e=>{const t=ue(o,e,l)
return t&&(bY===t||!p.has(ge(t)))}).map(P))}(game,e,l,a)
return l[ad](e=>!c.has(P(e)))[au](0,2)}(game,a,ze,D,et))[ad](e=>!s[bo].has(ge(e)))
const e=(ze?.cast||[])[aw](ze?.opponents||[]).map(P),t=[ze?.what_happens,ze?.[cA],ze?.choice,ze?.cliffhanger][a_]("\n")
o(function(e,t,n=[]){const a=e?.choice?f(e.choice):R(t,bm)[ah](/^The choice:\s*/i,"")
if(n[ab]){const e=j(n[a_](" and "),42)+(n[ab]>1?" are":" is")+" dead. Play on without them. "
return!a||n[av](e=>P(a)[ac](P(e)))?e+"Replan the open choice from the current scene.":j(e+bc+a,160)}return bc+j(a||"the episode's choice",95)+". Use people established here."}(ze,re,de[ad](n=>e[ac](P(n))||(/\p{Lo}/u[aF](n)?t[ac](n):new RegExp("(^|[^\\p{L}])"+n[ah](/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","u")[aF](t))))),u&&(s.mom=u.cue)}!Ye&&u&&(s.st=Ce&&!n?"c":"s")}else r[ab]||o("Play the scene: answer what the player's character just did.")
!F&&Tt&&!/^Skeleton:/i[aF](oe)&&(E(ke,cx)?.items||[])[av](e=>e&&B[ac](f(e[a$]||"").trim())&&(!e.state||"open"===e.state))&&o("The Quest log's Main quest is still the game start's placeholder: reword it as the crew's current goal, as they know it.")
const Qt=U["Calendar asks"],Ut=d(/\bday\s+(\d+)/i[bM](f((s[a7]||$)?.[bL]||s[a7]||$))?.[1])||(s[a7]||$)?.day,Jt=U[aX]
return Vt&&!Y?.[aQ]&&(!(Ut<=Jt?.calendarDay)||Jt.hat&&(Jt.fresh||(a[ai]?.[al]||"")+(_||Y?.[cg]?"~":"")!==Jt.spot)||U.News?.[ab]||Qt?.sure?.[ab]||Qt?.[cT]&&Qt.n<2)&&(s[cc]={free:!r[av](Ht),waits:r[av](e=>e[bw]||e.card||e[cT]===S),time:s[a7]||$}),r}(game,V,tt)
let lt=null
const ct=2300-(p()-H)
if(tt[am]&&(ct<800||ye))tt[am]=null,nt[0][bw]||nt[aI](Qe())
else if((tt.sea||tt[am])&&!tt[bp]){const e=()=>(game=>U(game,"jobs",aH))(game),t=i(await e())
let n=null
try{n=await scripts.sail({ms:o(300,ct),...tt.dock?{dock:tt.dock}:{}}),lt=tt[am]||n.days||n[cd]?n[bK]:null}catch(n){const a=n?.code
if(!tt[am]&&a)throw n
if(tt[am]){w(n,1),tt[cK]=!0
const a=f(n?.[cl]||n)[ar]("\n")[0][au](0,160)[ah](/\.?$/,bu)
if(m("Sail threw: "+a),cU!==t&&null==await e())tt[aT]=!0,lt="Sail ended the voyage. Its report failed. Tell where the crew is now."
else{await Ne(ap,tt[am])
const e=Ve(await Te(a0),s(t)[ay])+1
await Ne(a0,s(t)[ay]+bG+e),lt="The voyage stays open. Sail could not end it here. Go on with the scene."}}}if(n){const a=i(await e())
tt[aT]=cU!==t&&cU===a,tt[aT]&&(lt=n[bK]),!tt[am]||n[cL]||tt[aT]||a!==t||await Ne(ap,tt[am])}if(tt[aT]){const e=nt[ad](e=>e[cT]!==S)
nt[ab]=0,nt[aP](...e[ab]?e:[A(tt[cK]?"Go on with the scene.":"Tell Sail's result in the story.")])}n&&(tt[aT]||tt[am])&&n[cL]&&!nt[0][bw]&&nt[aI](A(n[cL],S))}let ft=null
if(tt[cc]){const e=p()-H
try{ft=await scripts.otherShips({calendar:i({...tt[cc],ms:2300-e,heavy:!!tt[b4]||e>900})})}catch(e){w(e,1),m("calendar "+e?.[cl])}ft?.[cT]&&(tt[cc].free?nt[aI](A(ft[a$],ft[cT])):tt.also=ft[a$])}const ut=await G(game,"Join notices"),dt=ut?.idle,ht=ce(V),pt=!nt[0][bw]&&!nt[av](e=>e[cT]===b)
if(!ft&&!tt[bp]&&!tt.busy&&p()-H<1300&&!ut?.done&&(!(dt&&ht>=dt.from&&ht<dt.day&&game.currentTurn<dt[cF])||pt&&V[ak][av](e=>dt.who[ac](e[aM]?.[aa]||ge(e[al])))))try{tt[c2]=(await scripts.sceneBonds({by:"joins",request:pt?"ask":cX})).text}catch(e){w(e,1),m("joins "+e?.[cl])}const mt=nt[0][bw]||nt[0][cT]&&!nt[1]?"--":nt[0][cT]?cX:""
if(!ft&&!tt[bp]&&!tt.busy&&p()-H<2e3&&(tt.st||!nt[0][bw]&&T(V,ck)))try{const e=await scripts.sceneBonds({by:cZ,request:mt+(tt.st||"")})
if(e[a_]&&p()-H<2200)try{await scripts.challengeShift({go:e[a_]}),tt.back=e[a_][a_](cr)+(e[a_][1]?" are":" is")+" back in the party. Staying here instead: run Challenge Shift with stay [{name, task, at}].",e.ask&&(e[a$]=null)}catch(e){w(e),m("rejoin "+e?.[cl])}e[a$]&&(mt?tt.also=e[a$]:nt[aI](A(e[a$],e[cT]))),tt[cZ]=e[cZ]}catch(e){w(e)}const gt=!!nt[0][bw],wt=tt.end?nt.indexOf(tt.end.step):-1
gt&&(nt[ab]=1)
const yt=j(nt[0][a$],158),kt=j(nt[1]?nt[1][a$]:gt?"Then wait for the player.":"Then play the scene.",158),bt=function(e){const t=L(e)
return t.full?t.night?"Full moon up now: a Mink who sees it can take Sulong.":"Full moon tonight from dusk: Minks can take Sulong.":t.days_to_full<=2?"Full moon "+t.next+" (Day "+t.next_full_day+").":null}(tt[a7]||V[a7])
await async function(game,e){if(!e||!Xe[e[bD]]||(e.service||{})[a3]||!(e[aU]||[])[av](e=>e&&ay===e.kind))return
const t=function(e,t,n){const a=((e,t)=>t&&e.ladders[a6](e=>e[bD]===t)||null)(e,t),i=[]
let s=-1
return a&&a[c$][bU]((e,t)=>{e[1]<=n&&(!e[4]||i[ac](e[0]))&&(s=t)}),s<0?null:((e,t)=>({rank:e[c$][t][0],rung:t,gives:e[c$][t][3],status:c3,merit:0,standing:ze(e,t,void 0)}))(a,s)}(await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/[bM](String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),e[bD],e.level||1)
t&&await e[bW]({service:t})}(game,tt.pc),await async function(game,e){const t=e&&e[aU]||[]
if(!e||!a(e[c4])||!t[av](e=>e&&ay===e.kind)||t[av](e=>e&&cB===e.kind))return
const n=(e.inventory||[])[au](),i=h(n.map(e=>e&&e.item&&(e.item[aa]||e.item))),s=[]
for(const t of e[c4][au](0,3)){if(!t||i.has(t))continue
let e=null
try{e=await game.files("Equipment").get(t)}catch(t){w(t),e=null}e&&(n[aP]({key:"start-"+e[bz],item:e,quantity:1}),i.add(t),s[aP](e[ao]))}const o={}
!r(e[b$])||e.hp>=e[b$]||(o.hp=e[b$]),!r(e[aS])||e[bO]>=e[aS]||(o[bO]=e[aS]),await e[bW]({...o,inventory:n,wealth:{...e.wealth||{},amount:2e4},advancement_history:t[aw]([{kind:cB,label:"Set out with "+(s[ab]?s[a_](cr)+" and ":"")+"20000 Beri",transaction_key:"start-gear-1"}])})}(game,tt.pc)
const St=await async function(game,e){const t=Ge[e?.[bD]]
if(!t)return""
const n=e.service||{},a=Xe[e[bD]]
if(a&&"deserter"===n[a3])return a[1]
if(a&&c3===n[a3]&&n.rank)return j(_+"is "+n.rank+b5+a[0]+cv+(n.gives||""),160)
const i=e.primaryFaction
if(!i||!i[aa]||i[cq]===t[0]||"civilian"===e[bD])return t[1]?_+"is "+t[1]+cv+t[2]:""
let s=null
try{s=await game.files("Faction").get(i)}catch(e){if(e?.code)throw e}const r=s?s[ao]:f(i[cq]||"")[ar](cX)[a_](cp),l=t[3]||t[2],c=n=>_+("pirate"===e[bD]?"sails with the "+n:"is "+t[1][ah](", in secret","")+b5+n)+cv
return c(j(r,o(8,158-c("")[ab]-l[ab])))+l}(game,tt.pc),vt=tt.pc&&!tt[bp]&&!tt.busy&&!ft,_t=vt?await async function(game,t,n,a,i){const s=N(t)
if(!s||!n||te(t))return[]
const r=f(t[ak][a6](e=>e?.[aq])?.area||""),o=ge(s[ar](cW)[0])+"/"+ge(r),c=await G(game,aB)
let d=c&&c.at===o?c.picks||[]:null
const p=e=>ge(f(e)[ar](/ \[|:/)[0])
d&&!d[av](e=>i.has(p(e)))||(d=d?d[ad](e=>!i.has(p(e))):await async function(game,t,n,a,i,s,r){s||=await Ie(game)
const o=s[a6](a)
if(!o)return[]
const c=i?s[a6](i):null,d=s[aM][o.island]||o,p=o.sea||d.sea
if(!p)return[]
const m=h([o[bb],d[bb]].map(ge)),w=h([o[aM]])
for(let e=!0;e;){e=!1
for(const t of s.all)t.parent&&w.has(t.parent)&&!w.has(t[aM])&&(w.add(t[aM]),e=!0)}const y=(e,t)=>!!t&&t[al][ab]>=5&&P(e)[ac](P(t[al])),k=i&&!c?P(i[ah](/^the\s+/i,"")):"",b=(e,t)=>c&&c!==o&&(e===c[aM]||y(t,c))||k[ab]>=5&&P(t)[ac](k)?7:e===o[aM]||y(t,o)?4+(e===o[aM]&&y(t,o)?1:0):e&&w.has(e)?3:1,S=[],v=await _e(game,p),_=v||{},x=await le(game)
if(v){const e=ce(t)
!function(e,t,n,a){he(e,t,n)
const i={},s={},r={},o=Object.keys
for(const[e,n]of Object[bg](t))for(const t of n)i[t[0]]=e,s[t[0]]=t
for(const l of new Set([...o(e[aR]),...o(e[bo]||{})])){const o=de(e,l,n,a)
if(1===o[ab]&&null===o[0])continue
const c=o.map(t=>null===t?i[l]||(e[ak][l]||[])[9]||null:t)[ad](Boolean)
r[l]=c,i[l]&&!c[ac](i[l])&&(t[i[l]]=t[i[l]][ad](e=>e[0]!==l))
let f=s[l]||e[ak][l]?.[au](0,8)
const u=fe(e,l,n)
f&&u&&(f[6]||e[aR][l]?.[av](e=>/^with /[aF](e[2])))&&(f=[...f[au](0,3),"",u[aj](a1)?"Travelling "+u:"See their sheet.",[],"",f[7]],i[l]&&(t[i[l]]=t[i[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][av](e=>e[0]===l)&&(t[e]=t[e][aw]([f]))}}(x,_,e,e)}for(const[t,n]of e(_))if(m.has(ge(t)))for(const e of n)e[6]||ke.has(e[2])||S[aP]({name:e[0],file:e[7]||null,type:bn,role:[e[3],e[2]][ad](u)[a_](cp),line:f(e[4]||"")[ah](/^[^.]*?—[^.]*?\b(East Blue|Paradise|New World|Red Line|Grand Line|North Blue|South Blue|West Blue)\.\s+/,""),area:b(null,e[4])})
let I="",$=null
for(const e of(await xe(game,"Minor People - "+p))[ar]("\n")){const t=/^## (.+)/[bM](e)
if(t){I=ge(t[1]),$=null
continue}const n=/^### .*\[([^\]]+)\]\s*$/[bM](e)
if(n){$=n[1]
continue}const a=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bM](e)
a&&m.has(I)&&!x[bA].has(I)&&S[aP]({name:a[1].trim(),file:a[2],type:cM,role:a[3].trim()[ah](/\.$/,""),line:"",area:b($,a[3])})}const C=D(t),N=h((n[aE]||[])[ad](u).map(e=>e[bj]&&bk==typeof e[bj]?e[bj][cq]||ge(e[al]):ge(e[bj]||e[al]))),M=T(t,bH),E=R(M,"Cast")[ar](/,\s*/).map(ge)[ad](u),W=h(we([R(M,cb),R(M,bm)][a_](cp))[ad](e=>!ve.has(e))),F=ge(n[ao]),L=S[ba](e=>{const t=ge(e[al])
return r.has(t)||C.has(t)||t===F||be[aF](e.role)?[]:[{...e,met:N.has(t)||e[aM]&&N.has(e[aM])||E[ac](t),score:10*e.area+l(2,we(e.role+cp+e.line)[ad](e=>W.has(e))[ab])}]}),A=L[ad](e=>!e.met),O=(A[ab]?A:L).sort((e,t)=>t.score-e.score||e[al].localeCompare(t[al])),q=e=>ge(e[al])[ar](cX)[0]
let H=[]
for(let e=0;e<4;e++){const e=O[ad](e=>!e[bY])
H=[e[0],e[au](1)[a6](t=>q(t)!==q(e[0]))||e[1]][ad](u)
for(const e of h(H.map(e=>e.type))){const t=H[ad](t=>t.type===e&&t[aM]&&!t.id)
if(!t[ab])continue
let n=[]
try{n=await game.files(e).getMany(t.map(e=>e[aM]))}catch(e){if(e?.code)throw e}t[bU]((t,a)=>{const i=n[a]
if(!i||/^(dea|cap|neu|def)/[aF](i[aK])||g(i.hp)&&i.hp<=0)return void(t[bY]=!0)
if(t.id=oe(i),cM!==e)return
const s=f(i.description||"")[ar](/(?<=\.)\s+/)[au](1),r=h(we(t.role)),o=s[a6](e=>/^hook:/i[aF](e)),l=s[ad](e=>!Se[aF](e)&&2*we(e)[ad](e=>r.has(e))[ab]<we(e)[ab]),c=o?o[ah](/^hook:\s*/i,""):l.pop()||""
t.line=c.charAt(0).toUpperCase()+c[au](1)})}if(!H[av](e=>e[bY]))break}return H[ad](e=>!e[bY]).map(e=>j(e[al]+(e.id?" ["+e.id+"]":"")+": "+j(e.role,70)+(e.line?cv+e.line:""),158))}(game,t,n,s,r,a,i),await z(game,aB,{...c||{},at:o,picks:d}))
const m=D(t)
return d[ad](e=>!m.has(p(e)))}(game,V,tt.pc,tt.atlas,tt[bo]):[],xt=vt?await async function(game,e,t){const n=pe(e),a=Pe(e)[ad](e=>!e.out),i=a[ad](e=>n[ac](P(e[al])))[aw](a[ad](e=>!n[ac](P(e[al]))))[au](0,5)
if(!i[ab])return[]
const s=ge(N(e)?.[ar](cW)[0])+bG+ge(t[ao])+bG+i.map(e=>ge(e[al]))[a_](","),r=await G(game,cm)
if(r&&r.key===s)return r.lines||[]
const l=[]
for(const e of[aJ,cD]){const t=i.map((t,n)=>t[aM][af]===e?n:-1)[ad](e=>e>=0)
let n=[]
try{n=t[ab]?await game.files(cD===e?cM:bn).getMany(t.map(e=>i[e][aM])):[]}catch(e){n=[]}t[bU]((e,t)=>{l[e]=n[t]})}const f=o(300,c(1500/i[ab])),h={place:N(e),day:d(/\bday\s+(\d+)/i[bM](e[a7])?.[1]||0)},p=i.map((e,n)=>{const a=l[n]
if(!a)return null
let i=Me(a,t,f,h)
return l[bU]((e,t)=>{const s=e&&t!==n?(a[aE]||[])[a6](t=>Ce(t,e)):null,r=s&&(s[cY]||(s[bs]||[])[ab]||(s.has_seen||[])[ab]||(s.told||[])[ab])?Me(a,e,f)[ah](a[ao]+bN,"About "):""
r&&i[ab]+r[ab]+1<=f&&(i+=cp+r)}),i})[ad](u)
return await z(game,cm,{key:s,lines:p}),p}(game,V,tt.pc):[],It=vt?await async function(game,e){const t=await G(game,"Place remembers")
return t&&e[ai]&&t.key===f(e[ai][al])?(t.lines||[]).map(e=>j(e,120)):[]}(game,V):[],$t=!ft&&tt.cast?.[ab]&&p()-H<2e3?await async function(game,e,t,n){if(!n[ab])return[]
const a=async(e,t)=>{try{return await game.files(e).getMany(t)}catch(e){return[]}},i=[...await a(bn,n)],s=n.map((e,t)=>t)[ad](e=>!i[e])
if(s[ab]){const e=await a(cM,s.map(e=>n[e]))
s[bU]((t,n)=>{i[t]=e[n]})}return i[ba]((a,i)=>!a||bo===a[aK]||P(a[ao])!==P(n[i])||g(a.hp)&&a.hp<=0||/^(dead|deceased)$/i[aF](a.vital_status||a[a3]||"")?[]:[{name:a[ao],id:oe(a),speech_manner:j(a.current_form?.speech_manner||a.speech_manner,200),motive:j(a.dream||a.personality,170),situation:j(a.situation,160),knows:Me(a,t,160,{place:e[ai][al],day:ce(e)})}])}(game,V,tt.pc,tt.cast):[],Tt=tt[bX],Ct=tt.end&&(gt?nt[0]===tt.end.step:tt[bX]||wt<2)?tt.end:null,Nt=T(V,cQ),Mt=[yt,kt,_t[0]||"",_t[1]||"",bt||"",St]
Nt&&!Mt[av]((e,t)=>e!==R(Nt,J[t]))||await Y(...Mt)
const Pt=ye||ft?"meet":(tt[a7]||tt.sea||tt[am])&&!tt[bp]?"sea":p()-H>=2e3?a7:null
if(Pt)tt.pc&&m("linkSync skipped: "+Pt)
else try{await async function(game,e,t){if(!e)return!1
const n=e=>new Set(e),a=Array.isArray,i=Date.now,s=console.log,r=e=>{if(an===e?.code)throw e},o=function(e){const t=[],n=e=>{for(const n of[][aw](e||[]))n&&t[aP](bk==typeof n?n[aa]||n[cq]||"":String(n))}
n(e.race),n(e.subrace),n(e.sources),n((e.source_mastery||[]).map(e=>e?.source)),n(e.own_kit)
for(const[t,a]of[[b_,a8],["flaws","flaw"],[cw,a4]])n((e[t]||[]).map(e=>e?.[a]))
n(it(e))
let a=5381
const i=t.sort()[a_](",")+(null!=e.profile?.birth_year?"|age":"")
for(let e=0;e<i[ab];e++)a=(33*a^i.charCodeAt(e))>>>0
return a.toString(36)+bu+t[ab]}(e),l=e.links||{},c=a(l.files)?l.files[ad](e=>e?.[aa]):[],f=n(c.map(e=>e[aa]))
if(l.key===o&&a(l.files)&&at(e,[],[]).every(e=>f.has(e[aa])))return!1
const u=a2==typeof l.key&&l.key[aj](o+"~")?/^(\d+)\.(\d+)(!?)(r?)$/[bM](l.key[au](o[ab]+1)):null,d=[],h=n(),p=e=>String(e[aa]||e[cq]||e)
for(const t of it(e)){const e=p(t)
h.has(e)||(h.add(e),d[aP](t))}d.sort((e,t)=>p(e)<p(t)?-1:p(e)>p(t)?1:0)
const m=u?Math.min(+u[1],d[ab]):0,g=u?c[au](0,+u[2]):[],w=[],y=[],k=n(),b=t?t+250:0
let S=0,v=0,_=!1,x=m,I=0
const $=async(e,n,a)=>{if(a?b&&i()+I>b:S>=24||t&&i()+I>t)return _=!0,null
for(let t=0;t<2;t++){S++
const t=i()
try{return await game.files(e).get(n)||null}catch(e){r(e)}finally{I=Math.max(I,i()-t)}}return v++,null}
for(let e=m;e<d[ab];e++){const t=e===m,n=await $("ego"===d[e][af]?"Ego":"Equipment",d[e],t)
if(_)break
const a=[]
for(const e of st(n?[n]:[])){if(k.has(e[aa]))continue
const n=await $("Technique",e,t)
if(_)break
k.add(e[aa]),n&&a[aP](n)}if(_)break
n&&w[aP](n),y[aP](...a),x=e+1}const T=at(e,w,y),C=n(T.map(e=>e[aa])),N=T[aw](g[ad](e=>!C.has(e[aa])&&C.add(e[aa]))),M=c[ad](e=>!C.has(e[aa])),P=v>0||!!u?.[3],j=!!u?.[4],E=x>=d[ab],D=E&&!P?N:N[aw](M),R=E?P&&!j?o+"~0.0r":o:o+"~"+x+bu+N[ab]+(P?"!":"")+(j?"r":"")
if(!v&&E||s("linkSync: rows "+x+b5+d[ab]+", lookups "+S+", errors "+v+(E?P&&!j?", tried again next reply":"":", goes on next reply")),l.key===R&&rt(D)===rt(c))return!1
try{await e[bW]({links:{files:D,key:R}})}catch(e){return r(e),s("linkSync: save failed: "+e?.[cl]),!1}return!0}(game,tt.pc,H+2300)}catch(e){w(e),m("linkSync failed: "+e?.[cl])}return{...tt.pc&&{player_voice:W(tt.pc)+"Write the NPC side; answer "+tt.pc[ao]+"'s question first."},...vt&&{story_voice:"Casual talk: max 2 NPCs speak (1 short line each, true to personality/speech_manner); others act in narration. End on narration."},tell_them:"Do first: "+nt[0][a$]+(nt[1]?" Then: "+nt[1][a$]:"")+(tt.back?cp+tt.back:"")+(tt.also?" Also: "+tt.also:"")+(lt?(tt[cK]?cp:tt[aT]?" Voyage ended: ":tt[am]?" Voyage open: ":" At sea (tell in story): ")+lt:"")+(se?" Given a home (done): "+se[a_](bZ)+bu:""),sea:lt,moon:bt,around:_t[ab]?_t[a_](" | ")+" | They are here now: bring the story to them first, as they are.":null,...ft?.out&&{calendar:ft.out},...tt[c2]&&{recruitment:tt[c2]},...tt.mom&&{story_momentum:tt.mom},...tt[cZ]&&{away_crew:tt[cZ]},...tt[b4]&&{scene_recovery:tt[b4]},...St&&{side:St},...xt[ab]&&{knows:xt},...It[ab]&&{people_here_remember:It},...Ct&&{scene_call:Ct.how},...Tt&&{episode_check:{arc:Tt.arc,episode:Tt.episode,scene_turn:Tt[cF],scene:Tt.source+b6+(Tt[ai]||"sea"),...Tt.next_draft&&{next_draft:Tt.next_draft},guidance:Tt.guidance}},...$t[ab]&&{episode_cast:{guidance:"Private acting notes: bring one in only if the scene calls for it; use their voice and share only what they know.",people:$t}},next_call:nt[0][cT]?aO+nt[0][cT]+bu:null}}})

