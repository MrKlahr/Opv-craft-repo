// $craft {"referenceId":"01a1e34b-d175-74bc-aab1-2a2c22fbdca1","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="$referenceId",ac="referenceId",ad="filter",af="includes",ag="name",ah="fileTypeSlug",ai="Character",aj="slice",ak="place",al="file",am="replace",an="concat",ao="toLowerCase",ap="$name",aq="NPC",ar="people",au="startsWith",av="push",aw="Run Meet again with no input.",ax="gone from the story",ay="island",az=" ",aA="Auto NPCs",aB="relationships",aC="some",aD="split",aE="person",aF=" (",aG="join",aH="entries",aI="isPlayer",aJ="Faction",aK="Monster",aL="faction",aM=", ",aN="description",aO="; ",aP="unknown",aQ="findIndex",aR="find",aS="region",aT="places",aU="npc",aV="test",aW="Dead: history only, not here.",aX="Where now",aY="trails",aZ="trackers",a$="Dossier given",a_="; real name: ",a0="with ",a1="role",a2="forEach",a3="enemy",a4="update",a5="Script Data - People of ",a6="location",a7="Location",a8="heard of",a9="Script Data - Factions",ba="knows_as",bb="the name and face only",bc="No canon person fits: ",bd="score",bf="Meeting",bg=".",bh="dead",bi="Promoted",bj="storyline",bk="has seen is full: ",bl="character",bm="marks",bn="$slug",bo=")",bp="details",bq="remembered",br="has_seen",bs="Index - ",bu=" - World",bv="ship-compartment",bw="level",bx="/Rpg-layer/NPCs",bz="tell_them",bA="Place remembers",bB="run_again",bC="exec",bD="currentState",bE="Given a home: ",bF=": ",bG="people_here_remember",bH=" Nothing else.",bI="History only. ",bJ="Player faction",bK="sort",bL="flatMap",bM="heard",bN="learned",bO="personal_attachment",bP="gone",bQ="Valor combat",bR="object",bS="type",bT="pack",bU="splice",bV="thread",bW="lore",bX="member",bY="kind",bZ="fields",b$="side",b_="about",b0="Scene knows",b1="trim",b2="Blues",b3="tags",b4="Talk heard",b5="Party",b6="remembered_older",b7="world",b8="status",b9=": met them",ca="isInteger",cb="hidden",cc="Adventure",cd="former",cf="Deck news",cg="#",ch="crew",ci="At sea: ",cj="ship",ck=" is ",cl="Ship",cm="Day ",cn="scene",co="primaryFaction",cp="label",cq="unplaced",cr="every",cs="neutral",cu="$fileTypeSlug",cv="disclose",cw="speech_manner",cx="Offered",cy="All met",cz="records"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),o=a&&a[e]&&a[e][n]
return null==o?null:JSON.parse(JSON.stringify(o))}
async function a(game,e,n,a){const o=await t(game,!0),r={...o&&o[e]||{}}
if(null==a||""===a){if(!(n in r))return
delete r[n]}else r[n]=a
await o[a4]({[e]:r})}const o=(game,e)=>n(game,bm,e),r=(game,e,t)=>a(game,bm,e,t),i=(game,e)=>n(game,"jobs",e),s=(game,e,t)=>a(game,"jobs",e,t),l=e=>e&&e[bn]&&e[ab]?e[bn]+cg+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[aa];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[aa]>>2]|=128<<t[aa]%4*8,a[16*n-2]=8*t[aa]
const o=[],r=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)o[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,s=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[aa];e+=16){let t=i,n=s,f=l,p=c
for(let i=0;i<64;i++){const s=i>>4,l=0===s?i:1===s?(5*i+1)%16:2===s?(3*i+5)%16:7*i%16,c=p,d=r[4*s+i%4],h=t+(0===s?n&f|~n&p:1===s?n&p|f&~p:2===s?n^f^p:f^(n|~p))+o[i]+a[e+l]|0
p=f,f=n,n=n+(h<<d|h>>>32-d)|0,t=c}i=i+t|0,s=s+n|0,l=l+f|0,c=c+p|0}return[i,s,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aG](""))[aG]("")}(e[ab])[aj](0,8):null
async function c(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bC](String(n.content||"")),r=a&&JSON.parse(a[1])
if(!r?.[aY]||!r[ar])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const i=await o(game,aX)||{},s=e(i.wait||[])
for(const e of s)for(const t of r.needed_by?.[e]||[])s.add(t)
const l=e(),c=e()
for(const e of Object.values(i.conflicts||{})){for(const n of e[ar]||[]){const a=e.names?.[n]||t(r[ar])[aR](e=>r[ar][e][7]===n)
a&&(l.add(a),r[aY][a]||=[])}for(const t of e[aT]||[])c.add(t)}return{unplaced:l,places:c,wait:s,review:t(i.review||{}),local:i.local||[],uncertain:i.uncertain||[],passengers:i.passengers||{},instead:e(t(i.instead||{})),trails:r[aY],people:r[ar],at:i.at||{},off:e(i.off||[]),dead:i[bh]||{}}}const f=e=>{const t=e&&e.time
return t&&Number[ca](t.day)?t.day:Number((/\bday\s+(\d+)/i[bC](String(t&&(t[cp]||t)||""))||[0,1])[1])}
function p(e,t,n){if(e[cq]?.has(t))return aP
const a=e[ar][t]?.[7],o=e[aY][t]||[],r=e.at[a]
if(e.passengers?.[a]?.[1]>(r?.[1]??-1))return aP
let i=r?.[0]||null
if(i?.[au](a0)){const t=o[aR](e=>e[0]===r[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,s,l]of o)t>(r?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aP:e.off.has(l)||e.wait?.has(l)?i?.[au](a0)&&(i=aP):s[au](a0)||(i=s))
return i}function d(e,t,n,a){if(!a&&e[bh]?.[t])return bP
const o=p(e,t,n)
if(o?.[au](a0)){const t=o[aj](5)
return!a&&!e[bh]?.[t]&&d(e,t,n,1)||aP}return ch===o?(a||0)<2&&d(e,"Luffy",n,(a||0)+1)||null:o}function h(e,t,n,a){const o=[d(e,t,n)]
if(a<=n)return o
const r=e[aY][t]||[],i=ch===e.at[e[ar][t]?.[7]]?.[0]||r[aC](e=>ch===e[2]),s=p(e,t,n),l=s?.[au](a0)?s[aj](5):null,c=i||l?r[an](i&&e[aY].Luffy||[],e[aY][l]||[])[bK]((e,t)=>e[1]-t[1]):r
for(const[,r]of c)if(r>n&&r<=a){const n=d(e,t,r)
o[af](n)||o[av](n)}return o}function m(e,t,n,a){!function(e,t,n){if(e[aT]?.size)for(const[a,o]of Object[aH](t))if(e[aT].has(Y(a)))for(const[t]of o)d(e,t,n)||(e[cq].add(t),e[aY][t]||=[])}(e,t,n)
const o={},r={},i={},s=Object.keys
for(const[e,n]of Object[aH](t))for(const t of n)o[t[0]]=e,r[t[0]]=t
for(const l of new Set([...s(e[aY]),...s(e[bh]||{})])){const s=h(e,l,n,a)
if(1===s[aa]&&null===s[0])continue
const c=s.map(t=>null===t?o[l]||(e[ar][l]||[])[9]||null:t)[ad](Boolean)
i[l]=c,o[l]&&!c[af](o[l])&&(t[o[l]]=t[o[l]][ad](e=>e[0]!==l))
let f=r[l]||e[ar][l]?.[aj](0,8)
const d=p(e,l,n)
f&&d&&(f[6]||e[aY][l]?.[aC](e=>/^with /[aV](e[2])))&&(f=[...f[aj](0,3),"",d[au](a0)?"Travelling "+d:"See their sheet.",[],"",f[7]],o[l]&&(t[o[l]]=t[o[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][aC](e=>e[0]===l)&&(t[e]=t[e][an]([f]))}return i}const u=String,g=Boolean,w=Object.keys,y=Object.values,b=Object.entries,k=Object.fromEntries,$=JSON.stringify,P=JSON.parse,v=Set,S=(e,t)=>e.files(t),N=e=>e[bD].get(),_={next_call:null,run_again:null},C=async(e,t,n)=>{try{return n?await S(e,t).get(n):null}catch(e){return null}},I=async e=>{try{return(await e.currentLocation())?.[ap]||null}catch(e){return null}},j=async e=>{try{return await N(e)}catch(e){return null}},x=e=>le(e)[aD](az),M=e=>x(e).map(ce),W=e=>x(e)[ad](e=>e[aa]>2&&!se.has(e)).map(ce),T=e=>{throw new Error(e)},L=e=>(e[aZ]||[])[aC](e=>bQ===e[ag]),D=e=>bh===e?.operationAvailability,B=async(e,t)=>{const n=/```json\s*([\s\S]*?)```/[bC](await ze(e,t))
return n?P(n[1]):{}},A=(e,t,n)=>S(e,t).getMany(n),O=e=>(e?.[ar]||[])[ad](e=>e&&!e[aI]&&!e[al]&&!e.of&&!e.out),E=e=>e[aa]>120?e[aj](0,119)+"…":e,F=e=>e?az+e+" more settle next reply.":"",R=/^- (.+?)(?: \[([^\]]+)\])? [—–-] (.+)$/,G=async(e,t,n)=>{let a=""
for(const o of(await ze(e,"Minor People - "+t))[aD]("\n")){const e=/^## (.+)/[bC](o)
if(e){a=e[1][b1]()
continue}const t=R[bC](o)
t&&n(a,t[1][b1](),t[2]||null,t[3][b1]())}}
function z(e,t){const n=Y(t)
return(e||[])[aR](e=>{const t=e&&e[aE]
return!!e&&(t?bR==typeof t?t.slug===n||u(t.slug||"")[au](n+"-")||Y(e[ag])===n:u(t)[aD](cg)[0]===n:Y(e[ag])===n)})||null}function H(e,t){return!!z(e[aB],t)}async function q(game,e){if(!e)return[]
try{const e=(await B(game,"Script Data - Season Tables")).PLACES
if(e[aa]&&e[cr](e=>e?.[0]&&Z[af](e[1])&&Array.isArray(e[2])))return e}catch(e){}const t=await qe(game),n=t[al][Y(e)]||t[al][K(e)]
return n?.sea?[[n[aS],n.sea,[e]]]:[]}let U={}
async function J(game){return U=await B(game,"Script Data - Town Map"),U}const V=e=>String(e??"")[ao]().normalize("NFD")[am](/[\u0300-\u036f'’"]/g,"")[am](/[^\p{L}\p{M}\p{N}]+/gu,"-")[am](/^-|-$/g,""),K=e=>{const t=V(e)
return U[t]||t},Y=V,Z=["East Blue","Paradise","New World","Red Line","Blues"],Q=/\b(mob|crowd|gang|squad|band|horde|patrol|(?:troop|guard|marine|soldier|knight|pirate|bandit|ninja|grunt|thug|raider|warrior)s?|sentr(?:y|ies)|samurai|mercenar\w*|militia|army|navy|watchm[ae]n|folk|people|children|kids|men|women|crew|famil(?:y|ies)|couple|pair|trio|group|townsfolk|hands|boys|girls|(?:sea|[a-z]{4,})men)\b/,X=/\b[a-z]{3,}(?:[eo]rs|ants|ens|als|ons|ists)\b/,ee=/\b(few|several|bunch|handful|dozen|two|three|four|five|many)\b/,te=(e,t)=>{const n=le(e),a=le(t)
return/\s+\d+$/[aV](u(e||"")[b1]())||Q[aV](n)||X[aV](n)&&(!a||Q[aV](a)||ee[aV](a)||X[aV](a))},ne=new v(["legend","saga-boss","boss","crew"]),ae=[/\b(dock\w*|fish\w*|farm\w*|labou?rer|porter|bartender|barkeep|barmaid|villager|sailor|worker|cook|maid|servant|butler|shop\w*|merchant|vendor|trader|peddler|innkeeper|bar|carpenter|smith)\b/,/\b(noble\w*|king|queen|lord|lady|official|mayor|minister|aristocrat|royal|prince|princess|count|duke|governor)\b/,/\b(fixer|broker|smuggl\w*|thug|bandit\w*|crook|thief|dealer|informant|gambler|swindler|outlaw)\b/],oe=e=>ae[aQ](t=>t[aV](e)),re=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face)\b/i,ie=/\b(infant|baby|toddler|pet|dog|puppy|cat|parrot|animal|deceased|dead|corpse)\b/,se=new v("the and who for with from that this their his her its man woman person someone one local old young town village city red blue green black white yellow grey gray brown golden".split(" ")),le=e=>V(e)[am](/-/g,az),ce=e=>e[aa]>4&&e.endsWith("s")?e[aj](0,-1):e
function fe(e,t){if(Math.abs(e[aa]-t[aa])>1||e[aa]<5)return!1
let n=0,a=0,o=0
for(;n<e[aa]&&a<t[aa];)if(e[n]!==t[a]){if(++o>1)return!1
e[aa]>t[aa]?n++:(t[aa]>e[aa]||n++,a++)}else n++,a++
return o+(e[aa]-n)+(t[aa]-a)<=1}async function pe(game,e){const t=[],n=await B(game,a5+e),a=n.regions||{},o={},r=(n,a,o)=>{const r=ax===n[6]
t[av]({name:n[0],file:n[7]||null,type:ai,role:r?n[6]:[n[2],n[3],n[4]][ad](Boolean)[aG](aM)+(!o&&n[6]?aF+n[6]+bo:""),does:le(n[4]||"")+(!o&&n[6]?az+le(n[6]):""),place:a,sea:e,rank:n[2],...o?{rove:!0}:{},out:g(n[6])})}
for(const e of y(n.roving||{}))for(const t of e)r(t,"no fixed post",1)
for(const[e,t]of b(a))for(const n of t)o[n[0]]=[e,n]
const i=await Ge(game),s=m(i.W,a,i.day,i.day)
for(const[e,t]of b(s))o[e]&&1===t[aa]&&bP===t[0]&&a[o[e][0]][av](o[e][1][aj](0,6)[an]([ax],o[e][1][aj](7)))
for(const[e,t]of b(a))for(const n of t)r(n,e)
await G(game,e,(n,a,o,r)=>t[av]({name:a,file:o,type:o?aq:null,role:r,place:"At sea"===n?ci+e:n,sea:e}))
for(const e of t)(i.W[bh][e[ag]]||ax===e[a1])&&(e[bP]=e.out=!0,e[ak]="",e[a1]=aq===e[bS]?aW:ax)
return t[ad](e=>!e[bP]&&aq===e[bS]&&i.W[aT].has(Y(e[ak]))?((i.W.minor||=new Map).set(le(e[ag]),e[ag]),!1):!i.W[cq].has(e[ag])||e[bP])}const de={person:"Character",npc:"NPC",faction:"Faction",pack:"Monster",place:"Location",thread:"Adventure",storyline:"Adventure",lore:"Lore",item:"Equipment"}
async function he(game,e){return(await async function(game,e){const t={}
e[a2]((e,n)=>{e&&e[al]&&e[bS]&&(t[e[bS]]=t[e[bS]]||[])[av](n)})
for(const[n,a]of Object[aH](t)){let t=[]
try{t=await game.files(n).getMany(a.map(t=>e[t][al]))}catch(e){t=[]}a[a2]((n,a)=>{const o=t[a],r=e[n]
r.id=l(o),r[ag]=r[ag]||o?.[ap],o?.rank_held&&(r.rank=o.rank_held)})}return e}(game,e.map(e=>({...e,type:e[bS]||de[e[bY]]}))))[ad](e=>e.id).map(({name:t,id:n,file:a,type:o,...r})=>({name:t,id:n,...e[0]&&e[0][bY]?{}:{type:o},...r}))}const me=/\b(north|south|west) blue\b/,ue=e=>{const t=le(e)
return t?Z[aR](e=>t===le(e)||(az+t+az)[af](az+le(e)+az))||(me[aV](t)?b2:null):null}
async function ge(game,e){const t=e?[le(e),le(K(e))][ad](Boolean):[],n=new v(t)
let a=null,o=!1,r=e
for(const[r,i,s]of await q(game,e))t[aC](e=>e===le(r)||s[aC](t=>(az+e+az)[af](az+le(t)+az)))&&(n.add(le(r)),a=a||i,o=!0)
if(!a&&(a=ue(e),!a)){const t=await j(game)
if(t&&(!e||t[ak]?.[ag]&&le(e)===le(t[ak][ag]))){const e=(t[aZ]||[])[aR](e=>"On Ship"===e[ag])?.[bZ]?.[aR](e=>/current sea/i[aV](e[cp]))
r=[t[ak]?.within,e?.text,...(e?.[aH]||[])[bL](e=>[e?.ref?.[ag],...(e?.[bZ]||[]).map(e=>e.text)])][ad](Boolean)[aG](az),a=ue(r)}}if(a&&!o){n.add(le(ci+a)),b2!==a&&n.add(le(a)),"Paradise"!==a&&"New World"!==a||n.add(le("Grand Line "+a))
const e=me[bC](le(r))
e&&n.add(e[0])}return{sea:a,atPlace:e=>n.has(le(e[ak]))}}const we=async(game,e)=>{let t=[]
for(const n of e)t=t[an](await pe(game,n))
return t},ye=[[1,"Hired Thug","flunky"],[2,"Bandit","flunky"],[2,"Merchant","flunky"],[2,"Pirate Deckhand","flunky"],[2,"Servant","flunky"],[2,"Town Guard","flunky"],[2,"Townsfolk","flunky"],[4,"Dockside Brute","soldier"],[4,"Smuggler","flunky"],[4,"Street Brawler","soldier"],[5,"Bounty Hunter","soldier"],[5,"Castle Guard","flunky"],[5,"Pirate Raider","flunky"],[6,"Guard Captain","soldier"],[6,"Gunslinger","soldier"],[6,"Hired Blade","flunky"],[6,"Pirate Gunner","flunky"],[6,"Wandering Swordsman","soldier"],[7,"Martial Artist","soldier"],[7,"Ninja","soldier"],[8,"Slave Catcher","flunky"],[9,"Fish-Man Brawler","soldier"],[9,"Mercenary Sniper","soldier"],[9,"Pirate Officer","soldier"],[10,"Seasoned Pirate","flunky"],[10,"Wandering Samurai","soldier"],[11,"Assassin","soldier"],[12,"New World Pirate","flunky"],[13,"Veteran Bounty Hunter","soldier"],[13,"Veteran Enforcer","flunky"],[14,"Elite Ninja","soldier"],[14,"Royal Knight","soldier"],[18,"Ronin Master","soldier"]],be=/\b(beast|swarm|bird|shark|sharks|wolf|bear|tiger|scorpion|sea-king|gorilla|mantis|raptor|animal|predator|insect|serpent)\b/,ke=new v("crew crewman crewmen member members chief boss leader head big small".split(" ")),$e=/\b(thugs?|pirates?|bandits?|raiders?|smugglers?|mercenar\w*|assassins?|brawlers?|catchers?|hired|bounty|ninjas?|enforcers?|blades?|gunners?|marines?|soldiers?|guards?|sentr(?:y|ies)|knights?)\b/,Pe=/\b(townsfolk|townsperson|civilian|villager|commoner|citizen)\b/i
async function ve(game,e,t){const n=await Ce(game,e[ag])||await Ce(game,e[a1])
if(n)return{name:n.troop[ap],file:n.troop[bn],level:n.troop[bw]}
const a=[...new v(W([e[a1],e[ag]][aG](az))[ad](e=>!ke.has(e)))],o=(e,t)=>e===t||Math.min(e[aa],t[aa])>=5&&(e[au](t)||t[au](e)),r={}
for(const e of ye)r[Y(e[1])]=e[0]
let i=[]
for(const e of Z)i=i[an](He(await ze(game,bs+e+bu))[ad](e=>bT===e[bY]))
i=i[ad]((e,t)=>!be[aV](e[b3][aG](az)+az+le(e[ag]))&&"swarm"!==e[b3][0]&&i[aQ](t=>t[al]===e[al])===t)
const s=t?await qe(game):null,l=s?s[aR](u(t)[aD](cg)[0]):null,c=s&&l?Ve(s,l):()=>0,f=i.map(e=>{const t=x(e[ag])[an](e[b3]).map(ce),n=M(e.hook),i=a.reduce((e,a)=>e+(t[aC](e=>o(e,a))?2:n[aC](e=>o(e,a))?.5:0),0)
return{name:e[ag],file:e[al],score:i,fit:c(e),level:r[e[al]]||null,foe:$e[aV](le(e[ag])+az+e[b3][aG](az))}})[ad](t=>t[bd]>=2&&(!t.foe||!e.strict||a3===e[b$]||$e[aV](le(e[ag])))&&(!e.strict||!l||t.fit>0||t[bw]))
if(f[bK]((e,t)=>t[bd]-e[bd]||t.fit-e.fit||(e[bw]||99)-(t[bw]||99)),f[aa])return{name:f[0][ag],file:f[0][al],level:f[0][bw]}
const p=(a3===e[b$]?null:ye[aR](e=>Pe[aV](e[1])))||ye[0]||[1,"Hired Thug"]
return{name:p[1],file:Y(p[1]),level:p[0]}}const Se=e=>String(e||"")[b1]()[am](/ +\d+$/,""),Ne=e=>/\bpirates$/i[aV](Se(e)),_e=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][af](e)
async function Ce(game,e,t,n){if(!Ne(e))return null
const a=await game.files("Faction").get(Se(e))
if(!a?.monsters?.[aa])return null
const o=(await game.files("Monster").getMany(a.monsters)).filter(e=>"flunky"===e?.npc_type&&!_e(e[ab]))
if(!o[aa])return null
const r=t&&await game.files("Monster").get(t),i=n||(await game.playerCharacter())?.level||1
return{source:a,troop:o[aR](e=>e[ab]===r?.[ab])||o[bK]((e,t)=>Math.abs(e[bw]-i)-Math.abs(t[bw]-i)||e[bw]-t[bw])[0],files:o}}async function Ie(game,e){if(!e[aa])return
const t=e.map(({p:e,file:t,of:n})=>{const a=/^[A-Z]+\d+/[bC](String(e.square||"")),o=a?{at:a[0]}:e.area?{area:e.area}:{}
return{...t?{file:t}:{name:e[ag],of:n,...e.what?{what:String(e.what)[aj](0,160)}:{}},...e[b$]?{side:e[b$]}:{},...o,...e[cb]?{hidden:e[cb]}:{},...!t&&e[bp]&&Object.keys(e[bp])[aa]?{details:e[bp]}:{}}})
await game.currentState.update({leave:e.map(e=>e.p[ag])}),await game.currentState.update({arrive:t})
const n=e[ad](e=>e.p.out)
n[aa]&&await game.currentState.update({people:Object.fromEntries(n.map(e=>[e[al]&&e[al][ap]||e.p[ag],{out:e.p.out}]))})}const je=new v(["Townsfolk","Merchant","Servant"]),xe=e=>e?.[ak]?.[al]&&[a6,cj,bv][af](e[ak][al][ah])?e[ak][al]:null,Me=e=>e&&bR==typeof e&&!Array.isArray(e)?{...e}:{},We=async(game,e,t,n,a)=>a?r(game,bi,{...await o(game,bi)||{},[e[ag]]:{id:n||t[ap]}}):Ie(game,[{p:e,file:t}])
async function Te(game,e,n=[]){if(!e[aa]&&!n[aa])return
const a=await t(game,!0),o=Me((a[bm]||{})[aA])
for(const[t,n]of e)o[t]=n
for(const e of n)delete o[e]
const r={...a[bm]||{}}
w(o)[aa]?r[aA]=o:delete r[aA],await a[a4]({marks:r})}async function Le(game,e,t,n,a,o,r,i,s=xe(e)){const l=pt(t,60),c=s?.[ac]||"n:"+le(i||e?.[ak]?.[ag]||"")
if(o&&o.has(le(l)))return{dead:!0}
const f=e=>{if(D(e)||o&&o.has(le(e[ap])))return{dead:!0,drop:e[ab]}
const t=e.home?.[ac]||null
return!(e[ab] in r)||(s&&t?t!==s[ac]:s||t||r[e[ab]]!==c)?null:{file:e,made:!1,key:c}}
let p=await C(game,aq,l),d=l
if(p){const t=f(p)
if(t)return t
const n=pt(i||e?.[ak]?.[ag]||"",24)
if(!n)return{file:null}
if(d=pt(l+aF+n+bo,60),p=await C(game,aq,d),p)return f(p)||{file:null}}return p=await S(game,aq).create({name:d,note:pt(n||d,160),...s?{home:s}:{},...a?{monster:a}:{}},{folder:bx}),{file:p,made:!0,key:c}}async function De(game,e){for(const t of[aq,ai]){const n=await C(game,t,e)
if(n)return n}return null}async function Be(game,e=6,n=g){const a=await N(game),o=O(a)[aj](0,12),r=await t(game,!1),i=r&&r[bm]||{},s=new v(w((i[aX]||{})[bh]||{}).map(le)),c=[],f=i[bi]||{},p=[],d=[],h=P($(i.Wounds||{})),m=$(h)
for(const[e,t]of b(f)){const n=(a[ar]||[])[aR](t=>t&&!t[aI]&&!t[al]&&le(t[ag])===le(e)),o=n?await De(game,t.id):null
o&&(D(o)||s.has(le(o[ap]))?(c[av](n[ag]),delete h[t.id]):(p[av]({p:n,file:o}),d[av](n[ag]+ck+o[ap]+aF+l(o)+bo),t.at&&!n.out&&n[bp]&&"number"==typeof n[bp].hp?h[t.id]={at:t.at,hp:n[bp].hp,n:game.currentTurn||0}:delete h[t.id]))}const y=async()=>{c[aa]&&await game.currentState.update({people:k(c[bU](0).map(e=>[e,{out:bh}]))})}
if(await y(),w(f)[aa]||$(h)!==m){const e={...i}
delete e[bi],w(h)[aa]?e.Wounds=h:delete e.Wounds,await(r||await t(game,!0))[a4]({marks:e})}if(p[aa]&&await Ie(game,p),!o[aa])return{settled:d[aa]?d:null,..._,tell_them:d[aa]?bE+d[aG](aO)+bg:"Nobody."}
let S=(a[ak]&&a[ak][ag]?u(a[ak][ag]):null)||await I(game)
const{sea:j,atPlace:x}=await ge(game,S)
let M=(await we(game,j?[j]:Z))[ad](e=>!e[bP])
const W=a[ak]?.[al],T=cj===W?.[ah]&&W[ac]&&o[aC](e=>a3===e[b$])&&await C(game,cl,W),L=T?.[aL]&&(await C(game,aJ,T[aL]))?.monsters,B=L?.[aa]&&L[aa]<=12?await A(game,aK,L):[],E=[],R={},G={},z=d,H=Me(i[aA]),q=[],U=[]
let J=0
for(const t of O(await N(game))[ad](n)[aj](0,12)){const n=u(t[ag])[am](/\s+\d+$/,""),o=le(n)
if(s.has(le(t[ag]))||s.has(o)){c[av](t[ag])
continue}const r=M[ad](e=>e[al]&&(le(e[ag])===o||le(e[ag][am](/\s*\([^)]*\)$/,""))===o))[bK]((e,t)=>(x(t)?1:0)-(x(e)?1:0))[0],i=r?await C(game,aq===r[bS]?aq:ai,r[al]):null
if(D(i)){c[av](t[ag])
continue}if(i){E[av]({p:t,file:i}),z[av](t[ag]+ck+i[ap]+aF+l(i)+bo)
continue}const f=a3===t[b$]&&B[ad](e=>e?.[ap][ao]()===n[ao]())
if(1===f?.[aa]){E[av]({p:t,of:f[0]}),z[av](t[ag]+": one "+f[0][ap])
continue}const p=o+"|"+(Ne(n)?"":le(t.what))+"|"+(t[b$]||"")
if(!R[p]){const e=await ve(game,{name:n,role:t.what||"",side:t[b$],strict:1},S)
e[al] in G||(G[e[al]]=await C(game,aK,e[al])),R[p]={k:e,file:G[e[al]]}}const{k:d,file:h}=R[p]
if(a3!==t[b$]&&!te(t[ag],t.what)&&je.has(d[ag])){if(q[aa]>=e){J++
continue}const o=await Le(game,a,n,t.what||n,h,s,H,S)
if(o[bh]){o.drop&&U[av](o.drop),c[av](t[ag])
continue}if(o[al]){o.made&&(H[o[al][ab]]=o.key,q[av]([o[al][ab],o.key])),E[av]({p:t,file:o[al]}),z[av](t[ag]+" is NPC "+o[al][ap]+aF+l(o[al])+bo)
continue}}E[av]({p:t,of:h||d[ag]}),z[av](t[ag]+": one "+d[ag])}return await Te(game,q,U),await y(),await Ie(game,E),z[aa]?{settled:z,more:J||null,..._,tell_them:bE+z[aG](aO)+". Play them as that; a name in the story changes nothing."+F(J)}:{settled:null,more:J||null,..._,tell_them:J?F(J)[b1]():"No living extras need a file. Play on without the dead."}}const Ae={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},Oe=["bar","inn","doctor","shipwright","shop","market","port"],Ee={legend:9,"saga-boss":8,boss:8,officer:6,crew:5,civilian:4,soldier:2,grunt:2}
let Fe=new Map,Re=null
async function Ge(game){return Re||(Re={W:await c(game),day:f(await j(game))}),Re}async function ze(game,e){if(Fe.has(e))return Fe.get(e)
const t=await C(game,"Lore",e),n=u(t&&t.content||"")
return Fe.set(e,n),n}function He(e){const t=[]
for(const n of e[aD]("\n")){if(!n[au]("- "))continue
const e=n[aj](2)[aD](" | "),a=e[aa]>=6&&/^(.*) \[([^\]]*)\]$/[bC](e[1])
a&&t[av]({kind:e[0],name:a[1],file:a[2],places:e[2]?e[2][aD](";"):[],tags:e[3]?e[3][aD](az):[],hook:e[4],w:Number(e[5])||1,extra:e[6]||""})}return t}async function qe(game){const e=He(await ze(game,"Index - Places 1"))[an](He(await ze(game,"Index - Places 2"))),t={},n={}
for(const a of e){const e=a.extra[aD](";")
a[aS]=e[0]||a[ag],a.sea=Ae[a[b3][0]]||null,a[ay]=a[aT][0]||a[al],a.parent=a[aT][1]||null,n[a[al]]=a
for(const e of[a[al],Y(a[ag])])e&&!t[e]&&(t[e]=a)}for(const n of e)for(const e of n.extra[aD](";")[aj](1).map(Y))e&&!t[e]&&(t[e]=n)
return{all:e,file:n,find:e=>{const a=Y(e)
if(!a)return null
if(t[a])return t[a]
if(n[K(e)])return n[K(e)]
const o=w(t)[aR](e=>fe(e,a))
return o?t[o]:null}}}function Ue(e,t){const n=new v([t[al]])
for(let t=!0;t;){t=!1
for(const a of e.all)a.parent&&n.has(a.parent)&&!n.has(a[al])&&(n.add(a[al]),t=!0)}if(t[ay]===t[al])for(const a of e.all)a[ay]===t[al]&&n.add(a[al])
return{here:n,island:new v(e.all[ad](e=>e[ay]===t[ay]).map(e=>e[al])[an]([t[ay]]))}}const Je=(e,t)=>t[aC](t=>e.here.has(t))?3:t[aC](t=>e[ay].has(t))?2:0
function Ve(e,t){if(!t)return()=>0
const n=Ue(e,t),a=e[al][t[ay]]||t,o=new v([t[aS],a[aS],t[ag],a[ag]].map(Y))
return e=>{const a=Je(n,e[aT])
return a||!e[aS]?a:t[ag][aa]>=5&&u(e.hook)[af](t[ag])?3:o.has(Y(e[aS]))?2:0}}async function Ke(game,e,t){const n=[],a=e=>{const n=t&&t[aR](e)
return n?[n[ay],n[al]]:[Y(e)]},o=(await B(game,a5+e)).regions||{},r=await Ge(game)
m(r.W,o,r.day,r.day)
for(const[e,t]of b(o))for(const o of t)o[6]||n[av]({kind:aE,name:o[0],file:o[7],places:a(e),region:e,tags:x([o[2],o[3]][aG](az)),hook:o[4],w:(Ee[o[2]]||4)+o[1]/100,role:[o[2],o[3]][ad](Boolean)[aG](aM),faction:o[3]||null})
return await G(game,e,(e,t,o,i)=>{!o||"At sea"===e||r.W[aT].has(Y(e))||r.W[bh][t]||n[av]({kind:aU,name:t,file:o,places:a(e),region:e,tags:M(i),hook:i,w:4,role:pt(i[am](/\.$/,""),50)})}),n}async function Ye(game,e){const t=[]
for(const n of(await ze(game,a9))[aD]("\n")){const a=R[bC](n)
if(!a||!a[2])continue
const o=a[3][aD](aM),r=o[aR](e=>/ \(.*\)$/[aV](e))||"",i=r[am](/ \(.*\)$/,""),s=i&&"no fixed home"!==i?e[aR](i):null
t[av]({kind:aL,name:a[1][b1](),file:a[2],places:s?[s[ay],s[al]]:[],tags:M(o[0]+az+a[1]),hook:a[3],w:5,role:o[0],seas:(/\((.*)\)$/[bC](r)||["",""])[1]})}return t}async function Ze(game,e){const t=u(e||"")
if(!t[af](cg))return e
for(const e of[a7,cl]){const n=await C(game,e,t)
if(n)return n[ap]}return(e=>{const t=String(e||"")[b1](),n=/#[0-9a-f]{6,}$/i[aV](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[aV](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[aV](t)?t[am](/#[0-9a-f]+$/i,"")[aD]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[aj](1))[aG](az):e})(t)}async function Qe(game,e,t){const n=e[ak]||await I(game)
return{name:n,P:n?t[aR](n):null}}const Xe=e=>Number[ca](e?.day)?e.day:Number(/\bday\s+(\d+)/i[bC](e?.[cp]||e)?.[1]),et=e=>e?.[bS]&&!["Sea",cl,"Battle Map"][af](e[bS])
function tt(e){return e?.[b3][af]("sky-island")||["Skypiea","Wano Country","Mary Geoise","Amazon Lily"][af](e?.[aS])?null:b2===e?.sea?/^(North|South|West) Blue$/[aV](e[aS])&&e[aS]:e?.sea}async function nt(game,e){const n=await qe(game),{name:a,P:o}=await Qe(game,e,n)
if(!a)return{lines:null,found:null,..._,tell_them:"Send place: a Location."}
const r=o?null:await async function(game,e,t){const n=Y(e),a=e=>e&&e[al]!==n&&Y(e[ag])!==n,o=await C(game,a7,e)
if(o&&"Sea"===o[bS])return{sea:!0}
if(o){for(const e of[][an](o[b3]||[],o.aliases||[])){if(Ae[e])continue
const n=t[al][Y(e)]||t[aR](e)
if(a(n))return{P:n}}const e=[o[aN],o.notes,o[bD]][ad](Boolean)[aG](az)[ao](),n=e&&t.all[ad](t=>t[ag][aa]>=6&&a(t)&&e[af](t[ag][ao]()))[bK]((e,t)=>t[ag][aa]-e[ag][aa]||t.w-e.w)[0]
if(n)return{P:n}}const r=await j(game),i=r&&r.travel||{}
for(const e of[i.to,i.from,r&&r[ak]&&r[ak][ag]]){const n=e?t[aR](u(e)[am](/\s*\([^)]*\)\s*$/,"")):null
if(a(n))return{P:t[al][n[ay]]||n,on:!0}}return null}(game,a,n),i=await t(game,!0),s={...i[bm],"Dossier given":u(a)[aj](0,160)}
if(o||r&&!r.sea||i[bm]?.[a$]===s[a$]||await i[a4]({marks:s}),r&&r.sea)return{lines:null,found:null,..._,tell_them:a+" is open sea: no place dossier. Play on."}
if(!o&&!r)return{lines:null,found:null,..._,tell_them:"No dossier here; play on."}
const{out:l,remote:c}=await async function(game,e,t,n){const a=Ue(t,e),o=t[al][e[ay]]||e,r=e.sea||o.sea,i=Ve(t,e),s=r?He(await ze(game,bs+r+bu)):[]
let l=[]
for(const e of r?[r]:Z)l=l[an](await Ke(game,e,t))
const c=await Ye(game,t),{W:f}=await Ge(game),p=[e[al],o[al],e[aS],o[aS]][aC](e=>f[aT].has(Y(e))),d=(e,t)=>p?[]:e.map(e=>({e,s:10*i(e)+e.w}))[ad](e=>e.s>=20)[bK]((e,t)=>t.s-e.s)[aj](0,t).map(e=>e.e),h=[],m=[],g=(e,t)=>e[ad](e=>e[bY]===t),y=e=>{e&&h[av](pt(e,160))},b=(e,t)=>m[av]({name:e[ag],file:e[al],type:t})
p||y(e[ag]+aF+[e[b3][aR](e=>!Ae[e]),o!==e?"on "+o[ag]:null,r][ad](Boolean)[aG](aM)+"): "+e.hook)
const k=d(g(s,bj),1)[0]
k&&(y("Storyline: "+k[ag]+aF+(k[b3][0]||"dormant")+"). "+k.hook),b(k,cc))
const $=d(g(l,aE),30),P=$[ad](e=>/^(legend|saga-boss|boss)/[aV](e[a1]))[aj](0,2)
P[aa]&&(y("Strongest here: "+P.map(e=>e[ag]+aF+e[a1]+bo)[aG](aO)+bg),P[a2](e=>b(e,ai)))
const v=d(g(s,bV),2)
v[aa]&&(y("Threads: "+v.map(e=>e[ag]+bF+e.hook)[aG](az)),v[a2](e=>b(e,cc)))
const S={}
for(const e of $)e[aL]&&(S[e[aL]]=(S[e[aL]]||0)+1)
const I=d(c,3)[an](w(S)[bK]((e,t)=>S[t]-S[e]).map(e=>c[aR](t=>t[ag]===e))[ad](Boolean))
I[bU](0,I[aa],...I[ad]((e,t)=>I.indexOf(e)===t)[aj](0,3))
const j=g(s,bT)
I[aa]&&y("Powers: "+I.map(e=>{const t=j[aR](t=>t[b3][af](e[al])||i(t)&&t[ag][ao]()[af](e[ag][aD](az)[0][ao]()))
return e[ag]+aF+e[a1]+(t?"; troops: "+t[ag]:"")+bo})[aG](aO)+bg),I[a2](e=>b(e,aJ))
const x=t=>u(t.hook)[af](e[ag])?1:0,M=$[ad](e=>!P[af](e))[an](d(g(l,aU),30))[bK]((e,t)=>x(t)-x(e)||t.w-e.w),W=[[]]
let T=8
for(const e of M){const t=e[ag]+aF+pt(e[a1],40)+bo
if(T+t[aa]+2>159){if(2===W[aa])break
W[av]([]),T=12}W[W[aa]-1][av](e),T+=t[aa]+2}const L=(e,t)=>e[aa]?t+e.map(e=>e[ag]+aF+pt(e[a1],40)+bo)[aG](aO)+bg:null
W[0][aa]&&(y(L(W[0],"People: ")),W[0][a2](e=>b(e,aU===e[bY]?aq:ai)))
const B=L(W[1]||[],"More people: "),A=t.all[ad](t=>t!==e&&(a.here.has(t[al])||t.parent===e[al]))[bK]((e,t)=>(t[b3][aC](e=>Oe[af](e))?1:0)-(e[b3][aC](e=>Oe[af](e))?1:0)||t.w-e.w)[aj](0,5)
A[aa]&&y("Places here: "+A.map(e=>e[ag]+aF+(e[b3][ad](e=>Oe[af](e))[aj](0,2)[aG](aM)||e[b3][aR](e=>!Ae[e]))+bo)[aG](aO)+bg)
const O=t.all[ad](t=>t[ay]===e[ay]&&t!==e&&!a.here.has(t[al]))[bK]((e,t)=>t.w-e.w)[aj](0,3)
O[aa]&&y("Nearby: "+O.map(e=>e[ag])[aG](aM)+bg),B&&h[aa]<8&&(h[av](pt(B,160)),W[1][a2](e=>b(e,aU===e[bY]?aq:ai)))
const E=ct(t,e),F=await lt(game,e[al]),R=E!==e?await lt(game,E[al]):null,G=Array.isArray(n?.Talk)&&n.Talk[aa],z=e=>e[au]("[sea]"),H=n&&et(F)&&(G||[F,R][aC](e=>e?.[bq]?.[aC](z)))&&await N(game),q=H?.[ak]?.[al],U=a6===q?.[ah]&&q[ac]===F[ab]&&!H.travel&&!n["Voyage underway"],J=e=>!e||U?e:{$referenceId:e[ab],remembered:e[bq]?.[ad](e=>!z(e))},V=it(J(F),J(R),3)
p&&h.unshift(pt(F?.[bD]||"Read the current Location file.",160))
const K={lines:h[aj](0,8),...V[aa]?{people_here_remember:V}:{},found:await he(game,m[aj](0,20)),..._,tell_them:p?"The location changed. Confirm who remains before placing anyone.":"The place as it stands: weave these into the scene. Read a file before a person speaks."}
return U&&G&&await async function(game,e,t,n,a,o,r,i){const s=Xe(n.time),l=s+"|"+t[ay]
if(!(s>0)||n[aZ][aC](e=>[bQ,"Challenge Meter"][af](e[ag]))||a[b4]===l||!n[ar][aC](e=>e[aI]&&!e.out))return
const c=n[aZ][aR](e=>b5===e[ag])?.[bZ]||[],f=n[ar][aR](e=>!e[aI]&&!e.out&&!e[cb]&&(!e[b$]||cs===e[b$])&&("Townsfolk"===e.of?.[ag]&&e.of[ac]||e[al]?.[ac]&&(aU===e[al][ah]||o[aC](t=>t[ag]===e[al][ag])))&&!c[aC](t=>t[aH]?.[aC](t=>t.ref?.[ag]===e[ag]||t.ref?.[ag]&&t.ref[ag]===e[al]?.[ag]||t.ref?.[ac]&&t.ref[ac]===e[al]?.[ac])))
if(!f)return
if(f[al]){const e=await C(game,aU===f[al][ah]?aq:ai,f[al]),t=e?.home?.[ac]&&i[af](e.home[ac])
if(!e||e[ab]!==f[al][ac]||D(e)||!o[aC](t=>t[al]===e[bn])&&!t)return}const p=a.Talk[ad](e=>s-e.day<=30),d=p[aQ](n=>{const a=e[al][n.spot],o=s-n.day
return a&&o>=0&&(a[ay]===t[ay]||o>=3&&tt(t)&&tt(a)===tt(t))})
if(d>=0){const[t]=p[bU](d,1)
r.people_say={line:pt(t.line,120),really:t.line},r[bz]+=" Have "+f[ag]+" pass on what they heard from "+e[al][t.spot][ag]+". Pass on people_say.line as hearsay. Keep any extra detail in really private.",a[b4]=l}p[aa]?a.Talk=p:delete a.Talk}(game,t,e,H,n,$[an](M),K,[F?.[ab],R?.[ab]][ad](Boolean)),{out:K,remote:G&&q?.[ac]&&q[ac]!==F[ab]}}(game,r?r.P:o,n,o&&s)
return c||(l[bG]?s[bA]={key:u(a),lines:l[bG]}:delete s[bA],await i[a4]({marks:s}),r&&(l.lines=[pt(a+ck+(r.on?"on ":"part of ")+r.P[ag]+". Its dossier:",160)][an](l.lines)[aj](0,8))),l}async function at(game,e){const t=x(e.tag)[ad](e=>e[aa]>1&&!se.has(e)).map(ce),n=e[bY]||null,a=await qe(game),{name:o,P:r}=await Qe(game,e,a),i=Ve(a,r),s=r?r.sea||(a[al][r[ay]]||r).sea:null,l=e=>!n||n===e,c=async e=>[...l(bT)||l(bV)||l(bj)?He(await ze(game,bs+e+bu)):[],...l(aE)||l(aU)?await Ke(game,e,a):[],...l(ak)?a.all[ad](t=>t.sea===e):[]].map(t=>({...t,sea:e}))
let f=[...l(aL)?await Ye(game,a):[],...bW===n?He(await ze(game,"Index - Lore")):[]]
const p=e=>{const a=e[b3][bL](e=>e[aD]("-")).map(ce),o=M(e.hook),r=3*t[ad](t=>a[af](t)||M(e[ag])[af](t))[aa]+t[ad](e=>o[af](e))[aa]
return!r&&t[aa]||n&&e[bY]!==n?0:r+i(e)+(s&&(e.sea===s||(e.seas||"")[af](s))?1:0)+e.w/3},d=(e,t)=>e.map(e=>({e,s:p(e),f:i(e)}))[ad](e=>e.s>0&&e.f>=t)[bK]((e,t)=>t.s-e.s)[aj](0,5).map(e=>e.e),h=s?[s]:Z
for(const e of h)f=f[an](await c(e))
let m=r&&bW!==n?d(f,2):[],u=""
if(!m[aa]&&!t[aa])return{found:null,..._,tell_them:n?"No "+n+" at "+(o||"this place")+bg:"Give find a word to search: Run Meet with find {tag: <a word such as doctor or bar>}, or with place and its name for the place's dossier."}
if(m[aa]||(m=d(f,0),u=r&&bW!==n?"Nothing at "+r[ag]+"; best in "+(s||"every sea")+". ":""),!m[aa]&&s){for(const e of Z[ad](e=>e!==s))f=f[an](await c(e))
m=d(f,0),u="Nothing in "+s+"; best in every sea. "}const g=e=>{const t=a[al][e]
return t?t[ag]:e},w=await he(game,m.map(e=>({kind:e[bY],name:e[ag],file:e[al],place:e[aS]||(e[aT][aa]?g(e[aT][e[aT][aa]>1?1:0]):e.sea||""),hook:pt(e.hook,90)}))),y=a.all[aR](t=>le(t[ag])===le(e.tag)),b=" What happened at "+(y?y[ag]:"a place")+": run Meet with place"+(y?' "'+y[ag]+'"':" and its name")+" and read people_here_remember."
return{found:w[aa]?w:null,..._,tell_them:w[aa]?u+w.map(e=>e[ag]+aF+e[bY]+(e[ak]?aM+e[ak]:"")+bo)[aG](aO)+". Use the first that fits: read it by its id."+(y?b:""):"Nothing fits "+(e.tag||n)+(o?" near "+o:"")+bg+b}}const ot=["place","island","sea","world"]
function rt(e,t,n){const a="["+(ot[af](n)?n:ak)+"] "+String(t??"")[am](/\s+/g,az)[b1]()[aj](0,180),o=(e[bq]||[])[aj](),r=(e[b6]||[])[aj]()
if(o[an](r)[aC](e=>String(e)[ao]()===a[ao]()))return null
for(o[av](a);o[aa]>8;)r[av](o.shift())
for(;r[aa]>100;)r[bU](0,2,(r[0]+" | "+r[1])[aj](0,400))
return r[aa]?{remembered:o,remembered_older:r}:{remembered:o}}function it(e,t,n,a={}){const o=e=>e?(a.all&&e[b6]||[])[an](e[bq]||[]):[],r=!t||t===e||e&&t[ab]===e[ab],i=e=>Number((/\] Day (\d+)/[bC](e)||[0,0])[1]),s=e=>[ak,ay,"sea",b7].indexOf((/^\[([a-z]+)\]/[bC](e)||[0,ak])[1])
return[...new Set(o(e)[an](r?[]:o(t)[ad](e=>s(e)>0)))][ad](e=>!a.keep||a.keep(i(e)))[bK]((e,t)=>(s(t)>0)-(s(e)>0)||i(t)-i(e)||s(t)-s(e))[aj](0,n||3).map(e=>e[am](/^\[[a-z]+\] /,""))}const st='place_saw: Aboard ship use reach "world" only for major public news. Omit local reports.',lt=(game,e)=>C(game,a7,e),ct=(e,t)=>e[al][Y(t[aS])]||e[al][t[ay]]||t,ft=async(game,e)=>{const t=await qe(game),n=t[aR](e[ap]),a=n&&ct(t,n)
return a&&a!==n&&await lt(game,a[al])||e},pt=(e,t)=>{const n=String(e??"")[am](/\s+/g,az)[b1]()
return n[aa]>t?n[aj](0,t-1).trimEnd()+"…":n},dt=e=>String(e??"")[ao]()[am](/ \(heard of\)$/,"")[am](/[^\p{L}\p{M}\p{N}]+/gu,"-")[am](/^-|-$/g,""),ht=e=>cm+(e.time&&Number[ca](e.time.day)?e.time.day:Number((/\bday\s+(\d+)/i[bC](String(e.time?.[cp]||e.time||""))||[0,1])[1]))+(e[ak]&&e[ak][ag]?aM+pt(String(e[ak][ag])[aD](cg)[0][am](/:/g,""),30):"")
function mt(e,t){if(!e||!t)return!1
const n=t[ab]||t[ac],a=t[bn]||t.slug,o=t[cu]||t[ah]
if("string"==typeof e){const o=e[aD](cg)[0]
return o===a||o===n||o===t.$id}const r=e[ac]||e[ab]
return n&&r?n===r:e===t||!!a&&(e.slug||e[bn])===a&&(!e[ah]||!o||e[ah]===o)}function ut(e,t){return!(!e||!t)&&(e[aE]?mt(e[aE],t):!!e[ag]&&dt(e[ag])===dt("string"==typeof t?t:t[ap]||t[ag]))}function gt(e,t,n){let a=e[aQ](e=>e&&mt(e[aE],t))
if(a<0&&(a=e[aQ](e=>ut(e,t))),a<0&&n){const t=e[ad](e=>e&&!e[aE]&&dt(e[ag])===dt(n))
1===t[aa]&&(a=e.indexOf(t[0]))}return a}function wt(e,t,n,a,o){const r=(e||[])[aj](),i=a||{},s=e=>{o&&o[av](e)},l=gt(r,t,i[cd]),c=!!(t[ab]||t[ac]||t.slug||t[bn]),f=l<0?{...c?{person:t}:{},status:i[bM]?a8:"active",trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...r[l]},p=e=>String(e)[ao]()
let d=l<0&&(i[bM]||i.met||!c)?1:0
l>=0&&!f[aE]&&c&&(f[aE]=t,d++)
const h=l>=0&&a8===f[b8]&&!i[bM]&&(i.met||(n||[])[aa])
h&&(f[b8]="active",d++)
const m=(l<0||h&&!(f.history||[])[aa])&&/^(Day \d+), ([^:]+): (.*)$/[bC](String((n||[])[0]||""))
m&&(f.history=[pt(m[1]+bF+(/^met them\.?$/[aV](m[3])?"met at "+m[2]+bg:m[3][am](/\.$/,"")+aF+m[2]+")."),160)])
const u=String(f[ba]||""),g=u[aD](a_)[0]||i[ag]||"",w=i.real?g&&dt(g)!==dt(i.real)?pt(g,50)+a_+pt(i.real,50):pt(i.real,50):u||pt(i[ag]||"",50)
w&&w!==u&&(f[ba]=w,d++)
const y=(f[br]||[])[aj](),b=(f.told||[])[aj](),k=(n||[])[aj]()
for(const e of i.seen||[]){const t=pt(e,60)
if(t&&!y[aC](e=>p(e)===p(t))){if(y[aa]>=16){const e=y[aQ](e=>/^move: /[aV](e))
if(e<0&&/^move: /[aV](t)){s(bk+t+" not kept")
continue}s(bk+y[bU](e<0?0:e,1)[0]+" dropped")}y[av](t),d++}}for(const e of i.told||[]){const t=pt(e,160)
t&&!b[aC](e=>p(e)===p(t))&&(b[aa]>=8?s("told holds 8 lasting facts, the most: fact not saved"):(b[av](t),d++))}let $=(f[bN]||[])[aj](),P=(f.older||[])[aj]()
for(const e of k){const t=pt(e,160)
if(t&&!$[an](P,b)[aC](e=>p(e)===p(t))){for($[av](t),d++;$[aa]>8;)P[av]($.shift())
for(;P[aa]>60;){let e=P[aQ]((e,t)=>t+1<P[aa]&&e[aa]+P[t+1][aa]+3<=300)
e<0&&(e=0),P[bU](e,2,pt(P[e]+" | "+P[e+1],300))}}}return d?(f[ag]=t[ap]||t[ag]||f[ag]||i[ag],y[aa]&&(f[br]=y),b[aa]&&(f.told=b),$[aa]&&(f[bN]=$),P[aa]&&(f.older=P),l<0?r[av](f):r[l]=f,r):null}const yt=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
async function bt(game,e,t,n,a){const o=le(t)+(n?"|e":"")
if(a.has(o))return a.get(o)
const r=(e[ar]||[])[aR](e=>e&&e[al]&&le(e[ag])===le(t)),i=r&&r[al][ah]
let s=null
for(const e of aU===i?[aq]:bl===i?[ai]:n?[ai,aq,"Ego"]:[ai,aq])if(s=await C(game,e,r&&i?r[al]:t),s)break
return a.set(o,s),s}async function kt(game,e){const t=(await o(game,"Scene cast"))?.reveals
if(!t)return e
const{people:n}=await N(game),a={},r=[]
for(const[e,o]of b(t)){if(!n[aC](t=>t[al]?.[ac]===e&&t[ag]===o.now&&!t[cb]))continue
const i=n[aC](t=>t[al]?.[ac]!==e&&le(t[ag])===le(o.was))||y(t)[aC](e=>e!==o&&le(e.was)===le(o.was))
r[av]({...o,clash:i}),i||(a[e]=o.was)}const i=e=>{const t=e&&r[ad](t=>le(t.was)===le(e))
if(!t?.[aa])return e
if(t[aa]>1||t[0].clash)throw new Error(e+" is ambiguous. Use unique current scene names.")
return t[0].now},s=e=>({...e,a:i(e.a),b:i(e.b)}),{disclose:l,scene:c,knows:f}=e
return{...e,former:a,people:e[ar]?.map(i),pairs:e.pairs?.map(s),learners:e.learners?.map(i),heard_of:e.heard_of?.map(i),disclose:l&&{...l,from:i(l.from),to:l.to.map(i),about:i(l[b_])},scene:c&&{...c,bonds:c.bonds?.map(s)},knows:f&&{who:i(f.who),about:i(f[b_])}}}async function $t(game,e,n,a,r){const{place_saw:i,...s}=e||{},l=$({...s,disclose:n,former:a}),c=await scripts.sceneBonds({by:cn,request:l,public_scene:g(i?.[aa])}),{disclosure:p,saves:d,done:h,bad:m,more:u,place:w,time:y,no_sheet:b}=c
return r&&(r.limit-=(d||0)+Math.min(3,i?.[aa]||0)),h?(i?.[aa]&&await async function(game,e,n,a,r){const i=e[ak]?.[al],s=a6===i?.[ah]?await lt(game,i):null,l=[cj,bv][af](i?.[ah])&&e[ak][ag],c=n[aC](e=>e?.by_player)&&(await game.playerCharacter())?.$name,p=f(e),d=[],h=[]
let m=l&&(await o(game,cf)||{})
for(const t of n[aj](0,3)){let n=pt(t?.fact,140)
const o=ot[af](t?.reach)?t.reach:ak
if(!n){r[av]("place_saw: give fact, what happened here.")
continue}if(t.by_player){if(!c){r[av]("place_saw: no player name on record.")
continue}n[au](c+az)||(n=pt(c+az+n,140))}if(!s){if(!l||b7!==o){r[av](l?st:"place_saw: the scene's place has no Location file.")
continue}const e=rt(m,cm+p+aM+l+bF+n,o)
e&&(m=e,d[av]({t:n+aF+l+bo,i:[l]})),a[av](l+" (world): "+n)
continue}const i=ak===o?s:await ft(game,s),f=rt(i,cm+p+(i===s?"":aM+s[ap])+bF+n,o)
try{f&&await i[a4](f)}catch(e){r[av]("place_saw: this game's Location files cannot hold it yet (Get updates).")
continue}f&&b7===o&&d[av]({t:n+aF+s[ap]+bo,i:[i[bn],s[bn]]}),f&&"sea"===o&&et(s)&&Xe(e.time)>0&&h[av]({line:n,spot:s[bn],day:p}),a[av](i[ap]+" remembers ("+o+"): "+n)}if(h[aa]||d[aa]){const e=await t(game,!0),n={...e[bm]}
d[aa]&&(n.News=(n.News||[])[an](d)),m&&(n[cf]=m),h[aa]&&(n.Talk=(n.Talk||[])[an](h)[aj](-12)),await e[a4]({marks:n})}}(game,{place:w,time:y},i,h,m),h[aa]||!m[aa]||u||T(m[cr](e=>e===st)?st:"Nothing was written. "+m[aG](az)+" Run Meet again with scene, fixed."),{...p,written:h[aa]?h:null,not_written:m[aa]?m:null,next_call:null,run_again:u?aw:null,tell_them:(p?p[bz]+az:"")+(h[aa]?"Written: "+h[aG](aO)+bg:"Nothing new to write.")+(m[aa]?" Not written: "+m[aG](az):"")+(b?" No bond kept: "+b[aG](aM)+" has no Character or NPC file. Go on.":"")+(u?az+u+" still to write.":"")}):p||c}export default defineScript({description:"Record disclosures, meetings, bonds or scene end. Recall memories (knows), search (find) or list cast. Empty: resume job or record meetings.",beforeNarrationTrigger:"Disclosure, meeting, named arrival or scene end.",afterNarrationTrigger:"People meet, hear of someone or a view changes.",input:{people:{type:"array",optional:true,items:{type:"string"},description:"Who met (default: all here)."},pairs:{type:"array",optional:true,items:{type:"object",properties:{a:{type:"string"},b:{type:"string"}}},description:"Exact pairs who met."},learners:{type:"array",optional:true,items:{type:"string"},description:"Who heard without meeting."},heard_of:{type:"array",optional:true,items:{type:"string"},description:"Names heard of."},extras:{type:"boolean",optional:true,description:"Do First only."},promote:{type:"object",optional:true,description:"Promote/rename extra: {from, name, note}.",properties:{from:{type:"string"},name:{type:"string"},note:{type:"string",optional:true},description:{type:"string",optional:true},speech_manner:{type:"string",optional:true}}},cast:{type:"boolean",optional:true,description:"List named people who belong here."},faction:{type:"string",optional:true,description:"With cast: Faction name."},place:{type:"string",optional:true,description:"Alone: dossier. With cast: other Location."},find:{type:"object",optional:true,properties:{name:{type:"string",optional:true},role:{type:"string",optional:true},tag:{type:"string",optional:true},place:{type:"string",optional:true},kind:{type:"string",optional:true,enum:["person","npc","faction","pack","place","thread","storyline","lore"]}},description:"{place}: dossier. {tag, kind?}: search. {name|role}: person or kind."},disclose:{type:"object",optional:true,description:"Resolve disclosure before narration.",properties:{from:{type:"string",description:"Speaker here."},to:{type:"array",items:{type:"string"},description:"Listeners who hear."},about:{type:"string",optional:true,description:"Default: speaker."},kind:{type:"string",enum:["secret","promise","identity"],description:"Disclosure type."},fact:{type:"string",minLength:1,maxLength:120,description:"One plain sentence."}}},scene:{type:"object",optional:true,description:"Record bonds, public deeds or scene end.",properties:{nothing:{type:"boolean",optional:true,description:"No changes."},live:{type:"boolean",optional:true,description:"Mid-scene bond change."},bonds:{type:"array",optional:true,description:"Changed view in a; brief thoughts; players only if expressed.",items:{type:"object",properties:{a:{type:"string",optional:true,description:"Whose view changed."},b:{type:"string",optional:true,description:"Other person."},change:{type:"string",optional:true,description:'"trust +1"; max 1/scene, first -2..2.'},why:{type:"string",optional:true,description:"Shared event."},current:{type:"string",optional:true,description:"a's thought."},b_current:{type:"string",optional:true,description:"b's thought."},b_change:{type:"string",optional:true,description:'b about a, or "none".'},bond:{type:"string",optional:true,description:"Shared label."},status:{type:"string",optional:true,enum:["active","strained","hostile","distant","ended"],description:"If changed."},established:{type:"boolean",optional:true,description:"Pre-game bond (0..5)."}}}},place_saw:{type:"array",optional:true,description:"Witnessed non-fight deeds.",items:{type:"object",properties:{by_player:{type:"boolean",optional:true,description:"Witnesses can name player; action only in fact."},fact:{type:"string",optional:true,description:"Event (<=100 chars)."},reach:{type:"string",optional:true,enum:["place","island","sea","world"],description:"Ship: world only. Sea: gossip; place/island: local."}}}}}},knows:{type:"object",optional:true,description:"What who knows about about (default: player).",properties:{who:{type:"string",optional:true},about:{type:"string",optional:true}}}},async run(e,{game}){Fe=new Map,Re=null
const t=e[ar]?.[aa]||e.pairs?.[aa]||e.learners?.[aa]||e.heard_of?.[aa];(t||e[cv]||e[cn]||e.knows)&&(e=await kt(game,e))
const n={start:Date.now(),limit:24},a=e[cv],o=a&&await N(game),r=e=>[a.from,...a.to,a[b_]].map(le)[af](le(e[ag]))
if(a&&!L(o)&&O(o)[aC](r)&&(await J(game),await Be(game,3,r)),a||e[cn]){const a=await $t(game,e[cn],e[cv],e[cd],n)
if(!t)return a
const o=await vt(game,e,n)
return{...a,...o,run_again:a[bB]||o[bB],tell_them:a[bz]+az+o[bz]}}return e.knows?async function(game,e){const t=await N(game),n=new Map,a=e.who?await bt(game,t,e.who,!1,n):null
a||T("No Character or NPC is called "+(e.who||"(none given)")+". Run Meet again with knows {who: <their name>, about: <whom>}.")
const o=e[b_]?await bt(game,t,e[b_],!0,n)||z(a[aB],e[b_])&&{$name:e[b_]}:await game.playerCharacter()
o||T("No Character, NPC or Ego is called "+e[b_]+". Run Meet again with knows {who: "+a[ap]+", about: <whom>}.")
const r=(a[aB]||[])[aR](e=>ut(e,o))||{},i=yt(a,o)?a[ap]+" knows their own sheet.":function(e,t,n,a={}){const o=(e[aB]||[])[aR](e=>ut(e,t)),r=e[ap]+" knows about "+t[ap]+bF
if(!o)return r+"nothing: they have not met."
if(a8===o[b8]&&!(o.told||[])[aa]&&!(o[bN]||[])[aa]&&!(o.older||[])[aa])return r+"the name, from hearsay only."
const i=o.history||[],s=!(!o.bond&&!o.current)&&(!i[aa]||i[aC](e=>!/^\s*day\s*\d/i[aV](String(e)))),l=o.bond&&"New acquaintance"!==o.bond?o.bond:"",c=o[br]||[],f=o[bN]||[],p=o.older||[],d=e=>e[am](/^form: /,"the form ")[am](/^fruit: /,"the ")[am](/^[a-z]+: /,""),h=e=>(l||s?[(l||"a bond")+(s?", from before the story: knows them well":"")]:[])[an](o[ba]?["knows them as "+String(o[ba])[am](a_,", real name ")]:[])[an](c[aa]?["has seen: "+c[ad](t=>e||!/^move: /[aV](t)).map(d)[an](e?[]:c[ad](e=>/^move: /[aV](e))[aa]?[c[ad](e=>/^move: /[aV](e))[aa]+" moves"]:[])[aG](aM)]:[])[an]((o.told||[]).map(e=>"told "+e)),m=e=>dt((/^Day \d+, ([^:]*): /[bC](e)||[0,""])[1])
if(a.all)return r+(h(!0)[an](p,f)[aG](aO)||bb)+bg+(s?"":bH)
const u=n||300,g=dt(pt(String(a[ak]||"")[aD](cg)[0][am](/:/g,""),30))
let w=h(!0);(r+w[aG](aO))[aa]>u&&(w=h(!1))
const y=Math.max(0,...f[an](p).map(e=>Number((/^Day (\d+)/[bC](e)||[0,0])[1]))),b=[]
for(const e of p[aj]().reverse())b[aa]<2&&g&&m(e)===g&&b[av](["Here before: ",e])
if(a.day&&y&&a.day-y>=5)for(const e of p[aj]().reverse())b[aa]<2&&!b[aC](t=>t[1]===e)&&b[av](["Last time: ",e])
let k=(r+w[aG](aO))[aa],$=[],P=[]
const v=e=>k+e[aa]+2<=u,S=f[aj]().reverse()
S[aa]&&($[av](S[0]),k+=S[0][aa]+2)
for(const[e,t]of b){const n=e+t
v(n)&&(P[av](n),k+=n[aa]+2)}for(const e of S[aj](1)){if(!v(e))break
$.unshift(e),k+=e[aa]+2}const N=$[aa]===f[aa]&&!p[aa]
return r+(w[an]($,P)[aG](aO)||bb)+bg+(s?"":N?bH:" Older memories exist.")}(a,o,0,{all:!0})
let s=null,l=null
if(aU===a[cu])s=a.home&&a6===a.home[ah]?await lt(game,a.home):null
else{const e=(await Ge(game)).W,t=(e[ar][a[ap]]||[])[9]
s=t?await lt(game,t):null,l=n=>{const o=d(e,a[ap],n)
return!o||o===t}}const c=s?it(s,await ft(game,s),3,{all:!0,keep:l}):[]
return{knows:i,...c[aa]?{home_remembers:c}:{},lasting:[r[ba]?"Knows them as: "+r[ba]:null,(r[br]||[])[aa]?"Has seen: "+r[br][aG](aM):null][ad](Boolean)[an]((r.told||[]).map(e=>"Told or promised: "+e)),recent:r[bN]||[],long_term:r.older||[],tell_them:i+(c[aa]?" From home, "+s[ap]+", they remember: "+c[aG](aO)+bg:"")+" They recall only that, and their own sheet.",..._}}(game,e.knows):vt(game,e)}})
async function Pt(game,e){const t=e[ak]?.[ag]
if(t&&!L(e)&&!e.travel&&Y(await o(game,a$))!==Y(t))return nt(game,{place:t})
T("Nobody new to write. Send place or scene in input as Do First shows, or play on.")}async function vt(game,e,t){let{people:n,pairs:a,learners:c,heard_of:f,cast:p,faction:h,place:m,find:g}=e
if(e.extras)return await J(game),Be(game)
if(m=await Ze(game,m),g&&g[ak]&&(g={...g,place:await Ze(game,g[ak])}),e.promote)return async function(game,e){const t=await N(game),n=(t[ar]||[])[ad](e=>e&&!e[aI]),a=n[aR](t=>le(t[ag])===le(e.from))
a||T("Nobody called "+e.from+" is in the scene. In it: "+n.map(e=>e[ag])[aG](aM)+bg)
const i=Me(await o(game,aA)),s=!(!a[al]||aU!==a[al][ah]||!(a[al][ac] in i))
a[al]&&!s&&T(a[ag]+" already has a file ("+a[al][ag]+"): play them by it.")
const c=pt(e[ag]||a[ag],60)
let f=await De(game,c),p=!1
const d=(await o(game,aX))?.[bh]||{}
if((bh===a.out||D(f)||w(d)[aC](e=>[a[ag],c,f?.[ap]][aC](t=>le(e)===le(t))))&&T("That name belongs to someone dead. Give a living extra a different name."),f&&le(f[ap])!==le(a[ag])&&!(f.aliases||[])[aC](e=>le(e)===le(a[ag]))){const e=[f.age?"age "+f.age:"",pt(f.note||f[aN]||"",120)][ad](Boolean)[aG](aM)
T(f[ap]+" is someone else with a file of their own"+(e?aF+e+bo:"")+". Promote "+a[ag]+" with a name no file has, or, if "+a[ag]+" was "+f[ap]+" all along, bring "+f[ap]+" in by the file and remove "+a[ag]+bg)}const h={name:c,...e.note?{note:pt(e.note,160)}:{},...e[aN]?{description:pt(e[aN],600)}:{},...e[cw]?{speech_manner:pt(e[cw],300)}:{}}
if(s&&(!f||f[ab]===a[al][ac])){const e=await S(game,aq).get(a[al])
if(e){const t=[...new v((e.aliases||[])[an](le(c)!==le(a[ag])?[a[ag]]:[]))][aj](0,5)
await e[a4]({...h,...t[aa]?{aliases:t}:{}}),f=await C(game,aq,e[ab])||e,delete i[e[ab]],await r(game,aA,w(i)[aa]?i:null)}}if(!f){const e=a.of?await C(game,aK,a.of[ac]||a.of[ag]||a.of):null,n=xe(t)
f=await S(game,aq).create({note:pt(a.what||c,160),...h,...le(c)!==le(a[ag])?{aliases:[a[ag]]}:{},...n?{home:n}:{},...e?{monster:e}:{}},{folder:bx}),p=!0}const m=l(f),u=L(t)
await We(game,a,f,m,u)
const g=await game.playerCharacter()
if(g&&!yt(g,f)&&(p||!H(g,f[ap]))){for(const[e,n]of[[g,f],[f,g]]){const a=wt(e[aB]||[],n,[ht(t)+b9],{name:n[ap]})
a&&await e[a4]({relationships:a})}await r(game,b0,null)}return{promoted:{from:a[ag],name:f[ap],id:m,made:p},..._,tell_them:a[ag]+" is now "+f[ap]+aF+(p?"new NPC file ":"file ")+m+bo+(u?"; they fight on as "+a[ag]+" and come in by the file when the fight is over.":", in the scene by the file.")+" In the story nothing changes."}}(game,e.promote)
const y=e=>!!e?.[aa],b=[n,a,c,f][aC](y)
if((g?!m||g[ak]:!m||p||h||b)||(g={...g,place:m}),!h||g||b||(p=!0),!(g||p||y(n)||y(a)||y(c)===y(f)))return{added:null,..._,tell_them:"Nothing was written. Run Meet with both learners [who heard] and heard_of [the names]."}
if(g&&await J(game),g&&[ak,bW,bV,bj,bT][af](g[bY]))return ak!==g[bY]||g.tag||!g[ag]&&!g[ak]?at(game,{...g,tag:g.tag||g[ag]||g[a1]}):nt(game,{...g,place:g[ak]||g[ag]})
if(g&&(g[ag]||g[a1]))return async function(game,e){if(aL===e[bY])return async function(game,e){const t=le(e[ag]),n=W(e[a1])
let a=e[ak]||await I(game)
const o=a?[le(a),le(K(a))][ad](Boolean):[]
let r=null
for(const[e,t,n]of await q(game,a))o[aC](t=>t===le(e)||n[aC](e=>(az+t+az)[af](az+le(e)+az)))&&(o[af](le(e))||o[av](le(e)),r=r||t)
const i=[]
for(const e of(await ze(game,a9))[aD]("\n")){const t=R[bC](e)
t&&t[2]&&i[av]({name:t[1][b1](),file:t[2],type:aJ,role:t[3][b1](),text:az+le(t[3])+az})}const s=e=>o[aC](t=>e.text[af](az+t+az))?2:r&&(e.text[af](az+le(r)+az)||e.text[af](" global "))?1:0
let l=[]
if(t&&(l=i[ad](e=>le(e[ag])===t).map(e=>({...e,score:1})),!l[aa])){const e=t[aD](az)
l=i[ad](t=>{const n=x(t[ag])
return e[cr](e=>n[aC](t=>t===e||fe(t,e)))}).map(e=>({...e,score:s(e)}))}!l[aa]&&n[aa]&&(l=i.map(e=>{const t=M(e[ag]+az+e.text),a=n[ad](e=>t[af](e))[aa]
return{...e,score:a?3*a+s(e):0,at:s(e)}})[ad](e=>e[bd]>0&&(e.at>0||!a)))
const c=await he(game,l[bK]((e,t)=>t[bd]-e[bd])[aj](0,3).map(({name:e,file:t,type:n,role:a})=>({name:e,file:t,type:n,role:E(a)})))
return{found:c[aa]?c:null,..._,tell_them:c[aa]?"Existing Faction: "+c.map(e=>e[ag]+" (Faction "+e.id+bF+e[a1][aj](0,70)+bo)[aG](aO)+". Use the first that fits: read its file and name it exactly.":"No faction fits: create one only if the story needs a lasting group."}}(game,e)
const t=le(e[ag]),n=W(e[a1])
let a=e[ak]||await I(game)
const{sea:i,atPlace:s}=await ge(game,a)
let c=await we(game,i?[i]:Z)
const f=e=>{const n=e[ad](e=>le(e[ag])===t||le(e[ag][am](/\s*\([^)]*\)$/,""))===t)
if(n[aa])return n.map(e=>({...e,score:s(e)?2:1}))
const a=t[aD](az)
return e[ad](e=>{const t=x(e[ag])
return a[cr](e=>t[aC](t=>t===e||fe(t,e)))||t[aa]>1&&t[cr](e=>a[af](e))}).map(e=>({...e,score:s(e)?1:0}))}
let p=[]
if(t){p=f(c),!p[aa]&&i&&(p=f(await we(game,Z[ad](e=>e!==i))))
const{W:n,day:o}=await Ge(game),r=n.minor?.get(t),s=r||w(n[aY])[aR](e=>le(e)===t)
if(r||s&&aP===d(n,s,o)){const e=r?aq:ai,t=await S(game,e).get(s),n=await N(game),a=e=>e&&(e[ac]?e[ac]===t?.[ab]:e[ag]===s),o=e=>n[aZ]?.[aR](t=>t[ag]===e)?.[bZ][bL](e=>e[aH]||[])||[],i=(e=>new Set((e[aZ]?.[aR](e=>"Split Party"===e[ag])?.[bZ]||[])[bL](e=>e[aH]||[])[ad](e=>!e[bZ]?.[aC](e=>"Whereabouts & Task"===e[cp]&&/^with the party/i[aV](e.text||""))).map(e=>String(e.ref?.[ag]||"")[ao]())))(n).has(s[ao]()),c=t&&(n[ar][aC](e=>a(e[al]))||!i&&o(b5)[aC](e=>a(e.ref)))
if(t)return{found:[{name:s,id:l(t),type:e,role:"Check the current file.",place:c?n[ak]?.[ag]||"here":"unconfirmed"}],kind:null,..._,tell_them:c?s+" is already here. Read their file.":s+"’s location is unconfirmed. Check their file and what happened before placing them."}}if(!p[aa])for(const t of[aq,aK]){const n=await C(game,t,e[ag])
if(n){const e=D(n)
p=[{name:n[ap],file:n[bn]||n[ap],type:t,gone:e,role:e?aW:u(n.note||n[aN]||"")[aj](0,120),place:e?"":a||"",score:1}]
break}}p[aC](e=>!e[bP])&&(p=p[ad](e=>!e[bP]))}if(c=c[ad](e=>!e[bP]),!p[aa]&&n[aa]){const e=e=>{const t=M(e[a1]),a=null==e.does?t:M(e.does)
return{...e,score:n.reduce((e,n)=>e+(t[af](n)?a[af](n)?1:.5:0),0)}}
p=c[ad](s).map(e)[ad](e=>e[bd]>=1)
const t=p[aa]?[]:c[ad](e=>e.rove&&!e.out).map(e)[ad](e=>e[bd]>=1&&n[cr](t=>M(e[a1])[af](t))),i=(p[aa]?p:t)[ad](e=>e[al])
if(i[aa]>1||t[aa]){const e=le(a||"")+"|"+n[aG](az),t=await o(game,cx)||{},s=t.key===e&&t.names||[]
let l=i[ad](e=>!s[af](e[ag]))
const c=!l[aa]
c&&(l=i)
const f=l.map(e=>({x:e,s:e[bd]+1.5*Math.random()}))[bK]((e,t)=>t.s-e.s)[0].x
await r(game,cx,{key:e,names:(c?[]:s)[an]([f[ag]])[aj](-12)})
const[p]=await he(game,[{name:f[ag],file:f[al],type:f[bS],role:E(f[a1]),place:f[ak]}])
if(p)return{found:[p],others_left:l[aa]-1,kind:null,..._,tell_them:p[ag]+aF+p[bS]+az+p.id+aM+(f.rove?"no fixed post, can be sent here":p[ak])+bF+p[a1][aj](0,80)+"). You judge the fit: bring them in by that id, or run Meet with the same find for another ("+(l[aa]-1)+" not offered yet)."}}}const h=await N(game),m=!e[a1]&&t&&!p[aa]&&oe(t)>=0,g=m?e[ag]:e[a1],y=u(g||"")[b1](),b=(h[ar]||[])[aC](e=>e&&!e[aI]&&!e[al]&&!e.of&&le(e[ag])===le(y))
if(!p[aa]&&y&&(!t||m)&&!b&&!te(y)){const e=await game.playerCharacter(),t=le(u(a||"")[aD](cg)[0]),n=oe(le(y)),o=new v((h[ar]||[]).map(e=>le(e[ag]))),r=t=>!(o.has(le(t[ag]))||e&&H(e,t[ag][am](/\s*\([^)]*\)$/,""))),i=c[ad](e=>e[al]&&s(e)&&!e.out&&!ne.has(e.rank)&&!ie[aV](le(e[a1]))&&r(e)).map(e=>({...e,score:(t&&(az+le(e[a1])+az)[af](az+t+az)?4:0)+(n>=0&&oe(le(e[a1]))===n?2:0)+(aq===e[bS]?1:0)}))[bK]((e,t)=>t[bd]-e[bd]||e[ag].localeCompare(t[ag]))
if(i[aa]){const e=i[0],t=pt(e[a1][am](/\.$/,""),90),n=await S(game,aq===e[bS]?aq:ai).get(e[al]),a=l(n),o=n?n.dream?"Their dream: "+n.dream:n[bO]?"They hold dear: "+n[bO]:u(n[aN]||"")[aD](/(?<=\.)\s+/)[aj](1)[ad](e=>!re[aV](e)).pop()||"":""
return{found:[{name:e[ag],id:a,type:e[bS],role:t,place:e[ak]}],kind:null,..._,tell_them:e[ag]+" is here: "+t+". Keep them as they are. Bring the story to them: what they know or what happened to them leads to what you needed the "+pt(y,40)+" for. Set their id "+a+bg+(o?az+pt(o,140):"")}}}const k=await he(game,($=p[ad](e=>e[al]),$[bK]((e,t)=>t[bd]-e[bd])[aj](0,3)).map(({name:e,file:t,type:n,role:a,place:o})=>({name:e,file:t,type:n,role:E(a),place:o})))
var $
if(k[aa])return{found:k,kind:null,..._,tell_them:p[0][bP]?bI+k.map(e=>e[ag]+aF+e[bS]+az+e.id+") is gone from the story.")[aG](az)+" Play on without them.":"Canon match: "+k.map(e=>e[ag]+aF+e[bS]+az+e.id+aM+e[ak]+bF+e[a1][aj](0,60)+bo)[aG](aO)+". Use the first that fits: read it by that id and bring them in by it (set their id)."}
const P=u(e[ag]||e[a1]||"")[b1](),j=P[am](/\s+\d+$/,""),T=new v(w((await Ge(game)).W[bh]||{}).map(le)),B=e=>({found:null,kind:null,..._,tell_them:bI+e+" is gone from the story. Play on without them."})
if(P&&(T.has(le(P))||T.has(le(j))))return B(P)
const A=P?(h[ar]||[])[aR](e=>e&&!e[aI]&&!e[al]&&!e.of&&le(e[ag])===le(P)):null,O=await ve(game,{...e,side:A?A[b$]:e[b$]},a)
if(je.has(O[ag])&&a3!==(A?A[b$]:e[b$])&&!te(P,A?A.what:e[ag]?e[a1]:"")){if(A){const t=await Le(game,h,A[ag],A.what||e[a1]||A[ag],await C(game,aK,O[al]),T,Me(await o(game,aA)),a)
if(t[bh])return t.drop&&await Te(game,[],[t.drop]),B(A[ag])
if(t[al]){t.made&&await Te(game,[[t[al][ab],t.key]])
const e=l(t[al]),n=L(h)
return await We(game,A,t[al],e,n),{found:[{name:t[al][ap],id:e,type:aq,role:t[al].note||"",place:a||""}],kind:null,..._,tell_them:bc+A[ag]+" is now an NPC ("+e+(n?"; swaps in after the fight).":", done).")}}}return{found:null,kind:null,create_npc:!0,..._,tell_them:"No canon person fits: create a new NPC file in /Rpg-layer/NPCs/ (name, note, home) and bring them in by that file."}}const F=await C(game,aK,O[al])
return A&&await Ie(game,[{p:A,of:F||O[ag]}]),{found:null,kind:{name:O[ag],id:l(F),level:O[bw]},..._,tell_them:bc+(P||"they")+(A?" stays an extra, one "+O[ag]+" (done).":" is an extra: bring them in with of set to "+O[ag]+bg)+" When they matter later: Meet with promote."}}(game,g)
if(g&&g.tag)return at(game,g)
if(g)return nt(game,g)
if(p)return async function(game,e,t){const n=await N(game),a=new v((n[ar]||[]).map(e=>Y(e[ag]))),r=new v(w((await o(game,aX))?.[bh]||{}).map(Y)),i=[],s=new v,l=[],c=e=>{e&&!i[aC](t=>t.$id===e.$id)&&i[aa]<3&&i[av](e)}
if(e){const t=await S(game,aJ).get(e)
t||T("No Faction called "+e+bg),c(t)}const f=(n[ar]||[])[ad](e=>!e[aI]&&e[al]&&bl===e[al][ah])[aj](0,4),p=(f[aa]?await A(game,ai,f.map(e=>e[al])):[])[ad](Boolean).map(e=>e[co]||(e.factionTies||[])[0])[ad](Boolean)
if(p[aa])for(const e of await A(game,aJ,p))c(e)
const d=(e,t,n,o)=>{const i=e&&(e.slug||u(e)[aD](cg)[0])
i&&!s.has(i)&&(s.add(i),a.has(i)||a.has(Y(t))||r.has(i)||o&&!/^(available|active)?$/i[aV](u(o))||l[av]({file:i,type:{npc:aq,monster:aK}[e[ah]]||ai,role:t||null,from:n}))}
for(const e of i){const t=e.boss&&(e.roster||[])[aR](t=>t&&t[bX]&&(t[bX][ac]||t[bX].slug)&&(t[bX][ac]===e.boss[ac]||t[bX].slug===e.boss.slug))
e.boss&&d(e.boss,t?.codename,e[ap],t?.[b8])
for(const t of e.roster||[])d(t[bX],t.codename,e[ap],t[b8])}let h=null
try{h=t?await S(game,a7).get(t):await game.currentLocation()}catch(e){h=null}for(const e of h&&h.frequentNPCs||[])d(e,"",h[ap],null)
const m=(await he(game,l[aj](0,12)))[ad](e=>![a,r][aC](t=>t.has(Y(e[ag]))))
return{cast:m,sources:i.map(e=>e[ap])[an](h&&(h.frequentNPCs||[])[aa]?[h[ap]]:[]),..._,tell_them:m[aa]?"Existing people who belong here: "+m.map(e=>{const t=[e[a1],e.rank&&"rank now: "+e.rank][ad](Boolean)[aG](aO)
return e[ag]+(t&&aF+t+bo)})[aG](aM)+". Introduce one of them: read their file by its id first. Invent someone new only if none of them fits.":"No existing named person is listed for this scene"+(i[aa]?"":" (no Faction found: give faction)")+". Use research() for a canon character who fits; if none, run Meet with find {role, place}: it names the kind of extra to bring in."}}(game,h,m)
const k=t?.start||Date.now()
let $=await N(game),P=null,B=0,G=O($)[aa]
if(!t&&!L($)&&G){await J(game)
const e=await Be(game,2)
P=e.settled,B=e.more||0,$=await N(game)}const U=[n,a,c][aC](y),V=U?null:await i(game,"Scene")
if(V){const e=await kt(game,{scene:V}),t=await $t(game,e[cn],null,e[cd])
return!t[bB]&&await i(game,bf)&&(t[bB]=aw),t}const Q=U?null:await i(game,bf)
Q&&(e=await kt(game,Q.input),({people:n,pairs:a,learners:c,heard_of:f}=e))
const X=($[ar]||[])[ad](e=>!e.of&&!e[cb]&&(e[al]||e[aI]))
U||Q||(n=X.map(e=>e[ag]))
const ee=Q?Q.done:[],ae=t?Date.now()-k>2e3?0:t.limit:24,se=n||[],ce=(a||[])[ad](e=>e?.a&&e.b&&Y(e.a)!==Y(e.b)),pe=c||[],de=f||[],me=!U&&!Q&&G===O($)[aa],ue=X.map(e=>u(e[al]?.[ac]||e[ag])[aj](-6))[bK]()[aG](),ye=(me||Q?.crowd===ue)&&ue
if(me&&(se[aa]<2||await o(game,cy)===ue))return Pt(game,$)
const be=(P?" Given a home (done; a story name is fine): "+P[aG](aO)+bg:"")+F(B)
if(se[aa]<2&&!ce[aa]&&(!pe[aa]||!de[aa]))return{added:null,tell_them:"Nobody new met."+be,..._}
const ke=[],$e=e=>{let t=ke[aR](t=>Y(t.who)===Y(e))
return t||(t={who:u(e),entries:[]},ke[av](t)),t},Pe=(e,t,n)=>{const a=e[aH][aR](e=>Y(e[ag])===Y(t))
a?a[bM]&&=n:Y(t)!==Y(e.who)&&e[aH][av]({name:u(t),heard:n})}
for(const e of se){const t=$e(e)
for(const e of se)Pe(t,e,!1)}for(const e of ce)Pe($e(e.a),e.b,!1),Pe($e(e.b),e.a,!1)
for(const e of pe){const t=$e(e)
for(const e of de)t[aH][aC](t=>Y(t[ag])===Y(e))||Pe(t,e,!0)}const Se=ee.map(Y),Ne=ke[ad](e=>!Se[af](Y(e.who))),_e=await j(game),Ce=_e?.[aZ]?.[aR](e=>b5===e[ag]),Ae=new v([...(_e?.[ar]||[])[ad](e=>e[aI]).map(e=>Y(e[ag])),...(Ce?.[bZ]||[])[ad](e=>cz===e[bY]&&bJ!==e[cp])[bL](e=>(e[aH]||[]).map(e=>Y(e.ref?.[ag]||"")))]),Oe=[],Ee=[],Fe=[]
let Re=[],He=0,qe=0
for(;Re[aa]<Ne[aa]&&Re[aa]<ae;){const t=Date.now(),n=Ne[aj](Re[aa],Math.min(ae,Re[aa]+Math.min(4,1+(99/Ne[0][aH][aa]|0)))),a=e=>(_e?.[ar]||[])[aR](t=>t[al]&&Y(t[ag])===Y(e)),o=(await A(game,ai,n.map(e=>a(e.who)?.[al]||e.who)))[aj]()
for(let e=0;e<n[aa];e++)if(!o[e]){const t=a(n[e].who)
o[e]=await C(game,aq,t?t[al]:n[e].who)}Re=Re[an](n)
for(let t=0;t<n[aa];t++){const r=o[t],{who:i,entries:s}=n[t]
if(!r){Fe[av](i)
continue}const l=[],c=[],f=_e?.[ar][aC](e=>e[al]?.[ac]===r[ab])
let p=null
for(const t of s){const n=a(t[ag])
if(Y(t[ag])===Y(r[ap])||n?.[al][ac]===r[ab]||e[cd]?.[r[ab]]===t[ag])continue
const o=!t[bM]&&f&&[bl,aU][af](n?.[al][ah])?n:null,i=p||r[aB]||[],s=e[cd]?.[o?.[al][ac]],d=o?i[gt(i,o[al],s)]:z(i,t[ag]),h=a8===d?.[b8]
if(d&&(t[bM]||!h&&(!o||d[aE])))continue
const m=wt(i,o?o[al]:bR==typeof d?.[aE]&&d[aE]?d[aE]:{$name:t[ag]},o?[ht(_e)+b9]:[],{name:o?o[ag]:t[ag],heard:t[bM],met:!t[bM],former:s})
m&&(p=m,h?l[av](o?o[ag]:t[ag]):c[av](t[bM]?t[ag]+" (heard of)":o?o[ag]:t[ag]))}!Ae.has(Y(r[ap]))&&[...c,...l][aC](e=>!/ \(heard of\)$/i[aV](e)&&Ae.has(Y(e)))&&Oe[av](r),p&&(await r[a4]({relationships:p}),qe+=c[aa]+l[aa],Ee[av](r[ap]+(c[aa]?" adds "+c[aG](aM):"")+(l[aa]?(c[aa]?";":"")+" now has met "+l[aG](aM):"")))}if(He=Math.max(He,Date.now()-t),qe>49||Date.now()-k+He>2e3)break}const Ue=Ne[aj](Re[aa]),Je=e=>e[aa]?e:null,Ve=[]
try{const e=Ce?.[bZ][aR](e=>cz===e[bY]&&bJ===e[cp])?.[aH]?.[0]?.ref,t=e=>e[co]||(e.factionTies||[])[0]||e[aL],n=Oe[ad](t),a=e&&n[aa]?await C(game,aJ,e[ac]||e[ag]):null
if(a){const e=await A(game,aJ,n.map(t))
n[a2]((t,n)=>{const o=e[n],r=o&&o[ab]!==a[ab]&&(o.relations||[])[aR](e=>e[aL]?.[ac]===a[ab])
r&&![cs,"unaware"][af](r.stance)&&Ve[av](t[ap]+aF+o[ap]+"): "+r.stance+" toward the crew"+(r.note?" - "+r.note:""))})}}catch(e){}const Ke=ee[an](Re.map(e=>e.who))
return Ue[aa]?await s(game,bf,{input:{people:n,pairs:a,learners:c,heard_of:f},done:Ke,crowd:ye}):(await s(game,bf,null),Q&&ye&&await r(game,cy,ye)),qe&&await r(game,b0,null),!me||Ee[aa]||Ue[aa]?{added:Je(Ee),run_again:Ue[aa]?aw:null,next_call:null,no_file:Je(Fe),first_impressions:Je(Ve),tell_them:(Ee[aa]?Ee[aG](aO)+bg:Ue[aa]?"Nothing yet.":"Nobody new.")+(Ve[aa]?" First impressions: "+Ve[aG](aO)+bg:"")+be}:Pt(game,$)}
