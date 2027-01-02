// $craft {"referenceId":"01a21717-ac61-7731-9e4d-6935406ba555","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="length",ac="filter",ad="includes",af="$referenceId",ag="fileTypeSlug",ah="replace",ai="place",aj="people",ak="startsWith",al="name",am="landing",an="advancement_history",ao="LIMIT_EXCEEDED",ap="isPlayer",aq="$name",ar="slice",au="split",av="Landing tried",aw="concat",ax="some",ay="Voyage underway",az=" and say in one line that the card is ready.",aA="start",aB="unknown",aC="number",aD="flatMap",aE="test",aF="Scene cast",aG="Start a Fight",aH=". Run Do First for the exact update().",aI="relationships",aJ="unshift",aK="Where now",aL="Valor combat",aM="file",aN="Sail voyage",aO="character",aP="operationAvailability",aQ="Known place",aR="trackers",aS="push",aT="location",aU="Run ",aV="departure",aW="join",aX="trails",aY="settled",aZ="Current season",a$="entries",a_="Scene end",a0="Quest log",a1="text",a2="Landing fails",a3="with ",a4="find",a5="fields",a6="string",a7="technique",a8="Episode pace",a9="time",ba="status",bb="skill",bc="toLowerCase",bd="stringify",bf="region",bg="Play an open choice: ",bh="enemy",bi="the episode's choice",bj="start-gear",bk="departureVisit",bl="travel",bm="dead",bn="written",bo="person",bp="object",bq="No season planned.",br="Next beat",bs="waits",bu="Episode settlement",bv="Character",bw="label",bx="fight",bz="xp_next_level",bA="ship-compartment",bB="learned",bC="Next canon event",bD="starting_gear",bE="$slug",bF="places",bG=".",bH="Challenge Meter",bI="|",bJ="Fight",bK="episodes",bL="side",bM="Episode",bN="Corrida",bO="Episode review",bP="tell_them",bQ="exec",bR=" knows about ",bS="Sail boarding",bT="Season finale",bU="own-kit-built",bV="destination",bW="Episode watch",bX="forEach",bY="SERVER_ERROR",bZ="update",b$="review",b_="gone",b0=", ",b1="; ",b2="stamina",b3="skills",b4="fast-healing",b5="hidden",b6="unseen",b7="Fight return",b8="restored",b9=" of ",ca=" at ",cb=" with ",cc="World update",cd="played",cf="Landfall due",cg="This episode",ch="calendar",ci="charCodeAt",cj="crew",ck="medic",cl="started",cm="season true",cn=" Kit points",co="Leaves port",cp="Split Party",cq="message",cr="Scene knows",cs="marks",cu="Recovery",cv="Party",cw=" ",cx="slug",cy="effective_skills",cz="Fight spot",cA="techniques",cB="Main quest",cC="'s choice.",cD=" has ",cE="if_ignored",cF=" and ",cG="reverse",cH="npc",cI="Sail plan",cJ="turn",cK="creation_status",cL="Kit start",cM="|given-up",cN="Kit offer",cO="landThrew",cP="run_again",cQ="NPC",cR="CONFLICT",cS="sort",cT="heard of",cU="ally",cV=". ",cW="Do first",cX="Question",cY="Deckhand",cZ="call",c$="null",c_="records",c0="#",c1="-",c2="knows_as",c3="away",c4="rungs",c5="offered",c6="creation_mode",c7="landfall",c8="transaction_key",c9="joinHint",da="serving"
const e=Object.entries,t=Object.values,n=Object.keys,a=Array.isArray,i=JSON.stringify,r=JSON.parse,s=Number.isFinite,o=Math.max,l=Math.min,c=Math.floor,f=String,d=Boolean,u=Number,h=e=>new Set(e),p=Date.now,m=e=>console.log(e),g=e=>aC==typeof e,w=(e,t)=>{if((t?[ao,cR,bY]:[ao])[ad](e?.code))throw e},y="Plan Season with no input",k="Plan Season with new_arc true",b="Next Canon Event with no input",S="Sail with progress true",v="World Update with ",_="The player's character ",x="Wait for the player",I="Run Fight.",$="Run Fight with no input to finish initiative.",T=(e,t)=>(e[aR]||[])[a4](e=>e[al]===t),M=e=>e[aj]||[],C=e=>e[ai]?.[al],P=e=>e.currentTurn,N=e=>f(e||"").trim()[bc](),j=(e,t)=>Me(e||"",t),E=(e,t)=>e?.[a5]?.[a4](e=>e[bw]===t),R=e=>h(e[aj].map(e=>ye(e[al]))),D=(e,t)=>f(E(e,t)?.[a1]||""),W=e=>e?.[aq]?e[aq]+" is the player. Omit every **"+e[aq]+"** line. Only NPCs may speak. ":"",F=[[0,"Full moon"],[1,"Waning gibbous"],[7,"Last quarter"],[9,"Waning crescent"],[15,"New moon"],[16,"Waxing crescent"],[22,"First quarter"],[24,"Waxing gibbous"]]
function A(e){const t=String(e||""),n=/\bday\s+(\d+)/i[bQ](t),a=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[bQ](t)
let i=a?Number(a[1])%12+(/pm/i[aE](a[3]||"")?12:0):12
a&&!a[3]&&(i=Number(a[1]))
const r=n?Number(n[1]):1,s=i<6?Math.max(1,r-1):r,o=s%30,l=F[ac](e=>e[0]<=o).pop()[1],c=0===o,f=(30-o)%30
return{day:r,phase:l,full:c,night:i>=18||i<6,days_to_full:f,next_full_day:s+f,next:c?"tonight":1===f?"tomorrow night":"in "+f+" days"}}const L=(e,t)=>({text:e,call:t||null}),O=(e,t)=>({text:e,call:t||null,waits:1}),q=": say so in one line of table talk. Upgrade Kit opens their Kit card when they ask.",B=" help one of their own. Pirates and criminals treat them as the enemy.",H=["Decide what to do about the trouble in front of you.","Choose a first lead at your starting place."],K=e=>'Meet with place "'+f(e)[ah](/"/g,"'")+'"',V="Script Memory",Q=async(game,e)=>await game.files(V).get(V)||(e?await game.files(V).create({name:V,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),U=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[bd](a))}
async function G(game,e,t,n){const a=await Q(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[bZ]({[e]:i})}const J=(game,e)=>U(game,cs,e),X=(game,e,t)=>G(game,cs,e,t),z=(game,e,t)=>G(game,"jobs",e,t),Y=e=>c_===e.kind&&"Vessel"===e[bw],Z=e=>e[aR][a4](e=>"On Ship"===e[al]),ee=e=>e?.[a5]?.[a4](Y)?.[a$]||[],te=e=>["ship",bA][ad](e[ai]?.[aM]?.[ag])
function ne([e,t]){return!(!t||"Battleground left"===e)&&(aN===e?t.manual:cu===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}const ae=e=>{const t=e&&e.details||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bQ](n??"")
return aC==typeof n?n:a?+a[1]:null},ie=e=>e[ai]?.[aM]?.[aa]||e[ai]?.[al]||JSON[bd](e[bl]||null),re=e=>N(e[al])[ah](/ \d+$/,""),se=(e,t)=>N(e[al])===N(t[al])||e.count>1&&re(e)===re(t),oe=e=>e&&e[bE]&&e[af]?e[bE]+c0+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t[ci](e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const i=[],r=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)i[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let s=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=s,n=o,f=l,d=c
for(let s=0;s<64;s++){const o=s>>4,l=0===o?s:1===o?(5*s+1)%16:2===o?(3*s+5)%16:7*s%16,c=d,u=r[4*o+s%4],h=t+(0===o?n&f|~n&d:1===o?n&d|f&~d:2===o?n^f^d:f^(n|~d))+i[s]+a[e+l]|0
d=f,f=n,n=n+(h<<u|h>>>32-u)|0,t=c}s=s+t|0,o=o+n|0,l=l+f|0,c=c+d|0}return[s,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aW](""))[aW]("")}(e[af])[ar](0,8):null
async function le(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bQ](String(n.content||"")),i=a&&JSON.parse(a[1])
if(!i?.[aX]||!i[aj])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const r=await J(game,aK)||{},s=e(r.wait||[])
for(const e of s)for(const t of i.needed_by?.[e]||[])s.add(t)
const o=e(),l=e()
for(const e of Object.values(r.conflicts||{})){for(const n of e[aj]||[]){const a=e.names?.[n]||t(i[aj])[a4](e=>i[aj][e][7]===n)
a&&(o.add(a),i[aX][a]||=[])}for(const t of e[bF]||[])l.add(t)}return{unplaced:o,places:l,wait:s,review:t(r[b$]||{}),local:r.local||[],uncertain:r.uncertain||[],passengers:r.passengers||{},instead:e(t(r.instead||{})),trails:i[aX],people:i[aj],at:r.at||{},off:e(r.off||[]),dead:r[bm]||{}}}const ce=e=>{const t=e&&e[a9]
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[bQ](String(t&&(t[bw]||t)||""))||[0,1])[1])}
function fe(e,t,n){if(e.unplaced?.has(t))return aB
const a=e[aj][t]?.[7],i=e[aX][t]||[],r=e.at[a]
if(e.passengers?.[a]?.[1]>(r?.[1]??-1))return aB
let s=r?.[0]||null
if(s?.[ak](a3)){const t=i[a4](e=>e[0]===r[1]&&e[2]===s);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(s=null)}for(const[t,a,o,l]of i)t>(r?.[1]??-1)&&a<=n&&(e.instead?.has(l)?s=aB:e.off.has(l)||e.wait?.has(l)?s?.[ak](a3)&&(s=aB):o[ak](a3)||(s=o))
return s}function de(e,t,n,a){if(!a&&e[bm]?.[t])return b_
const i=fe(e,t,n)
if(i?.[ak](a3)){const t=i[ar](5)
return!a&&!e[bm]?.[t]&&de(e,t,n,1)||aB}return cj===i?(a||0)<2&&de(e,"Luffy",n,(a||0)+1)||null:i}function ue(e,t,n,a){const i=[de(e,t,n)]
if(a<=n)return i
const r=e[aX][t]||[],s=cj===e.at[e[aj][t]?.[7]]?.[0]||r[ax](e=>cj===e[2]),o=fe(e,t,n),l=o?.[ak](a3)?o[ar](5):null,c=s||l?r[aw](s&&e[aX].Luffy||[],e[aX][l]||[])[cS]((e,t)=>e[1]-t[1]):r
for(const[,r]of c)if(r>n&&r<=a){const n=de(e,t,r)
i[ad](n)||i[aS](n)}return i}function he(e,t,n){if(e[bF]?.size)for(const[a,i]of Object[a$](t))if(e[bF].has(ye(a)))for(const[t]of i)de(e,t,n)||(e.unplaced.add(t),e[aX][t]||=[])}const pe=e=>e?.[aa]||e?.[af],me=e=>[pe(e[ai]?.[aM]),pe(e.map?.[aM])][ac](Boolean),ge=e=>(T(e,cv)?.[a5]||[])[aD](e=>e[a$]||[]).map(e=>N(e.ref?.[al]))
function we(e,t,n){const a=e[bK][a4](e=>e[aC]>t&&e[bn])
return{...a&&{next_draft:[a[ai],a.what_happens,a.choice,a.cliffhanger][ac](Boolean)[aW](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(bx===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.outcome?" Keep this witnessed outcome: "+n.outcome:"")+" Follow next_call."}}const ye=e=>N(e).normalize("NFD")[ah](/[̀-ͯ]/g,"")[ah](/['’"]/g,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c1)[ah](/^-+|-+$/g,""),ke=e=>ye(e)[au](c1)[ac](e=>e[ab]>3).map(e=>e[ab]>4&&e.endsWith("s")?e[ar](0,-1):e),be={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},Se=h(["legend","saga-boss","boss","crew"]),ve=/\b(infants?|baby|toddler|pets?|dogs?|puppy|cats?|parrots?|animals?|wolf|beasts?|bird|deceased|dead|corpse|ghost)\b/i,_e=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face|nose)\b/i,xe=h("that this with from they them their what have will been into when where which there would about other".split(" "))
async function Ie(game,e){const t=/```json\s*([\s\S]*?)```/[bQ](await $e(game,"Script Data - People of "+e))
return t&&(r(t[1]).regions||{})}async function $e(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return f(t&&t.content||"")}async function Te(game){const e={},n={}
for(const t of["Index - Places 1","Index - Places 2"])for(const a of(await $e(game,t))[au]("\n")){if(!a[ak]("- place | "))continue
const t=a[ar](2)[au](" | "),i=/^(.*) \[([^\]]*)\]$/[bQ](t[1]||"")
if(!i)continue
const r=(t[6]||"")[au](";"),s=(t[3]||"")[au](cw),[o,l]=(t[2]||"")[au](";"),c={name:i[1],file:i[2],island:o||i[2],parent:l||null,region:r[0]||i[1],sea:be[s[0]]||null}
n[c[aM]]=c
for(const t of[c[aM],ye(c[al]),...r[ar](1).map(ye)])t&&!e[t]&&(e[t]=c)}return{file:n,find:t=>{const n=f(t||"")[au](c0)[0],a=ye(n[ah](/^the\s+/i,""))
return a&&(e[a]||e[ye(n)])||null},all:t(n)}}const Me=(e,t)=>{const n=String(e??"")[ah](/\s+/g,cw).trim()
return n[ab]>t?n[ar](0,t-1).trimEnd()+"…":n},Ce=e=>String(e??"")[bc]()[ah](/ \(heard of\)$/,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c1)[ah](/^-|-$/g,"")
function Pe(e,t){return!(!e||!t)&&(e[bo]?function(e,t){if(!e||!t)return!1
const n=t[af]||t[aa],a=t[bE]||t[cx],i=t.$fileTypeSlug||t[ag]
if(a6==typeof e){const i=e[au](c0)[0]
return i===a||i===n||i===t.$id}const r=e[aa]||e[af]
return n&&r?n===r:e===t||!!a&&(e[cx]||e[bE])===a&&(!e[ag]||!i||e[ag]===i)}(e[bo],t):!!e[al]&&Ce(e[al])===Ce(a6==typeof t?t:t[aq]||t[al]))}const Ne=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i
function je(e,t,n,a={}){const{none:i,head:r,past:s,recent:o,old:l,fixed:c,moments:f}=function(e,t){const n=(e[aI]||[])[a4](e=>Pe(e,t)),a=e[aq]+bR+t[aq]+": "
if(!n)return{none:a+"nothing: they have not met."}
if(cT===n[ba]&&!(n.told||[])[ab]&&!(n[bB]||[])[ab]&&!(n.older||[])[ab])return{none:a+"the name, from hearsay only."}
const i=n.history||[],r=!(!n.bond&&!n.current)&&(!i[ab]||i[ax](e=>!/^\s*day\s*\d/i[aE](String(e)))),s=n.bond&&"New acquaintance"!==n.bond?n.bond:"",o=n.has_seen||[],l=n[bB]||[],c=n.older||[],f=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),d=(u=i,(u||[])[aD](e=>String(e)[au](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aE](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),Ne[aE](e)&&!/^Day \d+: fought /[aE](e)?3:0)}}))[ac](e=>e.dated&&!/^Day \d+: met\b/i[aE](e[a1]))
var u
return{head:a,past:r,recent:l,old:c,fixed:e=>(s||r?[(s||"a bond")+(r?", from before the story: knows them well":"")]:[])[aw](n[c2]?["knows them as "+String(n[c2])[ah]("; real name: ",", real name ")]:[])[aw](o[ab]?["has seen: "+o[ac](t=>e||!/^move: /[aE](t)).map(f)[aw](e?[]:o[ac](e=>/^move: /[aE](e))[ab]?[o[ac](e=>/^move: /[aE](e))[ab]+" moves"]:[])[aW](b0)]:[])[aw]((n.told||[]).map(e=>"told "+e)),moments:d}}(e,t)
if(i)return i
const d=e=>Ce((/^Day \d+, ([^:]*): /[bQ](e)||[0,""])[1]),u=n||300,h=Ce(Me(String(a[ai]||"")[au](c0)[0][ah](/:/g,""),30))
let p=c(!0);(r+p[aW](b1))[ab]>u&&(p=c(!1))
const m=Math.max(0,...o[aw](l).map(e=>Number((/^Day (\d+)/[bQ](e)||[0,0])[1]))),g=[]
for(const e of l[ar]()[cG]())g[ab]<2&&h&&d(e)===h&&g[aS](["Here before: ",e])
if(a.day&&m&&a.day-m>=5)for(const e of l[ar]()[cG]())g[ab]<2&&!g[ax](t=>t[1]===e)&&g[aS](["Last time: ",e])
const w=e=>e.moved.reduce((e,[,t,n])=>e+("fear"===t?-n:+n),0),y=f[ac](e=>e.weight)[cG]()[cS]((e,t)=>t.weight-e.weight),k=y.shift(),b=k&&(y[a4](e=>w(e)*w(k)<0)||y[0]),S=f[ac](e=>e===k||e===b),v=()=>o[ac](e=>!_()[ad](e[ah](/^(Day \d+), ([^:]+): (.*?)\.?$/,"$1: $3 ($2)."))),_=()=>"mattered most: "+S.map(e=>e[a1])[aW](b1)
b&&(r+p[aW](b1)+_()+(v().at(-1)||""))[ab]+4>u&&S.splice(S.indexOf(b),1),k&&p[aS](_())
let x=(r+p[aW](b1))[ab],I=[],$=[]
const T=e=>x+e[ab]+2<=u,M=v()[cG]()
M[ab]&&(I[aS](M[0]),x+=M[0][ab]+2)
for(const[e,t]of g){const n=e+t
T(n)&&($[aS](n),x+=n[ab]+2)}for(const e of M[ar](1)){if(!T(e))break
I[aJ](e),x+=e[ab]+2}const C=!(I[ab]!==M[ab]||l[ab]||k&&S[ab]!==f[ab])
return r+(p[aw](I,$)[aW](b1)||"the name and face only")+bG+(s?"":C?" Nothing else.":" Older memories exist.")}const Ee=e=>M(e)[ac](e=>e&&!e[ap]&&!e.of&&e[aM]&&[aO,cH][ad](e[aM][ag]))
function Re(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function De(e,t){return e?e.next?{...e,next:De(e.next,t)}:e[ai]&&t[ai]&&e[ai][al]!==t[ai][al]?{...e,next:t}:{...Re(e,t),t:e.t,ok:e.ok||t.ok}:t}const We=/parched|thirst|dehydrated|no water/i,Fe=e=>{const t=Number(String(e??"")[au]("/")[0].trim())
return Number.isFinite(t)?t:0}
function Ae(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,f=3===t&&r.cook&&!i&&!a,d=Fe(e.hp),u=Fe(e.max_hp),h=Fe(e[b2]),p=Fe(e.max_stamina),m=Fe(e.health_increment),g=Fe(e.stamina_increment)
let w=d,y=h,k=""
const b=e=>{k=k?k+b1+e:e}
if(i)k="thirst: rest restores nothing"
else if(4===t)w=a?d:u,y=a?s(p,h+l((p-h)/2)):p,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*m,c=a?l(e*g/2):e*g
w=s(u,d+i+(r[ck]&&!a&&e?m:0)),r[ck]&&!a&&e&&(k="treated by "+r[ck]+" (Field Medic): +1 Health Increment"),y=s(p,h+c),a&&(k="hungry: no Health, half Stamina"),n>0&&b("already recovered this scene")}if(f&&(y=p,b("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cy]||e[b3]||[])[ax](e=>e&&e[bb]&&(b4===e[bb][cx]||b4===e[bb][bE]||/^fast healing$/i[aE](String(e[bb][al]||e[bb][aq]||""))))&&w<u){const e=l(1.5*m)
w=s(u,w+e),b("Fast Healing +"+e+" Health")}if(w>d&&(e.flaw_files||[])[ax](e=>e&&"slow-healing"===e.key)){const e=c((w-d)/2)
b("Slow Healing: half the Health back (+"+e+", not +"+(w-d)+")"),w=d+e}return{hp0:d,st0:h,maxSt:p,newHp:w,newSt:y,note:k,fed:f}}const Le=e=>ye(f(e||"")[au](c0)[0])[ah](/-battle-map$/,""),Oe=e=>e&&bm!==e.vital_status&&bm!==e[aP]
async function qe(game,e,t,a,r,s){const c=u(P(game)||0),d=Ee(e).map(e=>e[al]),h=Le(a),p=await J(game,aF)||{},m=await Q(game,!0),g={...m[cs]}
let w=g[a_]
const y=(p.all||p.who||[])[ac]((e,t,n)=>e&&n.indexOf(e)===t),k=null!=p[ai]&&p[ai]!==h,b=y[ab]&&(k||!d[ab])&&c-(p.since||0)>=4,S=w
for(;w&&(!w.who?.[ab]&&!w.facts?.[ab]||!w.ok&&(w.t||0)-(p.since||0)<4);)w=w.next||null
w&&!w.ok&&(w={...w,ok:!0}),b&&(w=De(w,{...p.record,who:y,t:c,ok:!0})),w?g[a_]=w:delete g[a_]
const v=null==p[ai]||k||!y[ab]&&d[ab]>0||b,_=v?{...p,place:h,who:d,all:d,since:c}:{...p,who:d,all:y[aw](d[ac](e=>!y[ad](e)))},x=p[bk],I=e[bl]||r?.jobs?.[aN]?.[cl]
I&&x&&!x[c3]&&(_[bk]={...x,away:!0}),I||!e[ai]||aT!==e[ai][aM]?.[ag]||x&&!x[c3]&&x[ai]===a||(_[bk]={place:a,turn:c})
const $=function(e){const t=(e[aj]||[])[ac](e=>!e[b5]||b6!==e[b5].how)
return{place:e[ai]&&{name:e[ai][al],file:e[ai][aM]||null},time:e[a9],present:t.map(e=>e[al]),who:t[ac](e=>!e[ap]&&e[aM]&&[aO,cH][ad](e[aM][ag])).map(e=>e[al]),facts:[]}}(e),M=p.record,C=M?.[ai],E=$[ai]?.[aM],R=Le(C?.[al])===h,D=C?.[aM]
if(E?.[aa]&&E[aa]===D?.[aa]?$[ai][aM]=D:R&&D&&!E&&($[ai]=C),_.record=(!v||null==p[ai]&&R)&&M?Re(M,$):$,_.recovery=await async function(game,e,t,a,i,r,s,c,d,u,h){const p=a.recovery,m=c?.jobs||{},g=c?.[bx]?.now||{}
if(p?.hold||m[cu]?.pending)return p||null
const w=e[ai]
if(!w?.[al]||ee(Z(e))[ax](e=>N(e.ref?.[al])===N(w[al]))||e[bl]||te(e)||Ke[aE](w[al])||/(^Battleground$| Battle Map$)/i[aE](w[al])||d.sea||d[am]||c?.[cs]?.[ay]||e[aR][ax](e=>[aL,bH][ad](e[al]))||m[aG]||[cz,b7][ax](e=>m[e]&&h-(m[e].n||0)<=2)||g[aA]||g.on||g.close||g.next)return null
const y=t[af],k=function(e,t){const n=(a=T(e,cv),(a?.[a5]||[])[ac](e=>c_===e.kind&&"Player faction"!==e[bw])[aD](e=>e[a$]||[])).map(e=>e.ref)
var a
const i=new Map
for(const a of e[aj])a.of||a.out||bh===a[bL]||b6===a[b5]?.how||(a[ap]?i.set(t[af],a[aM]):aO===a[aM]?.[ag]&&a[aM][aa]&&(cU===a[bL]||n[ax](e=>e?.[aa]?e[aa]===a[aM][aa]:N(e?.[al])===N(a[al])))&&i.set(a[aM][aa],a[aM]))
return i}(e,t),b=[...k.keys()]
if(!k.has(y))return null
const S={since:!s&&p?p.since:h,crew:b},v=p&&h-o(a.since,p.since)>=4,_=!a.who?.[ab]&&c?.[cs]?.[a_]?.[ai]?.[al]===a.record?.[ai]?.[al]
if(v&&!_&&(i||r&&a.who?.[ab])&&p[cj][ad](y)){const t=[y,...p[cj][ac](e=>e!==y&&k.has(e))]
S.paid={t:h,time:e[a9],ids:[],due:t}}else p?.paid&&(p.paid.t===h||p.paid.due[ab]||!s&&p.paid[a9]===e[a9])&&(S.paid=p.paid)
return S.paid?.due[ab]&&!d.met&&await async function(game,e,t,a,i,r){const s=e[af],c=a.due[ac](e=>t.has(e)),d=c[ar](0,6)
a.due=c[ar](d[ab])
const u=d[ac](e=>e!==s).map(e=>t.get(e)),h=(d[ad](s)?[e]:[])[aw](u[ab]?await game.files("Character").getMany(u):[])[ac](Oe)
a[ck]||(a[ck]=h[a4](e=>((e,t)=>(e.skill_files||[])[ax](e=>e&&e.key===t)||(e[cy]||e[b3]||[])[ax](e=>e&&e[bb]&&(e[bb][cx]===t||e[bb][bE]===t)))(e,"field-medic"))?.[aq]||null,a[ck]&&a.due[aS](...n(a.extra||{})))
const p=[],m=r.Wounded&&(r.Wounded={...r.Wounded})
for(const e of h){const t=e[af],n=(e.conditions||[]).map(f),i=t=>Ae(e,1,0,n[ax](e=>/hungry|no food|^starving$/i[aE](e)),n[ax](e=>We[aE](e)),{medic:t})
let{hp0:r,st0:s,newHp:c,newSt:d}=i(a[ck])
if(a.extra?.[t])c=l(Fe(e.max_hp),r+a.extra[t]),d=s
else if(a.ids[aS](t),!a[ck]&&a.due[ab]){const e=i(!0).newHp-c
e>0&&((a.extra||={})[t]=e)}const u={}
c>r&&(u.hp=c),d>s&&(u[b2]=d),null==u.hp&&null==u[b2]||(await e[bZ](u),p[aS](e[aq]+" +"+o(0,c-r)+" Health, +"+o(0,d-s)+" Stamina")),m&&t in m&&(c>=e.max_hp&&d>=e.max_stamina?delete m[t]:m[t]=a[a9]||null)}a.due[ab]||delete a.extra,p[ab]&&(i[b8]=p)}(game,t,k,S.paid,d,u),S}(game,e,t,p,k,b,v,r,s,g,c),w===S&&i(_)===i(g[aF])||await m[bZ]({marks:{...g,"Scene cast":_}}),!w)return null
const W=w.who[aW](b0)||t[aq],F=["Place: "+(w[ai]&&w[ai][al]||a||aB),"Present: "+(w.present||[t[aq],...w.who])[aW](b0),...w.facts||[]],A="The scene with "+j(W,46)+" is over: run Meet with scene as scene_call shows."
return{end:w,step:L(A,"Meet with scene for the finished scene in scene_call"),how:"Finished scene. "+F[aW](cV)+". If a bond changed (incl. companion-to-companion), send a, b, change, why, current to Meet (b_change: none if only a changed). Use place_saw for public events. Else use scene {nothing: true}."}}const Be=e=>Number.isSafeInteger(e)&&e>=0
function He(e){const t=e?.[bw]??e,n=a6==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bQ](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][bc]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return Be(i)?i:null}const Ke=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,Ve=["Sea","Battle Map","Ship"]
async function Qe(game,e,t,n){if(!e||aT!==e[ag])return!1
if(n[ax](e=>e&&ye(e)===ye(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!Ve[ad](t.type)}catch(e){if(e&&ao===e.code)throw e
return!1}}const Ue=(e,t)=>{const[n,a]=f(e||"")[au](bI)
return n===f(t)&&u(a)||0},Ge=(e=" to bring the voyage up to date.")=>L(aU+S+e,S)
async function Je(game,e,t){if(!e?.[aa]||!t)return!1
try{const n=bA===e[ag]?(await game.files("Ship Compartment").get(e))?.ship?.referenceId:e[aa]
return!!n&&n===(await game.files("Ship").get(t))?.$referenceId}catch(e){return w(e,1),!1}}function Xe(e,t){const n=e?.chart,a=t[ai]?.[aM]
return!(t[bl]||aT!==a?.[ag]||!a[aa])&&(n?!n.deck&&t[ai][al]===n[al]&&(n.ref?n.ref===a[aa]:n.id===oe({$slug:ye(n[al]),$referenceId:a[aa]})):Ke[aE](t[ai][al]))}const ze={marine:["marines","a Marine","Marines and Government officials salute and"+B,"Marines and officials"+B],revolutionary:["revolutionary-army","a Revolutionary, in secret","Revolutionaries are comrades; Marines, officials and Cipher Pol arrest or attack them if known."],"cipher-pol":["cipher-pol","a Cipher Pol agent, in secret","Officials obey the badge; pirates, criminals and Revolutionaries are targets."],civilian:["","a civilian","Marines and townsfolk treat them as a citizen until they break the law."],pirate:["","","","Its crew are crewmates; Marines hunt them with that crew; rival crews are foes."]},Ye=(e,t,n)=>e[c4][t+1]?"Merit "+(n||0)+b9+(e[c4][t+1][5]||0)+" for "+e[c4][t+1][0]:"The top of the ladder",Ze={marine:["the Marines",_+"deserted the Marines: no rank. Marines arrest them on sight and a bounty can follow."],"cipher-pol":["Cipher Pol",_+"is rogue Cipher Pol: no rank. Cipher Pol and Marines hunt them; a bounty can follow."],revolutionary:["the Revolutionary Army",_+"was cast out of the Revolutionary Army: no rank. Its cells are closed to them; the Government still hunts them."]},et=(e,t)=>(e?.[an]||[])[ax](e=>e?.kind===t)
const tt=["valor-skill","valor-flaw","technique"],nt=["effective_skills","effective_flaws","technique_entries","technique_files","kit_files","innate","race_mods"],at=["skill_grants","ego_major_grants","technique_grants","wielder_techniques","ego_techniques"],it={slug:"world-clock",referenceId:"01a20862-791c-759e-bdbf-fef7646a4462",fileTypeSlug:"world-clock"}
function rt(e,t,n){if(e&&bp==typeof e&&!(n>6))if(Array.isArray(e))for(const a of e)rt(a,t,n+1)
else if(!t(e))for(const a in e)rt(e[a],t,n+1)}function st(e,t,n){const a=new Set,i=new Map,r=e=>{for(const t of[][aw](e||[]))t&&bp==typeof t&&t[aa]&&a.add(t[aa])}
for(const[t,n]of[[b3,bb],["flaws","flaw"],[cA,a7]])for(const a of e[t]||[])r(a?.[n])
const s=e=>!(!e[aa]||!tt[ad](e[ag])||(a.has(e[aa])||i.has(e[aa])||i.set(e[aa],{slug:e[cx],referenceId:e[aa],fileTypeSlug:e[ag]}),0))
for(const t of nt)rt(e[t],s,0)
for(const e of t||[])if(e)for(const t of at)rt(e[t],s,0)
for(const e of n||[])e&&rt(e.skill_grants,s,0)
const o=[...i.values()][cS]((e,t)=>e[ag]+e[cx]<t[ag]+t[cx]?-1:1)
return null!=e.profile?.birth_year&&o[aS]({...it}),o}const ot=e=>(e.inventory||[]).map(e=>e?.item)[ac](Boolean),lt=e=>{const t=[]
for(const n of e||[])if(n)for(const e of at[ar](2))rt(n[e],e=>e[aa]&&a7===e[ag]&&(t[aS](e),!0),0)
return t},ct=e=>(e||[]).map(e=>e?.[aa]||e?.[cx]||e||"")[cS]()[aW](","),ft={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:'Run first every reply, with input {reply: "now"}. Follow its first step.',beforeNarrationTrigger:'Every reply: run it first with input {reply: "now"}, before you write.',afterNarrationTrigger:"A reply was just told.",visibility:"gm",input:{reply:{type:"string",optional:true,description:'Always "now".'}},async run(F,{game}){const B=p()
let V=await game.currentState.get()
const G=["Now","Then","Around","Also around","Moon","Side"],Y=(...e)=>game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:e[aD]((e,t)=>e||t<2?[{kind:a1,label:G[t],text:e}]:[])}}})
let re=null,be=!1
const Me=!!T(V,aL),Ce=e=>J(game,e),Ne=(e,t)=>X(game,e,t),Re=await Q(game,!1),De=Re?.[bx]?.now||{},We=async(e,t=I)=>(await Y(t),{tell_them:e,next_call:t})
if(De.close)return We("The last fight's wrap-up is waiting (XP, loot, what people saw). Run Fight: it finishes that and starts no new fight.")
if(De.on&&!Me){const e="Run Fight with break_off set to why the fight stopped, in one line."
return We("The fight was never closed. "+e,e)}if(Me&&null!=De.wait)return We(I)
const Fe=Me?{}:Re?.jobs||{},Ae=Fe[cz],Oe=V[ai]?.[aM]?.[aa],Ve=P(game)||0
if(Ae&&Ve-(Ae.n||0)<=2&&Oe&&Oe===Ae.to)return We("The fight at "+Ae[al]+" has not started. "+I+" It brings the fighters along and starts the fight.")
const tt=Fe[b7]
if(tt?.c&&Ve-(tt.n||0)<=2&&(Oe===tt.at||Oe===tt.back))return We("The fight is over but nobody is back in "+tt[al]+" yet. "+I+" It "+(Oe===tt.at?"gives the update() that goes back.":"brings everyone back onto their squares."))
const nt=Fe[aG]
if(nt?.f?.[ab]&&nt.r?.[ab]){if(function(e,t,n){if(!(n>=t.n&&n-t.n<=2))return!1
const a=t.f.map(t=>e[aj][a4](e=>se(t,e))),i=function(e,t){return t.map(t=>JSON[bd]([ie(e),e[a9],e.purpose,e[aj][ac](e=>se(t,e)).map(e=>[e[al],(e[aM]||e.of)?.[aa],e[bL],!!e[ap],b6===e[b5]?.how])[cS]()]))}(e,t.f)
return a.every((e,n)=>e?!(e.out||!((ae(e)??1)>0)||e[b5]&&"sensed"!==e[b5].how||t.stamp&&t.stamp[n]!==i[n]):void 0)&&a[ax](e=>e[ap])&&a[ax](e=>!e[ap]&&bh===e[bL])&&(t.stamp||t.r.every(e=>a[ax](t=>t[al]===e[al]&&(t[ap]?cU:t[bL])===e[bL])))}(V,nt,Ve))return We($)
await z(game,aG,null)}const at=await async function(game,e){const t=e[aj][a4](e=>e[ap]),n=ft[t?.[aM]?.[aa]]
if(!n||e[bl]||e[aR][ax](e=>aL===e[al]))return null
const[a,i,r,s="Location"]=n,o=(t,n)=>e[aR][a4](e=>e[al]===t)?.[a5][a4](e=>e[bw]===n),l="Set the opening in "+a+ca+i+cb+r+aH,c=o(cW,"Now")?.[a1],f="Place "+t[al]+ca+i+" in "+a+aH,d=c===l||c===f,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[ai]?.[aM]?.[aa]
if(!d&&(game.currentTurn>1||!o(a0,cB)?.items?.[ax](e=>"Decide what to do about the trouble in front of you."===e[a1]&&(!e.state||"open"===e.state))))return null
if("Not set"!==o(a0,aZ)?.[a1]||bq!==o(bM,cX)?.[a1]||"Not established"!==o(bC,"Event")?.[a1])return null
const h=await game.files(s).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[ai]?.[aM]?.[aa]!==h[af]
if(p&&!u)return null
const m=e[aj][a4](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[aM]?.[aa]),g=cY===r?null:await game.files("Character").get(r)
if(!g&&cY!==r)return{tell_them:"Find the original Character file for "+r+" before opening at "+a+bG}
const w=e[aj][ax](e=>g?e[aM]?.[aa]===g[af]:e[al]===r),y=!p&&!m&&w
if(y&&(t.area===i||c===f||!t.area&&!e.map&&d))return null
const k=[],b=(e,t,n)=>k[aS]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aj,m[al]),p&&b("set",ai,oe(h)),!p&&w||b("add",aj,{...g?{id:oe(g)}:{name:r,what:"A deckhand on a moored pirate launch"},position:i,how:"here",side:"Rika"===r?cU:"neutral"}),(p||t.area!==i)&&b("set","people["+t[al]+"].position",i)
const S=y?f:l
return c!==S&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:[{kind:a1,label:"Now",text:S}]}}}),{tell_them:"Open in "+a+ca+i+cb+r+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[bd]({edits:k})+")"}}(game,V)
if(at)return at
if(!Me&&await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ai]?.[aM]?.[aa]&&(await J(game,bN)||"High Noon — Corrida Colosseum Combat Crucible"===e[a9])}(game,V)){const e=V[aj][a4](e=>e[ap])
if(!e)return{tell_them:"No player character has joined yet. "+x+bG,next_call:null}
await Ce(bN)||await Ne(bN,!0)
const t=De[aA],n=t?$:'For a duel, run Fight with fighters: [{"name":"<exact scene name>"}]. Fight sets sides. Ask who to face if unset.'
await Y(n)
const a=t?"":" If absent, add them to Arena Floor with update() first."
return{player_voice:W({$name:e[al]}),tell_them:"Corrida Combat Trials. Skip the calendar and season. "+n+a,next_call:t?I:null}}if(!Me&&(V[aj][ax](e=>!(e[ap]||e[aM]||e.of||e.out))||await Ce("Promoted"))){be=!0
try{const e=await scripts.meet({extras:!0})
re=e[aY]?e[aY]:null,V=await game.currentState.get()}catch(e){if(e?.code)throw e}}const it={met:be,start:B},rt=await async function(game,a,r={}){const s=[],o=(e,t)=>s[aS](L(e,t)),l=(e,t)=>X(game,e,t),c=P(game),m=a[aR]||[],w=e=>T(a,e),_=a[bl],$=a[a9],R=await game.playerCharacter()
if(r.pc=R,!R)return[L("No player character has joined yet: greet the player and wait.")]
const W=R[aq],F=w(aL)
r[bx]=!!F
const B=F?.[a5]?.[a4](e=>"order"===e.kind),V=F?null:await Q(game,!1),U=V?.[cs]||{}
let G=V?.jobs||{}
const Y=G[aN],re=U[ay]&&Y,se=!re&&w(bM),oe=D(se,cX),fe=D(se,br),ue=n(U[aK]?.[bm]||{})
r[bm]=h(ue.map(ye))
const ke=/^No season planned/i[aE](oe),be=re||F||ke?null:await async function(game,e,t){const n=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a4](e=>a0===e[al])||{})[a5]||[],i=n&&n[al]?n[al]:String((a[a4](e=>aZ===e[bw])||{})[a1]||"").trim()
return!i||/^not set$/i[aE](i)?null:game.files("Arc").get(i)}(game,t,e)
return n&&"active"===n[ba]?n:null}(game,m,U),Se=w(a0),ve=E(Se,"Current Arc & Adventure")
if(be&&a1===ve?.kind){const{name:e,...t}=Se,n=t[a5][ac](e=>e!==ve)
await game.currentState.update({trackers:{"Quest log":{...t,fields:n}}})}const _e=G[cI],xe=E(w("Sail confirmation"),"Plan")?.[a1],$e=R.scene_state?.card_marks||[],Me=!_&&xe&&$e[a4](e=>e[ak]("sail:"+xe+bI))
!_e||_e.accepted||Me||_||Y?.[aV]||_e[a9]===$||xe&&xe!==_e.id||(G={...G,"Sail plan":null},await z(game,cI,null),xe&&await game.currentState.update({trackers:{"Sail confirmation":null}}))
const Ce=a[ai]?.[aM],Pe=te(a),Ne=re&&Pe&&await Je(game,Ce,Y.ship),je=V?.[bx]?.now,Ee=w(bH),Re=je?.[aA]||je?.next,De=!U.Defeat?.[b_]&&U.Defeat,We=function(game,e,n,a,i){const r=n[cc]
if(a||=n["Sea offer"],a?.key&&a.key!==r?.key&&!(r?.[cJ]>a[cJ])&&e[ad]("wu:"+a.key+":yes"))return a
const[s,o]=f(n["World offer"]||"")[au](bI),l=[{turn:i?.[c5]||0,key:i?.key},...t(n["World departures"]||{}),{turn:u(s),key:"after "+o+" at turn "+s}][cS]((e,t)=>t[cJ]-e[cJ])[0]
if(!l[cJ]||r?.key===l.key||r?.[cJ]>l[cJ]||l.key?.[ak]("season:"))return!1
const c="wu:"+l.key+":"
return e[ad](c+"yes")?l:P(game)<=l[cJ]+2&&!e[ad](c+"no")}(game,$e,U,G[cc]||U["Defeat update"],De)
if(De&&(!De.key||We?.key===De.key))return[Oe(De.ready&&We?.key)]
if(De?.[c5]===c&&!0===We)return[O("Wait for the World Update choice.")]
const Fe=F||(re||Me)&&(Re||Ee||M(a)[ax](e=>bh===e[bL]&&!e.out))||re&&(Pe&&!Ne||null!=Y.stopped||Y.manual?.stop),Ae=re&&!Fe&&Xe(Y,a)
if((re||Me)&&!Fe){const e=He($)
if(null==e&&Ae&&U[bS]!==c)return await l(bS,c),[Ge(" to board. Ask for Day N, HH:MM if unknown.")]
if(re&&null!=e&&!Be(Y[aA]))return[O("Ask when this leg began. Wait for the answer. Run "+S+" and departed Day N, HH:MM.")]
if(null==e||re&&e<Y[aA])return[O("Wait for the current Day N, HH:MM. Ask if unknown. Set it.")]}if(!Fe&&!_){if(Y?.manual&&$e[ax](e=>e[ak]("watch:")))return[Ge(" for the chosen heading.")]
if(Me){const e=Me.endsWith("|hand")?"will steer by hand":"confirmed the Set sail card",t="Sail with cast_off true"
return[L("The player "+e+": run "+t+" alone. Follow its next_call first.",t)]}if(Ne&&Y[aV]?.onDeck&&!Y[cl]&&xe){if(U[aK]?.sail===xe)return[Ge()]
const e="Next Canon Event with leaving true"
return[L(aU+e+". Leave travel unset.",e)]}if(!(U[ay]||Ee||Re||We||U[bT])){const e=(await game.messages()).at(-1)
if("player"===e?.role&&e[cJ]>=c-1&&e[aO]===W&&/\b(set sail|cast off|weigh anchor|sailing card|plot (?:a|our|my|the) (?:next )?(?:course|leg)|push (?:the|my|our) (?:boat|ship|skiff|raft) off|push off (?:from )?the (?:pier|dock))\b/i[aE](e[a1])&&!/\b(don['’]t|not|never|won['’]t)\b/i[aE](e[a1])){const e="Sail with "+(_e?"cast_off":"plan")+" true"
return[_e?L(aU+e+". Follow its answer.",e):O(aU+e+". Add only a named destination. "+x+bG,e)]}}}function Oe(e,t){if(Re||G[aG])return L(I,bJ)
const n=G[cu]?.pending
if(n){const e="Rest and Recover with pause_id: "+i(n[0])
return L(aU+e+bG,e)}if(Ee||U[aF]?.recovery?.hold)return L((Ee?"After the Challenge, when safe,":"When safe,")+" run Rest and Recover with pause breather.")
if(!e){if(De.ready||De.chosen)return L(aU+v+"no input to finish the aftermath.",v+"no input")
const e=v+"defeat_id "+i(De.id)+", victor their full name and defeat capture, leave or kill"
return L(aU+e+". Decide for "+De.winners.map(e=>e[al])[aW](b0)+" by motive and opportunity. Leave the player's words and actions to them.",e)}const a=v+"update_key "+e
return L((t?"The player pressed Yes on the finale's update. ":"")+aU+a+" until it says done.",a)}const Ve=e=>[L((e?"The finale":"Every episode")+" is played. Run "+v+"season true: it closes the season and offers its card."+(e?" Stop at the choice.":""),v+cm)],ze=U[bT]
if(!F&&ze){if(!ze.closed||null==ze[c5])return Ve(!0)
const e="finale:"+ze.update_key+":",t=L("Open the next season with Plan Season new_arc true.",k)
if(!ze.done&&!$e[ad](e+"no"))return $e[ad](e+"yes")?[Oe(ze.update_key,!0)]:ze[c5]!==game.currentTurn?[O("The finale's World Update card is unanswered: run World Update with season true to show it again. "+x+cC,v+cm)]:[O("The finale's World Update card is ready. "+x+cC)]
if(!re)return[t]
r.next=t}if(be?.[bK]?.[ab]&&be[bK].every(e=>cd===e[ba]))return Ve(!1)
const Ye=(e=>e?.[bK]?.[a4](e=>e&&cd!==e[ba])||null)(be),Ze=Ye?.[ai]||be?.[aT]?.[cx],tt=_&&!a[ai],nt=C(a)||"",at=Ze&&(tt||nt&&ye(Ze)!==ye(nt))?await Te(game):null
r.atlas=at
const it=Ye?.[bn]&&!Ye[ai]?null:at?.[a4](Ze)||at?.[a4](be?.[aT]?.[cx])
let rt=at?.[a4](nt)
nt&&(rt||Ze&&ye(Ze)===ye(nt))?Pe||U[aQ]===nt||await l(aQ,nt):it&&!tt&&U[aQ]&&(rt=at[a4](U[aQ]))
const st=it&&(tt||rt&&it.island!==rt.island&&ye(it[bf])!==ye(rt[bf]))
if(F){const e=B?.current,t=function(e,t){const n=e=>t[ax](t=>N(e[al])===N(t[al])||N(e[al])[ak](N(t[al])+cw)),a=e=>!e[aM]&&e.of&&(e.of[aa]||e.of[al]),i=e[aj][ac](n).map(a)[ac](Boolean)
return e=>n(e)||i[ad](a(e))}(a,B?.[a$]||[]),n=M(a)[ac](e=>bh===e[bL]&&t(e)),i=B&&n.every(e=>e.out||(ae(e)??1)<=0)&&(n[0]||(await async function(game,e,t){const n=await J(game,"Cleared Flunkies")
return n?.[ai]===ie(e)&&n[bx]===(e=>e?.[a5][a4](e=>"Fight ID"===e[bw])?.[a1]||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,a,F))[ax](e=>bh===e[bL])),r="A fight is running",s=", round "+(B?.round||1)
i?o(r+" and no foe stands: run Fight to close it.",bJ):$e[ax](e=>e[ak]("act:"))?o("Run Fight with {}. The player's choices are saved.",bJ):N(e)===N(W)&&R.hp>0&&!M(a)[ax](e=>e[ap]&&e.out)?o(r+s+", and it is "+W+"'s turn: run Fight while their words or press are unplayed, else run playerTurn, then answer in story text."):o(r+s+": run Fight.",bJ)}R[an]
const ot=e=>et(R,e),lt="draft"===R[cK],ct=R.level||1,ft="Upgrade Kit with who "+W,dt=" with character "+W,ut="Spend Points"+dt,ht="Build Technique"+dt,pt=(e,t,n="")=>O(W+e+": run "+t+n+az,t),mt=ot(aA),gt=R.creation_start_location,wt=gt?.[aa]||gt?.[cx]?gt:null,yt=ot("build"),kt=R.technique_view?.[ax](e=>bB===e?.grant_source&&N(e[al])[ak](N(W)+":")),bt=!yt&&(R[bL]||ct<=1&&!wt),St=R.points||{},vt=St[bb]?.remaining||0,_t=!kt&&St[a7]?.remaining>0,xt=!yt&&!mt&&!kt,It="quick"===R[c6],$t=R[bL]&&ct>1&&St.attribute?.remaining>0&&!ot("start-level"),Tt=!yt||!mt||_t||$t
if(!F&&!yt&&ot("own-kit")&&!ot(bU))return s[aS](pt(" builds their own Kit first",ft)),s
if(It&&Tt&&!F)return o(W+" chose Quick Start when they were made: run Quick Start.","Quick Start"),s
const Mt=vt>0||bt&&R[bL]
if(Mt&&xt&&(lt||bt)&&"guided"!==R[c6])return s[aS]({...O("Ask: Quick Start or step by step? Quick, or they asked for a fast setup: run Quick Start. Step by step: run "+ut+bG),card:1}),s
Mt&&(lt||bt)?s[aS](pt(vt>0?cD+vt+" Skill Points to spend":" has not chosen Skills and Flaws yet",ut)):lt&&s[aS](O(W+"'s sheet is a draft: show the build and wait for the player to accept it."))
const Ct=oe&&!ke,Pt=D(Se,aZ).trim(),Nt=/^not set$/i[aE](Pt)&&bq===oe,jt=g(R.kit_points)?R.kit_points:3,Et=f(U[cL]||"")[au](bI),Rt=f(R.$id||W),Dt=f(c||0),Wt=Et[0]===Rt&&u(Et[2])||0,Ft=Wt>0&&Et[1]===Dt,At=!F&&_t&&jt>0&&(Ft||Wt<3)&&mt&&!ot("kit-start")&&!ot(bU)
let Lt=!1
const Ot=w(bC),qt=D(Ot,"Event").trim(),Bt=!qt||/^Not established$/i[aE](qt),Ht=!mt&&(yt||!wt&&["ready","draft"][ad](R[cK]))
if(!F&&!re&&!Ct&&(Nt||(!Pt||/^not set$/i[aE](Pt))&&Bt)&&(ct<=1||yt||lt)){const e=wt?f(wt[cx]||"")[au](c1)[ac](d).map(e=>e[0].toUpperCase()+e[ar](1))[aW](cw):""
if(Ht)Lt=!0,s[aS](pt(" has not chosen where the story starts",ut+" and start true",","))
else if(Ce?.[aa]&&wt?.[aa]&&Ce[aa]!==wt[aa]){Lt=!0
const t=At?ft:_t?ht:Bt?b:Nt?k:null
o("The story starts in "+e+": set place to "+e+" with update(), with only "+W+" there."+(t?" Then run "+t+bG:""),t)}}if(r.busy=Lt||lt||(ct<=1||R[bL])&&!yt,!Lt&&At)return Ft?(o(W+"'s Kit card is open: play on from where the story stood."),s):(s[aS](Wt?L(W+" still has "+jt+cn+q):pt(cD+jt+cn,ft)),await l(cL,Rt+bI+Dt+bI+(Wt+1)),s)
if(!Lt&&_t&&(Lt=!0,o(W+" has no move of their own yet: run "+ht+bG,ht)),!F&&!Lt&&yt&&mt&&$t&&(Lt=!0,s[aS](pt(" starts at level "+R.level+" with points to spend","apply-level"+dt+" and spend true",","))),F||Lt||r.busy||!Bt||o("The canon clock is not set: run "+b+bG,b),F||Lt||(Nt?o("No season is planned: run "+k+" and follow its next_call.",k):/^Skeleton:/[aE](oe)&&o("The season is rolled but not written: run "+y+", then write the season and episodes it asks for in one call.",y)),!F){const t=Ce
if(re&&!Fe){const e=Ne&&He($)>=Y[aA]+60*Y.hours,n=e?await async function(game,e,t){const n=He(t)
if(!e||!e.ship||null!==n&&null!=e[aA]&&(n-e[aA])/60<e.hours-.5)return null
let a=null
try{const t=await game.files("Ship").get(e.ship)
a=t&&(await t.relations()).inside}catch(e){if([ao,cR,bY][ad](e&&e.code))throw e
return null}return a&&a[aq]&&a[af]!==e.berth&&![e.port,e.from][ax](e=>e&&ye(e)===ye(a[aq]))&&await Qe(game,{referenceId:a[af],slug:a[bE],fileTypeSlug:aT},a[aq],[e[c7],e[bV],e.goal?.[al]])?a:null}(game,Y,$):null,o=n?{...a,place:{name:n[aq]}}:a
if(e&&(r.dock=n?i({$name:n[aq],$referenceId:n[af],$slug:n[bE]}):"none"),function(e,t,n){const a=He(t[a9]),i=(a-e[aA])/60,r=t[ai],s=!(!r||n||t[bl]||Ke[aE](r[al]))
return e[aV]&&!e.left?!s||i>=6||[e[c7],e.goal?.[al],e[bV]][ax](e=>e&&ye(e)===ye(r[al])):s&&!Xe(e,t)||i>=e.hours||null!=e.rationDays&&(e=>Math.floor((e+24-12)/24))((a-(e.rationStart??e[aA]))/60)>e.rationDays}(Y,o,(Pe||!t&&(!Y[aV]||Y.left))&&!n)){const e=!!o[ai]&&!_&&!Ke[aE](o[ai][al])&&(!!n||await Qe(game,t,o[ai][al],[Y[c7],Y[bV],Y.goal?.[al]])),a=ye(o[ai]?.[al])+bI+Y[aA]+bI+($||"")
e?U[av]===a||_e&&!_e.accepted&&_e[a9]===$&&xe===_e.id||(Ue(U[a2],Y[aA])<3?r[am]=a:U[av]===Y[aA]+cM||s[0]?.[bs]||(await l(av,Y[aA]+cM),s[aJ](L("The voyage stays open: Sail failed 3 times to end it. To sail on, run Sail with plan true for a new voyage.")))):s[aS](Ge())}}else!Fe&&U[ay]&&s[aS](Ge())
const n=f(U[cf]||"")
if(n&&!Fe){const[e,a,i]=n[au](bI)
if(r[am]&&r.dock&&"none"!==r.dock);else if(re?Ne&&Y.ship===e:t?Pe&&await Je(game,t,e):N(nt)===N(e)){re||o("When "+e+" reaches "+(a||"land")+", set place to "+(a||"the island")+cb+e+" as the ride: it carries the ship to its dock.")
const t=A($).day;/\bday\s+\d+/i[aE](f($||""))&&/^\d+$/[aE](i||"")&&t>u(i)&&(r.sea=!0)}else _||re||await l(cf,null)}!Fe&&U["Sheets due"]&&(r.sea=!0)
const c=nt,h=U["Dossier given"],p=e=>ye(f(e||"")[au](c0)[0])
if(!r.busy){r.end=await qe(game,a,R,c,V,r)
const e=Ye?.[bn]&&!st?await async function(game,e){const t=j(D(e,cg),50)[ah](/\|/g,"/")
if(!t)return 0
const n=f(await J(game,bW)||"")[au](bI),a=f(P(game)||0),i=n[0]!==t?1:n[2]===a?u(n[1])||1:(u(n[1])||0)+1
return n[0]===t&&n[1]===f(i)&&n[2]===a||await X(game,bW,t+bI+i+bI+a),i}(game,se):0
r[b$]=await async function(game,e,t,n,a,i,r){if(!e||!t?.[bn])return null
const s=a?.arc===e[aq]&&a.episode===t[aC]?a:null
if(s&&!s.handled)return{...s,...we(e,t[aC],s)}
const o=u(i?.t||P(game)||0)
if(a?.arc===e[aq]&&o<=a[cJ]||!i&&(!(r>=10)||s))return null
const l={arc:e[aq],episode:t[aC],turn:o,place:i?.[ai]?.[al]||C(n)||"At sea",source:i?"scene":"watch"}
return await X(game,bO,l),{...l,...we(e,t[aC])}}(game,be,Ye,a,U[bO],r.end?.end,e),r[b$]&&o("Check episode "+Ye[aC]+" against what actually played. Run Plan Season with check as shown in episode_check.","Plan Season with check as shown in episode_check")}const m=R[an]||[],w=G.Awards?.pending?.[0],k=e=>(f(e).match(/^Run Award XP .*transaction_key (\S+)\.$/)||[])[1],b=e(U[bu]?.arc===be?.[af]&&U[bu]?.calls||{})[ac](([,e])=>{const t=k(e)
return t&&(t===w||![...m.map(e=>e?.[c8]),...(G.Awards?.completed||[]).map(e=>e?.[a1])][ad](t))})[cS]((e,t)=>(k(t[1])===w)-(k(e[1])===w)||e[0]-t[0])[0]
b&&o(b[1][ah](/^Run/,"Pay episode "+b[0]+": run"),b[1][ah](/^Run |\.$/g,""))
const S=Ct&&!/^Skeleton:/i[aE](oe)&&(!1===Ye?.[bn]||/Not written yet/[aE](fe))
S&&o("This episode is not written out: run "+y+" and write the current episode from the last outcome before play.",y),re||!c||Lt||p(h)===p(c)||o("The scene is in "+c+" and has had no dossier: run "+K(c)+bG,K(c))
const v=[R[af],R.$id,R[bE]][ac](d),x=e=>!!e&&(a6==typeof e?v[ad](e)||N(e)===N(W):v[ad](e[aa])||v[ad](e.$id)||v[ad](e[cx])||N(e[aq])===N(W))
if((R[aI]||[])[ax](e=>e&&x(e[bo]))&&o(W+"'s sheet has a relationships row for "+W+": remove that row with update(). Bonds are written by Meet with scene."),r.end&&s[aS](r.end.step),g(R.experience)&&g(R[bz])&&R[bz]>0&&R.experience>=R[bz]&&(R.level||1)<30&&!(R.hp<=0))s[aS]({...O(W+" has earned a level: say so in one line of table talk and offer to spend a turn on it. apply-level opens when they agree."),card:1})
else{const e=U["Story moves"]||{},t=[cv,"Guests aboard"][aD](e=>T(a,e)?.[a5]||[])[aD](e=>e[a$]||[]).map(e=>e.ref),n=[{referenceId:R[af],name:W},...t][a4](t=>t&&e[t[aa]]&&!e[t[aa]].seen)?.[al]
n&&s[aS]({...O(n+" can learn from the story: run apply-level with character "+n+az,"apply-level with character "+n),card:1})}jt>=3&&U[cN]!==f(jt)&&s[ab]<2&&!s[ax](e=>e?.card||/^(Spend Points|Upgrade Kit|Build Technique|apply-level|Quick Start)/[aE](e?.[cZ]||""))&&(o(W+cD+jt+" Kit points for their own Kit"+q),await l(cN,f(jt))),Ct&&!/^Skeleton:/i[aE](oe)&&!S&&((e,t)=>{const n=e[ac](e=>!1===e?.[bn]&&cd!==e[ba])
return n[0]?.[aC]<=t+2?n:[]})(be?.[bK]||[],Ye?.[aC])[ab]&&o("The season's next episodes are not written: at the next quiet moment run "+y+" and write them in one call.",y)}Fe||r.busy||r.sea||r[am]||!(s[ab]<2)||s[ax](e=>e[cZ]||e[bs]||e.card)||Y?.[aV]||!await async function(game,e){return!(!e||e.n>3)&&(e[cJ]===game.currentTurn||(await X(game,co,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,U[co])||s[aJ](Ge(" alone: it takes the ship's record out of her old port."))
const Kt=e=>e[cZ]||e.card||e[bs],Vt=!(F||Bt||r.busy||r.met||r.sea||r[am]),Qt=Vt&&!r.end&&!r[b$]&&!s[ax](Kt),Ut=Vt&&!We&&!Ee&&!e(G)[ax](ne)
if(Qt&&We?.key&&(!Fe||Ee||Re))return[Oe(We.key)]
if(Qt&&Ut){const e=Ne&&!Fe&&Y[cl]&&(!Y.chart||Y.resume)&&!_
e&&s[aJ](Ge())
const t=re&&!Fe&&!e&&Y[cl]&&!Y[aV]&&await scripts.sailPlan({by:"continue",ship:Y.ship,turn:c})
t?.[a9]&&(r[a9]=t[a9])
const n=U["Other ships"]?.due
if(Be(n)&&!Fe&&!e&&p()-r[aA]<1300&&n<He(r[a9]||$)&&await scripts.otherShips({calendar:'{"tick":1}'}),t?.[bP]){const e=t.progress||_||Ae,n=L(t[bP]+(e&&!t.progress?" Run "+S+bG:""),e&&S)
n.quiet=t.quiet,e?s[aJ](n):s[aS](n)}}if(!Ae||r.busy||r.end||r.sea||r[am]||s[ax](e=>e.card||e[bs]||e[cZ]===S)||s[aJ](Ge()),!F&&!1!==Ye?.[bn]&&Ct){const e=ce(a),t=ee(Z(a)),n=Pe&&1===t[ab]&&await Je(game,Ce,t[0].ref),i=U[a8],s=function(e,t,n,a,i){return e&&t&&n&&e.arc===t[af]&&e.ep===n[aC]?e:{arc:t?.[af],ep:n?.[aC],day:1===n?.[aC]&&t?.opened_day?t.opened_day:a,turn:i||0,cont:0,lastTurn:0,cued:null}}(i,be,Ye,e,c)
tt||!be||i&&i.arc===be[af]&&i.ep===Ye[aC]||await l(a8,s)
const d=!tt&&be?function(e,t,n,a,i){const r=e.cued,s=r?r.day:e.day,o=(e.cont||0)-(r?.cont||0),l=r?r[cJ]:e[cJ],c=s>0?n-s:0
if(!(c>=1||o>=2||l>0&&a-l>=12))return null
const f=(r?.n||0)+1,d={...e,cued:{day:n,turn:a,cont:e.cont||0,n:f}},u="Episode "+t[aC],h="run Plan Season with replan true."
if(i[c3])return{next:d,cue:u+" open since Day "+e.day+" (at "+(i[ai]||"sea")+"): "+(i.aboard&&!i.ownShip?"land at "+i.site+", captain acts, or ":"move to "+i.site+" or ")+h}
const p=c>=1?c+"d":o>=2?o+"x":"6+ replies"
return{next:d,cue:u+(f>=2?" still stalled ("+p+"): resolve or "+h:" stalled ("+p+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[cE]?": "+String(t[cE])[ar](0,90):"")+").")}}(s,Ye,e,c,{away:!!st,aboard:Pe,ownShip:n,place:nt,site:it?.[al]}):null
if(d&&await l(a8,d.next),tt)o("Play the journey with the travellers and others whose arrival is established.")
else if(st)o(d?d.cue:"The episode is set in "+it[al]+". Play this scene with locals and people whose presence here is established.")
else{r.cast=r.busy||Lt?[]:(await async function(game,e,t,n,a){const i=C(e)
if(!t?.[bn]||!i||e[bl]||te(e))return[]
const r=ye(t[ai]),s=ye(i)
if(!r||![s,Le(i)][ad](r))return[]
const o=h(M(e).map(e=>N(e[al]))[aw](N(n[aq])))
for(const t of ge(e))o.add(t)
for(const e of n[aI]||[])e&&e[al]&&cT!==e[ba]&&(!e[bo]||(e[bB]||[])[ab]||(e.older||[])[ab])&&o.add(N(e[al]))
const l=[...h(t.cast||[])][ac](e=>e&&!o.has(N(e))),c=await async function(game,e,t,n){const a=ge(e),i=(e=>new Set((e[aR]?.[a4](e=>cp===e[al])?.[a5]||[])[aD](e=>e[a$]||[])[ac](e=>!e[a5]?.[ax](e=>"Whereabouts & Task"===e[bw]&&/^with the party/i[aE](e[a1]||""))).map(e=>String(e.ref?.[al]||"")[bc]())))(e),r=M(e),s=t[ac](e=>e&&!r[ax](t=>N(t[al])===N(e))&&(i.has(N(e))||!a[ad](N(e))))
if(!s[ab])return h()
const o=await le(game),l=ce(e)
if(!o[bF].size&&!s[ax](e=>o[aX][e]||o[bm][e]))return h()
n||=await Te(game)
const c=C(e)&&n[a4](C(e)),f=c&&(n[aM][c.island]||c)
if(c&&o[bF].size&&[c[bf],f[bf]][ax](e=>o[bF].has(ye(e)))){const e=await Ie(game,c.sea||f.sea)
e&&he(o,e,l)}const d=s[ac](e=>o[aX][e]||o[bm][e])
if(!c)return h(d[ac](e=>[aB,b_][ad](de(o,e,l))).map(N))
const u=o[aj].Luffy?.[7]
u&&r[ax](e=>e[aM]?.[aa]===u&&!e.out)&&(o.at={...o.at,[u]:[c[bf],1/0]})
const p=h([c[bf],f[bf]].map(ye))
return h(d[ac](e=>{const t=de(o,e,l)
return t&&(b_===t||!p.has(ye(t)))}).map(N))}(game,e,l,a)
return l[ac](e=>!c.has(N(e)))[ar](0,2)}(game,a,Ye,R,at))[ac](e=>!r[bm].has(ye(e)))
const e=(Ye?.cast||[])[aw](Ye?.opponents||[]).map(N),t=[Ye?.what_happens,Ye?.[cE],Ye?.choice,Ye?.cliffhanger][aW]("\n"),n=ue[ac](n=>e[ad](N(n))||(/\p{Lo}/u[aE](n)?t[ad](n):new RegExp("(^|[^\\p{L}])"+n[ah](/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","u")[aE](t))),i=R[an]||[],l=i[ar](i.map(e=>/-ep-\d+$/[aE](e?.[c8]||"")).lastIndexOf(!0)+1)[ac](e=>"xp"===e?.kind&&(e.day||0)>=s.day&&/^Defeated /[aE](e[bw]||""))[aD](e=>N(e[bw][ar](9))[au](b0))
o(function(e,t,n=[],a=[]){const i=e?.choice?f(e.choice):D(t,br)[ah](/^The choice:\s*/i,"")
if(n[ab]){const e=j(n[aW](cF),42)+(n[ab]>1?" are":" is")+" dead. Play on without them. "
return!i||n[ax](e=>N(i)[ad](N(e)))?e+"Replan the open choice from the current scene.":j(e+bg+i,160)}return a[ab]?j("Already beaten: "+j(a[aW](cF),60)+". Play only what is still open of: "+(i||bi),160):bg+j(i||bi,95)+". Use people established here."}(Ye,se,n,(Ye?.opponents||[])[ac](e=>l[ad](N(e))))),d&&(r.mom=d.cue)}!tt&&d&&(r.st=Pe&&!n?"c":"s")}else s[ab]||o("Play the scene: answer what the player's character just did.")
!F&&Ct&&!/^Skeleton:/i[aE](oe)&&(E(Se,cB)?.items||[])[ax](e=>e&&H[ad](f(e[a1]||"").trim())&&(!e.state||"open"===e.state))&&o("The Quest log's Main quest is still the game start's placeholder: reword it as the crew's current goal, as they know it.")
const Gt=U["Calendar asks"],Jt=u(/\bday\s+(\d+)/i[bQ](f((r[a9]||$)?.[bw]||r[a9]||$))?.[1])||(r[a9]||$)?.day,Xt=U[aK]
return Ut&&!Y?.[aV]&&(!(Jt<=Xt?.calendarDay)||Xt.hat&&(Xt.fresh||(a[ai]?.[al]||"")+(_||Y?.[cl]?"~":"")!==Xt.spot)||U.News?.[ab]||U["Story foes"]||U["Still down"]||Gt?.sure?.[ab]||Gt?.[cZ]&&Gt.n<2||U.Tokens?.key!==function(e,t){const n=t[aK]||{},{aboard:a,around:i}=(e=>({aboard:new Set((e[aR]||[])[ac](e=>/^(Party|Split Party|Guests aboard)$/[aE](e[al]))[aD](e=>e[a5]||[])[aD](e=>e[a$]||[]).map(e=>pe(e.ref))[aw]((e[aj]||[])[ac](e=>e[ap]).map(e=>pe(e[aM])))[ac](Boolean)),around:new Set((e[aj]||[]).map(e=>pe(e[aM]))[ac](Boolean))}))(e),r=JSON[bd]([n.at,n.conflicts,n[bm],[...a][cS](),[...i][cS]()])
let s=0
for(let e=0;e<r[ab];e++)s=Math.imul(s,31)+r[ci](e)|0
return[me(e)[aW]("+"),r[ab],s][aW](bI)}(a,U))&&(r[ch]={free:!s[ax](Kt),waits:s[ax](e=>e[bs]||e.card||e[cZ]===S),time:r[a9]||$}),s}(game,V,it)
let dt=null
const ut=2300-(p()-B)
if(it[am]&&(ut<800||be))it[am]=null,rt[0][bs]||rt[aJ](Ge())
else if((it.sea||it[am])&&!it[bx]){const e=()=>(game=>U(game,"jobs",aN))(game),t=i(await e())
let n=null
try{n=await scripts.sail({ms:o(300,ut),...it.dock?{dock:it.dock}:{}}),dt=it[am]||n.days||n[cj]?n[bP]:null}catch(n){const a=n?.code
if(!it[am]&&a)throw n
if(it[am]){w(n,1),it[cO]=!0
const a=f(n?.[cq]||n)[au]("\n")[0][ar](0,160)[ah](/\.?$/,bG)
if(m("Sail threw: "+a),c$!==t&&null==await e())it[aY]=!0,dt="Sail ended the voyage. Its report failed. Tell where the crew is now."
else{await Ne(av,it[am])
const e=Ue(await Ce(a2),r(t)[aA])+1
await Ne(a2,r(t)[aA]+bI+e),dt="The voyage stays open. Sail could not end it here. Go on with the scene."}}}if(n){const a=i(await e())
it[aY]=c$!==t&&c$===a,it[aY]&&(dt=n[bP]),!it[am]||n[cP]||it[aY]||a!==t||await Ne(av,it[am])}if(it[aY]){const e=rt[ac](e=>e[cZ]!==S)
rt[ab]=0,rt[aS](...e[ab]?e:[L(it[cO]?"Go on with the scene.":"Tell Sail's result in the story.")]),it.next&&!rt[0][bs]&&rt[aJ](it.next)}n&&(it[aY]||it[am])&&n[cP]&&!rt[0][bs]&&rt[aJ](L(n[cP],S))}let ht=null
if(it[ch]){const e=p()-B
try{ht=await scripts.otherShips({calendar:i({...it[ch],ms:2300-e,heavy:!!it[b8]||e>900})})}catch(e){w(e,1),m("calendar "+e?.[cq])}ht?.[a1]&&(it[ch].free?rt[aJ](L(ht[a1],ht[cZ])):it.also=ht[a1])}const pt=await J(game,"Join notices"),mt=pt?.idle,gt=ce(V),wt=!rt[0][bs]&&!rt[ax](e=>e[cZ]===b)
if(!ht&&!it[bx]&&!it.busy&&p()-B<1300&&!pt?.done&&(!(mt&&gt>=mt.from&&gt<mt.day&&game.currentTurn<mt[cJ])||wt&&V[aj][ax](e=>mt.who[ad](e[aM]?.[aa]||ye(e[al])))))try{it[c9]=(await scripts.sceneBonds({by:"joins",request:wt?"ask":c1})).text}catch(e){w(e,1),m("joins "+e?.[cq])}const yt=rt[0][bs]||rt[0][cZ]&&!rt[1]?"--":rt[0][cZ]?c1:""
if(!ht&&!it[bx]&&!it.busy&&p()-B<2e3&&(it.st||!rt[0][bs]&&T(V,cp)))try{const e=await scripts.sceneBonds({by:c3,request:yt+(it.st||"")})
if(e[aW]&&p()-B<2200)try{await scripts.challengeShift({go:e[aW]}),it.back=e[aW][aW](b0)+(e[aW][1]?" are":" is")+" back in the party. Staying here instead: run Challenge Shift with stay [{name, task, at}].",e.ask&&(e[a1]=null)}catch(e){w(e),m("rejoin "+e?.[cq])}e[a1]&&(yt?it.also=e[a1]:rt[aJ](L(e[a1],e[cZ]))),it[c3]=e[c3]}catch(e){w(e)}const kt=!!rt[0][bs],bt=it.end?rt.indexOf(it.end.step):-1
kt&&(rt[ab]=1)
const St=j(rt[0][a1],158),vt=j(rt[1]?rt[1][a1]:kt?"Then wait for the player.":"Then play the scene.",158),_t=function(e){const t=A(e)
return t.full?t.night?"Full moon up now: a Mink who sees it can take Sulong.":"Full moon tonight from dusk: Minks can take Sulong.":t.days_to_full<=2?"Full moon "+t.next+" (Day "+t.next_full_day+").":null}(it[a9]||V[a9])
await async function(game,e){if(!Ze[e?.[bL]]||!et(e,aA)||e.service?.[ba]&&(!e[bD]||et(e,bj)))return
const t=function(e,t,n){const a=((e,t)=>t&&e.ladders[a4](e=>e[bL]===t)||null)(e,t),i=[]
let r=-1
return a&&a[c4][bX]((e,t)=>{e[1]<=n&&(!e[4]||i[ad](e[0]))&&(r=t)}),r<0?null:((e,t)=>({rank:e[c4][t][0],rung:t,gives:e[c4][t][3],status:da,merit:0,standing:Ye(e,t,void 0)}))(a,r)}(await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/[bQ](String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),e[bL],e.level||1)
t&&await e[bZ]({service:t})}(game,it.pc),await async function(game,e){if(!a(e?.[bD])||!et(e,aA)||et(e,bj))return
const t=(e.inventory||[])[ar](),n=h(t.map(e=>e&&e.item&&(e.item[aa]||e.item))),i=[]
for(const a of e[bD][ar](0,3)){if(!a||n.has(a))continue
let e=null
try{e=await game.files("Equipment").get(a)}catch(t){w(t),e=null}e&&(t[aS]({key:"start-"+e[bE],item:e,quantity:1}),n.add(a),i[aS](e[aq]))}const r={}
for(const t of["hp",b2]){const n=e["max_"+t]
!s(n)||e[t]>=n||(r[t]=n)}await e[bZ]({...r,inventory:t,wealth:{...e.wealth||{},amount:2e4},advancement_history:e[an][aw]([{kind:bj,label:"Set out with "+(i[ab]?i[aW](b0)+cF:"")+"20000 Beri",transaction_key:"start-gear-1"}])})}(game,it.pc)
const xt=await async function(game,e){const t=ze[e?.[bL]]
if(!t)return""
const n=e.service||{},a=Ze[e[bL]]
if(a&&"deserter"===n[ba])return a[1]
if(a&&da===n[ba]&&n.rank)return j(_+"is "+n.rank+b9+a[0]+cV+(n.gives||""),160)
const i=e.primaryFaction
if(!i||!i[aa]||i[cx]===t[0]||"civilian"===e[bL])return t[1]?_+"is "+t[1]+cV+t[2]:""
let r=null
try{r=await game.files("Faction").get(i)}catch(e){if(e?.code)throw e}const s=r?r[aq]:f(i[cx]||"")[au](c1)[aW](cw),l=t[3]||t[2],c=n=>_+("pirate"===e[bL]?"sails with the "+n:"is "+t[1][ah](", in secret","")+b9+n)+cV
return c(j(s,o(8,158-c("")[ab]-l[ab])))+l}(game,it.pc),It=it.pc&&!it[bx]&&!it.busy&&!ht,$t=It?await async function(game,t,n,a,i){const r=C(t)
if(!r||!n||te(t))return[]
const s=f(t[aj][a4](e=>e?.[ap])?.area||""),o=ye(r[au](c0)[0])+"/"+ye(s),c=await J(game,aF)
let u=c&&c.at===o?c.picks||[]:null
const p=e=>ye(f(e)[au](/ \[|:/)[0])
u&&!u[ax](e=>i.has(p(e)))||(u=u?u[ac](e=>!i.has(p(e))):await async function(game,t,n,a,i,r,s){r||=await Te(game)
const o=r[a4](a)
if(!o)return[]
const c=i?r[a4](i):null,u=r[aM][o.island]||o,p=o.sea||u.sea
if(!p)return[]
const m=h([o[bf],u[bf]].map(ye)),w=h([o[aM]])
for(let e=!0;e;){e=!1
for(const t of r.all)t.parent&&w.has(t.parent)&&!w.has(t[aM])&&(w.add(t[aM]),e=!0)}const y=(e,t)=>!!t&&t[al][ab]>=5&&N(e)[ad](N(t[al])),k=i&&!c?N(i[ah](/^the\s+/i,"")):"",b=(e,t)=>c&&c!==o&&(e===c[aM]||y(t,c))||k[ab]>=5&&N(t)[ad](k)?7:e===o[aM]||y(t,o)?4+(e===o[aM]&&y(t,o)?1:0):e&&w.has(e)?3:1,S=[],v=await Ie(game,p),_=v||{},x=await le(game)
if(v){const e=ce(t)
!function(e,t,n,a){he(e,t,n)
const i={},r={},s={},o=Object.keys
for(const[e,n]of Object[a$](t))for(const t of n)i[t[0]]=e,r[t[0]]=t
for(const l of new Set([...o(e[aX]),...o(e[bm]||{})])){const o=ue(e,l,n,a)
if(1===o[ab]&&null===o[0])continue
const c=o.map(t=>null===t?i[l]||(e[aj][l]||[])[9]||null:t)[ac](Boolean)
s[l]=c,i[l]&&!c[ad](i[l])&&(t[i[l]]=t[i[l]][ac](e=>e[0]!==l))
let f=r[l]||e[aj][l]?.[ar](0,8)
const d=fe(e,l,n)
f&&d&&(f[6]||e[aX][l]?.[ax](e=>/^with /[aE](e[2])))&&(f=[...f[ar](0,3),"",d[ak](a3)?"Travelling "+d:"See their sheet.",[],"",f[7]],i[l]&&(t[i[l]]=t[i[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][ax](e=>e[0]===l)&&(t[e]=t[e][aw]([f]))}}(x,_,e,e)}for(const[t,n]of e(_))if(m.has(ye(t)))for(const e of n)e[6]||Se.has(e[2])||S[aS]({name:e[0],file:e[7]||null,type:bv,role:[e[3],e[2]][ac](d)[aW](cw),line:f(e[4]||"")[ah](/^[^.]*?—[^.]*?\b(East Blue|Paradise|New World|Red Line|Grand Line|North Blue|South Blue|West Blue)\.\s+/,""),area:b(null,e[4])})
let I="",$=null
for(const e of(await $e(game,"Minor People - "+p))[au]("\n")){const t=/^## (.+)/[bQ](e)
if(t){I=ye(t[1]),$=null
continue}const n=/^### .*\[([^\]]+)\]\s*$/[bQ](e)
if(n){$=n[1]
continue}const a=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bQ](e)
a&&m.has(I)&&!x[bF].has(I)&&S[aS]({name:a[1].trim(),file:a[2],type:cQ,role:a[3].trim()[ah](/\.$/,""),line:"",area:b($,a[3])})}const M=R(t),C=h((n[aI]||[])[ac](d).map(e=>e[bo]&&bp==typeof e[bo]?e[bo][cx]||ye(e[al]):ye(e[bo]||e[al]))),P=T(t,bM),E=D(P,"Cast")[au](/,\s*/).map(ye)[ac](d),W=h(ke([D(P,cg),D(P,br)][aW](cw))[ac](e=>!xe.has(e))),F=ye(n[aq]),A=S[aD](e=>{const t=ye(e[al])
return s.has(t)||M.has(t)||t===F||ve[aE](e.role)?[]:[{...e,met:C.has(t)||e[aM]&&C.has(e[aM])||E[ad](t),score:10*e.area+l(2,ke(e.role+cw+e.line)[ac](e=>W.has(e))[ab])}]}),L=A[ac](e=>!e.met),O=(L[ab]?L:A)[cS]((e,t)=>t.score-e.score||e[al].localeCompare(t[al])),q=e=>ye(e[al])[au](c1)[0]
let B=[]
for(let e=0;e<4;e++){const e=O[ac](e=>!e[b_])
B=[e[0],e[ar](1)[a4](t=>q(t)!==q(e[0]))||e[1]][ac](d)
for(const e of h(B.map(e=>e.type))){const t=B[ac](t=>t.type===e&&t[aM]&&!t.id)
if(!t[ab])continue
let n=[]
try{n=await game.files(e).getMany(t.map(e=>e[aM]))}catch(e){if(e?.code)throw e}t[bX]((t,a)=>{const i=n[a]
if(!i||/^(dea|cap|neu|def)/[aE](i[aP])||g(i.hp)&&i.hp<=0)return void(t[b_]=!0)
if(t.id=oe(i),cQ!==e)return
const r=f(i.description||"")[au](/(?<=\.)\s+/)[ar](1),s=h(ke(t.role)),o=r[a4](e=>/^hook:/i[aE](e)),l=r[ac](e=>!_e[aE](e)&&2*ke(e)[ac](e=>s.has(e))[ab]<ke(e)[ab]),c=o?o[ah](/^hook:\s*/i,""):l.pop()||""
t.line=c.charAt(0).toUpperCase()+c[ar](1)})}if(!B[ax](e=>e[b_]))break}return B[ac](e=>!e[b_]).map(e=>j(e[al]+(e.id?" ["+e.id+"]":"")+": "+j(e.role,70)+(e.line?cV+e.line:""),158))}(game,t,n,r,s,a,i),await X(game,aF,{...c||{},at:o,picks:u}))
const m=R(t)
return u[ac](e=>!m.has(p(e)))}(game,V,it.pc,it.atlas,it[bm]):[],Tt=It?await async function(game,e,t){const n=ge(e),a=Ee(e)[ac](e=>!e.out),i=a[ac](e=>n[ad](N(e[al])))[aw](a[ac](e=>!n[ad](N(e[al]))))[ar](0,5)
if(!i[ab])return[]
const r=ye(C(e)?.[au](c0)[0])+bI+ye(t[aq])+bI+i.map(e=>ye(e[al]))[aW](","),s=await J(game,cr)
if(s&&s.key===r)return s.lines||[]
const l=[]
for(const e of[aO,cH]){const t=i.map((t,n)=>t[aM][ag]===e?n:-1)[ac](e=>e>=0)
let n=[]
try{n=t[ab]?await game.files(cH===e?cQ:bv).getMany(t.map(e=>i[e][aM])):[]}catch(e){n=[]}t[bX]((e,t)=>{l[e]=n[t]})}const f=o(300,c(1500/i[ab])),h={place:C(e),day:u(/\bday\s+(\d+)/i[bQ](e[a9])?.[1]||0)},p=i.map((e,n)=>{const a=l[n]
if(!a)return null
let i=je(a,t,f,h)
return l[bX]((e,t)=>{const r=e&&t!==n?(a[aI]||[])[a4](t=>Pe(t,e)):null,s=r&&(r[c2]||(r[bB]||[])[ab]||(r.has_seen||[])[ab]||(r.told||[])[ab])?je(a,e,f)[ah](a[aq]+bR,"About "):""
s&&i[ab]+s[ab]+1<=f&&(i+=cw+s)}),i})[ac](d)
return await X(game,cr,{key:r,lines:p}),p}(game,V,it.pc):[],Mt=It?await async function(game,e){const t=await J(game,"Place remembers")
return t&&e[ai]&&t.key===f(e[ai][al])?(t.lines||[]).map(e=>j(e,120)):[]}(game,V):[],Ct=!ht&&it.cast?.[ab]&&p()-B<2e3?await async function(game,e,t,n){if(!n[ab])return[]
const a=async(e,t)=>{try{return await game.files(e).getMany(t)}catch(e){return[]}},i=[...await a(bv,n)],r=n.map((e,t)=>t)[ac](e=>!i[e])
if(r[ab]){const e=await a(cQ,r.map(e=>n[e]))
r[bX]((t,n)=>{i[t]=e[n]})}return i[aD]((a,i)=>!a||bm===a[aP]||N(a[aq])!==N(n[i])||g(a.hp)&&a.hp<=0||/^(dead|deceased)$/i[aE](a.vital_status||a[ba]||"")?[]:[{name:a[aq],id:oe(a),speech_manner:j(a.current_form?.speech_manner||a.speech_manner,200),motive:j(a.dream||a.personality,170),situation:j(a.situation,160),knows:je(a,t,160,{place:e[ai][al],day:ce(e)})}])}(game,V,it.pc,it.cast):[],Pt=it[b$],Nt=it.end&&(kt?rt[0]===it.end.step:it[b$]||bt<2)?it.end:null,jt=T(V,cW),Et=[St,vt,$t[0]||"",$t[1]||"",_t||"",xt]
jt&&!Et[ax]((e,t)=>e!==D(jt,G[t]))||await Y(...Et)
const Rt=be||ht?"meet":(it[a9]||it.sea||it[am])&&!it[bx]?"sea":p()-B>=2e3?a9:null
if(Rt)it.pc&&m("linkSync skipped: "+Rt)
else try{await async function(game,e,t){if(!e)return!1
const n=e=>new Set(e),a=Array.isArray,i=Date.now,r=console.log,s=e=>{if(ao===e?.code)throw e},o=function(e){const t=[],n=e=>{for(const n of[][aw](e||[]))n&&t[aS](bp==typeof n?n[aa]||n[cx]||"":String(n))}
n(e.race),n(e.subrace),n(e.sources),n((e.source_mastery||[]).map(e=>e?.source)),n(e.own_kit)
for(const[t,a]of[[b3,bb],["flaws","flaw"],[cA,a7]])n((e[t]||[]).map(e=>e?.[a]))
n(ot(e))
let a=5381
const i=t[cS]()[aW](",")+(null!=e.profile?.birth_year?"|age":"")
for(let e=0;e<i[ab];e++)a=(33*a^i[ci](e))>>>0
return a.toString(36)+bG+t[ab]}(e),l=e.links||{},c=a(l.files)?l.files[ac](e=>e?.[aa]):[],f=n(c.map(e=>e[aa]))
if(l.key===o&&a(l.files)&&st(e,[],[]).every(e=>f.has(e[aa])))return!1
const d=a6==typeof l.key&&l.key[ak](o+"~")?/^(\d+)\.(\d+)(!?)(r?)$/[bQ](l.key[ar](o[ab]+1)):null,u=[],h=n(),p=e=>String(e[aa]||e[cx]||e)
for(const t of ot(e)){const e=p(t)
h.has(e)||(h.add(e),u[aS](t))}u[cS]((e,t)=>p(e)<p(t)?-1:p(e)>p(t)?1:0)
const m=d?Math.min(+d[1],u[ab]):0,g=d?c[ar](0,+d[2]):[],w=[],y=[],k=n(),b=t?t+250:0
let S=0,v=0,_=!1,x=m,I=0
const $=async(e,n,a)=>{if(a?b&&i()+I>b:S>=24||t&&i()+I>t)return _=!0,null
for(let t=0;t<2;t++){S++
const t=i()
try{return await game.files(e).get(n)||null}catch(e){s(e)}finally{I=Math.max(I,i()-t)}}return v++,null}
for(let e=m;e<u[ab];e++){const t=e===m,n=await $("ego"===u[e][ag]?"Ego":"Equipment",u[e],t)
if(_)break
const a=[]
for(const e of lt(n?[n]:[])){if(k.has(e[aa]))continue
const n=await $("Technique",e,t)
if(_)break
k.add(e[aa]),n&&a[aS](n)}if(_)break
n&&w[aS](n),y[aS](...a),x=e+1}const T=st(e,w,y),M=n(T.map(e=>e[aa])),C=T[aw](g[ac](e=>!M.has(e[aa])&&M.add(e[aa]))),P=c[ac](e=>!M.has(e[aa])),N=v>0||!!d?.[3],j=!!d?.[4],E=x>=u[ab],R=E&&!N?C:C[aw](P),D=E?N&&!j?o+"~0.0r":o:o+"~"+x+bG+C[ab]+(N?"!":"")+(j?"r":"")
if(!v&&E||r("linkSync: rows "+x+b9+u[ab]+", lookups "+S+", errors "+v+(E?N&&!j?", tried again next reply":"":", goes on next reply")),l.key===D&&ct(R)===ct(c))return!1
try{await e[bZ]({links:{files:R,key:D}})}catch(e){return s(e),r("linkSync: save failed: "+e?.[cq]),!1}return!0}(game,it.pc,B+2300)}catch(e){w(e),m("linkSync failed: "+e?.[cq])}return{...it.pc&&{player_voice:W(it.pc)+"Write the NPC side; answer "+it.pc[aq]+"'s question first."},...It&&{story_voice:"Casual talk: up to five people here speak, to the player or to each other. Others act in narration."},tell_them:"Do first: "+rt[0][a1]+(rt[1]?" Then: "+rt[1][a1]:"")+(it.back?cw+it.back:"")+(it.also?" Also: "+it.also:!ht?.out?.news&&rt[0].quiet||"")+(dt?(it[cO]?cw:it[aY]?" Voyage ended: ":it[am]?" Voyage open: ":" At sea (tell in story): ")+dt:"")+(re?" Given a home (done): "+re[aW](b1)+bG:""),sea:dt,moon:_t,around:$t[ab]?$t[aW](" | ")+" | They are here now: bring the story to them first, as they are.":null,...ht?.out&&{calendar:ht.out},...it[c9]&&{recruitment:it[c9]},...it.mom&&{story_momentum:it.mom},...it[c3]&&{away_crew:it[c3]},...it[b8]&&{scene_recovery:it[b8]},...xt&&{side:xt},...Tt[ab]&&{knows:Tt},...Mt[ab]&&{people_here_remember:Mt},...Nt&&{scene_call:Nt.how},...Pt&&{episode_check:{arc:Pt.arc,episode:Pt.episode,scene_turn:Pt[cJ],scene:Pt.source+ca+(Pt[ai]||"sea"),...Pt.next_draft&&{next_draft:Pt.next_draft},guidance:Pt.guidance}},...Ct[ab]&&{episode_cast:{guidance:"Private acting notes: bring one in only if the scene calls for it; use their voice and share only what they know.",people:Ct}},next_call:rt[0][cZ]?aU+rt[0][cZ]+bG:null}}})

