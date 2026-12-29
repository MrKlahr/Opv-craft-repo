// $craft {"referenceId":"01a1e341-6daf-7010-a0d6-1fbb1e0d9565","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="$name",ad="filter",af="referenceId",ag="includes",ah="faction",ai="toLowerCase",aj="New ships",ak="resource_beri",al="Lost ships",am=". Nothing was changed.",an="stringify",ao="The crew purse holds ",ap="quantity",aq="Sail voyage",ar="replace",at="current_location",au="pool_amount",av="ship_type",aw="ship",ax="amount",ay="Character",az="slice",aA="place",aB="No Ship called ",aC="update",aD="price",aE="split",aF=" paid from their own Beri. ",aG="captain",aH=" has ",aI="join",aJ=" ",aK="trader",aL="the crew's ship already",aM="named-blade",aN=" The crew still sails ",aO="equipped",aP="wealth",aQ="inventory",aR="accessories",aS="Beri",aT="Course & Destination",aU="Shop",aV="find",aW="entries",aX="round",aY="resource_stash",aZ="Ship pins",a$=" Beri.",a_=".",a0="trackers",a1="primaryFaction",a2="crew",a3=" is ",a4="sail",a5="push",a6=" The crew sails ",a7="Index - Places 1",a8="Index - Places 2",a9=" Beri",ba="pool",bb="new_ship",bc="The crew sails ",bd="fileTypeSlug",bf="name",bg=", ",bh="some",bi="Player faction",bj="set up already",bk="label",bl="fields",bm="Pending berth",bn="Index - Items",bo="value",bp=" again with ",bq="marks",br="shop",bs="unique",bt="; ",bu="none",bv="Leaves port",bw=": ",bx=" and ",bz=" Beri and ",bA=" waits at ",bB="values",bC="character",bD="Sail plan",bE="concat",bF="who",bG="signature",bH="sell",bI="take",bJ="price_factor",bK="stance",bL=", Water +",bM=" or ",bN=". ",bO="sold",bP=" to ",bQ="water",bR="worn",bS=" has no ",bT=", Ammo +",bU="records",bV="On Ship",bW="$fileTypeSlug",bX="resolve_purse",bY="offhand",bZ="#3a2414",b$="text-sm"
const e={food:300,water:100,ammo:1e3},t=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],n=e=>{const n=(e=>String(e||"")[ai]()[ar](/dress[\s-]*rosa/g,"dressrosa")[ar](/fish[\s-]*man/g,"fish-man"))(e),a=t[aV](([e])=>n[ag](e))
return a?a[1]:null},a=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i.test(t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/.test(t)?t[ar](/#[0-9a-f]+$/i,"")[aE]("-")[ad](Boolean).map(e=>e[0].toUpperCase()+e[az](1))[aI](aJ):e}
async function r(game,e,t,n,a,r){const i=t?await game.files(e).get(t):null
if(i)return i
const o=e[ai]()[ar](/ /g,"-"),s=e=>String(e||"")[ai]()[aE](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e[ab]>2),l=((await game.currentState.get()).people||[])[ad](e=>e.file&&e.file[bd]===o).map(e=>e[bf]),c=t&&ay===e?await game.files("NPC").get(t):null,h=c?[]:t?l[ad](e=>{const n=s(t),a=s(e),[r,i]=n[ab]<a[ab]?[n,a]:[a,n]
return r[ab]>0&&r.every(e=>i[ag](e))}):l,p=1===h[ab]?h[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+a_+(c?aJ+c[ac]+" has an NPC file and no Character sheet: "+n+" needs a Character sheet."+(r?"":" Leave "+c[ac]+" out."):p?" Run "+n+bp+a+bw+p+a_:"")+(!c&&l[ab]>(p?1:0)?" Here with a sheet: "+l[aI](bg)+a_:"")+(r?aJ+r:c||p?"":" Give "+a+" the exact name of a "+e+" sheet, or leave it out."))}const i=e=>bU===e.kind&&"Vessel"===e[bk],o=e=>e[a0][aV](e=>bV===e[bf]),s=e=>e?.[bl]?.[aV](i)?.[aW]||[],l=e=>[aw,"ship-compartment"][ag](e[aA]?.file?.[bd]),c=(e,t)=>{const n=s(e)
return n[aV](e=>e.ref?.[af]===t[aa])||n[aV](e=>!e.ref?.[af]&&[t[ac],t.$slug][bh](t=>String(t)[ai]()===String(e.ref?.[bf])[ai]()))},h=(e,t)=>e.map(e=>{const n=i(e)&&(c({fields:[e]},t)||{fields:[{kind:"text",label:"Condition",text:t.condition||"Unknown"}]})
return n?{...e,entries:[{fields:[],...n,ref:n.ref?.[bf]?n.ref:{fileTypeSlug:aw,name:t[ac],referenceId:t[aa]}}]}:e}),p=async(game,e)=>{const t=e[aA]?.file
return l(e)?aw===t[bd]?t:(await game.files("Ship Compartment").get(t))?.ship:null},u=async(game,e,t)=>{const n=await p(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[ac]||""},w=(e,t)=>!!e?.[af]&&e[af]===(t?.[aa]||t?.[af])
async function f(game,e){const t=e[a0][aV](e=>"Party"===e[bf])?.[bl][aV](e=>bi===e[bk])?.[aW]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[af]||t[bf])
return Object.assign(e=>w(e[aG],n)||w(e[ah],t?a:n?.[a1]),{r:t,pf:a,pc:n})}const m=async(game,e)=>{const t=await $(game),n=t?.[bq]?.[al]||{},a=t?.jobs?.[aq]?.[aw]||await u(game,e,n),r=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bf])[ad](Boolean)
if(a||!r[0])return a
const i=[...new Map((await game.files("Ship").getMany(r)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[bB]()],l=i[1]?i[ad](await f(game,e)):i
return 1==l[ab]?l[0][ac]:""}
function d(e,t,n,a,r){const i=bp+(r||aw),o=String(n||"")[aE]("|")
return(t?aB+t+a_:n?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+aJ+(n?"Run "+e+i+bw+(o[1]?"the player's pick of "+o[aI](bM):n)+a_:a?"Run "+e+i+" left out.":"Run Shop with new_ship: name, ship_type, port and crew true. Then run "+e+i+": <its name>.")}const g={food:"Food",water:"Water",ammo:"Cannon Ammo"},y=e=>{const t=e?.supplies||{},n={}
for(const e in g)n[e]=Math.max(0,Math.floor(t[e]||0))
return n}
async function b(game,e,t,n,a){const r=y(e),i={},o={}
for(const e in r)i[e]=Math.max(0,r[e]+Math.floor(t[e]||0)),o[e]=r[e]-i[e]
return await e[aC]({...a,supplies:{...e.supplies,...i}}),n&&await((game,e,t,n)=>{const{name:a,...r}=e
return c(e,n)&&game.currentState.update({trackers:{"On Ship":{...r,fields:h(t,n)}}})})(game,n,((e,t)=>e.map(e=>{const n="count"===e.kind&&Object.keys(g)[aV](n=>g[n]===e[bk]&&null!=t[n])
return n?{...e,value:t[n]}:e}))(n[bl],i),e),{...i,took:o}}const S="Script Memory",$=async(game,e)=>await game.files(S).get(S)||(e?await game.files(S).create({name:S,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_=(game,e)=>(async(game,e,t)=>{const n=await $(game,!1),a=n&&n[bq]&&n[bq][t]
return null==a?null:JSON.parse(JSON[an](a))})(game,0,e),k=(game,e,t)=>async function(game,e,t,n){const a=await $(game,!0),r={...a&&a[bq]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[aC]({[e]:r})}(game,bq,e,t),v=(e,t)=>t.r?w(e[ah],t.pf):t(e)
async function N(game,e,t){const n=e&&(e[aa]?e:await game.files("Faction").get(e))
return n?n.treasury_closed&&!w(n.boss,t)?{member:n[ac]}:{faction:n}:{missing:!!e}}async function I(game,e,t){const n=await $(game),a=n?.[bq]?.[al]||{},r=s(o(e)).map(e=>e.ref?.[af]?e.ref:e.ref?.[bf])[ad](Boolean),i=[...r,...n?.[bq]?.[aj]?.[a2]||[],n?.jobs?.[aq]?.[aw],await u(game,e,a)][ad](Boolean),l=i[0]?await game.files("Ship").getMany(i):[],c=new Map
l.forEach((e,t)=>{!e||a[e[aa]]||c.has(e[aa])||c.set(e[aa],[e,t<r[ab]])})
const h=[...c[bB]()],p=h.map(e=>e[0])[ad](t)
return{mine:p,said:(p[0]?p:h[ad](e=>e[1]).map(e=>e[0])).map(e=>e[ac])[aI]("|")}}async function j(game,e,t){const n=s(o(e)).map(e=>e.ref)[ad](e=>e?.[af])
if(!n[0])return
const a=await _(game,aj)||{},r=a[a2]||[],i=(await game.files("Ship").getMany(n)).filter(e=>e&&t(e)&&!r[bh](t=>t[af]===e[aa]))
i[0]&&await k(game,aj,{...a,crew:await x(game,t,r,i.map(e=>B(e,aw)))})}async function x(game,e,t,n){if(!t[0])return n[az](-20)
const a=await _(game,al)||{},r=await game.files("Ship").getMany(t)
return[...t[ad]((t,i)=>r[i]&&!a[r[i][aa]]&&e(r[i])&&!n[bh](e=>e[af]===t[af])),...n][az](-20)}const C=async(game,e,t)=>s(o(e))[ab]>1&&await m(game,{trackers:e[a0]})!==t[ac]?null:((e,t)=>{const n=o(e)
return!n||!c(n,t)&&s(n)[bh](e=>e.ref?.[bf])?null:n})(e,t)
async function T(game,e,t){const n=async()=>{const e=await game.currentState.get()
return(await I(game,e,await f(game,e))).mine.map(e=>e[ac])},a=e&&(await _(game,al))?.[e[aa]]?.how
if(a){const t=await n()
return e[ac]+a3+a+bN+(t[0]?"The crew also has "+t[aI](bx)+": give ship "+t[aI](bM)+a_:"The crew has no other ship. Tell the player, then play the scene.")}const r=await _(game,aj)||{},i=r.asked||{}
for(const e of t?[String(t).trim()[ai]()]:Object.keys(i)){const t=i[e]
if(!t||!t[2])continue
const a=await game.files("Ship").get(t[0])
if(a?null==(r.done||{})[a[aa]]:!(await n())[ab])return t[0]+" is not set up yet. Run Shop with new_ship: "+JSON[an](t[2])+a_}return""}const E={Dinghy:[4,2],Rowboat:[3,4],Raft:[3,4],Cutter:[9,20],Sloop:[6,20],Caravel:[8,40],Brigantine:[7,60],Barque:[9,175],Galleon:[7,300],Frigate:[8,300],Warship:[6,850],"Man O' War":[5,4500],Airship:[6,400],Submarine:[6,1500],Ironclad:[7,500],"Snail Ship":[5,5e3]},B=(e,t)=>e?{slug:e.$slug,referenceId:e[aa],fileTypeSlug:t}:null
async function L(game,e){const t=await N(game,e.r?e.pf:e.pc?.[a1],e.pc)
return{faction:B(t[ah],ah),captain:B(e.pc,bC),purse:t[ah]}}const M=(e,t,n=e[aV](e=>(e?.[aP]?.[ax]||0)>=t))=>n?n[ac]+aH+U(n[aP][ax])+" Beri of their own. If the player wants to put the missing "+U(t)+' in the purse, run Shop with pool: ["'+n[ac]+'"], pool_amount: '+t+", then the same call again. If not, play the scene. Nothing was changed.":A
function O(e,t,n,a,r){const i=e?.[ak]||0,o=t?.[aP]?.[ax]||0,s=t?.[ac]||"The buyer"
if(e&&i>=n)return e
if(o>=n)return null
throw new Error((e?ao+U(i)+bz:"")+s+aH+U(o)+" Beri; "+a+" costs "+U(n)+bN+(e?M([t,r],n-i):A))}async function R(game,e,t,n){const a=(await I(game,e,t)).mine[bh](e=>e[aa]!==n?.[aa])
return{owns:a,kitty:a||!t.pf?null:(await N(game,t.pf,t.pc))[ah]||null}}async function q(game,{due:e,ashore:t,port:n,lost:a}){const r=await $(game)
if(!r)return
const i={...r.jobs},s={...r[bq]},l=i[aq],h=JSON[an]([i,s]),p=a&&a[aa],u=!a||l?.[aw]===a[ac]
let w=!1
if(n&&l&&await((await game.files("Ship").get(l[aw]))?.update({current_location:n})),u){delete i[aq]
for(const t of["Voyage underway","Sailing card",...e||a?["Landfall due"]:[]])delete s[t]}if(a){i[bD]?.input?.[aw]===a[ac]&&(delete i[bD],w=!0),s[bm]?.vesselId===p&&delete s[bm],s[bv]?.[aw]?.[af]===p&&delete s[bv]
const e=s[aZ]?.[p]
if(e){const t={...s[aZ]}
if(delete t[p],s[aZ]=t,e.sea)try{await((await game.files("Location").get(e.map))?.updateMap({pins:{[e.id]:null}}))}catch(e){}}}h!==JSON[an]([i,s])&&await r[aC]({jobs:JSON.parse(JSON[an](i)),marks:JSON.parse(JSON[an](s))})
const m=await game.currentState.get(),d=o(m),g=w?{"Sail confirmation":null}:{}
if(d&&(a?l?u:c(d,a):l&&!m.travel)){const{name:e,...t}=d,n={"Course & Destination":"In port","Voyage & ETA":"Moored"}
g[bV]={...t,fields:d[bl].map(e=>n[e[bk]]?{...e,text:n[e[bk]]}:"Crew & Stations"===e[bk]?{...e,entries:[]}:e)}}if(Object.keys(g)[ab]&&await game.currentState.update({trackers:g}),t&&l){const e=await game.files("Ship").get(l[aw])
e&&(e[ah]||e[aG])&&!(await f(game,m))(e)&&await scripts.sailPlan({by:a4,ship:"",on_ship:!0})}}const P=e=>aJ+String(a(e)||"")[ai]()[ar](/[^\p{L}\p{M}\p{N}]+/gu,aJ).trim()+aJ,F=(e,t,a,r)=>!e.travel&&(P(t).trim()?[e[aA]?.[bf],r||null!=n(e[aA]?.[bf])?"":a][bh](e=>P(e)[ag](P(t))):!r),W=async(game,e)=>{const t=await p(game,e)
return t?(await game.files("Ship").get(t))?.current_location:l(e)?"":_(game,"Known place")},A="Tell the player they can't afford it, then play the scene. Money comes only from play. Nothing was changed."
async function J(game,e,t,n,a){const r=(e=>{const t=e[az](0,20),n=e[az](20)[ad](e=>e&&e.key&&br!==e.key)[az](0,40)
return t[bE](n)})([a,...t.resource_ledger||[]])
await t[aC]({...n,resource_ledger:r})}const z=["common","uncommon","rare"],D=e=>e<=4?0:e<=8?1:2,H=e=>/['’]s\b/.test(String(e||"")),G=e=>H(e[ac])||"ego"===e[bW]||(e.keywords||[])[bh](e=>bs===e||aM===e),U=e=>Math[aX](e).toLocaleString("en-US")
async function V(game,e){let t=null
try{t=await game.files("Lore").get(e)}catch(e){t=null}return String(t&&t.content||"")[aE]("\n")[ad](e=>e.startsWith("- ")).map(e=>e[az](2)[aE](" | "))}const K=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),Q=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),X=e=>K(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards")
export default defineScript({description:"Every purchase, sale, payment and price lookup (price). The crew purse pays what it covers whole, else the character's own Beri: Food, Water and Ammo; gear from a trader or a port, sold at half; Stash gear to a crew member; crew Beri pooled into the purse; pay for a meal, room, fare, bribe or tip; a ship gained (new_ship) or lost (lost_ship).",beforeNarrationTrigger:"The crew asks a price, buys, sells or pays, gets or loses a ship, shares Stash gear or pools Beri.",visibility:"player",input:{pay:{type:"object",optional:true,properties:{amount:{type:"integer",minimum:1},for:{type:"string"},to:{type:"string",optional:true}},description:"Pay Beri: amount, for (a meal, room, fare, bribe, tip), to (optional: the Character who gets it). Run it alone."},resolve_purse:{type:"boolean",optional:true,description:"Look up the crew purse for Loot, Ship Project or World Update. Changes nothing."},crew_ship:{type:"boolean",optional:true,description:"For Sail: the ship the crew sails; with ship, whether she is theirs."},voyage_end:{type:"object",optional:true,properties:{due:{type:"boolean",optional:true},ashore:{type:"boolean",optional:true},port:{type:"string",optional:true}},description:"For Sail: close the voyage. Never run it yourself."},lost_ship:{type:"object",optional:true,properties:{name:{type:"string"},how:{type:"string",enum:["wrecked","sunk","sold","taken"]},to:{type:"string",optional:true},price:{type:"integer",optional:true,minimum:1}},description:"The crew loses a ship. how sold also covers given away. to: new owner (sold or taken). price: a sale's. Run alone."},new_ship:{type:"object",optional:true,properties:{name:{type:"string"},ship_type:{type:"string",enum:["Dinghy","Rowboat","Raft","Cutter","Sloop","Caravel","Brigantine","Barque","Galleon","Frigate","Warship","Man O' War","Airship","Submarine","Ironclad","Snail Ship"]},port:{type:"string"},crew:{type:"boolean"},price:{type:"integer",optional:true,minimum:0},from_owner:{type:"boolean",optional:true,description:"true: her owner sold or gave her to the crew, she is their prize, or they have her back after losing her."},distinct:{type:"boolean",optional:true,description:"true: a new ship, not the listed ship with a near name."},sail:{type:"boolean",optional:true,description:"true: the crew sails another ship and the player chooses to sail her now."}},description:"A ship to get or switch to: name, ship_type, port, crew (true: theirs), price (0 if given; a price: the crew buys her)."},trader:{type:"string",optional:true,description:"The shopkeeper selling or buying, by Character name. Their inventory is the stock; bought gear leaves it."},who:{type:"string",optional:true,description:"Who gets bought or taken gear, sells gear, or pays when the purse can't. Leave out to use the Stash."},buy:{type:"array",optional:true,items:{type:"string"},description:"Equipment to buy, by exact name; repeat a name to buy two."},sell:{type:"array",optional:true,items:{type:"string"},description:"Equipment to sell, by exact name, from who's inventory or the Stash."},take:{type:"array",optional:true,items:{type:"string"},description:"Equipment to move from the Stash to who."},pool:{type:"array",optional:true,items:{type:"string"},description:"Crew members whose own Beri go into the crew purse."},pool_amount:{type:"integer",optional:true,minimum:1,description:"Beri each one puts in. Leave out only when they give everything."},price:{type:"string",optional:true,description:"What a thing or service costs: one or two words, e.g. meal, inn, passage. Run it alone. Changes nothing."},food:{type:"integer",optional:true,minimum:0,description:"Food to buy into the crew ship's stores (1 feeds one person for a day)."},water:{type:"integer",optional:true,minimum:0,description:"Water to buy into the crew ship's stores (1 for one person for a day)."},ammo:{type:"integer",optional:true,minimum:0,description:"Cannon Ammo to buy into the crew ship's stores."},price_factor:{type:"number",optional:true,minimum:.5,maximum:4,description:"Purchases only, a price set in play: 1.5 for a greedy merchant, 0.8 after a bargain. Default 1."},place:{type:"string",optional:true,description:"The port, by name. Leave out to use the current place."},ship:{type:"string",optional:true,description:"The crew's Ship file: its stores fill and its owner's purse pays first. Leave out for the ship the crew sails."},browse:{type:"object",optional:true,properties:{place:{type:"string",optional:true},max_price:{type:"integer",optional:true,minimum:1},tag:{type:"string",optional:true}},description:"Change nothing; list up to 8 items a port here sells: {place?, max_price?, tag?}, e.g. tag sword."}},async run(t,{game}){if(t[aD]){if(Object[aW](t)[bh](([e,t])=>![aD,aA,bF,aK][ag](e)&&t&&!(Array.isArray(t)&&!t[ab])))throw new Error("Run Shop with price alone, then the rest in a second Shop run. Nothing was changed.")
return async function(game,t){const n=e=>String(e||"")[ai]()[ar](/['’]/g,"")[aE](/[^\p{L}\p{M}\p{N}]+/u)[ad](e=>e&&!/^(a|an|the|of|for|to|in|and|or|my|some|with|buy|price|cost|how|much|town)$/.test(e)).map(e=>e[ab]>2?e[ar](/s$/,""):e),a=[...new Set(n(t))],r=(e,t,r,i=0)=>{const o=n(e),s=n(t)
return{say:r,price:i,name:e,all:a[ab]?a.every(e=>o[ag](e))?2:a.every(e=>o[ag](e)||s[ag](e))?1:0:0,score:a.reduce((e,t)=>e+(o[ag](t)?3:s[ag](t)?1:0),0)}},i=(await V(game,"Script Data - Prices"))[ad](e=>6===e[ab]).map(([e,t,n,a,i,o])=>Object.assign(r(e,o,e+bw+U(n)+a9+("each"===i?"":aJ+i)+" ("+U(t)+" in a poor place, "+U(a)+" in a rich one)."),{boat:E[e]?1:0,wage:/\bwage\b/.test(o)})),o=(await V(game,bn)).map(e=>{const t=String(e[1]||"")[ar](/ \[[^\]]*\]$/,""),n=String(e[3]||"")[aE](aJ),a=Number(e[6])||0
return a>0&&z[bh](e=>n[ag](e))&&!H(t)&&![bs,aM,bG][bh](e=>n[ag](e))?r(t,n[aI](aJ),t+bw+U(a)+a$,a):null})[ad](Boolean),s=Math.max(...i[bE](o).map(e=>e.all),0),l=(e,t)=>e[ad](e=>s?e.all===s:e.score).sort((e,t)=>t.score-e.score||e[aD]-t[aD])[az](0,t),c=l(i,4),h=l(o,3),p=c[bE](h).map(e=>e.say),u=e=>e.map(e=>e[bf])[aI](bg),w=c[ad](e=>!e.boat&&!e.wage),f=c[ad](e=>e.wage),m=c[ad](e=>e.boat),d=[w[ab]&&"Pay for "+u(w)+" with Shop pay.",f[ab]&&"When the crew hires someone, run Shop pay. When the crew earns it, run Loot with source job and beri.",m[ab]&&"Buy "+u(m)+" with Shop new_ship and its price.",h[ab]&&"Buy "+u(h)+" with Shop buy."][ad](Boolean),g=Object.keys(e)[ad](e=>a[ag](e)).map(t=>t+aJ+U(e[t])+a9)
return g[ab]&&p[a5]("Ship stores: "+g[aI](bg)+" (Shop "+Object.keys(e)[ad](e=>a[ag](e))[aI](bg)+")."),{tell_them:p[ab]?p[aI](aJ)+(d[ab]?aJ+d[aI](aJ):""):"Not on the list. Set a price as in Japan today: 1 Beri is 1 yen. Tell the player. When they agree, run Shop with pay, or new_ship for a ship.",run_again:null,next_call:null}}(game,t[aD])}if(t[au]&&!t[ba]?.[ab])throw new Error("Run Shop again with pool: [<the names who put it in>] and the same pool_amount. Nothing was changed.")
const i=await game.currentState.get()
if(Object[bB](t).every(e=>null==e)){const e=await async function(game){const e=Object[bB]((await _(game,aj))?.asked||{})[ad](e=>e[1]===(game.currentTurn??0)).reverse()
for(const t of e)if(await game.files("Ship").get(t[0]))return t[2]
return e[0]?.[2]||null}(game)
e&&(t={new_ship:e})}if(t.crew_ship&&t[aw]){const e=await game.files("Ship").get(t[aw]),n=await f(game,i)
return await j(game,i,n),{ship:e?e[ac]:"",theirs:!!e&&n(e),stop:await T(game,e,e?e[ac]:t[aw])}}if(t.crew_ship){const e=(await I(game,i,await f(game,i))).said
return{ship:await m(game,i),ships:e}}if(t.voyage_end)return await q(game,t.voyage_end),{}
if(t.lost_ship)return async function(game,e,t,n){const a=String(t[bf]||"").trim(),r=await game.files("Ship").get(a)
if(!r){const t=(await I(game,e,n)).said
throw new Error(t?aB+a+". Run Shop again with lost_ship and name: "+t[aE]("|")[aI](bM)+am:a+" has no Ship file, so no ship record changes. Play the loss in the scene.")}const i=await _(game,al)||{},s=i[r[aa]],l=bO===t.how||"taken"===t.how
if(s&&("wrecked"!==s.how||!l))return{ship:r[ac],tell_them:r[ac]+a3+s.how+" already. Nothing was changed."}
const h=(await $(game))?.jobs?.[aq],u=h?.[aw]===r[ac]||!!c(o(e),r),f=h?h[aw]===r[ac]:u,m=w(await p(game,e),r)
if(!n(r)&&!u)throw new Error(r[ac]+" is not the crew's ship. Nothing was changed. Play the scene.")
const d=String(t.to||"").trim(),g=bO===t.how&&t[aD]||0
if(l&&!d)throw new Error("Run Shop again with the same lost_ship and to: the new owner's name. Nothing was changed.")
if(g&&!n(r))throw new Error(r[ac]+" is not the crew's to sell. Run Shop again with the same lost_ship and price left out. Nothing was changed.")
const y=l?await game.files("Faction").get(d)||await game.files("Character").get(d):null
let b=""
if(g){const t=v(r,n)?(await N(game,r[ah],n.pc))[ah]:null,a=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
if(t)await J(0,0,t,{resource_beri:(t[ak]||0)+g},{day:a?Number(a[1]):null,key:br,beri:g,entry:("Sold "+r[ac]+bP+d)[az](0,300)})
else if(n.pc){const e=n.pc[aP]||{amount:0,debt:0,currency:aS}
await n.pc[aC]({wealth:{...e,amount:(e[ax]||0)+g}})}b=aJ+U(g)+" Beri go "+(t?"into the crew purse.":"to "+n.pc?.[ac]+a_)}const S=await _(game,aj)||{},j=(S[a2]||[])[ad](e=>e[af]!==r[aa]),x=y&&ah===y[bW]
await r[aC](l?{faction:x?B(y,ah):null,captain:y&&!x?B(y,bC):null}:{condition:"Poor"}),(S[a2]||[])[ab]!==j[ab]&&await k(game,aj,{...S,crew:j})
const C=/\bday\s+(\d+)/i.exec(String(e&&e.time||""))
await k(game,al,{...i,[r[aa]]:{how:t.how,day:C?Number(C[1]):null}})
const T=(await I(game,e,n)).mine[ad](e=>e[aa]!==r[aa])
await q(game,{lost:r})
let E=r[ac]+a3+t.how+(d&&l?bP+(y?y[ac]:d):"")+a_+b+(h?.[aw]===r[ac]?" Her voyage is over.":""),L=!1
if(f){const t=await W(game,e),n=T[ad](n=>F(e,n[at],t,h?.started))
L=n[ab]>1,await scripts.sailPlan({by:a4,ship:1===n[ab]?n[0][ac]:"",on_ship:!0}),E+=1===n[ab]?a6+n[0][ac]+" now.":L?aJ+n.map(e=>e[ac])[aI](bx)+" lie here. Ask the player which to sail. Then run Sail with plan true and ship.":T[ab]?aJ+T.map(e=>e[ac]+bA+(e[at]||"a place not on record"))[aI](bt)+a_:" The crew has no ship to sail.",L||(E+=" The On Ship tracker is up to date: leave it.")}return{ship:r[ac],tell_them:E+(!L&&(m||f&&bO!==t.how)?" Set place to where the crew ends up.":"")}}(game,i,t.lost_ship,await f(game,i))
let l=null,h=null
if(t[bb]){if(t.pay)throw new Error("new_ship takes its own price. Run Shop again with the same new_ship"+(t[bb][aD]?"":", price: <what she costs> in it,")+" and pay left out. Nothing was changed.")
const e=e=>e[aI](bg)[ar](/, (?=[^,]*$)/,bx),n=["food",bQ,"ammo"][ad](e=>t[e]),a=[e(["buy",bH,bI,ba][ad](e=>t[e]?.[ab])),bb,e(n)][ad](Boolean)
if(a[ab]>1)throw new Error("Run Shop with "+a[0]+" on its own first, then "+a[az](1)[aI](", then ")+am)
if(h=await f(game,i),l=await async function(game,e,t,n){t[aD]>0&&(t={...t,crew:!0})
const a=String(t[bf]).trim(),r=a[ai](),i=game.currentTurn??0
await j(game,e,n)
const l=async(t,a,r,i)=>{if(n.r&&t&&(t[ak]||0)>=r)return t
const{owns:o,kitty:s}=await R(game,e,n,a)
return O(o||n.r?s||t:null,n.pc,r,i)},h=await _(game,aj)||{},p=h.asked||{},u=h.done||{},w=h.named||{},f=await game.files("Ship").get(a)||w[r]&&await game.files("Ship").get(w[r])
if(!f){if(p[r]?.[1]===i)throw new Error(aB+a+" yet. Run Shop again with new_ship and name: the name in create()'s answer.")
const e=!t.distinct&&await async function(game,e){const t=e=>String(e)[ai]()[ar](/[^\p{L}\p{M}\p{N}]+/gu,aJ)[aE](aJ)[ad](e=>e&&!["the","a","an","of",aw][ag](e)),n=t(e)
for(const e of n[0]?await game.files("Lore").getMany([a7,a8]):[])for(const a of String(e&&e.content||"")[aE]("\n")){const e=a[aE](" | "),r="- place"===e[0]&&/\bship\b/.test(e[3]||"")&&e[1][ar](/ \[[^\]]*\]$/,"")
if(r&&n.every(e=>t(r)[ag](e)))return r}return""}(game,a)
if(e)return{ship:"",run_again:e+" has a Ship file. If she is meant, run Shop again with new_ship and name: "+e+". For a new ship, run Shop again with the same new_ship and distinct: true.",tell_them:""}
t[a2]&&t[aD]>0&&await l((await L(game,n)).purse,null,t[aD],a)
const{[r]:o,...s}=p
return await k(game,aj,{...h,asked:{...s,[r]:[a,i,t]}}),{ship:a,next_call:"create("+JSON[an]({description:"Name: "+a+". A Ship, a "+t[av]+". Top-down deck plan of the ship alone at sea, open water on all sides, 2 m square grid, water transport."})+")",run_again:o?"If create() made her under another name, run Shop again with new_ship and that name. Otherwise send next_call again.":"Send next_call exactly as it is written. Then run Shop again with the same new_ship.",tell_them:""}}const m=p[r]?r:null==u[f[aa]]?Object.keys(p)[aV](e=>String(f.description||"").startsWith("Name: "+p[e][0]+". A Ship,")):null,d=m&&(i-p[m][1]<=1||!f[ah]&&!f[aG])?m:null,g=n(f),S=!!d||!f[av],I=e=>f[ac]+a3+e+am
if(m&&!d&&g&&!S){const{[m]:e,...t}=p
await k(game,aj,{...h,asked:t,done:{...u,[f[aa]]:i}})}const C=await $(game),T={...C?.[bq]?.[al]},M=T[f[aa]],q=!!(M&&t[a2]&&t.from_owner)
if(M&&t[a2]&&!q)throw new Error(I(M.how)+" If the crew has her back, run Shop again with the same new_ship and from_owner: true.")
const P=C?.jobs?.[aq],A=s(o(e)).map(e=>e.ref)[ad](e=>e?.[bf]),J=(A[0]?await game.files("Ship").getMany(A.map(e=>e[af]?e:e[bf])):[])[aV](e=>e&&!T[e[aa]])?.[ac],z=e=>f[ac]+bA+e+a_+(J?aN+J+a_:""),D=async t=>P?{ship:f[ac],tell_them:bc+P[aw]+" until this voyage ends. "+I(t)}:c(o(e),f)||F(e,f[at],await W(game,e))?(await scripts.sailPlan({by:a4,ship:f[ac],on_ship:!0}),{ship:f[ac],tell_them:bc+f[ac]+" now."}):{ship:f[ac],tell_them:z(f[at])},H=t=>!J||P||c(o(e),f)?"":aN+J+". If the player chooses to sail "+t+" now, run Shop again with the same new_ship and sail: true."
if(!q&&null!=u[f[aa]]&&(!t[a2]||g))return t[a2]&&t[a4]?D(bj):{ship:f[ac],tell_them:I(bj)+(t[a2]?H(f[ac]):"")}
if(!q&&g&&!S)return t[a2]&&t[a4]?D(aL):{ship:f[ac],tell_them:I(aL)+H(f[ac])}
if((f[ah]||f[aG])&&!d&&!g&&(!t[a2]||!t.from_owner)){const e=f[ah]&&await game.files("Faction").get(f[ah])||f[aG]&&await game.files("Character").get(f[aG]),n=e?e[ac]+(/s$/.test(e[ac])?"'":"'s"):"another crew's"
if(!t[a2])return{ship:f[ac],tell_them:I(n+" ship")}
throw new Error(I(n+" ship")+" When "+(e?e[ac]:"her owner")+" sells or gives her, or the crew took her as a prize, run Shop again with the same new_ship and from_owner: true. Otherwise tell the player she is not theirs to take, then play the scene.")}const G=Object.keys(E).indexOf(t[av]),U=!t[a2]||g&&!d?null:await L(game,n),V=t[a2]&&(U||q)&&t[aD]||0,K=V?await l(U?U.purse:v(f,n)?(await N(game,f[ah],n.pc))[ah]:null,f,V,f[ac]):null,Q=S&&await game.files("Ship Hull Profile").get(G<6?"Small Hull":G<10?"Medium Hull":"Large Hull"),X=t[a2]&&!P&&(!J||t[a4]&&F(e,t.port,await W(game,e)))
q&&(delete T[f[aa]],await k(game,al,Object.keys(T)[ab]?T:null))
const Y=y(f)
await b(game,f,S?{food:-Y.food,water:-Y[bQ],ammo:-Y.ammo}:{},null,{current_location:t.port,...S?{heading:"",destination:"",currentState:"",ship_type:t[av],base_speed:E[t[av]][0],capacity:E[t[av]][1],hull:80,condition:"Good",hull_profile:B(Q,"ship-hull-profile")}:{},...q?{hull:80,condition:"Good"}:{},...U?{faction:U[ah],captain:U[aG]}:d&&!t[a2]?{faction:null,captain:null}:{}}),X&&await scripts.sailPlan({by:a4,ship:f[ac],on_ship:!0})
const Z={...p},ee=B(f,aw)
return m&&delete Z[m],await k(game,aj,{asked:Z,done:{...u,[f[aa]]:i},named:{...w,[r]:ee,...d?{[d]:ee}:{}},crew:await x(game,n,(h[a2]||[])[ad](e=>e[af]!==ee[af]),t[a2]?[ee]:[])}),{ship:f[ac],price:V,purse:K,tell_them:f[ac]+(t[a2]?" is the crew's ship":" is a "+(S?t[av]:f[av]))+", at "+t.port+a_+(t[a2]&&P?a6+P[aw]+" until this voyage ends.":""),next:!t[a2]||X?"":t[a4]&&J&&!P&&!c(o(e),f)?aJ+z(t.port):H(f[ac])}}(game,i,t[bb],h),!l[aD]){const{next:e,purse:t,...n}=l
return{...n,tell_them:n.tell_them+(e||"")}}t={pay:{amount:l[aD],for:l[aw]},ship:l[aw]}}if(t.browse){const e=o(i),r=e&&e[bl][aV](e=>aT===e[bk])
let s=[a(t.browse[aA]),i&&i[aA]&&i[aA][bf],r&&r.text].map(n)[aV](e=>null!=e)
if(null==s){const e=await game.playerCharacter()
s=e&&e.level||10}return async function(game,e,t,n){const r=e=>V(game,e),i=e=>String(e||"")[ai]().normalize("NFD")[ar](/[\u0300-\u036f]/g,"")[ar](/['’"]/g,"")[ar](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ar](/^-|-$/g,""),o=a(e[aA])||t&&t[aA]&&t[aA][bf]||""
let s=i(o)
const l=(await r(a7))[bE](await r(a8)).map(e=>({c:e,m:/^(.*) \[([^\]]*)\]$/.exec(e[1]||"")}))[ad](e=>e.m),c=l[aV](e=>e.m[2]===i(o)||i(e.m[1])===i(o))||l[aV](e=>String(e.c[6]||"")[aE](";").map(i)[ag](i(o)))
c&&(s=(c.c[2]||"")[aE](";")[0]||c.m[2])
const h=D(n),p=String(e.tag||"")[ai]()[aE](/[^a-z0-9-]+/)[ad](e=>e[ab]>2),u=(await r(bn)).map(t=>{const n=/^(.*) \[([^\]]*)\]$/.exec(t[1]||""),a=String(t[3]||"")[aE](aJ),r=t[2]?t[2][aE](";"):[],i=Number(t[6])||0,o=z[aV](e=>a[ag](e))
if(!n||!o||z.indexOf(o)>h||!(i>0)||H(n[1])||a[ag](bs)||a[ag](aM)||a[ag](bG))return null
if(e.max_price&&i>e.max_price)return null
const l=p[ad](e=>a[bh](t=>t[aE]("-")[ag](e))||String(t[4])[ai]()[ag](e))[ab]
return p[ab]&&!l?null:{name:n[1],price:i,rarity:o,local:r[ag](s),kind:a[0]+(a[ag](bR)?"-worn":""),score:2*l+(r[ag](s)?3:r[ab]?-1:0)+Number(t[5])/3}})[ad](Boolean),w=p[ab]?u.sort((e,t)=>t.score-e.score)[az](0,8):function(e){const t=new Map
for(const n of e[az]().sort((e,t)=>t.local-e.local||e[aD]-t[aD]||(e[bf]<t[bf]?-1:1)))t.has(n.kind)||t.set(n.kind,[]),t.get(n.kind)[a5](n)
const n=[...t[bB]()],a=[]
for(let e=0;a[ab]<8&&n[bh](e=>e[ab]);e++){const t=n[e%n[ab]]
t[ab]&&a[a5](t.shift())}return a}(u)
return{for_sale:w[ab]?w.map(({name:e,price:t,rarity:n,local:a})=>({name:e,price:t,rarity:n,local:a})):null,tell_them:w[ab]?"For sale here (pace "+n+"): "+w.map(e=>e[bf]+aJ+U(e[aD])+a9+(e.local?" (local)":""))[aI](bt)+". To buy: Run Shop with buy: [<names>]."+(p[ab]?"":" For one kind of goods: Run Shop with browse: {tag: <word>}."):"Nothing fits for sale here.",next_call:null,run_again:null}}(game,t.browse,i,s)}let{ship:u,faction:g,refused:S,no_ship:P,member:K,aboard:Q,nobody:X}=await async function(game,e,t,n,a){const r=(e,t)=>{if(n)return{ship:null,faction:null,refused:e,...t}
throw new Error(e)},i={trackers:e&&e[a0]||[]},o=async()=>a||(a=await f(game,i)),s=t||await m(game,i)
if(!s){const e=(await I(game,i,await o())).mine,t=[]
for(const n of e)v(n,a)&&t[a5](await N(game,n[ah],a.pc))
const n=1===new Set(t.map(e=>e[ah]?.[aa])[ad](Boolean)).size&&t[aV](e=>e[ah])
return{ship:null,faction:n?n[ah]:null}}const l=await game.files("Ship").get(s)
if(!l){const e=t?(await I(game,i,await o())).said:""
return r(d(aU,s,e),{no_ship:e})}await o()
const c=await N(game,l[ah],a.pc)
return c.missing?r(l[ac]+"'s recorded owner is missing, so the crew purse can't be used. Tell the player the deal can't be made now, then play the scene. Nothing was changed."):v(l,a)?c.member?{ship:null,faction:null,member:c.member,aboard:l[ac]}:{ship:l,faction:c[ah]||null}:a(l)?{ship:l,faction:null}:{ship:null,faction:null,...c[ah]||c.member?{passenger:l[ac]}:{},...l[ah]||l[aG]?{}:{nobody:l}}}(game,i,t[aw],t[bX],h)
if(t[bX])return{faction_id:g?g.$id:null,...S?{refused:S}:{},...null!=P?{no_ship:P}:{}}
const Y=l||g||u||K?null:(await R(game,i,h||(h=await f(game,i)))).kitty
if(l&&(g=l.purse),t.pay){const e=Math[aX](Number(t.pay[ax])||0),n=String(t.pay.for||"").trim()[az](0,80)
if(!(e>0&&n))throw new Error("Run Shop again with pay: {amount: <Beri above 0>, for: <what is paid>}. Nothing was changed.")
if(["buy",bH,bI,ba][bh](e=>(t[e]||[])[ab])||t.food||t[bQ]||t.ammo)throw new Error("Run pay on its own, then the rest in a second Shop run. Nothing was changed.")
const a=t.pay.to?await game.files("Character").get(t.pay.to):null,o=(()=>{const e=/\bday\s+(\d+)/i.exec(String(i&&i.time||""))
return e?Number(e[1]):null})(),s="Paid "+U(e)+" Beri for "+n+(t.pay.to?bP+(a?a[ac]:t.pay.to):"")
let c,p=null
const u=h?.pc||await game.playerCharacter(),w=g||Y,f=!t[bF]||(g?.[ak]||0)>=e?u:await r(game,ay,t[bF],aU,bF,"Leave who out: the player's character pays.")
if(!w&&!f)throw new Error("No crew ship and no player's character. Run Shop again with who: <the one who pays> and the same pay.")
const m=l?g:O(w,f,e,n,u)
if(!m&&a&&a.$id===f.$id)throw new Error(f[ac]+" can't pay themselves. Run Shop again with who: <another Character who pays>. Nothing was changed.")
if(m)c=(m[ak]||0)-e,await J(0,0,m,{resource_beri:c},{day:o,key:br,beri:-e,entry:s[az](0,300)})
else{p=f
const t=p[aP]||{amount:0,debt:0,currency:aS}
c=(t[ax]||0)-e,await p[aC]({wealth:{...t,amount:c}})}if(a&&(!p||a.$id!==p.$id)){const t=a[aP]||{amount:0,debt:0,currency:aS}
await a[aC]({wealth:{...t,amount:(t[ax]||0)+e}})}return{done:[s],paid:U(e),received:"0",purse:c,owner:p?p[ac]:null,left:c,tell_them:(l?l.tell_them+aJ:"")+s+bN+(p?(w||l?p[ac]+aF:"")+p[ac]+aH:ao)+U(c)+a$+(l?.next||""),run_again:null,next_call:null}}const Z={}
for(const e of["buy",bH,bI,ba])(t[e]||[])[ab]>10&&(Z[e]=t[e][az](10))
const ee=(t.buy||[])[az](0,10),te=(t[bH]||[])[az](0,10),ne=(t[bI]||[])[az](0,10),ae=(t[ba]||[])[az](0,10)
let re=Object.keys(Z)[ab]?"Run Shop again with "+Object.keys(Z).map(e=>e+bw+JSON[an](Z[e]))[aI](bg)+[bF,aK,aA,aw,bJ,...Z[ba]?[au]:[]][ad](e=>null!=t[e]).map(e=>bg+e+bw+JSON[an](t[e]))[aI]("")+" (only the first 10 of a list are done in one run).":null
const ie=t.food||0,oe=t[bQ]||0,se=t.ammo||0
let le=!g
const ce=ie||oe||se
if(K&&(ne[ab]||ae[ab]||ce))throw new Error(Q+"'s stores come from "+K+"'s purse, closed to all but its boss. Tell the player only gear can be bought, with their own Beri, then play the scene. Nothing was changed.")
if(ce&&u){const e=await T(game,u,u[ac])
if(e)throw new Error(e+" Nothing was changed.")}if(ce&&!u){const e=await T(game,null,t[aw])
if(e)throw new Error(e)
if(X)throw new Error((he=X)[ac]+" is nobody's ship. If she is the crew's now, run Shop with new_ship: "+JSON[an]({name:he[ac],ship_type:he[av]||"Sloop",port:he[at]||"<where she is>",crew:!0,from_owner:!0})+". Then run Shop again. Otherwise tell the player only gear can be bought, then play the scene. Nothing was changed.")
const n=t[aw]?"":(await I(game,i,h||(h=await f(game,i)))).mine.map(e=>e[ac])[aI]("|"),a=t[aw]||n?[]:s(o(i)).map(e=>e.ref)[ad](e=>e?.[bf]),r=a[0]?await game.files("Ship").getMany(a.map(e=>e[af]?e:e[bf])):[],l=a[aV]((e,t)=>!r[t])
if(n||l)throw new Error(d(aU,n?"":l[bf],n))}var he
if(!u&&ce&&(Y||!le))throw new Error("Food, water and ammo need a crew-owned ship. Tell the player stores can't be bought without one, then play the scene. Nothing was changed.")
if(!Y&&!u&&!ce&&ae[ab]&&h?.pf&&!(await N(game,h.pf,h.pc))[ah]&&!(await R(game,i,h)).owns)throw new Error(h.pf[ac]+"'s purse is closed to all but its boss. Tell the player each keeps their own Beri, then play the scene. Nothing was changed.")
if(!Y&&!u&&!ce&&(ne[ab]||ae[ab])&&!h?.r)throw new Error("No crew purse: Party's Player faction is empty. If the crew has a Faction file, link it there and run Shop again. If not, play the scene: each keeps their own Beri. Nothing was changed.")
if(le&&(!Y&&(ne[ab]||ae[ab])||!u&&ce))throw new Error((u?"Take and pool need a crew purse: "+u[ac]+" has no Faction. Tell the player only gear and stores can be bought":"Food, water, ammo, take and pool need a crew-owned ship. Tell the player only gear can be bought without a crew ship")+", then play the scene. Nothing was changed.")
if(!(ee[ab]||te[ab]||ne[ab]||ae[ab]||ie||oe||se))throw new Error("Nothing to do. Put one of these inside input: pay: {amount, for}, price: <word>, new_ship: {name, ship_type, port, crew, price}, buy, sell or take: [<Equipment names>], pool: [<names>], or food, water or ammo: <N>.")
if(ne[ab]&&!t[bF])throw new Error("Run Shop again with who: <the crew member who gets the gear>, and the same take.")
let pe=t[bJ]||1,ue=null,we=!1
const fe=(()=>{const e=/\bday\s+(\d+)/i.exec(String(i&&i.time||""))
return e?Number(e[1]):null})(),me=o(i),de=me&&me[bl][aV](e=>"text"===e.kind&&aT===e[bk]),ge=de?de.text:"",ye=i&&i.travel
let be=null
for(const e of[a(t[aA]),i&&i[aA]&&i[aA][bf],ye&&ye.from,ye&&ye.to,ge])if(be=n(e),null!=be)break
if(null==be){const e=await game.playerCharacter()
be=e&&e.level||10}const Se=D(be),$e=t[aK]?await game.files("Character").get(t[aK],{include:[aQ]}):null
t[aK]&&!$e&&await r(game,ay,t[aK],aU,aK,"A shopkeeper with no Character sheet: leave trader out (the port's stock).")
const _e=$e&&($e[a1]||($e.factionTies||[])[0])||null
if(_e){const e=(i&&i[a0]||[])[aV](e=>"Party"===e[bf]),t=e&&e[bl][aV](e=>bU===e.kind&&bi===e[bk]),n=t&&t[aW]&&t[aW][0]&&t[aW][0].ref?String(t[aW][0].ref[bf]||""):"",a=n?await game.files("Faction").get(n):null,r=a?await game.files("Faction").get(_e):null,o=r&&(r.relations||[])[aV](e=>e[ah]&&"object"==typeof e[ah]&&e[ah][af]===a[aa]),s={allied:.8,friendly:.9,wary:1.25,rival:1.25,hostile:1.5}
if(o&&"at_war"===o[bK]&&(ee[ab]||ie||oe||se))throw new Error($e[ac]+" will not trade with the crew: "+r[ac]+" is at war with them. Tell the player "+$e[ac]+" refuses to sell, then play the scene. Nothing was changed.")
o&&s[o[bK]]&&(pe=Math[aX](pe*s[o[bK]]*100)/100,ue=r[ac]+a3+o[bK]+" toward the crew: prices x"+s[o[bK]]+a_)}const ke=[...new Set([...ee,...te,...ne])],ve=ke[ab]?await game.files("Equipment").getMany(ke):[],Ne=new Map(ke.map((e,t)=>[e,ve[t]])),Ie=ke[ad](e=>!Ne.get(e))
if(Ie[ab]){const e=await game.files("Ego").getMany(Ie)
Ie.forEach((t,n)=>{e[n]&&Ne.set(t,e[n])})}const je=ke[ad](e=>!Ne.get(e))
if(je[ab])throw new Error("No Equipment or Ego called: "+je[aI](bg)+". Run Shop again with the exact Equipment names (search Equipment for them); nothing was changed.")
const xe=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[af]===t[aa]||e.slug===t.$slug),Ce=Math[aX](e.food*pe),Te=Math[aX](e[bQ]*pe),Ee=Math[aX](e.ammo*pe),Be=ee.reduce((e,t)=>e+Math[aX]((Ne.get(t)[bo]||0)*pe),0)+ie*Ce+oe*Te+se*Ee,Le="Run Shop again with sell alone, then run the rest in a second Shop call. Nothing was changed."
if(Y&&(ne[ab]||ae[ab]||ee[ab]&&(Y[ak]||0)>=Be)){if(te[ab])throw new Error(Le)
g=Y,le=!1}if(g&&!ne[ab]&&!ae[ab]&&Be>(g[ak]||0)+te.reduce((e,t)=>e+Math[aX]((Ne.get(t)[bo]||0)/2),0)){const e=t[bF]?await game.files("Character").get(t[bF]):await game.playerCharacter()
if((e?.[aP]?.[ax]||0)>=Be){if(te[ab])throw new Error(Le)
g=null,le=!0,we=!0,re&&(re+=" Keep who: "+JSON[an](e[ac])+a_)}}const Me=!t[bF]
if(le&&!t[bF]){const e=await game.playerCharacter()
if(!e)throw new Error("No crew ship and no player's character. Run Shop again with who: <the buyer>.")
t={...t,who:e[ac]}}const Oe=t[bF]?await game.files("Character").get(t[bF],{include:[aQ]}):null
if(t[bF]&&!Oe&&await r(game,ay,t[bF],aU,bF,"Leave who out to use the Stash."),$e&&Oe&&$e.$id===Oe.$id)throw new Error("The trader and who are the same person. Run Shop again with trader: <the shopkeeper> and who: <the buyer>. Nothing was changed.")
let Re=Oe?(Oe[aQ]||[]).map(e=>({...e})):null
const qe=$e?($e[aQ]||[]).map(e=>({...e})):null
let Pe=le?[]:(g[aY]||[]).map(e=>({...e}))
const Fe=(e,t)=>{const n=e[aV](e=>xe(e.item,t))
n?n[ap]=(n[ap]||0)+1:e[a5]({item:t,quantity:1})},We=(e,t)=>{const n=e[aV](e=>xe(e.item,t)&&(e[ap]||0)>0)
return!!n&&(n[ap]-=1,!0)}
let Ae=0,Je=0,ze=0,De=0
const He=[],Ge=[]
for(const e of ee){const t=Ne.get(e)
if($e){if(!(t[bo]>0)){Ge[a5](t[ac]+" has no price; "+$e[ac]+" will not sell it.")
continue}if(!We(qe,t)){Ge[a5]($e[ac]+bS+t[ac]+" to sell.")
continue}}else{if(!(t[bo]>0)||!z[ag](t.rarity)||G(t)){Ge[a5](t[ac]+" is not for sale here: only a trader who holds it can sell it.")
continue}if(z.indexOf(t.rarity)>Se){Ge[a5](t[ac]+" ("+t.rarity+") is not sold in a port this early on the route.")
continue}}Ae+=Math[aX](t[bo]*pe),$e&&(ze+=Math[aX](t[bo]*pe)),Fe(Oe?Re:Pe,t),He[a5]("bought "+t[ac])}for(const e of te){const t=Ne.get(e)
if(Me&&Y&&!Re?.[bh](e=>xe(e.item,t)&&e[ap]>0)&&(Y[aY]||[])[bh](e=>xe(e.item,t)&&e[ap]>0))throw new Error(t[ac]+" lies in the Stash. Run Shop again with take: "+JSON[an]([t[ac]])+" and who: <a crew member>, then sell with that who. Nothing was changed.")
t[bo]>0?We(Oe?Re:Pe,t)?(Je+=Math[aX](t[bo]/2),$e&&(Fe(qe,t),De+=Math[aX](t[bo]/2)),He[a5]("sold "+t[ac])):Ge[a5]((Oe?Oe[ac]:"The Stash")+bS+t[ac]+a_):Ge[a5](t[ac]+" has no price; no merchant buys it.")}for(const e of ne){const t=Ne.get(e)
We(Pe,t)?(Fe(Re,t),He[a5](Oe[ac]+" takes "+t[ac])):Ge[a5]("The Stash has no "+t[ac]+a_)}if(Ge[ab])throw new Error(Ge[aI](aJ)+" Tell the player in one line what can't be bought or sold here, then play the scene. Nothing was changed.")
const Ue={}
if(Oe)for(const e of te){const t=Ne.get(e)
if(Re[bh](e=>xe(e.item,t)&&(e[ap]||0)>0))continue
const n={...Ue[aO]||Oe[aO]||{}}
let a=!1
for(const e of["weapon",bY,bR])n[e]&&xe(n[e],t)&&(n[e]=null,a=!0)
const r=n[aR]||[]
r[bh](e=>xe(e,t))&&(n[aR]=r[ad](e=>!xe(e,t)),a=!0),a&&(Ue[aO]=n)}Ae+=ie*Ce+oe*Te+se*Ee
const Ve=[]
if(ae[ab]){const e=await game.files("Character").getMany(ae),n=new Set
for(let a=0;a<ae[ab];a++){const i=e[a]
if(i||await r(game,ay,ae[a],aU,ba,"Leave them out of pool."),n.has(i.$id))continue
n.add(i.$id)
const o=i[aP]||{amount:0,debt:0,currency:aS},s=t[au]||o[ax]
!t[au]||(o[ax]||0)>=s?s>0&&(Je+=s,Ve[a5]({p:i,w:o,amt:s}),He[a5](i[ac]+" puts in "+U(s))):Ge[a5](i[ac]+aH+U(o[ax]||0)+" Beri, less than pool_amount "+U(s)+a_)}if(Ge[ab])throw new Error(Ge[aI](aJ)+" Run Shop again with a smaller pool_amount, or leave them out of pool. Nothing was changed.")}const Ke=le?Oe[aP]||{amount:0,debt:0,currency:aS}:null,Qe=le?Ke[ax]||0:g[ak]||0,Xe=Qe+Je-Ae
if(Xe<0){const e=le&&Y?ao+U(Y[ak]||0)+bz:"",n=!Y&&le||!(ee[ab]||ie||oe||se)||ae[ab]?t[au]&&1===Ve[ab]&&(Ve[0].w[ax]||0)>=t[au]-Xe?"Run Shop again with pool_amount: "+(t[au]-Xe)+am:A:M([Oe,await game.playerCharacter()],Ae-Je-((le?Y:g)[ak]||0))
throw new Error(e+(le?Oe[ac]+aH:ao)+U(Qe)+a9+(Je?" (+"+U(Je)+(ae[ab]?te[ab]?" from sales and the pool":" from the pool":" from sales")+")":"")+bt+(1!==ee[ab]||te[ab]||ie||oe||se?"this costs ":"the item costs ")+U(Ae)+bN+n)}const Ye=$e?$e[aP]||{amount:0,debt:0,currency:aS}:null
if($e&&(Ye[ax]||0)+ze<De)throw new Error($e[ac]+" has only "+U((Ye[ax]||0)+ze)+" Beri to buy with; the sale asks "+U(De)+". Tell the player "+$e[ac]+" can't pay that much, then play the scene. Nothing was changed.")
const Ze=async()=>{if(!$e||!ee[ab]&&!te[ab])return
const e={}
for(const t of ee){const n=Ne.get(t)
if(!n||qe[bh](e=>xe(e.item,n)&&(e[ap]||0)>0))continue
const a={...e[aO]||$e[aO]||{}}
let r=!1
for(const e of["weapon",bY,bR])a[e]&&xe(a[e],n)&&(a[e]=null,r=!0)
const i=a[aR]||[]
i[bh](e=>xe(e,n))&&(a[aR]=i[ad](e=>!xe(e,n)),r=!0),r&&(e[aO]=a)}await $e[aC]({inventory:qe[ad](e=>(e[ap]||0)>0).map(e=>({...e,item:e.item})),wealth:{...Ye,amount:(Ye[ax]||0)+ze-De},...e})}
if(le)return await Ze(),await Oe[aC]({wealth:{...Ke,amount:Xe},inventory:Re[ad](e=>(e[ap]||0)>0).map(e=>({...e,item:e.item})),...Ue}),(ie||oe||se)&&(await b(game,u,{food:ie,water:oe,ammo:se},await C(game,await game.currentState.get(),u)),He[a5]("Food +"+ie+bL+oe+bT+se)),{standing:ue,done:He,paid:U(Ae),received:U(Je),purse:Xe,owner:Oe[ac],tell_them:He[aI](bt)+bN+((we||Y)&&Ae?Oe[ac]+aF:"")+Oe[ac]+aH+U(Xe)+a$,run_again:re,next_call:null}
for(const{p:e,w:t,amt:n}of Ve)await e[aC]({wealth:{...t,amount:t[ax]-n}})
await Ze(),Oe&&(ee[ab]||te[ab]||ne[ab])&&await Oe[aC]({inventory:Re[ad](e=>(e[ap]||0)>0).map(e=>({...e,item:e.item})),...Ue}),(ie||oe||se)&&(await b(game,u,{food:ie,water:oe,ammo:se},await C(game,await game.currentState.get(),u)),He[a5]("Food +"+ie+bL+oe+bT+se))
const et={resource_beri:Xe}
Oe&&!ne[ab]||(et[aY]=Pe[ad](e=>(e[ap]||0)>0).map(e=>({item:e.item,quantity:e[ap]})))
const tt=Je-Ae
return await J(0,0,g,et,{day:fe,key:br,beri:tt,entry:He[aI](bt)[az](0,300)}),{done:He,paid:U(Ae),received:U(Je),purse:Xe,tell_them:He[aI](bt)+". The crew purse holds "+U(Xe)+a$,standing:ue,run_again:re,next_call:null}},card(e){return"faction_id"in e||!Array.isArray(e.done)?null:(t=((e,t,n,a,r)=>{const i=(e,t)=>Q({direction:"horizontal",gap:"sm",justify:"between",className:"flex-nowrap"},[K(e[0],bZ,t),K(e[1],bZ,t+" font-bold")])
return Q({gap:bu,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/49c144ed-cfc1-4ff0-8b7f-3d38e4390843",className:"relative self-center w-72 h-56 shrink-0 pt-11"},[Q({gap:bu,className:"w-44"},[K("Receipt · in Beri","#5a3a1a","text-center text-xs tracking-widest uppercase"),K(t,"#2b1a0e","truncate text-center text-base font-serif font-bold italic"),...n.map(e=>i(e,b$)),Q({gap:bu,className:"mt-2"},[i(a,"text-base font-serif")])]),r?X(r):null])})(0,e.owner||"Crew purse",[["Paid",e.paid],["Received",e.received]],["Holds",U(e.purse)],"0"!==e.paid?"Paid":"0"!==e.received?"Sold":null),n=e.done[ab]?[(a=e.done[aI](bt),Q({gap:bu},[K("Done","#fcd34d","font-serif font-bold"),a?K(a,"#d9c9a3",b$):null]))]:[],Q({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[t][bE](n)))
var t,n,a}})

