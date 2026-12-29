// $craft {"referenceId":"01a214f9-c119-733c-a9bf-b361aa7abe29","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="filter",ac="includes",ad="number",af="$referenceId",ag="Run World Update with season true.",ah="played",ai="Episode review",aj="referenceId",ak="status",al="canon_storyline",am="concat",ao="episodes",ap="Episode settlement",aq="slice",ar="Run Plan Season with episodes holding only episode_to_rewrite, changed as tell_them says.",au="startsWith",av="Episode ",aw="written",ax="currentSituation",ay="unplaced",az="people",aA="operationAvailability",aB="opponents",aC="replace",aD="Season finale",aE="place",aF="$name",aG=" and ",aH="playing",aI="what_happens",aJ="Season replan",aK="faction",aL="question",aM="unknown",aN="Episode pace",aO="This scene's episode check is already answered.",aP="push",aQ="trails",aR="could_arrive_from_the_sea",aS="update",aT="Current season",aU=" cannot be read. Tell the world's author.",aV="with ",aW=" (level ",aX="flatMap",aY="fileTypeSlug",aZ="join",a$=". Run Do First for the exact update().",a_="dead",a0="Valor combat",a1="name",a2="the_strong_here",a3="title",a4="situation",a5="episode",a6="far_above_the_party",a7="season_power",a8="split",a9="some",ba=", ",bb="No planned season is running: ",bc="pending_review",bd="primaryFaction",bf="toLowerCase",bg=".",bh="Character",bi="findIndex",bj="place_changes",bk="Quest log",bl="replan",bm="continues",bo=". Play the current scene.",bp="find",bq="troops_this_party_can_fight",br="This episode",bs="At sea: ",bu="story_actors",bv="review",bw="indexOf",bx="power",by="if_ignored",bz="season",bA="tell_them",bB=" ",bC=" of ",bD=": ",bE=" is travelling with ",bF=" is ",bG="offstage",bH="level",bI="away or out of reach",bJ="text",bK="test",bL="bring_on_stage",bM="character",bN="from Day ",bO="label",bP="trackers",bQ="abandon",bR=" After Award XP: ",bS="marks",bT="cliffhanger",bU="Question",bV="fields",bW="ship-compartment",bX="minor-adventure",bY=" in one call. ",bZ="planSeason",b$="finale:",b_="there",b0="handled",b1="outcome",b2="cast",b3="Last outcome",b4=", and ",b5="left",b6="scheme",b7="content",b8="passengers",b9="entries",ca="fight",cb="missing",cc=" continues.",cd="opened_day",cf=". ",cg="rewrite",ch="no faction",ci="trim",cj="stringify",ck="places",cl="uncertain",cm="size",co="The page ",cp="Next beat",cq="here",cr="Skeleton:",cs="from",cu=", not at ",cv=" without ",cw="run_again",cx="abandoned",cy="reroll",cz="new_arc",cA="card_marks",cB="regions",cC="next_fits",cD="finale",cE="gone",cF="crew",cG="sort",cH="game",cI="episode ",cJ="twist",cK=" or ",cL="escort",cM=" at ",cN="Deckhand",cO="resolved",cP="incident",cQ="civilian",cR="records",cS=" first.",cT="notToday",cU=". Take "
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,s=Array.isArray,o=JSON.stringify,i=JSON.parse,r=Math.max,l=Math.floor,c=String,p=Boolean,d=e=>new Set(e),u=e=>{throw new Error(e)}
let f,h,m,w,g
const y=e=>i(/```json\s*([\s\S]*?)```/.exec(e?.[b7])?.[1]||"null"),_={what_happens:90,if_ignored:40,choice:40,cliffhanger:30},b=e=>c(e||"")[ci]()[bf](),v="Run Plan Season with new_arc true",S="Run Plan Season with no input",k=e=>e.files("Lore"),x=(e,t)=>e.currentState[aS](t),T=e=>{const t=String(e||"")[ci](),n=/#[0-9a-f]{6,}$/i[bK](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bK](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bK](t)?t[aC](/#[0-9a-f]+$/i,"")[a8]("-")[ab](Boolean).map(e=>e[0].toUpperCase()+e[aq](1))[aZ](bB):e},C=(e,t)=>{const n=String(e??"")[aC](/\s+/g,bB)[ci]()
return n[aa]>t?n[aq](0,t-1).trimEnd()+"…":n},P="Script Memory",$=async(game,e)=>await game.files(P).get(P)||(e?await game.files(P).create({name:P,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),E=(game,e)=>(async(game,e,t)=>{const n=await $(game,!1),a=n&&n[bS]&&n[bS][t]
return null==a?null:JSON.parse(JSON[cj](a))})(game,0,e),I=e=>cR===e.kind&&"Vessel"===e[bO]
async function A(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/.exec(String(n[b7]||"")),s=a&&JSON.parse(a[1])
if(!s?.[aQ]||!s[az])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const o=await E(game,"Where now")||{},i=e(o.wait||[])
for(const e of i)for(const t of s.needed_by?.[e]||[])i.add(t)
const r=e(),l=e()
for(const e of Object.values(o.conflicts||{})){for(const n of e[az]||[]){const a=e.names?.[n]||t(s[az])[bp](e=>s[az][e][7]===n)
a&&(r.add(a),s[aQ][a]||=[])}for(const t of e[ck]||[])l.add(t)}return{unplaced:r,places:l,wait:i,review:t(o[bv]||{}),local:o.local||[],uncertain:o[cl]||[],passengers:o[b8]||{},instead:e(t(o.instead||{})),trails:s[aQ],people:s[az],at:o.at||{},off:e(o.off||[]),dead:o[a_]||{}}}function j(e,t,n){if(e[ay]?.has(t))return aM
const a=e[az][t]?.[7],s=e[aQ][t]||[],o=e.at[a]
if(e[b8]?.[a]?.[1]>(o?.[1]??-1))return aM
let i=o?.[0]||null
if(i?.[au](aV)){const t=s[bp](e=>e[0]===o[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,r,l]of s)t>(o?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aM:e.off.has(l)||e.wait?.has(l)?i?.[au](aV)&&(i=aM):r[au](aV)||(i=r))
return i}function N(e,t,n,a){if(!a&&e[a_]?.[t])return cE
const s=j(e,t,n)
if(s?.[au](aV)){const t=s[aq](5)
return!a&&!e[a_]?.[t]&&N(e,t,n,1)||aM}return cF===s?(a||0)<2&&N(e,"Luffy",n,(a||0)+1)||null:s}function W(e,t,n,a){const s=[N(e,t,n)]
if(a<=n)return s
const o=e[aQ][t]||[],i=cF===e.at[e[az][t]?.[7]]?.[0]||o[a9](e=>cF===e[2]),r=j(e,t,n),l=r?.[au](aV)?r[aq](5):null,c=i||l?o[am](i&&e[aQ].Luffy||[],e[aQ][l]||[])[cG]((e,t)=>e[1]-t[1]):o
for(const[,o]of c)if(o>n&&o<=a){const n=N(e,t,o)
s[ac](n)||s[aP](n)}return s}function O(e,t,n){if(e[ck]?.[cm])for(const[a,s]of Object[b9](t))if(e[ck].has(q(a)))for(const[t]of s)N(e,t,n)||(e[ay].add(t),e[aQ][t]||=[])}const R=C
function D(e){for(const t of e.map(b)[ab](p)){const e=f.map(e=>({p:e,at:Math.min(...[b(e[0])][am](e[2]).map(e=>{const n=t[bw](e)
return n<0?1e9:n}))}))[ab](e=>e.at<1e9)[cG]((e,t)=>e.at-t.at)[0]
if(e)return e.p}return null}const L=e=>"Script Data - People of "+e
async function M(game,e){const t=y(await k(game).get(L(e)))
return t||u(co+L(e)+aU),t}const F=e=>({name:e[0],level:e[1],rank:e[2]||"",faction:e[3]||"",doing:e[4]||"",ties:e[5]||[],state:e[6]||"",id:e[7]||null}),q=e=>c(e||"")[bf]()[aC](/['’]/g,"")[aC](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aC](/^-+|-+$/g,""),z=(e,t,n)=>n?{slug:q(t),referenceId:n,fileTypeSlug:e}:null,U=/^(marines|world government|cipher pol|sword|world nobles|knights of god|impel down jailers|smoker's pursuit|special science group)$|\bmarine (\d+\w* )?branch$/i,X=(e,t,n)=>"The player's character is a "+e+": the opponents are "+t+"; the people in your_side_here are "+(n||"allies and superiors")+bg,B={marine:[U,X("Marine","pirates and criminals")],"cipher-pol":[U,X("Cipher Pol agent","pirates, criminals and Revolutionaries")],revolutionary:[/^revolutionary army$/i,X("Revolutionary","the World Government, Marines, corrupt rulers and slavers","comrades"),!0]},K=e=>new Error("This Arc has no saved season plan to "+e+". Play the current episode from the Episode tracker."),Q=(e,t)=>e+3+l((t-1)/2),J=(e,t)=>c(e||"")[ci]()[aa]<t,V=e=>[...d((e.actors||[]).map(e=>q(e.actor?.slug||e.actor?.[a1]||e.actor))[ab](p))]
function G(e){const t=i(o(e)),n=()=>o(t)[aa]<=9e3
!n()&&t[al]&&(t[al].truth=R(t[al].truth,400))
for(const e of[a6,aR,"opponents_late_in_the_season",bq])n()||(t[e]=[])
return!n()&&t[al]&&(t[al]={name:t[al][a1],premise:t[al].premise}),n()||(t[a2]=(t[a2]||[])[aq](0,4)),n()||(t.faces=(t.faces||[])[aq](0,4)),o(t)}function H(e,t,n){const a=e[ao][bp](e=>e[ad]>t&&e[aw])
return{...a&&{next_draft:[a[aE],a[aI],a.choice,a[bT]][ab](Boolean)[aZ](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(ca===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.[b1]?" Keep this witnessed outcome: "+n[b1]:"")+" Follow next_call."}}const Z=(e,t)=>{const n=Q(e,t),a=h[ab](e=>e[0]<=n-(t<6?1:0))[cG]((e,t)=>t[0]-e[0])[0]
return[1,2,5][ac](t)?"No fight needed.":"A fight this party can win or lose: level "+n+" or lower"+(a?", for example "+a[1]+aW+a[0]+") under a local name":"")+bg}
function Y(e,t,n,a){t||u("Cannot revise the plan without its season notes. Check the Arc before settling.")
const s=e.map(e=>ah===e[ak]?e:{number:e[ad],status:e[ak],written:!1,title:"Not written yet",place:"",cast:[],opponents:[],what_happens:"",if_ignored:"",choice:"",cliffhanger:""}),o=s.map(e=>{if(ah===e[ak])return{episode:e[ad],beat:e[a3]}
const o=e[ad]===s[aa]?g.at(-1):g[e[ad]-1]||g.at(-2),i=t.beats?.[e[ad]-1]?.[bL]||[]
return{episode:e[ad],beat:o[0],what_it_is:o[1],bring_on_stage:n?i[ab](t=>n(e,t)):[],fight:Z(a||t.party_level||1,e[ad])}}),{region:i,sea:r,party_level:l,side:c,shape:p,twist:d}=t
return{episodes:s,notes:G({region:i,sea:r,party_level:l,side:c,shape:p,twist:d,beats:o})}}const ee="Run Plan Season with replan true and a situation that says what happened."
async function te(game,e,t,a,o){const i=c(e[a7]||"")[ci](),r=b(T(i))
if(!i||!o&&a[aJ]?.arc===e[af]&&b(T(a[aJ][bx]||""))===r)return""
const l=e=>f(e[aF])||[a_,"captured","neutralized"][ac](e[aA]),p=(e,t)=>o?b(e):(t?e+", leader of the "+i+",":i)+" is out of the story. "+ee,d=a.Takedowns||{},u=e[cd]||0,f=e=>{const a=b(T(e))
return(t&&t.advancement_history||[])[a9](e=>e&&"xp"===e.kind&&(e.day||0)>=u&&/^Defeated /[bK](e[bO]||"")&&e[bO][aq](9)[a8](ba)[am](n(d[e.transaction_key]||{}).flat())[a9](e=>b(T(e))===a))}
for(const e of[bh,"NPC"])try{const t=await game.files(e).get(i)
if(t&&b(t[aF])===r)return l(t)?p(t[aF]):""}catch(e){}let h=!1
try{const t=await game.files("Faction").get(i)
h=!!t
const n=t?.boss
if(n?.[aj]&&[bM,"npc"][ac](n[aY])){const t="npc"===n[aY]?"NPC":bh,a=await game.files(t).get(n)
if(!a?.[aF])return""
const o=a[aF],i=b(T(a.$slug||"")),r=b(o),d=e=>{if(e?.[aj])return e[aj]===a[af]
const t="string"==typeof e?e:e&&(e.slug||e[a1])||"",n=c(t)[ci]()[a8]("/").pop()[a8]("#")[0]
return!!n&&(b(T(n))===r||!!i&&b(T(n))===i)}
if(!(e.characters||[])[a9](d)&&!(e[ao]||[])[a9](e=>[e[b2],e[aB]][a9](e=>s(e)&&e[a9](d))))return""
if(l(a))return p(o,!0)}}catch(e){}return!h&&f(i)?p(i,!1):""}const ne=(e,t)=>{const n=e[bi](e=>ah!==e[ak])
return n>=0&&(n<e[aa]-1||!t)}
async function ae(game,e,t,n,a,s){const o=function(e,t,n,a){const s=av+t[ad]+bC+n
return t[aw]?[[bU,R(e,158)],[br,R(s+ba+t[a3]+" ("+t[aE]+"), draft: "+t[aI],158)],["Cast",R((t[b2]||[])[aZ](ba),158)],["Opponents",R((t[aB]||[])[aZ](ba)||"Nobody to fight in this episode.",158)],["If the player does nothing",R(t[by],158)],[cp,R("The choice: "+String(t.choice||"")[aC](/^The choice:\s*/i,""),158)],["A sign to show",R("Possible ending: "+t[bT],158)],...a?[[b3,R(a,158)]]:[]]:[[bU,R(e,158)],[br,s+", Not written yet."],[cp,"Not written yet. Run Plan Season with no input before play."],...a?[[b3,R(a,158)]]:[]]}(e,t,n,a?"":s)[am](a?[["Rewrite first",av+t[ad]+" needs a change before play. "+S+cS]]:[])
await x(game,{trackers:{Episode:{hidden:!0,lasts:cH,fields:o.map(([e,t])=>({kind:bJ,label:e,text:t}))}}})}const se=e=>e[ab](e=>e[aw]).map(e=>e[aE])[ab]((e,t,n)=>e&&n[bi](t=>b(t)===b(e))===t),oe=e=>1===e[aa]?cI+e[0]:"episodes "+(e.at(-1)-e[0]===e[aa]-1?e[0]+" to ":e[aq](0,-1)[aZ](ba)+aG)+e.at(-1),ie="episodes: list with number, title, place (existing), cast (2-6 exact names), opponents (within reach or []), what_happens (who does what/why, naming cast, built on a One Piece feat, gag, vow, reveal or wonder), if_ignored, choice, cliffhanger. write_these gives beat, cast and fight."
function re(e,t,n){const{homeOf:a,partyNow:s,regions:o,presence:i}=n,r=e=>e?.[aX](e=>{const[a,s]=c(e)[a8](aW)
return n[a_].has(b(a))||s&&(!i[b_](a,n[cq]||t.region)||!n.verified(a))?[]:[s&&(n.refresh(a)||i.today>1)?n[bO](a,parseInt(s,10),e):e]}),l={...n.live,...e[ax]&&{last_outcome:e[ax]}},u=e[ao],f=u[ab](e=>!e[aw]&&ah!==e[ak]),h=u[aa]-f[aa],m=e[aL]?.[au](cr)
if(!m&&!f[aa])return{...l,done:!0,tell_them:"The season is fully written: "+u[aa]+" episodes. Check the current draft against the last outcome and scene before play. If it no longer fits, run Plan Season with replan true.",next_call:null}
const w=f[aq](0,4),g=w.map(e=>e[ad]),y=u[ab](e=>e[aw])[aX](e=>e[b2]||[]),_=e=>t=>(e=>!n[a_].has(b(e))&&b(e)!==b(n.pc?.[aF]))(t)&&n.verified(t)&&!i[ay](t)&&!le(t,e,a,s,n.movedTo),v=u[bp](e=>ah!==e[ak])?.[ad]||1,S=(e,t)=>n=>_(e)(n)&&(t===v?i[b_](n,e):i.stays(n,e)),k=e=>(o[e]||[]).map(e=>e[0])[ab](_(e)),x=(t.faces||[])[am](t.opponents_within_reach||[],t[a2]||[]).map(e=>c(e)[a8](aW)[0])[am](n[cq]?k(n[cq]):[])[ab]((e,t,a)=>e&&!/^Nobody named/[bK](e)&&a[bw](e)===t&&!y[ac](e)&&_(n[cq])(e)&&i[b_](e,n[cq]))[aq](0,6),C=w.map(e=>{const a=t.beats?.[e[ad]-1]||{},r=n[cq]||D([T(e[aE])])?.[0],l=(a[bL]||e[b2]||[])[ab](S(r,e[ad])),c=k(r)[ab](S(r,e[ad])),d=c[ab](e=>!y[ac](e))[am](c,s.map(e=>n.known[e]?.[a1])[ab](p)[am]((o[bs+t.sea]||[]).map(e=>e[0]))[ab](S(r,e[ad])))
for(const e of d){if(l[aa]>=2)break
l[ac](e)||l[aP](e)}return{number:e[ad],beat:a.beat||e[a3],what_it_is:a.what_it_is||"",...r&&{place:r},bring_on_stage:i.paired(l),fight:a[ca]||""}}),P=!n.live[bj]&&n[cq]?k(n[cq]).map(e=>i.daysLine(e,n[cq]))[ab](p):[],$={...l,...n[aE]&&{current_place:n[aE]},present:r(n.present),...t.side&&{side:t.side,your_side_here:r(t.your_side_here)},...t[a6]&&{far_above_the_party:r(t[a6])},write_these:C,not_seen_yet:x,...P[aa]&&{comes_and_goes:P[aq](0,6)}},E=se(u),I=d(y.map(b))[cm],A=E[aa]&&E[aa]<3,j=" The season needs 3 or more places and 6 or more existing people across its episodes"+(A?": use a place other than "+E[aZ](aG)+" in these":"")+(I&&I<6?(A?b4:bD)+"bring on "+(6-I)+" more people":"")+bg
if(m){const e=t[al],a=d([...n[a_]].map(q)),s=n.live[bj]||t[bu]?.[a9](e=>a.has(e)||n.changed.has(e))||e?.who_wants_what?.[a9](e=>n[a_].has(b(e[a8](":")[0])))?null:e
return{...$,canon_storyline:s||null,the_strong_here:r(t[a2]),faces:r(t.faces),shape:t.shape,twist_rolled:t[cJ],tell_them:"Write the season and "+oe(g)+bY+(t.side?t.side+bB:"")+(s?"This place has a canon storyline, "+s[a1]+" (canon_storyline): build the season on it. ":"")+"Shape: "+t.shape+" season: title, question, power ("+(n.live[bj]?"confirmed person/faction":"from the_strong_here")+", exact name), scheme (step by step if unstopped), twist (named people: "+t[cJ]+"), finale (climax and two endings). "+ie+j+" Use research() on the power first. The plan stays with you: your reply to the player is the story alone.",next_call:"Run Plan Season once with "+oe(g)+". Nest title, question, power, scheme, twist and finale inside season."}}return{...$,tell_them:h+bC+u[aa]+" episodes are written. Write "+oe(g)+bY+ie+j+" Start from last_outcome and current scene; keep choices open, revise season if needed."+(x[aa]?" Not seen yet this season: "+x[aZ](ba)+bg:"")+(h>=2&&!f[a9](e=>aH===e[ak])?" That is enough to play: you may go on with the story and write these at the next quiet moment.":""),next_call:"Run Plan Season with episodes ("+oe(g)+")."}}const le=(e,t,n,a,s)=>{if(a[ac](b(e)))return!1
const o=s&&s[b(e)]
if(o)return!!t&&!o[ac](t)
const i=n[b(e)]
return!(!t||!i||i===t||/^At sea/[bK](i))}
function ce(e,s,o,i,r,l){const c={},p={},u=i-o+1
for(const[e,n]of t(s))for(const t of n)c[t[0]]=e
for(const t of[...a(e[aQ]),...a(e[a_]||{})])p[b(t)]=t
e[a_]&&(r=r[ab](t=>!e[a_][p[t]]&&(!e[ay]?.has(p[t])||l?.[ac](t))))
const f=(t,n)=>{const a=N(e,t,n)
return null===a?c[t]||(e[az][t]||[])[9]||null:a},h=(e,t)=>t&&!r[ac](b(e))&&p[b(e)]||null,m=(e,t)=>{const n=[]
for(let a=o;a<=i;a++)f(e,a)===t&&n[aP](a)
return n},w=(e,t)=>{const n=h(e,t),a=n?m(n,t):[]
if(!n||!a[aa]||a[aa]===u)return null
const s=[]
for(const e of a){const t=s[s[aa]-1]
t&&t.to===e-1?t.to=e:s[aP]({from:e,to:e})}return s.map(e=>({from:e[cs],to:e.to===i?0:e.to}))},g=(e,t)=>{const n=w(e,t)
if(!n)return null
const a=1===n[aa]
return[n.map(e=>{const t=e[cs]>o
return t&&e.to?(e.to===e[cs]?"on Day "+e[cs]:bN+e[cs]+" to Day "+e.to)+(a?" only":""):t?bN+e[cs]:"until Day "+e.to})[aZ](aG),"cast "+e+" only in an episode played "+n.map(e=>{const t=e[cs]>o
return t&&!e.to?bN+e[cs]+" on":t?"on "+(e.to===e[cs]?"Day "+e[cs]:"Days "+e[cs]+" to "+e.to):"by Day "+e.to})[aZ](cK)+bg]},y={}
for(const t of a(e[aQ])){if((l||r)[ac](b(t))||e[a_]?.[t])continue
const n=j(e,t,o)
n?.[au](aV)&&!e[a_]?.[n[aq](5)]&&aM!==f(t,o)&&(y[b(t)]={n:t,escort:n[aq](5)})}return{today:o,travel:y,unplaced:e=>{const t=p[b(e)]
return t&&!(l||r)[ac](b(t))&&aM===f(t,o)?t+" is at an unconfirmed location":null},paired:e=>[...d(e[aX](e=>{const t=y[b(e)]?.[cL]
return t&&!(l||r)[ac](b(t))?[e,t]:[e]}))],passage:(t,n,a,s)=>{const o=y[b(t)]
return!o||a[ac](b(o[cL]))||(l||r)[ac](b(o[cL]))||s&&n&&m(o.n,n)[a9](t=>!j(e,o.n,t)?.[au](aV))?null:o.n+bE+o[cL]},possible:(e,t)=>{const n=h(e,t)
return!n||m(n,t)[aa]>0},namedIn:e=>n(p)[ab](t=>!r[ac](b(t))&&pe(e,t)),there:(e,t)=>{const n=h(e,t)
return!n||f(n,o)===t},stays:(e,t)=>{const n=h(e,t)
return!n||m(n,t)[aa]===u},daysLine:(e,t)=>{const n=g(e,t)
return n&&e+" is at "+t+bB+n[0]+" (canon calendar). "+n[1][aC](/^c/,"C")},castWhen:(e,t)=>{const n=g(e,t)
return n?n[1][aC](/^c/,"C"):""},notToday:(t,n)=>{if(e[a_]?.[p[b(t)]])return t+ge
const a=h(t,n)
if(!a||f(a,o)===n)return null
const s=(w(t,n)||[])[0]
return s&&s[cs]>o?t+" reaches "+n+" on Day "+s[cs]:t+bF+(e=>{const t=f(p[b(e)],o)
return cE===t?"gone from the story":aM===t?"at an unconfirmed location":t?ye(t):"away"})(t)+cu+n}}}const pe=(e,t)=>c(e||"")[a8](t)[a9]((e,n,a)=>n&&(/\p{Lo}/u[bK](t)||!/\p{L}$/u[bK](a[n-1])&&!/^\p{L}/u[bK](e))),de=(e,t,n,a)=>{const s=(e[az].Luffy||[])[7]
if(!s||!n||!t[ac]("luffy"))return e
const o=r(-1,null==(e.at[s]||[])[1]?-1:e.at[s][1],...(e[aQ].Luffy||[])[ab](e=>e[1]<=a).map(e=>e[0]))
return{...e,at:{...e.at,[s]:[n,o]}}},ue=a(_),fe=["number","title","place","cast","opponents",...ue],he=(t,n)=>{const a=n?.beats?.[t[ad]-1]?.[bG]
return{...e(fe[ab](e=>null!=t[e]).map(e=>[e,t[e]])),...a&&{offstage:a}}},me=e=>(e[b2]||[])[aq](0,6)[am]((e[aB]||[])[aq](0,4)).map(e=>b(T(e))),we=(e,t)=>(t||[])[ab](t=>!me(e)[ac](b(t))&&ue[a9](n=>pe(e[n],t))),ge=" is gone from the story",ye=e=>/^At sea: /[bK](e)?e[aC](/^At sea: /,"at sea in the "):"at "+e,_e=(e,t)=>e[b(t)]?.id||b(t)
function be(e,t,n){const{known:a,pc:s,P:o,troopsNow:i,homeOf:r,partyNow:l,presence:u}=n,f=[],m=(t,n)=>C(e[t],n)
J(e[a3],3)&&f[aP]("no title."),J(e[aE],3)&&f[aP]("no place.")
const w=e[b2][aq](0,6).map(e=>C(e,80)),g=d(),y=w[ab](e=>a[b(e)]),v=w[ab](e=>!a[b(e)]),S=(e[aB]||[])[aq](0,4).map(e=>C(e,80))[ab](p),k=aH!==t[ak],x=me(e),P=we(e,e[bG])
for(const e of d(w[am](S)))n[a_].has(b(T(e)))&&f[aP](T(e)+ge+". Remove them from the cast and opponents."),n.away(e,k)&&f[aP](e+" is away. Choose someone present.")
for(const e of y){const t=_e(a,e)
g.has(t)&&f[aP](e+" appears twice. Replace the duplicate."),g.add(t)}(e[b2][aa]>6||g[cm]<2||v[aa])&&f[aP]("Cast 2 to 6 people by exact name"+(v[aa]?" (not found: "+v[aZ](ba)+")":"")+bg)
const $=D([T(m(aE,80))])?.[0],E=[...d(y[am](S[ab](e=>a[b(e)])))],I=E[ab](e=>(k||!n.sceneNow[ac](b(e)))&&le(e,$,r,l,n.movedTo))
I[aa]&&f[aP](I.map(e=>((e,t,n)=>{const a=(n||{})[b(e)],s=(a||[])[ab](e=>cE!==e)
return a?e+(s[aa]?bF+s.map(ye)[aZ](" / ")+" during this season (canon calendar)":ge):e+" lives in "+t[b(e)]})(e,r,n.movedTo))[aZ](ba)+", not "+$+": cast people of "+$+", the party or people at sea.")
const A=[]
if($)for(const e of E)if(!I[ac](e))if(aH===t[ak]){const n=u[cT](e,$)
n&&f[aP](n+" (canon calendar); today is Day "+u.today+cU+e+" out of episode "+t[ad]+bg+(u.castWhen(e,$)?bB+u.castWhen(e,$):""))}else u.stays(e,$)||A[aP](u.daysLine(e,$)||e+" is not at "+$+" every day of the season (canon calendar).")
const j=d(x.map(u[ay])[ab](p)),N=e=>u.passage(e,$,x,k),W=d(E.map(N)[ab](p))
for(const t of ue){const n=u.namedIn(e[t])[ab](e=>{if(s&&b(e)===b(s[aF])||P[ac](e))return!1
const t=u[ay](e)
if(t)return j.add(t),!1
const n=N(e)
return n?(W.add(n),!1):k?!u.possible(e,$):u[cT](e,$)})
n[aa]&&f[aP](t+" names "+n[aZ](aG)+($?cu+$+(k?" during the season":" today"):", gone from the story")+": write "+t+cv+n[aZ](aG)+". For a purely historical reference, list the name in offstage.")}j[cm]&&f[aP]([...j][aZ](cf)+". Keep them off stage until a scene, the party or a confirmed arrival places them. List historical references in offstage."),W[cm]&&f[aP]([...W][aZ](cf)+". Keep them together in the cast, remove the passenger or list a purely historical reference in offstage.")
for(const t of ue[am](a3))/^\s*not written yet/i[bK](c(e[t]||""))&&f[aP](t+' still holds the placeholder "Not written yet": replace it with your own '+t+bg)
for(const t of ue)J(e[t],_[t])&&f[aP](t+" is too thin ("+_[t]+" characters or more).")
J(e[aI],_[aI])||!y[aa]||y[a9](t=>b(e[aI])[ac](b(t)[a8](bB)[0]))||f[aP]("what_happens names none of its cast: say who does what."),ue[am](a3)[a9](t=>/\b(invent(ed|s)?|made[- ]up|new (npc|character|person))\b/i[bK](c(e[t]||"")))&&f[aP]("plan no new people: name existing people, or a troop for nameless ones ("+(i[0]?.[1]||"Hired Thug")+").")
const O=Q(o,t[ad])
for(const s of S){const o=a[b(s)],r=o?.[bH]||h[bp](e=>b(e[1])===b(s))?.[0],l=n.down[b(s)]
!l||!k&&t[aB]?.[ac](s)||c(e[aI])[a8](o[a1])[aZ]("@")[a8](/[.!?]/)[a9](e=>e[ac]("@")&&/\b(recover|escap|free|return)/i[bK](e))||f[aP](o[a1]+bF+l+(cb===l?". Name an opponent who has a sheet.":". Choose an opponent who is standing, or write in what_happens how "+o[a1]+" recovers, escapes or is freed.")),null==r?f[aP](o?s+" has no verified level here. Choose a listed opponent or an offered troop.":"opponent "+s+" is neither an existing person nor a troop you were offered."):r>O&&f[aP](s+" is level "+r+", and this episode allows level "+O+" or lower. Keep "+s+" as the power behind it, seen and feared, and field "+(i[0]?.[1]||"a generic troop")+" under a local name.")}return{done:{...t,title:m(a3,80),place:T(m(aE,80)),cast:w,opponents:S,what_happens:m(aI,600),if_ignored:m(by,300),choice:m("choice",300),cliffhanger:m(bT,300),written:!0},bad:f,notes:A,refs:P}}const ve=e=>e&&e.$slug&&e[af]?e.$slug+"#"+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[aa];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[aa]>>2]|=128<<t[aa]%4*8,a[16*n-2]=8*t[aa]
const s=[],o=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,r=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[aa];e+=16){let t=i,n=r,p=l,d=c
for(let i=0;i<64;i++){const r=i>>4,l=0===r?i:1===r?(5*i+1)%16:2===r?(3*i+5)%16:7*i%16,c=d,u=o[4*r+i%4],f=t+(0===r?n&p|~n&d:1===r?n&d|p&~d:2===r?n^p^d:p^(n|~d))+s[i]+a[e+l]|0
d=p,p=n,n=n+(f<<u|f>>>32-u)|0,t=c}i=i+t|0,r=r+n|0,l=l+p|0,c=c+d|0}return[i,r,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aZ](""))[aZ]("")}(e[af])[aq](0,8):null,Se={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Plan a season for any place/level. Open with new_arc true, resume with no input, send season/episodes, or check at scene close.",beforeNarrationTrigger:"Episode's Question is No season planned or starts with Skeleton, Plan Season asked for episodes, or the episode ended.",visibility:"gm",input:{new_arc:{type:"boolean",optional:true,description:"Open first/next season."},region:{type:"string",optional:true,description:"Island/country if scene gives none."},reroll:{type:"boolean",optional:true,description:"Reroll unwritten season."},season:{type:"object",optional:true,description:"Season plan.",properties:{title:{type:"string"},question:{type:"string"},power:{type:"string",description:"Exact person/faction name."},scheme:{type:"string"},twist:{type:"string"},finale:{type:"string"}}},episodes:{type:"array",optional:true,description:"Up to 4 episodes.",items:{type:"object",properties:{number:{type:"integer",optional:true,minimum:1,maximum:10},title:{type:"string"},place:{type:"string"},cast:{type:"array",items:{type:"string"},description:"2-6 exact names."},opponents:{type:"array",optional:true,items:{type:"string"}},offstage:{type:"array",optional:true,items:{type:"string"},description:"Afar/historical names only."},what_happens:{type:"string"},if_ignored:{type:"string"},choice:{type:"string"},cliffhanger:{type:"string"}}}},check:{type:"object",optional:true,description:"Scene outcome for current episode.",properties:{arc:{type:"string",description:"Copy from episode_check."},episode:{type:"integer",minimum:1},scene_turn:{type:"integer",description:"Copy scene_turn from episode_check."},status:{type:"string",enum:["continues","played","left"],description:"Played once the episode's choice is made, by words or by force. Continues while that choice waits. Left on moving on."},next_fits:{type:"boolean",optional:true,description:"True if drafts still fit outcome and location. False on continues rewrites this episode once, then settles it."},outcome:{type:"string",description:"One sentence of what happened."}}},review:{type:"boolean",optional:true,description:"Open episode check."},advance:{type:"boolean",optional:true,description:"Legacy check."},finish:{type:"boolean",optional:true,description:"Legacy close."},late:{type:"boolean",optional:true,description:"Legacy flag."},situation:{type:"string",optional:true,description:"With replan/abandon: current situation."},replan:{type:"boolean",optional:true,description:"Rewrite current/later episodes."},abandon:{type:"boolean",optional:true,description:"Close active season early (no finale XP)."}},run:async(o,{game})=>async function(game,e,t,n){const a=await n()
if(a[cw]||a.done&&a.update_key||Object.values(t||{})[a9](e=>null!=e))return a
const s=JSON[cj](a)
let o=0
for(let e=0;e<s[aa];e++)o=31*o+s.charCodeAt(e)|0
const i=s[aa]+bg+o,r=game.currentTurn,l=await $(game,!0),c=l[bS]?.["Bare runs"],p=c?.t===r?c.s:{},d=p[bZ]===i,u="Same answer as before. "+(a.next_call||"Send season, episodes or check inside input as the last answer asks, or play the scene.")
if(p[bZ]===i+"!")throw new Error(u)
return await l[aS]({marks:{...l[bS],"Bare runs":{t:r,s:{...p,[e]:i+(d?"!":"")}}}}),d?{...a,tell_them:u}:a}(game,bZ,o,async()=>{const _=Date.now(),P=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[aE]?.file?.[aj]&&(await E(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,P))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await async function(game){const e="Script Data - Season Tables",t=e=>"string"==typeof e&&""!==e[ci](),n=e=>s(e)&&2===e[aa]&&e.every(t),a=(e,t)=>s(e)&&e[aa]>0&&e.every(t)
let o=null
try{o=y(await k(game).get(e))}catch(e){o=null}o&&a(o.PLACES,e=>s(e)&&t(e[0])&&t(e[1])&&s(e[2])&&e[2].every(t))&&a(o.TROOPS,e=>s(e)&&Number.isInteger(e[0])&&t(e[1])&&t(e[2]))&&a(o.SHAPES,n)&&a(o.TWISTS,t)&&a(o.BEATS,n)||u(co+e+aU),({PLACES:f,TROOPS:h,SHAPES:m,TWISTS:w,BEATS:g}=o)}(game)
const N=await async function(game,e){const t=e[az][bp](e=>e.isPlayer),n=Se[t?.file?.[aj]]
if(!n||e.travel||e[bP][a9](e=>a0===e[a1]))return null
const[a,s,o,i="Location"]=n,r=(t,n)=>e[bP][bp](e=>e[a1]===t)?.[bV][bp](e=>e[bO]===n),l="Set the opening in "+a+cM+s+" with "+o+a$,c=r("Do first","Now")?.[bJ],p="Place "+t[a1]+cM+s+" in "+a+a$,d=c===l||c===p,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[aE]?.file?.[aj]
if(!d&&(game.currentTurn>1||!r(bk,"Main quest")?.items?.[a9](e=>"Decide what to do about the trouble in front of you."===e[bJ]&&(!e.state||"open"===e.state))))return null
if("Not set"!==r(bk,aT)?.[bJ]||"No season planned."!==r("Episode",bU)?.[bJ]||"Not established"!==r("Next canon event","Event")?.[bJ])return null
const f=await game.files(i).get(a)
if(!f)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const h=e[aE]?.file?.[aj]!==f[af]
if(h&&!u)return null
const m=e[az][bp](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e.file?.[aj]),w=cN===o?null:await game.files("Character").get(o)
if(!w&&cN!==o)return{tell_them:"Find the original Character file for "+o+" before opening at "+a+bg}
const g=e[az][a9](e=>w?e.file?.[aj]===w[af]:e[a1]===o),y=!h&&!m&&g
if(y&&(t.area===s||c===p||!t.area&&!e.map&&d))return null
const _=[],b=(e,t,n)=>_[aP]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",az,m[a1]),h&&b("set",aE,ve(f)),!h&&g||b("add",az,{...w?{id:ve(w)}:{name:o,what:"A deckhand on a moored pirate launch"},position:s,how:cq,side:"Rika"===o?"ally":"neutral"}),(h||t.area!==s)&&b("set","people["+t[a1]+"].position",s)
const v=y?p:l
return c!==v&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:cH,fields:[{kind:bJ,label:"Now",text:v}]}}}),{tell_them:"Open in "+a+cM+s+" with "+o+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[cj]({edits:_})+")"}}(game,P)
if(N)return N
const X=await game.playerCharacter(),Q=X?.[bH]||1,ie=P[bP]||[],fe=e=>ie[bp](t=>t[a1]===e),ye=fe(bk),ke=(fe("Party")?.[bV]?.[bp](e=>cR===e.kind)?.[b9]||[]).map(({ref:e})=>({name:e?.[a1],file:e})),xe=ke.map(e=>b(e[a1])),Te=(e=>new Set((e[bP]?.[bp](e=>"Split Party"===e[a1])?.[bV]||[])[aX](e=>e[b9]||[])[ab](e=>!e[bV]?.[a9](e=>"Whereabouts & Task"===e[bO]&&/^with the party/i[bK](e[bJ]||""))).map(e=>String(e.ref?.[a1]||"")[bf]())))(P),Ce=xe[ab](e=>!Te.has(e)),Pe=P[az][ab](e=>e.isPlayer||e.of||e.what||[bM,"npc"][ac](e.file?.[aY])),$e=Pe.map(e=>e[a1]),Ee=$e.map(b),Ie=Ce[am](Ee),Ae=D([P[aE]?.[a1],P[aE]?.within]),je=(await $(game,!1)||{})[bS]||{},Ne=je.Season||je[aD],We=(e,t)=>((game,e,t)=>async function(game,e,t,n){const a=await $(game,!0),s={...a&&a[bS]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aS]({[e]:s})}(game,bS,e,t))(game,e,t),Oe=(e=>{const t=e&&e.time
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i.exec(String(t&&(t[bO]||t)||""))||[0,1])[1])})(P),Re=Ne?.[a1]||(Le=ye,c(Le?.[bV]?.[bp](e=>aT===e[bO])?.[bJ]||"")[ci]()),De=[Re][am]([...Re.matchAll(/\s+[—–|;,&-]\s+|\n/g)].map(e=>Re[aq](0,e.index)).reverse()).map(e=>e[ci]())[ab](e=>e&&!/^not set$/i[bK](e))
var Le
let Me=Ne?await async function(game,e){const t=e&&e.Season,n=([][bp](e=>bk===e[a1])||{})[bV]||[],a=t&&t[a1]?t[a1]:String((n[bp](e=>aT===e[bO])||{})[bJ]||"")[ci]()
return!a||/^not set$/i[bK](a)?null:game.files("Arc").get(a)}(game,{Season:Ne}):null
for(const e of Ne?[]:De[aq](0,4))if(Me=await game.files("Arc").get(e),Me)break
const Fe="active"===Me?.[ak]&&Me[ao]?.[aa]?Me:null,qe=Fe?.[af],ze=Fe?.[aF],Ue=Fe&&je[ap]?.arc===qe?je[ap]:null,Xe=()=>te(game,Fe,X,je),Be=!Me,Ke=Me&&b(Me[aF])===b(Re),Qe=Ke&&[cO,cx][ac](Me[ak])
null==o[a4]||(o[bl]||o[bQ])&&C(o[a4],400)||u("Give a played situation with replan or abandon true.")
const Je=o[bz]||o[ao]||o[cy]||o.advance
if((o[bl]||o[bQ])&&(Je||o[bv]||o.finish||o[cz]||o[bl]&&o[bQ])&&u("Send replan or abandon alone with optional situation."),o.check){if((Je||o.finish||o[cz]||o[bl]||o[bQ])&&u("Send check alone; review current episode before changing the plan."),!Ke||b(o.check.arc)!==b(Me[aF]))return{tell_them:"Check is for another Arc. Copy arc from Do First's episode_check."}
if(Qe)return{tell_them:"That Arc has already closed."}}const Ve=(o.finish||o[cz])&&je[aD]||null
if(o.finish){const e=Me?.[ao]?.at(-1)
if(Ke&&e?.[aw]&&!Me[ao][a9](e=>ah!==e[ak])||u("Finish playing the named season's finale before closing it."),Qe&&Ve?.arc!==Me[af])return{tell_them:"The season is already closed.",next_call:v+bg}
const t=Ve?.arc===Me[af]?Ve:{arc:Me[af],name:Me[aF],episode:e[ad]||Me[ao][aa],unit:e[aB]?.[aa]&&!o.late?bX:cP},n=[],a=()=>({tell_them:n[aZ](bB),run_again:ag})
if(!t.closed){const s=q(Me[aF])
for(let e=t;;){const t=await scripts.awardXP(e.episodePaid?{unit:"arc",label:Me[aF]}:{unit:e.unit,label:av+e[a5],transaction_key:s+"-ep-"+e[a5]})
if(n[aP](t[bA]),t[cw])return a()
if(e.episodePaid)break
if(e={...e,episodePaid:!0},await We(aD,e),Date.now()-_>1200)return a()}Qe||await Me[aS]({status:cO,resolved_day:Oe,summary:"Finale played: "+e[a3]+".\n"+R(Me[ax],300)}),await We(aD,{...t,episodePaid:!0,closed:!0})}return null!=t.offered?{tell_them:"The season is closed and the World Update choice has been offered."}:{tell_them:n[am](Me[aF]+" is closed.")[aZ](bB),next_call:ag}}if(o[cz]){if(Ve){const e=(X?.scene_state?.[cA]||[])[ac](b$+Ve.update_key+":no")
null!=Ve.offered&&(e||Ve.done)||u("Open the next season after the finale's World Update choice. Follow Do First.")}(Je||o[bv]||o.late||o[bl]||o[bQ])&&u("Open a new Arc in its own call with new_arc true. For the current Arc, repeat your call without new_arc."),Be||Qe||(Fe&&u("New Arc refused. Keep the current episode. "+S+" to resume planning."),u("New Arc refused: "+Me[aF]+bF+Me[ak]+bo))}else Fe||(Be&&u("No planned season is running. "+v+" to open the first Arc. Follow its next_call."),Qe&&u(bb+Me[aF]+" has closed. "+v+bg),u(bb+Me[aF]+bF+Me[ak]+bo))
let Ge=null
if(Fe?.notes)try{Ge=i(Fe.notes)}catch(e){Ge=null}if(o[bQ]){fe(a0)&&u("Finish the fight before closing the season.")
const e=C(o[a4],400)||Fe[ax]||"",t=Fe[ao][ab](e=>ah===e[ak])[aa]
await Fe[aS]({status:cx,resolved_day:Oe,currentSituation:e,summary:"Closed early after episode "+t+bC+Fe[ao][aa]+bg+(e?"\n"+R(e,260):"")})
const n=await $(game,!0),a={...n[bS]||{}}
for(const e of[ap,ai,aN,aJ])delete a[e]
return await n[aS]({marks:a}),await x(game,{trackers:{Episode:{hidden:!0,lasts:cH,fields:[{kind:bJ,label:br,text:"Closed early. "+v+bg}]}}}),{season:ze,abandoned:!0,tell_them:ze+" closed early (no finale XP). "+v+bg,next_call:v+bg}}if(o[bl]&&fe(a0)&&u("Finish the fight before replanning."),o.check||o[bv]||o.advance){fe(a0)&&u("A fight is still open. If no foe stands, run Fight with {} and follow its next_call: a new episode_check comes. If foes still fight, play on; the check waits.")
const e=Fe[ao],t=e[bi](e=>ah!==e[ak]),s=o.check,i=game.currentTurn||0,r=Ue||{},l=r.calls||{},c=r[cg],f=(e,t=r.redo||null)=>We(ap,{arc:qe,calls:l,rewrite:e||null,redo:t}),h=async(e,t,s)=>{const o=Ie[am](b(Fe[a7])),i=(e,t,n)=>n[bw](e)===t,r=e=>!Ee[ac](b(e))&&(Te.has(b(e))||xe[ac](b(e))),l=e[b2]||[],c=e[aB]||[],u=(t?s?s.out:[]:l[am](c))[ab]((e,t,n)=>i(e,t,n)&&r(e)),f=Oe,[h,m]=D([T(e[aE])])||[],w=Ae?.[0],g=de(await A(game),Ie,w,f),y=m&&g[ck][cm]?await M(game,m):null
y&&O(g,y[cB],f)
const _=ce(g,{},f,f+8,o,Ie),v=me(e),k=we(e,Ge?.beats?.[e[ad]-1]?.[bG]),x=e=>_[ay](e)||_.passage(e,h,v,!1),C=e=>x(e)||_[cT](e,h),P=d(a(g[a_]).map(b)),$=l[am](c[ab](e=>!t||P.has(b(e))||x(e)))[ab]((e,t,n)=>i(e,t,n)&&!u[ac](e)),E=$[ab](C),I=ue[aX](t=>_.namedIn(e[t]))[ab](e=>!k[ac](e)&&(!t||P.has(b(e))||x(e))),j=[...d(I[am](s?.out||[]))][ab](e=>!$[am](u)[a9](t=>b(t)===b(e))&&C(e)),N=u[am](E,j),W=E[am](j).map(C)
if(!N[aa])return null
const R=[u[aa]?u[aZ](aG)+(u[aa]>1?" are":" is")+" not with the party":"",W[aa]?W[aZ](aG)+" (today is Day "+f+")":""][ab](p)[aZ](b4),L=d(a(g[az]).map(b))
let F=[]
if(m)try{const e=y||await M(game,m)
for(const t of n(e[cB]))for(const e of t)L.add(b(e[0]))
F=(e[cB][h]||[]).map(e=>e[0])}catch(e){if(e&&e.code)throw e}const q=e=>e&&L.has(b(e))&&!(X&&b(e)===b(X[aF]))&&!N[a9](t=>b(t)===b(e))&&!C(e)
let z=l[am]($e)[ab](q)
z[aa]<2&&(z=z[am](F[ab](q))),z=z[ab]((e,t,n)=>n[bi](t=>b(t)===b(e))===t)[aq](0,6)
const U=" Cast needs 2 or more people."+(z[aa]?" These can stay: "+z[aZ](ba)+bg:""),B=e[aw]?" Rewrite episode "+e[ad]+bD+R+cU+N[aZ](aG)+" out of its cast, opponents, what_happens, if_ignored, choice and cliffhanger."+U+" Then run Plan Season with episodes holding only episode_to_rewrite.":" Episode "+e[ad]+" is not written yet: "+R+cf+S+". Then send episode "+e[ad]+" in episodes without "+N[aZ](aG)+bg+U,K=N[ab](e=>x(e)&&!r(e))
return{n:e[ad],text:B,out:N,...K[aa]&&{passengers:K}}},m=ar,w=e=>({episode_to_rewrite:he(e,Ge)})
if(s&&e[a9](e=>e[ad]===s[a5]&&ah===e[ak])){const t=c&&e[bp](e=>e[ad]===c.n&&ah!==e[ak]&&e[ad]>s[a5]),n=!t&&ne(e,!1)?await Xe():""
return{tell_them:av+s[a5]+" is already settled."+(t?c[bJ]:n?bR+n:""),...t&&t[aw]&&w(t),next_call:l[s[a5]]||null}}if(t<0)return{tell_them:"Every episode of "+ze+" is played. Close the season.",next_call:ag}
const g=e[t][ad],y=await E(game,ai)
let _=y?.arc===ze&&y[a5]===g?y:null
const v={season:ze,episode:g},k=e=>({episode_check:{arc:ze,episode:g,scene_turn:_.turn,...e},...H(Fe,g,_)})
if(!s)return o[bv]&&y?.arc===ze&&y[b0]&&(y.answeredOn??y.turn)===i?{tell_them:aO}:(o[bv]&&(!_||_[b0]&&_.turn<i)&&(_={arc:ze,episode:g,turn:i,place:P[aE]?.[a1]||"At sea",source:"scene"},await We(ai,_)),_&&!_[b0]?{...k(),tell_them:"Run Plan Season with check. Copy episode_check and give status and outcome from play."}:{tell_them:o[bv]?aO:"Use Do First's episode_check, or run Plan Season with review true for a finished scene."})
s[a5]!==g&&u("The current episode is "+g+". Check that episode with its own played outcome."),e[t][aw]||u(av+g+" is unwritten. "+S+", then write the episode before settling it.")
const x=c&&c.n===g?c:null
if(_&&_[b0]&&_.turn===s.scene_turn&&x)return{...v,...w(e[t]),tell_them:"This check is already answered. Episode "+g+cc+x[bJ],next_call:m}
if(!_||_.turn!==s.scene_turn||_[b0])return{tell_them:"That scene check is already answered or out of date. Follow Do First's current episode check."}
const $=_[b1]||C(s[b1],400),j=r.redo===g,N=(t,n)=>ae(game,Fe[aL],t,e[aa],n,$)
if($||u("Include one sentence about what happened in the played scene."),ca===_.source&&bm===s[ak]&&null==s[cC]&&e[aq](t+1)[a9](e=>e[aw]))return _[b1]||(await Fe[aS]({currentSituation:$}),await We(ai,{..._,outcome:$})),{episode:g,...k({status:bm,outcome:$}),next_call:"Run Plan Season with check. Copy episode_check and set next_fits true only if the current and later drafts still follow the fight. Otherwise set it false"+(j?": that ends this episode as played.":bg)}
const W={..._,handled:!0,answeredOn:i},R=bm===s[ak]&&!1===s[cC],L=R&&e[t+1],F=L&&j
if(L&&!F){const n=Y(e,Ge,null,Q)
return await Fe[aS]({...n,currentSituation:$}),await f(null,g),await We(ai,W),await N(n[ao][t]),{...v,tell_them:"The choice stays open. Rewrite this episode and its consequences from the played outcome.",next_call:S+bg}}if(bm===s[ak]&&!F){const n=ne(e,!0)?await Xe():"",a=n?null:await h(e[t],!0,x)
Fe[ax]!==$&&await Fe[aS]({currentSituation:$}),await We(ai,W)
const s=function(e,t,n,a,s){return e&&t&&n&&e.arc===t[af]&&e.ep===n[ad]?e:{arc:t?.[af],ep:n?.[ad],day:1===n?.[ad]&&t?.[cd]?t[cd]:a,turn:s||0,cont:0,lastTurn:0,cued:null}}(je[aN],Fe,e[t],Oe,_.turn||i),o=_.turn||i
let r={...s,cont:s.lastTurn===o?s.cont:(s.cont||0)+1,lastTurn:o},l=""
if(!n&&!a){const n=T(e[t][aE]),a=P[aE]?.[a1]||"",s=D([n])?.[0],o=Ae?.[0],c=!(!n||a&&(q(n)===q(a)||s&&o&&q(s)===q(o))),p=(e=>["ship",bW][ac](e[aE]?.file?.[aY]))(P),d=P[aE]?.file,u=p?(e=>e?.[bV]?.[bp](I)?.[b9]||[])((e=>e[bP][bp](e=>"On Ship"===e[a1]))(P)):[],f=e=>e.catch(e=>{if("LIMIT_EXCEEDED"===e?.code)throw e
return null}),h=p&&1===u[aa]&&d?.[aj]?bW===d[aY]?(await f(game.files("Ship Compartment").get(d)))?.ship?.[aj]:d[aj]:"",m=!!h&&h===(await f(game.files("Ship").get(u[0].ref)))?.[af],w=function(e,t,n,a,s){const o=e.cued,i=o?o.day:e.day,r=(e.cont||0)-(o?.cont||0),l=o?o.turn:e.turn,c=i>0?n-i:0
if(!(c>=1||r>=2||l>0&&a-l>=12))return null
const p=(o?.n||0)+1,d={...e,cued:{day:n,turn:a,cont:e.cont||0,n:p}},u=av+t[ad],f="run Plan Season with replan true."
if(s.away)return{next:d,cue:u+" open since Day "+e.day+" (at "+(s[aE]||"sea")+"): "+(s.aboard&&!s.ownShip?"land at "+s.site+", captain acts, or ":"move to "+s.site+cK)+f}
const h=c>=1?c+"d":r>=2?r+"x":"6+ replies"
return{next:d,cue:u+(p>=2?" still stalled ("+h+"): resolve or "+f:" stalled ("+h+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[by]?bD+String(t[by])[aq](0,90):"")+").")}}(r,e[t],Oe,i,{away:c,aboard:p,ownShip:m,place:a,site:n})
w&&(r=w.next,l=w.cue)}return await We(aN,r),n||!a&&!x||await f(a),await N(e[t],a),{...v,...n?{next_call:ee}:a&&{...w(e[t]),next_call:m},...l?{story_momentum:l}:{},tell_them:"The situation is recorded. Episode "+g+cc+(n?bB+n:a?a[bJ]:R?" next_fits was not used: only replan true rewrites the last episode. Play the scene.":"")}}const z=e.map((e,n)=>n===t?{...e,status:ah,what_happens:$,choice:"",cliffhanger:"",if_ignored:"",...b5===s[ak]&&{cast:[],opponents:[]}}:n===t+1?{...e,status:aH}:e),U=z[t+1]&&(b5===s[ak]||!0!==s[cC]),B=U?Y(z,Ge,null,Q):{episodes:z},K=b5===s[ak]&&t>0&&ah===e[t-1][ak]&&!(e[t-1][b2]||[])[aa],J=B[ao],V=J[t+1],G=q(ze)+"-ep-"+g,Z=e[t][aB]?.[aa]&&b5!==s[ak]?bX:cP,te="Run Award XP with unit "+Z+", label Episode "+g+" and transaction_key "+G+bg,se=V?te:ag,oe=V&&!U&&ne(J,!1)?await Xe():"",ie=!V||U||oe?null:await h(V)
if(ie&&(ie[bJ]=ie[bJ][aC](/^ Rewrite/," After Award XP, rewrite")[aC](/^ Episode (\d+) is not written yet/," After Award XP: episode $1 is not written yet")),await Fe[aS]({...B,currentSituation:$,summary:"Season, episode "+(V?.[ad]||g)+bC+J[aa]+bg}),await We(ap,{arc:qe,calls:{...l,[g]:se},rewrite:ie}),await We(ai,W),await We(aN,{arc:qe,ep:V?V[ad]:g,day:Oe,turn:i,cont:0,lastTurn:0,cued:null}),!V){const e=await scripts.awardXP({unit:Z,label:av+g,transaction_key:G})
return await We(aD,{arc:qe,name:ze,episode:g,unit:Z,episodePaid:!e[cw]}),{season:ze,played:g,tell_them:e[bA]+" The finale is settled. World Update closes the season and offers its card.",next_call:se}}await N(V,ie)
const re=oe?bR+oe:ie?ie[bJ]:""
return{season:ze,played:g,episode:V,...ie&&V[aw]&&w(V),tell_them:av+g+" is settled"+(F?" as played: it was rewritten once already":"")+". The Episode tracker shows episode "+V[ad]+ba+V[a3]+bg+re+(V[aw]||re?"":bB+S+" and write it before play.")+(K?" Two skipped episodes in a row: bring trouble on stage next, or run Plan Season with abandon true.":""),next_call:te}}const He=X?.points?.technique?.remaining
if(X&&!o[bz]&&!o[ao]&&!o[bl]&&He>0&&!(X.technique_view||[])[a9](e=>e&&"learned"===e.grant_source&&c(e[a1]||"")[bf]()[au](c(X[aF])[bf]()+":")))return{refused:!0,next_call:"Run Build Technique with character "+X[aF]+bg,tell_them:X[aF]+" has no moves yet: run Build Technique with character "+X[aF]+cS}
let Ze=o[bl]?Ae:D([Ge?.region,P[aE]?.[a1]])
if(!Ze){const e=await game.currentLocation()
e&&(Ze=D([e[aF]][am]((e.tags||[]).map(T))))
for(const t of Ze?[]:await k(game).getMany(["Index - Places 1","Index - Places 2"])){const n=b(c(t?.[b7]||"")),a=n[bw]("- place | "+b(e?.[aF]||P[aE]?.[a1])+" [")
if(a<0)continue
const s=c(t[b7])[aq](a,n[bw]("\n",a)<0?void 0:n[bw]("\n",a))[a8](" | ")
Ze=D(c(s[6]||"")[a8](";")[aq](0,1)[am](c(s[2]||"")[a8](";").map(T),c(s[3]||"")[a8](bB).map(T)))
break}Ze||(Ze=D([await E(game,"Known place")]))}Ze||(Ze=D([T(C(o.region,60)),T(P.travel?.to),o[bl]&&Ge?.region])),Ze||u("Which country or island is this season set in? Read the current Location and its parent. Run Plan Season again with region set to one of these names. "+f.map(e=>e[0])[aZ](ba)+bg)
const[Ye,et]=Ze,{regions:tt,factions:nt,storylines:at,roving:st}=await M(game,et),ot=b(o[bz]?.[bx]||Fe?.[a7]),it=Ie[am](ot),rt=Oe,lt=de(await A(game),it,Ae?.[0],rt),ct={},pt={...tt}
for(const[e,n]of t(function(e,t,n,a){O(e,t,n)
const s={},o={},i={},r=Object.keys
for(const[e,n]of Object[b9](t))for(const t of n)s[t[0]]=e,o[t[0]]=t
for(const l of new Set([...r(e[aQ]),...r(e[a_]||{})])){const r=W(e,l,n,a)
if(1===r[aa]&&null===r[0])continue
const c=r.map(t=>null===t?s[l]||(e[az][l]||[])[9]||null:t)[ab](Boolean)
i[l]=c,s[l]&&!c[ac](s[l])&&(t[s[l]]=t[s[l]][ab](e=>e[0]!==l))
let p=o[l]||e[az][l]?.[aq](0,8)
const d=j(e,l,n)
p&&d&&(p[6]||e[aQ][l]?.[a9](e=>/^with /[bK](e[2])))&&(p=[...p[aq](0,3),"",d[au](aV)?"Travelling "+d:"See their sheet.",[],"",p[7]],s[l]&&(t[s[l]]=t[s[l]].map(e=>e[0]===l?p:e)))
for(const e of c)p&&t[e]&&!t[e][a9](e=>e[0]===l)&&(t[e]=t[e][am]([p]))}return i}(lt,tt,rt,rt+8)))ct[b(e)]=n
if(ot&&![...lt[ay]][a9](e=>b(e)===ot)&&!a(lt[a_])[a9](e=>b(e)===ot)){delete ct[ot]
for(const[e,n]of t(pt)){const t=n[bp](e=>b(e[0])===ot)
t&&!tt[e][a9](e=>b(e[0])===ot)&&(tt[e]=tt[e][am]([t]))}}const dt=Object.create(null)
for(const e of n(tt))for(const t of e)dt[b(t[0])]=F(t)
for(const[e,n]of t(lt[az]))dt[b(e)]||lt[a_][e]||!Ie[ac](b(e))||(dt[b(e)]=F(n))
for(const e of n(pt))for(const t of e)lt[ay].has(t[0])&&it[ac](b(t[0]))&&(dt[b(t[0])]=F(t))
const ut={}
for(const[e,n]of t(tt))for(const t of n)ut[b(t[0])]=e
const ft=h[ab](e=>e[0]<=Q+3)[cG]((e,t)=>t[0]-e[0]),ht=ce(lt,pt,rt,rt+8,it,Ie),mt={},wt=d([...lt[ay]].map(q)),gt=Ae?.[1]===et?Ae[0]:null,yt=[...d([P[aE]?.[a1],Ae?.[0]||Ye].map(q))][ab](e=>lt[ck].has(e))
if(yt[aa]){const e=await game.files("Location").getMany(yt)
mt[bj]=e.map((e,t)=>(e?.[aF]||yt[t])+" — "+R(e?.currentState||"Check the current Location file.",300)),mt.local_rule="Confirm which locals remain. If too few fit, show visitors arriving where possible or set the episode elsewhere."}const _t=je[aJ],bt=o[bl]?await te(game,Fe,X,je,!0):_t?.arc===Fe?.[af]&&_t?.out,vt=(e,t)=>!Ie[ac](b(e))&&(!t&&Te.has(b(e))||bt===b(e)),St=e=>yt[aa]?Ie[ac](b(e)):!vt(e)
for(const[e,n]of t(lt[aQ])){const t=lt.at[lt[az][e]?.[7]];(n[a9](e=>lt.wait.has(e[3]))||t&&!ht[b_](e,Ye))&&wt.add(q(e))}const kt=n(ht.travel)
kt[aa]&&(mt.travelling_together=kt.map(e=>e.n+bE+e[cL]+". Keep them together until their next stop.")),lt[bv][aa]?mt[bc]="Run Next Canon Event with no input. Rule on "+lt[bv][0]+" before relying on its consequences.":lt[cl][aa]?mt[bc]="Keep "+lt[cl][0]+" open until it comes due. Its outcome is unconfirmed.":lt.local[aa]?mt[bc]="Check "+lt.local[0]+" before planning its consequences. Wait for a ruling.":lt.wait[cm]&&(mt[bc]="The outcome of "+[...lt.wait][0]+" is unconfirmed.")
const xt=(tt[gt||Ye]||[]).map(e=>e[0])[ab](e=>ht[b_](e,gt||Ye)),Tt=e=>!!lt[a_][e]||X&&b(e)===b(X[aF])
yt[aa]&&(mt[aR]=(tt[bs+et]||[])[ab](e=>!(lt[aQ][e[0]]||Tt(e[0])||it[ac](b(e[0]))||Te.has(b(e[0]))||bI===e[6]))[aq](0,6).map(e=>e[0]))
const Ct=[...lt[ay]][ab](e=>lt[az][e]?.[9]===Ye&&!yt[aa]||it[ac](b(e))),Pt=(o[ao]||[])[aq](0,8),$t=Pt[aX](e=>e[b2][aq](0,6)).map(e=>C(e,80)),Et=[...d([...$t,...Ct,...kt.map(e=>e.n),...$e,...xt])][ab](e=>(dt[b(e)]||Ct[ac](e))&&!Tt(e)&&(St(e)||Ct[ac](e)))[aq](0,10),It=Et[aa]?await game.files("Character").getMany(Et):[]
for(const e of It)if(e){const t=e[aF],n=dt[b(t)],s=lt[az][t]?.[4]??n?.doing
if(a_===e[aA]&&(lt[a_][t]=!0),n&&!lt[ay].has(t)&&!lt[aQ][t]?.[a9](e=>e[2][au](aV))){const s=a(nt)[bp](t=>nt[t]===e[bd]?.[aj])||""
n[aK]!==s&&(n[aK]=s,wt.add(q(t)))}e[a4]&&R(e[a4],110)!==s&&(wt.add(q(t)),(mt.right_now||=[])[aP](t+" — "+R(e[a4],190)))}const At=(e,t,n)=>{const a=dt[b(e)],s=lt[ay].has(e)?"":a?a[aK]:c(n||"")[a8](")")[0][a8](ba)[1]
return e+aW+t+(s?ba+s:"")+")"},jt=e=>wt.has(q(e))||lt[aQ][e]&&(rt>1||lt.at[lt[az][e]?.[7]]||lt.wait[cm]||lt.off[cm]||it[ac](b(e))),Nt={live:mt,verified:St,refresh:jt,label:At,changed:wt,place:P[aE]?.[a1],present:$e,here:gt,homeOf:ut,partyNow:Ce,regions:tt,pc:X,movedTo:ct,dead:d(a(lt[a_]).map(b)),presence:ht,known:dt,P:Q,troopsNow:ft,sceneNow:Ee,away:vt}
if((Nt[a_][cm]||wt[cm])&&Ge?.[al]&&!Ge[bu]){const e=await game.files("Adventure").get(Ge[al][a1])
e?Ge[bu]=V(e):Ge[al]=null}if(o[bz]||o[ao]){if(!Ge)throw K("edit")
const s=Fe[aL]?.[au](cr)
s&&!o[bz]&&u("Write the season first: run Plan Season with season and episodes, as its last result asked. Nothing was saved.")
const i=Fe[ao],r=[],l={},c=o[bz]?e([a3,aL,bx,b6,cJ,cD].map(e=>[e,C(o[bz][e],{title:80,question:200,power:80,scheme:600,twist:300,finale:400}[e])])):null
if(c){const e=n(dt).map(e=>e[a1])[am](a(nt))[ab](e=>pe(T(c[bx]),e))
c[bx]=e[bp](t=>e.every(e=>t[ac](e)))||c[bx],J(c[a3],4)&&r[aP]("title is missing."),J(c[aL],20)&&r[aP]("question: write the one question the season answers."),J(c[bx],2)&&r[aP]("power: name the person or faction behind the trouble, by exact name.")
const t=ht[ay](T(c[bx]))
t&&r[aP](t+". Choose a confirmed power."),Nt[a_].has(b(T(c[bx])))&&r[aP](c[bx]+ge+". Choose a living power."),J(c[b6],120)&&r[aP]("scheme is too thin: say what that power does, step by step, if nobody stops it (120 characters or more)."),J(c[cJ],40)&&r[aP]("twist: write the twist with the names it is about."),J(c[cD],80)&&r[aP]("finale: say how it comes to a head and two ways it can end.")}const h=[],m=[],w=[],g=[],_=Ue?.[cg]
c||Pt[aa]||u("episodes is empty. "+S+" to see which episodes to write, then send them as a list."),await async function(game,e,n,a,s,o,i){for(const{name:t,file:n}of a[am](s)){const a=b(t)
e[a]?.id===n?.[aj]&&e[a]||(e[a]={name:n?.[a1]||t,id:n?.[aj],type:n?.[aY]})}const r=[...d(n.map(b))],l=d()
for(const t of[bh,"NPC"]){const n=r[ab](t=>t&&!e[t])
if(n[aa]>24&&u("Too many names to check. Send up to four episodes at a time."),!n[aa])break
for(const a of await game.files(t).getMany(n))if(a&&a_!==a[aA]){const n=b(a[aF])
e[n]||={name:a[aF],id:a[af],type:a.$fileTypeSlug},bh===t?l.add(a[af]):a.home&&(i[n]=D([T(a.home.slug)])?.[0])}}if(l[cm]){const e=[...d(f.map(e=>e[1]))][ab](e=>e!==o).map(L)
for(const n of await k(game).getMany(e))for(const[e,a]of t(y(n)[cB]))for(const t of a)l.has(t[7])&&(i[b(t[0])]=e)}}(game,dt,$t,ke,Pe,et,ut)
const v=[...d(Pt[aX](e=>e[aB]||[]).map(e=>dt[b(e)])[aX](e=>e?.[bH]?e[a1]:[]))]
Nt.down={},(v[aa]?await game.files("Character").getMany(v):[]).forEach((e,t)=>{const n=b(v[t])
a_===e?.[aA]?Nt[a_].add(n):Nt.down[n]=e?e.hp<=0?"down":/^(capt|neut)/[bK](e[aA])&&"held":cb})
for(const e of Pt){const t=e[ad]?i[bp](t=>t[ad]===e[ad]):i[bp](e=>!e[aw]&&ah!==e[ak]&&!h[ac](e[ad]))
if(!t){w[aP]({number:e[ad]||null,fix:e[ad]?"there is no episode "+e[ad]+bg:"every episode is written: give number to rewrite one."})
continue}if(ah===t[ak]){w[aP]({number:t[ad],fix:cI+t[ad]+" is already played: it stays as it was."})
continue}h[aP](t[ad])
const n=be(e,t,Nt)
if(_&&_.n===t[ad]){const t=(t,n)=>(e[t]||[])[a9](e=>b(T(e))===b(n)),a=n=>[b2,aB][ab](e=>t(e,n))[am](ue[ab](t=>pe(e[t],n))),s=_.out[ab](e=>!_[b8]?.[ac](e)&&!n.refs[ac](e)&&a(e)[aa])
s[aa]&&n.bad.unshift("It still names "+s.map(e=>e+" in "+a(e)[aZ](aG))[aZ](b4)+cf+_[bJ][ci]()[aC](/^After Award XP, r/,"R")[aC](/^After Award XP: e/,"E"))}if(n.bad[aa])w[aP]({number:t[ad],fix:n.bad[aZ](bB)})
else{l[t[ad]]=n.refs,m[aP](n.done)
for(const e of n.notes)g[aP](av+t[ad]+bD+e)}}let x=i.map(e=>m[bp](t=>t[ad]===e[ad])||e)
const P=e=>{x=x.map(t=>t[ad]===e?i[bp](t=>t[ad]===e):t)
const t=m[bi](t=>t[ad]===e)
t>=0&&m.splice(t,1)}
if(m[aa]){const e=()=>se(x),t=()=>x[ab](e=>!e[aw]&&ah!==e[ak])[aa],n=(t,n)=>w[aP]({number:t[ad],fix:"the season stays in "+e()[aZ](aG)+bD+n+" (3 or more places across the season)."})
for(const a of m[aq]()[cG]((e,t)=>t[ad]-e[ad])){if(e()[aa]+t()>=3)break
aH!==a[ak]&&(x[ab](e=>e[aw]&&b(e[aE])===b(a[aE]))[aa]<2||(P(a[ad]),n(a,"set this one somewhere else")))}const a=m[ab](e=>aH!==e[ak])[cG]((e,t)=>t[ad]-e[ad])
if(a[aa]&&e()[aa]+t()<3){const e=a[0]
P(e[ad]),n(e,"send this one with an earlier episode rewritten by number, each in a new place")}}if(m[aa]&&!x[a9](e=>!e[aw]&&ah!==e[ak])){const e=[],t=x[ab](e=>e[aw]),n=d(t[aX](e=>e[b2]||[]).map(e=>_e(dt,e)))
n[cm]<6&&e[aP]("the season uses only "+n[cm]+" existing people: bring someone new on stage here (6 or more across the season)."),t[a9](e=>!(e[aB]||[])[aa])||e[aP]("every episode has a fight: this one, or one you rewrite by number, must have no opponents.")
const a=m[ab](e=>!(aH===e[ak]&&i[bp](t=>t[ad]===e[ad])?.[aw]))
if(e[aa]&&a[aa]){const t=a[aq]()[cG]((e,t)=>e[ad]-t[ad]).pop()
w[aP]({number:t[ad],fix:e[aZ](bB)}),P(t[ad])}}const $=(r[aa]?["Season: "+r[aZ](bB)]:[])[am](w[cG]((e,t)=>(e[ad]||99)-(t[ad]||99)).map(e=>(e[ad]?av+e[ad]+bD:"")+e.fix));(r[aa]||!c&&!m[aa])&&u("Not saved ("+$[aa]+" to fix). "+$[aZ](bB)+" Send "+(c?"season and episodes":"the episodes")+" again with these fixed. Nothing was saved.")
const E=c?c[aL]:Fe[aL]
c&&await Fe[aS]({question:c[aL],premise:R(c[b6],600),description:R(c[a3]+bD+c[b6],300),summary:c[a3]+": season, episode "+(i[bi](e=>ah!==e[ak])+1)+bC+i[aa]+bg,resolution_conditions:[R(c[cD],300)],season_power:c[bx],season_scheme:c[b6],season_twist:c[cJ],season_finale:c[cD]})
const I=await async function(game,e,t,n,a,s){const o=e=>[...new Map(e[ab](p).map(e=>[e[aj],e])).values()],i=t[ab](e=>e[aw]),r=i[aX](e=>(e[b2]||[])[am](e[aB]||[]))[am](s||[]),l=r.map(e=>n[b(e)]?.[aK])[am](s)[ab](p),c=r.map(t=>{const a=n[b(t)]
return a?z(a.type||bM,a[a1],a.id):e.characters?.[bp](e=>e.slug===q(t))}),u=[],f=[]
for(const e of[...d(i.map(e=>e[aE])[ab](p))][aq](0,8)){let t=null
try{t=await game.files("Location").get(e)}catch(e){t=null}t?u[aP]({slug:t.$slug||q(t[aF]),referenceId:t[af],fileTypeSlug:"location"}):f[aP](e)}const h={characters:o(c)[aq](0,24),factions:o(l.map(e=>z(aK,e,a[e])))[aq](0,8)}
return u[aa]&&(h.locations=o(u),h.location=h.locations[0]),{fields:h,missing:f}}(game,Fe,x,dt,nt,c?c[bx]:Fe[a7])
let A=!1
for(const e of m){const t=Ge.beats?.[e[ad]-1],n=l[e[ad]]
t&&(n[aa]||t[bG])&&(A=!0,n[aa]?t[bG]=n:delete t[bG])}await Fe[aS]({episodes:x,...I[bV],...A&&{notes:G(Ge)}})
const j=_&&m[a9](e=>e[ad]===_.n)
j&&await We(ap,{...Ue,rewrite:null})
const N=x[bp](e=>ah!==e[ak])
N&&await ae(game,E,N,x[aa],_&&!j&&_.n===N[ad],Fe[ax])
const W=re({...Fe,question:E,episodes:x},Ge,Nt),O=(c?[bz]:[])[am](m[aa]?[oe(m.map(e=>e[ad])[cG]((e,t)=>e-t))]:[]),M=[...d(m.map(e=>e[aE])[ab](e=>I[cb][ac](e)))],F=g[ab](e=>m[a9](t=>e[au](av+t[ad]+":"))),U="Saved: "+O[aZ](aG)+cf+($[aa]?"Not saved, fix and send again: "+$[aZ](bB)+bB:"")+(M[aa]?"No place called "+M[aZ](cK)+" exists yet: before that episode is played, use an existing place or create that Location. ":"")+(F[aa]?"Days to keep: "+F[aq](0,3)[aZ](bB)+" When an episode starts, Plan Season checks its cast against that day. ":"")
return{saved:O,not_saved:w,...W,tell_them:U+W[bA]}}if(o[bl]){if(!Ge)throw K(cg)
const e=Y(Fe[ao],{...Ge,region:Ye,sea:et},(e,t)=>gt&&St(t)&&!Tt(t)&&!ht[ay](t)&&!le(t,gt,ut,Ce,ct)&&(aH===e[ak]?ht[b_](t,gt):ht.stays(t,gt)),Q),t=e[ao][bp](e=>ah!==e[ak])
if(!t)return{tell_them:"Every episode is played.",next_call:ag}
const n=C(o[a4],400)||Fe[ax]||""
await Fe[aS]({...e,currentSituation:n}),(bt||_t?.arc===qe)&&await We(aJ,bt?{arc:qe,power:Fe[a7],out:bt}:null),Ue&&await We(ap,{...Ue,rewrite:null,redo:null}),je[ai]?.arc===ze&&await We(ai,null),await We(aN,{arc:qe,ep:t[ad],day:Oe,turn:game.currentTurn||0,cont:0,lastTurn:0,cued:null}),await ae(game,Fe[aL],t,e[ao][aa],!1,n)
const a=re({...Fe,...e,currentSituation:n},i(e.notes),Nt)
return{season:ze,...a,tell_them:"Write the current and later episodes again from current play (Party, Split Party, goal, outcomes). Send season with episodes to reframe, or abandon true to start fresh. "+a[bA]}}if(Fe&&!o[cy]){const e=Fe[ao][bp](e=>ah!==e[ak]),t=je[ai],n=e&&ne(Fe[ao],t&&t.arc===ze&&t[a5]===e[ad])?await Xe():""
if(n)return{season:ze,tell_them:n,next_call:ee}
const a=Ue?.[cg],s=a&&Fe[ao][bp](e=>e[ad]===a.n&&ah!==e[ak])
if(s&&s[aw])return{season:ze,episode_to_rewrite:he(s,Ge),tell_them:a[bJ][ci]()[aC](/^After Award XP, r/,"R"),next_call:ar}
if(s&&Ge){const e=re(Fe,Ge,Nt)
return{season:ze,...e,tell_them:"Write episode "+s[ad]+cv+a.out[aZ](aG)+cf+e[bA]}}return Ge?{season:ze,...re(Fe,Ge,Nt)}:{season:ze,tell_them:"A season is already running: "+ze+". Play its current episode from the Episode tracker.",next_call:null}}Fe&&o[cy]&&Fe[ao][a9](e=>e[aw]||ah===e[ak])&&u(ze+" is already being written or played: it is not rolled again. "+S+" to resume. If play has left the plan, run Plan Season with replan true.")
const Wt=e=>!(Nt[a_].has(b(e[a1]))||X&&b(e[a1])===b(X[aF])),Ot=(tt[Ye]||[]).map(e=>dt[b(e[0])])[ab](e=>Wt(e)&&St(e[a1])&&ht[b_](e[a1],Ye)),Rt=(tt[bs+et]||[]).map(F)[ab](e=>Wt(e)&&ht[b_](e[a1],bs+et)),Dt=(e,t)=>{const n=e[aq](),a=[]
for(;n[aa]&&a[aa]<t;)a[aP](n.splice(l(Math.random()*n[aa]),1)[0])
return a},Lt=Dt(m,1)[0],Mt=Dt(w,1)[0],Ft=X&&X.service||{},qt=X&&"deserter"!==Ft[ak]?X.side:null,zt=qt&&X[bd]&&X[bd][aj],Ut=[]
if(zt){const e=e=>a(nt)[bp](t=>nt[t]===e)
let t=null
try{t=await game.files("Faction").get(X[bd])}catch(e){t=null}Ut[aP](t?t[aF]:e(zt),t&&t.part_of&&e(t.part_of[aj]))}const Xt="pirate"===qt&&Ut[0]
let Bt=Xt?[/^$/,"The player's character sails with the "+Xt+": your_side_here are crewmates; rivals, Marines and Government oppose them."]:B[qt]
if(Bt&&!Xt&&"serving"===Ft[ak]&&Ft.rank){const e=(Kt=await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e[b7]||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),(Qt=qt)&&Kt.ladders[bp](e=>e.side===Qt)||null)
e&&(Bt=[Bt[0],Bt[1][aC](/ is an? [^:]+:/,bF+Ft.rank+bC+e.of+":")+" Open the season with an order from a superior in your_side_here. "+e.cost,Bt[2]])}var Kt,Qt
const Jt=e=>!!e[aK]&&(Ut[ac](e[aK])||!!Bt&&Bt[0][bK](e[aK])),Vt=Ot[ab](e=>cQ!==e.rank&&!Jt(e))
Bt&&Bt[2]&&Vt[cG]((e,t)=>U[bK](t[aK])-U[bK](e[aK]))
const Gt=Vt[ab](e=>e[bH]<=Q+3),Ht=Vt[ab](e=>e[bH]>Q+3&&e[bH]<=Q+3+3),Zt=Vt[ab](e=>e[bH]>Q+3),Yt=e=>bI!==e.state,en=Dt(Ot[ab](e=>Yt(e)&&(cQ===e.rank||e[bH]<=Q+3)),6),tn={}
for(const e of Zt[ab](Yt))(tn[e[aK]||ch]=tn[e[aK]||ch]||[])[aP](e)
const nn=n(tn)[cG]((e,t)=>t[aa]-e[aa])[aq](0,4)[aX](e=>Dt(e,2))[aq](0,8),an=Dt(Rt[ab](e=>e[bH]<=Q+3+3),2),sn=e=>{const t=e[a1]+aW+e[bH]
if(jt(e[a1]))return At(e[a1],e[bH])
const n=t+(e[aK]?ba+e[aK]:"")
return rt>1?n+")":n+(e.state?ba+e.state:"")+"): "+e.doing+(e.ties[aa]?" Tied to "+e.ties[aZ](ba)+bg:"")},on=en[am](Gt[ab](e=>!en[ac](e))[aq](0,3)),rn=g.map((e,t)=>{const n=t+1,a=on[ab](e=>0===t?ht[b_](e[a1],Ye):ht.stays(e[a1],Ye)),s=[a[t%r(1,a[aa])],a[(t+3)%r(1,a[aa])]][ab]((e,t,n)=>e&&n[bw](e)===t).map(e=>e[a1])
return{episode:n,beat:e[0],what_it_is:e[1],bring_on_stage:ht.paired(s),fight:Z(Q,n)}})
let ln,cn=null
const pn=!yt[aa]&&(at[Ye]||[])[0]
if(pn){let e=null
try{e=await game.files("Adventure").get(pn)}catch(t){e=null}const t=e=>e&&"object"==typeof e?c(e[a1]||e.slug||"")[a8]("-")[ab](p).map(e=>e[0].toUpperCase()+e[aq](1))[aZ](bB):c(e||"")
e&&(ln=V(e)),e&&!ln[a9](e=>wt.has(e))&&(cn={name:e[aF],premise:R(e.premise,300),truth:R(e.truth,900),who_wants_what:(e.actors||[])[aq](0,6).map(e=>t(e.actor)+bD+R(e.goal,110)),beats:(e.developments||[])[aq](0,5).map(e=>"When "+R(c(e.condition||"")[aC](/[.]$/,""),110)+bD+R(e.action,130))})}const dn=Ot[ab](e=>Jt(e)&&Yt(e)),un=a(st)[aX](e=>st[e].map(F))[ab](e=>Wt(e)&&!lt[ay].has(e[a1])&&Jt(e)&&Yt(e)),fn=(dn[aa]?Dt(dn,5):Dt(un,3))[cG]((e,t)=>t[bH]-e[bH]),hn=Dt(Ot[ab](e=>Yt(e)&&!fn[ac](e)&&e[bH]>Q+3+3),3)
Ge={...Bt&&{side:Bt[1],your_side_here:fn.map(sn)},...hn[aa]&&{far_above_the_party:hn.map(sn)},canon_storyline:cn,region:Ye,sea:et,party_level:Q,shape:Lt[0]+bD+Lt[1],twist:Mt,faces:en.map(sn),opponents_within_reach:Gt[aa]?Gt[aq](0,6).map(sn):["Nobody named here is within reach of a level "+Q+" character. The fights of this season are against troops under local names, led from a distance by the strong."],opponents_late_in_the_season:Ht[aq](0,4).map(sn),the_strong_here:nn[aa]?nn.map(sn):Gt[aq](0,4).map(sn),could_arrive_from_the_sea:an.map(sn),troops_this_party_can_fight:ft[aq](0,6).map(e=>e[1]+aW+e[0]+")"),beats:rn},ln&&(Ge[bu]=ln)
const mn=Fe&&o[cy]?Fe[aF]:Ye[aC](/^At sea: /,"The sea, ")+" — Season from Day "+rt,wn=rn.map((e,t)=>({number:e[a5],title:e.beat,place:Ye[aC](/^At sea: /,""),cast:e[bL],opponents:/^No fight/[bK](e[ca])?[]:[(/for example ([^(]+) \(level/.exec(e[ca])||[0,""])[1][ci]()][ab](p),what_happens:e.what_it_is+bB+Lt[1],if_ignored:"The trouble grows, and it costs someone on stage.",choice:"Not written yet: make it a real choice between two things the player's character cares about.",cliffhanger:"Not written yet: end on an image or a line.",status:0===t?aH:"planned",written:!1})),gn={status:"active",scale:"major",premise:Lt[1],question:"Skeleton: "+Lt[0]+". What will the player's character do about it?",description:Lt[1],summary:"Season rolled, not yet written out.",currentSituation:"",resolution_conditions:["The finale is played."],season_power:"",season_scheme:Lt[0]+bD+Lt[1],season_twist:Mt,season_finale:"",notes:G(Ge),episodes:wn,opened_day:rt}
let yn=Fe&&o[cy]?Fe:null,_n=mn
for(let e=1;!yn&&await game.files("Arc").get(_n);)++e>9&&u("Nothing was changed. Nine seasons already carry the name "+mn+". Run Plan Season again on another day."),_n=mn+bB+e
yn?await yn[aS](gn):yn=await game.files("Arc").create({name:_n,...gn},{folder:"/Rpg-layer/Arcs"})
const{name:bn,...vn}=ye
await x(game,{trackers:{"Quest log":{...vn,fields:vn[bV][ab](e=>"Finale offer"!==e[bO]).map(e=>aT===e[bO]?{...e,text:R(yn[aF],158)}:e)}}}),await ae(game,gn[aL],wn[0],wn[aa])
const Sn=await $(game,!0),kn={...Sn[bS]||{},Season:{arc:yn[af],name:yn[aF]}}
if(delete kn[aD],delete kn["Season order"],await Sn[aS]({marks:kn}),Ve){const e=X?.scene_state
e?.[cA]?.[a9](e=>e[au](b$))&&await X[aS]({scene_state:{...e,card_marks:e[cA][ab](e=>!e[au](b$))}})}return{region:Ye,party_level:Q,season:yn[aF],rolled:!0,could_arrive_from_the_sea:Ge[aR],troops_this_party_can_fight:Ge[bq],...re({question:gn[aL],episodes:wn},Ge,Nt)}})})

