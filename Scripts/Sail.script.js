// $craft {"referenceId":"27e0038f-796d-5a25-91c3-10f5ff6f3812","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="destination",ac="landfall",ad="length",af="$referenceId",ag="toLowerCase",ah="includes",ai="travel",aj="filter",ak="replace",al="tell_them",am="referenceId",an="$name",ao="four_blues",ap="Sail plan",aq="hours",ar="lost",au="ship",av="push",aw="label",ax="Out to sea",ay="departure",az="manual",aA="name",aB="navigator",aC="scene_state",aD="rounded-2xl border border-amber-400/50 p-3",aE="Course & Destination",aF="card_marks",aG="startsWith",aH="text",aI="guide",aJ="weather",aK="none",aL="training",aM="log_pose",aN="find",aO="split",aP="slice",aQ="file",aR="fields",aS="Unassigned",aT="Crew & Stations",aU="Role & Station",aV="condition",aW="character",aX="time",aY="started",aZ="on the island",a$="test",a_="start",a0="sailing_plan",a1="routes",a2="aboard",a3="Landfall due",a4="Voyage & ETA",a5="entries",a6="trackers",a7=" ",a8="Known place",a9=".",bb="member",bc="Shell Town",bd="shipwright",bf="drift",bg="font-serif font-bold",bh="some",bi="local_guide",bj="join",bk="Condition",bl="secondary",bm="rationDays",bn="place",bo="stopped",bp="courses",bq="location",br="role",bs=" · ",bu="|",bv="helmsman",bw="Log Pose",bx="Prisoner",bz="trim",bA="stringify",bB="sail:",bC="points",bD="margin",bE=" (under 2 days)",bF="fileTypeSlug",bG="LIMIT_EXCEEDED",bH="records",bI="compass",bJ="floor",bK="fromEntries",bL="round",bM="musician",bN="reference",bO="Pending berth",bP="total",bQ="eternal_pose",bR="string",bS="roster",bT="Button",bU="status",bV="cast_off",bW="Valor combat",bX=", ",bY="other",bZ="input",b$="landfallId",b_="Goa Kingdom",b0="from",b1="panel",b2="Estimated ",b3="confirmed_course",b4="Navigator ",b5="Log Pose: ",b6="concat",b7="people",b8="off",b9="normalize",cb="update",cc="dressrosa",cd="exec",cf=" | ",cg="$slug",ch="port",ci="relations",cj="goal",ck="doctor",cl="passage",cm="Where now",cn="nearby",co="new_world",cp="on course",cq=" or less)",cr="scale",cs="chance",cu="fish-man",cv="sea",cw="Set sail",cx=" on ",cy="Cast off",cz="Forecast",cA="passage:",cB="run_again",cC="paradise",cD=" or ",cE=": ",cF="Deckhand",cG="The ",cH="On Ship",cI="Not set",cJ="lookout",cK="#14282a",cL="#f2cd7a",cM="#f1e6cf",cN="text-sm",cO="default",cP="progress",cQ="place_id",cR="stations"
const e={four_blues:6,paradise:8,new_world:10},t={calm:0,rough:2,storm:4},a="The crew has changed. Ask for a new Set sail card.",n=" Sail with plan true",r="The crew has changed. Run"+n+".",i=[[3e8,4,"a Vice Admiral's task force, or hunters of a Warlord's class"],[1e8,3,"a Marine Rear Admiral's squadron, or a famous bounty-hunter crew"],[5e7,2,"a Marine captain's warship, or a bounty-hunter crew"],[1e7,1,"bounty hunters working alone"]],s=["a wanted poster recognised at the last port","a Den Den Mushi report from a ship that passed them","a dock hand who sold their heading","the paper's story of their last fight","a Marine lookout who logged their sails","an informant paid in the last town"],o=e=>e?.[an]?e[an]+" is the player. Omit every **"+e[an]+"** line. Only NPCs may speak. ":"",l=e=>Math[bJ]((e+24-12)/24),u=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,c="Leaves port",d=["Sea","Battle Map","Ship"]
async function h(game,e,t,a){if(!e||bq!==e[bF])return!1
if(a[bh](e=>e&&L(e)===L(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!d[ah](t.type)}catch(e){if(e&&bG===e.code)throw e
return!1}}const p={Excellent:"Good",Good:"Fair",Fair:"Poor",Poor:"Poor"},f={navigator:{role:"Navigator",skill:"knowledge",specialty:/navigat|weather/i,approach:"know"},helmsman:{role:"Helmsman",skill:"athletic",specialty:/helm|sailing|seamanship/i,approach:"agility"},lookout:{role:"Lookout",skill:"observation",specialty:null,approach:"notice",bonus:"observation"},shipwright:{role:"Shipwright",skill:"engineering",specialty:/shipwright|carpent/i,approach:"tinker",bonus:"damage_control"},cook:{role:"Cook",skill:"knowledge",specialty:/cook/i,approach:"wild"},doctor:{role:"Doctor",skill:"healing",specialty:null,approach:"tend",bonus:"healing"},musician:{role:"Musician",skill:"empathy",specialty:/music|perform|sing/i,approach:"perform"}},m=["cook","doctor","musician"],g=["navigator","helmsman","lookout","shipwright",...m],w=e=>new Set(e[b7][aj](e=>e.isPlayer).map(e=>ee(e[aA]))[b6]((e[a6][aN](e=>"Party"===e[aA])?.[aR]||[])[aj](e=>"Player faction"!==e[aw]).flatMap(e=>(e[a5]||[]).map(e=>ee(e.ref?.[aA])))[aj](Boolean)))
function y(e,t,a){const n={...e},r=new Set
t&&(n[t]=a,a&&r.add(ee(a)))
for(const e of g){const a=ee(n[e])
a&&e!==t&&(r.has(a)?n[e]="":r.add(a))}return n}const b=e=>g.map(t=>f[t][br]+bs+(e[t]||aS))
function k(e,t){return Object[bK](g.map((a,n)=>{const r=e[aN](e=>e[aA]===t[a])
return[a,{member:r,cover:!r,proficiency:r?.mods[n]||0}]}))}const _=(e,t)=>t[f[e].bonus]||0,v=(e,t,a,n=0)=>e.proficiency+(e.cover?-3:0)+_(t,a)+n,S=e=>[bQ,bi][ah](e)?2:aK===e?-2:0,x=(e,t)=>e>=5?"fast":e>=0?"on":e>=-4||[bQ,bi][ah](t)?b8:ar,T=e=>Math[bL](100*e)+"%",$=e=>(e>=0?"+":"")+e
function C(e){const t=Math[bL](2*e)/2
return t<48?t+" hours":Math[bL](t/24*10)/10+" days ("+t+" hours)"}function L(e){return String(e||"")[ag]()[b9]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-+|-+$/g,"")}const M="End the reply at the sailing card.",N=(e,t,a)=>e[cb]({scene_state:{...t,card_marks:a}}),I=game=>game.playerCharacter(),D=game=>game.currentState.get(),O=(game,e)=>game.files("Ship").get(e),j=[["reverse mountain",0,"Whisky Peak"],["twin capes",0,"Whisky Peak"],["whisky peak",1,"Little Garden"],["little garden",365,"Drum Island"],["drum",2,"Alabasta"],["alabasta",3,"Jaya"],["nanohana",3,"Jaya"],["alubarna",3,"Jaya"],["rainbase",3,"Jaya"],["yuba",3,"Jaya"],["jaya",1,"Skypiea"],["mock town",1,"Skypiea"],["skypiea",2,"Long Ring Long Land"],["angel island",2,"Long Ring Long Land"],["upper yard",2,"Long Ring Long Land"],["long ring",2,"Water 7"],["water 7",7,"Thriller Bark"],["thriller bark",1,"Sabaody Archipelago"],["sabaody",0,"Fish-Man Island"],["fish-man island",0,"Raijin Island|Risky Red Island|Mystoria Island"],["raijin island",null,null],["risky red island",null,null],["mystoria island",null,null],["punk hazard",1,"Dressrosa"],["dressrosa",2,null],["zou",null,null],["whole cake",2,"Wano Country"],["wano",3,"Egghead|Elbaf"]],P=["zou"],E="onward course not charted"
function R(e){const t=L(e)
return["laugh-tale","raftel","the-final-island"][ah](t)?"Laugh Tale":"nakrowa"===t?"Nakrowa":"yari"===t?"Yari":null}const A=e=>{if(null!=ye(e))return String(e||"")
const t=L(e),a=z(e)
return a&&a!==t?a[ak](/-/g,a7):String(e||"")},W=e=>A(e)[ag]()[ak]("cactus island","whisky peak")[ak](/dress[\s-]*rosa/g,cc)[ak](/fish[\s-]*man/g,cu),F=e=>{const t=W(e)
return j[aN](([e])=>t[ah](e))||null}
let U={}
async function B(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[cd](String(e&&e.content||""))
return U=t?JSON.parse(t[1]):{},U}const z=e=>{const t=(e=>String(e??"")[ag]()[b9]("NFD")[ak](/[\u0300-\u036f'’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""))(e)
return U[t]||t},V=e=>null!=ye(e)||!!F(e)||Object.values(U)[ah](z(e))
function K(e,t){if(z(e)&&z(e)===z(t))return!0
const a=F(e),n=F(t)
if(a||n)return!!a&&!!n&&a[0]===n[0]
const r=L(W(e)),i=L(W(t))
return!!r&&r===i}const G="Nothing was changed. ",H=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],J=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,q="Sheets due"
function Y(e){const t=/day\s*(\d+)/i[cd](String(e||""))
return t?"Day "+Number(t[1]):String(e||"")[bz]()}function X(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const a of String(e||"")[aO]("\n")){const e=a[bz]()
let n=/^\[sailed: (.*)\]$/[cd](e)
n?t.sailed[av](n[1]):(n=/^\[supplies counted: (.*)\]$/[cd](e),n?t.counted[av](Y(n[1])):(n=/^\[short of rations: (.*)\]$/[cd](e),n?t.short=n[1][aO](",").map(e=>e[bz]())[aj](Boolean):(n=/^\[sheet written: (.*)\]$/[cd](e),n?t.written[av](n[1]):(n=J[cd](e),n?t.todo[av]({key:n[1],name:n[2],days:Number(n[3]),no_food:Number(n[4]),no_water:Number(n[5]),heal:"1"===n[6],lift:"1"===n[7]}):t[bY][av](a)))))}return t}const Q=e=>"[sheet to write: "+e.key+cf+e[aA]+cf+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bj](",")+"]"
function Z(e){const t=String(e||"")[aO](/\s[—–-]\s/)[0][bz]()[ag]()
return t&&(H[aN](e=>e[ag]()===t)||H[aN](e=>e[ag]()[aO](" / ")[ah](t)))||null}const ee=e=>String(e||"")[ag]()[ak](/['’"]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ak](/^-|-$/g,""),te="[aboard manifest reconciled]",ae=(e,t,a)=>e+bu+(t||"")+bu+(a??""),ne=/^\[nameless aboard: (\d+)\]$/,re={food:"Food",water:"Water",ammo:"Cannon Ammo"},ie=e=>{const t=e?.supplies||{},a={}
for(const e in re)a[e]=Math.max(0,Math[bJ](t[e]||0))
return a},se=e=>{const t=String(e||"")[bz](),a=/#[0-9a-f]{6,}$/i[a$](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a$](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a$](t)?t[ak](/#[0-9a-f]+$/i,"")[aO]("-")[aj](Boolean).map(e=>e[0].toUpperCase()+e[aP](1))[bj](a7):e},oe=e=>bH===e.kind&&"Vessel"===e[aw],le=e=>e[a6][aN](e=>cH===e[aA]),ue=e=>e?.[aR]?.[aN](oe)?.[a5]||[],ce=e=>[au,"ship-compartment"][ah](e[bn]?.[aQ]?.[bF]),de=(e,t)=>{const a=ue(e)
return a[aN](e=>e.ref?.[am]===t[af])||a[aN](e=>!e.ref?.[am]&&[t[an],t[cg]][bh](t=>String(t)[ag]()===String(e.ref?.[aA])[ag]()))},he=(e,t)=>e.map(e=>{const a=oe(e)&&(de({fields:[e]},t)||{fields:[{kind:aH,label:bk,text:t[aV]||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[aA]?a.ref:{fileTypeSlug:au,name:t[an],referenceId:t[af]}}]}:e}),pe=(game,e,t,a)=>{const{name:n,...r}=e
return de(e,a)&&game.currentState.update({trackers:{"On Ship":{...r,fields:he(t,a)}}})},fe=(e,t)=>{const a=le(e)
return!a||!de(a,t)&&ue(a)[bh](e=>e.ref?.[aA])?null:a},me=(e,t,a)=>de(e,t)?.[aR]?.[aN](e=>e[aw]===a)?.[aH],ge=(e,t,a,n)=>{const r=de({fields:[e]},t),i=(e=[],t)=>e[bh](e=>e[aw]===a)?e:[...e,t]
return{...e,each:i(e.each,{kind:aH,label:a,text:cI}),entries:(e[a5]||[]).map(e=>e!==r?e:{...e,fields:i(e[aR],{kind:aH,label:a}).map(e=>e[aw]===a?{...e,text:n}:e)})}},we=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],ye=e=>{const t=(e=>String(e||"")[ag]()[ak](/dress[\s-]*rosa/g,cc)[ak](/fish[\s-]*man/g,cu))(e),a=we[aN](([e])=>t[ah](e))
return a?a[1]:null},be="Script Memory",ke=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_e=async(game,e,t)=>{const a=await ke(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bA](n))}
async function ve(game,e,t,a){const n=await ke(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[cb]({[e]:r})}const Se=(game,e)=>_e(game,"marks",e),xe=(game,e,t)=>ve(game,"marks",e,t),Te=(game,e)=>_e(game,"jobs",e),$e=(game,e,t)=>ve(game,"jobs",e,t),Ce=(e,t)=>scripts.sailPlan({by:"sail",ship:e,...t}),Le=({ship:e,extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o})=>Ce(e||"",{at_sea:{extra_mouths:t,day:a,ms:n,elapsedDays:r,cook:i,stopOnShortage:s,crew:o}}),Me="someone who knows the way (guide local_guide)",Ne=" (guide eternal_pose) or with a guide (guide local_guide)",Ie=e=>{throw new Error(e)},De="Sail voyage",Oe="Sail confirmation",je=[[.77,.35],[.774,.362],[.769,.378],[.765,.401],[.76,.419]],Pe=e=>/^shells? town$/i[a$](se(e))?bc:se(e)
async function Ee(game,e,t){const a=await(async(game,e)=>{const t=await(async(game,e)=>{const t=e[bn]?.[aQ]
return ce(e)?au===t[bF]?t:(await game.files("Ship Compartment").get(t))?.ship:null})(game,e),a=t&&await game.files("Ship").get(t)
return a?.[an]||""})(game,e)
return a?t&&a!==t?"":Pe(await Se(game,a8)):Pe(Be(e))}function Re(e,t){const a=e=>/^(?:dawn island|goa kingdom)$/i[a$](String(e)),n=e=>/^shells? town$/i[a$](String(e))
return a(e)&&n(t)?je:n(e)&&a(t)?[...je].reverse():null}const Ae=e=>Number.isSafeInteger(e)&&e>=0
function We(e){const t=e?.[aw]??e,a=bR==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cd](t)
if(!a)return null
let n=+a[2]
if(a[4]?!n||n>12:n>23)return null
a[4]&&(n=n%12+("pm"===a[4][ag]()?12:0))
const r=60*(24*+a[1]+n)+ +a[3]
return Ae(r)?r:null}const Fe="(sea|ocean|water|waters)",Ue="^(straight |head |heading |sail |sailing )?(out )?(to|into|onto"
function Be(e){return e[bn]?e[bn][aA]:e[ai]?e[ai][b0]:null}const ze=async(game,e,t)=>t[b0]===Be(e)||!e[ai]&&!!t[ch]&&t[ch]===await Ee(game,e,t[au]||t[bZ][au]),Ve=e=>e[a6][aN](e=>"Sail confirmation"===e[aA]),Ke=e=>Ve(e)?.[aR][0]?.[aH],Ge=e=>"Run Next Canon Event with leaving true"+(e?" and island "+e:"")+a9,He=(game,e)=>game.currentState.update({trackers:{[Oe]:e?{hidden:!0,lasts:"game",fields:[{kind:aH,label:"Plan",text:e}]}:null}}),Je=(e,t)=>(e?.[aC]?.[aF]||[])[aN](e=>e[aG](bB+t+bu))
async function qe(game){const e=await Se(game,c)
if(!e||e.n>3||e.turn!==game.currentTurn)return!1
try{const t=await O(game,e[au]),a=t&&(await t[ci]()).inside
a&&a[af]===e[b0]&&await t.unlink(a)}catch(t){return await xe(game,c,{...e,n:4,no:1}),!1}return await xe(game,c,null),!0}const Ye="Run Sail with progress true",Xe=Ye+" again to finish the ",Qe="The ship's record has left her old port. Go on with the scene.",Ze=Ye+" again. It takes the ship's record out of her old port."
async function et(e,t){const a=!(!e.unseen&&!e[cj]),n=e[az]?.[ar]||e[cj]&&e[cj][aA]!==e[ab],r=await Ce(e[au],{origin:e[ch]||e[b0]!==e[au]&&e[b0]||"?",place:n?ax:e[ab]})
e.chart=r.chart||{id:t||e[au],name:e[au],deck:!0},(a||n)&&(e[bC]=e.day=e.anchor=null,e[az]&&(e[az].at=null)),r.pin&&(e.pin=r.pin,e[bC]=e.anchor=null),e[bC]||(e[bC]=r[bC]||null),!e[bC]&&r[a_]&&(e.anchor=r[a_])}function tt(a,n){const{crew:r,picks:i,weather:s,bonuses:o}=a,l=k(r,y(i)),u=e[n[cv]],c=u+t[s],d=(e,t=0,a=c)=>((e,t)=>Math.min(1,Math.max(0,(11+e-t)/10)))(v(l[e],e,o,t),a),h=ao!==n[cv]&&[bI,aK][ah](n[aI]),p=Array[b0]({length:10},(e,t)=>h?ar:x(t+1+v(l[aB],aB,o,S(n[aI]))-c,n[aI])),w=p[aj](e=>ar!==e)[ad]/10,b=d(cJ),C=b*d(bv,1)+(1-b)*d(bv),L="storm"===s?1-d(bd):"rough"===s?(1-C)*(1-d(bd)):0,M={navigator:T(w)+" intended port · "+T(p[aj](e=>b8===e)[ad]/10)+" delayed",helmsman:T(C)+" keeps speed · +25% time on a miss",lookout:T(1-b)+" surprise if trouble appears · +1 to helm if spotted",shipwright:T(L)+" risk of hull strain",cook:T(d("cook",0,u))+" chance to stretch food",doctor:T(d(ck,0,u))+" chance to tend injuries",musician:T(d(bM,0,u))+" chance of +1 Valor next fight"}
return g.map(e=>{const t=l[e],a=aB===e?S(n[aI]):0,r=_(e,o)
if(!t[bb]&&m[ah](e))return f[e][br]+" · Unassigned"
const i=[$(t.proficiency)+" proficiency",t.cover&&"−3 unassigned",r&&$(r)+" ship",a&&$(a)+" guidance"][aj](Boolean)[bj](bs)
return f[e][br]+bs+i+cf+M[e]})}const at=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),nt=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),rt=(e,t)=>ao===t?.[cv]&&!t[bf]&&null!=We(e[aX])&&!!Re(e[ch],t[ab]),it=(e,t=0,a=0)=>Math.max(0,l(e+t)-a)
async function st(game,e,t){const n=await D(game);(!e||e.accepted||Ke(n)!==e.id||e[aX]!==n[aX]||!await ze(game,n,e)||n[ai]||t&&e[ch]!==await Ee(game,n,e[au]))&&Ie("This course has changed. Ask for the current sailing card.")
const r=await I(game)
r&&w(n).has(ee(r[an]))||Ie("Only a Party player can choose.")
const{roster:i}=await Ce(e[au])
return i!==e[bS]&&Ie(a),r}async function ot(game,e,t,a,n){const r=t[aC]||{}
return await N(t,r,(r[aF]||[])[aj](e=>!e[aG](bB+a.id+bu))),Ke(e)===a.id&&await He(game),await $e(game,ap,null),{waiting:!0,tell_them:n}}export default defineScript({visibility:"player",description:"Run with plan true to open the route card, even without a port. After a card press, follow Do First's step.",beforeNarrationTrigger:"The crew plots a leg, pushes off, asks to set sail or continues at sea.",afterNarrationTrigger:"When the crew is sailing quietly aboard their ship at sea, run with watch_card true.",input:{watch_card:{type:"boolean",optional:true,description:"Reopen the next quiet watch without advancing."},restock:{type:"object",optional:true,description:"Food and water fished, hunted or plundered, with its source.",properties:{food:{type:"integer",optional:true,minimum:0,maximum:100},water:{type:"integer",optional:true,minimum:0,maximum:100},source:{type:"string"}}},plan:{type:"boolean",optional:true,description:"True to open the route card."},cast_off:{type:"boolean",optional:true,description:"After Set sail. Pass this alone."},resolved:{type:"boolean",optional:true,description:"With progress after a paused watch's encounter or shortage is settled."},departed:{type:"string",optional:true,description:"With progress to repair a missing or invalid start. Use Day N, HH:MM."},progress:{type:"boolean",optional:true,description:"Plays the time passed."},ship:{type:"string",optional:true,description:"Defaults to the current vessel."},leg:{type:"string",optional:true,description:"The leg's own name. Leave out."},destination:{type:"string",optional:true,description:"Port the player named. Omit for nearby choices."},courses:{type:"array",optional:true,description:"Other reachable ports.",items:{type:"object",properties:{destination:{type:"string"},km:{type:"number",optional:true,minimum:1},hours:{type:"number",optional:true,minimum:1}}}},km:{type:"number",optional:true,minimum:1,description:"If the chart has none."},hours:{type:"number",optional:true,minimum:1,description:"Calm voyage time instead of km."},sea:{type:"string",optional:true,enum:["four_blues","paradise","new_world"],description:"Leave out."},weather:{type:"string",enum:["calm","rough","storm"],default:"calm",description:"The sea today."},guide:{type:"string",optional:true,enum:["compass","log_pose","eternal_pose","local_guide","none"],description:"eternal_pose includes Vivre Cards."},confirmed_course:{type:"object",optional:true,description:"Established evidence for Laugh Tale, Nakrowa or Yari.",properties:{source:{type:"string",description:"How the crew confirmed the bearings."},readings:{type:"array",optional:true,items:{type:"string"},description:"Sources of all four deciphered Road Poneglyph readings."},nakrowa_established:{type:"boolean",optional:true,description:"Established in play."},yari_approach:{type:"string",optional:true,enum:["Paradise","South-East Calm Belt","South Blue"]},belt_passage:{type:"string",optional:true,description:"How the vessel crosses the Calm Belt."}}},training:{type:"object",optional:true,description:"Train Tier 1→2 for 3 days with a Tier 2+ mentor aboard, once per mentor per sea.",properties:{trainee:{type:"string"},mentor:{type:"string"},source:{type:"string",description:"The Source Kit's name."}}},nearby:{type:"array",optional:true,items:{type:"string"},description:"Nearby Location names for a missed landfall."},stations:{type:"object",optional:true,description:"Names aboard, one role each.",properties:{navigator:{type:"string",optional:true},helmsman:{type:"string",optional:true},lookout:{type:"string",optional:true},shipwright:{type:"string",optional:true},cook:{type:"string",optional:true},doctor:{type:"string",optional:true},musician:{type:"string",optional:true}}},aboard:{type:"array",optional:true,items:{type:"string"},description:"Named manifest including prisoners."},extra_mouths:{type:"integer",optional:true,minimum:0,description:"Aboard without a Character file."},day:{type:"string",optional:true,description:"Defaults to the game clock."},ms:{type:"integer",optional:true,minimum:100,description:"Leave out."},dock:{type:"string",optional:true,description:"Leave out."},hurt:{type:"array",optional:true,items:{type:"string"},description:"Doctor's patients; defaults to all."}},card(e){const t=e.helm||e[cl]
return t?function(e){return nt({bgColor:cK,className:aD},[at(e[au],cL,bg),...e.image?[nt({bgImage:e.image,bgImageFit:"contain",className:"w-full h-52"})]:[],...e.meter?[{type:"Meter",props:e.meter}]:[],...e.note?[at(e.note,cM,cN)]:[],...e.options.map(({heading:t,label:a,turn:n,update:r})=>({type:bT,props:{label:a,turn:n||"Continue the sea journey by hand. "+a,variant:!1===r?cO:bl},on:{press:t?{action:"steer",params:{heading:t,key:e.key}}:{action:"sailOn",params:{update:r}}}}))])}(t):e[a0]?function(e){const{ship:t,routes:a,selected:n,crew:r,panel:i,weather:s,aboard:o,accepted:l}=e,u=y(e.picks),c=a[n],d=e=>at(e,cL,bg),h=e=>at(e,cM,cN),p=(e,t,a)=>({type:bT,props:{label:e,variant:bl},on:{press:{action:"choose",params:{kind:t,value:a}}}}),m=(e,t,a,n=bl,r)=>({type:bT,props:{label:e,turn:t,variant:n,disabled:r},on:{press:{action:"castOff",params:a}}}),w=e=>nt({className:"flex-1 min-w-48"},e),b=((e,t)=>nt({gap:aK,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/a2ff93ad-f678-43f1-b441-80336482403b",className:"self-center w-72 max-w-full h-28 shrink-0 pl-6 pt-6"},[at(t,"#6b321e","text-xs tracking-wide uppercase"),at(e,"#244846","max-w-32 line-clamp-2 text-lg font-serif font-bold leading-tight")]))(t,l&&c?"Course confirmed":cw),k=e=>nt({bgColor:cK,className:aD},[b,...e])
if(l)return k([h(c?.[ab]||"")])
const _=e=>nt({gap:"xs",className:"border-l border-amber-400/50 pl-2"},e),v=[d("Destination"),p(c?.[ab]||"Choose destination",b1,ab),ab===i?_(a.map((e,t)=>e[bf]?null:p(e[ab],i,String(t)))):null,d("Crew stations"),...g.flatMap(e=>{const t=p(f[e][br]+bs+(u[e]||aS),b1,e)
return i!==e?[t]:[t,_([p(aS,e,""),...r.map(t=>{const a=g[aN](e=>u[e]===t[aA])
return p(t[aA]+(a&&a!==e?" · move from "+f[a][br]:""),e,t[aA])})])]}),rt(e,c)?m("Steer by hand","Set sail by hand for "+c[ab]+a9,{manual:!0}):null,m(cw,"Set sail for "+(c?.[ab]||"")+cx+t+a9,{},cO,!c),a[bh](e=>e[bf])?m(cy,cy+(e[ch]?" from "+e[ch]:"")+cx+t+", no port chosen.",{open:!0}):null],S=c?it(c[aq],e.atSeaHours,e.paidDays)*o:0,x=[h(s+" weather · "+o+" aboard"),e.ashore?h(e.ashore):null],T="Food "+e.food+" · Water "+e.water,$=c?[d(cz),h((c.km?c.km+" km · ":"")+C(c[aq])+" estimated"),c[bN]?h("Chart reference · "+c[bN]):null,...x,h(T+" · About "+S+" of each for this course"),...tt(e,c).map(h)]:[d(cz),...x,h(T)]
return k([nt({direction:"horizontal",gap:"lg",className:"flex-wrap"},[w(v),w($)])])}(e[a0]):null},actions:{sailOn:{input:{update:{type:"boolean"}},startsTurn:true,async run({update:e},{game,result:t}){const a=t.helm,n=t[cl]||a,r=n?.update_key,i=" Ask for a new sailing card.",s=n?.key?await scripts.sailPlan({by:"press",ship:n[au],turn:game.currentTurn}):{why:"Already pressed. Say Continue."},o=s[cl],l=!o||o.meter?.[aw]!==n.meter?.[aw]||a&&!e||e&&!r?s.why||"This card is out of date."+i:o.key!==n.key||a&&o.turn!==n.turn?"An older card. Use the newest one, or ask for a new one.":o.update_key!==r&&"That offer has passed."+i
l&&Ie(l)
const u=await I(game),c=u[aC]||{},d=(c[aF]||[])[aj](e=>!(e[aG](cA)||r&&e[aG]("wu:")))
return r&&d[av]("wu:"+r+(e?":yes":":no")),await N(u,c,[...d,cA+o.turn]),{passage:{ship:n[au],note:e?"World Update requested":"Under way",options:[]},tell_them:"Run Do First."}}},choose:{input:{kind:{type:"string"},value:{type:"string"}},async run({kind:e,value:t},{game,result:a}){const n=a[a0]
if(await st(game,n),b1===e&&(ab===t||g[ah](t)))return{...a,sailing_plan:{...n,panel:t}}
if(ab===e&&/^\d+$/[a$](t)&&n[a1][Number(t)]){const e=n[a1][Number(t)]
return{...a,sailing_plan:{...n,selected:Number(t),destination:e[ab],duration:b2+C(e[aq]),panel:null}}}(!g[ah](e)||t&&!n.crew[bh](e=>e[aA]===t))&&Ie("Choose someone aboard, or leave the station open.")
const r=y(n.picks,e,t)
return{...a,sailing_plan:{...n,picks:r,roles:b(r),panel:null}}}},steer:{input:{heading:{type:"string"},key:{type:"string"}},startsTurn:true,async run({heading:e,key:t},{game,result:a}){const n=await Te(game,De),r=n?.[az],i=await D(game),s=await I(game)
r&&!r.done&&!r.stop&&a.helm?.options?.[ad]&&t===a.helm.key&&t===(e=>[e.id,e.watch,e.clock][bj](bu))(r)&&(e=>e.done||e.stop?[]:e[ar]?[bf]:["ahead",...e.along||e.out?["back"]:[],...e.out<e.limit?["east"]:[]])(r)[ah](e)&&!i[ai]&&We(i[aX])===r.clock||Ie("Old or changed course. Ask for the current watch.")
const o=await Ce(n[au],{pilot:bU})
o[a2]||Ie(o.pause||"Return aboard before steering."),s&&s[af]===r.player&&w(i).has(ee(s[an]))||Ie("Only the player at the helm can steer.")
const l=s[aC]||{},u=l[aF]||[]
return u[bh](e=>e[aG]("watch:"))&&Ie("Already ordered. Wait for the next watch."),await N(s,l,[...u,"watch:"+t+bu+e]),{helm:{...a.helm,options:[],note:"Heading ordered."},tell_them:Ye+a9}}},castOff:{input:{manual:{type:"boolean",optional:true},open:{type:"boolean",optional:true}},startsTurn:true,async run({manual:e,open:t},{game,result:n}){const r=n[a0],i=t?r[a1].findIndex(e=>e[bf]):r.selected,s=await st(game,r,e)
e&&!rt(r,r[a1][i])&&Ie("Steer only on the marked coast with a clock."),r[a1][i]||Ie("Choose a destination first.")
const o=s[aC]||{}
Je(s,r.id)&&Ie("This course was already confirmed.")
const l=y(r.picks),u=g.map(e=>{const t=l[e]
if(!t)return 0
const n=r.crew.findIndex(e=>e[aA]===t)
return n<0&&Ie(a),n+1}),c=(o[aF]||[])[aj](e=>!e[aG](bB))
return await N(s,o,[...c,bB+r.id+bu+i+bu+u[bj](a9)+(e?"|hand":"")]),{...n,sailing_plan:{...r,selected:i,picks:l,roles:b(l),accepted:!0},tell_them:"Run Do First. Run Sail with cast_off true. Follow its next_call first."}}}},async run(e,t){const{restock:a,...n}=e
if(!a||!(e.plan||e[cP]||e[bV]||e.watch_card||e.day))return lt(e,t)
const r=await lt({restock:{...a,again:!0},ship:e[au]},t),i=await lt(n,t)
return{...i,tell_them:r[al][ak](/ Play on\.$/,"")+a7+(i[al]||"")}}})
async function lt(d,{game}){const m=Date.now(),w=await D(game)
let _=d[bV]?await Te(game,ap):null
if(Object[a5](d).every(([e,t])=>aJ===e||null==t)&&!w[ai]&&!w[a6]?.[bh](e=>bW===e[aA])){const e=await Te(game,ap)
e&&e[aX]===w[aX]&&Ke(w)===e.id&&Je(await I(game),e.id)&&(_=e,d={cast_off:!0})}const T=!!_&&!w[ai]&&!!Je(await I(game),_.id),$=(!d.day||w[bn]||w[ai]||w[b7]?.[ad]||d[ab]||d.plan)&&await Te(game,De),j=e=>scripts.sailPlan({by:e,ship:$?.[au]||"",turn:game.currentTurn}),z=async()=>$?.[au]||(await scripts.shop({crew_ship:!0})).ship,H=async e=>Ie((await Ce(e||"",{say:"noShip"})).note),J=async e=>e||await z()||H()
if(d.watch_card){const e=Ke(w)?.[aG](game.currentTurn+" /"),t=await j(e||!$?"wu":"reopen"),a=!t.wu&&!t.held&&(t.on||e)
return a||t.wu||t.held||!Object.keys(t)[ad]?{tell_them:a?a.endsWith?.(bu)?"Keep this reply's sailing card. Follow the step in the earlier Sail result.":M:t.wu?"End the reply at the World Update card.":"No sailing card is open now. "+(t.step||($?"Follow Do First's step.":"No voyage is underway. Play on."))}:t}if(d.restock)return Ce(d[au]||await z(),{restock:d.restock})
if(d[bV]&&!_&&$?.[ay]&&!$[az]&&!$[aY]&&!w[ai]){const e=(await Se(game,cm))?.sail
return{next_call:e&&e===Ke(w)?Ye+a9:Ge($[ch])}}const Y={waiting:!0,tell_them:"Set the exact scene time in Day N, HH:MM format. Ask if unknown. Then retry Sail with cast_off true."},re=T&&$?.[aY]&&null!=_.changeFrom&&_.changeFrom===$[a_]
if($?.[az]||d[cP]||$&&(T||!d.plan||w[ai])){const e=async()=>T&&(await Ce(_[bZ][au]))[bS],t=await e()
if(T){if(null==We(w[aX]))return Y
if(_[aX]!==w[aX]||!await ze(game,w,_)||Ke(w)!==_.id||t!==_[bS])return ot(game,w,await I(game),_,t!==_[bS]?r:"The saved voyage is unchanged. For a new course, run"+n+a9)}if(!re){const t=[],{changing:a,...n}=await async function(game,e,t,a,n,r,i){const s=Date.now(),o=await Te(game,De)
if(!o)return await qe(game)?{voyage:null,tell_them:Qe}:Ce(r[au]||"",{pilot:"dock"})
const{started:d,pin:p,day:f}=o,m=()=>$e(game,De,o),g=()=>O(game,o[au])
let{aboard:w,sea:y,board:b,start:k,pause:_}=await Ce(o[au],{pilot:bU,...r[cP]&&r.departed?{departed:r.departed}:{}})
if(_)return{voyage:{},tell_them:_}
const v=!Ae(o[a_]),S=!(d||v||o[bm]||null!=f||p||o.advance||o[bo]),x=d&&w&&(!o.chart||o.resume),T=w||y
x&&delete o.resume
const $=!o.chart&&(x||e[ai]||o[ay]||o[az]||u[a$](e[bn]?.[aA]))
if($&&await et(o,o[az]?.deck),(x||$||v)&&(o[a_]=k,await m()),null!=o[bo]&&r.resolved&&o[bo]<game.currentTurn&&(delete o[bo],o.danger=null,await m()),o[az]){const t=o[az][ar]&&!o[ac]&&r[ab]
t&&await B(game)
const a=await Ce(o[au],{pilot:"step",resolved:r.resolved,...t&&![o[b0],o[ab]][bh](e=>K(e,t))?{place:t}:{}})
if(a.pause)return{voyage:{manual:!0},tell_them:a.pause}
if(a.order){const e=await I(game),t=e[aC]
await N(e,t,t[aF][aj](e=>e!==a.order))}a[aX]&&(await game.currentState.update({time:a[aX]}),e={...e,time:a[aX]}),a.docked||JSON[bA](o)!==JSON[bA](a.voyage)&&(Object.assign(o,a.voyage),d&&await m())}const C=o[az]
let M,j=e[bn],P=ce(e)
try{M=n&&aK!==n?JSON.parse(n):null}catch(e){M=void 0}const E=We(e[aX])
let A=E-k,W=A/60,F=C?C.done:W>=o[aq]
const U=w&&F&&!C?.stop?aK===n?null:M&&M[af]?M:await async function(game,e,t){const a=We(t)
if(!e||!e[au]||null!==a&&null!=e[a_]&&(a-e[a_])/60<e[aq]-.5)return null
let n=null
try{const t=await game.files("Ship").get(e[au])
n=t&&(await t[ci]()).inside}catch(e){if([bG,"CONFLICT","SERVER_ERROR"][ah](e&&e.code))throw e
return null}return n&&n[an]&&n[af]!==e.berth&&![e[ch],e[b0]][bh](e=>e&&L(e)===L(n[an]))&&await h(game,{referenceId:n[af],slug:n[cg],fileTypeSlug:bq},n[an],[e[ac],e[ab],e[cj]?.[aA]])?n:null}(game,o,e[aX]):null
U&&(!C||o[ac]&&L(U[an])===L(o[ac]))&&(j={name:U[an],file:{referenceId:U[af],slug:U[cg],fileTypeSlug:bq}},P=!1),await B(game)
const z=e=>!!e&&K(j[aA],e)
j&&!P&&!e[ai]&&(F||d)&&o[cj]&&z(o[ab])&&!z(o[ac])&&(o.askedTurn!==game.currentTurn&&Object.assign(o,{askedTurn:game.currentTurn,asked:(o.asked||0)+1}),(t||o.asked>2)&&Object.assign(o,{landfall:o[ab],landfallId:o[cj].id,goal:null}),await m())
const G=!U&&T||j&&!P&&!z(o[ac])&&(u[a$](j[aA])||!!o[ac]&&z(o[cj]?.[aA])),H=o[ch]??o[b0]??"",J=j&&V(H)&&V(j[aA]),Y=!!j&&(j[aQ]?!!U||!P&&!G&&await h(game,j[aQ],j[aA],[o[ac],o[ab]]):V(j[aA])||z(H)||z(o[ac])||z(o[ab])),Q=j&&!P&&Y&&!G&&(d||!z(H)&&(J||F||z(o[ac]))),Z=!e[ai]&&Q&&F,ee=async(e,t)=>(await Ce(o[au],{note:{kind:e,here:j?j[aA]:"",port:H,from:o[b0]||H,destination:o[ab],hours:o[aq],landfall:o[ac]||"",set:o[b$]||o[ac]||"",goal:o[cj]?o[cj][aA]:o[ac]||o[ab],aim:b,...t}})).note,te=t=>scripts.shop({voyage_end:{due:!(!U&&!C),ashore:!(!Q||e[ai]),port:t||""}}),ne=async a=>{await te()
const n=await Se(game,c)
return 0===n?.n&&await xe(game,c,null),!t&&Ve(e)&&await He(game),{voyage:null,tell_them:await ee(t?"dropped":a)}},re=()=>({elapsed:W,hours:o[aq]}),ie=!(!o.unseen&&!o[cj]),le=ie?null:o[ac],ue=async()=>{o.left||(o.left=!0,await m())},de=se(e[ai]?.to||Z&&j[aA])
let me=e[ai]&&!K(de,o[ac]||o[ab])&&!(o[cj]&&K(de,o[cj][aA]))
if(t&&!d){if(!Z||o[ac]&&!z(o[ac]))return ne()
o[ac]=o[ac]||j[aA]}if(!(C||Q||d||e[ai]||T)){if(G)await ue()
else if(j&&(z(H)||o[ay]&&!o.left&&!P&&!j[aQ]&&!V(j[aA]))&&o.turn!==game.currentTurn&&(o.left||W>=6))return ne(o.left?"back":"waited")
const e=Math.max(0,Math.ceil(o[aq]-(W||0)))
return{voyage:{elapsed:W,hours:o[aq],left:o[aq],landfall:le},tell_them:await ee(o[ac]?G?F?"sight":cv:"depart":ar,{left:e,aboard:!!P,stay:!o.left,closes:!!P||!j||z(H)||!j[aQ]&&!V(j[aA]),port_hours:6})}}const we=e[ai]&&/\b(sea|ship|boat|sail)/i[a$](e[ai].via||""),ye=se(e[ai]?.[b0]),be=!ye||K(ye,o[b0])||L(ye)===L(o[au])||!!o[ay]?.onDeck,ke=we&&be
if(o[ay]&&Z&&(me=!K(de,o[ac])),o[ay]&&!o[ac]&&(ke||Z)&&(me=!de||K(de,o[ab])||K(de,o[b0])||R(de)||!await game.files("Location").get(de),me||(o[ac]=de,o[b$]=(await Ce(o[au],{place:de}))[cQ])),!C&&!T&&o[ay]&&(!ke&&!Z||me)){const t=!e[ai]&&Q?j[aA]:"",a=Math.ceil(o[aq]-(W||0))
return t&&!d&&J&&o[ac]&&o.turn!==game.currentTurn&&!z(o[ac])?ne("ashore"):(we&&await ue(),{voyage:{hours:o[aq],landfall:le},tell_them:await ee(t&&a>0&&(o[ac]?z(o[ac]):!z(o[ab]))?"early":!t||!o[ac]&&z(o[ab])?be?ai:a_:"elsewhere",ye?{left:a,origin:ye}:{left:a})})}const _e=Q&&!e[ai]||me||t
if(o[ay]){const a=Ke(e),n=!C&&!_e&&!e[ai]&&a&&await Se(game,cm)
if(n&&n.asked===a){const e=o.held||=[],t=game.currentTurn
if(e[ah](t)||e[ad]<2&&e[av](t)&&(await m(),1))return{tell_them:"The ship stays in port: a port ruling is open.",next_call:n.ask+" Then run Sail with progress true."}
i[av]("No port ruling came, so the ship sails. This port's open events still wait for a ruling: Next Canon Event asks again on its next run.")}S&&!C&&ke&&ye&&!me&&(o[a_]=k=E,A=W=0,F=!1)
const r=o[ay],s=await g()
s||Ie("Find "+o[au]+" before continuing the confirmed voyage."),await s[cb](r.shipChanges)
const l=fe(e,s),u=t?{}:{[Oe]:null}
if(l&&r[cR]){const{name:e,...t}=l
u[cH]={...t,fields:he(l[aR].map(e=>r[cR][aN](t=>t[aw]===e[aw])||e),s)}}await game.currentState.update({trackers:u}),_e||await xe(game,a3,ae(o[au],C?"":o[ac],C?null:Math[bJ]((k+60*o[aq])/1440))),X(r.shipChanges.notes).todo[ad]&&await((game,e)=>xe(game,q,e||null))(game,s[an]),delete o[ay],o[aY]=!0,await m()}const ve=C?C.watch:W/24,Me=o[bm],Ne=o.rationStart??k,je=l(((F?k+60*o[aq]:E)-Ne)/60)
let Pe
if(null!=Me&&(T||d||e[ai]||Q)){let e=Math.max(Me,Math.min(je,Me+7))
if(!t&&o.shortTurn===game.currentTurn&&e>Me)return{voyage:re(),tell_them:await ee("short")}
const n=Array[b0]({length:Math.max(0,e-Me)},(e,t)=>"Day "+(Math[bJ](Ne/1440)+Me+t))
if((n[ad]||await Se(game,q))&&(Pe=await Le({ship:o[au],elapsedDays:n,cook:o.cook,stopOnShortage:!t,ms:Math.max(1,(a||2e3)-(Date.now()-s))})),Pe?.[ar])return await te(),await xe(game,a3,null),{tell_them:Pe[al]+a7+Pe.step}
const r=!t&&Pe?.went_without?.[ad]
if(r&&(e=Me+n.indexOf(Pe.day)+1,n.splice(e-Me),o.shortTurn=game.currentTurn,C&&(C.stop="Play the crew's response to the shortage. "+(C.stop||""),C[bo]=game.currentTurn)),n[ad]&&o[aL]){const{training:e}=await Ce(o[au],{practice:{trainee:o[aL].trainee,mentor:o[aL].mentor,source:o[aL].source,sea:o[aL][cv],labels:n}})
Pe={...Pe,training:e,tell_them:[Pe?.[al],e.note][aj](Boolean)[bj](a7)},e.done&&(o[aL]=null)}if(e>Me&&(o[bm]=e,await m()),r&&!C)return{...Pe,run_again:null,voyage:re(),tell_them:Pe[al]+a7+Pe.step}
if(e<je||Pe?.[cB])return{...Pe,run_again:Xe+"elapsed days."}}if(!x&&d&&!_e&&!Pe&&!F&&await qe(game)&&!C){const e=(o[bC]||o.anchor)&&(o.day!==ve||!o.pin||!o.vesselId)
return{voyage:{elapsed:W,hours:o[aq],landfall:le},tell_them:Qe,...e?{run_again:Ye+" to refresh the ship pin."}:{}}}const Ee=async()=>!d&&await async function(game,e){return!(!e||e.n>3)&&(e.turn===game.currentTurn||(await xe(game,c,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,await Se(game,c))?{run_again:Ze}:{}
if(a&&Date.now()-s>a-500)return{...Pe,voyage:re(),run_again:Xe+"voyage."}
let Re=""
if(_e||e[ai]||T&&o[aY]){const a=await Ce(o[au],{pilot:"pin",..._e&&Q&&!e[ai]?{place:j[aA]}:{},turn:A})
if(a.warning){if(Re=a.warning,_e&&p&&!t&&!o.pinTried)return o.pinTried=!0,await m(),{...Pe,voyage:re(),run_again:Ye+" to remove the offshore marker.",tell_them:(Pe?.[al]||"")+Re}}else a.pin&&(o.pin=a.pin,o.day=ve)
_e&&Q&&!e[ai]&&(a.pending&&await xe(game,bO,a.pending),a.log&&await(await g())[cb]({notes:a.log}))}if(_e){if(t&&d&&T&&!Q)return await m(),{...Pe,changing:!0,tell_them:(Pe?.[al]||"")+Re}
if(Q&&o.berth&&j[aQ]?.[am]===o.berth){const e=await Se(game,c)
e?.[b0]===o.berth&&e[au][am]===(await g())?.[af]&&await xe(game,c,null)}if(Q&&!e[ai]&&await xe(game,a8,j[aA]),o.unseen?.log&&!me&&z(o[ac])){const e=await D(game),t=await g(),a=t&&fe(e,t)
a&&await pe(game,a,a[aR].map(e=>oe(e)?ge(e,t,bw,o.unseen.log):e),t)}await te(Q&&!e[ai]&&(z(o[ac])?o[ac]:j[aA]))
const a=await Ee(),n=await ee(me&&we?"redirect":me?"course":"over")
return{...Pe,...a,voyage:null,tell_them:(Pe?.[al]?Pe[al]+a7:"")+n+Re}}if(e[ai]&&!o[aY]&&(o[aY]=!0),o[aY]===d&&o.pin===p&&o.day===f||await m(),null!=o[bo])return{...Pe,...await Ee(),voyage:re(),tell_them:"Play the encounter at sea. "+o.danger.meet+" When settled, run Sail with progress true and resolved true."}
if(C){const e=await Ce(o[au],{pilot:"report"})
return{...Pe,...await Ee(),voyage:{manual:!0},...e,tell_them:[Pe?.[al],e[al],Re][aj](Boolean)[bj](a7)}}if(T&&F&&!o[ac]){const e=se(r[ab])
if(!e||R(e)||[H,o[ab]][bh](t=>t&&K(e,t))||!(o[b$]=(await Ce(o[au],{place:e}))[cQ]))return{...Pe,voyage:re(),tell_them:await ee("pick")}
o[ac]=e,await m()}const Fe=F?0:Math.max(0,60*o[aq]-A)/60,Ue=Fe&&(y||e[ai])
return{...Pe,...await Ee(),voyage:{...re(),left:Fe,landfall:Fe?le:o[ac]},tell_them:(Pe?.[al]?Pe[al]+a7:"")+(Ue?b+a7:"")+await ee(0!==Fe?"going":o[ac]?o[cj]?"reveal":ac:ar,{hidden:ie})+Re}}(game,w,T,d.ms,d.dock,d,t)
if(t[0]&&(n[al]=(t[0]+a7+(n[al]||""))[bz]()),n.voyage&&!n[cB]){if($&&!$[az]&&!T&&!d.ms){const e=await j("card")
e.held?n[al]=("Show no sailing card this reply. "+(n[al]||""))[bz]():Object.assign(n,e)}return n[cl]?.key&&$.updateAsked!==game.currentTurn&&(n[al]+=" Finish any pending calendar check. "+M),n}return T&&await $e(game,ap,{..._,roster:await e(),...a?{changeFrom:$[a_]}:{}}),T?{...n,run_again:a?"Run Sail with cast_off true again to change course.":"Run Sail with cast_off true again: the old voyage is closed first, then she leaves."}:n}{const e=await Ce($[au],{pilot:bU})
if(e.pause||!e[a2]&&!e[cv]||$[au]!==_[bZ][au])return{waiting:!0,tell_them:e.pause||"Return to the original ship and run"+n+a9}}}let be
if(d[bV]){if(null==We(w[aX]))return Y
be=await I(game)
const e=_&&Je(be,_.id),t=e?.[aO](bu),a=t&&_[a1]?.[Number(t[1])],r=t?t[2]?.[aO](a9).map(Number):null,i=r?.[aj](Boolean),s=a&&r?.[ad]===g[ad]&&r.every(e=>Number.isInteger(e)&&e>=0&&e<=_.crew[ad])&&new Set(i).size===i[ad]
if("hand"===t?.[3]&&(!rt(_,a)||_[ch]!==await Ee(game,w,_[bZ][au])))return{waiting:!0,tell_them:"The port or course changed. Run"+n+" to reopen Set sail."}
if(s&&bR==typeof _[bS]&&Ke(w)===_?.id&&_[aX]===w[aX]&&await ze(game,w,_)&&!w[ai]){const n=Object[bK](g.map((e,t)=>[e,_.crew[r[t]-1]||""])),i=Number(t[1])?[]:_[bZ][cn]||[]
d={..._[bZ],...Number(t[1])?{leg:void 0}:{},...a,stations:n,nearby:i[b6](_[a1].map(e=>e[ab]))},_.mark=e,_[az]="hand"===t[3]}else{if(!_||w[ai]||!await ze(game,w,_))return{waiting:!0,tell_them:"Run"+n+" to reopen Set sail. Add destination when the player named a port."}
const e=d,t=_,a=Pe(String(se(d[ab])||"")[ak](/^((to|for|the)\s+)+/i,""))
let r=a&&t[a1][aN](e=>!e[bf]&&K(e[ab],a))
if(a&&!r){const e=(await Ce(t[bZ][au],{destinations:[a]})).distances[a]
e?.km&&(r={destination:e[aA]||a,km:e.km})}d={...t[bZ],plan:!0,...t.chooseDestination?{destination:void 0,courses:t[a1]}:{}},!r||d[ab]&&K(d[ab],r[ab])||(d={...d,destination:r[ab],km:r.km,hours:r[aq],guide:e[aI],local_guide:e[bi],confirmed_course:e[b3],nearby:void 0,leg:void 0,courses:t[a1]}),_=null}}if(d.plan&&!d[bf]&&d[ab]){await B(game)
const e=await async function(e,game){const t=String(e||"")[bz](),a=new RegExp(Ue+"|toward|towards|for) (the )?","i")
if(!a[a$](t)&&!new RegExp("^((the )?open "+Fe+"|wherever)\\b","i")[a$](t))return null
const n=t[aO](/[,;:!?\u2014\u2013]|\s-\s|\bthen\b|\btowards?\b|\bnear\b/i).map(e=>e[bz]()[ak](a,"")[bz]()),r=async e=>{if(V(e))return!0
try{return!!await game.files("Location").get(e)}catch(e){return!1}}
for(const e of[...new Set(n)][aj](Boolean)[aP](0,4))if(await r(e))return e
return null}(d[ab],game)
e?d={...d,destination:e}:function(e){const t=String(e||"")[bz]()[ag](),a="(?=\\s*$|\\s*[,.;:!?—–]|\\s+-\\s|\\s+wherever\\b)"
return t===ax[ag]()||new RegExp(Ue+") (the )?(open )?"+Fe+a)[a$](t)||new RegExp("^(the )?open "+Fe+a)[a$](t)||/^wherever the (wind|sea|current|tide)s?\b/[a$](t)||/^(anywhere|nowhere|no port|at sea)$/[a$](t)}(d[ab])&&(d={...d,destination:void 0,courses:void 0,km:void 0,hours:void 0})}const ke=_?.[az]?_[ch]:_||w[ai]||$?.[aY]&&ce(w)?"":await Ee(game,w,d[au])
if(d.plan&&!d[ab]&&!d[bp]?.[ad]){const e=[b_,bc][aN](e=>Re(ke,e)),t=await J(d[au])
await O(game,t)||await H(t)
const{nearest:a}=await Ce(t,{nearest:5}),n=(a||[])[aj](t=>!(R(t[ab])||ye(A(t[ab]))>8||e&&t.island===L(e))).map(({island:e,...t})=>t),r=(e?[{destination:e,km:110}]:[])[b6](n)[aP](0,4),i=n[Math[bJ](Math.random()*n[ad])]
i&&r[av]({destination:ax,km:i.km,drift:i[ab]}),r[ad]&&(d={...d,ship:t,courses:r})}const _e=!d[ab]&&!!d[bp]?.[ad]
if(_e&&(d={...d,...d[bp][0],courses:d[bp][aP](1)}),!d[ab]){if(d.plan)return{waiting:!0,tell_them:(await Ce("",{say:"noPorts"})).note}
let e
try{return await Le({...d,crew:!d[au]&&await z()})}catch(t){if($||w[ai]||!ce(w)||w[a6]?.[bh](e=>bW===e[aA])||Object[a5](d)[bh](([e,t])=>aJ!==e&&null!=t)||!/no day at sea due/[a$](t.message))throw t
e=await Te(game,ap),e?.[aX]===w[aX]&&Ke(w)===e.id&&await ze(game,w,e)&&Ie(G+"The Set sail card is open. If the player named a port, run Sail with cast_off true and destination: that port. Else wait for the player.")}return lt(e&&await ze(game,w,e)?{cast_off:!0}:{plan:!0},{game})}await B(game)
const ve={...d,weather:d[aJ]||"calm"},je=e=>String(e||w[aX]?.[aw]||w[aX]||"")[aO](",")[0]
ve[bf]&&ax===ve[ab]&&(ve.leg||(ve.leg=je()+a7+(w[bn]?.[aA]||"")+" out to sea"),ve.open=!0,ve[ab]=ve[bf])
const tt=w[ai]&&/\b(sea|ship|boat|sail)/i[a$](w[ai].via||""),at=!_&&!tt
ve[ab]=Pe(ve[ab]),_||!tt||K(se(w[ai].to),ve[ab])||Ie("Keep Craft's current destination, "+se(w[ai].to)+". Resolve that route first."),Array.isArray(ve[cn])&&(ve[cn]=ve[cn].map(se))
const nt=R(ve[ab])
nt&&await scripts.sailPlan({by:"bearing",ship:"",place:nt,guide:ve[aI],confirmed_course:ve[b3]})
const st=w[bn]?.[aA]
if(st&&K(st,ve[ab])&&Ie(G+"The ship is already at "+st+". A move along one coast needs no Sail."),!nt&&!V(ve[ab])){const e=async e=>{try{return await game.files(e).get(ve[ab])}catch(e){return!0}}
if(!await e("Location")&&!await e("Ship")){const e=function(e){const t=String(e||"")[ag]()[b9]("NFD")[ak](/[\u0300-\u036f]/g,"")[ak](/[^\p{L}\p{M}\p{N}]+/gu,a7)[bz](),a=(e,t)=>{let a=[...Array(t[ad]+1).keys()]
for(let n=1;n<=e[ad];n++){const r=[n]
for(let i=1;i<=t[ad];i++)r[i]=Math.min(a[i]+1,r[i-1]+1,a[i-1]+(e[n-1]!==t[i-1]))
a=r}return a[t[ad]]}
let n=null,r=4
for(const e of we.map(e=>e[0])[b6](Object.keys(U).map(e=>e[ak](/-/g,a7)))){const i=a(t,e)
i<r&&(r=i,n=e)}return n&&n[ak](/\b[a-z]/g,e=>e.toUpperCase())}(ve[ab])
Ie(G+"No place called "+ve[ab]+a9+(e?" Did you mean "+e+"?":"")+" Run Sail again with destination: <an existing island's name>.")}}if(ve[au]=await J(ve[au]),!ve[cv]){const e=ye(A(ve[ab])),t=String(le(w)?.[aR][aN](e=>"Current Sea"===e[aw])?.[a5]?.[0]?.ref?.[aA]||"")
ve[cv]=null==e?/new world/i[a$](t)?co:/paradise|grand/i[a$](t)?cC:ao:e<=8?ao:/fish-?man|punk|dress|zou|whole cake|wano|egghead|elbaf/i[a$](W(ve[ab]))||e>=20?co:cC}ve[aI]||(ve[aI]=ao===ve[cv]?bI:aM)
const ut=F(ve[ab]),ct=ut&&["punk hazard","zou"][ah](ut[0])?(await Ce(ve[au],{needle:ut[0],place:ve[ab],guide:ve[aI]})).directions:null,dt=!ve.leg
ve.leg||(ve.leg=(je(ve.day)+a7+(_?.[az]?ke:w[bn]?.[aA]||"")+" to "+ve[ab])[ak](/\s+/g,a7))
const ht=await O(game,ve[au])
ht||await H(ve[au])
let pt=String(ve.leg)[bz]()
pt[ad]>80&&(pt=pt[aP](0,72)+"#"+([...pt].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261)>>>0).toString(36))
const ft=X(ht.notes)
ft.sailed[bh](e=>e[ag]()===pt[ag]())&&Ie("The leg '"+pt+"' has already been sailed: use its result. A new leg: run Sail again with leg: \""+pt[aP](0,70)+' 2".')
const mt=ht.speed||ht.base_speed
at&&!ve[aq]&&!ve.km&&Re(ke,ve[ab])&&(ve.km=110)
const gt=[ve,...(at&&ve[bp]||[])[aP](0,10)][aj](e=>!e.km&&!e[aq]).map(e=>Pe(e[ab])),{aboard:wt,ashore:yt,shore:bt,distances:kt,roster:_t,place_id:vt,on_deck:St,deck_id:xt,boarding:Tt}=await Ce(ht[an],{destinations:gt,place:se(ve[ab])}),$t=ce(w)
if($t&&!St&&Ie(G+"Run Sail for the vessel the crew is aboard."),_&&_[bS]!==_t)return ot(game,w,be,_,r)
const Ct=kt[ve[ab]]
Ct?.[aA]&&(ve[ab]=Ct[aA]),ve[aq]||ve.km||(ve.km=Ct?.km),!ve[aq]&&ve.km&&mt&&(ve[aq]=Math.max(1,Math[bL](ve.km/mt))),ve[aq]||Ie(G+"No measured route to "+ve[ab]+". Use a charted route, or give known km or hours.")
let Lt=fe(w,ht)
!_||de(Lt,ht)&&!ue(le(w))[1]||(await Ce(ht[an],{on_ship:!0}),Lt=fe(await D(game),ht))
const Mt=me(Lt,ht,bw),Nt=function(e){const t=String(e||""),a=/sets on Day (\d+)/[cd](t),n=/points to (.+?)\.?$/[cd](t)
return t&&n?{setDay:a?Number(a[1]):null,to:n[1][aO](cD),text:t}:t[ah](E)?{setDay:a?Number(a[1]):null,to:[],at:t[aO](":")[0][bz](),text:t}:null}(Mt),It=(()=>{const e=/day\s*(\d+)/i[cd](String(ve.day||""))
if(e)return Number(e[1])
if(w[aX]&&Number.isInteger(w[aX].day))return w[aX].day
const t=/day\s*(\d+)/i[cd](String(w[aX]&&w[aX][aw]||w[aX]||""))
return t?Number(t[1]):null})()
!nt||aM!==ve[aI]||Nt&&Nt.to[bh](e=>K(e,ve[ab]))||Ie(G+"The ship has no recorded bearing to "+nt+". Use the confirmed independent course."),aM===ve[aI]&&ao!==ve[cv]&&Nt&&(null!=Nt.setDay&&null!=It&&It<Nt.setDay&&Ie(G+"The Log Pose is still recording this island: it sets on Day "+Nt.setDay+" (today is Day "+It+"). Wait, sail by an Eternal Pose, follow "+Me+", or sail with guide none."),Nt.to[ad]||Ie(G+"The Log Pose has recorded "+(Nt.at||"this island")+", but this world charts no onward course from there, so it cannot confirm "+ve[ab]+". Use an Eternal Pose or Vivre Card (guide eternal_pose) or "+Me+a9),Nt.to[bh](e=>K(e,ve[ab]))||Ie(G+"The Log Pose points to "+Nt.to[bj](cD)+", not "+ve[ab]+". Sail there, use an Eternal Pose for "+ve[ab]+", or follow "+Me+a9))
const Dt=function(e){const t=e&&e[aR][aN](e=>bH===e.kind&&aT===e[aw]),a=t&&t[a5]||[],n=new Set,r=[]
for(const e of a){const t=e.ref&&e.ref[aA]
if(!t||n.has(t[ag]()))continue
n.add(t[ag]())
const a=(e[aR]||[])[aN](e=>aH===e.kind&&aU===e[aw])
r[av]({name:t,role:Z(a&&a[aH])})}return r}(Lt),Ot=(ht[a2]||[])[aj](e=>e&&e[aW]).map(e=>{const t=e[aW],a=(n=t)?bR==typeof n?ee(n[aO]("#")[0]):n[cg]||n.slug||ee(n[an]||""):""
var n
const r=t[am]&&w[b7][aN](e=>e[aQ]&&e[aQ][am]===t[am]),i=Dt[aN](e=>ee(e[aA])===ee(a)||r&&e[aA]===r[aA])
return{key:t,slug:a,label:i&&i[aA]||r&&r[aA]||a,role:e[br],station:i&&i[br],row:e}}),jt=e=>{const t=Ot[aN](t=>ee(t.slug)===ee(e)||ee(t[aw])===ee(e))
if(t)return t
const a=Dt[aN](t=>ee(t[aA])===ee(e))
return{key:e,slug:ee(e),label:e,role:a&&a[br],row:null}}
let Pt=Ot[aP]()
if(ve[a2]&&ve[a2][ad]?Pt=ve[a2].map(jt):Pt[ad]||ft[bY][ah](te)||(Pt=Dt.map(e=>jt(e[aA]))),!ve[a2]?.[ad]||ce(w))for(const e of wt)Pt[bh](t=>ee(t[aw])===ee(e[aA])||t.key[am]===e[aQ][am])||Pt[av]({...jt(e[aA]),key:e[aQ],role:"Passenger"})
const Et=new Set
Pt=Pt[aj](e=>{const t=e.key[am]||e.slug
return!(!t||Et.has(t)||(Et.add(t),0))})
const Rt=Pt[aj](e=>bx!==e[br]),At=await game.files("Character").getMany(Rt.map(e=>e.key))
Rt.forEach((e,t)=>{e[aQ]=At[t]||null}),Pt=Pt[aj](e=>!yt[ah](e[aQ]?.[af]||e.key[am])&&!yt[ah](ee(e[aw])))
const Wt=bt[ad]?" Staying ashore: "+bt[bj](bX)+a9:""
Pt[ad]||Ie("Nobody is aboard the "+ht[an]+" to sail her. Name everyone aboard in aboard.")
const Ft=Pt[ad]+(ve.extra_mouths||0),Ut=Pt[aj](e=>e[aQ]),Bt=Ut.map(e=>({name:e[aQ][an],mods:g.map(t=>function(e,t){const a=f[t],n=e.challenge_rolls||[],r=n[aN](e=>e.key===a.skill)
let i=r?.proficiency_bonus||0
const s=n.map(e=>String(e.note||""))[bj](bX)
if(a.specialty){const e=s[aO](bX)[aj](e=>a.specialty[a$](e)).map(e=>Number(/^\+(\d+) /[cd](e)?.[1]||0))
i=Math.max(i,...e)}return i}(e[aQ],t))})),zt=ve[cR]||{},Vt=y(Object[bK](g.map(e=>{const t=Object.hasOwn(zt,e),n=t?Ut[aN](t=>ee(t[aQ][an])===ee(zt[e])):Ut[aN](t=>t.station===f[e][br])||Ut[aN](t=>!t.station&&((e,t)=>e[aQ]&&(e[aQ].crew_role||[])[ad]?e[aQ].crew_role[ah](t):e[br]===t)(t,f[e][br]))
return _&&t&&zt[e]&&!n&&Ie(a),[e,n?.[aQ][an]||""]})))
1===Ut[ad]&&!Object.hasOwn(zt,aB)&&g.every(e=>!Vt[e])&&(Vt[aB]=Ut[0][aQ][an])
const Kt=k(Bt,Vt),Gt=ht.facility_bonuses||{},Ht=We(w[aX]),Jt=re||at&&$?.[aY]&&$[au]===ht[an]&&(St||u[a$](w[bn]?.[aA]))&&null!=Ht&&Ae($[a_])&&Ht>=$[a_],qt=Jt?$.rationStart??$[a_]:Ht,Yt=Jt&&$[bm]||0,Xt=(Ht-qt)/60
if(at){const e=await Te(game,ap),t=e&&e.turn===game.currentTurn?e.seq+1:1,a=String(game.currentTurn)+" / "+t,n=await async function(e,t,a,n,game,r){const i=[{destination:e[ab],hours:e[aq],km:e.km,reference:r[e[ab]]?.[bN],sea:e[cv],guide:e[aI]}],s=(e[bp]||[])[aP](0,10).map(e=>({...e,destination:Pe(e[ab])}))
for(const e of[b_,bc])Re(t,e)&&s[av]({destination:e,km:110})
const o=s[aj](e=>!V(e[ab])&&!Re(t,e[ab])).map(e=>e[ab]),l=o[ad]?await game.files("Location").getMany(o):[]
for(const u of s){if(u[bf]){const t=u[aq]||a&&Math.max(1,Math[bL](u.km/a))
t>0&&i[ad]<5&&i[av]({destination:ax,drift:u[bf],hours:t,km:u.km,sea:e[cv],guide:e[aI]})
continue}const s=u[ab]
if(!V(s)&&!Re(t,s)&&!l[o.indexOf(s)]||R(s)||K(t,s)||i[bh](e=>K(e[ab],s)))continue
if(ao!==e[cv]&&(aM!==e[aI]||!n?.to[bh](e=>K(e,s))))continue
const c=ye(A(s))
if(ao===e[cv]&&null!=c&&c>8)continue
const d=u.km||r[s]?.km,h=u[aq]||a&&Math.max(1,Math[bL](d/a))
if(h>0&&i[av]({destination:s,hours:h,km:d,reference:r[s]?.[bN],sea:e[cv],guide:e[aI]}),i[ad]>=5)break}return i}(ve,ke,mt,Nt,game,kt),r={...d,destination:ve[ab],hours:ve[aq],km:ve.km,ship:ht[an],plan:!0,stations:Vt},i={id:a,turn:game.currentTurn,time:w[aX],from:Be(w),port:ke,routes:n,roster:_t}
return await $e(game,ap,{...i,seq:t,input:r,chooseDestination:_e,crew:Bt.map(e=>e[aA])}),await He(game,a),{waiting:!0,sailing_plan:{...i,ship:ht[an],destination:ve[ab],duration:b2+C(ve[aq]),roles:b(Vt),weather:ve[aJ],aboard:Ft,selected:_e?-1:0,crew:Bt,picks:Vt,bonuses:Gt,food:ie(ht).food,water:ie(ht).water,...Wt?{ashore:Wt[bz]()}:{},...Jt?{atSeaHours:Xt,paidDays:Yt}:{}},tell_them:"Show the Set sail card and stop. Wait for the player before departing."+Wt+(Wt?bt.every(e=>w[b7][bh](t=>t[aA]===e))?" To take one aboard first, run Challenge Shift with go: "+JSON[bA](bt)+a9:" Go ashore to them first, or sail without them.":"")}}const Qt=e[ve[cv]],Zt=Qt+t[ve[aJ]],ea=ao!==ve[cv],ta=[],aa=[],na=async(e,t,a,n)=>{const r=Kt[e],i=f[e],s=v(r,e,Gt,t),o=r[bb]&&(l={$name:r[bb][aA]},w[b7][aN](e=>e[aA][ag]()===l[an][ag]()))
var l
const u=r[bb]?.[aA]||aS,c={reason:i[br]+" ("+u+(r.cover?", −3":"")+")",against:{value:a,label:"Sea "+a},kind:"check",approach:i.approach}
o&&(c.by=o[aA]),n&&(c.show=n)
const d=await game.roll("1d10"+(h=s,h>=0?"+"+h:String(h)),c)
var h
return{margin:d[bP]-a,total:d[bP],text:i[br]+a7+u+cE+d[bP]+" vs "+a}},ra=await na(cJ,0,Zt),ia=ra[bD]>=0
ta[av](ra[aH]+(ia?" - sees trouble coming (helm +1)":" - misses it: the crew is SURPRISED by whatever meets the ship this leg")),ve.open&&aa[av]("OUT TO SEA: the sea carries the crew to "+ve[ab]+". They learn it only when land is in sight.")
let sa,oa,la=1,ua=ve[ab]
if(!ea||bI!==ve[aI]&&aK!==ve[aI]){const e=await na(aB,S(ve[aI]),Zt)
oa=b4+e[bP]+bs,sa=x(e[bD],ve[aI]),ar===sa&&(ve.km||ve[aq]*mt)<=({four_blues:100,paradise:500,new_world:733}[ve[cv]]||0)&&(sa=b8),ta[av](e[aH]+" - "+{fast:"a fine course: the leg is a quarter shorter",on:cp,off:"off course: the leg takes half as long again",lost:"LOST"}[sa])}else sa=ar,ta[av](b4+(Kt[aB][bb]?.[aA]||"unassigned")+": no roll - a compass is useless on the Grand Line and there is no Log Pose. The ship is LOST.")
const ca=_?.[az]?ke:_?.[b0]||se(w[ai]?.[b0])||Be(w),da=(await ht[ci]()).inside,ha=await Se(game,c),pa=ha?.n>0&&ha[au][am]===ht[af]&&ha[b0]===da?.[af],fa=await Se(game,a8),ma=re?$[ch]||"":_?.[az]?ke:[!$t&&ca,!pa&&da?.[an],fa][aN](e=>e&&V(e))||($t?fa&&!u[a$](fa)&&fa:ca)||""
if("fast"===sa&&(la*=.75),b8===sa&&(la*=1.5),ar===sa){la*=1.25
const e=(await Ce(ht[an],{nearest:6,around:ve[ab],within:(ve.km||ve[aq]*mt)/2})).nearest.map(e=>e[ab])
let t=(e[ad]?e:ve[cn]||[])[aj](e=>!(R(e)||K(e,ve[ab])||K(e,Be(w))||K(e,ma)))
_?.[az]&&t[ad]&&(t=(await Ce(ht[an],{pilot:ar,destinations:t[aP](0,11)})).ports),t[ad]?(ua=t[Math[bJ](Math.random()*t[ad])],aa[av]("Wrong course. Landfall will be at "+ua+". Keep it hidden until land is in sight.")):(ua=null,aa[av]("WRONG ISLAND: choose another reachable island near this route except Laugh Tale, Nakrowa and Yari. Reveal it at landfall."))}const ga=ua?ua===ve[ab]?vt:(await Ce(ht[an],{place:ua}))[cQ]:null,wa=!ua||ua===ve[ab]&&!ve.open?null:ve.open?await Ce(ht[an],{place:ua,sea:!0}).then(e=>e[cv]||{name:"the open sea",id:null}):{name:ve[ab],id:vt},ya=await na(bv,ia?1:0,Zt),ba=ya[bD]>=0
ba||(la*=1.25),ta[av](ya[aH]+(ba?" - holds her speed":" - loses way: the leg takes a quarter longer"))
const ka="storm"===ve[aJ]||"rough"===ve[aJ]&&!ba,_a={}
let va=ht[aV]||"Good"
if(ka){const e=await na(bd,0,Zt)
if(e[bD]>=0)ta[av](e[aH]+" - the hull holds")
else if("Poor"===va)la*=1.5,ta[av](e[aH]+" - already Poor, she is TAKING WATER: the leg takes half as long again and she needs repairs in port")
else{const t=p[va]||va
ta[av](e[aH]+" - the hull suffers: condition "+va+" -> "+t),va=t,_a[aV]=t}}const Sa=Math.max(1,Math[bL](ve[aq]*la*2)/2),xa=it(Sa,Xt,Yt),Ta=Sa>=12,$a=new Map,Ca=e=>($a.has(e.slug)||$a.set(e.slug,{name:e.row&&ee(e[aw])!==ee(e.slug)?e.slug:e[aw],key:ht[an]+a7+pt,days:0,no_food:0,no_water:0}),$a.get(e.slug)),{food:La,water:Ma}=ie(ht)
let Na=0
if(Kt.cook[bb]&&Ta&&xa){const e=await na("cook",0,Qt,aK)
e[bD]>=0?(Na=Math.ceil(Ft/5),ta[av](e[aH]+" - stretches the stores by "+Na+" Food per ration day")):ta[av](e[aH]+" - no saving")}if(Kt[ck][bb]&&Ta){const e=await na(ck,0,Qt,aK)
if(e[bD]>=0){const t=ve.hurt?ve.hurt.map(ee):null,a=Pt[aj](e=>!t||t[ah](ee(e.slug))||t[ah](ee(e[aw])))
for(const e of a)Ca(e).heal=!0
ta[av](e[aH]+" - tends the hurt"+(a[ad]?cE+a.map(e=>e[aw])[bj](bX)+" each heal 1 Health Increment if below full":": nobody needed it"))}else ta[av](e[aH]+" - no extra healing")}if(Kt[bM][bb]&&Ta){const e=await na(bM,0,Qt,aK)
if(e[bD]>=0){for(const e of Pt)bx!==e[br]&&(Ca(e).lift=!0)
ta[av](e[aH]+" - high spirits: the crew starts the next fight at +1 Valor")}else ta[av](e[aH]+" - no lift")}const Ia=ar===sa?ua:ve[ab]
let Da=null,Oa=null
const ja=!!ve.open||ar===sa
if(ea&&Ia&&(aM===ve[aI]||Nt)){const e=F(Ia)
if(R(Ia))Da=Ia+cE+E,aa[av](b5+Da+a9)
else if(e&&P[ah](e[0]))Oa=Mt||cI,aa[av]("Log Pose: unchanged at "+Ia+" ("+Oa+"). A course learned here is sailed by Vivre Card or Eternal Pose"+Ne+"; it is not the Log Pose's bearing.")
else{const t=e?e[1]:1,a=e?e[2]?e[2][aO](bu):[]:Nt?Nt.to[aj](e=>!K(e,Ia)):["the next island"],n=null==It?null:It+Math[bJ](Sa/24)
Da=a[ad]?(0===t||null==n?"Set: ":Ia+": sets on Day "+(n+t)+", then ")+"points to "+a[bj](cD):Ia+cE+(e&&t&&null!=n?"sets on Day "+(n+t)+"; ":"")+E,Da=Da[aP](0,160),aa[av](b5+Da+a9+(a[ad]?"":" Sail on by Eternal Pose or Vivre Card"+Ne+a9))}}ft.sailed[av](pt)
for(const e of[...$a.values()][aj](e=>e.days||e.heal||e.lift))ft.todo[av](e)
ft[bY][ah](te)||ft[bY][av](te)
let Pa=null
if(Ot[ad]!==Pt[ad]||Pt[bh]((e,t)=>e!==Ot[t])){const e=Pt[aj](e=>!e.row&&void 0===e[aQ])
if(e[ad]){const t=await game.files("Character").getMany(e.map(e=>e.key))
e.forEach((e,a)=>{e[aQ]=t[a]})}const t=[],a=[]
for(const e of Pt)if(e.row)t[av](e.row)
else if(e[aQ]){const a=g[aN](t=>Vt[t]===e[aQ][an])
t[av]({character:{referenceId:e[aQ][af],slug:e[aQ][cg],fileTypeSlug:aW},role:e[br]||a&&f[a][br]||cF})}else a[av](e[aw])
_a[a2]=t,Pa=cG+ht[an]+"'s aboard list now names "+t[ad]+" people.",a[ad]&&(Pa+=" There are "+a[ad]+" extra mouths without Character sheets.")}ft[bY]=ft[bY][aj](e=>!ne[a$](e[bz]()))
const Ea=Ft-(_a[a2]||ht[a2]||[])[ad]
let Ra
if(Ea>0&&ft[bY][av]("[nameless aboard: "+Ea+"]"),_a.notes=function(e){const t=e[bY][aP](),a=e.sailed[aP](-5),n=e.counted[aP](-10)
for(;t[ad]&&!t[t[ad]-1][bz]();)t.pop()
for(const e of a)t[av]("[sailed: "+e+"]")
for(const e of n)t[av]("[supplies counted: "+e+"]")
e.short[ad]&&t[av]("[short of rations: "+e.short[bj](bX)+"]")
for(const a of e.todo)t[av](Q(a))
const r=n[b6](a)
for(const a of e.written[aj](e=>{const t=e[aO](cf)[0]
return r[bh](e=>t.endsWith(a7+e))}))t[av]("[sheet written: "+a+"]")
return t[bj]("\n")}(ft),_||await ht[cb](_a),Lt&&(_||_a[aV]||Da&&!ja)){const e=Lt[aR].map(e=>{if(_?.[az]&&aE===e[aw])return{...e,text:"East Blue · by hand"}
if(_?.[az]&&a4===e[aw])return{...e,text:ar===sa?"Adrift":"See the sailing card"}
if(_&&aE===e[aw])return{...e,text:ve.open?ax:"Sailing for "+ve[ab]}
if(_&&a4===e[aw])return{...e,text:"About "+C(Sa)}
if(_&&bH===e.kind&&aT===e[aw]){const t=Pt[aj](e=>e[aQ])[aP](0,12).map(t=>{const a=Object.keys(Kt)[aN](e=>Kt[e][bb]?.[aA]===t[aQ][an]&&!Kt[e].cover),n=a&&f[a][br]||t.station||t[br]||cF,r=(e[a5]||[])[aN](e=>e.ref?.[am]===t[aQ][af]||e.ref?.[aA]===t[aQ][an]),i=r?.[aR]?.[aN](e=>aU===e[aw])?.[aH]
return{ref:{name:t[aQ][an],slug:t[aQ][cg],referenceId:t[aQ][af],fileTypeSlug:aW},fields:[{kind:aH,label:aU,text:Z(i)===n?i:n+" — Main Deck"}]}})
return{...e,entries:t}}return oe(e)?(Da&&!ja&&(e=ge(e,ht,bw,Da)),_a[aV]?((e,t,a)=>{const n=me({fields:[e]},t,bk)||"",r=/\b(Excellent|Good|Fair|Poor|Unknown)\b/
return ge(e,t,bk,r[a$](n)?n[ak](r,a):(a+a7+n)[bz]()[aP](0,160))})(e,ht,va):e):e})
_?Ra=e[aj](e=>oe(e)||[aT,aE,a4][ah](e[aw])):await pe(game,Lt,e,ht)}const Aa=[]
La<2*Ft&&Aa[av]("Food "+La+bE),Ma<2*Ft&&Aa[av]("Water "+Ma+bE),aa[av]("At landfall keep "+ht[an]+" as the ride and set place to "+(ua?ga||ua:"the island chosen")+a9)
const Wa=[...$a.values()][aj](e=>e.days||e.heal||e.lift),Fa=We(ve.day)??We(w[aX]),Ua=null==It||null==Fa?null:It+Math[bJ]((Fa%1440+60*Sa)/1440),Ba=ae(ht[an],ua,Ua)
_||await xe(game,a3,Ba),aa.unshift("The leg takes "+C(Sa)+(Sa!==ve[aq]?" instead of "+C(ve[aq]):"")+". Advance only time played, up to 24 hours or the time remaining. "+Ye+" after each stretch. Wait for landfall before going ashore."),Aa[ad]&&aa[av]("Low stores: "+Aa[bj](bX)+a9),ia||aa[av]("Surprised: if a ship, a sea beast or a hazard meets the crew this leg, the other side acts first (an Ambush Round)."),_a[aV]&&aa[av](cG+ht[an]+" is now "+va+a9),Pa&&aa[av](Pa),Wt&&aa[av](Wt[bz]()),ct&&aa[av]("Sailed by "+ct+a9)
let za=null
const Va=ar===sa?ua||"the island chosen for this leg":ve[ab]
{let e=0,t=null
try{const a=Pt[aj](e=>bx!==e[br]),n=a[aj](e=>!e[aQ])
if(n[ad]){const e=await game.files("Character").getMany(n.map(e=>e.row?e.row[aW]:e.key))
n.forEach((t,a)=>{t[aQ]=e[a]||null})}const r=a.map(e=>e[aQ])[aj](Boolean)
for(const a of r)a&&(a.bounty||0)>e&&(e=a.bounty,t=a[an])}catch(t){e=0}const a=i[aN](([t])=>e>=t)
if(a){const n=await game.roll("1d6",{reason:"Pursuers on "+t+"'s "+Math[bL](e/1e6)+"M bounty (they come on "+a[1]+cq});(null!=n[bP]?n[bP]:n.value)<=a[1]&&(za={bounty:t+" ("+e.toLocaleString("en-US")+" Beri)",who:a[2],lead:s[Math[bJ](Math.random()*s[ad])],at:Va},aa[av]("Pursuers: "+a[2]+" reach "+Va+cx+t+"'s trail, led by "+za.lead+". Field them from existing Characters or Monster templates. They arrive during the stay, not at the dock."))}}let Ka,Ga=null,Ha=null
try{const e=(w[a6]||[])[aN](e=>"Next canon event"===e[aA]),t=e&&e[aR][aN](e=>"list"===e.kind&&"Dangers"===e[aw]),a=(t&&t.items||[]).map(e=>String(e[aH]||"")[aO](bu))[aj](e=>e[ad]>=7).map(e=>{const[t,a,n,r,i]=e
return{id:t,scale:a,where:n[aO]("+").map(e=>e[ak](/-/g,a7)),slugs:n[aO]("+"),until:r,chance:Number(i)||0,meet:e[aP](e[ad]>=8?7:6)[bj](bu)}})[aj](e=>"faction"===e.until||null==Ua||Number(e.until)>=Ua),n=e=>!(ar===sa&&!ua)&&e.where[bh](e=>K(Va,e)),r=re||!$t&&u[a$](ca)?"":ma||($t?"":ca),i=e=>e.where[bh](e=>K(Va,e))&&e.where[bh](e=>K(r,e))&&!K(Va,r),s=a[aN](e=>"island"===e[cr]&&n(e))
if(s){if(Ha=[s.id,s[cr],s.slugs[bj]("+")][bj](bu),Ga={at:Va,meet:s.meet,how:aZ},aa[av]("Canon danger at "+Va+cE+s.meet+". It is there for this stay: put it in a scene."),!_)try{const a=t.items.map(e=>{const t=String(e[aH]||"")[aO](bu)
t[0]===s.id&&t[ad]>=7&&(t[5]="1")
const a=t[bj](bu)
return{...e,text:a[ad]>160?a[aP](0,159)+"…":a}}),{name:n,...r}=e
await game.currentState.update({trackers:{"Next canon event":{...r,fields:e[aR].map(e=>e===t?{...e,items:a}:e)}}})}catch(e){}}else{const e=a[aj](e=>"route"===e[cr]&&i(e)||cv===e[cr]&&e.where[ah](ve[cv])).sort((e,t)=>t[cs]-e[cs])[0]
if(e&&e[cs]>0){const t=await game.roll("1d6",{reason:"Canon danger in these waters (it comes on "+e[cs]+cq}),a=null!=t[bP]?t[bP]:t.value
Ka=a,a<=e[cs]&&(Ha=[e.id,e[cr],e.slugs[bj]("+")][bj](bu),Ga={at:Va,meet:e.meet,how:cv===e[cr]?"at sea":"on the route"},aa[av]("Canon danger: "+e.meet+". It finds the crew "+(cv===e[cr]?"during this leg or on landfall at ":"near ")+Va+a9))}}Ga&&za&&aa[av]("The pursuers and the canon danger meet the crew in the same scene.")}catch(e){Ga=null}const Ja=!_&&Wa[ad]?await Le({ship:ht[an],elapsedDays:[],ms:Math.max(1,2e3-(Date.now()-m))}):{}
Ja.crew?.[ad]&&aa[av]("Sheets: "+Ja.crew[bj]("; ")+a9)
const qa=ja?null:Re(ca,ua),Ya=Math.max(0,Ft-Na)*xa,Xa=Ft*xa
!da||pa&&ha.no||await xe(game,c,{ship:{slug:ht[cg],referenceId:ht[af],fileTypeSlug:au},from:da[af],n:pa?1:0})
const Qa=_?.[az]?{id:_.id,autoLeg:dt?pt:null,player:be[af],deck:xt||ht[an],watch:0,span:Math[bL](60*Sa),along:0,out:0,clock:We(w[aX]),lost:ar===sa,pursuit:za,dangerKey:Ha,island:aZ===Ga?.how?Ga:null,danger:Ga&&aZ!==Ga.how?Ga.meet:null}:null,Za={...Qa?{manual:Qa}:{danger:Ga,dangerKey:Ha,pursuit:za},ship:ht[an],vesselId:ht[af],from:ca,port:ma,destination:ve[ab],landfall:ua,landfallId:ga,hours:Sa,start:Ht,turn:game.currentTurn,points:qa,pin:null,day:null,started:!!tt||!!re,berth:da?.[af]||null,rationDays:Yt,...re?{rationStart:qt}:{},cook:Na,training:ve[aL]?{...ve[aL],sea:ve[cv]}:null,...ja?{unseen:{log:Da}}:{},...wa?{goal:wa}:{},..._?{departure:{shipChanges:_a,stations:Ra,onDeck:$t}}:{}}
if(Qa||(Za.checks="Cast-off · "+(oa||"")+"Helm "+ya[bP]+" vs "+Zt,Ka&&(Za.seaRoll=Ka)),await et(Za,xt),await $e(game,De,Za),await xe(game,bO,null),await xe(game,"Voyage underway",ht[an]),_){await $e(game,ap,null),await He(game,"Starting "+_.id)
const e=be[aC]||{}
await N(be,e,(e[aF]||[])[aj](e=>e!==_.mark))}const en=_&&!re?Ge(ma):null,tn=(en?"Send next_call first with only its named inputs. Once clear, resume the voyage. ":"")+Tt
return Qa?{manual:!0,aboard:Ft,stations:ta,surprised:!ia,...Qa[ar]?{}:{hours:Sa},next_call:en,tell_them:o(be)+"Steer by hand. "+tn+" Sail keeps time."+(Qa[ar]?" Lost. Keep landfall hidden.":"")+Wt}:{pursuit:za,danger:Ga,run_again:Ja[cB]||null,next_call:en,leg:pt,difficulty:Zt+" ("+ve[cv][ak]("_",a7)+("calm"!==ve[aJ]?bX+ve[aJ]:"")+")",stations:ta,course:{fast:"ahead of time",on:cp,off:"off course",lost:"wrong island"}[sa],landfall:ua,landfall_id:ga,travel_to:wa?wa.id||wa[aA]:ga||ua||null,directions:ct,log_pose:Da||(Oa?"Unchanged: "+Oa:null),hours:Sa,surprised:!ia,condition:va,aboard:Ft,fast_stores:_?{food:Ya,water:Xa,short:La<Ya||Ma<Xa}:null,rations:"Stores are charged as time passes.",tell_them:_?o(be)+tn+(ja?" Keep landfall hidden until land is in sight.":"")+Wt:(/^the /i[a$](ht[an])?"":cG)+ht[an]+" sails for "+ve[ab]+". "+aa[bj](a7)}}
