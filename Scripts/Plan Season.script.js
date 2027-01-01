// $craft {"referenceId":"01a214f9-c119-733c-a9bf-b361aa7abe29","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="filter",ac="number",ad="includes",af="$referenceId",ag="Episode review",ah="played",ai="Run World Update with season true.",aj="episodes",ak="Episode settlement",al="status",am="referenceId",ao="canon_storyline",ap="concat",aq="Episode asked",ar="startsWith",au="slice",av="Run Plan Season with episodes holding only episode_to_rewrite, changed as tell_them says.",aw="Episode ",ax="currentSituation",ay="written",az="opponents",aA="place",aB="unplaced",aC="replace",aD="people",aE="operationAvailability",aF="$name",aG=" and ",aH="Season finale",aI="question",aJ="playing",aK="what_happens",aL="Season replan",aM="faction",aN="unknown",aO="Valor combat",aP="Episode pace",aQ="This scene's episode check is already answered.",aR="update",aS="push",aT="trails",aU="could_arrive_from_the_sea",aV="Current season",aW=" cannot be read. Tell the world's author.",aX="join",aY="with ",aZ=" (level ",a$="flatMap",a_="fileTypeSlug",a0="dead",a1=". Run Do First for the exact update().",a2="episode",a3="some",a4="name",a5=" After Award XP: ",a6="the_strong_here",a7="title",a8="situation",a9="tell_them",ba="far_above_the_party",bb="season_power",bc="split",bd=", ",bf="No planned season is running: ",bg="pending_review",bh="primaryFaction",bi="toLowerCase",bj="bring_on_stage",bk=".",bl="Character",bm="findIndex",bo="place_changes",bp="Quest log",bq="replan",br="continues",bs=". Play the current scene.",bu="find",bv="troops_this_party_can_fight",bw="This episode",bx="At sea: ",by="story_actors",bz=" ",bA="review",bB="indexOf",bC="power",bD="if_ignored",bE="season",bF="test",bG=" of ",bH=": ",bI=" is travelling with ",bJ=" is ",bK="offstage",bL="level",bM="away or out of reach",bN="text",bO="character",bP="Skeleton:",bQ="from Day ",bR="label",bS="trackers",bT="abandon",bU="handled",bV="marks",bW="cliffhanger",bX="Question",bY="fields",bZ="ship-compartment",b$="fight",b_="minor-adventure",b0=" in one call. ",b1="finale:",b2="there",b3="rewrite",b4="outcome",b5="cast",b6="Last outcome",b7=", and ",b8="left",b9="scheme",ca="content",cb="passengers",cc="entries",cd="what_it_is",cf="missing",cg=" continues.",ch="trim",ci="opened_day",cj=". ",ck="no faction",cl="stringify",cm="places",co="uncertain",cp="size",cq="The page ",cr="Next beat",cs="here",cu="from",cv=", not at ",cw=" without ",cx="run_again",cy="next_call",cz="abandoned",cA="reroll",cB="new_arc",cC="card_marks",cD="regions",cE="next_fits",cF="finale",cG="gone",cH="crew",cI="sort",cJ="game",cK="episode ",cL="twist",cM=" or ",cN="escort",cO=" at ",cP="Deckhand",cQ="resolved",cR="incident",cS="civilian",cT="records",cU=")",cV=" first.",cW="notToday",cX=". Take ",cY="season_finale"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,s=Array.isArray,o=JSON.stringify,i=JSON.parse,r=Math.max,l=Math.floor,c=String,p=Boolean,d=e=>new Set(e),u=e=>{throw new Error(e)}
let h,f,m,w,g
const y=e=>i(/```json\s*([\s\S]*?)```/.exec(e?.[ca])?.[1]||"null"),_={what_happens:90,if_ignored:40,choice:40,cliffhanger:30},b=e=>c(e||"")[ch]()[bi](),v="Run Plan Season with new_arc true",S="Run Plan Season with no input",k=e=>e.files("Lore"),x=(e,t)=>e.currentState[aR](t),T=e=>{const t=String(e||"")[ch](),n=/#[0-9a-f]{6,}$/i[bF](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bF](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bF](t)?t[aC](/#[0-9a-f]+$/i,"")[bc]("-")[ab](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[aX](bz):e},E=(e,t)=>{const n=String(e??"")[aC](/\s+/g,bz)[ch]()
return n[aa]>t?n[au](0,t-1).trimEnd()+"…":n},$="Script Memory",P=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),C=(game,e)=>(async(game,e,t)=>{const n=await P(game,!1),a=n&&n[bV]&&n[bV][t]
return null==a?null:JSON.parse(JSON[cl](a))})(game,0,e),A=e=>cT===e.kind&&"Vessel"===e[bR]
async function I(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/.exec(String(n[ca]||"")),s=a&&JSON.parse(a[1])
if(!s?.[aT]||!s[aD])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const o=await C(game,"Where now")||{},i=e(o.wait||[])
for(const e of i)for(const t of s.needed_by?.[e]||[])i.add(t)
const r=e(),l=e()
for(const e of Object.values(o.conflicts||{})){for(const n of e[aD]||[]){const a=e.names?.[n]||t(s[aD])[bu](e=>s[aD][e][7]===n)
a&&(r.add(a),s[aT][a]||=[])}for(const t of e[cm]||[])l.add(t)}return{unplaced:r,places:l,wait:i,review:t(o[bA]||{}),local:o.local||[],uncertain:o[co]||[],passengers:o[cb]||{},instead:e(t(o.instead||{})),trails:s[aT],people:s[aD],at:o.at||{},off:e(o.off||[]),dead:o[a0]||{}}}function j(e,t,n){if(e[aB]?.has(t))return aN
const a=e[aD][t]?.[7],s=e[aT][t]||[],o=e.at[a]
if(e[cb]?.[a]?.[1]>(o?.[1]??-1))return aN
let i=o?.[0]||null
if(i?.[ar](aY)){const t=s[bu](e=>e[0]===o[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,r,l]of s)t>(o?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aN:e.off.has(l)||e.wait?.has(l)?i?.[ar](aY)&&(i=aN):r[ar](aY)||(i=r))
return i}function N(e,t,n,a){if(!a&&e[a0]?.[t])return cG
const s=j(e,t,n)
if(s?.[ar](aY)){const t=s[au](5)
return!a&&!e[a0]?.[t]&&N(e,t,n,1)||aN}return cH===s?(a||0)<2&&N(e,"Luffy",n,(a||0)+1)||null:s}function W(e,t,n,a){const s=[N(e,t,n)]
if(a<=n)return s
const o=e[aT][t]||[],i=cH===e.at[e[aD][t]?.[7]]?.[0]||o[a3](e=>cH===e[2]),r=j(e,t,n),l=r?.[ar](aY)?r[au](5):null,c=i||l?o[ap](i&&e[aT].Luffy||[],e[aT][l]||[])[cI]((e,t)=>e[1]-t[1]):o
for(const[,o]of c)if(o>n&&o<=a){const n=N(e,t,o)
s[ad](n)||s[aS](n)}return s}function O(e,t,n){if(e[cm]?.[cp])for(const[a,s]of Object[cc](t))if(e[cm].has(F(a)))for(const[t]of s)N(e,t,n)||(e[aB].add(t),e[aT][t]||=[])}const R=E
function D(e){for(const t of e.map(b)[ab](p)){const e=h.map(e=>({p:e,at:Math.min(...[b(e[0])][ap](e[2]).map(e=>{const n=t[bB](e)
return n<0?1e9:n}))}))[ab](e=>e.at<1e9)[cI]((e,t)=>e.at-t.at)[0]
if(e)return e.p}return null}const L=e=>"Script Data - People of "+e
async function M(game,e){const t=y(await k(game).get(L(e)))
return t||u(cq+L(e)+aW),t}const q=e=>({name:e[0],level:e[1],rank:e[2]||"",faction:e[3]||"",doing:e[4]||"",ties:e[5]||[],state:e[6]||"",id:e[7]||null}),F=e=>c(e||"")[bi]()[aC](/['’]/g,"")[aC](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aC](/^-+|-+$/g,""),z=(e,t,n)=>n?{slug:F(t),referenceId:n,fileTypeSlug:e}:null,U=/^(marines|world government|cipher pol|sword|world nobles|knights of god|impel down jailers|smoker's pursuit|special science group)$|\bmarine (\d+\w* )?branch$/i,X=(e,t,n)=>"The player's character is a "+e+": the opponents are "+t+"; the people in your_side_here are "+(n||"allies and superiors")+bk,B={marine:[U,X("Marine","pirates and criminals")],"cipher-pol":[U,X("Cipher Pol agent","pirates, criminals and Revolutionaries")],revolutionary:[/^revolutionary army$/i,X("Revolutionary","the World Government, Marines, corrupt rulers and slavers","comrades"),!0]},K=e=>new Error("This Arc has no saved season plan to "+e+". Play the current episode from the Episode tracker."),Q=(e,t)=>e+3+l((t-1)/2),J=(e,t)=>c(e||"")[ch]()[aa]<t,V=e=>[...d((e.actors||[]).map(e=>F(e.actor?.slug||e.actor?.[a4]||e.actor))[ab](p))]
function G(e){const t=i(o(e)),n=()=>o(t)[aa]<=9e3
!n()&&t[ao]&&(t[ao].truth=R(t[ao].truth,400))
for(const e of[ba,aU,"opponents_late_in_the_season",bv])n()||(t[e]=[])
return!n()&&t[ao]&&(t[ao]={name:t[ao][a4],premise:t[ao].premise}),n()||(t[a6]=(t[a6]||[])[au](0,4)),n()||(t.faces=(t.faces||[])[au](0,4)),o(t)}function H(e,t,n){const a=e[aj][bu](e=>e[ac]>t&&e[ay])
return{...a&&{next_draft:[a[aA],a[aK],a.choice,a[bW]][ab](Boolean)[aX](" | ")},guidance:"Run Plan Season with check. Copy arc, episode and scene_turn. Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on. Set next_fits true only if the next draft still follows."+(b$===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.[b4]?" Keep this witnessed outcome: "+n[b4]:"")+" Follow next_call."}}const Z=(e,t)=>{const n=Q(e,t),a=f[ab](e=>e[0]<=n-(t<6?1:0))[cI]((e,t)=>t[0]-e[0])[0]
return[1,2,5][ad](t)?"No fight needed.":"A fight this party can win or lose: level "+n+" or lower"+(a?", for example "+a[1]+aZ+a[0]+") under a local name":"")+bk}
function Y(e,t,n,a){t||u("Cannot revise the plan without its season notes. Check the Arc before settling.")
const s=e.map(e=>ah===e[al]?e:{number:e[ac],status:e[al],written:!1,title:"Not written yet",place:"",cast:[],opponents:[],what_happens:"",if_ignored:"",choice:"",cliffhanger:""}),o=s.map(e=>{if(ah===e[al])return{episode:e[ac],beat:e[a7]}
const o=e[ac]===s[aa]?g.at(-1):g[e[ac]-1]||g.at(-2),i=t.beats?.[e[ac]-1]?.[bj]||[]
return{episode:e[ac],beat:o[0],what_it_is:o[1],bring_on_stage:n?i[ab](t=>n(e,t)):[],fight:Z(a||t.party_level||1,e[ac])}}),{region:i,sea:r,party_level:l,side:c,shape:p,twist:d}=t
return{episodes:s,notes:G({region:i,sea:r,party_level:l,side:c,shape:p,twist:d,beats:o})}}const ee="Run Plan Season with replan true and a situation that says what happened."
async function te(game,e,t,a,o){const i=c(e[bb]||"")[ch](),r=b(T(i))
if(!i||!o&&a[aL]?.arc===e[af]&&b(T(a[aL][bC]||""))===r)return""
const l=e=>h(e[aF])||[a0,"captured","neutralized"][ad](e[aE]),p=(e,t)=>o?b(e):(t?e+", leader of the "+i+",":i)+" is out of the story. "+ee,d=a.Takedowns||{},u=e[ci]||0,h=e=>{const a=b(T(e))
return(t&&t.advancement_history||[])[a3](e=>e&&"xp"===e.kind&&(e.day||0)>=u&&/^Defeated /[bF](e[bR]||"")&&e[bR][au](9)[bc](bd)[ap](n(d[e.transaction_key]||{}).flat())[a3](e=>b(T(e))===a))}
for(const e of[bl,"NPC"])try{const n=await game.files(e).get(i)
if(n&&b(n[aF])===r)return n.$id!==t?.$id&&l(n)?p(n[aF]):""}catch(e){}let f=!1
try{const n=await game.files("Faction").get(i)
f=!!n
const a=n?.boss
if(a?.[am]&&[bO,"npc"][ad](a[a_])){const n="npc"===a[a_]?"NPC":bl,o=await game.files(n).get(a)
if(!o?.[aF]||o.$id===t?.$id)return""
const i=o[aF],r=b(T(o.$slug||"")),d=b(i),u=e=>{if(e?.[am])return e[am]===o[af]
const t="string"==typeof e?e:e&&(e.slug||e[a4])||"",n=c(t)[ch]()[bc]("/").pop()[bc]("#")[0]
return!!n&&(b(T(n))===d||!!r&&b(T(n))===r)}
if(!(e.characters||[])[a3](u)&&!(e[aj]||[])[a3](e=>[e[b5],e[az]][a3](e=>s(e)&&e[a3](u))))return""
if(l(o))return p(i,!0)}}catch(e){}return!f&&h(i)?p(i,!1):""}const ne=(e,t)=>{const n=e[bm](e=>ah!==e[al])
return n>=0&&(n<e[aa]-1||!t)}
async function ae(game,e,t,n,a,s){const o=function(e,t,n,a){const s=aw+t[ac]+bG+n
return t[ay]?[[bX,R(e,158)],[bw,R(s+bd+t[a7]+(t[aA]?" ("+t[aA]+cU:"")+", draft: "+t[aK],158)],["Cast",R((t[b5]||[])[aX](bd),158)],["Opponents",R((t[az]||[])[aX](bd)||"Nobody to fight in this episode.",158)],["If the player does nothing",R(t[bD],158)],[cr,R("The choice: "+String(t.choice||"")[aC](/^The choice:\s*/i,""),158)],["A sign to show",R("Possible ending: "+t[bW],158)],...a?[[b6,R(a,158)]]:[]]:[[bX,R(e,158)],[bw,s+", Not written yet."],[cr,"Not written yet. Run Plan Season with no input before play."],...a?[[b6,R(a,158)]]:[]]}(e,t,n,a?"":s)[ap](a?[["Rewrite first",aw+t[ac]+" needs a change before play. "+S+cV]]:[])
await x(game,{trackers:{Episode:{hidden:!0,lasts:cJ,fields:o.map(([e,t])=>({kind:bN,label:e,text:t}))}}})}const se=e=>e[ab](e=>e[ay]).map(e=>e[aA])[ab]((e,t,n)=>e&&n[bm](t=>b(t)===b(e))===t),oe=e=>1===e[aa]?cK+e[0]:"episodes "+(e.at(-1)-e[0]===e[aa]-1?e[0]+" to ":e[au](0,-1)[aX](bd)+aG)+e.at(-1),ie="episodes: list with number, title, place (existing), cast (2-6 exact names), opponents (within reach or []), what_happens (who does what/why, naming cast, built on a One Piece feat, gag, vow, reveal or wonder), if_ignored, choice, cliffhanger. write_these gives beat, cast and fight."
function re(e,t,n){const{homeOf:a,partyNow:s,regions:o,presence:i}=n,r=e=>e?.[a$](e=>{const[a,s]=c(e)[bc](aZ)
return n[a0].has(b(a))||s&&(!i[b2](a,n[cs]||t.region)||!n.verified(a))?[]:[s&&(n.refresh(a)||i.today>1)?n[bR](a,parseInt(s,10),e):e]}),l={...n.live,...e[ax]&&{last_outcome:e[ax]}},u=e[aj],h=u[ab](e=>!e[ay]&&ah!==e[al]),f=u[aa]-h[aa],m=e[aI]?.[ar](bP)
if(!m&&!h[aa])return{...l,done:!0,tell_them:"The season is fully written: "+u[aa]+" episodes. If the current draft no longer fits the last outcome and scene, run Plan Season with replan true.",next_call:null}
const w=h[au](0,4),g=w.map(e=>e[ac]),y=u[ab](e=>e[ay])[a$](e=>e[b5]||[]),_=e=>t=>(e=>!n[a0].has(b(e))&&b(e)!==b(n.pc?.[aF]))(t)&&n.verified(t)&&!i[aB](t)&&!le(t,e,a,s,n.movedTo),v=u[bu](e=>ah!==e[al])?.[ac]||1,S=(e,t)=>n=>_(e)(n)&&(t===v?i[b2](n,e):i.stays(n,e)),k=e=>(o[e]||[]).map(e=>e[0])[ab](_(e)),x=(t.faces||[])[ap](t.opponents_within_reach||[],t[a6]||[]).map(e=>c(e)[bc](aZ)[0])[ap](n[cs]?k(n[cs]):[])[ab]((e,t,a)=>e&&!/^Nobody named/[bF](e)&&a[bB](e)===t&&!y[ad](e)&&_(n[cs])(e)&&i[b2](e,n[cs]))[au](0,6),E=w.map(e=>{const a=t.beats?.[e[ac]-1]||{},r=n[cs]||D([T(e[aA])])?.[0],l=(a[bj]||e[b5]||[])[ab](S(r,e[ac])),c=k(r)[ab](S(r,e[ac])),d=c[ab](e=>!y[ad](e))[ap](c,s.map(e=>n.known[e]?.[a4])[ab](p)[ap]((o[bx+t.sea]||[]).map(e=>e[0]))[ab](S(r,e[ac])))
for(const e of d){if(l[aa]>=2)break
l[ad](e)||l[aS](e)}return{number:e[ac],beat:a.beat||e[a7],what_it_is:a[cd]||"",...r&&{place:r},bring_on_stage:i.paired(l),fight:a[b$]||""}}),$=!n.live[bo]&&n[cs]?k(n[cs]).map(e=>i.daysLine(e,n[cs]))[ab](p):[],P={...l,...n[aA]&&{current_place:n[aA]},present:r(n.present),...t.side&&{side:t.side,your_side_here:r(t.your_side_here)},...t[ba]&&{far_above_the_party:r(t[ba])},write_these:E,not_seen_yet:x,...$[aa]&&{comes_and_goes:$[au](0,6)}},C=se(u),A=d(y.map(b))[cp],I=C[aa]&&C[aa]<3,j=" The season needs 3 or more places and 6 or more existing people across its episodes"+(I?": use a place other than "+C[aX](aG)+" in these":"")+(A&&A<6?(I?b7:bH)+"bring on "+(6-A)+" more people":"")+bk
if(m){const e=t[ao],a=d([...n[a0]].map(F)),s=n.live[bo]||t[by]?.[a3](e=>a.has(e)||n.changed.has(e))||e?.who_wants_what?.[a3](e=>n[a0].has(b(e[bc](":")[0])))?null:e
return{...P,canon_storyline:s||null,the_strong_here:r(t[a6]),faces:r(t.faces),shape:t.shape,twist_rolled:t[cL],tell_them:"Write the season and "+oe(g)+b0+(t.side?t.side+bz:"")+(s?"This place has a canon storyline, "+s[a4]+" (canon_storyline): build the season on it. ":"")+"Shape: "+t.shape+" season: title, question, power ("+(n.live[bo]?"confirmed person/faction":"from the_strong_here")+", exact name), scheme (step by step if unstopped), twist (named people: "+t[cL]+"), finale (climax and two endings). "+ie+j+" Use research() on the power first. The plan stays with you: your reply to the player is the story alone.",next_call:"Run Plan Season once with "+oe(g)+". Nest title, question, power, scheme, twist and finale inside season."}}return((e,t)=>{const n=e[ab](e=>!1===e?.[ay]&&ah!==e[al])
return n[0]?.[ac]<=t+2?n:[]})(u,v)[0]?{...P,tell_them:f+bG+u[aa]+" episodes are written. Write "+oe(g)+b0+ie+j+" Start from last_outcome and current scene; keep choices open, revise season if needed."+(x[aa]?" Not seen yet this season: "+x[aX](bd)+bk:""),next_call:"Run Plan Season with episodes ("+oe(g)+")."}:{...l,tell_them:"Enough episodes are written. Go on with the story.",next_call:null}}const le=(e,t,n,a,s)=>{if(a[ad](b(e)))return!1
const o=s&&s[b(e)]
if(o)return!!t&&!o[ad](t)
const i=n[b(e)]
return!(!t||!i||i===t||/^At sea/[bF](i))}
function ce(e,s,o,i,r,l){const c={},p={},u=i-o+1
for(const[e,n]of t(s))for(const t of n)c[t[0]]=e
for(const t of[...a(e[aT]),...a(e[a0]||{})])p[b(t)]=t
e[a0]&&(r=r[ab](t=>!e[a0][p[t]]&&(!e[aB]?.has(p[t])||l?.[ad](t))))
const h=(t,n)=>{const a=N(e,t,n)
return null===a?c[t]||(e[aD][t]||[])[9]||null:a},f=(e,t)=>t&&!r[ad](b(e))&&p[b(e)]||null,m=(e,t)=>{const n=[]
for(let a=o;a<=i;a++)h(e,a)===t&&n[aS](a)
return n},w=(e,t)=>{const n=f(e,t),a=n?m(n,t):[]
if(!n||!a[aa]||a[aa]===u)return null
const s=[]
for(const e of a){const t=s[s[aa]-1]
t&&t.to===e-1?t.to=e:s[aS]({from:e,to:e})}return s.map(e=>({from:e[cu],to:e.to===i?0:e.to}))},g=(e,t)=>{const n=w(e,t)
if(!n)return null
const a=1===n[aa]
return[n.map(e=>{const t=e[cu]>o
return t&&e.to?(e.to===e[cu]?"on Day "+e[cu]:bQ+e[cu]+" to Day "+e.to)+(a?" only":""):t?bQ+e[cu]:"until Day "+e.to})[aX](aG),"cast "+e+" only in an episode played "+n.map(e=>{const t=e[cu]>o
return t&&!e.to?bQ+e[cu]+" on":t?"on "+(e.to===e[cu]?"Day "+e[cu]:"Days "+e[cu]+" to "+e.to):"by Day "+e.to})[aX](cM)+bk]},y={}
for(const t of a(e[aT])){if((l||r)[ad](b(t))||e[a0]?.[t])continue
const n=j(e,t,o)
n?.[ar](aY)&&!e[a0]?.[n[au](5)]&&aN!==h(t,o)&&(y[b(t)]={n:t,escort:n[au](5)})}return{today:o,travel:y,unplaced:e=>{const t=p[b(e)]
return t&&!(l||r)[ad](b(t))&&aN===h(t,o)?t+" is at an unconfirmed location":null},paired:e=>[...d(e[a$](e=>{const t=y[b(e)]?.[cN]
return t&&!(l||r)[ad](b(t))?[e,t]:[e]}))],passage:(t,n,a,s)=>{const o=y[b(t)]
return!o||a[ad](b(o[cN]))||(l||r)[ad](b(o[cN]))||s&&n&&m(o.n,n)[a3](t=>!j(e,o.n,t)?.[ar](aY))?null:o.n+bI+o[cN]},possible:(e,t)=>{const n=f(e,t)
return!n||m(n,t)[aa]>0},namedIn:e=>n(p)[ab](t=>!r[ad](b(t))&&pe(e,t)),there:(e,t)=>{const n=f(e,t)
return!n||h(n,o)===t},stays:(e,t)=>{const n=f(e,t)
return!n||m(n,t)[aa]===u},daysLine:(e,t)=>{const n=g(e,t)
return n&&e+" is at "+t+bz+n[0]+" (canon calendar). "+n[1][aC](/^c/,"C")},castWhen:(e,t)=>{const n=g(e,t)
return n?n[1][aC](/^c/,"C"):""},notToday:(t,n)=>{if(e[a0]?.[p[b(t)]])return t+ye
const a=f(t,n)
if(!a||h(a,o)===n)return null
const s=(w(t,n)||[])[0]
return s&&s[cu]>o?t+" reaches "+n+" on Day "+s[cu]:t+bJ+(e=>{const t=h(p[b(e)],o)
return cG===t?"gone from the story":aN===t?"at an unconfirmed location":t?_e(t):"away"})(t)+cv+n}}}const pe=(e,t)=>c(e||"")[bc](t)[a3]((e,n,a)=>n&&(/\p{Lo}/u[bF](t)||!/\p{L}$/u[bF](a[n-1])&&!/^\p{L}/u[bF](e))),de=(e,t,n,a)=>{const s=(e[aD].Luffy||[])[7]
if(!s||!n||!t[ad]("luffy"))return e
const o=r(-1,null==(e.at[s]||[])[1]?-1:e.at[s][1],...(e[aT].Luffy||[])[ab](e=>e[1]<=a).map(e=>e[0]))
return{...e,at:{...e.at,[s]:[n,o]}}},ue=a(_),he=["number","title","place","cast","opponents",...ue],fe=e=>/^No fight/[bF](e)?[]:[(/for example ([^(]+) \(level/.exec(e)||[0,""])[1][ch]()][ab](p),me=(t,n)=>{const a=n?.beats?.[t[ac]-1]?.[bK]
return{...e(he[ab](e=>null!=t[e]).map(e=>[e,t[e]])),...a&&{offstage:a}}},we=e=>(e[b5]||[])[au](0,6)[ap]((e[az]||[])[au](0,4)).map(e=>b(T(e))),ge=(e,t)=>(t||[])[ab](t=>!we(e)[ad](b(t))&&ue[a3](n=>pe(e[n],t))),ye=" is gone from the story",_e=e=>/^At sea: /[bF](e)?e[aC](/^At sea: /,"at sea in the "):"at "+e,be=(e,t)=>e[b(t)]?.id||b(t)
function ve(e,t,n){const{known:a,pc:s,P:o,troopsNow:i,homeOf:r,partyNow:l,presence:u}=n,h=[],m=(t,n)=>E(e[t],n)
J(e[a7],3)&&h[aS]("no title."),!J(e[aA],3)||aJ===t[al]&&t[ay]&&!t[aA]||h[aS]("no place.")
const w=e[b5][au](0,6).map(e=>E(e,80)),g=d(),y=w[ab](e=>a[b(e)]),v=w[ab](e=>!a[b(e)]),S=(e[az]||[])[au](0,4).map(e=>E(e,80))[ab](p),k=aJ!==t[al],x=we(e),$=ge(e,e[bK])
for(const e of d(w[ap](S)))n[a0].has(b(T(e)))&&h[aS](T(e)+ye+". Remove them from the cast and opponents."),n.away(e,k)&&h[aS](e+" is away. Choose someone present.")
for(const e of y){const t=be(a,e)
g.has(t)&&h[aS](e+" appears twice. Replace the duplicate."),g.add(t)}(e[b5][aa]>6||g[cp]<2||v[aa])&&h[aS]("Cast 2 to 6 people by exact name"+(v[aa]?" (not found: "+v[aX](bd)+cU:"")+bk)
const P=D([T(m(aA,80))])?.[0],C=[...d(y[ap](S[ab](e=>a[b(e)])))],A=C[ab](e=>(k||!n.sceneNow[ad](b(e)))&&le(e,P,r,l,n.movedTo))
A[aa]&&h[aS](A.map(e=>((e,t,n)=>{const a=(n||{})[b(e)],s=(a||[])[ab](e=>cG!==e)
return a?e+(s[aa]?bJ+s.map(_e)[aX](" / ")+" during this season (canon calendar)":ye):e+" lives in "+t[b(e)]})(e,r,n.movedTo))[aX](bd)+", not "+P+": cast people of "+P+", the party or people at sea.")
const I=[]
if(P)for(const e of C)if(!A[ad](e))if(aJ===t[al]){const n=u[cW](e,P)
n&&h[aS](n+" (canon calendar); today is Day "+u.today+cX+e+" out of episode "+t[ac]+bk+(u.castWhen(e,P)?bz+u.castWhen(e,P):""))}else u.stays(e,P)||I[aS](u.daysLine(e,P)||e+" is not at "+P+" every day of the season (canon calendar).")
const j=d(x.map(u[aB])[ab](p)),N=e=>u.passage(e,P,x,k),W=d(C.map(N)[ab](p))
for(const t of ue){const n=u.namedIn(e[t])[ab](e=>{if(s&&b(e)===b(s[aF])||$[ad](e))return!1
const t=u[aB](e)
if(t)return j.add(t),!1
const n=N(e)
return n?(W.add(n),!1):k?!u.possible(e,P):u[cW](e,P)})
n[aa]&&h[aS](t+" names "+n[aX](aG)+(P?cv+P+(k?" during the season":" today"):", gone from the story")+": write "+t+cw+n[aX](aG)+". For a purely historical reference, list the name in offstage.")}j[cp]&&h[aS]([...j][aX](cj)+". Keep them off stage until a scene, the party or a confirmed arrival places them. List historical references in offstage."),W[cp]&&h[aS]([...W][aX](cj)+". Keep them together in the cast, remove the passenger or list a purely historical reference in offstage.")
for(const t of ue[ap](a7))/^\s*not written yet/i[bF](c(e[t]||""))&&h[aS](t+' still holds the placeholder "Not written yet": replace it with your own '+t+bk)
for(const t of ue)J(e[t],_[t])&&h[aS](t+" is too thin ("+_[t]+" characters or more).")
J(e[aK],_[aK])||!y[aa]||y[a3](t=>b(e[aK])[ad](b(t)[bc](bz)[0]))||h[aS]("what_happens names none of its cast: say who does what."),ue[ap](a7)[a3](t=>/\b(invent(ed|s)?|made[- ]up|new (npc|character|person))\b/i[bF](c(e[t]||"")))&&h[aS]("plan no new people: name existing people, or a troop for nameless ones ("+(i[0]?.[1]||"Hired Thug")+").")
const O=Q(o,t[ac])
for(const s of S){const o=a[b(s)],r=o?.[bL]||f[bu](e=>b(e[1])===b(s))?.[0],l=n.down[b(s)]
!l||!k&&t[az]?.[ad](s)||c(e[aK])[bc](o[a4])[aX]("@")[bc](/[.!?]/)[a3](e=>e[ad]("@")&&/\b(recover|escap|free|return)/i[bF](e))||h[aS](o[a4]+bJ+l+(cf===l?". Name an opponent who has a sheet.":". Choose an opponent who is standing, or write in what_happens how "+o[a4]+" recovers, escapes or is freed.")),null==r?h[aS](o?s+" has no verified level here. Choose a listed opponent or an offered troop.":"opponent "+s+" is neither an existing person nor a troop you were offered."):r>O&&h[aS](s+" is level "+r+", and this episode allows level "+O+" or lower. Keep "+s+" as the power behind it, seen and feared, and field "+(i[0]?.[1]||"a generic troop")+" under a local name.")}return{done:{...t,title:m(a7,80),place:T(m(aA,80)),cast:w,opponents:S,what_happens:m(aK,600),if_ignored:m(bD,300),choice:m("choice",300),cliffhanger:m(bW,300),written:!0},bad:h,notes:I,refs:$}}const Se=e=>e&&e.$slug&&e[af]?e.$slug+"#"+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[aa];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[aa]>>2]|=128<<t[aa]%4*8,a[16*n-2]=8*t[aa]
const s=[],o=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,r=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[aa];e+=16){let t=i,n=r,p=l,d=c
for(let i=0;i<64;i++){const r=i>>4,l=0===r?i:1===r?(5*i+1)%16:2===r?(3*i+5)%16:7*i%16,c=d,u=o[4*r+i%4],h=t+(0===r?n&p|~n&d:1===r?n&d|p&~d:2===r?n^p^d:p^(n|~d))+s[i]+a[e+l]|0
d=p,p=n,n=n+(h<<u|h>>>32-u)|0,t=c}i=i+t|0,r=r+n|0,l=l+p|0,c=c+d|0}return[i,r,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aX](""))[aX]("")}(e[af])[au](0,8):null,ke={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Plan a season for any place/level. Open with new_arc true, resume with no input, send season/episodes, or check at scene close.",beforeNarrationTrigger:"Episode's Question is No season planned or starts with Skeleton, Plan Season asked for episodes, or the episode ended.",visibility:"gm",input:{new_arc:{type:"boolean",optional:true,description:"Open first/next season."},region:{type:"string",optional:true,description:"Island/country if scene gives none."},reroll:{type:"boolean",optional:true,description:"Reroll unwritten season."},season:{type:"object",optional:true,description:"Season plan.",properties:{title:{type:"string"},question:{type:"string"},power:{type:"string",description:"Exact person/faction name."},scheme:{type:"string"},twist:{type:"string"},finale:{type:"string"}}},episodes:{type:"array",optional:true,description:"Up to 4 episodes.",items:{type:"object",properties:{number:{type:"integer",optional:true,minimum:1,maximum:10},title:{type:"string"},place:{type:"string"},cast:{type:"array",items:{type:"string"},description:"2-6 exact names."},opponents:{type:"array",optional:true,items:{type:"string"}},offstage:{type:"array",optional:true,items:{type:"string"},description:"Afar/historical names only."},what_happens:{type:"string"},if_ignored:{type:"string"},choice:{type:"string"},cliffhanger:{type:"string"},beat:{type:"string",optional:true,description:"Leave out."}}}},check:{type:"object",optional:true,description:"Scene outcome for current episode.",properties:{arc:{type:"string",description:"Copy from episode_check."},episode:{type:"integer",minimum:1},scene_turn:{type:"integer",description:"Copy scene_turn from episode_check."},status:{type:"string",enum:["continues","played","left"],description:"Played once the episode's choice is made, by words or by force. Continues while that choice waits. Left on moving on."},next_fits:{type:"boolean",optional:true,description:"True if drafts still fit outcome and location. False on continues rewrites this episode once, then settles it."},outcome:{type:"string",description:"One sentence of what happened."}}},review:{type:"boolean",optional:true,description:"Open episode check."},advance:{type:"boolean",optional:true,description:"Legacy check."},finish:{type:"boolean",optional:true,description:"Legacy close."},late:{type:"boolean",optional:true,description:"Legacy flag."},situation:{type:"string",optional:true,description:"With replan/abandon: current situation."},replan:{type:"boolean",optional:true,description:"Rewrite current/later episodes."},abandon:{type:"boolean",optional:true,description:"Close active season early (no finale XP)."}},run:async(o,{game})=>async function(game,e,t,n){const a=await n()
if(a[cx]||a.done&&a.update_key||Object.values(t||0)[a3](e=>null!=e))return a
const s=JSON[cl](a)
let o=0
for(let e=0;e<s[aa];e++)o=31*o+s.charCodeAt(e)|0
const i=s[aa]+bk+o,r=game.currentTurn,l=await P(game,!0),c=l[bV]?.["Bare runs"],p=c?.t===r?c.s:{},d=p[e]===i,u=a[cy],h=!u||RegExp("run"+e,"i")[bF](u[aC](/\W/g,"")),f=h?"Nothing more. Write the story.":"Same answer. "+u
if(p[e]===i+"!")throw new Error(f)
return await l[aR]({marks:{...l[bV],"Bare runs":{t:r,s:{...p,[e]:i+(d?"!":"")}}}}),d?{...a,tell_them:f,next_call:h?null:u}:a}(game,"planSeason",o,async()=>{const _=Date.now(),$=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[aA]?.file?.[am]&&(await C(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,$))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await async function(game){const e="Script Data - Season Tables",t=e=>"string"==typeof e&&""!==e[ch](),n=e=>s(e)&&2===e[aa]&&e.every(t),a=(e,t)=>s(e)&&e[aa]>0&&e.every(t)
let o=null
try{o=y(await k(game).get(e))}catch(e){o=null}o&&a(o.PLACES,e=>s(e)&&t(e[0])&&t(e[1])&&s(e[2])&&e[2].every(t))&&a(o.TROOPS,e=>s(e)&&Number.isInteger(e[0])&&t(e[1])&&t(e[2]))&&a(o.SHAPES,n)&&a(o.TWISTS,t)&&a(o.BEATS,n)||u(cq+e+aW),({PLACES:h,TROOPS:f,SHAPES:m,TWISTS:w,BEATS:g}=o)}(game)
const N=await async function(game,e){const t=e[aD][bu](e=>e.isPlayer),n=ke[t?.file?.[am]]
if(!n||e.travel||e[bS][a3](e=>aO===e[a4]))return null
const[a,s,o,i="Location"]=n,r=(t,n)=>e[bS][bu](e=>e[a4]===t)?.[bY][bu](e=>e[bR]===n),l="Set the opening in "+a+cO+s+" with "+o+a1,c=r("Do first","Now")?.[bN],p="Place "+t[a4]+cO+s+" in "+a+a1,d=c===l||c===p,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[aA]?.file?.[am]
if(!d&&(game.currentTurn>1||!r(bp,"Main quest")?.items?.[a3](e=>"Decide what to do about the trouble in front of you."===e[bN]&&(!e.state||"open"===e.state))))return null
if("Not set"!==r(bp,aV)?.[bN]||"No season planned."!==r("Episode",bX)?.[bN]||"Not established"!==r("Next canon event","Event")?.[bN])return null
const h=await game.files(i).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const f=e[aA]?.file?.[am]!==h[af]
if(f&&!u)return null
const m=e[aD][bu](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e.file?.[am]),w=cP===o?null:await game.files("Character").get(o)
if(!w&&cP!==o)return{tell_them:"Find the original Character file for "+o+" before opening at "+a+bk}
const g=e[aD][a3](e=>w?e.file?.[am]===w[af]:e[a4]===o),y=!f&&!m&&g
if(y&&(t.area===s||c===p||!t.area&&!e.map&&d))return null
const _=[],b=(e,t,n)=>_[aS]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aD,m[a4]),f&&b("set",aA,Se(h)),!f&&g||b("add",aD,{...w?{id:Se(w)}:{name:o,what:"A deckhand on a moored pirate launch"},position:s,how:cs,side:"Rika"===o?"ally":"neutral"}),(f||t.area!==s)&&b("set","people["+t[a4]+"].position",s)
const v=y?p:l
return c!==v&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:cJ,fields:[{kind:bN,label:"Now",text:v}]}}}),{tell_them:"Open in "+a+cO+s+" with "+o+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[cl]({edits:_})+cU}}(game,$)
if(N)return N
const X=await game.playerCharacter(),Q=X?.[bL]||1,ie=$[bS]||[],he=e=>ie[bu](t=>t[a4]===e),_e=he(bp),xe=(he("Party")?.[bY]?.[bu](e=>cT===e.kind)?.[cc]||[]).map(({ref:e})=>({name:e?.[a4],file:e})),Te=xe.map(e=>b(e[a4])),Ee=(e=>new Set((e[bS]?.[bu](e=>"Split Party"===e[a4])?.[bY]||[])[a$](e=>e[cc]||[])[ab](e=>!e[bY]?.[a3](e=>"Whereabouts & Task"===e[bR]&&/^with the party/i[bF](e[bN]||""))).map(e=>String(e.ref?.[a4]||"")[bi]())))($),$e=Te[ab](e=>!Ee.has(e)),Pe=$[aD][ab](e=>e.isPlayer||e.of||e.what||[bO,"npc"][ad](e.file?.[a_])),Ce=Pe.map(e=>e[a4]),Ae=Ce.map(b),Ie=$e[ap](Ae),je=D([$[aA]?.[a4],$[aA]?.within]),Ne=(await P(game,!1)||{})[bV]||{},We=Ne.Season||Ne[aH],Oe=(e,t)=>((game,e,t)=>async function(game,e,t,n){const a=await P(game,!0),s={...a&&a[bV]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aR]({[e]:s})}(game,bV,e,t))(game,e,t),Re=(e=>{const t=e&&e.time
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i.exec(String(t&&(t[bR]||t)||""))||[0,1])[1])})($),De=We?.[a4]||(Me=_e,c(Me?.[bY]?.[bu](e=>aV===e[bR])?.[bN]||"")[ch]()),Le=[De][ap]([...De.matchAll(/\s+[—–|;,&-]\s+|\n/g)].map(e=>De[au](0,e.index)).reverse()).map(e=>e[ch]())[ab](e=>e&&!/^not set$/i[bF](e))
var Me
let qe=We?await async function(game,e){const t=e&&e.Season,n=([][bu](e=>bp===e[a4])||{})[bY]||[],a=t&&t[a4]?t[a4]:String((n[bu](e=>aV===e[bR])||{})[bN]||"")[ch]()
return!a||/^not set$/i[bF](a)?null:game.files("Arc").get(a)}(game,{Season:We}):null
for(const e of We?[]:Le[au](0,4))if(qe=await game.files("Arc").get(e),qe)break
const Fe="active"===qe?.[al]&&qe[aj]?.[aa]?qe:null,ze=Fe?.[af],Ue=Fe?.[aF],Xe=Fe&&Ne[ak]?.arc===ze?Ne[ak]:null,Be=()=>te(game,Fe,X,Ne),Ke=!qe,Qe=qe&&b(qe[aF])===b(De),Je=Qe&&[cQ,cz][ad](qe[al])
null==o[a8]||(o[bq]||o[bT])&&E(o[a8],400)||u("Give a played situation with replan or abandon true.")
const Ve=o[bE]||o[aj]||o[cA]||o.advance
if((o[bq]||o[bT])&&(Ve||o[bA]||o.finish||o[cB]||o[bq]&&o[bT])&&u("Send replan or abandon alone with optional situation."),o.check){if((Ve||o.finish||o[cB]||o[bq]||o[bT])&&u("Send check alone; review current episode before changing the plan."),!Qe||b(o.check.arc)!==b(qe[aF]))return{tell_them:"Check is for another Arc. Copy arc from Do First's episode_check."}
if(Je)return{tell_them:"That Arc has already closed."}}const Ge=(o.finish||o[cB])&&Ne[aH]||null
if(o.finish){const e=qe?.[aj]?.at(-1)
if(Qe&&e?.[ay]&&!qe[aj][a3](e=>ah!==e[al])||u("Finish playing the named season's finale before closing it."),Je&&Ge?.arc!==qe[af])return{tell_them:"The season is already closed.",next_call:v+bk}
const t=Ge?.arc===qe[af]?Ge:{arc:qe[af],name:qe[aF],episode:e[ac]||qe[aj][aa],unit:e[az]?.[aa]&&!o.late?b_:cR},n=[],a=()=>({tell_them:n[aX](bz),run_again:ai})
if(!t.closed){const s=F(qe[aF])
for(let e=t;;){const t=await scripts.awardXP(e.episodePaid?{unit:"arc",label:qe[aF]}:{unit:e.unit,label:aw+e[a2],transaction_key:s+"-ep-"+e[a2]})
if(n[aS](t[a9]),t[cx])return a()
if(e.episodePaid)break
if(e={...e,episodePaid:!0},await Oe(aH,e),Date.now()-_>1200)return a()}Je||await qe[aR]({status:cQ,resolved_day:Re,summary:"Finale played: "+e[a7]+".\n"+R(qe[ax],300)}),await Oe(aH,{...t,episodePaid:!0,closed:!0})}return null!=t.offered?{tell_them:"The season is closed and the World Update choice has been offered."}:{tell_them:n[ap](qe[aF]+" is closed.")[aX](bz),next_call:ai}}if(o[cB]){if(Ge){const e=(X?.scene_state?.[cC]||[])[ad](b1+Ge.update_key+":no")
null!=Ge.offered&&(e||Ge.done)||u("Open the next season after the finale's World Update choice. Follow Do First.")}(Ve||o[bA]||o.late||o[bq]||o[bT])&&u("Open a new Arc in its own call with new_arc true. For the current Arc, repeat your call without new_arc."),Ke||Je||(Fe&&u("New Arc refused. Keep the current episode. "+S+" to resume planning."),u("New Arc refused: "+qe[aF]+bJ+qe[al]+bs))}else Fe||(Ke&&u("No planned season is running. "+v+" to open the first Arc. Follow its next_call."),Je&&u(bf+qe[aF]+" has closed. "+v+bk),u(bf+qe[aF]+bJ+qe[al]+bs))
let He=null
if(Fe?.notes)try{He=i(Fe.notes)}catch(e){He=null}if(o[bT]){he(aO)&&u("Finish the fight before closing the season.")
const e=E(o[a8],400)||Fe[ax]||"",t=Fe[aj][ab](e=>ah===e[al])[aa]
await Fe[aR]({status:cz,resolved_day:Re,currentSituation:e,summary:"Closed early after episode "+t+bG+Fe[aj][aa]+bk+(e?"\n"+R(e,260):"")})
const n=await P(game,!0),a={...n[bV]||{}}
for(const e of[ak,ag,aP,aL])delete a[e]
return await n[aR]({marks:a}),await x(game,{trackers:{Episode:{hidden:!0,lasts:cJ,fields:[{kind:bN,label:bw,text:"Closed early. "+v+bk}]}}}),{season:Ue,abandoned:!0,tell_them:Ue+" closed early (no finale XP). "+v+bk,next_call:v+bk}}o[bq]&&he(aO)&&u("Finish the fight before replanning.")
const Ze=!Fe||he(aO)||Object.values(o)[a3](Boolean)||Xe?.[b3]?null:Ne[ag]
if(o.check||o[bA]||o.advance||Ze&&!Ze[bU]&&Ze.arc===Ue&&Fe[aj][a3](e=>e[ac]===Ze[a2]&&e[ay]&&ah!==e[al])){he(aO)&&u("A fight is still open. If no foe stands, run Fight with {} and follow its next_call: a new episode_check comes. If foes still fight, play on; the check waits.")
const e=Fe[aj],t=e[bm](e=>ah!==e[al]),s=o.check,i=game.currentTurn||0,r=Xe||{},l=r.calls||{},c=r[b3],h=(e,t=r.redo||null)=>Oe(ak,{arc:ze,calls:l,rewrite:e||null,redo:t}),f=async(e,t,s)=>{const o=Ie[ap](b(Fe[bb])),i=(e,t,n)=>n[bB](e)===t,r=e=>!Ae[ad](b(e))&&(Ee.has(b(e))||Te[ad](b(e))),l=e[b5]||[],c=e[az]||[],u=(t?s?s.out:[]:l[ap](c))[ab]((e,t,n)=>i(e,t,n)&&r(e)),h=Re,[f,m]=D([T(e[aA])])||[],w=je?.[0],g=de(await I(game),Ie,w,h),y=m&&g[cm][cp]?await M(game,m):null
y&&O(g,y[cD],h)
const _=ce(g,{},h,h+8,o,Ie),v=we(e),k=ge(e,He?.beats?.[e[ac]-1]?.[bK]),x=e=>_[aB](e)||_.passage(e,f,v,!1),E=e=>x(e)||_[cW](e,f),$=d(a(g[a0]).map(b)),P=l[ap](c[ab](e=>!t||$.has(b(e))||x(e)))[ab]((e,t,n)=>i(e,t,n)&&!u[ad](e)),C=P[ab](E),A=ue[a$](t=>_.namedIn(e[t]))[ab](e=>!k[ad](e)&&(!t||$.has(b(e))||x(e))),j=[...d(A[ap](s?.out||[]))][ab](e=>!P[ap](u)[a3](t=>b(t)===b(e))&&E(e)),N=u[ap](C,j),W=C[ap](j).map(E)
if(!N[aa])return null
const R=[u[aa]?u[aX](aG)+(u[aa]>1?" are":" is")+" not with the party":"",W[aa]?W[aX](aG)+" (today is Day "+h+cU:""][ab](p)[aX](b7),L=d(a(g[aD]).map(b))
let q=[]
if(m)try{const e=y||await M(game,m)
for(const t of n(e[cD]))for(const e of t)L.add(b(e[0]))
q=(e[cD][f]||[]).map(e=>e[0])}catch(e){if(e&&e.code)throw e}const F=e=>e&&L.has(b(e))&&!(X&&b(e)===b(X[aF]))&&!N[a3](t=>b(t)===b(e))&&!E(e)
let z=l[ap](Ce)[ab](F)
z[aa]<2&&(z=z[ap](q[ab](F))),z=z[ab]((e,t,n)=>n[bm](t=>b(t)===b(e))===t)[au](0,6)
const U=" Cast needs 2 or more people."+(z[aa]?" These can stay: "+z[aX](bd)+bk:""),B=e[ay]?" Rewrite episode "+e[ac]+bH+R+cX+N[aX](aG)+" out of its cast, opponents, what_happens, if_ignored, choice and cliffhanger."+U+" Then run Plan Season with episodes holding only episode_to_rewrite.":" Episode "+e[ac]+" is not written yet: "+R+cj+S+". Then send episode "+e[ac]+" in episodes without "+N[aX](aG)+bk+U,K=N[ab](e=>x(e)&&!r(e))
return{n:e[ac],text:B,out:N,...K[aa]&&{passengers:K}}},m=av,w=e=>({episode_to_rewrite:me(e,He)})
if(s&&e[a3](e=>e[ac]===s[a2]&&ah===e[al])){const t=c&&e[bu](e=>e[ac]===c.n&&ah!==e[al]&&e[ac]>s[a2]),n=!t&&ne(e,!1)?await Be():""
return{tell_them:aw+s[a2]+" is already settled."+(t?c[bN]:n?a5+n:""),...t&&t[ay]&&w(t),next_call:l[s[a2]]||null}}if(t<0)return{tell_them:"Every episode of "+Ue+" is played. Close the season.",next_call:ai}
const g=e[t][ac],y=await C(game,ag)
let _=y?.arc===Ue&&y[a2]===g?y:null
const v={season:Ue,episode:g},k=e=>({episode_check:{arc:Ue,episode:g,scene_turn:_.turn,...e},...H(Fe,g,_)})
if(!s)return o[bA]&&y?.arc===Ue&&y[bU]&&(y.answeredOn??y.turn)===i?{tell_them:aQ}:(o[bA]&&(!_||_[bU]&&_.turn<i)&&(_={arc:Ue,episode:g,turn:i,place:$[aA]?.[a4]||"At sea",source:"scene"},await Oe(ag,_)),_&&!_[bU]?{...k(),tell_them:"Run Plan Season with check. Copy episode_check and give status and outcome from play.",next_call:"Run Plan Season with check as shown in episode_check."}:{tell_them:o[bA]?aQ:"Use Do First's episode_check, or run Plan Season with review true for a finished scene."})
s[a2]!==g&&u("The current episode is "+g+". Check that episode with its own played outcome."),e[t][ay]||u(aw+g+" is unwritten. "+S+", then write the episode before settling it.")
const x=c&&c.n===g?c:null
if(_&&_[bU]&&_.turn===s.scene_turn&&x)return{...v,...w(e[t]),tell_them:"This check is already answered. Episode "+g+cg+x[bN],next_call:m}
if(!_||_.turn!==s.scene_turn||_[bU])return{tell_them:"That scene check is already answered or out of date. Follow Do First's current episode check."}
const P=_[b4]||E(s[b4],400),j=r.redo===g,N=(t,n)=>ae(game,Fe[aI],t,e[aa],n,P)
if(P||u("Include one sentence about what happened in the played scene."),b$===_.source&&br===s[al]&&null==s[cE]&&e[au](t+1)[a3](e=>e[ay]))return _[b4]||(await Fe[aR]({currentSituation:P}),await Oe(ag,{..._,outcome:P})),{episode:g,...k({status:br,outcome:P}),next_call:"Run Plan Season with check. Copy episode_check and set next_fits true only if the current and later drafts still follow the fight. Otherwise set it false"+(j?": that ends this episode as played.":bk)}
const W={..._,handled:!0,answeredOn:i},R=br===s[al]&&!1===s[cE],L=R&&e[t+1],q=L&&j
if(L&&!q){const n=Y(e,He,null,Q)
return await Fe[aR]({...n,currentSituation:P}),await h(null,g),await Oe(ag,W),await N(n[aj][t]),{...v,tell_them:"The choice stays open. Rewrite this episode and its consequences from the played outcome.",next_call:S+bk}}if(br===s[al]&&!q){const n=ne(e,!0)?await Be():"",a=n?null:await f(e[t],!0,x)
Fe[ax]!==P&&await Fe[aR]({currentSituation:P}),await Oe(ag,W)
const s=function(e,t,n,a,s){return e&&t&&n&&e.arc===t[af]&&e.ep===n[ac]?e:{arc:t?.[af],ep:n?.[ac],day:1===n?.[ac]&&t?.[ci]?t[ci]:a,turn:s||0,cont:0,lastTurn:0,cued:null}}(Ne[aP],Fe,e[t],Re,_.turn||i),o=_.turn||i
let r={...s,cont:s.lastTurn===o?s.cont:(s.cont||0)+1,lastTurn:o},l=""
if(!n&&!a){const n=T(e[t][aA]),a=$[aA]?.[a4]||"",s=D([n])?.[0],o=je?.[0],c=!(!n||a&&(F(n)===F(a)||s&&o&&F(s)===F(o))),p=(e=>["ship",bZ][ad](e[aA]?.file?.[a_]))($),d=$[aA]?.file,u=p?(e=>e?.[bY]?.[bu](A)?.[cc]||[])((e=>e[bS][bu](e=>"On Ship"===e[a4]))($)):[],h=e=>e.catch(e=>{if("LIMIT_EXCEEDED"===e?.code)throw e
return null}),f=p&&1===u[aa]&&d?.[am]?bZ===d[a_]?(await h(game.files("Ship Compartment").get(d)))?.ship?.[am]:d[am]:"",m=!!f&&f===(await h(game.files("Ship").get(u[0].ref)))?.[af],w=function(e,t,n,a,s){const o=e.cued,i=o?o.day:e.day,r=(e.cont||0)-(o?.cont||0),l=o?o.turn:e.turn,c=i>0?n-i:0
if(!(c>=1||r>=2||l>0&&a-l>=12))return null
const p=(o?.n||0)+1,d={...e,cued:{day:n,turn:a,cont:e.cont||0,n:p}},u=aw+t[ac],h="run Plan Season with replan true."
if(s.away)return{next:d,cue:u+" open since Day "+e.day+" (at "+(s[aA]||"sea")+"): "+(s.aboard&&!s.ownShip?"land at "+s.site+", captain acts, or ":"move to "+s.site+cM)+h}
const f=c>=1?c+"d":r>=2?r+"x":"6+ replies"
return{next:d,cue:u+(p>=2?" still stalled ("+f+"): resolve or "+h:" stalled ("+f+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[bD]?bH+String(t[bD])[au](0,90):"")+").")}}(r,e[t],Re,i,{away:c,aboard:p,ownShip:m,place:a,site:n})
w&&(r=w.next,l=w.cue)}return await Oe(aP,r),n||!a&&!x||await h(a),await N(e[t],a),{...v,...n?{next_call:ee}:a&&{...w(e[t]),next_call:m},...l?{story_momentum:l}:{},tell_them:"The situation is recorded. Episode "+g+cg+(n?bz+n:a?a[bN]:R?" next_fits was not used: only replan true rewrites the last episode. Play the scene.":"")}}const z=e.map((e,n)=>n===t?{...e,status:ah,what_happens:P,choice:"",cliffhanger:"",if_ignored:"",...b8===s[al]&&{cast:[],opponents:[]}}:n===t+1?{...e,status:aJ}:e),U=z[t+1]&&(b8===s[al]||!0!==s[cE]),B=U?Y(z,He,null,Q):{episodes:z},K=b8===s[al]&&t>0&&ah===e[t-1][al]&&e[t-1][aA]&&!(e[t-1][b5]||[])[aa],J=B[aj],V=J[t+1],G=F(Ue)+"-ep-"+g,Z=(e[t][az]?.[aa]||He?.beats?.[t]?.fought)&&b8!==s[al]?b_:cR,te="Run Award XP with unit "+Z+", label Episode "+g+" and transaction_key "+G+bk,se=V?te:ai,oe=V&&!U&&ne(J,!1)?await Be():"",ie=!V||U||oe?null:await f(V)
if(ie&&(ie[bN]=ie[bN][aC](/^ Rewrite/," After Award XP, rewrite")[aC](/^ Episode (\d+) is not written yet/," After Award XP: episode $1 is not written yet")),await Fe[aR]({...B,currentSituation:P,summary:"Season, episode "+(V?.[ac]||g)+bG+J[aa]+bk}),await Oe(ak,{arc:ze,calls:{...l,[g]:se},rewrite:ie}),await Oe(ag,W),await Oe(aP,{arc:ze,ep:V?V[ac]:g,day:Re,turn:i,cont:0,lastTurn:0,cued:null}),!V){const e=await scripts.awardXP({unit:Z,label:aw+g,transaction_key:G})
return await Oe(aH,{arc:ze,name:Ue,episode:g,unit:Z,episodePaid:!e[cx]}),{season:Ue,played:g,tell_them:e[a9]+" The finale is settled. World Update closes the season and offers its card.",next_call:se}}await N(V,ie)
const re=oe?a5+oe:ie?ie[bN]:""
return{season:Ue,played:g,episode:V,...ie&&V[ay]&&w(V),tell_them:aw+g+" is settled"+(q?" as played: it was rewritten once already":"")+". The Episode tracker shows episode "+V[ac]+bd+V[a7]+bk+re+(V[ay]||re?"":a5+S+" and write it before play.")+(K?" Two skipped episodes in a row: bring trouble on stage next, or run Plan Season with abandon true.":""),next_call:te}}const Ye=X?.points?.technique?.remaining
if(X&&!o[bE]&&!o[aj]&&!o[bq]&&Ye>0&&!(X.technique_view||[])[a3](e=>e&&"learned"===e.grant_source&&c(e[a4]||"")[bi]()[ar](c(X[aF])[bi]()+":")))return{refused:!0,next_call:"Run Build Technique with character "+X[aF]+bk,tell_them:X[aF]+" has no moves yet: run Build Technique with character "+X[aF]+cV}
let et=o[bq]?je:D([He?.region,$[aA]?.[a4]])
if(!et){const e=await game.currentLocation()
e&&(et=D([e[aF]][ap]((e.tags||[]).map(T))))
for(const t of et?[]:await k(game).getMany(["Index - Places 1","Index - Places 2"])){const n=b(c(t?.[ca]||"")),a=n[bB]("- place | "+b(e?.[aF]||$[aA]?.[a4])+" [")
if(a<0)continue
const s=c(t[ca])[au](a,n[bB]("\n",a)<0?void 0:n[bB]("\n",a))[bc](" | ")
et=D(c(s[6]||"")[bc](";")[au](0,1)[ap](c(s[2]||"")[bc](";").map(T),c(s[3]||"")[bc](bz).map(T)))
break}et||(et=D([await C(game,"Known place")]))}et||(et=D([T(E(o.region,60)),T($.travel?.to),o[bq]&&He?.region])),et||u("Which country or island is this season set in? Read the current Location and its parent. Run Plan Season again with region set to one of these names. "+h.map(e=>e[0])[aX](bd)+bk)
const[tt,nt]=et,{regions:at,factions:st,storylines:ot,roving:it}=await M(game,nt),rt=b(o[bE]?.[bC]||Fe?.[bb]),lt=Ie[ap](rt),ct=Re,pt=de(await I(game),lt,je?.[0],ct),dt={},ut={...at}
for(const[e,n]of t(function(e,t,n,a){O(e,t,n)
const s={},o={},i={},r=Object.keys
for(const[e,n]of Object[cc](t))for(const t of n)s[t[0]]=e,o[t[0]]=t
for(const l of new Set([...r(e[aT]),...r(e[a0]||{})])){const r=W(e,l,n,a)
if(1===r[aa]&&null===r[0])continue
const c=r.map(t=>null===t?s[l]||(e[aD][l]||[])[9]||null:t)[ab](Boolean)
i[l]=c,s[l]&&!c[ad](s[l])&&(t[s[l]]=t[s[l]][ab](e=>e[0]!==l))
let p=o[l]||e[aD][l]?.[au](0,8)
const d=j(e,l,n)
p&&d&&(p[6]||e[aT][l]?.[a3](e=>/^with /[bF](e[2])))&&(p=[...p[au](0,3),"",d[ar](aY)?"Travelling "+d:"See their sheet.",[],"",p[7]],s[l]&&(t[s[l]]=t[s[l]].map(e=>e[0]===l?p:e)))
for(const e of c)p&&t[e]&&!t[e][a3](e=>e[0]===l)&&(t[e]=t[e][ap]([p]))}return i}(pt,at,ct,ct+8)))dt[b(e)]=n
if(rt&&![...pt[aB]][a3](e=>b(e)===rt)&&!a(pt[a0])[a3](e=>b(e)===rt)){delete dt[rt]
for(const[e,n]of t(ut)){const t=n[bu](e=>b(e[0])===rt)
t&&!at[e][a3](e=>b(e[0])===rt)&&(at[e]=at[e][ap]([t]))}}const ht=Object.create(null)
for(const e of n(at))for(const t of e)ht[b(t[0])]=q(t)
for(const[e,n]of t(pt[aD]))ht[b(e)]||pt[a0][e]||!Ie[ad](b(e))||(ht[b(e)]=q(n))
for(const e of n(ut))for(const t of e)pt[aB].has(t[0])&&lt[ad](b(t[0]))&&(ht[b(t[0])]=q(t))
const ft={}
for(const[e,n]of t(at))for(const t of n)ft[b(t[0])]=e
const mt=f[ab](e=>e[0]<=Q+3)[cI]((e,t)=>t[0]-e[0]),wt=ce(pt,ut,ct,ct+8,lt,Ie),gt={},yt=d([...pt[aB]].map(F)),_t=je?.[1]===nt?je[0]:null,bt=[...d([$[aA]?.[a4],je?.[0]||tt].map(F))][ab](e=>pt[cm].has(e))
if(bt[aa]){const e=await game.files("Location").getMany(bt)
gt[bo]=e.map((e,t)=>(e?.[aF]||bt[t])+" — "+R(e?.currentState||"Check the current Location file.",300)),gt.local_rule="Confirm which locals remain. If too few fit, show visitors arriving or set the episode elsewhere."}const vt=Ne[aL],St=o[bq]?await te(game,Fe,X,Ne,!0):vt?.arc===Fe?.[af]&&vt?.out,kt=(e,t)=>!Ie[ad](b(e))&&(!t&&Ee.has(b(e))||St===b(e)),xt=e=>bt[aa]?Ie[ad](b(e)):!kt(e)
for(const[e,n]of t(pt[aT])){const t=pt.at[pt[aD][e]?.[7]];(n[a3](e=>pt.wait.has(e[3]))||t&&!wt[b2](e,tt))&&yt.add(F(e))}const Tt=n(wt.travel)
Tt[aa]&&(gt.travelling_together=Tt.map(e=>e.n+bI+e[cN]+". Keep them together until their next stop.")),pt[bA][aa]?gt[bg]="Run Next Canon Event with no input. Rule on "+pt[bA][0]+" before relying on its consequences.":pt[co][aa]?gt[bg]="Keep "+pt[co][0]+" open until it comes due. Its outcome is unconfirmed.":pt.local[aa]?gt[bg]="Check "+pt.local[0]+" before planning its consequences. Wait for a ruling.":pt.wait[cp]&&(gt[bg]="The outcome of "+[...pt.wait][0]+" is unconfirmed.")
const Et=(at[_t||tt]||[]).map(e=>e[0])[ab](e=>wt[b2](e,_t||tt)),$t=e=>!!pt[a0][e]||X&&b(e)===b(X[aF])
bt[aa]&&(gt[aU]=(at[bx+nt]||[])[ab](e=>!(pt[aT][e[0]]||$t(e[0])||lt[ad](b(e[0]))||Ee.has(b(e[0]))||bM===e[6]))[au](0,6).map(e=>e[0]))
const Pt=[...pt[aB]][ab](e=>pt[aD][e]?.[9]===tt&&!bt[aa]||lt[ad](b(e))),Ct=(o[aj]||[])[au](0,8),At=Ct[a$](e=>e[b5][au](0,6)).map(e=>E(e,80)),It=[...d([...At,...Pt,...Tt.map(e=>e.n),...Ce,...Et])][ab](e=>(ht[b(e)]||Pt[ad](e))&&!$t(e)&&(xt(e)||Pt[ad](e)))[au](0,10),jt=It[aa]?await game.files("Character").getMany(It):[]
for(const e of jt)if(e){const t=e[aF],n=ht[b(t)],s=pt[aD][t]?.[4]??n?.doing
if(a0===e[aE]&&(pt[a0][t]=!0),n&&!pt[aB].has(t)&&!pt[aT][t]?.[a3](e=>e[2][ar](aY))){const s=a(st)[bu](t=>st[t]===e[bh]?.[am])||""
n[aM]!==s&&(n[aM]=s,yt.add(F(t)))}e[a8]&&R(e[a8],110)!==s&&(yt.add(F(t)),(gt.right_now||=[])[aS](t+" — "+R(e[a8],190)))}const Nt=(e,t,n)=>{const a=ht[b(e)],s=pt[aB].has(e)?"":a?a[aM]:c(n||"")[bc](cU)[0][bc](bd)[1]
return e+aZ+t+(s?bd+s:"")+cU},Wt=e=>yt.has(F(e))||pt[aT][e]&&(ct>1||pt.at[pt[aD][e]?.[7]]||pt.wait[cp]||pt.off[cp]||lt[ad](b(e))),Ot={live:gt,verified:xt,refresh:Wt,label:Nt,changed:yt,place:$[aA]?.[a4],present:Ce,here:_t,homeOf:ft,partyNow:$e,regions:at,pc:X,movedTo:dt,dead:d(a(pt[a0]).map(b)),presence:wt,known:ht,P:Q,troopsNow:mt,sceneNow:Ae,away:kt}
if((Ot[a0][cp]||yt[cp])&&He?.[ao]&&!He[by]){const e=await game.files("Adventure").get(He[ao][a4])
e?He[by]=V(e):He[ao]=null}if(o[bE]||o[aj]){if(!He)throw K("edit")
const s=Fe[aI]?.[ar](bP)
s&&!o[bE]&&u("Write the season first: run Plan Season with season and episodes, as its last result asked. Nothing was saved.")
const i=Fe[aj],r=[],l={},c=o[bE]?e([a7,aI,bC,b9,cL,cF].map(e=>[e,E(o[bE][e],{title:80,question:200,power:80,scheme:600,twist:300,finale:400}[e])])):null
if(c){const e=n(ht).map(e=>e[a4])[ap](a(st))[ab](e=>pe(T(c[bC]),e))
c[bC]=e[bu](t=>e.every(e=>t[ad](e)))||c[bC],J(c[a7],4)&&r[aS]("title is missing."),J(c[aI],20)&&r[aS]("question: write the one question the season answers."),J(c[bC],2)&&r[aS]("power: name the person or faction behind the trouble, by exact name.")
const t=wt[aB](T(c[bC]))
t&&r[aS](t+". Choose a confirmed power."),Ot[a0].has(b(T(c[bC])))&&r[aS](c[bC]+ye+". Choose a living power."),J(c[b9],120)&&r[aS]("scheme is too thin: say what that power does, step by step, if nobody stops it (120 characters or more)."),J(c[cL],40)&&r[aS]("twist: write the twist with the names it is about."),J(c[cF],80)&&r[aS]("finale: say how it comes to a head and two ways it can end.")}const f=[],m=[],w=[],g=[],_=Xe?.[b3]
c||Ct[aa]||u("episodes is empty. "+S+" to see which episodes to write, then send them as a list."),await async function(game,e,n,a,s,o,i){for(const{name:t,file:n}of a[ap](s)){const a=b(t)
e[a]?.id===n?.[am]&&e[a]||(e[a]={name:n?.[a4]||t,id:n?.[am],type:n?.[a_]})}const r=[...d(n.map(b))],l=d()
for(const t of[bl,"NPC"]){const n=r[ab](t=>t&&!e[t])
if(n[aa]>24&&u("Too many names to check. Send up to four episodes at a time."),!n[aa])break
for(const a of await game.files(t).getMany(n))if(a&&a0!==a[aE]){const n=b(a[aF])
e[n]||={name:a[aF],id:a[af],type:a.$fileTypeSlug},bl===t?l.add(a[af]):a.home&&(i[n]=D([T(a.home.slug)])?.[0])}}if(l[cp]){const e=[...d(h.map(e=>e[1]))][ab](e=>e!==o).map(L)
for(const n of await k(game).getMany(e))for(const[e,a]of t(y(n)[cD]))for(const t of a)l.has(t[7])&&(i[b(t[0])]=e)}}(game,ht,At,xe,Pe,nt,ft)
const v=[...d(Ct[a$](e=>e[az]||[]).map(e=>ht[b(e)])[a$](e=>e?.[bL]?e[a4]:[]))]
Ot.down={},(v[aa]?await game.files("Character").getMany(v):[]).forEach((e,t)=>{const n=b(v[t])
a0===e?.[aE]?Ot[a0].add(n):Ot.down[n]=e?e.hp<=0?"down":/^(capt|neut)/[bF](e[aE])&&"held":cf})
for(const e of Ct){const t=e[ac]?i[bu](t=>t[ac]===e[ac]):i[bu](e=>!e[ay]&&ah!==e[al]&&!f[ad](e[ac]))
if(!t){w[aS]({number:e[ac]||null,fix:e[ac]?"there is no episode "+e[ac]+bk:"every episode is written: give number to rewrite one."})
continue}if(ah===t[al]){w[aS]({number:t[ac],fix:cK+t[ac]+" is already played: it stays as it was."})
continue}f[aS](t[ac])
const n=ve(e,t,Ot)
if(_&&_.n===t[ac]){const t=(t,n)=>(e[t]||[])[a3](e=>b(T(e))===b(n)),a=n=>[b5,az][ab](e=>t(e,n))[ap](ue[ab](t=>pe(e[t],n))),s=_.out[ab](e=>!_[cb]?.[ad](e)&&!n.refs[ad](e)&&a(e)[aa])
s[aa]&&n.bad.unshift("It still names "+s.map(e=>e+" in "+a(e)[aX](aG))[aX](b7)+cj+_[bN][ch]()[aC](/^After Award XP, r/,"R")[aC](/^After Award XP: e/,"E"))}if(n.bad[aa])w[aS]({number:t[ac],fix:n.bad[aX](bz)})
else{l[t[ac]]=n.refs,m[aS](n.done)
for(const e of n.notes)g[aS](aw+t[ac]+bH+e)}}let x=i.map(e=>m[bu](t=>t[ac]===e[ac])||e)
const $=e=>{x=x.map(t=>t[ac]===e?i[bu](t=>t[ac]===e):t)
const t=m[bm](t=>t[ac]===e)
t>=0&&m.splice(t,1)}
if(m[aa]){const e=()=>se(x),t=()=>x[ab](e=>!e[ay]&&ah!==e[al])[aa],n=(t,n)=>w[aS]({number:t[ac],fix:"the season stays in "+e()[aX](aG)+bH+n+" (3 or more places across the season)."})
for(const a of m[au]()[cI]((e,t)=>t[ac]-e[ac])){if(e()[aa]+t()>=3)break
aJ!==a[al]&&(x[ab](e=>e[ay]&&b(e[aA])===b(a[aA]))[aa]<2||($(a[ac]),n(a,"set this one somewhere else")))}const a=m[ab](e=>aJ!==e[al])[cI]((e,t)=>t[ac]-e[ac])
if(a[aa]&&e()[aa]+t()<3){const e=a[0]
$(e[ac]),n(e,"send this one with an earlier episode rewritten by number, each in a new place")}}if(m[aa]&&!x[a3](e=>!e[ay]&&ah!==e[al])){const e=[],t=x[ab](e=>e[ay]),n=d(t[a$](e=>e[b5]||[]).map(e=>be(ht,e)))
n[cp]<6&&e[aS]("the season uses only "+n[cp]+" existing people: bring someone new on stage here (6 or more across the season)."),t[a3](e=>!(e[az]||[])[aa])||e[aS]("every episode has a fight: this one, or one you rewrite by number, must have no opponents.")
const a=m[ab](e=>!(aJ===e[al]&&i[bu](t=>t[ac]===e[ac])?.[ay]))
if(e[aa]&&a[aa]){const t=a[au]()[cI]((e,t)=>e[ac]-t[ac]).pop()
w[aS]({number:t[ac],fix:e[aX](bz)}),$(t[ac])}}const P=(r[aa]?["Season: "+r[aX](bz)]:[])[ap](w[cI]((e,t)=>(e[ac]||99)-(t[ac]||99)).map(e=>(e[ac]?aw+e[ac]+bH:"")+e.fix));(r[aa]||!c&&!m[aa])&&u("Not saved ("+P[aa]+" to fix). "+P[aX](bz)+" Send "+(c?"season and episodes":"the episodes")+" again with these fixed. Nothing was saved.")
const C=c?c[aI]:Fe[aI]
c&&await Fe[aR]({question:c[aI],premise:R(c[b9],600),description:R(c[a7]+bH+c[b9],300),summary:c[a7]+": season, episode "+(i[bm](e=>ah!==e[al])+1)+bG+i[aa]+bk,resolution_conditions:[R(c[cF],300)],season_power:c[bC],season_scheme:c[b9],season_twist:c[cL],season_finale:c[cF]})
const A=await async function(game,e,t,n,a,s){const o=e=>[...new Map(e[ab](p).map(e=>[e[am],e])).values()],i=t[ab](e=>e[ay]),r=i[a$](e=>(e[b5]||[])[ap](e[az]||[]))[ap](s||[]),l=r.map(e=>n[b(e)]?.[aM])[ap](s)[ab](p),c=r.map(t=>{const a=n[b(t)]
return a?z(a.type||bO,a[a4],a.id):e.characters?.[bu](e=>e.slug===F(t))}),u=[],h=[]
for(const e of[...d(i.map(e=>e[aA])[ab](p))][au](0,8)){let t=null
try{t=await game.files("Location").get(e)}catch(e){t=null}t?u[aS]({slug:t.$slug||F(t[aF]),referenceId:t[af],fileTypeSlug:"location"}):h[aS](e)}const f={characters:o(c)[au](0,24),factions:o(l.map(e=>z(aM,e,a[e])))[au](0,8)}
return u[aa]&&(f.locations=o(u),f.location=f.locations[0]),{fields:f,missing:h}}(game,Fe,x,ht,st,c?c[bC]:Fe[bb])
let I=!1
for(const e of m){const t=He.beats?.[e[ac]-1],n=l[e[ac]]
t&&(n[aa]||t[bK])&&(I=!0,n[aa]?t[bK]=n:delete t[bK]),t&&_?.n===e[ac]&&i[e[ac]-1][az]?.[aa]&&(I=t.fought=!0)}m[aa]&&Ne[aq]&&await Oe(aq,null),await Fe[aR]({episodes:x,...A[bY],...I&&{notes:G(He)}})
const j=_&&m[a3](e=>e[ac]===_.n)
j&&await Oe(ak,{...Xe,rewrite:null})
const N=x[bu](e=>ah!==e[al])
N&&await ae(game,C,N,x[aa],_&&!j&&_.n===N[ac],Fe[ax])
const W=re({...Fe,question:C,episodes:x},He,Ot),O=(c?[bE]:[])[ap](m[aa]?[oe(m.map(e=>e[ac])[cI]((e,t)=>e-t))]:[]),M=[...d(m.map(e=>e[aA])[ab](e=>A[cf][ad](e)))],q=g[ab](e=>m[a3](t=>e[ar](aw+t[ac]+":"))),U="Saved: "+O[aX](aG)+cj+(P[aa]?"Not saved, fix and send again: "+P[aX](bz)+bz:"")+(M[aa]?"No place called "+M[aX](cM)+" exists yet: use an existing place or create that Location before that episode. ":"")+(q[aa]?"Days to keep: "+q[au](0,3)[aX](bz)+bz:"")
return w[aa]&&!W[cy]&&(W[cy]="Run Plan Season with those episodes fixed.",W[a9]=""),{saved:O,not_saved:w,...W,tell_them:U+W[a9]}}if(o[bq]){if(!He)throw K(b3)
const e=Y(Fe[aj],{...He,region:tt,sea:nt},(e,t)=>_t&&xt(t)&&!$t(t)&&!wt[aB](t)&&!le(t,_t,ft,$e,dt)&&(aJ===e[al]?wt[b2](t,_t):wt.stays(t,_t)),Q),t=e[aj][bu](e=>ah!==e[al])
if(!t)return{tell_them:"Every episode is played.",next_call:ai}
const n=E(o[a8],400)||Fe[ax]||""
await Fe[aR]({...e,currentSituation:n}),(St||vt?.arc===ze)&&await Oe(aL,St?{arc:ze,power:Fe[bb],out:St}:null),Ne[aq]&&await Oe(aq,null),Xe&&await Oe(ak,{...Xe,rewrite:null,redo:null}),Ne[ag]?.arc===Ue&&await Oe(ag,null),await Oe(aP,{arc:ze,ep:t[ac],day:Re,turn:game.currentTurn||0,cont:0,lastTurn:0,cued:null}),await ae(game,Fe[aI],t,e[aj][aa],!1,n)
const a=re({...Fe,...e,currentSituation:n},i(e.notes),Ot)
return{season:Ue,...a,tell_them:"Write the current and later episodes again from current play (Party, Split Party, goal, outcomes). Send season with episodes to reframe, or abandon true to start fresh. "+a[a9]}}if(Fe&&!o[cA]){const e=Fe[aj][bu](e=>ah!==e[al]),t=Ne[ag],a=e&&ne(Fe[aj],t&&t.arc===Ue&&t[a2]===e[ac])?await Be():""
if(a)return{season:Ue,tell_them:a,next_call:ee}
const s=Xe?.[b3],i=s&&Fe[aj][bu](e=>e[ac]===s.n&&ah!==e[al]),r=async(e,t)=>{const n=Fe[aj].map(t=>t[ac]===e[ac]?e:t)
return await Fe[aR]({episodes:n,notes:G(He)}),await Oe(aq,null),i&&await Oe(ak,{...Xe,rewrite:null}),await ae(game,Fe[aI],e,n[aa],null,Fe[ax]),{season:Ue,episode:me(e,He),tell_them:aw+e[ac]+t,next_call:null}},l=i?.[ay]&&i,c=l&&ze+"|"+l[ac]+"|"+s.out[aX]()
if(l&&(!He||Ne[aq]!==c||n(o)[a3](e=>null!=e)))return await Oe(aq,c),{season:Ue,episode_to_rewrite:me(l,He),tell_them:s[bN][ch]()[aC](/^After Award XP, r/,"R"),next_call:av}
if(He){const t=re({...Fe,episodes:Fe[aj].map(e=>e===l?{...e,written:!1}:e)},He,i?{...Ot,dead:d([...Ot[a0],...s.out.map(b)])}:Ot),a=t.write_these?.[0],c=ze+"|"+e?.[ac]
if(i&&(t[a9]="Write episode "+i[ac]+cw+s.out[aX](aG)+cj+t[a9]),!a||a[ac]!==e?.[ac]||Fe[aI]?.[ar](bP)||n(o)[a3](e=>null!=e))return{season:Ue,...t}
if(!l&&Ne[aq]!==c)return await Oe(aq,c),{season:Ue,...t}
const u=(i?s.out:[])[ap](X?.[aF]||[]).map(b),h=(a[aA]?a[bj]:[...d(Ie.map(e=>ht[e]?.[a4])[ab](p))][au](0,6))[ab](e=>!u[ad](b(e))&&!$t(e)),f=e[ac]===Fe[aj][aa],m=!f||i&&s.out[a3](e=>pe(Fe[cY],e))?"":bz+(Fe[cY]||""),w={...e,written:!0,title:a.beat,place:a[aA]||"",cast:h,opponents:fe(a[b$]),what_happens:(a[cd]+m)[ch]()+(h[aa]?" On stage: "+h[aX](aG)+bk:"")+(/^No fight/[bF](a[b$])?"":bz+a[b$]),if_ignored:f?"The season's scheme succeeds without the party.":"The season's scheme goes one step further without the party.",choice:"The party decides how to answer what this scene brings them.",cliffhanger:f?"The season's question has its answer.":"A sign of the season's trouble reaches the party."}
return l?.[az]?.[aa]&&(He.beats[l[ac]-1].fought=!0),r(w," now has a plain draft. Play it from the last outcome, with your own details.")}return{season:Ue,tell_them:"A season is already running: "+Ue+". Play its current episode.",next_call:null}}Fe&&o[cA]&&Fe[aj][a3](e=>e[ay]||ah===e[al])&&u(Ue+" is already being written or played: it is not rolled again. "+S+" to resume. If play has left the plan, run Plan Season with replan true.")
const Rt=e=>!(Ot[a0].has(b(e[a4]))||X&&b(e[a4])===b(X[aF])),Dt=(at[tt]||[]).map(e=>ht[b(e[0])])[ab](e=>Rt(e)&&xt(e[a4])&&wt[b2](e[a4],tt)),Lt=(at[bx+nt]||[]).map(q)[ab](e=>Rt(e)&&wt[b2](e[a4],bx+nt)),Mt=(e,t)=>{const n=e[au](),a=[]
for(;n[aa]&&a[aa]<t;)a[aS](n.splice(l(Math.random()*n[aa]),1)[0])
return a},qt=Mt(m,1)[0],Ft=Mt(w,1)[0],zt=X&&X.service||{},Ut=X&&"deserter"!==zt[al]?X.side:null,Xt=Ut&&X[bh]&&X[bh][am],Bt=[]
if(Xt){const e=e=>a(st)[bu](t=>st[t]===e)
let t=null
try{t=await game.files("Faction").get(X[bh])}catch(e){t=null}Bt[aS](t?t[aF]:e(Xt),t&&t.part_of&&e(t.part_of[am]))}const Kt="pirate"===Ut&&Bt[0]
let Qt=Kt?[/^$/,"The player's character sails with the "+Kt+": your_side_here are crewmates; rivals, Marines and Government oppose them."]:B[Ut]
if(Qt&&!Kt&&"serving"===zt[al]&&zt.rank){const e=(Jt=await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e[ca]||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),(Vt=Ut)&&Jt.ladders[bu](e=>e.side===Vt)||null)
e&&(Qt=[Qt[0],Qt[1][aC](/ is an? [^:]+:/,bJ+zt.rank+bG+e.of+":")+" Open the season with an order from a superior in your_side_here. "+e.cost,Qt[2]])}var Jt,Vt
const Gt=e=>!!e[aM]&&(Bt[ad](e[aM])||!!Qt&&Qt[0][bF](e[aM])),Ht=Dt[ab](e=>cS!==e.rank&&!Gt(e))
Qt&&Qt[2]&&Ht[cI]((e,t)=>U[bF](t[aM])-U[bF](e[aM]))
const Zt=Ht[ab](e=>e[bL]<=Q+3),Yt=Ht[ab](e=>e[bL]>Q+3&&e[bL]<=Q+3+3),en=Ht[ab](e=>e[bL]>Q+3),tn=e=>bM!==e.state,nn=Mt(Dt[ab](e=>tn(e)&&(cS===e.rank||e[bL]<=Q+3)),6),an={}
for(const e of en[ab](tn))(an[e[aM]||ck]=an[e[aM]||ck]||[])[aS](e)
const sn=n(an)[cI]((e,t)=>t[aa]-e[aa])[au](0,4)[a$](e=>Mt(e,2))[au](0,8),on=Mt(Lt[ab](e=>e[bL]<=Q+3+3),2),rn=e=>{const t=e[a4]+aZ+e[bL]
if(Wt(e[a4]))return Nt(e[a4],e[bL])
const n=t+(e[aM]?bd+e[aM]:"")
return ct>1?n+cU:n+(e.state?bd+e.state:"")+"): "+e.doing+(e.ties[aa]?" Tied to "+e.ties[aX](bd)+bk:"")},ln=nn[ap](Zt[ab](e=>!nn[ad](e))[au](0,3)),cn=g.map((e,t)=>{const n=t+1,a=ln[ab](e=>0===t?wt[b2](e[a4],tt):wt.stays(e[a4],tt)),s=[a[t%r(1,a[aa])],a[(t+3)%r(1,a[aa])]][ab]((e,t,n)=>e&&n[bB](e)===t).map(e=>e[a4])
return{episode:n,beat:e[0],what_it_is:e[1],bring_on_stage:wt.paired(s),fight:Z(Q,n)}})
let pn,dn=null
const un=!bt[aa]&&(ot[tt]||[])[0]
if(un){let e=null
try{e=await game.files("Adventure").get(un)}catch(t){e=null}const t=e=>e&&"object"==typeof e?c(e[a4]||e.slug||"")[bc]("-")[ab](p).map(e=>e[0].toUpperCase()+e[au](1))[aX](bz):c(e||"")
e&&(pn=V(e)),e&&!pn[a3](e=>yt.has(e))&&(dn={name:e[aF],premise:R(e.premise,300),truth:R(e.truth,900),who_wants_what:(e.actors||[])[au](0,6).map(e=>t(e.actor)+bH+R(e.goal,110)),beats:(e.developments||[])[au](0,5).map(e=>"When "+R(c(e.condition||"")[aC](/[.]$/,""),110)+bH+R(e.action,130))})}const hn=Dt[ab](e=>Gt(e)&&tn(e)),fn=a(it)[a$](e=>it[e].map(q))[ab](e=>Rt(e)&&!pt[aB].has(e[a4])&&Gt(e)&&tn(e)),mn=(hn[aa]?Mt(hn,5):Mt(fn,3))[cI]((e,t)=>t[bL]-e[bL]),wn=Mt(Dt[ab](e=>tn(e)&&!mn[ad](e)&&e[bL]>Q+3+3),3)
He={...Qt&&{side:Qt[1],your_side_here:mn.map(rn)},...wn[aa]&&{far_above_the_party:wn.map(rn)},canon_storyline:dn,region:tt,sea:nt,party_level:Q,shape:qt[0]+bH+qt[1],twist:Ft,faces:nn.map(rn),opponents_within_reach:Zt[aa]?Zt[au](0,6).map(rn):["Nobody named here is within reach of a level "+Q+" character. The fights of this season are against troops under local names, led from a distance by the strong."],opponents_late_in_the_season:Yt[au](0,4).map(rn),the_strong_here:sn[aa]?sn.map(rn):Zt[au](0,4).map(rn),could_arrive_from_the_sea:on.map(rn),troops_this_party_can_fight:mt[au](0,6).map(e=>e[1]+aZ+e[0]+cU),beats:cn},pn&&(He[by]=pn)
const gn=Fe&&o[cA]?Fe[aF]:tt[aC](/^At sea: /,"The sea, ")+" — Season from Day "+ct,yn=cn.map((e,t)=>({number:e[a2],title:e.beat,place:tt[aC](/^At sea: /,""),cast:e[bj],opponents:fe(e[b$]),what_happens:e[cd]+bz+qt[1],if_ignored:"The trouble grows, and it costs someone on stage.",choice:"Not written yet: make it a real choice between two things the player's character cares about.",cliffhanger:"Not written yet: end on an image or a line.",status:0===t?aJ:"planned",written:!1})),_n={status:"active",scale:"major",premise:qt[1],question:"Skeleton: "+qt[0]+". What will the player's character do about it?",description:qt[1],summary:"Season rolled, not yet written out.",currentSituation:"",resolution_conditions:["The finale is played."],season_power:"",season_scheme:qt[0]+bH+qt[1],season_twist:Ft,season_finale:"",notes:G(He),episodes:yn,opened_day:ct}
let bn=Fe&&o[cA]?Fe:null,vn=gn
for(let e=1;!bn&&await game.files("Arc").get(vn);)++e>9&&u("Nothing was changed. Nine seasons already carry the name "+gn+". Run Plan Season again on another day."),vn=gn+bz+e
bn?await bn[aR](_n):bn=await game.files("Arc").create({name:vn,..._n},{folder:"/Rpg-layer/Arcs"})
const{name:Sn,...kn}=_e
await x(game,{trackers:{"Quest log":{...kn,fields:kn[bY][ab](e=>"Finale offer"!==e[bR]).map(e=>aV===e[bR]?{...e,text:R(bn[aF],158)}:e)}}}),await ae(game,_n[aI],yn[0],yn[aa])
const xn=await P(game,!0),Tn={...xn[bV]||{},Season:{arc:bn[af],name:bn[aF]}}
if(delete Tn[aH],delete Tn["Season order"],await xn[aR]({marks:Tn}),Ge){const e=X?.scene_state
e?.[cC]?.[a3](e=>e[ar](b1))&&await X[aR]({scene_state:{...e,card_marks:e[cC][ab](e=>!e[ar](b1))}})}return{region:tt,party_level:Q,season:bn[aF],rolled:!0,could_arrive_from_the_sea:He[aU],troops_this_party_can_fight:He[bv],...re({question:_n[aI],episodes:yn},He,Ot)}})})

