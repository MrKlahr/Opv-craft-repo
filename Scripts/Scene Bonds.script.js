// $craft {"referenceId":"01a250fa-c026-722d-a600-e826a0ff41f8","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="$referenceId",ac="length",ad="filter",af="fileTypeSlug",ag="includes",ah="toLowerCase",ai="name",aj="operationAvailability",ak="$name",al="stringify",am="people",an="Character",ao="file",ap="Valor combat",aq="trackers",ar="isPlayer",au="status",av="Player faction",aw="replace",ax="primaryFaction",ay="active",az="Promoted",aA="push",aB=": the once list is full (8)",aC="some",aD="startsWith",aE="Open Get updates and take the Canon Calendar page.",aF=" about ",aG="character",aH="person",aI="find",aJ="entries",aK="established",aL="available",aM="slice",aN="place",aO="flatMap",aP="relationships",aQ="Join notices",aR="Away jobs",aS="Whereabouts & Task",aT=" — not written, pick another score",aU="enemy",aV="fields",aW="NPC",aX="subject",aY="situation",aZ="vital_status",a$="label",a_="history",a0="partner",a1="update",a2="faction",a3="fight",a4="dead",a5="monster",a6="string",a7="npc",a8="Fight ID",a9="test",ba="marks",bb="roster",bc="isInteger",bd="values",be="isArray",bf="monsters",bg="request",bh=", ",bi="has seen is full: ",bj="scheduled",bk="Where now",bl="member",bm="flunky",bn="parse",bo="$fileTypeSlug",bp="npc_type",bq="live",br="time",bs="heard of",bt="New acquaintance",bu=". ",bv="Day ",bw="ally",bx="ship-compartment",bz="respect",bA="split",bB="findIndex",bC="Party",bD="availability",bE="hidden",bF=": no file found",bG="records",bH="; real name: ",bI="current",bJ="factionTies",bK="wounded",bL=" ",bM=": ",bN="seen",bO="Fight return",bP="fighters",bQ="ready",bR="Reserves",bS="neutralized",bT="count",bU="Split Party",bV="Shared foes",bW="exec",bX="resolution_notes",bY="kinds",bZ="join",b$="respect +1",b_="Live bonds",b0="Scene cast",b1="indexOf",b2="former",b3=".",b4="requires_people",b5="missing",b6="preferred",b7="Away isle",b8="Scene end",b9="$slug",cc=" (",cd="resolved",ce="side",cf="ship",cg="captured",ch=" · ",ci="deployed",cj=" and won",ck="trust +1",cl="every",cm="isSafeInteger",cn="world_changes",co="#dc2626",cp="requires",cq="bonds",cr="b_change"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const r=await t(game,!1),a=r&&r[e]&&r[e][n]
return null==a?null:JSON[bn](JSON[al](a))}
async function r(game,e,n,r){const a=await t(game,!0),i={...a&&a[e]||{}}
if(null==r||""===r){if(!(n in i))return
delete i[n]}else i[n]=r
await a[a1]({[e]:i})}const a=(game,e)=>n(game,ba,e),i=(game,e,t)=>r(game,ba,e,t),s=e=>bG===e.kind&&"Vessel"===e[a$],o=e=>e[aq][aI](e=>"On Ship"===e[ai]),l=e=>e?.[aV]?.[aI](s)?.[aJ]||[],c=e=>{const t=e&&e[br]
return t&&Number[bc](t.day)?t.day:Number((/\bday\s+(\d+)/i[bW](String(t&&(t[a$]||t)||""))||[0,1])[1])},f=e=>String(e??"")[ah]().normalize("NFD")[aw](/[\u0300-\u036f]/g,"")[aw](/['’"]/g,"")[aw](/[^a-z0-9]+/g,bL).trim(),u=(e,t)=>{const n=String(e??"")[aw](/\s+/g,bL).trim()
return n[ac]>t?n[aM](0,t-1).trimEnd()+"…":n},d=e=>String(e??"")[ah]()[aw](/ \(heard of\)$/,"")[aw](/[^a-z0-9]+/g,"-")[aw](/^-+|-+$/g,"")
function h(e,t){if(!e||!t)return!1
const n=t[ab]||t[aa],r=t[b9]||t.slug,a=t[bo]||t[af]
if(a6==typeof e){const a=e[bA]("#")[0]
return a===r||a===n||a===t.$id}const i=e[aa]||e[ab]
return n&&i?n===i:e===t||!!r&&(e.slug||e[b9])===r&&(!e[af]||!a||e[af]===a)}function m(e,t,n){let r=e[bB](e=>e&&h(e[aH],t))
if(r<0&&(r=e[bB](e=>function(e,t){return!(!e||!t)&&(e[aH]?h(e[aH],t):!!e[ai]&&d(e[ai])===d(a6==typeof t?t:t[ak]||t[ai]))}(e,t))),r<0&&n){const t=e[ad](e=>e&&!e[aH]&&d(e[ai])===d(n))
1===t[ac]&&(r=e[b1](t[0]))}return r}function p(e,t,n,r,a){const i=(e||[])[aM](),s=r||{},o=e=>{a&&a[aA](e)},l=m(i,t,s[b2]),c=!!(t[ab]||t[aa]||t.slug||t[b9]),f=l<0?{...c?{person:t}:{},status:s.heard?bs:ay,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[l]},h=e=>String(e)[ah]()
let p=l<0&&(s.heard||s.met||!c)?1:0
l>=0&&!f[aH]&&c&&(f[aH]=t,p++)
const g=l>=0&&bs===f[au]&&!s.heard&&(s.met||(n||[])[ac])
g&&(f[au]=ay,p++)
const w=(l<0||g&&!(f[a_]||[])[ac])&&/^(Day \d+), ([^:]+): (.*)$/[bW](String((n||[])[0]||""))
w&&(f[a_]=[u(w[1]+bM+(/^met them\.?$/[a9](w[3])?"met at "+w[2]+b3:w[3][aw](/\.$/,"")+cc+w[2]+")."),160)])
const y=String(f.knows_as||""),b=y[bA](bH)[0]||s[ai]||"",v=s.real?b&&d(b)!==d(s.real)?u(b,50)+bH+u(s.real,50):u(s.real,50):y||u(s[ai]||"",50)
v&&v!==y&&(f.knows_as=v,p++)
const k=(f.has_seen||[])[aM](),I=(f.told||[])[aM](),S=(n||[])[aM]()
for(const e of s[bN]||[]){const t=u(e,60)
if(t&&!k[aC](e=>h(e)===h(t))){if(k[ac]>=16){const e=k[bB](e=>/^move: /[a9](e))
if(e<0&&/^move: /[a9](t)){o(bi+t+" not kept")
continue}o(bi+k.splice(e<0?0:e,1)[0]+" dropped")}k[aA](t),p++}}for(const e of s.told||[]){const t=u(e,160)
t&&!I[aC](e=>h(e)===h(t))&&(I[ac]>=8?o("told holds 8 lasting facts, the most: fact not saved"):(I[aA](t),p++))}let $=(f.learned||[])[aM](),M=(f.older||[])[aM]()
for(const e of S){const t=u(e,160)
if(t&&!$.concat(M,I)[aC](e=>h(e)===h(t))){for($[aA](t),p++;$[ac]>8;)M[aA]($.shift())
for(;M[ac]>60;){let e=M[bB]((e,t)=>t+1<M[ac]&&e[ac]+M[t+1][ac]+3<=300)
e<0&&(e=0),M.splice(e,2,u(M[e]+" | "+M[e+1],300))}}}return p?(f[ai]=t[ak]||t[ai]||f[ai]||s[ai],k[ac]&&(f.has_seen=k),I[ac]&&(f.told=I),$[ac]&&(f.learned=$),M[ac]&&(f.older=M),l<0?i[aA](f):i[l]=f,i):null}const g=["trust","affection","respect","fear","obligation"],w=["active","strained","hostile","distant","ended"],y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=e=>"fear"===e||"obligation"===e?0:-5,v=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
function k(e){const t={}
if(e&&"object"==typeof e){for(const n of g)null!=e[n]&&Number.isFinite(Number(e[n]))&&(t[n]=Math.round(Number(e[n])))
return t}const n=String(e||"")[ah]()
for(const e of g){const r=new RegExp(e+"\\s*[:=]?\\s*(?:to\\s*)?([+-]?\\s*\\d+|up|down)")[bW](n)||new RegExp("([+-]\\s*\\d+)\\s*(?:to\\s*)?"+e)[bW](n)
r&&(t[e]="up"===r[1]?1:"down"===r[1]?-1:Number(r[1][aw](/\s/g,"")))}return t}async function I(game,e,t,n,r,a){const i=f(t)+(n?"|e":"")
if(r.has(i))return r.get(i)
const s=(e[am]||[])[aI](e=>e&&e[ao]&&f(e[ai])===f(t)),o=a?.[af]||s?.[ao]?.[af]
let l=null
for(const e of a7===o?[aW]:aG===o?[an]:n?[an,aW,"Ego"]:[an,aW]){try{l=await game.files(e).get(a||(s&&o?s[ao]:t))}catch(e){l=null}if(l)break}return r.set(i,l),l}function S(e,t,n,r,a){const i=(e||[])[aM](),s=m(i,t,r[b2]),o=s<0?{person:t,status:ay,history:[]}:{...i[s],history:(i[s][a_]||[])[aM]()}
o[aH]||(o[aH]=t),bs===o[au]&&(o[au]=ay),o[ai]=t[ak]
const l=s<0||!o.bond&&g[cl](e=>!o[e])&&!o[bI],c=r[aK]?r.why:a+bM+r.why,f=o[a_][aC](e=>e===c||String(e).endsWith("; "+c))
if(f&&!r[a3]&&(!r[aK]||!g[aC](e=>void 0!==n[e]&&y(n[e],b(e),5)!==(o[e]||0))))return null
const d=[],h=[]
for(const e of g){const t=o[e]||0,a=void 0===n[e]?t:r[aK]?y(n[e],b(e),5):l?y(n[e],Math.max(-2,b(e)),2):y(t+y(n[e],-1,1),b(e),5)
a!==t?d[aA](e+bL+t+"->"+a):n[e]&&!r[aK]&&(n[e]>0?t>=5:t<=b(e))&&h[aA](e+" already "+t),o[e]=a}r.bond?o.bond=u(r.bond,80):o.bond||(o.bond=bt),o[au]=w[ag](r[au])?r[au]:o[au]||ay
const p=u(r[bI],160)
return p&&(o[bI]=p),o[a_]=f?o[a_]:function(e,t){let n=[...e||[],t]
for(;n[ac]>3;){const e=n[0]+"; "+n[1]
n=[e[ac]>600?e[aM](0,599).trimEnd()+"…":e,...n[aM](2)]}return n}(o[a_],c),s<0?i[aA](o):i[s]=o,{rows:i,moved:d,held:h}}const $=e=>new Map(e[ad](e=>e[ao]?.[aa]).map(e=>[e[ao][aa],e[ai]]))
async function M(game,e,t,n,r){const a=[],i=[]
let s=1
for(const o of n){const n=o?.[aH]&&!o[ai]&&i[ac]<4&&o[aH][aa],l=n&&(r?.get(n)||s-- >0&&(await game.files({npc:aW,ego:"Ego"}[o[aH][af]]||an).get(o[aH]))?.$name)
if(!l){a[aA](o)
continue}const c={...o,name:l,bond:o.bond||bt,status:w[ag](o[au])?o[au]:ay,history:o[a_]?.[ac]?o[a_]:[t+": Met "+l+b3]}
for(const e of g)c[e]=Number.isFinite(c[e])?c[e]:0
a[aA](c),i[aA](e[ak]+"'s row about "+l+" filled")}return{rows:a,filled:i}}async function j(game,e,t){if(e[aC](e=>h(e[aH],t)))return e
const n=e[ad](e=>e[aH]?.[aa]&&e[aH].slug===t[b9]&&e[aH][af]===t[bo])
if(1!==n[ac])return e
const r=n[0],{referenceId:a,fileTypeSlug:i}=r[aH]
return await game.files(a7===i?aW:"ego"===i?"Ego":an).get({referenceId:a,fileTypeSlug:i})?e:e.map(e=>e===r?{...e,person:t}:e)}function C(e,t){const n=e.ref,r=n?.[aa]||n?.[ao]?.[aa]||n?.[ao]
return r?r===t[ao]?.[aa]:n?.[ai]?.[ah]()===t[ai][ah]()}async function N(game,e,t,n){const r=await j(game,e[aP]||[],t),a=r[m(r,t)]?.once||[],i=n?.[aD]("f@")?a[ad](e=>!e[aD]("f@")):a
return{rows:r,kept:i,paid:a[ag](n),full:i[ac]>=8}}function x(e){let t=2166136261
for(const n of String(e||"")[aw](/\s+/g,bL).trim())t=Math.imul(t^n.codePointAt(0),16777619)
return(t>>>0).toString(36)}async function O(game,e){const t=(e,t)=>({tell_them:e,next_call:null,run_again:null,...t}),n=e=>t(e+" No affiliation changed."),r=await game.currentState.get(),s=Number[cm](r[br]?.day)?r[br].day:Number((/\bday\s+(\d+)/i[bW](String(r[br]?.[a$]||r[br]||""))||[0,0])[1]),o=e.auto||s
if(!o||r[aq][aC](e=>ap===e[ai]))return n("Check recruitment after the fight and once the day is known.")
const l=await game.files("Lore").get("Canon Calendar"),c=e=>new RegExp("```"+e+"\\s*([\\s\\S]*?)```")[bW](l?.content||"")?.[1]
let f,d
try{f=JSON[bn](c("state")),d=Object[bd](JSON[bn](c("json"))).flat()[ad](e=>e[1]<=o)[ac]-1}catch{return n(aE)}const h=f?.recruitments
if(!Array[be](h)||4!==h[ac]||h[aC](e=>!Array[be](e)||6!==e[ac]||a6!=typeof e[0]||!e[0].trim()))return n(aE)
const m=e.event.trim(),p=h[aI](e=>e[0]===m)
if(!p||d<0)return n("Use the exact recruitment event on the current Canon Calendar.")
const g=await game.files("World Event").get(m)
if(!g||g[ak]!==m)return n("The recruitment event is missing.")
if(![bj,ay][ag](g[au]))return n(m+" is already "+g[au]+b3)
const w=g[cn]?.[0],y=g[b4]?.[0],b=(e,t)=>e&&t&&(e[aa]?e[aa]===(t[ab]||t[aa]):e.slug?e.slug===(t[b9]||t.slug):e[ai]&&e[ai][ah]()===t[ak]?.[ah]())
if((y?.slug||null)!==p[4]||g[aX]?.slug!==p[2]||g.factions?.[0]?.slug!==p[3]||1!==g[cn]?.[ac]||"joins_faction"!==w.change||!w.primary||!b(w[aG],g[aX])||!b(w[a2],g.factions[0])||!g.causes?.[ac]||g.world_changes_applied)return n("Check the recruitment event and its participants before deciding.")
const[v,k]=await game.files("Character").getMany([g[aX],...y?[y]:[]]),I=await game.files("Faction").get(w[a2])
if(!b(g[aX],v)||!b(w[a2],I)||y&&!b(y,k))return n("Check the missing participant or faction.")
const S=p[5]&&await game.files("Faction").get(p[5])
if(p[5]&&S?.[b9]!==p[5])return n("Check the previous faction.")
const $=await a(game,bk)||{},M=r[aq][aI](e=>bC===e[ai])?.[aV]||[],j=[v,k][ad](Boolean),C=j.map(e=>{const t=r[am][aI](t=>b(t[ao]?.[aa]?t[ao]:t,e)),n=t?.[ar]||M[aC](t=>av!==t[a$]&&t[aJ]?.[aC](t=>b(t.ref,e))),a=$.at?.[e[ab]],i=$[a4]?.[e[ak]]?a4:t?.out?"out":e[aZ]&&"alive"!==e[aZ]?e[aZ]:e[aj]||aL
return{name:e[ak],id:e[ab],player:!!t?.[ar],party:!!n,here:!!t,availability:i,at:t?r[aN]?.[ai]||"present":a?.[0],recorded:a,faction:e[ax]?.slug,situation:u(e[aY],200),history:x(JSON[al]([e.notes,e[aY],e[aP]?.[ad](e=>j[aC](t=>b(e[aH],t)))]))}}),N=I[bb]||[],O=v[bJ]||[],P=N[aC](e=>b(e[bl],v)),T=O[aC](e=>b(e,I)),_=b(v[ax],I),E=S?.[bb]||[],A=E[aC](e=>b(e[bl],v)),F=M[aC](e=>av===e[a$]&&e[aJ]?.[aC](e=>b(e.ref,I))),L=g.causes[aM](0,5).map(e=>u(e.condition,200)+cc+e[au]+")"),J={event:m,day:s,requires:L,party:C,faction:I[ak],enrolled:P,tied:T,primary:_},q=x(JSON[al]([J,g.causes,F,A,I[au],k&&I.boss,v[bJ]])),z=k?.[ak]||I[ak],[W,D]=C,R=C[aC](e=>aL!==e[bD])||I[au]&&ay!==I[au]||g.causes[aC](e=>"intact"!==e[au])?"A participant or a required condition is unavailable.":!k||b(k[ax],I)&&b(I.boss,k)?_||!v[ax]||b(v[ax],S)?W.player&&!_?"Let the player choose first. Record their chosen primary faction before confirming their own membership.":!W.party||_||F||D?.player?"":"Respect the player's existing crew and choice.":"Check the recruit's current commitment.":"The captain no longer represents that crew.",V=!_&&D&&(D.party&&!D.here&&!W.party||W.here!==D.here||!W.here&&W.at&&D.at&&W.at!==D.at&&![W.at,D.at][aC](e=>"crew"===e||e[aD]("with ")))&&"The live records put the travelers apart. Establish their meeting first."
if(e.auto&&!_){const t=r[aq][ad](e=>/^(Split Party|Guests aboard)$/[a9](e[ai]))[aO](e=>e[aV]||[])[aO](e=>e[aJ]||[]),n=M[aI](e=>av===e[a$])?.[aJ]?.[0]?.ref,a=n&&!F?await game.files("Faction").get(n[aa]||n[ao]?.[aa]||n[ai]):null,i=C[aI]((e,n)=>e.party||e.here||t[aC](e=>b(e.ref,j[n]))||a?.[bb]?.[aC](e=>b(e[bl],j[n]))),s=j[aI](e=>{const t=$.states?.[e[ab]]?.[0]||f.base?.[e[ab]]?.[0]
return t&&x(e[aY]||"")!==t}),o=C[aI](e=>aL!==e[bD]),l=i?i[ai]+" is with the player":o?o[ai]+" is "+o[bD]:e.changed||R&&"the records speak against it"||(s?"play changed where "+s[ak]+" stands":"")
if(l)return{why:l,bar:R||V,reviewed:q,who:v[ak],target:k?.[ak]||I[ak]}}e.auto&&Object.assign(e,{reviewed:q,met:!0,accepted:!0,outcome:_?v[ak]+" belongs to the "+I[ak]+b3:k?v[ak]+" met "+k[ak]+" and joined the "+I[ak]+b3:"The "+I[ak]+" accepted "+v[ak]+b3})
const B=e=>t(e+" Keep this choice open unless both sides agreed or it is permanently impossible.",{review:{...J,reviewed:q},next_call:"For a final decision, run World Update with recruit "+JSON[al]({event:m,reviewed:q})+". Inside recruit choose one option. For a confirmed join, add met true, accepted true and outcome describing the meeting and agreement. For permanent refusal or impossibility, add only permanent true and instead explaining why. Name "+v[ak]+" and "+z+" in either account. Otherwise stop."})
if(e.reviewed!==q)return B("Check the meeting, freedom to choose and both decisions, including any offscreen encounter.")
const U=[v[ak],z].map(e=>e[ah]()),G=e=>U[cl](t=>e[ah]()[ag](t))
if(e.permanent&&G(u(e.instead,400))&&!e.accepted&&!e.met&&!e.outcome&&!_)return await g[a1]({status:"diverged",resolution_notes:(g[bX]||"")+"\nDay "+o+bu+u(e.instead,400)}),t("Recorded the alternative to "+m+b3,{diverged:m})
const K=u(e.outcome,400)
if(e.permanent||e.instead||!e.met||!e.accepted||!e.auto&&!G(K))return B("No confirmed meeting and mutual acceptance on record.")
if(!e.auto&&(R||V))return n(R||V)
const H={}
if(!_){H[ax]=w[a2]
const t=v[ab],n=$.states?.[t]||[f.base?.[t]?.[0]||"",-1],r=n[0],a=v[aY]||"",i=bv+o+bu+K,s=x(a)===r?i:i+bL+a
!(e.auto&&n[1]>d)&&s[ac]<=500&&s.trim()[bA](/\s+/)[ac]<=50&&!a[ag](K)&&(H[aY]=s),x(a)!==r?n[0]="played":H[aY]&&(n[0]=x(H[aY])),n[2]||=f.base?.[t]?.[2]||aL,n[3]=I[b9],($.states||={})[t]=n,($.joinDay||={})[t]=o,A&&await S[a1]({roster:E[ad](e=>!b(e[bl],v))})}const Z=_?O:O[ad](e=>!b(e,S));(!T||Z[ac]<O[ac])&&(H[bJ]=T?Z:[...Z,w[a2]]),w.rank&&!v.rank_held&&(H.rank_held=e.auto&&$.owed?.[v[ab]]||w.rank),Object.keys(H)[ac]&&await v[a1](H),P||await I[a1]({roster:[...N,{member:g[aX]}]}),_||(!k||W.party||W.recorded?.[1]>d||(($.at||={})[v[ab]]=["crew",d]),await i(game,bk,$))
const Q=_?s:o
return await g[a1]({status:cd,last_fired_day:Q,world_changes_applied:!0,resolution_notes:(g[bX]||"")+"\nDay "+Q+bu+K}),t("Recorded "+v[ak]+" with "+I[ak]+" on Day "+Q+b3,{joined:m,news:!_&&K})}const P=e=>Number[cm](e)&&e>=0
function T(e){const t=e?.[a$]??e,n=a6==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bW](t)
if(!n)return null
let r=+n[2]
if(n[4]?!r||r>12:r>23)return null
n[4]&&(r=r%12+("pm"===n[4][ah]()?12:0))
const a=60*(24*+n[1]+r)+ +n[3]
return P(a)?a:null}async function _(game,e,t){const n=await a(game,"Cleared Flunkies")
return n?.[aN]===(e=>e[aN]?.[ao]?.[aa]||e[aN]?.[ai]||JSON[al](e.travel||null))(e)&&n[a3]===(e=>e?.[aV][aI](e=>a8===e[a$])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const E=e=>String(e||"").trim()[aw](/ +\d+$/,""),A=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][ag](e),F=e=>((e[aq]||[])[aI](e=>bC===e[ai])?.[aV]||[])[ad](e=>bG===e.kind&&av!==e[a$])[aO](e=>e[aJ]||[]).map(e=>String(e.ref?.[ai]||"")[ah]())[ad](Boolean),L=(e,t,n=t[ao]?.[ai])=>[t[ai],n][aC](t=>t&&e[ag](String(t)[ah]())),J=e=>new Set(F(e)),q=(e,t)=>e[ar]||bw===e[ce]||aU!==e[ce]&&(t.has(z(e[ai]))||t.has(z(e[ao]?.[ai]))),z=e=>String(e||"")[ah](),W=e=>z(E(e)),D=(e,t)=>[e.seat,...e.locations||[]][aC](e=>"location"===e?.[af]&&e[aa]===t),R=(e,t)=>t?.[a2]?.[aa]===e[ab]&&[e.flagship,...e.ships||[]][aC](e=>e?.[aa]===t[ab]),V=e=>e&&Number[bc](e.capacity)?y(e.capacity,0,24):24,B=(e,t)=>{const n=t?.jobs?.[bO],r=e[aN]?.[ao]?.[aa]
return r&&n?.at===r&&!n.c?n.back:r},U=e=>a5===(e[ao]||e.of)?.[af]&&(e[ao]||e.of)[aa],G=(e,t,n)=>!e[ar]&&aU===e[ce]&&!n?.[e[ai]]&&t[ag](U(e)),K=e=>ay===e[au]
function H(e,t,n){const r=e=>null!=n&&null==T(e)?function(e){const t=e%1440,n=Math.floor(t/60)
return bv+Math.floor(e/1440)+bh+(n%12||12)+":"+String(t%60).padStart(2,"0")+bL+(n<12?"am":"pm")}(n):e,a=e[bK][ad](e=>null==n||n-(T(e[br])??n)<1440).map(e=>({...e,time:r(e[br])})),i=Math.min(e[bQ]+e[bK][ac]-a[ac],Math.max(0,t-e[b5][ac]-a[ac]))
return{...e,ready:i,wounded:a,missing:e[b5].map(r)}}async function Z(game,e,t,n,r){const a=B(e,t)
if(!a)return
const i=e[aN][ao],s=t?.[ba]?.[bR]||{}
let o
if(bx===i[af]){const e=await game.files("Ship Compartment").get(i)
if(!e?.[cf])return
if(o=await game.files("Ship").get(e[cf]),!o||o[ab]!==e[cf][aa])return}else cf!==i[af]&&a===i[aa]||(o=await game.files("Ship").get(a))
const l=o?.[ab]||a
if(!n){const i=r[ad](e=>{return e.of&&(t=e[ai],/\bpirates$/i[a9](E(t)))
var t}),c=Object[bd](s)[ad](e=>e.site===l),f=c[ad](n=>e[am][aC](e=>G(e,n[bY],t[ba]?.[az]))||r[aC](e=>n.names[ag](z(e.of||e[ai]))||n[bY][ag](e.of))),u=o?.[a2]||1===f[ac]&&f[0].owner||1===i[ac]&&E(i[0][ai])||1===c[ac]&&c[0].owner
n=u?await game.files("Faction").get(u):await async function(game,e,t,n,r){const a=e[am][ad](e=>aU===e[ce]&&!e.out&&U(e)&&!t?.[ba]?.[az]?.[e[ai]]&&r[aC](t=>z(t[ai])===z(e[ai])))
if(!a[ac])return
const i=n===e[aN][ao][aa]?e[aN][ai]:t.jobs[bO][ai],s=await game.files("Lore").get("Script Data - Factions"),o=[]
for(const e of String(s?.content||"")[bA]("\n")){const t=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bW](e)
t&&t[3][bA](bh)[aC](e=>e[aD](i+cc)&&e.endsWith(")"))&&o[aA](t[2])}if(1!==o[ac])return
const l=await game.files("Faction").get(o[0])
return l&&D(l,n)&&l[bf]?.[aC](e=>a[aC](t=>U(t)===e[aa]))?l:void 0}(game,e,t,a,r)}if(!n?.[bf]?.[ac]||(o?!R(n,o):!D(n,l)))return
const c=n[ab]+"|"+l,f=n[bf].map(e=>e[aa])[ad](e=>e&&!A(e))
if(!f[ac])return
const u=V(o)
return{key:c,faction:n,r:H(s[c]||{owner:n[ab],site:l,ship:!!o,ready:u,wounded:[],lost:0,missing:[]},u,T(e[br])),kinds:f,enabled:K(n)&&(!o||0!==o.hull)}}async function Q(game,e,n,r,a,i){const{key:s,r:o,kinds:l,enabled:c}=r,f=n?.[ba]||{},u={key:s,at:e[aN][ao][aa],home:B(e,n),enabled:c,before:a[ad](e=>e.out).map(e=>e[ai])},d=n||await t(game,!0)
return await d[a1]({marks:{...f,Muster:u,Reserves:{...f[bR],[s]:{...o,kinds:l,names:i}}}}),u}async function X(game,e,t,n,r){const a=e[aq][aI](e=>ap===e[ai]),i=e[am].concat(await _(game,e,a))[ad](e=>G(e,r[bY],t[az])&&!n.before[ag](e[ai]))[ac]
return{used:i,free:n.enabled?Math.max(0,r[bQ]-i):0}}async function Y(game,e,t){if(!t?.[aa])return!1
const n=e=>[a4,cg,bS,"defected"][ag](e)
if(e[bb]?.[aC](e=>e[bl]?.[aa]===t[aa]&&n(e[au])))return!0
const r=await game.files(a7===t[af]?aW:an).get(t)
return n(r?.[aj])||a4===r?.[aZ]}let ee={}
const te=e=>{const t=String(e??"")[ah]().normalize("NFD")[aw](/[\u0300-\u036f]/g,"")[aw](/['’"]/g,"")[aw](/[^a-z0-9]+/g,"-")[aw](/^-+|-+$/g,"")
return ee[t]||t},ne={2:1,5:1,10:3,20:5},re=e=>e<=3?2:e<=7?5:e<=14?10:20
function ae(e,t){const n=e=>String(e||"")[ah]()[bA](/[^a-z0-9À-ɏ]+/)[ad](Boolean),r=n(e),a=n(t),[i,s]=r[ac]<a[ac]?[r,a]:[a,r]
return i[ac]>0&&i[cl](e=>s[aC](t=>((e,t)=>e===t||e[ac]>=4&&t[ac]>=4&&(t[aD](e)||e[aD](t)))(e,t)))}const ie=[[20,/\b(hunt|hunting|expedition|voyage|another (?:town|island|village))\b/],[10,/\b(search|searching|look for|looking for|find|finding|track|tracking|trade|trading|sell|selling|bargain|bargaining|infiltrat\w*|sneak\w*|spy|spying|steal\w*|rescu\w*|train|training|repair\w*|build(?:ing)? (?:a|an|the|up)|investigat\w*)\b/],[2,/\b(buy|buying|shop|shopping|fetch|fetching|deliver\w*|carry|carrying|message|errand|bring|bringing|collect\w*|cook|cooking)\b/],[5,/\b(guard\w*|watch\w*|scout\w*|ask|asking|heal\w*(?! from)|treat\w*|patrol\w*|lookout|protect\w*|working|studying|research\w*|follow\w*|shadow\w*)\b/]],se=/\b(captive|captured|prisoner|imprisoned|jail\w*|custody|cell|tied|held|chained|locked|kidnapped|caught|arrest\w*|unconscious|wounded|injured|hurt|cornered|dead)\b/
function oe(e,t,n,r){const a=f(e),i=a+bL+f(t),s=e=>{const t=a.search(e)
return t<0?1e9:t},[o,l]=ie.map(([e,t])=>[e,s(t)]).reduce((e,t)=>t[1]<e[1]?t:e)
if(s(se)<l)return 0
if(r)return r
const c=n[aC](e=>e&&i[ag](e))||/\b(the|our|on|crew s|crews) (ship|deck)\b/[a9](i)
return 1e9===l||c&&/\b(guard\w*|watch\w*|mind\w*|stay\w*|wait\w*|keep\w*|rest\w*)\b/[a9](a)?0:o}const le=e=>{const t=f(e)
return/\b(sneak\w*|spy|spying|infiltrat\w*|shadow\w*|tail\w*|follow\w*|steal\w*)\b/[a9](t)?"stealth":/\b(ask|asking|talk\w*|trade|trading|sell|selling|bargain\w*|rumou?rs?|message|buy|buying|persuad\w*)\b/[a9](t)?"empathy":/\b(carry|carrying|build\w*|haul\w*|climb\w*|hunt|hunting|train|training|rescu\w*|chas\w*)\b/[a9](t)?"athletic":/\b(repair\w*|research\w*|study\w*|read\w*|heal\w*|treat\w*|chart\w*|investigat\w*)\b/[a9](t)?"knowledge":"observation"}
export default defineScript({visibility:"gm",description:"Run Meet with scene instead. Internal to Meet, Fight and World Update. Saves relationship and recruitment changes. Takes no input from the GM.",input:{by:{type:"string"},request:{type:"string"},public_scene:{type:"boolean",optional:true}},async run(e,{game}){if("f5x"===e.by)return async function(e,a){if("f5x"!==e.by)return async function(game,e="Run Fight."){throw new Error((await t(game))?.[a3]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(a.game)
const i=a.game,s=i.currentState,o=[0,0,0],l=new Map,game={currentState:{get:()=>s.get(),turnOrder:()=>s.turnOrder(),update:(...e)=>(o[0]++,s[a1](...e))},files:e=>{const t=i.files(e)
return{get:async(n,r)=>{const a=!r&&n&&e+"|"+(n[aa]||n.slug||n[ai]||n),i=a&&l.get(a)
if(i)return i
o[1]++
const s=await t.get(n,r)
return a&&s&&l.set(a,s),s},getMany:(e,...n)=>(o[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=l.get("pc")||(o[1]++,await i.playerCharacter())
return e&&l.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},c=await(async(e,a)=>{const i=JSON[bn](e[bg])
return i.zone?async function(game,{zone:e,clear:t},n){const r={signal:e}
let a
try{a=JSON[bn](e)}catch{return r}if(!a?.at||!a[a3]||a.zone&&!Array[be](a.zone)||t&&!a.zone?.[ac])return r
const i=a.spots
let s
if(!t){if(!Array[be](i)||!i[ac]||i[ac]>2||i[aC](e=>!/^([A-Z]+)[1-9]\d*$/[a9](e))||new Set(i).size!==i[ac])return r
const e=await game.currentState.get(),t=await game.currentState.turnOrder(),n=e[aq][aI](e=>ap===e[ai])
if(e[aN]?.[ao]?.[aa]!==a.at||!e.map?.grid||e.map.isParentMap||n?.[aV][aI](e=>a8===e[a$])?.text!==a[a3]||t?.tracker!==n[ai])return r
if(s=a.due-t.round,!Number[bc](s)||s<1)return r}try{const e=await game.files("Location").get(a.at)
if(e?.[ab]!==a.at)return r
n[1]++
const o=await e.map()
if(!o?.ownMap)return r
const l=o.areas||[],c=l[ad](e=>!e[ao]&&!e.exit&&!e.image&&!e.locked&&co===e.color&&a.zone?.[aC](t=>t.id===e.id&&t[ai]===e[ai]&&t.square===e.center?.square))
if(t)return c[ac]&&await e.updateMap({areas:Object.fromEntries(c.map(e=>[e.id,null]))}),r
if(!o.grid)return r
const f=e=>e+ch+s+(1===s?" round":" rounds"),u={},d=[]
for(const e of i){const t=c[aI](t=>t.center.square===e),n=f(e)
t?t[ai]!==n&&(u[t.id]={name:n}):l[aC](e=>e[ai]===n)||d[aA]({kind:"area",name:n,squares:[e],color:co})}if(!d[ac]&&!Object.keys(u)[ac])return r
const h=(await e.updateMap({...d[ac]&&{add:d},...Object.keys(u)[ac]&&{areas:u}})).areas[ad](e=>c[aC](t=>t.id===e.id)||!l[aC](t=>t.id===e.id)).map(e=>({id:e.id,name:e[ai],square:e.center.square}))
return{signal:JSON[al]({...a,zone:h})}}catch(e){if(!["LOCKED","NOT_OWN_MAP","REFERENCE_NOT_FOUND","SCHEMA_VALIDATION"][ag](e.code))throw e
return r}}(a.game,i,a.spent):i.ff?async function(game,e){const t=await game.currentState.get(),a=t[aq][aI](e=>ap===e[ai])?.[aV][aI](e=>a8===e[a$])?.text
if(!a)return{card:"",said:"",turned:0}
const i=await n(game,a3,"ff"),s=i?.id===a?i:{id:a,n:{}},o={...s.n},l={...s.p},c=[...s.t||[]],f=[]
for(const[t,n,r]of e.r||[])/hit$/i[a9](n)?f[aA]([t,e.ff]):r&&(l[r]=[t,e.ff])
const u=await game.playerCharacter()
for(const[e,t]of Object[aJ](l))u?.scene_state?.card_marks?.[ag]("roll:"+e)&&(f[aA](t),delete l[e])
const d=[],h=[],p=F(t),g=await n(game,ba,az)||{},w=e=>!e[ao]&&!g[e[ai]]&&(e.of?.[aa]||e.of?.[ai])
for(const[e,n]of f){const r=t[am][aI](t=>t[ai]===e),a=r&&w(r),i=a||e,s=o[i]||[]
if(!r||s[ag](n))continue
o[i]=[...s,n]
const l=o[i][ac]<2?[]:t[am][ad](e=>(a?w(e)===a&&bw===e[ce]:e===r)&&!e.out&&aU!==e[ce])
if(!l[ac])continue
const f=r[ao]||g[e]?.id,b=f&&await game.files(aG===r[ao]?.[af]?an:aW).get(f),v=b?.[aP]||[],k=y(Math.trunc(v[m(v,u)]?.trust||0),-5,5),I=l.map(e=>e[ai])[bZ](bh),S=1===l[ac],{total:$}=await game.roll("1d10"+(k<0?k:"+"+k),{reason:I+": loyalty + trust "+k,kind:"chance"}),M=$>=6
if(d[aA](I+": loyalty "+($-k)+" + trust "+k+" = "+$+bu+I+(M?S?" stays.":" stay.":S?" turns on you.":" turn on you.")),M)continue
await game.currentState.update({people:Object.fromEntries(l.map(e=>[e[ai],{side:aU}]))}),h[aA](I+(S?" has turned: an enemy now.":" have turned: enemies now."))
const j=S&&p[aI](e=>L([e],l[0]))||""
c[aA]({names:l.map(e=>e[ai]),row:j,say:S?I+" turned on you in the fight. "+(j?"If "+I+" leaves the party, run Challenge Shift. If "+I+" stays, set ":"If "+I+" stays with you, set ")+I+"'s side back to ally.":I+" turned on you in the fight. If they stay with you, set each side back to ally."})}await r(game,a3,"ff",{id:a,n:o,p:l,t:c})
const b=d.map(e=>bL+e)[bZ]("")
return{card:b,said:b+h.map(e=>bL+e)[bZ](""),turned:h[ac]}}(a.game,i):async function(game,{encounter:e,cast:n,join:r,call:a}){const i=await game.currentState.get(),s=await t(game)
if(a)return async function(game,e,t,{owner:n,site:r,kind:a}){const i=await game.files("Faction").get(n)
if(i?.[ab]!==n||!K(i)||B(e,t)!==r||!D(i,r))return{}
const s=await Z(game,e,t,i,[])
if(!s?.enabled||s.r[cf]||s.r.site!==r||s.r.owner!==n)return{}
const o=t?.[ba]||{},l=o.Muster
if(l&&(l.key!==s.key||!l.enabled||l.at!==e[aN]?.[ao]?.[aa]||l.home!==r))return{}
const{kinds:c,r:f}=s,u=e[am][ad](e=>G(e,c,o[az])),{free:d}=await X(game,e,o,l||{enabled:!0,before:u[ad](e=>e.out).map(e=>e[ai])},{...f,kinds:c})
if(!d||a&&!c[ag](a))return{}
const h=(await game.files("Monster").getMany(a?[a]:c[aM](0,6))).filter(Boolean).find(e=>bm===e[bp]&&!e.members?.[ac]&&e.home?.[aC](e=>e[aa]===r))
return!h||a&&h[ab]!==a||f[bK][aC](e=>e.id===h[ab]&&W(e.token)===z(h[ak]+" patrol"))?{}:(a&&!l&&await Q(game,e,t,s,u,f.names||[z(h[ak])]),{id:h[ab],name:h[ak],free:d})}(game,i,s,a)
if(r)return async function(game,e,t,{id:n,name:r,count:a}){const i=t?.[ba]||{}
let s=i.Muster,o=i[bR]?.[s?.key]
const l=e[am][aI](e=>z(e[ai])===z(r))
if(l&&(bw===l[ce]||l[ar]||l[ao]&&a5!==l[ao][af]||i[az]?.[l[ai]]))return{}
const c=e[aq][aI](e=>ap===e[ai])
if(A(n)){const t=e[am].concat(await _(game,e,c)),r=Math.max(0,3-t[ad](e=>U(e)===n)[ac])
return!a&&l?{}:{limit:Math.min(a||1,r)}}if(!o||s.at!==e[aN]?.[ao]?.[aa]){const a=await Z(game,e,t,null,[{name:r,of:n}])
if(!a?.[bY][ag](n))return{}
o={...a.r,kinds:a[bY]}
const l=e[am][ad](e=>G(e,o[bY],i[az]))
s=await Q(game,e,t,a,l,o.names||[])}if(!o[bY][ag](n))return{}
const{used:f,free:u}=await X(game,e,i,s,o),d=u+(!a&&f<=o[bQ]&&l&&!l.out&&!c[aV][aI](e=>"order"===e.kind)?.[aJ][aC](e=>z(e[ai])===z(r))?1:0)
return d<(a||1)?{limit:d}:{}}(game,i,s,r)
const o=e?.[a2]&&await game.files("Faction").get(e[a2]),l=await Z(game,i,s,o,e?.generic?[...n,{of:e.generic}]:n)
let c=e?await async function(game,e,{faction:t,generic:n,count:r,level:a,entry:i,close:s},o,l,c,f){const u=new Map
let d,h=[]
const m=new Set((e[am]||[])[ad](e=>!e.out).map(e=>z(e[ai]))),p=o[ad](e=>!m.has(z(e[ai]))),g=p[aC](e=>e.of)?await game.files("Monster").getMany(p.map(e=>e.of||e[ai])):[],w=(e,t)=>{const n=g[p[b1](e)]
return n?n[ab]===t[ab]:!e.of&&W(e[ai])===W(t[ak])},y=(e,t)=>w(e,t)&&(e[bT]>1||bm===t[bp]&&W(e[ai])===W(t[ak]))
if(t){if(!l)throw new Error("No Faction called "+t+". Check its name or slug and run Fight again.")
for(const e of l[bb]||[])e[bl]?.[aa]&&u.set(e[bl][aa],e[au])
const n=l.boss?.[aa]
n&&!u.has(n)&&u.set(n,null)
const i=(await game.files("Monster").getMany(l[bf]||[])).filter(Boolean)
h=i
const s=i[ad](e=>!A(e[ab])),o=s[ad](e=>bm===e[bp]),m=o[ac]||r>1?o:s,g=c&&o[aI](t=>e[am][aC](e=>!e.out&&!e[bE]&&G(e,[t[ab]],f?.[az])))
d=g||i[aI](e=>p[aC](t=>y(t,e)))||m[aI](e=>e[ab]===c?.r[b6])||c&&o[0]||m.sort((e,t)=>Math.abs(e.level-a)-Math.abs(t.level-a)||e.level-t.level)[0]}else d=await game.files("Monster").get(n)
const b=J(e),v=(e[am]||[])[ad](e=>!e.out&&!e[bE]&&!q(e,b)),k=new Set(o.map(e=>z(e[ai]))),I=v[ad](e=>u.has(e[ao]?.[aa])&&!k.has(z(e[ai]))),S=[]
for(const e of[an,aW]){const t=I[ad](t=>z(e)===t[ao][af])
if(!t[ac])continue
const n=await game.files(e).getMany(t.map(e=>e[ao]))
t.forEach((t,r)=>{const a=n[r],i=u.get(t[ao][aa])
!a||i&&![aL,ci][ag](i)||(aW!==e||a[a5])&&(a[aj]&&![aL,ci][ag](a[aj])||S[aA]({name:t[ai]}))})}const $=[...o,...S]
if(!d){if(t&&!r&&(S[ac]||v[aC](e=>k.has(z(e[ai]))&&u.has(e[ao]?.[aa])))&&$[ac]<=12)return{fighters:$}
throw new Error(t?t+" has no linked "+(r>1?"Flunky":"Monster")+" for this encounter. Name its opponents in fighters or add the faction's Monster link.":"The generic Monster "+n+" is missing.")}const M=d[ak],j=c&&v[aI](e=>G(e,[d[ab]],f?.[az])),C=v[ad](e=>{return aU===e[ce]&&W(e[ai])===W(j?.[ai]||M)&&(!c||!f?.[az]?.[e[ai]])&&(t=e.of,n=d,!!t&&(t[aa]?t[aa]===n[ab]:z(t[ai])===z(n[ak]))||e[ao]?.[aa]===d[ab])
var t,n}),N=C[aI](e=>z(e[ai])===z(M))||C[0],x=new Set(C.map(e=>z(e[ai]))),O=p[aI](e=>w(e,d)&&W(e[ai])===W(M))||(!N||c)&&p[aI](e=>y(e,d)),P=O?p[ad](e=>w(e,d)&&W(e[ai])===W(O[ai])):[],T=$[ad](e=>x.has(z(e[ai]))||P[ag](e)),_=$[ad](e=>!T[ag](e))
let E=N?.[ai]||O?.[ai]||M
const F=new Set([...e[am]||[],..._].map(e=>W(e[ai])))
for(let e=1;!N&&F.has(W(E));e++)E="Squad "+e+bL+M
if(_[ac]>=12)throw new Error("This encounter needs one more Fighters row. Keep at most 11 other entries before adding the troop.")
const L=[P[ac],...T.map(e=>e[bT]||1)],D=bm===d[bp]?Math.max(r||(P[aC](e=>e[bT])?1:d.default_count)||1,C[ac],...L):Math.max(O&&r||1,...L),R={name:E,of:M,count:D}
return{fighters:[..._,R],roster:h,group:R,bring:!N}}(game,i,e,n,o,l,s?.[ba]):{fighters:n}
const f=await async function(game,e,t){const n=new Map,r=new Map
for(const a of t[bP]){const t=e[am][aI](e=>z(e[ai])===z(a[ai]))
if(t?.[ao]&&a5!==t[ao][af])continue
const i=U(t||{}),s=a.of&&z(t?.of?.[ai])!==z(a.of)||!i&&!t?await game.files("Monster").get(a.of||a[ai]):null,o=s?.[ab]||i
if(i&&s&&i!==o)throw new Error("Check the troop file for "+a[ai]+" before initiative.")
if(n.set(a,o),!A(o))continue
const l=r.get(o)||0
if(l+(a[bT]||1)>3)throw new Error((s?.[ak]||t.of?.[ai]||t[ao]?.[ai])+" has three people. Run Fight with at most three or ask for ordinary faction troops.")
r.set(o,l+(a[bT]||1))}return n}(game,i,c)
l&&(c=await async function(game,e,t,n,r,a){const{r:i,kinds:s,faction:o,enabled:l}=n,c=t?.[ba]||{},f=e[am],u=f[ad](e=>G(e,s,c[az])),d=u[ad](e=>!e.out),h=r[bb]?.[ac]?r[bb]:(await game.files("Monster").getMany(o[bf])).filter(Boolean)
r[bb]=h
const m=h.map(e=>z(e[ak])),p=e=>f[aI](t=>z(t[ai])===z(e)),g=[],w=[],y=[]
let b=l?Math.max(0,i[bQ]-d[ac]):0
for(const t of r[bP]){const n=p(t[ai])
if(n&&(n.out||q(n,J(e))||c[az]?.[n[ai]]||n[ao]&&a5!==n[ao][af])){g[aA](t)
continue}const o=a.get(t)
if(!s[ag](o)){g[aA](t)
continue}const l=d[ad](e=>U(e)===o&&W(e[ai])===W(t[ai]))[ac],f=t[bT]||1,u=Math.min(f,l+b)
b-=Math.max(0,u-l),u<f&&y[aA](u+" of "+f+bL+t[ai]+" ready here."),u&&(t[bT]&&(t[bT]=u),t!==r.group&&i[b6]||(i[b6]=o),w[aA](t[ai]),g[aA](t))}if(!w[ac]&&!y[ac])return r
if(d[ac]>i[bQ])throw new Error("Only "+i[bQ]+" troops ready here. Set "+d[aM](i[bQ]).map(e=>e[ai])[bZ](bh)+" to neutral, then play the scene or run Fight with the standing opponents.")
if(!g[aC](t=>{const n=p(t[ai])
return!n||!n.out&&!q(n,J(e))}))throw new Error("No ready troops here. Play the scene or run Fight with the standing opponents.")
return await Q(game,e,t,n,u,m),{...r,fighters:g,roster:h,local:w,free:b,notes:y}}(game,i,s,l,c,f))
const u=c[bP][b1](c.group)
return{fighters:c[bP],group:u,bring:u>=0&&!!c.bring,notes:c.notes||[],local:c.local||[],free:c.free||0,roster:(c[bb]||[]).map(e=>({id:e[ab],level:e.level,npc_type:e[bp]}))}}(a.game,i)})(e,{...a,game,spent:o})
return!c||"object"!=typeof c||Array[be](c)?c:{...c,spent:o}}(e,{game})
if("joins"===e.by)return async function(game,e){const t=await game.currentState.get(),n=Number((/\bday\s+(\d+)/i[bW](String(t[br]?.[a$]||t[br]||""))||[0,0])[1])||t[br]?.day
if(!n||t[aq][aC](e=>ap===e[ai]))return{}
const r=await a(game,aQ)||{},s=JSON[al](r),o=game.currentTurn
let l
try{l=JSON[bn](/```state\s*([\s\S]*?)```/[bW]((await game.files("Lore").get("Canon Calendar")).content)[1]).recruitments}catch{return{}}if(!Array[be](l)||4!==l[ac]||l[aC](e=>!Array[be](e)||a6!=typeof e[0]))return{}
const c=await game.files("World Event").getMany(l.map(e=>e[0])),u=c.map((e,t)=>({e,name:l[t][0],due:l[t][1]}))[ad](({e})=>e&&[bj,ay][ag](e[au]))
if(!u[ac])return c[cl](Boolean)&&await i(game,aQ,{done:!0}),{}
const d=e=>e&&t[am][aI](t=>t[ao]?.[aa]?t[ao][aa]===e[aa]:f(t[ao]?.slug||t[ai])===f(e.slug))
for(const t of u)t[bN]=r[t[ai]]||={},t.key=d(t.e[aX])&&!d(t.e[aX])[ar]?"here"+(d(t.e[b4]?.[0])?"+":""):"",t.met=e&&t.key&&(t[bN].key||"")[ac]<t.key[ac]
const h=e&&!(r.next>o),m=u[ad](e=>e.due<=n),p=h&&m[ad](e=>e[bN].q).sort((e,t)=>(e[bN].asked||0)-(t[bN].asked||0))[0],g=u[ad](e=>e.met||e.due<=n&&(e===p||!e[bN].q||o-e[bN].at>11)).sort((e,t)=>!!t.met-!!e.met||(t===p)-(e===p)||(e[bN].at||0)-(t[bN].at||0)||e.due-t.due),w=await game.files("World Event").getMany(g.map(e=>e.e[cp]?.[0])[ad](Boolean))
let y=null,b=0
for(const e of g){const t=e.e[cp]?.[0]&&w[aI](t=>t?.[ab]===e.e[cp][0][aa]),a=t&&[bj,ay][ag](t[au])
if(a&&!e.met&&n<e.due+3)continue
if(++b>2)break
e[bN].at=o
const l=await O(game,{event:e[ai],auto:Math.min(e.due,n),changed:e.due>n?"its day has not come":t?cd!==t[au]?t[ak]+(a?" is still open":" went another way"):"":"check what came before it"})
if(l.joined)return JSON[al](r)!==s&&await i(game,aQ,r),{text:l.news&&n-e.due<4?"GM only. Away from the player: "+l.news+" Tell it only as news they could hear.":null}
e[bN].q=l.why?1:0,l.why?y||!e.met&&(!h||p&&e!==p&&e[bN].asked)||(y={o:e,r:l}):console.log("joins: "+e[ai]+bM+l.tell_them)}const v=u[ad](e=>e.due>n).map(e=>e.due)
if(r.idle={from:n,day:Math.min(1e6,...v),turn:m[ac]?o+6:1e9,who:u[ad](e=>"here+"!==e[bN].key&&!e.key&&!d(e.e[aX])?.[ar])[aO](e=>[e.e[aX][aa],f(e.e[aX].slug)])},y&&(y.o[bN].asked=o,y.o.key&&(y.o[bN].key=y.o.key),r.next=o+12),JSON[al](r)!==s&&await i(game,aQ,r),!y)return{}
const{o:k,r:I}=y,S=e=>"World Update with recruit "+JSON[al]({event:k[ai],reviewed:I.reviewed,...e})
return{text:"GM only. "+k[ai]+" needs your ruling: "+I.why+bu+(I.bar?I.bar+bL:"If both agreed in play, run "+S({met:!0,accepted:!0,outcome:"..."})+bu)+"If it can never happen, run "+S({permanent:!0,instead:"..."})+". Replace ... with one sentence that names "+I.who+" and "+I.target+". Else leave it open."}}(game,"ask"===e[bg])
if("away"===e.by)return async function(game,e){const n=/^\{/[a9](e)?JSON[bn](e):null,r=n||e[aD]("--")?2:"-"===e[0]?1:0,a=n?"":e[aw](/^-+/,""),s=await game.currentState.get(),u=s[aq][aI](e=>bU===e[ai]),d=(e,t)=>(e?.[aV]||[])[ad](e=>bG===e.kind&&(!t||e[a$]!==t))[aO](e=>e[aJ]||[]),h=await t(game,!1),m=h?.[ba]||{},p=await async function(game,e,t,n,r,a){const s=(e=>{const t=T(e)
if(null!=t)return t
const n=String(e?.[a$]??e??"")[ah](),r=c({time:e})
if(!Number[bc](e?.day)&&!/\bday\s+\d+/[a9](n))return null
const a=/\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm|a\.m|p\.m)/[bW](n)||/\b([01]?\d|2[0-3]):([0-5]\d)\b/[bW](n)
return 1440*r+(a?60*(a[3]?a[1]%12+("p"===a[3][0]?12:0):+a[1])+ +(a[2]||0):60*(/midnight/[a9](n)?0:/dawn|sunrise/[a9](n)?6:/morning/[a9](n)?9:/afternoon/[a9](n)?15:/evening|dusk|sunset/[a9](n)?19:/\bnight/[a9](n)?22:12))})(e[br]),u=(t?.[aV]||[])[aO](e=>e[aJ]||[])[ad](e=>e.ref?.[ai])
if(!u[ac]&&n[aR]&&await i(game,aR,null),null==s||!u[ac]||e[aq][aC](e=>ap===e[ai]))return{text:null}
const d=n[aR]||{},h={},m=l(o(e)).map(e=>f(e.ref?.[ai])),p=(e,t)=>e[aV]?.[aI](e=>e[a$]===t)
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[bW](String(e&&e.content||""))
return ee=t?JSON[bn](t[1]):{},ee}(game)
const g=new Set(Object[bd](ee)),w=e=>{const t=te(e)
return g.has(t)?t:null},y=e[aN]?.[ai]||"",b=!!n["Voyage underway"],v=n[b7],k=b?"":!(e=>[cf,bx][ag](e[aN]?.[ao]?.[af]))(e)&&w(y)||("-"===v?"":v||w(n["Known place"])||"");(b||k)&&(b?"-":k)!==v&&await i(game,b7,b?"-":k)
const I=e=>"@"===e.w||!b&&(e.w||"")===k,S=Number(game.currentTurn||0),$=[],M=[],j=[]
for(const t of u){const n=String(p(t,aS)?.text||""),a=n[b1](ch),i=t.ref[ai],o=t.ref[aa]||t.ref[ao]?.[aa]||i
if(/^with the party/i[a9](n))continue
const l=a<0?n:n[aM](0,a),c=a<0?"":n[aM](a+3),u=["Reason","Until","Plans"][aC](e=>p(t,e)),g=p(t,"Progress"),y=g?.value||0,b=p(t,"Trouble")?.value||0,v=String(p(t,"Last hour")?.text||"")[bA](ch)[0]
let C=d[o]&&{...d[o]}
const N=l[bA](",")[0],x=m[aC](e=>e&&f(l)[aD](e))?"@":w(N)||w(l)||(/\b(island|isle|islet|cay|atoll|archipelago)\s*$|^(island|isle) of\b/i[a9](N)?te(N):k||C?.w||""),[O,P]=r[i]||[],T=u?0:O>0?oe(c,l,m,re(O)):null
!C||C.t!==c&&!ae(C.t,c)?C={t:c,w:x,h:T??(u?0:oe(c,l,m)),s,e:0,n:s,z:s,l:v,p:y,x:b,...C?.a&&{a:1},...C?.m&&{m:C.m},...(P||C?.b||C?.x>=3)&&{b:1},f:1}:(C.t=c,i in r&&(C.w=x),null!=T&&T!==C.h&&(C.h||(C.s=C.n=s,C.f=1),C.h=T)),!C.w&&k&&(C.w=k),s<C.z&&(C.s+=s-C.z,C.n+=s-C.z),C.z=s,h[o]=C
const _=60*C.h/(2===C.h?2:4),E=g?.max||(2===C.h?2:20===C.h?4:3)
C.f&&(C.n=C.s+_,delete C.f)
const A=e[am][aI](e=>{return e[ao]?.[aa]?e[ao][aa]===o:(t=e[ai],n=i,f(t)===f(n))
var t,n})
if(A&&aU!==A[ce]&&!A.out&&!A[bE]&&!A[ar]){C.a&&$[aA]({name:i,j:C})
continue}if(C.a=1,!C.h)continue
if(v!==C.l||y!==C.p||b!==C.x){C.e+=Math.max(0,b-C.x)*ne[C.h]*60
do{C.n+=_}while(C.n<=s)
delete C.q,delete C.k,delete C.y,C.l=v,C.p=y,C.x=b}if(b>=3)continue
if(y>=E&&delete C.b,C.k>=2&&C.v!==S){do{C.n+=_}while(C.n<=s)
delete C.q,delete C.k}const F=C.s+60*C.h+C.e
y<E&&C.n<=s&&(C.b||C.n<=F)?M[aA]({e:t,name:i,j:C,at:l,task:c,goal:E}):!C.b&&s>=F&&s>=(C.u||0)&&(!C.o||I(C))&&j[aA]({e:t,name:i,j:C,at:l,task:c,how:y>=E?"It succeeded.":b>y?"It went badly.":"It is partly done."})}const C=async e=>{const t={character:an,npc:aW}[e.e.ref[af]||e.e.ref[ao]?.[af]],n=t&&await game.files(t).get(e.e.ref[aa]||e.e.ref[ao]?.[aa]||e[ai])
return!n||![a4,cg,bS][ag](n[aj])&&a4!==n[aZ]||(e.j.h=0,!1)},N=e[am][aI](e=>e[ar])?.[ai]||"the player's character"
let x=null,O=null
M.sort((e,t)=>e.j.n-t.j.n)
const P=1===a&&[...$[ad](({j:e})=>!(e.m?.[0]===y&&e.m[1]>=2)),...M,...j][0]?.j,_=P&&(P.v===S?4:P.y?.[0]===S?P.y[1]:(P.y?.[1]||0)+1)
if(P&&(P.y=[S,_]),_>3&&(a=0),!a)for(const e of Object[bd](h))delete e.y
if(!a)for(const{name:e,j:t}of $)if(!x){const n=t.m?.[0]===y?t.m[1]:0
if(n>=2)continue
t.m=[y,n+1],x=e+" is here again but still listed as away. If they travel with "+N+" now, run Challenge Shift with go ["+JSON[al](e)+"]."}if(!a)for(const e of M)if(!x&&await C(e)){const{j:t,name:n,task:r,goal:a}=e
t.q="D"+Math.floor(t.n/1440)+"-"+Math.floor(t.n%1440/60),t.v!==S&&(t.k=(t.k||0)+1),t.v=S,O="Challenge Shift with away: "+JSON[al](n)+", task: "+JSON[al](r)+", hour_id: "+JSON[al](t.q)+', check: "'+le(r)+'", difficulty: 5, goal: '+a,x="Roll for "+n+", away on a job: "+(_?"run "+O+b3:"follow next_call.")}if(!a)for(const e of j)if(!x&&await C(e)){const{j:t,name:n,task:r,at:a,how:i}=e
I(t)?(t.v!==S&&(t.r=(t.r||0)+1),t.v=S,x=n+" comes back from the job: "+r+bu+i+" Add "+n+" to the scene. Then run Challenge Shift with go ["+JSON[al](n)+"].",t.r>=3&&(t.u=s+720,t.r=0)):(t.o=1,x="Word comes from "+n+", who waits at "+a+". Tell it in one line. The job: "+r+bu+i)}const E=Object.keys(h)[ac]?h:null
return JSON[al](E)!==JSON[al](n[aR]||null)&&await i(game,aR,E),{text:x,call:O}}(game,s,u,m,n||{},r)
if(!a)return p
const g=s[am].map(e=>f(e[ai])),w=s[am][aI](e=>e[ar])?.[ai],y=Object.keys(m[bk]?.[a4]||{}).map(f),b=d(u)[ad](e=>!e[aV]?.[aC](e=>aS===e[a$]&&/^with the party/i[a9](e.text||""))).concat("c"===a&&s[am][aC](e=>!e[ar])?d(s[aq][aI](e=>bC===e[ai]),av):[]),v=[...new Set(b.map(e=>e.ref?.[ai])[ad](e=>e&&e!==w&&!g[ag](f(e))&&!y[ag](f(e))))]
return{...p,...v[ac]&&{away:"Away ("+v[bZ](bh)+"): let news of them reach the scene."}}}(game,e[bg])
if("reserves"===e.by)return async function(game,e){const n=await t(game),r=n?.jobs?.["World update"]
if(!r||r.key!==e||r.recruited)throw new Error("Run World Update with the accepted update key.")
const a=await game.currentState.get(),i=T(a[br]),s=n[ba]
if(null==i)return{done:!0,rows:[]}
const c=await game.playerCharacter(),f=a[aq][aI](e=>bC===e[ai])?.[aV][aI](e=>av===e[a$])?.[aJ]?.[0]?.ref,u=l(o(a)),d=[],m=s[bR],p=Object.keys(m)[ad](e=>m[e][b5][ac]||m[e][bK][ac])[ad](e=>!r.lastPost||e>r.lastPost).sort()
for(const e of p[aM](0,4)){const t=H(m[e],24,i),r={id:e,r:t}
d[aA](r)
const a=T(t[b5][0])
if(null==a||i-a<4320||null!=t.hiredAt&&i-t.hiredAt<4320)continue
const o=await game.files("Faction").get(t.owner)
if(!o||o[ab]!==t.owner||!K(o)||!o[bf]?.[aC](e=>t[bY][ag](e[aa]))||h(f,o)||z(f?.[ai])===z(o[ak])||!c||h(c[ax],o)||h(o.boss,c)||o[bb]?.[aC](e=>h(e[bl],c)))continue
let l,p=t.site
if(t[cf]){if(l=await game.files("Ship").get(t.site),l?.[ab]!==t.site||!R(o,l)||0===l.hull||h(l.captain,c))continue
const e=n.jobs?.["Sail voyage"]
if(e?.vesselId===t.site||e?.[cf]===l[ak]||s["Leaves port"]?.[cf]===l[ak]||s["Pending berth"]?.vesselId===t.site||u[aC](e=>h(e.ref,l)||e.ref?.[ai]===l[ak]))continue
const r=s["Other ships"]?.[t.site]
if(r&&(r.vesselId!==t.site||!P(r.arrived)||r.arrived>i))continue
p=r?r.berth:(await l.relations()).inside?.[ab]}if(!p||!D(o,p)||t[bQ]+t[bK][ac]>=V(l))continue
const g=await game.files("Location").get(p)
g?.[ab]!==p||["Sea","Ship","Battle Map"][ag](g.type)||await Y(game,o,l?.captain||o.boss)||o.treasury_closed&&l?.captain?.[aa]!==o.boss?.[aa]&&await Y(game,o,o.boss)||(r.hire=l?.[ak]||g[ak])}return{done:p[ac]<=4,rows:d,now:i}}(game,e[bg])
if("recruit"===e.by)return O(game,JSON[bn](e[bg]))
if(a3===e.by)return async function(game,e){const t=await game.currentState.get(),n=t[am][aI](e=>e[ar]),r=bv+c(t),s=[],o=n&&n[ao]?await game.files("Character").get(n[ao]):null,l=[]
if(!o)return{done:s,bad:["the player's character has no file"]}
const f=await M(game,o,r,o[aP]||[],new Map([...$(t[am]),...(e[cq]||[]).map(e=>[e[ao],e[ai]])]))
f.filled[ac]&&(await o[a1]({relationships:f.rows}),s[aA](...f.filled))
const d=(e[cq]||[])[aM](0,4),h=(e.team||d[aC](e=>e[a0]))&&await async function(game,e,t){const n=e[aq][aI](e=>ap===e[ai])?.[aV]||[],r=n[aI](e=>"order"===e.kind),i=new Map,s=new Set,o=e[am][aI](e=>e[ar])
if(!t||t!==n[aI](e=>a8===e[a$])?.text||!r)return{team:i,gone:!0}
const l=new Set(r[aJ].map(e=>e[ai])),c=(e[aq][aI](e=>bU===e[ai])?.[aV]||[])[aO](e=>e[aJ]||[])[ad](e=>!e[aV]?.[aC](e=>aS===e[a$]&&/^with the party/i[a9](e.text||""))),f=(e[aq][aI](e=>"Guests aboard"===e[ai])?.[aV]||[])[aO](e=>e[aJ]||[]),u=e[am][aC](e=>e.of&&bw===e[ce])&&await a(game,az),d=e[aN]?.[ao]?.[aa]||e[aN]?.[ai]||JSON[al](e.travel||null),h=new Set
for(const t of e[am]){if(t[ar]||!l.has(t[ai]))continue
if(aU===t[ce]){h.add(t[ai])
continue}if(bw!==t[ce]||/^(dead|died|slain|fled)\b/i[a9](t.out||"")||t[bE])continue
const e=!t[ao]&&t.of&&u?.[t[ai]]
if(e?.at&&e.at!==d)continue
const n=t[ao]?t[ao][aa]:e?.id,r=t[ao]?t[ao][af]:a7
if(!n||n===o?.[ao]?.[aa]||![aG,a7][ag](r))continue
const a=t[ao]?t:{name:t[ai],file:{referenceId:n}}
if(c[aC](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]})))continue
if(s.has(n)){i.delete(n)
continue}s.add(n)
const m=f[aC](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]}))
i.set(n,{file:n,type:r,name:t[ai],...m&&{guest:1}})}return{team:i,enemies:h,round:r.round}}(game,t,e.id),p=new Map,g=e.team?await async function(game,e,{team:t,enemies:n,round:r,gone:s},o,l){const c=(t,n)=>{const r=new Set
return e.moves[aO](([e,a,i])=>{const s=t.get(a),o=e+"|"+i
return!s||["support","charge","reload"][ag](i)||e<1||!n(e,i)||r.has(o+"|"+s[ao])?[]:(r.add(o+"|"+s[ao]),[[o,s,i]])})},f=e=>e[ad](([t,n])=>e[aC](e=>e[0]===t&&e[1]!==n))
if(s){const t=[...new Set(f(c(new Map(e.team.map(e=>[e[ai],e])),()=>!0)).map(e=>e[1][ai]))]
return t[ac]&&l[aA](t[bZ](bh)+": respect for sharing an opponent not checked (the Valor combat tracker no longer shows this fight), their next shared win earns it"),[]}if(t.size<2)return[]
const d=new Map(e.team[ad](e=>t.get(e[ao])?.[ai]===e[ai]).map(e=>[e[ai],t.get(e[ao])])),h=c(d,(e,t)=>e<=r&&n.has(t))
if(!h[ac])return[]
const p=f(h),g="f@"+u(e.id,40),w=(t,n,r,a,i)=>[[t,n,a],[n,t,i]][ad](([,,e])=>!!e).map(([t,n,a])=>({file:t[ao],type:t.type,name:t[ai],partner:{file:n[ao],type:n.type,name:n[ai]},fight:e.id,change:a,why:r?"fought "+r+" alongside "+n[ai]+cj:"fought side by side with "+n[ai]+cj})),y=x(JSON[al](e.moves)),b=await a(game,bV)
if(2===b?.v&&b?.id===e.id&&b.moves===y)return b.pairs[aO](e=>w(...e))
const v=[...d[bd]()]
for(const e of[aG,a7]){const t=v[ad](t=>t.type===e&&!o.has(t[ao]))
t[ac]&&(await game.files(a7===e?aW:an).getMany(t.map(t=>({referenceId:t[ao],fileTypeSlug:e})))).forEach((e,n)=>o.set(t[n][ao],e||null))}const k=new Set(v[ad](e=>{const t=o.get(e[ao])
return t||l[aA](e[ai]+bF),t&&a4!==t[aj]})),I=(e,t)=>{if(e&&("hostile"===e[au]||"ended"===e[au]))return null
const n=e?.[bz]||0,r=e?.trust||0
return bz===t?n<3?b$:r<3?ck:null:r<3?ck:n<3?b$:null},S=new Map,$=async(e,t,n)=>{const[r,a]=await(async(e,t)=>{const n=[e[ao],t[ao]].sort()[bZ]("|")
if(!S.has(n)){const r=o.get(e[ao]),a=o.get(t[ao]),i=await N(game,r,a,g),s=await N(game,a,r,g)
i.full&&!i.paid&&l[aA](r[ak]+aF+a[ak]+aB),s.full&&!s.paid&&l[aA](a[ak]+aF+r[ak]+aB),S.set(n,{[e[ao]]:{s:i,r:i.rows[m(i.rows,a)]},[t[ao]]:{s,r:s.rows[m(s.rows,r)]}})}const r=S.get(n)
return[r[e[ao]],r[t[ao]]]})(e,t)
if(r.s.paid||a.s.paid)return null
const i=r.s.full?null:I(r.r,n),s=a.s.full?null:I(a.r,n)
return i||s?{ca:i,cb:s,score:(r.r?.trust||0)+(r.r?.[bz]||0)+(a.r?.trust||0)+(a.r?.[bz]||0)}:null},M=new Set,j=[],C=[],O=new Map
for(const[e,t,n]of p){if(!k.has(t))continue
const r=O.get(e)||[]
for(const e of r){const r=await $(e,t,bz)
r&&C[aA]({a:e,b:t,at:n,info:r,ord:C[ac]})}r[aA](t),O.set(e,r)}C.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of C)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[aA]([e.a,e.b,e.at,e.info.ca,e.info.cb]))
const P=new Set(e.moves[ad](([e])=>e>=1&&e<=r).map(([,e])=>d.get(e)?.[ao])[ad](Boolean)),T=[...k][ad](e=>!M.has(e)&&(!e.guest||P.has(e[ao]))),_=[]
for(let e=0;e<T[ac];e++)for(let t=e+1;t<T[ac];t++){const n=await $(T[e],T[t],"trust")
n&&_[aA]({a:T[e],b:T[t],info:n,ord:_[ac]})}_.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of _)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[aA]([e.a,e.b,"",e.info.ca,e.info.cb]))
return j[ac]&&await i(game,bV,{v:2,id:e.id,moves:y,pairs:j}),j[aO](e=>w(...e))}(game,e,h,p,l):[]
async function w(e){return p.has(e[ao])||p.set(e[ao],e[ao]?await game.files(a7===e.type?aW:an).get(e[ao]):null),p.get(e[ao])}for(const e of d){let t=null,n=o
if(e[a0]&&![e,e[a0]][cl](e=>h.team.get(e[ao])?.[ai]===e[ai]&&h.team.get(e[ao])?.type===e.type)){l[aA](e[ai]+aF+e[a0][ai]+": could not confirm both fighters")
continue}try{t=await w(e),e[a0]&&(n=await w(e[a0]))}catch(e){if(e&&e.code)throw e}if(!t){l[aA]((e[ai]||"someone")+bF)
continue}if(e[a0]&&(!n||v(n,o)||[t,n][aC](e=>a4===e[aj]))){l[aA](e[ai]+aF+e[a0][ai]+": no living partner found")
continue}if(v(t,o)||v(t,n))continue
if(e.only&&t[aj]!==e.only)continue
const a=e[a3]?"f@"+u(e[a3],40):e.once&&u(e.once,60),{rows:i,kept:c,paid:f,full:d}=await N(game,t,n,a)
if(a&&f)continue
if(a&&d){l[aA](t[ak]+aF+n[ak]+aB)
continue}const p=k(e.change),g=i[m(i,n)]
if(e[a0]){for(const e of Object.keys(p))p[e]>0&&(g?.[e]||0)>=3&&delete p[e]
if(!Object.keys(p)[ac])continue}const y=S(i,n,p,{why:u(e.why,100),fight:!!e[a3]},r),b=y&&a&&y.rows[m(y.rows,n)]
b&&(b.once=[...c,a]),y&&(await t[a1]({relationships:y.rows}),s[aA](t[ak]+aF+n[ak]+(y.moved[ac]?cc+y.moved[bZ](bh)+")":"")))}return{done:s,bad:[...new Set(l)],pairs:g}}(game,JSON[bn](e[bg]))
if("scene"!==e.by)throw new Error("Run Meet with scene.")
return async function(game,e,t){const n=Date.now(),s=await game.currentState.get(),o=e[bq]?null:await a(game,b8),l=e[bq]&&s[am][aI](e=>e[ar]),d=e[bq]&&await a(game,b_),h=new Set(d?.turn===game.currentTurn?d.pairs:[]),g=new Set,w=o&&o[aN]?{...s,place:o[aN],time:o[br]}:s,y=bv+c(w),b=new Map,C=new Map,N=[],x=[],O={bonds:[]},P=e=>C.has(e[ab])?C.get(e[ab])[1]:e[aP]||[],T=(e,t)=>C.set(e[ab],[e,t]),_=()=>b.size>=12||Date.now()-n>2e3,E=(w[am]||[])[ad](e=>e&&e[ao]&&[aG,a7][ag](e[ao][af])).map(e=>e[ai]),A=!e[cq]?.[ac]&&!t,F=!e[bq]&&s[am][aI](e=>e[ar])?.[ao],L=F&&await game.files("Character").get(F),{filled:J=[],rows:q}=L?await M(game,L,y,P(L),$(s[am])):{}
J[ac]&&T(L,q)
const z=e.disclose&&await async function(game,e,t,n,r,a,i){const s=(e[am]||[])[ad](e=>e[ao]&&!e.out&&(!e[bE]||"disguised"===e[bE].how)),o=e=>{const t=s[ad](t=>f(t[ai])===f(e))
if(1!==t[ac])throw new Error(e+" must be present, awake and uniquely named for this disclosure.")
return t[0]},l=t.fact.trim(),c=o(t.from)
if(!l||!t.to[ac]||t.to[ac]>10)throw new Error("Give a fact and 1 to 10 listeners.")
const d=t.to.map(o),h=new Set(d.map(e=>e[ao][aa]))
if(h.size!==d[ac]||h.has(c[ao][aa]))throw new Error("Name each listener once. The speaker is separate.")
const g=await game.playerCharacter()
if(c[ar]||g&&c[ao][aa]===g[ab]){const e=(await game.messages()).slice(-1)[0]
if("player"!==e?.role||f(e[aG])!==f(c[ai])||e.turn!==game.currentTurn&&e.turn!==game.currentTurn-1)throw new Error(c[ai]+" is the player's character: record their disclosure in the reply to the player's message that makes it.")}const w=await I(game,e,t.about||c[ai],!0,n)
if(w&&h.has(w[ab]))throw new Error("A listener cannot be told about themselves. Remove that listener. If none remain, omit disclose.")
if(!w)throw new Error("Name the Character, NPC or Ego this fact is about.")
const y=(e=>bv+(e[br]&&Number[bc](e[br].day)?e[br].day:Number((/\bday\s+(\d+)/i[bW](String(e[br]?.[a$]||e[br]||""))||[0,1])[1]))+(e[aN]&&e[aN][ai]?bh+u(String(e[aN][ai])[bA]("#")[0][aw](/:/g,""),30):""))(e),b=150-t.kind[ac]-l[ac],v=Math.min(b-y[bA](",")[0][ac],Math.max(20,b-y[ac])),k=Math.floor(v/3),S=e=>e[ac]<=v?e:e[aM](0,k)+"…"+e[aM](k+1-v),$=S(c[ai])
if(s[aC](e=>e!==c&&S(e[ai])[ah]()===$[ah]()))throw new Error("Two speakers would have the same abbreviated name. Shorten the fact and retry.")
const M=t.kind+" from "+$+bM+l,C=y[aM](0,158-M[ac])+bM+M,N=e=>e.trim()[ah]()[aw](/\.$/,"")[aw](/\bis (planning|aiming|intending|preparing) to\b/g,(e,t)=>({planning:"plans",aiming:"aims",intending:"intends",preparing:"prepares"}[t]+" to")),x=C[aM](0,-l[ac])
for(const t of d){const s=await I(game,e,t[ai],!1,n,t[ao])
if(!s)throw new Error(t[ai]+" needs a Character or NPC sheet to remember this.")
const o=[],c=await j(game,r(s),w),f=c[m(c,w,i[w[ab]])]
if(f?.told?.[aC](e=>e[aD](x)&&N(e[aM](x[ac]))===N(l)))continue
const u=p(c,w,[],{told:[C],former:i[w[ab]]},o)
if(o[ac])throw new Error(t[ai]+bM+o[bZ](bu))
u&&a(s,u)}return{speaker:c[ai],listeners:d.map(e=>e[ai]),about:w[ak],kind:t.kind,fact:l,tell_them:"Play the disclosure now for these listeners."}}(game,s,e.disclose,b,P,T,e[b2]||{}),W=async()=>{for(const[e,t]of C[bd]())await e[a1]({relationships:t})
C.size&&await i(game,"Scene knows",null)}
if(z&&A&&!e.nothing&&!e[bq])return await W(),{disclosure:z,saves:C.size}
const D=async()=>{if(e[bq])return
await i(game,b8,o&&o.next||null)
const t=await a(game,b0)
t&&(!o||o[aN]?.[ai]===t.record?.[aN]?.[ai])&&await i(game,b0,{...t,record:{...t.record,facts:[]},since:Number(game.currentTurn||0)})}
if(A){if(e[bq])throw new Error("Use scene {live: true, bonds: [...]} for a change in this reply.")
return await W(),e.nothing&&await D(),{...z&&{disclosure:z,saves:C.size},written:J[ac]?J:null,not_written:null,next_call:null,run_again:null,tell_them:e.nothing?"Noted: nothing new in that scene. Play the scene.":"Nothing was sent. Use scene {nothing: true}, or give bonds or place_saw."}}for(const t of e[cq]||[]){if(_()){if(e[bq])throw new Error("Send one live bond at a time.")
O[cq][aA](t)
continue}const n="bond "+(t&&t.a||"?")+" & "+(t&&t.b||"?")+bM,r=t?.a?await I(game,w,t.a,!1,b):null,a=t?.b?await I(game,w,t.b,!0,b):null,i=u(t&&t.why,100),o=k(t&&t.change)
if(!r||!a){x[aA](n+((r?t.b:t&&t.a)||"one of them")+" has no Character or NPC file. Here: "+E[bZ](bh)+b3)
continue}if(v(r,a)){x[aA](n+"name two different people.")
continue}if(e[bq]&&![r,a][cl](e=>s[am][aC](t=>(!t.out||/^(down|unconscious|knocked|out cold|asleep|sleep|bound|tied|captur|held|stun|faint|beaten|surrender)/i[a9](String(t.out).trim()))&&"unseen"!==t[bE]?.how&&t[ao]?.[aa]===e[ab]))){x[aA](n+"use two people present in this scene.")
continue}if(!i){x[aA](n+"give why, what happened in a few words.")
continue}if(!Object[bd](o)[aC](e=>e||t[aK])){x[aA](n+'give change, e.g. "trust +1". With no score change, leave the bond out.')
continue}if(e[bq]&&!u(t[bI],160)){x[aA](n+"give the viewpoint owner’s first-person thought.")
continue}const c=e=>l?.[ao]?.[aa]===e[ab]
if(e[bq]&&c(r)){x[aA](n+"record the companion as a. The player supplies their own view.")
continue}const f=!e[bq]||!c(a)&&t.b_current&&null!=t[cr]?null==t[cr]?o:k(t[cr]):{}
if(e[bq]&&[...Object[bd](o),...Object[bd](f)][aC](e=>Math.abs(e)>1)){x[aA](n+"move each score by one point.")
continue}const d="ego"!==a[bo]&&Object.keys(f)[ac]>0,m=r[ab]+">"+a[ab],p=a[ab]+">"+r[ab],$=e[bq]&&h.has(m),M=e[bq]&&d&&h.has(p)
if(e[bq]){if($&&(!d||M)){N[aA](r[ak]+" & "+a[ak]+": already recorded this reply")
continue}if(t[aK]||!$&&g.has(m)||d&&!M&&g.has(p)){x[aA](n+"record one present-day bond change for this pair.")
continue}}const C={why:i,bond:t.bond,status:t[au],established:!0===t[aK]},A=$?null:S(await j(game,P(r),a),a,o,{...C,current:t[bI],former:e[b2]?.[a[ab]]},y),F=d&&!M?S(await j(game,P(a),r),r,f,{...C,current:t.b_current,former:e[b2]?.[r[ab]]},y):null
if(!A&&!F){N[aA](r[ak]+" & "+a[ak]+": already written")
continue}const L=e=>e&&!e.moved[ac]&&e.held[ac]
if((!A||L(A))&&(!F||L(F))){const e=[...new Set([...A?.held||[],...F?.held||[]])]
x[aA](n+e[bZ](bh)+": pick another score, or leave the bond out.")
continue}const J=[],q=(e,t=[...e.moved,...e.held])=>t[ac]?cc+t[bZ](bh)+")":""
if(A){const t=L(A)
t||(T(r,A.rows),e[bq]&&g.add(m)),J[aA](r[ak]+aF+a[ak]+q(A)+(t?aT:""))}if(F){const t=L(F)
t||(T(a,F.rows),e[bq]&&g.add(p)),J[aA](a[ak]+aF+r[ak]+q(F)+(t?aT:""))}N[aA](J[bZ]("; "))}if(N[aA](...J),e[bq]&&x[ac])throw new Error(x[bZ](bL))
await W()
const R=O[cq][ac]
return e[bq]&&g.size&&await i(game,b_,{turn:game.currentTurn,pairs:[...h,...g]}),e[bq]||await((game,e,t)=>r(game,"jobs","Scene",t))(game,0,R?O:null),R||await D(),{done:N,bad:x,more:R,disclosure:z,saves:C.size,...t?{place:w[aN],time:w[br]}:{}}}(game,JSON[bn](e[bg]),e.public_scene)}})

