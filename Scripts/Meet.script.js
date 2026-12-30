// $craft {"referenceId":"01a1e34b-d175-74bc-aab1-2a2c22fbdca1","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="$referenceId",ac="referenceId",ad="filter",af="includes",ag="name",ah="fileTypeSlug",ai="Character",aj="place",ak="file",al="slice",am="replace",an="concat",ao="toLowerCase",ap="$name",aq="NPC",ar="people",au="startsWith",av="Run Meet again with no input.",aw=" ",ax="gone from the story",ay="island",az="push",aA="Auto NPCs",aB="description",aC="relationships",aD="split",aE="some",aF="person",aG=" (",aH="entries",aI="isPlayer",aJ="Faction",aK="Monster",aL="join",aM="faction",aN=", ",aO="unknown",aP="test",aQ="find",aR="findIndex",aS="region",aT="places",aU="; ",aV="npc",aW="Dead: history only, not here.",aX="Where now",aY="trails",aZ="trackers",a$="Dossier given",a_="; real name: ",a0="with ",a1="role",a2="forEach",a3="enemy",a4="update",a5="Script Data - People of ",a6="location",a7="Location",a8="heard of",a9="Script Data - Factions",ba="knows_as",bb="No canon person fits: ",bc="score",bd="Meeting",bf=".",bg="dead",bh="Promoted",bi="storyline",bj="has seen is full: ",bk="character",bl="marks",bm="$slug",bn=")",bo="flatMap",bp="details",bq="remembered",br="has_seen",bs="Index - ",bu=" - World",bv="ship-compartment",bw="stringify",bx="level",bz="/Rpg-layer/NPCs",bA="tell_them",bB="Place remembers",bC="run_again",bD="currentState",bE="Given a home: ",bF=": ",bG="people_here_remember",bH="History only. ",bI="Player faction",bJ="sort",bK="heard",bL="learned",bM="personal_attachment",bN="exec",bO="gone",bP="Valor combat",bQ="object",bR="type",bS="pack",bT="splice",bU="thread",bV="lore",bW="member",bX="kind",bY="fields",bZ="side",b$="about",b_="Scene knows",b0="trim",b1="Blues",b2="tags",b3="gender",b4="Talk heard",b5="Party",b6="remembered_older",b7="world",b8="status",b9=": met them",ca="isInteger",cb="hidden",cc="Adventure",cd="former",cf="Deck news",cg="Scene end",ch="crew",ci="At sea: ",cj="ship",ck=" is ",cl="Ship",cm="Day ",cn="scene",co="primaryFaction",cp="#",cq="label",cr="unplaced",cs="every",cu="neutral",cv="$fileTypeSlug",cw="disclose",cx="speech_manner",cy="Offered",cz="All met",cA="records"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),r=a&&a[e]&&a[e][n]
return null==r?null:JSON.parse(JSON[bw](r))}
async function a(game,e,n,a){const r=await t(game,!0),o={...r&&r[e]||{}}
if(null==a||""===a){if(!(n in o))return
delete o[n]}else o[n]=a
await r[a4]({[e]:o})}const r=(game,e)=>n(game,bl,e),o=(game,e,t)=>a(game,bl,e,t),i=(game,e)=>n(game,"jobs",e),s=(game,e,t)=>a(game,"jobs",e,t),l=e=>e&&e[bm]&&e[ab]?e[bm]+cp+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[aa];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[aa]>>2]|=128<<t[aa]%4*8,a[16*n-2]=8*t[aa]
const r=[],o=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)r[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,s=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[aa];e+=16){let t=i,n=s,f=l,d=c
for(let i=0;i<64;i++){const s=i>>4,l=0===s?i:1===s?(5*i+1)%16:2===s?(3*i+5)%16:7*i%16,c=d,p=o[4*s+i%4],h=t+(0===s?n&f|~n&d:1===s?n&d|f&~d:2===s?n^f^d:f^(n|~d))+r[i]+a[e+l]|0
d=f,f=n,n=n+(h<<p|h>>>32-p)|0,t=c}i=i+t|0,s=s+n|0,l=l+f|0,c=c+d|0}return[i,s,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aL](""))[aL]("")}(e[ab])[al](0,8):null
async function c(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bN](String(n.content||"")),o=a&&JSON.parse(a[1])
if(!o?.[aY]||!o[ar])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const i=await r(game,aX)||{},s=e(i.wait||[])
for(const e of s)for(const t of o.needed_by?.[e]||[])s.add(t)
const l=e(),c=e()
for(const e of Object.values(i.conflicts||{})){for(const n of e[ar]||[]){const a=e.names?.[n]||t(o[ar])[aQ](e=>o[ar][e][7]===n)
a&&(l.add(a),o[aY][a]||=[])}for(const t of e[aT]||[])c.add(t)}return{unplaced:l,places:c,wait:s,review:t(i.review||{}),local:i.local||[],uncertain:i.uncertain||[],passengers:i.passengers||{},instead:e(t(i.instead||{})),trails:o[aY],people:o[ar],at:i.at||{},off:e(i.off||[]),dead:i[bg]||{}}}const f=e=>{const t=e&&e.time
return t&&Number[ca](t.day)?t.day:Number((/\bday\s+(\d+)/i[bN](String(t&&(t[cq]||t)||""))||[0,1])[1])}
function d(e,t,n){if(e[cr]?.has(t))return aO
const a=e[ar][t]?.[7],r=e[aY][t]||[],o=e.at[a]
if(e.passengers?.[a]?.[1]>(o?.[1]??-1))return aO
let i=o?.[0]||null
if(i?.[au](a0)){const t=r[aQ](e=>e[0]===o[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,s,l]of r)t>(o?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aO:e.off.has(l)||e.wait?.has(l)?i?.[au](a0)&&(i=aO):s[au](a0)||(i=s))
return i}function p(e,t,n,a){if(!a&&e[bg]?.[t])return bO
const r=d(e,t,n)
if(r?.[au](a0)){const t=r[al](5)
return!a&&!e[bg]?.[t]&&p(e,t,n,1)||aO}return ch===r?(a||0)<2&&p(e,"Luffy",n,(a||0)+1)||null:r}function h(e,t,n,a){const r=[p(e,t,n)]
if(a<=n)return r
const o=e[aY][t]||[],i=ch===e.at[e[ar][t]?.[7]]?.[0]||o[aE](e=>ch===e[2]),s=d(e,t,n),l=s?.[au](a0)?s[al](5):null,c=i||l?o[an](i&&e[aY].Luffy||[],e[aY][l]||[])[bJ]((e,t)=>e[1]-t[1]):o
for(const[,o]of c)if(o>n&&o<=a){const n=p(e,t,o)
r[af](n)||r[az](n)}return r}function u(e,t,n,a){!function(e,t,n){if(e[aT]?.size)for(const[a,r]of Object[aH](t))if(e[aT].has(Y(a)))for(const[t]of r)p(e,t,n)||(e[cr].add(t),e[aY][t]||=[])}(e,t,n)
const r={},o={},i={},s=Object.keys
for(const[e,n]of Object[aH](t))for(const t of n)r[t[0]]=e,o[t[0]]=t
for(const l of new Set([...s(e[aY]),...s(e[bg]||{})])){const s=h(e,l,n,a)
if(1===s[aa]&&null===s[0])continue
const c=s.map(t=>null===t?r[l]||(e[ar][l]||[])[9]||null:t)[ad](Boolean)
i[l]=c,r[l]&&!c[af](r[l])&&(t[r[l]]=t[r[l]][ad](e=>e[0]!==l))
let f=o[l]||e[ar][l]?.[al](0,8)
const p=d(e,l,n)
f&&p&&(f[6]||e[aY][l]?.[aE](e=>/^with /[aP](e[2])))&&(f=[...f[al](0,3),"",p[au](a0)?"Travelling "+p:"See their sheet.",[],"",f[7]],r[l]&&(t[r[l]]=t[r[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][aE](e=>e[0]===l)&&(t[e]=t[e][an]([f]))}return i}const m=String,g=Boolean,w=Object.keys,y=Object.values,b=Object.entries,k=Object.fromEntries,$=JSON.stringify,S=JSON.parse,N=Set,P=(e,t)=>e.files(t),v=e=>e[bD].get(),_={next_call:null,run_again:null},C=async(e,t,n)=>{try{return n?await P(e,t).get(n):null}catch(e){return null}},I=async e=>{try{return(await e.currentLocation())?.[ap]||null}catch(e){return null}},j=async e=>{try{return await v(e)}catch(e){return null}},x=e=>le(e)[aD](aw),M=e=>x(e).map(ce),W=e=>x(e)[ad](e=>e[aa]>2&&!se.has(e)).map(ce),T=e=>{throw new Error(e)},L=e=>(e[aZ]||[])[aE](e=>bP===e[ag]),D=e=>bg===e?.operationAvailability,A=async(e,t)=>{const n=/```json\s*([\s\S]*?)```/[bN](await qe(e,t))
return n?S(n[1]):{}},B=(e,t,n)=>P(e,t).getMany(n),O=e=>(e?.[ar]||[])[ad](e=>e&&!e[aI]&&!e[ak]&&!e.of&&!e.out),E=e=>e[aa]>120?e[al](0,119)+"…":e,R=e=>e?aw+e+" more settle next reply.":"",F=/^- (.+?)(?: \[([^\]]+)\])? [—–-] (.+)$/,G=async(e,t,n)=>{let a=""
for(const r of(await qe(e,"Minor People - "+t))[aD]("\n")){const e=/^## (.+)/[bN](r)
if(e){a=e[1][b0]()
continue}const t=F[bN](r)
t&&n(a,t[1][b0](),t[2]||null,t[3][b0]())}}
function z(e,t){const n=Y(t)
return(e||[])[aQ](e=>{const t=e&&e[aF]
return!!e&&(t?bQ==typeof t?t.slug===n||m(t.slug||"")[au](n+"-")||Y(e[ag])===n:m(t)[aD](cp)[0]===n:Y(e[ag])===n)})||null}function q(e,t){return!!z(e[aC],t)}async function H(game,e){if(!e)return[]
try{const e=(await A(game,"Script Data - Season Tables")).PLACES
if(e[aa]&&e[cs](e=>e?.[0]&&Z[af](e[1])&&Array.isArray(e[2])))return e}catch(e){}const t=await Je(game),n=t[ak][Y(e)]||t[ak][K(e)]
return n?.sea?[[n[aS],n.sea,[e]]]:[]}let J={}
async function U(game){return J=await A(game,"Script Data - Town Map"),J}const V=e=>String(e??"")[ao]().normalize("NFD")[am](/[\u0300-\u036f'’"]/g,"")[am](/[^\p{L}\p{M}\p{N}]+/gu,"-")[am](/^-|-$/g,""),K=e=>{const t=V(e)
return J[t]||t},Y=V,Z=["East Blue","Paradise","New World","Red Line","Blues"],Q=/\b(mob|crowd|gang|squad|band|horde|patrol|(?:troop|guard|marine|soldier|knight|pirate|bandit|ninja|grunt|thug|raider|warrior)s?|sentr(?:y|ies)|samurai|mercenar\w*|militia|army|navy|watchm[ae]n|folk|people|children|kids|men|women|crew|famil(?:y|ies)|couple|pair|trio|group|townsfolk|hands|boys|girls|(?:sea|[a-z]{4,})men)\b/,X=/\b[a-z]{3,}(?:[eo]rs|ants|ens|als|ons|ists)\b/,ee=/\b(few|several|bunch|handful|dozen|two|three|four|five|many)\b/,te=(e,t)=>{const n=le(e),a=le(t)
return/\s+\d+$/[aP](m(e||"")[b0]())||Q[aP](n)||X[aP](n)&&(!a||Q[aP](a)||ee[aP](a)||X[aP](a))},ne=new N(["legend","saga-boss","boss","crew"]),ae=[/\b(dock\w*|fish\w*|farm\w*|labou?rer|porter|bartender|barkeep|barmaid|villager|sailor|worker|cook|maid|servant|butler|shop\w*|merchant|vendor|trader|peddler|innkeeper|bar|carpenter|smith)\b/,/\b(noble\w*|king|queen|lord|lady|official|mayor|minister|aristocrat|royal|prince|princess|count|duke|governor)\b/,/\b(fixer|broker|smuggl\w*|thug|bandit\w*|crook|thief|dealer|informant|gambler|swindler|outlaw)\b/],re=e=>ae[aR](t=>t[aP](e)),oe=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face)\b/i,ie=/\b(infant|baby|toddler|pet|dog|puppy|cat|parrot|animal|deceased|dead|corpse)\b/,se=new N("the and who for with from that this their his her its man woman person someone one local old young town village city red blue green black white yellow grey gray brown golden".split(" ")),le=e=>V(e)[am](/-/g,aw),ce=e=>e[aa]>4&&e.endsWith("s")?e[al](0,-1):e
function fe(e,t){if(Math.abs(e[aa]-t[aa])>1||e[aa]<5)return!1
let n=0,a=0,r=0
for(;n<e[aa]&&a<t[aa];)if(e[n]!==t[a]){if(++r>1)return!1
e[aa]>t[aa]?n++:(t[aa]>e[aa]||n++,a++)}else n++,a++
return r+(e[aa]-n)+(t[aa]-a)<=1}async function de(game,e){const t=[],n=await A(game,a5+e),a=n.regions||{},r={},o=(n,a,r)=>{const o=ax===n[6]
t[az]({name:n[0],file:n[7]||null,type:ai,role:o?n[6]:[n[2],n[3],n[4]][ad](Boolean)[aL](aN)+(!r&&n[6]?aG+n[6]+bn:""),does:le(n[4]||"")+(!r&&n[6]?aw+le(n[6]):""),place:a,sea:e,rank:n[2],...r?{rove:!0}:{},out:g(n[6])})}
for(const e of y(n.roving||{}))for(const t of e)o(t,"no fixed post",1)
for(const[e,t]of b(a))for(const n of t)r[n[0]]=[e,n]
const i=await ze(game),s=u(i.W,a,i.day,i.day)
for(const[e,t]of b(s))r[e]&&1===t[aa]&&bO===t[0]&&a[r[e][0]][az](r[e][1][al](0,6)[an]([ax],r[e][1][al](7)))
for(const[e,t]of b(a))for(const n of t)o(n,e)
await G(game,e,(n,a,r,o)=>t[az]({name:a,file:r,type:r?aq:null,role:o,place:"At sea"===n?ci+e:n,sea:e}))
for(const e of t)(i.W[bg][e[ag]]||ax===e[a1])&&(e[bO]=e.out=!0,e[aj]="",e[a1]=aq===e[bR]?aW:ax)
return t[ad](e=>!e[bO]&&aq===e[bR]&&i.W[aT].has(Y(e[aj]))?((i.W.minor||=new Map).set(le(e[ag]),e[ag]),!1):!i.W[cr].has(e[ag])||e[bO])}const pe={person:"Character",npc:"NPC",faction:"Faction",pack:"Monster",place:"Location",thread:"Adventure",storyline:"Adventure",lore:"Lore",item:"Equipment"}
async function he(game,e){return(await async function(game,e){const t={}
e[a2]((e,n)=>{e&&e[ak]&&e[bR]&&(t[e[bR]]=t[e[bR]]||[])[az](n)})
for(const[n,a]of Object[aH](t)){let t=[]
try{t=await game.files(n).getMany(a.map(t=>e[t][ak]))}catch(e){t=[]}a[a2]((n,a)=>{const r=t[a],o=e[n]
o.id=l(r),o[ag]=o[ag]||r?.[ap],r?.rank_held&&(o.rank=r.rank_held)})}return e}(game,e.map(e=>({...e,type:e[bR]||pe[e[bX]]}))))[ad](e=>e.id).map(({name:t,id:n,file:a,type:r,...o})=>({name:t,id:n,...e[0]&&e[0][bX]?{}:{type:r},...o}))}const ue=/\b(north|south|west) blue\b/,me=e=>{const t=le(e)
return t?Z[aQ](e=>t===le(e)||(aw+t+aw)[af](aw+le(e)+aw))||(ue[aP](t)?b1:null):null}
async function ge(game,e){const t=e?[le(e),le(K(e))][ad](Boolean):[],n=new N(t)
let a=null,r=!1,o=e
for(const[o,i,s]of await H(game,e))t[aE](e=>e===le(o)||s[aE](t=>(aw+e+aw)[af](aw+le(t)+aw)))&&(n.add(le(o)),a=a||i,r=!0)
if(!a&&(a=me(e),!a)){const t=await j(game)
if(t&&(!e||t[aj]?.[ag]&&le(e)===le(t[aj][ag]))){const e=(t[aZ]||[])[aQ](e=>"On Ship"===e[ag])?.[bY]?.[aQ](e=>/current sea/i[aP](e[cq]))
o=[t[aj]?.within,e?.text,...(e?.[aH]||[])[bo](e=>[e?.ref?.[ag],...(e?.[bY]||[]).map(e=>e.text)])][ad](Boolean)[aL](aw),a=me(o)}}if(a&&!r){n.add(le(ci+a)),b1!==a&&n.add(le(a)),"Paradise"!==a&&"New World"!==a||n.add(le("Grand Line "+a))
const e=ue[bN](le(o))
e&&n.add(e[0])}return{sea:a,atPlace:e=>n.has(le(e[aj]))}}const we=async(game,e)=>{let t=[]
for(const n of e)t=t[an](await de(game,n))
return t},ye=[[1,"Hired Thug","flunky"],[2,"Bandit","flunky"],[2,"Merchant","flunky"],[2,"Pirate Deckhand","flunky"],[2,"Servant","flunky"],[2,"Town Guard","flunky"],[2,"Townsfolk","flunky"],[4,"Dockside Brute","soldier"],[4,"Smuggler","flunky"],[4,"Street Brawler","soldier"],[5,"Bounty Hunter","soldier"],[5,"Castle Guard","flunky"],[5,"Pirate Raider","flunky"],[6,"Guard Captain","soldier"],[6,"Gunslinger","soldier"],[6,"Hired Blade","flunky"],[6,"Pirate Gunner","flunky"],[6,"Wandering Swordsman","soldier"],[7,"Martial Artist","soldier"],[7,"Ninja","soldier"],[8,"Slave Catcher","flunky"],[9,"Fish-Man Brawler","soldier"],[9,"Mercenary Sniper","soldier"],[9,"Pirate Officer","soldier"],[10,"Seasoned Pirate","flunky"],[10,"Wandering Samurai","soldier"],[11,"Assassin","soldier"],[12,"New World Pirate","flunky"],[13,"Veteran Bounty Hunter","soldier"],[13,"Veteran Enforcer","flunky"],[14,"Elite Ninja","soldier"],[14,"Royal Knight","soldier"],[18,"Ronin Master","soldier"]],be=/\b(beast|swarm|bird|shark|sharks|wolf|bear|tiger|scorpion|sea-king|gorilla|mantis|raptor|animal|predator|insect|serpent)\b/,ke=new N("crew crewman crewmen member members chief boss leader head big small".split(" ")),$e=/\b(thugs?|pirates?|bandits?|raiders?|smugglers?|mercenar\w*|assassins?|brawlers?|catchers?|hired|bounty|ninjas?|enforcers?|blades?|gunners?|marines?|soldiers?|guards?|sentr(?:y|ies)|knights?)\b/,Se=/\b(townsfolk|townsperson|civilian|villager|commoner|citizen)\b/i
async function Ne(game,e,t){const n=await Ce(game,e[ag])||await Ce(game,e[a1])
if(n)return{name:n.troop[ap],file:n.troop[bm],level:n.troop[bx]}
const a=[...new N(W([e[a1],e[ag]][aL](aw))[ad](e=>!ke.has(e)))],r=(e,t)=>e===t||Math.min(e[aa],t[aa])>=5&&(e[au](t)||t[au](e)),o={}
for(const e of ye)o[Y(e[1])]=e[0]
let i=[]
for(const e of Z)i=i[an](He(await qe(game,bs+e+bu))[ad](e=>bS===e[bX]))
i=i[ad]((e,t)=>!be[aP](e[b2][aL](aw)+aw+le(e[ag]))&&"swarm"!==e[b2][0]&&i[aR](t=>t[ak]===e[ak])===t)
const s=t?await Je(game):null,l=s?s[aQ](m(t)[aD](cp)[0]):null,c=s&&l?Ke(s,l):()=>0,f=i.map(e=>{const t=x(e[ag])[an](e[b2]).map(ce),n=M(e.hook),i=a.reduce((e,a)=>e+(t[aE](e=>r(e,a))?2:n[aE](e=>r(e,a))?.5:0),0)
return{name:e[ag],file:e[ak],score:i,fit:c(e),level:o[e[ak]]||null,foe:$e[aP](le(e[ag])+aw+e[b2][aL](aw))}})[ad](t=>t[bc]>=2&&(!t.foe||!e.strict||a3===e[bZ]||$e[aP](le(e[ag])))&&(!e.strict||!l||t.fit>0||t[bx]))
if(f[bJ]((e,t)=>t[bc]-e[bc]||t.fit-e.fit||(e[bx]||99)-(t[bx]||99)),f[aa])return{name:f[0][ag],file:f[0][ak],level:f[0][bx]}
const d=(a3===e[bZ]?null:ye[aQ](e=>Se[aP](e[1])))||ye[0]||[1,"Hired Thug"]
return{name:d[1],file:Y(d[1]),level:d[0]}}const Pe=e=>String(e||"")[b0]()[am](/ +\d+$/,""),ve=e=>/\bpirates$/i[aP](Pe(e)),_e=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][af](e)
async function Ce(game,e,t,n){if(!ve(e))return null
const a=await game.files("Faction").get(Pe(e))
if(!a?.monsters?.[aa])return null
const r=(await game.files("Monster").getMany(a.monsters)).filter(e=>"flunky"===e?.npc_type&&!_e(e[ab]))
if(!r[aa])return null
const o=t&&await game.files("Monster").get(t),i=n||(await game.playerCharacter())?.level||1
return{source:a,troop:r[aQ](e=>e[ab]===o?.[ab])||r[bJ]((e,t)=>Math.abs(e[bx]-i)-Math.abs(t[bx]-i)||e[bx]-t[bx])[0],files:r}}async function Ie(game,e){if(!e[aa])return
const t=e.map(({p:e,file:t,of:n})=>{const a=/^[A-Z]+\d+/[bN](String(e.square||"")),r=a?{at:a[0]}:e.area?{area:e.area}:{}
return{...t?{file:t}:{name:e[ag],of:n,...e.what?{what:String(e.what)[al](0,160)}:{}},...e[bZ]?{side:e[bZ]}:{},...r,...e[cb]?{hidden:e[cb]}:{},...!t&&e[bp]&&Object.keys(e[bp])[aa]?{details:e[bp]}:{}}})
await game.currentState.update({leave:e.map(e=>e.p[ag])}),await game.currentState.update({arrive:t})
const n=e[ad](e=>e.p.out)
n[aa]&&await game.currentState.update({people:Object.fromEntries(n.map(e=>[e[ak]&&e[ak][ap]||e.p[ag],{out:e.p.out}]))})}const je=new N(["Townsfolk","Merchant","Servant"]),xe=e=>e?.[aj]?.[ak]&&[a6,cj,bv][af](e[aj][ak][ah])?e[aj][ak]:null,Me=e=>e&&bQ==typeof e&&!Array.isArray(e)?{...e}:{},We=async(game,e,t,n,a)=>a?o(game,bh,{...await r(game,bh)||{},[e[ag]]:{id:n||t[ap]}}):Ie(game,[{p:e,file:t}])
async function Te(game,e,n=[]){if(!e[aa]&&!n[aa])return
const a=await t(game,!0),r=Me((a[bl]||{})[aA])
for(const[t,n]of e)r[t]=n
for(const e of n)delete r[e]
const o={...a[bl]||{}}
w(r)[aa]?o[aA]=r:delete o[aA],await a[a4]({marks:o})}const Le=(...e)=>{const t=e[aL](aw),n=/\b(she|her|herself|woman|girl|lady)\b/i[aP](t)
return n===/\b(he|him|his|himself|man|boy|gentleman)\b/i[aP](t)?{}:{gender:n?"Female":"Male"}}
async function De(game,e,t,n,a,r,o,i,s=xe(e)){const l=pt(t,60),c=s?.[ac]||"n:"+le(i||e?.[aj]?.[ag]||"")
if(r&&r.has(le(l)))return{dead:!0}
const f=e=>{if(D(e)||r&&r.has(le(e[ap])))return{dead:!0,drop:e[ab]}
const t=e.home?.[ac]||null
return!(e[ab] in o)||(s&&t?t!==s[ac]:s||t||o[e[ab]]!==c)?null:{file:e,made:!1,key:c}}
let d=await C(game,aq,l),p=l
if(d){const t=f(d)
if(t)return t
const n=pt(i||e?.[aj]?.[ag]||"",24)
if(!n)return{file:null}
if(p=pt(l+aG+n+bn,60),d=await C(game,aq,p),d)return f(d)||{file:null}}return d=await P(game,aq).create({name:p,note:pt(n||p,160),...a?.[b3]?{gender:a[b3]}:{},...Le(n),...s?{home:s}:{},...a?{monster:a}:{}},{folder:bz}),{file:d,made:!0,key:c}}async function Ae(game,e){for(const t of[aq,ai]){const n=await C(game,t,e)
if(n)return n}return null}async function Be(game,e=6,n=g){const a=await v(game),r=O(a)[al](0,12),o=await t(game,!1),i=o&&o[bl]||{},s=new N(w((i[aX]||{})[bg]||{}).map(le)),c=[],f=i[bh]||{},d=[],p=[],h=S($(i.Wounds||{})),u=$(h)
for(const[e,t]of b(f)){const n=(a[ar]||[])[aQ](t=>t&&!t[aI]&&!t[ak]&&le(t[ag])===le(e)),r=n?await Ae(game,t.id):null
r&&(D(r)||s.has(le(r[ap]))?(c[az](n[ag]),delete h[t.id]):(d[az]({p:n,file:r}),p[az](n[ag]+ck+r[ap]+aG+l(r)+bn),t.at&&!n.out&&n[bp]&&"number"==typeof n[bp].hp?h[t.id]={at:t.at,hp:n[bp].hp,n:game.currentTurn||0}:delete h[t.id]))}const y=async()=>{c[aa]&&await game.currentState.update({people:k(c[bT](0).map(e=>[e,{out:bg}]))})}
if(await y(),w(f)[aa]||$(h)!==u){const e={...i}
delete e[bh],w(h)[aa]?e.Wounds=h:delete e.Wounds,await(o||await t(game,!0))[a4]({marks:e})}if(d[aa]&&await Ie(game,d),!r[aa])return{settled:p[aa]?p:null,..._,tell_them:p[aa]?bE+p[aL](aU)+bf:"Nobody."}
let P=(a[aj]&&a[aj][ag]?m(a[aj][ag]):null)||await I(game)
const{sea:j,atPlace:x}=await ge(game,P)
let M=(await we(game,j?[j]:Z))[ad](e=>!e[bO])
const W=a[aj]?.[ak],T=cj===W?.[ah]&&W[ac]&&r[aE](e=>a3===e[bZ])&&await C(game,cl,W),L=T?.[aM]&&(await C(game,aJ,T[aM]))?.monsters,A=L?.[aa]&&L[aa]<=12?await B(game,aK,L):[],E=[],F={},G={},z=p,q=Me(i[aA]),H=[],J=[]
let U=0
for(const t of O(await v(game))[ad](n)[al](0,12)){const n=m(t[ag])[am](/\s+\d+$/,""),r=le(n)
if(s.has(le(t[ag]))||s.has(r)){c[az](t[ag])
continue}const o=M[ad](e=>e[ak]&&(le(e[ag])===r||le(e[ag][am](/\s*\([^)]*\)$/,""))===r))[bJ]((e,t)=>(x(t)?1:0)-(x(e)?1:0))[0],i=o?await C(game,aq===o[bR]?aq:ai,o[ak]):null
if(D(i)){c[az](t[ag])
continue}if(i){E[az]({p:t,file:i}),z[az](t[ag]+ck+i[ap]+aG+l(i)+bn)
continue}const f=a3===t[bZ]&&A[ad](e=>e?.[ap][ao]()===n[ao]())
if(1===f?.[aa]){E[az]({p:t,of:f[0]}),z[az](t[ag]+": one "+f[0][ap])
continue}const d=r+"|"+(ve(n)?"":le(t.what))+"|"+(t[bZ]||"")
if(!F[d]){const e=await Ne(game,{name:n,role:t.what||"",side:t[bZ],strict:1},P)
e[ak] in G||(G[e[ak]]=await C(game,aK,e[ak])),F[d]={k:e,file:G[e[ak]]}}const{k:p,file:h}=F[d]
if(a3!==t[bZ]&&!te(t[ag],t.what)&&je.has(p[ag])){if(H[aa]>=e){U++
continue}const r=await De(game,a,n,t.what||n,h,s,q,P)
if(r[bg]){r.drop&&J[az](r.drop),c[az](t[ag])
continue}if(r[ak]){r.made&&(q[r[ak][ab]]=r.key,H[az]([r[ak][ab],r.key])),E[az]({p:t,file:r[ak]}),z[az](t[ag]+" is NPC "+r[ak][ap]+aG+l(r[ak])+bn)
continue}}E[az]({p:t,of:h||p[ag]}),z[az](t[ag]+": one "+p[ag])}return await Te(game,H,J),await y(),await Ie(game,E),z[aa]?{settled:z,more:U||null,..._,tell_them:bE+z[aL](aU)+". Play them as that; a name in the story changes nothing."+R(U)}:{settled:null,more:U||null,..._,tell_them:U?R(U)[b0]():"No living extras need a file. Play on without the dead."}}const Oe={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},Ee=["bar","inn","doctor","shipwright","shop","market","port"],Re={legend:9,"saga-boss":8,boss:8,officer:6,crew:5,civilian:4,soldier:2,grunt:2}
let Fe=new Map,Ge=null
async function ze(game){return Ge||(Ge={W:await c(game),day:f(await j(game))}),Ge}async function qe(game,e){if(Fe.has(e))return Fe.get(e)
const t=await C(game,"Lore",e),n=m(t&&t.content||"")
return Fe.set(e,n),n}function He(e){const t=[]
for(const n of e[aD]("\n")){if(!n[au]("- "))continue
const e=n[al](2)[aD](" | "),a=e[aa]>=6&&/^(.*) \[([^\]]*)\]$/[bN](e[1])
a&&t[az]({kind:e[0],name:a[1],file:a[2],places:e[2]?e[2][aD](";"):[],tags:e[3]?e[3][aD](aw):[],hook:e[4],w:Number(e[5])||1,extra:e[6]||""})}return t}async function Je(game){const e=He(await qe(game,"Index - Places 1"))[an](He(await qe(game,"Index - Places 2"))),t={},n={}
for(const a of e){const e=a.extra[aD](";")
a[aS]=e[0]||a[ag],a.sea=Oe[a[b2][0]]||null,a[ay]=a[aT][0]||a[ak],a.parent=a[aT][1]||null,n[a[ak]]=a
for(const e of[a[ak],Y(a[ag])])e&&!t[e]&&(t[e]=a)}for(const n of e)for(const e of n.extra[aD](";")[al](1).map(Y))e&&!t[e]&&(t[e]=n)
return{all:e,file:n,find:e=>{const a=Y(e)
if(!a)return null
if(t[a])return t[a]
if(n[K(e)])return n[K(e)]
const r=w(t)[aQ](e=>fe(e,a))
return r?t[r]:null}}}function Ue(e,t){const n=new N([t[ak]])
for(let t=!0;t;){t=!1
for(const a of e.all)a.parent&&n.has(a.parent)&&!n.has(a[ak])&&(n.add(a[ak]),t=!0)}if(t[ay]===t[ak])for(const a of e.all)a[ay]===t[ak]&&n.add(a[ak])
return{here:n,island:new N(e.all[ad](e=>e[ay]===t[ay]).map(e=>e[ak])[an]([t[ay]]))}}const Ve=(e,t)=>t[aE](t=>e.here.has(t))?3:t[aE](t=>e[ay].has(t))?2:0
function Ke(e,t){if(!t)return()=>0
const n=Ue(e,t),a=e[ak][t[ay]]||t,r=new N([t[aS],a[aS],t[ag],a[ag]].map(Y))
return e=>{const a=Ve(n,e[aT])
return a||!e[aS]?a:t[ag][aa]>=5&&m(e.hook)[af](t[ag])?3:r.has(Y(e[aS]))?2:0}}async function Ye(game,e,t){const n=[],a=e=>{const n=t&&t[aQ](e)
return n?[n[ay],n[ak]]:[Y(e)]},r=(await A(game,a5+e)).regions||{},o=await ze(game)
u(o.W,r,o.day,o.day)
for(const[e,t]of b(r))for(const r of t)r[6]||n[az]({kind:aF,name:r[0],file:r[7],places:a(e),region:e,tags:x([r[2],r[3]][aL](aw)),hook:r[4],w:(Re[r[2]]||4)+r[1]/100,role:[r[2],r[3]][ad](Boolean)[aL](aN),faction:r[3]||null})
return await G(game,e,(e,t,r,i)=>{!r||"At sea"===e||o.W[aT].has(Y(e))||o.W[bg][t]||n[az]({kind:aV,name:t,file:r,places:a(e),region:e,tags:M(i),hook:i,w:4,role:pt(i[am](/\.$/,""),50)})}),n}async function Ze(game,e){const t=[]
for(const n of(await qe(game,a9))[aD]("\n")){const a=F[bN](n)
if(!a||!a[2])continue
const r=a[3][aD](aN),o=r[aQ](e=>/ \(.*\)$/[aP](e))||"",i=o[am](/ \(.*\)$/,""),s=i&&"no fixed home"!==i?e[aQ](i):null
t[az]({kind:aM,name:a[1][b0](),file:a[2],places:s?[s[ay],s[ak]]:[],tags:M(r[0]+aw+a[1]),hook:a[3],w:5,role:r[0],seas:(/\((.*)\)$/[bN](o)||["",""])[1]})}return t}async function Qe(game,e){const t=m(e||"")
if(!t[af](cp))return e
for(const e of[a7,cl]){const n=await C(game,e,t)
if(n)return n[ap]}return(e=>{const t=String(e||"")[b0](),n=/#[0-9a-f]{6,}$/i[aP](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[aP](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[aP](t)?t[am](/#[0-9a-f]+$/i,"")[aD]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[al](1))[aL](aw):e})(t)}async function Xe(game,e,t){const n=e[aj]||await I(game)
return{name:n,P:n?t[aQ](n):null}}const et=e=>Number[ca](e?.day)?e.day:Number(/\bday\s+(\d+)/i[bN](e?.[cq]||e)?.[1]),tt=e=>e?.[bR]&&!["Sea",cl,"Battle Map"][af](e[bR])
function nt(e){return e?.[b2][af]("sky-island")||["Skypiea","Wano Country","Mary Geoise","Amazon Lily"][af](e?.[aS])?null:b1===e?.sea?/^(North|South|West) Blue$/[aP](e[aS])&&e[aS]:e?.sea}async function at(game,e){const n=await Je(game),{name:a,P:r}=await Xe(game,e,n)
if(!a)return{lines:null,found:null,..._,tell_them:"Send place: a Location."}
const o=r?null:await async function(game,e,t){const n=Y(e),a=e=>e&&e[ak]!==n&&Y(e[ag])!==n,r=await C(game,a7,e)
if(r&&"Sea"===r[bR])return{sea:!0}
if(r){for(const e of[][an](r[b2]||[],r.aliases||[])){if(Oe[e])continue
const n=t[ak][Y(e)]||t[aQ](e)
if(a(n))return{P:n}}const e=[r[aB],r.notes,r[bD]][ad](Boolean)[aL](aw)[ao](),n=e&&t.all[ad](t=>t[ag][aa]>=6&&a(t)&&e[af](t[ag][ao]()))[bJ]((e,t)=>t[ag][aa]-e[ag][aa]||t.w-e.w)[0]
if(n)return{P:n}}const o=await j(game),i=o&&o.travel||{}
for(const e of[i.to,i.from,o&&o[aj]&&o[aj][ag]]){const n=e?t[aQ](m(e)[am](/\s*\([^)]*\)\s*$/,"")):null
if(a(n))return{P:t[ak][n[ay]]||n,on:!0}}return null}(game,a,n),i=await t(game,!0),s={...i[bl],"Dossier given":m(a)[al](0,160)}
if(r||o&&!o.sea||i[bl]?.[a$]===s[a$]||await i[a4]({marks:s}),o&&o.sea)return{lines:null,found:null,..._,tell_them:a+" is open sea: no place dossier. Play on."}
if(!r&&!o)return{lines:null,found:null,..._,tell_them:"No dossier here; play on."}
const{out:l,remote:c}=await async function(game,e,t,n){const a=Ue(t,e),r=t[ak][e[ay]]||e,o=e.sea||r.sea,i=Ke(t,e),s=o?He(await qe(game,bs+o+bu)):[]
let l=[]
for(const e of o?[o]:Z)l=l[an](await Ye(game,e,t))
const c=await Ze(game,t),{W:f}=await ze(game),d=[e[ak],r[ak],e[aS],r[aS]][aE](e=>f[aT].has(Y(e))),p=(e,t)=>d?[]:e.map(e=>({e,s:10*i(e)+e.w}))[ad](e=>e.s>=20)[bJ]((e,t)=>t.s-e.s)[al](0,t).map(e=>e.e),h=[],u=[],g=(e,t)=>e[ad](e=>e[bX]===t),y=e=>{e&&h[az](pt(e,160))},b=(e,t)=>u[az]({name:e[ag],file:e[ak],type:t})
d||y(e[ag]+aG+[e[b2][aQ](e=>!Oe[e]),r!==e?"on "+r[ag]:null,o][ad](Boolean)[aL](aN)+"): "+e.hook)
const k=p(g(s,bi),1)[0]
k&&(y("Storyline: "+k[ag]+aG+(k[b2][0]||"dormant")+"). "+k.hook),b(k,cc))
const $=p(g(l,aF),30),S=$[ad](e=>/^(legend|saga-boss|boss)/[aP](e[a1]))[al](0,2)
S[aa]&&(y("Strongest here: "+S.map(e=>e[ag]+aG+e[a1]+bn)[aL](aU)+bf),S[a2](e=>b(e,ai)))
const N=p(g(s,bU),2)
N[aa]&&(y("Threads: "+N.map(e=>e[ag]+bF+e.hook)[aL](aw)),N[a2](e=>b(e,cc)))
const P={}
for(const e of $)e[aM]&&(P[e[aM]]=(P[e[aM]]||0)+1)
const I=p(c,3)[an](w(P)[bJ]((e,t)=>P[t]-P[e]).map(e=>c[aQ](t=>t[ag]===e))[ad](Boolean))
I[bT](0,I[aa],...I[ad]((e,t)=>I.indexOf(e)===t)[al](0,3))
const j=g(s,bS)
I[aa]&&y("Powers: "+I.map(e=>{const t=j[aQ](t=>t[b2][af](e[ak])||i(t)&&t[ag][ao]()[af](e[ag][aD](aw)[0][ao]()))
return e[ag]+aG+e[a1]+(t?"; troops: "+t[ag]:"")+bn})[aL](aU)+bf),I[a2](e=>b(e,aJ))
const x=t=>m(t.hook)[af](e[ag])?1:0,M=$[ad](e=>!S[af](e))[an](p(g(l,aV),30))[bJ]((e,t)=>x(t)-x(e)||t.w-e.w),W=[[]]
let T=8
for(const e of M){const t=e[ag]+aG+pt(e[a1],40)+bn
if(T+t[aa]+2>159){if(2===W[aa])break
W[az]([]),T=12}W[W[aa]-1][az](e),T+=t[aa]+2}const L=(e,t)=>e[aa]?t+e.map(e=>e[ag]+aG+pt(e[a1],40)+bn)[aL](aU)+bf:null
W[0][aa]&&(y(L(W[0],"People: ")),W[0][a2](e=>b(e,aV===e[bX]?aq:ai)))
const A=L(W[1]||[],"More people: "),B=t.all[ad](t=>t!==e&&(a.here.has(t[ak])||t.parent===e[ak]))[bJ]((e,t)=>(t[b2][aE](e=>Ee[af](e))?1:0)-(e[b2][aE](e=>Ee[af](e))?1:0)||t.w-e.w)[al](0,5)
B[aa]&&y("Places here: "+B.map(e=>e[ag]+aG+(e[b2][ad](e=>Ee[af](e))[al](0,2)[aL](aN)||e[b2][aQ](e=>!Oe[e]))+bn)[aL](aU)+bf)
const O=t.all[ad](t=>t[ay]===e[ay]&&t!==e&&!a.here.has(t[ak]))[bJ]((e,t)=>t.w-e.w)[al](0,3)
O[aa]&&y("Nearby: "+O.map(e=>e[ag])[aL](aN)+bf),A&&h[aa]<8&&(h[az](pt(A,160)),W[1][a2](e=>b(e,aV===e[bX]?aq:ai)))
const E=ft(t,e),R=await ct(game,e[ak]),F=E!==e?await ct(game,E[ak]):null,G=Array.isArray(n?.Talk)&&n.Talk[aa],z=e=>e[au]("[sea]"),q=n&&tt(R)&&(G||[R,F][aE](e=>e?.[bq]?.[aE](z)))&&await v(game),H=q?.[aj]?.[ak],J=a6===H?.[ah]&&H[ac]===R[ab]&&!q.travel&&!n["Voyage underway"],U=e=>!e||J?e:{$referenceId:e[ab],remembered:e[bq]?.[ad](e=>!z(e))},V=st(U(R),U(F),3)
d&&h.unshift(pt(R?.[bD]||"Read the current Location file.",160))
const K={lines:h[al](0,8),...V[aa]?{people_here_remember:V}:{},found:await he(game,u[al](0,20)),..._,tell_them:d?"The location changed. Confirm who remains before placing anyone.":"The place as it stands: weave these into the scene. Read a file before a person speaks."}
return J&&G&&await async function(game,e,t,n,a,r,o,i){const s=et(n.time),l=s+"|"+t[ay]
if(!(s>0)||n[aZ][aE](e=>[bP,"Challenge Meter"][af](e[ag]))||a[b4]===l||!n[ar][aE](e=>e[aI]&&!e.out))return
const c=n[aZ][aQ](e=>b5===e[ag])?.[bY]||[],f=n[ar][aQ](e=>!e[aI]&&!e.out&&!e[cb]&&(!e[bZ]||cu===e[bZ])&&("Townsfolk"===e.of?.[ag]&&e.of[ac]||e[ak]?.[ac]&&(aV===e[ak][ah]||r[aE](t=>t[ag]===e[ak][ag])))&&!c[aE](t=>t[aH]?.[aE](t=>t.ref?.[ag]===e[ag]||t.ref?.[ag]&&t.ref[ag]===e[ak]?.[ag]||t.ref?.[ac]&&t.ref[ac]===e[ak]?.[ac])))
if(!f)return
if(f[ak]){const e=await C(game,aV===f[ak][ah]?aq:ai,f[ak]),t=e?.home?.[ac]&&i[af](e.home[ac])
if(!e||e[ab]!==f[ak][ac]||D(e)||!r[aE](t=>t[ak]===e[bm])&&!t)return}const d=a.Talk[ad](e=>s-e.day<=30),p=d[aR](n=>{const a=e[ak][n.spot],r=s-n.day
return a&&r>=0&&(a[ay]===t[ay]||r>=3&&nt(t)&&nt(a)===nt(t))})
if(p>=0){const[t]=d[bT](p,1)
o.people_say={line:pt(t.line,120),really:t.line},o[bA]+=" Have "+f[ag]+" pass on what they heard from "+e[ak][t.spot][ag]+". Pass on people_say.line as hearsay. Keep any extra detail in really private.",a[b4]=l}d[aa]?a.Talk=d:delete a.Talk}(game,t,e,q,n,$[an](M),K,[R?.[ab],F?.[ab]][ad](Boolean)),{out:K,remote:G&&H?.[ac]&&H[ac]!==R[ab]}}(game,o?o.P:r,n,r&&s)
return c||(l[bG]?s[bB]={key:m(a),lines:l[bG]}:delete s[bB],await i[a4]({marks:s}),o&&(l.lines=[pt(a+ck+(o.on?"on ":"part of ")+o.P[ag]+". Its dossier:",160)][an](l.lines)[al](0,8))),l}async function rt(game,e){const t=x(e.tag)[ad](e=>e[aa]>1&&!se.has(e)).map(ce),n=e[bX]||null,a=await Je(game),{name:r,P:o}=await Xe(game,e,a),i=Ke(a,o),s=o?o.sea||(a[ak][o[ay]]||o).sea:null,l=e=>!n||n===e,c=async e=>[...l(bS)||l(bU)||l(bi)?He(await qe(game,bs+e+bu)):[],...l(aF)||l(aV)?await Ye(game,e,a):[],...l(aj)?a.all[ad](t=>t.sea===e):[]].map(t=>({...t,sea:e}))
let f=[...l(aM)?await Ze(game,a):[],...bV===n?He(await qe(game,"Index - Lore")):[]]
const d=e=>{const a=e[b2][bo](e=>e[aD]("-")).map(ce),r=M(e.hook),o=3*t[ad](t=>a[af](t)||M(e[ag])[af](t))[aa]+t[ad](e=>r[af](e))[aa]
return!o&&t[aa]||n&&e[bX]!==n?0:o+i(e)+(s&&(e.sea===s||(e.seas||"")[af](s))?1:0)+e.w/3},p=(e,t)=>e.map(e=>({e,s:d(e),f:i(e)}))[ad](e=>e.s>0&&e.f>=t)[bJ]((e,t)=>t.s-e.s)[al](0,5).map(e=>e.e),h=s?[s]:Z
for(const e of h)f=f[an](await c(e))
let u=o&&bV!==n?p(f,2):[],m=""
if(!u[aa]&&!t[aa])return{found:null,..._,tell_them:n?"No "+n+" at "+(r||"this place")+bf:"Give find a word to search: Run Meet with find {tag: <a word such as doctor or bar>}, or with place and its name for the place's dossier."}
if(u[aa]||(u=p(f,0),m=o&&bV!==n?"Nothing at "+o[ag]+"; best in "+(s||"every sea")+". ":""),!u[aa]&&s){for(const e of Z[ad](e=>e!==s))f=f[an](await c(e))
u=p(f,0),m="Nothing in "+s+"; best in every sea. "}const g=e=>{const t=a[ak][e]
return t?t[ag]:e},w=await he(game,u.map(e=>({kind:e[bX],name:e[ag],file:e[ak],place:e[aS]||(e[aT][aa]?g(e[aT][e[aT][aa]>1?1:0]):e.sea||""),hook:pt(e.hook,90)}))),y=a.all[aQ](t=>le(t[ag])===le(e.tag)),b=" What happened at "+(y?y[ag]:"a place")+": run Meet with place"+(y?' "'+y[ag]+'"':" and its name")+" and read people_here_remember."
return{found:w[aa]?w:null,..._,tell_them:w[aa]?m+w.map(e=>e[ag]+aG+e[bX]+(e[aj]?aN+e[aj]:"")+bn)[aL](aU)+". Use the first that fits: read it by its id."+(y?b:""):"Nothing fits "+(e.tag||n)+(r?" near "+r:"")+bf+b}}const ot=["place","island","sea","world"]
function it(e,t,n){const a="["+(ot[af](n)?n:aj)+"] "+String(t??"")[am](/\s+/g,aw)[b0]()[al](0,180),r=(e[bq]||[])[al](),o=(e[b6]||[])[al]()
if(r[an](o)[aE](e=>String(e)[ao]()===a[ao]()))return null
for(r[az](a);r[aa]>8;)o[az](r.shift())
for(;o[aa]>100;)o[bT](0,2,(o[0]+" | "+o[1])[al](0,400))
return o[aa]?{remembered:r,remembered_older:o}:{remembered:r}}function st(e,t,n,a={}){const r=e=>e?(a.all&&e[b6]||[])[an](e[bq]||[]):[],o=!t||t===e||e&&t[ab]===e[ab],i=e=>Number((/\] Day (\d+)/[bN](e)||[0,0])[1]),s=e=>[aj,ay,"sea",b7].indexOf((/^\[([a-z]+)\]/[bN](e)||[0,aj])[1])
return[...new Set(r(e)[an](o?[]:r(t)[ad](e=>s(e)>0)))][ad](e=>!a.keep||a.keep(i(e)))[bJ]((e,t)=>(s(t)>0)-(s(e)>0)||i(t)-i(e)||s(t)-s(e))[al](0,n||3).map(e=>e[am](/^\[[a-z]+\] /,""))}const lt='place_saw: Aboard ship use reach "world" only for major public news. Omit local reports.',ct=(game,e)=>C(game,a7,e),ft=(e,t)=>e[ak][Y(t[aS])]||e[ak][t[ay]]||t,dt=async(game,e)=>{const t=await Je(game),n=t[aQ](e[ap]),a=n&&ft(t,n)
return a&&a!==n&&await ct(game,a[ak])||e},pt=(e,t)=>{const n=String(e??"")[am](/\s+/g,aw)[b0]()
return n[aa]>t?n[al](0,t-1).trimEnd()+"…":n},ht=e=>String(e??"")[ao]()[am](/ \(heard of\)$/,"")[am](/[^\p{L}\p{M}\p{N}]+/gu,"-")[am](/^-|-$/g,""),ut=e=>cm+(e.time&&Number[ca](e.time.day)?e.time.day:Number((/\bday\s+(\d+)/i[bN](String(e.time?.[cq]||e.time||""))||[0,1])[1]))+(e[aj]&&e[aj][ag]?aN+pt(String(e[aj][ag])[aD](cp)[0][am](/:/g,""),30):"")
function mt(e,t){if(!e||!t)return!1
const n=t[ab]||t[ac],a=t[bm]||t.slug,r=t[cv]||t[ah]
if("string"==typeof e){const r=e[aD](cp)[0]
return r===a||r===n||r===t.$id}const o=e[ac]||e[ab]
return n&&o?n===o:e===t||!!a&&(e.slug||e[bm])===a&&(!e[ah]||!r||e[ah]===r)}function gt(e,t){return!(!e||!t)&&(e[aF]?mt(e[aF],t):!!e[ag]&&ht(e[ag])===ht("string"==typeof t?t:t[ap]||t[ag]))}function wt(e,t,n){let a=e[aR](e=>e&&mt(e[aF],t))
if(a<0&&(a=e[aR](e=>gt(e,t))),a<0&&n){const t=e[ad](e=>e&&!e[aF]&&ht(e[ag])===ht(n))
1===t[aa]&&(a=e.indexOf(t[0]))}return a}function yt(e,t,n,a,r){const o=(e||[])[al](),i=a||{},s=e=>{r&&r[az](e)},l=wt(o,t,i[cd]),c=!!(t[ab]||t[ac]||t.slug||t[bm]),f=l<0?{...c?{person:t}:{},status:i[bK]?a8:"active",trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[l]},d=e=>String(e)[ao]()
let p=l<0&&(i[bK]||i.met||!c)?1:0
l>=0&&!f[aF]&&c&&(f[aF]=t,p++)
const h=l>=0&&a8===f[b8]&&!i[bK]&&(i.met||(n||[])[aa])
h&&(f[b8]="active",p++)
const u=(l<0||h&&!(f.history||[])[aa])&&/^(Day \d+), ([^:]+): (.*)$/[bN](String((n||[])[0]||""))
u&&(f.history=[pt(u[1]+bF+(/^met them\.?$/[aP](u[3])?"met at "+u[2]+bf:u[3][am](/\.$/,"")+aG+u[2]+")."),160)])
const m=String(f[ba]||""),g=m[aD](a_)[0]||i[ag]||"",w=i.real?g&&ht(g)!==ht(i.real)?pt(g,50)+a_+pt(i.real,50):pt(i.real,50):m||pt(i[ag]||"",50)
w&&w!==m&&(f[ba]=w,p++)
const y=(f[br]||[])[al](),b=(f.told||[])[al](),k=(n||[])[al]()
for(const e of i.seen||[]){const t=pt(e,60)
if(t&&!y[aE](e=>d(e)===d(t))){if(y[aa]>=16){const e=y[aR](e=>/^move: /[aP](e))
if(e<0&&/^move: /[aP](t)){s(bj+t+" not kept")
continue}s(bj+y[bT](e<0?0:e,1)[0]+" dropped")}y[az](t),p++}}for(const e of i.told||[]){const t=pt(e,160)
t&&!b[aE](e=>d(e)===d(t))&&(b[aa]>=8?s("told holds 8 lasting facts, the most: fact not saved"):(b[az](t),p++))}let $=(f[bL]||[])[al](),S=(f.older||[])[al]()
for(const e of k){const t=pt(e,160)
if(t&&!$[an](S,b)[aE](e=>d(e)===d(t))){for($[az](t),p++;$[aa]>8;)S[az]($.shift())
for(;S[aa]>60;){let e=S[aR]((e,t)=>t+1<S[aa]&&e[aa]+S[t+1][aa]+3<=300)
e<0&&(e=0),S[bT](e,2,pt(S[e]+" | "+S[e+1],300))}}}return p?(f[ag]=t[ap]||t[ag]||f[ag]||i[ag],y[aa]&&(f[br]=y),b[aa]&&(f.told=b),$[aa]&&(f[bL]=$),S[aa]&&(f.older=S),l<0?o[az](f):o[l]=f,o):null}const bt=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,kt=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
async function $t(game,e,t,n,a){const r=le(t)+(n?"|e":"")
if(a.has(r))return a.get(r)
const o=(e[ar]||[])[aQ](e=>e&&e[ak]&&le(e[ag])===le(t)),i=o&&o[ak][ah]
let s=null
for(const e of aV===i?[aq]:bk===i?[ai]:n?[ai,aq,"Ego"]:[ai,aq])if(s=await C(game,e,o&&i?o[ak]:t),s)break
return a.set(r,s),s}async function St(game,e){const t=(await r(game,"Scene cast"))?.reveals
if(!t)return e
const{people:n}=await v(game),a={},o=[]
for(const[e,r]of b(t)){if(!n[aE](t=>t[ak]?.[ac]===e&&t[ag]===r.now&&!t[cb]))continue
const i=n[aE](t=>t[ak]?.[ac]!==e&&le(t[ag])===le(r.was))||y(t)[aE](e=>e!==r&&le(e.was)===le(r.was))
o[az]({...r,clash:i}),i||(a[e]=r.was)}const i=e=>{const t=e&&o[ad](t=>le(t.was)===le(e))
if(!t?.[aa])return e
if(t[aa]>1||t[0].clash)throw new Error(e+" is ambiguous. Use unique current scene names.")
return t[0].now},s=e=>({...e,a:i(e.a),b:i(e.b)}),{disclose:l,scene:c,knows:f}=e
return{...e,former:a,people:e[ar]?.map(i),pairs:e.pairs?.map(s),learners:e.learners?.map(i),heard_of:e.heard_of?.map(i),disclose:l&&{...l,from:i(l.from),to:l.to.map(i),about:i(l[b$])},scene:c&&{...c,bonds:c.bonds?.map(s)},knows:f&&{who:i(f.who),about:i(f[b$])}}}const Nt="<what happened>"
async function Pt(game,e,n,a,o){JSON[bw](e||{})[af](Nt)&&T("Nothing was written. Run Meet again with scene, and write in why what happened in play.")
const{place_saw:i,...s}=e||{},l=$({...s,disclose:n,former:a}),c=await scripts.sceneBonds({by:cn,request:l,public_scene:g(i?.[aa])}),{disclosure:d,saves:p,done:h,bad:u,more:m,place:w,time:y,no_sheet:b}=c
return o&&(o.limit-=(p||0)+Math.min(3,i?.[aa]||0)),h?(i?.[aa]&&await async function(game,e,n,a,o){const i=e[aj]?.[ak],s=a6===i?.[ah]?await ct(game,i):null,l=[cj,bv][af](i?.[ah])&&e[aj][ag],c=n[aE](e=>e?.by_player)&&(await game.playerCharacter())?.$name,d=f(e),p=[],h=[]
let u=l&&(await r(game,cf)||{})
for(const t of n[al](0,3)){let n=pt(t?.fact,140)
const r=ot[af](t?.reach)?t.reach:aj
if(!n){o[az]("place_saw: give fact, what happened here.")
continue}if(t.by_player){if(!c){o[az]("place_saw: no player name on record.")
continue}n[au](c+aw)||(n=pt(c+aw+n,140))}if(!s){if(!l||b7!==r){o[az](l?lt:"place_saw: the scene's place has no Location file.")
continue}const e=it(u,cm+d+aN+l+bF+n,r)
e&&(u=e,p[az]({t:n+aG+l+bn,i:[l]})),a[az](l+" (world): "+n)
continue}const i=aj===r?s:await dt(game,s),f=it(i,cm+d+(i===s?"":aN+s[ap])+bF+n,r)
try{f&&await i[a4](f)}catch(e){o[az]("place_saw: this game's Location files cannot hold it yet (Get updates).")
continue}f&&b7===r&&p[az]({t:n+aG+s[ap]+bn,i:[i[bm],s[bm]]}),f&&"sea"===r&&tt(s)&&et(e.time)>0&&h[az]({line:n,spot:s[bm],day:d}),a[az](i[ap]+" remembers ("+r+"): "+n)}if(h[aa]||p[aa]){const e=await t(game,!0),n={...e[bl]}
p[aa]&&(n.News=(n.News||[])[an](p)),u&&(n[cf]=u),h[aa]&&(n.Talk=(n.Talk||[])[an](h)[al](-12)),await e[a4]({marks:n})}}(game,{place:w,time:y},i,h,u),h[aa]||!u[aa]||m||T(u[cs](e=>e===lt)?lt:"Nothing was written. "+u[aL](aw)+" Run Meet again with scene, fixed."),{...d,written:h[aa]?h:null,not_written:u[aa]?u:null,next_call:null,run_again:m?av:null,tell_them:(d?d[bA]+aw:"")+(h[aa]?"Written: "+h[aL](aU)+bf:"Nothing new to write.")+(u[aa]?" Not written: "+u[aL](aw):"")+(b?" No bond kept: "+b[aL](aN)+" has no Character or NPC file. Go on.":"")+(m?aw+m+" still to write.":"")}):d||c}export default defineScript({description:"Record disclosures, meetings, bonds or scene end. Recall memories (knows), search (find) or list cast. Empty: resume job or record meetings.",beforeNarrationTrigger:"Disclosure, meeting, named arrival or scene end.",afterNarrationTrigger:"People meet, hear of someone or a view changes.",input:{people:{type:"array",optional:true,items:{type:"string"},description:"Who met (default: all here)."},pairs:{type:"array",optional:true,items:{type:"object",properties:{a:{type:"string"},b:{type:"string"}}},description:"Exact pairs who met."},learners:{type:"array",optional:true,items:{type:"string"},description:"Who heard without meeting."},heard_of:{type:"array",optional:true,items:{type:"string"},description:"Names heard of."},extras:{type:"boolean",optional:true,description:"Do First only."},promote:{type:"object",optional:true,description:"Promote/rename extra: {from, name, note}.",properties:{from:{type:"string"},name:{type:"string"},note:{type:"string",optional:true},description:{type:"string",optional:true},speech_manner:{type:"string",optional:true}}},cast:{type:"boolean",optional:true,description:"List named people who belong here."},faction:{type:"string",optional:true,description:"With cast: Faction name."},place:{type:"string",optional:true,description:"Alone: dossier. With cast: other Location."},find:{type:"object",optional:true,properties:{name:{type:"string",optional:true},role:{type:"string",optional:true},tag:{type:"string",optional:true},place:{type:"string",optional:true},kind:{type:"string",optional:true,enum:["person","npc","faction","pack","place","thread","storyline","lore"]}},description:"{place}: dossier. {tag, kind?}: search. {name|role}: person or kind."},disclose:{type:"object",optional:true,description:"Resolve disclosure before narration.",properties:{from:{type:"string",description:"Speaker here."},to:{type:"array",items:{type:"string"},description:"Listeners who hear."},about:{type:"string",optional:true,description:"Default: speaker."},kind:{type:"string",enum:["secret","promise","identity"],description:"Disclosure type."},fact:{type:"string",minLength:1,maxLength:120,description:"One plain sentence."}}},scene:{type:"object",optional:true,description:"Record bonds, public deeds or scene end.",properties:{nothing:{type:"boolean",optional:true,description:"No changes."},live:{type:"boolean",optional:true,description:"Mid-scene bond change."},bonds:{type:"array",optional:true,description:"Changed view in a; brief thoughts; players only if expressed.",items:{type:"object",properties:{a:{type:"string",optional:true,description:"Whose view changed."},b:{type:"string",optional:true,description:"Other person."},change:{type:"string",optional:true,description:'"trust +1"; max 1/scene, first -2..2.'},why:{type:"string",optional:true,description:"Shared event."},current:{type:"string",optional:true,description:"a's thought."},b_current:{type:"string",optional:true,description:"b's thought."},b_change:{type:"string",optional:true,description:'b about a, or "none".'},bond:{type:"string",optional:true,description:"Shared label."},status:{type:"string",optional:true,enum:["active","strained","hostile","distant","ended"],description:"If changed."},established:{type:"boolean",optional:true,description:"Pre-game bond (0..5)."}}}},place_saw:{type:"array",optional:true,description:"Witnessed non-fight deeds.",items:{type:"object",properties:{by_player:{type:"boolean",optional:true,description:"Witnesses can name player; action only in fact."},fact:{type:"string",optional:true,description:"Event (<=100 chars)."},reach:{type:"string",optional:true,enum:["place","island","sea","world"],description:"Ship: world only. Sea: gossip; place/island: local."}}}}}},knows:{type:"object",optional:true,description:"What who knows about about (default: player).",properties:{who:{type:"string",optional:true},about:{type:"string",optional:true}}}},async run(e,{game}){Fe=new Map,Ge=null
const t=e[ar]?.[aa]||e.pairs?.[aa]||e.learners?.[aa]||e.heard_of?.[aa];(t||e[cw]||e[cn]||e.knows)&&(e=await St(game,e))
const n={start:Date.now(),limit:24},a=e[cw],r=a&&await v(game),o=e=>[a.from,...a.to,a[b$]].map(le)[af](le(e[ag]))
if(a&&!L(r)&&O(r)[aE](o)&&(await U(game),await Be(game,3,o)),a||e[cn]){const a=await Pt(game,e[cn],e[cw],e[cd],n)
if(!t)return a
const r=await _t(game,e,n)
return{...a,...r,run_again:a[bC]||r[bC],tell_them:a[bA]+aw+r[bA]}}return e.knows?async function(game,e){const t=await v(game),n=new Map,a=e.who?await $t(game,t,e.who,!1,n):null
a||T("No Character or NPC is called "+(e.who||"(none given)")+". Run Meet again with knows {who: <their name>, about: <whom>}.")
const r=e[b$]?await $t(game,t,e[b$],!0,n)||z(a[aC],e[b$])&&{$name:e[b$]}:await game.playerCharacter()
r||T("No Character, NPC or Ego is called "+e[b$]+". Run Meet again with knows {who: "+a[ap]+", about: <whom>}.")
const o=(a[aC]||[])[aQ](e=>gt(e,r))||{},i=kt(a,r)?a[ap]+" knows their own sheet.":function(e,t){const{none:n,head:a,past:r,recent:o,old:i,fixed:s,moments:l}=function(e,t){const n=(e[aC]||[])[aQ](e=>gt(e,t)),a=e[ap]+" knows about "+t[ap]+bF
if(!n)return{none:a+"nothing: they have not met."}
if(a8===n[b8]&&!(n.told||[])[aa]&&!(n[bL]||[])[aa]&&!(n.older||[])[aa])return{none:a+"the name, from hearsay only."}
const r=n.history||[],o=!(!n.bond&&!n.current)&&(!r[aa]||r[aE](e=>!/^\s*day\s*\d/i[aP](String(e)))),i=n.bond&&"New acquaintance"!==n.bond?n.bond:"",s=n[br]||[],l=n[bL]||[],c=n.older||[],f=e=>e[am](/^form: /,"the form ")[am](/^fruit: /,"the ")[am](/^[a-z]+: /,""),d=(p=r,(p||[])[bo](e=>String(e)[aD](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aP](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),bt[aP](e)&&!/^Day \d+: fought /[aP](e)?3:0)}}))[ad](e=>e.dated&&!/^Day \d+: met\b/i[aP](e.text))
var p
return{head:a,past:o,recent:l,old:c,fixed:e=>(i||o?[(i||"a bond")+(o?", from before the story: knows them well":"")]:[])[an](n[ba]?["knows them as "+String(n[ba])[am](a_,", real name ")]:[])[an](s[aa]?["has seen: "+s[ad](t=>e||!/^move: /[aP](t)).map(f)[an](e?[]:s[ad](e=>/^move: /[aP](e))[aa]?[s[ad](e=>/^move: /[aP](e))[aa]+" moves"]:[])[aL](aN)]:[])[an]((n.told||[]).map(e=>"told "+e)),moments:d}}(e,t)
return n||a+(s(!0)[an](l.map(e=>e.text),i,o)[aL](aU)||"the name and face only")+bf+(r?"":" Nothing else.")}(a,r)
let s=null,l=null
if(aV===a[cv])s=a.home&&a6===a.home[ah]?await ct(game,a.home):null
else{const e=(await ze(game)).W,t=(e[ar][a[ap]]||[])[9]
s=t?await ct(game,t):null,l=n=>{const r=p(e,a[ap],n)
return!r||r===t}}const c=s?st(s,await dt(game,s),3,{all:!0,keep:l}):[]
return{knows:i,...c[aa]?{home_remembers:c}:{},lasting:[o[ba]?"Knows them as: "+o[ba]:null,(o[br]||[])[aa]?"Has seen: "+o[br][aL](aN):null][ad](Boolean)[an]((o.told||[]).map(e=>"Told or promised: "+e)),recent:o[bL]||[],long_term:o.older||[],tell_them:i+(c[aa]?" From home, "+s[ap]+", they remember: "+c[aL](aU)+bf:"")+" They recall only that, and their own sheet.",..._}}(game,e.knows):_t(game,e)}})
async function vt(game,e){const t=e[aj]?.[ag]
if(t&&!L(e)&&!e.travel&&Y(await r(game,a$))!==Y(t))return at(game,{place:t})
const n=!L(e)&&await r(game,cg),a=n&&JSON[bw]([n.who,n.facts])
if(n&&n.asked===a)return Pt(game,{nothing:!0},null,null,{start:Date.now(),limit:24})
if(n){const e=(await game.playerCharacter())?.$name,t=(n.who||[])[aQ](t=>t!==e)
return await o(game,cg,{...n,asked:a}),{added:null,..._,tell_them:(t?"The scene with "+t:"A finished scene")+' waits. Run Meet with scene {"nothing": true}.'+(t?" Only if a bond changed in play, run Meet with scene "+JSON[bw]({bonds:[{a:t,b:e,change:"trust +1",why:Nt}]})+" with your own change and why.":"")}}T("Nobody new to write. Send place or scene in input as Do First shows, or play on.")}async function _t(game,e,t){let{people:n,pairs:a,learners:c,heard_of:f,cast:d,faction:h,place:u,find:g}=e
if(e.extras)return await U(game),Be(game)
if(u=await Qe(game,u),g&&g[aj]&&(g={...g,place:await Qe(game,g[aj])}),e.promote)return async function(game,e){const t=await v(game),n=(t[ar]||[])[ad](e=>e&&!e[aI]),a=n[aQ](t=>le(t[ag])===le(e.from))
a||T("Nobody called "+e.from+" is in the scene. In it: "+n.map(e=>e[ag])[aL](aN)+bf)
const i=Me(await r(game,aA)),s=!(!a[ak]||aV!==a[ak][ah]||!(a[ak][ac] in i))
a[ak]&&!s&&T(a[ag]+" already has a file ("+a[ak][ag]+"): play them by it.")
const c=pt(e[ag]||a[ag],60)
let f=await Ae(game,c),d=!1
const p=(await r(game,aX))?.[bg]||{}
if((bg===a.out||D(f)||w(p)[aE](e=>[a[ag],c,f?.[ap]][aE](t=>le(e)===le(t))))&&T("That name belongs to someone dead. Give a living extra a different name."),f&&le(f[ap])!==le(a[ag])&&!(f.aliases||[])[aE](e=>le(e)===le(a[ag]))){const e=[f.age?"age "+f.age:"",pt(f.note||f[aB]||"",120)][ad](Boolean)[aL](aN)
T(f[ap]+" is someone else with a file of their own"+(e?aG+e+bn:"")+". Promote "+a[ag]+" with a name no file has, or, if "+a[ag]+" was "+f[ap]+" all along, bring "+f[ap]+" in by the file and remove "+a[ag]+bf)}const h={name:c,...e.note?{note:pt(e.note,160)}:{},...e[aB]?{description:pt(e[aB],600)}:{},...e[cx]?{speech_manner:pt(e[cx],300)}:{}}
if(s&&(!f||f[ab]===a[ak][ac])){const t=await P(game,aq).get(a[ak])
if(t){const n=[...new N((t.aliases||[])[an](le(c)!==le(a[ag])?[a[ag]]:[]))][al](0,5)
await t[a4]({...h,...t[b3]&&"Any"!==t[b3]?{}:Le(e.note,e[aB]),...n[aa]?{aliases:n}:{}}),f=await C(game,aq,t[ab])||t,delete i[t[ab]],await o(game,aA,w(i)[aa]?i:null)}}if(!f){const n=a.of?await C(game,aK,a.of[ac]||a.of[ag]||a.of):null,r=xe(t)
f=await P(game,aq).create({note:pt(a.what||c,160),...n?.[b3]?{gender:n[b3]}:{},...Le(a.what,e.note,e[aB]),...h,...le(c)!==le(a[ag])?{aliases:[a[ag]]}:{},...r?{home:r}:{},...n?{monster:n}:{}},{folder:bz}),d=!0}const u=l(f),m=L(t)
await We(game,a,f,u,m)
const g=await game.playerCharacter()
if(g&&!kt(g,f)&&(d||!q(g,f[ap]))){for(const[e,n]of[[g,f],[f,g]]){const a=yt(e[aC]||[],n,[ut(t)+b9],{name:n[ap]})
a&&await e[a4]({relationships:a})}await o(game,b_,null)}return{promoted:{from:a[ag],name:f[ap],id:u,made:d},..._,tell_them:a[ag]+" is now "+f[ap]+aG+(d?"new NPC file ":"file ")+u+bn+(m?"; they fight on as "+a[ag]+" and come in by the file when the fight is over.":", in the scene by the file.")+" In the story nothing changes."}}(game,e.promote)
const y=e=>!!e?.[aa],b=[n,a,c,f][aE](y)
if((g?!u||g[aj]:!u||d||h||b)||(g={...g,place:u}),!h||g||b||(d=!0),!(g||d||y(n)||y(a)||y(c)===y(f)))return{added:null,..._,tell_them:"Nothing was written. Run Meet with both learners [who heard] and heard_of [the names]."}
if(g&&await U(game),g&&[aj,bV,bU,bi,bS][af](g[bX]))return aj!==g[bX]||g.tag||!g[ag]&&!g[aj]?rt(game,{...g,tag:g.tag||g[ag]||g[a1]}):at(game,{...g,place:g[aj]||g[ag]})
if(g&&(g[ag]||g[a1]))return async function(game,e){if(aM===e[bX])return async function(game,e){const t=le(e[ag]),n=W(e[a1])
let a=e[aj]||await I(game)
const r=a?[le(a),le(K(a))][ad](Boolean):[]
let o=null
for(const[e,t,n]of await H(game,a))r[aE](t=>t===le(e)||n[aE](e=>(aw+t+aw)[af](aw+le(e)+aw)))&&(r[af](le(e))||r[az](le(e)),o=o||t)
const i=[]
for(const e of(await qe(game,a9))[aD]("\n")){const t=F[bN](e)
t&&t[2]&&i[az]({name:t[1][b0](),file:t[2],type:aJ,role:t[3][b0](),text:aw+le(t[3])+aw})}const s=e=>r[aE](t=>e.text[af](aw+t+aw))?2:o&&(e.text[af](aw+le(o)+aw)||e.text[af](" global "))?1:0
let l=[]
if(t&&(l=i[ad](e=>le(e[ag])===t).map(e=>({...e,score:1})),!l[aa])){const e=t[aD](aw)
l=i[ad](t=>{const n=x(t[ag])
return e[cs](e=>n[aE](t=>t===e||fe(t,e)))}).map(e=>({...e,score:s(e)}))}!l[aa]&&n[aa]&&(l=i.map(e=>{const t=M(e[ag]+aw+e.text),a=n[ad](e=>t[af](e))[aa]
return{...e,score:a?3*a+s(e):0,at:s(e)}})[ad](e=>e[bc]>0&&(e.at>0||!a)))
const c=await he(game,l[bJ]((e,t)=>t[bc]-e[bc])[al](0,3).map(({name:e,file:t,type:n,role:a})=>({name:e,file:t,type:n,role:E(a)})))
return{found:c[aa]?c:null,..._,tell_them:c[aa]?"Existing Faction: "+c.map(e=>e[ag]+" (Faction "+e.id+bF+e[a1][al](0,70)+bn)[aL](aU)+". Use the first that fits: read its file and name it exactly.":"No faction fits: create one only if the story needs a lasting group."}}(game,e)
const t=le(e[ag]),n=W(e[a1])
let a=e[aj]||await I(game)
const{sea:i,atPlace:s}=await ge(game,a)
let c=await we(game,i?[i]:Z)
const f=e=>{const n=e[ad](e=>le(e[ag])===t||le(e[ag][am](/\s*\([^)]*\)$/,""))===t)
if(n[aa])return n.map(e=>({...e,score:s(e)?2:1}))
const a=t[aD](aw)
return e[ad](e=>{const t=x(e[ag])
return a[cs](e=>t[aE](t=>t===e||fe(t,e)))||t[aa]>1&&t[cs](e=>a[af](e))}).map(e=>({...e,score:s(e)?1:0}))}
let d=[]
if(t){d=f(c),!d[aa]&&i&&(d=f(await we(game,Z[ad](e=>e!==i))))
const{W:n,day:r}=await ze(game),o=n.minor?.get(t),s=o||w(n[aY])[aQ](e=>le(e)===t)
if(o||s&&aO===p(n,s,r)){const e=o?aq:ai,t=await P(game,e).get(s),n=await v(game),a=e=>e&&(e[ac]?e[ac]===t?.[ab]:e[ag]===s),r=e=>n[aZ]?.[aQ](t=>t[ag]===e)?.[bY][bo](e=>e[aH]||[])||[],i=(e=>new Set((e[aZ]?.[aQ](e=>"Split Party"===e[ag])?.[bY]||[])[bo](e=>e[aH]||[])[ad](e=>!e[bY]?.[aE](e=>"Whereabouts & Task"===e[cq]&&/^with the party/i[aP](e.text||""))).map(e=>String(e.ref?.[ag]||"")[ao]())))(n).has(s[ao]()),c=t&&(n[ar][aE](e=>a(e[ak]))||!i&&r(b5)[aE](e=>a(e.ref)))
if(t)return{found:[{name:s,id:l(t),type:e,role:"Check the current file.",place:c?n[aj]?.[ag]||"here":"unconfirmed"}],kind:null,..._,tell_them:c?s+" is already here. Read their file.":s+"’s location is unconfirmed. Check their file and what happened before placing them."}}if(!d[aa])for(const t of[aq,aK]){const n=await C(game,t,e[ag])
if(n){const e=D(n)
d=[{name:n[ap],file:n[bm]||n[ap],type:t,gone:e,role:e?aW:m(n.note||n[aB]||"")[al](0,120),place:e?"":a||"",score:1}]
break}}d[aE](e=>!e[bO])&&(d=d[ad](e=>!e[bO]))}if(c=c[ad](e=>!e[bO]),!d[aa]&&n[aa]){const e=e=>{const t=M(e[a1]),a=null==e.does?t:M(e.does)
return{...e,score:n.reduce((e,n)=>e+(t[af](n)?a[af](n)?1:.5:0),0)}}
d=c[ad](s).map(e)[ad](e=>e[bc]>=1)
const t=d[aa]?[]:c[ad](e=>e.rove&&!e.out).map(e)[ad](e=>e[bc]>=1&&n[cs](t=>M(e[a1])[af](t))),i=(d[aa]?d:t)[ad](e=>e[ak])
if(i[aa]>1||t[aa]){const e=le(a||"")+"|"+n[aL](aw),t=await r(game,cy)||{},s=t.key===e&&t.names||[]
let l=i[ad](e=>!s[af](e[ag]))
const c=!l[aa]
c&&(l=i)
const f=l.map(e=>({x:e,s:e[bc]+1.5*Math.random()}))[bJ]((e,t)=>t.s-e.s)[0].x
await o(game,cy,{key:e,names:(c?[]:s)[an]([f[ag]])[al](-12)})
const[d]=await he(game,[{name:f[ag],file:f[ak],type:f[bR],role:E(f[a1]),place:f[aj]}])
if(d)return{found:[d],others_left:l[aa]-1,kind:null,..._,tell_them:d[ag]+aG+d[bR]+aw+d.id+aN+(f.rove?"no fixed post, can be sent here":d[aj])+bF+d[a1][al](0,80)+"). You judge the fit: bring them in by that id, or run Meet with the same find for another ("+(l[aa]-1)+" not offered yet)."}}}const h=await v(game),u=!e[a1]&&t&&!d[aa]&&re(t)>=0,g=u?e[ag]:e[a1],y=m(g||"")[b0](),b=(h[ar]||[])[aE](e=>e&&!e[aI]&&!e[ak]&&!e.of&&le(e[ag])===le(y))
if(!d[aa]&&y&&(!t||u)&&!b&&!te(y)){const e=await game.playerCharacter(),t=le(m(a||"")[aD](cp)[0]),n=re(le(y)),r=new N((h[ar]||[]).map(e=>le(e[ag]))),o=t=>!(r.has(le(t[ag]))||e&&q(e,t[ag][am](/\s*\([^)]*\)$/,""))),i=c[ad](e=>e[ak]&&s(e)&&!e.out&&!ne.has(e.rank)&&!ie[aP](le(e[a1]))&&o(e)).map(e=>({...e,score:(t&&(aw+le(e[a1])+aw)[af](aw+t+aw)?4:0)+(n>=0&&re(le(e[a1]))===n?2:0)+(aq===e[bR]?1:0)}))[bJ]((e,t)=>t[bc]-e[bc]||e[ag].localeCompare(t[ag]))
if(i[aa]){const e=i[0],t=pt(e[a1][am](/\.$/,""),90),n=await P(game,aq===e[bR]?aq:ai).get(e[ak]),a=l(n),r=n?n.dream?"Their dream: "+n.dream:n[bM]?"They hold dear: "+n[bM]:m(n[aB]||"")[aD](/(?<=\.)\s+/)[al](1)[ad](e=>!oe[aP](e)).pop()||"":""
return{found:[{name:e[ag],id:a,type:e[bR],role:t,place:e[aj]}],kind:null,..._,tell_them:e[ag]+" is here: "+t+". Keep them as they are. Bring the story to them: what they know or what happened to them leads to what you needed the "+pt(y,40)+" for. Set their id "+a+bf+(r?aw+pt(r,140):"")}}}const k=await he(game,($=d[ad](e=>e[ak]),$[bJ]((e,t)=>t[bc]-e[bc])[al](0,3)).map(({name:e,file:t,type:n,role:a,place:r})=>({name:e,file:t,type:n,role:E(a),place:r})))
var $
if(k[aa])return{found:k,kind:null,..._,tell_them:d[0][bO]?bH+k.map(e=>e[ag]+aG+e[bR]+aw+e.id+") is gone from the story.")[aL](aw)+" Play on without them.":"Canon match: "+k.map(e=>e[ag]+aG+e[bR]+aw+e.id+aN+e[aj]+bF+e[a1][al](0,60)+bn)[aL](aU)+". Use the first that fits: read it by that id and bring them in by it (set their id)."}
const S=m(e[ag]||e[a1]||"")[b0](),j=S[am](/\s+\d+$/,""),T=new N(w((await ze(game)).W[bg]||{}).map(le)),A=e=>({found:null,kind:null,..._,tell_them:bH+e+" is gone from the story. Play on without them."})
if(S&&(T.has(le(S))||T.has(le(j))))return A(S)
const B=S?(h[ar]||[])[aQ](e=>e&&!e[aI]&&!e[ak]&&!e.of&&le(e[ag])===le(S)):null,O=await Ne(game,{...e,side:B?B[bZ]:e[bZ]},a)
if(je.has(O[ag])&&a3!==(B?B[bZ]:e[bZ])&&!te(S,B?B.what:e[ag]?e[a1]:"")){if(B){const t=await De(game,h,B[ag],B.what||e[a1]||B[ag],await C(game,aK,O[ak]),T,Me(await r(game,aA)),a)
if(t[bg])return t.drop&&await Te(game,[],[t.drop]),A(B[ag])
if(t[ak]){t.made&&await Te(game,[[t[ak][ab],t.key]])
const e=l(t[ak]),n=L(h)
return await We(game,B,t[ak],e,n),{found:[{name:t[ak][ap],id:e,type:aq,role:t[ak].note||"",place:a||""}],kind:null,..._,tell_them:bb+B[ag]+" is now an NPC ("+e+(n?"; swaps in after the fight).":", done).")}}}return{found:null,kind:null,create_npc:!0,..._,tell_them:"No canon person fits: create a new NPC file in /Rpg-layer/NPCs/ (name, note, home) and bring them in by that file."}}const R=await C(game,aK,O[ak])
return B&&await Ie(game,[{p:B,of:R||O[ag]}]),{found:null,kind:{name:O[ag],id:l(R),level:O[bx]},..._,tell_them:bb+(S||"they")+(B?" stays an extra, one "+O[ag]+" (done).":" is an extra: bring them in with of set to "+O[ag]+bf)+" When they matter later: Meet with promote."}}(game,g)
if(g&&g.tag)return rt(game,g)
if(g)return at(game,g)
if(d)return async function(game,e,t){const n=await v(game),a=new N((n[ar]||[]).map(e=>Y(e[ag]))),o=new N(w((await r(game,aX))?.[bg]||{}).map(Y)),i=[],s=new N,l=[],c=e=>{e&&!i[aE](t=>t.$id===e.$id)&&i[aa]<3&&i[az](e)}
if(e){const t=await P(game,aJ).get(e)
t||T("No Faction called "+e+bf),c(t)}const f=(n[ar]||[])[ad](e=>!e[aI]&&e[ak]&&bk===e[ak][ah])[al](0,4),d=(f[aa]?await B(game,ai,f.map(e=>e[ak])):[])[ad](Boolean).map(e=>e[co]||(e.factionTies||[])[0])[ad](Boolean)
if(d[aa])for(const e of await B(game,aJ,d))c(e)
const p=(e,t,n,r)=>{const i=e&&(e.slug||m(e)[aD](cp)[0])
i&&!s.has(i)&&(s.add(i),a.has(i)||a.has(Y(t))||o.has(i)||r&&!/^(available|active)?$/i[aP](m(r))||l[az]({file:i,type:{npc:aq,monster:aK}[e[ah]]||ai,role:t||null,from:n}))}
for(const e of i){const t=e.boss&&(e.roster||[])[aQ](t=>t&&t[bW]&&(t[bW][ac]||t[bW].slug)&&(t[bW][ac]===e.boss[ac]||t[bW].slug===e.boss.slug))
e.boss&&p(e.boss,t?.codename,e[ap],t?.[b8])
for(const t of e.roster||[])p(t[bW],t.codename,e[ap],t[b8])}let h=null
try{h=t?await P(game,a7).get(t):await game.currentLocation()}catch(e){h=null}for(const e of h&&h.frequentNPCs||[])p(e,"",h[ap],null)
const u=(await he(game,l[al](0,12)))[ad](e=>![a,o][aE](t=>t.has(Y(e[ag]))))
return{cast:u,sources:i.map(e=>e[ap])[an](h&&(h.frequentNPCs||[])[aa]?[h[ap]]:[]),..._,tell_them:u[aa]?"Existing people who belong here: "+u.map(e=>{const t=[e[a1],e.rank&&"rank now: "+e.rank][ad](Boolean)[aL](aU)
return e[ag]+(t&&aG+t+bn)})[aL](aN)+". Introduce one of them: read their file by its id first. Invent someone new only if none of them fits.":"No existing named person is listed for this scene"+(i[aa]?"":" (no Faction found: give faction)")+". Use research() for a canon character who fits; if none, run Meet with find {role, place}: it names the kind of extra to bring in."}}(game,h,u)
const k=t?.start||Date.now()
let $=await v(game),S=null,A=0,G=O($)[aa]
if(!t&&!L($)&&G){await U(game)
const e=await Be(game,2)
S=e.settled,A=e.more||0,$=await v(game)}const J=[n,a,c][aE](y),V=J?null:await i(game,"Scene")
if(V){const e=await St(game,{scene:V}),t=await Pt(game,e[cn],null,e[cd])
return!t[bC]&&await i(game,bd)&&(t[bC]=av),t}const Q=J?null:await i(game,bd)
Q&&(e=await St(game,Q.input),({people:n,pairs:a,learners:c,heard_of:f}=e))
const X=($[ar]||[])[ad](e=>!e.of&&!e[cb]&&(e[ak]||e[aI]))
J||Q||(n=X.map(e=>e[ag]))
const ee=Q?Q.done:[],ae=t?Date.now()-k>2e3?0:t.limit:24,se=n||[],ce=(a||[])[ad](e=>e?.a&&e.b&&Y(e.a)!==Y(e.b)),de=c||[],pe=f||[],ue=!J&&!Q&&G===O($)[aa],me=X.map(e=>m(e[ak]?.[ac]||e[ag])[al](-6))[bJ]()[aL](),ye=(ue||Q?.crowd===me)&&me
if(ue&&(se[aa]<2||await r(game,cz)===me))return vt(game,$)
const be=(S?" Given a home (done; a story name is fine): "+S[aL](aU)+bf:"")+R(A)
if(se[aa]<2&&!ce[aa]&&(!de[aa]||!pe[aa]))return{added:null,tell_them:"Nobody new met."+be,..._}
const ke=[],$e=e=>{let t=ke[aQ](t=>Y(t.who)===Y(e))
return t||(t={who:m(e),entries:[]},ke[az](t)),t},Se=(e,t,n)=>{const a=e[aH][aQ](e=>Y(e[ag])===Y(t))
a?a[bK]&&=n:Y(t)!==Y(e.who)&&e[aH][az]({name:m(t),heard:n})}
for(const e of se){const t=$e(e)
for(const e of se)Se(t,e,!1)}for(const e of ce)Se($e(e.a),e.b,!1),Se($e(e.b),e.a,!1)
for(const e of de){const t=$e(e)
for(const e of pe)t[aH][aE](t=>Y(t[ag])===Y(e))||Se(t,e,!0)}const Pe=ee.map(Y),ve=ke[ad](e=>!Pe[af](Y(e.who))),_e=await j(game),Ce=_e?.[aZ]?.[aQ](e=>b5===e[ag]),Oe=new N([...(_e?.[ar]||[])[ad](e=>e[aI]).map(e=>Y(e[ag])),...(Ce?.[bY]||[])[ad](e=>cA===e[bX]&&bI!==e[cq])[bo](e=>(e[aH]||[]).map(e=>Y(e.ref?.[ag]||"")))]),Ee=[],Re=[],Fe=[]
let Ge=[],He=0,Je=0
for(;Ge[aa]<ve[aa]&&Ge[aa]<ae;){const t=Date.now(),n=ve[al](Ge[aa],Math.min(ae,Ge[aa]+Math.min(4,1+(99/ve[0][aH][aa]|0)))),a=e=>(_e?.[ar]||[])[aQ](t=>t[ak]&&Y(t[ag])===Y(e)),r=(await B(game,ai,n.map(e=>a(e.who)?.[ak]||e.who)))[al]()
for(let e=0;e<n[aa];e++)if(!r[e]){const t=a(n[e].who)
r[e]=await C(game,aq,t?t[ak]:n[e].who)}Ge=Ge[an](n)
for(let t=0;t<n[aa];t++){const o=r[t],{who:i,entries:s}=n[t]
if(!o){Fe[az](i)
continue}const l=[],c=[],f=_e?.[ar][aE](e=>e[ak]?.[ac]===o[ab])
let d=null
for(const t of s){const n=a(t[ag])
if(Y(t[ag])===Y(o[ap])||n?.[ak][ac]===o[ab]||e[cd]?.[o[ab]]===t[ag])continue
const r=!t[bK]&&f&&[bk,aV][af](n?.[ak][ah])?n:null,i=d||o[aC]||[],s=e[cd]?.[r?.[ak][ac]],p=r?i[wt(i,r[ak],s)]:z(i,t[ag]),h=a8===p?.[b8]
if(p&&(t[bK]||!h&&(!r||p[aF])))continue
const u=yt(i,r?r[ak]:bQ==typeof p?.[aF]&&p[aF]?p[aF]:{$name:t[ag]},r?[ut(_e)+b9]:[],{name:r?r[ag]:t[ag],heard:t[bK],met:!t[bK],former:s})
u&&(d=u,h?l[az](r?r[ag]:t[ag]):c[az](t[bK]?t[ag]+" (heard of)":r?r[ag]:t[ag]))}!Oe.has(Y(o[ap]))&&[...c,...l][aE](e=>!/ \(heard of\)$/i[aP](e)&&Oe.has(Y(e)))&&Ee[az](o),d&&(await o[a4]({relationships:d}),Je+=c[aa]+l[aa],Re[az](o[ap]+(c[aa]?" adds "+c[aL](aN):"")+(l[aa]?(c[aa]?";":"")+" now has met "+l[aL](aN):"")))}if(He=Math.max(He,Date.now()-t),Je>49||Date.now()-k+He>2e3)break}const Ue=ve[al](Ge[aa]),Ve=e=>e[aa]?e:null,Ke=[]
try{const e=Ce?.[bY][aQ](e=>cA===e[bX]&&bI===e[cq])?.[aH]?.[0]?.ref,t=e=>e[co]||(e.factionTies||[])[0]||e[aM],n=Ee[ad](t),a=e&&n[aa]?await C(game,aJ,e[ac]||e[ag]):null
if(a){const e=await B(game,aJ,n.map(t))
n[a2]((t,n)=>{const r=e[n],o=r&&r[ab]!==a[ab]&&(r.relations||[])[aQ](e=>e[aM]?.[ac]===a[ab])
o&&![cu,"unaware"][af](o.stance)&&Ke[az](t[ap]+aG+r[ap]+"): "+o.stance+" toward the crew"+(o.note?" - "+o.note:""))})}}catch(e){}const Ye=ee[an](Ge.map(e=>e.who))
return Ue[aa]?await s(game,bd,{input:{people:n,pairs:a,learners:c,heard_of:f},done:Ye,crowd:ye}):(await s(game,bd,null),Q&&ye&&await o(game,cz,ye)),Je&&await o(game,b_,null),!ue||Re[aa]||Ue[aa]?{added:Ve(Re),run_again:Ue[aa]?av:null,next_call:null,no_file:Ve(Fe),first_impressions:Ve(Ke),tell_them:(Re[aa]?Re[aL](aU)+bf:Ue[aa]?"Nothing yet.":"Nobody new.")+(Ke[aa]?" First impressions: "+Ke[aL](aU)+bf:"")+be}:vt(game,$)}
