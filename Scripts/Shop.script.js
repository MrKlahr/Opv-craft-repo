// $craft {"referenceId":"01a1e341-6daf-7010-a0d6-1fbb1e0d9565","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="$name",ad="filter",af="referenceId",ag="faction",ah="includes",ai="toLowerCase",aj="Lost ships",ak="New ships",al=". Nothing was changed.",am="resource_beri",an="quantity",ao="stringify",ap="The crew purse holds ",aq="current_location",ar="Sail voyage",au="replace",av="ship",aw="pool_amount",ax="Character",ay="ship_type",az="amount",aA="captain",aB=" Ship Rations into ",aC="update",aD="slice",aE="'s stores: ",aF="place",aG="No Ship called ",aH="price",aI="split",aJ="resource_stash",aK="primaryFaction",aL=" paid from their own Beri. ",aM="inventory",aN="join",aO=" has ",aP=" ",aQ="Shop",aR="trader",aS="Ship Rations",aT="entries",aU="the crew's ship already",aV="trackers",aW="named-blade",aX=" The crew still sails ",aY="equipped",aZ="wealth",a$=" Nothing was changed.",a_="accessories",a0="find",a1="sail",a2="Beri",a3="Course & Destination",a4="some",a5="round",a6="Ship pins",a7=" Beri.",a8=".",a9="crew",ba="resolve_purse",bb="push",bc=" is ",bd=" The crew sails ",bf="Index - Places 1",bg="Index - Places 2",bh="who",bi=" Beri",bj="pool",bk="new_ship",bl="The crew sails ",bm="fileTypeSlug",bn="name",bo=", ",bp="Player faction",bq="set up already",br="label",bs="fields",bt="Pending berth",bu="Index - Items",bv="value",bw=" again with ",bx="marks",bz=" or ",bA="shop",bB="unique",bC="; ",bD="water",bE="none",bF="Leaves port",bG=": ",bH=" and ",bI=" Beri and ",bJ=" waits at ",bK="values",bL="character",bM="Sail plan",bN="concat",bO="signature",bP="sell",bQ="take",bR="The Stash",bS="price_factor",bT="stance",bU=", Water +",bV="treasury_closed",bW=". ",bX="sold",bY=" to ",bZ="load",b$="worn",b_="item",b0=" has no ",b1=", Ammo +",b2="records",b3="On Ship",b4="$fileTypeSlug",b5="offhand",b6="#3a2414",b7="text-sm"
const e={food:300,water:100,ammo:1e3},t=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],a=e=>{const a=(e=>String(e||"")[ai]()[au](/dress[\s-]*rosa/g,"dressrosa")[au](/fish[\s-]*man/g,"fish-man"))(e),n=t[a0](([e])=>a[ah](e))
return n?n[1]:null},n=e=>{const t=String(e||"").trim(),a=/#[0-9a-f]{6,}$/i.test(t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/.test(t)?t[au](/#[0-9a-f]+$/i,"")[aI]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[aD](1))[aN](aP):e}
async function i(game,e,t,a,n,i){const r=t?await game.files(e).get(t):null
if(r)return r
const o=e[ai]()[au](/ /g,"-"),s=e=>String(e||"")[ai]()[aI](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e[ab]>2),l=((await game.currentState.get()).people||[])[ad](e=>e.file&&e.file[bm]===o).map(e=>e[bn]),h=t&&ax===e?await game.files("NPC").get(t):null,c=h?[]:t?l[ad](e=>{const a=s(t),n=s(e),[i,r]=a[ab]<n[ab]?[a,n]:[n,a]
return i[ab]>0&&i.every(e=>r[ah](e))}):l,p=1===c[ab]?c[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+a8+(h?aP+h[ac]+" has an NPC file and no Character sheet: "+a+" needs a Character sheet."+(i?"":" Leave "+h[ac]+" out."):p?" Run "+a+bw+n+bG+p+a8:"")+(!h&&l[ab]>(p?1:0)?" Here with a sheet: "+l[aN](bo)+a8:"")+(i?aP+i:h||p?"":" Give "+n+" the exact name of a "+e+" sheet, or leave it out."))}const r=e=>b2===e.kind&&"Vessel"===e[br],o=e=>e[aV][a0](e=>b3===e[bn]),s=e=>e?.[bs]?.[a0](r)?.[aT]||[],l=e=>[av,"ship-compartment"][ah](e[aF]?.file?.[bm]),h=(e,t)=>{const a=s(e)
return a[a0](e=>e.ref?.[af]===t[aa])||a[a0](e=>!e.ref?.[af]&&[t[ac],t.$slug][a4](t=>String(t)[ai]()===String(e.ref?.[bn])[ai]()))},c=(e,t)=>e.map(e=>{const a=r(e)&&(h({fields:[e]},t)||{fields:[{kind:"text",label:"Condition",text:t.condition||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[bn]?a.ref:{fileTypeSlug:av,name:t[ac],referenceId:t[aa]}}]}:e}),p=async(game,e)=>{const t=e[aF]?.file
return l(e)?av===t[bm]?t:(await game.files("Ship Compartment").get(t))?.ship:null},u=async(game,e,t)=>{const a=await p(game,e),n=a&&await game.files("Ship").get(a)
return t?.[n?.[aa]]?"":n?.[ac]||""},w=(e,t)=>!!e?.[af]&&e[af]===(t?.[aa]||t?.[af])
async function f(game,e){const t=e[aV][a0](e=>"Party"===e[bn])?.[bs][a0](e=>bp===e[br])?.[aT]?.[0]?.ref,a=await game.playerCharacter(),n=t&&await game.files("Faction").get(t[af]||t[bn])
return Object.assign(e=>w(e[aA],a)||w(e[ag],t?n:a?.[aK]),{r:t,pf:n,pc:a})}const m=async(game,e)=>{const t=await _(game),a=t?.[bx]?.[aj]||{},n=t?.jobs?.[ar]?.[av]||await u(game,e,a),i=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bn])[ad](Boolean)
if(n||!i[0])return n
const r=[...new Map((await game.files("Ship").getMany(i)).map(e=>e&&!a[e[aa]]&&[e[aa],e]).filter(Boolean))[bK]()],l=r[1]?r[ad](await f(game,e)):r
return 1==l[ab]?l[0][ac]:""},d=async(game,e,t)=>{const a=[t.pf,t.pc?.[aK]][ad](Boolean),n=async e=>e?await game.files("Faction").get(e):null
if(!e?.[ag]||e[aA]&&w(e[aA],t.pc))return!1
const i=await n(e[ag]),r=e=>a[a4](t=>w(e,t))
if(r(e[ag]))return!!i?.[bV]&&!w(i.boss,t.pc)
if(r(i?.part_of))return!0
for(const t of a)if(w((await n(t))?.part_of,e[ag]))return!0
return!1}
function g(e,t,a,n,i){const r=bw+(i||av),o=String(a||"")[aI]("|")
return(t?aG+t+a8:a?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+aP+(a?"Run "+e+r+bG+(o[1]?"the player's pick of "+o[aN](bz):a)+a8:n?"Run "+e+r+" left out.":"Run Shop with new_ship: name, ship_type, port and crew true. Then run "+e+r+": <its name>.")}const y={food:"Food",water:"Water",ammo:"Cannon Ammo"},b=e=>{const t=e?.supplies||{},a={}
for(const e in y)a[e]=Math.max(0,Math.floor(t[e]||0))
return a}
async function S(game,e,t,a,n){const i=b(e),r={},o={}
for(const e in i)r[e]=Math.max(0,i[e]+Math.floor(t[e]||0)),o[e]=i[e]-r[e]
return await e[aC]({...n,supplies:{...e.supplies,...r}}),a&&await((game,e,t,a)=>{const{name:n,...i}=e
return h(e,a)&&game.currentState.update({trackers:{"On Ship":{...i,fields:c(t,a)}}})})(game,a,((e,t)=>e.map(e=>{const a="count"===e.kind&&Object.keys(y)[a0](a=>y[a]===e[br]&&null!=t[a])
return a?{...e,value:t[a]}:e}))(a[bs],r),e),{...r,took:o}}const $="Script Memory",_=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),k=(game,e)=>(async(game,e,t)=>{const a=await _(game,!1),n=a&&a[bx]&&a[bx][t]
return null==n?null:JSON.parse(JSON[ao](n))})(game,0,e),v=(game,e,t)=>async function(game,e,t,a){const n=await _(game,!0),i={...n&&n[bx]||{}}
if(null==a||""===a){if(!(t in i))return
delete i[t]}else i[t]=a
await n[aC]({[e]:i})}(game,bx,e,t)
async function N(game,e,t,a,n){const i=(e,t)=>{if(a)return{ship:null,faction:null,refused:e,...t}
throw new Error(e)},r={trackers:e&&e[aV]||[]},o=async()=>n||(n=await f(game,r)),s=t||await m(game,r)
if(!s){const e=(await x(game,r,await o())).mine,t=[]
for(const a of e)I(a,n)&&t[bb](await j(game,a[ag],n.pc))
const a=1===new Set(t.map(e=>e[ag]?.[aa])[ad](Boolean)).size&&t[a0](e=>e[ag])
return{ship:null,faction:a?a[ag]:null}}const l=await game.files("Ship").get(s)
if(!l){const e=t?(await x(game,r,await o())).said:""
return i(g(aQ,s,e),{no_ship:e})}await o()
const h=await j(game,l[ag],n.pc)
return h.missing?i(l[ac]+"'s recorded owner is missing, so the crew purse can't be used. Tell the player the deal can't be made now, then play the scene. Nothing was changed."):I(l,n)?h.member?{ship:null,faction:null,member:h.member,aboard:l[ac],guest:l}:{ship:l,faction:h[ag]||null}:n(l)?{ship:l,faction:null}:{ship:null,faction:null,...l[ag]||l[aA]?{guest:l}:{},...l[ag]||l[aA]?{}:{nobody:l}}}const I=(e,t)=>t.r?w(e[ag],t.pf):t(e)
async function j(game,e,t){const a=e&&(e[aa]?e:await game.files("Faction").get(e))
return a?a[bV]&&!w(a.boss,t)?{member:a[ac]}:{faction:a}:{missing:!!e}}async function x(game,e,t){const a=await _(game),n=a?.[bx]?.[aj]||{},i=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bn])[ad](Boolean),r=[...i,...a?.[bx]?.[ak]?.[a9]||[],a?.jobs?.[ar]?.[av],await u(game,e,n)][ad](Boolean),l=r[0]?await game.files("Ship").getMany(r):[],h=new Map
l.forEach((e,t)=>{!e||n[e[aa]]||h.has(e[aa])||h.set(e[aa],[e,t<i[ab]])})
const c=[...h[bK]()],p=c.map(e=>e[0])[ad](t)
return{mine:p,said:(p[0]?p:c[ad](e=>e[1]).map(e=>e[0])).map(e=>e[ac])[aN]("|")}}async function C(game,e,t){const a=s(o(e)).map(e=>e.ref)[ad](e=>e?.[af])
if(!a[0])return
const n=await k(game,ak)||{},i=n[a9]||[],r=(await game.files("Ship").getMany(a)).filter(e=>e&&t(e)&&!i[a4](t=>t[af]===e[aa]))
r[0]&&await v(game,ak,{...n,crew:await E(game,t,i,r.map(e=>O(e,av)))})}async function E(game,e,t,a){if(!t[0])return a[aD](-20)
const n=await k(game,aj)||{},i=await game.files("Ship").getMany(t)
return[...t[ad]((t,r)=>i[r]&&!n[i[r][aa]]&&e(i[r])&&!a[a4](e=>e[af]===t[af])),...a][aD](-20)}const T=async(game,e,t)=>s(o(e))[ab]>1&&await m(game,{trackers:e[aV]})!==t[ac]?null:((e,t)=>{const a=o(e)
return!a||!h(a,t)&&s(a)[a4](e=>e.ref?.[bn])?null:a})(e,t)
async function B(game,e,t){const a=async()=>{const e=await game.currentState.get()
return(await x(game,e,await f(game,e))).mine.map(e=>e[ac])},n=e&&(await k(game,aj))?.[e[aa]]?.how
if(n){const t=await a()
return e[ac]+bc+n+bW+(t[0]?"The crew also has "+t[aN](bH)+": give ship "+t[aN](bz)+a8:"The crew has no other ship. Tell the player, then play the scene.")}const i=await k(game,ak)||{},r=i.asked||{}
for(const e of t?[String(t).trim()[ai]()]:Object.keys(r)){const t=r[e]
if(!t||!t[2])continue
const n=await game.files("Ship").get(t[0])
if(n?null==(i.done||{})[n[aa]]:!(await a())[ab])return t[0]+" is not set up yet. Run Shop with new_ship: "+JSON[ao](t[2])+a8}return""}const R=e=>e[ac]+" is nobody's ship. If she is the crew's now, run Shop with new_ship: "+JSON[ao]({name:e[ac],ship_type:e[ay]||"Sloop",port:e[aq]||"<where she is>",crew:!0,from_owner:!0})+". Then run Shop again. Otherwise tell the player only gear can be bought, then play the scene. Nothing was changed.",L={Dinghy:[4,2],Rowboat:[3,4],Raft:[3,4],Cutter:[9,20],Sloop:[6,20],Caravel:[8,40],Brigantine:[7,60],Barque:[9,175],Galleon:[7,300],Frigate:[8,300],Warship:[6,850],"Man O' War":[5,4500],Airship:[6,400],Submarine:[6,1500],Ironclad:[7,500],"Snail Ship":[5,5e3]},O=(e,t)=>e?{slug:e.$slug,referenceId:e[aa],fileTypeSlug:t}:null
async function M(game,e){const t=await j(game,e.r?e.pf:e.pc?.[aK],e.pc)
return{faction:O(t[ag],ag),captain:O(e.pc,bL),purse:t[ag]}}const q=(e,t,a=e[a0](e=>(e?.[aZ]?.[az]||0)>=t))=>a?a[ac]+aO+Q(a[aZ][az])+" Beri of their own. If the player wants to put the missing "+Q(t)+' in the purse, run Shop with pool: ["'+a[ac]+'"], pool_amount: '+t+", then the same call again. If not, play the scene. Nothing was changed.":D
function P(e,t,a,n,i){const r=e?.[am]||0,o=t?.[aZ]?.[az]||0,s=t?.[ac]||"The buyer"
if(e&&r>=a)return e
if(o>=a)return null
throw new Error((e?ap+Q(r)+bI:"")+s+aO+Q(o)+" Beri; "+n+" costs "+Q(a)+bW+(e?q([t,i],a-r):D))}async function F(game,e,t,a){const n=(await x(game,e,t)).mine[a4](e=>e[aa]!==a?.[aa])
return{owns:n,kitty:n||!t.pf?null:(await j(game,t.pf,t.pc))[ag]||null}}async function W(game,{due:e,ashore:t,port:a,lost:n}){const i=await _(game)
if(!i)return
const r={...i.jobs},s={...i[bx]},l=r[ar],c=JSON[ao]([r,s]),p=n&&n[aa],u=!n||l?.[av]===n[ac]
let w=!1
if(a&&l&&await((await game.files("Ship").get(l[av]))?.update({current_location:a})),u){delete r[ar]
for(const t of["Voyage underway","Sailing card",...e||n?["Landfall due"]:[]])delete s[t]}if(n){r[bM]?.input?.[av]===n[ac]&&(delete r[bM],w=!0),s[bt]?.vesselId===p&&delete s[bt],s[bF]?.[av]?.[af]===p&&delete s[bF]
const e=s[a6]?.[p]
if(e){const t={...s[a6]}
if(delete t[p],s[a6]=t,e.sea)try{await((await game.files("Location").get(e.map))?.updateMap({pins:{[e.id]:null}}))}catch(e){}}}c!==JSON[ao]([r,s])&&await i[aC]({jobs:JSON.parse(JSON[ao](r)),marks:JSON.parse(JSON[ao](s))})
const m=await game.currentState.get(),d=o(m),g=w?{"Sail confirmation":null}:{}
if(d&&(n?l?u:h(d,n):l&&!m.travel)){const{name:e,...t}=d,a={"Course & Destination":"In port","Voyage & ETA":"Moored"}
g[b3]={...t,fields:d[bs].map(e=>a[e[br]]?{...e,text:a[e[br]]}:"Crew & Stations"===e[br]?{...e,entries:[]}:e)}}if(Object.keys(g)[ab]&&await game.currentState.update({trackers:g}),t&&l){const e=await game.files("Ship").get(l[av])
e&&(e[ag]||e[aA])&&!(await f(game,m))(e)&&await scripts.sailPlan({by:a1,ship:"",on_ship:!0})}}const A=e=>aP+String(n(e)||"")[ai]()[au](/[^\p{L}\p{M}\p{N}]+/gu,aP).trim()+aP,J=(e,t,n,i)=>!e.travel&&(A(t).trim()?[e[aF]?.[bn],i||null!=a(e[aF]?.[bn])?"":n][a4](e=>A(e)[ah](A(t))):!i),z=async(game,e)=>{const t=await p(game,e)
return t?(await game.files("Ship").get(t))?.current_location:l(e)?"":k(game,"Known place")},D="Tell the player they can't afford it, then play the scene. Money comes only from play. Nothing was changed."
async function H(game,e,t,a,n){const i=(e=>{const t=e[aD](0,20),a=e[aD](20)[ad](e=>e&&e.key&&bA!==e.key)[aD](0,40)
return t[bN](a)})([n,...t.resource_ledger||[]])
await t[aC]({...a,resource_ledger:i})}const G=["common","uncommon","rare"],U=e=>e<=4?0:e<=8?1:2,V=e=>/['’]s\b/.test(String(e||"")),K=e=>V(e[ac])||"ego"===e[b4]||(e.keywords||[])[a4](e=>bB===e||aW===e),Q=e=>Math[a5](e).toLocaleString("en-US")
async function X(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return String(t&&t.content||"")[aI]("\n")[ad](e=>e.startsWith("- ")).map(e=>e[aD](2)[aI](" | "))}const Y=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Z=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),ee=e=>Y(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards")
export default defineScript({description:"Every purchase, sale, payment and price lookup (price). The crew purse pays what it covers whole, else the character's own Beri: Food, Water and Ammo; Ship Rations from a pack into the ship (load); gear from a trader or a port, sold at half; Stash gear to a crew member; crew Beri pooled into the purse; pay for a meal, room, fare, bribe or tip; a ship gained (new_ship) or lost (lost_ship).",beforeNarrationTrigger:"The crew asks a price, buys, sells or pays, loads rations, gets or loses a ship, shares Stash gear or pools Beri.",visibility:"player",input:{pay:{type:"object",optional:true,properties:{amount:{type:"integer",minimum:1},for:{type:"string"},to:{type:"string",optional:true}},description:"Pay Beri: amount, for (a meal, room, fare, bribe, tip), to (optional: the Character who gets it). Run it alone."},resolve_purse:{type:"boolean",optional:true,description:"Look up the crew purse for Loot, Ship Project or World Update. Changes nothing."},crew_ship:{type:"boolean",optional:true,description:"For Sail: the ship the crew sails; with ship, whether she is theirs."},voyage_end:{type:"object",optional:true,properties:{due:{type:"boolean",optional:true},ashore:{type:"boolean",optional:true},port:{type:"string",optional:true}},description:"For Sail: close the voyage. Never run it yourself."},lost_ship:{type:"object",optional:true,properties:{name:{type:"string"},how:{type:"string",enum:["wrecked","sunk","sold","taken"]},to:{type:"string",optional:true},price:{type:"integer",optional:true,minimum:1}},description:"The crew loses a ship. how sold also covers given away. to: new owner (sold or taken). price: a sale's. Run alone."},new_ship:{type:"object",optional:true,properties:{name:{type:"string"},ship_type:{type:"string",enum:["Dinghy","Rowboat","Raft","Cutter","Sloop","Caravel","Brigantine","Barque","Galleon","Frigate","Warship","Man O' War","Airship","Submarine","Ironclad","Snail Ship"]},port:{type:"string"},crew:{type:"boolean"},price:{type:"integer",optional:true,minimum:0},from_owner:{type:"boolean",optional:true,description:"true: her owner sold or gave her to the crew, she is their prize, or they have her back after losing her."},distinct:{type:"boolean",optional:true,description:"true: a new ship, not the listed ship with a near name."},sail:{type:"boolean",optional:true,description:"true: the crew sails another ship and the player chooses to sail her now."}},description:"A ship to get or switch to: name, ship_type, port, crew (true: theirs), price (0 if given; a price: the crew buys her)."},trader:{type:"string",optional:true,description:"The shopkeeper selling or buying, by Character name. Their inventory is the stock; bought gear leaves it."},who:{type:"string",optional:true,description:"Who gets bought or taken gear, sells gear, or pays when the purse can't. Leave out to use the Stash."},buy:{type:"array",optional:true,items:{type:"string"},description:"Equipment to buy, by exact name; repeat a name to buy two."},sell:{type:"array",optional:true,items:{type:"string"},description:"Equipment to sell, by exact name, from who's inventory or the Stash."},take:{type:"array",optional:true,items:{type:"string"},description:"Equipment to move from the Stash to who."},pool:{type:"array",optional:true,items:{type:"string"},description:"Crew members whose own Beri go into the crew purse."},pool_amount:{type:"integer",optional:true,minimum:1,description:"Beri each one puts in. Leave out only when they give everything."},price:{type:"string",optional:true,description:"What a thing or service costs: one or two words, e.g. meal, inn, passage. Run it alone. Changes nothing."},food:{type:"integer",optional:true,minimum:0,description:"Food to buy into the ship's stores (1 feeds one person for a day)."},water:{type:"integer",optional:true,minimum:0,description:"Water to buy into the ship's stores (1 for one person for a day)."},ammo:{type:"integer",optional:true,minimum:0,description:"Cannon Ammo to buy into the ship's stores."},load:{type:"integer",optional:true,minimum:1,description:"Ship Rations already in the pack to put into the ship's stores: how many. Run it alone."},price_factor:{type:"number",optional:true,minimum:.5,maximum:4,description:"Purchases only, a price set in play: 1.5 for a greedy merchant, 0.8 after a bargain. Default 1."},place:{type:"string",optional:true,description:"The port, by name. Leave out to use the current place."},ship:{type:"string",optional:true,description:"The Ship whose stores fill: the crew's, or one they serve on. Leave out for the ship they sail."},browse:{type:"object",optional:true,properties:{place:{type:"string",optional:true},max_price:{type:"integer",optional:true,minimum:1},tag:{type:"string",optional:true}},description:"Change nothing; list up to 8 items a port here sells: {place?, max_price?, tag?}, e.g. tag sword."}},async run(t,{game}){if(t[aH]){if(Object[aT](t)[a4](([e,t])=>![aH,aF,bh,aR][ah](e)&&t&&!(Array.isArray(t)&&!t[ab])))throw new Error("Run Shop with price alone, then the rest in a second Shop run. Nothing was changed.")
return async function(game,t){const a=e=>String(e||"")[ai]()[au](/['’]/g,"")[aI](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e&&!/^(a|an|the|of|for|to|in|and|or|my|some|with|buy|price|cost|how|much|town)$/.test(e)).map(e=>e[ab]>2?e[au](/s$/,""):e),n=[...new Set(a(t))],i=(e,t,i,r=0)=>{const o=a(e),s=a(t)
return{say:i,price:r,name:e,all:n[ab]?n.every(e=>o[ah](e))?2:n.every(e=>o[ah](e)||s[ah](e))?1:0:0,score:n.reduce((e,t)=>e+(o[ah](t)?3:s[ah](t)?1:0),0)}},r=(await X(game,"Script Data - Prices"))[ad](e=>6===e[ab]).map(([e,t,a,n,r,o])=>Object.assign(i(e,o,e+bG+Q(a)+bi+("each"===r?"":aP+r)+" ("+Q(t)+" in a poor place, "+Q(n)+" in a rich one)."),{boat:L[e]?1:0,wage:/\bwage\b/.test(o)})),o=(await X(game,bu)).map(e=>{const t=String(e[1]||"")[au](/ \[[^\]]*\]$/,""),a=String(e[3]||"")[aI](aP),n=Number(e[6])||0
return n>0&&G[a4](e=>a[ah](e))&&!V(t)&&![bB,aW,bO][a4](e=>a[ah](e))?i(t,a[aN](aP),t+bG+Q(n)+a7,n):null})[ad](Boolean),s=Math.max(...r[bN](o).map(e=>e.all),0),l=(e,t)=>e[ad](e=>s?e.all===s:e.score).sort((e,t)=>t.score-e.score||e[aH]-t[aH])[aD](0,t),h=l(r,4),c=l(o,3),p=h[bN](c).map(e=>e.say),u=e=>e.map(e=>e[bn])[aN](bo),w=h[ad](e=>!e.boat&&!e.wage),f=h[ad](e=>e.wage),m=h[ad](e=>e.boat),d=[w[ab]&&"Pay for "+u(w)+" with Shop pay.",f[ab]&&"When the crew hires someone, run Shop pay. When the crew earns it, run Loot with source job and beri.",m[ab]&&"Buy "+u(m)+" with Shop new_ship and its price.",c[ab]&&"Buy "+u(c)+" with Shop buy."][ad](Boolean),g=Object.keys(e)[ad](e=>n[ah](e)).map(t=>t+aP+Q(e[t])+bi)
return g[ab]&&p[bb]("Ship stores: "+g[aN](bo)+" (Shop "+Object.keys(e)[ad](e=>n[ah](e))[aN](bo)+")."),{tell_them:p[ab]?p[aN](aP)+(d[ab]?aP+d[aN](aP):""):"Not on the list. Set a price as in Japan today: 1 Beri is 1 yen. Tell the player. When they agree, run Shop with pay, or new_ship for a ship.",run_again:null,next_call:null}}(game,t[aH])}if(t[aw]&&!t[bj]?.[ab])throw new Error("Run Shop again with pool: [<the names who put it in>] and the same pool_amount. Nothing was changed.")
const r=await game.currentState.get()
if(Object[bK](t).every(e=>null==e)){const e=await async function(game){const e=Object[bK]((await k(game,ak))?.asked||{})[ad](e=>e[1]===(game.currentTurn??0)).reverse()
for(const t of e)if(await game.files("Ship").get(t[0]))return t[2]
return e[0]?.[2]||null}(game)
e&&(t={new_ship:e})}if(t.crew_ship&&t[av]){const e=await game.files("Ship").get(t[av]),a=await f(game,r)
return await C(game,r,a),{ship:e?e[ac]:"",theirs:!!e&&a(e),stop:await B(game,e,e?e[ac]:t[av])}}if(t.crew_ship){const{mine:e,said:t}=await x(game,r,await f(game,r)),a=await m(game,r),n=a&&await game.files("Ship").get(a),i=n&&(n[ag]||n[aA])&&!e[a4](e=>e[ac]===a),o=i&&await z(game,r),s=i?e[ad](e=>J(r,e[aq],o)):[]
return{ship:a,ships:t,stores:i&&[await m(game,{trackers:r[aV]}),1===s[ab]&&s[0][ac]][a0](e=>e&&e!==a)||a}}if(t.voyage_end)return await W(game,t.voyage_end),{}
if(t.lost_ship)return async function(game,e,t,a){const n=String(t[bn]||"").trim(),i=await game.files("Ship").get(n)
if(!i){const t=(await x(game,e,a)).said
throw new Error(t?aG+n+". Run Shop again with lost_ship and name: "+t[aI]("|")[aN](bz)+al:n+" has no Ship file, so no ship record changes. Play the loss in the scene.")}const r=await k(game,aj)||{},s=r[i[aa]],l=bX===t.how||"taken"===t.how
if(s&&("wrecked"!==s.how||!l))return{ship:i[ac],tell_them:i[ac]+bc+s.how+" already. Nothing was changed."}
const c=(await _(game))?.jobs?.[ar],u=c?.[av]===i[ac]||!!h(o(e),i),f=c?c[av]===i[ac]:u,m=w(await p(game,e),i)
if(!a(i)&&!u)throw new Error(i[ac]+" is not the crew's ship. Nothing was changed. Play the scene.")
const d=String(t.to||"").trim(),g=bX===t.how&&t[aH]||0
if(l&&!d)throw new Error("Run Shop again with the same lost_ship and to: the new owner's name. Nothing was changed.")
if(g&&!a(i))throw new Error(i[ac]+" is not the crew's to sell. Run Shop again with the same lost_ship and price left out. Nothing was changed.")
const y=l?await game.files("Faction").get(d)||await game.files("Character").get(d):null
let b=""
if(g){const t=I(i,a)?(await j(game,i[ag],a.pc))[ag]:null,n=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
if(t)await H(0,0,t,{resource_beri:(t[am]||0)+g},{day:n?Number(n[1]):null,key:bA,beri:g,entry:("Sold "+i[ac]+bY+d)[aD](0,300)})
else if(a.pc){const e=a.pc[aZ]||{amount:0,debt:0,currency:a2}
await a.pc[aC]({wealth:{...e,amount:(e[az]||0)+g}})}b=aP+Q(g)+" Beri go "+(t?"into the crew purse.":"to "+a.pc?.[ac]+a8)}const S=await k(game,ak)||{},$=(S[a9]||[])[ad](e=>e[af]!==i[aa]),N=y&&ag===y[b4]
await i[aC](l?{faction:N?O(y,ag):null,captain:y&&!N?O(y,bL):null}:{condition:"Poor"}),(S[a9]||[])[ab]!==$[ab]&&await v(game,ak,{...S,crew:$})
const C=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
await v(game,aj,{...r,[i[aa]]:{how:t.how,day:C?Number(C[1]):null}})
const E=(await x(game,e,a)).mine[ad](e=>e[aa]!==i[aa])
await W(game,{lost:i})
let T=i[ac]+bc+t.how+(d&&l?bY+(y?y[ac]:d):"")+a8+b+(c?.[av]===i[ac]?" Her voyage is over.":""),B=!1
if(f){const t=await z(game,e),a=E[ad](a=>J(e,a[aq],t,c?.started))
B=a[ab]>1,await scripts.sailPlan({by:a1,ship:1===a[ab]?a[0][ac]:"",on_ship:!0}),T+=1===a[ab]?bd+a[0][ac]+" now.":B?aP+a.map(e=>e[ac])[aN](bH)+" lie here. Ask the player which to sail. Then run Sail with plan true and ship.":E[ab]?aP+E.map(e=>e[ac]+bJ+(e[aq]||"a place not on record"))[aN](bC)+a8:" The crew has no ship to sail.",B||(T+=" The On Ship tracker is up to date: leave it.")}return{ship:i[ac],tell_them:T+(!B&&(m||f&&bX!==t.how)?" Set place to where the crew ends up.":"")}}(game,r,t.lost_ship,await f(game,r))
let l=null,c=null
if(t[bk]){if(t.pay)throw new Error("new_ship takes its own price. Run Shop again with the same new_ship"+(t[bk][aH]?"":", price: <what she costs> in it,")+" and pay left out. Nothing was changed.")
const e=e=>e[aN](bo)[au](/, (?=[^,]*$)/,bH),a=["food",bD,"ammo",bZ][ad](e=>t[e]),n=[e(["buy",bP,bQ,bj][ad](e=>t[e]?.[ab])),bk,e(a)][ad](Boolean)
if(n[ab]>1)throw new Error("Run Shop with "+n[0]+" on its own first, then "+n[aD](1)[aN](", then ")+al)
if(c=await f(game,r),l=await async function(game,e,t,a){t[aH]>0&&(t={...t,crew:!0})
const n=String(t[bn]).trim(),i=n[ai](),r=game.currentTurn??0
await C(game,e,a)
const l=async(t,n,i,r)=>{if(a.r&&t&&(t[am]||0)>=i)return t
const{owns:o,kitty:s}=await F(game,e,a,n)
return P(o||a.r?s||t:null,a.pc,i,r)},c=await k(game,ak)||{},p=c.asked||{},u=c.done||{},w=c.named||{},f=await game.files("Ship").get(n)||w[i]&&await game.files("Ship").get(w[i])
if(!f){if(p[i]?.[1]===r)throw new Error(aG+n+" yet. Run Shop again with new_ship and name: the name in create()'s answer.")
const e=!t.distinct&&await async function(game,e){const t=e=>String(e)[ai]()[au](/[^\p{L}\p{M}\p{N}]+/gu,aP)[aI](aP)[ad](e=>e&&!["the","a","an","of",av][ah](e)),a=t(e)
for(const e of a[0]?await game.files("Lore").getMany([bf,bg]):[])for(const n of String(e&&e.content||"")[aI]("\n")){const e=n[aI](" | "),i="- place"===e[0]&&/\bship\b/.test(e[3]||"")&&e[1][au](/ \[[^\]]*\]$/,"")
if(i&&a.every(e=>t(i)[ah](e)))return i}return""}(game,n)
if(e)return{ship:"",run_again:e+" has a Ship file. If she is meant, run Shop again with new_ship and name: "+e+". For a new ship, run Shop again with the same new_ship and distinct: true.",tell_them:""}
t[a9]&&t[aH]>0&&await l((await M(game,a)).purse,null,t[aH],n)
const{[i]:o,...s}=p
return await v(game,ak,{...c,asked:{...s,[i]:[n,r,t]}}),{ship:n,next_call:"create("+JSON[ao]({description:"Name: "+n+". A Ship, a "+t[ay]+". Top-down deck plan of the ship alone at sea, open water on all sides, 2 m square grid, water transport."})+")",run_again:o?"If create() made her under another name, run Shop again with new_ship and that name. Otherwise send next_call again.":"Send next_call exactly as it is written. Then run Shop again with the same new_ship.",tell_them:""}}const m=p[i]?i:null==u[f[aa]]?Object.keys(p)[a0](e=>String(f.description||"").startsWith("Name: "+p[e][0]+". A Ship,")):null,g=m&&(r-p[m][1]<=1||!f[ag]&&!f[aA])?m:null,y=a(f),$=!!g||!f[ay],N=e=>f[ac]+bc+e+al
if(m&&!g&&y&&!$){const{[m]:e,...t}=p
await v(game,ak,{...c,asked:t,done:{...u,[f[aa]]:r}})}const x=await _(game),T={...x?.[bx]?.[aj]},B=T[f[aa]],R=!!(B&&t[a9]&&t.from_owner)
if(B&&t[a9]&&!R)throw new Error(N(B.how)+" If the crew has her back, run Shop again with the same new_ship and from_owner: true.")
const q=x?.jobs?.[ar],W=s(o(e)).map(e=>e.ref)[ad](e=>e?.[bn]),A=(W[0]?await game.files("Ship").getMany(W.map(e=>e[af]?e:e[bn])):[])[a0](e=>e&&!T[e[aa]]),D=!A||q?.[av]!==A[ac]&&await d(game,A,a)?void 0:A[ac],H=e=>f[ac]+bJ+e+a8+(D?aX+D+a8:""),G=async t=>q?{ship:f[ac],tell_them:bl+q[av]+" until this voyage ends. "+N(t)}:h(o(e),f)||J(e,f[aq],await z(game,e))?(await scripts.sailPlan({by:a1,ship:f[ac],on_ship:!0}),{ship:f[ac],tell_them:bl+f[ac]+" now."}):{ship:f[ac],tell_them:H(f[aq])},U=t=>!D||q||h(o(e),f)?"":aX+D+". If the player chooses to sail "+t+" now, run Shop again with the same new_ship and sail: true."
if(!R&&null!=u[f[aa]]&&(!t[a9]||y))return t[a9]&&t[a1]?G(bq):{ship:f[ac],tell_them:N(bq)+(t[a9]?U(f[ac]):"")}
if(!R&&y&&!$)return t[a9]&&t[a1]?G(aU):{ship:f[ac],tell_them:N(aU)+U(f[ac])}
if((f[ag]||f[aA])&&!g&&!y&&(!t[a9]||!t.from_owner)){const e=f[ag]&&await game.files("Faction").get(f[ag])||f[aA]&&await game.files("Character").get(f[aA]),a=e?e[ac]+(/s$/.test(e[ac])?"'":"'s"):"another crew's"
if(!t[a9])return{ship:f[ac],tell_them:N(a+" ship")}
throw new Error(N(a+" ship")+" When "+(e?e[ac]:"her owner")+" sells or gives her, or the crew took her as a prize, run Shop again with the same new_ship and from_owner: true. Otherwise tell the player she is not theirs to take, then play the scene.")}const V=Object.keys(L).indexOf(t[ay]),K=!t[a9]||y&&!g?null:await M(game,a),Q=t[a9]&&(K||R)&&t[aH]||0,X=Q?await l(K?K.purse:I(f,a)?(await j(game,f[ag],a.pc))[ag]:null,f,Q,f[ac]):null,Y=$&&await game.files("Ship Hull Profile").get(V<6?"Small Hull":V<10?"Medium Hull":"Large Hull"),Z=t[a9]&&!q&&(!D||t[a1]&&J(e,t.port,await z(game,e)))
R&&(delete T[f[aa]],await v(game,aj,Object.keys(T)[ab]?T:null))
const ee=b(f)
await S(game,f,$?{food:-ee.food,water:-ee[bD],ammo:-ee.ammo}:{},null,{current_location:t.port,...$?{heading:"",destination:"",currentState:"",ship_type:t[ay],base_speed:L[t[ay]][0],capacity:L[t[ay]][1],hull:80,condition:"Good",hull_profile:O(Y,"ship-hull-profile")}:{},...R?{hull:80,condition:"Good"}:{},...K?{faction:K[ag],captain:K[aA]}:g&&!t[a9]?{faction:null,captain:null}:{}}),Z&&await scripts.sailPlan({by:a1,ship:f[ac],on_ship:!0})
const te={...p},ae=O(f,av)
return m&&delete te[m],await v(game,ak,{asked:te,done:{...u,[f[aa]]:r},named:{...w,[i]:ae,...g?{[g]:ae}:{}},crew:await E(game,a,(c[a9]||[])[ad](e=>e[af]!==ae[af]),t[a9]?[ae]:[])}),{ship:f[ac],price:Q,purse:X,tell_them:f[ac]+(t[a9]?" is the crew's ship":" is a "+($?t[ay]:f[ay]))+", at "+t.port+a8+(t[a9]&&q?bd+q[av]+" until this voyage ends.":""),next:!t[a9]||Z?"":t[a1]&&D&&!q&&!h(o(e),f)?aP+H(t.port):U(f[ac])}}(game,r,t[bk],c),!l[aH]){const{next:e,purse:t,...a}=l
return{...a,tell_them:a.tell_them+(e||"")}}t={pay:{amount:l[aH],for:l[av]},ship:l[av]}}if(t.browse){const e=o(r),i=e&&e[bs][a0](e=>a3===e[br])
let s=[n(t.browse[aF]),r&&r[aF]&&r[aF][bn],i&&i.text].map(a)[a0](e=>null!=e)
if(null==s){const e=await game.playerCharacter()
s=e&&e.level||10}return async function(game,e,t,a){const i=e=>X(game,e),r=e=>String(e||"")[ai]().normalize("NFD")[au](/[\u0300-\u036f]/g,"")[au](/['’"]/g,"")[au](/[^\p{L}\p{M}\p{N}]+/gu,"-")[au](/^-|-$/g,""),o=n(e[aF])||t&&t[aF]&&t[aF][bn]||""
let s=r(o)
const l=(await i(bf))[bN](await i(bg)).map(e=>({c:e,m:/^(.*) \[([^\]]*)\]$/.exec(e[1]||"")}))[ad](e=>e.m),h=l[a0](e=>e.m[2]===r(o)||r(e.m[1])===r(o))||l[a0](e=>String(e.c[6]||"")[aI](";").map(r)[ah](r(o)))
h&&(s=(h.c[2]||"")[aI](";")[0]||h.m[2])
const c=U(a),p=String(e.tag||"")[ai]()[aI](/[^a-z0-9-]+/)[ad](e=>e[ab]>2),u=(await i(bu)).map(t=>{const a=/^(.*) \[([^\]]*)\]$/.exec(t[1]||""),n=String(t[3]||"")[aI](aP),i=t[2]?t[2][aI](";"):[],r=Number(t[6])||0,o=G[a0](e=>n[ah](e))
if(!a||!o||G.indexOf(o)>c||!(r>0)||V(a[1])||n[ah](bB)||n[ah](aW)||n[ah](bO))return null
if(e.max_price&&r>e.max_price)return null
const l=p[ad](e=>n[a4](t=>t[aI]("-")[ah](e))||String(t[4])[ai]()[ah](e))[ab]
return p[ab]&&!l?null:{name:a[1],price:r,rarity:o,local:i[ah](s),kind:n[0]+(n[ah](b$)?"-worn":""),score:2*l+(i[ah](s)?3:i[ab]?-1:0)+Number(t[5])/3}})[ad](Boolean),w=p[ab]?u.sort((e,t)=>t.score-e.score)[aD](0,8):function(e){const t=new Map
for(const a of e[aD]().sort((e,t)=>t.local-e.local||e[aH]-t[aH]||(e[bn]<t[bn]?-1:1)))t.has(a.kind)||t.set(a.kind,[]),t.get(a.kind)[bb](a)
const a=[...t[bK]()],n=[]
for(let e=0;n[ab]<8&&a[a4](e=>e[ab]);e++){const t=a[e%a[ab]]
t[ab]&&n[bb](t.shift())}return n}(u)
return{for_sale:w[ab]?w.map(({name:e,price:t,rarity:a,local:n})=>({name:e,price:t,rarity:a,local:n})):null,tell_them:w[ab]?"For sale here (pace "+a+"): "+w.map(e=>e[bn]+aP+Q(e[aH])+bi+(e.local?" (local)":""))[aN](bC)+". To buy: Run Shop with buy: [<names>]."+(p[ab]?"":" For one kind of goods: Run Shop with browse: {tag: <word>}."):"Nothing fits for sale here.",next_call:null,run_again:null}}(game,t.browse,r,s)}let{ship:y,faction:$,refused:A,no_ship:Y,member:Z,aboard:ee,nobody:te,guest:ae}=await N(game,r,t[av],t[ba],c)
if(t[ba])return{faction_id:$?$.$id:null,...A?{refused:A}:{},...null!=Y?{no_ship:Y}:{}}
const ne=t.food||t[bD]||t.ammo||t[bZ],ie=!l&&!t.pay&&!t[ba]&&(ne||t.buy?.[ah](aS))
if(ie&&!y&&!ae&&!te&&!t[av]){const e=await u(game,r,await k(game,aj)),t=e?await N(game,r,e,!0,c):{}
t[av]?({ship:y,faction:$}=t):({guest:ae,member:Z,aboard:ee,nobody:te}=t)}const re=ie&&!!ae&&await d(game,ae,c||=await f(game,r))
if(ie&&ae&&!re&&t[av]){const{mine:e}=await x(game,r,c)
if(e[ab]&&ne)throw new Error(ae[ac]+" is not the crew's. Run Shop again with ship: "+e.map(e=>e[ac])[aN](bz)+al)
e[ab]||(y=ae)}re&&(y=ae),ae&&y===ae&&($=null)
const oe=l||$||y||Z?null:(await F(game,r,c||(c=await f(game,r)))).kitty
l&&($=l.purse)
const se=async()=>{y!==ae||!re||s(o(r))[ab]||await u(game,r,await k(game,aj))!==y[ac]||(await x(game,r,c)).mine[a4](e=>e[ac]!==y[ac])||await scripts.sailPlan({by:a1,ship:y[ac],on_ship:!0})}
if(t[bZ])return async function(game,e,t,a,n,r,o){if(Object[aT](t)[a4](([e,t])=>![bZ,av,bh][ah](e)&&t&&!(Array.isArray(t)&&!t[ab])))throw new Error("Run load on its own, then the rest in a second Shop run. Nothing was changed.")
if(!a)throw new Error(n?R(n):"No ship to load. Run Shop again with the same load and ship: <the crew's, or one they serve on>. With neither, play the scene. Nothing was changed.")
const s=await B(game,a,a[ac])
if(s)throw new Error(s+a$)
const l=t[bh]?await i(game,ax,t[bh],aQ,bh,"Leave who out for the player's character."):await game.playerCharacter(),h=await game.files("Equipment").get("Ship Rations"),c=e=>(e||[]).map(e=>({...e})),p=e=>w(e[b_],h),u=c(l?.[aM]),f=c(r?.[aJ])
let m=t[bZ]
for(const e of[u,f])for(const t of e)if(p(t)){const e=Math.min(m,t[an]||0)
t[an]-=e,m-=e}const d=t[bZ]-m
if(!d)throw new Error((l?l[ac]:bR)+' has no Ship Rations in the pack. If the crew\'s Stash holds some, run Shop with take: ["Ship Rations"] and who, then load. Otherwise run Shop with buy: ["Ship Rations"], or play the scene. Nothing was changed.')
const g=e=>e[ad](e=>(e[an]||0)>0)
l&&await l[aC]({inventory:g(u)}),f[a4](p)&&await r[aC]({resource_stash:g(f).map(e=>({item:e[b_],quantity:e[an]}))}),await o()
const y=await S(game,a,{food:7*d,water:7*d},await T(game,await game.currentState.get(),a))
return{ship:a[ac],tell_them:d+aB+a[ac]+"'s stores"+(m?" (all there are)":"")+": Food "+y.food+", Water "+y[bD]+". Play on."}}(game,0,t,y,te,$,se)
if(t.pay){const e=Math[a5](Number(t.pay[az])||0),a=String(t.pay.for||"").trim()[aD](0,80)
if(!(e>0&&a))throw new Error("Run Shop again with pay: {amount: <Beri above 0>, for: <what is paid>}. Nothing was changed.")
if(["buy",bP,bQ,bj][a4](e=>(t[e]||[])[ab])||t.food||t[bD]||t.ammo)throw new Error("Run pay on its own, then the rest in a second Shop run. Nothing was changed.")
const n=t.pay.to?await game.files("Character").get(t.pay.to):null,o=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),s="Paid "+Q(e)+" Beri for "+a+(t.pay.to?bY+(n?n[ac]:t.pay.to):"")
let h,p=null
const u=c?.pc||await game.playerCharacter(),w=$||oe,f=!t[bh]||($?.[am]||0)>=e?u:await i(game,ax,t[bh],aQ,bh,"Leave who out: the player's character pays.")
if(!w&&!f)throw new Error("No crew ship and no player's character. Run Shop again with who: <the one who pays> and the same pay.")
const m=l?$:P(w,f,e,a,u)
if(!m&&n&&n.$id===f.$id)throw new Error(f[ac]+" can't pay themselves. Run Shop again with who: <another Character who pays>. Nothing was changed.")
if(m)h=(m[am]||0)-e,await H(0,0,m,{resource_beri:h},{day:o,key:bA,beri:-e,entry:s[aD](0,300)})
else{p=f
const t=p[aZ]||{amount:0,debt:0,currency:a2}
h=(t[az]||0)-e,await p[aC]({wealth:{...t,amount:h}})}if(n&&(!p||n.$id!==p.$id)){const t=n[aZ]||{amount:0,debt:0,currency:a2}
await n[aC]({wealth:{...t,amount:(t[az]||0)+e}})}return{done:[s],paid:Q(e),received:"0",purse:h,owner:p?p[ac]:null,left:h,tell_them:(l?l.tell_them+aP:"")+s+bW+(p?(w||l?p[ac]+aL:"")+p[ac]+aO:ap)+Q(h)+a7+(l?.next||""),run_again:null,next_call:null}}const le={}
for(const e of["buy",bP,bQ,bj])(t[e]||[])[ab]>10&&(le[e]=t[e][aD](10))
const he=(t.buy||[])[aD](0,10),ce=(t[bP]||[])[aD](0,10),pe=(t[bQ]||[])[aD](0,10),ue=(t[bj]||[])[aD](0,10)
let we=Object.keys(le)[ab]?"Run Shop again with "+Object.keys(le).map(e=>e+bG+JSON[ao](le[e]))[aN](bo)+[bh,aR,aF,av,bS,...le[bj]?[aw]:[]][ad](e=>null!=t[e]).map(e=>bo+e+bG+JSON[ao](t[e]))[aN]("")+" (only the first 10 of a list are done in one run).":null,fe=t.food||0,me=t[bD]||0,de=0
const ge=t.ammo||0
let ye=!$
const be=fe||me||ge
if(Z&&(pe[ab]||ue[ab]))throw new Error(ee+"'s purse is "+Z+"'s, closed to all but its boss. Tell the player gear and stores can be bought with their own Beri, then play the scene. Nothing was changed.")
if(be&&y){const e=await B(game,y,y[ac])
if(e)throw new Error(e+a$)}if(be&&!y){const e=await B(game,null,t[av])
if(e)throw new Error(e)
if(te)throw new Error(R(te))
const a=t[av]?"":(await x(game,r,c||(c=await f(game,r)))).mine.map(e=>e[ac])[aN]("|"),n=t[av]||a?[]:s(o(r)).map(e=>e.ref)[ad](e=>e?.[bn]),i=n[0]?await game.files("Ship").getMany(n.map(e=>e[af]?e:e[bn])):[],l=n[a0]((e,t)=>!i[t])
if(a||l)throw new Error(g(aQ,a?"":l[bn],a))}if(!y&&be&&(oe||!ye))throw new Error("Food, water and ammo need a crew-owned ship. If they serve on a ship, run Shop again with ship: <her name>. Otherwise tell the player stores can't be bought without one, then play the scene. Nothing was changed.")
if(!oe&&!y&&!be&&ue[ab]&&c?.pf&&!(await j(game,c.pf,c.pc))[ag]&&!(await F(game,r,c)).owns)throw new Error(c.pf[ac]+"'s purse is closed to all but its boss. Tell the player each keeps their own Beri, then play the scene. Nothing was changed.")
if(!oe&&!y&&!be&&(pe[ab]||ue[ab])&&!c?.r)throw new Error("No crew purse: Party's Player faction is empty. If the crew has a Faction file, link it there and run Shop again. If not, play the scene: each keeps their own Beri. Nothing was changed.")
if(ye&&(!oe&&(pe[ab]||ue[ab])||!y&&be))throw new Error((y?"Take and pool need a crew purse: "+y[ac]+(y===ae?" is not the crew's":" has no Faction")+". Tell the player only gear and stores can be bought":"Food, water, ammo, take and pool need a crew-owned ship. If they serve on a ship, run Shop again with ship: <her name>. Otherwise tell the player only gear can be bought without a crew ship")+", then play the scene. Nothing was changed.")
if(!(he[ab]||ce[ab]||pe[ab]||ue[ab]||fe||me||ge))throw new Error("Nothing to do. Put one of these inside input: pay: {amount, for}, price: <word>, new_ship: {name, ship_type, port, crew, price}, buy, sell or take: [<Equipment names>], pool: [<names>], or food, water or ammo: <N>.")
if(pe[ab]&&!t[bh])throw new Error("Run Shop again with who: <the crew member who gets the gear>, and the same take.")
let Se=t[bS]||1,$e=null,_e=!1
const ke=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),ve=o(r),Ne=ve&&ve[bs][a0](e=>"text"===e.kind&&a3===e[br]),Ie=Ne?Ne.text:"",je=r&&r.travel
let xe=null
for(const e of[n(t[aF]),r&&r[aF]&&r[aF][bn],je&&je.from,je&&je.to,Ie])if(xe=a(e),null!=xe)break
if(null==xe){const e=await game.playerCharacter()
xe=e&&e.level||10}const Ce=U(xe),Ee=t[aR]?await game.files("Character").get(t[aR],{include:[aM]}):null
t[aR]&&!Ee&&await i(game,ax,t[aR],aQ,aR,"A shopkeeper with no Character sheet: leave trader out (the port's stock).")
const Te=Ee&&(Ee[aK]||(Ee.factionTies||[])[0])||null
if(Te){const e=(r&&r[aV]||[])[a0](e=>"Party"===e[bn]),t=e&&e[bs][a0](e=>b2===e.kind&&bp===e[br]),a=t&&t[aT]&&t[aT][0]&&t[aT][0].ref?String(t[aT][0].ref[bn]||""):"",n=a?await game.files("Faction").get(a):null,i=n?await game.files("Faction").get(Te):null,o=i&&(i.relations||[])[a0](e=>e[ag]&&"object"==typeof e[ag]&&e[ag][af]===n[aa]),s={allied:.8,friendly:.9,wary:1.25,rival:1.25,hostile:1.5}
if(o&&"at_war"===o[bT]&&(he[ab]||fe||me||ge))throw new Error(Ee[ac]+" will not trade with the crew: "+i[ac]+" is at war with them. Tell the player "+Ee[ac]+" refuses to sell, then play the scene. Nothing was changed.")
o&&s[o[bT]]&&(Se=Math[a5](Se*s[o[bT]]*100)/100,$e=i[ac]+bc+o[bT]+" toward the crew: prices x"+s[o[bT]]+a8)}const Be=[...new Set([...he,...ce,...pe])],Re=Be[ab]?await game.files("Equipment").getMany(Be):[],Le=new Map(Be.map((e,t)=>[e,Re[t]])),Oe=Be[ad](e=>!Le.get(e))
if(Oe[ab]){const e=await game.files("Ego").getMany(Oe)
Oe.forEach((t,a)=>{e[a]&&Le.set(t,e[a])})}const Me=Be[ad](e=>!Le.get(e))
if(Me[ab])throw new Error("No Equipment or Ego called: "+Me[aN](bo)+". Run Shop again with the exact Equipment names (search Equipment for them); nothing was changed.")
const qe=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[af]===t[aa]||e.slug===t.$slug),Pe=Math[a5](e.food*Se),Fe=Math[a5](e[bD]*Se),We=Math[a5](e.ammo*Se),Ae=he.reduce((e,t)=>e+Math[a5]((Le.get(t)[bv]||0)*Se),0)+fe*Pe+me*Fe+ge*We,Je="Run Shop again with sell alone, then run the rest in a second Shop call. Nothing was changed."
if(oe&&(pe[ab]||ue[ab]||he[ab]&&(oe[am]||0)>=Ae)){if(ce[ab])throw new Error(Je)
$=oe,ye=!1}if($&&!pe[ab]&&!ue[ab]&&Ae>($[am]||0)+ce.reduce((e,t)=>e+Math[a5]((Le.get(t)[bv]||0)/2),0)){const e=t[bh]?await game.files("Character").get(t[bh]):await game.playerCharacter()
if((e?.[aZ]?.[az]||0)>=Ae){if(ce[ab])throw new Error(Je)
$=null,ye=!0,_e=!0,we&&(we+=" Keep who: "+JSON[ao](e[ac])+a8)}}const ze=!t[bh]
if(ye&&!t[bh]){const e=await game.playerCharacter()
if(!e)throw new Error("No crew ship and no player's character. Run Shop again with who: <the buyer>.")
t={...t,who:e[ac]}}const De=t[bh]?await game.files("Character").get(t[bh],{include:[aM]}):null
if(t[bh]&&!De&&await i(game,ax,t[bh],aQ,bh,"Leave who out to use the Stash."),Ee&&De&&Ee.$id===De.$id)throw new Error("The trader and who are the same person. Run Shop again with trader: <the shopkeeper> and who: <the buyer>. Nothing was changed.")
let He=De?(De[aM]||[]).map(e=>({...e})):null
const Ge=Ee?(Ee[aM]||[]).map(e=>({...e})):null
let Ue=ye?[]:($[aJ]||[]).map(e=>({...e}))
const Ve=(e,t)=>{const a=e[a0](e=>qe(e[b_],t))
a?a[an]=(a[an]||0)+1:e[bb]({item:t,quantity:1})},Ke=(e,t)=>{const a=e[a0](e=>qe(e[b_],t)&&(e[an]||0)>0)
return!!a&&(a[an]-=1,!0)}
let Qe=0,Xe=0,Ye=0,Ze=0
const et=[],tt=[]
for(const e of he){const t=Le.get(e)
if(Ee){if(!(t[bv]>0)){tt[bb](t[ac]+" has no price; "+Ee[ac]+" will not sell it.")
continue}if(!Ke(Ge,t)){tt[bb](Ee[ac]+b0+t[ac]+" to sell.")
continue}}else{if(!(t[bv]>0)||!G[ah](t.rarity)||K(t)){tt[bb](t[ac]+" is not for sale here: only a trader who holds it can sell it.")
continue}if(G.indexOf(t.rarity)>Ce){tt[bb](t[ac]+" ("+t.rarity+") is not sold in a port this early on the route.")
continue}}Qe+=Math[a5](t[bv]*Se),Ee&&(Ye+=Math[a5](t[bv]*Se)),aS!==t[ac]||!y||!de&&await B(game,y,y[ac])?(Ve(De?He:Ue,t),et[bb]("bought "+t[ac]+(aS===t[ac]?De||!$&&!oe?" (in the pack; Shop with load puts it aboard a ship)":" (in the Stash)":""))):de+=1}for(const e of ce){const t=Le.get(e)
if(ze&&oe&&!He?.[a4](e=>qe(e[b_],t)&&e[an]>0)&&(oe[aJ]||[])[a4](e=>qe(e[b_],t)&&e[an]>0))throw new Error(t[ac]+" lies in the Stash. Run Shop again with take: "+JSON[ao]([t[ac]])+" and who: <a crew member>, then sell with that who. Nothing was changed.")
t[bv]>0?Ke(De?He:Ue,t)?(Xe+=Math[a5](t[bv]/2),Ee&&(Ve(Ge,t),Ze+=Math[a5](t[bv]/2)),et[bb]("sold "+t[ac])):tt[bb]((De?De[ac]:bR)+b0+t[ac]+a8):tt[bb](t[ac]+" has no price; no merchant buys it.")}for(const e of pe){const t=Le.get(e)
Ke(Ue,t)?(Ve(He,t),et[bb](De[ac]+" takes "+t[ac])):tt[bb]("The Stash has no "+t[ac]+a8)}if(tt[ab])throw new Error(tt[aN](aP)+" Tell the player in one line what can't be bought or sold here, then play the scene. Nothing was changed.")
const at={}
if(De)for(const e of ce){const t=Le.get(e)
if(He[a4](e=>qe(e[b_],t)&&(e[an]||0)>0))continue
const a={...at[aY]||De[aY]||{}}
let n=!1
for(const e of["weapon",b5,b$])a[e]&&qe(a[e],t)&&(a[e]=null,n=!0)
const i=a[a_]||[]
i[a4](e=>qe(e,t))&&(a[a_]=i[ad](e=>!qe(e,t)),n=!0),n&&(at[aY]=a)}Qe+=fe*Pe+me*Fe+ge*We
const nt=[]
if(ue[ab]){const e=await game.files("Character").getMany(ue),a=new Set
for(let n=0;n<ue[ab];n++){const r=e[n]
if(r||await i(game,ax,ue[n],aQ,bj,"Leave them out of pool."),a.has(r.$id))continue
a.add(r.$id)
const o=r[aZ]||{amount:0,debt:0,currency:a2},s=t[aw]||o[az]
!t[aw]||(o[az]||0)>=s?s>0&&(Xe+=s,nt[bb]({p:r,w:o,amt:s}),et[bb](r[ac]+" puts in "+Q(s))):tt[bb](r[ac]+aO+Q(o[az]||0)+" Beri, less than pool_amount "+Q(s)+a8)}if(tt[ab])throw new Error(tt[aN](aP)+" Run Shop again with a smaller pool_amount, or leave them out of pool. Nothing was changed.")}const it=ye?De[aZ]||{amount:0,debt:0,currency:a2}:null,rt=ye?it[az]||0:$[am]||0,ot=rt+Xe-Qe
if(ot<0){const e=ye&&oe?ap+Q(oe[am]||0)+bI:"",a=!oe&&ye||!(he[ab]||fe||me||ge)||ue[ab]?t[aw]&&1===nt[ab]&&(nt[0].w[az]||0)>=t[aw]-ot?"Run Shop again with pool_amount: "+(t[aw]-ot)+al:D:q([De,await game.playerCharacter()],Qe-Xe-((ye?oe:$)[am]||0))
throw new Error(e+(ye?De[ac]+aO:ap)+Q(rt)+bi+(Xe?" (+"+Q(Xe)+(ue[ab]?ce[ab]?" from sales and the pool":" from the pool":" from sales")+")":"")+bC+(1!==he[ab]||ce[ab]||fe||me||ge?"this costs ":"the item costs ")+Q(Qe)+bW+a)}fe+=7*de,me+=7*de
const st=Ee?Ee[aZ]||{amount:0,debt:0,currency:a2}:null
if(Ee&&(st[az]||0)+Ye<Ze)throw new Error(Ee[ac]+" has only "+Q((st[az]||0)+Ye)+" Beri to buy with; the sale asks "+Q(Ze)+". Tell the player "+Ee[ac]+" can't pay that much, then play the scene. Nothing was changed.")
const lt=async()=>{if(!Ee||!he[ab]&&!ce[ab])return
const e={}
for(const t of he){const a=Le.get(t)
if(!a||Ge[a4](e=>qe(e[b_],a)&&(e[an]||0)>0))continue
const n={...e[aY]||Ee[aY]||{}}
let i=!1
for(const e of["weapon",b5,b$])n[e]&&qe(n[e],a)&&(n[e]=null,i=!0)
const r=n[a_]||[]
r[a4](e=>qe(e,a))&&(n[a_]=r[ad](e=>!qe(e,a)),i=!0),i&&(e[aY]=n)}await Ee[aC]({inventory:Ge[ad](e=>(e[an]||0)>0).map(e=>({...e,item:e[b_]})),wealth:{...st,amount:(st[az]||0)+Ye-Ze},...e})}
if(ye)return await lt(),await De[aC]({wealth:{...it,amount:ot},inventory:He[ad](e=>(e[an]||0)>0).map(e=>({...e,item:e[b_]})),...at}),(fe||me||ge)&&(await se(),await S(game,y,{food:fe,water:me,ammo:ge},await T(game,await game.currentState.get(),y)),et[bb]((de?de+aB+y[ac]+aE:y[ac]+aE)+"Food +"+fe+bU+me+b1+ge)),{standing:$e,done:et,paid:Q(Qe),received:Q(Xe),purse:ot,owner:De[ac],tell_them:et[aN](bC)+bW+((_e||oe)&&Qe?De[ac]+aL:"")+De[ac]+aO+Q(ot)+a7,run_again:we,next_call:null}
for(const{p:e,w:t,amt:a}of nt)await e[aC]({wealth:{...t,amount:t[az]-a}})
await lt(),De&&(he[ab]||ce[ab]||pe[ab])&&await De[aC]({inventory:He[ad](e=>(e[an]||0)>0).map(e=>({...e,item:e[b_]})),...at}),(fe||me||ge)&&(await S(game,y,{food:fe,water:me,ammo:ge},await T(game,await game.currentState.get(),y)),et[bb]((de?de+aB+y[ac]+aE:y[ac]+aE)+"Food +"+fe+bU+me+b1+ge))
const ht={resource_beri:ot}
De&&!pe[ab]||(ht[aJ]=Ue[ad](e=>(e[an]||0)>0).map(e=>({item:e[b_],quantity:e[an]})))
const ct=Xe-Qe
return await H(0,0,$,ht,{day:ke,key:bA,beri:ct,entry:et[aN](bC)[aD](0,300)}),{done:et,paid:Q(Qe),received:Q(Xe),purse:ot,tell_them:et[aN](bC)+". The crew purse holds "+Q(ot)+a7,standing:$e,run_again:we,next_call:null}},card(e){return"faction_id"in e||!Array.isArray(e.done)?null:(t=((e,t,a,n,i)=>{const r=(e,t)=>Z({direction:"horizontal",gap:"sm",justify:"between",className:"flex-nowrap"},[Y(e[0],b6,t),Y(e[1],b6,t+" font-bold")])
return Z({gap:bE,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/49c144ed-cfc1-4ff0-8b7f-3d38e4390843",className:"relative self-center w-72 h-56 shrink-0 pt-11"},[Z({gap:bE,className:"w-44"},[Y("Receipt · in Beri","#5a3a1a","text-center text-xs tracking-widest uppercase"),Y(t,"#2b1a0e","truncate text-center text-base font-serif font-bold italic"),...a.map(e=>r(e,b7)),Z({gap:bE,className:"mt-2"},[r(n,"text-base font-serif")])]),i?ee(i):null])})(0,e.owner||"Crew purse",[["Paid",e.paid],["Received",e.received]],["Holds",Q(e.purse)],"0"!==e.paid?"Paid":"0"!==e.received?"Sold":null),a=e.done[ab]?[(n=e.done[aN](bC),Z({gap:bE},[Y("Done","#fcd34d","font-serif font-bold"),n?Y(n,"#d9c9a3",b7):null]))]:[],Z({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[t][bN](a)))
var t,a,n}})

