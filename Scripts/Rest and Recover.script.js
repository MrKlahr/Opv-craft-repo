// $craft {"referenceId":"01a1e335-8ada-782c-b71d-5fa7bd9bf70c","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="toLowerCase",ad="$referenceId",af="operationAvailability",ag="includes",ah="breather",ai="character",aj="filter",ak="fileTypeSlug",al="night",am="marks",an="name",ao="isPlayer",ap="dead",aq="$name",ar="conditions",au="stringify",av="captured",aw="max_hp",ax="temporary_effects",ay="place",az="meal",aA="Fight return",aB="push",aC="defeat",aD="update",aE="max_stamina",aF="replace",aG="people",aH="None yet.",aI="Defeat",aJ="scene_state",aK="vital_status",aL="trackers",aM="last_recovery_scene",aN="party",aO="winners",aP="relationships",aQ="health_increment",aR="status",aS="slice",aT="capture",aU="medic",aV="entries",aW="test",aX="fields",aY="Scene cast",aZ=", ",a$="pendingPurpose",a_="file",a0="base_image",a1="Captors",a2="some",a3="Defeat update",a4="time",a5="Incapacitated",a6="If the player does nothing",a7="startsWith",a8="World update",a9="lasting_form",ba="details",bb="find",bc="npc",bd="active",bf="This episode",bg="starting_valor",bh="join",bi="monster",bj="person",bk="fighter",bl="active_form",bm="applied",bn="stamina",bo="recovery",bp="flaw_files",bq="available",br="Character",bs="trackers_ended",bt="Quest log",bu="Next beat",bv="Rematch",bw="text",bx="xp_next_level",bz="; ",bA="done",bB="label",bC="New acquaintance",bD="Question",bE="enemy",bF="down",bG="tracker",bH="concat",bI="affection",bJ="|",bK="Player faction",bL="Current season",bM="A sign to show",bN="split",bO="skill_files",bP=" ",bQ="Start a Fight",bR="level",bS="faction",bT="lines",bU=".",bV="fast-healing",bW="Day ",bX="number",bY="Fight Weaken",bZ="defense_roll_bonus",b$="chosen",b_="played",b0="none written",b1="Last outcome",b2="jobs",b3="fight",b4="Wounded",b5="skill",b6="stamina_increment",b7="Fight Boost",b8="neutralized",b9="Down at sea",ca="this island",cb="Sail voyage",cc="update_key",cd="kind",cf="keys",cg="effective_skills",ch="; cleared ",ci="Main quest",cj="fed",ck="trim",cl="floor",cm="purpose",cn="Promoted",co="touched",cp="Camp bond",cq="resolving",cr="Opponents",cs=":yes",ct="well-fed",cu="prisoners",cv="kill",cw="ally",cx="history",cy="Episode ",cz="written",cA="$slug",cB="finale:",cC="clock",cD="exec",cE="isSafeInteger",cF="neutral",cG="Reserves",cH=" lives.",cI="records",cJ="$fileTypeSlug",cK="episodes",cL="question"
const e="Valor combat",t=[e,"Challenge Meter"],n="Script Memory",a=async(game,e)=>await game.files(n).get(n)||(e?await game.files(n).create({name:n,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),i=(game,e)=>(async(game,e,t)=>{const n=await a(game,!1),i=n&&n[am]&&n[am][t]
return null==i?null:JSON.parse(JSON[au](i))})(game,0,e),r=(game,e,t)=>async function(game,e,t,n){const i=await a(game,!0),r={...i&&i[am]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await i[aD]({[e]:r})}(game,am,e,t)
function s(e,t){let n=[...e||[],t]
for(;n[aa]>3;){const e=n[0]+bz+n[1]
n=[e[aa]>600?e[aS](0,599).trimEnd()+"…":e,...n[aS](2)]}return n}function o(e,t){const n=t[ad],a=String(t[cA]||"")[ac](),i=String(t[aq]||"")[ac]()
return(e||[]).findIndex(e=>e&&(e[bj]?.[ab]?e[bj][ab]===n:e[bj]?.slug?String(e[bj].slug)[ac]()===a:String(e[an]||"")[ac]()===i))}function l(e,t){const n=t[am]||{},a=t[b2]?.[a8]||n[a3],i=n[a8],r=n["Season finale"],s=n.Politics,[o,l]=String(n["World offer"]||"")[bN](bJ),c=[n["Sea offer"]||{turn:0},{turn:n[aI]?.offered||0,key:n[aI]?.key},...Object.values(n["World departures"]||{}),{turn:Number(o),key:"after "+l+" at turn "+o}].sort((e,t)=>t.turn-e.turn)[0],d=a?.key||c.turn&&c.turn>=(i?.turn||0)&&c.key
return(e.card_marks||[])[aj](e=>d&&d!==i?.key&&(e==="wu:"+d+cs||e==="wu:"+d+":no")||r?.[cc]&&!r[bA]&&(e===cB+r[cc]+cs||e===cB+r[cc]+":no")||s?.key&&e[a7]("pol:"+s.key+":"))}async function c(e,{applied:t,pause:n,queue:a,more:i,conditions:r,meal:s,origin:o,rested:c,clearChecks:d,clearMoves:f,me:h}){const u={applied:t[aS](0,12),pending:i?n:null,queue:a.map(e=>[e[an],cj===e[cd]||aU===e[cd]?e[cd]:bk===e[cd]]),conditions:r,...i?{origin:o}:{},...a[aa]&&(s.cook||s[aU]||s[bA][aa]||s.got)?{cook:s.cook,medic:s[aU],done:s[bA],got:s.got}:{}},p={jobs:{...e[b2],Recovery:u}}
d&&delete p[b2].Checks,f&&e[b3]?.moves&&(p[b3]={...e[b3]},delete p[b3].moves)
const m=e[am]?.[aY]
if(i&&m?.[bo]?.paid?.t===o.turn){const t={...m[bo],paid:{...m[bo].paid,meal:n[0]}}
p[am]={...e[am],"Scene cast":{...m,recovery:t}}}else if(!i&&m?.[bo]){const{recovery:t,...n}=m
p[am]={...e[am],"Scene cast":n}}if(!i&&o.event?.who?.[aa]){const t=x(e[am]?.["Scene end"],{...o.event,t:o.turn})
p[am]={...p[am]||e[am],"Scene end":t}}if(c[aa]&&e[am]?.[b4]){const t={...e[am][b4]}
for(const e of c)e[ad] in t&&(e.hp>=e[aw]&&e[bn]>=e[aE]?delete t[e[ad]]:t[e[ad]]=o[cC]||null)
p[am]={...p[am]||e[am],Wounded:t}}if(o.battle&&!i){const t=o[aC]
p[am]={...p[am]||e[am]}
const{rematch:n}=o.battle,a=n?.at||o.battle.at
if(a&&n){const e={...p[am][bv]}
for(const[t,i]of Object[aV](e))e[t]=i[aj](e=>j(e[a4],n[a4])&&!n.rows[a2](n=>e.id===n.id&&(!n.token||t===a&&e.token===n.token))),e[t][aa]||delete e[t]
n.rows[aa]&&(e[a]=[...e[a]||[],...n.rows]),Object[cf](e)[aa]?p[am][bv]=e:delete p[am][bv]}const i=e[am]?.[aI]
if(i?.ready||delete p[am][aI],t?.[aN][aa]&&t[aO][aa]){i?.ready&&!i.gone&&null!=i.offered&&i.key==="defeat:"+i.id&&!p[am][a3]&&l(h?.[aJ]||{},e)[ag]("wu:"+i.key+cs)&&(p[am][a3]={key:i.key,place:i[ay]}),p[am][aI]=t
const n=e[b2]?.[aA]
n?.back&&n.back===t.at&&n.at===o.battle.at&&(p[b2][aA]={...n,lost:!0})}}await e[aD](p)}const d=(e,t)=>(e[bO]||[])[a2](e=>e&&e.key===t)||(e[cg]||e.skills||[])[a2](e=>e&&e[b5]&&(e[b5].slug===t||e[b5][cA]===t)),f=/parched|thirst|dehydrated|no water/i,h=e=>{const t=Number(String(e??"")[bN]("/")[0][ck]())
return Number.isFinite(t)?t:0},u=e=>e[a2](e=>/hungry|no food|^starving$/i[aW](e))
function p(e,t,n,a,i,r){const{min:s,max:o,ceil:l,floor:c}=Math,d=3===t&&r.cook&&!i&&!a,f=h(e.hp),u=h(e[aw]),p=h(e[bn]),m=h(e[aE]),g=h(e[aQ]),y=h(e[b6])
let w=f,k=p,b=""
const v=e=>{b=b?b+bz+e:e}
if(i)b="thirst: rest restores nothing"
else if(4===t)w=a?f:u,k=a?s(m,p+l((m-p)/2)):m,a&&(b="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),i=a?0:e*g,c=a?l(e*y/2):e*y
w=s(u,f+i+(r[aU]&&!a&&e?g:0)),r[aU]&&!a&&e&&(b="treated by "+r[aU]+" (Field Medic): +1 Health Increment"),k=s(m,p+c),a&&(b="hungry: no Health, half Stamina"),n>0&&v("already recovered this scene")}if(d&&(k=m,v("well fed by "+r.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!i&&0===n&&(e[cg]||e.skills||[])[a2](e=>e&&e[b5]&&(bV===e[b5].slug||bV===e[b5][cA]||/^fast healing$/i[aW](String(e[b5][an]||e[b5][aq]||""))))&&w<u){const e=l(1.5*g)
w=s(u,w+e),v("Fast Healing +"+e+" Health")}if(w>f&&(e[bp]||[])[a2](e=>e&&"slow-healing"===e.key)){const e=c((w-f)/2)
v("Slow Healing: half the Health back (+"+e+", not +"+(w-f)+")"),w=f+e}return{hp0:f,st0:p,maxSt:m,newHp:w,newSt:k,note:b,fed:d}}const m=e=>({key:ct,kind:"other",source:"Hearty Cooking ("+e+")",expires:"the next rest",stat_adjustments:[{stat:bg,amount:1}]})
function g(e){const t=e?.[bB]??e,n="string"==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cD](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ac]()?12:0))
const i=60*(24*+n[1]+a)+ +n[3]
return r=i,Number[cE](r)&&r>=0?i:null
var r}function y(e){const t=e%1440,n=Math[cl](t/60)
return bW+Math[cl](e/1440)+aZ+(n%12||12)+":"+String(t%60).padStart(2,"0")+bP+(n<12?"am":"pm")}function w(e,t){const n=String(e||""),a=/\bday\s+(\d+)/i[cD](n),i=/(\d{1,2}):(\d{2})\s*(am|pm)?/i[cD](n)
if(!a||!i||!t)return null
const r=60*(i[3]?Number(i[1])%12+(/pm/i[aW](i[3])?12:0):Number(i[1]))+Number(i[2])+60*t,s=Number(a[1])+Math[cl](r/1440),o=r%1440,l=Math[cl](o/60)
return bW+s+aZ+((l+11)%12+1)+":"+String(o%60).padStart(2,"0")+bP+(l<12?"am":"pm")}const k=e=>/\b(?:[5-9]|1[01]):\d\d am$/[aW](String(e||""))
function b(e){const t=e[ay],n=t&&(t[a_]&&(t[a_][ab]||t[a_].slug)||t[an])||"here"
return String(n)[ac]()[aS](0,90)}async function v(game,e){const t={}
return e[bl]&&e[a9]&&e[bl]!==e[a9]?(t[bl]=e[a9],e[a0]&&e[a0].url&&(t.image=e[a0],t[a0]={}),t):t}async function _(e,t){const n={}
for(const e of[a0,"image"])e in t&&(n[e]=t[e],delete t[e])
if(await e[aD](t),Object[cf](n)[aa])try{await e[aD](n)}catch(e){if(e&&"WAITING_FOR_PLAYER"===e.code)throw e}}function S(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n("facts")}}function x(e,t){return e?e.next?{...e,next:x(e.next,t)}:e[ay]&&t[ay]&&e[ay][an]!==t[ay][an]?{...e,next:t}:{...S(e,t),t:e.t,ok:e.ok||t.ok}:t}const $=e=>{const t=e&&e[ba]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cD](n??"")
return bX==typeof n?n:a?+a[1]:null}
function I(e,t){const n=t?.[ba],a=n?.leader,i={}
if(a>0&&"flunky"===e?.npc_type){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[a_]&&e&&(n?.[b7]||n?.[bY])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bN](aZ))if(t){const[e,n]=t[bN](bP)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bO]=t("Fight skills",e[bO]),i[bp]=t("Fight flaws",e[bp]),i.defense=n["Fight Defense"]??e.defense,i.resistance=n["Fight Resistance"]??e.resistance,i.move=n["Fight Move"]??e.move,i[bZ]=(e[bZ]||0)+(n["Fight Defense rolls"]||0)}return Object[cf](i)[aa]?Object.create(e,Object.fromEntries(Object[aV](i).map(([e,t])=>[e,{value:t}]))):e}const C=e=>e&&!e[ao]&&bE===e.side&&!e.out&&($(e)??1)>0,j=(e,t)=>null!=e&&null!=t&&Math[cl](e/1440)===Math[cl](t/1440),T=e=>e&&!e[ao]&&bE===e.side&&(!e.out||bF===e.out),N=e=>e&&!e[a_]&&e.of?.[ab]&&e.of[ab]+bJ+e[an][ac]()[aF](/ \d+$/,"")
function R(e){const t=new Set(e[aV].map(e=>e[an][ac]())),n=new Set(e[aV].map(e=>N(e[bj]))[aj](Boolean))
return e=>t.has(e[an][ac]())||n.has(N(e))}function O(e,t){const n=t[b2]?.[aA]
return n?.back&&n.at&&n.at===e[ay]?.[a_]?.[ab]?n:null}const P=e=>ap===e[af]||ap===e[aK]||e[aw]>0&&e.hp<=-e[aw]
function F(e){return"The victors decide by motive and opportunity. Pick one of "+e[aO].map(e=>e[an])[bh](aZ)+". Run World Update with defeat_id "+JSON[au](e.id)+", victor their full name and defeat kill, capture or leave. Keep that decision with the victors."}async function D(game,e,t,n,a){const s=n[ad]
if(av===n[af]){const e=t[aG][bb](e=>e[a_]?.[ab]===s)
if(!e||bE===e.side||e.out&&bF!==e.out||a&&!a(s))return
if(!a&&/ in custody\.?$| in custody here\.$/[aW](t[cm]||"")){const e=await i(game,aI)
if(aT===e?.result&&!e[aO]?.[a2](e=>e.id===s)&&(e.at?e.at===t[ay]?.[a_]?.[ab]:e[ay]===(t[ay]?.[an]||"")))return}await n[aD]({operationAvailability:bq})}if(!e[am]?.[a1]||!(s in e[am][a1]))return
const{[s]:o,...l}=await i(game,a1)||{},c=o&&await game.files("Faction").get(o),d=c?.[cu]||[],f=d[aj](e=>e.slug!==n[cA])
f[aa]<d[aa]&&await c[aD]({prisoners:f}),await r(game,a1,Object[cf](l)[aa]?l:null)}const M={character:"Character",npc:"NPC",monster:"Monster"},A=(e,t)=>t&&t[ad]===e.id&&!P(t)&&![av,b8][ag](t[af])&&!(ai===e.type&&t.hp<=0),W="zero one two three four five six seven eight nine ten eleven twelve".split(" "),L=(()=>{const e="(?: (?:will|am going to|are going to|want to|would like to|decide to|just|now|then|all|both|finally))*",t="(?!(?:until|till|til|for|in|hours?|minutes?|days?|few|while|moment|bit|morning|evening|night|then|and)\\b)\\w+",n="(?: (?:here|there|together|soundly|well|now))?(?: (?:at|in|on|aboard|under|by) (?:the|our|my|a) "+t+"(?: "+t+"){0,2})?(?: (?:here|together|tonight))?",a="(?:(?:for )?(\\w+) hours?|((?:until|till|til) (?:the )?(?:next )?(?:morning|dawn|daybreak|sunrise|sunup)|(?:until|till|til) tomorrow(?: morning)?|(?:(?:for|through) )?the (?:whole )?night|all night|overnight))"
return[RegExp("^(?:(?:ooc|and|then|so|now|tonight|ok|okay) )*(?:i|we|let us|the (?:whole )?crew)"+e+"(?: (?:go|head|walk|return|get|climb|lie|crawl|eat|lock|close|check|find|say)(?: "+t+"){0,6} (?:and then|and|then)(?: (?:i|we))?"+e+")? (go to sleep|go to bed|(?:am|are) going to bed|fall asleep|fall into bed|get some sleep|sleep|make camp|spend the night|get some rest|take a (?:short |quick )?(?:rest|nap|break)|rest)"+n+"(?: "+a+")?$"),RegExp("^(?:(sleep|rest)"+n+" )?"+a+"$")]})(),H=/^\W*(?:(?:so|now|ok|okay)\W+)*(?:let's|i'll|i'm going to) (?!take)/
export default defineScript({description:"Rests the Party and allies here: heals by the pause (breather +1 increment, meal +3, night to full), resets Valor, ends scene effects, forms and the fight and Challenge trackers, applies Hungry and Parched, says who can level up. Give hours (6+ a night, less a meal), or pause breather after a chase, a Challenge or break_off. It moves the scene's time itself. On run_again pass only pause_id.",beforeNarrationTrigger:"A chase, a Challenge or a broken-off fight ends, or the party rests, sleeps, eats, gets medical care or feasts.",input:{loss:{type:"string",optional:true,description:"Leave out. Fight sends its ID on a loss."},by:{type:"string",optional:true,description:"Leave out. Only Fight and World Update send this."},defeat_id:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},defeat:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},victor:{type:"string",optional:true,description:"Leave out. Only World Update sends this."},pause:{type:"string",enum:["breather","meal","night"],optional:true,description:"breather: after a chase, Challenge or break_off. meal: medical care. night: banquet. Leave out when hours is given."},pause_id:{type:"string",optional:true,description:"Only the one a script gave you: on run_again, or with Fight's call for a breather. Else leave it out."},recovery_scene:{type:"string",optional:true,description:"Leave out. Only when a meal follows a breather in one scene: the same ID for both."},hours:{type:"integer",optional:true,minimum:1,maximum:168,description:"How long the rest lasted. Three days: 72. The script moves the time. A night with no hours ends in the morning."},who:{type:"array",items:{type:"string"},optional:true,description:"Who rests, by name. Default: the Party and allies with a sheet here; a breather skips Party members elsewhere."},clear_conditions:{type:"array",items:{type:"string"},optional:true,description:"Scene-length conditions to clear, e.g. Held, Aflame."},mid_conflict:{type:"boolean",default:false,description:"true when the conflict continues after this pause (a chase into a boarding fight): no recovery is given."}},async run({pause:n,pause_id:x,recovery_scene:N,hours:q,who:E,clear_conditions:J,mid_conflict:U,loss:z,by:B,defeat_id:Q,defeat:V,victor:G},{game}){const K=Date.now()
let X=null,Y=null,Z=null,ee={cook:null,medic:null,done:[]}
if(U)return{tell_them:"No recovery: the conflict continues after this pause.",next_call:null,run_again:null}
x&&(x=function(e){const t=String(e||"")[ck]()[aF](/\|/g,"-")
if(t[aa]<=50)return t
let n=2166136261
for(let e=0;e<t[aa];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return t[aS](0,42).trimEnd()+"-"+(n>>>0).toString(36)}(x)),N&&(N=String(N)[aF](/\|/g,"-")[ck]()[aS](0,35))
const te=await game.currentState.get()
let ne,ae,ie=te[a4],re=await a(game,!0)
if("rematch"===B)return async function(game,e,n){const a=[0,1,0,0],i={...n[am]},r={...i[bv]},s=e[ay]?.[a_]?.[ab],o=r[s],l=g(e[a4])
if(!o||null==l||e[aL][a2](e=>t[ag](e[an]))||n[b2]?.Recovery?.pending||n[b2]?.[bQ]||n[b2]?.[a8]||i[aY]?.[bo]?.hold||n[b3]?.now?.close)return{spent:a}
const c=[],d={},h={...i[b4]},m=new Map,w=new Set
for(const t of o){if(!j(l,t[a4]))continue
if(l-t[a4]<120){c[aB](t)
continue}const n=t.token,r=e[aG][bb](e=>n?e[an]===n:e[a_]?.[ab]===t.id)
if(!r||cF===r.side){c[aB](t)
continue}if(!T(r))continue
if(n){if(r[a_]||bi!==r.of?.[ak]||r.of[ab]!==t.id||i[cn]?.[n]||r[ba]?.["Wounded at"]!==y(t[a4])||$(r)!==t.hp||(r[ba][bn]??null)!==t.st)continue}else if(ai!==r[a_][ak]||g(h[t.id])!==t[a4]||w.has(t.id))continue
if(!m.has(t.id)){if(m.size>=12){c[aB](t)
continue}m.set(t.id,await game.files(n?"Monster":br).get(t.id)),a[1]++}const o=m.get(t.id)
if(!o||o[ad]!==t.id)continue
const k=n?I(o,r):o,b=n?t.hp:k.hp,v=n?t.st:k[bn]
if(!(k[aw]>0)||null==b||b<=-k[aw]||r.out&&b>0||!n&&(P(k)||!["alive","dying"][ag](k[aK])||![bq,"deployed","seconded"][ag](k[af]||bq)))continue
const _=n?String(r[ba][ar]||"")[bN](","):k[ar]||[],S=n?{hp:b,stamina:v,max_hp:k[aw],max_stamina:k[aE],health_increment:k[aQ],stamina_increment:k[b6],flaw_files:k[bp]}:k,{hp0:x,st0:C,newHp:N,newSt:R}=p(S,2,1,u(_),_[a2](e=>f[aW](e)),{}),O={}
if(N>x&&(O.hp=N),null!=v&&R>C&&(O[bn]=R),n){if(d[n]={details:{...O,"Wounded at":null}},x<=0&&O.hp>0)for(const[e,a]of Object[aV](i[cG]||{})){const r=a.wounded[bb](e=>e.at===s&&e.id===t.id&&e.token===n&&g(e[a4])===t[a4])
if(r){i[cG]={...i[cG],[e]:{...a,ready:a.ready+1,wounded:a.wounded[aj](e=>e!==r)}}
break}}}else w.add(t.id),Object[cf](O)[aa]&&(await k[aD](O),a[3]++),k.hp>=k[aw]&&k[bn]>=k[aE]?delete h[t.id]:h[t.id]=e[a4]
bF===r.out&&x<=0&&O.hp>0&&((d[r[an]]||={}).out=null)}return Object[cf](d)[aa]&&(await game.currentState.update({people:d}),a[0]++),c[aa]!==o[aa]&&(c[aa]?r[s]=c:delete r[s],Object[cf](r)[aa]?i[bv]=r:delete i[bv],i[b4]=h,await n[aD]({marks:i}),a[3]++),{spent:a}}(game,te,re)
if(B||Q||V||G)return async function(game,e,n,{by:a,defeat_id:s,defeat:o,victor:l},c){const d=await i(game,aI),f=e=>({tell_them:e,next_call:null,run_again:null})
if(aC!==a||!s||d?.id!==s||![cv,aT,"leave"][ag](o))return f("No matching defeat. Run Do First.")
if(d.ready)return f("The victors' decision already stands. Run Do First.")
const h=e[b2]||{},u=e[b3]?.now
if(h.Recovery?.pending||h[bQ]||[aA,"Fight spot"][a2](e=>game.currentTurn-h[e]?.n<=2)||u?.on||u?.close||u?.start||u?.next||n[aL][a2](e=>t[ag](e[an])))return f("Finish the current conflict and its recovery first. Run Do First.")
if(d[b$]&&(o!==d[b$]||l&&l!==d.victor))return f("Finish the saved decision first. Run Do First.")
const p=async()=>{const e={...d,gone:!0,ready:!0,result:d[co]?d[b$]:"leave"}
return await r(game,aI,e),{...f("The opportunity has passed. Continue the present scene."),ready:!0,result:e.result,gone:!0,dead:!!d[ap]}}
if(JSON[au](n[a4]||null)!==JSON[au](d[cC]))return p()
if(d.at?d.at!==n[ay]?.[a_]?.[ab]:d[ay]!==(n[ay]?.[an]||""))return p()
if(null!=d[a$]&&d[a$]!==(n[cm]||""))return p()
const m=t=>((e,t,n)=>t[aG][bb](t=>t[a_]?t[a_][ab]===e.id&&(bi!==e.type||e[an]===t[an]):t[an]===e[an]&&t.of?.[ab]===e.of&&(bc===e.type?n?.[t[an]]?.id===e.id:e.id===e.of)))(t,n,e[am]?.[cn]),g=d[aO][aj](e=>C(m(e))),y=d.victor||l||(1===g[aa]?g[0][an]:null),w=g[bb](e=>e[an]===y),k=w&&await async function(game,e){const t=M[e.type],n=t&&await game.files(t).get(e.id)
if(!A(e,n))return null
let a=n[bR]
return"NPC"!==t||a||!e.of&&!n[bi]||(a=(await game.files("Monster").get(e.of||n[bi]))?.level),{level:a,faction:br===t?n.primaryFaction:"NPC"===t?n[bS]:null}}(game,w)
if(!k){if(d[bT]?.[aa])return I(aT===o?"The victors took prisoners here. The roundup has ended.":"The attempt to finish off the fallen has ended.")
if(d[b$]||!g[aa])return p()
const e=new Set
for(const[t,n]of Object[aV](M)){const a=g[aj](e=>e!==w&&e.type===t)
if(!a[aa])continue
const i=await game.files(n).getMany(a.map(e=>e.id))
a.forEach((t,n)=>{A(t,i[n])&&e.add(t)})}return e.size?(e.size!==d[aO][aa]&&(d[aO]=g[aj](t=>e.has(t)),await r(game,aI,d)),f(F(d))):p()}const b=m(w)[an]
d[b$]=o,d.victor=w[an],d[bT]||=[],d.next||=0
let v=0
const _={},S=[],x={}
for(;d.next<d[aN][aa]&&v<4&&(!v||Date.now()-c<900);){const e=d[aN][d.next++],t=m(e)
if(v++,!t||ap===t.out||av===t.out||bE===t.side||e.player!==!!t[ao])continue
const n=await game.files("Character").get(e.id)
if(!(!n||n[ad]!==e.id||P(n)||av===n[af]||n.hp>e.after||n[aJ]?.[aM]!==e.rest)){if((d[co]||=[])[aB](t[an]),aT===o)await n[aD]({operationAvailability:av}),_[t[an]]={out:av},S[aB](n[cA]),x[n[ad]]=k[bS]?.[ab]||null,d[bT][aB](t[an]+" is in custody.")
else if(cv===o)if(e.hp<0&&e.hp>-e.max&&k[bR]&&e[bR]&&!e.rising){const a=n.kit_files?.[a2](e=>e?.keywords?.[ag]("revive-revive-fruit")),i=await scripts.fightRoster({by:"f5x",fate:{name:t[an],attacker:b,after:e.hp,max:e.max,safe:k[bR]-e[bR]>=5,...a?{}:{sheet:n[aq]}}})
if(i[ap]&&a){d[bT][aB]("Apply the Revive-Revive Fruit's one return and any costs for "+t[an]+" before ruling on final death. Check whether it was already spent.")
continue}if(d[bT][aB](t[an]+(i[ap]?" dies.":cH)),i[bw][a7]("Deathblow")&&(d.rolls||=[])[aB](i[bw]),i[ap]){await n[aD]({hp:-n[aw],operationAvailability:ap}),_[t[an]]={out:ap},t[ao]&&(d[ap]=!0),n.kit_files?.[a2](e=>e?.keywords?.[ag]("devil-fruit"))&&d[bT][aB]("Run Loot with source freed, owner "+n[aq]+" and key "+JSON[au](n[aq]+" dies")+bU)
continue}}else d[bT][aB](t[an]+cH)
n.hp<=0?(d[bF]||=[])[aB](t[an]):aT!==o&&bF===t.out&&(_[t[an]]={out:null})}}if(S[aa]&&k[bS]?.[ab]){const e=await game.files("Faction").get(k[bS])
if(e?.[ad]===k[bS][ab]){const t=[...e[cu]||[]]
for(const e of S)e&&!t[a2](t=>t.slug===e)&&t[aB]({slug:e,held_at:n[ay]?.[an]||"At the scene",taken_turn:game.currentTurn})
t[aa]!==(e[cu]||[])[aa]&&await e[aD]({prisoners:t})}}if(S[aa]&&await r(game,a1,{...await i(game,a1),...x}),d.next<d[aN][aa])return Object[cf](_)[aa]&&await game.currentState.update({people:_}),d[a$]=n[cm]||"",await r(game,aI,d),{tell_them:"The decision is still being applied. Wait to tell it.",run_again:"Run World Update again with defeat_id "+JSON[au](d.id)+", victor "+JSON[au](d.victor)+" and defeat "+d[b$]+bU}
if(!d[co])return p()
for(const e of g)_[m(e)[an]]={side:cF}
const $=b+" holds "+d[co][bh](aZ)+" in custody here."
return I(aT===o?$[aa]<=300?$:b+" holds the prisoners here in custody.":cv===o?"After the defeat, "+b+" tried to finish off the fallen. The fighting has stopped.":b+" leaves the beaten crew where they fell. The fight is over.",_)
async function I(e,t){return await game.currentState.update({purpose:e,...t&&{people:t}}),delete d[a$],await r(game,aI,{...d,ready:!0,result:o}),{tell_them:e+(d[bT][aa]?bP+d[bT][bh](bP):"")+(d.rolls?.[aa]?" Table talk only. "+d.rolls[bh](bP):"")+" Open the changed scene here. Describe the aftermath from outside the fallen party."+(d[bF]?.[aa]?" Still down — "+d[bF][bh](aZ)+". After the optional card, show how help could reach them. Wait for safe care before any further rest.":""),ready:!0,result:o,dead:!!d[ap]}}}(game,re,te,{by:B,defeat_id:Q,defeat:V,victor:G},K)
const se=re[b2]?.Recovery||{applied:[],pending:null,queue:[],conditions:[]},oe=se.pending
let le=b(te)+"@"+(te[a4]?.[bB]||te[a4]||"")
const ce=te[aL][bb](e=>t[ag](e[an])),de=ce&&ce[aX][bb](e=>"Fight ID"===e[bB]),fe=(await game.messages()).at(-1),he="player"===fe?.role&&fe.turn>=game.currentTurn-1?fe:null
let ue=!1
const pe=!(n||q||x||z||(E||J||[])[aa])
if(!oe&&!ce&&he&&(pe||q||al===n||az===n)){const e=se[bm][bb](e=>e.said===he.turn),t=pe&&await async function(e,t){const n=e[aG][bb](e=>e[ao]),a=String(t?.[bw]||"")[ac]()[aF](/[‘’]/g,"'"),i=g(e[a4])
if(!n||![n[an],n[a_]?.[an]][ag](t?.[ai])||t.truncated||/\bwake\b/[aW](a))return null
let r=!1,s=!1,o=!1
const l=new Set,c=/^\s*["“]([^"“”]*)["”]\s*$/[cD](a)?.[1]
for(const e of(c??a[aF](/["“][^"”]*["”]/g,bU))[bN](/(?<=[!?;\n]|\.(?!\d))/)){const t=e[aF](/let's/g,"let us")[aF](/'ll\b/g," will")[aF](/\bi'm\b/g,"i am")[aF](/\bwe're\b/g,"we are")[aF](/[^a-z0-9'-]+/g,bP)[ck](),n=!/\?/[aW](e)&&(null==c?L[0][cD](t)||L[1][cD](t):H[aW](e)&&L[0][cD](t))
if(n)o=!1
else if(t&&!/^(?:good ?night|sleep well|sweet dreams|(?:then )?in the morning|(?:the )?next morning|tomorrow)\b/[aW](t)){if(/\?|\b(?:hours?|minutes?|noon|midnight|until|till|sleep|rest|bed|camp)\b/[aW](t+e[aS](-1)))return null
o=!0}if(!n)continue
const[,a,i,d]=n,f=i&&(+i||(/^an?$/[aW](i)?1:W.indexOf(i)))
if(i&&!(f>0&&f<=48))return null
if(f)l.add(f)
else if(d||!/^rest$|some rest|take a/[aW](a))r=!0
else{if(!/take a/[aW](a))return null
s=!0}}const[d=(r?0:s?1:-1)]=l
return o||d<0||l.size>1||d&&d<6&&r?null:{pause:d&&d<6?az:al,...(d||!d&&null!=i&&i%1440>=300&&i%1440<720)&&{hours:d||8}}}(te,he)
if(e&&(pe||e.heard)&&(al!==t?.pause||!e.note[a7]("meal:")||e.heard))return{duplicate:!0,pause_id:e[bw],tell_them:"The rest the player asked for is already given. Continue the scene.",next_call:null,run_again:null}
t&&(({pause:n,hours:q}=t),ue=!0)}let me=!1
n||!q||oe||(n=q>=6?al:az),n||!ce||oe||(n=ah,me=!0)
const ge=x?String(x)[ck]():null
Y=ge||(de&&ah===n?de[bw]+"-rest":null)
const ye=!ce&&!/-rest$/[aW](Y||"")&&re[am]?.[aY]?.[bo]?.paid,we=ye&&(oe?oe[0]===ye[az]:ye.t===Number(game.currentTurn||0)),ke=ye&&!x&&te[a4]&&ye[a4]===te[a4]
if((we||ke)&&!oe&&!q&&(!n||ah===n))return{duplicate:!0,tell_them:"This scene's recovery was already recorded. Health and Stamina stay as they are.",next_call:null,run_again:null}
if(!oe||Y&&oe[0]!==Y){const e=(e,t)=>e.note===t+":"+le||ah===t&&!!te[a4]&&/-rest$/[aW](e[bw])&&/^breather:/[aW](e.note)&&e.note.endsWith("@"+te[a4]),t=se[bm][bb](t=>Y?t[bw]===Y:!ce&&e(t,n))
if(t){const e=g(te[a4])
if(t===se[bm][0]&&Number[cE](t.untimed)&&t.untimed<game.currentTurn&&az===n&&!oe&&!ce&&!x&&q>0&&q<6&&null!=e&&j(e,e+60*q)){const n=y(e+60*q),a={text:t[bw],note:"meal:"+b(te)+"@"+n,state:bA,...he&&{said:he.turn,...ue&&{heard:ue}}}
return await game.currentState.update({time:n}),await re[aD]({jobs:{...re[b2],Recovery:{...se,applied:[a,...se[bm][aS](1)]}}}),{duplicate:!0,pause_id:t[bw],tell_them:"The meal already applied. Only the time changed to "+n+bU,next_call:null,run_again:null}}return{duplicate:!0,pause_id:t[bw],tell_them:"This pause already applied. Recovery and Time stay as they are. Continue the scene.",next_call:null,run_again:null}}if(oe)throw new Error('Another rest is still being applied. Run Rest and Recover again with pause_id: "'+oe[0]+'". Then run this one.')
if(!n&&se[bm][a2](t=>e(t,ah)))return{duplicate:!0,tell_them:"The short rest here is already given (Fight gives it when it closes a fight). Go on with the scene. Give hours only when the crew really rests.",next_call:null,run_again:null}
if(!n)throw new Error('Say how long the rest is. Run Rest and Recover again with hours: <whole hours> (6 or more is a night). If the player gave no length, ask them: hours, or until morning. After a chase, a Challenge or a fight ended with break_off, run it with pause: "breather" and no hours. When Fight closed the fight, the crew has already rested.')
Y=Y||"rest-"+game.currentTurn+"-"+n,ah===n&&!q&&te[aG][a2](e=>e[ao]&&e.out&&ap!==e.out)&&(q=1)}else[Y,n,q,N]=oe,X=se.queue.map(([e,t])=>({name:e,kind:cj===t||aU===t?t:t?bk:aN,key:Y})),ee={cook:se.cook||null,medic:se[aU]||null,done:(se[bA]||[])[aS](),got:se.got},J=se[ar]
if(!X){const r=q||(al===n?8:0),s=al!==n||q?w(te[a4],r):function(e){const t=w(e,8),n=/\bday\s+(\d+)\D+(\d{1,2}):\d{2}\s*(am|pm)?/i[cD](String(e||""))
return t&&n&&!k(t)?(n[3]?Number(n[2])%12+(/pm/i[aW](n[3])?12:0):Number(n[2]))<6?t:bW+(Number(n[1])+1)+", 7:00 am":t}(te[a4])
s&&(ie=s)
const o=r?s?"Time: "+s+(s===w(te[a4],r)?" ("+r+" hours later).":" (the next morning)."):"Move the time "+r+" hours on.":null
let l=E&&E[aa]?E[aS]():[]
const c=[],d=te[aG]||[],f=ah===n&&d[aa],h=(te[aL][bb](e=>"Party"===e[an])?.[aX]||[])[aj](e=>cI===e[cd]&&bK!==e[bB]).flatMap(e=>(e[aV]||[]).map(e=>e.ref))[aj](e=>e?.[an]),u=e=>String(e)[ck]()[ac](),p=new Set(f?h[aj](e=>!d[a2](t=>e[ab]?t[a_]?.[ab]===e[ab]:u(t[an])===u(e[an]))).map(e=>u(e[an])):[]),m=e=>p.has(u(e[an]))||z&&e[a_]?.[an]?e[a_]?.[an]:e[an]
if(l[aa]){if(c[aB](...l[aj](e=>p.has(u(e)))),l=l[aj](e=>!p.has(u(e))),!l[aa])return{tell_them:"Not here, so no breather: "+c[bh](aZ)+bU,next_call:null,run_again:null}}else{const t=e=>l[a2](t=>u(t)===u(e)),a=e=>{!e||p.has(u(e))||t(e)||l[aB](e)}
for(const e of d)e[ao]&&a(m(e))
for(const e of h){const n=e[an]
t(n)||c[ag](n)||(p.has(u(n))?c[aB](n):l[aB](n))}const i=ah===n&&ce?.[an]===e&&ce[aX][bb](e=>"order"===e[cd])?.[aV]
for(const e of d){if(i?.[aa]&&!i[a2](t=>t[an]===e[an]))continue
const t=e[a_]&&(e[a_][ak]||e[a_][cJ])
cw!==e.side||e.of||!e[a_]||t&&ai!==t||a(m(e))}}if(!l[aa])throw new Error("Nobody to rest: no Party tracker and no names. Run Rest and Recover again with pause: "+n+' and who: ["<each name>"].');(re[b3]?.affected?.[aa]||te[aG][a2](e=>e[ba]?.[b7]||e[ba]?.[bY]))&&(await scripts.fightMoves({by:"f5x",timed:JSON[au]({end:!0})}),re=await a(game,!0))
const v={}
for(const e of te[aL])t[ag](e[an])&&(v[e[an]]=null)
const _=ce?await game.currentState.turnOrder():null,S={}
_?.[bG]===e&&(ne={at:te[ay]?.[a_]?.[ab]||null},ah===n&&de?.[bw]&&(ne.rematch=function(e,t,n,a){const i=g(e[a4])
if(null==i||!e[ay]?.[a_]?.[ab])return
const r=[],s=R(n)
for(const n of e[aG])if(T(n)&&s(n))if(ai===n[a_]?.[ak]){const e=n[a_][ab]
e&&g(t[am]?.[b4]?.[e])===i&&r[aB]({id:e,time:i})}else if(!n[a_]&&bi===n.of?.[ak]&&n.of[ab]&&!t[am]?.[cn]?.[n[an]]){const e=$(n)
if(null==e||n.out&&e>0)continue
const t=y(i)
r[aB]({id:n.of[ab],token:n[an],time:i,hp:e,st:n[ba]?.[bn]??null}),(a[aG]||={})[n[an]]={details:{"Wounded at":t}}}return{time:i,rows:r,at:O(e,t)?.back||e[ay][a_][ab]}}(te,re,_,S)),ah===n&&z&&z===de?.[bw]&&!await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[ay]?.[a_]?.[ab]&&(await i(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e[a4])}(game,te)&&(ae=function(t,n,a,i,r){const s=n[b3]?.now?.close
if(!i||!s?.lost||s.id!==i||!s.saw||a?.[bG]!==e||/\b(?:spar(?:ring)?|practice (?:bout|fight)|friendly (?:duel|match|bout|fight)|training (?:bout|fight|match)|tournament|combat trials|retreat|withdrawal)\b/i[aW](t[cm]||""))return null
const o=R(a),l=[],c=[]
for(const e of t[aG]){const t=e[an],a=e.of?.[ab],i=e[a_]
if(o(e))if(e[ao]||cw===e.side)ai!==i?.[ak]||ap===e.out||l[a2](e=>e.id===i[ab])||l[aB]({name:t,sheet:i[an]||t,id:i[ab],player:!!e[ao]})
else if(C(e)){const r=n[am]?.[cn]?.[t]?.id,s=i?.[ab]||r||a
s&&c[aB]({name:t,id:s,...ai===i?.[ak]&&{sheet:i[an]||t},type:i?.[ak]||(r?bc:e.of[ak]),...a&&{of:a}})}}if(!c[aa]||!l[aa]||!t[aG][a2](e=>e[ao]&&o(e)))return null
const d=O(t,n)
return{id:i,turn:r,time:t[a4]||null,place:(d?d[an]:t[ay]?.[an])||"",at:d?.back||t[ay]?.[a_]?.[ab]||null,party:l,winners:c,ready:!1}}(te,re,_,z,game.currentTurn)))
const x=_?_[aV][aj](e=>ai===e[bj]?.[a_]?.[ak]).map(e=>m(e[bj]))[aj](e=>e&&!p.has(u(e))):[]
_&&t[ag](_[bG])&&(S.turnOrder=null,delete v[_[bG]]),Object[cf](v)[aa]&&(S[aL]=v),s&&(S[a4]=s,le=b(te)+"@"+s),Object[cf](S)[aa]&&await game.currentState.update(S)
const I=l.map(e=>String(e)[ac]()),j=x[aj](e=>!I[ag](String(e)[ac]()))[aS](0,15)
X=l.map(e=>({name:String(e),kind:aN,key:Y}))[bH](j.map(e=>({name:String(e),kind:bk,key:Y}))),Z={trackers_ended:Object[cf](v)[bH](_&&t[ag](_[bG])?[_[bG]]:[]),time:o,away:c}}let be=oe&&se.origin
if(be?.[aC]&&(be=JSON.parse(JSON[au](be))),!be){const e=(te[aG]||[])[bb](e=>e[ao]),t=e?.[a_]?.[ab],a=new Set([e?.[an],e?.[a_]?.[an]][aj](Boolean).map(e=>String(e)[ac]())),i=[]
if(al===n){const e=new Set,n=new Set,r=(r,s,o)=>{const l=bc===s?bc:ai,c=String(o||"")[ac]()
r&&r===t||c&&a.has(c)||(r?e.has(r):!c||n.has(c))||(r&&e.add(r),c&&n.add(c),i[aB]({...r&&{id:r},type:l,name:o||""}))},s=new Set(X[aj](e=>aN===e[cd]).map(e=>String(e[an])[ac]()))
for(const e of te[aL][bb](e=>"Party"===e[an])?.[aX]||[])if(cI===e[cd]&&bK!==e[bB])for(const t of e[aV]||[]){const e=t.ref,n=e?.[ab]||e?.[a_]?.[ab]||e?.[a_],a=e?.[ak]||e?.[a_]?.[ak]||ai
if(![ai,bc][ag](a))continue
const i=(te[aG]||[])[bb](t=>n&&t[a_]?.[ab]===n||e?.[an]&&String(t[an])[ac]()===String(e[an])[ac]());(i||e?.[an]&&s.has(String(e[an])[ac]()))&&r(n||i?.[a_]?.[ab],i?.[a_]?.[ak]||a,e?.[an]||i?.[a_]?.[an]||i?.[an])}for(const e of te[aG]||[]){if(e[ao]||cw!==e.side||!e[a_])continue
const t=e[a_][ak]||e[a_][cJ]||ai;[ai,bc][ag](t)&&r(e[a_][ab],t,e[a_][an]||e[an])}}if(be={place:le,clock:ie,turn:Number(game.currentTurn||0),...he&&{said:he.turn,heard:ue},...ne&&{battle:ne},...ae&&{defeat:ae},...i[aa]>=2&&{crew:i},out:ah===n&&q>=1&&te[aG][a2](e=>e[ao]&&e.out&&ap!==e.out)},ah!==n){const e=re[am]?.[aY],t=function(e){const t=(e[aG]||[])[aj](e=>!e.hidden||"unseen"!==e.hidden.how)
return{place:e[ay]&&{name:e[ay][an],file:e[ay][a_]||null},time:e[a4],present:t.map(e=>e[an]),who:t[aj](e=>!e[ao]&&e[a_]&&[ai,bc][ag](e[a_][ak])).map(e=>e[an]),facts:[]}}(te)
be.event=e?.record&&e.record[ay]?.[an]===t[ay]?.[an]?S(e.record,t):t}}ie=be[cC]
let ve=null
const _e=te[aG][bb](e=>e[ao])?.[a_]?.[ab],Se=[],xe=[],$e=[],Ie=[],Ce=[],je=[],Te=[],Ne=ah===n&&!q&&/-rest$/[aW](Y)
let Re=0,Oe=0,Pe=Date.now()
if(az===n&&!ee.got){const e=(e,t)=>(e[ar]||[])[a2](e=>!/ \(fight\)$/[aW](e)&&t[aW](e)),t=[],n=be[aC]&&be[aC][aN][bH](be[aC][aO])
for(const a of await game.files("Character").getMany(X[aj](e=>aN===e[cd]).map(e=>n?.[bb](t=>t.sheet===e[an])?.id||e[an]))){const n=String(a?.[aJ]?.[aM]||"")
if(!a||ap===a[aK]||ap===a[af]||n[ag](bJ)&&n[bN](bJ)[0]===Y)continue
const i=e(a,/^(no food|hungry|starving$)/i),r=e(a,/^(no water|parched)/i);(i||r)&&t[aB]([a[aq],i,r])}const a=t[aj](e=>e[1])[aa],i=t[aj](e=>e[2])[aa],{took:r}=t[aa]?await scripts.sailPlan({by:"sail",ship:"",restock:{food:-a,water:-i,fed:1}}):{}
let s=r?r.food:a,o=r?r.water:i
ee.got=Object.fromEntries(t.map(([e,t,n])=>[e,[+(!t||s-- >0),+(!n||o-- >0)]]))}for(;Re<X[aa]&&(!Z||Pe-K<900);){const e=X[aS](Re,Re+(Ne?2:1)),t=be[aC]&&be[aC][aN][bH](be[aC][aO]),a=await game.files("Character").getMany(e.map(e=>t?.[bb](t=>t.sheet===e[an])?.id||e[an]))
if(!Ne&&(Re||Z)&&Date.now()-K>=1700)break
Re+=e[aa],_e&&(ve=a[bb](e=>e?.[ad]===_e)||ve),Te[aB](...e[aj]((e,t)=>!a[t]).map(e=>e[an]))
const s=a[aj]((t,n)=>t&&aN===e[n][cd])
for(const e of s)await D(game,re,te,e,Ne&&(e=>!be[aC]||be[aC][aN][a2](t=>t.id===e)))
const o=be[aC]
if(o)for(const e of a[aj](Boolean))(P(e)||e.hp<=0||[av,b8][ag](e[af]))&&(o[aO]=o[aO][aj](t=>t.id!==e[ad]))
for(const t of a[aj]((t,n)=>t&&cj===e[n][cd]))(t[ax]||[])[a2](e=>ct===e.key)||(t[ar]||[])[a2](e=>f[aW](String(e)))||u(t[ar]||[])||(await t[aD]({stamina:t[aE],temporary_effects:(t[ax]||[])[bH]([m(ee.cook)])}),Se[aB](t[aq]+": well fed by "+ee.cook+" (Hearty Cooking): Stamina "+t[aE]+"/"+t[aE]+", +1 Valor at the next fight's start"))
for(const t of a[aj]((t,n)=>t&&aU===e[n][cd])){if((t[ar]||[])[a2](e=>f[aW](String(e))||/hungry|no food|^starving$/i[aW](String(e))))continue
const e=Math.min(h(t[aw]),h(t.hp)+h(t[aQ]))
await t[aD]({hp:e})
const n=o?.[aN][bb](e=>e.id===t[ad])
n&&(n.after=t.hp),Se[aB](t[aq]+": treated by "+ee[aU]+" (Field Medic): Health "+e+"/"+h(t[aw]))}for(const e of s){if(ap===e[aK]||ap===e[af]){Se[aB](e[aq]+": dead, no recovery")
continue}const t=e[aJ]||{},a=String(t[aM]||""),s=a[ag](bJ)?a[bN](bJ)[0]:"",c=a[ag](bJ)?a[bN](bJ)[aS](1)[bh](bJ):a,g=s&&/\|([134])$/[cD](c),y=g?c[aS](0,-2):c
if(s===Y){Se[aB](e[aq]+": already rested for this pause, nothing changed")
continue}const w=N||t.scene_id||"",k=w&&y===w?g?Number(g[1]):/:night$/[aW](s)?4:/:meal$/[aW](s)?3:1:we&&ye.ids[ag](e[ad])?1:0,b=al===n?4:az===n?3:1,S=(e[ar]||[]).map(String)
let x=S[aj](e=>!/ \(fight\)$/[aW](e))
const $=[]
let I=!1
if(az===n){const t=e=>x[a2](t=>e[aW](t)),n=t(/^(no food|hungry|starving$)/i),a=t(/^(no water|parched)/i),[i,r]=(ee.got||{})[e[aq]]||[1,1],s=i&&t(/^starving/i),o=i&&r&&t(/^(no food|hungry|no water|parched)/i)
I=(n||a)&&i&&r&&x[ag](a5),x=x[aj](e=>!(i&&/^(no food|hungry|starving)/i[aW](e)||r&&/^(no water|parched)/i[aW](e))),s&&x[aB]("Starving (until a night's rest)"),i&&r?(o||s)&&$[aB]((s?"fed: Hungry ends, Starving ends after a night's rest":"fed and watered: shortage ends")+(I?"; the collapse ends":"")):xe[aB](e[aq]+" (no "+(i?"Water":r?"Food":"Food or Water")+" aboard)")}const C=u(x),j=x[a2](e=>f[aW](e))
if(az===n&&!ee.cook&&d(e,"hearty-cooking")){ee.cook=e[aq]
for(const t of ee[bA])t!==e[aq]&&X[aB]({name:t,kind:cj,key:Y})}if(al!==n&&!ee[aU]&&d(e,"field-medic")){ee[aU]=e[aq]
for(const t of ee[bA])t!==e[aq]&&X[aB]({name:t,kind:aU,key:Y})}al===n||ee[bA][ag](e[aq])||ee[bA][aB](e[aq]),al===n&&x[a2](e=>/^starving \(until/i[aW](e))&&(x=x[aj](e=>!/^starving \(until/i[aW](e)),$[aB]("rested: Starving ends"))
let{hp0:T,st0:R,maxSt:O,newHp:P,newSt:F,note:D,fed:M}=p(e,b,k,C,j,ee)
if(I&&(P=Math.max(P,h(e[aQ]))),P>0&&x[ag](a5)){x=x[aj](e=>a5!==e),I||$[aB]("Incapacitated ends")
const t=await i(game,b9)||[],n=t[aj](t=>t!==e[aq])
n[aa]<t[aa]&&await r(game,b9,n[aa]?n:null)}const A={hp:P,stamina:F,valor:e[bg],temporary_effects:M?[m(ee.cook)]:[],scene_state:{...t,technique_uses:{},overdrives_used:[],card_marks:l(t,re),last_recovery_scene:Y+bJ+w+bJ+Math.max(k,b)}},W=(e[ax]||[])[aa]
Object.assign(A,await v(0,e))
const L=[]
if(J&&J[aa]&&x[aa]){const e=J.map(e=>String(e)[ac]())
for(const t of x)e[ag](t[ac]())&&L[aB](t)
x=x[aj](t=>!e[ag](t[ac]()))}x[bh](bJ)!==S[bh](bJ)&&(A[ar]=x)
const H=o?.[aN][bb](t=>t.id===e[ad])
H&&av!==e[af]&&(H.hp=T,H.max=h(e[aw]),H[bR]=e[bR]||0,H.rising=(e[ar]||[])[ag]("Rising"))
const q=T,E=R
await _(e,A),h(e.hp)>h(e[aw])&&(await e[aD]({hp:h(e[aw])}),P=h(e[aw]))
const U=P>q?"+"+(P-q):P<q?"at max":"+0",z=F>E?"+"+(F-E):F<E?"at max":"+0",B=A[bl]?"; form back to "+e[a9]:"",Q=(W?ch+W+" scene effect(s)":"")+(L[aa]?ch+L[bh](aZ):"")+($[aa]?bz+$[bh](bz):"")+(D?bz+D:"")
H&&H.max&&(H.after=e.hp,H.rest=e[aJ]?.[aM]),Ie[aB](e),$e[aB]({n:e[aq],hp:[q,P,h(e[aw])],st:[E,F,O]}),Se[aB](e[aq]+bP+U+" Health ("+P+"/"+h(e[aw])+"), Stamina "+z+" ("+F+"/"+O+"), Valor "+e[bg]+B+Q),e[bx]>0&&e.experience>=e[bx]&&Ce[aB](e[aq]+bP+e.experience+"/"+e[bx]+" XP (level "+e[bR]+" -> "+(e[bR]+1)+")")}const c=a[aj]((t,n)=>t&&bk===e[n][cd])
for(const e of c){if(!e)continue
const t={};(e[ax]||[])[aa]&&(t[ax]=[]),Object.assign(t,await v(0,e))
const n=e[aJ]||{};(Object[cf](n.technique_uses||{})[aa]||(n.overdrives_used||[])[aa]||(n.card_marks||[])[aa])&&(t[aJ]={...n,technique_uses:{},overdrives_used:[],card_marks:l(n,re)}),Object[cf](t)[aa]&&(await _(e,t),h(e.hp)>h(e[aw])&&await e[aD]({hp:h(e[aw])}),je[aB](e[aq]))}const g=Date.now()
if(Oe=Math.max(Oe,g-Pe),Pe=g,Pe-K+Oe>900||Re>=6)break}const Fe=X[aS](Re),De=Fe[aa]>0||Re>0&&Pe-K>=1200
if(!De&&be[aC]){const e=be[aC]
e[cC]=be[cC]||null,e[aN]=e[aN][aj](e=>e.max&&null!=e.after),e[aN][aa]&&e[aO][aa]||delete be[aC]}const Me=De?se[bm]:[{text:Y,note:n+":"+be[ay],state:bA,...ah!==n&&null!=be.said&&{said:be.said,...be.heard&&{heard:!0}},...az===n&&!q&&null!=g(be[cC])&&{untimed:game.currentTurn}},...se[bm]],Ae=ah===n?az:az===n?al:null,We=Ae&&!De?ve||await game.playerCharacter():null
await c(re,{me:We,applied:Me,pause:[Y,n,q??null,N||null],queue:Fe,more:De,conditions:J||[],meal:ee,origin:be,rested:Ie,clearMoves:Z?.[bs][ag](e),clearChecks:Z&&te[aL][a2](e=>"Challenge Meter"===e[an])})
let Le=[],He=null
if(!De&&al===n&&!be[aC]){const e=Number((/^Day (\d+)/i[cD](String(ie?.[bB]??ie??""))||[0,0])[1])
if(e>0&&(be.crew||[])[aa]>=2&&re[am]?.[cp]!==e&&Date.now()-K<900)try{const t=new Map,n=new Map
for(const e of Ie)e&&e[ad]!==_e&&(e[ad]&&t.set(e[ad],e),e[aq]&&n.set(String(e[aq])[ac](),e))
const a=[],i=[],l=[]
for(const e of be.crew){const r=e.id&&t.get(e.id)||e[an]&&n.get(String(e[an])[ac]())
r?a[aB]({f:r,type:e.type||ai}):bc===e.type?l[aB](e):i[aB](e)}const c=async(e,t,n)=>{if(!n[aa])return
const i=n.map(e=>e.id?{referenceId:e.id,fileTypeSlug:t}:e[an])
for(const n of await game.files(e).getMany(i))n&&n[ad]!==_e&&a[aB]({f:n,type:t})}
await c(br,ai,i),await c("NPC",bc,l),Le=await async function(e,t){const n=e[aj](e=>e?.f&&ap!==e.f[aK]&&ap!==e.f[af])
if(n[aa]<2||!t)return[]
const a=bW+t+": shared camp and watch",i=e=>e&&("hostile"===e[aR]||"ended"===e[aR]),r=e=>(e?.[cx]||[])[a2](e=>String(e)[ag](a)),l=e=>i(e)||r(e)?null:(e?.trust||0)<2?"trust":(e?.[bI]||0)<2?bI:null
let c=null
for(let e=0;e<n[aa];e++)for(let t=e+1;t<n[aa];t++){const a=n[e],r=n[t]
if(a.f[ad]===r.f[ad])continue
const s=(a.f[aP]||[])[o(a.f[aP],r.f)],d=(r.f[aP]||[])[o(r.f[aP],a.f)]
if(i(s)||i(d))continue
const f=l(s),h=l(d)
if(!f&&!h)continue
const u=(s?.trust||0)+(s?.[bI]||0)+(d?.trust||0)+(d?.[bI]||0),p=Math.min(s?.trust||0,d?.trust||0);(!c||u<c.score||u===c.score&&p<c.lowT)&&(c={a,b:r,ka:f,kb:h,score:u,lowT:p})}if(!c)return[]
const d=[]
for(const[e,t,n]of[[c.a,c.b,c.ka],[c.b,c.a,c.kb]]){if(!n)continue
const i=e.f,l=t.f,c=(i[aP]||[])[aS](),f=o(c,l),h={referenceId:l[ad],slug:l[cA],fileTypeSlug:t.type},u=f<0?{person:h,name:l[aq],status:bd,bond:bC,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...c[f],history:(c[f][cx]||[])[aS]()}
if(r(u))continue
u[bj]||(u[bj]=h),u[an]=l[aq],u.bond||(u.bond=bC),u[aR]&&"heard of"!==u[aR]||(u[aR]=bd)
const p=u[n]||0,m=Math.min(2,p+1)
m!==p&&(u[n]=m,u[cx]=s(u[cx],a),f<0?c[aB](u):c[f]=u,await i[aD]({relationships:c}),d[aB](i[aq]+" about "+l[aq]+" ("+n+bP+p+"->"+m+")"))}return d}(a,e),Le[aa]&&await r(game,cp,e)}catch(e){He="Camp bond skipped: could not update companion bond."}}const qe=te[aL][bb](e=>bt===e[an]),Ee={}
let Je=null
De||al!==n||(Je=!w(ie,1)||k(ie)?"A night has passed here: say in your reply that the night passed and morning came.":"The long rest is over and it is "+String(ie)[aF](/^.*, /,"")+": say that hour in your reply.")
let Ue=null
const ze=be.out
if(!De&&(az===n||al===n||ze)){const e=qe&&(qe[aX]||[])[bb](e=>bL===e[bB]),t=e&&String(e[bw]||"")[ck](),a=t&&!/^not set$/i[aW](t)?t:null
Ue=(ze?"The player's character was out for "+q+" hour"+(q>1?"s":"")+". ":"")+(al===n||q>=6?(q>=48?Math[cl](q/24)+" days passed":q>=24?"A day passed":al!==n||w(ie,1)&&!k(ie)?"Hours passed":"A night passed")+", and the opposition used it. One enemy or rival of "+(a||ca)+" completes a full step of their plan off screen: do what the Episode tracker's If the player does nothing says, or move them where their goal takes them.":"An hour passed. One enemy or rival of "+(a||ca)+" takes a small step off screen: they scout, gather, close in or send word.")+" Show it in this reply as its own last paragraph, starting with the bold word Meanwhile: one or two sentences of what the player's character sees, hears or is told. The first move against someone the player cares about is a warning they can still act on, not a loss."}let Be=null
if(!De){const e=qe
if(e){const t=(e,t)=>"list"===e[cd]&&e[bB]===t,n=e[aX].findIndex(e=>t(e,"Done")||t(e,"Just finished")),a=[],i=new Set
let r=e[aX].map(e=>{if(!t(e,ci)&&!t(e,"Side quests"))return e
const n=[]
for(const t of e.items||[]){const e=String(t[bw]||"")[ck]()[ac]()
bA===t.state||"failed"===t.state?a[aB](t):i.has(e)||(i.add(e),n[aB](t))}return{...e,items:n}})
const s=n>=0&&e[aX][n].items||[],o=new Set,l=[]
for(const e of a.reverse()[bH](s)){const t=String(e[bw]||"")[ck]()[ac]()
o.has(t)||(o.add(t),l[aB](e))}const c={...n>=0?e[aX][n]:{kind:"list"},label:"Done",items:l[aS](0,8)}
if(n>=0?r=r.map((e,t)=>t===n?c:e):a[aa]&&(r=r[bH]([c])),JSON[au](r)!==JSON[au](e[aX])){const{name:t,...n}=e
Ee[bt]={...n,fields:r},a[aa]&&(Be="Moved to Done on the Quest log: "+a.map(e=>e[bw])[bh](" | ")[aS](0,300)+bU)}const d=r[bb](e=>t(e,ci))
d&&!(d.items||[])[a2](e=>"open"===e.state||!e.state)&&(Be=(Be?Be+bP:"")+"The Main quest has no open step: add the next one from the active Arc's question.")}}let Qe=null,Ve=null,Ge=null
const Ke=re[am]?.["Voyage underway"]&&re[b2]?.[cb]
if(!(De||al===n&&Ke)){const e=al===n,t=qe,a=await async function(game,e,t){const n=e&&e.Season,a=((t||[])[bb](e=>bt===e[an])||{})[aX]||[],i=n&&n[an]?n[an]:String((a[bb](e=>bL===e[bB])||{})[bw]||"")[ck]()
return!i||/^not set$/i[aW](i)?null:game.files("Arc").get(i)}(game,re[am],t?[t]:[])
if(e&&a)if((a[cK]||[])[aa])bd!==a[aR]&&cq!==a[aR]?Qe="Follow Do First for the closed season's World Update and successor.":a[cK].every(e=>b_===e[aR])&&(Qe="Run World Update with season true: it closes the season and offers its card.")
else if(bd!==a[aR]&&cq!==a[aR])Qe="Arc check: "+a[aq]+" is "+(a[aR]||"not active")+". Open the next season in this reply: follow New sea: turn the Arc from step 2."
else{const e=(a.resolution_conditions||[]).map((e,t)=>t+1+") "+String(e)[ck]())[bh](bz)
Qe="Arc check, "+a[aq]+" (open since day "+(a.opened_day??"?")+"). Question: "+String(a[cL]||b0)[ck]()+". It ends when one of these is true: "+(e||b0)+". Rule now from what happened in play. If one is true or the question is answered, follow New sea: turn the Arc in this reply. If none is, write the Arc's currentSituation new with update(): one short paragraph, where things stand today and what is in motion."}if(a){const t=(e,t)=>{const n=String(e||"")[aF](/\s+/g,bP)[ck]()
return n[aa]>t?n[aS](0,t-1).trimEnd()+"…":n},n=a&&a[cK]||[],i=n[bb](e=>e&&b_!==e[aR])||null,r=i?function(e,n,a,i){const r=cy+n[bX]+" of "+a
return n[cz]?[[bD,t(e,158)],[bf,t(r+aZ+n.title+" ("+n[ay]+"), draft: "+n.what_happens,158)],["Cast",t((n.cast||[])[bh](aZ),158)],[cr,t((n.opponents||[])[bh](aZ)||"Nobody to fight in this episode.",158)],[a6,t(n.if_ignored,158)],[bu,t("The choice: "+String(n.choice||"")[aF](/^The choice:\s*/i,""),158)],[bM,t("Possible ending: "+n.cliffhanger,158)],...i?[[b1,t(i,158)]]:[]]:[[bD,t(e,158)],[bf,r+", Not written yet."],[bu,"Not written yet. Run Plan Season with no input before play."],...i?[[b1,t(i,158)]]:[]]}(a[cL],i,n[aa],a.currentSituation):[[bD,"No season planned."],[bf,aH],["Cast",aH],[cr,aH],[a6,aH],[bu,aH],[bM,aH]],s=te[aL][bb](e=>"Episode"===e[an]),o=s?r.map(([e])=>String(((s[aX]||[])[bb](t=>t[bB]===e)||{})[bw]||""))[bh](bJ):null,l=(s?.[aX]||[])[bb](e=>"Rewrite first"===e[bB])
if(i?.[cz]&&l&&l[bw][a7](cy+i[bX]+bP)&&r.splice(7,1,[l[bB],l[bw]]),s?.[aX]?.[aa]===r[aa]&&o===r.map(e=>e[1])[bh](bJ)||(Ee.Episode={hidden:!0,lasts:"game",fields:r.map(([e,t])=>({kind:bw,label:e,text:t}))},Ge="The Episode tracker is rewritten"+(i?" from "+a[aq]+", episode "+i[bX]:": no season is planned")+bU),e&&i&&bd===a[aR]){const e=n[aj](e=>e&&!1===e[cz]&&b_!==e[aR])[aa],t=" Run Plan Season with review true for episode "+i[bX]+". Answer its episode_check from this scene and follow its next_call."
Ve=String(a[cL]||"")[a7]("Skeleton:")?"The season is rolled but its first question is not answered. Answer it now, in this reply: run Plan Season with no input and do what its result says.":e?e+" episodes of the season are not written out. Write them now, in this reply: run Plan Season with no input, then run Plan Season with episodes: the unwritten episodes it asks for, up to 4 in one call."+(!1===i[cz]?"":t):"Episode check."+t}}}Object[cf](Ee)[aa]&&await game.currentState.update({trackers:Ee})
const Xe=!De&&be[aC],Ye=We&&ap!==We[aK]&&ap!==We[af]&&h(We.hp)<=0?We[aq]+" is still down ("+h(We.hp)+"/"+h(We[aw])+" Health)"+(Xe?bU:": run Rest and Recover with pause "+Ae+" next."):null,Ze=ah===n?ce?"Breather after the fight":"Breather":az===n?"Meal and rest":"Night's rest",et=[me?"No pause was given and a fight just ended, so this is a breather.":null,Se[aa]?Ze+": "+Se[bh](bz)+bU:null,Le[aa]?"Camp bond: "+Le[bh](bz)+bU:He,xe[aa]?"The meal could not be made for "+xe[bh](aZ)+": the shortage stays.":null,Ye,Z&&Z.away[aa]?"Not here, so no "+(ah===n?ah:"rest")+": "+Z.away[bh](aZ)+bU:null,Te[aa]?"No sheet for "+Te[bh](aZ)+": not rested.":null,je[aa]?"Scene effects ended for "+je[bh](aZ)+bU:null,Z&&Z[bs][aa]?"Ended: "+Z[bs][bh](aZ)+bU:null,Z?Z[a4]:null,Ce[aa]?Ce[bh](bz)+" can level up: offer Apply level-up after the scene.":null,Fe[aa]?Fe[aa]+" still to rest.":De?"Recovery paid. Finish the scene checks.":null,Je,Be,Qe,Ve,Ge,Xe?re[b2]?.[aA]?"After Fight brings everyone back, run Do First for the victors' decision.":F(Xe):Ue][aj](Boolean),tt=De||Xe?null:al===n?re[b2]?.[cb]?.started?"Run World Update with night: true. Follow next_call.":"Run World Update with night: true as your last call.":Ye?"Run Rest and Recover with pause "+Ae+bU:null
return!xe[aa]||tt||De||et[aB]("Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock."),{tell_them:et[bh](bP),next_call:tt,run_again:De?'Run Rest and Recover again with pause_id: "'+Y+'".':null,pause_id:Y,pause:n,recovered:Se,healed:$e[aa]?$e:null,ready_for_level_up:Ce[aa]?Ce:null}}})

