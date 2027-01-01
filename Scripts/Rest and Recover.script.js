// $craft {"referenceId":"01a1e335-8ada-782c-b71d-5fa7bd9bf70c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="toLowerCase",ad="$referenceId",af="operationAvailability",ag="includes",ah="breather",ai="character",aj="filter",ak="fileTypeSlug",al="night",am="marks",an="name",ao="isPlayer",ap="dead",aq="$name",ar="conditions",au="stringify",av="replace",aw="captured",ax="max_hp",ay="place",az="meal",aA="temporary_effects",aB="people",aC="defeat",aD="update",aE="Fight return",aF="push",aG="test",aH="max_stamina",aI="None yet.",aJ="Defeat",aK="scene_state",aL="vital_status",aM="trackers",aN="last_recovery_scene",aO="party",aP="startsWith",aQ="slice",aR="winners",aS="relationships",aT="health_increment",aU="status",aV="capture",aW="medic",aX="entries",aY="fields",aZ="Scene cast",a$=", ",a_="pendingPurpose",a0="some",a1="Rest and Recover with pause ",a2="file",a3="base_image",a4="Captors",a5="Defeat update",a6="time",a7="Incapacitated",a8="If the player does nothing",a9="World update",ba="lasting_form",bb="details",bc="find",bd="npc",bf="active",bg="This episode",bh="join",bi="starting_valor",bj="monster",bk="person",bl="fighter",bm="active_form",bn="applied",bo="stamina",bp="Still down",bq="split",br="text",bs="recovery",bt="flaw_files",bu="available",bv="Character",bw="trackers_ended",bx="Quest log",bz="Next beat",bA="update_key",bB="Rematch",bC="number",bD=".",bE="xp_next_level",bF="; ",bG="done",bH="label",bI="New acquaintance",bJ="Question",bK="enemy",bL="down",bM="Voyage underway",bN="tracker",bO="concat",bP="affection",bQ="|",bR="Player faction",bS="Current season",bT="A sign to show",bU="skill_files",bV=" ",bW="Start a Fight",bX="level",bY="faction",bZ="lines",b$="fast-healing",b_="Day ",b0="Fight Weaken",b1="defense_roll_bonus",b2="chosen",b3="played",b4="none written",b5="Last outcome",b6="jobs",b7="fight",b8="Wounded",b9="skill",ca="stamina_increment",cb="floor",cc="Fight Boost",cd="neutralized",cf="Down at sea",cg="this island",ch="Sail voyage",ci="kind",cj="keys",ck="effective_skills",cl="; cleared ",cm="Main quest",cn="fed",co="trim",cp="exec",cq="purpose",cr="Promoted",cs="touched",ct="Camp bond",cu="resolving",cv="Opponents",cw=":yes",cx="well-fed",cy="prisoners",cz="kill",cA="ally",cB="history",cC="Episode ",cD="$slug",cE="finale:",cF="clock",cG="isSafeInteger",cH="neutral",cI="Reserves",cJ=" lives.",cK="records",cL="$fileTypeSlug",cM="episodes",cN="question",cO="written"
const e="Valor combat",t=[e,"Challenge Meter"],n="Script Memory",a=async(game,e)=>await game.files(n).get(n)||(e?await game.files(n).create({name:n,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),i=(game,e)=>(async(game,e,t)=>{const n=await a(game,!1),i=n&&n[am]&&n[am][t]
return null==i?null:JSON.parse(JSON[au](i))})(game,0,e),r=(game,e,t)=>async function(game,e,t,n){const i=await a(game,!0),r={...i&&i[am]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await i[aD]({[e]:r})}(game,am,e,t),s=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,o=e=>(e||[]).flatMap(e=>String(e)[bq](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aG](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),s[aG](e)&&!/^Day \d+: fought /[aG](e)?3:0)}})
function l(e,t){let n=[...e||[],t]
for(;n[aa]>3;){const e=o(n[aQ](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[br])[bh](bF)
for(;t()[aa]>600&&e[1]?.dated;)e.splice(e.indexOf(e[aj](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aQ](0,600),...n[aQ](2)]}return n}function c(e,t){const n=t[ad],a=String(t[cD]||"")[ac](),i=String(t[aq]||"")[ac]()
return(e||[]).findIndex(e=>e&&(e[bk]?.[ab]?e[bk][ab]===n:e[bk]?.slug?String(e[bk].slug)[ac]()===a:String(e[an]||"")[ac]()===i))}function d(e,t){const n=t[am]||{},a=t[b6]?.[a9]||n[a5],i=n[a9],r=n["Season finale"],s=n.Politics,[o,l]=String(n["World offer"]||"")[bq](bQ),c=[n["Sea offer"]||{turn:0},{turn:n[aJ]?.offered||0,key:n[aJ]?.key},...Object.values(n["World departures"]||{}),{turn:Number(o),key:"after "+l+" at turn "+o}].sort((e,t)=>t.turn-e.turn)[0],d=a?.key||c.turn&&c.turn>=(i?.turn||0)&&c.key
return(e.card_marks||[])[aj](e=>d&&d!==i?.key&&(e==="wu:"+d+cw||e==="wu:"+d+":no"||e[aP]("off:"+d+":"))||r?.[bA]&&!r[bG]&&(e===cE+r[bA]+cw||e===cE+r[bA]+":no"||e[aP]("off:"+r[bA]+":"))||s?.key&&e[aP]("pol:"+s.key+":"))}async function h(e,{applied:t,pause:n,queue:a,more:i,conditions:r,meal:s,origin:o,rested:l,clearChecks:c,clearMoves:h,me:u,stillDown:f}){const p={applied:t[aQ](0,12),pending:i?n:null,queue:a.map(e=>[e[an],cn===e[ci]||aW===e[ci]?e[ci]:bl===e[ci]]),conditions:r,...i?{origin:o}:{},...a[aa]&&(s.cook||s[aW]||s[bG][aa]||s.got)?{cook:s.cook,medic:s[aW],done:s[bG],got:s.got}:{}},m={jobs:{...e[b6],Recovery:p}}
c&&delete m[b6].Checks,h&&e[b7]?.moves&&(m[b7]={...e[b7]},delete m[b7].moves)
const g=e[am]?.[aZ]
if(i&&g?.[bs]?.paid?.t===o.turn){const t={...g[bs],paid:{...g[bs].paid,meal:n[0]}}
m[am]={...e[am],"Scene cast":{...g,recovery:t}}}else if(!i&&g?.[bs]){const{recovery:t,...n}=g
m[am]={...e[am],"Scene cast":n}}if(!i&&o.event?.who?.[aa]){const t=I(e[am]?.["Scene end"],{...o.event,t:o.turn})
m[am]={...m[am]||e[am],"Scene end":t}}if(l[aa]&&e[am]?.[b8]){const t={...e[am][b8]}
for(const e of l)e[ad] in t&&(e.hp>=e[ax]&&e[bo]>=e[aH]?delete t[e[ad]]:t[e[ad]]=o[cF]||null)
m[am]={...m[am]||e[am],Wounded:t}}if(i||!f&&!e[am]?.[bp]||(m[am]={...m[am]||e[am],"Still down":a1+f},f||delete m[am][bp]),o.battle&&!i){const t=o[aC]
m[am]={...m[am]||e[am]}
const{rematch:n}=o.battle,a=n?.at||o.battle.at
if(a&&n){const e={...m[am][bB]}
for(const[t,i]of Object[aX](e))e[t]=i[aj](e=>T(e[a6],n[a6])&&!n.rows[a0](n=>e.id===n.id&&(!n.token||t===a&&e.token===n.token))),e[t][aa]||delete e[t]
n.rows[aa]&&(e[a]=[...e[a]||[],...n.rows]),Object[cj](e)[aa]?m[am][bB]=e:delete m[am][bB]}const i=e[am]?.[aJ]
if(i?.ready||delete m[am][aJ],t?.[aO][aa]&&t[aR][aa]){i?.ready&&!i.gone&&null!=i.offered&&i.key==="defeat:"+i.id&&!m[am][a5]&&d(u?.[aK]||{},e)[ag]("wu:"+i.key+cw)&&(m[am][a5]={key:i.key,place:i[ay]}),m[am][aJ]=t
const n=e[b6]?.[aE]
n?.back&&n.back===t.at&&n.at===o.battle.at&&(m[b6][aE]={...n,lost:!0})}}await e[aD](m)}const u=(e,t)=>(e[bU]||[])[a0](e=>e&&e.key===t)||(e[ck]||e.skills||[])[a0](e=>e&&e[b9]&&(e[b9].slug===t||e[b9][cD]===t)),f=/parched|thirst|dehydrated|no water/i,p=e=>{const t=Number(String(e??"")[bq]("/")[0][co]())
return Number.isFinite(t)?t:0},m=e=>e[a0](e=>/hungry|no food|^starving$/i[aG](e))
function g(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,d=3===t&&r.cook&&!i&&!a,h=p(e.hp),u=p(e[ax]),f=p(e[bo]),m=p(e[aH]),g=p(e[aT]),y=p(e[ca])
let w=h,k=f,b=""
const v=e=>{b=b?b+bF+e:e}
if(i)b="thirst: rest restores nothing"
else if(4===t)w=a?h:u,k=a?s(m,f+l((m-f)/2)):m,a&&(b="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*g,c=a?l(e*y/2):e*y
w=s(u,h+i+(r[aW]&&!a&&e?g:0)),r[aW]&&!a&&e&&(b="treated by "+r[aW]+" (Field Medic): +1 Health Increment"),k=s(m,f+c),a&&(b="hungry: no Health, half Stamina"),n>0&&v("already recovered this scene")}if(d&&(k=m,v("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[ck]||e.skills||[])[a0](e=>e&&e[b9]&&(b$===e[b9].slug||b$===e[b9][cD]||/^fast healing$/i[aG](String(e[b9][an]||e[b9][aq]||""))))&&w<u){const e=l(1.5*g)
w=s(u,w+e),v("Fast Healing +"+e+" Health")}if(w>h&&(e[bt]||[])[a0](e=>e&&"slow-healing"===e.key)){const e=c((w-h)/2)
v("Slow Healing: half the Health back (+"+e+", not +"+(w-h)+")"),w=h+e}return{hp0:h,st0:f,maxSt:m,newHp:w,newSt:k,note:b,fed:d}}const y=e=>({key:cx,kind:"other",source:"Hearty Cooking ("+e+")",expires:"the next rest",stat_adjustments:[{stat:bi,amount:1}]})
function w(e){const t=e?.[bH]??e,n="string"==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cp](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ac]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return r=i,Number[cG](r)&&r>=0?i:null
var r}function k(e){const t=e%1440,n=Math[cb](t/60)
return b_+Math[cb](e/1440)+a$+(n%12||12)+":"+String(t%60).padStart(2,"0")+bV+(n<12?"am":"pm")}function b(e,t){const n=String(e||""),a=/\bday\s+(\d+)/i[cp](n),i=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[cp](n)
if(!a||!i||!t)return null
const r=60*(i[3]?Number(i[1])%12+(/pm/i[aG](i[3])?12:0):Number(i[1]))+Number(i[2])+60*t,s=Number(a[1])+Math[cb](r/1440),o=r%1440,l=Math[cb](o/60)
return b_+s+a$+((l+11)%12+1)+":"+String(o%60).padStart(2,"0")+bV+(l<12?"am":"pm")}const v=e=>/\b(?:[5-9]|1[01]):\d\d am$/[aG](String(e||""))
function _(e){const t=e[ay],n=t&&(t[a2]&&(t[a2][ab]||t[a2].slug)||t[an])||"here"
return String(n)[ac]()[aQ](0,90)}async function S(game,e){const t={}
return e[bm]&&e[ba]&&e[bm]!==e[ba]?(t[bm]=e[ba],e[a3]&&e[a3].url&&(t.image=e[a3],t[a3]={}),t):t}async function x(e,t){const n={}
for(const e of[a3,"image"])e in t&&(n[e]=t[e],delete t[e])
if(await e[aD](t),Object[cj](n)[aa])try{await e[aD](n)}catch(e){if(e&&"WAITING_FOR_PLAYER"===e.code)throw e}}function $(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function I(e,t){return e?e.next?{...e,next:I(e.next,t)}:e[ay]&&t[ay]&&e[ay][an]!==t[ay][an]?{...e,next:t}:{...$(e,t),t:e.t,ok:e.ok||t.ok}:t}const j=e=>{const t=e&&e[bb]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cp](n??"")
return bC==typeof n?n:a?+a[1]:null}
function C(e,t){const n=t?.[bb],a=n?.leader,i={}
if(a>0&&"flunky"===e?.npc_type){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[a2]&&e&&(n?.[cc]||n?.[b0])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bq](a$))if(t){const[e,n]=t[bq](bV)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bU]=t("Fight skills",e[bU]),i[bt]=t("Fight flaws",e[bt]),i.defense=n["Fight Defense"]??e.defense,i.resistance=n["Fight Resistance"]??e.resistance,i.move=n["Fight Move"]??e.move,i[b1]=(e[b1]||0)+(n["Fight Defense rolls"]||0)}return Object[cj](i)[aa]?Object.create(e,Object.fromEntries(Object[aX](i).map(([e,t])=>[e,{value:t}]))):e}const R=e=>e&&!e[ao]&&bK===e.side&&!e.out&&(j(e)??1)>0,T=(e,t)=>null!=e&&null!=t&&Math[cb](e/1440)===Math[cb](t/1440),N=e=>e&&!e[ao]&&bK===e.side&&(!e.out||bL===e.out),O=e=>e&&!e[a2]&&e.of?.[ab]&&e.of[ab]+bQ+e[an][ac]()[av](/ \d+$/,"")
function D(e){const t=new Set(e[aX].map(e=>e[an][ac]())),n=new Set(e[aX].map(e=>O(e[bk]))[aj](Boolean))
return e=>t.has(e[an][ac]())||n.has(O(e))}function P(e,t){const n=t[b6]?.[aE]
return n?.back&&n.at&&n.at===e[ay]?.[a2]?.[ab]?n:null}const F=e=>ap===e[af]||ap===e[aL]||e[ax]>0&&e.hp<=-e[ax]
function M(e){return"The victors decide by motive and opportunity. Pick one of "+e[aR].map(e=>e[an])[bh](a$)+". Run World Update with defeat_id "+JSON[au](e.id)+", victor their full name and defeat kill, capture or leave. Keep that decision with the victors."}async function A(game,e,t,n,a){const s=n[ad]
if(aw===n[af]){const e=t[aB][bc](e=>e[a2]?.[ab]===s)
if(!e||bK===e.side||e.out&&bL!==e.out||a&&!a(s))return
if(!a&&/ in custody\.?$| in custody here\.$/[aG](t[cq]||"")){const e=await i(game,aJ)
if(aV===e?.result&&!e[aR]?.[a0](e=>e.id===s)&&(e.at?e.at===t[ay]?.[a2]?.[ab]:e[ay]===(t[ay]?.[an]||"")))return}await n[aD]({operationAvailability:bu})}if(!e[am]?.[a4]||!(s in e[am][a4]))return
const{[s]:o,...l}=await i(game,a4)||{},c=o&&await game.files("Faction").get(o),d=c?.[cy]||[],h=d[aj](e=>e.slug!==n[cD])
h[aa]<d[aa]&&await c[aD]({prisoners:h}),await r(game,a4,Object[cj](l)[aa]?l:null)}const W={character:"Character",npc:"NPC",monster:"Monster"},L=(e,t)=>t&&t[ad]===e.id&&!F(t)&&![aw,cd][ag](t[af])&&!(ai===e.type&&t.hp<=0),E="zero one two three four five six seven eight nine ten eleven twelve".split(" "),H=(()=>{const e="(?: (?:will|am going to|are going to|want to|would like to|decide to|just|now|then|all|both|finally))*",t="(?!(?:until|till|til|for|in|hours?|minutes?|days?|few|while|moment|bit|morning|evening|night|then|and)\\b)\\w+",n="(?: (?:here|there|together|soundly|well|now))?(?: (?:at|in|on|aboard|under|by) (?:the|our|my|a) "+t+"(?: "+t+"){0,2})?(?: (?:here|together|tonight))?",a="(?:(?:for )?(\\w+) hours?|((?:until|till|til) (?:the )?(?:next )?(?:morning|dawn|daybreak|sunrise|sunup)|(?:until|till|til) tomorrow(?: morning)?|(?:(?:for|through) )?the (?:whole )?night|all night|overnight))"
return[RegExp("^(?:(?:ooc|and|then|so|now|tonight|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)"+e+"(?: (?:go|head|walk|return|get|climb|lie|crawl|eat|lock|close|check|find|say)(?: "+t+"){0,6} (?:and then|and|then)(?: (?:i|we))?"+e+")? (go to sleep|go to bed|(?:am|are) going to bed|fall asleep|fall into bed|get some sleep|sleep|make camp|spend the night|get some rest|take a (?:short |quick )?(?:rest|nap|break)|rest)"+n+"(?: "+a+")?$"),RegExp("^(?:(sleep|rest)"+n+" )?"+a+"$")]})(),[q,J,U,B]=(()=>{const e=" (?:at|in|on|aboard|by|near) (?:(?:the|our|my|a) )?(?!(?:the|our|my|a|for|and|then|guard|watch|alert|contact|touch|hiding|disguise|jail|prison|character|position|line|course|trouble)\\b)\\w+(?: (?!(?:for|and|then|at|in|on|by|near)\\b)\\w+)?"
return[RegExp("^(?:(?:ooc|yes|yeah|and|then|so|now|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)(?: (?:will|just|all|both|are|am|are going to|am going to))*((?: (?:go to sleep|make camp|set up camp|camp out|take a (?:rest|break)|get some (?:rest|sleep)|(?:sleep|rest|camp|stay|relax)(?:ing)?|recover|eat|drink|fish|swim|train|play|and|then|here|there|together)|"+e+"){1,12})(?: for)?(?: the next)? (\\w+) (?:whole |full |more )?(days?|weeks?)(?: (?:here|there|together))?(?:"+e+")?(?: until the morning(?: of day \\d+)?)?$"),RegExp("^(?:(?:ooc|yes|yeah|ok|okay) )*(?:(?:rest|sleep|stay|camp)(?: (?:here|there))?(?:"+e+")? )?(?:for )?(\\w+) (days?|weeks?)$"),RegExp("^(?:(?:i tell \\w+ )?(?!(?:no|nobody|never|none|if|when|until|unless|but|not|or)\\b)(?:the (?:whole )?crew|\\w+) )?(?:(?:all|just|both) )?(?:eat|sleep|fish|swim|train|play|cook|drink|relax|camp|rest|recover|sing|dance|laugh|make camp|keep watch|keeps watch|keeps? an eye|watch(?:es)? the \\w+)(?:s|es)?(?: (?:well|together|here|there|a lot))?(?:(?:"+e+"| with \\w+)){0,3}$"),RegExp(e,"g")]})(),z=/^\W*(?:(?:so|now|ok|okay)\W+)*(?:let's|i'll|i'm going to) (?!take)/
export default defineScript({description:"Rests the Party and allies here: heals by the pause (breather +1 increment, meal +3, night to full), resets Valor, ends scene effects, forms and the fight and Challenge trackers, applies Hungry and Parched, says who can level up. Give hours (6+ a night, less a meal), or pause breather after a chase, a Challenge or break_off. It moves the scene's time itself. On run_again pass only pause_id.",beforeNarrationTrigger:"A chase, a Challenge or a broken-off fight ends, or the party rests, sleeps, eats, gets medical care or feasts.",input:{loss:{type:"string",optional:true,description:"Leave out. Fight sends its ID on a loss."},by:{type:"string",optional:true,description:"Leave out. Only Fight and World Update send this."},defeat_id:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},defeat:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},victor:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},pause:{type:"string",enum:["breather","meal","night"],optional:true,description:"breather: after a chase, Challenge or break_off. meal: medical care. night: banquet. Leave out when hours is given."},pause_id:{type:"string",optional:true,description:"Only the one a script gave you: on run_again, or with Fight's call for a breather. Else leave it out."},recovery_scene:{type:"string",optional:true,description:"Leave out. Only when a meal follows a breather in one scene: the same ID for both."},hours:{type:"integer",optional:true,minimum:1,maximum:168,description:"How long the rest lasted. Three days: 72. The script moves the time. A night with no hours ends in the morning."},who:{type:"array",items:{type:"string"},optional:true,description:"Who rests, by name. Default: the Party and allies with a sheet here; a breather skips Party members elsewhere."},clear_conditions:{type:"array",items:{type:"string"},optional:true,description:"Scene-length conditions to clear, e.g. Held, Aflame."},mid_conflict:{type:"boolean",default:false,description:"true when the conflict continues after this pause (a chase into a boarding fight): no recovery is given."}},async run({pause:n,pause_id:s,recovery_scene:o,hours:I,who:O,clear_conditions:Q,mid_conflict:V,loss:G,by:K,defeat_id:X,defeat:Y,victor:Z},{game}){const ee=Date.now()
let te=null,ne=null,ae=null,ie={cook:null,medic:null,done:[]}
if(V)return{tell_them:"No recovery: the conflict continues after this pause.",next_call:null,run_again:null}
s&&(s=function(e){const t=String(e||"")[co]()[av](/\|/g,"-")
if(t[aa]<=50)return t
let n=2166136261
for(let e=0;e<t[aa];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return t[aQ](0,42).trimEnd()+"-"+(n>>>0).toString(36)}(s)),o&&(o=String(o)[av](/\|/g,"-")[co]()[aQ](0,35))
const re=await game.currentState.get()
let se,oe,le=re[a6],ce=await a(game,!0)
if("rematch"===K)return async function(game,e,n){const a=[0,1,0,0],i={...n[am]},r={...i[bB]},s=e[ay]?.[a2]?.[ab],o=r[s],l=w(e[a6])
if(!o||null==l||e[aM][a0](e=>t[ag](e[an]))||n[b6]?.Recovery?.pending||n[b6]?.[bW]||n[b6]?.[a9]||i[aZ]?.[bs]?.hold||n[b7]?.now?.close)return{spent:a}
const c=[],d={},h={...i[b8]},u=new Map,p=new Set
for(const t of o){if(!T(l,t[a6]))continue
if(l-t[a6]<120){c[aF](t)
continue}const n=t.token,r=e[aB][bc](e=>n?e[an]===n:e[a2]?.[ab]===t.id)
if(!r||cH===r.side){c[aF](t)
continue}if(!N(r))continue
if(n){if(r[a2]||bj!==r.of?.[ak]||r.of[ab]!==t.id||i[cr]?.[n]||r[bb]?.["Wounded at"]!==k(t[a6])||j(r)!==t.hp||(r[bb][bo]??null)!==t.st)continue}else if(ai!==r[a2][ak]||w(h[t.id])!==t[a6]||p.has(t.id))continue
if(!u.has(t.id)){if(u.size>=12){c[aF](t)
continue}u.set(t.id,await game.files(n?"Monster":bv).get(t.id)),a[1]++}const o=u.get(t.id)
if(!o||o[ad]!==t.id)continue
const y=n?C(o,r):o,b=n?t.hp:y.hp,v=n?t.st:y[bo]
if(!(y[ax]>0)||null==b||b<=-y[ax]||r.out&&b>0||!n&&(F(y)||!["alive","dying"][ag](y[aL])||![bu,"deployed","seconded"][ag](y[af]||bu)))continue
const _=n?String(r[bb][ar]||"")[bq](","):y[ar]||[],S=n?{hp:b,stamina:v,max_hp:y[ax],max_stamina:y[aH],health_increment:y[aT],stamina_increment:y[ca],flaw_files:y[bt]}:y,{hp0:x,st0:$,newHp:I,newSt:R}=g(S,2,1,m(_),_[a0](e=>f[aG](e)),{}),O={}
if(I>x&&(O.hp=I),null!=v&&R>$&&(O[bo]=R),n){if(d[n]={details:{...O,"Wounded at":null}},x<=0&&O.hp>0)for(const[e,a]of Object[aX](i[cI]||{})){const r=a.wounded[bc](e=>e.at===s&&e.id===t.id&&e.token===n&&w(e[a6])===t[a6])
if(r){i[cI]={...i[cI],[e]:{...a,ready:a.ready+1,wounded:a.wounded[aj](e=>e!==r)}}
break}}}else p.add(t.id),Object[cj](O)[aa]&&(await y[aD](O),a[3]++),y.hp>=y[ax]&&y[bo]>=y[aH]?delete h[t.id]:h[t.id]=e[a6]
bL===r.out&&x<=0&&O.hp>0&&((d[r[an]]||={}).out=null)}return Object[cj](d)[aa]&&(await game.currentState.update({people:d}),a[0]++),c[aa]!==o[aa]&&(c[aa]?r[s]=c:delete r[s],Object[cj](r)[aa]?i[bB]=r:delete i[bB],i[b8]=h,await n[aD]({marks:i}),a[3]++),{spent:a}}(game,re,ce)
if(K||X||Y||Z)return async function(game,e,n,{by:a,defeat_id:s,defeat:o,victor:l},c){const d=await i(game,aJ),h=e=>({tell_them:e,next_call:null,run_again:null})
if(aC!==a||!s||d?.id!==s||![cz,aV,"leave"][ag](o))return h("No matching defeat. Run Do First.")
if(d.ready)return h("The victors' decision already stands. Run Do First.")
const u=e[b6]||{},f=e[b7]?.now
if(u.Recovery?.pending||u[bW]||[aE,"Fight spot"][a0](e=>game.currentTurn-u[e]?.n<=2)||f?.on||f?.close||f?.start||f?.next||n[aM][a0](e=>t[ag](e[an])))return h("Finish the current conflict and its recovery first. Run Do First.")
if(d[b2]&&(o!==d[b2]||l&&l!==d.victor&&n[aB][a0](e=>e[an]===l)))return h("Finish the saved decision first. Run Do First.")
const p=async()=>{const e={...d,gone:!0,ready:!0,result:d[cs]?d[b2]:"leave"}
return await r(game,aJ,e),{...h("The opportunity has passed. Continue the present scene."),ready:!0,result:e.result,gone:!0,dead:!!d[ap]}}
if(JSON[au](n[a6]||null)!==JSON[au](d[cF]))return p()
if(d.at?d.at!==n[ay]?.[a2]?.[ab]:d[ay]!==(n[ay]?.[an]||""))return p()
if(null!=d[a_]&&d[a_]!==(n[cq]||""))return p()
const m=t=>((e,t,n)=>t[aB][bc](t=>t[a2]?t[a2][ab]===e.id&&(bj!==e.type||e[an]===t[an]):t[an]===e[an]&&t.of?.[ab]===e.of&&(bd===e.type?n?.[t[an]]?.id===e.id:e.id===e.of)))(t,n,e[am]?.[cr]),g=d[aR][aj](e=>R(m(e))),y=d.victor||(1!==g[aa]||n[aB][a0](e=>e[an]===l)?l:g[0][an]),w=g[bc](e=>e[an]===y),k=w&&await async function(game,e){const t=W[e.type],n=t&&await game.files(t).get(e.id)
if(!L(e,n))return null
let a=n[bX]
return"NPC"!==t||a||!e.of&&!n[bj]||(a=(await game.files("Monster").get(e.of||n[bj]))?.level),{level:a,faction:bv===t?n.primaryFaction:"NPC"===t?n[bY]:null}}(game,w)
if(!k){if(d[bZ]?.[aa])return I(aV===o?"The victors took prisoners here. The roundup has ended.":"The attempt to finish off the fallen has ended.")
if(d[b2]||!g[aa])return p()
const e=new Set
for(const[t,n]of Object[aX](W)){const a=g[aj](e=>e!==w&&e.type===t)
if(!a[aa])continue
const i=await game.files(n).getMany(a.map(e=>e.id))
a.forEach((t,n)=>{L(t,i[n])&&e.add(t)})}return e.size?(e.size!==d[aR][aa]&&(d[aR]=g[aj](t=>e.has(t)),await r(game,aJ,d)),h(M(d))):p()}const b=m(w)[an]
d[b2]=o,d.victor=w[an],d[bZ]||=[],d.next||=0
let v=0
const _={},S=[],x={}
for(;d.next<d[aO][aa]&&v<4&&(!v||Date.now()-c<900);){const e=d[aO][d.next++],t=m(e)
if(v++,!t||ap===t.out||aw===t.out||bK===t.side||e.player!==!!t[ao])continue
const n=await game.files("Character").get(e.id)
if(!(!n||n[ad]!==e.id||F(n)||aw===n[af]||n.hp>e.after||n[aK]?.[aN]!==e.rest)){if((d[cs]||=[])[aF](t[an]),aV===o)await n[aD]({operationAvailability:aw}),_[t[an]]={out:aw},S[aF](n[cD]),x[n[ad]]=k[bY]?.[ab]||null,d[bZ][aF](t[an]+" is in custody.")
else if(cz===o)if(e.hp<0&&e.hp>-e.max&&k[bX]&&e[bX]&&!e.rising){const a=n.kit_files?.[a0](e=>e?.keywords?.[ag]("revive-revive-fruit")),i=await scripts.fightRoster({by:"f5x",fate:{name:t[an],attacker:b,after:e.hp,max:e.max,safe:k[bX]-e[bX]>=5,...a?{}:{sheet:n[aq]}}})
if(i[ap]&&a){d[bZ][aF]("Apply the Revive-Revive Fruit's one return and any costs for "+t[an]+" before ruling on final death. Check whether it was already spent.")
continue}if(d[bZ][aF](t[an]+(i[ap]?" dies.":cJ)),i[br][aP]("Deathblow")&&(d.rolls||=[])[aF](i[br]),i[ap]){await n[aD]({hp:-n[ax],operationAvailability:ap}),_[t[an]]={out:ap},t[ao]&&(d[ap]=!0),n.kit_files?.[a0](e=>e?.keywords?.[ag]("devil-fruit"))&&d[bZ][aF]("Run Loot with source freed, owner "+n[aq]+" and key "+JSON[au](n[aq]+" dies")+bD)
continue}}else d[bZ][aF](t[an]+cJ)
n.hp<=0?(d[bL]||=[])[aF](t[an]):aV!==o&&bL===t.out&&(_[t[an]]={out:null})}}if(S[aa]&&k[bY]?.[ab]){const e=await game.files("Faction").get(k[bY])
if(e?.[ad]===k[bY][ab]){const t=[...e[cy]||[]]
for(const e of S)e&&!t[a0](t=>t.slug===e)&&t[aF]({slug:e,held_at:n[ay]?.[an]||"At the scene",taken_turn:game.currentTurn})
t[aa]!==(e[cy]||[])[aa]&&await e[aD]({prisoners:t})}}if(S[aa]&&await r(game,a4,{...await i(game,a4),...x}),d.next<d[aO][aa])return Object[cj](_)[aa]&&await game.currentState.update({people:_}),d[a_]=n[cq]||"",await r(game,aJ,d),{tell_them:"The decision is still being applied. Wait to tell it.",run_again:"Run World Update again with defeat_id "+JSON[au](d.id)+", victor "+JSON[au](d.victor)+" and defeat "+d[b2]+bD}
if(!d[cs])return p()
for(const e of g)_[m(e)[an]]={side:cH}
const $=b+" holds "+d[cs][bh](a$)+" in custody here."
return I(aV===o?$[aa]<=300?$:b+" holds the prisoners here in custody.":cz===o?"After the defeat, "+b+" tried to finish off the fallen. The fighting has stopped.":b+" leaves the beaten crew where they fell. The fight is over.",_)
async function I(e,t){return await game.currentState.update({purpose:e,...t&&{people:t}}),delete d[a_],await r(game,aJ,{...d,ready:!0,result:o}),{tell_them:e+(d[bZ][aa]?bV+d[bZ][bh](bV):"")+(d.rolls?.[aa]?" Table talk only. "+d.rolls[bh](bV):"")+" Open the changed scene here. Describe the aftermath from outside the fallen party."+(d[bL]?.[aa]?" Still down — "+d[bL][bh](a$)+". After the optional card, show how help could reach them. Wait for safe care before any further rest.":""),ready:!0,result:o,dead:!!d[ap]}}}(game,ce,re,{by:K,defeat_id:X,defeat:Y,victor:Z},ee)
const de=ce[b6]?.Recovery||{applied:[],pending:null,queue:[],conditions:[]},he=de.pending
let ue=_(re)+"@"+(re[a6]?.[bH]||re[a6]||"")
const fe=re[aM][bc](e=>t[ag](e[an])),pe=fe&&fe[aY][bc](e=>"Fight ID"===e[bH]),me=(await game.messages()).at(-1),ge="player"===me?.role&&me.turn>=game.currentTurn-1?me:null
let ye=!1
const we=!(n||I||s||G||(O||Q||[])[aa])
if(!he&&!fe&&ge&&(we||I||al===n||az===n)){const e=de[bn][bc](e=>e.said===ge.turn),t=we&&await async function(e,t,n){const a=e[aB][bc](e=>e[ao]),i=String(t?.[br]||"")[ac]()[av](/[‘’]/g,"'"),r=w(e[a6])
if(!a||![a[an],a[a2]?.[an]][ag](t?.[ai])||t.truncated||/\bwake\b/[aG](i))return null
let s=!1,o=!1,l=!1,c=!1
const d=new Set,h=/^\s*["“]([^"“”]*)["”]\s*$/[cp](i)?.[1],u=(h??i[av](/["“][^"”]*["”]/g,bD))[bq](/(?<=[!?;\n]|\.(?!\d))/),f=e=>e[av](/let's/g,"let us")[av](/'ll\b/g," will")[av](/\bi'm\b/g,"i am")[av](/\bwe're\b/g,"we are")[av](/[^a-z0-9'-]+/g,bV)[co](),p=!n&&function(e,t,n){const a=e[bq](/(?<=[!?;\n]|\.(?!\d))/)[aj](t)
let i=0
const r=(e,t)=>(+e||(/^an?$/[aG](e)?1:E.indexOf(e)))*(/^week/[aG](t)?7:1)
for(const e of a){if(/\?/[aG](e))return null
const s=t(e),o=q[cp](s),l=!o&&!n&&1===a[aa]&&J[cp](s)
if(o||l){if(i||o&&(!/\b(?:sleep|rest|camp|recover|relax|stay)(?:ing)?\b/[aG](o[1][av](B,""))||n&&!z[aG](e)))return null
if(i=o?r(o[2],o[3]):r(l[1],l[2]),!(i>0&&i<=7))return null}else{if(i&&/^(?:then|after that|afterwards)\b/[aG](s)&&!/\b(?:days?|nights?|weeks?|hours?|minutes?|morning|noon|midday|evening|midnight|tonight|tomorrow|dawn|dusk|sunrise|sunset|clock|[ap]m|now|again|maybe|if|until|till|before|but|instead|actually|rest|sleep|not?)\b|n't\b/[aG](s))continue
if(!/^(?:i (?:say|grin|smile|nod|laugh)|good ?night|yes|yeah|ok|okay|(?:i am|we are)(?: all)?(?: so| very)? (?:tired|exhausted|hurt|wounded))$/[aG](s)&&!e[bq](/,|\band\b/).map(t)[aj](Boolean).every(e=>U[aG](e)))return null}}return i?{pause:al,hours:24*i}:null}(h??i[av](/["“][^"”]*["”]/g,e=>/\?|\b(?:no|not|wait|but|first|then we leave)\b|n't\b/[aG](e)?" x?.":bD),f,null!=h)
if(p)return p
for(const e of u){const t=f(e),n=!/\?/[aG](e)&&(null==h?H[0][cp](t)||H[1][cp](t):z[aG](e)&&H[0][cp](t))
if((n||s)&&/\b(?:in the|next) morning\b|\btomorrow\b/[aG](t)&&(c=!0),n)l=!1
else if(t&&!/^(?:good ?night|sleep well|sweet dreams|(?:then )?in the morning|(?:the )?next morning|tomorrow)\b/[aG](t)){if(/\?|\b(?:hours?|minutes?|noon|midnight|until|till|sleep|rest|bed|camp)\b/[aG](t+e[aQ](-1)))return null
l=!0}if(!n)continue
const[,a,i,r]=n,u=i&&(+i||(/^an?$/[aG](i)?1:E.indexOf(i)))
if(i&&!(u>0&&u<=48))return null
if(u)d.add(u)
else if(r||!/^rest$|some rest|take a/[aG](a))s=!0
else{if(!/take a/[aG](a))return null
o=!0}}const[m=(s?0:o?1:-1)]=d
return l||m<0||d.size>1||m&&m<6&&s?null:{pause:m&&m<6?az:al,...(m||!m&&null!=r&&r%1440>=300&&r%1440<720&&!c)&&{hours:m||8}}}(re,ge,!!ce[am]?.[bM])
if(e&&(we||e.heard)&&(al!==t?.pause||!e.note[aP]("meal:")||e.heard))return{duplicate:!0,pause_id:e[br],tell_them:"The rest the player asked for is already given. Continue the scene.",next_call:null,run_again:null}
t&&(({pause:n,hours:I}=t),ye=!0)}let ke=!1
n||!I||he||(n=I>=6?al:az),n||!fe||he||(n=ah,ke=!0)
const be=s?String(s)[co]():null
ne=be||(pe&&ah===n?pe[br]+"-rest":null)
const ve=!fe&&!/-rest$/[aG](ne||"")&&ce[am]?.[aZ]?.[bs]?.paid,_e=ve&&(he?he[0]===ve[az]:ve.t===Number(game.currentTurn||0)),Se=ve&&!s&&re[a6]&&ve[a6]===re[a6]
if((_e||Se)&&!he&&!I&&(!n||ah===n))return{duplicate:!0,tell_them:"This scene's recovery was already recorded. Health and Stamina stay as they are.",next_call:null,run_again:null}
if(!he||ne&&he[0]!==ne){const e=(e,t)=>e.note===t+":"+ue||ah===t&&!!re[a6]&&/-rest$/[aG](e[br])&&/^breather:/[aG](e.note)&&e.note.endsWith("@"+re[a6]),t=de[bn][bc](t=>ne?t[br]===ne:!fe&&e(t,n))
if(t){const e=w(re[a6])
if(t===de[bn][0]&&Number[cG](t.untimed)&&t.untimed<game.currentTurn&&az===n&&!he&&!fe&&!s&&I>0&&I<6&&null!=e&&T(e,e+60*I)){const n=k(e+60*I),a={text:t[br],note:"meal:"+_(re)+"@"+n,state:bG,...ge&&{said:ge.turn,...ye&&{heard:ye}}}
return await game.currentState.update({time:n}),await ce[aD]({jobs:{...ce[b6],Recovery:{...de,applied:[a,...de[bn][aQ](1)]}}}),{duplicate:!0,pause_id:t[br],tell_them:"The meal already applied. Only the time changed to "+n+bD,next_call:null,run_again:null}}const a=a1,i={breather:az,meal:al}[n]
if(ce[am]?.[bp]===a+n){const{"Still down":e,...r}=ce[am]
if(await ce[aD]({marks:i?{...r,"Still down":a+i}:r}),i)return{duplicate:!0,pause_id:t[br],tell_them:"This "+n+" was already taken here. Still down: run "+a+i+bD,next_call:"Run "+a+i+bD,run_again:null}}return{duplicate:!0,pause_id:t[br],tell_them:"This pause already applied. Recovery and Time stay as they are. Continue the scene.",next_call:null,run_again:null}}if(he)throw new Error('Another rest is still being applied. Run Rest and Recover again with pause_id: "'+he[0]+'". Then run this one.')
if(!n&&de[bn][a0](t=>e(t,ah)))return{duplicate:!0,tell_them:"The short rest here is already given (Fight gives it when it closes a fight). Go on with the scene. Give hours only when the crew really rests.",next_call:null,run_again:null}
if(!n)throw new Error('Say how long the rest is. Run Rest and Recover again with hours: <whole hours> (6 or more is a night, three days are 72). If the player gave no length, ask them: hours, days, or until morning. After a chase, a Challenge or a fight ended with break_off, run it with pause: "breather" and no hours. When Fight closed the fight, the crew has already rested.')
ne=ne||"rest-"+game.currentTurn+"-"+n,ah===n&&!I&&re[aB][a0](e=>e[ao]&&e.out&&ap!==e.out)&&(I=1)}else[ne,n,I,o]=he,te=de.queue.map(([e,t])=>({name:e,kind:cn===t||aW===t?t:t?bl:aO,key:ne})),ie={cook:de.cook||null,medic:de[aW]||null,done:(de[bG]||[])[aQ](),got:de.got},Q=de[ar]
if(!te){const r=I||(al===n?8:0),s=al!==n||I?b(re[a6],r):function(e){const t=b(e,8),n=/\bday\s+(\d+)\D+(\d{1,2}):\d{2}\s*(am|pm)?/i[cp](String(e||""))
return t&&n&&!v(t)?(n[3]?Number(n[2])%12+(/pm/i[aG](n[3])?12:0):Number(n[2]))<6?t:b_+(Number(n[1])+1)+", 7:00 am":t}(re[a6])
s&&(le=s)
const o=r?s?"Time: "+s+(s===b(re[a6],r)?" ("+r+" hours later).":" (the next morning)."):"Move the time "+r+" hours on.":null
let l=O&&O[aa]?O[aQ]():[]
const c=[],d=re[aB]||[],h=ah===n&&d[aa],u=(re[aM][bc](e=>"Party"===e[an])?.[aY]||[])[aj](e=>cK===e[ci]&&bR!==e[bH]).flatMap(e=>(e[aX]||[]).map(e=>e.ref))[aj](e=>e?.[an]),f=e=>String(e)[co]()[ac](),p=new Set(h?u[aj](e=>!d[a0](t=>e[ab]?t[a2]?.[ab]===e[ab]:f(t[an])===f(e[an]))).map(e=>f(e[an])):[]),m=e=>p.has(f(e[an]))||G&&e[a2]?.[an]?e[a2]?.[an]:e[an]
if(l[aa]){if(c[aF](...l[aj](e=>p.has(f(e)))),l=l[aj](e=>!p.has(f(e))),!l[aa])return{tell_them:"Not here, so no breather: "+c[bh](a$)+bD,next_call:null,run_again:null}}else{const t=e=>l[a0](t=>f(t)===f(e)),a=e=>{!e||p.has(f(e))||t(e)||l[aF](e)}
for(const e of d)e[ao]&&a(m(e))
for(const e of u){const n=e[an]
t(n)||c[ag](n)||(p.has(f(n))?c[aF](n):l[aF](n))}const i=ah===n&&fe?.[an]===e&&fe[aY][bc](e=>"order"===e[ci])?.[aX]
for(const e of d){if(i?.[aa]&&!i[a0](t=>t[an]===e[an]))continue
const t=e[a2]&&(e[a2][ak]||e[a2][cL])
cA!==e.side||e.of||!e[a2]||t&&ai!==t||a(m(e))}}if(!l[aa])throw new Error("Nobody to rest: no Party tracker and no names. Run Rest and Recover again with pause: "+n+' and who: ["<each name>"].');(ce[b7]?.affected?.[aa]||re[aB][a0](e=>e[bb]?.[cc]||e[bb]?.[b0]))&&(await scripts.fightMoves({by:"f5x",timed:JSON[au]({end:!0})}),ce=await a(game,!0))
const g={}
for(const e of re[aM])t[ag](e[an])&&(g[e[an]]=null)
const y=fe?await game.currentState.turnOrder():null,S={}
y?.[bN]===e&&(se={at:re[ay]?.[a2]?.[ab]||null},ah===n&&pe?.[br]&&(se.rematch=function(e,t,n,a){const i=w(e[a6])
if(null==i||!e[ay]?.[a2]?.[ab])return
const r=[],s=D(n)
for(const n of e[aB])if(N(n)&&s(n))if(ai===n[a2]?.[ak]){const e=n[a2][ab]
e&&w(t[am]?.[b8]?.[e])===i&&r[aF]({id:e,time:i})}else if(!n[a2]&&bj===n.of?.[ak]&&n.of[ab]&&!t[am]?.[cr]?.[n[an]]){const e=j(n)
if(null==e||n.out&&e>0)continue
const t=k(i)
r[aF]({id:n.of[ab],token:n[an],time:i,hp:e,st:n[bb]?.[bo]??null}),(a[aB]||={})[n[an]]={details:{"Wounded at":t}}}return{time:i,rows:r,at:P(e,t)?.back||e[ay][a2][ab]}}(re,ce,y,S)),ah===n&&G&&G===pe?.[br]&&!await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ay]?.[a2]?.[ab]&&(await i(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e[a6])}(game,re)&&(oe=function(t,n,a,i,r){const s=n[b7]?.now?.close
if(!i||!s?.lost||s.id!==i||!s.saw||a?.[bN]!==e||/\b(?:spar(?:ring)?|practice (?:bout|fight)|friendly (?:duel|match|bout|fight)|training (?:bout|fight|match)|tournament|combat trials|retreat|withdrawal)\b/i[aG](t[cq]||""))return null
const o=D(a),l=[],c=[]
for(const e of t[aB]){const t=e[an],a=e.of?.[ab],i=e[a2]
if(o(e))if(e[ao]||cA===e.side)ai!==i?.[ak]||ap===e.out||l[a0](e=>e.id===i[ab])||l[aF]({name:t,sheet:i[an]||t,id:i[ab],player:!!e[ao]})
else if(R(e)){const r=n[am]?.[cr]?.[t]?.id,s=i?.[ab]||r||a
s&&c[aF]({name:t,id:s,...ai===i?.[ak]&&{sheet:i[an]||t},type:i?.[ak]||(r?bd:e.of[ak]),...a&&{of:a}})}}if(!c[aa]||!l[aa]||!t[aB][a0](e=>e[ao]&&o(e)))return null
const d=P(t,n)
return{id:i,turn:r,time:t[a6]||null,place:(d?d[an]:t[ay]?.[an])||"",at:d?.back||t[ay]?.[a2]?.[ab]||null,party:l,winners:c,ready:!1}}(re,ce,y,G,game.currentTurn)))
const x=y?y[aX][aj](e=>ai===e[bk]?.[a2]?.[ak]).map(e=>m(e[bk]))[aj](e=>e&&!p.has(f(e))):[]
y&&t[ag](y[bN])&&(S.turnOrder=null,delete g[y[bN]]),Object[cj](g)[aa]&&(S[aM]=g),s&&(S[a6]=s,ue=_(re)+"@"+s),Object[cj](S)[aa]&&await game.currentState.update(S)
const $=l.map(e=>String(e)[ac]()),C=x[aj](e=>!$[ag](String(e)[ac]()))[aQ](0,15)
te=l.map(e=>({name:String(e),kind:aO,key:ne}))[bO](C.map(e=>({name:String(e),kind:bl,key:ne}))),ae={trackers_ended:Object[cj](g)[bO](y&&t[ag](y[bN])?[y[bN]]:[]),time:o,away:c}}let xe=he&&de.origin
if(xe?.[aC]&&(xe=JSON.parse(JSON[au](xe))),!xe){const e=(re[aB]||[])[bc](e=>e[ao]),t=e?.[a2]?.[ab],a=new Set([e?.[an],e?.[a2]?.[an]][aj](Boolean).map(e=>String(e)[ac]())),i=[]
if(al===n){const e=new Set,n=new Set,r=(r,s,o)=>{const l=bd===s?bd:ai,c=String(o||"")[ac]()
r&&r===t||c&&a.has(c)||(r?e.has(r):!c||n.has(c))||(r&&e.add(r),c&&n.add(c),i[aF]({...r&&{id:r},type:l,name:o||""}))},s=new Set(te[aj](e=>aO===e[ci]).map(e=>String(e[an])[ac]()))
for(const e of re[aM][bc](e=>"Party"===e[an])?.[aY]||[])if(cK===e[ci]&&bR!==e[bH])for(const t of e[aX]||[]){const e=t.ref,n=e?.[ab]||e?.[a2]?.[ab]||e?.[a2],a=e?.[ak]||e?.[a2]?.[ak]||ai
if(![ai,bd][ag](a))continue
const i=(re[aB]||[])[bc](t=>n&&t[a2]?.[ab]===n||e?.[an]&&String(t[an])[ac]()===String(e[an])[ac]());(i||e?.[an]&&s.has(String(e[an])[ac]()))&&r(n||i?.[a2]?.[ab],i?.[a2]?.[ak]||a,e?.[an]||i?.[a2]?.[an]||i?.[an])}for(const e of re[aB]||[]){if(e[ao]||cA!==e.side||!e[a2])continue
const t=e[a2][ak]||e[a2][cL]||ai;[ai,bd][ag](t)&&r(e[a2][ab],t,e[a2][an]||e[an])}}if(xe={place:ue,clock:le,turn:Number(game.currentTurn||0),...ge&&{said:ge.turn,heard:ye},...se&&{battle:se},...oe&&{defeat:oe},...i[aa]>=2&&{crew:i},out:ah===n&&I>=1&&re[aB][a0](e=>e[ao]&&e.out&&ap!==e.out)},ah!==n){const e=ce[am]?.[aZ],t=function(e){const t=(e[aB]||[])[aj](e=>!e.hidden||"unseen"!==e.hidden.how)
return{place:e[ay]&&{name:e[ay][an],file:e[ay][a2]||null},time:e[a6],present:t.map(e=>e[an]),who:t[aj](e=>!e[ao]&&e[a2]&&[ai,bd][ag](e[a2][ak])).map(e=>e[an]),facts:[]}}(re)
xe.event=e?.record&&e.record[ay]?.[an]===t[ay]?.[an]?$(e.record,t):t}}le=xe[cF]
let $e=null
const Ie=re[aB][bc](e=>e[ao])?.[a2]?.[ab],je=[],Ce=[],Re=[],Te=[],Ne=[],Oe=[],De=[],Pe=ah===n&&!I&&/-rest$/[aG](ne)
let Fe=0,Me=0,Ae=Date.now()
const We=az===n||al===n&&I>=24
if(We&&!ie.got){const e=(e,t)=>(e[ar]||[])[a0](e=>!/ \(fight\)$/[aG](e)&&t[aG](e)),t=[],n=xe[aC]&&xe[aC][aO][bO](xe[aC][aR])
for(const a of await game.files("Character").getMany(te[aj](e=>aO===e[ci]).map(e=>n?.[bc](t=>t.sheet===e[an])?.id||e[an]))){const n=String(a?.[aK]?.[aN]||"")
if(!a||ap===a[aL]||ap===a[af]||n[ag](bQ)&&n[bq](bQ)[0]===ne)continue
const i=e(a,/^(no food|hungry|starving$)/i),r=e(a,/^(no water|parched)/i);(i||r)&&t[aF]([a[aq],i,r])}const a=t[aj](e=>e[1])[aa],i=t[aj](e=>e[2])[aa],{took:r}=t[aa]?await scripts.sailPlan({by:"sail",ship:"",restock:{food:-a,water:-i,fed:1}}):{}
let s=r?r.food:a,o=r?r.water:i
ie.got=Object.fromEntries(t.map(([e,t,n])=>[e,[+(!t||s-- >0),+(!n||o-- >0)]]))}for(;Fe<te[aa]&&(!ae||Ae-ee<900);){const e=te[aQ](Fe,Fe+(Pe?2:1)),t=xe[aC]&&xe[aC][aO][bO](xe[aC][aR]),a=await game.files("Character").getMany(e.map(e=>t?.[bc](t=>t.sheet===e[an])?.id||e[an]))
if(!Pe&&(Fe||ae)&&Date.now()-ee>=1700)break
Fe+=e[aa],Ie&&($e=a[bc](e=>e?.[ad]===Ie)||$e),De[aF](...e[aj]((e,t)=>!a[t]).map(e=>e[an]))
const s=a[aj]((t,n)=>t&&aO===e[n][ci])
for(const e of s)await A(game,ce,re,e,Pe&&(e=>!xe[aC]||xe[aC][aO][a0](t=>t.id===e)))
const l=xe[aC]
if(l)for(const e of a[aj](Boolean))(F(e)||e.hp<=0||[aw,cd][ag](e[af]))&&(l[aR]=l[aR][aj](t=>t.id!==e[ad]))
for(const t of a[aj]((t,n)=>t&&cn===e[n][ci]))(t[aA]||[])[a0](e=>cx===e.key)||(t[ar]||[])[a0](e=>f[aG](String(e)))||m(t[ar]||[])||(await t[aD]({stamina:t[aH],temporary_effects:(t[aA]||[])[bO]([y(ie.cook)])}),je[aF](t[aq]+": well fed by "+ie.cook+" (Hearty Cooking): Stamina "+t[aH]+"/"+t[aH]+", +1 Valor at the next fight's start"))
for(const t of a[aj]((t,n)=>t&&aW===e[n][ci])){if((t[ar]||[])[a0](e=>f[aG](String(e))||/hungry|no food|^starving$/i[aG](String(e))))continue
const e=Math.min(p(t[ax]),p(t.hp)+p(t[aT]))
await t[aD]({hp:e})
const n=l?.[aO][bc](e=>e.id===t[ad])
n&&(n.after=t.hp),je[aF](t[aq]+": treated by "+ie[aW]+" (Field Medic): Health "+e+"/"+p(t[ax]))}for(const e of s){if(ap===e[aL]||ap===e[af]){je[aF](e[aq]+": dead, no recovery")
continue}const t=e[aK]||{},a=String(t[aN]||""),s=a[ag](bQ)?a[bq](bQ)[0]:"",c=a[ag](bQ)?a[bq](bQ)[aQ](1)[bh](bQ):a,h=s&&/\|([134])$/[cp](c),w=h?c[aQ](0,-2):c
if(s===ne){je[aF](e[aq]+": already rested for this pause, nothing changed")
continue}const k=o||t.scene_id||"",b=k&&w===k?h?Number(h[1]):/:night$/[aG](s)?4:/:meal$/[aG](s)?3:1:_e&&ve.ids[ag](e[ad])?1:0,v=al===n?4:az===n?3:1,_=(e[ar]||[]).map(String)
let $=_[aj](e=>!/ \(fight\)$/[aG](e))
const I=[]
let j=!1
if(We){const t=e=>$[a0](t=>e[aG](t)),a=t(/^(no food|hungry|starving$)/i),i=t(/^(no water|parched)/i),[r,s]=(ie.got||{})[e[aq]]||[1,1],o=r&&t(/^starving/i),l=r&&s&&t(/^(no food|hungry|no water|parched)/i)
j=(a||i)&&r&&s&&$[ag](a7),$=$[aj](e=>!(r&&/^(no food|hungry|starving)/i[aG](e)||s&&/^(no water|parched)/i[aG](e))),o&&$[aF]("Starving (until a night's rest)"),r&&s?(l||o)&&I[aF]((o&&az===n?"fed: Hungry ends, Starving ends after a night's rest":"fed and watered: shortage ends")+(j?"; the collapse ends":"")):Ce[aF](e[aq]+" (no "+(r?"Water":s?"Food":"Food or Water")+" aboard)")}const C=m($),R=$[a0](e=>f[aG](e))
if(az===n&&!ie.cook&&u(e,"hearty-cooking")){ie.cook=e[aq]
for(const t of ie[bG])t!==e[aq]&&te[aF]({name:t,kind:cn,key:ne})}if(al!==n&&!ie[aW]&&u(e,"field-medic")){ie[aW]=e[aq]
for(const t of ie[bG])t!==e[aq]&&te[aF]({name:t,kind:aW,key:ne})}al===n||ie[bG][ag](e[aq])||ie[bG][aF](e[aq]),al===n&&$[a0](e=>/^starving \(until/i[aG](e))&&($=$[aj](e=>!/^starving \(until/i[aG](e)),I[aF]("rested: Starving ends"))
let{hp0:T,st0:N,maxSt:O,newHp:D,newSt:P,note:F,fed:M}=g(e,v,b,C,R,ie)
if(j&&(D=Math.max(D,p(e[aT]))),D>0&&$[ag](a7)){$=$[aj](e=>a7!==e),j||I[aF]("Incapacitated ends")
const t=await i(game,cf)||[],n=t[aj](t=>t!==e[aq])
n[aa]<t[aa]&&await r(game,cf,n[aa]?n:null)}const A={hp:D,stamina:P,valor:e[bi],temporary_effects:M?[y(ie.cook)]:[],scene_state:{...t,technique_uses:{},overdrives_used:[],card_marks:d(t,ce),last_recovery_scene:ne+bQ+k+bQ+Math.max(b,v)}},W=(e[aA]||[])[aa]
Object.assign(A,await S(0,e))
const L=[]
if(Q&&Q[aa]&&$[aa]){const e=Q.map(e=>String(e)[ac]())
for(const t of $)e[ag](t[ac]())&&L[aF](t)
$=$[aj](t=>!e[ag](t[ac]()))}$[bh](bQ)!==_[bh](bQ)&&(A[ar]=$)
const E=l?.[aO][bc](t=>t.id===e[ad])
E&&aw!==e[af]&&(E.hp=T,E.max=p(e[ax]),E[bX]=e[bX]||0,E.rising=(e[ar]||[])[ag]("Rising"))
const H=T,q=N
await x(e,A),p(e.hp)>p(e[ax])&&(await e[aD]({hp:p(e[ax])}),D=p(e[ax]))
const J=D>H?"+"+(D-H):D<H?"at max":"+0",U=P>q?"+"+(P-q):P<q?"at max":"+0",B=A[bm]?"; form back to "+e[ba]:"",z=(W?cl+W+" scene effect(s)":"")+(L[aa]?cl+L[bh](a$):"")+(I[aa]?bF+I[bh](bF):"")+(F?bF+F:"")
E&&E.max&&(E.after=e.hp,E.rest=e[aK]?.[aN]),Te[aF](e),Re[aF]({n:e[aq],hp:[H,D,p(e[ax])],st:[q,P,O]}),je[aF](e[aq]+bV+J+" Health ("+D+"/"+p(e[ax])+"), Stamina "+U+" ("+P+"/"+O+"), Valor "+e[bi]+B+z),e[bE]>0&&e.experience>=e[bE]&&Ne[aF](e[aq]+bV+e.experience+"/"+e[bE]+" XP (level "+e[bX]+" -> "+(e[bX]+1)+")")}const c=a[aj]((t,n)=>t&&bl===e[n][ci])
for(const e of c){if(!e)continue
const t={};(e[aA]||[])[aa]&&(t[aA]=[]),Object.assign(t,await S(0,e))
const n=e[aK]||{};(Object[cj](n.technique_uses||{})[aa]||(n.overdrives_used||[])[aa]||(n.card_marks||[])[aa])&&(t[aK]={...n,technique_uses:{},overdrives_used:[],card_marks:d(n,ce)}),Object[cj](t)[aa]&&(await x(e,t),p(e.hp)>p(e[ax])&&await e[aD]({hp:p(e[ax])}),Oe[aF](e[aq]))}const h=Date.now()
if(Me=Math.max(Me,h-Ae),Ae=h,Ae-ee+Me>900||Fe>=6)break}const Le=te[aQ](Fe),Ee=Le[aa]>0||Fe>0&&Ae-ee>=1200
if(!Ee&&xe[aC]){const e=xe[aC]
e[cF]=xe[cF]||null,e[aO]=e[aO][aj](e=>e.max&&null!=e.after),e[aO][aa]&&e[aR][aa]||delete xe[aC]}const He=Ee?de[bn]:[{text:ne,note:n+":"+xe[ay],state:bG,...ah!==n&&null!=xe.said&&{said:xe.said,...xe.heard&&{heard:!0}},...az===n&&!I&&null!=w(xe[cF])&&{untimed:game.currentTurn}},...de[bn]],qe=ah===n?az:az===n?al:null,Je=Ee?null:$e||await game.playerCharacter(),Ue=Je&&ap!==Je[aL]&&ap!==Je[af]&&p(Je.hp)<=0
await h(ce,{me:Je,stillDown:Ue&&!xe[aC]&&qe,applied:He,pause:[ne,n,I??null,o||null],queue:Le,more:Ee,conditions:Q||[],meal:ie,origin:xe,rested:Te,clearMoves:ae?.[bw][ag](e),clearChecks:ae&&re[aM][a0](e=>"Challenge Meter"===e[an])})
let Be=[],ze=null
if(!Ee&&al===n&&!xe[aC]){const e=Number((/^Day (\d+)/i[cp](String(le?.[bH]??le??""))||[0,0])[1])
if(e>0&&(xe.crew||[])[aa]>=2&&ce[am]?.[ct]!==e&&Date.now()-ee<900)try{const t=new Map,n=new Map
for(const e of Te)e&&e[ad]!==Ie&&(e[ad]&&t.set(e[ad],e),e[aq]&&n.set(String(e[aq])[ac](),e))
const a=[],i=[],s=[]
for(const e of xe.crew){const r=e.id&&t.get(e.id)||e[an]&&n.get(String(e[an])[ac]())
r?a[aF]({f:r,type:e.type||ai}):bd===e.type?s[aF](e):i[aF](e)}const o=async(e,t,n)=>{if(!n[aa])return
const i=n.map(e=>e.id?{referenceId:e.id,fileTypeSlug:t}:e[an])
for(const n of await game.files(e).getMany(i))n&&n[ad]!==Ie&&a[aF]({f:n,type:t})}
await o(bv,ai,i),await o("NPC",bd,s),Be=await async function(e,t){const n=e[aj](e=>e?.f&&ap!==e.f[aL]&&ap!==e.f[af])
if(n[aa]<2||!t)return[]
const a=b_+t+": shared camp and watch",i=e=>e&&("hostile"===e[aU]||"ended"===e[aU]),r=e=>(e?.[cB]||[])[a0](e=>String(e)[ag](a)),s=e=>i(e)||r(e)?null:(e?.trust||0)<2?"trust":(e?.[bP]||0)<2?bP:null
let o=null
for(let e=0;e<n[aa];e++)for(let t=e+1;t<n[aa];t++){const a=n[e],r=n[t]
if(a.f[ad]===r.f[ad])continue
const l=(a.f[aS]||[])[c(a.f[aS],r.f)],d=(r.f[aS]||[])[c(r.f[aS],a.f)]
if(i(l)||i(d))continue
const h=s(l),u=s(d)
if(!h&&!u)continue
const f=(l?.trust||0)+(l?.[bP]||0)+(d?.trust||0)+(d?.[bP]||0),p=Math.min(l?.trust||0,d?.trust||0);(!o||f<o.score||f===o.score&&p<o.lowT)&&(o={a,b:r,ka:h,kb:u,score:f,lowT:p})}if(!o)return[]
const d=[]
for(const[e,t,n]of[[o.a,o.b,o.ka],[o.b,o.a,o.kb]]){if(!n)continue
const i=e.f,s=t.f,o=(i[aS]||[])[aQ](),h=c(o,s),u={referenceId:s[ad],slug:s[cD],fileTypeSlug:t.type},f=h<0?{person:u,name:s[aq],status:bf,bond:bI,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[h],history:(o[h][cB]||[])[aQ]()}
if(r(f))continue
f[bk]||(f[bk]=u),f[an]=s[aq],f.bond||(f.bond=bI),f[aU]&&"heard of"!==f[aU]||(f[aU]=bf)
const p=f[n]||0,m=Math.min(2,p+1)
m!==p&&(f[n]=m,f[cB]=l(f[cB],a),h<0?o[aF](f):o[h]=f,await i[aD]({relationships:o}),d[aF](i[aq]+" about "+s[aq]+" ("+n+bV+p+"->"+m+")"))}return d}(a,e),Be[aa]&&await r(game,ct,e)}catch(e){ze="Camp bond skipped: could not update companion bond."}}const Qe=re[aM][bc](e=>bx===e[an]),Ve={}
let Ge=null
Ee||al!==n||(Ge=I>=24?(I>=48?Math[cb](I/24)+" days have":"A day has")+" passed here: say so in your reply"+(b(le,1)?", and that it is "+String(le)[av](/^.*, /,""):"")+bD:!b(le,1)||v(le)?"A night has passed here: say in your reply that the night passed and morning came.":"The long rest is over and it is "+String(le)[av](/^.*, /,"")+": say that hour in your reply.")
let Ke=null
const Xe=xe.out
if(!Ee&&(az===n||al===n||Xe)){const e=Qe&&(Qe[aY]||[])[bc](e=>bS===e[bH]),t=e&&String(e[br]||"")[co](),a=t&&!/^not set$/i[aG](t)?t:null
Ke=(Xe?"The player's character was out for "+I+" hour"+(I>1?"s":"")+". ":"")+(al===n||I>=6?(I>=48?Math[cb](I/24)+" days passed":I>=24?"A day passed":al!==n||b(le,1)&&!v(le)?"Hours passed":"A night passed")+", and the opposition used it. One enemy or rival of "+(a||cg)+" completes a full step of their plan off screen: do what the Episode tracker's If the player does nothing says, or move them where their goal takes them.":"An hour passed. One enemy or rival of "+(a||cg)+" takes a small step off screen: they scout, gather, close in or send word.")+" Show it in this reply as its own last paragraph, starting with the bold word Meanwhile: one or two sentences of what the player's character sees, hears or is told. The first move against someone the player cares about is a warning they can still act on, not a loss."}let Ye=null
if(!Ee){const e=Qe
if(e){const t=(e,t)=>"list"===e[ci]&&e[bH]===t,n=e[aY].findIndex(e=>t(e,"Done")||t(e,"Just finished")),a=[],i=new Set
let r=e[aY].map(e=>{if(!t(e,cm)&&!t(e,"Side quests"))return e
const n=[]
for(const t of e.items||[]){const e=String(t[br]||"")[co]()[ac]()
bG===t.state||"failed"===t.state?a[aF](t):i.has(e)||(i.add(e),n[aF](t))}return{...e,items:n}})
const s=n>=0&&e[aY][n].items||[],o=new Set,l=[]
for(const e of a.reverse()[bO](s)){const t=String(e[br]||"")[co]()[ac]()
o.has(t)||(o.add(t),l[aF](e))}const c={...n>=0?e[aY][n]:{kind:"list"},label:"Done",items:l[aQ](0,8)}
if(n>=0?r=r.map((e,t)=>t===n?c:e):a[aa]&&(r=r[bO]([c])),JSON[au](r)!==JSON[au](e[aY])){const{name:t,...n}=e
Ve[bx]={...n,fields:r},a[aa]&&(Ye="Moved to Done on the Quest log: "+a.map(e=>e[br])[bh](" | ")[aQ](0,300)+bD)}const d=r[bc](e=>t(e,cm))
d&&!(d.items||[])[a0](e=>"open"===e.state||!e.state)&&(Ye=(Ye?Ye+bV:"")+"The Main quest has no open step: add the next one from the active Arc's question.")}}let Ze=null,et=null,tt=null
const nt=ce[am]?.[bM]&&ce[b6]?.[ch]
if(!(Ee||al===n&&nt)){const e=al===n,t=Qe,a=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[bc](e=>bx===e[an])||{})[aY]||[],i=n&&n[an]?n[an]:String((a[bc](e=>bS===e[bH])||{})[br]||"")[co]()
return!i||/^not set$/i[aG](i)?null:game.files("Arc").get(i)}(game,ce[am],t?[t]:[])
if(e&&a)if((a[cM]||[])[aa])bf!==a[aU]&&cu!==a[aU]?Ze="Follow Do First for the closed season's World Update and successor.":a[cM].every(e=>b3===e[aU])&&(Ze="Run World Update with season true: it closes the season and offers its card.")
else if(bf!==a[aU]&&cu!==a[aU])Ze="Arc check: "+a[aq]+" is "+(a[aU]||"not active")+". Open the next season in this reply: follow New sea: turn the Arc from step 2."
else{const e=(a.resolution_conditions||[]).map((e,t)=>t+1+") "+String(e)[co]())[bh](bF)
Ze="Arc check, "+a[aq]+" (open since day "+(a.opened_day??"?")+"). Question: "+String(a[cN]||b4)[co]()+". It ends when one of these is true: "+(e||b4)+". Rule now from what happened in play. If one is true or the question is answered, follow New sea: turn the Arc in this reply. If none is, write the Arc's currentSituation new with update(): one short paragraph, where things stand today and what is in motion."}if(a){const t=(e,t)=>{const n=String(e||"")[av](/\s+/g,bV)[co]()
return n[aa]>t?n[aQ](0,t-1).trimEnd()+"…":n},n=a&&a[cM]||[],i=n[bc](e=>e&&b3!==e[aU])||null,r=(e,t)=>{const n=e[aj](e=>!1===e?.[cO]&&b3!==e[aU])
return n[0]?.[bC]<=t+2?n:[]},s=i?function(e,n,a,i){const r=cC+n[bC]+" of "+a
return n[cO]?[[bJ,t(e,158)],[bg,t(r+a$+n.title+(n[ay]?" ("+n[ay]+")":"")+", draft: "+n.what_happens,158)],["Cast",t((n.cast||[])[bh](a$),158)],[cv,t((n.opponents||[])[bh](a$)||"Nobody to fight in this episode.",158)],[a8,t(n.if_ignored,158)],[bz,t("The choice: "+String(n.choice||"")[av](/^The choice:\s*/i,""),158)],[bT,t("Possible ending: "+n.cliffhanger,158)],...i?[[b5,t(i,158)]]:[]]:[[bJ,t(e,158)],[bg,r+", Not written yet."],[bz,"Not written yet. Run Plan Season with no input before play."],...i?[[b5,t(i,158)]]:[]]}(a[cN],i,n[aa],a.currentSituation):[[bJ,"No season planned."],[bg,aI],["Cast",aI],[cv,aI],[a8,aI],[bz,aI],[bT,aI]],o=re[aM][bc](e=>"Episode"===e[an]),l=o?s.map(([e])=>String(((o[aY]||[])[bc](t=>t[bH]===e)||{})[br]||""))[bh](bQ):null,c=(o?.[aY]||[])[bc](e=>"Rewrite first"===e[bH])
if(i?.[cO]&&c&&c[br][aP](cC+i[bC]+bV)&&s.splice(7,1,[c[bH],c[br]]),o?.[aY]?.[aa]===s[aa]&&l===s.map(e=>e[1])[bh](bQ)||(Ve.Episode={hidden:!0,lasts:"game",fields:s.map(([e,t])=>({kind:br,label:e,text:t}))},tt="The Episode tracker is rewritten"+(i?" from "+a[aq]+", episode "+i[bC]:": no season is planned")+bD),e&&i&&bf===a[aU]){const e=r(n,i[bC]),t=" Run Plan Season with review true for episode "+i[bC]+". Answer its episode_check from this scene and follow its next_call."
et=String(a[cN]||"")[aP]("Skeleton:")?"The season is rolled but its first question is not answered. Answer it now, in this reply: run Plan Season with no input and do what its result says.":e[aa]?e[aa]+" episodes of the season are not written out. Write them now, in this reply: run Plan Season with no input, then run Plan Season with episodes: the unwritten episodes it asks for, up to 4 in one call."+(!1===i[cO]?"":t):"Episode check."+t}}}Object[cj](Ve)[aa]&&await game.currentState.update({trackers:Ve})
const at=!Ee&&xe[aC],it=Ue?Je[aq]+" is still down ("+p(Je.hp)+"/"+p(Je[ax])+" Health)"+(at?bD:qe?": run Rest and Recover with pause "+qe+" next.":": food, water or a healer must reach them."):null,rt=ah===n?fe?"Breather after the fight":"Breather":az===n?"Meal and rest":"Night's rest",st=[ke?"No pause was given and a fight just ended, so this is a breather.":null,je[aa]?rt+": "+je[bh](bF)+bD:null,Be[aa]?"Camp bond: "+Be[bh](bF)+bD:ze,Ce[aa]?"The meal could not be made for "+Ce[bh](a$)+": the shortage stays.":null,it,ae&&ae.away[aa]?"Not here, so no "+(ah===n?ah:"rest")+": "+ae.away[bh](a$)+bD:null,De[aa]?"No sheet for "+De[bh](a$)+": not rested.":null,Oe[aa]?"Scene effects ended for "+Oe[bh](a$)+bD:null,ae&&ae[bw][aa]?"Ended: "+ae[bw][bh](a$)+bD:null,ae?ae[a6]:null,Ne[aa]?Ne[bh](bF)+" can level up: offer Apply level-up after the scene.":null,Le[aa]?Le[aa]+" still to rest.":Ee?"Recovery paid. Finish the scene checks.":null,Ge,Ye,Ze,et,tt,at?ce[b6]?.[aE]?"After Fight brings everyone back, run Do First for the victors' decision.":M(at):Ke][aj](Boolean),ot=Ee||at?null:al===n?ce[b6]?.[ch]?.started?"Run World Update with night: true. Follow next_call.":"Run World Update with night: true as your last call.":it&&qe?"Run Rest and Recover with pause "+qe+bD:null
return!Ce[aa]||ot||Ee||st[aF]("Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock."),{tell_them:st[bh](bV),next_call:ot,run_again:Ee?'Run Rest and Recover again with pause_id: "'+ne+'".':null,pause_id:ne,pause:n,recovered:je,healed:Re[aa]?Re:null,ready_for_level_up:Ne[aa]?Ne:null}}})

