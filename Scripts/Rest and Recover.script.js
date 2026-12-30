// $craft {"referenceId":"01a1e335-8ada-782c-b71d-5fa7bd9bf70c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="toLowerCase",ad="$referenceId",af="operationAvailability",ag="includes",ah="breather",ai="character",aj="filter",ak="fileTypeSlug",al="night",am="marks",an="name",ao="isPlayer",ap="dead",aq="$name",ar="conditions",au="stringify",av="replace",aw="captured",ax="max_hp",ay="temporary_effects",az="place",aA="meal",aB="Fight return",aC="push",aD="defeat",aE="update",aF="max_stamina",aG="people",aH="None yet.",aI="Defeat",aJ="scene_state",aK="test",aL="vital_status",aM="trackers",aN="last_recovery_scene",aO="party",aP="winners",aQ="relationships",aR="health_increment",aS="status",aT="slice",aU="capture",aV="medic",aW="entries",aX="fields",aY="Scene cast",aZ=", ",a$="pendingPurpose",a_="file",a0="base_image",a1="Captors",a2="some",a3="Defeat update",a4="time",a5="Incapacitated",a6="If the player does nothing",a7="startsWith",a8="World update",a9="lasting_form",ba="details",bb="find",bc="npc",bd="active",bf="This episode",bg="starting_valor",bh="join",bi="monster",bj="person",bk="fighter",bl="active_form",bm="applied",bn="stamina",bo="recovery",bp="flaw_files",bq="available",br="Character",bs="trackers_ended",bt="Quest log",bu="Next beat",bv="split",bw="Rematch",bx="text",bz="xp_next_level",bA="; ",bB="done",bC="label",bD="New acquaintance",bE="Question",bF="enemy",bG="down",bH=".",bI="Voyage underway",bJ="tracker",bK="concat",bL="affection",bM="|",bN="Player faction",bO="Current season",bP="A sign to show",bQ="skill_files",bR=" ",bS="Start a Fight",bT="level",bU="faction",bV="lines",bW="fast-healing",bX="Day ",bY="number",bZ="Fight Weaken",b$="defense_roll_bonus",b_="chosen",b0="played",b1="none written",b2="Last outcome",b3="jobs",b4="fight",b5="Wounded",b6="skill",b7="stamina_increment",b8="floor",b9="Fight Boost",ca="neutralized",cb="Down at sea",cc="this island",cd="Sail voyage",cf="update_key",cg="kind",ch="keys",ci="effective_skills",cj="; cleared ",ck="Main quest",cl="fed",cm="trim",cn="exec",co="purpose",cp="Promoted",cq="touched",cr="Camp bond",cs="resolving",ct="Opponents",cu=":yes",cv="well-fed",cw="prisoners",cx="kill",cy="ally",cz="history",cA="Episode ",cB="written",cC="$slug",cD="finale:",cE="clock",cF="isSafeInteger",cG="neutral",cH="Reserves",cI=" lives.",cJ="records",cK="$fileTypeSlug",cL="episodes",cM="question"
const e="Valor combat",t=[e,"Challenge Meter"],n="Script Memory",a=async(game,e)=>await game.files(n).get(n)||(e?await game.files(n).create({name:n,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),i=(game,e)=>(async(game,e,t)=>{const n=await a(game,!1),i=n&&n[am]&&n[am][t]
return null==i?null:JSON.parse(JSON[au](i))})(game,0,e),r=(game,e,t)=>async function(game,e,t,n){const i=await a(game,!0),r={...i&&i[am]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await i[aE]({[e]:r})}(game,am,e,t)
function s(e,t){let n=[...e||[],t]
for(;n[aa]>3;){const e=n[0]+bA+n[1]
n=[e[aa]>600?e[aT](0,599).trimEnd()+"…":e,...n[aT](2)]}return n}function o(e,t){const n=t[ad],a=String(t[cC]||"")[ac](),i=String(t[aq]||"")[ac]()
return(e||[]).findIndex(e=>e&&(e[bj]?.[ab]?e[bj][ab]===n:e[bj]?.slug?String(e[bj].slug)[ac]()===a:String(e[an]||"")[ac]()===i))}function l(e,t){const n=t[am]||{},a=t[b3]?.[a8]||n[a3],i=n[a8],r=n["Season finale"],s=n.Politics,[o,l]=String(n["World offer"]||"")[bv](bM),c=[n["Sea offer"]||{turn:0},{turn:n[aI]?.offered||0,key:n[aI]?.key},...Object.values(n["World departures"]||{}),{turn:Number(o),key:"after "+l+" at turn "+o}].sort((e,t)=>t.turn-e.turn)[0],d=a?.key||c.turn&&c.turn>=(i?.turn||0)&&c.key
return(e.card_marks||[])[aj](e=>d&&d!==i?.key&&(e==="wu:"+d+cu||e==="wu:"+d+":no")||r?.[cf]&&!r[bB]&&(e===cD+r[cf]+cu||e===cD+r[cf]+":no")||s?.key&&e[a7]("pol:"+s.key+":"))}async function c(e,{applied:t,pause:n,queue:a,more:i,conditions:r,meal:s,origin:o,rested:c,clearChecks:d,clearMoves:h,me:u}){const f={applied:t[aT](0,12),pending:i?n:null,queue:a.map(e=>[e[an],cl===e[cg]||aV===e[cg]?e[cg]:bk===e[cg]]),conditions:r,...i?{origin:o}:{},...a[aa]&&(s.cook||s[aV]||s[bB][aa]||s.got)?{cook:s.cook,medic:s[aV],done:s[bB],got:s.got}:{}},p={jobs:{...e[b3],Recovery:f}}
d&&delete p[b3].Checks,h&&e[b4]?.moves&&(p[b4]={...e[b4]},delete p[b4].moves)
const m=e[am]?.[aY]
if(i&&m?.[bo]?.paid?.t===o.turn){const t={...m[bo],paid:{...m[bo].paid,meal:n[0]}}
p[am]={...e[am],"Scene cast":{...m,recovery:t}}}else if(!i&&m?.[bo]){const{recovery:t,...n}=m
p[am]={...e[am],"Scene cast":n}}if(!i&&o.event?.who?.[aa]){const t=x(e[am]?.["Scene end"],{...o.event,t:o.turn})
p[am]={...p[am]||e[am],"Scene end":t}}if(c[aa]&&e[am]?.[b5]){const t={...e[am][b5]}
for(const e of c)e[ad] in t&&(e.hp>=e[ax]&&e[bn]>=e[aF]?delete t[e[ad]]:t[e[ad]]=o[cE]||null)
p[am]={...p[am]||e[am],Wounded:t}}if(o.battle&&!i){const t=o[aD]
p[am]={...p[am]||e[am]}
const{rematch:n}=o.battle,a=n?.at||o.battle.at
if(a&&n){const e={...p[am][bw]}
for(const[t,i]of Object[aW](e))e[t]=i[aj](e=>C(e[a4],n[a4])&&!n.rows[a2](n=>e.id===n.id&&(!n.token||t===a&&e.token===n.token))),e[t][aa]||delete e[t]
n.rows[aa]&&(e[a]=[...e[a]||[],...n.rows]),Object[ch](e)[aa]?p[am][bw]=e:delete p[am][bw]}const i=e[am]?.[aI]
if(i?.ready||delete p[am][aI],t?.[aO][aa]&&t[aP][aa]){i?.ready&&!i.gone&&null!=i.offered&&i.key==="defeat:"+i.id&&!p[am][a3]&&l(u?.[aJ]||{},e)[ag]("wu:"+i.key+cu)&&(p[am][a3]={key:i.key,place:i[az]}),p[am][aI]=t
const n=e[b3]?.[aB]
n?.back&&n.back===t.at&&n.at===o.battle.at&&(p[b3][aB]={...n,lost:!0})}}await e[aE](p)}const d=(e,t)=>(e[bQ]||[])[a2](e=>e&&e.key===t)||(e[ci]||e.skills||[])[a2](e=>e&&e[b6]&&(e[b6].slug===t||e[b6][cC]===t)),h=/parched|thirst|dehydrated|no water/i,u=e=>{const t=Number(String(e??"")[bv]("/")[0][cm]())
return Number.isFinite(t)?t:0},f=e=>e[a2](e=>/hungry|no food|^starving$/i[aK](e))
function p(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,d=3===t&&r.cook&&!i&&!a,h=u(e.hp),f=u(e[ax]),p=u(e[bn]),m=u(e[aF]),g=u(e[aR]),y=u(e[b7])
let w=h,k=p,b=""
const v=e=>{b=b?b+bA+e:e}
if(i)b="thirst: rest restores nothing"
else if(4===t)w=a?h:f,k=a?s(m,p+l((m-p)/2)):m,a&&(b="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*g,c=a?l(e*y/2):e*y
w=s(f,h+i+(r[aV]&&!a&&e?g:0)),r[aV]&&!a&&e&&(b="treated by "+r[aV]+" (Field Medic): +1 Health Increment"),k=s(m,p+c),a&&(b="hungry: no Health, half Stamina"),n>0&&v("already recovered this scene")}if(d&&(k=m,v("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[ci]||e.skills||[])[a2](e=>e&&e[b6]&&(bW===e[b6].slug||bW===e[b6][cC]||/^fast healing$/i[aK](String(e[b6][an]||e[b6][aq]||""))))&&w<f){const e=l(1.5*g)
w=s(f,w+e),v("Fast Healing +"+e+" Health")}if(w>h&&(e[bp]||[])[a2](e=>e&&"slow-healing"===e.key)){const e=c((w-h)/2)
v("Slow Healing: half the Health back (+"+e+", not +"+(w-h)+")"),w=h+e}return{hp0:h,st0:p,maxSt:m,newHp:w,newSt:k,note:b,fed:d}}const m=e=>({key:cv,kind:"other",source:"Hearty Cooking ("+e+")",expires:"the next rest",stat_adjustments:[{stat:bg,amount:1}]})
function g(e){const t=e?.[bC]??e,n="string"==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cn](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ac]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return r=i,Number[cF](r)&&r>=0?i:null
var r}function y(e){const t=e%1440,n=Math[b8](t/60)
return bX+Math[b8](e/1440)+aZ+(n%12||12)+":"+String(t%60).padStart(2,"0")+bR+(n<12?"am":"pm")}function w(e,t){const n=String(e||""),a=/\bday\s+(\d+)/i[cn](n),i=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[cn](n)
if(!a||!i||!t)return null
const r=60*(i[3]?Number(i[1])%12+(/pm/i[aK](i[3])?12:0):Number(i[1]))+Number(i[2])+60*t,s=Number(a[1])+Math[b8](r/1440),o=r%1440,l=Math[b8](o/60)
return bX+s+aZ+((l+11)%12+1)+":"+String(o%60).padStart(2,"0")+bR+(l<12?"am":"pm")}const k=e=>/\b(?:[5-9]|1[01]):\d\d am$/[aK](String(e||""))
function b(e){const t=e[az],n=t&&(t[a_]&&(t[a_][ab]||t[a_].slug)||t[an])||"here"
return String(n)[ac]()[aT](0,90)}async function v(game,e){const t={}
return e[bl]&&e[a9]&&e[bl]!==e[a9]?(t[bl]=e[a9],e[a0]&&e[a0].url&&(t.image=e[a0],t[a0]={}),t):t}async function _(e,t){const n={}
for(const e of[a0,"image"])e in t&&(n[e]=t[e],delete t[e])
if(await e[aE](t),Object[ch](n)[aa])try{await e[aE](n)}catch(e){if(e&&"WAITING_FOR_PLAYER"===e.code)throw e}}function S(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function x(e,t){return e?e.next?{...e,next:x(e.next,t)}:e[az]&&t[az]&&e[az][an]!==t[az][an]?{...e,next:t}:{...S(e,t),t:e.t,ok:e.ok||t.ok}:t}const $=e=>{const t=e&&e[ba]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cn](n??"")
return bY==typeof n?n:a?+a[1]:null}
function I(e,t){const n=t?.[ba],a=n?.leader,i={}
if(a>0&&"flunky"===e?.npc_type){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[a_]&&e&&(n?.[b9]||n?.[bZ])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bv](aZ))if(t){const[e,n]=t[bv](bR)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bQ]=t("Fight skills",e[bQ]),i[bp]=t("Fight flaws",e[bp]),i.defense=n["Fight Defense"]??e.defense,i.resistance=n["Fight Resistance"]??e.resistance,i.move=n["Fight Move"]??e.move,i[b$]=(e[b$]||0)+(n["Fight Defense rolls"]||0)}return Object[ch](i)[aa]?Object.create(e,Object.fromEntries(Object[aW](i).map(([e,t])=>[e,{value:t}]))):e}const j=e=>e&&!e[ao]&&bF===e.side&&!e.out&&($(e)??1)>0,C=(e,t)=>null!=e&&null!=t&&Math[b8](e/1440)===Math[b8](t/1440),T=e=>e&&!e[ao]&&bF===e.side&&(!e.out||bG===e.out),N=e=>e&&!e[a_]&&e.of?.[ab]&&e.of[ab]+bM+e[an][ac]()[av](/ \d+$/,"")
function R(e){const t=new Set(e[aW].map(e=>e[an][ac]())),n=new Set(e[aW].map(e=>N(e[bj]))[aj](Boolean))
return e=>t.has(e[an][ac]())||n.has(N(e))}function O(e,t){const n=t[b3]?.[aB]
return n?.back&&n.at&&n.at===e[az]?.[a_]?.[ab]?n:null}const P=e=>ap===e[af]||ap===e[aL]||e[ax]>0&&e.hp<=-e[ax]
function F(e){return"The victors decide by motive and opportunity. Pick one of "+e[aP].map(e=>e[an])[bh](aZ)+". Run World Update with defeat_id "+JSON[au](e.id)+", victor their full name and defeat kill, capture or leave. Keep that decision with the victors."}async function D(game,e,t,n,a){const s=n[ad]
if(aw===n[af]){const e=t[aG][bb](e=>e[a_]?.[ab]===s)
if(!e||bF===e.side||e.out&&bG!==e.out||a&&!a(s))return
if(!a&&/ in custody\.?$| in custody here\.$/[aK](t[co]||"")){const e=await i(game,aI)
if(aU===e?.result&&!e[aP]?.[a2](e=>e.id===s)&&(e.at?e.at===t[az]?.[a_]?.[ab]:e[az]===(t[az]?.[an]||"")))return}await n[aE]({operationAvailability:bq})}if(!e[am]?.[a1]||!(s in e[am][a1]))return
const{[s]:o,...l}=await i(game,a1)||{},c=o&&await game.files("Faction").get(o),d=c?.[cw]||[],h=d[aj](e=>e.slug!==n[cC])
h[aa]<d[aa]&&await c[aE]({prisoners:h}),await r(game,a1,Object[ch](l)[aa]?l:null)}const M={character:"Character",npc:"NPC",monster:"Monster"},A=(e,t)=>t&&t[ad]===e.id&&!P(t)&&![aw,ca][ag](t[af])&&!(ai===e.type&&t.hp<=0),W="zero one two three four five six seven eight nine ten eleven twelve".split(" "),L=(()=>{const e="(?: (?:will|am going to|are going to|want to|would like to|decide to|just|now|then|all|both|finally))*",t="(?!(?:until|till|til|for|in|hours?|minutes?|days?|few|while|moment|bit|morning|evening|night|then|and)\\b)\\w+",n="(?: (?:here|there|together|soundly|well|now))?(?: (?:at|in|on|aboard|under|by) (?:the|our|my|a) "+t+"(?: "+t+"){0,2})?(?: (?:here|together|tonight))?",a="(?:(?:for )?(\\w+) hours?|((?:until|till|til) (?:the )?(?:next )?(?:morning|dawn|daybreak|sunrise|sunup)|(?:until|till|til) tomorrow(?: morning)?|(?:(?:for|through) )?the (?:whole )?night|all night|overnight))"
return[RegExp("^(?:(?:ooc|and|then|so|now|tonight|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)"+e+"(?: (?:go|head|walk|return|get|climb|lie|crawl|eat|lock|close|check|find|say)(?: "+t+"){0,6} (?:and then|and|then)(?: (?:i|we))?"+e+")? (go to sleep|go to bed|(?:am|are) going to bed|fall asleep|fall into bed|get some sleep|sleep|make camp|spend the night|get some rest|take a (?:short |quick )?(?:rest|nap|break)|rest)"+n+"(?: "+a+")?$"),RegExp("^(?:(sleep|rest)"+n+" )?"+a+"$")]})(),[E,H,q,J]=(()=>{const e=" (?:at|in|on|aboard|by|near) (?:(?:the|our|my|a) )?(?!(?:the|our|my|a|for|and|then|guard|watch|alert|contact|touch|hiding|disguise|jail|prison|character|position|line|course|trouble)\\b)\\w+(?: (?!(?:for|and|then|at|in|on|by|near)\\b)\\w+)?"
return[RegExp("^(?:(?:ooc|yes|yeah|and|then|so|now|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)(?: (?:will|just|all|both|are|am|are going to|am going to))*((?: (?:go to sleep|make camp|set up camp|camp out|take a (?:rest|break)|get some (?:rest|sleep)|(?:sleep|rest|camp|stay|relax)(?:ing)?|recover|eat|drink|fish|swim|train|play|and|then|here|there|together)|"+e+"){1,12})(?: for)?(?: the next)? (\\w+) (?:whole |full |more )?(days?|weeks?)(?: (?:here|there|together))?(?:"+e+")?(?: until the morning(?: of day \\d+)?)?$"),RegExp("^(?:(?:ooc|yes|yeah|ok|okay) )*(?:(?:rest|sleep|stay|camp)(?: (?:here|there))?(?:"+e+")? )?(?:for )?(\\w+) (days?|weeks?)$"),RegExp("^(?:(?:i tell \\w+ )?(?!(?:no|nobody|never|none|if|when|until|unless|but|not|or)\\b)(?:the (?:whole )?crew|\\w+) )?(?:(?:all|just|both) )?(?:eat|sleep|fish|swim|train|play|cook|drink|relax|camp|rest|recover|sing|dance|laugh|make camp|keep watch|keeps watch|keeps? an eye|watch(?:es)? the \\w+)(?:s|es)?(?: (?:well|together|here|there|a lot))?(?:(?:"+e+"| with \\w+)){0,3}$"),RegExp(e,"g")]})(),U=/^\W*(?:(?:so|now|ok|okay)\W+)*(?:let's|i'll|i'm going to) (?!take)/
export default defineScript({description:"Rests the Party and allies here: heals by the pause (breather +1 increment, meal +3, night to full), resets Valor, ends scene effects, forms and the fight and Challenge trackers, applies Hungry and Parched, says who can level up. Give hours (6+ a night, less a meal), or pause breather after a chase, a Challenge or break_off. It moves the scene's time itself. On run_again pass only pause_id.",beforeNarrationTrigger:"A chase, a Challenge or a broken-off fight ends, or the party rests, sleeps, eats, gets medical care or feasts.",input:{loss:{type:"string",optional:true,description:"Leave out. Fight sends its ID on a loss."},by:{type:"string",optional:true,description:"Leave out. Only Fight and World Update send this."},defeat_id:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},defeat:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},victor:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},pause:{type:"string",enum:["breather","meal","night"],optional:true,description:"breather: after a chase, Challenge or break_off. meal: medical care. night: banquet. Leave out when hours is given."},pause_id:{type:"string",optional:true,description:"Only the one a script gave you: on run_again, or with Fight's call for a breather. Else leave it out."},recovery_scene:{type:"string",optional:true,description:"Leave out. Only when a meal follows a breather in one scene: the same ID for both."},hours:{type:"integer",optional:true,minimum:1,maximum:168,description:"How long the rest lasted. Three days: 72. The script moves the time. A night with no hours ends in the morning."},who:{type:"array",items:{type:"string"},optional:true,description:"Who rests, by name. Default: the Party and allies with a sheet here; a breather skips Party members elsewhere."},clear_conditions:{type:"array",items:{type:"string"},optional:true,description:"Scene-length conditions to clear, e.g. Held, Aflame."},mid_conflict:{type:"boolean",default:false,description:"true when the conflict continues after this pause (a chase into a boarding fight): no recovery is given."}},async run({pause:n,pause_id:x,recovery_scene:N,hours:B,who:z,clear_conditions:Q,mid_conflict:V,loss:G,by:K,defeat_id:X,defeat:Y,victor:Z},{game}){const ee=Date.now()
let te=null,ne=null,ae=null,ie={cook:null,medic:null,done:[]}
if(V)return{tell_them:"No recovery: the conflict continues after this pause.",next_call:null,run_again:null}
x&&(x=function(e){const t=String(e||"")[cm]()[av](/\|/g,"-")
if(t[aa]<=50)return t
let n=2166136261
for(let e=0;e<t[aa];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return t[aT](0,42).trimEnd()+"-"+(n>>>0).toString(36)}(x)),N&&(N=String(N)[av](/\|/g,"-")[cm]()[aT](0,35))
const re=await game.currentState.get()
let se,oe,le=re[a4],ce=await a(game,!0)
if("rematch"===K)return async function(game,e,n){const a=[0,1,0,0],i={...n[am]},r={...i[bw]},s=e[az]?.[a_]?.[ab],o=r[s],l=g(e[a4])
if(!o||null==l||e[aM][a2](e=>t[ag](e[an]))||n[b3]?.Recovery?.pending||n[b3]?.[bS]||n[b3]?.[a8]||i[aY]?.[bo]?.hold||n[b4]?.now?.close)return{spent:a}
const c=[],d={},u={...i[b5]},m=new Map,w=new Set
for(const t of o){if(!C(l,t[a4]))continue
if(l-t[a4]<120){c[aC](t)
continue}const n=t.token,r=e[aG][bb](e=>n?e[an]===n:e[a_]?.[ab]===t.id)
if(!r||cG===r.side){c[aC](t)
continue}if(!T(r))continue
if(n){if(r[a_]||bi!==r.of?.[ak]||r.of[ab]!==t.id||i[cp]?.[n]||r[ba]?.["Wounded at"]!==y(t[a4])||$(r)!==t.hp||(r[ba][bn]??null)!==t.st)continue}else if(ai!==r[a_][ak]||g(u[t.id])!==t[a4]||w.has(t.id))continue
if(!m.has(t.id)){if(m.size>=12){c[aC](t)
continue}m.set(t.id,await game.files(n?"Monster":br).get(t.id)),a[1]++}const o=m.get(t.id)
if(!o||o[ad]!==t.id)continue
const k=n?I(o,r):o,b=n?t.hp:k.hp,v=n?t.st:k[bn]
if(!(k[ax]>0)||null==b||b<=-k[ax]||r.out&&b>0||!n&&(P(k)||!["alive","dying"][ag](k[aL])||![bq,"deployed","seconded"][ag](k[af]||bq)))continue
const _=n?String(r[ba][ar]||"")[bv](","):k[ar]||[],S=n?{hp:b,stamina:v,max_hp:k[ax],max_stamina:k[aF],health_increment:k[aR],stamina_increment:k[b7],flaw_files:k[bp]}:k,{hp0:x,st0:j,newHp:N,newSt:R}=p(S,2,1,f(_),_[a2](e=>h[aK](e)),{}),O={}
if(N>x&&(O.hp=N),null!=v&&R>j&&(O[bn]=R),n){if(d[n]={details:{...O,"Wounded at":null}},x<=0&&O.hp>0)for(const[e,a]of Object[aW](i[cH]||{})){const r=a.wounded[bb](e=>e.at===s&&e.id===t.id&&e.token===n&&g(e[a4])===t[a4])
if(r){i[cH]={...i[cH],[e]:{...a,ready:a.ready+1,wounded:a.wounded[aj](e=>e!==r)}}
break}}}else w.add(t.id),Object[ch](O)[aa]&&(await k[aE](O),a[3]++),k.hp>=k[ax]&&k[bn]>=k[aF]?delete u[t.id]:u[t.id]=e[a4]
bG===r.out&&x<=0&&O.hp>0&&((d[r[an]]||={}).out=null)}return Object[ch](d)[aa]&&(await game.currentState.update({people:d}),a[0]++),c[aa]!==o[aa]&&(c[aa]?r[s]=c:delete r[s],Object[ch](r)[aa]?i[bw]=r:delete i[bw],i[b5]=u,await n[aE]({marks:i}),a[3]++),{spent:a}}(game,re,ce)
if(K||X||Y||Z)return async function(game,e,n,{by:a,defeat_id:s,defeat:o,victor:l},c){const d=await i(game,aI),h=e=>({tell_them:e,next_call:null,run_again:null})
if(aD!==a||!s||d?.id!==s||![cx,aU,"leave"][ag](o))return h("No matching defeat. Run Do First.")
if(d.ready)return h("The victors' decision already stands. Run Do First.")
const u=e[b3]||{},f=e[b4]?.now
if(u.Recovery?.pending||u[bS]||[aB,"Fight spot"][a2](e=>game.currentTurn-u[e]?.n<=2)||f?.on||f?.close||f?.start||f?.next||n[aM][a2](e=>t[ag](e[an])))return h("Finish the current conflict and its recovery first. Run Do First.")
if(d[b_]&&(o!==d[b_]||l&&l!==d.victor))return h("Finish the saved decision first. Run Do First.")
const p=async()=>{const e={...d,gone:!0,ready:!0,result:d[cq]?d[b_]:"leave"}
return await r(game,aI,e),{...h("The opportunity has passed. Continue the present scene."),ready:!0,result:e.result,gone:!0,dead:!!d[ap]}}
if(JSON[au](n[a4]||null)!==JSON[au](d[cE]))return p()
if(d.at?d.at!==n[az]?.[a_]?.[ab]:d[az]!==(n[az]?.[an]||""))return p()
if(null!=d[a$]&&d[a$]!==(n[co]||""))return p()
const m=t=>((e,t,n)=>t[aG][bb](t=>t[a_]?t[a_][ab]===e.id&&(bi!==e.type||e[an]===t[an]):t[an]===e[an]&&t.of?.[ab]===e.of&&(bc===e.type?n?.[t[an]]?.id===e.id:e.id===e.of)))(t,n,e[am]?.[cp]),g=d[aP][aj](e=>j(m(e))),y=d.victor||l||(1===g[aa]?g[0][an]:null),w=g[bb](e=>e[an]===y),k=w&&await async function(game,e){const t=M[e.type],n=t&&await game.files(t).get(e.id)
if(!A(e,n))return null
let a=n[bT]
return"NPC"!==t||a||!e.of&&!n[bi]||(a=(await game.files("Monster").get(e.of||n[bi]))?.level),{level:a,faction:br===t?n.primaryFaction:"NPC"===t?n[bU]:null}}(game,w)
if(!k){if(d[bV]?.[aa])return I(aU===o?"The victors took prisoners here. The roundup has ended.":"The attempt to finish off the fallen has ended.")
if(d[b_]||!g[aa])return p()
const e=new Set
for(const[t,n]of Object[aW](M)){const a=g[aj](e=>e!==w&&e.type===t)
if(!a[aa])continue
const i=await game.files(n).getMany(a.map(e=>e.id))
a.forEach((t,n)=>{A(t,i[n])&&e.add(t)})}return e.size?(e.size!==d[aP][aa]&&(d[aP]=g[aj](t=>e.has(t)),await r(game,aI,d)),h(F(d))):p()}const b=m(w)[an]
d[b_]=o,d.victor=w[an],d[bV]||=[],d.next||=0
let v=0
const _={},S=[],x={}
for(;d.next<d[aO][aa]&&v<4&&(!v||Date.now()-c<900);){const e=d[aO][d.next++],t=m(e)
if(v++,!t||ap===t.out||aw===t.out||bF===t.side||e.player!==!!t[ao])continue
const n=await game.files("Character").get(e.id)
if(!(!n||n[ad]!==e.id||P(n)||aw===n[af]||n.hp>e.after||n[aJ]?.[aN]!==e.rest)){if((d[cq]||=[])[aC](t[an]),aU===o)await n[aE]({operationAvailability:aw}),_[t[an]]={out:aw},S[aC](n[cC]),x[n[ad]]=k[bU]?.[ab]||null,d[bV][aC](t[an]+" is in custody.")
else if(cx===o)if(e.hp<0&&e.hp>-e.max&&k[bT]&&e[bT]&&!e.rising){const a=n.kit_files?.[a2](e=>e?.keywords?.[ag]("revive-revive-fruit")),i=await scripts.fightRoster({by:"f5x",fate:{name:t[an],attacker:b,after:e.hp,max:e.max,safe:k[bT]-e[bT]>=5,...a?{}:{sheet:n[aq]}}})
if(i[ap]&&a){d[bV][aC]("Apply the Revive-Revive Fruit's one return and any costs for "+t[an]+" before ruling on final death. Check whether it was already spent.")
continue}if(d[bV][aC](t[an]+(i[ap]?" dies.":cI)),i[bx][a7]("Deathblow")&&(d.rolls||=[])[aC](i[bx]),i[ap]){await n[aE]({hp:-n[ax],operationAvailability:ap}),_[t[an]]={out:ap},t[ao]&&(d[ap]=!0),n.kit_files?.[a2](e=>e?.keywords?.[ag]("devil-fruit"))&&d[bV][aC]("Run Loot with source freed, owner "+n[aq]+" and key "+JSON[au](n[aq]+" dies")+bH)
continue}}else d[bV][aC](t[an]+cI)
n.hp<=0?(d[bG]||=[])[aC](t[an]):aU!==o&&bG===t.out&&(_[t[an]]={out:null})}}if(S[aa]&&k[bU]?.[ab]){const e=await game.files("Faction").get(k[bU])
if(e?.[ad]===k[bU][ab]){const t=[...e[cw]||[]]
for(const e of S)e&&!t[a2](t=>t.slug===e)&&t[aC]({slug:e,held_at:n[az]?.[an]||"At the scene",taken_turn:game.currentTurn})
t[aa]!==(e[cw]||[])[aa]&&await e[aE]({prisoners:t})}}if(S[aa]&&await r(game,a1,{...await i(game,a1),...x}),d.next<d[aO][aa])return Object[ch](_)[aa]&&await game.currentState.update({people:_}),d[a$]=n[co]||"",await r(game,aI,d),{tell_them:"The decision is still being applied. Wait to tell it.",run_again:"Run World Update again with defeat_id "+JSON[au](d.id)+", victor "+JSON[au](d.victor)+" and defeat "+d[b_]+bH}
if(!d[cq])return p()
for(const e of g)_[m(e)[an]]={side:cG}
const $=b+" holds "+d[cq][bh](aZ)+" in custody here."
return I(aU===o?$[aa]<=300?$:b+" holds the prisoners here in custody.":cx===o?"After the defeat, "+b+" tried to finish off the fallen. The fighting has stopped.":b+" leaves the beaten crew where they fell. The fight is over.",_)
async function I(e,t){return await game.currentState.update({purpose:e,...t&&{people:t}}),delete d[a$],await r(game,aI,{...d,ready:!0,result:o}),{tell_them:e+(d[bV][aa]?bR+d[bV][bh](bR):"")+(d.rolls?.[aa]?" Table talk only. "+d.rolls[bh](bR):"")+" Open the changed scene here. Describe the aftermath from outside the fallen party."+(d[bG]?.[aa]?" Still down — "+d[bG][bh](aZ)+". After the optional card, show how help could reach them. Wait for safe care before any further rest.":""),ready:!0,result:o,dead:!!d[ap]}}}(game,ce,re,{by:K,defeat_id:X,defeat:Y,victor:Z},ee)
const de=ce[b3]?.Recovery||{applied:[],pending:null,queue:[],conditions:[]},he=de.pending
let ue=b(re)+"@"+(re[a4]?.[bC]||re[a4]||"")
const fe=re[aM][bb](e=>t[ag](e[an])),pe=fe&&fe[aX][bb](e=>"Fight ID"===e[bC]),me=(await game.messages()).at(-1),ge="player"===me?.role&&me.turn>=game.currentTurn-1?me:null
let ye=!1
const we=!(n||B||x||G||(z||Q||[])[aa])
if(!he&&!fe&&ge&&(we||B||al===n||aA===n)){const e=de[bm][bb](e=>e.said===ge.turn),t=we&&await async function(e,t,n){const a=e[aG][bb](e=>e[ao]),i=String(t?.[bx]||"")[ac]()[av](/[‘’]/g,"'"),r=g(e[a4])
if(!a||![a[an],a[a_]?.[an]][ag](t?.[ai])||t.truncated||/\bwake\b/[aK](i))return null
let s=!1,o=!1,l=!1
const c=new Set,d=/^\s*["“]([^"“”]*)["”]\s*$/[cn](i)?.[1],h=(d??i[av](/["“][^"”]*["”]/g,bH))[bv](/(?<=[!?;\n]|\.(?!\d))/),u=e=>e[av](/let's/g,"let us")[av](/'ll\b/g," will")[av](/\bi'm\b/g,"i am")[av](/\bwe're\b/g,"we are")[av](/[^a-z0-9'-]+/g,bR)[cm](),f=!n&&function(e,t,n){const a=e[bv](/(?<=[!?;\n]|\.(?!\d))/)[aj](t)
let i=0
const r=(e,t)=>(+e||(/^an?$/[aK](e)?1:W.indexOf(e)))*(/^week/[aK](t)?7:1)
for(const e of a){if(/\?/[aK](e))return null
const s=t(e),o=E[cn](s),l=!o&&!n&&1===a[aa]&&H[cn](s)
if(o||l){if(i||o&&(!/\b(?:sleep|rest|camp|recover|relax|stay)(?:ing)?\b/[aK](o[1][av](J,""))||n&&!U[aK](e)))return null
if(i=o?r(o[2],o[3]):r(l[1],l[2]),!(i>0&&i<=7))return null}else{if(i&&/^(?:then|after that|afterwards)\b/[aK](s)&&!/\b(?:days?|nights?|weeks?|hours?|minutes?|morning|noon|midday|evening|midnight|tonight|tomorrow|dawn|dusk|sunrise|sunset|clock|[ap]m|now|again|maybe|if|until|till|before|but|instead|actually|rest|sleep|not?)\b|n't\b/[aK](s))continue
if(!/^(?:i (?:say|grin|smile|nod|laugh)|good ?night|yes|yeah|ok|okay|(?:i am|we are)(?: all)?(?: so| very)? (?:tired|exhausted|hurt|wounded))$/[aK](s)&&!e[bv](/,|\band\b/).map(t)[aj](Boolean).every(e=>q[aK](e)))return null}}return i?{pause:al,hours:24*i}:null}(d??i[av](/["“][^"”]*["”]/g,e=>/\?|\b(?:no|not|wait|but|first|then we leave)\b|n't\b/[aK](e)?" x?.":bH),u,null!=d)
if(f)return f
for(const e of h){const t=u(e),n=!/\?/[aK](e)&&(null==d?L[0][cn](t)||L[1][cn](t):U[aK](e)&&L[0][cn](t))
if(n)l=!1
else if(t&&!/^(?:good ?night|sleep well|sweet dreams|(?:then )?in the morning|(?:the )?next morning|tomorrow)\b/[aK](t)){if(/\?|\b(?:hours?|minutes?|noon|midnight|until|till|sleep|rest|bed|camp)\b/[aK](t+e[aT](-1)))return null
l=!0}if(!n)continue
const[,a,i,r]=n,h=i&&(+i||(/^an?$/[aK](i)?1:W.indexOf(i)))
if(i&&!(h>0&&h<=48))return null
if(h)c.add(h)
else if(r||!/^rest$|some rest|take a/[aK](a))s=!0
else{if(!/take a/[aK](a))return null
o=!0}}const[p=(s?0:o?1:-1)]=c
return l||p<0||c.size>1||p&&p<6&&s?null:{pause:p&&p<6?aA:al,...(p||!p&&null!=r&&r%1440>=300&&r%1440<720)&&{hours:p||8}}}(re,ge,!!ce[am]?.[bI])
if(e&&(we||e.heard)&&(al!==t?.pause||!e.note[a7]("meal:")||e.heard))return{duplicate:!0,pause_id:e[bx],tell_them:"The rest the player asked for is already given. Continue the scene.",next_call:null,run_again:null}
t&&(({pause:n,hours:B}=t),ye=!0)}let ke=!1
n||!B||he||(n=B>=6?al:aA),n||!fe||he||(n=ah,ke=!0)
const be=x?String(x)[cm]():null
ne=be||(pe&&ah===n?pe[bx]+"-rest":null)
const ve=!fe&&!/-rest$/[aK](ne||"")&&ce[am]?.[aY]?.[bo]?.paid,_e=ve&&(he?he[0]===ve[aA]:ve.t===Number(game.currentTurn||0)),Se=ve&&!x&&re[a4]&&ve[a4]===re[a4]
if((_e||Se)&&!he&&!B&&(!n||ah===n))return{duplicate:!0,tell_them:"This scene's recovery was already recorded. Health and Stamina stay as they are.",next_call:null,run_again:null}
if(!he||ne&&he[0]!==ne){const e=(e,t)=>e.note===t+":"+ue||ah===t&&!!re[a4]&&/-rest$/[aK](e[bx])&&/^breather:/[aK](e.note)&&e.note.endsWith("@"+re[a4]),t=de[bm][bb](t=>ne?t[bx]===ne:!fe&&e(t,n))
if(t){const e=g(re[a4])
if(t===de[bm][0]&&Number[cF](t.untimed)&&t.untimed<game.currentTurn&&aA===n&&!he&&!fe&&!x&&B>0&&B<6&&null!=e&&C(e,e+60*B)){const n=y(e+60*B),a={text:t[bx],note:"meal:"+b(re)+"@"+n,state:bB,...ge&&{said:ge.turn,...ye&&{heard:ye}}}
return await game.currentState.update({time:n}),await ce[aE]({jobs:{...ce[b3],Recovery:{...de,applied:[a,...de[bm][aT](1)]}}}),{duplicate:!0,pause_id:t[bx],tell_them:"The meal already applied. Only the time changed to "+n+bH,next_call:null,run_again:null}}return{duplicate:!0,pause_id:t[bx],tell_them:"This pause already applied. Recovery and Time stay as they are. Continue the scene.",next_call:null,run_again:null}}if(he)throw new Error('Another rest is still being applied. Run Rest and Recover again with pause_id: "'+he[0]+'". Then run this one.')
if(!n&&de[bm][a2](t=>e(t,ah)))return{duplicate:!0,tell_them:"The short rest here is already given (Fight gives it when it closes a fight). Go on with the scene. Give hours only when the crew really rests.",next_call:null,run_again:null}
if(!n)throw new Error('Say how long the rest is. Run Rest and Recover again with hours: <whole hours> (6 or more is a night, three days are 72). If the player gave no length, ask them: hours, days, or until morning. After a chase, a Challenge or a fight ended with break_off, run it with pause: "breather" and no hours. When Fight closed the fight, the crew has already rested.')
ne=ne||"rest-"+game.currentTurn+"-"+n,ah===n&&!B&&re[aG][a2](e=>e[ao]&&e.out&&ap!==e.out)&&(B=1)}else[ne,n,B,N]=he,te=de.queue.map(([e,t])=>({name:e,kind:cl===t||aV===t?t:t?bk:aO,key:ne})),ie={cook:de.cook||null,medic:de[aV]||null,done:(de[bB]||[])[aT](),got:de.got},Q=de[ar]
if(!te){const r=B||(al===n?8:0),s=al!==n||B?w(re[a4],r):function(e){const t=w(e,8),n=/\bday\s+(\d+)\D+(\d{1,2}):\d{2}\s*(am|pm)?/i[cn](String(e||""))
return t&&n&&!k(t)?(n[3]?Number(n[2])%12+(/pm/i[aK](n[3])?12:0):Number(n[2]))<6?t:bX+(Number(n[1])+1)+", 7:00 am":t}(re[a4])
s&&(le=s)
const o=r?s?"Time: "+s+(s===w(re[a4],r)?" ("+r+" hours later).":" (the next morning)."):"Move the time "+r+" hours on.":null
let l=z&&z[aa]?z[aT]():[]
const c=[],d=re[aG]||[],h=ah===n&&d[aa],u=(re[aM][bb](e=>"Party"===e[an])?.[aX]||[])[aj](e=>cJ===e[cg]&&bN!==e[bC]).flatMap(e=>(e[aW]||[]).map(e=>e.ref))[aj](e=>e?.[an]),f=e=>String(e)[cm]()[ac](),p=new Set(h?u[aj](e=>!d[a2](t=>e[ab]?t[a_]?.[ab]===e[ab]:f(t[an])===f(e[an]))).map(e=>f(e[an])):[]),m=e=>p.has(f(e[an]))||G&&e[a_]?.[an]?e[a_]?.[an]:e[an]
if(l[aa]){if(c[aC](...l[aj](e=>p.has(f(e)))),l=l[aj](e=>!p.has(f(e))),!l[aa])return{tell_them:"Not here, so no breather: "+c[bh](aZ)+bH,next_call:null,run_again:null}}else{const t=e=>l[a2](t=>f(t)===f(e)),a=e=>{!e||p.has(f(e))||t(e)||l[aC](e)}
for(const e of d)e[ao]&&a(m(e))
for(const e of u){const n=e[an]
t(n)||c[ag](n)||(p.has(f(n))?c[aC](n):l[aC](n))}const i=ah===n&&fe?.[an]===e&&fe[aX][bb](e=>"order"===e[cg])?.[aW]
for(const e of d){if(i?.[aa]&&!i[a2](t=>t[an]===e[an]))continue
const t=e[a_]&&(e[a_][ak]||e[a_][cK])
cy!==e.side||e.of||!e[a_]||t&&ai!==t||a(m(e))}}if(!l[aa])throw new Error("Nobody to rest: no Party tracker and no names. Run Rest and Recover again with pause: "+n+' and who: ["<each name>"].');(ce[b4]?.affected?.[aa]||re[aG][a2](e=>e[ba]?.[b9]||e[ba]?.[bZ]))&&(await scripts.fightMoves({by:"f5x",timed:JSON[au]({end:!0})}),ce=await a(game,!0))
const v={}
for(const e of re[aM])t[ag](e[an])&&(v[e[an]]=null)
const _=fe?await game.currentState.turnOrder():null,S={}
_?.[bJ]===e&&(se={at:re[az]?.[a_]?.[ab]||null},ah===n&&pe?.[bx]&&(se.rematch=function(e,t,n,a){const i=g(e[a4])
if(null==i||!e[az]?.[a_]?.[ab])return
const r=[],s=R(n)
for(const n of e[aG])if(T(n)&&s(n))if(ai===n[a_]?.[ak]){const e=n[a_][ab]
e&&g(t[am]?.[b5]?.[e])===i&&r[aC]({id:e,time:i})}else if(!n[a_]&&bi===n.of?.[ak]&&n.of[ab]&&!t[am]?.[cp]?.[n[an]]){const e=$(n)
if(null==e||n.out&&e>0)continue
const t=y(i)
r[aC]({id:n.of[ab],token:n[an],time:i,hp:e,st:n[ba]?.[bn]??null}),(a[aG]||={})[n[an]]={details:{"Wounded at":t}}}return{time:i,rows:r,at:O(e,t)?.back||e[az][a_][ab]}}(re,ce,_,S)),ah===n&&G&&G===pe?.[bx]&&!await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[az]?.[a_]?.[ab]&&(await i(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e[a4])}(game,re)&&(oe=function(t,n,a,i,r){const s=n[b4]?.now?.close
if(!i||!s?.lost||s.id!==i||!s.saw||a?.[bJ]!==e||/\b(?:spar(?:ring)?|practice (?:bout|fight)|friendly (?:duel|match|bout|fight)|training (?:bout|fight|match)|tournament|combat trials|retreat|withdrawal)\b/i[aK](t[co]||""))return null
const o=R(a),l=[],c=[]
for(const e of t[aG]){const t=e[an],a=e.of?.[ab],i=e[a_]
if(o(e))if(e[ao]||cy===e.side)ai!==i?.[ak]||ap===e.out||l[a2](e=>e.id===i[ab])||l[aC]({name:t,sheet:i[an]||t,id:i[ab],player:!!e[ao]})
else if(j(e)){const r=n[am]?.[cp]?.[t]?.id,s=i?.[ab]||r||a
s&&c[aC]({name:t,id:s,...ai===i?.[ak]&&{sheet:i[an]||t},type:i?.[ak]||(r?bc:e.of[ak]),...a&&{of:a}})}}if(!c[aa]||!l[aa]||!t[aG][a2](e=>e[ao]&&o(e)))return null
const d=O(t,n)
return{id:i,turn:r,time:t[a4]||null,place:(d?d[an]:t[az]?.[an])||"",at:d?.back||t[az]?.[a_]?.[ab]||null,party:l,winners:c,ready:!1}}(re,ce,_,G,game.currentTurn)))
const x=_?_[aW][aj](e=>ai===e[bj]?.[a_]?.[ak]).map(e=>m(e[bj]))[aj](e=>e&&!p.has(f(e))):[]
_&&t[ag](_[bJ])&&(S.turnOrder=null,delete v[_[bJ]]),Object[ch](v)[aa]&&(S[aM]=v),s&&(S[a4]=s,ue=b(re)+"@"+s),Object[ch](S)[aa]&&await game.currentState.update(S)
const I=l.map(e=>String(e)[ac]()),C=x[aj](e=>!I[ag](String(e)[ac]()))[aT](0,15)
te=l.map(e=>({name:String(e),kind:aO,key:ne}))[bK](C.map(e=>({name:String(e),kind:bk,key:ne}))),ae={trackers_ended:Object[ch](v)[bK](_&&t[ag](_[bJ])?[_[bJ]]:[]),time:o,away:c}}let xe=he&&de.origin
if(xe?.[aD]&&(xe=JSON.parse(JSON[au](xe))),!xe){const e=(re[aG]||[])[bb](e=>e[ao]),t=e?.[a_]?.[ab],a=new Set([e?.[an],e?.[a_]?.[an]][aj](Boolean).map(e=>String(e)[ac]())),i=[]
if(al===n){const e=new Set,n=new Set,r=(r,s,o)=>{const l=bc===s?bc:ai,c=String(o||"")[ac]()
r&&r===t||c&&a.has(c)||(r?e.has(r):!c||n.has(c))||(r&&e.add(r),c&&n.add(c),i[aC]({...r&&{id:r},type:l,name:o||""}))},s=new Set(te[aj](e=>aO===e[cg]).map(e=>String(e[an])[ac]()))
for(const e of re[aM][bb](e=>"Party"===e[an])?.[aX]||[])if(cJ===e[cg]&&bN!==e[bC])for(const t of e[aW]||[]){const e=t.ref,n=e?.[ab]||e?.[a_]?.[ab]||e?.[a_],a=e?.[ak]||e?.[a_]?.[ak]||ai
if(![ai,bc][ag](a))continue
const i=(re[aG]||[])[bb](t=>n&&t[a_]?.[ab]===n||e?.[an]&&String(t[an])[ac]()===String(e[an])[ac]());(i||e?.[an]&&s.has(String(e[an])[ac]()))&&r(n||i?.[a_]?.[ab],i?.[a_]?.[ak]||a,e?.[an]||i?.[a_]?.[an]||i?.[an])}for(const e of re[aG]||[]){if(e[ao]||cy!==e.side||!e[a_])continue
const t=e[a_][ak]||e[a_][cK]||ai;[ai,bc][ag](t)&&r(e[a_][ab],t,e[a_][an]||e[an])}}if(xe={place:ue,clock:le,turn:Number(game.currentTurn||0),...ge&&{said:ge.turn,heard:ye},...se&&{battle:se},...oe&&{defeat:oe},...i[aa]>=2&&{crew:i},out:ah===n&&B>=1&&re[aG][a2](e=>e[ao]&&e.out&&ap!==e.out)},ah!==n){const e=ce[am]?.[aY],t=function(e){const t=(e[aG]||[])[aj](e=>!e.hidden||"unseen"!==e.hidden.how)
return{place:e[az]&&{name:e[az][an],file:e[az][a_]||null},time:e[a4],present:t.map(e=>e[an]),who:t[aj](e=>!e[ao]&&e[a_]&&[ai,bc][ag](e[a_][ak])).map(e=>e[an]),facts:[]}}(re)
xe.event=e?.record&&e.record[az]?.[an]===t[az]?.[an]?S(e.record,t):t}}le=xe[cE]
let $e=null
const Ie=re[aG][bb](e=>e[ao])?.[a_]?.[ab],je=[],Ce=[],Te=[],Ne=[],Re=[],Oe=[],Pe=[],Fe=ah===n&&!B&&/-rest$/[aK](ne)
let De=0,Me=0,Ae=Date.now()
const We=aA===n||al===n&&B>=24
if(We&&!ie.got){const e=(e,t)=>(e[ar]||[])[a2](e=>!/ \(fight\)$/[aK](e)&&t[aK](e)),t=[],n=xe[aD]&&xe[aD][aO][bK](xe[aD][aP])
for(const a of await game.files("Character").getMany(te[aj](e=>aO===e[cg]).map(e=>n?.[bb](t=>t.sheet===e[an])?.id||e[an]))){const n=String(a?.[aJ]?.[aN]||"")
if(!a||ap===a[aL]||ap===a[af]||n[ag](bM)&&n[bv](bM)[0]===ne)continue
const i=e(a,/^(no food|hungry|starving$)/i),r=e(a,/^(no water|parched)/i);(i||r)&&t[aC]([a[aq],i,r])}const a=t[aj](e=>e[1])[aa],i=t[aj](e=>e[2])[aa],{took:r}=t[aa]?await scripts.sailPlan({by:"sail",ship:"",restock:{food:-a,water:-i,fed:1}}):{}
let s=r?r.food:a,o=r?r.water:i
ie.got=Object.fromEntries(t.map(([e,t,n])=>[e,[+(!t||s-- >0),+(!n||o-- >0)]]))}for(;De<te[aa]&&(!ae||Ae-ee<900);){const e=te[aT](De,De+(Fe?2:1)),t=xe[aD]&&xe[aD][aO][bK](xe[aD][aP]),a=await game.files("Character").getMany(e.map(e=>t?.[bb](t=>t.sheet===e[an])?.id||e[an]))
if(!Fe&&(De||ae)&&Date.now()-ee>=1700)break
De+=e[aa],Ie&&($e=a[bb](e=>e?.[ad]===Ie)||$e),Pe[aC](...e[aj]((e,t)=>!a[t]).map(e=>e[an]))
const s=a[aj]((t,n)=>t&&aO===e[n][cg])
for(const e of s)await D(game,ce,re,e,Fe&&(e=>!xe[aD]||xe[aD][aO][a2](t=>t.id===e)))
const o=xe[aD]
if(o)for(const e of a[aj](Boolean))(P(e)||e.hp<=0||[aw,ca][ag](e[af]))&&(o[aP]=o[aP][aj](t=>t.id!==e[ad]))
for(const t of a[aj]((t,n)=>t&&cl===e[n][cg]))(t[ay]||[])[a2](e=>cv===e.key)||(t[ar]||[])[a2](e=>h[aK](String(e)))||f(t[ar]||[])||(await t[aE]({stamina:t[aF],temporary_effects:(t[ay]||[])[bK]([m(ie.cook)])}),je[aC](t[aq]+": well fed by "+ie.cook+" (Hearty Cooking): Stamina "+t[aF]+"/"+t[aF]+", +1 Valor at the next fight's start"))
for(const t of a[aj]((t,n)=>t&&aV===e[n][cg])){if((t[ar]||[])[a2](e=>h[aK](String(e))||/hungry|no food|^starving$/i[aK](String(e))))continue
const e=Math.min(u(t[ax]),u(t.hp)+u(t[aR]))
await t[aE]({hp:e})
const n=o?.[aO][bb](e=>e.id===t[ad])
n&&(n.after=t.hp),je[aC](t[aq]+": treated by "+ie[aV]+" (Field Medic): Health "+e+"/"+u(t[ax]))}for(const e of s){if(ap===e[aL]||ap===e[af]){je[aC](e[aq]+": dead, no recovery")
continue}const t=e[aJ]||{},a=String(t[aN]||""),s=a[ag](bM)?a[bv](bM)[0]:"",c=a[ag](bM)?a[bv](bM)[aT](1)[bh](bM):a,g=s&&/\|([134])$/[cn](c),y=g?c[aT](0,-2):c
if(s===ne){je[aC](e[aq]+": already rested for this pause, nothing changed")
continue}const w=N||t.scene_id||"",k=w&&y===w?g?Number(g[1]):/:night$/[aK](s)?4:/:meal$/[aK](s)?3:1:_e&&ve.ids[ag](e[ad])?1:0,b=al===n?4:aA===n?3:1,S=(e[ar]||[]).map(String)
let x=S[aj](e=>!/ \(fight\)$/[aK](e))
const $=[]
let I=!1
if(We){const t=e=>x[a2](t=>e[aK](t)),a=t(/^(no food|hungry|starving$)/i),i=t(/^(no water|parched)/i),[r,s]=(ie.got||{})[e[aq]]||[1,1],o=r&&t(/^starving/i),l=r&&s&&t(/^(no food|hungry|no water|parched)/i)
I=(a||i)&&r&&s&&x[ag](a5),x=x[aj](e=>!(r&&/^(no food|hungry|starving)/i[aK](e)||s&&/^(no water|parched)/i[aK](e))),o&&x[aC]("Starving (until a night's rest)"),r&&s?(l||o)&&$[aC]((o&&aA===n?"fed: Hungry ends, Starving ends after a night's rest":"fed and watered: shortage ends")+(I?"; the collapse ends":"")):Ce[aC](e[aq]+" (no "+(r?"Water":s?"Food":"Food or Water")+" aboard)")}const j=f(x),C=x[a2](e=>h[aK](e))
if(aA===n&&!ie.cook&&d(e,"hearty-cooking")){ie.cook=e[aq]
for(const t of ie[bB])t!==e[aq]&&te[aC]({name:t,kind:cl,key:ne})}if(al!==n&&!ie[aV]&&d(e,"field-medic")){ie[aV]=e[aq]
for(const t of ie[bB])t!==e[aq]&&te[aC]({name:t,kind:aV,key:ne})}al===n||ie[bB][ag](e[aq])||ie[bB][aC](e[aq]),al===n&&x[a2](e=>/^starving \(until/i[aK](e))&&(x=x[aj](e=>!/^starving \(until/i[aK](e)),$[aC]("rested: Starving ends"))
let{hp0:T,st0:R,maxSt:O,newHp:P,newSt:F,note:D,fed:M}=p(e,b,k,j,C,ie)
if(I&&(P=Math.max(P,u(e[aR]))),P>0&&x[ag](a5)){x=x[aj](e=>a5!==e),I||$[aC]("Incapacitated ends")
const t=await i(game,cb)||[],n=t[aj](t=>t!==e[aq])
n[aa]<t[aa]&&await r(game,cb,n[aa]?n:null)}const A={hp:P,stamina:F,valor:e[bg],temporary_effects:M?[m(ie.cook)]:[],scene_state:{...t,technique_uses:{},overdrives_used:[],card_marks:l(t,ce),last_recovery_scene:ne+bM+w+bM+Math.max(k,b)}},W=(e[ay]||[])[aa]
Object.assign(A,await v(0,e))
const L=[]
if(Q&&Q[aa]&&x[aa]){const e=Q.map(e=>String(e)[ac]())
for(const t of x)e[ag](t[ac]())&&L[aC](t)
x=x[aj](t=>!e[ag](t[ac]()))}x[bh](bM)!==S[bh](bM)&&(A[ar]=x)
const E=o?.[aO][bb](t=>t.id===e[ad])
E&&aw!==e[af]&&(E.hp=T,E.max=u(e[ax]),E[bT]=e[bT]||0,E.rising=(e[ar]||[])[ag]("Rising"))
const H=T,q=R
await _(e,A),u(e.hp)>u(e[ax])&&(await e[aE]({hp:u(e[ax])}),P=u(e[ax]))
const J=P>H?"+"+(P-H):P<H?"at max":"+0",U=F>q?"+"+(F-q):F<q?"at max":"+0",B=A[bl]?"; form back to "+e[a9]:"",z=(W?cj+W+" scene effect(s)":"")+(L[aa]?cj+L[bh](aZ):"")+($[aa]?bA+$[bh](bA):"")+(D?bA+D:"")
E&&E.max&&(E.after=e.hp,E.rest=e[aJ]?.[aN]),Ne[aC](e),Te[aC]({n:e[aq],hp:[H,P,u(e[ax])],st:[q,F,O]}),je[aC](e[aq]+bR+J+" Health ("+P+"/"+u(e[ax])+"), Stamina "+U+" ("+F+"/"+O+"), Valor "+e[bg]+B+z),e[bz]>0&&e.experience>=e[bz]&&Re[aC](e[aq]+bR+e.experience+"/"+e[bz]+" XP (level "+e[bT]+" -> "+(e[bT]+1)+")")}const c=a[aj]((t,n)=>t&&bk===e[n][cg])
for(const e of c){if(!e)continue
const t={};(e[ay]||[])[aa]&&(t[ay]=[]),Object.assign(t,await v(0,e))
const n=e[aJ]||{};(Object[ch](n.technique_uses||{})[aa]||(n.overdrives_used||[])[aa]||(n.card_marks||[])[aa])&&(t[aJ]={...n,technique_uses:{},overdrives_used:[],card_marks:l(n,ce)}),Object[ch](t)[aa]&&(await _(e,t),u(e.hp)>u(e[ax])&&await e[aE]({hp:u(e[ax])}),Oe[aC](e[aq]))}const g=Date.now()
if(Me=Math.max(Me,g-Ae),Ae=g,Ae-ee+Me>900||De>=6)break}const Le=te[aT](De),Ee=Le[aa]>0||De>0&&Ae-ee>=1200
if(!Ee&&xe[aD]){const e=xe[aD]
e[cE]=xe[cE]||null,e[aO]=e[aO][aj](e=>e.max&&null!=e.after),e[aO][aa]&&e[aP][aa]||delete xe[aD]}const He=Ee?de[bm]:[{text:ne,note:n+":"+xe[az],state:bB,...ah!==n&&null!=xe.said&&{said:xe.said,...xe.heard&&{heard:!0}},...aA===n&&!B&&null!=g(xe[cE])&&{untimed:game.currentTurn}},...de[bm]],qe=ah===n?aA:aA===n?al:null,Je=qe&&!Ee?$e||await game.playerCharacter():null
await c(ce,{me:Je,applied:He,pause:[ne,n,B??null,N||null],queue:Le,more:Ee,conditions:Q||[],meal:ie,origin:xe,rested:Ne,clearMoves:ae?.[bs][ag](e),clearChecks:ae&&re[aM][a2](e=>"Challenge Meter"===e[an])})
let Ue=[],Be=null
if(!Ee&&al===n&&!xe[aD]){const e=Number((/^Day (\d+)/i[cn](String(le?.[bC]??le??""))||[0,0])[1])
if(e>0&&(xe.crew||[])[aa]>=2&&ce[am]?.[cr]!==e&&Date.now()-ee<900)try{const t=new Map,n=new Map
for(const e of Ne)e&&e[ad]!==Ie&&(e[ad]&&t.set(e[ad],e),e[aq]&&n.set(String(e[aq])[ac](),e))
const a=[],i=[],l=[]
for(const e of xe.crew){const r=e.id&&t.get(e.id)||e[an]&&n.get(String(e[an])[ac]())
r?a[aC]({f:r,type:e.type||ai}):bc===e.type?l[aC](e):i[aC](e)}const c=async(e,t,n)=>{if(!n[aa])return
const i=n.map(e=>e.id?{referenceId:e.id,fileTypeSlug:t}:e[an])
for(const n of await game.files(e).getMany(i))n&&n[ad]!==Ie&&a[aC]({f:n,type:t})}
await c(br,ai,i),await c("NPC",bc,l),Ue=await async function(e,t){const n=e[aj](e=>e?.f&&ap!==e.f[aL]&&ap!==e.f[af])
if(n[aa]<2||!t)return[]
const a=bX+t+": shared camp and watch",i=e=>e&&("hostile"===e[aS]||"ended"===e[aS]),r=e=>(e?.[cz]||[])[a2](e=>String(e)[ag](a)),l=e=>i(e)||r(e)?null:(e?.trust||0)<2?"trust":(e?.[bL]||0)<2?bL:null
let c=null
for(let e=0;e<n[aa];e++)for(let t=e+1;t<n[aa];t++){const a=n[e],r=n[t]
if(a.f[ad]===r.f[ad])continue
const s=(a.f[aQ]||[])[o(a.f[aQ],r.f)],d=(r.f[aQ]||[])[o(r.f[aQ],a.f)]
if(i(s)||i(d))continue
const h=l(s),u=l(d)
if(!h&&!u)continue
const f=(s?.trust||0)+(s?.[bL]||0)+(d?.trust||0)+(d?.[bL]||0),p=Math.min(s?.trust||0,d?.trust||0);(!c||f<c.score||f===c.score&&p<c.lowT)&&(c={a,b:r,ka:h,kb:u,score:f,lowT:p})}if(!c)return[]
const d=[]
for(const[e,t,n]of[[c.a,c.b,c.ka],[c.b,c.a,c.kb]]){if(!n)continue
const i=e.f,l=t.f,c=(i[aQ]||[])[aT](),h=o(c,l),u={referenceId:l[ad],slug:l[cC],fileTypeSlug:t.type},f=h<0?{person:u,name:l[aq],status:bd,bond:bD,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...c[h],history:(c[h][cz]||[])[aT]()}
if(r(f))continue
f[bj]||(f[bj]=u),f[an]=l[aq],f.bond||(f.bond=bD),f[aS]&&"heard of"!==f[aS]||(f[aS]=bd)
const p=f[n]||0,m=Math.min(2,p+1)
m!==p&&(f[n]=m,f[cz]=s(f[cz],a),h<0?c[aC](f):c[h]=f,await i[aE]({relationships:c}),d[aC](i[aq]+" about "+l[aq]+" ("+n+bR+p+"->"+m+")"))}return d}(a,e),Ue[aa]&&await r(game,cr,e)}catch(e){Be="Camp bond skipped: could not update companion bond."}}const ze=re[aM][bb](e=>bt===e[an]),Qe={}
let Ve=null
Ee||al!==n||(Ve=B>=24?(B>=48?Math[b8](B/24)+" days have":"A day has")+" passed here: say so in your reply"+(w(le,1)?", and that it is "+String(le)[av](/^.*, /,""):"")+bH:!w(le,1)||k(le)?"A night has passed here: say in your reply that the night passed and morning came.":"The long rest is over and it is "+String(le)[av](/^.*, /,"")+": say that hour in your reply.")
let Ge=null
const Ke=xe.out
if(!Ee&&(aA===n||al===n||Ke)){const e=ze&&(ze[aX]||[])[bb](e=>bO===e[bC]),t=e&&String(e[bx]||"")[cm](),a=t&&!/^not set$/i[aK](t)?t:null
Ge=(Ke?"The player's character was out for "+B+" hour"+(B>1?"s":"")+". ":"")+(al===n||B>=6?(B>=48?Math[b8](B/24)+" days passed":B>=24?"A day passed":al!==n||w(le,1)&&!k(le)?"Hours passed":"A night passed")+", and the opposition used it. One enemy or rival of "+(a||cc)+" completes a full step of their plan off screen: do what the Episode tracker's If the player does nothing says, or move them where their goal takes them.":"An hour passed. One enemy or rival of "+(a||cc)+" takes a small step off screen: they scout, gather, close in or send word.")+" Show it in this reply as its own last paragraph, starting with the bold word Meanwhile: one or two sentences of what the player's character sees, hears or is told. The first move against someone the player cares about is a warning they can still act on, not a loss."}let Xe=null
if(!Ee){const e=ze
if(e){const t=(e,t)=>"list"===e[cg]&&e[bC]===t,n=e[aX].findIndex(e=>t(e,"Done")||t(e,"Just finished")),a=[],i=new Set
let r=e[aX].map(e=>{if(!t(e,ck)&&!t(e,"Side quests"))return e
const n=[]
for(const t of e.items||[]){const e=String(t[bx]||"")[cm]()[ac]()
bB===t.state||"failed"===t.state?a[aC](t):i.has(e)||(i.add(e),n[aC](t))}return{...e,items:n}})
const s=n>=0&&e[aX][n].items||[],o=new Set,l=[]
for(const e of a.reverse()[bK](s)){const t=String(e[bx]||"")[cm]()[ac]()
o.has(t)||(o.add(t),l[aC](e))}const c={...n>=0?e[aX][n]:{kind:"list"},label:"Done",items:l[aT](0,8)}
if(n>=0?r=r.map((e,t)=>t===n?c:e):a[aa]&&(r=r[bK]([c])),JSON[au](r)!==JSON[au](e[aX])){const{name:t,...n}=e
Qe[bt]={...n,fields:r},a[aa]&&(Xe="Moved to Done on the Quest log: "+a.map(e=>e[bx])[bh](" | ")[aT](0,300)+bH)}const d=r[bb](e=>t(e,ck))
d&&!(d.items||[])[a2](e=>"open"===e.state||!e.state)&&(Xe=(Xe?Xe+bR:"")+"The Main quest has no open step: add the next one from the active Arc's question.")}}let Ye=null,Ze=null,et=null
const tt=ce[am]?.[bI]&&ce[b3]?.[cd]
if(!(Ee||al===n&&tt)){const e=al===n,t=ze,a=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[bb](e=>bt===e[an])||{})[aX]||[],i=n&&n[an]?n[an]:String((a[bb](e=>bO===e[bC])||{})[bx]||"")[cm]()
return!i||/^not set$/i[aK](i)?null:game.files("Arc").get(i)}(game,ce[am],t?[t]:[])
if(e&&a)if((a[cL]||[])[aa])bd!==a[aS]&&cs!==a[aS]?Ye="Follow Do First for the closed season's World Update and successor.":a[cL].every(e=>b0===e[aS])&&(Ye="Run World Update with season true: it closes the season and offers its card.")
else if(bd!==a[aS]&&cs!==a[aS])Ye="Arc check: "+a[aq]+" is "+(a[aS]||"not active")+". Open the next season in this reply: follow New sea: turn the Arc from step 2."
else{const e=(a.resolution_conditions||[]).map((e,t)=>t+1+") "+String(e)[cm]())[bh](bA)
Ye="Arc check, "+a[aq]+" (open since day "+(a.opened_day??"?")+"). Question: "+String(a[cM]||b1)[cm]()+". It ends when one of these is true: "+(e||b1)+". Rule now from what happened in play. If one is true or the question is answered, follow New sea: turn the Arc in this reply. If none is, write the Arc's currentSituation new with update(): one short paragraph, where things stand today and what is in motion."}if(a){const t=(e,t)=>{const n=String(e||"")[av](/\s+/g,bR)[cm]()
return n[aa]>t?n[aT](0,t-1).trimEnd()+"…":n},n=a&&a[cL]||[],i=n[bb](e=>e&&b0!==e[aS])||null,r=i?function(e,n,a,i){const r=cA+n[bY]+" of "+a
return n[cB]?[[bE,t(e,158)],[bf,t(r+aZ+n.title+" ("+n[az]+"), draft: "+n.what_happens,158)],["Cast",t((n.cast||[])[bh](aZ),158)],[ct,t((n.opponents||[])[bh](aZ)||"Nobody to fight in this episode.",158)],[a6,t(n.if_ignored,158)],[bu,t("The choice: "+String(n.choice||"")[av](/^The choice:\s*/i,""),158)],[bP,t("Possible ending: "+n.cliffhanger,158)],...i?[[b2,t(i,158)]]:[]]:[[bE,t(e,158)],[bf,r+", Not written yet."],[bu,"Not written yet. Run Plan Season with no input before play."],...i?[[b2,t(i,158)]]:[]]}(a[cM],i,n[aa],a.currentSituation):[[bE,"No season planned."],[bf,aH],["Cast",aH],[ct,aH],[a6,aH],[bu,aH],[bP,aH]],s=re[aM][bb](e=>"Episode"===e[an]),o=s?r.map(([e])=>String(((s[aX]||[])[bb](t=>t[bC]===e)||{})[bx]||""))[bh](bM):null,l=(s?.[aX]||[])[bb](e=>"Rewrite first"===e[bC])
if(i?.[cB]&&l&&l[bx][a7](cA+i[bY]+bR)&&r.splice(7,1,[l[bC],l[bx]]),s?.[aX]?.[aa]===r[aa]&&o===r.map(e=>e[1])[bh](bM)||(Qe.Episode={hidden:!0,lasts:"game",fields:r.map(([e,t])=>({kind:bx,label:e,text:t}))},et="The Episode tracker is rewritten"+(i?" from "+a[aq]+", episode "+i[bY]:": no season is planned")+bH),e&&i&&bd===a[aS]){const e=n[aj](e=>e&&!1===e[cB]&&b0!==e[aS])[aa],t=" Run Plan Season with review true for episode "+i[bY]+". Answer its episode_check from this scene and follow its next_call."
Ze=String(a[cM]||"")[a7]("Skeleton:")?"The season is rolled but its first question is not answered. Answer it now, in this reply: run Plan Season with no input and do what its result says.":e?e+" episodes of the season are not written out. Write them now, in this reply: run Plan Season with no input, then run Plan Season with episodes: the unwritten episodes it asks for, up to 4 in one call."+(!1===i[cB]?"":t):"Episode check."+t}}}Object[ch](Qe)[aa]&&await game.currentState.update({trackers:Qe})
const nt=!Ee&&xe[aD],at=Je&&ap!==Je[aL]&&ap!==Je[af]&&u(Je.hp)<=0?Je[aq]+" is still down ("+u(Je.hp)+"/"+u(Je[ax])+" Health)"+(nt?bH:": run Rest and Recover with pause "+qe+" next."):null,it=ah===n?fe?"Breather after the fight":"Breather":aA===n?"Meal and rest":"Night's rest",rt=[ke?"No pause was given and a fight just ended, so this is a breather.":null,je[aa]?it+": "+je[bh](bA)+bH:null,Ue[aa]?"Camp bond: "+Ue[bh](bA)+bH:Be,Ce[aa]?"The meal could not be made for "+Ce[bh](aZ)+": the shortage stays.":null,at,ae&&ae.away[aa]?"Not here, so no "+(ah===n?ah:"rest")+": "+ae.away[bh](aZ)+bH:null,Pe[aa]?"No sheet for "+Pe[bh](aZ)+": not rested.":null,Oe[aa]?"Scene effects ended for "+Oe[bh](aZ)+bH:null,ae&&ae[bs][aa]?"Ended: "+ae[bs][bh](aZ)+bH:null,ae?ae[a4]:null,Re[aa]?Re[bh](bA)+" can level up: offer Apply level-up after the scene.":null,Le[aa]?Le[aa]+" still to rest.":Ee?"Recovery paid. Finish the scene checks.":null,Ve,Xe,Ye,Ze,et,nt?ce[b3]?.[aB]?"After Fight brings everyone back, run Do First for the victors' decision.":F(nt):Ge][aj](Boolean),st=Ee||nt?null:al===n?ce[b3]?.[cd]?.started?"Run World Update with night: true. Follow next_call.":"Run World Update with night: true as your last call.":at?"Run Rest and Recover with pause "+qe+bH:null
return!Ce[aa]||st||Ee||rt[aC]("Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock."),{tell_them:rt[bh](bR),next_call:st,run_again:Ee?'Run Rest and Recover again with pause_id: "'+ne+'".':null,pause_id:ne,pause:n,recovered:je,healed:Te[aa]?Te:null,ready_for_level_up:Re[aa]?Re:null}}})

