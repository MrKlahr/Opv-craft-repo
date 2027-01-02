// $craft {"referenceId":"01a1e335-8ada-782c-b71d-5fa7bd9bf70c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="toLowerCase",ad="operationAvailability",af="$referenceId",ag="includes",ah="breather",ai="character",aj="filter",ak="fileTypeSlug",al="night",am="marks",an="name",ao="replace",ap="isPlayer",aq="dead",ar="captured",au="$name",av="conditions",aw="max_hp",ax="people",ay="test",az="place",aA="meal",aB="temporary_effects",aC="stringify",aD="update",aE="defeat",aF="Fight return",aG="push",aH="max_stamina",aI="None yet.",aJ="scene_state",aK="vital_status",aL="capture",aM="trackers",aN="last_recovery_scene",aO="party",aP="startsWith",aQ="slice",aR="winners",aS="relationships",aT="health_increment",aU="status",aV="medic",aW="entries",aX="fields",aY="Scene cast",aZ="Still down",a$="some",a_=", ",a0="pendingPurpose",a1="file",a2="Rest and Recover with pause ",a3="base_image",a4="Defeat update",a5="time",a6="Incapacitated",a7="If the player does nothing",a8="find",a9="applied",ba="World update",bb="lasting_form",bc="details",bd="npc",bf="active",bg="This episode",bh="join",bi="starting_valor",bj="monster",bk="split",bl="person",bm="fighter",bn="active_form",bo="text",bp="stamina",bq="recovery",br="flaw_files",bs="available",bt="Captors",bu="Character",bv="trackers_ended",bw="Quest log",bx="Next beat",bz="update_key",bA="Rematch",bB="number",bC=".",bD="xp_next_level",bE="; ",bF="Defeat",bG="done",bH="label",bI="New acquaintance",bJ="Question",bK="enemy",bL="Voyage underway",bM="tracker",bN="concat",bO="affection",bP="|",bQ="Player faction",bR="Current season",bS="A sign to show",bT="fight",bU="skill_files",bV=" ",bW="Start a Fight",bX="level",bY="faction",bZ="lines",b$="keys",b_="fast-healing",b0="Day ",b1="Fight Weaken",b2="defense_roll_bonus",b3="played",b4="none written",b5="Last outcome",b6="jobs",b7="Wounded",b8="skill",b9="trim",ca="stamina_increment",cb="exec",cc="floor",cd="Fight Boost",cf="neutralized",cg="Down at sea",ch="this island",ci="Sail voyage",cj="kind",ck="effective_skills",cl="; cleared ",cm="Main quest",cn="fed",co="purpose",cp="Promoted",cq="chosen",cr="touched",cs="Camp bond",cu="resolving",cv="Opponents",cw=":yes",cx="well-fed",cy="prisoners",cz="kill",cA="ally",cB="history",cC="Episode ",cD="$slug",cE="finale:",cF="clock",cG="isSafeInteger",cH="neutral",cI="Reserves",cJ=" lives.",cK="records",cL="$fileTypeSlug",cM="episodes",cN="question",cO="written"
const e="Valor combat",t=[e,"Challenge Meter"],n="Script Memory",a=async(game,e)=>await game.files(n).get(n)||(e?await game.files(n).create({name:n,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),i=(game,e)=>(async(game,e,t)=>{const n=await a(game,!1),i=n&&n[am]&&n[am][t]
return null==i?null:JSON.parse(JSON[aC](i))})(game,0,e),r=(game,e,t)=>async function(game,e,t,n){const i=await a(game,!0),r={...i&&i[am]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await i[aD]({[e]:r})}(game,am,e,t),s=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,o=e=>(e||[]).flatMap(e=>String(e)[bk](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[ay](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),s[ay](e)&&!/^Day \d+: fought /[ay](e)?3:0)}})
function l(e,t){let n=[...e||[],t]
for(;n[aa]>3;){const e=o(n[aQ](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[bo])[bh](bE)
for(;t()[aa]>600&&e[1]?.dated;)e.splice(e.indexOf(e[aj](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aQ](0,600),...n[aQ](2)]}return n}function c(e,t){const n=t[af],a=String(t[cD]||"")[ac](),i=String(t[au]||"")[ac]()
return(e||[]).findIndex(e=>e&&(e[bl]?.[ab]?e[bl][ab]===n:e[bl]?.slug?String(e[bl].slug)[ac]()===a:String(e[an]||"")[ac]()===i))}function d(e,t){const n=t[am]||{},a=t[b6]?.[ba]||n[a4],i=n[ba],r=n["Season finale"],s=n.Politics,[o,l]=String(n["World offer"]||"")[bk](bP),c=[n["Sea offer"]||{turn:0},{turn:n[bF]?.offered||0,key:n[bF]?.key},...Object.values(n["World departures"]||{}),{turn:Number(o),key:"after "+l+" at turn "+o}].sort((e,t)=>t.turn-e.turn)[0],d=a?.key||c.turn&&c.turn>=(i?.turn||0)&&c.key
return(e.card_marks||[])[aj](e=>d&&d!==i?.key&&(e==="wu:"+d+cw||e==="wu:"+d+":no"||e[aP]("off:"+d+":"))||r?.[bz]&&!r[bG]&&(e===cE+r[bz]+cw||e===cE+r[bz]+":no"||e[aP]("off:"+r[bz]+":"))||s?.key&&e[aP]("pol:"+s.key+":"))}async function h(e,{applied:t,pause:n,queue:a,more:i,conditions:r,meal:s,origin:o,rested:l,clearChecks:c,clearMoves:h,me:u,stillDown:f}){const p={applied:t[aQ](0,12),pending:i?n:null,queue:a.map(e=>[e[an],cn===e[cj]||aV===e[cj]?e[cj]:bm===e[cj]]),conditions:r,...i?{origin:o}:{},...a[aa]&&(s.cook||s[aV]||s[bG][aa]||s.got)?{cook:s.cook,medic:s[aV],done:s[bG],got:s.got}:{}},m={jobs:{...e[b6],Recovery:p}}
c&&delete m[b6].Checks,h&&e[bT]?.moves&&(m[bT]={...e[bT]},delete m[bT].moves)
const g=e[am]?.[aY]
if(i&&g?.[bq]?.paid?.t===o.turn){const t={...g[bq],paid:{...g[bq].paid,meal:n[0]}}
m[am]={...e[am],"Scene cast":{...g,recovery:t}}}else if(!i&&g?.[bq]){const{recovery:t,...n}=g
m[am]={...e[am],"Scene cast":n}}if(!i&&o.event?.who?.[aa]){const t=I(e[am]?.["Scene end"],{...o.event,t:o.turn})
m[am]={...m[am]||e[am],"Scene end":t}}if(l[aa]&&e[am]?.[b7]){const t={...e[am][b7]}
for(const e of l)e[af] in t&&(e.hp>=e[aw]&&e[bp]>=e[aH]?delete t[e[af]]:t[e[af]]=o[cF]||null)
m[am]={...m[am]||e[am],Wounded:t}}if(i||!f&&!e[am]?.[aZ]||(m[am]={...m[am]||e[am],"Still down":a2+f},f||delete m[am][aZ]),o.battle&&!i){const t=o[aE]
m[am]={...m[am]||e[am]}
const{rematch:n}=o.battle,a=n?.at||o.battle.at
if(a&&n){const e={...m[am][bA]}
for(const[t,i]of Object[aW](e))e[t]=i[aj](e=>N(e[a5],n[a5])&&!n.rows[a$](n=>e.id===n.id&&(!n.token||t===a&&e.token===n.token))),e[t][aa]||delete e[t]
n.rows[aa]&&(e[a]=[...e[a]||[],...n.rows]),Object[b$](e)[aa]?m[am][bA]=e:delete m[am][bA]}const i=e[am]?.[bF]
if(i?.ready||delete m[am][bF],t?.[aO][aa]&&t[aR][aa]){i?.ready&&!i.gone&&null!=i.offered&&i.key==="defeat:"+i.id&&!m[am][a4]&&d(u?.[aJ]||{},e)[ag]("wu:"+i.key+cw)&&(m[am][a4]={key:i.key,place:i[az]}),m[am][bF]=t
const n=e[b6]?.[aF]
n?.back&&n.back===t.at&&n.at===o.battle.at&&(m[b6][aF]={...n,lost:!0})}}await e[aD](m)}const u=(e,t)=>(e[bU]||[])[a$](e=>e&&e.key===t)||(e[ck]||e.skills||[])[a$](e=>e&&e[b8]&&(e[b8].slug===t||e[b8][cD]===t)),f=/parched|thirst|dehydrated|no water/i,p=e=>{const t=Number(String(e??"")[bk]("/")[0][b9]())
return Number.isFinite(t)?t:0},m=e=>e[a$](e=>/hungry|no food|^starving$/i[ay](e))
function g(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,d=3===t&&r.cook&&!i&&!a,h=p(e.hp),u=p(e[aw]),f=p(e[bp]),m=p(e[aH]),g=p(e[aT]),y=p(e[ca])
let w=h,k=f,b=""
const v=e=>{b=b?b+bE+e:e}
if(i)b="thirst: rest restores nothing"
else if(4===t)w=a?h:u,k=a?s(m,f+l((m-f)/2)):m,a&&(b="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*g,c=a?l(e*y/2):e*y
w=s(u,h+i+(r[aV]&&!a&&e?g:0)),r[aV]&&!a&&e&&(b="treated by "+r[aV]+" (Field Medic): +1 Health Increment"),k=s(m,f+c),a&&(b="hungry: no Health, half Stamina"),n>0&&v("already recovered this scene")}if(d&&(k=m,v("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[ck]||e.skills||[])[a$](e=>e&&e[b8]&&(b_===e[b8].slug||b_===e[b8][cD]||/^fast healing$/i[ay](String(e[b8][an]||e[b8][au]||""))))&&w<u){const e=l(1.5*g)
w=s(u,w+e),v("Fast Healing +"+e+" Health")}if(w>h&&(e[br]||[])[a$](e=>e&&"slow-healing"===e.key)){const e=c((w-h)/2)
v("Slow Healing: half the Health back (+"+e+", not +"+(w-h)+")"),w=h+e}return{hp0:h,st0:f,maxSt:m,newHp:w,newSt:k,note:b,fed:d}}const y=e=>({key:cx,kind:"other",source:"Hearty Cooking ("+e+")",expires:"the next rest",stat_adjustments:[{stat:bi,amount:1}]})
function w(e){const t=e?.[bH]??e,n="string"==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cb](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ac]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return r=i,Number[cG](r)&&r>=0?i:null
var r}function k(e){const t=e%1440,n=Math[cc](t/60)
return b0+Math[cc](e/1440)+a_+(n%12||12)+":"+String(t%60).padStart(2,"0")+bV+(n<12?"am":"pm")}function b(e,t){const n=String(e||""),a=/\bday\s+(\d+)/i[cb](n),i=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[cb](n)
if(!a||!i||!t)return null
const r=60*(i[3]?Number(i[1])%12+(/pm/i[ay](i[3])?12:0):Number(i[1]))+Number(i[2])+60*t,s=Number(a[1])+Math[cc](r/1440),o=r%1440,l=Math[cc](o/60)
return b0+s+a_+((l+11)%12+1)+":"+String(o%60).padStart(2,"0")+bV+(l<12?"am":"pm")}const v=e=>/\b(?:[5-9]|1[01]):\d\d am$/[ay](String(e||""))
function _(e){const t=e[az],n=t&&(t[a1]&&(t[a1][ab]||t[a1].slug)||t[an])||"here"
return String(n)[ac]()[aQ](0,90)}async function S(game,e){const t={}
return e[bn]&&e[bb]&&e[bn]!==e[bb]?(t[bn]=e[bb],e[a3]&&e[a3].url&&(t.image=e[a3],t[a3]={}),t):t}async function x(e,t){const n={}
for(const e of[a3,"image"])e in t&&(n[e]=t[e],delete t[e])
if(await e[aD](t),Object[b$](n)[aa])try{await e[aD](n)}catch(e){if(e&&"WAITING_FOR_PLAYER"===e.code)throw e}}function $(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function I(e,t){return e?e.next?{...e,next:I(e.next,t)}:e[az]&&t[az]&&e[az][an]!==t[az][an]?{...e,next:t}:{...$(e,t),t:e.t,ok:e.ok||t.ok}:t}const j=e=>{const t=e&&e[bc]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cb](n??"")
return bB==typeof n?n:a?+a[1]:null},C=e=>/\b(down|out cold|unconscious|knocked out|collapsed|incapacitated|defeated|beaten)\b/i[ay](e.out||"")&&!(e=>/\b(dead|died|dies|killed|slain|captur\w*|captive|custody|prison\w*|imprisoned|jail\w*|arrested|tied|bound|chain\w*|shackle\w*|\w*cuffed|locked|sealed|brig|cell|caged?|fled|escaped|gone|left(?= the| with| for| town|$))\b/i[ay](e.out||""))(e)
function R(e,t){const n=t?.[bc],a=n?.leader,i={}
if(a>0&&"flunky"===e?.npc_type){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[a1]&&e&&(n?.[cd]||n?.[b1])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bk](a_))if(t){const[e,n]=t[bk](bV)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bU]=t("Fight skills",e[bU]),i[br]=t("Fight flaws",e[br]),i.defense=n["Fight Defense"]??e.defense,i.resistance=n["Fight Resistance"]??e.resistance,i.move=n["Fight Move"]??e.move,i[b2]=(e[b2]||0)+(n["Fight Defense rolls"]||0)}return Object[b$](i)[aa]?Object.create(e,Object.fromEntries(Object[aW](i).map(([e,t])=>[e,{value:t}]))):e}const T=e=>e&&!e[ap]&&bK===e.side&&!e.out&&(j(e)??1)>0,N=(e,t)=>null!=e&&null!=t&&Math[cc](e/1440)===Math[cc](t/1440),O=e=>e&&!e[ap]&&bK===e.side&&(!e.out||C(e)),P=e=>e&&!e[a1]&&e.of?.[ab]&&e.of[ab]+bP+e[an][ac]()[ao](/ \d+$/,"")
function D(e){const t=new Set(e[aW].map(e=>e[an][ac]())),n=new Set(e[aW].map(e=>P(e[bl]))[aj](Boolean))
return e=>t.has(e[an][ac]())||n.has(P(e))}function F(e,t){const n=t[b6]?.[aF]
return n?.back&&n.at&&n.at===e[az]?.[a1]?.[ab]?n:null}const M=e=>aq===e[ad]||aq===e[aK]||e[aw]>0&&e.hp<=-e[aw]
function A(e){return"The victors decide by motive and opportunity. Pick one of "+e[aR].map(e=>e[an])[bh](a_)+". Run World Update with defeat_id "+JSON[aC](e.id)+", victor their full name and defeat kill, capture or leave. Keep that decision with the victors."}async function W(game,e,t,n,a){const s=n[af]
if(ar===n[ad]){const e=t[ax][a8](e=>e[a1]?.[ab]===s)
if(!e||bK===e.side||e.out&&"down"!==e.out||a&&!a(s))return
if(!a&&/ in custody\.?$| in custody here\.$/[ay](t[co]||"")){const e=await i(game,bF)
if(aL===e?.result&&!e[aR]?.[a$](e=>e.id===s)&&(e.at?e.at===t[az]?.[a1]?.[ab]:e[az]===(t[az]?.[an]||"")))return}await n[aD]({operationAvailability:bs})}if(!e[am]?.[bt]||!(s in e[am][bt]))return
const{[s]:o,...l}=await i(game,bt)||{},c=o&&await game.files("Faction").get(o),d=c?.[cy]||[],h=d[aj](e=>e.slug!==n[cD])
h[aa]<d[aa]&&await c[aD]({prisoners:h}),await r(game,bt,Object[b$](l)[aa]?l:null)}const L={character:"Character",npc:"NPC",monster:"Monster"},E=(e,t)=>t&&t[af]===e.id&&!M(t)&&![ar,cf][ag](t[ad])&&!(ai===e.type&&t.hp<=0),H=e=>e?.hp<=0&&!M(e)&&ar!==e[ad],q="zero one two three four five six seven eight nine ten eleven twelve".split(" "),J=(()=>{const e="(?: (?:will|am going to|are going to|want to|would like to|decide to|just|now|then|all|both|finally))*",t="(?!(?:until|till|til|for|in|hours?|minutes?|days?|few|while|moment|bit|morning|evening|night|then|and)\\b)\\w+",n="(?: (?:here|there|together|soundly|well|now))?(?: (?:at|in|on|aboard|under|by) (?:the|our|my|a) "+t+"(?: "+t+"){0,2})?(?: (?:here|together|tonight))?",a="(?:(?:for )?(\\w+) hours?|((?:until|till|til) (?:the )?(?:next )?(?:morning|dawn|daybreak|sunrise|sunup)|(?:until|till|til) tomorrow(?: morning)?|(?:(?:for|through) )?the (?:whole )?night|all night|overnight))"
return[RegExp("^(?:(?:ooc|and|then|so|now|tonight|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)"+e+"(?: (?:go|head|walk|return|get|climb|lie|crawl|sit|flop|drop|sink|slump|collapse|curl|settle|stretch|eat|lock|close|check|find|say)(?: "+t+"){0,6} (?:and then|and|then)(?: (?:i|we))?"+e+")? (go to sleep|go to bed|(?:am|are) going to bed|fall asleep|fall into bed|get some sleep|sleep|make camp|spend the night|get some rest|take a (?:short |quick )?(?:rest|nap|break)|rest)"+n+"(?: "+a+")?$"),RegExp("^(?:(sleep|rest)"+n+" )?"+a+"$")]})(),[U,B,z,Q]=(()=>{const e=" (?:at|in|on|aboard|by|near) (?:(?:the|our|my|a) )?(?!(?:the|our|my|a|for|and|then|guard|watch|alert|contact|touch|hiding|disguise|jail|prison|character|position|line|course|trouble)\\b)\\w+(?: (?!(?:for|and|then|at|in|on|by|near)\\b)\\w+)?"
return[RegExp("^(?:(?:ooc|yes|yeah|and|then|so|now|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)(?: (?:will|just|all|both|are|am|are going to|am going to))*((?: (?:go to sleep|make camp|set up camp|camp out|take a (?:rest|break)|get some (?:rest|sleep)|(?:sleep|rest|camp|stay|relax)(?:ing)?|recover|eat|drink|fish|swim|train|play|and|then|here|there|together)|"+e+"){1,12})(?: for)?(?: the next)? (\\w+) (?:whole |full |more )?(days?|weeks?)(?: (?:here|there|together))?(?:"+e+")?(?: until the morning(?: of day \\d+)?)?$"),RegExp("^(?:(?:ooc|yes|yeah|ok|okay) )*(?:(?:rest|sleep|stay|camp)(?: (?:here|there))?(?:"+e+")? )?(?:for )?(\\w+) (days?|weeks?)$"),RegExp("^(?:(?:i tell \\w+ )?(?!(?:no|nobody|never|none|if|when|until|unless|but|not|or)\\b)(?:the (?:whole )?crew|\\w+) )?(?:(?:all|just|both) )?(?:eat|sleep|fish|swim|train|play|cook|drink|relax|camp|rest|recover|sing|dance|laugh|make camp|keep watch|keeps watch|keeps? an eye|watch(?:es)? the \\w+)(?:s|es)?(?: (?:well|together|here|there|a lot))?(?:(?:"+e+"| with \\w+)){0,3}$"),RegExp(e,"g")]})(),V=/ (?:until|till|til) (?:the )?(?:dusk|dark|evening|nightfall|sunset)\b/,G=e=>e[ao](V,"")[bk](/,|\band\b/).every(e=>/^(?:(?:i|we|i'll|we'll|let's) )?(?:chat|(?:talk|speak)(?: to)?|sit|eat|drink|walk|stroll|play|sing|dance|read|write|cook|fish|swim|train|relax|thank|tidy|clean|wash)\b(?: [\w'-]+){0,8}$/[ay](e[ao](/[.!\s]+$/,"")[b9]())&&!/\b(?:if|when|while|unless|not?|never|until|till|til|to|minutes?|hours?|days?|nights?|weeks?|months?|noon|midnight|sleep|rest|bed|camp)\b|n't\b/[ay](e[ao](/\b(talk|speak) to\b/,"$1"))),K=/^\W*(?:(?:so|now|ok|okay)\W+)*(?:let's|i'll|i'm going to) (?!take)/
export default defineScript({description:"Rests the Party and allies here: heals by the pause (breather +1 increment, meal +3, night to full), resets Valor, ends scene effects, forms and the fight and Challenge trackers, applies Hungry and Parched, says who can level up. Give hours (6+ a night, less a meal), or pause breather after a chase, a Challenge or break_off. It moves the scene's time itself. On run_again pass only pause_id.",beforeNarrationTrigger:"A chase, a Challenge or a broken-off fight ends, or the party rests, sleeps, eats, gets medical care or feasts.",input:{loss:{type:"string",optional:true,description:"Leave out. Fight sends its ID on a loss."},by:{type:"string",optional:true,description:"Leave out. Only Fight and World Update send this."},defeat_id:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},spent_ms:{type:"number",optional:true,description:"Leave out. Only World Update sends this."},defeat:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},victor:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},pause:{type:"string",enum:["breather","meal","night"],optional:true,description:"breather: after a chase, Challenge or break_off. meal: medical care. night: banquet. Leave out when hours is given."},pause_id:{type:"string",optional:true,description:"Only the one a script gave you: on run_again, or with Fight's call for a breather. Else leave it out."},recovery_scene:{type:"string",optional:true,description:"Leave out. Only when a meal follows a breather in one scene: the same ID for both."},hours:{type:"integer",optional:true,minimum:1,maximum:168,description:"How long the rest lasted. Three days: 72. The script moves the time. A night with no hours ends in the morning."},who:{type:"array",items:{type:"string"},optional:true,description:"Who rests, by name. Default: the Party and allies with a sheet here; a breather skips Party members elsewhere."},clear_conditions:{type:"array",items:{type:"string"},optional:true,description:"Scene-length conditions to clear, e.g. Held, Aflame."},mid_conflict:{type:"boolean",default:false,description:"true when the conflict continues after this pause (a chase into a boarding fight): no recovery is given."}},async run({pause:n,pause_id:s,recovery_scene:o,hours:I,who:P,clear_conditions:X,mid_conflict:Y,loss:Z,by:ee,defeat_id:te,defeat:ne,victor:ae,spent_ms:ie},{game}){const re=Date.now()-(ie||0)
let se=null,oe=null,le=null,ce={cook:null,medic:null,done:[]}
if(Y)return{tell_them:"No recovery: the conflict continues after this pause.",next_call:null,run_again:null}
s&&(s=function(e){const t=String(e||"")[b9]()[ao](/\|/g,"-")
if(t[aa]<=50)return t
let n=2166136261
for(let e=0;e<t[aa];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return t[aQ](0,42).trimEnd()+"-"+(n>>>0).toString(36)}(s)),o&&(o=String(o)[ao](/\|/g,"-")[b9]()[aQ](0,35))
const de=await game.currentState.get()
let he,ue,fe=de[a5],pe=await a(game,!0)
if("rematch"===ee)return async function(game,e,n){const a=[0,1,0,0],i={...n[am]},r={...i[bA]},s=e[az]?.[a1]?.[ab],o=r[s],l=w(e[a5])
if(!o||null==l||e[aM][a$](e=>t[ag](e[an]))||n[b6]?.Recovery?.pending||n[b6]?.[bW]||n[b6]?.[ba]||i[aY]?.[bq]?.hold||n[bT]?.now?.close)return{spent:a}
const c=[],d={},h={...i[b7]},u=new Map,p=new Set
for(const t of o){if(!N(l,t[a5]))continue
if(l-t[a5]<120){c[aG](t)
continue}const n=t.token,r=e[ax][a8](e=>n?e[an]===n:e[a1]?.[ab]===t.id)
if(!r||cH===r.side){c[aG](t)
continue}if(!O(r))continue
if(n){if(r[a1]||bj!==r.of?.[ak]||r.of[ab]!==t.id||i[cp]?.[n]||r[bc]?.["Wounded at"]!==k(t[a5])||j(r)!==t.hp||(r[bc][bp]??null)!==t.st)continue}else if(ai!==r[a1][ak]||w(h[t.id])!==t[a5]||p.has(t.id))continue
if(!u.has(t.id)){if(u.size>=12){c[aG](t)
continue}u.set(t.id,await game.files(n?"Monster":bu).get(t.id)),a[1]++}const o=u.get(t.id)
if(!o||o[af]!==t.id)continue
const y=n?R(o,r):o,b=n?t.hp:y.hp,v=n?t.st:y[bp]
if(!(y[aw]>0)||null==b||b<=-y[aw]||r.out&&b>0||!n&&(M(y)||!["alive","dying"][ag](y[aK])||![bs,"deployed","seconded"][ag](y[ad]||bs)))continue
const _=n?String(r[bc][av]||"")[bk](","):y[av]||[],S=n?{hp:b,stamina:v,max_hp:y[aw],max_stamina:y[aH],health_increment:y[aT],stamina_increment:y[ca],flaw_files:y[br]}:y,{hp0:x,st0:$,newHp:I,newSt:T}=g(S,2,1,m(_),_[a$](e=>f[ay](e)),{}),P={}
if(I>x&&(P.hp=I),null!=v&&T>$&&(P[bp]=T),n){if(d[n]={details:{...P,"Wounded at":null}},x<=0&&P.hp>0)for(const[e,a]of Object[aW](i[cI]||{})){const r=a.wounded[a8](e=>e.at===s&&e.id===t.id&&e.token===n&&w(e[a5])===t[a5])
if(r){i[cI]={...i[cI],[e]:{...a,ready:a.ready+1,wounded:a.wounded[aj](e=>e!==r)}}
break}}}else p.add(t.id),Object[b$](P)[aa]&&(await y[aD](P),a[3]++),y.hp>=y[aw]&&y[bp]>=y[aH]?delete h[t.id]:h[t.id]=e[a5]
C(r)&&x<=0&&P.hp>0&&((d[r[an]]||={}).out=null)}return Object[b$](d)[aa]&&(await game.currentState.update({people:d}),a[0]++),c[aa]!==o[aa]&&(c[aa]?r[s]=c:delete r[s],Object[b$](r)[aa]?i[bA]=r:delete i[bA],i[b7]=h,await n[aD]({marks:i}),a[3]++),{spent:a}}(game,de,pe)
if(ee||te||ne||ae)return async function(game,e,n,{by:a,defeat_id:i,defeat:r,victor:s},o){const l=JSON.parse(JSON[aC](e[am]?.[bF]||null)),c={},d=async e=>e.ready&&!l[aq]&&aL!==e.result&&H(await game.playerCharacter())&&"Rest and Recover with pause meal",h=async t=>e[aD]({marks:{...e[am],...await d(t)&&{"Still down":await d(t)},...Object[b$](c)[aa]&&{Captors:{...e[am][bt],...c}},Defeat:t}}),u=e=>({tell_them:e,next_call:null,run_again:null})
if(aE!==a||!i||l?.id!==i||![cz,aL,"leave"][ag](r))return u("No matching defeat. Run Do First.")
if(l.ready)return u("The victors' decision already stands. Run Do First.")
const f=e[b6]||{},p=e[bT]?.now
if(f.Recovery?.pending||f[bW]||[aF,"Fight spot"][a$](e=>game.currentTurn-f[e]?.n<=2)||p?.on||p?.close||p?.start||p?.next||n[aM][a$](e=>t[ag](e[an])))return u("Finish the current conflict and its recovery first. Run Do First.")
if(l[cq]&&(r!==l[cq]||s&&s!==l.victor&&n[ax][a$](e=>e[an]===s)))return u("Finish the saved decision first. Run Do First.")
const m=async()=>{const e={...l,gone:!0,ready:!0,result:l[cr]?l[cq]:"leave"}
await h(e)
const t=await d(e)
return{...u("The opportunity has passed. "+(t?"Someone here tends the beaten: run "+t+", then continue the present scene.":"Continue the present scene.")),...t&&{next_call:"Run "+t+bC},ready:!0,result:e.result,gone:!0,dead:!!l[aq]}}
if(JSON[aC](n[a5]||null)!==JSON[aC](l[cF]))return m()
if(l.at?l.at!==n[az]?.[a1]?.[ab]:l[az]!==(n[az]?.[an]||""))return m()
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
if(_++,!t||aq===t.out||ar===t.out||bK===t.side||e.player!==!!t[ap])continue
const n=await game.files("Character").get(e.id)
if(!(!n||n[af]!==e.id||M(n)||ar===n[ad]||n.hp>e.after||n[aJ]?.[aN]!==e.rest)){if((l[cr]||=[])[aG](t[an]),aL===r)await n[aD]({operationAvailability:ar}),S[t[an]]={out:ar},x[aG](n[cD]),c[n[af]]=b[bY]?.[ab]||null,l[bZ][aG](t[an]+" is in custody.")
else if(cz===r)if(e.hp<0&&e.hp>-e.max&&b[bX]&&e[bX]&&!e.rising){const a=n.kit_files?.[a$](e=>e?.keywords?.[ag]("revive-revive-fruit")),i=await scripts.fightRoster({by:"f5x",fate:{name:t[an],attacker:v,after:e.hp,max:e.max,safe:b[bX]-e[bX]>=5,...a?{}:{sheet:n[au]}}})
if(i[aq]&&a){l[bZ][aG]("Apply the Revive-Revive Fruit's one return and any costs for "+t[an]+" before ruling on final death. Check whether it was already spent.")
continue}if(l[bZ][aG](t[an]+(i[aq]?" dies.":cJ)),i[bo][aP]("Deathblow")&&(l.rolls||=[])[aG](i[bo]),i[aq]){await n[aD]({hp:-n[aw],operationAvailability:aq}),S[t[an]]={out:aq},t[ap]&&(l[aq]=!0),n.kit_files?.[a$](e=>e?.keywords?.[ag]("devil-fruit"))&&l[bZ][aG]("Run Loot with source freed, owner "+n[au]+" and key "+JSON[aC](n[au]+" dies")+bC)
continue}}else l[bZ][aG](t[an]+cJ)
n.hp<=0?(l.down||=[])[aG](t[an]):aL!==r&&C(t)&&(S[t[an]]={out:null})}}if(x[aa]&&b[bY]?.[ab]){const e=await game.files("Faction").get(b[bY])
if(e?.[af]===b[bY][ab]){const t=[...e[cy]||[]]
for(const e of x)e&&!t[a$](t=>t.slug===e)&&t[aG]({slug:e,held_at:n[az]?.[an]||"At the scene",taken_turn:game.currentTurn})
t[aa]!==(e[cy]||[])[aa]&&await e[aD]({prisoners:t})}}if(l.next<l[aO][aa])return Object[b$](S)[aa]&&await game.currentState.update({people:S}),l[a0]=n[co]||"",await h(l),{tell_them:"The decision is still being applied. Wait to tell it.",run_again:"Run World Update."}
if(!l[cr])return m()
for(const e of y)S[g(e)[an]]={side:cH}
const $=v+" holds "+l[cr][bh](a_)+" in custody here."
return I(aL===r?$[aa]<=300?$:v+" holds the prisoners here in custody.":cz===r?"After the defeat, "+v+" tried to finish off the fallen. The fighting has stopped.":v+" leaves the beaten crew where they fell. The fight is over.",S)
async function I(e,t){return await game.currentState.update({purpose:e,...t&&{people:t}}),delete l[a0],await h({...l,ready:!0,result:r}),{tell_them:e+(l[bZ][aa]?bV+l[bZ][bh](bV):"")+(l.rolls?.[aa]?" Table talk only. "+l.rolls[bh](bV):"")+" Open the changed scene here. Describe the aftermath from outside the fallen party."+(l.down?.[aa]?" Still down — "+l.down[bh](a_)+". After the optional card, show how help could reach them. Wait for safe care before any further rest.":""),ready:!0,result:r,dead:!!l[aq]}}}(game,pe,de,{by:ee,defeat_id:te,defeat:ne,victor:ae},re)
const me=pe[b6]?.Recovery||{applied:[],pending:null,queue:[],conditions:[]},ge=me.pending
let ye=_(de)+"@"+(de[a5]?.[bH]||de[a5]||"")
const we=de[aM][a8](e=>t[ag](e[an])),ke=we&&we[aX][a8](e=>"Fight ID"===e[bH]),be=(await game.messages()).at(-1),ve="player"===be?.role&&be.turn>=game.currentTurn-1?be:null
let _e=!1
const Se=!(n||I||s||Z||(P||X||[])[aa]),xe=Se&&!ge&&!we&&/pause (meal|night)$/[cb](pe[am]?.[aZ]||"")
if(xe&&H(await game.playerCharacter()))n=xe[1]
else if(!ge&&!we&&ve&&(Se||I||al===n||aA===n)){const e=me[a9][a8](e=>e.said===ve.turn),t=Se&&await async function(e,t,n){const a=e[ax][a8](e=>e[ap]),i=String(t?.[bo]||"")[ac]()[ao](/[‘’]/g,"'"),r=w(e[a5])
if(!a||![a[an],a[a1]?.[an]][ag](t?.[ai])||t.truncated||/\bwake\b/[ay](i))return null
let s=!1,o=!1,l=!1,c=!1,d=!1
const h=new Set,u=/^\s*["“]([^"“”]*)["”]\s*$/[cb](i)?.[1],f=(u??i[ao](/["“][^"”]*["”]/g,bC))[bk](/(?<=[!?;\n]|\.(?!\d))/),p=e=>e[ao](/let's/g,"let us")[ao](/'ll\b/g," will")[ao](/\bi'm\b/g,"i am")[ao](/\bwe're\b/g,"we are")[ao](/[^a-z0-9'-]+/g,bV)[b9](),m=!n&&function(e,t,n){const a=e[bk](/(?<=[!?;\n]|\.(?!\d))/)[aj](t)
let i=0
const r=(e,t)=>(+e||(/^an?$/[ay](e)?1:q.indexOf(e)))*(/^week/[ay](t)?7:1)
for(const e of a){if(/\?/[ay](e))return null
const s=t(e),o=U[cb](s),l=!o&&!n&&1===a[aa]&&B[cb](s)
if(o||l){if(i||o&&(!/\b(?:sleep|rest|camp|recover|relax|stay)(?:ing)?\b/[ay](o[1][ao](Q,""))||n&&!K[ay](e)))return null
if(i=o?r(o[2],o[3]):r(l[1],l[2]),!(i>0&&i<=7))return null}else{if(i&&/^(?:then|after that|afterwards)\b/[ay](s)&&!/\b(?:days?|nights?|weeks?|hours?|minutes?|morning|noon|midday|evening|midnight|tonight|tomorrow|dawn|dusk|sunrise|sunset|clock|[ap]m|now|again|maybe|if|until|till|before|but|instead|actually|rest|sleep|not?)\b|n't\b/[ay](s))continue
if(!/^(?:i (?:say|grin|smile|nod|laugh)|good ?night|yes|yeah|ok|okay|(?:i am|we are)(?: all)?(?: so| very)? (?:tired|exhausted|hurt|wounded))$/[ay](s)&&!e[bk](/,|\band\b/).map(t)[aj](Boolean).every(e=>z[ay](e)))return null}}return i?{pause:al,hours:24*i}:null}(u??i[ao](/["“][^"”]*["”]/g,e=>/\?|\b(?:no|not|wait|but|first|then we leave)\b|n't\b/[ay](e)?" x?.":bC),p,null!=u)
if(m)return m
for(let e of f){if(null==u){const t=/^(.+?),? (?:and )?then (?:(?:i|we) )?(.+)$/s[cb](e[b9]()),n=t&&G(t[1])&&J[0][ay](p("i "+t[2]))
if(V[ay](n?t[1]:e)&&(n||G(e))&&(d=!0),n)e="i "+t[2]
else{if(d&&G(e)){l=!0
continue}if(d&&!s&&p(e)&&!J[0][ay](p(e)))return null}}const t=p(e),n=!/\?/[ay](e)&&(null==u?J[0][cb](t)||J[1][cb](t):K[ay](e)&&J[0][cb](t))
if((n||s)&&/\b(?:in the|next) morning\b|\btomorrow\b/[ay](t)&&(c=!0),n)l=!1
else if(t&&!/^(?:good ?night|sleep well|sweet dreams|(?:then )?in the morning|(?:the )?next morning|tomorrow)\b/[ay](t)){if(/\?|\b(?:hours?|minutes?|noon|midnight|until|till|sleep|rest|bed|camp)\b/[ay](t+e[aQ](-1)))return null
l=!0}if(!n)continue
const[,a,i,r]=n,f=i&&(+i||(/^an?$/[ay](i)?1:q.indexOf(i)))
if(i&&!(f>0&&f<=48))return null
if(f)h.add(f)
else if(r||!/^rest$|some rest|take a/[ay](a))s=!0
else{if(!/take a/[ay](a))return null
o=!0}}const[g=(s?0:o?1:-1)]=h
return l||g<0||d&&(g||r%1440<300)||h.size>1||g&&g<6&&s?null:{pause:g&&g<6?aA:al,...(g||!g&&null!=r&&r%1440>=300&&r%1440<720&&!c&&!d)&&{hours:g||8}}}(de,ve,!!pe[am]?.[bL])
if(e&&(Se||e.heard)&&(al!==t?.pause||!e.note[aP]("meal:")||e.heard))return{duplicate:!0,pause_id:e[bo],tell_them:"The rest the player asked for is already given. Continue the scene.",next_call:null,run_again:null}
t&&(({pause:n,hours:I}=t),_e=!0)}let $e=!1
n||!I||ge||(n=I>=6?al:aA),n||!we||ge||(n=ah,$e=!0)
const Ie=!n&&!ge&&!s&&pe[bT]?.now?.over
Ie?.b&&Number(game.currentTurn||0)-Ie.t<=2&&!me[a9][a$](e=>e[bo]===Ie.b)&&(n=ah,s=Ie.b)
const je=s?String(s)[b9]():null
oe=je||(ke&&ah===n?ke[bo]+"-rest":null)
const Ce=!we&&!/-rest$/[ay](oe||"")&&pe[am]?.[aY]?.[bq]?.paid,Re=Ce&&(ge?ge[0]===Ce[aA]:Ce.t===Number(game.currentTurn||0)),Te=Ce&&!s&&de[a5]&&Ce[a5]===de[a5]
if((Re||Te)&&!ge&&!I&&(!n||ah===n))return{duplicate:!0,tell_them:"This scene's recovery was already recorded. Health and Stamina stay as they are.",next_call:null,run_again:null}
if(!ge||oe&&ge[0]!==oe){const e=(e,t)=>e.note===t+":"+ye||ah===t&&!!de[a5]&&/-rest$/[ay](e[bo])&&/^breather:/[ay](e.note)&&e.note.endsWith("@"+de[a5]),t=me[a9][a8](t=>oe?t[bo]===oe:!we&&e(t,n))
if(t){const e=w(de[a5])
if(t===me[a9][0]&&Number[cG](t.untimed)&&t.untimed<game.currentTurn&&aA===n&&!ge&&!we&&!s&&I>0&&I<6&&null!=e&&N(e,e+60*I)){const n=k(e+60*I),a={text:t[bo],note:"meal:"+_(de)+"@"+n,state:bG,...ve&&{said:ve.turn,..._e&&{heard:_e}}}
return await game.currentState.update({time:n}),await pe[aD]({jobs:{...pe[b6],Recovery:{...me,applied:[a,...me[a9][aQ](1)]}}}),{duplicate:!0,pause_id:t[bo],tell_them:"The meal already applied. Only the time changed to "+n+bC,next_call:null,run_again:null}}const a=a2,i={breather:aA,meal:al}[n]
if(pe[am]?.[aZ]===a+n){const{"Still down":e,...r}=pe[am]
if(await pe[aD]({marks:i?{...r,"Still down":a+i}:r}),i)return{duplicate:!0,pause_id:t[bo],tell_them:"This "+n+" was already taken here. Still down: run "+a+i+bC,next_call:"Run "+a+i+bC,run_again:null}}return{duplicate:!0,pause_id:t[bo],tell_them:"This pause already applied. Recovery and Time stay as they are. Continue the scene.",next_call:null,run_again:null}}if(ge)throw new Error('Another rest is still being applied. Run Rest and Recover again with pause_id: "'+ge[0]+'". Then run this one.')
if(!n&&me[a9][a$](t=>e(t,ah)))return{duplicate:!0,tell_them:"The short rest here is already given (Fight gives it when it closes a fight). Go on with the scene. Give hours only when the crew really rests.",next_call:null,run_again:null}
if(!n)throw new Error('Say how long the rest is. Run Rest and Recover again with hours: <whole hours> (6 or more is a night, three days are 72). If the player gave no length, ask them: hours, days, or until morning. After a chase, a Challenge or a fight ended with break_off, run it with pause: "breather" and no hours. When Fight closed the fight, the crew has already rested.')
oe=oe||"rest-"+game.currentTurn+"-"+n,ah===n&&!I&&de[ax][a$](e=>e[ap]&&e.out&&aq!==e.out)&&(I=1)}else[oe,n,I,o]=ge,se=me.queue.map(([e,t])=>({name:e,kind:cn===t||aV===t?t:t?bm:aO,key:oe})),ce={cook:me.cook||null,medic:me[aV]||null,done:(me[bG]||[])[aQ](),got:me.got},X=me[av]
if(!se){const r=I||(al===n?8:0),s=al!==n||I?b(de[a5],r):function(e){const t=b(e,8),n=/\bday\s+(\d+)\D+(\d{1,2}):\d{2}\s*(am|pm)?/i[cb](String(e||""))
return t&&n&&!v(t)?(n[3]?Number(n[2])%12+(/pm/i[ay](n[3])?12:0):Number(n[2]))<6?t:b0+(Number(n[1])+1)+", 7:00 am":t}(de[a5])
s&&(fe=s)
const o=r?s?"Time: "+s+(s===b(de[a5],r)?" ("+r+" hours later).":" (the next morning)."):"Move the time "+r+" hours on.":null
let l=P&&P[aa]?P[aQ]():[]
const c=[],d=de[ax]||[],h=ah===n&&d[aa],u=(de[aM][a8](e=>"Party"===e[an])?.[aX]||[])[aj](e=>cK===e[cj]&&bQ!==e[bH]).flatMap(e=>(e[aW]||[]).map(e=>e.ref))[aj](e=>e?.[an]),f=e=>String(e)[b9]()[ac](),p=new Set(h?u[aj](e=>!d[a$](t=>e[ab]?t[a1]?.[ab]===e[ab]:f(t[an])===f(e[an]))).map(e=>f(e[an])):[]),m=e=>p.has(f(e[an]))||Z&&e[a1]?.[an]?e[a1]?.[an]:e[an]
if(l[aa]){if(c[aG](...l[aj](e=>p.has(f(e)))),l=l[aj](e=>!p.has(f(e))),!l[aa])return{tell_them:"Not here, so no breather: "+c[bh](a_)+bC,next_call:null,run_again:null}}else{const t=e=>l[a$](t=>f(t)===f(e)),a=e=>{!e||p.has(f(e))||t(e)||l[aG](e)}
for(const e of d)e[ap]&&a(m(e))
for(const e of u){const n=e[an]
t(n)||c[ag](n)||(p.has(f(n))?c[aG](n):l[aG](n))}const i=ah===n&&we?.[an]===e&&we[aX][a8](e=>"order"===e[cj])?.[aW]
for(const e of d){if(i?.[aa]&&!i[a$](t=>t[an]===e[an]))continue
const t=e[a1]&&(e[a1][ak]||e[a1][cL])
cA!==e.side||e.of||!e[a1]||t&&ai!==t||a(m(e))}}if(!l[aa])throw new Error("Nobody to rest: no Party tracker and no names. Run Rest and Recover again with pause: "+n+' and who: ["<each name>"].');(pe[bT]?.affected?.[aa]||de[ax][a$](e=>e[bc]?.[cd]||e[bc]?.[b1]))&&(await scripts.fightMoves({by:"f5x",timed:JSON[aC]({end:!0})}),pe=await a(game,!0))
const g={}
for(const e of de[aM])t[ag](e[an])&&(g[e[an]]=null)
const y=we?await game.currentState.turnOrder():null,S={}
y?.[bM]===e&&(he={at:de[az]?.[a1]?.[ab]||null},ah===n&&ke?.[bo]&&(he.rematch=function(e,t,n,a){const i=w(e[a5])
if(null==i||!e[az]?.[a1]?.[ab])return
const r=[],s=D(n)
for(const n of e[ax])if(O(n)&&s(n))if(ai===n[a1]?.[ak]){const e=n[a1][ab]
e&&w(t[am]?.[b7]?.[e])===i&&r[aG]({id:e,time:i})}else if(!n[a1]&&bj===n.of?.[ak]&&n.of[ab]&&!t[am]?.[cp]?.[n[an]]){const e=j(n)
if(null==e||n.out&&e>0)continue
const t=k(i)
r[aG]({id:n.of[ab],token:n[an],time:i,hp:e,st:n[bc]?.[bp]??null}),(a[ax]||={})[n[an]]={details:{"Wounded at":t}}}return{time:i,rows:r,at:F(e,t)?.back||e[az][a1][ab]}}(de,pe,y,S)),ah===n&&Z&&Z===ke?.[bo]&&!await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[az]?.[a1]?.[ab]&&(await i(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e[a5])}(game,de)&&(ue=function(t,n,a,i,r){const s=n[bT]?.now?.close
if(!i||!s?.lost||s.id!==i||!s.saw||a?.[bM]!==e||/\b(?:spar(?:ring)?|practice (?:bout|fight)|friendly (?:duel|match|bout|fight)|training (?:bout|fight|match)|tournament|combat trials|retreat|withdrawal)\b/i[ay](t[co]||""))return null
const o=D(a),l=[],c=[]
for(const e of t[ax]){const t=e[an],a=e.of?.[ab],i=e[a1]
if(o(e))if(e[ap]||cA===e.side)ai!==i?.[ak]||aq===e.out||l[a$](e=>e.id===i[ab])||l[aG]({name:t,sheet:i[an]||t,id:i[ab],player:!!e[ap]})
else if(T(e)){const r=n[am]?.[cp]?.[t]?.id,s=i?.[ab]||r||a
s&&c[aG]({name:t,id:s,...ai===i?.[ak]&&{sheet:i[an]||t},type:i?.[ak]||(r?bd:e.of[ak]),...a&&{of:a}})}}if(!c[aa]||!l[aa]||!t[ax][a$](e=>e[ap]&&o(e)))return null
const d=F(t,n)
return{id:i,turn:r,time:t[a5]||null,place:(d?d[an]:t[az]?.[an])||"",at:d?.back||t[az]?.[a1]?.[ab]||null,party:l,winners:c,ready:!1}}(de,pe,y,Z,game.currentTurn)))
const x=y?y[aW][aj](e=>ai===e[bl]?.[a1]?.[ak]).map(e=>m(e[bl]))[aj](e=>e&&!p.has(f(e))):[]
y&&t[ag](y[bM])&&(S.turnOrder=null,delete g[y[bM]]),Object[b$](g)[aa]&&(S[aM]=g),s&&(S[a5]=s,ye=_(de)+"@"+s),Object[b$](S)[aa]&&await game.currentState.update(S)
const $=l.map(e=>String(e)[ac]()),C=x[aj](e=>!$[ag](String(e)[ac]()))[aQ](0,15)
se=l.map(e=>({name:String(e),kind:aO,key:oe}))[bN](C.map(e=>({name:String(e),kind:bm,key:oe}))),le={trackers_ended:Object[b$](g)[bN](y&&t[ag](y[bM])?[y[bM]]:[]),time:o,away:c}}let Ne=ge&&me.origin
if(Ne?.[aE]&&(Ne=JSON.parse(JSON[aC](Ne))),!Ne){const e=(de[ax]||[])[a8](e=>e[ap]),t=e?.[a1]?.[ab],a=new Set([e?.[an],e?.[a1]?.[an]][aj](Boolean).map(e=>String(e)[ac]())),i=[]
if(al===n){const e=new Set,n=new Set,r=(r,s,o)=>{const l=bd===s?bd:ai,c=String(o||"")[ac]()
r&&r===t||c&&a.has(c)||(r?e.has(r):!c||n.has(c))||(r&&e.add(r),c&&n.add(c),i[aG]({...r&&{id:r},type:l,name:o||""}))},s=new Set(se[aj](e=>aO===e[cj]).map(e=>String(e[an])[ac]()))
for(const e of de[aM][a8](e=>"Party"===e[an])?.[aX]||[])if(cK===e[cj]&&bQ!==e[bH])for(const t of e[aW]||[]){const e=t.ref,n=e?.[ab]||e?.[a1]?.[ab]||e?.[a1],a=e?.[ak]||e?.[a1]?.[ak]||ai
if(![ai,bd][ag](a))continue
const i=(de[ax]||[])[a8](t=>n&&t[a1]?.[ab]===n||e?.[an]&&String(t[an])[ac]()===String(e[an])[ac]());(i||e?.[an]&&s.has(String(e[an])[ac]()))&&r(n||i?.[a1]?.[ab],i?.[a1]?.[ak]||a,e?.[an]||i?.[a1]?.[an]||i?.[an])}for(const e of de[ax]||[]){if(e[ap]||cA!==e.side||!e[a1])continue
const t=e[a1][ak]||e[a1][cL]||ai;[ai,bd][ag](t)&&r(e[a1][ab],t,e[a1][an]||e[an])}}if(Ne={place:ye,clock:fe,turn:Number(game.currentTurn||0),...ve&&{said:ve.turn,heard:_e},...he&&{battle:he},...ue&&{defeat:ue},...i[aa]>=2&&{crew:i},out:ah===n&&I>=1&&de[ax][a$](e=>e[ap]&&e.out&&aq!==e.out)},ah!==n){const e=pe[am]?.[aY],t=function(e){const t=(e[ax]||[])[aj](e=>!e.hidden||"unseen"!==e.hidden.how)
return{place:e[az]&&{name:e[az][an],file:e[az][a1]||null},time:e[a5],present:t.map(e=>e[an]),who:t[aj](e=>!e[ap]&&e[a1]&&[ai,bd][ag](e[a1][ak])).map(e=>e[an]),facts:[]}}(de)
Ne.event=e?.record&&e.record[az]?.[an]===t[az]?.[an]?$(e.record,t):t}}fe=Ne[cF]
let Oe=null
const Pe=de[ax][a8](e=>e[ap])?.[a1]?.[ab],De=[],Fe=[],Me=[],Ae=[],We={},Le=[],Ee=[],He=[],qe=ah===n&&!I&&/-rest$/[ay](oe)
let Je=0,Ue=0,Be=Date.now()
const ze=aA===n||al===n&&I>=24
if(ze&&!ce.got){const e=(e,t)=>(e[av]||[])[a$](e=>!/ \(fight\)$/[ay](e)&&t[ay](e)),t=[],n=Ne[aE]&&Ne[aE][aO][bN](Ne[aE][aR])
for(const a of await game.files("Character").getMany(se[aj](e=>aO===e[cj]).map(e=>n?.[a8](t=>t.sheet===e[an])?.id||e[an]))){const n=String(a?.[aJ]?.[aN]||"")
if(!a||aq===a[aK]||aq===a[ad]||n[ag](bP)&&n[bk](bP)[0]===oe)continue
const i=e(a,/^(no food|hungry|starving$)/i),r=e(a,/^(no water|parched)/i);(i||r)&&t[aG]([a[au],i,r])}const a=t[aj](e=>e[1])[aa],i=t[aj](e=>e[2])[aa],{took:r}=t[aa]?await scripts.sailPlan({by:"sail",ship:"",restock:{food:-a,water:-i,fed:1}}):{}
let s=r?r.food:a,o=r?r.water:i
ce.got=Object.fromEntries(t.map(([e,t,n])=>[e,[+(!t||s-- >0),+(!n||o-- >0)]]))}for(;Je<se[aa]&&(!le||Be-re<900);){const e=se[aQ](Je,Je+(qe?2:1)),t=Ne[aE]&&Ne[aE][aO][bN](Ne[aE][aR]),a=await game.files("Character").getMany(e.map(e=>t?.[a8](t=>t.sheet===e[an])?.id||e[an]))
if(!qe&&(Je||le)&&Date.now()-re>=1700)break
Je+=e[aa],Pe&&(Oe=a[a8](e=>e?.[af]===Pe)||Oe),He[aG](...e[aj]((e,t)=>!a[t]).map(e=>e[an]))
const s=a[aj]((t,n)=>t&&aO===e[n][cj])
for(const e of s)await W(game,pe,de,e,qe&&(e=>!Ne[aE]||Ne[aE][aO][a$](t=>t.id===e)))
const l=Ne[aE]
if(l)for(const e of a[aj](Boolean))(M(e)||e.hp<=0||[ar,cf][ag](e[ad]))&&(l[aR]=l[aR][aj](t=>t.id!==e[af]))
for(const t of a[aj]((t,n)=>t&&cn===e[n][cj]))(t[aB]||[])[a$](e=>cx===e.key)||(t[av]||[])[a$](e=>f[ay](String(e)))||m(t[av]||[])||(await t[aD]({stamina:t[aH],temporary_effects:(t[aB]||[])[bN]([y(ce.cook)])}),De[aG](t[au]+": well fed by "+ce.cook+" (Hearty Cooking): Stamina "+t[aH]+"/"+t[aH]+", +1 Valor at the next fight's start"))
for(const t of a[aj]((t,n)=>t&&aV===e[n][cj])){if((t[av]||[])[a$](e=>f[ay](String(e))||/hungry|no food|^starving$/i[ay](String(e))))continue
const e=Math.min(p(t[aw]),p(t.hp)+p(t[aT]))
await t[aD]({hp:e})
const n=l?.[aO][a8](e=>e.id===t[af])
n&&(n.after=t.hp),De[aG](t[au]+": treated by "+ce[aV]+" (Field Medic): Health "+e+"/"+p(t[aw]))}for(const e of s){if(aq===e[aK]||aq===e[ad]){De[aG](e[au]+": dead, no recovery")
continue}const t=e[aJ]||{},a=String(t[aN]||""),s=a[ag](bP)?a[bk](bP)[0]:"",c=a[ag](bP)?a[bk](bP)[aQ](1)[bh](bP):a,h=s&&/\|([134])$/[cb](c),w=h?c[aQ](0,-2):c
if(s===oe){De[aG](e[au]+": already rested for this pause, nothing changed")
continue}const k=o||t.scene_id||"",b=k&&w===k?h?Number(h[1]):/:night$/[ay](s)?4:/:meal$/[ay](s)?3:1:Re&&Ce.ids[ag](e[af])?1:0,v=al===n?4:aA===n?3:1,_=(e[av]||[]).map(String)
let $=_[aj](e=>!/ \(fight\)$/[ay](e))
const I=[]
let j=!1
if(ze){const t=e=>$[a$](t=>e[ay](t)),a=t(/^(no food|hungry|starving$)/i),i=t(/^(no water|parched)/i),[r,s]=(ce.got||{})[e[au]]||[1,1],o=r&&t(/^starving/i),l=r&&s&&t(/^(no food|hungry|no water|parched)/i)
j=(a||i)&&r&&s&&$[ag](a6),$=$[aj](e=>!(r&&/^(no food|hungry|starving)/i[ay](e)||s&&/^(no water|parched)/i[ay](e))),o&&$[aG]("Starving (until a night's rest)"),r&&s?(l||o)&&I[aG]((o&&aA===n?"fed: Hungry ends, Starving ends after a night's rest":"fed and watered: shortage ends")+(j?"; the collapse ends":"")):Fe[aG](e[au]+" (no "+(r?"Water":s?"Food":"Food or Water")+" aboard)")}const R=m($),T=$[a$](e=>f[ay](e))
if(aA===n&&!ce.cook&&u(e,"hearty-cooking")){ce.cook=e[au]
for(const t of ce[bG])t!==e[au]&&se[aG]({name:t,kind:cn,key:oe})}if(al!==n&&!ce[aV]&&u(e,"field-medic")){ce[aV]=e[au]
for(const t of ce[bG])t!==e[au]&&se[aG]({name:t,kind:aV,key:oe})}al===n||ce[bG][ag](e[au])||ce[bG][aG](e[au]),al===n&&$[a$](e=>/^starving \(until/i[ay](e))&&($=$[aj](e=>!/^starving \(until/i[ay](e)),I[aG]("rested: Starving ends"))
let{hp0:N,st0:O,maxSt:P,newHp:D,newSt:F,note:M,fed:A}=g(e,v,b,R,T,ce)
if(j&&(D=Math.max(D,p(e[aT]))),D>0&&$[ag](a6)){$=$[aj](e=>a6!==e),j||I[aG]("Incapacitated ends")
const t=await i(game,cg)||[],n=t[aj](t=>t!==e[au])
n[aa]<t[aa]&&await r(game,cg,n[aa]?n:null)}const W={hp:D,stamina:F,valor:e[bi],temporary_effects:A?[y(ce.cook)]:[],scene_state:{...t,technique_uses:{},overdrives_used:[],card_marks:d(t,pe),last_recovery_scene:oe+bP+k+bP+Math.max(b,v)}},L=(e[aB]||[])[aa]
Object.assign(W,await S(0,e))
const E=[]
if(X&&X[aa]&&$[aa]){const e=X.map(e=>String(e)[ac]())
for(const t of $)e[ag](t[ac]())&&E[aG](t)
$=$[aj](t=>!e[ag](t[ac]()))}$[bh](bP)!==_[bh](bP)&&(W[av]=$)
const H=l?.[aO][a8](t=>t.id===e[af])
H&&ar!==e[ad]&&(H.hp=N,H.max=p(e[aw]),H[bX]=e[bX]||0,H.rising=(e[av]||[])[ag]("Rising"))
const q=N,J=O
await x(e,W),p(e.hp)>p(e[aw])&&(await e[aD]({hp:p(e[aw])}),D=p(e[aw]))
const U=D>q?"+"+(D-q):D<q?"at max":"+0",B=F>J?"+"+(F-J):F<J?"at max":"+0",z=W[bn]?"; form back to "+e[bb]:"",Q=(L?cl+L+" scene effect(s)":"")+(E[aa]?cl+E[bh](a_):"")+(I[aa]?bE+I[bh](bE):"")+(M?bE+M:"")
H&&H.max&&(H.after=e.hp,H.rest=e[aJ]?.[aN]),Ae[aG](e)
const V=!l&&q<=0&&D>0&&(de[ax]||[])[a8](t=>t[a1]?.[ab]===e[af]&&C(t))
V&&(We[V[an]]={out:null}),Me[aG]({n:e[au],hp:[q,D,p(e[aw])],st:[J,F,P]}),De[aG](e[au]+bV+U+" Health ("+D+"/"+p(e[aw])+"), Stamina "+B+" ("+F+"/"+P+"), Valor "+e[bi]+z+Q),e[bD]>0&&e.experience>=e[bD]&&Le[aG](e[au]+bV+e.experience+"/"+e[bD]+" XP (level "+e[bX]+" -> "+(e[bX]+1)+")")}const c=a[aj]((t,n)=>t&&bm===e[n][cj])
for(const e of c){if(!e)continue
const t={};(e[aB]||[])[aa]&&(t[aB]=[]),Object.assign(t,await S(0,e))
const n=e[aJ]||{};(Object[b$](n.technique_uses||{})[aa]||(n.overdrives_used||[])[aa]||(n.card_marks||[])[aa])&&(t[aJ]={...n,technique_uses:{},overdrives_used:[],card_marks:d(n,pe)}),Object[b$](t)[aa]&&(await x(e,t),p(e.hp)>p(e[aw])&&await e[aD]({hp:p(e[aw])}),Ee[aG](e[au]))}const h=Date.now()
if(Ue=Math.max(Ue,h-Be),Be=h,Be-re+Ue>900||Je>=6)break}Object[b$](We)[aa]&&await game.currentState.update({people:We})
const Qe=se[aQ](Je),Ve=Qe[aa]>0||Je>0&&Be-re>=1200
if(!Ve&&Ne[aE]){const e=Ne[aE]
e[cF]=Ne[cF]||null,e[aO]=e[aO][aj](e=>e.max&&null!=e.after),e[aO][aa]&&e[aR][aa]||delete Ne[aE]}const Ge=Ve?me[a9]:[{text:oe,note:n+":"+Ne[az],state:bG,...ah!==n&&null!=Ne.said&&{said:Ne.said,...Ne.heard&&{heard:!0}},...aA===n&&!I&&null!=w(Ne[cF])&&{untimed:game.currentTurn}},...me[a9]],Ke=ah===n?aA:aA===n?al:null,Xe=Ve?null:Oe||await game.playerCharacter(),Ye=Xe&&aq!==Xe[aK]&&aq!==Xe[ad]&&p(Xe.hp)<=0
await h(pe,{me:Xe,stillDown:Ye&&!Ne[aE]&&Ke,applied:Ge,pause:[oe,n,I??null,o||null],queue:Qe,more:Ve,conditions:X||[],meal:ce,origin:Ne,rested:Ae,clearMoves:le?.[bv][ag](e),clearChecks:le&&de[aM][a$](e=>"Challenge Meter"===e[an])})
let Ze=[],et=null
if(!Ve&&al===n&&!Ne[aE]){const e=Number((/^Day (\d+)/i[cb](String(fe?.[bH]??fe??""))||[0,0])[1])
if(e>0&&(Ne.crew||[])[aa]>=2&&pe[am]?.[cs]!==e&&Date.now()-re<900)try{const t=new Map,n=new Map
for(const e of Ae)e&&e[af]!==Pe&&(e[af]&&t.set(e[af],e),e[au]&&n.set(String(e[au])[ac](),e))
const a=[],i=[],s=[]
for(const e of Ne.crew){const r=e.id&&t.get(e.id)||e[an]&&n.get(String(e[an])[ac]())
r?a[aG]({f:r,type:e.type||ai}):bd===e.type?s[aG](e):i[aG](e)}const o=async(e,t,n)=>{if(!n[aa])return
const i=n.map(e=>e.id?{referenceId:e.id,fileTypeSlug:t}:e[an])
for(const n of await game.files(e).getMany(i))n&&n[af]!==Pe&&a[aG]({f:n,type:t})}
await o(bu,ai,i),await o("NPC",bd,s),Ze=await async function(e,t){const n=e[aj](e=>e?.f&&aq!==e.f[aK]&&aq!==e.f[ad])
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
const i=e.f,s=t.f,o=(i[aS]||[])[aQ](),h=c(o,s),u={referenceId:s[af],slug:s[cD],fileTypeSlug:t.type},f=h<0?{person:u,name:s[au],status:bf,bond:bI,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...o[h],history:(o[h][cB]||[])[aQ]()}
if(r(f))continue
f[bl]||(f[bl]=u),f[an]=s[au],f.bond||(f.bond=bI),f[aU]&&"heard of"!==f[aU]||(f[aU]=bf)
const p=f[n]||0,m=Math.min(2,p+1)
m!==p&&(f[n]=m,f[cB]=l(f[cB],a),h<0?o[aG](f):o[h]=f,await i[aD]({relationships:o}),d[aG](i[au]+" about "+s[au]+" ("+n+bV+p+"->"+m+")"))}return d}(a,e),Ze[aa]&&await r(game,cs,e)}catch(e){et="Camp bond skipped: could not update companion bond."}}const tt=de[aM][a8](e=>bw===e[an]),nt={}
let at=null
Ve||al!==n||(at=I>=24?(I>=48?Math[cc](I/24)+" days have":"A day has")+" passed here: say so in your reply"+(b(fe,1)?", and that it is "+String(fe)[ao](/^.*, /,""):"")+bC:!b(fe,1)||v(fe)?"A night has passed here: say in your reply that the night passed and morning came.":"The long rest is over and it is "+String(fe)[ao](/^.*, /,"")+": say that hour in your reply.")
let it=null
const rt=Ne.out
if(!Ve&&(aA===n||al===n||rt)){const e=tt&&(tt[aX]||[])[a8](e=>bR===e[bH]),t=e&&String(e[bo]||"")[b9](),a=t&&!/^not set$/i[ay](t)?t:null
it=(rt?"The player's character was out for "+I+" hour"+(I>1?"s":"")+". ":"")+(al===n||I>=6?(I>=48?Math[cc](I/24)+" days passed":I>=24?"A day passed":al!==n||b(fe,1)&&!v(fe)?"Hours passed":"A night passed")+", and the opposition used it. One enemy or rival of "+(a||ch)+" completes a full step of their plan off screen: do what the Episode tracker's If the player does nothing says, or move them where their goal takes them.":"An hour passed. One enemy or rival of "+(a||ch)+" takes a small step off screen: they scout, gather, close in or send word.")+" Show it in this reply as its own last paragraph, starting with the bold word Meanwhile: one or two sentences of what the player's character sees, hears or is told. The first move against someone the player cares about is a warning they can still act on, not a loss."}let st=null
if(!Ve){const e=tt
if(e){const t=(e,t)=>"list"===e[cj]&&e[bH]===t,n=e[aX].findIndex(e=>t(e,"Done")||t(e,"Just finished")),a=[],i=new Set
let r=e[aX].map(e=>{if(!t(e,cm)&&!t(e,"Side quests"))return e
const n=[]
for(const t of e.items||[]){const e=String(t[bo]||"")[b9]()[ac]()
bG===t.state||"failed"===t.state?a[aG](t):i.has(e)||(i.add(e),n[aG](t))}return{...e,items:n}})
const s=n>=0&&e[aX][n].items||[],o=new Set,l=[]
for(const e of a.reverse()[bN](s)){const t=String(e[bo]||"")[b9]()[ac]()
o.has(t)||(o.add(t),l[aG](e))}const c={...n>=0?e[aX][n]:{kind:"list"},label:"Done",items:l[aQ](0,8)}
if(n>=0?r=r.map((e,t)=>t===n?c:e):a[aa]&&(r=r[bN]([c])),JSON[aC](r)!==JSON[aC](e[aX])){const{name:t,...n}=e
nt[bw]={...n,fields:r},a[aa]&&(st="Moved to Done on the Quest log: "+a.map(e=>e[bo])[bh](" | ")[aQ](0,300)+bC)}const d=r[a8](e=>t(e,cm))
d&&!(d.items||[])[a$](e=>"open"===e.state||!e.state)&&(st=(st?st+bV:"")+"The Main quest has no open step: add the next one from the active Arc's question.")}}let ot=null,lt=null,ct=null
const dt=pe[am]?.[bL]&&pe[b6]?.[ci]
if(!(Ve||al===n&&dt)){const e=al===n,t=tt,a=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[a8](e=>bw===e[an])||{})[aX]||[],i=n&&n[an]?n[an]:String((a[a8](e=>bR===e[bH])||{})[bo]||"")[b9]()
return!i||/^not set$/i[ay](i)?null:game.files("Arc").get(i)}(game,pe[am],t?[t]:[])
if(e&&a)if((a[cM]||[])[aa])bf!==a[aU]&&cu!==a[aU]?ot="Follow Do First for the closed season's World Update and successor.":a[cM].every(e=>b3===e[aU])&&(ot="Run World Update with season true: it closes the season and offers its card.")
else if(bf!==a[aU]&&cu!==a[aU])ot="Arc check: "+a[au]+" is "+(a[aU]||"not active")+". Open the next season in this reply: follow New sea: turn the Arc from step 2."
else{const e=(a.resolution_conditions||[]).map((e,t)=>t+1+") "+String(e)[b9]())[bh](bE)
ot="Arc check, "+a[au]+" (open since day "+(a.opened_day??"?")+"). Question: "+String(a[cN]||b4)[b9]()+". It ends when one of these is true: "+(e||b4)+". Rule now from what happened in play. If one is true or the question is answered, follow New sea: turn the Arc in this reply. If none is, write the Arc's currentSituation new with update(): one short paragraph, where things stand today and what is in motion."}if(a){const t=(e,t)=>{const n=String(e||"")[ao](/\s+/g,bV)[b9]()
return n[aa]>t?n[aQ](0,t-1).trimEnd()+"…":n},n=a&&a[cM]||[],i=n[a8](e=>e&&b3!==e[aU])||null,r=(e,t)=>{const n=e[aj](e=>!1===e?.[cO]&&b3!==e[aU])
return n[0]?.[bB]<=t+2?n:[]},s=i?function(e,n,a,i){const r=cC+n[bB]+" of "+a
return n[cO]?[[bJ,t(e,158)],[bg,t(r+a_+n.title+(n[az]?" ("+n[az]+")":"")+", draft: "+n.what_happens,158)],["Cast",t((n.cast||[])[bh](a_),158)],[cv,t((n.opponents||[])[bh](a_)||"Nobody to fight in this episode.",158)],[a7,t(n.if_ignored,158)],[bx,t("The choice: "+String(n.choice||"")[ao](/^The choice:\s*/i,""),158)],[bS,t("Possible ending: "+n.cliffhanger,158)],...i?[[b5,t(i,158)]]:[]]:[[bJ,t(e,158)],[bg,r+", Not written yet."],[bx,"Not written yet. Run Plan Season with no input before play."],...i?[[b5,t(i,158)]]:[]]}(a[cN],i,n[aa],a.currentSituation):[[bJ,"No season planned."],[bg,aI],["Cast",aI],[cv,aI],[a7,aI],[bx,aI],[bS,aI]],o=de[aM][a8](e=>"Episode"===e[an]),l=o?s.map(([e])=>String(((o[aX]||[])[a8](t=>t[bH]===e)||{})[bo]||""))[bh](bP):null,c=(o?.[aX]||[])[a8](e=>"Rewrite first"===e[bH])
if(i?.[cO]&&c&&c[bo][aP](cC+i[bB]+bV)&&s.splice(7,1,[c[bH],c[bo]]),o?.[aX]?.[aa]===s[aa]&&l===s.map(e=>e[1])[bh](bP)||(nt.Episode={hidden:!0,lasts:"game",fields:s.map(([e,t])=>({kind:bo,label:e,text:t}))},ct="The Episode tracker is rewritten"+(i?" from "+a[au]+", episode "+i[bB]:": no season is planned")+bC),e&&i&&bf===a[aU]){const e=r(n,i[bB]),t=" Run Plan Season with review true for episode "+i[bB]+". Answer its episode_check from this scene and follow its next_call."
lt=String(a[cN]||"")[aP]("Skeleton:")?"The season is rolled but its first question is not answered. Answer it now, in this reply: run Plan Season with no input and do what its result says.":e[aa]?e[aa]+" episodes of the season are not written out. Write them now, in this reply: run Plan Season with no input, then run Plan Season with episodes: the unwritten episodes it asks for, up to 4 in one call."+(!1===i[cO]?"":t):"Episode check."+t}}}Object[b$](nt)[aa]&&await game.currentState.update({trackers:nt})
const ht=!Ve&&Ne[aE],ut=Ye?Xe[au]+" is still down ("+p(Xe.hp)+"/"+p(Xe[aw])+" Health)"+(ht?bC:Ke?": run Rest and Recover with pause "+Ke+" next.":": food, water or a healer must reach them."):null,ft=ah===n?we?"Breather after the fight":"Breather":aA===n?"Meal and rest":"Night's rest",pt=[$e?"No pause was given and a fight just ended, so this is a breather.":null,De[aa]?ft+": "+De[bh](bE)+bC:null,Ze[aa]?"Camp bond: "+Ze[bh](bE)+bC:et,Fe[aa]?"The meal could not be made for "+Fe[bh](a_)+": the shortage stays.":null,ut,le&&le.away[aa]?"Not here, so no "+(ah===n?ah:"rest")+": "+le.away[bh](a_)+bC:null,He[aa]?"No sheet for "+He[bh](a_)+": not rested.":null,Ee[aa]?"Scene effects ended for "+Ee[bh](a_)+bC:null,le&&le[bv][aa]?"Ended: "+le[bv][bh](a_)+bC:null,le?le[a5]:null,Le[aa]?Le[bh](bE)+" can level up: offer Apply level-up after the scene.":null,Qe[aa]?Qe[aa]+" still to rest.":Ve?"Recovery paid. Finish the scene checks.":null,at,st,ot,lt,ct,ht?pe[b6]?.[aF]?"After Fight brings everyone back, run Do First for the victors' decision.":A(ht):it][aj](Boolean),mt=Ve||ht?null:al===n?pe[b6]?.[ci]?.started?"Run World Update with night: true. Follow next_call.":"Run World Update with night: true as your last call.":ut&&Ke?"Run Rest and Recover with pause "+Ke+bC:null
return!Fe[aa]||mt||Ve||pt[aG]("Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock."),{tell_them:pt[bh](bV),next_call:mt,run_again:Ve?'Run Rest and Recover again with pause_id: "'+oe+'".':null,pause_id:oe,pause:n,recovered:De,healed:Me[aa]?Me:null,ready_for_level_up:Le[aa]?Le:null}}})

