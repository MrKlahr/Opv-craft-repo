// $craft {"referenceId":"01a1e341-6daf-7010-a0d6-1fbb1e0d9565","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="$name",ad="filter",af="referenceId",ag="includes",ah="faction",ai="toLowerCase",aj="New ships",ak="resource_beri",al="Lost ships",am=". Nothing was changed.",an="stringify",ao="The crew purse holds ",ap="current_location",aq="quantity",ar="Sail voyage",au="replace",av="pool_amount",aw="ship_type",ax="ship",ay="amount",az="Character",aA="slice",aB="place",aC="No Ship called ",aD="update",aE="price",aF="split",aG="captain",aH=" paid from their own Beri. ",aI=" has ",aJ="join",aK=" ",aL="trader",aM="the crew's ship already",aN="trackers",aO="named-blade",aP=" The crew still sails ",aQ="equipped",aR="wealth",aS="inventory",aT="accessories",aU="find",aV="Beri",aW="Course & Destination",aX="Shop",aY="entries",aZ="round",a$="resource_stash",a_=" Ship Rations into ",a0="Ship pins",a1=" Beri.",a2=".",a3="primaryFaction",a4="crew",a5=" is ",a6="sail",a7="push",a8=" The crew sails ",a9="Index - Places 1",ba="Index - Places 2",bb="some",bc=" Beri",bd="pool",bf="new_ship",bg="The crew sails ",bh="fileTypeSlug",bi="name",bj=", ",bk="Player faction",bl="set up already",bm="label",bn="fields",bo="Pending berth",bp="Index - Items",bq="value",br=" again with ",bs="marks",bt="shop",bu="unique",bv="; ",bw="none",bx="Leaves port",bz="'s stores: ",bA=": ",bB=" and ",bC=" Beri and ",bD=" waits at ",bE="values",bF="character",bG="Sail plan",bH="concat",bI="who",bJ="signature",bK="sell",bL="take",bM="price_factor",bN="stance",bO=", Water +",bP=" or ",bQ=". ",bR="sold",bS=" to ",bT="water",bU="worn",bV=" has no ",bW=", Ammo +",bX="records",bY="On Ship",bZ="$fileTypeSlug",b$="resolve_purse",b_="offhand",b0="#3a2414",b1="text-sm"
const e={food:300,water:100,ammo:1e3},t=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],a=e=>{const a=(e=>String(e||"")[ai]()[au](/dress[\s-]*rosa/g,"dressrosa")[au](/fish[\s-]*man/g,"fish-man"))(e),n=t[aU](([e])=>a[ag](e))
return n?n[1]:null},n=e=>{const t=String(e||"").trim(),a=/#[0-9a-f]{6,}$/i.test(t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/.test(t)?t[au](/#[0-9a-f]+$/i,"")[aF]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[aA](1))[aJ](aK):e}
async function i(game,e,t,a,n,i){const r=t?await game.files(e).get(t):null
if(r)return r
const o=e[ai]()[au](/ /g,"-"),s=e=>String(e||"")[ai]()[aF](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e[ab]>2),l=((await game.currentState.get()).people||[])[ad](e=>e.file&&e.file[bh]===o).map(e=>e[bi]),c=t&&az===e?await game.files("NPC").get(t):null,h=c?[]:t?l[ad](e=>{const a=s(t),n=s(e),[i,r]=a[ab]<n[ab]?[a,n]:[n,a]
return i[ab]>0&&i.every(e=>r[ag](e))}):l,p=1===h[ab]?h[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+a2+(c?aK+c[ac]+" has an NPC file and no Character sheet: "+a+" needs a Character sheet."+(i?"":" Leave "+c[ac]+" out."):p?" Run "+a+br+n+bA+p+a2:"")+(!c&&l[ab]>(p?1:0)?" Here with a sheet: "+l[aJ](bj)+a2:"")+(i?aK+i:c||p?"":" Give "+n+" the exact name of a "+e+" sheet, or leave it out."))}const r=e=>bX===e.kind&&"Vessel"===e[bm],o=e=>e[aN][aU](e=>bY===e[bi]),s=e=>e?.[bn]?.[aU](r)?.[aY]||[],l=e=>[ax,"ship-compartment"][ag](e[aB]?.file?.[bh]),c=(e,t)=>{const a=s(e)
return a[aU](e=>e.ref?.[af]===t[aa])||a[aU](e=>!e.ref?.[af]&&[t[ac],t.$slug][bb](t=>String(t)[ai]()===String(e.ref?.[bi])[ai]()))},h=(e,t)=>e.map(e=>{const a=r(e)&&(c({fields:[e]},t)||{fields:[{kind:"text",label:"Condition",text:t.condition||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[bi]?a.ref:{fileTypeSlug:ax,name:t[ac],referenceId:t[aa]}}]}:e}),p=async(game,e)=>{const t=e[aB]?.file
return l(e)?ax===t[bh]?t:(await game.files("Ship Compartment").get(t))?.ship:null},u=async(game,e,t)=>{const a=await p(game,e),n=a&&await game.files("Ship").get(a)
return t?.[n?.[aa]]?"":n?.[ac]||""},w=(e,t)=>!!e?.[af]&&e[af]===(t?.[aa]||t?.[af])
async function f(game,e){const t=e[aN][aU](e=>"Party"===e[bi])?.[bn][aU](e=>bk===e[bm])?.[aY]?.[0]?.ref,a=await game.playerCharacter(),n=t&&await game.files("Faction").get(t[af]||t[bi])
return Object.assign(e=>w(e[aG],a)||w(e[ah],t?n:a?.[a3]),{r:t,pf:n,pc:a})}const m=async(game,e)=>{const t=await $(game),a=t?.[bs]?.[al]||{},n=t?.jobs?.[ar]?.[ax]||await u(game,e,a),i=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bi])[ad](Boolean)
if(n||!i[0])return n
const r=[...new Map((await game.files("Ship").getMany(i)).map(e=>e&&!a[e[aa]]&&[e[aa],e]).filter(Boolean))[bE]()],l=r[1]?r[ad](await f(game,e)):r
return 1==l[ab]?l[0][ac]:""}
function d(e,t,a,n,i){const r=br+(i||ax),o=String(a||"")[aF]("|")
return(t?aC+t+a2:a?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+aK+(a?"Run "+e+r+bA+(o[1]?"the player's pick of "+o[aJ](bP):a)+a2:n?"Run "+e+r+" left out.":"Run Shop with new_ship: name, ship_type, port and crew true. Then run "+e+r+": <its name>.")}const g={food:"Food",water:"Water",ammo:"Cannon Ammo"},y=e=>{const t=e?.supplies||{},a={}
for(const e in g)a[e]=Math.max(0,Math.floor(t[e]||0))
return a}
async function b(game,e,t,a,n){const i=y(e),r={},o={}
for(const e in i)r[e]=Math.max(0,i[e]+Math.floor(t[e]||0)),o[e]=i[e]-r[e]
return await e[aD]({...n,supplies:{...e.supplies,...r}}),a&&await((game,e,t,a)=>{const{name:n,...i}=e
return c(e,a)&&game.currentState.update({trackers:{"On Ship":{...i,fields:h(t,a)}}})})(game,a,((e,t)=>e.map(e=>{const a="count"===e.kind&&Object.keys(g)[aU](a=>g[a]===e[bm]&&null!=t[a])
return a?{...e,value:t[a]}:e}))(a[bn],r),e),{...r,took:o}}const S="Script Memory",$=async(game,e)=>await game.files(S).get(S)||(e?await game.files(S).create({name:S,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_=(game,e)=>(async(game,e,t)=>{const a=await $(game,!1),n=a&&a[bs]&&a[bs][t]
return null==n?null:JSON.parse(JSON[an](n))})(game,0,e),k=(game,e,t)=>async function(game,e,t,a){const n=await $(game,!0),i={...n&&n[bs]||{}}
if(null==a||""===a){if(!(t in i))return
delete i[t]}else i[t]=a
await n[aD]({[e]:i})}(game,bs,e,t),v=(e,t)=>t.r?w(e[ah],t.pf):t(e)
async function N(game,e,t){const a=e&&(e[aa]?e:await game.files("Faction").get(e))
return a?a.treasury_closed&&!w(a.boss,t)?{member:a[ac]}:{faction:a}:{missing:!!e}}async function I(game,e,t){const a=await $(game),n=a?.[bs]?.[al]||{},i=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bi])[ad](Boolean),r=[...i,...a?.[bs]?.[aj]?.[a4]||[],a?.jobs?.[ar]?.[ax],await u(game,e,n)][ad](Boolean),l=r[0]?await game.files("Ship").getMany(r):[],c=new Map
l.forEach((e,t)=>{!e||n[e[aa]]||c.has(e[aa])||c.set(e[aa],[e,t<i[ab]])})
const h=[...c[bE]()],p=h.map(e=>e[0])[ad](t)
return{mine:p,said:(p[0]?p:h[ad](e=>e[1]).map(e=>e[0])).map(e=>e[ac])[aJ]("|")}}async function j(game,e,t){const a=s(o(e)).map(e=>e.ref)[ad](e=>e?.[af])
if(!a[0])return
const n=await _(game,aj)||{},i=n[a4]||[],r=(await game.files("Ship").getMany(a)).filter(e=>e&&t(e)&&!i[bb](t=>t[af]===e[aa]))
r[0]&&await k(game,aj,{...n,crew:await x(game,t,i,r.map(e=>B(e,ax)))})}async function x(game,e,t,a){if(!t[0])return a[aA](-20)
const n=await _(game,al)||{},i=await game.files("Ship").getMany(t)
return[...t[ad]((t,r)=>i[r]&&!n[i[r][aa]]&&e(i[r])&&!a[bb](e=>e[af]===t[af])),...a][aA](-20)}const C=async(game,e,t)=>s(o(e))[ab]>1&&await m(game,{trackers:e[aN]})!==t[ac]?null:((e,t)=>{const a=o(e)
return!a||!c(a,t)&&s(a)[bb](e=>e.ref?.[bi])?null:a})(e,t)
async function T(game,e,t){const a=async()=>{const e=await game.currentState.get()
return(await I(game,e,await f(game,e))).mine.map(e=>e[ac])},n=e&&(await _(game,al))?.[e[aa]]?.how
if(n){const t=await a()
return e[ac]+a5+n+bQ+(t[0]?"The crew also has "+t[aJ](bB)+": give ship "+t[aJ](bP)+a2:"The crew has no other ship. Tell the player, then play the scene.")}const i=await _(game,aj)||{},r=i.asked||{}
for(const e of t?[String(t).trim()[ai]()]:Object.keys(r)){const t=r[e]
if(!t||!t[2])continue
const n=await game.files("Ship").get(t[0])
if(n?null==(i.done||{})[n[aa]]:!(await a())[ab])return t[0]+" is not set up yet. Run Shop with new_ship: "+JSON[an](t[2])+a2}return""}const E={Dinghy:[4,2],Rowboat:[3,4],Raft:[3,4],Cutter:[9,20],Sloop:[6,20],Caravel:[8,40],Brigantine:[7,60],Barque:[9,175],Galleon:[7,300],Frigate:[8,300],Warship:[6,850],"Man O' War":[5,4500],Airship:[6,400],Submarine:[6,1500],Ironclad:[7,500],"Snail Ship":[5,5e3]},B=(e,t)=>e?{slug:e.$slug,referenceId:e[aa],fileTypeSlug:t}:null
async function L(game,e){const t=await N(game,e.r?e.pf:e.pc?.[a3],e.pc)
return{faction:B(t[ah],ah),captain:B(e.pc,bF),purse:t[ah]}}const M=(e,t,a=e[aU](e=>(e?.[aR]?.[ay]||0)>=t))=>a?a[ac]+aI+U(a[aR][ay])+" Beri of their own. If the player wants to put the missing "+U(t)+' in the purse, run Shop with pool: ["'+a[ac]+'"], pool_amount: '+t+", then the same call again. If not, play the scene. Nothing was changed.":A
function O(e,t,a,n,i){const r=e?.[ak]||0,o=t?.[aR]?.[ay]||0,s=t?.[ac]||"The buyer"
if(e&&r>=a)return e
if(o>=a)return null
throw new Error((e?ao+U(r)+bC:"")+s+aI+U(o)+" Beri; "+n+" costs "+U(a)+bQ+(e?M([t,i],a-r):A))}async function R(game,e,t,a){const n=(await I(game,e,t)).mine[bb](e=>e[aa]!==a?.[aa])
return{owns:n,kitty:n||!t.pf?null:(await N(game,t.pf,t.pc))[ah]||null}}async function q(game,{due:e,ashore:t,port:a,lost:n}){const i=await $(game)
if(!i)return
const r={...i.jobs},s={...i[bs]},l=r[ar],h=JSON[an]([r,s]),p=n&&n[aa],u=!n||l?.[ax]===n[ac]
let w=!1
if(a&&l&&await((await game.files("Ship").get(l[ax]))?.update({current_location:a})),u){delete r[ar]
for(const t of["Voyage underway","Sailing card",...e||n?["Landfall due"]:[]])delete s[t]}if(n){r[bG]?.input?.[ax]===n[ac]&&(delete r[bG],w=!0),s[bo]?.vesselId===p&&delete s[bo],s[bx]?.[ax]?.[af]===p&&delete s[bx]
const e=s[a0]?.[p]
if(e){const t={...s[a0]}
if(delete t[p],s[a0]=t,e.sea)try{await((await game.files("Location").get(e.map))?.updateMap({pins:{[e.id]:null}}))}catch(e){}}}h!==JSON[an]([r,s])&&await i[aD]({jobs:JSON.parse(JSON[an](r)),marks:JSON.parse(JSON[an](s))})
const m=await game.currentState.get(),d=o(m),g=w?{"Sail confirmation":null}:{}
if(d&&(n?l?u:c(d,n):l&&!m.travel)){const{name:e,...t}=d,a={"Course & Destination":"In port","Voyage & ETA":"Moored"}
g[bY]={...t,fields:d[bn].map(e=>a[e[bm]]?{...e,text:a[e[bm]]}:"Crew & Stations"===e[bm]?{...e,entries:[]}:e)}}if(Object.keys(g)[ab]&&await game.currentState.update({trackers:g}),t&&l){const e=await game.files("Ship").get(l[ax])
e&&(e[ah]||e[aG])&&!(await f(game,m))(e)&&await scripts.sailPlan({by:a6,ship:"",on_ship:!0})}}const P=e=>aK+String(n(e)||"")[ai]()[au](/[^\p{L}\p{M}\p{N}]+/gu,aK).trim()+aK,F=(e,t,n,i)=>!e.travel&&(P(t).trim()?[e[aB]?.[bi],i||null!=a(e[aB]?.[bi])?"":n][bb](e=>P(e)[ag](P(t))):!i),W=async(game,e)=>{const t=await p(game,e)
return t?(await game.files("Ship").get(t))?.current_location:l(e)?"":_(game,"Known place")},A="Tell the player they can't afford it, then play the scene. Money comes only from play. Nothing was changed."
async function J(game,e,t,a,n){const i=(e=>{const t=e[aA](0,20),a=e[aA](20)[ad](e=>e&&e.key&&bt!==e.key)[aA](0,40)
return t[bH](a)})([n,...t.resource_ledger||[]])
await t[aD]({...a,resource_ledger:i})}const z=["common","uncommon","rare"],D=e=>e<=4?0:e<=8?1:2,H=e=>/['’]s\b/.test(String(e||"")),G=e=>H(e[ac])||"ego"===e[bZ]||(e.keywords||[])[bb](e=>bu===e||aO===e),U=e=>Math[aZ](e).toLocaleString("en-US")
async function V(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return String(t&&t.content||"")[aF]("\n")[ad](e=>e.startsWith("- ")).map(e=>e[aA](2)[aF](" | "))}const K=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Q=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),X=e=>K(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards")
export default defineScript({description:"Every purchase, sale, payment and price lookup (price). The crew purse pays what it covers whole, else the character's own Beri: Food, Water and Ammo; gear from a trader or a port, sold at half; Stash gear to a crew member; crew Beri pooled into the purse; pay for a meal, room, fare, bribe or tip; a ship gained (new_ship) or lost (lost_ship).",beforeNarrationTrigger:"The crew asks a price, buys, sells or pays, gets or loses a ship, shares Stash gear or pools Beri.",visibility:"player",input:{pay:{type:"object",optional:true,properties:{amount:{type:"integer",minimum:1},for:{type:"string"},to:{type:"string",optional:true}},description:"Pay Beri: amount, for (a meal, room, fare, bribe, tip), to (optional: the Character who gets it). Run it alone."},resolve_purse:{type:"boolean",optional:true,description:"Look up the crew purse for Loot, Ship Project or World Update. Changes nothing."},crew_ship:{type:"boolean",optional:true,description:"For Sail: the ship the crew sails; with ship, whether she is theirs."},voyage_end:{type:"object",optional:true,properties:{due:{type:"boolean",optional:true},ashore:{type:"boolean",optional:true},port:{type:"string",optional:true}},description:"For Sail: close the voyage. Never run it yourself."},lost_ship:{type:"object",optional:true,properties:{name:{type:"string"},how:{type:"string",enum:["wrecked","sunk","sold","taken"]},to:{type:"string",optional:true},price:{type:"integer",optional:true,minimum:1}},description:"The crew loses a ship. how sold also covers given away. to: new owner (sold or taken). price: a sale's. Run alone."},new_ship:{type:"object",optional:true,properties:{name:{type:"string"},ship_type:{type:"string",enum:["Dinghy","Rowboat","Raft","Cutter","Sloop","Caravel","Brigantine","Barque","Galleon","Frigate","Warship","Man O' War","Airship","Submarine","Ironclad","Snail Ship"]},port:{type:"string"},crew:{type:"boolean"},price:{type:"integer",optional:true,minimum:0},from_owner:{type:"boolean",optional:true,description:"true: her owner sold or gave her to the crew, she is their prize, or they have her back after losing her."},distinct:{type:"boolean",optional:true,description:"true: a new ship, not the listed ship with a near name."},sail:{type:"boolean",optional:true,description:"true: the crew sails another ship and the player chooses to sail her now."}},description:"A ship to get or switch to: name, ship_type, port, crew (true: theirs), price (0 if given; a price: the crew buys her)."},trader:{type:"string",optional:true,description:"The shopkeeper selling or buying, by Character name. Their inventory is the stock; bought gear leaves it."},who:{type:"string",optional:true,description:"Who gets bought or taken gear, sells gear, or pays when the purse can't. Leave out to use the Stash."},buy:{type:"array",optional:true,items:{type:"string"},description:"Equipment to buy, by exact name; repeat a name to buy two."},sell:{type:"array",optional:true,items:{type:"string"},description:"Equipment to sell, by exact name, from who's inventory or the Stash."},take:{type:"array",optional:true,items:{type:"string"},description:"Equipment to move from the Stash to who."},pool:{type:"array",optional:true,items:{type:"string"},description:"Crew members whose own Beri go into the crew purse."},pool_amount:{type:"integer",optional:true,minimum:1,description:"Beri each one puts in. Leave out only when they give everything."},price:{type:"string",optional:true,description:"What a thing or service costs: one or two words, e.g. meal, inn, passage. Run it alone. Changes nothing."},food:{type:"integer",optional:true,minimum:0,description:"Food to buy into the crew ship's stores (1 feeds one person for a day)."},water:{type:"integer",optional:true,minimum:0,description:"Water to buy into the crew ship's stores (1 for one person for a day)."},ammo:{type:"integer",optional:true,minimum:0,description:"Cannon Ammo to buy into the crew ship's stores."},price_factor:{type:"number",optional:true,minimum:.5,maximum:4,description:"Purchases only, a price set in play: 1.5 for a greedy merchant, 0.8 after a bargain. Default 1."},place:{type:"string",optional:true,description:"The port, by name. Leave out to use the current place."},ship:{type:"string",optional:true,description:"The crew's Ship file: its stores fill and its owner's purse pays first. Leave out for the ship the crew sails."},browse:{type:"object",optional:true,properties:{place:{type:"string",optional:true},max_price:{type:"integer",optional:true,minimum:1},tag:{type:"string",optional:true}},description:"Change nothing; list up to 8 items a port here sells: {place?, max_price?, tag?}, e.g. tag sword."}},async run(t,{game}){if(t[aE]){if(Object[aY](t)[bb](([e,t])=>![aE,aB,bI,aL][ag](e)&&t&&!(Array.isArray(t)&&!t[ab])))throw new Error("Run Shop with price alone, then the rest in a second Shop run. Nothing was changed.")
return async function(game,t){const a=e=>String(e||"")[ai]()[au](/['’]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e&&!/^(a|an|the|of|for|to|in|and|or|my|some|with|buy|price|cost|how|much|town)$/.test(e)).map(e=>e[ab]>2?e[au](/s$/,""):e),n=[...new Set(a(t))],i=(e,t,i,r=0)=>{const o=a(e),s=a(t)
return{say:i,price:r,name:e,all:n[ab]?n.every(e=>o[ag](e))?2:n.every(e=>o[ag](e)||s[ag](e))?1:0:0,score:n.reduce((e,t)=>e+(o[ag](t)?3:s[ag](t)?1:0),0)}},r=(await V(game,"Script Data - Prices"))[ad](e=>6===e[ab]).map(([e,t,a,n,r,o])=>Object.assign(i(e,o,e+bA+U(a)+bc+("each"===r?"":aK+r)+" ("+U(t)+" in a poor place, "+U(n)+" in a rich one)."),{boat:E[e]?1:0,wage:/\bwage\b/.test(o)})),o=(await V(game,bp)).map(e=>{const t=String(e[1]||"")[au](/ \[[^\]]*\]$/,""),a=String(e[3]||"")[aF](aK),n=Number(e[6])||0
return n>0&&z[bb](e=>a[ag](e))&&!H(t)&&![bu,aO,bJ][bb](e=>a[ag](e))?i(t,a[aJ](aK),t+bA+U(n)+a1,n):null})[ad](Boolean),s=Math.max(...r[bH](o).map(e=>e.all),0),l=(e,t)=>e[ad](e=>s?e.all===s:e.score).sort((e,t)=>t.score-e.score||e[aE]-t[aE])[aA](0,t),c=l(r,4),h=l(o,3),p=c[bH](h).map(e=>e.say),u=e=>e.map(e=>e[bi])[aJ](bj),w=c[ad](e=>!e.boat&&!e.wage),f=c[ad](e=>e.wage),m=c[ad](e=>e.boat),d=[w[ab]&&"Pay for "+u(w)+" with Shop pay.",f[ab]&&"When the crew hires someone, run Shop pay. When the crew earns it, run Loot with source job and beri.",m[ab]&&"Buy "+u(m)+" with Shop new_ship and its price.",h[ab]&&"Buy "+u(h)+" with Shop buy."][ad](Boolean),g=Object.keys(e)[ad](e=>n[ag](e)).map(t=>t+aK+U(e[t])+bc)
return g[ab]&&p[a7]("Ship stores: "+g[aJ](bj)+" (Shop "+Object.keys(e)[ad](e=>n[ag](e))[aJ](bj)+")."),{tell_them:p[ab]?p[aJ](aK)+(d[ab]?aK+d[aJ](aK):""):"Not on the list. Set a price as in Japan today: 1 Beri is 1 yen. Tell the player. When they agree, run Shop with pay, or new_ship for a ship.",run_again:null,next_call:null}}(game,t[aE])}if(t[av]&&!t[bd]?.[ab])throw new Error("Run Shop again with pool: [<the names who put it in>] and the same pool_amount. Nothing was changed.")
const r=await game.currentState.get()
if(Object[bE](t).every(e=>null==e)){const e=await async function(game){const e=Object[bE]((await _(game,aj))?.asked||{})[ad](e=>e[1]===(game.currentTurn??0)).reverse()
for(const t of e)if(await game.files("Ship").get(t[0]))return t[2]
return e[0]?.[2]||null}(game)
e&&(t={new_ship:e})}if(t.crew_ship&&t[ax]){const e=await game.files("Ship").get(t[ax]),a=await f(game,r)
return await j(game,r,a),{ship:e?e[ac]:"",theirs:!!e&&a(e),stop:await T(game,e,e?e[ac]:t[ax])}}if(t.crew_ship){const{mine:e,said:t}=await I(game,r,await f(game,r)),a=await m(game,r),n=a&&await game.files("Ship").get(a),i=n&&(n[ah]||n[aG])&&!e[bb](e=>e[ac]===a),o=i&&await W(game,r),s=i?e[ad](e=>F(r,e[ap],o)):[]
return{ship:a,ships:t,stores:i&&[await m(game,{trackers:r[aN]}),1===s[ab]&&s[0][ac]][aU](e=>e&&e!==a)||a}}if(t.voyage_end)return await q(game,t.voyage_end),{}
if(t.lost_ship)return async function(game,e,t,a){const n=String(t[bi]||"").trim(),i=await game.files("Ship").get(n)
if(!i){const t=(await I(game,e,a)).said
throw new Error(t?aC+n+". Run Shop again with lost_ship and name: "+t[aF]("|")[aJ](bP)+am:n+" has no Ship file, so no ship record changes. Play the loss in the scene.")}const r=await _(game,al)||{},s=r[i[aa]],l=bR===t.how||"taken"===t.how
if(s&&("wrecked"!==s.how||!l))return{ship:i[ac],tell_them:i[ac]+a5+s.how+" already. Nothing was changed."}
const h=(await $(game))?.jobs?.[ar],u=h?.[ax]===i[ac]||!!c(o(e),i),f=h?h[ax]===i[ac]:u,m=w(await p(game,e),i)
if(!a(i)&&!u)throw new Error(i[ac]+" is not the crew's ship. Nothing was changed. Play the scene.")
const d=String(t.to||"").trim(),g=bR===t.how&&t[aE]||0
if(l&&!d)throw new Error("Run Shop again with the same lost_ship and to: the new owner's name. Nothing was changed.")
if(g&&!a(i))throw new Error(i[ac]+" is not the crew's to sell. Run Shop again with the same lost_ship and price left out. Nothing was changed.")
const y=l?await game.files("Faction").get(d)||await game.files("Character").get(d):null
let b=""
if(g){const t=v(i,a)?(await N(game,i[ah],a.pc))[ah]:null,n=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
if(t)await J(0,0,t,{resource_beri:(t[ak]||0)+g},{day:n?Number(n[1]):null,key:bt,beri:g,entry:("Sold "+i[ac]+bS+d)[aA](0,300)})
else if(a.pc){const e=a.pc[aR]||{amount:0,debt:0,currency:aV}
await a.pc[aD]({wealth:{...e,amount:(e[ay]||0)+g}})}b=aK+U(g)+" Beri go "+(t?"into the crew purse.":"to "+a.pc?.[ac]+a2)}const S=await _(game,aj)||{},j=(S[a4]||[])[ad](e=>e[af]!==i[aa]),x=y&&ah===y[bZ]
await i[aD](l?{faction:x?B(y,ah):null,captain:y&&!x?B(y,bF):null}:{condition:"Poor"}),(S[a4]||[])[ab]!==j[ab]&&await k(game,aj,{...S,crew:j})
const C=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
await k(game,al,{...r,[i[aa]]:{how:t.how,day:C?Number(C[1]):null}})
const T=(await I(game,e,a)).mine[ad](e=>e[aa]!==i[aa])
await q(game,{lost:i})
let E=i[ac]+a5+t.how+(d&&l?bS+(y?y[ac]:d):"")+a2+b+(h?.[ax]===i[ac]?" Her voyage is over.":""),L=!1
if(f){const t=await W(game,e),a=T[ad](a=>F(e,a[ap],t,h?.started))
L=a[ab]>1,await scripts.sailPlan({by:a6,ship:1===a[ab]?a[0][ac]:"",on_ship:!0}),E+=1===a[ab]?a8+a[0][ac]+" now.":L?aK+a.map(e=>e[ac])[aJ](bB)+" lie here. Ask the player which to sail. Then run Sail with plan true and ship.":T[ab]?aK+T.map(e=>e[ac]+bD+(e[ap]||"a place not on record"))[aJ](bv)+a2:" The crew has no ship to sail.",L||(E+=" The On Ship tracker is up to date: leave it.")}return{ship:i[ac],tell_them:E+(!L&&(m||f&&bR!==t.how)?" Set place to where the crew ends up.":"")}}(game,r,t.lost_ship,await f(game,r))
let l=null,h=null
if(t[bf]){if(t.pay)throw new Error("new_ship takes its own price. Run Shop again with the same new_ship"+(t[bf][aE]?"":", price: <what she costs> in it,")+" and pay left out. Nothing was changed.")
const e=e=>e[aJ](bj)[au](/, (?=[^,]*$)/,bB),a=["food",bT,"ammo"][ad](e=>t[e]),n=[e(["buy",bK,bL,bd][ad](e=>t[e]?.[ab])),bf,e(a)][ad](Boolean)
if(n[ab]>1)throw new Error("Run Shop with "+n[0]+" on its own first, then "+n[aA](1)[aJ](", then ")+am)
if(h=await f(game,r),l=await async function(game,e,t,a){t[aE]>0&&(t={...t,crew:!0})
const n=String(t[bi]).trim(),i=n[ai](),r=game.currentTurn??0
await j(game,e,a)
const l=async(t,n,i,r)=>{if(a.r&&t&&(t[ak]||0)>=i)return t
const{owns:o,kitty:s}=await R(game,e,a,n)
return O(o||a.r?s||t:null,a.pc,i,r)},h=await _(game,aj)||{},p=h.asked||{},u=h.done||{},w=h.named||{},f=await game.files("Ship").get(n)||w[i]&&await game.files("Ship").get(w[i])
if(!f){if(p[i]?.[1]===r)throw new Error(aC+n+" yet. Run Shop again with new_ship and name: the name in create()'s answer.")
const e=!t.distinct&&await async function(game,e){const t=e=>String(e)[ai]()[au](/[^\p{L}\p{M}\p{N}]+/gu,aK)[aF](aK)[ad](e=>e&&!["the","a","an","of",ax][ag](e)),a=t(e)
for(const e of a[0]?await game.files("Lore").getMany([a9,ba]):[])for(const n of String(e&&e.content||"")[aF]("\n")){const e=n[aF](" | "),i="- place"===e[0]&&/\bship\b/.test(e[3]||"")&&e[1][au](/ \[[^\]]*\]$/,"")
if(i&&a.every(e=>t(i)[ag](e)))return i}return""}(game,n)
if(e)return{ship:"",run_again:e+" has a Ship file. If she is meant, run Shop again with new_ship and name: "+e+". For a new ship, run Shop again with the same new_ship and distinct: true.",tell_them:""}
t[a4]&&t[aE]>0&&await l((await L(game,a)).purse,null,t[aE],n)
const{[i]:o,...s}=p
return await k(game,aj,{...h,asked:{...s,[i]:[n,r,t]}}),{ship:n,next_call:"create("+JSON[an]({description:"Name: "+n+". A Ship, a "+t[aw]+". Top-down deck plan of the ship alone at sea, open water on all sides, 2 m square grid, water transport."})+")",run_again:o?"If create() made her under another name, run Shop again with new_ship and that name. Otherwise send next_call again.":"Send next_call exactly as it is written. Then run Shop again with the same new_ship.",tell_them:""}}const m=p[i]?i:null==u[f[aa]]?Object.keys(p)[aU](e=>String(f.description||"").startsWith("Name: "+p[e][0]+". A Ship,")):null,d=m&&(r-p[m][1]<=1||!f[ah]&&!f[aG])?m:null,g=a(f),S=!!d||!f[aw],I=e=>f[ac]+a5+e+am
if(m&&!d&&g&&!S){const{[m]:e,...t}=p
await k(game,aj,{...h,asked:t,done:{...u,[f[aa]]:r}})}const C=await $(game),T={...C?.[bs]?.[al]},M=T[f[aa]],q=!!(M&&t[a4]&&t.from_owner)
if(M&&t[a4]&&!q)throw new Error(I(M.how)+" If the crew has her back, run Shop again with the same new_ship and from_owner: true.")
const P=C?.jobs?.[ar],A=s(o(e)).map(e=>e.ref)[ad](e=>e?.[bi]),J=(A[0]?await game.files("Ship").getMany(A.map(e=>e[af]?e:e[bi])):[])[aU](e=>e&&!T[e[aa]])?.[ac],z=e=>f[ac]+bD+e+a2+(J?aP+J+a2:""),D=async t=>P?{ship:f[ac],tell_them:bg+P[ax]+" until this voyage ends. "+I(t)}:c(o(e),f)||F(e,f[ap],await W(game,e))?(await scripts.sailPlan({by:a6,ship:f[ac],on_ship:!0}),{ship:f[ac],tell_them:bg+f[ac]+" now."}):{ship:f[ac],tell_them:z(f[ap])},H=t=>!J||P||c(o(e),f)?"":aP+J+". If the player chooses to sail "+t+" now, run Shop again with the same new_ship and sail: true."
if(!q&&null!=u[f[aa]]&&(!t[a4]||g))return t[a4]&&t[a6]?D(bl):{ship:f[ac],tell_them:I(bl)+(t[a4]?H(f[ac]):"")}
if(!q&&g&&!S)return t[a4]&&t[a6]?D(aM):{ship:f[ac],tell_them:I(aM)+H(f[ac])}
if((f[ah]||f[aG])&&!d&&!g&&(!t[a4]||!t.from_owner)){const e=f[ah]&&await game.files("Faction").get(f[ah])||f[aG]&&await game.files("Character").get(f[aG]),a=e?e[ac]+(/s$/.test(e[ac])?"'":"'s"):"another crew's"
if(!t[a4])return{ship:f[ac],tell_them:I(a+" ship")}
throw new Error(I(a+" ship")+" When "+(e?e[ac]:"her owner")+" sells or gives her, or the crew took her as a prize, run Shop again with the same new_ship and from_owner: true. Otherwise tell the player she is not theirs to take, then play the scene.")}const G=Object.keys(E).indexOf(t[aw]),U=!t[a4]||g&&!d?null:await L(game,a),V=t[a4]&&(U||q)&&t[aE]||0,K=V?await l(U?U.purse:v(f,a)?(await N(game,f[ah],a.pc))[ah]:null,f,V,f[ac]):null,Q=S&&await game.files("Ship Hull Profile").get(G<6?"Small Hull":G<10?"Medium Hull":"Large Hull"),X=t[a4]&&!P&&(!J||t[a6]&&F(e,t.port,await W(game,e)))
q&&(delete T[f[aa]],await k(game,al,Object.keys(T)[ab]?T:null))
const Y=y(f)
await b(game,f,S?{food:-Y.food,water:-Y[bT],ammo:-Y.ammo}:{},null,{current_location:t.port,...S?{heading:"",destination:"",currentState:"",ship_type:t[aw],base_speed:E[t[aw]][0],capacity:E[t[aw]][1],hull:80,condition:"Good",hull_profile:B(Q,"ship-hull-profile")}:{},...q?{hull:80,condition:"Good"}:{},...U?{faction:U[ah],captain:U[aG]}:d&&!t[a4]?{faction:null,captain:null}:{}}),X&&await scripts.sailPlan({by:a6,ship:f[ac],on_ship:!0})
const Z={...p},ee=B(f,ax)
return m&&delete Z[m],await k(game,aj,{asked:Z,done:{...u,[f[aa]]:r},named:{...w,[i]:ee,...d?{[d]:ee}:{}},crew:await x(game,a,(h[a4]||[])[ad](e=>e[af]!==ee[af]),t[a4]?[ee]:[])}),{ship:f[ac],price:V,purse:K,tell_them:f[ac]+(t[a4]?" is the crew's ship":" is a "+(S?t[aw]:f[aw]))+", at "+t.port+a2+(t[a4]&&P?a8+P[ax]+" until this voyage ends.":""),next:!t[a4]||X?"":t[a6]&&J&&!P&&!c(o(e),f)?aK+z(t.port):H(f[ac])}}(game,r,t[bf],h),!l[aE]){const{next:e,purse:t,...a}=l
return{...a,tell_them:a.tell_them+(e||"")}}t={pay:{amount:l[aE],for:l[ax]},ship:l[ax]}}if(t.browse){const e=o(r),i=e&&e[bn][aU](e=>aW===e[bm])
let s=[n(t.browse[aB]),r&&r[aB]&&r[aB][bi],i&&i.text].map(a)[aU](e=>null!=e)
if(null==s){const e=await game.playerCharacter()
s=e&&e.level||10}return async function(game,e,t,a){const i=e=>V(game,e),r=e=>String(e||"")[ai]().normalize("NFD")[au](/[\u0300-\u036f]/g,"")[au](/['’"]/g,"")[au](/[^\p{L}\p{M}\p{N}]+/gu,"-")[au](/^-|-$/g,""),o=n(e[aB])||t&&t[aB]&&t[aB][bi]||""
let s=r(o)
const l=(await i(a9))[bH](await i(ba)).map(e=>({c:e,m:/^(.*) \[([^\]]*)\]$/.exec(e[1]||"")}))[ad](e=>e.m),c=l[aU](e=>e.m[2]===r(o)||r(e.m[1])===r(o))||l[aU](e=>String(e.c[6]||"")[aF](";").map(r)[ag](r(o)))
c&&(s=(c.c[2]||"")[aF](";")[0]||c.m[2])
const h=D(a),p=String(e.tag||"")[ai]()[aF](/[^a-z0-9-]+/)[ad](e=>e[ab]>2),u=(await i(bp)).map(t=>{const a=/^(.*) \[([^\]]*)\]$/.exec(t[1]||""),n=String(t[3]||"")[aF](aK),i=t[2]?t[2][aF](";"):[],r=Number(t[6])||0,o=z[aU](e=>n[ag](e))
if(!a||!o||z.indexOf(o)>h||!(r>0)||H(a[1])||n[ag](bu)||n[ag](aO)||n[ag](bJ))return null
if(e.max_price&&r>e.max_price)return null
const l=p[ad](e=>n[bb](t=>t[aF]("-")[ag](e))||String(t[4])[ai]()[ag](e))[ab]
return p[ab]&&!l?null:{name:a[1],price:r,rarity:o,local:i[ag](s),kind:n[0]+(n[ag](bU)?"-worn":""),score:2*l+(i[ag](s)?3:i[ab]?-1:0)+Number(t[5])/3}})[ad](Boolean),w=p[ab]?u.sort((e,t)=>t.score-e.score)[aA](0,8):function(e){const t=new Map
for(const a of e[aA]().sort((e,t)=>t.local-e.local||e[aE]-t[aE]||(e[bi]<t[bi]?-1:1)))t.has(a.kind)||t.set(a.kind,[]),t.get(a.kind)[a7](a)
const a=[...t[bE]()],n=[]
for(let e=0;n[ab]<8&&a[bb](e=>e[ab]);e++){const t=a[e%a[ab]]
t[ab]&&n[a7](t.shift())}return n}(u)
return{for_sale:w[ab]?w.map(({name:e,price:t,rarity:a,local:n})=>({name:e,price:t,rarity:a,local:n})):null,tell_them:w[ab]?"For sale here (pace "+a+"): "+w.map(e=>e[bi]+aK+U(e[aE])+bc+(e.local?" (local)":""))[aJ](bv)+". To buy: Run Shop with buy: [<names>]."+(p[ab]?"":" For one kind of goods: Run Shop with browse: {tag: <word>}."):"Nothing fits for sale here.",next_call:null,run_again:null}}(game,t.browse,r,s)}let{ship:u,faction:g,refused:S,no_ship:P,member:K,aboard:Q,nobody:X}=await async function(game,e,t,a,n){const i=(e,t)=>{if(a)return{ship:null,faction:null,refused:e,...t}
throw new Error(e)},r={trackers:e&&e[aN]||[]},o=async()=>n||(n=await f(game,r)),s=t||await m(game,r)
if(!s){const e=(await I(game,r,await o())).mine,t=[]
for(const a of e)v(a,n)&&t[a7](await N(game,a[ah],n.pc))
const a=1===new Set(t.map(e=>e[ah]?.[aa])[ad](Boolean)).size&&t[aU](e=>e[ah])
return{ship:null,faction:a?a[ah]:null}}const l=await game.files("Ship").get(s)
if(!l){const e=t?(await I(game,r,await o())).said:""
return i(d(aX,s,e),{no_ship:e})}await o()
const c=await N(game,l[ah],n.pc)
return c.missing?i(l[ac]+"'s recorded owner is missing, so the crew purse can't be used. Tell the player the deal can't be made now, then play the scene. Nothing was changed."):v(l,n)?c.member?{ship:null,faction:null,member:c.member,aboard:l[ac]}:{ship:l,faction:c[ah]||null}:n(l)?{ship:l,faction:null}:{ship:null,faction:null,...c[ah]||c.member?{passenger:l[ac]}:{},...l[ah]||l[aG]?{}:{nobody:l}}}(game,r,t[ax],t[b$],h)
if(t[b$])return{faction_id:g?g.$id:null,...S?{refused:S}:{},...null!=P?{no_ship:P}:{}}
const Y=l||g||u||K?null:(await R(game,r,h||(h=await f(game,r)))).kitty
if(l&&(g=l.purse),t.pay){const e=Math[aZ](Number(t.pay[ay])||0),a=String(t.pay.for||"").trim()[aA](0,80)
if(!(e>0&&a))throw new Error("Run Shop again with pay: {amount: <Beri above 0>, for: <what is paid>}. Nothing was changed.")
if(["buy",bK,bL,bd][bb](e=>(t[e]||[])[ab])||t.food||t[bT]||t.ammo)throw new Error("Run pay on its own, then the rest in a second Shop run. Nothing was changed.")
const n=t.pay.to?await game.files("Character").get(t.pay.to):null,o=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),s="Paid "+U(e)+" Beri for "+a+(t.pay.to?bS+(n?n[ac]:t.pay.to):"")
let c,p=null
const u=h?.pc||await game.playerCharacter(),w=g||Y,f=!t[bI]||(g?.[ak]||0)>=e?u:await i(game,az,t[bI],aX,bI,"Leave who out: the player's character pays.")
if(!w&&!f)throw new Error("No crew ship and no player's character. Run Shop again with who: <the one who pays> and the same pay.")
const m=l?g:O(w,f,e,a,u)
if(!m&&n&&n.$id===f.$id)throw new Error(f[ac]+" can't pay themselves. Run Shop again with who: <another Character who pays>. Nothing was changed.")
if(m)c=(m[ak]||0)-e,await J(0,0,m,{resource_beri:c},{day:o,key:bt,beri:-e,entry:s[aA](0,300)})
else{p=f
const t=p[aR]||{amount:0,debt:0,currency:aV}
c=(t[ay]||0)-e,await p[aD]({wealth:{...t,amount:c}})}if(n&&(!p||n.$id!==p.$id)){const t=n[aR]||{amount:0,debt:0,currency:aV}
await n[aD]({wealth:{...t,amount:(t[ay]||0)+e}})}return{done:[s],paid:U(e),received:"0",purse:c,owner:p?p[ac]:null,left:c,tell_them:(l?l.tell_them+aK:"")+s+bQ+(p?(w||l?p[ac]+aH:"")+p[ac]+aI:ao)+U(c)+a1+(l?.next||""),run_again:null,next_call:null}}const Z={}
for(const e of["buy",bK,bL,bd])(t[e]||[])[ab]>10&&(Z[e]=t[e][aA](10))
const ee=(t.buy||[])[aA](0,10),te=(t[bK]||[])[aA](0,10),ae=(t[bL]||[])[aA](0,10),ne=(t[bd]||[])[aA](0,10)
let ie=Object.keys(Z)[ab]?"Run Shop again with "+Object.keys(Z).map(e=>e+bA+JSON[an](Z[e]))[aJ](bj)+[bI,aL,aB,ax,bM,...Z[bd]?[av]:[]][ad](e=>null!=t[e]).map(e=>bj+e+bA+JSON[an](t[e]))[aJ]("")+" (only the first 10 of a list are done in one run).":null,re=t.food||0,oe=t[bT]||0,se=0
const le=t.ammo||0
let ce=!g
const he=re||oe||le
if(K&&(ae[ab]||ne[ab]||he))throw new Error(Q+"'s stores come from "+K+"'s purse, closed to all but its boss. Tell the player only gear can be bought, with their own Beri, then play the scene. Nothing was changed.")
if(he&&u){const e=await T(game,u,u[ac])
if(e)throw new Error(e+" Nothing was changed.")}if(he&&!u){const e=await T(game,null,t[ax])
if(e)throw new Error(e)
if(X)throw new Error((pe=X)[ac]+" is nobody's ship. If she is the crew's now, run Shop with new_ship: "+JSON[an]({name:pe[ac],ship_type:pe[aw]||"Sloop",port:pe[ap]||"<where she is>",crew:!0,from_owner:!0})+". Then run Shop again. Otherwise tell the player only gear can be bought, then play the scene. Nothing was changed.")
const a=t[ax]?"":(await I(game,r,h||(h=await f(game,r)))).mine.map(e=>e[ac])[aJ]("|"),n=t[ax]||a?[]:s(o(r)).map(e=>e.ref)[ad](e=>e?.[bi]),i=n[0]?await game.files("Ship").getMany(n.map(e=>e[af]?e:e[bi])):[],l=n[aU]((e,t)=>!i[t])
if(a||l)throw new Error(d(aX,a?"":l[bi],a))}var pe
if(!u&&he&&(Y||!ce))throw new Error("Food, water and ammo need a crew-owned ship. Tell the player stores can't be bought without one, then play the scene. Nothing was changed.")
if(!Y&&!u&&!he&&ne[ab]&&h?.pf&&!(await N(game,h.pf,h.pc))[ah]&&!(await R(game,r,h)).owns)throw new Error(h.pf[ac]+"'s purse is closed to all but its boss. Tell the player each keeps their own Beri, then play the scene. Nothing was changed.")
if(!Y&&!u&&!he&&(ae[ab]||ne[ab])&&!h?.r)throw new Error("No crew purse: Party's Player faction is empty. If the crew has a Faction file, link it there and run Shop again. If not, play the scene: each keeps their own Beri. Nothing was changed.")
if(ce&&(!Y&&(ae[ab]||ne[ab])||!u&&he))throw new Error((u?"Take and pool need a crew purse: "+u[ac]+" has no Faction. Tell the player only gear and stores can be bought":"Food, water, ammo, take and pool need a crew-owned ship. Tell the player only gear can be bought without a crew ship")+", then play the scene. Nothing was changed.")
if(!(ee[ab]||te[ab]||ae[ab]||ne[ab]||re||oe||le))throw new Error("Nothing to do. Put one of these inside input: pay: {amount, for}, price: <word>, new_ship: {name, ship_type, port, crew, price}, buy, sell or take: [<Equipment names>], pool: [<names>], or food, water or ammo: <N>.")
if(ae[ab]&&!t[bI])throw new Error("Run Shop again with who: <the crew member who gets the gear>, and the same take.")
let ue=t[bM]||1,we=null,fe=!1
const me=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),de=o(r),ge=de&&de[bn][aU](e=>"text"===e.kind&&aW===e[bm]),ye=ge?ge.text:"",be=r&&r.travel
let Se=null
for(const e of[n(t[aB]),r&&r[aB]&&r[aB][bi],be&&be.from,be&&be.to,ye])if(Se=a(e),null!=Se)break
if(null==Se){const e=await game.playerCharacter()
Se=e&&e.level||10}const $e=D(Se),_e=t[aL]?await game.files("Character").get(t[aL],{include:[aS]}):null
t[aL]&&!_e&&await i(game,az,t[aL],aX,aL,"A shopkeeper with no Character sheet: leave trader out (the port's stock).")
const ke=_e&&(_e[a3]||(_e.factionTies||[])[0])||null
if(ke){const e=(r&&r[aN]||[])[aU](e=>"Party"===e[bi]),t=e&&e[bn][aU](e=>bX===e.kind&&bk===e[bm]),a=t&&t[aY]&&t[aY][0]&&t[aY][0].ref?String(t[aY][0].ref[bi]||""):"",n=a?await game.files("Faction").get(a):null,i=n?await game.files("Faction").get(ke):null,o=i&&(i.relations||[])[aU](e=>e[ah]&&"object"==typeof e[ah]&&e[ah][af]===n[aa]),s={allied:.8,friendly:.9,wary:1.25,rival:1.25,hostile:1.5}
if(o&&"at_war"===o[bN]&&(ee[ab]||re||oe||le))throw new Error(_e[ac]+" will not trade with the crew: "+i[ac]+" is at war with them. Tell the player "+_e[ac]+" refuses to sell, then play the scene. Nothing was changed.")
o&&s[o[bN]]&&(ue=Math[aZ](ue*s[o[bN]]*100)/100,we=i[ac]+a5+o[bN]+" toward the crew: prices x"+s[o[bN]]+a2)}const ve=[...new Set([...ee,...te,...ae])],Ne=ve[ab]?await game.files("Equipment").getMany(ve):[],Ie=new Map(ve.map((e,t)=>[e,Ne[t]])),je=ve[ad](e=>!Ie.get(e))
if(je[ab]){const e=await game.files("Ego").getMany(je)
je.forEach((t,a)=>{e[a]&&Ie.set(t,e[a])})}const xe=ve[ad](e=>!Ie.get(e))
if(xe[ab])throw new Error("No Equipment or Ego called: "+xe[aJ](bj)+". Run Shop again with the exact Equipment names (search Equipment for them); nothing was changed.")
const Ce=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[af]===t[aa]||e.slug===t.$slug),Te=Math[aZ](e.food*ue),Ee=Math[aZ](e[bT]*ue),Be=Math[aZ](e.ammo*ue),Le=ee.reduce((e,t)=>e+Math[aZ]((Ie.get(t)[bq]||0)*ue),0)+re*Te+oe*Ee+le*Be,Me="Run Shop again with sell alone, then run the rest in a second Shop call. Nothing was changed."
if(Y&&(ae[ab]||ne[ab]||ee[ab]&&(Y[ak]||0)>=Le)){if(te[ab])throw new Error(Me)
g=Y,ce=!1}if(g&&!ae[ab]&&!ne[ab]&&Le>(g[ak]||0)+te.reduce((e,t)=>e+Math[aZ]((Ie.get(t)[bq]||0)/2),0)){const e=t[bI]?await game.files("Character").get(t[bI]):await game.playerCharacter()
if((e?.[aR]?.[ay]||0)>=Le){if(te[ab])throw new Error(Me)
g=null,ce=!0,fe=!0,ie&&(ie+=" Keep who: "+JSON[an](e[ac])+a2)}}const Oe=!t[bI]
if(ce&&!t[bI]){const e=await game.playerCharacter()
if(!e)throw new Error("No crew ship and no player's character. Run Shop again with who: <the buyer>.")
t={...t,who:e[ac]}}const Re=t[bI]?await game.files("Character").get(t[bI],{include:[aS]}):null
if(t[bI]&&!Re&&await i(game,az,t[bI],aX,bI,"Leave who out to use the Stash."),_e&&Re&&_e.$id===Re.$id)throw new Error("The trader and who are the same person. Run Shop again with trader: <the shopkeeper> and who: <the buyer>. Nothing was changed.")
let qe=Re?(Re[aS]||[]).map(e=>({...e})):null
const Pe=_e?(_e[aS]||[]).map(e=>({...e})):null
let Fe=ce?[]:(g[a$]||[]).map(e=>({...e}))
const We=(e,t)=>{const a=e[aU](e=>Ce(e.item,t))
a?a[aq]=(a[aq]||0)+1:e[a7]({item:t,quantity:1})},Ae=(e,t)=>{const a=e[aU](e=>Ce(e.item,t)&&(e[aq]||0)>0)
return!!a&&(a[aq]-=1,!0)}
let Je=0,ze=0,De=0,He=0
const Ge=[],Ue=[]
for(const e of ee){const t=Ie.get(e)
if(_e){if(!(t[bq]>0)){Ue[a7](t[ac]+" has no price; "+_e[ac]+" will not sell it.")
continue}if(!Ae(Pe,t)){Ue[a7](_e[ac]+bV+t[ac]+" to sell.")
continue}}else{if(!(t[bq]>0)||!z[ag](t.rarity)||G(t)){Ue[a7](t[ac]+" is not for sale here: only a trader who holds it can sell it.")
continue}if(z.indexOf(t.rarity)>$e){Ue[a7](t[ac]+" ("+t.rarity+") is not sold in a port this early on the route.")
continue}}Je+=Math[aZ](t[bq]*ue),_e&&(De+=Math[aZ](t[bq]*ue)),"Ship Rations"!==t[ac]||!u||K||!se&&await T(game,u,u[ac])?(We(Re?qe:Fe,t),Ge[a7]("bought "+t[ac])):se+=1}for(const e of te){const t=Ie.get(e)
if(Oe&&Y&&!qe?.[bb](e=>Ce(e.item,t)&&e[aq]>0)&&(Y[a$]||[])[bb](e=>Ce(e.item,t)&&e[aq]>0))throw new Error(t[ac]+" lies in the Stash. Run Shop again with take: "+JSON[an]([t[ac]])+" and who: <a crew member>, then sell with that who. Nothing was changed.")
t[bq]>0?Ae(Re?qe:Fe,t)?(ze+=Math[aZ](t[bq]/2),_e&&(We(Pe,t),He+=Math[aZ](t[bq]/2)),Ge[a7]("sold "+t[ac])):Ue[a7]((Re?Re[ac]:"The Stash")+bV+t[ac]+a2):Ue[a7](t[ac]+" has no price; no merchant buys it.")}for(const e of ae){const t=Ie.get(e)
Ae(Fe,t)?(We(qe,t),Ge[a7](Re[ac]+" takes "+t[ac])):Ue[a7]("The Stash has no "+t[ac]+a2)}if(Ue[ab])throw new Error(Ue[aJ](aK)+" Tell the player in one line what can't be bought or sold here, then play the scene. Nothing was changed.")
const Ve={}
if(Re)for(const e of te){const t=Ie.get(e)
if(qe[bb](e=>Ce(e.item,t)&&(e[aq]||0)>0))continue
const a={...Ve[aQ]||Re[aQ]||{}}
let n=!1
for(const e of["weapon",b_,bU])a[e]&&Ce(a[e],t)&&(a[e]=null,n=!0)
const i=a[aT]||[]
i[bb](e=>Ce(e,t))&&(a[aT]=i[ad](e=>!Ce(e,t)),n=!0),n&&(Ve[aQ]=a)}Je+=re*Te+oe*Ee+le*Be
const Ke=[]
if(ne[ab]){const e=await game.files("Character").getMany(ne),a=new Set
for(let n=0;n<ne[ab];n++){const r=e[n]
if(r||await i(game,az,ne[n],aX,bd,"Leave them out of pool."),a.has(r.$id))continue
a.add(r.$id)
const o=r[aR]||{amount:0,debt:0,currency:aV},s=t[av]||o[ay]
!t[av]||(o[ay]||0)>=s?s>0&&(ze+=s,Ke[a7]({p:r,w:o,amt:s}),Ge[a7](r[ac]+" puts in "+U(s))):Ue[a7](r[ac]+aI+U(o[ay]||0)+" Beri, less than pool_amount "+U(s)+a2)}if(Ue[ab])throw new Error(Ue[aJ](aK)+" Run Shop again with a smaller pool_amount, or leave them out of pool. Nothing was changed.")}const Qe=ce?Re[aR]||{amount:0,debt:0,currency:aV}:null,Xe=ce?Qe[ay]||0:g[ak]||0,Ye=Xe+ze-Je
if(Ye<0){const e=ce&&Y?ao+U(Y[ak]||0)+bC:"",a=!Y&&ce||!(ee[ab]||re||oe||le)||ne[ab]?t[av]&&1===Ke[ab]&&(Ke[0].w[ay]||0)>=t[av]-Ye?"Run Shop again with pool_amount: "+(t[av]-Ye)+am:A:M([Re,await game.playerCharacter()],Je-ze-((ce?Y:g)[ak]||0))
throw new Error(e+(ce?Re[ac]+aI:ao)+U(Xe)+bc+(ze?" (+"+U(ze)+(ne[ab]?te[ab]?" from sales and the pool":" from the pool":" from sales")+")":"")+bv+(1!==ee[ab]||te[ab]||re||oe||le?"this costs ":"the item costs ")+U(Je)+bQ+a)}re+=7*se,oe+=7*se
const Ze=_e?_e[aR]||{amount:0,debt:0,currency:aV}:null
if(_e&&(Ze[ay]||0)+De<He)throw new Error(_e[ac]+" has only "+U((Ze[ay]||0)+De)+" Beri to buy with; the sale asks "+U(He)+". Tell the player "+_e[ac]+" can't pay that much, then play the scene. Nothing was changed.")
const et=async()=>{if(!_e||!ee[ab]&&!te[ab])return
const e={}
for(const t of ee){const a=Ie.get(t)
if(!a||Pe[bb](e=>Ce(e.item,a)&&(e[aq]||0)>0))continue
const n={...e[aQ]||_e[aQ]||{}}
let i=!1
for(const e of["weapon",b_,bU])n[e]&&Ce(n[e],a)&&(n[e]=null,i=!0)
const r=n[aT]||[]
r[bb](e=>Ce(e,a))&&(n[aT]=r[ad](e=>!Ce(e,a)),i=!0),i&&(e[aQ]=n)}await _e[aD]({inventory:Pe[ad](e=>(e[aq]||0)>0).map(e=>({...e,item:e.item})),wealth:{...Ze,amount:(Ze[ay]||0)+De-He},...e})}
if(ce)return await et(),await Re[aD]({wealth:{...Qe,amount:Ye},inventory:qe[ad](e=>(e[aq]||0)>0).map(e=>({...e,item:e.item})),...Ve}),(re||oe||le)&&(await b(game,u,{food:re,water:oe,ammo:le},await C(game,await game.currentState.get(),u)),Ge[a7]((se?se+a_+u[ac]+bz:"")+"Food +"+re+bO+oe+bW+le)),{standing:we,done:Ge,paid:U(Je),received:U(ze),purse:Ye,owner:Re[ac],tell_them:Ge[aJ](bv)+bQ+((fe||Y)&&Je?Re[ac]+aH:"")+Re[ac]+aI+U(Ye)+a1,run_again:ie,next_call:null}
for(const{p:e,w:t,amt:a}of Ke)await e[aD]({wealth:{...t,amount:t[ay]-a}})
await et(),Re&&(ee[ab]||te[ab]||ae[ab])&&await Re[aD]({inventory:qe[ad](e=>(e[aq]||0)>0).map(e=>({...e,item:e.item})),...Ve}),(re||oe||le)&&(await b(game,u,{food:re,water:oe,ammo:le},await C(game,await game.currentState.get(),u)),Ge[a7]((se?se+a_+u[ac]+bz:"")+"Food +"+re+bO+oe+bW+le))
const tt={resource_beri:Ye}
Re&&!ae[ab]||(tt[a$]=Fe[ad](e=>(e[aq]||0)>0).map(e=>({item:e.item,quantity:e[aq]})))
const at=ze-Je
return await J(0,0,g,tt,{day:me,key:bt,beri:at,entry:Ge[aJ](bv)[aA](0,300)}),{done:Ge,paid:U(Je),received:U(ze),purse:Ye,tell_them:Ge[aJ](bv)+". The crew purse holds "+U(Ye)+a1,standing:we,run_again:ie,next_call:null}},card(e){return"faction_id"in e||!Array.isArray(e.done)?null:(t=((e,t,a,n,i)=>{const r=(e,t)=>Q({direction:"horizontal",gap:"sm",justify:"between",className:"flex-nowrap"},[K(e[0],b0,t),K(e[1],b0,t+" font-bold")])
return Q({gap:bw,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/49c144ed-cfc1-4ff0-8b7f-3d38e4390843",className:"relative self-center w-72 h-56 shrink-0 pt-11"},[Q({gap:bw,className:"w-44"},[K("Receipt · in Beri","#5a3a1a","text-center text-xs tracking-widest uppercase"),K(t,"#2b1a0e","truncate text-center text-base font-serif font-bold italic"),...a.map(e=>r(e,b1)),Q({gap:bw,className:"mt-2"},[r(n,"text-base font-serif")])]),i?X(i):null])})(0,e.owner||"Crew purse",[["Paid",e.paid],["Received",e.received]],["Holds",U(e.purse)],"0"!==e.paid?"Paid":"0"!==e.received?"Sold":null),a=e.done[ab]?[(n=e.done[aJ](bv),Q({gap:bw},[K("Done","#fcd34d","font-serif font-bold"),n?K(n,"#d9c9a3",b1):null]))]:[],Q({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[t][bH](a)))
var t,a,n}})

