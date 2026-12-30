// $craft {"referenceId":"27e0038f-796d-5a25-91c3-10f5ff6f3812","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="destination",ac="landfall",ad="length",af="$referenceId",ag="toLowerCase",ah="includes",ai="filter",aj="travel",ak="replace",al="tell_them",am="referenceId",an="$name",ao="four_blues",ap="lost",aq="ship",ar="hours",au="push",av="Sail plan",aw="label",ax="Out to sea",ay="departure",az="manual",aA="navigator",aB="name",aC="scene_state",aD="rounded-2xl border border-amber-400/50 p-3",aE="Course & Destination",aF="card_marks",aG="startsWith",aH="text",aI="guide",aJ="none",aK="training",aL="log_pose",aM="split",aN="slice",aO="file",aP="fields",aQ="find",aR="Unassigned",aS="Crew & Stations",aT="Role & Station",aU="condition",aV="character",aW="started",aX="on the island",aY="test",aZ="start",a$="time",a_="sailing_plan",a0="aboard",a1="Landfall due",a2="weather",a3="Voyage & ETA",a4=" ",a5="Known place",a6=".",a7="member",a8="Shell Town",a9="shipwright",bb="font-serif font-bold",bc="some",bd="entries",bf="join",bg="Condition",bh="drift",bi="secondary",bj="routes",bk="rationDays",bl="trackers",bm="place",bn="stopped",bo="courses",bp="location",bq="role",br=" · ",bs="|",bu="helmsman",bv="Log Pose",bw="Prisoner",bx="trim",bz="stringify",bA="sail:",bB="points",bC="margin",bD=" (under 2 days)",bE="fileTypeSlug",bF="LIMIT_EXCEEDED",bG="records",bH="compass",bI="floor",bJ="fromEntries",bK="round",bL="musician",bM="reference",bN="Pending berth",bO="total",bP="eternal_pose",bQ="string",bR="roster",bS="Button",bT="status",bU="cast_off",bV=", ",bW="local_guide",bX="other",bY="landfallId",bZ="Goa Kingdom",b$="from",b_="panel",b0="Estimated ",b1="Navigator ",b2="Log Pose: ",b3="concat",b4="people",b5="off",b6="normalize",b7="update",b8="dressrosa",b9="exec",cb=" | ",cc="$slug",cd="port",cf="input",cg="relations",ch="goal",ci="doctor",cj="passage",ck="Where now",cl="nearby",cm="new_world",cn="on course",co=" or less)",cp="scale",cq="chance",cr="fish-man",cs="sea",cu="Set sail",cv=" on ",cw="Cast off",cx="Forecast",cy="passage:",cz="run_again",cA="paradise",cB=" or ",cC=": ",cD="Deckhand",cE="The ",cF="On Ship",cG="Not set",cH="lookout",cI="#14282a",cJ="#f2cd7a",cK="#f1e6cf",cL="text-sm",cM="default",cN="progress",cO="place_id",cP="stations"
const e={four_blues:6,paradise:8,new_world:10},t={calm:0,rough:2,storm:4},a="The crew has changed. Ask for a new Set sail card.",n=" Sail with plan true",r="The crew has changed. Run"+n+".",i=[[3e8,4,"a Vice Admiral's task force, or hunters of a Warlord's class"],[1e8,3,"a Marine Rear Admiral's squadron, or a famous bounty-hunter crew"],[5e7,2,"a Marine captain's warship, or a bounty-hunter crew"],[1e7,1,"bounty hunters working alone"]],s=["a wanted poster recognised at the last port","a Den Den Mushi report from a ship that passed them","a dock hand who sold their heading","the paper's story of their last fight","a Marine lookout who logged their sails","an informant paid in the last town"],o=e=>e?.[an]?e[an]+" is the player. Omit every **"+e[an]+"** line. Only NPCs may speak. ":"",l=e=>Math[bI]((e+24-12)/24),u=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,c="Leaves port",d=["Sea","Battle Map","Ship"]
async function h(game,e,t,a){if(!e||bp!==e[bE])return!1
if(a[bc](e=>e&&L(e)===L(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!d[ah](t.type)}catch(e){if(e&&bF===e.code)throw e
return!1}}const p={Excellent:"Good",Good:"Fair",Fair:"Poor",Poor:"Poor"},f={navigator:{role:"Navigator",skill:"knowledge",specialty:/navigat|weather/i,approach:"know"},helmsman:{role:"Helmsman",skill:"athletic",specialty:/helm|sailing|seamanship/i,approach:"agility"},lookout:{role:"Lookout",skill:"observation",specialty:null,approach:"notice",bonus:"observation"},shipwright:{role:"Shipwright",skill:"engineering",specialty:/shipwright|carpent/i,approach:"tinker",bonus:"damage_control"},cook:{role:"Cook",skill:"knowledge",specialty:/cook/i,approach:"wild"},doctor:{role:"Doctor",skill:"healing",specialty:null,approach:"tend",bonus:"healing"},musician:{role:"Musician",skill:"empathy",specialty:/music|perform|sing/i,approach:"perform"}},m=["cook","doctor","musician"],g=["navigator","helmsman","lookout","shipwright",...m],w=e=>new Set(e[b4][ai](e=>e.isPlayer).map(e=>ee(e[aB]))[b3]((e[bl][aQ](e=>"Party"===e[aB])?.[aP]||[])[ai](e=>"Player faction"!==e[aw]).flatMap(e=>(e[bd]||[]).map(e=>ee(e.ref?.[aB])))[ai](Boolean)))
function y(e,t,a){const n={...e},r=new Set
t&&(n[t]=a,a&&r.add(ee(a)))
for(const e of g){const a=ee(n[e])
a&&e!==t&&(r.has(a)?n[e]="":r.add(a))}return n}const b=e=>g.map(t=>f[t][bq]+br+(e[t]||aR))
function k(e,t){return Object[bJ](g.map((a,n)=>{const r=e[aQ](e=>e[aB]===t[a])
return[a,{member:r,cover:!r,proficiency:r?.mods[n]||0}]}))}const _=(e,t)=>t[f[e].bonus]||0,v=(e,t,a,n=0)=>e.proficiency+(e.cover?-3:0)+_(t,a)+n,S=e=>[bP,bW][ah](e)?2:aJ===e?-2:0,x=(e,t)=>e>=5?"fast":e>=0?"on":e>=-4||[bP,bW][ah](t)?b5:ap,T=e=>Math[bK](100*e)+"%",$=e=>(e>=0?"+":"")+e
function C(e){const t=Math[bK](2*e)/2
return t<48?t+" hours":Math[bK](t/24*10)/10+" days ("+t+" hours)"}function L(e){return String(e||"")[ag]()[b6]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-+|-+$/g,"")}const M="End the reply at the sailing card.",N=(e,t,a)=>e[b7]({scene_state:{...t,card_marks:a}}),I=game=>game.playerCharacter(),D=game=>game.currentState.get(),O=(game,e)=>game.files("Ship").get(e),P=[["reverse mountain",0,"Whisky Peak"],["twin capes",0,"Whisky Peak"],["whisky peak",1,"Little Garden"],["little garden",365,"Drum Island"],["drum",2,"Alabasta"],["alabasta",3,"Jaya"],["nanohana",3,"Jaya"],["alubarna",3,"Jaya"],["rainbase",3,"Jaya"],["yuba",3,"Jaya"],["jaya",1,"Skypiea"],["mock town",1,"Skypiea"],["skypiea",2,"Long Ring Long Land"],["angel island",2,"Long Ring Long Land"],["upper yard",2,"Long Ring Long Land"],["long ring",2,"Water 7"],["water 7",7,"Thriller Bark"],["thriller bark",1,"Sabaody Archipelago"],["sabaody",0,"Fish-Man Island"],["fish-man island",0,"Raijin Island|Risky Red Island|Mystoria Island"],["raijin island",null,null],["risky red island",null,null],["mystoria island",null,null],["punk hazard",1,"Dressrosa"],["dressrosa",2,null],["zou",null,null],["whole cake",2,"Wano Country"],["wano",3,"Egghead|Elbaf"]],j=["zou"],E="onward course not charted"
function R(e){const t=L(e)
return["laugh-tale","raftel","the-final-island"][ah](t)?"Laugh Tale":"nakrowa"===t?"Nakrowa":"yari"===t?"Yari":null}const A=e=>{if(null!=ye(e))return String(e||"")
const t=L(e),a=z(e)
return a&&a!==t?a[ak](/-/g,a4):String(e||"")},W=e=>A(e)[ag]()[ak]("cactus island","whisky peak")[ak](/dress[\s-]*rosa/g,b8)[ak](/fish[\s-]*man/g,cr),F=e=>{const t=W(e)
return P[aQ](([e])=>t[ah](e))||null}
let U={}
async function B(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b9](String(e&&e.content||""))
return U=t?JSON.parse(t[1]):{},U}const z=e=>{const t=(e=>String(e??"")[ag]()[b6]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""))(e)
return U[t]||t},K=e=>null!=ye(e)||!!F(e)||Object.values(U)[ah](z(e))
function V(e,t){if(z(e)&&z(e)===z(t))return!0
const a=F(e),n=F(t)
if(a||n)return!!a&&!!n&&a[0]===n[0]
const r=L(W(e)),i=L(W(t))
return!!r&&r===i}const G="Nothing was changed. ",H=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],J=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,q="Sheets due"
function Y(e){const t=/day\s*(\d+)/i[b9](String(e||""))
return t?"Day "+Number(t[1]):String(e||"")[bx]()}function X(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const a of String(e||"")[aM]("\n")){const e=a[bx]()
let n=/^\[sailed: (.*)\]$/[b9](e)
n?t.sailed[au](n[1]):(n=/^\[supplies counted: (.*)\]$/[b9](e),n?t.counted[au](Y(n[1])):(n=/^\[short of rations: (.*)\]$/[b9](e),n?t.short=n[1][aM](",").map(e=>e[bx]())[ai](Boolean):(n=/^\[sheet written: (.*)\]$/[b9](e),n?t.written[au](n[1]):(n=J[b9](e),n?t.todo[au]({key:n[1],name:n[2],days:Number(n[3]),no_food:Number(n[4]),no_water:Number(n[5]),heal:"1"===n[6],lift:"1"===n[7]}):t[bX][au](a)))))}return t}const Q=e=>"[sheet to write: "+e.key+cb+e[aB]+cb+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bf](",")+"]"
function Z(e){const t=String(e||"")[aM](/\s[—–-]\s/)[0][bx]()[ag]()
return t&&(H[aQ](e=>e[ag]()===t)||H[aQ](e=>e[ag]()[aM](" / ")[ah](t)))||null}const ee=e=>String(e||"")[ag]()[ak](/['’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""),te="[aboard manifest reconciled]",ae=(e,t,a)=>e+bs+(t||"")+bs+(a??""),ne=/^\[nameless aboard: (\d+)\]$/,re={food:"Food",water:"Water",ammo:"Cannon Ammo"},ie=e=>{const t=e?.supplies||{},a={}
for(const e in re)a[e]=Math.max(0,Math[bI](t[e]||0))
return a},se=e=>{const t=String(e||"")[bx](),a=/#[0-9a-f]{6,}$/i[aY](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[aY](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[aY](t)?t[ak](/#[0-9a-f]+$/i,"")[aM]("-")[ai](Boolean).map(e=>e[0].toUpperCase()+e[aN](1))[bf](a4):e},oe=e=>bG===e.kind&&"Vessel"===e[aw],le=e=>e[bl][aQ](e=>cF===e[aB]),ue=e=>e?.[aP]?.[aQ](oe)?.[bd]||[],ce=e=>[aq,"ship-compartment"][ah](e[bm]?.[aO]?.[bE]),de=(e,t)=>{const a=ue(e)
return a[aQ](e=>e.ref?.[am]===t[af])||a[aQ](e=>!e.ref?.[am]&&[t[an],t[cc]][bc](t=>String(t)[ag]()===String(e.ref?.[aB])[ag]()))},he=(e,t)=>e.map(e=>{const a=oe(e)&&(de({fields:[e]},t)||{fields:[{kind:aH,label:bg,text:t[aU]||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[aB]?a.ref:{fileTypeSlug:aq,name:t[an],referenceId:t[af]}}]}:e}),pe=(game,e,t,a)=>{const{name:n,...r}=e
return de(e,a)&&game.currentState.update({trackers:{"On Ship":{...r,fields:he(t,a)}}})},fe=(e,t)=>{const a=le(e)
return!a||!de(a,t)&&ue(a)[bc](e=>e.ref?.[aB])?null:a},me=(e,t,a)=>de(e,t)?.[aP]?.[aQ](e=>e[aw]===a)?.[aH],ge=(e,t,a,n)=>{const r=de({fields:[e]},t),i=(e=[],t)=>e[bc](e=>e[aw]===a)?e:[...e,t]
return{...e,each:i(e.each,{kind:aH,label:a,text:cG}),entries:(e[bd]||[]).map(e=>e!==r?e:{...e,fields:i(e[aP],{kind:aH,label:a}).map(e=>e[aw]===a?{...e,text:n}:e)})}},we=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],ye=e=>{const t=(e=>String(e||"")[ag]()[ak](/dress[\s-]*rosa/g,b8)[ak](/fish[\s-]*man/g,cr))(e),a=we[aQ](([e])=>t[ah](e))
return a?a[1]:null},be="Script Memory",ke=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_e=async(game,e,t)=>{const a=await ke(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bz](n))}
async function ve(game,e,t,a){const n=await ke(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[b7]({[e]:r})}const Se=(game,e)=>_e(game,"marks",e),xe=(game,e,t)=>ve(game,"marks",e,t),Te=(game,e)=>_e(game,"jobs",e),$e=(game,e,t)=>ve(game,"jobs",e,t),Ce=(e,t)=>scripts.sailPlan({by:"sail",ship:e,...t}),Le=({ship:e,extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o})=>Ce(e||"",{at_sea:{extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o}}),Me="someone who knows the way (guide local_guide)",Ne=" (guide eternal_pose) or with a guide (guide local_guide)",Ie=e=>{throw new Error(e)},De="Sail voyage",Oe="Sail confirmation",Pe=[[.77,.35],[.774,.362],[.769,.378],[.765,.401],[.76,.419]],je=e=>/^shells? town$/i[aY](se(e))?a8:se(e)
async function Ee(game,e,t){const a=await(async(game,e)=>{const t=await(async(game,e)=>{const t=e[bm]?.[aO]
return ce(e)?aq===t[bE]?t:(await game.files("Ship Compartment").get(t))?.ship:null})(game,e),a=t&&await game.files("Ship").get(t)
return a?.[an]||""})(game,e)
return a?t&&a!==t?"":je(await Se(game,a5)):je(Be(e))}function Re(e,t){const a=e=>/^(?:dawn island|goa kingdom)$/i[aY](String(e)),n=e=>/^shells? town$/i[aY](String(e))
return a(e)&&n(t)?Pe:n(e)&&a(t)?[...Pe].reverse():null}const Ae=e=>Number.isSafeInteger(e)&&e>=0
function We(e){const t=e?.[aw]??e,a=bQ==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b9](t)
if(!a)return null
let n=+a[2]
if(a[4]?!n||n>12:n>23)return null
a[4]&&(n=n%12+("pm"===a[4][ag]()?12:0))
const r=60*(24*+a[1]+n)+ +a[3]
return Ae(r)?r:null}const Fe="(sea|ocean|water|waters)",Ue="^(straight |head |heading |sail |sailing )?(out )?(to|into|onto"
function Be(e){return e[bm]?e[bm][aB]:e[aj]?e[aj][b$]:null}const ze=async(game,e,t)=>t[b$]===Be(e)||!e[aj]&&!!t[cd]&&t[cd]===await Ee(game,e,t[aq]||t[cf][aq]),Ke=e=>e[bl][aQ](e=>"Sail confirmation"===e[aB]),Ve=e=>Ke(e)?.[aP][0]?.[aH],Ge=e=>"Run Next Canon Event with leaving true"+(e?" and island "+e:"")+a6,He=(game,e)=>game.currentState.update({trackers:{[Oe]:e?{hidden:!0,lasts:"game",fields:[{kind:aH,label:"Plan",text:e}]}:null}}),Je=(e,t)=>(e?.[aC]?.[aF]||[])[aQ](e=>e[aG](bA+t+bs))
async function qe(game){const e=await Se(game,c)
if(!e||e.n>3||e.turn!==game.currentTurn)return!1
try{const t=await O(game,e[aq]),a=t&&(await t[cg]()).inside
a&&a[af]===e[b$]&&await t.unlink(a)}catch(t){return await xe(game,c,{...e,n:4,no:1}),!1}return await xe(game,c,null),!0}const Ye="Run Sail with progress true",Xe=Ye+" again to finish the ",Qe="The ship's record has left her old port. Go on with the scene.",Ze=Ye+" again. It takes the ship's record out of her old port."
async function et(e,t){const a=!(!e.unseen&&!e[ch]),n=e[az]?.[ap]||e[ch]&&e[ch][aB]!==e[ab],r=await Ce(e[aq],{origin:e[cd]||e[b$]!==e[aq]&&e[b$]||"?",place:n?ax:e[ab]})
e.chart=r.chart||{id:t||e[aq],name:e[aq],deck:!0},(a||n)&&(e[bB]=e.day=e.anchor=null,e[az]&&(e[az].at=null)),r.pin&&(e.pin=r.pin,e[bB]=e.anchor=null),e[bB]||(e[bB]=r[bB]||null),!e[bB]&&r[aZ]&&(e.anchor=r[aZ])}function tt(a,n){const{crew:r,picks:i,weather:s,bonuses:o}=a,l=k(r,y(i)),u=e[n[cs]],c=u+t[s],d=(e,t=0,a=c)=>((e,t)=>Math.min(1,Math.max(0,(11+e-t)/10)))(v(l[e],e,o,t),a),h=ao!==n[cs]&&[bH,aJ][ah](n[aI]),p=Array[b$]({length:10},(e,t)=>h?ap:x(t+1+v(l[aA],aA,o,S(n[aI]))-c,n[aI])),w=p[ai](e=>ap!==e)[ad]/10,b=d(cH),C=b*d(bu,1)+(1-b)*d(bu),L="storm"===s?1-d(a9):"rough"===s?(1-C)*(1-d(a9)):0,M={navigator:T(w)+" intended port · "+T(p[ai](e=>b5===e)[ad]/10)+" delayed",helmsman:T(C)+" keeps speed · +25% time on a miss",lookout:T(1-b)+" surprise if trouble appears · +1 to helm if spotted",shipwright:T(L)+" risk of hull strain",cook:T(d("cook",0,u))+" chance to stretch food",doctor:T(d(ci,0,u))+" chance to tend injuries",musician:T(d(bL,0,u))+" chance of +1 Valor next fight"}
return g.map(e=>{const t=l[e],a=aA===e?S(n[aI]):0,r=_(e,o)
if(!t[a7]&&m[ah](e))return f[e][bq]+" · Unassigned"
const i=[$(t.proficiency)+" proficiency",t.cover&&"−3 unassigned",r&&$(r)+" ship",a&&$(a)+" guidance"][ai](Boolean)[bf](br)
return f[e][bq]+br+i+cb+M[e]})}const at=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),nt=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),rt=(e,t)=>ao===t?.[cs]&&!t[bh]&&null!=We(e[a$])&&!!Re(e[cd],t[ab]),it=(e,t=0,a=0)=>Math.max(0,l(e+t)-a)
async function st(game,e,t){const n=await D(game);(!e||e.accepted||Ve(n)!==e.id||e[a$]!==n[a$]||!await ze(game,n,e)||n[aj]||t&&e[cd]!==await Ee(game,n,e[aq]))&&Ie("This course has changed. Ask for the current sailing card.")
const r=await I(game)
r&&w(n).has(ee(r[an]))||Ie("Only a Party player can choose.")
const{roster:i}=await Ce(e[aq])
return i!==e[bR]&&Ie(a),r}async function ot(game,e,t,a,n){const r=t[aC]||{}
return await N(t,r,(r[aF]||[])[ai](e=>!e[aG](bA+a.id+bs))),Ve(e)===a.id&&await He(game),await $e(game,av,null),{waiting:!0,tell_them:n}}export default defineScript({visibility:"player",description:"Run with plan true to open the route card, even without a port. After a card press, follow Do First's step.",beforeNarrationTrigger:"The crew plots a leg, pushes off, asks to set sail or continues at sea.",afterNarrationTrigger:"When the crew is sailing quietly aboard their ship at sea, run with watch_card true.",input:{watch_card:{type:"boolean",optional:true,description:"Reopen the next quiet watch without advancing."},restock:{type:"object",optional:true,description:"Food and water fished, hunted or plundered, with its source.",properties:{food:{type:"integer",optional:true,minimum:0,maximum:100},water:{type:"integer",optional:true,minimum:0,maximum:100},source:{type:"string"}}},plan:{type:"boolean",optional:true,description:"True to open the route card."},cast_off:{type:"boolean",optional:true,description:"After Set sail. Pass this alone."},resolved:{type:"boolean",optional:true,description:"With progress after a paused watch's encounter or shortage is settled."},departed:{type:"string",optional:true,description:"With progress to repair a missing or invalid start. Use Day N, HH:MM."},progress:{type:"boolean",optional:true,description:"Plays the time passed."},ship:{type:"string",optional:true,description:"Defaults to the current vessel."},leg:{type:"string",optional:true,description:"The leg's own name. Leave out."},destination:{type:"string",optional:true,description:"Port the player named. Omit for nearby choices."},courses:{type:"array",optional:true,description:"Other reachable ports.",items:{type:"object",properties:{destination:{type:"string"},km:{type:"number",optional:true,minimum:1},hours:{type:"number",optional:true,minimum:1}}}},km:{type:"number",optional:true,minimum:1,description:"If the chart has none."},hours:{type:"number",optional:true,minimum:1,description:"Calm voyage time instead of km."},sea:{type:"string",optional:true,enum:["four_blues","paradise","new_world"],description:"Leave out."},weather:{type:"string",enum:["calm","rough","storm"],default:"calm",description:"The sea today."},guide:{type:"string",optional:true,enum:["compass","log_pose","eternal_pose","local_guide","none"],description:"eternal_pose includes Vivre Cards."},confirmed_course:{type:"object",optional:true,description:"Established evidence for Laugh Tale, Nakrowa or Yari.",properties:{source:{type:"string",description:"How the crew confirmed the bearings."},readings:{type:"array",optional:true,items:{type:"string"},description:"Sources of all four deciphered Road Poneglyph readings."},nakrowa_established:{type:"boolean",optional:true,description:"Established in play."},yari_approach:{type:"string",optional:true,enum:["Paradise","South-East Calm Belt","South Blue"]},belt_passage:{type:"string",optional:true,description:"How the vessel crosses the Calm Belt."}}},training:{type:"object",optional:true,description:"Train Tier 1→2 for 3 days with a Tier 2+ mentor aboard, once per mentor per sea.",properties:{trainee:{type:"string"},mentor:{type:"string"},source:{type:"string",description:"The Source Kit's name."}}},nearby:{type:"array",optional:true,items:{type:"string"},description:"Nearby Location names for a missed landfall."},stations:{type:"object",optional:true,description:"Names aboard, one role each.",properties:{navigator:{type:"string",optional:true},helmsman:{type:"string",optional:true},lookout:{type:"string",optional:true},shipwright:{type:"string",optional:true},cook:{type:"string",optional:true},doctor:{type:"string",optional:true},musician:{type:"string",optional:true}}},aboard:{type:"array",optional:true,items:{type:"string"},description:"Named manifest including prisoners."},extra_mouths:{type:"integer",optional:true,minimum:0,description:"Aboard without a Character file."},day:{type:"string",optional:true,description:"Defaults to the game clock."},ms:{type:"integer",optional:true,minimum:100,description:"Leave out."},dock:{type:"string",optional:true,description:"Leave out."},hurt:{type:"array",optional:true,items:{type:"string"},description:"Doctor's patients; defaults to all."}},card(e){const t=e.helm||e[cj]
return t?function(e){return nt({bgColor:cI,className:aD},[at(e[aq],cJ,bb),...e.image?[nt({bgImage:e.image,bgImageFit:"contain",className:"w-full h-52"})]:[],...e.meter?[{type:"Meter",props:e.meter}]:[],...e.note?[at(e.note,cK,cL)]:[],...e.options.map(({heading:t,label:a,turn:n,update:r})=>({type:bS,props:{label:a,turn:n||"Continue the sea journey by hand. "+a,variant:!1===r?cM:bi},on:{press:t?{action:"steer",params:{heading:t,key:e.key}}:{action:"sailOn",params:{update:r}}}}))])}(t):e[a_]?function(e){const{ship:t,routes:a,selected:n,crew:r,panel:i,weather:s,aboard:o,accepted:l}=e,u=y(e.picks),c=a[n],d=e=>at(e,cJ,bb),h=e=>at(e,cK,cL),p=(e,t,a)=>({type:bS,props:{label:e,variant:bi},on:{press:{action:"choose",params:{kind:t,value:a}}}}),m=(e,t,a,n=bi,r)=>({type:bS,props:{label:e,turn:t,variant:n,disabled:r},on:{press:{action:"castOff",params:a}}}),w=e=>nt({className:"flex-1 min-w-48"},e),b=((e,t)=>nt({gap:aJ,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/a2ff93ad-f678-43f1-b441-80336482403b",className:"self-center w-72 max-w-full h-28 shrink-0 pl-6 pt-6"},[at(t,"#6b321e","text-xs tracking-wide uppercase"),at(e,"#244846","max-w-32 line-clamp-2 text-lg font-serif font-bold leading-tight")]))(t,l&&c?"Course confirmed":cu),k=e=>nt({bgColor:cI,className:aD},[b,...e])
if(l)return k([h(c?.[ab]||"")])
const _=e=>nt({gap:"xs",className:"border-l border-amber-400/50 pl-2"},e),v=[d("Destination"),p(c?.[ab]||"Choose destination",b_,ab),ab===i?_(a.map((e,t)=>e[bh]?null:p(e[ab],i,String(t)))):null,d("Crew stations"),...g.flatMap(e=>{const t=p(f[e][bq]+br+(u[e]||aR),b_,e)
return i!==e?[t]:[t,_([p(aR,e,""),...r.map(t=>{const a=g[aQ](e=>u[e]===t[aB])
return p(t[aB]+(a&&a!==e?" · move from "+f[a][bq]:""),e,t[aB])})])]}),rt(e,c)?m("Steer by hand","Set sail by hand for "+c[ab]+a6,{manual:!0}):null,m(cu,"Set sail for "+(c?.[ab]||"")+cv+t+a6,{},cM,!c),a[bc](e=>e[bh])?m(cw,cw+(e[cd]?" from "+e[cd]:"")+cv+t+", no port chosen.",{open:!0}):null],S=c?it(c[ar],e.atSeaHours,e.paidDays)*o:0,x=[h(s+" weather · "+o+" aboard"),e.ashore?h(e.ashore):null],T="Food "+e.food+" · Water "+e.water,$=c?[d(cx),h((c.km?c.km+" km · ":"")+C(c[ar])+" estimated"),c[bM]?h("Chart reference · "+c[bM]):null,...x,h(T+" · About "+S+" of each for this course"),...tt(e,c).map(h)]:[d(cx),...x,h(T)]
return k([nt({direction:"horizontal",gap:"lg",className:"flex-wrap"},[w(v),w($)])])}(e[a_]):null},actions:{sailOn:{input:{update:{type:"boolean"}},startsTurn:true,async run({update:e},{game,result:t}){const a=t.helm,n=t[cj]||a,r=n?.update_key,i=" Ask for a new sailing card.",s=n?.key?await scripts.sailPlan({by:"press",ship:n[aq],turn:game.currentTurn}):{why:"Already pressed. Say Continue."},o=s[cj],l=!o||o.meter?.[aw]!==n.meter?.[aw]||a&&!e||e&&!r?s.why||"This card is out of date."+i:o.key!==n.key||a&&o.turn!==n.turn?"An older card. Use the newest one, or ask for a new one.":o.update_key!==r&&"That offer has passed."+i
l&&Ie(l)
const u=await I(game),c=u[aC]||{},d=(c[aF]||[])[ai](e=>!(e[aG](cy)||r&&e[aG]("wu:")))
return r&&d[au]("wu:"+r+(e?":yes":":no")),await N(u,c,[...d,cy+o.turn]),{passage:{ship:n[aq],note:e?"World Update requested":"Under way",options:[]},tell_them:"Run Do First."}}},choose:{input:{kind:{type:"string"},value:{type:"string"}},async run({kind:e,value:t},{game,result:a}){const n=a[a_]
if(await st(game,n),b_===e&&(ab===t||g[ah](t)))return{...a,sailing_plan:{...n,panel:t}}
if(ab===e&&/^\d+$/[aY](t)&&n[bj][Number(t)]){const e=n[bj][Number(t)]
return{...a,sailing_plan:{...n,selected:Number(t),destination:e[ab],duration:b0+C(e[ar]),panel:null}}}(!g[ah](e)||t&&!n.crew[bc](e=>e[aB]===t))&&Ie("Choose someone aboard, or leave the station open.")
const r=y(n.picks,e,t)
return{...a,sailing_plan:{...n,picks:r,roles:b(r),panel:null}}}},steer:{input:{heading:{type:"string"},key:{type:"string"}},startsTurn:true,async run({heading:e,key:t},{game,result:a}){const n=await Te(game,De),r=n?.[az],i=await D(game),s=await I(game)
r&&!r.done&&!r.stop&&a.helm?.options?.[ad]&&t===a.helm.key&&t===(e=>[e.id,e.watch,e.clock][bf](bs))(r)&&(e=>e.done||e.stop?[]:e[ap]?[bh]:["ahead",...e.along||e.out?["back"]:[],...e.out<e.limit?["east"]:[]])(r)[ah](e)&&!i[aj]&&We(i[a$])===r.clock||Ie("Old or changed course. Ask for the current watch.")
const o=await Ce(n[aq],{pilot:bT})
o[a0]||Ie(o.pause||"Return aboard before steering."),s&&s[af]===r.player&&w(i).has(ee(s[an]))||Ie("Only the player at the helm can steer.")
const l=s[aC]||{},u=l[aF]||[]
return u[bc](e=>e[aG]("watch:"))&&Ie("Already ordered. Wait for the next watch."),await N(s,l,[...u,"watch:"+t+bs+e]),{helm:{...a.helm,options:[],note:"Heading ordered."},tell_them:Ye+a6}}},castOff:{input:{manual:{type:"boolean",optional:true},open:{type:"boolean",optional:true}},startsTurn:true,async run({manual:e,open:t},{game,result:n}){const r=n[a_],i=t?r[bj].findIndex(e=>e[bh]):r.selected,s=await st(game,r,e)
e&&!rt(r,r[bj][i])&&Ie("Steer only on the marked coast with a clock."),r[bj][i]||Ie("Choose a destination first.")
const o=s[aC]||{}
Je(s,r.id)&&Ie("This course was already confirmed.")
const l=y(r.picks),u=g.map(e=>{const t=l[e]
if(!t)return 0
const n=r.crew.findIndex(e=>e[aB]===t)
return n<0&&Ie(a),n+1}),c=(o[aF]||[])[ai](e=>!e[aG](bA))
return await N(s,o,[...c,bA+r.id+bs+i+bs+u[bf](a6)+(e?"|hand":"")]),{...n,sailing_plan:{...r,selected:i,picks:l,roles:b(l),accepted:!0},tell_them:"Run Do First. Run Sail with cast_off true. Follow its next_call first."}}}},async run(e,t){const{restock:a,...n}=e
if(!a||!(e.plan||e[cN]||e[bU]||e.watch_card||e.day))return lt(e,t)
const r=await lt({restock:{...a,again:!0},ship:e[aq]},t),i=await lt(n,t)
return{...i,tell_them:r[al][ak](/ Play on\.$/,"")+a4+(i[al]||"")}}})
async function lt(d,{game}){const m=Date.now(),w=await D(game)
let _=d[bU]?await Te(game,av):null
const T=!!_&&!w[aj]&&!!Je(await I(game),_.id),$=(!d.day||w[bm]||w[aj]||w[b4]?.[ad]||d[ab]||d.plan)&&await Te(game,De),P=e=>scripts.sailPlan({by:e,ship:$?.[aq]||"",turn:game.currentTurn}),z=async()=>$?.[aq]||(await scripts.shop({crew_ship:!0})).ship,H=async e=>Ie((await Ce(e||"",{say:"noShip"})).note),J=async e=>e||await z()||H()
if(d.watch_card){const e=Ve(w)?.[aG](game.currentTurn+" /"),t=await P(e||!$?"wu":"reopen"),a=!t.wu&&!t.held&&(t.on||e)
return a||t.wu||t.held||!Object.keys(t)[ad]?{tell_them:a?a.endsWith?.(bs)?"Keep this reply's sailing card. Follow the step in the earlier Sail result.":M:t.wu?"End the reply at the World Update card.":"No sailing card is open now. "+(t.step||($?"Follow Do First's step.":"No voyage is underway. Play on."))}:t}if(d.restock)return Ce(d[aq]||await z(),{restock:d.restock})
if(d[bU]&&!_&&$?.[ay]&&!$[az]&&!$[aW]&&!w[aj]){const e=(await Se(game,ck))?.sail
return{next_call:e&&e===Ve(w)?Ye+a6:Ge($[cd])}}const Y={waiting:!0,tell_them:"Set the exact scene time in Day N, HH:MM format. Ask if unknown. Then retry Sail with cast_off true."},re=T&&$?.[aW]&&null!=_.changeFrom&&_.changeFrom===$[aZ]
if($?.[az]||d[cN]||$&&(T||!d.plan||w[aj])){const e=async()=>T&&(await Ce(_[cf][aq]))[bR],t=await e()
if(T){if(null==We(w[a$]))return Y
if(_[a$]!==w[a$]||!await ze(game,w,_)||Ve(w)!==_.id||t!==_[bR])return ot(game,w,await I(game),_,t!==_[bR]?r:"The saved voyage is unchanged. For a new course, run"+n+a6)}if(!re){const t=[],{changing:a,...n}=await async function(game,e,t,a,n,r,i){const s=Date.now(),o=await Te(game,De)
if(!o)return await qe(game)?{voyage:null,tell_them:Qe}:Ce(r[aq]||"",{pilot:"dock"})
const{started:d,pin:p,day:f}=o,m=()=>$e(game,De,o),g=()=>O(game,o[aq])
let{aboard:w,sea:y,board:b,start:k,pause:_}=await Ce(o[aq],{pilot:bT,...r[cN]&&r.departed?{departed:r.departed}:{}})
if(_)return{voyage:{},tell_them:_}
const v=!Ae(o[aZ]),S=!(d||v||o[bk]||null!=f||p||o.advance||o[bn]),x=d&&w&&(!o.chart||o.resume),T=w||y
x&&delete o.resume
const $=!o.chart&&(x||e[aj]||o[ay]||o[az]||u[aY](e[bm]?.[aB]))
if($&&await et(o,o[az]?.deck),(x||$||v)&&(o[aZ]=k,await m()),null!=o[bn]&&r.resolved&&o[bn]<game.currentTurn&&(delete o[bn],o.danger=null,await m()),o[az]){const t=o[az][ap]&&!o[ac]&&r[ab]
t&&await B(game)
const a=await Ce(o[aq],{pilot:"step",resolved:r.resolved,...t&&![o[b$],o[ab]][bc](e=>V(e,t))?{place:t}:{}})
if(a.pause)return{voyage:{manual:!0},tell_them:a.pause}
if(a.order){const e=await I(game),t=e[aC]
await N(e,t,t[aF][ai](e=>e!==a.order))}a[a$]&&(await game.currentState.update({time:a[a$]}),e={...e,time:a[a$]}),a.docked||JSON[bz](o)!==JSON[bz](a.voyage)&&(Object.assign(o,a.voyage),d&&await m())}const C=o[az]
let M,P=e[bm],j=ce(e)
try{M=n&&aJ!==n?JSON.parse(n):null}catch(e){M=void 0}const E=We(e[a$])
let A=E-k,W=A/60,F=C?C.done:W>=o[ar]
const U=w&&F&&!C?.stop?aJ===n?null:M&&M[af]?M:await async function(game,e,t){const a=We(t)
if(!e||!e[aq]||null!==a&&null!=e[aZ]&&(a-e[aZ])/60<e[ar]-.5)return null
let n=null
try{const t=await game.files("Ship").get(e[aq])
n=t&&(await t[cg]()).inside}catch(e){if([bF,"CONFLICT","SERVER_ERROR"][ah](e&&e.code))throw e
return null}return n&&n[an]&&n[af]!==e.berth&&![e[cd],e[b$]][bc](e=>e&&L(e)===L(n[an]))&&await h(game,{referenceId:n[af],slug:n[cc],fileTypeSlug:bp},n[an],[e[ac],e[ab],e[ch]?.[aB]])?n:null}(game,o,e[a$]):null
U&&(!C||o[ac]&&L(U[an])===L(o[ac]))&&(P={name:U[an],file:{referenceId:U[af],slug:U[cc],fileTypeSlug:bp}},j=!1),await B(game)
const z=e=>!!e&&V(P[aB],e)
P&&!j&&!e[aj]&&(F||d)&&o[ch]&&z(o[ab])&&!z(o[ac])&&(o.askedTurn!==game.currentTurn&&Object.assign(o,{askedTurn:game.currentTurn,asked:(o.asked||0)+1}),(t||o.asked>2)&&Object.assign(o,{landfall:o[ab],landfallId:o[ch].id,goal:null}),await m())
const G=!U&&T||P&&!j&&!z(o[ac])&&(u[aY](P[aB])||!!o[ac]&&z(o[ch]?.[aB])),H=o[cd]??o[b$]??"",J=P&&K(H)&&K(P[aB]),Y=!!P&&(P[aO]?!!U||!j&&!G&&await h(game,P[aO],P[aB],[o[ac],o[ab]]):K(P[aB])||z(H)||z(o[ac])||z(o[ab])),Q=P&&!j&&Y&&!G&&(d||!z(H)&&(J||F||z(o[ac]))),Z=!e[aj]&&Q&&F,ee=async(e,t)=>(await Ce(o[aq],{note:{kind:e,here:P?P[aB]:"",port:H,from:o[b$]||H,destination:o[ab],hours:o[ar],landfall:o[ac]||"",set:o[bY]||o[ac]||"",goal:o[ch]?o[ch][aB]:o[ac]||o[ab],aim:b,...t}})).note,te=t=>scripts.shop({voyage_end:{due:!(!U&&!C),ashore:!(!Q||e[aj]),port:t||""}}),ne=async a=>{await te()
const n=await Se(game,c)
return 0===n?.n&&await xe(game,c,null),!t&&Ke(e)&&await He(game),{voyage:null,tell_them:await ee(t?"dropped":a)}},re=()=>({elapsed:W,hours:o[ar]}),ie=!(!o.unseen&&!o[ch]),le=ie?null:o[ac],ue=async()=>{o.left||(o.left=!0,await m())},de=se(e[aj]?.to||Z&&P[aB])
let me=e[aj]&&!V(de,o[ac]||o[ab])&&!(o[ch]&&V(de,o[ch][aB]))
if(t&&!d){if(!Z||o[ac]&&!z(o[ac]))return ne()
o[ac]=o[ac]||P[aB]}if(!(C||Q||d||e[aj]||T)){if(G)await ue()
else if(P&&(z(H)||o[ay]&&!o.left&&!j&&!P[aO]&&!K(P[aB]))&&o.turn!==game.currentTurn&&(o.left||W>=6))return ne(o.left?"back":"waited")
const e=Math.max(0,Math.ceil(o[ar]-(W||0)))
return{voyage:{elapsed:W,hours:o[ar],left:o[ar],landfall:le},tell_them:await ee(o[ac]?G?F?"sight":cs:"depart":ap,{left:e,aboard:!!j,stay:!o.left,closes:!!j||!P||z(H)||!P[aO]&&!K(P[aB]),port_hours:6})}}const we=e[aj]&&/\b(sea|ship|boat|sail)/i[aY](e[aj].via||""),ye=se(e[aj]?.[b$]),be=!ye||V(ye,o[b$])||L(ye)===L(o[aq])||!!o[ay]?.onDeck,ke=we&&be
if(o[ay]&&Z&&(me=!V(de,o[ac])),o[ay]&&!o[ac]&&(ke||Z)&&(me=!de||V(de,o[ab])||V(de,o[b$])||R(de)||!await game.files("Location").get(de),me||(o[ac]=de,o[bY]=(await Ce(o[aq],{place:de}))[cO])),!C&&!T&&o[ay]&&(!ke&&!Z||me)){const t=!e[aj]&&Q?P[aB]:"",a=Math.ceil(o[ar]-(W||0))
return t&&!d&&J&&o[ac]&&o.turn!==game.currentTurn&&!z(o[ac])?ne("ashore"):(we&&await ue(),{voyage:{hours:o[ar],landfall:le},tell_them:await ee(t&&a>0&&(o[ac]?z(o[ac]):!z(o[ab]))?"early":!t||!o[ac]&&z(o[ab])?be?aj:aZ:"elsewhere",ye?{left:a,origin:ye}:{left:a})})}const _e=Q&&!e[aj]||me||t
if(o[ay]){const a=Ve(e),n=!C&&!_e&&!e[aj]&&a&&await Se(game,ck)
if(n&&n.asked===a){const e=o.held||=[],t=game.currentTurn
if(e[ah](t)||e[ad]<2&&e[au](t)&&(await m(),1))return{tell_them:"The ship stays in port: a port ruling is open.",next_call:n.ask+" Then run Sail with progress true."}
i[au]("No port ruling came, so the ship sails. This port's open events still wait for a ruling: Next Canon Event asks again on its next run.")}S&&!C&&ke&&ye&&!me&&(o[aZ]=k=E,A=W=0,F=!1)
const r=o[ay],s=await g()
s||Ie("Find "+o[aq]+" before continuing the confirmed voyage."),await s[b7](r.shipChanges)
const l=fe(e,s),u=t?{}:{[Oe]:null}
if(l&&r[cP]){const{name:e,...t}=l
u[cF]={...t,fields:he(l[aP].map(e=>r[cP][aQ](t=>t[aw]===e[aw])||e),s)}}await game.currentState.update({trackers:u}),_e||await xe(game,a1,ae(o[aq],C?"":o[ac],C?null:Math[bI]((k+60*o[ar])/1440))),X(r.shipChanges.notes).todo[ad]&&await((game,e)=>xe(game,q,e||null))(game,s[an]),delete o[ay],o[aW]=!0,await m()}const ve=C?C.watch:W/24,Me=o[bk],Ne=o.rationStart??k,Pe=l(((F?k+60*o[ar]:E)-Ne)/60)
let je
if(null!=Me&&(T||d||e[aj]||Q)){let e=Math.max(Me,Math.min(Pe,Me+7))
if(!t&&o.shortTurn===game.currentTurn&&e>Me)return{voyage:re(),tell_them:await ee("short")}
const n=Array[b$]({length:Math.max(0,e-Me)},(e,t)=>"Day "+(Math[bI](Ne/1440)+Me+t))
if((n[ad]||await Se(game,q))&&(je=await Le({ship:o[aq],elapsedDays:n,cook:o.cook,stopOnShortage:!t,ms:Math.max(1,(a||2e3)-(Date.now()-s))})),je?.[ap])return await te(),await xe(game,a1,null),{tell_them:je[al]+a4+je.step}
const r=!t&&je?.went_without?.[ad]
if(r&&(e=Me+n.indexOf(je.day)+1,n.splice(e-Me),o.shortTurn=game.currentTurn,C&&(C.stop="Play the crew's response to the shortage. "+(C.stop||""),C[bn]=game.currentTurn)),n[ad]&&o[aK]){const{training:e}=await Ce(o[aq],{practice:{trainee:o[aK].trainee,mentor:o[aK].mentor,source:o[aK].source,sea:o[aK][cs],labels:n}})
je={...je,training:e,tell_them:[je?.[al],e.note][ai](Boolean)[bf](a4)},e.done&&(o[aK]=null)}if(e>Me&&(o[bk]=e,await m()),r&&!C)return{...je,run_again:null,voyage:re(),tell_them:je[al]+a4+je.step}
if(e<Pe||je?.[cz])return{...je,run_again:Xe+"elapsed days."}}if(!x&&d&&!_e&&!je&&!F&&await qe(game)&&!C){const e=(o[bB]||o.anchor)&&(o.day!==ve||!o.pin||!o.vesselId)
return{voyage:{elapsed:W,hours:o[ar],landfall:le},tell_them:Qe,...e?{run_again:Ye+" to refresh the ship pin."}:{}}}const Ee=async()=>!d&&await async function(game,e){return!(!e||e.n>3)&&(e.turn===game.currentTurn||(await xe(game,c,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,await Se(game,c))?{run_again:Ze}:{}
if(a&&Date.now()-s>a-500)return{...je,voyage:re(),run_again:Xe+"voyage."}
let Re=""
if(_e||e[aj]||T&&o[aW]){const a=await Ce(o[aq],{pilot:"pin",..._e&&Q&&!e[aj]?{place:P[aB]}:{},turn:A})
if(a.warning){if(Re=a.warning,_e&&p&&!t&&!o.pinTried)return o.pinTried=!0,await m(),{...je,voyage:re(),run_again:Ye+" to remove the offshore marker.",tell_them:(je?.[al]||"")+Re}}else a.pin&&(o.pin=a.pin,o.day=ve)
_e&&Q&&!e[aj]&&(a.pending&&await xe(game,bN,a.pending),a.log&&await(await g())[b7]({notes:a.log}))}if(_e){if(t&&d&&T&&!Q)return await m(),{...je,changing:!0,tell_them:(je?.[al]||"")+Re}
if(Q&&o.berth&&P[aO]?.[am]===o.berth){const e=await Se(game,c)
e?.[b$]===o.berth&&e[aq][am]===(await g())?.[af]&&await xe(game,c,null)}if(Q&&!e[aj]&&await xe(game,a5,P[aB]),o.unseen?.log&&!me&&z(o[ac])){const e=await D(game),t=await g(),a=t&&fe(e,t)
a&&await pe(game,a,a[aP].map(e=>oe(e)?ge(e,t,bv,o.unseen.log):e),t)}await te(Q&&!e[aj]&&(z(o[ac])?o[ac]:P[aB]))
const a=await Ee(),n=await ee(me&&we?"redirect":me?"course":"over")
return{...je,...a,voyage:null,tell_them:(je?.[al]?je[al]+a4:"")+n+Re}}if(e[aj]&&!o[aW]&&(o[aW]=!0),o[aW]===d&&o.pin===p&&o.day===f||await m(),null!=o[bn])return{...je,...await Ee(),voyage:re(),tell_them:"Play the encounter at sea. "+o.danger.meet+" When settled, run Sail with progress true and resolved true."}
if(C){const e=await Ce(o[aq],{pilot:"report"})
return{...je,...await Ee(),voyage:{manual:!0},...e,tell_them:[je?.[al],e[al],Re][ai](Boolean)[bf](a4)}}if(T&&F&&!o[ac]){const e=se(r[ab])
if(!e||R(e)||[H,o[ab]][bc](t=>t&&V(e,t))||!(o[bY]=(await Ce(o[aq],{place:e}))[cO]))return{...je,voyage:re(),tell_them:await ee("pick")}
o[ac]=e,await m()}const Fe=F?0:Math.max(0,60*o[ar]-A)/60,Ue=Fe&&(y||e[aj])
return{...je,...await Ee(),voyage:{...re(),left:Fe,landfall:Fe?le:o[ac]},tell_them:(je?.[al]?je[al]+a4:"")+(Ue?b+a4:"")+await ee(0!==Fe?"going":o[ac]?o[ch]?"reveal":ac:ap,{hidden:ie})+Re}}(game,w,T,d.ms,d.dock,d,t)
if(t[0]&&(n[al]=(t[0]+a4+(n[al]||""))[bx]()),n.voyage&&!n[cz]){if($&&!$[az]&&!T&&!d.ms){const e=await P("card")
e.held?n[al]=("Show no sailing card this reply. "+(n[al]||""))[bx]():Object.assign(n,e)}return n[cj]?.key&&$.updateAsked!==game.currentTurn&&(n[al]+=" Finish any pending calendar check. "+M),n}return T&&await $e(game,av,{..._,roster:await e(),...a?{changeFrom:$[aZ]}:{}}),T?{...n,run_again:a?"Run Sail with cast_off true again to change course.":"Run Sail with cast_off true again: the old voyage is closed first, then she leaves."}:n}{const e=await Ce($[aq],{pilot:bT})
if(e.pause||!e[a0]&&!e[cs]||$[aq]!==_[cf][aq])return{waiting:!0,tell_them:e.pause||"Return to the original ship and run"+n+a6}}}let be
if(d[bU]){if(null==We(w[a$]))return Y
be=await I(game)
const e=_&&Je(be,_.id),t=e?.[aM](bs),a=t&&_[bj]?.[Number(t[1])],r=t?t[2]?.[aM](a6).map(Number):null,i=r?.[ai](Boolean),s=a&&r?.[ad]===g[ad]&&r.every(e=>Number.isInteger(e)&&e>=0&&e<=_.crew[ad])&&new Set(i).size===i[ad]
if("hand"===t?.[3]&&(!rt(_,a)||_[cd]!==await Ee(game,w,_[cf][aq])))return{waiting:!0,tell_them:"The port or course changed. Run"+n+" to reopen Set sail."}
if(s&&bQ==typeof _[bR]&&Ve(w)===_?.id&&_[a$]===w[a$]&&await ze(game,w,_)&&!w[aj]){const n=Object[bJ](g.map((e,t)=>[e,_.crew[r[t]-1]||""])),i=Number(t[1])?[]:_[cf][cl]||[]
d={..._[cf],...Number(t[1])?{leg:void 0}:{},...a,stations:n,nearby:i[b3](_[bj].map(e=>e[ab]))},_.mark=e,_[az]="hand"===t[3]}else{if(!_||w[aj]||!await ze(game,w,_))return{waiting:!0,tell_them:"Run"+n+" to reopen Set sail. Add destination when the player named a port."}
d={..._[cf],plan:!0,..._.chooseDestination?{destination:void 0,courses:_[bj]}:{}},_=null}}if(d.plan&&!d[bh]&&d[ab]){await B(game)
const e=await async function(e,game){const t=String(e||"")[bx](),a=new RegExp(Ue+"|toward|towards|for) (the )?","i")
if(!a[aY](t)&&!new RegExp("^((the )?open "+Fe+"|wherever)\\b","i")[aY](t))return null
const n=t[aM](/[,;:!?\u2014\u2013]|\s-\s|\bthen\b|\btowards?\b|\bnear\b/i).map(e=>e[bx]()[ak](a,"")[bx]()),r=async e=>{if(K(e))return!0
try{return!!await game.files("Location").get(e)}catch(e){return!1}}
for(const e of[...new Set(n)][ai](Boolean)[aN](0,4))if(await r(e))return e
return null}(d[ab],game)
e?d={...d,destination:e}:function(e){const t=String(e||"")[bx]()[ag](),a="(?=\\s*$|\\s*[,.;:!?—–]|\\s+-\\s|\\s+wherever\\b)"
return t===ax[ag]()||new RegExp(Ue+") (the )?(open )?"+Fe+a)[aY](t)||new RegExp("^(the )?open "+Fe+a)[aY](t)||/^wherever the (wind|sea|current|tide)s?\b/[aY](t)||/^(anywhere|nowhere|no port|at sea)$/[aY](t)}(d[ab])&&(d={...d,destination:void 0,courses:void 0,km:void 0,hours:void 0})}const ke=_?.[az]?_[cd]:_||w[aj]||$?.[aW]&&ce(w)?"":await Ee(game,w,d[aq])
if(d.plan&&!d[ab]&&!d[bo]?.[ad]){const e=[bZ,a8][aQ](e=>Re(ke,e)),t=await J(d[aq])
await O(game,t)||await H(t)
const{nearest:a}=await Ce(t,{nearest:5}),n=(a||[])[ai](t=>!(R(t[ab])||ye(A(t[ab]))>8||e&&t.island===L(e))).map(({island:e,...t})=>t),r=(e?[{destination:e,km:110}]:[])[b3](n)[aN](0,4),i=n[Math[bI](Math.random()*n[ad])]
i&&r[au]({destination:ax,km:i.km,drift:i[ab]}),r[ad]&&(d={...d,ship:t,courses:r})}const _e=!d[ab]&&!!d[bo]?.[ad]
if(_e&&(d={...d,...d[bo][0],courses:d[bo][aN](1)}),!d[ab]){if(d.plan)return{waiting:!0,tell_them:(await Ce("",{say:"noPorts"})).note}
let e
try{return await Le({...d,crew:!d[aq]&&await z()})}catch(t){if($||w[aj]||!ce(w)||w[bl]?.[bc](e=>"Valor combat"===e[aB])||(e=await Te(game,av))?.[a$]===w[a$]||Object[bd](d)[bc](([e,t])=>a2!==e&&null!=t)||!/no day at sea due/[aY](t.message))throw t}return lt(e&&await ze(game,w,e)?{cast_off:!0}:{plan:!0},{game})}await B(game)
const ve={...d},Pe=e=>String(e||w[a$]?.[aw]||w[a$]||"")[aM](",")[0]
ve[bh]&&ax===ve[ab]&&(ve.leg||(ve.leg=Pe()+a4+(w[bm]?.[aB]||"")+" out to sea"),ve.open=!0,ve[ab]=ve[bh])
const tt=w[aj]&&/\b(sea|ship|boat|sail)/i[aY](w[aj].via||""),at=!_&&!tt
ve[ab]=je(ve[ab]),_||!tt||V(se(w[aj].to),ve[ab])||Ie("Keep Craft's current destination, "+se(w[aj].to)+". Resolve that route first."),Array.isArray(ve[cl])&&(ve[cl]=ve[cl].map(se))
const nt=R(ve[ab])
nt&&await scripts.sailPlan({by:"bearing",ship:"",place:nt,guide:ve[aI],confirmed_course:ve.confirmed_course})
const st=w[bm]?.[aB]
if(st&&V(st,ve[ab])&&Ie(G+"The ship is already at "+st+". A move along one coast needs no Sail."),!nt&&!K(ve[ab])){const e=async e=>{try{return await game.files(e).get(ve[ab])}catch(e){return!0}}
if(!await e("Location")&&!await e("Ship")){const e=function(e){const t=String(e||"")[ag]()[b6]("NFD")[ak](/[\u0300-\u036f]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,a4)[bx](),a=(e,t)=>{let a=[...Array(t[ad]+1).keys()]
for(let n=1;n<=e[ad];n++){const r=[n]
for(let i=1;i<=t[ad];i++)r[i]=Math.min(a[i]+1,r[i-1]+1,a[i-1]+(e[n-1]!==t[i-1]))
a=r}return a[t[ad]]}
let n=null,r=4
for(const e of we.map(e=>e[0])[b3](Object.keys(U).map(e=>e[ak](/-/g,a4)))){const i=a(t,e)
i<r&&(r=i,n=e)}return n&&n[ak](/\b[a-z]/g,e=>e.toUpperCase())}(ve[ab])
Ie(G+"No place called "+ve[ab]+a6+(e?" Did you mean "+e+"?":"")+" Run Sail again with destination: <an existing island's name>.")}}if(ve[aq]=await J(ve[aq]),!ve[cs]){const e=ye(A(ve[ab])),t=String(le(w)?.[aP][aQ](e=>"Current Sea"===e[aw])?.[bd]?.[0]?.ref?.[aB]||"")
ve[cs]=null==e?/new world/i[aY](t)?cm:/paradise|grand/i[aY](t)?cA:ao:e<=8?ao:/fish-?man|punk|dress|zou|whole cake|wano|egghead|elbaf/i[aY](W(ve[ab]))||e>=20?cm:cA}ve[aI]||(ve[aI]=ao===ve[cs]?bH:aL)
const ut=F(ve[ab]),ct=ut&&["punk hazard","zou"][ah](ut[0])?(await Ce(ve[aq],{needle:ut[0],place:ve[ab],guide:ve[aI]})).directions:null,dt=!ve.leg
ve.leg||(ve.leg=(Pe(ve.day)+a4+(_?.[az]?ke:w[bm]?.[aB]||"")+" to "+ve[ab])[ak](/\s+/g,a4))
const ht=await O(game,ve[aq])
ht||await H(ve[aq])
let pt=String(ve.leg)[bx]()
pt[ad]>80&&(pt=pt[aN](0,72)+"#"+([...pt].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261)>>>0).toString(36))
const ft=X(ht.notes)
ft.sailed[bc](e=>e[ag]()===pt[ag]())&&Ie("The leg '"+pt+"' has already been sailed: use its result. A new leg: run Sail again with leg: \""+pt[aN](0,70)+' 2".')
const mt=ht.speed||ht.base_speed
at&&!ve[ar]&&!ve.km&&Re(ke,ve[ab])&&(ve.km=110)
const gt=[ve,...(at&&ve[bo]||[])[aN](0,10)][ai](e=>!e.km&&!e[ar]).map(e=>je(e[ab])),{aboard:wt,ashore:yt,shore:bt,distances:kt,roster:_t,place_id:vt,on_deck:St,deck_id:xt,boarding:Tt}=await Ce(ht[an],{destinations:gt,place:se(ve[ab])}),$t=ce(w)
if($t&&!St&&Ie(G+"Run Sail for the vessel the crew is aboard."),_&&_[bR]!==_t)return ot(game,w,be,_,r)
const Ct=kt[ve[ab]]
Ct?.[aB]&&(ve[ab]=Ct[aB]),ve[ar]||ve.km||(ve.km=Ct?.km),!ve[ar]&&ve.km&&mt&&(ve[ar]=Math.max(1,Math[bK](ve.km/mt))),ve[ar]||Ie(G+"No measured route to "+ve[ab]+". Use a charted route, or give known km or hours.")
let Lt=fe(w,ht)
!_||de(Lt,ht)&&!ue(le(w))[1]||(await Ce(ht[an],{on_ship:!0}),Lt=fe(await D(game),ht))
const Mt=me(Lt,ht,bv),Nt=function(e){const t=String(e||""),a=/sets on Day (\d+)/[b9](t),n=/points to (.+?)\.?$/[b9](t)
return t&&n?{setDay:a?Number(a[1]):null,to:n[1][aM](cB),text:t}:t[ah](E)?{setDay:a?Number(a[1]):null,to:[],at:t[aM](":")[0][bx](),text:t}:null}(Mt),It=(()=>{const e=/day\s*(\d+)/i[b9](String(ve.day||""))
if(e)return Number(e[1])
if(w[a$]&&Number.isInteger(w[a$].day))return w[a$].day
const t=/day\s*(\d+)/i[b9](String(w[a$]&&w[a$][aw]||w[a$]||""))
return t?Number(t[1]):null})()
!nt||aL!==ve[aI]||Nt&&Nt.to[bc](e=>V(e,ve[ab]))||Ie(G+"The ship has no recorded bearing to "+nt+". Use the confirmed independent course."),aL===ve[aI]&&ao!==ve[cs]&&Nt&&(null!=Nt.setDay&&null!=It&&It<Nt.setDay&&Ie(G+"The Log Pose is still recording this island: it sets on Day "+Nt.setDay+" (today is Day "+It+"). Wait, sail by an Eternal Pose, follow "+Me+", or sail with guide none."),Nt.to[ad]||Ie(G+"The Log Pose has recorded "+(Nt.at||"this island")+", but this world charts no onward course from there, so it cannot confirm "+ve[ab]+". Use an Eternal Pose or Vivre Card (guide eternal_pose) or "+Me+a6),Nt.to[bc](e=>V(e,ve[ab]))||Ie(G+"The Log Pose points to "+Nt.to[bf](cB)+", not "+ve[ab]+". Sail there, use an Eternal Pose for "+ve[ab]+", or follow "+Me+a6))
const Dt=function(e){const t=e&&e[aP][aQ](e=>bG===e.kind&&aS===e[aw]),a=t&&t[bd]||[],n=new Set,r=[]
for(const e of a){const t=e.ref&&e.ref[aB]
if(!t||n.has(t[ag]()))continue
n.add(t[ag]())
const a=(e[aP]||[])[aQ](e=>aH===e.kind&&aT===e[aw])
r[au]({name:t,role:Z(a&&a[aH])})}return r}(Lt),Ot=(ht[a0]||[])[ai](e=>e&&e[aV]).map(e=>{const t=e[aV],a=(n=t)?bQ==typeof n?ee(n[aM]("#")[0]):n[cc]||n.slug||ee(n[an]||""):""
var n
const r=t[am]&&w[b4][aQ](e=>e[aO]&&e[aO][am]===t[am]),i=Dt[aQ](e=>ee(e[aB])===ee(a)||r&&e[aB]===r[aB])
return{key:t,slug:a,label:i&&i[aB]||r&&r[aB]||a,role:e[bq],station:i&&i[bq],row:e}}),Pt=e=>{const t=Ot[aQ](t=>ee(t.slug)===ee(e)||ee(t[aw])===ee(e))
if(t)return t
const a=Dt[aQ](t=>ee(t[aB])===ee(e))
return{key:e,slug:ee(e),label:e,role:a&&a[bq],row:null}}
let jt=Ot[aN]()
if(ve[a0]&&ve[a0][ad]?jt=ve[a0].map(Pt):jt[ad]||ft[bX][ah](te)||(jt=Dt.map(e=>Pt(e[aB]))),!ve[a0]?.[ad]||ce(w))for(const e of wt)jt[bc](t=>ee(t[aw])===ee(e[aB])||t.key[am]===e[aO][am])||jt[au]({...Pt(e[aB]),key:e[aO],role:"Passenger"})
const Et=new Set
jt=jt[ai](e=>{const t=e.key[am]||e.slug
return!(!t||Et.has(t)||(Et.add(t),0))})
const Rt=jt[ai](e=>bw!==e[bq]),At=await game.files("Character").getMany(Rt.map(e=>e.key))
Rt.forEach((e,t)=>{e[aO]=At[t]||null}),jt=jt[ai](e=>!yt[ah](e[aO]?.[af]||e.key[am])&&!yt[ah](ee(e[aw])))
const Wt=bt[ad]?" Staying ashore: "+bt[bf](bV)+a6:""
jt[ad]||Ie("Nobody is aboard the "+ht[an]+" to sail her. Name everyone aboard in aboard.")
const Ft=jt[ad]+(ve.extra_mouths||0),Ut=jt[ai](e=>e[aO]),Bt=Ut.map(e=>({name:e[aO][an],mods:g.map(t=>function(e,t){const a=f[t],n=e.challenge_rolls||[],r=n[aQ](e=>e.key===a.skill)
let i=r?.proficiency_bonus||0
const s=n.map(e=>String(e.note||""))[bf](bV)
if(a.specialty){const e=s[aM](bV)[ai](e=>a.specialty[aY](e)).map(e=>Number(/^\+(\d+) /[b9](e)?.[1]||0))
i=Math.max(i,...e)}return i}(e[aO],t))})),zt=ve[cP]||{},Kt=y(Object[bJ](g.map(e=>{const t=Object.hasOwn(zt,e),n=t?Ut[aQ](t=>ee(t[aO][an])===ee(zt[e])):Ut[aQ](t=>t.station===f[e][bq])||Ut[aQ](t=>!t.station&&((e,t)=>e[aO]&&(e[aO].crew_role||[])[ad]?e[aO].crew_role[ah](t):e[bq]===t)(t,f[e][bq]))
return _&&t&&zt[e]&&!n&&Ie(a),[e,n?.[aO][an]||""]})))
1===Ut[ad]&&!Object.hasOwn(zt,aA)&&g.every(e=>!Kt[e])&&(Kt[aA]=Ut[0][aO][an])
const Vt=k(Bt,Kt),Gt=ht.facility_bonuses||{},Ht=We(w[a$]),Jt=re||at&&$?.[aW]&&$[aq]===ht[an]&&(St||u[aY](w[bm]?.[aB]))&&null!=Ht&&Ae($[aZ])&&Ht>=$[aZ],qt=Jt?$.rationStart??$[aZ]:Ht,Yt=Jt&&$[bk]||0,Xt=(Ht-qt)/60
if(at){const e=await Te(game,av),t=e&&e.turn===game.currentTurn?e.seq+1:1,a=String(game.currentTurn)+" / "+t,n=await async function(e,t,a,n,game,r){const i=[{destination:e[ab],hours:e[ar],km:e.km,reference:r[e[ab]]?.[bM],sea:e[cs],guide:e[aI]}],s=(e[bo]||[])[aN](0,10).map(e=>({...e,destination:je(e[ab])}))
for(const e of[bZ,a8])Re(t,e)&&s[au]({destination:e,km:110})
const o=s[ai](e=>!K(e[ab])&&!Re(t,e[ab])).map(e=>e[ab]),l=o[ad]?await game.files("Location").getMany(o):[]
for(const u of s){if(u[bh]){const t=u[ar]||a&&Math.max(1,Math[bK](u.km/a))
t>0&&i[ad]<5&&i[au]({destination:ax,drift:u[bh],hours:t,km:u.km,sea:e[cs],guide:e[aI]})
continue}const s=u[ab]
if(!K(s)&&!Re(t,s)&&!l[o.indexOf(s)]||R(s)||V(t,s)||i[bc](e=>V(e[ab],s)))continue
if(ao!==e[cs]&&(aL!==e[aI]||!n?.to[bc](e=>V(e,s))))continue
const c=ye(A(s))
if(ao===e[cs]&&null!=c&&c>8)continue
const d=u.km||r[s]?.km,h=u[ar]||a&&Math.max(1,Math[bK](d/a))
if(h>0&&i[au]({destination:s,hours:h,km:d,reference:r[s]?.[bM],sea:e[cs],guide:e[aI]}),i[ad]>=5)break}return i}(ve,ke,mt,Nt,game,kt),r={...d,destination:ve[ab],hours:ve[ar],km:ve.km,ship:ht[an],plan:!0,stations:Kt},i={id:a,turn:game.currentTurn,time:w[a$],from:Be(w),port:ke,routes:n,roster:_t}
return await $e(game,av,{...i,seq:t,input:r,chooseDestination:_e,crew:Bt.map(e=>e[aB])}),await He(game,a),{waiting:!0,sailing_plan:{...i,ship:ht[an],destination:ve[ab],duration:b0+C(ve[ar]),roles:b(Kt),weather:ve[a2],aboard:Ft,selected:_e?-1:0,crew:Bt,picks:Kt,bonuses:Gt,food:ie(ht).food,water:ie(ht).water,...Wt?{ashore:Wt[bx]()}:{},...Jt?{atSeaHours:Xt,paidDays:Yt}:{}},tell_them:"Show the Set sail card and stop. Wait for the player before departing."+Wt+(Wt?bt.every(e=>w[b4][bc](t=>t[aB]===e))?" To take one aboard first, run Challenge Shift with go: "+JSON[bz](bt)+a6:" Go ashore to them first, or sail without them.":"")}}const Qt=e[ve[cs]],Zt=Qt+t[ve[a2]],ea=ao!==ve[cs],ta=[],aa=[],na=async(e,t,a,n)=>{const r=Vt[e],i=f[e],s=v(r,e,Gt,t),o=r[a7]&&(l={$name:r[a7][aB]},w[b4][aQ](e=>e[aB][ag]()===l[an][ag]()))
var l
const u=r[a7]?.[aB]||aR,c={reason:i[bq]+" ("+u+(r.cover?", −3":"")+")",against:{value:a,label:"Sea "+a},kind:"check",approach:i.approach}
o&&(c.by=o[aB]),n&&(c.show=n)
const d=await game.roll("1d10"+(h=s,h>=0?"+"+h:String(h)),c)
var h
return{margin:d[bO]-a,total:d[bO],text:i[bq]+a4+u+cC+d[bO]+" vs "+a}},ra=await na(cH,0,Zt),ia=ra[bC]>=0
ta[au](ra[aH]+(ia?" - sees trouble coming (helm +1)":" - misses it: the crew is SURPRISED by whatever meets the ship this leg")),ve.open&&aa[au]("OUT TO SEA: the sea carries the crew to "+ve[ab]+". They learn it only when land is in sight.")
let sa,oa,la=1,ua=ve[ab]
if(!ea||bH!==ve[aI]&&aJ!==ve[aI]){const e=await na(aA,S(ve[aI]),Zt)
oa=b1+e[bO]+br,sa=x(e[bC],ve[aI]),ap===sa&&(ve.km||ve[ar]*mt)<=({four_blues:100,paradise:500,new_world:733}[ve[cs]]||0)&&(sa=b5),ta[au](e[aH]+" - "+{fast:"a fine course: the leg is a quarter shorter",on:cn,off:"off course: the leg takes half as long again",lost:"LOST"}[sa])}else sa=ap,ta[au](b1+(Vt[aA][a7]?.[aB]||"unassigned")+": no roll - a compass is useless on the Grand Line and there is no Log Pose. The ship is LOST.")
const ca=_?.[az]?ke:_?.[b$]||se(w[aj]?.[b$])||Be(w),da=(await ht[cg]()).inside,ha=await Se(game,c),pa=ha?.n>0&&ha[aq][am]===ht[af]&&ha[b$]===da?.[af],fa=await Se(game,a5),ma=re?$[cd]||"":_?.[az]?ke:[!$t&&ca,!pa&&da?.[an],fa][aQ](e=>e&&K(e))||($t?fa&&!u[aY](fa)&&fa:ca)||""
if("fast"===sa&&(la*=.75),b5===sa&&(la*=1.5),ap===sa){la*=1.25
const e=(await Ce(ht[an],{nearest:6,around:ve[ab],within:(ve.km||ve[ar]*mt)/2})).nearest.map(e=>e[ab])
let t=(e[ad]?e:ve[cl]||[])[ai](e=>!(R(e)||V(e,ve[ab])||V(e,Be(w))||V(e,ma)))
_?.[az]&&t[ad]&&(t=(await Ce(ht[an],{pilot:ap,destinations:t[aN](0,11)})).ports),t[ad]?(ua=t[Math[bI](Math.random()*t[ad])],aa[au]("Wrong course. Landfall will be at "+ua+". Keep it hidden until land is in sight.")):(ua=null,aa[au]("WRONG ISLAND: choose another reachable island near this route except Laugh Tale, Nakrowa and Yari. Reveal it at landfall."))}const ga=ua?ua===ve[ab]?vt:(await Ce(ht[an],{place:ua}))[cO]:null,wa=!ua||ua===ve[ab]&&!ve.open?null:ve.open?await Ce(ht[an],{place:ua,sea:!0}).then(e=>e[cs]||{name:"the open sea",id:null}):{name:ve[ab],id:vt},ya=await na(bu,ia?1:0,Zt),ba=ya[bC]>=0
ba||(la*=1.25),ta[au](ya[aH]+(ba?" - holds her speed":" - loses way: the leg takes a quarter longer"))
const ka="storm"===ve[a2]||"rough"===ve[a2]&&!ba,_a={}
let va=ht[aU]||"Good"
if(ka){const e=await na(a9,0,Zt)
if(e[bC]>=0)ta[au](e[aH]+" - the hull holds")
else if("Poor"===va)la*=1.5,ta[au](e[aH]+" - already Poor, she is TAKING WATER: the leg takes half as long again and she needs repairs in port")
else{const t=p[va]||va
ta[au](e[aH]+" - the hull suffers: condition "+va+" -> "+t),va=t,_a[aU]=t}}const Sa=Math.max(1,Math[bK](ve[ar]*la*2)/2),xa=it(Sa,Xt,Yt),Ta=Sa>=12,$a=new Map,Ca=e=>($a.has(e.slug)||$a.set(e.slug,{name:e.row&&ee(e[aw])!==ee(e.slug)?e.slug:e[aw],key:ht[an]+a4+pt,days:0,no_food:0,no_water:0}),$a.get(e.slug)),{food:La,water:Ma}=ie(ht)
let Na=0
if(Vt.cook[a7]&&Ta&&xa){const e=await na("cook",0,Qt,aJ)
e[bC]>=0?(Na=Math.ceil(Ft/5),ta[au](e[aH]+" - stretches the stores by "+Na+" Food per ration day")):ta[au](e[aH]+" - no saving")}if(Vt[ci][a7]&&Ta){const e=await na(ci,0,Qt,aJ)
if(e[bC]>=0){const t=ve.hurt?ve.hurt.map(ee):null,a=jt[ai](e=>!t||t[ah](ee(e.slug))||t[ah](ee(e[aw])))
for(const e of a)Ca(e).heal=!0
ta[au](e[aH]+" - tends the hurt"+(a[ad]?cC+a.map(e=>e[aw])[bf](bV)+" each heal 1 Health Increment if below full":": nobody needed it"))}else ta[au](e[aH]+" - no extra healing")}if(Vt[bL][a7]&&Ta){const e=await na(bL,0,Qt,aJ)
if(e[bC]>=0){for(const e of jt)bw!==e[bq]&&(Ca(e).lift=!0)
ta[au](e[aH]+" - high spirits: the crew starts the next fight at +1 Valor")}else ta[au](e[aH]+" - no lift")}const Ia=ap===sa?ua:ve[ab]
let Da=null,Oa=null
const Pa=!!ve.open||ap===sa
if(ea&&Ia&&(aL===ve[aI]||Nt)){const e=F(Ia)
if(R(Ia))Da=Ia+cC+E,aa[au](b2+Da+a6)
else if(e&&j[ah](e[0]))Oa=Mt||cG,aa[au]("Log Pose: unchanged at "+Ia+" ("+Oa+"). A course learned here is sailed by Vivre Card or Eternal Pose"+Ne+"; it is not the Log Pose's bearing.")
else{const t=e?e[1]:1,a=e?e[2]?e[2][aM](bs):[]:Nt?Nt.to[ai](e=>!V(e,Ia)):["the next island"],n=null==It?null:It+Math[bI](Sa/24)
Da=a[ad]?(0===t||null==n?"Set: ":Ia+": sets on Day "+(n+t)+", then ")+"points to "+a[bf](cB):Ia+cC+(e&&t&&null!=n?"sets on Day "+(n+t)+"; ":"")+E,Da=Da[aN](0,160),aa[au](b2+Da+a6+(a[ad]?"":" Sail on by Eternal Pose or Vivre Card"+Ne+a6))}}ft.sailed[au](pt)
for(const e of[...$a.values()][ai](e=>e.days||e.heal||e.lift))ft.todo[au](e)
ft[bX][ah](te)||ft[bX][au](te)
let ja=null
if(Ot[ad]!==jt[ad]||jt[bc]((e,t)=>e!==Ot[t])){const e=jt[ai](e=>!e.row&&void 0===e[aO])
if(e[ad]){const t=await game.files("Character").getMany(e.map(e=>e.key))
e.forEach((e,a)=>{e[aO]=t[a]})}const t=[],a=[]
for(const e of jt)if(e.row)t[au](e.row)
else if(e[aO]){const a=g[aQ](t=>Kt[t]===e[aO][an])
t[au]({character:{referenceId:e[aO][af],slug:e[aO][cc],fileTypeSlug:aV},role:e[bq]||a&&f[a][bq]||cD})}else a[au](e[aw])
_a[a0]=t,ja=cE+ht[an]+"'s aboard list now names "+t[ad]+" people.",a[ad]&&(ja+=" There are "+a[ad]+" extra mouths without Character sheets.")}ft[bX]=ft[bX][ai](e=>!ne[aY](e[bx]()))
const Ea=Ft-(_a[a0]||ht[a0]||[])[ad]
let Ra
if(Ea>0&&ft[bX][au]("[nameless aboard: "+Ea+"]"),_a.notes=function(e){const t=e[bX][aN](),a=e.sailed[aN](-5),n=e.counted[aN](-10)
for(;t[ad]&&!t[t[ad]-1][bx]();)t.pop()
for(const e of a)t[au]("[sailed: "+e+"]")
for(const e of n)t[au]("[supplies counted: "+e+"]")
e.short[ad]&&t[au]("[short of rations: "+e.short[bf](bV)+"]")
for(const a of e.todo)t[au](Q(a))
const r=n[b3](a)
for(const a of e.written[ai](e=>{const t=e[aM](cb)[0]
return r[bc](e=>t.endsWith(a4+e))}))t[au]("[sheet written: "+a+"]")
return t[bf]("\n")}(ft),_||await ht[b7](_a),Lt&&(_||_a[aU]||Da&&!Pa)){const e=Lt[aP].map(e=>{if(_?.[az]&&aE===e[aw])return{...e,text:"East Blue · by hand"}
if(_?.[az]&&a3===e[aw])return{...e,text:ap===sa?"Adrift":"See the sailing card"}
if(_&&aE===e[aw])return{...e,text:ve.open?ax:"Sailing for "+ve[ab]}
if(_&&a3===e[aw])return{...e,text:"About "+C(Sa)}
if(_&&bG===e.kind&&aS===e[aw]){const t=jt[ai](e=>e[aO])[aN](0,12).map(t=>{const a=Object.keys(Vt)[aQ](e=>Vt[e][a7]?.[aB]===t[aO][an]&&!Vt[e].cover),n=a&&f[a][bq]||t.station||t[bq]||cD,r=(e[bd]||[])[aQ](e=>e.ref?.[am]===t[aO][af]||e.ref?.[aB]===t[aO][an]),i=r?.[aP]?.[aQ](e=>aT===e[aw])?.[aH]
return{ref:{name:t[aO][an],slug:t[aO][cc],referenceId:t[aO][af],fileTypeSlug:aV},fields:[{kind:aH,label:aT,text:Z(i)===n?i:n+" — Main Deck"}]}})
return{...e,entries:t}}return oe(e)?(Da&&!Pa&&(e=ge(e,ht,bv,Da)),_a[aU]?((e,t,a)=>{const n=me({fields:[e]},t,bg)||"",r=/\b(Excellent|Good|Fair|Poor|Unknown)\b/
return ge(e,t,bg,r[aY](n)?n[ak](r,a):(a+a4+n)[bx]()[aN](0,160))})(e,ht,va):e):e})
_?Ra=e[ai](e=>oe(e)||[aS,aE,a3][ah](e[aw])):await pe(game,Lt,e,ht)}const Aa=[]
La<2*Ft&&Aa[au]("Food "+La+bD),Ma<2*Ft&&Aa[au]("Water "+Ma+bD),aa[au]("At landfall keep "+ht[an]+" as the ride and set place to "+(ua?ga||ua:"the island chosen")+a6)
const Wa=[...$a.values()][ai](e=>e.days||e.heal||e.lift),Fa=We(ve.day)??We(w[a$]),Ua=null==It||null==Fa?null:It+Math[bI]((Fa%1440+60*Sa)/1440),Ba=ae(ht[an],ua,Ua)
_||await xe(game,a1,Ba),aa.unshift("The leg takes "+C(Sa)+(Sa!==ve[ar]?" instead of "+C(ve[ar]):"")+". Advance only time played, up to 24 hours or the time remaining. "+Ye+" after each stretch. Wait for landfall before going ashore."),Aa[ad]&&aa[au]("Low stores: "+Aa[bf](bV)+a6),ia||aa[au]("Surprised: if a ship, a sea beast or a hazard meets the crew this leg, the other side acts first (an Ambush Round)."),_a[aU]&&aa[au](cE+ht[an]+" is now "+va+a6),ja&&aa[au](ja),Wt&&aa[au](Wt[bx]()),ct&&aa[au]("Sailed by "+ct+a6)
let za=null
const Ka=ap===sa?ua||"the island chosen for this leg":ve[ab]
{let e=0,t=null
try{const a=jt[ai](e=>bw!==e[bq]),n=a[ai](e=>!e[aO])
if(n[ad]){const e=await game.files("Character").getMany(n.map(e=>e.row?e.row[aV]:e.key))
n.forEach((t,a)=>{t[aO]=e[a]||null})}const r=a.map(e=>e[aO])[ai](Boolean)
for(const a of r)a&&(a.bounty||0)>e&&(e=a.bounty,t=a[an])}catch(t){e=0}const a=i[aQ](([t])=>e>=t)
if(a){const n=await game.roll("1d6",{reason:"Pursuers on "+t+"'s "+Math[bK](e/1e6)+"M bounty (they come on "+a[1]+co});(null!=n[bO]?n[bO]:n.value)<=a[1]&&(za={bounty:t+" ("+e.toLocaleString("en-US")+" Beri)",who:a[2],lead:s[Math[bI](Math.random()*s[ad])],at:Ka},aa[au]("Pursuers: "+a[2]+" reach "+Ka+cv+t+"'s trail, led by "+za.lead+". Field them from existing Characters or Monster templates. They arrive during the stay, not at the dock."))}}let Va,Ga=null,Ha=null
try{const e=(w[bl]||[])[aQ](e=>"Next canon event"===e[aB]),t=e&&e[aP][aQ](e=>"list"===e.kind&&"Dangers"===e[aw]),a=(t&&t.items||[]).map(e=>String(e[aH]||"")[aM](bs))[ai](e=>e[ad]>=7).map(e=>{const[t,a,n,r,i]=e
return{id:t,scale:a,where:n[aM]("+").map(e=>e[ak](/-/g,a4)),slugs:n[aM]("+"),until:r,chance:Number(i)||0,meet:e[aN](e[ad]>=8?7:6)[bf](bs)}})[ai](e=>"faction"===e.until||null==Ua||Number(e.until)>=Ua),n=e=>!(ap===sa&&!ua)&&e.where[bc](e=>V(Ka,e)),r=re||!$t&&u[aY](ca)?"":ma||($t?"":ca),i=e=>e.where[bc](e=>V(Ka,e))&&e.where[bc](e=>V(r,e))&&!V(Ka,r),s=a[aQ](e=>"island"===e[cp]&&n(e))
if(s){if(Ha=[s.id,s[cp],s.slugs[bf]("+")][bf](bs),Ga={at:Ka,meet:s.meet,how:aX},aa[au]("Canon danger at "+Ka+cC+s.meet+". It is there for this stay: put it in a scene."),!_)try{const a=t.items.map(e=>{const t=String(e[aH]||"")[aM](bs)
t[0]===s.id&&t[ad]>=7&&(t[5]="1")
const a=t[bf](bs)
return{...e,text:a[ad]>160?a[aN](0,159)+"…":a}}),{name:n,...r}=e
await game.currentState.update({trackers:{"Next canon event":{...r,fields:e[aP].map(e=>e===t?{...e,items:a}:e)}}})}catch(e){}}else{const e=a[ai](e=>"route"===e[cp]&&i(e)||cs===e[cp]&&e.where[ah](ve[cs])).sort((e,t)=>t[cq]-e[cq])[0]
if(e&&e[cq]>0){const t=await game.roll("1d6",{reason:"Canon danger in these waters (it comes on "+e[cq]+co}),a=null!=t[bO]?t[bO]:t.value
Va=a,a<=e[cq]&&(Ha=[e.id,e[cp],e.slugs[bf]("+")][bf](bs),Ga={at:Ka,meet:e.meet,how:cs===e[cp]?"at sea":"on the route"},aa[au]("Canon danger: "+e.meet+". It finds the crew "+(cs===e[cp]?"during this leg or on landfall at ":"near ")+Ka+a6))}}Ga&&za&&aa[au]("The pursuers and the canon danger meet the crew in the same scene.")}catch(e){Ga=null}const Ja=!_&&Wa[ad]?await Le({ship:ht[an],elapsedDays:[],ms:Math.max(1,2e3-(Date.now()-m))}):{}
Ja.crew?.[ad]&&aa[au]("Sheets: "+Ja.crew[bf]("; ")+a6)
const qa=Pa?null:Re(ca,ua),Ya=Math.max(0,Ft-Na)*xa,Xa=Ft*xa
!da||pa&&ha.no||await xe(game,c,{ship:{slug:ht[cc],referenceId:ht[af],fileTypeSlug:aq},from:da[af],n:pa?1:0})
const Qa=_?.[az]?{id:_.id,autoLeg:dt?pt:null,player:be[af],deck:xt||ht[an],watch:0,span:Math[bK](60*Sa),along:0,out:0,clock:We(w[a$]),lost:ap===sa,pursuit:za,dangerKey:Ha,island:aX===Ga?.how?Ga:null,danger:Ga&&aX!==Ga.how?Ga.meet:null}:null,Za={...Qa?{manual:Qa}:{danger:Ga,dangerKey:Ha,pursuit:za},ship:ht[an],vesselId:ht[af],from:ca,port:ma,destination:ve[ab],landfall:ua,landfallId:ga,hours:Sa,start:Ht,turn:game.currentTurn,points:qa,pin:null,day:null,started:!!tt||!!re,berth:da?.[af]||null,rationDays:Yt,...re?{rationStart:qt}:{},cook:Na,training:ve[aK]?{...ve[aK],sea:ve[cs]}:null,...Pa?{unseen:{log:Da}}:{},...wa?{goal:wa}:{},..._?{departure:{shipChanges:_a,stations:Ra,onDeck:$t}}:{}}
if(Qa||(Za.checks="Cast-off · "+(oa||"")+"Helm "+ya[bO]+" vs "+Zt,Va&&(Za.seaRoll=Va)),await et(Za,xt),await $e(game,De,Za),await xe(game,bN,null),await xe(game,"Voyage underway",ht[an]),_){await $e(game,av,null),await He(game,"Starting "+_.id)
const e=be[aC]||{}
await N(be,e,(e[aF]||[])[ai](e=>e!==_.mark))}const en=_&&!re?Ge(ma):null,tn=(en?"Send next_call first with only its named inputs. Once clear, resume the voyage. ":"")+Tt
return Qa?{manual:!0,aboard:Ft,stations:ta,surprised:!ia,...Qa[ap]?{}:{hours:Sa},next_call:en,tell_them:o(be)+"Steer by hand. "+tn+" Sail keeps time."+(Qa[ap]?" Lost. Keep landfall hidden.":"")+Wt}:{pursuit:za,danger:Ga,run_again:Ja[cz]||null,next_call:en,leg:pt,difficulty:Zt+" ("+ve[cs][ak]("_",a4)+("calm"!==ve[a2]?bV+ve[a2]:"")+")",stations:ta,course:{fast:"ahead of time",on:cn,off:"off course",lost:"wrong island"}[sa],landfall:ua,landfall_id:ga,travel_to:wa?wa.id||wa[aB]:ga||ua||null,directions:ct,log_pose:Da||(Oa?"Unchanged: "+Oa:null),hours:Sa,surprised:!ia,condition:va,aboard:Ft,fast_stores:_?{food:Ya,water:Xa,short:La<Ya||Ma<Xa}:null,rations:"Stores are charged as time passes.",tell_them:_?o(be)+tn+(Pa?" Keep landfall hidden until land is in sight.":"")+Wt:(/^the /i[aY](ht[an])?"":cE)+ht[an]+" sails for "+ve[ab]+". "+aa[bf](a4)}}
