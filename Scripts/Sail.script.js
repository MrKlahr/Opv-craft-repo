// $craft {"referenceId":"27e0038f-796d-5a25-91c3-10f5ff6f3812","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="destination",ac="$referenceId",ad="landfall",af="length",ag="toLowerCase",ah="includes",ai="filter",aj="travel",ak="tell_them",al="referenceId",am="$name",ao="replace",ap="four_blues",aq="ship",ar="Sail plan",au="hours",av="lost",aw="label",ax="push",ay="scene_state",az="name",aA="manual",aB="Out to sea",aC="departure",aD="navigator",aE="rounded-2xl border border-amber-400/50 p-3",aF="Role & Station",aG="text",aH="Course & Destination",aI="startsWith",aJ="card_marks",aK="none",aL="member",aM="guide",aN="weather",aO="split",aP="file",aQ="training",aR="log_pose",aS="find",aT="slice",aU="fields",aV="Unassigned",aW="Run Sail with watch_card true.",aX="Crew & Stations",aY="condition",aZ="stringify",a$="character",a_="time",a0="started",a1="on the island",a2="test",a3="start",a4="sailing_plan",a5="routes",a6="aboard",a7="Landfall due",a8="Voyage & ETA",a9="some",bb="entries",bc=".",bd="trackers",bf="Known place",bg="cast_off",bh=" ",bi="join",bj="Shell Town",bk="shipwright",bl="drift",bm="font-serif font-bold",bn="stopped",bo="local_guide",bp="concat",bq="Condition",br="secondary",bs="rationDays",bu="role",bv="place",bw="courses",bx="location",bz="|",bA="helmsman",bB="Log Pose",bC="Prisoner",bD="sail:",bE="points",bF="margin",bG=" (under 2 days)",bH="fileTypeSlug",bI="LIMIT_EXCEEDED",bJ="trim",bK="records",bL="compass",bM="#f1e6cf",bN="text-sm",bO="run_again",bP=" — Main Deck",bQ="fromEntries",bR="input",bS="musician",bT="passage",bU="reference",bV="Pending berth",bW="people",bX=" · ",bY="eternal_pose",bZ="string",b$="roster",b_="Button",b0="status",b1="Valor combat",b2="stations",b3=", ",b4="floor",b5="round",b6="other",b7="sea",b8="landfallId",b9="Goa Kingdom",cb="exec",cc="from",cd=": ",cf="panel",cg="Estimated ",ch="confirmed_course",ci="Log Pose: ",cj="off",ck="update",cl="dressrosa",cm=" | ",cn="$slug",co="port",cp="relations",cq="goal",cr="doctor",cs=" - ",cu="Where now",cv="nearby",cw="new_world",cx="on course",cy="scale",cz="chance",cA="fish-man",cB="Set sail",cC="Cast off",cD="Forecast",cE="passage:",cF="paradise",cG=" or ",cH="Deckhand",cI="The ",cJ="On Ship",cK="Not set",cL="lookout",cM="#14282a",cN="#f2cd7a",cO="options",cP="default",cQ="progress",cR="place_id"
const e={four_blues:6,paradise:8,new_world:10},t={calm:0,rough:2,storm:4},a="The crew has changed. Ask for a new Set sail card.",n=" Sail with plan true",i="The crew has changed. Run"+n+".",s=e=>e?.[am]?e[am]+" is the player. Omit every **"+e[am]+"** line. Only NPCs may speak. ":"",r=e=>Math[b4]((e+24-12)/24),o=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,l="Leaves port",u=["Sea","Battle Map","Ship"]
async function c(game,e,t,a){if(!e||bx!==e[bH])return!1
if(a[a9](e=>e&&I(e)===I(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!u[ah](t.type)}catch(e){if(e&&bI===e.code)throw e
return!1}}const d={Excellent:"Good",Good:"Fair",Fair:"Poor",Poor:"Poor"},h={navigator:{role:"Navigator",skill:"knowledge",specialty:/navigat|weather/i,approach:"know"},helmsman:{role:"Helmsman",skill:"athletic",specialty:/helm|sailing|seamanship/i,approach:"agility"},lookout:{role:"Lookout",skill:"observation",specialty:null,approach:"notice",bonus:"observation"},shipwright:{role:"Shipwright",skill:"engineering",specialty:/shipwright|carpent/i,approach:"tinker",bonus:"damage_control"},cook:{role:"Cook",skill:"knowledge",specialty:/cook/i,approach:"wild"},doctor:{role:"Doctor",skill:"healing",specialty:null,approach:"tend",bonus:"healing"},musician:{role:"Musician",skill:"empathy",specialty:/music|perform|sing/i,approach:"perform"}},p=["navigator","helmsman","lookout","shipwright"],f=["cook","doctor","musician"],m=[...p,...f],g=e=>new Set(e[bW][ai](e=>e.isPlayer).map(e=>ee(e[az]))[bp]((e[bd][aS](e=>"Party"===e[az])?.[aU]||[])[ai](e=>"Player faction"!==e[aw]).flatMap(e=>(e[bb]||[]).map(e=>ee(e.ref?.[az])))[ai](Boolean)))
function w(e,t,a){const n={...e},i=new Set
t&&(n[t]=a,a&&i.add(ee(a)))
for(const e of m){const a=ee(n[e])
a&&e!==t&&(i.has(a)?n[e]="":i.add(a))}return n}const y=(e,t)=>!e.hand||p[ah](t),b=e=>m.map(t=>h[t][bu]+bX+(e[t]||aV))
function k(e,t){return Object[bQ](m.map((a,n)=>{const i=e[aS](e=>e[az]===t[a])
return[a,{member:i,cover:!i,proficiency:i?.mods[n]||0}]}))}const _=(e,t)=>t[h[e].bonus]||0,v=(e,t,a,n=0)=>e.proficiency+(e.cover?-3:0)+_(t,a)+n,S=e=>[bY,bo][ah](e)?2:aK===e?-2:0,x=(e,t)=>e>=5?"fast":e>=0?"on":e>=-4||[bY,bo][ah](t)?cj:av,T=e=>Math[b5](100*e)+"%",$=e=>(e>=0?"+":"")+e
function C(e){const t=Math[b5](2*e)/2
return t<48?t+" hours":Math[b5](t/24*10)/10+" days ("+t+" hours)"}function I(e){return String(e||"")[ag]().normalize("NFD")[ao](/[\u0300-\u036f'’"]/g,"")[ao](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ao](/^-+|-+$/g,"")}const L="End the reply at the sailing card.",N=(e,t,a)=>e[ck]({scene_state:{...t,card_marks:a}}),D=game=>game.playerCharacter(),M=game=>game.currentState.get(),O=(game,e)=>game.files("Ship").get(e),j=[["reverse mountain",0,"Whisky Peak"],["twin capes",0,"Whisky Peak"],["whisky peak",1,"Little Garden"],["little garden",365,"Drum Island"],["drum",2,"Alabasta"],["alabasta",3,"Jaya"],["nanohana",3,"Jaya"],["alubarna",3,"Jaya"],["rainbase",3,"Jaya"],["yuba",3,"Jaya"],["jaya",1,"Skypiea"],["mock town",1,"Skypiea"],["skypiea",2,"Long Ring Long Land"],["angel island",2,"Long Ring Long Land"],["upper yard",2,"Long Ring Long Land"],["long ring",2,"Water 7"],["water 7",7,"Thriller Bark"],["thriller bark",1,"Sabaody Archipelago"],["sabaody",0,"Fish-Man Island"],["fish-man island",0,"Raijin Island|Risky Red Island|Mystoria Island"],["raijin island",null,null],["risky red island",null,null],["mystoria island",null,null],["punk hazard",1,"Dressrosa"],["dressrosa",2,null],["zou",null,null],["whole cake",2,"Wano Country"],["wano",3,"Egghead|Elbaf"]],P=["zou"],E="onward course not charted"
function R(e){const t=I(e)
return["laugh-tale","raftel","the-final-island"][ah](t)?"Laugh Tale":"nakrowa"===t?"Nakrowa":"yari"===t?"Yari":null}const A=e=>{if(null!=ye(e))return String(e||"")
const t=I(e),a=z(e)
return a&&a!==t?a[ao](/-/g,bh):String(e||"")},W=e=>A(e)[ag]()[ao]("cactus island","whisky peak")[ao](/dress[\s-]*rosa/g,cl)[ao](/fish[\s-]*man/g,cA),F=e=>{const t=W(e)
return j[aS](([e])=>t[ah](e))||null}
let B={}
async function U(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[cb](String(e&&e.content||""))
return B=t?JSON.parse(t[1]):{},B}const z=e=>{const t=(e=>String(e??"")[ag]().normalize("NFD")[ao](/[\u0300-\u036f'’"]/g,"")[ao](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ao](/^-|-$/g,""))(e)
return B[t]||t},K=e=>null!=ye(e)||!!F(e)||Object.values(B)[ah](z(e))
function G(e,t){if(z(e)&&z(e)===z(t))return!0
const a=F(e),n=F(t)
if(a||n)return!!a&&!!n&&a[0]===n[0]
const i=I(W(e)),s=I(W(t))
return!!i&&i===s}const J="Nothing was changed. ",V=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],H=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,q="Sheets due"
function Y(e){const t=/day\s*(\d+)/i[cb](String(e||""))
return t?"Day "+Number(t[1]):String(e||"")[bJ]()}function X(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const a of String(e||"")[aO]("\n")){const e=a[bJ]()
let n=/^\[sailed: (.*)\]$/[cb](e)
n?t.sailed[ax](n[1]):(n=/^\[supplies counted: (.*)\]$/[cb](e),n?t.counted[ax](Y(n[1])):(n=/^\[short of rations: (.*)\]$/[cb](e),n?t.short=n[1][aO](",").map(e=>e[bJ]())[ai](Boolean):(n=/^\[sheet written: (.*)\]$/[cb](e),n?t.written[ax](n[1]):(n=H[cb](e),n?t.todo[ax]({key:n[1],name:n[2],days:Number(n[3]),no_food:Number(n[4]),no_water:Number(n[5]),heal:"1"===n[6],lift:"1"===n[7]}):t[b6][ax](a)))))}return t}const Q=e=>"[sheet to write: "+e.key+cm+e[az]+cm+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bi](",")+"]"
function Z(e){const t=String(e||"")[aO](/\s[—–-]\s/)[0][bJ]()[ag]()
return t&&(V[aS](e=>e[ag]()===t)||V[aS](e=>e[ag]()[aO](" / ")[ah](t)))||null}const ee=e=>String(e||"")[ag]()[ao](/['’"]/g,"")[ao](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ao](/^-|-$/g,""),te="[aboard manifest reconciled]",ae=(e,t,a)=>e+bz+(t||"")+bz+(a??""),ne=/^\[nameless aboard: (\d+)\]$/,ie={food:"Food",water:"Water",ammo:"Cannon Ammo"},se=e=>{const t=e?.supplies||{},a={}
for(const e in ie)a[e]=Math.max(0,Math[b4](t[e]||0))
return a},re=e=>{const t=String(e||"")[bJ](),a=/#[0-9a-f]{6,}$/i[a2](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a2](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a2](t)?t[ao](/#[0-9a-f]+$/i,"")[aO]("-")[ai](Boolean).map(e=>e[0].toUpperCase()+e[aT](1))[bi](bh):e},oe=e=>bK===e.kind&&"Vessel"===e[aw],le=e=>e[bd][aS](e=>cJ===e[az]),ue=e=>e?.[aU]?.[aS](oe)?.[bb]||[],ce=e=>[aq,"ship-compartment"][ah](e[bv]?.[aP]?.[bH]),de=(e,t)=>{const a=ue(e)
return a[aS](e=>e.ref?.[al]===t[ac])||a[aS](e=>!e.ref?.[al]&&[t[am],t[cn]][a9](t=>String(t)[ag]()===String(e.ref?.[az])[ag]()))},he=(e,t)=>e.map(e=>{const a=oe(e)&&(de({fields:[e]},t)||{fields:[{kind:aG,label:bq,text:t[aY]||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[az]?a.ref:{fileTypeSlug:aq,name:t[am],referenceId:t[ac]}}]}:e}),pe=(game,e,t,a)=>{const{name:n,...i}=e
return de(e,a)&&game.currentState.update({trackers:{"On Ship":{...i,fields:he(t,a)}}})},fe=(e,t)=>{const a=le(e)
return!a||!de(a,t)&&ue(a)[a9](e=>e.ref?.[az])?null:a},me=(e,t,a)=>de(e,t)?.[aU]?.[aS](e=>e[aw]===a)?.[aG],ge=(e,t,a,n)=>{const i=de({fields:[e]},t),s=(e=[],t)=>e[a9](e=>e[aw]===a)?e:[...e,t]
return{...e,each:s(e.each,{kind:aG,label:a,text:cK}),entries:(e[bb]||[]).map(e=>e!==i?e:{...e,fields:s(e[aU],{kind:aG,label:a}).map(e=>e[aw]===a?{...e,text:n}:e)})}},we=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],ye=e=>{const t=(e=>String(e||"")[ag]()[ao](/dress[\s-]*rosa/g,cl)[ao](/fish[\s-]*man/g,cA))(e),a=we[aS](([e])=>t[ah](e))
return a?a[1]:null},be="Script Memory",ke=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_e=async(game,e,t)=>{const a=await ke(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[aZ](n))}
async function ve(game,e,t,a){const n=await ke(game,!0),i={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in i))return
delete i[t]}else i[t]=a
await n[ck]({[e]:i})}const Se=(game,e)=>_e(game,"marks",e),xe=(game,e,t)=>ve(game,"marks",e,t),Te=(game,e)=>_e(game,"jobs",e),$e=(game,e,t)=>ve(game,"jobs",e,t),Ce=(e,t)=>scripts.sailPlan({by:"sail",ship:e,...t}),Ie=({ship:e,extra_mouths:t,day:a,ms:n,elapsedDays:i,cook:s,stopOnShortage:r,crew:o})=>Ce(e||"",{at_sea:{extra_mouths:t,day:a,ms:n,elapsedDays:i,cook:s,stopOnShortage:r,crew:o}}),Le="someone who knows the way (guide local_guide)",Ne=" (guide eternal_pose) or with a guide (guide local_guide)",De=e=>{throw new Error(e)},Me="Sail voyage",Oe="Sail confirmation",je=[[.77,.35],[.774,.362],[.769,.378],[.765,.401],[.76,.419]],Pe=e=>/^shells? town$/i[a2](re(e))?bj:re(e)
async function Ee(game,e,t){const a=await(async(game,e)=>{const t=await(async(game,e)=>{const t=e[bv]?.[aP]
return ce(e)?aq===t[bH]?t:(await game.files("Ship Compartment").get(t))?.ship:null})(game,e),a=t&&await game.files("Ship").get(t)
return a?.[am]||""})(game,e)
return a?t&&a!==t?"":Pe(await Se(game,bf)):Pe(Ue(e))}function Re(e,t){const a=e=>/^(?:dawn island|goa kingdom)$/i[a2](String(e)),n=e=>/^shells? town$/i[a2](String(e))
return a(e)&&n(t)?je:n(e)&&a(t)?[...je].reverse():null}const Ae=e=>Number.isSafeInteger(e)&&e>=0
function We(e){const t=e?.[aw]??e,a=bZ==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cb](t)
if(!a)return null
let n=+a[2]
if(a[4]?!n||n>12:n>23)return null
a[4]&&(n=n%12+("pm"===a[4][ag]()?12:0))
const i=60*(24*+a[1]+n)+ +a[3]
return Ae(i)?i:null}const Fe="(sea|ocean|water|waters)",Be="^(straight |head |heading |sail |sailing )?(out )?(to|into|onto"
function Ue(e){return e[bv]?e[bv][az]:e[aj]?e[aj][cc]:null}const ze=async(game,e,t)=>t[cc]===Ue(e)||!e[aj]&&!!t[co]&&t[co]===await Ee(game,e,t[aq]||t[bR][aq]),Ke=e=>e[bd][aS](e=>"Sail confirmation"===e[az]),Ge=e=>Ke(e)?.[aU][0]?.[aG],Je=e=>"Run Next Canon Event with leaving true"+(e?" and island "+e:"")+bc,Ve=(game,e)=>game.currentState.update({trackers:{[Oe]:e?{hidden:!0,lasts:"game",fields:[{kind:aG,label:"Plan",text:e}]}:null}}),He=(e,t)=>(e?.[ay]?.[aJ]||[])[aS](e=>e[aI](bD+t+bz)),qe=(e,t,a,n,i)=>N(e,e[ay]||{},(e[ay]?.[aJ]||[])[ai](e=>!e[aI](bD))[bp](bD+t+bz+a+bz+n[bi](bc)+(i?"|hand":"")))
async function Ye(game){const e=await Se(game,l)
if(!e||e.n>3||e.turn!==game.currentTurn)return!1
try{const t=await O(game,e[aq]),a=t&&(await t[cp]()).inside
a&&a[ac]===e[cc]&&await t.unlink(a)}catch(t){return await xe(game,l,{...e,n:4,no:1}),!1}return await xe(game,l,null),!0}const Xe="Run Sail with progress true",Qe=Xe+" again to finish the ",Ze="The ship's record has left her old port. Go on with the scene.",et=Xe+" again. It takes the ship's record out of her old port."
async function tt(e,t){const a=!(!e.unseen&&!e[cq]),n=e[aA]?.[av]||e[cq]&&e[cq][az]!==e[ab],i=await Ce(e[aq],{origin:e[co]||e[cc]!==e[aq]&&e[cc]||"?",place:n?aB:e[ab]})
e.chart=i.chart||{id:t||e[aq],name:e[aq],deck:!0},(a||n)&&(e[bE]=e.day=e.anchor=null,e[aA]&&(e[aA].at=null)),i.pin&&(e.pin=i.pin,e[bE]=e.anchor=null),e[bE]||(e[bE]=i[bE]||null),!e[bE]&&i[a3]&&(e.anchor=i[a3])}function at(a,n){const{crew:i,picks:s,weather:r,bonuses:o}=a,l=k(i,w(s)),u=e[n[b7]],c=u+t[r],d=(e,t=0,a=c)=>((e,t)=>Math.min(1,Math.max(0,(11+e-t)/10)))(v(l[e],e,o,t),a),p=ap!==n[b7]&&[bL,aK][ah](n[aM]),g=Array[cc]({length:10},(e,t)=>p?av:x(t+1+v(l[aD],aD,o,S(n[aM]))-c,n[aM])),y=g[ai](e=>av!==e)[af]/10,b=d(cL),C=b*d(bA,1)+(1-b)*d(bA),I="storm"===r?1-d(bk):"rough"===r?(1-C)*(1-d(bk)):0,L={navigator:T(y)+" intended port · "+T(g[ai](e=>cj===e)[af]/10)+" delayed",helmsman:T(C)+" keeps speed · +25% time on a miss",lookout:T(1-b)+" surprise if trouble appears · +1 to helm if spotted",shipwright:T(I)+" risk of hull strain",cook:T(d("cook",0,u))+" chance to stretch food",doctor:T(d(cr,0,u))+" chance to tend injuries",musician:T(d(bS,0,u))+" chance of +1 Valor next fight"}
return m.map(e=>{const t=l[e],a=aD===e?S(n[aM]):0,i=_(e,o)
if(!t[aL]&&f[ah](e))return h[e][bu]+" · Unassigned"
const s=[$(t.proficiency)+" proficiency",t.cover&&"−3 unassigned",i&&$(i)+" ship",a&&$(a)+" guidance"][ai](Boolean)[bi](bX)
return h[e][bu]+bX+s+cm+L[e]})}const nt=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),it=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),st=(e,t)=>ap===t?.[b7]&&!t[bl]&&null!=We(e[a_])&&!!Re(e[co],t[ab]),rt=(e,t=0,a=0)=>Math.max(0,r(e+t)-a),ot={Lookout:["keeps a sharp watch","keeps a poor watch"],Navigator:["on course","off course"],Helmsman:["holds her speed","loses time"],Shipwright:["the hull holds","the hull suffers"],Cook:["stretches the food","no food saved"],Doctor:["tends the hurt","no extra healing"],Musician:["high spirits","no lift"]},lt=e=>{const[t,...a]=e[aO](cs),n=/misses it|off course|LOST|useless|loses way|suffers|TAKING WATER|^no /[a2](a[bi](cs))
return{roll:t,failed:n,text:(n?"Failed":"Passed")+cd+(ot[/^\w+/[cb](t)?.[0]]?.[+n]||a[bi](cs))}}
async function ut(game,e,t){const n=await M(game);(!e||e.accepted||Ge(n)!==e.id||e[a_]!==n[a_]||!await ze(game,n,e)||n[aj]||t&&e[co]!==await Ee(game,n,e[aq]))&&De("This course has changed. Ask for the current sailing card.")
const i=await D(game)
i&&g(n).has(ee(i[am]))||De("Only a Party player can choose.")
const{roster:s}=await Ce(e[aq])
return s!==e[b$]&&De(a),i}async function ct(game,e,t,a,n){const i=t[ay]||{}
return await N(t,i,(i[aJ]||[])[ai](e=>!e[aI](bD+a.id+bz))),Ge(e)===a.id&&await Ve(game),await $e(game,ar,null),{waiting:!0,tell_them:n}}export default defineScript({visibility:"player",description:"Run with plan true to open the route card, even without a port. After a card press, follow Do First's step.",beforeNarrationTrigger:"The crew plots a leg, pushes off, asks to set sail or continues at sea.",afterNarrationTrigger:"When the crew is sailing quietly aboard their ship at sea, run with watch_card true.",input:{watch_card:{type:"boolean",optional:true,description:"Reopen the next quiet watch without advancing."},restock:{type:"object",optional:true,description:"Food and water fished, hunted or plundered, with its source.",properties:{food:{type:"integer",optional:true,minimum:0,maximum:100},water:{type:"integer",optional:true,minimum:0,maximum:100},source:{type:"string"}}},plan:{type:"boolean",optional:true,description:"True to open the route card."},cast_off:{type:"boolean",optional:true,description:"After Set sail. Pass this alone."},resolved:{type:"boolean",optional:true,description:"With progress after a paused watch's encounter or shortage is settled."},departed:{type:"string",optional:true,description:"With progress to repair a missing or invalid start. Use Day N, HH:MM."},progress:{type:"boolean",optional:true,description:"Plays the time passed."},ship:{type:"string",optional:true,description:"Defaults to the current vessel."},leg:{type:"string",optional:true,description:"The leg's own name. Leave out."},destination:{type:"string",optional:true,description:"Port the player named. Omit for nearby choices."},courses:{type:"array",optional:true,description:"Other reachable ports.",items:{type:"object",properties:{destination:{type:"string"},km:{type:"number",optional:true,minimum:1},hours:{type:"number",optional:true,minimum:1}}}},km:{type:"number",optional:true,minimum:1,description:"If the chart has none."},hours:{type:"number",optional:true,minimum:1,description:"Calm voyage time instead of km."},sea:{type:"string",optional:true,enum:["four_blues","paradise","new_world"],description:"Leave out."},weather:{type:"string",enum:["calm","rough","storm"],default:"calm",description:"The sea today."},guide:{type:"string",optional:true,enum:["compass","log_pose","eternal_pose","local_guide","none"],description:"eternal_pose includes Vivre Cards."},confirmed_course:{type:"object",optional:true,description:"Established evidence for Laugh Tale, Nakrowa or Yari.",properties:{source:{type:"string",description:"How the crew confirmed the bearings."},readings:{type:"array",optional:true,items:{type:"string"},description:"Sources of all four deciphered Road Poneglyph readings."},nakrowa_established:{type:"boolean",optional:true,description:"Established in play."},yari_approach:{type:"string",optional:true,enum:["Paradise","South-East Calm Belt","South Blue"]},belt_passage:{type:"string",optional:true,description:"How the vessel crosses the Calm Belt."}}},training:{type:"object",optional:true,description:"Train Tier 1→2 for 3 days with a Tier 2+ mentor aboard, once per mentor per sea.",properties:{trainee:{type:"string"},mentor:{type:"string"},source:{type:"string",description:"The Source Kit's name."}}},nearby:{type:"array",optional:true,items:{type:"string"},description:"Nearby Location names for a missed landfall."},stations:{type:"object",optional:true,description:"Names aboard, one role each.",properties:{navigator:{type:"string",optional:true},helmsman:{type:"string",optional:true},lookout:{type:"string",optional:true},shipwright:{type:"string",optional:true},cook:{type:"string",optional:true},doctor:{type:"string",optional:true},musician:{type:"string",optional:true}}},aboard:{type:"array",optional:true,items:{type:"string"},description:"Named manifest including prisoners."},extra_mouths:{type:"integer",optional:true,minimum:0,description:"Aboard without a Character file."},day:{type:"string",optional:true,description:"Defaults to the game clock."},ms:{type:"integer",optional:true,minimum:100,description:"Leave out."},dock:{type:"string",optional:true,description:"Leave out."},hurt:{type:"array",optional:true,items:{type:"string"},description:"Doctor's patients; defaults to all."}},card(e){const t=e.helm||e[bT]
return t?function(e){return it({bgColor:cM,className:aE},[nt(e[aq],cN,bm),...e.image?[it({bgImage:e.image,bgImageFit:"contain",className:"w-full h-52"})]:[],...e.meter?[{type:"Meter",props:e.meter}]:[],...(e.rolls||[]).map(e=>it({gap:aK},[nt(e.roll,bM,bN),nt(e[aG],e.failed?"#f0a08a":"#a9d8b0","text-xs")])),...e.note?[nt(e.note,bM,bN)]:[],...e[cO].map(({heading:t,label:a,turn:n,update:i})=>({type:b_,props:{label:a,turn:n||"Continue the sea journey by hand. "+a,variant:!1===i?cP:br},on:{press:t?{action:"steer",params:{heading:t,key:e.key}}:{action:"sailOn",params:{update:i}}}}))])}(t):e[a4]?function(e){const{ship:t,routes:a,selected:n,crew:i,panel:s,weather:r,aboard:o,accepted:l}=e,u=w(e.picks),c=a[n],d=e=>nt(e,cN,bm),p=e=>nt(e,bM,bN),f=(e,t,a)=>({type:b_,props:{label:e,variant:br},on:{press:{action:"choose",params:{kind:t,value:a}}}}),g=(e,t,a,n=br,i)=>({type:b_,props:{label:e,turn:t,variant:n,disabled:i},on:{press:{action:"castOff",params:a}}}),b=e=>it({className:"flex-1 min-w-48"},e),k=((e,t)=>it({gap:aK,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/a2ff93ad-f678-43f1-b441-80336482403b",className:"self-center w-72 max-w-full h-28 shrink-0 pl-6 pt-6"},[nt(t,"#6b321e","text-xs tracking-wide uppercase"),nt(e,"#244846","max-w-32 line-clamp-2 text-lg font-serif font-bold leading-tight")]))(t,l&&c?"Course confirmed":cB),_=e=>it({bgColor:cM,className:aE},[k,...e])
if(l)return _([p(c?.[ab]||"")])
const v=e=>it({gap:"xs",className:"border-l border-amber-400/50 pl-2"},e),S=[d("Destination"),f(c?.[ab]||"Choose destination",cf,ab),ab===s?v(a.map((e,t)=>e[bl]?null:f(e[ab],s,String(t)))):null,d("Crew stations"),...m.flatMap(e=>{const t=f(h[e][bu]+bX+(u[e]||aV),cf,e)
return s!==e?[t]:[t,v([f(aV,e,""),...i[ai](t=>y(t,e)).map(t=>{const a=m[aS](e=>u[e]===t[az])
return f(t[az]+(a&&a!==e?" · move from "+h[a][bu]:""),e,t[az])})])]}),st(e,c)?g("Steer by hand","Set sail by hand for "+c[ab]+bc,{manual:!0}):null,g(cB,"Set sail for "+(c?.[ab]||"")+" on "+t+bc,{},cP,!c),a[a9](e=>e[bl])?g(cC,cC+(e[co]?" from "+e[co]:"")+" on "+t+", no port chosen.",{open:!0}):null],x=c?rt(c[au],e.atSeaHours,e.paidDays)*o:0,T=[p(r+" weather · "+o+" aboard"),e.ashore?p(e.ashore):null],$="Food "+e.food+" · Water "+e.water,I=c?[d(cD),p((c.km?c.km+" km · ":"")+C(c[au])+" estimated"),c[bU]?p("Chart reference · "+c[bU]):null,...T,p($+" · About "+x+" of each for this course"),...at(e,c).map(p)]:[d(cD),...T,p($)]
return _([it({direction:"horizontal",gap:"lg",className:"flex-wrap"},[b(S),b(I)])])}(e[a4]):null},actions:{sailOn:{input:{update:{type:"boolean"}},startsTurn:true,async run({update:e},{game,result:t}){const a=t.helm,n=t[bT]||a,i=n?.update_key,s=" Ask for a new sailing card.",r=n?.key?await scripts.sailPlan({by:"press",ship:n[aq],turn:game.currentTurn}):{why:"Already pressed. Say Continue."},o=r[bT],l=!o||o.meter?.[aw]!==n.meter?.[aw]||a&&!e||e&&!i?r.why||"This card is out of date."+s:o.key!==n.key||a&&o.turn!==n.turn?"An older card. Use the newest one, or ask for a new one.":o.update_key!==i&&"That offer has passed."+s
l&&De(l)
const u=await D(game),c=u[ay]||{},d=(c[aJ]||[])[ai](e=>!(e[aI](cE)||i&&e[aI]("wu:")))
return i&&d[ax]("wu:"+i+(e?":yes":":no")),await N(u,c,[...d,cE+o.turn]),{passage:{ship:n[aq],note:e?"World Update requested":"Under way",options:[]},tell_them:"Run Do First."}}},choose:{input:{kind:{type:"string"},value:{type:"string"}},async run({kind:e,value:t},{game,result:a}){const n=a[a4]
if(await ut(game,n),cf===e&&(ab===t||m[ah](t)))return{...a,sailing_plan:{...n,panel:t}}
if(ab===e&&/^\d+$/[a2](t)&&n[a5][Number(t)]){const e=n[a5][Number(t)]
return{...a,sailing_plan:{...n,selected:Number(t),destination:e[ab],duration:cg+C(e[au]),panel:null}}}(!m[ah](e)||t&&!n.crew[a9](e=>e[az]===t))&&De("Choose someone aboard, or leave the station open.")
const i=w(n.picks,e,t)
return{...a,sailing_plan:{...n,picks:i,roles:b(i),panel:null}}}},steer:{input:{heading:{type:"string"},key:{type:"string"}},startsTurn:true,async run({heading:e,key:t},{game,result:a}){const n=await Te(game,Me),i=n?.[aA],s=await M(game),r=await D(game)
i&&!i.done&&!i.stop&&a.helm?.[cO]?.[af]&&t===a.helm.key&&t===(e=>[e.id,e.watch,e.clock][bi](bz))(i)&&(e=>e.done||e.stop?[]:e[av]?[bl]:["ahead",...e.along||e.out?["back"]:[],...e.out<e.limit?["east"]:[]])(i)[ah](e)&&!s[aj]&&We(s[a_])===i.clock||De("Old or changed course. Ask for the current watch.")
const o=await Ce(n[aq],{pilot:b0})
o[a6]||De(o.pause||"Return aboard before steering."),r&&r[ac]===i.player&&g(s).has(ee(r[am]))||De("Only the player at the helm can steer.")
const l=r[ay]||{},u=l[aJ]||[]
return u[a9](e=>e[aI]("watch:"))&&De("Already ordered. Wait for the next watch."),await N(r,l,[...u,"watch:"+t+bz+e]),{helm:{...a.helm,options:[],note:"Heading ordered."},tell_them:Xe+bc}}},castOff:{input:{manual:{type:"boolean",optional:true},open:{type:"boolean",optional:true}},startsTurn:true,async run({manual:e,open:t},{game,result:n}){const i=n[a4],s=t?i[a5].findIndex(e=>e[bl]):i.selected,r=await ut(game,i,e)
e&&!st(i,i[a5][s])&&De("Steer only on the marked coast with a clock."),i[a5][s]||De("Choose a destination first."),He(r,i.id)&&De("This course was already confirmed.")
const o=w(i.picks),l=m.map(e=>{const t=i.crew.findIndex(t=>t[az]===o[e])+1
return o[e]&&!t?De(a):t})
return await qe(r,i.id,s,l,e),{...n,sailing_plan:{...i,selected:s,picks:o,roles:b(o),accepted:!0},tell_them:"Run Do First. Run Sail with cast_off true. Follow its next_call first."}}}},async run(e,t){const{restock:a,...n}=e
if(!a||!(e.plan||e[cQ]||e[bg]||e.watch_card||e.day))return dt(e,t)
const i=await dt({restock:{...a,again:!0},ship:e[aq]},t),s=await dt(n,t)
return{...s,tell_them:i[ak][ao](/ Play on\.$/,"")+bh+(s[ak]||"")}}})
async function dt(a,{game}){const u=Date.now(),f=await M(game)
let g=a[bg]?await Te(game,ar):null
const _=Object[bb](a).every(([e,t])=>aN===e||null==t)
if((_||a[bg]||a[ab]||a.plan)&&!f[aj]&&!f[bd]?.[a9](e=>b1===e[az])){const e=await Te(game,ar),t=await D(game),n=e&&He(t,e.id)
if(e&&e[a_]===f[a_]&&Ge(f)===e.id&&(n?!a[bg]:e.turn<game.currentTurn&&await ze(game,f,e))){const i=_&&n,s=i?null:(await scripts.sceneBonds({by:"sail",request:JSON[aZ]({card:e,mark:n,call:a})})).at
null==s||n||await qe(t,e.id,s,m.map(t=>e.crew.indexOf(e[bR][b2]?.[t])+1)),(i||null!=s)&&(g=e,a={cast_off:!0})}}const T=!!g&&!f[aj]&&!!He(await D(game),g.id),$=(!a.day||f[bv]||f[aj]||f[bW]?.[af]||a[ab]||a.plan)&&await Te(game,Me),j=async e=>{const t=()=>scripts.sailPlan({by:e,ship:$?.[aq]||"",turn:game.currentTurn}),a=await t()
return a.scene&&(await scripts.sceneBonds({by:b7,request:""+_})).closed?Date.now()-u>1500?{held:1,step:aW}:t():a},z=async(e=aq)=>$?.[aq]||(await scripts.shop({crew_ship:!0}))[e],V=async e=>De((await Ce(e||"",{say:"noShip"})).note),H=async e=>e||await z()||V()
if(a.watch_card){const e=Ge(f)?.[aI](game.currentTurn+" /"),t=await j(e||!$?"wu":"reopen"),a=!t.wu&&!t.held&&(t.on||e)
return a||t.wu||t.held||!Object.keys(t)[af]?{tell_them:a?a.endsWith?.(bz)?"Keep this reply's sailing card. Follow the step in the earlier Sail result.":L:t.wu?"End the reply at the World Update card.":"No sailing card is open now. "+(t.step||($?"Follow Do First's step.":"No voyage is underway. Play on."))}:t}if(a.restock)return Ce(a[aq]||await z("stores"),{restock:a.restock})
if((a[bg]||a.plan&&$?.turn===game.currentTurn&&(!a[ab]||G(a[ab],$[ab])))&&!g&&$?.[aC]&&!$[aA]&&!$[a0]&&!f[aj]){const e=(await Se(game,cu))?.sail
return{next_call:e&&e===Ge(f)?Xe+bc:Je($[co])}}const Y={waiting:!0,tell_them:"Set the exact scene time in Day N, HH:MM format. Ask if unknown. Then retry Sail with cast_off true."},ie=T&&$?.[a0]&&null!=g.changeFrom&&g.changeFrom===$[a3]
if($?.[aA]||a[cQ]||$&&(T||!a.plan||f[aj])){const e=async()=>T&&(await Ce(g[bR][aq]))[b$],t=await e()
if(T){if(null==We(f[a_]))return Y
if(g[a_]!==f[a_]||!await ze(game,f,g)||Ge(f)!==g.id||t!==g[b$])return ct(game,f,await D(game),g,t!==g[b$]?i:"The saved voyage is unchanged. For a new course, run"+n+bc)}if(!ie){const t=[],{changing:n,...i}=await async function(game,e,t,a,n,i,s){const u=Date.now(),d=await Te(game,Me)
if(!d)return await Ye(game)?{voyage:null,tell_them:Ze}:Ce(i[aq]||"",{pilot:"dock"})
const{started:h,pin:p,day:f}=d,m=()=>$e(game,Me,d),g=()=>O(game,d[aq])
let{aboard:w,sea:y,board:b,start:k,pause:_}=await Ce(d[aq],{pilot:b0,...i[cQ]&&i.departed?{departed:i.departed}:{}})
if(_)return{voyage:{},tell_them:_}
const v=!Ae(d[a3]),S=!(h||v||d[bs]||null!=f||p||d.advance||d[bn]),x=h&&w&&(!d.chart||d.resume),T=w||y
x&&delete d.resume
const $=!d.chart&&(x||e[aj]||d[aC]||d[aA]||o[a2](e[bv]?.[az]))
if($&&await tt(d,d[aA]?.deck),(x||$||v)&&(d[a3]=k,await m()),null!=d[bn]&&i.resolved&&d[bn]<game.currentTurn&&(delete d[bn],d.danger=null,await m()),d[aA]){const t=d[aA][av]&&!d[ad]&&i[ab]
t&&await U(game)
const a=await Ce(d[aq],{pilot:"step",resolved:i.resolved,...t&&![d[cc],d[ab]][a9](e=>G(e,t))?{place:t}:{}})
if(a.pause)return{voyage:{manual:!0},tell_them:a.pause}
if(a.order){const e=await D(game),t=e[ay]
await N(e,t,t[aJ][ai](e=>e!==a.order))}a[a_]&&(await game.currentState.update({time:a[a_]}),e={...e,time:a[a_]}),a.docked||JSON[aZ](d)!==JSON[aZ](a.voyage)&&(Object.assign(d,a.voyage),h&&await m())}const C=d[aA]
let L,j=e[bv],P=ce(e)
try{L=n&&aK!==n?JSON.parse(n):null}catch(e){L=void 0}const E=We(e[a_])
let A=E-k,W=A/60,F=C?C.done:W>=d[au]
const B=w&&F&&!C?.stop?aK===n?null:L&&L[ac]?L:await async function(game,e,t){const a=We(t)
if(!e||!e[aq]||null!==a&&null!=e[a3]&&(a-e[a3])/60<e[au]-.5)return null
let n=null
try{const t=await game.files("Ship").get(e[aq])
n=t&&(await t[cp]()).inside}catch(e){if([bI,"CONFLICT","SERVER_ERROR"][ah](e&&e.code))throw e
return null}return n&&n[am]&&n[ac]!==e.berth&&![e[co],e[cc]][a9](e=>e&&I(e)===I(n[am]))&&await c(game,{referenceId:n[ac],slug:n[cn],fileTypeSlug:bx},n[am],[e[ad],e[ab],e[cq]?.[az]])?n:null}(game,d,e[a_]):null
B&&(!C||d[ad]&&I(B[am])===I(d[ad]))&&(j={name:B[am],file:{referenceId:B[ac],slug:B[cn],fileTypeSlug:bx}},P=!1),await U(game)
const z=e=>!!e&&G(j[az],e)
j&&!P&&!e[aj]&&(F||h)&&d[cq]&&z(d[ab])&&!z(d[ad])&&(d.askedTurn!==game.currentTurn&&Object.assign(d,{askedTurn:game.currentTurn,asked:(d.asked||0)+1}),(t||d.asked>2)&&Object.assign(d,{landfall:d[ab],landfallId:d[cq].id,goal:null}),await m())
const J=!B&&T||j&&!P&&!z(d[ad])&&(o[a2](j[az])||!!d[ad]&&z(d[cq]?.[az])),V=d[co]??d[cc]??"",H=j&&K(V)&&K(j[az]),Y=!!j&&(j[aP]?!!B||!P&&!J&&await c(game,j[aP],j[az],[d[ad],d[ab]]):K(j[az])||z(V)||z(d[ad])||z(d[ab])),Q=j&&!P&&Y&&!J&&(h||!z(V)&&(H||F||z(d[ad]))),Z=!e[aj]&&Q&&F,ee=async(e,t)=>(await Ce(d[aq],{note:{kind:e,here:j?j[az]:"",port:V,from:d[cc]||V,destination:d[ab],hours:d[au],landfall:d[ad]||"",set:d[b8]||d[ad]||"",goal:d[cq]?d[cq][az]:d[ad]||d[ab],aim:b,...t}})).note,te=t=>scripts.shop({voyage_end:{due:!(!B&&!C),ashore:!(!Q||e[aj]),port:t||""}}),ne=async a=>{await te()
const n=await Se(game,l)
return 0===n?.n&&await xe(game,l,null),!t&&Ke(e)&&await Ve(game),{voyage:null,tell_them:await ee(t?"dropped":a)}},ie=()=>({elapsed:W,hours:d[au]}),se=!(!d.unseen&&!d[cq]),le=se?null:d[ad],ue=async()=>{d.left||(d.left=!0,await m())},de=re(e[aj]?.to||Z&&j[az])
let me=e[aj]&&!G(de,d[ad]||d[ab])&&!(d[cq]&&G(de,d[cq][az]))
if(t&&!h){if(!Z||d[ad]&&!z(d[ad]))return ne()
d[ad]=d[ad]||j[az]}if(!(C||Q||h||e[aj]||T)){if(J)await ue()
else if(j&&(z(V)||d[aC]&&!d.left&&!P&&!j[aP]&&!K(j[az]))&&d.turn!==game.currentTurn&&(d.left||W>=6))return ne(d.left?"back":"waited")
const e=Math.max(0,Math.ceil(d[au]-(W||0)))
return{voyage:{elapsed:W,hours:d[au],left:d[au],landfall:le},tell_them:await ee(d[ad]?J?F?"sight":b7:"depart":av,{left:e,aboard:!!P,stay:!d.left,closes:!!P||!j||z(V)||!j[aP]&&!K(j[az]),port_hours:6})}}const we=e[aj]&&/\b(sea|ship|boat|sail)/i[a2](e[aj].via||""),ye=re(e[aj]?.[cc]),be=!ye||G(ye,d[cc])||I(ye)===I(d[aq])||!!d[aC]?.onDeck,ke=we&&be
if(d[aC]&&Z&&(me=!G(de,d[ad])),d[aC]&&!d[ad]&&(ke||Z)&&(me=!de||G(de,d[ab])||G(de,d[cc])||R(de)||!await game.files("Location").get(de),me||(d[ad]=de,d[b8]=(await Ce(d[aq],{place:de}))[cR])),!C&&!T&&d[aC]&&(!ke&&!Z||me)){const t=!e[aj]&&Q?j[az]:"",a=Math.ceil(d[au]-(W||0))
return t&&!h&&H&&d[ad]&&d.turn!==game.currentTurn&&!z(d[ad])?ne("ashore"):(we&&await ue(),{voyage:{hours:d[au],landfall:le},tell_them:await ee(t&&a>0&&(d[ad]?z(d[ad]):!z(d[ab]))?"early":!t||!d[ad]&&z(d[ab])?be?aj:a3:"elsewhere",ye?{left:a,origin:ye}:{left:a})})}const _e=Q&&!e[aj]||me||t
if(d[aC]){const a=Ge(e),n=!C&&!_e&&!e[aj]&&a&&await Se(game,cu)
if(n&&n.asked===a){const e=d.held||=[],t=game.currentTurn
if(e[ah](t)||e[af]<2&&e[ax](t)&&(await m(),1))return{tell_them:"The ship stays in port: a port ruling is open.",next_call:n.ask+" Then run Sail with progress true."}
s[ax]("No port ruling came, so the ship sails. This port's open events still wait for a ruling: Next Canon Event asks again on its next run.")}S&&!C&&ke&&ye&&!me&&(d[a3]=k=E,A=W=0,F=!1)
const i=d[aC],r=await g()
r||De("Find "+d[aq]+" before continuing the confirmed voyage."),await r[ck](i.shipChanges)
const o=fe(e,r),l=t?{}:{[Oe]:null}
if(o&&i[b2]){const{name:e,...t}=o
l[cJ]={...t,fields:he(o[aU].map(e=>i[b2][aS](t=>t[aw]===e[aw])||e),r)}}await game.currentState.update({trackers:l}),_e||await xe(game,a7,ae(d[aq],C?"":d[ad],C?null:Math[b4]((k+60*d[au])/1440))),X(i.shipChanges.notes).todo[af]&&await((game,e)=>xe(game,q,e||null))(game,r[am]),delete d[aC],d[a0]=!0,await m()}const ve=C?C.watch:W/24,Le=d[bs],Ne=d.rationStart??k,je=r(((F?k+60*d[au]:E)-Ne)/60)
let Pe
if(null!=Le&&(T||h||e[aj]||Q)){let e=Math.max(Le,Math.min(je,Le+7))
if(!t&&d.shortTurn===game.currentTurn&&e>Le)return{voyage:ie(),tell_them:await ee("short")}
const n=Array[cc]({length:Math.max(0,e-Le)},(e,t)=>"Day "+(Math[b4](Ne/1440)+Le+t))
if((n[af]||await Se(game,q))&&(Pe=await Ie({ship:d[aq],elapsedDays:n,cook:d.cook,stopOnShortage:!t,ms:Math.max(1,(a||2e3)-(Date.now()-u))})),Pe?.[av])return await te(),await xe(game,a7,null),{tell_them:Pe[ak]+bh+Pe.step}
const i=!t&&Pe?.went_without?.[af]
if(i&&(e=Le+n.indexOf(Pe.day)+1,n.splice(e-Le),d.shortTurn=game.currentTurn,C&&(C.stop="Play the crew's response to the shortage. "+(C.stop||""),C[bn]=game.currentTurn)),n[af]&&d[aQ]){const{training:e}=await Ce(d[aq],{practice:{trainee:d[aQ].trainee,mentor:d[aQ].mentor,source:d[aQ].source,sea:d[aQ][b7],labels:n}})
Pe={...Pe,training:e,tell_them:[Pe?.[ak],e.note][ai](Boolean)[bi](bh)},e.done&&(d[aQ]=null)}if(e>Le&&(d[bs]=e,await m()),i&&!C)return{...Pe,run_again:null,voyage:ie(),tell_them:Pe[ak]+bh+Pe.step}
if(e<je||Pe?.[bO])return{...Pe,run_again:Qe+"elapsed days."}}if(!x&&h&&!_e&&!Pe&&!F&&await Ye(game)&&!C){const e=(d[bE]||d.anchor)&&(d.day!==ve||!d.pin||!d.vesselId)
return{voyage:{elapsed:W,hours:d[au],landfall:le},tell_them:Ze,...e?{run_again:Xe+" to refresh the ship pin."}:{}}}const Ee=async()=>!h&&await async function(game,e){return!(!e||e.n>3)&&(e.turn===game.currentTurn||(await xe(game,l,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,await Se(game,l))?{run_again:et}:{}
if(a&&Date.now()-u>a-500)return{...Pe,voyage:ie(),run_again:Qe+"voyage."}
let Re=""
if(_e||e[aj]||T&&d[a0]){const a=await Ce(d[aq],{pilot:"pin",..._e&&Q&&!e[aj]?{place:j[az]}:{},turn:A})
if(a.warning){if(Re=a.warning,_e&&p&&!t&&!d.pinTried)return d.pinTried=!0,await m(),{...Pe,voyage:ie(),run_again:Xe+" to remove the offshore marker.",tell_them:(Pe?.[ak]||"")+Re}}else a.pin&&(d.pin=a.pin,d.day=ve)
_e&&Q&&!e[aj]&&(a.pending&&await xe(game,bV,a.pending),a.log&&await(await g())[ck]({notes:a.log}))}if(_e){if(t&&h&&T&&!Q)return await m(),{...Pe,changing:!0,tell_them:(Pe?.[ak]||"")+Re}
if(Q&&d.berth&&j[aP]?.[al]===d.berth){const e=await Se(game,l)
e?.[cc]===d.berth&&e[aq][al]===(await g())?.[ac]&&await xe(game,l,null)}if(Q&&!e[aj]&&await xe(game,bf,j[az]),d.unseen?.log&&!me&&z(d[ad])){const e=await M(game),t=await g(),a=t&&fe(e,t)
a&&await pe(game,a,a[aU].map(e=>oe(e)?ge(e,t,bB,d.unseen.log):e),t)}await te(Q&&!e[aj]&&(z(d[ad])?d[ad]:j[az]))
const a=await Ee(),n=await ee(me&&we?"redirect":me?"course":"over")
return{...Pe,...a,voyage:null,tell_them:(Pe?.[ak]?Pe[ak]+bh:"")+n+Re}}if(e[aj]&&!d[a0]&&(d[a0]=!0),d[a0]===h&&d.pin===p&&d.day===f||await m(),null!=d[bn])return{...Pe,...await Ee(),voyage:ie(),tell_them:"Play the encounter at sea. "+d.danger.meet+" When settled, run Sail with progress true and resolved true."}
if(C){const e=await Ce(d[aq],{pilot:"report"})
return{...Pe,...await Ee(),voyage:{manual:!0},...e,tell_them:[Pe?.[ak],e[ak],Re][ai](Boolean)[bi](bh)}}if(T&&F&&!d[ad]){const e=re(i[ab])
if(!e||R(e)||[V,d[ab]][a9](t=>t&&G(e,t))||!(d[b8]=(await Ce(d[aq],{place:e}))[cR]))return{...Pe,voyage:ie(),tell_them:await ee("pick")}
d[ad]=e,await m()}const Fe=F?0:Math.max(0,60*d[au]-A)/60,Be=Fe&&(y||e[aj])
return{...Pe,...await Ee(),voyage:{...ie(),left:Fe,landfall:Fe?le:d[ad]},tell_them:(Pe?.[ak]?Pe[ak]+bh:"")+(Be?b+bh:"")+await ee(0!==Fe?"going":d[ad]?d[cq]?"reveal":ad:av,{hidden:se})+Re}}(game,f,T,a.ms,a.dock,a,t)
if(t[0]&&(i[ak]=(t[0]+bh+(i[ak]||""))[bJ]()),i.voyage&&!i[bO]){if($&&!$[aA]&&!T&&!a.ms&&Date.now()-u>1500&&i.voyage.left>0&&null==(await Te(game,Me))?.[bn])i[bO]=aW,i[ak]+=" Finish any pending calendar check."
else if($&&!$[aA]&&!T&&!a.ms){const e=await j("card")
e.held?i[ak]=(e.step?(i[ak]||"")+bh+e.step:"Show no sailing card this reply. "+(i[ak]||""))[bJ]():Object.assign(i,e)}return i[bT]?.key&&$.updateAsked!==game.currentTurn&&(i[ak]+=" Finish any pending calendar check. "+L+(be=i[bT],be?.[cO]?.[0]?" Its button reads: "+be[cO][0][aw]+bc:"")),i}return T&&await $e(game,ar,{...g,roster:await e(),...n?{changeFrom:$[a3]}:{}}),T?{...i,run_again:n?"Run Sail with cast_off true again to change course.":"Run Sail with cast_off true again: the old voyage is closed first, then she leaves."}:i}{const e=await Ce($[aq],{pilot:b0})
if(e.pause||!e[a6]&&!e[b7]||$[aq]!==g[bR][aq])return{waiting:!0,tell_them:e.pause||"Return to the original ship and run"+n+bc}}}var be
let ke
if(a[bg]){if(null==We(f[a_]))return Y
ke=await D(game)
const e=g&&He(ke,g.id),t=e?.[aO](bz),i=t&&g[a5]?.[Number(t[1])],s=t?t[2]?.[aO](bc).map(Number):null,r=s?.[ai](Boolean),o=i&&s?.[af]===m[af]&&s.every(e=>Number.isInteger(e)&&e>=0&&e<=g.crew[af])&&new Set(r).size===r[af]
if("hand"===t?.[3]&&(!st(g,i)||g[co]!==await Ee(game,f,g[bR][aq])))return{waiting:!0,tell_them:"The port or course changed. Run"+n+" to reopen Set sail."}
if(o&&bZ==typeof g[b$]&&Ge(f)===g?.id&&g[a_]===f[a_]&&await ze(game,f,g)&&!f[aj]){const n=Object[bQ](m.map((e,t)=>[e,g.crew[s[t]-1]||""])),r=Number(t[1])?[]:g[bR][cv]||[]
a={...g[bR],...Number(t[1])?{leg:void 0}:{},...i,stations:n,nearby:r[bp](g[a5].map(e=>e[ab]))},g.mark=e,g[aA]="hand"===t[3]}else{if(!g||f[aj]||!await ze(game,f,g))return{waiting:!0,tell_them:"Run"+n+" to reopen Set sail. Add destination when the player named a port."}
const e=a,t=g,i=Pe(String(re(a[ab])||"")[ao](/^((to|for|the)\s+)+/i,""))
let s=i&&t[a5][aS](e=>!e[bl]&&G(e[ab],i))
if(i&&!s){const e=(await Ce(t[bR][aq],{destinations:[i]})).distances[i]
e?.km&&(s={destination:e[az]||i,km:e.km})}a={...t[bR],plan:!0,...t.chooseDestination?{destination:void 0,courses:t[a5]}:{}},!s||a[ab]&&G(a[ab],s[ab])||(a={...a,destination:s[ab],km:s.km,hours:s[au],guide:e[aM],local_guide:e[bo],confirmed_course:e[ch],nearby:void 0,leg:void 0,courses:t[a5]}),g=null}}if(a.plan&&!a[bl]&&a[ab]){await U(game)
const e=await async function(e,game){const t=String(e||"")[bJ](),a=new RegExp(Be+"|toward|towards|for) (the )?","i")
if(!a[a2](t)&&!new RegExp("^((the )?open "+Fe+"|wherever)\\b","i")[a2](t))return null
const n=t[aO](/[,;:!?\u2014\u2013]|\s-\s|\bthen\b|\btowards?\b|\bnear\b/i).map(e=>e[bJ]()[ao](a,"")[bJ]()),i=async e=>{if(K(e))return!0
try{return!!await game.files("Location").get(e)}catch(e){return!1}}
for(const e of[...new Set(n)][ai](Boolean)[aT](0,4))if(await i(e))return e
return null}(a[ab],game)
e?a={...a,destination:e}:function(e){const t=String(e||"")[bJ]()[ag](),a="(?=\\s*$|\\s*[,.;:!?—–]|\\s+-\\s|\\s+wherever\\b)"
return t===aB[ag]()||new RegExp(Be+") (the )?(open )?"+Fe+a)[a2](t)||new RegExp("^(the )?open "+Fe+a)[a2](t)||/^wherever the (wind|sea|current|tide)s?\b/[a2](t)||/^(anywhere|nowhere|no port|at sea)$/[a2](t)}(a[ab])&&(a={...a,destination:void 0,courses:void 0,km:void 0,hours:void 0})}const _e=g?.[aA]?g[co]:g||f[aj]||$?.[a0]&&ce(f)?"":await Ee(game,f,a[aq])
if(a.plan&&!a[ab]&&!a[bw]?.[af]){const e=[b9,bj][aS](e=>Re(_e,e)),t=await H(a[aq])
await O(game,t)||await V(t)
const{nearest:n}=await Ce(t,{nearest:5}),i=(n||[])[ai](t=>!(R(t[ab])||ye(A(t[ab]))>8||e&&t.island===I(e))).map(({island:e,...t})=>t),s=(e?[{destination:e,km:110}]:[])[bp](i)[aT](0,4),r=i[Math[b4](Math.random()*i[af])]
r&&s[ax]({destination:aB,km:r.km,drift:r[ab]}),s[af]&&(a={...a,ship:t,courses:s})}const ve=!a[ab]&&!!a[bw]?.[af]
if(ve&&(a={...a,...a[bw][0],courses:a[bw][aT](1)}),!a[ab]){if(a.plan)return{waiting:!0,tell_them:(await Ce("",{say:"noPorts"})).note}
let e
try{return await Ie({...a,crew:!a[aq]&&await z()})}catch(t){if($||f[aj]||!ce(f)||f[bd]?.[a9](e=>b1===e[az])||Object[bb](a)[a9](([e,t])=>aN!==e&&null!=t)||!/no day at sea due/[a2](t.message))throw t
e=await Te(game,ar),e?.[a_]===f[a_]&&Ge(f)===e.id&&await ze(game,f,e)&&De("The Set sail card is open. If the player named a port, run Sail with cast_off true and destination: <port>. Else wait for the player.")}return dt(e&&await ze(game,f,e)?{cast_off:!0}:{plan:!0},{game})}await U(game)
const je={...a,weather:a[aN]||"calm"},at=e=>String(e||f[a_]?.[aw]||f[a_]||"")[aO](",")[0]
je[bl]&&aB===je[ab]&&(je.leg||(je.leg=at()+bh+(f[bv]?.[az]||"")+" out to sea"),je.open=!0,je[ab]=je[bl])
const nt=f[aj]&&/\b(sea|ship|boat|sail)/i[a2](f[aj].via||""),it=!g&&!nt
je[ab]=Pe(je[ab]),g||!nt||G(re(f[aj].to),je[ab])||De("Keep Craft's current destination, "+re(f[aj].to)+". Resolve that route first."),Array.isArray(je[cv])&&(je[cv]=je[cv].map(re))
const ot=R(je[ab])
ot&&await scripts.sailPlan({by:"bearing",ship:"",place:ot,guide:je[aM],confirmed_course:je[ch]})
const ut=f[bv]?.[az]
if(ut&&G(ut,je[ab])&&De(J+"The ship is already at "+ut+". A move along one coast needs no Sail."),!ot&&!K(je[ab])){const e=async e=>{try{return await game.files(e).get(je[ab])}catch(e){return!0}}
if(!await e("Location")&&!await e("Ship")){const{near:e}=await scripts.sceneBonds({by:"near",request:JSON[aZ]([je[ab],we.map(e=>e[0])[bp](Object.keys(B))])})
De(J+"No place called "+je[ab]+bc+(e?" Did you mean "+e+"?":"")+" Run Sail again with destination: <an existing island's name>.")}}if(je[aq]=await H(je[aq]),!je[b7]){const e=ye(A(je[ab])),t=String(le(f)?.[aU][aS](e=>"Current Sea"===e[aw])?.[bb]?.[0]?.ref?.[az]||"")
je[b7]=null==e?/new world/i[a2](t)?cw:/paradise|grand/i[a2](t)?cF:ap:e<=8?ap:/fish-?man|punk|dress|zou|whole cake|wano|egghead|elbaf/i[a2](W(je[ab]))||e>=20?cw:cF}je[aM]||(je[aM]=ap===je[b7]?bL:aR)
const ht=F(je[ab]),pt=ht&&["punk hazard","zou"][ah](ht[0])?(await Ce(je[aq],{needle:ht[0],place:je[ab],guide:je[aM]})).directions:null,ft=!je.leg
je.leg||(je.leg=(at(je.day)+bh+(g?.[aA]?_e:f[bv]?.[az]||"")+" to "+je[ab])[ao](/\s+/g,bh))
const mt=await O(game,je[aq])
mt||await V(je[aq])
let gt=String(je.leg)[bJ]()
gt[af]>80&&(gt=gt[aT](0,72)+"#"+([...gt].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261)>>>0).toString(36))
const wt=X(mt.notes)
wt.sailed[a9](e=>e[ag]()===gt[ag]())&&De("The leg '"+gt+"' has already been sailed: use its result. A new leg: run Sail again with leg: \""+gt[aT](0,70)+' 2".')
const yt=mt.speed||mt.base_speed
it&&!je[au]&&!je.km&&Re(_e,je[ab])&&(je.km=110)
const bt=[je,...(it&&je[bw]||[])[aT](0,10)][ai](e=>!e.km&&!e[au]).map(e=>Pe(e[ab])),{aboard:kt,hands:_t,ashore:vt,shore:St,distances:xt,roster:Tt,place_id:$t,on_deck:Ct,deck_id:It,boarding:Lt}=await Ce(mt[am],{destinations:bt,place:re(je[ab])}),Nt=ce(f)
if(Nt&&!Ct&&De(J+"Run Sail for the vessel the crew is aboard."),g&&g[b$]!==Tt)return ct(game,f,ke,g,i)
const Dt=xt[je[ab]]
Dt?.[az]&&(je[ab]=Dt[az]),je[au]||je.km||(je.km=Dt?.km),!je[au]&&je.km&&yt&&(je[au]=Math.max(1,Math[b5](je.km/yt))),je[au]||De(J+"No measured route to "+je[ab]+". Use a charted route, or give known km or hours.")
let Mt=fe(f,mt)
!g||de(Mt,mt)&&!ue(le(f))[1]||(await Ce(mt[am],{on_ship:!0}),Mt=fe(await M(game),mt))
const Ot=me(Mt,mt,bB),jt=function(e){const t=String(e||""),a=/sets on Day (\d+)/[cb](t),n=/points to (.+?)\.?$/[cb](t)
return t&&n?{setDay:a?Number(a[1]):null,to:n[1][aO](cG),text:t}:t[ah](E)?{setDay:a?Number(a[1]):null,to:[],at:t[aO](":")[0][bJ](),text:t}:null}(Ot),Pt=(()=>{const e=/day\s*(\d+)/i[cb](String(je.day||""))
if(e)return Number(e[1])
if(f[a_]&&Number.isInteger(f[a_].day))return f[a_].day
const t=/day\s*(\d+)/i[cb](String(f[a_]&&f[a_][aw]||f[a_]||""))
return t?Number(t[1]):null})()
!ot||aR!==je[aM]||jt&&jt.to[a9](e=>G(e,je[ab]))||De(J+"The ship has no recorded bearing to "+ot+". Use the independent course."),aR===je[aM]&&ap!==je[b7]&&jt&&(null!=jt.setDay&&null!=Pt&&Pt<jt.setDay&&De(J+"The Log Pose is still recording this island: it sets on Day "+jt.setDay+" (today is Day "+Pt+"). Wait, sail by an Eternal Pose, follow "+Le+", or sail with guide none."),jt.to[af]||De(J+"The Log Pose has recorded "+(jt.at||"this island")+", but no course on from there is charted. Use an Eternal Pose or Vivre Card (guide eternal_pose) or "+Le+bc),jt.to[a9](e=>G(e,je[ab]))||De(J+"The Log Pose points to "+jt.to[bi](cG)+", not "+je[ab]+". Sail there, use an Eternal Pose, or follow "+Le+bc))
const Et=function(e){const t=e&&e[aU][aS](e=>bK===e.kind&&aX===e[aw]),a=t&&t[bb]||[],n=new Set,i=[]
for(const e of a){const t=e.ref&&e.ref[az]
if(!t||n.has(t[ag]()))continue
n.add(t[ag]())
const a=(e[aU]||[])[aS](e=>aG===e.kind&&aF===e[aw])
i[ax]({name:t,role:Z(a&&a[aG])})}return i}(Mt),Rt=(mt[a6]||[])[ai](e=>e&&e[a$]).map(e=>{const t=e[a$],a=(n=t)?bZ==typeof n?ee(n[aO]("#")[0]):n[cn]||n.slug||ee(n[am]||""):""
var n
const i=t[al]&&f[bW][aS](e=>e[aP]&&e[aP][al]===t[al]),s=Et[aS](e=>ee(e[az])===ee(a)||i&&e[az]===i[az])
return{key:t,slug:a,label:s&&s[az]||i&&i[az]||a,role:e[bu],station:s&&s[bu],row:e}}),At=e=>{const t=Rt[aS](t=>ee(t.slug)===ee(e)||ee(t[aw])===ee(e))
if(t)return t
const a=Et[aS](t=>ee(t[az])===ee(e))
return{key:e,slug:ee(e),label:e,role:a&&a[bu],row:null}}
let Wt=Rt[aT]()
if(je[a6]&&je[a6][af]?Wt=je[a6].map(At):Wt[af]||wt[b6][ah](te)||(Wt=Et.map(e=>At(e[az]))),!je[a6]?.[af]||ce(f))for(const e of kt)Wt[a9](t=>ee(t[aw])===ee(e[az])||t.key[al]===e[aP][al])||Wt[ax]({...At(e[az]),key:e[aP],role:"Passenger"})
const Ft=new Set
Wt=Wt[ai](e=>{const t=e.key[al]||e.slug
return!(!t||Ft.has(t)||(Ft.add(t),0))})
const Bt=Wt[ai](e=>bC!==e[bu]),Ut=await game.files("Character").getMany(Bt.map(e=>e.key))
Bt.forEach((e,t)=>{e[aP]=Ut[t]||null}),Wt=Wt[ai](e=>!vt[ah](e[aP]?.[ac]||e.key[al])&&!vt[ah](ee(e[aw])))
const zt=St[af]?" Staying ashore: "+St[bi](b3)+bc:""
Wt[af]||De("Nobody is aboard the "+mt[am]+" to sail her. Name everyone aboard in aboard.")
const Kt=Wt[af]+(je.extra_mouths||0),Gt=Wt[ai](e=>e[aP]),Jt=Gt.map(e=>({name:e[aP][am],mods:m.map(t=>function(e,t){const a=h[t],n=e.challenge_rolls||[],i=n[aS](e=>e.key===a.skill)
let s=i?.proficiency_bonus||0
const r=n.map(e=>String(e.note||""))[bi](b3)
if(a.specialty){const e=r[aO](b3)[ai](e=>a.specialty[a2](e)).map(e=>Number(/^\+(\d+) /[cb](e)?.[1]||0))
s=Math.max(s,...e)}return s}(e[aP],t))}))[bp](_t[ai](e=>!Gt[a9](t=>t[aP][am]===e)).map(e=>({name:e,mods:[],hand:1}))),Vt=je[b2]||{}
if(g&&m[a9](e=>Vt[e]&&!Jt[a9](t=>ee(t[az])===ee(Vt[e])&&y(t,e))))return ct(game,f,ke,g,i)
const Ht=w(Object[bQ](m.map(e=>{const t=Object.hasOwn(Vt,e)?Jt[aS](t=>ee(t[az])===ee(Vt[e])&&y(t,e)):Gt[aS](t=>t.station===h[e][bu])||Gt[aS](t=>!t.station&&((e,t)=>e[aP]&&(e[aP].crew_role||[])[af]?e[aP].crew_role[ah](t):e[bu]===t)(t,h[e][bu]))
return[e,t?.[az]||t?.[aP]?.[am]||""]})))
1===Gt[af]&&!Object.hasOwn(Vt,aD)&&m.every(e=>!Ht[e])&&(Ht[aD]=Gt[0][aP][am])
const qt=k(Jt,Ht),Yt=mt.facility_bonuses||{},Xt=We(f[a_]),Qt=ie||it&&$?.[a0]&&$[aq]===mt[am]&&(Ct||o[a2](f[bv]?.[az]))&&null!=Xt&&Ae($[a3])&&Xt>=$[a3],Zt=Qt?$.rationStart??$[a3]:Xt,ea=Qt&&$[bs]||0,ta=(Xt-Zt)/60
if(it){const e=await Te(game,ar),t=e&&e.turn===game.currentTurn?e.seq+1:1,n=String(game.currentTurn)+" / "+t,i=await async function(e,t,a,n,game,i){const s=[{destination:e[ab],hours:e[au],km:e.km,reference:i[e[ab]]?.[bU],sea:e[b7],guide:e[aM]}],r=(e[bw]||[])[aT](0,10).map(e=>({...e,destination:Pe(e[ab])}))
for(const e of[b9,bj])Re(t,e)&&r[ax]({destination:e,km:110})
const o=r[ai](e=>!K(e[ab])&&!Re(t,e[ab])).map(e=>e[ab]),l=o[af]?await game.files("Location").getMany(o):[]
for(const u of r){if(u[bl]){const t=u[au]||a&&Math.max(1,Math[b5](u.km/a))
t>0&&s[af]<5&&s[ax]({destination:aB,drift:u[bl],hours:t,km:u.km,sea:e[b7],guide:e[aM]})
continue}const r=u[ab]
if(!K(r)&&!Re(t,r)&&!l[o.indexOf(r)]||R(r)||G(t,r)||s[a9](e=>G(e[ab],r)))continue
if(ap!==e[b7]&&(aR!==e[aM]||!n?.to[a9](e=>G(e,r))))continue
const c=ye(A(r))
if(ap===e[b7]&&null!=c&&c>8)continue
const d=u.km||i[r]?.km,h=u[au]||a&&Math.max(1,Math[b5](d/a))
if(h>0&&s[ax]({destination:r,hours:h,km:d,reference:i[r]?.[bU],sea:e[b7],guide:e[aM]}),s[af]>=5)break}return s}(je,_e,yt,jt,game,xt),s={...a,destination:je[ab],hours:je[au],km:je.km,ship:mt[am],plan:!0,stations:Ht},r={id:n,turn:game.currentTurn,time:f[a_],from:Ue(f),port:_e,routes:i,roster:Tt}
return await $e(game,ar,{...r,seq:t,input:s,chooseDestination:ve,crew:Jt.map(e=>e[az])}),await Ve(game,n),{waiting:!0,sailing_plan:{...r,ship:mt[am],destination:je[ab],duration:cg+C(je[au]),roles:b(Ht),weather:je[aN],aboard:Kt,selected:ve?-1:0,crew:Jt,picks:Ht,bonuses:Yt,food:se(mt).food,water:se(mt).water,...zt?{ashore:zt[bJ]()}:{},...Qt?{atSeaHours:ta,paidDays:ea}:{}},tell_them:"Show the Set sail card and stop. Wait for the player before departing."+zt+(zt?St.every(e=>f[bW][a9](t=>t[az]===e))?" To take one aboard first, run Challenge Shift with go: "+JSON[aZ](St)+bc:" Go ashore to them first, or sail without them.":"")}}const aa=e[je[b7]],na=aa+t[je[aN]],ia=ap!==je[b7],sa=[],ra=[],oa=async(e,t,a,n)=>{const i=qt[e],s=h[e],r=v(i,e,Yt,t),o=i[aL]&&(l={$name:i[aL][az]},f[bW][aS](e=>e[az][ag]()===l[am][ag]()))
var l
const u=i[aL]?.[az]||aV,c={reason:s[bu]+" ("+u+(i.cover?", −3":"")+")",against:{value:a,label:"Sea "+a},kind:"check",approach:s.approach}
o&&!i[aL].hand&&(c.by=o[az]),n&&(c.show=n)
const d=await game.roll("1d10"+(p=r,p>=0?"+"+p:String(p)),c)
var p
return{margin:d.total-a,total:d.total,text:s[bu]+bh+u+cd+d.total+" vs "+a}},la=await oa(cL,0,na),ua=la[bF]>=0
sa[ax](la[aG]+(ua?" - sees trouble coming (helm +1)":" - misses it: the crew is SURPRISED by whatever meets the ship this leg")),je.open&&ra[ax]("OUT TO SEA: the sea carries the crew to "+je[ab]+". They learn it only when land is in sight.")
let ca,da=1,ha=je[ab]
if(!ia||bL!==je[aM]&&aK!==je[aM]){const e=await oa(aD,S(je[aM]),na)
ca=x(e[bF],je[aM]),av===ca&&(je.km||je[au]*yt)<=({four_blues:100,paradise:500,new_world:733}[je[b7]]||0)&&(ca=cj),sa[ax](e[aG]+cs+{fast:"a fine course: the leg is a quarter shorter",on:cx,off:"off course: the leg takes half as long again",lost:"LOST"}[ca])}else ca=av,sa[ax]("Navigator "+(qt[aD][aL]?.[az]||"unassigned")+": no roll - a compass is useless on the Grand Line and there is no Log Pose. The ship is LOST.")
const pa=g?.[aA]?_e:g?.[cc]||re(f[aj]?.[cc])||Ue(f),fa=(await mt[cp]()).inside,ma=await Se(game,l),ga=ma?.n>0&&ma[aq][al]===mt[ac]&&ma[cc]===fa?.[ac],wa=await Se(game,bf),ya=ie?$[co]||"":g?.[aA]?_e:[!Nt&&pa,!ga&&fa?.[am],wa][aS](e=>e&&K(e))||(Nt?wa&&!o[a2](wa)&&wa:pa)||""
if("fast"===ca&&(da*=.75),cj===ca&&(da*=1.5),av===ca){da*=1.25
const e=(await Ce(mt[am],{nearest:6,around:je[ab],within:(je.km||je[au]*yt)/2})).nearest.map(e=>e[ab])
let t=(e[af]?e:je[cv]||[])[ai](e=>!(R(e)||G(e,je[ab])||G(e,Ue(f))||G(e,ya)))
g?.[aA]&&t[af]&&(t=(await Ce(mt[am],{pilot:av,destinations:t[aT](0,11)})).ports),t[af]?(ha=t[Math[b4](Math.random()*t[af])],ra[ax]("Wrong course. Landfall will be at "+ha+". Keep it hidden until land is in sight.")):(ha=null,ra[ax]("WRONG ISLAND: choose another reachable island near this route except Laugh Tale, Nakrowa and Yari. Reveal it at landfall."))}const ba=ha?ha===je[ab]?$t:(await Ce(mt[am],{place:ha}))[cR]:null,ka=!ha||ha===je[ab]&&!je.open?null:je.open?await Ce(mt[am],{place:ha,sea:!0}).then(e=>e[b7]||{name:"the open sea",id:null}):{name:je[ab],id:$t},_a=await oa(bA,ua?1:0,na),va=_a[bF]>=0
va||(da*=1.25),sa[ax](_a[aG]+(va?" - holds her speed":" - loses way: the leg takes a quarter longer"))
const Sa="storm"===je[aN]||"rough"===je[aN]&&!va,xa={}
let Ta=mt[aY]||"Good"
if(Sa){const e=await oa(bk,0,na)
if(e[bF]>=0)sa[ax](e[aG]+" - the hull holds")
else if("Poor"===Ta)da*=1.5,sa[ax](e[aG]+" - already Poor, she is TAKING WATER: the leg takes half as long again and she needs repairs in port")
else{const t=d[Ta]||Ta
sa[ax](e[aG]+" - the hull suffers: condition "+Ta+" -> "+t),Ta=t,xa[aY]=t}}const $a=Math.max(1,Math[b5](je[au]*da*2)/2),Ca=rt($a,ta,ea),Ia=$a>=12,La=new Map,Na=e=>(La.has(e.slug)||La.set(e.slug,{name:e.row&&ee(e[aw])!==ee(e.slug)?e.slug:e[aw],key:mt[am]+bh+gt,days:0,no_food:0,no_water:0}),La.get(e.slug)),{food:Da,water:Ma}=se(mt)
let Oa=0
if(qt.cook[aL]&&Ia&&Ca){const e=await oa("cook",0,aa,aK)
e[bF]>=0?(Oa=Math.ceil(Kt/5),sa[ax](e[aG]+" - stretches the stores by "+Oa+" Food per ration day")):sa[ax](e[aG]+" - no saving")}if(qt[cr][aL]&&Ia){const e=await oa(cr,0,aa,aK)
if(e[bF]>=0){const t=je.hurt?je.hurt.map(ee):null,a=Wt[ai](e=>!t||t[ah](ee(e.slug))||t[ah](ee(e[aw])))
for(const e of a)Na(e).heal=!0
sa[ax](e[aG]+" - tends the hurt"+(a[af]?cd+a.map(e=>e[aw])[bi](b3)+" each heal 1 Health Increment if below full":": nobody needed it"))}else sa[ax](e[aG]+" - no extra healing")}if(qt[bS][aL]&&Ia){const e=await oa(bS,0,aa,aK)
if(e[bF]>=0){for(const e of Wt)bC!==e[bu]&&(Na(e).lift=!0)
sa[ax](e[aG]+" - high spirits: the crew starts the next fight at +1 Valor")}else sa[ax](e[aG]+" - no lift")}const ja=av===ca?ha:je[ab]
let Pa=null,Ea=null
const Ra=!!je.open||av===ca
if(ia&&ja&&(aR===je[aM]||jt)){const e=F(ja)
if(R(ja))Pa=ja+cd+E,ra[ax](ci+Pa+bc)
else if(e&&P[ah](e[0]))Ea=Ot||cK,ra[ax]("Log Pose: unchanged at "+ja+" ("+Ea+"). A course learned here is sailed by Vivre Card or Eternal Pose"+Ne+"; it is not the Log Pose's bearing.")
else{const t=e?e[1]:1,a=e?e[2]?e[2][aO](bz):[]:jt?jt.to[ai](e=>!G(e,ja)):["the next island"],n=null==Pt?null:Pt+Math[b4]($a/24)
Pa=a[af]?(0===t||null==n?"Set: ":ja+": sets on Day "+(n+t)+", then ")+"points to "+a[bi](cG):ja+cd+(e&&t&&null!=n?"sets on Day "+(n+t)+"; ":"")+E,Pa=Pa[aT](0,160),ra[ax](ci+Pa+bc+(a[af]?"":" Sail on by Eternal Pose or Vivre Card"+Ne+bc))}}wt.sailed[ax](gt)
for(const e of[...La.values()][ai](e=>e.days||e.heal||e.lift))wt.todo[ax](e)
wt[b6][ah](te)||wt[b6][ax](te)
let Aa=null
if(Rt[af]!==Wt[af]||Wt[a9]((e,t)=>e!==Rt[t])){const e=Wt[ai](e=>!e.row&&void 0===e[aP])
if(e[af]){const t=await game.files("Character").getMany(e.map(e=>e.key))
e.forEach((e,a)=>{e[aP]=t[a]})}const t=[],a=[]
for(const e of Wt)if(e.row)t[ax](e.row)
else if(e[aP]){const a=m[aS](t=>Ht[t]===e[aP][am])
t[ax]({character:{referenceId:e[aP][ac],slug:e[aP][cn],fileTypeSlug:a$},role:e[bu]||a&&h[a][bu]||cH})}else a[ax](e[aw])
xa[a6]=t,Aa=cI+mt[am]+"'s aboard list now names "+t[af]+" people.",a[af]&&(Aa+=" There are "+a[af]+" extra mouths without Character sheets.")}wt[b6]=wt[b6][ai](e=>!ne[a2](e[bJ]()))
const Wa=Kt-(xa[a6]||mt[a6]||[])[af]
let Fa
if(Wa>0&&wt[b6][ax]("[nameless aboard: "+Wa+"]"),xa.notes=function(e){const t=e[b6][aT](),a=e.sailed[aT](-5),n=e.counted[aT](-10)
for(;t[af]&&!t[t[af]-1][bJ]();)t.pop()
for(const e of a)t[ax]("[sailed: "+e+"]")
for(const e of n)t[ax]("[supplies counted: "+e+"]")
e.short[af]&&t[ax]("[short of rations: "+e.short[bi](b3)+"]")
for(const a of e.todo)t[ax](Q(a))
const i=n[bp](a)
for(const a of e.written[ai](e=>{const t=e[aO](cm)[0]
return i[a9](e=>t.endsWith(bh+e))}))t[ax]("[sheet written: "+a+"]")
return t[bi]("\n")}(wt),g||await mt[ck](xa),Mt&&(g||xa[aY]||Pa&&!Ra)){const e=Mt[aU].map(e=>{if(g?.[aA]&&aH===e[aw])return{...e,text:"East Blue · by hand"}
if(g?.[aA]&&a8===e[aw])return{...e,text:av===ca?"Adrift":"See the sailing card"}
if(g&&aH===e[aw])return{...e,text:je.open?aB:"Sailing for "+je[ab]}
if(g&&a8===e[aw])return{...e,text:"About "+C($a)}
if(g&&bK===e.kind&&aX===e[aw]){const t=p[ai](e=>qt[e][aL]?.hand).map(e=>({ref:f[bW][aS](t=>t[az]===qt[e][aL][az])?.[aP]||{name:qt[e][aL][az]},fields:[{kind:aG,label:aF,text:h[e][bu]+bP}]})),a=e=>e[aP][ac]===ke?.[ac]?2:m[a9](t=>qt[t][aL]?.[az]===e[aP][am])?1:0,n=Wt[ai](e=>e[aP]).sort((e,t)=>a(t)-a(e))[aT](0,12-t[af]).map(t=>{const a=Object.keys(qt)[aS](e=>qt[e][aL]?.[az]===t[aP][am]&&!qt[e].cover),n=a&&h[a][bu]||t.station||t[bu]||cH,i=(e[bb]||[])[aS](e=>e.ref?.[al]===t[aP][ac]||e.ref?.[az]===t[aP][am]),s=i?.[aU]?.[aS](e=>aF===e[aw])?.[aG]
return{ref:{name:t[aP][am],slug:t[aP][cn],referenceId:t[aP][ac],fileTypeSlug:a$},fields:[{kind:aG,label:aF,text:Z(s)===n?s:n+bP}]}})
return{...e,entries:n[bp](t)}}return oe(e)?(Pa&&!Ra&&(e=ge(e,mt,bB,Pa)),xa[aY]?((e,t,a)=>{const n=me({fields:[e]},t,bq)||"",i=/\b(Excellent|Good|Fair|Poor|Unknown)\b/
return ge(e,t,bq,i[a2](n)?n[ao](i,a):(a+bh+n)[bJ]()[aT](0,160))})(e,mt,Ta):e):e})
g?Fa=e[ai](e=>oe(e)||[aX,aH,a8][ah](e[aw])):await pe(game,Mt,e,mt)}const Ba=[]
Da<2*Kt&&Ba[ax]("Food "+Da+bG),Ma<2*Kt&&Ba[ax]("Water "+Ma+bG),ra[ax]("At landfall keep "+mt[am]+" as the ride and set place to "+(ha?ba||ha:"the island chosen")+bc)
const Ua=[...La.values()][ai](e=>e.days||e.heal||e.lift),za=We(je.day)??We(f[a_]),Ka=null==Pt||null==za?null:Pt+Math[b4]((za%1440+60*$a)/1440),Ga=ae(mt[am],ha,Ka)
g||await xe(game,a7,Ga),ra.unshift("The leg takes "+C($a)+($a!==je[au]?" instead of "+C(je[au]):"")+". Advance only time played, up to 24 hours or the time remaining. "+Xe+" after each stretch. Wait for landfall before going ashore."),Ba[af]&&ra[ax]("Low stores: "+Ba[bi](b3)+bc),ua||ra[ax]("Surprised: if a ship, a sea beast or a hazard meets the crew this leg, the other side acts first (an Ambush Round)."),xa[aY]&&ra[ax](cI+mt[am]+" is now "+Ta+bc),Aa&&ra[ax](Aa),zt&&ra[ax](zt[bJ]()),pt&&ra[ax]("Sailed by "+pt+bc)
let Ja=null
const Va=av===ca?ha||"the island chosen for this leg":je[ab]
{let e=0,t=null
try{const a=Wt[ai](e=>bC!==e[bu]),n=a[ai](e=>!e[aP])
if(n[af]){const e=await game.files("Character").getMany(n.map(e=>e.row?e.row[a$]:e.key))
n.forEach((t,a)=>{t[aP]=e[a]||null})}const i=a.map(e=>e[aP])[ai](Boolean)
for(const a of i)a&&(a.bounty||0)>e&&(e=a.bounty,t=a[am])}catch(t){e=0}if(e){const a=await scripts.shop({pursuers:{top:e,who:t,at:Va}})
a.pursuit&&(Ja=a.pursuit,ra[ax](a.tell))}}let Ha,qa=null,Ya=null
try{const e=(f[bd]||[])[aS](e=>"Next canon event"===e[az]),t=e&&e[aU][aS](e=>"list"===e.kind&&"Dangers"===e[aw]),a=(t&&t.items||[]).map(e=>String(e[aG]||"")[aO](bz))[ai](e=>e[af]>=7).map(e=>{const[t,a,n,i,s]=e
return{id:t,scale:a,where:n[aO]("+").map(e=>e[ao](/-/g,bh)),slugs:n[aO]("+"),until:i,chance:Number(s)||0,meet:e[aT](e[af]>=8?7:6)[bi](bz)}})[ai](e=>"faction"===e.until||null==Ka||Number(e.until)>=Ka),n=e=>!(av===ca&&!ha)&&e.where[a9](e=>G(Va,e)),i=ie||!Nt&&o[a2](pa)?"":ya||(Nt?"":pa),s=e=>e.where[a9](e=>G(Va,e))&&e.where[a9](e=>G(i,e))&&!G(Va,i),r=a[aS](e=>"island"===e[cy]&&n(e))
if(r){if(Ya=[r.id,r[cy],r.slugs[bi]("+")][bi](bz),qa={at:Va,meet:r.meet,how:a1},ra[ax]("Canon danger at "+Va+cd+r.meet+". It is there for this stay: put it in a scene."),!g)try{const a=t.items.map(e=>{const t=String(e[aG]||"")[aO](bz)
t[0]===r.id&&t[af]>=7&&(t[5]="1")
const a=t[bi](bz)
return{...e,text:a[af]>160?a[aT](0,159)+"…":a}}),{name:n,...i}=e
await game.currentState.update({trackers:{"Next canon event":{...i,fields:e[aU].map(e=>e===t?{...e,items:a}:e)}}})}catch(e){}}else{const e=a[ai](e=>"route"===e[cy]&&s(e)||b7===e[cy]&&e.where[ah](je[b7])).sort((e,t)=>t[cz]-e[cz])[0]
if(e&&e[cz]>0){const t=await game.roll("1d6",{reason:"Canon danger in these waters (it comes on "+e[cz]+" or less)"}),a=null!=t.total?t.total:t.value
Ha=a,a<=e[cz]&&(Ya=[e.id,e[cy],e.slugs[bi]("+")][bi](bz),qa={at:Va,meet:e.meet,how:b7===e[cy]?"at sea":"on the route"},ra[ax]("Canon danger: "+e.meet+". It finds the crew "+(b7===e[cy]?"during this leg or on landfall at ":"near ")+Va+bc))}}qa&&Ja&&ra[ax]("The pursuers and the canon danger meet the crew in the same scene.")}catch(e){qa=null}const Xa=!g&&Ua[af]?await Ie({ship:mt[am],elapsedDays:[],ms:Math.max(1,2e3-(Date.now()-u))}):{}
Xa.crew?.[af]&&ra[ax]("Sheets: "+Xa.crew[bi]("; ")+bc)
const Qa=Ra?null:Re(pa,ha),Za=Math.max(0,Kt-Oa)*Ca,en=Kt*Ca
!fa||ga&&ma.no||await xe(game,l,{ship:{slug:mt[cn],referenceId:mt[ac],fileTypeSlug:aq},from:fa[ac],n:ga?1:0})
const tn=g?.[aA]?{id:g.id,autoLeg:ft?gt:null,player:ke[ac],deck:It||mt[am],watch:0,span:Math[b5](60*$a),along:0,out:0,clock:We(f[a_]),lost:av===ca,pursuit:Ja,dangerKey:Ya,island:a1===qa?.how?qa:null,danger:qa&&a1!==qa.how?qa.meet:null}:null,an={...tn?{manual:tn}:{danger:qa,dangerKey:Ya,pursuit:Ja},ship:mt[am],vesselId:mt[ac],from:pa,port:ya,destination:je[ab],landfall:ha,landfallId:ba,hours:$a,start:Xt,turn:game.currentTurn,points:Qa,pin:null,day:null,started:!!nt||!!ie,berth:fa?.[ac]||null,rationDays:ea,...ie?{rationStart:Zt}:{},cook:Oa,training:je[aQ]?{...je[aQ],sea:je[b7]}:null,...Ra?{unseen:{log:Pa}}:{},...ka?{goal:ka}:{},...g?{departure:{shipChanges:xa,stations:Fa,onDeck:Nt}}:{}}
if(tn||(an.rolls=sa.map(lt),Ha&&(an.seaRoll=Ha)),await tt(an,It),await $e(game,Me,an),await xe(game,bV,null),await xe(game,"Voyage underway",mt[am]),g){await $e(game,ar,null),await Ve(game,"Starting "+g.id)
const e=ke[ay]||{}
await N(ke,e,(e[aJ]||[])[ai](e=>e!==g.mark))}const nn=g&&!ie?Je(ya):null,sn=(nn?"Send next_call first with only its named inputs. Once clear, resume the voyage. ":"")+Lt
return tn?{manual:!0,aboard:Kt,stations:sa,surprised:!ua,...tn[av]?{}:{hours:$a},next_call:nn,tell_them:s(ke)+"Steer by hand. "+sn+" Sail keeps time."+(tn[av]?" Lost. Keep landfall hidden.":"")+zt}:{pursuit:Ja,danger:qa,run_again:Xa[bO]||null,next_call:nn,leg:gt,difficulty:na+" ("+je[b7][ao]("_",bh)+("calm"!==je[aN]?b3+je[aN]:"")+")",stations:sa,course:{fast:"ahead of time",on:cx,off:"off course",lost:"wrong island"}[ca],landfall:ha,landfall_id:ba,travel_to:ka?ka.id||ka[az]:ba||ha||null,directions:pt,log_pose:Pa||(Ea?"Unchanged: "+Ea:null),hours:$a,surprised:!ua,condition:Ta,aboard:Kt,fast_stores:g?{food:Za,water:en,short:Da<Za||Ma<en}:null,rations:"Stores are charged as time passes.",tell_them:g?s(ke)+sn+(Ra?" Keep landfall hidden until land is in sight.":"")+zt:(/^the /i[a2](mt[am])?"":cI)+mt[am]+" sails for "+je[ab]+". "+ra[bi](bh)}}
