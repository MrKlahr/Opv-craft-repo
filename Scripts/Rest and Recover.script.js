// $craft {"referenceId":"01a1e335-8ada-782c-b71d-5fa7bd9bf70c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="toLowerCase",ad="$referenceId",af="operationAvailability",ag="includes",ah="breather",ai="character",aj="filter",ak="fileTypeSlug",al="night",am="marks",an="name",ao="isPlayer",ap="dead",aq="$name",ar="conditions",au="stringify",av="replace",aw="captured",ax="max_hp",ay="place",az="temporary_effects",aA="meal",aB="Fight return",aC="push",aD="defeat",aE="test",aF="update",aG="max_stamina",aH="people",aI="None yet.",aJ="Defeat",aK="scene_state",aL="vital_status",aM="trackers",aN="last_recovery_scene",aO="party",aP="startsWith",aQ="slice",aR="winners",aS="relationships",aT="health_increment",aU="status",aV="capture",aW="medic",aX="entries",aY="fields",aZ="Scene cast",a$=", ",a_="pendingPurpose",a0="file",a1="base_image",a2="Captors",a3="some",a4="Defeat update",a5="time",a6="Incapacitated",a7="If the player does nothing",a8="World update",a9="lasting_form",ba="details",bb="find",bc="npc",bd="active",bf="This episode",bg="join",bh="starting_valor",bi="monster",bj="person",bk="fighter",bl="active_form",bm="applied",bn="stamina",bo="split",bp="text",bq="recovery",br="flaw_files",bs="available",bt="Character",bu="trackers_ended",bv="Quest log",bw="Next beat",bx="update_key",bz="Rematch",bA="number",bB="xp_next_level",bC="; ",bD="done",bE="label",bF="New acquaintance",bG="Question",bH="enemy",bI="down",bJ=".",bK="Voyage underway",bL="tracker",bM="concat",bN="affection",bO="|",bP="Player faction",bQ="Current season",bR="A sign to show",bS="skill_files",bT=" ",bU="Start a Fight",bV="level",bW="faction",bX="lines",bY="fast-healing",bZ="Day ",b$="Fight Weaken",b_="defense_roll_bonus",b0="chosen",b1="played",b2="none written",b3="Last outcome",b4="jobs",b5="fight",b6="Wounded",b7="skill",b8="stamina_increment",b9="floor",ca="Fight Boost",cb="neutralized",cc="Down at sea",cd="this island",cf="Sail voyage",cg="kind",ch="keys",ci="effective_skills",cj="; cleared ",ck="Main quest",cl="fed",cm="trim",cn="exec",co="purpose",cp="Promoted",cq="touched",cr="Camp bond",cs="resolving",ct="Opponents",cu=":yes",cv="well-fed",cw="prisoners",cx="kill",cy="ally",cz="history",cA="Episode ",cB="$slug",cC="finale:",cD="clock",cE="isSafeInteger",cF="neutral",cG="Reserves",cH=" lives.",cI="records",cJ="$fileTypeSlug",cK="episodes",cL="question",cM="written"
const e="Valor combat",t=[e,"Challenge Meter"],n="Script Memory",a=async(game,e)=>await game.files(n).get(n)||(e?await game.files(n).create({name:n,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),i=(game,e)=>(async(game,e,t)=>{const n=await a(game,!1),i=n&&n[am]&&n[am][t]
return null==i?null:JSON.parse(JSON[au](i))})(game,0,e),r=(game,e,t)=>async function(game,e,t,n){const i=await a(game,!0),r={...i&&i[am]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await i[aF]({[e]:r})}(game,am,e,t),s=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,o=e=>(e||[]).flatMap(e=>String(e)[bo](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aE](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),s[aE](e)&&!/^Day \d+: fought /[aE](e)?3:0)}})
function l(e,t){let n=[...e||[],t]
for(;n[aa]>3;){const e=o(n[aQ](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[bp])[bg](bC)
for(;t()[aa]>600&&e[1]?.dated;)e.splice(e.indexOf(e[aj](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aQ](0,600),...n[aQ](2)]}return n}function c(e,t){const n=t[ad],a=String(t[cB]||"")[ac](),i=String(t[aq]||"")[ac]()
return(e||[]).findIndex(e=>e&&(e[bj]?.[ab]?e[bj][ab]===n:e[bj]?.slug?String(e[bj].slug)[ac]()===a:String(e[an]||"")[ac]()===i))}function d(e,t){const n=t[am]||{},a=t[b4]?.[a8]||n[a4],i=n[a8],r=n["Season finale"],s=n.Politics,[o,l]=String(n["World offer"]||"")[bo](bO),c=[n["Sea offer"]||{turn:0},{turn:n[aJ]?.offered||0,key:n[aJ]?.key},...Object.values(n["World departures"]||{}),{turn:Number(o),key:"after "+l+" at turn "+o}].sort((e,t)=>t.turn-e.turn)[0],d=a?.key||c.turn&&c.turn>=(i?.turn||0)&&c.key
return(e.card_marks||[])[aj](e=>d&&d!==i?.key&&(e==="wu:"+d+cu||e==="wu:"+d+":no"||e[aP]("off:"+d+":"))||r?.[bx]&&!r[bD]&&(e===cC+r[bx]+cu||e===cC+r[bx]+":no"||e[aP]("off:"+r[bx]+":"))||s?.key&&e[aP]("pol:"+s.key+":"))}async function h(e,{applied:t,pause:n,queue:a,more:i,conditions:r,meal:s,origin:o,rested:l,clearChecks:c,clearMoves:h,me:u}){const f={applied:t[aQ](0,12),pending:i?n:null,queue:a.map(e=>[e[an],cl===e[cg]||aW===e[cg]?e[cg]:bk===e[cg]]),conditions:r,...i?{origin:o}:{},...a[aa]&&(s.cook||s[aW]||s[bD][aa]||s.got)?{cook:s.cook,medic:s[aW],done:s[bD],got:s.got}:{}},p={jobs:{...e[b4],Recovery:f}}
c&&delete p[b4].Checks,h&&e[b5]?.moves&&(p[b5]={...e[b5]},delete p[b5].moves)
const m=e[am]?.[aZ]
if(i&&m?.[bq]?.paid?.t===o.turn){const t={...m[bq],paid:{...m[bq].paid,meal:n[0]}}
p[am]={...e[am],"Scene cast":{...m,recovery:t}}}else if(!i&&m?.[bq]){const{recovery:t,...n}=m
p[am]={...e[am],"Scene cast":n}}if(!i&&o.event?.who?.[aa]){const t=I(e[am]?.["Scene end"],{...o.event,t:o.turn})
p[am]={...p[am]||e[am],"Scene end":t}}if(l[aa]&&e[am]?.[b6]){const t={...e[am][b6]}
for(const e of l)e[ad] in t&&(e.hp>=e[ax]&&e[bn]>=e[aG]?delete t[e[ad]]:t[e[ad]]=o[cD]||null)
p[am]={...p[am]||e[am],Wounded:t}}if(o.battle&&!i){const t=o[aD]
p[am]={...p[am]||e[am]}
const{rematch:n}=o.battle,a=n?.at||o.battle.at
if(a&&n){const e={...p[am][bz]}
for(const[t,i]of Object[aX](e))e[t]=i[aj](e=>N(e[a5],n[a5])&&!n.rows[a3](n=>e.id===n.id&&(!n.token||t===a&&e.token===n.token))),e[t][aa]||delete e[t]
n.rows[aa]&&(e[a]=[...e[a]||[],...n.rows]),Object[ch](e)[aa]?p[am][bz]=e:delete p[am][bz]}const i=e[am]?.[aJ]
if(i?.ready||delete p[am][aJ],t?.[aO][aa]&&t[aR][aa]){i?.ready&&!i.gone&&null!=i.offered&&i.key==="defeat:"+i.id&&!p[am][a4]&&d(u?.[aK]||{},e)[ag]("wu:"+i.key+cu)&&(p[am][a4]={key:i.key,place:i[ay]}),p[am][aJ]=t
const n=e[b4]?.[aB]
n?.back&&n.back===t.at&&n.at===o.battle.at&&(p[b4][aB]={...n,lost:!0})}}await e[aF](p)}const u=(e,t)=>(e[bS]||[])[a3](e=>e&&e.key===t)||(e[ci]||e.skills||[])[a3](e=>e&&e[b7]&&(e[b7].slug===t||e[b7][cB]===t)),f=/parched|thirst|dehydrated|no water/i,p=e=>{const t=Number(String(e??"")[bo]("/")[0][cm]())
return Number.isFinite(t)?t:0},m=e=>e[a3](e=>/hungry|no food|^starving$/i[aE](e))
function g(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,d=3===t&&r.cook&&!i&&!a,h=p(e.hp),u=p(e[ax]),f=p(e[bn]),m=p(e[aG]),g=p(e[aT]),y=p(e[b8])
let w=h,k=f,b=""
const v=e=>{b=b?b+bC+e:e}
if(i)b="thirst: rest restores nothing"
else if(4===t)w=a?h:u,k=a?s(m,f+l((m-f)/2)):m,a&&(b="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*g,c=a?l(e*y/2):e*y
w=s(u,h+i+(r[aW]&&!a&&e?g:0)),r[aW]&&!a&&e&&(b="treated by "+r[aW]+" (Field Medic): +1 Health Increment"),k=s(m,f+c),a&&(b="hungry: no Health, half Stamina"),n>0&&v("already recovered this scene")}if(d&&(k=m,v("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[ci]||e.skills||[])[a3](e=>e&&e[b7]&&(bY===e[b7].slug||bY===e[b7][cB]||/^fast healing$/i[aE](String(e[b7][an]||e[b7][aq]||""))))&&w<u){const e=l(1.5*g)
w=s(u,w+e),v("Fast Healing +"+e+" Health")}if(w>h&&(e[br]||[])[a3](e=>e&&"slow-healing"===e.key)){const e=c((w-h)/2)
v("Slow Healing: half the Health back (+"+e+", not +"+(w-h)+")"),w=h+e}return{hp0:h,st0:f,maxSt:m,newHp:w,newSt:k,note:b,fed:d}}const y=e=>({key:cv,kind:"other",source:"Hearty Cooking ("+e+")",expires:"the next rest",stat_adjustments:[{stat:bh,amount:1}]})
function w(e){const t=e?.[bE]??e,n="string"==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cn](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ac]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return r=i,Number[cE](r)&&r>=0?i:null
var r}function k(e){const t=e%1440,n=Math[b9](t/60)
return bZ+Math[b9](e/1440)+a$+(n%12||12)+":"+String(t%60).padStart(2,"0")+bT+(n<12?"am":"pm")}function b(e,t){const n=String(e||""),a=/\bday\s+(\d+)/i[cn](n),i=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[cn](n)
if(!a||!i||!t)return null
const r=60*(i[3]?Number(i[1])%12+(/pm/i[aE](i[3])?12:0):Number(i[1]))+Number(i[2])+60*t,s=Number(a[1])+Math[b9](r/1440),o=r%1440,l=Math[b9](o/60)
return bZ+s+a$+((l+11)%12+1)+":"+String(o%60).padStart(2,"0")+bT+(l<12?"am":"pm")}const v=e=>/\b(?:[5-9]|1[01]):\d\d am$/[aE](String(e||""))
function _(e){const t=e[ay],n=t&&(t[a0]&&(t[a0][ab]||t[a0].slug)||t[an])||"here"
return String(n)[ac]()[aQ](0,90)}async function S(game,e){const t={}
return e[bl]&&e[a9]&&e[bl]!==e[a9]?(t[bl]=e[a9],e[a1]&&e[a1].url&&(t.image=e[a1],t[a1]={}),t):t}async function x(e,t){const n={}
for(const e of[a1,"image"])e in t&&(n[e]=t[e],delete t[e])
if(await e[aF](t),Object[ch](n)[aa])try{await e[aF](n)}catch(e){if(e&&"WAITING_FOR_PLAYER"===e.code)throw e}}function $(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function I(e,t){return e?e.next?{...e,next:I(e.next,t)}:e[ay]&&t[ay]&&e[ay][an]!==t[ay][an]?{...e,next:t}:{...$(e,t),t:e.t,ok:e.ok||t.ok}:t}const j=e=>{const t=e&&e[ba]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cn](n??"")
return bA==typeof n?n:a?+a[1]:null}
function C(e,t){const n=t?.[ba],a=n?.leader,i={}
if(a>0&&"flunky"===e?.npc_type){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[a0]&&e&&(n?.[ca]||n?.[b$])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bo](a$))if(t){const[e,n]=t[bo](bT)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bS]=t("Fight skills",e[bS]),i[br]=t("Fight flaws",e[br]),i.defense=n["Fight Defense"]??e.defense,i.resistance=n["Fight Resistance"]??e.resistance,i.move=n["Fight Move"]??e.move,i[b_]=(e[b_]||0)+(n["Fight Defense rolls"]||0)}return Object[ch](i)[aa]?Object.create(e,Object.fromEntries(Object[aX](i).map(([e,t])=>[e,{value:t}]))):e}const T=e=>e&&!e[ao]&&bH===e.side&&!e.out&&(j(e)??1)>0,N=(e,t)=>null!=e&&null!=t&&Math[b9](e/1440)===Math[b9](t/1440),R=e=>e&&!e[ao]&&bH===e.side&&(!e.out||bI===e.out),O=e=>e&&!e[a0]&&e.of?.[ab]&&e.of[ab]+bO+e[an][ac]()[av](/ \d+$/,"")
function P(e){const t=new Set(e[aX].map(e=>e[an][ac]())),n=new Set(e[aX].map(e=>O(e[bj]))[aj](Boolean))
return e=>t.has(e[an][ac]())||n.has(O(e))}function D(e,t){const n=t[b4]?.[aB]
return n?.back&&n.at&&n.at===e[ay]?.[a0]?.[ab]?n:null}const F=e=>ap===e[af]||ap===e[aL]||e[ax]>0&&e.hp<=-e[ax]
function M(e){return"The victors decide by motive and opportunity. Pick one of "+e[aR].map(e=>e[an])[bg](a$)+". Run World Update with defeat_id "+JSON[au](e.id)+", victor their full name and defeat kill, capture or leave. Keep that decision with the victors."}async function A(game,e,t,n,a){const s=n[ad]
if(aw===n[af]){const e=t[aH][bb](e=>e[a0]?.[ab]===s)
if(!e||bH===e.side||e.out&&bI!==e.out||a&&!a(s))return
if(!a&&/ in custody\.?$| in custody here\.$/[aE](t[co]||"")){const e=await i(game,aJ)
if(aV===e?.result&&!e[aR]?.[a3](e=>e.id===s)&&(e.at?e.at===t[ay]?.[a0]?.[ab]:e[ay]===(t[ay]?.[an]||"")))return}await n[aF]({operationAvailability:bs})}if(!e[am]?.[a2]||!(s in e[am][a2]))return
const{[s]:o,...l}=await i(game,a2)||{},c=o&&await game.files("Faction").get(o),d=c?.[cw]||[],h=d[aj](e=>e.slug!==n[cB])
h[aa]<d[aa]&&await c[aF]({prisoners:h}),await r(game,a2,Object[ch](l)[aa]?l:null)}const W={character:"Character",npc:"NPC",monster:"Monster"},L=(e,t)=>t&&t[ad]===e.id&&!F(t)&&![aw,cb][ag](t[af])&&!(ai===e.type&&t.hp<=0),E="zero one two three four five six seven eight nine ten eleven twelve".split(" "),H=(()=>{const e="(?: (?:will|am going to|are going to|want to|would like to|decide to|just|now|then|all|both|finally))*",t="(?!(?:until|till|til|for|in|hours?|minutes?|days?|few|while|moment|bit|morning|evening|night|then|and)\\b)\\w+",n="(?: (?:here|there|together|soundly|well|now))?(?: (?:at|in|on|aboard|under|by) (?:the|our|my|a) "+t+"(?: "+t+"){0,2})?(?: (?:here|together|tonight))?",a="(?:(?:for )?(\\w+) hours?|((?:until|till|til) (?:the )?(?:next )?(?:morning|dawn|daybreak|sunrise|sunup)|(?:until|till|til) tomorrow(?: morning)?|(?:(?:for|through) )?the (?:whole )?night|all night|overnight))"
return[RegExp("^(?:(?:ooc|and|then|so|now|tonight|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)"+e+"(?: (?:go|head|walk|return|get|climb|lie|crawl|eat|lock|close|check|find|say)(?: "+t+"){0,6} (?:and then|and|then)(?: (?:i|we))?"+e+")? (go to sleep|go to bed|(?:am|are) going to bed|fall asleep|fall into bed|get some sleep|sleep|make camp|spend the night|get some rest|take a (?:short |quick )?(?:rest|nap|break)|rest)"+n+"(?: "+a+")?$"),RegExp("^(?:(sleep|rest)"+n+" )?"+a+"$")]})(),[q,J,U,B]=(()=>{const e=" (?:at|in|on|aboard|by|near) (?:(?:the|our|my|a) )?(?!(?:the|our|my|a|for|and|then|guard|watch|alert|contact|touch|hiding|disguise|jail|prison|character|position|line|course|trouble)\\b)\\w+(?: (?!(?:for|and|then|at|in|on|by|near)\\b)\\w+)?"
return[RegExp("^(?:(?:ooc|yes|yeah|and|then|so|now|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)(?: (?:will|just|all|both|are|am|are going to|am going to))*((?: (?:go to sleep|make camp|set up camp|camp out|take a (?:rest|break)|get some (?:rest|sleep)|(?:sleep|rest|camp|stay|relax)(?:ing)?|recover|eat|drink|fish|swim|train|play|and|then|here|there|together)|"+e+"){1,12})(?: for)?(?: the next)? (\\w+) (?:whole |full |more )?(days?|weeks?)(?: (?:here|there|together))?(?:"+e+")?(?: until the morning(?: of day \\d+)?)?$"),RegExp("^(?:(?:ooc|yes|yeah|ok|okay) )*(?:(?:rest|sleep|stay|camp)(?: (?:here|there))?(?:"+e+")? )?(?:for )?(\\w+) (days?|weeks?)$"),RegExp("^(?:(?:i tell \\w+ )?(?!(?:no|nobody|never|none|if|when|until|unless|but|not|or)\\b)(?:the (?:whole )?crew|\\w+) )?(?:(?:all|just|both) )?(?:eat|sleep|fish|swim|train|play|cook|drink|relax|camp|rest|recover|sing|dance|laugh|make camp|keep watch|keeps watch|keeps? an eye|watch(?:es)? the \\w+)(?:s|es)?(?: (?:well|together|here|there|a lot))?(?:(?:"+e+"| with \\w+)){0,3}$"),RegExp(e,"g")]})(),z=/^\W*(?:(?:so|now|ok|okay)\W+)*(?:let's|i'll|i'm going to) (?!take)/
export default defineScript({description:"Rests the Party and allies here: heals by the pause (breather +1 increment, meal +3, night to full), resets Valor, ends scene effects, forms and the fight and Challenge trackers, applies Hungry and Parched, says who can level up. Give hours (6+ a night, less a meal), or pause breather after a chase, a Challenge or break_off. It moves the scene's time itself. On run_again pass only pause_id.",beforeNarrationTrigger:"A chase, a Challenge or a broken-off fight ends, or the party rests, sleeps, eats, gets medical care or feasts.",input:{loss:{type:"string",optional:true,description:"Leave out. Fight sends its ID on a loss."},by:{type:"string",optional:true,description:"Leave out. Only Fight and World Update send this."},defeat_id:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},defeat:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},victor:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},pause:{type:"string",enum:["breather","meal","night"],optional:true,description:"breather: after a chase, Challenge or break_off. meal: medical care. night: banquet. Leave out when hours is given."},pause_id:{type:"string",optional:true,description:"Only the one a script gave you: on run_again, or with Fight's call for a breather. Else leave it out."},recovery_scene:{type:"string",optional:true,description:"Leave out. Only when a meal follows a breather in one scene: the same ID for both."},hours:{type:"integer",optional:true,minimum:1,maximum:168,description:"How long the rest lasted. Three days: 72. The script moves the time. A night with no hours ends in the morning."},who:{type:"array",items:{type:"string"},optional:true,description:"Who rests, by name. Default: the Party and allies with a sheet here; a breather skips Party members elsewhere."},clear_conditions:{type:"array",items:{type:"string"},optional:true,description:"Scene-length conditions to clear, e.g. Held, Aflame."},mid_conflict:{type:"boolean",default:false,description:"true when the conflict continues after this pause (a chase into a boarding fight): no recovery is given."}},async run({pause:n,pause_id:s,recovery_scene:o,hours:I,who:O,clear_conditions:Q,mid_conflict:V,loss:G,by:K,defeat_id:X,defeat:Y,victor:Z},{game}){const ee=Date.now()
let te=null,ne=null,ae=null,ie={cook:null,medic:null,done:[]}
if(V)return{tell_them:"No recovery: the conflict continues after this pause.",next_call:null,run_again:null}
s&&(s=function(e){const t=String(e||"")[cm]()[av](/\|/g,"-")
if(t[aa]<=50)return t
let n=2166136261
for(let e=0;e<t[aa];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return t[aQ](0,42).trimEnd()+"-"+(n>>>0).toString(36)}(s)),o&&(o=String(o)[av](/\|/g,"-")[cm]()[aQ](0,35))
const re=await game.currentState.get()
let se,oe,le=re[a5],ce=await a(game,!0)
if("rematch"===K)return async function(game,e,n){const a=[0,1,0,0],i={...n[am]},r={...i[bz]},s=e[ay]?.[a0]?.[ab],o=r[s],l=w(e[a5])
if(!o||null==l||e[aM][a3](e=>t[ag](e[an]))||n[b4]?.Recovery?.pending||n[b4]?.[bU]||n[b4]?.[a8]||i[aZ]?.[bq]?.hold||n[b5]?.now?.close)return{spent:a}
const c=[],d={},h={...i[b6]},u=new Map,p=new Set
for(const t of o){if(!N(l,t[a5]))continue
if(l-t[a5]<120){c[aC](t)
continue}const n=t.token,r=e[aH][bb](e=>n?e[an]===n:e[a0]?.[ab]===t.id)
if(!r||cF===r.side){c[aC](t)
continue}if(!R(r))continue
if(n){if(r[a0]||bi!==r.of?.[ak]||r.of[ab]!==t.id||i[cp]?.[n]||r[ba]?.["Wounded at"]!==k(t[a5])||j(r)!==t.hp||(r[ba][bn]??null)!==t.st)continue}else if(ai!==r[a0][ak]||w(h[t.id])!==t[a5]||p.has(t.id))continue
if(!u.has(t.id)){if(u.size>=12){c[aC](t)
continue}u.set(t.id,await game.files(n?"Monster":bt).get(t.id)),a[1]++}const o=u.get(t.id)
if(!o||o[ad]!==t.id)continue
const y=n?C(o,r):o,b=n?t.hp:y.hp,v=n?t.st:y[bn]
if(!(y[ax]>0)||null==b||b<=-y[ax]||r.out&&b>0||!n&&(F(y)||!["alive","dying"][ag](y[aL])||![bs,"deployed","seconded"][ag](y[af]||bs)))continue
const _=n?String(r[ba][ar]||"")[bo](","):y[ar]||[],S=n?{hp:b,stamina:v,max_hp:y[ax],max_stamina:y[aG],health_increment:y[aT],stamina_increment:y[b8],flaw_files:y[br]}:y,{hp0:x,st0:$,newHp:I,newSt:T}=g(S,2,1,m(_),_[a3](e=>f[aE](e)),{}),O={}
if(I>x&&(O.hp=I),null!=v&&T>$&&(O[bn]=T),n){if(d[n]={details:{...O,"Wounded at":null}},x<=0&&O.hp>0)for(const[e,a]of Object[aX](i[cG]||{})){const r=a.wounded[bb](e=>e.at===s&&e.id===t.id&&e.token===n&&w(e[a5])===t[a5])
if(r){i[cG]={...i[cG],[e]:{...a,ready:a.ready+1,wounded:a.wounded[aj](e=>e!==r)}}
break}}}else p.add(t.id),Object[ch](O)[aa]&&(await y[aF](O),a[3]++),y.hp>=y[ax]&&y[bn]>=y[aG]?delete h[t.id]:h[t.id]=e[a5]
bI===r.out&&x<=0&&O.hp>0&&((d[r[an]]||={}).out=null)}return Object[ch](d)[aa]&&(await game.currentState.update({people:d}),a[0]++),c[aa]!==o[aa]&&(c[aa]?r[s]=c:delete r[s],Object[ch](r)[aa]?i[bz]=r:delete i[bz],i[b6]=h,await n[aF]({marks:i}),a[3]++),{spent:a}}(game,re,ce)
if(K||X||Y||Z)return async function(game,e,n,{by:a,defeat_id:s,defeat:o,victor:l},c){const d=await i(game,aJ),h=e=>({tell_them:e,next_call:null,run_again:null})
if(aD!==a||!s||d?.id!==s||![cx,aV,"leave"][ag](o))return h("No matching defeat. Run Do First.")
if(d.ready)return h("The victors' decision already stands. Run Do First.")
const u=e[b4]||{},f=e[b5]?.now
if(u.Recovery?.pending||u[bU]||[aB,"Fight spot"][a3](e=>game.currentTurn-u[e]?.n<=2)||f?.on||f?.close||f?.start||f?.next||n[aM][a3](e=>t[ag](e[an])))return h("Finish the current conflict and its recovery first. Run Do First.")
if(d[b0]&&(o!==d[b0]||l&&l!==d.victor))return h("Finish the saved decision first. Run Do First.")
const p=async()=>{const e={...d,gone:!0,ready:!0,result:d[cq]?d[b0]:"leave"}
return await r(game,aJ,e),{...h("The opportunity has passed. Continue the present scene."),ready:!0,result:e.result,gone:!0,dead:!!d[ap]}}
if(JSON[au](n[a5]||null)!==JSON[au](d[cD]))return p()
if(d.at?d.at!==n[ay]?.[a0]?.[ab]:d[ay]!==(n[ay]?.[an]||""))return p()
if(null!=d[a_]&&d[a_]!==(n[co]||""))return p()
const m=t=>((e,t,n)=>t[aH][bb](t=>t[a0]?t[a0][ab]===e.id&&(bi!==e.type||e[an]===t[an]):t[an]===e[an]&&t.of?.[ab]===e.of&&(bc===e.type?n?.[t[an]]?.id===e.id:e.id===e.of)))(t,n,e[am]?.[cp]),g=d[aR][aj](e=>T(m(e))),y=d.victor||l||(1===g[aa]?g[0][an]:null),w=g[bb](e=>e[an]===y),k=w&&await async function(game,e){const t=W[e.type],n=t&&await game.files(t).get(e.id)
if(!L(e,n))return null
let a=n[bV]
return"NPC"!==t||a||!e.of&&!n[bi]||(a=(await game.files("Monster").get(e.of||n[bi]))?.level),{level:a,faction:bt===t?n.primaryFaction:"NPC"===t?n[bW]:null}}(game,w)
if(!k){if(d[bX]?.[aa])return I(aV===o?"The victors took prisoners here. The roundup has ended.":"The attempt to finish off the fallen has ended.")
if(d[b0]||!g[aa])return p()
const e=new Set
for(const[t,n]of Object[aX](W)){const a=g[aj](e=>e!==w&&e.type===t)
if(!a[aa])continue
const i=await game.files(n).getMany(a.map(e=>e.id))
a.forEach((t,n)=>{L(t,i[n])&&e.add(t)})}return e.size?(e.size!==d[aR][aa]&&(d[aR]=g[aj](t=>e.has(t)),await r(game,aJ,d)),h(M(d))):p()}const b=m(w)[an]
d[b0]=o,d.victor=w[an],d[bX]||=[],d.next||=0
let v=0
const _={},S=[],x={}
for(;d.next<d[aO][aa]&&v<4&&(!v||Date.now()-c<900);){const e=d[aO][d.next++],t=m(e)
if(v++,!t||ap===t.out||aw===t.out||bH===t.side||e.player!==!!t[ao])continue
const n=await game.files("Character").get(e.id)
if(!(!n||n[ad]!==e.id||F(n)||aw===n[af]||n.hp>e.after||n[aK]?.[aN]!==e.rest)){if((d[cq]||=[])[aC](t[an]),aV===o)await n[aF]({operationAvailability:aw}),_[t[an]]={out:aw},S[aC](n[cB]),x[n[ad]]=k[bW]?.[ab]||null,d[bX][aC](t[an]+" is in custody.")
else if(cx===o)if(e.hp<0&&e.hp>-e.max&&k[bV]&&e[bV]&&!e.rising){const a=n.kit_files?.[a3](e=>e?.keywords?.[ag]("revive-revive-fruit")),i=await scripts.fightRoster({by:"f5x",fate:{name:t[an],attacker:b,after:e.hp,max:e.max,safe:k[bV]-e[bV]>=5,...a?{}:{sheet:n[aq]}}})
if(i[ap]&&a){d[bX][aC]("Apply the Revive-Revive Fruit's one return and any costs for "+t[an]+" before ruling on final death. Check whether it was already spent.")
continue}if(d[bX][aC](t[an]+(i[ap]?" dies.":cH)),i[bp][aP]("Deathblow")&&(d.rolls||=[])[aC](i[bp]),i[ap]){await n[aF]({hp:-n[ax],operationAvailability:ap}),_[t[an]]={out:ap},t[ao]&&(d[ap]=!0),n.kit_files?.[a3](e=>e?.keywords?.[ag]("devil-fruit"))&&d[bX][aC]("Run Loot with source freed, owner "+n[aq]+" and key "+JSON[au](n[aq]+" dies")+bJ)
continue}}else d[bX][aC](t[an]+cH)
n.hp<=0?(d[bI]||=[])[aC](t[an]):aV!==o&&bI===t.out&&(_[t[an]]={out:null})}}if(S[aa]&&k[bW]?.[ab]){const e=await game.files("Faction").get(k[bW])
if(e?.[ad]===k[bW][ab]){const t=[...e[cw]||[]]
for(const e of S)e&&!t[a3](t=>t.slug===e)&&t[aC]({slug:e,held_at:n[ay]?.[an]||"At the scene",taken_turn:game.currentTurn})
t[aa]!==(e[cw]||[])[aa]&&await e[aF]({prisoners:t})}}if(S[aa]&&await r(game,a2,{...await i(game,a2),...x}),d.next<d[aO][aa])return Object[ch](_)[aa]&&await game.currentState.update({people:_}),d[a_]=n[co]||"",await r(game,aJ,d),{tell_them:"The decision is still being applied. Wait to tell it.",run_again:"Run World Update again with defeat_id "+JSON[au](d.id)+", victor "+JSON[au](d.victor)+" and defeat "+d[b0]+bJ}
if(!d[cq])return p()
for(const e of g)_[m(e)[an]]={side:cF}
const $=b+" holds "+d[cq][bg](a$)+" in custody here."
return I(aV===o?$[aa]<=300?$:b+" holds the prisoners here in custody.":cx===o?"After the defeat, "+b+" tried to finish off the fallen. The fighting has stopped.":b+" leaves the beaten crew where they fell. The fight is over.",_)
async function I(e,t){return await game.currentState.update({purpose:e,...t&&{people:t}}),delete d[a_],await r(game,aJ,{...d,ready:!0,result:o}),{tell_them:e+(d[bX][aa]?bT+d[bX][bg](bT):"")+(d.rolls?.[aa]?" Table talk only. "+d.rolls[bg](bT):"")+" Open the changed scene here. Describe the aftermath from outside the fallen party."+(d[bI]?.[aa]?" Still down — "+d[bI][bg](a$)+". After the optional card, show how help could reach them. Wait for safe care before any further rest.":""),ready:!0,result:o,dead:!!d[ap]}}}(game,ce,re,{by:K,defeat_id:X,defeat:Y,victor:Z},ee)
const de=ce[b4]?.Recovery||{applied:[],pending:null,queue:[],conditions:[]},he=de.pending
let ue=_(re)+"@"+(re[a5]?.[bE]||re[a5]||"")
const fe=re[aM][bb](e=>t[ag](e[an])),pe=fe&&fe[aY][bb](e=>"Fight ID"===e[bE]),me=(await game.messages()).at(-1),ge="player"===me?.role&&me.turn>=game.currentTurn-1?me:null
let ye=!1
const we=!(n||I||s||G||(O||Q||[])[aa])
if(!he&&!fe&&ge&&(we||I||al===n||aA===n)){const e=de[bm][bb](e=>e.said===ge.turn),t=we&&await async function(e,t,n){const a=e[aH][bb](e=>e[ao]),i=String(t?.[bp]||"")[ac]()[av](/[‘’]/g,"'"),r=w(e[a5])
if(!a||![a[an],a[a0]?.[an]][ag](t?.[ai])||t.truncated||/\bwake\b/[aE](i))return null
let s=!1,o=!1,l=!1,c=!1
const d=new Set,h=/^\s*["“]([^"“”]*)["”]\s*$/[cn](i)?.[1],u=(h??i[av](/["“][^"”]*["”]/g,bJ))[bo](/(?<=[!?;\n]|\.(?!\d))/),f=e=>e[av](/let's/g,"let us")[av](/'ll\b/g," will")[av](/\bi'm\b/g,"i am")[av](/\bwe're\b/g,"we are")[av](/[^a-z0-9'-]+/g,bT)[cm](),p=!n&&function(e,t,n){const a=e[bo](/(?<=[!?;\n]|\.(?!\d))/)[aj](t)
let i=0
const r=(e,t)=>(+e||(/^an?$/[aE](e)?1:E.indexOf(e)))*(/^week/[aE](t)?7:1)
for(const e of a){if(/\?/[aE](e))return null
const s=t(e),o=q[cn](s),l=!o&&!n&&1===a[aa]&&J[cn](s)
if(o||l){if(i||o&&(!/\b(?:sleep|rest|camp|recover|relax|stay)(?:ing)?\b/[aE](o[1][av](B,""))||n&&!z[aE](e)))return null
if(i=o?r(o[2],o[3]):r(l[1],l[2]),!(i>0&&i<=7))return null}else{if(i&&/^(?:then|after that|afterwards)\b/[aE](s)&&!/\b(?:days?|nights?|weeks?|hours?|minutes?|morning|noon|midday|evening|midnight|tonight|tomorrow|dawn|dusk|sunrise|sunset|clock|[ap]m|now|again|maybe|if|until|till|before|but|instead|actually|rest|sleep|not?)\b|n't\b/[aE](s))continue
if(!/^(?:i (?:say|grin|smile|nod|laugh)|good ?night|yes|yeah|ok|okay|(?:i am|we are)(?: all)?(?: so| very)? (?:tired|exhausted|hurt|wounded))$/[aE](s)&&!e[bo](/,|\band\b/).map(t)[aj](Boolean).every(e=>U[aE](e)))return null}}return i?{pause:al,hours:24*i}:null}(h??i[av](/["“][^"”]*["”]/g,e=>/\?|\b(?:no|not|wait|but|first|then we leave)\b|n't\b/[aE](e)?" x?.":bJ),f,null!=h)
if(p)return p
for(const e of u){const t=f(e),n=!/\?/[aE](e)&&(null==h?H[0][cn](t)||H[1][cn](t):z[aE](e)&&H[0][cn](t))
if((n||s)&&/\b(?:in the|next) morning\b|\btomorrow\b/[aE](t)&&(c=!0),n)l=!1
else if(t&&!/^(?:good ?night|sleep well|sweet dreams|(?:then )?in the morning|(?:the )?next morning|tomorrow)\b/[aE](t)){if(/\?|\b(?:hours?|minutes?|noon|midnight|until|till|sleep|rest|bed|camp)\b/[aE](t+e[aQ](-1)))return null
l=!0}if(!n)continue
const[,a,i,r]=n,u=i&&(+i||(/^an?$/[aE](i)?1:E.indexOf(i)))
if(i&&!(u>0&&u<=48))return null
if(u)d.add(u)
else if(r||!/^rest$|some rest|take a/[aE](a))s=!0
else{if(!/take a/[aE](a))return null
o=!0}}const[m=(s?0:o?1:-1)]=d
return l||m<0||d.size>1||m&&m<6&&s?null:{pause:m&&m<6?aA:al,...(m||!m&&null!=r&&r%1440>=300&&r%1440<720&&!c)&&{hours:m||8}}}(re,ge,!!ce[am]?.[bK])
if(e&&(we||e.heard)&&(al!==t?.pause||!e.note[aP]("meal:")||e.heard))return{duplicate:!0,pause_id:e[bp],tell_them:"The rest the player asked for is already given. Continue the scene.",next_call:null,run_again:null}
t&&(({pause:n,hours:I}=t),ye=!0)}let ke=!1
n||!I||he||(n=I>=6?al:aA),n||!fe||he||(n=ah,ke=!0)
const be=s?String(s)[cm]():null
ne=be||(pe&&ah===n?pe[bp]+"-rest":null)
const ve=!fe&&!/-rest$/[aE](ne||"")&&ce[am]?.[aZ]?.[bq]?.paid,_e=ve&&(he?he[0]===ve[aA]:ve.t===Number(game.currentTurn||0)),Se=ve&&!s&&re[a5]&&ve[a5]===re[a5]
if((_e||Se)&&!he&&!I&&(!n||ah===n))return{duplicate:!0,tell_them:"This scene's recovery was already recorded. Health and Stamina stay as they are.",next_call:null,run_again:null}
if(!he||ne&&he[0]!==ne){const e=(e,t)=>e.note===t+":"+ue||ah===t&&!!re[a5]&&/-rest$/[aE](e[bp])&&/^breather:/[aE](e.note)&&e.note.endsWith("@"+re[a5]),t=de[bm][bb](t=>ne?t[bp]===ne:!fe&&e(t,n))
if(t){const e=w(re[a5])
if(t===de[bm][0]&&Number[cE](t.untimed)&&t.untimed<game.currentTurn&&aA===n&&!he&&!fe&&!s&&I>0&&I<6&&null!=e&&N(e,e+60*I)){const n=k(e+60*I),a={text:t[bp],note:"meal:"+_(re)+"@"+n,state:bD,...ge&&{said:ge.turn,...ye&&{heard:ye}}}
return await game.currentState.update({time:n}),await ce[aF]({jobs:{...ce[b4],Recovery:{...de,applied:[a,...de[bm][aQ](1)]}}}),{duplicate:!0,pause_id:t[bp],tell_them:"The meal already applied. Only the time changed to "+n+bJ,next_call:null,run_again:null}}return{duplicate:!0,pause_id:t[bp],tell_them:"This pause already applied. Recovery and Time stay as they are. Continue the scene.",next_call:null,run_again:null}}if(he)throw new Error('Another rest is still being applied. Run Rest and Recover again with pause_id: "'+he[0]+'". Then run this one.')
if(!n&&de[bm][a3](t=>e(t,ah)))return{duplicate:!0,tell_them:"The short rest here is already given (Fight gives it when it closes a fight). Go on with the scene. Give hours only when the crew really rests.",next_call:null,run_again:null}
if(!n)throw new Error('Say how long the rest is. Run Rest and Recover again with hours: <whole hours> (6 or more is a night, three days are 72). If the player gave no length, ask them: hours, days, or until morning. After a chase, a Challenge or a fight ended with break_off, run it with pause: "breather" and no hours. When Fight closed the fight, the crew has already rested.')
ne=ne||"rest-"+game.currentTurn+"-"+n,ah===n&&!I&&re[aH][a3](e=>e[ao]&&e.out&&ap!==e.out)&&(I=1)}else[ne,n,I,o]=he,te=de.queue.map(([e,t])=>({name:e,kind:cl===t||aW===t?t:t?bk:aO,key:ne})),ie={cook:de.cook||null,medic:de[aW]||null,done:(de[bD]||[])[aQ](),got:de.got},Q=de[ar]
if(!te){const r=I||(al===n?8:0),s=al!==n||I?b(re[a5],r):function(e){const t=b(e,8),n=/\bday\s+(\d+)\D+(\d{1,2}):\d{2}\s*(am|pm)?/i[cn](String(e||""))
return t&&n&&!v(t)?(n[3]?Number(n[2])%12+(/pm/i[aE](n[3])?12:0):Number(n[2]))<6?t:bZ+(Number(n[1])+1)+", 7:00 am":t}(re[a5])
s&&(le=s)
const o=r?s?"Time: "+s+(s===b(re[a5],r)?" ("+r+" hours later).":" (the next morning)."):"Move the time "+r+" hours on.":null
let l=O&&O[aa]?O[aQ]():[]
const c=[],d=re[aH]||[],h=ah===n&&d[aa],u=(re[aM][bb](e=>"Party"===e[an])?.[aY]||[])[aj](e=>cI===e[cg]&&bP!==e[bE]).flatMap(e=>(e[aX]||[]).map(e=>e.ref))[aj](e=>e?.[an]),f=e=>String(e)[cm]()[ac](),p=new Set(h?u[aj](e=>!d[a3](t=>e[ab]?t[a0]?.[ab]===e[ab]:f(t[an])===f(e[an]))).map(e=>f(e[an])):[]),m=e=>p.has(f(e[an]))||G&&e[a0]?.[an]?e[a0]?.[an]:e[an]
if(l[aa]){if(c[aC](...l[aj](e=>p.has(f(e)))),l=l[aj](e=>!p.has(f(e))),!l[aa])return{tell_them:"Not here, so no breather: "+c[bg](a$)+bJ,next_call:null,run_again:null}}else{const t=e=>l[a3](t=>f(t)===f(e)),a=e=>{!e||p.has(f(e))||t(e)||l[aC](e)}
for(const e of d)e[ao]&&a(m(e))
for(const e of u){const n=e[an]
t(n)||c[ag](n)||(p.has(f(n))?c[aC](n):l[aC](n))}const i=ah===n&&fe?.[an]===e&&fe[aY][bb](e=>"order"===e[cg])?.[aX]
for(const e of d){if(i?.[aa]&&!i[a3](t=>t[an]===e[an]))continue
const t=e[a0]&&(e[a0][ak]||e[a0][cJ])
cy!==e.side||e.of||!e[a0]||t&&ai!==t||a(m(e))}}if(!l[aa])throw new Error("Nobody to rest: no Party tracker and no names. Run Rest and Recover again with pause: "+n+' and who: ["<each name>"].');(ce[b5]?.affected?.[aa]||re[aH][a3](e=>e[ba]?.[ca]||e[ba]?.[b$]))&&(await scripts.fightMoves({by:"f5x",timed:JSON[au]({end:!0})}),ce=await a(game,!0))
const g={}
for(const e of re[aM])t[ag](e[an])&&(g[e[an]]=null)
const y=fe?await game.currentState.turnOrder():null,S={}
y?.[bL]===e&&(se={at:re[ay]?.[a0]?.[ab]||null},ah===n&&pe?.[bp]&&(se.rematch=function(e,t,n,a){const i=w(e[a5])
if(null==i||!e[ay]?.[a0]?.[ab])return
const r=[],s=P(n)
for(const n of e[aH])if(R(n)&&s(n))if(ai===n[a0]?.[ak]){const e=n[a0][ab]
e&&w(t[am]?.[b6]?.[e])===i&&r[aC]({id:e,time:i})}else if(!n[a0]&&bi===n.of?.[ak]&&n.of[ab]&&!t[am]?.[cp]?.[n[an]]){const e=j(n)
if(null==e||n.out&&e>0)continue
const t=k(i)
r[aC]({id:n.of[ab],token:n[an],time:i,hp:e,st:n[ba]?.[bn]??null}),(a[aH]||={})[n[an]]={details:{"Wounded at":t}}}return{time:i,rows:r,at:D(e,t)?.back||e[ay][a0][ab]}}(re,ce,y,S)),ah===n&&G&&G===pe?.[bp]&&!await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ay]?.[a0]?.[ab]&&(await i(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e[a5])}(game,re)&&(oe=function(t,n,a,i,r){const s=n[b5]?.now?.close
if(!i||!s?.lost||s.id!==i||!s.saw||a?.[bL]!==e||/\b(?:spar(?:ring)?|practice (?:bout|fight)|friendly (?:duel|match|bout|fight)|training (?:bout|fight|match)|tournament|combat trials|retreat|withdrawal)\b/i[aE](t[co]||""))return null
const o=P(a),l=[],c=[]
for(const e of t[aH]){const t=e[an],a=e.of?.[ab],i=e[a0]
if(o(e))if(e[ao]||cy===e.side)ai!==i?.[ak]||ap===e.out||l[a3](e=>e.id===i[ab])||l[aC]({name:t,sheet:i[an]||t,id:i[ab],player:!!e[ao]})
else if(T(e)){const r=n[am]?.[cp]?.[t]?.id,s=i?.[ab]||r||a
s&&c[aC]({name:t,id:s,...ai===i?.[ak]&&{sheet:i[an]||t},type:i?.[ak]||(r?bc:e.of[ak]),...a&&{of:a}})}}if(!c[aa]||!l[aa]||!t[aH][a3](e=>e[ao]&&o(e)))return null
const d=D(t,n)
return{id:i,turn:r,time:t[a5]||null,place:(d?d[an]:t[ay]?.[an])||"",at:d?.back||t[ay]?.[a0]?.[ab]||null,party:l,winners:c,ready:!1}}(re,ce,y,G,game.currentTurn)))
const x=y?y[aX][aj](e=>ai===e[bj]?.[a0]?.[ak]).map(e=>m(e[bj]))[aj](e=>e&&!p.has(f(e))):[]
y&&t[ag](y[bL])&&(S.turnOrder=null,delete g[y[bL]]),Object[ch](g)[aa]&&(S[aM]=g),s&&(S[a5]=s,ue=_(re)+"@"+s),Object[ch](S)[aa]&&await game.currentState.update(S)
const $=l.map(e=>String(e)[ac]()),C=x[aj](e=>!$[ag](String(e)[ac]()))[aQ](0,15)
te=l.map(e=>({name:String(e),kind:aO,key:ne}))[bM](C.map(e=>({name:String(e),kind:bk,key:ne}))),ae={trackers_ended:Object[ch](g)[bM](y&&t[ag](y[bL])?[y[bL]]:[]),time:o,away:c}}let xe=he&&de.origin
if(xe?.[aD]&&(xe=JSON.parse(JSON[au](xe))),!xe){const e=(re[aH]||[])[bb](e=>e[ao]),t=e?.[a0]?.[ab],a=new Set([e?.[an],e?.[a0]?.[an]][aj](Boolean).map(e=>String(e)[ac]())),i=[]
if(al===n){const e=new Set,n=new Set,r=(r,s,o)=>{const l=bc===s?bc:ai,c=String(o||"")[ac]()
r&&r===t||c&&a.has(c)||(r?e.has(r):!c||n.has(c))||(r&&e.add(r),c&&n.add(c),i[aC]({...r&&{id:r},type:l,name:o||""}))},s=new Set(te[aj](e=>aO===e[cg]).map(e=>String(e[an])[ac]()))
for(const e of re[aM][bb](e=>"Party"===e[an])?.[aY]||[])if(cI===e[cg]&&bP!==e[bE])for(const t of e[aX]||[]){const e=t.ref,n=e?.[ab]||e?.[a0]?.[ab]||e?.[a0],a=e?.[ak]||e?.[a0]?.[ak]||ai
if(![ai,bc][ag](a))continue
const i=(re[aH]||[])[bb](t=>n&&t[a0]?.[ab]===n||e?.[an]&&String(t[an])[ac]()===String(e[an])[ac]());(i||e?.[an]&&s.has(String(e[an])[ac]()))&&r(n||i?.[a0]?.[ab],i?.[a0]?.[ak]||a,e?.[an]||i?.[a0]?.[an]||i?.[an])}for(const e of re[aH]||[]){if(e[ao]||cy!==e.side||!e[a0])continue
const t=e[a0][ak]||e[a0][cJ]||ai;[ai,bc][ag](t)&&r(e[a0][ab],t,e[a0][an]||e[an])}}if(xe={place:ue,clock:le,turn:Number(game.currentTurn||0),...ge&&{said:ge.turn,heard:ye},...se&&{battle:se},...oe&&{defeat:oe},...i[aa]>=2&&{crew:i},out:ah===n&&I>=1&&re[aH][a3](e=>e[ao]&&e.out&&ap!==e.out)},ah!==n){const e=ce[am]?.[aZ],t=function(e){const t=(e[aH]||[])[aj](e=>!e.hidden||"unseen"!==e.hidden.how)
return{place:e[ay]&&{name:e[ay][an],file:e[ay][a0]||null},time:e[a5],present:t.map(e=>e[an]),who:t[aj](e=>!e[ao]&&e[a0]&&[ai,bc][ag](e[a0][ak])).map(e=>e[an]),facts:[]}}(re)
xe.event=e?.record&&e.record[ay]?.[an]===t[ay]?.[an]?$(e.record,t):t}}le=xe[cD]
let $e=null
const Ie=re[aH][bb](e=>e[ao])?.[a0]?.[ab],je=[],Ce=[],Te=[],Ne=[],Re=[],Oe=[],Pe=[],De=ah===n&&!I&&/-rest$/[aE](ne)
let Fe=0,Me=0,Ae=Date.now()
const We=aA===n||al===n&&I>=24
if(We&&!ie.got){const e=(e,t)=>(e[ar]||[])[a3](e=>!/ \(fight\)$/[aE](e)&&t[aE](e)),t=[],n=xe[aD]&&xe[aD][aO][bM](xe[aD][aR])
for(const a of await game.files("Character").getMany(te[aj](e=>aO===e[cg]).map(e=>n?.[bb](t=>t.sheet===e[an])?.id||e[an]))){const n=String(a?.[aK]?.[aN]||"")
if(!a||ap===a[aL]||ap===a[af]||n[ag](bO)&&n[bo](bO)[0]===ne)continue
const i=e(a,/^(no food|hungry|starving$)/i),r=e(a,/^(no water|parched)/i);(i||r)&&t[aC]([a[aq],i,r])}const a=t[aj](e=>e[1])[aa],i=t[aj](e=>e[2])[aa],{took:r}=t[aa]?await scripts.sailPlan({by:"sail",ship:"",restock:{food:-a,water:-i,fed:1}}):{}
let s=r?r.food:a,o=r?r.water:i
ie.got=Object.fromEntries(t.map(([e,t,n])=>[e,[+(!t||s-- >0),+(!n||o-- >0)]]))}for(;Fe<te[aa]&&(!ae||Ae-ee<900);){const e=te[aQ](Fe,Fe+(De?2:1)),t=xe[aD]&&xe[aD][aO][bM](xe[aD][aR]),a=await game.files("Character").getMany(e.map(e=>t?.[bb](t=>t.sheet===e[an])?.id||e[an]))
if(!De&&(Fe||ae)&&Date.now()-ee>=1700)break
Fe+=e[aa],Ie&&($e=a[bb](e=>e?.[ad]===Ie)||$e),Pe[aC](...e[aj]((e,t)=>!a[t]).map(e=>e[an]))
const s=a[aj]((t,n)=>t&&aO===e[n][cg])
for(const e of s)await A(game,ce,re,e,De&&(e=>!xe[aD]||xe[aD][aO][a3](t=>t.id===e)))
const l=xe[aD]
if(l)for(const e of a[aj](Boolean))(F(e)||e.hp<=0||[aw,cb][ag](e[af]))&&(l[aR]=l[aR][aj](t=>t.id!==e[ad]))
for(const t of a[aj]((t,n)=>t&&cl===e[n][cg]))(t[az]||[])[a3](e=>cv===e.key)||(t[ar]||[])[a3](e=>f[aE](String(e)))||m(t[ar]||[])||(await t[aF]({stamina:t[aG],temporary_effects:(t[az]||[])[bM]([y(ie.cook)])}),je[aC](t[aq]+": well fed by "+ie.cook+" (Hearty Cooking): Stamina "+t[aG]+"/"+t[aG]+", +1 Valor at the next fight's start"))
for(const t of a[aj]((t,n)=>t&&aW===e[n][cg])){if((t[ar]||[])[a3](e=>f[aE](String(e))||/hungry|no food|^starving$/i[aE](String(e))))continue
const e=Math.min(p(t[ax]),p(t.hp)+p(t[aT]))
await t[aF]({hp:e})
const n=l?.[aO][bb](e=>e.id===t[ad])
n&&(n.after=t.hp),je[aC](t[aq]+": treated by "+ie[aW]+" (Field Medic): Health "+e+"/"+p(t[ax]))}for(const e of s){if(ap===e[aL]||ap===e[af]){je[aC](e[aq]+": dead, no recovery")
continue}const t=e[aK]||{},a=String(t[aN]||""),s=a[ag](bO)?a[bo](bO)[0]:"",c=a[ag](bO)?a[bo](bO)[aQ](1)[bg](bO):a,h=s&&/\|([134])$/[cn](c),w=h?c[aQ](0,-2):c
if(s===ne){je[aC](e[aq]+": already rested for this pause, nothing changed")
continue}const k=o||t.scene_id||"",b=k&&w===k?h?Number(h[1]):/:night$/[aE](s)?4:/:meal$/[aE](s)?3:1:_e&&ve.ids[ag](e[ad])?1:0,v=al===n?4:aA===n?3:1,_=(e[ar]||[]).map(String)
let $=_[aj](e=>!/ \(fight\)$/[aE](e))
const I=[]
let j=!1
if(We){const t=e=>$[a3](t=>e[aE](t)),a=t(/^(no food|hungry|starving$)/i),i=t(/^(no water|parched)/i),[r,s]=(ie.got||{})[e[aq]]||[1,1],o=r&&t(/^starving/i),l=r&&s&&t(/^(no food|hungry|no water|parched)/i)
j=(a||i)&&r&&s&&$[ag](a6),$=$[aj](e=>!(r&&/^(no food|hungry|starving)/i[aE](e)||s&&/^(no water|parched)/i[aE](e))),o&&$[aC]("Starving (until a night's rest)"),r&&s?(l||o)&&I[aC]((o&&aA===n?"fed: Hungry ends, Starving ends after a night's rest":"fed and watered: shortage ends")+(j?"; the collapse ends":"")):Ce[aC](e[aq]+" (no "+(r?"Water":s?"Food":"Food or Water")+" aboard)")}const C=m($),T=$[a3](e=>f[aE](e))
if(aA===n&&!ie.cook&&u(e,"hearty-cooking")){ie.cook=e[aq]
for(const t of ie[bD])t!==e[aq]&&te[aC]({name:t,kind:cl,key:ne})}if(al!==n&&!ie[aW]&&u(e,"field-medic")){ie[aW]=e[aq]
for(const t of ie[bD])t!==e[aq]&&te[aC]({name:t,kind:aW,key:ne})}al===n||ie[bD][ag](e[aq])||ie[bD][aC](e[aq]),al===n&&$[a3](e=>/^starving \(until/i[aE](e))&&($=$[aj](e=>!/^starving \(until/i[aE](e)),I[aC]("rested: Starving ends"))
let{hp0:N,st0:R,maxSt:O,newHp:P,newSt:D,note:F,fed:M}=g(e,v,b,C,T,ie)
if(j&&(P=Math.max(P,p(e[aT]))),P>0&&$[ag](a6)){$=$[aj](e=>a6!==e),j||I[aC]("Incapacitated ends")
const t=await i(game,cc)||[],n=t[aj](t=>t!==e[aq])
n[aa]<t[aa]&&await r(game,cc,n[aa]?n:null)}const A={hp:P,stamina:D,valor:e[bh],temporary_effects:M?[y(ie.cook)]:[],scene_state:{...t,technique_uses:{},overdrives_used:[],card_marks:d(t,ce),last_recovery_scene:ne+bO+k+bO+Math.max(b,v)}},W=(e[az]||[])[aa]
Object.assign(A,await S(0,e))
const L=[]
if(Q&&Q[aa]&&$[aa]){const e=Q.map(e=>String(e)[ac]())
for(const t of $)e[ag](t[ac]())&&L[aC](t)
$=$[aj](t=>!e[ag](t[ac]()))}$[bg](bO)!==_[bg](bO)&&(A[ar]=$)
const E=l?.[aO][bb](t=>t.id===e[ad])
E&&aw!==e[af]&&(E.hp=N,E.max=p(e[ax]),E[bV]=e[bV]||0,E.rising=(e[ar]||[])[ag]("Rising"))
const H=N,q=R
await x(e,A),p(e.hp)>p(e[ax])&&(await e[aF]({hp:p(e[ax])}),P=p(e[ax]))
const J=P>H?"+"+(P-H):P<H?"at max":"+0",U=D>q?"+"+(D-q):D<q?"at max":"+0",B=A[bl]?"; form back to "+e[a9]:"",z=(W?cj+W+" scene effect(s)":"")+(L[aa]?cj+L[bg](a$):"")+(I[aa]?bC+I[bg](bC):"")+(F?bC+F:"")
E&&E.max&&(E.after=e.hp,E.rest=e[aK]?.[aN]),Ne[aC](e),Te[aC]({n:e[aq],hp:[H,P,p(e[ax])],st:[q,D,O]}),je[aC](e[aq]+bT+J+" Health ("+P+"/"+p(e[ax])+"), Stamina "+U+" ("+D+"/"+O+"), Valor "+e[bh]+B+z),e[bB]>0&&e.experience>=e[bB]&&Re[aC](e[aq]+bT+e.experience+"/"+e[bB]+" XP (level "+e[bV]+" -> "+(e[bV]+1)+")")}const c=a[aj]((t,n)=>t&&bk===e[n][cg])
for(const e of c){if(!e)continue
const t={};(e[az]||[])[aa]&&(t[az]=[]),Object.assign(t,await S(0,e))
const n=e[aK]||{};(Object[ch](n.technique_uses||{})[aa]||(n.overdrives_used||[])[aa]||(n.card_marks||[])[aa])&&(t[aK]={...n,technique_uses:{},overdrives_used:[],card_marks:d(n,ce)}),Object[ch](t)[aa]&&(await x(e,t),p(e.hp)>p(e[ax])&&await e[aF]({hp:p(e[ax])}),Oe[aC](e[aq]))}const h=Date.now()
if(Me=Math.max(Me,h-Ae),Ae=h,Ae-ee+Me>900||Fe>=6)break}const Le=te[aQ](Fe),Ee=Le[aa]>0||Fe>0&&Ae-ee>=1200
if(!Ee&&xe[aD]){const e=xe[aD]
e[cD]=xe[cD]||null,e[aO]=e[aO][aj](e=>e.max&&null!=e.after),e[aO][aa]&&e[aR][aa]||delete xe[aD]}const He=Ee?de[bm]:[{text:ne,note:n+":"+xe[ay],state:bD,...ah!==n&&null!=xe.said&&{said:xe.said,...xe.heard&&{heard:!0}},...aA===n&&!I&&null!=w(xe[cD])&&{untimed:game.currentTurn}},...de[bm]],qe=ah===n?aA:aA===n?al:null,Je=qe&&!Ee?$e||await game.playerCharacter():null
await h(ce,{me:Je,applied:He,pause:[ne,n,I??null,o||null],queue:Le,more:Ee,conditions:Q||[],meal:ie,origin:xe,rested:Ne,clearMoves:ae?.[bu][ag](e),clearChecks:ae&&re[aM][a3](e=>"Challenge Meter"===e[an])})
let Ue=[],Be=null
if(!Ee&&al===n&&!xe[aD]){const e=Number((/^Day (\d+)/i[cn](String(le?.[bE]??le??""))||[0,0])[1])
if(e>0&&(xe.crew||[])[aa]>=2&&ce[am]?.[cr]!==e&&Date.now()-ee<900)try{const t=new Map,n=new Map
for(const e of Ne)e&&e[ad]!==Ie&&(e[ad]&&t.set(e[ad],e),e[aq]&&n.set(String(e[aq])[ac](),e))
const a=[],i=[],s=[]
for(const e of xe.crew){const r=e.id&&t.get(e.id)||e[an]&&n.get(String(e[an])[ac]())
r?a[aC]({f:r,type:e.type||ai}):bc===e.type?s[aC](e):i[aC](e)}const o=async(e,t,n)=>{if(!n[aa])return
const i=n.map(e=>e.id?{referenceId:e.id,fileTypeSlug:t}:e[an])
for(const n of await game.files(e).getMany(i))n&&n[ad]!==Ie&&a[aC]({f:n,type:t})}
await o(bt,ai,i),await o("NPC",bc,s),Ue=await async function(e,t){const n=e[aj](e=>e?.f&&ap!==e.f[aL]&&ap!==e.f[af])
if(n[aa]<2||!t)return[]
const a=bZ+t+": shared camp and watch",i=e=>e&&("hostile"===e[aU]||"ended"===e[aU]),r=e=>(e?.[cz]||[])[a3](e=>String(e)[ag](a)),s=e=>i(e)||r(e)?null:(e?.trust||0)<2?"trust":(e?.[bN]||0)<2?bN:null
let o=null
for(let e=0;e<n[aa];e++)for(let t=e+1;t<n[aa];t++){const a=n[e],r=n[t]
if(a.f[ad]===r.f[ad])continue
const l=(a.f[aS]||[])[c(a.f[aS],r.f)],d=(r.f[aS]||[])[c(r.f[aS],a.f)]
if(i(l)||i(d))continue
const h=s(l),u=s(d)
if(!h&&!u)continue
const f=(l?.trust||0)+(l?.[bN]||0)+(d?.trust||0)+(d?.[bN]||0),p=Math.min(l?.trust||0,d?.trust||0);(!o||f<o.score||f===o.score&&p<o.lowT)&&(o={a,b:r,ka:h,kb:u,score:f,lowT:p})}if(!o)return[]
const d=[]
for(const[e,t,n]of[[o.a,o.b,o.ka],[o.b,o.a,o.kb]]){if(!n)continue
const i=e.f,s=t.f,o=(i[aS]||[])[aQ](),h=c(o,s),u={referenceId:s[ad],slug:s[cB],fileTypeSlug:t.type},f=h<0?{person:u,name:s[aq],status:bd,bond:bF,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[h],history:(o[h][cz]||[])[aQ]()}
if(r(f))continue
f[bj]||(f[bj]=u),f[an]=s[aq],f.bond||(f.bond=bF),f[aU]&&"heard of"!==f[aU]||(f[aU]=bd)
const p=f[n]||0,m=Math.min(2,p+1)
m!==p&&(f[n]=m,f[cz]=l(f[cz],a),h<0?o[aC](f):o[h]=f,await i[aF]({relationships:o}),d[aC](i[aq]+" about "+s[aq]+" ("+n+bT+p+"->"+m+")"))}return d}(a,e),Ue[aa]&&await r(game,cr,e)}catch(e){Be="Camp bond skipped: could not update companion bond."}}const ze=re[aM][bb](e=>bv===e[an]),Qe={}
let Ve=null
Ee||al!==n||(Ve=I>=24?(I>=48?Math[b9](I/24)+" days have":"A day has")+" passed here: say so in your reply"+(b(le,1)?", and that it is "+String(le)[av](/^.*, /,""):"")+bJ:!b(le,1)||v(le)?"A night has passed here: say in your reply that the night passed and morning came.":"The long rest is over and it is "+String(le)[av](/^.*, /,"")+": say that hour in your reply.")
let Ge=null
const Ke=xe.out
if(!Ee&&(aA===n||al===n||Ke)){const e=ze&&(ze[aY]||[])[bb](e=>bQ===e[bE]),t=e&&String(e[bp]||"")[cm](),a=t&&!/^not set$/i[aE](t)?t:null
Ge=(Ke?"The player's character was out for "+I+" hour"+(I>1?"s":"")+". ":"")+(al===n||I>=6?(I>=48?Math[b9](I/24)+" days passed":I>=24?"A day passed":al!==n||b(le,1)&&!v(le)?"Hours passed":"A night passed")+", and the opposition used it. One enemy or rival of "+(a||cd)+" completes a full step of their plan off screen: do what the Episode tracker's If the player does nothing says, or move them where their goal takes them.":"An hour passed. One enemy or rival of "+(a||cd)+" takes a small step off screen: they scout, gather, close in or send word.")+" Show it in this reply as its own last paragraph, starting with the bold word Meanwhile: one or two sentences of what the player's character sees, hears or is told. The first move against someone the player cares about is a warning they can still act on, not a loss."}let Xe=null
if(!Ee){const e=ze
if(e){const t=(e,t)=>"list"===e[cg]&&e[bE]===t,n=e[aY].findIndex(e=>t(e,"Done")||t(e,"Just finished")),a=[],i=new Set
let r=e[aY].map(e=>{if(!t(e,ck)&&!t(e,"Side quests"))return e
const n=[]
for(const t of e.items||[]){const e=String(t[bp]||"")[cm]()[ac]()
bD===t.state||"failed"===t.state?a[aC](t):i.has(e)||(i.add(e),n[aC](t))}return{...e,items:n}})
const s=n>=0&&e[aY][n].items||[],o=new Set,l=[]
for(const e of a.reverse()[bM](s)){const t=String(e[bp]||"")[cm]()[ac]()
o.has(t)||(o.add(t),l[aC](e))}const c={...n>=0?e[aY][n]:{kind:"list"},label:"Done",items:l[aQ](0,8)}
if(n>=0?r=r.map((e,t)=>t===n?c:e):a[aa]&&(r=r[bM]([c])),JSON[au](r)!==JSON[au](e[aY])){const{name:t,...n}=e
Qe[bv]={...n,fields:r},a[aa]&&(Xe="Moved to Done on the Quest log: "+a.map(e=>e[bp])[bg](" | ")[aQ](0,300)+bJ)}const d=r[bb](e=>t(e,ck))
d&&!(d.items||[])[a3](e=>"open"===e.state||!e.state)&&(Xe=(Xe?Xe+bT:"")+"The Main quest has no open step: add the next one from the active Arc's question.")}}let Ye=null,Ze=null,et=null
const tt=ce[am]?.[bK]&&ce[b4]?.[cf]
if(!(Ee||al===n&&tt)){const e=al===n,t=ze,a=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[bb](e=>bv===e[an])||{})[aY]||[],i=n&&n[an]?n[an]:String((a[bb](e=>bQ===e[bE])||{})[bp]||"")[cm]()
return!i||/^not set$/i[aE](i)?null:game.files("Arc").get(i)}(game,ce[am],t?[t]:[])
if(e&&a)if((a[cK]||[])[aa])bd!==a[aU]&&cs!==a[aU]?Ye="Follow Do First for the closed season's World Update and successor.":a[cK].every(e=>b1===e[aU])&&(Ye="Run World Update with season true: it closes the season and offers its card.")
else if(bd!==a[aU]&&cs!==a[aU])Ye="Arc check: "+a[aq]+" is "+(a[aU]||"not active")+". Open the next season in this reply: follow New sea: turn the Arc from step 2."
else{const e=(a.resolution_conditions||[]).map((e,t)=>t+1+") "+String(e)[cm]())[bg](bC)
Ye="Arc check, "+a[aq]+" (open since day "+(a.opened_day??"?")+"). Question: "+String(a[cL]||b2)[cm]()+". It ends when one of these is true: "+(e||b2)+". Rule now from what happened in play. If one is true or the question is answered, follow New sea: turn the Arc in this reply. If none is, write the Arc's currentSituation new with update(): one short paragraph, where things stand today and what is in motion."}if(a){const t=(e,t)=>{const n=String(e||"")[av](/\s+/g,bT)[cm]()
return n[aa]>t?n[aQ](0,t-1).trimEnd()+"…":n},n=a&&a[cK]||[],i=n[bb](e=>e&&b1!==e[aU])||null,r=(e,t)=>{const n=e[aj](e=>!1===e?.[cM]&&b1!==e[aU])
return n[0]?.[bA]<=t+2?n:[]},s=i?function(e,n,a,i){const r=cA+n[bA]+" of "+a
return n[cM]?[[bG,t(e,158)],[bf,t(r+a$+n.title+(n[ay]?" ("+n[ay]+")":"")+", draft: "+n.what_happens,158)],["Cast",t((n.cast||[])[bg](a$),158)],[ct,t((n.opponents||[])[bg](a$)||"Nobody to fight in this episode.",158)],[a7,t(n.if_ignored,158)],[bw,t("The choice: "+String(n.choice||"")[av](/^The choice:\s*/i,""),158)],[bR,t("Possible ending: "+n.cliffhanger,158)],...i?[[b3,t(i,158)]]:[]]:[[bG,t(e,158)],[bf,r+", Not written yet."],[bw,"Not written yet. Run Plan Season with no input before play."],...i?[[b3,t(i,158)]]:[]]}(a[cL],i,n[aa],a.currentSituation):[[bG,"No season planned."],[bf,aI],["Cast",aI],[ct,aI],[a7,aI],[bw,aI],[bR,aI]],o=re[aM][bb](e=>"Episode"===e[an]),l=o?s.map(([e])=>String(((o[aY]||[])[bb](t=>t[bE]===e)||{})[bp]||""))[bg](bO):null,c=(o?.[aY]||[])[bb](e=>"Rewrite first"===e[bE])
if(i?.[cM]&&c&&c[bp][aP](cA+i[bA]+bT)&&s.splice(7,1,[c[bE],c[bp]]),o?.[aY]?.[aa]===s[aa]&&l===s.map(e=>e[1])[bg](bO)||(Qe.Episode={hidden:!0,lasts:"game",fields:s.map(([e,t])=>({kind:bp,label:e,text:t}))},et="The Episode tracker is rewritten"+(i?" from "+a[aq]+", episode "+i[bA]:": no season is planned")+bJ),e&&i&&bd===a[aU]){const e=r(n,i[bA]),t=" Run Plan Season with review true for episode "+i[bA]+". Answer its episode_check from this scene and follow its next_call."
Ze=String(a[cL]||"")[aP]("Skeleton:")?"The season is rolled but its first question is not answered. Answer it now, in this reply: run Plan Season with no input and do what its result says.":e[aa]?e[aa]+" episodes of the season are not written out. Write them now, in this reply: run Plan Season with no input, then run Plan Season with episodes: the unwritten episodes it asks for, up to 4 in one call."+(!1===i[cM]?"":t):"Episode check."+t}}}Object[ch](Qe)[aa]&&await game.currentState.update({trackers:Qe})
const nt=!Ee&&xe[aD],at=Je&&ap!==Je[aL]&&ap!==Je[af]&&p(Je.hp)<=0?Je[aq]+" is still down ("+p(Je.hp)+"/"+p(Je[ax])+" Health)"+(nt?bJ:": run Rest and Recover with pause "+qe+" next."):null,it=ah===n?fe?"Breather after the fight":"Breather":aA===n?"Meal and rest":"Night's rest",rt=[ke?"No pause was given and a fight just ended, so this is a breather.":null,je[aa]?it+": "+je[bg](bC)+bJ:null,Ue[aa]?"Camp bond: "+Ue[bg](bC)+bJ:Be,Ce[aa]?"The meal could not be made for "+Ce[bg](a$)+": the shortage stays.":null,at,ae&&ae.away[aa]?"Not here, so no "+(ah===n?ah:"rest")+": "+ae.away[bg](a$)+bJ:null,Pe[aa]?"No sheet for "+Pe[bg](a$)+": not rested.":null,Oe[aa]?"Scene effects ended for "+Oe[bg](a$)+bJ:null,ae&&ae[bu][aa]?"Ended: "+ae[bu][bg](a$)+bJ:null,ae?ae[a5]:null,Re[aa]?Re[bg](bC)+" can level up: offer Apply level-up after the scene.":null,Le[aa]?Le[aa]+" still to rest.":Ee?"Recovery paid. Finish the scene checks.":null,Ve,Xe,Ye,Ze,et,nt?ce[b4]?.[aB]?"After Fight brings everyone back, run Do First for the victors' decision.":M(nt):Ge][aj](Boolean),st=Ee||nt?null:al===n?ce[b4]?.[cf]?.started?"Run World Update with night: true. Follow next_call.":"Run World Update with night: true as your last call.":at?"Run Rest and Recover with pause "+qe+bJ:null
return!Ce[aa]||st||Ee||rt[aC]("Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock."),{tell_them:rt[bg](bT),next_call:st,run_again:Ee?'Run Rest and Recover again with pause_id: "'+ne+'".':null,pause_id:ne,pause:n,recovered:je,healed:Te[aa]?Te:null,ready_for_level_up:Re[aa]?Re:null}}})

