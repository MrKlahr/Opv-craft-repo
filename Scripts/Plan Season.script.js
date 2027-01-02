// $craft {"referenceId":"01a214f9-c119-733c-a9bf-b361aa7abe29","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="filter",ac="number",ad="includes",af="$referenceId",ag="Episode review",ah="played",ai="Run World Update with season true.",aj="episodes",ak="Episode settlement",al="status",am="referenceId",ao="canon_storyline",ap="concat",aq="Episode asked",ar="startsWith",au="slice",av="Run Plan Season with episodes holding only episode_to_rewrite, changed as tell_them says.",aw="Episode ",ax="currentSituation",ay="written",az="opponents",aA="place",aB="unplaced",aC="replace",aD="people",aE="operationAvailability",aF=" and ",aG="Season finale",aH="$name",aI="question",aJ="playing",aK="what_happens",aL="Season replan",aM="faction",aN="unknown",aO="Valor combat",aP="Episode pace",aQ="This scene's episode check is already answered.",aR="update",aS="push",aT="trails",aU="could_arrive_from_the_sea",aV="Current season",aW=" cannot be read. Tell the world's author.",aX="episode",aY="join",aZ="with ",a$=" (level ",a_="flatMap",a0="fileTypeSlug",a1="dead",a2=". Run Do First for the exact update().",a3="some",a4="name",a5=" After Award XP: ",a6="the_strong_here",a7="title",a8="situation",a9="tell_them",ba="far_above_the_party",bb="season_power",bc="split",bd=", ",bf="pending_review",bg="primaryFaction",bh="toLowerCase",bi=".",bj="bring_on_stage",bk="Character",bl="findIndex",bm="place_changes",bo="Quest log",bp="replan",bq="continues",br=". Play the current scene.",bs="find",bu="troops_this_party_can_fight",bv="This episode",bw="At sea: ",bx="story_actors",by=" ",bz=": ",bA="test",bB="review",bC="indexOf",bD="power",bE="if_ignored",bF="season",bG=" of ",bH=" is travelling with ",bI=" is ",bJ="offstage",bK="level",bL="away or out of reach",bM="text",bN="character",bO="Skeleton:",bP="from Day ",bQ="label",bR="trackers",bS="abandon",bT="handled",bU="marks",bV="cliffhanger",bW="outcome",bX="Question",bY="fields",bZ="ship-compartment",b$="stringify",b_="fight",b0="minor-adventure",b1=" in one call. ",b2="finale:",b3="there",b4="rewrite",b5="cast",b6="Last outcome",b7=", and ",b8=". ",b9="left",ca="scheme",cb="content",cc="passengers",cd="entries",cf="what_it_is",cg="missing",ch=" continues.",ci="trim",cj="opened_day",ck="no faction",cl="places",cm="uncertain",co="size",cp="The page ",cq="Next beat",cr="here",cs="from",cu=", not at ",cv=" without ",cw="run_again",cx="next_call",cy="abandoned",cz="reroll",cA="new_arc",cB="card_marks",cC="regions",cD="next_fits",cE="finale",cF="gone",cG="crew",cH="sort",cI="game",cJ="episode ",cK="twist",cL=" or ",cM="escort",cN=" at ",cO="Deckhand",cP="resolved",cQ="incident",cR="civilian",cS="records",cT=")",cU="notToday",cV=". Take ",cW="season_finale"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,s=Array.isArray,o=JSON.stringify,i=JSON.parse,r=Math.max,l=Math.floor,c=String,p=Boolean,d=e=>new Set(e),u=e=>{throw new Error(e)}
let f,h,m,w,g
const y=e=>i(/```json\s*([\s\S]*?)```/.exec(e?.[cb])?.[1]||"null"),_={what_happens:90,if_ignored:40,choice:40,cliffhanger:30},b=e=>c(e||"")[ci]()[bh](),v="Run Plan Season with new_arc true",S="Run Plan Season with no input",x=e=>e.files("Lore"),k=(e,t)=>e.currentState[aR](t),T=e=>{const t=String(e||"")[ci](),n=/#[0-9a-f]{6,}$/i[bA](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bA](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bA](t)?t[aC](/#[0-9a-f]+$/i,"")[bc]("-")[ab](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[aY](by):e},E=(e,t)=>{const n=String(e??"")[aC](/\s+/g,by)[ci]()
return n[aa]>t?n[au](0,t-1).trimEnd()+"…":n},$="Script Memory",P=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),C=(game,e)=>(async(game,e,t)=>{const n=await P(game,!1),a=n&&n[bU]&&n[bU][t]
return null==a?null:JSON.parse(JSON[b$](a))})(game,0,e),A=e=>cS===e.kind&&"Vessel"===e[bQ]
async function I(game){const e=e=>new Set(e),t=Object.keys,n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/.exec(String(n[cb]||"")),s=a&&JSON.parse(a[1])
if(!s?.[aT]||!s[aD])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const o=await C(game,"Where now")||{},i=e(o.wait||[])
for(const e of i)for(const t of s.needed_by?.[e]||[])i.add(t)
const r=e(),l=e()
for(const e of Object.values(o.conflicts||{})){for(const n of e[aD]||[]){const a=e.names?.[n]||t(s[aD])[bs](e=>s[aD][e][7]===n)
a&&(r.add(a),s[aT][a]||=[])}for(const t of e[cl]||[])l.add(t)}return{unplaced:r,places:l,wait:i,review:t(o[bB]||{}),local:o.local||[],uncertain:o[cm]||[],passengers:o[cc]||{},instead:e(t(o.instead||{})),trails:s[aT],people:s[aD],at:o.at||{},off:e(o.off||[]),dead:o[a1]||{}}}function j(e,t,n){if(e[aB]?.has(t))return aN
const a=e[aD][t]?.[7],s=e[aT][t]||[],o=e.at[a]
if(e[cc]?.[a]?.[1]>(o?.[1]??-1))return aN
let i=o?.[0]||null
if(i?.[ar](aZ)){const t=s[bs](e=>e[0]===o[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,r,l]of s)t>(o?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=aN:e.off.has(l)||e.wait?.has(l)?i?.[ar](aZ)&&(i=aN):r[ar](aZ)||(i=r))
return i}function N(e,t,n,a){if(!a&&e[a1]?.[t])return cF
const s=j(e,t,n)
if(s?.[ar](aZ)){const t=s[au](5)
return!a&&!e[a1]?.[t]&&N(e,t,n,1)||aN}return cG===s?(a||0)<2&&N(e,"Luffy",n,(a||0)+1)||null:s}function W(e,t,n,a){const s=[N(e,t,n)]
if(a<=n)return s
const o=e[aT][t]||[],i=cG===e.at[e[aD][t]?.[7]]?.[0]||o[a3](e=>cG===e[2]),r=j(e,t,n),l=r?.[ar](aZ)?r[au](5):null,c=i||l?o[ap](i&&e[aT].Luffy||[],e[aT][l]||[])[cH]((e,t)=>e[1]-t[1]):o
for(const[,o]of c)if(o>n&&o<=a){const n=N(e,t,o)
s[ad](n)||s[aS](n)}return s}function O(e,t,n){if(e[cl]?.[co])for(const[a,s]of Object[cd](t))if(e[cl].has(q(a)))for(const[t]of s)N(e,t,n)||(e[aB].add(t),e[aT][t]||=[])}const R=E
function D(e){for(const t of e.map(b)[ab](p)){const e=f.map(e=>({p:e,at:Math.min(...[b(e[0])][ap](e[2]).map(e=>{const n=t[bC](e)
return n<0?1e9:n}))}))[ab](e=>e.at<1e9)[cH]((e,t)=>e.at-t.at)[0]
if(e)return e.p}return null}const L=e=>"Script Data - People of "+e
async function M(game,e){const t=y(await x(game).get(L(e)))
return t||u(cp+L(e)+aW),t}const F=e=>({name:e[0],level:e[1],rank:e[2]||"",faction:e[3]||"",doing:e[4]||"",ties:e[5]||[],state:e[6]||"",id:e[7]||null}),q=e=>c(e||"")[bh]()[aC](/['’]/g,"")[aC](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aC](/^-+|-+$/g,""),z=(e,t,n)=>n?{slug:q(t),referenceId:n,fileTypeSlug:e}:null,U=/^(marines|world government|cipher pol|sword|world nobles|knights of god|impel down jailers|smoker's pursuit|special science group)$|\bmarine (\d+\w* )?branch$/i,X=(e,t,n)=>"The player's character is a "+e+": the opponents are "+t+"; the people in your_side_here are "+(n||"allies and superiors")+bi,B={marine:[U,X("Marine","pirates and criminals")],"cipher-pol":[U,X("Cipher Pol agent","pirates, criminals and Revolutionaries")],revolutionary:[/^revolutionary army$/i,X("Revolutionary","the World Government, Marines, corrupt rulers and slavers","comrades"),!0]},K=e=>new Error("This Arc has no saved season plan to "+e+". Play the current episode from the Episode tracker."),J=(e,t)=>e+3+l((t-1)/2),Q=(e,t)=>c(e||"")[ci]()[aa]<t,G=e=>[...d((e.actors||[]).map(e=>q(e.actor?.slug||e.actor?.[a4]||e.actor))[ab](p))]
function V(e){const t=i(o(e)),n=()=>o(t)[aa]<=9e3
!n()&&t[ao]&&(t[ao].truth=R(t[ao].truth,400))
for(const e of[ba,aU,"opponents_late_in_the_season",bu])n()||(t[e]=[])
return!n()&&t[ao]&&(t[ao]={name:t[ao][a4],premise:t[ao].premise}),n()||(t[a6]=(t[a6]||[])[au](0,4)),n()||(t.faces=(t.faces||[])[au](0,4)),o(t)}function H(e,t,n){const a=e[aj][bs](e=>e[ac]>t&&e[ay])
return{...a&&{next_draft:[a[aA],a[aK],a.choice,a[bV]][ab](Boolean)[aY](" | ")},guidance:"Give only the witnessed outcome. Use played once the episode's choice is made, by words or by force. Use continues only while that choice still waits. Use left on moving on."+(b_===n?.source&&a?" After a fight, answer next_fits even on continues. Check who is free to act and where they ended up before keeping a draft.":"")+(n?.[bW]?" Keep this witnessed outcome: "+n[bW]:"")+" Follow next_call."}}const Z=(e,t)=>{const n=J(e,t),a=h[ab](e=>e[0]<=n-(t<6?1:0))[cH]((e,t)=>t[0]-e[0])[0]
return[1,2,5][ad](t)?"No fight needed.":"A fight this party can win or lose: level "+n+" or lower"+(a?", for example "+a[1]+a$+a[0]+") under a local name":"")+bi}
function Y(e,t,n,a){t||u("Cannot revise the plan without its season notes. Check the Arc before settling.")
const s=e.map(e=>ah===e[al]?e:{number:e[ac],status:e[al],written:!1,title:"Not written yet",place:"",cast:[],opponents:[],what_happens:"",if_ignored:"",choice:"",cliffhanger:""}),o=s.map(e=>{if(ah===e[al])return{episode:e[ac],beat:e[a7]}
const o=e[ac]===s[aa]?g.at(-1):g[e[ac]-1]||g.at(-2),i=t.beats?.[e[ac]-1]?.[bj]||[]
return{episode:e[ac],beat:o[0],what_it_is:o[1],bring_on_stage:n?i[ab](t=>n(e,t)):[],fight:Z(a||t.party_level||1,e[ac])}}),{region:i,sea:r,party_level:l,side:c,shape:p,twist:d}=t
return{episodes:s,notes:V({region:i,sea:r,party_level:l,side:c,shape:p,twist:d,beats:o})}}const ee="Run Plan Season with replan true and a situation that says what happened."
async function te(game,e,t,a,o){const i=c(e[bb]||"")[ci](),r=b(T(i))
if(!i||!o&&a[aL]?.arc===e[af]&&b(T(a[aL][bD]||""))===r)return""
const l=e=>f(e[aH])||[a1,"captured","neutralized"][ad](e[aE]),p=(e,t)=>o?b(e):(t?e+", leader of the "+i+",":i)+" is out of the story. "+ee,d=a.Takedowns||{},u=e[cj]||0,f=e=>{const a=b(T(e))
return(t&&t.advancement_history||[])[a3](e=>e&&"xp"===e.kind&&(e.day||0)>=u&&/^Defeated /[bA](e[bQ]||"")&&e[bQ][au](9)[bc](bd)[ap](n(d[e.transaction_key]||{}).flat())[a3](e=>b(T(e))===a))}
for(const e of[bk,"NPC"])try{const n=await game.files(e).get(i)
if(n&&b(n[aH])===r)return n.$id!==t?.$id&&l(n)?p(n[aH]):""}catch(e){}let h=!1
try{const n=await game.files("Faction").get(i)
h=!!n
const a=n?.boss
if(a?.[am]&&[bN,"npc"][ad](a[a0])){const n="npc"===a[a0]?"NPC":bk,o=await game.files(n).get(a)
if(!o?.[aH]||o.$id===t?.$id)return""
const i=o[aH],r=b(T(o.$slug||"")),d=b(i),u=e=>{if(e?.[am])return e[am]===o[af]
const t="string"==typeof e?e:e&&(e.slug||e[a4])||"",n=c(t)[ci]()[bc]("/").pop()[bc]("#")[0]
return!!n&&(b(T(n))===d||!!r&&b(T(n))===r)}
if(!(e.characters||[])[a3](u)&&!(e[aj]||[])[a3](e=>[e[b5],e[az]][a3](e=>s(e)&&e[a3](u))))return""
if(l(o))return p(i,!0)}}catch(e){}return!h&&f(i)?p(i,!1):""}const ne=(e,t)=>{const n=e[bl](e=>ah!==e[al])
return n>=0&&(n<e[aa]-1||!t)}
async function ae(game,e,t,n,a,s){const o=function(e,t,n,a){const s=aw+t[ac]+bG+n
return t[ay]?[[bX,R(e,158)],[bv,R(s+bd+t[a7]+(t[aA]?" ("+t[aA]+cT:"")+", draft: "+t[aK],158)],["Cast",R((t[b5]||[])[aY](bd),158)],["Opponents",R((t[az]||[])[aY](bd)||"Nobody to fight in this episode.",158)],["If the player does nothing",R(t[bE],158)],[cq,R("The choice: "+String(t.choice||"")[aC](/^The choice:\s*/i,""),158)],["A sign to show",R("Possible ending: "+t[bV],158)],...a?[[b6,R(a,158)]]:[]]:[[bX,R(e,158)],[bv,s+", Not written yet."],[cq,"Not written yet. Run Plan Season with no input before play."],...a?[[b6,R(a,158)]]:[]]}(e,t,n,a?"":s)[ap](a?[["Rewrite first",aw+t[ac]+" needs a change before play. "+S+" first."]]:[])
await k(game,{trackers:{Episode:{hidden:!0,lasts:cI,fields:o.map(([e,t])=>({kind:bM,label:e,text:t}))}}})}const se=e=>e[ab](e=>e[ay]).map(e=>e[aA])[ab]((e,t,n)=>e&&n[bl](t=>b(t)===b(e))===t),oe=e=>1===e[aa]?cJ+e[0]:"episodes "+(e.at(-1)-e[0]===e[aa]-1?e[0]+" to ":e[au](0,-1)[aY](bd)+aF)+e.at(-1),ie="episodes: list with number, title, place (existing), cast (2-6 exact names), opponents (within reach or []), what_happens (who does what/why, naming cast, built on a One Piece feat, gag, vow, reveal or wonder), if_ignored, choice, cliffhanger. write_these gives beat, cast and fight."
function re(e,t,n){const{homeOf:a,partyNow:s,regions:o,presence:i}=n,r=e=>e?.[a_](e=>{const[a,s]=c(e)[bc](a$)
return n[a1].has(b(a))||s&&(!i[b3](a,n[cr]||t.region)||!n.verified(a))?[]:[s&&(n.refresh(a)||i.today>1)?n[bQ](a,parseInt(s,10),e):e]}),l={...n.live,...e[ax]&&{last_outcome:e[ax]}},u=e[aj],f=u[ab](e=>!e[ay]&&ah!==e[al]),h=u[aa]-f[aa],m=e[aI]?.[ar](bO)
if(!m&&!f[aa])return{...l,done:!0,tell_them:"The season is fully written: "+u[aa]+" episodes. If the current draft no longer fits the last outcome and scene, run Plan Season with replan true.",next_call:null}
const w=f[au](0,4),g=w.map(e=>e[ac]),y=u[ab](e=>e[ay])[a_](e=>e[b5]||[]),_=e=>t=>(e=>!n[a1].has(b(e))&&b(e)!==b(n.pc?.[aH]))(t)&&n.verified(t)&&!i[aB](t)&&!le(t,e,a,s,n.movedTo),v=u[bs](e=>ah!==e[al])?.[ac]||1,S=(e,t)=>n=>_(e)(n)&&(t===v?i[b3](n,e):i.stays(n,e)),x=e=>(o[e]||[]).map(e=>e[0])[ab](_(e)),k=(t.faces||[])[ap](t.opponents_within_reach||[],t[a6]||[]).map(e=>c(e)[bc](a$)[0])[ap](n[cr]?x(n[cr]):[])[ab]((e,t,a)=>e&&!/^Nobody named/[bA](e)&&a[bC](e)===t&&!y[ad](e)&&_(n[cr])(e)&&i[b3](e,n[cr]))[au](0,6),E=w.map(e=>{const a=t.beats?.[e[ac]-1]||{},r=n[cr]||D([T(e[aA])])?.[0],l=(a[bj]||e[b5]||[])[ab](S(r,e[ac])),c=x(r)[ab](S(r,e[ac])),d=c[ab](e=>!y[ad](e))[ap](c,s.map(e=>n.known[e]?.[a4])[ab](p)[ap]((o[bw+t.sea]||[]).map(e=>e[0]))[ab](S(r,e[ac])))
for(const e of d){if(l[aa]>=2)break
l[ad](e)||l[aS](e)}return{number:e[ac],beat:a.beat||e[a7],what_it_is:a[cf]||"",...r&&{place:r},bring_on_stage:i.paired(l),fight:a[b_]||""}}),$=!n.live[bm]&&n[cr]?x(n[cr]).map(e=>i.daysLine(e,n[cr]))[ab](p):[],P={...l,...n[aA]&&{current_place:n[aA]},present:r(n.present),...t.side&&{side:t.side,your_side_here:r(t.your_side_here)},...t[ba]&&{far_above_the_party:r(t[ba])},write_these:E,not_seen_yet:k,...$[aa]&&{comes_and_goes:$[au](0,6)}},C=se(u),A=d(y.map(b))[co],I=C[aa]&&C[aa]<3,j=" The season needs 3 or more places and 6 or more existing people across its episodes"+(I?": use a place other than "+C[aY](aF)+" in these":"")+(A&&A<6?(I?b7:bz)+"bring on "+(6-A)+" more people":"")+bi
if(m){const e=t[ao],a=d([...n[a1]].map(q)),s=n.live[bm]||t[bx]?.[a3](e=>a.has(e)||n.changed.has(e))||e?.who_wants_what?.[a3](e=>n[a1].has(b(e[bc](":")[0])))?null:e
return{...P,canon_storyline:s||null,the_strong_here:r(t[a6]),faces:r(t.faces),shape:t.shape,twist_rolled:t[cK],tell_them:"Write the season and "+oe(g)+b1+(t.side?t.side+by:"")+(s?"This place has a canon storyline, "+s[a4]+" (canon_storyline): build the season on it. ":"")+"Shape: "+t.shape+" season: title, question, power ("+(n.live[bm]?"confirmed person/faction":"from the_strong_here")+", exact name), scheme (step by step if unstopped), twist (named people: "+t[cK]+"), finale (climax and two endings). "+ie+j+" Use research() on the power first. The plan stays with you: your reply to the player is the story alone.",next_call:"Run Plan Season once with "+oe(g)+". Nest title, question, power, scheme, twist and finale inside season."}}return((e,t)=>{const n=e[ab](e=>!1===e?.[ay]&&ah!==e[al])
return n[0]?.[ac]<=t+2?n:[]})(u,v)[0]?{...P,tell_them:h+bG+u[aa]+" episodes are written. Write "+oe(g)+b1+ie+j+" Start from last_outcome and current scene; keep choices open, revise season if needed."+(k[aa]?" Not seen yet this season: "+k[aY](bd)+bi:""),next_call:"Run Plan Season with episodes ("+oe(g)+")."}:{...l,tell_them:"Enough episodes are written. Go on with the story.",next_call:null}}const le=(e,t,n,a,s)=>{if(a[ad](b(e)))return!1
const o=s&&s[b(e)]
if(o)return!!t&&!o[ad](t)
const i=n[b(e)]
return!(!t||!i||i===t||/^At sea/[bA](i))}
function ce(e,s,o,i,r,l){const c={},p={},u=i-o+1
for(const[e,n]of t(s))for(const t of n)c[t[0]]=e
for(const t of[...a(e[aT]),...a(e[a1]||{})])p[b(t)]=t
e[a1]&&(r=r[ab](t=>!e[a1][p[t]]&&(!e[aB]?.has(p[t])||l?.[ad](t))))
const f=(t,n)=>{const a=N(e,t,n)
return null===a?c[t]||(e[aD][t]||[])[9]||null:a},h=(e,t)=>t&&!r[ad](b(e))&&p[b(e)]||null,m=(e,t)=>{const n=[]
for(let a=o;a<=i;a++)f(e,a)===t&&n[aS](a)
return n},w=(e,t)=>{const n=h(e,t),a=n?m(n,t):[]
if(!n||!a[aa]||a[aa]===u)return null
const s=[]
for(const e of a){const t=s[s[aa]-1]
t&&t.to===e-1?t.to=e:s[aS]({from:e,to:e})}return s.map(e=>({from:e[cs],to:e.to===i?0:e.to}))},g=(e,t)=>{const n=w(e,t)
if(!n)return null
const a=1===n[aa]
return[n.map(e=>{const t=e[cs]>o
return t&&e.to?(e.to===e[cs]?"on Day "+e[cs]:bP+e[cs]+" to Day "+e.to)+(a?" only":""):t?bP+e[cs]:"until Day "+e.to})[aY](aF),"cast "+e+" only in an episode played "+n.map(e=>{const t=e[cs]>o
return t&&!e.to?bP+e[cs]+" on":t?"on "+(e.to===e[cs]?"Day "+e[cs]:"Days "+e[cs]+" to "+e.to):"by Day "+e.to})[aY](cL)+bi]},y={}
for(const t of a(e[aT])){if((l||r)[ad](b(t))||e[a1]?.[t])continue
const n=j(e,t,o)
n?.[ar](aZ)&&!e[a1]?.[n[au](5)]&&aN!==f(t,o)&&(y[b(t)]={n:t,escort:n[au](5)})}return{today:o,travel:y,unplaced:e=>{const t=p[b(e)]
return t&&!(l||r)[ad](b(t))&&aN===f(t,o)?t+" is at an unconfirmed location":null},paired:e=>[...d(e[a_](e=>{const t=y[b(e)]?.[cM]
return t&&!(l||r)[ad](b(t))?[e,t]:[e]}))],passage:(t,n,a,s)=>{const o=y[b(t)]
return!o||a[ad](b(o[cM]))||(l||r)[ad](b(o[cM]))||s&&n&&m(o.n,n)[a3](t=>!j(e,o.n,t)?.[ar](aZ))?null:o.n+bH+o[cM]},possible:(e,t)=>{const n=h(e,t)
return!n||m(n,t)[aa]>0},namedIn:e=>n(p)[ab](t=>!r[ad](b(t))&&pe(e,t)),there:(e,t)=>{const n=h(e,t)
return!n||f(n,o)===t},stays:(e,t)=>{const n=h(e,t)
return!n||m(n,t)[aa]===u},daysLine:(e,t)=>{const n=g(e,t)
return n&&e+" is at "+t+by+n[0]+" (canon calendar). "+n[1][aC](/^c/,"C")},castWhen:(e,t)=>{const n=g(e,t)
return n?n[1][aC](/^c/,"C"):""},notToday:(t,n)=>{if(e[a1]?.[p[b(t)]])return t+ye
const a=h(t,n)
if(!a||f(a,o)===n)return null
const s=(w(t,n)||[])[0]
return s&&s[cs]>o?t+" reaches "+n+" on Day "+s[cs]:t+bI+(e=>{const t=f(p[b(e)],o)
return cF===t?"gone from the story":aN===t?"at an unconfirmed location":t?_e(t):"away"})(t)+cu+n}}}const pe=(e,t)=>c(e||"")[bc](t)[a3]((e,n,a)=>n&&(/\p{Lo}/u[bA](t)||!/\p{L}$/u[bA](a[n-1])&&!/^\p{L}/u[bA](e))),de=(e,t,n,a)=>{const s=(e[aD].Luffy||[])[7]
if(!s||!n||!t[ad]("luffy"))return e
const o=r(-1,null==(e.at[s]||[])[1]?-1:e.at[s][1],...(e[aT].Luffy||[])[ab](e=>e[1]<=a).map(e=>e[0]))
return{...e,at:{...e.at,[s]:[n,o]}}},ue=a(_),fe=["number","title","place","cast","opponents",...ue],he=e=>/^No fight/[bA](e)?[]:[(/for example ([^(]+) \(level/.exec(e)||[0,""])[1][ci]()][ab](p),me=(t,n)=>{const a=n?.beats?.[t[ac]-1]?.[bJ]
return{...e(fe[ab](e=>null!=t[e]).map(e=>[e,t[e]])),...a&&{offstage:a}}},we=e=>(e[b5]||[])[au](0,6)[ap]((e[az]||[])[au](0,4)).map(e=>b(T(e))),ge=(e,t)=>(t||[])[ab](t=>!we(e)[ad](b(t))&&ue[a3](n=>pe(e[n],t))),ye=" is gone from the story",_e=e=>/^At sea: /[bA](e)?e[aC](/^At sea: /,"at sea in the "):"at "+e,be=(e,t)=>e[b(t)]?.id||b(t)
function ve(e,t,n){const{known:a,pc:s,P:o,troopsNow:i,homeOf:r,partyNow:l,presence:u}=n,f=[],m=(t,n)=>E(e[t],n)
Q(e[a7],3)&&f[aS]("no title."),!Q(e[aA],3)||aJ===t[al]&&t[ay]&&!t[aA]||f[aS]("no place.")
const w=e[b5][au](0,6).map(e=>E(e,80)),g=d(),y=w[ab](e=>a[b(e)]),v=w[ab](e=>!a[b(e)]),S=(e[az]||[])[au](0,4).map(e=>E(e,80))[ab](p),x=aJ!==t[al],k=we(e),$=ge(e,e[bJ])
for(const e of d(w[ap](S)))n[a1].has(b(T(e)))&&f[aS](T(e)+ye+". Remove them from the cast and opponents."),n.away(e,x)&&f[aS](e+" is away. Choose someone present.")
for(const e of y){const t=be(a,e)
g.has(t)&&f[aS](e+" appears twice. Replace the duplicate."),g.add(t)}(e[b5][aa]>6||g[co]<2||v[aa])&&f[aS]("Cast 2 to 6 people by exact name"+(v[aa]?" (not found: "+v[aY](bd)+cT:"")+bi)
const P=D([T(m(aA,80))])?.[0],C=[...d(y[ap](S[ab](e=>a[b(e)])))],A=C[ab](e=>(x||!n.sceneNow[ad](b(e)))&&le(e,P,r,l,n.movedTo))
A[aa]&&f[aS](A.map(e=>((e,t,n)=>{const a=(n||{})[b(e)],s=(a||[])[ab](e=>cF!==e)
return a?e+(s[aa]?bI+s.map(_e)[aY](" / ")+" during this season (canon calendar)":ye):e+" lives in "+t[b(e)]})(e,r,n.movedTo))[aY](bd)+", not "+P+": cast people of "+P+", the party or people at sea.")
const I=[]
if(P)for(const e of C)if(!A[ad](e))if(aJ===t[al]){const n=u[cU](e,P)
n&&f[aS](n+" (canon calendar); today is Day "+u.today+cV+e+" out of episode "+t[ac]+bi+(u.castWhen(e,P)?by+u.castWhen(e,P):""))}else u.stays(e,P)||I[aS](u.daysLine(e,P)||e+" is not at "+P+" every day of the season (canon calendar).")
const j=d(k.map(u[aB])[ab](p)),N=e=>u.passage(e,P,k,x),W=d(C.map(N)[ab](p))
for(const t of ue){const n=u.namedIn(e[t])[ab](e=>{if(s&&b(e)===b(s[aH])||$[ad](e))return!1
const t=u[aB](e)
if(t)return j.add(t),!1
const n=N(e)
return n?(W.add(n),!1):x?!u.possible(e,P):u[cU](e,P)})
n[aa]&&f[aS](t+" names "+n[aY](aF)+(P?cu+P+(x?" during the season":" today"):", gone from the story")+": write "+t+cv+n[aY](aF)+". For a purely historical reference, list the name in offstage.")}j[co]&&f[aS]([...j][aY](b8)+". Keep them off stage until a scene, the party or a confirmed arrival places them. List historical references in offstage."),W[co]&&f[aS]([...W][aY](b8)+". Keep them together in the cast, remove the passenger or list a purely historical reference in offstage.")
for(const t of ue[ap](a7))/^\s*not written yet/i[bA](c(e[t]||""))&&f[aS](t+' still holds the placeholder "Not written yet": replace it with your own '+t+bi)
for(const t of ue)Q(e[t],_[t])&&f[aS](t+" is too thin ("+_[t]+" characters or more).")
Q(e[aK],_[aK])||!y[aa]||y[a3](t=>b(e[aK])[ad](b(t)[bc](by)[0]))||f[aS]("what_happens names none of its cast: say who does what."),ue[ap](a7)[a3](t=>/\b(invent(ed|s)?|made[- ]up|new (npc|character|person))\b/i[bA](c(e[t]||"")))&&f[aS]("plan no new people: name existing people, or a troop for nameless ones ("+(i[0]?.[1]||"Hired Thug")+").")
const O=J(o,t[ac])
for(const s of S){const o=a[b(s)],r=o?.[bK]||h[bs](e=>b(e[1])===b(s))?.[0],l=n.down[b(s)]
!l||!x&&t[az]?.[ad](s)||c(e[aK])[bc](o[a4])[aY]("@")[bc](/[.!?]/)[a3](e=>e[ad]("@")&&/\b(recover|escap|free|return)/i[bA](e))||f[aS](o[a4]+bI+l+(cg===l?". Name an opponent who has a sheet.":". Choose an opponent who is standing, or write in what_happens how "+o[a4]+" recovers, escapes or is freed.")),null==r?f[aS](o?s+" has no verified level here. Choose a listed opponent or an offered troop.":"opponent "+s+" is neither an existing person nor a troop you were offered."):r>O&&f[aS](s+" is level "+r+", and this episode allows level "+O+" or lower. Keep "+s+" as the power behind it, seen and feared, and field "+(i[0]?.[1]||"a generic troop")+" under a local name.")}return{done:{...t,title:m(a7,80),place:T(m(aA,80)),cast:w,opponents:S,what_happens:m(aK,600),if_ignored:m(bE,300),choice:m("choice",300),cliffhanger:m(bV,300),written:!0},bad:f,notes:I,refs:$}}const Se=e=>e&&e.$slug&&e[af]?e.$slug+"#"+function(e){const t=String(e),n=1+(t[aa]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[aa];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[aa]>>2]|=128<<t[aa]%4*8,a[16*n-2]=8*t[aa]
const s=[],o=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,r=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[aa];e+=16){let t=i,n=r,p=l,d=c
for(let i=0;i<64;i++){const r=i>>4,l=0===r?i:1===r?(5*i+1)%16:2===r?(3*i+5)%16:7*i%16,c=d,u=o[4*r+i%4],f=t+(0===r?n&p|~n&d:1===r?n&d|p&~d:2===r?n^p^d:p^(n|~d))+s[i]+a[e+l]|0
d=p,p=n,n=n+(f<<u|f>>>32-u)|0,t=c}i=i+t|0,r=r+n|0,l=l+p|0,c=c+d|0}return[i,r,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[aY](""))[aY]("")}(e[af])[au](0,8):null,xe={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Plan a season for any place/level. Open with new_arc true, resume with no input, send season/episodes, or check at scene close.",beforeNarrationTrigger:"Episode's Question is No season planned or starts with Skeleton, Plan Season asked for episodes, or the episode ended.",visibility:"gm",input:{new_arc:{type:"boolean",optional:true,description:"Open first/next season."},region:{type:"string",optional:true,description:"Island/country if scene gives none."},reroll:{type:"boolean",optional:true,description:"Reroll unwritten season."},season:{type:"object",optional:true,description:"Season plan.",properties:{title:{type:"string"},question:{type:"string"},power:{type:"string",description:"Exact person/faction name."},scheme:{type:"string"},twist:{type:"string"},finale:{type:"string"}}},episodes:{type:"array",optional:true,description:"Up to 4 episodes.",items:{type:"object",properties:{number:{type:"integer",optional:true,minimum:1,maximum:10},title:{type:"string"},place:{type:"string"},cast:{type:"array",items:{type:"string"},description:"2-6 exact names."},opponents:{type:"array",optional:true,items:{type:"string"}},offstage:{type:"array",optional:true,items:{type:"string"},description:"Afar/historical names only."},what_happens:{type:"string"},if_ignored:{type:"string"},choice:{type:"string"},cliffhanger:{type:"string"},beat:{type:"string",optional:true,description:"Leave out."}}}},check:{type:"object",optional:true,description:"Scene outcome for current episode.",properties:{arc:{type:"string",description:"Copy from episode_check."},episode:{type:"integer",minimum:1},scene_turn:{type:"integer",description:"Copy scene_turn from episode_check."},status:{type:"string",enum:["continues","played","left"],description:"Played once the episode's choice is made, by words or by force. Continues while that choice waits. Left on moving on."},next_fits:{type:"boolean",optional:true,description:"True if drafts still fit outcome and location. False on continues rewrites this episode once, then settles it."},outcome:{type:"string",description:"One sentence of what happened."}}},review:{type:"boolean",optional:true,description:"Open episode check."},advance:{type:"boolean",optional:true,description:"Legacy check."},finish:{type:"boolean",optional:true,description:"Legacy close."},late:{type:"boolean",optional:true,description:"Legacy flag."},situation:{type:"string",optional:true,description:"With replan/abandon: current situation."},replan:{type:"boolean",optional:true,description:"Rewrite current/later episodes."},abandon:{type:"boolean",optional:true,description:"Close active season early (no finale XP)."}},run:async(o,{game})=>async function(game,e,t,n){const a=await n()
if(a[cw]||a.done&&a.update_key||Object.values(t||0)[a3](e=>null!=e))return a
const s=JSON[b$](a)
let o=0
for(let e=0;e<s[aa];e++)o=31*o+s.charCodeAt(e)|0
const i=s[aa]+bi+o,r=game.currentTurn,l=await P(game,!0),c=l[bU]?.["Bare runs"],p=c?.t===r?c.s:{},d=p[e]===i,u=a[cx],f=!u||RegExp("run"+e,"i")[bA](u[aC](/\W/g,"")),h=f?"Nothing more. Write the story.":"Same answer. "+u
if(p[e]===i+"!")throw new Error(h)
return await l[aR]({marks:{...l[bU],"Bare runs":{t:r,s:{...p,[e]:i+(d?"!":"")}}}}),d?{...a,tell_them:h,next_call:f?null:u}:a}(game,"planSeason",o,async()=>{const _=Date.now(),$=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[aA]?.file?.[am]&&(await C(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,$))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await async function(game){const e="Script Data - Season Tables",t=e=>"string"==typeof e&&""!==e[ci](),n=e=>s(e)&&2===e[aa]&&e.every(t),a=(e,t)=>s(e)&&e[aa]>0&&e.every(t)
let o=null
try{o=y(await x(game).get(e))}catch(e){o=null}o&&a(o.PLACES,e=>s(e)&&t(e[0])&&t(e[1])&&s(e[2])&&e[2].every(t))&&a(o.TROOPS,e=>s(e)&&Number.isInteger(e[0])&&t(e[1])&&t(e[2]))&&a(o.SHAPES,n)&&a(o.TWISTS,t)&&a(o.BEATS,n)||u(cp+e+aW),({PLACES:f,TROOPS:h,SHAPES:m,TWISTS:w,BEATS:g}=o)}(game)
const N=await async function(game,e){const t=e[aD][bs](e=>e.isPlayer),n=xe[t?.file?.[am]]
if(!n||e.travel||e[bR][a3](e=>aO===e[a4]))return null
const[a,s,o,i="Location"]=n,r=(t,n)=>e[bR][bs](e=>e[a4]===t)?.[bY][bs](e=>e[bQ]===n),l="Set the opening in "+a+cN+s+" with "+o+a2,c=r("Do first","Now")?.[bM],p="Place "+t[a4]+cN+s+" in "+a+a2,d=c===l||c===p,u="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[aA]?.file?.[am]
if(!d&&(game.currentTurn>1||!r(bo,"Main quest")?.items?.[a3](e=>"Decide what to do about the trouble in front of you."===e[bM]&&(!e.state||"open"===e.state))))return null
if("Not set"!==r(bo,aV)?.[bM]||"No season planned."!==r("Episode",bX)?.[bM]||"Not established"!==r("Next canon event","Event")?.[bM])return null
const f=await game.files(i).get(a)
if(!f)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const h=e[aA]?.file?.[am]!==f[af]
if(h&&!u)return null
const m=e[aD][bs](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e.file?.[am]),w=cO===o?null:await game.files("Character").get(o)
if(!w&&cO!==o)return{tell_them:"Find the original Character file for "+o+" before opening at "+a+bi}
const g=e[aD][a3](e=>w?e.file?.[am]===w[af]:e[a4]===o),y=!h&&!m&&g
if(y&&(t.area===s||c===p||!t.area&&!e.map&&d))return null
const _=[],b=(e,t,n)=>_[aS]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aD,m[a4]),h&&b("set",aA,Se(f)),!h&&g||b("add",aD,{...w?{id:Se(w)}:{name:o,what:"A deckhand on a moored pirate launch"},position:s,how:cr,side:"Rika"===o?"ally":"neutral"}),(h||t.area!==s)&&b("set","people["+t[a4]+"].position",s)
const v=y?p:l
return c!==v&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:cI,fields:[{kind:bM,label:"Now",text:v}]}}}),{tell_them:"Open in "+a+cN+s+" with "+o+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[b$]({edits:_})+cT}}(game,$)
if(N)return N
const X=await game.playerCharacter(),J=X?.[bK]||1,ie=$[bR]||[],fe=e=>ie[bs](t=>t[a4]===e),_e=fe(bo),ke=(fe("Party")?.[bY]?.[bs](e=>cS===e.kind)?.[cd]||[]).map(({ref:e})=>({name:e?.[a4],file:e})),Te=ke.map(e=>b(e[a4])),Ee=(e=>new Set((e[bR]?.[bs](e=>"Split Party"===e[a4])?.[bY]||[])[a_](e=>e[cd]||[])[ab](e=>!e[bY]?.[a3](e=>"Whereabouts & Task"===e[bQ]&&/^with the party/i[bA](e[bM]||""))).map(e=>String(e.ref?.[a4]||"")[bh]())))($),$e=Te[ab](e=>!Ee.has(e)),Pe=$[aD][ab](e=>e.isPlayer||e.of||e.what||[bN,"npc"][ad](e.file?.[a0])),Ce=Pe.map(e=>e[a4]),Ae=Ce.map(b),Ie=$e[ap](Ae),je=D([$[aA]?.[a4],$[aA]?.within]),Ne=(await P(game,!1)||{})[bU]||{},We=Ne.Season||Ne[aG],Oe=(e,t)=>((game,e,t)=>async function(game,e,t,n){const a=await P(game,!0),s={...a&&a[bU]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aR]({[e]:s})}(game,bU,e,t))(game,e,t),Re=(e=>{const t=e&&e.time
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i.exec(String(t&&(t[bQ]||t)||""))||[0,1])[1])})($),De=We?.[a4]||(Me=_e,c(Me?.[bY]?.[bs](e=>aV===e[bQ])?.[bM]||"")[ci]()),Le=[De][ap]([...De.matchAll(/\s+[—–|;,&-]\s+|\n/g)].map(e=>De[au](0,e.index)).reverse()).map(e=>e[ci]())[ab](e=>e&&!/^not set$/i[bA](e))
var Me
let Fe=We?await async function(game,e){const t=e&&e.Season,n=([][bs](e=>bo===e[a4])||{})[bY]||[],a=t&&t[a4]?t[a4]:String((n[bs](e=>aV===e[bQ])||{})[bM]||"")[ci]()
return!a||/^not set$/i[bA](a)?null:game.files("Arc").get(a)}(game,{Season:We}):null
for(const e of We?[]:Le[au](0,4))if(Fe=await game.files("Arc").get(e),Fe)break
const qe="active"===Fe?.[al]&&Fe[aj]?.[aa]?Fe:null,ze=qe?.[af],Ue=qe?.[aH],Xe=qe&&Ne[ak]?.arc===ze?Ne[ak]:null,Be=()=>te(game,qe,X,Ne),Ke=!Fe,Je=Fe&&b(Fe[aH])===b(De),Qe=Je&&[cP,cy][ad](Fe[al])
null==o[a8]||(o[bp]||o[bS])&&E(o[a8],400)||u("Give a played situation with replan or abandon true.")
const Ge=o[bF]||o[aj]||o[cz]||o.advance
if((o[bp]||o[bS])&&(Ge||o[bB]||o.finish||o[cA]||o[bp]&&o[bS])&&u("Send replan or abandon alone with optional situation."),o.check){if((Ge||o.finish||o[cA]||o[bp]||o[bS])&&u("Send check alone; review current episode before changing the plan."),!Je||b(o.check.arc)!==b(Fe[aH]))return{tell_them:"Check is for another Arc. Copy arc from Do First's episode_check."}
if(Qe)return{tell_them:"That Arc has already closed."}}const Ve=(o.finish||o[cA])&&Ne[aG]||null
if(o.finish){const e=Fe?.[aj]?.at(-1)
if(Je&&e?.[ay]&&!Fe[aj][a3](e=>ah!==e[al])||u("Finish playing the named season's finale before closing it."),Qe&&Ve?.arc!==Fe[af])return{tell_them:"The season is already closed.",next_call:v+bi}
const t=Ve?.arc===Fe[af]?Ve:{arc:Fe[af],name:Fe[aH],episode:e[ac]||Fe[aj][aa],unit:e[az]?.[aa]&&!o.late?b0:cQ},n=[],a=()=>({tell_them:n[aY](by),run_again:ai})
if(!t.closed){const s=q(Fe[aH])
for(let e=t;;){const t=await scripts.awardXP(e.episodePaid?{unit:"arc",label:Fe[aH]}:{unit:e.unit,label:aw+e[aX],transaction_key:s+"-ep-"+e[aX]})
if(n[aS](t[a9]),t[cw])return a()
if(e.episodePaid)break
if(e={...e,episodePaid:!0},await Oe(aG,e),Date.now()-_>1200)return a()}Qe||await Fe[aR]({status:cP,resolved_day:Re,summary:"Finale played: "+e[a7]+".\n"+R(Fe[ax],300)}),await Oe(aG,{...t,episodePaid:!0,closed:!0})}return null!=t.offered?{tell_them:"The season is closed and the World Update choice has been offered."}:{tell_them:n[ap](Fe[aH]+" is closed.")[aY](by),next_call:ai}}if(o[cA]){if(Ve){const e=(X?.scene_state?.[cB]||[])[ad](b2+Ve.update_key+":no")
null!=Ve.offered&&(e||Ve.done)||u("Open the next season after the finale's World Update choice. Follow Do First.")}(Ge||o[bB]||o.late||o[bp]||o[bS])&&u("Open a new Arc in its own call with new_arc true. For the current Arc, repeat your call without new_arc."),Ke||Qe||(qe&&u("New Arc refused. Keep the current episode. "+S+" to resume planning."),u("New Arc refused: "+Fe[aH]+bI+Fe[al]+br))}else qe||u("No planned season is running"+(Ke?b8+v+" to open the first Arc. Follow its next_call.":bz+Fe[aH]+(Qe?" has closed. "+v+bi:bI+Fe[al]+br)))
let He=null
if(qe?.notes)try{He=i(qe.notes)}catch(e){He=null}if(o[bS]){fe(aO)&&u("Finish the fight before closing the season.")
const e=E(o[a8],400)||qe[ax]||"",t=qe[aj][ab](e=>ah===e[al])[aa]
await qe[aR]({status:cy,resolved_day:Re,currentSituation:e,summary:"Closed early after episode "+t+bG+qe[aj][aa]+bi+(e?"\n"+R(e,260):"")})
const n=await P(game,!0),a={...n[bU]||{}}
for(const e of[ak,ag,aP,aL])delete a[e]
return await n[aR]({marks:a}),await k(game,{trackers:{Episode:{hidden:!0,lasts:cI,fields:[{kind:bM,label:bv,text:"Closed early. "+v+bi}]}}}),{season:Ue,abandoned:!0,tell_them:Ue+" closed early (no finale XP). "+v+bi,next_call:v+bi}}o[bp]&&fe(aO)&&u("Finish the fight before replanning.")
const Ze=!qe||fe(aO)||Object.values(o)[a3](Boolean)||Xe?.[b4]?null:Ne[ag]
if(o.check||o[bB]||o.advance||Ze&&!Ze[bT]&&Ze.arc===Ue&&qe[aj][a3](e=>e[ac]===Ze[aX]&&e[ay]&&ah!==e[al])){fe(aO)&&u("A fight is still open. If no foe stands, run Fight with {} and follow its next_call: a new episode_check comes. If foes still fight, play on; the check waits.")
const e=qe[aj],t=e[bl](e=>ah!==e[al]),s=o.check,i=game.currentTurn||0,r=Xe||{},l=r.calls||{},c=r[b4],f=(e,t=r.redo||null)=>Oe(ak,{arc:ze,calls:l,rewrite:e||null,redo:t}),h=async(e,t,s)=>{const o=Ie[ap](b(qe[bb])),i=(e,t,n)=>n[bC](e)===t,r=e=>!Ae[ad](b(e))&&(Ee.has(b(e))||Te[ad](b(e))),l=e[b5]||[],c=e[az]||[],u=(t?s?s.out:[]:l[ap](c))[ab]((e,t,n)=>i(e,t,n)&&r(e)),f=Re,[h,m]=D([T(e[aA])])||[],w=je?.[0],g=de(await I(game),Ie,w,f),y=m&&g[cl][co]?await M(game,m):null
y&&O(g,y[cC],f)
const _=ce(g,{},f,f+8,o,Ie),v=we(e),x=ge(e,He?.beats?.[e[ac]-1]?.[bJ]),k=e=>_[aB](e)||_.passage(e,h,v,!1),E=e=>k(e)||_[cU](e,h),$=d(a(g[a1]).map(b)),P=l[ap](c[ab](e=>!t||$.has(b(e))||k(e)))[ab]((e,t,n)=>i(e,t,n)&&!u[ad](e)),C=P[ab](E),A=ue[a_](t=>_.namedIn(e[t]))[ab](e=>!x[ad](e)&&(!t||$.has(b(e))||k(e))),j=[...d(A[ap](s?.out||[]))][ab](e=>!P[ap](u)[a3](t=>b(t)===b(e))&&E(e)),N=u[ap](C,j),W=C[ap](j).map(E)
if(!N[aa])return null
const R=[u[aa]?u[aY](aF)+(u[aa]>1?" are":" is")+" not with the party":"",W[aa]?W[aY](aF)+" (today is Day "+f+cT:""][ab](p)[aY](b7),L=d(a(g[aD]).map(b))
let F=[]
if(m)try{const e=y||await M(game,m)
for(const t of n(e[cC]))for(const e of t)L.add(b(e[0]))
F=(e[cC][h]||[]).map(e=>e[0])}catch(e){if(e&&e.code)throw e}const q=e=>e&&L.has(b(e))&&!(X&&b(e)===b(X[aH]))&&!N[a3](t=>b(t)===b(e))&&!E(e)
let z=l[ap](Ce)[ab](q)
z[aa]<2&&(z=z[ap](F[ab](q))),z=z[ab]((e,t,n)=>n[bl](t=>b(t)===b(e))===t)[au](0,6)
const U=" Cast needs 2 or more people."+(z[aa]?" These can stay: "+z[aY](bd)+bi:""),B=e[ay]?" Rewrite episode "+e[ac]+bz+R+cV+N[aY](aF)+" out of its cast, opponents, what_happens, if_ignored, choice and cliffhanger."+U+" Then run Plan Season with episodes holding only episode_to_rewrite.":" Episode "+e[ac]+" is not written yet: "+R+b8+S+". Then send episode "+e[ac]+" in episodes without "+N[aY](aF)+bi+U,K=N[ab](e=>k(e)&&!r(e))
return{n:e[ac],text:B,out:N,...K[aa]&&{passengers:K}}},m=av,w=e=>({episode_to_rewrite:me(e,He)})
if(s&&e[a3](e=>e[ac]===s[aX]&&ah===e[al])){const t=c&&e[bs](e=>e[ac]===c.n&&ah!==e[al]&&e[ac]>s[aX]),n=!t&&ne(e,!1)?await Be():""
return{tell_them:aw+s[aX]+" is already settled."+(t?c[bM]:n?a5+n:""),...t&&t[ay]&&w(t),next_call:l[s[aX]]||null}}if(t<0)return{tell_them:"Every episode of "+Ue+" is played. Close the season.",next_call:ai}
const g=e[t][ac],y=await C(game,ag)
let _=y?.arc===Ue&&y[aX]===g?y:null
const v={season:Ue,episode:g},x=e=>({episode_check:{arc:Ue,episode:g,scene_turn:_.turn,...e},...H(qe,g,_)})
if(!s)return o[bB]&&y?.arc===Ue&&y[bT]&&(y.answeredOn??y.turn)===i?{tell_them:aQ}:(o[bB]&&(!_||_[bT]&&_.turn<i)&&(_={arc:Ue,episode:g,turn:i,place:$[aA]?.[a4]||"At sea",source:"scene"},await Oe(ag,_)),_&&!_[bT]?{...x(),tell_them:"Give status and outcome from play.",next_call:(Ye={..._,draft:x()},"Run Plan Season with check "+JSON[b$]((e=>({arc:e.arc,episode:e[aX],scene_turn:e.turn,status:"<played, continues or left>",...e.draft.next_draft&&{next_fits:"<true only if next_draft still follows>"},outcome:"<what happened>"}))(Ye))+bi)}:{tell_them:o[bB]?aQ:"No check waits now. Play on."})
s[aX]!==g&&u("The current episode is "+g+". Check that episode with its own played outcome."),e[t][ay]||u(aw+g+" is unwritten. "+S+", then write the episode before settling it.")
const k=c&&c.n===g?c:null
if(_&&_[bT]&&_.turn===s.scene_turn&&k)return{...v,...w(e[t]),tell_them:"This check is already answered. Episode "+g+ch+k[bM],next_call:m}
if(!_||_.turn!==s.scene_turn||_[bT])return{tell_them:"That scene check is already answered or out of date. Follow Do First's current episode check."}
const P=_[bW]||!/^\W*what happened\W*$/i[bA](s[bW])&&E(s[bW],400),j=r.redo===g,N=(t,n)=>ae(game,qe[aI],t,e[aa],n,P)
if(P||u("Include one sentence about what happened in the played scene."),b_===_.source&&bq===s[al]&&null==s[cD]&&e[au](t+1)[a3](e=>e[ay]))return _[bW]||(await qe[aR]({currentSituation:P}),await Oe(ag,{..._,outcome:P})),{episode:g,...x({status:bq,outcome:P}),next_call:"Run Plan Season with check. Copy episode_check and set next_fits true only if the current and later drafts still follow the fight. Otherwise set it false"+(j?": that ends this episode as played.":bi)}
const W={..._,handled:!0,answeredOn:i},R=bq===s[al]&&!1===s[cD],L=R&&e[t+1],F=L&&j
if(L&&!F){const n=Y(e,He,null,J)
return await qe[aR]({...n,currentSituation:P}),await f(null,g),await Oe(ag,W),await N(n[aj][t]),{...v,tell_them:"The choice stays open. Rewrite this episode and its consequences from the played outcome.",next_call:S+bi}}if(bq===s[al]&&!F){const n=ne(e,!0)?await Be():"",a=n?null:await h(e[t],!0,k)
qe[ax]!==P&&await qe[aR]({currentSituation:P}),await Oe(ag,W)
const s=function(e,t,n,a,s){return e&&t&&n&&e.arc===t[af]&&e.ep===n[ac]?e:{arc:t?.[af],ep:n?.[ac],day:1===n?.[ac]&&t?.[cj]?t[cj]:a,turn:s||0,cont:0,lastTurn:0,cued:null}}(Ne[aP],qe,e[t],Re,_.turn||i),o=_.turn||i
let r={...s,cont:s.lastTurn===o?s.cont:(s.cont||0)+1,lastTurn:o},l=""
if(!n&&!a){const n=T(e[t][aA]),a=$[aA]?.[a4]||"",s=D([n])?.[0],o=je?.[0],c=!(!n||a&&(q(n)===q(a)||s&&o&&q(s)===q(o))),p=(e=>["ship",bZ][ad](e[aA]?.file?.[a0]))($),d=$[aA]?.file,u=p?(e=>e?.[bY]?.[bs](A)?.[cd]||[])((e=>e[bR][bs](e=>"On Ship"===e[a4]))($)):[],f=e=>e.catch(e=>{if("LIMIT_EXCEEDED"===e?.code)throw e
return null}),h=p&&1===u[aa]&&d?.[am]?bZ===d[a0]?(await f(game.files("Ship Compartment").get(d)))?.ship?.[am]:d[am]:"",m=!!h&&h===(await f(game.files("Ship").get(u[0].ref)))?.[af],w=function(e,t,n,a,s){const o=e.cued,i=o?o.day:e.day,r=(e.cont||0)-(o?.cont||0),l=o?o.turn:e.turn,c=i>0?n-i:0
if(!(c>=1||r>=2||l>0&&a-l>=12))return null
const p=(o?.n||0)+1,d={...e,cued:{day:n,turn:a,cont:e.cont||0,n:p}},u=aw+t[ac],f="run Plan Season with replan true."
if(s.away)return{next:d,cue:u+" open since Day "+e.day+" (at "+(s[aA]||"sea")+"): "+(s.aboard&&!s.ownShip?"land at "+s.site+", captain acts, or ":"move to "+s.site+cL)+f}
const h=c>=1?c+"d":r>=2?r+"x":"6+ replies"
return{next:d,cue:u+(p>=2?" still stalled ("+h+"): resolve or "+f:" stalled ("+h+"): shift on stage (NPC acts, deadline, or 'If the player does nothing'"+(t[bE]?bz+String(t[bE])[au](0,90):"")+").")}}(r,e[t],Re,i,{away:c,aboard:p,ownShip:m,place:a,site:n})
w&&(r=w.next,l=w.cue)}return await Oe(aP,r),n||!a&&!k||await f(a),await N(e[t],a),{...v,...n?{next_call:ee}:a&&{...w(e[t]),next_call:m},...l?{story_momentum:l}:{},tell_them:"The situation is recorded. Episode "+g+ch+(n?by+n:a?a[bM]:R?" next_fits was not used: only replan true rewrites the last episode. Play the scene.":"")}}const z=e.map((e,n)=>n===t?{...e,status:ah,what_happens:P,choice:"",cliffhanger:"",if_ignored:"",...b9===s[al]&&{cast:[],opponents:[]}}:n===t+1?{...e,status:aJ}:e),U=z[t+1]&&(b9===s[al]||!0!==s[cD]),B=U?Y(z,He,null,J):{episodes:z},K=b9===s[al]&&t>0&&ah===e[t-1][al]&&e[t-1][aA]&&!(e[t-1][b5]||[])[aa],Q=B[aj],G=Q[t+1],V=q(Ue)+"-ep-"+g,Z=(e[t][az]?.[aa]||He?.beats?.[t]?.fought)&&b9!==s[al]?b0:cQ,te="Run Award XP with unit "+Z+", label Episode "+g+" and transaction_key "+V+bi,se=G?te:ai,oe=G&&!U&&ne(Q,!1)?await Be():"",ie=!G||U||oe?null:await h(G)
if(ie&&(ie[bM]=ie[bM][aC](/^ Rewrite/," After Award XP, rewrite")[aC](/^ Episode (\d+) is not written yet/," After Award XP: episode $1 is not written yet")),await qe[aR]({...B,currentSituation:P,summary:"Season, episode "+(G?.[ac]||g)+bG+Q[aa]+bi}),await Oe(ak,{arc:ze,calls:{...l,[g]:se},rewrite:ie}),await Oe(ag,W),await Oe(aP,{arc:ze,ep:G?G[ac]:g,day:Re,turn:i,cont:0,lastTurn:0,cued:null}),!G){const e=await scripts.awardXP({unit:Z,label:aw+g,transaction_key:V})
return await Oe(aG,{arc:ze,name:Ue,episode:g,unit:Z,episodePaid:!e[cw]}),{season:Ue,played:g,tell_them:e[a9]+" The finale is settled. World Update closes the season and offers its card.",next_call:se}}await N(G,ie)
const re=oe?a5+oe:ie?ie[bM]:""
return{season:Ue,played:g,episode:G,...ie&&G[ay]&&w(G),tell_them:aw+g+" is settled"+(F?" as played: it was rewritten once already":"")+". The Episode tracker shows episode "+G[ac]+bd+G[a7]+bi+re+(G[ay]||re?"":a5+S+" and write it before play.")+(K?" Two skipped episodes in a row: bring trouble on stage next, or run Plan Season with abandon true.":""),next_call:te}}var Ye
const et=X?.points?.technique?.remaining
if(X&&!o[bF]&&!o[aj]&&!o[bp]&&et>0&&!(X.technique_view||[])[a3](e=>e&&"learned"===e.grant_source&&c(e[a4]||"")[bh]()[ar](c(X[aH])[bh]()+":")))return{refused:!0,next_call:"Run Build Technique with character "+X[aH]+bi,tell_them:X[aH]+" has no moves yet. Follow next_call first."}
let tt=o[bp]?je:D([He?.region,$[aA]?.[a4]])
if(!tt){const e=await game.currentLocation()
e&&(tt=D([e[aH]][ap]((e.tags||[]).map(T))))
for(const t of tt?[]:await x(game).getMany(["Index - Places 1","Index - Places 2"])){const n=b(c(t?.[cb]||"")),a=n[bC]("- place | "+b(e?.[aH]||$[aA]?.[a4])+" [")
if(a<0)continue
const s=c(t[cb])[au](a,n[bC]("\n",a)<0?void 0:n[bC]("\n",a))[bc](" | ")
tt=D(c(s[6]||"")[bc](";")[au](0,1)[ap](c(s[2]||"")[bc](";").map(T),c(s[3]||"")[bc](by).map(T)))
break}tt||(tt=D([await C(game,"Known place")]))}tt||(tt=D([T(E(o.region,60)),T($.travel?.to),o[bp]&&He?.region])),tt||u("Which country or island is this season set in? Read the current Location and its parent. Run Plan Season again with region set to one of these names. "+f.map(e=>e[0])[aY](bd)+bi)
const[nt,at]=tt,{regions:st,factions:ot,storylines:it,roving:rt}=await M(game,at),lt=b(o[bF]?.[bD]||qe?.[bb]),ct=Ie[ap](lt),pt=Re,dt=de(await I(game),ct,je?.[0],pt),ut={},ft={...st}
for(const[e,n]of t(function(e,t,n,a){O(e,t,n)
const s={},o={},i={},r=Object.keys
for(const[e,n]of Object[cd](t))for(const t of n)s[t[0]]=e,o[t[0]]=t
for(const l of new Set([...r(e[aT]),...r(e[a1]||{})])){const r=W(e,l,n,a)
if(1===r[aa]&&null===r[0])continue
const c=r.map(t=>null===t?s[l]||(e[aD][l]||[])[9]||null:t)[ab](Boolean)
i[l]=c,s[l]&&!c[ad](s[l])&&(t[s[l]]=t[s[l]][ab](e=>e[0]!==l))
let p=o[l]||e[aD][l]?.[au](0,8)
const d=j(e,l,n)
p&&d&&(p[6]||e[aT][l]?.[a3](e=>/^with /[bA](e[2])))&&(p=[...p[au](0,3),"",d[ar](aZ)?"Travelling "+d:"See their sheet.",[],"",p[7]],s[l]&&(t[s[l]]=t[s[l]].map(e=>e[0]===l?p:e)))
for(const e of c)p&&t[e]&&!t[e][a3](e=>e[0]===l)&&(t[e]=t[e][ap]([p]))}return i}(dt,st,pt,pt+8)))ut[b(e)]=n
if(lt&&![...dt[aB]][a3](e=>b(e)===lt)&&!a(dt[a1])[a3](e=>b(e)===lt)){delete ut[lt]
for(const[e,n]of t(ft)){const t=n[bs](e=>b(e[0])===lt)
t&&!st[e][a3](e=>b(e[0])===lt)&&(st[e]=st[e][ap]([t]))}}const ht=Object.create(null)
for(const e of n(st))for(const t of e)ht[b(t[0])]=F(t)
for(const[e,n]of t(dt[aD]))ht[b(e)]||dt[a1][e]||!Ie[ad](b(e))||(ht[b(e)]=F(n))
for(const e of n(ft))for(const t of e)dt[aB].has(t[0])&&ct[ad](b(t[0]))&&(ht[b(t[0])]=F(t))
const mt={}
for(const[e,n]of t(st))for(const t of n)mt[b(t[0])]=e
const wt=h[ab](e=>e[0]<=J+3)[cH]((e,t)=>t[0]-e[0]),gt=ce(dt,ft,pt,pt+8,ct,Ie),yt={},_t=d([...dt[aB]].map(q)),bt=je?.[1]===at?je[0]:null,vt=[...d([$[aA]?.[a4],je?.[0]||nt].map(q))][ab](e=>dt[cl].has(e))
if(vt[aa]){const e=await game.files("Location").getMany(vt)
yt[bm]=e.map((e,t)=>(e?.[aH]||vt[t])+" — "+R(e?.currentState||"Check the current Location file.",300)),yt.local_rule="Confirm which locals remain. If too few fit, show visitors arriving or set the episode elsewhere."}const St=Ne[aL],xt=o[bp]?await te(game,qe,X,Ne,!0):St?.arc===qe?.[af]&&St?.out,kt=(e,t)=>!Ie[ad](b(e))&&(!t&&Ee.has(b(e))||xt===b(e)),Tt=e=>vt[aa]?Ie[ad](b(e)):!kt(e)
for(const[e,n]of t(dt[aT])){const t=dt.at[dt[aD][e]?.[7]];(n[a3](e=>dt.wait.has(e[3]))||t&&!gt[b3](e,nt))&&_t.add(q(e))}const Et=n(gt.travel)
Et[aa]&&(yt.travelling_together=Et.map(e=>e.n+bH+e[cM]+". Keep them together until their next stop.")),dt[bB][aa]?yt[bf]="Run Next Canon Event with no input. Rule on "+dt[bB][0]+" before relying on its consequences.":dt[cm][aa]?yt[bf]="Keep "+dt[cm][0]+" open until it comes due. Its outcome is unconfirmed.":dt.local[aa]?yt[bf]="Check "+dt.local[0]+" before planning its consequences. Wait for a ruling.":dt.wait[co]&&(yt[bf]="The outcome of "+[...dt.wait][0]+" is unconfirmed.")
const $t=(st[bt||nt]||[]).map(e=>e[0])[ab](e=>gt[b3](e,bt||nt)),Pt=e=>!!dt[a1][e]||X&&b(e)===b(X[aH])
vt[aa]&&(yt[aU]=(st[bw+at]||[])[ab](e=>!(dt[aT][e[0]]||Pt(e[0])||ct[ad](b(e[0]))||Ee.has(b(e[0]))||bL===e[6]))[au](0,6).map(e=>e[0]))
const Ct=[...dt[aB]][ab](e=>dt[aD][e]?.[9]===nt&&!vt[aa]||ct[ad](b(e))),At=(o[aj]||[])[au](0,8),It=At[a_](e=>e[b5][au](0,6)).map(e=>E(e,80)),jt=[...d([...It,...Ct,...Et.map(e=>e.n),...Ce,...$t])][ab](e=>(ht[b(e)]||Ct[ad](e))&&!Pt(e)&&(Tt(e)||Ct[ad](e)))[au](0,10),Nt=jt[aa]?await game.files("Character").getMany(jt):[]
for(const e of Nt)if(e){const t=e[aH],n=ht[b(t)],s=dt[aD][t]?.[4]??n?.doing
if(a1===e[aE]&&(dt[a1][t]=!0),n&&!dt[aB].has(t)&&!dt[aT][t]?.[a3](e=>e[2][ar](aZ))){const s=a(ot)[bs](t=>ot[t]===e[bg]?.[am])||""
n[aM]!==s&&(n[aM]=s,_t.add(q(t)))}e[a8]&&R(e[a8],110)!==s&&(_t.add(q(t)),(yt.right_now||=[])[aS](t+" — "+R(e[a8],190)))}const Wt=(e,t,n)=>{const a=ht[b(e)],s=dt[aB].has(e)?"":a?a[aM]:c(n||"")[bc](cT)[0][bc](bd)[1]
return e+a$+t+(s?bd+s:"")+cT},Ot=e=>_t.has(q(e))||dt[aT][e]&&(pt>1||dt.at[dt[aD][e]?.[7]]||dt.wait[co]||dt.off[co]||ct[ad](b(e))),Rt={live:yt,verified:Tt,refresh:Ot,label:Wt,changed:_t,place:$[aA]?.[a4],present:Ce,here:bt,homeOf:mt,partyNow:$e,regions:st,pc:X,movedTo:ut,dead:d(a(dt[a1]).map(b)),presence:gt,known:ht,P:J,troopsNow:wt,sceneNow:Ae,away:kt}
if((Rt[a1][co]||_t[co])&&He?.[ao]&&!He[bx]){const e=await game.files("Adventure").get(He[ao][a4])
e?He[bx]=G(e):He[ao]=null}if(o[bF]||o[aj]){if(!He)throw K("edit")
const s=qe[aI]?.[ar](bO)
s&&!o[bF]&&u("Write the season first: run Plan Season with season and episodes, as its last result asked. Nothing was saved.")
const i=qe[aj],r=[],l={},c=o[bF]?e([a7,aI,bD,ca,cK,cE].map(e=>[e,E(o[bF][e],{title:80,question:200,power:80,scheme:600,twist:300,finale:400}[e])])):null
if(c){const e=n(ht).map(e=>e[a4])[ap](a(ot))[ab](e=>pe(T(c[bD]),e))
c[bD]=e[bs](t=>e.every(e=>t[ad](e)))||c[bD],Q(c[a7],4)&&r[aS]("title is missing."),Q(c[aI],20)&&r[aS]("question: write the one question the season answers."),Q(c[bD],2)&&r[aS]("power: name the person or faction behind the trouble, by exact name.")
const t=gt[aB](T(c[bD]))
t&&r[aS](t+". Choose a confirmed power."),Rt[a1].has(b(T(c[bD])))&&r[aS](c[bD]+ye+". Choose a living power."),Q(c[ca],120)&&r[aS]("scheme is too thin: say what that power does, step by step, if nobody stops it (120 characters or more)."),Q(c[cK],40)&&r[aS]("twist: write the twist with the names it is about."),Q(c[cE],80)&&r[aS]("finale: say how it comes to a head and two ways it can end.")}const h=[],m=[],w=[],g=[],_=Xe?.[b4]
c||At[aa]||u("episodes is empty. "+S+" to see which episodes to write, then send them as a list."),await async function(game,e,n,a,s,o,i){for(const{name:t,file:n}of a[ap](s)){const a=b(t)
e[a]?.id===n?.[am]&&e[a]||(e[a]={name:n?.[a4]||t,id:n?.[am],type:n?.[a0]})}const r=[...d(n.map(b))],l=d()
for(const t of[bk,"NPC"]){const n=r[ab](t=>t&&!e[t])
if(n[aa]>24&&u("Too many names to check. Send up to four episodes at a time."),!n[aa])break
for(const a of await game.files(t).getMany(n))if(a&&a1!==a[aE]){const n=b(a[aH])
e[n]||={name:a[aH],id:a[af],type:a.$fileTypeSlug},bk===t?l.add(a[af]):a.home&&(i[n]=D([T(a.home.slug)])?.[0])}}if(l[co]){const e=[...d(f.map(e=>e[1]))][ab](e=>e!==o).map(L)
for(const n of await x(game).getMany(e))for(const[e,a]of t(y(n)[cC]))for(const t of a)l.has(t[7])&&(i[b(t[0])]=e)}}(game,ht,It,ke,Pe,at,mt)
const v=[...d(At[a_](e=>e[az]||[]).map(e=>ht[b(e)])[a_](e=>e?.[bK]?e[a4]:[]))]
Rt.down={},(v[aa]?await game.files("Character").getMany(v):[]).forEach((e,t)=>{const n=b(v[t])
a1===e?.[aE]?Rt[a1].add(n):Rt.down[n]=e?e.hp<=0?"down":/^(capt|neut)/[bA](e[aE])&&"held":cg})
for(const e of At){const t=e[ac]?i[bs](t=>t[ac]===e[ac]):i[bs](e=>!e[ay]&&ah!==e[al]&&!h[ad](e[ac]))
if(!t){w[aS]({number:e[ac]||null,fix:e[ac]?"there is no episode "+e[ac]+bi:"every episode is written: give number to rewrite one."})
continue}if(ah===t[al]){w[aS]({number:t[ac],fix:cJ+t[ac]+" is already played: it stays as it was."})
continue}h[aS](t[ac])
const n=ve(e,t,Rt)
if(_&&_.n===t[ac]){const t=(t,n)=>(e[t]||[])[a3](e=>b(T(e))===b(n)),a=n=>[b5,az][ab](e=>t(e,n))[ap](ue[ab](t=>pe(e[t],n))),s=_.out[ab](e=>!_[cc]?.[ad](e)&&!n.refs[ad](e)&&a(e)[aa])
s[aa]&&n.bad.unshift("It still names "+s.map(e=>e+" in "+a(e)[aY](aF))[aY](b7)+b8+_[bM][ci]()[aC](/^After Award XP, r/,"R")[aC](/^After Award XP: e/,"E"))}if(n.bad[aa])w[aS]({number:t[ac],fix:n.bad[aY](by)})
else{l[t[ac]]=n.refs,m[aS](n.done)
for(const e of n.notes)g[aS](aw+t[ac]+bz+e)}}let k=i.map(e=>m[bs](t=>t[ac]===e[ac])||e)
const $=e=>{k=k.map(t=>t[ac]===e?i[bs](t=>t[ac]===e):t)
const t=m[bl](t=>t[ac]===e)
t>=0&&m.splice(t,1)}
if(m[aa]){const e=()=>se(k),t=()=>k[ab](e=>!e[ay]&&ah!==e[al])[aa],n=(t,n)=>w[aS]({number:t[ac],fix:"the season stays in "+e()[aY](aF)+bz+n+" (3 or more places across the season)."})
for(const a of m[au]()[cH]((e,t)=>t[ac]-e[ac])){if(e()[aa]+t()>=3)break
aJ!==a[al]&&(k[ab](e=>e[ay]&&b(e[aA])===b(a[aA]))[aa]<2||($(a[ac]),n(a,"set this one somewhere else")))}const a=m[ab](e=>aJ!==e[al])[cH]((e,t)=>t[ac]-e[ac])
if(a[aa]&&e()[aa]+t()<3){const e=a[0]
$(e[ac]),n(e,"send this one with an earlier episode rewritten by number, each in a new place")}}if(m[aa]&&!k[a3](e=>!e[ay]&&ah!==e[al])){const e=[],t=k[ab](e=>e[ay]),n=d(t[a_](e=>e[b5]||[]).map(e=>be(ht,e)))
n[co]<6&&e[aS]("the season uses only "+n[co]+" existing people: bring someone new on stage here (6 or more across the season)."),t[a3](e=>!(e[az]||[])[aa])||e[aS]("every episode has a fight: this one, or one you rewrite by number, must have no opponents.")
const a=m[ab](e=>!(aJ===e[al]&&i[bs](t=>t[ac]===e[ac])?.[ay]))
if(e[aa]&&a[aa]){const t=a[au]()[cH]((e,t)=>e[ac]-t[ac]).pop()
w[aS]({number:t[ac],fix:e[aY](by)}),$(t[ac])}}const P=(r[aa]?["Season: "+r[aY](by)]:[])[ap](w[cH]((e,t)=>(e[ac]||99)-(t[ac]||99)).map(e=>(e[ac]?aw+e[ac]+bz:"")+e.fix));(r[aa]||!c&&!m[aa])&&u("Not saved ("+P[aa]+" to fix). "+P[aY](by)+" Send "+(c?"season and episodes":"the episodes")+" again with these fixed. Nothing was saved.")
const C=c?c[aI]:qe[aI]
c&&await qe[aR]({question:c[aI],premise:R(c[ca],600),description:R(c[a7]+bz+c[ca],300),summary:c[a7]+": season, episode "+(i[bl](e=>ah!==e[al])+1)+bG+i[aa]+bi,resolution_conditions:[R(c[cE],300)],season_power:c[bD],season_scheme:c[ca],season_twist:c[cK],season_finale:c[cE]})
const A=await async function(game,e,t,n,a,s){const o=e=>[...new Map(e[ab](p).map(e=>[e[am],e])).values()],i=t[ab](e=>e[ay]),r=i[a_](e=>(e[b5]||[])[ap](e[az]||[]))[ap](s||[]),l=r.map(e=>n[b(e)]?.[aM])[ap](s)[ab](p),c=r.map(t=>{const a=n[b(t)]
return a?z(a.type||bN,a[a4],a.id):e.characters?.[bs](e=>e.slug===q(t))}),u=[],f=[]
for(const e of[...d(i.map(e=>e[aA])[ab](p))][au](0,8)){let t=null
try{t=await game.files("Location").get(e)}catch(e){t=null}t?u[aS]({slug:t.$slug||q(t[aH]),referenceId:t[af],fileTypeSlug:"location"}):f[aS](e)}const h={characters:o(c)[au](0,24),factions:o(l.map(e=>z(aM,e,a[e])))[au](0,8)}
return u[aa]&&(h.locations=o(u),h.location=h.locations[0]),{fields:h,missing:f}}(game,qe,k,ht,ot,c?c[bD]:qe[bb])
let I=!1
for(const e of m){const t=He.beats?.[e[ac]-1],n=l[e[ac]]
t&&(n[aa]||t[bJ])&&(I=!0,n[aa]?t[bJ]=n:delete t[bJ]),t&&_?.n===e[ac]&&i[e[ac]-1][az]?.[aa]&&(I=t.fought=!0)}m[aa]&&Ne[aq]&&await Oe(aq,null),await qe[aR]({episodes:k,...A[bY],...I&&{notes:V(He)}})
const j=_&&m[a3](e=>e[ac]===_.n)
j&&await Oe(ak,{...Xe,rewrite:null})
const N=k[bs](e=>ah!==e[al])
N&&await ae(game,C,N,k[aa],_&&!j&&_.n===N[ac],qe[ax])
const W=re({...qe,question:C,episodes:k},He,Rt),O=(c?[bF]:[])[ap](m[aa]?[oe(m.map(e=>e[ac])[cH]((e,t)=>e-t))]:[]),M=[...d(m.map(e=>e[aA])[ab](e=>A[cg][ad](e)))],F=g[ab](e=>m[a3](t=>e[ar](aw+t[ac]+":"))),U="Saved: "+O[aY](aF)+b8+(P[aa]?"Not saved, fix and send again: "+P[aY](by)+by:"")+(M[aa]?"No place called "+M[aY](cL)+" exists yet: use an existing place or create that Location before that episode. ":"")+(F[aa]?"Days to keep: "+F[au](0,3)[aY](by)+by:"")
return w[aa]&&!W[cx]&&(W[cx]="Run Plan Season with those episodes fixed.",W[a9]=""),{saved:O,not_saved:w,...W,tell_them:U+W[a9]}}if(o[bp]){if(!He)throw K(b4)
const e=Y(qe[aj],{...He,region:nt,sea:at},(e,t)=>bt&&Tt(t)&&!Pt(t)&&!gt[aB](t)&&!le(t,bt,mt,$e,ut)&&(aJ===e[al]?gt[b3](t,bt):gt.stays(t,bt)),J),t=e[aj][bs](e=>ah!==e[al])
if(!t)return{tell_them:"Every episode is played.",next_call:ai}
const n=E(o[a8],400)||qe[ax]||""
await qe[aR]({...e,currentSituation:n}),(xt||St?.arc===ze)&&await Oe(aL,xt?{arc:ze,power:qe[bb],out:xt}:null),Ne[aq]&&await Oe(aq,null),Xe&&await Oe(ak,{...Xe,rewrite:null,redo:null}),Ne[ag]?.arc===Ue&&await Oe(ag,null),await Oe(aP,{arc:ze,ep:t[ac],day:Re,turn:game.currentTurn||0,cont:0,lastTurn:0,cued:null}),await ae(game,qe[aI],t,e[aj][aa],!1,n)
const a=re({...qe,...e,currentSituation:n},i(e.notes),Rt)
return{season:Ue,...a,tell_them:"Write the current and later episodes again from current play (Party, Split Party, goal, outcomes). Send season with episodes to reframe, or abandon true to start fresh. "+a[a9]}}if(qe&&!o[cz]){const e=qe[aj][bs](e=>ah!==e[al]),t=Ne[ag],a=e&&ne(qe[aj],t&&t.arc===Ue&&t[aX]===e[ac])?await Be():""
if(a)return{season:Ue,tell_them:a,next_call:ee}
const s=Xe?.[b4],i=s&&qe[aj][bs](e=>e[ac]===s.n&&ah!==e[al]),r=async(e,t)=>{const n=qe[aj].map(t=>t[ac]===e[ac]?e:t)
return await qe[aR]({episodes:n,notes:V(He)}),await Oe(aq,null),i&&await Oe(ak,{...Xe,rewrite:null}),await ae(game,qe[aI],e,n[aa],null,qe[ax]),{season:Ue,episode:me(e,He),tell_them:aw+e[ac]+t,next_call:null}},l=i?.[ay]&&i,c=l&&ze+"|"+l[ac]+"|"+s.out[aY]()
if(l&&(!He||Ne[aq]!==c||n(o)[a3](e=>null!=e)))return await Oe(aq,c),{season:Ue,episode_to_rewrite:me(l,He),tell_them:s[bM][ci]()[aC](/^After Award XP, r/,"R"),next_call:av}
if(He){const t=re({...qe,episodes:qe[aj].map(e=>e===l?{...e,written:!1}:e)},He,i?{...Rt,dead:d([...Rt[a1],...s.out.map(b)])}:Rt),a=t.write_these?.[0],c=ze+"|"+e?.[ac]
if(i&&(t[a9]="Write episode "+i[ac]+cv+s.out[aY](aF)+b8+t[a9]),!a||a[ac]!==e?.[ac]||qe[aI]?.[ar](bO)||n(o)[a3](e=>null!=e))return{season:Ue,...t}
if(!l&&Ne[aq]!==c)return await Oe(aq,c),{season:Ue,...t}
const u=(i?s.out:[])[ap](X?.[aH]||[]).map(b),f=(a[aA]?a[bj]:[...d(Ie.map(e=>ht[e]?.[a4])[ab](p))][au](0,6))[ab](e=>!u[ad](b(e))&&!Pt(e)),h=e[ac]===qe[aj][aa],m=!h||i&&s.out[a3](e=>pe(qe[cW],e))?"":by+(qe[cW]||""),w={...e,written:!0,title:a.beat,place:a[aA]||"",cast:f,opponents:he(a[b_]),what_happens:(a[cf]+m)[ci]()+(f[aa]?" On stage: "+f[aY](aF)+bi:"")+(/^No fight/[bA](a[b_])?"":by+a[b_]),if_ignored:h?"The season's scheme succeeds without the party.":"The season's scheme goes one step further without the party.",choice:"The party decides how to answer what this scene brings them.",cliffhanger:h?"The season's question has its answer.":"A sign of the season's trouble reaches the party."}
return l?.[az]?.[aa]&&(He.beats[l[ac]-1].fought=!0),r(w," now has a plain draft. Play it from the last outcome, with your own details.")}return{season:Ue,tell_them:"A season is already running: "+Ue+". Play its current episode.",next_call:null}}qe&&o[cz]&&qe[aj][a3](e=>e[ay]||ah===e[al])&&u(Ue+" is already being written or played: it is not rolled again. "+S+" to resume. If play has left the plan, run Plan Season with replan true.")
const Dt=e=>!(Rt[a1].has(b(e[a4]))||X&&b(e[a4])===b(X[aH])),Lt=(st[nt]||[]).map(e=>ht[b(e[0])])[ab](e=>Dt(e)&&Tt(e[a4])&&gt[b3](e[a4],nt)),Mt=(st[bw+at]||[]).map(F)[ab](e=>Dt(e)&&gt[b3](e[a4],bw+at)),Ft=(e,t)=>{const n=e[au](),a=[]
for(;n[aa]&&a[aa]<t;)a[aS](n.splice(l(Math.random()*n[aa]),1)[0])
return a},qt=Ft(m,1)[0],zt=Ft(w,1)[0],Ut=X&&X.service||{},Xt=X&&"deserter"!==Ut[al]?X.side:null,Bt=Xt&&X[bg]&&X[bg][am],Kt=[]
if(Bt){const e=e=>a(ot)[bs](t=>ot[t]===e)
let t=null
try{t=await game.files("Faction").get(X[bg])}catch(e){t=null}Kt[aS](t?t[aH]:e(Bt),t&&t.part_of&&e(t.part_of[am]))}const Jt="pirate"===Xt&&Kt[0]
let Qt=Jt?[/^$/,"The player's character sails with the "+Jt+": your_side_here are crewmates; rivals, Marines and Government oppose them."]:B[Xt]
if(Qt&&!Jt&&"serving"===Ut[al]&&Ut.rank){const e=(Gt=await async function(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e[cb]||""))
return t?JSON.parse(t[1]):{ladders:[]}}(game),(Vt=Xt)&&Gt.ladders[bs](e=>e.side===Vt)||null)
e&&(Qt=[Qt[0],Qt[1][aC](/ is an? [^:]+:/,bI+Ut.rank+bG+e.of+":")+" Open the season with an order from a superior in your_side_here. "+e.cost,Qt[2]])}var Gt,Vt
const Ht=e=>!!e[aM]&&(Kt[ad](e[aM])||!!Qt&&Qt[0][bA](e[aM])),Zt=Lt[ab](e=>cR!==e.rank&&!Ht(e))
Qt&&Qt[2]&&Zt[cH]((e,t)=>U[bA](t[aM])-U[bA](e[aM]))
const Yt=Zt[ab](e=>e[bK]<=J+3),en=Zt[ab](e=>e[bK]>J+3&&e[bK]<=J+3+3),tn=Zt[ab](e=>e[bK]>J+3),nn=e=>bL!==e.state,an=Ft(Lt[ab](e=>nn(e)&&(cR===e.rank||e[bK]<=J+3)),6),sn={}
for(const e of tn[ab](nn))(sn[e[aM]||ck]=sn[e[aM]||ck]||[])[aS](e)
const on=n(sn)[cH]((e,t)=>t[aa]-e[aa])[au](0,4)[a_](e=>Ft(e,2))[au](0,8),rn=Ft(Mt[ab](e=>e[bK]<=J+3+3),2),ln=e=>{const t=e[a4]+a$+e[bK]
if(Ot(e[a4]))return Wt(e[a4],e[bK])
const n=t+(e[aM]?bd+e[aM]:"")
return pt>1?n+cT:n+(e.state?bd+e.state:"")+"): "+e.doing+(e.ties[aa]?" Tied to "+e.ties[aY](bd)+bi:"")},cn=an[ap](Yt[ab](e=>!an[ad](e))[au](0,3)),pn=g.map((e,t)=>{const n=t+1,a=cn[ab](e=>0===t?gt[b3](e[a4],nt):gt.stays(e[a4],nt)),s=[a[t%r(1,a[aa])],a[(t+3)%r(1,a[aa])]][ab]((e,t,n)=>e&&n[bC](e)===t).map(e=>e[a4])
return{episode:n,beat:e[0],what_it_is:e[1],bring_on_stage:gt.paired(s),fight:Z(J,n)}})
let dn,un=null
const fn=!vt[aa]&&(it[nt]||[])[0]
if(fn){let e=null
try{e=await game.files("Adventure").get(fn)}catch(t){e=null}const t=e=>e&&"object"==typeof e?c(e[a4]||e.slug||"")[bc]("-")[ab](p).map(e=>e[0].toUpperCase()+e[au](1))[aY](by):c(e||"")
e&&(dn=G(e)),e&&!dn[a3](e=>_t.has(e))&&(un={name:e[aH],premise:R(e.premise,300),truth:R(e.truth,900),who_wants_what:(e.actors||[])[au](0,6).map(e=>t(e.actor)+bz+R(e.goal,110)),beats:(e.developments||[])[au](0,5).map(e=>"When "+R(c(e.condition||"")[aC](/[.]$/,""),110)+bz+R(e.action,130))})}const hn=Lt[ab](e=>Ht(e)&&nn(e)),mn=a(rt)[a_](e=>rt[e].map(F))[ab](e=>Dt(e)&&!dt[aB].has(e[a4])&&Ht(e)&&nn(e)),wn=(hn[aa]?Ft(hn,5):Ft(mn,3))[cH]((e,t)=>t[bK]-e[bK]),gn=Ft(Lt[ab](e=>nn(e)&&!wn[ad](e)&&e[bK]>J+3+3),3)
He={...Qt&&{side:Qt[1],your_side_here:wn.map(ln)},...gn[aa]&&{far_above_the_party:gn.map(ln)},canon_storyline:un,region:nt,sea:at,party_level:J,shape:qt[0]+bz+qt[1],twist:zt,faces:an.map(ln),opponents_within_reach:Yt[aa]?Yt[au](0,6).map(ln):["Nobody named here is within reach of a level "+J+" character. The fights of this season are against troops under local names, led from a distance by the strong."],opponents_late_in_the_season:en[au](0,4).map(ln),the_strong_here:on[aa]?on.map(ln):Yt[au](0,4).map(ln),could_arrive_from_the_sea:rn.map(ln),troops_this_party_can_fight:wt[au](0,6).map(e=>e[1]+a$+e[0]+cT),beats:pn},dn&&(He[bx]=dn)
const yn=qe&&o[cz]?qe[aH]:nt[aC](/^At sea: /,"The sea, ")+" — Season from Day "+pt,_n=pn.map((e,t)=>({number:e[aX],title:e.beat,place:nt[aC](/^At sea: /,""),cast:e[bj],opponents:he(e[b_]),what_happens:e[cf]+by+qt[1],if_ignored:"The trouble grows, and it costs someone on stage.",choice:"Not written yet: make it a real choice between two things the player's character cares about.",cliffhanger:"Not written yet: end on an image or a line.",status:0===t?aJ:"planned",written:!1})),bn={status:"active",scale:"major",premise:qt[1],question:"Skeleton: "+qt[0]+". What will the player's character do about it?",description:qt[1],summary:"Season rolled, not yet written out.",currentSituation:"",resolution_conditions:["The finale is played."],season_power:"",season_scheme:qt[0]+bz+qt[1],season_twist:zt,season_finale:"",notes:V(He),episodes:_n,opened_day:pt}
let vn=qe&&o[cz]?qe:null,Sn=yn
for(let e=1;!vn&&await game.files("Arc").get(Sn);)++e>9&&u("Nothing was changed. Nine seasons already carry the name "+yn+". Run Plan Season again on another day."),Sn=yn+by+e
vn?await vn[aR](bn):vn=await game.files("Arc").create({name:Sn,...bn},{folder:"/Rpg-layer/Arcs"})
const{name:xn,...kn}=_e
await k(game,{trackers:{"Quest log":{...kn,fields:kn[bY][ab](e=>"Finale offer"!==e[bQ]).map(e=>aV===e[bQ]?{...e,text:R(vn[aH],158)}:e)}}}),await ae(game,bn[aI],_n[0],_n[aa])
const Tn=await P(game,!0),En={...Tn[bU]||{},Season:{arc:vn[af],name:vn[aH]}}
if(delete En[aG],delete En["Season order"],await Tn[aR]({marks:En}),Ve){const e=X?.scene_state
e?.[cB]?.[a3](e=>e[ar](b2))&&await X[aR]({scene_state:{...e,card_marks:e[cB][ab](e=>!e[ar](b2))}})}return{region:nt,party_level:J,season:vn[aH],rolled:!0,could_arrive_from_the_sea:He[aU],troops_this_party_can_fight:He[bu],...re({question:bn[aI],episodes:_n},He,Rt)}})})

