// $craft {"referenceId":"01a21717-ac61-7731-9e4d-6935406ba555","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="length",ac="filter",ad="includes",af="$referenceId",ag="fileTypeSlug",ah="replace",ai="place",aj="people",ak="startsWith",al="name",am="landing",an="LIMIT_EXCEEDED",ao="isPlayer",ap="slice",aq="$name",ar="split",au="Landing tried",av="concat",aw="some",ax="Voyage underway",ay="advancement_history",az=" and say in one line that the card is ready.",aA="unknown",aB="number",aC="flatMap",aD="unshift",aE="start",aF="test",aG="Scene cast",aH="Start a Fight",aI=". Run Do First for the exact update().",aJ="relationships",aK="Where now",aL="Valor combat",aM="file",aN="Sail voyage",aO="character",aP="operationAvailability",aQ="Known place",aR="trackers",aS="push",aT="location",aU="Run ",aV="departure",aW="join",aX="trails",aY="settled",aZ="Current season",a$="Episode review",a_="stringify",a0="entries",a1="Scene end",a2="Quest log",a3="Landing fails",a4="text",a5="with ",a6="fields",a7="string",a8="technique",a9="Episode pace",ba="find",bb="status",bc="skill",bd="toLowerCase",bf="region",bg="creation_status",bh="Play an open choice: ",bi="time",bj="enemy",bk="the episode's choice",bl="start-gear",bm="departureVisit",bn="travel",bo="dead",bp="written",bq="object",br="No season planned.",bs="Next beat",bu="Episode settlement",bv="Character",bw="label",bx="fight",bz="person",bA="ship-compartment",bB="learned",bC=".",bD="Next canon event",bE="starting_gear",bF="$slug",bG="places",bH="Challenge Meter",bI="side",bJ="|",bK="Fight",bL="episodes",bM="Episode",bN="Corrida",bO="tell_them",bP="exec",bQ=" knows about ",bR="Sail boarding",bS="Season finale",bT="own-kit-built",bU="destination",bV="Episode watch",bW="forEach",bX="SERVER_ERROR",bY="update",bZ="review",b$="gone",b_=", ",b0="; ",b1="stamina",b2="skills",b3="fast-healing",b4="hidden",b5="unseen",b6="Fight return",b7="restored",b8=" of ",b9=" at ",ca=" with ",cb="World update",cc="played",cd="waits",cf="Landfall due",cg="This episode",ch="calendar",ci="charCodeAt",cj="crew",ck="medic",cl="started",cm="season true",cn=" Kit points",co="Leaves port",cp="Split Party",cq="message",cr="Scene knows",cs="marks",cu="Recovery",cv="Party",cw=" ",cx="slug",cy="effective_skills",cz="Fight spot",cA="techniques",cB="Main quest",cC="'s choice.",cD=" has ",cE="if_ignored",cF=" and ",cG="turn",cH="draft",cI="reverse",cJ="npc",cK="Sail plan",cL="Kit start",cM="|given-up",cN="Kit offer",cO="landThrew",cP="run_again",cQ="NPC",cR="CONFLICT",cS="sort",cT="heard of",cU="ally",cV=". ",cW="Do first",cX="Question",cY="Deckhand",cZ="null",c$="records",c_="#",c0="-",c1="knows_as",c2="away",c3="rungs",c4="offered",c5="creation_mode",c6="landfall",c7="transaction_key",c8="xp_next_level",c9="joinHint",da="serving"
const e=Object.entries,t=Object.values,n=Object.keys,a=Array.isArray,i=JSON.stringify,r=JSON.parse,s=Number.isFinite,o=Math.max,l=Math.min,c=Math.floor,f=String,d=Boolean,u=Number,h=e=>new Set(e),p=Date.now,m=e=>console.log(e),g=e=>aB==typeof e,w=(e,t)=>{if((t?[an,cR,bX]:[an])[ad](e?.code))throw e},y="Plan Season with no input",k="Plan Season with new_arc true",b="Next Canon Event with no input",S="Sail with progress true",v="World Update with ",_="The player's character ",x="Wait for the player",I="Run Fight.",$="Run Fight with no input to finish initiative.",T=(e,t)=>(e[aR]||[])[ba](e=>e[al]===t),M=e=>e[aj]||[],C=e=>e[ai]?.[al],P=e=>e.currentTurn,N=e=>f(e||"").trim()[bd](),j=(e,t)=>Ce(e||"",t),E=(e,t)=>e?.[a6]?.[ba](e=>e[bw]===t),R=e=>h(e[aj].map(e=>ke(e[al]))),D=(e,t)=>f(E(e,t)?.[a4]||""),W=e=>e?.[aq]?e[aq]+" is the player. Omit every **"+e[aq]+"** line. Only NPCs may speak. ":"",F=[[0,"Full moon"],[1,"Waning gibbous"],[7,"Last quarter"],[9,"Waning crescent"],[15,"New moon"],[16,"Waxing crescent"],[22,"First quarter"],[24,"Waxing gibbous"]]
function A(e){const t=String(e||""),n=/\bday\s+(\d+)/i[bP](t),a=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[bP](t)
let i=a?Number(a[1])%12+(/pm/i[aF](a[3]||"")?12:0):12
a&&!a[3]&&(i=Number(a[1]))
const r=n?Number(n[1]):1,s=i<6?Math.max(1,r-1):r,o=s%30,l=F[ac](e=>e[0]<=o).pop()[1],c=0===o,f=(30-o)%30
return{day:r,phase:l,full:c,night:i>=18||i<6,days_to_full:f,next_full_day:s+f,next:c?"tonight":1===f?"tomorrow night":"in "+f+" days"}}const L=(e,t)=>({text:e,call:t||null}),O=(e,t)=>({text:e,call:t||null,waits:1}),q=": say so in one line of table talk. Upgrade Kit opens their Kit card when they ask.",B=" help one of their own. Pirates and criminals treat them as the enemy.",H=["Decide what to do about the trouble in front of you.","Choose a first lead at your starting place."],K=e=>'Meet with place "'+f(e)[ah](/"/g,"'")+'"',V="Script Memory",Q=async(game,e)=>await game.files(V).get(V)||(e?await game.files(V).create({name:V,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),U=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[a_](a))}
async function J(game,e,t,n){const a=await Q(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[bY]({[e]:i})}const G=(game,e)=>U(game,cs,e),X=(game,e,t)=>J(game,cs,e,t),z=(game,e,t)=>J(game,"jobs",e,t),Y=e=>c$===e.kind&&"Vessel"===e[bw],Z=e=>e[aR][ba](e=>"On Ship"===e[al]),ee=e=>e?.[a6]?.[ba](Y)?.[a0]||[],te=e=>["ship",bA][ad](e[ai]?.[aM]?.[ag])
function ne([e,t]){return!(!t||"Battleground left"===e)&&(aN===e?t.manual:cu===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}const ae=e=>{const t=e&&e.details||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bP](n??"")
return aB==typeof n?n:a?+a[1]:null},ie=e=>e[ai]?.[aM]?.[aa]||e[ai]?.[al]||JSON[a_](e[bn]||null),re=e=>N(e[al])[ah](/ \d+$/,""),se=(e,t)=>N(e[al])===N(t[al])||e.count>1&&re(e)===re(t),oe=e=>e&&e[bF]&&e[af]?e[bF]+c_+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t[ci](e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const i=[],r=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)i[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let s=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=s,n=o,f=l,d=c
for(let s=0;s<64;s++){const o=s>>4,l=0===o?s:1===o?(5*s+1)%16:2===o?(3*s+5)%16:7*s%16,c=d,u=r[4*o+s%4],h=t+(0===o?n&f|~n&d:1===o?n&d|f&~d:2===o?n^f^d:f^(n|~d))+i[s]+a[e+l]|0
d=f,f=n,n=n+(h<<u|h>>>32-u)|0,t=c}s=s+t|0,o=o+n|0,l=l+f|0,c=c+d|0}return[s,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aW](""))[aW]("")}(e[af])[ap](0,8):null
async function le(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bP](String(n.content||"")),i=a&&JSON.parse(a[1])
if(!i?.[aX]||!i[aj])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const r=await G(game,aK)||{},s=e(r.wait||[])
for(const e of s)for(const t of i.needed_by?.[e]||[])s.add(t)
const o=e(),l=e()
for(const e of Object.values(r.conflicts||{})){for(const n of e[aj]||[]){const a=e.names?.[n]||t(i[aj])[ba](e=>i[aj][e][7]===n)
a&&(o.add(a),i[aX][a]||=[])}for(const t of e[bG]||[])l.add(t)}return{unplaced:o,places:l,wait:s,review:t(r[bZ]||{}),local:r.local||[],uncertain:r.uncertain||[],passengers:r.passengers||{},instead:e(t(r.instead||{})),trails:i[aX],people:i[aj],at:r.at||{},off:e(r.off||[]),dead:r[bo]||{}}}const ce=e=>{const t=e&&e[bi]
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[bP](String(t&&(t[bw]||t)||""))||[0,1])[1])}
function fe(e,t,n){if(e.unplaced?.has(t))return aA
const a=e[aj][t]?.[7],i=e[aX][t]||[],r=e.at[a]
if(e.passengers?.[a]?.[1]>(r?.[1]??-1))return aA
let s=r?.[0]||null
if(s?.[ak](a5)){const t=i[ba](e=>e[0]===r[1]&&e[2]===s);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(s=null)}for(const[t,a,o,l]of i)t>(r?.[1]??-1)&&a<=n&&(e.instead?.has(l)?s=aA:e.off.has(l)||e.wait?.has(l)?s?.[ak](a5)&&(s=aA):o[ak](a5)||(s=o))
return s}function de(e,t,n,a){if(!a&&e[bo]?.[t])return b$
const i=fe(e,t,n)
if(i?.[ak](a5)){const t=i[ap](5)
return!a&&!e[bo]?.[t]&&de(e,t,n,1)||aA}return cj===i?(a||0)<2&&de(e,"Luffy",n,(a||0)+1)||null:i}function ue(e,t,n,a){const i=[de(e,t,n)]
if(a<=n)return i
const r=e[aX][t]||[],s=cj===e.at[e[aj][t]?.[7]]?.[0]||r[aw](e=>cj===e[2]),o=fe(e,t,n),l=o?.[ak](a5)?o[ap](5):null,c=s||l?r[av](s&&e[aX].Luffy||[],e[aX][l]||[])[cS]((e,t)=>e[1]-t[1]):r
for(const[,r]of c)if(r>n&&r<=a){const n=de(e,t,r)
i[ad](n)||i[aS](n)}return i}function he(e,t,n){if(e[bG]?.size)for(const[a,i]of Object[a0](t))if(e[bG].has(ke(a)))for(const[t]of i)de(e,t,n)||(e.unplaced.add(t),e[aX][t]||=[])}const pe=e=>e?.[aa]||e?.[af],me=e=>[pe(e[ai]?.[aM]),pe(e.map?.[aM])][ac](Boolean),ge=e=>(T(e,cv)?.[a6]||[])[aC](e=>e[a0]||[]).map(e=>N(e.ref?.[al])),we=e=>({arc:e.arc,episode:e.episode,scene_turn:e[cG],status:"<played, continues or left>",...e[cH].next_draft&&{next_fits:"<true only if next_draft still follows>"},outcome:"<what happened>"})
function ye(e,t,n){const a=e[bL][ba](e=>e[aB]>t&&e[bp])
return{...a&&{next_draft:[a[ai],a.what_happens,a.choice,a.cliffhanger][ac](Boolean)[aW](" | ")},guidance:"Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on."+(bx===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.outcome?" Keep this witnessed outcome: "+n.outcome:"")+" Follow next_call."}}const ke=e=>N(e).normalize("NFD")[ah](/[̀-ͯ]/g,"")[ah](/['’"]/g,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c0)[ah](/^-+|-+$/g,""),be=e=>ke(e)[ar](c0)[ac](e=>e[ab]>3).map(e=>e[ab]>4&&e.endsWith("s")?e[ap](0,-1):e),Se={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},ve=h(["legend","saga-boss","boss","crew"]),_e=/\b(infants?|baby|toddler|pets?|dogs?|puppy|cats?|parrots?|animals?|wolf|beasts?|bird|deceased|dead|corpse|ghost)\b/i,xe=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face|nose)\b/i,Ie=h("that this with from they them their what have will been into when where which there would about other".split(" "))
async function $e(game,e){const t=/```json\s*([\s\S]*?)```/[bP](await Te(game,"Script Data - People of "+e))
return t&&(r(t[1]).regions||{})}async function Te(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return f(t&&t.content||"")}async function Me(game){const e={},n={}
for(const t of["Index - Places 1","Index - Places 2"])for(const a of(await Te(game,t))[ar]("\n")){if(!a[ak]("- place | "))continue
const t=a[ap](2)[ar](" | "),i=/^(.*) \[([^\]]*)\]$/[bP](t[1]||"")
if(!i)continue
const r=(t[6]||"")[ar](";"),s=(t[3]||"")[ar](cw),[o,l]=(t[2]||"")[ar](";"),c={name:i[1],file:i[2],island:o||i[2],parent:l||null,region:r[0]||i[1],sea:Se[s[0]]||null}
n[c[aM]]=c
for(const t of[c[aM],ke(c[al]),...r[ap](1).map(ke)])t&&!e[t]&&(e[t]=c)}return{file:n,find:t=>{const n=f(t||"")[ar](c_)[0],a=ke(n[ah](/^the\s+/i,""))
return a&&(e[a]||e[ke(n)])||null},all:t(n)}}const Ce=(e,t)=>{const n=String(e??"")[ah](/\s+/g,cw).trim()
return n[ab]>t?n[ap](0,t-1).trimEnd()+"…":n},Pe=e=>String(e??"")[bd]()[ah](/ \(heard of\)$/,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c0)[ah](/^-|-$/g,"")
function Ne(e,t){return!(!e||!t)&&(e[bz]?function(e,t){if(!e||!t)return!1
const n=t[af]||t[aa],a=t[bF]||t[cx],i=t.$fileTypeSlug||t[ag]
if(a7==typeof e){const i=e[ar](c_)[0]
return i===a||i===n||i===t.$id}const r=e[aa]||e[af]
return n&&r?n===r:e===t||!!a&&(e[cx]||e[bF])===a&&(!e[ag]||!i||e[ag]===i)}(e[bz],t):!!e[al]&&Pe(e[al])===Pe(a7==typeof t?t:t[aq]||t[al]))}const je=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i
function Ee(e,t,n,a={}){const{none:i,head:r,past:s,recent:o,old:l,fixed:c,moments:f}=function(e,t){const n=(e[aJ]||[])[ba](e=>Ne(e,t)),a=e[aq]+bQ+t[aq]+": "
if(!n)return{none:a+"nothing: they have not met."}
if(cT===n[bb]&&!(n.told||[])[ab]&&!(n[bB]||[])[ab]&&!(n.older||[])[ab])return{none:a+"the name, from hearsay only."}
const i=n.history||[],r=!(!n.bond&&!n.current)&&(!i[ab]||i[aw](e=>!/^\s*day\s*\d/i[aF](String(e)))),s=n.bond&&"New acquaintance"!==n.bond?n.bond:"",o=n.has_seen||[],l=n[bB]||[],c=n.older||[],f=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),d=(u=i,(u||[])[aC](e=>String(e)[ar](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aF](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),je[aF](e)&&!/^Day \d+: fought /[aF](e)?3:0)}}))[ac](e=>e.dated&&!/^Day \d+: met\b/i[aF](e[a4]))
var u
return{head:a,past:r,recent:l,old:c,fixed:e=>(s||r?[(s||"a bond")+(r?", from before the story: knows them well":"")]:[])[av](n[c1]?["knows them as "+String(n[c1])[ah]("; real name: ",", real name ")]:[])[av](o[ab]?["has seen: "+o[ac](t=>e||!/^move: /[aF](t)).map(f)[av](e?[]:o[ac](e=>/^move: /[aF](e))[ab]?[o[ac](e=>/^move: /[aF](e))[ab]+" moves"]:[])[aW](b_)]:[])[av]((n.told||[]).map(e=>"told "+e)),moments:d}}(e,t)
if(i)return i
const d=e=>Pe((/^Day \d+, ([^:]*): /[bP](e)||[0,""])[1]),u=n||300,h=Pe(Ce(String(a[ai]||"")[ar](c_)[0][ah](/:/g,""),30))
let p=c(!0);(r+p[aW](b0))[ab]>u&&(p=c(!1))
const m=Math.max(0,...o[av](l).map(e=>Number((/^Day (\d+)/[bP](e)||[0,0])[1]))),g=[]
for(const e of l[ap]()[cI]())g[ab]<2&&h&&d(e)===h&&g[aS](["Here before: ",e])
if(a.day&&m&&a.day-m>=5)for(const e of l[ap]()[cI]())g[ab]<2&&!g[aw](t=>t[1]===e)&&g[aS](["Last time: ",e])
const w=e=>e.moved.reduce((e,[,t,n])=>e+("fear"===t?-n:+n),0),y=f[ac](e=>e.weight)[cI]()[cS]((e,t)=>t.weight-e.weight),k=y.shift(),b=k&&(y[ba](e=>w(e)*w(k)<0)||y[0]),S=f[ac](e=>e===k||e===b),v=()=>o[ac](e=>!_()[ad](e[ah](/^(Day \d+), ([^:]+): (.*?)\.?$/,"$1: $3 ($2)."))),_=()=>"mattered most: "+S.map(e=>e[a4])[aW](b0)
b&&(r+p[aW](b0)+_()+(v().at(-1)||""))[ab]+4>u&&S.splice(S.indexOf(b),1),k&&p[aS](_())
let x=(r+p[aW](b0))[ab],I=[],$=[]
const T=e=>x+e[ab]+2<=u,M=v()[cI]()
M[ab]&&(I[aS](M[0]),x+=M[0][ab]+2)
for(const[e,t]of g){const n=e+t
T(n)&&($[aS](n),x+=n[ab]+2)}for(const e of M[ap](1)){if(!T(e))break
I[aD](e),x+=e[ab]+2}const C=!(I[ab]!==M[ab]||l[ab]||k&&S[ab]!==f[ab])
return r+(p[av](I,$)[aW](b0)||"the name and face only")+bC+(s?"":C?" Nothing else.":" Older memories exist.")}const Re=e=>M(e)[ac](e=>e&&!e[ao]&&!e.of&&e[aM]&&[aO,cJ][ad](e[aM][ag]))
function De(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function We(e,t){return e?e.next?{...e,next:We(e.next,t)}:e[ai]&&t[ai]&&e[ai][al]!==t[ai][al]?{...e,next:t}:{...De(e,t),t:e.t,ok:e.ok||t.ok}:t}const Fe=/parched|thirst|dehydrated|no water/i,Ae=e=>{const t=Number(String(e??"")[ar]("/")[0].trim())
return Number.isFinite(t)?t:0}
function Le(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,f=3===t&&r.cook&&!i&&!a,d=Ae(e.hp),u=Ae(e.max_hp),h=Ae(e[b1]),p=Ae(e.max_stamina),m=Ae(e.health_increment),g=Ae(e.stamina_increment)
let w=d,y=h,k=""
const b=e=>{k=k?k+b0+e:e}
if(i)k="thirst: rest restores nothing"
else if(4===t)w=a?d:u,y=a?s(p,h+l((p-h)/2)):p,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*m,c=a?l(e*g/2):e*g
w=s(u,d+i+(r[ck]&&!a&&e?m:0)),r[ck]&&!a&&e&&(k="treated by "+r[ck]+" (Field Medic): +1 Health Increment"),y=s(p,h+c),a&&(k="hungry: no Health, half Stamina"),n>0&&b("already recovered this scene")}if(f&&(y=p,b("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cy]||e[b2]||[])[aw](e=>e&&e[bc]&&(b3===e[bc][cx]||b3===e[bc][bF]||/^fast healing$/i[aF](String(e[bc][al]||e[bc][aq]||""))))&&w<u){const e=l(1.5*m)
w=s(u,w+e),b("Fast Healing +"+e+" Health")}if(w>d&&(e.flaw_files||[])[aw](e=>e&&"slow-healing"===e.key)){const e=c((w-d)/2)
b("Slow Healing: half the Health back (+"+e+", not +"+(w-d)+")"),w=d+e}return{hp0:d,st0:h,maxSt:p,newHp:w,newSt:y,note:k,fed:f}}const Oe=e=>ke(f(e||"")[ar](c_)[0])[ah](/-battle-map$/,""),qe=e=>e&&bo!==e.vital_status&&bo!==e[aP]
async function Be(game,e,t,a,r,s){const c=u(P(game)||0),d=Re(e).map(e=>e[al]),h=Oe(a),p=await G(game,aG)||{},m=await Q(game,!0),g={...m[cs]}
let w=g[a1]
const y=(p.all||p.who||[])[ac]((e,t,n)=>e&&n.indexOf(e)===t),k=null!=p[ai]&&p[ai]!==h,b=y[ab]&&(k||!d[ab])&&c-(p.since||0)>=4,S=w
for(;w&&(!w.who?.[ab]&&!w.facts?.[ab]||!w.ok&&(w.t||0)-(p.since||0)<4);)w=w.next||null
w&&!w.ok&&(w={...w,ok:!0}),b&&(w=We(w,{...p.record,who:y,t:c,ok:!0})),w?g[a1]=w:delete g[a1]
const v=null==p[ai]||k||!y[ab]&&d[ab]>0||b,_=v?{...p,place:h,who:d,all:d,since:c}:{...p,who:d,all:y[av](d[ac](e=>!y[ad](e)))},x=p[bm],I=e[bn]||r?.jobs?.[aN]?.[cl]
I&&x&&!x[c2]&&(_[bm]={...x,away:!0}),I||!e[ai]||aT!==e[ai][aM]?.[ag]||x&&!x[c2]&&x[ai]===a||(_[bm]={place:a,turn:c})
const $=function(e){const t=(e[aj]||[])[ac](e=>!e[b4]||b5!==e[b4].how)
return{place:e[ai]&&{name:e[ai][al],file:e[ai][aM]||null},time:e[bi],present:t.map(e=>e[al]),who:t[ac](e=>!e[ao]&&e[aM]&&[aO,cJ][ad](e[aM][ag])).map(e=>e[al]),facts:[]}}(e),M=p.record,C=M?.[ai],E=$[ai]?.[aM],R=Oe(C?.[al])===h,D=C?.[aM]
if(E?.[aa]&&E[aa]===D?.[aa]?$[ai][aM]=D:R&&D&&!E&&($[ai]=C),_.record=(!v||null==p[ai]&&R)&&M?De(M,$):$,_.recovery=await async function(game,e,t,a,i,r,s,c,d,u,h){const p=a.recovery,m=c?.jobs||{},g=c?.[bx]?.now||{}
if(p?.hold||m[cu]?.pending)return p||null
const w=e[ai]
if(!w?.[al]||ee(Z(e))[aw](e=>N(e.ref?.[al])===N(w[al]))||e[bn]||te(e)||Ve[aF](w[al])||/(^Battleground$| Battle Map$)/i[aF](w[al])||d.sea||d[am]||c?.[cs]?.[ax]||e[aR][aw](e=>[aL,bH][ad](e[al]))||m[aH]||[cz,b6][aw](e=>m[e]&&h-(m[e].n||0)<=2)||g[aE]||g.on||g.close||g.next)return null
const y=t[af],k=function(e,t){const n=(a=T(e,cv),(a?.[a6]||[])[ac](e=>c$===e.kind&&"Player faction"!==e[bw])[aC](e=>e[a0]||[])).map(e=>e.ref)
var a
const i=new Map
for(const a of e[aj])a.of||a.out||bj===a[bI]||b5===a[b4]?.how||(a[ao]?i.set(t[af],a[aM]):aO===a[aM]?.[ag]&&a[aM][aa]&&(cU===a[bI]||n[aw](e=>e?.[aa]?e[aa]===a[aM][aa]:N(e?.[al])===N(a[al])))&&i.set(a[aM][aa],a[aM]))
return i}(e,t),b=[...k.keys()]
if(!k.has(y))return null
const S={since:!s&&p?p.since:h,crew:b},v=p&&h-o(a.since,p.since)>=4,_=!a.who?.[ab]&&c?.[cs]?.[a1]?.[ai]?.[al]===a.record?.[ai]?.[al]
if(v&&!_&&(i||r&&a.who?.[ab])&&p[cj][ad](y)){const t=[y,...p[cj][ac](e=>e!==y&&k.has(e))]
S.paid={t:h,time:e[bi],ids:[],due:t}}else p?.paid&&(p.paid.t===h||p.paid.due[ab]||!s&&p.paid[bi]===e[bi])&&(S.paid=p.paid)
return S.paid?.due[ab]&&!d.met&&await async function(game,e,t,a,i,r){const s=e[af],c=a.due[ac](e=>t.has(e)),d=c[ap](0,6)
a.due=c[ap](d[ab])
const u=d[ac](e=>e!==s).map(e=>t.get(e)),h=(d[ad](s)?[e]:[])[av](u[ab]?await game.files("Character").getMany(u):[])[ac](qe)
a[ck]||(a[ck]=h[ba](e=>((e,t)=>(e.skill_files||[])[aw](e=>e&&e.key===t)||(e[cy]||e[b2]||[])[aw](e=>e&&e[bc]&&(e[bc][cx]===t||e[bc][bF]===t)))(e,"field-medic"))?.[aq]||null,a[ck]&&a.due[aS](...n(a.extra||{})))
const p=[],m=r.Wounded&&(r.Wounded={...r.Wounded})
for(const e of h){const t=e[af],n=(e.conditions||[]).map(f),i=t=>Le(e,1,0,n[aw](e=>/hungry|no food|^starving$/i[aF](e)),n[aw](e=>Fe[aF](e)),{medic:t})
let{hp0:r,st0:s,newHp:c,newSt:d}=i(a[ck])
if(a.extra?.[t])c=l(Ae(e.max_hp),r+a.extra[t]),d=s
else if(a.ids[aS](t),!a[ck]&&a.due[ab]){const e=i(!0).newHp-c
e>0&&((a.extra||={})[t]=e)}const u={}
c>r&&(u.hp=c),d>s&&(u[b1]=d),null==u.hp&&null==u[b1]||(await e[bY](u),p[aS](e[aq]+" +"+o(0,c-r)+" Health, +"+o(0,d-s)+" Stamina")),m&&t in m&&(c>=e.max_hp&&d>=e.max_stamina?delete m[t]:m[t]=a[bi]||null)}a.due[ab]||delete a.extra,p[ab]&&(i[b7]=p)}(game,t,k,S.paid,d,u),S}(game,e,t,p,k,b,v,r,s,g,c),w===S&&i(_)===i(g[aG])||await m[bY]({marks:{...g,"Scene cast":_}}),!w)return null
const W=w.who[aW](b_)||t[aq],F=["Place: "+(w[ai]&&w[ai][al]||a||aA),"Present: "+(w.present||[t[aq],...w.who])[aW](b_),...w.facts||[]],A="The scene with "+j(W,46)+" is over: run Meet with scene as scene_call shows."
return{end:w,step:L(A,"Meet with scene for the finished scene in scene_call"),how:"Finished scene. "+F[aW](cV)+". If a bond changed (incl. companion-to-companion), send a, b, change, why, current to Meet (b_change: none if only a changed). Use place_saw for public events. Else use scene {nothing: true}."}}const He=e=>Number.isSafeInteger(e)&&e>=0
function Ke(e){const t=e?.[bw]??e,n=a7==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bP](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][bd]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return He(i)?i:null}const Ve=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,Qe=["Sea","Battle Map","Ship"]
async function Ue(game,e,t,n){if(!e||aT!==e[ag])return!1
if(n[aw](e=>e&&ke(e)===ke(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!Qe[ad](t.type)}catch(e){if(e&&an===e.code)throw e
return!1}}const Je=(e,t)=>{const[n,a]=f(e||"")[ar](bJ)
return n===f(t)&&u(a)||0},Ge=(e=" to bring the voyage up to date.")=>L(aU+S+e,S)
async function Xe(game,e,t){if(!e?.[aa]||!t)return!1
try{const n=bA===e[ag]?(await game.files("Ship Compartment").get(e))?.ship?.referenceId:e[aa]
return!!n&&n===(await game.files("Ship").get(t))?.$referenceId}catch(e){return w(e,1),!1}}function ze(e,t){const n=e?.chart,a=t[ai]?.[aM]
return!(t[bn]||aT!==a?.[ag]||!a[aa])&&(n?!n.deck&&t[ai][al]===n[al]&&(n.ref?n.ref===a[aa]:n.id===oe({$slug:ke(n[al]),$referenceId:a[aa]})):Ve[aF](t[ai][al]))}const Ye={marine:["marines","a Marine","Marines and Government officials salute and"+B,"Marines and officials"+B],revolutionary:["revolutionary-army","a Revolutionary, in secret","Revolutionaries are comrades; Marines, officials and Cipher Pol arrest or attack them if known."],"cipher-pol":["cipher-pol","a Cipher Pol agent, in secret","Officials obey the badge; pirates, criminals and Revolutionaries are targets."],civilian:["","a civilian","Marines and townsfolk treat them as a citizen until they break the law."],pirate:["","","","Its crew are crewmates; Marines hunt them with that crew; rival crews are foes."]},Ze=(e,t,n)=>e[c3][t+1]?"Merit "+(n||0)+b8+(e[c3][t+1][5]||0)+" for "+e[c3][t+1][0]:"The top of the ladder",et={marine:["the Marines",_+"deserted the Marines: no rank. Marines arrest them on sight and a bounty can follow."],"cipher-pol":["Cipher Pol",_+"is rogue Cipher Pol: no rank. Cipher Pol and Marines hunt them; a bounty can follow."],revolutionary:["the Revolutionary Army",_+"was cast out of the Revolutionary Army: no rank. Its cells are closed to them; the Government still hunts them."]},tt=(e,t)=>(e?.[ay]||[])[aw](e=>e?.kind===t)
const nt=["valor-skill","valor-flaw","technique"],at=["effective_skills","effective_flaws","technique_entries","technique_files","kit_files","innate","race_mods"],it=["skill_grants","ego_major_grants","technique_grants","wielder_techniques","ego_techniques"],rt={slug:"world-clock",referenceId:"01a20862-791c-759e-bdbf-fef7646a4462",fileTypeSlug:"world-clock"}
function st(e,t,n){if(e&&bq==typeof e&&!(n>6))if(Array.isArray(e))for(const a of e)st(a,t,n+1)
else if(!t(e))for(const a in e)st(e[a],t,n+1)}function ot(e,t,n){const a=new Set,i=new Map,r=e=>{for(const t of[][av](e||[]))t&&bq==typeof t&&t[aa]&&a.add(t[aa])}
for(const[t,n]of[[b2,bc],["flaws","flaw"],[cA,a8]])for(const a of e[t]||[])r(a?.[n])
const s=e=>!(!e[aa]||!nt[ad](e[ag])||(a.has(e[aa])||i.has(e[aa])||i.set(e[aa],{slug:e[cx],referenceId:e[aa],fileTypeSlug:e[ag]}),0))
for(const t of at)st(e[t],s,0)
for(const e of t||[])if(e)for(const t of it)st(e[t],s,0)
for(const e of n||[])e&&st(e.skill_grants,s,0)
const o=[...i.values()][cS]((e,t)=>e[ag]+e[cx]<t[ag]+t[cx]?-1:1)
return null!=e.profile?.birth_year&&o[aS]({...rt}),o}const lt=e=>(e.inventory||[]).map(e=>e?.item)[ac](Boolean),ct=e=>{const t=[]
for(const n of e||[])if(n)for(const e of it[ap](2))st(n[e],e=>e[aa]&&a8===e[ag]&&(t[aS](e),!0),0)
return t},ft=e=>(e||[]).map(e=>e?.[aa]||e?.[cx]||e||"")[cS]()[aW](","),dt={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:'Run first every reply, with input {reply: "now"}. Follow its first step.',beforeNarrationTrigger:'Every reply: run it first with input {reply: "now"}, before you write.',afterNarrationTrigger:"A reply was just told.",visibility:"gm",input:{reply:{type:"string",optional:true,description:'Always "now".'}},async run(F,{game}){const B=p()
let V=await game.currentState.get()
const J=["Now","Then","Around","Also around","Moon","Side"],Y=(...e)=>game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:e[aC]((e,t)=>e||t<2?[{kind:a4,label:J[t],text:e}]:[])}}})
let re=null,Se=!1
const Ce=!!T(V,aL),Pe=e=>G(game,e),je=(e,t)=>X(game,e,t),De=await Q(game,!1),We=De?.[bx]?.now||{},Fe=async(e,t=I)=>(await Y(t),{tell_them:e,next_call:t})
if(We.close)return Fe("The last fight's wrap-up is waiting (XP, loot, what people saw). Run Fight: it finishes that and starts no new fight.")
if(We.on&&!Ce){const e="Run Fight with break_off set to why the fight stopped, in one line."
return Fe("The fight was never closed. "+e,e)}if(Ce&&null!=We.wait)return Fe(I)
const Ae=Ce?{}:De?.jobs||{},Le=Ae[cz],qe=V[ai]?.[aM]?.[aa],Qe=P(game)||0
if(Le&&Qe-(Le.n||0)<=2&&qe&&qe===Le.to)return Fe("The fight at "+Le[al]+" has not started. "+I+" It brings the fighters along and starts the fight.")
const nt=Ae[b6]
if(nt?.c&&Qe-(nt.n||0)<=2&&(qe===nt.at||qe===nt.back))return Fe("The fight is over but nobody is back in "+nt[al]+" yet. "+I+" It "+(qe===nt.at?"gives the update() that goes back.":"brings everyone back onto their squares."))
const at=Ae[aH]
if(at?.f?.[ab]&&at.r?.[ab]){if(function(e,t,n){if(!(n>=t.n&&n-t.n<=2))return!1
const a=t.f.map(t=>e[aj][ba](e=>se(t,e))),i=function(e,t){return t.map(t=>JSON[a_]([ie(e),e[bi],e.purpose,e[aj][ac](e=>se(t,e)).map(e=>[e[al],(e[aM]||e.of)?.[aa],e[bI],!!e[ao],b5===e[b4]?.how])[cS]()]))}(e,t.f)
return a.every((e,n)=>e?!(e.out||!((ae(e)??1)>0)||e[b4]&&"sensed"!==e[b4].how||t.stamp&&t.stamp[n]!==i[n]):void 0)&&a[aw](e=>e[ao])&&a[aw](e=>!e[ao]&&bj===e[bI])&&(t.stamp||t.r.every(e=>a[aw](t=>t[al]===e[al]&&(t[ao]?cU:t[bI])===e[bI])))}(V,at,Qe))return Fe($)
await z(game,aH,null)}const it=await async function(game,e){const t=e[aj][ba](e=>e[ao]),n=dt[t?.[aM]?.[aa]]
if(!n||e[bn]||e[aR][aw](e=>aL===e[al]))return null
const[a,i,r,s="Location"]=n,o=(t,n)=>e[aR][ba](e=>e[al]===t)?.[a6][ba](e=>e[bw]===n),l="Set the opening in "+a+b9+i+ca+r+aI,c=o(cW,"Now")?.[a4],f="Place "+t[al]+b9+i+" in "+a+aI,d=c===l||c===f,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[ai]?.[aM]?.[aa]
if(!d&&(game.currentTurn>1||!o(a2,cB)?.items?.[aw](e=>"Decide what to do about the trouble in front of you."===e[a4]&&(!e.state||"open"===e.state))))return null
if("Not set"!==o(a2,aZ)?.[a4]||br!==o(bM,cX)?.[a4]||"Not established"!==o(bD,"Event")?.[a4])return null
const h=await game.files(s).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[ai]?.[aM]?.[aa]!==h[af]
if(p&&!u)return null
const m=e[aj][ba](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[aM]?.[aa]),g=cY===r?null:await game.files("Character").get(r)
if(!g&&cY!==r)return{tell_them:"Find the original Character file for "+r+" before opening at "+a+bC}
const w=e[aj][aw](e=>g?e[aM]?.[aa]===g[af]:e[al]===r),y=!p&&!m&&w
if(y&&(t.area===i||c===f||!t.area&&!e.map&&d))return null
const k=[],b=(e,t,n)=>k[aS]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aj,m[al]),p&&b("set",ai,oe(h)),!p&&w||b("add",aj,{...g?{id:oe(g)}:{name:r,what:"A deckhand on a moored pirate launch"},position:i,how:"here",side:"Rika"===r?cU:"neutral"}),(p||t.area!==i)&&b("set","people["+t[al]+"].position",i)
const S=y?f:l
return c!==S&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:[{kind:a4,label:"Now",text:S}]}}}),{tell_them:"Open in "+a+b9+i+ca+r+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[a_]({edits:k})+")"}}(game,V)
if(it)return it
if(!Ce&&await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ai]?.[aM]?.[aa]&&(await G(game,bN)||"High Noon — Corrida Colosseum Combat Crucible"===e[bi])}(game,V)){const e=V[aj][ba](e=>e[ao])
if(!e)return{tell_them:"No player character has joined yet. "+x+bC,next_call:null}
await Pe(bN)||await je(bN,!0)
const t=We[aE],n=t?$:'For a duel, run Fight with fighters: [{"name":"<exact scene name>"}]. Fight sets sides. Ask who to face if unset.'
await Y(n)
const a=t?"":" If absent, add them to Arena Floor with update() first."
return{player_voice:W({$name:e[al]}),tell_them:"Corrida Combat Trials. Skip the calendar and season. "+n+a,next_call:t?I:null}}if(!Ce&&(V[aj][aw](e=>!(e[ao]||e[aM]||e.of||e.out))||await Pe("Promoted"))){Se=!0
try{const e=await scripts.meet({extras:!0})
re=e[aY]?e[aY]:null,V=await game.currentState.get()}catch(e){if(e?.code)throw e}}const rt={met:Se,start:B},st=await async function(game,a,r={}){const s=[],o=(e,t)=>s[aS](L(e,t)),l=(e,t)=>X(game,e,t),c=P(game),m=a[aR]||[],w=e=>T(a,e),_=a[bn],$=a[bi],R=await game.playerCharacter()
if(r.pc=R,!R)return[L("No player character has joined yet: greet the player and wait.")]
const W=R[aq],F=w(aL)
r[bx]=!!F
const B=F?.[a6]?.[ba](e=>"order"===e.kind),V=F?null:await Q(game,!1),U=V?.[cs]||{}
let J=V?.jobs||{}
const Y=J[aN],re=U[ax]&&Y,se=!re&&w(bM),oe=D(se,cX),fe=D(se,bs),ue=n(U[aK]?.[bo]||{})
r[bo]=h(ue.map(ke))
const be=/^No season planned/i[aF](oe),Se=re||F||be?null:await async function(game,e,t){const n=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[ba](e=>a2===e[al])||{})[a6]||[],i=n&&n[al]?n[al]:String((a[ba](e=>aZ===e[bw])||{})[a4]||"").trim()
return!i||/^not set$/i[aF](i)?null:game.files("Arc").get(i)}(game,t,e)
return n&&"active"===n[bb]?n:null}(game,m,U),ve=w(a2),_e=E(ve,"Current Arc & Adventure")
if(Se&&a4===_e?.kind){const{name:e,...t}=ve,n=t[a6][ac](e=>e!==_e)
await game.currentState.update({trackers:{"Quest log":{...t,fields:n}}})}const xe=J[cK],Ie=E(w("Sail confirmation"),"Plan")?.[a4],Te=R.scene_state?.card_marks||[],Ce=!_&&Ie&&Te[ba](e=>e[ak]("sail:"+Ie+bJ))
!xe||xe.accepted||Ce||_||Y?.[aV]||xe[bi]===$||Ie&&Ie!==xe.id||(J={...J,"Sail plan":null},await z(game,cK,null),Ie&&await game.currentState.update({trackers:{"Sail confirmation":null}}))
const Pe=a[ai]?.[aM],Ne=te(a),je=re&&Ne&&await Xe(game,Pe,Y.ship),Ee=V?.[bx]?.now,Re=w(bH),De=Ee?.[aE]||Ee?.next,We=!U.Defeat?.[b$]&&U.Defeat,Fe=function(game,e,n,a,i){const r=n[cb]
if(a||=n["Sea offer"],a?.key&&a.key!==r?.key&&!(r?.[cG]>a[cG])&&e[ad]("wu:"+a.key+":yes"))return a
const[s,o]=f(n["World offer"]||"")[ar](bJ),l=[{turn:i?.[c4]||0,key:i?.key},...t(n["World departures"]||{}),{turn:u(s),key:"after "+o+" at turn "+s}][cS]((e,t)=>t[cG]-e[cG])[0]
if(!l[cG]||r?.key===l.key||r?.[cG]>l[cG]||l.key?.[ak]("season:"))return!1
const c="wu:"+l.key+":"
return e[ad](c+"yes")?l:P(game)<=l[cG]+2&&!e[ad](c+"no")}(game,Te,U,J[cb]||U["Defeat update"],We)
if(We&&(!We.key||Fe?.key===We.key))return[qe(We.ready&&Fe?.key)]
if(We?.[c4]===c&&!0===Fe)return[O("Wait for the World Update choice.")]
const Ae=F||(re||Ce)&&(De||Re||M(a)[aw](e=>bj===e[bI]&&!e.out))||re&&(Ne&&!je||null!=Y.stopped||Y.manual?.stop),Le=re&&!Ae&&ze(Y,a)
if((re||Ce)&&!Ae){const e=Ke($)
if(null==e&&Le&&U[bR]!==c)return await l(bR,c),[Ge(" to board. Ask for Day N, HH:MM if unknown.")]
if(re&&null!=e&&!He(Y[aE]))return[O("Ask when this leg began. Wait for the answer. Run "+S+" and departed Day N, HH:MM.")]
if(null==e||re&&e<Y[aE])return[O("Wait for the current Day N, HH:MM. Ask if unknown. Set it.")]}if(!Ae&&!_){if(Y?.manual&&Te[aw](e=>e[ak]("watch:")))return[Ge(" for the chosen heading.")]
if(Ce){const e=Ce.endsWith("|hand")?"will steer by hand":"confirmed the Set sail card",t="Sail with cast_off true"
return[L("The player "+e+": run "+t+" alone. Follow its next_call first.",t)]}if(je&&Y[aV]?.onDeck&&!Y[cl]&&Ie){if(U[aK]?.sail===Ie)return[Ge()]
const e="Next Canon Event with leaving true"
return[L(aU+e+". Leave travel unset.",e)]}if(!(U[ax]||Re||De||Fe||U[bS])){const e=(await game.messages()).at(-1)
if("player"===e?.role&&e[cG]>=c-1&&e[aO]===W&&/\b(set sail|cast off|weigh anchor|sailing card|plot (?:a|our|my|the) (?:next )?(?:course|leg)|push (?:the|my|our) (?:boat|ship|skiff|raft) off|push off (?:from )?the (?:pier|dock))\b/i[aF](e[a4])&&!/\b(don['’]t|not|never|won['’]t)\b/i[aF](e[a4])){const e="Sail with "+(xe?"cast_off":"plan")+" true"
return[xe?L(aU+e+". Follow its answer.",e):O(aU+e+". Add only a named destination. "+x+bC,e)]}}}function qe(e,t){if(De||J[aH])return L(I,bK)
const n=J[cu]?.pending
if(n){const e="Rest and Recover with pause_id: "+i(n[0])
return L(aU+e+bC,e)}if(Re||U[aG]?.recovery?.hold)return L((Re?"After the Challenge, when safe,":"When safe,")+" run Rest and Recover with pause breather.")
if(!e){if(We.ready||We.chosen)return L(aU+v+"no input to finish the aftermath.",v+"no input")
const e=v+"defeat_id "+i(We.id)+", victor their full name and defeat capture, leave or kill"
return L(aU+e+". Decide for "+We.winners.map(e=>e[al])[aW](b_)+" by motive and opportunity. Leave the player's words and actions to them.",e)}const a=v+"update_key "+e
return L((t?"The player pressed Yes on the finale's update. ":"")+aU+a+" until it says done.",a)}const Qe=e=>[L((e?"The finale":"Every episode")+" is played. Run "+v+"season true: it closes the season and offers its card."+(e?" Stop at the choice.":""),v+cm)],Ye=U[bS]
if(!F&&Ye){if(!Ye.closed||null==Ye[c4])return Qe(!0)
const e="finale:"+Ye.update_key+":",t=L("Open the next season with Plan Season new_arc true.",k)
if(!Ye.done&&!Te[ad](e+"no"))return Te[ad](e+"yes")?[qe(Ye.update_key,!0)]:Ye[c4]!==game.currentTurn?[O("The finale's World Update card is unanswered: run World Update with season true to show it again. "+x+cC,v+cm)]:[O("The finale's World Update card is ready. "+x+cC)]
if(!re)return[t]
r.next=t}if(Se?.[bL]?.[ab]&&Se[bL].every(e=>cc===e[bb]))return Qe(!1)
const Ze=(e=>e?.[bL]?.[ba](e=>e&&cc!==e[bb])||null)(Se),et=Ze?.[ai]||Se?.[aT]?.[cx],nt=_&&!a[ai],at=C(a)||"",it=et&&(nt||at&&ke(et)!==ke(at))?await Me(game):null
r.atlas=it
const rt=(!Ze?.[bp]||Ze[ai])&&(it?.[ba](et)||it?.[ba](Se?.[aT]?.[cx]))
let st=it?.[ba](at)
at&&(st||et&&ke(et)===ke(at))?Ne||U[aQ]===at||await l(aQ,at):rt&&!nt&&U[aQ]&&(st=it[ba](U[aQ]))
const ot=rt&&(nt||st&&rt.island!==st.island&&ke(rt[bf])!==ke(st[bf]))
if(F){const e=B?.current,t=function(e,t){const n=e=>t[aw](t=>N(e[al])===N(t[al])||N(e[al])[ak](N(t[al])+cw)),a=e=>!e[aM]&&e.of&&(e.of[aa]||e.of[al]),i=e[aj][ac](n).map(a)[ac](Boolean)
return e=>n(e)||i[ad](a(e))}(a,B?.[a0]||[]),n=M(a)[ac](e=>bj===e[bI]&&t(e)),i=B&&n.every(e=>e.out||(ae(e)??1)<=0)&&(n[0]||(await async function(game,e,t){const n=await G(game,"Cleared Flunkies")
return n?.[ai]===ie(e)&&n[bx]===(e=>e?.[a6][ba](e=>"Fight ID"===e[bw])?.[a4]||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,a,F))[aw](e=>bj===e[bI])),r="A fight is running",s=", round "+(B?.round||1)
i?o(r+" and no foe stands: run Fight to close it.",bK):Te[aw](e=>e[ak]("act:"))?o("Run Fight with {}. The player's choices are saved.",bK):N(e)===N(W)&&R.hp>0&&!M(a)[aw](e=>e[ao]&&e.out)?o(r+s+", and it is "+W+"'s turn: run Fight while their words or press are unplayed, else run playerTurn, then answer in story text."):o(r+s+": run Fight.",bK)}const lt=R[ay]||[],ct=e=>tt(R,e),ft=cH===R[bg],dt=R.level||1,ut="Upgrade Kit with who "+W,ht=" with character "+W,pt="Spend Points"+ht,mt="Build Technique"+ht,gt=(e,t,n="")=>O(W+e+": run "+t+n+az,t),wt=ct(aE),yt=R.creation_start_location,kt=yt?.[aa]||yt?.[cx]?yt:null,bt=ct("build"),St=R.technique_view?.[aw](e=>bB===e?.grant_source&&N(e[al])[ak](N(W)+":")),vt=!bt&&(R[bI]||dt<=1&&!kt),_t=R.points||{},xt=_t[bc]?.remaining||0,It=!St&&(R[bI]||R[bg])&&_t[a8]?.remaining>0,$t=!bt&&!wt&&!St,Tt="quick"===R[c5],Mt=R[bI]&&dt>1&&_t.attribute?.remaining>0&&!ct("start-level"),Ct=!bt||!wt||It||Mt
if(!F&&!bt&&ct("own-kit")&&!ct(bT))return s[aS](gt(" builds their own Kit first",ut)),s
if(Tt&&Ct&&!F)return o(W+" chose Quick Start when they were made: run Quick Start.","Quick Start"),s
const Pt=xt>0||vt&&R[bI]
if(Pt&&$t&&(ft||vt)&&"guided"!==R[c5])return s[aS]({...O("Ask: Quick Start or step by step? Quick, or they asked for a fast setup: run Quick Start. Step by step: run "+pt+bC),card:1}),s
Pt&&(ft||vt)?s[aS](gt(xt>0?cD+xt+" Skill Points to spend":" has not chosen Skills and Flaws yet",pt)):ft&&s[aS](O(W+"'s sheet is a draft: show the build and wait for the player to accept it."))
const Nt=oe&&!be,jt=D(ve,aZ).trim(),Et=/^not set$/i[aF](jt)&&br===oe,Rt=g(R.kit_points)?R.kit_points:3,Dt=f(U[cL]||"")[ar](bJ),Wt=f(R.$id||W),Ft=f(c||0),At=Dt[0]===Wt&&u(Dt[2])||0,Lt=At&&Dt[1]===Ft,Ot=!F&&It&&Rt>0&&(Lt||At<3)&&wt&&!ct("kit-start")&&!ct(bT)
let qt=!1
const Bt=w(bD),Ht=D(Bt,"Event").trim(),Kt=!Ht||/^Not established$/i[aF](Ht),Vt=!wt&&(bt||!kt&&["ready",cH][ad](R[bg]))
if(!F&&!re&&!Nt&&(Et||(!jt||/^not set$/i[aF](jt))&&Kt)&&(dt<=1||bt||ft)){const e=kt?f(kt[cx]||"")[ar](c0)[ac](d).map(e=>e[0].toUpperCase()+e[ap](1))[aW](cw):""
if(Vt)qt=!0,s[aS](gt(" has not chosen where the story starts",pt+" and start true",","))
else if(Pe?.[aa]&&kt?.[aa]&&Pe[aa]!==kt[aa]){qt=!0
const t=Ot?ut:It?mt:Kt?b:Et?k:null
o("The story starts in "+e+": set place to "+e+" with update(), with only "+W+" there."+(t?" Then run "+t+bC:""),t)}}if(r.busy=qt||ft||(dt<=1||R[bI])&&!bt,!qt&&Ot)return Lt?(o(W+"'s Kit card is open: play on from where the story stood."),s):(s[aS](At?L(W+" still has "+Rt+cn+q):gt(cD+Rt+cn,ut)),await l(cL,Wt+bJ+Ft+bJ+(At+1)),s)
if(!qt&&It&&(qt=!0,s[aS]({...L(W+" has no move of their own yet: run "+mt+bC,mt),idle:re||Nt})),!F&&!qt&&bt&&wt&&Mt&&(qt=!0,s[aS](gt(" starts at level "+R.level+" with points to spend","apply-level"+ht+" and spend true",","))),F||qt||r.busy||!Kt||o("The canon clock is not set: run "+b+bC,b),F||qt||(Et?o("No season is planned: run "+k+" and follow its next_call.",k):/^Skeleton:/[aF](oe)&&o("The season is rolled but not written: run "+y+", then write the season and episodes it asks for in one call.",y)),!F){const t=Pe
if(re&&!Ae){const e=je&&Ke($)>=Y[aE]+60*Y.hours,n=e?await async function(game,e,t){const n=Ke(t)
if(!e||!e.ship||null!==n&&null!=e[aE]&&(n-e[aE])/60<e.hours-.5)return null
let a=null
try{const t=await game.files("Ship").get(e.ship)
a=t&&(await t.relations()).inside}catch(e){if([an,cR,bX][ad](e&&e.code))throw e
return null}return a&&a[aq]&&a[af]!==e.berth&&![e.port,e.from][aw](e=>e&&ke(e)===ke(a[aq]))&&await Ue(game,{referenceId:a[af],slug:a[bF],fileTypeSlug:aT},a[aq],[e[c6],e[bU],e.goal?.[al]])?a:null}(game,Y,$):null,o=n?{...a,place:{name:n[aq]}}:a
if(e&&(r.dock=n?i({$name:n[aq],$referenceId:n[af],$slug:n[bF]}):"none"),function(e,t,n){const a=Ke(t[bi]),i=(a-e[aE])/60,r=t[ai],s=!(!r||n||t[bn]||Ve[aF](r[al]))
return e[aV]&&!e.left?!s||i>=6||[e[c6],e.goal?.[al],e[bU]][aw](e=>e&&ke(e)===ke(r[al])):s&&!ze(e,t)||i>=e.hours||null!=e.rationDays&&(e=>Math.floor((e+24-12)/24))((a-(e.rationStart??e[aE]))/60)>e.rationDays}(Y,o,(Ne||!t&&(!Y[aV]||Y.left))&&!n)){const e=!!o[ai]&&!_&&!Ve[aF](o[ai][al])&&(!!n||await Ue(game,t,o[ai][al],[Y[c6],Y[bU],Y.goal?.[al]])),a=ke(o[ai]?.[al])+bJ+Y[aE]+bJ+($||"")
e?U[au]===a||xe&&!xe.accepted&&xe[bi]===$&&Ie===xe.id||(Je(U[a3],Y[aE])<3?r[am]=a:U[au]===Y[aE]+cM||s[0]?.[cd]||(await l(au,Y[aE]+cM),s[aD](L("The voyage stays open: Sail failed 3 times to end it. To sail on, run Sail with plan true for a new voyage.")))):s[aS](Ge())}}else!Ae&&U[ax]&&s[aS](Ge())
const n=f(U[cf]||"")
if(n&&!Ae){const[e,a,i]=n[ar](bJ)
if(r[am]&&r.dock&&"none"!==r.dock);else if(re?je&&Y.ship===e:t?Ne&&await Xe(game,t,e):N(at)===N(e)){re||o("When "+e+" reaches "+(a||"land")+", set place to "+(a||"the island")+ca+e+" as the ride: it carries the ship to its dock.")
const t=A($).day;/\bday\s+\d+/i[aF](f($||""))&&/^\d+$/[aF](i||"")&&t>u(i)&&(r.sea=!0)}else _||re||await l(cf,null)}!Ae&&U["Sheets due"]&&(r.sea=!0)
const c=at,h=U["Dossier given"],p=e=>ke(f(e||"")[ar](c_)[0])
if(!r.busy){r.end=await Be(game,a,R,c,V,r)
const e=Ze?.[bp]&&!ot&&await async function(game,e){const t=j(D(e,cg),50)[ah](/\|/g,"/")
if(!t)return 0
const n=f(await G(game,bV)||"")[ar](bJ),a=f(P(game)||0),i=n[0]!==t?1:n[2]===a?u(n[1])||1:(u(n[1])||0)+1
return n[0]===t&&n[1]===f(i)&&n[2]===a||await X(game,bV,t+bJ+i+bJ+a),i}(game,se)
r[bZ]=await async function(game,e,t,n,a,i,r){if(!e||!t?.[bp])return null
let s=a?.arc===e[aq]&&a.episode===t[aB]?a:null
if(s&&!s.handled){const n=P(game)
return s.seen!==n&&await X(game,a$,s={...s,seen:n,shown:(s.shown||0)+1}),s.shown>4&&s.shown%4?null:{...s,draft:ye(e,t[aB],s)}}const o=u(i?.t||P(game)||0)
if(a?.arc===e[aq]&&o<=a[cG]||!i&&(s||!(r>=10)))return null
const l={arc:e[aq],episode:t[aB],turn:o,place:i?.[ai]?.[al]||C(n)||"At sea",source:i?"scene":"watch"}
return await X(game,a$,l),{...l,draft:ye(e,t[aB])}}(game,Se,Ze,a,U[a$],r.end?.end,e),r[bZ]&&o("Check episode "+Ze[aB]+": run Plan Season with check: episode_check.",(Qt=r[bZ],"Run Plan Season with check "+JSON[a_](we(Qt))+bC)[ap](4,-1))}const m=J.Awards?.pending?.[0],g=e=>(f(e).match(/^Run Award XP .*transaction_key (\S+)\.$/)||[])[1],w=e(U[bu]?.arc===Se?.[af]&&U[bu]?.calls||{})[ac](([,e])=>{const t=g(e)
return t&&(t===m||![...lt.map(e=>e?.[c7]),...(J.Awards?.completed||[]).map(e=>e?.[a4])][ad](t))})[cS]((e,t)=>(g(t[1])===m)-(g(e[1])===m)||e[0]-t[0])[0]
w&&o(w[1][ah](/^Run/,"Pay episode "+w[0]+": run"),w[1][ah](/^Run |\.$/g,""))
const k=Nt&&!/^Skeleton:/i[aF](oe)&&(!1===Ze?.[bp]||/Not written yet/[aF](fe))
k&&o("This episode is not written out: run "+y+" and write the current episode from the last outcome before play.",y),re||!c||qt||p(h)===p(c)||o("The scene is in "+c+" and has had no dossier: run "+K(c)+bC,K(c))
const b=[R[af],R.$id,R[bF]][ac](d),S=e=>!!e&&(a7==typeof e?b[ad](e)||N(e)===N(W):[e[aa],e.$id,e[cx]][aw](e=>b[ad](e))||N(e[aq])===N(W))
if(R[aJ]?.[aw](e=>S(e?.[bz]))&&o(W+"'s sheet has a relationships row for "+W+": remove that row with update(). Bonds are written by Meet with scene."),r.end&&s[aS](r.end.step),R[c8]>0&&R.experience>=R[c8]&&dt<30&&!(R.hp<=0))s[aS]({...L(W+" has earned a level: say so in one line of table talk and offer to spend a turn on it. apply-level opens when they agree."),card:1,idle:1})
else{const e=U["Story moves"]||{},t=[cv,"Guests aboard"][aC](e=>T(a,e)?.[a6]||[])[aC](e=>e[a0]||[]).map(e=>e.ref),n=[{referenceId:R[af],name:W},...t][ba](t=>t&&e[t[aa]]&&!e[t[aa]].seen)?.[al]
n&&s[aS]({...O(n+" can learn from the story: run apply-level with character "+n+az,"apply-level with character "+n),card:1})}Rt>=3&&U[cN]!==f(Rt)&&s[ab]<2&&!s[aw](e=>e?.card||/^(Spend Points|Upgrade Kit|Build Technique|apply-level|Quick Start)/[aF](e?.call||""))&&(o(W+cD+Rt+" Kit points for their own Kit"+q),await l(cN,f(Rt))),Nt&&!/^Skeleton:/i[aF](oe)&&!k&&((e,t)=>{const n=e[ac](e=>!1===e?.[bp]&&cc!==e[bb])
return n[0]?.[aB]<=t+2?n:[]})(Se?.[bL]||[],Ze?.[aB])[ab]&&o("The season's next episodes are not written: at the next quiet moment run "+y+" and write them in one call.",y)}var Qt
const Ut=e=>!e.idle&&(e.call||e.card||e[cd]),Jt=e=>Ut({...e,call:e.call===S})
Ae||r.busy||r.sea||r[am]||!(s[ab]<2)||s[aw](Ut)||Y?.[aV]||!await async function(game,e){return!(!e||e.n>3)&&(e[cG]===game.currentTurn||(await X(game,co,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,U[co])||s[aD](Ge(" alone: it takes the ship's record out of her old port."))
const Gt=!(F||Kt||r.busy||r.met||r.sea||r[am]),Xt=Gt&&!r.end&&!r[bZ]&&!s[aw](Ut),zt=Gt&&!Fe&&!Re&&!e(J)[aw](ne)
if(Xt&&Fe?.key&&(!Ae||Re||De))return[qe(Fe.key)]
if(Xt&&zt){const e=je&&!Ae&&Y[cl]&&(!Y.chart||Y.resume)&&!_
e&&s[aD](Ge())
const t=re&&!Ae&&!e&&Y[cl]&&!Y[aV]&&await scripts.sailPlan({by:"continue",ship:Y.ship,turn:c})
t?.[bi]&&(r[bi]=t[bi])
const n=U["Other ships"]?.due
if(He(n)&&!Ae&&!e&&p()-r[aE]<1300&&n<Ke(r[bi]||$)&&await scripts.otherShips({calendar:'{"tick":1}'}),t?.[bO]){const e=t.progress||_||Le,n=L(t[bO]+(e&&!t.progress?" Run "+S+bC:""),e&&S)
n.quiet=t.quiet,e?s[aD](n):s[aS](n)}}if(!Le||r.busy||r.end||r.sea||r[am]||s[aw](Jt)||s[aD](Ge()),!F&&!1!==Ze?.[bp]&&Nt){const e=ce(a),t=ee(Z(a)),n=Ne&&1===t[ab]&&await Xe(game,Pe,t[0].ref),i=U[a9],s=function(e,t,n,a,i){return e&&t&&n&&e.arc===t[af]&&e.ep===n[aB]?e:{arc:t?.[af],ep:n?.[aB],day:1===n?.[aB]&&t?.opened_day?t.opened_day:a,turn:i||0,cont:0,lastTurn:0,cued:null}}(i,Se,Ze,e,c)
nt||!Se||i&&i.arc===Se[af]&&i.ep===Ze[aB]||await l(a9,s)
const d=!nt&&Se?function(e,t,n,a,i){const r=e.cued,s=r?r.day:e.day,o=(e.cont||0)-(r?.cont||0),l=r?r[cG]:e[cG],c=s>0?n-s:0
if(!(c>=1||o>=2||l>0&&a-l>=12))return null
const f=(r?.n||0)+1,d={...e,cued:{day:n,turn:a,cont:e.cont||0,n:f}},u="Episode "+t[aB],h="run Plan Season with replan true."
if(i[c2])return{next:d,cue:u+" open since Day "+e.day+" (at "+(i[ai]||"sea")+"): "+(i.aboard&&!i.ownShip?"land at "+i.site+", captain acts, or ":"move to "+i.site+" or ")+h}
const p=c>=1?c+"d":o>=2?o+"x":"6+ replies"
return{next:d,cue:u+(f>=2?" still stalled ("+p+"): resolve or "+h:" stalled ("+p+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[cE]?": "+String(t[cE])[ap](0,90):"")+").")}}(s,Ze,e,c,{away:!!ot,aboard:Ne,ownShip:n,place:at,site:rt?.[al]}):null
if(d&&await l(a9,d.next),nt)o("Play the journey with the travellers and others whose arrival is established.")
else if(ot)o(d?d.cue:"The episode is set in "+rt[al]+". Play this scene with locals and people established here.")
else{r.cast=r.busy||qt?[]:(await async function(game,e,t,n,a){const i=C(e)
if(!t?.[bp]||!i||e[bn]||te(e))return[]
const r=ke(t[ai]),s=ke(i)
if(!r||![s,Oe(i)][ad](r))return[]
const o=h(M(e).map(e=>N(e[al]))[av](N(n[aq])))
for(const t of ge(e))o.add(t)
for(const e of n[aJ]||[])e?.[al]&&cT!==e[bb]&&(!e[bz]||e[bB]?.[ab]||e.older?.[ab])&&o.add(N(e[al]))
const l=[...h(t.cast||[])][ac](e=>e&&!o.has(N(e))),c=await async function(game,e,t,n){const a=ge(e),i=(e=>new Set((e[aR]?.[ba](e=>cp===e[al])?.[a6]||[])[aC](e=>e[a0]||[])[ac](e=>!e[a6]?.[aw](e=>"Whereabouts & Task"===e[bw]&&/^with the party/i[aF](e[a4]||""))).map(e=>String(e.ref?.[al]||"")[bd]())))(e),r=M(e),s=t[ac](e=>e&&!r[aw](t=>N(t[al])===N(e))&&(i.has(N(e))||!a[ad](N(e))))
if(!s[ab])return h()
const o=await le(game),l=ce(e)
if(!o[bG].size&&!s[aw](e=>o[aX][e]||o[bo][e]))return h()
n||=await Me(game)
const c=C(e)&&n[ba](C(e)),f=c&&(n[aM][c.island]||c)
if(c&&o[bG].size&&[c[bf],f[bf]][aw](e=>o[bG].has(ke(e)))){const e=await $e(game,c.sea||f.sea)
e&&he(o,e,l)}const d=s[ac](e=>o[aX][e]||o[bo][e])
if(!c)return h(d[ac](e=>[aA,b$][ad](de(o,e,l))).map(N))
const u=o[aj].Luffy?.[7]
u&&r[aw](e=>e[aM]?.[aa]===u&&!e.out)&&(o.at={...o.at,[u]:[c[bf],1/0]})
const p=h([c[bf],f[bf]].map(ke))
return h(d[ac](e=>{const t=de(o,e,l)
return t&&(b$===t||!p.has(ke(t)))}).map(N))}(game,e,l,a)
return l[ac](e=>!c.has(N(e)))[ap](0,2)}(game,a,Ze,R,it))[ac](e=>!r[bo].has(ke(e)))
const e=(Ze?.cast||[])[av](Ze?.opponents||[]).map(N),t=[Ze?.what_happens,Ze?.[cE],Ze?.choice,Ze?.cliffhanger][aW]("\n"),n=ue[ac](n=>e[ad](N(n))||(/\p{Lo}/u[aF](n)?t[ad](n):new RegExp("(^|[^\\p{L}])"+n[ah](/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","u")[aF](t))),i=R[ay]||[],l=i[ap](i.map(e=>/-ep-\d+$/[aF](e?.[c7]||"")).lastIndexOf(!0)+1)[ac](e=>"xp"===e?.kind&&(e.day||0)>=s.day&&/^Defeated /[aF](e[bw]||""))[aC](e=>N(e[bw][ap](9))[ar](b_))
o(function(e,t,n=[],a=[]){const i=e?.choice?f(e.choice):D(t,bs)[ah](/^The choice:\s*/i,"")
if(n[ab]){const e=j(n[aW](cF),42)+(n[ab]>1?" are":" is")+" dead. Play on without them. "
return!i||n[aw](e=>N(i)[ad](N(e)))?e+"Replan the open choice from the current scene.":j(e+bh+i,160)}return a[ab]?j("Already beaten: "+j(a[aW](cF),60)+". Play only what is still open of: "+(i||bk),160):bh+j(i||bk,95)+". Use people established here."}(Ze,se,n,(Ze?.opponents||[])[ac](e=>l[ad](N(e))))),d&&(r.mom=d.cue)}!nt&&d&&(r.st=Ne&&!n?"c":"s")}else s[ab]||o("Play the scene: answer what the player's character just did.")
!F&&Nt&&!/^Skeleton:/i[aF](oe)&&(E(ve,cB)?.items||[])[aw](e=>e&&H[ad](f(e[a4]||"").trim())&&(!e.state||"open"===e.state))&&o("The Quest log's Main quest is still the game start's placeholder: reword it as the crew's current goal, as they know it.")
const Yt=U["Calendar asks"],Zt=r[bi]||$,en=u(/\bday\s+(\d+)/i[bP](f(Zt?.[bw]||Zt))?.[1])||Zt?.day,tn=U[aK]
return zt&&!Y?.[aV]&&(!(en<=tn?.calendarDay)||tn.hat&&(tn.fresh||at+(_||Y?.[cl]?"~":"")!==tn.spot)||U.News?.[ab]||U["Story foes"]||U["Still down"]||Yt?.sure?.[ab]||Yt?.call&&Yt.n<2||U.Tokens?.key!==function(e,t){const n=t[aK]||{},{aboard:a,around:i}=(e=>({aboard:new Set((e[aR]||[])[ac](e=>/^(Party|Split Party|Guests aboard)$/[aF](e[al]))[aC](e=>e[a6]||[])[aC](e=>e[a0]||[]).map(e=>pe(e.ref))[av]((e[aj]||[])[ac](e=>e[ao]).map(e=>pe(e[aM])))[ac](Boolean)),around:new Set((e[aj]||[]).map(e=>pe(e[aM]))[ac](Boolean))}))(e),r=JSON[a_]([n.at,n.conflicts,n[bo],[...a][cS](),[...i][cS]()])
let s=0
for(let e=0;e<r[ab];e++)s=Math.imul(s,31)+r[ci](e)|0
return[me(e)[aW]("+"),r[ab],s][aW](bJ)}(a,U))&&(r[ch]={free:!s[aw](Ut),waits:s[aw](Jt),time:Zt}),s[0]?.idle&&s[1]?.call&&s[aD](...s.splice(1,1)),s}(game,V,rt)
let ut=null
const ht=2300-(p()-B)
if(rt[am]&&(ht<800||Se))rt[am]=null,st[0][cd]||st[aD](Ge())
else if((rt.sea||rt[am])&&!rt[bx]){const e=()=>(game=>U(game,"jobs",aN))(game),t=i(await e())
let n=null
try{n=await scripts.sail({ms:o(300,ht),...rt.dock?{dock:rt.dock}:{}}),ut=rt[am]||n.days||n[cj]?n[bO]:null}catch(n){const a=n?.code
if(!rt[am]&&a)throw n
if(rt[am]){w(n,1),rt[cO]=!0
const a=f(n?.[cq]||n)[ar]("\n")[0][ap](0,160)[ah](/\.?$/,bC)
if(m("Sail threw: "+a),cZ!==t&&null==await e())rt[aY]=!0,ut="Sail ended the voyage. Its report failed. Tell where the crew is now."
else{await je(au,rt[am])
const e=r(t)[aE]
await je(a3,e+bJ+(Je(await Pe(a3),e)+1)),ut="The voyage stays open. Sail could not end it here. Go on with the scene."}}}if(n){const a=i(await e())
rt[aY]=cZ!==t&&cZ===a,rt[aY]&&(ut=n[bO]),!rt[am]||n[cP]||rt[aY]||a!==t||await je(au,rt[am])}if(rt[aY]){const e=st[ac](e=>e.call!==S)
st.splice(0,99,...e[ab]?e:[L(rt[cO]?"Go on with the scene.":"Tell Sail's result in the story.")]),rt.next&&!st[0][cd]&&st[aD](rt.next)}n&&(rt[aY]||rt[am])&&n[cP]&&!st[0][cd]&&st[aD](L(n[cP],S))}let pt=null
if(rt[ch]){const e=p()-B
try{pt=await scripts.otherShips({calendar:i({...rt[ch],ms:2300-e,heavy:!!rt[b7]||e>900})})}catch(e){w(e,1),m("calendar "+e?.[cq])}pt?.[a4]&&(rt[ch].free?st[aD](L(pt[a4],pt.call)):rt.also=pt[a4])}const mt=await G(game,"Join notices"),gt=mt?.idle,wt=ce(V),yt=!st[0][cd]&&!st[aw](e=>e.call===b)
if(!pt&&!rt[bx]&&!rt.busy&&p()-B<1300&&!mt?.done&&(!(gt&&wt>=gt.from&&wt<gt.day&&game.currentTurn<gt[cG])||yt&&V[aj][aw](e=>gt.who[ad](e[aM]?.[aa]||ke(e[al])))))try{rt[c9]=(await scripts.sceneBonds({by:"joins",request:yt?"ask":c0})).text}catch(e){w(e,1),m("joins "+e?.[cq])}const kt=st[0][cd]||st[0].call&&!st[1]?"--":st[0].call?c0:""
if(!pt&&!rt[bx]&&!rt.busy&&p()-B<2e3&&(rt.st||!st[0][cd]&&T(V,cp)))try{const e=await scripts.sceneBonds({by:c2,request:kt+(rt.st||"")})
if(e[aW]&&p()-B<2200)try{await scripts.challengeShift({go:e[aW]}),rt.back=e[aW][aW](b_)+(e[aW][1]?" are":" is")+" back in the party. Staying here instead: run Challenge Shift with stay [{name, task, at}].",e.ask&&(e[a4]=null)}catch(e){w(e),m("rejoin "+e?.[cq])}e[a4]&&(kt?rt.also=e[a4]:st[aD](L(e[a4],e.call))),rt[c2]=e[c2]}catch(e){w(e)}const bt=!!st[0][cd]
bt&&(st[ab]=1)
const St=j(st[0][a4],158),vt=j(st[1]?.[a4]||"Then "+(bt?"wait for the player.":"play the scene."),158),_t=function(e){const t=A(e)
return t.full?t.night?"Full moon up now: a Mink who sees it can take Sulong.":"Full moon tonight from dusk: Minks can take Sulong.":t.days_to_full<=2?"Full moon "+t.next+" (Day "+t.next_full_day+").":null}(rt[bi]||V[bi])
await async function(game,e){if(!et[e?.[bI]]||!tt(e,aE)||e.service?.[bb]&&(!e[bE]||tt(e,bl)))return
const t=function(e,t,n){const a=((e,t)=>t&&e.ladders[ba](e=>e[bI]===t)||null)(e,t),i=[]
let r=-1
return a&&a[c3][bW]((e,t)=>{e[1]<=n&&(!e[4]||i[ad](e[0]))&&(r=t)}),r<0?null:((e,t)=>({rank:e[c3][t][0],rung:t,gives:e[c3][t][3],status:da,merit:0,standing:Ze(e,t,void 0)}))(a,r)}(await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/[bP](String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),e[bI],e.level||1)
t&&await e[bY]({service:t})}(game,rt.pc),await async function(game,e){if(!a(e?.[bE])||!tt(e,aE)||tt(e,bl))return
const t=(e.inventory||[])[ap](),n=h(t.map(e=>e&&e.item&&(e.item[aa]||e.item))),i=[]
for(const a of e[bE][ap](0,3)){if(!a||n.has(a))continue
let e=null
try{e=await game.files("Equipment").get(a)}catch(t){w(t),e=null}e&&(t[aS]({key:"start-"+e[bF],item:e,quantity:1}),n.add(a),i[aS](e[aq]))}const r={}
for(const t of["hp",b1]){const n=e["max_"+t]
!s(n)||e[t]>=n||(r[t]=n)}await e[bY]({...r,inventory:t,wealth:{...e.wealth||{},amount:2e4},advancement_history:e[ay][av]([{kind:bl,label:"Set out with "+(i[ab]?i[aW](b_)+cF:"")+"20000 Beri",transaction_key:"start-gear-1"}])})}(game,rt.pc)
const xt=await async function(game,e){const t=Ye[e?.[bI]]
if(!t)return""
const n=e.service||{},a=et[e[bI]]
if(a&&"deserter"===n[bb])return a[1]
if(a&&da===n[bb]&&n.rank)return j(_+"is "+n.rank+b8+a[0]+cV+(n.gives||""),160)
const i=e.primaryFaction
if(!i||!i[aa]||i[cx]===t[0]||"civilian"===e[bI])return t[1]?_+"is "+t[1]+cV+t[2]:""
let r=null
try{r=await game.files("Faction").get(i)}catch(e){if(e?.code)throw e}const s=r?r[aq]:f(i[cx]||"")[ar](c0)[aW](cw),l=t[3]||t[2],c=n=>_+("pirate"===e[bI]?"sails with the "+n:"is "+t[1][ah](", in secret","")+b8+n)+cV
return c(j(s,o(8,158-c("")[ab]-l[ab])))+l}(game,rt.pc),It=rt.pc&&!rt[bx]&&!rt.busy&&!pt,$t=It?await async function(game,t,n,a,i){const r=C(t)
if(!r||!n||te(t))return[]
const s=f(t[aj][ba](e=>e?.[ao])?.area||""),o=ke(r[ar](c_)[0])+"/"+ke(s),c=await G(game,aG)
let u=c?.at===o&&(c.picks||[])
const p=e=>ke(f(e)[ar](/ \[|:/)[0])
u&&!u[aw](e=>i.has(p(e)))||(u=u?u[ac](e=>!i.has(p(e))):await async function(game,t,n,a,i,r,s){r||=await Me(game)
const o=r[ba](a)
if(!o)return[]
const c=i?r[ba](i):null,u=r[aM][o.island]||o,p=o.sea||u.sea
if(!p)return[]
const m=h([o[bf],u[bf]].map(ke)),w=h([o[aM]])
for(let e=!0;e;){e=!1
for(const t of r.all)t.parent&&w.has(t.parent)&&!w.has(t[aM])&&(w.add(t[aM]),e=!0)}const y=(e,t)=>!!t&&t[al][ab]>=5&&N(e)[ad](N(t[al])),k=i&&!c?N(i[ah](/^the\s+/i,"")):"",b=(e,t)=>c&&c!==o&&(e===c[aM]||y(t,c))||k[ab]>=5&&N(t)[ad](k)?7:e===o[aM]||y(t,o)?4+(e===o[aM]&&y(t,o)?1:0):e&&w.has(e)?3:1,S=[],v=await $e(game,p),_=v||{},x=await le(game)
if(v){const e=ce(t)
!function(e,t,n,a){he(e,t,n)
const i={},r={},s={},o=Object.keys
for(const[e,n]of Object[a0](t))for(const t of n)i[t[0]]=e,r[t[0]]=t
for(const l of new Set([...o(e[aX]),...o(e[bo]||{})])){const o=ue(e,l,n,a)
if(1===o[ab]&&null===o[0])continue
const c=o.map(t=>null===t?i[l]||(e[aj][l]||[])[9]||null:t)[ac](Boolean)
s[l]=c,i[l]&&!c[ad](i[l])&&(t[i[l]]=t[i[l]][ac](e=>e[0]!==l))
let f=r[l]||e[aj][l]?.[ap](0,8)
const d=fe(e,l,n)
f&&d&&(f[6]||e[aX][l]?.[aw](e=>/^with /[aF](e[2])))&&(f=[...f[ap](0,3),"",d[ak](a5)?"Travelling "+d:"See their sheet.",[],"",f[7]],i[l]&&(t[i[l]]=t[i[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][aw](e=>e[0]===l)&&(t[e]=t[e][av]([f]))}}(x,_,e,e)}for(const[t,n]of e(_))if(m.has(ke(t)))for(const e of n)e[6]||ve.has(e[2])||S[aS]({name:e[0],file:e[7]||null,type:bv,role:[e[3],e[2]][ac](d)[aW](cw),line:f(e[4]||"")[ah](/^[^.]*?—[^.]*?\b(East Blue|Paradise|New World|Red Line|Grand Line|North Blue|South Blue|West Blue)\.\s+/,""),area:b(null,e[4])})
let I="",$=null
for(const e of(await Te(game,"Minor People - "+p))[ar]("\n")){const t=/^## (.+)/[bP](e)
if(t){I=ke(t[1]),$=null
continue}const n=/^### .*\[([^\]]+)\]\s*$/[bP](e)
if(n){$=n[1]
continue}const a=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bP](e)
a&&m.has(I)&&!x[bG].has(I)&&S[aS]({name:a[1].trim(),file:a[2],type:cQ,role:a[3].trim()[ah](/\.$/,""),line:"",area:b($,a[3])})}const M=R(t),C=h((n[aJ]||[])[ac](d).map(e=>e[bz]&&bq==typeof e[bz]?e[bz][cx]||ke(e[al]):ke(e[bz]||e[al]))),P=T(t,bM),E=D(P,"Cast")[ar](/,\s*/).map(ke)[ac](d),W=h(be([D(P,cg),D(P,bs)][aW](cw))[ac](e=>!Ie.has(e))),F=ke(n[aq]),A=S[aC](e=>{const t=ke(e[al])
return s.has(t)||M.has(t)||t===F||_e[aF](e.role)?[]:[{...e,met:C.has(t)||e[aM]&&C.has(e[aM])||E[ad](t),score:10*e.area+l(2,be(e.role+cw+e.line)[ac](e=>W.has(e))[ab])}]}),L=A[ac](e=>!e.met),O=(L[ab]?L:A)[cS]((e,t)=>t.score-e.score||e[al].localeCompare(t[al])),q=e=>ke(e[al])[ar](c0)[0]
let B=[]
for(let e=0;e<4;e++){const e=O[ac](e=>!e[b$])
B=[e[0],e[ap](1)[ba](t=>q(t)!==q(e[0]))||e[1]][ac](d)
for(const e of h(B.map(e=>e.type))){const t=B[ac](t=>t.type===e&&t[aM]&&!t.id)
if(!t[ab])continue
let n=[]
try{n=await game.files(e).getMany(t.map(e=>e[aM]))}catch(e){if(e?.code)throw e}t[bW]((t,a)=>{const i=n[a]
if(!i||/^(dea|cap|neu|def)/[aF](i[aP])||g(i.hp)&&i.hp<=0)return void(t[b$]=!0)
if(t.id=oe(i),cQ!==e)return
const r=f(i.description||"")[ar](/(?<=\.)\s+/)[ap](1),s=h(be(t.role)),o=r[ba](e=>/^hook:/i[aF](e)),l=r[ac](e=>!xe[aF](e)&&2*be(e)[ac](e=>s.has(e))[ab]<be(e)[ab]),c=o?o[ah](/^hook:\s*/i,""):l.pop()||""
t.line=c.charAt(0).toUpperCase()+c[ap](1)})}if(!B[aw](e=>e[b$]))break}return B[ac](e=>!e[b$]).map(e=>j(e[al]+(e.id?" ["+e.id+"]":"")+": "+j(e.role,70)+(e.line?cV+e.line:""),158))}(game,t,n,r,s,a,i),await X(game,aG,{...c,at:o,picks:u}))
const m=R(t)
return u[ac](e=>!m.has(p(e)))}(game,V,rt.pc,rt.atlas,rt[bo]):[],Tt=It?await async function(game,e,t){const n=ge(e),a=Re(e)[ac](e=>!e.out),i=a[ac](e=>n[ad](N(e[al])))[av](a[ac](e=>!n[ad](N(e[al]))))[ap](0,5)
if(!i[ab])return[]
const r=ke(C(e)?.[ar](c_)[0])+bJ+ke(t[aq])+bJ+i.map(e=>ke(e[al]))[aW](","),s=await G(game,cr)
if(s&&s.key===r)return s.lines||[]
const l=[]
for(const e of[aO,cJ]){const t=i.map((t,n)=>t[aM][ag]===e?n:-1)[ac](e=>e>=0)
let n=[]
try{n=t[ab]?await game.files(cJ===e?cQ:bv).getMany(t.map(e=>i[e][aM])):[]}catch(e){n=[]}t[bW]((e,t)=>{l[e]=n[t]})}const f=o(300,c(1500/i[ab])),h={place:C(e),day:u(/\bday\s+(\d+)/i[bP](e[bi])?.[1]||0)},p=i.map((e,n)=>{const a=l[n]
if(!a)return null
let i=Ee(a,t,f,h)
return l[bW]((e,t)=>{const r=e&&t!==n?a[aJ]?.[ba](t=>Ne(t,e)):null,s=r&&(r[c1]||r[bB]?.[ab]||r.has_seen?.[ab]||r.told?.[ab])?Ee(a,e,f)[ah](a[aq]+bQ,"About "):""
s&&i[ab]+s[ab]+1<=f&&(i+=cw+s)}),i})[ac](d)
return await X(game,cr,{key:r,lines:p}),p}(game,V,rt.pc):[],Mt=It&&await async function(game,e){const t=await G(game,"Place remembers")
return t&&e[ai]&&t.key===f(e[ai][al])?(t.lines||[]).map(e=>j(e,120)):[]}(game,V),Ct=!pt&&rt.cast?.[ab]&&p()-B<2e3?await async function(game,e,t,n){if(!n[ab])return[]
const a=async(e,t)=>{try{return await game.files(e).getMany(t)}catch(e){return[]}},i=[...await a(bv,n)],r=n.map((e,t)=>t)[ac](e=>!i[e])
if(r[ab]){const e=await a(cQ,r.map(e=>n[e]))
r[bW]((t,n)=>{i[t]=e[n]})}return i[aC]((a,i)=>!a||bo===a[aP]||N(a[aq])!==N(n[i])||g(a.hp)&&a.hp<=0||/^(dead|deceased)$/i[aF](a.vital_status||a[bb]||"")?[]:[{name:a[aq],id:oe(a),speech_manner:j(a.current_form?.speech_manner||a.speech_manner,200),motive:j(a.dream||a.personality,170),situation:j(a.situation,160),knows:Ee(a,t,160,{place:e[ai][al],day:ce(e)})}])}(game,V,rt.pc,rt.cast):[],Pt=rt[bZ],Nt=rt.end&&(bt?st[0]===rt.end.step:Pt||st.indexOf(rt.end.step)<2)&&rt.end,jt=T(V,cW),Et=[St,vt,$t[0]||"",$t[1]||"",_t||"",xt]
jt&&!Et[aw]((e,t)=>e!==D(jt,J[t]))||await Y(...Et)
const Rt=Se||pt?"meet":(rt[bi]||rt.sea||rt[am])&&!rt[bx]?"sea":p()-B>=2e3?bi:null
if(Rt)rt.pc&&m("linkSync skipped: "+Rt)
else try{await async function(game,e,t){if(!e)return!1
const n=e=>new Set(e),a=Array.isArray,i=Date.now,r=console.log,s=e=>{if(an===e?.code)throw e},o=function(e){const t=[],n=e=>{for(const n of[][av](e||[]))n&&t[aS](bq==typeof n?n[aa]||n[cx]||"":String(n))}
n(e.race),n(e.subrace),n(e.sources),n((e.source_mastery||[]).map(e=>e?.source)),n(e.own_kit)
for(const[t,a]of[[b2,bc],["flaws","flaw"],[cA,a8]])n((e[t]||[]).map(e=>e?.[a]))
n(lt(e))
let a=5381
const i=t[cS]()[aW](",")+(null!=e.profile?.birth_year?"|age":"")
for(let e=0;e<i[ab];e++)a=(33*a^i[ci](e))>>>0
return a.toString(36)+bC+t[ab]}(e),l=e.links||{},c=a(l.files)?l.files[ac](e=>e?.[aa]):[],f=n(c.map(e=>e[aa]))
if(l.key===o&&a(l.files)&&ot(e,[],[]).every(e=>f.has(e[aa])))return!1
const d=a7==typeof l.key&&l.key[ak](o+"~")?/^(\d+)\.(\d+)(!?)(r?)$/[bP](l.key[ap](o[ab]+1)):null,u=[],h=n(),p=e=>String(e[aa]||e[cx]||e)
for(const t of lt(e)){const e=p(t)
h.has(e)||(h.add(e),u[aS](t))}u[cS]((e,t)=>p(e)<p(t)?-1:p(e)>p(t)?1:0)
const m=d?Math.min(+d[1],u[ab]):0,g=d?c[ap](0,+d[2]):[],w=[],y=[],k=n(),b=t?t+250:0
let S=0,v=0,_=!1,x=m,I=0
const $=async(e,n,a)=>{if(a?b&&i()+I>b:S>=24||t&&i()+I>t)return _=!0,null
for(let t=0;t<2;t++){S++
const t=i()
try{return await game.files(e).get(n)||null}catch(e){s(e)}finally{I=Math.max(I,i()-t)}}return v++,null}
for(let e=m;e<u[ab];e++){const t=e===m,n=await $("ego"===u[e][ag]?"Ego":"Equipment",u[e],t)
if(_)break
const a=[]
for(const e of ct(n?[n]:[])){if(k.has(e[aa]))continue
const n=await $("Technique",e,t)
if(_)break
k.add(e[aa]),n&&a[aS](n)}if(_)break
n&&w[aS](n),y[aS](...a),x=e+1}const T=ot(e,w,y),M=n(T.map(e=>e[aa])),C=T[av](g[ac](e=>!M.has(e[aa])&&M.add(e[aa]))),P=c[ac](e=>!M.has(e[aa])),N=v>0||!!d?.[3],j=!!d?.[4],E=x>=u[ab],R=E&&!N?C:C[av](P),D=E?N&&!j?o+"~0.0r":o:o+"~"+x+bC+C[ab]+(N?"!":"")+(j?"r":"")
if(!v&&E||r("linkSync: rows "+x+b8+u[ab]+", lookups "+S+", errors "+v+(E?N&&!j?", tried again next reply":"":", goes on next reply")),l.key===D&&ft(R)===ft(c))return!1
try{await e[bY]({links:{files:R,key:D}})}catch(e){return s(e),r("linkSync: save failed: "+e?.[cq]),!1}return!0}(game,rt.pc,B+2300)}catch(e){w(e),m("linkSync failed: "+e?.[cq])}return{...rt.pc&&{player_voice:W(rt.pc)+"Write the NPC side; answer "+rt.pc[aq]+"'s question first."},...It&&{story_voice:"Casual talk: up to five people here speak, to the player or to each other. Others act in narration."},tell_them:"Do first: "+st[0][a4]+(st[1]?" Then: "+st[1][a4]:"")+(rt.back?cw+rt.back:"")+(rt.also?" Also: "+rt.also:!pt?.out?.news&&st[0].quiet||"")+(ut?(rt[cO]?cw:rt[aY]?" Voyage ended: ":rt[am]?" Voyage open: ":" At sea (tell in story): ")+ut:"")+(re?" Given a home (done): "+re[aW](b0)+bC:""),sea:ut,moon:_t,around:$t[ab]?$t[aW](" | ")+" | They are here now: bring the story to them first, as they are.":null,...pt?.out&&{calendar:pt.out},...rt[c9]&&{recruitment:rt[c9]},...rt.mom&&{story_momentum:rt.mom},...rt[c2]&&{away_crew:rt[c2]},...rt[b7]&&{scene_recovery:rt[b7]},...xt&&{side:xt},...Tt[ab]&&{knows:Tt},...Mt?.[ab]&&{people_here_remember:Mt},...Nt&&{scene_call:Nt.how},...Pt&&{episode_check:we(Pt),episode_review:{scene:Pt.source+b9+(Pt[ai]||"sea"),...Pt[cH]}},...Ct[ab]&&{episode_cast:{guidance:"Private acting notes: bring one in only if the scene calls for it; use their voice and share only what they know.",people:Ct}},next_call:st[0].call?aU+st[0].call+bC:null}}})

