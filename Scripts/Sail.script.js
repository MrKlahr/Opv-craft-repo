// $craft {"referenceId":"27e0038f-796d-5a25-91c3-10f5ff6f3812","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="destination",ac="landfall",ad="length",af="$referenceId",ag="toLowerCase",ah="includes",ai="travel",aj="filter",ak="tell_them",al="replace",am="referenceId",ao="$name",ap="four_blues",aq="Sail plan",ar="hours",au="lost",av="ship",aw="label",ax="push",ay="manual",az="Out to sea",aA="departure",aB="name",aC="navigator",aD="scene_state",aE="rounded-2xl border border-amber-400/50 p-3",aF="Course & Destination",aG="card_marks",aH="startsWith",aI="none",aJ="text",aK="guide",aL="weather",aM="split",aN="training",aO="log_pose",aP="find",aQ="slice",aR="file",aS="fields",aT="Unassigned",aU="Crew & Stations",aV="Role & Station",aW="condition",aX="character",aY="time",aZ="started",a$="on the island",a_="test",a0="start",a1="sailing_plan",a2="routes",a3="aboard",a4="Landfall due",a5="Voyage & ETA",a6="entries",a7=" ",a8=".",a9="trackers",bb="Known place",bc="join",bd="member",bf="Shell Town",bg="shipwright",bh="drift",bi="font-serif font-bold",bj="stopped",bk="some",bl="local_guide",bm="Condition",bn="secondary",bo="rationDays",bp="place",bq="courses",br="location",bs="role",bu="|",bv="helmsman",bw="Log Pose",bx="Prisoner",bz="trim",bA="stringify",bB="sail:",bC="points",bD="margin",bE=" (under 2 days)",bF="fileTypeSlug",bG="LIMIT_EXCEEDED",bH="records",bI="compass",bJ="#f1e6cf",bK="text-sm",bL="run_again",bM="floor",bN="fromEntries",bO="round",bP="musician",bQ="passage",bR="reference",bS="Pending berth",bT=" · ",bU="eternal_pose",bV="string",bW="roster",bX="Button",bY="status",bZ="cast_off",b$="Valor combat",b_=", ",b0="other",b1="input",b2="landfallId",b3="Goa Kingdom",b4="exec",b5="from",b6=": ",b7="panel",b8="Estimated ",b9="confirmed_course",cb="Log Pose: ",cc="concat",cd="people",cf="off",cg="normalize",ch="update",ci="dressrosa",cj=" | ",ck="$slug",cl="port",cm="relations",cn="goal",co="doctor",cp=" - ",cq="Where now",cr="nearby",cs="new_world",cu="total",cv="on course",cw=" or less)",cx="scale",cy="chance",cz="fish-man",cA="sea",cB="Set sail",cC=" on ",cD="Cast off",cE="Forecast",cF="passage:",cG="paradise",cH=" or ",cI="Deckhand",cJ="The ",cK="On Ship",cL="Not set",cM="lookout",cN="#14282a",cO="#f2cd7a",cP="options",cQ="default",cR="progress",cS="place_id",cT="stations"
const e={four_blues:6,paradise:8,new_world:10},t={calm:0,rough:2,storm:4},a="The crew has changed. Ask for a new Set sail card.",n=" Sail with plan true",i="The crew has changed. Run"+n+".",r=[[3e8,4,"a Vice Admiral's task force, or hunters of a Warlord's class"],[1e8,3,"a Marine Rear Admiral's squadron, or a famous bounty-hunter crew"],[5e7,2,"a Marine captain's warship, or a bounty-hunter crew"],[1e7,1,"bounty hunters working alone"]],s=["a wanted poster recognised at the last port","a Den Den Mushi report from a ship that passed them","a dock hand who sold their heading","the paper's story of their last fight","a Marine lookout who logged their sails","an informant paid in the last town"],o=e=>e?.[ao]?e[ao]+" is the player. Omit every **"+e[ao]+"** line. Only NPCs may speak. ":"",l=e=>Math[bM]((e+24-12)/24),u=/^(the )?((east|west|north|south) blue|(grand line|new world|paradise)\b.*|florian triangle|.*\b(sea|ocean|belt|current|waters))$/i,c="Leaves port",d=["Sea","Battle Map","Ship"]
async function h(game,e,t,a){if(!e||br!==e[bF])return!1
if(a[bk](e=>e&&L(e)===L(t)))return!0
try{const t=await game.files("Location").get(e)
return!!t&&!d[ah](t.type)}catch(e){if(e&&bG===e.code)throw e
return!1}}const p={Excellent:"Good",Good:"Fair",Fair:"Poor",Poor:"Poor"},f={navigator:{role:"Navigator",skill:"knowledge",specialty:/navigat|weather/i,approach:"know"},helmsman:{role:"Helmsman",skill:"athletic",specialty:/helm|sailing|seamanship/i,approach:"agility"},lookout:{role:"Lookout",skill:"observation",specialty:null,approach:"notice",bonus:"observation"},shipwright:{role:"Shipwright",skill:"engineering",specialty:/shipwright|carpent/i,approach:"tinker",bonus:"damage_control"},cook:{role:"Cook",skill:"knowledge",specialty:/cook/i,approach:"wild"},doctor:{role:"Doctor",skill:"healing",specialty:null,approach:"tend",bonus:"healing"},musician:{role:"Musician",skill:"empathy",specialty:/music|perform|sing/i,approach:"perform"}},m=["cook","doctor","musician"],g=["navigator","helmsman","lookout","shipwright",...m],w=e=>new Set(e[cd][aj](e=>e.isPlayer).map(e=>ee(e[aB]))[cc]((e[a9][aP](e=>"Party"===e[aB])?.[aS]||[])[aj](e=>"Player faction"!==e[aw]).flatMap(e=>(e[a6]||[]).map(e=>ee(e.ref?.[aB])))[aj](Boolean)))
function y(e,t,a){const n={...e},i=new Set
t&&(n[t]=a,a&&i.add(ee(a)))
for(const e of g){const a=ee(n[e])
a&&e!==t&&(i.has(a)?n[e]="":i.add(a))}return n}const b=e=>g.map(t=>f[t][bs]+bT+(e[t]||aT))
function k(e,t){return Object[bN](g.map((a,n)=>{const i=e[aP](e=>e[aB]===t[a])
return[a,{member:i,cover:!i,proficiency:i?.mods[n]||0}]}))}const _=(e,t)=>t[f[e].bonus]||0,v=(e,t,a,n=0)=>e.proficiency+(e.cover?-3:0)+_(t,a)+n,S=e=>[bU,bl][ah](e)?2:aI===e?-2:0,x=(e,t)=>e>=5?"fast":e>=0?"on":e>=-4||[bU,bl][ah](t)?cf:au,T=e=>Math[bO](100*e)+"%",$=e=>(e>=0?"+":"")+e
function C(e){const t=Math[bO](2*e)/2
return t<48?t+" hours":Math[bO](t/24*10)/10+" days ("+t+" hours)"}function L(e){return String(e||"")[ag]()[cg]("NFD")[al](/[\u0300-\u036f'’"]/g,"")[al](/[^\p{L}\p{M}\p{N}]+/gu,"-")[al](/^-+|-+$/g,"")}const M="End the reply at the sailing card.",N=(e,t,a)=>e[ch]({scene_state:{...t,card_marks:a}}),I=game=>game.playerCharacter(),D=game=>game.currentState.get(),O=(game,e)=>game.files("Ship").get(e),j=[["reverse mountain",0,"Whisky Peak"],["twin capes",0,"Whisky Peak"],["whisky peak",1,"Little Garden"],["little garden",365,"Drum Island"],["drum",2,"Alabasta"],["alabasta",3,"Jaya"],["nanohana",3,"Jaya"],["alubarna",3,"Jaya"],["rainbase",3,"Jaya"],["yuba",3,"Jaya"],["jaya",1,"Skypiea"],["mock town",1,"Skypiea"],["skypiea",2,"Long Ring Long Land"],["angel island",2,"Long Ring Long Land"],["upper yard",2,"Long Ring Long Land"],["long ring",2,"Water 7"],["water 7",7,"Thriller Bark"],["thriller bark",1,"Sabaody Archipelago"],["sabaody",0,"Fish-Man Island"],["fish-man island",0,"Raijin Island|Risky Red Island|Mystoria Island"],["raijin island",null,null],["risky red island",null,null],["mystoria island",null,null],["punk hazard",1,"Dressrosa"],["dressrosa",2,null],["zou",null,null],["whole cake",2,"Wano Country"],["wano",3,"Egghead|Elbaf"]],P=["zou"],E="onward course not charted"
function R(e){const t=L(e)
return["laugh-tale","raftel","the-final-island"][ah](t)?"Laugh Tale":"nakrowa"===t?"Nakrowa":"yari"===t?"Yari":null}const A=e=>{if(null!=ye(e))return String(e||"")
const t=L(e),a=z(e)
return a&&a!==t?a[al](/-/g,a7):String(e||"")},F=e=>A(e)[ag]()[al]("cactus island","whisky peak")[al](/dress[\s-]*rosa/g,ci)[al](/fish[\s-]*man/g,cz),W=e=>{const t=F(e)
return j[aP](([e])=>t[ah](e))||null}
let U={}
async function B(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b4](String(e&&e.content||""))
return U=t?JSON.parse(t[1]):{},U}const z=e=>{const t=(e=>String(e??"")[ag]()[cg]("NFD")[al](/[\u0300-\u036f'’"]/g,"")[al](/[^\p{L}\p{M}\p{N}]+/gu,"-")[al](/^-|-$/g,""))(e)
return U[t]||t},K=e=>null!=ye(e)||!!W(e)||Object.values(U)[ah](z(e))
function V(e,t){if(z(e)&&z(e)===z(t))return!0
const a=W(e),n=W(t)
if(a||n)return!!a&&!!n&&a[0]===n[0]
const i=L(F(e)),r=L(F(t))
return!!i&&i===r}const G="Nothing was changed. ",H=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],J=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,q="Sheets due"
function Y(e){const t=/day\s*(\d+)/i[b4](String(e||""))
return t?"Day "+Number(t[1]):String(e||"")[bz]()}function X(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const a of String(e||"")[aM]("\n")){const e=a[bz]()
let n=/^\[sailed: (.*)\]$/[b4](e)
n?t.sailed[ax](n[1]):(n=/^\[supplies counted: (.*)\]$/[b4](e),n?t.counted[ax](Y(n[1])):(n=/^\[short of rations: (.*)\]$/[b4](e),n?t.short=n[1][aM](",").map(e=>e[bz]())[aj](Boolean):(n=/^\[sheet written: (.*)\]$/[b4](e),n?t.written[ax](n[1]):(n=J[b4](e),n?t.todo[ax]({key:n[1],name:n[2],days:Number(n[3]),no_food:Number(n[4]),no_water:Number(n[5]),heal:"1"===n[6],lift:"1"===n[7]}):t[b0][ax](a)))))}return t}const Q=e=>"[sheet to write: "+e.key+cj+e[aB]+cj+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bc](",")+"]"
function Z(e){const t=String(e||"")[aM](/\s[—–-]\s/)[0][bz]()[ag]()
return t&&(H[aP](e=>e[ag]()===t)||H[aP](e=>e[ag]()[aM](" / ")[ah](t)))||null}const ee=e=>String(e||"")[ag]()[al](/['’"]/g,"")[al](/[^\p{L}\p{M}\p{N}]+/gu,"-")[al](/^-|-$/g,""),te="[aboard manifest reconciled]",ae=(e,t,a)=>e+bu+(t||"")+bu+(a??""),ne=/^\[nameless aboard: (\d+)\]$/,ie={food:"Food",water:"Water",ammo:"Cannon Ammo"},re=e=>{const t=e?.supplies||{},a={}
for(const e in ie)a[e]=Math.max(0,Math[bM](t[e]||0))
return a},se=e=>{const t=String(e||"")[bz](),a=/#[0-9a-f]{6,}$/i[a_](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a_](t)?e:a||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a_](t)?t[al](/#[0-9a-f]+$/i,"")[aM]("-")[aj](Boolean).map(e=>e[0].toUpperCase()+e[aQ](1))[bc](a7):e},oe=e=>bH===e.kind&&"Vessel"===e[aw],le=e=>e[a9][aP](e=>cK===e[aB]),ue=e=>e?.[aS]?.[aP](oe)?.[a6]||[],ce=e=>[av,"ship-compartment"][ah](e[bp]?.[aR]?.[bF]),de=(e,t)=>{const a=ue(e)
return a[aP](e=>e.ref?.[am]===t[af])||a[aP](e=>!e.ref?.[am]&&[t[ao],t[ck]][bk](t=>String(t)[ag]()===String(e.ref?.[aB])[ag]()))},he=(e,t)=>e.map(e=>{const a=oe(e)&&(de({fields:[e]},t)||{fields:[{kind:aJ,label:bm,text:t[aW]||"Unknown"}]})
return a?{...e,entries:[{fields:[],...a,ref:a.ref?.[aB]?a.ref:{fileTypeSlug:av,name:t[ao],referenceId:t[af]}}]}:e}),pe=(game,e,t,a)=>{const{name:n,...i}=e
return de(e,a)&&game.currentState.update({trackers:{"On Ship":{...i,fields:he(t,a)}}})},fe=(e,t)=>{const a=le(e)
return!a||!de(a,t)&&ue(a)[bk](e=>e.ref?.[aB])?null:a},me=(e,t,a)=>de(e,t)?.[aS]?.[aP](e=>e[aw]===a)?.[aJ],ge=(e,t,a,n)=>{const i=de({fields:[e]},t),r=(e=[],t)=>e[bk](e=>e[aw]===a)?e:[...e,t]
return{...e,each:r(e.each,{kind:aJ,label:a,text:cL}),entries:(e[a6]||[]).map(e=>e!==i?e:{...e,fields:r(e[aS],{kind:aJ,label:a}).map(e=>e[aw]===a?{...e,text:n}:e)})}},we=[["shells town",1],["shell town",1],["orange town",3],["syrup",4],["baratie",5],["arlong",7],["conomi",7],["cocoyasi",7],["loguetown",8],["reverse mountain",9],["twin capes",9],["whisky peak",9],["cactus island",9],["little garden",10],["drum",11],["alabasta",12],["alubarna",12],["nanohana",12],["rainbase",12],["jaya",13],["mock town",13],["skypiea",14],["angel island",14],["upper yard",14],["long ring",15],["water 7",15],["enies lobby",16],["thriller bark",17],["sabaody",18],["amazon lily",19],["impel down",19],["marineford",19],["fish-man island",19],["raijin island",20],["risky red island",20],["mystoria island",20],["punk hazard",20],["dressrosa",20],["zou",20],["whole cake",20],["wano",20],["egghead",20],["elbaf",20]],ye=e=>{const t=(e=>String(e||"")[ag]()[al](/dress[\s-]*rosa/g,ci)[al](/fish[\s-]*man/g,cz))(e),a=we[aP](([e])=>t[ah](e))
return a?a[1]:null},be="Script Memory",ke=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),_e=async(game,e,t)=>{const a=await ke(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bA](n))}
async function ve(game,e,t,a){const n=await ke(game,!0),i={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in i))return
delete i[t]}else i[t]=a
await n[ch]({[e]:i})}const Se=(game,e)=>_e(game,"marks",e),xe=(game,e,t)=>ve(game,"marks",e,t),Te=(game,e)=>_e(game,"jobs",e),$e=(game,e,t)=>ve(game,"jobs",e,t),Ce=(e,t)=>scripts.sailPlan({by:"sail",ship:e,...t}),Le=({ship:e,extra_mouths:t,day:a,ms:n,elapsedDays:i,cook:r,stopOnShortage:s,crew:o})=>Ce(e||"",{at_sea:{extra_mouths:t,day:a,ms:n,elapsedDays:i,cook:r,stopOnShortage:s,crew:o}}),Me="someone who knows the way (guide local_guide)",Ne=" (guide eternal_pose) or with a guide (guide local_guide)",Ie=e=>{throw new Error(e)},De="Sail voyage",Oe="Sail confirmation",je=[[.77,.35],[.774,.362],[.769,.378],[.765,.401],[.76,.419]],Pe=e=>/^shells? town$/i[a_](se(e))?bf:se(e)
async function Ee(game,e,t){const a=await(async(game,e)=>{const t=await(async(game,e)=>{const t=e[bp]?.[aR]
return ce(e)?av===t[bF]?t:(await game.files("Ship Compartment").get(t))?.ship:null})(game,e),a=t&&await game.files("Ship").get(t)
return a?.[ao]||""})(game,e)
return a?t&&a!==t?"":Pe(await Se(game,bb)):Pe(Be(e))}function Re(e,t){const a=e=>/^(?:dawn island|goa kingdom)$/i[a_](String(e)),n=e=>/^shells? town$/i[a_](String(e))
return a(e)&&n(t)?je:n(e)&&a(t)?[...je].reverse():null}const Ae=e=>Number.isSafeInteger(e)&&e>=0
function Fe(e){const t=e?.[aw]??e,a=bV==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b4](t)
if(!a)return null
let n=+a[2]
if(a[4]?!n||n>12:n>23)return null
a[4]&&(n=n%12+("pm"===a[4][ag]()?12:0))
const i=60*(24*+a[1]+n)+ +a[3]
return Ae(i)?i:null}const We="(sea|ocean|water|waters)",Ue="^(straight |head |heading |sail |sailing )?(out )?(to|into|onto"
function Be(e){return e[bp]?e[bp][aB]:e[ai]?e[ai][b5]:null}const ze=async(game,e,t)=>t[b5]===Be(e)||!e[ai]&&!!t[cl]&&t[cl]===await Ee(game,e,t[av]||t[b1][av]),Ke=e=>e[a9][aP](e=>"Sail confirmation"===e[aB]),Ve=e=>Ke(e)?.[aS][0]?.[aJ],Ge=e=>"Run Next Canon Event with leaving true"+(e?" and island "+e:"")+a8,He=(game,e)=>game.currentState.update({trackers:{[Oe]:e?{hidden:!0,lasts:"game",fields:[{kind:aJ,label:"Plan",text:e}]}:null}}),Je=(e,t)=>(e?.[aD]?.[aG]||[])[aP](e=>e[aH](bB+t+bu))
async function qe(game){const e=await Se(game,c)
if(!e||e.n>3||e.turn!==game.currentTurn)return!1
try{const t=await O(game,e[av]),a=t&&(await t[cm]()).inside
a&&a[af]===e[b5]&&await t.unlink(a)}catch(t){return await xe(game,c,{...e,n:4,no:1}),!1}return await xe(game,c,null),!0}const Ye="Run Sail with progress true",Xe=Ye+" again to finish the ",Qe="The ship's record has left her old port. Go on with the scene.",Ze=Ye+" again. It takes the ship's record out of her old port."
async function et(e,t){const a=!(!e.unseen&&!e[cn]),n=e[ay]?.[au]||e[cn]&&e[cn][aB]!==e[ab],i=await Ce(e[av],{origin:e[cl]||e[b5]!==e[av]&&e[b5]||"?",place:n?az:e[ab]})
e.chart=i.chart||{id:t||e[av],name:e[av],deck:!0},(a||n)&&(e[bC]=e.day=e.anchor=null,e[ay]&&(e[ay].at=null)),i.pin&&(e.pin=i.pin,e[bC]=e.anchor=null),e[bC]||(e[bC]=i[bC]||null),!e[bC]&&i[a0]&&(e.anchor=i[a0])}function tt(a,n){const{crew:i,picks:r,weather:s,bonuses:o}=a,l=k(i,y(r)),u=e[n[cA]],c=u+t[s],d=(e,t=0,a=c)=>((e,t)=>Math.min(1,Math.max(0,(11+e-t)/10)))(v(l[e],e,o,t),a),h=ap!==n[cA]&&[bI,aI][ah](n[aK]),p=Array[b5]({length:10},(e,t)=>h?au:x(t+1+v(l[aC],aC,o,S(n[aK]))-c,n[aK])),w=p[aj](e=>au!==e)[ad]/10,b=d(cM),C=b*d(bv,1)+(1-b)*d(bv),L="storm"===s?1-d(bg):"rough"===s?(1-C)*(1-d(bg)):0,M={navigator:T(w)+" intended port · "+T(p[aj](e=>cf===e)[ad]/10)+" delayed",helmsman:T(C)+" keeps speed · +25% time on a miss",lookout:T(1-b)+" surprise if trouble appears · +1 to helm if spotted",shipwright:T(L)+" risk of hull strain",cook:T(d("cook",0,u))+" chance to stretch food",doctor:T(d(co,0,u))+" chance to tend injuries",musician:T(d(bP,0,u))+" chance of +1 Valor next fight"}
return g.map(e=>{const t=l[e],a=aC===e?S(n[aK]):0,i=_(e,o)
if(!t[bd]&&m[ah](e))return f[e][bs]+" · Unassigned"
const r=[$(t.proficiency)+" proficiency",t.cover&&"−3 unassigned",i&&$(i)+" ship",a&&$(a)+" guidance"][aj](Boolean)[bc](bT)
return f[e][bs]+bT+r+cj+M[e]})}const at=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),nt=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),it=(e,t)=>ap===t?.[cA]&&!t[bh]&&null!=Fe(e[aY])&&!!Re(e[cl],t[ab]),rt=(e,t=0,a=0)=>Math.max(0,l(e+t)-a),st={Lookout:["keeps a sharp watch","keeps a poor watch"],Navigator:["on course","off course"],Helmsman:["holds her speed","loses time"],Shipwright:["the hull holds","the hull suffers"],Cook:["stretches the food","no food saved"],Doctor:["tends the hurt","no extra healing"],Musician:["high spirits","no lift"]},ot=e=>{const[t,...a]=e[aM](cp),n=/misses it|off course|LOST|useless|loses way|suffers|TAKING WATER|^no /[a_](a[bc](cp))
return{roll:t,failed:n,text:(n?"Failed":"Passed")+b6+(st[/^\w+/[b4](t)?.[0]]?.[+n]||a[bc](cp))}}
async function lt(game,e,t){const n=await D(game);(!e||e.accepted||Ve(n)!==e.id||e[aY]!==n[aY]||!await ze(game,n,e)||n[ai]||t&&e[cl]!==await Ee(game,n,e[av]))&&Ie("This course has changed. Ask for the current sailing card.")
const i=await I(game)
i&&w(n).has(ee(i[ao]))||Ie("Only a Party player can choose.")
const{roster:r}=await Ce(e[av])
return r!==e[bW]&&Ie(a),i}async function ut(game,e,t,a,n){const i=t[aD]||{}
return await N(t,i,(i[aG]||[])[aj](e=>!e[aH](bB+a.id+bu))),Ve(e)===a.id&&await He(game),await $e(game,aq,null),{waiting:!0,tell_them:n}}export default defineScript({visibility:"player",description:"Run with plan true to open the route card, even without a port. After a card press, follow Do First's step.",beforeNarrationTrigger:"The crew plots a leg, pushes off, asks to set sail or continues at sea.",afterNarrationTrigger:"When the crew is sailing quietly aboard their ship at sea, run with watch_card true.",input:{watch_card:{type:"boolean",optional:true,description:"Reopen the next quiet watch without advancing."},restock:{type:"object",optional:true,description:"Food and water fished, hunted or plundered, with its source.",properties:{food:{type:"integer",optional:true,minimum:0,maximum:100},water:{type:"integer",optional:true,minimum:0,maximum:100},source:{type:"string"}}},plan:{type:"boolean",optional:true,description:"True to open the route card."},cast_off:{type:"boolean",optional:true,description:"After Set sail. Pass this alone."},resolved:{type:"boolean",optional:true,description:"With progress after a paused watch's encounter or shortage is settled."},departed:{type:"string",optional:true,description:"With progress to repair a missing or invalid start. Use Day N, HH:MM."},progress:{type:"boolean",optional:true,description:"Plays the time passed."},ship:{type:"string",optional:true,description:"Defaults to the current vessel."},leg:{type:"string",optional:true,description:"The leg's own name. Leave out."},destination:{type:"string",optional:true,description:"Port the player named. Omit for nearby choices."},courses:{type:"array",optional:true,description:"Other reachable ports.",items:{type:"object",properties:{destination:{type:"string"},km:{type:"number",optional:true,minimum:1},hours:{type:"number",optional:true,minimum:1}}}},km:{type:"number",optional:true,minimum:1,description:"If the chart has none."},hours:{type:"number",optional:true,minimum:1,description:"Calm voyage time instead of km."},sea:{type:"string",optional:true,enum:["four_blues","paradise","new_world"],description:"Leave out."},weather:{type:"string",enum:["calm","rough","storm"],default:"calm",description:"The sea today."},guide:{type:"string",optional:true,enum:["compass","log_pose","eternal_pose","local_guide","none"],description:"eternal_pose includes Vivre Cards."},confirmed_course:{type:"object",optional:true,description:"Established evidence for Laugh Tale, Nakrowa or Yari.",properties:{source:{type:"string",description:"How the crew confirmed the bearings."},readings:{type:"array",optional:true,items:{type:"string"},description:"Sources of all four deciphered Road Poneglyph readings."},nakrowa_established:{type:"boolean",optional:true,description:"Established in play."},yari_approach:{type:"string",optional:true,enum:["Paradise","South-East Calm Belt","South Blue"]},belt_passage:{type:"string",optional:true,description:"How the vessel crosses the Calm Belt."}}},training:{type:"object",optional:true,description:"Train Tier 1→2 for 3 days with a Tier 2+ mentor aboard, once per mentor per sea.",properties:{trainee:{type:"string"},mentor:{type:"string"},source:{type:"string",description:"The Source Kit's name."}}},nearby:{type:"array",optional:true,items:{type:"string"},description:"Nearby Location names for a missed landfall."},stations:{type:"object",optional:true,description:"Names aboard, one role each.",properties:{navigator:{type:"string",optional:true},helmsman:{type:"string",optional:true},lookout:{type:"string",optional:true},shipwright:{type:"string",optional:true},cook:{type:"string",optional:true},doctor:{type:"string",optional:true},musician:{type:"string",optional:true}}},aboard:{type:"array",optional:true,items:{type:"string"},description:"Named manifest including prisoners."},extra_mouths:{type:"integer",optional:true,minimum:0,description:"Aboard without a Character file."},day:{type:"string",optional:true,description:"Defaults to the game clock."},ms:{type:"integer",optional:true,minimum:100,description:"Leave out."},dock:{type:"string",optional:true,description:"Leave out."},hurt:{type:"array",optional:true,items:{type:"string"},description:"Doctor's patients; defaults to all."}},card(e){const t=e.helm||e[bQ]
return t?function(e){return nt({bgColor:cN,className:aE},[at(e[av],cO,bi),...e.image?[nt({bgImage:e.image,bgImageFit:"contain",className:"w-full h-52"})]:[],...e.meter?[{type:"Meter",props:e.meter}]:[],...(e.rolls||[]).map(e=>nt({gap:aI},[at(e.roll,bJ,bK),at(e[aJ],e.failed?"#f0a08a":"#a9d8b0","text-xs")])),...e.note?[at(e.note,bJ,bK)]:[],...e[cP].map(({heading:t,label:a,turn:n,update:i})=>({type:bX,props:{label:a,turn:n||"Continue the sea journey by hand. "+a,variant:!1===i?cQ:bn},on:{press:t?{action:"steer",params:{heading:t,key:e.key}}:{action:"sailOn",params:{update:i}}}}))])}(t):e[a1]?function(e){const{ship:t,routes:a,selected:n,crew:i,panel:r,weather:s,aboard:o,accepted:l}=e,u=y(e.picks),c=a[n],d=e=>at(e,cO,bi),h=e=>at(e,bJ,bK),p=(e,t,a)=>({type:bX,props:{label:e,variant:bn},on:{press:{action:"choose",params:{kind:t,value:a}}}}),m=(e,t,a,n=bn,i)=>({type:bX,props:{label:e,turn:t,variant:n,disabled:i},on:{press:{action:"castOff",params:a}}}),w=e=>nt({className:"flex-1 min-w-48"},e),b=((e,t)=>nt({gap:aI,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/a2ff93ad-f678-43f1-b441-80336482403b",className:"self-center w-72 max-w-full h-28 shrink-0 pl-6 pt-6"},[at(t,"#6b321e","text-xs tracking-wide uppercase"),at(e,"#244846","max-w-32 line-clamp-2 text-lg font-serif font-bold leading-tight")]))(t,l&&c?"Course confirmed":cB),k=e=>nt({bgColor:cN,className:aE},[b,...e])
if(l)return k([h(c?.[ab]||"")])
const _=e=>nt({gap:"xs",className:"border-l border-amber-400/50 pl-2"},e),v=[d("Destination"),p(c?.[ab]||"Choose destination",b7,ab),ab===r?_(a.map((e,t)=>e[bh]?null:p(e[ab],r,String(t)))):null,d("Crew stations"),...g.flatMap(e=>{const t=p(f[e][bs]+bT+(u[e]||aT),b7,e)
return r!==e?[t]:[t,_([p(aT,e,""),...i.map(t=>{const a=g[aP](e=>u[e]===t[aB])
return p(t[aB]+(a&&a!==e?" · move from "+f[a][bs]:""),e,t[aB])})])]}),it(e,c)?m("Steer by hand","Set sail by hand for "+c[ab]+a8,{manual:!0}):null,m(cB,"Set sail for "+(c?.[ab]||"")+cC+t+a8,{},cQ,!c),a[bk](e=>e[bh])?m(cD,cD+(e[cl]?" from "+e[cl]:"")+cC+t+", no port chosen.",{open:!0}):null],S=c?rt(c[ar],e.atSeaHours,e.paidDays)*o:0,x=[h(s+" weather · "+o+" aboard"),e.ashore?h(e.ashore):null],T="Food "+e.food+" · Water "+e.water,$=c?[d(cE),h((c.km?c.km+" km · ":"")+C(c[ar])+" estimated"),c[bR]?h("Chart reference · "+c[bR]):null,...x,h(T+" · About "+S+" of each for this course"),...tt(e,c).map(h)]:[d(cE),...x,h(T)]
return k([nt({direction:"horizontal",gap:"lg",className:"flex-wrap"},[w(v),w($)])])}(e[a1]):null},actions:{sailOn:{input:{update:{type:"boolean"}},startsTurn:true,async run({update:e},{game,result:t}){const a=t.helm,n=t[bQ]||a,i=n?.update_key,r=" Ask for a new sailing card.",s=n?.key?await scripts.sailPlan({by:"press",ship:n[av],turn:game.currentTurn}):{why:"Already pressed. Say Continue."},o=s[bQ],l=!o||o.meter?.[aw]!==n.meter?.[aw]||a&&!e||e&&!i?s.why||"This card is out of date."+r:o.key!==n.key||a&&o.turn!==n.turn?"An older card. Use the newest one, or ask for a new one.":o.update_key!==i&&"That offer has passed."+r
l&&Ie(l)
const u=await I(game),c=u[aD]||{},d=(c[aG]||[])[aj](e=>!(e[aH](cF)||i&&e[aH]("wu:")))
return i&&d[ax]("wu:"+i+(e?":yes":":no")),await N(u,c,[...d,cF+o.turn]),{passage:{ship:n[av],note:e?"World Update requested":"Under way",options:[]},tell_them:"Run Do First."}}},choose:{input:{kind:{type:"string"},value:{type:"string"}},async run({kind:e,value:t},{game,result:a}){const n=a[a1]
if(await lt(game,n),b7===e&&(ab===t||g[ah](t)))return{...a,sailing_plan:{...n,panel:t}}
if(ab===e&&/^\d+$/[a_](t)&&n[a2][Number(t)]){const e=n[a2][Number(t)]
return{...a,sailing_plan:{...n,selected:Number(t),destination:e[ab],duration:b8+C(e[ar]),panel:null}}}(!g[ah](e)||t&&!n.crew[bk](e=>e[aB]===t))&&Ie("Choose someone aboard, or leave the station open.")
const i=y(n.picks,e,t)
return{...a,sailing_plan:{...n,picks:i,roles:b(i),panel:null}}}},steer:{input:{heading:{type:"string"},key:{type:"string"}},startsTurn:true,async run({heading:e,key:t},{game,result:a}){const n=await Te(game,De),i=n?.[ay],r=await D(game),s=await I(game)
i&&!i.done&&!i.stop&&a.helm?.[cP]?.[ad]&&t===a.helm.key&&t===(e=>[e.id,e.watch,e.clock][bc](bu))(i)&&(e=>e.done||e.stop?[]:e[au]?[bh]:["ahead",...e.along||e.out?["back"]:[],...e.out<e.limit?["east"]:[]])(i)[ah](e)&&!r[ai]&&Fe(r[aY])===i.clock||Ie("Old or changed course. Ask for the current watch.")
const o=await Ce(n[av],{pilot:bY})
o[a3]||Ie(o.pause||"Return aboard before steering."),s&&s[af]===i.player&&w(r).has(ee(s[ao]))||Ie("Only the player at the helm can steer.")
const l=s[aD]||{},u=l[aG]||[]
return u[bk](e=>e[aH]("watch:"))&&Ie("Already ordered. Wait for the next watch."),await N(s,l,[...u,"watch:"+t+bu+e]),{helm:{...a.helm,options:[],note:"Heading ordered."},tell_them:Ye+a8}}},castOff:{input:{manual:{type:"boolean",optional:true},open:{type:"boolean",optional:true}},startsTurn:true,async run({manual:e,open:t},{game,result:n}){const i=n[a1],r=t?i[a2].findIndex(e=>e[bh]):i.selected,s=await lt(game,i,e)
e&&!it(i,i[a2][r])&&Ie("Steer only on the marked coast with a clock."),i[a2][r]||Ie("Choose a destination first.")
const o=s[aD]||{}
Je(s,i.id)&&Ie("This course was already confirmed.")
const l=y(i.picks),u=g.map(e=>{const t=l[e]
if(!t)return 0
const n=i.crew.findIndex(e=>e[aB]===t)
return n<0&&Ie(a),n+1}),c=(o[aG]||[])[aj](e=>!e[aH](bB))
return await N(s,o,[...c,bB+i.id+bu+r+bu+u[bc](a8)+(e?"|hand":"")]),{...n,sailing_plan:{...i,selected:r,picks:l,roles:b(l),accepted:!0},tell_them:"Run Do First. Run Sail with cast_off true. Follow its next_call first."}}}},async run(e,t){const{restock:a,...n}=e
if(!a||!(e.plan||e[cR]||e[bZ]||e.watch_card||e.day))return ct(e,t)
const i=await ct({restock:{...a,again:!0},ship:e[av]},t),r=await ct(n,t)
return{...r,tell_them:i[ak][al](/ Play on\.$/,"")+a7+(r[ak]||"")}}})
async function ct(d,{game}){const m=Date.now(),w=await D(game)
let _=d[bZ]?await Te(game,aq):null
if(Object[a6](d).every(([e,t])=>aL===e||null==t)&&!w[ai]&&!w[a9]?.[bk](e=>b$===e[aB])){const e=await Te(game,aq)
e&&e[aY]===w[aY]&&Ve(w)===e.id&&Je(await I(game),e.id)&&(_=e,d={cast_off:!0})}const T=!!_&&!w[ai]&&!!Je(await I(game),_.id),$=(!d.day||w[bp]||w[ai]||w[cd]?.[ad]||d[ab]||d.plan)&&await Te(game,De),j=e=>scripts.sailPlan({by:e,ship:$?.[av]||"",turn:game.currentTurn}),z=async()=>$?.[av]||(await scripts.shop({crew_ship:!0})).ship,H=async e=>Ie((await Ce(e||"",{say:"noShip"})).note),J=async e=>e||await z()||H()
if(d.watch_card){const e=Ve(w)?.[aH](game.currentTurn+" /"),t=await j(e||!$?"wu":"reopen"),a=!t.wu&&!t.held&&(t.on||e)
return a||t.wu||t.held||!Object.keys(t)[ad]?{tell_them:a?a.endsWith?.(bu)?"Keep this reply's sailing card. Follow the step in the earlier Sail result.":M:t.wu?"End the reply at the World Update card.":"No sailing card is open now. "+(t.step||($?"Follow Do First's step.":"No voyage is underway. Play on."))}:t}if(d.restock)return Ce(d[av]||await z(),{restock:d.restock})
if(d[bZ]&&!_&&$?.[aA]&&!$[ay]&&!$[aZ]&&!w[ai]){const e=(await Se(game,cq))?.sail
return{next_call:e&&e===Ve(w)?Ye+a8:Ge($[cl])}}const Y={waiting:!0,tell_them:"Set the exact scene time in Day N, HH:MM format. Ask if unknown. Then retry Sail with cast_off true."},ie=T&&$?.[aZ]&&null!=_.changeFrom&&_.changeFrom===$[a0]
if($?.[ay]||d[cR]||$&&(T||!d.plan||w[ai])){const e=async()=>T&&(await Ce(_[b1][av]))[bW],t=await e()
if(T){if(null==Fe(w[aY]))return Y
if(_[aY]!==w[aY]||!await ze(game,w,_)||Ve(w)!==_.id||t!==_[bW])return ut(game,w,await I(game),_,t!==_[bW]?i:"The saved voyage is unchanged. For a new course, run"+n+a8)}if(!ie){const t=[],{changing:a,...n}=await async function(game,e,t,a,n,i,r){const s=Date.now(),o=await Te(game,De)
if(!o)return await qe(game)?{voyage:null,tell_them:Qe}:Ce(i[av]||"",{pilot:"dock"})
const{started:d,pin:p,day:f}=o,m=()=>$e(game,De,o),g=()=>O(game,o[av])
let{aboard:w,sea:y,board:b,start:k,pause:_}=await Ce(o[av],{pilot:bY,...i[cR]&&i.departed?{departed:i.departed}:{}})
if(_)return{voyage:{},tell_them:_}
const v=!Ae(o[a0]),S=!(d||v||o[bo]||null!=f||p||o.advance||o[bj]),x=d&&w&&(!o.chart||o.resume),T=w||y
x&&delete o.resume
const $=!o.chart&&(x||e[ai]||o[aA]||o[ay]||u[a_](e[bp]?.[aB]))
if($&&await et(o,o[ay]?.deck),(x||$||v)&&(o[a0]=k,await m()),null!=o[bj]&&i.resolved&&o[bj]<game.currentTurn&&(delete o[bj],o.danger=null,await m()),o[ay]){const t=o[ay][au]&&!o[ac]&&i[ab]
t&&await B(game)
const a=await Ce(o[av],{pilot:"step",resolved:i.resolved,...t&&![o[b5],o[ab]][bk](e=>V(e,t))?{place:t}:{}})
if(a.pause)return{voyage:{manual:!0},tell_them:a.pause}
if(a.order){const e=await I(game),t=e[aD]
await N(e,t,t[aG][aj](e=>e!==a.order))}a[aY]&&(await game.currentState.update({time:a[aY]}),e={...e,time:a[aY]}),a.docked||JSON[bA](o)!==JSON[bA](a.voyage)&&(Object.assign(o,a.voyage),d&&await m())}const C=o[ay]
let M,j=e[bp],P=ce(e)
try{M=n&&aI!==n?JSON.parse(n):null}catch(e){M=void 0}const E=Fe(e[aY])
let A=E-k,F=A/60,W=C?C.done:F>=o[ar]
const U=w&&W&&!C?.stop?aI===n?null:M&&M[af]?M:await async function(game,e,t){const a=Fe(t)
if(!e||!e[av]||null!==a&&null!=e[a0]&&(a-e[a0])/60<e[ar]-.5)return null
let n=null
try{const t=await game.files("Ship").get(e[av])
n=t&&(await t[cm]()).inside}catch(e){if([bG,"CONFLICT","SERVER_ERROR"][ah](e&&e.code))throw e
return null}return n&&n[ao]&&n[af]!==e.berth&&![e[cl],e[b5]][bk](e=>e&&L(e)===L(n[ao]))&&await h(game,{referenceId:n[af],slug:n[ck],fileTypeSlug:br},n[ao],[e[ac],e[ab],e[cn]?.[aB]])?n:null}(game,o,e[aY]):null
U&&(!C||o[ac]&&L(U[ao])===L(o[ac]))&&(j={name:U[ao],file:{referenceId:U[af],slug:U[ck],fileTypeSlug:br}},P=!1),await B(game)
const z=e=>!!e&&V(j[aB],e)
j&&!P&&!e[ai]&&(W||d)&&o[cn]&&z(o[ab])&&!z(o[ac])&&(o.askedTurn!==game.currentTurn&&Object.assign(o,{askedTurn:game.currentTurn,asked:(o.asked||0)+1}),(t||o.asked>2)&&Object.assign(o,{landfall:o[ab],landfallId:o[cn].id,goal:null}),await m())
const G=!U&&T||j&&!P&&!z(o[ac])&&(u[a_](j[aB])||!!o[ac]&&z(o[cn]?.[aB])),H=o[cl]??o[b5]??"",J=j&&K(H)&&K(j[aB]),Y=!!j&&(j[aR]?!!U||!P&&!G&&await h(game,j[aR],j[aB],[o[ac],o[ab]]):K(j[aB])||z(H)||z(o[ac])||z(o[ab])),Q=j&&!P&&Y&&!G&&(d||!z(H)&&(J||W||z(o[ac]))),Z=!e[ai]&&Q&&W,ee=async(e,t)=>(await Ce(o[av],{note:{kind:e,here:j?j[aB]:"",port:H,from:o[b5]||H,destination:o[ab],hours:o[ar],landfall:o[ac]||"",set:o[b2]||o[ac]||"",goal:o[cn]?o[cn][aB]:o[ac]||o[ab],aim:b,...t}})).note,te=t=>scripts.shop({voyage_end:{due:!(!U&&!C),ashore:!(!Q||e[ai]),port:t||""}}),ne=async a=>{await te()
const n=await Se(game,c)
return 0===n?.n&&await xe(game,c,null),!t&&Ke(e)&&await He(game),{voyage:null,tell_them:await ee(t?"dropped":a)}},ie=()=>({elapsed:F,hours:o[ar]}),re=!(!o.unseen&&!o[cn]),le=re?null:o[ac],ue=async()=>{o.left||(o.left=!0,await m())},de=se(e[ai]?.to||Z&&j[aB])
let me=e[ai]&&!V(de,o[ac]||o[ab])&&!(o[cn]&&V(de,o[cn][aB]))
if(t&&!d){if(!Z||o[ac]&&!z(o[ac]))return ne()
o[ac]=o[ac]||j[aB]}if(!(C||Q||d||e[ai]||T)){if(G)await ue()
else if(j&&(z(H)||o[aA]&&!o.left&&!P&&!j[aR]&&!K(j[aB]))&&o.turn!==game.currentTurn&&(o.left||F>=6))return ne(o.left?"back":"waited")
const e=Math.max(0,Math.ceil(o[ar]-(F||0)))
return{voyage:{elapsed:F,hours:o[ar],left:o[ar],landfall:le},tell_them:await ee(o[ac]?G?W?"sight":cA:"depart":au,{left:e,aboard:!!P,stay:!o.left,closes:!!P||!j||z(H)||!j[aR]&&!K(j[aB]),port_hours:6})}}const we=e[ai]&&/\b(sea|ship|boat|sail)/i[a_](e[ai].via||""),ye=se(e[ai]?.[b5]),be=!ye||V(ye,o[b5])||L(ye)===L(o[av])||!!o[aA]?.onDeck,ke=we&&be
if(o[aA]&&Z&&(me=!V(de,o[ac])),o[aA]&&!o[ac]&&(ke||Z)&&(me=!de||V(de,o[ab])||V(de,o[b5])||R(de)||!await game.files("Location").get(de),me||(o[ac]=de,o[b2]=(await Ce(o[av],{place:de}))[cS])),!C&&!T&&o[aA]&&(!ke&&!Z||me)){const t=!e[ai]&&Q?j[aB]:"",a=Math.ceil(o[ar]-(F||0))
return t&&!d&&J&&o[ac]&&o.turn!==game.currentTurn&&!z(o[ac])?ne("ashore"):(we&&await ue(),{voyage:{hours:o[ar],landfall:le},tell_them:await ee(t&&a>0&&(o[ac]?z(o[ac]):!z(o[ab]))?"early":!t||!o[ac]&&z(o[ab])?be?ai:a0:"elsewhere",ye?{left:a,origin:ye}:{left:a})})}const _e=Q&&!e[ai]||me||t
if(o[aA]){const a=Ve(e),n=!C&&!_e&&!e[ai]&&a&&await Se(game,cq)
if(n&&n.asked===a){const e=o.held||=[],t=game.currentTurn
if(e[ah](t)||e[ad]<2&&e[ax](t)&&(await m(),1))return{tell_them:"The ship stays in port: a port ruling is open.",next_call:n.ask+" Then run Sail with progress true."}
r[ax]("No port ruling came, so the ship sails. This port's open events still wait for a ruling: Next Canon Event asks again on its next run.")}S&&!C&&ke&&ye&&!me&&(o[a0]=k=E,A=F=0,W=!1)
const i=o[aA],s=await g()
s||Ie("Find "+o[av]+" before continuing the confirmed voyage."),await s[ch](i.shipChanges)
const l=fe(e,s),u=t?{}:{[Oe]:null}
if(l&&i[cT]){const{name:e,...t}=l
u[cK]={...t,fields:he(l[aS].map(e=>i[cT][aP](t=>t[aw]===e[aw])||e),s)}}await game.currentState.update({trackers:u}),_e||await xe(game,a4,ae(o[av],C?"":o[ac],C?null:Math[bM]((k+60*o[ar])/1440))),X(i.shipChanges.notes).todo[ad]&&await((game,e)=>xe(game,q,e||null))(game,s[ao]),delete o[aA],o[aZ]=!0,await m()}const ve=C?C.watch:F/24,Me=o[bo],Ne=o.rationStart??k,je=l(((W?k+60*o[ar]:E)-Ne)/60)
let Pe
if(null!=Me&&(T||d||e[ai]||Q)){let e=Math.max(Me,Math.min(je,Me+7))
if(!t&&o.shortTurn===game.currentTurn&&e>Me)return{voyage:ie(),tell_them:await ee("short")}
const n=Array[b5]({length:Math.max(0,e-Me)},(e,t)=>"Day "+(Math[bM](Ne/1440)+Me+t))
if((n[ad]||await Se(game,q))&&(Pe=await Le({ship:o[av],elapsedDays:n,cook:o.cook,stopOnShortage:!t,ms:Math.max(1,(a||2e3)-(Date.now()-s))})),Pe?.[au])return await te(),await xe(game,a4,null),{tell_them:Pe[ak]+a7+Pe.step}
const i=!t&&Pe?.went_without?.[ad]
if(i&&(e=Me+n.indexOf(Pe.day)+1,n.splice(e-Me),o.shortTurn=game.currentTurn,C&&(C.stop="Play the crew's response to the shortage. "+(C.stop||""),C[bj]=game.currentTurn)),n[ad]&&o[aN]){const{training:e}=await Ce(o[av],{practice:{trainee:o[aN].trainee,mentor:o[aN].mentor,source:o[aN].source,sea:o[aN][cA],labels:n}})
Pe={...Pe,training:e,tell_them:[Pe?.[ak],e.note][aj](Boolean)[bc](a7)},e.done&&(o[aN]=null)}if(e>Me&&(o[bo]=e,await m()),i&&!C)return{...Pe,run_again:null,voyage:ie(),tell_them:Pe[ak]+a7+Pe.step}
if(e<je||Pe?.[bL])return{...Pe,run_again:Xe+"elapsed days."}}if(!x&&d&&!_e&&!Pe&&!W&&await qe(game)&&!C){const e=(o[bC]||o.anchor)&&(o.day!==ve||!o.pin||!o.vesselId)
return{voyage:{elapsed:F,hours:o[ar],landfall:le},tell_them:Qe,...e?{run_again:Ye+" to refresh the ship pin."}:{}}}const Ee=async()=>!d&&await async function(game,e){return!(!e||e.n>3)&&(e.turn===game.currentTurn||(await xe(game,c,{...e,n:e.n+1,turn:game.currentTurn}),e.n<3))}(game,await Se(game,c))?{run_again:Ze}:{}
if(a&&Date.now()-s>a-500)return{...Pe,voyage:ie(),run_again:Xe+"voyage."}
let Re=""
if(_e||e[ai]||T&&o[aZ]){const a=await Ce(o[av],{pilot:"pin",..._e&&Q&&!e[ai]?{place:j[aB]}:{},turn:A})
if(a.warning){if(Re=a.warning,_e&&p&&!t&&!o.pinTried)return o.pinTried=!0,await m(),{...Pe,voyage:ie(),run_again:Ye+" to remove the offshore marker.",tell_them:(Pe?.[ak]||"")+Re}}else a.pin&&(o.pin=a.pin,o.day=ve)
_e&&Q&&!e[ai]&&(a.pending&&await xe(game,bS,a.pending),a.log&&await(await g())[ch]({notes:a.log}))}if(_e){if(t&&d&&T&&!Q)return await m(),{...Pe,changing:!0,tell_them:(Pe?.[ak]||"")+Re}
if(Q&&o.berth&&j[aR]?.[am]===o.berth){const e=await Se(game,c)
e?.[b5]===o.berth&&e[av][am]===(await g())?.[af]&&await xe(game,c,null)}if(Q&&!e[ai]&&await xe(game,bb,j[aB]),o.unseen?.log&&!me&&z(o[ac])){const e=await D(game),t=await g(),a=t&&fe(e,t)
a&&await pe(game,a,a[aS].map(e=>oe(e)?ge(e,t,bw,o.unseen.log):e),t)}await te(Q&&!e[ai]&&(z(o[ac])?o[ac]:j[aB]))
const a=await Ee(),n=await ee(me&&we?"redirect":me?"course":"over")
return{...Pe,...a,voyage:null,tell_them:(Pe?.[ak]?Pe[ak]+a7:"")+n+Re}}if(e[ai]&&!o[aZ]&&(o[aZ]=!0),o[aZ]===d&&o.pin===p&&o.day===f||await m(),null!=o[bj])return{...Pe,...await Ee(),voyage:ie(),tell_them:"Play the encounter at sea. "+o.danger.meet+" When settled, run Sail with progress true and resolved true."}
if(C){const e=await Ce(o[av],{pilot:"report"})
return{...Pe,...await Ee(),voyage:{manual:!0},...e,tell_them:[Pe?.[ak],e[ak],Re][aj](Boolean)[bc](a7)}}if(T&&W&&!o[ac]){const e=se(i[ab])
if(!e||R(e)||[H,o[ab]][bk](t=>t&&V(e,t))||!(o[b2]=(await Ce(o[av],{place:e}))[cS]))return{...Pe,voyage:ie(),tell_them:await ee("pick")}
o[ac]=e,await m()}const We=W?0:Math.max(0,60*o[ar]-A)/60,Ue=We&&(y||e[ai])
return{...Pe,...await Ee(),voyage:{...ie(),left:We,landfall:We?le:o[ac]},tell_them:(Pe?.[ak]?Pe[ak]+a7:"")+(Ue?b+a7:"")+await ee(0!==We?"going":o[ac]?o[cn]?"reveal":ac:au,{hidden:re})+Re}}(game,w,T,d.ms,d.dock,d,t)
if(t[0]&&(n[ak]=(t[0]+a7+(n[ak]||""))[bz]()),n.voyage&&!n[bL]){if($&&!$[ay]&&!T&&!d.ms&&Date.now()-m>1500&&n.voyage.left>0&&null==(await Te(game,De))?.[bj])n[bL]="Run Sail with watch_card true.",n[ak]+=" Finish any pending calendar check."
else if($&&!$[ay]&&!T&&!d.ms){const e=await j("card")
e.held?n[ak]=(e.step?(n[ak]||"")+a7+e.step:"Show no sailing card this reply. "+(n[ak]||""))[bz]():Object.assign(n,e)}return n[bQ]?.key&&$.updateAsked!==game.currentTurn&&(n[ak]+=" Finish any pending calendar check. "+M+(be=n[bQ],be?.[cP]?.[0]?" Its button reads: "+be[cP][0][aw]+a8:"")),n}return T&&await $e(game,aq,{..._,roster:await e(),...a?{changeFrom:$[a0]}:{}}),T?{...n,run_again:a?"Run Sail with cast_off true again to change course.":"Run Sail with cast_off true again: the old voyage is closed first, then she leaves."}:n}{const e=await Ce($[av],{pilot:bY})
if(e.pause||!e[a3]&&!e[cA]||$[av]!==_[b1][av])return{waiting:!0,tell_them:e.pause||"Return to the original ship and run"+n+a8}}}var be
let ke
if(d[bZ]){if(null==Fe(w[aY]))return Y
ke=await I(game)
const e=_&&Je(ke,_.id),t=e?.[aM](bu),a=t&&_[a2]?.[Number(t[1])],i=t?t[2]?.[aM](a8).map(Number):null,r=i?.[aj](Boolean),s=a&&i?.[ad]===g[ad]&&i.every(e=>Number.isInteger(e)&&e>=0&&e<=_.crew[ad])&&new Set(r).size===r[ad]
if("hand"===t?.[3]&&(!it(_,a)||_[cl]!==await Ee(game,w,_[b1][av])))return{waiting:!0,tell_them:"The port or course changed. Run"+n+" to reopen Set sail."}
if(s&&bV==typeof _[bW]&&Ve(w)===_?.id&&_[aY]===w[aY]&&await ze(game,w,_)&&!w[ai]){const n=Object[bN](g.map((e,t)=>[e,_.crew[i[t]-1]||""])),r=Number(t[1])?[]:_[b1][cr]||[]
d={..._[b1],...Number(t[1])?{leg:void 0}:{},...a,stations:n,nearby:r[cc](_[a2].map(e=>e[ab]))},_.mark=e,_[ay]="hand"===t[3]}else{if(!_||w[ai]||!await ze(game,w,_))return{waiting:!0,tell_them:"Run"+n+" to reopen Set sail. Add destination when the player named a port."}
const e=d,t=_,a=Pe(String(se(d[ab])||"")[al](/^((to|for|the)\s+)+/i,""))
let i=a&&t[a2][aP](e=>!e[bh]&&V(e[ab],a))
if(a&&!i){const e=(await Ce(t[b1][av],{destinations:[a]})).distances[a]
e?.km&&(i={destination:e[aB]||a,km:e.km})}d={...t[b1],plan:!0,...t.chooseDestination?{destination:void 0,courses:t[a2]}:{}},!i||d[ab]&&V(d[ab],i[ab])||(d={...d,destination:i[ab],km:i.km,hours:i[ar],guide:e[aK],local_guide:e[bl],confirmed_course:e[b9],nearby:void 0,leg:void 0,courses:t[a2]}),_=null}}if(d.plan&&!d[bh]&&d[ab]){await B(game)
const e=await async function(e,game){const t=String(e||"")[bz](),a=new RegExp(Ue+"|toward|towards|for) (the )?","i")
if(!a[a_](t)&&!new RegExp("^((the )?open "+We+"|wherever)\\b","i")[a_](t))return null
const n=t[aM](/[,;:!?\u2014\u2013]|\s-\s|\bthen\b|\btowards?\b|\bnear\b/i).map(e=>e[bz]()[al](a,"")[bz]()),i=async e=>{if(K(e))return!0
try{return!!await game.files("Location").get(e)}catch(e){return!1}}
for(const e of[...new Set(n)][aj](Boolean)[aQ](0,4))if(await i(e))return e
return null}(d[ab],game)
e?d={...d,destination:e}:function(e){const t=String(e||"")[bz]()[ag](),a="(?=\\s*$|\\s*[,.;:!?—–]|\\s+-\\s|\\s+wherever\\b)"
return t===az[ag]()||new RegExp(Ue+") (the )?(open )?"+We+a)[a_](t)||new RegExp("^(the )?open "+We+a)[a_](t)||/^wherever the (wind|sea|current|tide)s?\b/[a_](t)||/^(anywhere|nowhere|no port|at sea)$/[a_](t)}(d[ab])&&(d={...d,destination:void 0,courses:void 0,km:void 0,hours:void 0})}const _e=_?.[ay]?_[cl]:_||w[ai]||$?.[aZ]&&ce(w)?"":await Ee(game,w,d[av])
if(d.plan&&!d[ab]&&!d[bq]?.[ad]){const e=[b3,bf][aP](e=>Re(_e,e)),t=await J(d[av])
await O(game,t)||await H(t)
const{nearest:a}=await Ce(t,{nearest:5}),n=(a||[])[aj](t=>!(R(t[ab])||ye(A(t[ab]))>8||e&&t.island===L(e))).map(({island:e,...t})=>t),i=(e?[{destination:e,km:110}]:[])[cc](n)[aQ](0,4),r=n[Math[bM](Math.random()*n[ad])]
r&&i[ax]({destination:az,km:r.km,drift:r[ab]}),i[ad]&&(d={...d,ship:t,courses:i})}const ve=!d[ab]&&!!d[bq]?.[ad]
if(ve&&(d={...d,...d[bq][0],courses:d[bq][aQ](1)}),!d[ab]){if(d.plan)return{waiting:!0,tell_them:(await Ce("",{say:"noPorts"})).note}
let e
try{return await Le({...d,crew:!d[av]&&await z()})}catch(t){if($||w[ai]||!ce(w)||w[a9]?.[bk](e=>b$===e[aB])||Object[a6](d)[bk](([e,t])=>aL!==e&&null!=t)||!/no day at sea due/[a_](t.message))throw t
e=await Te(game,aq),e?.[aY]===w[aY]&&Ve(w)===e.id&&await ze(game,w,e)&&Ie(G+"The Set sail card is open. If the player named a port, run Sail with cast_off true and destination: that port. Else wait for the player.")}return ct(e&&await ze(game,w,e)?{cast_off:!0}:{plan:!0},{game})}await B(game)
const je={...d,weather:d[aL]||"calm"},tt=e=>String(e||w[aY]?.[aw]||w[aY]||"")[aM](",")[0]
je[bh]&&az===je[ab]&&(je.leg||(je.leg=tt()+a7+(w[bp]?.[aB]||"")+" out to sea"),je.open=!0,je[ab]=je[bh])
const at=w[ai]&&/\b(sea|ship|boat|sail)/i[a_](w[ai].via||""),nt=!_&&!at
je[ab]=Pe(je[ab]),_||!at||V(se(w[ai].to),je[ab])||Ie("Keep Craft's current destination, "+se(w[ai].to)+". Resolve that route first."),Array.isArray(je[cr])&&(je[cr]=je[cr].map(se))
const st=R(je[ab])
st&&await scripts.sailPlan({by:"bearing",ship:"",place:st,guide:je[aK],confirmed_course:je[b9]})
const lt=w[bp]?.[aB]
if(lt&&V(lt,je[ab])&&Ie(G+"The ship is already at "+lt+". A move along one coast needs no Sail."),!st&&!K(je[ab])){const e=async e=>{try{return await game.files(e).get(je[ab])}catch(e){return!0}}
if(!await e("Location")&&!await e("Ship")){const e=function(e){const t=String(e||"")[ag]()[cg]("NFD")[al](/[\u0300-\u036f]/g,"")[al](/[^\p{L}\p{M}\p{N}]+/gu,a7)[bz](),a=(e,t)=>{let a=[...Array(t[ad]+1).keys()]
for(let n=1;n<=e[ad];n++){const i=[n]
for(let r=1;r<=t[ad];r++)i[r]=Math.min(a[r]+1,i[r-1]+1,a[r-1]+(e[n-1]!==t[r-1]))
a=i}return a[t[ad]]}
let n=null,i=4
for(const e of we.map(e=>e[0])[cc](Object.keys(U).map(e=>e[al](/-/g,a7)))){const r=a(t,e)
r<i&&(i=r,n=e)}return n&&n[al](/\b[a-z]/g,e=>e.toUpperCase())}(je[ab])
Ie(G+"No place called "+je[ab]+a8+(e?" Did you mean "+e+"?":"")+" Run Sail again with destination: <an existing island's name>.")}}if(je[av]=await J(je[av]),!je[cA]){const e=ye(A(je[ab])),t=String(le(w)?.[aS][aP](e=>"Current Sea"===e[aw])?.[a6]?.[0]?.ref?.[aB]||"")
je[cA]=null==e?/new world/i[a_](t)?cs:/paradise|grand/i[a_](t)?cG:ap:e<=8?ap:/fish-?man|punk|dress|zou|whole cake|wano|egghead|elbaf/i[a_](F(je[ab]))||e>=20?cs:cG}je[aK]||(je[aK]=ap===je[cA]?bI:aO)
const dt=W(je[ab]),ht=dt&&["punk hazard","zou"][ah](dt[0])?(await Ce(je[av],{needle:dt[0],place:je[ab],guide:je[aK]})).directions:null,pt=!je.leg
je.leg||(je.leg=(tt(je.day)+a7+(_?.[ay]?_e:w[bp]?.[aB]||"")+" to "+je[ab])[al](/\s+/g,a7))
const ft=await O(game,je[av])
ft||await H(je[av])
let mt=String(je.leg)[bz]()
mt[ad]>80&&(mt=mt[aQ](0,72)+"#"+([...mt].reduce((e,t)=>Math.imul(e^t.charCodeAt(0),16777619),2166136261)>>>0).toString(36))
const gt=X(ft.notes)
gt.sailed[bk](e=>e[ag]()===mt[ag]())&&Ie("The leg '"+mt+"' has already been sailed: use its result. A new leg: run Sail again with leg: \""+mt[aQ](0,70)+' 2".')
const wt=ft.speed||ft.base_speed
nt&&!je[ar]&&!je.km&&Re(_e,je[ab])&&(je.km=110)
const yt=[je,...(nt&&je[bq]||[])[aQ](0,10)][aj](e=>!e.km&&!e[ar]).map(e=>Pe(e[ab])),{aboard:bt,ashore:kt,shore:_t,distances:vt,roster:St,place_id:xt,on_deck:Tt,deck_id:$t,boarding:Ct}=await Ce(ft[ao],{destinations:yt,place:se(je[ab])}),Lt=ce(w)
if(Lt&&!Tt&&Ie(G+"Run Sail for the vessel the crew is aboard."),_&&_[bW]!==St)return ut(game,w,ke,_,i)
const Mt=vt[je[ab]]
Mt?.[aB]&&(je[ab]=Mt[aB]),je[ar]||je.km||(je.km=Mt?.km),!je[ar]&&je.km&&wt&&(je[ar]=Math.max(1,Math[bO](je.km/wt))),je[ar]||Ie(G+"No measured route to "+je[ab]+". Use a charted route, or give known km or hours.")
let Nt=fe(w,ft)
!_||de(Nt,ft)&&!ue(le(w))[1]||(await Ce(ft[ao],{on_ship:!0}),Nt=fe(await D(game),ft))
const It=me(Nt,ft,bw),Dt=function(e){const t=String(e||""),a=/sets on Day (\d+)/[b4](t),n=/points to (.+?)\.?$/[b4](t)
return t&&n?{setDay:a?Number(a[1]):null,to:n[1][aM](cH),text:t}:t[ah](E)?{setDay:a?Number(a[1]):null,to:[],at:t[aM](":")[0][bz](),text:t}:null}(It),Ot=(()=>{const e=/day\s*(\d+)/i[b4](String(je.day||""))
if(e)return Number(e[1])
if(w[aY]&&Number.isInteger(w[aY].day))return w[aY].day
const t=/day\s*(\d+)/i[b4](String(w[aY]&&w[aY][aw]||w[aY]||""))
return t?Number(t[1]):null})()
!st||aO!==je[aK]||Dt&&Dt.to[bk](e=>V(e,je[ab]))||Ie(G+"The ship has no recorded bearing to "+st+". Use the confirmed independent course."),aO===je[aK]&&ap!==je[cA]&&Dt&&(null!=Dt.setDay&&null!=Ot&&Ot<Dt.setDay&&Ie(G+"The Log Pose is still recording this island: it sets on Day "+Dt.setDay+" (today is Day "+Ot+"). Wait, sail by an Eternal Pose, follow "+Me+", or sail with guide none."),Dt.to[ad]||Ie(G+"The Log Pose has recorded "+(Dt.at||"this island")+", but this world charts no onward course from there, so it cannot confirm "+je[ab]+". Use an Eternal Pose or Vivre Card (guide eternal_pose) or "+Me+a8),Dt.to[bk](e=>V(e,je[ab]))||Ie(G+"The Log Pose points to "+Dt.to[bc](cH)+", not "+je[ab]+". Sail there, use an Eternal Pose for "+je[ab]+", or follow "+Me+a8))
const jt=function(e){const t=e&&e[aS][aP](e=>bH===e.kind&&aU===e[aw]),a=t&&t[a6]||[],n=new Set,i=[]
for(const e of a){const t=e.ref&&e.ref[aB]
if(!t||n.has(t[ag]()))continue
n.add(t[ag]())
const a=(e[aS]||[])[aP](e=>aJ===e.kind&&aV===e[aw])
i[ax]({name:t,role:Z(a&&a[aJ])})}return i}(Nt),Pt=(ft[a3]||[])[aj](e=>e&&e[aX]).map(e=>{const t=e[aX],a=(n=t)?bV==typeof n?ee(n[aM]("#")[0]):n[ck]||n.slug||ee(n[ao]||""):""
var n
const i=t[am]&&w[cd][aP](e=>e[aR]&&e[aR][am]===t[am]),r=jt[aP](e=>ee(e[aB])===ee(a)||i&&e[aB]===i[aB])
return{key:t,slug:a,label:r&&r[aB]||i&&i[aB]||a,role:e[bs],station:r&&r[bs],row:e}}),Et=e=>{const t=Pt[aP](t=>ee(t.slug)===ee(e)||ee(t[aw])===ee(e))
if(t)return t
const a=jt[aP](t=>ee(t[aB])===ee(e))
return{key:e,slug:ee(e),label:e,role:a&&a[bs],row:null}}
let Rt=Pt[aQ]()
if(je[a3]&&je[a3][ad]?Rt=je[a3].map(Et):Rt[ad]||gt[b0][ah](te)||(Rt=jt.map(e=>Et(e[aB]))),!je[a3]?.[ad]||ce(w))for(const e of bt)Rt[bk](t=>ee(t[aw])===ee(e[aB])||t.key[am]===e[aR][am])||Rt[ax]({...Et(e[aB]),key:e[aR],role:"Passenger"})
const At=new Set
Rt=Rt[aj](e=>{const t=e.key[am]||e.slug
return!(!t||At.has(t)||(At.add(t),0))})
const Ft=Rt[aj](e=>bx!==e[bs]),Wt=await game.files("Character").getMany(Ft.map(e=>e.key))
Ft.forEach((e,t)=>{e[aR]=Wt[t]||null}),Rt=Rt[aj](e=>!kt[ah](e[aR]?.[af]||e.key[am])&&!kt[ah](ee(e[aw])))
const Ut=_t[ad]?" Staying ashore: "+_t[bc](b_)+a8:""
Rt[ad]||Ie("Nobody is aboard the "+ft[ao]+" to sail her. Name everyone aboard in aboard.")
const Bt=Rt[ad]+(je.extra_mouths||0),zt=Rt[aj](e=>e[aR]),Kt=zt.map(e=>({name:e[aR][ao],mods:g.map(t=>function(e,t){const a=f[t],n=e.challenge_rolls||[],i=n[aP](e=>e.key===a.skill)
let r=i?.proficiency_bonus||0
const s=n.map(e=>String(e.note||""))[bc](b_)
if(a.specialty){const e=s[aM](b_)[aj](e=>a.specialty[a_](e)).map(e=>Number(/^\+(\d+) /[b4](e)?.[1]||0))
r=Math.max(r,...e)}return r}(e[aR],t))})),Vt=je[cT]||{},Gt=y(Object[bN](g.map(e=>{const t=Object.hasOwn(Vt,e),n=t?zt[aP](t=>ee(t[aR][ao])===ee(Vt[e])):zt[aP](t=>t.station===f[e][bs])||zt[aP](t=>!t.station&&((e,t)=>e[aR]&&(e[aR].crew_role||[])[ad]?e[aR].crew_role[ah](t):e[bs]===t)(t,f[e][bs]))
return _&&t&&Vt[e]&&!n&&Ie(a),[e,n?.[aR][ao]||""]})))
1===zt[ad]&&!Object.hasOwn(Vt,aC)&&g.every(e=>!Gt[e])&&(Gt[aC]=zt[0][aR][ao])
const Ht=k(Kt,Gt),Jt=ft.facility_bonuses||{},qt=Fe(w[aY]),Yt=ie||nt&&$?.[aZ]&&$[av]===ft[ao]&&(Tt||u[a_](w[bp]?.[aB]))&&null!=qt&&Ae($[a0])&&qt>=$[a0],Xt=Yt?$.rationStart??$[a0]:qt,Qt=Yt&&$[bo]||0,Zt=(qt-Xt)/60
if(nt){const e=await Te(game,aq),t=e&&e.turn===game.currentTurn?e.seq+1:1,a=String(game.currentTurn)+" / "+t,n=await async function(e,t,a,n,game,i){const r=[{destination:e[ab],hours:e[ar],km:e.km,reference:i[e[ab]]?.[bR],sea:e[cA],guide:e[aK]}],s=(e[bq]||[])[aQ](0,10).map(e=>({...e,destination:Pe(e[ab])}))
for(const e of[b3,bf])Re(t,e)&&s[ax]({destination:e,km:110})
const o=s[aj](e=>!K(e[ab])&&!Re(t,e[ab])).map(e=>e[ab]),l=o[ad]?await game.files("Location").getMany(o):[]
for(const u of s){if(u[bh]){const t=u[ar]||a&&Math.max(1,Math[bO](u.km/a))
t>0&&r[ad]<5&&r[ax]({destination:az,drift:u[bh],hours:t,km:u.km,sea:e[cA],guide:e[aK]})
continue}const s=u[ab]
if(!K(s)&&!Re(t,s)&&!l[o.indexOf(s)]||R(s)||V(t,s)||r[bk](e=>V(e[ab],s)))continue
if(ap!==e[cA]&&(aO!==e[aK]||!n?.to[bk](e=>V(e,s))))continue
const c=ye(A(s))
if(ap===e[cA]&&null!=c&&c>8)continue
const d=u.km||i[s]?.km,h=u[ar]||a&&Math.max(1,Math[bO](d/a))
if(h>0&&r[ax]({destination:s,hours:h,km:d,reference:i[s]?.[bR],sea:e[cA],guide:e[aK]}),r[ad]>=5)break}return r}(je,_e,wt,Dt,game,vt),i={...d,destination:je[ab],hours:je[ar],km:je.km,ship:ft[ao],plan:!0,stations:Gt},r={id:a,turn:game.currentTurn,time:w[aY],from:Be(w),port:_e,routes:n,roster:St}
return await $e(game,aq,{...r,seq:t,input:i,chooseDestination:ve,crew:Kt.map(e=>e[aB])}),await He(game,a),{waiting:!0,sailing_plan:{...r,ship:ft[ao],destination:je[ab],duration:b8+C(je[ar]),roles:b(Gt),weather:je[aL],aboard:Bt,selected:ve?-1:0,crew:Kt,picks:Gt,bonuses:Jt,food:re(ft).food,water:re(ft).water,...Ut?{ashore:Ut[bz]()}:{},...Yt?{atSeaHours:Zt,paidDays:Qt}:{}},tell_them:"Show the Set sail card and stop. Wait for the player before departing."+Ut+(Ut?_t.every(e=>w[cd][bk](t=>t[aB]===e))?" To take one aboard first, run Challenge Shift with go: "+JSON[bA](_t)+a8:" Go ashore to them first, or sail without them.":"")}}const ea=e[je[cA]],ta=ea+t[je[aL]],aa=ap!==je[cA],na=[],ia=[],ra=async(e,t,a,n)=>{const i=Ht[e],r=f[e],s=v(i,e,Jt,t),o=i[bd]&&(l={$name:i[bd][aB]},w[cd][aP](e=>e[aB][ag]()===l[ao][ag]()))
var l
const u=i[bd]?.[aB]||aT,c={reason:r[bs]+" ("+u+(i.cover?", −3":"")+")",against:{value:a,label:"Sea "+a},kind:"check",approach:r.approach}
o&&(c.by=o[aB]),n&&(c.show=n)
const d=await game.roll("1d10"+(h=s,h>=0?"+"+h:String(h)),c)
var h
return{margin:d[cu]-a,total:d[cu],text:r[bs]+a7+u+b6+d[cu]+" vs "+a}},sa=await ra(cM,0,ta),oa=sa[bD]>=0
na[ax](sa[aJ]+(oa?" - sees trouble coming (helm +1)":" - misses it: the crew is SURPRISED by whatever meets the ship this leg")),je.open&&ia[ax]("OUT TO SEA: the sea carries the crew to "+je[ab]+". They learn it only when land is in sight.")
let la,ua=1,ca=je[ab]
if(!aa||bI!==je[aK]&&aI!==je[aK]){const e=await ra(aC,S(je[aK]),ta)
la=x(e[bD],je[aK]),au===la&&(je.km||je[ar]*wt)<=({four_blues:100,paradise:500,new_world:733}[je[cA]]||0)&&(la=cf),na[ax](e[aJ]+cp+{fast:"a fine course: the leg is a quarter shorter",on:cv,off:"off course: the leg takes half as long again",lost:"LOST"}[la])}else la=au,na[ax]("Navigator "+(Ht[aC][bd]?.[aB]||"unassigned")+": no roll - a compass is useless on the Grand Line and there is no Log Pose. The ship is LOST.")
const da=_?.[ay]?_e:_?.[b5]||se(w[ai]?.[b5])||Be(w),ha=(await ft[cm]()).inside,pa=await Se(game,c),fa=pa?.n>0&&pa[av][am]===ft[af]&&pa[b5]===ha?.[af],ma=await Se(game,bb),ga=ie?$[cl]||"":_?.[ay]?_e:[!Lt&&da,!fa&&ha?.[ao],ma][aP](e=>e&&K(e))||(Lt?ma&&!u[a_](ma)&&ma:da)||""
if("fast"===la&&(ua*=.75),cf===la&&(ua*=1.5),au===la){ua*=1.25
const e=(await Ce(ft[ao],{nearest:6,around:je[ab],within:(je.km||je[ar]*wt)/2})).nearest.map(e=>e[ab])
let t=(e[ad]?e:je[cr]||[])[aj](e=>!(R(e)||V(e,je[ab])||V(e,Be(w))||V(e,ga)))
_?.[ay]&&t[ad]&&(t=(await Ce(ft[ao],{pilot:au,destinations:t[aQ](0,11)})).ports),t[ad]?(ca=t[Math[bM](Math.random()*t[ad])],ia[ax]("Wrong course. Landfall will be at "+ca+". Keep it hidden until land is in sight.")):(ca=null,ia[ax]("WRONG ISLAND: choose another reachable island near this route except Laugh Tale, Nakrowa and Yari. Reveal it at landfall."))}const wa=ca?ca===je[ab]?xt:(await Ce(ft[ao],{place:ca}))[cS]:null,ya=!ca||ca===je[ab]&&!je.open?null:je.open?await Ce(ft[ao],{place:ca,sea:!0}).then(e=>e[cA]||{name:"the open sea",id:null}):{name:je[ab],id:xt},ba=await ra(bv,oa?1:0,ta),ka=ba[bD]>=0
ka||(ua*=1.25),na[ax](ba[aJ]+(ka?" - holds her speed":" - loses way: the leg takes a quarter longer"))
const _a="storm"===je[aL]||"rough"===je[aL]&&!ka,va={}
let Sa=ft[aW]||"Good"
if(_a){const e=await ra(bg,0,ta)
if(e[bD]>=0)na[ax](e[aJ]+" - the hull holds")
else if("Poor"===Sa)ua*=1.5,na[ax](e[aJ]+" - already Poor, she is TAKING WATER: the leg takes half as long again and she needs repairs in port")
else{const t=p[Sa]||Sa
na[ax](e[aJ]+" - the hull suffers: condition "+Sa+" -> "+t),Sa=t,va[aW]=t}}const xa=Math.max(1,Math[bO](je[ar]*ua*2)/2),Ta=rt(xa,Zt,Qt),$a=xa>=12,Ca=new Map,La=e=>(Ca.has(e.slug)||Ca.set(e.slug,{name:e.row&&ee(e[aw])!==ee(e.slug)?e.slug:e[aw],key:ft[ao]+a7+mt,days:0,no_food:0,no_water:0}),Ca.get(e.slug)),{food:Ma,water:Na}=re(ft)
let Ia=0
if(Ht.cook[bd]&&$a&&Ta){const e=await ra("cook",0,ea,aI)
e[bD]>=0?(Ia=Math.ceil(Bt/5),na[ax](e[aJ]+" - stretches the stores by "+Ia+" Food per ration day")):na[ax](e[aJ]+" - no saving")}if(Ht[co][bd]&&$a){const e=await ra(co,0,ea,aI)
if(e[bD]>=0){const t=je.hurt?je.hurt.map(ee):null,a=Rt[aj](e=>!t||t[ah](ee(e.slug))||t[ah](ee(e[aw])))
for(const e of a)La(e).heal=!0
na[ax](e[aJ]+" - tends the hurt"+(a[ad]?b6+a.map(e=>e[aw])[bc](b_)+" each heal 1 Health Increment if below full":": nobody needed it"))}else na[ax](e[aJ]+" - no extra healing")}if(Ht[bP][bd]&&$a){const e=await ra(bP,0,ea,aI)
if(e[bD]>=0){for(const e of Rt)bx!==e[bs]&&(La(e).lift=!0)
na[ax](e[aJ]+" - high spirits: the crew starts the next fight at +1 Valor")}else na[ax](e[aJ]+" - no lift")}const Da=au===la?ca:je[ab]
let Oa=null,ja=null
const Pa=!!je.open||au===la
if(aa&&Da&&(aO===je[aK]||Dt)){const e=W(Da)
if(R(Da))Oa=Da+b6+E,ia[ax](cb+Oa+a8)
else if(e&&P[ah](e[0]))ja=It||cL,ia[ax]("Log Pose: unchanged at "+Da+" ("+ja+"). A course learned here is sailed by Vivre Card or Eternal Pose"+Ne+"; it is not the Log Pose's bearing.")
else{const t=e?e[1]:1,a=e?e[2]?e[2][aM](bu):[]:Dt?Dt.to[aj](e=>!V(e,Da)):["the next island"],n=null==Ot?null:Ot+Math[bM](xa/24)
Oa=a[ad]?(0===t||null==n?"Set: ":Da+": sets on Day "+(n+t)+", then ")+"points to "+a[bc](cH):Da+b6+(e&&t&&null!=n?"sets on Day "+(n+t)+"; ":"")+E,Oa=Oa[aQ](0,160),ia[ax](cb+Oa+a8+(a[ad]?"":" Sail on by Eternal Pose or Vivre Card"+Ne+a8))}}gt.sailed[ax](mt)
for(const e of[...Ca.values()][aj](e=>e.days||e.heal||e.lift))gt.todo[ax](e)
gt[b0][ah](te)||gt[b0][ax](te)
let Ea=null
if(Pt[ad]!==Rt[ad]||Rt[bk]((e,t)=>e!==Pt[t])){const e=Rt[aj](e=>!e.row&&void 0===e[aR])
if(e[ad]){const t=await game.files("Character").getMany(e.map(e=>e.key))
e.forEach((e,a)=>{e[aR]=t[a]})}const t=[],a=[]
for(const e of Rt)if(e.row)t[ax](e.row)
else if(e[aR]){const a=g[aP](t=>Gt[t]===e[aR][ao])
t[ax]({character:{referenceId:e[aR][af],slug:e[aR][ck],fileTypeSlug:aX},role:e[bs]||a&&f[a][bs]||cI})}else a[ax](e[aw])
va[a3]=t,Ea=cJ+ft[ao]+"'s aboard list now names "+t[ad]+" people.",a[ad]&&(Ea+=" There are "+a[ad]+" extra mouths without Character sheets.")}gt[b0]=gt[b0][aj](e=>!ne[a_](e[bz]()))
const Ra=Bt-(va[a3]||ft[a3]||[])[ad]
let Aa
if(Ra>0&&gt[b0][ax]("[nameless aboard: "+Ra+"]"),va.notes=function(e){const t=e[b0][aQ](),a=e.sailed[aQ](-5),n=e.counted[aQ](-10)
for(;t[ad]&&!t[t[ad]-1][bz]();)t.pop()
for(const e of a)t[ax]("[sailed: "+e+"]")
for(const e of n)t[ax]("[supplies counted: "+e+"]")
e.short[ad]&&t[ax]("[short of rations: "+e.short[bc](b_)+"]")
for(const a of e.todo)t[ax](Q(a))
const i=n[cc](a)
for(const a of e.written[aj](e=>{const t=e[aM](cj)[0]
return i[bk](e=>t.endsWith(a7+e))}))t[ax]("[sheet written: "+a+"]")
return t[bc]("\n")}(gt),_||await ft[ch](va),Nt&&(_||va[aW]||Oa&&!Pa)){const e=Nt[aS].map(e=>{if(_?.[ay]&&aF===e[aw])return{...e,text:"East Blue · by hand"}
if(_?.[ay]&&a5===e[aw])return{...e,text:au===la?"Adrift":"See the sailing card"}
if(_&&aF===e[aw])return{...e,text:je.open?az:"Sailing for "+je[ab]}
if(_&&a5===e[aw])return{...e,text:"About "+C(xa)}
if(_&&bH===e.kind&&aU===e[aw]){const t=Rt[aj](e=>e[aR])[aQ](0,12).map(t=>{const a=Object.keys(Ht)[aP](e=>Ht[e][bd]?.[aB]===t[aR][ao]&&!Ht[e].cover),n=a&&f[a][bs]||t.station||t[bs]||cI,i=(e[a6]||[])[aP](e=>e.ref?.[am]===t[aR][af]||e.ref?.[aB]===t[aR][ao]),r=i?.[aS]?.[aP](e=>aV===e[aw])?.[aJ]
return{ref:{name:t[aR][ao],slug:t[aR][ck],referenceId:t[aR][af],fileTypeSlug:aX},fields:[{kind:aJ,label:aV,text:Z(r)===n?r:n+" — Main Deck"}]}})
return{...e,entries:t}}return oe(e)?(Oa&&!Pa&&(e=ge(e,ft,bw,Oa)),va[aW]?((e,t,a)=>{const n=me({fields:[e]},t,bm)||"",i=/\b(Excellent|Good|Fair|Poor|Unknown)\b/
return ge(e,t,bm,i[a_](n)?n[al](i,a):(a+a7+n)[bz]()[aQ](0,160))})(e,ft,Sa):e):e})
_?Aa=e[aj](e=>oe(e)||[aU,aF,a5][ah](e[aw])):await pe(game,Nt,e,ft)}const Fa=[]
Ma<2*Bt&&Fa[ax]("Food "+Ma+bE),Na<2*Bt&&Fa[ax]("Water "+Na+bE),ia[ax]("At landfall keep "+ft[ao]+" as the ride and set place to "+(ca?wa||ca:"the island chosen")+a8)
const Wa=[...Ca.values()][aj](e=>e.days||e.heal||e.lift),Ua=Fe(je.day)??Fe(w[aY]),Ba=null==Ot||null==Ua?null:Ot+Math[bM]((Ua%1440+60*xa)/1440),za=ae(ft[ao],ca,Ba)
_||await xe(game,a4,za),ia.unshift("The leg takes "+C(xa)+(xa!==je[ar]?" instead of "+C(je[ar]):"")+". Advance only time played, up to 24 hours or the time remaining. "+Ye+" after each stretch. Wait for landfall before going ashore."),Fa[ad]&&ia[ax]("Low stores: "+Fa[bc](b_)+a8),oa||ia[ax]("Surprised: if a ship, a sea beast or a hazard meets the crew this leg, the other side acts first (an Ambush Round)."),va[aW]&&ia[ax](cJ+ft[ao]+" is now "+Sa+a8),Ea&&ia[ax](Ea),Ut&&ia[ax](Ut[bz]()),ht&&ia[ax]("Sailed by "+ht+a8)
let Ka=null
const Va=au===la?ca||"the island chosen for this leg":je[ab]
{let e=0,t=null
try{const a=Rt[aj](e=>bx!==e[bs]),n=a[aj](e=>!e[aR])
if(n[ad]){const e=await game.files("Character").getMany(n.map(e=>e.row?e.row[aX]:e.key))
n.forEach((t,a)=>{t[aR]=e[a]||null})}const i=a.map(e=>e[aR])[aj](Boolean)
for(const a of i)a&&(a.bounty||0)>e&&(e=a.bounty,t=a[ao])}catch(t){e=0}const a=r[aP](([t])=>e>=t)
if(a){const n=await game.roll("1d6",{reason:"Pursuers on "+t+"'s "+Math[bO](e/1e6)+"M bounty (they come on "+a[1]+cw});(null!=n[cu]?n[cu]:n.value)<=a[1]&&(Ka={bounty:t+" ("+e.toLocaleString("en-US")+" Beri)",who:a[2],lead:s[Math[bM](Math.random()*s[ad])],at:Va},ia[ax]("Pursuers: "+a[2]+" reach "+Va+cC+t+"'s trail, led by "+Ka.lead+". Field them from existing Characters or Monster templates. They arrive during the stay, not at the dock."))}}let Ga,Ha=null,Ja=null
try{const e=(w[a9]||[])[aP](e=>"Next canon event"===e[aB]),t=e&&e[aS][aP](e=>"list"===e.kind&&"Dangers"===e[aw]),a=(t&&t.items||[]).map(e=>String(e[aJ]||"")[aM](bu))[aj](e=>e[ad]>=7).map(e=>{const[t,a,n,i,r]=e
return{id:t,scale:a,where:n[aM]("+").map(e=>e[al](/-/g,a7)),slugs:n[aM]("+"),until:i,chance:Number(r)||0,meet:e[aQ](e[ad]>=8?7:6)[bc](bu)}})[aj](e=>"faction"===e.until||null==Ba||Number(e.until)>=Ba),n=e=>!(au===la&&!ca)&&e.where[bk](e=>V(Va,e)),i=ie||!Lt&&u[a_](da)?"":ga||(Lt?"":da),r=e=>e.where[bk](e=>V(Va,e))&&e.where[bk](e=>V(i,e))&&!V(Va,i),s=a[aP](e=>"island"===e[cx]&&n(e))
if(s){if(Ja=[s.id,s[cx],s.slugs[bc]("+")][bc](bu),Ha={at:Va,meet:s.meet,how:a$},ia[ax]("Canon danger at "+Va+b6+s.meet+". It is there for this stay: put it in a scene."),!_)try{const a=t.items.map(e=>{const t=String(e[aJ]||"")[aM](bu)
t[0]===s.id&&t[ad]>=7&&(t[5]="1")
const a=t[bc](bu)
return{...e,text:a[ad]>160?a[aQ](0,159)+"…":a}}),{name:n,...i}=e
await game.currentState.update({trackers:{"Next canon event":{...i,fields:e[aS].map(e=>e===t?{...e,items:a}:e)}}})}catch(e){}}else{const e=a[aj](e=>"route"===e[cx]&&r(e)||cA===e[cx]&&e.where[ah](je[cA])).sort((e,t)=>t[cy]-e[cy])[0]
if(e&&e[cy]>0){const t=await game.roll("1d6",{reason:"Canon danger in these waters (it comes on "+e[cy]+cw}),a=null!=t[cu]?t[cu]:t.value
Ga=a,a<=e[cy]&&(Ja=[e.id,e[cx],e.slugs[bc]("+")][bc](bu),Ha={at:Va,meet:e.meet,how:cA===e[cx]?"at sea":"on the route"},ia[ax]("Canon danger: "+e.meet+". It finds the crew "+(cA===e[cx]?"during this leg or on landfall at ":"near ")+Va+a8))}}Ha&&Ka&&ia[ax]("The pursuers and the canon danger meet the crew in the same scene.")}catch(e){Ha=null}const qa=!_&&Wa[ad]?await Le({ship:ft[ao],elapsedDays:[],ms:Math.max(1,2e3-(Date.now()-m))}):{}
qa.crew?.[ad]&&ia[ax]("Sheets: "+qa.crew[bc]("; ")+a8)
const Ya=Pa?null:Re(da,ca),Xa=Math.max(0,Bt-Ia)*Ta,Qa=Bt*Ta
!ha||fa&&pa.no||await xe(game,c,{ship:{slug:ft[ck],referenceId:ft[af],fileTypeSlug:av},from:ha[af],n:fa?1:0})
const Za=_?.[ay]?{id:_.id,autoLeg:pt?mt:null,player:ke[af],deck:$t||ft[ao],watch:0,span:Math[bO](60*xa),along:0,out:0,clock:Fe(w[aY]),lost:au===la,pursuit:Ka,dangerKey:Ja,island:a$===Ha?.how?Ha:null,danger:Ha&&a$!==Ha.how?Ha.meet:null}:null,en={...Za?{manual:Za}:{danger:Ha,dangerKey:Ja,pursuit:Ka},ship:ft[ao],vesselId:ft[af],from:da,port:ga,destination:je[ab],landfall:ca,landfallId:wa,hours:xa,start:qt,turn:game.currentTurn,points:Ya,pin:null,day:null,started:!!at||!!ie,berth:ha?.[af]||null,rationDays:Qt,...ie?{rationStart:Xt}:{},cook:Ia,training:je[aN]?{...je[aN],sea:je[cA]}:null,...Pa?{unseen:{log:Oa}}:{},...ya?{goal:ya}:{},..._?{departure:{shipChanges:va,stations:Aa,onDeck:Lt}}:{}}
if(Za||(en.rolls=na.map(ot),Ga&&(en.seaRoll=Ga)),await et(en,$t),await $e(game,De,en),await xe(game,bS,null),await xe(game,"Voyage underway",ft[ao]),_){await $e(game,aq,null),await He(game,"Starting "+_.id)
const e=ke[aD]||{}
await N(ke,e,(e[aG]||[])[aj](e=>e!==_.mark))}const tn=_&&!ie?Ge(ga):null,an=(tn?"Send next_call first with only its named inputs. Once clear, resume the voyage. ":"")+Ct
return Za?{manual:!0,aboard:Bt,stations:na,surprised:!oa,...Za[au]?{}:{hours:xa},next_call:tn,tell_them:o(ke)+"Steer by hand. "+an+" Sail keeps time."+(Za[au]?" Lost. Keep landfall hidden.":"")+Ut}:{pursuit:Ka,danger:Ha,run_again:qa[bL]||null,next_call:tn,leg:mt,difficulty:ta+" ("+je[cA][al]("_",a7)+("calm"!==je[aL]?b_+je[aL]:"")+")",stations:na,course:{fast:"ahead of time",on:cv,off:"off course",lost:"wrong island"}[la],landfall:ca,landfall_id:wa,travel_to:ya?ya.id||ya[aB]:wa||ca||null,directions:ht,log_pose:Oa||(ja?"Unchanged: "+ja:null),hours:xa,surprised:!oa,condition:Sa,aboard:Bt,fast_stores:_?{food:Xa,water:Qa,short:Ma<Xa||Na<Qa}:null,rations:"Stores are charged as time passes.",tell_them:_?o(ke)+an+(Pa?" Keep landfall hidden until land is in sight.":"")+Ut:(/^the /i[a_](ft[ao])?"":cJ)+ft[ao]+" sails for "+je[ab]+". "+ia[bc](a7)}}
