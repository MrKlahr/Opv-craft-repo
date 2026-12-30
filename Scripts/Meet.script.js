// $craft {"referenceId":"01a1e34b-d175-74bc-aab1-2a2c22fbdca1","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="$referenceId",ac="referenceId",ad="filter",af="includes",ag="name",ah="fileTypeSlug",ai="Character",aj="place",ak="file",al="slice",am="replace",an="concat",ao="toLowerCase",ap="$name",aq="NPC",ar="people",au="startsWith",av="Run Meet again with no input.",aw="gone from the story",ax="island",ay="push",az=" ",aA="Auto NPCs",aB="relationships",aC="split",aD="some",aE="person",aF=" (",aG="entries",aH="isPlayer",aI="Faction",aJ="Monster",aK="faction",aL="join",aM=", ",aN="description",aO="unknown",aP="find",aQ="test",aR="findIndex",aS="region",aT="places",aU="; ",aV="npc",aW="Dead: history only, not here.",aX="Where now",aY="trails",aZ="trackers",a$="Dossier given",a_="; real name: ",a0="with ",a1="role",a2="forEach",a3="enemy",a4="update",a5="Script Data - People of ",a6="location",a7="Location",a8="heard of",a9="Script Data - Factions",ba="knows_as",bb="No canon person fits: ",bc="score",bd="Meeting",bf=".",bg="dead",bh="Promoted",bi="storyline",bj="has seen is full: ",bk="character",bl="marks",bm="$slug",bn=")",bo="flatMap",bp="details",bq="remembered",br="has_seen",bs="Index - ",bu=" - World",bv="ship-compartment",bw="stringify",bx="level",bz="/Rpg-layer/NPCs",bA="tell_them",bB="Place remembers",bC="run_again",bD="currentState",bE="Given a home: ",bF=": ",bG="people_here_remember",bH="History only. ",bI="Player faction",bJ="sort",bK="heard",bL="learned",bM="personal_attachment",bN="exec",bO="gone",bP="Valor combat",bQ="object",bR="type",bS="pack",bT="splice",bU="thread",bV="lore",bW="member",bX="kind",bY="fields",bZ="side",b$="about",b_="Scene knows",b0="trim",b1="Blues",b2="tags",b3="Talk heard",b4="Party",b5="remembered_older",b6="world",b7="status",b8=": met them",b9="isInteger",ca="hidden",cb="Adventure",cc="former",cd="Deck news",cf="Scene end",cg="crew",ch="At sea: ",ci="ship",cj=" is ",ck="Ship",cl="Day ",cm="scene",cn="primaryFaction",co="#",cp="label",cq="unplaced",cr="every",cs="neutral",cu="$fileTypeSlug",cv="disclose",cw="speech_manner",cx="Offered",cy="All met",cz="records"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),r=a&&a[e]&&a[e][n]
return null==r?null:JSON.parse(JSON[bw](r))}
async function a(game,e,n,a){const r=await t(game,!0),o={...r&&r[e]||{}}
if(null==a||""===a){if(!(n in o))return
delete o[n]}else o[n]=a
await r[a4]({[e]:o})}const r=(game,e)=>n(game,bl,e),o=(game,e,t)=>a(game,bl,e,t),i=(game,e)=>n(game,"jobs",e),s=(game,e,t)=>a(game,"jobs",e,t),l=e=>e&&e[bm]&&e[ab]?e[bm]+co+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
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
for(const e of Object.values(i.conflicts||{})){for(const n of e[ar]||[]){const a=e.names?.[n]||t(o[ar])[aP](e=>o[ar][e][7]===n)
a&&(l.add(a),o[aY][a]||=[])}for(const t of e[aT]||[])c.add(t)}return{unplaced:l,places:c,wait:s,review:t(i.review||{}),local:i.local||[],uncertain:i.uncertain||[],passengers:i.passengers||{},instead:e(t(i.instead||{})),trails:o[aY],people:o[ar],at:i.at||{},off:e(i.off||[]),dead:i[bg]||{}}}const f=e=>{const t=e&&e.time
return t&&Number[b9](t.day)?t.day:Number((/\bday\s+(\d+)/i[bN](String(t&&(t[cp]||t)||""))||[0,1])[1])}
function d(e,t,n){if(e[cq]?.has(t))return aO
const a=e[ar][t]?.[7],r=e[aY][t]||[],o=e.at[a]
if(e.passengers?.[a]?.[1]>(o?.[1]??-1))return aO
let i=o?.[0]||null
if(i?.[au](a0)){const t=r[aP](e=>e[0]===o[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,s,l]of r)t>(o?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aO:e.off.has(l)||e.wait?.has(l)?i?.[au](a0)&&(i=aO):s[au](a0)||(i=s))
return i}function p(e,t,n,a){if(!a&&e[bg]?.[t])return bO
const r=d(e,t,n)
if(r?.[au](a0)){const t=r[al](5)
return!a&&!e[bg]?.[t]&&p(e,t,n,1)||aO}return cg===r?(a||0)<2&&p(e,"Luffy",n,(a||0)+1)||null:r}function h(e,t,n,a){const r=[p(e,t,n)]
if(a<=n)return r
const o=e[aY][t]||[],i=cg===e.at[e[ar][t]?.[7]]?.[0]||o[aD](e=>cg===e[2]),s=d(e,t,n),l=s?.[au](a0)?s[al](5):null,c=i||l?o[an](i&&e[aY].Luffy||[],e[aY][l]||[])[bJ]((e,t)=>e[1]-t[1]):o
for(const[,o]of c)if(o>n&&o<=a){const n=p(e,t,o)
r[af](n)||r[ay](n)}return r}function u(e,t,n,a){!function(e,t,n){if(e[aT]?.size)for(const[a,r]of Object[aG](t))if(e[aT].has(Y(a)))for(const[t]of r)p(e,t,n)||(e[cq].add(t),e[aY][t]||=[])}(e,t,n)
const r={},o={},i={},s=Object.keys
for(const[e,n]of Object[aG](t))for(const t of n)r[t[0]]=e,o[t[0]]=t
for(const l of new Set([...s(e[aY]),...s(e[bg]||{})])){const s=h(e,l,n,a)
if(1===s[aa]&&null===s[0])continue
const c=s.map(t=>null===t?r[l]||(e[ar][l]||[])[9]||null:t)[ad](Boolean)
i[l]=c,r[l]&&!c[af](r[l])&&(t[r[l]]=t[r[l]][ad](e=>e[0]!==l))
let f=o[l]||e[ar][l]?.[al](0,8)
const p=d(e,l,n)
f&&p&&(f[6]||e[aY][l]?.[aD](e=>/^with /[aQ](e[2])))&&(f=[...f[al](0,3),"",p[au](a0)?"Travelling "+p:"See their sheet.",[],"",f[7]],r[l]&&(t[r[l]]=t[r[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][aD](e=>e[0]===l)&&(t[e]=t[e][an]([f]))}return i}const m=String,g=Boolean,w=Object.keys,y=Object.values,b=Object.entries,k=Object.fromEntries,$=JSON.stringify,S=JSON.parse,N=Set,P=(e,t)=>e.files(t),v=e=>e[bD].get(),_={next_call:null,run_again:null},C=async(e,t,n)=>{try{return n?await P(e,t).get(n):null}catch(e){return null}},I=async e=>{try{return(await e.currentLocation())?.[ap]||null}catch(e){return null}},j=async e=>{try{return await v(e)}catch(e){return null}},x=e=>le(e)[aC](az),M=e=>x(e).map(ce),W=e=>x(e)[ad](e=>e[aa]>2&&!se.has(e)).map(ce),T=e=>{throw new Error(e)},L=e=>(e[aZ]||[])[aD](e=>bP===e[ag]),D=e=>bg===e?.operationAvailability,A=async(e,t)=>{const n=/```json\s*([\s\S]*?)```/[bN](await ze(e,t))
return n?S(n[1]):{}},B=(e,t,n)=>P(e,t).getMany(n),O=e=>(e?.[ar]||[])[ad](e=>e&&!e[aH]&&!e[ak]&&!e.of&&!e.out),E=e=>e[aa]>120?e[al](0,119)+"…":e,R=e=>e?az+e+" more settle next reply.":"",F=/^- (.+?)(?: \[([^\]]+)\])? [—–-] (.+)$/,G=async(e,t,n)=>{let a=""
for(const r of(await ze(e,"Minor People - "+t))[aC]("\n")){const e=/^## (.+)/[bN](r)
if(e){a=e[1][b0]()
continue}const t=F[bN](r)
t&&n(a,t[1][b0](),t[2]||null,t[3][b0]())}}
function z(e,t){const n=Y(t)
return(e||[])[aP](e=>{const t=e&&e[aE]
return!!e&&(t?bQ==typeof t?t.slug===n||m(t.slug||"")[au](n+"-")||Y(e[ag])===n:m(t)[aC](co)[0]===n:Y(e[ag])===n)})||null}function q(e,t){return!!z(e[aB],t)}async function H(game,e){if(!e)return[]
try{const e=(await A(game,"Script Data - Season Tables")).PLACES
if(e[aa]&&e[cr](e=>e?.[0]&&Z[af](e[1])&&Array.isArray(e[2])))return e}catch(e){}const t=await He(game),n=t[ak][Y(e)]||t[ak][K(e)]
return n?.sea?[[n[aS],n.sea,[e]]]:[]}let J={}
async function U(game){return J=await A(game,"Script Data - Town Map"),J}const V=e=>String(e??"")[ao]().normalize("NFD")[am](/[\u0300-\u036f'’"]/g,"")[am](/[^\p{L}\p{M}\p{N}]+/gu,"-")[am](/^-|-$/g,""),K=e=>{const t=V(e)
return J[t]||t},Y=V,Z=["East Blue","Paradise","New World","Red Line","Blues"],Q=/\b(mob|crowd|gang|squad|band|horde|patrol|(?:troop|guard|marine|soldier|knight|pirate|bandit|ninja|grunt|thug|raider|warrior)s?|sentr(?:y|ies)|samurai|mercenar\w*|militia|army|navy|watchm[ae]n|folk|people|children|kids|men|women|crew|famil(?:y|ies)|couple|pair|trio|group|townsfolk|hands|boys|girls|(?:sea|[a-z]{4,})men)\b/,X=/\b[a-z]{3,}(?:[eo]rs|ants|ens|als|ons|ists)\b/,ee=/\b(few|several|bunch|handful|dozen|two|three|four|five|many)\b/,te=(e,t)=>{const n=le(e),a=le(t)
return/\s+\d+$/[aQ](m(e||"")[b0]())||Q[aQ](n)||X[aQ](n)&&(!a||Q[aQ](a)||ee[aQ](a)||X[aQ](a))},ne=new N(["legend","saga-boss","boss","crew"]),ae=[/\b(dock\w*|fish\w*|farm\w*|labou?rer|porter|bartender|barkeep|barmaid|villager|sailor|worker|cook|maid|servant|butler|shop\w*|merchant|vendor|trader|peddler|innkeeper|bar|carpenter|smith)\b/,/\b(noble\w*|king|queen|lord|lady|official|mayor|minister|aristocrat|royal|prince|princess|count|duke|governor)\b/,/\b(fixer|broker|smuggl\w*|thug|bandit\w*|crook|thief|dealer|informant|gambler|swindler|outlaw)\b/],re=e=>ae[aR](t=>t[aQ](e)),oe=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face)\b/i,ie=/\b(infant|baby|toddler|pet|dog|puppy|cat|parrot|animal|deceased|dead|corpse)\b/,se=new N("the and who for with from that this their his her its man woman person someone one local old young town village city red blue green black white yellow grey gray brown golden".split(" ")),le=e=>V(e)[am](/-/g,az),ce=e=>e[aa]>4&&e.endsWith("s")?e[al](0,-1):e
function fe(e,t){if(Math.abs(e[aa]-t[aa])>1||e[aa]<5)return!1
let n=0,a=0,r=0
for(;n<e[aa]&&a<t[aa];)if(e[n]!==t[a]){if(++r>1)return!1
e[aa]>t[aa]?n++:(t[aa]>e[aa]||n++,a++)}else n++,a++
return r+(e[aa]-n)+(t[aa]-a)<=1}async function de(game,e){const t=[],n=await A(game,a5+e),a=n.regions||{},r={},o=(n,a,r)=>{const o=aw===n[6]
t[ay]({name:n[0],file:n[7]||null,type:ai,role:o?n[6]:[n[2],n[3],n[4]][ad](Boolean)[aL](aM)+(!r&&n[6]?aF+n[6]+bn:""),does:le(n[4]||"")+(!r&&n[6]?az+le(n[6]):""),place:a,sea:e,rank:n[2],...r?{rove:!0}:{},out:g(n[6])})}
for(const e of y(n.roving||{}))for(const t of e)o(t,"no fixed post",1)
for(const[e,t]of b(a))for(const n of t)r[n[0]]=[e,n]
const i=await Ge(game),s=u(i.W,a,i.day,i.day)
for(const[e,t]of b(s))r[e]&&1===t[aa]&&bO===t[0]&&a[r[e][0]][ay](r[e][1][al](0,6)[an]([aw],r[e][1][al](7)))
for(const[e,t]of b(a))for(const n of t)o(n,e)
await G(game,e,(n,a,r,o)=>t[ay]({name:a,file:r,type:r?aq:null,role:o,place:"At sea"===n?ch+e:n,sea:e}))
for(const e of t)(i.W[bg][e[ag]]||aw===e[a1])&&(e[bO]=e.out=!0,e[aj]="",e[a1]=aq===e[bR]?aW:aw)
return t[ad](e=>!e[bO]&&aq===e[bR]&&i.W[aT].has(Y(e[aj]))?((i.W.minor||=new Map).set(le(e[ag]),e[ag]),!1):!i.W[cq].has(e[ag])||e[bO])}const pe={person:"Character",npc:"NPC",faction:"Faction",pack:"Monster",place:"Location",thread:"Adventure",storyline:"Adventure",lore:"Lore",item:"Equipment"}
async function he(game,e){return(await async function(game,e){const t={}
e[a2]((e,n)=>{e&&e[ak]&&e[bR]&&(t[e[bR]]=t[e[bR]]||[])[ay](n)})
for(const[n,a]of Object[aG](t)){let t=[]
try{t=await game.files(n).getMany(a.map(t=>e[t][ak]))}catch(e){t=[]}a[a2]((n,a)=>{const r=t[a],o=e[n]
o.id=l(r),o[ag]=o[ag]||r?.[ap],r?.rank_held&&(o.rank=r.rank_held)})}return e}(game,e.map(e=>({...e,type:e[bR]||pe[e[bX]]}))))[ad](e=>e.id).map(({name:t,id:n,file:a,type:r,...o})=>({name:t,id:n,...e[0]&&e[0][bX]?{}:{type:r},...o}))}const ue=/\b(north|south|west) blue\b/,me=e=>{const t=le(e)
return t?Z[aP](e=>t===le(e)||(az+t+az)[af](az+le(e)+az))||(ue[aQ](t)?b1:null):null}
async function ge(game,e){const t=e?[le(e),le(K(e))][ad](Boolean):[],n=new N(t)
let a=null,r=!1,o=e
for(const[o,i,s]of await H(game,e))t[aD](e=>e===le(o)||s[aD](t=>(az+e+az)[af](az+le(t)+az)))&&(n.add(le(o)),a=a||i,r=!0)
if(!a&&(a=me(e),!a)){const t=await j(game)
if(t&&(!e||t[aj]?.[ag]&&le(e)===le(t[aj][ag]))){const e=(t[aZ]||[])[aP](e=>"On Ship"===e[ag])?.[bY]?.[aP](e=>/current sea/i[aQ](e[cp]))
o=[t[aj]?.within,e?.text,...(e?.[aG]||[])[bo](e=>[e?.ref?.[ag],...(e?.[bY]||[]).map(e=>e.text)])][ad](Boolean)[aL](az),a=me(o)}}if(a&&!r){n.add(le(ch+a)),b1!==a&&n.add(le(a)),"Paradise"!==a&&"New World"!==a||n.add(le("Grand Line "+a))
const e=ue[bN](le(o))
e&&n.add(e[0])}return{sea:a,atPlace:e=>n.has(le(e[aj]))}}const we=async(game,e)=>{let t=[]
for(const n of e)t=t[an](await de(game,n))
return t},ye=[[1,"Hired Thug","flunky"],[2,"Bandit","flunky"],[2,"Merchant","flunky"],[2,"Pirate Deckhand","flunky"],[2,"Servant","flunky"],[2,"Town Guard","flunky"],[2,"Townsfolk","flunky"],[4,"Dockside Brute","soldier"],[4,"Smuggler","flunky"],[4,"Street Brawler","soldier"],[5,"Bounty Hunter","soldier"],[5,"Castle Guard","flunky"],[5,"Pirate Raider","flunky"],[6,"Guard Captain","soldier"],[6,"Gunslinger","soldier"],[6,"Hired Blade","flunky"],[6,"Pirate Gunner","flunky"],[6,"Wandering Swordsman","soldier"],[7,"Martial Artist","soldier"],[7,"Ninja","soldier"],[8,"Slave Catcher","flunky"],[9,"Fish-Man Brawler","soldier"],[9,"Mercenary Sniper","soldier"],[9,"Pirate Officer","soldier"],[10,"Seasoned Pirate","flunky"],[10,"Wandering Samurai","soldier"],[11,"Assassin","soldier"],[12,"New World Pirate","flunky"],[13,"Veteran Bounty Hunter","soldier"],[13,"Veteran Enforcer","flunky"],[14,"Elite Ninja","soldier"],[14,"Royal Knight","soldier"],[18,"Ronin Master","soldier"]],be=/\b(beast|swarm|bird|shark|sharks|wolf|bear|tiger|scorpion|sea-king|gorilla|mantis|raptor|animal|predator|insect|serpent)\b/,ke=new N("crew crewman crewmen member members chief boss leader head big small".split(" ")),$e=/\b(thugs?|pirates?|bandits?|raiders?|smugglers?|mercenar\w*|assassins?|brawlers?|catchers?|hired|bounty|ninjas?|enforcers?|blades?|gunners?|marines?|soldiers?|guards?|sentr(?:y|ies)|knights?)\b/,Se=/\b(townsfolk|townsperson|civilian|villager|commoner|citizen)\b/i
async function Ne(game,e,t){const n=await Ce(game,e[ag])||await Ce(game,e[a1])
if(n)return{name:n.troop[ap],file:n.troop[bm],level:n.troop[bx]}
const a=[...new N(W([e[a1],e[ag]][aL](az))[ad](e=>!ke.has(e)))],r=(e,t)=>e===t||Math.min(e[aa],t[aa])>=5&&(e[au](t)||t[au](e)),o={}
for(const e of ye)o[Y(e[1])]=e[0]
let i=[]
for(const e of Z)i=i[an](qe(await ze(game,bs+e+bu))[ad](e=>bS===e[bX]))
i=i[ad]((e,t)=>!be[aQ](e[b2][aL](az)+az+le(e[ag]))&&"swarm"!==e[b2][0]&&i[aR](t=>t[ak]===e[ak])===t)
const s=t?await He(game):null,l=s?s[aP](m(t)[aC](co)[0]):null,c=s&&l?Ve(s,l):()=>0,f=i.map(e=>{const t=x(e[ag])[an](e[b2]).map(ce),n=M(e.hook),i=a.reduce((e,a)=>e+(t[aD](e=>r(e,a))?2:n[aD](e=>r(e,a))?.5:0),0)
return{name:e[ag],file:e[ak],score:i,fit:c(e),level:o[e[ak]]||null,foe:$e[aQ](le(e[ag])+az+e[b2][aL](az))}})[ad](t=>t[bc]>=2&&(!t.foe||!e.strict||a3===e[bZ]||$e[aQ](le(e[ag])))&&(!e.strict||!l||t.fit>0||t[bx]))
if(f[bJ]((e,t)=>t[bc]-e[bc]||t.fit-e.fit||(e[bx]||99)-(t[bx]||99)),f[aa])return{name:f[0][ag],file:f[0][ak],level:f[0][bx]}
const d=(a3===e[bZ]?null:ye[aP](e=>Se[aQ](e[1])))||ye[0]||[1,"Hired Thug"]
return{name:d[1],file:Y(d[1]),level:d[0]}}const Pe=e=>String(e||"")[b0]()[am](/ +\d+$/,""),ve=e=>/\bpirates$/i[aQ](Pe(e)),_e=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][af](e)
async function Ce(game,e,t,n){if(!ve(e))return null
const a=await game.files("Faction").get(Pe(e))
if(!a?.monsters?.[aa])return null
const r=(await game.files("Monster").getMany(a.monsters)).filter(e=>"flunky"===e?.npc_type&&!_e(e[ab]))
if(!r[aa])return null
const o=t&&await game.files("Monster").get(t),i=n||(await game.playerCharacter())?.level||1
return{source:a,troop:r[aP](e=>e[ab]===o?.[ab])||r[bJ]((e,t)=>Math.abs(e[bx]-i)-Math.abs(t[bx]-i)||e[bx]-t[bx])[0],files:r}}async function Ie(game,e){if(!e[aa])return
const t=e.map(({p:e,file:t,of:n})=>{const a=/^[A-Z]+\d+/[bN](String(e.square||"")),r=a?{at:a[0]}:e.area?{area:e.area}:{}
return{...t?{file:t}:{name:e[ag],of:n,...e.what?{what:String(e.what)[al](0,160)}:{}},...e[bZ]?{side:e[bZ]}:{},...r,...e[ca]?{hidden:e[ca]}:{},...!t&&e[bp]&&Object.keys(e[bp])[aa]?{details:e[bp]}:{}}})
await game.currentState.update({leave:e.map(e=>e.p[ag])}),await game.currentState.update({arrive:t})
const n=e[ad](e=>e.p.out)
n[aa]&&await game.currentState.update({people:Object.fromEntries(n.map(e=>[e[ak]&&e[ak][ap]||e.p[ag],{out:e.p.out}]))})}const je=new N(["Townsfolk","Merchant","Servant"]),xe=e=>e?.[aj]?.[ak]&&[a6,ci,bv][af](e[aj][ak][ah])?e[aj][ak]:null,Me=e=>e&&bQ==typeof e&&!Array.isArray(e)?{...e}:{},We=async(game,e,t,n,a)=>a?o(game,bh,{...await r(game,bh)||{},[e[ag]]:{id:n||t[ap]}}):Ie(game,[{p:e,file:t}])
async function Te(game,e,n=[]){if(!e[aa]&&!n[aa])return
const a=await t(game,!0),r=Me((a[bl]||{})[aA])
for(const[t,n]of e)r[t]=n
for(const e of n)delete r[e]
const o={...a[bl]||{}}
w(r)[aa]?o[aA]=r:delete o[aA],await a[a4]({marks:o})}async function Le(game,e,t,n,a,r,o,i,s=xe(e)){const l=dt(t,60),c=s?.[ac]||"n:"+le(i||e?.[aj]?.[ag]||"")
if(r&&r.has(le(l)))return{dead:!0}
const f=e=>{if(D(e)||r&&r.has(le(e[ap])))return{dead:!0,drop:e[ab]}
const t=e.home?.[ac]||null
return!(e[ab] in o)||(s&&t?t!==s[ac]:s||t||o[e[ab]]!==c)?null:{file:e,made:!1,key:c}}
let d=await C(game,aq,l),p=l
if(d){const t=f(d)
if(t)return t
const n=dt(i||e?.[aj]?.[ag]||"",24)
if(!n)return{file:null}
if(p=dt(l+aF+n+bn,60),d=await C(game,aq,p),d)return f(d)||{file:null}}return d=await P(game,aq).create({name:p,note:dt(n||p,160),...s?{home:s}:{},...a?{monster:a}:{}},{folder:bz}),{file:d,made:!0,key:c}}async function De(game,e){for(const t of[aq,ai]){const n=await C(game,t,e)
if(n)return n}return null}async function Ae(game,e=6,n=g){const a=await v(game),r=O(a)[al](0,12),o=await t(game,!1),i=o&&o[bl]||{},s=new N(w((i[aX]||{})[bg]||{}).map(le)),c=[],f=i[bh]||{},d=[],p=[],h=S($(i.Wounds||{})),u=$(h)
for(const[e,t]of b(f)){const n=(a[ar]||[])[aP](t=>t&&!t[aH]&&!t[ak]&&le(t[ag])===le(e)),r=n?await De(game,t.id):null
r&&(D(r)||s.has(le(r[ap]))?(c[ay](n[ag]),delete h[t.id]):(d[ay]({p:n,file:r}),p[ay](n[ag]+cj+r[ap]+aF+l(r)+bn),t.at&&!n.out&&n[bp]&&"number"==typeof n[bp].hp?h[t.id]={at:t.at,hp:n[bp].hp,n:game.currentTurn||0}:delete h[t.id]))}const y=async()=>{c[aa]&&await game.currentState.update({people:k(c[bT](0).map(e=>[e,{out:bg}]))})}
if(await y(),w(f)[aa]||$(h)!==u){const e={...i}
delete e[bh],w(h)[aa]?e.Wounds=h:delete e.Wounds,await(o||await t(game,!0))[a4]({marks:e})}if(d[aa]&&await Ie(game,d),!r[aa])return{settled:p[aa]?p:null,..._,tell_them:p[aa]?bE+p[aL](aU)+bf:"Nobody."}
let P=(a[aj]&&a[aj][ag]?m(a[aj][ag]):null)||await I(game)
const{sea:j,atPlace:x}=await ge(game,P)
let M=(await we(game,j?[j]:Z))[ad](e=>!e[bO])
const W=a[aj]?.[ak],T=ci===W?.[ah]&&W[ac]&&r[aD](e=>a3===e[bZ])&&await C(game,ck,W),L=T?.[aK]&&(await C(game,aI,T[aK]))?.monsters,A=L?.[aa]&&L[aa]<=12?await B(game,aJ,L):[],E=[],F={},G={},z=p,q=Me(i[aA]),H=[],J=[]
let U=0
for(const t of O(await v(game))[ad](n)[al](0,12)){const n=m(t[ag])[am](/\s+\d+$/,""),r=le(n)
if(s.has(le(t[ag]))||s.has(r)){c[ay](t[ag])
continue}const o=M[ad](e=>e[ak]&&(le(e[ag])===r||le(e[ag][am](/\s*\([^)]*\)$/,""))===r))[bJ]((e,t)=>(x(t)?1:0)-(x(e)?1:0))[0],i=o?await C(game,aq===o[bR]?aq:ai,o[ak]):null
if(D(i)){c[ay](t[ag])
continue}if(i){E[ay]({p:t,file:i}),z[ay](t[ag]+cj+i[ap]+aF+l(i)+bn)
continue}const f=a3===t[bZ]&&A[ad](e=>e?.[ap][ao]()===n[ao]())
if(1===f?.[aa]){E[ay]({p:t,of:f[0]}),z[ay](t[ag]+": one "+f[0][ap])
continue}const d=r+"|"+(ve(n)?"":le(t.what))+"|"+(t[bZ]||"")
if(!F[d]){const e=await Ne(game,{name:n,role:t.what||"",side:t[bZ],strict:1},P)
e[ak] in G||(G[e[ak]]=await C(game,aJ,e[ak])),F[d]={k:e,file:G[e[ak]]}}const{k:p,file:h}=F[d]
if(a3!==t[bZ]&&!te(t[ag],t.what)&&je.has(p[ag])){if(H[aa]>=e){U++
continue}const r=await Le(game,a,n,t.what||n,h,s,q,P)
if(r[bg]){r.drop&&J[ay](r.drop),c[ay](t[ag])
continue}if(r[ak]){r.made&&(q[r[ak][ab]]=r.key,H[ay]([r[ak][ab],r.key])),E[ay]({p:t,file:r[ak]}),z[ay](t[ag]+" is NPC "+r[ak][ap]+aF+l(r[ak])+bn)
continue}}E[ay]({p:t,of:h||p[ag]}),z[ay](t[ag]+": one "+p[ag])}return await Te(game,H,J),await y(),await Ie(game,E),z[aa]?{settled:z,more:U||null,..._,tell_them:bE+z[aL](aU)+". Play them as that; a name in the story changes nothing."+R(U)}:{settled:null,more:U||null,..._,tell_them:U?R(U)[b0]():"No living extras need a file. Play on without the dead."}}const Be={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},Oe=["bar","inn","doctor","shipwright","shop","market","port"],Ee={legend:9,"saga-boss":8,boss:8,officer:6,crew:5,civilian:4,soldier:2,grunt:2}
let Re=new Map,Fe=null
async function Ge(game){return Fe||(Fe={W:await c(game),day:f(await j(game))}),Fe}async function ze(game,e){if(Re.has(e))return Re.get(e)
const t=await C(game,"Lore",e),n=m(t&&t.content||"")
return Re.set(e,n),n}function qe(e){const t=[]
for(const n of e[aC]("\n")){if(!n[au]("- "))continue
const e=n[al](2)[aC](" | "),a=e[aa]>=6&&/^(.*) \[([^\]]*)\]$/[bN](e[1])
a&&t[ay]({kind:e[0],name:a[1],file:a[2],places:e[2]?e[2][aC](";"):[],tags:e[3]?e[3][aC](az):[],hook:e[4],w:Number(e[5])||1,extra:e[6]||""})}return t}async function He(game){const e=qe(await ze(game,"Index - Places 1"))[an](qe(await ze(game,"Index - Places 2"))),t={},n={}
for(const a of e){const e=a.extra[aC](";")
a[aS]=e[0]||a[ag],a.sea=Be[a[b2][0]]||null,a[ax]=a[aT][0]||a[ak],a.parent=a[aT][1]||null,n[a[ak]]=a
for(const e of[a[ak],Y(a[ag])])e&&!t[e]&&(t[e]=a)}for(const n of e)for(const e of n.extra[aC](";")[al](1).map(Y))e&&!t[e]&&(t[e]=n)
return{all:e,file:n,find:e=>{const a=Y(e)
if(!a)return null
if(t[a])return t[a]
if(n[K(e)])return n[K(e)]
const r=w(t)[aP](e=>fe(e,a))
return r?t[r]:null}}}function Je(e,t){const n=new N([t[ak]])
for(let t=!0;t;){t=!1
for(const a of e.all)a.parent&&n.has(a.parent)&&!n.has(a[ak])&&(n.add(a[ak]),t=!0)}if(t[ax]===t[ak])for(const a of e.all)a[ax]===t[ak]&&n.add(a[ak])
return{here:n,island:new N(e.all[ad](e=>e[ax]===t[ax]).map(e=>e[ak])[an]([t[ax]]))}}const Ue=(e,t)=>t[aD](t=>e.here.has(t))?3:t[aD](t=>e[ax].has(t))?2:0
function Ve(e,t){if(!t)return()=>0
const n=Je(e,t),a=e[ak][t[ax]]||t,r=new N([t[aS],a[aS],t[ag],a[ag]].map(Y))
return e=>{const a=Ue(n,e[aT])
return a||!e[aS]?a:t[ag][aa]>=5&&m(e.hook)[af](t[ag])?3:r.has(Y(e[aS]))?2:0}}async function Ke(game,e,t){const n=[],a=e=>{const n=t&&t[aP](e)
return n?[n[ax],n[ak]]:[Y(e)]},r=(await A(game,a5+e)).regions||{},o=await Ge(game)
u(o.W,r,o.day,o.day)
for(const[e,t]of b(r))for(const r of t)r[6]||n[ay]({kind:aE,name:r[0],file:r[7],places:a(e),region:e,tags:x([r[2],r[3]][aL](az)),hook:r[4],w:(Ee[r[2]]||4)+r[1]/100,role:[r[2],r[3]][ad](Boolean)[aL](aM),faction:r[3]||null})
return await G(game,e,(e,t,r,i)=>{!r||"At sea"===e||o.W[aT].has(Y(e))||o.W[bg][t]||n[ay]({kind:aV,name:t,file:r,places:a(e),region:e,tags:M(i),hook:i,w:4,role:dt(i[am](/\.$/,""),50)})}),n}async function Ye(game,e){const t=[]
for(const n of(await ze(game,a9))[aC]("\n")){const a=F[bN](n)
if(!a||!a[2])continue
const r=a[3][aC](aM),o=r[aP](e=>/ \(.*\)$/[aQ](e))||"",i=o[am](/ \(.*\)$/,""),s=i&&"no fixed home"!==i?e[aP](i):null
t[ay]({kind:aK,name:a[1][b0](),file:a[2],places:s?[s[ax],s[ak]]:[],tags:M(r[0]+az+a[1]),hook:a[3],w:5,role:r[0],seas:(/\((.*)\)$/[bN](o)||["",""])[1]})}return t}async function Ze(game,e){const t=m(e||"")
if(!t[af](co))return e
for(const e of[a7,ck]){const n=await C(game,e,t)
if(n)return n[ap]}return(e=>{const t=String(e||"")[b0](),n=/#[0-9a-f]{6,}$/i[aQ](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[aQ](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[aQ](t)?t[am](/#[0-9a-f]+$/i,"")[aC]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[al](1))[aL](az):e})(t)}async function Qe(game,e,t){const n=e[aj]||await I(game)
return{name:n,P:n?t[aP](n):null}}const Xe=e=>Number[b9](e?.day)?e.day:Number(/\bday\s+(\d+)/i[bN](e?.[cp]||e)?.[1]),et=e=>e?.[bR]&&!["Sea",ck,"Battle Map"][af](e[bR])
function tt(e){return e?.[b2][af]("sky-island")||["Skypiea","Wano Country","Mary Geoise","Amazon Lily"][af](e?.[aS])?null:b1===e?.sea?/^(North|South|West) Blue$/[aQ](e[aS])&&e[aS]:e?.sea}async function nt(game,e){const n=await He(game),{name:a,P:r}=await Qe(game,e,n)
if(!a)return{lines:null,found:null,..._,tell_them:"Send place: a Location."}
const o=r?null:await async function(game,e,t){const n=Y(e),a=e=>e&&e[ak]!==n&&Y(e[ag])!==n,r=await C(game,a7,e)
if(r&&"Sea"===r[bR])return{sea:!0}
if(r){for(const e of[][an](r[b2]||[],r.aliases||[])){if(Be[e])continue
const n=t[ak][Y(e)]||t[aP](e)
if(a(n))return{P:n}}const e=[r[aN],r.notes,r[bD]][ad](Boolean)[aL](az)[ao](),n=e&&t.all[ad](t=>t[ag][aa]>=6&&a(t)&&e[af](t[ag][ao]()))[bJ]((e,t)=>t[ag][aa]-e[ag][aa]||t.w-e.w)[0]
if(n)return{P:n}}const o=await j(game),i=o&&o.travel||{}
for(const e of[i.to,i.from,o&&o[aj]&&o[aj][ag]]){const n=e?t[aP](m(e)[am](/\s*\([^)]*\)\s*$/,"")):null
if(a(n))return{P:t[ak][n[ax]]||n,on:!0}}return null}(game,a,n),i=await t(game,!0),s={...i[bl],"Dossier given":m(a)[al](0,160)}
if(r||o&&!o.sea||i[bl]?.[a$]===s[a$]||await i[a4]({marks:s}),o&&o.sea)return{lines:null,found:null,..._,tell_them:a+" is open sea: no place dossier. Play on."}
if(!r&&!o)return{lines:null,found:null,..._,tell_them:"No dossier here; play on."}
const{out:l,remote:c}=await async function(game,e,t,n){const a=Je(t,e),r=t[ak][e[ax]]||e,o=e.sea||r.sea,i=Ve(t,e),s=o?qe(await ze(game,bs+o+bu)):[]
let l=[]
for(const e of o?[o]:Z)l=l[an](await Ke(game,e,t))
const c=await Ye(game,t),{W:f}=await Ge(game),d=[e[ak],r[ak],e[aS],r[aS]][aD](e=>f[aT].has(Y(e))),p=(e,t)=>d?[]:e.map(e=>({e,s:10*i(e)+e.w}))[ad](e=>e.s>=20)[bJ]((e,t)=>t.s-e.s)[al](0,t).map(e=>e.e),h=[],u=[],g=(e,t)=>e[ad](e=>e[bX]===t),y=e=>{e&&h[ay](dt(e,160))},b=(e,t)=>u[ay]({name:e[ag],file:e[ak],type:t})
d||y(e[ag]+aF+[e[b2][aP](e=>!Be[e]),r!==e?"on "+r[ag]:null,o][ad](Boolean)[aL](aM)+"): "+e.hook)
const k=p(g(s,bi),1)[0]
k&&(y("Storyline: "+k[ag]+aF+(k[b2][0]||"dormant")+"). "+k.hook),b(k,cb))
const $=p(g(l,aE),30),S=$[ad](e=>/^(legend|saga-boss|boss)/[aQ](e[a1]))[al](0,2)
S[aa]&&(y("Strongest here: "+S.map(e=>e[ag]+aF+e[a1]+bn)[aL](aU)+bf),S[a2](e=>b(e,ai)))
const N=p(g(s,bU),2)
N[aa]&&(y("Threads: "+N.map(e=>e[ag]+bF+e.hook)[aL](az)),N[a2](e=>b(e,cb)))
const P={}
for(const e of $)e[aK]&&(P[e[aK]]=(P[e[aK]]||0)+1)
const I=p(c,3)[an](w(P)[bJ]((e,t)=>P[t]-P[e]).map(e=>c[aP](t=>t[ag]===e))[ad](Boolean))
I[bT](0,I[aa],...I[ad]((e,t)=>I.indexOf(e)===t)[al](0,3))
const j=g(s,bS)
I[aa]&&y("Powers: "+I.map(e=>{const t=j[aP](t=>t[b2][af](e[ak])||i(t)&&t[ag][ao]()[af](e[ag][aC](az)[0][ao]()))
return e[ag]+aF+e[a1]+(t?"; troops: "+t[ag]:"")+bn})[aL](aU)+bf),I[a2](e=>b(e,aI))
const x=t=>m(t.hook)[af](e[ag])?1:0,M=$[ad](e=>!S[af](e))[an](p(g(l,aV),30))[bJ]((e,t)=>x(t)-x(e)||t.w-e.w),W=[[]]
let T=8
for(const e of M){const t=e[ag]+aF+dt(e[a1],40)+bn
if(T+t[aa]+2>159){if(2===W[aa])break
W[ay]([]),T=12}W[W[aa]-1][ay](e),T+=t[aa]+2}const L=(e,t)=>e[aa]?t+e.map(e=>e[ag]+aF+dt(e[a1],40)+bn)[aL](aU)+bf:null
W[0][aa]&&(y(L(W[0],"People: ")),W[0][a2](e=>b(e,aV===e[bX]?aq:ai)))
const A=L(W[1]||[],"More people: "),B=t.all[ad](t=>t!==e&&(a.here.has(t[ak])||t.parent===e[ak]))[bJ]((e,t)=>(t[b2][aD](e=>Oe[af](e))?1:0)-(e[b2][aD](e=>Oe[af](e))?1:0)||t.w-e.w)[al](0,5)
B[aa]&&y("Places here: "+B.map(e=>e[ag]+aF+(e[b2][ad](e=>Oe[af](e))[al](0,2)[aL](aM)||e[b2][aP](e=>!Be[e]))+bn)[aL](aU)+bf)
const O=t.all[ad](t=>t[ax]===e[ax]&&t!==e&&!a.here.has(t[ak]))[bJ]((e,t)=>t.w-e.w)[al](0,3)
O[aa]&&y("Nearby: "+O.map(e=>e[ag])[aL](aM)+bf),A&&h[aa]<8&&(h[ay](dt(A,160)),W[1][a2](e=>b(e,aV===e[bX]?aq:ai)))
const E=ct(t,e),R=await lt(game,e[ak]),F=E!==e?await lt(game,E[ak]):null,G=Array.isArray(n?.Talk)&&n.Talk[aa],z=e=>e[au]("[sea]"),q=n&&et(R)&&(G||[R,F][aD](e=>e?.[bq]?.[aD](z)))&&await v(game),H=q?.[aj]?.[ak],J=a6===H?.[ah]&&H[ac]===R[ab]&&!q.travel&&!n["Voyage underway"],U=e=>!e||J?e:{$referenceId:e[ab],remembered:e[bq]?.[ad](e=>!z(e))},V=it(U(R),U(F),3)
d&&h.unshift(dt(R?.[bD]||"Read the current Location file.",160))
const K={lines:h[al](0,8),...V[aa]?{people_here_remember:V}:{},found:await he(game,u[al](0,20)),..._,tell_them:d?"The location changed. Confirm who remains before placing anyone.":"The place as it stands: weave these into the scene. Read a file before a person speaks."}
return J&&G&&await async function(game,e,t,n,a,r,o,i){const s=Xe(n.time),l=s+"|"+t[ax]
if(!(s>0)||n[aZ][aD](e=>[bP,"Challenge Meter"][af](e[ag]))||a[b3]===l||!n[ar][aD](e=>e[aH]&&!e.out))return
const c=n[aZ][aP](e=>b4===e[ag])?.[bY]||[],f=n[ar][aP](e=>!e[aH]&&!e.out&&!e[ca]&&(!e[bZ]||cs===e[bZ])&&("Townsfolk"===e.of?.[ag]&&e.of[ac]||e[ak]?.[ac]&&(aV===e[ak][ah]||r[aD](t=>t[ag]===e[ak][ag])))&&!c[aD](t=>t[aG]?.[aD](t=>t.ref?.[ag]===e[ag]||t.ref?.[ag]&&t.ref[ag]===e[ak]?.[ag]||t.ref?.[ac]&&t.ref[ac]===e[ak]?.[ac])))
if(!f)return
if(f[ak]){const e=await C(game,aV===f[ak][ah]?aq:ai,f[ak]),t=e?.home?.[ac]&&i[af](e.home[ac])
if(!e||e[ab]!==f[ak][ac]||D(e)||!r[aD](t=>t[ak]===e[bm])&&!t)return}const d=a.Talk[ad](e=>s-e.day<=30),p=d[aR](n=>{const a=e[ak][n.spot],r=s-n.day
return a&&r>=0&&(a[ax]===t[ax]||r>=3&&tt(t)&&tt(a)===tt(t))})
if(p>=0){const[t]=d[bT](p,1)
o.people_say={line:dt(t.line,120),really:t.line},o[bA]+=" Have "+f[ag]+" pass on what they heard from "+e[ak][t.spot][ag]+". Pass on people_say.line as hearsay. Keep any extra detail in really private.",a[b3]=l}d[aa]?a.Talk=d:delete a.Talk}(game,t,e,q,n,$[an](M),K,[R?.[ab],F?.[ab]][ad](Boolean)),{out:K,remote:G&&H?.[ac]&&H[ac]!==R[ab]}}(game,o?o.P:r,n,r&&s)
return c||(l[bG]?s[bB]={key:m(a),lines:l[bG]}:delete s[bB],await i[a4]({marks:s}),o&&(l.lines=[dt(a+cj+(o.on?"on ":"part of ")+o.P[ag]+". Its dossier:",160)][an](l.lines)[al](0,8))),l}async function at(game,e){const t=x(e.tag)[ad](e=>e[aa]>1&&!se.has(e)).map(ce),n=e[bX]||null,a=await He(game),{name:r,P:o}=await Qe(game,e,a),i=Ve(a,o),s=o?o.sea||(a[ak][o[ax]]||o).sea:null,l=e=>!n||n===e,c=async e=>[...l(bS)||l(bU)||l(bi)?qe(await ze(game,bs+e+bu)):[],...l(aE)||l(aV)?await Ke(game,e,a):[],...l(aj)?a.all[ad](t=>t.sea===e):[]].map(t=>({...t,sea:e}))
let f=[...l(aK)?await Ye(game,a):[],...bV===n?qe(await ze(game,"Index - Lore")):[]]
const d=e=>{const a=e[b2][bo](e=>e[aC]("-")).map(ce),r=M(e.hook),o=3*t[ad](t=>a[af](t)||M(e[ag])[af](t))[aa]+t[ad](e=>r[af](e))[aa]
return!o&&t[aa]||n&&e[bX]!==n?0:o+i(e)+(s&&(e.sea===s||(e.seas||"")[af](s))?1:0)+e.w/3},p=(e,t)=>e.map(e=>({e,s:d(e),f:i(e)}))[ad](e=>e.s>0&&e.f>=t)[bJ]((e,t)=>t.s-e.s)[al](0,5).map(e=>e.e),h=s?[s]:Z
for(const e of h)f=f[an](await c(e))
let u=o&&bV!==n?p(f,2):[],m=""
if(!u[aa]&&!t[aa])return{found:null,..._,tell_them:n?"No "+n+" at "+(r||"this place")+bf:"Give find a word to search: Run Meet with find {tag: <a word such as doctor or bar>}, or with place and its name for the place's dossier."}
if(u[aa]||(u=p(f,0),m=o&&bV!==n?"Nothing at "+o[ag]+"; best in "+(s||"every sea")+". ":""),!u[aa]&&s){for(const e of Z[ad](e=>e!==s))f=f[an](await c(e))
u=p(f,0),m="Nothing in "+s+"; best in every sea. "}const g=e=>{const t=a[ak][e]
return t?t[ag]:e},w=await he(game,u.map(e=>({kind:e[bX],name:e[ag],file:e[ak],place:e[aS]||(e[aT][aa]?g(e[aT][e[aT][aa]>1?1:0]):e.sea||""),hook:dt(e.hook,90)}))),y=a.all[aP](t=>le(t[ag])===le(e.tag)),b=" What happened at "+(y?y[ag]:"a place")+": run Meet with place"+(y?' "'+y[ag]+'"':" and its name")+" and read people_here_remember."
return{found:w[aa]?w:null,..._,tell_them:w[aa]?m+w.map(e=>e[ag]+aF+e[bX]+(e[aj]?aM+e[aj]:"")+bn)[aL](aU)+". Use the first that fits: read it by its id."+(y?b:""):"Nothing fits "+(e.tag||n)+(r?" near "+r:"")+bf+b}}const rt=["place","island","sea","world"]
function ot(e,t,n){const a="["+(rt[af](n)?n:aj)+"] "+String(t??"")[am](/\s+/g,az)[b0]()[al](0,180),r=(e[bq]||[])[al](),o=(e[b5]||[])[al]()
if(r[an](o)[aD](e=>String(e)[ao]()===a[ao]()))return null
for(r[ay](a);r[aa]>8;)o[ay](r.shift())
for(;o[aa]>100;)o[bT](0,2,(o[0]+" | "+o[1])[al](0,400))
return o[aa]?{remembered:r,remembered_older:o}:{remembered:r}}function it(e,t,n,a={}){const r=e=>e?(a.all&&e[b5]||[])[an](e[bq]||[]):[],o=!t||t===e||e&&t[ab]===e[ab],i=e=>Number((/\] Day (\d+)/[bN](e)||[0,0])[1]),s=e=>[aj,ax,"sea",b6].indexOf((/^\[([a-z]+)\]/[bN](e)||[0,aj])[1])
return[...new Set(r(e)[an](o?[]:r(t)[ad](e=>s(e)>0)))][ad](e=>!a.keep||a.keep(i(e)))[bJ]((e,t)=>(s(t)>0)-(s(e)>0)||i(t)-i(e)||s(t)-s(e))[al](0,n||3).map(e=>e[am](/^\[[a-z]+\] /,""))}const st='place_saw: Aboard ship use reach "world" only for major public news. Omit local reports.',lt=(game,e)=>C(game,a7,e),ct=(e,t)=>e[ak][Y(t[aS])]||e[ak][t[ax]]||t,ft=async(game,e)=>{const t=await He(game),n=t[aP](e[ap]),a=n&&ct(t,n)
return a&&a!==n&&await lt(game,a[ak])||e},dt=(e,t)=>{const n=String(e??"")[am](/\s+/g,az)[b0]()
return n[aa]>t?n[al](0,t-1).trimEnd()+"…":n},pt=e=>String(e??"")[ao]()[am](/ \(heard of\)$/,"")[am](/[^\p{L}\p{M}\p{N}]+/gu,"-")[am](/^-|-$/g,""),ht=e=>cl+(e.time&&Number[b9](e.time.day)?e.time.day:Number((/\bday\s+(\d+)/i[bN](String(e.time?.[cp]||e.time||""))||[0,1])[1]))+(e[aj]&&e[aj][ag]?aM+dt(String(e[aj][ag])[aC](co)[0][am](/:/g,""),30):"")
function ut(e,t){if(!e||!t)return!1
const n=t[ab]||t[ac],a=t[bm]||t.slug,r=t[cu]||t[ah]
if("string"==typeof e){const r=e[aC](co)[0]
return r===a||r===n||r===t.$id}const o=e[ac]||e[ab]
return n&&o?n===o:e===t||!!a&&(e.slug||e[bm])===a&&(!e[ah]||!r||e[ah]===r)}function mt(e,t){return!(!e||!t)&&(e[aE]?ut(e[aE],t):!!e[ag]&&pt(e[ag])===pt("string"==typeof t?t:t[ap]||t[ag]))}function gt(e,t,n){let a=e[aR](e=>e&&ut(e[aE],t))
if(a<0&&(a=e[aR](e=>mt(e,t))),a<0&&n){const t=e[ad](e=>e&&!e[aE]&&pt(e[ag])===pt(n))
1===t[aa]&&(a=e.indexOf(t[0]))}return a}function wt(e,t,n,a,r){const o=(e||[])[al](),i=a||{},s=e=>{r&&r[ay](e)},l=gt(o,t,i[cc]),c=!!(t[ab]||t[ac]||t.slug||t[bm]),f=l<0?{...c?{person:t}:{},status:i[bK]?a8:"active",trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[l]},d=e=>String(e)[ao]()
let p=l<0&&(i[bK]||i.met||!c)?1:0
l>=0&&!f[aE]&&c&&(f[aE]=t,p++)
const h=l>=0&&a8===f[b7]&&!i[bK]&&(i.met||(n||[])[aa])
h&&(f[b7]="active",p++)
const u=(l<0||h&&!(f.history||[])[aa])&&/^(Day \d+), ([^:]+): (.*)$/[bN](String((n||[])[0]||""))
u&&(f.history=[dt(u[1]+bF+(/^met them\.?$/[aQ](u[3])?"met at "+u[2]+bf:u[3][am](/\.$/,"")+aF+u[2]+")."),160)])
const m=String(f[ba]||""),g=m[aC](a_)[0]||i[ag]||"",w=i.real?g&&pt(g)!==pt(i.real)?dt(g,50)+a_+dt(i.real,50):dt(i.real,50):m||dt(i[ag]||"",50)
w&&w!==m&&(f[ba]=w,p++)
const y=(f[br]||[])[al](),b=(f.told||[])[al](),k=(n||[])[al]()
for(const e of i.seen||[]){const t=dt(e,60)
if(t&&!y[aD](e=>d(e)===d(t))){if(y[aa]>=16){const e=y[aR](e=>/^move: /[aQ](e))
if(e<0&&/^move: /[aQ](t)){s(bj+t+" not kept")
continue}s(bj+y[bT](e<0?0:e,1)[0]+" dropped")}y[ay](t),p++}}for(const e of i.told||[]){const t=dt(e,160)
t&&!b[aD](e=>d(e)===d(t))&&(b[aa]>=8?s("told holds 8 lasting facts, the most: fact not saved"):(b[ay](t),p++))}let $=(f[bL]||[])[al](),S=(f.older||[])[al]()
for(const e of k){const t=dt(e,160)
if(t&&!$[an](S,b)[aD](e=>d(e)===d(t))){for($[ay](t),p++;$[aa]>8;)S[ay]($.shift())
for(;S[aa]>60;){let e=S[aR]((e,t)=>t+1<S[aa]&&e[aa]+S[t+1][aa]+3<=300)
e<0&&(e=0),S[bT](e,2,dt(S[e]+" | "+S[e+1],300))}}}return p?(f[ag]=t[ap]||t[ag]||f[ag]||i[ag],y[aa]&&(f[br]=y),b[aa]&&(f.told=b),$[aa]&&(f[bL]=$),S[aa]&&(f.older=S),l<0?o[ay](f):o[l]=f,o):null}const yt=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,bt=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
async function kt(game,e,t,n,a){const r=le(t)+(n?"|e":"")
if(a.has(r))return a.get(r)
const o=(e[ar]||[])[aP](e=>e&&e[ak]&&le(e[ag])===le(t)),i=o&&o[ak][ah]
let s=null
for(const e of aV===i?[aq]:bk===i?[ai]:n?[ai,aq,"Ego"]:[ai,aq])if(s=await C(game,e,o&&i?o[ak]:t),s)break
return a.set(r,s),s}async function $t(game,e){const t=(await r(game,"Scene cast"))?.reveals
if(!t)return e
const{people:n}=await v(game),a={},o=[]
for(const[e,r]of b(t)){if(!n[aD](t=>t[ak]?.[ac]===e&&t[ag]===r.now&&!t[ca]))continue
const i=n[aD](t=>t[ak]?.[ac]!==e&&le(t[ag])===le(r.was))||y(t)[aD](e=>e!==r&&le(e.was)===le(r.was))
o[ay]({...r,clash:i}),i||(a[e]=r.was)}const i=e=>{const t=e&&o[ad](t=>le(t.was)===le(e))
if(!t?.[aa])return e
if(t[aa]>1||t[0].clash)throw new Error(e+" is ambiguous. Use unique current scene names.")
return t[0].now},s=e=>({...e,a:i(e.a),b:i(e.b)}),{disclose:l,scene:c,knows:f}=e
return{...e,former:a,people:e[ar]?.map(i),pairs:e.pairs?.map(s),learners:e.learners?.map(i),heard_of:e.heard_of?.map(i),disclose:l&&{...l,from:i(l.from),to:l.to.map(i),about:i(l[b$])},scene:c&&{...c,bonds:c.bonds?.map(s)},knows:f&&{who:i(f.who),about:i(f[b$])}}}const St="<what happened>"
async function Nt(game,e,n,a,o){JSON[bw](e||{})[af](St)&&T("Nothing was written. Run Meet again with scene, and write in why what happened in play.")
const{place_saw:i,...s}=e||{},l=$({...s,disclose:n,former:a}),c=await scripts.sceneBonds({by:cm,request:l,public_scene:g(i?.[aa])}),{disclosure:d,saves:p,done:h,bad:u,more:m,place:w,time:y,no_sheet:b}=c
return o&&(o.limit-=(p||0)+Math.min(3,i?.[aa]||0)),h?(i?.[aa]&&await async function(game,e,n,a,o){const i=e[aj]?.[ak],s=a6===i?.[ah]?await lt(game,i):null,l=[ci,bv][af](i?.[ah])&&e[aj][ag],c=n[aD](e=>e?.by_player)&&(await game.playerCharacter())?.$name,d=f(e),p=[],h=[]
let u=l&&(await r(game,cd)||{})
for(const t of n[al](0,3)){let n=dt(t?.fact,140)
const r=rt[af](t?.reach)?t.reach:aj
if(!n){o[ay]("place_saw: give fact, what happened here.")
continue}if(t.by_player){if(!c){o[ay]("place_saw: no player name on record.")
continue}n[au](c+az)||(n=dt(c+az+n,140))}if(!s){if(!l||b6!==r){o[ay](l?st:"place_saw: the scene's place has no Location file.")
continue}const e=ot(u,cl+d+aM+l+bF+n,r)
e&&(u=e,p[ay]({t:n+aF+l+bn,i:[l]})),a[ay](l+" (world): "+n)
continue}const i=aj===r?s:await ft(game,s),f=ot(i,cl+d+(i===s?"":aM+s[ap])+bF+n,r)
try{f&&await i[a4](f)}catch(e){o[ay]("place_saw: this game's Location files cannot hold it yet (Get updates).")
continue}f&&b6===r&&p[ay]({t:n+aF+s[ap]+bn,i:[i[bm],s[bm]]}),f&&"sea"===r&&et(s)&&Xe(e.time)>0&&h[ay]({line:n,spot:s[bm],day:d}),a[ay](i[ap]+" remembers ("+r+"): "+n)}if(h[aa]||p[aa]){const e=await t(game,!0),n={...e[bl]}
p[aa]&&(n.News=(n.News||[])[an](p)),u&&(n[cd]=u),h[aa]&&(n.Talk=(n.Talk||[])[an](h)[al](-12)),await e[a4]({marks:n})}}(game,{place:w,time:y},i,h,u),h[aa]||!u[aa]||m||T(u[cr](e=>e===st)?st:"Nothing was written. "+u[aL](az)+" Run Meet again with scene, fixed."),{...d,written:h[aa]?h:null,not_written:u[aa]?u:null,next_call:null,run_again:m?av:null,tell_them:(d?d[bA]+az:"")+(h[aa]?"Written: "+h[aL](aU)+bf:"Nothing new to write.")+(u[aa]?" Not written: "+u[aL](az):"")+(b?" No bond kept: "+b[aL](aM)+" has no Character or NPC file. Go on.":"")+(m?az+m+" still to write.":"")}):d||c}export default defineScript({description:"Record disclosures, meetings, bonds or scene end. Recall memories (knows), search (find) or list cast. Empty: resume job or record meetings.",beforeNarrationTrigger:"Disclosure, meeting, named arrival or scene end.",afterNarrationTrigger:"People meet, hear of someone or a view changes.",input:{people:{type:"array",optional:true,items:{type:"string"},description:"Who met (default: all here)."},pairs:{type:"array",optional:true,items:{type:"object",properties:{a:{type:"string"},b:{type:"string"}}},description:"Exact pairs who met."},learners:{type:"array",optional:true,items:{type:"string"},description:"Who heard without meeting."},heard_of:{type:"array",optional:true,items:{type:"string"},description:"Names heard of."},extras:{type:"boolean",optional:true,description:"Do First only."},promote:{type:"object",optional:true,description:"Promote/rename extra: {from, name, note}.",properties:{from:{type:"string"},name:{type:"string"},note:{type:"string",optional:true},description:{type:"string",optional:true},speech_manner:{type:"string",optional:true}}},cast:{type:"boolean",optional:true,description:"List named people who belong here."},faction:{type:"string",optional:true,description:"With cast: Faction name."},place:{type:"string",optional:true,description:"Alone: dossier. With cast: other Location."},find:{type:"object",optional:true,properties:{name:{type:"string",optional:true},role:{type:"string",optional:true},tag:{type:"string",optional:true},place:{type:"string",optional:true},kind:{type:"string",optional:true,enum:["person","npc","faction","pack","place","thread","storyline","lore"]}},description:"{place}: dossier. {tag, kind?}: search. {name|role}: person or kind."},disclose:{type:"object",optional:true,description:"Resolve disclosure before narration.",properties:{from:{type:"string",description:"Speaker here."},to:{type:"array",items:{type:"string"},description:"Listeners who hear."},about:{type:"string",optional:true,description:"Default: speaker."},kind:{type:"string",enum:["secret","promise","identity"],description:"Disclosure type."},fact:{type:"string",minLength:1,maxLength:120,description:"One plain sentence."}}},scene:{type:"object",optional:true,description:"Record bonds, public deeds or scene end.",properties:{nothing:{type:"boolean",optional:true,description:"No changes."},live:{type:"boolean",optional:true,description:"Mid-scene bond change."},bonds:{type:"array",optional:true,description:"Changed view in a; brief thoughts; players only if expressed.",items:{type:"object",properties:{a:{type:"string",optional:true,description:"Whose view changed."},b:{type:"string",optional:true,description:"Other person."},change:{type:"string",optional:true,description:'"trust +1"; max 1/scene, first -2..2.'},why:{type:"string",optional:true,description:"Shared event."},current:{type:"string",optional:true,description:"a's thought."},b_current:{type:"string",optional:true,description:"b's thought."},b_change:{type:"string",optional:true,description:'b about a, or "none".'},bond:{type:"string",optional:true,description:"Shared label."},status:{type:"string",optional:true,enum:["active","strained","hostile","distant","ended"],description:"If changed."},established:{type:"boolean",optional:true,description:"Pre-game bond (0..5)."}}}},place_saw:{type:"array",optional:true,description:"Witnessed non-fight deeds.",items:{type:"object",properties:{by_player:{type:"boolean",optional:true,description:"Witnesses can name player; action only in fact."},fact:{type:"string",optional:true,description:"Event (<=100 chars)."},reach:{type:"string",optional:true,enum:["place","island","sea","world"],description:"Ship: world only. Sea: gossip; place/island: local."}}}}}},knows:{type:"object",optional:true,description:"What who knows about about (default: player).",properties:{who:{type:"string",optional:true},about:{type:"string",optional:true}}}},async run(e,{game}){Re=new Map,Fe=null
const t=e[ar]?.[aa]||e.pairs?.[aa]||e.learners?.[aa]||e.heard_of?.[aa];(t||e[cv]||e[cm]||e.knows)&&(e=await $t(game,e))
const n={start:Date.now(),limit:24},a=e[cv],r=a&&await v(game),o=e=>[a.from,...a.to,a[b$]].map(le)[af](le(e[ag]))
if(a&&!L(r)&&O(r)[aD](o)&&(await U(game),await Ae(game,3,o)),a||e[cm]){const a=await Nt(game,e[cm],e[cv],e[cc],n)
if(!t)return a
const r=await vt(game,e,n)
return{...a,...r,run_again:a[bC]||r[bC],tell_them:a[bA]+az+r[bA]}}return e.knows?async function(game,e){const t=await v(game),n=new Map,a=e.who?await kt(game,t,e.who,!1,n):null
a||T("No Character or NPC is called "+(e.who||"(none given)")+". Run Meet again with knows {who: <their name>, about: <whom>}.")
const r=e[b$]?await kt(game,t,e[b$],!0,n)||z(a[aB],e[b$])&&{$name:e[b$]}:await game.playerCharacter()
r||T("No Character, NPC or Ego is called "+e[b$]+". Run Meet again with knows {who: "+a[ap]+", about: <whom>}.")
const o=(a[aB]||[])[aP](e=>mt(e,r))||{},i=bt(a,r)?a[ap]+" knows their own sheet.":function(e,t){const{none:n,head:a,past:r,recent:o,old:i,fixed:s,moments:l}=function(e,t){const n=(e[aB]||[])[aP](e=>mt(e,t)),a=e[ap]+" knows about "+t[ap]+bF
if(!n)return{none:a+"nothing: they have not met."}
if(a8===n[b7]&&!(n.told||[])[aa]&&!(n[bL]||[])[aa]&&!(n.older||[])[aa])return{none:a+"the name, from hearsay only."}
const r=n.history||[],o=!(!n.bond&&!n.current)&&(!r[aa]||r[aD](e=>!/^\s*day\s*\d/i[aQ](String(e)))),i=n.bond&&"New acquaintance"!==n.bond?n.bond:"",s=n[br]||[],l=n[bL]||[],c=n.older||[],f=e=>e[am](/^form: /,"the form ")[am](/^fruit: /,"the ")[am](/^[a-z]+: /,""),d=(p=r,(p||[])[bo](e=>String(e)[aC](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aQ](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),yt[aQ](e)&&!/^Day \d+: fought /[aQ](e)?3:0)}}))[ad](e=>e.dated&&!/^Day \d+: met\b/i[aQ](e.text))
var p
return{head:a,past:o,recent:l,old:c,fixed:e=>(i||o?[(i||"a bond")+(o?", from before the story: knows them well":"")]:[])[an](n[ba]?["knows them as "+String(n[ba])[am](a_,", real name ")]:[])[an](s[aa]?["has seen: "+s[ad](t=>e||!/^move: /[aQ](t)).map(f)[an](e?[]:s[ad](e=>/^move: /[aQ](e))[aa]?[s[ad](e=>/^move: /[aQ](e))[aa]+" moves"]:[])[aL](aM)]:[])[an]((n.told||[]).map(e=>"told "+e)),moments:d}}(e,t)
return n||a+(s(!0)[an](l.map(e=>e.text),i,o)[aL](aU)||"the name and face only")+bf+(r?"":" Nothing else.")}(a,r)
let s=null,l=null
if(aV===a[cu])s=a.home&&a6===a.home[ah]?await lt(game,a.home):null
else{const e=(await Ge(game)).W,t=(e[ar][a[ap]]||[])[9]
s=t?await lt(game,t):null,l=n=>{const r=p(e,a[ap],n)
return!r||r===t}}const c=s?it(s,await ft(game,s),3,{all:!0,keep:l}):[]
return{knows:i,...c[aa]?{home_remembers:c}:{},lasting:[o[ba]?"Knows them as: "+o[ba]:null,(o[br]||[])[aa]?"Has seen: "+o[br][aL](aM):null][ad](Boolean)[an]((o.told||[]).map(e=>"Told or promised: "+e)),recent:o[bL]||[],long_term:o.older||[],tell_them:i+(c[aa]?" From home, "+s[ap]+", they remember: "+c[aL](aU)+bf:"")+" They recall only that, and their own sheet.",..._}}(game,e.knows):vt(game,e)}})
async function Pt(game,e){const t=e[aj]?.[ag]
if(t&&!L(e)&&!e.travel&&Y(await r(game,a$))!==Y(t))return nt(game,{place:t})
const n=!L(e)&&await r(game,cf),a=n&&JSON[bw]([n.who,n.facts])
if(n&&n.asked===a)return Nt(game,{nothing:!0},null,null,{start:Date.now(),limit:24})
if(n){const e=(await game.playerCharacter())?.$name,t=(n.who||[])[aP](t=>t!==e)
return await o(game,cf,{...n,asked:a}),{added:null,..._,tell_them:(t?"The scene with "+t:"A finished scene")+' waits. Run Meet with scene {"nothing": true}.'+(t?" Only if a bond changed in play, run Meet with scene "+JSON[bw]({bonds:[{a:t,b:e,change:"trust +1",why:St}]})+" with your own change and why.":"")}}T("Nobody new to write. Send place or scene in input as Do First shows, or play on.")}async function vt(game,e,t){let{people:n,pairs:a,learners:c,heard_of:f,cast:d,faction:h,place:u,find:g}=e
if(e.extras)return await U(game),Ae(game)
if(u=await Ze(game,u),g&&g[aj]&&(g={...g,place:await Ze(game,g[aj])}),e.promote)return async function(game,e){const t=await v(game),n=(t[ar]||[])[ad](e=>e&&!e[aH]),a=n[aP](t=>le(t[ag])===le(e.from))
a||T("Nobody called "+e.from+" is in the scene. In it: "+n.map(e=>e[ag])[aL](aM)+bf)
const i=Me(await r(game,aA)),s=!(!a[ak]||aV!==a[ak][ah]||!(a[ak][ac] in i))
a[ak]&&!s&&T(a[ag]+" already has a file ("+a[ak][ag]+"): play them by it.")
const c=dt(e[ag]||a[ag],60)
let f=await De(game,c),d=!1
const p=(await r(game,aX))?.[bg]||{}
if((bg===a.out||D(f)||w(p)[aD](e=>[a[ag],c,f?.[ap]][aD](t=>le(e)===le(t))))&&T("That name belongs to someone dead. Give a living extra a different name."),f&&le(f[ap])!==le(a[ag])&&!(f.aliases||[])[aD](e=>le(e)===le(a[ag]))){const e=[f.age?"age "+f.age:"",dt(f.note||f[aN]||"",120)][ad](Boolean)[aL](aM)
T(f[ap]+" is someone else with a file of their own"+(e?aF+e+bn:"")+". Promote "+a[ag]+" with a name no file has, or, if "+a[ag]+" was "+f[ap]+" all along, bring "+f[ap]+" in by the file and remove "+a[ag]+bf)}const h={name:c,...e.note?{note:dt(e.note,160)}:{},...e[aN]?{description:dt(e[aN],600)}:{},...e[cw]?{speech_manner:dt(e[cw],300)}:{}}
if(s&&(!f||f[ab]===a[ak][ac])){const e=await P(game,aq).get(a[ak])
if(e){const t=[...new N((e.aliases||[])[an](le(c)!==le(a[ag])?[a[ag]]:[]))][al](0,5)
await e[a4]({...h,...t[aa]?{aliases:t}:{}}),f=await C(game,aq,e[ab])||e,delete i[e[ab]],await o(game,aA,w(i)[aa]?i:null)}}if(!f){const e=a.of?await C(game,aJ,a.of[ac]||a.of[ag]||a.of):null,n=xe(t)
f=await P(game,aq).create({note:dt(a.what||c,160),...h,...le(c)!==le(a[ag])?{aliases:[a[ag]]}:{},...n?{home:n}:{},...e?{monster:e}:{}},{folder:bz}),d=!0}const u=l(f),m=L(t)
await We(game,a,f,u,m)
const g=await game.playerCharacter()
if(g&&!bt(g,f)&&(d||!q(g,f[ap]))){for(const[e,n]of[[g,f],[f,g]]){const a=wt(e[aB]||[],n,[ht(t)+b8],{name:n[ap]})
a&&await e[a4]({relationships:a})}await o(game,b_,null)}return{promoted:{from:a[ag],name:f[ap],id:u,made:d},..._,tell_them:a[ag]+" is now "+f[ap]+aF+(d?"new NPC file ":"file ")+u+bn+(m?"; they fight on as "+a[ag]+" and come in by the file when the fight is over.":", in the scene by the file.")+" In the story nothing changes."}}(game,e.promote)
const y=e=>!!e?.[aa],b=[n,a,c,f][aD](y)
if((g?!u||g[aj]:!u||d||h||b)||(g={...g,place:u}),!h||g||b||(d=!0),!(g||d||y(n)||y(a)||y(c)===y(f)))return{added:null,..._,tell_them:"Nothing was written. Run Meet with both learners [who heard] and heard_of [the names]."}
if(g&&await U(game),g&&[aj,bV,bU,bi,bS][af](g[bX]))return aj!==g[bX]||g.tag||!g[ag]&&!g[aj]?at(game,{...g,tag:g.tag||g[ag]||g[a1]}):nt(game,{...g,place:g[aj]||g[ag]})
if(g&&(g[ag]||g[a1]))return async function(game,e){if(aK===e[bX])return async function(game,e){const t=le(e[ag]),n=W(e[a1])
let a=e[aj]||await I(game)
const r=a?[le(a),le(K(a))][ad](Boolean):[]
let o=null
for(const[e,t,n]of await H(game,a))r[aD](t=>t===le(e)||n[aD](e=>(az+t+az)[af](az+le(e)+az)))&&(r[af](le(e))||r[ay](le(e)),o=o||t)
const i=[]
for(const e of(await ze(game,a9))[aC]("\n")){const t=F[bN](e)
t&&t[2]&&i[ay]({name:t[1][b0](),file:t[2],type:aI,role:t[3][b0](),text:az+le(t[3])+az})}const s=e=>r[aD](t=>e.text[af](az+t+az))?2:o&&(e.text[af](az+le(o)+az)||e.text[af](" global "))?1:0
let l=[]
if(t&&(l=i[ad](e=>le(e[ag])===t).map(e=>({...e,score:1})),!l[aa])){const e=t[aC](az)
l=i[ad](t=>{const n=x(t[ag])
return e[cr](e=>n[aD](t=>t===e||fe(t,e)))}).map(e=>({...e,score:s(e)}))}!l[aa]&&n[aa]&&(l=i.map(e=>{const t=M(e[ag]+az+e.text),a=n[ad](e=>t[af](e))[aa]
return{...e,score:a?3*a+s(e):0,at:s(e)}})[ad](e=>e[bc]>0&&(e.at>0||!a)))
const c=await he(game,l[bJ]((e,t)=>t[bc]-e[bc])[al](0,3).map(({name:e,file:t,type:n,role:a})=>({name:e,file:t,type:n,role:E(a)})))
return{found:c[aa]?c:null,..._,tell_them:c[aa]?"Existing Faction: "+c.map(e=>e[ag]+" (Faction "+e.id+bF+e[a1][al](0,70)+bn)[aL](aU)+". Use the first that fits: read its file and name it exactly.":"No faction fits: create one only if the story needs a lasting group."}}(game,e)
const t=le(e[ag]),n=W(e[a1])
let a=e[aj]||await I(game)
const{sea:i,atPlace:s}=await ge(game,a)
let c=await we(game,i?[i]:Z)
const f=e=>{const n=e[ad](e=>le(e[ag])===t||le(e[ag][am](/\s*\([^)]*\)$/,""))===t)
if(n[aa])return n.map(e=>({...e,score:s(e)?2:1}))
const a=t[aC](az)
return e[ad](e=>{const t=x(e[ag])
return a[cr](e=>t[aD](t=>t===e||fe(t,e)))||t[aa]>1&&t[cr](e=>a[af](e))}).map(e=>({...e,score:s(e)?1:0}))}
let d=[]
if(t){d=f(c),!d[aa]&&i&&(d=f(await we(game,Z[ad](e=>e!==i))))
const{W:n,day:r}=await Ge(game),o=n.minor?.get(t),s=o||w(n[aY])[aP](e=>le(e)===t)
if(o||s&&aO===p(n,s,r)){const e=o?aq:ai,t=await P(game,e).get(s),n=await v(game),a=e=>e&&(e[ac]?e[ac]===t?.[ab]:e[ag]===s),r=e=>n[aZ]?.[aP](t=>t[ag]===e)?.[bY][bo](e=>e[aG]||[])||[],i=(e=>new Set((e[aZ]?.[aP](e=>"Split Party"===e[ag])?.[bY]||[])[bo](e=>e[aG]||[])[ad](e=>!e[bY]?.[aD](e=>"Whereabouts & Task"===e[cp]&&/^with the party/i[aQ](e.text||""))).map(e=>String(e.ref?.[ag]||"")[ao]())))(n).has(s[ao]()),c=t&&(n[ar][aD](e=>a(e[ak]))||!i&&r(b4)[aD](e=>a(e.ref)))
if(t)return{found:[{name:s,id:l(t),type:e,role:"Check the current file.",place:c?n[aj]?.[ag]||"here":"unconfirmed"}],kind:null,..._,tell_them:c?s+" is already here. Read their file.":s+"’s location is unconfirmed. Check their file and what happened before placing them."}}if(!d[aa])for(const t of[aq,aJ]){const n=await C(game,t,e[ag])
if(n){const e=D(n)
d=[{name:n[ap],file:n[bm]||n[ap],type:t,gone:e,role:e?aW:m(n.note||n[aN]||"")[al](0,120),place:e?"":a||"",score:1}]
break}}d[aD](e=>!e[bO])&&(d=d[ad](e=>!e[bO]))}if(c=c[ad](e=>!e[bO]),!d[aa]&&n[aa]){const e=e=>{const t=M(e[a1]),a=null==e.does?t:M(e.does)
return{...e,score:n.reduce((e,n)=>e+(t[af](n)?a[af](n)?1:.5:0),0)}}
d=c[ad](s).map(e)[ad](e=>e[bc]>=1)
const t=d[aa]?[]:c[ad](e=>e.rove&&!e.out).map(e)[ad](e=>e[bc]>=1&&n[cr](t=>M(e[a1])[af](t))),i=(d[aa]?d:t)[ad](e=>e[ak])
if(i[aa]>1||t[aa]){const e=le(a||"")+"|"+n[aL](az),t=await r(game,cx)||{},s=t.key===e&&t.names||[]
let l=i[ad](e=>!s[af](e[ag]))
const c=!l[aa]
c&&(l=i)
const f=l.map(e=>({x:e,s:e[bc]+1.5*Math.random()}))[bJ]((e,t)=>t.s-e.s)[0].x
await o(game,cx,{key:e,names:(c?[]:s)[an]([f[ag]])[al](-12)})
const[d]=await he(game,[{name:f[ag],file:f[ak],type:f[bR],role:E(f[a1]),place:f[aj]}])
if(d)return{found:[d],others_left:l[aa]-1,kind:null,..._,tell_them:d[ag]+aF+d[bR]+az+d.id+aM+(f.rove?"no fixed post, can be sent here":d[aj])+bF+d[a1][al](0,80)+"). You judge the fit: bring them in by that id, or run Meet with the same find for another ("+(l[aa]-1)+" not offered yet)."}}}const h=await v(game),u=!e[a1]&&t&&!d[aa]&&re(t)>=0,g=u?e[ag]:e[a1],y=m(g||"")[b0](),b=(h[ar]||[])[aD](e=>e&&!e[aH]&&!e[ak]&&!e.of&&le(e[ag])===le(y))
if(!d[aa]&&y&&(!t||u)&&!b&&!te(y)){const e=await game.playerCharacter(),t=le(m(a||"")[aC](co)[0]),n=re(le(y)),r=new N((h[ar]||[]).map(e=>le(e[ag]))),o=t=>!(r.has(le(t[ag]))||e&&q(e,t[ag][am](/\s*\([^)]*\)$/,""))),i=c[ad](e=>e[ak]&&s(e)&&!e.out&&!ne.has(e.rank)&&!ie[aQ](le(e[a1]))&&o(e)).map(e=>({...e,score:(t&&(az+le(e[a1])+az)[af](az+t+az)?4:0)+(n>=0&&re(le(e[a1]))===n?2:0)+(aq===e[bR]?1:0)}))[bJ]((e,t)=>t[bc]-e[bc]||e[ag].localeCompare(t[ag]))
if(i[aa]){const e=i[0],t=dt(e[a1][am](/\.$/,""),90),n=await P(game,aq===e[bR]?aq:ai).get(e[ak]),a=l(n),r=n?n.dream?"Their dream: "+n.dream:n[bM]?"They hold dear: "+n[bM]:m(n[aN]||"")[aC](/(?<=\.)\s+/)[al](1)[ad](e=>!oe[aQ](e)).pop()||"":""
return{found:[{name:e[ag],id:a,type:e[bR],role:t,place:e[aj]}],kind:null,..._,tell_them:e[ag]+" is here: "+t+". Keep them as they are. Bring the story to them: what they know or what happened to them leads to what you needed the "+dt(y,40)+" for. Set their id "+a+bf+(r?az+dt(r,140):"")}}}const k=await he(game,($=d[ad](e=>e[ak]),$[bJ]((e,t)=>t[bc]-e[bc])[al](0,3)).map(({name:e,file:t,type:n,role:a,place:r})=>({name:e,file:t,type:n,role:E(a),place:r})))
var $
if(k[aa])return{found:k,kind:null,..._,tell_them:d[0][bO]?bH+k.map(e=>e[ag]+aF+e[bR]+az+e.id+") is gone from the story.")[aL](az)+" Play on without them.":"Canon match: "+k.map(e=>e[ag]+aF+e[bR]+az+e.id+aM+e[aj]+bF+e[a1][al](0,60)+bn)[aL](aU)+". Use the first that fits: read it by that id and bring them in by it (set their id)."}
const S=m(e[ag]||e[a1]||"")[b0](),j=S[am](/\s+\d+$/,""),T=new N(w((await Ge(game)).W[bg]||{}).map(le)),A=e=>({found:null,kind:null,..._,tell_them:bH+e+" is gone from the story. Play on without them."})
if(S&&(T.has(le(S))||T.has(le(j))))return A(S)
const B=S?(h[ar]||[])[aP](e=>e&&!e[aH]&&!e[ak]&&!e.of&&le(e[ag])===le(S)):null,O=await Ne(game,{...e,side:B?B[bZ]:e[bZ]},a)
if(je.has(O[ag])&&a3!==(B?B[bZ]:e[bZ])&&!te(S,B?B.what:e[ag]?e[a1]:"")){if(B){const t=await Le(game,h,B[ag],B.what||e[a1]||B[ag],await C(game,aJ,O[ak]),T,Me(await r(game,aA)),a)
if(t[bg])return t.drop&&await Te(game,[],[t.drop]),A(B[ag])
if(t[ak]){t.made&&await Te(game,[[t[ak][ab],t.key]])
const e=l(t[ak]),n=L(h)
return await We(game,B,t[ak],e,n),{found:[{name:t[ak][ap],id:e,type:aq,role:t[ak].note||"",place:a||""}],kind:null,..._,tell_them:bb+B[ag]+" is now an NPC ("+e+(n?"; swaps in after the fight).":", done).")}}}return{found:null,kind:null,create_npc:!0,..._,tell_them:"No canon person fits: create a new NPC file in /Rpg-layer/NPCs/ (name, note, home) and bring them in by that file."}}const R=await C(game,aJ,O[ak])
return B&&await Ie(game,[{p:B,of:R||O[ag]}]),{found:null,kind:{name:O[ag],id:l(R),level:O[bx]},..._,tell_them:bb+(S||"they")+(B?" stays an extra, one "+O[ag]+" (done).":" is an extra: bring them in with of set to "+O[ag]+bf)+" When they matter later: Meet with promote."}}(game,g)
if(g&&g.tag)return at(game,g)
if(g)return nt(game,g)
if(d)return async function(game,e,t){const n=await v(game),a=new N((n[ar]||[]).map(e=>Y(e[ag]))),o=new N(w((await r(game,aX))?.[bg]||{}).map(Y)),i=[],s=new N,l=[],c=e=>{e&&!i[aD](t=>t.$id===e.$id)&&i[aa]<3&&i[ay](e)}
if(e){const t=await P(game,aI).get(e)
t||T("No Faction called "+e+bf),c(t)}const f=(n[ar]||[])[ad](e=>!e[aH]&&e[ak]&&bk===e[ak][ah])[al](0,4),d=(f[aa]?await B(game,ai,f.map(e=>e[ak])):[])[ad](Boolean).map(e=>e[cn]||(e.factionTies||[])[0])[ad](Boolean)
if(d[aa])for(const e of await B(game,aI,d))c(e)
const p=(e,t,n,r)=>{const i=e&&(e.slug||m(e)[aC](co)[0])
i&&!s.has(i)&&(s.add(i),a.has(i)||a.has(Y(t))||o.has(i)||r&&!/^(available|active)?$/i[aQ](m(r))||l[ay]({file:i,type:{npc:aq,monster:aJ}[e[ah]]||ai,role:t||null,from:n}))}
for(const e of i){const t=e.boss&&(e.roster||[])[aP](t=>t&&t[bW]&&(t[bW][ac]||t[bW].slug)&&(t[bW][ac]===e.boss[ac]||t[bW].slug===e.boss.slug))
e.boss&&p(e.boss,t?.codename,e[ap],t?.[b7])
for(const t of e.roster||[])p(t[bW],t.codename,e[ap],t[b7])}let h=null
try{h=t?await P(game,a7).get(t):await game.currentLocation()}catch(e){h=null}for(const e of h&&h.frequentNPCs||[])p(e,"",h[ap],null)
const u=(await he(game,l[al](0,12)))[ad](e=>![a,o][aD](t=>t.has(Y(e[ag]))))
return{cast:u,sources:i.map(e=>e[ap])[an](h&&(h.frequentNPCs||[])[aa]?[h[ap]]:[]),..._,tell_them:u[aa]?"Existing people who belong here: "+u.map(e=>{const t=[e[a1],e.rank&&"rank now: "+e.rank][ad](Boolean)[aL](aU)
return e[ag]+(t&&aF+t+bn)})[aL](aM)+". Introduce one of them: read their file by its id first. Invent someone new only if none of them fits.":"No existing named person is listed for this scene"+(i[aa]?"":" (no Faction found: give faction)")+". Use research() for a canon character who fits; if none, run Meet with find {role, place}: it names the kind of extra to bring in."}}(game,h,u)
const k=t?.start||Date.now()
let $=await v(game),S=null,A=0,G=O($)[aa]
if(!t&&!L($)&&G){await U(game)
const e=await Ae(game,2)
S=e.settled,A=e.more||0,$=await v(game)}const J=[n,a,c][aD](y),V=J?null:await i(game,"Scene")
if(V){const e=await $t(game,{scene:V}),t=await Nt(game,e[cm],null,e[cc])
return!t[bC]&&await i(game,bd)&&(t[bC]=av),t}const Q=J?null:await i(game,bd)
Q&&(e=await $t(game,Q.input),({people:n,pairs:a,learners:c,heard_of:f}=e))
const X=($[ar]||[])[ad](e=>!e.of&&!e[ca]&&(e[ak]||e[aH]))
J||Q||(n=X.map(e=>e[ag]))
const ee=Q?Q.done:[],ae=t?Date.now()-k>2e3?0:t.limit:24,se=n||[],ce=(a||[])[ad](e=>e?.a&&e.b&&Y(e.a)!==Y(e.b)),de=c||[],pe=f||[],ue=!J&&!Q&&G===O($)[aa],me=X.map(e=>m(e[ak]?.[ac]||e[ag])[al](-6))[bJ]()[aL](),ye=(ue||Q?.crowd===me)&&me
if(ue&&(se[aa]<2||await r(game,cy)===me))return Pt(game,$)
const be=(S?" Given a home (done; a story name is fine): "+S[aL](aU)+bf:"")+R(A)
if(se[aa]<2&&!ce[aa]&&(!de[aa]||!pe[aa]))return{added:null,tell_them:"Nobody new met."+be,..._}
const ke=[],$e=e=>{let t=ke[aP](t=>Y(t.who)===Y(e))
return t||(t={who:m(e),entries:[]},ke[ay](t)),t},Se=(e,t,n)=>{const a=e[aG][aP](e=>Y(e[ag])===Y(t))
a?a[bK]&&=n:Y(t)!==Y(e.who)&&e[aG][ay]({name:m(t),heard:n})}
for(const e of se){const t=$e(e)
for(const e of se)Se(t,e,!1)}for(const e of ce)Se($e(e.a),e.b,!1),Se($e(e.b),e.a,!1)
for(const e of de){const t=$e(e)
for(const e of pe)t[aG][aD](t=>Y(t[ag])===Y(e))||Se(t,e,!0)}const Pe=ee.map(Y),ve=ke[ad](e=>!Pe[af](Y(e.who))),_e=await j(game),Ce=_e?.[aZ]?.[aP](e=>b4===e[ag]),Be=new N([...(_e?.[ar]||[])[ad](e=>e[aH]).map(e=>Y(e[ag])),...(Ce?.[bY]||[])[ad](e=>cz===e[bX]&&bI!==e[cp])[bo](e=>(e[aG]||[]).map(e=>Y(e.ref?.[ag]||"")))]),Oe=[],Ee=[],Re=[]
let Fe=[],qe=0,He=0
for(;Fe[aa]<ve[aa]&&Fe[aa]<ae;){const t=Date.now(),n=ve[al](Fe[aa],Math.min(ae,Fe[aa]+Math.min(4,1+(99/ve[0][aG][aa]|0)))),a=e=>(_e?.[ar]||[])[aP](t=>t[ak]&&Y(t[ag])===Y(e)),r=(await B(game,ai,n.map(e=>a(e.who)?.[ak]||e.who)))[al]()
for(let e=0;e<n[aa];e++)if(!r[e]){const t=a(n[e].who)
r[e]=await C(game,aq,t?t[ak]:n[e].who)}Fe=Fe[an](n)
for(let t=0;t<n[aa];t++){const o=r[t],{who:i,entries:s}=n[t]
if(!o){Re[ay](i)
continue}const l=[],c=[],f=_e?.[ar][aD](e=>e[ak]?.[ac]===o[ab])
let d=null
for(const t of s){const n=a(t[ag])
if(Y(t[ag])===Y(o[ap])||n?.[ak][ac]===o[ab]||e[cc]?.[o[ab]]===t[ag])continue
const r=!t[bK]&&f&&[bk,aV][af](n?.[ak][ah])?n:null,i=d||o[aB]||[],s=e[cc]?.[r?.[ak][ac]],p=r?i[gt(i,r[ak],s)]:z(i,t[ag]),h=a8===p?.[b7]
if(p&&(t[bK]||!h&&(!r||p[aE])))continue
const u=wt(i,r?r[ak]:bQ==typeof p?.[aE]&&p[aE]?p[aE]:{$name:t[ag]},r?[ht(_e)+b8]:[],{name:r?r[ag]:t[ag],heard:t[bK],met:!t[bK],former:s})
u&&(d=u,h?l[ay](r?r[ag]:t[ag]):c[ay](t[bK]?t[ag]+" (heard of)":r?r[ag]:t[ag]))}!Be.has(Y(o[ap]))&&[...c,...l][aD](e=>!/ \(heard of\)$/i[aQ](e)&&Be.has(Y(e)))&&Oe[ay](o),d&&(await o[a4]({relationships:d}),He+=c[aa]+l[aa],Ee[ay](o[ap]+(c[aa]?" adds "+c[aL](aM):"")+(l[aa]?(c[aa]?";":"")+" now has met "+l[aL](aM):"")))}if(qe=Math.max(qe,Date.now()-t),He>49||Date.now()-k+qe>2e3)break}const Je=ve[al](Fe[aa]),Ue=e=>e[aa]?e:null,Ve=[]
try{const e=Ce?.[bY][aP](e=>cz===e[bX]&&bI===e[cp])?.[aG]?.[0]?.ref,t=e=>e[cn]||(e.factionTies||[])[0]||e[aK],n=Oe[ad](t),a=e&&n[aa]?await C(game,aI,e[ac]||e[ag]):null
if(a){const e=await B(game,aI,n.map(t))
n[a2]((t,n)=>{const r=e[n],o=r&&r[ab]!==a[ab]&&(r.relations||[])[aP](e=>e[aK]?.[ac]===a[ab])
o&&![cs,"unaware"][af](o.stance)&&Ve[ay](t[ap]+aF+r[ap]+"): "+o.stance+" toward the crew"+(o.note?" - "+o.note:""))})}}catch(e){}const Ke=ee[an](Fe.map(e=>e.who))
return Je[aa]?await s(game,bd,{input:{people:n,pairs:a,learners:c,heard_of:f},done:Ke,crowd:ye}):(await s(game,bd,null),Q&&ye&&await o(game,cy,ye)),He&&await o(game,b_,null),!ue||Ee[aa]||Je[aa]?{added:Ue(Ee),run_again:Je[aa]?av:null,next_call:null,no_file:Ue(Re),first_impressions:Ue(Ve),tell_them:(Ee[aa]?Ee[aL](aU)+bf:Je[aa]?"Nothing yet.":"Nobody new.")+(Ve[aa]?" First impressions: "+Ve[aL](aU)+bf:"")+be}:Pt(game,$)}
