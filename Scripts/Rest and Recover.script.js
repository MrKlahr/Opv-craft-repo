// $craft {"referenceId":"01a1e335-8ada-782c-b71d-5fa7bd9bf70c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="toLowerCase",ad="$referenceId",af="operationAvailability",ag="includes",ah="breather",ai="character",aj="filter",ak="fileTypeSlug",al="night",am="marks",an="name",ao="isPlayer",ap="dead",aq="$name",ar="conditions",au="replace",av="captured",aw="max_hp",ax="place",ay="meal",az="temporary_effects",aA="stringify",aB="update",aC="people",aD="defeat",aE="test",aF="Fight return",aG="push",aH="max_stamina",aI="None yet.",aJ="scene_state",aK="vital_status",aL="trackers",aM="last_recovery_scene",aN="party",aO="startsWith",aP="slice",aQ="winners",aR="relationships",aS="health_increment",aT="status",aU="capture",aV="medic",aW="entries",aX="fields",aY="Scene cast",aZ="some",a$=", ",a_="pendingPurpose",a0="Rest and Recover with pause ",a1="file",a2="base_image",a3="Defeat update",a4="time",a5="Incapacitated",a6="If the player does nothing",a7="applied",a8="World update",a9="lasting_form",ba="details",bb="find",bc="npc",bd="active",bf="This episode",bg="join",bh="starting_valor",bi="monster",bj="person",bk="fighter",bl="active_form",bm="text",bn="stamina",bo="Still down",bp="split",bq="recovery",br="flaw_files",bs="available",bt="Captors",bu="Character",bv="trackers_ended",bw="Quest log",bx="Next beat",bz="update_key",bA="Rematch",bB="number",bC="xp_next_level",bD="; ",bE="Defeat",bF="done",bG="label",bH=".",bI="New acquaintance",bJ="Question",bK="enemy",bL="Voyage underway",bM="tracker",bN="concat",bO="affection",bP="|",bQ="Player faction",bR="Current season",bS="A sign to show",bT="fight",bU="skill_files",bV=" ",bW="Start a Fight",bX="level",bY="faction",bZ="lines",b$="fast-healing",b_="Day ",b0="Fight Weaken",b1="defense_roll_bonus",b2="played",b3="none written",b4="Last outcome",b5="jobs",b6="Wounded",b7="keys",b8="skill",b9="stamina_increment",ca="floor",cb="Fight Boost",cc="neutralized",cd="Down at sea",cf="this island",cg="Sail voyage",ch="kind",ci="effective_skills",cj="; cleared ",ck="Main quest",cl="fed",cm="trim",cn="exec",co="purpose",cp="Promoted",cq="chosen",cr="touched",cs="Camp bond",cu="resolving",cv="Opponents",cw=":yes",cx="well-fed",cy="prisoners",cz="kill",cA="ally",cB="history",cC="Episode ",cD="$slug",cE="finale:",cF="clock",cG="isSafeInteger",cH="neutral",cI="Reserves",cJ=" lives.",cK="records",cL="$fileTypeSlug",cM="episodes",cN="question",cO="written"
const e="Valor combat",t=[e,"Challenge Meter"],n="Script Memory",a=async(game,e)=>await game.files(n).get(n)||(e?await game.files(n).create({name:n,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),i=(game,e)=>(async(game,e,t)=>{const n=await a(game,!1),i=n&&n[am]&&n[am][t]
return null==i?null:JSON.parse(JSON[aA](i))})(game,0,e),r=(game,e,t)=>async function(game,e,t,n){const i=await a(game,!0),r={...i&&i[am]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await i[aB]({[e]:r})}(game,am,e,t),s=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,o=e=>(e||[]).flatMap(e=>String(e)[bp](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aE](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),s[aE](e)&&!/^Day \d+: fought /[aE](e)?3:0)}})
function l(e,t){let n=[...e||[],t]
for(;n[aa]>3;){const e=o(n[aP](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[bm])[bg](bD)
for(;t()[aa]>600&&e[1]?.dated;)e.splice(e.indexOf(e[aj](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aP](0,600),...n[aP](2)]}return n}function c(e,t){const n=t[ad],a=String(t[cD]||"")[ac](),i=String(t[aq]||"")[ac]()
return(e||[]).findIndex(e=>e&&(e[bj]?.[ab]?e[bj][ab]===n:e[bj]?.slug?String(e[bj].slug)[ac]()===a:String(e[an]||"")[ac]()===i))}function d(e,t){const n=t[am]||{},a=t[b5]?.[a8]||n[a3],i=n[a8],r=n["Season finale"],s=n.Politics,[o,l]=String(n["World offer"]||"")[bp](bP),c=[n["Sea offer"]||{turn:0},{turn:n[bE]?.offered||0,key:n[bE]?.key},...Object.values(n["World departures"]||{}),{turn:Number(o),key:"after "+l+" at turn "+o}].sort((e,t)=>t.turn-e.turn)[0],d=a?.key||c.turn&&c.turn>=(i?.turn||0)&&c.key
return(e.card_marks||[])[aj](e=>d&&d!==i?.key&&(e==="wu:"+d+cw||e==="wu:"+d+":no"||e[aO]("off:"+d+":"))||r?.[bz]&&!r[bF]&&(e===cE+r[bz]+cw||e===cE+r[bz]+":no"||e[aO]("off:"+r[bz]+":"))||s?.key&&e[aO]("pol:"+s.key+":"))}async function h(e,{applied:t,pause:n,queue:a,more:i,conditions:r,meal:s,origin:o,rested:l,clearChecks:c,clearMoves:h,me:u,stillDown:f}){const p={applied:t[aP](0,12),pending:i?n:null,queue:a.map(e=>[e[an],cl===e[ch]||aV===e[ch]?e[ch]:bk===e[ch]]),conditions:r,...i?{origin:o}:{},...a[aa]&&(s.cook||s[aV]||s[bF][aa]||s.got)?{cook:s.cook,medic:s[aV],done:s[bF],got:s.got}:{}},m={jobs:{...e[b5],Recovery:p}}
c&&delete m[b5].Checks,h&&e[bT]?.moves&&(m[bT]={...e[bT]},delete m[bT].moves)
const g=e[am]?.[aY]
if(i&&g?.[bq]?.paid?.t===o.turn){const t={...g[bq],paid:{...g[bq].paid,meal:n[0]}}
m[am]={...e[am],"Scene cast":{...g,recovery:t}}}else if(!i&&g?.[bq]){const{recovery:t,...n}=g
m[am]={...e[am],"Scene cast":n}}if(!i&&o.event?.who?.[aa]){const t=I(e[am]?.["Scene end"],{...o.event,t:o.turn})
m[am]={...m[am]||e[am],"Scene end":t}}if(l[aa]&&e[am]?.[b6]){const t={...e[am][b6]}
for(const e of l)e[ad] in t&&(e.hp>=e[aw]&&e[bn]>=e[aH]?delete t[e[ad]]:t[e[ad]]=o[cF]||null)
m[am]={...m[am]||e[am],Wounded:t}}if(i||!f&&!e[am]?.[bo]||(m[am]={...m[am]||e[am],"Still down":a0+f},f||delete m[am][bo]),o.battle&&!i){const t=o[aD]
m[am]={...m[am]||e[am]}
const{rematch:n}=o.battle,a=n?.at||o.battle.at
if(a&&n){const e={...m[am][bA]}
for(const[t,i]of Object[aW](e))e[t]=i[aj](e=>N(e[a4],n[a4])&&!n.rows[aZ](n=>e.id===n.id&&(!n.token||t===a&&e.token===n.token))),e[t][aa]||delete e[t]
n.rows[aa]&&(e[a]=[...e[a]||[],...n.rows]),Object[b7](e)[aa]?m[am][bA]=e:delete m[am][bA]}const i=e[am]?.[bE]
if(i?.ready||delete m[am][bE],t?.[aN][aa]&&t[aQ][aa]){i?.ready&&!i.gone&&null!=i.offered&&i.key==="defeat:"+i.id&&!m[am][a3]&&d(u?.[aJ]||{},e)[ag]("wu:"+i.key+cw)&&(m[am][a3]={key:i.key,place:i[ax]}),m[am][bE]=t
const n=e[b5]?.[aF]
n?.back&&n.back===t.at&&n.at===o.battle.at&&(m[b5][aF]={...n,lost:!0})}}await e[aB](m)}const u=(e,t)=>(e[bU]||[])[aZ](e=>e&&e.key===t)||(e[ci]||e.skills||[])[aZ](e=>e&&e[b8]&&(e[b8].slug===t||e[b8][cD]===t)),f=/parched|thirst|dehydrated|no water/i,p=e=>{const t=Number(String(e??"")[bp]("/")[0][cm]())
return Number.isFinite(t)?t:0},m=e=>e[aZ](e=>/hungry|no food|^starving$/i[aE](e))
function g(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,d=3===t&&r.cook&&!i&&!a,h=p(e.hp),u=p(e[aw]),f=p(e[bn]),m=p(e[aH]),g=p(e[aS]),y=p(e[b9])
let w=h,k=f,b=""
const v=e=>{b=b?b+bD+e:e}
if(i)b="thirst: rest restores nothing"
else if(4===t)w=a?h:u,k=a?s(m,f+l((m-f)/2)):m,a&&(b="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*g,c=a?l(e*y/2):e*y
w=s(u,h+i+(r[aV]&&!a&&e?g:0)),r[aV]&&!a&&e&&(b="treated by "+r[aV]+" (Field Medic): +1 Health Increment"),k=s(m,f+c),a&&(b="hungry: no Health, half Stamina"),n>0&&v("already recovered this scene")}if(d&&(k=m,v("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[ci]||e.skills||[])[aZ](e=>e&&e[b8]&&(b$===e[b8].slug||b$===e[b8][cD]||/^fast healing$/i[aE](String(e[b8][an]||e[b8][aq]||""))))&&w<u){const e=l(1.5*g)
w=s(u,w+e),v("Fast Healing +"+e+" Health")}if(w>h&&(e[br]||[])[aZ](e=>e&&"slow-healing"===e.key)){const e=c((w-h)/2)
v("Slow Healing: half the Health back (+"+e+", not +"+(w-h)+")"),w=h+e}return{hp0:h,st0:f,maxSt:m,newHp:w,newSt:k,note:b,fed:d}}const y=e=>({key:cx,kind:"other",source:"Hearty Cooking ("+e+")",expires:"the next rest",stat_adjustments:[{stat:bh,amount:1}]})
function w(e){const t=e?.[bG]??e,n="string"==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cn](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ac]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return r=i,Number[cG](r)&&r>=0?i:null
var r}function k(e){const t=e%1440,n=Math[ca](t/60)
return b_+Math[ca](e/1440)+a$+(n%12||12)+":"+String(t%60).padStart(2,"0")+bV+(n<12?"am":"pm")}function b(e,t){const n=String(e||""),a=/\bday\s+(\d+)/i[cn](n),i=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[cn](n)
if(!a||!i||!t)return null
const r=60*(i[3]?Number(i[1])%12+(/pm/i[aE](i[3])?12:0):Number(i[1]))+Number(i[2])+60*t,s=Number(a[1])+Math[ca](r/1440),o=r%1440,l=Math[ca](o/60)
return b_+s+a$+((l+11)%12+1)+":"+String(o%60).padStart(2,"0")+bV+(l<12?"am":"pm")}const v=e=>/\b(?:[5-9]|1[01]):\d\d am$/[aE](String(e||""))
function _(e){const t=e[ax],n=t&&(t[a1]&&(t[a1][ab]||t[a1].slug)||t[an])||"here"
return String(n)[ac]()[aP](0,90)}async function S(game,e){const t={}
return e[bl]&&e[a9]&&e[bl]!==e[a9]?(t[bl]=e[a9],e[a2]&&e[a2].url&&(t.image=e[a2],t[a2]={}),t):t}async function x(e,t){const n={}
for(const e of[a2,"image"])e in t&&(n[e]=t[e],delete t[e])
if(await e[aB](t),Object[b7](n)[aa])try{await e[aB](n)}catch(e){if(e&&"WAITING_FOR_PLAYER"===e.code)throw e}}function $(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function I(e,t){return e?e.next?{...e,next:I(e.next,t)}:e[ax]&&t[ax]&&e[ax][an]!==t[ax][an]?{...e,next:t}:{...$(e,t),t:e.t,ok:e.ok||t.ok}:t}const j=e=>{const t=e&&e[ba]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cn](n??"")
return bB==typeof n?n:a?+a[1]:null},C=e=>/\b(down|out cold|unconscious|knocked out|collapsed|incapacitated|defeated|beaten)\b/i[aE](e.out||"")&&!(e=>/\b(dead|died|dies|killed|slain|captur\w*|captive|custody|prison\w*|imprisoned|jail\w*|arrested|tied|bound|chain\w*|shackle\w*|\w*cuffed|locked|sealed|brig|cell|caged?|fled|escaped|gone|left(?= the| with| for| town|$))\b/i[aE](e.out||""))(e)
function R(e,t){const n=t?.[ba],a=n?.leader,i={}
if(a>0&&"flunky"===e?.npc_type){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[a1]&&e&&(n?.[cb]||n?.[b0])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bp](a$))if(t){const[e,n]=t[bp](bV)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bU]=t("Fight skills",e[bU]),i[br]=t("Fight flaws",e[br]),i.defense=n["Fight Defense"]??e.defense,i.resistance=n["Fight Resistance"]??e.resistance,i.move=n["Fight Move"]??e.move,i[b1]=(e[b1]||0)+(n["Fight Defense rolls"]||0)}return Object[b7](i)[aa]?Object.create(e,Object.fromEntries(Object[aW](i).map(([e,t])=>[e,{value:t}]))):e}const T=e=>e&&!e[ao]&&bK===e.side&&!e.out&&(j(e)??1)>0,N=(e,t)=>null!=e&&null!=t&&Math[ca](e/1440)===Math[ca](t/1440),O=e=>e&&!e[ao]&&bK===e.side&&(!e.out||C(e)),P=e=>e&&!e[a1]&&e.of?.[ab]&&e.of[ab]+bP+e[an][ac]()[au](/ \d+$/,"")
function D(e){const t=new Set(e[aW].map(e=>e[an][ac]())),n=new Set(e[aW].map(e=>P(e[bj]))[aj](Boolean))
return e=>t.has(e[an][ac]())||n.has(P(e))}function F(e,t){const n=t[b5]?.[aF]
return n?.back&&n.at&&n.at===e[ax]?.[a1]?.[ab]?n:null}const M=e=>ap===e[af]||ap===e[aK]||e[aw]>0&&e.hp<=-e[aw]
function A(e){return"The victors decide by motive and opportunity. Pick one of "+e[aQ].map(e=>e[an])[bg](a$)+". Run World Update with defeat_id "+JSON[aA](e.id)+", victor their full name and defeat kill, capture or leave. Keep that decision with the victors."}async function W(game,e,t,n,a){const s=n[ad]
if(av===n[af]){const e=t[aC][bb](e=>e[a1]?.[ab]===s)
if(!e||bK===e.side||e.out&&"down"!==e.out||a&&!a(s))return
if(!a&&/ in custody\.?$| in custody here\.$/[aE](t[co]||"")){const e=await i(game,bE)
if(aU===e?.result&&!e[aQ]?.[aZ](e=>e.id===s)&&(e.at?e.at===t[ax]?.[a1]?.[ab]:e[ax]===(t[ax]?.[an]||"")))return}await n[aB]({operationAvailability:bs})}if(!e[am]?.[bt]||!(s in e[am][bt]))return
const{[s]:o,...l}=await i(game,bt)||{},c=o&&await game.files("Faction").get(o),d=c?.[cy]||[],h=d[aj](e=>e.slug!==n[cD])
h[aa]<d[aa]&&await c[aB]({prisoners:h}),await r(game,bt,Object[b7](l)[aa]?l:null)}const L={character:"Character",npc:"NPC",monster:"Monster"},E=(e,t)=>t&&t[ad]===e.id&&!M(t)&&![av,cc][ag](t[af])&&!(ai===e.type&&t.hp<=0),H="zero one two three four five six seven eight nine ten eleven twelve".split(" "),q=(()=>{const e="(?: (?:will|am going to|are going to|want to|would like to|decide to|just|now|then|all|both|finally))*",t="(?!(?:until|till|til|for|in|hours?|minutes?|days?|few|while|moment|bit|morning|evening|night|then|and)\\b)\\w+",n="(?: (?:here|there|together|soundly|well|now))?(?: (?:at|in|on|aboard|under|by) (?:the|our|my|a) "+t+"(?: "+t+"){0,2})?(?: (?:here|together|tonight))?",a="(?:(?:for )?(\\w+) hours?|((?:until|till|til) (?:the )?(?:next )?(?:morning|dawn|daybreak|sunrise|sunup)|(?:until|till|til) tomorrow(?: morning)?|(?:(?:for|through) )?the (?:whole )?night|all night|overnight))"
return[RegExp("^(?:(?:ooc|and|then|so|now|tonight|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)"+e+"(?: (?:go|head|walk|return|get|climb|lie|crawl|eat|lock|close|check|find|say)(?: "+t+"){0,6} (?:and then|and|then)(?: (?:i|we))?"+e+")? (go to sleep|go to bed|(?:am|are) going to bed|fall asleep|fall into bed|get some sleep|sleep|make camp|spend the night|get some rest|take a (?:short |quick )?(?:rest|nap|break)|rest)"+n+"(?: "+a+")?$"),RegExp("^(?:(sleep|rest)"+n+" )?"+a+"$")]})(),[J,U,B,z]=(()=>{const e=" (?:at|in|on|aboard|by|near) (?:(?:the|our|my|a) )?(?!(?:the|our|my|a|for|and|then|guard|watch|alert|contact|touch|hiding|disguise|jail|prison|character|position|line|course|trouble)\\b)\\w+(?: (?!(?:for|and|then|at|in|on|by|near)\\b)\\w+)?"
return[RegExp("^(?:(?:ooc|yes|yeah|and|then|so|now|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)(?: (?:will|just|all|both|are|am|are going to|am going to))*((?: (?:go to sleep|make camp|set up camp|camp out|take a (?:rest|break)|get some (?:rest|sleep)|(?:sleep|rest|camp|stay|relax)(?:ing)?|recover|eat|drink|fish|swim|train|play|and|then|here|there|together)|"+e+"){1,12})(?: for)?(?: the next)? (\\w+) (?:whole |full |more )?(days?|weeks?)(?: (?:here|there|together))?(?:"+e+")?(?: until the morning(?: of day \\d+)?)?$"),RegExp("^(?:(?:ooc|yes|yeah|ok|okay) )*(?:(?:rest|sleep|stay|camp)(?: (?:here|there))?(?:"+e+")? )?(?:for )?(\\w+) (days?|weeks?)$"),RegExp("^(?:(?:i tell \\w+ )?(?!(?:no|nobody|never|none|if|when|until|unless|but|not|or)\\b)(?:the (?:whole )?crew|\\w+) )?(?:(?:all|just|both) )?(?:eat|sleep|fish|swim|train|play|cook|drink|relax|camp|rest|recover|sing|dance|laugh|make camp|keep watch|keeps watch|keeps? an eye|watch(?:es)? the \\w+)(?:s|es)?(?: (?:well|together|here|there|a lot))?(?:(?:"+e+"| with \\w+)){0,3}$"),RegExp(e,"g")]})(),Q=/^\W*(?:(?:so|now|ok|okay)\W+)*(?:let's|i'll|i'm going to) (?!take)/
export default defineScript({description:"Rests the Party and allies here: heals by the pause (breather +1 increment, meal +3, night to full), resets Valor, ends scene effects, forms and the fight and Challenge trackers, applies Hungry and Parched, says who can level up. Give hours (6+ a night, less a meal), or pause breather after a chase, a Challenge or break_off. It moves the scene's time itself. On run_again pass only pause_id.",beforeNarrationTrigger:"A chase, a Challenge or a broken-off fight ends, or the party rests, sleeps, eats, gets medical care or feasts.",input:{loss:{type:"string",optional:true,description:"Leave out. Fight sends its ID on a loss."},by:{type:"string",optional:true,description:"Leave out. Only Fight and World Update send this."},defeat_id:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},spent_ms:{type:"number",optional:true,description:"Leave out. Only World Update sends this."},defeat:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},victor:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},pause:{type:"string",enum:["breather","meal","night"],optional:true,description:"breather: after a chase, Challenge or break_off. meal: medical care. night: banquet. Leave out when hours is given."},pause_id:{type:"string",optional:true,description:"Only the one a script gave you: on run_again, or with Fight's call for a breather. Else leave it out."},recovery_scene:{type:"string",optional:true,description:"Leave out. Only when a meal follows a breather in one scene: the same ID for both."},hours:{type:"integer",optional:true,minimum:1,maximum:168,description:"How long the rest lasted. Three days: 72. The script moves the time. A night with no hours ends in the morning."},who:{type:"array",items:{type:"string"},optional:true,description:"Who rests, by name. Default: the Party and allies with a sheet here; a breather skips Party members elsewhere."},clear_conditions:{type:"array",items:{type:"string"},optional:true,description:"Scene-length conditions to clear, e.g. Held, Aflame."},mid_conflict:{type:"boolean",default:false,description:"true when the conflict continues after this pause (a chase into a boarding fight): no recovery is given."}},async run({pause:n,pause_id:s,recovery_scene:o,hours:I,who:P,clear_conditions:V,mid_conflict:G,loss:K,by:X,defeat_id:Y,defeat:Z,victor:ee,spent_ms:te},{game}){const ne=Date.now()-(te||0)
let ae=null,ie=null,re=null,se={cook:null,medic:null,done:[]}
if(G)return{tell_them:"No recovery: the conflict continues after this pause.",next_call:null,run_again:null}
s&&(s=function(e){const t=String(e||"")[cm]()[au](/\|/g,"-")
if(t[aa]<=50)return t
let n=2166136261
for(let e=0;e<t[aa];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return t[aP](0,42).trimEnd()+"-"+(n>>>0).toString(36)}(s)),o&&(o=String(o)[au](/\|/g,"-")[cm]()[aP](0,35))
const oe=await game.currentState.get()
let le,ce,de=oe[a4],he=await a(game,!0)
if("rematch"===X)return async function(game,e,n){const a=[0,1,0,0],i={...n[am]},r={...i[bA]},s=e[ax]?.[a1]?.[ab],o=r[s],l=w(e[a4])
if(!o||null==l||e[aL][aZ](e=>t[ag](e[an]))||n[b5]?.Recovery?.pending||n[b5]?.[bW]||n[b5]?.[a8]||i[aY]?.[bq]?.hold||n[bT]?.now?.close)return{spent:a}
const c=[],d={},h={...i[b6]},u=new Map,p=new Set
for(const t of o){if(!N(l,t[a4]))continue
if(l-t[a4]<120){c[aG](t)
continue}const n=t.token,r=e[aC][bb](e=>n?e[an]===n:e[a1]?.[ab]===t.id)
if(!r||cH===r.side){c[aG](t)
continue}if(!O(r))continue
if(n){if(r[a1]||bi!==r.of?.[ak]||r.of[ab]!==t.id||i[cp]?.[n]||r[ba]?.["Wounded at"]!==k(t[a4])||j(r)!==t.hp||(r[ba][bn]??null)!==t.st)continue}else if(ai!==r[a1][ak]||w(h[t.id])!==t[a4]||p.has(t.id))continue
if(!u.has(t.id)){if(u.size>=12){c[aG](t)
continue}u.set(t.id,await game.files(n?"Monster":bu).get(t.id)),a[1]++}const o=u.get(t.id)
if(!o||o[ad]!==t.id)continue
const y=n?R(o,r):o,b=n?t.hp:y.hp,v=n?t.st:y[bn]
if(!(y[aw]>0)||null==b||b<=-y[aw]||r.out&&b>0||!n&&(M(y)||!["alive","dying"][ag](y[aK])||![bs,"deployed","seconded"][ag](y[af]||bs)))continue
const _=n?String(r[ba][ar]||"")[bp](","):y[ar]||[],S=n?{hp:b,stamina:v,max_hp:y[aw],max_stamina:y[aH],health_increment:y[aS],stamina_increment:y[b9],flaw_files:y[br]}:y,{hp0:x,st0:$,newHp:I,newSt:T}=g(S,2,1,m(_),_[aZ](e=>f[aE](e)),{}),P={}
if(I>x&&(P.hp=I),null!=v&&T>$&&(P[bn]=T),n){if(d[n]={details:{...P,"Wounded at":null}},x<=0&&P.hp>0)for(const[e,a]of Object[aW](i[cI]||{})){const r=a.wounded[bb](e=>e.at===s&&e.id===t.id&&e.token===n&&w(e[a4])===t[a4])
if(r){i[cI]={...i[cI],[e]:{...a,ready:a.ready+1,wounded:a.wounded[aj](e=>e!==r)}}
break}}}else p.add(t.id),Object[b7](P)[aa]&&(await y[aB](P),a[3]++),y.hp>=y[aw]&&y[bn]>=y[aH]?delete h[t.id]:h[t.id]=e[a4]
C(r)&&x<=0&&P.hp>0&&((d[r[an]]||={}).out=null)}return Object[b7](d)[aa]&&(await game.currentState.update({people:d}),a[0]++),c[aa]!==o[aa]&&(c[aa]?r[s]=c:delete r[s],Object[b7](r)[aa]?i[bA]=r:delete i[bA],i[b6]=h,await n[aB]({marks:i}),a[3]++),{spent:a}}(game,oe,he)
if(X||Y||Z||ee)return async function(game,e,n,{by:a,defeat_id:i,defeat:r,victor:s},o){const l=JSON.parse(JSON[aA](e[am]?.[bE]||null)),c={},d=t=>e[aB]({marks:{...e[am],...Object[b7](c)[aa]&&{Captors:{...e[am][bt],...c}},Defeat:t}}),h=e=>({tell_them:e,next_call:null,run_again:null})
if(aD!==a||!i||l?.id!==i||![cz,aU,"leave"][ag](r))return h("No matching defeat. Run Do First.")
if(l.ready)return h("The victors' decision already stands. Run Do First.")
const u=e[b5]||{},f=e[bT]?.now
if(u.Recovery?.pending||u[bW]||[aF,"Fight spot"][aZ](e=>game.currentTurn-u[e]?.n<=2)||f?.on||f?.close||f?.start||f?.next||n[aL][aZ](e=>t[ag](e[an])))return h("Finish the current conflict and its recovery first. Run Do First.")
if(l[cq]&&(r!==l[cq]||s&&s!==l.victor&&n[aC][aZ](e=>e[an]===s)))return h("Finish the saved decision first. Run Do First.")
const p=async()=>{const e={...l,gone:!0,ready:!0,result:l[cr]?l[cq]:"leave"}
return await d(e),{...h("The opportunity has passed. Continue the present scene."),ready:!0,result:e.result,gone:!0,dead:!!l[ap]}}
if(JSON[aA](n[a4]||null)!==JSON[aA](l[cF]))return p()
if(l.at?l.at!==n[ax]?.[a1]?.[ab]:l[ax]!==(n[ax]?.[an]||""))return p()
if(null!=l[a_]&&l[a_]!==(n[co]||""))return p()
const m=t=>((e,t,n)=>t[aC][bb](t=>t[a1]?t[a1][ab]===e.id&&(bi!==e.type||e[an]===t[an]):t[an]===e[an]&&t.of?.[ab]===e.of&&(bc===e.type?n?.[t[an]]?.id===e.id:e.id===e.of)))(t,n,e[am]?.[cp]),g=l[aQ][aj](e=>T(m(e))),y=l.victor||(1!==g[aa]||n[aC][aZ](e=>e[an]===s)?s:g[0][an]),w=g[bb](e=>e[an]===y),k=w&&await async function(game,e){const t=L[e.type],n=t&&await game.files(t).get(e.id)
if(!E(e,n))return null
let a=n[bX]
return"NPC"!==t||a||!e.of&&!n[bi]||(a=(await game.files("Monster").get(e.of||n[bi]))?.level),{level:a,faction:bu===t?n.primaryFaction:"NPC"===t?n[bY]:null}}(game,w)
if(!k){if(l[bZ]?.[aa])return $(aU===r?"The victors took prisoners here. The roundup has ended.":"The attempt to finish off the fallen has ended.")
if(l[cq]||!g[aa])return p()
const e=new Set
for(const[t,n]of Object[aW](L)){const a=g[aj](e=>e!==w&&e.type===t)
if(!a[aa])continue
const i=await game.files(n).getMany(a.map(e=>e.id))
a.forEach((t,n)=>{E(t,i[n])&&e.add(t)})}return e.size?(e.size!==l[aQ][aa]&&(l[aQ]=g[aj](t=>e.has(t)),await d(l)),h(A(l))):p()}const b=m(w)[an]
l[cq]=r,l.victor=w[an],l[bZ]||=[],l.next||=0
let v=0
const _={},S=[]
for(;l.next<l[aN][aa]&&v<4&&(!v||Date.now()-o<900);){const e=l[aN][l.next++],t=m(e)
if(v++,!t||ap===t.out||av===t.out||bK===t.side||e.player!==!!t[ao])continue
const n=await game.files("Character").get(e.id)
if(!(!n||n[ad]!==e.id||M(n)||av===n[af]||n.hp>e.after||n[aJ]?.[aM]!==e.rest)){if((l[cr]||=[])[aG](t[an]),aU===r)await n[aB]({operationAvailability:av}),_[t[an]]={out:av},S[aG](n[cD]),c[n[ad]]=k[bY]?.[ab]||null,l[bZ][aG](t[an]+" is in custody.")
else if(cz===r)if(e.hp<0&&e.hp>-e.max&&k[bX]&&e[bX]&&!e.rising){const a=n.kit_files?.[aZ](e=>e?.keywords?.[ag]("revive-revive-fruit")),i=await scripts.fightRoster({by:"f5x",fate:{name:t[an],attacker:b,after:e.hp,max:e.max,safe:k[bX]-e[bX]>=5,...a?{}:{sheet:n[aq]}}})
if(i[ap]&&a){l[bZ][aG]("Apply the Revive-Revive Fruit's one return and any costs for "+t[an]+" before ruling on final death. Check whether it was already spent.")
continue}if(l[bZ][aG](t[an]+(i[ap]?" dies.":cJ)),i[bm][aO]("Deathblow")&&(l.rolls||=[])[aG](i[bm]),i[ap]){await n[aB]({hp:-n[aw],operationAvailability:ap}),_[t[an]]={out:ap},t[ao]&&(l[ap]=!0),n.kit_files?.[aZ](e=>e?.keywords?.[ag]("devil-fruit"))&&l[bZ][aG]("Run Loot with source freed, owner "+n[aq]+" and key "+JSON[aA](n[aq]+" dies")+bH)
continue}}else l[bZ][aG](t[an]+cJ)
n.hp<=0?(l.down||=[])[aG](t[an]):aU!==r&&C(t)&&(_[t[an]]={out:null})}}if(S[aa]&&k[bY]?.[ab]){const e=await game.files("Faction").get(k[bY])
if(e?.[ad]===k[bY][ab]){const t=[...e[cy]||[]]
for(const e of S)e&&!t[aZ](t=>t.slug===e)&&t[aG]({slug:e,held_at:n[ax]?.[an]||"At the scene",taken_turn:game.currentTurn})
t[aa]!==(e[cy]||[])[aa]&&await e[aB]({prisoners:t})}}if(l.next<l[aN][aa])return Object[b7](_)[aa]&&await game.currentState.update({people:_}),l[a_]=n[co]||"",await d(l),{tell_them:"The decision is still being applied. Wait to tell it.",run_again:"Run World Update."}
if(!l[cr])return p()
for(const e of g)_[m(e)[an]]={side:cH}
const x=b+" holds "+l[cr][bg](a$)+" in custody here."
return $(aU===r?x[aa]<=300?x:b+" holds the prisoners here in custody.":cz===r?"After the defeat, "+b+" tried to finish off the fallen. The fighting has stopped.":b+" leaves the beaten crew where they fell. The fight is over.",_)
async function $(e,t){return await game.currentState.update({purpose:e,...t&&{people:t}}),delete l[a_],await d({...l,ready:!0,result:r}),{tell_them:e+(l[bZ][aa]?bV+l[bZ][bg](bV):"")+(l.rolls?.[aa]?" Table talk only. "+l.rolls[bg](bV):"")+" Open the changed scene here. Describe the aftermath from outside the fallen party."+(l.down?.[aa]?" Still down — "+l.down[bg](a$)+". After the optional card, show how help could reach them. Wait for safe care before any further rest.":""),ready:!0,result:r,dead:!!l[ap]}}}(game,he,oe,{by:X,defeat_id:Y,defeat:Z,victor:ee},ne)
const ue=he[b5]?.Recovery||{applied:[],pending:null,queue:[],conditions:[]},fe=ue.pending
let pe=_(oe)+"@"+(oe[a4]?.[bG]||oe[a4]||"")
const me=oe[aL][bb](e=>t[ag](e[an])),ge=me&&me[aX][bb](e=>"Fight ID"===e[bG]),ye=(await game.messages()).at(-1),we="player"===ye?.role&&ye.turn>=game.currentTurn-1?ye:null
let ke=!1
const be=!(n||I||s||K||(P||V||[])[aa])
if(!fe&&!me&&we&&(be||I||al===n||ay===n)){const e=ue[a7][bb](e=>e.said===we.turn),t=be&&await async function(e,t,n){const a=e[aC][bb](e=>e[ao]),i=String(t?.[bm]||"")[ac]()[au](/[‘’]/g,"'"),r=w(e[a4])
if(!a||![a[an],a[a1]?.[an]][ag](t?.[ai])||t.truncated||/\bwake\b/[aE](i))return null
let s=!1,o=!1,l=!1,c=!1
const d=new Set,h=/^\s*["“]([^"“”]*)["”]\s*$/[cn](i)?.[1],u=(h??i[au](/["“][^"”]*["”]/g,bH))[bp](/(?<=[!?;\n]|\.(?!\d))/),f=e=>e[au](/let's/g,"let us")[au](/'ll\b/g," will")[au](/\bi'm\b/g,"i am")[au](/\bwe're\b/g,"we are")[au](/[^a-z0-9'-]+/g,bV)[cm](),p=!n&&function(e,t,n){const a=e[bp](/(?<=[!?;\n]|\.(?!\d))/)[aj](t)
let i=0
const r=(e,t)=>(+e||(/^an?$/[aE](e)?1:H.indexOf(e)))*(/^week/[aE](t)?7:1)
for(const e of a){if(/\?/[aE](e))return null
const s=t(e),o=J[cn](s),l=!o&&!n&&1===a[aa]&&U[cn](s)
if(o||l){if(i||o&&(!/\b(?:sleep|rest|camp|recover|relax|stay)(?:ing)?\b/[aE](o[1][au](z,""))||n&&!Q[aE](e)))return null
if(i=o?r(o[2],o[3]):r(l[1],l[2]),!(i>0&&i<=7))return null}else{if(i&&/^(?:then|after that|afterwards)\b/[aE](s)&&!/\b(?:days?|nights?|weeks?|hours?|minutes?|morning|noon|midday|evening|midnight|tonight|tomorrow|dawn|dusk|sunrise|sunset|clock|[ap]m|now|again|maybe|if|until|till|before|but|instead|actually|rest|sleep|not?)\b|n't\b/[aE](s))continue
if(!/^(?:i (?:say|grin|smile|nod|laugh)|good ?night|yes|yeah|ok|okay|(?:i am|we are)(?: all)?(?: so| very)? (?:tired|exhausted|hurt|wounded))$/[aE](s)&&!e[bp](/,|\band\b/).map(t)[aj](Boolean).every(e=>B[aE](e)))return null}}return i?{pause:al,hours:24*i}:null}(h??i[au](/["“][^"”]*["”]/g,e=>/\?|\b(?:no|not|wait|but|first|then we leave)\b|n't\b/[aE](e)?" x?.":bH),f,null!=h)
if(p)return p
for(const e of u){const t=f(e),n=!/\?/[aE](e)&&(null==h?q[0][cn](t)||q[1][cn](t):Q[aE](e)&&q[0][cn](t))
if((n||s)&&/\b(?:in the|next) morning\b|\btomorrow\b/[aE](t)&&(c=!0),n)l=!1
else if(t&&!/^(?:good ?night|sleep well|sweet dreams|(?:then )?in the morning|(?:the )?next morning|tomorrow)\b/[aE](t)){if(/\?|\b(?:hours?|minutes?|noon|midnight|until|till|sleep|rest|bed|camp)\b/[aE](t+e[aP](-1)))return null
l=!0}if(!n)continue
const[,a,i,r]=n,u=i&&(+i||(/^an?$/[aE](i)?1:H.indexOf(i)))
if(i&&!(u>0&&u<=48))return null
if(u)d.add(u)
else if(r||!/^rest$|some rest|take a/[aE](a))s=!0
else{if(!/take a/[aE](a))return null
o=!0}}const[m=(s?0:o?1:-1)]=d
return l||m<0||d.size>1||m&&m<6&&s?null:{pause:m&&m<6?ay:al,...(m||!m&&null!=r&&r%1440>=300&&r%1440<720&&!c)&&{hours:m||8}}}(oe,we,!!he[am]?.[bL])
if(e&&(be||e.heard)&&(al!==t?.pause||!e.note[aO]("meal:")||e.heard))return{duplicate:!0,pause_id:e[bm],tell_them:"The rest the player asked for is already given. Continue the scene.",next_call:null,run_again:null}
t&&(({pause:n,hours:I}=t),ke=!0)}let ve=!1
n||!I||fe||(n=I>=6?al:ay),n||!me||fe||(n=ah,ve=!0)
const _e=!n&&!fe&&!s&&he[bT]?.now?.over
_e?.b&&Number(game.currentTurn||0)-_e.t<=2&&!ue[a7][aZ](e=>e[bm]===_e.b)&&(n=ah,s=_e.b)
const Se=s?String(s)[cm]():null
ie=Se||(ge&&ah===n?ge[bm]+"-rest":null)
const xe=!me&&!/-rest$/[aE](ie||"")&&he[am]?.[aY]?.[bq]?.paid,$e=xe&&(fe?fe[0]===xe[ay]:xe.t===Number(game.currentTurn||0)),Ie=xe&&!s&&oe[a4]&&xe[a4]===oe[a4]
if(($e||Ie)&&!fe&&!I&&(!n||ah===n))return{duplicate:!0,tell_them:"This scene's recovery was already recorded. Health and Stamina stay as they are.",next_call:null,run_again:null}
if(!fe||ie&&fe[0]!==ie){const e=(e,t)=>e.note===t+":"+pe||ah===t&&!!oe[a4]&&/-rest$/[aE](e[bm])&&/^breather:/[aE](e.note)&&e.note.endsWith("@"+oe[a4]),t=ue[a7][bb](t=>ie?t[bm]===ie:!me&&e(t,n))
if(t){const e=w(oe[a4])
if(t===ue[a7][0]&&Number[cG](t.untimed)&&t.untimed<game.currentTurn&&ay===n&&!fe&&!me&&!s&&I>0&&I<6&&null!=e&&N(e,e+60*I)){const n=k(e+60*I),a={text:t[bm],note:"meal:"+_(oe)+"@"+n,state:bF,...we&&{said:we.turn,...ke&&{heard:ke}}}
return await game.currentState.update({time:n}),await he[aB]({jobs:{...he[b5],Recovery:{...ue,applied:[a,...ue[a7][aP](1)]}}}),{duplicate:!0,pause_id:t[bm],tell_them:"The meal already applied. Only the time changed to "+n+bH,next_call:null,run_again:null}}const a=a0,i={breather:ay,meal:al}[n]
if(he[am]?.[bo]===a+n){const{"Still down":e,...r}=he[am]
if(await he[aB]({marks:i?{...r,"Still down":a+i}:r}),i)return{duplicate:!0,pause_id:t[bm],tell_them:"This "+n+" was already taken here. Still down: run "+a+i+bH,next_call:"Run "+a+i+bH,run_again:null}}return{duplicate:!0,pause_id:t[bm],tell_them:"This pause already applied. Recovery and Time stay as they are. Continue the scene.",next_call:null,run_again:null}}if(fe)throw new Error('Another rest is still being applied. Run Rest and Recover again with pause_id: "'+fe[0]+'". Then run this one.')
if(!n&&ue[a7][aZ](t=>e(t,ah)))return{duplicate:!0,tell_them:"The short rest here is already given (Fight gives it when it closes a fight). Go on with the scene. Give hours only when the crew really rests.",next_call:null,run_again:null}
if(!n)throw new Error('Say how long the rest is. Run Rest and Recover again with hours: <whole hours> (6 or more is a night, three days are 72). If the player gave no length, ask them: hours, days, or until morning. After a chase, a Challenge or a fight ended with break_off, run it with pause: "breather" and no hours. When Fight closed the fight, the crew has already rested.')
ie=ie||"rest-"+game.currentTurn+"-"+n,ah===n&&!I&&oe[aC][aZ](e=>e[ao]&&e.out&&ap!==e.out)&&(I=1)}else[ie,n,I,o]=fe,ae=ue.queue.map(([e,t])=>({name:e,kind:cl===t||aV===t?t:t?bk:aN,key:ie})),se={cook:ue.cook||null,medic:ue[aV]||null,done:(ue[bF]||[])[aP](),got:ue.got},V=ue[ar]
if(!ae){const r=I||(al===n?8:0),s=al!==n||I?b(oe[a4],r):function(e){const t=b(e,8),n=/\bday\s+(\d+)\D+(\d{1,2}):\d{2}\s*(am|pm)?/i[cn](String(e||""))
return t&&n&&!v(t)?(n[3]?Number(n[2])%12+(/pm/i[aE](n[3])?12:0):Number(n[2]))<6?t:b_+(Number(n[1])+1)+", 7:00 am":t}(oe[a4])
s&&(de=s)
const o=r?s?"Time: "+s+(s===b(oe[a4],r)?" ("+r+" hours later).":" (the next morning)."):"Move the time "+r+" hours on.":null
let l=P&&P[aa]?P[aP]():[]
const c=[],d=oe[aC]||[],h=ah===n&&d[aa],u=(oe[aL][bb](e=>"Party"===e[an])?.[aX]||[])[aj](e=>cK===e[ch]&&bQ!==e[bG]).flatMap(e=>(e[aW]||[]).map(e=>e.ref))[aj](e=>e?.[an]),f=e=>String(e)[cm]()[ac](),p=new Set(h?u[aj](e=>!d[aZ](t=>e[ab]?t[a1]?.[ab]===e[ab]:f(t[an])===f(e[an]))).map(e=>f(e[an])):[]),m=e=>p.has(f(e[an]))||K&&e[a1]?.[an]?e[a1]?.[an]:e[an]
if(l[aa]){if(c[aG](...l[aj](e=>p.has(f(e)))),l=l[aj](e=>!p.has(f(e))),!l[aa])return{tell_them:"Not here, so no breather: "+c[bg](a$)+bH,next_call:null,run_again:null}}else{const t=e=>l[aZ](t=>f(t)===f(e)),a=e=>{!e||p.has(f(e))||t(e)||l[aG](e)}
for(const e of d)e[ao]&&a(m(e))
for(const e of u){const n=e[an]
t(n)||c[ag](n)||(p.has(f(n))?c[aG](n):l[aG](n))}const i=ah===n&&me?.[an]===e&&me[aX][bb](e=>"order"===e[ch])?.[aW]
for(const e of d){if(i?.[aa]&&!i[aZ](t=>t[an]===e[an]))continue
const t=e[a1]&&(e[a1][ak]||e[a1][cL])
cA!==e.side||e.of||!e[a1]||t&&ai!==t||a(m(e))}}if(!l[aa])throw new Error("Nobody to rest: no Party tracker and no names. Run Rest and Recover again with pause: "+n+' and who: ["<each name>"].');(he[bT]?.affected?.[aa]||oe[aC][aZ](e=>e[ba]?.[cb]||e[ba]?.[b0]))&&(await scripts.fightMoves({by:"f5x",timed:JSON[aA]({end:!0})}),he=await a(game,!0))
const g={}
for(const e of oe[aL])t[ag](e[an])&&(g[e[an]]=null)
const y=me?await game.currentState.turnOrder():null,S={}
y?.[bM]===e&&(le={at:oe[ax]?.[a1]?.[ab]||null},ah===n&&ge?.[bm]&&(le.rematch=function(e,t,n,a){const i=w(e[a4])
if(null==i||!e[ax]?.[a1]?.[ab])return
const r=[],s=D(n)
for(const n of e[aC])if(O(n)&&s(n))if(ai===n[a1]?.[ak]){const e=n[a1][ab]
e&&w(t[am]?.[b6]?.[e])===i&&r[aG]({id:e,time:i})}else if(!n[a1]&&bi===n.of?.[ak]&&n.of[ab]&&!t[am]?.[cp]?.[n[an]]){const e=j(n)
if(null==e||n.out&&e>0)continue
const t=k(i)
r[aG]({id:n.of[ab],token:n[an],time:i,hp:e,st:n[ba]?.[bn]??null}),(a[aC]||={})[n[an]]={details:{"Wounded at":t}}}return{time:i,rows:r,at:F(e,t)?.back||e[ax][a1][ab]}}(oe,he,y,S)),ah===n&&K&&K===ge?.[bm]&&!await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ax]?.[a1]?.[ab]&&(await i(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e[a4])}(game,oe)&&(ce=function(t,n,a,i,r){const s=n[bT]?.now?.close
if(!i||!s?.lost||s.id!==i||!s.saw||a?.[bM]!==e||/\b(?:spar(?:ring)?|practice (?:bout|fight)|friendly (?:duel|match|bout|fight)|training (?:bout|fight|match)|tournament|combat trials|retreat|withdrawal)\b/i[aE](t[co]||""))return null
const o=D(a),l=[],c=[]
for(const e of t[aC]){const t=e[an],a=e.of?.[ab],i=e[a1]
if(o(e))if(e[ao]||cA===e.side)ai!==i?.[ak]||ap===e.out||l[aZ](e=>e.id===i[ab])||l[aG]({name:t,sheet:i[an]||t,id:i[ab],player:!!e[ao]})
else if(T(e)){const r=n[am]?.[cp]?.[t]?.id,s=i?.[ab]||r||a
s&&c[aG]({name:t,id:s,...ai===i?.[ak]&&{sheet:i[an]||t},type:i?.[ak]||(r?bc:e.of[ak]),...a&&{of:a}})}}if(!c[aa]||!l[aa]||!t[aC][aZ](e=>e[ao]&&o(e)))return null
const d=F(t,n)
return{id:i,turn:r,time:t[a4]||null,place:(d?d[an]:t[ax]?.[an])||"",at:d?.back||t[ax]?.[a1]?.[ab]||null,party:l,winners:c,ready:!1}}(oe,he,y,K,game.currentTurn)))
const x=y?y[aW][aj](e=>ai===e[bj]?.[a1]?.[ak]).map(e=>m(e[bj]))[aj](e=>e&&!p.has(f(e))):[]
y&&t[ag](y[bM])&&(S.turnOrder=null,delete g[y[bM]]),Object[b7](g)[aa]&&(S[aL]=g),s&&(S[a4]=s,pe=_(oe)+"@"+s),Object[b7](S)[aa]&&await game.currentState.update(S)
const $=l.map(e=>String(e)[ac]()),C=x[aj](e=>!$[ag](String(e)[ac]()))[aP](0,15)
ae=l.map(e=>({name:String(e),kind:aN,key:ie}))[bN](C.map(e=>({name:String(e),kind:bk,key:ie}))),re={trackers_ended:Object[b7](g)[bN](y&&t[ag](y[bM])?[y[bM]]:[]),time:o,away:c}}let je=fe&&ue.origin
if(je?.[aD]&&(je=JSON.parse(JSON[aA](je))),!je){const e=(oe[aC]||[])[bb](e=>e[ao]),t=e?.[a1]?.[ab],a=new Set([e?.[an],e?.[a1]?.[an]][aj](Boolean).map(e=>String(e)[ac]())),i=[]
if(al===n){const e=new Set,n=new Set,r=(r,s,o)=>{const l=bc===s?bc:ai,c=String(o||"")[ac]()
r&&r===t||c&&a.has(c)||(r?e.has(r):!c||n.has(c))||(r&&e.add(r),c&&n.add(c),i[aG]({...r&&{id:r},type:l,name:o||""}))},s=new Set(ae[aj](e=>aN===e[ch]).map(e=>String(e[an])[ac]()))
for(const e of oe[aL][bb](e=>"Party"===e[an])?.[aX]||[])if(cK===e[ch]&&bQ!==e[bG])for(const t of e[aW]||[]){const e=t.ref,n=e?.[ab]||e?.[a1]?.[ab]||e?.[a1],a=e?.[ak]||e?.[a1]?.[ak]||ai
if(![ai,bc][ag](a))continue
const i=(oe[aC]||[])[bb](t=>n&&t[a1]?.[ab]===n||e?.[an]&&String(t[an])[ac]()===String(e[an])[ac]());(i||e?.[an]&&s.has(String(e[an])[ac]()))&&r(n||i?.[a1]?.[ab],i?.[a1]?.[ak]||a,e?.[an]||i?.[a1]?.[an]||i?.[an])}for(const e of oe[aC]||[]){if(e[ao]||cA!==e.side||!e[a1])continue
const t=e[a1][ak]||e[a1][cL]||ai;[ai,bc][ag](t)&&r(e[a1][ab],t,e[a1][an]||e[an])}}if(je={place:pe,clock:de,turn:Number(game.currentTurn||0),...we&&{said:we.turn,heard:ke},...le&&{battle:le},...ce&&{defeat:ce},...i[aa]>=2&&{crew:i},out:ah===n&&I>=1&&oe[aC][aZ](e=>e[ao]&&e.out&&ap!==e.out)},ah!==n){const e=he[am]?.[aY],t=function(e){const t=(e[aC]||[])[aj](e=>!e.hidden||"unseen"!==e.hidden.how)
return{place:e[ax]&&{name:e[ax][an],file:e[ax][a1]||null},time:e[a4],present:t.map(e=>e[an]),who:t[aj](e=>!e[ao]&&e[a1]&&[ai,bc][ag](e[a1][ak])).map(e=>e[an]),facts:[]}}(oe)
je.event=e?.record&&e.record[ax]?.[an]===t[ax]?.[an]?$(e.record,t):t}}de=je[cF]
let Ce=null
const Re=oe[aC][bb](e=>e[ao])?.[a1]?.[ab],Te=[],Ne=[],Oe=[],Pe=[],De=[],Fe=[],Me=[],Ae=ah===n&&!I&&/-rest$/[aE](ie)
let We=0,Le=0,Ee=Date.now()
const He=ay===n||al===n&&I>=24
if(He&&!se.got){const e=(e,t)=>(e[ar]||[])[aZ](e=>!/ \(fight\)$/[aE](e)&&t[aE](e)),t=[],n=je[aD]&&je[aD][aN][bN](je[aD][aQ])
for(const a of await game.files("Character").getMany(ae[aj](e=>aN===e[ch]).map(e=>n?.[bb](t=>t.sheet===e[an])?.id||e[an]))){const n=String(a?.[aJ]?.[aM]||"")
if(!a||ap===a[aK]||ap===a[af]||n[ag](bP)&&n[bp](bP)[0]===ie)continue
const i=e(a,/^(no food|hungry|starving$)/i),r=e(a,/^(no water|parched)/i);(i||r)&&t[aG]([a[aq],i,r])}const a=t[aj](e=>e[1])[aa],i=t[aj](e=>e[2])[aa],{took:r}=t[aa]?await scripts.sailPlan({by:"sail",ship:"",restock:{food:-a,water:-i,fed:1}}):{}
let s=r?r.food:a,o=r?r.water:i
se.got=Object.fromEntries(t.map(([e,t,n])=>[e,[+(!t||s-- >0),+(!n||o-- >0)]]))}for(;We<ae[aa]&&(!re||Ee-ne<900);){const e=ae[aP](We,We+(Ae?2:1)),t=je[aD]&&je[aD][aN][bN](je[aD][aQ]),a=await game.files("Character").getMany(e.map(e=>t?.[bb](t=>t.sheet===e[an])?.id||e[an]))
if(!Ae&&(We||re)&&Date.now()-ne>=1700)break
We+=e[aa],Re&&(Ce=a[bb](e=>e?.[ad]===Re)||Ce),Me[aG](...e[aj]((e,t)=>!a[t]).map(e=>e[an]))
const s=a[aj]((t,n)=>t&&aN===e[n][ch])
for(const e of s)await W(game,he,oe,e,Ae&&(e=>!je[aD]||je[aD][aN][aZ](t=>t.id===e)))
const l=je[aD]
if(l)for(const e of a[aj](Boolean))(M(e)||e.hp<=0||[av,cc][ag](e[af]))&&(l[aQ]=l[aQ][aj](t=>t.id!==e[ad]))
for(const t of a[aj]((t,n)=>t&&cl===e[n][ch]))(t[az]||[])[aZ](e=>cx===e.key)||(t[ar]||[])[aZ](e=>f[aE](String(e)))||m(t[ar]||[])||(await t[aB]({stamina:t[aH],temporary_effects:(t[az]||[])[bN]([y(se.cook)])}),Te[aG](t[aq]+": well fed by "+se.cook+" (Hearty Cooking): Stamina "+t[aH]+"/"+t[aH]+", +1 Valor at the next fight's start"))
for(const t of a[aj]((t,n)=>t&&aV===e[n][ch])){if((t[ar]||[])[aZ](e=>f[aE](String(e))||/hungry|no food|^starving$/i[aE](String(e))))continue
const e=Math.min(p(t[aw]),p(t.hp)+p(t[aS]))
await t[aB]({hp:e})
const n=l?.[aN][bb](e=>e.id===t[ad])
n&&(n.after=t.hp),Te[aG](t[aq]+": treated by "+se[aV]+" (Field Medic): Health "+e+"/"+p(t[aw]))}for(const e of s){if(ap===e[aK]||ap===e[af]){Te[aG](e[aq]+": dead, no recovery")
continue}const t=e[aJ]||{},a=String(t[aM]||""),s=a[ag](bP)?a[bp](bP)[0]:"",c=a[ag](bP)?a[bp](bP)[aP](1)[bg](bP):a,h=s&&/\|([134])$/[cn](c),w=h?c[aP](0,-2):c
if(s===ie){Te[aG](e[aq]+": already rested for this pause, nothing changed")
continue}const k=o||t.scene_id||"",b=k&&w===k?h?Number(h[1]):/:night$/[aE](s)?4:/:meal$/[aE](s)?3:1:$e&&xe.ids[ag](e[ad])?1:0,v=al===n?4:ay===n?3:1,_=(e[ar]||[]).map(String)
let $=_[aj](e=>!/ \(fight\)$/[aE](e))
const I=[]
let j=!1
if(He){const t=e=>$[aZ](t=>e[aE](t)),a=t(/^(no food|hungry|starving$)/i),i=t(/^(no water|parched)/i),[r,s]=(se.got||{})[e[aq]]||[1,1],o=r&&t(/^starving/i),l=r&&s&&t(/^(no food|hungry|no water|parched)/i)
j=(a||i)&&r&&s&&$[ag](a5),$=$[aj](e=>!(r&&/^(no food|hungry|starving)/i[aE](e)||s&&/^(no water|parched)/i[aE](e))),o&&$[aG]("Starving (until a night's rest)"),r&&s?(l||o)&&I[aG]((o&&ay===n?"fed: Hungry ends, Starving ends after a night's rest":"fed and watered: shortage ends")+(j?"; the collapse ends":"")):Ne[aG](e[aq]+" (no "+(r?"Water":s?"Food":"Food or Water")+" aboard)")}const C=m($),R=$[aZ](e=>f[aE](e))
if(ay===n&&!se.cook&&u(e,"hearty-cooking")){se.cook=e[aq]
for(const t of se[bF])t!==e[aq]&&ae[aG]({name:t,kind:cl,key:ie})}if(al!==n&&!se[aV]&&u(e,"field-medic")){se[aV]=e[aq]
for(const t of se[bF])t!==e[aq]&&ae[aG]({name:t,kind:aV,key:ie})}al===n||se[bF][ag](e[aq])||se[bF][aG](e[aq]),al===n&&$[aZ](e=>/^starving \(until/i[aE](e))&&($=$[aj](e=>!/^starving \(until/i[aE](e)),I[aG]("rested: Starving ends"))
let{hp0:T,st0:N,maxSt:O,newHp:P,newSt:D,note:F,fed:M}=g(e,v,b,C,R,se)
if(j&&(P=Math.max(P,p(e[aS]))),P>0&&$[ag](a5)){$=$[aj](e=>a5!==e),j||I[aG]("Incapacitated ends")
const t=await i(game,cd)||[],n=t[aj](t=>t!==e[aq])
n[aa]<t[aa]&&await r(game,cd,n[aa]?n:null)}const A={hp:P,stamina:D,valor:e[bh],temporary_effects:M?[y(se.cook)]:[],scene_state:{...t,technique_uses:{},overdrives_used:[],card_marks:d(t,he),last_recovery_scene:ie+bP+k+bP+Math.max(b,v)}},W=(e[az]||[])[aa]
Object.assign(A,await S(0,e))
const L=[]
if(V&&V[aa]&&$[aa]){const e=V.map(e=>String(e)[ac]())
for(const t of $)e[ag](t[ac]())&&L[aG](t)
$=$[aj](t=>!e[ag](t[ac]()))}$[bg](bP)!==_[bg](bP)&&(A[ar]=$)
const E=l?.[aN][bb](t=>t.id===e[ad])
E&&av!==e[af]&&(E.hp=T,E.max=p(e[aw]),E[bX]=e[bX]||0,E.rising=(e[ar]||[])[ag]("Rising"))
const H=T,q=N
await x(e,A),p(e.hp)>p(e[aw])&&(await e[aB]({hp:p(e[aw])}),P=p(e[aw]))
const J=P>H?"+"+(P-H):P<H?"at max":"+0",U=D>q?"+"+(D-q):D<q?"at max":"+0",B=A[bl]?"; form back to "+e[a9]:"",z=(W?cj+W+" scene effect(s)":"")+(L[aa]?cj+L[bg](a$):"")+(I[aa]?bD+I[bg](bD):"")+(F?bD+F:"")
E&&E.max&&(E.after=e.hp,E.rest=e[aJ]?.[aM]),Pe[aG](e),Oe[aG]({n:e[aq],hp:[H,P,p(e[aw])],st:[q,D,O]}),Te[aG](e[aq]+bV+J+" Health ("+P+"/"+p(e[aw])+"), Stamina "+U+" ("+D+"/"+O+"), Valor "+e[bh]+B+z),e[bC]>0&&e.experience>=e[bC]&&De[aG](e[aq]+bV+e.experience+"/"+e[bC]+" XP (level "+e[bX]+" -> "+(e[bX]+1)+")")}const c=a[aj]((t,n)=>t&&bk===e[n][ch])
for(const e of c){if(!e)continue
const t={};(e[az]||[])[aa]&&(t[az]=[]),Object.assign(t,await S(0,e))
const n=e[aJ]||{};(Object[b7](n.technique_uses||{})[aa]||(n.overdrives_used||[])[aa]||(n.card_marks||[])[aa])&&(t[aJ]={...n,technique_uses:{},overdrives_used:[],card_marks:d(n,he)}),Object[b7](t)[aa]&&(await x(e,t),p(e.hp)>p(e[aw])&&await e[aB]({hp:p(e[aw])}),Fe[aG](e[aq]))}const h=Date.now()
if(Le=Math.max(Le,h-Ee),Ee=h,Ee-ne+Le>900||We>=6)break}const qe=ae[aP](We),Je=qe[aa]>0||We>0&&Ee-ne>=1200
if(!Je&&je[aD]){const e=je[aD]
e[cF]=je[cF]||null,e[aN]=e[aN][aj](e=>e.max&&null!=e.after),e[aN][aa]&&e[aQ][aa]||delete je[aD]}const Ue=Je?ue[a7]:[{text:ie,note:n+":"+je[ax],state:bF,...ah!==n&&null!=je.said&&{said:je.said,...je.heard&&{heard:!0}},...ay===n&&!I&&null!=w(je[cF])&&{untimed:game.currentTurn}},...ue[a7]],Be=ah===n?ay:ay===n?al:null,ze=Je?null:Ce||await game.playerCharacter(),Qe=ze&&ap!==ze[aK]&&ap!==ze[af]&&p(ze.hp)<=0
await h(he,{me:ze,stillDown:Qe&&!je[aD]&&Be,applied:Ue,pause:[ie,n,I??null,o||null],queue:qe,more:Je,conditions:V||[],meal:se,origin:je,rested:Pe,clearMoves:re?.[bv][ag](e),clearChecks:re&&oe[aL][aZ](e=>"Challenge Meter"===e[an])})
let Ve=[],Ge=null
if(!Je&&al===n&&!je[aD]){const e=Number((/^Day (\d+)/i[cn](String(de?.[bG]??de??""))||[0,0])[1])
if(e>0&&(je.crew||[])[aa]>=2&&he[am]?.[cs]!==e&&Date.now()-ne<900)try{const t=new Map,n=new Map
for(const e of Pe)e&&e[ad]!==Re&&(e[ad]&&t.set(e[ad],e),e[aq]&&n.set(String(e[aq])[ac](),e))
const a=[],i=[],s=[]
for(const e of je.crew){const r=e.id&&t.get(e.id)||e[an]&&n.get(String(e[an])[ac]())
r?a[aG]({f:r,type:e.type||ai}):bc===e.type?s[aG](e):i[aG](e)}const o=async(e,t,n)=>{if(!n[aa])return
const i=n.map(e=>e.id?{referenceId:e.id,fileTypeSlug:t}:e[an])
for(const n of await game.files(e).getMany(i))n&&n[ad]!==Re&&a[aG]({f:n,type:t})}
await o(bu,ai,i),await o("NPC",bc,s),Ve=await async function(e,t){const n=e[aj](e=>e?.f&&ap!==e.f[aK]&&ap!==e.f[af])
if(n[aa]<2||!t)return[]
const a=b_+t+": shared camp and watch",i=e=>e&&("hostile"===e[aT]||"ended"===e[aT]),r=e=>(e?.[cB]||[])[aZ](e=>String(e)[ag](a)),s=e=>i(e)||r(e)?null:(e?.trust||0)<2?"trust":(e?.[bO]||0)<2?bO:null
let o=null
for(let e=0;e<n[aa];e++)for(let t=e+1;t<n[aa];t++){const a=n[e],r=n[t]
if(a.f[ad]===r.f[ad])continue
const l=(a.f[aR]||[])[c(a.f[aR],r.f)],d=(r.f[aR]||[])[c(r.f[aR],a.f)]
if(i(l)||i(d))continue
const h=s(l),u=s(d)
if(!h&&!u)continue
const f=(l?.trust||0)+(l?.[bO]||0)+(d?.trust||0)+(d?.[bO]||0),p=Math.min(l?.trust||0,d?.trust||0);(!o||f<o.score||f===o.score&&p<o.lowT)&&(o={a,b:r,ka:h,kb:u,score:f,lowT:p})}if(!o)return[]
const d=[]
for(const[e,t,n]of[[o.a,o.b,o.ka],[o.b,o.a,o.kb]]){if(!n)continue
const i=e.f,s=t.f,o=(i[aR]||[])[aP](),h=c(o,s),u={referenceId:s[ad],slug:s[cD],fileTypeSlug:t.type},f=h<0?{person:u,name:s[aq],status:bd,bond:bI,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[h],history:(o[h][cB]||[])[aP]()}
if(r(f))continue
f[bj]||(f[bj]=u),f[an]=s[aq],f.bond||(f.bond=bI),f[aT]&&"heard of"!==f[aT]||(f[aT]=bd)
const p=f[n]||0,m=Math.min(2,p+1)
m!==p&&(f[n]=m,f[cB]=l(f[cB],a),h<0?o[aG](f):o[h]=f,await i[aB]({relationships:o}),d[aG](i[aq]+" about "+s[aq]+" ("+n+bV+p+"->"+m+")"))}return d}(a,e),Ve[aa]&&await r(game,cs,e)}catch(e){Ge="Camp bond skipped: could not update companion bond."}}const Ke=oe[aL][bb](e=>bw===e[an]),Xe={}
let Ye=null
Je||al!==n||(Ye=I>=24?(I>=48?Math[ca](I/24)+" days have":"A day has")+" passed here: say so in your reply"+(b(de,1)?", and that it is "+String(de)[au](/^.*, /,""):"")+bH:!b(de,1)||v(de)?"A night has passed here: say in your reply that the night passed and morning came.":"The long rest is over and it is "+String(de)[au](/^.*, /,"")+": say that hour in your reply.")
let Ze=null
const et=je.out
if(!Je&&(ay===n||al===n||et)){const e=Ke&&(Ke[aX]||[])[bb](e=>bR===e[bG]),t=e&&String(e[bm]||"")[cm](),a=t&&!/^not set$/i[aE](t)?t:null
Ze=(et?"The player's character was out for "+I+" hour"+(I>1?"s":"")+". ":"")+(al===n||I>=6?(I>=48?Math[ca](I/24)+" days passed":I>=24?"A day passed":al!==n||b(de,1)&&!v(de)?"Hours passed":"A night passed")+", and the opposition used it. One enemy or rival of "+(a||cf)+" completes a full step of their plan off screen: do what the Episode tracker's If the player does nothing says, or move them where their goal takes them.":"An hour passed. One enemy or rival of "+(a||cf)+" takes a small step off screen: they scout, gather, close in or send word.")+" Show it in this reply as its own last paragraph, starting with the bold word Meanwhile: one or two sentences of what the player's character sees, hears or is told. The first move against someone the player cares about is a warning they can still act on, not a loss."}let tt=null
if(!Je){const e=Ke
if(e){const t=(e,t)=>"list"===e[ch]&&e[bG]===t,n=e[aX].findIndex(e=>t(e,"Done")||t(e,"Just finished")),a=[],i=new Set
let r=e[aX].map(e=>{if(!t(e,ck)&&!t(e,"Side quests"))return e
const n=[]
for(const t of e.items||[]){const e=String(t[bm]||"")[cm]()[ac]()
bF===t.state||"failed"===t.state?a[aG](t):i.has(e)||(i.add(e),n[aG](t))}return{...e,items:n}})
const s=n>=0&&e[aX][n].items||[],o=new Set,l=[]
for(const e of a.reverse()[bN](s)){const t=String(e[bm]||"")[cm]()[ac]()
o.has(t)||(o.add(t),l[aG](e))}const c={...n>=0?e[aX][n]:{kind:"list"},label:"Done",items:l[aP](0,8)}
if(n>=0?r=r.map((e,t)=>t===n?c:e):a[aa]&&(r=r[bN]([c])),JSON[aA](r)!==JSON[aA](e[aX])){const{name:t,...n}=e
Xe[bw]={...n,fields:r},a[aa]&&(tt="Moved to Done on the Quest log: "+a.map(e=>e[bm])[bg](" | ")[aP](0,300)+bH)}const d=r[bb](e=>t(e,ck))
d&&!(d.items||[])[aZ](e=>"open"===e.state||!e.state)&&(tt=(tt?tt+bV:"")+"The Main quest has no open step: add the next one from the active Arc's question.")}}let nt=null,at=null,it=null
const rt=he[am]?.[bL]&&he[b5]?.[cg]
if(!(Je||al===n&&rt)){const e=al===n,t=Ke,a=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[bb](e=>bw===e[an])||{})[aX]||[],i=n&&n[an]?n[an]:String((a[bb](e=>bR===e[bG])||{})[bm]||"")[cm]()
return!i||/^not set$/i[aE](i)?null:game.files("Arc").get(i)}(game,he[am],t?[t]:[])
if(e&&a)if((a[cM]||[])[aa])bd!==a[aT]&&cu!==a[aT]?nt="Follow Do First for the closed season's World Update and successor.":a[cM].every(e=>b2===e[aT])&&(nt="Run World Update with season true: it closes the season and offers its card.")
else if(bd!==a[aT]&&cu!==a[aT])nt="Arc check: "+a[aq]+" is "+(a[aT]||"not active")+". Open the next season in this reply: follow New sea: turn the Arc from step 2."
else{const e=(a.resolution_conditions||[]).map((e,t)=>t+1+") "+String(e)[cm]())[bg](bD)
nt="Arc check, "+a[aq]+" (open since day "+(a.opened_day??"?")+"). Question: "+String(a[cN]||b3)[cm]()+". It ends when one of these is true: "+(e||b3)+". Rule now from what happened in play. If one is true or the question is answered, follow New sea: turn the Arc in this reply. If none is, write the Arc's currentSituation new with update(): one short paragraph, where things stand today and what is in motion."}if(a){const t=(e,t)=>{const n=String(e||"")[au](/\s+/g,bV)[cm]()
return n[aa]>t?n[aP](0,t-1).trimEnd()+"…":n},n=a&&a[cM]||[],i=n[bb](e=>e&&b2!==e[aT])||null,r=(e,t)=>{const n=e[aj](e=>!1===e?.[cO]&&b2!==e[aT])
return n[0]?.[bB]<=t+2?n:[]},s=i?function(e,n,a,i){const r=cC+n[bB]+" of "+a
return n[cO]?[[bJ,t(e,158)],[bf,t(r+a$+n.title+(n[ax]?" ("+n[ax]+")":"")+", draft: "+n.what_happens,158)],["Cast",t((n.cast||[])[bg](a$),158)],[cv,t((n.opponents||[])[bg](a$)||"Nobody to fight in this episode.",158)],[a6,t(n.if_ignored,158)],[bx,t("The choice: "+String(n.choice||"")[au](/^The choice:\s*/i,""),158)],[bS,t("Possible ending: "+n.cliffhanger,158)],...i?[[b4,t(i,158)]]:[]]:[[bJ,t(e,158)],[bf,r+", Not written yet."],[bx,"Not written yet. Run Plan Season with no input before play."],...i?[[b4,t(i,158)]]:[]]}(a[cN],i,n[aa],a.currentSituation):[[bJ,"No season planned."],[bf,aI],["Cast",aI],[cv,aI],[a6,aI],[bx,aI],[bS,aI]],o=oe[aL][bb](e=>"Episode"===e[an]),l=o?s.map(([e])=>String(((o[aX]||[])[bb](t=>t[bG]===e)||{})[bm]||""))[bg](bP):null,c=(o?.[aX]||[])[bb](e=>"Rewrite first"===e[bG])
if(i?.[cO]&&c&&c[bm][aO](cC+i[bB]+bV)&&s.splice(7,1,[c[bG],c[bm]]),o?.[aX]?.[aa]===s[aa]&&l===s.map(e=>e[1])[bg](bP)||(Xe.Episode={hidden:!0,lasts:"game",fields:s.map(([e,t])=>({kind:bm,label:e,text:t}))},it="The Episode tracker is rewritten"+(i?" from "+a[aq]+", episode "+i[bB]:": no season is planned")+bH),e&&i&&bd===a[aT]){const e=r(n,i[bB]),t=" Run Plan Season with review true for episode "+i[bB]+". Answer its episode_check from this scene and follow its next_call."
at=String(a[cN]||"")[aO]("Skeleton:")?"The season is rolled but its first question is not answered. Answer it now, in this reply: run Plan Season with no input and do what its result says.":e[aa]?e[aa]+" episodes of the season are not written out. Write them now, in this reply: run Plan Season with no input, then run Plan Season with episodes: the unwritten episodes it asks for, up to 4 in one call."+(!1===i[cO]?"":t):"Episode check."+t}}}Object[b7](Xe)[aa]&&await game.currentState.update({trackers:Xe})
const st=!Je&&je[aD],ot=Qe?ze[aq]+" is still down ("+p(ze.hp)+"/"+p(ze[aw])+" Health)"+(st?bH:Be?": run Rest and Recover with pause "+Be+" next.":": food, water or a healer must reach them."):null,lt=ah===n?me?"Breather after the fight":"Breather":ay===n?"Meal and rest":"Night's rest",ct=[ve?"No pause was given and a fight just ended, so this is a breather.":null,Te[aa]?lt+": "+Te[bg](bD)+bH:null,Ve[aa]?"Camp bond: "+Ve[bg](bD)+bH:Ge,Ne[aa]?"The meal could not be made for "+Ne[bg](a$)+": the shortage stays.":null,ot,re&&re.away[aa]?"Not here, so no "+(ah===n?ah:"rest")+": "+re.away[bg](a$)+bH:null,Me[aa]?"No sheet for "+Me[bg](a$)+": not rested.":null,Fe[aa]?"Scene effects ended for "+Fe[bg](a$)+bH:null,re&&re[bv][aa]?"Ended: "+re[bv][bg](a$)+bH:null,re?re[a4]:null,De[aa]?De[bg](bD)+" can level up: offer Apply level-up after the scene.":null,qe[aa]?qe[aa]+" still to rest.":Je?"Recovery paid. Finish the scene checks.":null,Ye,tt,nt,at,it,st?he[b5]?.[aF]?"After Fight brings everyone back, run Do First for the victors' decision.":A(st):Ze][aj](Boolean),dt=Je||st?null:al===n?he[b5]?.[cg]?.started?"Run World Update with night: true. Follow next_call.":"Run World Update with night: true as your last call.":ot&&Be?"Run Rest and Recover with pause "+Be+bH:null
return!Ne[aa]||dt||Je||ct[aG]("Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock."),{tell_them:ct[bg](bV),next_call:dt,run_again:Je?'Run Rest and Recover again with pause_id: "'+ie+'".':null,pause_id:ie,pause:n,recovered:Te,healed:Oe[aa]?Oe:null,ready_for_level_up:De[aa]?De:null}}})

