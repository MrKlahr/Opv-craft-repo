// $craft {"referenceId":"01a21717-ac61-7731-9e4d-6935406ba555","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="length",ac="includes",ad="filter",af="fileTypeSlug",ag="$referenceId",ah="replace",ai="place",aj="startsWith",ak="people",al="name",am="landing",an="LIMIT_EXCEEDED",ao="$name",ap="Landing tried",aq="concat",ar="isPlayer",au="slice",av="split",aw="some",ax="Voyage underway",ay="Sail voyage",az="start",aA="unknown",aB="number",aC="Scene cast",aD="travel",aE="Start a Fight",aF=". Run Do First for the exact update().",aG="relationships",aH="Valor combat",aI="Run ",aJ="unshift",aK="character",aL="operationAvailability",aM="Known place",aN="test",aO="file",aP="location",aQ="push",aR="toLowerCase",aS="trails",aT="max_stamina",aU="settled",aV="advancement_history",aW="Current season",aX="trackers",aY="Where now",aZ="Scene end",a$="Quest log",a_="join",a0="Landing fails",a1="with ",a2="string",a3="status",a4="technique",a5="Episode pace",a6="time",a7="skill",a8="find",a9="text",ba="the name and face only",bb="fields",bc="region",bd="Play an open choice: ",bf="enemy",bg="departure",bh="entries",bi="fight",bj="departureVisit",bk="person",bl="object",bm="No season planned.",bn="Next beat",bo="Character",bp="dead",bq="flatMap",br=".",bs="Sail confirmation",bu="xp_next_level",bv="calendar",bw="ship-compartment",bx="learned",bz="Next canon event",bA="waits",bB="Calendar request",bC="label",bD="stringify",bE="$slug",bF="places",bG="written",bH="Challenge Meter",bI="side",bJ="|",bK="Fight",bL="exec",bM="episodes",bN=" Nothing else.",bO="Episode",bP="Corrida",bQ="Episode review",bR="tell_them",bS=" knows about ",bT="stamina",bU="Sail boarding",bV="Season finale",bW="own-kit-built",bX="destination",bY="Episode watch",bZ="Calendar asks",b$="forEach",b_="SERVER_ERROR",b0="update",b1="review",b2="gone",b3="max_hp",b4="skills",b5="fast-healing",b6="hidden",b7="unseen",b8="Fight return",b9=" of ",ca=" at ",cb=" with ",cc="World update",cd="played",cf="Landfall due",cg="This episode",ch="marks",ci="crew",cj="medic",ck="started",cl=" Kit points",cm="Leaves port",cn="Split Party",co="message",cp="Scene knows",cq="Recovery",cr=" ",cs="slug",cu=", ",cv="; ",cw="effective_skills",cx="Fight spot",cy=". ",cz="techniques",cA="Main quest",cB="turn",cC=" has ",cD="if_ignored",cE="start-gear",cF="content",cG="npc",cH="creation_status",cI="Kit start",cJ="|given-up",cK="Kit offer",cL="landThrew",cM="run_again",cN="NPC",cO="CONFLICT",cP="#",cQ="-",cR="heard of",cS="ally",cT="Do first",cU="Question",cV="Deckhand",cW="call",cX="null",cY="records",cZ="knows_as",c$="away",c_="restored",c0="rungs",c1="creation_mode",c2="landfall",c3="joinHint",c4="serving",c5="starting_gear"
const e=Object.entries,t=Object.values,n=Object.keys,a=Array.isArray,i=JSON.stringify,s=JSON.parse,r=Number.isFinite,o=Math.max,l=Math.min,c=Math.floor,f=String,u=Boolean,d=Number,h=e=>new Set(e),p=Date.now,m=e=>console.log(e),g=e=>aB==typeof e,w=(e,t)=>{if((t?[an,cO,b_]:[an])[ac](e?.code))throw e},y="Plan Season with no input",k="Plan Season with new_arc true",b="Next Canon Event with no input",S="Sail with progress true",v="World Update with ",_="The player's character ",x="Wait for the player",I="Run Fight.",$="Run Fight with no input to finish initiative.",T=(e,t)=>(e[aX]||[])[a8](e=>e[al]===t),C=e=>e[ak]||[],N=e=>e[ai]?.[al],P=e=>e.currentTurn,j=e=>f(e||"").trim()[aR](),M=(e,t)=>Ie(e||"",t),E=(e,t)=>e?.[bb]?.[a8](e=>e[bC]===t),F=e=>h(e[ak].map(e=>me(e[al]))),R=(e,t)=>f(E(e,t)?.[a9]||""),D=e=>e?.[ao]?e[ao]+" is the player. Omit every **"+e[ao]+"** line. Only NPCs may speak. ":"",W=[[0,"Full moon"],[1,"Waning gibbous"],[7,"Last quarter"],[9,"Waning crescent"],[15,"New moon"],[16,"Waxing crescent"],[22,"First quarter"],[24,"Waxing gibbous"]]
function L(e){const t=String(e||""),n=/\bday\s+(\d+)/i[bL](t),a=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[bL](t)
let i=a?Number(a[1])%12+(/pm/i[aN](a[3]||"")?12:0):12
a&&!a[3]&&(i=Number(a[1]))
const s=n?Number(n[1]):1,r=i<6?Math.max(1,s-1):s,o=r%30,l=W[ad](e=>e[0]<=o).pop()[1],c=0===o,f=(30-o)%30
return{day:s,phase:l,full:c,night:i>=18||i<6,days_to_full:f,next_full_day:r+f,next:c?"tonight":1===f?"tomorrow night":"in "+f+" days"}}const A=(e,t)=>({text:e,call:t||null}),q=(e,t)=>({text:e,call:t||null,waits:1}),O=": say so in one line of table talk. Upgrade Kit opens their Kit card when they ask.",H=" help one of their own. Pirates and criminals treat them as the enemy.",B=["Decide what to do about the trouble in front of you.","Choose a first lead at your starting place."],K=e=>'Meet with place "'+f(e)[ah](/"/g,"'")+'"',V="Script Memory",Q=async(game,e)=>await game.files(V).get(V)||(e?await game.files(V).create({name:V,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),U=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[bD](a))}
async function J(game,e,t,n){const a=await Q(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[b0]({[e]:i})}const z=(game,e)=>U(game,ch,e),G=(game,e,t)=>J(game,ch,e,t),X=e=>cY===e.kind&&"Vessel"===e[bC],Y=e=>e[aX][a8](e=>"On Ship"===e[al]),Z=e=>e?.[bb]?.[a8](X)?.[bh]||[],ee=e=>["ship",bw][ac](e[ai]?.[aO]?.[af])
function te([e,t]){return!(!t||"Battleground left"===e)&&(ay===e?t.manual:cq===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}const ne=e=>{const t=e&&e.details||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bL](n??"")
return aB==typeof n?n:a?+a[1]:null},ae=e=>e[ai]?.[aO]?.[aa]||e[ai]?.[al]||JSON[bD](e[aD]||null),ie=e=>j(e[al])[ah](/ \d+$/,""),se=(e,t)=>j(e[al])===j(t[al])||e.count>1&&ie(e)===ie(t),re=e=>e&&e[bE]&&e[ag]?e[bE]+cP+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const i=[],s=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)i[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,f=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,d=s[4*o+r%4],h=t+(0===o?n&f|~n&u:1===o?n&u|f&~u:2===o?n^f^u:f^(n|~u))+i[r]+a[e+l]|0
u=f,f=n,n=n+(h<<d|h>>>32-d)|0,t=c}r=r+t|0,o=o+n|0,l=l+f|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[a_](""))[a_]("")}(e[ag])[au](0,8):null
async function oe(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bL](String(n[cF]||"")),i=a&&JSON.parse(a[1])
if(!i?.[aS]||!i[ak])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const s=await z(game,aY)||{},r=e(s.wait||[])
for(const e of r)for(const t of i.needed_by?.[e]||[])r.add(t)
const o=e(),l=e()
for(const e of Object.values(s.conflicts||{})){for(const n of e[ak]||[]){const a=e.names?.[n]||t(i[ak])[a8](e=>i[ak][e][7]===n)
a&&(o.add(a),i[aS][a]||=[])}for(const t of e[bF]||[])l.add(t)}return{unplaced:o,places:l,wait:r,review:t(s[b1]||{}),local:s.local||[],uncertain:s.uncertain||[],passengers:s.passengers||{},instead:e(t(s.instead||{})),trails:i[aS],people:i[ak],at:s.at||{},off:e(s.off||[]),dead:s[bp]||{}}}const le=e=>{const t=e&&e[a6]
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[bL](String(t&&(t[bC]||t)||""))||[0,1])[1])}
function ce(e,t,n){if(e.unplaced?.has(t))return aA
const a=e[ak][t]?.[7],i=e[aS][t]||[],s=e.at[a]
if(e.passengers?.[a]?.[1]>(s?.[1]??-1))return aA
let r=s?.[0]||null
if(r?.[aj](a1)){const t=i[a8](e=>e[0]===s[1]&&e[2]===r);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(r=null)}for(const[t,a,o,l]of i)t>(s?.[1]??-1)&&a<=n&&(e.instead?.has(l)?r=aA:e.off.has(l)||e.wait?.has(l)?r?.[aj](a1)&&(r=aA):o[aj](a1)||(r=o))
return r}function fe(e,t,n,a){if(!a&&e[bp]?.[t])return b2
const i=ce(e,t,n)
if(i?.[aj](a1)){const t=i[au](5)
return!a&&!e[bp]?.[t]&&fe(e,t,n,1)||aA}return ci===i?(a||0)<2&&fe(e,"Luffy",n,(a||0)+1)||null:i}function ue(e,t,n,a){const i=[fe(e,t,n)]
if(a<=n)return i
const s=e[aS][t]||[],r=ci===e.at[e[ak][t]?.[7]]?.[0]||s[aw](e=>ci===e[2]),o=ce(e,t,n),l=o?.[aj](a1)?o[au](5):null,c=r||l?s[aq](r&&e[aS].Luffy||[],e[aS][l]||[]).sort((e,t)=>e[1]-t[1]):s
for(const[,s]of c)if(s>n&&s<=a){const n=fe(e,t,s)
i[ac](n)||i[aQ](n)}return i}function de(e,t,n){if(e[bF]?.size)for(const[a,i]of Object[bh](t))if(e[bF].has(me(a)))for(const[t]of i)fe(e,t,n)||(e.unplaced.add(t),e[aS][t]||=[])}const he=e=>(T(e,"Party")?.[bb]||[])[bq](e=>e[bh]||[]).map(e=>j(e.ref?.[al]))
function pe(e,t,n){const a=e[bM][a8](e=>e[aB]>t&&e[bG])
return{...a&&{next_draft:[a[ai],a.what_happens,a.choice,a.cliffhanger][ad](Boolean)[a_](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(bi===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.outcome?" Keep this witnessed outcome: "+n.outcome:"")+" Follow next_call."}}const me=e=>j(e).normalize("NFD")[ah](/[̀-ͯ]/g,"")[ah](/['’"]/g,"")[ah](/[^a-z0-9]+/g,cQ)[ah](/^-+|-+$/g,""),ge=e=>me(e)[av](cQ)[ad](e=>e[ab]>3).map(e=>e[ab]>4&&e.endsWith("s")?e[au](0,-1):e),we={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},ye=h(["legend","saga-boss","boss","crew"]),ke=/\b(infants?|baby|toddler|pets?|dogs?|puppy|cats?|parrots?|animals?|wolf|beasts?|bird|deceased|dead|corpse|ghost)\b/i,be=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face|nose)\b/i,Se=h("that this with from they them their what have will been into when where which there would about other".split(" "))
async function ve(game,e){const t=/```json\s*([\s\S]*?)```/[bL](await _e(game,"Script Data - People of "+e))
return t&&(s(t[1]).regions||{})}async function _e(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return f(t&&t[cF]||"")}async function xe(game){const e={},n={}
for(const t of["Index - Places 1","Index - Places 2"])for(const a of(await _e(game,t))[av]("\n")){if(!a[aj]("- place | "))continue
const t=a[au](2)[av](" | "),i=/^(.*) \[([^\]]*)\]$/[bL](t[1]||"")
if(!i)continue
const s=(t[6]||"")[av](";"),r=(t[3]||"")[av](cr),[o,l]=(t[2]||"")[av](";"),c={name:i[1],file:i[2],island:o||i[2],parent:l||null,region:s[0]||i[1],sea:we[r[0]]||null}
n[c[aO]]=c
for(const t of[c[aO],me(c[al]),...s[au](1).map(me)])t&&!e[t]&&(e[t]=c)}return{file:n,find:t=>{const n=f(t||"")[av](cP)[0],a=me(n[ah](/^the\s+/i,""))
return a&&(e[a]||e[me(n)])||null},all:t(n)}}const Ie=(e,t)=>{const n=String(e??"")[ah](/\s+/g,cr).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},$e=e=>String(e??"")[aR]()[ah](/ \(heard of\)$/,"")[ah](/[^a-z0-9]+/g,cQ)[ah](/^-+|-+$/g,"")
function Te(e,t){return!(!e||!t)&&(e[bk]?function(e,t){if(!e||!t)return!1
const n=t[ag]||t[aa],a=t[bE]||t[cs],i=t.$fileTypeSlug||t[af]
if(a2==typeof e){const i=e[av](cP)[0]
return i===a||i===n||i===t.$id}const s=e[aa]||e[ag]
return n&&s?n===s:e===t||!!a&&(e[cs]||e[bE])===a&&(!e[af]||!i||e[af]===i)}(e[bk],t):!!e[al]&&$e(e[al])===$e(a2==typeof t?t:t[ao]||t[al]))}function Ce(e,t,n,a={}){const i=(e[aG]||[])[a8](e=>Te(e,t)),s=e[ao]+bS+t[ao]+": "
if(!i)return s+"nothing: they have not met."
if(cR===i[a3]&&!(i.told||[])[ab]&&!(i[bx]||[])[ab]&&!(i.older||[])[ab])return s+"the name, from hearsay only."
const r=i.history||[],o=!(!i.bond&&!i.current)&&(!r[ab]||r[aw](e=>!/^\s*day\s*\d/i[aN](String(e)))),l=i.bond&&"New acquaintance"!==i.bond?i.bond:"",c=i.has_seen||[],f=i[bx]||[],u=i.older||[],d=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),h=e=>(l||o?[(l||"a bond")+(o?", from before the story: knows them well":"")]:[])[aq](i[cZ]?["knows them as "+String(i[cZ])[ah]("; real name: ",", real name ")]:[])[aq](c[ab]?["has seen: "+c[ad](t=>e||!/^move: /[aN](t)).map(d)[aq](e?[]:c[ad](e=>/^move: /[aN](e))[ab]?[c[ad](e=>/^move: /[aN](e))[ab]+" moves"]:[])[a_](cu)]:[])[aq]((i.told||[]).map(e=>"told "+e)),p=e=>$e((/^Day \d+, ([^:]*): /[bL](e)||[0,""])[1])
if(a.all)return s+(h(!0)[aq](u,f)[a_](cv)||ba)+br+(o?"":bN)
const m=n||300,g=$e(Ie(String(a[ai]||"")[av](cP)[0][ah](/:/g,""),30))
let w=h(!0);(s+w[a_](cv))[ab]>m&&(w=h(!1))
const y=Math.max(0,...f[aq](u).map(e=>Number((/^Day (\d+)/[bL](e)||[0,0])[1]))),k=[]
for(const e of u[au]().reverse())k[ab]<2&&g&&p(e)===g&&k[aQ](["Here before: ",e])
if(a.day&&y&&a.day-y>=5)for(const e of u[au]().reverse())k[ab]<2&&!k[aw](t=>t[1]===e)&&k[aQ](["Last time: ",e])
let b=(s+w[a_](cv))[ab],S=[],v=[]
const _=e=>b+e[ab]+2<=m,x=f[au]().reverse()
x[ab]&&(S[aQ](x[0]),b+=x[0][ab]+2)
for(const[e,t]of k){const n=e+t
_(n)&&(v[aQ](n),b+=n[ab]+2)}for(const e of x[au](1)){if(!_(e))break
S[aJ](e),b+=e[ab]+2}const I=S[ab]===f[ab]&&!u[ab]
return s+(w[aq](S,v)[a_](cv)||ba)+br+(o?"":I?bN:" Older memories exist.")}const Ne=e=>C(e)[ad](e=>e&&!e[ar]&&!e.of&&e[aO]&&[aK,cG][ac](e[aO][af]))
function Pe(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function je(e,t){return e?e.next?{...e,next:je(e.next,t)}:e[ai]&&t[ai]&&e[ai][al]!==t[ai][al]?{...e,next:t}:{...Pe(e,t),t:e.t,ok:e.ok||t.ok}:t}const Me=/parched|thirst|dehydrated|no water/i,Ee=e=>{const t=Number(String(e??"")[av]("/")[0].trim())
return Number.isFinite(t)?t:0}
function Fe(e,t,n,a,i,s){const{min:r,max:o,ceil:l,floor:c}=Math,f=3===t&&s.cook&&!i&&!a,u=Ee(e.hp),d=Ee(e[b3]),h=Ee(e[bT]),p=Ee(e[aT]),m=Ee(e.health_increment),g=Ee(e.stamina_increment)
let w=u,y=h,k=""
const b=e=>{k=k?k+cv+e:e}
if(i)k="thirst: rest restores nothing"
else if(4===t)w=a?u:d,y=a?r(p,h+l((p-h)/2)):p,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*m,c=a?l(e*g/2):e*g
w=r(d,u+i+(s[cj]&&!a&&e?m:0)),s[cj]&&!a&&e&&(k="treated by "+s[cj]+" (Field Medic): +1 Health Increment"),y=r(p,h+c),a&&(k="hungry: no Health, half Stamina"),n>0&&b("already recovered this scene")}if(f&&(y=p,b("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cw]||e[b4]||[])[aw](e=>e&&e[a7]&&(b5===e[a7][cs]||b5===e[a7][bE]||/^fast healing$/i[aN](String(e[a7][al]||e[a7][ao]||""))))&&w<d){const e=l(1.5*m)
w=r(d,w+e),b("Fast Healing +"+e+" Health")}if(w>u&&(e.flaw_files||[])[aw](e=>e&&"slow-healing"===e.key)){const e=c((w-u)/2)
b("Slow Healing: half the Health back (+"+e+", not +"+(w-u)+")"),w=u+e}return{hp0:u,st0:h,maxSt:p,newHp:w,newSt:y,note:k,fed:f}}const Re=e=>me(f(e||"")[av](cP)[0])[ah](/-battle-map$/,""),De=e=>e&&bp!==e.vital_status&&bp!==e[aL]
async function We(game,e,t,a,s,r){const c=d(P(game)||0),u=Ne(e).map(e=>e[al]),h=Re(a),p=await z(game,aC)||{},m=await Q(game,!0),g={...m[ch]}
let w=g[aZ]
const y=(p.all||p.who||[])[ad]((e,t,n)=>e&&n.indexOf(e)===t),k=null!=p[ai]&&p[ai]!==h,b=y[ab]&&(k||!u[ab])&&c-(p.since||0)>=4,S=w
for(;w&&(!w.who?.[ab]&&!w.facts?.[ab]||!w.ok&&(w.t||0)-(p.since||0)<4);)w=w.next||null
w&&!w.ok&&(w={...w,ok:!0}),b&&(w=je(w,{...p.record,who:y,t:c,ok:!0})),w?g[aZ]=w:delete g[aZ]
const v=null==p[ai]||k||!y[ab]&&u[ab]>0||b,_=v?{...p,place:h,who:u,all:u,since:c}:{...p,who:u,all:y[aq](u[ad](e=>!y[ac](e)))},x=p[bj],I=e[aD]||s?.jobs?.[ay]?.[ck]
I&&x&&!x[c$]&&(_[bj]={...x,away:!0}),I||!e[ai]||aP!==e[ai][aO]?.[af]||x&&!x[c$]&&x[ai]===a||(_[bj]={place:a,turn:c})
const $=function(e){const t=(e[ak]||[])[ad](e=>!e[b6]||b7!==e[b6].how)
return{place:e[ai]&&{name:e[ai][al],file:e[ai][aO]||null},time:e[a6],present:t.map(e=>e[al]),who:t[ad](e=>!e[ar]&&e[aO]&&[aK,cG][ac](e[aO][af])).map(e=>e[al]),facts:[]}}(e),C=p.record,N=C?.[ai],E=$[ai]?.[aO],F=Re(N?.[al])===h,R=N?.[aO]
if(E?.[aa]&&E[aa]===R?.[aa]?$[ai][aO]=R:F&&R&&!E&&($[ai]=N),_.record=(!v||null==p[ai]&&F)&&C?Pe(C,$):$,_.recovery=await async function(game,e,t,a,i,s,r,c,u,d,h){const p=a.recovery,m=c?.jobs||{},g=c?.[bi]?.now||{}
if(p?.hold||m[cq]?.pending)return p||null
const w=e[ai]
if(!w?.[al]||Z(Y(e))[aw](e=>j(e.ref?.[al])===j(w[al]))||e[aD]||ee(e)||qe[aN](w[al])||/(^Battleground$| Battle Map$)/i[aN](w[al])||u.sea||u[am]||c?.[ch]?.[ax]||e[aX][aw](e=>[aH,bH][ac](e[al]))||m[aE]||[cx,b8][aw](e=>m[e]&&h-(m[e].n||0)<=2)||g[az]||g.on||g.close||g.next)return null
const y=t[ag],k=function(e,t){const n=(a=T(e,"Party"),(a?.[bb]||[])[ad](e=>cY===e.kind&&"Player faction"!==e[bC])[bq](e=>e[bh]||[])).map(e=>e.ref)
var a
const i=new Map
for(const a of e[ak])a.of||a.out||bf===a[bI]||b7===a[b6]?.how||(a[ar]?i.set(t[ag],a[aO]):aK===a[aO]?.[af]&&a[aO][aa]&&(cS===a[bI]||n[aw](e=>e?.[aa]?e[aa]===a[aO][aa]:j(e?.[al])===j(a[al])))&&i.set(a[aO][aa],a[aO]))
return i}(e,t),b=[...k.keys()]
if(!k.has(y))return null
const S={since:!r&&p?p.since:h,crew:b},v=p&&h-o(a.since,p.since)>=4,_=!a.who?.[ab]&&c?.[ch]?.[aZ]?.[ai]?.[al]===a.record?.[ai]?.[al]
if(v&&!_&&(i||s&&a.who?.[ab])&&p[ci][ac](y)){const t=[y,...p[ci][ad](e=>e!==y&&k.has(e))]
S.paid={t:h,time:e[a6],ids:[],due:t}}else p?.paid&&(p.paid.t===h||p.paid.due[ab]||!r&&p.paid[a6]===e[a6])&&(S.paid=p.paid)
return S.paid?.due[ab]&&!u.met&&await async function(game,e,t,a,i,s){const r=e[ag],c=a.due[ad](e=>t.has(e)),u=c[au](0,6)
a.due=c[au](u[ab])
const d=u[ad](e=>e!==r).map(e=>t.get(e)),h=(u[ac](r)?[e]:[])[aq](d[ab]?await game.files("Character").getMany(d):[])[ad](De)
a[cj]||(a[cj]=h[a8](e=>((e,t)=>(e.skill_files||[])[aw](e=>e&&e.key===t)||(e[cw]||e[b4]||[])[aw](e=>e&&e[a7]&&(e[a7][cs]===t||e[a7][bE]===t)))(e,"field-medic"))?.[ao]||null,a[cj]&&a.due[aQ](...n(a.extra||{})))
const p=[],m=s.Wounded&&(s.Wounded={...s.Wounded})
for(const e of h){const t=e[ag],n=(e.conditions||[]).map(f),i=t=>Fe(e,1,0,n[aw](e=>/hungry|no food|^starving$/i[aN](e)),n[aw](e=>Me[aN](e)),{medic:t})
let{hp0:s,st0:r,newHp:c,newSt:u}=i(a[cj])
if(a.extra?.[t])c=l(Ee(e[b3]),s+a.extra[t]),u=r
else if(a.ids[aQ](t),!a[cj]&&a.due[ab]){const e=i(!0).newHp-c
e>0&&((a.extra||={})[t]=e)}const d={}
c>s&&(d.hp=c),u>r&&(d[bT]=u),null==d.hp&&null==d[bT]||(await e[b0](d),p[aQ](e[ao]+" +"+o(0,c-s)+" Health, +"+o(0,u-r)+" Stamina")),m&&t in m&&(c>=e[b3]&&u>=e[aT]?delete m[t]:m[t]=a[a6]||null)}a.due[ab]||delete a.extra,p[ab]&&(i[c_]=p)}(game,t,k,S.paid,u,d),S}(game,e,t,p,k,b,v,s,r,g,c),w===S&&i(_)===i(g[aC])||await m[b0]({marks:{...g,"Scene cast":_}}),!w)return null
const D=w.who[a_](cu)||t[ao],W=["Place: "+(w[ai]&&w[ai][al]||a||aA),"Present: "+(w.present||[t[ao],...w.who])[a_](cu),...w.facts||[]],L="The scene with "+M(D,46)+" is over: run Meet with scene as scene_call shows."
return{end:w,step:A(L,"Meet with scene for the finished scene in scene_call"),how:"Finished scene. "+W[a_](cy)+". If a bond changed (incl. companion-to-companion), send a, b, change, why, current to Meet (b_change: none if only a changed). Use place_saw for public events. Else use scene {nothing: true}."}}const Le=e=>Number.isSafeInteger(e)&&e>=0
function Ae(e){const t=e?.[bC]??e,n=a2==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bL](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][aR]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return Le(i)?i:null}const qe=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,Oe=["Sea","Battle Map","Ship"]
async function He(game,e,t,n){if(!e||aP!==e[af])return!1
if(n[aw](e=>e&&me(e)===me(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!Oe[ac](t.type)}catch(e){if(e&&an===e.code)throw e
return!1}}const Be=(e,t)=>{const[n,a]=f(e||"")[av](bJ)
return n===f(t)&&d(a)||0},Ke=(e=" to bring the voyage up to date.")=>A(aI+S+e,S)
async function Ve(game,e,t){if(!e?.[aa]||!t)return!1
try{const n=bw===e[af]?(await game.files("Ship Compartment").get(e))?.ship?.referenceId:e[aa]
return!!n&&n===(await game.files("Ship").get(t))?.$referenceId}catch(e){return w(e,1),!1}}function Qe(e,t){const n=e?.chart,a=t[ai]?.[aO]
return!(t[aD]||aP!==a?.[af]||!a[aa])&&(n?!n.deck&&t[ai][al]===n[al]&&(n.ref?n.ref===a[aa]:n.id===re({$slug:me(n[al]),$referenceId:a[aa]})):qe[aN](t[ai][al]))}let Ue={}
const Je={marine:["marines","a Marine","Marines and Government officials salute and"+H,"Marines and officials"+H],revolutionary:["revolutionary-army","a Revolutionary, in secret","Revolutionaries are comrades; Marines, officials and Cipher Pol arrest or attack them if known."],"cipher-pol":["cipher-pol","a Cipher Pol agent, in secret","Officials obey the badge; pirates, criminals and Revolutionaries are targets."],civilian:["","a civilian","Marines and townsfolk treat them as a citizen until they break the law."],pirate:["","","","Its crew are crewmates; Marines hunt them with that crew; rival crews are foes."]},ze=(e,t,n)=>e[c0][t+1]?"Merit "+(n||0)+b9+(e[c0][t+1][5]||0)+" for "+e[c0][t+1][0]:"The top of the ladder",Ge={marine:["the Marines",_+"deserted the Marines: no rank. Marines arrest them on sight and a bounty can follow."],"cipher-pol":["Cipher Pol",_+"is rogue Cipher Pol: no rank. Cipher Pol and Marines hunt them; a bounty can follow."],revolutionary:["the Revolutionary Army",_+"was cast out of the Revolutionary Army: no rank. Its cells are closed to them; the Government still hunts them."]}
const Xe=["valor-skill","valor-flaw","technique"],Ye=["effective_skills","effective_flaws","technique_entries","technique_files","kit_files","innate","race_mods"],Ze=["skill_grants","ego_major_grants","technique_grants","wielder_techniques","ego_techniques"],et={slug:"world-clock",referenceId:"01a20862-791c-759e-bdbf-fef7646a4462",fileTypeSlug:"world-clock"}
function tt(e,t,n){if(e&&bl==typeof e&&!(n>6))if(Array.isArray(e))for(const a of e)tt(a,t,n+1)
else if(!t(e))for(const a in e)tt(e[a],t,n+1)}function nt(e,t,n){const a=new Set,i=new Map,s=e=>{for(const t of[][aq](e||[]))t&&bl==typeof t&&t[aa]&&a.add(t[aa])}
for(const[t,n]of[[b4,a7],["flaws","flaw"],[cz,a4]])for(const a of e[t]||[])s(a?.[n])
const r=e=>!(!e[aa]||!Xe[ac](e[af])||(a.has(e[aa])||i.has(e[aa])||i.set(e[aa],{slug:e[cs],referenceId:e[aa],fileTypeSlug:e[af]}),0))
for(const t of Ye)tt(e[t],r,0)
for(const e of t||[])if(e)for(const t of Ze)tt(e[t],r,0)
for(const e of n||[])e&&tt(e.skill_grants,r,0)
const o=[...i.values()].sort((e,t)=>e[af]+e[cs]<t[af]+t[cs]?-1:1)
return null!=e.profile?.birth_year&&o[aQ]({...et}),o}const at=e=>(e.inventory||[]).map(e=>e?.item)[ad](Boolean),it=e=>{const t=[]
for(const n of e||[])if(n)for(const e of Ze[au](2))tt(n[e],e=>e[aa]&&a4===e[af]&&(t[aQ](e),!0),0)
return t},st=e=>(e||[]).map(e=>e?.[aa]||e?.[cs]||e||"").sort()[a_](","),rt={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Run first every reply. Follow its first step.",beforeNarrationTrigger:"Every reply: run it first, before you write.",afterNarrationTrigger:"A reply was just told.",visibility:"gm",input:{},async run(W,{game}){const H=p()
let V=await game.currentState.get()
const X=["Now","Then","Around","Also around","Moon","Side"],ie=(...e)=>game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:e[bq]((e,t)=>e||t<2?[{kind:a9,label:X[t],text:e}]:[])}}})
let we=null,Ie=!1
const $e=!!T(V,aH),Pe=e=>z(game,e),je=(e,t)=>G(game,e,t),Me=await Q(game,!1),Ee=Me?.[bi]?.now||{},Fe=async(e,t=I)=>(await ie(t),{tell_them:e,next_call:t})
if(Ee.close)return Fe("The last fight's wrap-up is waiting (XP, loot, what people saw). Run Fight: it finishes that and starts no new fight.")
if(Ee.on&&!$e){const e="Run Fight with break_off set to why the fight stopped, in one line."
return Fe("The fight was never closed. "+e,e)}if($e&&null!=Ee.wait)return Fe(I)
const De=$e?{}:Me?.jobs||{},Oe=De[cx],Xe=V[ai]?.[aO]?.[aa],Ye=P(game)||0
if(Oe&&Ye-(Oe.n||0)<=2&&Xe&&Xe===Oe.to)return Fe("The fight at "+Oe[al]+" has not started. "+I+" It brings the fighters along and starts the fight.")
const Ze=De[b8]
if(Ze?.c&&Ye-(Ze.n||0)<=2&&(Xe===Ze.at||Xe===Ze.back))return Fe("The fight is over but nobody is back in "+Ze[al]+" yet. "+I+" It "+(Xe===Ze.at?"gives the update() that goes back.":"brings everyone back onto their squares."))
const et=De[aE]
if(et?.f?.[ab]&&et.r?.[ab]){if(function(e,t,n){if(!(n>=t.n&&n-t.n<=2))return!1
const a=t.f.map(t=>e[ak][a8](e=>se(t,e))),i=function(e,t){return t.map(t=>JSON[bD]([ae(e),e[a6],e.purpose,e[ak][ad](e=>se(t,e)).map(e=>[e[al],(e[aO]||e.of)?.[aa],e[bI],!!e[ar],b7===e[b6]?.how]).sort()]))}(e,t.f)
return a.every((e,n)=>e?!(e.out||!((ne(e)??1)>0)||e[b6]&&"sensed"!==e[b6].how||t.stamp&&t.stamp[n]!==i[n]):void 0)&&a[aw](e=>e[ar])&&a[aw](e=>!e[ar]&&bf===e[bI])&&(t.stamp||t.r.every(e=>a[aw](t=>t[al]===e[al]&&(t[ar]?cS:t[bI])===e[bI])))}(V,et,Ye))return Fe($)
await(game=>J(game,"jobs",aE,null))(game)}const tt=await async function(game,e){const t=e[ak][a8](e=>e[ar]),n=rt[t?.[aO]?.[aa]]
if(!n||e[aD]||e[aX][aw](e=>aH===e[al]))return null
const[a,i,s,r="Location"]=n,o=(t,n)=>e[aX][a8](e=>e[al]===t)?.[bb][a8](e=>e[bC]===n),l="Set the opening in "+a+ca+i+cb+s+aF,c=o(cT,"Now")?.[a9],f="Place "+t[al]+ca+i+" in "+a+aF,u=c===l||c===f,d="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[ai]?.[aO]?.[aa]
if(!u&&(game.currentTurn>1||!o(a$,cA)?.items?.[aw](e=>"Decide what to do about the trouble in front of you."===e[a9]&&(!e.state||"open"===e.state))))return null
if("Not set"!==o(a$,aW)?.[a9]||bm!==o(bO,cU)?.[a9]||"Not established"!==o(bz,"Event")?.[a9])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[ai]?.[aO]?.[aa]!==h[ag]
if(p&&!d)return null
const m=e[ak][a8](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[aO]?.[aa]),g=cV===s?null:await game.files("Character").get(s)
if(!g&&cV!==s)return{tell_them:"Find the original Character file for "+s+" before opening at "+a+br}
const w=e[ak][aw](e=>g?e[aO]?.[aa]===g[ag]:e[al]===s),y=!p&&!m&&w
if(y&&(t.area===i||c===f||!t.area&&!e.map&&u))return null
const k=[],b=(e,t,n)=>k[aQ]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",ak,m[al]),p&&b("set",ai,re(h)),!p&&w||b("add",ak,{...g?{id:re(g)}:{name:s,what:"A deckhand on a moored pirate launch"},position:i,how:"here",side:"Rika"===s?cS:"neutral"}),(p||t.area!==i)&&b("set","people["+t[al]+"].position",i)
const S=y?f:l
return c!==S&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:[{kind:a9,label:"Now",text:S}]}}}),{tell_them:"Open in "+a+ca+i+cb+s+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[bD]({edits:k})+")"}}(game,V)
if(tt)return tt
if(!$e&&await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ai]?.[aO]?.[aa]&&(await z(game,bP)||"High Noon — Corrida Colosseum Combat Crucible"===e[a6])}(game,V)){const e=V[ak][a8](e=>e[ar])
if(!e)return{tell_them:"No player character has joined yet. "+x+br,next_call:null}
await Pe(bP)||await je(bP,!0)
const t=Ee[az],n=t?$:'For a duel, run Fight with fighters: [{"name":"<exact scene name>"}]. Fight sets sides. Ask who to face if unset.'
await ie(n)
const a=t?"":" If absent, add them to Arena Floor with update() first."
return{player_voice:D({$name:e[al]}),tell_them:"Corrida Combat Trials. Skip the calendar and season. "+n+a,next_call:t?I:null}}if(!$e&&(V[ak][aw](e=>!(e[ar]||e[aO]||e.of||e.out))||await Pe("Promoted"))){Ie=!0
try{const e=await scripts.meet({extras:!0})
we=e[aU]?e[aU]:null,V=await game.currentState.get()}catch(e){if(e?.code)throw e}}const ot={met:Ie,start:H},lt=await async function(game,a,s={}){const r=[],o=(e,t)=>r[aQ](A(e,t)),l=(e,t)=>G(game,e,t),c=P(game),m=a[aX]||[],w=e=>T(a,e),_=a[aD],$=a[a6],F=await game.playerCharacter()
if(s.pc=F,!F)return[A("No player character has joined yet: greet the player and wait.")]
const D=F[ao],W=w(aH)
s[bi]=!!W
const H=W?.[bb]?.[a8](e=>"order"===e.kind),V=W?null:await Q(game,!1),U=V?.[ch]||{},J=V?.jobs||{},X=J[ay],ie=U[ax]&&X,se=!ie&&w(bO),re=R(se,cU),ce=R(se,bn),ue=n(U[aY]?.[bp]||{})
s[bp]=h(ue.map(me))
const ge=/^No season planned/i[aN](re),we=ie||W||ge?null:await async function(game,e,t){const n=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a8](e=>a$===e[al])||{})[bb]||[],i=n&&n[al]?n[al]:String((a[a8](e=>aW===e[bC])||{})[a9]||"").trim()
return!i||/^not set$/i[aN](i)?null:game.files("Arc").get(i)}(game,t,e)
return n&&"active"===n[a3]?n:null}(game,m,U),ye=w(a$),ke=E(ye,"Current Arc & Adventure")
if(we&&a9===ke?.kind){const{name:e,...t}=ye,n=t[bb][ad](e=>e!==ke)
await game.currentState.update({trackers:{"Quest log":{...t,fields:n}}})}const be=J["Sail plan"],Se=E(w(bs),"Plan")?.[a9],_e=F.scene_state?.card_marks||[],Ie=!_&&Se&&_e[a8](e=>e[aj]("sail:"+Se+bJ)),$e=a[ai]?.[aO],Te=ee(a),Ce=ie&&Te&&await Ve(game,$e,X.ship),Ne=V?.[bi]?.now,Pe=w(bH),je=Ne?.[az]||Ne?.next,Me=!U.Defeat?.[b2]&&U.Defeat,Ee=function(game,e,n,a,i){const s=n[cc]
if(a||=n["Sea offer"],a?.key&&a.key!==s?.key&&!(s?.[cB]>a[cB])&&e[ac]("wu:"+a.key+":yes"))return a
const[r,o]=f(n["World offer"]||"")[av](bJ),l=[{turn:i?.offered||0,key:i?.key},...t(n["World departures"]||{}),{turn:d(r),key:"after "+o+" at turn "+r}].sort((e,t)=>t[cB]-e[cB])[0]
if(!l[cB]||s?.key===l.key||s?.[cB]>l[cB]||l.key?.[aj]("season:"))return!1
const c="wu:"+l.key+":"
return e[ac](c+"yes")?l:P(game)<=l[cB]+2&&!e[ac](c+"no")}(game,_e,U,J[cc]||U["Defeat update"],Me)
if(Me&&(!Me.key||Ee?.key===Me.key))return[Oe(Me.ready&&Ee?.key)]
if(Me?.offered===c&&!0===Ee)return[q("Wait for the World Update choice.")]
const Fe=W||(ie||Ie)&&(je||Pe||C(a)[aw](e=>bf===e[bI]&&!e.out))||ie&&(Te&&!Ce||null!=X.stopped||X.manual?.stop),De=ie&&!Fe&&Qe(X,a)
if((ie||Ie)&&!Fe){const e=Ae($)
if(null==e&&De&&U[bU]!==c)return await l(bU,c),[Ke(" to board. Ask for Day N, HH:MM if unknown.")]
if(ie&&null!=e&&!Le(X[az]))return[q("Ask when this leg began. Wait for the answer. Run "+S+" and departed Day N, HH:MM.")]
if(null==e||ie&&e<X[az])return[q("Wait for the current Day N, HH:MM. Ask if unknown. Set it.")]}if(!Fe&&!_){if(X?.manual&&_e[aw](e=>e[aj]("watch:")))return[Ke(" for the chosen heading.")]
if(Ie){const e=Ie.endsWith("|hand")?"will steer by hand":"confirmed the Set sail card",t="Sail with cast_off true"
return[A("The player "+e+": run "+t+" alone. Follow its next_call first.",t)]}if(Ce&&X[bg]?.onDeck&&!X[ck]&&Se){if(U[aY]?.sail===Se)return[Ke()]
const e="Next Canon Event with leaving true"
return[A(aI+e+". Leave travel unset.",e)]}if(!(U[ax]||Pe||je||Ee||U[bV])){const e=(await game.messages()).at(-1)
if("player"===e?.role&&e[cB]>=c-1&&e[aK]===D&&/\b(set sail|cast off|weigh anchor|sailing card|plot (?:a|our|my|the) (?:next )?(?:course|leg)|push (?:the|my|our) (?:boat|ship|skiff|raft) off|push off (?:from )?the (?:pier|dock))\b/i[aN](e[a9])&&!/\b(don['’]t|not|never|won['’]t)\b/i[aN](e[a9])){const e="Sail with "+(be?"cast_off":"plan")+" true"
return[q(be?aI+e+cy+x+br:aI+e+". Add only a named destination. "+x+br,e)]}}}function Oe(e,t){if(je||J[aE])return A(I,bK)
const n=J[cq]?.pending
if(n){const e="Rest and Recover with pause_id: "+i(n[0])
return A(aI+e+br,e)}if(Pe||U[aC]?.recovery?.hold)return A((Pe?"After the Challenge, when safe,":"When safe,")+" run Rest and Recover with pause breather.")
if(!e){if(Me.ready||Me.chosen)return A(aI+v+"no input to finish the aftermath.",v+"no input")
const e=v+"defeat_id "+i(Me.id)+", victor their full name and defeat capture, leave or kill"
return A(aI+e+". Decide for "+Me.winners.map(e=>e[al])[a_](cu)+" by motive and opportunity. Leave the player's words and actions to them.",e)}const a=v+"update_key "+e
return A((t?"The player pressed Yes on the finale's update. ":"")+aI+a+" until it says done.",a)}const Je=e=>[A((e?"The finale":"Every episode")+" is played. Run "+v+"season true: it closes the season and offers its card."+(e?" Stop at the choice.":""),v+"season true")],ze=U[bV]
if(!W&&ze){if(!ze.closed||null==ze.offered)return Je(!0)
const e="finale:"+ze.update_key+":",t=A("Open the next season with Plan Season new_arc true.",k)
if(!ze.done&&!_e[ac](e+"no"))return _e[ac](e+"yes")?[Oe(ze.update_key,!0)]:[q("The finale's World Update card is ready. "+x+"'s choice.")]
if(!ie)return[t]}if(we?.[bM]?.[ab]&&we[bM].every(e=>cd===e[a3]))return Je(!1)
const Ge=(e=>e?.[bM]?.[a8](e=>e&&cd!==e[a3])||null)(we),Xe=Ge?.[ai]||we?.[aP]?.[cs],Ye=_&&!a[ai],Ze=N(a)||"",et=Xe&&(Ye||Ze&&me(Xe)!==me(Ze))?await xe(game):null
s.atlas=et
const tt=et?.[a8](Xe)||et?.[a8](we?.[aP]?.[cs])
let nt=et?.[a8](Ze)
Ze&&(nt||Xe&&me(Xe)===me(Ze))?Te||U[aM]===Ze||await l(aM,Ze):tt&&!Ye&&U[aM]&&(nt=et[a8](U[aM]))
const at=tt&&(Ye||nt&&tt.island!==nt.island&&me(tt[bc])!==me(nt[bc]))
if(W){const e=H?.current,t=function(e,t){const n=e=>t[aw](t=>j(e[al])===j(t[al])||j(e[al])[aj](j(t[al])+cr)),a=e=>!e[aO]&&e.of&&(e.of[aa]||e.of[al]),i=e[ak][ad](n).map(a)[ad](Boolean)
return e=>n(e)||i[ac](a(e))}(a,H?.[bh]||[]),n=C(a)[ad](e=>bf===e[bI]&&t(e)),i=H&&n.every(e=>e.out||(ne(e)??1)<=0)&&(n[0]||(await async function(game,e,t){const n=await z(game,"Cleared Flunkies")
return n?.[ai]===ae(e)&&n[bi]===(e=>e?.[bb][a8](e=>"Fight ID"===e[bC])?.[a9]||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,a,W))[aw](e=>bf===e[bI])),s="A fight is running",r=", round "+(H?.round||1)
i?o(s+" and no foe stands: run Fight to close it.",bK):_e[aw](e=>e[aj]("act:"))?o("Run Fight with {}. The player's choices are saved.",bK):j(e)===j(D)&&F.hp>0&&!C(a)[aw](e=>e[ar]&&e.out)?o(s+r+", and it is "+D+"'s turn: run Fight first when their press said so, else hand the turn to them (Player's combat turn: the card)."):o(s+r+": run Fight.",bK)}const it=F[aV]||[],st=e=>it[aw](t=>t?.kind===e),rt="draft"===F[cH],ot=F.level||1,lt="Upgrade Kit with who "+D,ct=" with character "+D,ft="Spend Points"+ct,ut="Build Technique"+ct,dt=(e,t,n="")=>q(D+e+": run "+t+n+" and say in one line that the card is ready.",t),ht=st(az),pt=F.creation_start_location,mt=pt?.[aa]||pt?.[cs]?pt:null,gt=st("build"),wt=F.technique_view?.[aw](e=>bx===e?.grant_source&&j(e[al])[aj](j(D)+":")),yt=!gt&&(F[bI]||ot<=1&&!mt),kt=F.points||{},bt=kt[a7]?.remaining||0,St=!wt&&kt[a4]?.remaining>0,vt=!gt&&!ht&&!wt,_t="quick"===F[c1],xt=F[bI]&&ot>1&&kt.attribute?.remaining>0&&!st("start-level"),It=!gt||!ht||St||xt
if(!W&&!gt&&st("own-kit")&&!st(bW))return r[aQ](dt(" builds their own Kit first",lt)),r
if(_t&&It&&!W)return o(D+" chose Quick Start when they were made: run Quick Start.","Quick Start"),r
const $t=bt>0||yt&&F[bI]
if($t&&vt&&(rt||yt)&&"guided"!==F[c1])return r[aQ]({...q("Ask: Quick Start or step by step? Quick, or they asked for a fast setup: run Quick Start. Step by step: run "+ft+br),card:1}),r
$t&&(rt||yt)?r[aQ](dt(bt>0?cC+bt+" Skill Points to spend":" has not chosen Skills and Flaws yet",ft)):rt&&r[aQ](q(D+"'s sheet is a draft: show the build and wait for the player to accept it."))
const Tt=re&&!ge,Ct=R(ye,aW).trim(),Nt=/^not set$/i[aN](Ct)&&bm===re,Pt=g(F.kit_points)?F.kit_points:3,jt=f(U[cI]||"")[av](bJ),Mt=f(F.$id||D),Et=f(c||0),Ft=jt[0]===Mt&&d(jt[2])||0,Rt=Ft>0&&jt[1]===Et,Dt=!W&&St&&Pt>0&&(Rt||Ft<3)&&ht&&!st("kit-start")&&!st(bW)
let Wt=!1
const Lt=w(bz),At=R(Lt,"Event").trim(),qt=!At||/^Not established$/i[aN](At),Ot=!ht&&(gt||!mt&&["ready","draft"][ac](F[cH]))
if(!W&&!ie&&!Tt&&(Nt||(!Ct||/^not set$/i[aN](Ct))&&qt)&&(ot<=1||gt||rt)){const e=mt?f(mt[cs]||"")[av](cQ)[ad](u).map(e=>e[0].toUpperCase()+e[au](1))[a_](cr):""
if(Ot)Wt=!0,r[aQ](dt(" has not chosen where the story starts",ft+" and start true",","))
else if($e?.[aa]&&mt?.[aa]&&$e[aa]!==mt[aa]){Wt=!0
const t=Dt?lt:St?ut:qt?b:Nt?k:null
o("The story starts in "+e+": set place to "+e+" with update(), with only "+D+" there."+(t?" Then run "+t+br:""),t)}}if(s.busy=Wt||rt||(ot<=1||F[bI])&&!gt,!Wt&&Dt)return Rt?(o(D+"'s Kit card is open: play on from where the story stood."),r):(r[aQ](Ft?A(D+" still has "+Pt+cl+O):dt(cC+Pt+cl,lt)),await l(cI,Mt+bJ+Et+bJ+(Ft+1)),r)
if(!Wt&&St&&(Wt=!0,o(D+" has no move of their own yet: run "+ut+br,ut)),!W&&!Wt&&gt&&ht&&xt&&(Wt=!0,r[aQ](dt(" starts at level "+F.level+" with points to spend","apply-level"+ct+" and spend true",","))),W||Wt||s.busy||!qt||o("The canon clock is not set: run "+b+br,b),W||Wt||(Nt?o("No season is planned: run "+k+" and follow its next_call.",k):/^Skeleton:/[aN](re)&&o("The season is rolled but not written: run "+y+", then write the season and episodes it asks for in one call.",y)),!W){const e=$e
if(ie&&!Fe){const t=Ce&&Ae($)>=X[az]+60*X.hours,n=t?await async function(game,e,t){const n=Ae(t)
if(!e||!e.ship||null!==n&&null!=e[az]&&(n-e[az])/60<e.hours-.5)return null
let a=null
try{const t=await game.files("Ship").get(e.ship)
a=t&&(await t.relations()).inside}catch(e){if([an,cO,b_][ac](e&&e.code))throw e
return null}return a&&a[ao]&&a[ag]!==e.berth&&![e.port,e.from][aw](e=>e&&me(e)===me(a[ao]))&&await He(game,{referenceId:a[ag],slug:a[bE],fileTypeSlug:aP},a[ao],[e[c2],e[bX],e.goal?.[al]])?a:null}(game,X,$):null,o=n?{...a,place:{name:n[ao]}}:a
if(t&&(s.dock=n?i({$name:n[ao],$referenceId:n[ag],$slug:n[bE]}):"none"),function(e,t,n){const a=Ae(t[a6]),i=(a-e[az])/60,s=t[ai],r=!(!s||n||t[aD]||qe[aN](s[al]))
return e[bg]&&!e.left?!r||i>=6||[e[c2],e.goal?.[al],e[bX]][aw](e=>e&&me(e)===me(s[al])):r&&!Qe(e,t)||i>=e.hours||null!=e.rationDays&&(e=>Math.floor((e+24-12)/24))((a-(e.rationStart??e[az]))/60)>e.rationDays}(X,o,(Te||!e&&(!X[bg]||X.left))&&!n)){const t=!!o[ai]&&!_&&!qe[aN](o[ai][al])&&(!!n||await He(game,e,o[ai][al],[X[c2],X[bX],X.goal?.[al]])),a=me(o[ai]?.[al])+bJ+X[az]+bJ+($||"")
t?U[ap]===a||be&&!be.accepted&&be[a6]===$&&Se===be.id||(Be(U[a0],X[az])<3?s[am]=a:U[ap]===X[az]+cJ||r[0]?.[bA]||(await l(ap,X[az]+cJ),r[aJ](A("The voyage stays open: Sail failed 3 times to end it. To sail on, run Sail with plan true for a new voyage.")))):r[aQ](Ke())}}else!Fe&&U[ax]&&r[aQ](Ke())
const t=f(U[cf]||"")
if(t&&!Fe){const[n,a,i]=t[av](bJ)
if(s[am]&&s.dock&&"none"!==s.dock);else if(ie?Ce&&X.ship===n:e?Te&&await Ve(game,e,n):j(Ze)===j(n)){ie||o("When "+n+" reaches "+(a||"land")+", set place to "+(a||"the island")+cb+n+" as the ride: it carries the ship to its dock.")
const e=L($).day;/\bday\s+\d+/i[aN](f($||""))&&/^\d+$/[aN](i||"")&&e>d(i)&&(s.sea=!0)}else _||ie||await l(cf,null)}!Fe&&U["Sheets due"]&&(s.sea=!0)
const n=Ze,c=U["Dossier given"],h=e=>me(f(e||"")[av](cP)[0])
if(!s.busy){s.end=await We(game,a,F,n,V,s)
const e=Ge?.[bG]&&!at?await async function(game,e){const t=M(R(e,cg),50)[ah](/\|/g,"/")
if(!t)return 0
const n=f(await z(game,bY)||"")[av](bJ),a=f(P(game)||0),i=n[0]!==t?1:n[2]===a?d(n[1])||1:(d(n[1])||0)+1
return n[0]===t&&n[1]===f(i)&&n[2]===a||await G(game,bY,t+bJ+i+bJ+a),i}(game,se):0
s[b1]=await async function(game,e,t,n,a,i,s){if(!e||!t?.[bG])return null
const r=a?.arc===e[ao]&&a.episode===t[aB]?a:null
if(r&&!r.handled)return{...r,...pe(e,t[aB],r)}
const o=d(i?.t||P(game)||0)
if(a?.arc===e[ao]&&o<=a[cB]||!i&&(!(s>=10)||r))return null
const l={arc:e[ao],episode:t[aB],turn:o,place:i?.[ai]?.[al]||N(n)||"At sea",source:i?"scene":"watch"}
return await G(game,bQ,l),{...l,...pe(e,t[aB])}}(game,we,Ge,a,U[bQ],s.end?.end,e),s[b1]&&o("Check episode "+Ge[aB]+" against what actually played. Run Plan Season with check as shown in episode_check.","Plan Season with check as shown in episode_check")}ie||!n||Wt||h(c)===h(n)||o("The scene is in "+n+" and has had no dossier: run "+K(n)+br,K(n))
const p=[F[ag],F.$id,F[bE]][ad](u),m=e=>!!e&&(a2==typeof e?p[ac](e)||j(e)===j(D):p[ac](e[aa])||p[ac](e.$id)||p[ac](e[cs])||j(e[ao])===j(D))
if((F[aG]||[])[aw](e=>e&&m(e[bk]))&&o(D+"'s sheet has a relationships row for "+D+": remove that row with update(). Bonds are written by Meet with scene."),s.end&&r[aQ](s.end.step),g(F.experience)&&g(F[bu])&&F[bu]>0&&F.experience>=F[bu]&&(F.level||1)<30&&r[aQ]({...q(D+" has earned a level: say so in one line of table talk and offer to spend a turn on it. apply-level opens when they agree."),card:1}),Pt>=3&&U[cK]!==f(Pt)&&r[ab]<2&&!r[aw](e=>e?.card||/^(Spend Points|Upgrade Kit|Build Technique|apply-level|Quick Start)/[aN](e?.[cW]||""))&&(o(D+cC+Pt+" Kit points for their own Kit"+O),await l(cK,f(Pt))),Tt&&!/^Skeleton:/i[aN](re)){const e=(e=>(e?.[bM]||[])[ad](e=>!1===e?.[bG]&&cd!==e[a3]).map(e=>e[aB]))(we)
!1===Ge?.[bG]||/Not written yet/[aN](ce)?o("This episode is not written out: run "+y+" and write the current episode from the last outcome before play.",y):e[ab]&&o(e[ab]+" episode"+(e[ab]>1?"s":"")+" of the season "+(e[ab]>1?"are":"is")+" not written: at the next quiet moment run "+y+" and write them in one call.",y)}}Fe||s.busy||s.sea||s[am]||!(r[ab]<2)||r[aw](e=>e[cW]||e[bA]||e.card)||X?.[bg]||!await async function(game,e){return!(!e||e.n>3)&&(e[cB]===game.currentTurn||(await G(game,cm,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,U[cm])||r[aJ](Ke(" alone: it takes the ship's record out of her old port."))
const Ht=!(W||qt||s.busy||s.met||s.end||s[b1]||s.sea||s[am]||r[aw](e=>e[cW]||e.card||e[bA]))
if(Ht&&Ee?.key&&(!Fe||Pe||je))return[Oe(Ee.key)]
if(Ht&&!Ee&&!Pe&&!e(J)[aw](te)){const e=Ce&&!Fe&&X[ck]&&(!X.chart||X.resume)&&!_
e&&r[aJ](Ke())
const t=ie&&!Fe&&!e&&X[ck]&&!X[bg]&&await scripts.sailPlan({by:"continue",ship:X.ship,turn:c})
t?.[a6]&&(s[a6]=t[a6])
const n=s[a6]?{...a,time:s[a6]}:a,i=U["Other ships"]?.due
Le(i)&&!Fe&&!e&&p()-s[az]<1300&&i<Ae(n[a6])&&await scripts.otherShips({})
const u=!r[ab]&&!w(bs),h=u&&await async function(game,e,t,n){const a=t?.[ch]||{},i=a[aY]||{},s=a[bB]||{},r=e[a6]?.day||d(/\bday\s+(\d+)/i[bL](e[a6]?.[bC]||e[a6])?.[1])
if(!r)return!1
const o=null==i.calendarDay?n?.[bb][aw](e=>"Calendar"===e[bC]):r>i.calendarDay
if(!o&&!a.News?.[ab])return!1
const l=N(e)||e[aD]?.from,c=o?r:[r,l,e[aD]?.to,a.News[ab]][a_](bJ),u=P(game)-s[cB],h=s.key===c,p=h&&(s.asked||s.n>7)
if(h&&u<6&&(s.asked||!p))return u>0&&!p&&{key:c,run:!0}
const m={key:c,ask:h}
if(o)return m
const g=ee(e),w=t?.jobs?.[ay]
if(!e[aD]&&(!l||g))return(w?.left||w?.[ck])&&m
if(!l||!e[aD]&&i.calendarNewsFrom===l)return!1
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[bL](String(e&&e[cF]||""))
return Ue=t?JSON.parse(t[1]):{},Ue}(game)
const y=e=>{const t=(e=>{const t=String(e??"")[aR]().normalize("NFD")[ah](/[\u0300-\u036f]/g,"")[ah](/['’"]/g,"")[ah](/[^a-z0-9]+/g,cQ)[ah](/^-+|-+$/g,"")
return Ue[t]||t})(f(e||"")[av](cP)[0])
return/^(goa-kingdom|dawn-island|foosha-village|grey-terminal|mt-colubo)$/[aN](t)?"dawn-island":"arlong-park"===t?"conomi-archipelago":t}
return(e[aD]?.to&&y(e[aD].from)!==y(e[aD].to)||a.News[aw](e=>e.i?.[ab]&&!e.i[aw](e=>y(e)===y(l))))&&m}(game,n,V,Lt),m=U[bZ]
if(h?.run?s[bv]=h.key:h?(await l(bB,{turn:c,key:h.key,asked:h.ask}),h.ask&&o(aI+b+". Follow run_again. Check pending rulings against play.",b)):u&&m?.sure?.[ab]?c-m.t>5?await l(bZ,{...m,sure:[]}):c>m.t&&(s[bv]="sure"):u&&1===m?.n&&c>m.t&&(s[bv]=""),t?.[bR]){const e=t.progress||_||De,n=A(t[bR]+(e&&!t.progress?" Run "+S+br:""),e&&S)
e?r[aJ](n):r[aQ](n)}}if(!De||s.busy||s.end||s.sea||s[am]||r[aw](e=>e.card||e[bA]||e[cW]===S)||r[aJ](Ke()),!W&&!1!==Ge?.[bG]&&Tt){const e=le(a),t=Z(Y(a)),n=Te&&1===t[ab]&&await Ve(game,$e,t[0].ref),i=U[a5],r=function(e,t,n,a,i){return e&&t&&n&&e.arc===t[ag]&&e.ep===n[aB]?e:{arc:t?.[ag],ep:n?.[aB],day:1===n?.[aB]&&t?.opened_day?t.opened_day:a,turn:i||0,cont:0,lastTurn:0,cued:null}}(i,we,Ge,e,c)
Ye||!we||i&&i.arc===we[ag]&&i.ep===Ge[aB]||await l(a5,r)
const u=!Ye&&we?function(e,t,n,a,i){const s=e.cued,r=s?s.day:e.day,o=(e.cont||0)-(s?.cont||0),l=s?s[cB]:e[cB],c=r>0?n-r:0
if(!(c>=1||o>=2||l>0&&a-l>=12))return null
const f=(s?.n||0)+1,u={...e,cued:{day:n,turn:a,cont:e.cont||0,n:f}},d="Episode "+t[aB],h="run Plan Season with replan true."
if(i[c$])return{next:u,cue:d+" open since Day "+e.day+" (at "+(i[ai]||"sea")+"): "+(i.aboard&&!i.ownShip?"land at "+i.site+", captain acts, or ":"move to "+i.site+" or ")+h}
const p=c>=1?c+"d":o>=2?o+"x":"6+ replies"
return{next:u,cue:d+(f>=2?" still stalled ("+p+"): resolve or "+h:" stalled ("+p+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[cD]?": "+String(t[cD])[au](0,90):"")+").")}}(r,Ge,e,c,{away:!!at,aboard:Te,ownShip:n,place:Ze,site:tt?.[al]}):null
if(u&&await l(a5,u.next),Ye)o("Play the journey with the travellers and others whose arrival is established.")
else if(at)o(u?u.cue:"The episode is set in "+tt[al]+". Play this scene with locals and people whose presence here is established.")
else{s.cast=s.busy||Wt?[]:(await async function(game,e,t,n,a){const i=N(e)
if(!t?.[bG]||!i||e[aD]||ee(e))return[]
const s=me(t[ai]),r=me(i)
if(!s||![r,Re(i)][ac](s))return[]
const o=h(C(e).map(e=>j(e[al]))[aq](j(n[ao])))
for(const t of he(e))o.add(t)
for(const e of n[aG]||[])e&&e[al]&&cR!==e[a3]&&(!e[bk]||(e[bx]||[])[ab]||(e.older||[])[ab])&&o.add(j(e[al]))
const l=[...h(t.cast||[])][ad](e=>e&&!o.has(j(e))),c=await async function(game,e,t,n){const a=he(e),i=(e=>new Set((e[aX]?.[a8](e=>cn===e[al])?.[bb]||[])[bq](e=>e[bh]||[])[ad](e=>!e[bb]?.[aw](e=>"Whereabouts & Task"===e[bC]&&/^with the party/i[aN](e[a9]||""))).map(e=>String(e.ref?.[al]||"")[aR]())))(e),s=C(e),r=t[ad](e=>e&&!s[aw](t=>j(t[al])===j(e))&&(i.has(j(e))||!a[ac](j(e))))
if(!r[ab])return h()
const o=await oe(game),l=le(e)
if(!o[bF].size&&!r[aw](e=>o[aS][e]||o[bp][e]))return h()
n||=await xe(game)
const c=N(e)&&n[a8](N(e)),f=c&&(n[aO][c.island]||c)
if(c&&o[bF].size&&[c[bc],f[bc]][aw](e=>o[bF].has(me(e)))){const e=await ve(game,c.sea||f.sea)
e&&de(o,e,l)}const u=r[ad](e=>o[aS][e]||o[bp][e])
if(!c)return h(u[ad](e=>[aA,b2][ac](fe(o,e,l))).map(j))
const d=o[ak].Luffy?.[7]
d&&s[aw](e=>e[aO]?.[aa]===d&&!e.out)&&(o.at={...o.at,[d]:[c[bc],1/0]})
const p=h([c[bc],f[bc]].map(me))
return h(u[ad](e=>{const t=fe(o,e,l)
return t&&(b2===t||!p.has(me(t)))}).map(j))}(game,e,l,a)
return l[ad](e=>!c.has(j(e)))[au](0,2)}(game,a,Ge,F,et))[ad](e=>!s[bp].has(me(e)))
const e=(Ge?.cast||[])[aq](Ge?.opponents||[]).map(j),t=[Ge?.what_happens,Ge?.[cD],Ge?.choice,Ge?.cliffhanger][a_]("\n")
o(function(e,t,n=[]){const a=e?.choice?f(e.choice):R(t,bn)[ah](/^The choice:\s*/i,"")
if(n[ab]){const e=M(n[a_](" and "),42)+(n[ab]>1?" are":" is")+" dead. Play on without them. "
return!a||n[aw](e=>j(a)[ac](j(e)))?e+"Replan the open choice from the current scene.":M(e+bd+a,160)}return bd+M(a||"the episode's choice",95)+". Use people established here."}(Ge,se,ue[ad](n=>e[ac](j(n))||new RegExp("(^|[^\\p{L}])"+n[ah](/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","u")[aN](t)))),u&&(s.mom=u.cue)}!Ye&&u&&(s.st=Te&&!n?"c":"s")}else r[ab]||o("Play the scene: answer what the player's character just did.")
return!W&&Tt&&!/^Skeleton:/i[aN](re)&&(E(ye,cA)?.items||[])[aw](e=>e&&B[ac](f(e[a9]||"").trim())&&(!e.state||"open"===e.state))&&o("The Quest log's Main quest is still the game start's placeholder: reword it as the crew's current goal, as they know it."),r}(game,V,ot)
let ct=null
const ft=2300-(p()-H)
if(ot[am]&&(ft<800||Ie))ot[am]=null,lt[0][bA]||lt[aJ](Ke())
else if((ot.sea||ot[am])&&!ot[bi]){const e=()=>(game=>U(game,"jobs",ay))(game),t=i(await e())
let n=null
try{n=await scripts.sail({ms:o(300,ft),...ot.dock?{dock:ot.dock}:{}}),ct=ot[am]||n.days||n[ci]?n[bR]:null}catch(n){const a=n?.code
if(!ot[am]&&a)throw n
if(ot[am]){w(n,1),ot[cL]=!0
const a=f(n?.[co]||n)[av]("\n")[0][au](0,160)[ah](/\.?$/,br)
if(m("Do First: Sail threw at a landing: "+a),cX!==t&&null==await e())ot[aU]=!0,ct="Sail ended the voyage. Its report failed. Tell where the crew is now."
else{await je(ap,ot[am])
const e=Be(await Pe(a0),s(t)[az])+1
await je(a0,s(t)[az]+bJ+e),ct="The voyage stays open. Sail could not end it here. Go on with the scene."}}}if(n){const a=i(await e())
ot[aU]=cX!==t&&cX===a,ot[aU]&&(ct=n[bR]),!ot[am]||n[cM]||ot[aU]||a!==t||await je(ap,ot[am])}if(ot[aU]){const e=lt[ad](e=>e[cW]!==S)
lt[ab]=0,lt[aQ](...e[ab]?e:[A(ot[cL]?"Go on with the scene.":"Tell Sail's result in the story.")])}n&&(ot[aU]||ot[am])&&n[cM]&&!lt[0][bA]&&lt[aJ](A(n[cM],S))}let ut=null
if(null!=ot[bv]&&!lt[0][cW]&&!lt[0][bA]&&!ot[bi]&&!Ie&&p()-H<900){try{ut=await scripts.otherShips({calendar:i({ms:2300-(p()-H),key:ot[bv]})})}catch(e){w(e,1),m("calendar: "+e?.[co])}ut?.[cW]&&lt[aJ](A("Rule on calendar's events from play: follow next_call.",ut[cW]))}const dt=await z(game,"Join notices"),ht=dt?.idle,pt=le(V),mt=!lt[0][bA]&&!lt[aw](e=>e[cW]===b)
if(!ut&&!ot[bi]&&!ot.busy&&p()-H<1300&&!dt?.done&&(!(ht&&pt>=ht.from&&pt<ht.day&&game.currentTurn<ht[cB])||mt&&V[ak][aw](e=>ht.who[ac](e[aO]?.[aa]||me(e[al])))))try{ot[c3]=(await scripts.sceneBonds({by:"joins",request:mt?"ask":cQ})).text}catch(e){w(e,1),m("joins failed: "+e?.[co])}const gt=lt[0][bA]||lt[0][cW]&&!lt[1]?"--":lt[0][cW]?cQ:""
if(!ut&&!ot[bi]&&!ot.busy&&p()-H<2e3&&(ot.st||!lt[0][bA]&&T(V,cn)))try{const e=await scripts.sceneBonds({by:c$,request:gt+(ot.st||"")})
if(e[a_]&&p()-H<2200)try{await scripts.challengeShift({go:e[a_]}),ot.back=e[a_][a_](cu)+(e[a_][1]?" are":" is")+" back in the party. Staying here instead: run Challenge Shift with stay [{name, task, at}].",e.ask&&(e[a9]=null)}catch(e){w(e),m("rejoin failed: "+e?.[co])}e[a9]&&(gt?ot.also=e[a9]:lt[aJ](A(e[a9],e[cW]))),ot[c$]=e[c$]}catch(e){w(e)}const wt=!!lt[0][bA],yt=ot.end?lt.indexOf(ot.end.step):-1
wt&&(lt[ab]=1)
const kt=M(lt[0][a9],158),bt=M(lt[1]?lt[1][a9]:wt?"Then wait for the player.":"Then play the scene.",158),St=function(e){const t=L(e)
return t.full?t.night?"Full moon up now: a Mink who sees it can take Sulong.":"Full moon tonight from dusk: Minks can take Sulong.":t.days_to_full<=2?"Full moon "+t.next+" (Day "+t.next_full_day+").":null}(ot[a6]||V[a6])
await async function(game,e){if(!e||!Ge[e[bI]]||(e.service||{})[a3]||!(e[aV]||[])[aw](e=>e&&az===e.kind))return
const t=function(e,t,n){const a=((e,t)=>t&&e.ladders[a8](e=>e[bI]===t)||null)(e,t),i=[]
let s=-1
return a&&a[c0][b$]((e,t)=>{e[1]<=n&&(!e[4]||i[ac](e[0]))&&(s=t)}),s<0?null:((e,t)=>({rank:e[c0][t][0],rung:t,gives:e[c0][t][3],status:c4,merit:0,standing:ze(e,t,void 0)}))(a,s)}(await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/[bL](String(e&&e[cF]||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),e[bI],e.level||1)
t&&await e[b0]({service:t})}(game,ot.pc),await async function(game,e){const t=e&&e[aV]||[]
if(!e||!a(e[c5])||!t[aw](e=>e&&az===e.kind)||t[aw](e=>e&&cE===e.kind))return
const n=(e.inventory||[])[au](),i=h(n.map(e=>e&&e.item&&(e.item[aa]||e.item))),s=[]
for(const t of e[c5][au](0,3)){if(!t||i.has(t))continue
let e=null
try{e=await game.files("Equipment").get(t)}catch(t){w(t),e=null}e&&(n[aQ]({key:"start-"+e[bE],item:e,quantity:1}),i.add(t),s[aQ](e[ao]))}const o={}
!r(e[b3])||e.hp>=e[b3]||(o.hp=e[b3]),!r(e[aT])||e[bT]>=e[aT]||(o[bT]=e[aT]),await e[b0]({...o,inventory:n,wealth:{...e.wealth||{},amount:2e4},advancement_history:t[aq]([{kind:cE,label:"Set out with "+(s[ab]?s[a_](cu)+" and ":"")+"20000 Beri",transaction_key:"start-gear-1"}])})}(game,ot.pc)
const vt=await async function(game,e){const t=Je[e?.[bI]]
if(!t)return""
const n=e.service||{},a=Ge[e[bI]]
if(a&&"deserter"===n[a3])return a[1]
if(a&&c4===n[a3]&&n.rank)return M(_+"is "+n.rank+b9+a[0]+cy+(n.gives||""),160)
const i=e.primaryFaction
if(!i||!i[aa]||i[cs]===t[0]||"civilian"===e[bI])return t[1]?_+"is "+t[1]+cy+t[2]:""
let s=null
try{s=await game.files("Faction").get(i)}catch(e){if(e?.code)throw e}const r=s?s[ao]:f(i[cs]||"")[av](cQ)[a_](cr),l=t[3]||t[2],c=n=>_+("pirate"===e[bI]?"sails with the "+n:"is "+t[1][ah](", in secret","")+b9+n)+cy
return c(M(r,o(8,158-c("")[ab]-l[ab])))+l}(game,ot.pc),_t=ot.pc&&!ot[bi]&&!ot.busy&&!ut,xt=_t?await async function(game,t,n,a,i){const s=N(t)
if(!s||!n||ee(t))return[]
const r=f(t[ak][a8](e=>e?.[ar])?.area||""),o=me(s[av](cP)[0])+"/"+me(r),c=await z(game,aC)
let d=c&&c.at===o?c.picks||[]:null
const p=e=>me(f(e)[av](/ \[|:/)[0])
d&&!d[aw](e=>i.has(p(e)))||(d=d?d[ad](e=>!i.has(p(e))):await async function(game,t,n,a,i,s,r){s||=await xe(game)
const o=s[a8](a)
if(!o)return[]
const c=i?s[a8](i):null,d=s[aO][o.island]||o,p=o.sea||d.sea
if(!p)return[]
const m=h([o[bc],d[bc]].map(me)),w=h([o[aO]])
for(let e=!0;e;){e=!1
for(const t of s.all)t.parent&&w.has(t.parent)&&!w.has(t[aO])&&(w.add(t[aO]),e=!0)}const y=(e,t)=>!!t&&t[al][ab]>=5&&j(e)[ac](j(t[al])),k=i&&!c?j(i[ah](/^the\s+/i,"")):"",b=(e,t)=>c&&c!==o&&(e===c[aO]||y(t,c))||k[ab]>=5&&j(t)[ac](k)?7:e===o[aO]||y(t,o)?4+(e===o[aO]&&y(t,o)?1:0):e&&w.has(e)?3:1,S=[],v=await ve(game,p),_=v||{},x=await oe(game)
if(v){const e=le(t)
!function(e,t,n,a){de(e,t,n)
const i={},s={},r={},o=Object.keys
for(const[e,n]of Object[bh](t))for(const t of n)i[t[0]]=e,s[t[0]]=t
for(const l of new Set([...o(e[aS]),...o(e[bp]||{})])){const o=ue(e,l,n,a)
if(1===o[ab]&&null===o[0])continue
const c=o.map(t=>null===t?i[l]||(e[ak][l]||[])[9]||null:t)[ad](Boolean)
r[l]=c,i[l]&&!c[ac](i[l])&&(t[i[l]]=t[i[l]][ad](e=>e[0]!==l))
let f=s[l]||e[ak][l]?.[au](0,8)
const u=ce(e,l,n)
f&&u&&(f[6]||e[aS][l]?.[aw](e=>/^with /[aN](e[2])))&&(f=[...f[au](0,3),"",u[aj](a1)?"Travelling "+u:"See their sheet.",[],"",f[7]],i[l]&&(t[i[l]]=t[i[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][aw](e=>e[0]===l)&&(t[e]=t[e][aq]([f]))}}(x,_,e,e)}for(const[t,n]of e(_))if(m.has(me(t)))for(const e of n)e[6]||ye.has(e[2])||S[aQ]({name:e[0],file:e[7]||null,type:bo,role:[e[3],e[2]][ad](u)[a_](cr),line:f(e[4]||"")[ah](/^[^.]*?—[^.]*?\b(East Blue|Paradise|New World|Red Line|Grand Line|North Blue|South Blue|West Blue)\.\s+/,""),area:b(null,e[4])})
let I="",$=null
for(const e of(await _e(game,"Minor People - "+p))[av]("\n")){const t=/^## (.+)/[bL](e)
if(t){I=me(t[1]),$=null
continue}const n=/^### .*\[([^\]]+)\]\s*$/[bL](e)
if(n){$=n[1]
continue}const a=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bL](e)
a&&m.has(I)&&!x[bF].has(I)&&S[aQ]({name:a[1].trim(),file:a[2],type:cN,role:a[3].trim()[ah](/\.$/,""),line:"",area:b($,a[3])})}const C=F(t),N=h((n[aG]||[])[ad](u).map(e=>e[bk]&&bl==typeof e[bk]?e[bk][cs]||me(e[al]):me(e[bk]||e[al]))),P=T(t,bO),E=R(P,"Cast")[av](/,\s*/).map(me)[ad](u),D=h(ge([R(P,cg),R(P,bn)][a_](cr))[ad](e=>!Se.has(e))),W=me(n[ao]),L=S[bq](e=>{const t=me(e[al])
return r.has(t)||C.has(t)||t===W||ke[aN](e.role)?[]:[{...e,met:N.has(t)||e[aO]&&N.has(e[aO])||E[ac](t),score:10*e.area+l(2,ge(e.role+cr+e.line)[ad](e=>D.has(e))[ab])}]}),A=L[ad](e=>!e.met),q=(A[ab]?A:L).sort((e,t)=>t.score-e.score||e[al].localeCompare(t[al])),O=e=>me(e[al])[av](cQ)[0]
let H=[]
for(let e=0;e<4;e++){const e=q[ad](e=>!e[b2])
H=[e[0],e[au](1)[a8](t=>O(t)!==O(e[0]))||e[1]][ad](u)
for(const e of h(H.map(e=>e.type))){const t=H[ad](t=>t.type===e&&t[aO]&&!t.id)
if(!t[ab])continue
let n=[]
try{n=await game.files(e).getMany(t.map(e=>e[aO]))}catch(e){if(e?.code)throw e}t[b$]((t,a)=>{const i=n[a]
if(!i||/^(dea|cap|neu|def)/[aN](i[aL])||g(i.hp)&&i.hp<=0)return void(t[b2]=!0)
if(t.id=re(i),cN!==e)return
const s=f(i.description||"")[av](/(?<=\.)\s+/)[au](1),r=h(ge(t.role)),o=s[a8](e=>/^hook:/i[aN](e)),l=s[ad](e=>!be[aN](e)&&2*ge(e)[ad](e=>r.has(e))[ab]<ge(e)[ab]),c=o?o[ah](/^hook:\s*/i,""):l.pop()||""
t.line=c.charAt(0).toUpperCase()+c[au](1)})}if(!H[aw](e=>e[b2]))break}return H[ad](e=>!e[b2]).map(e=>M(e[al]+(e.id?" ["+e.id+"]":"")+": "+M(e.role,70)+(e.line?cy+e.line:""),158))}(game,t,n,s,r,a,i),await G(game,aC,{...c||{},at:o,picks:d}))
const m=F(t)
return d[ad](e=>!m.has(p(e)))}(game,V,ot.pc,ot.atlas,ot[bp]):[],It=_t?await async function(game,e,t){const n=he(e),a=Ne(e)[ad](e=>!e.out),i=a[ad](e=>n[ac](j(e[al])))[aq](a[ad](e=>!n[ac](j(e[al]))))[au](0,5)
if(!i[ab])return[]
const s=me(N(e)?.[av](cP)[0])+bJ+me(t[ao])+bJ+i.map(e=>me(e[al]))[a_](","),r=await z(game,cp)
if(r&&r.key===s)return r.lines||[]
const l=[]
for(const e of[aK,cG]){const t=i.map((t,n)=>t[aO][af]===e?n:-1)[ad](e=>e>=0)
let n=[]
try{n=t[ab]?await game.files(cG===e?cN:bo).getMany(t.map(e=>i[e][aO])):[]}catch(e){n=[]}t[b$]((e,t)=>{l[e]=n[t]})}const f=o(160,c(800/i[ab])),h={place:N(e),day:d(/\bday\s+(\d+)/i[bL](e[a6])?.[1]||0)},p=i.map((e,n)=>{const a=l[n]
if(!a)return null
let i=Ce(a,t,f,h)
return l[b$]((e,t)=>{const s=e&&t!==n?(a[aG]||[])[a8](t=>Te(t,e)):null,r=s&&(s[cZ]||(s[bx]||[])[ab]||(s.has_seen||[])[ab]||(s.told||[])[ab])?Ce(a,e,f)[ah](a[ao]+bS,"About "):""
r&&i[ab]+r[ab]+1<=f&&(i+=cr+r)}),i})[ad](u)
return await G(game,cp,{key:s,lines:p}),p}(game,V,ot.pc):[],$t=_t?await async function(game,e){const t=await z(game,"Place remembers")
return t&&e[ai]&&t.key===f(e[ai][al])?(t.lines||[]).map(e=>M(e,120)):[]}(game,V):[],Tt=!ut&&ot.cast?.[ab]&&p()-H<2e3?await async function(game,e,t,n){if(!n[ab])return[]
const a=async(e,t)=>{try{return await game.files(e).getMany(t)}catch(e){return[]}},i=[...await a(bo,n)],s=n.map((e,t)=>t)[ad](e=>!i[e])
if(s[ab]){const e=await a(cN,s.map(e=>n[e]))
s[b$]((t,n)=>{i[t]=e[n]})}return i[bq]((a,i)=>!a||bp===a[aL]||j(a[ao])!==j(n[i])||g(a.hp)&&a.hp<=0||/^(dead|deceased)$/i[aN](a.vital_status||a[a3]||"")?[]:[{name:a[ao],id:re(a),speech_manner:M(a.current_form?.speech_manner||a.speech_manner,200),motive:M(a.dream||a.personality,170),situation:M(a.situation,160),knows:Ce(a,t,160,{place:e[ai][al],day:le(e)})}])}(game,V,ot.pc,ot.cast):[],Ct=ot[b1],Nt=ot.end&&(wt?lt[0]===ot.end.step:ot[b1]||yt<2)?ot.end:null,Pt=T(V,cT),jt=[kt,bt,xt[0]||"",xt[1]||"",St||"",vt]
Pt&&!jt[aw]((e,t)=>e!==R(Pt,X[t]))||await ie(...jt)
const Mt=Ie||ut?"meet":(ot[a6]||ot.sea||ot[am])&&!ot[bi]?"sea":p()-H>=2e3?a6:null
if(Mt)ot.pc&&m("linkSync skipped: "+Mt)
else try{await async function(game,e,t){if(!e)return!1
const n=e=>new Set(e),a=Array.isArray,i=Date.now,s=console.log,r=e=>{if(an===e?.code)throw e},o=function(e){const t=[],n=e=>{for(const n of[][aq](e||[]))n&&t[aQ](bl==typeof n?n[aa]||n[cs]||"":String(n))}
n(e.race),n(e.subrace),n(e.sources),n((e.source_mastery||[]).map(e=>e?.source)),n(e.own_kit)
for(const[t,a]of[[b4,a7],["flaws","flaw"],[cz,a4]])n((e[t]||[]).map(e=>e?.[a]))
n(at(e))
let a=5381
const i=t.sort()[a_](",")+(null!=e.profile?.birth_year?"|age":"")
for(let e=0;e<i[ab];e++)a=(33*a^i.charCodeAt(e))>>>0
return a.toString(36)+br+t[ab]}(e),l=e.links||{},c=a(l.files)?l.files[ad](e=>e?.[aa]):[],f=n(c.map(e=>e[aa]))
if(l.key===o&&a(l.files)&&nt(e,[],[]).every(e=>f.has(e[aa])))return!1
const u=a2==typeof l.key&&l.key[aj](o+"~")?/^(\d+)\.(\d+)(!?)(r?)$/[bL](l.key[au](o[ab]+1)):null,d=[],h=n(),p=e=>String(e[aa]||e[cs]||e)
for(const t of at(e)){const e=p(t)
h.has(e)||(h.add(e),d[aQ](t))}d.sort((e,t)=>p(e)<p(t)?-1:p(e)>p(t)?1:0)
const m=u?Math.min(+u[1],d[ab]):0,g=u?c[au](0,+u[2]):[],w=[],y=[],k=n(),b=t?t+250:0
let S=0,v=0,_=!1,x=m,I=0
const $=async(e,n,a)=>{if(a?b&&i()+I>b:S>=24||t&&i()+I>t)return _=!0,null
for(let t=0;t<2;t++){S++
const t=i()
try{return await game.files(e).get(n)||null}catch(e){r(e)}finally{I=Math.max(I,i()-t)}}return v++,null}
for(let e=m;e<d[ab];e++){const t=e===m,n=await $("ego"===d[e][af]?"Ego":"Equipment",d[e],t)
if(_)break
const a=[]
for(const e of it(n?[n]:[])){if(k.has(e[aa]))continue
const n=await $("Technique",e,t)
if(_)break
k.add(e[aa]),n&&a[aQ](n)}if(_)break
n&&w[aQ](n),y[aQ](...a),x=e+1}const T=nt(e,w,y),C=n(T.map(e=>e[aa])),N=T[aq](g[ad](e=>!C.has(e[aa])&&C.add(e[aa]))),P=c[ad](e=>!C.has(e[aa])),j=v>0||!!u?.[3],M=!!u?.[4],E=x>=d[ab],F=E&&!j?N:N[aq](P),R=E?j&&!M?o+"~0.0r":o:o+"~"+x+br+N[ab]+(j?"!":"")+(M?"r":"")
if(!v&&E||s("linkSync: rows "+x+b9+d[ab]+", lookups "+S+", errors "+v+(E?j&&!M?", tried again next reply":"":", goes on next reply")),l.key===R&&st(F)===st(c))return!1
try{await e[b0]({links:{files:F,key:R}})}catch(e){return r(e),s("linkSync: save failed: "+e?.[co]),!1}return!0}(game,ot.pc,H+2300)}catch(e){w(e),m("linkSync failed: "+e?.[co])}return{...ot.pc&&{player_voice:D(ot.pc)+"Write the NPC side; answer "+ot.pc[ao]+"'s question first."},..._t&&{story_voice:"Casual talk: max 2 NPCs speak (1 short line each, true to personality/speech_manner); others act in narration. End on narration."},tell_them:"Do first: "+lt[0][a9]+(lt[1]?" Then: "+lt[1][a9]:"")+(ot.back?cr+ot.back:"")+(ot.also?" Also: "+ot.also:"")+(ct?(ot[cL]?cr:ot[aU]?" Voyage ended: ":ot[am]?" Voyage open: ":" At sea (tell in story): ")+ct:"")+(we?" Given a home (done): "+we[a_](cv)+br:""),sea:ct,moon:St,around:xt[ab]?xt[a_](" | ")+" | They are here now: bring the story to them first, as they are.":null,...ut?.out&&{calendar:ut.out},...ot[c3]&&{recruitment:ot[c3]},...ot.mom&&{story_momentum:ot.mom},...ot[c$]&&{away_crew:ot[c$]},...ot[c_]&&{scene_recovery:ot[c_]},...vt&&{side:vt},...It[ab]&&{knows:It},...$t[ab]&&{people_here_remember:$t},...Nt&&{scene_call:Nt.how},...Ct&&{episode_check:{arc:Ct.arc,episode:Ct.episode,scene_turn:Ct[cB],scene:Ct.source+ca+(Ct[ai]||"sea"),...Ct.next_draft&&{next_draft:Ct.next_draft},guidance:Ct.guidance}},...Tt[ab]&&{episode_cast:{guidance:"Private acting notes: bring one in only if the scene calls for it; use their voice and share only what they know.",people:Tt}},next_call:lt[0][cW]?aI+lt[0][cW]+br:null}}})

