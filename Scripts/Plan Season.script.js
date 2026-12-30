// $craft {"referenceId":"01a214f9-c119-733c-a9bf-b361aa7abe29","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="filter",ac="includes",ad="number",af="$referenceId",ag="Episode review",ah="played",ai="Run World Update with season true.",aj="status",ak="referenceId",al="canon_storyline",am="episodes",ao="concat",ap="Episode settlement",aq="slice",ar="Run Plan Season with episodes holding only episode_to_rewrite, changed as tell_them says.",au="startsWith",av="written",aw="Episode ",ax="currentSituation",ay="unplaced",az="people",aA="operationAvailability",aB="opponents",aC="replace",aD="Season finale",aE="place",aF="$name",aG=" and ",aH="what_happens",aI="Season replan",aJ="faction",aK="question",aL="unknown",aM="playing",aN="Valor combat",aO="Episode pace",aP="This scene's episode check is already answered.",aQ="push",aR="trails",aS="could_arrive_from_the_sea",aT="update",aU="Current season",aV=" cannot be read. Tell the world's author.",aW="with ",aX=" (level ",aY="flatMap",aZ="fileTypeSlug",a$="join",a_=". Run Do First for the exact update().",a0="dead",a1="episode",a2="name",a3=" After Award XP: ",a4="the_strong_here",a5="title",a6="situation",a7="some",a8="far_above_the_party",a9="season_power",ba="split",bb=", ",bc="No planned season is running: ",bd="pending_review",bf="primaryFaction",bg="toLowerCase",bh=".",bi="Character",bj="findIndex",bk="place_changes",bl="Quest log",bm="replan",bo="tell_them",bp="continues",bq=". Play the current scene.",br="find",bs="troops_this_party_can_fight",bu="This episode",bv="At sea: ",bw="story_actors",bx="review",by="indexOf",bz="power",bA="if_ignored",bB="season",bC=" ",bD=" of ",bE=": ",bF=" is travelling with ",bG=" is ",bH="offstage",bI="level",bJ="away or out of reach",bK="text",bL="test",bM="bring_on_stage",bN="character",bO="from Day ",bP="label",bQ="trackers",bR="abandon",bS="handled",bT="marks",bU="cliffhanger",bV="Question",bW="fields",bX="ship-compartment",bY="minor-adventure",bZ=" in one call. ",b$="planSeason",b_="finale:",b0="there",b1="rewrite",b2="outcome",b3="cast",b4="Last outcome",b5=", and ",b6="left",b7="scheme",b8="content",b9="passengers",ca="entries",cb="fight",cc="missing",cd=" continues.",cf="opened_day",cg=". ",ch="no faction",ci="trim",cj="stringify",ck="places",cl="uncertain",cm="size",co="The page ",cp="Next beat",cq="here",cr="Skeleton:",cs="from",cu=", not at ",cv=" without ",cw="run_again",cx="next_call",cy="abandoned",cz="reroll",cA="new_arc",cB="card_marks",cC="regions",cD="next_fits",cE="finale",cF="gone",cG="crew",cH="sort",cI="game",cJ="episode ",cK="twist",cL=" or ",cM="escort",cN=" at ",cO="Deckhand",cP="resolved",cQ="incident",cR="civilian",cS="records",cT=" first.",cU="notToday",cV=". Take "
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,s=Array.isArray,o=JSON.stringify,i=JSON.parse,r=Math.max,l=Math.floor,c=String,p=Boolean,d=e=>new Set(e),u=e=>{throw new Error(e)}
let f,h,m,w,g
const y=e=>i(/```json\s*([\s\S]*?)```/.exec(e?.[b8])?.[1]||"null"),_={what_happens:90,if_ignored:40,choice:40,cliffhanger:30},b=e=>c(e||"")[ci]()[bg](),v="Run Plan Season with new_arc true",S="Run Plan Season with no input",k=e=>e.files("Lore"),x=(e,t)=>e.currentState[aT](t),T=e=>{const t=String(e||"")[ci](),n=/#[0-9a-f]{6,}$/i[bL](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bL](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bL](t)?t[aC](/#[0-9a-f]+$/i,"")[ba]("-")[ab](Boolean).map(e=>e[0].toUpperCase()+e[aq](1))[a$](bC):e},P=(e,t)=>{const n=String(e??"")[aC](/\s+/g,bC)[ci]()
return n[aa]>t?n[aq](0,t-1).trimEnd()+"…":n},C="Script Memory",$=async(game,e)=>await game.files(C).get(C)||(e?await game.files(C).create({name:C,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),E=(game,e)=>(async(game,e,t)=>{const n=await $(game,!1),a=n&&n[bT]&&n[bT][t]
return null==a?null:JSON.parse(JSON[cj](a))})(game,0,e),A=e=>cS===e.kind&&"Vessel"===e[bP]
async function I(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/.exec(String(n[b8]||"")),s=a&&JSON.parse(a[1])
if(!s?.[aR]||!s[az])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const o=await E(game,"Where now")||{},i=e(o.wait||[])
for(const e of i)for(const t of s.needed_by?.[e]||[])i.add(t)
const r=e(),l=e()
for(const e of Object.values(o.conflicts||{})){for(const n of e[az]||[]){const a=e.names?.[n]||t(s[az])[br](e=>s[az][e][7]===n)
a&&(r.add(a),s[aR][a]||=[])}for(const t of e[ck]||[])l.add(t)}return{unplaced:r,places:l,wait:i,review:t(o[bx]||{}),local:o.local||[],uncertain:o[cl]||[],passengers:o[b9]||{},instead:e(t(o.instead||{})),trails:s[aR],people:s[az],at:o.at||{},off:e(o.off||[]),dead:o[a0]||{}}}function j(e,t,n){if(e[ay]?.has(t))return aL
const a=e[az][t]?.[7],s=e[aR][t]||[],o=e.at[a]
if(e[b9]?.[a]?.[1]>(o?.[1]??-1))return aL
let i=o?.[0]||null
if(i?.[au](aW)){const t=s[br](e=>e[0]===o[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,r,l]of s)t>(o?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aL:e.off.has(l)||e.wait?.has(l)?i?.[au](aW)&&(i=aL):r[au](aW)||(i=r))
return i}function N(e,t,n,a){if(!a&&e[a0]?.[t])return cF
const s=j(e,t,n)
if(s?.[au](aW)){const t=s[aq](5)
return!a&&!e[a0]?.[t]&&N(e,t,n,1)||aL}return cG===s?(a||0)<2&&N(e,"Luffy",n,(a||0)+1)||null:s}function O(e,t,n,a){const s=[N(e,t,n)]
if(a<=n)return s
const o=e[aR][t]||[],i=cG===e.at[e[az][t]?.[7]]?.[0]||o[a7](e=>cG===e[2]),r=j(e,t,n),l=r?.[au](aW)?r[aq](5):null,c=i||l?o[ao](i&&e[aR].Luffy||[],e[aR][l]||[])[cH]((e,t)=>e[1]-t[1]):o
for(const[,o]of c)if(o>n&&o<=a){const n=N(e,t,o)
s[ac](n)||s[aQ](n)}return s}function R(e,t,n){if(e[ck]?.[cm])for(const[a,s]of Object[ca](t))if(e[ck].has(q(a)))for(const[t]of s)N(e,t,n)||(e[ay].add(t),e[aR][t]||=[])}const W=P
function D(e){for(const t of e.map(b)[ab](p)){const e=f.map(e=>({p:e,at:Math.min(...[b(e[0])][ao](e[2]).map(e=>{const n=t[by](e)
return n<0?1e9:n}))}))[ab](e=>e.at<1e9)[cH]((e,t)=>e.at-t.at)[0]
if(e)return e.p}return null}const L=e=>"Script Data - People of "+e
async function M(game,e){const t=y(await k(game).get(L(e)))
return t||u(co+L(e)+aV),t}const F=e=>({name:e[0],level:e[1],rank:e[2]||"",faction:e[3]||"",doing:e[4]||"",ties:e[5]||[],state:e[6]||"",id:e[7]||null}),q=e=>c(e||"")[bg]()[aC](/['’]/g,"")[aC](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aC](/^-+|-+$/g,""),z=(e,t,n)=>n?{slug:q(t),referenceId:n,fileTypeSlug:e}:null,U=/^(marines|world government|cipher pol|sword|world nobles|knights of god|impel down jailers|smoker's pursuit|special science group)$|\bmarine (\d+\w* )?branch$/i,X=(e,t,n)=>"The player's character is a "+e+": the opponents are "+t+"; the people in your_side_here are "+(n||"allies and superiors")+bh,B={marine:[U,X("Marine","pirates and criminals")],"cipher-pol":[U,X("Cipher Pol agent","pirates, criminals and Revolutionaries")],revolutionary:[/^revolutionary army$/i,X("Revolutionary","the World Government, Marines, corrupt rulers and slavers","comrades"),!0]},K=e=>new Error("This Arc has no saved season plan to "+e+". Play the current episode from the Episode tracker."),Q=(e,t)=>e+3+l((t-1)/2),J=(e,t)=>c(e||"")[ci]()[aa]<t,V=e=>[...d((e.actors||[]).map(e=>q(e.actor?.slug||e.actor?.[a2]||e.actor))[ab](p))]
function G(e){const t=i(o(e)),n=()=>o(t)[aa]<=9e3
!n()&&t[al]&&(t[al].truth=W(t[al].truth,400))
for(const e of[a8,aS,"opponents_late_in_the_season",bs])n()||(t[e]=[])
return!n()&&t[al]&&(t[al]={name:t[al][a2],premise:t[al].premise}),n()||(t[a4]=(t[a4]||[])[aq](0,4)),n()||(t.faces=(t.faces||[])[aq](0,4)),o(t)}function H(e,t,n){const a=e[am][br](e=>e[ad]>t&&e[av])
return{...a&&{next_draft:[a[aE],a[aH],a.choice,a[bU]][ab](Boolean)[a$](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(cb===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.[b2]?" Keep this witnessed outcome: "+n[b2]:"")+" Follow next_call."}}const Z=(e,t)=>{const n=Q(e,t),a=h[ab](e=>e[0]<=n-(t<6?1:0))[cH]((e,t)=>t[0]-e[0])[0]
return[1,2,5][ac](t)?"No fight needed.":"A fight this party can win or lose: level "+n+" or lower"+(a?", for example "+a[1]+aX+a[0]+") under a local name":"")+bh}
function Y(e,t,n,a){t||u("Cannot revise the plan without its season notes. Check the Arc before settling.")
const s=e.map(e=>ah===e[aj]?e:{number:e[ad],status:e[aj],written:!1,title:"Not written yet",place:"",cast:[],opponents:[],what_happens:"",if_ignored:"",choice:"",cliffhanger:""}),o=s.map(e=>{if(ah===e[aj])return{episode:e[ad],beat:e[a5]}
const o=e[ad]===s[aa]?g.at(-1):g[e[ad]-1]||g.at(-2),i=t.beats?.[e[ad]-1]?.[bM]||[]
return{episode:e[ad],beat:o[0],what_it_is:o[1],bring_on_stage:n?i[ab](t=>n(e,t)):[],fight:Z(a||t.party_level||1,e[ad])}}),{region:i,sea:r,party_level:l,side:c,shape:p,twist:d}=t
return{episodes:s,notes:G({region:i,sea:r,party_level:l,side:c,shape:p,twist:d,beats:o})}}const ee="Run Plan Season with replan true and a situation that says what happened."
async function te(game,e,t,a,o){const i=c(e[a9]||"")[ci](),r=b(T(i))
if(!i||!o&&a[aI]?.arc===e[af]&&b(T(a[aI][bz]||""))===r)return""
const l=e=>f(e[aF])||[a0,"captured","neutralized"][ac](e[aA]),p=(e,t)=>o?b(e):(t?e+", leader of the "+i+",":i)+" is out of the story. "+ee,d=a.Takedowns||{},u=e[cf]||0,f=e=>{const a=b(T(e))
return(t&&t.advancement_history||[])[a7](e=>e&&"xp"===e.kind&&(e.day||0)>=u&&/^Defeated /[bL](e[bP]||"")&&e[bP][aq](9)[ba](bb)[ao](n(d[e.transaction_key]||{}).flat())[a7](e=>b(T(e))===a))}
for(const e of[bi,"NPC"])try{const t=await game.files(e).get(i)
if(t&&b(t[aF])===r)return l(t)?p(t[aF]):""}catch(e){}let h=!1
try{const t=await game.files("Faction").get(i)
h=!!t
const n=t?.boss
if(n?.[ak]&&[bN,"npc"][ac](n[aZ])){const t="npc"===n[aZ]?"NPC":bi,a=await game.files(t).get(n)
if(!a?.[aF])return""
const o=a[aF],i=b(T(a.$slug||"")),r=b(o),d=e=>{if(e?.[ak])return e[ak]===a[af]
const t="string"==typeof e?e:e&&(e.slug||e[a2])||"",n=c(t)[ci]()[ba]("/").pop()[ba]("#")[0]
return!!n&&(b(T(n))===r||!!i&&b(T(n))===i)}
if(!(e.characters||[])[a7](d)&&!(e[am]||[])[a7](e=>[e[b3],e[aB]][a7](e=>s(e)&&e[a7](d))))return""
if(l(a))return p(o,!0)}}catch(e){}return!h&&f(i)?p(i,!1):""}const ne=(e,t)=>{const n=e[bj](e=>ah!==e[aj])
return n>=0&&(n<e[aa]-1||!t)}
async function ae(game,e,t,n,a,s){const o=function(e,t,n,a){const s=aw+t[ad]+bD+n
return t[av]?[[bV,W(e,158)],[bu,W(s+bb+t[a5]+" ("+t[aE]+"), draft: "+t[aH],158)],["Cast",W((t[b3]||[])[a$](bb),158)],["Opponents",W((t[aB]||[])[a$](bb)||"Nobody to fight in this episode.",158)],["If the player does nothing",W(t[bA],158)],[cp,W("The choice: "+String(t.choice||"")[aC](/^The choice:\s*/i,""),158)],["A sign to show",W("Possible ending: "+t[bU],158)],...a?[[b4,W(a,158)]]:[]]:[[bV,W(e,158)],[bu,s+", Not written yet."],[cp,"Not written yet. Run Plan Season with no input before play."],...a?[[b4,W(a,158)]]:[]]}(e,t,n,a?"":s)[ao](a?[["Rewrite first",aw+t[ad]+" needs a change before play. "+S+cT]]:[])
await x(game,{trackers:{Episode:{hidden:!0,lasts:cI,fields:o.map(([e,t])=>({kind:bK,label:e,text:t}))}}})}const se=e=>e[ab](e=>e[av]).map(e=>e[aE])[ab]((e,t,n)=>e&&n[bj](t=>b(t)===b(e))===t),oe=e=>1===e[aa]?cJ+e[0]:"episodes "+(e.at(-1)-e[0]===e[aa]-1?e[0]+" to ":e[aq](0,-1)[a$](bb)+aG)+e.at(-1),ie="episodes: list with number, title, place (existing), cast (2-6 exact names), opponents (within reach or []), what_happens (who does what/why, naming cast, built on a One Piece feat, gag, vow, reveal or wonder), if_ignored, choice, cliffhanger. write_these gives beat, cast and fight."
function re(e,t,n){const{homeOf:a,partyNow:s,regions:o,presence:i}=n,r=e=>e?.[aY](e=>{const[a,s]=c(e)[ba](aX)
return n[a0].has(b(a))||s&&(!i[b0](a,n[cq]||t.region)||!n.verified(a))?[]:[s&&(n.refresh(a)||i.today>1)?n[bP](a,parseInt(s,10),e):e]}),l={...n.live,...e[ax]&&{last_outcome:e[ax]}},u=e[am],f=u[ab](e=>!e[av]&&ah!==e[aj]),h=u[aa]-f[aa],m=e[aK]?.[au](cr)
if(!m&&!f[aa])return{...l,done:!0,tell_them:"The season is fully written: "+u[aa]+" episodes. If the current draft no longer fits the last outcome and scene, run Plan Season with replan true.",next_call:null}
const w=f[aq](0,4),g=w.map(e=>e[ad]),y=u[ab](e=>e[av])[aY](e=>e[b3]||[]),_=e=>t=>(e=>!n[a0].has(b(e))&&b(e)!==b(n.pc?.[aF]))(t)&&n.verified(t)&&!i[ay](t)&&!le(t,e,a,s,n.movedTo),v=u[br](e=>ah!==e[aj])?.[ad]||1,S=(e,t)=>n=>_(e)(n)&&(t===v?i[b0](n,e):i.stays(n,e)),k=e=>(o[e]||[]).map(e=>e[0])[ab](_(e)),x=(t.faces||[])[ao](t.opponents_within_reach||[],t[a4]||[]).map(e=>c(e)[ba](aX)[0])[ao](n[cq]?k(n[cq]):[])[ab]((e,t,a)=>e&&!/^Nobody named/[bL](e)&&a[by](e)===t&&!y[ac](e)&&_(n[cq])(e)&&i[b0](e,n[cq]))[aq](0,6),P=w.map(e=>{const a=t.beats?.[e[ad]-1]||{},r=n[cq]||D([T(e[aE])])?.[0],l=(a[bM]||e[b3]||[])[ab](S(r,e[ad])),c=k(r)[ab](S(r,e[ad])),d=c[ab](e=>!y[ac](e))[ao](c,s.map(e=>n.known[e]?.[a2])[ab](p)[ao]((o[bv+t.sea]||[]).map(e=>e[0]))[ab](S(r,e[ad])))
for(const e of d){if(l[aa]>=2)break
l[ac](e)||l[aQ](e)}return{number:e[ad],beat:a.beat||e[a5],what_it_is:a.what_it_is||"",...r&&{place:r},bring_on_stage:i.paired(l),fight:a[cb]||""}}),C=!n.live[bk]&&n[cq]?k(n[cq]).map(e=>i.daysLine(e,n[cq]))[ab](p):[],$={...l,...n[aE]&&{current_place:n[aE]},present:r(n.present),...t.side&&{side:t.side,your_side_here:r(t.your_side_here)},...t[a8]&&{far_above_the_party:r(t[a8])},write_these:P,not_seen_yet:x,...C[aa]&&{comes_and_goes:C[aq](0,6)}},E=se(u),A=d(y.map(b))[cm],I=E[aa]&&E[aa]<3,j=" The season needs 3 or more places and 6 or more existing people across its episodes"+(I?": use a place other than "+E[a$](aG)+" in these":"")+(A&&A<6?(I?b5:bE)+"bring on "+(6-A)+" more people":"")+bh
if(m){const e=t[al],a=d([...n[a0]].map(q)),s=n.live[bk]||t[bw]?.[a7](e=>a.has(e)||n.changed.has(e))||e?.who_wants_what?.[a7](e=>n[a0].has(b(e[ba](":")[0])))?null:e
return{...$,canon_storyline:s||null,the_strong_here:r(t[a4]),faces:r(t.faces),shape:t.shape,twist_rolled:t[cK],tell_them:"Write the season and "+oe(g)+bZ+(t.side?t.side+bC:"")+(s?"This place has a canon storyline, "+s[a2]+" (canon_storyline): build the season on it. ":"")+"Shape: "+t.shape+" season: title, question, power ("+(n.live[bk]?"confirmed person/faction":"from the_strong_here")+", exact name), scheme (step by step if unstopped), twist (named people: "+t[cK]+"), finale (climax and two endings). "+ie+j+" Use research() on the power first. The plan stays with you: your reply to the player is the story alone.",next_call:"Run Plan Season once with "+oe(g)+". Nest title, question, power, scheme, twist and finale inside season."}}return((e,t)=>{const n=e[ab](e=>!1===e?.[av]&&ah!==e[aj])
return n[0]?.[ad]<=t+2?n:[]})(u,v)[0]?{...$,tell_them:h+bD+u[aa]+" episodes are written. Write "+oe(g)+bZ+ie+j+" Start from last_outcome and current scene; keep choices open, revise season if needed."+(x[aa]?" Not seen yet this season: "+x[a$](bb)+bh:""),next_call:"Run Plan Season with episodes ("+oe(g)+")."}:{...l,tell_them:"Enough episodes are written. Go on with the story.",next_call:null}}const le=(e,t,n,a,s)=>{if(a[ac](b(e)))return!1
const o=s&&s[b(e)]
if(o)return!!t&&!o[ac](t)
const i=n[b(e)]
return!(!t||!i||i===t||/^At sea/[bL](i))}
function ce(e,s,o,i,r,l){const c={},p={},u=i-o+1
for(const[e,n]of t(s))for(const t of n)c[t[0]]=e
for(const t of[...a(e[aR]),...a(e[a0]||{})])p[b(t)]=t
e[a0]&&(r=r[ab](t=>!e[a0][p[t]]&&(!e[ay]?.has(p[t])||l?.[ac](t))))
const f=(t,n)=>{const a=N(e,t,n)
return null===a?c[t]||(e[az][t]||[])[9]||null:a},h=(e,t)=>t&&!r[ac](b(e))&&p[b(e)]||null,m=(e,t)=>{const n=[]
for(let a=o;a<=i;a++)f(e,a)===t&&n[aQ](a)
return n},w=(e,t)=>{const n=h(e,t),a=n?m(n,t):[]
if(!n||!a[aa]||a[aa]===u)return null
const s=[]
for(const e of a){const t=s[s[aa]-1]
t&&t.to===e-1?t.to=e:s[aQ]({from:e,to:e})}return s.map(e=>({from:e[cs],to:e.to===i?0:e.to}))},g=(e,t)=>{const n=w(e,t)
if(!n)return null
const a=1===n[aa]
return[n.map(e=>{const t=e[cs]>o
return t&&e.to?(e.to===e[cs]?"on Day "+e[cs]:bO+e[cs]+" to Day "+e.to)+(a?" only":""):t?bO+e[cs]:"until Day "+e.to})[a$](aG),"cast "+e+" only in an episode played "+n.map(e=>{const t=e[cs]>o
return t&&!e.to?bO+e[cs]+" on":t?"on "+(e.to===e[cs]?"Day "+e[cs]:"Days "+e[cs]+" to "+e.to):"by Day "+e.to})[a$](cL)+bh]},y={}
for(const t of a(e[aR])){if((l||r)[ac](b(t))||e[a0]?.[t])continue
const n=j(e,t,o)
n?.[au](aW)&&!e[a0]?.[n[aq](5)]&&aL!==f(t,o)&&(y[b(t)]={n:t,escort:n[aq](5)})}return{today:o,travel:y,unplaced:e=>{const t=p[b(e)]
return t&&!(l||r)[ac](b(t))&&aL===f(t,o)?t+" is at an unconfirmed location":null},paired:e=>[...d(e[aY](e=>{const t=y[b(e)]?.[cM]
return t&&!(l||r)[ac](b(t))?[e,t]:[e]}))],passage:(t,n,a,s)=>{const o=y[b(t)]
return!o||a[ac](b(o[cM]))||(l||r)[ac](b(o[cM]))||s&&n&&m(o.n,n)[a7](t=>!j(e,o.n,t)?.[au](aW))?null:o.n+bF+o[cM]},possible:(e,t)=>{const n=h(e,t)
return!n||m(n,t)[aa]>0},namedIn:e=>n(p)[ab](t=>!r[ac](b(t))&&pe(e,t)),there:(e,t)=>{const n=h(e,t)
return!n||f(n,o)===t},stays:(e,t)=>{const n=h(e,t)
return!n||m(n,t)[aa]===u},daysLine:(e,t)=>{const n=g(e,t)
return n&&e+" is at "+t+bC+n[0]+" (canon calendar). "+n[1][aC](/^c/,"C")},castWhen:(e,t)=>{const n=g(e,t)
return n?n[1][aC](/^c/,"C"):""},notToday:(t,n)=>{if(e[a0]?.[p[b(t)]])return t+ge
const a=h(t,n)
if(!a||f(a,o)===n)return null
const s=(w(t,n)||[])[0]
return s&&s[cs]>o?t+" reaches "+n+" on Day "+s[cs]:t+bG+(e=>{const t=f(p[b(e)],o)
return cF===t?"gone from the story":aL===t?"at an unconfirmed location":t?ye(t):"away"})(t)+cu+n}}}const pe=(e,t)=>c(e||"")[ba](t)[a7]((e,n,a)=>n&&(/\p{Lo}/u[bL](t)||!/\p{L}$/u[bL](a[n-1])&&!/^\p{L}/u[bL](e))),de=(e,t,n,a)=>{const s=(e[az].Luffy||[])[7]
if(!s||!n||!t[ac]("luffy"))return e
const o=r(-1,null==(e.at[s]||[])[1]?-1:e.at[s][1],...(e[aR].Luffy||[])[ab](e=>e[1]<=a).map(e=>e[0]))
return{...e,at:{...e.at,[s]:[n,o]}}},ue=a(_),fe=["number","title","place","cast","opponents",...ue],he=(t,n)=>{const a=n?.beats?.[t[ad]-1]?.[bH]
return{...e(fe[ab](e=>null!=t[e]).map(e=>[e,t[e]])),...a&&{offstage:a}}},me=e=>(e[b3]||[])[aq](0,6)[ao]((e[aB]||[])[aq](0,4)).map(e=>b(T(e))),we=(e,t)=>(t||[])[ab](t=>!me(e)[ac](b(t))&&ue[a7](n=>pe(e[n],t))),ge=" is gone from the story",ye=e=>/^At sea: /[bL](e)?e[aC](/^At sea: /,"at sea in the "):"at "+e,_e=(e,t)=>e[b(t)]?.id||b(t)
function be(e,t,n){const{known:a,pc:s,P:o,troopsNow:i,homeOf:r,partyNow:l,presence:u}=n,f=[],m=(t,n)=>P(e[t],n)
J(e[a5],3)&&f[aQ]("no title."),J(e[aE],3)&&f[aQ]("no place.")
const w=e[b3][aq](0,6).map(e=>P(e,80)),g=d(),y=w[ab](e=>a[b(e)]),v=w[ab](e=>!a[b(e)]),S=(e[aB]||[])[aq](0,4).map(e=>P(e,80))[ab](p),k=aM!==t[aj],x=me(e),C=we(e,e[bH])
for(const e of d(w[ao](S)))n[a0].has(b(T(e)))&&f[aQ](T(e)+ge+". Remove them from the cast and opponents."),n.away(e,k)&&f[aQ](e+" is away. Choose someone present.")
for(const e of y){const t=_e(a,e)
g.has(t)&&f[aQ](e+" appears twice. Replace the duplicate."),g.add(t)}(e[b3][aa]>6||g[cm]<2||v[aa])&&f[aQ]("Cast 2 to 6 people by exact name"+(v[aa]?" (not found: "+v[a$](bb)+")":"")+bh)
const $=D([T(m(aE,80))])?.[0],E=[...d(y[ao](S[ab](e=>a[b(e)])))],A=E[ab](e=>(k||!n.sceneNow[ac](b(e)))&&le(e,$,r,l,n.movedTo))
A[aa]&&f[aQ](A.map(e=>((e,t,n)=>{const a=(n||{})[b(e)],s=(a||[])[ab](e=>cF!==e)
return a?e+(s[aa]?bG+s.map(ye)[a$](" / ")+" during this season (canon calendar)":ge):e+" lives in "+t[b(e)]})(e,r,n.movedTo))[a$](bb)+", not "+$+": cast people of "+$+", the party or people at sea.")
const I=[]
if($)for(const e of E)if(!A[ac](e))if(aM===t[aj]){const n=u[cU](e,$)
n&&f[aQ](n+" (canon calendar); today is Day "+u.today+cV+e+" out of episode "+t[ad]+bh+(u.castWhen(e,$)?bC+u.castWhen(e,$):""))}else u.stays(e,$)||I[aQ](u.daysLine(e,$)||e+" is not at "+$+" every day of the season (canon calendar).")
const j=d(x.map(u[ay])[ab](p)),N=e=>u.passage(e,$,x,k),O=d(E.map(N)[ab](p))
for(const t of ue){const n=u.namedIn(e[t])[ab](e=>{if(s&&b(e)===b(s[aF])||C[ac](e))return!1
const t=u[ay](e)
if(t)return j.add(t),!1
const n=N(e)
return n?(O.add(n),!1):k?!u.possible(e,$):u[cU](e,$)})
n[aa]&&f[aQ](t+" names "+n[a$](aG)+($?cu+$+(k?" during the season":" today"):", gone from the story")+": write "+t+cv+n[a$](aG)+". For a purely historical reference, list the name in offstage.")}j[cm]&&f[aQ]([...j][a$](cg)+". Keep them off stage until a scene, the party or a confirmed arrival places them. List historical references in offstage."),O[cm]&&f[aQ]([...O][a$](cg)+". Keep them together in the cast, remove the passenger or list a purely historical reference in offstage.")
for(const t of ue[ao](a5))/^\s*not written yet/i[bL](c(e[t]||""))&&f[aQ](t+' still holds the placeholder "Not written yet": replace it with your own '+t+bh)
for(const t of ue)J(e[t],_[t])&&f[aQ](t+" is too thin ("+_[t]+" characters or more).")
J(e[aH],_[aH])||!y[aa]||y[a7](t=>b(e[aH])[ac](b(t)[ba](bC)[0]))||f[aQ]("what_happens names none of its cast: say who does what."),ue[ao](a5)[a7](t=>/\b(invent(ed|s)?|made[- ]up|new (npc|character|person))\b/i[bL](c(e[t]||"")))&&f[aQ]("plan no new people: name existing people, or a troop for nameless ones ("+(i[0]?.[1]||"Hired Thug")+").")
const R=Q(o,t[ad])
for(const s of S){const o=a[b(s)],r=o?.[bI]||h[br](e=>b(e[1])===b(s))?.[0],l=n.down[b(s)]
!l||!k&&t[aB]?.[ac](s)||c(e[aH])[ba](o[a2])[a$]("@")[ba](/[.!?]/)[a7](e=>e[ac]("@")&&/\b(recover|escap|free|return)/i[bL](e))||f[aQ](o[a2]+bG+l+(cc===l?". Name an opponent who has a sheet.":". Choose an opponent who is standing, or write in what_happens how "+o[a2]+" recovers, escapes or is freed.")),null==r?f[aQ](o?s+" has no verified level here. Choose a listed opponent or an offered troop.":"opponent "+s+" is neither an existing person nor a troop you were offered."):r>R&&f[aQ](s+" is level "+r+", and this episode allows level "+R+" or lower. Keep "+s+" as the power behind it, seen and feared, and field "+(i[0]?.[1]||"a generic troop")+" under a local name.")}return{done:{...t,title:m(a5,80),place:T(m(aE,80)),cast:w,opponents:S,what_happens:m(aH,600),if_ignored:m(bA,300),choice:m("choice",300),cliffhanger:m(bU,300),written:!0},bad:f,notes:I,refs:C}}const ve=e=>e&&e.$slug&&e[af]?e.$slug+"#"+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[aa];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[aa]>>2]|=128<<t[aa]%4*8,a[16*n-2]=8*t[aa]
const s=[],o=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,r=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[aa];e+=16){let t=i,n=r,p=l,d=c
for(let i=0;i<64;i++){const r=i>>4,l=0===r?i:1===r?(5*i+1)%16:2===r?(3*i+5)%16:7*i%16,c=d,u=o[4*r+i%4],f=t+(0===r?n&p|~n&d:1===r?n&d|p&~d:2===r?n^p^d:p^(n|~d))+s[i]+a[e+l]|0
d=p,p=n,n=n+(f<<u|f>>>32-u)|0,t=c}i=i+t|0,r=r+n|0,l=l+p|0,c=c+d|0}return[i,r,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[a$](""))[a$]("")}(e[af])[aq](0,8):null,Se={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Plan a season for any place/level. Open with new_arc true, resume with no input, send season/episodes, or check at scene close.",beforeNarrationTrigger:"Episode's Question is No season planned or starts with Skeleton, Plan Season asked for episodes, or the episode ended.",visibility:"gm",input:{new_arc:{type:"boolean",optional:true,description:"Open first/next season."},region:{type:"string",optional:true,description:"Island/country if scene gives none."},reroll:{type:"boolean",optional:true,description:"Reroll unwritten season."},season:{type:"object",optional:true,description:"Season plan.",properties:{title:{type:"string"},question:{type:"string"},power:{type:"string",description:"Exact person/faction name."},scheme:{type:"string"},twist:{type:"string"},finale:{type:"string"}}},episodes:{type:"array",optional:true,description:"Up to 4 episodes.",items:{type:"object",properties:{number:{type:"integer",optional:true,minimum:1,maximum:10},title:{type:"string"},place:{type:"string"},cast:{type:"array",items:{type:"string"},description:"2-6 exact names."},opponents:{type:"array",optional:true,items:{type:"string"}},offstage:{type:"array",optional:true,items:{type:"string"},description:"Afar/historical names only."},what_happens:{type:"string"},if_ignored:{type:"string"},choice:{type:"string"},cliffhanger:{type:"string"}}}},check:{type:"object",optional:true,description:"Scene outcome for current episode.",properties:{arc:{type:"string",description:"Copy from episode_check."},episode:{type:"integer",minimum:1},scene_turn:{type:"integer",description:"Copy scene_turn from episode_check."},status:{type:"string",enum:["continues","played","left"],description:"Played once the episode's choice is made, by words or by force. Continues while that choice waits. Left on moving on."},next_fits:{type:"boolean",optional:true,description:"True if drafts still fit outcome and location. False on continues rewrites this episode once, then settles it."},outcome:{type:"string",description:"One sentence of what happened."}}},review:{type:"boolean",optional:true,description:"Open episode check."},advance:{type:"boolean",optional:true,description:"Legacy check."},finish:{type:"boolean",optional:true,description:"Legacy close."},late:{type:"boolean",optional:true,description:"Legacy flag."},situation:{type:"string",optional:true,description:"With replan/abandon: current situation."},replan:{type:"boolean",optional:true,description:"Rewrite current/later episodes."},abandon:{type:"boolean",optional:true,description:"Close active season early (no finale XP)."}},run:async(o,{game})=>async function(game,e,t,n){const a=await n()
if(a[cw]||a.done&&a.update_key||Object.values(t||{})[a7](e=>null!=e))return a
const s=JSON[cj](a)
let o=0
for(let e=0;e<s[aa];e++)o=31*o+s.charCodeAt(e)|0
const i=s[aa]+bh+o,r=game.currentTurn,l=await $(game,!0),c=l[bT]?.["Bare runs"],p=c?.t===r?c.s:{},d=p[b$]===i,u="Same answer as before. "+(a[cx]||"Send season, episodes or check inside input as the last answer asks, or play the scene.")
if(p[b$]===i+"!")throw new Error(u)
return await l[aT]({marks:{...l[bT],"Bare runs":{t:r,s:{...p,[e]:i+(d?"!":"")}}}}),d?{...a,tell_them:u}:a}(game,b$,o,async()=>{const _=Date.now(),C=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[aE]?.file?.[ak]&&(await E(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,C))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await async function(game){const e="Script Data - Season Tables",t=e=>"string"==typeof e&&""!==e[ci](),n=e=>s(e)&&2===e[aa]&&e.every(t),a=(e,t)=>s(e)&&e[aa]>0&&e.every(t)
let o=null
try{o=y(await k(game).get(e))}catch(e){o=null}o&&a(o.PLACES,e=>s(e)&&t(e[0])&&t(e[1])&&s(e[2])&&e[2].every(t))&&a(o.TROOPS,e=>s(e)&&Number.isInteger(e[0])&&t(e[1])&&t(e[2]))&&a(o.SHAPES,n)&&a(o.TWISTS,t)&&a(o.BEATS,n)||u(co+e+aV),({PLACES:f,TROOPS:h,SHAPES:m,TWISTS:w,BEATS:g}=o)}(game)
const N=await async function(game,e){const t=e[az][br](e=>e.isPlayer),n=Se[t?.file?.[ak]]
if(!n||e.travel||e[bQ][a7](e=>aN===e[a2]))return null
const[a,s,o,i="Location"]=n,r=(t,n)=>e[bQ][br](e=>e[a2]===t)?.[bW][br](e=>e[bP]===n),l="Set the opening in "+a+cN+s+" with "+o+a_,c=r("Do first","Now")?.[bK],p="Place "+t[a2]+cN+s+" in "+a+a_,d=c===l||c===p,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[aE]?.file?.[ak]
if(!d&&(game.currentTurn>1||!r(bl,"Main quest")?.items?.[a7](e=>"Decide what to do about the trouble in front of you."===e[bK]&&(!e.state||"open"===e.state))))return null
if("Not set"!==r(bl,aU)?.[bK]||"No season planned."!==r("Episode",bV)?.[bK]||"Not established"!==r("Next canon event","Event")?.[bK])return null
const f=await game.files(i).get(a)
if(!f)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const h=e[aE]?.file?.[ak]!==f[af]
if(h&&!u)return null
const m=e[az][br](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e.file?.[ak]),w=cO===o?null:await game.files("Character").get(o)
if(!w&&cO!==o)return{tell_them:"Find the original Character file for "+o+" before opening at "+a+bh}
const g=e[az][a7](e=>w?e.file?.[ak]===w[af]:e[a2]===o),y=!h&&!m&&g
if(y&&(t.area===s||c===p||!t.area&&!e.map&&d))return null
const _=[],b=(e,t,n)=>_[aQ]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",az,m[a2]),h&&b("set",aE,ve(f)),!h&&g||b("add",az,{...w?{id:ve(w)}:{name:o,what:"A deckhand on a moored pirate launch"},position:s,how:cq,side:"Rika"===o?"ally":"neutral"}),(h||t.area!==s)&&b("set","people["+t[a2]+"].position",s)
const v=y?p:l
return c!==v&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:cI,fields:[{kind:bK,label:"Now",text:v}]}}}),{tell_them:"Open in "+a+cN+s+" with "+o+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[cj]({edits:_})+")"}}(game,C)
if(N)return N
const X=await game.playerCharacter(),Q=X?.[bI]||1,ie=C[bQ]||[],fe=e=>ie[br](t=>t[a2]===e),ye=fe(bl),ke=(fe("Party")?.[bW]?.[br](e=>cS===e.kind)?.[ca]||[]).map(({ref:e})=>({name:e?.[a2],file:e})),xe=ke.map(e=>b(e[a2])),Te=(e=>new Set((e[bQ]?.[br](e=>"Split Party"===e[a2])?.[bW]||[])[aY](e=>e[ca]||[])[ab](e=>!e[bW]?.[a7](e=>"Whereabouts & Task"===e[bP]&&/^with the party/i[bL](e[bK]||""))).map(e=>String(e.ref?.[a2]||"")[bg]())))(C),Pe=xe[ab](e=>!Te.has(e)),Ce=C[az][ab](e=>e.isPlayer||e.of||e.what||[bN,"npc"][ac](e.file?.[aZ])),$e=Ce.map(e=>e[a2]),Ee=$e.map(b),Ae=Pe[ao](Ee),Ie=D([C[aE]?.[a2],C[aE]?.within]),je=(await $(game,!1)||{})[bT]||{},Ne=je.Season||je[aD],Oe=(e,t)=>((game,e,t)=>async function(game,e,t,n){const a=await $(game,!0),s={...a&&a[bT]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aT]({[e]:s})}(game,bT,e,t))(game,e,t),Re=(e=>{const t=e&&e.time
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i.exec(String(t&&(t[bP]||t)||""))||[0,1])[1])})(C),We=Ne?.[a2]||(Le=ye,c(Le?.[bW]?.[br](e=>aU===e[bP])?.[bK]||"")[ci]()),De=[We][ao]([...We.matchAll(/\s+[—–|;,&-]\s+|\n/g)].map(e=>We[aq](0,e.index)).reverse()).map(e=>e[ci]())[ab](e=>e&&!/^not set$/i[bL](e))
var Le
let Me=Ne?await async function(game,e){const t=e&&e.Season,n=([][br](e=>bl===e[a2])||{})[bW]||[],a=t&&t[a2]?t[a2]:String((n[br](e=>aU===e[bP])||{})[bK]||"")[ci]()
return!a||/^not set$/i[bL](a)?null:game.files("Arc").get(a)}(game,{Season:Ne}):null
for(const e of Ne?[]:De[aq](0,4))if(Me=await game.files("Arc").get(e),Me)break
const Fe="active"===Me?.[aj]&&Me[am]?.[aa]?Me:null,qe=Fe?.[af],ze=Fe?.[aF],Ue=Fe&&je[ap]?.arc===qe?je[ap]:null,Xe=()=>te(game,Fe,X,je),Be=!Me,Ke=Me&&b(Me[aF])===b(We),Qe=Ke&&[cP,cy][ac](Me[aj])
null==o[a6]||(o[bm]||o[bR])&&P(o[a6],400)||u("Give a played situation with replan or abandon true.")
const Je=o[bB]||o[am]||o[cz]||o.advance
if((o[bm]||o[bR])&&(Je||o[bx]||o.finish||o[cA]||o[bm]&&o[bR])&&u("Send replan or abandon alone with optional situation."),o.check){if((Je||o.finish||o[cA]||o[bm]||o[bR])&&u("Send check alone; review current episode before changing the plan."),!Ke||b(o.check.arc)!==b(Me[aF]))return{tell_them:"Check is for another Arc. Copy arc from Do First's episode_check."}
if(Qe)return{tell_them:"That Arc has already closed."}}const Ve=(o.finish||o[cA])&&je[aD]||null
if(o.finish){const e=Me?.[am]?.at(-1)
if(Ke&&e?.[av]&&!Me[am][a7](e=>ah!==e[aj])||u("Finish playing the named season's finale before closing it."),Qe&&Ve?.arc!==Me[af])return{tell_them:"The season is already closed.",next_call:v+bh}
const t=Ve?.arc===Me[af]?Ve:{arc:Me[af],name:Me[aF],episode:e[ad]||Me[am][aa],unit:e[aB]?.[aa]&&!o.late?bY:cQ},n=[],a=()=>({tell_them:n[a$](bC),run_again:ai})
if(!t.closed){const s=q(Me[aF])
for(let e=t;;){const t=await scripts.awardXP(e.episodePaid?{unit:"arc",label:Me[aF]}:{unit:e.unit,label:aw+e[a1],transaction_key:s+"-ep-"+e[a1]})
if(n[aQ](t[bo]),t[cw])return a()
if(e.episodePaid)break
if(e={...e,episodePaid:!0},await Oe(aD,e),Date.now()-_>1200)return a()}Qe||await Me[aT]({status:cP,resolved_day:Re,summary:"Finale played: "+e[a5]+".\n"+W(Me[ax],300)}),await Oe(aD,{...t,episodePaid:!0,closed:!0})}return null!=t.offered?{tell_them:"The season is closed and the World Update choice has been offered."}:{tell_them:n[ao](Me[aF]+" is closed.")[a$](bC),next_call:ai}}if(o[cA]){if(Ve){const e=(X?.scene_state?.[cB]||[])[ac](b_+Ve.update_key+":no")
null!=Ve.offered&&(e||Ve.done)||u("Open the next season after the finale's World Update choice. Follow Do First.")}(Je||o[bx]||o.late||o[bm]||o[bR])&&u("Open a new Arc in its own call with new_arc true. For the current Arc, repeat your call without new_arc."),Be||Qe||(Fe&&u("New Arc refused. Keep the current episode. "+S+" to resume planning."),u("New Arc refused: "+Me[aF]+bG+Me[aj]+bq))}else Fe||(Be&&u("No planned season is running. "+v+" to open the first Arc. Follow its next_call."),Qe&&u(bc+Me[aF]+" has closed. "+v+bh),u(bc+Me[aF]+bG+Me[aj]+bq))
let Ge=null
if(Fe?.notes)try{Ge=i(Fe.notes)}catch(e){Ge=null}if(o[bR]){fe(aN)&&u("Finish the fight before closing the season.")
const e=P(o[a6],400)||Fe[ax]||"",t=Fe[am][ab](e=>ah===e[aj])[aa]
await Fe[aT]({status:cy,resolved_day:Re,currentSituation:e,summary:"Closed early after episode "+t+bD+Fe[am][aa]+bh+(e?"\n"+W(e,260):"")})
const n=await $(game,!0),a={...n[bT]||{}}
for(const e of[ap,ag,aO,aI])delete a[e]
return await n[aT]({marks:a}),await x(game,{trackers:{Episode:{hidden:!0,lasts:cI,fields:[{kind:bK,label:bu,text:"Closed early. "+v+bh}]}}}),{season:ze,abandoned:!0,tell_them:ze+" closed early (no finale XP). "+v+bh,next_call:v+bh}}o[bm]&&fe(aN)&&u("Finish the fight before replanning.")
const He=!Fe||fe(aN)||Object.values(o)[a7](Boolean)||Ue?.[b1]?null:je[ag]
if(o.check||o[bx]||o.advance||He&&!He[bS]&&He.arc===ze&&Fe[am][a7](e=>e[ad]===He[a1]&&e[av]&&ah!==e[aj])){fe(aN)&&u("A fight is still open. If no foe stands, run Fight with {} and follow its next_call: a new episode_check comes. If foes still fight, play on; the check waits.")
const e=Fe[am],t=e[bj](e=>ah!==e[aj]),s=o.check,i=game.currentTurn||0,r=Ue||{},l=r.calls||{},c=r[b1],f=(e,t=r.redo||null)=>Oe(ap,{arc:qe,calls:l,rewrite:e||null,redo:t}),h=async(e,t,s)=>{const o=Ae[ao](b(Fe[a9])),i=(e,t,n)=>n[by](e)===t,r=e=>!Ee[ac](b(e))&&(Te.has(b(e))||xe[ac](b(e))),l=e[b3]||[],c=e[aB]||[],u=(t?s?s.out:[]:l[ao](c))[ab]((e,t,n)=>i(e,t,n)&&r(e)),f=Re,[h,m]=D([T(e[aE])])||[],w=Ie?.[0],g=de(await I(game),Ae,w,f),y=m&&g[ck][cm]?await M(game,m):null
y&&R(g,y[cC],f)
const _=ce(g,{},f,f+8,o,Ae),v=me(e),k=we(e,Ge?.beats?.[e[ad]-1]?.[bH]),x=e=>_[ay](e)||_.passage(e,h,v,!1),P=e=>x(e)||_[cU](e,h),C=d(a(g[a0]).map(b)),$=l[ao](c[ab](e=>!t||C.has(b(e))||x(e)))[ab]((e,t,n)=>i(e,t,n)&&!u[ac](e)),E=$[ab](P),A=ue[aY](t=>_.namedIn(e[t]))[ab](e=>!k[ac](e)&&(!t||C.has(b(e))||x(e))),j=[...d(A[ao](s?.out||[]))][ab](e=>!$[ao](u)[a7](t=>b(t)===b(e))&&P(e)),N=u[ao](E,j),O=E[ao](j).map(P)
if(!N[aa])return null
const W=[u[aa]?u[a$](aG)+(u[aa]>1?" are":" is")+" not with the party":"",O[aa]?O[a$](aG)+" (today is Day "+f+")":""][ab](p)[a$](b5),L=d(a(g[az]).map(b))
let F=[]
if(m)try{const e=y||await M(game,m)
for(const t of n(e[cC]))for(const e of t)L.add(b(e[0]))
F=(e[cC][h]||[]).map(e=>e[0])}catch(e){if(e&&e.code)throw e}const q=e=>e&&L.has(b(e))&&!(X&&b(e)===b(X[aF]))&&!N[a7](t=>b(t)===b(e))&&!P(e)
let z=l[ao]($e)[ab](q)
z[aa]<2&&(z=z[ao](F[ab](q))),z=z[ab]((e,t,n)=>n[bj](t=>b(t)===b(e))===t)[aq](0,6)
const U=" Cast needs 2 or more people."+(z[aa]?" These can stay: "+z[a$](bb)+bh:""),B=e[av]?" Rewrite episode "+e[ad]+bE+W+cV+N[a$](aG)+" out of its cast, opponents, what_happens, if_ignored, choice and cliffhanger."+U+" Then run Plan Season with episodes holding only episode_to_rewrite.":" Episode "+e[ad]+" is not written yet: "+W+cg+S+". Then send episode "+e[ad]+" in episodes without "+N[a$](aG)+bh+U,K=N[ab](e=>x(e)&&!r(e))
return{n:e[ad],text:B,out:N,...K[aa]&&{passengers:K}}},m=ar,w=e=>({episode_to_rewrite:he(e,Ge)})
if(s&&e[a7](e=>e[ad]===s[a1]&&ah===e[aj])){const t=c&&e[br](e=>e[ad]===c.n&&ah!==e[aj]&&e[ad]>s[a1]),n=!t&&ne(e,!1)?await Xe():""
return{tell_them:aw+s[a1]+" is already settled."+(t?c[bK]:n?a3+n:""),...t&&t[av]&&w(t),next_call:l[s[a1]]||null}}if(t<0)return{tell_them:"Every episode of "+ze+" is played. Close the season.",next_call:ai}
const g=e[t][ad],y=await E(game,ag)
let _=y?.arc===ze&&y[a1]===g?y:null
const v={season:ze,episode:g},k=e=>({episode_check:{arc:ze,episode:g,scene_turn:_.turn,...e},...H(Fe,g,_)})
if(!s)return o[bx]&&y?.arc===ze&&y[bS]&&(y.answeredOn??y.turn)===i?{tell_them:aP}:(o[bx]&&(!_||_[bS]&&_.turn<i)&&(_={arc:ze,episode:g,turn:i,place:C[aE]?.[a2]||"At sea",source:"scene"},await Oe(ag,_)),_&&!_[bS]?{...k(),tell_them:"Run Plan Season with check. Copy episode_check and give status and outcome from play.",next_call:"Run Plan Season with check as shown in episode_check."}:{tell_them:o[bx]?aP:"Use Do First's episode_check, or run Plan Season with review true for a finished scene."})
s[a1]!==g&&u("The current episode is "+g+". Check that episode with its own played outcome."),e[t][av]||u(aw+g+" is unwritten. "+S+", then write the episode before settling it.")
const x=c&&c.n===g?c:null
if(_&&_[bS]&&_.turn===s.scene_turn&&x)return{...v,...w(e[t]),tell_them:"This check is already answered. Episode "+g+cd+x[bK],next_call:m}
if(!_||_.turn!==s.scene_turn||_[bS])return{tell_them:"That scene check is already answered or out of date. Follow Do First's current episode check."}
const $=_[b2]||P(s[b2],400),j=r.redo===g,N=(t,n)=>ae(game,Fe[aK],t,e[aa],n,$)
if($||u("Include one sentence about what happened in the played scene."),cb===_.source&&bp===s[aj]&&null==s[cD]&&e[aq](t+1)[a7](e=>e[av]))return _[b2]||(await Fe[aT]({currentSituation:$}),await Oe(ag,{..._,outcome:$})),{episode:g,...k({status:bp,outcome:$}),next_call:"Run Plan Season with check. Copy episode_check and set next_fits true only if the current and later drafts still follow the fight. Otherwise set it false"+(j?": that ends this episode as played.":bh)}
const O={..._,handled:!0,answeredOn:i},W=bp===s[aj]&&!1===s[cD],L=W&&e[t+1],F=L&&j
if(L&&!F){const n=Y(e,Ge,null,Q)
return await Fe[aT]({...n,currentSituation:$}),await f(null,g),await Oe(ag,O),await N(n[am][t]),{...v,tell_them:"The choice stays open. Rewrite this episode and its consequences from the played outcome.",next_call:S+bh}}if(bp===s[aj]&&!F){const n=ne(e,!0)?await Xe():"",a=n?null:await h(e[t],!0,x)
Fe[ax]!==$&&await Fe[aT]({currentSituation:$}),await Oe(ag,O)
const s=function(e,t,n,a,s){return e&&t&&n&&e.arc===t[af]&&e.ep===n[ad]?e:{arc:t?.[af],ep:n?.[ad],day:1===n?.[ad]&&t?.[cf]?t[cf]:a,turn:s||0,cont:0,lastTurn:0,cued:null}}(je[aO],Fe,e[t],Re,_.turn||i),o=_.turn||i
let r={...s,cont:s.lastTurn===o?s.cont:(s.cont||0)+1,lastTurn:o},l=""
if(!n&&!a){const n=T(e[t][aE]),a=C[aE]?.[a2]||"",s=D([n])?.[0],o=Ie?.[0],c=!(!n||a&&(q(n)===q(a)||s&&o&&q(s)===q(o))),p=(e=>["ship",bX][ac](e[aE]?.file?.[aZ]))(C),d=C[aE]?.file,u=p?(e=>e?.[bW]?.[br](A)?.[ca]||[])((e=>e[bQ][br](e=>"On Ship"===e[a2]))(C)):[],f=e=>e.catch(e=>{if("LIMIT_EXCEEDED"===e?.code)throw e
return null}),h=p&&1===u[aa]&&d?.[ak]?bX===d[aZ]?(await f(game.files("Ship Compartment").get(d)))?.ship?.[ak]:d[ak]:"",m=!!h&&h===(await f(game.files("Ship").get(u[0].ref)))?.[af],w=function(e,t,n,a,s){const o=e.cued,i=o?o.day:e.day,r=(e.cont||0)-(o?.cont||0),l=o?o.turn:e.turn,c=i>0?n-i:0
if(!(c>=1||r>=2||l>0&&a-l>=12))return null
const p=(o?.n||0)+1,d={...e,cued:{day:n,turn:a,cont:e.cont||0,n:p}},u=aw+t[ad],f="run Plan Season with replan true."
if(s.away)return{next:d,cue:u+" open since Day "+e.day+" (at "+(s[aE]||"sea")+"): "+(s.aboard&&!s.ownShip?"land at "+s.site+", captain acts, or ":"move to "+s.site+cL)+f}
const h=c>=1?c+"d":r>=2?r+"x":"6+ replies"
return{next:d,cue:u+(p>=2?" still stalled ("+h+"): resolve or "+f:" stalled ("+h+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[bA]?bE+String(t[bA])[aq](0,90):"")+").")}}(r,e[t],Re,i,{away:c,aboard:p,ownShip:m,place:a,site:n})
w&&(r=w.next,l=w.cue)}return await Oe(aO,r),n||!a&&!x||await f(a),await N(e[t],a),{...v,...n?{next_call:ee}:a&&{...w(e[t]),next_call:m},...l?{story_momentum:l}:{},tell_them:"The situation is recorded. Episode "+g+cd+(n?bC+n:a?a[bK]:W?" next_fits was not used: only replan true rewrites the last episode. Play the scene.":"")}}const z=e.map((e,n)=>n===t?{...e,status:ah,what_happens:$,choice:"",cliffhanger:"",if_ignored:"",...b6===s[aj]&&{cast:[],opponents:[]}}:n===t+1?{...e,status:aM}:e),U=z[t+1]&&(b6===s[aj]||!0!==s[cD]),B=U?Y(z,Ge,null,Q):{episodes:z},K=b6===s[aj]&&t>0&&ah===e[t-1][aj]&&!(e[t-1][b3]||[])[aa],J=B[am],V=J[t+1],G=q(ze)+"-ep-"+g,Z=e[t][aB]?.[aa]&&b6!==s[aj]?bY:cQ,te="Run Award XP with unit "+Z+", label Episode "+g+" and transaction_key "+G+bh,se=V?te:ai,oe=V&&!U&&ne(J,!1)?await Xe():"",ie=!V||U||oe?null:await h(V)
if(ie&&(ie[bK]=ie[bK][aC](/^ Rewrite/," After Award XP, rewrite")[aC](/^ Episode (\d+) is not written yet/," After Award XP: episode $1 is not written yet")),await Fe[aT]({...B,currentSituation:$,summary:"Season, episode "+(V?.[ad]||g)+bD+J[aa]+bh}),await Oe(ap,{arc:qe,calls:{...l,[g]:se},rewrite:ie}),await Oe(ag,O),await Oe(aO,{arc:qe,ep:V?V[ad]:g,day:Re,turn:i,cont:0,lastTurn:0,cued:null}),!V){const e=await scripts.awardXP({unit:Z,label:aw+g,transaction_key:G})
return await Oe(aD,{arc:qe,name:ze,episode:g,unit:Z,episodePaid:!e[cw]}),{season:ze,played:g,tell_them:e[bo]+" The finale is settled. World Update closes the season and offers its card.",next_call:se}}await N(V,ie)
const re=oe?a3+oe:ie?ie[bK]:""
return{season:ze,played:g,episode:V,...ie&&V[av]&&w(V),tell_them:aw+g+" is settled"+(F?" as played: it was rewritten once already":"")+". The Episode tracker shows episode "+V[ad]+bb+V[a5]+bh+re+(V[av]||re?"":a3+S+" and write it before play.")+(K?" Two skipped episodes in a row: bring trouble on stage next, or run Plan Season with abandon true.":""),next_call:te}}const Ze=X?.points?.technique?.remaining
if(X&&!o[bB]&&!o[am]&&!o[bm]&&Ze>0&&!(X.technique_view||[])[a7](e=>e&&"learned"===e.grant_source&&c(e[a2]||"")[bg]()[au](c(X[aF])[bg]()+":")))return{refused:!0,next_call:"Run Build Technique with character "+X[aF]+bh,tell_them:X[aF]+" has no moves yet: run Build Technique with character "+X[aF]+cT}
let Ye=o[bm]?Ie:D([Ge?.region,C[aE]?.[a2]])
if(!Ye){const e=await game.currentLocation()
e&&(Ye=D([e[aF]][ao]((e.tags||[]).map(T))))
for(const t of Ye?[]:await k(game).getMany(["Index - Places 1","Index - Places 2"])){const n=b(c(t?.[b8]||"")),a=n[by]("- place | "+b(e?.[aF]||C[aE]?.[a2])+" [")
if(a<0)continue
const s=c(t[b8])[aq](a,n[by]("\n",a)<0?void 0:n[by]("\n",a))[ba](" | ")
Ye=D(c(s[6]||"")[ba](";")[aq](0,1)[ao](c(s[2]||"")[ba](";").map(T),c(s[3]||"")[ba](bC).map(T)))
break}Ye||(Ye=D([await E(game,"Known place")]))}Ye||(Ye=D([T(P(o.region,60)),T(C.travel?.to),o[bm]&&Ge?.region])),Ye||u("Which country or island is this season set in? Read the current Location and its parent. Run Plan Season again with region set to one of these names. "+f.map(e=>e[0])[a$](bb)+bh)
const[et,tt]=Ye,{regions:nt,factions:at,storylines:st,roving:ot}=await M(game,tt),it=b(o[bB]?.[bz]||Fe?.[a9]),rt=Ae[ao](it),lt=Re,ct=de(await I(game),rt,Ie?.[0],lt),pt={},dt={...nt}
for(const[e,n]of t(function(e,t,n,a){R(e,t,n)
const s={},o={},i={},r=Object.keys
for(const[e,n]of Object[ca](t))for(const t of n)s[t[0]]=e,o[t[0]]=t
for(const l of new Set([...r(e[aR]),...r(e[a0]||{})])){const r=O(e,l,n,a)
if(1===r[aa]&&null===r[0])continue
const c=r.map(t=>null===t?s[l]||(e[az][l]||[])[9]||null:t)[ab](Boolean)
i[l]=c,s[l]&&!c[ac](s[l])&&(t[s[l]]=t[s[l]][ab](e=>e[0]!==l))
let p=o[l]||e[az][l]?.[aq](0,8)
const d=j(e,l,n)
p&&d&&(p[6]||e[aR][l]?.[a7](e=>/^with /[bL](e[2])))&&(p=[...p[aq](0,3),"",d[au](aW)?"Travelling "+d:"See their sheet.",[],"",p[7]],s[l]&&(t[s[l]]=t[s[l]].map(e=>e[0]===l?p:e)))
for(const e of c)p&&t[e]&&!t[e][a7](e=>e[0]===l)&&(t[e]=t[e][ao]([p]))}return i}(ct,nt,lt,lt+8)))pt[b(e)]=n
if(it&&![...ct[ay]][a7](e=>b(e)===it)&&!a(ct[a0])[a7](e=>b(e)===it)){delete pt[it]
for(const[e,n]of t(dt)){const t=n[br](e=>b(e[0])===it)
t&&!nt[e][a7](e=>b(e[0])===it)&&(nt[e]=nt[e][ao]([t]))}}const ut=Object.create(null)
for(const e of n(nt))for(const t of e)ut[b(t[0])]=F(t)
for(const[e,n]of t(ct[az]))ut[b(e)]||ct[a0][e]||!Ae[ac](b(e))||(ut[b(e)]=F(n))
for(const e of n(dt))for(const t of e)ct[ay].has(t[0])&&rt[ac](b(t[0]))&&(ut[b(t[0])]=F(t))
const ft={}
for(const[e,n]of t(nt))for(const t of n)ft[b(t[0])]=e
const ht=h[ab](e=>e[0]<=Q+3)[cH]((e,t)=>t[0]-e[0]),mt=ce(ct,dt,lt,lt+8,rt,Ae),wt={},gt=d([...ct[ay]].map(q)),yt=Ie?.[1]===tt?Ie[0]:null,_t=[...d([C[aE]?.[a2],Ie?.[0]||et].map(q))][ab](e=>ct[ck].has(e))
if(_t[aa]){const e=await game.files("Location").getMany(_t)
wt[bk]=e.map((e,t)=>(e?.[aF]||_t[t])+" — "+W(e?.currentState||"Check the current Location file.",300)),wt.local_rule="Confirm which locals remain. If too few fit, show visitors arriving where possible or set the episode elsewhere."}const bt=je[aI],vt=o[bm]?await te(game,Fe,X,je,!0):bt?.arc===Fe?.[af]&&bt?.out,St=(e,t)=>!Ae[ac](b(e))&&(!t&&Te.has(b(e))||vt===b(e)),kt=e=>_t[aa]?Ae[ac](b(e)):!St(e)
for(const[e,n]of t(ct[aR])){const t=ct.at[ct[az][e]?.[7]];(n[a7](e=>ct.wait.has(e[3]))||t&&!mt[b0](e,et))&&gt.add(q(e))}const xt=n(mt.travel)
xt[aa]&&(wt.travelling_together=xt.map(e=>e.n+bF+e[cM]+". Keep them together until their next stop.")),ct[bx][aa]?wt[bd]="Run Next Canon Event with no input. Rule on "+ct[bx][0]+" before relying on its consequences.":ct[cl][aa]?wt[bd]="Keep "+ct[cl][0]+" open until it comes due. Its outcome is unconfirmed.":ct.local[aa]?wt[bd]="Check "+ct.local[0]+" before planning its consequences. Wait for a ruling.":ct.wait[cm]&&(wt[bd]="The outcome of "+[...ct.wait][0]+" is unconfirmed.")
const Tt=(nt[yt||et]||[]).map(e=>e[0])[ab](e=>mt[b0](e,yt||et)),Pt=e=>!!ct[a0][e]||X&&b(e)===b(X[aF])
_t[aa]&&(wt[aS]=(nt[bv+tt]||[])[ab](e=>!(ct[aR][e[0]]||Pt(e[0])||rt[ac](b(e[0]))||Te.has(b(e[0]))||bJ===e[6]))[aq](0,6).map(e=>e[0]))
const Ct=[...ct[ay]][ab](e=>ct[az][e]?.[9]===et&&!_t[aa]||rt[ac](b(e))),$t=(o[am]||[])[aq](0,8),Et=$t[aY](e=>e[b3][aq](0,6)).map(e=>P(e,80)),At=[...d([...Et,...Ct,...xt.map(e=>e.n),...$e,...Tt])][ab](e=>(ut[b(e)]||Ct[ac](e))&&!Pt(e)&&(kt(e)||Ct[ac](e)))[aq](0,10),It=At[aa]?await game.files("Character").getMany(At):[]
for(const e of It)if(e){const t=e[aF],n=ut[b(t)],s=ct[az][t]?.[4]??n?.doing
if(a0===e[aA]&&(ct[a0][t]=!0),n&&!ct[ay].has(t)&&!ct[aR][t]?.[a7](e=>e[2][au](aW))){const s=a(at)[br](t=>at[t]===e[bf]?.[ak])||""
n[aJ]!==s&&(n[aJ]=s,gt.add(q(t)))}e[a6]&&W(e[a6],110)!==s&&(gt.add(q(t)),(wt.right_now||=[])[aQ](t+" — "+W(e[a6],190)))}const jt=(e,t,n)=>{const a=ut[b(e)],s=ct[ay].has(e)?"":a?a[aJ]:c(n||"")[ba](")")[0][ba](bb)[1]
return e+aX+t+(s?bb+s:"")+")"},Nt=e=>gt.has(q(e))||ct[aR][e]&&(lt>1||ct.at[ct[az][e]?.[7]]||ct.wait[cm]||ct.off[cm]||rt[ac](b(e))),Ot={live:wt,verified:kt,refresh:Nt,label:jt,changed:gt,place:C[aE]?.[a2],present:$e,here:yt,homeOf:ft,partyNow:Pe,regions:nt,pc:X,movedTo:pt,dead:d(a(ct[a0]).map(b)),presence:mt,known:ut,P:Q,troopsNow:ht,sceneNow:Ee,away:St}
if((Ot[a0][cm]||gt[cm])&&Ge?.[al]&&!Ge[bw]){const e=await game.files("Adventure").get(Ge[al][a2])
e?Ge[bw]=V(e):Ge[al]=null}if(o[bB]||o[am]){if(!Ge)throw K("edit")
const s=Fe[aK]?.[au](cr)
s&&!o[bB]&&u("Write the season first: run Plan Season with season and episodes, as its last result asked. Nothing was saved.")
const i=Fe[am],r=[],l={},c=o[bB]?e([a5,aK,bz,b7,cK,cE].map(e=>[e,P(o[bB][e],{title:80,question:200,power:80,scheme:600,twist:300,finale:400}[e])])):null
if(c){const e=n(ut).map(e=>e[a2])[ao](a(at))[ab](e=>pe(T(c[bz]),e))
c[bz]=e[br](t=>e.every(e=>t[ac](e)))||c[bz],J(c[a5],4)&&r[aQ]("title is missing."),J(c[aK],20)&&r[aQ]("question: write the one question the season answers."),J(c[bz],2)&&r[aQ]("power: name the person or faction behind the trouble, by exact name.")
const t=mt[ay](T(c[bz]))
t&&r[aQ](t+". Choose a confirmed power."),Ot[a0].has(b(T(c[bz])))&&r[aQ](c[bz]+ge+". Choose a living power."),J(c[b7],120)&&r[aQ]("scheme is too thin: say what that power does, step by step, if nobody stops it (120 characters or more)."),J(c[cK],40)&&r[aQ]("twist: write the twist with the names it is about."),J(c[cE],80)&&r[aQ]("finale: say how it comes to a head and two ways it can end.")}const h=[],m=[],w=[],g=[],_=Ue?.[b1]
c||$t[aa]||u("episodes is empty. "+S+" to see which episodes to write, then send them as a list."),await async function(game,e,n,a,s,o,i){for(const{name:t,file:n}of a[ao](s)){const a=b(t)
e[a]?.id===n?.[ak]&&e[a]||(e[a]={name:n?.[a2]||t,id:n?.[ak],type:n?.[aZ]})}const r=[...d(n.map(b))],l=d()
for(const t of[bi,"NPC"]){const n=r[ab](t=>t&&!e[t])
if(n[aa]>24&&u("Too many names to check. Send up to four episodes at a time."),!n[aa])break
for(const a of await game.files(t).getMany(n))if(a&&a0!==a[aA]){const n=b(a[aF])
e[n]||={name:a[aF],id:a[af],type:a.$fileTypeSlug},bi===t?l.add(a[af]):a.home&&(i[n]=D([T(a.home.slug)])?.[0])}}if(l[cm]){const e=[...d(f.map(e=>e[1]))][ab](e=>e!==o).map(L)
for(const n of await k(game).getMany(e))for(const[e,a]of t(y(n)[cC]))for(const t of a)l.has(t[7])&&(i[b(t[0])]=e)}}(game,ut,Et,ke,Ce,tt,ft)
const v=[...d($t[aY](e=>e[aB]||[]).map(e=>ut[b(e)])[aY](e=>e?.[bI]?e[a2]:[]))]
Ot.down={},(v[aa]?await game.files("Character").getMany(v):[]).forEach((e,t)=>{const n=b(v[t])
a0===e?.[aA]?Ot[a0].add(n):Ot.down[n]=e?e.hp<=0?"down":/^(capt|neut)/[bL](e[aA])&&"held":cc})
for(const e of $t){const t=e[ad]?i[br](t=>t[ad]===e[ad]):i[br](e=>!e[av]&&ah!==e[aj]&&!h[ac](e[ad]))
if(!t){w[aQ]({number:e[ad]||null,fix:e[ad]?"there is no episode "+e[ad]+bh:"every episode is written: give number to rewrite one."})
continue}if(ah===t[aj]){w[aQ]({number:t[ad],fix:cJ+t[ad]+" is already played: it stays as it was."})
continue}h[aQ](t[ad])
const n=be(e,t,Ot)
if(_&&_.n===t[ad]){const t=(t,n)=>(e[t]||[])[a7](e=>b(T(e))===b(n)),a=n=>[b3,aB][ab](e=>t(e,n))[ao](ue[ab](t=>pe(e[t],n))),s=_.out[ab](e=>!_[b9]?.[ac](e)&&!n.refs[ac](e)&&a(e)[aa])
s[aa]&&n.bad.unshift("It still names "+s.map(e=>e+" in "+a(e)[a$](aG))[a$](b5)+cg+_[bK][ci]()[aC](/^After Award XP, r/,"R")[aC](/^After Award XP: e/,"E"))}if(n.bad[aa])w[aQ]({number:t[ad],fix:n.bad[a$](bC)})
else{l[t[ad]]=n.refs,m[aQ](n.done)
for(const e of n.notes)g[aQ](aw+t[ad]+bE+e)}}let x=i.map(e=>m[br](t=>t[ad]===e[ad])||e)
const C=e=>{x=x.map(t=>t[ad]===e?i[br](t=>t[ad]===e):t)
const t=m[bj](t=>t[ad]===e)
t>=0&&m.splice(t,1)}
if(m[aa]){const e=()=>se(x),t=()=>x[ab](e=>!e[av]&&ah!==e[aj])[aa],n=(t,n)=>w[aQ]({number:t[ad],fix:"the season stays in "+e()[a$](aG)+bE+n+" (3 or more places across the season)."})
for(const a of m[aq]()[cH]((e,t)=>t[ad]-e[ad])){if(e()[aa]+t()>=3)break
aM!==a[aj]&&(x[ab](e=>e[av]&&b(e[aE])===b(a[aE]))[aa]<2||(C(a[ad]),n(a,"set this one somewhere else")))}const a=m[ab](e=>aM!==e[aj])[cH]((e,t)=>t[ad]-e[ad])
if(a[aa]&&e()[aa]+t()<3){const e=a[0]
C(e[ad]),n(e,"send this one with an earlier episode rewritten by number, each in a new place")}}if(m[aa]&&!x[a7](e=>!e[av]&&ah!==e[aj])){const e=[],t=x[ab](e=>e[av]),n=d(t[aY](e=>e[b3]||[]).map(e=>_e(ut,e)))
n[cm]<6&&e[aQ]("the season uses only "+n[cm]+" existing people: bring someone new on stage here (6 or more across the season)."),t[a7](e=>!(e[aB]||[])[aa])||e[aQ]("every episode has a fight: this one, or one you rewrite by number, must have no opponents.")
const a=m[ab](e=>!(aM===e[aj]&&i[br](t=>t[ad]===e[ad])?.[av]))
if(e[aa]&&a[aa]){const t=a[aq]()[cH]((e,t)=>e[ad]-t[ad]).pop()
w[aQ]({number:t[ad],fix:e[a$](bC)}),C(t[ad])}}const $=(r[aa]?["Season: "+r[a$](bC)]:[])[ao](w[cH]((e,t)=>(e[ad]||99)-(t[ad]||99)).map(e=>(e[ad]?aw+e[ad]+bE:"")+e.fix));(r[aa]||!c&&!m[aa])&&u("Not saved ("+$[aa]+" to fix). "+$[a$](bC)+" Send "+(c?"season and episodes":"the episodes")+" again with these fixed. Nothing was saved.")
const E=c?c[aK]:Fe[aK]
c&&await Fe[aT]({question:c[aK],premise:W(c[b7],600),description:W(c[a5]+bE+c[b7],300),summary:c[a5]+": season, episode "+(i[bj](e=>ah!==e[aj])+1)+bD+i[aa]+bh,resolution_conditions:[W(c[cE],300)],season_power:c[bz],season_scheme:c[b7],season_twist:c[cK],season_finale:c[cE]})
const A=await async function(game,e,t,n,a,s){const o=e=>[...new Map(e[ab](p).map(e=>[e[ak],e])).values()],i=t[ab](e=>e[av]),r=i[aY](e=>(e[b3]||[])[ao](e[aB]||[]))[ao](s||[]),l=r.map(e=>n[b(e)]?.[aJ])[ao](s)[ab](p),c=r.map(t=>{const a=n[b(t)]
return a?z(a.type||bN,a[a2],a.id):e.characters?.[br](e=>e.slug===q(t))}),u=[],f=[]
for(const e of[...d(i.map(e=>e[aE])[ab](p))][aq](0,8)){let t=null
try{t=await game.files("Location").get(e)}catch(e){t=null}t?u[aQ]({slug:t.$slug||q(t[aF]),referenceId:t[af],fileTypeSlug:"location"}):f[aQ](e)}const h={characters:o(c)[aq](0,24),factions:o(l.map(e=>z(aJ,e,a[e])))[aq](0,8)}
return u[aa]&&(h.locations=o(u),h.location=h.locations[0]),{fields:h,missing:f}}(game,Fe,x,ut,at,c?c[bz]:Fe[a9])
let I=!1
for(const e of m){const t=Ge.beats?.[e[ad]-1],n=l[e[ad]]
t&&(n[aa]||t[bH])&&(I=!0,n[aa]?t[bH]=n:delete t[bH])}await Fe[aT]({episodes:x,...A[bW],...I&&{notes:G(Ge)}})
const j=_&&m[a7](e=>e[ad]===_.n)
j&&await Oe(ap,{...Ue,rewrite:null})
const N=x[br](e=>ah!==e[aj])
N&&await ae(game,E,N,x[aa],_&&!j&&_.n===N[ad],Fe[ax])
const O=re({...Fe,question:E,episodes:x},Ge,Ot),R=(c?[bB]:[])[ao](m[aa]?[oe(m.map(e=>e[ad])[cH]((e,t)=>e-t))]:[]),M=[...d(m.map(e=>e[aE])[ab](e=>A[cc][ac](e)))],F=g[ab](e=>m[a7](t=>e[au](aw+t[ad]+":"))),U="Saved: "+R[a$](aG)+cg+($[aa]?"Not saved, fix and send again: "+$[a$](bC)+bC:"")+(M[aa]?"No place called "+M[a$](cL)+" exists yet: use an existing place or create that Location before that episode. ":"")+(F[aa]?"Days to keep: "+F[aq](0,3)[a$](bC)+bC:"")
return w[aa]&&!O[cx]&&(O[cx]="Run Plan Season with those episodes fixed.",O[bo]=""),{saved:R,not_saved:w,...O,tell_them:U+O[bo]}}if(o[bm]){if(!Ge)throw K(b1)
const e=Y(Fe[am],{...Ge,region:et,sea:tt},(e,t)=>yt&&kt(t)&&!Pt(t)&&!mt[ay](t)&&!le(t,yt,ft,Pe,pt)&&(aM===e[aj]?mt[b0](t,yt):mt.stays(t,yt)),Q),t=e[am][br](e=>ah!==e[aj])
if(!t)return{tell_them:"Every episode is played.",next_call:ai}
const n=P(o[a6],400)||Fe[ax]||""
await Fe[aT]({...e,currentSituation:n}),(vt||bt?.arc===qe)&&await Oe(aI,vt?{arc:qe,power:Fe[a9],out:vt}:null),Ue&&await Oe(ap,{...Ue,rewrite:null,redo:null}),je[ag]?.arc===ze&&await Oe(ag,null),await Oe(aO,{arc:qe,ep:t[ad],day:Re,turn:game.currentTurn||0,cont:0,lastTurn:0,cued:null}),await ae(game,Fe[aK],t,e[am][aa],!1,n)
const a=re({...Fe,...e,currentSituation:n},i(e.notes),Ot)
return{season:ze,...a,tell_them:"Write the current and later episodes again from current play (Party, Split Party, goal, outcomes). Send season with episodes to reframe, or abandon true to start fresh. "+a[bo]}}if(Fe&&!o[cz]){const e=Fe[am][br](e=>ah!==e[aj]),t=je[ag],n=e&&ne(Fe[am],t&&t.arc===ze&&t[a1]===e[ad])?await Xe():""
if(n)return{season:ze,tell_them:n,next_call:ee}
const a=Ue?.[b1],s=a&&Fe[am][br](e=>e[ad]===a.n&&ah!==e[aj])
if(s&&s[av])return{season:ze,episode_to_rewrite:he(s,Ge),tell_them:a[bK][ci]()[aC](/^After Award XP, r/,"R"),next_call:ar}
if(s&&Ge){const e=re(Fe,Ge,Ot)
return{season:ze,...e,tell_them:"Write episode "+s[ad]+cv+a.out[a$](aG)+cg+e[bo]}}return Ge?{season:ze,...re(Fe,Ge,Ot)}:{season:ze,tell_them:"A season is already running: "+ze+". Play its current episode.",next_call:null}}Fe&&o[cz]&&Fe[am][a7](e=>e[av]||ah===e[aj])&&u(ze+" is already being written or played: it is not rolled again. "+S+" to resume. If play has left the plan, run Plan Season with replan true.")
const Rt=e=>!(Ot[a0].has(b(e[a2]))||X&&b(e[a2])===b(X[aF])),Wt=(nt[et]||[]).map(e=>ut[b(e[0])])[ab](e=>Rt(e)&&kt(e[a2])&&mt[b0](e[a2],et)),Dt=(nt[bv+tt]||[]).map(F)[ab](e=>Rt(e)&&mt[b0](e[a2],bv+tt)),Lt=(e,t)=>{const n=e[aq](),a=[]
for(;n[aa]&&a[aa]<t;)a[aQ](n.splice(l(Math.random()*n[aa]),1)[0])
return a},Mt=Lt(m,1)[0],Ft=Lt(w,1)[0],qt=X&&X.service||{},zt=X&&"deserter"!==qt[aj]?X.side:null,Ut=zt&&X[bf]&&X[bf][ak],Xt=[]
if(Ut){const e=e=>a(at)[br](t=>at[t]===e)
let t=null
try{t=await game.files("Faction").get(X[bf])}catch(e){t=null}Xt[aQ](t?t[aF]:e(Ut),t&&t.part_of&&e(t.part_of[ak]))}const Bt="pirate"===zt&&Xt[0]
let Kt=Bt?[/^$/,"The player's character sails with the "+Bt+": your_side_here are crewmates; rivals, Marines and Government oppose them."]:B[zt]
if(Kt&&!Bt&&"serving"===qt[aj]&&qt.rank){const e=(Qt=await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e[b8]||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),(Jt=zt)&&Qt.ladders[br](e=>e.side===Jt)||null)
e&&(Kt=[Kt[0],Kt[1][aC](/ is an? [^:]+:/,bG+qt.rank+bD+e.of+":")+" Open the season with an order from a superior in your_side_here. "+e.cost,Kt[2]])}var Qt,Jt
const Vt=e=>!!e[aJ]&&(Xt[ac](e[aJ])||!!Kt&&Kt[0][bL](e[aJ])),Gt=Wt[ab](e=>cR!==e.rank&&!Vt(e))
Kt&&Kt[2]&&Gt[cH]((e,t)=>U[bL](t[aJ])-U[bL](e[aJ]))
const Ht=Gt[ab](e=>e[bI]<=Q+3),Zt=Gt[ab](e=>e[bI]>Q+3&&e[bI]<=Q+3+3),Yt=Gt[ab](e=>e[bI]>Q+3),en=e=>bJ!==e.state,tn=Lt(Wt[ab](e=>en(e)&&(cR===e.rank||e[bI]<=Q+3)),6),nn={}
for(const e of Yt[ab](en))(nn[e[aJ]||ch]=nn[e[aJ]||ch]||[])[aQ](e)
const an=n(nn)[cH]((e,t)=>t[aa]-e[aa])[aq](0,4)[aY](e=>Lt(e,2))[aq](0,8),sn=Lt(Dt[ab](e=>e[bI]<=Q+3+3),2),on=e=>{const t=e[a2]+aX+e[bI]
if(Nt(e[a2]))return jt(e[a2],e[bI])
const n=t+(e[aJ]?bb+e[aJ]:"")
return lt>1?n+")":n+(e.state?bb+e.state:"")+"): "+e.doing+(e.ties[aa]?" Tied to "+e.ties[a$](bb)+bh:"")},rn=tn[ao](Ht[ab](e=>!tn[ac](e))[aq](0,3)),ln=g.map((e,t)=>{const n=t+1,a=rn[ab](e=>0===t?mt[b0](e[a2],et):mt.stays(e[a2],et)),s=[a[t%r(1,a[aa])],a[(t+3)%r(1,a[aa])]][ab]((e,t,n)=>e&&n[by](e)===t).map(e=>e[a2])
return{episode:n,beat:e[0],what_it_is:e[1],bring_on_stage:mt.paired(s),fight:Z(Q,n)}})
let cn,pn=null
const dn=!_t[aa]&&(st[et]||[])[0]
if(dn){let e=null
try{e=await game.files("Adventure").get(dn)}catch(t){e=null}const t=e=>e&&"object"==typeof e?c(e[a2]||e.slug||"")[ba]("-")[ab](p).map(e=>e[0].toUpperCase()+e[aq](1))[a$](bC):c(e||"")
e&&(cn=V(e)),e&&!cn[a7](e=>gt.has(e))&&(pn={name:e[aF],premise:W(e.premise,300),truth:W(e.truth,900),who_wants_what:(e.actors||[])[aq](0,6).map(e=>t(e.actor)+bE+W(e.goal,110)),beats:(e.developments||[])[aq](0,5).map(e=>"When "+W(c(e.condition||"")[aC](/[.]$/,""),110)+bE+W(e.action,130))})}const un=Wt[ab](e=>Vt(e)&&en(e)),fn=a(ot)[aY](e=>ot[e].map(F))[ab](e=>Rt(e)&&!ct[ay].has(e[a2])&&Vt(e)&&en(e)),hn=(un[aa]?Lt(un,5):Lt(fn,3))[cH]((e,t)=>t[bI]-e[bI]),mn=Lt(Wt[ab](e=>en(e)&&!hn[ac](e)&&e[bI]>Q+3+3),3)
Ge={...Kt&&{side:Kt[1],your_side_here:hn.map(on)},...mn[aa]&&{far_above_the_party:mn.map(on)},canon_storyline:pn,region:et,sea:tt,party_level:Q,shape:Mt[0]+bE+Mt[1],twist:Ft,faces:tn.map(on),opponents_within_reach:Ht[aa]?Ht[aq](0,6).map(on):["Nobody named here is within reach of a level "+Q+" character. The fights of this season are against troops under local names, led from a distance by the strong."],opponents_late_in_the_season:Zt[aq](0,4).map(on),the_strong_here:an[aa]?an.map(on):Ht[aq](0,4).map(on),could_arrive_from_the_sea:sn.map(on),troops_this_party_can_fight:ht[aq](0,6).map(e=>e[1]+aX+e[0]+")"),beats:ln},cn&&(Ge[bw]=cn)
const wn=Fe&&o[cz]?Fe[aF]:et[aC](/^At sea: /,"The sea, ")+" — Season from Day "+lt,gn=ln.map((e,t)=>({number:e[a1],title:e.beat,place:et[aC](/^At sea: /,""),cast:e[bM],opponents:/^No fight/[bL](e[cb])?[]:[(/for example ([^(]+) \(level/.exec(e[cb])||[0,""])[1][ci]()][ab](p),what_happens:e.what_it_is+bC+Mt[1],if_ignored:"The trouble grows, and it costs someone on stage.",choice:"Not written yet: make it a real choice between two things the player's character cares about.",cliffhanger:"Not written yet: end on an image or a line.",status:0===t?aM:"planned",written:!1})),yn={status:"active",scale:"major",premise:Mt[1],question:"Skeleton: "+Mt[0]+". What will the player's character do about it?",description:Mt[1],summary:"Season rolled, not yet written out.",currentSituation:"",resolution_conditions:["The finale is played."],season_power:"",season_scheme:Mt[0]+bE+Mt[1],season_twist:Ft,season_finale:"",notes:G(Ge),episodes:gn,opened_day:lt}
let _n=Fe&&o[cz]?Fe:null,bn=wn
for(let e=1;!_n&&await game.files("Arc").get(bn);)++e>9&&u("Nothing was changed. Nine seasons already carry the name "+wn+". Run Plan Season again on another day."),bn=wn+bC+e
_n?await _n[aT](yn):_n=await game.files("Arc").create({name:bn,...yn},{folder:"/Rpg-layer/Arcs"})
const{name:vn,...Sn}=ye
await x(game,{trackers:{"Quest log":{...Sn,fields:Sn[bW][ab](e=>"Finale offer"!==e[bP]).map(e=>aU===e[bP]?{...e,text:W(_n[aF],158)}:e)}}}),await ae(game,yn[aK],gn[0],gn[aa])
const kn=await $(game,!0),xn={...kn[bT]||{},Season:{arc:_n[af],name:_n[aF]}}
if(delete xn[aD],delete xn["Season order"],await kn[aT]({marks:xn}),Ve){const e=X?.scene_state
e?.[cB]?.[a7](e=>e[au](b_))&&await X[aT]({scene_state:{...e,card_marks:e[cB][ab](e=>!e[au](b_))}})}return{region:et,party_level:Q,season:_n[aF],rolled:!0,could_arrive_from_the_sea:Ge[aS],troops_this_party_can_fight:Ge[bs],...re({question:yn[aK],episodes:gn},Ge,Ot)}})})

