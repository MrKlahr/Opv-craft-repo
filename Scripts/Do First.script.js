// $craft {"referenceId":"01a21717-ac61-7731-9e4d-6935406ba555","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="length",ac="includes",ad="filter",af="$referenceId",ag="fileTypeSlug",ah="replace",ai="place",aj="startsWith",ak="people",al="name",am="landing",an="advancement_history",ao="LIMIT_EXCEEDED",ap="$name",aq="slice",ar="split",au="Landing tried",av="isPlayer",aw="some",ax="concat",ay="Voyage underway",az=" and say in one line that the card is ready.",aA="start",aB="unknown",aC="number",aD="Scene cast",aE="test",aF="Start a Fight",aG=". Run Do First for the exact update().",aH="relationships",aI="Valor combat",aJ="Sail voyage",aK="flatMap",aL="unshift",aM="character",aN="operationAvailability",aO="Known place",aP="file",aQ="push",aR="location",aS="Run ",aT="departure",aU="trails",aV="max_stamina",aW="settled",aX="Current season",aY="trackers",aZ="join",a$="Where now",a_="Scene end",a0="Quest log",a1="text",a2="Landing fails",a3="with ",a4="find",a5="string",a6="status",a7="technique",a8="Episode pace",a9="entries",ba="time",bb="skill",bc="toLowerCase",bd="fields",bf="region",bg="Play an open choice: ",bh="enemy",bi="the episode's choice",bj="departureVisit",bk="travel",bl="written",bm="person",bn="object",bo="No season planned.",bp="Next beat",bq="Episode settlement",br="Character",bs="label",bu="dead",bv="fight",bw="xp_next_level",bx="ship-compartment",bz="learned",bA=".",bB="Next canon event",bC="waits",bD="stringify",bE="$slug",bF="places",bG="Challenge Meter",bH="side",bI="Fight",bJ="episodes",bK="|",bL="Episode",bM="Corrida",bN="Episode review",bO="tell_them",bP="exec",bQ=" knows about ",bR="stamina",bS="Sail boarding",bT="Season finale",bU="own-kit-built",bV="destination",bW="Episode watch",bX="forEach",bY="SERVER_ERROR",bZ="update",b$="review",b_="gone",b0=", ",b1="; ",b2="max_hp",b3="skills",b4="fast-healing",b5="hidden",b6="unseen",b7="Fight return",b8="restored",b9=" of ",ca=" at ",cb=" with ",cc="World update",cd="played",cf="Landfall due",cg="This episode",ch="calendar",ci="crew",cj="medic",ck="started",cl="season true",cm=" Kit points",cn="Leaves port",co="Split Party",cp="message",cq="Scene knows",cr="marks",cs="Recovery",cu="Party",cv=" ",cw="slug",cx="effective_skills",cy="Fight spot",cz=". ",cA="techniques",cB="Main quest",cC="'s choice.",cD=" has ",cE="if_ignored",cF=" and ",cG="start-gear",cH="reverse",cI="npc",cJ="Sail plan",cK="turn",cL="creation_status",cM="Kit start",cN="|given-up",cO="Kit offer",cP="landThrew",cQ="run_again",cR="NPC",cS="CONFLICT",cT="heard of",cU="ally",cV="Do first",cW="Question",cX="Deckhand",cY="call",cZ="null",c$="records",c_="#",c0="-",c1="knows_as",c2="away",c3="rungs",c4="offered",c5="creation_mode",c6="landfall",c7="transaction_key",c8="joinHint",c9="serving",da="starting_gear"
const e=Object.entries,t=Object.values,n=Object.keys,a=Array.isArray,i=JSON.stringify,s=JSON.parse,r=Number.isFinite,o=Math.max,l=Math.min,c=Math.floor,d=String,f=Boolean,u=Number,h=e=>new Set(e),p=Date.now,m=e=>console.log(e),g=e=>aC==typeof e,w=(e,t)=>{if((t?[ao,cS,bY]:[ao])[ac](e?.code))throw e},y="Plan Season with no input",k="Plan Season with new_arc true",b="Next Canon Event with no input",S="Sail with progress true",v="World Update with ",_="The player's character ",x="Wait for the player",I="Run Fight.",$="Run Fight with no input to finish initiative.",T=(e,t)=>(e[aY]||[])[a4](e=>e[al]===t),C=e=>e[ak]||[],M=e=>e[ai]?.[al],P=e=>e.currentTurn,N=e=>d(e||"").trim()[bc](),j=(e,t)=>$e(e||"",t),E=(e,t)=>e?.[bd]?.[a4](e=>e[bs]===t),R=e=>h(e[ak].map(e=>ge(e[al]))),D=(e,t)=>d(E(e,t)?.[a1]||""),W=e=>e?.[ap]?e[ap]+" is the player. Omit every **"+e[ap]+"** line. Only NPCs may speak. ":"",F=[[0,"Full moon"],[1,"Waning gibbous"],[7,"Last quarter"],[9,"Waning crescent"],[15,"New moon"],[16,"Waxing crescent"],[22,"First quarter"],[24,"Waxing gibbous"]]
function A(e){const t=String(e||""),n=/\bday\s+(\d+)/i[bP](t),a=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[bP](t)
let i=a?Number(a[1])%12+(/pm/i[aE](a[3]||"")?12:0):12
a&&!a[3]&&(i=Number(a[1]))
const s=n?Number(n[1]):1,r=i<6?Math.max(1,s-1):s,o=r%30,l=F[ad](e=>e[0]<=o).pop()[1],c=0===o,d=(30-o)%30
return{day:s,phase:l,full:c,night:i>=18||i<6,days_to_full:d,next_full_day:r+d,next:c?"tonight":1===d?"tomorrow night":"in "+d+" days"}}const L=(e,t)=>({text:e,call:t||null}),O=(e,t)=>({text:e,call:t||null,waits:1}),q=": say so in one line of table talk. Upgrade Kit opens their Kit card when they ask.",H=" help one of their own. Pirates and criminals treat them as the enemy.",B=["Decide what to do about the trouble in front of you.","Choose a first lead at your starting place."],K=e=>'Meet with place "'+d(e)[ah](/"/g,"'")+'"',V="Script Memory",Q=async(game,e)=>await game.files(V).get(V)||(e?await game.files(V).create({name:V,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),U=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[bD](a))}
async function G(game,e,t,n){const a=await Q(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[bZ]({[e]:i})}const J=(game,e)=>U(game,cr,e),X=(game,e,t)=>G(game,cr,e,t),z=(game,e,t)=>G(game,"jobs",e,t),Y=e=>c$===e.kind&&"Vessel"===e[bs],Z=e=>e[aY][a4](e=>"On Ship"===e[al]),ee=e=>e?.[bd]?.[a4](Y)?.[a9]||[],te=e=>["ship",bx][ac](e[ai]?.[aP]?.[ag])
function ne([e,t]){return!(!t||"Battleground left"===e)&&(aJ===e?t.manual:cs===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}const ae=e=>{const t=e&&e.details||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bP](n??"")
return aC==typeof n?n:a?+a[1]:null},ie=e=>e[ai]?.[aP]?.[aa]||e[ai]?.[al]||JSON[bD](e[bk]||null),se=e=>N(e[al])[ah](/ \d+$/,""),re=(e,t)=>N(e[al])===N(t[al])||e.count>1&&se(e)===se(t),oe=e=>e&&e[bE]&&e[af]?e[bE]+c_+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const i=[],s=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)i[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,f=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=f,u=s[4*o+r%4],h=t+(0===o?n&d|~n&f:1===o?n&f|d&~f:2===o?n^d^f:d^(n|~f))+i[r]+a[e+l]|0
f=d,d=n,n=n+(h<<u|h>>>32-u)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+f|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aZ](""))[aZ]("")}(e[af])[aq](0,8):null
async function le(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bP](String(n.content||"")),i=a&&JSON.parse(a[1])
if(!i?.[aU]||!i[ak])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const s=await J(game,a$)||{},r=e(s.wait||[])
for(const e of r)for(const t of i.needed_by?.[e]||[])r.add(t)
const o=e(),l=e()
for(const e of Object.values(s.conflicts||{})){for(const n of e[ak]||[]){const a=e.names?.[n]||t(i[ak])[a4](e=>i[ak][e][7]===n)
a&&(o.add(a),i[aU][a]||=[])}for(const t of e[bF]||[])l.add(t)}return{unplaced:o,places:l,wait:r,review:t(s[b$]||{}),local:s.local||[],uncertain:s.uncertain||[],passengers:s.passengers||{},instead:e(t(s.instead||{})),trails:i[aU],people:i[ak],at:s.at||{},off:e(s.off||[]),dead:s[bu]||{}}}const ce=e=>{const t=e&&e[ba]
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[bP](String(t&&(t[bs]||t)||""))||[0,1])[1])}
function de(e,t,n){if(e.unplaced?.has(t))return aB
const a=e[ak][t]?.[7],i=e[aU][t]||[],s=e.at[a]
if(e.passengers?.[a]?.[1]>(s?.[1]??-1))return aB
let r=s?.[0]||null
if(r?.[aj](a3)){const t=i[a4](e=>e[0]===s[1]&&e[2]===r);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(r=null)}for(const[t,a,o,l]of i)t>(s?.[1]??-1)&&a<=n&&(e.instead?.has(l)?r=aB:e.off.has(l)||e.wait?.has(l)?r?.[aj](a3)&&(r=aB):o[aj](a3)||(r=o))
return r}function fe(e,t,n,a){if(!a&&e[bu]?.[t])return b_
const i=de(e,t,n)
if(i?.[aj](a3)){const t=i[aq](5)
return!a&&!e[bu]?.[t]&&fe(e,t,n,1)||aB}return ci===i?(a||0)<2&&fe(e,"Luffy",n,(a||0)+1)||null:i}function ue(e,t,n,a){const i=[fe(e,t,n)]
if(a<=n)return i
const s=e[aU][t]||[],r=ci===e.at[e[ak][t]?.[7]]?.[0]||s[aw](e=>ci===e[2]),o=de(e,t,n),l=o?.[aj](a3)?o[aq](5):null,c=r||l?s[ax](r&&e[aU].Luffy||[],e[aU][l]||[]).sort((e,t)=>e[1]-t[1]):s
for(const[,s]of c)if(s>n&&s<=a){const n=fe(e,t,s)
i[ac](n)||i[aQ](n)}return i}function he(e,t,n){if(e[bF]?.size)for(const[a,i]of Object[a9](t))if(e[bF].has(ge(a)))for(const[t]of i)fe(e,t,n)||(e.unplaced.add(t),e[aU][t]||=[])}const pe=e=>(T(e,cu)?.[bd]||[])[aK](e=>e[a9]||[]).map(e=>N(e.ref?.[al]))
function me(e,t,n){const a=e[bJ][a4](e=>e[aC]>t&&e[bl])
return{...a&&{next_draft:[a[ai],a.what_happens,a.choice,a.cliffhanger][ad](Boolean)[aZ](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(bv===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.outcome?" Keep this witnessed outcome: "+n.outcome:"")+" Follow next_call."}}const ge=e=>N(e).normalize("NFD")[ah](/[̀-ͯ]/g,"")[ah](/['’"]/g,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c0)[ah](/^-+|-+$/g,""),we=e=>ge(e)[ar](c0)[ad](e=>e[ab]>3).map(e=>e[ab]>4&&e.endsWith("s")?e[aq](0,-1):e),ye={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},ke=h(["legend","saga-boss","boss","crew"]),be=/\b(infants?|baby|toddler|pets?|dogs?|puppy|cats?|parrots?|animals?|wolf|beasts?|bird|deceased|dead|corpse|ghost)\b/i,Se=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face|nose)\b/i,ve=h("that this with from they them their what have will been into when where which there would about other".split(" "))
async function _e(game,e){const t=/```json\s*([\s\S]*?)```/[bP](await xe(game,"Script Data - People of "+e))
return t&&(s(t[1]).regions||{})}async function xe(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return d(t&&t.content||"")}async function Ie(game){const e={},n={}
for(const t of["Index - Places 1","Index - Places 2"])for(const a of(await xe(game,t))[ar]("\n")){if(!a[aj]("- place | "))continue
const t=a[aq](2)[ar](" | "),i=/^(.*) \[([^\]]*)\]$/[bP](t[1]||"")
if(!i)continue
const s=(t[6]||"")[ar](";"),r=(t[3]||"")[ar](cv),[o,l]=(t[2]||"")[ar](";"),c={name:i[1],file:i[2],island:o||i[2],parent:l||null,region:s[0]||i[1],sea:ye[r[0]]||null}
n[c[aP]]=c
for(const t of[c[aP],ge(c[al]),...s[aq](1).map(ge)])t&&!e[t]&&(e[t]=c)}return{file:n,find:t=>{const n=d(t||"")[ar](c_)[0],a=ge(n[ah](/^the\s+/i,""))
return a&&(e[a]||e[ge(n)])||null},all:t(n)}}const $e=(e,t)=>{const n=String(e??"")[ah](/\s+/g,cv).trim()
return n[ab]>t?n[aq](0,t-1).trimEnd()+"…":n},Te=e=>String(e??"")[bc]()[ah](/ \(heard of\)$/,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c0)[ah](/^-|-$/g,"")
function Ce(e,t){return!(!e||!t)&&(e[bm]?function(e,t){if(!e||!t)return!1
const n=t[af]||t[aa],a=t[bE]||t[cw],i=t.$fileTypeSlug||t[ag]
if(a5==typeof e){const i=e[ar](c_)[0]
return i===a||i===n||i===t.$id}const s=e[aa]||e[af]
return n&&s?n===s:e===t||!!a&&(e[cw]||e[bE])===a&&(!e[ag]||!i||e[ag]===i)}(e[bm],t):!!e[al]&&Te(e[al])===Te(a5==typeof t?t:t[ap]||t[al]))}const Me=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i
function Pe(e,t,n,a={}){const{none:i,head:s,past:r,recent:o,old:l,fixed:c,moments:d}=function(e,t){const n=(e[aH]||[])[a4](e=>Ce(e,t)),a=e[ap]+bQ+t[ap]+": "
if(!n)return{none:a+"nothing: they have not met."}
if(cT===n[a6]&&!(n.told||[])[ab]&&!(n[bz]||[])[ab]&&!(n.older||[])[ab])return{none:a+"the name, from hearsay only."}
const i=n.history||[],s=!(!n.bond&&!n.current)&&(!i[ab]||i[aw](e=>!/^\s*day\s*\d/i[aE](String(e)))),r=n.bond&&"New acquaintance"!==n.bond?n.bond:"",o=n.has_seen||[],l=n[bz]||[],c=n.older||[],d=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),f=(u=i,(u||[])[aK](e=>String(e)[ar](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aE](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),Me[aE](e)&&!/^Day \d+: fought /[aE](e)?3:0)}}))[ad](e=>e.dated&&!/^Day \d+: met\b/i[aE](e[a1]))
var u
return{head:a,past:s,recent:l,old:c,fixed:e=>(r||s?[(r||"a bond")+(s?", from before the story: knows them well":"")]:[])[ax](n[c1]?["knows them as "+String(n[c1])[ah]("; real name: ",", real name ")]:[])[ax](o[ab]?["has seen: "+o[ad](t=>e||!/^move: /[aE](t)).map(d)[ax](e?[]:o[ad](e=>/^move: /[aE](e))[ab]?[o[ad](e=>/^move: /[aE](e))[ab]+" moves"]:[])[aZ](b0)]:[])[ax]((n.told||[]).map(e=>"told "+e)),moments:f}}(e,t)
if(i)return i
const f=e=>Te((/^Day \d+, ([^:]*): /[bP](e)||[0,""])[1]),u=n||300,h=Te($e(String(a[ai]||"")[ar](c_)[0][ah](/:/g,""),30))
let p=c(!0);(s+p[aZ](b1))[ab]>u&&(p=c(!1))
const m=Math.max(0,...o[ax](l).map(e=>Number((/^Day (\d+)/[bP](e)||[0,0])[1]))),g=[]
for(const e of l[aq]()[cH]())g[ab]<2&&h&&f(e)===h&&g[aQ](["Here before: ",e])
if(a.day&&m&&a.day-m>=5)for(const e of l[aq]()[cH]())g[ab]<2&&!g[aw](t=>t[1]===e)&&g[aQ](["Last time: ",e])
const w=e=>e.moved.reduce((e,[,t,n])=>e+("fear"===t?-n:+n),0),y=d[ad](e=>e.weight)[cH]().sort((e,t)=>t.weight-e.weight),k=y.shift(),b=k&&(y[a4](e=>w(e)*w(k)<0)||y[0]),S=d[ad](e=>e===k||e===b),v=()=>o[ad](e=>!_()[ac](e[ah](/^(Day \d+), ([^:]+): (.*?)\.?$/,"$1: $3 ($2)."))),_=()=>"mattered most: "+S.map(e=>e[a1])[aZ](b1)
b&&(s+p[aZ](b1)+_()+(v().at(-1)||""))[ab]+4>u&&S.splice(S.indexOf(b),1),k&&p[aQ](_())
let x=(s+p[aZ](b1))[ab],I=[],$=[]
const T=e=>x+e[ab]+2<=u,C=v()[cH]()
C[ab]&&(I[aQ](C[0]),x+=C[0][ab]+2)
for(const[e,t]of g){const n=e+t
T(n)&&($[aQ](n),x+=n[ab]+2)}for(const e of C[aq](1)){if(!T(e))break
I[aL](e),x+=e[ab]+2}const M=!(I[ab]!==C[ab]||l[ab]||k&&S[ab]!==d[ab])
return s+(p[ax](I,$)[aZ](b1)||"the name and face only")+bA+(r?"":M?" Nothing else.":" Older memories exist.")}const Ne=e=>C(e)[ad](e=>e&&!e[av]&&!e.of&&e[aP]&&[aM,cI][ac](e[aP][ag]))
function je(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function Ee(e,t){return e?e.next?{...e,next:Ee(e.next,t)}:e[ai]&&t[ai]&&e[ai][al]!==t[ai][al]?{...e,next:t}:{...je(e,t),t:e.t,ok:e.ok||t.ok}:t}const Re=/parched|thirst|dehydrated|no water/i,De=e=>{const t=Number(String(e??"")[ar]("/")[0].trim())
return Number.isFinite(t)?t:0}
function We(e,t,n,a,i,s){const{min:r,max:o,ceil:l,floor:c}=Math,d=3===t&&s.cook&&!i&&!a,f=De(e.hp),u=De(e[b2]),h=De(e[bR]),p=De(e[aV]),m=De(e.health_increment),g=De(e.stamina_increment)
let w=f,y=h,k=""
const b=e=>{k=k?k+b1+e:e}
if(i)k="thirst: rest restores nothing"
else if(4===t)w=a?f:u,y=a?r(p,h+l((p-h)/2)):p,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*m,c=a?l(e*g/2):e*g
w=r(u,f+i+(s[cj]&&!a&&e?m:0)),s[cj]&&!a&&e&&(k="treated by "+s[cj]+" (Field Medic): +1 Health Increment"),y=r(p,h+c),a&&(k="hungry: no Health, half Stamina"),n>0&&b("already recovered this scene")}if(d&&(y=p,b("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cx]||e[b3]||[])[aw](e=>e&&e[bb]&&(b4===e[bb][cw]||b4===e[bb][bE]||/^fast healing$/i[aE](String(e[bb][al]||e[bb][ap]||""))))&&w<u){const e=l(1.5*m)
w=r(u,w+e),b("Fast Healing +"+e+" Health")}if(w>f&&(e.flaw_files||[])[aw](e=>e&&"slow-healing"===e.key)){const e=c((w-f)/2)
b("Slow Healing: half the Health back (+"+e+", not +"+(w-f)+")"),w=f+e}return{hp0:f,st0:h,maxSt:p,newHp:w,newSt:y,note:k,fed:d}}const Fe=e=>ge(d(e||"")[ar](c_)[0])[ah](/-battle-map$/,""),Ae=e=>e&&bu!==e.vital_status&&bu!==e[aN]
async function Le(game,e,t,a,s,r){const c=u(P(game)||0),f=Ne(e).map(e=>e[al]),h=Fe(a),p=await J(game,aD)||{},m=await Q(game,!0),g={...m[cr]}
let w=g[a_]
const y=(p.all||p.who||[])[ad]((e,t,n)=>e&&n.indexOf(e)===t),k=null!=p[ai]&&p[ai]!==h,b=y[ab]&&(k||!f[ab])&&c-(p.since||0)>=4,S=w
for(;w&&(!w.who?.[ab]&&!w.facts?.[ab]||!w.ok&&(w.t||0)-(p.since||0)<4);)w=w.next||null
w&&!w.ok&&(w={...w,ok:!0}),b&&(w=Ee(w,{...p.record,who:y,t:c,ok:!0})),w?g[a_]=w:delete g[a_]
const v=null==p[ai]||k||!y[ab]&&f[ab]>0||b,_=v?{...p,place:h,who:f,all:f,since:c}:{...p,who:f,all:y[ax](f[ad](e=>!y[ac](e)))},x=p[bj],I=e[bk]||s?.jobs?.[aJ]?.[ck]
I&&x&&!x[c2]&&(_[bj]={...x,away:!0}),I||!e[ai]||aR!==e[ai][aP]?.[ag]||x&&!x[c2]&&x[ai]===a||(_[bj]={place:a,turn:c})
const $=function(e){const t=(e[ak]||[])[ad](e=>!e[b5]||b6!==e[b5].how)
return{place:e[ai]&&{name:e[ai][al],file:e[ai][aP]||null},time:e[ba],present:t.map(e=>e[al]),who:t[ad](e=>!e[av]&&e[aP]&&[aM,cI][ac](e[aP][ag])).map(e=>e[al]),facts:[]}}(e),C=p.record,M=C?.[ai],E=$[ai]?.[aP],R=Fe(M?.[al])===h,D=M?.[aP]
if(E?.[aa]&&E[aa]===D?.[aa]?$[ai][aP]=D:R&&D&&!E&&($[ai]=M),_.record=(!v||null==p[ai]&&R)&&C?je(C,$):$,_.recovery=await async function(game,e,t,a,i,s,r,c,f,u,h){const p=a.recovery,m=c?.jobs||{},g=c?.[bv]?.now||{}
if(p?.hold||m[cs]?.pending)return p||null
const w=e[ai]
if(!w?.[al]||ee(Z(e))[aw](e=>N(e.ref?.[al])===N(w[al]))||e[bk]||te(e)||He[aE](w[al])||/(^Battleground$| Battle Map$)/i[aE](w[al])||f.sea||f[am]||c?.[cr]?.[ay]||e[aY][aw](e=>[aI,bG][ac](e[al]))||m[aF]||[cy,b7][aw](e=>m[e]&&h-(m[e].n||0)<=2)||g[aA]||g.on||g.close||g.next)return null
const y=t[af],k=function(e,t){const n=(a=T(e,cu),(a?.[bd]||[])[ad](e=>c$===e.kind&&"Player faction"!==e[bs])[aK](e=>e[a9]||[])).map(e=>e.ref)
var a
const i=new Map
for(const a of e[ak])a.of||a.out||bh===a[bH]||b6===a[b5]?.how||(a[av]?i.set(t[af],a[aP]):aM===a[aP]?.[ag]&&a[aP][aa]&&(cU===a[bH]||n[aw](e=>e?.[aa]?e[aa]===a[aP][aa]:N(e?.[al])===N(a[al])))&&i.set(a[aP][aa],a[aP]))
return i}(e,t),b=[...k.keys()]
if(!k.has(y))return null
const S={since:!r&&p?p.since:h,crew:b},v=p&&h-o(a.since,p.since)>=4,_=!a.who?.[ab]&&c?.[cr]?.[a_]?.[ai]?.[al]===a.record?.[ai]?.[al]
if(v&&!_&&(i||s&&a.who?.[ab])&&p[ci][ac](y)){const t=[y,...p[ci][ad](e=>e!==y&&k.has(e))]
S.paid={t:h,time:e[ba],ids:[],due:t}}else p?.paid&&(p.paid.t===h||p.paid.due[ab]||!r&&p.paid[ba]===e[ba])&&(S.paid=p.paid)
return S.paid?.due[ab]&&!f.met&&await async function(game,e,t,a,i,s){const r=e[af],c=a.due[ad](e=>t.has(e)),f=c[aq](0,6)
a.due=c[aq](f[ab])
const u=f[ad](e=>e!==r).map(e=>t.get(e)),h=(f[ac](r)?[e]:[])[ax](u[ab]?await game.files("Character").getMany(u):[])[ad](Ae)
a[cj]||(a[cj]=h[a4](e=>((e,t)=>(e.skill_files||[])[aw](e=>e&&e.key===t)||(e[cx]||e[b3]||[])[aw](e=>e&&e[bb]&&(e[bb][cw]===t||e[bb][bE]===t)))(e,"field-medic"))?.[ap]||null,a[cj]&&a.due[aQ](...n(a.extra||{})))
const p=[],m=s.Wounded&&(s.Wounded={...s.Wounded})
for(const e of h){const t=e[af],n=(e.conditions||[]).map(d),i=t=>We(e,1,0,n[aw](e=>/hungry|no food|^starving$/i[aE](e)),n[aw](e=>Re[aE](e)),{medic:t})
let{hp0:s,st0:r,newHp:c,newSt:f}=i(a[cj])
if(a.extra?.[t])c=l(De(e[b2]),s+a.extra[t]),f=r
else if(a.ids[aQ](t),!a[cj]&&a.due[ab]){const e=i(!0).newHp-c
e>0&&((a.extra||={})[t]=e)}const u={}
c>s&&(u.hp=c),f>r&&(u[bR]=f),null==u.hp&&null==u[bR]||(await e[bZ](u),p[aQ](e[ap]+" +"+o(0,c-s)+" Health, +"+o(0,f-r)+" Stamina")),m&&t in m&&(c>=e[b2]&&f>=e[aV]?delete m[t]:m[t]=a[ba]||null)}a.due[ab]||delete a.extra,p[ab]&&(i[b8]=p)}(game,t,k,S.paid,f,u),S}(game,e,t,p,k,b,v,s,r,g,c),w===S&&i(_)===i(g[aD])||await m[bZ]({marks:{...g,"Scene cast":_}}),!w)return null
const W=w.who[aZ](b0)||t[ap],F=["Place: "+(w[ai]&&w[ai][al]||a||aB),"Present: "+(w.present||[t[ap],...w.who])[aZ](b0),...w.facts||[]],A="The scene with "+j(W,46)+" is over: run Meet with scene as scene_call shows."
return{end:w,step:L(A,"Meet with scene for the finished scene in scene_call"),how:"Finished scene. "+F[aZ](cz)+". If a bond changed (incl. companion-to-companion), send a, b, change, why, current to Meet (b_change: none if only a changed). Use place_saw for public events. Else use scene {nothing: true}."}}const Oe=e=>Number.isSafeInteger(e)&&e>=0
function qe(e){const t=e?.[bs]??e,n=a5==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bP](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][bc]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return Oe(i)?i:null}const He=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,Be=["Sea","Battle Map","Ship"]
async function Ke(game,e,t,n){if(!e||aR!==e[ag])return!1
if(n[aw](e=>e&&ge(e)===ge(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!Be[ac](t.type)}catch(e){if(e&&ao===e.code)throw e
return!1}}const Ve=(e,t)=>{const[n,a]=d(e||"")[ar](bK)
return n===d(t)&&u(a)||0},Qe=(e=" to bring the voyage up to date.")=>L(aS+S+e,S)
async function Ue(game,e,t){if(!e?.[aa]||!t)return!1
try{const n=bx===e[ag]?(await game.files("Ship Compartment").get(e))?.ship?.referenceId:e[aa]
return!!n&&n===(await game.files("Ship").get(t))?.$referenceId}catch(e){return w(e,1),!1}}function Ge(e,t){const n=e?.chart,a=t[ai]?.[aP]
return!(t[bk]||aR!==a?.[ag]||!a[aa])&&(n?!n.deck&&t[ai][al]===n[al]&&(n.ref?n.ref===a[aa]:n.id===oe({$slug:ge(n[al]),$referenceId:a[aa]})):He[aE](t[ai][al]))}const Je={marine:["marines","a Marine","Marines and Government officials salute and"+H,"Marines and officials"+H],revolutionary:["revolutionary-army","a Revolutionary, in secret","Revolutionaries are comrades; Marines, officials and Cipher Pol arrest or attack them if known."],"cipher-pol":["cipher-pol","a Cipher Pol agent, in secret","Officials obey the badge; pirates, criminals and Revolutionaries are targets."],civilian:["","a civilian","Marines and townsfolk treat them as a citizen until they break the law."],pirate:["","","","Its crew are crewmates; Marines hunt them with that crew; rival crews are foes."]},Xe=(e,t,n)=>e[c3][t+1]?"Merit "+(n||0)+b9+(e[c3][t+1][5]||0)+" for "+e[c3][t+1][0]:"The top of the ladder",ze={marine:["the Marines",_+"deserted the Marines: no rank. Marines arrest them on sight and a bounty can follow."],"cipher-pol":["Cipher Pol",_+"is rogue Cipher Pol: no rank. Cipher Pol and Marines hunt them; a bounty can follow."],revolutionary:["the Revolutionary Army",_+"was cast out of the Revolutionary Army: no rank. Its cells are closed to them; the Government still hunts them."]}
const Ye=["valor-skill","valor-flaw","technique"],Ze=["effective_skills","effective_flaws","technique_entries","technique_files","kit_files","innate","race_mods"],et=["skill_grants","ego_major_grants","technique_grants","wielder_techniques","ego_techniques"],tt={slug:"world-clock",referenceId:"01a20862-791c-759e-bdbf-fef7646a4462",fileTypeSlug:"world-clock"}
function nt(e,t,n){if(e&&bn==typeof e&&!(n>6))if(Array.isArray(e))for(const a of e)nt(a,t,n+1)
else if(!t(e))for(const a in e)nt(e[a],t,n+1)}function at(e,t,n){const a=new Set,i=new Map,s=e=>{for(const t of[][ax](e||[]))t&&bn==typeof t&&t[aa]&&a.add(t[aa])}
for(const[t,n]of[[b3,bb],["flaws","flaw"],[cA,a7]])for(const a of e[t]||[])s(a?.[n])
const r=e=>!(!e[aa]||!Ye[ac](e[ag])||(a.has(e[aa])||i.has(e[aa])||i.set(e[aa],{slug:e[cw],referenceId:e[aa],fileTypeSlug:e[ag]}),0))
for(const t of Ze)nt(e[t],r,0)
for(const e of t||[])if(e)for(const t of et)nt(e[t],r,0)
for(const e of n||[])e&&nt(e.skill_grants,r,0)
const o=[...i.values()].sort((e,t)=>e[ag]+e[cw]<t[ag]+t[cw]?-1:1)
return null!=e.profile?.birth_year&&o[aQ]({...tt}),o}const it=e=>(e.inventory||[]).map(e=>e?.item)[ad](Boolean),st=e=>{const t=[]
for(const n of e||[])if(n)for(const e of et[aq](2))nt(n[e],e=>e[aa]&&a7===e[ag]&&(t[aQ](e),!0),0)
return t},rt=e=>(e||[]).map(e=>e?.[aa]||e?.[cw]||e||"").sort()[aZ](","),ot={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:'Run first every reply, with input {reply: "now"}. Follow its first step.',beforeNarrationTrigger:'Every reply: run it first with input {reply: "now"}, before you write.',afterNarrationTrigger:"A reply was just told.",visibility:"gm",input:{reply:{type:"string",optional:true,description:'Always "now".'}},async run(F,{game}){const H=p()
let V=await game.currentState.get()
const G=["Now","Then","Around","Also around","Moon","Side"],Y=(...e)=>game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:e[aK]((e,t)=>e||t<2?[{kind:a1,label:G[t],text:e}]:[])}}})
let se=null,ye=!1
const $e=!!T(V,aI),Te=e=>J(game,e),Me=(e,t)=>X(game,e,t),je=await Q(game,!1),Ee=je?.[bv]?.now||{},Re=async(e,t=I)=>(await Y(t),{tell_them:e,next_call:t})
if(Ee.close)return Re("The last fight's wrap-up is waiting (XP, loot, what people saw). Run Fight: it finishes that and starts no new fight.")
if(Ee.on&&!$e){const e="Run Fight with break_off set to why the fight stopped, in one line."
return Re("The fight was never closed. "+e,e)}if($e&&null!=Ee.wait)return Re(I)
const De=$e?{}:je?.jobs||{},We=De[cy],Ae=V[ai]?.[aP]?.[aa],Be=P(game)||0
if(We&&Be-(We.n||0)<=2&&Ae&&Ae===We.to)return Re("The fight at "+We[al]+" has not started. "+I+" It brings the fighters along and starts the fight.")
const Ye=De[b7]
if(Ye?.c&&Be-(Ye.n||0)<=2&&(Ae===Ye.at||Ae===Ye.back))return Re("The fight is over but nobody is back in "+Ye[al]+" yet. "+I+" It "+(Ae===Ye.at?"gives the update() that goes back.":"brings everyone back onto their squares."))
const Ze=De[aF]
if(Ze?.f?.[ab]&&Ze.r?.[ab]){if(function(e,t,n){if(!(n>=t.n&&n-t.n<=2))return!1
const a=t.f.map(t=>e[ak][a4](e=>re(t,e))),i=function(e,t){return t.map(t=>JSON[bD]([ie(e),e[ba],e.purpose,e[ak][ad](e=>re(t,e)).map(e=>[e[al],(e[aP]||e.of)?.[aa],e[bH],!!e[av],b6===e[b5]?.how]).sort()]))}(e,t.f)
return a.every((e,n)=>e?!(e.out||!((ae(e)??1)>0)||e[b5]&&"sensed"!==e[b5].how||t.stamp&&t.stamp[n]!==i[n]):void 0)&&a[aw](e=>e[av])&&a[aw](e=>!e[av]&&bh===e[bH])&&(t.stamp||t.r.every(e=>a[aw](t=>t[al]===e[al]&&(t[av]?cU:t[bH])===e[bH])))}(V,Ze,Be))return Re($)
await z(game,aF,null)}const et=await async function(game,e){const t=e[ak][a4](e=>e[av]),n=ot[t?.[aP]?.[aa]]
if(!n||e[bk]||e[aY][aw](e=>aI===e[al]))return null
const[a,i,s,r="Location"]=n,o=(t,n)=>e[aY][a4](e=>e[al]===t)?.[bd][a4](e=>e[bs]===n),l="Set the opening in "+a+ca+i+cb+s+aG,c=o(cV,"Now")?.[a1],d="Place "+t[al]+ca+i+" in "+a+aG,f=c===l||c===d,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[ai]?.[aP]?.[aa]
if(!f&&(game.currentTurn>1||!o(a0,cB)?.items?.[aw](e=>"Decide what to do about the trouble in front of you."===e[a1]&&(!e.state||"open"===e.state))))return null
if("Not set"!==o(a0,aX)?.[a1]||bo!==o(bL,cW)?.[a1]||"Not established"!==o(bB,"Event")?.[a1])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[ai]?.[aP]?.[aa]!==h[af]
if(p&&!u)return null
const m=e[ak][a4](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[aP]?.[aa]),g=cX===s?null:await game.files("Character").get(s)
if(!g&&cX!==s)return{tell_them:"Find the original Character file for "+s+" before opening at "+a+bA}
const w=e[ak][aw](e=>g?e[aP]?.[aa]===g[af]:e[al]===s),y=!p&&!m&&w
if(y&&(t.area===i||c===d||!t.area&&!e.map&&f))return null
const k=[],b=(e,t,n)=>k[aQ]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",ak,m[al]),p&&b("set",ai,oe(h)),!p&&w||b("add",ak,{...g?{id:oe(g)}:{name:s,what:"A deckhand on a moored pirate launch"},position:i,how:"here",side:"Rika"===s?cU:"neutral"}),(p||t.area!==i)&&b("set","people["+t[al]+"].position",i)
const S=y?d:l
return c!==S&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:[{kind:a1,label:"Now",text:S}]}}}),{tell_them:"Open in "+a+ca+i+cb+s+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[bD]({edits:k})+")"}}(game,V)
if(et)return et
if(!$e&&await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ai]?.[aP]?.[aa]&&(await J(game,bM)||"High Noon — Corrida Colosseum Combat Crucible"===e[ba])}(game,V)){const e=V[ak][a4](e=>e[av])
if(!e)return{tell_them:"No player character has joined yet. "+x+bA,next_call:null}
await Te(bM)||await Me(bM,!0)
const t=Ee[aA],n=t?$:'For a duel, run Fight with fighters: [{"name":"<exact scene name>"}]. Fight sets sides. Ask who to face if unset.'
await Y(n)
const a=t?"":" If absent, add them to Arena Floor with update() first."
return{player_voice:W({$name:e[al]}),tell_them:"Corrida Combat Trials. Skip the calendar and season. "+n+a,next_call:t?I:null}}if(!$e&&(V[ak][aw](e=>!(e[av]||e[aP]||e.of||e.out))||await Te("Promoted"))){ye=!0
try{const e=await scripts.meet({extras:!0})
se=e[aW]?e[aW]:null,V=await game.currentState.get()}catch(e){if(e?.code)throw e}}const tt={met:ye,start:H},nt=await async function(game,a,s={}){const r=[],o=(e,t)=>r[aQ](L(e,t)),l=(e,t)=>X(game,e,t),c=P(game),m=a[aY]||[],w=e=>T(a,e),_=a[bk],$=a[ba],R=await game.playerCharacter()
if(s.pc=R,!R)return[L("No player character has joined yet: greet the player and wait.")]
const W=R[ap],F=w(aI)
s[bv]=!!F
const H=F?.[bd]?.[a4](e=>"order"===e.kind),V=F?null:await Q(game,!1),U=V?.[cr]||{}
let G=V?.jobs||{}
const Y=G[aJ],se=U[ay]&&Y,re=!se&&w(bL),oe=D(re,cW),de=D(re,bp),ue=n(U[a$]?.[bu]||{})
s[bu]=h(ue.map(ge))
const we=/^No season planned/i[aE](oe),ye=se||F||we?null:await async function(game,e,t){const n=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a4](e=>a0===e[al])||{})[bd]||[],i=n&&n[al]?n[al]:String((a[a4](e=>aX===e[bs])||{})[a1]||"").trim()
return!i||/^not set$/i[aE](i)?null:game.files("Arc").get(i)}(game,t,e)
return n&&"active"===n[a6]?n:null}(game,m,U),ke=w(a0),be=E(ke,"Current Arc & Adventure")
if(ye&&a1===be?.kind){const{name:e,...t}=ke,n=t[bd][ad](e=>e!==be)
await game.currentState.update({trackers:{"Quest log":{...t,fields:n}}})}const Se=G[cJ],ve=E(w("Sail confirmation"),"Plan")?.[a1],xe=R.scene_state?.card_marks||[],$e=!_&&ve&&xe[a4](e=>e[aj]("sail:"+ve+bK))
!Se||Se.accepted||$e||_||Y?.[aT]||Se[ba]===$||ve&&ve!==Se.id||(G={...G,"Sail plan":null},await z(game,cJ,null),ve&&await game.currentState.update({trackers:{"Sail confirmation":null}}))
const Te=a[ai]?.[aP],Ce=te(a),Me=se&&Ce&&await Ue(game,Te,Y.ship),Pe=V?.[bv]?.now,Ne=w(bG),je=Pe?.[aA]||Pe?.next,Ee=!U.Defeat?.[b_]&&U.Defeat,Re=function(game,e,n,a,i){const s=n[cc]
if(a||=n["Sea offer"],a?.key&&a.key!==s?.key&&!(s?.[cK]>a[cK])&&e[ac]("wu:"+a.key+":yes"))return a
const[r,o]=d(n["World offer"]||"")[ar](bK),l=[{turn:i?.[c4]||0,key:i?.key},...t(n["World departures"]||{}),{turn:u(r),key:"after "+o+" at turn "+r}].sort((e,t)=>t[cK]-e[cK])[0]
if(!l[cK]||s?.key===l.key||s?.[cK]>l[cK]||l.key?.[aj]("season:"))return!1
const c="wu:"+l.key+":"
return e[ac](c+"yes")?l:P(game)<=l[cK]+2&&!e[ac](c+"no")}(game,xe,U,G[cc]||U["Defeat update"],Ee)
if(Ee&&(!Ee.key||Re?.key===Ee.key))return[Ae(Ee.ready&&Re?.key)]
if(Ee?.[c4]===c&&!0===Re)return[O("Wait for the World Update choice.")]
const De=F||(se||$e)&&(je||Ne||C(a)[aw](e=>bh===e[bH]&&!e.out))||se&&(Ce&&!Me||null!=Y.stopped||Y.manual?.stop),We=se&&!De&&Ge(Y,a)
if((se||$e)&&!De){const e=qe($)
if(null==e&&We&&U[bS]!==c)return await l(bS,c),[Qe(" to board. Ask for Day N, HH:MM if unknown.")]
if(se&&null!=e&&!Oe(Y[aA]))return[O("Ask when this leg began. Wait for the answer. Run "+S+" and departed Day N, HH:MM.")]
if(null==e||se&&e<Y[aA])return[O("Wait for the current Day N, HH:MM. Ask if unknown. Set it.")]}if(!De&&!_){if(Y?.manual&&xe[aw](e=>e[aj]("watch:")))return[Qe(" for the chosen heading.")]
if($e){const e=$e.endsWith("|hand")?"will steer by hand":"confirmed the Set sail card",t="Sail with cast_off true"
return[L("The player "+e+": run "+t+" alone. Follow its next_call first.",t)]}if(Me&&Y[aT]?.onDeck&&!Y[ck]&&ve){if(U[a$]?.sail===ve)return[Qe()]
const e="Next Canon Event with leaving true"
return[L(aS+e+". Leave travel unset.",e)]}if(!(U[ay]||Ne||je||Re||U[bT])){const e=(await game.messages()).at(-1)
if("player"===e?.role&&e[cK]>=c-1&&e[aM]===W&&/\b(set sail|cast off|weigh anchor|sailing card|plot (?:a|our|my|the) (?:next )?(?:course|leg)|push (?:the|my|our) (?:boat|ship|skiff|raft) off|push off (?:from )?the (?:pier|dock))\b/i[aE](e[a1])&&!/\b(don['’]t|not|never|won['’]t)\b/i[aE](e[a1])){const e="Sail with "+(Se?"cast_off":"plan")+" true"
return[O(Se?aS+e+cz+x+bA:aS+e+". Add only a named destination. "+x+bA,e)]}}}function Ae(e,t){if(je||G[aF])return L(I,bI)
const n=G[cs]?.pending
if(n){const e="Rest and Recover with pause_id: "+i(n[0])
return L(aS+e+bA,e)}if(Ne||U[aD]?.recovery?.hold)return L((Ne?"After the Challenge, when safe,":"When safe,")+" run Rest and Recover with pause breather.")
if(!e){if(Ee.ready||Ee.chosen)return L(aS+v+"no input to finish the aftermath.",v+"no input")
const e=v+"defeat_id "+i(Ee.id)+", victor their full name and defeat capture, leave or kill"
return L(aS+e+". Decide for "+Ee.winners.map(e=>e[al])[aZ](b0)+" by motive and opportunity. Leave the player's words and actions to them.",e)}const a=v+"update_key "+e
return L((t?"The player pressed Yes on the finale's update. ":"")+aS+a+" until it says done.",a)}const Be=e=>[L((e?"The finale":"Every episode")+" is played. Run "+v+"season true: it closes the season and offers its card."+(e?" Stop at the choice.":""),v+cl)],Je=U[bT]
if(!F&&Je){if(!Je.closed||null==Je[c4])return Be(!0)
const e="finale:"+Je.update_key+":",t=L("Open the next season with Plan Season new_arc true.",k)
if(!Je.done&&!xe[ac](e+"no"))return xe[ac](e+"yes")?[Ae(Je.update_key,!0)]:Je[c4]!==game.currentTurn?[O("The finale's World Update card is unanswered: run World Update with season true to show it again. "+x+cC,v+cl)]:[O("The finale's World Update card is ready. "+x+cC)]
if(!se)return[t]}if(ye?.[bJ]?.[ab]&&ye[bJ].every(e=>cd===e[a6]))return Be(!1)
const Xe=(e=>e?.[bJ]?.[a4](e=>e&&cd!==e[a6])||null)(ye),ze=Xe?.[ai]||ye?.[aR]?.[cw],Ye=_&&!a[ai],Ze=M(a)||"",et=ze&&(Ye||Ze&&ge(ze)!==ge(Ze))?await Ie(game):null
s.atlas=et
const tt=Xe?.[bl]&&!Xe[ai]?null:et?.[a4](ze)||et?.[a4](ye?.[aR]?.[cw])
let nt=et?.[a4](Ze)
Ze&&(nt||ze&&ge(ze)===ge(Ze))?Ce||U[aO]===Ze||await l(aO,Ze):tt&&!Ye&&U[aO]&&(nt=et[a4](U[aO]))
const at=tt&&(Ye||nt&&tt.island!==nt.island&&ge(tt[bf])!==ge(nt[bf]))
if(F){const e=H?.current,t=function(e,t){const n=e=>t[aw](t=>N(e[al])===N(t[al])||N(e[al])[aj](N(t[al])+cv)),a=e=>!e[aP]&&e.of&&(e.of[aa]||e.of[al]),i=e[ak][ad](n).map(a)[ad](Boolean)
return e=>n(e)||i[ac](a(e))}(a,H?.[a9]||[]),n=C(a)[ad](e=>bh===e[bH]&&t(e)),i=H&&n.every(e=>e.out||(ae(e)??1)<=0)&&(n[0]||(await async function(game,e,t){const n=await J(game,"Cleared Flunkies")
return n?.[ai]===ie(e)&&n[bv]===(e=>e?.[bd][a4](e=>"Fight ID"===e[bs])?.[a1]||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,a,F))[aw](e=>bh===e[bH])),s="A fight is running",r=", round "+(H?.round||1)
i?o(s+" and no foe stands: run Fight to close it.",bI):xe[aw](e=>e[aj]("act:"))?o("Run Fight with {}. The player's choices are saved.",bI):N(e)===N(W)&&R.hp>0&&!C(a)[aw](e=>e[av]&&e.out)?o(s+r+", and it is "+W+"'s turn: run Fight first when their press said so, else hand the turn to them (Player's combat turn: the card)."):o(s+r+": run Fight.",bI)}const it=R[an]||[],st=e=>it[aw](t=>t?.kind===e),rt="draft"===R[cL],ot=R.level||1,lt="Upgrade Kit with who "+W,ct=" with character "+W,dt="Spend Points"+ct,ft="Build Technique"+ct,ut=(e,t,n="")=>O(W+e+": run "+t+n+az,t),ht=st(aA),pt=R.creation_start_location,mt=pt?.[aa]||pt?.[cw]?pt:null,gt=st("build"),wt=R.technique_view?.[aw](e=>bz===e?.grant_source&&N(e[al])[aj](N(W)+":")),yt=!gt&&(R[bH]||ot<=1&&!mt),kt=R.points||{},bt=kt[bb]?.remaining||0,St=!wt&&kt[a7]?.remaining>0,vt=!gt&&!ht&&!wt,_t="quick"===R[c5],xt=R[bH]&&ot>1&&kt.attribute?.remaining>0&&!st("start-level"),It=!gt||!ht||St||xt
if(!F&&!gt&&st("own-kit")&&!st(bU))return r[aQ](ut(" builds their own Kit first",lt)),r
if(_t&&It&&!F)return o(W+" chose Quick Start when they were made: run Quick Start.","Quick Start"),r
const $t=bt>0||yt&&R[bH]
if($t&&vt&&(rt||yt)&&"guided"!==R[c5])return r[aQ]({...O("Ask: Quick Start or step by step? Quick, or they asked for a fast setup: run Quick Start. Step by step: run "+dt+bA),card:1}),r
$t&&(rt||yt)?r[aQ](ut(bt>0?cD+bt+" Skill Points to spend":" has not chosen Skills and Flaws yet",dt)):rt&&r[aQ](O(W+"'s sheet is a draft: show the build and wait for the player to accept it."))
const Tt=oe&&!we,Ct=D(ke,aX).trim(),Mt=/^not set$/i[aE](Ct)&&bo===oe,Pt=g(R.kit_points)?R.kit_points:3,Nt=d(U[cM]||"")[ar](bK),jt=d(R.$id||W),Et=d(c||0),Rt=Nt[0]===jt&&u(Nt[2])||0,Dt=Rt>0&&Nt[1]===Et,Wt=!F&&St&&Pt>0&&(Dt||Rt<3)&&ht&&!st("kit-start")&&!st(bU)
let Ft=!1
const At=w(bB),Lt=D(At,"Event").trim(),Ot=!Lt||/^Not established$/i[aE](Lt),qt=!ht&&(gt||!mt&&["ready","draft"][ac](R[cL]))
if(!F&&!se&&!Tt&&(Mt||(!Ct||/^not set$/i[aE](Ct))&&Ot)&&(ot<=1||gt||rt)){const e=mt?d(mt[cw]||"")[ar](c0)[ad](f).map(e=>e[0].toUpperCase()+e[aq](1))[aZ](cv):""
if(qt)Ft=!0,r[aQ](ut(" has not chosen where the story starts",dt+" and start true",","))
else if(Te?.[aa]&&mt?.[aa]&&Te[aa]!==mt[aa]){Ft=!0
const t=Wt?lt:St?ft:Ot?b:Mt?k:null
o("The story starts in "+e+": set place to "+e+" with update(), with only "+W+" there."+(t?" Then run "+t+bA:""),t)}}if(s.busy=Ft||rt||(ot<=1||R[bH])&&!gt,!Ft&&Wt)return Dt?(o(W+"'s Kit card is open: play on from where the story stood."),r):(r[aQ](Rt?L(W+" still has "+Pt+cm+q):ut(cD+Pt+cm,lt)),await l(cM,jt+bK+Et+bK+(Rt+1)),r)
if(!Ft&&St&&(Ft=!0,o(W+" has no move of their own yet: run "+ft+bA,ft)),!F&&!Ft&&gt&&ht&&xt&&(Ft=!0,r[aQ](ut(" starts at level "+R.level+" with points to spend","apply-level"+ct+" and spend true",","))),F||Ft||s.busy||!Ot||o("The canon clock is not set: run "+b+bA,b),F||Ft||(Mt?o("No season is planned: run "+k+" and follow its next_call.",k):/^Skeleton:/[aE](oe)&&o("The season is rolled but not written: run "+y+", then write the season and episodes it asks for in one call.",y)),!F){const t=Te
if(se&&!De){const e=Me&&qe($)>=Y[aA]+60*Y.hours,n=e?await async function(game,e,t){const n=qe(t)
if(!e||!e.ship||null!==n&&null!=e[aA]&&(n-e[aA])/60<e.hours-.5)return null
let a=null
try{const t=await game.files("Ship").get(e.ship)
a=t&&(await t.relations()).inside}catch(e){if([ao,cS,bY][ac](e&&e.code))throw e
return null}return a&&a[ap]&&a[af]!==e.berth&&![e.port,e.from][aw](e=>e&&ge(e)===ge(a[ap]))&&await Ke(game,{referenceId:a[af],slug:a[bE],fileTypeSlug:aR},a[ap],[e[c6],e[bV],e.goal?.[al]])?a:null}(game,Y,$):null,o=n?{...a,place:{name:n[ap]}}:a
if(e&&(s.dock=n?i({$name:n[ap],$referenceId:n[af],$slug:n[bE]}):"none"),function(e,t,n){const a=qe(t[ba]),i=(a-e[aA])/60,s=t[ai],r=!(!s||n||t[bk]||He[aE](s[al]))
return e[aT]&&!e.left?!r||i>=6||[e[c6],e.goal?.[al],e[bV]][aw](e=>e&&ge(e)===ge(s[al])):r&&!Ge(e,t)||i>=e.hours||null!=e.rationDays&&(e=>Math.floor((e+24-12)/24))((a-(e.rationStart??e[aA]))/60)>e.rationDays}(Y,o,(Ce||!t&&(!Y[aT]||Y.left))&&!n)){const e=!!o[ai]&&!_&&!He[aE](o[ai][al])&&(!!n||await Ke(game,t,o[ai][al],[Y[c6],Y[bV],Y.goal?.[al]])),a=ge(o[ai]?.[al])+bK+Y[aA]+bK+($||"")
e?U[au]===a||Se&&!Se.accepted&&Se[ba]===$&&ve===Se.id||(Ve(U[a2],Y[aA])<3?s[am]=a:U[au]===Y[aA]+cN||r[0]?.[bC]||(await l(au,Y[aA]+cN),r[aL](L("The voyage stays open: Sail failed 3 times to end it. To sail on, run Sail with plan true for a new voyage.")))):r[aQ](Qe())}}else!De&&U[ay]&&r[aQ](Qe())
const n=d(U[cf]||"")
if(n&&!De){const[e,a,i]=n[ar](bK)
if(s[am]&&s.dock&&"none"!==s.dock);else if(se?Me&&Y.ship===e:t?Ce&&await Ue(game,t,e):N(Ze)===N(e)){se||o("When "+e+" reaches "+(a||"land")+", set place to "+(a||"the island")+cb+e+" as the ride: it carries the ship to its dock.")
const t=A($).day;/\bday\s+\d+/i[aE](d($||""))&&/^\d+$/[aE](i||"")&&t>u(i)&&(s.sea=!0)}else _||se||await l(cf,null)}!De&&U["Sheets due"]&&(s.sea=!0)
const c=Ze,h=U["Dossier given"],p=e=>ge(d(e||"")[ar](c_)[0])
if(!s.busy){s.end=await Le(game,a,R,c,V,s)
const e=Xe?.[bl]&&!at?await async function(game,e){const t=j(D(e,cg),50)[ah](/\|/g,"/")
if(!t)return 0
const n=d(await J(game,bW)||"")[ar](bK),a=d(P(game)||0),i=n[0]!==t?1:n[2]===a?u(n[1])||1:(u(n[1])||0)+1
return n[0]===t&&n[1]===d(i)&&n[2]===a||await X(game,bW,t+bK+i+bK+a),i}(game,re):0
s[b$]=await async function(game,e,t,n,a,i,s){if(!e||!t?.[bl])return null
const r=a?.arc===e[ap]&&a.episode===t[aC]?a:null
if(r&&!r.handled)return{...r,...me(e,t[aC],r)}
const o=u(i?.t||P(game)||0)
if(a?.arc===e[ap]&&o<=a[cK]||!i&&(!(s>=10)||r))return null
const l={arc:e[ap],episode:t[aC],turn:o,place:i?.[ai]?.[al]||M(n)||"At sea",source:i?"scene":"watch"}
return await X(game,bN,l),{...l,...me(e,t[aC])}}(game,ye,Xe,a,U[bN],s.end?.end,e),s[b$]&&o("Check episode "+Xe[aC]+" against what actually played. Run Plan Season with check as shown in episode_check.","Plan Season with check as shown in episode_check")}const m=R[an]||[],w=G.Awards?.pending?.[0],k=e=>(d(e).match(/^Run Award XP .*transaction_key (\S+)\.$/)||[])[1],b=e(U[bq]?.arc===ye?.[af]&&U[bq]?.calls||{})[ad](([,e])=>{const t=k(e)
return t&&(t===w||![...m.map(e=>e?.[c7]),...(G.Awards?.completed||[]).map(e=>e?.[a1])][ac](t))}).sort((e,t)=>(k(t[1])===w)-(k(e[1])===w)||e[0]-t[0])[0]
b&&o(b[1][ah](/^Run/,"Pay episode "+b[0]+": run"),b[1][ah](/^Run |\.$/g,""))
const S=Tt&&!/^Skeleton:/i[aE](oe)&&(!1===Xe?.[bl]||/Not written yet/[aE](de))
S&&o("This episode is not written out: run "+y+" and write the current episode from the last outcome before play.",y),se||!c||Ft||p(h)===p(c)||o("The scene is in "+c+" and has had no dossier: run "+K(c)+bA,K(c))
const v=[R[af],R.$id,R[bE]][ad](f),x=e=>!!e&&(a5==typeof e?v[ac](e)||N(e)===N(W):v[ac](e[aa])||v[ac](e.$id)||v[ac](e[cw])||N(e[ap])===N(W))
if((R[aH]||[])[aw](e=>e&&x(e[bm]))&&o(W+"'s sheet has a relationships row for "+W+": remove that row with update(). Bonds are written by Meet with scene."),s.end&&r[aQ](s.end.step),g(R.experience)&&g(R[bw])&&R[bw]>0&&R.experience>=R[bw]&&(R.level||1)<30)r[aQ]({...O(W+" has earned a level: say so in one line of table talk and offer to spend a turn on it. apply-level opens when they agree."),card:1})
else{const e=U["Story moves"]||{},t=[cu,"Guests aboard"][aK](e=>T(a,e)?.[bd]||[])[aK](e=>e[a9]||[]).map(e=>e.ref),n=[{referenceId:R[af],name:W},...t][a4](t=>t&&e[t[aa]]&&!e[t[aa]].seen)?.[al]
n&&r[aQ]({...O(n+" can learn from the story: run apply-level with character "+n+az,"apply-level with character "+n),card:1})}Pt>=3&&U[cO]!==d(Pt)&&r[ab]<2&&!r[aw](e=>e?.card||/^(Spend Points|Upgrade Kit|Build Technique|apply-level|Quick Start)/[aE](e?.[cY]||""))&&(o(W+cD+Pt+" Kit points for their own Kit"+q),await l(cO,d(Pt))),Tt&&!/^Skeleton:/i[aE](oe)&&!S&&((e,t)=>{const n=e[ad](e=>!1===e?.[bl]&&cd!==e[a6])
return n[0]?.[aC]<=t+2?n:[]})(ye?.[bJ]||[],Xe?.[aC])[ab]&&o("The season's next episodes are not written: at the next quiet moment run "+y+" and write them in one call.",y)}De||s.busy||s.sea||s[am]||!(r[ab]<2)||r[aw](e=>e[cY]||e[bC]||e.card)||Y?.[aT]||!await async function(game,e){return!(!e||e.n>3)&&(e[cK]===game.currentTurn||(await X(game,cn,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,U[cn])||r[aL](Qe(" alone: it takes the ship's record out of her old port."))
const Ht=e=>e[cY]||e.card||e[bC],Bt=!(F||Ot||s.busy||s.met||s.sea||s[am]),Kt=Bt&&!s.end&&!s[b$]&&!r[aw](Ht),Vt=Bt&&!Re&&!Ne&&!e(G)[aw](ne)
if(Kt&&Re?.key&&(!De||Ne||je))return[Ae(Re.key)]
if(Kt&&Vt){const e=Me&&!De&&Y[ck]&&(!Y.chart||Y.resume)&&!_
e&&r[aL](Qe())
const t=se&&!De&&!e&&Y[ck]&&!Y[aT]&&await scripts.sailPlan({by:"continue",ship:Y.ship,turn:c})
t?.[ba]&&(s[ba]=t[ba])
const n=U["Other ships"]?.due
if(Oe(n)&&!De&&!e&&p()-s[aA]<1300&&n<qe(s[ba]||$)&&await scripts.otherShips({calendar:'{"tick":1}'}),t?.[bO]){const e=t.progress||_||We,n=L(t[bO]+(e&&!t.progress?" Run "+S+bA:""),e&&S)
e?r[aL](n):r[aQ](n)}}if(!We||s.busy||s.end||s.sea||s[am]||r[aw](e=>e.card||e[bC]||e[cY]===S)||r[aL](Qe()),!F&&!1!==Xe?.[bl]&&Tt){const e=ce(a),t=ee(Z(a)),n=Ce&&1===t[ab]&&await Ue(game,Te,t[0].ref),i=U[a8],r=function(e,t,n,a,i){return e&&t&&n&&e.arc===t[af]&&e.ep===n[aC]?e:{arc:t?.[af],ep:n?.[aC],day:1===n?.[aC]&&t?.opened_day?t.opened_day:a,turn:i||0,cont:0,lastTurn:0,cued:null}}(i,ye,Xe,e,c)
Ye||!ye||i&&i.arc===ye[af]&&i.ep===Xe[aC]||await l(a8,r)
const f=!Ye&&ye?function(e,t,n,a,i){const s=e.cued,r=s?s.day:e.day,o=(e.cont||0)-(s?.cont||0),l=s?s[cK]:e[cK],c=r>0?n-r:0
if(!(c>=1||o>=2||l>0&&a-l>=12))return null
const d=(s?.n||0)+1,f={...e,cued:{day:n,turn:a,cont:e.cont||0,n:d}},u="Episode "+t[aC],h="run Plan Season with replan true."
if(i[c2])return{next:f,cue:u+" open since Day "+e.day+" (at "+(i[ai]||"sea")+"): "+(i.aboard&&!i.ownShip?"land at "+i.site+", captain acts, or ":"move to "+i.site+" or ")+h}
const p=c>=1?c+"d":o>=2?o+"x":"6+ replies"
return{next:f,cue:u+(d>=2?" still stalled ("+p+"): resolve or "+h:" stalled ("+p+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[cE]?": "+String(t[cE])[aq](0,90):"")+").")}}(r,Xe,e,c,{away:!!at,aboard:Ce,ownShip:n,place:Ze,site:tt?.[al]}):null
if(f&&await l(a8,f.next),Ye)o("Play the journey with the travellers and others whose arrival is established.")
else if(at)o(f?f.cue:"The episode is set in "+tt[al]+". Play this scene with locals and people whose presence here is established.")
else{s.cast=s.busy||Ft?[]:(await async function(game,e,t,n,a){const i=M(e)
if(!t?.[bl]||!i||e[bk]||te(e))return[]
const s=ge(t[ai]),r=ge(i)
if(!s||![r,Fe(i)][ac](s))return[]
const o=h(C(e).map(e=>N(e[al]))[ax](N(n[ap])))
for(const t of pe(e))o.add(t)
for(const e of n[aH]||[])e&&e[al]&&cT!==e[a6]&&(!e[bm]||(e[bz]||[])[ab]||(e.older||[])[ab])&&o.add(N(e[al]))
const l=[...h(t.cast||[])][ad](e=>e&&!o.has(N(e))),c=await async function(game,e,t,n){const a=pe(e),i=(e=>new Set((e[aY]?.[a4](e=>co===e[al])?.[bd]||[])[aK](e=>e[a9]||[])[ad](e=>!e[bd]?.[aw](e=>"Whereabouts & Task"===e[bs]&&/^with the party/i[aE](e[a1]||""))).map(e=>String(e.ref?.[al]||"")[bc]())))(e),s=C(e),r=t[ad](e=>e&&!s[aw](t=>N(t[al])===N(e))&&(i.has(N(e))||!a[ac](N(e))))
if(!r[ab])return h()
const o=await le(game),l=ce(e)
if(!o[bF].size&&!r[aw](e=>o[aU][e]||o[bu][e]))return h()
n||=await Ie(game)
const c=M(e)&&n[a4](M(e)),d=c&&(n[aP][c.island]||c)
if(c&&o[bF].size&&[c[bf],d[bf]][aw](e=>o[bF].has(ge(e)))){const e=await _e(game,c.sea||d.sea)
e&&he(o,e,l)}const f=r[ad](e=>o[aU][e]||o[bu][e])
if(!c)return h(f[ad](e=>[aB,b_][ac](fe(o,e,l))).map(N))
const u=o[ak].Luffy?.[7]
u&&s[aw](e=>e[aP]?.[aa]===u&&!e.out)&&(o.at={...o.at,[u]:[c[bf],1/0]})
const p=h([c[bf],d[bf]].map(ge))
return h(f[ad](e=>{const t=fe(o,e,l)
return t&&(b_===t||!p.has(ge(t)))}).map(N))}(game,e,l,a)
return l[ad](e=>!c.has(N(e)))[aq](0,2)}(game,a,Xe,R,et))[ad](e=>!s[bu].has(ge(e)))
const e=(Xe?.cast||[])[ax](Xe?.opponents||[]).map(N),t=[Xe?.what_happens,Xe?.[cE],Xe?.choice,Xe?.cliffhanger][aZ]("\n"),n=ue[ad](n=>e[ac](N(n))||(/\p{Lo}/u[aE](n)?t[ac](n):new RegExp("(^|[^\\p{L}])"+n[ah](/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","u")[aE](t))),i=R[an]||[],l=i[aq](i.map(e=>/-ep-\d+$/[aE](e?.[c7]||"")).lastIndexOf(!0)+1)[ad](e=>"xp"===e?.kind&&(e.day||0)>=r.day&&/^Defeated /[aE](e[bs]||""))[aK](e=>N(e[bs][aq](9))[ar](b0))
o(function(e,t,n=[],a=[]){const i=e?.choice?d(e.choice):D(t,bp)[ah](/^The choice:\s*/i,"")
if(n[ab]){const e=j(n[aZ](cF),42)+(n[ab]>1?" are":" is")+" dead. Play on without them. "
return!i||n[aw](e=>N(i)[ac](N(e)))?e+"Replan the open choice from the current scene.":j(e+bg+i,160)}return a[ab]?j("Already beaten: "+j(a[aZ](cF),60)+". Play only what is still open of: "+(i||bi),160):bg+j(i||bi,95)+". Use people established here."}(Xe,re,n,(Xe?.opponents||[])[ad](e=>l[ac](N(e))))),f&&(s.mom=f.cue)}!Ye&&f&&(s.st=Ce&&!n?"c":"s")}else r[ab]||o("Play the scene: answer what the player's character just did.")
!F&&Tt&&!/^Skeleton:/i[aE](oe)&&(E(ke,cB)?.items||[])[aw](e=>e&&B[ac](d(e[a1]||"").trim())&&(!e.state||"open"===e.state))&&o("The Quest log's Main quest is still the game start's placeholder: reword it as the crew's current goal, as they know it.")
const Qt=U["Calendar asks"],Ut=u(/\bday\s+(\d+)/i[bP](d((s[ba]||$)?.[bs]||s[ba]||$))?.[1])||(s[ba]||$)?.day,Gt=U[a$]
return Vt&&!Y?.[aT]&&(!(Ut<=Gt?.calendarDay)||Gt.hat&&(Gt.fresh||(a[ai]?.[al]||"")+(_||Y?.[ck]?"~":"")!==Gt.spot)||U.News?.[ab]||Qt?.sure?.[ab]||Qt?.[cY]&&Qt.n<2)&&(s[ch]={free:!r[aw](Ht),waits:r[aw](e=>e[bC]||e.card||e[cY]===S),time:s[ba]||$}),r}(game,V,tt)
let lt=null
const ct=2300-(p()-H)
if(tt[am]&&(ct<800||ye))tt[am]=null,nt[0][bC]||nt[aL](Qe())
else if((tt.sea||tt[am])&&!tt[bv]){const e=()=>(game=>U(game,"jobs",aJ))(game),t=i(await e())
let n=null
try{n=await scripts.sail({ms:o(300,ct),...tt.dock?{dock:tt.dock}:{}}),lt=tt[am]||n.days||n[ci]?n[bO]:null}catch(n){const a=n?.code
if(!tt[am]&&a)throw n
if(tt[am]){w(n,1),tt[cP]=!0
const a=d(n?.[cp]||n)[ar]("\n")[0][aq](0,160)[ah](/\.?$/,bA)
if(m("Sail threw: "+a),cZ!==t&&null==await e())tt[aW]=!0,lt="Sail ended the voyage. Its report failed. Tell where the crew is now."
else{await Me(au,tt[am])
const e=Ve(await Te(a2),s(t)[aA])+1
await Me(a2,s(t)[aA]+bK+e),lt="The voyage stays open. Sail could not end it here. Go on with the scene."}}}if(n){const a=i(await e())
tt[aW]=cZ!==t&&cZ===a,tt[aW]&&(lt=n[bO]),!tt[am]||n[cQ]||tt[aW]||a!==t||await Me(au,tt[am])}if(tt[aW]){const e=nt[ad](e=>e[cY]!==S)
nt[ab]=0,nt[aQ](...e[ab]?e:[L(tt[cP]?"Go on with the scene.":"Tell Sail's result in the story.")])}n&&(tt[aW]||tt[am])&&n[cQ]&&!nt[0][bC]&&nt[aL](L(n[cQ],S))}let dt=null
if(tt[ch]){const e=p()-H
try{dt=await scripts.otherShips({calendar:i({...tt[ch],ms:2300-e,heavy:!!tt[b8]||e>900})})}catch(e){w(e,1),m("calendar "+e?.[cp])}dt?.[cY]&&(tt[ch].free?nt[aL](L(dt[a1],dt[cY])):tt.also=dt[a1])}const ft=await J(game,"Join notices"),ut=ft?.idle,ht=ce(V),pt=!nt[0][bC]&&!nt[aw](e=>e[cY]===b)
if(!dt&&!tt[bv]&&!tt.busy&&p()-H<1300&&!ft?.done&&(!(ut&&ht>=ut.from&&ht<ut.day&&game.currentTurn<ut[cK])||pt&&V[ak][aw](e=>ut.who[ac](e[aP]?.[aa]||ge(e[al])))))try{tt[c8]=(await scripts.sceneBonds({by:"joins",request:pt?"ask":c0})).text}catch(e){w(e,1),m("joins "+e?.[cp])}const mt=nt[0][bC]||nt[0][cY]&&!nt[1]?"--":nt[0][cY]?c0:""
if(!dt&&!tt[bv]&&!tt.busy&&p()-H<2e3&&(tt.st||!nt[0][bC]&&T(V,co)))try{const e=await scripts.sceneBonds({by:c2,request:mt+(tt.st||"")})
if(e[aZ]&&p()-H<2200)try{await scripts.challengeShift({go:e[aZ]}),tt.back=e[aZ][aZ](b0)+(e[aZ][1]?" are":" is")+" back in the party. Staying here instead: run Challenge Shift with stay [{name, task, at}].",e.ask&&(e[a1]=null)}catch(e){w(e),m("rejoin "+e?.[cp])}e[a1]&&(mt?tt.also=e[a1]:nt[aL](L(e[a1],e[cY]))),tt[c2]=e[c2]}catch(e){w(e)}const gt=!!nt[0][bC],wt=tt.end?nt.indexOf(tt.end.step):-1
gt&&(nt[ab]=1)
const yt=j(nt[0][a1],158),kt=j(nt[1]?nt[1][a1]:gt?"Then wait for the player.":"Then play the scene.",158),bt=function(e){const t=A(e)
return t.full?t.night?"Full moon up now: a Mink who sees it can take Sulong.":"Full moon tonight from dusk: Minks can take Sulong.":t.days_to_full<=2?"Full moon "+t.next+" (Day "+t.next_full_day+").":null}(tt[ba]||V[ba])
await async function(game,e){if(!e||!ze[e[bH]]||(e.service||{})[a6]||!(e[an]||[])[aw](e=>e&&aA===e.kind))return
const t=function(e,t,n){const a=((e,t)=>t&&e.ladders[a4](e=>e[bH]===t)||null)(e,t),i=[]
let s=-1
return a&&a[c3][bX]((e,t)=>{e[1]<=n&&(!e[4]||i[ac](e[0]))&&(s=t)}),s<0?null:((e,t)=>({rank:e[c3][t][0],rung:t,gives:e[c3][t][3],status:c9,merit:0,standing:Xe(e,t,void 0)}))(a,s)}(await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/[bP](String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),e[bH],e.level||1)
t&&await e[bZ]({service:t})}(game,tt.pc),await async function(game,e){const t=e&&e[an]||[]
if(!e||!a(e[da])||!t[aw](e=>e&&aA===e.kind)||t[aw](e=>e&&cG===e.kind))return
const n=(e.inventory||[])[aq](),i=h(n.map(e=>e&&e.item&&(e.item[aa]||e.item))),s=[]
for(const t of e[da][aq](0,3)){if(!t||i.has(t))continue
let e=null
try{e=await game.files("Equipment").get(t)}catch(t){w(t),e=null}e&&(n[aQ]({key:"start-"+e[bE],item:e,quantity:1}),i.add(t),s[aQ](e[ap]))}const o={}
!r(e[b2])||e.hp>=e[b2]||(o.hp=e[b2]),!r(e[aV])||e[bR]>=e[aV]||(o[bR]=e[aV]),await e[bZ]({...o,inventory:n,wealth:{...e.wealth||{},amount:2e4},advancement_history:t[ax]([{kind:cG,label:"Set out with "+(s[ab]?s[aZ](b0)+cF:"")+"20000 Beri",transaction_key:"start-gear-1"}])})}(game,tt.pc)
const St=await async function(game,e){const t=Je[e?.[bH]]
if(!t)return""
const n=e.service||{},a=ze[e[bH]]
if(a&&"deserter"===n[a6])return a[1]
if(a&&c9===n[a6]&&n.rank)return j(_+"is "+n.rank+b9+a[0]+cz+(n.gives||""),160)
const i=e.primaryFaction
if(!i||!i[aa]||i[cw]===t[0]||"civilian"===e[bH])return t[1]?_+"is "+t[1]+cz+t[2]:""
let s=null
try{s=await game.files("Faction").get(i)}catch(e){if(e?.code)throw e}const r=s?s[ap]:d(i[cw]||"")[ar](c0)[aZ](cv),l=t[3]||t[2],c=n=>_+("pirate"===e[bH]?"sails with the "+n:"is "+t[1][ah](", in secret","")+b9+n)+cz
return c(j(r,o(8,158-c("")[ab]-l[ab])))+l}(game,tt.pc),vt=tt.pc&&!tt[bv]&&!tt.busy&&!dt,_t=vt?await async function(game,t,n,a,i){const s=M(t)
if(!s||!n||te(t))return[]
const r=d(t[ak][a4](e=>e?.[av])?.area||""),o=ge(s[ar](c_)[0])+"/"+ge(r),c=await J(game,aD)
let u=c&&c.at===o?c.picks||[]:null
const p=e=>ge(d(e)[ar](/ \[|:/)[0])
u&&!u[aw](e=>i.has(p(e)))||(u=u?u[ad](e=>!i.has(p(e))):await async function(game,t,n,a,i,s,r){s||=await Ie(game)
const o=s[a4](a)
if(!o)return[]
const c=i?s[a4](i):null,u=s[aP][o.island]||o,p=o.sea||u.sea
if(!p)return[]
const m=h([o[bf],u[bf]].map(ge)),w=h([o[aP]])
for(let e=!0;e;){e=!1
for(const t of s.all)t.parent&&w.has(t.parent)&&!w.has(t[aP])&&(w.add(t[aP]),e=!0)}const y=(e,t)=>!!t&&t[al][ab]>=5&&N(e)[ac](N(t[al])),k=i&&!c?N(i[ah](/^the\s+/i,"")):"",b=(e,t)=>c&&c!==o&&(e===c[aP]||y(t,c))||k[ab]>=5&&N(t)[ac](k)?7:e===o[aP]||y(t,o)?4+(e===o[aP]&&y(t,o)?1:0):e&&w.has(e)?3:1,S=[],v=await _e(game,p),_=v||{},x=await le(game)
if(v){const e=ce(t)
!function(e,t,n,a){he(e,t,n)
const i={},s={},r={},o=Object.keys
for(const[e,n]of Object[a9](t))for(const t of n)i[t[0]]=e,s[t[0]]=t
for(const l of new Set([...o(e[aU]),...o(e[bu]||{})])){const o=ue(e,l,n,a)
if(1===o[ab]&&null===o[0])continue
const c=o.map(t=>null===t?i[l]||(e[ak][l]||[])[9]||null:t)[ad](Boolean)
r[l]=c,i[l]&&!c[ac](i[l])&&(t[i[l]]=t[i[l]][ad](e=>e[0]!==l))
let d=s[l]||e[ak][l]?.[aq](0,8)
const f=de(e,l,n)
d&&f&&(d[6]||e[aU][l]?.[aw](e=>/^with /[aE](e[2])))&&(d=[...d[aq](0,3),"",f[aj](a3)?"Travelling "+f:"See their sheet.",[],"",d[7]],i[l]&&(t[i[l]]=t[i[l]].map(e=>e[0]===l?d:e)))
for(const e of c)d&&t[e]&&!t[e][aw](e=>e[0]===l)&&(t[e]=t[e][ax]([d]))}}(x,_,e,e)}for(const[t,n]of e(_))if(m.has(ge(t)))for(const e of n)e[6]||ke.has(e[2])||S[aQ]({name:e[0],file:e[7]||null,type:br,role:[e[3],e[2]][ad](f)[aZ](cv),line:d(e[4]||"")[ah](/^[^.]*?—[^.]*?\b(East Blue|Paradise|New World|Red Line|Grand Line|North Blue|South Blue|West Blue)\.\s+/,""),area:b(null,e[4])})
let I="",$=null
for(const e of(await xe(game,"Minor People - "+p))[ar]("\n")){const t=/^## (.+)/[bP](e)
if(t){I=ge(t[1]),$=null
continue}const n=/^### .*\[([^\]]+)\]\s*$/[bP](e)
if(n){$=n[1]
continue}const a=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bP](e)
a&&m.has(I)&&!x[bF].has(I)&&S[aQ]({name:a[1].trim(),file:a[2],type:cR,role:a[3].trim()[ah](/\.$/,""),line:"",area:b($,a[3])})}const C=R(t),M=h((n[aH]||[])[ad](f).map(e=>e[bm]&&bn==typeof e[bm]?e[bm][cw]||ge(e[al]):ge(e[bm]||e[al]))),P=T(t,bL),E=D(P,"Cast")[ar](/,\s*/).map(ge)[ad](f),W=h(we([D(P,cg),D(P,bp)][aZ](cv))[ad](e=>!ve.has(e))),F=ge(n[ap]),A=S[aK](e=>{const t=ge(e[al])
return r.has(t)||C.has(t)||t===F||be[aE](e.role)?[]:[{...e,met:M.has(t)||e[aP]&&M.has(e[aP])||E[ac](t),score:10*e.area+l(2,we(e.role+cv+e.line)[ad](e=>W.has(e))[ab])}]}),L=A[ad](e=>!e.met),O=(L[ab]?L:A).sort((e,t)=>t.score-e.score||e[al].localeCompare(t[al])),q=e=>ge(e[al])[ar](c0)[0]
let H=[]
for(let e=0;e<4;e++){const e=O[ad](e=>!e[b_])
H=[e[0],e[aq](1)[a4](t=>q(t)!==q(e[0]))||e[1]][ad](f)
for(const e of h(H.map(e=>e.type))){const t=H[ad](t=>t.type===e&&t[aP]&&!t.id)
if(!t[ab])continue
let n=[]
try{n=await game.files(e).getMany(t.map(e=>e[aP]))}catch(e){if(e?.code)throw e}t[bX]((t,a)=>{const i=n[a]
if(!i||/^(dea|cap|neu|def)/[aE](i[aN])||g(i.hp)&&i.hp<=0)return void(t[b_]=!0)
if(t.id=oe(i),cR!==e)return
const s=d(i.description||"")[ar](/(?<=\.)\s+/)[aq](1),r=h(we(t.role)),o=s[a4](e=>/^hook:/i[aE](e)),l=s[ad](e=>!Se[aE](e)&&2*we(e)[ad](e=>r.has(e))[ab]<we(e)[ab]),c=o?o[ah](/^hook:\s*/i,""):l.pop()||""
t.line=c.charAt(0).toUpperCase()+c[aq](1)})}if(!H[aw](e=>e[b_]))break}return H[ad](e=>!e[b_]).map(e=>j(e[al]+(e.id?" ["+e.id+"]":"")+": "+j(e.role,70)+(e.line?cz+e.line:""),158))}(game,t,n,s,r,a,i),await X(game,aD,{...c||{},at:o,picks:u}))
const m=R(t)
return u[ad](e=>!m.has(p(e)))}(game,V,tt.pc,tt.atlas,tt[bu]):[],xt=vt?await async function(game,e,t){const n=pe(e),a=Ne(e)[ad](e=>!e.out),i=a[ad](e=>n[ac](N(e[al])))[ax](a[ad](e=>!n[ac](N(e[al]))))[aq](0,5)
if(!i[ab])return[]
const s=ge(M(e)?.[ar](c_)[0])+bK+ge(t[ap])+bK+i.map(e=>ge(e[al]))[aZ](","),r=await J(game,cq)
if(r&&r.key===s)return r.lines||[]
const l=[]
for(const e of[aM,cI]){const t=i.map((t,n)=>t[aP][ag]===e?n:-1)[ad](e=>e>=0)
let n=[]
try{n=t[ab]?await game.files(cI===e?cR:br).getMany(t.map(e=>i[e][aP])):[]}catch(e){n=[]}t[bX]((e,t)=>{l[e]=n[t]})}const d=o(300,c(1500/i[ab])),h={place:M(e),day:u(/\bday\s+(\d+)/i[bP](e[ba])?.[1]||0)},p=i.map((e,n)=>{const a=l[n]
if(!a)return null
let i=Pe(a,t,d,h)
return l[bX]((e,t)=>{const s=e&&t!==n?(a[aH]||[])[a4](t=>Ce(t,e)):null,r=s&&(s[c1]||(s[bz]||[])[ab]||(s.has_seen||[])[ab]||(s.told||[])[ab])?Pe(a,e,d)[ah](a[ap]+bQ,"About "):""
r&&i[ab]+r[ab]+1<=d&&(i+=cv+r)}),i})[ad](f)
return await X(game,cq,{key:s,lines:p}),p}(game,V,tt.pc):[],It=vt?await async function(game,e){const t=await J(game,"Place remembers")
return t&&e[ai]&&t.key===d(e[ai][al])?(t.lines||[]).map(e=>j(e,120)):[]}(game,V):[],$t=!dt&&tt.cast?.[ab]&&p()-H<2e3?await async function(game,e,t,n){if(!n[ab])return[]
const a=async(e,t)=>{try{return await game.files(e).getMany(t)}catch(e){return[]}},i=[...await a(br,n)],s=n.map((e,t)=>t)[ad](e=>!i[e])
if(s[ab]){const e=await a(cR,s.map(e=>n[e]))
s[bX]((t,n)=>{i[t]=e[n]})}return i[aK]((a,i)=>!a||bu===a[aN]||N(a[ap])!==N(n[i])||g(a.hp)&&a.hp<=0||/^(dead|deceased)$/i[aE](a.vital_status||a[a6]||"")?[]:[{name:a[ap],id:oe(a),speech_manner:j(a.current_form?.speech_manner||a.speech_manner,200),motive:j(a.dream||a.personality,170),situation:j(a.situation,160),knows:Pe(a,t,160,{place:e[ai][al],day:ce(e)})}])}(game,V,tt.pc,tt.cast):[],Tt=tt[b$],Ct=tt.end&&(gt?nt[0]===tt.end.step:tt[b$]||wt<2)?tt.end:null,Mt=T(V,cV),Pt=[yt,kt,_t[0]||"",_t[1]||"",bt||"",St]
Mt&&!Pt[aw]((e,t)=>e!==D(Mt,G[t]))||await Y(...Pt)
const Nt=ye||dt?"meet":(tt[ba]||tt.sea||tt[am])&&!tt[bv]?"sea":p()-H>=2e3?ba:null
if(Nt)tt.pc&&m("linkSync skipped: "+Nt)
else try{await async function(game,e,t){if(!e)return!1
const n=e=>new Set(e),a=Array.isArray,i=Date.now,s=console.log,r=e=>{if(ao===e?.code)throw e},o=function(e){const t=[],n=e=>{for(const n of[][ax](e||[]))n&&t[aQ](bn==typeof n?n[aa]||n[cw]||"":String(n))}
n(e.race),n(e.subrace),n(e.sources),n((e.source_mastery||[]).map(e=>e?.source)),n(e.own_kit)
for(const[t,a]of[[b3,bb],["flaws","flaw"],[cA,a7]])n((e[t]||[]).map(e=>e?.[a]))
n(it(e))
let a=5381
const i=t.sort()[aZ](",")+(null!=e.profile?.birth_year?"|age":"")
for(let e=0;e<i[ab];e++)a=(33*a^i.charCodeAt(e))>>>0
return a.toString(36)+bA+t[ab]}(e),l=e.links||{},c=a(l.files)?l.files[ad](e=>e?.[aa]):[],d=n(c.map(e=>e[aa]))
if(l.key===o&&a(l.files)&&at(e,[],[]).every(e=>d.has(e[aa])))return!1
const f=a5==typeof l.key&&l.key[aj](o+"~")?/^(\d+)\.(\d+)(!?)(r?)$/[bP](l.key[aq](o[ab]+1)):null,u=[],h=n(),p=e=>String(e[aa]||e[cw]||e)
for(const t of it(e)){const e=p(t)
h.has(e)||(h.add(e),u[aQ](t))}u.sort((e,t)=>p(e)<p(t)?-1:p(e)>p(t)?1:0)
const m=f?Math.min(+f[1],u[ab]):0,g=f?c[aq](0,+f[2]):[],w=[],y=[],k=n(),b=t?t+250:0
let S=0,v=0,_=!1,x=m,I=0
const $=async(e,n,a)=>{if(a?b&&i()+I>b:S>=24||t&&i()+I>t)return _=!0,null
for(let t=0;t<2;t++){S++
const t=i()
try{return await game.files(e).get(n)||null}catch(e){r(e)}finally{I=Math.max(I,i()-t)}}return v++,null}
for(let e=m;e<u[ab];e++){const t=e===m,n=await $("ego"===u[e][ag]?"Ego":"Equipment",u[e],t)
if(_)break
const a=[]
for(const e of st(n?[n]:[])){if(k.has(e[aa]))continue
const n=await $("Technique",e,t)
if(_)break
k.add(e[aa]),n&&a[aQ](n)}if(_)break
n&&w[aQ](n),y[aQ](...a),x=e+1}const T=at(e,w,y),C=n(T.map(e=>e[aa])),M=T[ax](g[ad](e=>!C.has(e[aa])&&C.add(e[aa]))),P=c[ad](e=>!C.has(e[aa])),N=v>0||!!f?.[3],j=!!f?.[4],E=x>=u[ab],R=E&&!N?M:M[ax](P),D=E?N&&!j?o+"~0.0r":o:o+"~"+x+bA+M[ab]+(N?"!":"")+(j?"r":"")
if(!v&&E||s("linkSync: rows "+x+b9+u[ab]+", lookups "+S+", errors "+v+(E?N&&!j?", tried again next reply":"":", goes on next reply")),l.key===D&&rt(R)===rt(c))return!1
try{await e[bZ]({links:{files:R,key:D}})}catch(e){return r(e),s("linkSync: save failed: "+e?.[cp]),!1}return!0}(game,tt.pc,H+2300)}catch(e){w(e),m("linkSync failed: "+e?.[cp])}return{...tt.pc&&{player_voice:W(tt.pc)+"Write the NPC side; answer "+tt.pc[ap]+"'s question first."},...vt&&{story_voice:"Casual talk: max 2 NPCs speak (1 short line each, true to personality/speech_manner); others act in narration. End on narration."},tell_them:"Do first: "+nt[0][a1]+(nt[1]?" Then: "+nt[1][a1]:"")+(tt.back?cv+tt.back:"")+(tt.also?" Also: "+tt.also:"")+(lt?(tt[cP]?cv:tt[aW]?" Voyage ended: ":tt[am]?" Voyage open: ":" At sea (tell in story): ")+lt:"")+(se?" Given a home (done): "+se[aZ](b1)+bA:""),sea:lt,moon:bt,around:_t[ab]?_t[aZ](" | ")+" | They are here now: bring the story to them first, as they are.":null,...dt?.out&&{calendar:dt.out},...tt[c8]&&{recruitment:tt[c8]},...tt.mom&&{story_momentum:tt.mom},...tt[c2]&&{away_crew:tt[c2]},...tt[b8]&&{scene_recovery:tt[b8]},...St&&{side:St},...xt[ab]&&{knows:xt},...It[ab]&&{people_here_remember:It},...Ct&&{scene_call:Ct.how},...Tt&&{episode_check:{arc:Tt.arc,episode:Tt.episode,scene_turn:Tt[cK],scene:Tt.source+ca+(Tt[ai]||"sea"),...Tt.next_draft&&{next_draft:Tt.next_draft},guidance:Tt.guidance}},...$t[ab]&&{episode_cast:{guidance:"Private acting notes: bring one in only if the scene calls for it; use their voice and share only what they know.",people:$t}},next_call:nt[0][cY]?aS+nt[0][cY]+bA:null}}})

