// $craft {"referenceId":"01a250fa-c026-722d-a600-e826a0ff41f8","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="$referenceId",ac="length",ad="filter",af="includes",ag="fileTypeSlug",ah="toLowerCase",ai="name",aj="operationAvailability",ak="$name",al="stringify",am="people",an="Character",ao="file",ap="Valor combat",aq="trackers",ar="isPlayer",au="status",av="Player faction",aw="replace",ax="primaryFaction",ay="active",az="push",aA="Promoted",aB=": the once list is full (8)",aC="entries",aD="some",aE="startsWith",aF="Open Get updates and take the Canon Calendar page.",aG=" about ",aH="character",aI="find",aJ="person",aK="established",aL="available",aM="slice",aN="fields",aO="place",aP="flatMap",aQ="label",aR="relationships",aS="Join notices",aT="Away jobs",aU="Whereabouts & Task",aV=" — not written, pick another score",aW="enemy",aX="NPC",aY="subject",aZ="situation",a$="vital_status",a_="history",a0="partner",a1="update",a2="faction",a3="test",a4="fight",a5="dead",a6="monster",a7="string",a8="npc",a9="Fight ID",ba="marks",bb="roster",bc="records",bd="isInteger",be="values",bf="isArray",bg="monsters",bh="request",bi="Party",bj=", ",bk="has seen is full: ",bl="scheduled",bm="Where now",bn="member",bo="flunky",bp="parse",bq="$fileTypeSlug",br="npc_type",bs="live",bt="time",bu="heard of",bv="New acquaintance",bw=". ",bx="Day ",bz="ally",bA="ship-compartment",bB="respect",bC="split",bD="findIndex",bE="availability",bF="hidden",bG=": no file found",bH="; real name: ",bI="current",bJ="factionTies",bK="wounded",bL=" ",bM=": ",bN="seen",bO="Fight return",bP=" · ",bQ="fighters",bR="ready",bS="Reserves",bT="neutralized",bU="count",bV="Split Party",bW="Shared foes",bX="exec",bY="resolution_notes",bZ="kinds",b$="join",b_="respect +1",b0="Live bonds",b1="Scene cast",b2="indexOf",b3="former",b4=".",b5="requires_people",b6="missing",b7="preferred",b8="Away isle",b9="Last hour",cc="Scene end",cd="$slug",cf=" (",cg="here",ch="resolved",ci="side",cj="ship",ck="captured",cl="deployed",cm="Progress",cn=" and won",co="trust +1",cp="every",cq="isSafeInteger",cr="world_changes",cs="#dc2626",ct="requires",cu="Trouble",cv="bonds",cw="b_change"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const r=await t(game,!1),a=r&&r[e]&&r[e][n]
return null==a?null:JSON[bp](JSON[al](a))}
async function r(game,e,n,r){const a=await t(game,!0),i={...a&&a[e]||{}}
if(null==r||""===r){if(!(n in i))return
delete i[n]}else i[n]=r
await a[a1]({[e]:i})}const a=(game,e)=>n(game,ba,e),i=(game,e,t)=>r(game,ba,e,t),s=e=>bc===e.kind&&"Vessel"===e[aQ],o=e=>e[aq][aI](e=>"On Ship"===e[ai]),l=e=>e?.[aN]?.[aI](s)?.[aC]||[],c=e=>{const t=e&&e[bt]
return t&&Number[bd](t.day)?t.day:Number((/\bday\s+(\d+)/i[bX](String(t&&(t[aQ]||t)||""))||[0,1])[1])},f=e=>String(e??"")[ah]().normalize("NFD")[aw](/[\u0300-\u036f]/g,"")[aw](/['’"]/g,"")[aw](/[^a-z0-9]+/g,bL).trim(),u=(e,t)=>{const n=String(e??"")[aw](/\s+/g,bL).trim()
return n[ac]>t?n[aM](0,t-1).trimEnd()+"…":n},d=e=>String(e??"")[ah]()[aw](/ \(heard of\)$/,"")[aw](/[^a-z0-9]+/g,"-")[aw](/^-+|-+$/g,"")
function h(e,t){if(!e||!t)return!1
const n=t[ab]||t[aa],r=t[cd]||t.slug,a=t[bq]||t[ag]
if(a7==typeof e){const a=e[bC]("#")[0]
return a===r||a===n||a===t.$id}const i=e[aa]||e[ab]
return n&&i?n===i:e===t||!!r&&(e.slug||e[cd])===r&&(!e[ag]||!a||e[ag]===a)}function m(e,t,n){let r=e[bD](e=>e&&h(e[aJ],t))
if(r<0&&(r=e[bD](e=>function(e,t){return!(!e||!t)&&(e[aJ]?h(e[aJ],t):!!e[ai]&&d(e[ai])===d(a7==typeof t?t:t[ak]||t[ai]))}(e,t))),r<0&&n){const t=e[ad](e=>e&&!e[aJ]&&d(e[ai])===d(n))
1===t[ac]&&(r=e[b2](t[0]))}return r}function p(e,t,n,r,a){const i=(e||[])[aM](),s=r||{},o=e=>{a&&a[az](e)},l=m(i,t,s[b3]),c=!!(t[ab]||t[aa]||t.slug||t[cd]),f=l<0?{...c?{person:t}:{},status:s.heard?bu:ay,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[l]},h=e=>String(e)[ah]()
let p=l<0&&(s.heard||s.met||!c)?1:0
l>=0&&!f[aJ]&&c&&(f[aJ]=t,p++)
const g=l>=0&&bu===f[au]&&!s.heard&&(s.met||(n||[])[ac])
g&&(f[au]=ay,p++)
const w=(l<0||g&&!(f[a_]||[])[ac])&&/^(Day \d+), ([^:]+): (.*)$/[bX](String((n||[])[0]||""))
w&&(f[a_]=[u(w[1]+bM+(/^met them\.?$/[a3](w[3])?"met at "+w[2]+b4:w[3][aw](/\.$/,"")+cf+w[2]+")."),160)])
const y=String(f.knows_as||""),b=y[bC](bH)[0]||s[ai]||"",v=s.real?b&&d(b)!==d(s.real)?u(b,50)+bH+u(s.real,50):u(s.real,50):y||u(s[ai]||"",50)
v&&v!==y&&(f.knows_as=v,p++)
const k=(f.has_seen||[])[aM](),S=(f.told||[])[aM](),I=(n||[])[aM]()
for(const e of s[bN]||[]){const t=u(e,60)
if(t&&!k[aD](e=>h(e)===h(t))){if(k[ac]>=16){const e=k[bD](e=>/^move: /[a3](e))
if(e<0&&/^move: /[a3](t)){o(bk+t+" not kept")
continue}o(bk+k.splice(e<0?0:e,1)[0]+" dropped")}k[az](t),p++}}for(const e of s.told||[]){const t=u(e,160)
t&&!S[aD](e=>h(e)===h(t))&&(S[ac]>=8?o("told holds 8 lasting facts, the most: fact not saved"):(S[az](t),p++))}let $=(f.learned||[])[aM](),M=(f.older||[])[aM]()
for(const e of I){const t=u(e,160)
if(t&&!$.concat(M,S)[aD](e=>h(e)===h(t))){for($[az](t),p++;$[ac]>8;)M[az]($.shift())
for(;M[ac]>60;){let e=M[bD]((e,t)=>t+1<M[ac]&&e[ac]+M[t+1][ac]+3<=300)
e<0&&(e=0),M.splice(e,2,u(M[e]+" | "+M[e+1],300))}}}return p?(f[ai]=t[ak]||t[ai]||f[ai]||s[ai],k[ac]&&(f.has_seen=k),S[ac]&&(f.told=S),$[ac]&&(f.learned=$),M[ac]&&(f.older=M),l<0?i[az](f):i[l]=f,i):null}const g=["trust","affection","respect","fear","obligation"],w=["active","strained","hostile","distant","ended"],y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=e=>"fear"===e||"obligation"===e?0:-5,v=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
function k(e){const t={}
if(e&&"object"==typeof e){for(const n of g)null!=e[n]&&Number.isFinite(Number(e[n]))&&(t[n]=Math.round(Number(e[n])))
return t}const n=String(e||"")[ah]()
for(const e of g){const r=new RegExp(e+"\\s*[:=]?\\s*(?:to\\s*)?([+-]?\\s*\\d+|up|down)")[bX](n)||new RegExp("([+-]\\s*\\d+)\\s*(?:to\\s*)?"+e)[bX](n)
r&&(t[e]="up"===r[1]?1:"down"===r[1]?-1:Number(r[1][aw](/\s/g,"")))}return t}async function S(game,e,t,n,r,a){const i=f(t)+(n?"|e":"")
if(r.has(i))return r.get(i)
const s=(e[am]||[])[aI](e=>e&&e[ao]&&f(e[ai])===f(t)),o=a?.[ag]||s?.[ao]?.[ag]
let l=null
for(const e of a8===o?[aX]:aH===o?[an]:n?[an,aX,"Ego"]:[an,aX]){try{l=await game.files(e).get(a||(s&&o?s[ao]:t))}catch(e){l=null}if(l)break}return r.set(i,l),l}function I(e,t,n,r,a){const i=(e||[])[aM](),s=m(i,t,r[b3]),o=s<0?{person:t,status:ay,history:[]}:{...i[s],history:(i[s][a_]||[])[aM]()}
o[aJ]||(o[aJ]=t),bu===o[au]&&(o[au]=ay),o[ai]=t[ak]
const l=s<0||!o.bond&&g[cp](e=>!o[e])&&!o[bI],c=r[aK]?r.why:a+bM+r.why,f=o[a_][aD](e=>e===c||String(e).endsWith("; "+c))
if(f&&!r[a4]&&(!r[aK]||!g[aD](e=>void 0!==n[e]&&y(n[e],b(e),5)!==(o[e]||0))))return null
const d=[],h=[]
for(const e of g){const t=o[e]||0,a=void 0===n[e]?t:r[aK]?y(n[e],b(e),5):l?y(n[e],Math.max(-2,b(e)),2):y(t+y(n[e],-1,1),b(e),5)
a!==t?d[az](e+bL+t+"->"+a):n[e]&&!r[aK]&&(n[e]>0?t>=5:t<=b(e))&&h[az](e+" already "+t),o[e]=a}r.bond?o.bond=u(r.bond,80):o.bond||(o.bond=bv),o[au]=w[af](r[au])?r[au]:o[au]||ay
const p=u(r[bI],160)
return p&&(o[bI]=p),o[a_]=f?o[a_]:function(e,t){let n=[...e||[],t]
for(;n[ac]>3;){const e=n[0]+"; "+n[1]
n=[e[ac]>600?e[aM](0,599).trimEnd()+"…":e,...n[aM](2)]}return n}(o[a_],c),s<0?i[az](o):i[s]=o,{rows:i,moved:d,held:h}}const $=e=>new Map(e[ad](e=>e[ao]?.[aa]).map(e=>[e[ao][aa],e[ai]]))
async function M(game,e,t,n,r){const a=[],i=[]
let s=1
for(const o of n){const n=o?.[aJ]&&!o[ai]&&i[ac]<4&&o[aJ][aa],l=n&&(r?.get(n)||s-- >0&&(await game.files({npc:aX,ego:"Ego"}[o[aJ][ag]]||an).get(o[aJ]))?.$name)
if(!l){a[az](o)
continue}const c={...o,name:l,bond:o.bond||bv,status:w[af](o[au])?o[au]:ay,history:o[a_]?.[ac]?o[a_]:[t+": Met "+l+b4]}
for(const e of g)c[e]=Number.isFinite(c[e])?c[e]:0
a[az](c),i[az](e[ak]+"'s row about "+l+" filled")}return{rows:a,filled:i}}async function j(game,e,t){if(e[aD](e=>h(e[aJ],t)))return e
const n=e[ad](e=>e[aJ]?.[aa]&&e[aJ].slug===t[cd]&&e[aJ][ag]===t[bq])
if(1!==n[ac])return e
const r=n[0],{referenceId:a,fileTypeSlug:i}=r[aJ]
return await game.files(a8===i?aX:"ego"===i?"Ego":an).get({referenceId:a,fileTypeSlug:i})?e:e.map(e=>e===r?{...e,person:t}:e)}function C(e,t){const n=e.ref,r=n?.[aa]||n?.[ao]?.[aa]||n?.[ao]
return r?r===t[ao]?.[aa]:n?.[ai]?.[ah]()===t[ai][ah]()}async function N(game,e,t,n){const r=await j(game,e[aR]||[],t),a=r[m(r,t)]?.once||[],i=n?.[aE]("f@")?a[ad](e=>!e[aE]("f@")):a
return{rows:r,kept:i,paid:a[af](n),full:i[ac]>=8}}function x(e){let t=2166136261
for(const n of String(e||"")[aw](/\s+/g,bL).trim())t=Math.imul(t^n.codePointAt(0),16777619)
return(t>>>0).toString(36)}async function P(game,e){const t=(e,t)=>({tell_them:e,next_call:null,run_again:null,...t}),n=e=>t(e+" No affiliation changed."),r=await game.currentState.get(),s=Number[cq](r[bt]?.day)?r[bt].day:Number((/\bday\s+(\d+)/i[bX](String(r[bt]?.[aQ]||r[bt]||""))||[0,0])[1]),o=e.auto||s
if(!o||r[aq][aD](e=>ap===e[ai]))return n("Check recruitment after the fight and once the day is known.")
const l=await game.files("Lore").get("Canon Calendar"),c=e=>new RegExp("```"+e+"\\s*([\\s\\S]*?)```")[bX](l?.content||"")?.[1]
let f,d
try{f=JSON[bp](c("state")),d=Object[be](JSON[bp](c("json"))).flat()[ad](e=>e[1]<=o)[ac]-1}catch{return n(aF)}const h=f?.recruitments
if(!Array[bf](h)||4!==h[ac]||h[aD](e=>!Array[bf](e)||6!==e[ac]||a7!=typeof e[0]||!e[0].trim()))return n(aF)
const m=e.event.trim(),p=h[aI](e=>e[0]===m)
if(!p||d<0)return n("Use the exact recruitment event on the current Canon Calendar.")
const g=await game.files("World Event").get(m)
if(!g||g[ak]!==m)return n("The recruitment event is missing.")
if(![bl,ay][af](g[au]))return n(m+" is already "+g[au]+b4)
const w=g[cr]?.[0],y=g[b5]?.[0],b=(e,t)=>e&&t&&(e[aa]?e[aa]===(t[ab]||t[aa]):e.slug?e.slug===(t[cd]||t.slug):e[ai]&&e[ai][ah]()===t[ak]?.[ah]())
if((y?.slug||null)!==p[4]||g[aY]?.slug!==p[2]||g.factions?.[0]?.slug!==p[3]||1!==g[cr]?.[ac]||"joins_faction"!==w.change||!w.primary||!b(w[aH],g[aY])||!b(w[a2],g.factions[0])||!g.causes?.[ac]||g.world_changes_applied)return n("Check the recruitment event and its participants before deciding.")
const[v,k]=await game.files("Character").getMany([g[aY],...y?[y]:[]]),S=await game.files("Faction").get(w[a2])
if(!b(g[aY],v)||!b(w[a2],S)||y&&!b(y,k))return n("Check the missing participant or faction.")
const I=p[5]&&await game.files("Faction").get(p[5])
if(p[5]&&I?.[cd]!==p[5])return n("Check the previous faction.")
const $=await a(game,bm)||{},M=r[aq][aI](e=>bi===e[ai])?.[aN]||[],j=[v,k][ad](Boolean),C=j.map(e=>{const t=r[am][aI](t=>b(t[ao]?.[aa]?t[ao]:t,e)),n=t?.[ar]||M[aD](t=>av!==t[aQ]&&t[aC]?.[aD](t=>b(t.ref,e))),a=$.at?.[e[ab]],i=$[a5]?.[e[ak]]?a5:t?.out?"out":e[a$]&&"alive"!==e[a$]?e[a$]:e[aj]||aL
return{name:e[ak],id:e[ab],player:!!t?.[ar],party:!!n,here:!!t,availability:i,at:t?r[aO]?.[ai]||"present":a?.[0],recorded:a,faction:e[ax]?.slug,situation:u(e[aZ],200),history:x(JSON[al]([e.notes,e[aZ],e[aR]?.[ad](e=>j[aD](t=>b(e[aJ],t)))]))}}),N=S[bb]||[],P=v[bJ]||[],O=N[aD](e=>b(e[bn],v)),T=P[aD](e=>b(e,S)),_=b(v[ax],S),E=I?.[bb]||[],A=E[aD](e=>b(e[bn],v)),F=M[aD](e=>av===e[aQ]&&e[aC]?.[aD](e=>b(e.ref,S))),L=g.causes[aM](0,5).map(e=>u(e.condition,200)+cf+e[au]+")"),J={event:m,day:s,requires:L,party:C,faction:S[ak],enrolled:O,tied:T,primary:_},q=x(JSON[al]([J,g.causes,F,A,S[au],k&&S.boss,v[bJ]])),z=k?.[ak]||S[ak],[W,D]=C,R=C[aD](e=>aL!==e[bE])||S[au]&&ay!==S[au]||g.causes[aD](e=>"intact"!==e[au])?"A participant or a required condition is unavailable.":!k||b(k[ax],S)&&b(S.boss,k)?_||!v[ax]||b(v[ax],I)?W.player&&!_?"Let the player choose first. Record their chosen primary faction before confirming their own membership.":!W.party||_||F||D?.player?"":"Respect the player's existing crew and choice.":"Check the recruit's current commitment.":"The captain no longer represents that crew.",V=!_&&D&&(D.party&&!D[cg]&&!W.party||W[cg]!==D[cg]||!W[cg]&&W.at&&D.at&&W.at!==D.at&&![W.at,D.at][aD](e=>"crew"===e||e[aE]("with ")))&&"The live records put the travelers apart. Establish their meeting first."
if(e.auto&&!_){const t=r[aq][ad](e=>/^(Split Party|Guests aboard)$/[a3](e[ai]))[aP](e=>e[aN]||[])[aP](e=>e[aC]||[]),n=M[aI](e=>av===e[aQ])?.[aC]?.[0]?.ref,a=n&&!F?await game.files("Faction").get(n[aa]||n[ao]?.[aa]||n[ai]):null,i=C[aI]((e,n)=>e.party||e[cg]||t[aD](e=>b(e.ref,j[n]))||a?.[bb]?.[aD](e=>b(e[bn],j[n]))),s=j[aI](e=>{const t=$.states?.[e[ab]]?.[0]||f.base?.[e[ab]]?.[0]
return t&&x(e[aZ]||"")!==t}),o=C[aI](e=>aL!==e[bE]),l=i?i[ai]+" is with the player":o?o[ai]+" is "+o[bE]:e.changed||R&&"the records speak against it"||(s?"play changed where "+s[ak]+" stands":"")
if(l)return{why:l,bar:R||V,reviewed:q,who:v[ak],target:k?.[ak]||S[ak]}}e.auto&&Object.assign(e,{reviewed:q,met:!0,accepted:!0,outcome:_?v[ak]+" belongs to the "+S[ak]+b4:k?v[ak]+" met "+k[ak]+" and joined the "+S[ak]+b4:"The "+S[ak]+" accepted "+v[ak]+b4})
const B=e=>t(e+" Keep this choice open unless both sides agreed or it is permanently impossible.",{review:{...J,reviewed:q},next_call:"For a final decision, run World Update with recruit "+JSON[al]({event:m,reviewed:q})+". Inside recruit choose one option. For a confirmed join, add met true, accepted true and outcome describing the meeting and agreement. For permanent refusal or impossibility, add only permanent true and instead explaining why. Name "+v[ak]+" and "+z+" in either account. Otherwise stop."})
if(e.reviewed!==q)return B("Check the meeting, freedom to choose and both decisions, including any offscreen encounter.")
const U=[v[ak],z].map(e=>e[ah]()),G=e=>U[cp](t=>e[ah]()[af](t))
if(e.permanent&&G(u(e.instead,400))&&!e.accepted&&!e.met&&!e.outcome&&!_)return await g[a1]({status:"diverged",resolution_notes:(g[bY]||"")+"\nDay "+o+bw+u(e.instead,400)}),t("Recorded the alternative to "+m+b4,{diverged:m})
const K=u(e.outcome,400)
if(e.permanent||e.instead||!e.met||!e.accepted||!e.auto&&!G(K))return B("No confirmed meeting and mutual acceptance on record.")
if(!e.auto&&(R||V))return n(R||V)
const H={}
if(!_){H[ax]=w[a2]
const t=v[ab],n=$.states?.[t]||[f.base?.[t]?.[0]||"",-1],r=n[0],a=v[aZ]||"",i=bx+o+bw+K,s=x(a)===r?i:i+bL+a
!(e.auto&&n[1]>d)&&s[ac]<=500&&s.trim()[bC](/\s+/)[ac]<=50&&!a[af](K)&&(H[aZ]=s),x(a)!==r?n[0]="played":H[aZ]&&(n[0]=x(H[aZ])),n[2]||=f.base?.[t]?.[2]||aL,n[3]=S[cd],($.states||={})[t]=n,($.joinDay||={})[t]=o,A&&await I[a1]({roster:E[ad](e=>!b(e[bn],v))})}const Z=_?P:P[ad](e=>!b(e,I));(!T||Z[ac]<P[ac])&&(H[bJ]=T?Z:[...Z,w[a2]]),w.rank&&!v.rank_held&&(H.rank_held=e.auto&&$.owed?.[v[ab]]||w.rank),Object.keys(H)[ac]&&await v[a1](H),O||await S[a1]({roster:[...N,{member:g[aY]}]}),_||(!k||W.party||W.recorded?.[1]>d||(($.at||={})[v[ab]]=["crew",d]),await i(game,bm,$))
const Q=_?s:o
return await g[a1]({status:ch,last_fired_day:Q,world_changes_applied:!0,resolution_notes:(g[bY]||"")+"\nDay "+Q+bw+K}),t("Recorded "+v[ak]+" with "+S[ak]+" on Day "+Q+b4,{joined:m,news:!_&&K})}const O=e=>Number[cq](e)&&e>=0
function T(e){const t=e?.[aQ]??e,n=a7==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bX](t)
if(!n)return null
let r=+n[2]
if(n[4]?!r||r>12:r>23)return null
n[4]&&(r=r%12+("pm"===n[4][ah]()?12:0))
const a=60*(24*+n[1]+r)+ +n[3]
return O(a)?a:null}async function _(game,e,t){const n=await a(game,"Cleared Flunkies")
return n?.[aO]===(e=>e[aO]?.[ao]?.[aa]||e[aO]?.[ai]||JSON[al](e.travel||null))(e)&&n[a4]===(e=>e?.[aN][aI](e=>a9===e[aQ])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const E=e=>String(e||"").trim()[aw](/ +\d+$/,""),A=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][af](e),F=e=>((e[aq]||[])[aI](e=>bi===e[ai])?.[aN]||[])[ad](e=>bc===e.kind&&av!==e[aQ])[aP](e=>e[aC]||[]).map(e=>String(e.ref?.[ai]||"")[ah]())[ad](Boolean),L=(e,t,n=t[ao]?.[ai])=>[t[ai],n][aD](t=>t&&e[af](String(t)[ah]())),J=e=>new Set(F(e)),q=(e,t)=>e[ar]||bz===e[ci]||aW!==e[ci]&&(t.has(z(e[ai]))||t.has(z(e[ao]?.[ai]))),z=e=>String(e||"")[ah](),W=e=>z(E(e)),D=(e,t)=>[e.seat,...e.locations||[]][aD](e=>"location"===e?.[ag]&&e[aa]===t),R=(e,t)=>t?.[a2]?.[aa]===e[ab]&&[e.flagship,...e.ships||[]][aD](e=>e?.[aa]===t[ab]),V=e=>e&&Number[bd](e.capacity)?y(e.capacity,0,24):24,B=(e,t)=>{const n=t?.jobs?.[bO],r=e[aO]?.[ao]?.[aa]
return r&&n?.at===r&&!n.c?n.back:r},U=e=>a6===(e[ao]||e.of)?.[ag]&&(e[ao]||e.of)[aa],G=(e,t,n)=>!e[ar]&&aW===e[ci]&&!n?.[e[ai]]&&t[af](U(e)),K=e=>ay===e[au]
function H(e,t,n){const r=e=>null!=n&&null==T(e)?function(e){const t=e%1440,n=Math.floor(t/60)
return bx+Math.floor(e/1440)+bj+(n%12||12)+":"+String(t%60).padStart(2,"0")+bL+(n<12?"am":"pm")}(n):e,a=e[bK][ad](e=>null==n||n-(T(e[bt])??n)<1440).map(e=>({...e,time:r(e[bt])})),i=Math.min(e[bR]+e[bK][ac]-a[ac],Math.max(0,t-e[b6][ac]-a[ac]))
return{...e,ready:i,wounded:a,missing:e[b6].map(r)}}async function Z(game,e,t,n,r){const a=B(e,t)
if(!a)return
const i=e[aO][ao],s=t?.[ba]?.[bS]||{}
let o
if(bA===i[ag]){const e=await game.files("Ship Compartment").get(i)
if(!e?.[cj])return
if(o=await game.files("Ship").get(e[cj]),!o||o[ab]!==e[cj][aa])return}else cj!==i[ag]&&a===i[aa]||(o=await game.files("Ship").get(a))
const l=o?.[ab]||a
if(!n){const i=r[ad](e=>{return e.of&&(t=e[ai],/\bpirates$/i[a3](E(t)))
var t}),c=Object[be](s)[ad](e=>e.site===l),f=c[ad](n=>e[am][aD](e=>G(e,n[bZ],t[ba]?.[aA]))||r[aD](e=>n.names[af](z(e.of||e[ai]))||n[bZ][af](e.of))),u=o?.[a2]||1===f[ac]&&f[0].owner||1===i[ac]&&E(i[0][ai])||1===c[ac]&&c[0].owner
n=u?await game.files("Faction").get(u):await async function(game,e,t,n,r){const a=e[am][ad](e=>aW===e[ci]&&!e.out&&U(e)&&!t?.[ba]?.[aA]?.[e[ai]]&&r[aD](t=>z(t[ai])===z(e[ai])))
if(!a[ac])return
const i=n===e[aO][ao][aa]?e[aO][ai]:t.jobs[bO][ai],s=await game.files("Lore").get("Script Data - Factions"),o=[]
for(const e of String(s?.content||"")[bC]("\n")){const t=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bX](e)
t&&t[3][bC](bj)[aD](e=>e[aE](i+cf)&&e.endsWith(")"))&&o[az](t[2])}if(1!==o[ac])return
const l=await game.files("Faction").get(o[0])
return l&&D(l,n)&&l[bg]?.[aD](e=>a[aD](t=>U(t)===e[aa]))?l:void 0}(game,e,t,a,r)}if(!n?.[bg]?.[ac]||(o?!R(n,o):!D(n,l)))return
const c=n[ab]+"|"+l,f=n[bg].map(e=>e[aa])[ad](e=>e&&!A(e))
if(!f[ac])return
const u=V(o)
return{key:c,faction:n,r:H(s[c]||{owner:n[ab],site:l,ship:!!o,ready:u,wounded:[],lost:0,missing:[]},u,T(e[bt])),kinds:f,enabled:K(n)&&(!o||0!==o.hull)}}async function Q(game,e,n,r,a,i){const{key:s,r:o,kinds:l,enabled:c}=r,f=n?.[ba]||{},u={key:s,at:e[aO][ao][aa],home:B(e,n),enabled:c,before:a[ad](e=>e.out).map(e=>e[ai])},d=n||await t(game,!0)
return await d[a1]({marks:{...f,Muster:u,Reserves:{...f[bS],[s]:{...o,kinds:l,names:i}}}}),u}async function X(game,e,t,n,r){const a=e[aq][aI](e=>ap===e[ai]),i=e[am].concat(await _(game,e,a))[ad](e=>G(e,r[bZ],t[aA])&&!n.before[af](e[ai]))[ac]
return{used:i,free:n.enabled?Math.max(0,r[bR]-i):0}}async function Y(game,e,t){if(!t?.[aa])return!1
const n=e=>[a5,ck,bT,"defected"][af](e)
if(e[bb]?.[aD](e=>e[bn]?.[aa]===t[aa]&&n(e[au])))return!0
const r=await game.files(a8===t[ag]?aX:an).get(t)
return n(r?.[aj])||a5===r?.[a$]}let ee={}
const te=e=>{const t=String(e??"")[ah]().normalize("NFD")[aw](/[\u0300-\u036f]/g,"")[aw](/['’"]/g,"")[aw](/[^a-z0-9]+/g,"-")[aw](/^-+|-+$/g,"")
return ee[t]||t},ne={2:1,5:1,10:3,20:5},re=e=>e<=3?2:e<=7?5:e<=14?10:20
function ae(e,t){const n=e=>String(e||"")[ah]()[bC](/[^a-z0-9À-ɏ]+/)[ad](Boolean),r=n(e),a=n(t),[i,s]=r[ac]<a[ac]?[r,a]:[a,r]
return i[ac]>0&&i[cp](e=>s[aD](t=>((e,t)=>e===t||e[ac]>=4&&t[ac]>=4&&(t[aE](e)||e[aE](t)))(e,t)))}const ie=[[20,/\b(hunt|hunting|expedition|voyage|another (?:town|island|village))\b/],[10,/\b(search|searching|look for|looking for|find|finding|track|tracking|trade|trading|sell|selling|bargain|bargaining|infiltrat\w*|sneak\w*|spy|spying|steal\w*|rescu\w*|train|training|repair\w*|build(?:ing)? (?:a|an|the|up)|investigat\w*)\b/],[2,/\b(buy|buying|shop|shopping|fetch|fetching|deliver\w*|carry|carrying|message|errand|bring|bringing|collect\w*|cook|cooking)\b/],[5,/\b(guard\w*|watch\w*|scout\w*|ask|asking|heal\w*(?! from)|treat\w*|patrol\w*|lookout|protect\w*|working|studying|research\w*|follow\w*|shadow\w*)\b/]],se=/\b(captive|captured|prisoner|imprisoned|jail\w*|custody|cell|tied|held|chained|locked|kidnapped|caught|arrest\w*|unconscious|wounded|injured|hurt|cornered|dead)\b/,oe=/\b(captur\w*|captiv\w*|prison\w*|chain\w*|hostages?|cage\w*|cells?|brig|dungeon|taken|trapped|shackle\w*|abducted|restrained|bound(?! for)|gagged|surrounded|detain\w*|\w*cuff(s|ed)|enslav\w*|slaves?|execut\w*|confined)\b/
function le(e,t,n,r){const a=f(e),i=a+bL+f(t),s=e=>{const t=a.search(e)
return t<0?1e9:t},[o,l]=ie.map(([e,t])=>[e,s(t)]).reduce((e,t)=>t[1]<e[1]?t:e)
if(s(se)<l)return 0
if(r)return r
const c=n[aD](e=>e&&i[af](e))||/\b(the|our|on|crew s|crews) (ship|deck)\b/[a3](i)
return 1e9===l||c&&/\b(guard\w*|watch\w*|mind\w*|stay\w*|wait\w*|keep\w*|rest\w*)\b/[a3](a)?0:o}const ce=e=>{const t=f(e)
return/\b(sneak\w*|spy|spying|infiltrat\w*|shadow\w*|tail\w*|follow\w*|steal\w*)\b/[a3](t)?"stealth":/\b(ask|asking|talk\w*|trade|trading|sell|selling|bargain\w*|rumou?rs?|message|buy|buying|persuad\w*)\b/[a3](t)?"empathy":/\b(carry|carrying|build\w*|haul\w*|climb\w*|hunt|hunting|train|training|rescu\w*|chas\w*)\b/[a3](t)?"athletic":/\b(repair\w*|research\w*|study\w*|read\w*|heal\w*|treat\w*|chart\w*|investigat\w*)\b/[a3](t)?"knowledge":"observation"}
export default defineScript({visibility:"gm",description:"Run Meet with scene instead. Internal to Meet, Fight and World Update. Saves relationship and recruitment changes. Takes no input from the GM.",input:{by:{type:"string"},request:{type:"string"},public_scene:{type:"boolean",optional:true}},async run(e,{game}){if("f5x"===e.by)return async function(e,a){if("f5x"!==e.by)return async function(game,e="Run Fight."){throw new Error((await t(game))?.[a4]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(a.game)
const i=a.game,s=i.currentState,o=[0,0,0],l=new Map,game={currentState:{get:()=>s.get(),turnOrder:()=>s.turnOrder(),update:(...e)=>(o[0]++,s[a1](...e))},files:e=>{const t=i.files(e)
return{get:async(n,r)=>{const a=!r&&n&&e+"|"+(n[aa]||n.slug||n[ai]||n),i=a&&l.get(a)
if(i)return i
o[1]++
const s=await t.get(n,r)
return a&&s&&l.set(a,s),s},getMany:(e,...n)=>(o[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=l.get("pc")||(o[1]++,await i.playerCharacter())
return e&&l.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},c=await(async(e,a)=>{const i=JSON[bp](e[bh])
return i.zone?async function(game,{zone:e,clear:t},n){const r={signal:e}
let a
try{a=JSON[bp](e)}catch{return r}if(!a?.at||!a[a4]||a.zone&&!Array[bf](a.zone)||t&&!a.zone?.[ac])return r
const i=a.spots
let s
if(!t){if(!Array[bf](i)||!i[ac]||i[ac]>2||i[aD](e=>!/^([A-Z]+)[1-9]\d*$/[a3](e))||new Set(i).size!==i[ac])return r
const e=await game.currentState.get(),t=await game.currentState.turnOrder(),n=e[aq][aI](e=>ap===e[ai])
if(e[aO]?.[ao]?.[aa]!==a.at||!e.map?.grid||e.map.isParentMap||n?.[aN][aI](e=>a9===e[aQ])?.text!==a[a4]||t?.tracker!==n[ai])return r
if(s=a.due-t.round,!Number[bd](s)||s<1)return r}try{const e=await game.files("Location").get(a.at)
if(e?.[ab]!==a.at)return r
n[1]++
const o=await e.map()
if(!o?.ownMap)return r
const l=o.areas||[],c=l[ad](e=>!e[ao]&&!e.exit&&!e.image&&!e.locked&&cs===e.color&&a.zone?.[aD](t=>t.id===e.id&&t[ai]===e[ai]&&t.square===e.center?.square))
if(t)return c[ac]&&await e.updateMap({areas:Object.fromEntries(c.map(e=>[e.id,null]))}),r
if(!o.grid)return r
const f=e=>e+bP+s+(1===s?" round":" rounds"),u={},d=[]
for(const e of i){const t=c[aI](t=>t.center.square===e),n=f(e)
t?t[ai]!==n&&(u[t.id]={name:n}):l[aD](e=>e[ai]===n)||d[az]({kind:"area",name:n,squares:[e],color:cs})}if(!d[ac]&&!Object.keys(u)[ac])return r
const h=(await e.updateMap({...d[ac]&&{add:d},...Object.keys(u)[ac]&&{areas:u}})).areas[ad](e=>c[aD](t=>t.id===e.id)||!l[aD](t=>t.id===e.id)).map(e=>({id:e.id,name:e[ai],square:e.center.square}))
return{signal:JSON[al]({...a,zone:h})}}catch(e){if(!["LOCKED","NOT_OWN_MAP","REFERENCE_NOT_FOUND","SCHEMA_VALIDATION"][af](e.code))throw e
return r}}(a.game,i,a.spent):i.ff?async function(game,e){const t=await game.currentState.get(),a=t[aq][aI](e=>ap===e[ai])?.[aN][aI](e=>a9===e[aQ])?.text
if(!a)return{card:"",said:"",turned:0}
const i=await n(game,a4,"ff"),s=i?.id===a?i:{id:a,n:{}},o={...s.n},l={...s.p},c=[...s.t||[]],f=[]
for(const[t,n,r]of e.r||[])/hit$/i[a3](n)?f[az]([t,e.ff]):r&&(l[r]=[t,e.ff])
const u=await game.playerCharacter()
for(const[e,t]of Object[aC](l))u?.scene_state?.card_marks?.[af]("roll:"+e)&&(f[az](t),delete l[e])
const d=[],h=[],p=F(t),g=await n(game,ba,aA)||{},w=e=>!e[ao]&&!g[e[ai]]&&(e.of?.[aa]||e.of?.[ai])
for(const[e,n]of f){const r=t[am][aI](t=>t[ai]===e),a=r&&w(r),i=a||e,s=o[i]||[]
if(!r||s[af](n))continue
o[i]=[...s,n]
const l=o[i][ac]<2?[]:t[am][ad](e=>(a?w(e)===a&&bz===e[ci]:e===r)&&!e.out&&aW!==e[ci])
if(!l[ac])continue
const f=r[ao]||g[e]?.id,b=f&&await game.files(aH===r[ao]?.[ag]?an:aX).get(f),v=b?.[aR]||[],k=y(Math.trunc(v[m(v,u)]?.trust||0),-5,5),S=l.map(e=>e[ai])[b$](bj),I=1===l[ac],{total:$}=await game.roll("1d10"+(k<0?k:"+"+k),{reason:S+": loyalty + trust "+k,kind:"chance"}),M=$>=6
if(d[az](S+": loyalty "+($-k)+" + trust "+k+" = "+$+bw+S+(M?I?" stays.":" stay.":I?" turns on you.":" turn on you.")),M)continue
await game.currentState.update({people:Object.fromEntries(l.map(e=>[e[ai],{side:aW}]))}),h[az](S+(I?" has turned: an enemy now.":" have turned: enemies now."))
const j=I&&p[aI](e=>L([e],l[0]))||""
c[az]({names:l.map(e=>e[ai]),row:j,say:I?S+" turned on you in the fight. "+(j?"If "+S+" leaves the party, run Challenge Shift. If "+S+" stays, set ":"If "+S+" stays with you, set ")+S+"'s side back to ally.":S+" turned on you in the fight. If they stay with you, set each side back to ally."})}await r(game,a4,"ff",{id:a,n:o,p:l,t:c})
const b=d.map(e=>bL+e)[b$]("")
return{card:b,said:b+h.map(e=>bL+e)[b$](""),turned:h[ac]}}(a.game,i):async function(game,{encounter:e,cast:n,join:r,call:a}){const i=await game.currentState.get(),s=await t(game)
if(a)return async function(game,e,t,{owner:n,site:r,kind:a}){const i=await game.files("Faction").get(n)
if(i?.[ab]!==n||!K(i)||B(e,t)!==r||!D(i,r))return{}
const s=await Z(game,e,t,i,[])
if(!s?.enabled||s.r[cj]||s.r.site!==r||s.r.owner!==n)return{}
const o=t?.[ba]||{},l=o.Muster
if(l&&(l.key!==s.key||!l.enabled||l.at!==e[aO]?.[ao]?.[aa]||l.home!==r))return{}
const{kinds:c,r:f}=s,u=e[am][ad](e=>G(e,c,o[aA])),{free:d}=await X(game,e,o,l||{enabled:!0,before:u[ad](e=>e.out).map(e=>e[ai])},{...f,kinds:c})
if(!d||a&&!c[af](a))return{}
const h=(await game.files("Monster").getMany(a?[a]:c[aM](0,6))).filter(Boolean).find(e=>bo===e[br]&&!e.members?.[ac]&&e.home?.[aD](e=>e[aa]===r))
return!h||a&&h[ab]!==a||f[bK][aD](e=>e.id===h[ab]&&W(e.token)===z(h[ak]+" patrol"))?{}:(a&&!l&&await Q(game,e,t,s,u,f.names||[z(h[ak])]),{id:h[ab],name:h[ak],free:d})}(game,i,s,a)
if(r)return async function(game,e,t,{id:n,name:r,count:a}){const i=t?.[ba]||{}
let s=i.Muster,o=i[bS]?.[s?.key]
const l=e[am][aI](e=>z(e[ai])===z(r))
if(l&&(bz===l[ci]||l[ar]||l[ao]&&a6!==l[ao][ag]||i[aA]?.[l[ai]]))return{}
const c=e[aq][aI](e=>ap===e[ai])
if(A(n)){const t=e[am].concat(await _(game,e,c)),r=Math.max(0,3-t[ad](e=>U(e)===n)[ac])
return!a&&l?{}:{limit:Math.min(a||1,r)}}if(!o||s.at!==e[aO]?.[ao]?.[aa]){const a=await Z(game,e,t,null,[{name:r,of:n}])
if(!a?.[bZ][af](n))return{}
o={...a.r,kinds:a[bZ]}
const l=e[am][ad](e=>G(e,o[bZ],i[aA]))
s=await Q(game,e,t,a,l,o.names||[])}if(!o[bZ][af](n))return{}
const{used:f,free:u}=await X(game,e,i,s,o),d=u+(!a&&f<=o[bR]&&l&&!l.out&&!c[aN][aI](e=>"order"===e.kind)?.[aC][aD](e=>z(e[ai])===z(r))?1:0)
return d<(a||1)?{limit:d}:{}}(game,i,s,r)
const o=e?.[a2]&&await game.files("Faction").get(e[a2]),l=await Z(game,i,s,o,e?.generic?[...n,{of:e.generic}]:n)
let c=e?await async function(game,e,{faction:t,generic:n,count:r,level:a,entry:i,close:s},o,l,c,f){const u=new Map
let d,h=[]
const m=new Set((e[am]||[])[ad](e=>!e.out).map(e=>z(e[ai]))),p=o[ad](e=>!m.has(z(e[ai]))),g=p[aD](e=>e.of)?await game.files("Monster").getMany(p.map(e=>e.of||e[ai])):[],w=(e,t)=>{const n=g[p[b2](e)]
return n?n[ab]===t[ab]:!e.of&&W(e[ai])===W(t[ak])},y=(e,t)=>w(e,t)&&(e[bU]>1||bo===t[br]&&W(e[ai])===W(t[ak]))
if(t){if(!l)throw new Error("No Faction called "+t+". Check its name or slug and run Fight again.")
for(const e of l[bb]||[])e[bn]?.[aa]&&u.set(e[bn][aa],e[au])
const n=l.boss?.[aa]
n&&!u.has(n)&&u.set(n,null)
const i=(await game.files("Monster").getMany(l[bg]||[])).filter(Boolean)
h=i
const s=i[ad](e=>!A(e[ab])),o=s[ad](e=>bo===e[br]),m=o[ac]||r>1?o:s,g=c&&o[aI](t=>e[am][aD](e=>!e.out&&!e[bF]&&G(e,[t[ab]],f?.[aA])))
d=g||i[aI](e=>p[aD](t=>y(t,e)))||m[aI](e=>e[ab]===c?.r[b7])||c&&o[0]||m.sort((e,t)=>Math.abs(e.level-a)-Math.abs(t.level-a)||e.level-t.level)[0]}else d=await game.files("Monster").get(n)
const b=J(e),v=(e[am]||[])[ad](e=>!e.out&&!e[bF]&&!q(e,b)),k=new Set(o.map(e=>z(e[ai]))),S=v[ad](e=>u.has(e[ao]?.[aa])&&!k.has(z(e[ai]))),I=[]
for(const e of[an,aX]){const t=S[ad](t=>z(e)===t[ao][ag])
if(!t[ac])continue
const n=await game.files(e).getMany(t.map(e=>e[ao]))
t.forEach((t,r)=>{const a=n[r],i=u.get(t[ao][aa])
!a||i&&![aL,cl][af](i)||(aX!==e||a[a6])&&(a[aj]&&![aL,cl][af](a[aj])||I[az]({name:t[ai]}))})}const $=[...o,...I]
if(!d){if(t&&!r&&(I[ac]||v[aD](e=>k.has(z(e[ai]))&&u.has(e[ao]?.[aa])))&&$[ac]<=12)return{fighters:$}
throw new Error(t?t+" has no linked "+(r>1?"Flunky":"Monster")+" for this encounter. Name its opponents in fighters or add the faction's Monster link.":"The generic Monster "+n+" is missing.")}const M=d[ak],j=c&&v[aI](e=>G(e,[d[ab]],f?.[aA])),C=v[ad](e=>{return aW===e[ci]&&W(e[ai])===W(j?.[ai]||M)&&(!c||!f?.[aA]?.[e[ai]])&&(t=e.of,n=d,!!t&&(t[aa]?t[aa]===n[ab]:z(t[ai])===z(n[ak]))||e[ao]?.[aa]===d[ab])
var t,n}),N=C[aI](e=>z(e[ai])===z(M))||C[0],x=new Set(C.map(e=>z(e[ai]))),P=p[aI](e=>w(e,d)&&W(e[ai])===W(M))||(!N||c)&&p[aI](e=>y(e,d)),O=P?p[ad](e=>w(e,d)&&W(e[ai])===W(P[ai])):[],T=$[ad](e=>x.has(z(e[ai]))||O[af](e)),_=$[ad](e=>!T[af](e))
let E=N?.[ai]||P?.[ai]||M
const F=new Set([...e[am]||[],..._].map(e=>W(e[ai])))
for(let e=1;!N&&F.has(W(E));e++)E="Squad "+e+bL+M
if(_[ac]>=12)throw new Error("This encounter needs one more Fighters row. Keep at most 11 other entries before adding the troop.")
const L=[O[ac],...T.map(e=>e[bU]||1)],D=bo===d[br]?Math.max(r||(O[aD](e=>e[bU])?1:d.default_count)||1,C[ac],...L):Math.max(P&&r||1,...L),R={name:E,of:M,count:D}
return{fighters:[..._,R],roster:h,group:R,bring:!N}}(game,i,e,n,o,l,s?.[ba]):{fighters:n}
const f=await async function(game,e,t){const n=new Map,r=new Map
for(const a of t[bQ]){const t=e[am][aI](e=>z(e[ai])===z(a[ai]))
if(t?.[ao]&&a6!==t[ao][ag])continue
const i=U(t||{}),s=a.of&&z(t?.of?.[ai])!==z(a.of)||!i&&!t?await game.files("Monster").get(a.of||a[ai]):null,o=s?.[ab]||i
if(i&&s&&i!==o)throw new Error("Check the troop file for "+a[ai]+" before initiative.")
if(n.set(a,o),!A(o))continue
const l=r.get(o)||0
if(l+(a[bU]||1)>3)throw new Error((s?.[ak]||t.of?.[ai]||t[ao]?.[ai])+" has three people. Run Fight with at most three or ask for ordinary faction troops.")
r.set(o,l+(a[bU]||1))}return n}(game,i,c)
l&&(c=await async function(game,e,t,n,r,a){const{r:i,kinds:s,faction:o,enabled:l}=n,c=t?.[ba]||{},f=e[am],u=f[ad](e=>G(e,s,c[aA])),d=u[ad](e=>!e.out),h=r[bb]?.[ac]?r[bb]:(await game.files("Monster").getMany(o[bg])).filter(Boolean)
r[bb]=h
const m=h.map(e=>z(e[ak])),p=e=>f[aI](t=>z(t[ai])===z(e)),g=[],w=[],y=[]
let b=l?Math.max(0,i[bR]-d[ac]):0
for(const t of r[bQ]){const n=p(t[ai])
if(n&&(n.out||q(n,J(e))||c[aA]?.[n[ai]]||n[ao]&&a6!==n[ao][ag])){g[az](t)
continue}const o=a.get(t)
if(!s[af](o)){g[az](t)
continue}const l=d[ad](e=>U(e)===o&&W(e[ai])===W(t[ai]))[ac],f=t[bU]||1,u=Math.min(f,l+b)
b-=Math.max(0,u-l),u<f&&y[az](u+" of "+f+bL+t[ai]+" ready here."),u&&(t[bU]&&(t[bU]=u),t!==r.group&&i[b7]||(i[b7]=o),w[az](t[ai]),g[az](t))}if(!w[ac]&&!y[ac])return r
if(d[ac]>i[bR])throw new Error("Only "+i[bR]+" troops ready here. Set "+d[aM](i[bR]).map(e=>e[ai])[b$](bj)+" to neutral, then play the scene or run Fight with the standing opponents.")
if(!g[aD](t=>{const n=p(t[ai])
return!n||!n.out&&!q(n,J(e))}))throw new Error("No ready troops here. Play the scene or run Fight with the standing opponents.")
return await Q(game,e,t,n,u,m),{...r,fighters:g,roster:h,local:w,free:b,notes:y}}(game,i,s,l,c,f))
const u=c[bQ][b2](c.group)
return{fighters:c[bQ],group:u,bring:u>=0&&!!c.bring,notes:c.notes||[],local:c.local||[],free:c.free||0,roster:(c[bb]||[]).map(e=>({id:e[ab],level:e.level,npc_type:e[br]}))}}(a.game,i)})(e,{...a,game,spent:o})
return!c||"object"!=typeof c||Array[bf](c)?c:{...c,spent:o}}(e,{game})
if("joins"===e.by)return async function(game,e){const t=await game.currentState.get(),n=Number((/\bday\s+(\d+)/i[bX](String(t[bt]?.[aQ]||t[bt]||""))||[0,0])[1])||t[bt]?.day
if(!n||t[aq][aD](e=>ap===e[ai]))return{}
const r=await a(game,aS)||{},s=JSON[al](r),o=game.currentTurn
let l
try{l=JSON[bp](/```state\s*([\s\S]*?)```/[bX]((await game.files("Lore").get("Canon Calendar")).content)[1]).recruitments}catch{return{}}if(!Array[bf](l)||4!==l[ac]||l[aD](e=>!Array[bf](e)||a7!=typeof e[0]))return{}
const c=await game.files("World Event").getMany(l.map(e=>e[0])),u=c.map((e,t)=>({e,name:l[t][0],due:l[t][1]}))[ad](({e})=>e&&[bl,ay][af](e[au]))
if(!u[ac])return c[cp](Boolean)&&await i(game,aS,{done:!0}),{}
const d=e=>e&&t[am][aI](t=>t[ao]?.[aa]?t[ao][aa]===e[aa]:f(t[ao]?.slug||t[ai])===f(e.slug))
for(const t of u)t[bN]=r[t[ai]]||={},t.key=d(t.e[aY])&&!d(t.e[aY])[ar]?cg+(d(t.e[b5]?.[0])?"+":""):"",t.met=e&&t.key&&(t[bN].key||"")[ac]<t.key[ac]
const h=e&&!(r.next>o),m=u[ad](e=>e.due<=n),p=h&&m[ad](e=>e[bN].q).sort((e,t)=>(e[bN].asked||0)-(t[bN].asked||0))[0],g=u[ad](e=>e.met||e.due<=n&&(e===p||!e[bN].q||o-e[bN].at>11)).sort((e,t)=>!!t.met-!!e.met||(t===p)-(e===p)||(e[bN].at||0)-(t[bN].at||0)||e.due-t.due),w=await game.files("World Event").getMany(g.map(e=>e.e[ct]?.[0])[ad](Boolean))
let y=null,b=0
for(const e of g){const t=e.e[ct]?.[0]&&w[aI](t=>t?.[ab]===e.e[ct][0][aa]),a=t&&[bl,ay][af](t[au])
if(a&&!e.met&&n<e.due+3)continue
if(++b>2)break
e[bN].at=o
const l=await P(game,{event:e[ai],auto:Math.min(e.due,n),changed:e.due>n?"its day has not come":t?ch!==t[au]?t[ak]+(a?" is still open":" went another way"):"":"check what came before it"})
if(l.joined)return JSON[al](r)!==s&&await i(game,aS,r),{text:l.news&&n-e.due<4?"GM only. Away from the player: "+l.news+" Tell it only as news they could hear.":null}
e[bN].q=l.why?1:0,l.why?y||!e.met&&(!h||p&&e!==p&&e[bN].asked)||(y={o:e,r:l}):console.log("joins: "+e[ai]+bM+l.tell_them)}const v=u[ad](e=>e.due>n).map(e=>e.due)
if(r.idle={from:n,day:Math.min(1e6,...v),turn:m[ac]?o+6:1e9,who:u[ad](e=>"here+"!==e[bN].key&&!e.key&&!d(e.e[aY])?.[ar])[aP](e=>[e.e[aY][aa],f(e.e[aY].slug)])},y&&(y.o[bN].asked=o,y.o.key&&(y.o[bN].key=y.o.key),r.next=o+12),JSON[al](r)!==s&&await i(game,aS,r),!y)return{}
const{o:k,r:S}=y,I=e=>"World Update with recruit "+JSON[al]({event:k[ai],reviewed:S.reviewed,...e})
return{text:"GM only. "+k[ai]+" needs your ruling: "+S.why+bw+(S.bar?S.bar+bL:"If both agreed in play, run "+I({met:!0,accepted:!0,outcome:"..."})+bw)+"If it can never happen, run "+I({permanent:!0,instead:"..."})+". Replace ... with one sentence that names "+S.who+" and "+S.target+". Else leave it open."}}(game,"ask"===e[bh])
if("away"===e.by)return async function(game,e){const n=/^\{/[a3](e)?JSON[bp](e):null,r=n||e[aE]("--")?2:"-"===e[0]?1:0,a=n?"":e[aw](/^-+/,""),s=await game.currentState.get(),u=s[aq][aI](e=>bV===e[ai]),d=(e,t)=>(e?.[aN]||[])[ad](e=>bc===e.kind&&(!t||e[aQ]!==t))[aP](e=>e[aC]||[]),h=await t(game,!1),m=h?.[ba]||{},p=await async function(game,e,t,n,r,a){const s=(e=>{const t=T(e)
if(null!=t)return t
const n=String(e?.[aQ]??e??"")[ah](),r=c({time:e})
if(!Number[bd](e?.day)&&!/\bday\s+\d+/[a3](n))return null
const a=/\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm|a\.m|p\.m)/[bX](n)||/\b([01]?\d|2[0-3]):([0-5]\d)\b/[bX](n)
return 1440*r+(a?60*(a[3]?a[1]%12+("p"===a[3][0]?12:0):+a[1])+ +(a[2]||0):60*(/midnight/[a3](n)?0:/dawn|sunrise/[a3](n)?6:/morning/[a3](n)?9:/afternoon/[a3](n)?15:/evening|dusk|sunset/[a3](n)?19:/\bnight/[a3](n)?22:12))})(e[bt]),u=(t?.[aN]||[])[aP](e=>e[aC]||[])[ad](e=>e.ref?.[ai])
if(!u[ac]&&n[aT]&&await i(game,aT,null),null==s||!u[ac]||e[aq][aD](e=>ap===e[ai]))return{text:null}
const d=n[aT]||{},h={},m=l(o(e)).map(e=>f(e.ref?.[ai])),p=(e,t)=>e[aN]?.[aI](e=>e[aQ]===t)
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[bX](String(e&&e.content||""))
return ee=t?JSON[bp](t[1]):{},ee}(game)
const g=new Set(Object[be](ee)),w=e=>{const t=te(e)
return g.has(t)?t:null},y=e[aO]?.[ai]||"",b=!!n["Voyage underway"],v=n[b8],k=b?"":!(e=>[cj,bA][af](e[aO]?.[ao]?.[ag]))(e)&&w(y)||("-"===v?"":v||w(n["Known place"])||"");(b||k)&&(b?"-":k)!==v&&await i(game,b8,b?"-":k)
const S=e=>"@"===e.w||!b&&(e.w||"")===k,I=Number(game.currentTurn||0),$=[],M=[],j=[],C=[]
for(const t of u){const n=String(p(t,aU)?.text||""),a=n[b2](bP),i=t.ref[ai],o=t.ref[aa]||t.ref[ao]?.[aa]||i
if(/^with the party/i[a3](n))continue
const l=a<0?n:n[aM](0,a),c=a<0?"":n[aM](a+3),u=["Reason","Until","Plans"][aD](e=>p(t,e)),g=p(t,cm)
let y=g?.value||0,b=p(t,cu)?.value||0,v=String(p(t,b9)?.text||"")[bC](bP)[0],N=d[o]&&{...d[o]}
const x=l[bC](",")[0],P=m[aD](e=>e&&f(l)[aE](e))?"@":w(x)||w(l)||(/\b(island|isle|islet|cay|atoll|archipelago)\s*$|^(island|isle) of\b/i[a3](x)?te(x):k||N?.w||""),[O,T,_]=r[i]||[],E=u?0:O>0?le(c,l,m,re(O)):null,A=_&&N&&N.g===I&&!y&&!b&&(N.p||N.x)&&N.p<(2===N.h?2:20===N.h?4:3)&&ae(N.t,c)
A&&(y=N.p,b=N.x,v=N.l,C[az]({e:t,p:N.p,x:N.x,max:2===N.h?2:20===N.h?4:3,l:N.l&&(N.l+bP+c)[aM](0,160)})),!N||_&&!A||N.t!==c&&!ae(N.t,c)?N={t:c,w:P,h:E??(u?0:le(c,l,m)),s,e:0,n:s,z:s,l:v,p:y,x:b,...N?.a&&{a:1},...N?.c&&{c:1},...N?.m&&{m:N.m},...(T||!_&&(N?.b||N?.x>=3))&&{b:1},f:1}:(N.t=c,i in r&&(N.w=P),null!=E&&E!==N.h&&(N.h||(N.s=N.n=s,N.f=1),N.h=E)),_&&(N.c=1),!N.w&&k&&(N.w=k),s<N.z&&(N.s+=s-N.z,N.n+=s-N.z),N.z=s,h[o]=N
const F=60*N.h/(2===N.h?2:4),L=g?.max||(2===N.h?2:20===N.h?4:3)
N.f&&(N.n=N.s+F,delete N.f)
const J=e[am][aI](e=>{return e[ao]?.[aa]?e[ao][aa]===o:(t=e[ai],n=i,f(t)===f(n))
var t,n})
if(J&&aW!==J[ci]&&!J.out&&!J[bF]&&!J[ar]){i in r&&(delete N.a,delete N.m,delete N.i)
const e=f(n)
N.a&&$[az]({e:t,name:i,j:N,here:J[ai],held:!N.c||u||N.b||b>=3||N.i>=3||se[a3](e)||oe[a3](e)||J.details?.hp<=0})
continue}if(N.a=1,delete N.i,!N.h)continue
if(v!==N.l||y!==N.p||b!==N.x){N.e+=Math.max(0,b-N.x)*ne[N.h]*60
do{N.n+=F}while(N.n<=s)
delete N.q,delete N.k,delete N.y,N.l=v,N.p=y,N.x=b}if(b>=3)continue
if(y>=L&&delete N.b,N.k>=2&&N.v!==I){do{N.n+=F}while(N.n<=s)
delete N.q,delete N.k}const q=N.s+60*N.h+N.e
y<L&&N.n<=s&&(N.b||N.n<=q)?M[az]({e:t,name:i,j:N,at:l,task:c,goal:L}):!N.b&&s>=q&&s>=(N.u||0)&&(!N.o||S(N))&&j[az]({e:t,name:i,j:N,at:l,task:c,how:y>=L?"It succeeded.":b>y?"It went badly.":"It is partly done."})}const N=async(e,t)=>{const n={character:an,npc:aX}[e.e.ref[ag]||e.e.ref[ao]?.[ag]],r=n&&await game.files(n).get(e.e.ref[aa]||e.e.ref[ao]?.[aa]||e[ai])
return r&&([a5,ck,bT][af](r[aj])||a5===r[a$])?(e.j.h=0,!1):!(t&&r?.hp<=0)},x=e[am][aI](e=>e[ar])?.[ai]||"the player's character"
let P=null,O=null,_=!1
const E=[],A=12-(e[aq][aI](e=>bi===e[ai])?.[aN]||[])[ad](e=>"Members"===e[aQ])[aP](e=>e[aC]||[])[ac]
if(a<2)for(const e of $)!e.held&&E[ac]<A&&await N(e,!0)&&(e.j.i=(e.j.i||0)+1,e.j.g=I,E[az](e[cg]))
$.sort((e,t)=>E[af](e[cg])-E[af](t[cg])),M.sort((e,t)=>e.j.n-t.j.n)
const F=1===a&&[...$[ad](({j:e})=>!(e.m?.[0]===y&&e.m[1]>=2)),...M,...j][0]?.j,L=F&&(F.v===I?4:F.y?.[0]===I?F.y[1]:(F.y?.[1]||0)+1)
if(F&&(F.y=[I,L]),L>3&&(a=0),!a)for(const e of Object[be](h))delete e.y
if(!a)for(const{name:e,j:t,here:n}of $)if(!P){const r=t.m?.[0]===y?t.m[1]:0
if(r>=2)continue
t.m=[y,r+1],_=E[af](n),P=e+" is here again but still listed as away. If they travel with "+x+" now, run Challenge Shift with go ["+JSON[al](e)+"]."}if(!a)for(const e of M)if(!P&&await N(e)){const{j:t,name:n,task:r,goal:a}=e
t.q="D"+Math.floor(t.n/1440)+"-"+Math.floor(t.n%1440/60),t.v!==I&&(t.k=(t.k||0)+1),t.v=I,O="Challenge Shift with away: "+JSON[al](n)+", task: "+JSON[al](r)+", hour_id: "+JSON[al](t.q)+', check: "'+ce(r)+'", difficulty: 5, goal: '+a,P="Roll for "+n+", away on a job: "+(L?"run "+O+b4:"follow next_call.")}if(!a)for(const e of j)if(!P&&await N(e)){const{j:t,name:n,task:r,at:a,how:i}=e
S(t)?(t.v!==I&&(t.r=(t.r||0)+1),t.v=I,P=n+" comes back from the job: "+r+bw+i+" Add "+n+" to the scene. Then run Challenge Shift with go ["+JSON[al](n)+"].",t.r>=3&&(t.u=s+720,t.r=0)):(t.o=1,P="Word comes from "+n+", who waits at "+a+". Tell it in one line. The job: "+r+bw+i)}const{name:J,...q}=t
C[ac]&&await game.currentState.update({trackers:{"Split Party":{...q,fields:t[aN].map(e=>bc!==e.kind?e:{...e,entries:e[aC].map(e=>{const t=C[aI](t=>t.e===e)
return t?{...e,fields:e[aN].map(e=>cm===e[aQ]?{...e,value:t.p,min:0,max:t.max,display:"number"}:cu===e[aQ]?{...e,value:t.x,min:0,max:3,display:"number"}:b9===e[aQ]?{...e,text:t.l||""}:e)}:e})})}}})
const z=Object.keys(h)[ac]?h:null
return JSON[al](z)!==JSON[al](n[aT]||null)&&await i(game,aT,z),{text:P,call:O,...E[ac]&&{join:E,ask:_}}}(game,s,u,m,n||{},r)
if(!a)return p
const g=s[am].map(e=>f(e[ai])),w=s[am][aI](e=>e[ar])?.[ai],y=Object.keys(m[bm]?.[a5]||{}).map(f),b=d(u)[ad](e=>!e[aN]?.[aD](e=>aU===e[aQ]&&/^with the party/i[a3](e.text||""))).concat("c"===a&&s[am][aD](e=>!e[ar])?d(s[aq][aI](e=>bi===e[ai]),av):[]),v=[...new Set(b.map(e=>e.ref?.[ai])[ad](e=>e&&e!==w&&!g[af](f(e))&&!y[af](f(e))))]
return{...p,...v[ac]&&{away:"Away ("+v[b$](bj)+"): let news of them reach the scene."}}}(game,e[bh])
if("reserves"===e.by)return async function(game,e){const n=await t(game),r=n?.jobs?.["World update"]
if(!r||r.key!==e||r.recruited)throw new Error("Run World Update with the accepted update key.")
const a=await game.currentState.get(),i=T(a[bt]),s=n[ba]
if(null==i)return{done:!0,rows:[]}
const c=await game.playerCharacter(),f=a[aq][aI](e=>bi===e[ai])?.[aN][aI](e=>av===e[aQ])?.[aC]?.[0]?.ref,u=l(o(a)),d=[],m=s[bS],p=Object.keys(m)[ad](e=>m[e][b6][ac]||m[e][bK][ac])[ad](e=>!r.lastPost||e>r.lastPost).sort()
for(const e of p[aM](0,4)){const t=H(m[e],24,i),r={id:e,r:t}
d[az](r)
const a=T(t[b6][0])
if(null==a||i-a<4320||null!=t.hiredAt&&i-t.hiredAt<4320)continue
const o=await game.files("Faction").get(t.owner)
if(!o||o[ab]!==t.owner||!K(o)||!o[bg]?.[aD](e=>t[bZ][af](e[aa]))||h(f,o)||z(f?.[ai])===z(o[ak])||!c||h(c[ax],o)||h(o.boss,c)||o[bb]?.[aD](e=>h(e[bn],c)))continue
let l,p=t.site
if(t[cj]){if(l=await game.files("Ship").get(t.site),l?.[ab]!==t.site||!R(o,l)||0===l.hull||h(l.captain,c))continue
const e=n.jobs?.["Sail voyage"]
if(e?.vesselId===t.site||e?.[cj]===l[ak]||s["Leaves port"]?.[cj]===l[ak]||s["Pending berth"]?.vesselId===t.site||u[aD](e=>h(e.ref,l)||e.ref?.[ai]===l[ak]))continue
const r=s["Other ships"]?.[t.site]
if(r&&(r.vesselId!==t.site||!O(r.arrived)||r.arrived>i))continue
p=r?r.berth:(await l.relations()).inside?.[ab]}if(!p||!D(o,p)||t[bR]+t[bK][ac]>=V(l))continue
const g=await game.files("Location").get(p)
g?.[ab]!==p||["Sea","Ship","Battle Map"][af](g.type)||await Y(game,o,l?.captain||o.boss)||o.treasury_closed&&l?.captain?.[aa]!==o.boss?.[aa]&&await Y(game,o,o.boss)||(r.hire=l?.[ak]||g[ak])}return{done:p[ac]<=4,rows:d,now:i}}(game,e[bh])
if("recruit"===e.by)return P(game,JSON[bp](e[bh]))
if(a4===e.by)return async function(game,e){const t=await game.currentState.get(),n=t[am][aI](e=>e[ar]),r=bx+c(t),s=[],o=n&&n[ao]?await game.files("Character").get(n[ao]):null,l=[]
if(!o)return{done:s,bad:["the player's character has no file"]}
const f=await M(game,o,r,o[aR]||[],new Map([...$(t[am]),...(e[cv]||[]).map(e=>[e[ao],e[ai]])]))
f.filled[ac]&&(await o[a1]({relationships:f.rows}),s[az](...f.filled))
const d=(e[cv]||[])[aM](0,4),h=(e.team||d[aD](e=>e[a0]))&&await async function(game,e,t){const n=e[aq][aI](e=>ap===e[ai])?.[aN]||[],r=n[aI](e=>"order"===e.kind),i=new Map,s=new Set,o=e[am][aI](e=>e[ar])
if(!t||t!==n[aI](e=>a9===e[aQ])?.text||!r)return{team:i,gone:!0}
const l=new Set(r[aC].map(e=>e[ai])),c=(e[aq][aI](e=>bV===e[ai])?.[aN]||[])[aP](e=>e[aC]||[])[ad](e=>!e[aN]?.[aD](e=>aU===e[aQ]&&/^with the party/i[a3](e.text||""))),f=(e[aq][aI](e=>"Guests aboard"===e[ai])?.[aN]||[])[aP](e=>e[aC]||[]),u=e[am][aD](e=>e.of&&bz===e[ci])&&await a(game,aA),d=e[aO]?.[ao]?.[aa]||e[aO]?.[ai]||JSON[al](e.travel||null),h=new Set
for(const t of e[am]){if(t[ar]||!l.has(t[ai]))continue
if(aW===t[ci]){h.add(t[ai])
continue}if(bz!==t[ci]||/^(dead|died|slain|fled)\b/i[a3](t.out||"")||t[bF])continue
const e=!t[ao]&&t.of&&u?.[t[ai]]
if(e?.at&&e.at!==d)continue
const n=t[ao]?t[ao][aa]:e?.id,r=t[ao]?t[ao][ag]:a8
if(!n||n===o?.[ao]?.[aa]||![aH,a8][af](r))continue
const a=t[ao]?t:{name:t[ai],file:{referenceId:n}}
if(c[aD](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]})))continue
if(s.has(n)){i.delete(n)
continue}s.add(n)
const m=f[aD](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]}))
i.set(n,{file:n,type:r,name:t[ai],...m&&{guest:1}})}return{team:i,enemies:h,round:r.round}}(game,t,e.id),p=new Map,g=e.team?await async function(game,e,{team:t,enemies:n,round:r,gone:s},o,l){const c=(t,n)=>{const r=new Set
return e.moves[aP](([e,a,i])=>{const s=t.get(a),o=e+"|"+i
return!s||["support","charge","reload"][af](i)||e<1||!n(e,i)||r.has(o+"|"+s[ao])?[]:(r.add(o+"|"+s[ao]),[[o,s,i]])})},f=e=>e[ad](([t,n])=>e[aD](e=>e[0]===t&&e[1]!==n))
if(s){const t=[...new Set(f(c(new Map(e.team.map(e=>[e[ai],e])),()=>!0)).map(e=>e[1][ai]))]
return t[ac]&&l[az](t[b$](bj)+": respect for sharing an opponent not checked (the Valor combat tracker no longer shows this fight), their next shared win earns it"),[]}if(t.size<2)return[]
const d=new Map(e.team[ad](e=>t.get(e[ao])?.[ai]===e[ai]).map(e=>[e[ai],t.get(e[ao])])),h=c(d,(e,t)=>e<=r&&n.has(t))
if(!h[ac])return[]
const p=f(h),g="f@"+u(e.id,40),w=(t,n,r,a,i)=>[[t,n,a],[n,t,i]][ad](([,,e])=>!!e).map(([t,n,a])=>({file:t[ao],type:t.type,name:t[ai],partner:{file:n[ao],type:n.type,name:n[ai]},fight:e.id,change:a,why:r?"fought "+r+" alongside "+n[ai]+cn:"fought side by side with "+n[ai]+cn})),y=x(JSON[al](e.moves)),b=await a(game,bW)
if(2===b?.v&&b?.id===e.id&&b.moves===y)return b.pairs[aP](e=>w(...e))
const v=[...d[be]()]
for(const e of[aH,a8]){const t=v[ad](t=>t.type===e&&!o.has(t[ao]))
t[ac]&&(await game.files(a8===e?aX:an).getMany(t.map(t=>({referenceId:t[ao],fileTypeSlug:e})))).forEach((e,n)=>o.set(t[n][ao],e||null))}const k=new Set(v[ad](e=>{const t=o.get(e[ao])
return t||l[az](e[ai]+bG),t&&a5!==t[aj]})),S=(e,t)=>{if(e&&("hostile"===e[au]||"ended"===e[au]))return null
const n=e?.[bB]||0,r=e?.trust||0
return bB===t?n<3?b_:r<3?co:null:r<3?co:n<3?b_:null},I=new Map,$=async(e,t,n)=>{const[r,a]=await(async(e,t)=>{const n=[e[ao],t[ao]].sort()[b$]("|")
if(!I.has(n)){const r=o.get(e[ao]),a=o.get(t[ao]),i=await N(game,r,a,g),s=await N(game,a,r,g)
i.full&&!i.paid&&l[az](r[ak]+aG+a[ak]+aB),s.full&&!s.paid&&l[az](a[ak]+aG+r[ak]+aB),I.set(n,{[e[ao]]:{s:i,r:i.rows[m(i.rows,a)]},[t[ao]]:{s,r:s.rows[m(s.rows,r)]}})}const r=I.get(n)
return[r[e[ao]],r[t[ao]]]})(e,t)
if(r.s.paid||a.s.paid)return null
const i=r.s.full?null:S(r.r,n),s=a.s.full?null:S(a.r,n)
return i||s?{ca:i,cb:s,score:(r.r?.trust||0)+(r.r?.[bB]||0)+(a.r?.trust||0)+(a.r?.[bB]||0)}:null},M=new Set,j=[],C=[],P=new Map
for(const[e,t,n]of p){if(!k.has(t))continue
const r=P.get(e)||[]
for(const e of r){const r=await $(e,t,bB)
r&&C[az]({a:e,b:t,at:n,info:r,ord:C[ac]})}r[az](t),P.set(e,r)}C.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of C)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[az]([e.a,e.b,e.at,e.info.ca,e.info.cb]))
const O=new Set(e.moves[ad](([e])=>e>=1&&e<=r).map(([,e])=>d.get(e)?.[ao])[ad](Boolean)),T=[...k][ad](e=>!M.has(e)&&(!e.guest||O.has(e[ao]))),_=[]
for(let e=0;e<T[ac];e++)for(let t=e+1;t<T[ac];t++){const n=await $(T[e],T[t],"trust")
n&&_[az]({a:T[e],b:T[t],info:n,ord:_[ac]})}_.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of _)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[az]([e.a,e.b,"",e.info.ca,e.info.cb]))
return j[ac]&&await i(game,bW,{v:2,id:e.id,moves:y,pairs:j}),j[aP](e=>w(...e))}(game,e,h,p,l):[]
async function w(e){return p.has(e[ao])||p.set(e[ao],e[ao]?await game.files(a8===e.type?aX:an).get(e[ao]):null),p.get(e[ao])}for(const e of d){let t=null,n=o
if(e[a0]&&![e,e[a0]][cp](e=>h.team.get(e[ao])?.[ai]===e[ai]&&h.team.get(e[ao])?.type===e.type)){l[az](e[ai]+aG+e[a0][ai]+": could not confirm both fighters")
continue}try{t=await w(e),e[a0]&&(n=await w(e[a0]))}catch(e){if(e&&e.code)throw e}if(!t){l[az]((e[ai]||"someone")+bG)
continue}if(e[a0]&&(!n||v(n,o)||[t,n][aD](e=>a5===e[aj]))){l[az](e[ai]+aG+e[a0][ai]+": no living partner found")
continue}if(v(t,o)||v(t,n))continue
if(e.only&&t[aj]!==e.only)continue
const a=e[a4]?"f@"+u(e[a4],40):e.once&&u(e.once,60),{rows:i,kept:c,paid:f,full:d}=await N(game,t,n,a)
if(a&&f)continue
if(a&&d){l[az](t[ak]+aG+n[ak]+aB)
continue}const p=k(e.change),g=i[m(i,n)]
if(e[a0]){for(const e of Object.keys(p))p[e]>0&&(g?.[e]||0)>=3&&delete p[e]
if(!Object.keys(p)[ac])continue}const y=I(i,n,p,{why:u(e.why,100),fight:!!e[a4]},r),b=y&&a&&y.rows[m(y.rows,n)]
b&&(b.once=[...c,a]),y&&(await t[a1]({relationships:y.rows}),s[az](t[ak]+aG+n[ak]+(y.moved[ac]?cf+y.moved[b$](bj)+")":"")))}return{done:s,bad:[...new Set(l)],pairs:g}}(game,JSON[bp](e[bh]))
if("scene"!==e.by)throw new Error("Run Meet with scene.")
return async function(game,e,t){const n=Date.now(),s=await game.currentState.get(),o=e[bs]?null:await a(game,cc),l=e[bs]&&s[am][aI](e=>e[ar]),d=e[bs]&&await a(game,b0),h=new Set(d?.turn===game.currentTurn?d.pairs:[]),g=new Set,w=o&&o[aO]?{...s,place:o[aO],time:o[bt]}:s,y=bx+c(w),b=new Map,C=new Map,N=[],x=[],P={bonds:[]},O=e=>C.has(e[ab])?C.get(e[ab])[1]:e[aR]||[],T=(e,t)=>C.set(e[ab],[e,t]),_=()=>b.size>=12||Date.now()-n>2e3,E=(w[am]||[])[ad](e=>e&&e[ao]&&[aH,a8][af](e[ao][ag])).map(e=>e[ai]),A=!e[cv]?.[ac]&&!t,F=!e[bs]&&s[am][aI](e=>e[ar])?.[ao],L=F&&await game.files("Character").get(F),{filled:J=[],rows:q}=L?await M(game,L,y,O(L),$(s[am])):{}
J[ac]&&T(L,q)
const z=e.disclose&&await async function(game,e,t,n,r,a,i){const s=(e[am]||[])[ad](e=>e[ao]&&!e.out&&(!e[bF]||"disguised"===e[bF].how)),o=e=>{const t=s[ad](t=>f(t[ai])===f(e))
if(1!==t[ac])throw new Error(e+" must be present, awake and uniquely named for this disclosure.")
return t[0]},l=t.fact.trim(),c=o(t.from)
if(!l||!t.to[ac]||t.to[ac]>10)throw new Error("Give a fact and 1 to 10 listeners.")
const d=t.to.map(o),h=new Set(d.map(e=>e[ao][aa]))
if(h.size!==d[ac]||h.has(c[ao][aa]))throw new Error("Name each listener once. The speaker is separate.")
const g=await game.playerCharacter()
if(c[ar]||g&&c[ao][aa]===g[ab]){const e=(await game.messages()).slice(-1)[0]
if("player"!==e?.role||f(e[aH])!==f(c[ai])||e.turn!==game.currentTurn&&e.turn!==game.currentTurn-1)throw new Error(c[ai]+" is the player's character: record their disclosure in the reply to the player's message that makes it.")}const w=await S(game,e,t.about||c[ai],!0,n)
if(w&&h.has(w[ab]))throw new Error("A listener cannot be told about themselves. Remove that listener. If none remain, omit disclose.")
if(!w)throw new Error("Name the Character, NPC or Ego this fact is about.")
const y=(e=>bx+(e[bt]&&Number[bd](e[bt].day)?e[bt].day:Number((/\bday\s+(\d+)/i[bX](String(e[bt]?.[aQ]||e[bt]||""))||[0,1])[1]))+(e[aO]&&e[aO][ai]?bj+u(String(e[aO][ai])[bC]("#")[0][aw](/:/g,""),30):""))(e),b=150-t.kind[ac]-l[ac],v=Math.min(b-y[bC](",")[0][ac],Math.max(20,b-y[ac])),k=Math.floor(v/3),I=e=>e[ac]<=v?e:e[aM](0,k)+"…"+e[aM](k+1-v),$=I(c[ai])
if(s[aD](e=>e!==c&&I(e[ai])[ah]()===$[ah]()))throw new Error("Two speakers would have the same abbreviated name. Shorten the fact and retry.")
const M=t.kind+" from "+$+bM+l,C=y[aM](0,158-M[ac])+bM+M,N=e=>e.trim()[ah]()[aw](/\.$/,"")[aw](/\bis (planning|aiming|intending|preparing) to\b/g,(e,t)=>({planning:"plans",aiming:"aims",intending:"intends",preparing:"prepares"}[t]+" to")),x=C[aM](0,-l[ac])
for(const t of d){const s=await S(game,e,t[ai],!1,n,t[ao])
if(!s)throw new Error(t[ai]+" needs a Character or NPC sheet to remember this.")
const o=[],c=await j(game,r(s),w),f=c[m(c,w,i[w[ab]])]
if(f?.told?.[aD](e=>e[aE](x)&&N(e[aM](x[ac]))===N(l)))continue
const u=p(c,w,[],{told:[C],former:i[w[ab]]},o)
if(o[ac])throw new Error(t[ai]+bM+o[b$](bw))
u&&a(s,u)}return{speaker:c[ai],listeners:d.map(e=>e[ai]),about:w[ak],kind:t.kind,fact:l,tell_them:"Play the disclosure now for these listeners."}}(game,s,e.disclose,b,O,T,e[b3]||{}),W=async()=>{for(const[e,t]of C[be]())await e[a1]({relationships:t})
C.size&&await i(game,"Scene knows",null)}
if(z&&A&&!e.nothing&&!e[bs])return await W(),{disclosure:z,saves:C.size}
const D=async()=>{if(e[bs])return
await i(game,cc,o&&o.next||null)
const t=await a(game,b1)
t&&(!o||o[aO]?.[ai]===t.record?.[aO]?.[ai])&&await i(game,b1,{...t,record:{...t.record,facts:[]},since:Number(game.currentTurn||0)})}
if(A){if(e[bs])throw new Error("Use scene {live: true, bonds: [...]} for a change in this reply.")
return await W(),e.nothing&&await D(),{...z&&{disclosure:z,saves:C.size},written:J[ac]?J:null,not_written:null,next_call:null,run_again:null,tell_them:e.nothing?"Noted: nothing new in that scene. Play the scene.":"Nothing was sent. Use scene {nothing: true}, or give bonds or place_saw."}}for(const t of e[cv]||[]){if(_()){if(e[bs])throw new Error("Send one live bond at a time.")
P[cv][az](t)
continue}const n="bond "+(t&&t.a||"?")+" & "+(t&&t.b||"?")+bM,r=t?.a?await S(game,w,t.a,!1,b):null,a=t?.b?await S(game,w,t.b,!0,b):null,i=u(t&&t.why,100),o=k(t&&t.change)
if(!r||!a){x[az](n+((r?t.b:t&&t.a)||"one of them")+" has no Character or NPC file. Here: "+E[b$](bj)+b4)
continue}if(v(r,a)){x[az](n+"name two different people.")
continue}if(e[bs]&&![r,a][cp](e=>s[am][aD](t=>(!t.out||/^(down|unconscious|knocked|out cold|asleep|sleep|bound|tied|captur|held|stun|faint|beaten|surrender)/i[a3](String(t.out).trim()))&&"unseen"!==t[bF]?.how&&t[ao]?.[aa]===e[ab]))){x[az](n+"use two people present in this scene.")
continue}if(!i){x[az](n+"give why, what happened in a few words.")
continue}if(!Object[be](o)[aD](e=>e||t[aK])){x[az](n+'give change, e.g. "trust +1". With no score change, leave the bond out.')
continue}if(e[bs]&&!u(t[bI],160)){x[az](n+"give the viewpoint owner’s first-person thought.")
continue}const c=e=>l?.[ao]?.[aa]===e[ab]
if(e[bs]&&c(r)){x[az](n+"record the companion as a. The player supplies their own view.")
continue}const f=!e[bs]||!c(a)&&t.b_current&&null!=t[cw]?null==t[cw]?o:k(t[cw]):{}
if(e[bs]&&[...Object[be](o),...Object[be](f)][aD](e=>Math.abs(e)>1)){x[az](n+"move each score by one point.")
continue}const d="ego"!==a[bq]&&Object.keys(f)[ac]>0,m=r[ab]+">"+a[ab],p=a[ab]+">"+r[ab],$=e[bs]&&h.has(m),M=e[bs]&&d&&h.has(p)
if(e[bs]){if($&&(!d||M)){N[az](r[ak]+" & "+a[ak]+": already recorded this reply")
continue}if(t[aK]||!$&&g.has(m)||d&&!M&&g.has(p)){x[az](n+"record one present-day bond change for this pair.")
continue}}const C={why:i,bond:t.bond,status:t[au],established:!0===t[aK]},A=$?null:I(await j(game,O(r),a),a,o,{...C,current:t[bI],former:e[b3]?.[a[ab]]},y),F=d&&!M?I(await j(game,O(a),r),r,f,{...C,current:t.b_current,former:e[b3]?.[r[ab]]},y):null
if(!A&&!F){N[az](r[ak]+" & "+a[ak]+": already written")
continue}const L=e=>e&&!e.moved[ac]&&e.held[ac]
if((!A||L(A))&&(!F||L(F))){const e=[...new Set([...A?.held||[],...F?.held||[]])]
x[az](n+e[b$](bj)+": pick another score, or leave the bond out.")
continue}const J=[],q=(e,t=[...e.moved,...e.held])=>t[ac]?cf+t[b$](bj)+")":""
if(A){const t=L(A)
t||(T(r,A.rows),e[bs]&&g.add(m)),J[az](r[ak]+aG+a[ak]+q(A)+(t?aV:""))}if(F){const t=L(F)
t||(T(a,F.rows),e[bs]&&g.add(p)),J[az](a[ak]+aG+r[ak]+q(F)+(t?aV:""))}N[az](J[b$]("; "))}if(N[az](...J),e[bs]&&x[ac])throw new Error(x[b$](bL))
await W()
const R=P[cv][ac]
return e[bs]&&g.size&&await i(game,b0,{turn:game.currentTurn,pairs:[...h,...g]}),e[bs]||await((game,e,t)=>r(game,"jobs","Scene",t))(game,0,R?P:null),R||await D(),{done:N,bad:x,more:R,disclosure:z,saves:C.size,...t?{place:w[aO],time:w[bt]}:{}}}(game,JSON[bp](e[bh]),e.public_scene)}})

