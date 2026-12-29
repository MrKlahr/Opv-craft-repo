// $craft {"referenceId":"27e0038f-796d-5a25-91c3-10f5ff6f3812","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="destination",ac="landfall",ad="length",af="$referenceId",ag="toLowerCase",ah="includes",ai="filter",aj="travel",ak="replace",al="tell_them",am="referenceId",an="$name",ao="four_blues",ap="lost",aq="ship",ar="hours",au="push",av="label",aw="Out to sea",ax="departure",ay="manual",az="navigator",aA="Sail plan",aB="scene_state",aC="name",aD="rounded-2xl border border-amber-400/50 p-3",aE="Course & Destination",aF="card_marks",aG="startsWith",aH="text",aI="guide",aJ="none",aK="training",aL="log_pose",aM="split",aN="slice",aO="file",aP="fields",aQ="find",aR="Unassigned",aS="Crew & Stations",aT="Role & Station",aU="condition",aV="character",aW="started",aX="on the island",aY="start",aZ="sailing_plan",a$="aboard",a_="Landfall due",a0="Voyage & ETA",a1="test",a2="time",a3=" ",a4="Known place",a5=".",a6="member",a7="Shell Town",a8="shipwright",a9="font-serif font-bold",bb="join",bc="some",bd="Condition",bf="drift",bg="secondary",bh="routes",bi="rationDays",bj="place",bk="stopped",bl="courses",bm="weather",bn="location",bo="role",bp=" · ",bq="|",br="helmsman",bs="Log Pose",bu="Prisoner",bv="entries",bw="trim",bx="stringify",bz="sail:",bA="points",bB="margin",bC=" (under 2 days)",bD="fileTypeSlug",bE="LIMIT_EXCEEDED",bF="records",bG="compass",bH="floor",bI="fromEntries",bJ="round",bK="musician",bL="reference",bM="Pending berth",bN="total",bO="trackers",bP="eternal_pose",bQ="string",bR="roster",bS="Button",bT="status",bU="cast_off",bV=", ",bW="local_guide",bX="other",bY="landfallId",bZ="Goa Kingdom",b$="from",b_="panel",b0="Estimated ",b1="Navigator ",b2="Log Pose: ",b3="concat",b4="people",b5="off",b6="normalize",b7="update",b8="dressrosa",b9="exec",cb=" | ",cc="$slug",cd="port",cf="input",cg="relations",ch="goal",ci="doctor",cj="passage",ck="Where now",cl="nearby",cm="new_world",cn="on course",co=" or less)",cp="scale",cq="chance",cr="fish-man",cs="sea",cu="Set sail",cv=" on ",cw="Cast off",cx="Forecast",cy="passage:",cz="run_again",cA="paradise",cB=" or ",cC=": ",cD="Deckhand",cE="The ",cF="On Ship",cG="Not set",cH="lookout",cI="#14282a",cJ="#f2cd7a",cK="#f1e6cf",cL="text-sm",cM="default",cN="progress",cO="place_id",cP="stations"
const e={four_blues:6,paradise:8,new_world:10},t={calm:0,rough:2,storm:4},a="The crew has changed. Ask for a new Set sail card.",n=" Sail with plan true",r="The crew has changed. Run"+n+".",i=[[3e8,4,"a Vice Admiral's task force, or hunters of a Warlord's class"],[1e8,3,"a Marine Rear Admiral's squadron, or a famous bounty-hunter crew"],[5e7,2,"a Marine captain's warship, or a bounty-hunter crew"],[1e7,1,"bounty hunters working alone"]],s=["a wanted poster recognised at the last port","a Den Den Mushi report from a ship that passed them","a dock hand who sold their heading","the paper's story of their last fight","a Marine lookout who logged their sails","an informant paid in the last town"],o=e=>e?.[an]?e[an]+" is the player. Omit every **"+e[an]+"** line. Only NPCs may speak. ":"",l=e=>Math[bH]((e+24-12)/24),u=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,c="Leaves port",d=["Sea","Battle Map","Ship"]
async function h(game,e,t,a){if(!e||bn!==e[bD])return!1
if(a[bc](e=>e&&L(e)===L(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!d[ah](t.type)}catch(e){if(e&&bE===e.code)throw e
return!1}}const p={Excellent:"Good",Good:"Fair",Fair:"Poor",Poor:"Poor"},f={navigator:{role:"Navigator",skill:"knowledge",specialty:/navigat|weather/i,approach:"know"},helmsman:{role:"Helmsman",skill:"athletic",specialty:/helm|sailing|seamanship/i,approach:"agility"},lookout:{role:"Lookout",skill:"observation",specialty:null,approach:"notice",bonus:"observation"},shipwright:{role:"Shipwright",skill:"engineering",specialty:/shipwright|carpent/i,approach:"tinker",bonus:"damage_control"},cook:{role:"Cook",skill:"knowledge",specialty:/cook/i,approach:"wild"},doctor:{role:"Doctor",skill:"healing",specialty:null,approach:"tend",bonus:"healing"},musician:{role:"Musician",skill:"empathy",specialty:/music|perform|sing/i,approach:"perform"}},m=["cook","doctor","musician"],g=["navigator","helmsman","lookout","shipwright",...m],w=e=>new Set(e[b4][ai](e=>e.isPlayer).map(e=>ee(e[aC]))[b3]((e[bO][aQ](e=>"Party"===e[aC])?.[aP]||[])[ai](e=>"Player faction"!==e[av]).flatMap(e=>(e[bv]||[]).map(e=>ee(e.ref?.[aC])))[ai](Boolean)))
function y(e,t,a){const n={...e},r=new Set
t&&(n[t]=a,a&&r.add(ee(a)))
for(const e of g){const a=ee(n[e])
a&&e!==t&&(r.has(a)?n[e]="":r.add(a))}return n}const b=e=>g.map(t=>f[t][bo]+bp+(e[t]||aR))
function k(e,t){return Object[bI](g.map((a,n)=>{const r=e[aQ](e=>e[aC]===t[a])
return[a,{member:r,cover:!r,proficiency:r?.mods[n]||0}]}))}const _=(e,t)=>t[f[e].bonus]||0,v=(e,t,a,n=0)=>e.proficiency+(e.cover?-3:0)+_(t,a)+n,S=e=>[bP,bW][ah](e)?2:aJ===e?-2:0,x=(e,t)=>e>=5?"fast":e>=0?"on":e>=-4||[bP,bW][ah](t)?b5:ap,T=e=>Math[bJ](100*e)+"%",$=e=>(e>=0?"+":"")+e
function C(e){const t=Math[bJ](2*e)/2
return t<48?t+" hours":Math[bJ](t/24*10)/10+" days ("+t+" hours)"}function L(e){return String(e||"")[ag]()[b6]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-+|-+$/g,"")}const M="End the reply at the sailing card.",N=(e,t,a)=>e[b7]({scene_state:{...t,card_marks:a}}),I=game=>game.playerCharacter(),D=game=>game.currentState.get(),O=(game,e)=>game.files("Ship").get(e),P=[["reverse mountain",0,"Whisky Peak"],["twin capes",0,"Whisky Peak"],["whisky peak",1,"Little Garden"],["little garden",365,"Drum Island"],["drum",2,"Alabasta"],["alabasta",3,"Jaya"],["nanohana",3,"Jaya"],["alubarna",3,"Jaya"],["rainbase",3,"Jaya"],["yuba",3,"Jaya"],["jaya",1,"Skypiea"],["mock town",1,"Skypiea"],["skypiea",2,"Long Ring Long Land"],["angel island",2,"Long Ring Long Land"],["upper yard",2,"Long Ring Long Land"],["long ring",2,"Water 7"],["water 7",7,"Thriller Bark"],["thriller bark",1,"Sabaody Archipelago"],["sabaody",0,"Fish-Man Island"],["fish-man island",0,"Raijin Island|Risky Red Island|Mystoria Island"],["raijin island",null,null],["risky red island",null,null],["mystoria island",null,null],["punk hazard",1,"Dressrosa"],["dressrosa",2,null],["zou",null,null],["whole cake",2,"Wano Country"],["wano",3,"Egghead|Elbaf"]],j=["zou"],E="onward course not charted"
function R(e){const t=L(e)
return["laugh-tale","raftel","the-final-island"][ah](t)?"Laugh Tale":"nakrowa"===t?"Nakrowa":"yari"===t?"Yari":null}const A=e=>{if(null!=ye(e))return String(e||"")
const t=L(e),a=z(e)
return a&&a!==t?a[ak](/-/g,a3):String(e||"")},W=e=>A(e)[ag]()[ak]("cactus island","whisky peak")[ak](/dress[\s-]*rosa/g,b8)[ak](/fish[\s-]*man/g,cr),F=e=>{const t=W(e)
return P[aQ](([e])=>t[ah](e))||null}
let U={}
async function B(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b9](String(e&&e.content||""))
return U=t?JSON.parse(t[1]):{},U}const z=e=>{const t=(e=>String(e??"")[ag]()[b6]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""))(e)
return U[t]||t},K=e=>null!=ye(e)||!!F(e)||Object.values(U)[ah](z(e))
function G(e,t){if(z(e)&&z(e)===z(t))return!0
const a=F(e),n=F(t)
if(a||n)return!!a&&!!n&&a[0]===n[0]
const r=L(W(e)),i=L(W(t))
return!!r&&r===i}const H="Nothing was changed. ",V=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],J=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,q="Sheets due"
function Y(e){const t=/day\s*(\d+)/i[b9](String(e||""))
return t?"Day "+Number(t[1]):String(e||"")[bw]()}function X(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const a of String(e||"")[aM]("\n")){const e=a[bw]()
let n=/^\[sailed: (.*)\]$/[b9](e)
n?t.sailed[au](n[1]):(n=/^\[supplies counted: (.*)\]$/[b9](e),n?t.counted[au](Y(n[1])):(n=/^\[short of rations: (.*)\]$/[b9](e),n?t.short=n[1][aM](",").map(e=>e[bw]())[ai](Boolean):(n=/^\[sheet written: (.*)\]$/[b9](e),n?t.written[au](n[1]):(n=J[b9](e),n?t.todo[au]({key:n[1],name:n[2],days:Number(n[3]),no_food:Number(n[4]),no_water:Number(n[5]),heal:"1"===n[6],lift:"1"===n[7]}):t[bX][au](a)))))}return t}const Q=e=>"[sheet to write: "+e.key+cb+e[aC]+cb+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bb](",")+"]"
function Z(e){const t=String(e||"")[aM](/\s[—–-]\s/)[0][bw]()[ag]()
return t&&(V[aQ](e=>e[ag]()===t)||V[aQ](e=>e[ag]()[aM](" / ")[ah](t)))||null}const ee=e=>String(e||"")[ag]()[ak](/['’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""),te="[aboard manifest reconciled]",ae=(e,t,a)=>e+bq+(t||"")+bq+(a??""),ne=/^\[nameless aboard: (\d+)\]$/,re={food:"Food",water:"Water",ammo:"Cannon Ammo"},ie=e=>{const t=e?.supplies||{},a={}
for(const e in re)a[e]=Math.max(0,Math[bH](t[e]||0))
return a},se=e=>{const t=String(e||"")[bw](),a=/#[0-9a-f]{6,}$/i[a1](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a1](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a1](t)?t[ak](/#[0-9a-f]+$/i,"")[aM]("-")[ai](Boolean).map(e=>e[0].toUpperCase()+e[aN](1))[bb](a3):e},oe=e=>bF===e.kind&&"Vessel"===e[av],le=e=>e[bO][aQ](e=>cF===e[aC]),ue=e=>e?.[aP]?.[aQ](oe)?.[bv]||[],ce=e=>[aq,"ship-compartment"][ah](e[bj]?.[aO]?.[bD]),de=(e,t)=>{const a=ue(e)
return a[aQ](e=>e.ref?.[am]===t[af])||a[aQ](e=>!e.ref?.[am]&&[t[an],t[cc]][bc](t=>String(t)[ag]()===String(e.ref?.[aC])[ag]()))},he=(e,t)=>e.map(e=>{const a=oe(e)&&(de({fields:[e]},t)||{fields:[{kind:aH,label:bd,text:t[aU]||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[aC]?a.ref:{fileTypeSlug:aq,name:t[an],referenceId:t[af]}}]}:e}),pe=(game,e,t,a)=>{const{name:n,...r}=e
return de(e,a)&&game.currentState.update({trackers:{"On Ship":{...r,fields:he(t,a)}}})},fe=(e,t)=>{const a=le(e)
return!a||!de(a,t)&&ue(a)[bc](e=>e.ref?.[aC])?null:a},me=(e,t,a)=>de(e,t)?.[aP]?.[aQ](e=>e[av]===a)?.[aH],ge=(e,t,a,n)=>{const r=de({fields:[e]},t),i=(e=[],t)=>e[bc](e=>e[av]===a)?e:[...e,t]
return{...e,each:i(e.each,{kind:aH,label:a,text:cG}),entries:(e[bv]||[]).map(e=>e!==r?e:{...e,fields:i(e[aP],{kind:aH,label:a}).map(e=>e[av]===a?{...e,text:n}:e)})}},we=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],ye=e=>{const t=(e=>String(e||"")[ag]()[ak](/dress[\s-]*rosa/g,b8)[ak](/fish[\s-]*man/g,cr))(e),a=we[aQ](([e])=>t[ah](e))
return a?a[1]:null},be="Script Memory",ke=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_e=async(game,e,t)=>{const a=await ke(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bx](n))}
async function ve(game,e,t,a){const n=await ke(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[b7]({[e]:r})}const Se=(game,e)=>_e(game,"marks",e),xe=(game,e,t)=>ve(game,"marks",e,t),Te=(game,e)=>_e(game,"jobs",e),$e=(game,e,t)=>ve(game,"jobs",e,t),Ce=(e,t)=>scripts.sailPlan({by:"sail",ship:e,...t}),Le=({ship:e,extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o})=>Ce(e||"",{at_sea:{extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o}}),Me="someone who knows the way (guide local_guide)",Ne=" (guide eternal_pose) or with a guide (guide local_guide)",Ie=e=>{throw new Error(e)},De="Sail voyage",Oe="Sail confirmation",Pe=[[.77,.35],[.774,.362],[.769,.378],[.765,.401],[.76,.419]],je=e=>/^shells? town$/i[a1](se(e))?a7:se(e)
async function Ee(game,e,t){const a=await(async(game,e)=>{const t=await(async(game,e)=>{const t=e[bj]?.[aO]
return ce(e)?aq===t[bD]?t:(await game.files("Ship Compartment").get(t))?.ship:null})(game,e),a=t&&await game.files("Ship").get(t)
return a?.[an]||""})(game,e)
return a?t&&a!==t?"":je(await Se(game,a4)):je(Be(e))}function Re(e,t){const a=e=>/^(?:dawn island|goa kingdom)$/i[a1](String(e)),n=e=>/^shells? town$/i[a1](String(e))
return a(e)&&n(t)?Pe:n(e)&&a(t)?[...Pe].reverse():null}const Ae=e=>Number.isSafeInteger(e)&&e>=0
function We(e){const t=e?.[av]??e,a=bQ==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b9](t)
if(!a)return null
let n=+a[2]
if(a[4]?!n||n>12:n>23)return null
a[4]&&(n=n%12+("pm"===a[4][ag]()?12:0))
const r=60*(24*+a[1]+n)+ +a[3]
return Ae(r)?r:null}const Fe="(sea|ocean|water|waters)",Ue="^(straight |head |heading |sail |sailing )?(out )?(to|into|onto"
function Be(e){return e[bj]?e[bj][aC]:e[aj]?e[aj][b$]:null}const ze=async(game,e,t)=>t[b$]===Be(e)||!e[aj]&&!!t[cd]&&t[cd]===await Ee(game,e,t[aq]||t[cf][aq]),Ke=e=>e[bO][aQ](e=>"Sail confirmation"===e[aC]),Ge=e=>Ke(e)?.[aP][0]?.[aH],He=e=>"Run Next Canon Event with leaving true"+(e?" and island "+e:"")+a5,Ve=(game,e)=>game.currentState.update({trackers:{[Oe]:e?{hidden:!0,lasts:"game",fields:[{kind:aH,label:"Plan",text:e}]}:null}}),Je=(e,t)=>(e?.[aB]?.[aF]||[])[aQ](e=>e[aG](bz+t+bq))
async function qe(game){const e=await Se(game,c)
if(!e||e.n>3||e.turn!==game.currentTurn)return!1
try{const t=await O(game,e[aq]),a=t&&(await t[cg]()).inside
a&&a[af]===e[b$]&&await t.unlink(a)}catch(t){return await xe(game,c,{...e,n:4,no:1}),!1}return await xe(game,c,null),!0}const Ye="Run Sail with progress true",Xe=Ye+" again to finish the ",Qe="The ship's record has left her old port. Go on with the scene.",Ze=Ye+" again. It takes the ship's record out of her old port."
async function et(e,t){const a=!(!e.unseen&&!e[ch]),n=e[ay]?.[ap]||e[ch]&&e[ch][aC]!==e[ab],r=await Ce(e[aq],{origin:e[cd]||e[b$]!==e[aq]&&e[b$]||"?",place:n?aw:e[ab]})
e.chart=r.chart||{id:t||e[aq],name:e[aq],deck:!0},(a||n)&&(e[bA]=e.day=e.anchor=null,e[ay]&&(e[ay].at=null)),r.pin&&(e.pin=r.pin,e[bA]=e.anchor=null),e[bA]||(e[bA]=r[bA]||null),!e[bA]&&r[aY]&&(e.anchor=r[aY])}function tt(a,n){const{crew:r,picks:i,weather:s,bonuses:o}=a,l=k(r,y(i)),u=e[n[cs]],c=u+t[s],d=(e,t=0,a=c)=>((e,t)=>Math.min(1,Math.max(0,(11+e-t)/10)))(v(l[e],e,o,t),a),h=ao!==n[cs]&&[bG,aJ][ah](n[aI]),p=Array[b$]({length:10},(e,t)=>h?ap:x(t+1+v(l[az],az,o,S(n[aI]))-c,n[aI])),w=p[ai](e=>ap!==e)[ad]/10,b=d(cH),C=b*d(br,1)+(1-b)*d(br),L="storm"===s?1-d(a8):"rough"===s?(1-C)*(1-d(a8)):0,M={navigator:T(w)+" intended port · "+T(p[ai](e=>b5===e)[ad]/10)+" delayed",helmsman:T(C)+" keeps speed · +25% time on a miss",lookout:T(1-b)+" surprise if trouble appears · +1 to helm if spotted",shipwright:T(L)+" risk of hull strain",cook:T(d("cook",0,u))+" chance to stretch food",doctor:T(d(ci,0,u))+" chance to tend injuries",musician:T(d(bK,0,u))+" chance of +1 Valor next fight"}
return g.map(e=>{const t=l[e],a=az===e?S(n[aI]):0,r=_(e,o)
if(!t[a6]&&m[ah](e))return f[e][bo]+" · Unassigned"
const i=[$(t.proficiency)+" proficiency",t.cover&&"−3 unassigned",r&&$(r)+" ship",a&&$(a)+" guidance"][ai](Boolean)[bb](bp)
return f[e][bo]+bp+i+cb+M[e]})}const at=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),nt=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),rt=(e,t)=>ao===t?.[cs]&&!t[bf]&&null!=We(e[a2])&&!!Re(e[cd],t[ab]),it=(e,t=0,a=0)=>Math.max(0,l(e+t)-a)
async function st(game,e,t){const n=await D(game);(!e||e.accepted||Ge(n)!==e.id||e[a2]!==n[a2]||!await ze(game,n,e)||n[aj]||t&&e[cd]!==await Ee(game,n,e[aq]))&&Ie("This course has changed. Ask for the current sailing card.")
const r=await I(game)
r&&w(n).has(ee(r[an]))||Ie("Only a Party player can choose.")
const{roster:i}=await Ce(e[aq])
return i!==e[bR]&&Ie(a),r}async function ot(game,e,t,a,n){const r=t[aB]||{}
return await N(t,r,(r[aF]||[])[ai](e=>!e[aG](bz+a.id+bq))),Ge(e)===a.id&&await Ve(game),await $e(game,aA,null),{waiting:!0,tell_them:n}}export default defineScript({visibility:"player",description:"Run with plan true to open the route card, even without a port. After a card press, follow Do First's step.",beforeNarrationTrigger:"The crew plots a leg, pushes off, asks to set sail or continues at sea.",afterNarrationTrigger:"When the crew is sailing quietly aboard their ship at sea, run with watch_card true.",input:{watch_card:{type:"boolean",optional:true,description:"Reopen the next quiet watch without advancing."},restock:{type:"object",optional:true,description:"Food and water fished, hunted or plundered, with its source.",properties:{food:{type:"integer",optional:true,minimum:0,maximum:100},water:{type:"integer",optional:true,minimum:0,maximum:100},source:{type:"string"}}},plan:{type:"boolean",optional:true,description:"True to open the route card."},cast_off:{type:"boolean",optional:true,description:"After Set sail. Pass this alone."},resolved:{type:"boolean",optional:true,description:"With progress after a paused watch's encounter or shortage is settled."},departed:{type:"string",optional:true,description:"With progress to repair a missing or invalid start. Use Day N, HH:MM."},progress:{type:"boolean",optional:true,description:"Plays the time passed."},ship:{type:"string",optional:true,description:"Defaults to the current vessel."},leg:{type:"string",optional:true,description:"The leg's own name. Leave out."},destination:{type:"string",optional:true,description:"Port the player named. Omit for nearby choices."},courses:{type:"array",optional:true,description:"Other reachable ports.",items:{type:"object",properties:{destination:{type:"string"},km:{type:"number",optional:true,minimum:1},hours:{type:"number",optional:true,minimum:1}}}},km:{type:"number",optional:true,minimum:1,description:"If the chart has none."},hours:{type:"number",optional:true,minimum:1,description:"Calm voyage time instead of km."},sea:{type:"string",optional:true,enum:["four_blues","paradise","new_world"],description:"Leave out."},weather:{type:"string",enum:["calm","rough","storm"],default:"calm",description:"The sea today."},guide:{type:"string",optional:true,enum:["compass","log_pose","eternal_pose","local_guide","none"],description:"eternal_pose includes Vivre Cards."},confirmed_course:{type:"object",optional:true,description:"Established evidence for Laugh Tale, Nakrowa or Yari.",properties:{source:{type:"string",description:"How the crew confirmed the bearings."},readings:{type:"array",optional:true,items:{type:"string"},description:"Sources of all four deciphered Road Poneglyph readings."},nakrowa_established:{type:"boolean",optional:true,description:"Established in play."},yari_approach:{type:"string",optional:true,enum:["Paradise","South-East Calm Belt","South Blue"]},belt_passage:{type:"string",optional:true,description:"How the vessel crosses the Calm Belt."}}},training:{type:"object",optional:true,description:"Train Tier 1→2 for 3 days with a Tier 2+ mentor aboard, once per mentor per sea.",properties:{trainee:{type:"string"},mentor:{type:"string"},source:{type:"string",description:"The Source Kit's name."}}},nearby:{type:"array",optional:true,items:{type:"string"},description:"Nearby Location names for a missed landfall."},stations:{type:"object",optional:true,description:"Names aboard, one role each.",properties:{navigator:{type:"string",optional:true},helmsman:{type:"string",optional:true},lookout:{type:"string",optional:true},shipwright:{type:"string",optional:true},cook:{type:"string",optional:true},doctor:{type:"string",optional:true},musician:{type:"string",optional:true}}},aboard:{type:"array",optional:true,items:{type:"string"},description:"Named manifest including prisoners."},extra_mouths:{type:"integer",optional:true,minimum:0,description:"Aboard without a Character file."},day:{type:"string",optional:true,description:"Defaults to the game clock."},ms:{type:"integer",optional:true,minimum:100,description:"Leave out."},dock:{type:"string",optional:true,description:"Leave out."},hurt:{type:"array",optional:true,items:{type:"string"},description:"Doctor's patients; defaults to all."}},card(e){const t=e.helm||e[cj]
return t?function(e){return nt({bgColor:cI,className:aD},[at(e[aq],cJ,a9),...e.image?[nt({bgImage:e.image,bgImageFit:"contain",className:"w-full h-52"})]:[],...e.meter?[{type:"Meter",props:e.meter}]:[],...e.note?[at(e.note,cK,cL)]:[],...e.options.map(({heading:t,label:a,turn:n,update:r})=>({type:bS,props:{label:a,turn:n||"Continue the sea journey by hand. "+a,variant:!1===r?cM:bg},on:{press:t?{action:"steer",params:{heading:t,key:e.key}}:{action:"sailOn",params:{update:r}}}}))])}(t):e[aZ]?function(e){const{ship:t,routes:a,selected:n,crew:r,panel:i,weather:s,aboard:o,accepted:l}=e,u=y(e.picks),c=a[n],d=e=>at(e,cJ,a9),h=e=>at(e,cK,cL),p=(e,t,a)=>({type:bS,props:{label:e,variant:bg},on:{press:{action:"choose",params:{kind:t,value:a}}}}),m=(e,t,a,n=bg,r)=>({type:bS,props:{label:e,turn:t,variant:n,disabled:r},on:{press:{action:"castOff",params:a}}}),w=e=>nt({className:"flex-1 min-w-48"},e),b=((e,t)=>nt({gap:aJ,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/a2ff93ad-f678-43f1-b441-80336482403b",className:"self-center w-72 max-w-full h-28 shrink-0 pl-6 pt-6"},[at(t,"#6b321e","text-xs tracking-wide uppercase"),at(e,"#244846","max-w-32 line-clamp-2 text-lg font-serif font-bold leading-tight")]))(t,l&&c?"Course confirmed":cu),k=e=>nt({bgColor:cI,className:aD},[b,...e])
if(l)return k([h(c?.[ab]||"")])
const _=e=>nt({gap:"xs",className:"border-l border-amber-400/50 pl-2"},e),v=[d("Destination"),p(c?.[ab]||"Choose destination",b_,ab),ab===i?_(a.map((e,t)=>e[bf]?null:p(e[ab],i,String(t)))):null,d("Crew stations"),...g.flatMap(e=>{const t=p(f[e][bo]+bp+(u[e]||aR),b_,e)
return i!==e?[t]:[t,_([p(aR,e,""),...r.map(t=>{const a=g[aQ](e=>u[e]===t[aC])
return p(t[aC]+(a&&a!==e?" · move from "+f[a][bo]:""),e,t[aC])})])]}),rt(e,c)?m("Steer by hand","Set sail by hand for "+c[ab]+a5,{manual:!0}):null,m(cu,"Set sail for "+(c?.[ab]||"")+cv+t+a5,{},cM,!c),a[bc](e=>e[bf])?m(cw,cw+(e[cd]?" from "+e[cd]:"")+cv+t+", no port chosen.",{open:!0}):null],S=c?it(c[ar],e.atSeaHours,e.paidDays)*o:0,x=[h(s+" weather · "+o+" aboard"),e.ashore?h(e.ashore):null],T="Food "+e.food+" · Water "+e.water,$=c?[d(cx),h((c.km?c.km+" km · ":"")+C(c[ar])+" estimated"),c[bL]?h("Chart reference · "+c[bL]):null,...x,h(T+" · About "+S+" of each for this course"),...tt(e,c).map(h)]:[d(cx),...x,h(T)]
return k([nt({direction:"horizontal",gap:"lg",className:"flex-wrap"},[w(v),w($)])])}(e[aZ]):null},actions:{sailOn:{input:{update:{type:"boolean"}},startsTurn:true,async run({update:e},{game,result:t}){const a=t.helm,n=t[cj]||a,r=n?.update_key,i=" Ask for a new sailing card.",s=n?.key?await scripts.sailPlan({by:"press",ship:n[aq],turn:game.currentTurn}):{why:"Already pressed. Say Continue."},o=s[cj],l=!o||o.meter?.[av]!==n.meter?.[av]||a&&!e||e&&!r?s.why||"This card is out of date."+i:o.key!==n.key||a&&o.turn!==n.turn?"An older card. Use the newest one, or ask for a new one.":o.update_key!==r&&"That offer has passed."+i
l&&Ie(l)
const u=await I(game),c=u[aB]||{},d=(c[aF]||[])[ai](e=>!(e[aG](cy)||r&&e[aG]("wu:")))
return r&&d[au]("wu:"+r+(e?":yes":":no")),await N(u,c,[...d,cy+o.turn]),{passage:{ship:n[aq],note:e?"World Update requested":"Under way",options:[]},tell_them:"Run Do First."}}},choose:{input:{kind:{type:"string"},value:{type:"string"}},async run({kind:e,value:t},{game,result:a}){const n=a[aZ]
if(await st(game,n),b_===e&&(ab===t||g[ah](t)))return{...a,sailing_plan:{...n,panel:t}}
if(ab===e&&/^\d+$/[a1](t)&&n[bh][Number(t)]){const e=n[bh][Number(t)]
return{...a,sailing_plan:{...n,selected:Number(t),destination:e[ab],duration:b0+C(e[ar]),panel:null}}}(!g[ah](e)||t&&!n.crew[bc](e=>e[aC]===t))&&Ie("Choose someone aboard, or leave the station open.")
const r=y(n.picks,e,t)
return{...a,sailing_plan:{...n,picks:r,roles:b(r),panel:null}}}},steer:{input:{heading:{type:"string"},key:{type:"string"}},startsTurn:true,async run({heading:e,key:t},{game,result:a}){const n=await Te(game,De),r=n?.[ay],i=await D(game),s=await I(game)
r&&!r.done&&!r.stop&&a.helm?.options?.[ad]&&t===a.helm.key&&t===(e=>[e.id,e.watch,e.clock][bb](bq))(r)&&(e=>e.done||e.stop?[]:e[ap]?[bf]:["ahead",...e.along||e.out?["back"]:[],...e.out<e.limit?["east"]:[]])(r)[ah](e)&&!i[aj]&&We(i[a2])===r.clock||Ie("Old or changed course. Ask for the current watch.")
const o=await Ce(n[aq],{pilot:bT})
o[a$]||Ie(o.pause||"Return aboard before steering."),s&&s[af]===r.player&&w(i).has(ee(s[an]))||Ie("Only the player at the helm can steer.")
const l=s[aB]||{},u=l[aF]||[]
return u[bc](e=>e[aG]("watch:"))&&Ie("Already ordered. Wait for the next watch."),await N(s,l,[...u,"watch:"+t+bq+e]),{helm:{...a.helm,options:[],note:"Heading ordered."},tell_them:Ye+a5}}},castOff:{input:{manual:{type:"boolean",optional:true},open:{type:"boolean",optional:true}},startsTurn:true,async run({manual:e,open:t},{game,result:n}){const r=n[aZ],i=t?r[bh].findIndex(e=>e[bf]):r.selected,s=await st(game,r,e)
e&&!rt(r,r[bh][i])&&Ie("Steer only on the marked coast with a clock."),r[bh][i]||Ie("Choose a destination first.")
const o=s[aB]||{}
Je(s,r.id)&&Ie("This course was already confirmed.")
const l=y(r.picks),u=g.map(e=>{const t=l[e]
if(!t)return 0
const n=r.crew.findIndex(e=>e[aC]===t)
return n<0&&Ie(a),n+1}),c=(o[aF]||[])[ai](e=>!e[aG](bz))
return await N(s,o,[...c,bz+r.id+bq+i+bq+u[bb](a5)+(e?"|hand":"")]),{...n,sailing_plan:{...r,selected:i,picks:l,roles:b(l),accepted:!0},tell_them:"Run Do First. Run Sail with cast_off true. Follow its next_call first."}}}},async run(e,t){const{restock:a,...n}=e
if(!a||!(e.plan||e[cN]||e[bU]||e.watch_card||e.day))return lt(e,t)
const r=await lt({restock:{...a,again:!0},ship:e[aq]},t),i=await lt(n,t)
return{...i,tell_them:r[al][ak](/ Play on\.$/,"")+a3+(i[al]||"")}}})
async function lt(d,{game}){const m=Date.now(),w=await D(game)
let _=d[bU]?await Te(game,aA):null
const T=!!_&&!w[aj]&&!!Je(await I(game),_.id),$=(!d.day||w[bj]||w[aj]||w[b4]?.[ad]||d[ab]||d.plan)&&await Te(game,De),P=e=>scripts.sailPlan({by:e,ship:$?.[aq]||"",turn:game.currentTurn}),z=async()=>$?.[aq]||(await scripts.shop({crew_ship:!0})).ship,V=async e=>Ie((await Ce(e||"",{say:"noShip"})).note),J=async e=>e||await z()||V()
if(d.watch_card){const e=Ge(w)?.[aG](game.currentTurn+" /"),t=await P(e||!$?"wu":"reopen"),a=!t.wu&&!t.held&&(t.on||e)
return a||t.wu||t.held||!Object.keys(t)[ad]?{tell_them:a?a.endsWith?.(bq)?"Keep this reply's sailing card. Follow the step in the earlier Sail result.":M:t.wu?"End the reply at the World Update card.":"No sailing card is open now. "+(t.step||($?"Follow Do First's step.":"No voyage is underway. Play on."))}:t}if(d.restock)return Ce(d[aq]||await z(),{restock:d.restock})
if(d[bU]&&!_&&$?.[ax]&&!$[ay]&&!$[aW]&&!w[aj]){const e=(await Se(game,ck))?.sail
return{next_call:e&&e===Ge(w)?Ye+a5:He($[cd])}}const Y={waiting:!0,tell_them:"Set the exact scene time in Day N, HH:MM format. Ask if unknown. Then retry Sail with cast_off true."},re=T&&$?.[aW]&&null!=_.changeFrom&&_.changeFrom===$[aY]
if($?.[ay]||d[cN]||$&&(T||!d.plan||w[aj])){const e=async()=>T&&(await Ce(_[cf][aq]))[bR],t=await e()
if(T){if(null==We(w[a2]))return Y
if(_[a2]!==w[a2]||!await ze(game,w,_)||Ge(w)!==_.id||t!==_[bR])return ot(game,w,await I(game),_,t!==_[bR]?r:"The saved voyage is unchanged. For a new course, run"+n+a5)}if(!re){const t=[],{changing:a,...n}=await async function(game,e,t,a,n,r,i){const s=Date.now(),o=await Te(game,De)
if(!o)return await qe(game)?{voyage:null,tell_them:Qe}:Ce(r[aq]||"",{pilot:"dock"})
const{started:d,pin:p,day:f}=o,m=()=>$e(game,De,o),g=()=>O(game,o[aq])
let{aboard:w,sea:y,board:b,start:k,pause:_}=await Ce(o[aq],{pilot:bT,...r[cN]&&r.departed?{departed:r.departed}:{}})
if(_)return{voyage:{},tell_them:_}
const v=!Ae(o[aY]),S=!(d||v||o[bi]||null!=f||p||o.advance||o[bk]),x=d&&w&&(!o.chart||o.resume),T=w||y
x&&delete o.resume
const $=!o.chart&&(x||e[aj]||o[ax]||o[ay]||u[a1](e[bj]?.[aC]))
if($&&await et(o,o[ay]?.deck),(x||$||v)&&(o[aY]=k,await m()),null!=o[bk]&&r.resolved&&o[bk]<game.currentTurn&&(delete o[bk],o.danger=null,await m()),o[ay]){const t=o[ay][ap]&&!o[ac]&&r[ab]
t&&await B(game)
const a=await Ce(o[aq],{pilot:"step",resolved:r.resolved,...t&&![o[b$],o[ab]][bc](e=>G(e,t))?{place:t}:{}})
if(a.pause)return{voyage:{manual:!0},tell_them:a.pause}
if(a.order){const e=await I(game),t=e[aB]
await N(e,t,t[aF][ai](e=>e!==a.order))}a[a2]&&(await game.currentState.update({time:a[a2]}),e={...e,time:a[a2]}),a.docked||JSON[bx](o)!==JSON[bx](a.voyage)&&(Object.assign(o,a.voyage),d&&await m())}const C=o[ay]
let M,P=e[bj],j=ce(e)
try{M=n&&aJ!==n?JSON.parse(n):null}catch(e){M=void 0}const E=We(e[a2])
let A=E-k,W=A/60,F=C?C.done:W>=o[ar]
const U=w&&F&&!C?.stop?aJ===n?null:M&&M[af]?M:await async function(game,e,t){const a=We(t)
if(!e||!e[aq]||null!==a&&null!=e[aY]&&(a-e[aY])/60<e[ar]-.5)return null
let n=null
try{const t=await game.files("Ship").get(e[aq])
n=t&&(await t[cg]()).inside}catch(e){if([bE,"CONFLICT","SERVER_ERROR"][ah](e&&e.code))throw e
return null}return n&&n[an]&&n[af]!==e.berth&&![e[cd],e[b$]][bc](e=>e&&L(e)===L(n[an]))&&await h(game,{referenceId:n[af],slug:n[cc],fileTypeSlug:bn},n[an],[e[ac],e[ab],e[ch]?.[aC]])?n:null}(game,o,e[a2]):null
U&&(!C||o[ac]&&L(U[an])===L(o[ac]))&&(P={name:U[an],file:{referenceId:U[af],slug:U[cc],fileTypeSlug:bn}},j=!1),await B(game)
const z=e=>!!e&&G(P[aC],e)
P&&!j&&!e[aj]&&(F||d)&&o[ch]&&z(o[ab])&&!z(o[ac])&&(o.askedTurn!==game.currentTurn&&Object.assign(o,{askedTurn:game.currentTurn,asked:(o.asked||0)+1}),(t||o.asked>2)&&Object.assign(o,{landfall:o[ab],landfallId:o[ch].id,goal:null}),await m())
const H=!U&&T||P&&!j&&!z(o[ac])&&(u[a1](P[aC])||!!o[ac]&&z(o[ch]?.[aC])),V=o[cd]??o[b$]??"",J=P&&K(V)&&K(P[aC]),Y=!!P&&(P[aO]?!!U||!j&&!H&&await h(game,P[aO],P[aC],[o[ac],o[ab]]):K(P[aC])||z(V)||z(o[ac])||z(o[ab])),Q=P&&!j&&Y&&!H&&(d||!z(V)&&(J||F||z(o[ac]))),Z=!e[aj]&&Q&&F,ee=async(e,t)=>(await Ce(o[aq],{note:{kind:e,here:P?P[aC]:"",port:V,from:o[b$]||V,destination:o[ab],hours:o[ar],landfall:o[ac]||"",set:o[bY]||o[ac]||"",goal:o[ch]?o[ch][aC]:o[ac]||o[ab],aim:b,...t}})).note,te=t=>scripts.shop({voyage_end:{due:!(!U&&!C),ashore:!(!Q||e[aj]),port:t||""}}),ne=async a=>{await te()
const n=await Se(game,c)
return 0===n?.n&&await xe(game,c,null),!t&&Ke(e)&&await Ve(game),{voyage:null,tell_them:await ee(t?"dropped":a)}},re=()=>({elapsed:W,hours:o[ar]}),ie=!(!o.unseen&&!o[ch]),le=ie?null:o[ac],ue=async()=>{o.left||(o.left=!0,await m())},de=se(e[aj]?.to||Z&&P[aC])
let me=e[aj]&&!G(de,o[ac]||o[ab])&&!(o[ch]&&G(de,o[ch][aC]))
if(t&&!d){if(!Z||o[ac]&&!z(o[ac]))return ne()
o[ac]=o[ac]||P[aC]}if(!(C||Q||d||e[aj]||T)){if(H)await ue()
else if(P&&(z(V)||o[ax]&&!o.left&&!j&&!P[aO]&&!K(P[aC]))&&o.turn!==game.currentTurn&&(o.left||W>=6))return ne(o.left?"back":"waited")
const e=Math.max(0,Math.ceil(o[ar]-(W||0)))
return{voyage:{elapsed:W,hours:o[ar],left:o[ar],landfall:le},tell_them:await ee(o[ac]?H?F?"sight":cs:"depart":ap,{left:e,aboard:!!j,stay:!o.left,closes:!!j||!P||z(V)||!P[aO]&&!K(P[aC]),port_hours:6})}}const we=e[aj]&&/\b(sea|ship|boat|sail)/i[a1](e[aj].via||""),ye=se(e[aj]?.[b$]),be=!ye||G(ye,o[b$])||L(ye)===L(o[aq])||!!o[ax]?.onDeck,ke=we&&be
if(o[ax]&&Z&&(me=!G(de,o[ac])),o[ax]&&!o[ac]&&(ke||Z)&&(me=!de||G(de,o[ab])||G(de,o[b$])||R(de)||!await game.files("Location").get(de),me||(o[ac]=de,o[bY]=(await Ce(o[aq],{place:de}))[cO])),!C&&!T&&o[ax]&&(!ke&&!Z||me)){const t=!e[aj]&&Q?P[aC]:"",a=Math.ceil(o[ar]-(W||0))
return t&&!d&&J&&o[ac]&&o.turn!==game.currentTurn&&!z(o[ac])?ne("ashore"):(we&&await ue(),{voyage:{hours:o[ar],landfall:le},tell_them:await ee(t&&a>0&&(o[ac]?z(o[ac]):!z(o[ab]))?"early":!t||!o[ac]&&z(o[ab])?be?aj:aY:"elsewhere",ye?{left:a,origin:ye}:{left:a})})}const _e=Q&&!e[aj]||me||t
if(o[ax]){const a=Ge(e),n=!C&&!_e&&!e[aj]&&a&&await Se(game,ck)
if(n&&n.asked===a){const e=o.held||=[],t=game.currentTurn
if(e[ah](t)||e[ad]<2&&e[au](t)&&(await m(),1))return{tell_them:"The ship stays in port: a port ruling is open.",next_call:n.ask+" Then run Sail with progress true."}
i[au]("No port ruling came, so the ship sails. This port's open events still wait for a ruling: Next Canon Event asks again on its next run.")}S&&!C&&ke&&ye&&!me&&(o[aY]=k=E,A=W=0,F=!1)
const r=o[ax],s=await g()
s||Ie("Find "+o[aq]+" before continuing the confirmed voyage."),await s[b7](r.shipChanges)
const l=fe(e,s),u=t?{}:{[Oe]:null}
if(l&&r[cP]){const{name:e,...t}=l
u[cF]={...t,fields:he(l[aP].map(e=>r[cP][aQ](t=>t[av]===e[av])||e),s)}}await game.currentState.update({trackers:u}),_e||await xe(game,a_,ae(o[aq],C?"":o[ac],C?null:Math[bH]((k+60*o[ar])/1440))),X(r.shipChanges.notes).todo[ad]&&await((game,e)=>xe(game,q,e||null))(game,s[an]),delete o[ax],o[aW]=!0,await m()}const ve=C?C.watch:W/24,Me=o[bi],Ne=o.rationStart??k,Pe=l(((F?k+60*o[ar]:E)-Ne)/60)
let je
if(null!=Me&&(T||d||e[aj]||Q)){let e=Math.max(Me,Math.min(Pe,Me+7))
if(!t&&o.shortTurn===game.currentTurn&&e>Me)return{voyage:re(),tell_them:await ee("short")}
const n=Array[b$]({length:Math.max(0,e-Me)},(e,t)=>"Day "+(Math[bH](Ne/1440)+Me+t))
if((n[ad]||await Se(game,q))&&(je=await Le({ship:o[aq],elapsedDays:n,cook:o.cook,stopOnShortage:!t,ms:Math.max(1,(a||2e3)-(Date.now()-s))})),je?.[ap])return await te(),await xe(game,a_,null),{tell_them:je[al]+a3+je.step}
const r=!t&&je?.went_without?.[ad]
if(r&&(e=Me+n.indexOf(je.day)+1,n.splice(e-Me),o.shortTurn=game.currentTurn,C&&(C.stop="Play the crew's response to the shortage. "+(C.stop||""),C[bk]=game.currentTurn)),n[ad]&&o[aK]){const{training:e}=await Ce(o[aq],{practice:{trainee:o[aK].trainee,mentor:o[aK].mentor,source:o[aK].source,sea:o[aK][cs],labels:n}})
je={...je,training:e,tell_them:[je?.[al],e.note][ai](Boolean)[bb](a3)},e.done&&(o[aK]=null)}if(e>Me&&(o[bi]=e,await m()),r&&!C)return{...je,run_again:null,voyage:re(),tell_them:je[al]+a3+je.step}
if(e<Pe||je?.[cz])return{...je,run_again:Xe+"elapsed days."}}if(!x&&d&&!_e&&!je&&!F&&await qe(game)&&!C){const e=(o[bA]||o.anchor)&&(o.day!==ve||!o.pin||!o.vesselId)
return{voyage:{elapsed:W,hours:o[ar],landfall:le},tell_them:Qe,...e?{run_again:Ye+" to refresh the ship pin."}:{}}}const Ee=async()=>!d&&await async function(game,e){return!(!e||e.n>3)&&(e.turn===game.currentTurn||(await xe(game,c,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,await Se(game,c))?{run_again:Ze}:{}
if(a&&Date.now()-s>a-500)return{...je,voyage:re(),run_again:Xe+"voyage."}
let Re=""
if(_e||e[aj]||T&&o[aW]){const a=await Ce(o[aq],{pilot:"pin",..._e&&Q&&!e[aj]?{place:P[aC]}:{},turn:A})
if(a.warning){if(Re=a.warning,_e&&p&&!t&&!o.pinTried)return o.pinTried=!0,await m(),{...je,voyage:re(),run_again:Ye+" to remove the offshore marker.",tell_them:(je?.[al]||"")+Re}}else a.pin&&(o.pin=a.pin,o.day=ve)
_e&&Q&&!e[aj]&&(a.pending&&await xe(game,bM,a.pending),a.log&&await(await g())[b7]({notes:a.log}))}if(_e){if(t&&d&&T&&!Q)return await m(),{...je,changing:!0,tell_them:(je?.[al]||"")+Re}
if(Q&&o.berth&&P[aO]?.[am]===o.berth){const e=await Se(game,c)
e?.[b$]===o.berth&&e[aq][am]===(await g())?.[af]&&await xe(game,c,null)}if(Q&&!e[aj]&&await xe(game,a4,P[aC]),o.unseen?.log&&!me&&z(o[ac])){const e=await D(game),t=await g(),a=t&&fe(e,t)
a&&await pe(game,a,a[aP].map(e=>oe(e)?ge(e,t,bs,o.unseen.log):e),t)}await te(Q&&!e[aj]&&(z(o[ac])?o[ac]:P[aC]))
const a=await Ee(),n=await ee(me&&we?"redirect":me?"course":"over")
return{...je,...a,voyage:null,tell_them:(je?.[al]?je[al]+a3:"")+n+Re}}if(e[aj]&&!o[aW]&&(o[aW]=!0),o[aW]===d&&o.pin===p&&o.day===f||await m(),null!=o[bk])return{...je,...await Ee(),voyage:re(),tell_them:"Play the encounter at sea. "+o.danger.meet+" When settled, run Sail with progress true and resolved true."}
if(C){const e=await Ce(o[aq],{pilot:"report"})
return{...je,...await Ee(),voyage:{manual:!0},...e,tell_them:[je?.[al],e[al],Re][ai](Boolean)[bb](a3)}}if(T&&F&&!o[ac]){const e=se(r[ab])
if(!e||R(e)||[V,o[ab]][bc](t=>t&&G(e,t))||!(o[bY]=(await Ce(o[aq],{place:e}))[cO]))return{...je,voyage:re(),tell_them:await ee("pick")}
o[ac]=e,await m()}const Fe=F?0:Math.max(0,60*o[ar]-A)/60,Ue=Fe&&(y||e[aj])
return{...je,...await Ee(),voyage:{...re(),left:Fe,landfall:Fe?le:o[ac]},tell_them:(je?.[al]?je[al]+a3:"")+(Ue?b+a3:"")+await ee(0!==Fe?"going":o[ac]?o[ch]?"reveal":ac:ap,{hidden:ie})+Re}}(game,w,T,d.ms,d.dock,d,t)
if(t[0]&&(n[al]=(t[0]+a3+(n[al]||""))[bw]()),n.voyage&&!n[cz]){if($&&!$[ay]&&!T&&!d.ms){const e=await P("card")
e.held?n[al]=("Show no sailing card this reply. "+(n[al]||""))[bw]():Object.assign(n,e)}return n[cj]?.key&&$.updateAsked!==game.currentTurn&&(n[al]+=" Finish any pending calendar check. "+M),n}return T&&await $e(game,aA,{..._,roster:await e(),...a?{changeFrom:$[aY]}:{}}),T?{...n,run_again:a?"Run Sail with cast_off true again to change course.":"Run Sail with cast_off true again: the old voyage is closed first, then she leaves."}:n}{const e=await Ce($[aq],{pilot:bT})
if(e.pause||!e[a$]&&!e[cs]||$[aq]!==_[cf][aq])return{waiting:!0,tell_them:e.pause||"Return to the original ship and run"+n+a5}}}let be
if(d[bU]){if(null==We(w[a2]))return Y
be=await I(game)
const e=_&&Je(be,_.id),t=e?.[aM](bq),a=t&&_[bh]?.[Number(t[1])],r=t?t[2]?.[aM](a5).map(Number):null,i=r?.[ai](Boolean),s=a&&r?.[ad]===g[ad]&&r.every(e=>Number.isInteger(e)&&e>=0&&e<=_.crew[ad])&&new Set(i).size===i[ad]
if("hand"===t?.[3]&&(!rt(_,a)||_[cd]!==await Ee(game,w,_[cf][aq])))return{waiting:!0,tell_them:"The port or course changed. Run"+n+" to reopen Set sail."}
if(s&&bQ==typeof _[bR]&&Ge(w)===_?.id&&_[a2]===w[a2]&&await ze(game,w,_)&&!w[aj]){const n=Object[bI](g.map((e,t)=>[e,_.crew[r[t]-1]||""])),i=Number(t[1])?[]:_[cf][cl]||[]
d={..._[cf],...Number(t[1])?{leg:void 0}:{},...a,stations:n,nearby:i[b3](_[bh].map(e=>e[ab]))},_.mark=e,_[ay]="hand"===t[3]}else{if(!_||w[aj]||!await ze(game,w,_))return{waiting:!0,tell_them:"Run"+n+" to reopen Set sail. Add destination when the player named a port."}
d={..._[cf],plan:!0,..._.chooseDestination?{destination:void 0,courses:_[bh]}:{}},_=null}}if(d.plan&&!d[bf]&&d[ab]){await B(game)
const e=await async function(e,game){const t=String(e||"")[bw](),a=new RegExp(Ue+"|toward|towards|for) (the )?","i")
if(!a[a1](t)&&!new RegExp("^((the )?open "+Fe+"|wherever)\\b","i")[a1](t))return null
const n=t[aM](/[,;:!?\u2014\u2013]|\s-\s|\bthen\b|\btowards?\b|\bnear\b/i).map(e=>e[bw]()[ak](a,"")[bw]()),r=async e=>{if(K(e))return!0
try{return!!await game.files("Location").get(e)}catch(e){return!1}}
for(const e of[...new Set(n)][ai](Boolean)[aN](0,4))if(await r(e))return e
return null}(d[ab],game)
e?d={...d,destination:e}:function(e){const t=String(e||"")[bw]()[ag](),a="(?=\\s*$|\\s*[,.;:!?—–]|\\s+-\\s|\\s+wherever\\b)"
return t===aw[ag]()||new RegExp(Ue+") (the )?(open )?"+Fe+a)[a1](t)||new RegExp("^(the )?open "+Fe+a)[a1](t)||/^wherever the (wind|sea|current|tide)s?\b/[a1](t)||/^(anywhere|nowhere|no port|at sea)$/[a1](t)}(d[ab])&&(d={...d,destination:void 0,courses:void 0,km:void 0,hours:void 0})}const ke=_?.[ay]?_[cd]:_||w[aj]||$?.[aW]&&ce(w)?"":await Ee(game,w,d[aq])
if(d.plan&&!d[ab]&&!d[bl]?.[ad]){const e=[bZ,a7][aQ](e=>Re(ke,e)),t=await J(d[aq])
await O(game,t)||await V(t)
const{nearest:a}=await Ce(t,{nearest:5}),n=(a||[])[ai](t=>!(R(t[ab])||ye(A(t[ab]))>8||e&&t.island===L(e))).map(({island:e,...t})=>t),r=(e?[{destination:e,km:110}]:[])[b3](n)[aN](0,4),i=n[Math[bH](Math.random()*n[ad])]
i&&r[au]({destination:aw,km:i.km,drift:i[ab]}),r[ad]&&(d={...d,ship:t,courses:r})}const _e=!d[ab]&&!!d[bl]?.[ad]
if(_e&&(d={...d,...d[bl][0],courses:d[bl][aN](1)}),!d[ab])return d.plan?{waiting:!0,tell_them:(await Ce("",{say:"noPorts"})).note}:Le({...d,crew:!d[aq]&&await z()})
await B(game)
const ve={...d},Pe=e=>String(e||w[a2]?.[av]||w[a2]||"")[aM](",")[0]
ve[bf]&&aw===ve[ab]&&(ve.leg||(ve.leg=Pe()+a3+(w[bj]?.[aC]||"")+" out to sea"),ve.open=!0,ve[ab]=ve[bf])
const tt=w[aj]&&/\b(sea|ship|boat|sail)/i[a1](w[aj].via||""),at=!_&&!tt
ve[ab]=je(ve[ab]),_||!tt||G(se(w[aj].to),ve[ab])||Ie("Keep Craft's current destination, "+se(w[aj].to)+". Resolve that route first."),Array.isArray(ve[cl])&&(ve[cl]=ve[cl].map(se))
const nt=R(ve[ab])
nt&&await scripts.sailPlan({by:"bearing",ship:"",place:nt,guide:ve[aI],confirmed_course:ve.confirmed_course})
const st=w[bj]?.[aC]
if(st&&G(st,ve[ab])&&Ie(H+"The ship is already at "+st+". A move along one coast needs no Sail."),!nt&&!K(ve[ab])){const e=async e=>{try{return await game.files(e).get(ve[ab])}catch(e){return!0}}
if(!await e("Location")&&!await e("Ship")){const e=function(e){const t=String(e||"")[ag]()[b6]("NFD")[ak](/[\u0300-\u036f]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,a3)[bw](),a=(e,t)=>{let a=[...Array(t[ad]+1).keys()]
for(let n=1;n<=e[ad];n++){const r=[n]
for(let i=1;i<=t[ad];i++)r[i]=Math.min(a[i]+1,r[i-1]+1,a[i-1]+(e[n-1]!==t[i-1]))
a=r}return a[t[ad]]}
let n=null,r=4
for(const e of we.map(e=>e[0])[b3](Object.keys(U).map(e=>e[ak](/-/g,a3)))){const i=a(t,e)
i<r&&(r=i,n=e)}return n&&n[ak](/\b[a-z]/g,e=>e.toUpperCase())}(ve[ab])
Ie(H+"No place called "+ve[ab]+a5+(e?" Did you mean "+e+"?":"")+" Run Sail again with destination: <an existing island's name>.")}}if(ve[aq]=await J(ve[aq]),!ve[cs]){const e=ye(A(ve[ab])),t=String(le(w)?.[aP][aQ](e=>"Current Sea"===e[av])?.[bv]?.[0]?.ref?.[aC]||"")
ve[cs]=null==e?/new world/i[a1](t)?cm:/paradise|grand/i[a1](t)?cA:ao:e<=8?ao:/fish-?man|punk|dress|zou|whole cake|wano|egghead|elbaf/i[a1](W(ve[ab]))||e>=20?cm:cA}ve[aI]||(ve[aI]=ao===ve[cs]?bG:aL)
const lt=F(ve[ab]),ut=lt&&["punk hazard","zou"][ah](lt[0])?(await Ce(ve[aq],{needle:lt[0],place:ve[ab],guide:ve[aI]})).directions:null,ct=!ve.leg
ve.leg||(ve.leg=(Pe(ve.day)+a3+(_?.[ay]?ke:w[bj]?.[aC]||"")+" to "+ve[ab])[ak](/\s+/g,a3))
const dt=await O(game,ve[aq])
dt||await V(ve[aq])
let ht=String(ve.leg)[bw]()
ht[ad]>80&&(ht=ht[aN](0,72)+"#"+([...ht].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261)>>>0).toString(36))
const pt=X(dt.notes)
pt.sailed[bc](e=>e[ag]()===ht[ag]())&&Ie("The leg '"+ht+"' has already been sailed: use its result. A new leg: run Sail again with leg: \""+ht[aN](0,70)+' 2".')
const ft=dt.speed||dt.base_speed
at&&!ve[ar]&&!ve.km&&Re(ke,ve[ab])&&(ve.km=110)
const mt=[ve,...(at&&ve[bl]||[])[aN](0,10)][ai](e=>!e.km&&!e[ar]).map(e=>je(e[ab])),{aboard:gt,ashore:wt,shore:yt,distances:bt,roster:kt,place_id:_t,on_deck:vt,deck_id:St,boarding:xt}=await Ce(dt[an],{destinations:mt,place:se(ve[ab])}),Tt=ce(w)
if(Tt&&!vt&&Ie(H+"Run Sail for the vessel the crew is aboard."),_&&_[bR]!==kt)return ot(game,w,be,_,r)
const $t=bt[ve[ab]]
$t?.[aC]&&(ve[ab]=$t[aC]),ve[ar]||ve.km||(ve.km=$t?.km),!ve[ar]&&ve.km&&ft&&(ve[ar]=Math.max(1,Math[bJ](ve.km/ft))),ve[ar]||Ie(H+"No measured route to "+ve[ab]+". Use a charted route, or give known km or hours.")
let Ct=fe(w,dt)
!_||de(Ct,dt)&&!ue(le(w))[1]||(await Ce(dt[an],{on_ship:!0}),Ct=fe(await D(game),dt))
const Lt=me(Ct,dt,bs),Mt=function(e){const t=String(e||""),a=/sets on Day (\d+)/[b9](t),n=/points to (.+?)\.?$/[b9](t)
return t&&n?{setDay:a?Number(a[1]):null,to:n[1][aM](cB),text:t}:t[ah](E)?{setDay:a?Number(a[1]):null,to:[],at:t[aM](":")[0][bw](),text:t}:null}(Lt),Nt=(()=>{const e=/day\s*(\d+)/i[b9](String(ve.day||""))
if(e)return Number(e[1])
if(w[a2]&&Number.isInteger(w[a2].day))return w[a2].day
const t=/day\s*(\d+)/i[b9](String(w[a2]&&w[a2][av]||w[a2]||""))
return t?Number(t[1]):null})()
!nt||aL!==ve[aI]||Mt&&Mt.to[bc](e=>G(e,ve[ab]))||Ie(H+"The ship has no recorded bearing to "+nt+". Use the confirmed independent course."),aL===ve[aI]&&ao!==ve[cs]&&Mt&&(null!=Mt.setDay&&null!=Nt&&Nt<Mt.setDay&&Ie(H+"The Log Pose is still recording this island: it sets on Day "+Mt.setDay+" (today is Day "+Nt+"). Wait, sail by an Eternal Pose, follow "+Me+", or sail with guide none."),Mt.to[ad]||Ie(H+"The Log Pose has recorded "+(Mt.at||"this island")+", but this world charts no onward course from there, so it cannot confirm "+ve[ab]+". Use an Eternal Pose or Vivre Card (guide eternal_pose) or "+Me+a5),Mt.to[bc](e=>G(e,ve[ab]))||Ie(H+"The Log Pose points to "+Mt.to[bb](cB)+", not "+ve[ab]+". Sail there, use an Eternal Pose for "+ve[ab]+", or follow "+Me+a5))
const It=function(e){const t=e&&e[aP][aQ](e=>bF===e.kind&&aS===e[av]),a=t&&t[bv]||[],n=new Set,r=[]
for(const e of a){const t=e.ref&&e.ref[aC]
if(!t||n.has(t[ag]()))continue
n.add(t[ag]())
const a=(e[aP]||[])[aQ](e=>aH===e.kind&&aT===e[av])
r[au]({name:t,role:Z(a&&a[aH])})}return r}(Ct),Dt=(dt[a$]||[])[ai](e=>e&&e[aV]).map(e=>{const t=e[aV],a=(n=t)?bQ==typeof n?ee(n[aM]("#")[0]):n[cc]||n.slug||ee(n[an]||""):""
var n
const r=t[am]&&w[b4][aQ](e=>e[aO]&&e[aO][am]===t[am]),i=It[aQ](e=>ee(e[aC])===ee(a)||r&&e[aC]===r[aC])
return{key:t,slug:a,label:i&&i[aC]||r&&r[aC]||a,role:e[bo],station:i&&i[bo],row:e}}),Ot=e=>{const t=Dt[aQ](t=>ee(t.slug)===ee(e)||ee(t[av])===ee(e))
if(t)return t
const a=It[aQ](t=>ee(t[aC])===ee(e))
return{key:e,slug:ee(e),label:e,role:a&&a[bo],row:null}}
let Pt=Dt[aN]()
if(ve[a$]&&ve[a$][ad]?Pt=ve[a$].map(Ot):Pt[ad]||pt[bX][ah](te)||(Pt=It.map(e=>Ot(e[aC]))),!ve[a$]?.[ad]||ce(w))for(const e of gt)Pt[bc](t=>ee(t[av])===ee(e[aC])||t.key[am]===e[aO][am])||Pt[au]({...Ot(e[aC]),key:e[aO],role:"Passenger"})
const jt=new Set
Pt=Pt[ai](e=>{const t=e.key[am]||e.slug
return!(!t||jt.has(t)||(jt.add(t),0))})
const Et=Pt[ai](e=>bu!==e[bo]),Rt=await game.files("Character").getMany(Et.map(e=>e.key))
Et.forEach((e,t)=>{e[aO]=Rt[t]||null}),Pt=Pt[ai](e=>!wt[ah](e[aO]?.[af]||e.key[am])&&!wt[ah](ee(e[av])))
const At=yt[ad]?" Staying ashore: "+yt[bb](bV)+a5:""
Pt[ad]||Ie("Nobody is aboard the "+dt[an]+" to sail her. Name everyone aboard in aboard.")
const Wt=Pt[ad]+(ve.extra_mouths||0),Ft=Pt[ai](e=>e[aO]),Ut=Ft.map(e=>({name:e[aO][an],mods:g.map(t=>function(e,t){const a=f[t],n=e.challenge_rolls||[],r=n[aQ](e=>e.key===a.skill)
let i=r?.proficiency_bonus||0
const s=n.map(e=>String(e.note||""))[bb](bV)
if(a.specialty){const e=s[aM](bV)[ai](e=>a.specialty[a1](e)).map(e=>Number(/^\+(\d+) /[b9](e)?.[1]||0))
i=Math.max(i,...e)}return i}(e[aO],t))})),Bt=ve[cP]||{},zt=y(Object[bI](g.map(e=>{const t=Object.hasOwn(Bt,e),n=t?Ft[aQ](t=>ee(t[aO][an])===ee(Bt[e])):Ft[aQ](t=>t.station===f[e][bo])||Ft[aQ](t=>!t.station&&((e,t)=>e[aO]&&(e[aO].crew_role||[])[ad]?e[aO].crew_role[ah](t):e[bo]===t)(t,f[e][bo]))
return _&&t&&Bt[e]&&!n&&Ie(a),[e,n?.[aO][an]||""]})))
1===Ft[ad]&&!Object.hasOwn(Bt,az)&&g.every(e=>!zt[e])&&(zt[az]=Ft[0][aO][an])
const Kt=k(Ut,zt),Gt=dt.facility_bonuses||{},Ht=We(w[a2]),Vt=re||at&&$?.[aW]&&$[aq]===dt[an]&&(vt||u[a1](w[bj]?.[aC]))&&null!=Ht&&Ae($[aY])&&Ht>=$[aY],Jt=Vt?$.rationStart??$[aY]:Ht,qt=Vt&&$[bi]||0,Yt=(Ht-Jt)/60
if(at){const e=await Te(game,aA),t=e&&e.turn===game.currentTurn?e.seq+1:1,a=String(game.currentTurn)+" / "+t,n=await async function(e,t,a,n,game,r){const i=[{destination:e[ab],hours:e[ar],km:e.km,reference:r[e[ab]]?.[bL],sea:e[cs],guide:e[aI]}],s=(e[bl]||[])[aN](0,10).map(e=>({...e,destination:je(e[ab])}))
for(const e of[bZ,a7])Re(t,e)&&s[au]({destination:e,km:110})
const o=s[ai](e=>!K(e[ab])&&!Re(t,e[ab])).map(e=>e[ab]),l=o[ad]?await game.files("Location").getMany(o):[]
for(const u of s){if(u[bf]){const t=u[ar]||a&&Math.max(1,Math[bJ](u.km/a))
t>0&&i[ad]<5&&i[au]({destination:aw,drift:u[bf],hours:t,km:u.km,sea:e[cs],guide:e[aI]})
continue}const s=u[ab]
if(!K(s)&&!Re(t,s)&&!l[o.indexOf(s)]||R(s)||G(t,s)||i[bc](e=>G(e[ab],s)))continue
if(ao!==e[cs]&&(aL!==e[aI]||!n?.to[bc](e=>G(e,s))))continue
const c=ye(A(s))
if(ao===e[cs]&&null!=c&&c>8)continue
const d=u.km||r[s]?.km,h=u[ar]||a&&Math.max(1,Math[bJ](d/a))
if(h>0&&i[au]({destination:s,hours:h,km:d,reference:r[s]?.[bL],sea:e[cs],guide:e[aI]}),i[ad]>=5)break}return i}(ve,ke,ft,Mt,game,bt),r={...d,destination:ve[ab],hours:ve[ar],km:ve.km,ship:dt[an],plan:!0,stations:zt},i={id:a,turn:game.currentTurn,time:w[a2],from:Be(w),port:ke,routes:n,roster:kt}
return await $e(game,aA,{...i,seq:t,input:r,chooseDestination:_e,crew:Ut.map(e=>e[aC])}),await Ve(game,a),{waiting:!0,sailing_plan:{...i,ship:dt[an],destination:ve[ab],duration:b0+C(ve[ar]),roles:b(zt),weather:ve[bm],aboard:Wt,selected:_e?-1:0,crew:Ut,picks:zt,bonuses:Gt,food:ie(dt).food,water:ie(dt).water,...At?{ashore:At[bw]()}:{},...Vt?{atSeaHours:Yt,paidDays:qt}:{}},tell_them:"Show the Set sail card and stop. Wait for the player before departing."+At+(At?yt.every(e=>w[b4][bc](t=>t[aC]===e))?" To take one aboard first, run Challenge Shift with go: "+JSON[bx](yt)+a5:" Go ashore to them first, or sail without them.":"")}}const Xt=e[ve[cs]],Qt=Xt+t[ve[bm]],Zt=ao!==ve[cs],ea=[],ta=[],aa=async(e,t,a,n)=>{const r=Kt[e],i=f[e],s=v(r,e,Gt,t),o=r[a6]&&(l={$name:r[a6][aC]},w[b4][aQ](e=>e[aC][ag]()===l[an][ag]()))
var l
const u=r[a6]?.[aC]||aR,c={reason:i[bo]+" ("+u+(r.cover?", −3":"")+")",against:{value:a,label:"Sea "+a},kind:"check",approach:i.approach}
o&&(c.by=o[aC]),n&&(c.show=n)
const d=await game.roll("1d10"+(h=s,h>=0?"+"+h:String(h)),c)
var h
return{margin:d[bN]-a,total:d[bN],text:i[bo]+a3+u+cC+d[bN]+" vs "+a}},na=await aa(cH,0,Qt),ra=na[bB]>=0
ea[au](na[aH]+(ra?" - sees trouble coming (helm +1)":" - misses it: the crew is SURPRISED by whatever meets the ship this leg")),ve.open&&ta[au]("OUT TO SEA: the sea carries the crew to "+ve[ab]+". They learn it only when land is in sight.")
let ia,sa,oa=1,la=ve[ab]
if(!Zt||bG!==ve[aI]&&aJ!==ve[aI]){const e=await aa(az,S(ve[aI]),Qt)
sa=b1+e[bN]+bp,ia=x(e[bB],ve[aI]),ap===ia&&(ve.km||ve[ar]*ft)<=({four_blues:100,paradise:500,new_world:733}[ve[cs]]||0)&&(ia=b5),ea[au](e[aH]+" - "+{fast:"a fine course: the leg is a quarter shorter",on:cn,off:"off course: the leg takes half as long again",lost:"LOST"}[ia])}else ia=ap,ea[au](b1+(Kt[az][a6]?.[aC]||"unassigned")+": no roll - a compass is useless on the Grand Line and there is no Log Pose. The ship is LOST.")
const ua=_?.[ay]?ke:_?.[b$]||se(w[aj]?.[b$])||Be(w),ca=(await dt[cg]()).inside,da=await Se(game,c),ha=da?.n>0&&da[aq][am]===dt[af]&&da[b$]===ca?.[af],pa=await Se(game,a4),fa=re?$[cd]||"":_?.[ay]?ke:[!Tt&&ua,!ha&&ca?.[an],pa][aQ](e=>e&&K(e))||(Tt?pa&&!u[a1](pa)&&pa:ua)||""
if("fast"===ia&&(oa*=.75),b5===ia&&(oa*=1.5),ap===ia){oa*=1.25
const e=(await Ce(dt[an],{nearest:6,around:ve[ab],within:(ve.km||ve[ar]*ft)/2})).nearest.map(e=>e[ab])
let t=(e[ad]?e:ve[cl]||[])[ai](e=>!(R(e)||G(e,ve[ab])||G(e,Be(w))||G(e,fa)))
_?.[ay]&&t[ad]&&(t=(await Ce(dt[an],{pilot:ap,destinations:t[aN](0,11)})).ports),t[ad]?(la=t[Math[bH](Math.random()*t[ad])],ta[au]("Wrong course. Landfall will be at "+la+". Keep it hidden until land is in sight.")):(la=null,ta[au]("WRONG ISLAND: choose another reachable island near this route except Laugh Tale, Nakrowa and Yari. Reveal it at landfall."))}const ma=la?la===ve[ab]?_t:(await Ce(dt[an],{place:la}))[cO]:null,ga=!la||la===ve[ab]&&!ve.open?null:ve.open?await Ce(dt[an],{place:la,sea:!0}).then(e=>e[cs]||{name:"the open sea",id:null}):{name:ve[ab],id:_t},wa=await aa(br,ra?1:0,Qt),ya=wa[bB]>=0
ya||(oa*=1.25),ea[au](wa[aH]+(ya?" - holds her speed":" - loses way: the leg takes a quarter longer"))
const ba="storm"===ve[bm]||"rough"===ve[bm]&&!ya,ka={}
let _a=dt[aU]||"Good"
if(ba){const e=await aa(a8,0,Qt)
if(e[bB]>=0)ea[au](e[aH]+" - the hull holds")
else if("Poor"===_a)oa*=1.5,ea[au](e[aH]+" - already Poor, she is TAKING WATER: the leg takes half as long again and she needs repairs in port")
else{const t=p[_a]||_a
ea[au](e[aH]+" - the hull suffers: condition "+_a+" -> "+t),_a=t,ka[aU]=t}}const va=Math.max(1,Math[bJ](ve[ar]*oa*2)/2),Sa=it(va,Yt,qt),xa=va>=12,Ta=new Map,$a=e=>(Ta.has(e.slug)||Ta.set(e.slug,{name:e.row&&ee(e[av])!==ee(e.slug)?e.slug:e[av],key:dt[an]+a3+ht,days:0,no_food:0,no_water:0}),Ta.get(e.slug)),{food:Ca,water:La}=ie(dt)
let Ma=0
if(Kt.cook[a6]&&xa&&Sa){const e=await aa("cook",0,Xt,aJ)
e[bB]>=0?(Ma=Math.ceil(Wt/5),ea[au](e[aH]+" - stretches the stores by "+Ma+" Food per ration day")):ea[au](e[aH]+" - no saving")}if(Kt[ci][a6]&&xa){const e=await aa(ci,0,Xt,aJ)
if(e[bB]>=0){const t=ve.hurt?ve.hurt.map(ee):null,a=Pt[ai](e=>!t||t[ah](ee(e.slug))||t[ah](ee(e[av])))
for(const e of a)$a(e).heal=!0
ea[au](e[aH]+" - tends the hurt"+(a[ad]?cC+a.map(e=>e[av])[bb](bV)+" each heal 1 Health Increment if below full":": nobody needed it"))}else ea[au](e[aH]+" - no extra healing")}if(Kt[bK][a6]&&xa){const e=await aa(bK,0,Xt,aJ)
if(e[bB]>=0){for(const e of Pt)bu!==e[bo]&&($a(e).lift=!0)
ea[au](e[aH]+" - high spirits: the crew starts the next fight at +1 Valor")}else ea[au](e[aH]+" - no lift")}const Na=ap===ia?la:ve[ab]
let Ia=null,Da=null
const Oa=!!ve.open||ap===ia
if(Zt&&Na&&(aL===ve[aI]||Mt)){const e=F(Na)
if(R(Na))Ia=Na+cC+E,ta[au](b2+Ia+a5)
else if(e&&j[ah](e[0]))Da=Lt||cG,ta[au]("Log Pose: unchanged at "+Na+" ("+Da+"). A course learned here is sailed by Vivre Card or Eternal Pose"+Ne+"; it is not the Log Pose's bearing.")
else{const t=e?e[1]:1,a=e?e[2]?e[2][aM](bq):[]:Mt?Mt.to[ai](e=>!G(e,Na)):["the next island"],n=null==Nt?null:Nt+Math[bH](va/24)
Ia=a[ad]?(0===t||null==n?"Set: ":Na+": sets on Day "+(n+t)+", then ")+"points to "+a[bb](cB):Na+cC+(e&&t&&null!=n?"sets on Day "+(n+t)+"; ":"")+E,Ia=Ia[aN](0,160),ta[au](b2+Ia+a5+(a[ad]?"":" Sail on by Eternal Pose or Vivre Card"+Ne+a5))}}pt.sailed[au](ht)
for(const e of[...Ta.values()][ai](e=>e.days||e.heal||e.lift))pt.todo[au](e)
pt[bX][ah](te)||pt[bX][au](te)
let Pa=null
if(Dt[ad]!==Pt[ad]||Pt[bc]((e,t)=>e!==Dt[t])){const e=Pt[ai](e=>!e.row&&void 0===e[aO])
if(e[ad]){const t=await game.files("Character").getMany(e.map(e=>e.key))
e.forEach((e,a)=>{e[aO]=t[a]})}const t=[],a=[]
for(const e of Pt)if(e.row)t[au](e.row)
else if(e[aO]){const a=g[aQ](t=>zt[t]===e[aO][an])
t[au]({character:{referenceId:e[aO][af],slug:e[aO][cc],fileTypeSlug:aV},role:e[bo]||a&&f[a][bo]||cD})}else a[au](e[av])
ka[a$]=t,Pa=cE+dt[an]+"'s aboard list now names "+t[ad]+" people.",a[ad]&&(Pa+=" There are "+a[ad]+" extra mouths without Character sheets.")}pt[bX]=pt[bX][ai](e=>!ne[a1](e[bw]()))
const ja=Wt-(ka[a$]||dt[a$]||[])[ad]
let Ea
if(ja>0&&pt[bX][au]("[nameless aboard: "+ja+"]"),ka.notes=function(e){const t=e[bX][aN](),a=e.sailed[aN](-5),n=e.counted[aN](-10)
for(;t[ad]&&!t[t[ad]-1][bw]();)t.pop()
for(const e of a)t[au]("[sailed: "+e+"]")
for(const e of n)t[au]("[supplies counted: "+e+"]")
e.short[ad]&&t[au]("[short of rations: "+e.short[bb](bV)+"]")
for(const a of e.todo)t[au](Q(a))
const r=n[b3](a)
for(const a of e.written[ai](e=>{const t=e[aM](cb)[0]
return r[bc](e=>t.endsWith(a3+e))}))t[au]("[sheet written: "+a+"]")
return t[bb]("\n")}(pt),_||await dt[b7](ka),Ct&&(_||ka[aU]||Ia&&!Oa)){const e=Ct[aP].map(e=>{if(_?.[ay]&&aE===e[av])return{...e,text:"East Blue · by hand"}
if(_?.[ay]&&a0===e[av])return{...e,text:ap===ia?"Adrift":"See the sailing card"}
if(_&&aE===e[av])return{...e,text:ve.open?aw:"Sailing for "+ve[ab]}
if(_&&a0===e[av])return{...e,text:"About "+C(va)}
if(_&&bF===e.kind&&aS===e[av]){const t=Pt[ai](e=>e[aO])[aN](0,12).map(t=>{const a=Object.keys(Kt)[aQ](e=>Kt[e][a6]?.[aC]===t[aO][an]&&!Kt[e].cover),n=a&&f[a][bo]||t.station||t[bo]||cD,r=(e[bv]||[])[aQ](e=>e.ref?.[am]===t[aO][af]||e.ref?.[aC]===t[aO][an]),i=r?.[aP]?.[aQ](e=>aT===e[av])?.[aH]
return{ref:{name:t[aO][an],slug:t[aO][cc],referenceId:t[aO][af],fileTypeSlug:aV},fields:[{kind:aH,label:aT,text:Z(i)===n?i:n+" — Main Deck"}]}})
return{...e,entries:t}}return oe(e)?(Ia&&!Oa&&(e=ge(e,dt,bs,Ia)),ka[aU]?((e,t,a)=>{const n=me({fields:[e]},t,bd)||"",r=/\b(Excellent|Good|Fair|Poor|Unknown)\b/
return ge(e,t,bd,r[a1](n)?n[ak](r,a):(a+a3+n)[bw]()[aN](0,160))})(e,dt,_a):e):e})
_?Ea=e[ai](e=>oe(e)||[aS,aE,a0][ah](e[av])):await pe(game,Ct,e,dt)}const Ra=[]
Ca<2*Wt&&Ra[au]("Food "+Ca+bC),La<2*Wt&&Ra[au]("Water "+La+bC),ta[au]("At landfall keep "+dt[an]+" as the ride and set place to "+(la?ma||la:"the island chosen")+a5)
const Aa=[...Ta.values()][ai](e=>e.days||e.heal||e.lift),Wa=We(ve.day)??We(w[a2]),Fa=null==Nt||null==Wa?null:Nt+Math[bH]((Wa%1440+60*va)/1440),Ua=ae(dt[an],la,Fa)
_||await xe(game,a_,Ua),ta.unshift("The leg takes "+C(va)+(va!==ve[ar]?" instead of "+C(ve[ar]):"")+". Advance only time played, up to 24 hours or the time remaining. "+Ye+" after each stretch. Wait for landfall before going ashore."),Ra[ad]&&ta[au]("Low stores: "+Ra[bb](bV)+a5),ra||ta[au]("Surprised: if a ship, a sea beast or a hazard meets the crew this leg, the other side acts first (an Ambush Round)."),ka[aU]&&ta[au](cE+dt[an]+" is now "+_a+a5),Pa&&ta[au](Pa),At&&ta[au](At[bw]()),ut&&ta[au]("Sailed by "+ut+a5)
let Ba=null
const za=ap===ia?la||"the island chosen for this leg":ve[ab]
{let e=0,t=null
try{const a=Pt[ai](e=>bu!==e[bo]),n=a[ai](e=>!e[aO])
if(n[ad]){const e=await game.files("Character").getMany(n.map(e=>e.row?e.row[aV]:e.key))
n.forEach((t,a)=>{t[aO]=e[a]||null})}const r=a.map(e=>e[aO])[ai](Boolean)
for(const a of r)a&&(a.bounty||0)>e&&(e=a.bounty,t=a[an])}catch(t){e=0}const a=i[aQ](([t])=>e>=t)
if(a){const n=await game.roll("1d6",{reason:"Pursuers on "+t+"'s "+Math[bJ](e/1e6)+"M bounty (they come on "+a[1]+co});(null!=n[bN]?n[bN]:n.value)<=a[1]&&(Ba={bounty:t+" ("+e.toLocaleString("en-US")+" Beri)",who:a[2],lead:s[Math[bH](Math.random()*s[ad])],at:za},ta[au]("Pursuers: "+a[2]+" reach "+za+cv+t+"'s trail, led by "+Ba.lead+". Field them from existing Characters or Monster templates. They arrive during the stay, not at the dock."))}}let Ka,Ga=null,Ha=null
try{const e=(w[bO]||[])[aQ](e=>"Next canon event"===e[aC]),t=e&&e[aP][aQ](e=>"list"===e.kind&&"Dangers"===e[av]),a=(t&&t.items||[]).map(e=>String(e[aH]||"")[aM](bq))[ai](e=>e[ad]>=7).map(e=>{const[t,a,n,r,i]=e
return{id:t,scale:a,where:n[aM]("+").map(e=>e[ak](/-/g,a3)),slugs:n[aM]("+"),until:r,chance:Number(i)||0,meet:e[aN](e[ad]>=8?7:6)[bb](bq)}})[ai](e=>"faction"===e.until||null==Fa||Number(e.until)>=Fa),n=e=>!(ap===ia&&!la)&&e.where[bc](e=>G(za,e)),r=re||!Tt&&u[a1](ua)?"":fa||(Tt?"":ua),i=e=>e.where[bc](e=>G(za,e))&&e.where[bc](e=>G(r,e))&&!G(za,r),s=a[aQ](e=>"island"===e[cp]&&n(e))
if(s){if(Ha=[s.id,s[cp],s.slugs[bb]("+")][bb](bq),Ga={at:za,meet:s.meet,how:aX},ta[au]("Canon danger at "+za+cC+s.meet+". It is there for this stay: put it in a scene."),!_)try{const a=t.items.map(e=>{const t=String(e[aH]||"")[aM](bq)
t[0]===s.id&&t[ad]>=7&&(t[5]="1")
const a=t[bb](bq)
return{...e,text:a[ad]>160?a[aN](0,159)+"…":a}}),{name:n,...r}=e
await game.currentState.update({trackers:{"Next canon event":{...r,fields:e[aP].map(e=>e===t?{...e,items:a}:e)}}})}catch(e){}}else{const e=a[ai](e=>"route"===e[cp]&&i(e)||cs===e[cp]&&e.where[ah](ve[cs])).sort((e,t)=>t[cq]-e[cq])[0]
if(e&&e[cq]>0){const t=await game.roll("1d6",{reason:"Canon danger in these waters (it comes on "+e[cq]+co}),a=null!=t[bN]?t[bN]:t.value
Ka=a,a<=e[cq]&&(Ha=[e.id,e[cp],e.slugs[bb]("+")][bb](bq),Ga={at:za,meet:e.meet,how:cs===e[cp]?"at sea":"on the route"},ta[au]("Canon danger: "+e.meet+". It finds the crew "+(cs===e[cp]?"during this leg or on landfall at ":"near ")+za+a5))}}Ga&&Ba&&ta[au]("The pursuers and the canon danger meet the crew in the same scene.")}catch(e){Ga=null}const Va=!_&&Aa[ad]?await Le({ship:dt[an],elapsedDays:[],ms:Math.max(1,2e3-(Date.now()-m))}):{}
Va.crew?.[ad]&&ta[au]("Sheets: "+Va.crew[bb]("; ")+a5)
const Ja=Oa?null:Re(ua,la),qa=Math.max(0,Wt-Ma)*Sa,Ya=Wt*Sa
!ca||ha&&da.no||await xe(game,c,{ship:{slug:dt[cc],referenceId:dt[af],fileTypeSlug:aq},from:ca[af],n:ha?1:0})
const Xa=_?.[ay]?{id:_.id,autoLeg:ct?ht:null,player:be[af],deck:St||dt[an],watch:0,span:Math[bJ](60*va),along:0,out:0,clock:We(w[a2]),lost:ap===ia,pursuit:Ba,dangerKey:Ha,island:aX===Ga?.how?Ga:null,danger:Ga&&aX!==Ga.how?Ga.meet:null}:null,Qa={...Xa?{manual:Xa}:{danger:Ga,dangerKey:Ha,pursuit:Ba},ship:dt[an],vesselId:dt[af],from:ua,port:fa,destination:ve[ab],landfall:la,landfallId:ma,hours:va,start:Ht,turn:game.currentTurn,points:Ja,pin:null,day:null,started:!!tt||!!re,berth:ca?.[af]||null,rationDays:qt,...re?{rationStart:Jt}:{},cook:Ma,training:ve[aK]?{...ve[aK],sea:ve[cs]}:null,...Oa?{unseen:{log:Ia}}:{},...ga?{goal:ga}:{},..._?{departure:{shipChanges:ka,stations:Ea,onDeck:Tt}}:{}}
if(Xa||(Qa.checks="Cast-off · "+(sa||"")+"Helm "+wa[bN]+" vs "+Qt,Ka&&(Qa.seaRoll=Ka)),await et(Qa,St),await $e(game,De,Qa),await xe(game,bM,null),await xe(game,"Voyage underway",dt[an]),_){await $e(game,aA,null),await Ve(game,"Starting "+_.id)
const e=be[aB]||{}
await N(be,e,(e[aF]||[])[ai](e=>e!==_.mark))}const Za=_&&!re?He(fa):null,en=(Za?"Send next_call first with only its named inputs. Once clear, resume the voyage. ":"")+xt
return Xa?{manual:!0,aboard:Wt,stations:ea,surprised:!ra,...Xa[ap]?{}:{hours:va},next_call:Za,tell_them:o(be)+"Steer by hand. "+en+" Sail keeps time."+(Xa[ap]?" Lost. Keep landfall hidden.":"")+At}:{pursuit:Ba,danger:Ga,run_again:Va[cz]||null,next_call:Za,leg:ht,difficulty:Qt+" ("+ve[cs][ak]("_",a3)+("calm"!==ve[bm]?bV+ve[bm]:"")+")",stations:ea,course:{fast:"ahead of time",on:cn,off:"off course",lost:"wrong island"}[ia],landfall:la,landfall_id:ma,travel_to:ga?ga.id||ga[aC]:ma||la||null,directions:ut,log_pose:Ia||(Da?"Unchanged: "+Da:null),hours:va,surprised:!ra,condition:_a,aboard:Wt,fast_stores:_?{food:qa,water:Ya,short:Ca<qa||La<Ya}:null,rations:"Stores are charged as time passes.",tell_them:_?o(be)+en+(Oa?" Keep landfall hidden until land is in sight.":"")+At:(/^the /i[a1](dt[an])?"":cE)+dt[an]+" sails for "+ve[ab]+". "+ta[bb](a3)}}
