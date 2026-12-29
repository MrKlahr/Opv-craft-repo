// $craft {"referenceId":"01a250fa-c026-722d-a600-e826a0ff41f8","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="$referenceId",ac="length",ad="includes",af="filter",ag="fileTypeSlug",ah="toLowerCase",ai="name",aj="operationAvailability",ak="$name",al="stringify",am="people",an="Character",ao="file",ap="Valor combat",aq="trackers",ar="status",au="isPlayer",av="replace",aw="Player faction",ax="active",ay="primaryFaction",az="push",aA="Join notices",aB="Promoted",aC="character",aD="some",aE=": the once list is full (8)",aF="entries",aG="startsWith",aH="Open Get updates and take the Canon Calendar page.",aI="find",aJ=" about ",aK="person",aL="established",aM="available",aN="slice",aO="fields",aP="place",aQ="flatMap",aR="label",aS="relationships",aT="Away jobs",aU="Whereabouts & Task",aV=" — not written, pick another score",aW="enemy",aX="NPC",aY="subject",aZ="situation",a$="vital_status",a_="history",a0="partner",a1="update",a2="npc",a3="scheduled",a4="Where now",a5="faction",a6="test",a7="fight",a8="dead",a9="monster",ba="string",bb="roster",bc="Fight ID",bd="marks",be="seen",bf=", ",bg="records",bh="isInteger",bi="values",bj="isArray",bk="member",bl="monsters",bm="request",bn="Party",bo="has seen is full: ",bp=". ",bq="flunky",br="parse",bs="$fileTypeSlug",bt="npc_type",bu="live",bv="time",bw=" ",bx="heard of",bz="New acquaintance",bA="player",bB="Day ",bC="ally",bD="ship-compartment",bE="respect",bF="findIndex",bG="availability",bH="hidden",bI=": no file found",bJ="split",bK="; real name: ",bL="current",bM="factionTies",bN="wounded",bO=": ",bP="accepted",bQ="outcome",bR="Fight return",bS=" · ",bT="fighters",bU="requires",bV=".",bW="party",bX="ready",bY="Reserves",bZ="neutralized",b$="join",b_="count",b0="Split Party",b1="Shared foes",b2="exec",b3=" and ",b4="resolution_notes",b5="kinds",b6="respect +1",b7="Live bonds",b8="Scene cast",b9="indexOf",cc="former",cd="requires_people",cf="here",cg="permanent",ch="instead",ci="missing",cj="preferred",ck="GM only. ",cl="Away isle",cm="Last hour",cn="Scene end",co="$slug",cp=" (",cq="resolved",cr="side",cs="ship",ct="captured",cu="deployed",cv="Progress",cw=" and won",cx="trust +1",cy="trim",cz="every",cA="isSafeInteger",cB="world_changes",cC="#dc2626",cD="Trouble",cE="bonds",cF="b_change"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const r=await t(game,!1),a=r&&r[e]&&r[e][n]
return null==a?null:JSON[br](JSON[al](a))}
async function r(game,e,n,r){const a=await t(game,!0),i={...a&&a[e]||{}}
if(null==r||""===r){if(!(n in i))return
delete i[n]}else i[n]=r
await a[a1]({[e]:i})}const a=(game,e)=>n(game,bd,e),i=(game,e,t)=>r(game,bd,e,t),s=e=>bg===e.kind&&"Vessel"===e[aR],o=e=>e[aq][aI](e=>"On Ship"===e[ai]),l=e=>e?.[aO]?.[aI](s)?.[aF]||[],c=e=>{const t=e&&e[bv]
return t&&Number[bh](t.day)?t.day:Number((/\bday\s+(\d+)/i[b2](String(t&&(t[aR]||t)||""))||[0,1])[1])},f=e=>String(e??"")[ah]().normalize("NFD")[av](/[\u0300-\u036f]/g,"")[av](/['’"]/g,"")[av](/[^\p{L}\p{M}\p{N}]+/gu,bw)[cy](),u=(e,t)=>{const n=String(e??"")[av](/\s+/g,bw)[cy]()
return n[ac]>t?n[aN](0,t-1).trimEnd()+"…":n},d=e=>String(e??"")[ah]()[av](/ \(heard of\)$/,"")[av](/[^\p{L}\p{M}\p{N}]+/gu,"-")[av](/^-|-$/g,"")
function h(e,t){if(!e||!t)return!1
const n=t[ab]||t[aa],r=t[co]||t.slug,a=t[bs]||t[ag]
if(ba==typeof e){const a=e[bJ]("#")[0]
return a===r||a===n||a===t.$id}const i=e[aa]||e[ab]
return n&&i?n===i:e===t||!!r&&(e.slug||e[co])===r&&(!e[ag]||!a||e[ag]===a)}function m(e,t,n){let r=e[bF](e=>e&&h(e[aK],t))
if(r<0&&(r=e[bF](e=>function(e,t){return!(!e||!t)&&(e[aK]?h(e[aK],t):!!e[ai]&&d(e[ai])===d(ba==typeof t?t:t[ak]||t[ai]))}(e,t))),r<0&&n){const t=e[af](e=>e&&!e[aK]&&d(e[ai])===d(n))
1===t[ac]&&(r=e[b9](t[0]))}return r}function p(e,t,n,r,a){const i=(e||[])[aN](),s=r||{},o=e=>{a&&a[az](e)},l=m(i,t,s[cc]),c=!!(t[ab]||t[aa]||t.slug||t[co]),f=l<0?{...c?{person:t}:{},status:s.heard?bx:ax,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[l]},h=e=>String(e)[ah]()
let p=l<0&&(s.heard||s.met||!c)?1:0
l>=0&&!f[aK]&&c&&(f[aK]=t,p++)
const g=l>=0&&bx===f[ar]&&!s.heard&&(s.met||(n||[])[ac])
g&&(f[ar]=ax,p++)
const w=(l<0||g&&!(f[a_]||[])[ac])&&/^(Day \d+), ([^:]+): (.*)$/[b2](String((n||[])[0]||""))
w&&(f[a_]=[u(w[1]+bO+(/^met them\.?$/[a6](w[3])?"met at "+w[2]+bV:w[3][av](/\.$/,"")+cp+w[2]+")."),160)])
const y=String(f.knows_as||""),b=y[bJ](bK)[0]||s[ai]||"",v=s.real?b&&d(b)!==d(s.real)?u(b,50)+bK+u(s.real,50):u(s.real,50):y||u(s[ai]||"",50)
v&&v!==y&&(f.knows_as=v,p++)
const k=(f.has_seen||[])[aN](),S=(f.told||[])[aN](),I=(n||[])[aN]()
for(const e of s[be]||[]){const t=u(e,60)
if(t&&!k[aD](e=>h(e)===h(t))){if(k[ac]>=16){const e=k[bF](e=>/^move: /[a6](e))
if(e<0&&/^move: /[a6](t)){o(bo+t+" not kept")
continue}o(bo+k.splice(e<0?0:e,1)[0]+" dropped")}k[az](t),p++}}for(const e of s.told||[]){const t=u(e,160)
t&&!S[aD](e=>h(e)===h(t))&&(S[ac]>=8?o("told holds 8 lasting facts, the most: fact not saved"):(S[az](t),p++))}let $=(f.learned||[])[aN](),M=(f.older||[])[aN]()
for(const e of I){const t=u(e,160)
if(t&&!$.concat(M,S)[aD](e=>h(e)===h(t))){for($[az](t),p++;$[ac]>8;)M[az]($.shift())
for(;M[ac]>60;){let e=M[bF]((e,t)=>t+1<M[ac]&&e[ac]+M[t+1][ac]+3<=300)
e<0&&(e=0),M.splice(e,2,u(M[e]+" | "+M[e+1],300))}}}return p?(f[ai]=t[ak]||t[ai]||f[ai]||s[ai],k[ac]&&(f.has_seen=k),S[ac]&&(f.told=S),$[ac]&&(f.learned=$),M[ac]&&(f.older=M),l<0?i[az](f):i[l]=f,i):null}const g=["trust","affection","respect","fear","obligation"],w=["active","strained","hostile","distant","ended"],y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=e=>"fear"===e||"obligation"===e?0:-5,v=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
function k(e){const t={}
if(e&&"object"==typeof e){for(const n of g)null!=e[n]&&Number.isFinite(Number(e[n]))&&(t[n]=Math.round(Number(e[n])))
return t}const n=String(e||"")[ah]()
for(const e of g){const r=new RegExp(e+"\\s*[:=]?\\s*(?:to\\s*)?([+-]?\\s*\\d+|up|down)")[b2](n)||new RegExp("([+-]\\s*\\d+)\\s*(?:to\\s*)?"+e)[b2](n)
r&&(t[e]="up"===r[1]?1:"down"===r[1]?-1:Number(r[1][av](/\s/g,"")))}return t}async function S(game,e,t,n,r,a){const i=f(t)+(n?"|e":"")
if(r.has(i))return r.get(i)
const s=(e[am]||[])[aI](e=>e&&e[ao]&&f(e[ai])===f(t)),o=a?.[ag]||s?.[ao]?.[ag]
let l=null
for(const e of a2===o?[aX]:aC===o?[an]:n?[an,aX,"Ego"]:[an,aX]){try{l=await game.files(e).get(a||(s&&o?s[ao]:t))}catch(e){l=null}if(l)break}return r.set(i,l),l}function I(e,t,n,r,a){const i=(e||[])[aN](),s=m(i,t,r[cc]),o=s<0?{person:t,status:ax,history:[]}:{...i[s],history:(i[s][a_]||[])[aN]()}
o[aK]||(o[aK]=t),bx===o[ar]&&(o[ar]=ax),o[ai]=t[ak]
const l=s<0||!o.bond&&g[cz](e=>!o[e])&&!o[bL],c=r[aL]?r.why:a+bO+r.why,f=o[a_][aD](e=>e===c||String(e).endsWith("; "+c))
if(f&&!r[a7]&&(!r[aL]||!g[aD](e=>void 0!==n[e]&&y(n[e],b(e),5)!==(o[e]||0))))return null
const d=[],h=[]
for(const e of g){const t=o[e]||0,a=void 0===n[e]?t:r[aL]?y(n[e],b(e),5):l?y(n[e],Math.max(-2,b(e)),2):y(t+y(n[e],-1,1),b(e),5)
a!==t?d[az](e+bw+t+"->"+a):n[e]&&!r[aL]&&(n[e]>0?t>=5:t<=b(e))&&h[az](e+" already "+t),o[e]=a}r.bond?o.bond=u(r.bond,80):o.bond||(o.bond=bz),o[ar]=w[ad](r[ar])?r[ar]:o[ar]||ax
const p=u(r[bL],160)
return p&&(o[bL]=p),o[a_]=f?o[a_]:function(e,t){let n=[...e||[],t]
for(;n[ac]>3;){const e=n[0]+"; "+n[1]
n=[e[ac]>600?e[aN](0,599).trimEnd()+"…":e,...n[aN](2)]}return n}(o[a_],c),s<0?i[az](o):i[s]=o,{rows:i,moved:d,held:h}}const $=e=>new Map(e[af](e=>e[ao]?.[aa]).map(e=>[e[ao][aa],e[ai]]))
async function M(game,e,t,n,r){const a=[],i=[]
let s=1
for(const o of n){const n=o?.[aK]&&!o[ai]&&i[ac]<4&&o[aK][aa],l=n&&(r?.get(n)||s-- >0&&(await game.files({npc:aX,ego:"Ego"}[o[aK][ag]]||an).get(o[aK]))?.$name)
if(!l){a[az](o)
continue}const c={...o,name:l,bond:o.bond||bz,status:w[ad](o[ar])?o[ar]:ax,history:o[a_]?.[ac]?o[a_]:[t+": Met "+l+bV]}
for(const e of g)c[e]=Number.isFinite(c[e])?c[e]:0
a[az](c),i[az](e[ak]+"'s row about "+l+" filled")}return{rows:a,filled:i}}async function j(game,e,t){if(!t[ab]||e[aD](e=>h(e[aK],t)))return e
const n=e[af](e=>e[aK]?.[aa]&&e[aK].slug===t[co]&&e[aK][ag]===t[bs])
if(1!==n[ac])return e
const r=n[0],{referenceId:a,fileTypeSlug:i}=r[aK]
return await game.files(a2===i?aX:"ego"===i?"Ego":an).get({referenceId:a,fileTypeSlug:i})?e:e.map(e=>e===r?{...e,person:t}:e)}const N=e=>[aC,a2][ad](e[ao]?.[ag])
function C(e,t){const n=e.ref,r=n?.[aa]||n?.[ao]?.[aa]||n?.[ao]
return r?r===t[ao]?.[aa]:n?.[ai]?.[ah]()===t[ai][ah]()}async function x(game,e,t,n){const r=await j(game,e[aS]||[],t),a=r[m(r,t)]?.once||[],i=n?.[aG]("f@")?a[af](e=>!e[aG]("f@")):a
return{rows:r,kept:i,paid:a[ad](n),full:i[ac]>=8}}function P(e){let t=2166136261
for(const n of String(e||"")[av](/\s+/g,bw)[cy]())t=Math.imul(t^n.codePointAt(0),16777619)
return(t>>>0).toString(36)}async function O(game,e){const t=(e,t)=>({tell_them:e,next_call:null,run_again:null,...t}),n=e=>t(e+" No affiliation changed."),r=await game.currentState.get(),s=Number[cA](r[bv]?.day)?r[bv].day:Number((/\bday\s+(\d+)/i[b2](String(r[bv]?.[aR]||r[bv]||""))||[0,0])[1]),o=e.auto||s
if(!o||r[aq][aD](e=>ap===e[ai]))return n("Check recruitment after the fight and once the day is known.")
const l=await game.files("Lore").get("Canon Calendar"),c=e=>new RegExp("```"+e+"\\s*([\\s\\S]*?)```")[b2](l?.content||"")?.[1]
let f,d
try{f=JSON[br](c("state")),d=Object[bi](JSON[br](c("json"))).flat()[af](e=>e[1]<=o)[ac]-1}catch{return n(aH)}const h=f?.recruitments
if(!Array[bj](h)||4!==h[ac]||h[aD](e=>!Array[bj](e)||6!==e[ac]||ba!=typeof e[0]||!e[0][cy]()))return n(aH)
const m=e.event[cy](),p=h[aI](e=>e[0]===m)
if(!p||d<0)return n("Use the exact recruitment event on the current Canon Calendar.")
const g=await game.files("World Event").get(m)
if(!g||g[ak]!==m)return n("The recruitment event is missing.")
if(![a3,ax][ad](g[ar]))return n(m+" is already "+g[ar]+bV)
const w=g[cB]?.[0],y=g[cd]?.[0],b=(e,t)=>e&&t&&(e[aa]?e[aa]===(t[ab]||t[aa]):e.slug?e.slug===(t[co]||t.slug):e[ai]&&e[ai][ah]()===t[ak]?.[ah]())
if((y?.slug||null)!==p[4]||g[aY]?.slug!==p[2]||g.factions?.[0]?.slug!==p[3]||1!==g[cB]?.[ac]||"joins_faction"!==w.change||!w.primary||!b(w[aC],g[aY])||!b(w[a5],g.factions[0])||!g.causes?.[ac]||g.world_changes_applied)return n("Check the recruitment event and its participants before deciding.")
const[v,k]=await game.files("Character").getMany([g[aY],...y?[y]:[]]),S=await game.files("Faction").get(w[a5])
if(!b(g[aY],v)||!b(w[a5],S)||y&&!b(y,k))return n("Check the missing participant or faction.")
const I=p[5]&&await game.files("Faction").get(p[5])
if(p[5]&&I?.[co]!==p[5])return n("Check the previous faction.")
const $=await a(game,a4)||{},M=r[aq][aI](e=>bn===e[ai])?.[aO]||[],j=[v,k][af](Boolean),N=j.map(e=>{const t=r[am][aI](t=>b(t[ao]?.[aa]?t[ao]:t,e)),n=t?.[au]||M[aD](t=>aw!==t[aR]&&t[aF]?.[aD](t=>b(t.ref,e))),a=$.at?.[e[ab]],i=$[a8]?.[e[ak]]?a8:t?.out?"out":e[a$]&&"alive"!==e[a$]?e[a$]:e[aj]||aM
return{name:e[ak],id:e[ab],player:!!t?.[au],party:!!n,here:!!t,availability:i,at:t?r[aP]?.[ai]||"present":a?.[0],recorded:a,faction:e[ay]?.slug,situation:u(e[aZ],200),history:P(JSON[al]([e.notes,e[aZ],e[aS]?.[af](e=>j[aD](t=>b(e[aK],t)))]))}}),C=S[bb]||[],x=v[bM]||[],O=C[aD](e=>b(e[bk],v)),T=x[aD](e=>b(e,S)),_=b(v[ay],S),E=I?.[bb]||[],L=E[aD](e=>b(e[bk],v)),A=M[aD](e=>aw===e[aR]&&e[aF]?.[aD](e=>b(e.ref,S))),F=g.causes[aN](0,5).map(e=>u(e.condition,200)+cp+e[ar]+")"),J={event:m,day:s,requires:F,party:N,faction:S[ak],enrolled:O,tied:T,primary:_},q=P(JSON[al]([J,g.causes,A,L,S[ar],k&&S.boss,v[bM]])),W=k?.[ak]||S[ak],[z,D]=N,R=N[aD](e=>aM!==e[bG])||S[ar]&&ax!==S[ar]||g.causes[aD](e=>"intact"!==e[ar])?"A participant or a required condition is unavailable.":!k||b(k[ay],S)&&b(S.boss,k)?_||!v[ay]||b(v[ay],I)?z[bA]&&!_?"Let the player choose first. Record their chosen primary faction before confirming their own membership.":!z[bW]||_||A||D?.[bA]?"":"Respect the player's existing crew and choice.":"Check the recruit's current commitment.":"The captain no longer represents that crew.",V=!_&&D&&(D[bW]&&!D[cf]&&!z[bW]||z[cf]!==D[cf]||!z[cf]&&z.at&&D.at&&z.at!==D.at&&![z.at,D.at][aD](e=>"crew"===e||e[aG]("with ")))&&"The live records put the travelers apart. Establish their meeting first."
if(e.auto&&!_){const t=r[aq][af](e=>/^(Split Party|Guests aboard)$/[a6](e[ai]))[aQ](e=>e[aO]||[])[aQ](e=>e[aF]||[]),n=M[aI](e=>aw===e[aR])?.[aF]?.[0]?.ref,a=n&&!A?await game.files("Faction").get(n[aa]||n[ao]?.[aa]||n[ai]):null,i=e=>t[aD](t=>b(t.ref,j[e]))||a?.[bb]?.[aD](t=>b(t[bk],j[e])),s=z[bW]&&!z[bA]&&!e.no&&(A||D?.[bA]),o=!s&&j[aI](e=>{const t=$.states?.[e[ab]]?.[0]||f.base?.[e[ab]]?.[0]
return t&&P(e[aZ]||"")!==t}),l=!e.changed&&!R&&!V&&!o&&(!k||D?.[cf]&&!D[bA])&&z[cf]&&!z[bA]&&!z[bW]&&!i(0)&&!i(1)&&!e.no,c=!e.changed&&!R&&s||l&&e.told,u=!c&&N[aI]((e,n)=>e[bW]||e[cf]||t[aD](e=>b(e.ref,j[n]))||a?.[bb]?.[aD](e=>b(e[bk],j[n]))),d=N[aI](e=>aM!==e[bG]),h=u?u[ai]+" is with the player":d?d[ai]+" is "+d[bG]:e.changed||R&&"the records speak against it"||(o?"play changed where "+o[ak]+" stands":"")
if(c&&(e.near=1),h)return{why:h,would:l,bar:R||V,reviewed:q,who:v[ak],target:k?.[ak]||S[ak]}}e.auto&&Object.assign(e,{reviewed:q,met:!0,accepted:!0,outcome:_?v[ak]+" belongs to the "+S[ak]+bV:k?v[ak]+" met "+k[ak]+" and joined the "+S[ak]+bV:"The "+S[ak]+" accepted "+v[ak]+bV})
const B=e=>t(e+" Keep this choice open unless both sides agreed or it is permanently impossible.",{review:{...J,reviewed:q},next_call:"For a final decision, run World Update with recruit "+JSON[al]({event:m,reviewed:q})+". Inside recruit choose one option. For a confirmed join, add met true, accepted true and outcome describing the meeting and agreement. For permanent refusal or impossibility, add only permanent true and instead explaining why. Name "+v[ak]+b3+W+" in either account. Otherwise stop."})
if(!1===e[bP]&&!e[cg]){const e=await a(game,aA)||{}
return(e[m]||={}).no=1,await i(game,aA,e),t(v[ak]+" has not joined. The choice stays open.")}if(e.reviewed!==q)return B("Check the meeting, freedom to choose and both decisions, including any offscreen encounter.")
const G=e=>bw+e[ah]()[av](/[^\p{L}\p{M}\p{N}]+/gu,bw)[cy]()+bw,U=k?"":W[av](/s$/,""),K=e=>e[ah]()[ad](v[ak][ah]())&&(e[ah]()[ad](W[ah]())||!!U&&G(e)[ad](G(U))),H=e=>B("The "+e+" must name "+v[ak]+b3+W+bV)
if(e[cg]&&K(u(e[ch],400))&&!e[bP]&&!e.met&&!e[bQ]&&!_)return await g[a1]({status:"diverged",resolution_notes:(g[b4]||"")+"\nDay "+o+bp+u(e[ch],400)}),t("Recorded the alternative to "+m+bV,{diverged:m})
if(e[cg]&&e[ch]&&!e[bP]&&!e.met&&!e[bQ]&&!_)return H("text in instead")
const Z=u(e[bQ],400)
if(e[ch]||!e.met||!e[bP])return B("No confirmed meeting and mutual acceptance on record.")
if(!e.auto&&!K(Z))return H(bQ)
if(!e.auto&&(R||V))return n(R||V)
const Q={}
if(!_){Q[ay]=w[a5]
const t=v[ab],n=$.states?.[t]||[f.base?.[t]?.[0]||"",-1],r=n[0],a=v[aZ]||"",i=bB+o+bp+Z,s=P(a)===r?i:i+bw+a
!(e.auto&&n[1]>d)&&s[ac]<=500&&s[cy]()[bJ](/\s+/)[ac]<=50&&!a[ad](Z)&&(Q[aZ]=s),P(a)!==r?n[0]="played":Q[aZ]&&(n[0]=P(Q[aZ])),n[2]||=f.base?.[t]?.[2]||aM,n[3]=S[co],($.states||={})[t]=n,($.joinDay||={})[t]=o,L&&await I[a1]({roster:E[af](e=>!b(e[bk],v))})}const X=_?x:x[af](e=>!b(e,I));(!T||X[ac]<x[ac])&&(Q[bM]=T?X:[...X,w[a5]]),w.rank&&!v.rank_held&&(Q.rank_held=e.auto&&$.owed?.[v[ab]]||w.rank),Object.keys(Q)[ac]&&await v[a1](Q),O||await S[a1]({roster:[...C,{member:g[aY]}]}),_||(!k||z[bW]||z.recorded?.[1]>d||(($.at||={})[v[ab]]=["crew",d]),await i(game,a4,$))
const Y=_?s:o
return await g[a1]({status:cq,last_fired_day:Y,world_changes_applied:!0,resolution_notes:(g[b4]||"")+"\nDay "+Y+bp+Z}),t("Recorded "+v[ak]+" with "+S[ak]+" on Day "+Y+bV,{joined:m,news:!_&&!e.near&&Z,go:e.near&&A&&!z[bW]&&v[ak]})}const T=e=>Number[cA](e)&&e>=0
function _(e){const t=e?.[aR]??e,n=ba==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b2](t)
if(!n)return null
let r=+n[2]
if(n[4]?!r||r>12:r>23)return null
n[4]&&(r=r%12+("pm"===n[4][ah]()?12:0))
const a=60*(24*+n[1]+r)+ +n[3]
return T(a)?a:null}async function E(game,e,t){const n=await a(game,"Cleared Flunkies")
return n?.[aP]===(e=>e[aP]?.[ao]?.[aa]||e[aP]?.[ai]||JSON[al](e.travel||null))(e)&&n[a7]===(e=>e?.[aO][aI](e=>bc===e[aR])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const L=e=>String(e||"")[cy]()[av](/ +\d+$/,""),A=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][ad](e),F=e=>((e[aq]||[])[aI](e=>bn===e[ai])?.[aO]||[])[af](e=>bg===e.kind&&aw!==e[aR])[aQ](e=>e[aF]||[]).map(e=>String(e.ref?.[ai]||"")[ah]())[af](Boolean),J=(e,t,n=t[ao]?.[ai])=>[t[ai],n][aD](t=>t&&e[ad](String(t)[ah]())),q=e=>new Set(F(e)),W=(e,t)=>e[au]||bC===e[cr]||aW!==e[cr]&&(t.has(z(e[ai]))||t.has(z(e[ao]?.[ai]))),z=e=>String(e||"")[ah](),D=e=>z(L(e)),R=(e,t)=>[e.seat,...e.locations||[]][aD](e=>"location"===e?.[ag]&&e[aa]===t),V=(e,t)=>t?.[a5]?.[aa]===e[ab]&&[e.flagship,...e.ships||[]][aD](e=>e?.[aa]===t[ab]),B=e=>e&&Number[bh](e.capacity)?y(e.capacity,0,24):24,G=(e,t)=>{const n=t?.jobs?.[bR],r=e[aP]?.[ao]?.[aa]
return r&&n?.at===r&&!n.c?n.back:r},U=e=>a9===(e[ao]||e.of)?.[ag]&&(e[ao]||e.of)[aa],K=(e,t,n)=>!e[au]&&aW===e[cr]&&!n?.[e[ai]]&&t[ad](U(e)),H=e=>ax===e[ar]
function Z(e,t,n){const r=e=>null!=n&&null==_(e)?function(e){const t=e%1440,n=Math.floor(t/60)
return bB+Math.floor(e/1440)+bf+(n%12||12)+":"+String(t%60).padStart(2,"0")+bw+(n<12?"am":"pm")}(n):e,a=e[bN][af](e=>null==n||n-(_(e[bv])??n)<1440).map(e=>({...e,time:r(e[bv])})),i=Math.min(e[bX]+e[bN][ac]-a[ac],Math.max(0,t-e[ci][ac]-a[ac]))
return{...e,ready:i,wounded:a,missing:e[ci].map(r)}}async function Q(game,e,t,n,r){const a=G(e,t)
if(!a)return
const i=e[aP][ao],s=t?.[bd]?.[bY]||{}
let o
if(bD===i[ag]){const e=await game.files("Ship Compartment").get(i)
if(!e?.[cs])return
if(o=await game.files("Ship").get(e[cs]),!o||o[ab]!==e[cs][aa])return}else cs!==i[ag]&&a===i[aa]||(o=await game.files("Ship").get(a))
const l=o?.[ab]||a
if(!n){const i=r[af](e=>{return e.of&&(t=e[ai],/\bpirates$/i[a6](L(t)))
var t}),c=Object[bi](s)[af](e=>e.site===l),f=c[af](n=>e[am][aD](e=>K(e,n[b5],t[bd]?.[aB]))||r[aD](e=>n.names[ad](z(e.of||e[ai]))||n[b5][ad](e.of))),u=o?.[a5]||1===f[ac]&&f[0].owner||1===i[ac]&&L(i[0][ai])||1===c[ac]&&c[0].owner
n=u?await game.files("Faction").get(u):await async function(game,e,t,n,r){const a=e[am][af](e=>aW===e[cr]&&!e.out&&U(e)&&!t?.[bd]?.[aB]?.[e[ai]]&&r[aD](t=>z(t[ai])===z(e[ai])))
if(!a[ac])return
const i=n===e[aP][ao][aa]?e[aP][ai]:t.jobs[bR][ai],s=await game.files("Lore").get("Script Data - Factions"),o=[]
for(const e of String(s?.content||"")[bJ]("\n")){const t=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[b2](e)
t&&t[3][bJ](bf)[aD](e=>e[aG](i+cp)&&e.endsWith(")"))&&o[az](t[2])}if(1!==o[ac])return
const l=await game.files("Faction").get(o[0])
return l&&R(l,n)&&l[bl]?.[aD](e=>a[aD](t=>U(t)===e[aa]))?l:void 0}(game,e,t,a,r)}if(!n?.[bl]?.[ac]||(o?!V(n,o):!R(n,l)))return
const c=n[ab]+"|"+l,f=n[bl].map(e=>e[aa])[af](e=>e&&!A(e))
if(!f[ac])return
const u=B(o)
return{key:c,faction:n,r:Z(s[c]||{owner:n[ab],site:l,ship:!!o,ready:u,wounded:[],lost:0,missing:[]},u,_(e[bv])),kinds:f,enabled:H(n)&&(!o||0!==o.hull)}}async function X(game,e,n,r,a,i){const{key:s,r:o,kinds:l,enabled:c}=r,f=n?.[bd]||{},u={key:s,at:e[aP][ao][aa],home:G(e,n),enabled:c,before:a[af](e=>e.out).map(e=>e[ai])},d=n||await t(game,!0)
return await d[a1]({marks:{...f,Muster:u,Reserves:{...f[bY],[s]:{...o,kinds:l,names:i}}}}),u}async function Y(game,e,t,n,r){const a=e[aq][aI](e=>ap===e[ai]),i=e[am].concat(await E(game,e,a))[af](e=>K(e,r[b5],t[aB])&&!n.before[ad](e[ai]))[ac]
return{used:i,free:n.enabled?Math.max(0,r[bX]-i):0}}async function ee(game,e,t){if(!t?.[aa])return!1
const n=e=>[a8,ct,bZ,"defected"][ad](e)
if(e[bb]?.[aD](e=>e[bk]?.[aa]===t[aa]&&n(e[ar])))return!0
const r=await game.files(a2===t[ag]?aX:an).get(t)
return n(r?.[aj])||a8===r?.[a$]}let te={}
const ne=e=>{const t=(e=>String(e??"")[ah]().normalize("NFD")[av](/[\u0300-\u036f'’"]/g,"")[av](/[^\p{L}\p{M}\p{N}]+/gu,"-")[av](/^-|-$/g,""))(e)
return te[t]||t},re={2:1,5:1,10:3,20:5},ae=e=>e<=3?2:e<=7?5:e<=14?10:20
function ie(e,t){const n=e=>String(e||"")[ah]().match(/[\p{L}\p{M}\p{N}]+/gu)||[],r=n(e),a=n(t),[i,s]=r[ac]<a[ac]?[r,a]:[a,r]
return i[ac]>0&&i[cz](e=>s[aD](t=>((e,t)=>e===t||e[ac]>=4&&t[ac]>=4&&(t[aG](e)||e[aG](t)))(e,t)))}const se=[[20,/\b(hunt|hunting|expedition|voyage|another (?:town|island|village))\b/],[10,/\b(search|searching|look for|looking for|find|finding|track|tracking|trade|trading|sell|selling|bargain|bargaining|infiltrat\w*|sneak\w*|spy|spying|steal\w*|rescu\w*|train|training|repair\w*|build(?:ing)? (?:a|an|the|up)|investigat\w*)\b/],[2,/\b(buy|buying|shop|shopping|fetch|fetching|deliver\w*|carry|carrying|message|errand|bring|bringing|collect\w*|cook|cooking)\b/],[5,/\b(guard\w*|watch\w*|scout\w*|ask|asking|heal\w*(?! from)|treat\w*|patrol\w*|lookout|protect\w*|working|studying|research\w*|follow\w*|shadow\w*)\b/]],oe=/\b(captive|captured|prisoner|imprisoned|jail\w*|custody|cell|tied|held|chained|locked|kidnapped|caught|arrest\w*|unconscious|wounded|injured|hurt|cornered|dead)\b/,le=/\b(captur\w*|captiv\w*|prison\w*|chain\w*|hostages?|cage\w*|cells?|brig|dungeon|taken|trapped|shackle\w*|abducted|restrained|bound(?! for)|gagged|surrounded|detain\w*|\w*cuff(s|ed)|enslav\w*|slaves?|execut\w*|confined)\b/
function ce(e,t,n,r){const a=f(e),i=a+bw+f(t),s=e=>{const t=a.search(e)
return t<0?1e9:t},[o,l]=se.map(([e,t])=>[e,s(t)]).reduce((e,t)=>t[1]<e[1]?t:e)
if(s(oe)<l)return 0
if(r)return r
const c=n[aD](e=>e&&i[ad](e))||/\b(the|our|on|crew s|crews) (ship|deck)\b/[a6](i)
return 1e9===l||c&&/\b(guard\w*|watch\w*|mind\w*|stay\w*|wait\w*|keep\w*|rest\w*)\b/[a6](a)?0:o}const fe=e=>{const t=f(e)
return/\b(sneak\w*|spy|spying|infiltrat\w*|shadow\w*|tail\w*|follow\w*|steal\w*)\b/[a6](t)?"stealth":/\b(ask|asking|talk\w*|trade|trading|sell|selling|bargain\w*|rumou?rs?|message|buy|buying|persuad\w*)\b/[a6](t)?"empathy":/\b(carry|carrying|build\w*|haul\w*|climb\w*|hunt|hunting|train|training|rescu\w*|chas\w*)\b/[a6](t)?"athletic":/\b(repair\w*|research\w*|study\w*|read\w*|heal\w*|treat\w*|chart\w*|investigat\w*)\b/[a6](t)?"knowledge":"observation"}
export default defineScript({visibility:"gm",description:"Run Meet with scene instead. Internal to Meet, Fight and World Update. Saves relationship and recruitment changes. Takes no input from the GM.",input:{by:{type:"string"},request:{type:"string"},public_scene:{type:"boolean",optional:true}},async run(e,{game}){if("f5x"===e.by)return async function(e,a){if("f5x"!==e.by)return async function(game,e="Run Fight."){throw new Error((await t(game))?.[a7]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(a.game)
const i=a.game,s=i.currentState,o=[0,0,0],l=new Map,game={currentState:{get:()=>s.get(),turnOrder:()=>s.turnOrder(),update:(...e)=>(o[0]++,s[a1](...e))},files:e=>{const t=i.files(e)
return{get:async(n,r)=>{const a=!r&&n&&e+"|"+(n[aa]||n.slug||n[ai]||n),i=a&&l.get(a)
if(i)return i
o[1]++
const s=await t.get(n,r)
return a&&s&&l.set(a,s),s},getMany:(e,...n)=>(o[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=l.get("pc")||(o[1]++,await i.playerCharacter())
return e&&l.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},c=await(async(e,a)=>{const i=JSON[br](e[bm])
return i.zone?async function(game,{zone:e,clear:t},n){const r={signal:e}
let a
try{a=JSON[br](e)}catch{return r}if(!a?.at||!a[a7]||a.zone&&!Array[bj](a.zone)||t&&!a.zone?.[ac])return r
const i=a.spots
let s
if(!t){if(!Array[bj](i)||!i[ac]||i[ac]>2||i[aD](e=>!/^([A-Z]+)[1-9]\d*$/[a6](e))||new Set(i).size!==i[ac])return r
const e=await game.currentState.get(),t=await game.currentState.turnOrder(),n=e[aq][aI](e=>ap===e[ai])
if(e[aP]?.[ao]?.[aa]!==a.at||!e.map?.grid||e.map.isParentMap||n?.[aO][aI](e=>bc===e[aR])?.text!==a[a7]||t?.tracker!==n[ai])return r
if(s=a.due-t.round,!Number[bh](s)||s<1)return r}try{const e=await game.files("Location").get(a.at)
if(e?.[ab]!==a.at)return r
n[1]++
const o=await e.map()
if(!o?.ownMap)return r
const l=o.areas||[],c=l[af](e=>!e[ao]&&!e.exit&&!e.image&&!e.locked&&cC===e.color&&a.zone?.[aD](t=>t.id===e.id&&t[ai]===e[ai]&&t.square===e.center?.square))
if(t)return c[ac]&&await e.updateMap({areas:Object.fromEntries(c.map(e=>[e.id,null]))}),r
if(!o.grid)return r
const f=e=>e+bS+s+(1===s?" round":" rounds"),u={},d=[]
for(const e of i){const t=c[aI](t=>t.center.square===e),n=f(e)
t?t[ai]!==n&&(u[t.id]={name:n}):l[aD](e=>e[ai]===n)||d[az]({kind:"area",name:n,squares:[e],color:cC})}if(!d[ac]&&!Object.keys(u)[ac])return r
const h=(await e.updateMap({...d[ac]&&{add:d},...Object.keys(u)[ac]&&{areas:u}})).areas[af](e=>c[aD](t=>t.id===e.id)||!l[aD](t=>t.id===e.id)).map(e=>({id:e.id,name:e[ai],square:e.center.square}))
return{signal:JSON[al]({...a,zone:h})}}catch(e){if(!["LOCKED","NOT_OWN_MAP","REFERENCE_NOT_FOUND","SCHEMA_VALIDATION"][ad](e.code))throw e
return r}}(a.game,i,a.spent):i.ff?async function(game,e){const t=await game.currentState.get(),a=t[aq][aI](e=>ap===e[ai])?.[aO][aI](e=>bc===e[aR])?.text
if(!a)return{card:"",said:"",turned:0}
const i=await n(game,a7,"ff"),s=i?.id===a?i:{id:a,n:{}},o={...s.n},l={...s.p},c=[...s.t||[]],f=[]
for(const[t,n,r]of e.r||[])/hit$/i[a6](n)?f[az]([t,e.ff]):r&&(l[r]=[t,e.ff])
const u=await game.playerCharacter()
for(const[e,t]of Object[aF](l))u?.scene_state?.card_marks?.[ad]("roll:"+e)&&(f[az](t),delete l[e])
const d=[],h=[],p=F(t),g=await n(game,bd,aB)||{},w=e=>!e[ao]&&!g[e[ai]]&&(e.of?.[aa]||e.of?.[ai])
for(const[e,n]of f){const r=t[am][aI](t=>t[ai]===e),a=r&&w(r),i=a||e,s=o[i]||[]
if(!r||s[ad](n))continue
o[i]=[...s,n]
const l=o[i][ac]<2?[]:t[am][af](e=>(a?w(e)===a&&bC===e[cr]:e===r)&&!e.out&&aW!==e[cr])
if(!l[ac])continue
const f=r[ao]||g[e]?.id,b=f&&await game.files(aC===r[ao]?.[ag]?an:aX).get(f),v=b?.[aS]||[],k=y(Math.trunc(v[m(v,u)]?.trust||0),-5,5),S=l.map(e=>e[ai])[b$](bf),I=1===l[ac],{total:$}=await game.roll("1d10"+(k<0?k:"+"+k),{reason:S+": loyalty + trust "+k,kind:"chance"}),M=$>=6
if(d[az](S+": loyalty "+($-k)+" + trust "+k+" = "+$+bp+S+(M?I?" stays.":" stay.":I?" turns on you.":" turn on you.")),M)continue
await game.currentState.update({people:Object.fromEntries(l.map(e=>[e[ai],{side:aW}]))}),h[az](S+(I?" has turned: an enemy now.":" have turned: enemies now."))
const j=I&&p[aI](e=>J([e],l[0]))||""
c[az]({names:l.map(e=>e[ai]),row:j,say:I?S+" turned on you in the fight. "+(j?"If "+S+" leaves the party, run Challenge Shift. If "+S+" stays, set ":"If "+S+" stays with you, set ")+S+"'s side back to ally.":S+" turned on you in the fight. If they stay with you, set each side back to ally."})}await r(game,a7,"ff",{id:a,n:o,p:l,t:c})
const b=d.map(e=>bw+e)[b$]("")
return{card:b,said:b+h.map(e=>bw+e)[b$](""),turned:h[ac]}}(a.game,i):async function(game,{encounter:e,cast:n,join:r,call:a}){const i=await game.currentState.get(),s=await t(game)
if(a)return async function(game,e,t,{owner:n,site:r,kind:a}){const i=await game.files("Faction").get(n)
if(i?.[ab]!==n||!H(i)||G(e,t)!==r||!R(i,r))return{}
const s=await Q(game,e,t,i,[])
if(!s?.enabled||s.r[cs]||s.r.site!==r||s.r.owner!==n)return{}
const o=t?.[bd]||{},l=o.Muster
if(l&&(l.key!==s.key||!l.enabled||l.at!==e[aP]?.[ao]?.[aa]||l.home!==r))return{}
const{kinds:c,r:f}=s,u=e[am][af](e=>K(e,c,o[aB])),{free:d}=await Y(game,e,o,l||{enabled:!0,before:u[af](e=>e.out).map(e=>e[ai])},{...f,kinds:c})
if(!d||a&&!c[ad](a))return{}
const h=(await game.files("Monster").getMany(a?[a]:c[aN](0,6))).filter(Boolean).find(e=>bq===e[bt]&&!e.members?.[ac]&&e.home?.[aD](e=>e[aa]===r))
return!h||a&&h[ab]!==a||f[bN][aD](e=>e.id===h[ab]&&D(e.token)===z(h[ak]+" patrol"))?{}:(a&&!l&&await X(game,e,t,s,u,f.names||[z(h[ak])]),{id:h[ab],name:h[ak],free:d})}(game,i,s,a)
if(r)return async function(game,e,t,{id:n,name:r,count:a}){const i=t?.[bd]||{}
let s=i.Muster,o=i[bY]?.[s?.key]
const l=e[am][aI](e=>z(e[ai])===z(r))
if(l&&(bC===l[cr]||l[au]||l[ao]&&a9!==l[ao][ag]||i[aB]?.[l[ai]]))return{}
const c=e[aq][aI](e=>ap===e[ai])
if(A(n)){const t=e[am].concat(await E(game,e,c)),r=Math.max(0,3-t[af](e=>U(e)===n)[ac])
return!a&&l?{}:{limit:Math.min(a||1,r)}}if(!o||s.at!==e[aP]?.[ao]?.[aa]){const a=await Q(game,e,t,null,[{name:r,of:n}])
if(!a?.[b5][ad](n))return{}
o={...a.r,kinds:a[b5]}
const l=e[am][af](e=>K(e,o[b5],i[aB]))
s=await X(game,e,t,a,l,o.names||[])}if(!o[b5][ad](n))return{}
const{used:f,free:u}=await Y(game,e,i,s,o),d=u+(!a&&f<=o[bX]&&l&&!l.out&&!c[aO][aI](e=>"order"===e.kind)?.[aF][aD](e=>z(e[ai])===z(r))?1:0)
return d<(a||1)?{limit:d}:{}}(game,i,s,r)
const o=e?.[a5]&&await game.files("Faction").get(e[a5]),l=await Q(game,i,s,o,e?.generic?[...n,{of:e.generic}]:n)
let c=e?await async function(game,e,{faction:t,generic:n,count:r,level:a,entry:i,close:s},o,l,c,f){const u=new Map
let d,h=[]
const m=new Set((e[am]||[])[af](e=>!e.out).map(e=>z(e[ai]))),p=o[af](e=>!m.has(z(e[ai]))),g=p[aD](e=>e.of)?await game.files("Monster").getMany(p.map(e=>e.of||e[ai])):[],w=(e,t)=>{const n=g[p[b9](e)]
return n?n[ab]===t[ab]:!e.of&&D(e[ai])===D(t[ak])},y=(e,t)=>w(e,t)&&(e[b_]>1||bq===t[bt]&&D(e[ai])===D(t[ak]))
if(t){if(!l)throw new Error("No Faction called "+t+". Check its name or slug and run Fight again.")
for(const e of l[bb]||[])e[bk]?.[aa]&&u.set(e[bk][aa],e[ar])
const n=l.boss?.[aa]
n&&!u.has(n)&&u.set(n,null)
const i=(await game.files("Monster").getMany(l[bl]||[])).filter(Boolean)
h=i
const s=i[af](e=>!A(e[ab])),o=s[af](e=>bq===e[bt]),m=o[ac]||r>1?o:s,g=c&&o[aI](t=>e[am][aD](e=>!e.out&&!e[bH]&&K(e,[t[ab]],f?.[aB])))
d=g||i[aI](e=>p[aD](t=>y(t,e)))||m[aI](e=>e[ab]===c?.r[cj])||c&&o[0]||m.sort((e,t)=>Math.abs(e.level-a)-Math.abs(t.level-a)||e.level-t.level)[0]}else d=await game.files("Monster").get(n)
const b=q(e),v=(e[am]||[])[af](e=>!e.out&&!e[bH]&&!W(e,b)),k=new Set(o.map(e=>z(e[ai]))),S=v[af](e=>u.has(e[ao]?.[aa])&&!k.has(z(e[ai]))),I=[]
for(const e of[an,aX]){const t=S[af](t=>z(e)===t[ao][ag])
if(!t[ac])continue
const n=await game.files(e).getMany(t.map(e=>e[ao]))
t.forEach((t,r)=>{const a=n[r],i=u.get(t[ao][aa])
!a||i&&![aM,cu][ad](i)||(aX!==e||a[a9])&&(a[aj]&&![aM,cu][ad](a[aj])||I[az]({name:t[ai]}))})}const $=[...o,...I]
if(!d){if(t&&!r&&(I[ac]||v[aD](e=>k.has(z(e[ai]))&&u.has(e[ao]?.[aa])))&&$[ac]<=12)return{fighters:$}
throw new Error(t?t+" has no linked "+(r>1?"Flunky":"Monster")+" for this encounter. Name its opponents in fighters or add the faction's Monster link.":"The generic Monster "+n+" is missing.")}const M=d[ak],j=c&&v[aI](e=>K(e,[d[ab]],f?.[aB])),N=v[af](e=>{return aW===e[cr]&&D(e[ai])===D(j?.[ai]||M)&&(!c||!f?.[aB]?.[e[ai]])&&(t=e.of,n=d,!!t&&(t[aa]?t[aa]===n[ab]:z(t[ai])===z(n[ak]))||e[ao]?.[aa]===d[ab])
var t,n}),C=N[aI](e=>z(e[ai])===z(M))||N[0],x=new Set(N.map(e=>z(e[ai]))),P=p[aI](e=>w(e,d)&&D(e[ai])===D(M))||(!C||c)&&p[aI](e=>y(e,d)),O=P?p[af](e=>w(e,d)&&D(e[ai])===D(P[ai])):[],T=$[af](e=>x.has(z(e[ai]))||O[ad](e)),_=$[af](e=>!T[ad](e))
let E=C?.[ai]||P?.[ai]||M
const L=new Set([...e[am]||[],..._].map(e=>D(e[ai])))
for(let e=1;!C&&L.has(D(E));e++)E="Squad "+e+bw+M
if(_[ac]>=12)throw new Error("This encounter needs one more Fighters row. Keep at most 11 other entries before adding the troop.")
const F=[O[ac],...T.map(e=>e[b_]||1)],J=bq===d[bt]?Math.max(r||(O[aD](e=>e[b_])?1:d.default_count)||1,N[ac],...F):Math.max(P&&r||1,...F),R={name:E,of:M,count:J}
return{fighters:[..._,R],roster:h,group:R,bring:!C}}(game,i,e,n,o,l,s?.[bd]):{fighters:n}
const f=await async function(game,e,t){const n=new Map,r=new Map
for(const a of t[bT]){const t=e[am][aI](e=>z(e[ai])===z(a[ai]))
if(t?.[ao]&&a9!==t[ao][ag])continue
const i=U(t||{}),s=a.of&&z(t?.of?.[ai])!==z(a.of)||!i&&!t?await game.files("Monster").get(a.of||a[ai]):null,o=s?.[ab]||i
if(i&&s&&i!==o)throw new Error("Check the troop file for "+a[ai]+" before initiative.")
if(n.set(a,o),!A(o))continue
const l=r.get(o)||0
if(l+(a[b_]||1)>3)throw new Error((s?.[ak]||t.of?.[ai]||t[ao]?.[ai])+" has three people. Run Fight with at most three or ask for ordinary faction troops.")
r.set(o,l+(a[b_]||1))}return n}(game,i,c)
l&&(c=await async function(game,e,t,n,r,a){const{r:i,kinds:s,faction:o,enabled:l}=n,c=t?.[bd]||{},f=e[am],u=f[af](e=>K(e,s,c[aB])),d=u[af](e=>!e.out),h=r[bb]?.[ac]?r[bb]:(await game.files("Monster").getMany(o[bl])).filter(Boolean)
r[bb]=h
const m=h.map(e=>z(e[ak])),p=e=>f[aI](t=>z(t[ai])===z(e)),g=[],w=[],y=[]
let b=l?Math.max(0,i[bX]-d[ac]):0
for(const t of r[bT]){const n=p(t[ai])
if(n&&(n.out||W(n,q(e))||c[aB]?.[n[ai]]||n[ao]&&a9!==n[ao][ag])){g[az](t)
continue}const o=a.get(t)
if(!s[ad](o)){g[az](t)
continue}const l=d[af](e=>U(e)===o&&D(e[ai])===D(t[ai]))[ac],f=t[b_]||1,u=Math.min(f,l+b)
b-=Math.max(0,u-l),u<f&&y[az](u+" of "+f+bw+t[ai]+" ready here."),u&&(t[b_]&&(t[b_]=u),t!==r.group&&i[cj]||(i[cj]=o),w[az](t[ai]),g[az](t))}if(!w[ac]&&!y[ac])return r
if(d[ac]>i[bX])throw new Error("Only "+i[bX]+" troops ready here. Set "+d[aN](i[bX]).map(e=>e[ai])[b$](bf)+" to neutral, then play the scene or run Fight with the standing opponents.")
if(!g[aD](t=>{const n=p(t[ai])
return!n||!n.out&&!W(n,q(e))}))throw new Error("No ready troops here. Play the scene or run Fight with the standing opponents.")
return await X(game,e,t,n,u,m),{...r,fighters:g,roster:h,local:w,free:b,notes:y}}(game,i,s,l,c,f))
const u=c[bT][b9](c.group)
return{fighters:c[bT],group:u,bring:u>=0&&!!c.bring,notes:c.notes||[],local:c.local||[],free:c.free||0,roster:(c[bb]||[]).map(e=>({id:e[ab],level:e.level,npc_type:e[bt]}))}}(a.game,i)})(e,{...a,game,spent:o})
return!c||"object"!=typeof c||Array[bj](c)?c:{...c,spent:o}}(e,{game})
if("joins"===e.by)return async function(game,e){const t=await game.currentState.get(),n=Number((/\bday\s+(\d+)/i[b2](String(t[bv]?.[aR]||t[bv]||""))||[0,0])[1])||t[bv]?.day
if(!n||t[aq][aD](e=>ap===e[ai]))return{}
const r=await a(game,aA)||{},s=JSON[al](r),o=game.currentTurn
let l
try{l=JSON[br](/```state\s*([\s\S]*?)```/[b2]((await game.files("Lore").get("Canon Calendar")).content)[1]).recruitments}catch{return{}}if(!Array[bj](l)||4!==l[ac]||l[aD](e=>!Array[bj](e)||ba!=typeof e[0]))return{}
const c=await game.files("World Event").getMany(l.map(e=>e[0])),u=c.map((e,t)=>({e,name:l[t][0],due:l[t][1]}))[af](({e})=>e&&[a3,ax][ad](e[ar]))
if(!u[ac])return c[cz](Boolean)&&await i(game,aA,{done:!0}),{}
const d=e=>e&&t[am][aI](t=>t[ao]?.[aa]?t[ao][aa]===e[aa]:f(t[ao]?.slug||t[ai])===f(e.slug))
for(const t of u)t[be]=r[t[ai]]||={},t.key=d(t.e[aY])&&!d(t.e[aY])[au]?cf+(d(t.e[cd]?.[0])?"+":""):"",t.met=e&&t.key&&(t[be].key||"")[ac]<t.key[ac]
const h=await game.files("World Event").getMany(u.map(e=>e.e[bU]?.[0])[af](Boolean)),m=(await a(game,a4))?.hat,p=e=>m&&!e.met&&[a3,ax][ad](h[aI](t=>t?.[ab]===e.e[bU]?.[0]?.[aa])?.[ar]),g=e&&!(r.next>o),w=u[af](e=>e.due<=n),y=g&&w[af](e=>e[be].q&&!p(e)&&!(e[be].n?.[0]===n&&e[be].n[1]>1)).sort((e,t)=>(e[be].asked||0)-(t[be].asked||0))[0],b=u[af](e=>e.met||!p(e)&&e.due<=n&&(e===y||!e[be].q||o-e[be].at>11)).sort((e,t)=>!!t.met-!!e.met||(t===y)-(e===y)||(e[be].at||0)-(t[be].at||0)||e.due-t.due)
let v=null,k=0
for(const e of b){const t=e.e[bU]?.[0]&&h[aI](t=>t?.[ab]===e.e[bU][0][aa]),a=t&&[a3,ax][ad](t[ar])
if(a&&!e.met&&n<e.due+3)continue
if(++k>2)break
e[be].at=o
const l=await O(game,{event:e[ai],auto:Math.min(e.due,n),no:e[be].no,told:n>e.due&&e[be].told&&e[be].told<n,changed:e.due>n?"its day has not come":t?cq!==t[ar]?t[ak]+(a?" is still open":" went another way"):"":"check what came before it"})
if(l.joined)return JSON[al](r)!==s&&await i(game,aA,r),l.go?{text:ck+l.go+" is of the crew now. When they travel with the player, run Challenge Shift with go: "+JSON[al]([l.go])+bV}:{text:l.news&&n-e.due<4?"GM only. Away from the player: "+l.news+" Tell it only as news they could hear.":null}
e[be].q=l.why?1:0,l.why?v||e[be].n?.[0]===n&&e[be].n[1]>1||!e.met&&(!g||y&&e!==y&&e[be].asked)||(v={o:e,r:l}):console.log("joins: "+e[ai]+bO+l.tell_them)}const S=u[af](e=>e.due>n).map(e=>e.due)
if(r.idle={from:n,day:Math.min(1e6,...S),turn:w[ac]?o+(v?4:6):1e9,who:u[af](e=>"here+"!==e[be].key&&!e.key&&!d(e.e[aY])?.[au])[aQ](e=>[e.e[aY][aa],f(e.e[aY].slug)])},v){const e=v.o[be].n||[]
v.o[be].n=[n,e[0]===n?e[1]+1:1],v.o[be].asked=o,v.r.would&&(v.o[be].told||=n),v.o.key&&(v.o[be].key=v.o.key),r.next=o+4}if(JSON[al](r)!==s&&await i(game,aA,r),!v)return{}
const{o:I,r:$}=v,M=e=>"World Update with recruit "+JSON[al]({event:I[ai],reviewed:$.reviewed,...e})
return{text:ck+I[ai]+" needs your ruling: "+$.why+bp+($.bar?$.bar+bw:"If both agreed in play, run "+M({met:!0,accepted:!0,outcome:"..."})+bp)+"If it can never happen, run "+M({permanent:!0,instead:"..."})+". Replace ... with one sentence that names "+$.who+b3+$.target+bp+($.would?"If they said no or want to wait, run "+M({accepted:!1})+". If you do nothing, "+$.who+" joins on a later day, as in canon.":"Else leave it open.")}}(game,"ask"===e[bm])
if("away"===e.by)return async function(game,e){const n=/^\{/[a6](e)?JSON[br](e):null,r=n||e[aG]("--")?2:"-"===e[0]?1:0,a=n?"":e[av](/^-+/,""),s=await game.currentState.get(),u=s[aq][aI](e=>b0===e[ai]),d=(e,t)=>(e?.[aO]||[])[af](e=>bg===e.kind&&(!t||e[aR]!==t))[aQ](e=>e[aF]||[]),h=await t(game,!1),m=h?.[bd]||{},p=await async function(game,e,t,n,r,a){const s=(e=>{const t=_(e)
if(null!=t)return t
const n=String(e?.[aR]??e??"")[ah](),r=c({time:e})
if(!Number[bh](e?.day)&&!/\bday\s+\d+/[a6](n))return null
const a=/\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm|a\.m|p\.m)/[b2](n)||/\b([01]?\d|2[0-3]):([0-5]\d)\b/[b2](n)
return 1440*r+(a?60*(a[3]?a[1]%12+("p"===a[3][0]?12:0):+a[1])+ +(a[2]||0):60*(/midnight/[a6](n)?0:/dawn|sunrise/[a6](n)?6:/morning/[a6](n)?9:/afternoon/[a6](n)?15:/evening|dusk|sunset/[a6](n)?19:/\bnight/[a6](n)?22:12))})(e[bv]),u=(t?.[aO]||[])[aQ](e=>e[aF]||[])[af](e=>e.ref?.[ai])
if(!u[ac]&&n[aT]&&await i(game,aT,null),null==s||!u[ac]||e[aq][aD](e=>ap===e[ai]))return{text:null}
const d=n[aT]||{},h={},m=l(o(e)).map(e=>f(e.ref?.[ai])),p=(e,t)=>e[aO]?.[aI](e=>e[aR]===t)
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b2](String(e&&e.content||""))
return te=t?JSON[br](t[1]):{},te}(game)
const g=new Set(Object[bi](te)),w=e=>{const t=ne(e)
return g.has(t)?t:null},y=e[aP]?.[ai]||"",b=!!n["Voyage underway"],v=n[cl],k=b?"":!(e=>[cs,bD][ad](e[aP]?.[ao]?.[ag]))(e)&&w(y)||("-"===v?"":v||w(n["Known place"])||"");(b||k)&&(b?"-":k)!==v&&await i(game,cl,b?"-":k)
const S=e=>"@"===e.w||!b&&(e.w||"")===k,I=Number(game.currentTurn||0),$=[],M=[],j=[],N=[]
for(const t of u){const n=String(p(t,aU)?.text||""),a=n[b9](bS),i=t.ref[ai],o=t.ref[aa]||t.ref[ao]?.[aa]||i
if(/^with the party/i[a6](n))continue
const l=a<0?n:n[aN](0,a),c=a<0?"":n[aN](a+3),u=["Reason","Until","Plans"][aD](e=>p(t,e)),g=p(t,cv)
let y=g?.value||0,b=p(t,cD)?.value||0,v=String(p(t,cm)?.text||"")[bJ](bS)[0],C=d[o]&&{...d[o]}
const x=l[bJ](",")[0],P=m[aD](e=>e&&f(l)[aG](e))?"@":w(x)||w(l)||(/\b(island|isle|islet|cay|atoll|archipelago)\s*$|^(island|isle) of\b/i[a6](x)?ne(x):k||C?.w||""),[O,T,_]=r[i]||[],E=u?0:O>0?ce(c,l,m,ae(O)):null,L=_&&C&&C.g===I&&!y&&!b&&(C.p||C.x)&&C.p<(2===C.h?2:20===C.h?4:3)&&ie(C.t,c)
L&&(y=C.p,b=C.x,v=C.l,N[az]({e:t,p:C.p,x:C.x,max:2===C.h?2:20===C.h?4:3,l:C.l&&(C.l+bS+c)[aN](0,160)})),!C||_&&!L||C.t!==c&&!ie(C.t,c)?C={t:c,w:P,h:E??(u?0:ce(c,l,m)),s,e:0,n:s,z:s,l:v,p:y,x:b,...C?.a&&{a:1},...C?.c&&{c:1},...C?.m&&{m:C.m},...(T||!_&&(C?.b||C?.x>=3))&&{b:1},f:1}:(C.t=c,i in r&&(C.w=P),null!=E&&E!==C.h&&(C.h||(C.s=C.n=s,C.f=1),C.h=E)),_&&(C.c=1),!C.w&&k&&(C.w=k),s<C.z&&(C.s+=s-C.z,C.n+=s-C.z),C.z=s,h[o]=C
const A=60*C.h/(2===C.h?2:4),F=g?.max||(2===C.h?2:20===C.h?4:3)
C.f&&(C.n=C.s+A,delete C.f)
const J=e[am][aI](e=>{return e[ao]?.[aa]?e[ao][aa]===o:(t=e[ai],n=i,f(t)===f(n))
var t,n})
if(J&&aW!==J[cr]&&!J.out&&!J[bH]&&!J[au]){i in r&&(delete C.a,delete C.m,delete C.i)
const e=f(n)
C.a&&$[az]({e:t,name:i,j:C,here:J[ai],held:!C.c||u||C.b||b>=3||C.i>=3||oe[a6](e)||le[a6](e)||J.details?.hp<=0})
continue}if(C.a=1,delete C.i,!C.h)continue
if(v!==C.l||y!==C.p||b!==C.x){C.e+=Math.max(0,b-C.x)*re[C.h]*60
do{C.n+=A}while(C.n<=s)
delete C.q,delete C.k,delete C.y,C.l=v,C.p=y,C.x=b}if(b>=3)continue
if(y>=F&&delete C.b,C.k>=2&&C.v!==I){do{C.n+=A}while(C.n<=s)
delete C.q,delete C.k}const q=C.s+60*C.h+C.e
y<F&&C.n<=s&&(C.b||C.n<=q)?M[az]({e:t,name:i,j:C,at:l,task:c,goal:F}):!C.b&&s>=q&&s>=(C.u||0)&&(!C.o||S(C))&&j[az]({e:t,name:i,j:C,at:l,task:c,how:y>=F?"It succeeded.":b>y?"It went badly.":"It is partly done."})}const C=async(e,t)=>{const n={character:an,npc:aX}[e.e.ref[ag]||e.e.ref[ao]?.[ag]],r=n&&await game.files(n).get(e.e.ref[aa]||e.e.ref[ao]?.[aa]||e[ai])
return r&&([a8,ct,bZ][ad](r[aj])||a8===r[a$])?(e.j.h=0,!1):!(t&&r?.hp<=0)},x=e[am][aI](e=>e[au])?.[ai]||"the player's character"
let P=null,O=null,T=!1
const E=[],L=12-(e[aq][aI](e=>bn===e[ai])?.[aO]||[])[af](e=>"Members"===e[aR])[aQ](e=>e[aF]||[])[ac]
if(a<2)for(const e of $)!e.held&&E[ac]<L&&await C(e,!0)&&(e.j.i=(e.j.i||0)+1,e.j.g=I,E[az](e[cf]))
$.sort((e,t)=>E[ad](e[cf])-E[ad](t[cf])),M.sort((e,t)=>e.j.n-t.j.n)
const A=1===a&&[...$[af](({j:e})=>!(e.m?.[0]===y&&e.m[1]>=2)),...M,...j][0]?.j,F=A&&(A.v===I?4:A.y?.[0]===I?A.y[1]:(A.y?.[1]||0)+1)
if(A&&(A.y=[I,F]),F>3&&(a=0),!a)for(const e of Object[bi](h))delete e.y
if(!a)for(const{name:e,j:t,here:n}of $)if(!P){const r=t.m?.[0]===y?t.m[1]:0
if(r>=2)continue
t.m=[y,r+1],T=E[ad](n),P=e+" is here again but still listed as away. If they travel with "+x+" now, run Challenge Shift with go ["+JSON[al](e)+"]."}if(!a)for(const e of M)if(!P&&await C(e)){const{j:t,name:n,task:r,goal:a}=e
t.q="D"+Math.floor(t.n/1440)+"-"+Math.floor(t.n%1440/60),t.v!==I&&(t.k=(t.k||0)+1),t.v=I,O="Challenge Shift with away: "+JSON[al](n)+", task: "+JSON[al](r)+", hour_id: "+JSON[al](t.q)+', check: "'+fe(r)+'", difficulty: 5, goal: '+a,P="Roll for "+n+", away on a job: "+(F?"run "+O+bV:"follow next_call.")}if(!a)for(const e of j)if(!P&&await C(e)){const{j:t,name:n,task:r,at:a,how:i}=e
S(t)?(t.v!==I&&(t.r=(t.r||0)+1),t.v=I,P=n+" comes back from the job: "+r+bp+i+" Add "+n+" to the scene. Then run Challenge Shift with go ["+JSON[al](n)+"].",t.r>=3&&(t.u=s+720,t.r=0)):(t.o=1,P="Word comes from "+n+", who waits at "+a+". Tell it in one line. The job: "+r+bp+i)}const{name:J,...q}=t
N[ac]&&await game.currentState.update({trackers:{"Split Party":{...q,fields:t[aO].map(e=>bg!==e.kind?e:{...e,entries:e[aF].map(e=>{const t=N[aI](t=>t.e===e)
return t?{...e,fields:e[aO].map(e=>cv===e[aR]?{...e,value:t.p,min:0,max:t.max,display:"number"}:cD===e[aR]?{...e,value:t.x,min:0,max:3,display:"number"}:cm===e[aR]?{...e,text:t.l||""}:e)}:e})})}}})
const W=Object.keys(h)[ac]?h:null
return JSON[al](W)!==JSON[al](n[aT]||null)&&await i(game,aT,W),{text:P,call:O,...E[ac]&&{join:E,ask:T}}}(game,s,u,m,n||{},r)
if(!a)return p
const g=s[am].map(e=>f(e[ai])),w=s[am][aI](e=>e[au])?.[ai],y=Object.keys(m[a4]?.[a8]||{}).map(f),b=d(u)[af](e=>!e[aO]?.[aD](e=>aU===e[aR]&&/^with the party/i[a6](e.text||""))).concat("c"===a&&s[am][aD](e=>!e[au])?d(s[aq][aI](e=>bn===e[ai]),aw):[]),v=[...new Set(b.map(e=>e.ref?.[ai])[af](e=>e&&e!==w&&!g[ad](f(e))&&!y[ad](f(e))))]
return{...p,...v[ac]&&{away:"Away ("+v[b$](bf)+"): let news of them reach the scene."}}}(game,e[bm])
if("reserves"===e.by)return async function(game,e){const n=await t(game),r=n?.jobs?.["World update"]
if(!r||r.key!==e||r.recruited)throw new Error("Run World Update with the accepted update key.")
const a=await game.currentState.get(),i=_(a[bv]),s=n[bd]
if(null==i)return{done:!0,rows:[]}
const c=await game.playerCharacter(),f=a[aq][aI](e=>bn===e[ai])?.[aO][aI](e=>aw===e[aR])?.[aF]?.[0]?.ref,u=l(o(a)),d=[],m=s[bY],p=Object.keys(m)[af](e=>m[e][ci][ac]||m[e][bN][ac])[af](e=>!r.lastPost||e>r.lastPost).sort()
for(const e of p[aN](0,4)){const t=Z(m[e],24,i),r={id:e,r:t}
d[az](r)
const a=_(t[ci][0])
if(null==a||i-a<4320||null!=t.hiredAt&&i-t.hiredAt<4320)continue
const o=await game.files("Faction").get(t.owner)
if(!o||o[ab]!==t.owner||!H(o)||!o[bl]?.[aD](e=>t[b5][ad](e[aa]))||h(f,o)||z(f?.[ai])===z(o[ak])||!c||h(c[ay],o)||h(o.boss,c)||o[bb]?.[aD](e=>h(e[bk],c)))continue
let l,p=t.site
if(t[cs]){if(l=await game.files("Ship").get(t.site),l?.[ab]!==t.site||!V(o,l)||0===l.hull||h(l.captain,c))continue
const e=n.jobs?.["Sail voyage"]
if(e?.vesselId===t.site||e?.[cs]===l[ak]||s["Leaves port"]?.[cs]===l[ak]||s["Pending berth"]?.vesselId===t.site||u[aD](e=>h(e.ref,l)||e.ref?.[ai]===l[ak]))continue
const r=s["Other ships"]?.[t.site]
if(r&&(r.vesselId!==t.site||!T(r.arrived)||r.arrived>i))continue
p=r?r.berth:(await l.relations()).inside?.[ab]}if(!p||!R(o,p)||t[bX]+t[bN][ac]>=B(l))continue
const g=await game.files("Location").get(p)
g?.[ab]!==p||["Sea","Ship","Battle Map"][ad](g.type)||await ee(game,o,l?.captain||o.boss)||o.treasury_closed&&l?.captain?.[aa]!==o.boss?.[aa]&&await ee(game,o,o.boss)||(r.hire=l?.[ak]||g[ak])}return{done:p[ac]<=4,rows:d,now:i}}(game,e[bm])
if("recruit"===e.by)return O(game,JSON[br](e[bm]))
if(a7===e.by)return async function(game,e){const t=await game.currentState.get(),n=t[am][aI](e=>e[au]),r=bB+c(t),s=[],o=n&&n[ao]?await game.files("Character").get(n[ao]):null,l=[]
if(!o)return{done:s,bad:["the player's character has no file"]}
const f=await M(game,o,r,o[aS]||[],new Map([...$(t[am]),...(e[cE]||[]).map(e=>[e[ao],e[ai]])]))
f.filled[ac]&&(await o[a1]({relationships:f.rows}),s[az](...f.filled))
const d=(e[cE]||[])[aN](0,4),h=(e.team||d[aD](e=>e[a0]))&&await async function(game,e,t){const n=e[aq][aI](e=>ap===e[ai])?.[aO]||[],r=n[aI](e=>"order"===e.kind),i=new Map,s=new Set,o=e[am][aI](e=>e[au])
if(!t||t!==n[aI](e=>bc===e[aR])?.text||!r)return{team:i,gone:!0}
const l=new Set(r[aF].map(e=>e[ai])),c=(e[aq][aI](e=>b0===e[ai])?.[aO]||[])[aQ](e=>e[aF]||[])[af](e=>!e[aO]?.[aD](e=>aU===e[aR]&&/^with the party/i[a6](e.text||""))),f=(e[aq][aI](e=>"Guests aboard"===e[ai])?.[aO]||[])[aQ](e=>e[aF]||[]),u=e[am][aD](e=>e.of&&bC===e[cr])&&await a(game,aB),d=e[aP]?.[ao]?.[aa]||e[aP]?.[ai]||JSON[al](e.travel||null),h=new Set
for(const t of e[am]){if(t[au]||!l.has(t[ai]))continue
if(aW===t[cr]){h.add(t[ai])
continue}if(bC!==t[cr]||/^(dead|died|slain|fled)\b/i[a6](t.out||"")||t[bH])continue
const e=!t[ao]&&t.of&&u?.[t[ai]]
if(e?.at&&e.at!==d)continue
const n=t[ao]?t[ao][aa]:e?.id,r=t[ao]?t[ao][ag]:a2
if(!n||n===o?.[ao]?.[aa]||![aC,a2][ad](r))continue
const a=t[ao]?t:{name:t[ai],file:{referenceId:n}}
if(c[aD](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]})))continue
if(s.has(n)){i.delete(n)
continue}s.add(n)
const m=f[aD](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]}))
i.set(n,{file:n,type:r,name:t[ai],...m&&{guest:1}})}return{team:i,enemies:h,round:r.round}}(game,t,e.id),p=new Map,g=e.team?await async function(game,e,{team:t,enemies:n,round:r,gone:s},o,l){const c=(t,n)=>{const r=new Set
return e.moves[aQ](([e,a,i])=>{const s=t.get(a),o=e+"|"+i
return!s||["support","charge","reload"][ad](i)||e<1||!n(e,i)||r.has(o+"|"+s[ao])?[]:(r.add(o+"|"+s[ao]),[[o,s,i]])})},f=e=>e[af](([t,n])=>e[aD](e=>e[0]===t&&e[1]!==n))
if(s){const t=[...new Set(f(c(new Map(e.team.map(e=>[e[ai],e])),()=>!0)).map(e=>e[1][ai]))]
return t[ac]&&l[az](t[b$](bf)+": respect for sharing an opponent not checked (the Valor combat tracker no longer shows this fight), their next shared win earns it"),[]}if(t.size<2)return[]
const d=new Map(e.team[af](e=>t.get(e[ao])?.[ai]===e[ai]).map(e=>[e[ai],t.get(e[ao])])),h=c(d,(e,t)=>e<=r&&n.has(t))
if(!h[ac])return[]
const p=f(h),g="f@"+u(e.id,40),w=(t,n,r,a,i)=>[[t,n,a],[n,t,i]][af](([,,e])=>!!e).map(([t,n,a])=>({file:t[ao],type:t.type,name:t[ai],partner:{file:n[ao],type:n.type,name:n[ai]},fight:e.id,change:a,why:r?"fought "+r+" alongside "+n[ai]+cw:"fought side by side with "+n[ai]+cw})),y=P(JSON[al](e.moves)),b=await a(game,b1)
if(2===b?.v&&b?.id===e.id&&b.moves===y)return b.pairs[aQ](e=>w(...e))
const v=[...d[bi]()]
for(const e of[aC,a2]){const t=v[af](t=>t.type===e&&!o.has(t[ao]))
t[ac]&&(await game.files(a2===e?aX:an).getMany(t.map(t=>({referenceId:t[ao],fileTypeSlug:e})))).forEach((e,n)=>o.set(t[n][ao],e||null))}const k=new Set(v[af](e=>{const t=o.get(e[ao])
return t||l[az](e[ai]+bI),t&&a8!==t[aj]})),S=(e,t)=>{if(e&&("hostile"===e[ar]||"ended"===e[ar]))return null
const n=e?.[bE]||0,r=e?.trust||0
return bE===t?n<3?b6:r<3?cx:null:r<3?cx:n<3?b6:null},I=new Map,$=async(e,t,n)=>{const[r,a]=await(async(e,t)=>{const n=[e[ao],t[ao]].sort()[b$]("|")
if(!I.has(n)){const r=o.get(e[ao]),a=o.get(t[ao]),i=await x(game,r,a,g),s=await x(game,a,r,g)
i.full&&!i.paid&&l[az](r[ak]+aJ+a[ak]+aE),s.full&&!s.paid&&l[az](a[ak]+aJ+r[ak]+aE),I.set(n,{[e[ao]]:{s:i,r:i.rows[m(i.rows,a)]},[t[ao]]:{s,r:s.rows[m(s.rows,r)]}})}const r=I.get(n)
return[r[e[ao]],r[t[ao]]]})(e,t)
if(r.s.paid||a.s.paid)return null
const i=r.s.full?null:S(r.r,n),s=a.s.full?null:S(a.r,n)
return i||s?{ca:i,cb:s,score:(r.r?.trust||0)+(r.r?.[bE]||0)+(a.r?.trust||0)+(a.r?.[bE]||0)}:null},M=new Set,j=[],N=[],C=new Map
for(const[e,t,n]of p){if(!k.has(t))continue
const r=C.get(e)||[]
for(const e of r){const r=await $(e,t,bE)
r&&N[az]({a:e,b:t,at:n,info:r,ord:N[ac]})}r[az](t),C.set(e,r)}N.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of N)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[az]([e.a,e.b,e.at,e.info.ca,e.info.cb]))
const O=new Set(e.moves[af](([e])=>e>=1&&e<=r).map(([,e])=>d.get(e)?.[ao])[af](Boolean)),T=[...k][af](e=>!M.has(e)&&(!e.guest||O.has(e[ao]))),_=[]
for(let e=0;e<T[ac];e++)for(let t=e+1;t<T[ac];t++){const n=await $(T[e],T[t],"trust")
n&&_[az]({a:T[e],b:T[t],info:n,ord:_[ac]})}_.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of _)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[az]([e.a,e.b,"",e.info.ca,e.info.cb]))
return j[ac]&&await i(game,b1,{v:2,id:e.id,moves:y,pairs:j}),j[aQ](e=>w(...e))}(game,e,h,p,l):[]
async function w(e){return p.has(e[ao])||p.set(e[ao],e[ao]?await game.files(a2===e.type?aX:an).get(e[ao]):null),p.get(e[ao])}for(const e of d){let t=null,n=o
if(e[a0]&&![e,e[a0]][cz](e=>h.team.get(e[ao])?.[ai]===e[ai]&&h.team.get(e[ao])?.type===e.type)){l[az](e[ai]+aJ+e[a0][ai]+": could not confirm both fighters")
continue}try{t=await w(e),e[a0]&&(n=await w(e[a0]))}catch(e){if(e&&e.code)throw e}if(!t){l[az]((e[ai]||"someone")+bI)
continue}if(e[a0]&&(!n||v(n,o)||[t,n][aD](e=>a8===e[aj]))){l[az](e[ai]+aJ+e[a0][ai]+": no living partner found")
continue}if(v(t,o)||v(t,n))continue
if(e.only&&t[aj]!==e.only)continue
const a=e[a7]?"f@"+u(e[a7],40):e.once&&u(e.once,60),{rows:i,kept:c,paid:f,full:d}=await x(game,t,n,a)
if(a&&f)continue
if(a&&d){l[az](t[ak]+aJ+n[ak]+aE)
continue}const p=k(e.change),g=i[m(i,n)]
if(e[a0]){for(const e of Object.keys(p))p[e]>0&&(g?.[e]||0)>=3&&delete p[e]
if(!Object.keys(p)[ac])continue}const y=I(i,n,p,{why:u(e.why,100),fight:!!e[a7]},r),b=y&&a&&y.rows[m(y.rows,n)]
b&&(b.once=[...c,a]),y&&(await t[a1]({relationships:y.rows}),s[az](t[ak]+aJ+n[ak]+(y.moved[ac]?cp+y.moved[b$](bf)+")":"")))}return{done:s,bad:[...new Set(l)],pairs:g}}(game,JSON[br](e[bm]))
if("scene"!==e.by)throw new Error("Run Meet with scene.")
return async function(game,e,t){const n=Date.now(),s=await game.currentState.get(),o=e[bu]?null:await a(game,cn),l=e[bu]&&s[am][aI](e=>e[au]),d=e[bu]&&await a(game,b7),h=new Set(d?.turn===game.currentTurn?d.pairs:[]),g=new Set,w=o&&o[aP]?{...s,place:o[aP],time:o[bv]}:s,y=bB+c(w),b=new Map,C=new Map,x=[],P=[],O={bonds:[]},T=e=>C.has(e[ab])?C.get(e[ab])[1]:e[aS]||[],_=(e,t)=>C.set(e[ab],[e,t]),E=()=>b.size>=12||Date.now()-n>2e3,L=(w[am]||[])[af](e=>e&&e[ao]&&[aC,a2][ad](e[ao][ag])).map(e=>e[ai]),A=!e[cE]?.[ac]&&!t,F=!e[bu]&&s[am][aI](e=>e[au])?.[ao],J=F&&await game.files("Character").get(F),{filled:q=[],rows:W}=J?await M(game,J,y,T(J),$(s[am])):{}
q[ac]&&_(J,W)
const z=e.disclose&&await async function(game,e,t,n,r,a,i){const s=(e[am]||[])[af](e=>!(e.out||e[bH]&&"disguised"!==e[bH].how)),o=e=>{const t=s[af](t=>f(t[ai])===f(e))
if(1!==t[ac])throw new Error(e+" must be present, awake and uniquely named for this disclosure.")
return t[0]},l=t.fact[cy](),c=o(t.from)
if(!l||!t.to[ac]||t.to[ac]>10)throw new Error("Give a fact and 1 to 10 listeners.")
const d=t.to.map(o),h=d[af](N),g=d[af](e=>!N(e)).map(e=>e[ai]),w=new Set(h.map(e=>e[ao][aa]))
if(new Set(d).size!==d[ac]||w.size!==h[ac]||d[ad](c)||w.has(c[ao]?.[aa]))throw new Error("Name each listener once. The speaker is separate.")
const y=await game.playerCharacter()
if(c[au]||y&&c[ao]?.[aa]===y[ab]){const e=(await game.messages()).slice(-1)[0]
if(bA!==e?.role||f(e[aC])!==f(c[ai])||e.turn!==game.currentTurn&&e.turn!==game.currentTurn-1)throw new Error(c[ai]+" is the player's character: record their disclosure in the reply to the player's message that makes it.")}const b=t.about||c[ai],v=s[aI](e=>f(e[ai])===f(b)&&!N(e)&&"ego"!==e[ao]?.[ag]),k=v?{$name:v[ai]}:await S(game,e,b,!0,n)
if(v&&d[ad](v)||k&&w.has(k[ab]))throw new Error("A listener cannot be told about themselves. Remove that listener. If none remain, omit disclose.")
if(!k)throw new Error("Name the Character, NPC or Ego this fact is about.")
const I=(e=>bB+(e[bv]&&Number[bh](e[bv].day)?e[bv].day:Number((/\bday\s+(\d+)/i[b2](String(e[bv]?.[aR]||e[bv]||""))||[0,1])[1]))+(e[aP]&&e[aP][ai]?bf+u(String(e[aP][ai])[bJ]("#")[0][av](/:/g,""),30):""))(e),$=150-t.kind[ac]-l[ac],M=Math.min($-I[bJ](",")[0][ac],Math.max(20,$-I[ac])),C=Math.floor(M/3),x=e=>e[ac]<=M?e:e[aN](0,C)+"…"+e[aN](C+1-M),P=x(c[ai])
if(s[aD](e=>e!==c&&x(e[ai])[ah]()===P[ah]()))throw new Error("Two speakers would have the same abbreviated name. Shorten the fact and retry.")
const O=t.kind+" from "+P+bO+l,T=I[aN](0,158-O[ac])+bO+O,_=e=>e[cy]()[ah]()[av](/\.$/,"")[av](/\bis (planning|aiming|intending|preparing) to\b/g,(e,t)=>({planning:"plans",aiming:"aims",intending:"intends",preparing:"prepares"}[t]+" to")),E=T[aN](0,-l[ac])
for(const t of h){const s=await S(game,e,t[ai],!1,n,t[ao])
if(!s)throw new Error(t[ai]+" needs a Character or NPC sheet to remember this.")
const o=[],c=await j(game,r(s),k),f=c[m(c,k,i[k[ab]])]
if(f?.told?.[aD](e=>e[aG](E)&&_(e[aN](E[ac]))===_(l)))continue
const u=p(c,k,[],{told:[T],former:i[k[ab]]},o)
if(o[ac])throw new Error(t[ai]+bO+o[b$](bp))
u&&a(s,u)}return L={about:k[ak],...g[ac]&&{not_kept:g},tell_them:"Play the disclosure now for these listeners."+(g[ac]?bw+g[b$](bf)+" cannot keep it: no Character or NPC file. Go on.":"")},{speaker:c[ai],listeners:d.map(e=>e[ai]),kind:t.kind,fact:l,...L}
var L}(game,s,e.disclose,b,T,_,e[cc]||{}),D=async()=>{for(const[e,t]of C[bi]())await e[a1]({relationships:t})
C.size&&await i(game,"Scene knows",null)}
if(z&&A&&!e.nothing&&!e[bu])return await D(),{disclosure:z,saves:C.size}
const R=async()=>{if(e[bu])return
await i(game,cn,o&&o.next||null)
const t=await a(game,b8)
t&&(!o||o[aP]?.[ai]===t.record?.[aP]?.[ai])&&await i(game,b8,{...t,record:{...t.record,facts:[]},since:Number(game.currentTurn||0)})}
if(A){if(e[bu])throw new Error("Use scene {live: true, bonds: [...]} for a change in this reply.")
return await D(),e.nothing&&await R(),{...z&&{disclosure:z,saves:C.size},written:q[ac]?q:null,not_written:null,next_call:null,run_again:null,tell_them:e.nothing?"Noted: nothing new in that scene. Play the scene.":"Nothing was sent. Use scene {nothing: true}, or give bonds or place_saw."}}const V=[]
for(const t of e[cE]||[]){if(E()){if(e[bu])throw new Error("Send one live bond at a time.")
O[cE][az](t)
continue}const n="bond "+(t&&t.a||"?")+" & "+(t&&t.b||"?")+bO,r=t?.a?await S(game,w,t.a,!1,b):null,a=t?.b?await S(game,w,t.b,!0,b):null,i=u(t&&t.why,100),o=k(t&&t.change),c=[!r&&t?.a,!a&&t?.b][af](Boolean)
if(c[ac]&&c[cz](e=>(w[am]||[])[aD](t=>f(t[ai])===f(e)&&!N(t)))){V[az](...c)
continue}if(!r||!a){P[az](n+((r?t.b:t&&t.a)||"one of them")+" has no Character or NPC file. Here: "+L[b$](bf)+bV)
continue}if(v(r,a)){P[az](n+"name two different people.")
continue}if(e[bu]&&![r,a][cz](e=>s[am][aD](t=>(!t.out||/^(down|unconscious|knocked|out cold|asleep|sleep|bound|tied|captur|held|stun|faint|beaten|surrender)/i[a6](String(t.out)[cy]()))&&"unseen"!==t[bH]?.how&&t[ao]?.[aa]===e[ab]))){P[az](n+"use two people present in this scene.")
continue}if(!i){P[az](n+"give why, what happened in a few words.")
continue}if(!Object[bi](o)[aD](e=>e||t[aL])){P[az](n+'give change, e.g. "trust +1". With no score change, leave the bond out.')
continue}if(e[bu]&&!u(t[bL],160)){P[az](n+"give the viewpoint owner’s first-person thought.")
continue}const d=e=>l?.[ao]?.[aa]===e[ab]
if(e[bu]&&d(r)){P[az](n+"record the companion as a. The player supplies their own view.")
continue}const m=!e[bu]||!d(a)&&t.b_current&&null!=t[cF]?null==t[cF]?o:k(t[cF]):{}
if(e[bu]&&[...Object[bi](o),...Object[bi](m)][aD](e=>Math.abs(e)>1)){P[az](n+"move each score by one point.")
continue}const p="ego"!==a[bs]&&Object.keys(m)[ac]>0,$=r[ab]+">"+a[ab],M=a[ab]+">"+r[ab],C=e[bu]&&h.has($),A=e[bu]&&p&&h.has(M)
if(e[bu]){if(C&&(!p||A)){x[az](r[ak]+" & "+a[ak]+": already recorded this reply")
continue}if(t[aL]||!C&&g.has($)||p&&!A&&g.has(M)){P[az](n+"record one present-day bond change for this pair.")
continue}}const F={why:i,bond:t.bond,status:t[ar],established:!0===t[aL]},J=C?null:I(await j(game,T(r),a),a,o,{...F,current:t[bL],former:e[cc]?.[a[ab]]},y),q=p&&!A?I(await j(game,T(a),r),r,m,{...F,current:t.b_current,former:e[cc]?.[r[ab]]},y):null
if(!J&&!q){x[az](r[ak]+" & "+a[ak]+": already written")
continue}const W=e=>e&&!e.moved[ac]&&e.held[ac]
if((!J||W(J))&&(!q||W(q))){const e=[...new Set([...J?.held||[],...q?.held||[]])]
P[az](n+e[b$](bf)+": pick another score, or leave the bond out.")
continue}const z=[],D=(e,t=[...e.moved,...e.held])=>t[ac]?cp+t[b$](bf)+")":""
if(J){const t=W(J)
t||(_(r,J.rows),e[bu]&&g.add($)),z[az](r[ak]+aJ+a[ak]+D(J)+(t?aV:""))}if(q){const t=W(q)
t||(_(a,q.rows),e[bu]&&g.add(M)),z[az](a[ak]+aJ+r[ak]+D(q)+(t?aV:""))}x[az](z[b$]("; "))}if(x[az](...q),e[bu]&&P[ac])throw new Error(P[b$](bw))
await D()
const B=O[cE][ac]
return e[bu]&&g.size&&await i(game,b7,{turn:game.currentTurn,pairs:[...h,...g]}),e[bu]||await((game,e,t)=>r(game,"jobs","Scene",t))(game,0,B?O:null),B||await R(),{done:x,bad:P,more:B,disclosure:z,saves:C.size,...V[ac]&&{no_sheet:[...new Set(V)]},...t?{place:w[aP],time:w[bv]}:{}}}(game,JSON[br](e[bm]),e.public_scene)}})

