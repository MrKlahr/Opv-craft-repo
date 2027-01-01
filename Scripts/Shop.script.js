// $craft {"referenceId":"01a1e341-6daf-7010-a0d6-1fbb1e0d9565","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="$name",ad="filter",af="referenceId",ag="includes",ah="faction",ai="toLowerCase",aj="New ships",ak="resource_beri",al="Lost ships",am=". Nothing was changed.",an="stringify",ao="The crew purse holds ",ap="quantity",aq="Sail voyage",ar="replace",at="current_location",au="pool_amount",av="ship_type",aw="ship",ax="amount",ay="Character",az="slice",aA="place",aB="No Ship called ",aC="update",aD="price",aE="split",aF=" paid from their own Beri. ",aG="captain",aH=" has ",aI="join",aJ=" ",aK="trader",aL="the crew's ship already",aM="named-blade",aN=" The crew still sails ",aO="equipped",aP="wealth",aQ="inventory",aR="accessories",aS="Beri",aT="Course & Destination",aU="Shop",aV="find",aW="entries",aX="round",aY="resource_stash",aZ=" Ship Rations into ",a$="Ship pins",a_=" Beri.",a0=".",a1="trackers",a2="primaryFaction",a3="crew",a4=" is ",a5="sail",a6="push",a7=" The crew sails ",a8="Index - Places 1",a9="Index - Places 2",ba=" Beri",bb="pool",bc="new_ship",bd="The crew sails ",bf="fileTypeSlug",bg="name",bh=", ",bi="some",bj="Player faction",bk="set up already",bl="label",bm="fields",bn="Pending berth",bo="Index - Items",bp="value",bq=" again with ",br="marks",bs="shop",bt="unique",bu="; ",bv="none",bw="Leaves port",bx="'s stores: ",bz=": ",bA=" and ",bB=" Beri and ",bC=" waits at ",bD="values",bE="character",bF="Sail plan",bG="concat",bH="who",bI="signature",bJ="sell",bK="take",bL="price_factor",bM="stance",bN=", Water +",bO=" or ",bP=". ",bQ="sold",bR=" to ",bS="water",bT="worn",bU=" has no ",bV=", Ammo +",bW="records",bX="On Ship",bY="$fileTypeSlug",bZ="resolve_purse",b$="offhand",b_="#3a2414",b0="text-sm"
const e={food:300,water:100,ammo:1e3},t=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],n=e=>{const n=(e=>String(e||"")[ai]()[ar](/dress[\s-]*rosa/g,"dressrosa")[ar](/fish[\s-]*man/g,"fish-man"))(e),a=t[aV](([e])=>n[ag](e))
return a?a[1]:null},a=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i.test(t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/.test(t)?t[ar](/#[0-9a-f]+$/i,"")[aE]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[az](1))[aI](aJ):e}
async function i(game,e,t,n,a,i){const r=t?await game.files(e).get(t):null
if(r)return r
const o=e[ai]()[ar](/ /g,"-"),s=e=>String(e||"")[ai]()[aE](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e[ab]>2),l=((await game.currentState.get()).people||[])[ad](e=>e.file&&e.file[bf]===o).map(e=>e[bg]),c=t&&ay===e?await game.files("NPC").get(t):null,h=c?[]:t?l[ad](e=>{const n=s(t),a=s(e),[i,r]=n[ab]<a[ab]?[n,a]:[a,n]
return i[ab]>0&&i.every(e=>r[ag](e))}):l,p=1===h[ab]?h[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+a0+(c?aJ+c[ac]+" has an NPC file and no Character sheet: "+n+" needs a Character sheet."+(i?"":" Leave "+c[ac]+" out."):p?" Run "+n+bq+a+bz+p+a0:"")+(!c&&l[ab]>(p?1:0)?" Here with a sheet: "+l[aI](bh)+a0:"")+(i?aJ+i:c||p?"":" Give "+a+" the exact name of a "+e+" sheet, or leave it out."))}const r=e=>bW===e.kind&&"Vessel"===e[bl],o=e=>e[a1][aV](e=>bX===e[bg]),s=e=>e?.[bm]?.[aV](r)?.[aW]||[],l=e=>[aw,"ship-compartment"][ag](e[aA]?.file?.[bf]),c=(e,t)=>{const n=s(e)
return n[aV](e=>e.ref?.[af]===t[aa])||n[aV](e=>!e.ref?.[af]&&[t[ac],t.$slug][bi](t=>String(t)[ai]()===String(e.ref?.[bg])[ai]()))},h=(e,t)=>e.map(e=>{const n=r(e)&&(c({fields:[e]},t)||{fields:[{kind:"text",label:"Condition",text:t.condition||"Unknown"}]})
return n?{...e,entries:[{fields:[],...n,ref:n.ref?.[bg]?n.ref:{fileTypeSlug:aw,name:t[ac],referenceId:t[aa]}}]}:e}),p=async(game,e)=>{const t=e[aA]?.file
return l(e)?aw===t[bf]?t:(await game.files("Ship Compartment").get(t))?.ship:null},u=async(game,e,t)=>{const n=await p(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[ac]||""},w=(e,t)=>!!e?.[af]&&e[af]===(t?.[aa]||t?.[af])
async function f(game,e){const t=e[a1][aV](e=>"Party"===e[bg])?.[bm][aV](e=>bj===e[bl])?.[aW]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[af]||t[bg])
return Object.assign(e=>w(e[aG],n)||w(e[ah],t?a:n?.[a2]),{r:t,pf:a,pc:n})}const m=async(game,e)=>{const t=await $(game),n=t?.[br]?.[al]||{},a=t?.jobs?.[aq]?.[aw]||await u(game,e,n),i=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bg])[ad](Boolean)
if(a||!i[0])return a
const r=[...new Map((await game.files("Ship").getMany(i)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[bD]()],l=r[1]?r[ad](await f(game,e)):r
return 1==l[ab]?l[0][ac]:""}
function d(e,t,n,a,i){const r=bq+(i||aw),o=String(n||"")[aE]("|")
return(t?aB+t+a0:n?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+aJ+(n?"Run "+e+r+bz+(o[1]?"the player's pick of "+o[aI](bO):n)+a0:a?"Run "+e+r+" left out.":"Run Shop with new_ship: name, ship_type, port and crew true. Then run "+e+r+": <its name>.")}const g={food:"Food",water:"Water",ammo:"Cannon Ammo"},y=e=>{const t=e?.supplies||{},n={}
for(const e in g)n[e]=Math.max(0,Math.floor(t[e]||0))
return n}
async function b(game,e,t,n,a){const i=y(e),r={},o={}
for(const e in i)r[e]=Math.max(0,i[e]+Math.floor(t[e]||0)),o[e]=i[e]-r[e]
return await e[aC]({...a,supplies:{...e.supplies,...r}}),n&&await((game,e,t,n)=>{const{name:a,...i}=e
return c(e,n)&&game.currentState.update({trackers:{"On Ship":{...i,fields:h(t,n)}}})})(game,n,((e,t)=>e.map(e=>{const n="count"===e.kind&&Object.keys(g)[aV](n=>g[n]===e[bl]&&null!=t[n])
return n?{...e,value:t[n]}:e}))(n[bm],r),e),{...r,took:o}}const S="Script Memory",$=async(game,e)=>await game.files(S).get(S)||(e?await game.files(S).create({name:S,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_=(game,e)=>(async(game,e,t)=>{const n=await $(game,!1),a=n&&n[br]&&n[br][t]
return null==a?null:JSON.parse(JSON[an](a))})(game,0,e),k=(game,e,t)=>async function(game,e,t,n){const a=await $(game,!0),i={...a&&a[br]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[aC]({[e]:i})}(game,br,e,t),v=(e,t)=>t.r?w(e[ah],t.pf):t(e)
async function N(game,e,t){const n=e&&(e[aa]?e:await game.files("Faction").get(e))
return n?n.treasury_closed&&!w(n.boss,t)?{member:n[ac]}:{faction:n}:{missing:!!e}}async function I(game,e,t){const n=await $(game),a=n?.[br]?.[al]||{},i=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bg])[ad](Boolean),r=[...i,...n?.[br]?.[aj]?.[a3]||[],n?.jobs?.[aq]?.[aw],await u(game,e,a)][ad](Boolean),l=r[0]?await game.files("Ship").getMany(r):[],c=new Map
l.forEach((e,t)=>{!e||a[e[aa]]||c.has(e[aa])||c.set(e[aa],[e,t<i[ab]])})
const h=[...c[bD]()],p=h.map(e=>e[0])[ad](t)
return{mine:p,said:(p[0]?p:h[ad](e=>e[1]).map(e=>e[0])).map(e=>e[ac])[aI]("|")}}async function j(game,e,t){const n=s(o(e)).map(e=>e.ref)[ad](e=>e?.[af])
if(!n[0])return
const a=await _(game,aj)||{},i=a[a3]||[],r=(await game.files("Ship").getMany(n)).filter(e=>e&&t(e)&&!i[bi](t=>t[af]===e[aa]))
r[0]&&await k(game,aj,{...a,crew:await x(game,t,i,r.map(e=>B(e,aw)))})}async function x(game,e,t,n){if(!t[0])return n[az](-20)
const a=await _(game,al)||{},i=await game.files("Ship").getMany(t)
return[...t[ad]((t,r)=>i[r]&&!a[i[r][aa]]&&e(i[r])&&!n[bi](e=>e[af]===t[af])),...n][az](-20)}const C=async(game,e,t)=>s(o(e))[ab]>1&&await m(game,{trackers:e[a1]})!==t[ac]?null:((e,t)=>{const n=o(e)
return!n||!c(n,t)&&s(n)[bi](e=>e.ref?.[bg])?null:n})(e,t)
async function T(game,e,t){const n=async()=>{const e=await game.currentState.get()
return(await I(game,e,await f(game,e))).mine.map(e=>e[ac])},a=e&&(await _(game,al))?.[e[aa]]?.how
if(a){const t=await n()
return e[ac]+a4+a+bP+(t[0]?"The crew also has "+t[aI](bA)+": give ship "+t[aI](bO)+a0:"The crew has no other ship. Tell the player, then play the scene.")}const i=await _(game,aj)||{},r=i.asked||{}
for(const e of t?[String(t).trim()[ai]()]:Object.keys(r)){const t=r[e]
if(!t||!t[2])continue
const a=await game.files("Ship").get(t[0])
if(a?null==(i.done||{})[a[aa]]:!(await n())[ab])return t[0]+" is not set up yet. Run Shop with new_ship: "+JSON[an](t[2])+a0}return""}const E={Dinghy:[4,2],Rowboat:[3,4],Raft:[3,4],Cutter:[9,20],Sloop:[6,20],Caravel:[8,40],Brigantine:[7,60],Barque:[9,175],Galleon:[7,300],Frigate:[8,300],Warship:[6,850],"Man O' War":[5,4500],Airship:[6,400],Submarine:[6,1500],Ironclad:[7,500],"Snail Ship":[5,5e3]},B=(e,t)=>e?{slug:e.$slug,referenceId:e[aa],fileTypeSlug:t}:null
async function L(game,e){const t=await N(game,e.r?e.pf:e.pc?.[a2],e.pc)
return{faction:B(t[ah],ah),captain:B(e.pc,bE),purse:t[ah]}}const M=(e,t,n=e[aV](e=>(e?.[aP]?.[ax]||0)>=t))=>n?n[ac]+aH+U(n[aP][ax])+" Beri of their own. If the player wants to put the missing "+U(t)+' in the purse, run Shop with pool: ["'+n[ac]+'"], pool_amount: '+t+", then the same call again. If not, play the scene. Nothing was changed.":A
function O(e,t,n,a,i){const r=e?.[ak]||0,o=t?.[aP]?.[ax]||0,s=t?.[ac]||"The buyer"
if(e&&r>=n)return e
if(o>=n)return null
throw new Error((e?ao+U(r)+bB:"")+s+aH+U(o)+" Beri; "+a+" costs "+U(n)+bP+(e?M([t,i],n-r):A))}async function R(game,e,t,n){const a=(await I(game,e,t)).mine[bi](e=>e[aa]!==n?.[aa])
return{owns:a,kitty:a||!t.pf?null:(await N(game,t.pf,t.pc))[ah]||null}}async function q(game,{due:e,ashore:t,port:n,lost:a}){const i=await $(game)
if(!i)return
const r={...i.jobs},s={...i[br]},l=r[aq],h=JSON[an]([r,s]),p=a&&a[aa],u=!a||l?.[aw]===a[ac]
let w=!1
if(n&&l&&await((await game.files("Ship").get(l[aw]))?.update({current_location:n})),u){delete r[aq]
for(const t of["Voyage underway","Sailing card",...e||a?["Landfall due"]:[]])delete s[t]}if(a){r[bF]?.input?.[aw]===a[ac]&&(delete r[bF],w=!0),s[bn]?.vesselId===p&&delete s[bn],s[bw]?.[aw]?.[af]===p&&delete s[bw]
const e=s[a$]?.[p]
if(e){const t={...s[a$]}
if(delete t[p],s[a$]=t,e.sea)try{await((await game.files("Location").get(e.map))?.updateMap({pins:{[e.id]:null}}))}catch(e){}}}h!==JSON[an]([r,s])&&await i[aC]({jobs:JSON.parse(JSON[an](r)),marks:JSON.parse(JSON[an](s))})
const m=await game.currentState.get(),d=o(m),g=w?{"Sail confirmation":null}:{}
if(d&&(a?l?u:c(d,a):l&&!m.travel)){const{name:e,...t}=d,n={"Course & Destination":"In port","Voyage & ETA":"Moored"}
g[bX]={...t,fields:d[bm].map(e=>n[e[bl]]?{...e,text:n[e[bl]]}:"Crew & Stations"===e[bl]?{...e,entries:[]}:e)}}if(Object.keys(g)[ab]&&await game.currentState.update({trackers:g}),t&&l){const e=await game.files("Ship").get(l[aw])
e&&(e[ah]||e[aG])&&!(await f(game,m))(e)&&await scripts.sailPlan({by:a5,ship:"",on_ship:!0})}}const P=e=>aJ+String(a(e)||"")[ai]()[ar](/[^\p{L}\p{M}\p{N}]+/gu,aJ).trim()+aJ,F=(e,t,a,i)=>!e.travel&&(P(t).trim()?[e[aA]?.[bg],i||null!=n(e[aA]?.[bg])?"":a][bi](e=>P(e)[ag](P(t))):!i),W=async(game,e)=>{const t=await p(game,e)
return t?(await game.files("Ship").get(t))?.current_location:l(e)?"":_(game,"Known place")},A="Tell the player they can't afford it, then play the scene. Money comes only from play. Nothing was changed."
async function J(game,e,t,n,a){const i=(e=>{const t=e[az](0,20),n=e[az](20)[ad](e=>e&&e.key&&bs!==e.key)[az](0,40)
return t[bG](n)})([a,...t.resource_ledger||[]])
await t[aC]({...n,resource_ledger:i})}const z=["common","uncommon","rare"],D=e=>e<=4?0:e<=8?1:2,H=e=>/['’]s\b/.test(String(e||"")),G=e=>H(e[ac])||"ego"===e[bY]||(e.keywords||[])[bi](e=>bt===e||aM===e),U=e=>Math[aX](e).toLocaleString("en-US")
async function V(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return String(t&&t.content||"")[aE]("\n")[ad](e=>e.startsWith("- ")).map(e=>e[az](2)[aE](" | "))}const K=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),Q=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),X=e=>K(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards")
export default defineScript({description:"Every purchase, sale, payment and price lookup (price). The crew purse pays what it covers whole, else the character's own Beri: Food, Water and Ammo; gear from a trader or a port, sold at half; Stash gear to a crew member; crew Beri pooled into the purse; pay for a meal, room, fare, bribe or tip; a ship gained (new_ship) or lost (lost_ship).",beforeNarrationTrigger:"The crew asks a price, buys, sells or pays, gets or loses a ship, shares Stash gear or pools Beri.",visibility:"player",input:{pay:{type:"object",optional:true,properties:{amount:{type:"integer",minimum:1},for:{type:"string"},to:{type:"string",optional:true}},description:"Pay Beri: amount, for (a meal, room, fare, bribe, tip), to (optional: the Character who gets it). Run it alone."},resolve_purse:{type:"boolean",optional:true,description:"Look up the crew purse for Loot, Ship Project or World Update. Changes nothing."},crew_ship:{type:"boolean",optional:true,description:"For Sail: the ship the crew sails; with ship, whether she is theirs."},voyage_end:{type:"object",optional:true,properties:{due:{type:"boolean",optional:true},ashore:{type:"boolean",optional:true},port:{type:"string",optional:true}},description:"For Sail: close the voyage. Never run it yourself."},lost_ship:{type:"object",optional:true,properties:{name:{type:"string"},how:{type:"string",enum:["wrecked","sunk","sold","taken"]},to:{type:"string",optional:true},price:{type:"integer",optional:true,minimum:1}},description:"The crew loses a ship. how sold also covers given away. to: new owner (sold or taken). price: a sale's. Run alone."},new_ship:{type:"object",optional:true,properties:{name:{type:"string"},ship_type:{type:"string",enum:["Dinghy","Rowboat","Raft","Cutter","Sloop","Caravel","Brigantine","Barque","Galleon","Frigate","Warship","Man O' War","Airship","Submarine","Ironclad","Snail Ship"]},port:{type:"string"},crew:{type:"boolean"},price:{type:"integer",optional:true,minimum:0},from_owner:{type:"boolean",optional:true,description:"true: her owner sold or gave her to the crew, she is their prize, or they have her back after losing her."},distinct:{type:"boolean",optional:true,description:"true: a new ship, not the listed ship with a near name."},sail:{type:"boolean",optional:true,description:"true: the crew sails another ship and the player chooses to sail her now."}},description:"A ship to get or switch to: name, ship_type, port, crew (true: theirs), price (0 if given; a price: the crew buys her)."},trader:{type:"string",optional:true,description:"The shopkeeper selling or buying, by Character name. Their inventory is the stock; bought gear leaves it."},who:{type:"string",optional:true,description:"Who gets bought or taken gear, sells gear, or pays when the purse can't. Leave out to use the Stash."},buy:{type:"array",optional:true,items:{type:"string"},description:"Equipment to buy, by exact name; repeat a name to buy two."},sell:{type:"array",optional:true,items:{type:"string"},description:"Equipment to sell, by exact name, from who's inventory or the Stash."},take:{type:"array",optional:true,items:{type:"string"},description:"Equipment to move from the Stash to who."},pool:{type:"array",optional:true,items:{type:"string"},description:"Crew members whose own Beri go into the crew purse."},pool_amount:{type:"integer",optional:true,minimum:1,description:"Beri each one puts in. Leave out only when they give everything."},price:{type:"string",optional:true,description:"What a thing or service costs: one or two words, e.g. meal, inn, passage. Run it alone. Changes nothing."},food:{type:"integer",optional:true,minimum:0,description:"Food to buy into the crew ship's stores (1 feeds one person for a day)."},water:{type:"integer",optional:true,minimum:0,description:"Water to buy into the crew ship's stores (1 for one person for a day)."},ammo:{type:"integer",optional:true,minimum:0,description:"Cannon Ammo to buy into the crew ship's stores."},price_factor:{type:"number",optional:true,minimum:.5,maximum:4,description:"Purchases only, a price set in play: 1.5 for a greedy merchant, 0.8 after a bargain. Default 1."},place:{type:"string",optional:true,description:"The port, by name. Leave out to use the current place."},ship:{type:"string",optional:true,description:"The crew's Ship file: its stores fill and its owner's purse pays first. Leave out for the ship the crew sails."},browse:{type:"object",optional:true,properties:{place:{type:"string",optional:true},max_price:{type:"integer",optional:true,minimum:1},tag:{type:"string",optional:true}},description:"Change nothing; list up to 8 items a port here sells: {place?, max_price?, tag?}, e.g. tag sword."}},async run(t,{game}){if(t[aD]){if(Object[aW](t)[bi](([e,t])=>![aD,aA,bH,aK][ag](e)&&t&&!(Array.isArray(t)&&!t[ab])))throw new Error("Run Shop with price alone, then the rest in a second Shop run. Nothing was changed.")
return async function(game,t){const n=e=>String(e||"")[ai]()[ar](/['’]/g,"")[aE](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e&&!/^(a|an|the|of|for|to|in|and|or|my|some|with|buy|price|cost|how|much|town)$/.test(e)).map(e=>e[ab]>2?e[ar](/s$/,""):e),a=[...new Set(n(t))],i=(e,t,i,r=0)=>{const o=n(e),s=n(t)
return{say:i,price:r,name:e,all:a[ab]?a.every(e=>o[ag](e))?2:a.every(e=>o[ag](e)||s[ag](e))?1:0:0,score:a.reduce((e,t)=>e+(o[ag](t)?3:s[ag](t)?1:0),0)}},r=(await V(game,"Script Data - Prices"))[ad](e=>6===e[ab]).map(([e,t,n,a,r,o])=>Object.assign(i(e,o,e+bz+U(n)+ba+("each"===r?"":aJ+r)+" ("+U(t)+" in a poor place, "+U(a)+" in a rich one)."),{boat:E[e]?1:0,wage:/\bwage\b/.test(o)})),o=(await V(game,bo)).map(e=>{const t=String(e[1]||"")[ar](/ \[[^\]]*\]$/,""),n=String(e[3]||"")[aE](aJ),a=Number(e[6])||0
return a>0&&z[bi](e=>n[ag](e))&&!H(t)&&![bt,aM,bI][bi](e=>n[ag](e))?i(t,n[aI](aJ),t+bz+U(a)+a_,a):null})[ad](Boolean),s=Math.max(...r[bG](o).map(e=>e.all),0),l=(e,t)=>e[ad](e=>s?e.all===s:e.score).sort((e,t)=>t.score-e.score||e[aD]-t[aD])[az](0,t),c=l(r,4),h=l(o,3),p=c[bG](h).map(e=>e.say),u=e=>e.map(e=>e[bg])[aI](bh),w=c[ad](e=>!e.boat&&!e.wage),f=c[ad](e=>e.wage),m=c[ad](e=>e.boat),d=[w[ab]&&"Pay for "+u(w)+" with Shop pay.",f[ab]&&"When the crew hires someone, run Shop pay. When the crew earns it, run Loot with source job and beri.",m[ab]&&"Buy "+u(m)+" with Shop new_ship and its price.",h[ab]&&"Buy "+u(h)+" with Shop buy."][ad](Boolean),g=Object.keys(e)[ad](e=>a[ag](e)).map(t=>t+aJ+U(e[t])+ba)
return g[ab]&&p[a6]("Ship stores: "+g[aI](bh)+" (Shop "+Object.keys(e)[ad](e=>a[ag](e))[aI](bh)+")."),{tell_them:p[ab]?p[aI](aJ)+(d[ab]?aJ+d[aI](aJ):""):"Not on the list. Set a price as in Japan today: 1 Beri is 1 yen. Tell the player. When they agree, run Shop with pay, or new_ship for a ship.",run_again:null,next_call:null}}(game,t[aD])}if(t[au]&&!t[bb]?.[ab])throw new Error("Run Shop again with pool: [<the names who put it in>] and the same pool_amount. Nothing was changed.")
const r=await game.currentState.get()
if(Object[bD](t).every(e=>null==e)){const e=await async function(game){const e=Object[bD]((await _(game,aj))?.asked||{})[ad](e=>e[1]===(game.currentTurn??0)).reverse()
for(const t of e)if(await game.files("Ship").get(t[0]))return t[2]
return e[0]?.[2]||null}(game)
e&&(t={new_ship:e})}if(t.crew_ship&&t[aw]){const e=await game.files("Ship").get(t[aw]),n=await f(game,r)
return await j(game,r,n),{ship:e?e[ac]:"",theirs:!!e&&n(e),stop:await T(game,e,e?e[ac]:t[aw])}}if(t.crew_ship){const e=(await I(game,r,await f(game,r))).said
return{ship:await m(game,r),ships:e}}if(t.voyage_end)return await q(game,t.voyage_end),{}
if(t.lost_ship)return async function(game,e,t,n){const a=String(t[bg]||"").trim(),i=await game.files("Ship").get(a)
if(!i){const t=(await I(game,e,n)).said
throw new Error(t?aB+a+". Run Shop again with lost_ship and name: "+t[aE]("|")[aI](bO)+am:a+" has no Ship file, so no ship record changes. Play the loss in the scene.")}const r=await _(game,al)||{},s=r[i[aa]],l=bQ===t.how||"taken"===t.how
if(s&&("wrecked"!==s.how||!l))return{ship:i[ac],tell_them:i[ac]+a4+s.how+" already. Nothing was changed."}
const h=(await $(game))?.jobs?.[aq],u=h?.[aw]===i[ac]||!!c(o(e),i),f=h?h[aw]===i[ac]:u,m=w(await p(game,e),i)
if(!n(i)&&!u)throw new Error(i[ac]+" is not the crew's ship. Nothing was changed. Play the scene.")
const d=String(t.to||"").trim(),g=bQ===t.how&&t[aD]||0
if(l&&!d)throw new Error("Run Shop again with the same lost_ship and to: the new owner's name. Nothing was changed.")
if(g&&!n(i))throw new Error(i[ac]+" is not the crew's to sell. Run Shop again with the same lost_ship and price left out. Nothing was changed.")
const y=l?await game.files("Faction").get(d)||await game.files("Character").get(d):null
let b=""
if(g){const t=v(i,n)?(await N(game,i[ah],n.pc))[ah]:null,a=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
if(t)await J(0,0,t,{resource_beri:(t[ak]||0)+g},{day:a?Number(a[1]):null,key:bs,beri:g,entry:("Sold "+i[ac]+bR+d)[az](0,300)})
else if(n.pc){const e=n.pc[aP]||{amount:0,debt:0,currency:aS}
await n.pc[aC]({wealth:{...e,amount:(e[ax]||0)+g}})}b=aJ+U(g)+" Beri go "+(t?"into the crew purse.":"to "+n.pc?.[ac]+a0)}const S=await _(game,aj)||{},j=(S[a3]||[])[ad](e=>e[af]!==i[aa]),x=y&&ah===y[bY]
await i[aC](l?{faction:x?B(y,ah):null,captain:y&&!x?B(y,bE):null}:{condition:"Poor"}),(S[a3]||[])[ab]!==j[ab]&&await k(game,aj,{...S,crew:j})
const C=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
await k(game,al,{...r,[i[aa]]:{how:t.how,day:C?Number(C[1]):null}})
const T=(await I(game,e,n)).mine[ad](e=>e[aa]!==i[aa])
await q(game,{lost:i})
let E=i[ac]+a4+t.how+(d&&l?bR+(y?y[ac]:d):"")+a0+b+(h?.[aw]===i[ac]?" Her voyage is over.":""),L=!1
if(f){const t=await W(game,e),n=T[ad](n=>F(e,n[at],t,h?.started))
L=n[ab]>1,await scripts.sailPlan({by:a5,ship:1===n[ab]?n[0][ac]:"",on_ship:!0}),E+=1===n[ab]?a7+n[0][ac]+" now.":L?aJ+n.map(e=>e[ac])[aI](bA)+" lie here. Ask the player which to sail. Then run Sail with plan true and ship.":T[ab]?aJ+T.map(e=>e[ac]+bC+(e[at]||"a place not on record"))[aI](bu)+a0:" The crew has no ship to sail.",L||(E+=" The On Ship tracker is up to date: leave it.")}return{ship:i[ac],tell_them:E+(!L&&(m||f&&bQ!==t.how)?" Set place to where the crew ends up.":"")}}(game,r,t.lost_ship,await f(game,r))
let l=null,h=null
if(t[bc]){if(t.pay)throw new Error("new_ship takes its own price. Run Shop again with the same new_ship"+(t[bc][aD]?"":", price: <what she costs> in it,")+" and pay left out. Nothing was changed.")
const e=e=>e[aI](bh)[ar](/, (?=[^,]*$)/,bA),n=["food",bS,"ammo"][ad](e=>t[e]),a=[e(["buy",bJ,bK,bb][ad](e=>t[e]?.[ab])),bc,e(n)][ad](Boolean)
if(a[ab]>1)throw new Error("Run Shop with "+a[0]+" on its own first, then "+a[az](1)[aI](", then ")+am)
if(h=await f(game,r),l=await async function(game,e,t,n){t[aD]>0&&(t={...t,crew:!0})
const a=String(t[bg]).trim(),i=a[ai](),r=game.currentTurn??0
await j(game,e,n)
const l=async(t,a,i,r)=>{if(n.r&&t&&(t[ak]||0)>=i)return t
const{owns:o,kitty:s}=await R(game,e,n,a)
return O(o||n.r?s||t:null,n.pc,i,r)},h=await _(game,aj)||{},p=h.asked||{},u=h.done||{},w=h.named||{},f=await game.files("Ship").get(a)||w[i]&&await game.files("Ship").get(w[i])
if(!f){if(p[i]?.[1]===r)throw new Error(aB+a+" yet. Run Shop again with new_ship and name: the name in create()'s answer.")
const e=!t.distinct&&await async function(game,e){const t=e=>String(e)[ai]()[ar](/[^\p{L}\p{M}\p{N}]+/gu,aJ)[aE](aJ)[ad](e=>e&&!["the","a","an","of",aw][ag](e)),n=t(e)
for(const e of n[0]?await game.files("Lore").getMany([a8,a9]):[])for(const a of String(e&&e.content||"")[aE]("\n")){const e=a[aE](" | "),i="- place"===e[0]&&/\bship\b/.test(e[3]||"")&&e[1][ar](/ \[[^\]]*\]$/,"")
if(i&&n.every(e=>t(i)[ag](e)))return i}return""}(game,a)
if(e)return{ship:"",run_again:e+" has a Ship file. If she is meant, run Shop again with new_ship and name: "+e+". For a new ship, run Shop again with the same new_ship and distinct: true.",tell_them:""}
t[a3]&&t[aD]>0&&await l((await L(game,n)).purse,null,t[aD],a)
const{[i]:o,...s}=p
return await k(game,aj,{...h,asked:{...s,[i]:[a,r,t]}}),{ship:a,next_call:"create("+JSON[an]({description:"Name: "+a+". A Ship, a "+t[av]+". Top-down deck plan of the ship alone at sea, open water on all sides, 2 m square grid, water transport."})+")",run_again:o?"If create() made her under another name, run Shop again with new_ship and that name. Otherwise send next_call again.":"Send next_call exactly as it is written. Then run Shop again with the same new_ship.",tell_them:""}}const m=p[i]?i:null==u[f[aa]]?Object.keys(p)[aV](e=>String(f.description||"").startsWith("Name: "+p[e][0]+". A Ship,")):null,d=m&&(r-p[m][1]<=1||!f[ah]&&!f[aG])?m:null,g=n(f),S=!!d||!f[av],I=e=>f[ac]+a4+e+am
if(m&&!d&&g&&!S){const{[m]:e,...t}=p
await k(game,aj,{...h,asked:t,done:{...u,[f[aa]]:r}})}const C=await $(game),T={...C?.[br]?.[al]},M=T[f[aa]],q=!!(M&&t[a3]&&t.from_owner)
if(M&&t[a3]&&!q)throw new Error(I(M.how)+" If the crew has her back, run Shop again with the same new_ship and from_owner: true.")
const P=C?.jobs?.[aq],A=s(o(e)).map(e=>e.ref)[ad](e=>e?.[bg]),J=(A[0]?await game.files("Ship").getMany(A.map(e=>e[af]?e:e[bg])):[])[aV](e=>e&&!T[e[aa]])?.[ac],z=e=>f[ac]+bC+e+a0+(J?aN+J+a0:""),D=async t=>P?{ship:f[ac],tell_them:bd+P[aw]+" until this voyage ends. "+I(t)}:c(o(e),f)||F(e,f[at],await W(game,e))?(await scripts.sailPlan({by:a5,ship:f[ac],on_ship:!0}),{ship:f[ac],tell_them:bd+f[ac]+" now."}):{ship:f[ac],tell_them:z(f[at])},H=t=>!J||P||c(o(e),f)?"":aN+J+". If the player chooses to sail "+t+" now, run Shop again with the same new_ship and sail: true."
if(!q&&null!=u[f[aa]]&&(!t[a3]||g))return t[a3]&&t[a5]?D(bk):{ship:f[ac],tell_them:I(bk)+(t[a3]?H(f[ac]):"")}
if(!q&&g&&!S)return t[a3]&&t[a5]?D(aL):{ship:f[ac],tell_them:I(aL)+H(f[ac])}
if((f[ah]||f[aG])&&!d&&!g&&(!t[a3]||!t.from_owner)){const e=f[ah]&&await game.files("Faction").get(f[ah])||f[aG]&&await game.files("Character").get(f[aG]),n=e?e[ac]+(/s$/.test(e[ac])?"'":"'s"):"another crew's"
if(!t[a3])return{ship:f[ac],tell_them:I(n+" ship")}
throw new Error(I(n+" ship")+" When "+(e?e[ac]:"her owner")+" sells or gives her, or the crew took her as a prize, run Shop again with the same new_ship and from_owner: true. Otherwise tell the player she is not theirs to take, then play the scene.")}const G=Object.keys(E).indexOf(t[av]),U=!t[a3]||g&&!d?null:await L(game,n),V=t[a3]&&(U||q)&&t[aD]||0,K=V?await l(U?U.purse:v(f,n)?(await N(game,f[ah],n.pc))[ah]:null,f,V,f[ac]):null,Q=S&&await game.files("Ship Hull Profile").get(G<6?"Small Hull":G<10?"Medium Hull":"Large Hull"),X=t[a3]&&!P&&(!J||t[a5]&&F(e,t.port,await W(game,e)))
q&&(delete T[f[aa]],await k(game,al,Object.keys(T)[ab]?T:null))
const Y=y(f)
await b(game,f,S?{food:-Y.food,water:-Y[bS],ammo:-Y.ammo}:{},null,{current_location:t.port,...S?{heading:"",destination:"",currentState:"",ship_type:t[av],base_speed:E[t[av]][0],capacity:E[t[av]][1],hull:80,condition:"Good",hull_profile:B(Q,"ship-hull-profile")}:{},...q?{hull:80,condition:"Good"}:{},...U?{faction:U[ah],captain:U[aG]}:d&&!t[a3]?{faction:null,captain:null}:{}}),X&&await scripts.sailPlan({by:a5,ship:f[ac],on_ship:!0})
const Z={...p},ee=B(f,aw)
return m&&delete Z[m],await k(game,aj,{asked:Z,done:{...u,[f[aa]]:r},named:{...w,[i]:ee,...d?{[d]:ee}:{}},crew:await x(game,n,(h[a3]||[])[ad](e=>e[af]!==ee[af]),t[a3]?[ee]:[])}),{ship:f[ac],price:V,purse:K,tell_them:f[ac]+(t[a3]?" is the crew's ship":" is a "+(S?t[av]:f[av]))+", at "+t.port+a0+(t[a3]&&P?a7+P[aw]+" until this voyage ends.":""),next:!t[a3]||X?"":t[a5]&&J&&!P&&!c(o(e),f)?aJ+z(t.port):H(f[ac])}}(game,r,t[bc],h),!l[aD]){const{next:e,purse:t,...n}=l
return{...n,tell_them:n.tell_them+(e||"")}}t={pay:{amount:l[aD],for:l[aw]},ship:l[aw]}}if(t.browse){const e=o(r),i=e&&e[bm][aV](e=>aT===e[bl])
let s=[a(t.browse[aA]),r&&r[aA]&&r[aA][bg],i&&i.text].map(n)[aV](e=>null!=e)
if(null==s){const e=await game.playerCharacter()
s=e&&e.level||10}return async function(game,e,t,n){const i=e=>V(game,e),r=e=>String(e||"")[ai]().normalize("NFD")[ar](/[\u0300-\u036f]/g,"")[ar](/['’"]/g,"")[ar](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ar](/^-|-$/g,""),o=a(e[aA])||t&&t[aA]&&t[aA][bg]||""
let s=r(o)
const l=(await i(a8))[bG](await i(a9)).map(e=>({c:e,m:/^(.*) \[([^\]]*)\]$/.exec(e[1]||"")}))[ad](e=>e.m),c=l[aV](e=>e.m[2]===r(o)||r(e.m[1])===r(o))||l[aV](e=>String(e.c[6]||"")[aE](";").map(r)[ag](r(o)))
c&&(s=(c.c[2]||"")[aE](";")[0]||c.m[2])
const h=D(n),p=String(e.tag||"")[ai]()[aE](/[^a-z0-9-]+/)[ad](e=>e[ab]>2),u=(await i(bo)).map(t=>{const n=/^(.*) \[([^\]]*)\]$/.exec(t[1]||""),a=String(t[3]||"")[aE](aJ),i=t[2]?t[2][aE](";"):[],r=Number(t[6])||0,o=z[aV](e=>a[ag](e))
if(!n||!o||z.indexOf(o)>h||!(r>0)||H(n[1])||a[ag](bt)||a[ag](aM)||a[ag](bI))return null
if(e.max_price&&r>e.max_price)return null
const l=p[ad](e=>a[bi](t=>t[aE]("-")[ag](e))||String(t[4])[ai]()[ag](e))[ab]
return p[ab]&&!l?null:{name:n[1],price:r,rarity:o,local:i[ag](s),kind:a[0]+(a[ag](bT)?"-worn":""),score:2*l+(i[ag](s)?3:i[ab]?-1:0)+Number(t[5])/3}})[ad](Boolean),w=p[ab]?u.sort((e,t)=>t.score-e.score)[az](0,8):function(e){const t=new Map
for(const n of e[az]().sort((e,t)=>t.local-e.local||e[aD]-t[aD]||(e[bg]<t[bg]?-1:1)))t.has(n.kind)||t.set(n.kind,[]),t.get(n.kind)[a6](n)
const n=[...t[bD]()],a=[]
for(let e=0;a[ab]<8&&n[bi](e=>e[ab]);e++){const t=n[e%n[ab]]
t[ab]&&a[a6](t.shift())}return a}(u)
return{for_sale:w[ab]?w.map(({name:e,price:t,rarity:n,local:a})=>({name:e,price:t,rarity:n,local:a})):null,tell_them:w[ab]?"For sale here (pace "+n+"): "+w.map(e=>e[bg]+aJ+U(e[aD])+ba+(e.local?" (local)":""))[aI](bu)+". To buy: Run Shop with buy: [<names>]."+(p[ab]?"":" For one kind of goods: Run Shop with browse: {tag: <word>}."):"Nothing fits for sale here.",next_call:null,run_again:null}}(game,t.browse,r,s)}let{ship:u,faction:g,refused:S,no_ship:P,member:K,aboard:Q,nobody:X}=await async function(game,e,t,n,a){const i=(e,t)=>{if(n)return{ship:null,faction:null,refused:e,...t}
throw new Error(e)},r={trackers:e&&e[a1]||[]},o=async()=>a||(a=await f(game,r)),s=t||await m(game,r)
if(!s){const e=(await I(game,r,await o())).mine,t=[]
for(const n of e)v(n,a)&&t[a6](await N(game,n[ah],a.pc))
const n=1===new Set(t.map(e=>e[ah]?.[aa])[ad](Boolean)).size&&t[aV](e=>e[ah])
return{ship:null,faction:n?n[ah]:null}}const l=await game.files("Ship").get(s)
if(!l){const e=t?(await I(game,r,await o())).said:""
return i(d(aU,s,e),{no_ship:e})}await o()
const c=await N(game,l[ah],a.pc)
return c.missing?i(l[ac]+"'s recorded owner is missing, so the crew purse can't be used. Tell the player the deal can't be made now, then play the scene. Nothing was changed."):v(l,a)?c.member?{ship:null,faction:null,member:c.member,aboard:l[ac]}:{ship:l,faction:c[ah]||null}:a(l)?{ship:l,faction:null}:{ship:null,faction:null,...c[ah]||c.member?{passenger:l[ac]}:{},...l[ah]||l[aG]?{}:{nobody:l}}}(game,r,t[aw],t[bZ],h)
if(t[bZ])return{faction_id:g?g.$id:null,...S?{refused:S}:{},...null!=P?{no_ship:P}:{}}
const Y=l||g||u||K?null:(await R(game,r,h||(h=await f(game,r)))).kitty
if(l&&(g=l.purse),t.pay){const e=Math[aX](Number(t.pay[ax])||0),n=String(t.pay.for||"").trim()[az](0,80)
if(!(e>0&&n))throw new Error("Run Shop again with pay: {amount: <Beri above 0>, for: <what is paid>}. Nothing was changed.")
if(["buy",bJ,bK,bb][bi](e=>(t[e]||[])[ab])||t.food||t[bS]||t.ammo)throw new Error("Run pay on its own, then the rest in a second Shop run. Nothing was changed.")
const a=t.pay.to?await game.files("Character").get(t.pay.to):null,o=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),s="Paid "+U(e)+" Beri for "+n+(t.pay.to?bR+(a?a[ac]:t.pay.to):"")
let c,p=null
const u=h?.pc||await game.playerCharacter(),w=g||Y,f=!t[bH]||(g?.[ak]||0)>=e?u:await i(game,ay,t[bH],aU,bH,"Leave who out: the player's character pays.")
if(!w&&!f)throw new Error("No crew ship and no player's character. Run Shop again with who: <the one who pays> and the same pay.")
const m=l?g:O(w,f,e,n,u)
if(!m&&a&&a.$id===f.$id)throw new Error(f[ac]+" can't pay themselves. Run Shop again with who: <another Character who pays>. Nothing was changed.")
if(m)c=(m[ak]||0)-e,await J(0,0,m,{resource_beri:c},{day:o,key:bs,beri:-e,entry:s[az](0,300)})
else{p=f
const t=p[aP]||{amount:0,debt:0,currency:aS}
c=(t[ax]||0)-e,await p[aC]({wealth:{...t,amount:c}})}if(a&&(!p||a.$id!==p.$id)){const t=a[aP]||{amount:0,debt:0,currency:aS}
await a[aC]({wealth:{...t,amount:(t[ax]||0)+e}})}return{done:[s],paid:U(e),received:"0",purse:c,owner:p?p[ac]:null,left:c,tell_them:(l?l.tell_them+aJ:"")+s+bP+(p?(w||l?p[ac]+aF:"")+p[ac]+aH:ao)+U(c)+a_+(l?.next||""),run_again:null,next_call:null}}const Z={}
for(const e of["buy",bJ,bK,bb])(t[e]||[])[ab]>10&&(Z[e]=t[e][az](10))
const ee=(t.buy||[])[az](0,10),te=(t[bJ]||[])[az](0,10),ne=(t[bK]||[])[az](0,10),ae=(t[bb]||[])[az](0,10)
let ie=Object.keys(Z)[ab]?"Run Shop again with "+Object.keys(Z).map(e=>e+bz+JSON[an](Z[e]))[aI](bh)+[bH,aK,aA,aw,bL,...Z[bb]?[au]:[]][ad](e=>null!=t[e]).map(e=>bh+e+bz+JSON[an](t[e]))[aI]("")+" (only the first 10 of a list are done in one run).":null,re=t.food||0,oe=t[bS]||0,se=0
const le=t.ammo||0
let ce=!g
const he=re||oe||le
if(K&&(ne[ab]||ae[ab]||he))throw new Error(Q+"'s stores come from "+K+"'s purse, closed to all but its boss. Tell the player only gear can be bought, with their own Beri, then play the scene. Nothing was changed.")
if(he&&u){const e=await T(game,u,u[ac])
if(e)throw new Error(e+" Nothing was changed.")}if(he&&!u){const e=await T(game,null,t[aw])
if(e)throw new Error(e)
if(X)throw new Error((pe=X)[ac]+" is nobody's ship. If she is the crew's now, run Shop with new_ship: "+JSON[an]({name:pe[ac],ship_type:pe[av]||"Sloop",port:pe[at]||"<where she is>",crew:!0,from_owner:!0})+". Then run Shop again. Otherwise tell the player only gear can be bought, then play the scene. Nothing was changed.")
const n=t[aw]?"":(await I(game,r,h||(h=await f(game,r)))).mine.map(e=>e[ac])[aI]("|"),a=t[aw]||n?[]:s(o(r)).map(e=>e.ref)[ad](e=>e?.[bg]),i=a[0]?await game.files("Ship").getMany(a.map(e=>e[af]?e:e[bg])):[],l=a[aV]((e,t)=>!i[t])
if(n||l)throw new Error(d(aU,n?"":l[bg],n))}var pe
if(!u&&he&&(Y||!ce))throw new Error("Food, water and ammo need a crew-owned ship. Tell the player stores can't be bought without one, then play the scene. Nothing was changed.")
if(!Y&&!u&&!he&&ae[ab]&&h?.pf&&!(await N(game,h.pf,h.pc))[ah]&&!(await R(game,r,h)).owns)throw new Error(h.pf[ac]+"'s purse is closed to all but its boss. Tell the player each keeps their own Beri, then play the scene. Nothing was changed.")
if(!Y&&!u&&!he&&(ne[ab]||ae[ab])&&!h?.r)throw new Error("No crew purse: Party's Player faction is empty. If the crew has a Faction file, link it there and run Shop again. If not, play the scene: each keeps their own Beri. Nothing was changed.")
if(ce&&(!Y&&(ne[ab]||ae[ab])||!u&&he))throw new Error((u?"Take and pool need a crew purse: "+u[ac]+" has no Faction. Tell the player only gear and stores can be bought":"Food, water, ammo, take and pool need a crew-owned ship. Tell the player only gear can be bought without a crew ship")+", then play the scene. Nothing was changed.")
if(!(ee[ab]||te[ab]||ne[ab]||ae[ab]||re||oe||le))throw new Error("Nothing to do. Put one of these inside input: pay: {amount, for}, price: <word>, new_ship: {name, ship_type, port, crew, price}, buy, sell or take: [<Equipment names>], pool: [<names>], or food, water or ammo: <N>.")
if(ne[ab]&&!t[bH])throw new Error("Run Shop again with who: <the crew member who gets the gear>, and the same take.")
let ue=t[bL]||1,we=null,fe=!1
const me=(()=>{const e=/\bday\s+(\d+)/i.exec(String(r&&r.time||""))
return e?Number(e[1]):null})(),de=o(r),ge=de&&de[bm][aV](e=>"text"===e.kind&&aT===e[bl]),ye=ge?ge.text:"",be=r&&r.travel
let Se=null
for(const e of[a(t[aA]),r&&r[aA]&&r[aA][bg],be&&be.from,be&&be.to,ye])if(Se=n(e),null!=Se)break
if(null==Se){const e=await game.playerCharacter()
Se=e&&e.level||10}const $e=D(Se),_e=t[aK]?await game.files("Character").get(t[aK],{include:[aQ]}):null
t[aK]&&!_e&&await i(game,ay,t[aK],aU,aK,"A shopkeeper with no Character sheet: leave trader out (the port's stock).")
const ke=_e&&(_e[a2]||(_e.factionTies||[])[0])||null
if(ke){const e=(r&&r[a1]||[])[aV](e=>"Party"===e[bg]),t=e&&e[bm][aV](e=>bW===e.kind&&bj===e[bl]),n=t&&t[aW]&&t[aW][0]&&t[aW][0].ref?String(t[aW][0].ref[bg]||""):"",a=n?await game.files("Faction").get(n):null,i=a?await game.files("Faction").get(ke):null,o=i&&(i.relations||[])[aV](e=>e[ah]&&"object"==typeof e[ah]&&e[ah][af]===a[aa]),s={allied:.8,friendly:.9,wary:1.25,rival:1.25,hostile:1.5}
if(o&&"at_war"===o[bM]&&(ee[ab]||re||oe||le))throw new Error(_e[ac]+" will not trade with the crew: "+i[ac]+" is at war with them. Tell the player "+_e[ac]+" refuses to sell, then play the scene. Nothing was changed.")
o&&s[o[bM]]&&(ue=Math[aX](ue*s[o[bM]]*100)/100,we=i[ac]+a4+o[bM]+" toward the crew: prices x"+s[o[bM]]+a0)}const ve=[...new Set([...ee,...te,...ne])],Ne=ve[ab]?await game.files("Equipment").getMany(ve):[],Ie=new Map(ve.map((e,t)=>[e,Ne[t]])),je=ve[ad](e=>!Ie.get(e))
if(je[ab]){const e=await game.files("Ego").getMany(je)
je.forEach((t,n)=>{e[n]&&Ie.set(t,e[n])})}const xe=ve[ad](e=>!Ie.get(e))
if(xe[ab])throw new Error("No Equipment or Ego called: "+xe[aI](bh)+". Run Shop again with the exact Equipment names (search Equipment for them); nothing was changed.")
const Ce=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[af]===t[aa]||e.slug===t.$slug),Te=Math[aX](e.food*ue),Ee=Math[aX](e[bS]*ue),Be=Math[aX](e.ammo*ue),Le=ee.reduce((e,t)=>e+Math[aX]((Ie.get(t)[bp]||0)*ue),0)+re*Te+oe*Ee+le*Be,Me="Run Shop again with sell alone, then run the rest in a second Shop call. Nothing was changed."
if(Y&&(ne[ab]||ae[ab]||ee[ab]&&(Y[ak]||0)>=Le)){if(te[ab])throw new Error(Me)
g=Y,ce=!1}if(g&&!ne[ab]&&!ae[ab]&&Le>(g[ak]||0)+te.reduce((e,t)=>e+Math[aX]((Ie.get(t)[bp]||0)/2),0)){const e=t[bH]?await game.files("Character").get(t[bH]):await game.playerCharacter()
if((e?.[aP]?.[ax]||0)>=Le){if(te[ab])throw new Error(Me)
g=null,ce=!0,fe=!0,ie&&(ie+=" Keep who: "+JSON[an](e[ac])+a0)}}const Oe=!t[bH]
if(ce&&!t[bH]){const e=await game.playerCharacter()
if(!e)throw new Error("No crew ship and no player's character. Run Shop again with who: <the buyer>.")
t={...t,who:e[ac]}}const Re=t[bH]?await game.files("Character").get(t[bH],{include:[aQ]}):null
if(t[bH]&&!Re&&await i(game,ay,t[bH],aU,bH,"Leave who out to use the Stash."),_e&&Re&&_e.$id===Re.$id)throw new Error("The trader and who are the same person. Run Shop again with trader: <the shopkeeper> and who: <the buyer>. Nothing was changed.")
let qe=Re?(Re[aQ]||[]).map(e=>({...e})):null
const Pe=_e?(_e[aQ]||[]).map(e=>({...e})):null
let Fe=ce?[]:(g[aY]||[]).map(e=>({...e}))
const We=(e,t)=>{const n=e[aV](e=>Ce(e.item,t))
n?n[ap]=(n[ap]||0)+1:e[a6]({item:t,quantity:1})},Ae=(e,t)=>{const n=e[aV](e=>Ce(e.item,t)&&(e[ap]||0)>0)
return!!n&&(n[ap]-=1,!0)}
let Je=0,ze=0,De=0,He=0
const Ge=[],Ue=[]
for(const e of ee){const t=Ie.get(e)
if(_e){if(!(t[bp]>0)){Ue[a6](t[ac]+" has no price; "+_e[ac]+" will not sell it.")
continue}if(!Ae(Pe,t)){Ue[a6](_e[ac]+bU+t[ac]+" to sell.")
continue}}else{if(!(t[bp]>0)||!z[ag](t.rarity)||G(t)){Ue[a6](t[ac]+" is not for sale here: only a trader who holds it can sell it.")
continue}if(z.indexOf(t.rarity)>$e){Ue[a6](t[ac]+" ("+t.rarity+") is not sold in a port this early on the route.")
continue}}Je+=Math[aX](t[bp]*ue),_e&&(De+=Math[aX](t[bp]*ue)),"Ship Rations"!==t[ac]||!u||K||!se&&await T(game,u,u[ac])?(We(Re?qe:Fe,t),Ge[a6]("bought "+t[ac])):se+=1}for(const e of te){const t=Ie.get(e)
if(Oe&&Y&&!qe?.[bi](e=>Ce(e.item,t)&&e[ap]>0)&&(Y[aY]||[])[bi](e=>Ce(e.item,t)&&e[ap]>0))throw new Error(t[ac]+" lies in the Stash. Run Shop again with take: "+JSON[an]([t[ac]])+" and who: <a crew member>, then sell with that who. Nothing was changed.")
t[bp]>0?Ae(Re?qe:Fe,t)?(ze+=Math[aX](t[bp]/2),_e&&(We(Pe,t),He+=Math[aX](t[bp]/2)),Ge[a6]("sold "+t[ac])):Ue[a6]((Re?Re[ac]:"The Stash")+bU+t[ac]+a0):Ue[a6](t[ac]+" has no price; no merchant buys it.")}for(const e of ne){const t=Ie.get(e)
Ae(Fe,t)?(We(qe,t),Ge[a6](Re[ac]+" takes "+t[ac])):Ue[a6]("The Stash has no "+t[ac]+a0)}if(Ue[ab])throw new Error(Ue[aI](aJ)+" Tell the player in one line what can't be bought or sold here, then play the scene. Nothing was changed.")
const Ve={}
if(Re)for(const e of te){const t=Ie.get(e)
if(qe[bi](e=>Ce(e.item,t)&&(e[ap]||0)>0))continue
const n={...Ve[aO]||Re[aO]||{}}
let a=!1
for(const e of["weapon",b$,bT])n[e]&&Ce(n[e],t)&&(n[e]=null,a=!0)
const i=n[aR]||[]
i[bi](e=>Ce(e,t))&&(n[aR]=i[ad](e=>!Ce(e,t)),a=!0),a&&(Ve[aO]=n)}Je+=re*Te+oe*Ee+le*Be
const Ke=[]
if(ae[ab]){const e=await game.files("Character").getMany(ae),n=new Set
for(let a=0;a<ae[ab];a++){const r=e[a]
if(r||await i(game,ay,ae[a],aU,bb,"Leave them out of pool."),n.has(r.$id))continue
n.add(r.$id)
const o=r[aP]||{amount:0,debt:0,currency:aS},s=t[au]||o[ax]
!t[au]||(o[ax]||0)>=s?s>0&&(ze+=s,Ke[a6]({p:r,w:o,amt:s}),Ge[a6](r[ac]+" puts in "+U(s))):Ue[a6](r[ac]+aH+U(o[ax]||0)+" Beri, less than pool_amount "+U(s)+a0)}if(Ue[ab])throw new Error(Ue[aI](aJ)+" Run Shop again with a smaller pool_amount, or leave them out of pool. Nothing was changed.")}const Qe=ce?Re[aP]||{amount:0,debt:0,currency:aS}:null,Xe=ce?Qe[ax]||0:g[ak]||0,Ye=Xe+ze-Je
if(Ye<0){const e=ce&&Y?ao+U(Y[ak]||0)+bB:"",n=!Y&&ce||!(ee[ab]||re||oe||le)||ae[ab]?t[au]&&1===Ke[ab]&&(Ke[0].w[ax]||0)>=t[au]-Ye?"Run Shop again with pool_amount: "+(t[au]-Ye)+am:A:M([Re,await game.playerCharacter()],Je-ze-((ce?Y:g)[ak]||0))
throw new Error(e+(ce?Re[ac]+aH:ao)+U(Xe)+ba+(ze?" (+"+U(ze)+(ae[ab]?te[ab]?" from sales and the pool":" from the pool":" from sales")+")":"")+bu+(1!==ee[ab]||te[ab]||re||oe||le?"this costs ":"the item costs ")+U(Je)+bP+n)}re+=7*se,oe+=7*se
const Ze=_e?_e[aP]||{amount:0,debt:0,currency:aS}:null
if(_e&&(Ze[ax]||0)+De<He)throw new Error(_e[ac]+" has only "+U((Ze[ax]||0)+De)+" Beri to buy with; the sale asks "+U(He)+". Tell the player "+_e[ac]+" can't pay that much, then play the scene. Nothing was changed.")
const et=async()=>{if(!_e||!ee[ab]&&!te[ab])return
const e={}
for(const t of ee){const n=Ie.get(t)
if(!n||Pe[bi](e=>Ce(e.item,n)&&(e[ap]||0)>0))continue
const a={...e[aO]||_e[aO]||{}}
let i=!1
for(const e of["weapon",b$,bT])a[e]&&Ce(a[e],n)&&(a[e]=null,i=!0)
const r=a[aR]||[]
r[bi](e=>Ce(e,n))&&(a[aR]=r[ad](e=>!Ce(e,n)),i=!0),i&&(e[aO]=a)}await _e[aC]({inventory:Pe[ad](e=>(e[ap]||0)>0).map(e=>({...e,item:e.item})),wealth:{...Ze,amount:(Ze[ax]||0)+De-He},...e})}
if(ce)return await et(),await Re[aC]({wealth:{...Qe,amount:Ye},inventory:qe[ad](e=>(e[ap]||0)>0).map(e=>({...e,item:e.item})),...Ve}),(re||oe||le)&&(await b(game,u,{food:re,water:oe,ammo:le},await C(game,await game.currentState.get(),u)),Ge[a6]((se?se+aZ+u[ac]+bx:"")+"Food +"+re+bN+oe+bV+le)),{standing:we,done:Ge,paid:U(Je),received:U(ze),purse:Ye,owner:Re[ac],tell_them:Ge[aI](bu)+bP+((fe||Y)&&Je?Re[ac]+aF:"")+Re[ac]+aH+U(Ye)+a_,run_again:ie,next_call:null}
for(const{p:e,w:t,amt:n}of Ke)await e[aC]({wealth:{...t,amount:t[ax]-n}})
await et(),Re&&(ee[ab]||te[ab]||ne[ab])&&await Re[aC]({inventory:qe[ad](e=>(e[ap]||0)>0).map(e=>({...e,item:e.item})),...Ve}),(re||oe||le)&&(await b(game,u,{food:re,water:oe,ammo:le},await C(game,await game.currentState.get(),u)),Ge[a6]((se?se+aZ+u[ac]+bx:"")+"Food +"+re+bN+oe+bV+le))
const tt={resource_beri:Ye}
Re&&!ne[ab]||(tt[aY]=Fe[ad](e=>(e[ap]||0)>0).map(e=>({item:e.item,quantity:e[ap]})))
const nt=ze-Je
return await J(0,0,g,tt,{day:me,key:bs,beri:nt,entry:Ge[aI](bu)[az](0,300)}),{done:Ge,paid:U(Je),received:U(ze),purse:Ye,tell_them:Ge[aI](bu)+". The crew purse holds "+U(Ye)+a_,standing:we,run_again:ie,next_call:null}},card(e){return"faction_id"in e||!Array.isArray(e.done)?null:(t=((e,t,n,a,i)=>{const r=(e,t)=>Q({direction:"horizontal",gap:"sm",justify:"between",className:"flex-nowrap"},[K(e[0],b_,t),K(e[1],b_,t+" font-bold")])
return Q({gap:bv,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/49c144ed-cfc1-4ff0-8b7f-3d38e4390843",className:"relative self-center w-72 h-56 shrink-0 pt-11"},[Q({gap:bv,className:"w-44"},[K("Receipt · in Beri","#5a3a1a","text-center text-xs tracking-widest uppercase"),K(t,"#2b1a0e","truncate text-center text-base font-serif font-bold italic"),...n.map(e=>r(e,b0)),Q({gap:bv,className:"mt-2"},[r(a,"text-base font-serif")])]),i?X(i):null])})(0,e.owner||"Crew purse",[["Paid",e.paid],["Received",e.received]],["Holds",U(e.purse)],"0"!==e.paid?"Paid":"0"!==e.received?"Sold":null),n=e.done[ab]?[(a=e.done[aI](bu),Q({gap:bv},[K("Done","#fcd34d","font-serif font-bold"),a?K(a,"#d9c9a3",b0):null]))]:[],Q({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[t][bG](n)))
var t,n,a}})

