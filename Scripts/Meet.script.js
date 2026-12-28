// $craft {"referenceId":"01a1e34b-d175-74bc-aab1-2a2c22fbdca1","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="$referenceId",ac="referenceId",ad="filter",af="includes",ag="name",ah="replace",ai="fileTypeSlug",aj="Character",ak="slice",al="place",am="toLowerCase",an="file",ao="concat",ap="$name",aq="NPC",ar="people",au="startsWith",av="push",aw="Run Meet again with no input.",ax="relationships",ay="gone from the story",az="island",aA=" ",aB="Auto NPCs",aC="split",aD="some",aE="person",aF=" (",aG="entries",aH="join",aI="isPlayer",aJ="Faction",aK="Monster",aL="faction",aM="description",aN=", ",aO="; ",aP="unknown",aQ="find",aR="findIndex",aS="region",aT="places",aU="npc",aV="test",aW="Dead: history only, not here.",aX="Where now",aY="trails",aZ="trackers",a$="Dossier given",a_="; real name: ",a0="with ",a1="role",a2="forEach",a3="enemy",a4="update",a5="Script Data - People of ",a6="location",a7="Location",a8="heard of",a9="Script Data - Factions",ba="knows_as",bb="the name and face only",bc="No canon person fits: ",bd="score",bf="Meeting",bg=".",bh="dead",bi="Promoted",bj="storyline",bk="has seen is full: ",bl="character",bm="marks",bn="$slug",bo=")",bp="details",bq="remembered",br="has_seen",bs="Index - ",bu=" - World",bv="ship-compartment",bw="level",bx="/Rpg-layer/NPCs",bz="tell_them",bA="Place remembers",bB="run_again",bC="exec",bD="currentState",bE="Given a home: ",bF=": ",bG="people_here_remember",bH=" Nothing else.",bI="History only. ",bJ="Player faction",bK="sort",bL="flatMap",bM="heard",bN="learned",bO="personal_attachment",bP="gone",bQ="Valor combat",bR="trim",bS="object",bT="type",bU="pack",bV="splice",bW="thread",bX="lore",bY="member",bZ="kind",b$="fields",b_="side",b0="Scene knows",b1="Blues",b2="tags",b3="Talk heard",b4="Party",b5="remembered_older",b6="world",b7="status",b8=": met them",b9="isInteger",ca="normalize",cb="hidden",cc="Adventure",cd="former",cf="Deck news",cg="#",ch="crew",ci="At sea: ",cj="ship",ck=" is ",cl="Ship",cm="Day ",cn="scene",co="primaryFaction",cp="label",cq="unplaced",cr="every",cs="neutral",cu="$fileTypeSlug",cv="disclose",cw="speech_manner",cx="Offered",cy="All met",cz="records"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),r=a&&a[e]&&a[e][n]
return null==r?null:JSON.parse(JSON.stringify(r))}
async function a(game,e,n,a){const r=await t(game,!0),o={...r&&r[e]||{}}
if(null==a||""===a){if(!(n in o))return
delete o[n]}else o[n]=a
await r[a4]({[e]:o})}const r=(game,e)=>n(game,bm,e),o=(game,e,t)=>a(game,bm,e,t),i=(game,e)=>n(game,"jobs",e),s=(game,e,t)=>a(game,"jobs",e,t),l=e=>e&&e[bn]&&e[ab]?e[bn]+cg+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[aa];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[aa]>>2]|=128<<t[aa]%4*8,a[16*n-2]=8*t[aa]
const r=[],o=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)r[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,s=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[aa];e+=16){let t=i,n=s,f=l,p=c
for(let i=0;i<64;i++){const s=i>>4,l=0===s?i:1===s?(5*i+1)%16:2===s?(3*i+5)%16:7*i%16,c=p,d=o[4*s+i%4],h=t+(0===s?n&f|~n&p:1===s?n&p|f&~p:2===s?n^f^p:f^(n|~p))+r[i]+a[e+l]|0
p=f,f=n,n=n+(h<<d|h>>>32-d)|0,t=c}i=i+t|0,s=s+n|0,l=l+f|0,c=c+p|0}return[i,s,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aH](""))[aH]("")}(e[ab])[ak](0,8):null
async function c(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[bC](String(n.content||"")),o=a&&JSON.parse(a[1])
if(!o?.[aY]||!o[ar])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const i=await r(game,aX)||{},s=e(i.wait||[])
for(const e of s)for(const t of o.needed_by?.[e]||[])s.add(t)
const l=e(),c=e()
for(const e of Object.values(i.conflicts||{})){for(const n of e[ar]||[]){const a=e.names?.[n]||t(o[ar])[aQ](e=>o[ar][e][7]===n)
a&&(l.add(a),o[aY][a]||=[])}for(const t of e[aT]||[])c.add(t)}return{unplaced:l,places:c,wait:s,review:t(i.review||{}),local:i.local||[],uncertain:i.uncertain||[],passengers:i.passengers||{},instead:e(t(i.instead||{})),trails:o[aY],people:o[ar],at:i.at||{},off:e(i.off||[]),dead:i[bh]||{}}}const f=e=>{const t=e&&e.time
return t&&Number[b9](t.day)?t.day:Number((/\bday\s+(\d+)/i[bC](String(t&&(t[cp]||t)||""))||[0,1])[1])}
function p(e,t,n){if(e[cq]?.has(t))return aP
const a=e[ar][t]?.[7],r=e[aY][t]||[],o=e.at[a]
if(e.passengers?.[a]?.[1]>(o?.[1]??-1))return aP
let i=o?.[0]||null
if(i?.[au](a0)){const t=r[aQ](e=>e[0]===o[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,s,l]of r)t>(o?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aP:e.off.has(l)||e.wait?.has(l)?i?.[au](a0)&&(i=aP):s[au](a0)||(i=s))
return i}function d(e,t,n,a){if(!a&&e[bh]?.[t])return bP
const r=p(e,t,n)
if(r?.[au](a0)){const t=r[ak](5)
return!a&&!e[bh]?.[t]&&d(e,t,n,1)||aP}return ch===r?(a||0)<2&&d(e,"Luffy",n,(a||0)+1)||null:r}function h(e,t,n,a){const r=[d(e,t,n)]
if(a<=n)return r
const o=e[aY][t]||[],i=ch===e.at[e[ar][t]?.[7]]?.[0]||o[aD](e=>ch===e[2]),s=p(e,t,n),l=s?.[au](a0)?s[ak](5):null,c=i||l?o[ao](i&&e[aY].Luffy||[],e[aY][l]||[])[bK]((e,t)=>e[1]-t[1]):o
for(const[,o]of c)if(o>n&&o<=a){const n=d(e,t,o)
r[af](n)||r[av](n)}return r}function m(e,t,n,a){!function(e,t,n){if(e[aT]?.size)for(const[a,r]of Object[aG](t))if(e[aT].has(G(a)))for(const[t]of r)d(e,t,n)||(e[cq].add(t),e[aY][t]||=[])}(e,t,n)
const r={},o={},i={},s=Object.keys
for(const[e,n]of Object[aG](t))for(const t of n)r[t[0]]=e,o[t[0]]=t
for(const l of new Set([...s(e[aY]),...s(e[bh]||{})])){const s=h(e,l,n,a)
if(1===s[aa]&&null===s[0])continue
const c=s.map(t=>null===t?r[l]||(e[ar][l]||[])[9]||null:t)[ad](Boolean)
i[l]=c,r[l]&&!c[af](r[l])&&(t[r[l]]=t[r[l]][ad](e=>e[0]!==l))
let f=o[l]||e[ar][l]?.[ak](0,8)
const d=p(e,l,n)
f&&d&&(f[6]||e[aY][l]?.[aD](e=>/^with /[aV](e[2])))&&(f=[...f[ak](0,3),"",d[au](a0)?"Travelling "+d:"See their sheet.",[],"",f[7]],r[l]&&(t[r[l]]=t[r[l]].map(e=>e[0]===l?f:e)))
for(const e of c)f&&t[e]&&!t[e][aD](e=>e[0]===l)&&(t[e]=t[e][ao]([f]))}return i}const u=String,g=Boolean,w=Object.keys,y=Object.values,b=Object.entries,k=Object.fromEntries,$=JSON.stringify,v=JSON.parse,P=Set,S=(e,t)=>e.files(t),N=e=>e[bD].get(),_={next_call:null,run_again:null},C=async(e,t,n)=>{try{return n?await S(e,t).get(n):null}catch(e){return null}},I=async e=>{try{return(await e.currentLocation())?.[ap]||null}catch(e){return null}},j=async e=>{try{return await N(e)}catch(e){return null}},x=e=>se(e)[aC](aA),M=e=>x(e).map(le),W=e=>x(e)[ad](e=>e[aa]>2&&!ie.has(e)).map(le),T=e=>{throw new Error(e)},L=e=>(e[aZ]||[])[aD](e=>bQ===e[ag]),D=e=>bh===e?.operationAvailability,B=async(e,t)=>{const n=/```json\s*([\s\S]*?)```/[bC](await ze(e,t))
return n?v(n[1]):{}},A=(e,t,n)=>S(e,t).getMany(n),O=e=>(e?.[ar]||[])[ad](e=>e&&!e[aI]&&!e[an]&&!e.of&&!e.out),E=e=>e[aa]>120?e[ak](0,119)+"…":e,F=e=>e?aA+e+" more settle next reply.":"",R=/^- (.+?)(?: \[([^\]]+)\])? [—–-] (.+)$/,z=async(e,t,n)=>{let a=""
for(const r of(await ze(e,"Minor People - "+t))[aC]("\n")){const e=/^## (.+)/[bC](r)
if(e){a=e[1][bR]()
continue}const t=R[bC](r)
t&&n(a,t[1][bR](),t[2]||null,t[3][bR]())}}
function G(e){return u(e||"")[am]()[bR]()[ca]("NFD")[ah](/[\u0300-\u036f]/g,"")[ah](/['’"]/g,"")[ah](/[^a-z0-9]+/g,"-")[ah](/^-|-$/g,"")}function H(e,t){const n=G(t)
return(e||[])[aQ](e=>{const t=e&&e[aE]
return!!e&&(t?bS==typeof t?t.slug===n||u(t.slug||"")[au](n+"-")||G(e[ag])===n:u(t)[aC](cg)[0]===n:G(e[ag])===n)})||null}function q(e,t){return!!H(e[ax],t)}async function U(game,e){if(!e)return[]
try{const e=(await B(game,"Script Data - Season Tables")).PLACES
if(e[aa]&&e[cr](e=>e?.[0]&&Y[af](e[1])&&Array.isArray(e[2])))return e}catch(e){}const t=await He(game),n=t[an][G(e)]||t[an][K(e)]
return n?.sea?[[n[aS],n.sea,[e]]]:[]}let J={}
async function V(game){return J=await B(game,"Script Data - Town Map"),J}const K=e=>{const t=String(e??"")[am]()[ca]("NFD")[ah](/[\u0300-\u036f]/g,"")[ah](/['’"]/g,"")[ah](/[^a-z0-9]+/g,"-")[ah](/^-+|-+$/g,"")
return J[t]||t},Y=["East Blue","Paradise","New World","Red Line","Blues"],Z=/\b(mob|crowd|gang|squad|band|horde|patrol|(?:troop|guard|marine|soldier|knight|pirate|bandit|ninja|grunt|thug|raider|warrior)s?|sentr(?:y|ies)|samurai|mercenar\w*|militia|army|navy|watchm[ae]n|folk|people|children|kids|men|women|crew|famil(?:y|ies)|couple|pair|trio|group|townsfolk|hands|boys|girls|(?:sea|[a-z]{4,})men)\b/,Q=/\b[a-z]{3,}(?:[eo]rs|ants|ens|als|ons|ists)\b/,X=/\b(few|several|bunch|handful|dozen|two|three|four|five|many)\b/,ee=(e,t)=>{const n=se(e),a=se(t)
return/\s+\d+$/[aV](u(e||"")[bR]())||Z[aV](n)||Q[aV](n)&&(!a||Z[aV](a)||X[aV](a)||Q[aV](a))},te=new P(["legend","saga-boss","boss","crew"]),ne=[/\b(dock\w*|fish\w*|farm\w*|labou?rer|porter|bartender|barkeep|barmaid|villager|sailor|worker|cook|maid|servant|butler|shop\w*|merchant|vendor|trader|peddler|innkeeper|bar|carpenter|smith)\b/,/\b(noble\w*|king|queen|lord|lady|official|mayor|minister|aristocrat|royal|prince|princess|count|duke|governor)\b/,/\b(fixer|broker|smuggl\w*|thug|bandit\w*|crook|thief|dealer|informant|gambler|swindler|outlaw)\b/],ae=e=>ne[aR](t=>t[aV](e)),re=/\b(hair|eyes|wears|wearing|dressed|clothes|tall|short|beard|mustache|moustache|build|skin|face)\b/i,oe=/\b(infant|baby|toddler|pet|dog|puppy|cat|parrot|animal|deceased|dead|corpse)\b/,ie=new P("the and who for with from that this their his her its man woman person someone one local old young town village city red blue green black white yellow grey gray brown golden".split(" ")),se=e=>u(e??"")[am]()[ca]("NFD")[ah](/[\u0300-\u036f]/g,"")[ah](/['’"]/g,"")[ah](/[^a-z0-9]+/g,aA)[bR](),le=e=>e[aa]>4&&e.endsWith("s")?e[ak](0,-1):e
function ce(e,t){if(Math.abs(e[aa]-t[aa])>1||e[aa]<5)return!1
let n=0,a=0,r=0
for(;n<e[aa]&&a<t[aa];)if(e[n]!==t[a]){if(++r>1)return!1
e[aa]>t[aa]?n++:(t[aa]>e[aa]||n++,a++)}else n++,a++
return r+(e[aa]-n)+(t[aa]-a)<=1}async function fe(game,e){const t=[],n=await B(game,a5+e),a=n.regions||{},r={},o=(n,a,r)=>{const o=ay===n[6]
t[av]({name:n[0],file:n[7]||null,type:aj,role:o?n[6]:[n[2],n[3],n[4]][ad](Boolean)[aH](aN)+(!r&&n[6]?aF+n[6]+bo:""),does:se(n[4]||"")+(!r&&n[6]?aA+se(n[6]):""),place:a,sea:e,rank:n[2],...r?{rove:!0}:{},out:g(n[6])})}
for(const e of y(n.roving||{}))for(const t of e)o(t,"no fixed post",1)
for(const[e,t]of b(a))for(const n of t)r[n[0]]=[e,n]
const i=await Re(game),s=m(i.W,a,i.day,i.day)
for(const[e,t]of b(s))r[e]&&1===t[aa]&&bP===t[0]&&a[r[e][0]][av](r[e][1][ak](0,6)[ao]([ay],r[e][1][ak](7)))
for(const[e,t]of b(a))for(const n of t)o(n,e)
await z(game,e,(n,a,r,o)=>t[av]({name:a,file:r,type:r?aq:null,role:o,place:"At sea"===n?ci+e:n,sea:e}))
for(const e of t)(i.W[bh][e[ag]]||ay===e[a1])&&(e[bP]=e.out=!0,e[al]="",e[a1]=aq===e[bT]?aW:ay)
return t[ad](e=>!e[bP]&&aq===e[bT]&&i.W[aT].has(G(e[al]))?((i.W.minor||=new Map).set(se(e[ag]),e[ag]),!1):!i.W[cq].has(e[ag])||e[bP])}const pe={person:"Character",npc:"NPC",faction:"Faction",pack:"Monster",place:"Location",thread:"Adventure",storyline:"Adventure",lore:"Lore",item:"Equipment"}
async function de(game,e){return(await async function(game,e){const t={}
e[a2]((e,n)=>{e&&e[an]&&e[bT]&&(t[e[bT]]=t[e[bT]]||[])[av](n)})
for(const[n,a]of Object[aG](t)){let t=[]
try{t=await game.files(n).getMany(a.map(t=>e[t][an]))}catch(e){t=[]}a[a2]((n,a)=>{const r=t[a],o=e[n]
o.id=l(r),o[ag]=o[ag]||r?.[ap],r?.rank_held&&(o.rank=r.rank_held)})}return e}(game,e.map(e=>({...e,type:e[bT]||pe[e[bZ]]}))))[ad](e=>e.id).map(({name:t,id:n,file:a,type:r,...o})=>({name:t,id:n,...e[0]&&e[0][bZ]?{}:{type:r},...o}))}const he=/\b(north|south|west) blue\b/,me=e=>{const t=se(e)
return t?Y[aQ](e=>t===se(e)||(aA+t+aA)[af](aA+se(e)+aA))||(he[aV](t)?b1:null):null}
async function ue(game,e){const t=e?[se(e),se(K(e))][ad](Boolean):[],n=new P(t)
let a=null,r=!1,o=e
for(const[o,i,s]of await U(game,e))t[aD](e=>e===se(o)||s[aD](t=>(aA+e+aA)[af](aA+se(t)+aA)))&&(n.add(se(o)),a=a||i,r=!0)
if(!a&&(a=me(e),!a)){const t=await j(game)
if(t&&(!e||t[al]?.[ag]&&se(e)===se(t[al][ag]))){const e=(t[aZ]||[])[aQ](e=>"On Ship"===e[ag])?.[b$]?.[aQ](e=>/current sea/i[aV](e[cp]))
o=[t[al]?.within,e?.text,...(e?.[aG]||[])[bL](e=>[e?.ref?.[ag],...(e?.[b$]||[]).map(e=>e.text)])][ad](Boolean)[aH](aA),a=me(o)}}if(a&&!r){n.add(se(ci+a)),b1!==a&&n.add(se(a)),"Paradise"!==a&&"New World"!==a||n.add(se("Grand Line "+a))
const e=he[bC](se(o))
e&&n.add(e[0])}return{sea:a,atPlace:e=>n.has(se(e[al]))}}const ge=async(game,e)=>{let t=[]
for(const n of e)t=t[ao](await fe(game,n))
return t},we=[[1,"Hired Thug","flunky"],[2,"Bandit","flunky"],[2,"Merchant","flunky"],[2,"Pirate Deckhand","flunky"],[2,"Servant","flunky"],[2,"Town Guard","flunky"],[2,"Townsfolk","flunky"],[4,"Dockside Brute","soldier"],[4,"Smuggler","flunky"],[4,"Street Brawler","soldier"],[5,"Bounty Hunter","soldier"],[5,"Castle Guard","flunky"],[5,"Pirate Raider","flunky"],[6,"Guard Captain","soldier"],[6,"Gunslinger","soldier"],[6,"Hired Blade","flunky"],[6,"Pirate Gunner","flunky"],[6,"Wandering Swordsman","soldier"],[7,"Martial Artist","soldier"],[7,"Ninja","soldier"],[8,"Slave Catcher","flunky"],[9,"Fish-Man Brawler","soldier"],[9,"Mercenary Sniper","soldier"],[9,"Pirate Officer","soldier"],[10,"Seasoned Pirate","flunky"],[10,"Wandering Samurai","soldier"],[11,"Assassin","soldier"],[12,"New World Pirate","flunky"],[13,"Veteran Bounty Hunter","soldier"],[13,"Veteran Enforcer","flunky"],[14,"Elite Ninja","soldier"],[14,"Royal Knight","soldier"],[18,"Ronin Master","soldier"]],ye=/\b(beast|swarm|bird|shark|sharks|wolf|bear|tiger|scorpion|sea-king|gorilla|mantis|raptor|animal|predator|insect|serpent)\b/,be=new P("crew crewman crewmen member members chief boss leader head big small".split(" ")),ke=/\b(thugs?|pirates?|bandits?|raiders?|smugglers?|mercenar\w*|assassins?|brawlers?|catchers?|hired|bounty|ninjas?|enforcers?|blades?|gunners?|marines?|soldiers?|guards?|sentr(?:y|ies)|knights?)\b/,$e=/\b(townsfolk|townsperson|civilian|villager|commoner|citizen)\b/i
async function ve(game,e,t){const n=await _e(game,e[ag])||await _e(game,e[a1])
if(n)return{name:n.troop[ap],file:n.troop[bn],level:n.troop[bw]}
const a=[...new P(W([e[a1],e[ag]][aH](aA))[ad](e=>!be.has(e)))],r=(e,t)=>e===t||Math.min(e[aa],t[aa])>=5&&(e[au](t)||t[au](e)),o={}
for(const e of we)o[G(e[1])]=e[0]
let i=[]
for(const e of Y)i=i[ao](Ge(await ze(game,bs+e+bu))[ad](e=>bU===e[bZ]))
i=i[ad]((e,t)=>!ye[aV](e[b2][aH](aA)+aA+se(e[ag]))&&"swarm"!==e[b2][0]&&i[aR](t=>t[an]===e[an])===t)
const s=t?await He(game):null,l=s?s[aQ](u(t)[aC](cg)[0]):null,c=s&&l?Je(s,l):()=>0,f=i.map(e=>{const t=x(e[ag])[ao](e[b2]).map(le),n=M(e.hook),i=a.reduce((e,a)=>e+(t[aD](e=>r(e,a))?2:n[aD](e=>r(e,a))?.5:0),0)
return{name:e[ag],file:e[an],score:i,fit:c(e),level:o[e[an]]||null,foe:ke[aV](se(e[ag])+aA+e[b2][aH](aA))}})[ad](t=>t[bd]>=2&&(!t.foe||!e.strict||a3===e[b_]||ke[aV](se(e[ag])))&&(!e.strict||!l||t.fit>0||t[bw]))
if(f[bK]((e,t)=>t[bd]-e[bd]||t.fit-e.fit||(e[bw]||99)-(t[bw]||99)),f[aa])return{name:f[0][ag],file:f[0][an],level:f[0][bw]}
const p=(a3===e[b_]?null:we[aQ](e=>$e[aV](e[1])))||we[0]||[1,"Hired Thug"]
return{name:p[1],file:G(p[1]),level:p[0]}}const Pe=e=>String(e||"")[bR]()[ah](/ +\d+$/,""),Se=e=>/\bpirates$/i[aV](Pe(e)),Ne=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][af](e)
async function _e(game,e,t,n){if(!Se(e))return null
const a=await game.files("Faction").get(Pe(e))
if(!a?.monsters?.[aa])return null
const r=(await game.files("Monster").getMany(a.monsters)).filter(e=>"flunky"===e?.npc_type&&!Ne(e[ab]))
if(!r[aa])return null
const o=t&&await game.files("Monster").get(t),i=n||(await game.playerCharacter())?.level||1
return{source:a,troop:r[aQ](e=>e[ab]===o?.[ab])||r[bK]((e,t)=>Math.abs(e[bw]-i)-Math.abs(t[bw]-i)||e[bw]-t[bw])[0],files:r}}async function Ce(game,e){if(!e[aa])return
const t=e.map(({p:e,file:t,of:n})=>{const a=/^[A-Z]+\d+/[bC](String(e.square||"")),r=a?{at:a[0]}:e.area?{area:e.area}:{}
return{...t?{file:t}:{name:e[ag],of:n,...e.what?{what:String(e.what)[ak](0,160)}:{}},...e[b_]?{side:e[b_]}:{},...r,...e[cb]?{hidden:e[cb]}:{},...!t&&e[bp]&&Object.keys(e[bp])[aa]?{details:e[bp]}:{}}})
await game.currentState.update({leave:e.map(e=>e.p[ag])}),await game.currentState.update({arrive:t})
const n=e[ad](e=>e.p.out)
n[aa]&&await game.currentState.update({people:Object.fromEntries(n.map(e=>[e[an]&&e[an][ap]||e.p[ag],{out:e.p.out}]))})}const Ie=new P(["Townsfolk","Merchant","Servant"]),je=e=>e?.[al]?.[an]&&[a6,cj,bv][af](e[al][an][ai])?e[al][an]:null,xe=e=>e&&bS==typeof e&&!Array.isArray(e)?{...e}:{},Me=async(game,e,t,n,a)=>a?o(game,bi,{...await r(game,bi)||{},[e[ag]]:{id:n||t[ap]}}):Ce(game,[{p:e,file:t}])
async function We(game,e,n=[]){if(!e[aa]&&!n[aa])return
const a=await t(game,!0),r=xe((a[bm]||{})[aB])
for(const[t,n]of e)r[t]=n
for(const e of n)delete r[e]
const o={...a[bm]||{}}
w(r)[aa]?o[aB]=r:delete o[aB],await a[a4]({marks:o})}async function Te(game,e,t,n,a,r,o,i,s=je(e)){const l=ft(t,60),c=s?.[ac]||"n:"+se(i||e?.[al]?.[ag]||"")
if(r&&r.has(se(l)))return{dead:!0}
const f=e=>{if(D(e)||r&&r.has(se(e[ap])))return{dead:!0,drop:e[ab]}
const t=e.home?.[ac]||null
return!(e[ab] in o)||(s&&t?t!==s[ac]:s||t||o[e[ab]]!==c)?null:{file:e,made:!1,key:c}}
let p=await C(game,aq,l),d=l
if(p){const t=f(p)
if(t)return t
const n=ft(i||e?.[al]?.[ag]||"",24)
if(!n)return{file:null}
if(d=ft(l+aF+n+bo,60),p=await C(game,aq,d),p)return f(p)||{file:null}}return p=await S(game,aq).create({name:d,note:ft(n||d,160),...s?{home:s}:{},...a?{monster:a}:{}},{folder:bx}),{file:p,made:!0,key:c}}async function Le(game,e){for(const t of[aq,aj]){const n=await C(game,t,e)
if(n)return n}return null}async function De(game,e=6){const n=await N(game),a=O(n)[ak](0,12),r=await t(game,!1),o=r&&r[bm]||{},i=new P(w((o[aX]||{})[bh]||{}).map(se)),s=[],c=o[bi]||{},f=[],p=[],d=v($(o.Wounds||{})),h=$(d)
for(const[e,t]of b(c)){const a=(n[ar]||[])[aQ](t=>t&&!t[aI]&&!t[an]&&se(t[ag])===se(e)),r=a?await Le(game,t.id):null
r&&(D(r)||i.has(se(r[ap]))?(s[av](a[ag]),delete d[t.id]):(f[av]({p:a,file:r}),p[av](a[ag]+ck+r[ap]+aF+l(r)+bo),t.at&&!a.out&&a[bp]&&"number"==typeof a[bp].hp?d[t.id]={at:t.at,hp:a[bp].hp,n:game.currentTurn||0}:delete d[t.id]))}const m=async()=>{s[aa]&&await game.currentState.update({people:k(s[bV](0).map(e=>[e,{out:bh}]))})}
if(await m(),w(c)[aa]||$(d)!==h){const e={...o}
delete e[bi],w(d)[aa]?e.Wounds=d:delete e.Wounds,await(r||await t(game,!0))[a4]({marks:e})}if(f[aa]&&await Ce(game,f),!a[aa])return{settled:p[aa]?p:null,..._,tell_them:p[aa]?bE+p[aH](aO)+bg:"Nobody."}
let g=(n[al]&&n[al][ag]?u(n[al][ag]):null)||await I(game)
const{sea:y,atPlace:S}=await ue(game,g)
let j=(await ge(game,y?[y]:Y))[ad](e=>!e[bP])
const x=n[al]?.[an],M=cj===x?.[ai]&&x[ac]&&a[aD](e=>a3===e[b_])&&await C(game,cl,x),W=M?.[aL]&&(await C(game,aJ,M[aL]))?.monsters,T=W?.[aa]&&W[aa]<=12?await A(game,aK,W):[],L=[],B={},E={},R=p,z=xe(o[aB]),G=[],H=[]
let q=0
for(const t of O(await N(game))[ak](0,12)){const a=u(t[ag])[ah](/\s+\d+$/,""),r=se(a)
if(i.has(se(t[ag]))||i.has(r)){s[av](t[ag])
continue}const o=j[ad](e=>e[an]&&(se(e[ag])===r||se(e[ag][ah](/\s*\([^)]*\)$/,""))===r))[bK]((e,t)=>(S(t)?1:0)-(S(e)?1:0))[0],c=o?await C(game,aq===o[bT]?aq:aj,o[an]):null
if(D(c)){s[av](t[ag])
continue}if(c){L[av]({p:t,file:c}),R[av](t[ag]+ck+c[ap]+aF+l(c)+bo)
continue}const f=a3===t[b_]&&T[ad](e=>e?.[ap][am]()===a[am]())
if(1===f?.[aa]){L[av]({p:t,of:f[0]}),R[av](t[ag]+": one "+f[0][ap])
continue}const p=r+"|"+(Se(a)?"":se(t.what))+"|"+(t[b_]||"")
if(!B[p]){const e=await ve(game,{name:a,role:t.what||"",side:t[b_],strict:1},g)
e[an] in E||(E[e[an]]=await C(game,aK,e[an])),B[p]={k:e,file:E[e[an]]}}const{k:d,file:h}=B[p]
if(a3!==t[b_]&&!ee(t[ag],t.what)&&Ie.has(d[ag])){if(G[aa]>=e){q++
continue}const r=await Te(game,n,a,t.what||a,h,i,z,g)
if(r[bh]){r.drop&&H[av](r.drop),s[av](t[ag])
continue}if(r[an]){r.made&&(z[r[an][ab]]=r.key,G[av]([r[an][ab],r.key])),L[av]({p:t,file:r[an]}),R[av](t[ag]+" is NPC "+r[an][ap]+aF+l(r[an])+bo)
continue}}L[av]({p:t,of:h||d[ag]}),R[av](t[ag]+": one "+d[ag])}return await We(game,G,H),await m(),await Ce(game,L),R[aa]?{settled:R,more:q||null,..._,tell_them:bE+R[aH](aO)+". Play them as that; a name in the story changes nothing."+F(q)}:{settled:null,more:q||null,..._,tell_them:q?F(q)[bR]():"No living extras need a file. Play on without the dead."}}const Be={"east-blue":"East Blue",paradise:"Paradise","new-world":"New World","red-line":"Red Line",blues:"Blues"},Ae=["bar","inn","doctor","shipwright","shop","market","port"],Oe={legend:9,"saga-boss":8,boss:8,officer:6,crew:5,civilian:4,soldier:2,grunt:2}
let Ee=new Map,Fe=null
async function Re(game){return Fe||(Fe={W:await c(game),day:f(await j(game))}),Fe}async function ze(game,e){if(Ee.has(e))return Ee.get(e)
const t=await C(game,"Lore",e),n=u(t&&t.content||"")
return Ee.set(e,n),n}function Ge(e){const t=[]
for(const n of e[aC]("\n")){if(!n[au]("- "))continue
const e=n[ak](2)[aC](" | "),a=e[aa]>=6&&/^(.*) \[([^\]]*)\]$/[bC](e[1])
a&&t[av]({kind:e[0],name:a[1],file:a[2],places:e[2]?e[2][aC](";"):[],tags:e[3]?e[3][aC](aA):[],hook:e[4],w:Number(e[5])||1,extra:e[6]||""})}return t}async function He(game){const e=Ge(await ze(game,"Index - Places 1"))[ao](Ge(await ze(game,"Index - Places 2"))),t={},n={}
for(const a of e){const e=a.extra[aC](";")
a[aS]=e[0]||a[ag],a.sea=Be[a[b2][0]]||null,a[az]=a[aT][0]||a[an],a.parent=a[aT][1]||null,n[a[an]]=a
for(const e of[a[an],G(a[ag])])e&&!t[e]&&(t[e]=a)}for(const n of e)for(const e of n.extra[aC](";")[ak](1).map(G))e&&!t[e]&&(t[e]=n)
return{all:e,file:n,find:e=>{const a=G(e)
if(!a)return null
if(t[a])return t[a]
if(n[K(e)])return n[K(e)]
const r=w(t)[aQ](e=>ce(e,a))
return r?t[r]:null}}}function qe(e,t){const n=new P([t[an]])
for(let t=!0;t;){t=!1
for(const a of e.all)a.parent&&n.has(a.parent)&&!n.has(a[an])&&(n.add(a[an]),t=!0)}if(t[az]===t[an])for(const a of e.all)a[az]===t[an]&&n.add(a[an])
return{here:n,island:new P(e.all[ad](e=>e[az]===t[az]).map(e=>e[an])[ao]([t[az]]))}}const Ue=(e,t)=>t[aD](t=>e.here.has(t))?3:t[aD](t=>e[az].has(t))?2:0
function Je(e,t){if(!t)return()=>0
const n=qe(e,t),a=e[an][t[az]]||t,r=new P([t[aS],a[aS],t[ag],a[ag]].map(G))
return e=>{const a=Ue(n,e[aT])
return a||!e[aS]?a:t[ag][aa]>=5&&u(e.hook)[af](t[ag])?3:r.has(G(e[aS]))?2:0}}async function Ve(game,e,t){const n=[],a=e=>{const n=t&&t[aQ](e)
return n?[n[az],n[an]]:[G(e)]},r=(await B(game,a5+e)).regions||{},o=await Re(game)
m(o.W,r,o.day,o.day)
for(const[e,t]of b(r))for(const r of t)r[6]||n[av]({kind:aE,name:r[0],file:r[7],places:a(e),region:e,tags:x([r[2],r[3]][aH](aA)),hook:r[4],w:(Oe[r[2]]||4)+r[1]/100,role:[r[2],r[3]][ad](Boolean)[aH](aN),faction:r[3]||null})
return await z(game,e,(e,t,r,i)=>{!r||"At sea"===e||o.W[aT].has(G(e))||o.W[bh][t]||n[av]({kind:aU,name:t,file:r,places:a(e),region:e,tags:M(i),hook:i,w:4,role:ft(i[ah](/\.$/,""),50)})}),n}async function Ke(game,e){const t=[]
for(const n of(await ze(game,a9))[aC]("\n")){const a=R[bC](n)
if(!a||!a[2])continue
const r=a[3][aC](aN),o=r[aQ](e=>/ \(.*\)$/[aV](e))||"",i=o[ah](/ \(.*\)$/,""),s=i&&"no fixed home"!==i?e[aQ](i):null
t[av]({kind:aL,name:a[1][bR](),file:a[2],places:s?[s[az],s[an]]:[],tags:M(r[0]+aA+a[1]),hook:a[3],w:5,role:r[0],seas:(/\((.*)\)$/[bC](o)||["",""])[1]})}return t}async function Ye(game,e){const t=u(e||"")
if(!t[af](cg))return e
for(const e of[a7,cl]){const n=await C(game,e,t)
if(n)return n[ap]}return(e=>{const t=String(e||"")[bR](),n=/#[0-9a-f]{6,}$/i[aV](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[aV](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[aV](t)?t[ah](/#[0-9a-f]+$/i,"")[aC]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[ak](1))[aH](aA):e})(t)}async function Ze(game,e,t){const n=e[al]||await I(game)
return{name:n,P:n?t[aQ](n):null}}const Qe=e=>Number[b9](e?.day)?e.day:Number(/\bday\s+(\d+)/i[bC](e?.[cp]||e)?.[1]),Xe=e=>e?.[bT]&&!["Sea",cl,"Battle Map"][af](e[bT])
function et(e){return e?.[b2][af]("sky-island")||["Skypiea","Wano Country","Mary Geoise","Amazon Lily"][af](e?.[aS])?null:b1===e?.sea?/^(North|South|West) Blue$/[aV](e[aS])&&e[aS]:e?.sea}async function tt(game,e){const n=await He(game),{name:a,P:r}=await Ze(game,e,n)
if(!a)return{lines:null,found:null,..._,tell_them:"Send place: a Location."}
const o=r?null:await async function(game,e,t){const n=G(e),a=e=>e&&e[an]!==n&&G(e[ag])!==n,r=await C(game,a7,e)
if(r&&"Sea"===r[bT])return{sea:!0}
if(r){for(const e of[][ao](r[b2]||[],r.aliases||[])){if(Be[e])continue
const n=t[an][G(e)]||t[aQ](e)
if(a(n))return{P:n}}const e=[r[aM],r.notes,r[bD]][ad](Boolean)[aH](aA)[am](),n=e&&t.all[ad](t=>t[ag][aa]>=6&&a(t)&&e[af](t[ag][am]()))[bK]((e,t)=>t[ag][aa]-e[ag][aa]||t.w-e.w)[0]
if(n)return{P:n}}const o=await j(game),i=o&&o.travel||{}
for(const e of[i.to,i.from,o&&o[al]&&o[al][ag]]){const n=e?t[aQ](u(e)[ah](/\s*\([^)]*\)\s*$/,"")):null
if(a(n))return{P:t[an][n[az]]||n,on:!0}}return null}(game,a,n),i=await t(game,!0),s={...i[bm],"Dossier given":u(a)[ak](0,160)}
if(r||o&&!o.sea||i[bm]?.[a$]===s[a$]||await i[a4]({marks:s}),o&&o.sea)return{lines:null,found:null,..._,tell_them:a+" is open sea: no place dossier. Play on."}
if(!r&&!o)return{lines:null,found:null,..._,tell_them:"No dossier here; play on."}
const{out:l,remote:c}=await async function(game,e,t,n){const a=qe(t,e),r=t[an][e[az]]||e,o=e.sea||r.sea,i=Je(t,e),s=o?Ge(await ze(game,bs+o+bu)):[]
let l=[]
for(const e of o?[o]:Y)l=l[ao](await Ve(game,e,t))
const c=await Ke(game,t),{W:f}=await Re(game),p=[e[an],r[an],e[aS],r[aS]][aD](e=>f[aT].has(G(e))),d=(e,t)=>p?[]:e.map(e=>({e,s:10*i(e)+e.w}))[ad](e=>e.s>=20)[bK]((e,t)=>t.s-e.s)[ak](0,t).map(e=>e.e),h=[],m=[],g=(e,t)=>e[ad](e=>e[bZ]===t),y=e=>{e&&h[av](ft(e,160))},b=(e,t)=>m[av]({name:e[ag],file:e[an],type:t})
p||y(e[ag]+aF+[e[b2][aQ](e=>!Be[e]),r!==e?"on "+r[ag]:null,o][ad](Boolean)[aH](aN)+"): "+e.hook)
const k=d(g(s,bj),1)[0]
k&&(y("Storyline: "+k[ag]+aF+(k[b2][0]||"dormant")+"). "+k.hook),b(k,cc))
const $=d(g(l,aE),30),v=$[ad](e=>/^(legend|saga-boss|boss)/[aV](e[a1]))[ak](0,2)
v[aa]&&(y("Strongest here: "+v.map(e=>e[ag]+aF+e[a1]+bo)[aH](aO)+bg),v[a2](e=>b(e,aj)))
const P=d(g(s,bW),2)
P[aa]&&(y("Threads: "+P.map(e=>e[ag]+bF+e.hook)[aH](aA)),P[a2](e=>b(e,cc)))
const S={}
for(const e of $)e[aL]&&(S[e[aL]]=(S[e[aL]]||0)+1)
const I=d(c,3)[ao](w(S)[bK]((e,t)=>S[t]-S[e]).map(e=>c[aQ](t=>t[ag]===e))[ad](Boolean))
I[bV](0,I[aa],...I[ad]((e,t)=>I.indexOf(e)===t)[ak](0,3))
const j=g(s,bU)
I[aa]&&y("Powers: "+I.map(e=>{const t=j[aQ](t=>t[b2][af](e[an])||i(t)&&t[ag][am]()[af](e[ag][aC](aA)[0][am]()))
return e[ag]+aF+e[a1]+(t?"; troops: "+t[ag]:"")+bo})[aH](aO)+bg),I[a2](e=>b(e,aJ))
const x=t=>u(t.hook)[af](e[ag])?1:0,M=$[ad](e=>!v[af](e))[ao](d(g(l,aU),30))[bK]((e,t)=>x(t)-x(e)||t.w-e.w),W=[[]]
let T=8
for(const e of M){const t=e[ag]+aF+ft(e[a1],40)+bo
if(T+t[aa]+2>159){if(2===W[aa])break
W[av]([]),T=12}W[W[aa]-1][av](e),T+=t[aa]+2}const L=(e,t)=>e[aa]?t+e.map(e=>e[ag]+aF+ft(e[a1],40)+bo)[aH](aO)+bg:null
W[0][aa]&&(y(L(W[0],"People: ")),W[0][a2](e=>b(e,aU===e[bZ]?aq:aj)))
const B=L(W[1]||[],"More people: "),A=t.all[ad](t=>t!==e&&(a.here.has(t[an])||t.parent===e[an]))[bK]((e,t)=>(t[b2][aD](e=>Ae[af](e))?1:0)-(e[b2][aD](e=>Ae[af](e))?1:0)||t.w-e.w)[ak](0,5)
A[aa]&&y("Places here: "+A.map(e=>e[ag]+aF+(e[b2][ad](e=>Ae[af](e))[ak](0,2)[aH](aN)||e[b2][aQ](e=>!Be[e]))+bo)[aH](aO)+bg)
const O=t.all[ad](t=>t[az]===e[az]&&t!==e&&!a.here.has(t[an]))[bK]((e,t)=>t.w-e.w)[ak](0,3)
O[aa]&&y("Nearby: "+O.map(e=>e[ag])[aH](aN)+bg),B&&h[aa]<8&&(h[av](ft(B,160)),W[1][a2](e=>b(e,aU===e[bZ]?aq:aj)))
const E=lt(t,e),F=await st(game,e[an]),R=E!==e?await st(game,E[an]):null,z=Array.isArray(n?.Talk)&&n.Talk[aa],H=e=>e[au]("[sea]"),q=n&&Xe(F)&&(z||[F,R][aD](e=>e?.[bq]?.[aD](H)))&&await N(game),U=q?.[al]?.[an],J=a6===U?.[ai]&&U[ac]===F[ab]&&!q.travel&&!n["Voyage underway"],V=e=>!e||J?e:{$referenceId:e[ab],remembered:e[bq]?.[ad](e=>!H(e))},K=ot(V(F),V(R),3)
p&&h.unshift(ft(F?.[bD]||"Read the current Location file.",160))
const Z={lines:h[ak](0,8),...K[aa]?{people_here_remember:K}:{},found:await de(game,m[ak](0,20)),..._,tell_them:p?"The location changed. Confirm who remains before placing anyone.":"The place as it stands: weave these into the scene. Read a file before a person speaks."}
return J&&z&&await async function(game,e,t,n,a,r,o,i){const s=Qe(n.time),l=s+"|"+t[az]
if(!(s>0)||n[aZ][aD](e=>[bQ,"Challenge Meter"][af](e[ag]))||a[b3]===l||!n[ar][aD](e=>e[aI]&&!e.out))return
const c=n[aZ][aQ](e=>b4===e[ag])?.[b$]||[],f=n[ar][aQ](e=>!e[aI]&&!e.out&&!e[cb]&&(!e[b_]||cs===e[b_])&&("Townsfolk"===e.of?.[ag]&&e.of[ac]||e[an]?.[ac]&&(aU===e[an][ai]||r[aD](t=>t[ag]===e[an][ag])))&&!c[aD](t=>t[aG]?.[aD](t=>t.ref?.[ag]===e[ag]||t.ref?.[ag]&&t.ref[ag]===e[an]?.[ag]||t.ref?.[ac]&&t.ref[ac]===e[an]?.[ac])))
if(!f)return
if(f[an]){const e=await C(game,aU===f[an][ai]?aq:aj,f[an]),t=e?.home?.[ac]&&i[af](e.home[ac])
if(!e||e[ab]!==f[an][ac]||D(e)||!r[aD](t=>t[an]===e[bn])&&!t)return}const p=a.Talk[ad](e=>s-e.day<=30),d=p[aR](n=>{const a=e[an][n.spot],r=s-n.day
return a&&r>=0&&(a[az]===t[az]||r>=3&&et(t)&&et(a)===et(t))})
if(d>=0){const[t]=p[bV](d,1)
o.people_say={line:ft(t.line,120),really:t.line},o[bz]+=" Have "+f[ag]+" pass on what they heard from "+e[an][t.spot][ag]+". Pass on people_say.line as hearsay. Keep any extra detail in really private.",a[b3]=l}p[aa]?a.Talk=p:delete a.Talk}(game,t,e,q,n,$[ao](M),Z,[F?.[ab],R?.[ab]][ad](Boolean)),{out:Z,remote:z&&U?.[ac]&&U[ac]!==F[ab]}}(game,o?o.P:r,n,r&&s)
return c||(l[bG]?s[bA]={key:u(a),lines:l[bG]}:delete s[bA],await i[a4]({marks:s}),o&&(l.lines=[ft(a+ck+(o.on?"on ":"part of ")+o.P[ag]+". Its dossier:",160)][ao](l.lines)[ak](0,8))),l}async function nt(game,e){const t=x(e.tag)[ad](e=>e[aa]>1&&!ie.has(e)).map(le),n=e[bZ]||null,a=await He(game),{name:r,P:o}=await Ze(game,e,a),i=Je(a,o),s=o?o.sea||(a[an][o[az]]||o).sea:null,l=e=>!n||n===e,c=async e=>[...l(bU)||l(bW)||l(bj)?Ge(await ze(game,bs+e+bu)):[],...l(aE)||l(aU)?await Ve(game,e,a):[],...l(al)?a.all[ad](t=>t.sea===e):[]].map(t=>({...t,sea:e}))
let f=[...l(aL)?await Ke(game,a):[],...bX===n?Ge(await ze(game,"Index - Lore")):[]]
const p=e=>{const a=e[b2][bL](e=>e[aC]("-")).map(le),r=M(e.hook),o=3*t[ad](t=>a[af](t)||M(e[ag])[af](t))[aa]+t[ad](e=>r[af](e))[aa]
return!o&&t[aa]||n&&e[bZ]!==n?0:o+i(e)+(s&&(e.sea===s||(e.seas||"")[af](s))?1:0)+e.w/3},d=(e,t)=>e.map(e=>({e,s:p(e),f:i(e)}))[ad](e=>e.s>0&&e.f>=t)[bK]((e,t)=>t.s-e.s)[ak](0,5).map(e=>e.e),h=s?[s]:Y
for(const e of h)f=f[ao](await c(e))
let m=o&&bX!==n?d(f,2):[],u=""
if(!m[aa]&&!t[aa])return{found:null,..._,tell_them:n?"No "+n+" at "+(r||"this place")+bg:"Give find a word to search: Run Meet with find {tag: <a word such as doctor or bar>}, or with place and its name for the place's dossier."}
if(m[aa]||(m=d(f,0),u=o&&bX!==n?"Nothing at "+o[ag]+"; best in "+(s||"every sea")+". ":""),!m[aa]&&s){for(const e of Y[ad](e=>e!==s))f=f[ao](await c(e))
m=d(f,0),u="Nothing in "+s+"; best in every sea. "}const g=e=>{const t=a[an][e]
return t?t[ag]:e},w=await de(game,m.map(e=>({kind:e[bZ],name:e[ag],file:e[an],place:e[aS]||(e[aT][aa]?g(e[aT][e[aT][aa]>1?1:0]):e.sea||""),hook:ft(e.hook,90)}))),y=a.all[aQ](t=>se(t[ag])===se(e.tag)),b=" What happened at "+(y?y[ag]:"a place")+": run Meet with place"+(y?' "'+y[ag]+'"':" and its name")+" and read people_here_remember."
return{found:w[aa]?w:null,..._,tell_them:w[aa]?u+w.map(e=>e[ag]+aF+e[bZ]+(e[al]?aN+e[al]:"")+bo)[aH](aO)+". Use the first that fits: read it by its id."+(y?b:""):"Nothing fits "+(e.tag||n)+(r?" near "+r:"")+bg+b}}const at=["place","island","sea","world"]
function rt(e,t,n){const a="["+(at[af](n)?n:al)+"] "+String(t??"")[ah](/\s+/g,aA)[bR]()[ak](0,180),r=(e[bq]||[])[ak](),o=(e[b5]||[])[ak]()
if(r[ao](o)[aD](e=>String(e)[am]()===a[am]()))return null
for(r[av](a);r[aa]>8;)o[av](r.shift())
for(;o[aa]>100;)o[bV](0,2,(o[0]+" | "+o[1])[ak](0,400))
return o[aa]?{remembered:r,remembered_older:o}:{remembered:r}}function ot(e,t,n,a={}){const r=e=>e?(a.all&&e[b5]||[])[ao](e[bq]||[]):[],o=!t||t===e||e&&t[ab]===e[ab],i=e=>Number((/\] Day (\d+)/[bC](e)||[0,0])[1]),s=e=>[al,az,"sea",b6].indexOf((/^\[([a-z]+)\]/[bC](e)||[0,al])[1])
return[...new Set(r(e)[ao](o?[]:r(t)[ad](e=>s(e)>0)))][ad](e=>!a.keep||a.keep(i(e)))[bK]((e,t)=>(s(t)>0)-(s(e)>0)||i(t)-i(e)||s(t)-s(e))[ak](0,n||3).map(e=>e[ah](/^\[[a-z]+\] /,""))}const it='place_saw: Aboard ship use reach "world" only for major public news. Omit local reports.',st=(game,e)=>C(game,a7,e),lt=(e,t)=>e[an][G(t[aS])]||e[an][t[az]]||t,ct=async(game,e)=>{const t=await He(game),n=t[aQ](e[ap]),a=n&&lt(t,n)
return a&&a!==n&&await st(game,a[an])||e},ft=(e,t)=>{const n=String(e??"")[ah](/\s+/g,aA)[bR]()
return n[aa]>t?n[ak](0,t-1).trimEnd()+"…":n},pt=e=>String(e??"")[am]()[ah](/ \(heard of\)$/,"")[ah](/[^a-z0-9]+/g,"-")[ah](/^-+|-+$/g,""),dt=e=>cm+(e.time&&Number[b9](e.time.day)?e.time.day:Number((/\bday\s+(\d+)/i[bC](String(e.time?.[cp]||e.time||""))||[0,1])[1]))+(e[al]&&e[al][ag]?aN+ft(String(e[al][ag])[aC](cg)[0][ah](/:/g,""),30):"")
function ht(e,t){if(!e||!t)return!1
const n=t[ab]||t[ac],a=t[bn]||t.slug,r=t[cu]||t[ai]
if("string"==typeof e){const r=e[aC](cg)[0]
return r===a||r===n||r===t.$id}const o=e[ac]||e[ab]
return n&&o?n===o:e===t||!!a&&(e.slug||e[bn])===a&&(!e[ai]||!r||e[ai]===r)}function mt(e,t){return!(!e||!t)&&(e[aE]?ht(e[aE],t):!!e[ag]&&pt(e[ag])===pt("string"==typeof t?t:t[ap]||t[ag]))}function ut(e,t,n,a,r){const o=(e||[])[ak](),i=a||{},s=e=>{r&&r[av](e)},l=function(e,t,n){let a=e[aR](e=>e&&ht(e[aE],t))
if(a<0&&(a=e[aR](e=>mt(e,t))),a<0&&n){const t=e[ad](e=>e&&!e[aE]&&pt(e[ag])===pt(n))
1===t[aa]&&(a=e.indexOf(t[0]))}return a}(o,t,i[cd]),c=!!(t[ab]||t[ac]||t.slug||t[bn]),f=l<0?{...c?{person:t}:{},status:i[bM]?a8:"active",trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[l]},p=e=>String(e)[am]()
let d=l<0&&(i[bM]||i.met||!c)?1:0
l>=0&&!f[aE]&&c&&(f[aE]=t,d++)
const h=l>=0&&a8===f[b7]&&!i[bM]&&(i.met||(n||[])[aa])
h&&(f[b7]="active",d++)
const m=(l<0||h&&!(f.history||[])[aa])&&/^(Day \d+), ([^:]+): (.*)$/[bC](String((n||[])[0]||""))
m&&(f.history=[ft(m[1]+bF+(/^met them\.?$/[aV](m[3])?"met at "+m[2]+bg:m[3][ah](/\.$/,"")+aF+m[2]+")."),160)])
const u=String(f[ba]||""),g=u[aC](a_)[0]||i[ag]||"",w=i.real?g&&pt(g)!==pt(i.real)?ft(g,50)+a_+ft(i.real,50):ft(i.real,50):u||ft(i[ag]||"",50)
w&&w!==u&&(f[ba]=w,d++)
const y=(f[br]||[])[ak](),b=(f.told||[])[ak](),k=(n||[])[ak]()
for(const e of i.seen||[]){const t=ft(e,60)
if(t&&!y[aD](e=>p(e)===p(t))){if(y[aa]>=16){const e=y[aR](e=>/^move: /[aV](e))
if(e<0&&/^move: /[aV](t)){s(bk+t+" not kept")
continue}s(bk+y[bV](e<0?0:e,1)[0]+" dropped")}y[av](t),d++}}for(const e of i.told||[]){const t=ft(e,160)
t&&!b[aD](e=>p(e)===p(t))&&(b[aa]>=8?s("told holds 8 lasting facts, the most: fact not saved"):(b[av](t),d++))}let $=(f[bN]||[])[ak](),v=(f.older||[])[ak]()
for(const e of k){const t=ft(e,160)
if(t&&!$[ao](v,b)[aD](e=>p(e)===p(t))){for($[av](t),d++;$[aa]>8;)v[av]($.shift())
for(;v[aa]>60;){let e=v[aR]((e,t)=>t+1<v[aa]&&e[aa]+v[t+1][aa]+3<=300)
e<0&&(e=0),v[bV](e,2,ft(v[e]+" | "+v[e+1],300))}}}return d?(f[ag]=t[ap]||t[ag]||f[ag]||i[ag],y[aa]&&(f[br]=y),b[aa]&&(f.told=b),$[aa]&&(f[bN]=$),v[aa]&&(f.older=v),l<0?o[av](f):o[l]=f,o):null}const gt=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
async function wt(game,e,t,n,a){const r=se(t)+(n?"|e":"")
if(a.has(r))return a.get(r)
const o=(e[ar]||[])[aQ](e=>e&&e[an]&&se(e[ag])===se(t)),i=o&&o[an][ai]
let s=null
for(const e of aU===i?[aq]:bl===i?[aj]:n?[aj,aq,"Ego"]:[aj,aq])if(s=await C(game,e,o&&i?o[an]:t),s)break
return a.set(r,s),s}async function yt(game,e){const t=(await r(game,"Scene cast"))?.reveals
if(!t)return e
const{people:n}=await N(game),a={},o=[]
for(const[e,r]of b(t)){if(!n[aD](t=>t[an]?.[ac]===e&&t[ag]===r.now&&!t[cb]))continue
const i=n[aD](t=>t[an]?.[ac]!==e&&se(t[ag])===se(r.was))||y(t)[aD](e=>e!==r&&se(e.was)===se(r.was))
o[av]({...r,clash:i}),i||(a[e]=r.was)}const i=e=>{const t=e&&o[ad](t=>se(t.was)===se(e))
if(!t?.[aa])return e
if(t[aa]>1||t[0].clash)throw new Error(e+" is ambiguous. Use unique current scene names.")
return t[0].now},s=e=>({...e,a:i(e.a),b:i(e.b)}),{disclose:l,scene:c,knows:f}=e
return{...e,former:a,people:e[ar]?.map(i),pairs:e.pairs?.map(s),learners:e.learners?.map(i),heard_of:e.heard_of?.map(i),disclose:l&&{...l,from:i(l.from),to:l.to.map(i),about:i(l.about)},scene:c&&{...c,bonds:c.bonds?.map(s)},knows:f&&{who:i(f.who),about:i(f.about)}}}async function bt(game,e,n,a,o){const{place_saw:i,...s}=e||{},l=$({...s,disclose:n,former:a}),c=await scripts.sceneBonds({by:cn,request:l,public_scene:g(i?.[aa])}),{disclosure:p,saves:d,done:h,bad:m,more:u,place:w,time:y}=c
return o&&(o.limit-=(d||0)+Math.min(3,i?.[aa]||0)),h?(i?.[aa]&&await async function(game,e,n,a,o){const i=e[al]?.[an],s=a6===i?.[ai]?await st(game,i):null,l=[cj,bv][af](i?.[ai])&&e[al][ag],c=n[aD](e=>e?.by_player)&&(await game.playerCharacter())?.$name,p=f(e),d=[],h=[]
let m=l&&(await r(game,cf)||{})
for(const t of n[ak](0,3)){let n=ft(t?.fact,140)
const r=at[af](t?.reach)?t.reach:al
if(!n){o[av]("place_saw: give fact, what happened here.")
continue}if(t.by_player){if(!c){o[av]("place_saw: no player name on record.")
continue}n[au](c+aA)||(n=ft(c+aA+n,140))}if(!s){if(!l||b6!==r){o[av](l?it:"place_saw: the scene's place has no Location file.")
continue}const e=rt(m,cm+p+aN+l+bF+n,r)
e&&(m=e,d[av]({t:n+aF+l+bo,i:[l]})),a[av](l+" (world): "+n)
continue}const i=al===r?s:await ct(game,s),f=rt(i,cm+p+(i===s?"":aN+s[ap])+bF+n,r)
try{f&&await i[a4](f)}catch(e){o[av]("place_saw: this game's Location files cannot hold it yet (Get updates).")
continue}f&&b6===r&&d[av]({t:n+aF+s[ap]+bo,i:[i[bn],s[bn]]}),f&&"sea"===r&&Xe(s)&&Qe(e.time)>0&&h[av]({line:n,spot:s[bn],day:p}),a[av](i[ap]+" remembers ("+r+"): "+n)}if(h[aa]||d[aa]){const e=await t(game,!0),n={...e[bm]}
d[aa]&&(n.News=(n.News||[])[ao](d)),m&&(n[cf]=m),h[aa]&&(n.Talk=(n.Talk||[])[ao](h)[ak](-12)),await e[a4]({marks:n})}}(game,{place:w,time:y},i,h,m),h[aa]||!m[aa]||u||T(m[cr](e=>e===it)?it:"Nothing was written. "+m[aH](aA)+" Run Meet again with scene, fixed."),{...p,written:h[aa]?h:null,not_written:m[aa]?m:null,next_call:null,run_again:u?aw:null,tell_them:(p?p[bz]+aA:"")+(h[aa]?"Written: "+h[aH](aO)+bg:"Nothing new to write.")+(m[aa]?" Not written: "+m[aH](aA):"")+(u?aA+u+" still to write.":"")}):p||c}export default defineScript({description:"Record disclosures, meetings, bonds or scene end. Recall memories (knows), search (find) or list cast. Empty: resume job or record meetings.",beforeNarrationTrigger:"Disclosure, meeting, named arrival or scene end.",afterNarrationTrigger:"People meet, hear of someone or a view changes.",input:{people:{type:"array",optional:true,items:{type:"string"},description:"Who met (default: all here)."},pairs:{type:"array",optional:true,items:{type:"object",properties:{a:{type:"string"},b:{type:"string"}}},description:"Exact pairs who met."},learners:{type:"array",optional:true,items:{type:"string"},description:"Who heard without meeting."},heard_of:{type:"array",optional:true,items:{type:"string"},description:"Names heard of."},extras:{type:"boolean",optional:true,description:"Do First only."},promote:{type:"object",optional:true,description:"Promote/rename extra: {from, name, note}.",properties:{from:{type:"string"},name:{type:"string"},note:{type:"string",optional:true},description:{type:"string",optional:true},speech_manner:{type:"string",optional:true}}},cast:{type:"boolean",optional:true,description:"List named people who belong here."},faction:{type:"string",optional:true,description:"With cast: Faction name."},place:{type:"string",optional:true,description:"Alone: dossier. With cast: other Location."},find:{type:"object",optional:true,properties:{name:{type:"string",optional:true},role:{type:"string",optional:true},tag:{type:"string",optional:true},place:{type:"string",optional:true},kind:{type:"string",optional:true,enum:["person","npc","faction","pack","place","thread","storyline","lore"]}},description:"{place}: dossier. {tag, kind?}: search. {name|role}: person or kind."},disclose:{type:"object",optional:true,description:"Resolve disclosure before narration.",properties:{from:{type:"string",description:"Speaker here."},to:{type:"array",items:{type:"string"},description:"Listeners who hear."},about:{type:"string",optional:true,description:"Default: speaker."},kind:{type:"string",enum:["secret","promise","identity"],description:"Disclosure type."},fact:{type:"string",minLength:1,maxLength:120,description:"One plain sentence."}}},scene:{type:"object",optional:true,description:"Record bonds, public deeds or scene end.",properties:{nothing:{type:"boolean",optional:true,description:"No changes."},live:{type:"boolean",optional:true,description:"Mid-scene bond change."},bonds:{type:"array",optional:true,description:"Changed view in a; brief thoughts; players only if expressed.",items:{type:"object",properties:{a:{type:"string",optional:true,description:"Whose view changed."},b:{type:"string",optional:true,description:"Other person."},change:{type:"string",optional:true,description:'"trust +1"; max 1/scene, first -2..2.'},why:{type:"string",optional:true,description:"Shared event."},current:{type:"string",optional:true,description:"a's thought."},b_current:{type:"string",optional:true,description:"b's thought."},b_change:{type:"string",optional:true,description:'b about a, or "none".'},bond:{type:"string",optional:true,description:"Shared label."},status:{type:"string",optional:true,enum:["active","strained","hostile","distant","ended"],description:"If changed."},established:{type:"boolean",optional:true,description:"Pre-game bond (0..5)."}}}},place_saw:{type:"array",optional:true,description:"Witnessed non-fight deeds.",items:{type:"object",properties:{by_player:{type:"boolean",optional:true,description:"Witnesses can name player; action only in fact."},fact:{type:"string",optional:true,description:"Event (<=100 chars)."},reach:{type:"string",optional:true,enum:["place","island","sea","world"],description:"Ship: world only. Sea: gossip; place/island: local."}}}}}},knows:{type:"object",optional:true,description:"What who knows about about (default: player).",properties:{who:{type:"string",optional:true},about:{type:"string",optional:true}}}},async run(e,{game}){Ee=new Map,Fe=null
const t=e[ar]?.[aa]||e.pairs?.[aa]||e.learners?.[aa]||e.heard_of?.[aa]
if((t||e[cv]||e[cn]||e.knows)&&(e=await yt(game,e)),e[cv]||e[cn]){const n={start:Date.now(),limit:24},a=await bt(game,e[cn],e[cv],e[cd],n)
if(!t)return a
const r=await $t(game,e,n)
return{...a,...r,run_again:a[bB]||r[bB],tell_them:a[bz]+aA+r[bz]}}return e.knows?async function(game,e){const t=await N(game),n=new Map,a=e.who?await wt(game,t,e.who,!1,n):null
a||T("No Character or NPC is called "+(e.who||"(none given)")+". Run Meet again with knows {who: <their name>, about: <whom>}.")
const r=e.about?await wt(game,t,e.about,!0,n):await game.playerCharacter()
r||T("No Character, NPC or Ego is called "+e.about+". Run Meet again with knows {who: "+a[ap]+", about: <whom>}.")
const o=(a[ax]||[])[aQ](e=>mt(e,r))||{},i=gt(a,r)?a[ap]+" knows their own sheet.":function(e,t,n,a={}){const r=(e[ax]||[])[aQ](e=>mt(e,t)),o=e[ap]+" knows about "+t[ap]+bF
if(!r)return o+"nothing: they have not met."
if(a8===r[b7]&&!(r.told||[])[aa]&&!(r[bN]||[])[aa]&&!(r.older||[])[aa])return o+"the name, from hearsay only."
const i=r.history||[],s=!(!r.bond&&!r.current)&&(!i[aa]||i[aD](e=>!/^\s*day\s*\d/i[aV](String(e)))),l=r.bond&&"New acquaintance"!==r.bond?r.bond:"",c=r[br]||[],f=r[bN]||[],p=r.older||[],d=e=>e[ah](/^form: /,"the form ")[ah](/^fruit: /,"the ")[ah](/^[a-z]+: /,""),h=e=>(l||s?[(l||"a bond")+(s?", from before the story: knows them well":"")]:[])[ao](r[ba]?["knows them as "+String(r[ba])[ah](a_,", real name ")]:[])[ao](c[aa]?["has seen: "+c[ad](t=>e||!/^move: /[aV](t)).map(d)[ao](e?[]:c[ad](e=>/^move: /[aV](e))[aa]?[c[ad](e=>/^move: /[aV](e))[aa]+" moves"]:[])[aH](aN)]:[])[ao]((r.told||[]).map(e=>"told "+e)),m=e=>pt((/^Day \d+, ([^:]*): /[bC](e)||[0,""])[1])
if(a.all)return o+(h(!0)[ao](p,f)[aH](aO)||bb)+bg+(s?"":bH)
const u=n||300,g=pt(ft(String(a[al]||"")[aC](cg)[0][ah](/:/g,""),30))
let w=h(!0);(o+w[aH](aO))[aa]>u&&(w=h(!1))
const y=Math.max(0,...f[ao](p).map(e=>Number((/^Day (\d+)/[bC](e)||[0,0])[1]))),b=[]
for(const e of p[ak]().reverse())b[aa]<2&&g&&m(e)===g&&b[av](["Here before: ",e])
if(a.day&&y&&a.day-y>=5)for(const e of p[ak]().reverse())b[aa]<2&&!b[aD](t=>t[1]===e)&&b[av](["Last time: ",e])
let k=(o+w[aH](aO))[aa],$=[],v=[]
const P=e=>k+e[aa]+2<=u,S=f[ak]().reverse()
S[aa]&&($[av](S[0]),k+=S[0][aa]+2)
for(const[e,t]of b){const n=e+t
P(n)&&(v[av](n),k+=n[aa]+2)}for(const e of S[ak](1)){if(!P(e))break
$.unshift(e),k+=e[aa]+2}const N=$[aa]===f[aa]&&!p[aa]
return o+(w[ao]($,v)[aH](aO)||bb)+bg+(s?"":N?bH:" Older memories exist.")}(a,r,0,{all:!0})
let s=null,l=null
if(aU===a[cu])s=a.home&&a6===a.home[ai]?await st(game,a.home):null
else{const e=(await Re(game)).W,t=(e[ar][a[ap]]||[])[9]
s=t?await st(game,t):null,l=n=>{const r=d(e,a[ap],n)
return!r||r===t}}const c=s?ot(s,await ct(game,s),3,{all:!0,keep:l}):[]
return{knows:i,...c[aa]?{home_remembers:c}:{},lasting:[o[ba]?"Knows them as: "+o[ba]:null,(o[br]||[])[aa]?"Has seen: "+o[br][aH](aN):null][ad](Boolean)[ao]((o.told||[]).map(e=>"Told or promised: "+e)),recent:o[bN]||[],long_term:o.older||[],tell_them:i+(c[aa]?" From home, "+s[ap]+", they remember: "+c[aH](aO)+bg:"")+" They recall only that, and their own sheet.",..._}}(game,e.knows):$t(game,e)}})
async function kt(game,e){const t=e[al]?.[ag]
if(t&&!L(e)&&!e.travel&&G(await r(game,a$))!==G(t))return tt(game,{place:t})
T("Nobody new to write. Send place or scene in input as Do First shows, or play on.")}async function $t(game,e,t){let{people:n,pairs:a,learners:c,heard_of:f,cast:p,faction:h,place:m,find:g}=e
if(e.extras)return await V(game),De(game)
if(m=await Ye(game,m),g&&g[al]&&(g={...g,place:await Ye(game,g[al])}),e.promote)return async function(game,e){const t=await N(game),n=(t[ar]||[])[ad](e=>e&&!e[aI]),a=n[aQ](t=>se(t[ag])===se(e.from))
a||T("Nobody called "+e.from+" is in the scene. In it: "+n.map(e=>e[ag])[aH](aN)+bg)
const i=xe(await r(game,aB)),s=!(!a[an]||aU!==a[an][ai]||!(a[an][ac] in i))
a[an]&&!s&&T(a[ag]+" already has a file ("+a[an][ag]+"): play them by it.")
const c=ft(e[ag]||a[ag],60)
let f=await Le(game,c),p=!1
const d=(await r(game,aX))?.[bh]||{}
if((bh===a.out||D(f)||w(d)[aD](e=>[a[ag],c,f?.[ap]][aD](t=>se(e)===se(t))))&&T("That name belongs to someone dead. Give a living extra a different name."),f&&se(f[ap])!==se(a[ag])&&!(f.aliases||[])[aD](e=>se(e)===se(a[ag]))){const e=[f.age?"age "+f.age:"",ft(f.note||f[aM]||"",120)][ad](Boolean)[aH](aN)
T(f[ap]+" is someone else with a file of their own"+(e?aF+e+bo:"")+". Promote "+a[ag]+" with a name no file has, or, if "+a[ag]+" was "+f[ap]+" all along, bring "+f[ap]+" in by the file and remove "+a[ag]+bg)}const h={name:c,...e.note?{note:ft(e.note,160)}:{},...e[aM]?{description:ft(e[aM],600)}:{},...e[cw]?{speech_manner:ft(e[cw],300)}:{}}
if(s&&(!f||f[ab]===a[an][ac])){const e=await S(game,aq).get(a[an])
if(e){const t=[...new P((e.aliases||[])[ao](se(c)!==se(a[ag])?[a[ag]]:[]))][ak](0,5)
await e[a4]({...h,...t[aa]?{aliases:t}:{}}),f=await C(game,aq,e[ab])||e,delete i[e[ab]],await o(game,aB,w(i)[aa]?i:null)}}if(!f){const e=a.of?await C(game,aK,a.of[ac]||a.of[ag]||a.of):null,n=je(t)
f=await S(game,aq).create({note:ft(a.what||c,160),...h,...se(c)!==se(a[ag])?{aliases:[a[ag]]}:{},...n?{home:n}:{},...e?{monster:e}:{}},{folder:bx}),p=!0}const m=l(f),u=L(t)
await Me(game,a,f,m,u)
const g=await game.playerCharacter()
if(g&&!gt(g,f)&&(p||!q(g,f[ap]))){for(const[e,n]of[[g,f],[f,g]]){const a=ut(e[ax]||[],n,[dt(t)+b8],{name:n[ap]})
a&&await e[a4]({relationships:a})}await o(game,b0,null)}return{promoted:{from:a[ag],name:f[ap],id:m,made:p},..._,tell_them:a[ag]+" is now "+f[ap]+aF+(p?"new NPC file ":"file ")+m+bo+(u?"; they fight on as "+a[ag]+" and come in by the file when the fight is over.":", in the scene by the file.")+" In the story nothing changes."}}(game,e.promote)
const y=e=>!!e?.[aa],b=[n,a,c,f][aD](y)
if((g?!m||g[al]:!m||p||h||b)||(g={...g,place:m}),!h||g||b||(p=!0),!(g||p||y(n)||y(a)||y(c)===y(f)))return{added:null,..._,tell_them:"Nothing was written. Run Meet with both learners [who heard] and heard_of [the names]."}
if(g&&await V(game),g&&[al,bX,bW,bj,bU][af](g[bZ]))return al!==g[bZ]||g.tag||!g[ag]&&!g[al]?nt(game,{...g,tag:g.tag||g[ag]||g[a1]}):tt(game,{...g,place:g[al]||g[ag]})
if(g&&(g[ag]||g[a1]))return async function(game,e){if(aL===e[bZ])return async function(game,e){const t=se(e[ag]),n=W(e[a1])
let a=e[al]||await I(game)
const r=a?[se(a),se(K(a))][ad](Boolean):[]
let o=null
for(const[e,t,n]of await U(game,a))r[aD](t=>t===se(e)||n[aD](e=>(aA+t+aA)[af](aA+se(e)+aA)))&&(r[af](se(e))||r[av](se(e)),o=o||t)
const i=[]
for(const e of(await ze(game,a9))[aC]("\n")){const t=R[bC](e)
t&&t[2]&&i[av]({name:t[1][bR](),file:t[2],type:aJ,role:t[3][bR](),text:aA+se(t[3])+aA})}const s=e=>r[aD](t=>e.text[af](aA+t+aA))?2:o&&(e.text[af](aA+se(o)+aA)||e.text[af](" global "))?1:0
let l=[]
if(t&&(l=i[ad](e=>se(e[ag])===t).map(e=>({...e,score:1})),!l[aa])){const e=t[aC](aA)
l=i[ad](t=>{const n=x(t[ag])
return e[cr](e=>n[aD](t=>t===e||ce(t,e)))}).map(e=>({...e,score:s(e)}))}!l[aa]&&n[aa]&&(l=i.map(e=>{const t=M(e[ag]+aA+e.text),a=n[ad](e=>t[af](e))[aa]
return{...e,score:a?3*a+s(e):0,at:s(e)}})[ad](e=>e[bd]>0&&(e.at>0||!a)))
const c=await de(game,l[bK]((e,t)=>t[bd]-e[bd])[ak](0,3).map(({name:e,file:t,type:n,role:a})=>({name:e,file:t,type:n,role:E(a)})))
return{found:c[aa]?c:null,..._,tell_them:c[aa]?"Existing Faction: "+c.map(e=>e[ag]+" (Faction "+e.id+bF+e[a1][ak](0,70)+bo)[aH](aO)+". Use the first that fits: read its file and name it exactly.":"No faction fits: create one only if the story needs a lasting group."}}(game,e)
const t=se(e[ag]),n=W(e[a1])
let a=e[al]||await I(game)
const{sea:i,atPlace:s}=await ue(game,a)
let c=await ge(game,i?[i]:Y)
const f=e=>{const n=e[ad](e=>se(e[ag])===t||se(e[ag][ah](/\s*\([^)]*\)$/,""))===t)
if(n[aa])return n.map(e=>({...e,score:s(e)?2:1}))
const a=t[aC](aA)
return e[ad](e=>{const t=x(e[ag])
return a[cr](e=>t[aD](t=>t===e||ce(t,e)))||t[aa]>1&&t[cr](e=>a[af](e))}).map(e=>({...e,score:s(e)?1:0}))}
let p=[]
if(t){p=f(c),!p[aa]&&i&&(p=f(await ge(game,Y[ad](e=>e!==i))))
const{W:n,day:r}=await Re(game),o=n.minor?.get(t),s=o||w(n[aY])[aQ](e=>se(e)===t)
if(o||s&&aP===d(n,s,r)){const e=o?aq:aj,t=await S(game,e).get(s),n=await N(game),a=e=>e&&(e[ac]?e[ac]===t?.[ab]:e[ag]===s),r=e=>n[aZ]?.[aQ](t=>t[ag]===e)?.[b$][bL](e=>e[aG]||[])||[],i=(e=>new Set((e[aZ]?.[aQ](e=>"Split Party"===e[ag])?.[b$]||[])[bL](e=>e[aG]||[])[ad](e=>!e[b$]?.[aD](e=>"Whereabouts & Task"===e[cp]&&/^with the party/i[aV](e.text||""))).map(e=>String(e.ref?.[ag]||"")[am]())))(n).has(s[am]()),c=t&&(n[ar][aD](e=>a(e[an]))||!i&&r(b4)[aD](e=>a(e.ref)))
if(t)return{found:[{name:s,id:l(t),type:e,role:"Check the current file.",place:c?n[al]?.[ag]||"here":"unconfirmed"}],kind:null,..._,tell_them:c?s+" is already here. Read their file.":s+"’s location is unconfirmed. Check their file and what happened before placing them."}}if(!p[aa])for(const t of[aq,aK]){const n=await C(game,t,e[ag])
if(n){const e=D(n)
p=[{name:n[ap],file:n[bn]||n[ap],type:t,gone:e,role:e?aW:u(n.note||n[aM]||"")[ak](0,120),place:e?"":a||"",score:1}]
break}}p[aD](e=>!e[bP])&&(p=p[ad](e=>!e[bP]))}if(c=c[ad](e=>!e[bP]),!p[aa]&&n[aa]){const e=e=>{const t=M(e[a1]),a=null==e.does?t:M(e.does)
return{...e,score:n.reduce((e,n)=>e+(t[af](n)?a[af](n)?1:.5:0),0)}}
p=c[ad](s).map(e)[ad](e=>e[bd]>=1)
const t=p[aa]?[]:c[ad](e=>e.rove&&!e.out).map(e)[ad](e=>e[bd]>=1&&n[cr](t=>M(e[a1])[af](t))),i=(p[aa]?p:t)[ad](e=>e[an])
if(i[aa]>1||t[aa]){const e=se(a||"")+"|"+n[aH](aA),t=await r(game,cx)||{},s=t.key===e&&t.names||[]
let l=i[ad](e=>!s[af](e[ag]))
const c=!l[aa]
c&&(l=i)
const f=l.map(e=>({x:e,s:e[bd]+1.5*Math.random()}))[bK]((e,t)=>t.s-e.s)[0].x
await o(game,cx,{key:e,names:(c?[]:s)[ao]([f[ag]])[ak](-12)})
const[p]=await de(game,[{name:f[ag],file:f[an],type:f[bT],role:E(f[a1]),place:f[al]}])
if(p)return{found:[p],others_left:l[aa]-1,kind:null,..._,tell_them:p[ag]+aF+p[bT]+aA+p.id+aN+(f.rove?"no fixed post, can be sent here":p[al])+bF+p[a1][ak](0,80)+"). You judge the fit: bring them in by that id, or run Meet with the same find for another ("+(l[aa]-1)+" not offered yet)."}}}const h=await N(game),m=!e[a1]&&t&&!p[aa]&&ae(t)>=0,g=m?e[ag]:e[a1],y=u(g||"")[bR](),b=(h[ar]||[])[aD](e=>e&&!e[aI]&&!e[an]&&!e.of&&se(e[ag])===se(y))
if(!p[aa]&&y&&(!t||m)&&!b&&!ee(y)){const e=await game.playerCharacter(),t=se(u(a||"")[aC](cg)[0]),n=ae(se(y)),r=new P((h[ar]||[]).map(e=>se(e[ag]))),o=t=>!(r.has(se(t[ag]))||e&&q(e,t[ag][ah](/\s*\([^)]*\)$/,""))),i=c[ad](e=>e[an]&&s(e)&&!e.out&&!te.has(e.rank)&&!oe[aV](se(e[a1]))&&o(e)).map(e=>({...e,score:(t&&(aA+se(e[a1])+aA)[af](aA+t+aA)?4:0)+(n>=0&&ae(se(e[a1]))===n?2:0)+(aq===e[bT]?1:0)}))[bK]((e,t)=>t[bd]-e[bd]||e[ag].localeCompare(t[ag]))
if(i[aa]){const e=i[0],t=ft(e[a1][ah](/\.$/,""),90),n=await S(game,aq===e[bT]?aq:aj).get(e[an]),a=l(n),r=n?n.dream?"Their dream: "+n.dream:n[bO]?"They hold dear: "+n[bO]:u(n[aM]||"")[aC](/(?<=\.)\s+/)[ak](1)[ad](e=>!re[aV](e)).pop()||"":""
return{found:[{name:e[ag],id:a,type:e[bT],role:t,place:e[al]}],kind:null,..._,tell_them:e[ag]+" is here: "+t+". Keep them as they are. Bring the story to them: what they know or what happened to them leads to what you needed the "+ft(y,40)+" for. Set their id "+a+bg+(r?aA+ft(r,140):"")}}}const k=await de(game,($=p[ad](e=>e[an]),$[bK]((e,t)=>t[bd]-e[bd])[ak](0,3)).map(({name:e,file:t,type:n,role:a,place:r})=>({name:e,file:t,type:n,role:E(a),place:r})))
var $
if(k[aa])return{found:k,kind:null,..._,tell_them:p[0][bP]?bI+k.map(e=>e[ag]+aF+e[bT]+aA+e.id+") is gone from the story.")[aH](aA)+" Play on without them.":"Canon match: "+k.map(e=>e[ag]+aF+e[bT]+aA+e.id+aN+e[al]+bF+e[a1][ak](0,60)+bo)[aH](aO)+". Use the first that fits: read it by that id and bring them in by it (set their id)."}
const v=u(e[ag]||e[a1]||"")[bR](),j=v[ah](/\s+\d+$/,""),T=new P(w((await Re(game)).W[bh]||{}).map(se)),B=e=>({found:null,kind:null,..._,tell_them:bI+e+" is gone from the story. Play on without them."})
if(v&&(T.has(se(v))||T.has(se(j))))return B(v)
const A=v?(h[ar]||[])[aQ](e=>e&&!e[aI]&&!e[an]&&!e.of&&se(e[ag])===se(v)):null,O=await ve(game,{...e,side:A?A[b_]:e[b_]},a)
if(Ie.has(O[ag])&&a3!==(A?A[b_]:e[b_])&&!ee(v,A?A.what:e[ag]?e[a1]:"")){if(A){const t=await Te(game,h,A[ag],A.what||e[a1]||A[ag],await C(game,aK,O[an]),T,xe(await r(game,aB)),a)
if(t[bh])return t.drop&&await We(game,[],[t.drop]),B(A[ag])
if(t[an]){t.made&&await We(game,[[t[an][ab],t.key]])
const e=l(t[an]),n=L(h)
return await Me(game,A,t[an],e,n),{found:[{name:t[an][ap],id:e,type:aq,role:t[an].note||"",place:a||""}],kind:null,..._,tell_them:bc+A[ag]+" is now an NPC ("+e+(n?"; swaps in after the fight).":", done).")}}}return{found:null,kind:null,create_npc:!0,..._,tell_them:"No canon person fits: create a new NPC file in /Rpg-layer/NPCs/ (name, note, home) and bring them in by that file."}}const F=await C(game,aK,O[an])
return A&&await Ce(game,[{p:A,of:F||O[ag]}]),{found:null,kind:{name:O[ag],id:l(F),level:O[bw]},..._,tell_them:bc+(v||"they")+(A?" stays an extra, one "+O[ag]+" (done).":" is an extra: bring them in with of set to "+O[ag]+bg)+" When they matter later: Meet with promote."}}(game,g)
if(g&&g.tag)return nt(game,g)
if(g)return tt(game,g)
if(p)return async function(game,e,t){const n=await N(game),a=new P((n[ar]||[]).map(e=>G(e[ag]))),o=new P(w((await r(game,aX))?.[bh]||{}).map(G)),i=[],s=new P,l=[],c=e=>{e&&!i[aD](t=>t.$id===e.$id)&&i[aa]<3&&i[av](e)}
if(e){const t=await S(game,aJ).get(e)
t||T("No Faction called "+e+bg),c(t)}const f=(n[ar]||[])[ad](e=>!e[aI]&&e[an]&&bl===e[an][ai])[ak](0,4),p=(f[aa]?await A(game,aj,f.map(e=>e[an])):[])[ad](Boolean).map(e=>e[co]||(e.factionTies||[])[0])[ad](Boolean)
if(p[aa])for(const e of await A(game,aJ,p))c(e)
const d=(e,t,n,r)=>{const i=e&&(e.slug||u(e)[aC](cg)[0])
i&&!s.has(i)&&(s.add(i),a.has(i)||a.has(G(t))||o.has(i)||r&&!/^(available|active)?$/i[aV](u(r))||l[av]({file:i,type:{npc:aq,monster:aK}[e[ai]]||aj,role:t||null,from:n}))}
for(const e of i){const t=e.boss&&(e.roster||[])[aQ](t=>t&&t[bY]&&(t[bY][ac]||t[bY].slug)&&(t[bY][ac]===e.boss[ac]||t[bY].slug===e.boss.slug))
e.boss&&d(e.boss,t?.codename,e[ap],t?.[b7])
for(const t of e.roster||[])d(t[bY],t.codename,e[ap],t[b7])}let h=null
try{h=t?await S(game,a7).get(t):await game.currentLocation()}catch(e){h=null}for(const e of h&&h.frequentNPCs||[])d(e,"",h[ap],null)
const m=(await de(game,l[ak](0,12)))[ad](e=>![a,o][aD](t=>t.has(G(e[ag]))))
return{cast:m,sources:i.map(e=>e[ap])[ao](h&&(h.frequentNPCs||[])[aa]?[h[ap]]:[]),..._,tell_them:m[aa]?"Existing people who belong here: "+m.map(e=>{const t=[e[a1],e.rank&&"rank now: "+e.rank][ad](Boolean)[aH](aO)
return e[ag]+(t&&aF+t+bo)})[aH](aN)+". Introduce one of them: read their file by its id first. Invent someone new only if none of them fits.":"No existing named person is listed for this scene"+(i[aa]?"":" (no Faction found: give faction)")+". Use research() for a canon character who fits; if none, run Meet with find {role, place}: it names the kind of extra to bring in."}}(game,h,m)
const k=t?.start||Date.now()
let $=await N(game),v=null,B=0,z=O($)[aa]
if(!t&&!L($)&&z){await V(game)
const e=await De(game,2)
v=e.settled,B=e.more||0,$=await N(game)}const J=[n,a,c][aD](y),Z=J?null:await i(game,"Scene")
if(Z){const e=await yt(game,{scene:Z}),t=await bt(game,e[cn],null,e[cd])
return!t[bB]&&await i(game,bf)&&(t[bB]=aw),t}const Q=J?null:await i(game,bf)
Q&&(e=await yt(game,Q.input),({people:n,pairs:a,learners:c,heard_of:f}=e))
const X=($[ar]||[])[ad](e=>!e.of&&!e[cb]&&(e[an]||e[aI]))
J||Q||(n=X.map(e=>e[ag]))
const ne=Q?Q.done:[],ie=t?Date.now()-k>2e3?0:t.limit:24,le=n||[],fe=(a||[])[ad](e=>e?.a&&e.b&&G(e.a)!==G(e.b)),pe=c||[],he=f||[],me=!J&&!Q&&z===O($)[aa],we=X.map(e=>u(e[an]?.[ac]||e[ag])[ak](-6))[bK]()[aH](),ye=(me||Q?.crowd===we)&&we
if(me&&(le[aa]<2||await r(game,cy)===we))return kt(game,$)
const be=(v?" Given a home (done; a story name is fine): "+v[aH](aO)+bg:"")+F(B)
if(le[aa]<2&&!fe[aa]&&(!pe[aa]||!he[aa]))return{added:null,tell_them:"Nobody new met."+be,..._}
const ke=[],$e=e=>{let t=ke[aQ](t=>G(t.who)===G(e))
return t||(t={who:u(e),entries:[]},ke[av](t)),t},Pe=(e,t,n)=>{const a=e[aG][aQ](e=>G(e[ag])===G(t))
a?a[bM]&&=n:G(t)!==G(e.who)&&e[aG][av]({name:u(t),heard:n})}
for(const e of le){const t=$e(e)
for(const e of le)Pe(t,e,!1)}for(const e of fe)Pe($e(e.a),e.b,!1),Pe($e(e.b),e.a,!1)
for(const e of pe){const t=$e(e)
for(const e of he)t[aG][aD](t=>G(t[ag])===G(e))||Pe(t,e,!0)}const Se=ne.map(G),Ne=ke[ad](e=>!Se[af](G(e.who))),_e=await j(game),Be=_e?.[aZ]?.[aQ](e=>b4===e[ag]),Ae=new P([...(_e?.[ar]||[])[ad](e=>e[aI]).map(e=>G(e[ag])),...(Be?.[b$]||[])[ad](e=>cz===e[bZ]&&bJ!==e[cp])[bL](e=>(e[aG]||[]).map(e=>G(e.ref?.[ag]||"")))]),Oe=[],Ee=[],Fe=[]
let Ge=[],He=0,qe=0
for(;Ge[aa]<Ne[aa]&&Ge[aa]<ie;){const t=Date.now(),n=Ne[ak](Ge[aa],Math.min(ie,Ge[aa]+Math.min(4,1+(99/Ne[0][aG][aa]|0)))),a=e=>(_e?.[ar]||[])[aQ](t=>t[an]&&G(t[ag])===G(e)),r=(await A(game,aj,n.map(e=>a(e.who)?.[an]||e.who)))[ak]()
for(let e=0;e<n[aa];e++)if(!r[e]){const t=a(n[e].who)
r[e]=await C(game,aq,t?t[an]:n[e].who)}Ge=Ge[ao](n)
for(let t=0;t<n[aa];t++){const o=r[t],{who:i,entries:s}=n[t]
if(!o){Fe[av](i)
continue}const l=[],c=[],f=_e?.[ar][aD](e=>e[an]?.[ac]===o[ab])
let p=null
for(const t of s){const n=a(t[ag])
if(G(t[ag])===G(o[ap])||n?.[an][ac]===o[ab]||e[cd]?.[o[ab]]===t[ag])continue
const r=!t[bM]&&f&&[bl,aU][af](n?.[an][ai])?n:null,i=r?(p||o[ax]||[])[aQ](e=>mt(e,r[an])):H(p||o[ax],t[ag]),s=a8===i?.[b7]
if(i&&(t[bM]||!s&&(!r||i[aE])))continue
const d=r?r[an]:bS==typeof i?.[aE]&&i[aE]?i[aE]:{$name:t[ag]},h=ut(p||o[ax]||[],d,r?[dt(_e)+b8]:[],{name:r?r[ag]:t[ag],heard:t[bM],met:!t[bM],former:e[cd]?.[r?.[an][ac]]})
h&&(p=h,s?l[av](r?r[ag]:t[ag]):c[av](t[bM]?t[ag]+" (heard of)":r?r[ag]:t[ag]))}!Ae.has(G(o[ap]))&&[...c,...l][aD](e=>!/ \(heard of\)$/i[aV](e)&&Ae.has(G(e)))&&Oe[av](o),p&&(await o[a4]({relationships:p}),qe+=c[aa]+l[aa],Ee[av](o[ap]+(c[aa]?" adds "+c[aH](aN):"")+(l[aa]?(c[aa]?";":"")+" now has met "+l[aH](aN):"")))}if(He=Math.max(He,Date.now()-t),qe>49||Date.now()-k+He>2e3)break}const Ue=Ne[ak](Ge[aa]),Je=e=>e[aa]?e:null,Ve=[]
try{const e=Be?.[b$][aQ](e=>cz===e[bZ]&&bJ===e[cp])?.[aG]?.[0]?.ref,t=e=>e[co]||(e.factionTies||[])[0]||e[aL],n=Oe[ad](t),a=e&&n[aa]?await C(game,aJ,e[ac]||e[ag]):null
if(a){const e=await A(game,aJ,n.map(t))
n[a2]((t,n)=>{const r=e[n],o=r&&r[ab]!==a[ab]&&(r.relations||[])[aQ](e=>e[aL]?.[ac]===a[ab])
o&&![cs,"unaware"][af](o.stance)&&Ve[av](t[ap]+aF+r[ap]+"): "+o.stance+" toward the crew"+(o.note?" - "+o.note:""))})}}catch(e){}const Ke=ne[ao](Ge.map(e=>e.who))
return Ue[aa]?await s(game,bf,{input:{people:n,pairs:a,learners:c,heard_of:f},done:Ke,crowd:ye}):(await s(game,bf,null),Q&&ye&&await o(game,cy,ye)),qe&&await o(game,b0,null),!me||Ee[aa]||Ue[aa]?{added:Je(Ee),run_again:Ue[aa]?aw:null,next_call:null,no_file:Je(Fe),first_impressions:Je(Ve),tell_them:(Ee[aa]?Ee[aH](aO)+bg:Ue[aa]?"Nothing yet.":"Nobody new.")+(Ve[aa]?" First impressions: "+Ve[aH](aO)+bg:"")+be}:kt(game,$)}
