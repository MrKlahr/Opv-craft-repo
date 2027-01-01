// $craft {"referenceId":"01a1e335-8ada-782c-b71d-5fa7bd9bf70c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="toLowerCase",ad="operationAvailability",af="$referenceId",ag="includes",ah="breather",ai="character",aj="filter",ak="fileTypeSlug",al="night",am="marks",an="name",ao="isPlayer",ap="dead",aq="captured",ar="$name",au="conditions",av="replace",aw="max_hp",ax="people",ay="place",az="meal",aA="temporary_effects",aB="stringify",aC="update",aD="defeat",aE="test",aF="Fight return",aG="push",aH="max_stamina",aI="None yet.",aJ="scene_state",aK="vital_status",aL="capture",aM="trackers",aN="last_recovery_scene",aO="party",aP="startsWith",aQ="slice",aR="winners",aS="relationships",aT="health_increment",aU="status",aV="medic",aW="entries",aX="fields",aY="Scene cast",aZ="Still down",a$="some",a_=", ",a0="pendingPurpose",a1="file",a2="Rest and Recover with pause ",a3="base_image",a4="Defeat update",a5="time",a6="Incapacitated",a7="If the player does nothing",a8="find",a9="applied",ba="World update",bb="lasting_form",bc="details",bd="npc",bf="active",bg="This episode",bh="join",bi="starting_valor",bj="monster",bk="person",bl="fighter",bm="active_form",bn="text",bo="stamina",bp="split",bq="recovery",br="flaw_files",bs="available",bt="Captors",bu="Character",bv="trackers_ended",bw="Quest log",bx="Next beat",bz="update_key",bA="Rematch",bB="number",bC=".",bD="xp_next_level",bE="; ",bF="Defeat",bG="done",bH="label",bI="New acquaintance",bJ="Question",bK="enemy",bL="Voyage underway",bM="tracker",bN="concat",bO="affection",bP="|",bQ="Player faction",bR="Current season",bS="A sign to show",bT="fight",bU="skill_files",bV=" ",bW="Start a Fight",bX="level",bY="faction",bZ="lines",b$="keys",b_="fast-healing",b0="Day ",b1="Fight Weaken",b2="defense_roll_bonus",b3="played",b4="none written",b5="Last outcome",b6="jobs",b7="Wounded",b8="skill",b9="stamina_increment",ca="floor",cb="Fight Boost",cc="neutralized",cd="Down at sea",cf="this island",cg="Sail voyage",ch="kind",ci="effective_skills",cj="exec",ck="; cleared ",cl="Main quest",cm="fed",cn="trim",co="purpose",cp="Promoted",cq="chosen",cr="touched",cs="Camp bond",cu="resolving",cv="Opponents",cw=":yes",cx="well-fed",cy="prisoners",cz="kill",cA="ally",cB="history",cC="Episode ",cD="$slug",cE="finale:",cF="clock",cG="isSafeInteger",cH="neutral",cI="Reserves",cJ=" lives.",cK="records",cL="$fileTypeSlug",cM="episodes",cN="question",cO="written"
const e="Valor combat",t=[e,"Challenge Meter"],n="Script Memory",a=async(game,e)=>await game.files(n).get(n)||(e?await game.files(n).create({name:n,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),i=(game,e)=>(async(game,e,t)=>{const n=await a(game,!1),i=n&&n[am]&&n[am][t]
return null==i?null:JSON.parse(JSON[aB](i))})(game,0,e),r=(game,e,t)=>async function(game,e,t,n){const i=await a(game,!0),r={...i&&i[am]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await i[aC]({[e]:r})}(game,am,e,t),s=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,o=e=>(e||[]).flatMap(e=>String(e)[bp](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aE](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),s[aE](e)&&!/^Day \d+: fought /[aE](e)?3:0)}})
function l(e,t){let n=[...e||[],t]
for(;n[aa]>3;){const e=o(n[aQ](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[bn])[bh](bE)
for(;t()[aa]>600&&e[1]?.dated;)e.splice(e.indexOf(e[aj](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aQ](0,600),...n[aQ](2)]}return n}function c(e,t){const n=t[af],a=String(t[cD]||"")[ac](),i=String(t[ar]||"")[ac]()
return(e||[]).findIndex(e=>e&&(e[bk]?.[ab]?e[bk][ab]===n:e[bk]?.slug?String(e[bk].slug)[ac]()===a:String(e[an]||"")[ac]()===i))}function d(e,t){const n=t[am]||{},a=t[b6]?.[ba]||n[a4],i=n[ba],r=n["Season finale"],s=n.Politics,[o,l]=String(n["World offer"]||"")[bp](bP),c=[n["Sea offer"]||{turn:0},{turn:n[bF]?.offered||0,key:n[bF]?.key},...Object.values(n["World departures"]||{}),{turn:Number(o),key:"after "+l+" at turn "+o}].sort((e,t)=>t.turn-e.turn)[0],d=a?.key||c.turn&&c.turn>=(i?.turn||0)&&c.key
return(e.card_marks||[])[aj](e=>d&&d!==i?.key&&(e==="wu:"+d+cw||e==="wu:"+d+":no"||e[aP]("off:"+d+":"))||r?.[bz]&&!r[bG]&&(e===cE+r[bz]+cw||e===cE+r[bz]+":no"||e[aP]("off:"+r[bz]+":"))||s?.key&&e[aP]("pol:"+s.key+":"))}async function h(e,{applied:t,pause:n,queue:a,more:i,conditions:r,meal:s,origin:o,rested:l,clearChecks:c,clearMoves:h,me:u,stillDown:f}){const p={applied:t[aQ](0,12),pending:i?n:null,queue:a.map(e=>[e[an],cm===e[ch]||aV===e[ch]?e[ch]:bl===e[ch]]),conditions:r,...i?{origin:o}:{},...a[aa]&&(s.cook||s[aV]||s[bG][aa]||s.got)?{cook:s.cook,medic:s[aV],done:s[bG],got:s.got}:{}},m={jobs:{...e[b6],Recovery:p}}
c&&delete m[b6].Checks,h&&e[bT]?.moves&&(m[bT]={...e[bT]},delete m[bT].moves)
const g=e[am]?.[aY]
if(i&&g?.[bq]?.paid?.t===o.turn){const t={...g[bq],paid:{...g[bq].paid,meal:n[0]}}
m[am]={...e[am],"Scene cast":{...g,recovery:t}}}else if(!i&&g?.[bq]){const{recovery:t,...n}=g
m[am]={...e[am],"Scene cast":n}}if(!i&&o.event?.who?.[aa]){const t=I(e[am]?.["Scene end"],{...o.event,t:o.turn})
m[am]={...m[am]||e[am],"Scene end":t}}if(l[aa]&&e[am]?.[b7]){const t={...e[am][b7]}
for(const e of l)e[af] in t&&(e.hp>=e[aw]&&e[bo]>=e[aH]?delete t[e[af]]:t[e[af]]=o[cF]||null)
m[am]={...m[am]||e[am],Wounded:t}}if(i||!f&&!e[am]?.[aZ]||(m[am]={...m[am]||e[am],"Still down":a2+f},f||delete m[am][aZ]),o.battle&&!i){const t=o[aD]
m[am]={...m[am]||e[am]}
const{rematch:n}=o.battle,a=n?.at||o.battle.at
if(a&&n){const e={...m[am][bA]}
for(const[t,i]of Object[aW](e))e[t]=i[aj](e=>N(e[a5],n[a5])&&!n.rows[a$](n=>e.id===n.id&&(!n.token||t===a&&e.token===n.token))),e[t][aa]||delete e[t]
n.rows[aa]&&(e[a]=[...e[a]||[],...n.rows]),Object[b$](e)[aa]?m[am][bA]=e:delete m[am][bA]}const i=e[am]?.[bF]
if(i?.ready||delete m[am][bF],t?.[aO][aa]&&t[aR][aa]){i?.ready&&!i.gone&&null!=i.offered&&i.key==="defeat:"+i.id&&!m[am][a4]&&d(u?.[aJ]||{},e)[ag]("wu:"+i.key+cw)&&(m[am][a4]={key:i.key,place:i[ay]}),m[am][bF]=t
const n=e[b6]?.[aF]
n?.back&&n.back===t.at&&n.at===o.battle.at&&(m[b6][aF]={...n,lost:!0})}}await e[aC](m)}const u=(e,t)=>(e[bU]||[])[a$](e=>e&&e.key===t)||(e[ci]||e.skills||[])[a$](e=>e&&e[b8]&&(e[b8].slug===t||e[b8][cD]===t)),f=/parched|thirst|dehydrated|no water/i,p=e=>{const t=Number(String(e??"")[bp]("/")[0][cn]())
return Number.isFinite(t)?t:0},m=e=>e[a$](e=>/hungry|no food|^starving$/i[aE](e))
function g(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,d=3===t&&r.cook&&!i&&!a,h=p(e.hp),u=p(e[aw]),f=p(e[bo]),m=p(e[aH]),g=p(e[aT]),y=p(e[b9])
let w=h,k=f,b=""
const v=e=>{b=b?b+bE+e:e}
if(i)b="thirst: rest restores nothing"
else if(4===t)w=a?h:u,k=a?s(m,f+l((m-f)/2)):m,a&&(b="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*g,c=a?l(e*y/2):e*y
w=s(u,h+i+(r[aV]&&!a&&e?g:0)),r[aV]&&!a&&e&&(b="treated by "+r[aV]+" (Field Medic): +1 Health Increment"),k=s(m,f+c),a&&(b="hungry: no Health, half Stamina"),n>0&&v("already recovered this scene")}if(d&&(k=m,v("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[ci]||e.skills||[])[a$](e=>e&&e[b8]&&(b_===e[b8].slug||b_===e[b8][cD]||/^fast healing$/i[aE](String(e[b8][an]||e[b8][ar]||""))))&&w<u){const e=l(1.5*g)
w=s(u,w+e),v("Fast Healing +"+e+" Health")}if(w>h&&(e[br]||[])[a$](e=>e&&"slow-healing"===e.key)){const e=c((w-h)/2)
v("Slow Healing: half the Health back (+"+e+", not +"+(w-h)+")"),w=h+e}return{hp0:h,st0:f,maxSt:m,newHp:w,newSt:k,note:b,fed:d}}const y=e=>({key:cx,kind:"other",source:"Hearty Cooking ("+e+")",expires:"the next rest",stat_adjustments:[{stat:bi,amount:1}]})
function w(e){const t=e?.[bH]??e,n="string"==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cj](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ac]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return r=i,Number[cG](r)&&r>=0?i:null
var r}function k(e){const t=e%1440,n=Math[ca](t/60)
return b0+Math[ca](e/1440)+a_+(n%12||12)+":"+String(t%60).padStart(2,"0")+bV+(n<12?"am":"pm")}function b(e,t){const n=String(e||""),a=/\bday\s+(\d+)/i[cj](n),i=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[cj](n)
if(!a||!i||!t)return null
const r=60*(i[3]?Number(i[1])%12+(/pm/i[aE](i[3])?12:0):Number(i[1]))+Number(i[2])+60*t,s=Number(a[1])+Math[ca](r/1440),o=r%1440,l=Math[ca](o/60)
return b0+s+a_+((l+11)%12+1)+":"+String(o%60).padStart(2,"0")+bV+(l<12?"am":"pm")}const v=e=>/\b(?:[5-9]|1[01]):\d\d am$/[aE](String(e||""))
function _(e){const t=e[ay],n=t&&(t[a1]&&(t[a1][ab]||t[a1].slug)||t[an])||"here"
return String(n)[ac]()[aQ](0,90)}async function S(game,e){const t={}
return e[bm]&&e[bb]&&e[bm]!==e[bb]?(t[bm]=e[bb],e[a3]&&e[a3].url&&(t.image=e[a3],t[a3]={}),t):t}async function x(e,t){const n={}
for(const e of[a3,"image"])e in t&&(n[e]=t[e],delete t[e])
if(await e[aC](t),Object[b$](n)[aa])try{await e[aC](n)}catch(e){if(e&&"WAITING_FOR_PLAYER"===e.code)throw e}}function $(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function I(e,t){return e?e.next?{...e,next:I(e.next,t)}:e[ay]&&t[ay]&&e[ay][an]!==t[ay][an]?{...e,next:t}:{...$(e,t),t:e.t,ok:e.ok||t.ok}:t}const j=e=>{const t=e&&e[bc]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cj](n??"")
return bB==typeof n?n:a?+a[1]:null},C=e=>/\b(down|out cold|unconscious|knocked out|collapsed|incapacitated|defeated|beaten)\b/i[aE](e.out||"")&&!(e=>/\b(dead|died|dies|killed|slain|captur\w*|captive|custody|prison\w*|imprisoned|jail\w*|arrested|tied|bound|chain\w*|shackle\w*|\w*cuffed|locked|sealed|brig|cell|caged?|fled|escaped|gone|left(?= the| with| for| town|$))\b/i[aE](e.out||""))(e)
function R(e,t){const n=t?.[bc],a=n?.leader,i={}
if(a>0&&"flunky"===e?.npc_type){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[a1]&&e&&(n?.[cb]||n?.[b1])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bp](a_))if(t){const[e,n]=t[bp](bV)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bU]=t("Fight skills",e[bU]),i[br]=t("Fight flaws",e[br]),i.defense=n["Fight Defense"]??e.defense,i.resistance=n["Fight Resistance"]??e.resistance,i.move=n["Fight Move"]??e.move,i[b2]=(e[b2]||0)+(n["Fight Defense rolls"]||0)}return Object[b$](i)[aa]?Object.create(e,Object.fromEntries(Object[aW](i).map(([e,t])=>[e,{value:t}]))):e}const T=e=>e&&!e[ao]&&bK===e.side&&!e.out&&(j(e)??1)>0,N=(e,t)=>null!=e&&null!=t&&Math[ca](e/1440)===Math[ca](t/1440),O=e=>e&&!e[ao]&&bK===e.side&&(!e.out||C(e)),P=e=>e&&!e[a1]&&e.of?.[ab]&&e.of[ab]+bP+e[an][ac]()[av](/ \d+$/,"")
function D(e){const t=new Set(e[aW].map(e=>e[an][ac]())),n=new Set(e[aW].map(e=>P(e[bk]))[aj](Boolean))
return e=>t.has(e[an][ac]())||n.has(P(e))}function F(e,t){const n=t[b6]?.[aF]
return n?.back&&n.at&&n.at===e[ay]?.[a1]?.[ab]?n:null}const M=e=>ap===e[ad]||ap===e[aK]||e[aw]>0&&e.hp<=-e[aw]
function A(e){return"The victors decide by motive and opportunity. Pick one of "+e[aR].map(e=>e[an])[bh](a_)+". Run World Update with defeat_id "+JSON[aB](e.id)+", victor their full name and defeat kill, capture or leave. Keep that decision with the victors."}async function W(game,e,t,n,a){const s=n[af]
if(aq===n[ad]){const e=t[ax][a8](e=>e[a1]?.[ab]===s)
if(!e||bK===e.side||e.out&&"down"!==e.out||a&&!a(s))return
if(!a&&/ in custody\.?$| in custody here\.$/[aE](t[co]||"")){const e=await i(game,bF)
if(aL===e?.result&&!e[aR]?.[a$](e=>e.id===s)&&(e.at?e.at===t[ay]?.[a1]?.[ab]:e[ay]===(t[ay]?.[an]||"")))return}await n[aC]({operationAvailability:bs})}if(!e[am]?.[bt]||!(s in e[am][bt]))return
const{[s]:o,...l}=await i(game,bt)||{},c=o&&await game.files("Faction").get(o),d=c?.[cy]||[],h=d[aj](e=>e.slug!==n[cD])
h[aa]<d[aa]&&await c[aC]({prisoners:h}),await r(game,bt,Object[b$](l)[aa]?l:null)}const L={character:"Character",npc:"NPC",monster:"Monster"},E=(e,t)=>t&&t[af]===e.id&&!M(t)&&![aq,cc][ag](t[ad])&&!(ai===e.type&&t.hp<=0),H=e=>e?.hp<=0&&!M(e)&&aq!==e[ad],q="zero one two three four five six seven eight nine ten eleven twelve".split(" "),J=(()=>{const e="(?: (?:will|am going to|are going to|want to|would like to|decide to|just|now|then|all|both|finally))*",t="(?!(?:until|till|til|for|in|hours?|minutes?|days?|few|while|moment|bit|morning|evening|night|then|and)\\b)\\w+",n="(?: (?:here|there|together|soundly|well|now))?(?: (?:at|in|on|aboard|under|by) (?:the|our|my|a) "+t+"(?: "+t+"){0,2})?(?: (?:here|together|tonight))?",a="(?:(?:for )?(\\w+) hours?|((?:until|till|til) (?:the )?(?:next )?(?:morning|dawn|daybreak|sunrise|sunup)|(?:until|till|til) tomorrow(?: morning)?|(?:(?:for|through) )?the (?:whole )?night|all night|overnight))"
return[RegExp("^(?:(?:ooc|and|then|so|now|tonight|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)"+e+"(?: (?:go|head|walk|return|get|climb|lie|crawl|sit|flop|drop|sink|slump|collapse|curl|settle|stretch|eat|lock|close|check|find|say)(?: "+t+"){0,6} (?:and then|and|then)(?: (?:i|we))?"+e+")? (go to sleep|go to bed|(?:am|are) going to bed|fall asleep|fall into bed|get some sleep|sleep|make camp|spend the night|get some rest|take a (?:short |quick )?(?:rest|nap|break)|rest)"+n+"(?: "+a+")?$"),RegExp("^(?:(sleep|rest)"+n+" )?"+a+"$")]})(),[U,B,z,Q]=(()=>{const e=" (?:at|in|on|aboard|by|near) (?:(?:the|our|my|a) )?(?!(?:the|our|my|a|for|and|then|guard|watch|alert|contact|touch|hiding|disguise|jail|prison|character|position|line|course|trouble)\\b)\\w+(?: (?!(?:for|and|then|at|in|on|by|near)\\b)\\w+)?"
return[RegExp("^(?:(?:ooc|yes|yeah|and|then|so|now|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)(?: (?:will|just|all|both|are|am|are going to|am going to))*((?: (?:go to sleep|make camp|set up camp|camp out|take a (?:rest|break)|get some (?:rest|sleep)|(?:sleep|rest|camp|stay|relax)(?:ing)?|recover|eat|drink|fish|swim|train|play|and|then|here|there|together)|"+e+"){1,12})(?: for)?(?: the next)? (\\w+) (?:whole |full |more )?(days?|weeks?)(?: (?:here|there|together))?(?:"+e+")?(?: until the morning(?: of day \\d+)?)?$"),RegExp("^(?:(?:ooc|yes|yeah|ok|okay) )*(?:(?:rest|sleep|stay|camp)(?: (?:here|there))?(?:"+e+")? )?(?:for )?(\\w+) (days?|weeks?)$"),RegExp("^(?:(?:i tell \\w+ )?(?!(?:no|nobody|never|none|if|when|until|unless|but|not|or)\\b)(?:the (?:whole )?crew|\\w+) )?(?:(?:all|just|both) )?(?:eat|sleep|fish|swim|train|play|cook|drink|relax|camp|rest|recover|sing|dance|laugh|make camp|keep watch|keeps watch|keeps? an eye|watch(?:es)? the \\w+)(?:s|es)?(?: (?:well|together|here|there|a lot))?(?:(?:"+e+"| with \\w+)){0,3}$"),RegExp(e,"g")]})(),V=/^\W*(?:(?:so|now|ok|okay)\W+)*(?:let's|i'll|i'm going to) (?!take)/
export default defineScript({description:"Rests the Party and allies here: heals by the pause (breather +1 increment, meal +3, night to full), resets Valor, ends scene effects, forms and the fight and Challenge trackers, applies Hungry and Parched, says who can level up. Give hours (6+ a night, less a meal), or pause breather after a chase, a Challenge or break_off. It moves the scene's time itself. On run_again pass only pause_id.",beforeNarrationTrigger:"A chase, a Challenge or a broken-off fight ends, or the party rests, sleeps, eats, gets medical care or feasts.",input:{loss:{type:"string",optional:true,description:"Leave out. Fight sends its ID on a loss."},by:{type:"string",optional:true,description:"Leave out. Only Fight and World Update send this."},defeat_id:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},spent_ms:{type:"number",optional:true,description:"Leave out. Only World Update sends this."},defeat:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},victor:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},pause:{type:"string",enum:["breather","meal","night"],optional:true,description:"breather: after a chase, Challenge or break_off. meal: medical care. night: banquet. Leave out when hours is given."},pause_id:{type:"string",optional:true,description:"Only the one a script gave you: on run_again, or with Fight's call for a breather. Else leave it out."},recovery_scene:{type:"string",optional:true,description:"Leave out. Only when a meal follows a breather in one scene: the same ID for both."},hours:{type:"integer",optional:true,minimum:1,maximum:168,description:"How long the rest lasted. Three days: 72. The script moves the time. A night with no hours ends in the morning."},who:{type:"array",items:{type:"string"},optional:true,description:"Who rests, by name. Default: the Party and allies with a sheet here; a breather skips Party members elsewhere."},clear_conditions:{type:"array",items:{type:"string"},optional:true,description:"Scene-length conditions to clear, e.g. Held, Aflame."},mid_conflict:{type:"boolean",default:false,description:"true when the conflict continues after this pause (a chase into a boarding fight): no recovery is given."}},async run({pause:n,pause_id:s,recovery_scene:o,hours:I,who:P,clear_conditions:G,mid_conflict:K,loss:X,by:Y,defeat_id:Z,defeat:ee,victor:te,spent_ms:ne},{game}){const ae=Date.now()-(ne||0)
let ie=null,re=null,se=null,oe={cook:null,medic:null,done:[]}
if(K)return{tell_them:"No recovery: the conflict continues after this pause.",next_call:null,run_again:null}
s&&(s=function(e){const t=String(e||"")[cn]()[av](/\|/g,"-")
if(t[aa]<=50)return t
let n=2166136261
for(let e=0;e<t[aa];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return t[aQ](0,42).trimEnd()+"-"+(n>>>0).toString(36)}(s)),o&&(o=String(o)[av](/\|/g,"-")[cn]()[aQ](0,35))
const le=await game.currentState.get()
let ce,de,he=le[a5],ue=await a(game,!0)
if("rematch"===Y)return async function(game,e,n){const a=[0,1,0,0],i={...n[am]},r={...i[bA]},s=e[ay]?.[a1]?.[ab],o=r[s],l=w(e[a5])
if(!o||null==l||e[aM][a$](e=>t[ag](e[an]))||n[b6]?.Recovery?.pending||n[b6]?.[bW]||n[b6]?.[ba]||i[aY]?.[bq]?.hold||n[bT]?.now?.close)return{spent:a}
const c=[],d={},h={...i[b7]},u=new Map,p=new Set
for(const t of o){if(!N(l,t[a5]))continue
if(l-t[a5]<120){c[aG](t)
continue}const n=t.token,r=e[ax][a8](e=>n?e[an]===n:e[a1]?.[ab]===t.id)
if(!r||cH===r.side){c[aG](t)
continue}if(!O(r))continue
if(n){if(r[a1]||bj!==r.of?.[ak]||r.of[ab]!==t.id||i[cp]?.[n]||r[bc]?.["Wounded at"]!==k(t[a5])||j(r)!==t.hp||(r[bc][bo]??null)!==t.st)continue}else if(ai!==r[a1][ak]||w(h[t.id])!==t[a5]||p.has(t.id))continue
if(!u.has(t.id)){if(u.size>=12){c[aG](t)
continue}u.set(t.id,await game.files(n?"Monster":bu).get(t.id)),a[1]++}const o=u.get(t.id)
if(!o||o[af]!==t.id)continue
const y=n?R(o,r):o,b=n?t.hp:y.hp,v=n?t.st:y[bo]
if(!(y[aw]>0)||null==b||b<=-y[aw]||r.out&&b>0||!n&&(M(y)||!["alive","dying"][ag](y[aK])||![bs,"deployed","seconded"][ag](y[ad]||bs)))continue
const _=n?String(r[bc][au]||"")[bp](","):y[au]||[],S=n?{hp:b,stamina:v,max_hp:y[aw],max_stamina:y[aH],health_increment:y[aT],stamina_increment:y[b9],flaw_files:y[br]}:y,{hp0:x,st0:$,newHp:I,newSt:T}=g(S,2,1,m(_),_[a$](e=>f[aE](e)),{}),P={}
if(I>x&&(P.hp=I),null!=v&&T>$&&(P[bo]=T),n){if(d[n]={details:{...P,"Wounded at":null}},x<=0&&P.hp>0)for(const[e,a]of Object[aW](i[cI]||{})){const r=a.wounded[a8](e=>e.at===s&&e.id===t.id&&e.token===n&&w(e[a5])===t[a5])
if(r){i[cI]={...i[cI],[e]:{...a,ready:a.ready+1,wounded:a.wounded[aj](e=>e!==r)}}
break}}}else p.add(t.id),Object[b$](P)[aa]&&(await y[aC](P),a[3]++),y.hp>=y[aw]&&y[bo]>=y[aH]?delete h[t.id]:h[t.id]=e[a5]
C(r)&&x<=0&&P.hp>0&&((d[r[an]]||={}).out=null)}return Object[b$](d)[aa]&&(await game.currentState.update({people:d}),a[0]++),c[aa]!==o[aa]&&(c[aa]?r[s]=c:delete r[s],Object[b$](r)[aa]?i[bA]=r:delete i[bA],i[b7]=h,await n[aC]({marks:i}),a[3]++),{spent:a}}(game,le,ue)
if(Y||Z||ee||te)return async function(game,e,n,{by:a,defeat_id:i,defeat:r,victor:s},o){const l=JSON.parse(JSON[aB](e[am]?.[bF]||null)),c={},d=async e=>e.ready&&!l[ap]&&aL!==e.result&&H(await game.playerCharacter())&&"Rest and Recover with pause meal",h=async t=>e[aC]({marks:{...e[am],...await d(t)&&{"Still down":await d(t)},...Object[b$](c)[aa]&&{Captors:{...e[am][bt],...c}},Defeat:t}}),u=e=>({tell_them:e,next_call:null,run_again:null})
if(aD!==a||!i||l?.id!==i||![cz,aL,"leave"][ag](r))return u("No matching defeat. Run Do First.")
if(l.ready)return u("The victors' decision already stands. Run Do First.")
const f=e[b6]||{},p=e[bT]?.now
if(f.Recovery?.pending||f[bW]||[aF,"Fight spot"][a$](e=>game.currentTurn-f[e]?.n<=2)||p?.on||p?.close||p?.start||p?.next||n[aM][a$](e=>t[ag](e[an])))return u("Finish the current conflict and its recovery first. Run Do First.")
if(l[cq]&&(r!==l[cq]||s&&s!==l.victor&&n[ax][a$](e=>e[an]===s)))return u("Finish the saved decision first. Run Do First.")
const m=async()=>{const e={...l,gone:!0,ready:!0,result:l[cr]?l[cq]:"leave"}
await h(e)
const t=await d(e)
return{...u("The opportunity has passed. "+(t?"Someone here tends the beaten: run "+t+", then continue the present scene.":"Continue the present scene.")),...t&&{next_call:"Run "+t+bC},ready:!0,result:e.result,gone:!0,dead:!!l[ap]}}
if(JSON[aB](n[a5]||null)!==JSON[aB](l[cF]))return m()
if(l.at?l.at!==n[ay]?.[a1]?.[ab]:l[ay]!==(n[ay]?.[an]||""))return m()
if(null!=l[a0]&&l[a0]!==(n[co]||""))return m()
const g=t=>((e,t,n)=>t[ax][a8](t=>t[a1]?t[a1][ab]===e.id&&(bj!==e.type||e[an]===t[an]):t[an]===e[an]&&t.of?.[ab]===e.of&&(bd===e.type?n?.[t[an]]?.id===e.id:e.id===e.of)))(t,n,e[am]?.[cp]),y=l[aR][aj](e=>T(g(e))),w=l.victor||(1!==y[aa]||n[ax][a$](e=>e[an]===s)?s:y[0][an]),k=y[a8](e=>e[an]===w),b=k&&await async function(game,e){const t=L[e.type],n=t&&await game.files(t).get(e.id)
if(!E(e,n))return null
let a=n[bX]
return"NPC"!==t||a||!e.of&&!n[bj]||(a=(await game.files("Monster").get(e.of||n[bj]))?.level),{level:a,faction:bu===t?n.primaryFaction:"NPC"===t?n[bY]:null}}(game,k)
if(!b){if(l[bZ]?.[aa])return I(aL===r?"The victors took prisoners here. The roundup has ended.":"The attempt to finish off the fallen has ended.")
if(l[cq]||!y[aa])return m()
const e=new Set
for(const[t,n]of Object[aW](L)){const a=y[aj](e=>e!==k&&e.type===t)
if(!a[aa])continue
const i=await game.files(n).getMany(a.map(e=>e.id))
a.forEach((t,n)=>{E(t,i[n])&&e.add(t)})}return e.size?(e.size!==l[aR][aa]&&(l[aR]=y[aj](t=>e.has(t)),await h(l)),u(A(l))):m()}const v=g(k)[an]
l[cq]=r,l.victor=k[an],l[bZ]||=[],l.next||=0
let _=0
const S={},x=[]
for(;l.next<l[aO][aa]&&_<4&&(!_||Date.now()-o<900);){const e=l[aO][l.next++],t=g(e)
if(_++,!t||ap===t.out||aq===t.out||bK===t.side||e.player!==!!t[ao])continue
const n=await game.files("Character").get(e.id)
if(!(!n||n[af]!==e.id||M(n)||aq===n[ad]||n.hp>e.after||n[aJ]?.[aN]!==e.rest)){if((l[cr]||=[])[aG](t[an]),aL===r)await n[aC]({operationAvailability:aq}),S[t[an]]={out:aq},x[aG](n[cD]),c[n[af]]=b[bY]?.[ab]||null,l[bZ][aG](t[an]+" is in custody.")
else if(cz===r)if(e.hp<0&&e.hp>-e.max&&b[bX]&&e[bX]&&!e.rising){const a=n.kit_files?.[a$](e=>e?.keywords?.[ag]("revive-revive-fruit")),i=await scripts.fightRoster({by:"f5x",fate:{name:t[an],attacker:v,after:e.hp,max:e.max,safe:b[bX]-e[bX]>=5,...a?{}:{sheet:n[ar]}}})
if(i[ap]&&a){l[bZ][aG]("Apply the Revive-Revive Fruit's one return and any costs for "+t[an]+" before ruling on final death. Check whether it was already spent.")
continue}if(l[bZ][aG](t[an]+(i[ap]?" dies.":cJ)),i[bn][aP]("Deathblow")&&(l.rolls||=[])[aG](i[bn]),i[ap]){await n[aC]({hp:-n[aw],operationAvailability:ap}),S[t[an]]={out:ap},t[ao]&&(l[ap]=!0),n.kit_files?.[a$](e=>e?.keywords?.[ag]("devil-fruit"))&&l[bZ][aG]("Run Loot with source freed, owner "+n[ar]+" and key "+JSON[aB](n[ar]+" dies")+bC)
continue}}else l[bZ][aG](t[an]+cJ)
n.hp<=0?(l.down||=[])[aG](t[an]):aL!==r&&C(t)&&(S[t[an]]={out:null})}}if(x[aa]&&b[bY]?.[ab]){const e=await game.files("Faction").get(b[bY])
if(e?.[af]===b[bY][ab]){const t=[...e[cy]||[]]
for(const e of x)e&&!t[a$](t=>t.slug===e)&&t[aG]({slug:e,held_at:n[ay]?.[an]||"At the scene",taken_turn:game.currentTurn})
t[aa]!==(e[cy]||[])[aa]&&await e[aC]({prisoners:t})}}if(l.next<l[aO][aa])return Object[b$](S)[aa]&&await game.currentState.update({people:S}),l[a0]=n[co]||"",await h(l),{tell_them:"The decision is still being applied. Wait to tell it.",run_again:"Run World Update."}
if(!l[cr])return m()
for(const e of y)S[g(e)[an]]={side:cH}
const $=v+" holds "+l[cr][bh](a_)+" in custody here."
return I(aL===r?$[aa]<=300?$:v+" holds the prisoners here in custody.":cz===r?"After the defeat, "+v+" tried to finish off the fallen. The fighting has stopped.":v+" leaves the beaten crew where they fell. The fight is over.",S)
async function I(e,t){return await game.currentState.update({purpose:e,...t&&{people:t}}),delete l[a0],await h({...l,ready:!0,result:r}),{tell_them:e+(l[bZ][aa]?bV+l[bZ][bh](bV):"")+(l.rolls?.[aa]?" Table talk only. "+l.rolls[bh](bV):"")+" Open the changed scene here. Describe the aftermath from outside the fallen party."+(l.down?.[aa]?" Still down — "+l.down[bh](a_)+". After the optional card, show how help could reach them. Wait for safe care before any further rest.":""),ready:!0,result:r,dead:!!l[ap]}}}(game,ue,le,{by:Y,defeat_id:Z,defeat:ee,victor:te},ae)
const fe=ue[b6]?.Recovery||{applied:[],pending:null,queue:[],conditions:[]},pe=fe.pending
let me=_(le)+"@"+(le[a5]?.[bH]||le[a5]||"")
const ge=le[aM][a8](e=>t[ag](e[an])),ye=ge&&ge[aX][a8](e=>"Fight ID"===e[bH]),we=(await game.messages()).at(-1),ke="player"===we?.role&&we.turn>=game.currentTurn-1?we:null
let be=!1
const ve=!(n||I||s||X||(P||G||[])[aa]),_e=ve&&!pe&&!ge&&/pause (meal|night)$/[cj](ue[am]?.[aZ]||"")
if(_e&&H(await game.playerCharacter()))n=_e[1]
else if(!pe&&!ge&&ke&&(ve||I||al===n||az===n)){const e=fe[a9][a8](e=>e.said===ke.turn),t=ve&&await async function(e,t,n){const a=e[ax][a8](e=>e[ao]),i=String(t?.[bn]||"")[ac]()[av](/[‘’]/g,"'"),r=w(e[a5])
if(!a||![a[an],a[a1]?.[an]][ag](t?.[ai])||t.truncated||/\bwake\b/[aE](i))return null
let s=!1,o=!1,l=!1,c=!1
const d=new Set,h=/^\s*["“]([^"“”]*)["”]\s*$/[cj](i)?.[1],u=(h??i[av](/["“][^"”]*["”]/g,bC))[bp](/(?<=[!?;\n]|\.(?!\d))/),f=e=>e[av](/let's/g,"let us")[av](/'ll\b/g," will")[av](/\bi'm\b/g,"i am")[av](/\bwe're\b/g,"we are")[av](/[^a-z0-9'-]+/g,bV)[cn](),p=!n&&function(e,t,n){const a=e[bp](/(?<=[!?;\n]|\.(?!\d))/)[aj](t)
let i=0
const r=(e,t)=>(+e||(/^an?$/[aE](e)?1:q.indexOf(e)))*(/^week/[aE](t)?7:1)
for(const e of a){if(/\?/[aE](e))return null
const s=t(e),o=U[cj](s),l=!o&&!n&&1===a[aa]&&B[cj](s)
if(o||l){if(i||o&&(!/\b(?:sleep|rest|camp|recover|relax|stay)(?:ing)?\b/[aE](o[1][av](Q,""))||n&&!V[aE](e)))return null
if(i=o?r(o[2],o[3]):r(l[1],l[2]),!(i>0&&i<=7))return null}else{if(i&&/^(?:then|after that|afterwards)\b/[aE](s)&&!/\b(?:days?|nights?|weeks?|hours?|minutes?|morning|noon|midday|evening|midnight|tonight|tomorrow|dawn|dusk|sunrise|sunset|clock|[ap]m|now|again|maybe|if|until|till|before|but|instead|actually|rest|sleep|not?)\b|n't\b/[aE](s))continue
if(!/^(?:i (?:say|grin|smile|nod|laugh)|good ?night|yes|yeah|ok|okay|(?:i am|we are)(?: all)?(?: so| very)? (?:tired|exhausted|hurt|wounded))$/[aE](s)&&!e[bp](/,|\band\b/).map(t)[aj](Boolean).every(e=>z[aE](e)))return null}}return i?{pause:al,hours:24*i}:null}(h??i[av](/["“][^"”]*["”]/g,e=>/\?|\b(?:no|not|wait|but|first|then we leave)\b|n't\b/[aE](e)?" x?.":bC),f,null!=h)
if(p)return p
for(const e of u){const t=f(e),n=!/\?/[aE](e)&&(null==h?J[0][cj](t)||J[1][cj](t):V[aE](e)&&J[0][cj](t))
if((n||s)&&/\b(?:in the|next) morning\b|\btomorrow\b/[aE](t)&&(c=!0),n)l=!1
else if(t&&!/^(?:good ?night|sleep well|sweet dreams|(?:then )?in the morning|(?:the )?next morning|tomorrow)\b/[aE](t)){if(/\?|\b(?:hours?|minutes?|noon|midnight|until|till|sleep|rest|bed|camp)\b/[aE](t+e[aQ](-1)))return null
l=!0}if(!n)continue
const[,a,i,r]=n,u=i&&(+i||(/^an?$/[aE](i)?1:q.indexOf(i)))
if(i&&!(u>0&&u<=48))return null
if(u)d.add(u)
else if(r||!/^rest$|some rest|take a/[aE](a))s=!0
else{if(!/take a/[aE](a))return null
o=!0}}const[m=(s?0:o?1:-1)]=d
return l||m<0||d.size>1||m&&m<6&&s?null:{pause:m&&m<6?az:al,...(m||!m&&null!=r&&r%1440>=300&&r%1440<720&&!c)&&{hours:m||8}}}(le,ke,!!ue[am]?.[bL])
if(e&&(ve||e.heard)&&(al!==t?.pause||!e.note[aP]("meal:")||e.heard))return{duplicate:!0,pause_id:e[bn],tell_them:"The rest the player asked for is already given. Continue the scene.",next_call:null,run_again:null}
t&&(({pause:n,hours:I}=t),be=!0)}let Se=!1
n||!I||pe||(n=I>=6?al:az),n||!ge||pe||(n=ah,Se=!0)
const xe=!n&&!pe&&!s&&ue[bT]?.now?.over
xe?.b&&Number(game.currentTurn||0)-xe.t<=2&&!fe[a9][a$](e=>e[bn]===xe.b)&&(n=ah,s=xe.b)
const $e=s?String(s)[cn]():null
re=$e||(ye&&ah===n?ye[bn]+"-rest":null)
const Ie=!ge&&!/-rest$/[aE](re||"")&&ue[am]?.[aY]?.[bq]?.paid,je=Ie&&(pe?pe[0]===Ie[az]:Ie.t===Number(game.currentTurn||0)),Ce=Ie&&!s&&le[a5]&&Ie[a5]===le[a5]
if((je||Ce)&&!pe&&!I&&(!n||ah===n))return{duplicate:!0,tell_them:"This scene's recovery was already recorded. Health and Stamina stay as they are.",next_call:null,run_again:null}
if(!pe||re&&pe[0]!==re){const e=(e,t)=>e.note===t+":"+me||ah===t&&!!le[a5]&&/-rest$/[aE](e[bn])&&/^breather:/[aE](e.note)&&e.note.endsWith("@"+le[a5]),t=fe[a9][a8](t=>re?t[bn]===re:!ge&&e(t,n))
if(t){const e=w(le[a5])
if(t===fe[a9][0]&&Number[cG](t.untimed)&&t.untimed<game.currentTurn&&az===n&&!pe&&!ge&&!s&&I>0&&I<6&&null!=e&&N(e,e+60*I)){const n=k(e+60*I),a={text:t[bn],note:"meal:"+_(le)+"@"+n,state:bG,...ke&&{said:ke.turn,...be&&{heard:be}}}
return await game.currentState.update({time:n}),await ue[aC]({jobs:{...ue[b6],Recovery:{...fe,applied:[a,...fe[a9][aQ](1)]}}}),{duplicate:!0,pause_id:t[bn],tell_them:"The meal already applied. Only the time changed to "+n+bC,next_call:null,run_again:null}}const a=a2,i={breather:az,meal:al}[n]
if(ue[am]?.[aZ]===a+n){const{"Still down":e,...r}=ue[am]
if(await ue[aC]({marks:i?{...r,"Still down":a+i}:r}),i)return{duplicate:!0,pause_id:t[bn],tell_them:"This "+n+" was already taken here. Still down: run "+a+i+bC,next_call:"Run "+a+i+bC,run_again:null}}return{duplicate:!0,pause_id:t[bn],tell_them:"This pause already applied. Recovery and Time stay as they are. Continue the scene.",next_call:null,run_again:null}}if(pe)throw new Error('Another rest is still being applied. Run Rest and Recover again with pause_id: "'+pe[0]+'". Then run this one.')
if(!n&&fe[a9][a$](t=>e(t,ah)))return{duplicate:!0,tell_them:"The short rest here is already given (Fight gives it when it closes a fight). Go on with the scene. Give hours only when the crew really rests.",next_call:null,run_again:null}
if(!n)throw new Error('Say how long the rest is. Run Rest and Recover again with hours: <whole hours> (6 or more is a night, three days are 72). If the player gave no length, ask them: hours, days, or until morning. After a chase, a Challenge or a fight ended with break_off, run it with pause: "breather" and no hours. When Fight closed the fight, the crew has already rested.')
re=re||"rest-"+game.currentTurn+"-"+n,ah===n&&!I&&le[ax][a$](e=>e[ao]&&e.out&&ap!==e.out)&&(I=1)}else[re,n,I,o]=pe,ie=fe.queue.map(([e,t])=>({name:e,kind:cm===t||aV===t?t:t?bl:aO,key:re})),oe={cook:fe.cook||null,medic:fe[aV]||null,done:(fe[bG]||[])[aQ](),got:fe.got},G=fe[au]
if(!ie){const r=I||(al===n?8:0),s=al!==n||I?b(le[a5],r):function(e){const t=b(e,8),n=/\bday\s+(\d+)\D+(\d{1,2}):\d{2}\s*(am|pm)?/i[cj](String(e||""))
return t&&n&&!v(t)?(n[3]?Number(n[2])%12+(/pm/i[aE](n[3])?12:0):Number(n[2]))<6?t:b0+(Number(n[1])+1)+", 7:00 am":t}(le[a5])
s&&(he=s)
const o=r?s?"Time: "+s+(s===b(le[a5],r)?" ("+r+" hours later).":" (the next morning)."):"Move the time "+r+" hours on.":null
let l=P&&P[aa]?P[aQ]():[]
const c=[],d=le[ax]||[],h=ah===n&&d[aa],u=(le[aM][a8](e=>"Party"===e[an])?.[aX]||[])[aj](e=>cK===e[ch]&&bQ!==e[bH]).flatMap(e=>(e[aW]||[]).map(e=>e.ref))[aj](e=>e?.[an]),f=e=>String(e)[cn]()[ac](),p=new Set(h?u[aj](e=>!d[a$](t=>e[ab]?t[a1]?.[ab]===e[ab]:f(t[an])===f(e[an]))).map(e=>f(e[an])):[]),m=e=>p.has(f(e[an]))||X&&e[a1]?.[an]?e[a1]?.[an]:e[an]
if(l[aa]){if(c[aG](...l[aj](e=>p.has(f(e)))),l=l[aj](e=>!p.has(f(e))),!l[aa])return{tell_them:"Not here, so no breather: "+c[bh](a_)+bC,next_call:null,run_again:null}}else{const t=e=>l[a$](t=>f(t)===f(e)),a=e=>{!e||p.has(f(e))||t(e)||l[aG](e)}
for(const e of d)e[ao]&&a(m(e))
for(const e of u){const n=e[an]
t(n)||c[ag](n)||(p.has(f(n))?c[aG](n):l[aG](n))}const i=ah===n&&ge?.[an]===e&&ge[aX][a8](e=>"order"===e[ch])?.[aW]
for(const e of d){if(i?.[aa]&&!i[a$](t=>t[an]===e[an]))continue
const t=e[a1]&&(e[a1][ak]||e[a1][cL])
cA!==e.side||e.of||!e[a1]||t&&ai!==t||a(m(e))}}if(!l[aa])throw new Error("Nobody to rest: no Party tracker and no names. Run Rest and Recover again with pause: "+n+' and who: ["<each name>"].');(ue[bT]?.affected?.[aa]||le[ax][a$](e=>e[bc]?.[cb]||e[bc]?.[b1]))&&(await scripts.fightMoves({by:"f5x",timed:JSON[aB]({end:!0})}),ue=await a(game,!0))
const g={}
for(const e of le[aM])t[ag](e[an])&&(g[e[an]]=null)
const y=ge?await game.currentState.turnOrder():null,S={}
y?.[bM]===e&&(ce={at:le[ay]?.[a1]?.[ab]||null},ah===n&&ye?.[bn]&&(ce.rematch=function(e,t,n,a){const i=w(e[a5])
if(null==i||!e[ay]?.[a1]?.[ab])return
const r=[],s=D(n)
for(const n of e[ax])if(O(n)&&s(n))if(ai===n[a1]?.[ak]){const e=n[a1][ab]
e&&w(t[am]?.[b7]?.[e])===i&&r[aG]({id:e,time:i})}else if(!n[a1]&&bj===n.of?.[ak]&&n.of[ab]&&!t[am]?.[cp]?.[n[an]]){const e=j(n)
if(null==e||n.out&&e>0)continue
const t=k(i)
r[aG]({id:n.of[ab],token:n[an],time:i,hp:e,st:n[bc]?.[bo]??null}),(a[ax]||={})[n[an]]={details:{"Wounded at":t}}}return{time:i,rows:r,at:F(e,t)?.back||e[ay][a1][ab]}}(le,ue,y,S)),ah===n&&X&&X===ye?.[bn]&&!await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ay]?.[a1]?.[ab]&&(await i(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e[a5])}(game,le)&&(de=function(t,n,a,i,r){const s=n[bT]?.now?.close
if(!i||!s?.lost||s.id!==i||!s.saw||a?.[bM]!==e||/\b(?:spar(?:ring)?|practice (?:bout|fight)|friendly (?:duel|match|bout|fight)|training (?:bout|fight|match)|tournament|combat trials|retreat|withdrawal)\b/i[aE](t[co]||""))return null
const o=D(a),l=[],c=[]
for(const e of t[ax]){const t=e[an],a=e.of?.[ab],i=e[a1]
if(o(e))if(e[ao]||cA===e.side)ai!==i?.[ak]||ap===e.out||l[a$](e=>e.id===i[ab])||l[aG]({name:t,sheet:i[an]||t,id:i[ab],player:!!e[ao]})
else if(T(e)){const r=n[am]?.[cp]?.[t]?.id,s=i?.[ab]||r||a
s&&c[aG]({name:t,id:s,...ai===i?.[ak]&&{sheet:i[an]||t},type:i?.[ak]||(r?bd:e.of[ak]),...a&&{of:a}})}}if(!c[aa]||!l[aa]||!t[ax][a$](e=>e[ao]&&o(e)))return null
const d=F(t,n)
return{id:i,turn:r,time:t[a5]||null,place:(d?d[an]:t[ay]?.[an])||"",at:d?.back||t[ay]?.[a1]?.[ab]||null,party:l,winners:c,ready:!1}}(le,ue,y,X,game.currentTurn)))
const x=y?y[aW][aj](e=>ai===e[bk]?.[a1]?.[ak]).map(e=>m(e[bk]))[aj](e=>e&&!p.has(f(e))):[]
y&&t[ag](y[bM])&&(S.turnOrder=null,delete g[y[bM]]),Object[b$](g)[aa]&&(S[aM]=g),s&&(S[a5]=s,me=_(le)+"@"+s),Object[b$](S)[aa]&&await game.currentState.update(S)
const $=l.map(e=>String(e)[ac]()),C=x[aj](e=>!$[ag](String(e)[ac]()))[aQ](0,15)
ie=l.map(e=>({name:String(e),kind:aO,key:re}))[bN](C.map(e=>({name:String(e),kind:bl,key:re}))),se={trackers_ended:Object[b$](g)[bN](y&&t[ag](y[bM])?[y[bM]]:[]),time:o,away:c}}let Re=pe&&fe.origin
if(Re?.[aD]&&(Re=JSON.parse(JSON[aB](Re))),!Re){const e=(le[ax]||[])[a8](e=>e[ao]),t=e?.[a1]?.[ab],a=new Set([e?.[an],e?.[a1]?.[an]][aj](Boolean).map(e=>String(e)[ac]())),i=[]
if(al===n){const e=new Set,n=new Set,r=(r,s,o)=>{const l=bd===s?bd:ai,c=String(o||"")[ac]()
r&&r===t||c&&a.has(c)||(r?e.has(r):!c||n.has(c))||(r&&e.add(r),c&&n.add(c),i[aG]({...r&&{id:r},type:l,name:o||""}))},s=new Set(ie[aj](e=>aO===e[ch]).map(e=>String(e[an])[ac]()))
for(const e of le[aM][a8](e=>"Party"===e[an])?.[aX]||[])if(cK===e[ch]&&bQ!==e[bH])for(const t of e[aW]||[]){const e=t.ref,n=e?.[ab]||e?.[a1]?.[ab]||e?.[a1],a=e?.[ak]||e?.[a1]?.[ak]||ai
if(![ai,bd][ag](a))continue
const i=(le[ax]||[])[a8](t=>n&&t[a1]?.[ab]===n||e?.[an]&&String(t[an])[ac]()===String(e[an])[ac]());(i||e?.[an]&&s.has(String(e[an])[ac]()))&&r(n||i?.[a1]?.[ab],i?.[a1]?.[ak]||a,e?.[an]||i?.[a1]?.[an]||i?.[an])}for(const e of le[ax]||[]){if(e[ao]||cA!==e.side||!e[a1])continue
const t=e[a1][ak]||e[a1][cL]||ai;[ai,bd][ag](t)&&r(e[a1][ab],t,e[a1][an]||e[an])}}if(Re={place:me,clock:he,turn:Number(game.currentTurn||0),...ke&&{said:ke.turn,heard:be},...ce&&{battle:ce},...de&&{defeat:de},...i[aa]>=2&&{crew:i},out:ah===n&&I>=1&&le[ax][a$](e=>e[ao]&&e.out&&ap!==e.out)},ah!==n){const e=ue[am]?.[aY],t=function(e){const t=(e[ax]||[])[aj](e=>!e.hidden||"unseen"!==e.hidden.how)
return{place:e[ay]&&{name:e[ay][an],file:e[ay][a1]||null},time:e[a5],present:t.map(e=>e[an]),who:t[aj](e=>!e[ao]&&e[a1]&&[ai,bd][ag](e[a1][ak])).map(e=>e[an]),facts:[]}}(le)
Re.event=e?.record&&e.record[ay]?.[an]===t[ay]?.[an]?$(e.record,t):t}}he=Re[cF]
let Te=null
const Ne=le[ax][a8](e=>e[ao])?.[a1]?.[ab],Oe=[],Pe=[],De=[],Fe=[],Me={},Ae=[],We=[],Le=[],Ee=ah===n&&!I&&/-rest$/[aE](re)
let He=0,qe=0,Je=Date.now()
const Ue=az===n||al===n&&I>=24
if(Ue&&!oe.got){const e=(e,t)=>(e[au]||[])[a$](e=>!/ \(fight\)$/[aE](e)&&t[aE](e)),t=[],n=Re[aD]&&Re[aD][aO][bN](Re[aD][aR])
for(const a of await game.files("Character").getMany(ie[aj](e=>aO===e[ch]).map(e=>n?.[a8](t=>t.sheet===e[an])?.id||e[an]))){const n=String(a?.[aJ]?.[aN]||"")
if(!a||ap===a[aK]||ap===a[ad]||n[ag](bP)&&n[bp](bP)[0]===re)continue
const i=e(a,/^(no food|hungry|starving$)/i),r=e(a,/^(no water|parched)/i);(i||r)&&t[aG]([a[ar],i,r])}const a=t[aj](e=>e[1])[aa],i=t[aj](e=>e[2])[aa],{took:r}=t[aa]?await scripts.sailPlan({by:"sail",ship:"",restock:{food:-a,water:-i,fed:1}}):{}
let s=r?r.food:a,o=r?r.water:i
oe.got=Object.fromEntries(t.map(([e,t,n])=>[e,[+(!t||s-- >0),+(!n||o-- >0)]]))}for(;He<ie[aa]&&(!se||Je-ae<900);){const e=ie[aQ](He,He+(Ee?2:1)),t=Re[aD]&&Re[aD][aO][bN](Re[aD][aR]),a=await game.files("Character").getMany(e.map(e=>t?.[a8](t=>t.sheet===e[an])?.id||e[an]))
if(!Ee&&(He||se)&&Date.now()-ae>=1700)break
He+=e[aa],Ne&&(Te=a[a8](e=>e?.[af]===Ne)||Te),Le[aG](...e[aj]((e,t)=>!a[t]).map(e=>e[an]))
const s=a[aj]((t,n)=>t&&aO===e[n][ch])
for(const e of s)await W(game,ue,le,e,Ee&&(e=>!Re[aD]||Re[aD][aO][a$](t=>t.id===e)))
const l=Re[aD]
if(l)for(const e of a[aj](Boolean))(M(e)||e.hp<=0||[aq,cc][ag](e[ad]))&&(l[aR]=l[aR][aj](t=>t.id!==e[af]))
for(const t of a[aj]((t,n)=>t&&cm===e[n][ch]))(t[aA]||[])[a$](e=>cx===e.key)||(t[au]||[])[a$](e=>f[aE](String(e)))||m(t[au]||[])||(await t[aC]({stamina:t[aH],temporary_effects:(t[aA]||[])[bN]([y(oe.cook)])}),Oe[aG](t[ar]+": well fed by "+oe.cook+" (Hearty Cooking): Stamina "+t[aH]+"/"+t[aH]+", +1 Valor at the next fight's start"))
for(const t of a[aj]((t,n)=>t&&aV===e[n][ch])){if((t[au]||[])[a$](e=>f[aE](String(e))||/hungry|no food|^starving$/i[aE](String(e))))continue
const e=Math.min(p(t[aw]),p(t.hp)+p(t[aT]))
await t[aC]({hp:e})
const n=l?.[aO][a8](e=>e.id===t[af])
n&&(n.after=t.hp),Oe[aG](t[ar]+": treated by "+oe[aV]+" (Field Medic): Health "+e+"/"+p(t[aw]))}for(const e of s){if(ap===e[aK]||ap===e[ad]){Oe[aG](e[ar]+": dead, no recovery")
continue}const t=e[aJ]||{},a=String(t[aN]||""),s=a[ag](bP)?a[bp](bP)[0]:"",c=a[ag](bP)?a[bp](bP)[aQ](1)[bh](bP):a,h=s&&/\|([134])$/[cj](c),w=h?c[aQ](0,-2):c
if(s===re){Oe[aG](e[ar]+": already rested for this pause, nothing changed")
continue}const k=o||t.scene_id||"",b=k&&w===k?h?Number(h[1]):/:night$/[aE](s)?4:/:meal$/[aE](s)?3:1:je&&Ie.ids[ag](e[af])?1:0,v=al===n?4:az===n?3:1,_=(e[au]||[]).map(String)
let $=_[aj](e=>!/ \(fight\)$/[aE](e))
const I=[]
let j=!1
if(Ue){const t=e=>$[a$](t=>e[aE](t)),a=t(/^(no food|hungry|starving$)/i),i=t(/^(no water|parched)/i),[r,s]=(oe.got||{})[e[ar]]||[1,1],o=r&&t(/^starving/i),l=r&&s&&t(/^(no food|hungry|no water|parched)/i)
j=(a||i)&&r&&s&&$[ag](a6),$=$[aj](e=>!(r&&/^(no food|hungry|starving)/i[aE](e)||s&&/^(no water|parched)/i[aE](e))),o&&$[aG]("Starving (until a night's rest)"),r&&s?(l||o)&&I[aG]((o&&az===n?"fed: Hungry ends, Starving ends after a night's rest":"fed and watered: shortage ends")+(j?"; the collapse ends":"")):Pe[aG](e[ar]+" (no "+(r?"Water":s?"Food":"Food or Water")+" aboard)")}const R=m($),T=$[a$](e=>f[aE](e))
if(az===n&&!oe.cook&&u(e,"hearty-cooking")){oe.cook=e[ar]
for(const t of oe[bG])t!==e[ar]&&ie[aG]({name:t,kind:cm,key:re})}if(al!==n&&!oe[aV]&&u(e,"field-medic")){oe[aV]=e[ar]
for(const t of oe[bG])t!==e[ar]&&ie[aG]({name:t,kind:aV,key:re})}al===n||oe[bG][ag](e[ar])||oe[bG][aG](e[ar]),al===n&&$[a$](e=>/^starving \(until/i[aE](e))&&($=$[aj](e=>!/^starving \(until/i[aE](e)),I[aG]("rested: Starving ends"))
let{hp0:N,st0:O,maxSt:P,newHp:D,newSt:F,note:M,fed:A}=g(e,v,b,R,T,oe)
if(j&&(D=Math.max(D,p(e[aT]))),D>0&&$[ag](a6)){$=$[aj](e=>a6!==e),j||I[aG]("Incapacitated ends")
const t=await i(game,cd)||[],n=t[aj](t=>t!==e[ar])
n[aa]<t[aa]&&await r(game,cd,n[aa]?n:null)}const W={hp:D,stamina:F,valor:e[bi],temporary_effects:A?[y(oe.cook)]:[],scene_state:{...t,technique_uses:{},overdrives_used:[],card_marks:d(t,ue),last_recovery_scene:re+bP+k+bP+Math.max(b,v)}},L=(e[aA]||[])[aa]
Object.assign(W,await S(0,e))
const E=[]
if(G&&G[aa]&&$[aa]){const e=G.map(e=>String(e)[ac]())
for(const t of $)e[ag](t[ac]())&&E[aG](t)
$=$[aj](t=>!e[ag](t[ac]()))}$[bh](bP)!==_[bh](bP)&&(W[au]=$)
const H=l?.[aO][a8](t=>t.id===e[af])
H&&aq!==e[ad]&&(H.hp=N,H.max=p(e[aw]),H[bX]=e[bX]||0,H.rising=(e[au]||[])[ag]("Rising"))
const q=N,J=O
await x(e,W),p(e.hp)>p(e[aw])&&(await e[aC]({hp:p(e[aw])}),D=p(e[aw]))
const U=D>q?"+"+(D-q):D<q?"at max":"+0",B=F>J?"+"+(F-J):F<J?"at max":"+0",z=W[bm]?"; form back to "+e[bb]:"",Q=(L?ck+L+" scene effect(s)":"")+(E[aa]?ck+E[bh](a_):"")+(I[aa]?bE+I[bh](bE):"")+(M?bE+M:"")
H&&H.max&&(H.after=e.hp,H.rest=e[aJ]?.[aN]),Fe[aG](e)
const V=!l&&q<=0&&D>0&&(le[ax]||[])[a8](t=>t[a1]?.[ab]===e[af]&&C(t))
V&&(Me[V[an]]={out:null}),De[aG]({n:e[ar],hp:[q,D,p(e[aw])],st:[J,F,P]}),Oe[aG](e[ar]+bV+U+" Health ("+D+"/"+p(e[aw])+"), Stamina "+B+" ("+F+"/"+P+"), Valor "+e[bi]+z+Q),e[bD]>0&&e.experience>=e[bD]&&Ae[aG](e[ar]+bV+e.experience+"/"+e[bD]+" XP (level "+e[bX]+" -> "+(e[bX]+1)+")")}const c=a[aj]((t,n)=>t&&bl===e[n][ch])
for(const e of c){if(!e)continue
const t={};(e[aA]||[])[aa]&&(t[aA]=[]),Object.assign(t,await S(0,e))
const n=e[aJ]||{};(Object[b$](n.technique_uses||{})[aa]||(n.overdrives_used||[])[aa]||(n.card_marks||[])[aa])&&(t[aJ]={...n,technique_uses:{},overdrives_used:[],card_marks:d(n,ue)}),Object[b$](t)[aa]&&(await x(e,t),p(e.hp)>p(e[aw])&&await e[aC]({hp:p(e[aw])}),We[aG](e[ar]))}const h=Date.now()
if(qe=Math.max(qe,h-Je),Je=h,Je-ae+qe>900||He>=6)break}Object[b$](Me)[aa]&&await game.currentState.update({people:Me})
const Be=ie[aQ](He),ze=Be[aa]>0||He>0&&Je-ae>=1200
if(!ze&&Re[aD]){const e=Re[aD]
e[cF]=Re[cF]||null,e[aO]=e[aO][aj](e=>e.max&&null!=e.after),e[aO][aa]&&e[aR][aa]||delete Re[aD]}const Qe=ze?fe[a9]:[{text:re,note:n+":"+Re[ay],state:bG,...ah!==n&&null!=Re.said&&{said:Re.said,...Re.heard&&{heard:!0}},...az===n&&!I&&null!=w(Re[cF])&&{untimed:game.currentTurn}},...fe[a9]],Ve=ah===n?az:az===n?al:null,Ge=ze?null:Te||await game.playerCharacter(),Ke=Ge&&ap!==Ge[aK]&&ap!==Ge[ad]&&p(Ge.hp)<=0
await h(ue,{me:Ge,stillDown:Ke&&!Re[aD]&&Ve,applied:Qe,pause:[re,n,I??null,o||null],queue:Be,more:ze,conditions:G||[],meal:oe,origin:Re,rested:Fe,clearMoves:se?.[bv][ag](e),clearChecks:se&&le[aM][a$](e=>"Challenge Meter"===e[an])})
let Xe=[],Ye=null
if(!ze&&al===n&&!Re[aD]){const e=Number((/^Day (\d+)/i[cj](String(he?.[bH]??he??""))||[0,0])[1])
if(e>0&&(Re.crew||[])[aa]>=2&&ue[am]?.[cs]!==e&&Date.now()-ae<900)try{const t=new Map,n=new Map
for(const e of Fe)e&&e[af]!==Ne&&(e[af]&&t.set(e[af],e),e[ar]&&n.set(String(e[ar])[ac](),e))
const a=[],i=[],s=[]
for(const e of Re.crew){const r=e.id&&t.get(e.id)||e[an]&&n.get(String(e[an])[ac]())
r?a[aG]({f:r,type:e.type||ai}):bd===e.type?s[aG](e):i[aG](e)}const o=async(e,t,n)=>{if(!n[aa])return
const i=n.map(e=>e.id?{referenceId:e.id,fileTypeSlug:t}:e[an])
for(const n of await game.files(e).getMany(i))n&&n[af]!==Ne&&a[aG]({f:n,type:t})}
await o(bu,ai,i),await o("NPC",bd,s),Xe=await async function(e,t){const n=e[aj](e=>e?.f&&ap!==e.f[aK]&&ap!==e.f[ad])
if(n[aa]<2||!t)return[]
const a=b0+t+": shared camp and watch",i=e=>e&&("hostile"===e[aU]||"ended"===e[aU]),r=e=>(e?.[cB]||[])[a$](e=>String(e)[ag](a)),s=e=>i(e)||r(e)?null:(e?.trust||0)<2?"trust":(e?.[bO]||0)<2?bO:null
let o=null
for(let e=0;e<n[aa];e++)for(let t=e+1;t<n[aa];t++){const a=n[e],r=n[t]
if(a.f[af]===r.f[af])continue
const l=(a.f[aS]||[])[c(a.f[aS],r.f)],d=(r.f[aS]||[])[c(r.f[aS],a.f)]
if(i(l)||i(d))continue
const h=s(l),u=s(d)
if(!h&&!u)continue
const f=(l?.trust||0)+(l?.[bO]||0)+(d?.trust||0)+(d?.[bO]||0),p=Math.min(l?.trust||0,d?.trust||0);(!o||f<o.score||f===o.score&&p<o.lowT)&&(o={a,b:r,ka:h,kb:u,score:f,lowT:p})}if(!o)return[]
const d=[]
for(const[e,t,n]of[[o.a,o.b,o.ka],[o.b,o.a,o.kb]]){if(!n)continue
const i=e.f,s=t.f,o=(i[aS]||[])[aQ](),h=c(o,s),u={referenceId:s[af],slug:s[cD],fileTypeSlug:t.type},f=h<0?{person:u,name:s[ar],status:bf,bond:bI,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[h],history:(o[h][cB]||[])[aQ]()}
if(r(f))continue
f[bk]||(f[bk]=u),f[an]=s[ar],f.bond||(f.bond=bI),f[aU]&&"heard of"!==f[aU]||(f[aU]=bf)
const p=f[n]||0,m=Math.min(2,p+1)
m!==p&&(f[n]=m,f[cB]=l(f[cB],a),h<0?o[aG](f):o[h]=f,await i[aC]({relationships:o}),d[aG](i[ar]+" about "+s[ar]+" ("+n+bV+p+"->"+m+")"))}return d}(a,e),Xe[aa]&&await r(game,cs,e)}catch(e){Ye="Camp bond skipped: could not update companion bond."}}const Ze=le[aM][a8](e=>bw===e[an]),et={}
let tt=null
ze||al!==n||(tt=I>=24?(I>=48?Math[ca](I/24)+" days have":"A day has")+" passed here: say so in your reply"+(b(he,1)?", and that it is "+String(he)[av](/^.*, /,""):"")+bC:!b(he,1)||v(he)?"A night has passed here: say in your reply that the night passed and morning came.":"The long rest is over and it is "+String(he)[av](/^.*, /,"")+": say that hour in your reply.")
let nt=null
const at=Re.out
if(!ze&&(az===n||al===n||at)){const e=Ze&&(Ze[aX]||[])[a8](e=>bR===e[bH]),t=e&&String(e[bn]||"")[cn](),a=t&&!/^not set$/i[aE](t)?t:null
nt=(at?"The player's character was out for "+I+" hour"+(I>1?"s":"")+". ":"")+(al===n||I>=6?(I>=48?Math[ca](I/24)+" days passed":I>=24?"A day passed":al!==n||b(he,1)&&!v(he)?"Hours passed":"A night passed")+", and the opposition used it. One enemy or rival of "+(a||cf)+" completes a full step of their plan off screen: do what the Episode tracker's If the player does nothing says, or move them where their goal takes them.":"An hour passed. One enemy or rival of "+(a||cf)+" takes a small step off screen: they scout, gather, close in or send word.")+" Show it in this reply as its own last paragraph, starting with the bold word Meanwhile: one or two sentences of what the player's character sees, hears or is told. The first move against someone the player cares about is a warning they can still act on, not a loss."}let it=null
if(!ze){const e=Ze
if(e){const t=(e,t)=>"list"===e[ch]&&e[bH]===t,n=e[aX].findIndex(e=>t(e,"Done")||t(e,"Just finished")),a=[],i=new Set
let r=e[aX].map(e=>{if(!t(e,cl)&&!t(e,"Side quests"))return e
const n=[]
for(const t of e.items||[]){const e=String(t[bn]||"")[cn]()[ac]()
bG===t.state||"failed"===t.state?a[aG](t):i.has(e)||(i.add(e),n[aG](t))}return{...e,items:n}})
const s=n>=0&&e[aX][n].items||[],o=new Set,l=[]
for(const e of a.reverse()[bN](s)){const t=String(e[bn]||"")[cn]()[ac]()
o.has(t)||(o.add(t),l[aG](e))}const c={...n>=0?e[aX][n]:{kind:"list"},label:"Done",items:l[aQ](0,8)}
if(n>=0?r=r.map((e,t)=>t===n?c:e):a[aa]&&(r=r[bN]([c])),JSON[aB](r)!==JSON[aB](e[aX])){const{name:t,...n}=e
et[bw]={...n,fields:r},a[aa]&&(it="Moved to Done on the Quest log: "+a.map(e=>e[bn])[bh](" | ")[aQ](0,300)+bC)}const d=r[a8](e=>t(e,cl))
d&&!(d.items||[])[a$](e=>"open"===e.state||!e.state)&&(it=(it?it+bV:"")+"The Main quest has no open step: add the next one from the active Arc's question.")}}let rt=null,st=null,ot=null
const lt=ue[am]?.[bL]&&ue[b6]?.[cg]
if(!(ze||al===n&&lt)){const e=al===n,t=Ze,a=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a8](e=>bw===e[an])||{})[aX]||[],i=n&&n[an]?n[an]:String((a[a8](e=>bR===e[bH])||{})[bn]||"")[cn]()
return!i||/^not set$/i[aE](i)?null:game.files("Arc").get(i)}(game,ue[am],t?[t]:[])
if(e&&a)if((a[cM]||[])[aa])bf!==a[aU]&&cu!==a[aU]?rt="Follow Do First for the closed season's World Update and successor.":a[cM].every(e=>b3===e[aU])&&(rt="Run World Update with season true: it closes the season and offers its card.")
else if(bf!==a[aU]&&cu!==a[aU])rt="Arc check: "+a[ar]+" is "+(a[aU]||"not active")+". Open the next season in this reply: follow New sea: turn the Arc from step 2."
else{const e=(a.resolution_conditions||[]).map((e,t)=>t+1+") "+String(e)[cn]())[bh](bE)
rt="Arc check, "+a[ar]+" (open since day "+(a.opened_day??"?")+"). Question: "+String(a[cN]||b4)[cn]()+". It ends when one of these is true: "+(e||b4)+". Rule now from what happened in play. If one is true or the question is answered, follow New sea: turn the Arc in this reply. If none is, write the Arc's currentSituation new with update(): one short paragraph, where things stand today and what is in motion."}if(a){const t=(e,t)=>{const n=String(e||"")[av](/\s+/g,bV)[cn]()
return n[aa]>t?n[aQ](0,t-1).trimEnd()+"…":n},n=a&&a[cM]||[],i=n[a8](e=>e&&b3!==e[aU])||null,r=(e,t)=>{const n=e[aj](e=>!1===e?.[cO]&&b3!==e[aU])
return n[0]?.[bB]<=t+2?n:[]},s=i?function(e,n,a,i){const r=cC+n[bB]+" of "+a
return n[cO]?[[bJ,t(e,158)],[bg,t(r+a_+n.title+(n[ay]?" ("+n[ay]+")":"")+", draft: "+n.what_happens,158)],["Cast",t((n.cast||[])[bh](a_),158)],[cv,t((n.opponents||[])[bh](a_)||"Nobody to fight in this episode.",158)],[a7,t(n.if_ignored,158)],[bx,t("The choice: "+String(n.choice||"")[av](/^The choice:\s*/i,""),158)],[bS,t("Possible ending: "+n.cliffhanger,158)],...i?[[b5,t(i,158)]]:[]]:[[bJ,t(e,158)],[bg,r+", Not written yet."],[bx,"Not written yet. Run Plan Season with no input before play."],...i?[[b5,t(i,158)]]:[]]}(a[cN],i,n[aa],a.currentSituation):[[bJ,"No season planned."],[bg,aI],["Cast",aI],[cv,aI],[a7,aI],[bx,aI],[bS,aI]],o=le[aM][a8](e=>"Episode"===e[an]),l=o?s.map(([e])=>String(((o[aX]||[])[a8](t=>t[bH]===e)||{})[bn]||""))[bh](bP):null,c=(o?.[aX]||[])[a8](e=>"Rewrite first"===e[bH])
if(i?.[cO]&&c&&c[bn][aP](cC+i[bB]+bV)&&s.splice(7,1,[c[bH],c[bn]]),o?.[aX]?.[aa]===s[aa]&&l===s.map(e=>e[1])[bh](bP)||(et.Episode={hidden:!0,lasts:"game",fields:s.map(([e,t])=>({kind:bn,label:e,text:t}))},ot="The Episode tracker is rewritten"+(i?" from "+a[ar]+", episode "+i[bB]:": no season is planned")+bC),e&&i&&bf===a[aU]){const e=r(n,i[bB]),t=" Run Plan Season with review true for episode "+i[bB]+". Answer its episode_check from this scene and follow its next_call."
st=String(a[cN]||"")[aP]("Skeleton:")?"The season is rolled but its first question is not answered. Answer it now, in this reply: run Plan Season with no input and do what its result says.":e[aa]?e[aa]+" episodes of the season are not written out. Write them now, in this reply: run Plan Season with no input, then run Plan Season with episodes: the unwritten episodes it asks for, up to 4 in one call."+(!1===i[cO]?"":t):"Episode check."+t}}}Object[b$](et)[aa]&&await game.currentState.update({trackers:et})
const ct=!ze&&Re[aD],dt=Ke?Ge[ar]+" is still down ("+p(Ge.hp)+"/"+p(Ge[aw])+" Health)"+(ct?bC:Ve?": run Rest and Recover with pause "+Ve+" next.":": food, water or a healer must reach them."):null,ht=ah===n?ge?"Breather after the fight":"Breather":az===n?"Meal and rest":"Night's rest",ut=[Se?"No pause was given and a fight just ended, so this is a breather.":null,Oe[aa]?ht+": "+Oe[bh](bE)+bC:null,Xe[aa]?"Camp bond: "+Xe[bh](bE)+bC:Ye,Pe[aa]?"The meal could not be made for "+Pe[bh](a_)+": the shortage stays.":null,dt,se&&se.away[aa]?"Not here, so no "+(ah===n?ah:"rest")+": "+se.away[bh](a_)+bC:null,Le[aa]?"No sheet for "+Le[bh](a_)+": not rested.":null,We[aa]?"Scene effects ended for "+We[bh](a_)+bC:null,se&&se[bv][aa]?"Ended: "+se[bv][bh](a_)+bC:null,se?se[a5]:null,Ae[aa]?Ae[bh](bE)+" can level up: offer Apply level-up after the scene.":null,Be[aa]?Be[aa]+" still to rest.":ze?"Recovery paid. Finish the scene checks.":null,tt,it,rt,st,ot,ct?ue[b6]?.[aF]?"After Fight brings everyone back, run Do First for the victors' decision.":A(ct):nt][aj](Boolean),ft=ze||ct?null:al===n?ue[b6]?.[cg]?.started?"Run World Update with night: true. Follow next_call.":"Run World Update with night: true as your last call.":dt&&Ve?"Run Rest and Recover with pause "+Ve+bC:null
return!Pe[aa]||ft||ze||ut[aG]("Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock."),{tell_them:ut[bh](bV),next_call:ft,run_again:ze?'Run Rest and Recover again with pause_id: "'+re+'".':null,pause_id:re,pause:n,recovered:Oe,healed:De[aa]?De:null,ready_for_level_up:Ae[aa]?Ae:null}}})

