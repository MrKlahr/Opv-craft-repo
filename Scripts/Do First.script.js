// $craft {"referenceId":"01a21717-ac61-7731-9e4d-6935406ba555","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="length",ac="includes",ad="filter",af="$referenceId",ag="fileTypeSlug",ah="replace",ai="place",aj="startsWith",ak="people",al="name",am="landing",an="advancement_history",ao="LIMIT_EXCEEDED",ap="$name",aq="slice",ar="split",au="Landing tried",av="isPlayer",aw="some",ax="concat",ay="Voyage underway",az="start",aA="unknown",aB="number",aC="Scene cast",aD="test",aE="Start a Fight",aF=". Run Do First for the exact update().",aG="relationships",aH="Valor combat",aI="Sail voyage",aJ="unshift",aK="character",aL="operationAvailability",aM="Known place",aN="file",aO="location",aP="Run ",aQ="push",aR="departure",aS="trails",aT="max_stamina",aU="settled",aV="Current season",aW="trackers",aX="join",aY="Where now",aZ="Scene end",a$="Quest log",a_="text",a0="Landing fails",a1="with ",a2="flatMap",a3="string",a4="status",a5="technique",a6="Episode pace",a7="find",a8="time",a9="skill",ba="toLowerCase",bb="region",bc="Play an open choice: ",bd="enemy",bf="the episode's choice",bg="fields",bh="entries",bi="departureVisit",bj="travel",bk="person",bl="object",bm="No season planned.",bn="Next beat",bo="Episode settlement",bp="Character",bq="label",br="dead",bs="fight",bu="xp_next_level",bv="ship-compartment",bw="learned",bx=".",bz="Next canon event",bA="waits",bB="stringify",bC="$slug",bD="places",bE="written",bF="Challenge Meter",bG="side",bH="Fight",bI="episodes",bJ="|",bK="Episode",bL="Corrida",bM="Episode review",bN="tell_them",bO="exec",bP=" knows about ",bQ="stamina",bR="Sail boarding",bS="Season finale",bT="own-kit-built",bU="destination",bV="Episode watch",bW="forEach",bX="SERVER_ERROR",bY="update",bZ="review",b$="gone",b_=", ",b0="; ",b1="max_hp",b2="skills",b3="fast-healing",b4="hidden",b5="unseen",b6="Fight return",b7="restored",b8=" of ",b9=" at ",ca=" with ",cb="World update",cc="played",cd="Landfall due",cf="This episode",cg="calendar",ch="crew",ci="medic",cj="started",ck="season true",cl=" Kit points",cm="Leaves port",cn="Split Party",co="message",cp="Scene knows",cq="marks",cr="Recovery",cs=" ",cu="slug",cv="effective_skills",cw="Fight spot",cx=". ",cy="techniques",cz="Main quest",cA="'s choice.",cB=" has ",cC="if_ignored",cD=" and ",cE="start-gear",cF="reverse",cG="npc",cH="Sail plan",cI="turn",cJ="creation_status",cK="Kit start",cL="|given-up",cM="Kit offer",cN="landThrew",cO="run_again",cP="NPC",cQ="CONFLICT",cR="heard of",cS="ally",cT="Do first",cU="Question",cV="Deckhand",cW="call",cX="null",cY="records",cZ="#",c$="-",c_="knows_as",c0="away",c1="rungs",c2="offered",c3="creation_mode",c4="landfall",c5="transaction_key",c6="joinHint",c7="serving",c8="starting_gear"
const e=Object.entries,t=Object.values,n=Object.keys,a=Array.isArray,i=JSON.stringify,s=JSON.parse,r=Number.isFinite,o=Math.max,l=Math.min,c=Math.floor,f=String,d=Boolean,u=Number,h=e=>new Set(e),p=Date.now,m=e=>console.log(e),g=e=>aB==typeof e,w=(e,t)=>{if((t?[ao,cQ,bX]:[ao])[ac](e?.code))throw e},y="Plan Season with no input",k="Plan Season with new_arc true",b="Next Canon Event with no input",S="Sail with progress true",v="World Update with ",_="The player's character ",x="Wait for the player",I="Run Fight.",$="Run Fight with no input to finish initiative.",T=(e,t)=>(e[aW]||[])[a7](e=>e[al]===t),C=e=>e[ak]||[],P=e=>e[ai]?.[al],M=e=>e.currentTurn,N=e=>f(e||"").trim()[ba](),j=(e,t)=>$e(e||"",t),E=(e,t)=>e?.[bg]?.[a7](e=>e[bq]===t),R=e=>h(e[ak].map(e=>ge(e[al]))),D=(e,t)=>f(E(e,t)?.[a_]||""),W=e=>e?.[ap]?e[ap]+" is the player. Omit every **"+e[ap]+"** line. Only NPCs may speak. ":"",F=[[0,"Full moon"],[1,"Waning gibbous"],[7,"Last quarter"],[9,"Waning crescent"],[15,"New moon"],[16,"Waxing crescent"],[22,"First quarter"],[24,"Waxing gibbous"]]
function A(e){const t=String(e||""),n=/\bday\s+(\d+)/i[bO](t),a=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[bO](t)
let i=a?Number(a[1])%12+(/pm/i[aD](a[3]||"")?12:0):12
a&&!a[3]&&(i=Number(a[1]))
const s=n?Number(n[1]):1,r=i<6?Math.max(1,s-1):s,o=r%30,l=F[ad](e=>e[0]<=o).pop()[1],c=0===o,f=(30-o)%30
return{day:s,phase:l,full:c,night:i>=18||i<6,days_to_full:f,next_full_day:r+f,next:c?"tonight":1===f?"tomorrow night":"in "+f+" days"}}const L=(e,t)=>({text:e,call:t||null}),O=(e,t)=>({text:e,call:t||null,waits:1}),q=": say so in one line of table talk. Upgrade Kit opens their Kit card when they ask.",H=" help one of their own. Pirates and criminals treat them as the enemy.",B=["Decide what to do about the trouble in front of you.","Choose a first lead at your starting place."],K=e=>'Meet with place "'+f(e)[ah](/"/g,"'")+'"',V="Script Memory",Q=async(game,e)=>await game.files(V).get(V)||(e?await game.files(V).create({name:V,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),U=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[bB](a))}
async function J(game,e,t,n){const a=await Q(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[bY]({[e]:i})}const G=(game,e)=>U(game,cq,e),X=(game,e,t)=>J(game,cq,e,t),z=(game,e,t)=>J(game,"jobs",e,t),Y=e=>cY===e.kind&&"Vessel"===e[bq],Z=e=>e[aW][a7](e=>"On Ship"===e[al]),ee=e=>e?.[bg]?.[a7](Y)?.[bh]||[],te=e=>["ship",bv][ac](e[ai]?.[aN]?.[ag])
function ne([e,t]){return!(!t||"Battleground left"===e)&&(aI===e?t.manual:cr===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}const ae=e=>{const t=e&&e.details||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bO](n??"")
return aB==typeof n?n:a?+a[1]:null},ie=e=>e[ai]?.[aN]?.[aa]||e[ai]?.[al]||JSON[bB](e[bj]||null),se=e=>N(e[al])[ah](/ \d+$/,""),re=(e,t)=>N(e[al])===N(t[al])||e.count>1&&se(e)===se(t),oe=e=>e&&e[bC]&&e[af]?e[bC]+cZ+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const i=[],s=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)i[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,f=l,d=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=d,u=s[4*o+r%4],h=t+(0===o?n&f|~n&d:1===o?n&d|f&~d:2===o?n^f^d:f^(n|~d))+i[r]+a[e+l]|0
d=f,f=n,n=n+(h<<u|h>>>32-u)|0,t=c}r=r+t|0,o=o+n|0,l=l+f|0,c=c+d|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aX](""))[aX]("")}(e[af])[aq](0,8):null
async function le(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bO](String(n.content||"")),i=a&&JSON.parse(a[1])
if(!i?.[aS]||!i[ak])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const s=await G(game,aY)||{},r=e(s.wait||[])
for(const e of r)for(const t of i.needed_by?.[e]||[])r.add(t)
const o=e(),l=e()
for(const e of Object.values(s.conflicts||{})){for(const n of e[ak]||[]){const a=e.names?.[n]||t(i[ak])[a7](e=>i[ak][e][7]===n)
a&&(o.add(a),i[aS][a]||=[])}for(const t of e[bD]||[])l.add(t)}return{unplaced:o,places:l,wait:r,review:t(s[bZ]||{}),local:s.local||[],uncertain:s.uncertain||[],passengers:s.passengers||{},instead:e(t(s.instead||{})),trails:i[aS],people:i[ak],at:s.at||{},off:e(s.off||[]),dead:s[br]||{}}}const ce=e=>{const t=e&&e[a8]
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[bO](String(t&&(t[bq]||t)||""))||[0,1])[1])}
function fe(e,t,n){if(e.unplaced?.has(t))return aA
const a=e[ak][t]?.[7],i=e[aS][t]||[],s=e.at[a]
if(e.passengers?.[a]?.[1]>(s?.[1]??-1))return aA
let r=s?.[0]||null
if(r?.[aj](a1)){const t=i[a7](e=>e[0]===s[1]&&e[2]===r);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(r=null)}for(const[t,a,o,l]of i)t>(s?.[1]??-1)&&a<=n&&(e.instead?.has(l)?r=aA:e.off.has(l)||e.wait?.has(l)?r?.[aj](a1)&&(r=aA):o[aj](a1)||(r=o))
return r}function de(e,t,n,a){if(!a&&e[br]?.[t])return b$
const i=fe(e,t,n)
if(i?.[aj](a1)){const t=i[aq](5)
return!a&&!e[br]?.[t]&&de(e,t,n,1)||aA}return ch===i?(a||0)<2&&de(e,"Luffy",n,(a||0)+1)||null:i}function ue(e,t,n,a){const i=[de(e,t,n)]
if(a<=n)return i
const s=e[aS][t]||[],r=ch===e.at[e[ak][t]?.[7]]?.[0]||s[aw](e=>ch===e[2]),o=fe(e,t,n),l=o?.[aj](a1)?o[aq](5):null,c=r||l?s[ax](r&&e[aS].Luffy||[],e[aS][l]||[]).sort((e,t)=>e[1]-t[1]):s
for(const[,s]of c)if(s>n&&s<=a){const n=de(e,t,s)
i[ac](n)||i[aQ](n)}return i}function he(e,t,n){if(e[bD]?.size)for(const[a,i]of Object[bh](t))if(e[bD].has(ge(a)))for(const[t]of i)de(e,t,n)||(e.unplaced.add(t),e[aS][t]||=[])}const pe=e=>(T(e,"Party")?.[bg]||[])[a2](e=>e[bh]||[]).map(e=>N(e.ref?.[al]))
function me(e,t,n){const a=e[bI][a7](e=>e[aB]>t&&e[bE])
return{...a&&{next_draft:[a[ai],a.what_happens,a.choice,a.cliffhanger][ad](Boolean)[aX](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(bs===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.outcome?" Keep this witnessed outcome: "+n.outcome:"")+" Follow next_call."}}const ge=e=>N(e).normalize("NFD")[ah](/[̀-ͯ]/g,"")[ah](/['’"]/g,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c$)[ah](/^-+|-+$/g,""),we=e=>ge(e)[ar](c$)[ad](e=>e[ab]>3).map(e=>e[ab]>4&&e.endsWith("s")?e[aq](0,-1):e),ye={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},ke=h(["legend","saga-boss","boss","crew"]),be=/\b(infants?|baby|toddler|pets?|dogs?|puppy|cats?|parrots?|animals?|wolf|beasts?|bird|deceased|dead|corpse|ghost)\b/i,Se=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face|nose)\b/i,ve=h("that this with from they them their what have will been into when where which there would about other".split(" "))
async function _e(game,e){const t=/```json\s*([\s\S]*?)```/[bO](await xe(game,"Script Data - People of "+e))
return t&&(s(t[1]).regions||{})}async function xe(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return f(t&&t.content||"")}async function Ie(game){const e={},n={}
for(const t of["Index - Places 1","Index - Places 2"])for(const a of(await xe(game,t))[ar]("\n")){if(!a[aj]("- place | "))continue
const t=a[aq](2)[ar](" | "),i=/^(.*) \[([^\]]*)\]$/[bO](t[1]||"")
if(!i)continue
const s=(t[6]||"")[ar](";"),r=(t[3]||"")[ar](cs),[o,l]=(t[2]||"")[ar](";"),c={name:i[1],file:i[2],island:o||i[2],parent:l||null,region:s[0]||i[1],sea:ye[r[0]]||null}
n[c[aN]]=c
for(const t of[c[aN],ge(c[al]),...s[aq](1).map(ge)])t&&!e[t]&&(e[t]=c)}return{file:n,find:t=>{const n=f(t||"")[ar](cZ)[0],a=ge(n[ah](/^the\s+/i,""))
return a&&(e[a]||e[ge(n)])||null},all:t(n)}}const $e=(e,t)=>{const n=String(e??"")[ah](/\s+/g,cs).trim()
return n[ab]>t?n[aq](0,t-1).trimEnd()+"…":n},Te=e=>String(e??"")[ba]()[ah](/ \(heard of\)$/,"")[ah](/[^\p{L}\p{M}\p{N}]+/gu,c$)[ah](/^-|-$/g,"")
function Ce(e,t){return!(!e||!t)&&(e[bk]?function(e,t){if(!e||!t)return!1
const n=t[af]||t[aa],a=t[bC]||t[cu],i=t.$fileTypeSlug||t[ag]
if(a3==typeof e){const i=e[ar](cZ)[0]
return i===a||i===n||i===t.$id}const s=e[aa]||e[af]
return n&&s?n===s:e===t||!!a&&(e[cu]||e[bC])===a&&(!e[ag]||!i||e[ag]===i)}(e[bk],t):!!e[al]&&Te(e[al])===Te(a3==typeof t?t:t[ap]||t[al]))}const Pe=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i
function Me(e,t,n,a={}){const{none:i,head:s,past:r,recent:o,old:l,fixed:c,moments:f}=function(e,t){const n=(e[aG]||[])[a7](e=>Ce(e,t)),a=e[ap]+bP+t[ap]+": "
if(!n)return{none:a+"nothing: they have not met."}
if(cR===n[a4]&&!(n.told||[])[ab]&&!(n[bw]||[])[ab]&&!(n.older||[])[ab])return{none:a+"the name, from hearsay only."}
const i=n.history||[],s=!(!n.bond&&!n.current)&&(!i[ab]||i[aw](e=>!/^\s*day\s*\d/i[aD](String(e)))),r=n.bond&&"New acquaintance"!==n.bond?n.bond:"",o=n.has_seen||[],l=n[bw]||[],c=n.older||[],f=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),d=(u=i,(u||[])[a2](e=>String(e)[ar](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aD](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),Pe[aD](e)&&!/^Day \d+: fought /[aD](e)?3:0)}}))[ad](e=>e.dated&&!/^Day \d+: met\b/i[aD](e[a_]))
var u
return{head:a,past:s,recent:l,old:c,fixed:e=>(r||s?[(r||"a bond")+(s?", from before the story: knows them well":"")]:[])[ax](n[c_]?["knows them as "+String(n[c_])[ah]("; real name: ",", real name ")]:[])[ax](o[ab]?["has seen: "+o[ad](t=>e||!/^move: /[aD](t)).map(f)[ax](e?[]:o[ad](e=>/^move: /[aD](e))[ab]?[o[ad](e=>/^move: /[aD](e))[ab]+" moves"]:[])[aX](b_)]:[])[ax]((n.told||[]).map(e=>"told "+e)),moments:d}}(e,t)
if(i)return i
const d=e=>Te((/^Day \d+, ([^:]*): /[bO](e)||[0,""])[1]),u=n||300,h=Te($e(String(a[ai]||"")[ar](cZ)[0][ah](/:/g,""),30))
let p=c(!0);(s+p[aX](b0))[ab]>u&&(p=c(!1))
const m=Math.max(0,...o[ax](l).map(e=>Number((/^Day (\d+)/[bO](e)||[0,0])[1]))),g=[]
for(const e of l[aq]()[cF]())g[ab]<2&&h&&d(e)===h&&g[aQ](["Here before: ",e])
if(a.day&&m&&a.day-m>=5)for(const e of l[aq]()[cF]())g[ab]<2&&!g[aw](t=>t[1]===e)&&g[aQ](["Last time: ",e])
const w=e=>e.moved.reduce((e,[,t,n])=>e+("fear"===t?-n:+n),0),y=f[ad](e=>e.weight)[cF]().sort((e,t)=>t.weight-e.weight),k=y.shift(),b=k&&(y[a7](e=>w(e)*w(k)<0)||y[0]),S=f[ad](e=>e===k||e===b),v=()=>o[ad](e=>!_()[ac](e[ah](/^(Day \d+), ([^:]+): (.*?)\.?$/,"$1: $3 ($2)."))),_=()=>"mattered most: "+S.map(e=>e[a_])[aX](b0)
b&&(s+p[aX](b0)+_()+(v().at(-1)||""))[ab]+4>u&&S.splice(S.indexOf(b),1),k&&p[aQ](_())
let x=(s+p[aX](b0))[ab],I=[],$=[]
const T=e=>x+e[ab]+2<=u,C=v()[cF]()
C[ab]&&(I[aQ](C[0]),x+=C[0][ab]+2)
for(const[e,t]of g){const n=e+t
T(n)&&($[aQ](n),x+=n[ab]+2)}for(const e of C[aq](1)){if(!T(e))break
I[aJ](e),x+=e[ab]+2}const P=!(I[ab]!==C[ab]||l[ab]||k&&S[ab]!==f[ab])
return s+(p[ax](I,$)[aX](b0)||"the name and face only")+bx+(r?"":P?" Nothing else.":" Older memories exist.")}const Ne=e=>C(e)[ad](e=>e&&!e[av]&&!e.of&&e[aN]&&[aK,cG][ac](e[aN][ag]))
function je(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function Ee(e,t){return e?e.next?{...e,next:Ee(e.next,t)}:e[ai]&&t[ai]&&e[ai][al]!==t[ai][al]?{...e,next:t}:{...je(e,t),t:e.t,ok:e.ok||t.ok}:t}const Re=/parched|thirst|dehydrated|no water/i,De=e=>{const t=Number(String(e??"")[ar]("/")[0].trim())
return Number.isFinite(t)?t:0}
function We(e,t,n,a,i,s){const{min:r,max:o,ceil:l,floor:c}=Math,f=3===t&&s.cook&&!i&&!a,d=De(e.hp),u=De(e[b1]),h=De(e[bQ]),p=De(e[aT]),m=De(e.health_increment),g=De(e.stamina_increment)
let w=d,y=h,k=""
const b=e=>{k=k?k+b0+e:e}
if(i)k="thirst: rest restores nothing"
else if(4===t)w=a?d:u,y=a?r(p,h+l((p-h)/2)):p,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*m,c=a?l(e*g/2):e*g
w=r(u,d+i+(s[ci]&&!a&&e?m:0)),s[ci]&&!a&&e&&(k="treated by "+s[ci]+" (Field Medic): +1 Health Increment"),y=r(p,h+c),a&&(k="hungry: no Health, half Stamina"),n>0&&b("already recovered this scene")}if(f&&(y=p,b("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cv]||e[b2]||[])[aw](e=>e&&e[a9]&&(b3===e[a9][cu]||b3===e[a9][bC]||/^fast healing$/i[aD](String(e[a9][al]||e[a9][ap]||""))))&&w<u){const e=l(1.5*m)
w=r(u,w+e),b("Fast Healing +"+e+" Health")}if(w>d&&(e.flaw_files||[])[aw](e=>e&&"slow-healing"===e.key)){const e=c((w-d)/2)
b("Slow Healing: half the Health back (+"+e+", not +"+(w-d)+")"),w=d+e}return{hp0:d,st0:h,maxSt:p,newHp:w,newSt:y,note:k,fed:f}}const Fe=e=>ge(f(e||"")[ar](cZ)[0])[ah](/-battle-map$/,""),Ae=e=>e&&br!==e.vital_status&&br!==e[aL]
async function Le(game,e,t,a,s,r){const c=u(M(game)||0),d=Ne(e).map(e=>e[al]),h=Fe(a),p=await G(game,aC)||{},m=await Q(game,!0),g={...m[cq]}
let w=g[aZ]
const y=(p.all||p.who||[])[ad]((e,t,n)=>e&&n.indexOf(e)===t),k=null!=p[ai]&&p[ai]!==h,b=y[ab]&&(k||!d[ab])&&c-(p.since||0)>=4,S=w
for(;w&&(!w.who?.[ab]&&!w.facts?.[ab]||!w.ok&&(w.t||0)-(p.since||0)<4);)w=w.next||null
w&&!w.ok&&(w={...w,ok:!0}),b&&(w=Ee(w,{...p.record,who:y,t:c,ok:!0})),w?g[aZ]=w:delete g[aZ]
const v=null==p[ai]||k||!y[ab]&&d[ab]>0||b,_=v?{...p,place:h,who:d,all:d,since:c}:{...p,who:d,all:y[ax](d[ad](e=>!y[ac](e)))},x=p[bi],I=e[bj]||s?.jobs?.[aI]?.[cj]
I&&x&&!x[c0]&&(_[bi]={...x,away:!0}),I||!e[ai]||aO!==e[ai][aN]?.[ag]||x&&!x[c0]&&x[ai]===a||(_[bi]={place:a,turn:c})
const $=function(e){const t=(e[ak]||[])[ad](e=>!e[b4]||b5!==e[b4].how)
return{place:e[ai]&&{name:e[ai][al],file:e[ai][aN]||null},time:e[a8],present:t.map(e=>e[al]),who:t[ad](e=>!e[av]&&e[aN]&&[aK,cG][ac](e[aN][ag])).map(e=>e[al]),facts:[]}}(e),C=p.record,P=C?.[ai],E=$[ai]?.[aN],R=Fe(P?.[al])===h,D=P?.[aN]
if(E?.[aa]&&E[aa]===D?.[aa]?$[ai][aN]=D:R&&D&&!E&&($[ai]=P),_.record=(!v||null==p[ai]&&R)&&C?je(C,$):$,_.recovery=await async function(game,e,t,a,i,s,r,c,d,u,h){const p=a.recovery,m=c?.jobs||{},g=c?.[bs]?.now||{}
if(p?.hold||m[cr]?.pending)return p||null
const w=e[ai]
if(!w?.[al]||ee(Z(e))[aw](e=>N(e.ref?.[al])===N(w[al]))||e[bj]||te(e)||He[aD](w[al])||/(^Battleground$| Battle Map$)/i[aD](w[al])||d.sea||d[am]||c?.[cq]?.[ay]||e[aW][aw](e=>[aH,bF][ac](e[al]))||m[aE]||[cw,b6][aw](e=>m[e]&&h-(m[e].n||0)<=2)||g[az]||g.on||g.close||g.next)return null
const y=t[af],k=function(e,t){const n=(a=T(e,"Party"),(a?.[bg]||[])[ad](e=>cY===e.kind&&"Player faction"!==e[bq])[a2](e=>e[bh]||[])).map(e=>e.ref)
var a
const i=new Map
for(const a of e[ak])a.of||a.out||bd===a[bG]||b5===a[b4]?.how||(a[av]?i.set(t[af],a[aN]):aK===a[aN]?.[ag]&&a[aN][aa]&&(cS===a[bG]||n[aw](e=>e?.[aa]?e[aa]===a[aN][aa]:N(e?.[al])===N(a[al])))&&i.set(a[aN][aa],a[aN]))
return i}(e,t),b=[...k.keys()]
if(!k.has(y))return null
const S={since:!r&&p?p.since:h,crew:b},v=p&&h-o(a.since,p.since)>=4,_=!a.who?.[ab]&&c?.[cq]?.[aZ]?.[ai]?.[al]===a.record?.[ai]?.[al]
if(v&&!_&&(i||s&&a.who?.[ab])&&p[ch][ac](y)){const t=[y,...p[ch][ad](e=>e!==y&&k.has(e))]
S.paid={t:h,time:e[a8],ids:[],due:t}}else p?.paid&&(p.paid.t===h||p.paid.due[ab]||!r&&p.paid[a8]===e[a8])&&(S.paid=p.paid)
return S.paid?.due[ab]&&!d.met&&await async function(game,e,t,a,i,s){const r=e[af],c=a.due[ad](e=>t.has(e)),d=c[aq](0,6)
a.due=c[aq](d[ab])
const u=d[ad](e=>e!==r).map(e=>t.get(e)),h=(d[ac](r)?[e]:[])[ax](u[ab]?await game.files("Character").getMany(u):[])[ad](Ae)
a[ci]||(a[ci]=h[a7](e=>((e,t)=>(e.skill_files||[])[aw](e=>e&&e.key===t)||(e[cv]||e[b2]||[])[aw](e=>e&&e[a9]&&(e[a9][cu]===t||e[a9][bC]===t)))(e,"field-medic"))?.[ap]||null,a[ci]&&a.due[aQ](...n(a.extra||{})))
const p=[],m=s.Wounded&&(s.Wounded={...s.Wounded})
for(const e of h){const t=e[af],n=(e.conditions||[]).map(f),i=t=>We(e,1,0,n[aw](e=>/hungry|no food|^starving$/i[aD](e)),n[aw](e=>Re[aD](e)),{medic:t})
let{hp0:s,st0:r,newHp:c,newSt:d}=i(a[ci])
if(a.extra?.[t])c=l(De(e[b1]),s+a.extra[t]),d=r
else if(a.ids[aQ](t),!a[ci]&&a.due[ab]){const e=i(!0).newHp-c
e>0&&((a.extra||={})[t]=e)}const u={}
c>s&&(u.hp=c),d>r&&(u[bQ]=d),null==u.hp&&null==u[bQ]||(await e[bY](u),p[aQ](e[ap]+" +"+o(0,c-s)+" Health, +"+o(0,d-r)+" Stamina")),m&&t in m&&(c>=e[b1]&&d>=e[aT]?delete m[t]:m[t]=a[a8]||null)}a.due[ab]||delete a.extra,p[ab]&&(i[b7]=p)}(game,t,k,S.paid,d,u),S}(game,e,t,p,k,b,v,s,r,g,c),w===S&&i(_)===i(g[aC])||await m[bY]({marks:{...g,"Scene cast":_}}),!w)return null
const W=w.who[aX](b_)||t[ap],F=["Place: "+(w[ai]&&w[ai][al]||a||aA),"Present: "+(w.present||[t[ap],...w.who])[aX](b_),...w.facts||[]],A="The scene with "+j(W,46)+" is over: run Meet with scene as scene_call shows."
return{end:w,step:L(A,"Meet with scene for the finished scene in scene_call"),how:"Finished scene. "+F[aX](cx)+". If a bond changed (incl. companion-to-companion), send a, b, change, why, current to Meet (b_change: none if only a changed). Use place_saw for public events. Else use scene {nothing: true}."}}const Oe=e=>Number.isSafeInteger(e)&&e>=0
function qe(e){const t=e?.[bq]??e,n=a3==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bO](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ba]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return Oe(i)?i:null}const He=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,Be=["Sea","Battle Map","Ship"]
async function Ke(game,e,t,n){if(!e||aO!==e[ag])return!1
if(n[aw](e=>e&&ge(e)===ge(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!Be[ac](t.type)}catch(e){if(e&&ao===e.code)throw e
return!1}}const Ve=(e,t)=>{const[n,a]=f(e||"")[ar](bJ)
return n===f(t)&&u(a)||0},Qe=(e=" to bring the voyage up to date.")=>L(aP+S+e,S)
async function Ue(game,e,t){if(!e?.[aa]||!t)return!1
try{const n=bv===e[ag]?(await game.files("Ship Compartment").get(e))?.ship?.referenceId:e[aa]
return!!n&&n===(await game.files("Ship").get(t))?.$referenceId}catch(e){return w(e,1),!1}}function Je(e,t){const n=e?.chart,a=t[ai]?.[aN]
return!(t[bj]||aO!==a?.[ag]||!a[aa])&&(n?!n.deck&&t[ai][al]===n[al]&&(n.ref?n.ref===a[aa]:n.id===oe({$slug:ge(n[al]),$referenceId:a[aa]})):He[aD](t[ai][al]))}const Ge={marine:["marines","a Marine","Marines and Government officials salute and"+H,"Marines and officials"+H],revolutionary:["revolutionary-army","a Revolutionary, in secret","Revolutionaries are comrades; Marines, officials and Cipher Pol arrest or attack them if known."],"cipher-pol":["cipher-pol","a Cipher Pol agent, in secret","Officials obey the badge; pirates, criminals and Revolutionaries are targets."],civilian:["","a civilian","Marines and townsfolk treat them as a citizen until they break the law."],pirate:["","","","Its crew are crewmates; Marines hunt them with that crew; rival crews are foes."]},Xe=(e,t,n)=>e[c1][t+1]?"Merit "+(n||0)+b8+(e[c1][t+1][5]||0)+" for "+e[c1][t+1][0]:"The top of the ladder",ze={marine:["the Marines",_+"deserted the Marines: no rank. Marines arrest them on sight and a bounty can follow."],"cipher-pol":["Cipher Pol",_+"is rogue Cipher Pol: no rank. Cipher Pol and Marines hunt them; a bounty can follow."],revolutionary:["the Revolutionary Army",_+"was cast out of the Revolutionary Army: no rank. Its cells are closed to them; the Government still hunts them."]}
const Ye=["valor-skill","valor-flaw","technique"],Ze=["effective_skills","effective_flaws","technique_entries","technique_files","kit_files","innate","race_mods"],et=["skill_grants","ego_major_grants","technique_grants","wielder_techniques","ego_techniques"],tt={slug:"world-clock",referenceId:"01a20862-791c-759e-bdbf-fef7646a4462",fileTypeSlug:"world-clock"}
function nt(e,t,n){if(e&&bl==typeof e&&!(n>6))if(Array.isArray(e))for(const a of e)nt(a,t,n+1)
else if(!t(e))for(const a in e)nt(e[a],t,n+1)}function at(e,t,n){const a=new Set,i=new Map,s=e=>{for(const t of[][ax](e||[]))t&&bl==typeof t&&t[aa]&&a.add(t[aa])}
for(const[t,n]of[[b2,a9],["flaws","flaw"],[cy,a5]])for(const a of e[t]||[])s(a?.[n])
const r=e=>!(!e[aa]||!Ye[ac](e[ag])||(a.has(e[aa])||i.has(e[aa])||i.set(e[aa],{slug:e[cu],referenceId:e[aa],fileTypeSlug:e[ag]}),0))
for(const t of Ze)nt(e[t],r,0)
for(const e of t||[])if(e)for(const t of et)nt(e[t],r,0)
for(const e of n||[])e&&nt(e.skill_grants,r,0)
const o=[...i.values()].sort((e,t)=>e[ag]+e[cu]<t[ag]+t[cu]?-1:1)
return null!=e.profile?.birth_year&&o[aQ]({...tt}),o}const it=e=>(e.inventory||[]).map(e=>e?.item)[ad](Boolean),st=e=>{const t=[]
for(const n of e||[])if(n)for(const e of et[aq](2))nt(n[e],e=>e[aa]&&a5===e[ag]&&(t[aQ](e),!0),0)
return t},rt=e=>(e||[]).map(e=>e?.[aa]||e?.[cu]||e||"").sort()[aX](","),ot={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:'Run first every reply, with input {reply: "now"}. Follow its first step.',beforeNarrationTrigger:'Every reply: run it first with input {reply: "now"}, before you write.',afterNarrationTrigger:"A reply was just told.",visibility:"gm",input:{reply:{type:"string",optional:true,description:'Always "now".'}},async run(F,{game}){const H=p()
let V=await game.currentState.get()
const J=["Now","Then","Around","Also around","Moon","Side"],Y=(...e)=>game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:e[a2]((e,t)=>e||t<2?[{kind:a_,label:J[t],text:e}]:[])}}})
let se=null,ye=!1
const $e=!!T(V,aH),Te=e=>G(game,e),Pe=(e,t)=>X(game,e,t),je=await Q(game,!1),Ee=je?.[bs]?.now||{},Re=async(e,t=I)=>(await Y(t),{tell_them:e,next_call:t})
if(Ee.close)return Re("The last fight's wrap-up is waiting (XP, loot, what people saw). Run Fight: it finishes that and starts no new fight.")
if(Ee.on&&!$e){const e="Run Fight with break_off set to why the fight stopped, in one line."
return Re("The fight was never closed. "+e,e)}if($e&&null!=Ee.wait)return Re(I)
const De=$e?{}:je?.jobs||{},We=De[cw],Ae=V[ai]?.[aN]?.[aa],Be=M(game)||0
if(We&&Be-(We.n||0)<=2&&Ae&&Ae===We.to)return Re("The fight at "+We[al]+" has not started. "+I+" It brings the fighters along and starts the fight.")
const Ye=De[b6]
if(Ye?.c&&Be-(Ye.n||0)<=2&&(Ae===Ye.at||Ae===Ye.back))return Re("The fight is over but nobody is back in "+Ye[al]+" yet. "+I+" It "+(Ae===Ye.at?"gives the update() that goes back.":"brings everyone back onto their squares."))
const Ze=De[aE]
if(Ze?.f?.[ab]&&Ze.r?.[ab]){if(function(e,t,n){if(!(n>=t.n&&n-t.n<=2))return!1
const a=t.f.map(t=>e[ak][a7](e=>re(t,e))),i=function(e,t){return t.map(t=>JSON[bB]([ie(e),e[a8],e.purpose,e[ak][ad](e=>re(t,e)).map(e=>[e[al],(e[aN]||e.of)?.[aa],e[bG],!!e[av],b5===e[b4]?.how]).sort()]))}(e,t.f)
return a.every((e,n)=>e?!(e.out||!((ae(e)??1)>0)||e[b4]&&"sensed"!==e[b4].how||t.stamp&&t.stamp[n]!==i[n]):void 0)&&a[aw](e=>e[av])&&a[aw](e=>!e[av]&&bd===e[bG])&&(t.stamp||t.r.every(e=>a[aw](t=>t[al]===e[al]&&(t[av]?cS:t[bG])===e[bG])))}(V,Ze,Be))return Re($)
await z(game,aE,null)}const et=await async function(game,e){const t=e[ak][a7](e=>e[av]),n=ot[t?.[aN]?.[aa]]
if(!n||e[bj]||e[aW][aw](e=>aH===e[al]))return null
const[a,i,s,r="Location"]=n,o=(t,n)=>e[aW][a7](e=>e[al]===t)?.[bg][a7](e=>e[bq]===n),l="Set the opening in "+a+b9+i+ca+s+aF,c=o(cT,"Now")?.[a_],f="Place "+t[al]+b9+i+" in "+a+aF,d=c===l||c===f,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[ai]?.[aN]?.[aa]
if(!d&&(game.currentTurn>1||!o(a$,cz)?.items?.[aw](e=>"Decide what to do about the trouble in front of you."===e[a_]&&(!e.state||"open"===e.state))))return null
if("Not set"!==o(a$,aV)?.[a_]||bm!==o(bK,cU)?.[a_]||"Not established"!==o(bz,"Event")?.[a_])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[ai]?.[aN]?.[aa]!==h[af]
if(p&&!u)return null
const m=e[ak][a7](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[aN]?.[aa]),g=cV===s?null:await game.files("Character").get(s)
if(!g&&cV!==s)return{tell_them:"Find the original Character file for "+s+" before opening at "+a+bx}
const w=e[ak][aw](e=>g?e[aN]?.[aa]===g[af]:e[al]===s),y=!p&&!m&&w
if(y&&(t.area===i||c===f||!t.area&&!e.map&&d))return null
const k=[],b=(e,t,n)=>k[aQ]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",ak,m[al]),p&&b("set",ai,oe(h)),!p&&w||b("add",ak,{...g?{id:oe(g)}:{name:s,what:"A deckhand on a moored pirate launch"},position:i,how:"here",side:"Rika"===s?cS:"neutral"}),(p||t.area!==i)&&b("set","people["+t[al]+"].position",i)
const S=y?f:l
return c!==S&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:[{kind:a_,label:"Now",text:S}]}}}),{tell_them:"Open in "+a+b9+i+ca+s+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[bB]({edits:k})+")"}}(game,V)
if(et)return et
if(!$e&&await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ai]?.[aN]?.[aa]&&(await G(game,bL)||"High Noon — Corrida Colosseum Combat Crucible"===e[a8])}(game,V)){const e=V[ak][a7](e=>e[av])
if(!e)return{tell_them:"No player character has joined yet. "+x+bx,next_call:null}
await Te(bL)||await Pe(bL,!0)
const t=Ee[az],n=t?$:'For a duel, run Fight with fighters: [{"name":"<exact scene name>"}]. Fight sets sides. Ask who to face if unset.'
await Y(n)
const a=t?"":" If absent, add them to Arena Floor with update() first."
return{player_voice:W({$name:e[al]}),tell_them:"Corrida Combat Trials. Skip the calendar and season. "+n+a,next_call:t?I:null}}if(!$e&&(V[ak][aw](e=>!(e[av]||e[aN]||e.of||e.out))||await Te("Promoted"))){ye=!0
try{const e=await scripts.meet({extras:!0})
se=e[aU]?e[aU]:null,V=await game.currentState.get()}catch(e){if(e?.code)throw e}}const tt={met:ye,start:H},nt=await async function(game,a,s={}){const r=[],o=(e,t)=>r[aQ](L(e,t)),l=(e,t)=>X(game,e,t),c=M(game),m=a[aW]||[],w=e=>T(a,e),_=a[bj],$=a[a8],R=await game.playerCharacter()
if(s.pc=R,!R)return[L("No player character has joined yet: greet the player and wait.")]
const W=R[ap],F=w(aH)
s[bs]=!!F
const H=F?.[bg]?.[a7](e=>"order"===e.kind),V=F?null:await Q(game,!1),U=V?.[cq]||{}
let J=V?.jobs||{}
const Y=J[aI],se=U[ay]&&Y,re=!se&&w(bK),oe=D(re,cU),fe=D(re,bn),ue=n(U[aY]?.[br]||{})
s[br]=h(ue.map(ge))
const we=/^No season planned/i[aD](oe),ye=se||F||we?null:await async function(game,e,t){const n=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a7](e=>a$===e[al])||{})[bg]||[],i=n&&n[al]?n[al]:String((a[a7](e=>aV===e[bq])||{})[a_]||"").trim()
return!i||/^not set$/i[aD](i)?null:game.files("Arc").get(i)}(game,t,e)
return n&&"active"===n[a4]?n:null}(game,m,U),ke=w(a$),be=E(ke,"Current Arc & Adventure")
if(ye&&a_===be?.kind){const{name:e,...t}=ke,n=t[bg][ad](e=>e!==be)
await game.currentState.update({trackers:{"Quest log":{...t,fields:n}}})}const Se=J[cH],ve=E(w("Sail confirmation"),"Plan")?.[a_],xe=R.scene_state?.card_marks||[],$e=!_&&ve&&xe[a7](e=>e[aj]("sail:"+ve+bJ))
!Se||Se.accepted||$e||_||Y?.[aR]||Se[a8]===$||ve&&ve!==Se.id||(J={...J,"Sail plan":null},await z(game,cH,null),ve&&await game.currentState.update({trackers:{"Sail confirmation":null}}))
const Te=a[ai]?.[aN],Ce=te(a),Pe=se&&Ce&&await Ue(game,Te,Y.ship),Me=V?.[bs]?.now,Ne=w(bF),je=Me?.[az]||Me?.next,Ee=!U.Defeat?.[b$]&&U.Defeat,Re=function(game,e,n,a,i){const s=n[cb]
if(a||=n["Sea offer"],a?.key&&a.key!==s?.key&&!(s?.[cI]>a[cI])&&e[ac]("wu:"+a.key+":yes"))return a
const[r,o]=f(n["World offer"]||"")[ar](bJ),l=[{turn:i?.[c2]||0,key:i?.key},...t(n["World departures"]||{}),{turn:u(r),key:"after "+o+" at turn "+r}].sort((e,t)=>t[cI]-e[cI])[0]
if(!l[cI]||s?.key===l.key||s?.[cI]>l[cI]||l.key?.[aj]("season:"))return!1
const c="wu:"+l.key+":"
return e[ac](c+"yes")?l:M(game)<=l[cI]+2&&!e[ac](c+"no")}(game,xe,U,J[cb]||U["Defeat update"],Ee)
if(Ee&&(!Ee.key||Re?.key===Ee.key))return[Ae(Ee.ready&&Re?.key)]
if(Ee?.[c2]===c&&!0===Re)return[O("Wait for the World Update choice.")]
const De=F||(se||$e)&&(je||Ne||C(a)[aw](e=>bd===e[bG]&&!e.out))||se&&(Ce&&!Pe||null!=Y.stopped||Y.manual?.stop),We=se&&!De&&Je(Y,a)
if((se||$e)&&!De){const e=qe($)
if(null==e&&We&&U[bR]!==c)return await l(bR,c),[Qe(" to board. Ask for Day N, HH:MM if unknown.")]
if(se&&null!=e&&!Oe(Y[az]))return[O("Ask when this leg began. Wait for the answer. Run "+S+" and departed Day N, HH:MM.")]
if(null==e||se&&e<Y[az])return[O("Wait for the current Day N, HH:MM. Ask if unknown. Set it.")]}if(!De&&!_){if(Y?.manual&&xe[aw](e=>e[aj]("watch:")))return[Qe(" for the chosen heading.")]
if($e){const e=$e.endsWith("|hand")?"will steer by hand":"confirmed the Set sail card",t="Sail with cast_off true"
return[L("The player "+e+": run "+t+" alone. Follow its next_call first.",t)]}if(Pe&&Y[aR]?.onDeck&&!Y[cj]&&ve){if(U[aY]?.sail===ve)return[Qe()]
const e="Next Canon Event with leaving true"
return[L(aP+e+". Leave travel unset.",e)]}if(!(U[ay]||Ne||je||Re||U[bS])){const e=(await game.messages()).at(-1)
if("player"===e?.role&&e[cI]>=c-1&&e[aK]===W&&/\b(set sail|cast off|weigh anchor|sailing card|plot (?:a|our|my|the) (?:next )?(?:course|leg)|push (?:the|my|our) (?:boat|ship|skiff|raft) off|push off (?:from )?the (?:pier|dock))\b/i[aD](e[a_])&&!/\b(don['’]t|not|never|won['’]t)\b/i[aD](e[a_])){const e="Sail with "+(Se?"cast_off":"plan")+" true"
return[O(Se?aP+e+cx+x+bx:aP+e+". Add only a named destination. "+x+bx,e)]}}}function Ae(e,t){if(je||J[aE])return L(I,bH)
const n=J[cr]?.pending
if(n){const e="Rest and Recover with pause_id: "+i(n[0])
return L(aP+e+bx,e)}if(Ne||U[aC]?.recovery?.hold)return L((Ne?"After the Challenge, when safe,":"When safe,")+" run Rest and Recover with pause breather.")
if(!e){if(Ee.ready||Ee.chosen)return L(aP+v+"no input to finish the aftermath.",v+"no input")
const e=v+"defeat_id "+i(Ee.id)+", victor their full name and defeat capture, leave or kill"
return L(aP+e+". Decide for "+Ee.winners.map(e=>e[al])[aX](b_)+" by motive and opportunity. Leave the player's words and actions to them.",e)}const a=v+"update_key "+e
return L((t?"The player pressed Yes on the finale's update. ":"")+aP+a+" until it says done.",a)}const Be=e=>[L((e?"The finale":"Every episode")+" is played. Run "+v+"season true: it closes the season and offers its card."+(e?" Stop at the choice.":""),v+ck)],Ge=U[bS]
if(!F&&Ge){if(!Ge.closed||null==Ge[c2])return Be(!0)
const e="finale:"+Ge.update_key+":",t=L("Open the next season with Plan Season new_arc true.",k)
if(!Ge.done&&!xe[ac](e+"no"))return xe[ac](e+"yes")?[Ae(Ge.update_key,!0)]:Ge[c2]!==game.currentTurn?[O("The finale's World Update card is unanswered: run World Update with season true to show it again. "+x+cA,v+ck)]:[O("The finale's World Update card is ready. "+x+cA)]
if(!se)return[t]}if(ye?.[bI]?.[ab]&&ye[bI].every(e=>cc===e[a4]))return Be(!1)
const Xe=(e=>e?.[bI]?.[a7](e=>e&&cc!==e[a4])||null)(ye),ze=Xe?.[ai]||ye?.[aO]?.[cu],Ye=_&&!a[ai],Ze=P(a)||"",et=ze&&(Ye||Ze&&ge(ze)!==ge(Ze))?await Ie(game):null
s.atlas=et
const tt=et?.[a7](ze)||et?.[a7](ye?.[aO]?.[cu])
let nt=et?.[a7](Ze)
Ze&&(nt||ze&&ge(ze)===ge(Ze))?Ce||U[aM]===Ze||await l(aM,Ze):tt&&!Ye&&U[aM]&&(nt=et[a7](U[aM]))
const at=tt&&(Ye||nt&&tt.island!==nt.island&&ge(tt[bb])!==ge(nt[bb]))
if(F){const e=H?.current,t=function(e,t){const n=e=>t[aw](t=>N(e[al])===N(t[al])||N(e[al])[aj](N(t[al])+cs)),a=e=>!e[aN]&&e.of&&(e.of[aa]||e.of[al]),i=e[ak][ad](n).map(a)[ad](Boolean)
return e=>n(e)||i[ac](a(e))}(a,H?.[bh]||[]),n=C(a)[ad](e=>bd===e[bG]&&t(e)),i=H&&n.every(e=>e.out||(ae(e)??1)<=0)&&(n[0]||(await async function(game,e,t){const n=await G(game,"Cleared Flunkies")
return n?.[ai]===ie(e)&&n[bs]===(e=>e?.[bg][a7](e=>"Fight ID"===e[bq])?.[a_]||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,a,F))[aw](e=>bd===e[bG])),s="A fight is running",r=", round "+(H?.round||1)
i?o(s+" and no foe stands: run Fight to close it.",bH):xe[aw](e=>e[aj]("act:"))?o("Run Fight with {}. The player's choices are saved.",bH):N(e)===N(W)&&R.hp>0&&!C(a)[aw](e=>e[av]&&e.out)?o(s+r+", and it is "+W+"'s turn: run Fight first when their press said so, else hand the turn to them (Player's combat turn: the card)."):o(s+r+": run Fight.",bH)}const it=R[an]||[],st=e=>it[aw](t=>t?.kind===e),rt="draft"===R[cJ],ot=R.level||1,lt="Upgrade Kit with who "+W,ct=" with character "+W,ft="Spend Points"+ct,dt="Build Technique"+ct,ut=(e,t,n="")=>O(W+e+": run "+t+n+" and say in one line that the card is ready.",t),ht=st(az),pt=R.creation_start_location,mt=pt?.[aa]||pt?.[cu]?pt:null,gt=st("build"),wt=R.technique_view?.[aw](e=>bw===e?.grant_source&&N(e[al])[aj](N(W)+":")),yt=!gt&&(R[bG]||ot<=1&&!mt),kt=R.points||{},bt=kt[a9]?.remaining||0,St=!wt&&kt[a5]?.remaining>0,vt=!gt&&!ht&&!wt,_t="quick"===R[c3],xt=R[bG]&&ot>1&&kt.attribute?.remaining>0&&!st("start-level"),It=!gt||!ht||St||xt
if(!F&&!gt&&st("own-kit")&&!st(bT))return r[aQ](ut(" builds their own Kit first",lt)),r
if(_t&&It&&!F)return o(W+" chose Quick Start when they were made: run Quick Start.","Quick Start"),r
const $t=bt>0||yt&&R[bG]
if($t&&vt&&(rt||yt)&&"guided"!==R[c3])return r[aQ]({...O("Ask: Quick Start or step by step? Quick, or they asked for a fast setup: run Quick Start. Step by step: run "+ft+bx),card:1}),r
$t&&(rt||yt)?r[aQ](ut(bt>0?cB+bt+" Skill Points to spend":" has not chosen Skills and Flaws yet",ft)):rt&&r[aQ](O(W+"'s sheet is a draft: show the build and wait for the player to accept it."))
const Tt=oe&&!we,Ct=D(ke,aV).trim(),Pt=/^not set$/i[aD](Ct)&&bm===oe,Mt=g(R.kit_points)?R.kit_points:3,Nt=f(U[cK]||"")[ar](bJ),jt=f(R.$id||W),Et=f(c||0),Rt=Nt[0]===jt&&u(Nt[2])||0,Dt=Rt>0&&Nt[1]===Et,Wt=!F&&St&&Mt>0&&(Dt||Rt<3)&&ht&&!st("kit-start")&&!st(bT)
let Ft=!1
const At=w(bz),Lt=D(At,"Event").trim(),Ot=!Lt||/^Not established$/i[aD](Lt),qt=!ht&&(gt||!mt&&["ready","draft"][ac](R[cJ]))
if(!F&&!se&&!Tt&&(Pt||(!Ct||/^not set$/i[aD](Ct))&&Ot)&&(ot<=1||gt||rt)){const e=mt?f(mt[cu]||"")[ar](c$)[ad](d).map(e=>e[0].toUpperCase()+e[aq](1))[aX](cs):""
if(qt)Ft=!0,r[aQ](ut(" has not chosen where the story starts",ft+" and start true",","))
else if(Te?.[aa]&&mt?.[aa]&&Te[aa]!==mt[aa]){Ft=!0
const t=Wt?lt:St?dt:Ot?b:Pt?k:null
o("The story starts in "+e+": set place to "+e+" with update(), with only "+W+" there."+(t?" Then run "+t+bx:""),t)}}if(s.busy=Ft||rt||(ot<=1||R[bG])&&!gt,!Ft&&Wt)return Dt?(o(W+"'s Kit card is open: play on from where the story stood."),r):(r[aQ](Rt?L(W+" still has "+Mt+cl+q):ut(cB+Mt+cl,lt)),await l(cK,jt+bJ+Et+bJ+(Rt+1)),r)
if(!Ft&&St&&(Ft=!0,o(W+" has no move of their own yet: run "+dt+bx,dt)),!F&&!Ft&&gt&&ht&&xt&&(Ft=!0,r[aQ](ut(" starts at level "+R.level+" with points to spend","apply-level"+ct+" and spend true",","))),F||Ft||s.busy||!Ot||o("The canon clock is not set: run "+b+bx,b),F||Ft||(Pt?o("No season is planned: run "+k+" and follow its next_call.",k):/^Skeleton:/[aD](oe)&&o("The season is rolled but not written: run "+y+", then write the season and episodes it asks for in one call.",y)),!F){const t=Te
if(se&&!De){const e=Pe&&qe($)>=Y[az]+60*Y.hours,n=e?await async function(game,e,t){const n=qe(t)
if(!e||!e.ship||null!==n&&null!=e[az]&&(n-e[az])/60<e.hours-.5)return null
let a=null
try{const t=await game.files("Ship").get(e.ship)
a=t&&(await t.relations()).inside}catch(e){if([ao,cQ,bX][ac](e&&e.code))throw e
return null}return a&&a[ap]&&a[af]!==e.berth&&![e.port,e.from][aw](e=>e&&ge(e)===ge(a[ap]))&&await Ke(game,{referenceId:a[af],slug:a[bC],fileTypeSlug:aO},a[ap],[e[c4],e[bU],e.goal?.[al]])?a:null}(game,Y,$):null,o=n?{...a,place:{name:n[ap]}}:a
if(e&&(s.dock=n?i({$name:n[ap],$referenceId:n[af],$slug:n[bC]}):"none"),function(e,t,n){const a=qe(t[a8]),i=(a-e[az])/60,s=t[ai],r=!(!s||n||t[bj]||He[aD](s[al]))
return e[aR]&&!e.left?!r||i>=6||[e[c4],e.goal?.[al],e[bU]][aw](e=>e&&ge(e)===ge(s[al])):r&&!Je(e,t)||i>=e.hours||null!=e.rationDays&&(e=>Math.floor((e+24-12)/24))((a-(e.rationStart??e[az]))/60)>e.rationDays}(Y,o,(Ce||!t&&(!Y[aR]||Y.left))&&!n)){const e=!!o[ai]&&!_&&!He[aD](o[ai][al])&&(!!n||await Ke(game,t,o[ai][al],[Y[c4],Y[bU],Y.goal?.[al]])),a=ge(o[ai]?.[al])+bJ+Y[az]+bJ+($||"")
e?U[au]===a||Se&&!Se.accepted&&Se[a8]===$&&ve===Se.id||(Ve(U[a0],Y[az])<3?s[am]=a:U[au]===Y[az]+cL||r[0]?.[bA]||(await l(au,Y[az]+cL),r[aJ](L("The voyage stays open: Sail failed 3 times to end it. To sail on, run Sail with plan true for a new voyage.")))):r[aQ](Qe())}}else!De&&U[ay]&&r[aQ](Qe())
const n=f(U[cd]||"")
if(n&&!De){const[e,a,i]=n[ar](bJ)
if(s[am]&&s.dock&&"none"!==s.dock);else if(se?Pe&&Y.ship===e:t?Ce&&await Ue(game,t,e):N(Ze)===N(e)){se||o("When "+e+" reaches "+(a||"land")+", set place to "+(a||"the island")+ca+e+" as the ride: it carries the ship to its dock.")
const t=A($).day;/\bday\s+\d+/i[aD](f($||""))&&/^\d+$/[aD](i||"")&&t>u(i)&&(s.sea=!0)}else _||se||await l(cd,null)}!De&&U["Sheets due"]&&(s.sea=!0)
const c=Ze,h=U["Dossier given"],p=e=>ge(f(e||"")[ar](cZ)[0])
if(!s.busy){s.end=await Le(game,a,R,c,V,s)
const e=Xe?.[bE]&&!at?await async function(game,e){const t=j(D(e,cf),50)[ah](/\|/g,"/")
if(!t)return 0
const n=f(await G(game,bV)||"")[ar](bJ),a=f(M(game)||0),i=n[0]!==t?1:n[2]===a?u(n[1])||1:(u(n[1])||0)+1
return n[0]===t&&n[1]===f(i)&&n[2]===a||await X(game,bV,t+bJ+i+bJ+a),i}(game,re):0
s[bZ]=await async function(game,e,t,n,a,i,s){if(!e||!t?.[bE])return null
const r=a?.arc===e[ap]&&a.episode===t[aB]?a:null
if(r&&!r.handled)return{...r,...me(e,t[aB],r)}
const o=u(i?.t||M(game)||0)
if(a?.arc===e[ap]&&o<=a[cI]||!i&&(!(s>=10)||r))return null
const l={arc:e[ap],episode:t[aB],turn:o,place:i?.[ai]?.[al]||P(n)||"At sea",source:i?"scene":"watch"}
return await X(game,bM,l),{...l,...me(e,t[aB])}}(game,ye,Xe,a,U[bM],s.end?.end,e),s[bZ]&&o("Check episode "+Xe[aB]+" against what actually played. Run Plan Season with check as shown in episode_check.","Plan Season with check as shown in episode_check")}const m=R[an]||[],w=J.Awards?.pending?.[0],k=e=>(f(e).match(/^Run Award XP .*transaction_key (\S+)\.$/)||[])[1],b=e(U[bo]?.arc===ye?.[af]&&U[bo]?.calls||{})[ad](([,e])=>{const t=k(e)
return t&&(t===w||![...m.map(e=>e?.[c5]),...(J.Awards?.completed||[]).map(e=>e?.[a_])][ac](t))}).sort((e,t)=>(k(t[1])===w)-(k(e[1])===w)||e[0]-t[0])[0]
b&&o(b[1][ah](/^Run/,"Pay episode "+b[0]+": run"),b[1][ah](/^Run |\.$/g,""))
const S=Tt&&!/^Skeleton:/i[aD](oe)&&(!1===Xe?.[bE]||/Not written yet/[aD](fe))
S&&o("This episode is not written out: run "+y+" and write the current episode from the last outcome before play.",y),se||!c||Ft||p(h)===p(c)||o("The scene is in "+c+" and has had no dossier: run "+K(c)+bx,K(c))
const v=[R[af],R.$id,R[bC]][ad](d),x=e=>!!e&&(a3==typeof e?v[ac](e)||N(e)===N(W):v[ac](e[aa])||v[ac](e.$id)||v[ac](e[cu])||N(e[ap])===N(W));(R[aG]||[])[aw](e=>e&&x(e[bk]))&&o(W+"'s sheet has a relationships row for "+W+": remove that row with update(). Bonds are written by Meet with scene."),s.end&&r[aQ](s.end.step),g(R.experience)&&g(R[bu])&&R[bu]>0&&R.experience>=R[bu]&&(R.level||1)<30&&r[aQ]({...O(W+" has earned a level: say so in one line of table talk and offer to spend a turn on it. apply-level opens when they agree."),card:1}),Mt>=3&&U[cM]!==f(Mt)&&r[ab]<2&&!r[aw](e=>e?.card||/^(Spend Points|Upgrade Kit|Build Technique|apply-level|Quick Start)/[aD](e?.[cW]||""))&&(o(W+cB+Mt+" Kit points for their own Kit"+q),await l(cM,f(Mt))),Tt&&!/^Skeleton:/i[aD](oe)&&!S&&((e,t)=>{const n=e[ad](e=>!1===e?.[bE]&&cc!==e[a4])
return n[0]?.[aB]<=t+2?n:[]})(ye?.[bI]||[],Xe?.[aB])[ab]&&o("The season's next episodes are not written: at the next quiet moment run "+y+" and write them in one call.",y)}De||s.busy||s.sea||s[am]||!(r[ab]<2)||r[aw](e=>e[cW]||e[bA]||e.card)||Y?.[aR]||!await async function(game,e){return!(!e||e.n>3)&&(e[cI]===game.currentTurn||(await X(game,cm,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,U[cm])||r[aJ](Qe(" alone: it takes the ship's record out of her old port."))
const Ht=e=>e[cW]||e.card||e[bA],Bt=!(F||Ot||s.busy||s.met||s.sea||s[am]),Kt=Bt&&!s.end&&!s[bZ]&&!r[aw](Ht),Vt=Bt&&!Re&&!Ne&&!e(J)[aw](ne)
if(Kt&&Re?.key&&(!De||Ne||je))return[Ae(Re.key)]
if(Kt&&Vt){const e=Pe&&!De&&Y[cj]&&(!Y.chart||Y.resume)&&!_
e&&r[aJ](Qe())
const t=se&&!De&&!e&&Y[cj]&&!Y[aR]&&await scripts.sailPlan({by:"continue",ship:Y.ship,turn:c})
t?.[a8]&&(s[a8]=t[a8])
const n=U["Other ships"]?.due
if(Oe(n)&&!De&&!e&&p()-s[az]<1300&&n<qe(s[a8]||$)&&await scripts.otherShips({}),t?.[bN]){const e=t.progress||_||We,n=L(t[bN]+(e&&!t.progress?" Run "+S+bx:""),e&&S)
e?r[aJ](n):r[aQ](n)}}if(!We||s.busy||s.end||s.sea||s[am]||r[aw](e=>e.card||e[bA]||e[cW]===S)||r[aJ](Qe()),!F&&!1!==Xe?.[bE]&&Tt){const e=ce(a),t=ee(Z(a)),n=Ce&&1===t[ab]&&await Ue(game,Te,t[0].ref),i=U[a6],r=function(e,t,n,a,i){return e&&t&&n&&e.arc===t[af]&&e.ep===n[aB]?e:{arc:t?.[af],ep:n?.[aB],day:1===n?.[aB]&&t?.opened_day?t.opened_day:a,turn:i||0,cont:0,lastTurn:0,cued:null}}(i,ye,Xe,e,c)
Ye||!ye||i&&i.arc===ye[af]&&i.ep===Xe[aB]||await l(a6,r)
const d=!Ye&&ye?function(e,t,n,a,i){const s=e.cued,r=s?s.day:e.day,o=(e.cont||0)-(s?.cont||0),l=s?s[cI]:e[cI],c=r>0?n-r:0
if(!(c>=1||o>=2||l>0&&a-l>=12))return null
const f=(s?.n||0)+1,d={...e,cued:{day:n,turn:a,cont:e.cont||0,n:f}},u="Episode "+t[aB],h="run Plan Season with replan true."
if(i[c0])return{next:d,cue:u+" open since Day "+e.day+" (at "+(i[ai]||"sea")+"): "+(i.aboard&&!i.ownShip?"land at "+i.site+", captain acts, or ":"move to "+i.site+" or ")+h}
const p=c>=1?c+"d":o>=2?o+"x":"6+ replies"
return{next:d,cue:u+(f>=2?" still stalled ("+p+"): resolve or "+h:" stalled ("+p+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[cC]?": "+String(t[cC])[aq](0,90):"")+").")}}(r,Xe,e,c,{away:!!at,aboard:Ce,ownShip:n,place:Ze,site:tt?.[al]}):null
if(d&&await l(a6,d.next),Ye)o("Play the journey with the travellers and others whose arrival is established.")
else if(at)o(d?d.cue:"The episode is set in "+tt[al]+". Play this scene with locals and people whose presence here is established.")
else{s.cast=s.busy||Ft?[]:(await async function(game,e,t,n,a){const i=P(e)
if(!t?.[bE]||!i||e[bj]||te(e))return[]
const s=ge(t[ai]),r=ge(i)
if(!s||![r,Fe(i)][ac](s))return[]
const o=h(C(e).map(e=>N(e[al]))[ax](N(n[ap])))
for(const t of pe(e))o.add(t)
for(const e of n[aG]||[])e&&e[al]&&cR!==e[a4]&&(!e[bk]||(e[bw]||[])[ab]||(e.older||[])[ab])&&o.add(N(e[al]))
const l=[...h(t.cast||[])][ad](e=>e&&!o.has(N(e))),c=await async function(game,e,t,n){const a=pe(e),i=(e=>new Set((e[aW]?.[a7](e=>cn===e[al])?.[bg]||[])[a2](e=>e[bh]||[])[ad](e=>!e[bg]?.[aw](e=>"Whereabouts & Task"===e[bq]&&/^with the party/i[aD](e[a_]||""))).map(e=>String(e.ref?.[al]||"")[ba]())))(e),s=C(e),r=t[ad](e=>e&&!s[aw](t=>N(t[al])===N(e))&&(i.has(N(e))||!a[ac](N(e))))
if(!r[ab])return h()
const o=await le(game),l=ce(e)
if(!o[bD].size&&!r[aw](e=>o[aS][e]||o[br][e]))return h()
n||=await Ie(game)
const c=P(e)&&n[a7](P(e)),f=c&&(n[aN][c.island]||c)
if(c&&o[bD].size&&[c[bb],f[bb]][aw](e=>o[bD].has(ge(e)))){const e=await _e(game,c.sea||f.sea)
e&&he(o,e,l)}const d=r[ad](e=>o[aS][e]||o[br][e])
if(!c)return h(d[ad](e=>[aA,b$][ac](de(o,e,l))).map(N))
const u=o[ak].Luffy?.[7]
u&&s[aw](e=>e[aN]?.[aa]===u&&!e.out)&&(o.at={...o.at,[u]:[c[bb],1/0]})
const p=h([c[bb],f[bb]].map(ge))
return h(d[ad](e=>{const t=de(o,e,l)
return t&&(b$===t||!p.has(ge(t)))}).map(N))}(game,e,l,a)
return l[ad](e=>!c.has(N(e)))[aq](0,2)}(game,a,Xe,R,et))[ad](e=>!s[br].has(ge(e)))
const e=(Xe?.cast||[])[ax](Xe?.opponents||[]).map(N),t=[Xe?.what_happens,Xe?.[cC],Xe?.choice,Xe?.cliffhanger][aX]("\n"),n=ue[ad](n=>e[ac](N(n))||(/\p{Lo}/u[aD](n)?t[ac](n):new RegExp("(^|[^\\p{L}])"+n[ah](/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","u")[aD](t))),i=R[an]||[],l=i[aq](i.map(e=>/-ep-\d+$/[aD](e?.[c5]||"")).lastIndexOf(!0)+1)[ad](e=>"xp"===e?.kind&&(e.day||0)>=r.day&&/^Defeated /[aD](e[bq]||""))[a2](e=>N(e[bq][aq](9))[ar](b_))
o(function(e,t,n=[],a=[]){const i=e?.choice?f(e.choice):D(t,bn)[ah](/^The choice:\s*/i,"")
if(n[ab]){const e=j(n[aX](cD),42)+(n[ab]>1?" are":" is")+" dead. Play on without them. "
return!i||n[aw](e=>N(i)[ac](N(e)))?e+"Replan the open choice from the current scene.":j(e+bc+i,160)}return a[ab]?j("Already beaten: "+j(a[aX](cD),60)+". Play only what is still open of: "+(i||bf),160):bc+j(i||bf,95)+". Use people established here."}(Xe,re,n,(Xe?.opponents||[])[ad](e=>l[ac](N(e))))),d&&(s.mom=d.cue)}!Ye&&d&&(s.st=Ce&&!n?"c":"s")}else r[ab]||o("Play the scene: answer what the player's character just did.")
!F&&Tt&&!/^Skeleton:/i[aD](oe)&&(E(ke,cz)?.items||[])[aw](e=>e&&B[ac](f(e[a_]||"").trim())&&(!e.state||"open"===e.state))&&o("The Quest log's Main quest is still the game start's placeholder: reword it as the crew's current goal, as they know it.")
const Qt=U["Calendar asks"],Ut=u(/\bday\s+(\d+)/i[bO](f((s[a8]||$)?.[bq]||s[a8]||$))?.[1])||(s[a8]||$)?.day,Jt=U[aY]
return Vt&&!Y?.[aR]&&(!(Ut<=Jt?.calendarDay)||Jt.hat&&(Jt.fresh||(a[ai]?.[al]||"")+(_||Y?.[cj]?"~":"")!==Jt.spot)||U.News?.[ab]||Qt?.sure?.[ab]||Qt?.[cW]&&Qt.n<2)&&(s[cg]={free:!r[aw](Ht),waits:r[aw](e=>e[bA]||e.card||e[cW]===S),time:s[a8]||$}),r}(game,V,tt)
let lt=null
const ct=2300-(p()-H)
if(tt[am]&&(ct<800||ye))tt[am]=null,nt[0][bA]||nt[aJ](Qe())
else if((tt.sea||tt[am])&&!tt[bs]){const e=()=>(game=>U(game,"jobs",aI))(game),t=i(await e())
let n=null
try{n=await scripts.sail({ms:o(300,ct),...tt.dock?{dock:tt.dock}:{}}),lt=tt[am]||n.days||n[ch]?n[bN]:null}catch(n){const a=n?.code
if(!tt[am]&&a)throw n
if(tt[am]){w(n,1),tt[cN]=!0
const a=f(n?.[co]||n)[ar]("\n")[0][aq](0,160)[ah](/\.?$/,bx)
if(m("Sail threw: "+a),cX!==t&&null==await e())tt[aU]=!0,lt="Sail ended the voyage. Its report failed. Tell where the crew is now."
else{await Pe(au,tt[am])
const e=Ve(await Te(a0),s(t)[az])+1
await Pe(a0,s(t)[az]+bJ+e),lt="The voyage stays open. Sail could not end it here. Go on with the scene."}}}if(n){const a=i(await e())
tt[aU]=cX!==t&&cX===a,tt[aU]&&(lt=n[bN]),!tt[am]||n[cO]||tt[aU]||a!==t||await Pe(au,tt[am])}if(tt[aU]){const e=nt[ad](e=>e[cW]!==S)
nt[ab]=0,nt[aQ](...e[ab]?e:[L(tt[cN]?"Go on with the scene.":"Tell Sail's result in the story.")])}n&&(tt[aU]||tt[am])&&n[cO]&&!nt[0][bA]&&nt[aJ](L(n[cO],S))}let ft=null
if(tt[cg]){const e=p()-H
try{ft=await scripts.otherShips({calendar:i({...tt[cg],ms:2300-e,heavy:!!tt[b7]||e>900})})}catch(e){w(e,1),m("calendar "+e?.[co])}ft?.[cW]&&(tt[cg].free?nt[aJ](L(ft[a_],ft[cW])):tt.also=ft[a_])}const dt=await G(game,"Join notices"),ut=dt?.idle,ht=ce(V),pt=!nt[0][bA]&&!nt[aw](e=>e[cW]===b)
if(!ft&&!tt[bs]&&!tt.busy&&p()-H<1300&&!dt?.done&&(!(ut&&ht>=ut.from&&ht<ut.day&&game.currentTurn<ut[cI])||pt&&V[ak][aw](e=>ut.who[ac](e[aN]?.[aa]||ge(e[al])))))try{tt[c6]=(await scripts.sceneBonds({by:"joins",request:pt?"ask":c$})).text}catch(e){w(e,1),m("joins "+e?.[co])}const mt=nt[0][bA]||nt[0][cW]&&!nt[1]?"--":nt[0][cW]?c$:""
if(!ft&&!tt[bs]&&!tt.busy&&p()-H<2e3&&(tt.st||!nt[0][bA]&&T(V,cn)))try{const e=await scripts.sceneBonds({by:c0,request:mt+(tt.st||"")})
if(e[aX]&&p()-H<2200)try{await scripts.challengeShift({go:e[aX]}),tt.back=e[aX][aX](b_)+(e[aX][1]?" are":" is")+" back in the party. Staying here instead: run Challenge Shift with stay [{name, task, at}].",e.ask&&(e[a_]=null)}catch(e){w(e),m("rejoin "+e?.[co])}e[a_]&&(mt?tt.also=e[a_]:nt[aJ](L(e[a_],e[cW]))),tt[c0]=e[c0]}catch(e){w(e)}const gt=!!nt[0][bA],wt=tt.end?nt.indexOf(tt.end.step):-1
gt&&(nt[ab]=1)
const yt=j(nt[0][a_],158),kt=j(nt[1]?nt[1][a_]:gt?"Then wait for the player.":"Then play the scene.",158),bt=function(e){const t=A(e)
return t.full?t.night?"Full moon up now: a Mink who sees it can take Sulong.":"Full moon tonight from dusk: Minks can take Sulong.":t.days_to_full<=2?"Full moon "+t.next+" (Day "+t.next_full_day+").":null}(tt[a8]||V[a8])
await async function(game,e){if(!e||!ze[e[bG]]||(e.service||{})[a4]||!(e[an]||[])[aw](e=>e&&az===e.kind))return
const t=function(e,t,n){const a=((e,t)=>t&&e.ladders[a7](e=>e[bG]===t)||null)(e,t),i=[]
let s=-1
return a&&a[c1][bW]((e,t)=>{e[1]<=n&&(!e[4]||i[ac](e[0]))&&(s=t)}),s<0?null:((e,t)=>({rank:e[c1][t][0],rung:t,gives:e[c1][t][3],status:c7,merit:0,standing:Xe(e,t,void 0)}))(a,s)}(await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/[bO](String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),e[bG],e.level||1)
t&&await e[bY]({service:t})}(game,tt.pc),await async function(game,e){const t=e&&e[an]||[]
if(!e||!a(e[c8])||!t[aw](e=>e&&az===e.kind)||t[aw](e=>e&&cE===e.kind))return
const n=(e.inventory||[])[aq](),i=h(n.map(e=>e&&e.item&&(e.item[aa]||e.item))),s=[]
for(const t of e[c8][aq](0,3)){if(!t||i.has(t))continue
let e=null
try{e=await game.files("Equipment").get(t)}catch(t){w(t),e=null}e&&(n[aQ]({key:"start-"+e[bC],item:e,quantity:1}),i.add(t),s[aQ](e[ap]))}const o={}
!r(e[b1])||e.hp>=e[b1]||(o.hp=e[b1]),!r(e[aT])||e[bQ]>=e[aT]||(o[bQ]=e[aT]),await e[bY]({...o,inventory:n,wealth:{...e.wealth||{},amount:2e4},advancement_history:t[ax]([{kind:cE,label:"Set out with "+(s[ab]?s[aX](b_)+cD:"")+"20000 Beri",transaction_key:"start-gear-1"}])})}(game,tt.pc)
const St=await async function(game,e){const t=Ge[e?.[bG]]
if(!t)return""
const n=e.service||{},a=ze[e[bG]]
if(a&&"deserter"===n[a4])return a[1]
if(a&&c7===n[a4]&&n.rank)return j(_+"is "+n.rank+b8+a[0]+cx+(n.gives||""),160)
const i=e.primaryFaction
if(!i||!i[aa]||i[cu]===t[0]||"civilian"===e[bG])return t[1]?_+"is "+t[1]+cx+t[2]:""
let s=null
try{s=await game.files("Faction").get(i)}catch(e){if(e?.code)throw e}const r=s?s[ap]:f(i[cu]||"")[ar](c$)[aX](cs),l=t[3]||t[2],c=n=>_+("pirate"===e[bG]?"sails with the "+n:"is "+t[1][ah](", in secret","")+b8+n)+cx
return c(j(r,o(8,158-c("")[ab]-l[ab])))+l}(game,tt.pc),vt=tt.pc&&!tt[bs]&&!tt.busy&&!ft,_t=vt?await async function(game,t,n,a,i){const s=P(t)
if(!s||!n||te(t))return[]
const r=f(t[ak][a7](e=>e?.[av])?.area||""),o=ge(s[ar](cZ)[0])+"/"+ge(r),c=await G(game,aC)
let u=c&&c.at===o?c.picks||[]:null
const p=e=>ge(f(e)[ar](/ \[|:/)[0])
u&&!u[aw](e=>i.has(p(e)))||(u=u?u[ad](e=>!i.has(p(e))):await async function(game,t,n,a,i,s,r){s||=await Ie(game)
const o=s[a7](a)
if(!o)return[]
const c=i?s[a7](i):null,u=s[aN][o.island]||o,p=o.sea||u.sea
if(!p)return[]
const m=h([o[bb],u[bb]].map(ge)),w=h([o[aN]])
for(let e=!0;e;){e=!1
for(const t of s.all)t.parent&&w.has(t.parent)&&!w.has(t[aN])&&(w.add(t[aN]),e=!0)}const y=(e,t)=>!!t&&t[al][ab]>=5&&N(e)[ac](N(t[al])),k=i&&!c?N(i[ah](/^the\s+/i,"")):"",b=(e,t)=>c&&c!==o&&(e===c[aN]||y(t,c))||k[ab]>=5&&N(t)[ac](k)?7:e===o[aN]||y(t,o)?4+(e===o[aN]&&y(t,o)?1:0):e&&w.has(e)?3:1,S=[],v=await _e(game,p),_=v||{},x=await le(game)
if(v){const e=ce(t)
!function(e,t,n,a){he(e,t,n)
const i={},s={},r={},o=Object.keys
for(const[e,n]of Object[bh](t))for(const t of n)i[t[0]]=e,s[t[0]]=t
for(const l of new Set([...o(e[aS]),...o(e[br]||{})])){const o=ue(e,l,n,a)
if(1===o[ab]&&null===o[0])continue
const c=o.map(t=>null===t?i[l]||(e[ak][l]||[])[9]||null:t)[ad](Boolean)
r[l]=c,i[l]&&!c[ac](i[l])&&(t[i[l]]=t[i[l]][ad](e=>e[0]!==l))
let f=s[l]||e[ak][l]?.[aq](0,8)
const d=fe(e,l,n)
f&&d&&(f[6]||e[aS][l]?.[aw](e=>/^with /[aD](e[2])))&&(f=[...f[aq](0,3),"",d[aj](a1)?"Travelling "+d:"See their sheet.",[],"",f[7]],i[l]&&(t[i[l]]=t[i[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][aw](e=>e[0]===l)&&(t[e]=t[e][ax]([f]))}}(x,_,e,e)}for(const[t,n]of e(_))if(m.has(ge(t)))for(const e of n)e[6]||ke.has(e[2])||S[aQ]({name:e[0],file:e[7]||null,type:bp,role:[e[3],e[2]][ad](d)[aX](cs),line:f(e[4]||"")[ah](/^[^.]*?—[^.]*?\b(East Blue|Paradise|New World|Red Line|Grand Line|North Blue|South Blue|West Blue)\.\s+/,""),area:b(null,e[4])})
let I="",$=null
for(const e of(await xe(game,"Minor People - "+p))[ar]("\n")){const t=/^## (.+)/[bO](e)
if(t){I=ge(t[1]),$=null
continue}const n=/^### .*\[([^\]]+)\]\s*$/[bO](e)
if(n){$=n[1]
continue}const a=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bO](e)
a&&m.has(I)&&!x[bD].has(I)&&S[aQ]({name:a[1].trim(),file:a[2],type:cP,role:a[3].trim()[ah](/\.$/,""),line:"",area:b($,a[3])})}const C=R(t),P=h((n[aG]||[])[ad](d).map(e=>e[bk]&&bl==typeof e[bk]?e[bk][cu]||ge(e[al]):ge(e[bk]||e[al]))),M=T(t,bK),E=D(M,"Cast")[ar](/,\s*/).map(ge)[ad](d),W=h(we([D(M,cf),D(M,bn)][aX](cs))[ad](e=>!ve.has(e))),F=ge(n[ap]),A=S[a2](e=>{const t=ge(e[al])
return r.has(t)||C.has(t)||t===F||be[aD](e.role)?[]:[{...e,met:P.has(t)||e[aN]&&P.has(e[aN])||E[ac](t),score:10*e.area+l(2,we(e.role+cs+e.line)[ad](e=>W.has(e))[ab])}]}),L=A[ad](e=>!e.met),O=(L[ab]?L:A).sort((e,t)=>t.score-e.score||e[al].localeCompare(t[al])),q=e=>ge(e[al])[ar](c$)[0]
let H=[]
for(let e=0;e<4;e++){const e=O[ad](e=>!e[b$])
H=[e[0],e[aq](1)[a7](t=>q(t)!==q(e[0]))||e[1]][ad](d)
for(const e of h(H.map(e=>e.type))){const t=H[ad](t=>t.type===e&&t[aN]&&!t.id)
if(!t[ab])continue
let n=[]
try{n=await game.files(e).getMany(t.map(e=>e[aN]))}catch(e){if(e?.code)throw e}t[bW]((t,a)=>{const i=n[a]
if(!i||/^(dea|cap|neu|def)/[aD](i[aL])||g(i.hp)&&i.hp<=0)return void(t[b$]=!0)
if(t.id=oe(i),cP!==e)return
const s=f(i.description||"")[ar](/(?<=\.)\s+/)[aq](1),r=h(we(t.role)),o=s[a7](e=>/^hook:/i[aD](e)),l=s[ad](e=>!Se[aD](e)&&2*we(e)[ad](e=>r.has(e))[ab]<we(e)[ab]),c=o?o[ah](/^hook:\s*/i,""):l.pop()||""
t.line=c.charAt(0).toUpperCase()+c[aq](1)})}if(!H[aw](e=>e[b$]))break}return H[ad](e=>!e[b$]).map(e=>j(e[al]+(e.id?" ["+e.id+"]":"")+": "+j(e.role,70)+(e.line?cx+e.line:""),158))}(game,t,n,s,r,a,i),await X(game,aC,{...c||{},at:o,picks:u}))
const m=R(t)
return u[ad](e=>!m.has(p(e)))}(game,V,tt.pc,tt.atlas,tt[br]):[],xt=vt?await async function(game,e,t){const n=pe(e),a=Ne(e)[ad](e=>!e.out),i=a[ad](e=>n[ac](N(e[al])))[ax](a[ad](e=>!n[ac](N(e[al]))))[aq](0,5)
if(!i[ab])return[]
const s=ge(P(e)?.[ar](cZ)[0])+bJ+ge(t[ap])+bJ+i.map(e=>ge(e[al]))[aX](","),r=await G(game,cp)
if(r&&r.key===s)return r.lines||[]
const l=[]
for(const e of[aK,cG]){const t=i.map((t,n)=>t[aN][ag]===e?n:-1)[ad](e=>e>=0)
let n=[]
try{n=t[ab]?await game.files(cG===e?cP:bp).getMany(t.map(e=>i[e][aN])):[]}catch(e){n=[]}t[bW]((e,t)=>{l[e]=n[t]})}const f=o(300,c(1500/i[ab])),h={place:P(e),day:u(/\bday\s+(\d+)/i[bO](e[a8])?.[1]||0)},p=i.map((e,n)=>{const a=l[n]
if(!a)return null
let i=Me(a,t,f,h)
return l[bW]((e,t)=>{const s=e&&t!==n?(a[aG]||[])[a7](t=>Ce(t,e)):null,r=s&&(s[c_]||(s[bw]||[])[ab]||(s.has_seen||[])[ab]||(s.told||[])[ab])?Me(a,e,f)[ah](a[ap]+bP,"About "):""
r&&i[ab]+r[ab]+1<=f&&(i+=cs+r)}),i})[ad](d)
return await X(game,cp,{key:s,lines:p}),p}(game,V,tt.pc):[],It=vt?await async function(game,e){const t=await G(game,"Place remembers")
return t&&e[ai]&&t.key===f(e[ai][al])?(t.lines||[]).map(e=>j(e,120)):[]}(game,V):[],$t=!ft&&tt.cast?.[ab]&&p()-H<2e3?await async function(game,e,t,n){if(!n[ab])return[]
const a=async(e,t)=>{try{return await game.files(e).getMany(t)}catch(e){return[]}},i=[...await a(bp,n)],s=n.map((e,t)=>t)[ad](e=>!i[e])
if(s[ab]){const e=await a(cP,s.map(e=>n[e]))
s[bW]((t,n)=>{i[t]=e[n]})}return i[a2]((a,i)=>!a||br===a[aL]||N(a[ap])!==N(n[i])||g(a.hp)&&a.hp<=0||/^(dead|deceased)$/i[aD](a.vital_status||a[a4]||"")?[]:[{name:a[ap],id:oe(a),speech_manner:j(a.current_form?.speech_manner||a.speech_manner,200),motive:j(a.dream||a.personality,170),situation:j(a.situation,160),knows:Me(a,t,160,{place:e[ai][al],day:ce(e)})}])}(game,V,tt.pc,tt.cast):[],Tt=tt[bZ],Ct=tt.end&&(gt?nt[0]===tt.end.step:tt[bZ]||wt<2)?tt.end:null,Pt=T(V,cT),Mt=[yt,kt,_t[0]||"",_t[1]||"",bt||"",St]
Pt&&!Mt[aw]((e,t)=>e!==D(Pt,J[t]))||await Y(...Mt)
const Nt=ye||ft?"meet":(tt[a8]||tt.sea||tt[am])&&!tt[bs]?"sea":p()-H>=2e3?a8:null
if(Nt)tt.pc&&m("linkSync skipped: "+Nt)
else try{await async function(game,e,t){if(!e)return!1
const n=e=>new Set(e),a=Array.isArray,i=Date.now,s=console.log,r=e=>{if(ao===e?.code)throw e},o=function(e){const t=[],n=e=>{for(const n of[][ax](e||[]))n&&t[aQ](bl==typeof n?n[aa]||n[cu]||"":String(n))}
n(e.race),n(e.subrace),n(e.sources),n((e.source_mastery||[]).map(e=>e?.source)),n(e.own_kit)
for(const[t,a]of[[b2,a9],["flaws","flaw"],[cy,a5]])n((e[t]||[]).map(e=>e?.[a]))
n(it(e))
let a=5381
const i=t.sort()[aX](",")+(null!=e.profile?.birth_year?"|age":"")
for(let e=0;e<i[ab];e++)a=(33*a^i.charCodeAt(e))>>>0
return a.toString(36)+bx+t[ab]}(e),l=e.links||{},c=a(l.files)?l.files[ad](e=>e?.[aa]):[],f=n(c.map(e=>e[aa]))
if(l.key===o&&a(l.files)&&at(e,[],[]).every(e=>f.has(e[aa])))return!1
const d=a3==typeof l.key&&l.key[aj](o+"~")?/^(\d+)\.(\d+)(!?)(r?)$/[bO](l.key[aq](o[ab]+1)):null,u=[],h=n(),p=e=>String(e[aa]||e[cu]||e)
for(const t of it(e)){const e=p(t)
h.has(e)||(h.add(e),u[aQ](t))}u.sort((e,t)=>p(e)<p(t)?-1:p(e)>p(t)?1:0)
const m=d?Math.min(+d[1],u[ab]):0,g=d?c[aq](0,+d[2]):[],w=[],y=[],k=n(),b=t?t+250:0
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
n&&w[aQ](n),y[aQ](...a),x=e+1}const T=at(e,w,y),C=n(T.map(e=>e[aa])),P=T[ax](g[ad](e=>!C.has(e[aa])&&C.add(e[aa]))),M=c[ad](e=>!C.has(e[aa])),N=v>0||!!d?.[3],j=!!d?.[4],E=x>=u[ab],R=E&&!N?P:P[ax](M),D=E?N&&!j?o+"~0.0r":o:o+"~"+x+bx+P[ab]+(N?"!":"")+(j?"r":"")
if(!v&&E||s("linkSync: rows "+x+b8+u[ab]+", lookups "+S+", errors "+v+(E?N&&!j?", tried again next reply":"":", goes on next reply")),l.key===D&&rt(R)===rt(c))return!1
try{await e[bY]({links:{files:R,key:D}})}catch(e){return r(e),s("linkSync: save failed: "+e?.[co]),!1}return!0}(game,tt.pc,H+2300)}catch(e){w(e),m("linkSync failed: "+e?.[co])}return{...tt.pc&&{player_voice:W(tt.pc)+"Write the NPC side; answer "+tt.pc[ap]+"'s question first."},...vt&&{story_voice:"Casual talk: max 2 NPCs speak (1 short line each, true to personality/speech_manner); others act in narration. End on narration."},tell_them:"Do first: "+nt[0][a_]+(nt[1]?" Then: "+nt[1][a_]:"")+(tt.back?cs+tt.back:"")+(tt.also?" Also: "+tt.also:"")+(lt?(tt[cN]?cs:tt[aU]?" Voyage ended: ":tt[am]?" Voyage open: ":" At sea (tell in story): ")+lt:"")+(se?" Given a home (done): "+se[aX](b0)+bx:""),sea:lt,moon:bt,around:_t[ab]?_t[aX](" | ")+" | They are here now: bring the story to them first, as they are.":null,...ft?.out&&{calendar:ft.out},...tt[c6]&&{recruitment:tt[c6]},...tt.mom&&{story_momentum:tt.mom},...tt[c0]&&{away_crew:tt[c0]},...tt[b7]&&{scene_recovery:tt[b7]},...St&&{side:St},...xt[ab]&&{knows:xt},...It[ab]&&{people_here_remember:It},...Ct&&{scene_call:Ct.how},...Tt&&{episode_check:{arc:Tt.arc,episode:Tt.episode,scene_turn:Tt[cI],scene:Tt.source+b9+(Tt[ai]||"sea"),...Tt.next_draft&&{next_draft:Tt.next_draft},guidance:Tt.guidance}},...$t[ab]&&{episode_cast:{guidance:"Private acting notes: bring one in only if the scene calls for it; use their voice and share only what they know.",people:$t}},next_call:nt[0][cW]?aP+nt[0][cW]+bx:null}}})

