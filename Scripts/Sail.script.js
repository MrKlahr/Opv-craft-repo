// $craft {"referenceId":"27e0038f-796d-5a25-91c3-10f5ff6f3812","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="destination",ac="landfall",ad="$referenceId",af="length",ag="toLowerCase",ah="includes",ai="travel",aj="filter",ak="tell_them",al="referenceId",am="$name",ao="replace",ap="four_blues",aq="ship",ar="Sail plan",au="hours",av="lost",aw="label",ax="push",ay="scene_state",az="manual",aA="Out to sea",aB="departure",aC="name",aD="navigator",aE="rounded-2xl border border-amber-400/50 p-3",aF="Course & Destination",aG="startsWith",aH="card_marks",aI="none",aJ="text",aK="guide",aL="weather",aM="split",aN="training",aO="log_pose",aP="find",aQ="slice",aR="file",aS="fields",aT="Unassigned",aU="Run Sail with watch_card true.",aV="Crew & Stations",aW="Role & Station",aX="condition",aY="stringify",aZ="character",a$="time",a_="started",a0="on the island",a1="test",a2="start",a3="sailing_plan",a4="routes",a5="aboard",a6="Landfall due",a7="Voyage & ETA",a8="entries",a9=".",bb="trackers",bc="Known place",bd="cast_off",bf=" ",bg="join",bh="member",bi="Shell Town",bj="shipwright",bk="drift",bl="font-serif font-bold",bm="stopped",bn="some",bo="local_guide",bp="Condition",bq="secondary",br="rationDays",bs="place",bu="courses",bv="location",bw="role",bx="|",bz="helmsman",bA="Log Pose",bB="Prisoner",bC="sail:",bD="points",bE="margin",bF=" (under 2 days)",bG="fileTypeSlug",bH="LIMIT_EXCEEDED",bI="trim",bJ="records",bK="compass",bL="#f1e6cf",bM="text-sm",bN="run_again",bO="floor",bP="fromEntries",bQ="round",bR="input",bS="musician",bT="passage",bU="reference",bV="Pending berth",bW="concat",bX=" · ",bY="eternal_pose",bZ="string",b$="roster",b_="Button",b0="status",b1="Valor combat",b2="stations",b3=", ",b4="other",b5="sea",b6="landfallId",b7="Goa Kingdom",b8="exec",b9="from",cb=": ",cc="panel",cd="Estimated ",cf="confirmed_course",cg="Log Pose: ",ch="people",ci="off",cj="update",ck="dressrosa",cl=" | ",cm="$slug",cn="port",co="relations",cp="goal",cq="doctor",cr=" - ",cs="Where now",cu="nearby",cv="new_world",cw="total",cx="on course",cy=" or less)",cz="scale",cA="chance",cB="fish-man",cC="Set sail",cD=" on ",cE="Cast off",cF="Forecast",cG="passage:",cH="paradise",cI=" or ",cJ="Deckhand",cK="The ",cL="On Ship",cM="Not set",cN="lookout",cO="#14282a",cP="#f2cd7a",cQ="options",cR="default",cS="progress",cT="place_id"
const e={four_blues:6,paradise:8,new_world:10},t={calm:0,rough:2,storm:4},a="The crew has changed. Ask for a new Set sail card.",n=" Sail with plan true",i="The crew has changed. Run"+n+".",s=[[3e8,4,"a Vice Admiral's task force, or hunters of a Warlord's class"],[1e8,3,"a Marine Rear Admiral's squadron, or a famous bounty-hunter crew"],[5e7,2,"a Marine captain's warship, or a bounty-hunter crew"],[1e7,1,"bounty hunters working alone"]],r=["a wanted poster recognised at the last port","a Den Den Mushi report from a ship that passed them","a dock hand who sold their heading","the paper's story of their last fight","a Marine lookout who logged their sails","an informant paid in the last town"],o=e=>e?.[am]?e[am]+" is the player. Omit every **"+e[am]+"** line. Only NPCs may speak. ":"",l=e=>Math[bO]((e+24-12)/24),u=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,c="Leaves port",d=["Sea","Battle Map","Ship"]
async function h(game,e,t,a){if(!e||bv!==e[bG])return!1
if(a[bn](e=>e&&L(e)===L(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!d[ah](t.type)}catch(e){if(e&&bH===e.code)throw e
return!1}}const p={Excellent:"Good",Good:"Fair",Fair:"Poor",Poor:"Poor"},f={navigator:{role:"Navigator",skill:"knowledge",specialty:/navigat|weather/i,approach:"know"},helmsman:{role:"Helmsman",skill:"athletic",specialty:/helm|sailing|seamanship/i,approach:"agility"},lookout:{role:"Lookout",skill:"observation",specialty:null,approach:"notice",bonus:"observation"},shipwright:{role:"Shipwright",skill:"engineering",specialty:/shipwright|carpent/i,approach:"tinker",bonus:"damage_control"},cook:{role:"Cook",skill:"knowledge",specialty:/cook/i,approach:"wild"},doctor:{role:"Doctor",skill:"healing",specialty:null,approach:"tend",bonus:"healing"},musician:{role:"Musician",skill:"empathy",specialty:/music|perform|sing/i,approach:"perform"}},m=["cook","doctor","musician"],g=["navigator","helmsman","lookout","shipwright",...m],w=e=>new Set(e[ch][aj](e=>e.isPlayer).map(e=>ee(e[aC]))[bW]((e[bb][aP](e=>"Party"===e[aC])?.[aS]||[])[aj](e=>"Player faction"!==e[aw]).flatMap(e=>(e[a8]||[]).map(e=>ee(e.ref?.[aC])))[aj](Boolean)))
function y(e,t,a){const n={...e},i=new Set
t&&(n[t]=a,a&&i.add(ee(a)))
for(const e of g){const a=ee(n[e])
a&&e!==t&&(i.has(a)?n[e]="":i.add(a))}return n}const b=e=>g.map(t=>f[t][bw]+bX+(e[t]||aT))
function k(e,t){return Object[bP](g.map((a,n)=>{const i=e[aP](e=>e[aC]===t[a])
return[a,{member:i,cover:!i,proficiency:i?.mods[n]||0}]}))}const _=(e,t)=>t[f[e].bonus]||0,v=(e,t,a,n=0)=>e.proficiency+(e.cover?-3:0)+_(t,a)+n,S=e=>[bY,bo][ah](e)?2:aI===e?-2:0,x=(e,t)=>e>=5?"fast":e>=0?"on":e>=-4||[bY,bo][ah](t)?ci:av,T=e=>Math[bQ](100*e)+"%",$=e=>(e>=0?"+":"")+e
function C(e){const t=Math[bQ](2*e)/2
return t<48?t+" hours":Math[bQ](t/24*10)/10+" days ("+t+" hours)"}function L(e){return String(e||"")[ag]().normalize("NFD")[ao](/[\u0300-\u036f'’"]/g,"")[ao](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ao](/^-+|-+$/g,"")}const N="End the reply at the sailing card.",I=(e,t,a)=>e[cj]({scene_state:{...t,card_marks:a}}),M=game=>game.playerCharacter(),D=game=>game.currentState.get(),O=(game,e)=>game.files("Ship").get(e),j=[["reverse mountain",0,"Whisky Peak"],["twin capes",0,"Whisky Peak"],["whisky peak",1,"Little Garden"],["little garden",365,"Drum Island"],["drum",2,"Alabasta"],["alabasta",3,"Jaya"],["nanohana",3,"Jaya"],["alubarna",3,"Jaya"],["rainbase",3,"Jaya"],["yuba",3,"Jaya"],["jaya",1,"Skypiea"],["mock town",1,"Skypiea"],["skypiea",2,"Long Ring Long Land"],["angel island",2,"Long Ring Long Land"],["upper yard",2,"Long Ring Long Land"],["long ring",2,"Water 7"],["water 7",7,"Thriller Bark"],["thriller bark",1,"Sabaody Archipelago"],["sabaody",0,"Fish-Man Island"],["fish-man island",0,"Raijin Island|Risky Red Island|Mystoria Island"],["raijin island",null,null],["risky red island",null,null],["mystoria island",null,null],["punk hazard",1,"Dressrosa"],["dressrosa",2,null],["zou",null,null],["whole cake",2,"Wano Country"],["wano",3,"Egghead|Elbaf"]],P=["zou"],E="onward course not charted"
function R(e){const t=L(e)
return["laugh-tale","raftel","the-final-island"][ah](t)?"Laugh Tale":"nakrowa"===t?"Nakrowa":"yari"===t?"Yari":null}const A=e=>{if(null!=ye(e))return String(e||"")
const t=L(e),a=z(e)
return a&&a!==t?a[ao](/-/g,bf):String(e||"")},W=e=>A(e)[ag]()[ao]("cactus island","whisky peak")[ao](/dress[\s-]*rosa/g,ck)[ao](/fish[\s-]*man/g,cB),F=e=>{const t=W(e)
return j[aP](([e])=>t[ah](e))||null}
let B={}
async function U(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b8](String(e&&e.content||""))
return B=t?JSON.parse(t[1]):{},B}const z=e=>{const t=(e=>String(e??"")[ag]().normalize("NFD")[ao](/[\u0300-\u036f'’"]/g,"")[ao](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ao](/^-|-$/g,""))(e)
return B[t]||t},K=e=>null!=ye(e)||!!F(e)||Object.values(B)[ah](z(e))
function V(e,t){if(z(e)&&z(e)===z(t))return!0
const a=F(e),n=F(t)
if(a||n)return!!a&&!!n&&a[0]===n[0]
const i=L(W(e)),s=L(W(t))
return!!i&&i===s}const G="Nothing was changed. ",J=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],H=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,q="Sheets due"
function Y(e){const t=/day\s*(\d+)/i[b8](String(e||""))
return t?"Day "+Number(t[1]):String(e||"")[bI]()}function X(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const a of String(e||"")[aM]("\n")){const e=a[bI]()
let n=/^\[sailed: (.*)\]$/[b8](e)
n?t.sailed[ax](n[1]):(n=/^\[supplies counted: (.*)\]$/[b8](e),n?t.counted[ax](Y(n[1])):(n=/^\[short of rations: (.*)\]$/[b8](e),n?t.short=n[1][aM](",").map(e=>e[bI]())[aj](Boolean):(n=/^\[sheet written: (.*)\]$/[b8](e),n?t.written[ax](n[1]):(n=H[b8](e),n?t.todo[ax]({key:n[1],name:n[2],days:Number(n[3]),no_food:Number(n[4]),no_water:Number(n[5]),heal:"1"===n[6],lift:"1"===n[7]}):t[b4][ax](a)))))}return t}const Q=e=>"[sheet to write: "+e.key+cl+e[aC]+cl+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bg](",")+"]"
function Z(e){const t=String(e||"")[aM](/\s[—–-]\s/)[0][bI]()[ag]()
return t&&(J[aP](e=>e[ag]()===t)||J[aP](e=>e[ag]()[aM](" / ")[ah](t)))||null}const ee=e=>String(e||"")[ag]()[ao](/['’"]/g,"")[ao](/[^\p{L}\p{M}\p{N}]+/gu,"-")[ao](/^-|-$/g,""),te="[aboard manifest reconciled]",ae=(e,t,a)=>e+bx+(t||"")+bx+(a??""),ne=/^\[nameless aboard: (\d+)\]$/,ie={food:"Food",water:"Water",ammo:"Cannon Ammo"},se=e=>{const t=e?.supplies||{},a={}
for(const e in ie)a[e]=Math.max(0,Math[bO](t[e]||0))
return a},re=e=>{const t=String(e||"")[bI](),a=/#[0-9a-f]{6,}$/i[a1](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a1](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a1](t)?t[ao](/#[0-9a-f]+$/i,"")[aM]("-")[aj](Boolean).map(e=>e[0].toUpperCase()+e[aQ](1))[bg](bf):e},oe=e=>bJ===e.kind&&"Vessel"===e[aw],le=e=>e[bb][aP](e=>cL===e[aC]),ue=e=>e?.[aS]?.[aP](oe)?.[a8]||[],ce=e=>[aq,"ship-compartment"][ah](e[bs]?.[aR]?.[bG]),de=(e,t)=>{const a=ue(e)
return a[aP](e=>e.ref?.[al]===t[ad])||a[aP](e=>!e.ref?.[al]&&[t[am],t[cm]][bn](t=>String(t)[ag]()===String(e.ref?.[aC])[ag]()))},he=(e,t)=>e.map(e=>{const a=oe(e)&&(de({fields:[e]},t)||{fields:[{kind:aJ,label:bp,text:t[aX]||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[aC]?a.ref:{fileTypeSlug:aq,name:t[am],referenceId:t[ad]}}]}:e}),pe=(game,e,t,a)=>{const{name:n,...i}=e
return de(e,a)&&game.currentState.update({trackers:{"On Ship":{...i,fields:he(t,a)}}})},fe=(e,t)=>{const a=le(e)
return!a||!de(a,t)&&ue(a)[bn](e=>e.ref?.[aC])?null:a},me=(e,t,a)=>de(e,t)?.[aS]?.[aP](e=>e[aw]===a)?.[aJ],ge=(e,t,a,n)=>{const i=de({fields:[e]},t),s=(e=[],t)=>e[bn](e=>e[aw]===a)?e:[...e,t]
return{...e,each:s(e.each,{kind:aJ,label:a,text:cM}),entries:(e[a8]||[]).map(e=>e!==i?e:{...e,fields:s(e[aS],{kind:aJ,label:a}).map(e=>e[aw]===a?{...e,text:n}:e)})}},we=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],ye=e=>{const t=(e=>String(e||"")[ag]()[ao](/dress[\s-]*rosa/g,ck)[ao](/fish[\s-]*man/g,cB))(e),a=we[aP](([e])=>t[ah](e))
return a?a[1]:null},be="Script Memory",ke=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_e=async(game,e,t)=>{const a=await ke(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[aY](n))}
async function ve(game,e,t,a){const n=await ke(game,!0),i={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in i))return
delete i[t]}else i[t]=a
await n[cj]({[e]:i})}const Se=(game,e)=>_e(game,"marks",e),xe=(game,e,t)=>ve(game,"marks",e,t),Te=(game,e)=>_e(game,"jobs",e),$e=(game,e,t)=>ve(game,"jobs",e,t),Ce=(e,t)=>scripts.sailPlan({by:"sail",ship:e,...t}),Le=({ship:e,extra_mouths:t,day:a,ms:n,elapsedDays:i,cook:s,stopOnShortage:r,crew:o})=>Ce(e||"",{at_sea:{extra_mouths:t,day:a,ms:n,elapsedDays:i,cook:s,stopOnShortage:r,crew:o}}),Ne="someone who knows the way (guide local_guide)",Ie=" (guide eternal_pose) or with a guide (guide local_guide)",Me=e=>{throw new Error(e)},De="Sail voyage",Oe="Sail confirmation",je=[[.77,.35],[.774,.362],[.769,.378],[.765,.401],[.76,.419]],Pe=e=>/^shells? town$/i[a1](re(e))?bi:re(e)
async function Ee(game,e,t){const a=await(async(game,e)=>{const t=await(async(game,e)=>{const t=e[bs]?.[aR]
return ce(e)?aq===t[bG]?t:(await game.files("Ship Compartment").get(t))?.ship:null})(game,e),a=t&&await game.files("Ship").get(t)
return a?.[am]||""})(game,e)
return a?t&&a!==t?"":Pe(await Se(game,bc)):Pe(Ue(e))}function Re(e,t){const a=e=>/^(?:dawn island|goa kingdom)$/i[a1](String(e)),n=e=>/^shells? town$/i[a1](String(e))
return a(e)&&n(t)?je:n(e)&&a(t)?[...je].reverse():null}const Ae=e=>Number.isSafeInteger(e)&&e>=0
function We(e){const t=e?.[aw]??e,a=bZ==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b8](t)
if(!a)return null
let n=+a[2]
if(a[4]?!n||n>12:n>23)return null
a[4]&&(n=n%12+("pm"===a[4][ag]()?12:0))
const i=60*(24*+a[1]+n)+ +a[3]
return Ae(i)?i:null}const Fe="(sea|ocean|water|waters)",Be="^(straight |head |heading |sail |sailing )?(out )?(to|into|onto"
function Ue(e){return e[bs]?e[bs][aC]:e[ai]?e[ai][b9]:null}const ze=async(game,e,t)=>t[b9]===Ue(e)||!e[ai]&&!!t[cn]&&t[cn]===await Ee(game,e,t[aq]||t[bR][aq]),Ke=e=>e[bb][aP](e=>"Sail confirmation"===e[aC]),Ve=e=>Ke(e)?.[aS][0]?.[aJ],Ge=e=>"Run Next Canon Event with leaving true"+(e?" and island "+e:"")+a9,Je=(game,e)=>game.currentState.update({trackers:{[Oe]:e?{hidden:!0,lasts:"game",fields:[{kind:aJ,label:"Plan",text:e}]}:null}}),He=(e,t)=>(e?.[ay]?.[aH]||[])[aP](e=>e[aG](bC+t+bx)),qe=(e,t,a,n,i)=>I(e,e[ay]||{},(e[ay]?.[aH]||[])[aj](e=>!e[aG](bC))[bW](bC+t+bx+a+bx+n[bg](a9)+(i?"|hand":"")))
async function Ye(game){const e=await Se(game,c)
if(!e||e.n>3||e.turn!==game.currentTurn)return!1
try{const t=await O(game,e[aq]),a=t&&(await t[co]()).inside
a&&a[ad]===e[b9]&&await t.unlink(a)}catch(t){return await xe(game,c,{...e,n:4,no:1}),!1}return await xe(game,c,null),!0}const Xe="Run Sail with progress true",Qe=Xe+" again to finish the ",Ze="The ship's record has left her old port. Go on with the scene.",et=Xe+" again. It takes the ship's record out of her old port."
async function tt(e,t){const a=!(!e.unseen&&!e[cp]),n=e[az]?.[av]||e[cp]&&e[cp][aC]!==e[ab],i=await Ce(e[aq],{origin:e[cn]||e[b9]!==e[aq]&&e[b9]||"?",place:n?aA:e[ab]})
e.chart=i.chart||{id:t||e[aq],name:e[aq],deck:!0},(a||n)&&(e[bD]=e.day=e.anchor=null,e[az]&&(e[az].at=null)),i.pin&&(e.pin=i.pin,e[bD]=e.anchor=null),e[bD]||(e[bD]=i[bD]||null),!e[bD]&&i[a2]&&(e.anchor=i[a2])}function at(a,n){const{crew:i,picks:s,weather:r,bonuses:o}=a,l=k(i,y(s)),u=e[n[b5]],c=u+t[r],d=(e,t=0,a=c)=>((e,t)=>Math.min(1,Math.max(0,(11+e-t)/10)))(v(l[e],e,o,t),a),h=ap!==n[b5]&&[bK,aI][ah](n[aK]),p=Array[b9]({length:10},(e,t)=>h?av:x(t+1+v(l[aD],aD,o,S(n[aK]))-c,n[aK])),w=p[aj](e=>av!==e)[af]/10,b=d(cN),C=b*d(bz,1)+(1-b)*d(bz),L="storm"===r?1-d(bj):"rough"===r?(1-C)*(1-d(bj)):0,N={navigator:T(w)+" intended port · "+T(p[aj](e=>ci===e)[af]/10)+" delayed",helmsman:T(C)+" keeps speed · +25% time on a miss",lookout:T(1-b)+" surprise if trouble appears · +1 to helm if spotted",shipwright:T(L)+" risk of hull strain",cook:T(d("cook",0,u))+" chance to stretch food",doctor:T(d(cq,0,u))+" chance to tend injuries",musician:T(d(bS,0,u))+" chance of +1 Valor next fight"}
return g.map(e=>{const t=l[e],a=aD===e?S(n[aK]):0,i=_(e,o)
if(!t[bh]&&m[ah](e))return f[e][bw]+" · Unassigned"
const s=[$(t.proficiency)+" proficiency",t.cover&&"−3 unassigned",i&&$(i)+" ship",a&&$(a)+" guidance"][aj](Boolean)[bg](bX)
return f[e][bw]+bX+s+cl+N[e]})}const nt=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),it=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),st=(e,t)=>ap===t?.[b5]&&!t[bk]&&null!=We(e[a$])&&!!Re(e[cn],t[ab]),rt=(e,t=0,a=0)=>Math.max(0,l(e+t)-a),ot={Lookout:["keeps a sharp watch","keeps a poor watch"],Navigator:["on course","off course"],Helmsman:["holds her speed","loses time"],Shipwright:["the hull holds","the hull suffers"],Cook:["stretches the food","no food saved"],Doctor:["tends the hurt","no extra healing"],Musician:["high spirits","no lift"]},lt=e=>{const[t,...a]=e[aM](cr),n=/misses it|off course|LOST|useless|loses way|suffers|TAKING WATER|^no /[a1](a[bg](cr))
return{roll:t,failed:n,text:(n?"Failed":"Passed")+cb+(ot[/^\w+/[b8](t)?.[0]]?.[+n]||a[bg](cr))}}
async function ut(game,e,t){const n=await D(game);(!e||e.accepted||Ve(n)!==e.id||e[a$]!==n[a$]||!await ze(game,n,e)||n[ai]||t&&e[cn]!==await Ee(game,n,e[aq]))&&Me("This course has changed. Ask for the current sailing card.")
const i=await M(game)
i&&w(n).has(ee(i[am]))||Me("Only a Party player can choose.")
const{roster:s}=await Ce(e[aq])
return s!==e[b$]&&Me(a),i}async function ct(game,e,t,a,n){const i=t[ay]||{}
return await I(t,i,(i[aH]||[])[aj](e=>!e[aG](bC+a.id+bx))),Ve(e)===a.id&&await Je(game),await $e(game,ar,null),{waiting:!0,tell_them:n}}export default defineScript({visibility:"player",description:"Run with plan true to open the route card, even without a port. After a card press, follow Do First's step.",beforeNarrationTrigger:"The crew plots a leg, pushes off, asks to set sail or continues at sea.",afterNarrationTrigger:"When the crew is sailing quietly aboard their ship at sea, run with watch_card true.",input:{watch_card:{type:"boolean",optional:true,description:"Reopen the next quiet watch without advancing."},restock:{type:"object",optional:true,description:"Food and water fished, hunted or plundered, with its source.",properties:{food:{type:"integer",optional:true,minimum:0,maximum:100},water:{type:"integer",optional:true,minimum:0,maximum:100},source:{type:"string"}}},plan:{type:"boolean",optional:true,description:"True to open the route card."},cast_off:{type:"boolean",optional:true,description:"After Set sail. Pass this alone."},resolved:{type:"boolean",optional:true,description:"With progress after a paused watch's encounter or shortage is settled."},departed:{type:"string",optional:true,description:"With progress to repair a missing or invalid start. Use Day N, HH:MM."},progress:{type:"boolean",optional:true,description:"Plays the time passed."},ship:{type:"string",optional:true,description:"Defaults to the current vessel."},leg:{type:"string",optional:true,description:"The leg's own name. Leave out."},destination:{type:"string",optional:true,description:"Port the player named. Omit for nearby choices."},courses:{type:"array",optional:true,description:"Other reachable ports.",items:{type:"object",properties:{destination:{type:"string"},km:{type:"number",optional:true,minimum:1},hours:{type:"number",optional:true,minimum:1}}}},km:{type:"number",optional:true,minimum:1,description:"If the chart has none."},hours:{type:"number",optional:true,minimum:1,description:"Calm voyage time instead of km."},sea:{type:"string",optional:true,enum:["four_blues","paradise","new_world"],description:"Leave out."},weather:{type:"string",enum:["calm","rough","storm"],default:"calm",description:"The sea today."},guide:{type:"string",optional:true,enum:["compass","log_pose","eternal_pose","local_guide","none"],description:"eternal_pose includes Vivre Cards."},confirmed_course:{type:"object",optional:true,description:"Established evidence for Laugh Tale, Nakrowa or Yari.",properties:{source:{type:"string",description:"How the crew confirmed the bearings."},readings:{type:"array",optional:true,items:{type:"string"},description:"Sources of all four deciphered Road Poneglyph readings."},nakrowa_established:{type:"boolean",optional:true,description:"Established in play."},yari_approach:{type:"string",optional:true,enum:["Paradise","South-East Calm Belt","South Blue"]},belt_passage:{type:"string",optional:true,description:"How the vessel crosses the Calm Belt."}}},training:{type:"object",optional:true,description:"Train Tier 1→2 for 3 days with a Tier 2+ mentor aboard, once per mentor per sea.",properties:{trainee:{type:"string"},mentor:{type:"string"},source:{type:"string",description:"The Source Kit's name."}}},nearby:{type:"array",optional:true,items:{type:"string"},description:"Nearby Location names for a missed landfall."},stations:{type:"object",optional:true,description:"Names aboard, one role each.",properties:{navigator:{type:"string",optional:true},helmsman:{type:"string",optional:true},lookout:{type:"string",optional:true},shipwright:{type:"string",optional:true},cook:{type:"string",optional:true},doctor:{type:"string",optional:true},musician:{type:"string",optional:true}}},aboard:{type:"array",optional:true,items:{type:"string"},description:"Named manifest including prisoners."},extra_mouths:{type:"integer",optional:true,minimum:0,description:"Aboard without a Character file."},day:{type:"string",optional:true,description:"Defaults to the game clock."},ms:{type:"integer",optional:true,minimum:100,description:"Leave out."},dock:{type:"string",optional:true,description:"Leave out."},hurt:{type:"array",optional:true,items:{type:"string"},description:"Doctor's patients; defaults to all."}},card(e){const t=e.helm||e[bT]
return t?function(e){return it({bgColor:cO,className:aE},[nt(e[aq],cP,bl),...e.image?[it({bgImage:e.image,bgImageFit:"contain",className:"w-full h-52"})]:[],...e.meter?[{type:"Meter",props:e.meter}]:[],...(e.rolls||[]).map(e=>it({gap:aI},[nt(e.roll,bL,bM),nt(e[aJ],e.failed?"#f0a08a":"#a9d8b0","text-xs")])),...e.note?[nt(e.note,bL,bM)]:[],...e[cQ].map(({heading:t,label:a,turn:n,update:i})=>({type:b_,props:{label:a,turn:n||"Continue the sea journey by hand. "+a,variant:!1===i?cR:bq},on:{press:t?{action:"steer",params:{heading:t,key:e.key}}:{action:"sailOn",params:{update:i}}}}))])}(t):e[a3]?function(e){const{ship:t,routes:a,selected:n,crew:i,panel:s,weather:r,aboard:o,accepted:l}=e,u=y(e.picks),c=a[n],d=e=>nt(e,cP,bl),h=e=>nt(e,bL,bM),p=(e,t,a)=>({type:b_,props:{label:e,variant:bq},on:{press:{action:"choose",params:{kind:t,value:a}}}}),m=(e,t,a,n=bq,i)=>({type:b_,props:{label:e,turn:t,variant:n,disabled:i},on:{press:{action:"castOff",params:a}}}),w=e=>it({className:"flex-1 min-w-48"},e),b=((e,t)=>it({gap:aI,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/a2ff93ad-f678-43f1-b441-80336482403b",className:"self-center w-72 max-w-full h-28 shrink-0 pl-6 pt-6"},[nt(t,"#6b321e","text-xs tracking-wide uppercase"),nt(e,"#244846","max-w-32 line-clamp-2 text-lg font-serif font-bold leading-tight")]))(t,l&&c?"Course confirmed":cC),k=e=>it({bgColor:cO,className:aE},[b,...e])
if(l)return k([h(c?.[ab]||"")])
const _=e=>it({gap:"xs",className:"border-l border-amber-400/50 pl-2"},e),v=[d("Destination"),p(c?.[ab]||"Choose destination",cc,ab),ab===s?_(a.map((e,t)=>e[bk]?null:p(e[ab],s,String(t)))):null,d("Crew stations"),...g.flatMap(e=>{const t=p(f[e][bw]+bX+(u[e]||aT),cc,e)
return s!==e?[t]:[t,_([p(aT,e,""),...i.map(t=>{const a=g[aP](e=>u[e]===t[aC])
return p(t[aC]+(a&&a!==e?" · move from "+f[a][bw]:""),e,t[aC])})])]}),st(e,c)?m("Steer by hand","Set sail by hand for "+c[ab]+a9,{manual:!0}):null,m(cC,"Set sail for "+(c?.[ab]||"")+cD+t+a9,{},cR,!c),a[bn](e=>e[bk])?m(cE,cE+(e[cn]?" from "+e[cn]:"")+cD+t+", no port chosen.",{open:!0}):null],S=c?rt(c[au],e.atSeaHours,e.paidDays)*o:0,x=[h(r+" weather · "+o+" aboard"),e.ashore?h(e.ashore):null],T="Food "+e.food+" · Water "+e.water,$=c?[d(cF),h((c.km?c.km+" km · ":"")+C(c[au])+" estimated"),c[bU]?h("Chart reference · "+c[bU]):null,...x,h(T+" · About "+S+" of each for this course"),...at(e,c).map(h)]:[d(cF),...x,h(T)]
return k([it({direction:"horizontal",gap:"lg",className:"flex-wrap"},[w(v),w($)])])}(e[a3]):null},actions:{sailOn:{input:{update:{type:"boolean"}},startsTurn:true,async run({update:e},{game,result:t}){const a=t.helm,n=t[bT]||a,i=n?.update_key,s=" Ask for a new sailing card.",r=n?.key?await scripts.sailPlan({by:"press",ship:n[aq],turn:game.currentTurn}):{why:"Already pressed. Say Continue."},o=r[bT],l=!o||o.meter?.[aw]!==n.meter?.[aw]||a&&!e||e&&!i?r.why||"This card is out of date."+s:o.key!==n.key||a&&o.turn!==n.turn?"An older card. Use the newest one, or ask for a new one.":o.update_key!==i&&"That offer has passed."+s
l&&Me(l)
const u=await M(game),c=u[ay]||{},d=(c[aH]||[])[aj](e=>!(e[aG](cG)||i&&e[aG]("wu:")))
return i&&d[ax]("wu:"+i+(e?":yes":":no")),await I(u,c,[...d,cG+o.turn]),{passage:{ship:n[aq],note:e?"World Update requested":"Under way",options:[]},tell_them:"Run Do First."}}},choose:{input:{kind:{type:"string"},value:{type:"string"}},async run({kind:e,value:t},{game,result:a}){const n=a[a3]
if(await ut(game,n),cc===e&&(ab===t||g[ah](t)))return{...a,sailing_plan:{...n,panel:t}}
if(ab===e&&/^\d+$/[a1](t)&&n[a4][Number(t)]){const e=n[a4][Number(t)]
return{...a,sailing_plan:{...n,selected:Number(t),destination:e[ab],duration:cd+C(e[au]),panel:null}}}(!g[ah](e)||t&&!n.crew[bn](e=>e[aC]===t))&&Me("Choose someone aboard, or leave the station open.")
const i=y(n.picks,e,t)
return{...a,sailing_plan:{...n,picks:i,roles:b(i),panel:null}}}},steer:{input:{heading:{type:"string"},key:{type:"string"}},startsTurn:true,async run({heading:e,key:t},{game,result:a}){const n=await Te(game,De),i=n?.[az],s=await D(game),r=await M(game)
i&&!i.done&&!i.stop&&a.helm?.[cQ]?.[af]&&t===a.helm.key&&t===(e=>[e.id,e.watch,e.clock][bg](bx))(i)&&(e=>e.done||e.stop?[]:e[av]?[bk]:["ahead",...e.along||e.out?["back"]:[],...e.out<e.limit?["east"]:[]])(i)[ah](e)&&!s[ai]&&We(s[a$])===i.clock||Me("Old or changed course. Ask for the current watch.")
const o=await Ce(n[aq],{pilot:b0})
o[a5]||Me(o.pause||"Return aboard before steering."),r&&r[ad]===i.player&&w(s).has(ee(r[am]))||Me("Only the player at the helm can steer.")
const l=r[ay]||{},u=l[aH]||[]
return u[bn](e=>e[aG]("watch:"))&&Me("Already ordered. Wait for the next watch."),await I(r,l,[...u,"watch:"+t+bx+e]),{helm:{...a.helm,options:[],note:"Heading ordered."},tell_them:Xe+a9}}},castOff:{input:{manual:{type:"boolean",optional:true},open:{type:"boolean",optional:true}},startsTurn:true,async run({manual:e,open:t},{game,result:n}){const i=n[a3],s=t?i[a4].findIndex(e=>e[bk]):i.selected,r=await ut(game,i,e)
e&&!st(i,i[a4][s])&&Me("Steer only on the marked coast with a clock."),i[a4][s]||Me("Choose a destination first."),He(r,i.id)&&Me("This course was already confirmed.")
const o=y(i.picks),l=g.map(e=>{const t=i.crew.findIndex(t=>t[aC]===o[e])+1
return o[e]&&!t?Me(a):t})
return await qe(r,i.id,s,l,e),{...n,sailing_plan:{...i,selected:s,picks:o,roles:b(o),accepted:!0},tell_them:"Run Do First. Run Sail with cast_off true. Follow its next_call first."}}}},async run(e,t){const{restock:a,...n}=e
if(!a||!(e.plan||e[cS]||e[bd]||e.watch_card||e.day))return dt(e,t)
const i=await dt({restock:{...a,again:!0},ship:e[aq]},t),s=await dt(n,t)
return{...s,tell_them:i[ak][ao](/ Play on\.$/,"")+bf+(s[ak]||"")}}})
async function dt(d,{game}){const m=Date.now(),w=await D(game)
let _=d[bd]?await Te(game,ar):null
const T=Object[a8](d).every(([e,t])=>aL===e||null==t)
if((T||d[bd]||d[ab]||d.plan)&&!w[ai]&&!w[bb]?.[bn](e=>b1===e[aC])){const e=await Te(game,ar),t=await M(game),a=e&&He(t,e.id)
if(e&&e[a$]===w[a$]&&Ve(w)===e.id&&(a?!d[bd]:e.turn<game.currentTurn&&await ze(game,w,e))){const n=T&&a,i=n?null:(await scripts.sceneBonds({by:"sail",request:JSON[aY]({card:e,mark:a,call:d})})).at
null==i||a||await qe(t,e.id,i,g.map(t=>e.crew.indexOf(e[bR][b2]?.[t])+1)),(n||null!=i)&&(_=e,d={cast_off:!0})}}const $=!!_&&!w[ai]&&!!He(await M(game),_.id),j=(!d.day||w[bs]||w[ai]||w[ch]?.[af]||d[ab]||d.plan)&&await Te(game,De),z=async e=>{const t=()=>scripts.sailPlan({by:e,ship:j?.[aq]||"",turn:game.currentTurn}),a=await t()
return a.scene&&(await scripts.sceneBonds({by:b5,request:""+T})).closed?Date.now()-m>1500?{held:1,step:aU}:t():a},J=async(e=aq)=>j?.[aq]||(await scripts.shop({crew_ship:!0}))[e],H=async e=>Me((await Ce(e||"",{say:"noShip"})).note),Y=async e=>e||await J()||H()
if(d.watch_card){const e=Ve(w)?.[aG](game.currentTurn+" /"),t=await z(e||!j?"wu":"reopen"),a=!t.wu&&!t.held&&(t.on||e)
return a||t.wu||t.held||!Object.keys(t)[af]?{tell_them:a?a.endsWith?.(bx)?"Keep this reply's sailing card. Follow the step in the earlier Sail result.":N:t.wu?"End the reply at the World Update card.":"No sailing card is open now. "+(t.step||(j?"Follow Do First's step.":"No voyage is underway. Play on."))}:t}if(d.restock)return Ce(d[aq]||await J("stores"),{restock:d.restock})
if((d[bd]||d.plan&&j?.turn===game.currentTurn&&(!d[ab]||V(d[ab],j[ab])))&&!_&&j?.[aB]&&!j[az]&&!j[a_]&&!w[ai]){const e=(await Se(game,cs))?.sail
return{next_call:e&&e===Ve(w)?Xe+a9:Ge(j[cn])}}const ie={waiting:!0,tell_them:"Set the exact scene time in Day N, HH:MM format. Ask if unknown. Then retry Sail with cast_off true."},be=$&&j?.[a_]&&null!=_.changeFrom&&_.changeFrom===j[a2]
if(j?.[az]||d[cS]||j&&($||!d.plan||w[ai])){const e=async()=>$&&(await Ce(_[bR][aq]))[b$],t=await e()
if($){if(null==We(w[a$]))return ie
if(_[a$]!==w[a$]||!await ze(game,w,_)||Ve(w)!==_.id||t!==_[b$])return ct(game,w,await M(game),_,t!==_[b$]?i:"The saved voyage is unchanged. For a new course, run"+n+a9)}if(!be){const t=[],{changing:a,...n}=await async function(game,e,t,a,n,i,s){const r=Date.now(),o=await Te(game,De)
if(!o)return await Ye(game)?{voyage:null,tell_them:Ze}:Ce(i[aq]||"",{pilot:"dock"})
const{started:d,pin:p,day:f}=o,m=()=>$e(game,De,o),g=()=>O(game,o[aq])
let{aboard:w,sea:y,board:b,start:k,pause:_}=await Ce(o[aq],{pilot:b0,...i[cS]&&i.departed?{departed:i.departed}:{}})
if(_)return{voyage:{},tell_them:_}
const v=!Ae(o[a2]),S=!(d||v||o[br]||null!=f||p||o.advance||o[bm]),x=d&&w&&(!o.chart||o.resume),T=w||y
x&&delete o.resume
const $=!o.chart&&(x||e[ai]||o[aB]||o[az]||u[a1](e[bs]?.[aC]))
if($&&await tt(o,o[az]?.deck),(x||$||v)&&(o[a2]=k,await m()),null!=o[bm]&&i.resolved&&o[bm]<game.currentTurn&&(delete o[bm],o.danger=null,await m()),o[az]){const t=o[az][av]&&!o[ac]&&i[ab]
t&&await U(game)
const a=await Ce(o[aq],{pilot:"step",resolved:i.resolved,...t&&![o[b9],o[ab]][bn](e=>V(e,t))?{place:t}:{}})
if(a.pause)return{voyage:{manual:!0},tell_them:a.pause}
if(a.order){const e=await M(game),t=e[ay]
await I(e,t,t[aH][aj](e=>e!==a.order))}a[a$]&&(await game.currentState.update({time:a[a$]}),e={...e,time:a[a$]}),a.docked||JSON[aY](o)!==JSON[aY](a.voyage)&&(Object.assign(o,a.voyage),d&&await m())}const C=o[az]
let N,j=e[bs],P=ce(e)
try{N=n&&aI!==n?JSON.parse(n):null}catch(e){N=void 0}const E=We(e[a$])
let A=E-k,W=A/60,F=C?C.done:W>=o[au]
const B=w&&F&&!C?.stop?aI===n?null:N&&N[ad]?N:await async function(game,e,t){const a=We(t)
if(!e||!e[aq]||null!==a&&null!=e[a2]&&(a-e[a2])/60<e[au]-.5)return null
let n=null
try{const t=await game.files("Ship").get(e[aq])
n=t&&(await t[co]()).inside}catch(e){if([bH,"CONFLICT","SERVER_ERROR"][ah](e&&e.code))throw e
return null}return n&&n[am]&&n[ad]!==e.berth&&![e[cn],e[b9]][bn](e=>e&&L(e)===L(n[am]))&&await h(game,{referenceId:n[ad],slug:n[cm],fileTypeSlug:bv},n[am],[e[ac],e[ab],e[cp]?.[aC]])?n:null}(game,o,e[a$]):null
B&&(!C||o[ac]&&L(B[am])===L(o[ac]))&&(j={name:B[am],file:{referenceId:B[ad],slug:B[cm],fileTypeSlug:bv}},P=!1),await U(game)
const z=e=>!!e&&V(j[aC],e)
j&&!P&&!e[ai]&&(F||d)&&o[cp]&&z(o[ab])&&!z(o[ac])&&(o.askedTurn!==game.currentTurn&&Object.assign(o,{askedTurn:game.currentTurn,asked:(o.asked||0)+1}),(t||o.asked>2)&&Object.assign(o,{landfall:o[ab],landfallId:o[cp].id,goal:null}),await m())
const G=!B&&T||j&&!P&&!z(o[ac])&&(u[a1](j[aC])||!!o[ac]&&z(o[cp]?.[aC])),J=o[cn]??o[b9]??"",H=j&&K(J)&&K(j[aC]),Y=!!j&&(j[aR]?!!B||!P&&!G&&await h(game,j[aR],j[aC],[o[ac],o[ab]]):K(j[aC])||z(J)||z(o[ac])||z(o[ab])),Q=j&&!P&&Y&&!G&&(d||!z(J)&&(H||F||z(o[ac]))),Z=!e[ai]&&Q&&F,ee=async(e,t)=>(await Ce(o[aq],{note:{kind:e,here:j?j[aC]:"",port:J,from:o[b9]||J,destination:o[ab],hours:o[au],landfall:o[ac]||"",set:o[b6]||o[ac]||"",goal:o[cp]?o[cp][aC]:o[ac]||o[ab],aim:b,...t}})).note,te=t=>scripts.shop({voyage_end:{due:!(!B&&!C),ashore:!(!Q||e[ai]),port:t||""}}),ne=async a=>{await te()
const n=await Se(game,c)
return 0===n?.n&&await xe(game,c,null),!t&&Ke(e)&&await Je(game),{voyage:null,tell_them:await ee(t?"dropped":a)}},ie=()=>({elapsed:W,hours:o[au]}),se=!(!o.unseen&&!o[cp]),le=se?null:o[ac],ue=async()=>{o.left||(o.left=!0,await m())},de=re(e[ai]?.to||Z&&j[aC])
let me=e[ai]&&!V(de,o[ac]||o[ab])&&!(o[cp]&&V(de,o[cp][aC]))
if(t&&!d){if(!Z||o[ac]&&!z(o[ac]))return ne()
o[ac]=o[ac]||j[aC]}if(!(C||Q||d||e[ai]||T)){if(G)await ue()
else if(j&&(z(J)||o[aB]&&!o.left&&!P&&!j[aR]&&!K(j[aC]))&&o.turn!==game.currentTurn&&(o.left||W>=6))return ne(o.left?"back":"waited")
const e=Math.max(0,Math.ceil(o[au]-(W||0)))
return{voyage:{elapsed:W,hours:o[au],left:o[au],landfall:le},tell_them:await ee(o[ac]?G?F?"sight":b5:"depart":av,{left:e,aboard:!!P,stay:!o.left,closes:!!P||!j||z(J)||!j[aR]&&!K(j[aC]),port_hours:6})}}const we=e[ai]&&/\b(sea|ship|boat|sail)/i[a1](e[ai].via||""),ye=re(e[ai]?.[b9]),be=!ye||V(ye,o[b9])||L(ye)===L(o[aq])||!!o[aB]?.onDeck,ke=we&&be
if(o[aB]&&Z&&(me=!V(de,o[ac])),o[aB]&&!o[ac]&&(ke||Z)&&(me=!de||V(de,o[ab])||V(de,o[b9])||R(de)||!await game.files("Location").get(de),me||(o[ac]=de,o[b6]=(await Ce(o[aq],{place:de}))[cT])),!C&&!T&&o[aB]&&(!ke&&!Z||me)){const t=!e[ai]&&Q?j[aC]:"",a=Math.ceil(o[au]-(W||0))
return t&&!d&&H&&o[ac]&&o.turn!==game.currentTurn&&!z(o[ac])?ne("ashore"):(we&&await ue(),{voyage:{hours:o[au],landfall:le},tell_them:await ee(t&&a>0&&(o[ac]?z(o[ac]):!z(o[ab]))?"early":!t||!o[ac]&&z(o[ab])?be?ai:a2:"elsewhere",ye?{left:a,origin:ye}:{left:a})})}const _e=Q&&!e[ai]||me||t
if(o[aB]){const a=Ve(e),n=!C&&!_e&&!e[ai]&&a&&await Se(game,cs)
if(n&&n.asked===a){const e=o.held||=[],t=game.currentTurn
if(e[ah](t)||e[af]<2&&e[ax](t)&&(await m(),1))return{tell_them:"The ship stays in port: a port ruling is open.",next_call:n.ask+" Then run Sail with progress true."}
s[ax]("No port ruling came, so the ship sails. This port's open events still wait for a ruling: Next Canon Event asks again on its next run.")}S&&!C&&ke&&ye&&!me&&(o[a2]=k=E,A=W=0,F=!1)
const i=o[aB],r=await g()
r||Me("Find "+o[aq]+" before continuing the confirmed voyage."),await r[cj](i.shipChanges)
const l=fe(e,r),u=t?{}:{[Oe]:null}
if(l&&i[b2]){const{name:e,...t}=l
u[cL]={...t,fields:he(l[aS].map(e=>i[b2][aP](t=>t[aw]===e[aw])||e),r)}}await game.currentState.update({trackers:u}),_e||await xe(game,a6,ae(o[aq],C?"":o[ac],C?null:Math[bO]((k+60*o[au])/1440))),X(i.shipChanges.notes).todo[af]&&await((game,e)=>xe(game,q,e||null))(game,r[am]),delete o[aB],o[a_]=!0,await m()}const ve=C?C.watch:W/24,Ne=o[br],Ie=o.rationStart??k,je=l(((F?k+60*o[au]:E)-Ie)/60)
let Pe
if(null!=Ne&&(T||d||e[ai]||Q)){let e=Math.max(Ne,Math.min(je,Ne+7))
if(!t&&o.shortTurn===game.currentTurn&&e>Ne)return{voyage:ie(),tell_them:await ee("short")}
const n=Array[b9]({length:Math.max(0,e-Ne)},(e,t)=>"Day "+(Math[bO](Ie/1440)+Ne+t))
if((n[af]||await Se(game,q))&&(Pe=await Le({ship:o[aq],elapsedDays:n,cook:o.cook,stopOnShortage:!t,ms:Math.max(1,(a||2e3)-(Date.now()-r))})),Pe?.[av])return await te(),await xe(game,a6,null),{tell_them:Pe[ak]+bf+Pe.step}
const i=!t&&Pe?.went_without?.[af]
if(i&&(e=Ne+n.indexOf(Pe.day)+1,n.splice(e-Ne),o.shortTurn=game.currentTurn,C&&(C.stop="Play the crew's response to the shortage. "+(C.stop||""),C[bm]=game.currentTurn)),n[af]&&o[aN]){const{training:e}=await Ce(o[aq],{practice:{trainee:o[aN].trainee,mentor:o[aN].mentor,source:o[aN].source,sea:o[aN][b5],labels:n}})
Pe={...Pe,training:e,tell_them:[Pe?.[ak],e.note][aj](Boolean)[bg](bf)},e.done&&(o[aN]=null)}if(e>Ne&&(o[br]=e,await m()),i&&!C)return{...Pe,run_again:null,voyage:ie(),tell_them:Pe[ak]+bf+Pe.step}
if(e<je||Pe?.[bN])return{...Pe,run_again:Qe+"elapsed days."}}if(!x&&d&&!_e&&!Pe&&!F&&await Ye(game)&&!C){const e=(o[bD]||o.anchor)&&(o.day!==ve||!o.pin||!o.vesselId)
return{voyage:{elapsed:W,hours:o[au],landfall:le},tell_them:Ze,...e?{run_again:Xe+" to refresh the ship pin."}:{}}}const Ee=async()=>!d&&await async function(game,e){return!(!e||e.n>3)&&(e.turn===game.currentTurn||(await xe(game,c,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,await Se(game,c))?{run_again:et}:{}
if(a&&Date.now()-r>a-500)return{...Pe,voyage:ie(),run_again:Qe+"voyage."}
let Re=""
if(_e||e[ai]||T&&o[a_]){const a=await Ce(o[aq],{pilot:"pin",..._e&&Q&&!e[ai]?{place:j[aC]}:{},turn:A})
if(a.warning){if(Re=a.warning,_e&&p&&!t&&!o.pinTried)return o.pinTried=!0,await m(),{...Pe,voyage:ie(),run_again:Xe+" to remove the offshore marker.",tell_them:(Pe?.[ak]||"")+Re}}else a.pin&&(o.pin=a.pin,o.day=ve)
_e&&Q&&!e[ai]&&(a.pending&&await xe(game,bV,a.pending),a.log&&await(await g())[cj]({notes:a.log}))}if(_e){if(t&&d&&T&&!Q)return await m(),{...Pe,changing:!0,tell_them:(Pe?.[ak]||"")+Re}
if(Q&&o.berth&&j[aR]?.[al]===o.berth){const e=await Se(game,c)
e?.[b9]===o.berth&&e[aq][al]===(await g())?.[ad]&&await xe(game,c,null)}if(Q&&!e[ai]&&await xe(game,bc,j[aC]),o.unseen?.log&&!me&&z(o[ac])){const e=await D(game),t=await g(),a=t&&fe(e,t)
a&&await pe(game,a,a[aS].map(e=>oe(e)?ge(e,t,bA,o.unseen.log):e),t)}await te(Q&&!e[ai]&&(z(o[ac])?o[ac]:j[aC]))
const a=await Ee(),n=await ee(me&&we?"redirect":me?"course":"over")
return{...Pe,...a,voyage:null,tell_them:(Pe?.[ak]?Pe[ak]+bf:"")+n+Re}}if(e[ai]&&!o[a_]&&(o[a_]=!0),o[a_]===d&&o.pin===p&&o.day===f||await m(),null!=o[bm])return{...Pe,...await Ee(),voyage:ie(),tell_them:"Play the encounter at sea. "+o.danger.meet+" When settled, run Sail with progress true and resolved true."}
if(C){const e=await Ce(o[aq],{pilot:"report"})
return{...Pe,...await Ee(),voyage:{manual:!0},...e,tell_them:[Pe?.[ak],e[ak],Re][aj](Boolean)[bg](bf)}}if(T&&F&&!o[ac]){const e=re(i[ab])
if(!e||R(e)||[J,o[ab]][bn](t=>t&&V(e,t))||!(o[b6]=(await Ce(o[aq],{place:e}))[cT]))return{...Pe,voyage:ie(),tell_them:await ee("pick")}
o[ac]=e,await m()}const Fe=F?0:Math.max(0,60*o[au]-A)/60,Be=Fe&&(y||e[ai])
return{...Pe,...await Ee(),voyage:{...ie(),left:Fe,landfall:Fe?le:o[ac]},tell_them:(Pe?.[ak]?Pe[ak]+bf:"")+(Be?b+bf:"")+await ee(0!==Fe?"going":o[ac]?o[cp]?"reveal":ac:av,{hidden:se})+Re}}(game,w,$,d.ms,d.dock,d,t)
if(t[0]&&(n[ak]=(t[0]+bf+(n[ak]||""))[bI]()),n.voyage&&!n[bN]){if(j&&!j[az]&&!$&&!d.ms&&Date.now()-m>1500&&n.voyage.left>0&&null==(await Te(game,De))?.[bm])n[bN]=aU,n[ak]+=" Finish any pending calendar check."
else if(j&&!j[az]&&!$&&!d.ms){const e=await z("card")
e.held?n[ak]=(e.step?(n[ak]||"")+bf+e.step:"Show no sailing card this reply. "+(n[ak]||""))[bI]():Object.assign(n,e)}return n[bT]?.key&&j.updateAsked!==game.currentTurn&&(n[ak]+=" Finish any pending calendar check. "+N+(ke=n[bT],ke?.[cQ]?.[0]?" Its button reads: "+ke[cQ][0][aw]+a9:"")),n}return $&&await $e(game,ar,{..._,roster:await e(),...a?{changeFrom:j[a2]}:{}}),$?{...n,run_again:a?"Run Sail with cast_off true again to change course.":"Run Sail with cast_off true again: the old voyage is closed first, then she leaves."}:n}{const e=await Ce(j[aq],{pilot:b0})
if(e.pause||!e[a5]&&!e[b5]||j[aq]!==_[bR][aq])return{waiting:!0,tell_them:e.pause||"Return to the original ship and run"+n+a9}}}var ke
let _e
if(d[bd]){if(null==We(w[a$]))return ie
_e=await M(game)
const e=_&&He(_e,_.id),t=e?.[aM](bx),a=t&&_[a4]?.[Number(t[1])],i=t?t[2]?.[aM](a9).map(Number):null,s=i?.[aj](Boolean),r=a&&i?.[af]===g[af]&&i.every(e=>Number.isInteger(e)&&e>=0&&e<=_.crew[af])&&new Set(s).size===s[af]
if("hand"===t?.[3]&&(!st(_,a)||_[cn]!==await Ee(game,w,_[bR][aq])))return{waiting:!0,tell_them:"The port or course changed. Run"+n+" to reopen Set sail."}
if(r&&bZ==typeof _[b$]&&Ve(w)===_?.id&&_[a$]===w[a$]&&await ze(game,w,_)&&!w[ai]){const n=Object[bP](g.map((e,t)=>[e,_.crew[i[t]-1]||""])),s=Number(t[1])?[]:_[bR][cu]||[]
d={..._[bR],...Number(t[1])?{leg:void 0}:{},...a,stations:n,nearby:s[bW](_[a4].map(e=>e[ab]))},_.mark=e,_[az]="hand"===t[3]}else{if(!_||w[ai]||!await ze(game,w,_))return{waiting:!0,tell_them:"Run"+n+" to reopen Set sail. Add destination when the player named a port."}
const e=d,t=_,a=Pe(String(re(d[ab])||"")[ao](/^((to|for|the)\s+)+/i,""))
let i=a&&t[a4][aP](e=>!e[bk]&&V(e[ab],a))
if(a&&!i){const e=(await Ce(t[bR][aq],{destinations:[a]})).distances[a]
e?.km&&(i={destination:e[aC]||a,km:e.km})}d={...t[bR],plan:!0,...t.chooseDestination?{destination:void 0,courses:t[a4]}:{}},!i||d[ab]&&V(d[ab],i[ab])||(d={...d,destination:i[ab],km:i.km,hours:i[au],guide:e[aK],local_guide:e[bo],confirmed_course:e[cf],nearby:void 0,leg:void 0,courses:t[a4]}),_=null}}if(d.plan&&!d[bk]&&d[ab]){await U(game)
const e=await async function(e,game){const t=String(e||"")[bI](),a=new RegExp(Be+"|toward|towards|for) (the )?","i")
if(!a[a1](t)&&!new RegExp("^((the )?open "+Fe+"|wherever)\\b","i")[a1](t))return null
const n=t[aM](/[,;:!?\u2014\u2013]|\s-\s|\bthen\b|\btowards?\b|\bnear\b/i).map(e=>e[bI]()[ao](a,"")[bI]()),i=async e=>{if(K(e))return!0
try{return!!await game.files("Location").get(e)}catch(e){return!1}}
for(const e of[...new Set(n)][aj](Boolean)[aQ](0,4))if(await i(e))return e
return null}(d[ab],game)
e?d={...d,destination:e}:function(e){const t=String(e||"")[bI]()[ag](),a="(?=\\s*$|\\s*[,.;:!?—–]|\\s+-\\s|\\s+wherever\\b)"
return t===aA[ag]()||new RegExp(Be+") (the )?(open )?"+Fe+a)[a1](t)||new RegExp("^(the )?open "+Fe+a)[a1](t)||/^wherever the (wind|sea|current|tide)s?\b/[a1](t)||/^(anywhere|nowhere|no port|at sea)$/[a1](t)}(d[ab])&&(d={...d,destination:void 0,courses:void 0,km:void 0,hours:void 0})}const ve=_?.[az]?_[cn]:_||w[ai]||j?.[a_]&&ce(w)?"":await Ee(game,w,d[aq])
if(d.plan&&!d[ab]&&!d[bu]?.[af]){const e=[b7,bi][aP](e=>Re(ve,e)),t=await Y(d[aq])
await O(game,t)||await H(t)
const{nearest:a}=await Ce(t,{nearest:5}),n=(a||[])[aj](t=>!(R(t[ab])||ye(A(t[ab]))>8||e&&t.island===L(e))).map(({island:e,...t})=>t),i=(e?[{destination:e,km:110}]:[])[bW](n)[aQ](0,4),s=n[Math[bO](Math.random()*n[af])]
s&&i[ax]({destination:aA,km:s.km,drift:s[ab]}),i[af]&&(d={...d,ship:t,courses:i})}const je=!d[ab]&&!!d[bu]?.[af]
if(je&&(d={...d,...d[bu][0],courses:d[bu][aQ](1)}),!d[ab]){if(d.plan)return{waiting:!0,tell_them:(await Ce("",{say:"noPorts"})).note}
let e
try{return await Le({...d,crew:!d[aq]&&await J()})}catch(t){if(j||w[ai]||!ce(w)||w[bb]?.[bn](e=>b1===e[aC])||Object[a8](d)[bn](([e,t])=>aL!==e&&null!=t)||!/no day at sea due/[a1](t.message))throw t
e=await Te(game,ar),e?.[a$]===w[a$]&&Ve(w)===e.id&&await ze(game,w,e)&&Me("The Set sail card is open. If the player named a port, run Sail with cast_off true and destination: <port>. Else wait for the player.")}return dt(e&&await ze(game,w,e)?{cast_off:!0}:{plan:!0},{game})}await U(game)
const at={...d,weather:d[aL]||"calm"},nt=e=>String(e||w[a$]?.[aw]||w[a$]||"")[aM](",")[0]
at[bk]&&aA===at[ab]&&(at.leg||(at.leg=nt()+bf+(w[bs]?.[aC]||"")+" out to sea"),at.open=!0,at[ab]=at[bk])
const it=w[ai]&&/\b(sea|ship|boat|sail)/i[a1](w[ai].via||""),ot=!_&&!it
at[ab]=Pe(at[ab]),_||!it||V(re(w[ai].to),at[ab])||Me("Keep Craft's current destination, "+re(w[ai].to)+". Resolve that route first."),Array.isArray(at[cu])&&(at[cu]=at[cu].map(re))
const ut=R(at[ab])
ut&&await scripts.sailPlan({by:"bearing",ship:"",place:ut,guide:at[aK],confirmed_course:at[cf]})
const ht=w[bs]?.[aC]
if(ht&&V(ht,at[ab])&&Me(G+"The ship is already at "+ht+". A move along one coast needs no Sail."),!ut&&!K(at[ab])){const e=async e=>{try{return await game.files(e).get(at[ab])}catch(e){return!0}}
if(!await e("Location")&&!await e("Ship")){const{near:e}=await scripts.sceneBonds({by:"near",request:JSON[aY]([at[ab],we.map(e=>e[0])[bW](Object.keys(B))])})
Me(G+"No place called "+at[ab]+a9+(e?" Did you mean "+e+"?":"")+" Run Sail again with destination: <an existing island's name>.")}}if(at[aq]=await Y(at[aq]),!at[b5]){const e=ye(A(at[ab])),t=String(le(w)?.[aS][aP](e=>"Current Sea"===e[aw])?.[a8]?.[0]?.ref?.[aC]||"")
at[b5]=null==e?/new world/i[a1](t)?cv:/paradise|grand/i[a1](t)?cH:ap:e<=8?ap:/fish-?man|punk|dress|zou|whole cake|wano|egghead|elbaf/i[a1](W(at[ab]))||e>=20?cv:cH}at[aK]||(at[aK]=ap===at[b5]?bK:aO)
const pt=F(at[ab]),ft=pt&&["punk hazard","zou"][ah](pt[0])?(await Ce(at[aq],{needle:pt[0],place:at[ab],guide:at[aK]})).directions:null,mt=!at.leg
at.leg||(at.leg=(nt(at.day)+bf+(_?.[az]?ve:w[bs]?.[aC]||"")+" to "+at[ab])[ao](/\s+/g,bf))
const gt=await O(game,at[aq])
gt||await H(at[aq])
let wt=String(at.leg)[bI]()
wt[af]>80&&(wt=wt[aQ](0,72)+"#"+([...wt].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261)>>>0).toString(36))
const yt=X(gt.notes)
yt.sailed[bn](e=>e[ag]()===wt[ag]())&&Me("The leg '"+wt+"' has already been sailed: use its result. A new leg: run Sail again with leg: \""+wt[aQ](0,70)+' 2".')
const bt=gt.speed||gt.base_speed
ot&&!at[au]&&!at.km&&Re(ve,at[ab])&&(at.km=110)
const kt=[at,...(ot&&at[bu]||[])[aQ](0,10)][aj](e=>!e.km&&!e[au]).map(e=>Pe(e[ab])),{aboard:_t,ashore:vt,shore:St,distances:xt,roster:Tt,place_id:$t,on_deck:Ct,deck_id:Lt,boarding:Nt}=await Ce(gt[am],{destinations:kt,place:re(at[ab])}),It=ce(w)
if(It&&!Ct&&Me(G+"Run Sail for the vessel the crew is aboard."),_&&_[b$]!==Tt)return ct(game,w,_e,_,i)
const Mt=xt[at[ab]]
Mt?.[aC]&&(at[ab]=Mt[aC]),at[au]||at.km||(at.km=Mt?.km),!at[au]&&at.km&&bt&&(at[au]=Math.max(1,Math[bQ](at.km/bt))),at[au]||Me(G+"No measured route to "+at[ab]+". Use a charted route, or give known km or hours.")
let Dt=fe(w,gt)
!_||de(Dt,gt)&&!ue(le(w))[1]||(await Ce(gt[am],{on_ship:!0}),Dt=fe(await D(game),gt))
const Ot=me(Dt,gt,bA),jt=function(e){const t=String(e||""),a=/sets on Day (\d+)/[b8](t),n=/points to (.+?)\.?$/[b8](t)
return t&&n?{setDay:a?Number(a[1]):null,to:n[1][aM](cI),text:t}:t[ah](E)?{setDay:a?Number(a[1]):null,to:[],at:t[aM](":")[0][bI](),text:t}:null}(Ot),Pt=(()=>{const e=/day\s*(\d+)/i[b8](String(at.day||""))
if(e)return Number(e[1])
if(w[a$]&&Number.isInteger(w[a$].day))return w[a$].day
const t=/day\s*(\d+)/i[b8](String(w[a$]&&w[a$][aw]||w[a$]||""))
return t?Number(t[1]):null})()
!ut||aO!==at[aK]||jt&&jt.to[bn](e=>V(e,at[ab]))||Me(G+"The ship has no recorded bearing to "+ut+". Use the independent course."),aO===at[aK]&&ap!==at[b5]&&jt&&(null!=jt.setDay&&null!=Pt&&Pt<jt.setDay&&Me(G+"The Log Pose is still recording this island: it sets on Day "+jt.setDay+" (today is Day "+Pt+"). Wait, sail by an Eternal Pose, follow "+Ne+", or sail with guide none."),jt.to[af]||Me(G+"The Log Pose has recorded "+(jt.at||"this island")+", but no course on from there is charted. Use an Eternal Pose or Vivre Card (guide eternal_pose) or "+Ne+a9),jt.to[bn](e=>V(e,at[ab]))||Me(G+"The Log Pose points to "+jt.to[bg](cI)+", not "+at[ab]+". Sail there, use an Eternal Pose, or follow "+Ne+a9))
const Et=function(e){const t=e&&e[aS][aP](e=>bJ===e.kind&&aV===e[aw]),a=t&&t[a8]||[],n=new Set,i=[]
for(const e of a){const t=e.ref&&e.ref[aC]
if(!t||n.has(t[ag]()))continue
n.add(t[ag]())
const a=(e[aS]||[])[aP](e=>aJ===e.kind&&aW===e[aw])
i[ax]({name:t,role:Z(a&&a[aJ])})}return i}(Dt),Rt=(gt[a5]||[])[aj](e=>e&&e[aZ]).map(e=>{const t=e[aZ],a=(n=t)?bZ==typeof n?ee(n[aM]("#")[0]):n[cm]||n.slug||ee(n[am]||""):""
var n
const i=t[al]&&w[ch][aP](e=>e[aR]&&e[aR][al]===t[al]),s=Et[aP](e=>ee(e[aC])===ee(a)||i&&e[aC]===i[aC])
return{key:t,slug:a,label:s&&s[aC]||i&&i[aC]||a,role:e[bw],station:s&&s[bw],row:e}}),At=e=>{const t=Rt[aP](t=>ee(t.slug)===ee(e)||ee(t[aw])===ee(e))
if(t)return t
const a=Et[aP](t=>ee(t[aC])===ee(e))
return{key:e,slug:ee(e),label:e,role:a&&a[bw],row:null}}
let Wt=Rt[aQ]()
if(at[a5]&&at[a5][af]?Wt=at[a5].map(At):Wt[af]||yt[b4][ah](te)||(Wt=Et.map(e=>At(e[aC]))),!at[a5]?.[af]||ce(w))for(const e of _t)Wt[bn](t=>ee(t[aw])===ee(e[aC])||t.key[al]===e[aR][al])||Wt[ax]({...At(e[aC]),key:e[aR],role:"Passenger"})
const Ft=new Set
Wt=Wt[aj](e=>{const t=e.key[al]||e.slug
return!(!t||Ft.has(t)||(Ft.add(t),0))})
const Bt=Wt[aj](e=>bB!==e[bw]),Ut=await game.files("Character").getMany(Bt.map(e=>e.key))
Bt.forEach((e,t)=>{e[aR]=Ut[t]||null}),Wt=Wt[aj](e=>!vt[ah](e[aR]?.[ad]||e.key[al])&&!vt[ah](ee(e[aw])))
const zt=St[af]?" Staying ashore: "+St[bg](b3)+a9:""
Wt[af]||Me("Nobody is aboard the "+gt[am]+" to sail her. Name everyone aboard in aboard.")
const Kt=Wt[af]+(at.extra_mouths||0),Vt=Wt[aj](e=>e[aR]),Gt=Vt.map(e=>({name:e[aR][am],mods:g.map(t=>function(e,t){const a=f[t],n=e.challenge_rolls||[],i=n[aP](e=>e.key===a.skill)
let s=i?.proficiency_bonus||0
const r=n.map(e=>String(e.note||""))[bg](b3)
if(a.specialty){const e=r[aM](b3)[aj](e=>a.specialty[a1](e)).map(e=>Number(/^\+(\d+) /[b8](e)?.[1]||0))
s=Math.max(s,...e)}return s}(e[aR],t))})),Jt=at[b2]||{},Ht=y(Object[bP](g.map(e=>{const t=Object.hasOwn(Jt,e),n=t?Vt[aP](t=>ee(t[aR][am])===ee(Jt[e])):Vt[aP](t=>t.station===f[e][bw])||Vt[aP](t=>!t.station&&((e,t)=>e[aR]&&(e[aR].crew_role||[])[af]?e[aR].crew_role[ah](t):e[bw]===t)(t,f[e][bw]))
return _&&t&&Jt[e]&&!n&&Me(a),[e,n?.[aR][am]||""]})))
1===Vt[af]&&!Object.hasOwn(Jt,aD)&&g.every(e=>!Ht[e])&&(Ht[aD]=Vt[0][aR][am])
const qt=k(Gt,Ht),Yt=gt.facility_bonuses||{},Xt=We(w[a$]),Qt=be||ot&&j?.[a_]&&j[aq]===gt[am]&&(Ct||u[a1](w[bs]?.[aC]))&&null!=Xt&&Ae(j[a2])&&Xt>=j[a2],Zt=Qt?j.rationStart??j[a2]:Xt,ea=Qt&&j[br]||0,ta=(Xt-Zt)/60
if(ot){const e=await Te(game,ar),t=e&&e.turn===game.currentTurn?e.seq+1:1,a=String(game.currentTurn)+" / "+t,n=await async function(e,t,a,n,game,i){const s=[{destination:e[ab],hours:e[au],km:e.km,reference:i[e[ab]]?.[bU],sea:e[b5],guide:e[aK]}],r=(e[bu]||[])[aQ](0,10).map(e=>({...e,destination:Pe(e[ab])}))
for(const e of[b7,bi])Re(t,e)&&r[ax]({destination:e,km:110})
const o=r[aj](e=>!K(e[ab])&&!Re(t,e[ab])).map(e=>e[ab]),l=o[af]?await game.files("Location").getMany(o):[]
for(const u of r){if(u[bk]){const t=u[au]||a&&Math.max(1,Math[bQ](u.km/a))
t>0&&s[af]<5&&s[ax]({destination:aA,drift:u[bk],hours:t,km:u.km,sea:e[b5],guide:e[aK]})
continue}const r=u[ab]
if(!K(r)&&!Re(t,r)&&!l[o.indexOf(r)]||R(r)||V(t,r)||s[bn](e=>V(e[ab],r)))continue
if(ap!==e[b5]&&(aO!==e[aK]||!n?.to[bn](e=>V(e,r))))continue
const c=ye(A(r))
if(ap===e[b5]&&null!=c&&c>8)continue
const d=u.km||i[r]?.km,h=u[au]||a&&Math.max(1,Math[bQ](d/a))
if(h>0&&s[ax]({destination:r,hours:h,km:d,reference:i[r]?.[bU],sea:e[b5],guide:e[aK]}),s[af]>=5)break}return s}(at,ve,bt,jt,game,xt),i={...d,destination:at[ab],hours:at[au],km:at.km,ship:gt[am],plan:!0,stations:Ht},s={id:a,turn:game.currentTurn,time:w[a$],from:Ue(w),port:ve,routes:n,roster:Tt}
return await $e(game,ar,{...s,seq:t,input:i,chooseDestination:je,crew:Gt.map(e=>e[aC])}),await Je(game,a),{waiting:!0,sailing_plan:{...s,ship:gt[am],destination:at[ab],duration:cd+C(at[au]),roles:b(Ht),weather:at[aL],aboard:Kt,selected:je?-1:0,crew:Gt,picks:Ht,bonuses:Yt,food:se(gt).food,water:se(gt).water,...zt?{ashore:zt[bI]()}:{},...Qt?{atSeaHours:ta,paidDays:ea}:{}},tell_them:"Show the Set sail card and stop. Wait for the player before departing."+zt+(zt?St.every(e=>w[ch][bn](t=>t[aC]===e))?" To take one aboard first, run Challenge Shift with go: "+JSON[aY](St)+a9:" Go ashore to them first, or sail without them.":"")}}const aa=e[at[b5]],na=aa+t[at[aL]],ia=ap!==at[b5],sa=[],ra=[],oa=async(e,t,a,n)=>{const i=qt[e],s=f[e],r=v(i,e,Yt,t),o=i[bh]&&(l={$name:i[bh][aC]},w[ch][aP](e=>e[aC][ag]()===l[am][ag]()))
var l
const u=i[bh]?.[aC]||aT,c={reason:s[bw]+" ("+u+(i.cover?", −3":"")+")",against:{value:a,label:"Sea "+a},kind:"check",approach:s.approach}
o&&(c.by=o[aC]),n&&(c.show=n)
const d=await game.roll("1d10"+(h=r,h>=0?"+"+h:String(h)),c)
var h
return{margin:d[cw]-a,total:d[cw],text:s[bw]+bf+u+cb+d[cw]+" vs "+a}},la=await oa(cN,0,na),ua=la[bE]>=0
sa[ax](la[aJ]+(ua?" - sees trouble coming (helm +1)":" - misses it: the crew is SURPRISED by whatever meets the ship this leg")),at.open&&ra[ax]("OUT TO SEA: the sea carries the crew to "+at[ab]+". They learn it only when land is in sight.")
let ca,da=1,ha=at[ab]
if(!ia||bK!==at[aK]&&aI!==at[aK]){const e=await oa(aD,S(at[aK]),na)
ca=x(e[bE],at[aK]),av===ca&&(at.km||at[au]*bt)<=({four_blues:100,paradise:500,new_world:733}[at[b5]]||0)&&(ca=ci),sa[ax](e[aJ]+cr+{fast:"a fine course: the leg is a quarter shorter",on:cx,off:"off course: the leg takes half as long again",lost:"LOST"}[ca])}else ca=av,sa[ax]("Navigator "+(qt[aD][bh]?.[aC]||"unassigned")+": no roll - a compass is useless on the Grand Line and there is no Log Pose. The ship is LOST.")
const pa=_?.[az]?ve:_?.[b9]||re(w[ai]?.[b9])||Ue(w),fa=(await gt[co]()).inside,ma=await Se(game,c),ga=ma?.n>0&&ma[aq][al]===gt[ad]&&ma[b9]===fa?.[ad],wa=await Se(game,bc),ya=be?j[cn]||"":_?.[az]?ve:[!It&&pa,!ga&&fa?.[am],wa][aP](e=>e&&K(e))||(It?wa&&!u[a1](wa)&&wa:pa)||""
if("fast"===ca&&(da*=.75),ci===ca&&(da*=1.5),av===ca){da*=1.25
const e=(await Ce(gt[am],{nearest:6,around:at[ab],within:(at.km||at[au]*bt)/2})).nearest.map(e=>e[ab])
let t=(e[af]?e:at[cu]||[])[aj](e=>!(R(e)||V(e,at[ab])||V(e,Ue(w))||V(e,ya)))
_?.[az]&&t[af]&&(t=(await Ce(gt[am],{pilot:av,destinations:t[aQ](0,11)})).ports),t[af]?(ha=t[Math[bO](Math.random()*t[af])],ra[ax]("Wrong course. Landfall will be at "+ha+". Keep it hidden until land is in sight.")):(ha=null,ra[ax]("WRONG ISLAND: choose another reachable island near this route except Laugh Tale, Nakrowa and Yari. Reveal it at landfall."))}const ba=ha?ha===at[ab]?$t:(await Ce(gt[am],{place:ha}))[cT]:null,ka=!ha||ha===at[ab]&&!at.open?null:at.open?await Ce(gt[am],{place:ha,sea:!0}).then(e=>e[b5]||{name:"the open sea",id:null}):{name:at[ab],id:$t},_a=await oa(bz,ua?1:0,na),va=_a[bE]>=0
va||(da*=1.25),sa[ax](_a[aJ]+(va?" - holds her speed":" - loses way: the leg takes a quarter longer"))
const Sa="storm"===at[aL]||"rough"===at[aL]&&!va,xa={}
let Ta=gt[aX]||"Good"
if(Sa){const e=await oa(bj,0,na)
if(e[bE]>=0)sa[ax](e[aJ]+" - the hull holds")
else if("Poor"===Ta)da*=1.5,sa[ax](e[aJ]+" - already Poor, she is TAKING WATER: the leg takes half as long again and she needs repairs in port")
else{const t=p[Ta]||Ta
sa[ax](e[aJ]+" - the hull suffers: condition "+Ta+" -> "+t),Ta=t,xa[aX]=t}}const $a=Math.max(1,Math[bQ](at[au]*da*2)/2),Ca=rt($a,ta,ea),La=$a>=12,Na=new Map,Ia=e=>(Na.has(e.slug)||Na.set(e.slug,{name:e.row&&ee(e[aw])!==ee(e.slug)?e.slug:e[aw],key:gt[am]+bf+wt,days:0,no_food:0,no_water:0}),Na.get(e.slug)),{food:Ma,water:Da}=se(gt)
let Oa=0
if(qt.cook[bh]&&La&&Ca){const e=await oa("cook",0,aa,aI)
e[bE]>=0?(Oa=Math.ceil(Kt/5),sa[ax](e[aJ]+" - stretches the stores by "+Oa+" Food per ration day")):sa[ax](e[aJ]+" - no saving")}if(qt[cq][bh]&&La){const e=await oa(cq,0,aa,aI)
if(e[bE]>=0){const t=at.hurt?at.hurt.map(ee):null,a=Wt[aj](e=>!t||t[ah](ee(e.slug))||t[ah](ee(e[aw])))
for(const e of a)Ia(e).heal=!0
sa[ax](e[aJ]+" - tends the hurt"+(a[af]?cb+a.map(e=>e[aw])[bg](b3)+" each heal 1 Health Increment if below full":": nobody needed it"))}else sa[ax](e[aJ]+" - no extra healing")}if(qt[bS][bh]&&La){const e=await oa(bS,0,aa,aI)
if(e[bE]>=0){for(const e of Wt)bB!==e[bw]&&(Ia(e).lift=!0)
sa[ax](e[aJ]+" - high spirits: the crew starts the next fight at +1 Valor")}else sa[ax](e[aJ]+" - no lift")}const ja=av===ca?ha:at[ab]
let Pa=null,Ea=null
const Ra=!!at.open||av===ca
if(ia&&ja&&(aO===at[aK]||jt)){const e=F(ja)
if(R(ja))Pa=ja+cb+E,ra[ax](cg+Pa+a9)
else if(e&&P[ah](e[0]))Ea=Ot||cM,ra[ax]("Log Pose: unchanged at "+ja+" ("+Ea+"). A course learned here is sailed by Vivre Card or Eternal Pose"+Ie+"; it is not the Log Pose's bearing.")
else{const t=e?e[1]:1,a=e?e[2]?e[2][aM](bx):[]:jt?jt.to[aj](e=>!V(e,ja)):["the next island"],n=null==Pt?null:Pt+Math[bO]($a/24)
Pa=a[af]?(0===t||null==n?"Set: ":ja+": sets on Day "+(n+t)+", then ")+"points to "+a[bg](cI):ja+cb+(e&&t&&null!=n?"sets on Day "+(n+t)+"; ":"")+E,Pa=Pa[aQ](0,160),ra[ax](cg+Pa+a9+(a[af]?"":" Sail on by Eternal Pose or Vivre Card"+Ie+a9))}}yt.sailed[ax](wt)
for(const e of[...Na.values()][aj](e=>e.days||e.heal||e.lift))yt.todo[ax](e)
yt[b4][ah](te)||yt[b4][ax](te)
let Aa=null
if(Rt[af]!==Wt[af]||Wt[bn]((e,t)=>e!==Rt[t])){const e=Wt[aj](e=>!e.row&&void 0===e[aR])
if(e[af]){const t=await game.files("Character").getMany(e.map(e=>e.key))
e.forEach((e,a)=>{e[aR]=t[a]})}const t=[],a=[]
for(const e of Wt)if(e.row)t[ax](e.row)
else if(e[aR]){const a=g[aP](t=>Ht[t]===e[aR][am])
t[ax]({character:{referenceId:e[aR][ad],slug:e[aR][cm],fileTypeSlug:aZ},role:e[bw]||a&&f[a][bw]||cJ})}else a[ax](e[aw])
xa[a5]=t,Aa=cK+gt[am]+"'s aboard list now names "+t[af]+" people.",a[af]&&(Aa+=" There are "+a[af]+" extra mouths without Character sheets.")}yt[b4]=yt[b4][aj](e=>!ne[a1](e[bI]()))
const Wa=Kt-(xa[a5]||gt[a5]||[])[af]
let Fa
if(Wa>0&&yt[b4][ax]("[nameless aboard: "+Wa+"]"),xa.notes=function(e){const t=e[b4][aQ](),a=e.sailed[aQ](-5),n=e.counted[aQ](-10)
for(;t[af]&&!t[t[af]-1][bI]();)t.pop()
for(const e of a)t[ax]("[sailed: "+e+"]")
for(const e of n)t[ax]("[supplies counted: "+e+"]")
e.short[af]&&t[ax]("[short of rations: "+e.short[bg](b3)+"]")
for(const a of e.todo)t[ax](Q(a))
const i=n[bW](a)
for(const a of e.written[aj](e=>{const t=e[aM](cl)[0]
return i[bn](e=>t.endsWith(bf+e))}))t[ax]("[sheet written: "+a+"]")
return t[bg]("\n")}(yt),_||await gt[cj](xa),Dt&&(_||xa[aX]||Pa&&!Ra)){const e=Dt[aS].map(e=>{if(_?.[az]&&aF===e[aw])return{...e,text:"East Blue · by hand"}
if(_?.[az]&&a7===e[aw])return{...e,text:av===ca?"Adrift":"See the sailing card"}
if(_&&aF===e[aw])return{...e,text:at.open?aA:"Sailing for "+at[ab]}
if(_&&a7===e[aw])return{...e,text:"About "+C($a)}
if(_&&bJ===e.kind&&aV===e[aw]){const t=Wt[aj](e=>e[aR])[aQ](0,12).map(t=>{const a=Object.keys(qt)[aP](e=>qt[e][bh]?.[aC]===t[aR][am]&&!qt[e].cover),n=a&&f[a][bw]||t.station||t[bw]||cJ,i=(e[a8]||[])[aP](e=>e.ref?.[al]===t[aR][ad]||e.ref?.[aC]===t[aR][am]),s=i?.[aS]?.[aP](e=>aW===e[aw])?.[aJ]
return{ref:{name:t[aR][am],slug:t[aR][cm],referenceId:t[aR][ad],fileTypeSlug:aZ},fields:[{kind:aJ,label:aW,text:Z(s)===n?s:n+" — Main Deck"}]}})
return{...e,entries:t}}return oe(e)?(Pa&&!Ra&&(e=ge(e,gt,bA,Pa)),xa[aX]?((e,t,a)=>{const n=me({fields:[e]},t,bp)||"",i=/\b(Excellent|Good|Fair|Poor|Unknown)\b/
return ge(e,t,bp,i[a1](n)?n[ao](i,a):(a+bf+n)[bI]()[aQ](0,160))})(e,gt,Ta):e):e})
_?Fa=e[aj](e=>oe(e)||[aV,aF,a7][ah](e[aw])):await pe(game,Dt,e,gt)}const Ba=[]
Ma<2*Kt&&Ba[ax]("Food "+Ma+bF),Da<2*Kt&&Ba[ax]("Water "+Da+bF),ra[ax]("At landfall keep "+gt[am]+" as the ride and set place to "+(ha?ba||ha:"the island chosen")+a9)
const Ua=[...Na.values()][aj](e=>e.days||e.heal||e.lift),za=We(at.day)??We(w[a$]),Ka=null==Pt||null==za?null:Pt+Math[bO]((za%1440+60*$a)/1440),Va=ae(gt[am],ha,Ka)
_||await xe(game,a6,Va),ra.unshift("The leg takes "+C($a)+($a!==at[au]?" instead of "+C(at[au]):"")+". Advance only time played, up to 24 hours or the time remaining. "+Xe+" after each stretch. Wait for landfall before going ashore."),Ba[af]&&ra[ax]("Low stores: "+Ba[bg](b3)+a9),ua||ra[ax]("Surprised: if a ship, a sea beast or a hazard meets the crew this leg, the other side acts first (an Ambush Round)."),xa[aX]&&ra[ax](cK+gt[am]+" is now "+Ta+a9),Aa&&ra[ax](Aa),zt&&ra[ax](zt[bI]()),ft&&ra[ax]("Sailed by "+ft+a9)
let Ga=null
const Ja=av===ca?ha||"the island chosen for this leg":at[ab]
{let e=0,t=null
try{const a=Wt[aj](e=>bB!==e[bw]),n=a[aj](e=>!e[aR])
if(n[af]){const e=await game.files("Character").getMany(n.map(e=>e.row?e.row[aZ]:e.key))
n.forEach((t,a)=>{t[aR]=e[a]||null})}const i=a.map(e=>e[aR])[aj](Boolean)
for(const a of i)a&&(a.bounty||0)>e&&(e=a.bounty,t=a[am])}catch(t){e=0}const a=s[aP](([t])=>e>=t)
if(a){const n=await game.roll("1d6",{reason:"Pursuers on "+t+"'s "+Math[bQ](e/1e6)+"M bounty (they come on "+a[1]+cy});(null!=n[cw]?n[cw]:n.value)<=a[1]&&(Ga={bounty:t+" ("+e.toLocaleString("en-US")+" Beri)",who:a[2],lead:r[Math[bO](Math.random()*r[af])],at:Ja},ra[ax]("Pursuers: "+a[2]+" reach "+Ja+cD+t+"'s trail, led by "+Ga.lead+". Field them from existing Characters or Monster templates. They arrive during the stay, not at the dock."))}}let Ha,qa=null,Ya=null
try{const e=(w[bb]||[])[aP](e=>"Next canon event"===e[aC]),t=e&&e[aS][aP](e=>"list"===e.kind&&"Dangers"===e[aw]),a=(t&&t.items||[]).map(e=>String(e[aJ]||"")[aM](bx))[aj](e=>e[af]>=7).map(e=>{const[t,a,n,i,s]=e
return{id:t,scale:a,where:n[aM]("+").map(e=>e[ao](/-/g,bf)),slugs:n[aM]("+"),until:i,chance:Number(s)||0,meet:e[aQ](e[af]>=8?7:6)[bg](bx)}})[aj](e=>"faction"===e.until||null==Ka||Number(e.until)>=Ka),n=e=>!(av===ca&&!ha)&&e.where[bn](e=>V(Ja,e)),i=be||!It&&u[a1](pa)?"":ya||(It?"":pa),s=e=>e.where[bn](e=>V(Ja,e))&&e.where[bn](e=>V(i,e))&&!V(Ja,i),r=a[aP](e=>"island"===e[cz]&&n(e))
if(r){if(Ya=[r.id,r[cz],r.slugs[bg]("+")][bg](bx),qa={at:Ja,meet:r.meet,how:a0},ra[ax]("Canon danger at "+Ja+cb+r.meet+". It is there for this stay: put it in a scene."),!_)try{const a=t.items.map(e=>{const t=String(e[aJ]||"")[aM](bx)
t[0]===r.id&&t[af]>=7&&(t[5]="1")
const a=t[bg](bx)
return{...e,text:a[af]>160?a[aQ](0,159)+"…":a}}),{name:n,...i}=e
await game.currentState.update({trackers:{"Next canon event":{...i,fields:e[aS].map(e=>e===t?{...e,items:a}:e)}}})}catch(e){}}else{const e=a[aj](e=>"route"===e[cz]&&s(e)||b5===e[cz]&&e.where[ah](at[b5])).sort((e,t)=>t[cA]-e[cA])[0]
if(e&&e[cA]>0){const t=await game.roll("1d6",{reason:"Canon danger in these waters (it comes on "+e[cA]+cy}),a=null!=t[cw]?t[cw]:t.value
Ha=a,a<=e[cA]&&(Ya=[e.id,e[cz],e.slugs[bg]("+")][bg](bx),qa={at:Ja,meet:e.meet,how:b5===e[cz]?"at sea":"on the route"},ra[ax]("Canon danger: "+e.meet+". It finds the crew "+(b5===e[cz]?"during this leg or on landfall at ":"near ")+Ja+a9))}}qa&&Ga&&ra[ax]("The pursuers and the canon danger meet the crew in the same scene.")}catch(e){qa=null}const Xa=!_&&Ua[af]?await Le({ship:gt[am],elapsedDays:[],ms:Math.max(1,2e3-(Date.now()-m))}):{}
Xa.crew?.[af]&&ra[ax]("Sheets: "+Xa.crew[bg]("; ")+a9)
const Qa=Ra?null:Re(pa,ha),Za=Math.max(0,Kt-Oa)*Ca,en=Kt*Ca
!fa||ga&&ma.no||await xe(game,c,{ship:{slug:gt[cm],referenceId:gt[ad],fileTypeSlug:aq},from:fa[ad],n:ga?1:0})
const tn=_?.[az]?{id:_.id,autoLeg:mt?wt:null,player:_e[ad],deck:Lt||gt[am],watch:0,span:Math[bQ](60*$a),along:0,out:0,clock:We(w[a$]),lost:av===ca,pursuit:Ga,dangerKey:Ya,island:a0===qa?.how?qa:null,danger:qa&&a0!==qa.how?qa.meet:null}:null,an={...tn?{manual:tn}:{danger:qa,dangerKey:Ya,pursuit:Ga},ship:gt[am],vesselId:gt[ad],from:pa,port:ya,destination:at[ab],landfall:ha,landfallId:ba,hours:$a,start:Xt,turn:game.currentTurn,points:Qa,pin:null,day:null,started:!!it||!!be,berth:fa?.[ad]||null,rationDays:ea,...be?{rationStart:Zt}:{},cook:Oa,training:at[aN]?{...at[aN],sea:at[b5]}:null,...Ra?{unseen:{log:Pa}}:{},...ka?{goal:ka}:{},..._?{departure:{shipChanges:xa,stations:Fa,onDeck:It}}:{}}
if(tn||(an.rolls=sa.map(lt),Ha&&(an.seaRoll=Ha)),await tt(an,Lt),await $e(game,De,an),await xe(game,bV,null),await xe(game,"Voyage underway",gt[am]),_){await $e(game,ar,null),await Je(game,"Starting "+_.id)
const e=_e[ay]||{}
await I(_e,e,(e[aH]||[])[aj](e=>e!==_.mark))}const nn=_&&!be?Ge(ya):null,sn=(nn?"Send next_call first with only its named inputs. Once clear, resume the voyage. ":"")+Nt
return tn?{manual:!0,aboard:Kt,stations:sa,surprised:!ua,...tn[av]?{}:{hours:$a},next_call:nn,tell_them:o(_e)+"Steer by hand. "+sn+" Sail keeps time."+(tn[av]?" Lost. Keep landfall hidden.":"")+zt}:{pursuit:Ga,danger:qa,run_again:Xa[bN]||null,next_call:nn,leg:wt,difficulty:na+" ("+at[b5][ao]("_",bf)+("calm"!==at[aL]?b3+at[aL]:"")+")",stations:sa,course:{fast:"ahead of time",on:cx,off:"off course",lost:"wrong island"}[ca],landfall:ha,landfall_id:ba,travel_to:ka?ka.id||ka[aC]:ba||ha||null,directions:ft,log_pose:Pa||(Ea?"Unchanged: "+Ea:null),hours:$a,surprised:!ua,condition:Ta,aboard:Kt,fast_stores:_?{food:Za,water:en,short:Ma<Za||Da<en}:null,rations:"Stores are charged as time passes.",tell_them:_?o(_e)+sn+(Ra?" Keep landfall hidden until land is in sight.":"")+zt:(/^the /i[a1](gt[am])?"":cK)+gt[am]+" sails for "+at[ab]+". "+ra[bg](bf)}}
