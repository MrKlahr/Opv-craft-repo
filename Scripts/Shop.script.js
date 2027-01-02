// $craft {"referenceId":"01a1e341-6daf-7010-a0d6-1fbb1e0d9565","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="$name",ad="filter",af="includes",ag="referenceId",ah="faction",ai="toLowerCase",aj="Lost ships",ak="New ships",al=". Nothing was changed.",am="resource_beri",an="quantity",ao="replace",ap="stringify",aq="The crew purse holds ",ar="current_location",au="Sail voyage",av="ship",aw="pool_amount",ax="Character",ay="ship_type",az="amount",aA="slice",aB="captain",aC=" Ship Rations into ",aD="split",aE="update",aF="'s stores: ",aG="place",aH=" ",aI="No Ship called ",aJ="price",aK="resource_stash",aL="join",aM="primaryFaction",aN=" paid from their own Beri. ",aO="inventory",aP=" has ",aQ="Shop",aR="trader",aS="Ship Rations",aT="entries",aU="the crew's ship already",aV="find",aW="trackers",aX="named-blade",aY=" The crew still sails ",aZ="equipped",a$="wealth",a_="round",a0=" Nothing was changed.",a1="accessories",a2="sail",a3="Beri",a4="Course & Destination",a5="some",a6="Ship pins",a7=" Beri.",a8=".",a9="crew",ba="resolve_purse",bb="push",bc=" is ",bd=" The crew sails ",bf="Index - Places 1",bg="Index - Places 2",bh="name",bi="who",bj=" Beri",bk="pool",bl="value",bm="new_ship",bn="The crew sails ",bo="fileTypeSlug",bp=", ",bq="Player faction",br="set up already",bs="label",bt="fields",bu="Pending berth",bv="Index - Items",bw="test",bx=" again with ",bz="marks",bA=" or ",bB="shop",bC="unique",bD="; ",bE="water",bF="none",bG="Leaves port",bH="startsWith",bI=": ",bJ=" and ",bK=" Beri and ",bL=" waits at ",bM="values",bN="character",bO="Sail plan",bP="concat",bQ="signature",bR="sell",bS="take",bT="The Stash",bU="price_factor",bV="stance",bW=", Water +",bX="treasury_closed",bY=". ",bZ="toLocaleString",b$="sold",b_=" to ",b0="load",b1="worn",b2="item",b3=" has no ",b4=", Ammo +",b5="records",b6="On Ship",b7="$fileTypeSlug",b8="isPlayer",b9="offhand",ca="#3a2414",cb="text-sm"
const e={food:300,water:100,ammo:1e3},t=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],a=e=>{const a=(e=>String(e||"")[ai]()[ao](/dress[\s-]*rosa/g,"dressrosa")[ao](/fish[\s-]*man/g,"fish-man"))(e),n=t[aV](([e])=>a[af](e))
return n?n[1]:null},n=e=>{const t=String(e||"").trim(),a=/#[0-9a-f]{6,}$/i[bw](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bw](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bw](t)?t[ao](/#[0-9a-f]+$/i,"")[aD]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[aA](1))[aL](aH):e}
async function i(game,e,t,a,n,i){const r=t?await game.files(e).get(t):null
if(r)return r
const o=e[ai]()[ao](/ /g,"-"),s=e=>String(e||"")[ai]()[aD](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e[ab]>2),l=((await game.currentState.get()).people||[])[ad](e=>e.file&&e.file[bo]===o).map(e=>e[bh]),h=t&&ax===e?await game.files("NPC").get(t):null,c=h?[]:t?l[ad](e=>{const a=s(t),n=s(e),[i,r]=a[ab]<n[ab]?[a,n]:[n,a]
return i[ab]>0&&i.every(e=>r[af](e))}):l,p=1===c[ab]?c[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+a8+(h?aH+h[ac]+" has an NPC file and no Character sheet: "+a+" needs a Character sheet."+(i?"":" Leave "+h[ac]+" out."):p?" Run "+a+bx+n+bI+p+a8:"")+(!h&&l[ab]>(p?1:0)?" Here with a sheet: "+l[aL](bp)+a8:"")+(i?aH+i:h||p?"":" Give "+n+" the exact name of a "+e+" sheet, or leave it out."))}const r=e=>b5===e.kind&&"Vessel"===e[bs],o=e=>e[aW][aV](e=>b6===e[bh]),s=e=>e?.[bt]?.[aV](r)?.[aT]||[],l=e=>[av,"ship-compartment"][af](e[aG]?.file?.[bo]),h=(e,t)=>{const a=s(e)
return a[aV](e=>e.ref?.[ag]===t[aa])||a[aV](e=>!e.ref?.[ag]&&[t[ac],t.$slug][a5](t=>String(t)[ai]()===String(e.ref?.[bh])[ai]()))},c=(e,t)=>e.map(e=>{const a=r(e)&&(h({fields:[e]},t)||{fields:[{kind:"text",label:"Condition",text:t.condition||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[bh]?a.ref:{fileTypeSlug:av,name:t[ac],referenceId:t[aa]}}]}:e}),p=async(game,e)=>{const t=e[aG]?.file
return l(e)?av===t[bo]?t:(await game.files("Ship Compartment").get(t))?.ship:null},u=async(game,e,t)=>{const a=await p(game,e),n=a&&await game.files("Ship").get(a)
return t?.[n?.[aa]]?"":n?.[ac]||""},w=(e,t)=>!!e?.[ag]&&e[ag]===(t?.[aa]||t?.[ag])
async function f(game,e){const t=e[aW][aV](e=>"Party"===e[bh])?.[bt][aV](e=>bq===e[bs])?.[aT]?.[0]?.ref,a=await game.playerCharacter(),n=t&&await game.files("Faction").get(t[ag]||t[bh])
return Object.assign(e=>w(e[aB],a)||w(e[ah],t?n:a?.[aM]),{r:t,pf:n,pc:a})}const d=async(game,e)=>{const t=await _(game),a=t?.[bz]?.[aj]||{},n=t?.jobs?.[au]?.[av]||await u(game,e,a),i=s(o(e)).map(e=>e.ref?.[ag]?e.ref:e.ref?.[bh])[ad](Boolean)
if(n||!i[0])return n
const r=[...new Map((await game.files("Ship").getMany(i)).map(e=>e&&!a[e[aa]]&&[e[aa],e]).filter(Boolean))[bM]()],l=r[1]?r[ad](await f(game,e)):r
return 1==l[ab]?l[0][ac]:""},m=async(game,e,t)=>{const a=[t.pf,t.pc?.[aM]][ad](Boolean),n=async e=>e?await game.files("Faction").get(e):null
if(!e?.[ah]||e[aB]&&w(e[aB],t.pc))return!1
const i=await n(e[ah]),r=e=>a[a5](t=>w(e,t))
if(r(e[ah]))return!!i?.[bX]&&!w(i.boss,t.pc)
if(r(i?.part_of))return!0
for(const t of a)if(w((await n(t))?.part_of,e[ah]))return!0
return!1}
function g(e,t,a,n,i){const r=bx+(i||av),o=String(a||"")[aD]("|")
return(t?aI+t+a8:a?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+aH+(a?"Run "+e+r+bI+(o[1]?"the player's pick of "+o[aL](bA):a)+a8:n?"Run "+e+r+" left out.":"Run Shop with new_ship: name, ship_type, port and crew true. Then run "+e+r+": <its name>.")}const y={food:"Food",water:"Water",ammo:"Cannon Ammo"},b=e=>{const t=e?.supplies||{},a={}
for(const e in y)a[e]=Math.max(0,Math.floor(t[e]||0))
return a}
async function S(game,e,t,a,n){const i=b(e),r={},o={}
for(const e in i)r[e]=Math.max(0,i[e]+Math.floor(t[e]||0)),o[e]=i[e]-r[e]
return await e[aE]({...n,supplies:{...e.supplies,...r}}),a&&await((game,e,t,a)=>{const{name:n,...i}=e
return h(e,a)&&game.currentState.update({trackers:{"On Ship":{...i,fields:c(t,a)}}})})(game,a,((e,t)=>e.map(e=>{const a="count"===e.kind&&Object.keys(y)[aV](a=>y[a]===e[bs]&&null!=t[a])
return a?{...e,value:t[a]}:e}))(a[bt],r),e),{...r,took:o}}const $="Script Memory",_=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),k=(game,e)=>(async(game,e,t)=>{const a=await _(game,!1),n=a&&a[bz]&&a[bz][t]
return null==n?null:JSON.parse(JSON[ap](n))})(game,0,e),v=(game,e,t)=>async function(game,e,t,a){const n=await _(game,!0),i={...n&&n[bz]||{}}
if(null==a||""===a){if(!(t in i))return
delete i[t]}else i[t]=a
await n[aE]({[e]:i})}(game,bz,e,t)
async function N(game,e,t,a,n){const i=(e,t)=>{if(a)return{ship:null,faction:null,refused:e,...t}
throw new Error(e)},r={trackers:e&&e[aW]||[]},o=async()=>n||(n=await f(game,r)),s=t||await d(game,r)
if(!s){const e=(await j(game,r,await o())).mine,t=[]
for(const a of e)I(a,n)&&t[bb](await x(game,a[ah],n.pc))
const a=1===new Set(t.map(e=>e[ah]?.[aa])[ad](Boolean)).size&&t[aV](e=>e[ah])
return{ship:null,faction:a?a[ah]:null}}const l=await game.files("Ship").get(s)
if(!l){const e=t?(await j(game,r,await o())).said:""
return i(g(aQ,s,e),{no_ship:e})}await o()
const h=await x(game,l[ah],n.pc)
return h.missing?i(l[ac]+"'s recorded owner is missing, so the crew purse can't be used. Tell the player the deal can't be made now, then play the scene. Nothing was changed."):I(l,n)?h.member?{ship:null,faction:null,member:h.member,aboard:l[ac],guest:l}:{ship:l,faction:h[ah]||null}:n(l)?{ship:l,faction:null}:{ship:null,faction:null,...l[ah]||l[aB]?{guest:l}:{},...l[ah]||l[aB]?{}:{nobody:l}}}const I=(e,t)=>t.r?w(e[ah],t.pf):t(e)
async function x(game,e,t){const a=e&&(e[aa]?e:await game.files("Faction").get(e))
return a?a[bX]&&!w(a.boss,t)?{member:a[ac]}:{faction:a}:{missing:!!e}}async function j(game,e,t){const a=await _(game),n=a?.[bz]?.[aj]||{},i=s(o(e)).map(e=>e.ref?.[ag]?e.ref:e.ref?.[bh])[ad](Boolean),r=[...i,...a?.[bz]?.[ak]?.[a9]||[],a?.jobs?.[au]?.[av],await u(game,e,n)][ad](Boolean),l=r[0]?await game.files("Ship").getMany(r):[],h=new Map
l.forEach((e,t)=>{!e||n[e[aa]]||h.has(e[aa])||h.set(e[aa],[e,t<i[ab]])})
const c=[...h[bM]()],p=c.map(e=>e[0])[ad](t)
return{mine:p,said:(p[0]?p:c[ad](e=>e[1]).map(e=>e[0])).map(e=>e[ac])[aL]("|")}}async function E(game,e,t){const a=s(o(e)).map(e=>e.ref)[ad](e=>e?.[ag])
if(!a[0])return
const n=await k(game,ak)||{},i=n[a9]||[],r=(await game.files("Ship").getMany(a)).filter(e=>e&&t(e)&&!i[a5](t=>t[ag]===e[aa]))
r[0]&&await v(game,ak,{...n,crew:await C(game,t,i,r.map(e=>M(e,av)))})}async function C(game,e,t,a){if(!t[0])return a[aA](-20)
const n=await k(game,aj)||{},i=await game.files("Ship").getMany(t)
return[...t[ad]((t,r)=>i[r]&&!n[i[r][aa]]&&e(i[r])&&!a[a5](e=>e[ag]===t[ag])),...a][aA](-20)}const R=async(game,e,t)=>s(o(e))[ab]>1&&await d(game,{trackers:e[aW]})!==t[ac]?null:((e,t)=>{const a=o(e)
return!a||!h(a,t)&&s(a)[a5](e=>e.ref?.[bh])?null:a})(e,t)
async function T(game,e,t){const a=async()=>{const e=await game.currentState.get()
return(await j(game,e,await f(game,e))).mine.map(e=>e[ac])},n=e&&(await k(game,aj))?.[e[aa]]?.how
if(n){const t=await a()
return e[ac]+bc+n+bY+(t[0]?"The crew also has "+t[aL](bJ)+": give ship "+t[aL](bA)+a8:"The crew has no other ship. Tell the player, then play the scene.")}const i=await k(game,ak)||{},r=i.asked||{}
for(const e of t?[String(t).trim()[ai]()]:Object.keys(r)){const t=r[e]
if(!t||!t[2])continue
const n=await game.files("Ship").get(t[0])
if(n?null==(i.done||{})[n[aa]]:!(await a())[ab])return t[0]+" is not set up yet. Run Shop with new_ship: "+JSON[ap](t[2])+a8}return""}const B=e=>e[ac]+" is nobody's ship. If she is the crew's now, run Shop with new_ship: "+JSON[ap]({name:e[ac],ship_type:e[ay]||"Sloop",port:e[ar]||"<where she is>",crew:!0,from_owner:!0})+". Then run Shop again. Otherwise tell the player only gear can be bought, then play the scene. Nothing was changed.",L={Dinghy:[4,2],Rowboat:[3,4],Raft:[3,4],Cutter:[9,20],Sloop:[6,20],Caravel:[8,40],Brigantine:[7,60],Barque:[9,175],Galleon:[7,300],Frigate:[8,300],Warship:[6,850],"Man O' War":[5,4500],Airship:[6,400],Submarine:[6,1500],Ironclad:[7,500],"Snail Ship":[5,5e3]},M=(e,t)=>e?{slug:e.$slug,referenceId:e[aa],fileTypeSlug:t}:null
async function O(game,e){const t=await x(game,e.r?e.pf:e.pc?.[aM],e.pc)
return{faction:M(t[ah],ah),captain:M(e.pc,bN),purse:t[ah]}}const q=(e,t,a=e[aV](e=>(e?.[a$]?.[az]||0)>=t))=>a?a[ac]+aP+Q(a[a$][az])+" Beri of their own. If the player wants to put the missing "+Q(t)+' in the purse, run Shop with pool: ["'+a[ac]+'"], pool_amount: '+t+", then the same call again. If not, play the scene. Nothing was changed.":D
function P(e,t,a,n,i){const r=e?.[am]||0,o=t?.[a$]?.[az]||0,s=t?.[ac]||"The buyer"
if(e&&r>=a)return e
if(o>=a)return null
throw new Error((e?aq+Q(r)+bK:"")+s+aP+Q(o)+" Beri; "+n+" costs "+Q(a)+bY+(e?q([t,i],a-r):D))}async function F(game,e,t,a){const n=(await j(game,e,t)).mine[a5](e=>e[aa]!==a?.[aa])
return{owns:n,kitty:n||!t.pf?null:(await x(game,t.pf,t.pc))[ah]||null}}async function A(game,{due:e,ashore:t,port:a,lost:n}){const i=await _(game)
if(!i)return
const r={...i.jobs},s={...i[bz]},l=r[au],c=JSON[ap]([r,s]),p=n&&n[aa],u=!n||l?.[av]===n[ac]
let w=!1
if(a&&l&&await((await game.files("Ship").get(l[av]))?.update({current_location:a})),u){delete r[au]
for(const t of["Voyage underway","Sailing card",...e||n?["Landfall due"]:[]])delete s[t]}if(n){r[bO]?.input?.[av]===n[ac]&&(delete r[bO],w=!0),s[bu]?.vesselId===p&&delete s[bu],s[bG]?.[av]?.[ag]===p&&delete s[bG]
const e=s[a6]?.[p]
if(e){const t={...s[a6]}
if(delete t[p],s[a6]=t,e.sea)try{await((await game.files("Location").get(e.map))?.updateMap({pins:{[e.id]:null}}))}catch(e){}}}c!==JSON[ap]([r,s])&&await i[aE]({jobs:JSON.parse(JSON[ap](r)),marks:JSON.parse(JSON[ap](s))})
const d=await game.currentState.get(),m=o(d),g=w?{"Sail confirmation":null}:{}
if(m&&(n?l?u:h(m,n):l&&!d.travel)){const{name:e,...t}=m,a={"Course & Destination":"In port","Voyage & ETA":"Moored"}
g[b6]={...t,fields:m[bt].map(e=>a[e[bs]]?{...e,text:a[e[bs]]}:"Crew & Stations"===e[bs]?{...e,entries:[]}:e)}}if(Object.keys(g)[ab]&&await game.currentState.update({trackers:g}),t&&l){const e=await game.files("Ship").get(l[av])
e&&(e[ah]||e[aB])&&!(await f(game,d))(e)&&await scripts.sailPlan({by:a2,ship:"",on_ship:!0})}}const W=e=>aH+String(n(e)||"")[ai]()[ao](/[^\p{L}\p{M}\p{N}]+/gu,aH).trim()+aH,J=(e,t,n,i)=>!e.travel&&(W(t).trim()?[e[aG]?.[bh],i||null!=a(e[aG]?.[bh])?"":n][a5](e=>W(e)[af](W(t))):!i),z=async(game,e)=>{const t=await p(game,e)
return t?(await game.files("Ship").get(t))?.current_location:l(e)?"":k(game,"Known place")},D="Tell the player they can't afford it, then play the scene. Money comes only from play. Nothing was changed."
async function H(game,e,t,a,n){const i=(e=>{const t=e[aA](0,20),a=e[aA](20)[ad](e=>e&&e.key&&bB!==e.key)[aA](0,40)
return t[bP](a)})([n,...t.resource_ledger||[]])
await t[aE]({...a,resource_ledger:i})}const G=["common","uncommon","rare"],U=e=>e<=4?0:e<=8?1:2,V=e=>/['’]s\b/[bw](String(e||"")),K=e=>V(e[ac])||"ego"===e[b7]||(e.keywords||[])[a5](e=>bC===e||aX===e),Q=e=>Math[a_](e)[bZ]("en-US")
async function X(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return String(t&&t.content||"")[aD]("\n")[ad](e=>e[bH]("- ")).map(e=>e[aA](2)[aD](" | "))}const Y=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Z=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),ee=e=>Y(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),te=[[3e8,4,"a Vice Admiral's task force, or hunters of a Warlord's class"],[1e8,3,"a Marine Rear Admiral's squadron, or a famous bounty-hunter crew"],[5e7,2,"a Marine captain's warship, or a bounty-hunter crew"],[1e7,1,"bounty hunters working alone"]],ae=["a wanted poster recognised at the last port","a Den Den Mushi report from a ship that passed them","a dock hand who sold their heading","the paper's story of their last fight","a Marine lookout who logged their sails","an informant paid in the last town"]
function ne(e,t,a){if(/^\s*continue[.!]*\s*$/i[bw](e))return!0
if(/\b(?:wait|stop|halt|drop (?:the )?anchor|turn (?:back|around))\b/i[bw](e))return!1
const n=e=>e[ai]()[ao](/['’]/g,"")[ao](/[^\p{L}\d]+/gu,aH).trim(),i=e=>[...new Set(e.flatMap(e=>{const t=n(e[bh])[aD](aH)
return[t[aL](aH),t[0],t.at(-1)]}))][ad](Boolean)[aL]("|")||"-",r=e=>"(?:"+e+"|"+i(a[ad](e=>!e[b8]))+")",o="(?:"+r("ok|okay|alright|aye|yes|right|now|and|then|so|everyone|everybody|men|crew|captain|lads|please|lets|let us|we|i")+"(?: |$))*",s=new RegExp("^"+o+"(?:(?:keep|continue)(?: on)? sailing|(?:continue|carry on|press on|go on) (?:with |on )?(?:the|our) (?:voyage|course|journey)|sail on|(?:keep|stay)(?: her| us| the ship)?(?: steady)? on course|(?:hold|keep|stay)(?: to)?(?: our| the| her| this)? course|full (?:sail|speed)(?: ahead)?|onwards?)(?: (?:for|to|towards?) (?!now$)(.+?))?(?: "+r("now|then|please|men|crew|captain|everyone|lads")+")*$"),l=new RegExp("^"+o+"$"),h=e=>{const a=(e[ao](/\.{2,}/g,"…").match(/[^.!?\n]+[.!?]*/g)||[])[aV](e=>n(e)&&!l[bw](n(e)))||"",i=!a[af]("?")&&s.exec(n(a))
return!!i&&(!i[1]||(n(t)+aH)[bH](i[1][ao](/^the /,"")+aH))},c=i(a[ad](e=>e[b8])),p=i(a[ad](e=>!e[b8])),u=new RegExp("^(?:i|"+c+") (?:(?!(?:"+p+"|hear|see|watch|let|never|not|dont)(?: |$))\\S+ )*?(?:say|shout|call|yell|order|tell|add|cry|bark|roar|answer|reply)s?(?: (?:out|back|to|at|over|the|my|crew|men|everyone|them|him|her|"+p+"))*$"),w=new RegExp("^(?:i|"+c+")(?: (?!hear|see|watch)|$)")
let f=0,d=""
for(const t of e.matchAll(/["“]([^"”]+)["”]/g)){const a=e[aA](f,t.index),i=n(a[aD](/[.!?\n]/).at(-1)),r=n(e[aA](t.index+t[0][ab])[aD](/[.!?\n"“,]/)[0]),o=d&&!/[.!?\n]/[bw](a)?d+aH+t[1]:t[1]
if(h(o)&&(u[bw](i)||!i&&(w[bw](r)||!r&&!n(e[aA](0,t.index)))))return!0
f=t.index+t[0][ab],d=/,\s*$/[bw](o)?o:""}return!/["“]/[bw](e[aD](/[.!?\n]/)[0])&&h(e)}export default defineScript({description:"Every purchase, sale, payment and price lookup (price). The crew purse pays what it covers whole, else the character's own Beri: Food, Water and Ammo; Ship Rations from a pack into the ship (load); gear from a trader or a port, sold at half; Stash gear to a crew member; crew Beri pooled into the purse; pay for a meal, room, fare, bribe or tip; a ship gained (new_ship) or lost (lost_ship).",beforeNarrationTrigger:"The crew asks a price, buys, sells or pays, loads rations, gets or loses a ship, shares Stash gear or pools Beri.",visibility:"player",input:{pay:{type:"object",optional:true,properties:{amount:{type:"integer",minimum:1},for:{type:"string"},to:{type:"string",optional:true}},description:"Pay Beri: amount, for (a meal, room, fare, bribe, tip), to (optional: the Character who gets it). Run it alone."},resolve_purse:{type:"boolean",optional:true,description:"Look up the crew purse for Loot, Ship Project or World Update. Changes nothing."},crew_ship:{type:"boolean",optional:true,description:"For Sail: the ship the crew sails; with ship, whether she is theirs."},pursuers:{type:"object",optional:true,properties:{top:{type:"integer"},who:{type:"string"},at:{type:"string"}},description:"Leave out. Sail asks."},sail_words:{type:"string",optional:true,description:"Leave out. Sail Plan asks."},voyage_end:{type:"object",optional:true,properties:{due:{type:"boolean",optional:true},ashore:{type:"boolean",optional:true},port:{type:"string",optional:true}},description:"For Sail: close the voyage. Never run it yourself."},lost_ship:{type:"object",optional:true,properties:{name:{type:"string"},how:{type:"string",enum:["wrecked","sunk","sold","taken"]},to:{type:"string",optional:true},price:{type:"integer",optional:true,minimum:1}},description:"The crew loses a ship. how sold also covers given away. to: new owner (sold or taken). price: a sale's. Run alone."},new_ship:{type:"object",optional:true,properties:{name:{type:"string"},ship_type:{type:"string",enum:["Dinghy","Rowboat","Raft","Cutter","Sloop","Caravel","Brigantine","Barque","Galleon","Frigate","Warship","Man O' War","Airship","Submarine","Ironclad","Snail Ship"]},port:{type:"string"},crew:{type:"boolean"},price:{type:"integer",optional:true,minimum:0},from_owner:{type:"boolean",optional:true,description:"true: her owner sold or gave her to the crew, she is their prize, or they have her back after losing her."},distinct:{type:"boolean",optional:true,description:"true: a new ship, not the listed ship with a near name."},sail:{type:"boolean",optional:true,description:"true: the crew sails another ship and the player chooses to sail her now."}},description:"A ship to get or switch to: name, ship_type, port, crew (true: theirs), price (0 if given; a price: the crew buys her)."},trader:{type:"string",optional:true,description:"The shopkeeper selling or buying, by Character name. Their inventory is the stock; bought gear leaves it."},who:{type:"string",optional:true,description:"Who gets bought or taken gear, sells gear, or pays when the purse can't. Leave out to use the Stash."},buy:{type:"array",optional:true,items:{type:"string"},description:"Equipment to buy, by exact name; repeat a name to buy two."},sell:{type:"array",optional:true,items:{type:"string"},description:"Equipment to sell, by exact name, from who's inventory or the Stash."},take:{type:"array",optional:true,items:{type:"string"},description:"Equipment to move from the Stash to who."},pool:{type:"array",optional:true,items:{type:"string"},description:"Crew members whose own Beri go into the crew purse."},pool_amount:{type:"integer",optional:true,minimum:1,description:"Beri each one puts in. Leave out only when they give everything."},price:{type:"string",optional:true,description:"What a thing or service costs: one or two words, e.g. meal, inn, passage. Run it alone. Changes nothing."},food:{type:"integer",optional:true,minimum:0,description:"Food to buy into the ship's stores (1 feeds one person for a day)."},water:{type:"integer",optional:true,minimum:0,description:"Water to buy into the ship's stores (1 for one person for a day)."},ammo:{type:"integer",optional:true,minimum:0,description:"Cannon Ammo to buy into the ship's stores."},load:{type:"integer",optional:true,minimum:1,description:"Ship Rations already in the pack to put into the ship's stores: how many. Run it alone."},price_factor:{type:"number",optional:true,minimum:.5,maximum:4,description:"Purchases only, a price set in play: 1.5 for a greedy merchant, 0.8 after a bargain. Default 1."},place:{type:"string",optional:true,description:"The port, by name. Leave out to use the current place."},ship:{type:"string",optional:true,description:"The Ship whose stores fill: the crew's, or one they serve on. Leave out for the ship they sail."},browse:{type:"object",optional:true,properties:{place:{type:"string",optional:true},max_price:{type:"integer",optional:true,minimum:1},tag:{type:"string",optional:true}},description:"Change nothing; list up to 8 items a port here sells: {place?, max_price?, tag?}, e.g. tag sword."}},async run(t,{game}){if(t[aJ]){if(Object[aT](t)[a5](([e,t])=>![aJ,aG,bi,aR][af](e)&&t&&!(Array.isArray(t)&&!t[ab])))throw new Error("Run Shop with price alone, then the rest in a second Shop run. Nothing was changed.")
return async function(game,t){const a=e=>String(e||"")[ai]()[ao](/['’]/g,"")[aD](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e&&!/^(a|an|the|of|for|to|in|and|or|my|some|with|buy|price|cost|how|much|town)$/[bw](e)).map(e=>e[ab]>2?e[ao](/s$/,""):e),n=[...new Set(a(t))],i=(e,t,i,r=0)=>{const o=a(e),s=a(t)
return{say:i,price:r,name:e,all:n[ab]?n.every(e=>o[af](e))?2:n.every(e=>o[af](e)||s[af](e))?1:0:0,score:n.reduce((e,t)=>e+(o[af](t)?3:s[af](t)?1:0),0)}},r=(await X(game,"Script Data - Prices"))[ad](e=>6===e[ab]).map(([e,t,a,n,r,o])=>Object.assign(i(e,o,e+bI+Q(a)+bj+("each"===r?"":aH+r)+" ("+Q(t)+" in a poor place, "+Q(n)+" in a rich one)."),{boat:L[e]?1:0,wage:/\bwage\b/[bw](o)})),o=(await X(game,bv)).map(e=>{const t=String(e[1]||"")[ao](/ \[[^\]]*\]$/,""),a=String(e[3]||"")[aD](aH),n=Number(e[6])||0
return n>0&&G[a5](e=>a[af](e))&&!V(t)&&![bC,aX,bQ][a5](e=>a[af](e))?i(t,a[aL](aH),t+bI+Q(n)+a7,n):null})[ad](Boolean),s=Math.max(...r[bP](o).map(e=>e.all),0),l=(e,t)=>e[ad](e=>s?e.all===s:e.score).sort((e,t)=>t.score-e.score||e[aJ]-t[aJ])[aA](0,t),h=l(r,4),c=l(o,3),p=h[bP](c).map(e=>e.say),u=e=>e.map(e=>e[bh])[aL](bp),w=h[ad](e=>!e.boat&&!e.wage),f=h[ad](e=>e.wage),d=h[ad](e=>e.boat),m=[w[ab]&&"Pay for "+u(w)+" with Shop pay.",f[ab]&&"When the crew hires someone, run Shop pay. When the crew earns it, run Loot with source job and beri.",d[ab]&&"Buy "+u(d)+" with Shop new_ship and its price.",c[ab]&&"Buy "+u(c)+" with Shop buy."][ad](Boolean),g=Object.keys(e)[ad](e=>n[af](e)).map(t=>t+aH+Q(e[t])+bj)
return g[ab]&&p[bb]("Ship stores: "+g[aL](bp)+" (Shop "+Object.keys(e)[ad](e=>n[af](e))[aL](bp)+")."),{tell_them:p[ab]?p[aL](aH)+(m[ab]?aH+m[aL](aH):""):"Not on the list. Set a price as in Japan today: 1 Beri is 1 yen. Tell the player. When they agree, run Shop with pay, or new_ship for a ship.",run_again:null,next_call:null}}(game,t[aJ])}if(t[aw]&&!t[bk]?.[ab])throw new Error("Run Shop again with pool: [<the names who put it in>] and the same pool_amount. Nothing was changed.")
const r=await game.currentState.get()
if(Object[bM](t).every(e=>null==e)){const e=await async function(game){const e=Object[bM]((await k(game,ak))?.asked||{})[ad](e=>e[1]===(game.currentTurn??0)).reverse()
for(const t of e)if(await game.files("Ship").get(t[0]))return t[2]
return e[0]?.[2]||null}(game)
e&&(t={new_ship:e})}if(t.crew_ship&&t[av]){const e=await game.files("Ship").get(t[av]),a=await f(game,r)
return await E(game,r,a),{ship:e?e[ac]:"",theirs:!!e&&a(e),stop:await T(game,e,e?e[ac]:t[av])}}if(t.crew_ship){const{mine:e,said:t}=await j(game,r,await f(game,r)),a=await d(game,r),n=a&&await game.files("Ship").get(a),i=n&&(n[ah]||n[aB])&&!e[a5](e=>e[ac]===a),o=i&&await z(game,r),s=i?e[ad](e=>J(r,e[ar],o)):[]
return{ship:a,ships:t,stores:i&&[await d(game,{trackers:r[aW]}),1===s[ab]&&s[0][ac]][aV](e=>e&&e!==a)||a}}if(t.pursuers)return async function(game,{top:e,who:t,at:a}){const n=te[aV](([t])=>e>=t)
if(!n)return{}
const i=await game.roll("1d6",{reason:"Pursuers on "+t+"'s "+Math[a_](e/1e6)+"M bounty (they come on "+n[1]+" or less)"})
if((i.total??i[bl])>n[1])return{}
const r=ae[Math.floor(Math.random()*ae[ab])]
return{pursuit:{bounty:t+" ("+e[bZ]("en-US")+" Beri)",who:n[2],lead:r,at:a},tell:"Pursuers: "+n[2]+" reach "+a+" on "+t+"'s trail, led by "+r+". Field them from existing Characters or Monster templates. They arrive during the stay, not at the dock."}}(game,t.pursuers)
if(t.sail_words)return{order:ne((await game.messages()).at(-1)?.text||"",t.sail_words,(await game.currentState.get()).people)}
if(t.voyage_end)return await A(game,t.voyage_end),{}
if(t.lost_ship)return async function(game,e,t,a){const n=String(t[bh]||"").trim(),i=await game.files("Ship").get(n)
if(!i){const t=(await j(game,e,a)).said
throw new Error(t?aI+n+". Run Shop again with lost_ship and name: "+t[aD]("|")[aL](bA)+al:n+" has no Ship file, so no ship record changes. Play the loss in the scene.")}const r=await k(game,aj)||{},s=r[i[aa]],l=b$===t.how||"taken"===t.how
if(s&&("wrecked"!==s.how||!l))return{ship:i[ac],tell_them:i[ac]+bc+s.how+" already. Nothing was changed."}
const c=(await _(game))?.jobs?.[au],u=c?.[av]===i[ac]||!!h(o(e),i),f=c?c[av]===i[ac]:u,d=w(await p(game,e),i)
if(!a(i)&&!u)throw new Error(i[ac]+" is not the crew's ship. Nothing was changed. Play the scene.")
const m=String(t.to||"").trim(),g=b$===t.how&&t[aJ]||0
if(l&&!m)throw new Error("Run Shop again with the same lost_ship and to: the new owner's name. Nothing was changed.")
if(g&&!a(i))throw new Error(i[ac]+" is not the crew's to sell. Run Shop again with the same lost_ship and price left out. Nothing was changed.")
const y=l?await game.files("Faction").get(m)||await game.files("Character").get(m):null
let b=""
if(g){const t=I(i,a)?(await x(game,i[ah],a.pc))[ah]:null,n=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
if(t)await H(0,0,t,{resource_beri:(t[am]||0)+g},{day:n?Number(n[1]):null,key:bB,beri:g,entry:("Sold "+i[ac]+b_+m)[aA](0,300)})
else if(a.pc){const e=a.pc[a$]||{amount:0,debt:0,currency:a3}
await a.pc[aE]({wealth:{...e,amount:(e[az]||0)+g}})}b=aH+Q(g)+" Beri go "+(t?"into the crew purse.":"to "+a.pc?.[ac]+a8)}const S=await k(game,ak)||{},$=(S[a9]||[])[ad](e=>e[ag]!==i[aa]),N=y&&ah===y[b7]
await i[aE](l?{faction:N?M(y,ah):null,captain:y&&!N?M(y,bN):null}:{condition:"Poor"}),(S[a9]||[])[ab]!==$[ab]&&await v(game,ak,{...S,crew:$})
const E=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
await v(game,aj,{...r,[i[aa]]:{how:t.how,day:E?Number(E[1]):null}})
const C=(await j(game,e,a)).mine[ad](e=>e[aa]!==i[aa])
await A(game,{lost:i})
let R=i[ac]+bc+t.how+(m&&l?b_+(y?y[ac]:m):"")+a8+b+(c?.[av]===i[ac]?" Her voyage is over.":""),T=!1
if(f){const t=await z(game,e),a=C[ad](a=>J(e,a[ar],t,c?.started))
T=a[ab]>1,await scripts.sailPlan({by:a2,ship:1===a[ab]?a[0][ac]:"",on_ship:!0}),R+=1===a[ab]?bd+a[0][ac]+" now.":T?aH+a.map(e=>e[ac])[aL](bJ)+" lie here. Ask the player which to sail. Then run Sail with plan true and ship.":C[ab]?aH+C.map(e=>e[ac]+bL+(e[ar]||"a place not on record"))[aL](bD)+a8:" The crew has no ship to sail.",T||(R+=" The On Ship tracker is up to date: leave it.")}return{ship:i[ac],tell_them:R+(!T&&(d||f&&b$!==t.how)?" Set place to where the crew ends up.":"")}}(game,r,t.lost_ship,await f(game,r))
let l=null,c=null
if(t[bm]){if(t.pay)throw new Error("new_ship takes its own price. Run Shop again with the same new_ship"+(t[bm][aJ]?"":", price: <what she costs> in it,")+" and pay left out. Nothing was changed.")
const e=e=>e[aL](bp)[ao](/, (?=[^,]*$)/,bJ),a=["food",bE,"ammo",b0][ad](e=>t[e]),n=[e(["buy",bR,bS,bk][ad](e=>t[e]?.[ab])),bm,e(a)][ad](Boolean)
if(n[ab]>1)throw new Error("Run Shop with "+n[0]+" on its own first, then "+n[aA](1)[aL](", then ")+al)
if(c=await f(game,r),l=await async function(game,e,t,a){t[aJ]>0&&(t={...t,crew:!0})
const n=String(t[bh]).trim(),i=n[ai](),r=game.currentTurn??0
await E(game,e,a)
const l=async(t,n,i,r)=>{if(a.r&&t&&(t[am]||0)>=i)return t
const{owns:o,kitty:s}=await F(game,e,a,n)
return P(o||a.r?s||t:null,a.pc,i,r)},c=await k(game,ak)||{},p=c.asked||{},u=c.done||{},w=c.named||{},f=await game.files("Ship").get(n)||w[i]&&await game.files("Ship").get(w[i])
if(!f){if(p[i]?.[1]===r)throw new Error(aI+n+" yet. Run Shop again with new_ship and name: the name in create()'s answer.")
const e=!t.distinct&&await async function(game,e){const t=e=>String(e)[ai]()[ao](/[^\p{L}\p{M}\p{N}]+/gu,aH)[aD](aH)[ad](e=>e&&!["the","a","an","of",av][af](e)),a=t(e)
for(const e of a[0]?await game.files("Lore").getMany([bf,bg]):[])for(const n of String(e&&e.content||"")[aD]("\n")){const e=n[aD](" | "),i="- place"===e[0]&&/\bship\b/[bw](e[3]||"")&&e[1][ao](/ \[[^\]]*\]$/,"")
if(i&&a.every(e=>t(i)[af](e)))return i}return""}(game,n)
if(e)return{ship:"",run_again:e+" has a Ship file. If she is meant, run Shop again with new_ship and name: "+e+". For a new ship, run Shop again with the same new_ship and distinct: true.",tell_them:""}
t[a9]&&t[aJ]>0&&await l((await O(game,a)).purse,null,t[aJ],n)
const{[i]:o,...s}=p
return await v(game,ak,{...c,asked:{...s,[i]:[n,r,t]}}),{ship:n,next_call:"create("+JSON[ap]({description:"Name: "+n+". A Ship, a "+t[ay]+". Top-down deck plan of the ship alone at sea, open water on all sides, 2 m square grid, water transport."})+")",run_again:o?"If create() made her under another name, run Shop again with new_ship and that name. Otherwise send next_call again.":"Send next_call exactly as it is written. Then run Shop again with the same new_ship.",tell_them:""}}const d=p[i]?i:null==u[f[aa]]?Object.keys(p)[aV](e=>String(f.description||"")[bH]("Name: "+p[e][0]+". A Ship,")):null,g=d&&(r-p[d][1]<=1||!f[ah]&&!f[aB])?d:null,y=a(f),$=!!g||!f[ay],N=e=>f[ac]+bc+e+al
if(d&&!g&&y&&!$){const{[d]:e,...t}=p
await v(game,ak,{...c,asked:t,done:{...u,[f[aa]]:r}})}const j=await _(game),R={...j?.[bz]?.[aj]},T=R[f[aa]],B=!!(T&&t[a9]&&t.from_owner)
if(T&&t[a9]&&!B)throw new Error(N(T.how)+" If the crew has her back, run Shop again with the same new_ship and from_owner: true.")
const q=j?.jobs?.[au],A=s(o(e)).map(e=>e.ref)[ad](e=>e?.[bh]),W=(A[0]?await game.files("Ship").getMany(A.map(e=>e[ag]?e:e[bh])):[])[aV](e=>e&&!R[e[aa]]),D=!W||q?.[av]!==W[ac]&&await m(game,W,a)?void 0:W[ac],H=e=>f[ac]+bL+e+a8+(D?aY+D+a8:""),G=async t=>q?{ship:f[ac],tell_them:bn+q[av]+" until this voyage ends. "+N(t)}:h(o(e),f)||J(e,f[ar],await z(game,e))?(await scripts.sailPlan({by:a2,ship:f[ac],on_ship:!0}),{ship:f[ac],tell_them:bn+f[ac]+" now."}):{ship:f[ac],tell_them:H(f[ar])},U=t=>!D||q||h(o(e),f)?"":aY+D+". If the player chooses to sail "+t+" now, run Shop again with the same new_ship and sail: true."
if(!B&&null!=u[f[aa]]&&(!t[a9]||y))return t[a9]&&t[a2]?G(br):{ship:f[ac],tell_them:N(br)+(t[a9]?U(f[ac]):"")}
if(!B&&y&&!$)return t[a9]&&t[a2]?G(aU):{ship:f[ac],tell_them:N(aU)+U(f[ac])}
if((f[ah]||f[aB])&&!g&&!y&&(!t[a9]||!t.from_owner)){const e=f[ah]&&await game.files("Faction").get(f[ah])||f[aB]&&await game.files("Character").get(f[aB]),a=e?e[ac]+(/s$/[bw](e[ac])?"'":"'s"):"another crew's"
if(!t[a9])return{ship:f[ac],tell_them:N(a+" ship")}
throw new Error(N(a+" ship")+" When "+(e?e[ac]:"her owner")+" sells or gives her, or the crew took her as a prize, run Shop again with the same new_ship and from_owner: true. Otherwise tell the player she is not theirs to take, then play the scene.")}const V=Object.keys(L).indexOf(t[ay]),K=!t[a9]||y&&!g?null:await O(game,a),Q=t[a9]&&(K||B)&&t[aJ]||0,X=Q?await l(K?K.purse:I(f,a)?(await x(game,f[ah],a.pc))[ah]:null,f,Q,f[ac]):null,Y=$&&await game.files("Ship Hull Profile").get(V<6?"Small Hull":V<10?"Medium Hull":"Large Hull"),Z=t[a9]&&!q&&(!D||t[a2]&&J(e,t.port,await z(game,e)))
B&&(delete R[f[aa]],await v(game,aj,Object.keys(R)[ab]?R:null))
const ee=b(f)
await S(game,f,$?{food:-ee.food,water:-ee[bE],ammo:-ee.ammo}:{},null,{current_location:t.port,...$?{heading:"",destination:"",currentState:"",ship_type:t[ay],base_speed:L[t[ay]][0],capacity:L[t[ay]][1],hull:80,condition:"Good",hull_profile:M(Y,"ship-hull-profile")}:{},...B?{hull:80,condition:"Good"}:{},...K?{faction:K[ah],captain:K[aB]}:g&&!t[a9]?{faction:null,captain:null}:{}}),Z&&await scripts.sailPlan({by:a2,ship:f[ac],on_ship:!0})
const te={...p},ae=M(f,av)
return d&&delete te[d],await v(game,ak,{asked:te,done:{...u,[f[aa]]:r},named:{...w,[i]:ae,...g?{[g]:ae}:{}},crew:await C(game,a,(c[a9]||[])[ad](e=>e[ag]!==ae[ag]),t[a9]?[ae]:[])}),{ship:f[ac],price:Q,purse:X,tell_them:f[ac]+(t[a9]?" is the crew's ship":" is a "+($?t[ay]:f[ay]))+", at "+t.port+a8+(t[a9]&&q?bd+q[av]+" until this voyage ends.":""),next:!t[a9]||Z?"":t[a2]&&D&&!q&&!h(o(e),f)?aH+H(t.port):U(f[ac])}}(game,r,t[bm],c),!l[aJ]){const{next:e,purse:t,...a}=l
return{...a,tell_them:a.tell_them+(e||"")}}t={pay:{amount:l[aJ],for:l[av]},ship:l[av]}}if(t.browse){const e=o(r),i=e&&e[bt][aV](e=>a4===e[bs])
let s=[n(t.browse[aG]),r&&r[aG]&&r[aG][bh],i&&i.text].map(a)[aV](e=>null!=e)
if(null==s){const e=await game.playerCharacter()
s=e&&e.level||10}return async function(game,e,t,a){const i=e=>X(game,e),r=e=>String(e||"")[ai]().normalize("NFD")[ao](/[\u0300-\u036f]/g,"")[ao](/['’"]/g,"")[ao](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ao](/^-|-$/g,""),o=n(e[aG])||t&&t[aG]&&t[aG][bh]||""
let s=r(o)
const l=(await i(bf))[bP](await i(bg)).map(e=>({c:e,m:/^(.*) \[([^\]]*)\]$/.exec(e[1]||"")}))[ad](e=>e.m),h=l[aV](e=>e.m[2]===r(o)||r(e.m[1])===r(o))||l[aV](e=>String(e.c[6]||"")[aD](";").map(r)[af](r(o)))
h&&(s=(h.c[2]||"")[aD](";")[0]||h.m[2])
const c=U(a),p=String(e.tag||"")[ai]()[aD](/[^a-z0-9-]+/)[ad](e=>e[ab]>2),u=(await i(bv)).map(t=>{const a=/^(.*) \[([^\]]*)\]$/.exec(t[1]||""),n=String(t[3]||"")[aD](aH),i=t[2]?t[2][aD](";"):[],r=Number(t[6])||0,o=G[aV](e=>n[af](e))
if(!a||!o||G.indexOf(o)>c||!(r>0)||V(a[1])||n[af](bC)||n[af](aX)||n[af](bQ))return null
if(e.max_price&&r>e.max_price)return null
const l=p[ad](e=>n[a5](t=>t[aD]("-")[af](e))||String(t[4])[ai]()[af](e))[ab]
return p[ab]&&!l?null:{name:a[1],price:r,rarity:o,local:i[af](s),kind:n[0]+(n[af](b1)?"-worn":""),score:2*l+(i[af](s)?3:i[ab]?-1:0)+Number(t[5])/3}})[ad](Boolean),w=p[ab]?u.sort((e,t)=>t.score-e.score)[aA](0,8):function(e){const t=new Map
for(const a of e[aA]().sort((e,t)=>t.local-e.local||e[aJ]-t[aJ]||(e[bh]<t[bh]?-1:1)))t.has(a.kind)||t.set(a.kind,[]),t.get(a.kind)[bb](a)
const a=[...t[bM]()],n=[]
for(let e=0;n[ab]<8&&a[a5](e=>e[ab]);e++){const t=a[e%a[ab]]
t[ab]&&n[bb](t.shift())}return n}(u)
return{for_sale:w[ab]?w.map(({name:e,price:t,rarity:a,local:n})=>({name:e,price:t,rarity:a,local:n})):null,tell_them:w[ab]?"For sale here (pace "+a+"): "+w.map(e=>e[bh]+aH+Q(e[aJ])+bj+(e.local?" (local)":""))[aL](bD)+". To buy: Run Shop with buy: [<names>]."+(p[ab]?"":" For one kind of goods: Run Shop with browse: {tag: <word>}."):"Nothing fits for sale here.",next_call:null,run_again:null}}(game,t.browse,r,s)}let{ship:y,faction:$,refused:W,no_ship:Y,member:Z,aboard:ee,nobody:ie,guest:re}=await N(game,r,t[av],t[ba],c)
if(t[ba])return{faction_id:$?$.$id:null,...W?{refused:W}:{},...null!=Y?{no_ship:Y}:{}}
const oe=t.food||t[bE]||t.ammo||t[b0],se=!l&&!t.pay&&!t[ba]&&(oe||t.buy?.[af](aS))
if(se&&!y&&!re&&!ie&&!t[av]){const e=await u(game,r,await k(game,aj)),t=e?await N(game,r,e,!0,c):{}
t[av]?({ship:y,faction:$}=t):({guest:re,member:Z,aboard:ee,nobody:ie}=t)}const le=se&&!!re&&await m(game,re,c||=await f(game,r))
if(se&&re&&!le&&t[av]){const{mine:e}=await j(game,r,c)
if(e[ab]&&oe)throw new Error(re[ac]+" is not the crew's. Run Shop again with ship: "+e.map(e=>e[ac])[aL](bA)+al)
e[ab]||(y=re)}le&&(y=re),re&&y===re&&($=null)
const he=l||$||y||Z?null:(await F(game,r,c||(c=await f(game,r)))).kitty
l&&($=l.purse)
const ce=async()=>{y!==re||!le||s(o(r))[ab]||await u(game,r,await k(game,aj))!==y[ac]||(await j(game,r,c)).mine[a5](e=>e[ac]!==y[ac])||await scripts.sailPlan({by:a2,ship:y[ac],on_ship:!0})}
if(t[b0])return async function(game,e,t,a,n,r,o){if(Object[aT](t)[a5](([e,t])=>![b0,av,bi][af](e)&&t&&!(Array.isArray(t)&&!t[ab])))throw new Error("Run load on its own, then the rest in a second Shop run. Nothing was changed.")
if(!a)throw new Error(n?B(n):"No ship to load. Run Shop again with the same load and ship: <the crew's, or one they serve on>. With neither, play the scene. Nothing was changed.")
const s=await T(game,a,a[ac])
if(s)throw new Error(s+a0)
const l=t[bi]?await i(game,ax,t[bi],aQ,bi,"Leave who out for the player's character."):await game.playerCharacter(),h=await game.files("Equipment").get("Ship Rations"),c=e=>(e||[]).map(e=>({...e})),p=e=>w(e[b2],h),u=c(l?.[aO]),f=c(r?.[aK])
let d=t[b0]
for(const e of[u,f])for(const t of e)if(p(t)){const e=Math.min(d,t[an]||0)
t[an]-=e,d-=e}const m=t[b0]-d
if(!m)throw new Error((l?l[ac]:bT)+' has no Ship Rations in the pack. If the crew\'s Stash holds some, run Shop with take: ["Ship Rations"] and who, then load. Otherwise run Shop with buy: ["Ship Rations"], or play the scene. Nothing was changed.')
const g=e=>e[ad](e=>(e[an]||0)>0)
l&&await l[aE]({inventory:g(u)}),f[a5](p)&&await r[aE]({resource_stash:g(f).map(e=>({item:e[b2],quantity:e[an]}))}),await o()
const y=await S(game,a,{food:7*m,water:7*m},await R(game,await game.currentState.get(),a))
return{ship:a[ac],tell_them:m+aC+a[ac]+"'s stores"+(d?" (all there are)":"")+": Food "+y.food+", Water "+y[bE]+". Play on."}}(game,0,t,y,ie,$,ce)
if(t.pay){const e=Math[a_](Number(t.pay[az])||0),a=String(t.pay.for||"").trim()[aA](0,80)
if(!(e>0&&a))throw new Error("Run Shop again with pay: {amount: <Beri above 0>, for: <what is paid>}. Nothing was changed.")
if(["buy",bR,bS,bk][a5](e=>(t[e]||[])[ab])||t.food||t[bE]||t.ammo)throw new Error("Run pay on its own, then the rest in a second Shop run. Nothing was changed.")
const n=t.pay.to?await game.files("Character").get(t.pay.to):null,o=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),s="Paid "+Q(e)+" Beri for "+a+(t.pay.to?b_+(n?n[ac]:t.pay.to):"")
let h,p=null
const u=c?.pc||await game.playerCharacter(),w=$||he,f=!t[bi]||($?.[am]||0)>=e?u:await i(game,ax,t[bi],aQ,bi,"Leave who out: the player's character pays.")
if(!w&&!f)throw new Error("No crew ship and no player's character. Run Shop again with who: <the one who pays> and the same pay.")
const d=l?$:P(w,f,e,a,u)
if(!d&&n&&n.$id===f.$id)throw new Error(f[ac]+" can't pay themselves. Run Shop again with who: <another Character who pays>. Nothing was changed.")
if(d)h=(d[am]||0)-e,await H(0,0,d,{resource_beri:h},{day:o,key:bB,beri:-e,entry:s[aA](0,300)})
else{p=f
const t=p[a$]||{amount:0,debt:0,currency:a3}
h=(t[az]||0)-e,await p[aE]({wealth:{...t,amount:h}})}if(n&&(!p||n.$id!==p.$id)){const t=n[a$]||{amount:0,debt:0,currency:a3}
await n[aE]({wealth:{...t,amount:(t[az]||0)+e}})}return{done:[s],paid:Q(e),received:"0",purse:h,owner:p?p[ac]:null,left:h,tell_them:(l?l.tell_them+aH:"")+s+bY+(p?(w||l?p[ac]+aN:"")+p[ac]+aP:aq)+Q(h)+a7+(l?.next||""),run_again:null,next_call:null}}const pe={}
for(const e of["buy",bR,bS,bk])(t[e]||[])[ab]>10&&(pe[e]=t[e][aA](10))
const ue=(t.buy||[])[aA](0,10),we=(t[bR]||[])[aA](0,10),fe=(t[bS]||[])[aA](0,10),de=(t[bk]||[])[aA](0,10)
let me=Object.keys(pe)[ab]?"Run Shop again with "+Object.keys(pe).map(e=>e+bI+JSON[ap](pe[e]))[aL](bp)+[bi,aR,aG,av,bU,...pe[bk]?[aw]:[]][ad](e=>null!=t[e]).map(e=>bp+e+bI+JSON[ap](t[e]))[aL]("")+" (only the first 10 of a list are done in one run).":null,ge=t.food||0,ye=t[bE]||0,be=0
const Se=t.ammo||0
let $e=!$
const _e=ge||ye||Se
if(Z&&(fe[ab]||de[ab]))throw new Error(ee+"'s purse is "+Z+"'s, closed to all but its boss. Tell the player gear and stores can be bought with their own Beri, then play the scene. Nothing was changed.")
if(_e&&y){const e=await T(game,y,y[ac])
if(e)throw new Error(e+a0)}if(_e&&!y){const e=await T(game,null,t[av])
if(e)throw new Error(e)
if(ie)throw new Error(B(ie))
const a=t[av]?"":(await j(game,r,c||(c=await f(game,r)))).mine.map(e=>e[ac])[aL]("|"),n=t[av]||a?[]:s(o(r)).map(e=>e.ref)[ad](e=>e?.[bh]),i=n[0]?await game.files("Ship").getMany(n.map(e=>e[ag]?e:e[bh])):[],l=n[aV]((e,t)=>!i[t])
if(a||l)throw new Error(g(aQ,a?"":l[bh],a))}if(!y&&_e&&(he||!$e))throw new Error("Food, water and ammo need a crew-owned ship. If they serve on a ship, run Shop again with ship: <her name>. Otherwise tell the player stores can't be bought without one, then play the scene. Nothing was changed.")
if(!he&&!y&&!_e&&de[ab]&&c?.pf&&!(await x(game,c.pf,c.pc))[ah]&&!(await F(game,r,c)).owns)throw new Error(c.pf[ac]+"'s purse is closed to all but its boss. Tell the player each keeps their own Beri, then play the scene. Nothing was changed.")
if(!he&&!y&&!_e&&(fe[ab]||de[ab])&&!c?.r)throw new Error("No crew purse: Party's Player faction is empty. If the crew has a Faction file, link it there and run Shop again. If not, play the scene: each keeps their own Beri. Nothing was changed.")
if($e&&(!he&&(fe[ab]||de[ab])||!y&&_e))throw new Error((y?"Take and pool need a crew purse: "+y[ac]+(y===re?" is not the crew's":" has no Faction")+". Tell the player only gear and stores can be bought":"Food, water, ammo, take and pool need a crew-owned ship. If they serve on a ship, run Shop again with ship: <her name>. Otherwise tell the player only gear can be bought without a crew ship")+", then play the scene. Nothing was changed.")
if(!(ue[ab]||we[ab]||fe[ab]||de[ab]||ge||ye||Se))throw new Error("Nothing to do. Put one of these inside input: pay: {amount, for}, price: <word>, new_ship: {name, ship_type, port, crew, price}, buy, sell or take: [<Equipment names>], pool: [<names>], or food, water or ammo: <N>, or load: <Ship Rations from the pack into the ship>.")
if(fe[ab]&&!t[bi])throw new Error("Run Shop again with who: <the crew member who gets the gear>, and the same take.")
let ke=t[bU]||1,ve=null,Ne=!1
const Ie=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),xe=o(r),je=xe&&xe[bt][aV](e=>"text"===e.kind&&a4===e[bs]),Ee=je?je.text:"",Ce=r&&r.travel
let Re=null
for(const e of[n(t[aG]),r&&r[aG]&&r[aG][bh],Ce&&Ce.from,Ce&&Ce.to,Ee])if(Re=a(e),null!=Re)break
if(null==Re){const e=await game.playerCharacter()
Re=e&&e.level||10}const Te=U(Re),Be=t[aR]?await game.files("Character").get(t[aR],{include:[aO]}):null
t[aR]&&!Be&&await i(game,ax,t[aR],aQ,aR,"A shopkeeper with no Character sheet: leave trader out (the port's stock).")
const Le=Be&&(Be[aM]||(Be.factionTies||[])[0])||null
if(Le){const e=(r&&r[aW]||[])[aV](e=>"Party"===e[bh]),t=e&&e[bt][aV](e=>b5===e.kind&&bq===e[bs]),a=t&&t[aT]&&t[aT][0]&&t[aT][0].ref?String(t[aT][0].ref[bh]||""):"",n=a?await game.files("Faction").get(a):null,i=n?await game.files("Faction").get(Le):null,o=i&&(i.relations||[])[aV](e=>e[ah]&&"object"==typeof e[ah]&&e[ah][ag]===n[aa]),s={allied:.8,friendly:.9,wary:1.25,rival:1.25,hostile:1.5}
if(o&&"at_war"===o[bV]&&(ue[ab]||ge||ye||Se))throw new Error(Be[ac]+" will not trade with the crew: "+i[ac]+" is at war with them. Tell the player "+Be[ac]+" refuses to sell, then play the scene. Nothing was changed.")
o&&s[o[bV]]&&(ke=Math[a_](ke*s[o[bV]]*100)/100,ve=i[ac]+bc+o[bV]+" toward the crew: prices x"+s[o[bV]]+a8)}const Me=[...new Set([...ue,...we,...fe])],Oe=Me[ab]?await game.files("Equipment").getMany(Me):[],qe=new Map(Me.map((e,t)=>[e,Oe[t]])),Pe=Me[ad](e=>!qe.get(e))
if(Pe[ab]){const e=await game.files("Ego").getMany(Pe)
Pe.forEach((t,a)=>{e[a]&&qe.set(t,e[a])})}const Fe=Me[ad](e=>!qe.get(e))
if(Fe[ab])throw new Error("No Equipment or Ego called: "+Fe[aL](bp)+". Run Shop again with the exact Equipment names (search Equipment for them); nothing was changed.")
const Ae=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ag]===t[aa]||e.slug===t.$slug),We=Math[a_](e.food*ke),Je=Math[a_](e[bE]*ke),ze=Math[a_](e.ammo*ke),De=ue.reduce((e,t)=>e+Math[a_]((qe.get(t)[bl]||0)*ke),0)+ge*We+ye*Je+Se*ze,He="Run Shop again with sell alone, then run the rest in a second Shop call. Nothing was changed."
if(he&&(fe[ab]||de[ab]||ue[ab]&&(he[am]||0)>=De)){if(we[ab])throw new Error(He)
$=he,$e=!1}if($&&!fe[ab]&&!de[ab]&&De>($[am]||0)+we.reduce((e,t)=>e+Math[a_]((qe.get(t)[bl]||0)/2),0)){const e=t[bi]?await game.files("Character").get(t[bi]):await game.playerCharacter()
if((e?.[a$]?.[az]||0)>=De){if(we[ab])throw new Error(He)
$=null,$e=!0,Ne=!0,me&&(me+=" Keep who: "+JSON[ap](e[ac])+a8)}}const Ge=!t[bi]
if($e&&!t[bi]){const e=await game.playerCharacter()
if(!e)throw new Error("No crew ship and no player's character. Run Shop again with who: <the buyer>.")
t={...t,who:e[ac]}}const Ue=t[bi]?await game.files("Character").get(t[bi],{include:[aO]}):null
if(t[bi]&&!Ue&&await i(game,ax,t[bi],aQ,bi,"Leave who out to use the Stash."),Be&&Ue&&Be.$id===Ue.$id)throw new Error("The trader and who are the same person. Run Shop again with trader: <the shopkeeper> and who: <the buyer>. Nothing was changed.")
let Ve=Ue?(Ue[aO]||[]).map(e=>({...e})):null
const Ke=Be?(Be[aO]||[]).map(e=>({...e})):null
let Qe=$e?[]:($[aK]||[]).map(e=>({...e}))
const Xe=(e,t)=>{const a=e[aV](e=>Ae(e[b2],t))
a?a[an]=(a[an]||0)+1:e[bb]({item:t,quantity:1})},Ye=(e,t)=>{const a=e[aV](e=>Ae(e[b2],t)&&(e[an]||0)>0)
return!!a&&(a[an]-=1,!0)}
let Ze=0,et=0,tt=0,at=0
const nt=[],it=[]
for(const e of ue){const t=qe.get(e)
if(Be){if(!(t[bl]>0)){it[bb](t[ac]+" has no price; "+Be[ac]+" will not sell it.")
continue}if(!Ye(Ke,t)){it[bb](Be[ac]+b3+t[ac]+" to sell.")
continue}}else{if(!(t[bl]>0)||!G[af](t.rarity)||K(t)){it[bb](t[ac]+" is not for sale here: only a trader who holds it can sell it.")
continue}if(G.indexOf(t.rarity)>Te){it[bb](t[ac]+" ("+t.rarity+") is not sold in a port this early on the route.")
continue}}Ze+=Math[a_](t[bl]*ke),Be&&(tt+=Math[a_](t[bl]*ke)),aS!==t[ac]||!y||!be&&await T(game,y,y[ac])?(Xe(Ue?Ve:Qe,t),nt[bb]("bought "+t[ac]+(aS===t[ac]?Ue||!$&&!he?" (in the pack; Shop with load puts it aboard a ship)":" (in the Stash)":""))):be+=1}for(const e of we){const t=qe.get(e)
if(Ge&&he&&!Ve?.[a5](e=>Ae(e[b2],t)&&e[an]>0)&&(he[aK]||[])[a5](e=>Ae(e[b2],t)&&e[an]>0))throw new Error(t[ac]+" lies in the Stash. Run Shop again with take: "+JSON[ap]([t[ac]])+" and who: <a crew member>, then sell with that who. Nothing was changed.")
t[bl]>0?Ye(Ue?Ve:Qe,t)?(et+=Math[a_](t[bl]/2),Be&&(Xe(Ke,t),at+=Math[a_](t[bl]/2)),nt[bb]("sold "+t[ac])):it[bb]((Ue?Ue[ac]:bT)+b3+t[ac]+a8):it[bb](t[ac]+" has no price; no merchant buys it.")}for(const e of fe){const t=qe.get(e)
Ye(Qe,t)?(Xe(Ve,t),nt[bb](Ue[ac]+" takes "+t[ac])):it[bb]("The Stash has no "+t[ac]+a8)}if(it[ab])throw new Error(it[aL](aH)+" Tell the player in one line what can't be bought or sold here, then play the scene. Nothing was changed.")
const rt={}
if(Ue)for(const e of we){const t=qe.get(e)
if(Ve[a5](e=>Ae(e[b2],t)&&(e[an]||0)>0))continue
const a={...rt[aZ]||Ue[aZ]||{}}
let n=!1
for(const e of["weapon",b9,b1])a[e]&&Ae(a[e],t)&&(a[e]=null,n=!0)
const i=a[a1]||[]
i[a5](e=>Ae(e,t))&&(a[a1]=i[ad](e=>!Ae(e,t)),n=!0),n&&(rt[aZ]=a)}Ze+=ge*We+ye*Je+Se*ze
const ot=[]
if(de[ab]){const e=await game.files("Character").getMany(de),a=new Set
for(let n=0;n<de[ab];n++){const r=e[n]
if(r||await i(game,ax,de[n],aQ,bk,"Leave them out of pool."),a.has(r.$id))continue
a.add(r.$id)
const o=r[a$]||{amount:0,debt:0,currency:a3},s=t[aw]||o[az]
!t[aw]||(o[az]||0)>=s?s>0&&(et+=s,ot[bb]({p:r,w:o,amt:s}),nt[bb](r[ac]+" puts in "+Q(s))):it[bb](r[ac]+aP+Q(o[az]||0)+" Beri, less than pool_amount "+Q(s)+a8)}if(it[ab])throw new Error(it[aL](aH)+" Run Shop again with a smaller pool_amount, or leave them out of pool. Nothing was changed.")}const st=$e?Ue[a$]||{amount:0,debt:0,currency:a3}:null,lt=$e?st[az]||0:$[am]||0,ht=lt+et-Ze
if(ht<0){const e=$e&&he?aq+Q(he[am]||0)+bK:"",a=!he&&$e||!(ue[ab]||ge||ye||Se)||de[ab]?t[aw]&&1===ot[ab]&&(ot[0].w[az]||0)>=t[aw]-ht?"Run Shop again with pool_amount: "+(t[aw]-ht)+al:D:q([Ue,await game.playerCharacter()],Ze-et-(($e?he:$)[am]||0))
throw new Error(e+($e?Ue[ac]+aP:aq)+Q(lt)+bj+(et?" (+"+Q(et)+(de[ab]?we[ab]?" from sales and the pool":" from the pool":" from sales")+")":"")+bD+(1!==ue[ab]||we[ab]||ge||ye||Se?"this costs ":"the item costs ")+Q(Ze)+bY+a)}ge+=7*be,ye+=7*be
const ct=Be?Be[a$]||{amount:0,debt:0,currency:a3}:null
if(Be&&(ct[az]||0)+tt<at)throw new Error(Be[ac]+" has only "+Q((ct[az]||0)+tt)+" Beri to buy with; the sale asks "+Q(at)+". Tell the player "+Be[ac]+" can't pay that much, then play the scene. Nothing was changed.")
const pt=async()=>{if(!Be||!ue[ab]&&!we[ab])return
const e={}
for(const t of ue){const a=qe.get(t)
if(!a||Ke[a5](e=>Ae(e[b2],a)&&(e[an]||0)>0))continue
const n={...e[aZ]||Be[aZ]||{}}
let i=!1
for(const e of["weapon",b9,b1])n[e]&&Ae(n[e],a)&&(n[e]=null,i=!0)
const r=n[a1]||[]
r[a5](e=>Ae(e,a))&&(n[a1]=r[ad](e=>!Ae(e,a)),i=!0),i&&(e[aZ]=n)}await Be[aE]({inventory:Ke[ad](e=>(e[an]||0)>0).map(e=>({...e,item:e[b2]})),wealth:{...ct,amount:(ct[az]||0)+tt-at},...e})}
if($e)return await pt(),await Ue[aE]({wealth:{...st,amount:ht},inventory:Ve[ad](e=>(e[an]||0)>0).map(e=>({...e,item:e[b2]})),...rt}),(ge||ye||Se)&&(await ce(),await S(game,y,{food:ge,water:ye,ammo:Se},await R(game,await game.currentState.get(),y)),nt[bb]((be?be+aC+y[ac]+aF:y[ac]+aF)+"Food +"+ge+bW+ye+b4+Se)),{standing:ve,done:nt,paid:Q(Ze),received:Q(et),purse:ht,owner:Ue[ac],tell_them:nt[aL](bD)+bY+((Ne||he)&&Ze?Ue[ac]+aN:"")+Ue[ac]+aP+Q(ht)+a7,run_again:me,next_call:null}
for(const{p:e,w:t,amt:a}of ot)await e[aE]({wealth:{...t,amount:t[az]-a}})
await pt(),Ue&&(ue[ab]||we[ab]||fe[ab])&&await Ue[aE]({inventory:Ve[ad](e=>(e[an]||0)>0).map(e=>({...e,item:e[b2]})),...rt}),(ge||ye||Se)&&(await S(game,y,{food:ge,water:ye,ammo:Se},await R(game,await game.currentState.get(),y)),nt[bb]((be?be+aC+y[ac]+aF:y[ac]+aF)+"Food +"+ge+bW+ye+b4+Se))
const ut={resource_beri:ht}
Ue&&!fe[ab]||(ut[aK]=Qe[ad](e=>(e[an]||0)>0).map(e=>({item:e[b2],quantity:e[an]})))
const wt=et-Ze
return await H(0,0,$,ut,{day:Ie,key:bB,beri:wt,entry:nt[aL](bD)[aA](0,300)}),{done:nt,paid:Q(Ze),received:Q(et),purse:ht,tell_them:nt[aL](bD)+". The crew purse holds "+Q(ht)+a7,standing:ve,run_again:me,next_call:null}},card(e){return"faction_id"in e||!Array.isArray(e.done)?null:(t=((e,t,a,n,i)=>{const r=(e,t)=>Z({direction:"horizontal",gap:"sm",justify:"between",className:"flex-nowrap"},[Y(e[0],ca,t),Y(e[1],ca,t+" font-bold")])
return Z({gap:bF,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/49c144ed-cfc1-4ff0-8b7f-3d38e4390843",className:"relative self-center w-72 h-56 shrink-0 pt-11"},[Z({gap:bF,className:"w-44"},[Y("Receipt · in Beri","#5a3a1a","text-center text-xs tracking-widest uppercase"),Y(t,"#2b1a0e","truncate text-center text-base font-serif font-bold italic"),...a.map(e=>r(e,cb)),Z({gap:bF,className:"mt-2"},[r(n,"text-base font-serif")])]),i?ee(i):null])})(0,e.owner||"Crew purse",[["Paid",e.paid],["Received",e.received]],["Holds",Q(e.purse)],"0"!==e.paid?"Paid":"0"!==e.received?"Sold":null),a=e.done[ab]?[(n=e.done[aL](bD),Z({gap:bF},[Y("Done","#fcd34d","font-serif font-bold"),n?Y(n,"#d9c9a3",cb):null]))]:[],Z({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[t][bP](a)))
var t,a,n}})

