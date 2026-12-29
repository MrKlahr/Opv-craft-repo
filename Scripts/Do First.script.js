// $craft {"referenceId":"01a21717-ac61-7731-9e4d-6935406ba555","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="length",ac="includes",ad="filter",af="fileTypeSlug",ag="$referenceId",ah="replace",ai="place",aj="startsWith",ak="people",al="name",am="landing",an="LIMIT_EXCEEDED",ao="$name",ap="Landing tried",aq="concat",ar="isPlayer",au="slice",av="some",aw="split",ax="Voyage underway",ay="start",az="unknown",aA="number",aB="Scene cast",aC="Start a Fight",aD=". Run Do First for the exact update().",aE="relationships",aF="Valor combat",aG="Sail voyage",aH="unshift",aI="character",aJ="operationAvailability",aK="Known place",aL="file",aM="location",aN="Run ",aO="test",aP="push",aQ="trails",aR="max_stamina",aS="settled",aT="advancement_history",aU="Current season",aV="trackers",aW="Where now",aX="Scene end",aY="Quest log",aZ="Landing fails",a$="join",a_="with ",a0="departure",a1="text",a2="string",a3="status",a4="technique",a5="Episode pace",a6="skill",a7="find",a8="time",a9="the name and face only",ba="toLowerCase",bb="region",bc="Play an open choice: ",bd="enemy",bf="fields",bg="entries",bh="departureVisit",bi="travel",bj="person",bk="object",bl="No season planned.",bm="Next beat",bn="Character",bo="dead",bp="flatMap",bq="fight",br=".",bs="xp_next_level",bu="ship-compartment",bv="learned",bw="Next canon event",bx="waits",bz="stringify",bA="$slug",bB="places",bC="written",bD="Challenge Meter",bE="side",bF="Fight",bG="episodes",bH=" Nothing else.",bI="|",bJ="Episode",bK="Corrida",bL="Episode review",bM="tell_them",bN="label",bO="exec",bP=" knows about ",bQ="stamina",bR="Sail boarding",bS="Season finale",bT="own-kit-built",bU="destination",bV="Episode watch",bW="forEach",bX="SERVER_ERROR",bY="update",bZ="review",b$="gone",b_="max_hp",b0="skills",b1="fast-healing",b2="hidden",b3="unseen",b4="Fight return",b5="restored",b6=" of ",b7=" at ",b8=" with ",b9="World update",ca="played",cb="Landfall due",cc="This episode",cd="calendar",cf="crew",cg="medic",ch=" Kit points",ci="Leaves port",cj="Split Party",ck="message",cl="Scene knows",cm="marks",cn="Recovery",co=" ",cp="slug",cq=", ",cr="; ",cs="effective_skills",cu="Fight spot",cv=". ",cw="techniques",cx="Main quest",cy=" has ",cz="if_ignored",cA="start-gear",cB="npc",cC="turn",cD="creation_status",cE="Kit start",cF="|given-up",cG="Kit offer",cH="landThrew",cI="run_again",cJ="NPC",cK="CONFLICT",cL="heard of",cM="started",cN="ally",cO="Do first",cP="Question",cQ="Deckhand",cR="call",cS="null",cT="records",cU="#",cV="-",cW="knows_as",cX="away",cY="rungs",cZ="creation_mode",c$="landfall",c_="joinHint",c0="serving",c1="starting_gear"
const e=Object.entries,t=Object.values,n=Object.keys,a=Array.isArray,i=JSON.stringify,s=JSON.parse,r=Number.isFinite,o=Math.max,l=Math.min,c=Math.floor,f=String,u=Boolean,d=Number,h=e=>new Set(e),p=Date.now,m=e=>console.log(e),g=e=>aA==typeof e,w=(e,t)=>{if((t?[an,cK,bX]:[an])[ac](e?.code))throw e},y="Plan Season with no input",k="Plan Season with new_arc true",b="Next Canon Event with no input",S="Sail with progress true",v="World Update with ",_="The player's character ",x="Wait for the player",I="Run Fight.",$="Run Fight with no input to finish initiative.",T=(e,t)=>(e[aV]||[])[a7](e=>e[al]===t),C=e=>e[ak]||[],N=e=>e[ai]?.[al],P=e=>e.currentTurn,M=e=>f(e||"").trim()[ba](),j=(e,t)=>Ie(e||"",t),E=(e,t)=>e?.[bf]?.[a7](e=>e[bN]===t),R=e=>h(e[ak].map(e=>me(e[al]))),F=(e,t)=>f(E(e,t)?.[a1]||""),W=e=>e?.[ao]?e[ao]+" is the player. Omit every **"+e[ao]+"** line. Only NPCs may speak. ":"",D=[[0,"Full moon"],[1,"Waning gibbous"],[7,"Last quarter"],[9,"Waning crescent"],[15,"New moon"],[16,"Waxing crescent"],[22,"First quarter"],[24,"Waxing gibbous"]]
function L(e){const t=String(e||""),n=/\bday\s+(\d+)/i[bO](t),a=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[bO](t)
let i=a?Number(a[1])%12+(/pm/i[aO](a[3]||"")?12:0):12
a&&!a[3]&&(i=Number(a[1]))
const s=n?Number(n[1]):1,r=i<6?Math.max(1,s-1):s,o=r%30,l=D[ad](e=>e[0]<=o).pop()[1],c=0===o,f=(30-o)%30
return{day:s,phase:l,full:c,night:i>=18||i<6,days_to_full:f,next_full_day:r+f,next:c?"tonight":1===f?"tomorrow night":"in "+f+" days"}}const A=(e,t)=>({text:e,call:t||null}),q=(e,t)=>({text:e,call:t||null,waits:1}),O=": say so in one line of table talk. Upgrade Kit opens their Kit card when they ask.",H=" help one of their own. Pirates and criminals treat them as the enemy.",B=["Decide what to do about the trouble in front of you.","Choose a first lead at your starting place."],K=e=>'Meet with place "'+f(e)[ah](/"/g,"'")+'"',V="Script Memory",Q=async(game,e)=>await game.files(V).get(V)||(e?await game.files(V).create({name:V,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),U=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[bz](a))}
async function J(game,e,t,n){const a=await Q(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[bY]({[e]:i})}const G=(game,e)=>U(game,cm,e),z=(game,e,t)=>J(game,cm,e,t),X=e=>cT===e.kind&&"Vessel"===e[bN],Y=e=>e[aV][a7](e=>"On Ship"===e[al]),Z=e=>e?.[bf]?.[a7](X)?.[bg]||[],ee=e=>["ship",bu][ac](e[ai]?.[aL]?.[af])
function te([e,t]){return!(!t||"Battleground left"===e)&&(aG===e?t.manual:cn===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}const ne=e=>{const t=e&&e.details||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bO](n??"")
return aA==typeof n?n:a?+a[1]:null},ae=e=>e[ai]?.[aL]?.[aa]||e[ai]?.[al]||JSON[bz](e[bi]||null),ie=e=>M(e[al])[ah](/ \d+$/,""),se=(e,t)=>M(e[al])===M(t[al])||e.count>1&&ie(e)===ie(t),re=e=>e&&e[bA]&&e[ag]?e[bA]+cU+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const i=[],s=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)i[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,f=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,d=s[4*o+r%4],h=t+(0===o?n&f|~n&u:1===o?n&u|f&~u:2===o?n^f^u:f^(n|~u))+i[r]+a[e+l]|0
u=f,f=n,n=n+(h<<d|h>>>32-d)|0,t=c}r=r+t|0,o=o+n|0,l=l+f|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[a$](""))[a$]("")}(e[ag])[au](0,8):null
async function oe(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bO](String(n.content||"")),i=a&&JSON.parse(a[1])
if(!i?.[aQ]||!i[ak])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const s=await G(game,aW)||{},r=e(s.wait||[])
for(const e of r)for(const t of i.needed_by?.[e]||[])r.add(t)
const o=e(),l=e()
for(const e of Object.values(s.conflicts||{})){for(const n of e[ak]||[]){const a=e.names?.[n]||t(i[ak])[a7](e=>i[ak][e][7]===n)
a&&(o.add(a),i[aQ][a]||=[])}for(const t of e[bB]||[])l.add(t)}return{unplaced:o,places:l,wait:r,review:t(s[bZ]||{}),local:s.local||[],uncertain:s.uncertain||[],passengers:s.passengers||{},instead:e(t(s.instead||{})),trails:i[aQ],people:i[ak],at:s.at||{},off:e(s.off||[]),dead:s[bo]||{}}}const le=e=>{const t=e&&e[a8]
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[bO](String(t&&(t[bN]||t)||""))||[0,1])[1])}
function ce(e,t,n){if(e.unplaced?.has(t))return az
const a=e[ak][t]?.[7],i=e[aQ][t]||[],s=e.at[a]
if(e.passengers?.[a]?.[1]>(s?.[1]??-1))return az
let r=s?.[0]||null
if(r?.[aj](a_)){const t=i[a7](e=>e[0]===s[1]&&e[2]===r);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(r=null)}for(const[t,a,o,l]of i)t>(s?.[1]??-1)&&a<=n&&(e.instead?.has(l)?r=az:e.off.has(l)||e.wait?.has(l)?r?.[aj](a_)&&(r=az):o[aj](a_)||(r=o))
return r}function fe(e,t,n,a){if(!a&&e[bo]?.[t])return b$
const i=ce(e,t,n)
if(i?.[aj](a_)){const t=i[au](5)
return!a&&!e[bo]?.[t]&&fe(e,t,n,1)||az}return cf===i?(a||0)<2&&fe(e,"Luffy",n,(a||0)+1)||null:i}function ue(e,t,n,a){const i=[fe(e,t,n)]
if(a<=n)return i
const s=e[aQ][t]||[],r=cf===e.at[e[ak][t]?.[7]]?.[0]||s[av](e=>cf===e[2]),o=ce(e,t,n),l=o?.[aj](a_)?o[au](5):null,c=r||l?s[aq](r&&e[aQ].Luffy||[],e[aQ][l]||[]).sort((e,t)=>e[1]-t[1]):s
for(const[,s]of c)if(s>n&&s<=a){const n=fe(e,t,s)
i[ac](n)||i[aP](n)}return i}function de(e,t,n){if(e[bB]?.size)for(const[a,i]of Object[bg](t))if(e[bB].has(me(a)))for(const[t]of i)fe(e,t,n)||(e.unplaced.add(t),e[aQ][t]||=[])}const he=e=>(T(e,"Party")?.[bf]||[])[bp](e=>e[bg]||[]).map(e=>M(e.ref?.[al]))
function pe(e,t,n){const a=e[bG][a7](e=>e[aA]>t&&e[bC])
return{...a&&{next_draft:[a[ai],a.what_happens,a.choice,a.cliffhanger][ad](Boolean)[a$](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(bq===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.outcome?" Keep this witnessed outcome: "+n.outcome:"")+" Follow next_call."}}const me=e=>M(e).normalize("NFD")[ah](/[̀-ͯ]/g,"")[ah](/['’"]/g,"")[ah](/[^a-z0-9]+/g,cV)[ah](/^-+|-+$/g,""),ge=e=>me(e)[aw](cV)[ad](e=>e[ab]>3).map(e=>e[ab]>4&&e.endsWith("s")?e[au](0,-1):e),we={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},ye=h(["legend","saga-boss","boss","crew"]),ke=/\b(infants?|baby|toddler|pets?|dogs?|puppy|cats?|parrots?|animals?|wolf|beasts?|bird|deceased|dead|corpse|ghost)\b/i,be=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face|nose)\b/i,Se=h("that this with from they them their what have will been into when where which there would about other".split(" "))
async function ve(game,e){const t=/```json\s*([\s\S]*?)```/[bO](await _e(game,"Script Data - People of "+e))
return t&&(s(t[1]).regions||{})}async function _e(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return f(t&&t.content||"")}async function xe(game){const e={},n={}
for(const t of["Index - Places 1","Index - Places 2"])for(const a of(await _e(game,t))[aw]("\n")){if(!a[aj]("- place | "))continue
const t=a[au](2)[aw](" | "),i=/^(.*) \[([^\]]*)\]$/[bO](t[1]||"")
if(!i)continue
const s=(t[6]||"")[aw](";"),r=(t[3]||"")[aw](co),[o,l]=(t[2]||"")[aw](";"),c={name:i[1],file:i[2],island:o||i[2],parent:l||null,region:s[0]||i[1],sea:we[r[0]]||null}
n[c[aL]]=c
for(const t of[c[aL],me(c[al]),...s[au](1).map(me)])t&&!e[t]&&(e[t]=c)}return{file:n,find:t=>{const n=f(t||"")[aw](cU)[0],a=me(n[ah](/^the\s+/i,""))
return a&&(e[a]||e[me(n)])||null},all:t(n)}}const Ie=(e,t)=>{const n=String(e??"")[ah](/\s+/g,co).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},$e=e=>String(e??"")[ba]()[ah](/ \(heard of\)$/,"")[ah](/[^a-z0-9]+/g,cV)[ah](/^-+|-+$/g,"")
function Te(e,t){return!(!e||!t)&&(e[bj]?function(e,t){if(!e||!t)return!1
const n=t[ag]||t[aa],a=t[bA]||t[cp],i=t.$fileTypeSlug||t[af]
if(a2==typeof e){const i=e[aw](cU)[0]
return i===a||i===n||i===t.$id}const s=e[aa]||e[ag]
return n&&s?n===s:e===t||!!a&&(e[cp]||e[bA])===a&&(!e[af]||!i||e[af]===i)}(e[bj],t):!!e[al]&&$e(e[al])===$e(a2==typeof t?t:t[ao]||t[al]))}function Ce(e,t,n,a={}){const i=(e[aE]||[])[a7](e=>Te(e,t)),s=e[ao]+bP+t[ao]+": "
if(!i)return s+"nothing: they have not met."
if(cL===i[a3]&&!(i.told||[])[ab]&&!(i[bv]||[])[ab]&&!(i.older||[])[ab])return s+"the name, from hearsay only."
const r=i.history||[],o=!(!i.bond&&!i.current)&&(!r[ab]||r[av](e=>!/^\s*day\s*\d/i[aO](String(e)))),l=i.bond&&"New acquaintance"!==i.bond?i.bond:"",c=i.has_seen||[],f=i[bv]||[],u=i.older||[],d=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),h=e=>(l||o?[(l||"a bond")+(o?", from before the story: knows them well":"")]:[])[aq](i[cW]?["knows them as "+String(i[cW])[ah]("; real name: ",", real name ")]:[])[aq](c[ab]?["has seen: "+c[ad](t=>e||!/^move: /[aO](t)).map(d)[aq](e?[]:c[ad](e=>/^move: /[aO](e))[ab]?[c[ad](e=>/^move: /[aO](e))[ab]+" moves"]:[])[a$](cq)]:[])[aq]((i.told||[]).map(e=>"told "+e)),p=e=>$e((/^Day \d+, ([^:]*): /[bO](e)||[0,""])[1])
if(a.all)return s+(h(!0)[aq](u,f)[a$](cr)||a9)+br+(o?"":bH)
const m=n||300,g=$e(Ie(String(a[ai]||"")[aw](cU)[0][ah](/:/g,""),30))
let w=h(!0);(s+w[a$](cr))[ab]>m&&(w=h(!1))
const y=Math.max(0,...f[aq](u).map(e=>Number((/^Day (\d+)/[bO](e)||[0,0])[1]))),k=[]
for(const e of u[au]().reverse())k[ab]<2&&g&&p(e)===g&&k[aP](["Here before: ",e])
if(a.day&&y&&a.day-y>=5)for(const e of u[au]().reverse())k[ab]<2&&!k[av](t=>t[1]===e)&&k[aP](["Last time: ",e])
let b=(s+w[a$](cr))[ab],S=[],v=[]
const _=e=>b+e[ab]+2<=m,x=f[au]().reverse()
x[ab]&&(S[aP](x[0]),b+=x[0][ab]+2)
for(const[e,t]of k){const n=e+t
_(n)&&(v[aP](n),b+=n[ab]+2)}for(const e of x[au](1)){if(!_(e))break
S[aH](e),b+=e[ab]+2}const I=S[ab]===f[ab]&&!u[ab]
return s+(w[aq](S,v)[a$](cr)||a9)+br+(o?"":I?bH:" Older memories exist.")}const Ne=e=>C(e)[ad](e=>e&&!e[ar]&&!e.of&&e[aL]&&[aI,cB][ac](e[aL][af]))
function Pe(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function Me(e,t){return e?e.next?{...e,next:Me(e.next,t)}:e[ai]&&t[ai]&&e[ai][al]!==t[ai][al]?{...e,next:t}:{...Pe(e,t),t:e.t,ok:e.ok||t.ok}:t}const je=/parched|thirst|dehydrated|no water/i,Ee=e=>{const t=Number(String(e??"")[aw]("/")[0].trim())
return Number.isFinite(t)?t:0}
function Re(e,t,n,a,i,s){const{min:r,max:o,ceil:l,floor:c}=Math,f=3===t&&s.cook&&!i&&!a,u=Ee(e.hp),d=Ee(e[b_]),h=Ee(e[bQ]),p=Ee(e[aR]),m=Ee(e.health_increment),g=Ee(e.stamina_increment)
let w=u,y=h,k=""
const b=e=>{k=k?k+cr+e:e}
if(i)k="thirst: rest restores nothing"
else if(4===t)w=a?u:d,y=a?r(p,h+l((p-h)/2)):p,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*m,c=a?l(e*g/2):e*g
w=r(d,u+i+(s[cg]&&!a&&e?m:0)),s[cg]&&!a&&e&&(k="treated by "+s[cg]+" (Field Medic): +1 Health Increment"),y=r(p,h+c),a&&(k="hungry: no Health, half Stamina"),n>0&&b("already recovered this scene")}if(f&&(y=p,b("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cs]||e[b0]||[])[av](e=>e&&e[a6]&&(b1===e[a6][cp]||b1===e[a6][bA]||/^fast healing$/i[aO](String(e[a6][al]||e[a6][ao]||""))))&&w<d){const e=l(1.5*m)
w=r(d,w+e),b("Fast Healing +"+e+" Health")}if(w>u&&(e.flaw_files||[])[av](e=>e&&"slow-healing"===e.key)){const e=c((w-u)/2)
b("Slow Healing: half the Health back (+"+e+", not +"+(w-u)+")"),w=u+e}return{hp0:u,st0:h,maxSt:p,newHp:w,newSt:y,note:k,fed:f}}const Fe=e=>me(f(e||"")[aw](cU)[0])[ah](/-battle-map$/,""),We=e=>e&&bo!==e.vital_status&&bo!==e[aJ]
async function De(game,e,t,a,s,r){const c=d(P(game)||0),u=Ne(e).map(e=>e[al]),h=Fe(a),p=await G(game,aB)||{},m=await Q(game,!0),g={...m[cm]}
let w=g[aX]
const y=(p.all||p.who||[])[ad]((e,t,n)=>e&&n.indexOf(e)===t),k=null!=p[ai]&&p[ai]!==h,b=y[ab]&&(k||!u[ab])&&c-(p.since||0)>=4,S=w
for(;w&&(!w.who?.[ab]&&!w.facts?.[ab]||!w.ok&&(w.t||0)-(p.since||0)<4);)w=w.next||null
w&&!w.ok&&(w={...w,ok:!0}),b&&(w=Me(w,{...p.record,who:y,t:c,ok:!0})),w?g[aX]=w:delete g[aX]
const v=null==p[ai]||k||!y[ab]&&u[ab]>0||b,_=v?{...p,place:h,who:u,all:u,since:c}:{...p,who:u,all:y[aq](u[ad](e=>!y[ac](e)))},x=p[bh],I=e[bi]||s?.jobs?.[aG]?.[cM]
I&&x&&!x[cX]&&(_[bh]={...x,away:!0}),I||!e[ai]||aM!==e[ai][aL]?.[af]||x&&!x[cX]&&x[ai]===a||(_[bh]={place:a,turn:c})
const $=function(e){const t=(e[ak]||[])[ad](e=>!e[b2]||b3!==e[b2].how)
return{place:e[ai]&&{name:e[ai][al],file:e[ai][aL]||null},time:e[a8],present:t.map(e=>e[al]),who:t[ad](e=>!e[ar]&&e[aL]&&[aI,cB][ac](e[aL][af])).map(e=>e[al]),facts:[]}}(e),C=p.record,N=C?.[ai],E=$[ai]?.[aL],R=Fe(N?.[al])===h,F=N?.[aL]
if(E?.[aa]&&E[aa]===F?.[aa]?$[ai][aL]=F:R&&F&&!E&&($[ai]=N),_.record=(!v||null==p[ai]&&R)&&C?Pe(C,$):$,_.recovery=await async function(game,e,t,a,i,s,r,c,u,d,h){const p=a.recovery,m=c?.jobs||{},g=c?.[bq]?.now||{}
if(p?.hold||m[cn]?.pending)return p||null
const w=e[ai]
if(!w?.[al]||Z(Y(e))[av](e=>M(e.ref?.[al])===M(w[al]))||e[bi]||ee(e)||qe[aO](w[al])||/(^Battleground$| Battle Map$)/i[aO](w[al])||u.sea||u[am]||c?.[cm]?.[ax]||e[aV][av](e=>[aF,bD][ac](e[al]))||m[aC]||[cu,b4][av](e=>m[e]&&h-(m[e].n||0)<=2)||g[ay]||g.on||g.close||g.next)return null
const y=t[ag],k=function(e,t){const n=(a=T(e,"Party"),(a?.[bf]||[])[ad](e=>cT===e.kind&&"Player faction"!==e[bN])[bp](e=>e[bg]||[])).map(e=>e.ref)
var a
const i=new Map
for(const a of e[ak])a.of||a.out||bd===a[bE]||b3===a[b2]?.how||(a[ar]?i.set(t[ag],a[aL]):aI===a[aL]?.[af]&&a[aL][aa]&&(cN===a[bE]||n[av](e=>e?.[aa]?e[aa]===a[aL][aa]:M(e?.[al])===M(a[al])))&&i.set(a[aL][aa],a[aL]))
return i}(e,t),b=[...k.keys()]
if(!k.has(y))return null
const S={since:!r&&p?p.since:h,crew:b},v=p&&h-o(a.since,p.since)>=4,_=!a.who?.[ab]&&c?.[cm]?.[aX]?.[ai]?.[al]===a.record?.[ai]?.[al]
if(v&&!_&&(i||s&&a.who?.[ab])&&p[cf][ac](y)){const t=[y,...p[cf][ad](e=>e!==y&&k.has(e))]
S.paid={t:h,time:e[a8],ids:[],due:t}}else p?.paid&&(p.paid.t===h||p.paid.due[ab]||!r&&p.paid[a8]===e[a8])&&(S.paid=p.paid)
return S.paid?.due[ab]&&!u.met&&await async function(game,e,t,a,i,s){const r=e[ag],c=a.due[ad](e=>t.has(e)),u=c[au](0,6)
a.due=c[au](u[ab])
const d=u[ad](e=>e!==r).map(e=>t.get(e)),h=(u[ac](r)?[e]:[])[aq](d[ab]?await game.files("Character").getMany(d):[])[ad](We)
a[cg]||(a[cg]=h[a7](e=>((e,t)=>(e.skill_files||[])[av](e=>e&&e.key===t)||(e[cs]||e[b0]||[])[av](e=>e&&e[a6]&&(e[a6][cp]===t||e[a6][bA]===t)))(e,"field-medic"))?.[ao]||null,a[cg]&&a.due[aP](...n(a.extra||{})))
const p=[],m=s.Wounded&&(s.Wounded={...s.Wounded})
for(const e of h){const t=e[ag],n=(e.conditions||[]).map(f),i=t=>Re(e,1,0,n[av](e=>/hungry|no food|^starving$/i[aO](e)),n[av](e=>je[aO](e)),{medic:t})
let{hp0:s,st0:r,newHp:c,newSt:u}=i(a[cg])
if(a.extra?.[t])c=l(Ee(e[b_]),s+a.extra[t]),u=r
else if(a.ids[aP](t),!a[cg]&&a.due[ab]){const e=i(!0).newHp-c
e>0&&((a.extra||={})[t]=e)}const d={}
c>s&&(d.hp=c),u>r&&(d[bQ]=u),null==d.hp&&null==d[bQ]||(await e[bY](d),p[aP](e[ao]+" +"+o(0,c-s)+" Health, +"+o(0,u-r)+" Stamina")),m&&t in m&&(c>=e[b_]&&u>=e[aR]?delete m[t]:m[t]=a[a8]||null)}a.due[ab]||delete a.extra,p[ab]&&(i[b5]=p)}(game,t,k,S.paid,u,d),S}(game,e,t,p,k,b,v,s,r,g,c),w===S&&i(_)===i(g[aB])||await m[bY]({marks:{...g,"Scene cast":_}}),!w)return null
const W=w.who[a$](cq)||t[ao],D=["Place: "+(w[ai]&&w[ai][al]||a||az),"Present: "+(w.present||[t[ao],...w.who])[a$](cq),...w.facts||[]],L="The scene with "+j(W,46)+" is over: run Meet with scene as scene_call shows."
return{end:w,step:A(L,"Meet with scene for the finished scene in scene_call"),how:"Finished scene. "+D[a$](cv)+". If a bond changed (incl. companion-to-companion), send a, b, change, why, current to Meet (b_change: none if only a changed). Use place_saw for public events. Else use scene {nothing: true}."}}const Le=e=>Number.isSafeInteger(e)&&e>=0
function Ae(e){const t=e?.[bN]??e,n=a2==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bO](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ba]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return Le(i)?i:null}const qe=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,Oe=["Sea","Battle Map","Ship"]
async function He(game,e,t,n){if(!e||aM!==e[af])return!1
if(n[av](e=>e&&me(e)===me(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!Oe[ac](t.type)}catch(e){if(e&&an===e.code)throw e
return!1}}const Be=(e,t)=>{const[n,a]=f(e||"")[aw](bI)
return n===f(t)&&d(a)||0},Ke=(e=" to bring the voyage up to date.")=>A(aN+S+e,S)
async function Ve(game,e,t){if(!e?.[aa]||!t)return!1
try{const n=bu===e[af]?(await game.files("Ship Compartment").get(e))?.ship?.referenceId:e[aa]
return!!n&&n===(await game.files("Ship").get(t))?.$referenceId}catch(e){return w(e,1),!1}}function Qe(e,t){const n=e?.chart,a=t[ai]?.[aL]
return!(t[bi]||aM!==a?.[af]||!a[aa])&&(n?!n.deck&&t[ai][al]===n[al]&&(n.ref?n.ref===a[aa]:n.id===re({$slug:me(n[al]),$referenceId:a[aa]})):qe[aO](t[ai][al]))}const Ue={marine:["marines","a Marine","Marines and Government officials salute and"+H,"Marines and officials"+H],revolutionary:["revolutionary-army","a Revolutionary, in secret","Revolutionaries are comrades; Marines, officials and Cipher Pol arrest or attack them if known."],"cipher-pol":["cipher-pol","a Cipher Pol agent, in secret","Officials obey the badge; pirates, criminals and Revolutionaries are targets."],civilian:["","a civilian","Marines and townsfolk treat them as a citizen until they break the law."],pirate:["","","","Its crew are crewmates; Marines hunt them with that crew; rival crews are foes."]},Je=(e,t,n)=>e[cY][t+1]?"Merit "+(n||0)+b6+(e[cY][t+1][5]||0)+" for "+e[cY][t+1][0]:"The top of the ladder",Ge={marine:["the Marines",_+"deserted the Marines: no rank. Marines arrest them on sight and a bounty can follow."],"cipher-pol":["Cipher Pol",_+"is rogue Cipher Pol: no rank. Cipher Pol and Marines hunt them; a bounty can follow."],revolutionary:["the Revolutionary Army",_+"was cast out of the Revolutionary Army: no rank. Its cells are closed to them; the Government still hunts them."]}
const ze=["valor-skill","valor-flaw","technique"],Xe=["effective_skills","effective_flaws","technique_entries","technique_files","kit_files","innate","race_mods"],Ye=["skill_grants","ego_major_grants","technique_grants","wielder_techniques","ego_techniques"],Ze={slug:"world-clock",referenceId:"01a20862-791c-759e-bdbf-fef7646a4462",fileTypeSlug:"world-clock"}
function et(e,t,n){if(e&&bk==typeof e&&!(n>6))if(Array.isArray(e))for(const a of e)et(a,t,n+1)
else if(!t(e))for(const a in e)et(e[a],t,n+1)}function tt(e,t,n){const a=new Set,i=new Map,s=e=>{for(const t of[][aq](e||[]))t&&bk==typeof t&&t[aa]&&a.add(t[aa])}
for(const[t,n]of[[b0,a6],["flaws","flaw"],[cw,a4]])for(const a of e[t]||[])s(a?.[n])
const r=e=>!(!e[aa]||!ze[ac](e[af])||(a.has(e[aa])||i.has(e[aa])||i.set(e[aa],{slug:e[cp],referenceId:e[aa],fileTypeSlug:e[af]}),0))
for(const t of Xe)et(e[t],r,0)
for(const e of t||[])if(e)for(const t of Ye)et(e[t],r,0)
for(const e of n||[])e&&et(e.skill_grants,r,0)
const o=[...i.values()].sort((e,t)=>e[af]+e[cp]<t[af]+t[cp]?-1:1)
return null!=e.profile?.birth_year&&o[aP]({...Ze}),o}const nt=e=>(e.inventory||[]).map(e=>e?.item)[ad](Boolean),at=e=>{const t=[]
for(const n of e||[])if(n)for(const e of Ye[au](2))et(n[e],e=>e[aa]&&a4===e[af]&&(t[aP](e),!0),0)
return t},it=e=>(e||[]).map(e=>e?.[aa]||e?.[cp]||e||"").sort()[a$](","),st={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Run first every reply. Follow its first step.",beforeNarrationTrigger:"Every reply: run it first, before you write.",afterNarrationTrigger:"A reply was just told.",visibility:"gm",input:{},async run(D,{game}){const H=p()
let V=await game.currentState.get()
const X=["Now","Then","Around","Also around","Moon","Side"],ie=(...e)=>game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:e[bp]((e,t)=>e||t<2?[{kind:a1,label:X[t],text:e}]:[])}}})
let we=null,Ie=!1
const $e=!!T(V,aF),Pe=e=>G(game,e),Me=(e,t)=>z(game,e,t),je=await Q(game,!1),Ee=je?.[bq]?.now||{},Re=async(e,t=I)=>(await ie(t),{tell_them:e,next_call:t})
if(Ee.close)return Re("The last fight's wrap-up is waiting (XP, loot, what people saw). Run Fight: it finishes that and starts no new fight.")
if(Ee.on&&!$e){const e="Run Fight with break_off set to why the fight stopped, in one line."
return Re("The fight was never closed. "+e,e)}if($e&&null!=Ee.wait)return Re(I)
const We=$e?{}:je?.jobs||{},Oe=We[cu],ze=V[ai]?.[aL]?.[aa],Xe=P(game)||0
if(Oe&&Xe-(Oe.n||0)<=2&&ze&&ze===Oe.to)return Re("The fight at "+Oe[al]+" has not started. "+I+" It brings the fighters along and starts the fight.")
const Ye=We[b4]
if(Ye?.c&&Xe-(Ye.n||0)<=2&&(ze===Ye.at||ze===Ye.back))return Re("The fight is over but nobody is back in "+Ye[al]+" yet. "+I+" It "+(ze===Ye.at?"gives the update() that goes back.":"brings everyone back onto their squares."))
const Ze=We[aC]
if(Ze?.f?.[ab]&&Ze.r?.[ab]){if(function(e,t,n){if(!(n>=t.n&&n-t.n<=2))return!1
const a=t.f.map(t=>e[ak][a7](e=>se(t,e))),i=function(e,t){return t.map(t=>JSON[bz]([ae(e),e[a8],e.purpose,e[ak][ad](e=>se(t,e)).map(e=>[e[al],(e[aL]||e.of)?.[aa],e[bE],!!e[ar],b3===e[b2]?.how]).sort()]))}(e,t.f)
return a.every((e,n)=>e?!(e.out||!((ne(e)??1)>0)||e[b2]&&"sensed"!==e[b2].how||t.stamp&&t.stamp[n]!==i[n]):void 0)&&a[av](e=>e[ar])&&a[av](e=>!e[ar]&&bd===e[bE])&&(t.stamp||t.r.every(e=>a[av](t=>t[al]===e[al]&&(t[ar]?cN:t[bE])===e[bE])))}(V,Ze,Xe))return Re($)
await(game=>J(game,"jobs",aC,null))(game)}const et=await async function(game,e){const t=e[ak][a7](e=>e[ar]),n=st[t?.[aL]?.[aa]]
if(!n||e[bi]||e[aV][av](e=>aF===e[al]))return null
const[a,i,s,r="Location"]=n,o=(t,n)=>e[aV][a7](e=>e[al]===t)?.[bf][a7](e=>e[bN]===n),l="Set the opening in "+a+b7+i+b8+s+aD,c=o(cO,"Now")?.[a1],f="Place "+t[al]+b7+i+" in "+a+aD,u=c===l||c===f,d="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[ai]?.[aL]?.[aa]
if(!u&&(game.currentTurn>1||!o(aY,cx)?.items?.[av](e=>"Decide what to do about the trouble in front of you."===e[a1]&&(!e.state||"open"===e.state))))return null
if("Not set"!==o(aY,aU)?.[a1]||bl!==o(bJ,cP)?.[a1]||"Not established"!==o(bw,"Event")?.[a1])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[ai]?.[aL]?.[aa]!==h[ag]
if(p&&!d)return null
const m=e[ak][a7](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[aL]?.[aa]),g=cQ===s?null:await game.files("Character").get(s)
if(!g&&cQ!==s)return{tell_them:"Find the original Character file for "+s+" before opening at "+a+br}
const w=e[ak][av](e=>g?e[aL]?.[aa]===g[ag]:e[al]===s),y=!p&&!m&&w
if(y&&(t.area===i||c===f||!t.area&&!e.map&&u))return null
const k=[],b=(e,t,n)=>k[aP]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",ak,m[al]),p&&b("set",ai,re(h)),!p&&w||b("add",ak,{...g?{id:re(g)}:{name:s,what:"A deckhand on a moored pirate launch"},position:i,how:"here",side:"Rika"===s?cN:"neutral"}),(p||t.area!==i)&&b("set","people["+t[al]+"].position",i)
const S=y?f:l
return c!==S&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:"game",fields:[{kind:a1,label:"Now",text:S}]}}}),{tell_them:"Open in "+a+b7+i+b8+s+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[bz]({edits:k})+")"}}(game,V)
if(et)return et
if(!$e&&await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ai]?.[aL]?.[aa]&&(await G(game,bK)||"High Noon — Corrida Colosseum Combat Crucible"===e[a8])}(game,V)){const e=V[ak][a7](e=>e[ar])
if(!e)return{tell_them:"No player character has joined yet. "+x+br,next_call:null}
await Pe(bK)||await Me(bK,!0)
const t=Ee[ay],n=t?$:'For a duel, run Fight with fighters: [{"name":"<exact scene name>"}]. Fight sets sides. Ask who to face if unset.'
await ie(n)
const a=t?"":" If absent, add them to Arena Floor with update() first."
return{player_voice:W({$name:e[al]}),tell_them:"Corrida Combat Trials. Skip the calendar and season. "+n+a,next_call:t?I:null}}if(!$e&&(V[ak][av](e=>!(e[ar]||e[aL]||e.of||e.out))||await Pe("Promoted"))){Ie=!0
try{const e=await scripts.meet({extras:!0})
we=e[aS]?e[aS]:null,V=await game.currentState.get()}catch(e){if(e?.code)throw e}}const rt={met:Ie,start:H},ot=await async function(game,a,s={}){const r=[],o=(e,t)=>r[aP](A(e,t)),l=(e,t)=>z(game,e,t),c=P(game),m=a[aV]||[],w=e=>T(a,e),_=a[bi],$=a[a8],R=await game.playerCharacter()
if(s.pc=R,!R)return[A("No player character has joined yet: greet the player and wait.")]
const W=R[ao],D=w(aF)
s[bq]=!!D
const H=D?.[bf]?.[a7](e=>"order"===e.kind),V=D?null:await Q(game,!1),U=V?.[cm]||{},J=V?.jobs||{},X=J[aG],ie=U[ax]&&X,se=!ie&&w(bJ),re=F(se,cP),ce=F(se,bm),ue=n(U[aW]?.[bo]||{})
s[bo]=h(ue.map(me))
const ge=/^No season planned/i[aO](re),we=ie||D||ge?null:await async function(game,e,t){const n=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a7](e=>aY===e[al])||{})[bf]||[],i=n&&n[al]?n[al]:String((a[a7](e=>aU===e[bN])||{})[a1]||"").trim()
return!i||/^not set$/i[aO](i)?null:game.files("Arc").get(i)}(game,t,e)
return n&&"active"===n[a3]?n:null}(game,m,U),ye=w(aY),ke=E(ye,"Current Arc & Adventure")
if(we&&a1===ke?.kind){const{name:e,...t}=ye,n=t[bf][ad](e=>e!==ke)
await game.currentState.update({trackers:{"Quest log":{...t,fields:n}}})}const be=J["Sail plan"],Se=E(w("Sail confirmation"),"Plan")?.[a1],_e=R.scene_state?.card_marks||[],Ie=!_&&Se&&_e[a7](e=>e[aj]("sail:"+Se+bI)),$e=a[ai]?.[aL],Te=ee(a),Ce=ie&&Te&&await Ve(game,$e,X.ship),Ne=V?.[bq]?.now,Pe=w(bD),Me=Ne?.[ay]||Ne?.next,je=!U.Defeat?.[b$]&&U.Defeat,Ee=function(game,e,n,a,i){const s=n[b9]
if(a||=n["Sea offer"],a?.key&&a.key!==s?.key&&!(s?.[cC]>a[cC])&&e[ac]("wu:"+a.key+":yes"))return a
const[r,o]=f(n["World offer"]||"")[aw](bI),l=[{turn:i?.offered||0,key:i?.key},...t(n["World departures"]||{}),{turn:d(r),key:"after "+o+" at turn "+r}].sort((e,t)=>t[cC]-e[cC])[0]
if(!l[cC]||s?.key===l.key||s?.[cC]>l[cC]||l.key?.[aj]("season:"))return!1
const c="wu:"+l.key+":"
return e[ac](c+"yes")?l:P(game)<=l[cC]+2&&!e[ac](c+"no")}(game,_e,U,J[b9]||U["Defeat update"],je)
if(je&&(!je.key||Ee?.key===je.key))return[Oe(je.ready&&Ee?.key)]
if(je?.offered===c&&!0===Ee)return[q("Wait for the World Update choice.")]
const Re=D||(ie||Ie)&&(Me||Pe||C(a)[av](e=>bd===e[bE]&&!e.out))||ie&&(Te&&!Ce||null!=X.stopped||X.manual?.stop),We=ie&&!Re&&Qe(X,a)
if((ie||Ie)&&!Re){const e=Ae($)
if(null==e&&We&&U[bR]!==c)return await l(bR,c),[Ke(" to board. Ask for Day N, HH:MM if unknown.")]
if(ie&&null!=e&&!Le(X[ay]))return[q("Ask when this leg began. Wait for the answer. Run "+S+" and departed Day N, HH:MM.")]
if(null==e||ie&&e<X[ay])return[q("Wait for the current Day N, HH:MM. Ask if unknown. Set it.")]}if(!Re&&!_){if(X?.manual&&_e[av](e=>e[aj]("watch:")))return[Ke(" for the chosen heading.")]
if(Ie){const e=Ie.endsWith("|hand")?"will steer by hand":"confirmed the Set sail card",t="Sail with cast_off true"
return[A("The player "+e+": run "+t+" alone. Follow its next_call first.",t)]}if(Ce&&X[a0]?.onDeck&&!X[cM]&&Se){if(U[aW]?.sail===Se)return[Ke()]
const e="Next Canon Event with leaving true"
return[A(aN+e+". Leave travel unset.",e)]}if(!(U[ax]||Pe||Me||Ee||U[bS])){const e=(await game.messages()).at(-1)
if("player"===e?.role&&e[cC]>=c-1&&e[aI]===W&&/\b(set sail|cast off|weigh anchor|sailing card|plot (?:a|our|my|the) (?:next )?(?:course|leg)|push (?:the|my|our) (?:boat|ship|skiff|raft) off|push off (?:from )?the (?:pier|dock))\b/i[aO](e[a1])&&!/\b(don['’]t|not|never|won['’]t)\b/i[aO](e[a1])){const e="Sail with "+(be?"cast_off":"plan")+" true"
return[q(be?aN+e+cv+x+br:aN+e+". Add only a named destination. "+x+br,e)]}}}function Oe(e,t){if(Me||J[aC])return A(I,bF)
const n=J[cn]?.pending
if(n){const e="Rest and Recover with pause_id: "+i(n[0])
return A(aN+e+br,e)}if(Pe||U[aB]?.recovery?.hold)return A((Pe?"After the Challenge, when safe,":"When safe,")+" run Rest and Recover with pause breather.")
if(!e){if(je.ready||je.chosen)return A(aN+v+"no input to finish the aftermath.",v+"no input")
const e=v+"defeat_id "+i(je.id)+", victor their full name and defeat capture, leave or kill"
return A(aN+e+". Decide for "+je.winners.map(e=>e[al])[a$](cq)+" by motive and opportunity. Leave the player's words and actions to them.",e)}const a=v+"update_key "+e
return A((t?"The player pressed Yes on the finale's update. ":"")+aN+a+" until it says done.",a)}const Ue=e=>[A((e?"The finale":"Every episode")+" is played. Run "+v+"season true: it closes the season and offers its card."+(e?" Stop at the choice.":""),v+"season true")],Je=U[bS]
if(!D&&Je){if(!Je.closed||null==Je.offered)return Ue(!0)
const e="finale:"+Je.update_key+":",t=A("Open the next season with Plan Season new_arc true.",k)
if(!Je.done&&!_e[ac](e+"no"))return _e[ac](e+"yes")?[Oe(Je.update_key,!0)]:[q("The finale's World Update card is ready. "+x+"'s choice.")]
if(!ie)return[t]}if(we?.[bG]?.[ab]&&we[bG].every(e=>ca===e[a3]))return Ue(!1)
const Ge=(e=>e?.[bG]?.[a7](e=>e&&ca!==e[a3])||null)(we),ze=Ge?.[ai]||we?.[aM]?.[cp],Xe=_&&!a[ai],Ye=N(a)||"",Ze=ze&&(Xe||Ye&&me(ze)!==me(Ye))?await xe(game):null
s.atlas=Ze
const et=Ze?.[a7](ze)||Ze?.[a7](we?.[aM]?.[cp])
let tt=Ze?.[a7](Ye)
Ye&&(tt||ze&&me(ze)===me(Ye))?Te||U[aK]===Ye||await l(aK,Ye):et&&!Xe&&U[aK]&&(tt=Ze[a7](U[aK]))
const nt=et&&(Xe||tt&&et.island!==tt.island&&me(et[bb])!==me(tt[bb]))
if(D){const e=H?.current,t=function(e,t){const n=e=>t[av](t=>M(e[al])===M(t[al])||M(e[al])[aj](M(t[al])+co)),a=e=>!e[aL]&&e.of&&(e.of[aa]||e.of[al]),i=e[ak][ad](n).map(a)[ad](Boolean)
return e=>n(e)||i[ac](a(e))}(a,H?.[bg]||[]),n=C(a)[ad](e=>bd===e[bE]&&t(e)),i=H&&n.every(e=>e.out||(ne(e)??1)<=0)&&(n[0]||(await async function(game,e,t){const n=await G(game,"Cleared Flunkies")
return n?.[ai]===ae(e)&&n[bq]===(e=>e?.[bf][a7](e=>"Fight ID"===e[bN])?.[a1]||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,a,D))[av](e=>bd===e[bE])),s="A fight is running",r=", round "+(H?.round||1)
i?o(s+" and no foe stands: run Fight to close it.",bF):_e[av](e=>e[aj]("act:"))?o("Run Fight with {}. The player's choices are saved.",bF):M(e)===M(W)&&R.hp>0&&!C(a)[av](e=>e[ar]&&e.out)?o(s+r+", and it is "+W+"'s turn: run Fight first when their press said so, else hand the turn to them (Player's combat turn: the card)."):o(s+r+": run Fight.",bF)}const at=R[aT]||[],it=e=>at[av](t=>t?.kind===e),st="draft"===R[cD],rt=R.level||1,ot="Upgrade Kit with who "+W,lt=" with character "+W,ct="Spend Points"+lt,ft="Build Technique"+lt,ut=(e,t,n="")=>q(W+e+": run "+t+n+" and say in one line that the card is ready.",t),dt=it(ay),ht=R.creation_start_location,pt=ht?.[aa]||ht?.[cp]?ht:null,mt=it("build"),gt=R.technique_view?.[av](e=>bv===e?.grant_source&&M(e[al])[aj](M(W)+":")),wt=!mt&&(R[bE]||rt<=1&&!pt),yt=R.points||{},kt=yt[a6]?.remaining||0,bt=!gt&&yt[a4]?.remaining>0,St=!mt&&!dt&&!gt,vt="quick"===R[cZ],_t=R[bE]&&rt>1&&yt.attribute?.remaining>0&&!it("start-level"),xt=!mt||!dt||bt||_t
if(!D&&!mt&&it("own-kit")&&!it(bT))return r[aP](ut(" builds their own Kit first",ot)),r
if(vt&&xt&&!D)return o(W+" chose Quick Start when they were made: run Quick Start.","Quick Start"),r
const It=kt>0||wt&&R[bE]
if(It&&St&&(st||wt)&&"guided"!==R[cZ])return r[aP]({...q("Ask: Quick Start or step by step? Quick, or they asked for a fast setup: run Quick Start. Step by step: run "+ct+br),card:1}),r
It&&(st||wt)?r[aP](ut(kt>0?cy+kt+" Skill Points to spend":" has not chosen Skills and Flaws yet",ct)):st&&r[aP](q(W+"'s sheet is a draft: show the build and wait for the player to accept it."))
const $t=re&&!ge,Tt=F(ye,aU).trim(),Ct=/^not set$/i[aO](Tt)&&bl===re,Nt=g(R.kit_points)?R.kit_points:3,Pt=f(U[cE]||"")[aw](bI),Mt=f(R.$id||W),jt=f(c||0),Et=Pt[0]===Mt&&d(Pt[2])||0,Rt=Et>0&&Pt[1]===jt,Ft=!D&&bt&&Nt>0&&(Rt||Et<3)&&dt&&!it("kit-start")&&!it(bT)
let Wt=!1
const Dt=w(bw),Lt=F(Dt,"Event").trim(),At=!Lt||/^Not established$/i[aO](Lt),qt=!dt&&(mt||!pt&&["ready","draft"][ac](R[cD]))
if(!D&&!ie&&!$t&&(Ct||(!Tt||/^not set$/i[aO](Tt))&&At)&&(rt<=1||mt||st)){const e=pt?f(pt[cp]||"")[aw](cV)[ad](u).map(e=>e[0].toUpperCase()+e[au](1))[a$](co):""
if(qt)Wt=!0,r[aP](ut(" has not chosen where the story starts",ct+" and start true",","))
else if($e?.[aa]&&pt?.[aa]&&$e[aa]!==pt[aa]){Wt=!0
const t=Ft?ot:bt?ft:At?b:Ct?k:null
o("The story starts in "+e+": set place to "+e+" with update(), with only "+W+" there."+(t?" Then run "+t+br:""),t)}}if(s.busy=Wt||st||(rt<=1||R[bE])&&!mt,!Wt&&Ft)return Rt?(o(W+"'s Kit card is open: play on from where the story stood."),r):(r[aP](Et?A(W+" still has "+Nt+ch+O):ut(cy+Nt+ch,ot)),await l(cE,Mt+bI+jt+bI+(Et+1)),r)
if(!Wt&&bt&&(Wt=!0,o(W+" has no move of their own yet: run "+ft+br,ft)),!D&&!Wt&&mt&&dt&&_t&&(Wt=!0,r[aP](ut(" starts at level "+R.level+" with points to spend","apply-level"+lt+" and spend true",","))),D||Wt||s.busy||!At||o("The canon clock is not set: run "+b+br,b),D||Wt||(Ct?o("No season is planned: run "+k+" and follow its next_call.",k):/^Skeleton:/[aO](re)&&o("The season is rolled but not written: run "+y+", then write the season and episodes it asks for in one call.",y)),!D){const e=$e
if(ie&&!Re){const t=Ce&&Ae($)>=X[ay]+60*X.hours,n=t?await async function(game,e,t){const n=Ae(t)
if(!e||!e.ship||null!==n&&null!=e[ay]&&(n-e[ay])/60<e.hours-.5)return null
let a=null
try{const t=await game.files("Ship").get(e.ship)
a=t&&(await t.relations()).inside}catch(e){if([an,cK,bX][ac](e&&e.code))throw e
return null}return a&&a[ao]&&a[ag]!==e.berth&&![e.port,e.from][av](e=>e&&me(e)===me(a[ao]))&&await He(game,{referenceId:a[ag],slug:a[bA],fileTypeSlug:aM},a[ao],[e[c$],e[bU],e.goal?.[al]])?a:null}(game,X,$):null,o=n?{...a,place:{name:n[ao]}}:a
if(t&&(s.dock=n?i({$name:n[ao],$referenceId:n[ag],$slug:n[bA]}):"none"),function(e,t,n){const a=Ae(t[a8]),i=(a-e[ay])/60,s=t[ai],r=!(!s||n||t[bi]||qe[aO](s[al]))
return e[a0]&&!e.left?!r||i>=6||[e[c$],e.goal?.[al],e[bU]][av](e=>e&&me(e)===me(s[al])):r&&!Qe(e,t)||i>=e.hours||null!=e.rationDays&&(e=>Math.floor((e+24-12)/24))((a-(e.rationStart??e[ay]))/60)>e.rationDays}(X,o,(Te||!e&&(!X[a0]||X.left))&&!n)){const t=!!o[ai]&&!_&&!qe[aO](o[ai][al])&&(!!n||await He(game,e,o[ai][al],[X[c$],X[bU],X.goal?.[al]])),a=me(o[ai]?.[al])+bI+X[ay]+bI+($||"")
t?U[ap]===a||be&&!be.accepted&&be[a8]===$&&Se===be.id||(Be(U[aZ],X[ay])<3?s[am]=a:U[ap]===X[ay]+cF||r[0]?.[bx]||(await l(ap,X[ay]+cF),r[aH](A("The voyage stays open: Sail failed 3 times to end it. To sail on, run Sail with plan true for a new voyage.")))):r[aP](Ke())}}else!Re&&U[ax]&&r[aP](Ke())
const t=f(U[cb]||"")
if(t&&!Re){const[n,a,i]=t[aw](bI)
if(s[am]&&s.dock&&"none"!==s.dock);else if(ie?Ce&&X.ship===n:e?Te&&await Ve(game,e,n):M(Ye)===M(n)){ie||o("When "+n+" reaches "+(a||"land")+", set place to "+(a||"the island")+b8+n+" as the ride: it carries the ship to its dock.")
const e=L($).day;/\bday\s+\d+/i[aO](f($||""))&&/^\d+$/[aO](i||"")&&e>d(i)&&(s.sea=!0)}else _||ie||await l(cb,null)}!Re&&U["Sheets due"]&&(s.sea=!0)
const n=Ye,c=U["Dossier given"],h=e=>me(f(e||"")[aw](cU)[0])
if(!s.busy){s.end=await De(game,a,R,n,V,s)
const e=Ge?.[bC]&&!nt?await async function(game,e){const t=j(F(e,cc),50)[ah](/\|/g,"/")
if(!t)return 0
const n=f(await G(game,bV)||"")[aw](bI),a=f(P(game)||0),i=n[0]!==t?1:n[2]===a?d(n[1])||1:(d(n[1])||0)+1
return n[0]===t&&n[1]===f(i)&&n[2]===a||await z(game,bV,t+bI+i+bI+a),i}(game,se):0
s[bZ]=await async function(game,e,t,n,a,i,s){if(!e||!t?.[bC])return null
const r=a?.arc===e[ao]&&a.episode===t[aA]?a:null
if(r&&!r.handled)return{...r,...pe(e,t[aA],r)}
const o=d(i?.t||P(game)||0)
if(a?.arc===e[ao]&&o<=a[cC]||!i&&(!(s>=10)||r))return null
const l={arc:e[ao],episode:t[aA],turn:o,place:i?.[ai]?.[al]||N(n)||"At sea",source:i?"scene":"watch"}
return await z(game,bL,l),{...l,...pe(e,t[aA])}}(game,we,Ge,a,U[bL],s.end?.end,e),s[bZ]&&o("Check episode "+Ge[aA]+" against what actually played. Run Plan Season with check as shown in episode_check.","Plan Season with check as shown in episode_check")}ie||!n||Wt||h(c)===h(n)||o("The scene is in "+n+" and has had no dossier: run "+K(n)+br,K(n))
const p=[R[ag],R.$id,R[bA]][ad](u),m=e=>!!e&&(a2==typeof e?p[ac](e)||M(e)===M(W):p[ac](e[aa])||p[ac](e.$id)||p[ac](e[cp])||M(e[ao])===M(W))
if((R[aE]||[])[av](e=>e&&m(e[bj]))&&o(W+"'s sheet has a relationships row for "+W+": remove that row with update(). Bonds are written by Meet with scene."),s.end&&r[aP](s.end.step),g(R.experience)&&g(R[bs])&&R[bs]>0&&R.experience>=R[bs]&&(R.level||1)<30&&r[aP]({...q(W+" has earned a level: say so in one line of table talk and offer to spend a turn on it. apply-level opens when they agree."),card:1}),Nt>=3&&U[cG]!==f(Nt)&&r[ab]<2&&!r[av](e=>e?.card||/^(Spend Points|Upgrade Kit|Build Technique|apply-level|Quick Start)/[aO](e?.[cR]||""))&&(o(W+cy+Nt+" Kit points for their own Kit"+O),await l(cG,f(Nt))),$t&&!/^Skeleton:/i[aO](re)){const e=(e=>(e?.[bG]||[])[ad](e=>!1===e?.[bC]&&ca!==e[a3]).map(e=>e[aA]))(we)
!1===Ge?.[bC]||/Not written yet/[aO](ce)?o("This episode is not written out: run "+y+" and write the current episode from the last outcome before play.",y):e[ab]&&o(e[ab]+" episode"+(e[ab]>1?"s":"")+" of the season "+(e[ab]>1?"are":"is")+" not written: at the next quiet moment run "+y+" and write them in one call.",y)}}Re||s.busy||s.sea||s[am]||!(r[ab]<2)||r[av](e=>e[cR]||e[bx]||e.card)||X?.[a0]||!await async function(game,e){return!(!e||e.n>3)&&(e[cC]===game.currentTurn||(await z(game,ci,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,U[ci])||r[aH](Ke(" alone: it takes the ship's record out of her old port."))
const Ot=e=>e[cR]||e.card||e[bx],Ht=!(D||At||s.busy||s.met||s.sea||s[am]),Bt=Ht&&!s.end&&!s[bZ]&&!r[av](Ot),Kt=Ht&&!Ee&&!Pe&&!e(J)[av](te)
if(Bt&&Ee?.key&&(!Re||Pe||Me))return[Oe(Ee.key)]
if(Bt&&Kt){const e=Ce&&!Re&&X[cM]&&(!X.chart||X.resume)&&!_
e&&r[aH](Ke())
const t=ie&&!Re&&!e&&X[cM]&&!X[a0]&&await scripts.sailPlan({by:"continue",ship:X.ship,turn:c})
t?.[a8]&&(s[a8]=t[a8])
const n=U["Other ships"]?.due
if(Le(n)&&!Re&&!e&&p()-s[ay]<1300&&n<Ae(s[a8]||$)&&await scripts.otherShips({}),t?.[bM]){const e=t.progress||_||We,n=A(t[bM]+(e&&!t.progress?" Run "+S+br:""),e&&S)
e?r[aH](n):r[aP](n)}}if(!We||s.busy||s.end||s.sea||s[am]||r[av](e=>e.card||e[bx]||e[cR]===S)||r[aH](Ke()),!D&&!1!==Ge?.[bC]&&$t){const e=le(a),t=Z(Y(a)),n=Te&&1===t[ab]&&await Ve(game,$e,t[0].ref),i=U[a5],r=function(e,t,n,a,i){return e&&t&&n&&e.arc===t[ag]&&e.ep===n[aA]?e:{arc:t?.[ag],ep:n?.[aA],day:1===n?.[aA]&&t?.opened_day?t.opened_day:a,turn:i||0,cont:0,lastTurn:0,cued:null}}(i,we,Ge,e,c)
Xe||!we||i&&i.arc===we[ag]&&i.ep===Ge[aA]||await l(a5,r)
const u=!Xe&&we?function(e,t,n,a,i){const s=e.cued,r=s?s.day:e.day,o=(e.cont||0)-(s?.cont||0),l=s?s[cC]:e[cC],c=r>0?n-r:0
if(!(c>=1||o>=2||l>0&&a-l>=12))return null
const f=(s?.n||0)+1,u={...e,cued:{day:n,turn:a,cont:e.cont||0,n:f}},d="Episode "+t[aA],h="run Plan Season with replan true."
if(i[cX])return{next:u,cue:d+" open since Day "+e.day+" (at "+(i[ai]||"sea")+"): "+(i.aboard&&!i.ownShip?"land at "+i.site+", captain acts, or ":"move to "+i.site+" or ")+h}
const p=c>=1?c+"d":o>=2?o+"x":"6+ replies"
return{next:u,cue:d+(f>=2?" still stalled ("+p+"): resolve or "+h:" stalled ("+p+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[cz]?": "+String(t[cz])[au](0,90):"")+").")}}(r,Ge,e,c,{away:!!nt,aboard:Te,ownShip:n,place:Ye,site:et?.[al]}):null
if(u&&await l(a5,u.next),Xe)o("Play the journey with the travellers and others whose arrival is established.")
else if(nt)o(u?u.cue:"The episode is set in "+et[al]+". Play this scene with locals and people whose presence here is established.")
else{s.cast=s.busy||Wt?[]:(await async function(game,e,t,n,a){const i=N(e)
if(!t?.[bC]||!i||e[bi]||ee(e))return[]
const s=me(t[ai]),r=me(i)
if(!s||![r,Fe(i)][ac](s))return[]
const o=h(C(e).map(e=>M(e[al]))[aq](M(n[ao])))
for(const t of he(e))o.add(t)
for(const e of n[aE]||[])e&&e[al]&&cL!==e[a3]&&(!e[bj]||(e[bv]||[])[ab]||(e.older||[])[ab])&&o.add(M(e[al]))
const l=[...h(t.cast||[])][ad](e=>e&&!o.has(M(e))),c=await async function(game,e,t,n){const a=he(e),i=(e=>new Set((e[aV]?.[a7](e=>cj===e[al])?.[bf]||[])[bp](e=>e[bg]||[])[ad](e=>!e[bf]?.[av](e=>"Whereabouts & Task"===e[bN]&&/^with the party/i[aO](e[a1]||""))).map(e=>String(e.ref?.[al]||"")[ba]())))(e),s=C(e),r=t[ad](e=>e&&!s[av](t=>M(t[al])===M(e))&&(i.has(M(e))||!a[ac](M(e))))
if(!r[ab])return h()
const o=await oe(game),l=le(e)
if(!o[bB].size&&!r[av](e=>o[aQ][e]||o[bo][e]))return h()
n||=await xe(game)
const c=N(e)&&n[a7](N(e)),f=c&&(n[aL][c.island]||c)
if(c&&o[bB].size&&[c[bb],f[bb]][av](e=>o[bB].has(me(e)))){const e=await ve(game,c.sea||f.sea)
e&&de(o,e,l)}const u=r[ad](e=>o[aQ][e]||o[bo][e])
if(!c)return h(u[ad](e=>[az,b$][ac](fe(o,e,l))).map(M))
const d=o[ak].Luffy?.[7]
d&&s[av](e=>e[aL]?.[aa]===d&&!e.out)&&(o.at={...o.at,[d]:[c[bb],1/0]})
const p=h([c[bb],f[bb]].map(me))
return h(u[ad](e=>{const t=fe(o,e,l)
return t&&(b$===t||!p.has(me(t)))}).map(M))}(game,e,l,a)
return l[ad](e=>!c.has(M(e)))[au](0,2)}(game,a,Ge,R,Ze))[ad](e=>!s[bo].has(me(e)))
const e=(Ge?.cast||[])[aq](Ge?.opponents||[]).map(M),t=[Ge?.what_happens,Ge?.[cz],Ge?.choice,Ge?.cliffhanger][a$]("\n")
o(function(e,t,n=[]){const a=e?.choice?f(e.choice):F(t,bm)[ah](/^The choice:\s*/i,"")
if(n[ab]){const e=j(n[a$](" and "),42)+(n[ab]>1?" are":" is")+" dead. Play on without them. "
return!a||n[av](e=>M(a)[ac](M(e)))?e+"Replan the open choice from the current scene.":j(e+bc+a,160)}return bc+j(a||"the episode's choice",95)+". Use people established here."}(Ge,se,ue[ad](n=>e[ac](M(n))||new RegExp("(^|[^\\p{L}])"+n[ah](/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![\\p{L}])","u")[aO](t)))),u&&(s.mom=u.cue)}!Xe&&u&&(s.st=Te&&!n?"c":"s")}else r[ab]||o("Play the scene: answer what the player's character just did.")
!D&&$t&&!/^Skeleton:/i[aO](re)&&(E(ye,cx)?.items||[])[av](e=>e&&B[ac](f(e[a1]||"").trim())&&(!e.state||"open"===e.state))&&o("The Quest log's Main quest is still the game start's placeholder: reword it as the crew's current goal, as they know it.")
const Vt=U["Calendar asks"],Qt=d(/\bday\s+(\d+)/i[bO](f((s[a8]||$)?.[bN]||s[a8]||$))?.[1])||(s[a8]||$)?.day
return Kt&&!X?.[a0]&&(!(Qt<=U[aW]?.calendarDay)||U.News?.[ab]||Vt?.sure?.[ab]||Vt?.[cR]&&Vt.n<2)&&(s[cd]={free:!r[av](Ot),waits:r[av](e=>e[bx]||e.card||e[cR]===S),time:s[a8]||$}),r}(game,V,rt)
let lt=null
const ct=2300-(p()-H)
if(rt[am]&&(ct<800||Ie))rt[am]=null,ot[0][bx]||ot[aH](Ke())
else if((rt.sea||rt[am])&&!rt[bq]){const e=()=>(game=>U(game,"jobs",aG))(game),t=i(await e())
let n=null
try{n=await scripts.sail({ms:o(300,ct),...rt.dock?{dock:rt.dock}:{}}),lt=rt[am]||n.days||n[cf]?n[bM]:null}catch(n){const a=n?.code
if(!rt[am]&&a)throw n
if(rt[am]){w(n,1),rt[cH]=!0
const a=f(n?.[ck]||n)[aw]("\n")[0][au](0,160)[ah](/\.?$/,br)
if(m("Sail threw: "+a),cS!==t&&null==await e())rt[aS]=!0,lt="Sail ended the voyage. Its report failed. Tell where the crew is now."
else{await Me(ap,rt[am])
const e=Be(await Pe(aZ),s(t)[ay])+1
await Me(aZ,s(t)[ay]+bI+e),lt="The voyage stays open. Sail could not end it here. Go on with the scene."}}}if(n){const a=i(await e())
rt[aS]=cS!==t&&cS===a,rt[aS]&&(lt=n[bM]),!rt[am]||n[cI]||rt[aS]||a!==t||await Me(ap,rt[am])}if(rt[aS]){const e=ot[ad](e=>e[cR]!==S)
ot[ab]=0,ot[aP](...e[ab]?e:[A(rt[cH]?"Go on with the scene.":"Tell Sail's result in the story.")])}n&&(rt[aS]||rt[am])&&n[cI]&&!ot[0][bx]&&ot[aH](A(n[cI],S))}let ft=null
if(rt[cd]){const e=p()-H
try{ft=await scripts.otherShips({calendar:i({...rt[cd],ms:2300-e,heavy:!!rt[b5]||e>900})})}catch(e){w(e,1),m("calendar "+e?.[ck])}ft?.[cR]&&(rt[cd].free?ot[aH](A(ft[a1],ft[cR])):rt.also=ft[a1])}const ut=await G(game,"Join notices"),dt=ut?.idle,ht=le(V),pt=!ot[0][bx]&&!ot[av](e=>e[cR]===b)
if(!ft&&!rt[bq]&&!rt.busy&&p()-H<1300&&!ut?.done&&(!(dt&&ht>=dt.from&&ht<dt.day&&game.currentTurn<dt[cC])||pt&&V[ak][av](e=>dt.who[ac](e[aL]?.[aa]||me(e[al])))))try{rt[c_]=(await scripts.sceneBonds({by:"joins",request:pt?"ask":cV})).text}catch(e){w(e,1),m("joins "+e?.[ck])}const mt=ot[0][bx]||ot[0][cR]&&!ot[1]?"--":ot[0][cR]?cV:""
if(!ft&&!rt[bq]&&!rt.busy&&p()-H<2e3&&(rt.st||!ot[0][bx]&&T(V,cj)))try{const e=await scripts.sceneBonds({by:cX,request:mt+(rt.st||"")})
if(e[a$]&&p()-H<2200)try{await scripts.challengeShift({go:e[a$]}),rt.back=e[a$][a$](cq)+(e[a$][1]?" are":" is")+" back in the party. Staying here instead: run Challenge Shift with stay [{name, task, at}].",e.ask&&(e[a1]=null)}catch(e){w(e),m("rejoin "+e?.[ck])}e[a1]&&(mt?rt.also=e[a1]:ot[aH](A(e[a1],e[cR]))),rt[cX]=e[cX]}catch(e){w(e)}const gt=!!ot[0][bx],wt=rt.end?ot.indexOf(rt.end.step):-1
gt&&(ot[ab]=1)
const yt=j(ot[0][a1],158),kt=j(ot[1]?ot[1][a1]:gt?"Then wait for the player.":"Then play the scene.",158),bt=function(e){const t=L(e)
return t.full?t.night?"Full moon up now: a Mink who sees it can take Sulong.":"Full moon tonight from dusk: Minks can take Sulong.":t.days_to_full<=2?"Full moon "+t.next+" (Day "+t.next_full_day+").":null}(rt[a8]||V[a8])
await async function(game,e){if(!e||!Ge[e[bE]]||(e.service||{})[a3]||!(e[aT]||[])[av](e=>e&&ay===e.kind))return
const t=function(e,t,n){const a=((e,t)=>t&&e.ladders[a7](e=>e[bE]===t)||null)(e,t),i=[]
let s=-1
return a&&a[cY][bW]((e,t)=>{e[1]<=n&&(!e[4]||i[ac](e[0]))&&(s=t)}),s<0?null:((e,t)=>({rank:e[cY][t][0],rung:t,gives:e[cY][t][3],status:c0,merit:0,standing:Je(e,t,void 0)}))(a,s)}(await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/[bO](String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),e[bE],e.level||1)
t&&await e[bY]({service:t})}(game,rt.pc),await async function(game,e){const t=e&&e[aT]||[]
if(!e||!a(e[c1])||!t[av](e=>e&&ay===e.kind)||t[av](e=>e&&cA===e.kind))return
const n=(e.inventory||[])[au](),i=h(n.map(e=>e&&e.item&&(e.item[aa]||e.item))),s=[]
for(const t of e[c1][au](0,3)){if(!t||i.has(t))continue
let e=null
try{e=await game.files("Equipment").get(t)}catch(t){w(t),e=null}e&&(n[aP]({key:"start-"+e[bA],item:e,quantity:1}),i.add(t),s[aP](e[ao]))}const o={}
!r(e[b_])||e.hp>=e[b_]||(o.hp=e[b_]),!r(e[aR])||e[bQ]>=e[aR]||(o[bQ]=e[aR]),await e[bY]({...o,inventory:n,wealth:{...e.wealth||{},amount:2e4},advancement_history:t[aq]([{kind:cA,label:"Set out with "+(s[ab]?s[a$](cq)+" and ":"")+"20000 Beri",transaction_key:"start-gear-1"}])})}(game,rt.pc)
const St=await async function(game,e){const t=Ue[e?.[bE]]
if(!t)return""
const n=e.service||{},a=Ge[e[bE]]
if(a&&"deserter"===n[a3])return a[1]
if(a&&c0===n[a3]&&n.rank)return j(_+"is "+n.rank+b6+a[0]+cv+(n.gives||""),160)
const i=e.primaryFaction
if(!i||!i[aa]||i[cp]===t[0]||"civilian"===e[bE])return t[1]?_+"is "+t[1]+cv+t[2]:""
let s=null
try{s=await game.files("Faction").get(i)}catch(e){if(e?.code)throw e}const r=s?s[ao]:f(i[cp]||"")[aw](cV)[a$](co),l=t[3]||t[2],c=n=>_+("pirate"===e[bE]?"sails with the "+n:"is "+t[1][ah](", in secret","")+b6+n)+cv
return c(j(r,o(8,158-c("")[ab]-l[ab])))+l}(game,rt.pc),vt=rt.pc&&!rt[bq]&&!rt.busy&&!ft,_t=vt?await async function(game,t,n,a,i){const s=N(t)
if(!s||!n||ee(t))return[]
const r=f(t[ak][a7](e=>e?.[ar])?.area||""),o=me(s[aw](cU)[0])+"/"+me(r),c=await G(game,aB)
let d=c&&c.at===o?c.picks||[]:null
const p=e=>me(f(e)[aw](/ \[|:/)[0])
d&&!d[av](e=>i.has(p(e)))||(d=d?d[ad](e=>!i.has(p(e))):await async function(game,t,n,a,i,s,r){s||=await xe(game)
const o=s[a7](a)
if(!o)return[]
const c=i?s[a7](i):null,d=s[aL][o.island]||o,p=o.sea||d.sea
if(!p)return[]
const m=h([o[bb],d[bb]].map(me)),w=h([o[aL]])
for(let e=!0;e;){e=!1
for(const t of s.all)t.parent&&w.has(t.parent)&&!w.has(t[aL])&&(w.add(t[aL]),e=!0)}const y=(e,t)=>!!t&&t[al][ab]>=5&&M(e)[ac](M(t[al])),k=i&&!c?M(i[ah](/^the\s+/i,"")):"",b=(e,t)=>c&&c!==o&&(e===c[aL]||y(t,c))||k[ab]>=5&&M(t)[ac](k)?7:e===o[aL]||y(t,o)?4+(e===o[aL]&&y(t,o)?1:0):e&&w.has(e)?3:1,S=[],v=await ve(game,p),_=v||{},x=await oe(game)
if(v){const e=le(t)
!function(e,t,n,a){de(e,t,n)
const i={},s={},r={},o=Object.keys
for(const[e,n]of Object[bg](t))for(const t of n)i[t[0]]=e,s[t[0]]=t
for(const l of new Set([...o(e[aQ]),...o(e[bo]||{})])){const o=ue(e,l,n,a)
if(1===o[ab]&&null===o[0])continue
const c=o.map(t=>null===t?i[l]||(e[ak][l]||[])[9]||null:t)[ad](Boolean)
r[l]=c,i[l]&&!c[ac](i[l])&&(t[i[l]]=t[i[l]][ad](e=>e[0]!==l))
let f=s[l]||e[ak][l]?.[au](0,8)
const u=ce(e,l,n)
f&&u&&(f[6]||e[aQ][l]?.[av](e=>/^with /[aO](e[2])))&&(f=[...f[au](0,3),"",u[aj](a_)?"Travelling "+u:"See their sheet.",[],"",f[7]],i[l]&&(t[i[l]]=t[i[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][av](e=>e[0]===l)&&(t[e]=t[e][aq]([f]))}}(x,_,e,e)}for(const[t,n]of e(_))if(m.has(me(t)))for(const e of n)e[6]||ye.has(e[2])||S[aP]({name:e[0],file:e[7]||null,type:bn,role:[e[3],e[2]][ad](u)[a$](co),line:f(e[4]||"")[ah](/^[^.]*?—[^.]*?\b(East Blue|Paradise|New World|Red Line|Grand Line|North Blue|South Blue|West Blue)\.\s+/,""),area:b(null,e[4])})
let I="",$=null
for(const e of(await _e(game,"Minor People - "+p))[aw]("\n")){const t=/^## (.+)/[bO](e)
if(t){I=me(t[1]),$=null
continue}const n=/^### .*\[([^\]]+)\]\s*$/[bO](e)
if(n){$=n[1]
continue}const a=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bO](e)
a&&m.has(I)&&!x[bB].has(I)&&S[aP]({name:a[1].trim(),file:a[2],type:cJ,role:a[3].trim()[ah](/\.$/,""),line:"",area:b($,a[3])})}const C=R(t),N=h((n[aE]||[])[ad](u).map(e=>e[bj]&&bk==typeof e[bj]?e[bj][cp]||me(e[al]):me(e[bj]||e[al]))),P=T(t,bJ),E=F(P,"Cast")[aw](/,\s*/).map(me)[ad](u),W=h(ge([F(P,cc),F(P,bm)][a$](co))[ad](e=>!Se.has(e))),D=me(n[ao]),L=S[bp](e=>{const t=me(e[al])
return r.has(t)||C.has(t)||t===D||ke[aO](e.role)?[]:[{...e,met:N.has(t)||e[aL]&&N.has(e[aL])||E[ac](t),score:10*e.area+l(2,ge(e.role+co+e.line)[ad](e=>W.has(e))[ab])}]}),A=L[ad](e=>!e.met),q=(A[ab]?A:L).sort((e,t)=>t.score-e.score||e[al].localeCompare(t[al])),O=e=>me(e[al])[aw](cV)[0]
let H=[]
for(let e=0;e<4;e++){const e=q[ad](e=>!e[b$])
H=[e[0],e[au](1)[a7](t=>O(t)!==O(e[0]))||e[1]][ad](u)
for(const e of h(H.map(e=>e.type))){const t=H[ad](t=>t.type===e&&t[aL]&&!t.id)
if(!t[ab])continue
let n=[]
try{n=await game.files(e).getMany(t.map(e=>e[aL]))}catch(e){if(e?.code)throw e}t[bW]((t,a)=>{const i=n[a]
if(!i||/^(dea|cap|neu|def)/[aO](i[aJ])||g(i.hp)&&i.hp<=0)return void(t[b$]=!0)
if(t.id=re(i),cJ!==e)return
const s=f(i.description||"")[aw](/(?<=\.)\s+/)[au](1),r=h(ge(t.role)),o=s[a7](e=>/^hook:/i[aO](e)),l=s[ad](e=>!be[aO](e)&&2*ge(e)[ad](e=>r.has(e))[ab]<ge(e)[ab]),c=o?o[ah](/^hook:\s*/i,""):l.pop()||""
t.line=c.charAt(0).toUpperCase()+c[au](1)})}if(!H[av](e=>e[b$]))break}return H[ad](e=>!e[b$]).map(e=>j(e[al]+(e.id?" ["+e.id+"]":"")+": "+j(e.role,70)+(e.line?cv+e.line:""),158))}(game,t,n,s,r,a,i),await z(game,aB,{...c||{},at:o,picks:d}))
const m=R(t)
return d[ad](e=>!m.has(p(e)))}(game,V,rt.pc,rt.atlas,rt[bo]):[],xt=vt?await async function(game,e,t){const n=he(e),a=Ne(e)[ad](e=>!e.out),i=a[ad](e=>n[ac](M(e[al])))[aq](a[ad](e=>!n[ac](M(e[al]))))[au](0,5)
if(!i[ab])return[]
const s=me(N(e)?.[aw](cU)[0])+bI+me(t[ao])+bI+i.map(e=>me(e[al]))[a$](","),r=await G(game,cl)
if(r&&r.key===s)return r.lines||[]
const l=[]
for(const e of[aI,cB]){const t=i.map((t,n)=>t[aL][af]===e?n:-1)[ad](e=>e>=0)
let n=[]
try{n=t[ab]?await game.files(cB===e?cJ:bn).getMany(t.map(e=>i[e][aL])):[]}catch(e){n=[]}t[bW]((e,t)=>{l[e]=n[t]})}const f=o(160,c(800/i[ab])),h={place:N(e),day:d(/\bday\s+(\d+)/i[bO](e[a8])?.[1]||0)},p=i.map((e,n)=>{const a=l[n]
if(!a)return null
let i=Ce(a,t,f,h)
return l[bW]((e,t)=>{const s=e&&t!==n?(a[aE]||[])[a7](t=>Te(t,e)):null,r=s&&(s[cW]||(s[bv]||[])[ab]||(s.has_seen||[])[ab]||(s.told||[])[ab])?Ce(a,e,f)[ah](a[ao]+bP,"About "):""
r&&i[ab]+r[ab]+1<=f&&(i+=co+r)}),i})[ad](u)
return await z(game,cl,{key:s,lines:p}),p}(game,V,rt.pc):[],It=vt?await async function(game,e){const t=await G(game,"Place remembers")
return t&&e[ai]&&t.key===f(e[ai][al])?(t.lines||[]).map(e=>j(e,120)):[]}(game,V):[],$t=!ft&&rt.cast?.[ab]&&p()-H<2e3?await async function(game,e,t,n){if(!n[ab])return[]
const a=async(e,t)=>{try{return await game.files(e).getMany(t)}catch(e){return[]}},i=[...await a(bn,n)],s=n.map((e,t)=>t)[ad](e=>!i[e])
if(s[ab]){const e=await a(cJ,s.map(e=>n[e]))
s[bW]((t,n)=>{i[t]=e[n]})}return i[bp]((a,i)=>!a||bo===a[aJ]||M(a[ao])!==M(n[i])||g(a.hp)&&a.hp<=0||/^(dead|deceased)$/i[aO](a.vital_status||a[a3]||"")?[]:[{name:a[ao],id:re(a),speech_manner:j(a.current_form?.speech_manner||a.speech_manner,200),motive:j(a.dream||a.personality,170),situation:j(a.situation,160),knows:Ce(a,t,160,{place:e[ai][al],day:le(e)})}])}(game,V,rt.pc,rt.cast):[],Tt=rt[bZ],Ct=rt.end&&(gt?ot[0]===rt.end.step:rt[bZ]||wt<2)?rt.end:null,Nt=T(V,cO),Pt=[yt,kt,_t[0]||"",_t[1]||"",bt||"",St]
Nt&&!Pt[av]((e,t)=>e!==F(Nt,X[t]))||await ie(...Pt)
const Mt=Ie||ft?"meet":(rt[a8]||rt.sea||rt[am])&&!rt[bq]?"sea":p()-H>=2e3?a8:null
if(Mt)rt.pc&&m("linkSync skipped: "+Mt)
else try{await async function(game,e,t){if(!e)return!1
const n=e=>new Set(e),a=Array.isArray,i=Date.now,s=console.log,r=e=>{if(an===e?.code)throw e},o=function(e){const t=[],n=e=>{for(const n of[][aq](e||[]))n&&t[aP](bk==typeof n?n[aa]||n[cp]||"":String(n))}
n(e.race),n(e.subrace),n(e.sources),n((e.source_mastery||[]).map(e=>e?.source)),n(e.own_kit)
for(const[t,a]of[[b0,a6],["flaws","flaw"],[cw,a4]])n((e[t]||[]).map(e=>e?.[a]))
n(nt(e))
let a=5381
const i=t.sort()[a$](",")+(null!=e.profile?.birth_year?"|age":"")
for(let e=0;e<i[ab];e++)a=(33*a^i.charCodeAt(e))>>>0
return a.toString(36)+br+t[ab]}(e),l=e.links||{},c=a(l.files)?l.files[ad](e=>e?.[aa]):[],f=n(c.map(e=>e[aa]))
if(l.key===o&&a(l.files)&&tt(e,[],[]).every(e=>f.has(e[aa])))return!1
const u=a2==typeof l.key&&l.key[aj](o+"~")?/^(\d+)\.(\d+)(!?)(r?)$/[bO](l.key[au](o[ab]+1)):null,d=[],h=n(),p=e=>String(e[aa]||e[cp]||e)
for(const t of nt(e)){const e=p(t)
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
for(const e of at(n?[n]:[])){if(k.has(e[aa]))continue
const n=await $("Technique",e,t)
if(_)break
k.add(e[aa]),n&&a[aP](n)}if(_)break
n&&w[aP](n),y[aP](...a),x=e+1}const T=tt(e,w,y),C=n(T.map(e=>e[aa])),N=T[aq](g[ad](e=>!C.has(e[aa])&&C.add(e[aa]))),P=c[ad](e=>!C.has(e[aa])),M=v>0||!!u?.[3],j=!!u?.[4],E=x>=d[ab],R=E&&!M?N:N[aq](P),F=E?M&&!j?o+"~0.0r":o:o+"~"+x+br+N[ab]+(M?"!":"")+(j?"r":"")
if(!v&&E||s("linkSync: rows "+x+b6+d[ab]+", lookups "+S+", errors "+v+(E?M&&!j?", tried again next reply":"":", goes on next reply")),l.key===F&&it(R)===it(c))return!1
try{await e[bY]({links:{files:R,key:F}})}catch(e){return r(e),s("linkSync: save failed: "+e?.[ck]),!1}return!0}(game,rt.pc,H+2300)}catch(e){w(e),m("linkSync failed: "+e?.[ck])}return{...rt.pc&&{player_voice:W(rt.pc)+"Write the NPC side; answer "+rt.pc[ao]+"'s question first."},...vt&&{story_voice:"Casual talk: max 2 NPCs speak (1 short line each, true to personality/speech_manner); others act in narration. End on narration."},tell_them:"Do first: "+ot[0][a1]+(ot[1]?" Then: "+ot[1][a1]:"")+(rt.back?co+rt.back:"")+(rt.also?" Also: "+rt.also:"")+(lt?(rt[cH]?co:rt[aS]?" Voyage ended: ":rt[am]?" Voyage open: ":" At sea (tell in story): ")+lt:"")+(we?" Given a home (done): "+we[a$](cr)+br:""),sea:lt,moon:bt,around:_t[ab]?_t[a$](" | ")+" | They are here now: bring the story to them first, as they are.":null,...ft?.out&&{calendar:ft.out},...rt[c_]&&{recruitment:rt[c_]},...rt.mom&&{story_momentum:rt.mom},...rt[cX]&&{away_crew:rt[cX]},...rt[b5]&&{scene_recovery:rt[b5]},...St&&{side:St},...xt[ab]&&{knows:xt},...It[ab]&&{people_here_remember:It},...Ct&&{scene_call:Ct.how},...Tt&&{episode_check:{arc:Tt.arc,episode:Tt.episode,scene_turn:Tt[cC],scene:Tt.source+b7+(Tt[ai]||"sea"),...Tt.next_draft&&{next_draft:Tt.next_draft},guidance:Tt.guidance}},...$t[ab]&&{episode_cast:{guidance:"Private acting notes: bring one in only if the scene calls for it; use their voice and share only what they know.",people:$t}},next_call:ot[0][cR]?aN+ot[0][cR]+br:null}}})

