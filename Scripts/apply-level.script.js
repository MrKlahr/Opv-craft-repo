// $craft {"referenceId":"01a1e336-1e58-7684-a6fc-db2ac5127e2a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const K="technique",Q="remaining",Y="core_power",Z="filter",aa="ultimate_slot",ab="attribute",ac="specialization",ad="length",ae="referenceId",af="techniques",ag="max_stamina",ah="includes",ai="attributes",aj="skill",ak="proficiency",al="concat",am="skills",an="level",ao="xp_next_level",ap="character",aq=" spent against a budget of ",ar="Points can't be taken back.",au="number",av="toLowerCase",aw="budget",ax="packaged",ay=" Nothing was learned.",az="experience",aA=" is gone.",aB="choice",aC="reduce",aD="spent",aE="$name",aF="name",aG="max_hp",aH="learned",aI="strength",aJ="indexOf",aK="none",aL="maximum_core_power",aM="Level ",aN="master",aO="slug",aP="upgrade_cost",aQ="npc_type",aR="start-level",aS="stamina",aT="technique_level",aU="soldier",aV="update",aW="default",aX="boost",aY="font-serif font-bold",aZ="slice",a$="push",a_="technique_left",a0="Not on their sheet.",a1="string",a2="flaw_files",a3=" is the limit now.",a4="summon",a5="Learn ",a6="secondary",a7="physical-attacker",a8="replaces",a9="refused",ba="join",bb="energy-attacker",bc="availability",bd="grant_source",be="newskills",bf="stringify",bg="$referenceId",bh="rank",bi="agility",bj=", ",bk="text-sm",bl="/picks/",bm="innate",bn=" ",bo="advancement_history",bp="progression",bq="some",br="Needs ",bs="upgrades",bt="flunky",bu="center",bv="book",bw=".",bx="weaken-only",bz="skill_left",bA="Story moves",bB="Core Power ",bC="Collapsible",bD="find",bE="boost-only",bF="horizontal",bG=" at level ",bH="spirit",bI="sources",bJ="cost",bK="moves",bL="technique_files",bM="attributes_left",bN="transaction_key",bO=" SP",bP="s.",bQ=": ",bR="sparkles",bS="plus",bT="equipped",bU="max_health",bV="#d9b86a",bW="text-xs",bX="Stepper",bY="outline"
function e(e){const t=e&&e.points||{}
return{attribute:t[ab]||{},skill:t[aj]||{},technique:t[K]||{},ultimate:t.ultimate||{}}}const t=["guts","mind","spirit","agility","strength"],n={guts:"Guts",mind:"Mind",spirit:"Spirit",agility:"Agility",strength:"Strength"},a=e=>null==e?null:a1==typeof e?e:e[ae]||e[aO]||null,i=(e,t)=>(e?.[bm]?.[am]||[])[Z](e=>{return i=t,a((n=e)[aj])===a(i[aj])&&(n[ac]||"")===(i[ac]||"")
var n,i})[aC]((e,t)=>e+(t[bh]||1),0),r=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[aP]||0):0,s=(e,t)=>{const n=String(e?.[bp]||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1}
const l={permanent:3,situational:2,active:2,reaction:2,"combat-style":2,stance:1.5,overdrive:1.5,challenge:1,boost:.5,companion:.3,community:.3},o=e=>e>=16?4:e>=11?3:e>=6?2:1,c=e=>[aI,bi,"mind",bH][aC]((t,n)=>((e||{})[n]||0)>((e||{})[t]||0)?n:t,aI),u=e=>[e.epithet,e.description,e.personality,(e.keywords||[])[ba](bn),(e[bT]||{}).weapon&&((e[bT]||{}).weapon[aF]||(e[bT]||{}).weapon[aO])][Z](e=>a1==typeof e)[ba](bn)[aZ](0,900),p=(e,t)=>{const n={}
for(const a of h(e)){const e=t[bD](e=>e[0]===a)
e&&(n[e[4]]=(n[e[4]]||0)+1)}return n},h=e=>(e[am]||[])[al](e[bm]&&e[bm][am]||[]).map(e=>e[aj]&&(e[aj][aO]||e[aj])||"")[Z](Boolean),m=e=>{const t=(e.skill_files||[])[Z](e=>e&&ak===e.key)[al]((e[a2]||[])[Z](e=>e&&"non-proficient"===e.key)).map(e=>String(e[ac]||"").trim()[av]())
return(e.challenge_rolls||[]).map(e=>e&&e[aF])[Z](e=>e&&!t[bq](t=>t===e[av]()||t.startsWith(e[av]()+bn)))},d=e=>h(e)[Z](e=>ak!==e)[al](m(e)[ad]?[]:[ak]),f=[[/sword|blade|katana|fencer|samurai/,/weapon|blade|sword|parry|counter|disarm/],[/sniper|marksm|slingshot|\bguns?\b|archer|rifle|pistol/,/ranged|aim|precis|sniper|accura|long range|shot|cover/],[/kick|\blegs?\b|cook|martial|fist|brawl|punch|boxer/,/unarmed|kick|strike|combo|martial|grapple|counter/],[/navigat|weather|thief|steal|cunning|clever|\blies\b|trick|schem/,/evasi|dodge|feint|trick|decoy|steal|analysis|weakness|distract/],[/doctor|medic|\bheal|physician/,/heal|medic|first aid|recover|stabili/],[/captain|leader|inspir|princess|royal|command/,/inspir|rally|ally|allies|command|lead/],[/rubber|giant|strong|brute|power|tank|tough/,/damage|tough|unstoppable|heavy|health|endur/],[/coward|scared|flee|swift|fast|speed|nimble|agile/,/speed|move|escape|swift|evasi|dodge|nimble/],[/spy|assassin|ninja|stealth|shadow|agent/,/stealth|hide|hidden|ambush|unseen|silent/]],g=e=>({roles:e.crew_role||[],kits:(e[bI]||[])[al]((e.source_mastery||[]).map(e=>e.source)).map(e=>e&&(e[ae]||e[aO])||e)[al]((e.own_kit||[])[Z](e=>e&&aj===e.kind).map(e=>"own:"+e.key))}),w=(e,t)=>!e[9]&&!(e[10]||[])[ad]||e[9].split(",")[bq](e=>t.roles[ah](e))||e[10][bq](e=>t.kits[ah](e[0]))||t.kits[ah]("own:"+e[0])?null:br+e[9].split(",")[Z](Boolean).map(e=>"the "+e+" role")[al](e[10].map(e=>"the "+e[1]+" Kit"))[ba](" or ")+bw
function k(e,t,n,a,i,r,s,o){const c=new Set(t),u=aI===i||bi===i,p=String(r||"")[av](),h=f[Z](([e])=>e.test(p))
return e[Z](e=>!c.has(e[0])&&e[5]<=a&&e[3]>0&&e[3]<=n&&(!e[8]||e[8].split(",").every(e=>c.has(e)))&&!w(e,o)).map(e=>{let t=(l[e[4]]||1)+e[3]/10+Math.min(2,.5*((s||{})[e[4]]||0))
const n=(e[2]+bn+e[6])[av]()
for(const[,e]of h)e.test(n)&&(t+=2.5)
return e[7][ah](i+"_attack")?t+=2:/_attack/.test(e[7])&&(t-=3),e[0]===(u?a7:bb)&&(t+=2),e[0]===(u?bb:a7)&&(t-=3),{slug:e[0],name:e[2],cost:e[3],about:e[6],score:t}}).sort((e,t)=>t.score-e.score||e[aF].localeCompare(t[aF]))}const y=[["s.revenge","f.despair"],["s.unyielding-determination","s.bounce-back"]],b=e=>h(e).map(e=>bP+e)[al]((e.skill_files||[]).map(e=>bP+(e&&e.key)),(e[a2]||[]).map(e=>"f."+(e&&e.key))),v=(e,t)=>{const n=bP+e,a=y[bD](e=>e[ah](n)),i=a&&a[1-a[aJ](n)]
return i&&t[ah](i)?"Not with "+i[aZ](2).split("-").map(e=>e[0].toUpperCase()+e[aZ](1))[ba](bn)+bw:null}
async function _(game){try{const e=await game.files("Lore").get("Script Data - Purchasable Skills"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return t?JSON.parse(t[1]):[]}catch(e){return[]}}async function x(game,t,n){n=n||await _(game)
const a=(e(t)[aj][aw]||0)-(e(t)[aj][aD]||0),i=g(t),r=d(t),s=b(t)
return{groups:m(t),offers:k(n,r,a,o(t[an]),c(t[ai]),u(t),p(t,n),i)[aZ](0,12).map(e=>({slug:e[aO],name:e[aF],cost:e[bJ],about:e.about,off:v(e[aO],s)})),locked:n[Z](e=>!r[ah](e[0])&&e[5]<=o(t[an])&&w(e,i)).map(e=>e[2]+bQ+w(e,i).replace("Needs","needs"))}}const q=e=>{if(e.done)throw new Error("This card is closed.")},S=(e,t)=>au==typeof t&&t!==(e.n||0),M=(t,n)=>{const a=t.card,i=e(n),r=(e,t)=>au==typeof t&&e!==t
return Boolean(a)&&(a.left!==i[ab][Q]||r(a.sp,i[aj][Q])||au==typeof a.tp&&r(a.tp,i[K][Q]))},N=(e,t)=>"Not enough "+[e<0?"Skill":null,t<0?"Technique":null][Z](Boolean)[ba](" and ")+" points. Nothing was raised: pick fewer.",T=t=>{const n=e(t),a=e=>e[aw]-e[aD]+" remaining ("+e[aD]+"/"+e[aw]+")"
return{attributes:n[ab][aD]+"/"+n[ab][aw]+" (cap "+n[ab].cap+" per attribute)",skill_points:a(n[aj]),technique_points:a(n[K])}},P=(t,n)=>{const a=e(n),i=t.card||{},r=(e,t)=>au==typeof e?e:t,s=(e,t)=>[e[0],r(t,e[1])]
return{budgets:T(n),maximums:{hp:n[aG],stamina:n[ag]},card:{...i,...i.hp?{hp:s(i.hp,n[aG]),stamina:s(i[aS],n[ag])}:{},attrs:{...n[ai]},left:r(a[ab][Q],i.left),cap:r(a[ab].cap,i.cap),sp:r(a[aj][Q],i.sp),tp:r(a[K][Q],i.tp)}}},$=async(game,e,t)=>({...e,...P(e,t),notice:"This card was out of date. It now shows "+t[aE]+"'s points as they are: pick again.",upgrades:await C(game,t),newskills:await x(game,t),story:await B(game,t,e[bK])})
async function C(game,t){const n=t[an]||1,a=e(t)[aj][Q]||0,l=e(t)[K][Q]||0,o=e=>(e[aj][aO]||e[aj][ae])+"|"+(e[ac]||""),c=e=>e<=30?e:null,u=(t[am]||[])[Z](e=>e&&e[aj]),p=new Set(u.map(o))
for(const e of t[bm]&&t[bm][am]||[])e&&e[aj]&&!p.has(o(e))&&p.add(o(e))&&u[a$]({...e,ref:e[aj]})
const h=u[ad]?await game.files("Valor Skill").getMany(u.map(e=>e[aj])):[]
return{skills:u.map((e,l)=>{const u=h[l]
if(!u||!(u[aP]>0)||[bE,bx][ah](u[bc])||e.ref&&"purchasable"!==u[bc])return null
const p="Fast"===u[bp]?3:"Slow"===u[bp]?5:0,m=s(u,n),d=e.ref?0:e[bh]||1,f=i(t,e),g=d+f,w=r(u,d+1,f)-r(u,d,f),k=g+1>m?"Rank "+m+a3:w>a?br+w+" SP.":null
return{id:o(e),name:u[aF]+(e[ac]?" ("+e[ac]+")":""),rank:g,cost:w,off:k,ref:e.ref,max:k?0:Math.min(m-g,Math.floor(a/w)),at:p&&g+1>m?c(p*g+1):null}})[Z](Boolean),techs:(t.technique_view||[])[Z](e=>!(aH!==e[bd]||e[aa]>0||[aX,aK,"transformation"][ah](e.core)||au!=typeof e[an])).map(e=>{const t=e[Y]>=23?"Core Power 23 is the most.":e[an]+1>n+3?aM+(n+3)+a3:l<1?"Needs 1 TP.":null
return{id:e.key,name:e[aF],cp:e[Y],off:t,max:t?0:Math.min(23-e[Y],n+3-e[an],l),at:e[Y]<23&&e[an]+1>n+3?c(e[an]-2):null}})}}const E="Script Memory",j=async(game,e)=>await game.files(E).get(E)||(e?await game.files(E).create({name:E,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),I=(e,t)=>Boolean(e&&t)&&(e[ae]&&e[ae]===t[ae]||e[aO]&&e[aO]===t[aO])
async function B(game,t,n){const a=(t[bL]||[])[Z](e=>e&&e.T&&e.q&&aH===e.q[bd]).map(e=>({technique:e.q[K],name:e.T[aF],core:e.T.core,ultimate_slot:e.q[aa]||0,level:e.q[Y]+(e.T[aT]||0)-(e.T[Y]||0)})),i=t[an]||1,r=e(t)[K][Q]||0,s=n||[],l=e=>(t[af]||[])[bq](t=>I(t[K],e[K])),o=(e,t)=>s[bq]((n,a)=>a>t&&I(n[a8],e[K])&&(l(n)||o(n,a))),c=s[Z]((e,t)=>!l(e)&&!o(e,t)),u=c[ad]?await game.files("Technique").getMany(c.map(e=>e[K])):[]
return c.map((n,s)=>{const l=u[s]
if(!l)return null
const o=aK===l.core||l.mode&&K!==l.mode,c=(l[aT]||0)-(l[Y]||0),p=n[a8]&&a[bD](e=>I(e[K],n[a8])),h=(t[af]||[])[Z](e=>e[aa]>0&&!(p&&I(e[K],n[a8]))).map(e=>e[aa]),m=[1,2,3,4][aZ](0,e(t).ultimate[aw]||0)[Z](e=>!h[ah](e)),d=n[aa]>0?m[ah](n[aa])?n[aa]:m[0]:0,f=(e,t)=>t>0?Math.max(0,e-(5*t+3)):e,g=p&&aK!==p.core?f(p[an],p[aa]):0,w=aX===l.core?l[Y]:Math.max(n[Y]||1,l.minimum_core_power||1),k=d?Math.max(5*d+3,p?p[an]:0):p?p[an]:0,y=o||aX===l.core?w:Math.max(w,Math.min(k-c,i+3-c,l[aL]||23,23)),b=o?0:Math.max(0,f(y+c,d||0)-g),v=void 0===d?"Needs a free Ultimate slot.":!o&&y+c>i+3?aM+(y+c-3)+" opens it.":b>r?br+(b-r)+" more TP.":null
return{id:n[K][ae]||n[K][aO],name:l[aF],about:(/What it does:\*\*\s*([^\n]+)/.exec(l.plain_words||"")||[])[1]||null,old:p?p[aF]:null,cost:b,cp:y,slot:d||0,off:v}})[Z](Boolean)}const L={m:"From the story",a:"Attributes",r:"Raise what you have",n:"New Skills"},O="#f1e6cf",R="#9aa0ad",z=e=>{const t=e.card,n=e[bs]||{}
return{a:t.left>0,m:(e.story||[])[bq](e=>!e.off),r:!e[ax]&&(n[am]||[])[al](n.techs||[])[bq](e=>e.max>0),n:t.sp>0&&((e[be]||{}).offers||[])[bq](e=>e[bJ]<=t.sp)}},F=e=>{const t=z(e)
return Object.keys(L)[Z](n=>t[n]||(("a"===n?e[aD]:"m"===n?(e.story||[])[al](e[aH]||[]):"r"===n?!e[ax]&&e.ranked:e.bought)||[])[ad])},A=e=>{const t=F(e),n=z(e)
return t[ah](e.step)?e.step:"m"===t[0]?"m":t[bD](e=>n[e])||t[0]},D=e=>{const t=F(e),n=z(e),a=A(e)
return{...e,n:(e.n||0)+1,step:(n[a]?a:t[aZ](t[aJ](a)+1)[bD](e=>n[e]))||a||"n"}},J=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),X=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),H=(e,t)=>X({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[e][al](t)),W=e=>(e||[])[ad]?"Name in that line who else can learn from the story: "+e[ba](bj)+". When the player picks one, run apply-level with that name.":null
async function U(game,t,n,{oldMaxHp:a,oldMaxSt:i,ultimate_reminder:r,fresh:s,taught:l,moves:o,also:c}){const u=n[an]
return{id:n.$id,...s?{fresh:!0}:{},...l?{taught:!0,step:"m"}:{},character:t[aE],tell_them:[l?t[aE]+" can learn from the story: the player picks the moves on the card.":s?t[aE]+" starts at level "+u+": the card spends the points that level gives.":t[aE]+" is now level "+u+" ("+n[az]+" XP banked).",r,"Pause the story while this card is open: write one line that it is ready, nothing else.",W(c),"Narrate again when the player says go on."][Z](Boolean)[ba](bn),next_call:null,run_again:null,card:{hp:[a,n[aG]],stamina:[i,n[ag]],attrs:{...n[ai]},left:e(n)[ab][Q],cap:e(n)[ab].cap,sp:e(n)[aj][Q],tp:e(n)[K][Q]},spent:[],packaged:null,bought:[],ranked:[],upgrades:await C(game,n),newskills:await x(game,n),...(o||[])[ad]?{moves:o,story:await B(game,n,o),learned:[]}:{},level:n[an],banked_xp:n[az],next_threshold:n[ao],budgets:T(n),maximums:{hp:n[aG],stamina:n[ag]},ultimate_reminder:r}}async function G(game,e){const l=await game.files("Character").get(e.id)
if(!l)throw new Error(e[ap]+aA)
if(M(e,l))return $(game,e,l)
const o={$type:ap,name:l[aE],level:l[an],npc_type:l[aQ],attributes:l[ai],skills:l[am],techniques:l[af],flaws:l.flaws,race_mods:l.race_mods,stat_mods:l.stat_mods,flaw_files:l[a2],innate:l[bm]},c=JSON.parse(JSON[bf](o)),{sheet:u,report:p}=function(e,t,n,l){const o=JSON.parse(JSON[bf](e)),c="monster"===o.$type
delete o.$type
const u=(e,t)=>{if(!t)return null
const n=e||{}
return n[a1==typeof t?t:t[ae]]||n[a1==typeof t?t:t[aO]]||null},p=e=>u(l[aj],e),h=e=>u(l[K],e),m=o[an]||1,d=o[aQ]||"normal",f=Math.max(1,Math.min(30,t)),g=n||d,w={name:o[aF],old_level:m,new_level:f,old_type:d,new_type:g,refused:[]}
o[an]=f,o[aQ]=g
const k=e=>{const t=h(e[K])
return t?(t[aT]||0)-(t[Y]||0):null},y=e=>{const t=k(e)
return null==t?null:e[Y]+t},b=e=>{const t=e&&aX===e.core?(e=>{let t=0
for(const n of e.skill_grants||[]){const e=p(n[aj])
if(!e)return null
t+=r(e,Math.max(1,n[bh]||1),0)}return t})(e):null
return null==t?null:Math.max(1,Math.ceil(t/2))},v=e=>{const t=h(e[K])
return Boolean(t)&&(aK===t.core||t.mode&&K!==t.mode)},_=e=>{const t=h(e[K])
if(v(e))return e[Y]
const n=b(t)
return null!=n?n:Math.min(23,t&&au==typeof t[aL]?t[aL]:23)}
if((()=>{for(const e of o[af]||[]){const t=b(h(e[K]))
null!=t&&(e[Y]=t)}})(),c){for(const e of o[af]||[]){const t=k(e)
if(null==t){w[a9][a$]("no Technique file for a row")
continue}const n=(e[aa]||0)>0?f+3:f,a=Math.min(_(e),n-t)
a>e[Y]&&(e[Y]=a)}return{sheet:o,report:w}}const x=25+3*(f-1),q=f+7,S=(o.flaws||[])[aC]((e,t)=>{return e+((e,t,n)=>{const i=e?.[bm]?.flaws||[],s=[n][al](e?.flaws||[],i)
return i[bq](e=>((e,t,n)=>a(t.flaw)===a(n.flaw)&&((t[ac]||"")===(n[ac]||"")||!(t[ac]&&n[ac])&&new Set(e[Z](e=>a(e.flaw)===a(t.flaw)&&e[ac]).map(e=>e[ac])).size<2))(s,e,n))?0:r(t,Math.max(1,n[bh]||1),0)})(o,(n=t.flaw,u(l.flaw,n)||(o[a2]||[])[bD](e=>a(e.flaw)===a(t.flaw))||{}),t)
var n},0),M=o.race_mods||{},N=e=>(M.race?.[e]||0)+(M.subrace?.[e]||0),T=N("skillPointBonus"),P=()=>{return e=f,(aN===(t=g)?25+7*(e-1):[aU,bt,a4][ah](t)?10+3*(e-1):20+6*(e-1))+Math.min(f+7,S)+T
var e,t},$=()=>(o[am]||[])[aC]((e,t)=>e+r(p(t[aj])||{},t[bh],i(o,t)),0),C=(e,t=o[am])=>(t||[])[aC]((t,n)=>t+((p(n[aj])||{}).stat_adjustments||[])[Z](t=>t.stat===e)[aC]((e,t)=>e+t.initial+Math.max(0,n[bh]-1)*t.per_rank,0),0),E=()=>o[af]||[],j=[aI,bi,"mind",bH,"guts"],I={...o[ai]||{}},B=j[aC]((e,t)=>e+(I[t]||0),0)
if(B>x)w[a9][a$]("attributes over budget ("+B+"/"+x+"): unchanged")
else if(B>0){const e={}
for(const t of j)e[t]=(I[t]||0)/B
for(const t of j)I[t]=Math.max(I[t]||0,Math.min(q,Math.floor(e[t]*x)))
let t=x-j[aC]((e,t)=>e+I[t],0)
for(;t>0;){const n=j[Z](e=>I[e]<q)
if(!n[ad])break
n.sort((t,n)=>e[n]*x-I[n]-(e[t]*x-I[t])||j[aJ](t)-j[aJ](n)),I[n[0]]++,t--}o[ai]=I}for(let e=!0;e;){e=!1
const t=(o[am]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[bh]-e.k[bh]||e.i-t.i)
for(const{k:n}of t){const t=p(n[aj])
t&&![bE,bx][ah](t[bc])&&(n[bh]+i(o,n)+1>s(t,f)||(t[aP]||0)<=0||P()-$()<t[aP]||(n[bh]++,e=!0))}}const L=()=>((e,t)=>{const n=Math.min(4,e-1),a=Math.max(0,Math.min(5,e-5)),i=Math.max(0,Math.min(5,e-10)),r=Math.max(0,e-15),s=12+4*n+5*a+6*i+7*r
return aN===t?s+2+(e-1):[aU,"swarm",a4][ah](t)?6+2*n+3*a+3*i+4*r:bt===t?3+n+2*Math.max(0,e-5):s})(f,g)+C("technique_points")-E()[aC]((e,t)=>{const n=y(t)
return null==n||v(t)?e:e+(t[aa]>0?Math.max(0,n-(5*t[aa]+3)):n)},0),O=()=>E()[Z](e=>!(e[aa]>0||null==y(e)||v(e))),R=(e,t)=>e[Y]+1<=_(e)&&y(e)+1<=t
for(;;){const e=O()[Z](e=>y(e)<f&&R(e,f))
if(!e[ad]||L()<1)break
e.sort((e,t)=>y(e)-y(t)||E()[aJ](e)-E()[aJ](t)),e[0][Y]++}const z=O().map((e,t)=>({r:e,i:t})).sort((e,t)=>y(t.r)-y(e.r)||e.i-t.i)[aZ](0,2).map(e=>e.r)
for(let e=!0;e&&L()>=1;){e=!1
for(const t of z)L()>=1&&R(t,f+3)&&(t[Y]++,e=!0)}for(const e of E()[Z](e=>e[aa]>0&&null!=y(e)))for(;R(e,f+3)&&!((y(e)+1>5*e[aa]+3?1:0)>L());)e[Y]++
L()<0&&w[a9][a$]("technique points overspent before build-up ("+L()+")")
for(const e of E()){const t=y(e)
null!=t&&t>f+3&&w[a9][a$]("a Technique at "+t+" is above level + 3")}const F=o.stat_mods||{},A=t=>C(t)-C(t,e[am]||[]),D=o[ai]||{},J=bt===g?15:Math.ceil((50+5*D[aI]+10*D.guts+10*f+(F[bU]||0)+A(bU))*(aN===g?2:[aU,a4][ah](g)?.5:1))+N("healthBonus"),X=(8+2*D[bH]+2*D.mind+4*f+(F[ag]||0)+A(ag))*(aN===g?2:1)+N("staminaBonus")
return au==typeof e.hp&&(o.hp=J),au==typeof e[aS]&&(o[aS]=X),w[bM]=x-j[aC]((e,t)=>e+((o[ai]||{})[t]||0),0),w[bz]=P()-$(),w[a_]=L(),w.ultimate_slots_empty=Math.max(0,Math.min(4,Math.floor(f/5))-E()[Z](e=>e[aa]>0)[ad]),w[aG]=J,w[ag]=X,{sheet:o,report:w}}(JSON.parse(JSON[bf](o)),l[an],l[aQ],await async function(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ae]||e[t][aO]))[Z](Boolean),n=t(e[af],K),a=n[ad]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a.forEach((e,t)=>{e&&(i[K][n[t]]=e)})
const r=a.flatMap(e=>e&&aX===e.core?t(e.skill_grants,aj):[]),s=[...new Set(t(e[am],aj)[al](r))]
return(s[ad]?await game.files("Valor Skill").getMany(s):[]).forEach((e,t)=>{e&&(i[aj][s[t]]=e)}),i}(game,o))
if(p[a9][ad])throw new Error(p[a9][0])
await l[aV]({attributes:u[ai],skills:u[am],techniques:u[af]})
const h=t[Z](e=>(u[ai][e]||0)>(c[ai][e]||0)).map(e=>n[e]+bn+u[ai][e]),m=(u[am]||[])[Z]((e,t)=>c[am][t]&&e[bh]>c[am][t][bh])[ad],d=(u[af]||[])[Z]((e,t)=>c[af][t]&&e[Y]>c[af][t][Y])[ad],f=[h[ad]?h[ba](bj):null,m?m+" Skill ranks up":null,d?d+" Techniques stronger":null][Z](Boolean)[ba](" · ")||"Nothing left to raise"
return{...e,notice:null,packaged:f+". Left: "+p[bz]+" SP, "+p[a_]+" TP.",card:{...e.card,attrs:{...u[ai]},left:p[bM],sp:p[bz],tp:p[a_]}}}const V=async(game,e)=>{const t=e.fresh&&await game.files("Character").get(e.id)
!t||t.hp===t[aG]&&t[aS]===t[ag]||await t[aV]({hp:t[aG],stamina:t[ag]})}
export default defineScript({visibility:"player",description:"Applies every level the XP pays for: banks surplus XP, raises the level, adds Health and Stamina, writes the history rows. Its card spends everything: attribute points, a Recommended package and new Skills. It holds moves the story taught. Run it when Do First asks, or for a companion. The player's own level-up runs by itself after your reply. Write no options in chat. check: test the build only.",beforeNarrationTrigger:"Do First asks for it, or the player agreed to level up a companion whose XP is enough: run it with that name.",afterNarrationTrigger:"The player agreed this turn to level up and their character's XP reached the next level: run it for that character.",input:{character:{type:"string",optional:true,description:"The character's name or slug. Default: the player's character."},day:{type:"integer",optional:true,minimum:0,description:"Campaign day for the history row; default reads it from the current time."},check:{type:"boolean",optional:true,description:"true: only check spent points against budgets and caps; changes nothing."},spend:{type:"boolean",optional:true,description:"true: open the card for a new character who starts above level 1. No level is gained."},pack:{type:"boolean",optional:true,description:"Quick Start only, with spend: applies the Recommended package with no card."}},async run({character:t,day:n,check:a,spend:i,pack:r},{game}){const s=t?await async function(game,e,t,n,a,i){const r=t?await game.files(e).get(t):null
if(r)return r
const s=e[av]().replace(/ /g,"-"),l=e=>String(e||"")[av]().split(/[^\p{L}\p{M}\p{N}]+/u)[Z](e=>e[ad]>2),o=((await game.currentState.get()).people||[])[Z](e=>e.file&&e.file.fileTypeSlug===s).map(e=>e[aF]),c=t?await game.files("NPC").get(t):null,u=c?[]:t?o[Z](e=>{const n=l(t),a=l(e),[i,r]=n[ad]<a[ad]?[n,a]:[a,n]
return i[ad]>0&&i.every(e=>r[ah](e))}):o,p=1===u[ad]?u[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+bw+(c?bn+c[aE]+" has an NPC file and no Character sheet: apply-level needs a Character sheet."+(i?"":" Leave "+c[aE]+" out."):p?" Run apply-level again with character: "+p+bw:"")+(!c&&o[ad]>(p?1:0)?" Here with a sheet: "+o[ba](bj)+bw:"")+(i?bn+i:c||p?"":" Give character the exact name of a "+e+" sheet, or leave it out."))}(game,"Character",t,0,0,"Level-ups are for Character sheets only."):await game.playerCharacter()
if(!s)throw new Error("No player character has joined yet. Run apply-level with character: <their name>.")
if(t=s.$id,a)return function(t){const n=[]
e(t)[ab][aD]>e(t)[ab][aw]&&n[a$]("Attributes: "+e(t)[ab][aD]+aq+e(t)[ab][aw]+bw)
for(const[a,i]of Object.entries(t[ai]||{}))i>e(t)[ab].cap&&n[a$]("Attribute "+a+" is "+i+", over the cap of "+e(t)[ab].cap+bw)
return e(t)[aj][aD]>e(t)[aj][aw]&&n[a$]("Skill Points: "+e(t)[aj][aD]+aq+e(t)[aj][aw]+bw),e(t)[K][aD]>e(t)[K][aw]&&n[a$]("Technique Points: "+e(t)[K][aD]+aq+e(t)[K][aw]+bw),{character:t[aE],level:t[an],ok:0===n[ad],problems:n[ad]?n:null,totals:{attributes:e(t)[ab][aD]+"/"+e(t)[ab][aw],skill_points:e(t)[aj][aD]+"/"+e(t)[aj][aw],technique_points:e(t)[K][aD]+"/"+e(t)[K][aw]}}}(s)
if(i){const a=s[bo]||[],i=e(s)
if(a[bq](e=>e&&aR===e[bN]))throw new Error(s[aE]+" has spent their starting points already. Run Do First. Nothing was changed.")
if(!((i[ab][Q]||0)>0||(i[aj][Q]||0)>0||(i[K][Q]||0)>0))throw new Error(s[aE]+" has no points to spend. Run Do First. Nothing was changed.")
const l=await game.currentState.get(),o=/\bday\s+(\d+)/i.exec(String(l.time||""))
await s[aV]({hp:s[aG],stamina:s[ag],advancement_history:a[al]([{day:n??(o?Number(o[1]):0),kind:aR,label:"Starts at level "+s[an],transaction_key:aR}])})
const c=await game.files("Character").get(t)
if(!r)return U(game,s,c,{oldMaxHp:c[aG],oldMaxSt:c[ag],ultimate_reminder:null,fresh:!0})
const u=await G(game,{id:c.$id,character:s[aE],fresh:!0,card:{left:e(c)[ab][Q],sp:e(c)[aj][Q]}})
return await V(game,u),{...u,card:null,tell_them:s[aE]+", level "+s[an]+bQ+u[ax],done:u[ax]}}const l=s[an]>=30||!(s[ao]>0)||s[az]<s[ao],{moves:o,first:c,also:u}=await async function(game,e,t){const n=await(game=>(async game=>{const e=await j(game,!1),t=e&&e.marks&&e.marks[bA]
return null==t?null:JSON.parse(JSON[bf](t))})(game))(game)||{},a=n[e[bg]],i=Boolean(a)&&!a.seen,r=i&&t?Object.keys(n)[Z](t=>t!==e[bg]&&!n[t].seen).map(e=>n[e].who):[]
return i&&await((game,e,t)=>async function(game,e,t,n){const a=await j(game,!0),i={...a&&a.marks||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[aV]({[e]:i})}(game,"marks",bA,t))(game,0,Object.fromEntries(Object.entries(n).map(([n,a])=>[n,t||n===e[bg]?{...a,seen:!0}:a]))),{moves:a&&a[bK]||[],first:i,also:r}}(game,s,l)
if(l){if((await B(game,s,o))[ad])return U(game,s,s,{oldMaxHp:s[aG],oldMaxSt:s[ag],ultimate_reminder:null,moves:o,also:u,taught:!0})
if(c)return{tell_them:[s[aE]+" knows what the story taught already. Say so in one line.",W(u),"Play the scene."][Z](Boolean)[ba](bn)}}if(s[an]>=30)throw new Error(s[aE]+" is at level 30, the cap: no more levels. Tell the player in one line, then play the scene. Nothing was changed.")
if(!(s[ao]>0))throw new Error(s[aE]+" has no next level threshold. Tell the player no level-up is waiting, then play the scene. Nothing was changed.")
if(s[az]<s[ao])throw new Error("No level-up yet: "+s[aE]+" has "+(s[az]||0)+" of the "+s[ao]+" XP that level "+(s[an]+1)+" needs. Tell the player in one line that XP comes only from play, then play the scene. Nothing was changed.")
let p=s[an],h=s[az]
for(;p<30&&h>=100*p;)h-=100*p,p++
p===s[an]&&(p=s[an]+1)
const m=p-s[an],d="level-"+p,f=s[bo]||[]
if(f[bq](e=>e[bN]===d))throw new Error(s[aE]+" already has a level "+p+" history row: that level is applied. Tell the player the level is already theirs, then play the scene. Nothing was changed.")
let g=n
if(null==g){const e=await game.currentState.get(),t=/\bday\s+(\d+)/i.exec(String(e.time||""))
g=t?Number(t[1]):0}const w=m>1?h:s[az]-s[ao],k=s[aG],y=s[ag],b=aN===s[aQ]?2:[aU,a4][ah](s[aQ])?.5:1,v=aM+s[an]+" -> "+p+" (banked "+w+" XP)"
await s[aV]({level:p,experience:w,hp:Math.min(s.hp+Math.ceil(10*b)*m,s[aG]+Math.ceil(10*b)*m),stamina:Math.min(s[aS]+4*m,s[ag]+4*m),advancement_history:f[al](Array.from({length:m},(e,t)=>({day:g,kind:an,label:t===m-1?v:aM+(s[an]+t)+" -> "+(s[an]+t+1),transaction_key:"level-"+(s[an]+t+1)})))})
const _=await game.files("Character").get(t),x=[5,10,15,20][Z](e=>e<=p&&e>p-m),q=x[ad]?aM+x[ba](" and ")+" grants one Ultimate Technique at the maximum possible Technique level.":null
return U(game,s,_,{oldMaxHp:k,oldMaxSt:y,ultimate_reminder:q,moves:o,also:u})},card(e){const a=e.card
if(!a)return null
const i=e[ap],r=(t,n)=>((e,t,n,a,i)=>{return X({gap:aK,align:bu,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/96977389-5303-4b8c-8e87-df84e2e8f5d4",className:"relative self-center w-72 h-44 shrink-0 px-8 pt-6 text-center"},[J(e,"#2b1a0e","max-w-full truncate text-base font-serif font-bold italic leading-5"),J(t,"#5a3a1a","text-xs tracking-widest uppercase"),J(n,"#7a2e0e","mt-4 text-3xl font-serif font-bold leading-none"),a?J(a,"#3a2414","mt-6 max-w-full truncate text-xs italic"):null,i?(r=i,J(r,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards")):null])
var r})(i,e.fresh?"starts at level":"reaches level",String(e[an]),t,n),s=()=>J(i+" · level "+e[an],O,"text-lg font-serif font-bold")
if(e.done)return H(e.taught?s():r(null,e.fresh?"Ready":"Promoted"),[(l=e.done,X({gap:aK},[J("Done","#fcd34d",aY),l?J(l,"#d9c9a3",bk):null]))])
var l
const o=F(e),c=A(e),u=o[aJ](c),p=o[u+1],h=z(e),m=e[bs]||{},d=e.n||0,f=(e,t)=>({type:"Button",props:e,on:{press:t}}),g=e=>({type:"Actions",props:{align:"stretch"},children:e[Z](Boolean)}),w=e=>J(e,O,bk),k=(...e)=>J(e[Z](Boolean)[ba](" · "),R,bk),y=(e,t,n)=>X({direction:bF,justify:"between",align:bu,className:n?"":"border-b border-amber-400/50 pb-1"},[J(e,n?R:bV,"text-xs font-bold tracking-widest uppercase"),t?J(t,R,bW):null]),b=(e,t,n)=>X({gap:aK,align:bu,className:"flex-1 text-center"+(n?" border-l border-amber-400/50":"")},[J(e,R,bW),J(String(t),O,"text-xl font-serif font-bold")]),_=e=>({$state:e}),x=e=>({$computed:"sum",args:{values:e}}),q=(e,t,n)=>({$computed:"compare",args:{a:e,op:t,b:n}}),S={},M={s:(m[am]||[]).map(()=>0),t:(m.techs||[]).map(()=>0)}
for(const e of t)S[e]=0
const N=e[aD][al](e[ax]?[]:e.ranked||[]),T=(e[aH]||[])[al](e.bought||[]),P=[e.step?null:{type:"Changes",props:{items:[{label:"Max Health",from:a.hp[0],to:a.hp[1],icon:"heart"},{label:"Max Stamina",from:a[aS][0],to:a[aS][1],icon:"zap"}]}},X({direction:bF,gap:aK},[b("Attribute points",a.left),b("Skill points",a.sp,1),b("Technique points",a.tp,1)]),e.notice?w(e.notice):null,e[ax]?w("Package applied: "+e[ax]):null,N[ad]?w("Raised "+N[ba](bj)):null,T[ad]?w("Learned "+T[ba](bj)):null,e.ultimate_reminder?J("Ultimate Technique unlocked",bV,aY):null,u<=o[aJ]("m")+1&&"m"!==c&&!e[ax]&&(a.left>0||a.sp>0||a.tp>0)?g([f({label:"Recommended package",variant:aB,icon:bR},{action:"package",confirm:{title:"Apply the recommended package to "+i+"?",message:"Attributes keep their proportions; existing Skills and Techniques are raised. New Skills and Techniques stay with the GM."}})]):null,c?y(L[c],o[ad]>1?"Step "+(u+1)+" of "+o[ad]:null):null]
let $=null
if("a"===c&&h.a){const e=x(t.map(e=>_(bl+e))),r={n:d}
for(const e of t)r[e]=_(bl+e)
P[a$](...t.map(e=>({type:bX,props:{label:n[e]+bn+a.attrs[e],value:_(bl+e),min:0,max:Math.max(0,Math.min(a.left,a.cap-a.attrs[e]))}}))),$=f({label:"Raise attributes",variant:aW,icon:bS,disabled:{$computed:"or",args:{none:q(e,"lt",1),over:q(e,"gt",a.left)}},reason:"Spend 1 to "+a.left+" points (cap "+a.cap+")"},{action:"raise",params:r,confirm:{title:"Raise "+i+"'s attributes?",message:ar},onSuccess:{set:{"/picks":S}}})}if("m"===c&&P[a$](...(e.story||[]).map(e=>e.off?k(e[aF],e.off):g([f({label:a5+e[aF],variant:aB,icon:bv,description:e.about||void 0,meta:e[bJ]+" TP"},{action:"learn",params:{id:e.id,n:d},confirm:{title:a5+e[aF]+"?",message:(e.old?"It takes the place of "+e.old+". ":"")+ar}})]))),"r"===c){const e=m[am]||[],t=m.techs||[],n=e=>"/up/s/"+e,r=e=>"/up/t/"+e,s=e=>({$cond:{$state:e,eq:1},$then:!0,$else:!1}),l=(e,t)=>e.map((e,n)=>[e.max>0?0:1,n,t(e,n)]).sort((e,t)=>e[0]-t[0]||e[1]-t[1]).map(e=>e[2])
e[ad]&&P[a$](y("Skill ranks",null,1),...l(e,(e,t)=>e.max>0?g([f({label:e[aF]+": rank "+e[bh]+" → "+(e[bh]+1),meta:e[bJ]+bO,variant:aB,icon:bS,selected:s(n(t))},{action:"setState",params:{statePath:n(t),value:{$cond:{$state:n(t),eq:1},$then:0,$else:1}}})]):e.at?k(e[aF],"rank "+(e[bh]+1)+bG+e.at):k(e[aF],"rank "+e[bh],e.off))),t[ad]&&P[a$](y("Technique power","1 TP each",1),...l(t,(e,t)=>e.max>0?{type:bX,props:{label:e[aF]+" · Core Power "+e.cp,value:_(r(t)),min:0,max:e.max}}:e.at?k(e[aF],bB+(e.cp+1)+bG+e.at):k(e[aF],bB+e.cp,e.off))),t[ad]&&P[a$]({type:bC,props:{title:"Rework a Technique",defaultOpen:!1},children:[g(t.map(e=>f({label:"Rework "+e[aF],variant:aB,icon:"wand"},{action:"rework",params:{name:e[aF]}})))]}),h.r&&($=f({label:"Raise Skills and Techniques",variant:aW,icon:bS,reason:"Pick 1 or more, within "+a.sp+" SP and "+a.tp+" TP",disabled:{$computed:"or",args:{none:q(x(e.map((e,t)=>_(n(t)))[al](t.map((e,t)=>_(r(t))),[0])),"lt",1),sp:q(x(e.map((e,t)=>({$math:"multiply",a:e[bJ],b:_(n(t))}))[al]([0])),"gt",a.sp),tp:q(x(t.map((e,t)=>_(r(t)))[al]([0])),"gt",a.tp)}}},{action:"up",params:{s:_("/up/s"),t:_("/up/t"),n:d},confirm:{title:"Raise "+i+"'s Skills and Techniques?",message:ar},onSuccess:{set:{"/up":M}}}))}const C=e[be]||{},E=a.sp>0?(C.offers||[])[Z](e=>e[bJ]<=a.sp):[],j=E[bD](e=>ak===e[aO]),I="n"===c&&C.pick&&j&&(C.groups||[])[ad]>0
if("n"===c&&E[ad]){const e=function(e,t){const n=[]
let a=t
for(const t of e){if(n[ad]>=3)break
ak!==t[aO]&&t[bJ]<=a&&!t.off&&!v(t[aO],n.map(e=>bP+e[aO]))&&(n[a$](t),a-=t[bJ])}return n}(E,a.sp),t=I?[]:E[aZ](0,8),n="Skill points can't be taken back.",i=(e,a)=>({action:"buy",params:{slugs:e.map(e=>e[aO]),n:d},confirm:{title:a+"?",message:e[Z](e=>e.about&&!t[ah](e)).map(e=>e[aF]+bQ+e.about+bn)[ba]("")+n}}),r=e=>f({label:e[aF],variant:aB,icon:bv,description:e.about,meta:e[bJ]+bO,disabled:Boolean(e.off),reason:e.off||void 0},ak===e[aO]?{action:"group",params:{open:!0}}:i([e],a5+e[aF]))
e[ad]&&P[a$](g([f({label:"Recommended: "+e.map(e=>e[aF])[ba](bj),variant:aB,icon:bR,meta:e[aC]((e,t)=>e+t[bJ],0)+bO},i(e,a5+e.map(e=>e[aF])[ba](bj)))])),I?P[a$](y("Proficiency in what?",null,1),g(C.groups.map(e=>f({label:"Add Proficiency in "+e,variant:aB,icon:bv,description:"+2 to "+e+" checks.",meta:j[bJ]+bO},{action:"buy",params:{slugs:[ak],group:e,n:d},confirm:{title:"Learn Proficiency in "+e+"?",message:n}})))):P[a$](g(t[aZ](0,4).map(r)),t[ad]>4?{type:bC,props:{title:t[ad]-4+" more Skills",defaultOpen:!1},children:[g(t[aZ](4).map(r))]}:null)}p||P[a$](g([f({label:"See all Skills and Flaws",variant:a6,icon:bv,turn:"Show me all Skills and Flaws."},{action:"all_skills",params:{}})]))
const B=t=>f({label:e.taught&&!T[ad]?"Not now":"Done",variant:t,icon:"check",turn:e.taught?"I'm done with the card.":"I'm done with the level-up."},{action:"done",params:{}}),D=(e,t,n,a)=>f({label:t,variant:n,icon:a},e?{action:"go",params:{to:e}}:{action:"group",params:{open:!1}}),W=[I?D(null,"Back",bY):u>0?D(o[u-1],"Back",bY):null,$&&p?D(p,"Next",a6,"arrow"):null,$||p?B(a6):null]
return P[a$](g([$||(p?D(p,"Next: "+L[p],aW,"arrow"):B(aW))]),W[bq](Boolean)?g(W):null),{root:H(e.step?s():r("Banked "+e.banked_xp+" / "+e.next_threshold+" XP"),P[Z](Boolean)),state:{picks:S,up:M}}},actions:{buy:{input:{slugs:{type:"array",items:{type:"string"},minItems:1,maxItems:4,description:"The Skills to learn, by slug."},group:{type:"string",optional:true,description:"Proficiency's challenge group."},n:{type:"integer",optional:true}},async run({slugs:t,group:n,n:a},{game,result:i}){if(q(i),S(i,a))return i
const r=await game.files("Character").get(i.id)
if(!r)throw new Error(i[ap]+aA)
if(M(i,r))return $(game,i,r)
const s=d(r),l=await _(game)
if(t[ah](ak)&&!m(r)[ah](n))throw new Error("Pick a challenge group for Proficiency"+(n?bQ+n+" has a row already.":bw)+ay)
let u=(e(r)[aj][aw]||0)-(e(r)[aj][aD]||0)
const p=[]
for(const e of t){const t=k(l,s[al](p.map(e=>e[0])),u,o(r[an]),c(r[ai]),"",{},g(r))[bD](t=>t[aO]===e)
if(!t)throw new Error((l[bD](t=>t[0]===e)||[,,e])[2]+" can't be learned now (owned, too costly, a later Season, a missing Skill or crew role).")
const n=v(e,b(r)[al](p.map(e=>bP+e[0])))
if(n)throw new Error(t[aF]+" can't be learned: "+n+ay)
p[a$](l[bD](t=>t[0]===e)),u-=t[bJ]}await r[aV]({skills:(r[am]||[])[al](p.map(e=>({rank:1,skill:{slug:e[0],referenceId:e[1],fileTypeSlug:"valor-skill"},...ak===e[0]?{specialization:n}:{}})))})
const h=await game.files("Character").get(i.id),f=h&&au==typeof e(h)[aj][aD]?(e(h)[aj][aw]||0)-e(h)[aj][aD]:u,w=h?P(i,h):{}
return{...i,n:(i.n||0)+1,step:"n",notice:null,bought:(i.bought||[])[al](p.map(e=>e[2]+(ak===e[0]?" in "+n:""))),...w,card:{...w.card||i.card,sp:f},upgrades:h?await C(game,h):i[bs],newskills:h?await x(game,h,l):i[be]}}},learn:{input:{id:{type:"string"},n:{type:"integer",optional:true}},async run({id:t,n},{game,result:a}){if(q(a),S(a,n))return a
const i=await game.files("Character").get(a.id)
if(!i)throw new Error(a[ap]+aA)
if(M(a,i))return $(game,a,i)
const r=(await B(game,i,a[bK]))[bD](e=>e.id===t),s=(a[bK]||[])[bD](e=>(e[K][ae]||e[K][aO])===t)
if(!r)throw new Error("That move is on the sheet already, or gone. Nothing was learned.")
if(r.off)throw new Error(r[aF]+bQ+r.off+ay)
const l={technique:s[K],core_power:r.cp,ultimate_slot:r.slot},o=(i[af]||[])[aZ](),c=r.old?o.findIndex(e=>I(e[K],s[a8])):-1
c>=0?o[c]=l:o[a$](l)
const u=((await game.files("Technique").get(s[K])||{})[bI]||[])[Z](e=>/^(armament|observation|conquerors)-haki$/.test(e[aO]||e.$slug||"")&&!(i[bI]||[])[bq](t=>(t[aO]||t.$slug)===(e[aO]||e.$slug)))
await i[aV]({techniques:o,...u[ad]?{sources:(i[bI]||[])[al](u)}:{}})
const p=await game.files("Character").get(a.id)
if(e(p)[K][Q]<0)throw new Error(r[aF]+": Not enough Technique points. Nothing was learned.")
return D({...a,notice:null,learned:(a[aH]||[])[al](r[aF]),...P(a,p),story:await B(game,p,a[bK]),upgrades:await C(game,p)})}},group:{input:{open:{type:"boolean"}},run:async({open:e},{result:t})=>(q(t),{...t,step:"n",newskills:{...t[be],pick:e}})},go:{input:{to:{type:"string"}},run:async({to:e},{result:t})=>(q(t),{...t,notice:null,step:Object.keys(L)[ah](e)?e:t.step||"n"})},package:{input:{},async run(e,{game,result:t}){if(q(t),t[ax])throw new Error("The package is already applied.")
const n=await G(game,t)
await V(game,n)
const a=await game.files("Character").get(t.id),i=a?{...n,...P(n,a),story:await B(game,a,t[bK])}:n
return i[ax]?D(i):i}},done:{input:{},startsTurn:true,async run(t,{game,result:n}){q(n)
const a=await game.files("Character").get(n.id),i=a?e(a):null,r=n.card,s=(i?i[ab][Q]:r.left)+" attribute, "+(i?i[aj][Q]:r.sp)+" Skill and "+(i?i[K][Q]:r.tp)+" Technique points"
return{...n,...a?P(n,a):{},done:"Points left stay banked: "+s+bw,gm:n[ap]+(n.fresh?" has spent their starting points. "+s+" stay banked for later. Confirm in one line, then run Do First.":n.taught?" is done with the card. Learned: "+((n[aH]||[])[ba](bj)||"nothing")+". "+s+" stay banked for later. Confirm in one line, then answer the player's last story action.":" is done with the level-up. "+s+" stay banked for later. Confirm in one line, then go on with the story from where it paused.")}}},all_skills:{input:{},startsTurn:true,run:async(e,{result:t})=>(q(t),{...t,gm:"Run Spend Points with character "+t[ap]+": its card lists every Skill and Flaw. Say in one line that the card is ready. Write no story."})},rework:{input:{name:{type:"string"}},startsTurn:true,run:async({name:e},{result:t})=>(q(t),{...t,gm:"Run Build Technique with character "+t[ap]+' and change "'+e+"\": its card changes the move's Extras and Limits. Write no story."})},up:{input:{s:{type:"array",optional:true,description:"Ranks to add, one number a Skill row of the card."},t:{type:"array",optional:true,description:"Core Power to add, one number a Technique row of the card."},n:{type:"integer",optional:true}},async run({s:t,t:n,n:a},{game,result:i}){if(q(i),S(i,a))return i
const r=await game.files("Character").get(i.id)
if(!r)throw new Error(i[ap]+aA)
if(M(i,r))return $(game,i,r)
const s=await C(game,r),l=i[bs]||{},o=e(r),c=(e,t,n)=>(e||[]).map((e,a)=>({x:e,u:t[bD](t=>t.id===e.id),by:Math.max(0,Math.floor(Number((n||[])[a])||0))}))[Z](e=>e.by>0),u=c(l[am],s[am],t),p=c(l.techs,s.techs,n)
if(!u[ad]&&!p[ad])throw new Error("Pick at least 1 rank or 1 Core Power.")
for(const e of u[al](p)){if(!e.u)throw new Error(e.x[aF]+" can't be raised.")
if(e.by>e.u.max)throw new Error(e.u.off||e.u[aF]+" can go up "+e.u.max+" now.")}const h=(o[aj][Q]||0)-u[aC]((e,t)=>e+t.by*t.u[bJ],0),m=(o[K][Q]||0)-p[aC]((e,t)=>e+t.by,0)
if(h<0||m<0)throw new Error(N(h,m))
const d={skills:r[am]||[],techniques:r[af]||[]},f={skills:d[am],techniques:d[af]}
for(const e of u){const t=t=>t&&t[aj]&&(t[aj][aO]||t[aj][ae])+"|"+(t[ac]||"")===e.u.id
if(!e.u.ref||f[am][bq](t)){if(!f[am][bq](t))throw new Error(a0)
f[am]=f[am].map(n=>t(n)?{...n,rank:(n[bh]||1)+e.by}:n)}else f[am]=f[am][al]([{skill:e.u.ref,rank:e.by,specialization:e.u.id[aZ](e.u.id[aJ]("|")+1)}])}for(const e of p){const t=(r[bL]||[])[bD](t=>t&&t.T&&t.T.key===e.u.id&&t.q&&aH===t.q[bd]),n=t&&t.q[K],a=e=>e&&e[K]&&n&&(e[K][ae]&&n[ae]?e[K][ae]===n[ae]:(e[K][aO]||e[K])===(n[aO]||n))
if(!f[af][bq](a))throw new Error(a0)
f[af]=f[af].map(t=>a(t)?{...t,core_power:(t[Y]||1)+e.by}:t)}await r[aV](f)
const g=await game.files("Character").get(i.id)
if(e(g)[aj][Q]<0||e(g)[K][Q]<0)throw new Error(N(e(g)[aj][Q],e(g)[K][Q]))
return D({...i,notice:null,ranked:(i.ranked||[])[al](u.map(e=>e.u[aF]+bn+(e.u[bh]+e.by)),p.map(e=>e.u[aF]+" Core Power "+(e.u.cp+e.by))),...P(i,g),upgrades:await C(game,g),story:await B(game,g,i[bK])})}},raise:{input:{guts:{type:"integer",minimum:0,maximum:27,optional:true},mind:{type:"integer",minimum:0,maximum:27,optional:true},spirit:{type:"integer",minimum:0,maximum:27,optional:true},agility:{type:"integer",minimum:0,maximum:27,optional:true},strength:{type:"integer",minimum:0,maximum:27,optional:true},n:{type:"integer",optional:true}},async run(a,{game,result:i}){if(q(i),S(i,a.n))return i
const r=await game.files("Character").get(i.id)
if(!r)throw new Error(i[ap]+aA)
if(M(i,r))return $(game,i,r)
const s={}
let l=0
for(const e of t)s[e]=a[e]||0,l+=s[e]
if(l<1)throw new Error("Pick at least 1 point.")
if(l>e(r)[ab][Q])throw new Error(r[aE]+" has "+e(r)[ab][Q]+" attribute points left.")
const o={...r[ai]},c=[]
for(const a of t){if(!s[a])continue
const t=(o[a]||0)+s[a]
if(t>e(r)[ab].cap)throw new Error(n[a]+" can go up to "+e(r)[ab].cap+bw)
o[a]=t,c[a$](n[a]+bn+t)}await r[aV]({attributes:o}),await V(game,i)
const u=await game.files("Character").get(i.id)
return D({...i,notice:null,spent:i[aD][al](c),...P(i,u)})}}}})

