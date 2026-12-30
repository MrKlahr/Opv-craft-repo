// $craft {"referenceId":"27e0038f-796d-5a25-91c3-10f5ff6f3812","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="destination",ac="landfall",ad="length",af="$referenceId",ag="toLowerCase",ah="includes",ai="travel",aj="filter",ak="replace",al="tell_them",am="referenceId",ao="$name",ap="four_blues",aq="Sail plan",ar="hours",au="lost",av="ship",aw="label",ax="push",ay="Out to sea",az="departure",aA="manual",aB="name",aC="navigator",aD="scene_state",aE="rounded-2xl border border-amber-400/50 p-3",aF="Course & Destination",aG="card_marks",aH="startsWith",aI="text",aJ="guide",aK="weather",aL="none",aM="training",aN="log_pose",aO="find",aP="split",aQ="slice",aR="file",aS="fields",aT="Unassigned",aU="Crew & Stations",aV="Role & Station",aW="condition",aX="character",aY="time",aZ="started",a$="on the island",a_="test",a0="start",a1="sailing_plan",a2="routes",a3="aboard",a4="Landfall due",a5="Voyage & ETA",a6="entries",a7=".",a8="trackers",a9=" ",bb="Known place",bc="member",bd="Shell Town",bf="shipwright",bg="drift",bh="font-serif font-bold",bi="some",bj="local_guide",bk="join",bl="Condition",bm="secondary",bn="rationDays",bo="place",bp="stopped",bq="courses",br="location",bs="role",bu=" · ",bv="|",bw="helmsman",bx="Log Pose",bz="Prisoner",bA="trim",bB="stringify",bC="sail:",bD="points",bE="margin",bF=" (under 2 days)",bG="fileTypeSlug",bH="LIMIT_EXCEEDED",bI="records",bJ="compass",bK="floor",bL="fromEntries",bM="round",bN="musician",bO="passage",bP="reference",bQ="Pending berth",bR="total",bS="eternal_pose",bT="string",bU="roster",bV="Button",bW="status",bX="cast_off",bY="Valor combat",bZ=", ",b$="other",b_="input",b0="landfallId",b1="Goa Kingdom",b2="from",b3="panel",b4="Estimated ",b5="confirmed_course",b6="Navigator ",b7="Log Pose: ",b8="concat",b9="people",cb="off",cc="normalize",cd="update",cf="dressrosa",cg="exec",ch=" | ",ci="$slug",cj="port",ck="relations",cl="goal",cm="doctor",cn="Where now",co="nearby",cp="new_world",cq="on course",cr=" or less)",cs="scale",cu="chance",cv="fish-man",cw="sea",cx="Set sail",cy=" on ",cz="Cast off",cA="Forecast",cB="passage:",cC="run_again",cD="paradise",cE=" or ",cF=": ",cG="Deckhand",cH="The ",cI="On Ship",cJ="Not set",cK="lookout",cL="#14282a",cM="#f2cd7a",cN="#f1e6cf",cO="text-sm",cP="options",cQ="default",cR="progress",cS="place_id",cT="stations"
const e={four_blues:6,paradise:8,new_world:10},t={calm:0,rough:2,storm:4},a="The crew has changed. Ask for a new Set sail card.",n=" Sail with plan true",r="The crew has changed. Run"+n+".",i=[[3e8,4,"a Vice Admiral's task force, or hunters of a Warlord's class"],[1e8,3,"a Marine Rear Admiral's squadron, or a famous bounty-hunter crew"],[5e7,2,"a Marine captain's warship, or a bounty-hunter crew"],[1e7,1,"bounty hunters working alone"]],s=["a wanted poster recognised at the last port","a Den Den Mushi report from a ship that passed them","a dock hand who sold their heading","the paper's story of their last fight","a Marine lookout who logged their sails","an informant paid in the last town"],o=e=>e?.[ao]?e[ao]+" is the player. Omit every **"+e[ao]+"** line. Only NPCs may speak. ":"",l=e=>Math[bK]((e+24-12)/24),u=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,c="Leaves port",d=["Sea","Battle Map","Ship"]
async function h(game,e,t,a){if(!e||br!==e[bG])return!1
if(a[bi](e=>e&&L(e)===L(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!d[ah](t.type)}catch(e){if(e&&bH===e.code)throw e
return!1}}const p={Excellent:"Good",Good:"Fair",Fair:"Poor",Poor:"Poor"},f={navigator:{role:"Navigator",skill:"knowledge",specialty:/navigat|weather/i,approach:"know"},helmsman:{role:"Helmsman",skill:"athletic",specialty:/helm|sailing|seamanship/i,approach:"agility"},lookout:{role:"Lookout",skill:"observation",specialty:null,approach:"notice",bonus:"observation"},shipwright:{role:"Shipwright",skill:"engineering",specialty:/shipwright|carpent/i,approach:"tinker",bonus:"damage_control"},cook:{role:"Cook",skill:"knowledge",specialty:/cook/i,approach:"wild"},doctor:{role:"Doctor",skill:"healing",specialty:null,approach:"tend",bonus:"healing"},musician:{role:"Musician",skill:"empathy",specialty:/music|perform|sing/i,approach:"perform"}},m=["cook","doctor","musician"],g=["navigator","helmsman","lookout","shipwright",...m],w=e=>new Set(e[b9][aj](e=>e.isPlayer).map(e=>ee(e[aB]))[b8]((e[a8][aO](e=>"Party"===e[aB])?.[aS]||[])[aj](e=>"Player faction"!==e[aw]).flatMap(e=>(e[a6]||[]).map(e=>ee(e.ref?.[aB])))[aj](Boolean)))
function y(e,t,a){const n={...e},r=new Set
t&&(n[t]=a,a&&r.add(ee(a)))
for(const e of g){const a=ee(n[e])
a&&e!==t&&(r.has(a)?n[e]="":r.add(a))}return n}const b=e=>g.map(t=>f[t][bs]+bu+(e[t]||aT))
function k(e,t){return Object[bL](g.map((a,n)=>{const r=e[aO](e=>e[aB]===t[a])
return[a,{member:r,cover:!r,proficiency:r?.mods[n]||0}]}))}const _=(e,t)=>t[f[e].bonus]||0,v=(e,t,a,n=0)=>e.proficiency+(e.cover?-3:0)+_(t,a)+n,S=e=>[bS,bj][ah](e)?2:aL===e?-2:0,x=(e,t)=>e>=5?"fast":e>=0?"on":e>=-4||[bS,bj][ah](t)?cb:au,T=e=>Math[bM](100*e)+"%",$=e=>(e>=0?"+":"")+e
function C(e){const t=Math[bM](2*e)/2
return t<48?t+" hours":Math[bM](t/24*10)/10+" days ("+t+" hours)"}function L(e){return String(e||"")[ag]()[cc]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-+|-+$/g,"")}const M="End the reply at the sailing card.",N=(e,t,a)=>e[cd]({scene_state:{...t,card_marks:a}}),I=game=>game.playerCharacter(),D=game=>game.currentState.get(),O=(game,e)=>game.files("Ship").get(e),j=[["reverse mountain",0,"Whisky Peak"],["twin capes",0,"Whisky Peak"],["whisky peak",1,"Little Garden"],["little garden",365,"Drum Island"],["drum",2,"Alabasta"],["alabasta",3,"Jaya"],["nanohana",3,"Jaya"],["alubarna",3,"Jaya"],["rainbase",3,"Jaya"],["yuba",3,"Jaya"],["jaya",1,"Skypiea"],["mock town",1,"Skypiea"],["skypiea",2,"Long Ring Long Land"],["angel island",2,"Long Ring Long Land"],["upper yard",2,"Long Ring Long Land"],["long ring",2,"Water 7"],["water 7",7,"Thriller Bark"],["thriller bark",1,"Sabaody Archipelago"],["sabaody",0,"Fish-Man Island"],["fish-man island",0,"Raijin Island|Risky Red Island|Mystoria Island"],["raijin island",null,null],["risky red island",null,null],["mystoria island",null,null],["punk hazard",1,"Dressrosa"],["dressrosa",2,null],["zou",null,null],["whole cake",2,"Wano Country"],["wano",3,"Egghead|Elbaf"]],P=["zou"],E="onward course not charted"
function R(e){const t=L(e)
return["laugh-tale","raftel","the-final-island"][ah](t)?"Laugh Tale":"nakrowa"===t?"Nakrowa":"yari"===t?"Yari":null}const A=e=>{if(null!=ye(e))return String(e||"")
const t=L(e),a=z(e)
return a&&a!==t?a[ak](/-/g,a9):String(e||"")},W=e=>A(e)[ag]()[ak]("cactus island","whisky peak")[ak](/dress[\s-]*rosa/g,cf)[ak](/fish[\s-]*man/g,cv),F=e=>{const t=W(e)
return j[aO](([e])=>t[ah](e))||null}
let U={}
async function B(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[cg](String(e&&e.content||""))
return U=t?JSON.parse(t[1]):{},U}const z=e=>{const t=(e=>String(e??"")[ag]()[cc]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""))(e)
return U[t]||t},V=e=>null!=ye(e)||!!F(e)||Object.values(U)[ah](z(e))
function K(e,t){if(z(e)&&z(e)===z(t))return!0
const a=F(e),n=F(t)
if(a||n)return!!a&&!!n&&a[0]===n[0]
const r=L(W(e)),i=L(W(t))
return!!r&&r===i}const G="Nothing was changed. ",H=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],J=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,q="Sheets due"
function Y(e){const t=/day\s*(\d+)/i[cg](String(e||""))
return t?"Day "+Number(t[1]):String(e||"")[bA]()}function X(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const a of String(e||"")[aP]("\n")){const e=a[bA]()
let n=/^\[sailed: (.*)\]$/[cg](e)
n?t.sailed[ax](n[1]):(n=/^\[supplies counted: (.*)\]$/[cg](e),n?t.counted[ax](Y(n[1])):(n=/^\[short of rations: (.*)\]$/[cg](e),n?t.short=n[1][aP](",").map(e=>e[bA]())[aj](Boolean):(n=/^\[sheet written: (.*)\]$/[cg](e),n?t.written[ax](n[1]):(n=J[cg](e),n?t.todo[ax]({key:n[1],name:n[2],days:Number(n[3]),no_food:Number(n[4]),no_water:Number(n[5]),heal:"1"===n[6],lift:"1"===n[7]}):t[b$][ax](a)))))}return t}const Q=e=>"[sheet to write: "+e.key+ch+e[aB]+ch+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bk](",")+"]"
function Z(e){const t=String(e||"")[aP](/\s[—–-]\s/)[0][bA]()[ag]()
return t&&(H[aO](e=>e[ag]()===t)||H[aO](e=>e[ag]()[aP](" / ")[ah](t)))||null}const ee=e=>String(e||"")[ag]()[ak](/['’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""),te="[aboard manifest reconciled]",ae=(e,t,a)=>e+bv+(t||"")+bv+(a??""),ne=/^\[nameless aboard: (\d+)\]$/,re={food:"Food",water:"Water",ammo:"Cannon Ammo"},ie=e=>{const t=e?.supplies||{},a={}
for(const e in re)a[e]=Math.max(0,Math[bK](t[e]||0))
return a},se=e=>{const t=String(e||"")[bA](),a=/#[0-9a-f]{6,}$/i[a_](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a_](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a_](t)?t[ak](/#[0-9a-f]+$/i,"")[aP]("-")[aj](Boolean).map(e=>e[0].toUpperCase()+e[aQ](1))[bk](a9):e},oe=e=>bI===e.kind&&"Vessel"===e[aw],le=e=>e[a8][aO](e=>cI===e[aB]),ue=e=>e?.[aS]?.[aO](oe)?.[a6]||[],ce=e=>[av,"ship-compartment"][ah](e[bo]?.[aR]?.[bG]),de=(e,t)=>{const a=ue(e)
return a[aO](e=>e.ref?.[am]===t[af])||a[aO](e=>!e.ref?.[am]&&[t[ao],t[ci]][bi](t=>String(t)[ag]()===String(e.ref?.[aB])[ag]()))},he=(e,t)=>e.map(e=>{const a=oe(e)&&(de({fields:[e]},t)||{fields:[{kind:aI,label:bl,text:t[aW]||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[aB]?a.ref:{fileTypeSlug:av,name:t[ao],referenceId:t[af]}}]}:e}),pe=(game,e,t,a)=>{const{name:n,...r}=e
return de(e,a)&&game.currentState.update({trackers:{"On Ship":{...r,fields:he(t,a)}}})},fe=(e,t)=>{const a=le(e)
return!a||!de(a,t)&&ue(a)[bi](e=>e.ref?.[aB])?null:a},me=(e,t,a)=>de(e,t)?.[aS]?.[aO](e=>e[aw]===a)?.[aI],ge=(e,t,a,n)=>{const r=de({fields:[e]},t),i=(e=[],t)=>e[bi](e=>e[aw]===a)?e:[...e,t]
return{...e,each:i(e.each,{kind:aI,label:a,text:cJ}),entries:(e[a6]||[]).map(e=>e!==r?e:{...e,fields:i(e[aS],{kind:aI,label:a}).map(e=>e[aw]===a?{...e,text:n}:e)})}},we=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],ye=e=>{const t=(e=>String(e||"")[ag]()[ak](/dress[\s-]*rosa/g,cf)[ak](/fish[\s-]*man/g,cv))(e),a=we[aO](([e])=>t[ah](e))
return a?a[1]:null},be="Script Memory",ke=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_e=async(game,e,t)=>{const a=await ke(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bB](n))}
async function ve(game,e,t,a){const n=await ke(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[cd]({[e]:r})}const Se=(game,e)=>_e(game,"marks",e),xe=(game,e,t)=>ve(game,"marks",e,t),Te=(game,e)=>_e(game,"jobs",e),$e=(game,e,t)=>ve(game,"jobs",e,t),Ce=(e,t)=>scripts.sailPlan({by:"sail",ship:e,...t}),Le=({ship:e,extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o})=>Ce(e||"",{at_sea:{extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o}}),Me="someone who knows the way (guide local_guide)",Ne=" (guide eternal_pose) or with a guide (guide local_guide)",Ie=e=>{throw new Error(e)},De="Sail voyage",Oe="Sail confirmation",je=[[.77,.35],[.774,.362],[.769,.378],[.765,.401],[.76,.419]],Pe=e=>/^shells? town$/i[a_](se(e))?bd:se(e)
async function Ee(game,e,t){const a=await(async(game,e)=>{const t=await(async(game,e)=>{const t=e[bo]?.[aR]
return ce(e)?av===t[bG]?t:(await game.files("Ship Compartment").get(t))?.ship:null})(game,e),a=t&&await game.files("Ship").get(t)
return a?.[ao]||""})(game,e)
return a?t&&a!==t?"":Pe(await Se(game,bb)):Pe(Be(e))}function Re(e,t){const a=e=>/^(?:dawn island|goa kingdom)$/i[a_](String(e)),n=e=>/^shells? town$/i[a_](String(e))
return a(e)&&n(t)?je:n(e)&&a(t)?[...je].reverse():null}const Ae=e=>Number.isSafeInteger(e)&&e>=0
function We(e){const t=e?.[aw]??e,a=bT==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cg](t)
if(!a)return null
let n=+a[2]
if(a[4]?!n||n>12:n>23)return null
a[4]&&(n=n%12+("pm"===a[4][ag]()?12:0))
const r=60*(24*+a[1]+n)+ +a[3]
return Ae(r)?r:null}const Fe="(sea|ocean|water|waters)",Ue="^(straight |head |heading |sail |sailing )?(out )?(to|into|onto"
function Be(e){return e[bo]?e[bo][aB]:e[ai]?e[ai][b2]:null}const ze=async(game,e,t)=>t[b2]===Be(e)||!e[ai]&&!!t[cj]&&t[cj]===await Ee(game,e,t[av]||t[b_][av]),Ve=e=>e[a8][aO](e=>"Sail confirmation"===e[aB]),Ke=e=>Ve(e)?.[aS][0]?.[aI],Ge=e=>"Run Next Canon Event with leaving true"+(e?" and island "+e:"")+a7,He=(game,e)=>game.currentState.update({trackers:{[Oe]:e?{hidden:!0,lasts:"game",fields:[{kind:aI,label:"Plan",text:e}]}:null}}),Je=(e,t)=>(e?.[aD]?.[aG]||[])[aO](e=>e[aH](bC+t+bv))
async function qe(game){const e=await Se(game,c)
if(!e||e.n>3||e.turn!==game.currentTurn)return!1
try{const t=await O(game,e[av]),a=t&&(await t[ck]()).inside
a&&a[af]===e[b2]&&await t.unlink(a)}catch(t){return await xe(game,c,{...e,n:4,no:1}),!1}return await xe(game,c,null),!0}const Ye="Run Sail with progress true",Xe=Ye+" again to finish the ",Qe="The ship's record has left her old port. Go on with the scene.",Ze=Ye+" again. It takes the ship's record out of her old port."
async function et(e,t){const a=!(!e.unseen&&!e[cl]),n=e[aA]?.[au]||e[cl]&&e[cl][aB]!==e[ab],r=await Ce(e[av],{origin:e[cj]||e[b2]!==e[av]&&e[b2]||"?",place:n?ay:e[ab]})
e.chart=r.chart||{id:t||e[av],name:e[av],deck:!0},(a||n)&&(e[bD]=e.day=e.anchor=null,e[aA]&&(e[aA].at=null)),r.pin&&(e.pin=r.pin,e[bD]=e.anchor=null),e[bD]||(e[bD]=r[bD]||null),!e[bD]&&r[a0]&&(e.anchor=r[a0])}function tt(a,n){const{crew:r,picks:i,weather:s,bonuses:o}=a,l=k(r,y(i)),u=e[n[cw]],c=u+t[s],d=(e,t=0,a=c)=>((e,t)=>Math.min(1,Math.max(0,(11+e-t)/10)))(v(l[e],e,o,t),a),h=ap!==n[cw]&&[bJ,aL][ah](n[aJ]),p=Array[b2]({length:10},(e,t)=>h?au:x(t+1+v(l[aC],aC,o,S(n[aJ]))-c,n[aJ])),w=p[aj](e=>au!==e)[ad]/10,b=d(cK),C=b*d(bw,1)+(1-b)*d(bw),L="storm"===s?1-d(bf):"rough"===s?(1-C)*(1-d(bf)):0,M={navigator:T(w)+" intended port · "+T(p[aj](e=>cb===e)[ad]/10)+" delayed",helmsman:T(C)+" keeps speed · +25% time on a miss",lookout:T(1-b)+" surprise if trouble appears · +1 to helm if spotted",shipwright:T(L)+" risk of hull strain",cook:T(d("cook",0,u))+" chance to stretch food",doctor:T(d(cm,0,u))+" chance to tend injuries",musician:T(d(bN,0,u))+" chance of +1 Valor next fight"}
return g.map(e=>{const t=l[e],a=aC===e?S(n[aJ]):0,r=_(e,o)
if(!t[bc]&&m[ah](e))return f[e][bs]+" · Unassigned"
const i=[$(t.proficiency)+" proficiency",t.cover&&"−3 unassigned",r&&$(r)+" ship",a&&$(a)+" guidance"][aj](Boolean)[bk](bu)
return f[e][bs]+bu+i+ch+M[e]})}const at=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),nt=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),rt=(e,t)=>ap===t?.[cw]&&!t[bg]&&null!=We(e[aY])&&!!Re(e[cj],t[ab]),it=(e,t=0,a=0)=>Math.max(0,l(e+t)-a)
async function st(game,e,t){const n=await D(game);(!e||e.accepted||Ke(n)!==e.id||e[aY]!==n[aY]||!await ze(game,n,e)||n[ai]||t&&e[cj]!==await Ee(game,n,e[av]))&&Ie("This course has changed. Ask for the current sailing card.")
const r=await I(game)
r&&w(n).has(ee(r[ao]))||Ie("Only a Party player can choose.")
const{roster:i}=await Ce(e[av])
return i!==e[bU]&&Ie(a),r}async function ot(game,e,t,a,n){const r=t[aD]||{}
return await N(t,r,(r[aG]||[])[aj](e=>!e[aH](bC+a.id+bv))),Ke(e)===a.id&&await He(game),await $e(game,aq,null),{waiting:!0,tell_them:n}}export default defineScript({visibility:"player",description:"Run with plan true to open the route card, even without a port. After a card press, follow Do First's step.",beforeNarrationTrigger:"The crew plots a leg, pushes off, asks to set sail or continues at sea.",afterNarrationTrigger:"When the crew is sailing quietly aboard their ship at sea, run with watch_card true.",input:{watch_card:{type:"boolean",optional:true,description:"Reopen the next quiet watch without advancing."},restock:{type:"object",optional:true,description:"Food and water fished, hunted or plundered, with its source.",properties:{food:{type:"integer",optional:true,minimum:0,maximum:100},water:{type:"integer",optional:true,minimum:0,maximum:100},source:{type:"string"}}},plan:{type:"boolean",optional:true,description:"True to open the route card."},cast_off:{type:"boolean",optional:true,description:"After Set sail. Pass this alone."},resolved:{type:"boolean",optional:true,description:"With progress after a paused watch's encounter or shortage is settled."},departed:{type:"string",optional:true,description:"With progress to repair a missing or invalid start. Use Day N, HH:MM."},progress:{type:"boolean",optional:true,description:"Plays the time passed."},ship:{type:"string",optional:true,description:"Defaults to the current vessel."},leg:{type:"string",optional:true,description:"The leg's own name. Leave out."},destination:{type:"string",optional:true,description:"Port the player named. Omit for nearby choices."},courses:{type:"array",optional:true,description:"Other reachable ports.",items:{type:"object",properties:{destination:{type:"string"},km:{type:"number",optional:true,minimum:1},hours:{type:"number",optional:true,minimum:1}}}},km:{type:"number",optional:true,minimum:1,description:"If the chart has none."},hours:{type:"number",optional:true,minimum:1,description:"Calm voyage time instead of km."},sea:{type:"string",optional:true,enum:["four_blues","paradise","new_world"],description:"Leave out."},weather:{type:"string",enum:["calm","rough","storm"],default:"calm",description:"The sea today."},guide:{type:"string",optional:true,enum:["compass","log_pose","eternal_pose","local_guide","none"],description:"eternal_pose includes Vivre Cards."},confirmed_course:{type:"object",optional:true,description:"Established evidence for Laugh Tale, Nakrowa or Yari.",properties:{source:{type:"string",description:"How the crew confirmed the bearings."},readings:{type:"array",optional:true,items:{type:"string"},description:"Sources of all four deciphered Road Poneglyph readings."},nakrowa_established:{type:"boolean",optional:true,description:"Established in play."},yari_approach:{type:"string",optional:true,enum:["Paradise","South-East Calm Belt","South Blue"]},belt_passage:{type:"string",optional:true,description:"How the vessel crosses the Calm Belt."}}},training:{type:"object",optional:true,description:"Train Tier 1→2 for 3 days with a Tier 2+ mentor aboard, once per mentor per sea.",properties:{trainee:{type:"string"},mentor:{type:"string"},source:{type:"string",description:"The Source Kit's name."}}},nearby:{type:"array",optional:true,items:{type:"string"},description:"Nearby Location names for a missed landfall."},stations:{type:"object",optional:true,description:"Names aboard, one role each.",properties:{navigator:{type:"string",optional:true},helmsman:{type:"string",optional:true},lookout:{type:"string",optional:true},shipwright:{type:"string",optional:true},cook:{type:"string",optional:true},doctor:{type:"string",optional:true},musician:{type:"string",optional:true}}},aboard:{type:"array",optional:true,items:{type:"string"},description:"Named manifest including prisoners."},extra_mouths:{type:"integer",optional:true,minimum:0,description:"Aboard without a Character file."},day:{type:"string",optional:true,description:"Defaults to the game clock."},ms:{type:"integer",optional:true,minimum:100,description:"Leave out."},dock:{type:"string",optional:true,description:"Leave out."},hurt:{type:"array",optional:true,items:{type:"string"},description:"Doctor's patients; defaults to all."}},card(e){const t=e.helm||e[bO]
return t?function(e){return nt({bgColor:cL,className:aE},[at(e[av],cM,bh),...e.image?[nt({bgImage:e.image,bgImageFit:"contain",className:"w-full h-52"})]:[],...e.meter?[{type:"Meter",props:e.meter}]:[],...e.note?[at(e.note,cN,cO)]:[],...e[cP].map(({heading:t,label:a,turn:n,update:r})=>({type:bV,props:{label:a,turn:n||"Continue the sea journey by hand. "+a,variant:!1===r?cQ:bm},on:{press:t?{action:"steer",params:{heading:t,key:e.key}}:{action:"sailOn",params:{update:r}}}}))])}(t):e[a1]?function(e){const{ship:t,routes:a,selected:n,crew:r,panel:i,weather:s,aboard:o,accepted:l}=e,u=y(e.picks),c=a[n],d=e=>at(e,cM,bh),h=e=>at(e,cN,cO),p=(e,t,a)=>({type:bV,props:{label:e,variant:bm},on:{press:{action:"choose",params:{kind:t,value:a}}}}),m=(e,t,a,n=bm,r)=>({type:bV,props:{label:e,turn:t,variant:n,disabled:r},on:{press:{action:"castOff",params:a}}}),w=e=>nt({className:"flex-1 min-w-48"},e),b=((e,t)=>nt({gap:aL,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/a2ff93ad-f678-43f1-b441-80336482403b",className:"self-center w-72 max-w-full h-28 shrink-0 pl-6 pt-6"},[at(t,"#6b321e","text-xs tracking-wide uppercase"),at(e,"#244846","max-w-32 line-clamp-2 text-lg font-serif font-bold leading-tight")]))(t,l&&c?"Course confirmed":cx),k=e=>nt({bgColor:cL,className:aE},[b,...e])
if(l)return k([h(c?.[ab]||"")])
const _=e=>nt({gap:"xs",className:"border-l border-amber-400/50 pl-2"},e),v=[d("Destination"),p(c?.[ab]||"Choose destination",b3,ab),ab===i?_(a.map((e,t)=>e[bg]?null:p(e[ab],i,String(t)))):null,d("Crew stations"),...g.flatMap(e=>{const t=p(f[e][bs]+bu+(u[e]||aT),b3,e)
return i!==e?[t]:[t,_([p(aT,e,""),...r.map(t=>{const a=g[aO](e=>u[e]===t[aB])
return p(t[aB]+(a&&a!==e?" · move from "+f[a][bs]:""),e,t[aB])})])]}),rt(e,c)?m("Steer by hand","Set sail by hand for "+c[ab]+a7,{manual:!0}):null,m(cx,"Set sail for "+(c?.[ab]||"")+cy+t+a7,{},cQ,!c),a[bi](e=>e[bg])?m(cz,cz+(e[cj]?" from "+e[cj]:"")+cy+t+", no port chosen.",{open:!0}):null],S=c?it(c[ar],e.atSeaHours,e.paidDays)*o:0,x=[h(s+" weather · "+o+" aboard"),e.ashore?h(e.ashore):null],T="Food "+e.food+" · Water "+e.water,$=c?[d(cA),h((c.km?c.km+" km · ":"")+C(c[ar])+" estimated"),c[bP]?h("Chart reference · "+c[bP]):null,...x,h(T+" · About "+S+" of each for this course"),...tt(e,c).map(h)]:[d(cA),...x,h(T)]
return k([nt({direction:"horizontal",gap:"lg",className:"flex-wrap"},[w(v),w($)])])}(e[a1]):null},actions:{sailOn:{input:{update:{type:"boolean"}},startsTurn:true,async run({update:e},{game,result:t}){const a=t.helm,n=t[bO]||a,r=n?.update_key,i=" Ask for a new sailing card.",s=n?.key?await scripts.sailPlan({by:"press",ship:n[av],turn:game.currentTurn}):{why:"Already pressed. Say Continue."},o=s[bO],l=!o||o.meter?.[aw]!==n.meter?.[aw]||a&&!e||e&&!r?s.why||"This card is out of date."+i:o.key!==n.key||a&&o.turn!==n.turn?"An older card. Use the newest one, or ask for a new one.":o.update_key!==r&&"That offer has passed."+i
l&&Ie(l)
const u=await I(game),c=u[aD]||{},d=(c[aG]||[])[aj](e=>!(e[aH](cB)||r&&e[aH]("wu:")))
return r&&d[ax]("wu:"+r+(e?":yes":":no")),await N(u,c,[...d,cB+o.turn]),{passage:{ship:n[av],note:e?"World Update requested":"Under way",options:[]},tell_them:"Run Do First."}}},choose:{input:{kind:{type:"string"},value:{type:"string"}},async run({kind:e,value:t},{game,result:a}){const n=a[a1]
if(await st(game,n),b3===e&&(ab===t||g[ah](t)))return{...a,sailing_plan:{...n,panel:t}}
if(ab===e&&/^\d+$/[a_](t)&&n[a2][Number(t)]){const e=n[a2][Number(t)]
return{...a,sailing_plan:{...n,selected:Number(t),destination:e[ab],duration:b4+C(e[ar]),panel:null}}}(!g[ah](e)||t&&!n.crew[bi](e=>e[aB]===t))&&Ie("Choose someone aboard, or leave the station open.")
const r=y(n.picks,e,t)
return{...a,sailing_plan:{...n,picks:r,roles:b(r),panel:null}}}},steer:{input:{heading:{type:"string"},key:{type:"string"}},startsTurn:true,async run({heading:e,key:t},{game,result:a}){const n=await Te(game,De),r=n?.[aA],i=await D(game),s=await I(game)
r&&!r.done&&!r.stop&&a.helm?.[cP]?.[ad]&&t===a.helm.key&&t===(e=>[e.id,e.watch,e.clock][bk](bv))(r)&&(e=>e.done||e.stop?[]:e[au]?[bg]:["ahead",...e.along||e.out?["back"]:[],...e.out<e.limit?["east"]:[]])(r)[ah](e)&&!i[ai]&&We(i[aY])===r.clock||Ie("Old or changed course. Ask for the current watch.")
const o=await Ce(n[av],{pilot:bW})
o[a3]||Ie(o.pause||"Return aboard before steering."),s&&s[af]===r.player&&w(i).has(ee(s[ao]))||Ie("Only the player at the helm can steer.")
const l=s[aD]||{},u=l[aG]||[]
return u[bi](e=>e[aH]("watch:"))&&Ie("Already ordered. Wait for the next watch."),await N(s,l,[...u,"watch:"+t+bv+e]),{helm:{...a.helm,options:[],note:"Heading ordered."},tell_them:Ye+a7}}},castOff:{input:{manual:{type:"boolean",optional:true},open:{type:"boolean",optional:true}},startsTurn:true,async run({manual:e,open:t},{game,result:n}){const r=n[a1],i=t?r[a2].findIndex(e=>e[bg]):r.selected,s=await st(game,r,e)
e&&!rt(r,r[a2][i])&&Ie("Steer only on the marked coast with a clock."),r[a2][i]||Ie("Choose a destination first.")
const o=s[aD]||{}
Je(s,r.id)&&Ie("This course was already confirmed.")
const l=y(r.picks),u=g.map(e=>{const t=l[e]
if(!t)return 0
const n=r.crew.findIndex(e=>e[aB]===t)
return n<0&&Ie(a),n+1}),c=(o[aG]||[])[aj](e=>!e[aH](bC))
return await N(s,o,[...c,bC+r.id+bv+i+bv+u[bk](a7)+(e?"|hand":"")]),{...n,sailing_plan:{...r,selected:i,picks:l,roles:b(l),accepted:!0},tell_them:"Run Do First. Run Sail with cast_off true. Follow its next_call first."}}}},async run(e,t){const{restock:a,...n}=e
if(!a||!(e.plan||e[cR]||e[bX]||e.watch_card||e.day))return lt(e,t)
const r=await lt({restock:{...a,again:!0},ship:e[av]},t),i=await lt(n,t)
return{...i,tell_them:r[al][ak](/ Play on\.$/,"")+a9+(i[al]||"")}}})
async function lt(d,{game}){const m=Date.now(),w=await D(game)
let _=d[bX]?await Te(game,aq):null
if(Object[a6](d).every(([e,t])=>aK===e||null==t)&&!w[ai]&&!w[a8]?.[bi](e=>bY===e[aB])){const e=await Te(game,aq)
e&&e[aY]===w[aY]&&Ke(w)===e.id&&Je(await I(game),e.id)&&(_=e,d={cast_off:!0})}const T=!!_&&!w[ai]&&!!Je(await I(game),_.id),$=(!d.day||w[bo]||w[ai]||w[b9]?.[ad]||d[ab]||d.plan)&&await Te(game,De),j=e=>scripts.sailPlan({by:e,ship:$?.[av]||"",turn:game.currentTurn}),z=async()=>$?.[av]||(await scripts.shop({crew_ship:!0})).ship,H=async e=>Ie((await Ce(e||"",{say:"noShip"})).note),J=async e=>e||await z()||H()
if(d.watch_card){const e=Ke(w)?.[aH](game.currentTurn+" /"),t=await j(e||!$?"wu":"reopen"),a=!t.wu&&!t.held&&(t.on||e)
return a||t.wu||t.held||!Object.keys(t)[ad]?{tell_them:a?a.endsWith?.(bv)?"Keep this reply's sailing card. Follow the step in the earlier Sail result.":M:t.wu?"End the reply at the World Update card.":"No sailing card is open now. "+(t.step||($?"Follow Do First's step.":"No voyage is underway. Play on."))}:t}if(d.restock)return Ce(d[av]||await z(),{restock:d.restock})
if(d[bX]&&!_&&$?.[az]&&!$[aA]&&!$[aZ]&&!w[ai]){const e=(await Se(game,cn))?.sail
return{next_call:e&&e===Ke(w)?Ye+a7:Ge($[cj])}}const Y={waiting:!0,tell_them:"Set the exact scene time in Day N, HH:MM format. Ask if unknown. Then retry Sail with cast_off true."},re=T&&$?.[aZ]&&null!=_.changeFrom&&_.changeFrom===$[a0]
if($?.[aA]||d[cR]||$&&(T||!d.plan||w[ai])){const e=async()=>T&&(await Ce(_[b_][av]))[bU],t=await e()
if(T){if(null==We(w[aY]))return Y
if(_[aY]!==w[aY]||!await ze(game,w,_)||Ke(w)!==_.id||t!==_[bU])return ot(game,w,await I(game),_,t!==_[bU]?r:"The saved voyage is unchanged. For a new course, run"+n+a7)}if(!re){const t=[],{changing:a,...n}=await async function(game,e,t,a,n,r,i){const s=Date.now(),o=await Te(game,De)
if(!o)return await qe(game)?{voyage:null,tell_them:Qe}:Ce(r[av]||"",{pilot:"dock"})
const{started:d,pin:p,day:f}=o,m=()=>$e(game,De,o),g=()=>O(game,o[av])
let{aboard:w,sea:y,board:b,start:k,pause:_}=await Ce(o[av],{pilot:bW,...r[cR]&&r.departed?{departed:r.departed}:{}})
if(_)return{voyage:{},tell_them:_}
const v=!Ae(o[a0]),S=!(d||v||o[bn]||null!=f||p||o.advance||o[bp]),x=d&&w&&(!o.chart||o.resume),T=w||y
x&&delete o.resume
const $=!o.chart&&(x||e[ai]||o[az]||o[aA]||u[a_](e[bo]?.[aB]))
if($&&await et(o,o[aA]?.deck),(x||$||v)&&(o[a0]=k,await m()),null!=o[bp]&&r.resolved&&o[bp]<game.currentTurn&&(delete o[bp],o.danger=null,await m()),o[aA]){const t=o[aA][au]&&!o[ac]&&r[ab]
t&&await B(game)
const a=await Ce(o[av],{pilot:"step",resolved:r.resolved,...t&&![o[b2],o[ab]][bi](e=>K(e,t))?{place:t}:{}})
if(a.pause)return{voyage:{manual:!0},tell_them:a.pause}
if(a.order){const e=await I(game),t=e[aD]
await N(e,t,t[aG][aj](e=>e!==a.order))}a[aY]&&(await game.currentState.update({time:a[aY]}),e={...e,time:a[aY]}),a.docked||JSON[bB](o)!==JSON[bB](a.voyage)&&(Object.assign(o,a.voyage),d&&await m())}const C=o[aA]
let M,j=e[bo],P=ce(e)
try{M=n&&aL!==n?JSON.parse(n):null}catch(e){M=void 0}const E=We(e[aY])
let A=E-k,W=A/60,F=C?C.done:W>=o[ar]
const U=w&&F&&!C?.stop?aL===n?null:M&&M[af]?M:await async function(game,e,t){const a=We(t)
if(!e||!e[av]||null!==a&&null!=e[a0]&&(a-e[a0])/60<e[ar]-.5)return null
let n=null
try{const t=await game.files("Ship").get(e[av])
n=t&&(await t[ck]()).inside}catch(e){if([bH,"CONFLICT","SERVER_ERROR"][ah](e&&e.code))throw e
return null}return n&&n[ao]&&n[af]!==e.berth&&![e[cj],e[b2]][bi](e=>e&&L(e)===L(n[ao]))&&await h(game,{referenceId:n[af],slug:n[ci],fileTypeSlug:br},n[ao],[e[ac],e[ab],e[cl]?.[aB]])?n:null}(game,o,e[aY]):null
U&&(!C||o[ac]&&L(U[ao])===L(o[ac]))&&(j={name:U[ao],file:{referenceId:U[af],slug:U[ci],fileTypeSlug:br}},P=!1),await B(game)
const z=e=>!!e&&K(j[aB],e)
j&&!P&&!e[ai]&&(F||d)&&o[cl]&&z(o[ab])&&!z(o[ac])&&(o.askedTurn!==game.currentTurn&&Object.assign(o,{askedTurn:game.currentTurn,asked:(o.asked||0)+1}),(t||o.asked>2)&&Object.assign(o,{landfall:o[ab],landfallId:o[cl].id,goal:null}),await m())
const G=!U&&T||j&&!P&&!z(o[ac])&&(u[a_](j[aB])||!!o[ac]&&z(o[cl]?.[aB])),H=o[cj]??o[b2]??"",J=j&&V(H)&&V(j[aB]),Y=!!j&&(j[aR]?!!U||!P&&!G&&await h(game,j[aR],j[aB],[o[ac],o[ab]]):V(j[aB])||z(H)||z(o[ac])||z(o[ab])),Q=j&&!P&&Y&&!G&&(d||!z(H)&&(J||F||z(o[ac]))),Z=!e[ai]&&Q&&F,ee=async(e,t)=>(await Ce(o[av],{note:{kind:e,here:j?j[aB]:"",port:H,from:o[b2]||H,destination:o[ab],hours:o[ar],landfall:o[ac]||"",set:o[b0]||o[ac]||"",goal:o[cl]?o[cl][aB]:o[ac]||o[ab],aim:b,...t}})).note,te=t=>scripts.shop({voyage_end:{due:!(!U&&!C),ashore:!(!Q||e[ai]),port:t||""}}),ne=async a=>{await te()
const n=await Se(game,c)
return 0===n?.n&&await xe(game,c,null),!t&&Ve(e)&&await He(game),{voyage:null,tell_them:await ee(t?"dropped":a)}},re=()=>({elapsed:W,hours:o[ar]}),ie=!(!o.unseen&&!o[cl]),le=ie?null:o[ac],ue=async()=>{o.left||(o.left=!0,await m())},de=se(e[ai]?.to||Z&&j[aB])
let me=e[ai]&&!K(de,o[ac]||o[ab])&&!(o[cl]&&K(de,o[cl][aB]))
if(t&&!d){if(!Z||o[ac]&&!z(o[ac]))return ne()
o[ac]=o[ac]||j[aB]}if(!(C||Q||d||e[ai]||T)){if(G)await ue()
else if(j&&(z(H)||o[az]&&!o.left&&!P&&!j[aR]&&!V(j[aB]))&&o.turn!==game.currentTurn&&(o.left||W>=6))return ne(o.left?"back":"waited")
const e=Math.max(0,Math.ceil(o[ar]-(W||0)))
return{voyage:{elapsed:W,hours:o[ar],left:o[ar],landfall:le},tell_them:await ee(o[ac]?G?F?"sight":cw:"depart":au,{left:e,aboard:!!P,stay:!o.left,closes:!!P||!j||z(H)||!j[aR]&&!V(j[aB]),port_hours:6})}}const we=e[ai]&&/\b(sea|ship|boat|sail)/i[a_](e[ai].via||""),ye=se(e[ai]?.[b2]),be=!ye||K(ye,o[b2])||L(ye)===L(o[av])||!!o[az]?.onDeck,ke=we&&be
if(o[az]&&Z&&(me=!K(de,o[ac])),o[az]&&!o[ac]&&(ke||Z)&&(me=!de||K(de,o[ab])||K(de,o[b2])||R(de)||!await game.files("Location").get(de),me||(o[ac]=de,o[b0]=(await Ce(o[av],{place:de}))[cS])),!C&&!T&&o[az]&&(!ke&&!Z||me)){const t=!e[ai]&&Q?j[aB]:"",a=Math.ceil(o[ar]-(W||0))
return t&&!d&&J&&o[ac]&&o.turn!==game.currentTurn&&!z(o[ac])?ne("ashore"):(we&&await ue(),{voyage:{hours:o[ar],landfall:le},tell_them:await ee(t&&a>0&&(o[ac]?z(o[ac]):!z(o[ab]))?"early":!t||!o[ac]&&z(o[ab])?be?ai:a0:"elsewhere",ye?{left:a,origin:ye}:{left:a})})}const _e=Q&&!e[ai]||me||t
if(o[az]){const a=Ke(e),n=!C&&!_e&&!e[ai]&&a&&await Se(game,cn)
if(n&&n.asked===a){const e=o.held||=[],t=game.currentTurn
if(e[ah](t)||e[ad]<2&&e[ax](t)&&(await m(),1))return{tell_them:"The ship stays in port: a port ruling is open.",next_call:n.ask+" Then run Sail with progress true."}
i[ax]("No port ruling came, so the ship sails. This port's open events still wait for a ruling: Next Canon Event asks again on its next run.")}S&&!C&&ke&&ye&&!me&&(o[a0]=k=E,A=W=0,F=!1)
const r=o[az],s=await g()
s||Ie("Find "+o[av]+" before continuing the confirmed voyage."),await s[cd](r.shipChanges)
const l=fe(e,s),u=t?{}:{[Oe]:null}
if(l&&r[cT]){const{name:e,...t}=l
u[cI]={...t,fields:he(l[aS].map(e=>r[cT][aO](t=>t[aw]===e[aw])||e),s)}}await game.currentState.update({trackers:u}),_e||await xe(game,a4,ae(o[av],C?"":o[ac],C?null:Math[bK]((k+60*o[ar])/1440))),X(r.shipChanges.notes).todo[ad]&&await((game,e)=>xe(game,q,e||null))(game,s[ao]),delete o[az],o[aZ]=!0,await m()}const ve=C?C.watch:W/24,Me=o[bn],Ne=o.rationStart??k,je=l(((F?k+60*o[ar]:E)-Ne)/60)
let Pe
if(null!=Me&&(T||d||e[ai]||Q)){let e=Math.max(Me,Math.min(je,Me+7))
if(!t&&o.shortTurn===game.currentTurn&&e>Me)return{voyage:re(),tell_them:await ee("short")}
const n=Array[b2]({length:Math.max(0,e-Me)},(e,t)=>"Day "+(Math[bK](Ne/1440)+Me+t))
if((n[ad]||await Se(game,q))&&(Pe=await Le({ship:o[av],elapsedDays:n,cook:o.cook,stopOnShortage:!t,ms:Math.max(1,(a||2e3)-(Date.now()-s))})),Pe?.[au])return await te(),await xe(game,a4,null),{tell_them:Pe[al]+a9+Pe.step}
const r=!t&&Pe?.went_without?.[ad]
if(r&&(e=Me+n.indexOf(Pe.day)+1,n.splice(e-Me),o.shortTurn=game.currentTurn,C&&(C.stop="Play the crew's response to the shortage. "+(C.stop||""),C[bp]=game.currentTurn)),n[ad]&&o[aM]){const{training:e}=await Ce(o[av],{practice:{trainee:o[aM].trainee,mentor:o[aM].mentor,source:o[aM].source,sea:o[aM][cw],labels:n}})
Pe={...Pe,training:e,tell_them:[Pe?.[al],e.note][aj](Boolean)[bk](a9)},e.done&&(o[aM]=null)}if(e>Me&&(o[bn]=e,await m()),r&&!C)return{...Pe,run_again:null,voyage:re(),tell_them:Pe[al]+a9+Pe.step}
if(e<je||Pe?.[cC])return{...Pe,run_again:Xe+"elapsed days."}}if(!x&&d&&!_e&&!Pe&&!F&&await qe(game)&&!C){const e=(o[bD]||o.anchor)&&(o.day!==ve||!o.pin||!o.vesselId)
return{voyage:{elapsed:W,hours:o[ar],landfall:le},tell_them:Qe,...e?{run_again:Ye+" to refresh the ship pin."}:{}}}const Ee=async()=>!d&&await async function(game,e){return!(!e||e.n>3)&&(e.turn===game.currentTurn||(await xe(game,c,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,await Se(game,c))?{run_again:Ze}:{}
if(a&&Date.now()-s>a-500)return{...Pe,voyage:re(),run_again:Xe+"voyage."}
let Re=""
if(_e||e[ai]||T&&o[aZ]){const a=await Ce(o[av],{pilot:"pin",..._e&&Q&&!e[ai]?{place:j[aB]}:{},turn:A})
if(a.warning){if(Re=a.warning,_e&&p&&!t&&!o.pinTried)return o.pinTried=!0,await m(),{...Pe,voyage:re(),run_again:Ye+" to remove the offshore marker.",tell_them:(Pe?.[al]||"")+Re}}else a.pin&&(o.pin=a.pin,o.day=ve)
_e&&Q&&!e[ai]&&(a.pending&&await xe(game,bQ,a.pending),a.log&&await(await g())[cd]({notes:a.log}))}if(_e){if(t&&d&&T&&!Q)return await m(),{...Pe,changing:!0,tell_them:(Pe?.[al]||"")+Re}
if(Q&&o.berth&&j[aR]?.[am]===o.berth){const e=await Se(game,c)
e?.[b2]===o.berth&&e[av][am]===(await g())?.[af]&&await xe(game,c,null)}if(Q&&!e[ai]&&await xe(game,bb,j[aB]),o.unseen?.log&&!me&&z(o[ac])){const e=await D(game),t=await g(),a=t&&fe(e,t)
a&&await pe(game,a,a[aS].map(e=>oe(e)?ge(e,t,bx,o.unseen.log):e),t)}await te(Q&&!e[ai]&&(z(o[ac])?o[ac]:j[aB]))
const a=await Ee(),n=await ee(me&&we?"redirect":me?"course":"over")
return{...Pe,...a,voyage:null,tell_them:(Pe?.[al]?Pe[al]+a9:"")+n+Re}}if(e[ai]&&!o[aZ]&&(o[aZ]=!0),o[aZ]===d&&o.pin===p&&o.day===f||await m(),null!=o[bp])return{...Pe,...await Ee(),voyage:re(),tell_them:"Play the encounter at sea. "+o.danger.meet+" When settled, run Sail with progress true and resolved true."}
if(C){const e=await Ce(o[av],{pilot:"report"})
return{...Pe,...await Ee(),voyage:{manual:!0},...e,tell_them:[Pe?.[al],e[al],Re][aj](Boolean)[bk](a9)}}if(T&&F&&!o[ac]){const e=se(r[ab])
if(!e||R(e)||[H,o[ab]][bi](t=>t&&K(e,t))||!(o[b0]=(await Ce(o[av],{place:e}))[cS]))return{...Pe,voyage:re(),tell_them:await ee("pick")}
o[ac]=e,await m()}const Fe=F?0:Math.max(0,60*o[ar]-A)/60,Ue=Fe&&(y||e[ai])
return{...Pe,...await Ee(),voyage:{...re(),left:Fe,landfall:Fe?le:o[ac]},tell_them:(Pe?.[al]?Pe[al]+a9:"")+(Ue?b+a9:"")+await ee(0!==Fe?"going":o[ac]?o[cl]?"reveal":ac:au,{hidden:ie})+Re}}(game,w,T,d.ms,d.dock,d,t)
if(t[0]&&(n[al]=(t[0]+a9+(n[al]||""))[bA]()),n.voyage&&!n[cC]){if($&&!$[aA]&&!T&&!d.ms){const e=await j("card")
e.held?n[al]=("Show no sailing card this reply. "+(n[al]||""))[bA]():Object.assign(n,e)}return n[bO]?.key&&$.updateAsked!==game.currentTurn&&(n[al]+=" Finish any pending calendar check. "+M+(be=n[bO],be?.[cP]?.[0]?" Its button reads: "+be[cP][0][aw]+a7:"")),n}return T&&await $e(game,aq,{..._,roster:await e(),...a?{changeFrom:$[a0]}:{}}),T?{...n,run_again:a?"Run Sail with cast_off true again to change course.":"Run Sail with cast_off true again: the old voyage is closed first, then she leaves."}:n}{const e=await Ce($[av],{pilot:bW})
if(e.pause||!e[a3]&&!e[cw]||$[av]!==_[b_][av])return{waiting:!0,tell_them:e.pause||"Return to the original ship and run"+n+a7}}}var be
let ke
if(d[bX]){if(null==We(w[aY]))return Y
ke=await I(game)
const e=_&&Je(ke,_.id),t=e?.[aP](bv),a=t&&_[a2]?.[Number(t[1])],r=t?t[2]?.[aP](a7).map(Number):null,i=r?.[aj](Boolean),s=a&&r?.[ad]===g[ad]&&r.every(e=>Number.isInteger(e)&&e>=0&&e<=_.crew[ad])&&new Set(i).size===i[ad]
if("hand"===t?.[3]&&(!rt(_,a)||_[cj]!==await Ee(game,w,_[b_][av])))return{waiting:!0,tell_them:"The port or course changed. Run"+n+" to reopen Set sail."}
if(s&&bT==typeof _[bU]&&Ke(w)===_?.id&&_[aY]===w[aY]&&await ze(game,w,_)&&!w[ai]){const n=Object[bL](g.map((e,t)=>[e,_.crew[r[t]-1]||""])),i=Number(t[1])?[]:_[b_][co]||[]
d={..._[b_],...Number(t[1])?{leg:void 0}:{},...a,stations:n,nearby:i[b8](_[a2].map(e=>e[ab]))},_.mark=e,_[aA]="hand"===t[3]}else{if(!_||w[ai]||!await ze(game,w,_))return{waiting:!0,tell_them:"Run"+n+" to reopen Set sail. Add destination when the player named a port."}
const e=d,t=_,a=Pe(String(se(d[ab])||"")[ak](/^((to|for|the)\s+)+/i,""))
let r=a&&t[a2][aO](e=>!e[bg]&&K(e[ab],a))
if(a&&!r){const e=(await Ce(t[b_][av],{destinations:[a]})).distances[a]
e?.km&&(r={destination:e[aB]||a,km:e.km})}d={...t[b_],plan:!0,...t.chooseDestination?{destination:void 0,courses:t[a2]}:{}},!r||d[ab]&&K(d[ab],r[ab])||(d={...d,destination:r[ab],km:r.km,hours:r[ar],guide:e[aJ],local_guide:e[bj],confirmed_course:e[b5],nearby:void 0,leg:void 0,courses:t[a2]}),_=null}}if(d.plan&&!d[bg]&&d[ab]){await B(game)
const e=await async function(e,game){const t=String(e||"")[bA](),a=new RegExp(Ue+"|toward|towards|for) (the )?","i")
if(!a[a_](t)&&!new RegExp("^((the )?open "+Fe+"|wherever)\\b","i")[a_](t))return null
const n=t[aP](/[,;:!?\u2014\u2013]|\s-\s|\bthen\b|\btowards?\b|\bnear\b/i).map(e=>e[bA]()[ak](a,"")[bA]()),r=async e=>{if(V(e))return!0
try{return!!await game.files("Location").get(e)}catch(e){return!1}}
for(const e of[...new Set(n)][aj](Boolean)[aQ](0,4))if(await r(e))return e
return null}(d[ab],game)
e?d={...d,destination:e}:function(e){const t=String(e||"")[bA]()[ag](),a="(?=\\s*$|\\s*[,.;:!?—–]|\\s+-\\s|\\s+wherever\\b)"
return t===ay[ag]()||new RegExp(Ue+") (the )?(open )?"+Fe+a)[a_](t)||new RegExp("^(the )?open "+Fe+a)[a_](t)||/^wherever the (wind|sea|current|tide)s?\b/[a_](t)||/^(anywhere|nowhere|no port|at sea)$/[a_](t)}(d[ab])&&(d={...d,destination:void 0,courses:void 0,km:void 0,hours:void 0})}const _e=_?.[aA]?_[cj]:_||w[ai]||$?.[aZ]&&ce(w)?"":await Ee(game,w,d[av])
if(d.plan&&!d[ab]&&!d[bq]?.[ad]){const e=[b1,bd][aO](e=>Re(_e,e)),t=await J(d[av])
await O(game,t)||await H(t)
const{nearest:a}=await Ce(t,{nearest:5}),n=(a||[])[aj](t=>!(R(t[ab])||ye(A(t[ab]))>8||e&&t.island===L(e))).map(({island:e,...t})=>t),r=(e?[{destination:e,km:110}]:[])[b8](n)[aQ](0,4),i=n[Math[bK](Math.random()*n[ad])]
i&&r[ax]({destination:ay,km:i.km,drift:i[ab]}),r[ad]&&(d={...d,ship:t,courses:r})}const ve=!d[ab]&&!!d[bq]?.[ad]
if(ve&&(d={...d,...d[bq][0],courses:d[bq][aQ](1)}),!d[ab]){if(d.plan)return{waiting:!0,tell_them:(await Ce("",{say:"noPorts"})).note}
let e
try{return await Le({...d,crew:!d[av]&&await z()})}catch(t){if($||w[ai]||!ce(w)||w[a8]?.[bi](e=>bY===e[aB])||Object[a6](d)[bi](([e,t])=>aK!==e&&null!=t)||!/no day at sea due/[a_](t.message))throw t
e=await Te(game,aq),e?.[aY]===w[aY]&&Ke(w)===e.id&&await ze(game,w,e)&&Ie(G+"The Set sail card is open. If the player named a port, run Sail with cast_off true and destination: that port. Else wait for the player.")}return lt(e&&await ze(game,w,e)?{cast_off:!0}:{plan:!0},{game})}await B(game)
const je={...d,weather:d[aK]||"calm"},tt=e=>String(e||w[aY]?.[aw]||w[aY]||"")[aP](",")[0]
je[bg]&&ay===je[ab]&&(je.leg||(je.leg=tt()+a9+(w[bo]?.[aB]||"")+" out to sea"),je.open=!0,je[ab]=je[bg])
const at=w[ai]&&/\b(sea|ship|boat|sail)/i[a_](w[ai].via||""),nt=!_&&!at
je[ab]=Pe(je[ab]),_||!at||K(se(w[ai].to),je[ab])||Ie("Keep Craft's current destination, "+se(w[ai].to)+". Resolve that route first."),Array.isArray(je[co])&&(je[co]=je[co].map(se))
const st=R(je[ab])
st&&await scripts.sailPlan({by:"bearing",ship:"",place:st,guide:je[aJ],confirmed_course:je[b5]})
const ut=w[bo]?.[aB]
if(ut&&K(ut,je[ab])&&Ie(G+"The ship is already at "+ut+". A move along one coast needs no Sail."),!st&&!V(je[ab])){const e=async e=>{try{return await game.files(e).get(je[ab])}catch(e){return!0}}
if(!await e("Location")&&!await e("Ship")){const e=function(e){const t=String(e||"")[ag]()[cc]("NFD")[ak](/[\u0300-\u036f]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,a9)[bA](),a=(e,t)=>{let a=[...Array(t[ad]+1).keys()]
for(let n=1;n<=e[ad];n++){const r=[n]
for(let i=1;i<=t[ad];i++)r[i]=Math.min(a[i]+1,r[i-1]+1,a[i-1]+(e[n-1]!==t[i-1]))
a=r}return a[t[ad]]}
let n=null,r=4
for(const e of we.map(e=>e[0])[b8](Object.keys(U).map(e=>e[ak](/-/g,a9)))){const i=a(t,e)
i<r&&(r=i,n=e)}return n&&n[ak](/\b[a-z]/g,e=>e.toUpperCase())}(je[ab])
Ie(G+"No place called "+je[ab]+a7+(e?" Did you mean "+e+"?":"")+" Run Sail again with destination: <an existing island's name>.")}}if(je[av]=await J(je[av]),!je[cw]){const e=ye(A(je[ab])),t=String(le(w)?.[aS][aO](e=>"Current Sea"===e[aw])?.[a6]?.[0]?.ref?.[aB]||"")
je[cw]=null==e?/new world/i[a_](t)?cp:/paradise|grand/i[a_](t)?cD:ap:e<=8?ap:/fish-?man|punk|dress|zou|whole cake|wano|egghead|elbaf/i[a_](W(je[ab]))||e>=20?cp:cD}je[aJ]||(je[aJ]=ap===je[cw]?bJ:aN)
const ct=F(je[ab]),dt=ct&&["punk hazard","zou"][ah](ct[0])?(await Ce(je[av],{needle:ct[0],place:je[ab],guide:je[aJ]})).directions:null,ht=!je.leg
je.leg||(je.leg=(tt(je.day)+a9+(_?.[aA]?_e:w[bo]?.[aB]||"")+" to "+je[ab])[ak](/\s+/g,a9))
const pt=await O(game,je[av])
pt||await H(je[av])
let ft=String(je.leg)[bA]()
ft[ad]>80&&(ft=ft[aQ](0,72)+"#"+([...ft].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261)>>>0).toString(36))
const mt=X(pt.notes)
mt.sailed[bi](e=>e[ag]()===ft[ag]())&&Ie("The leg '"+ft+"' has already been sailed: use its result. A new leg: run Sail again with leg: \""+ft[aQ](0,70)+' 2".')
const gt=pt.speed||pt.base_speed
nt&&!je[ar]&&!je.km&&Re(_e,je[ab])&&(je.km=110)
const wt=[je,...(nt&&je[bq]||[])[aQ](0,10)][aj](e=>!e.km&&!e[ar]).map(e=>Pe(e[ab])),{aboard:yt,ashore:bt,shore:kt,distances:_t,roster:vt,place_id:St,on_deck:xt,deck_id:Tt,boarding:$t}=await Ce(pt[ao],{destinations:wt,place:se(je[ab])}),Ct=ce(w)
if(Ct&&!xt&&Ie(G+"Run Sail for the vessel the crew is aboard."),_&&_[bU]!==vt)return ot(game,w,ke,_,r)
const Lt=_t[je[ab]]
Lt?.[aB]&&(je[ab]=Lt[aB]),je[ar]||je.km||(je.km=Lt?.km),!je[ar]&&je.km&&gt&&(je[ar]=Math.max(1,Math[bM](je.km/gt))),je[ar]||Ie(G+"No measured route to "+je[ab]+". Use a charted route, or give known km or hours.")
let Mt=fe(w,pt)
!_||de(Mt,pt)&&!ue(le(w))[1]||(await Ce(pt[ao],{on_ship:!0}),Mt=fe(await D(game),pt))
const Nt=me(Mt,pt,bx),It=function(e){const t=String(e||""),a=/sets on Day (\d+)/[cg](t),n=/points to (.+?)\.?$/[cg](t)
return t&&n?{setDay:a?Number(a[1]):null,to:n[1][aP](cE),text:t}:t[ah](E)?{setDay:a?Number(a[1]):null,to:[],at:t[aP](":")[0][bA](),text:t}:null}(Nt),Dt=(()=>{const e=/day\s*(\d+)/i[cg](String(je.day||""))
if(e)return Number(e[1])
if(w[aY]&&Number.isInteger(w[aY].day))return w[aY].day
const t=/day\s*(\d+)/i[cg](String(w[aY]&&w[aY][aw]||w[aY]||""))
return t?Number(t[1]):null})()
!st||aN!==je[aJ]||It&&It.to[bi](e=>K(e,je[ab]))||Ie(G+"The ship has no recorded bearing to "+st+". Use the confirmed independent course."),aN===je[aJ]&&ap!==je[cw]&&It&&(null!=It.setDay&&null!=Dt&&Dt<It.setDay&&Ie(G+"The Log Pose is still recording this island: it sets on Day "+It.setDay+" (today is Day "+Dt+"). Wait, sail by an Eternal Pose, follow "+Me+", or sail with guide none."),It.to[ad]||Ie(G+"The Log Pose has recorded "+(It.at||"this island")+", but this world charts no onward course from there, so it cannot confirm "+je[ab]+". Use an Eternal Pose or Vivre Card (guide eternal_pose) or "+Me+a7),It.to[bi](e=>K(e,je[ab]))||Ie(G+"The Log Pose points to "+It.to[bk](cE)+", not "+je[ab]+". Sail there, use an Eternal Pose for "+je[ab]+", or follow "+Me+a7))
const Ot=function(e){const t=e&&e[aS][aO](e=>bI===e.kind&&aU===e[aw]),a=t&&t[a6]||[],n=new Set,r=[]
for(const e of a){const t=e.ref&&e.ref[aB]
if(!t||n.has(t[ag]()))continue
n.add(t[ag]())
const a=(e[aS]||[])[aO](e=>aI===e.kind&&aV===e[aw])
r[ax]({name:t,role:Z(a&&a[aI])})}return r}(Mt),jt=(pt[a3]||[])[aj](e=>e&&e[aX]).map(e=>{const t=e[aX],a=(n=t)?bT==typeof n?ee(n[aP]("#")[0]):n[ci]||n.slug||ee(n[ao]||""):""
var n
const r=t[am]&&w[b9][aO](e=>e[aR]&&e[aR][am]===t[am]),i=Ot[aO](e=>ee(e[aB])===ee(a)||r&&e[aB]===r[aB])
return{key:t,slug:a,label:i&&i[aB]||r&&r[aB]||a,role:e[bs],station:i&&i[bs],row:e}}),Pt=e=>{const t=jt[aO](t=>ee(t.slug)===ee(e)||ee(t[aw])===ee(e))
if(t)return t
const a=Ot[aO](t=>ee(t[aB])===ee(e))
return{key:e,slug:ee(e),label:e,role:a&&a[bs],row:null}}
let Et=jt[aQ]()
if(je[a3]&&je[a3][ad]?Et=je[a3].map(Pt):Et[ad]||mt[b$][ah](te)||(Et=Ot.map(e=>Pt(e[aB]))),!je[a3]?.[ad]||ce(w))for(const e of yt)Et[bi](t=>ee(t[aw])===ee(e[aB])||t.key[am]===e[aR][am])||Et[ax]({...Pt(e[aB]),key:e[aR],role:"Passenger"})
const Rt=new Set
Et=Et[aj](e=>{const t=e.key[am]||e.slug
return!(!t||Rt.has(t)||(Rt.add(t),0))})
const At=Et[aj](e=>bz!==e[bs]),Wt=await game.files("Character").getMany(At.map(e=>e.key))
At.forEach((e,t)=>{e[aR]=Wt[t]||null}),Et=Et[aj](e=>!bt[ah](e[aR]?.[af]||e.key[am])&&!bt[ah](ee(e[aw])))
const Ft=kt[ad]?" Staying ashore: "+kt[bk](bZ)+a7:""
Et[ad]||Ie("Nobody is aboard the "+pt[ao]+" to sail her. Name everyone aboard in aboard.")
const Ut=Et[ad]+(je.extra_mouths||0),Bt=Et[aj](e=>e[aR]),zt=Bt.map(e=>({name:e[aR][ao],mods:g.map(t=>function(e,t){const a=f[t],n=e.challenge_rolls||[],r=n[aO](e=>e.key===a.skill)
let i=r?.proficiency_bonus||0
const s=n.map(e=>String(e.note||""))[bk](bZ)
if(a.specialty){const e=s[aP](bZ)[aj](e=>a.specialty[a_](e)).map(e=>Number(/^\+(\d+) /[cg](e)?.[1]||0))
i=Math.max(i,...e)}return i}(e[aR],t))})),Vt=je[cT]||{},Kt=y(Object[bL](g.map(e=>{const t=Object.hasOwn(Vt,e),n=t?Bt[aO](t=>ee(t[aR][ao])===ee(Vt[e])):Bt[aO](t=>t.station===f[e][bs])||Bt[aO](t=>!t.station&&((e,t)=>e[aR]&&(e[aR].crew_role||[])[ad]?e[aR].crew_role[ah](t):e[bs]===t)(t,f[e][bs]))
return _&&t&&Vt[e]&&!n&&Ie(a),[e,n?.[aR][ao]||""]})))
1===Bt[ad]&&!Object.hasOwn(Vt,aC)&&g.every(e=>!Kt[e])&&(Kt[aC]=Bt[0][aR][ao])
const Gt=k(zt,Kt),Ht=pt.facility_bonuses||{},Jt=We(w[aY]),qt=re||nt&&$?.[aZ]&&$[av]===pt[ao]&&(xt||u[a_](w[bo]?.[aB]))&&null!=Jt&&Ae($[a0])&&Jt>=$[a0],Yt=qt?$.rationStart??$[a0]:Jt,Xt=qt&&$[bn]||0,Qt=(Jt-Yt)/60
if(nt){const e=await Te(game,aq),t=e&&e.turn===game.currentTurn?e.seq+1:1,a=String(game.currentTurn)+" / "+t,n=await async function(e,t,a,n,game,r){const i=[{destination:e[ab],hours:e[ar],km:e.km,reference:r[e[ab]]?.[bP],sea:e[cw],guide:e[aJ]}],s=(e[bq]||[])[aQ](0,10).map(e=>({...e,destination:Pe(e[ab])}))
for(const e of[b1,bd])Re(t,e)&&s[ax]({destination:e,km:110})
const o=s[aj](e=>!V(e[ab])&&!Re(t,e[ab])).map(e=>e[ab]),l=o[ad]?await game.files("Location").getMany(o):[]
for(const u of s){if(u[bg]){const t=u[ar]||a&&Math.max(1,Math[bM](u.km/a))
t>0&&i[ad]<5&&i[ax]({destination:ay,drift:u[bg],hours:t,km:u.km,sea:e[cw],guide:e[aJ]})
continue}const s=u[ab]
if(!V(s)&&!Re(t,s)&&!l[o.indexOf(s)]||R(s)||K(t,s)||i[bi](e=>K(e[ab],s)))continue
if(ap!==e[cw]&&(aN!==e[aJ]||!n?.to[bi](e=>K(e,s))))continue
const c=ye(A(s))
if(ap===e[cw]&&null!=c&&c>8)continue
const d=u.km||r[s]?.km,h=u[ar]||a&&Math.max(1,Math[bM](d/a))
if(h>0&&i[ax]({destination:s,hours:h,km:d,reference:r[s]?.[bP],sea:e[cw],guide:e[aJ]}),i[ad]>=5)break}return i}(je,_e,gt,It,game,_t),r={...d,destination:je[ab],hours:je[ar],km:je.km,ship:pt[ao],plan:!0,stations:Kt},i={id:a,turn:game.currentTurn,time:w[aY],from:Be(w),port:_e,routes:n,roster:vt}
return await $e(game,aq,{...i,seq:t,input:r,chooseDestination:ve,crew:zt.map(e=>e[aB])}),await He(game,a),{waiting:!0,sailing_plan:{...i,ship:pt[ao],destination:je[ab],duration:b4+C(je[ar]),roles:b(Kt),weather:je[aK],aboard:Ut,selected:ve?-1:0,crew:zt,picks:Kt,bonuses:Ht,food:ie(pt).food,water:ie(pt).water,...Ft?{ashore:Ft[bA]()}:{},...qt?{atSeaHours:Qt,paidDays:Xt}:{}},tell_them:"Show the Set sail card and stop. Wait for the player before departing."+Ft+(Ft?kt.every(e=>w[b9][bi](t=>t[aB]===e))?" To take one aboard first, run Challenge Shift with go: "+JSON[bB](kt)+a7:" Go ashore to them first, or sail without them.":"")}}const Zt=e[je[cw]],ea=Zt+t[je[aK]],ta=ap!==je[cw],aa=[],na=[],ra=async(e,t,a,n)=>{const r=Gt[e],i=f[e],s=v(r,e,Ht,t),o=r[bc]&&(l={$name:r[bc][aB]},w[b9][aO](e=>e[aB][ag]()===l[ao][ag]()))
var l
const u=r[bc]?.[aB]||aT,c={reason:i[bs]+" ("+u+(r.cover?", −3":"")+")",against:{value:a,label:"Sea "+a},kind:"check",approach:i.approach}
o&&(c.by=o[aB]),n&&(c.show=n)
const d=await game.roll("1d10"+(h=s,h>=0?"+"+h:String(h)),c)
var h
return{margin:d[bR]-a,total:d[bR],text:i[bs]+a9+u+cF+d[bR]+" vs "+a}},ia=await ra(cK,0,ea),sa=ia[bE]>=0
aa[ax](ia[aI]+(sa?" - sees trouble coming (helm +1)":" - misses it: the crew is SURPRISED by whatever meets the ship this leg")),je.open&&na[ax]("OUT TO SEA: the sea carries the crew to "+je[ab]+". They learn it only when land is in sight.")
let oa,la,ua=1,ca=je[ab]
if(!ta||bJ!==je[aJ]&&aL!==je[aJ]){const e=await ra(aC,S(je[aJ]),ea)
la=b6+e[bR]+bu,oa=x(e[bE],je[aJ]),au===oa&&(je.km||je[ar]*gt)<=({four_blues:100,paradise:500,new_world:733}[je[cw]]||0)&&(oa=cb),aa[ax](e[aI]+" - "+{fast:"a fine course: the leg is a quarter shorter",on:cq,off:"off course: the leg takes half as long again",lost:"LOST"}[oa])}else oa=au,aa[ax](b6+(Gt[aC][bc]?.[aB]||"unassigned")+": no roll - a compass is useless on the Grand Line and there is no Log Pose. The ship is LOST.")
const da=_?.[aA]?_e:_?.[b2]||se(w[ai]?.[b2])||Be(w),ha=(await pt[ck]()).inside,pa=await Se(game,c),fa=pa?.n>0&&pa[av][am]===pt[af]&&pa[b2]===ha?.[af],ma=await Se(game,bb),ga=re?$[cj]||"":_?.[aA]?_e:[!Ct&&da,!fa&&ha?.[ao],ma][aO](e=>e&&V(e))||(Ct?ma&&!u[a_](ma)&&ma:da)||""
if("fast"===oa&&(ua*=.75),cb===oa&&(ua*=1.5),au===oa){ua*=1.25
const e=(await Ce(pt[ao],{nearest:6,around:je[ab],within:(je.km||je[ar]*gt)/2})).nearest.map(e=>e[ab])
let t=(e[ad]?e:je[co]||[])[aj](e=>!(R(e)||K(e,je[ab])||K(e,Be(w))||K(e,ga)))
_?.[aA]&&t[ad]&&(t=(await Ce(pt[ao],{pilot:au,destinations:t[aQ](0,11)})).ports),t[ad]?(ca=t[Math[bK](Math.random()*t[ad])],na[ax]("Wrong course. Landfall will be at "+ca+". Keep it hidden until land is in sight.")):(ca=null,na[ax]("WRONG ISLAND: choose another reachable island near this route except Laugh Tale, Nakrowa and Yari. Reveal it at landfall."))}const wa=ca?ca===je[ab]?St:(await Ce(pt[ao],{place:ca}))[cS]:null,ya=!ca||ca===je[ab]&&!je.open?null:je.open?await Ce(pt[ao],{place:ca,sea:!0}).then(e=>e[cw]||{name:"the open sea",id:null}):{name:je[ab],id:St},ba=await ra(bw,sa?1:0,ea),ka=ba[bE]>=0
ka||(ua*=1.25),aa[ax](ba[aI]+(ka?" - holds her speed":" - loses way: the leg takes a quarter longer"))
const _a="storm"===je[aK]||"rough"===je[aK]&&!ka,va={}
let Sa=pt[aW]||"Good"
if(_a){const e=await ra(bf,0,ea)
if(e[bE]>=0)aa[ax](e[aI]+" - the hull holds")
else if("Poor"===Sa)ua*=1.5,aa[ax](e[aI]+" - already Poor, she is TAKING WATER: the leg takes half as long again and she needs repairs in port")
else{const t=p[Sa]||Sa
aa[ax](e[aI]+" - the hull suffers: condition "+Sa+" -> "+t),Sa=t,va[aW]=t}}const xa=Math.max(1,Math[bM](je[ar]*ua*2)/2),Ta=it(xa,Qt,Xt),$a=xa>=12,Ca=new Map,La=e=>(Ca.has(e.slug)||Ca.set(e.slug,{name:e.row&&ee(e[aw])!==ee(e.slug)?e.slug:e[aw],key:pt[ao]+a9+ft,days:0,no_food:0,no_water:0}),Ca.get(e.slug)),{food:Ma,water:Na}=ie(pt)
let Ia=0
if(Gt.cook[bc]&&$a&&Ta){const e=await ra("cook",0,Zt,aL)
e[bE]>=0?(Ia=Math.ceil(Ut/5),aa[ax](e[aI]+" - stretches the stores by "+Ia+" Food per ration day")):aa[ax](e[aI]+" - no saving")}if(Gt[cm][bc]&&$a){const e=await ra(cm,0,Zt,aL)
if(e[bE]>=0){const t=je.hurt?je.hurt.map(ee):null,a=Et[aj](e=>!t||t[ah](ee(e.slug))||t[ah](ee(e[aw])))
for(const e of a)La(e).heal=!0
aa[ax](e[aI]+" - tends the hurt"+(a[ad]?cF+a.map(e=>e[aw])[bk](bZ)+" each heal 1 Health Increment if below full":": nobody needed it"))}else aa[ax](e[aI]+" - no extra healing")}if(Gt[bN][bc]&&$a){const e=await ra(bN,0,Zt,aL)
if(e[bE]>=0){for(const e of Et)bz!==e[bs]&&(La(e).lift=!0)
aa[ax](e[aI]+" - high spirits: the crew starts the next fight at +1 Valor")}else aa[ax](e[aI]+" - no lift")}const Da=au===oa?ca:je[ab]
let Oa=null,ja=null
const Pa=!!je.open||au===oa
if(ta&&Da&&(aN===je[aJ]||It)){const e=F(Da)
if(R(Da))Oa=Da+cF+E,na[ax](b7+Oa+a7)
else if(e&&P[ah](e[0]))ja=Nt||cJ,na[ax]("Log Pose: unchanged at "+Da+" ("+ja+"). A course learned here is sailed by Vivre Card or Eternal Pose"+Ne+"; it is not the Log Pose's bearing.")
else{const t=e?e[1]:1,a=e?e[2]?e[2][aP](bv):[]:It?It.to[aj](e=>!K(e,Da)):["the next island"],n=null==Dt?null:Dt+Math[bK](xa/24)
Oa=a[ad]?(0===t||null==n?"Set: ":Da+": sets on Day "+(n+t)+", then ")+"points to "+a[bk](cE):Da+cF+(e&&t&&null!=n?"sets on Day "+(n+t)+"; ":"")+E,Oa=Oa[aQ](0,160),na[ax](b7+Oa+a7+(a[ad]?"":" Sail on by Eternal Pose or Vivre Card"+Ne+a7))}}mt.sailed[ax](ft)
for(const e of[...Ca.values()][aj](e=>e.days||e.heal||e.lift))mt.todo[ax](e)
mt[b$][ah](te)||mt[b$][ax](te)
let Ea=null
if(jt[ad]!==Et[ad]||Et[bi]((e,t)=>e!==jt[t])){const e=Et[aj](e=>!e.row&&void 0===e[aR])
if(e[ad]){const t=await game.files("Character").getMany(e.map(e=>e.key))
e.forEach((e,a)=>{e[aR]=t[a]})}const t=[],a=[]
for(const e of Et)if(e.row)t[ax](e.row)
else if(e[aR]){const a=g[aO](t=>Kt[t]===e[aR][ao])
t[ax]({character:{referenceId:e[aR][af],slug:e[aR][ci],fileTypeSlug:aX},role:e[bs]||a&&f[a][bs]||cG})}else a[ax](e[aw])
va[a3]=t,Ea=cH+pt[ao]+"'s aboard list now names "+t[ad]+" people.",a[ad]&&(Ea+=" There are "+a[ad]+" extra mouths without Character sheets.")}mt[b$]=mt[b$][aj](e=>!ne[a_](e[bA]()))
const Ra=Ut-(va[a3]||pt[a3]||[])[ad]
let Aa
if(Ra>0&&mt[b$][ax]("[nameless aboard: "+Ra+"]"),va.notes=function(e){const t=e[b$][aQ](),a=e.sailed[aQ](-5),n=e.counted[aQ](-10)
for(;t[ad]&&!t[t[ad]-1][bA]();)t.pop()
for(const e of a)t[ax]("[sailed: "+e+"]")
for(const e of n)t[ax]("[supplies counted: "+e+"]")
e.short[ad]&&t[ax]("[short of rations: "+e.short[bk](bZ)+"]")
for(const a of e.todo)t[ax](Q(a))
const r=n[b8](a)
for(const a of e.written[aj](e=>{const t=e[aP](ch)[0]
return r[bi](e=>t.endsWith(a9+e))}))t[ax]("[sheet written: "+a+"]")
return t[bk]("\n")}(mt),_||await pt[cd](va),Mt&&(_||va[aW]||Oa&&!Pa)){const e=Mt[aS].map(e=>{if(_?.[aA]&&aF===e[aw])return{...e,text:"East Blue · by hand"}
if(_?.[aA]&&a5===e[aw])return{...e,text:au===oa?"Adrift":"See the sailing card"}
if(_&&aF===e[aw])return{...e,text:je.open?ay:"Sailing for "+je[ab]}
if(_&&a5===e[aw])return{...e,text:"About "+C(xa)}
if(_&&bI===e.kind&&aU===e[aw]){const t=Et[aj](e=>e[aR])[aQ](0,12).map(t=>{const a=Object.keys(Gt)[aO](e=>Gt[e][bc]?.[aB]===t[aR][ao]&&!Gt[e].cover),n=a&&f[a][bs]||t.station||t[bs]||cG,r=(e[a6]||[])[aO](e=>e.ref?.[am]===t[aR][af]||e.ref?.[aB]===t[aR][ao]),i=r?.[aS]?.[aO](e=>aV===e[aw])?.[aI]
return{ref:{name:t[aR][ao],slug:t[aR][ci],referenceId:t[aR][af],fileTypeSlug:aX},fields:[{kind:aI,label:aV,text:Z(i)===n?i:n+" — Main Deck"}]}})
return{...e,entries:t}}return oe(e)?(Oa&&!Pa&&(e=ge(e,pt,bx,Oa)),va[aW]?((e,t,a)=>{const n=me({fields:[e]},t,bl)||"",r=/\b(Excellent|Good|Fair|Poor|Unknown)\b/
return ge(e,t,bl,r[a_](n)?n[ak](r,a):(a+a9+n)[bA]()[aQ](0,160))})(e,pt,Sa):e):e})
_?Aa=e[aj](e=>oe(e)||[aU,aF,a5][ah](e[aw])):await pe(game,Mt,e,pt)}const Wa=[]
Ma<2*Ut&&Wa[ax]("Food "+Ma+bF),Na<2*Ut&&Wa[ax]("Water "+Na+bF),na[ax]("At landfall keep "+pt[ao]+" as the ride and set place to "+(ca?wa||ca:"the island chosen")+a7)
const Fa=[...Ca.values()][aj](e=>e.days||e.heal||e.lift),Ua=We(je.day)??We(w[aY]),Ba=null==Dt||null==Ua?null:Dt+Math[bK]((Ua%1440+60*xa)/1440),za=ae(pt[ao],ca,Ba)
_||await xe(game,a4,za),na.unshift("The leg takes "+C(xa)+(xa!==je[ar]?" instead of "+C(je[ar]):"")+". Advance only time played, up to 24 hours or the time remaining. "+Ye+" after each stretch. Wait for landfall before going ashore."),Wa[ad]&&na[ax]("Low stores: "+Wa[bk](bZ)+a7),sa||na[ax]("Surprised: if a ship, a sea beast or a hazard meets the crew this leg, the other side acts first (an Ambush Round)."),va[aW]&&na[ax](cH+pt[ao]+" is now "+Sa+a7),Ea&&na[ax](Ea),Ft&&na[ax](Ft[bA]()),dt&&na[ax]("Sailed by "+dt+a7)
let Va=null
const Ka=au===oa?ca||"the island chosen for this leg":je[ab]
{let e=0,t=null
try{const a=Et[aj](e=>bz!==e[bs]),n=a[aj](e=>!e[aR])
if(n[ad]){const e=await game.files("Character").getMany(n.map(e=>e.row?e.row[aX]:e.key))
n.forEach((t,a)=>{t[aR]=e[a]||null})}const r=a.map(e=>e[aR])[aj](Boolean)
for(const a of r)a&&(a.bounty||0)>e&&(e=a.bounty,t=a[ao])}catch(t){e=0}const a=i[aO](([t])=>e>=t)
if(a){const n=await game.roll("1d6",{reason:"Pursuers on "+t+"'s "+Math[bM](e/1e6)+"M bounty (they come on "+a[1]+cr});(null!=n[bR]?n[bR]:n.value)<=a[1]&&(Va={bounty:t+" ("+e.toLocaleString("en-US")+" Beri)",who:a[2],lead:s[Math[bK](Math.random()*s[ad])],at:Ka},na[ax]("Pursuers: "+a[2]+" reach "+Ka+cy+t+"'s trail, led by "+Va.lead+". Field them from existing Characters or Monster templates. They arrive during the stay, not at the dock."))}}let Ga,Ha=null,Ja=null
try{const e=(w[a8]||[])[aO](e=>"Next canon event"===e[aB]),t=e&&e[aS][aO](e=>"list"===e.kind&&"Dangers"===e[aw]),a=(t&&t.items||[]).map(e=>String(e[aI]||"")[aP](bv))[aj](e=>e[ad]>=7).map(e=>{const[t,a,n,r,i]=e
return{id:t,scale:a,where:n[aP]("+").map(e=>e[ak](/-/g,a9)),slugs:n[aP]("+"),until:r,chance:Number(i)||0,meet:e[aQ](e[ad]>=8?7:6)[bk](bv)}})[aj](e=>"faction"===e.until||null==Ba||Number(e.until)>=Ba),n=e=>!(au===oa&&!ca)&&e.where[bi](e=>K(Ka,e)),r=re||!Ct&&u[a_](da)?"":ga||(Ct?"":da),i=e=>e.where[bi](e=>K(Ka,e))&&e.where[bi](e=>K(r,e))&&!K(Ka,r),s=a[aO](e=>"island"===e[cs]&&n(e))
if(s){if(Ja=[s.id,s[cs],s.slugs[bk]("+")][bk](bv),Ha={at:Ka,meet:s.meet,how:a$},na[ax]("Canon danger at "+Ka+cF+s.meet+". It is there for this stay: put it in a scene."),!_)try{const a=t.items.map(e=>{const t=String(e[aI]||"")[aP](bv)
t[0]===s.id&&t[ad]>=7&&(t[5]="1")
const a=t[bk](bv)
return{...e,text:a[ad]>160?a[aQ](0,159)+"…":a}}),{name:n,...r}=e
await game.currentState.update({trackers:{"Next canon event":{...r,fields:e[aS].map(e=>e===t?{...e,items:a}:e)}}})}catch(e){}}else{const e=a[aj](e=>"route"===e[cs]&&i(e)||cw===e[cs]&&e.where[ah](je[cw])).sort((e,t)=>t[cu]-e[cu])[0]
if(e&&e[cu]>0){const t=await game.roll("1d6",{reason:"Canon danger in these waters (it comes on "+e[cu]+cr}),a=null!=t[bR]?t[bR]:t.value
Ga=a,a<=e[cu]&&(Ja=[e.id,e[cs],e.slugs[bk]("+")][bk](bv),Ha={at:Ka,meet:e.meet,how:cw===e[cs]?"at sea":"on the route"},na[ax]("Canon danger: "+e.meet+". It finds the crew "+(cw===e[cs]?"during this leg or on landfall at ":"near ")+Ka+a7))}}Ha&&Va&&na[ax]("The pursuers and the canon danger meet the crew in the same scene.")}catch(e){Ha=null}const qa=!_&&Fa[ad]?await Le({ship:pt[ao],elapsedDays:[],ms:Math.max(1,2e3-(Date.now()-m))}):{}
qa.crew?.[ad]&&na[ax]("Sheets: "+qa.crew[bk]("; ")+a7)
const Ya=Pa?null:Re(da,ca),Xa=Math.max(0,Ut-Ia)*Ta,Qa=Ut*Ta
!ha||fa&&pa.no||await xe(game,c,{ship:{slug:pt[ci],referenceId:pt[af],fileTypeSlug:av},from:ha[af],n:fa?1:0})
const Za=_?.[aA]?{id:_.id,autoLeg:ht?ft:null,player:ke[af],deck:Tt||pt[ao],watch:0,span:Math[bM](60*xa),along:0,out:0,clock:We(w[aY]),lost:au===oa,pursuit:Va,dangerKey:Ja,island:a$===Ha?.how?Ha:null,danger:Ha&&a$!==Ha.how?Ha.meet:null}:null,en={...Za?{manual:Za}:{danger:Ha,dangerKey:Ja,pursuit:Va},ship:pt[ao],vesselId:pt[af],from:da,port:ga,destination:je[ab],landfall:ca,landfallId:wa,hours:xa,start:Jt,turn:game.currentTurn,points:Ya,pin:null,day:null,started:!!at||!!re,berth:ha?.[af]||null,rationDays:Xt,...re?{rationStart:Yt}:{},cook:Ia,training:je[aM]?{...je[aM],sea:je[cw]}:null,...Pa?{unseen:{log:Oa}}:{},...ya?{goal:ya}:{},..._?{departure:{shipChanges:va,stations:Aa,onDeck:Ct}}:{}}
if(Za||(en.checks="Cast-off · "+(la||"")+"Helm "+ba[bR]+" vs "+ea,Ga&&(en.seaRoll=Ga)),await et(en,Tt),await $e(game,De,en),await xe(game,bQ,null),await xe(game,"Voyage underway",pt[ao]),_){await $e(game,aq,null),await He(game,"Starting "+_.id)
const e=ke[aD]||{}
await N(ke,e,(e[aG]||[])[aj](e=>e!==_.mark))}const tn=_&&!re?Ge(ga):null,an=(tn?"Send next_call first with only its named inputs. Once clear, resume the voyage. ":"")+$t
return Za?{manual:!0,aboard:Ut,stations:aa,surprised:!sa,...Za[au]?{}:{hours:xa},next_call:tn,tell_them:o(ke)+"Steer by hand. "+an+" Sail keeps time."+(Za[au]?" Lost. Keep landfall hidden.":"")+Ft}:{pursuit:Va,danger:Ha,run_again:qa[cC]||null,next_call:tn,leg:ft,difficulty:ea+" ("+je[cw][ak]("_",a9)+("calm"!==je[aK]?bZ+je[aK]:"")+")",stations:aa,course:{fast:"ahead of time",on:cq,off:"off course",lost:"wrong island"}[oa],landfall:ca,landfall_id:wa,travel_to:ya?ya.id||ya[aB]:wa||ca||null,directions:dt,log_pose:Oa||(ja?"Unchanged: "+ja:null),hours:xa,surprised:!sa,condition:Sa,aboard:Ut,fast_stores:_?{food:Xa,water:Qa,short:Ma<Xa||Na<Qa}:null,rations:"Stores are charged as time passes.",tell_them:_?o(ke)+an+(Pa?" Keep landfall hidden until land is in sight.":"")+Ft:(/^the /i[a_](pt[ao])?"":cH)+pt[ao]+" sails for "+je[ab]+". "+na[bk](a9)}}
