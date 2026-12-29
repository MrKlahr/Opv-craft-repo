// $craft {"referenceId":"01a250fa-c026-722d-a600-e826a0ff41f8","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="$referenceId",ac="length",ad="filter",af="includes",ag="fileTypeSlug",ah="toLowerCase",ai="name",aj="operationAvailability",ak="$name",al="stringify",am="people",an="Character",ao="file",ap="Valor combat",aq="trackers",ar="replace",au="isPlayer",av="status",aw="Player faction",ax="primaryFaction",ay="active",az="Join notices",aA="push",aB="Promoted",aC="some",aD=": the once list is full (8)",aE="entries",aF="startsWith",aG="Open Get updates and take the Canon Calendar page.",aH=" about ",aI="character",aJ="find",aK="person",aL="established",aM="available",aN="slice",aO="fields",aP="place",aQ="flatMap",aR="label",aS="relationships",aT="Away jobs",aU="Whereabouts & Task",aV=" — not written, pick another score",aW="enemy",aX="NPC",aY="subject",aZ="situation",a$="vital_status",a_="history",a0="partner",a1="update",a2="faction",a3="test",a4="fight",a5="dead",a6="monster",a7="string",a8="npc",a9="roster",ba="Fight ID",bb="marks",bc="seen",bd="records",be="isInteger",bf="values",bg="isArray",bh="member",bi="monsters",bj="request",bk="Party",bl=", ",bm="has seen is full: ",bn="scheduled",bo="Where now",bp=". ",bq="flunky",br="parse",bs="$fileTypeSlug",bt="npc_type",bu="live",bv="time",bw="heard of",bx="New acquaintance",bz="player",bA="Day ",bB="ally",bC="ship-compartment",bD="respect",bE=" ",bF="split",bG="findIndex",bH="availability",bI="hidden",bJ=": no file found",bK="; real name: ",bL="current",bM="factionTies",bN="wounded",bO=": ",bP="accepted",bQ="outcome",bR="Fight return",bS=" · ",bT="fighters",bU=".",bV="party",bW="ready",bX="Reserves",bY="neutralized",bZ="count",b$="Split Party",b_="Shared foes",b0="exec",b1=" and ",b2="resolution_notes",b3="kinds",b4="join",b5="respect +1",b6="Live bonds",b7="Scene cast",b8="indexOf",b9="former",cc="requires_people",cd="here",cf="permanent",cg="instead",ch="missing",ci="preferred",cj="GM only. ",ck="Away isle",cl="Last hour",cm="Scene end",cn="$slug",co=" (",cp="resolved",cq="side",cr="ship",cs="captured",ct="deployed",cu="Progress",cv=" and won",cw="trust +1",cx="trim",cy="isSafeInteger",cz="world_changes",cA="#dc2626",cB="requires",cC="Trouble",cD="bonds",cE="b_change"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const r=await t(game,!1),a=r&&r[e]&&r[e][n]
return null==a?null:JSON[br](JSON[al](a))}
async function r(game,e,n,r){const a=await t(game,!0),i={...a&&a[e]||{}}
if(null==r||""===r){if(!(n in i))return
delete i[n]}else i[n]=r
await a[a1]({[e]:i})}const a=(game,e)=>n(game,bb,e),i=(game,e,t)=>r(game,bb,e,t),s=e=>bd===e.kind&&"Vessel"===e[aR],o=e=>e[aq][aJ](e=>"On Ship"===e[ai]),l=e=>e?.[aO]?.[aJ](s)?.[aE]||[],c=e=>{const t=e&&e[bv]
return t&&Number[be](t.day)?t.day:Number((/\bday\s+(\d+)/i[b0](String(t&&(t[aR]||t)||""))||[0,1])[1])},f=e=>String(e??"")[ah]().normalize("NFD")[ar](/[\u0300-\u036f]/g,"")[ar](/['’"]/g,"")[ar](/[^a-z0-9]+/g,bE)[cx](),u=(e,t)=>{const n=String(e??"")[ar](/\s+/g,bE)[cx]()
return n[ac]>t?n[aN](0,t-1).trimEnd()+"…":n},d=e=>String(e??"")[ah]()[ar](/ \(heard of\)$/,"")[ar](/[^a-z0-9]+/g,"-")[ar](/^-+|-+$/g,"")
function h(e,t){if(!e||!t)return!1
const n=t[ab]||t[aa],r=t[cn]||t.slug,a=t[bs]||t[ag]
if(a7==typeof e){const a=e[bF]("#")[0]
return a===r||a===n||a===t.$id}const i=e[aa]||e[ab]
return n&&i?n===i:e===t||!!r&&(e.slug||e[cn])===r&&(!e[ag]||!a||e[ag]===a)}function m(e,t,n){let r=e[bG](e=>e&&h(e[aK],t))
if(r<0&&(r=e[bG](e=>function(e,t){return!(!e||!t)&&(e[aK]?h(e[aK],t):!!e[ai]&&d(e[ai])===d(a7==typeof t?t:t[ak]||t[ai]))}(e,t))),r<0&&n){const t=e[ad](e=>e&&!e[aK]&&d(e[ai])===d(n))
1===t[ac]&&(r=e[b8](t[0]))}return r}function p(e,t,n,r,a){const i=(e||[])[aN](),s=r||{},o=e=>{a&&a[aA](e)},l=m(i,t,s[b9]),c=!!(t[ab]||t[aa]||t.slug||t[cn]),f=l<0?{...c?{person:t}:{},status:s.heard?bw:ay,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[l]},h=e=>String(e)[ah]()
let p=l<0&&(s.heard||s.met||!c)?1:0
l>=0&&!f[aK]&&c&&(f[aK]=t,p++)
const g=l>=0&&bw===f[av]&&!s.heard&&(s.met||(n||[])[ac])
g&&(f[av]=ay,p++)
const w=(l<0||g&&!(f[a_]||[])[ac])&&/^(Day \d+), ([^:]+): (.*)$/[b0](String((n||[])[0]||""))
w&&(f[a_]=[u(w[1]+bO+(/^met them\.?$/[a3](w[3])?"met at "+w[2]+bU:w[3][ar](/\.$/,"")+co+w[2]+")."),160)])
const y=String(f.knows_as||""),b=y[bF](bK)[0]||s[ai]||"",v=s.real?b&&d(b)!==d(s.real)?u(b,50)+bK+u(s.real,50):u(s.real,50):y||u(s[ai]||"",50)
v&&v!==y&&(f.knows_as=v,p++)
const k=(f.has_seen||[])[aN](),S=(f.told||[])[aN](),I=(n||[])[aN]()
for(const e of s[bc]||[]){const t=u(e,60)
if(t&&!k[aC](e=>h(e)===h(t))){if(k[ac]>=16){const e=k[bG](e=>/^move: /[a3](e))
if(e<0&&/^move: /[a3](t)){o(bm+t+" not kept")
continue}o(bm+k.splice(e<0?0:e,1)[0]+" dropped")}k[aA](t),p++}}for(const e of s.told||[]){const t=u(e,160)
t&&!S[aC](e=>h(e)===h(t))&&(S[ac]>=8?o("told holds 8 lasting facts, the most: fact not saved"):(S[aA](t),p++))}let $=(f.learned||[])[aN](),M=(f.older||[])[aN]()
for(const e of I){const t=u(e,160)
if(t&&!$.concat(M,S)[aC](e=>h(e)===h(t))){for($[aA](t),p++;$[ac]>8;)M[aA]($.shift())
for(;M[ac]>60;){let e=M[bG]((e,t)=>t+1<M[ac]&&e[ac]+M[t+1][ac]+3<=300)
e<0&&(e=0),M.splice(e,2,u(M[e]+" | "+M[e+1],300))}}}return p?(f[ai]=t[ak]||t[ai]||f[ai]||s[ai],k[ac]&&(f.has_seen=k),S[ac]&&(f.told=S),$[ac]&&(f.learned=$),M[ac]&&(f.older=M),l<0?i[aA](f):i[l]=f,i):null}const g=["trust","affection","respect","fear","obligation"],w=["active","strained","hostile","distant","ended"],y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=e=>"fear"===e||"obligation"===e?0:-5,v=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
function k(e){const t={}
if(e&&"object"==typeof e){for(const n of g)null!=e[n]&&Number.isFinite(Number(e[n]))&&(t[n]=Math.round(Number(e[n])))
return t}const n=String(e||"")[ah]()
for(const e of g){const r=new RegExp(e+"\\s*[:=]?\\s*(?:to\\s*)?([+-]?\\s*\\d+|up|down)")[b0](n)||new RegExp("([+-]\\s*\\d+)\\s*(?:to\\s*)?"+e)[b0](n)
r&&(t[e]="up"===r[1]?1:"down"===r[1]?-1:Number(r[1][ar](/\s/g,"")))}return t}async function S(game,e,t,n,r,a){const i=f(t)+(n?"|e":"")
if(r.has(i))return r.get(i)
const s=(e[am]||[])[aJ](e=>e&&e[ao]&&f(e[ai])===f(t)),o=a?.[ag]||s?.[ao]?.[ag]
let l=null
for(const e of a8===o?[aX]:aI===o?[an]:n?[an,aX,"Ego"]:[an,aX]){try{l=await game.files(e).get(a||(s&&o?s[ao]:t))}catch(e){l=null}if(l)break}return r.set(i,l),l}function I(e,t,n,r,a){const i=(e||[])[aN](),s=m(i,t,r[b9]),o=s<0?{person:t,status:ay,history:[]}:{...i[s],history:(i[s][a_]||[])[aN]()}
o[aK]||(o[aK]=t),bw===o[av]&&(o[av]=ay),o[ai]=t[ak]
const l=s<0||!o.bond&&g.every(e=>!o[e])&&!o[bL],c=r[aL]?r.why:a+bO+r.why,f=o[a_][aC](e=>e===c||String(e).endsWith("; "+c))
if(f&&!r[a4]&&(!r[aL]||!g[aC](e=>void 0!==n[e]&&y(n[e],b(e),5)!==(o[e]||0))))return null
const d=[],h=[]
for(const e of g){const t=o[e]||0,a=void 0===n[e]?t:r[aL]?y(n[e],b(e),5):l?y(n[e],Math.max(-2,b(e)),2):y(t+y(n[e],-1,1),b(e),5)
a!==t?d[aA](e+bE+t+"->"+a):n[e]&&!r[aL]&&(n[e]>0?t>=5:t<=b(e))&&h[aA](e+" already "+t),o[e]=a}r.bond?o.bond=u(r.bond,80):o.bond||(o.bond=bx),o[av]=w[af](r[av])?r[av]:o[av]||ay
const p=u(r[bL],160)
return p&&(o[bL]=p),o[a_]=f?o[a_]:function(e,t){let n=[...e||[],t]
for(;n[ac]>3;){const e=n[0]+"; "+n[1]
n=[e[ac]>600?e[aN](0,599).trimEnd()+"…":e,...n[aN](2)]}return n}(o[a_],c),s<0?i[aA](o):i[s]=o,{rows:i,moved:d,held:h}}const $=e=>new Map(e[ad](e=>e[ao]?.[aa]).map(e=>[e[ao][aa],e[ai]]))
async function M(game,e,t,n,r){const a=[],i=[]
let s=1
for(const o of n){const n=o?.[aK]&&!o[ai]&&i[ac]<4&&o[aK][aa],l=n&&(r?.get(n)||s-- >0&&(await game.files({npc:aX,ego:"Ego"}[o[aK][ag]]||an).get(o[aK]))?.$name)
if(!l){a[aA](o)
continue}const c={...o,name:l,bond:o.bond||bx,status:w[af](o[av])?o[av]:ay,history:o[a_]?.[ac]?o[a_]:[t+": Met "+l+bU]}
for(const e of g)c[e]=Number.isFinite(c[e])?c[e]:0
a[aA](c),i[aA](e[ak]+"'s row about "+l+" filled")}return{rows:a,filled:i}}async function j(game,e,t){if(e[aC](e=>h(e[aK],t)))return e
const n=e[ad](e=>e[aK]?.[aa]&&e[aK].slug===t[cn]&&e[aK][ag]===t[bs])
if(1!==n[ac])return e
const r=n[0],{referenceId:a,fileTypeSlug:i}=r[aK]
return await game.files(a8===i?aX:"ego"===i?"Ego":an).get({referenceId:a,fileTypeSlug:i})?e:e.map(e=>e===r?{...e,person:t}:e)}function C(e,t){const n=e.ref,r=n?.[aa]||n?.[ao]?.[aa]||n?.[ao]
return r?r===t[ao]?.[aa]:n?.[ai]?.[ah]()===t[ai][ah]()}async function N(game,e,t,n){const r=await j(game,e[aS]||[],t),a=r[m(r,t)]?.once||[],i=n?.[aF]("f@")?a[ad](e=>!e[aF]("f@")):a
return{rows:r,kept:i,paid:a[af](n),full:i[ac]>=8}}function x(e){let t=2166136261
for(const n of String(e||"")[ar](/\s+/g,bE)[cx]())t=Math.imul(t^n.codePointAt(0),16777619)
return(t>>>0).toString(36)}async function P(game,e){const t=(e,t)=>({tell_them:e,next_call:null,run_again:null,...t}),n=e=>t(e+" No affiliation changed."),r=await game.currentState.get(),s=Number[cy](r[bv]?.day)?r[bv].day:Number((/\bday\s+(\d+)/i[b0](String(r[bv]?.[aR]||r[bv]||""))||[0,0])[1]),o=e.auto||s
if(!o||r[aq][aC](e=>ap===e[ai]))return n("Check recruitment after the fight and once the day is known.")
const l=await game.files("Lore").get("Canon Calendar"),c=e=>new RegExp("```"+e+"\\s*([\\s\\S]*?)```")[b0](l?.content||"")?.[1]
let f,d
try{f=JSON[br](c("state")),d=Object[bf](JSON[br](c("json"))).flat()[ad](e=>e[1]<=o)[ac]-1}catch{return n(aG)}const h=f?.recruitments
if(!Array[bg](h)||4!==h[ac]||h[aC](e=>!Array[bg](e)||6!==e[ac]||a7!=typeof e[0]||!e[0][cx]()))return n(aG)
const m=e.event[cx](),p=h[aJ](e=>e[0]===m)
if(!p||d<0)return n("Use the exact recruitment event on the current Canon Calendar.")
const g=await game.files("World Event").get(m)
if(!g||g[ak]!==m)return n("The recruitment event is missing.")
if(![bn,ay][af](g[av]))return n(m+" is already "+g[av]+bU)
const w=g[cz]?.[0],y=g[cc]?.[0],b=(e,t)=>e&&t&&(e[aa]?e[aa]===(t[ab]||t[aa]):e.slug?e.slug===(t[cn]||t.slug):e[ai]&&e[ai][ah]()===t[ak]?.[ah]())
if((y?.slug||null)!==p[4]||g[aY]?.slug!==p[2]||g.factions?.[0]?.slug!==p[3]||1!==g[cz]?.[ac]||"joins_faction"!==w.change||!w.primary||!b(w[aI],g[aY])||!b(w[a2],g.factions[0])||!g.causes?.[ac]||g.world_changes_applied)return n("Check the recruitment event and its participants before deciding.")
const[v,k]=await game.files("Character").getMany([g[aY],...y?[y]:[]]),S=await game.files("Faction").get(w[a2])
if(!b(g[aY],v)||!b(w[a2],S)||y&&!b(y,k))return n("Check the missing participant or faction.")
const I=p[5]&&await game.files("Faction").get(p[5])
if(p[5]&&I?.[cn]!==p[5])return n("Check the previous faction.")
const $=await a(game,bo)||{},M=r[aq][aJ](e=>bk===e[ai])?.[aO]||[],j=[v,k][ad](Boolean),C=j.map(e=>{const t=r[am][aJ](t=>b(t[ao]?.[aa]?t[ao]:t,e)),n=t?.[au]||M[aC](t=>aw!==t[aR]&&t[aE]?.[aC](t=>b(t.ref,e))),a=$.at?.[e[ab]],i=$[a5]?.[e[ak]]?a5:t?.out?"out":e[a$]&&"alive"!==e[a$]?e[a$]:e[aj]||aM
return{name:e[ak],id:e[ab],player:!!t?.[au],party:!!n,here:!!t,availability:i,at:t?r[aP]?.[ai]||"present":a?.[0],recorded:a,faction:e[ax]?.slug,situation:u(e[aZ],200),history:x(JSON[al]([e.notes,e[aZ],e[aS]?.[ad](e=>j[aC](t=>b(e[aK],t)))]))}}),N=S[a9]||[],P=v[bM]||[],O=N[aC](e=>b(e[bh],v)),T=P[aC](e=>b(e,S)),_=b(v[ax],S),E=I?.[a9]||[],A=E[aC](e=>b(e[bh],v)),F=M[aC](e=>aw===e[aR]&&e[aE]?.[aC](e=>b(e.ref,S))),L=g.causes[aN](0,5).map(e=>u(e.condition,200)+co+e[av]+")"),J={event:m,day:s,requires:L,party:C,faction:S[ak],enrolled:O,tied:T,primary:_},q=x(JSON[al]([J,g.causes,F,A,S[av],k&&S.boss,v[bM]])),W=k?.[ak]||S[ak],[z,D]=C,R=C[aC](e=>aM!==e[bH])||S[av]&&ay!==S[av]||g.causes[aC](e=>"intact"!==e[av])?"A participant or a required condition is unavailable.":!k||b(k[ax],S)&&b(S.boss,k)?_||!v[ax]||b(v[ax],I)?z[bz]&&!_?"Let the player choose first. Record their chosen primary faction before confirming their own membership.":!z[bV]||_||F||D?.[bz]?"":"Respect the player's existing crew and choice.":"Check the recruit's current commitment.":"The captain no longer represents that crew.",V=!_&&D&&(D[bV]&&!D[cd]&&!z[bV]||z[cd]!==D[cd]||!z[cd]&&z.at&&D.at&&z.at!==D.at&&![z.at,D.at][aC](e=>"crew"===e||e[aF]("with ")))&&"The live records put the travelers apart. Establish their meeting first."
if(e.auto&&!_){const t=r[aq][ad](e=>/^(Split Party|Guests aboard)$/[a3](e[ai]))[aQ](e=>e[aO]||[])[aQ](e=>e[aE]||[]),n=M[aJ](e=>aw===e[aR])?.[aE]?.[0]?.ref,a=n&&!F?await game.files("Faction").get(n[aa]||n[ao]?.[aa]||n[ai]):null,i=e=>t[aC](t=>b(t.ref,j[e]))||a?.[a9]?.[aC](t=>b(t[bh],j[e])),s=z[bV]&&!z[bz]&&!e.no&&(F||D?.[bz]),o=!s&&j[aJ](e=>{const t=$.states?.[e[ab]]?.[0]||f.base?.[e[ab]]?.[0]
return t&&x(e[aZ]||"")!==t}),l=!e.changed&&!R&&!V&&!o&&(!k||D?.[cd]&&!D[bz])&&z[cd]&&!z[bz]&&!z[bV]&&!i(0)&&!i(1)&&!e.no,c=!e.changed&&!R&&s||l&&e.told,u=!c&&C[aJ]((e,n)=>e[bV]||e[cd]||t[aC](e=>b(e.ref,j[n]))||a?.[a9]?.[aC](e=>b(e[bh],j[n]))),d=C[aJ](e=>aM!==e[bH]),h=u?u[ai]+" is with the player":d?d[ai]+" is "+d[bH]:e.changed||R&&"the records speak against it"||(o?"play changed where "+o[ak]+" stands":"")
if(c&&(e.near=1),h)return{why:h,would:l,bar:R||V,reviewed:q,who:v[ak],target:k?.[ak]||S[ak]}}e.auto&&Object.assign(e,{reviewed:q,met:!0,accepted:!0,outcome:_?v[ak]+" belongs to the "+S[ak]+bU:k?v[ak]+" met "+k[ak]+" and joined the "+S[ak]+bU:"The "+S[ak]+" accepted "+v[ak]+bU})
const B=e=>t(e+" Keep this choice open unless both sides agreed or it is permanently impossible.",{review:{...J,reviewed:q},next_call:"For a final decision, run World Update with recruit "+JSON[al]({event:m,reviewed:q})+". Inside recruit choose one option. For a confirmed join, add met true, accepted true and outcome describing the meeting and agreement. For permanent refusal or impossibility, add only permanent true and instead explaining why. Name "+v[ak]+b1+W+" in either account. Otherwise stop."})
if(!1===e[bP]&&!e[cf]){const e=await a(game,az)||{}
return(e[m]||={}).no=1,await i(game,az,e),t(v[ak]+" has not joined. The choice stays open.")}if(e.reviewed!==q)return B("Check the meeting, freedom to choose and both decisions, including any offscreen encounter.")
const G=e=>bE+e[ah]()[ar](/[^\p{L}\p{N}]+/gu,bE)[cx]()+bE,U=k?"":W[ar](/s$/,""),K=e=>e[ah]()[af](v[ak][ah]())&&(e[ah]()[af](W[ah]())||!!U&&G(e)[af](G(U))),H=e=>B("The "+e+" must name "+v[ak]+b1+W+bU)
if(e[cf]&&K(u(e[cg],400))&&!e[bP]&&!e.met&&!e[bQ]&&!_)return await g[a1]({status:"diverged",resolution_notes:(g[b2]||"")+"\nDay "+o+bp+u(e[cg],400)}),t("Recorded the alternative to "+m+bU,{diverged:m})
if(e[cf]&&e[cg]&&!e[bP]&&!e.met&&!e[bQ]&&!_)return H("text in instead")
const Z=u(e[bQ],400)
if(e[cg]||!e.met||!e[bP])return B("No confirmed meeting and mutual acceptance on record.")
if(!e.auto&&!K(Z))return H(bQ)
if(!e.auto&&(R||V))return n(R||V)
const Q={}
if(!_){Q[ax]=w[a2]
const t=v[ab],n=$.states?.[t]||[f.base?.[t]?.[0]||"",-1],r=n[0],a=v[aZ]||"",i=bA+o+bp+Z,s=x(a)===r?i:i+bE+a
!(e.auto&&n[1]>d)&&s[ac]<=500&&s[cx]()[bF](/\s+/)[ac]<=50&&!a[af](Z)&&(Q[aZ]=s),x(a)!==r?n[0]="played":Q[aZ]&&(n[0]=x(Q[aZ])),n[2]||=f.base?.[t]?.[2]||aM,n[3]=S[cn],($.states||={})[t]=n,($.joinDay||={})[t]=o,A&&await I[a1]({roster:E[ad](e=>!b(e[bh],v))})}const X=_?P:P[ad](e=>!b(e,I));(!T||X[ac]<P[ac])&&(Q[bM]=T?X:[...X,w[a2]]),w.rank&&!v.rank_held&&(Q.rank_held=e.auto&&$.owed?.[v[ab]]||w.rank),Object.keys(Q)[ac]&&await v[a1](Q),O||await S[a1]({roster:[...N,{member:g[aY]}]}),_||(!k||z[bV]||z.recorded?.[1]>d||(($.at||={})[v[ab]]=["crew",d]),await i(game,bo,$))
const Y=_?s:o
return await g[a1]({status:cp,last_fired_day:Y,world_changes_applied:!0,resolution_notes:(g[b2]||"")+"\nDay "+Y+bp+Z}),t("Recorded "+v[ak]+" with "+S[ak]+" on Day "+Y+bU,{joined:m,news:!_&&!e.near&&Z,go:e.near&&F&&!z[bV]&&v[ak]})}const O=e=>Number[cy](e)&&e>=0
function T(e){const t=e?.[aR]??e,n=a7==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b0](t)
if(!n)return null
let r=+n[2]
if(n[4]?!r||r>12:r>23)return null
n[4]&&(r=r%12+("pm"===n[4][ah]()?12:0))
const a=60*(24*+n[1]+r)+ +n[3]
return O(a)?a:null}async function _(game,e,t){const n=await a(game,"Cleared Flunkies")
return n?.[aP]===(e=>e[aP]?.[ao]?.[aa]||e[aP]?.[ai]||JSON[al](e.travel||null))(e)&&n[a4]===(e=>e?.[aO][aJ](e=>ba===e[aR])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const E=e=>String(e||"")[cx]()[ar](/ +\d+$/,""),A=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][af](e),F=e=>((e[aq]||[])[aJ](e=>bk===e[ai])?.[aO]||[])[ad](e=>bd===e.kind&&aw!==e[aR])[aQ](e=>e[aE]||[]).map(e=>String(e.ref?.[ai]||"")[ah]())[ad](Boolean),L=(e,t,n=t[ao]?.[ai])=>[t[ai],n][aC](t=>t&&e[af](String(t)[ah]())),J=e=>new Set(F(e)),q=(e,t)=>e[au]||bB===e[cq]||aW!==e[cq]&&(t.has(W(e[ai]))||t.has(W(e[ao]?.[ai]))),W=e=>String(e||"")[ah](),z=e=>W(E(e)),D=(e,t)=>[e.seat,...e.locations||[]][aC](e=>"location"===e?.[ag]&&e[aa]===t),R=(e,t)=>t?.[a2]?.[aa]===e[ab]&&[e.flagship,...e.ships||[]][aC](e=>e?.[aa]===t[ab]),V=e=>e&&Number[be](e.capacity)?y(e.capacity,0,24):24,B=(e,t)=>{const n=t?.jobs?.[bR],r=e[aP]?.[ao]?.[aa]
return r&&n?.at===r&&!n.c?n.back:r},G=e=>a6===(e[ao]||e.of)?.[ag]&&(e[ao]||e.of)[aa],U=(e,t,n)=>!e[au]&&aW===e[cq]&&!n?.[e[ai]]&&t[af](G(e)),K=e=>ay===e[av]
function H(e,t,n){const r=e=>null!=n&&null==T(e)?function(e){const t=e%1440,n=Math.floor(t/60)
return bA+Math.floor(e/1440)+bl+(n%12||12)+":"+String(t%60).padStart(2,"0")+bE+(n<12?"am":"pm")}(n):e,a=e[bN][ad](e=>null==n||n-(T(e[bv])??n)<1440).map(e=>({...e,time:r(e[bv])})),i=Math.min(e[bW]+e[bN][ac]-a[ac],Math.max(0,t-e[ch][ac]-a[ac]))
return{...e,ready:i,wounded:a,missing:e[ch].map(r)}}async function Z(game,e,t,n,r){const a=B(e,t)
if(!a)return
const i=e[aP][ao],s=t?.[bb]?.[bX]||{}
let o
if(bC===i[ag]){const e=await game.files("Ship Compartment").get(i)
if(!e?.[cr])return
if(o=await game.files("Ship").get(e[cr]),!o||o[ab]!==e[cr][aa])return}else cr!==i[ag]&&a===i[aa]||(o=await game.files("Ship").get(a))
const l=o?.[ab]||a
if(!n){const i=r[ad](e=>{return e.of&&(t=e[ai],/\bpirates$/i[a3](E(t)))
var t}),c=Object[bf](s)[ad](e=>e.site===l),f=c[ad](n=>e[am][aC](e=>U(e,n[b3],t[bb]?.[aB]))||r[aC](e=>n.names[af](W(e.of||e[ai]))||n[b3][af](e.of))),u=o?.[a2]||1===f[ac]&&f[0].owner||1===i[ac]&&E(i[0][ai])||1===c[ac]&&c[0].owner
n=u?await game.files("Faction").get(u):await async function(game,e,t,n,r){const a=e[am][ad](e=>aW===e[cq]&&!e.out&&G(e)&&!t?.[bb]?.[aB]?.[e[ai]]&&r[aC](t=>W(t[ai])===W(e[ai])))
if(!a[ac])return
const i=n===e[aP][ao][aa]?e[aP][ai]:t.jobs[bR][ai],s=await game.files("Lore").get("Script Data - Factions"),o=[]
for(const e of String(s?.content||"")[bF]("\n")){const t=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[b0](e)
t&&t[3][bF](bl)[aC](e=>e[aF](i+co)&&e.endsWith(")"))&&o[aA](t[2])}if(1!==o[ac])return
const l=await game.files("Faction").get(o[0])
return l&&D(l,n)&&l[bi]?.[aC](e=>a[aC](t=>G(t)===e[aa]))?l:void 0}(game,e,t,a,r)}if(!n?.[bi]?.[ac]||(o?!R(n,o):!D(n,l)))return
const c=n[ab]+"|"+l,f=n[bi].map(e=>e[aa])[ad](e=>e&&!A(e))
if(!f[ac])return
const u=V(o)
return{key:c,faction:n,r:H(s[c]||{owner:n[ab],site:l,ship:!!o,ready:u,wounded:[],lost:0,missing:[]},u,T(e[bv])),kinds:f,enabled:K(n)&&(!o||0!==o.hull)}}async function Q(game,e,n,r,a,i){const{key:s,r:o,kinds:l,enabled:c}=r,f=n?.[bb]||{},u={key:s,at:e[aP][ao][aa],home:B(e,n),enabled:c,before:a[ad](e=>e.out).map(e=>e[ai])},d=n||await t(game,!0)
return await d[a1]({marks:{...f,Muster:u,Reserves:{...f[bX],[s]:{...o,kinds:l,names:i}}}}),u}async function X(game,e,t,n,r){const a=e[aq][aJ](e=>ap===e[ai]),i=e[am].concat(await _(game,e,a))[ad](e=>U(e,r[b3],t[aB])&&!n.before[af](e[ai]))[ac]
return{used:i,free:n.enabled?Math.max(0,r[bW]-i):0}}async function Y(game,e,t){if(!t?.[aa])return!1
const n=e=>[a5,cs,bY,"defected"][af](e)
if(e[a9]?.[aC](e=>e[bh]?.[aa]===t[aa]&&n(e[av])))return!0
const r=await game.files(a8===t[ag]?aX:an).get(t)
return n(r?.[aj])||a5===r?.[a$]}let ee={}
const te=e=>{const t=String(e??"")[ah]().normalize("NFD")[ar](/[\u0300-\u036f]/g,"")[ar](/['’"]/g,"")[ar](/[^a-z0-9]+/g,"-")[ar](/^-+|-+$/g,"")
return ee[t]||t},ne={2:1,5:1,10:3,20:5},re=e=>e<=3?2:e<=7?5:e<=14?10:20
function ae(e,t){const n=e=>String(e||"")[ah]()[bF](/[^a-z0-9À-ɏ]+/)[ad](Boolean),r=n(e),a=n(t),[i,s]=r[ac]<a[ac]?[r,a]:[a,r]
return i[ac]>0&&i.every(e=>s[aC](t=>((e,t)=>e===t||e[ac]>=4&&t[ac]>=4&&(t[aF](e)||e[aF](t)))(e,t)))}const ie=[[20,/\b(hunt|hunting|expedition|voyage|another (?:town|island|village))\b/],[10,/\b(search|searching|look for|looking for|find|finding|track|tracking|trade|trading|sell|selling|bargain|bargaining|infiltrat\w*|sneak\w*|spy|spying|steal\w*|rescu\w*|train|training|repair\w*|build(?:ing)? (?:a|an|the|up)|investigat\w*)\b/],[2,/\b(buy|buying|shop|shopping|fetch|fetching|deliver\w*|carry|carrying|message|errand|bring|bringing|collect\w*|cook|cooking)\b/],[5,/\b(guard\w*|watch\w*|scout\w*|ask|asking|heal\w*(?! from)|treat\w*|patrol\w*|lookout|protect\w*|working|studying|research\w*|follow\w*|shadow\w*)\b/]],se=/\b(captive|captured|prisoner|imprisoned|jail\w*|custody|cell|tied|held|chained|locked|kidnapped|caught|arrest\w*|unconscious|wounded|injured|hurt|cornered|dead)\b/,oe=/\b(captur\w*|captiv\w*|prison\w*|chain\w*|hostages?|cage\w*|cells?|brig|dungeon|taken|trapped|shackle\w*|abducted|restrained|bound(?! for)|gagged|surrounded|detain\w*|\w*cuff(s|ed)|enslav\w*|slaves?|execut\w*|confined)\b/
function le(e,t,n,r){const a=f(e),i=a+bE+f(t),s=e=>{const t=a.search(e)
return t<0?1e9:t},[o,l]=ie.map(([e,t])=>[e,s(t)]).reduce((e,t)=>t[1]<e[1]?t:e)
if(s(se)<l)return 0
if(r)return r
const c=n[aC](e=>e&&i[af](e))||/\b(the|our|on|crew s|crews) (ship|deck)\b/[a3](i)
return 1e9===l||c&&/\b(guard\w*|watch\w*|mind\w*|stay\w*|wait\w*|keep\w*|rest\w*)\b/[a3](a)?0:o}const ce=e=>{const t=f(e)
return/\b(sneak\w*|spy|spying|infiltrat\w*|shadow\w*|tail\w*|follow\w*|steal\w*)\b/[a3](t)?"stealth":/\b(ask|asking|talk\w*|trade|trading|sell|selling|bargain\w*|rumou?rs?|message|buy|buying|persuad\w*)\b/[a3](t)?"empathy":/\b(carry|carrying|build\w*|haul\w*|climb\w*|hunt|hunting|train|training|rescu\w*|chas\w*)\b/[a3](t)?"athletic":/\b(repair\w*|research\w*|study\w*|read\w*|heal\w*|treat\w*|chart\w*|investigat\w*)\b/[a3](t)?"knowledge":"observation"}
export default defineScript({visibility:"gm",description:"Run Meet with scene instead. Internal to Meet, Fight and World Update. Saves relationship and recruitment changes. Takes no input from the GM.",input:{by:{type:"string"},request:{type:"string"},public_scene:{type:"boolean",optional:true}},async run(e,{game}){if("f5x"===e.by)return async function(e,a){if("f5x"!==e.by)return async function(game,e="Run Fight."){throw new Error((await t(game))?.[a4]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(a.game)
const i=a.game,s=i.currentState,o=[0,0,0],l=new Map,game={currentState:{get:()=>s.get(),turnOrder:()=>s.turnOrder(),update:(...e)=>(o[0]++,s[a1](...e))},files:e=>{const t=i.files(e)
return{get:async(n,r)=>{const a=!r&&n&&e+"|"+(n[aa]||n.slug||n[ai]||n),i=a&&l.get(a)
if(i)return i
o[1]++
const s=await t.get(n,r)
return a&&s&&l.set(a,s),s},getMany:(e,...n)=>(o[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=l.get("pc")||(o[1]++,await i.playerCharacter())
return e&&l.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},c=await(async(e,a)=>{const i=JSON[br](e[bj])
return i.zone?async function(game,{zone:e,clear:t},n){const r={signal:e}
let a
try{a=JSON[br](e)}catch{return r}if(!a?.at||!a[a4]||a.zone&&!Array[bg](a.zone)||t&&!a.zone?.[ac])return r
const i=a.spots
let s
if(!t){if(!Array[bg](i)||!i[ac]||i[ac]>2||i[aC](e=>!/^([A-Z]+)[1-9]\d*$/[a3](e))||new Set(i).size!==i[ac])return r
const e=await game.currentState.get(),t=await game.currentState.turnOrder(),n=e[aq][aJ](e=>ap===e[ai])
if(e[aP]?.[ao]?.[aa]!==a.at||!e.map?.grid||e.map.isParentMap||n?.[aO][aJ](e=>ba===e[aR])?.text!==a[a4]||t?.tracker!==n[ai])return r
if(s=a.due-t.round,!Number[be](s)||s<1)return r}try{const e=await game.files("Location").get(a.at)
if(e?.[ab]!==a.at)return r
n[1]++
const o=await e.map()
if(!o?.ownMap)return r
const l=o.areas||[],c=l[ad](e=>!e[ao]&&!e.exit&&!e.image&&!e.locked&&cA===e.color&&a.zone?.[aC](t=>t.id===e.id&&t[ai]===e[ai]&&t.square===e.center?.square))
if(t)return c[ac]&&await e.updateMap({areas:Object.fromEntries(c.map(e=>[e.id,null]))}),r
if(!o.grid)return r
const f=e=>e+bS+s+(1===s?" round":" rounds"),u={},d=[]
for(const e of i){const t=c[aJ](t=>t.center.square===e),n=f(e)
t?t[ai]!==n&&(u[t.id]={name:n}):l[aC](e=>e[ai]===n)||d[aA]({kind:"area",name:n,squares:[e],color:cA})}if(!d[ac]&&!Object.keys(u)[ac])return r
const h=(await e.updateMap({...d[ac]&&{add:d},...Object.keys(u)[ac]&&{areas:u}})).areas[ad](e=>c[aC](t=>t.id===e.id)||!l[aC](t=>t.id===e.id)).map(e=>({id:e.id,name:e[ai],square:e.center.square}))
return{signal:JSON[al]({...a,zone:h})}}catch(e){if(!["LOCKED","NOT_OWN_MAP","REFERENCE_NOT_FOUND","SCHEMA_VALIDATION"][af](e.code))throw e
return r}}(a.game,i,a.spent):i.ff?async function(game,e){const t=await game.currentState.get(),a=t[aq][aJ](e=>ap===e[ai])?.[aO][aJ](e=>ba===e[aR])?.text
if(!a)return{card:"",said:"",turned:0}
const i=await n(game,a4,"ff"),s=i?.id===a?i:{id:a,n:{}},o={...s.n},l={...s.p},c=[...s.t||[]],f=[]
for(const[t,n,r]of e.r||[])/hit$/i[a3](n)?f[aA]([t,e.ff]):r&&(l[r]=[t,e.ff])
const u=await game.playerCharacter()
for(const[e,t]of Object[aE](l))u?.scene_state?.card_marks?.[af]("roll:"+e)&&(f[aA](t),delete l[e])
const d=[],h=[],p=F(t),g=await n(game,bb,aB)||{},w=e=>!e[ao]&&!g[e[ai]]&&(e.of?.[aa]||e.of?.[ai])
for(const[e,n]of f){const r=t[am][aJ](t=>t[ai]===e),a=r&&w(r),i=a||e,s=o[i]||[]
if(!r||s[af](n))continue
o[i]=[...s,n]
const l=o[i][ac]<2?[]:t[am][ad](e=>(a?w(e)===a&&bB===e[cq]:e===r)&&!e.out&&aW!==e[cq])
if(!l[ac])continue
const f=r[ao]||g[e]?.id,b=f&&await game.files(aI===r[ao]?.[ag]?an:aX).get(f),v=b?.[aS]||[],k=y(Math.trunc(v[m(v,u)]?.trust||0),-5,5),S=l.map(e=>e[ai])[b4](bl),I=1===l[ac],{total:$}=await game.roll("1d10"+(k<0?k:"+"+k),{reason:S+": loyalty + trust "+k,kind:"chance"}),M=$>=6
if(d[aA](S+": loyalty "+($-k)+" + trust "+k+" = "+$+bp+S+(M?I?" stays.":" stay.":I?" turns on you.":" turn on you.")),M)continue
await game.currentState.update({people:Object.fromEntries(l.map(e=>[e[ai],{side:aW}]))}),h[aA](S+(I?" has turned: an enemy now.":" have turned: enemies now."))
const j=I&&p[aJ](e=>L([e],l[0]))||""
c[aA]({names:l.map(e=>e[ai]),row:j,say:I?S+" turned on you in the fight. "+(j?"If "+S+" leaves the party, run Challenge Shift. If "+S+" stays, set ":"If "+S+" stays with you, set ")+S+"'s side back to ally.":S+" turned on you in the fight. If they stay with you, set each side back to ally."})}await r(game,a4,"ff",{id:a,n:o,p:l,t:c})
const b=d.map(e=>bE+e)[b4]("")
return{card:b,said:b+h.map(e=>bE+e)[b4](""),turned:h[ac]}}(a.game,i):async function(game,{encounter:e,cast:n,join:r,call:a}){const i=await game.currentState.get(),s=await t(game)
if(a)return async function(game,e,t,{owner:n,site:r,kind:a}){const i=await game.files("Faction").get(n)
if(i?.[ab]!==n||!K(i)||B(e,t)!==r||!D(i,r))return{}
const s=await Z(game,e,t,i,[])
if(!s?.enabled||s.r[cr]||s.r.site!==r||s.r.owner!==n)return{}
const o=t?.[bb]||{},l=o.Muster
if(l&&(l.key!==s.key||!l.enabled||l.at!==e[aP]?.[ao]?.[aa]||l.home!==r))return{}
const{kinds:c,r:f}=s,u=e[am][ad](e=>U(e,c,o[aB])),{free:d}=await X(game,e,o,l||{enabled:!0,before:u[ad](e=>e.out).map(e=>e[ai])},{...f,kinds:c})
if(!d||a&&!c[af](a))return{}
const h=(await game.files("Monster").getMany(a?[a]:c[aN](0,6))).filter(Boolean).find(e=>bq===e[bt]&&!e.members?.[ac]&&e.home?.[aC](e=>e[aa]===r))
return!h||a&&h[ab]!==a||f[bN][aC](e=>e.id===h[ab]&&z(e.token)===W(h[ak]+" patrol"))?{}:(a&&!l&&await Q(game,e,t,s,u,f.names||[W(h[ak])]),{id:h[ab],name:h[ak],free:d})}(game,i,s,a)
if(r)return async function(game,e,t,{id:n,name:r,count:a}){const i=t?.[bb]||{}
let s=i.Muster,o=i[bX]?.[s?.key]
const l=e[am][aJ](e=>W(e[ai])===W(r))
if(l&&(bB===l[cq]||l[au]||l[ao]&&a6!==l[ao][ag]||i[aB]?.[l[ai]]))return{}
const c=e[aq][aJ](e=>ap===e[ai])
if(A(n)){const t=e[am].concat(await _(game,e,c)),r=Math.max(0,3-t[ad](e=>G(e)===n)[ac])
return!a&&l?{}:{limit:Math.min(a||1,r)}}if(!o||s.at!==e[aP]?.[ao]?.[aa]){const a=await Z(game,e,t,null,[{name:r,of:n}])
if(!a?.[b3][af](n))return{}
o={...a.r,kinds:a[b3]}
const l=e[am][ad](e=>U(e,o[b3],i[aB]))
s=await Q(game,e,t,a,l,o.names||[])}if(!o[b3][af](n))return{}
const{used:f,free:u}=await X(game,e,i,s,o),d=u+(!a&&f<=o[bW]&&l&&!l.out&&!c[aO][aJ](e=>"order"===e.kind)?.[aE][aC](e=>W(e[ai])===W(r))?1:0)
return d<(a||1)?{limit:d}:{}}(game,i,s,r)
const o=e?.[a2]&&await game.files("Faction").get(e[a2]),l=await Z(game,i,s,o,e?.generic?[...n,{of:e.generic}]:n)
let c=e?await async function(game,e,{faction:t,generic:n,count:r,level:a,entry:i,close:s},o,l,c,f){const u=new Map
let d,h=[]
const m=new Set((e[am]||[])[ad](e=>!e.out).map(e=>W(e[ai]))),p=o[ad](e=>!m.has(W(e[ai]))),g=p[aC](e=>e.of)?await game.files("Monster").getMany(p.map(e=>e.of||e[ai])):[],w=(e,t)=>{const n=g[p[b8](e)]
return n?n[ab]===t[ab]:!e.of&&z(e[ai])===z(t[ak])},y=(e,t)=>w(e,t)&&(e[bZ]>1||bq===t[bt]&&z(e[ai])===z(t[ak]))
if(t){if(!l)throw new Error("No Faction called "+t+". Check its name or slug and run Fight again.")
for(const e of l[a9]||[])e[bh]?.[aa]&&u.set(e[bh][aa],e[av])
const n=l.boss?.[aa]
n&&!u.has(n)&&u.set(n,null)
const i=(await game.files("Monster").getMany(l[bi]||[])).filter(Boolean)
h=i
const s=i[ad](e=>!A(e[ab])),o=s[ad](e=>bq===e[bt]),m=o[ac]||r>1?o:s,g=c&&o[aJ](t=>e[am][aC](e=>!e.out&&!e[bI]&&U(e,[t[ab]],f?.[aB])))
d=g||i[aJ](e=>p[aC](t=>y(t,e)))||m[aJ](e=>e[ab]===c?.r[ci])||c&&o[0]||m.sort((e,t)=>Math.abs(e.level-a)-Math.abs(t.level-a)||e.level-t.level)[0]}else d=await game.files("Monster").get(n)
const b=J(e),v=(e[am]||[])[ad](e=>!e.out&&!e[bI]&&!q(e,b)),k=new Set(o.map(e=>W(e[ai]))),S=v[ad](e=>u.has(e[ao]?.[aa])&&!k.has(W(e[ai]))),I=[]
for(const e of[an,aX]){const t=S[ad](t=>W(e)===t[ao][ag])
if(!t[ac])continue
const n=await game.files(e).getMany(t.map(e=>e[ao]))
t.forEach((t,r)=>{const a=n[r],i=u.get(t[ao][aa])
!a||i&&![aM,ct][af](i)||(aX!==e||a[a6])&&(a[aj]&&![aM,ct][af](a[aj])||I[aA]({name:t[ai]}))})}const $=[...o,...I]
if(!d){if(t&&!r&&(I[ac]||v[aC](e=>k.has(W(e[ai]))&&u.has(e[ao]?.[aa])))&&$[ac]<=12)return{fighters:$}
throw new Error(t?t+" has no linked "+(r>1?"Flunky":"Monster")+" for this encounter. Name its opponents in fighters or add the faction's Monster link.":"The generic Monster "+n+" is missing.")}const M=d[ak],j=c&&v[aJ](e=>U(e,[d[ab]],f?.[aB])),C=v[ad](e=>{return aW===e[cq]&&z(e[ai])===z(j?.[ai]||M)&&(!c||!f?.[aB]?.[e[ai]])&&(t=e.of,n=d,!!t&&(t[aa]?t[aa]===n[ab]:W(t[ai])===W(n[ak]))||e[ao]?.[aa]===d[ab])
var t,n}),N=C[aJ](e=>W(e[ai])===W(M))||C[0],x=new Set(C.map(e=>W(e[ai]))),P=p[aJ](e=>w(e,d)&&z(e[ai])===z(M))||(!N||c)&&p[aJ](e=>y(e,d)),O=P?p[ad](e=>w(e,d)&&z(e[ai])===z(P[ai])):[],T=$[ad](e=>x.has(W(e[ai]))||O[af](e)),_=$[ad](e=>!T[af](e))
let E=N?.[ai]||P?.[ai]||M
const F=new Set([...e[am]||[],..._].map(e=>z(e[ai])))
for(let e=1;!N&&F.has(z(E));e++)E="Squad "+e+bE+M
if(_[ac]>=12)throw new Error("This encounter needs one more Fighters row. Keep at most 11 other entries before adding the troop.")
const L=[O[ac],...T.map(e=>e[bZ]||1)],D=bq===d[bt]?Math.max(r||(O[aC](e=>e[bZ])?1:d.default_count)||1,C[ac],...L):Math.max(P&&r||1,...L),R={name:E,of:M,count:D}
return{fighters:[..._,R],roster:h,group:R,bring:!N}}(game,i,e,n,o,l,s?.[bb]):{fighters:n}
const f=await async function(game,e,t){const n=new Map,r=new Map
for(const a of t[bT]){const t=e[am][aJ](e=>W(e[ai])===W(a[ai]))
if(t?.[ao]&&a6!==t[ao][ag])continue
const i=G(t||{}),s=a.of&&W(t?.of?.[ai])!==W(a.of)||!i&&!t?await game.files("Monster").get(a.of||a[ai]):null,o=s?.[ab]||i
if(i&&s&&i!==o)throw new Error("Check the troop file for "+a[ai]+" before initiative.")
if(n.set(a,o),!A(o))continue
const l=r.get(o)||0
if(l+(a[bZ]||1)>3)throw new Error((s?.[ak]||t.of?.[ai]||t[ao]?.[ai])+" has three people. Run Fight with at most three or ask for ordinary faction troops.")
r.set(o,l+(a[bZ]||1))}return n}(game,i,c)
l&&(c=await async function(game,e,t,n,r,a){const{r:i,kinds:s,faction:o,enabled:l}=n,c=t?.[bb]||{},f=e[am],u=f[ad](e=>U(e,s,c[aB])),d=u[ad](e=>!e.out),h=r[a9]?.[ac]?r[a9]:(await game.files("Monster").getMany(o[bi])).filter(Boolean)
r[a9]=h
const m=h.map(e=>W(e[ak])),p=e=>f[aJ](t=>W(t[ai])===W(e)),g=[],w=[],y=[]
let b=l?Math.max(0,i[bW]-d[ac]):0
for(const t of r[bT]){const n=p(t[ai])
if(n&&(n.out||q(n,J(e))||c[aB]?.[n[ai]]||n[ao]&&a6!==n[ao][ag])){g[aA](t)
continue}const o=a.get(t)
if(!s[af](o)){g[aA](t)
continue}const l=d[ad](e=>G(e)===o&&z(e[ai])===z(t[ai]))[ac],f=t[bZ]||1,u=Math.min(f,l+b)
b-=Math.max(0,u-l),u<f&&y[aA](u+" of "+f+bE+t[ai]+" ready here."),u&&(t[bZ]&&(t[bZ]=u),t!==r.group&&i[ci]||(i[ci]=o),w[aA](t[ai]),g[aA](t))}if(!w[ac]&&!y[ac])return r
if(d[ac]>i[bW])throw new Error("Only "+i[bW]+" troops ready here. Set "+d[aN](i[bW]).map(e=>e[ai])[b4](bl)+" to neutral, then play the scene or run Fight with the standing opponents.")
if(!g[aC](t=>{const n=p(t[ai])
return!n||!n.out&&!q(n,J(e))}))throw new Error("No ready troops here. Play the scene or run Fight with the standing opponents.")
return await Q(game,e,t,n,u,m),{...r,fighters:g,roster:h,local:w,free:b,notes:y}}(game,i,s,l,c,f))
const u=c[bT][b8](c.group)
return{fighters:c[bT],group:u,bring:u>=0&&!!c.bring,notes:c.notes||[],local:c.local||[],free:c.free||0,roster:(c[a9]||[]).map(e=>({id:e[ab],level:e.level,npc_type:e[bt]}))}}(a.game,i)})(e,{...a,game,spent:o})
return!c||"object"!=typeof c||Array[bg](c)?c:{...c,spent:o}}(e,{game})
if("joins"===e.by)return async function(game,e){const t=await game.currentState.get(),n=Number((/\bday\s+(\d+)/i[b0](String(t[bv]?.[aR]||t[bv]||""))||[0,0])[1])||t[bv]?.day
if(!n||t[aq][aC](e=>ap===e[ai]))return{}
const r=await a(game,az)||{},s=JSON[al](r),o=game.currentTurn
let l
try{l=JSON[br](/```state\s*([\s\S]*?)```/[b0]((await game.files("Lore").get("Canon Calendar")).content)[1]).recruitments}catch{return{}}if(!Array[bg](l)||4!==l[ac]||l[aC](e=>!Array[bg](e)||a7!=typeof e[0]))return{}
const c=await game.files("World Event").getMany(l.map(e=>e[0])),u=c.map((e,t)=>({e,name:l[t][0],due:l[t][1]}))[ad](({e})=>e&&[bn,ay][af](e[av]))
if(!u[ac])return c.every(Boolean)&&await i(game,az,{done:!0}),{}
const d=e=>e&&t[am][aJ](t=>t[ao]?.[aa]?t[ao][aa]===e[aa]:f(t[ao]?.slug||t[ai])===f(e.slug))
for(const t of u)t[bc]=r[t[ai]]||={},t.key=d(t.e[aY])&&!d(t.e[aY])[au]?cd+(d(t.e[cc]?.[0])?"+":""):"",t.met=e&&t.key&&(t[bc].key||"")[ac]<t.key[ac]
const h=e&&!(r.next>o),m=u[ad](e=>e.due<=n),p=h&&m[ad](e=>e[bc].q&&!(e[bc].n?.[0]===n&&e[bc].n[1]>1)).sort((e,t)=>(e[bc].asked||0)-(t[bc].asked||0))[0],g=u[ad](e=>e.met||e.due<=n&&(e===p||!e[bc].q||o-e[bc].at>11)).sort((e,t)=>!!t.met-!!e.met||(t===p)-(e===p)||(e[bc].at||0)-(t[bc].at||0)||e.due-t.due),w=await game.files("World Event").getMany(g.map(e=>e.e[cB]?.[0])[ad](Boolean))
let y=null,b=0
for(const e of g){const t=e.e[cB]?.[0]&&w[aJ](t=>t?.[ab]===e.e[cB][0][aa]),a=t&&[bn,ay][af](t[av])
if(a&&!e.met&&n<e.due+3)continue
if(++b>2)break
e[bc].at=o
const l=await P(game,{event:e[ai],auto:Math.min(e.due,n),no:e[bc].no,told:n>e.due&&e[bc].told&&e[bc].told<n,changed:e.due>n?"its day has not come":t?cp!==t[av]?t[ak]+(a?" is still open":" went another way"):"":"check what came before it"})
if(l.joined)return JSON[al](r)!==s&&await i(game,az,r),l.go?{text:cj+l.go+" is of the crew now. When they travel with the player, run Challenge Shift with go: "+JSON[al]([l.go])+bU}:{text:l.news&&n-e.due<4?"GM only. Away from the player: "+l.news+" Tell it only as news they could hear.":null}
e[bc].q=l.why?1:0,l.why?y||e[bc].n?.[0]===n&&e[bc].n[1]>1||!e.met&&(!h||p&&e!==p&&e[bc].asked)||(y={o:e,r:l}):console.log("joins: "+e[ai]+bO+l.tell_them)}const v=u[ad](e=>e.due>n).map(e=>e.due)
if(r.idle={from:n,day:Math.min(1e6,...v),turn:m[ac]?o+(y?4:6):1e9,who:u[ad](e=>"here+"!==e[bc].key&&!e.key&&!d(e.e[aY])?.[au])[aQ](e=>[e.e[aY][aa],f(e.e[aY].slug)])},y){const e=y.o[bc].n||[]
y.o[bc].n=[n,e[0]===n?e[1]+1:1],y.o[bc].asked=o,y.r.would&&(y.o[bc].told||=n),y.o.key&&(y.o[bc].key=y.o.key),r.next=o+4}if(JSON[al](r)!==s&&await i(game,az,r),!y)return{}
const{o:k,r:S}=y,I=e=>"World Update with recruit "+JSON[al]({event:k[ai],reviewed:S.reviewed,...e})
return{text:cj+k[ai]+" needs your ruling: "+S.why+bp+(S.bar?S.bar+bE:"If both agreed in play, run "+I({met:!0,accepted:!0,outcome:"..."})+bp)+"If it can never happen, run "+I({permanent:!0,instead:"..."})+". Replace ... with one sentence that names "+S.who+b1+S.target+bp+(S.would?"If they said no or want to wait, run "+I({accepted:!1})+". If you do nothing, "+S.who+" joins on a later day, as in canon.":"Else leave it open.")}}(game,"ask"===e[bj])
if("away"===e.by)return async function(game,e){const n=/^\{/[a3](e)?JSON[br](e):null,r=n||e[aF]("--")?2:"-"===e[0]?1:0,a=n?"":e[ar](/^-+/,""),s=await game.currentState.get(),u=s[aq][aJ](e=>b$===e[ai]),d=(e,t)=>(e?.[aO]||[])[ad](e=>bd===e.kind&&(!t||e[aR]!==t))[aQ](e=>e[aE]||[]),h=await t(game,!1),m=h?.[bb]||{},p=await async function(game,e,t,n,r,a){const s=(e=>{const t=T(e)
if(null!=t)return t
const n=String(e?.[aR]??e??"")[ah](),r=c({time:e})
if(!Number[be](e?.day)&&!/\bday\s+\d+/[a3](n))return null
const a=/\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm|a\.m|p\.m)/[b0](n)||/\b([01]?\d|2[0-3]):([0-5]\d)\b/[b0](n)
return 1440*r+(a?60*(a[3]?a[1]%12+("p"===a[3][0]?12:0):+a[1])+ +(a[2]||0):60*(/midnight/[a3](n)?0:/dawn|sunrise/[a3](n)?6:/morning/[a3](n)?9:/afternoon/[a3](n)?15:/evening|dusk|sunset/[a3](n)?19:/\bnight/[a3](n)?22:12))})(e[bv]),u=(t?.[aO]||[])[aQ](e=>e[aE]||[])[ad](e=>e.ref?.[ai])
if(!u[ac]&&n[aT]&&await i(game,aT,null),null==s||!u[ac]||e[aq][aC](e=>ap===e[ai]))return{text:null}
const d=n[aT]||{},h={},m=l(o(e)).map(e=>f(e.ref?.[ai])),p=(e,t)=>e[aO]?.[aJ](e=>e[aR]===t)
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b0](String(e&&e.content||""))
return ee=t?JSON[br](t[1]):{},ee}(game)
const g=new Set(Object[bf](ee)),w=e=>{const t=te(e)
return g.has(t)?t:null},y=e[aP]?.[ai]||"",b=!!n["Voyage underway"],v=n[ck],k=b?"":!(e=>[cr,bC][af](e[aP]?.[ao]?.[ag]))(e)&&w(y)||("-"===v?"":v||w(n["Known place"])||"");(b||k)&&(b?"-":k)!==v&&await i(game,ck,b?"-":k)
const S=e=>"@"===e.w||!b&&(e.w||"")===k,I=Number(game.currentTurn||0),$=[],M=[],j=[],C=[]
for(const t of u){const n=String(p(t,aU)?.text||""),a=n[b8](bS),i=t.ref[ai],o=t.ref[aa]||t.ref[ao]?.[aa]||i
if(/^with the party/i[a3](n))continue
const l=a<0?n:n[aN](0,a),c=a<0?"":n[aN](a+3),u=["Reason","Until","Plans"][aC](e=>p(t,e)),g=p(t,cu)
let y=g?.value||0,b=p(t,cC)?.value||0,v=String(p(t,cl)?.text||"")[bF](bS)[0],N=d[o]&&{...d[o]}
const x=l[bF](",")[0],P=m[aC](e=>e&&f(l)[aF](e))?"@":w(x)||w(l)||(/\b(island|isle|islet|cay|atoll|archipelago)\s*$|^(island|isle) of\b/i[a3](x)?te(x):k||N?.w||""),[O,T,_]=r[i]||[],E=u?0:O>0?le(c,l,m,re(O)):null,A=_&&N&&N.g===I&&!y&&!b&&(N.p||N.x)&&N.p<(2===N.h?2:20===N.h?4:3)&&ae(N.t,c)
A&&(y=N.p,b=N.x,v=N.l,C[aA]({e:t,p:N.p,x:N.x,max:2===N.h?2:20===N.h?4:3,l:N.l&&(N.l+bS+c)[aN](0,160)})),!N||_&&!A||N.t!==c&&!ae(N.t,c)?N={t:c,w:P,h:E??(u?0:le(c,l,m)),s,e:0,n:s,z:s,l:v,p:y,x:b,...N?.a&&{a:1},...N?.c&&{c:1},...N?.m&&{m:N.m},...(T||!_&&(N?.b||N?.x>=3))&&{b:1},f:1}:(N.t=c,i in r&&(N.w=P),null!=E&&E!==N.h&&(N.h||(N.s=N.n=s,N.f=1),N.h=E)),_&&(N.c=1),!N.w&&k&&(N.w=k),s<N.z&&(N.s+=s-N.z,N.n+=s-N.z),N.z=s,h[o]=N
const F=60*N.h/(2===N.h?2:4),L=g?.max||(2===N.h?2:20===N.h?4:3)
N.f&&(N.n=N.s+F,delete N.f)
const J=e[am][aJ](e=>{return e[ao]?.[aa]?e[ao][aa]===o:(t=e[ai],n=i,f(t)===f(n))
var t,n})
if(J&&aW!==J[cq]&&!J.out&&!J[bI]&&!J[au]){i in r&&(delete N.a,delete N.m,delete N.i)
const e=f(n)
N.a&&$[aA]({e:t,name:i,j:N,here:J[ai],held:!N.c||u||N.b||b>=3||N.i>=3||se[a3](e)||oe[a3](e)||J.details?.hp<=0})
continue}if(N.a=1,delete N.i,!N.h)continue
if(v!==N.l||y!==N.p||b!==N.x){N.e+=Math.max(0,b-N.x)*ne[N.h]*60
do{N.n+=F}while(N.n<=s)
delete N.q,delete N.k,delete N.y,N.l=v,N.p=y,N.x=b}if(b>=3)continue
if(y>=L&&delete N.b,N.k>=2&&N.v!==I){do{N.n+=F}while(N.n<=s)
delete N.q,delete N.k}const q=N.s+60*N.h+N.e
y<L&&N.n<=s&&(N.b||N.n<=q)?M[aA]({e:t,name:i,j:N,at:l,task:c,goal:L}):!N.b&&s>=q&&s>=(N.u||0)&&(!N.o||S(N))&&j[aA]({e:t,name:i,j:N,at:l,task:c,how:y>=L?"It succeeded.":b>y?"It went badly.":"It is partly done."})}const N=async(e,t)=>{const n={character:an,npc:aX}[e.e.ref[ag]||e.e.ref[ao]?.[ag]],r=n&&await game.files(n).get(e.e.ref[aa]||e.e.ref[ao]?.[aa]||e[ai])
return r&&([a5,cs,bY][af](r[aj])||a5===r[a$])?(e.j.h=0,!1):!(t&&r?.hp<=0)},x=e[am][aJ](e=>e[au])?.[ai]||"the player's character"
let P=null,O=null,_=!1
const E=[],A=12-(e[aq][aJ](e=>bk===e[ai])?.[aO]||[])[ad](e=>"Members"===e[aR])[aQ](e=>e[aE]||[])[ac]
if(a<2)for(const e of $)!e.held&&E[ac]<A&&await N(e,!0)&&(e.j.i=(e.j.i||0)+1,e.j.g=I,E[aA](e[cd]))
$.sort((e,t)=>E[af](e[cd])-E[af](t[cd])),M.sort((e,t)=>e.j.n-t.j.n)
const F=1===a&&[...$[ad](({j:e})=>!(e.m?.[0]===y&&e.m[1]>=2)),...M,...j][0]?.j,L=F&&(F.v===I?4:F.y?.[0]===I?F.y[1]:(F.y?.[1]||0)+1)
if(F&&(F.y=[I,L]),L>3&&(a=0),!a)for(const e of Object[bf](h))delete e.y
if(!a)for(const{name:e,j:t,here:n}of $)if(!P){const r=t.m?.[0]===y?t.m[1]:0
if(r>=2)continue
t.m=[y,r+1],_=E[af](n),P=e+" is here again but still listed as away. If they travel with "+x+" now, run Challenge Shift with go ["+JSON[al](e)+"]."}if(!a)for(const e of M)if(!P&&await N(e)){const{j:t,name:n,task:r,goal:a}=e
t.q="D"+Math.floor(t.n/1440)+"-"+Math.floor(t.n%1440/60),t.v!==I&&(t.k=(t.k||0)+1),t.v=I,O="Challenge Shift with away: "+JSON[al](n)+", task: "+JSON[al](r)+", hour_id: "+JSON[al](t.q)+', check: "'+ce(r)+'", difficulty: 5, goal: '+a,P="Roll for "+n+", away on a job: "+(L?"run "+O+bU:"follow next_call.")}if(!a)for(const e of j)if(!P&&await N(e)){const{j:t,name:n,task:r,at:a,how:i}=e
S(t)?(t.v!==I&&(t.r=(t.r||0)+1),t.v=I,P=n+" comes back from the job: "+r+bp+i+" Add "+n+" to the scene. Then run Challenge Shift with go ["+JSON[al](n)+"].",t.r>=3&&(t.u=s+720,t.r=0)):(t.o=1,P="Word comes from "+n+", who waits at "+a+". Tell it in one line. The job: "+r+bp+i)}const{name:J,...q}=t
C[ac]&&await game.currentState.update({trackers:{"Split Party":{...q,fields:t[aO].map(e=>bd!==e.kind?e:{...e,entries:e[aE].map(e=>{const t=C[aJ](t=>t.e===e)
return t?{...e,fields:e[aO].map(e=>cu===e[aR]?{...e,value:t.p,min:0,max:t.max,display:"number"}:cC===e[aR]?{...e,value:t.x,min:0,max:3,display:"number"}:cl===e[aR]?{...e,text:t.l||""}:e)}:e})})}}})
const W=Object.keys(h)[ac]?h:null
return JSON[al](W)!==JSON[al](n[aT]||null)&&await i(game,aT,W),{text:P,call:O,...E[ac]&&{join:E,ask:_}}}(game,s,u,m,n||{},r)
if(!a)return p
const g=s[am].map(e=>f(e[ai])),w=s[am][aJ](e=>e[au])?.[ai],y=Object.keys(m[bo]?.[a5]||{}).map(f),b=d(u)[ad](e=>!e[aO]?.[aC](e=>aU===e[aR]&&/^with the party/i[a3](e.text||""))).concat("c"===a&&s[am][aC](e=>!e[au])?d(s[aq][aJ](e=>bk===e[ai]),aw):[]),v=[...new Set(b.map(e=>e.ref?.[ai])[ad](e=>e&&e!==w&&!g[af](f(e))&&!y[af](f(e))))]
return{...p,...v[ac]&&{away:"Away ("+v[b4](bl)+"): let news of them reach the scene."}}}(game,e[bj])
if("reserves"===e.by)return async function(game,e){const n=await t(game),r=n?.jobs?.["World update"]
if(!r||r.key!==e||r.recruited)throw new Error("Run World Update with the accepted update key.")
const a=await game.currentState.get(),i=T(a[bv]),s=n[bb]
if(null==i)return{done:!0,rows:[]}
const c=await game.playerCharacter(),f=a[aq][aJ](e=>bk===e[ai])?.[aO][aJ](e=>aw===e[aR])?.[aE]?.[0]?.ref,u=l(o(a)),d=[],m=s[bX],p=Object.keys(m)[ad](e=>m[e][ch][ac]||m[e][bN][ac])[ad](e=>!r.lastPost||e>r.lastPost).sort()
for(const e of p[aN](0,4)){const t=H(m[e],24,i),r={id:e,r:t}
d[aA](r)
const a=T(t[ch][0])
if(null==a||i-a<4320||null!=t.hiredAt&&i-t.hiredAt<4320)continue
const o=await game.files("Faction").get(t.owner)
if(!o||o[ab]!==t.owner||!K(o)||!o[bi]?.[aC](e=>t[b3][af](e[aa]))||h(f,o)||W(f?.[ai])===W(o[ak])||!c||h(c[ax],o)||h(o.boss,c)||o[a9]?.[aC](e=>h(e[bh],c)))continue
let l,p=t.site
if(t[cr]){if(l=await game.files("Ship").get(t.site),l?.[ab]!==t.site||!R(o,l)||0===l.hull||h(l.captain,c))continue
const e=n.jobs?.["Sail voyage"]
if(e?.vesselId===t.site||e?.[cr]===l[ak]||s["Leaves port"]?.[cr]===l[ak]||s["Pending berth"]?.vesselId===t.site||u[aC](e=>h(e.ref,l)||e.ref?.[ai]===l[ak]))continue
const r=s["Other ships"]?.[t.site]
if(r&&(r.vesselId!==t.site||!O(r.arrived)||r.arrived>i))continue
p=r?r.berth:(await l.relations()).inside?.[ab]}if(!p||!D(o,p)||t[bW]+t[bN][ac]>=V(l))continue
const g=await game.files("Location").get(p)
g?.[ab]!==p||["Sea","Ship","Battle Map"][af](g.type)||await Y(game,o,l?.captain||o.boss)||o.treasury_closed&&l?.captain?.[aa]!==o.boss?.[aa]&&await Y(game,o,o.boss)||(r.hire=l?.[ak]||g[ak])}return{done:p[ac]<=4,rows:d,now:i}}(game,e[bj])
if("recruit"===e.by)return P(game,JSON[br](e[bj]))
if(a4===e.by)return async function(game,e){const t=await game.currentState.get(),n=t[am][aJ](e=>e[au]),r=bA+c(t),s=[],o=n&&n[ao]?await game.files("Character").get(n[ao]):null,l=[]
if(!o)return{done:s,bad:["the player's character has no file"]}
const f=await M(game,o,r,o[aS]||[],new Map([...$(t[am]),...(e[cD]||[]).map(e=>[e[ao],e[ai]])]))
f.filled[ac]&&(await o[a1]({relationships:f.rows}),s[aA](...f.filled))
const d=(e[cD]||[])[aN](0,4),h=(e.team||d[aC](e=>e[a0]))&&await async function(game,e,t){const n=e[aq][aJ](e=>ap===e[ai])?.[aO]||[],r=n[aJ](e=>"order"===e.kind),i=new Map,s=new Set,o=e[am][aJ](e=>e[au])
if(!t||t!==n[aJ](e=>ba===e[aR])?.text||!r)return{team:i,gone:!0}
const l=new Set(r[aE].map(e=>e[ai])),c=(e[aq][aJ](e=>b$===e[ai])?.[aO]||[])[aQ](e=>e[aE]||[])[ad](e=>!e[aO]?.[aC](e=>aU===e[aR]&&/^with the party/i[a3](e.text||""))),f=(e[aq][aJ](e=>"Guests aboard"===e[ai])?.[aO]||[])[aQ](e=>e[aE]||[]),u=e[am][aC](e=>e.of&&bB===e[cq])&&await a(game,aB),d=e[aP]?.[ao]?.[aa]||e[aP]?.[ai]||JSON[al](e.travel||null),h=new Set
for(const t of e[am]){if(t[au]||!l.has(t[ai]))continue
if(aW===t[cq]){h.add(t[ai])
continue}if(bB!==t[cq]||/^(dead|died|slain|fled)\b/i[a3](t.out||"")||t[bI])continue
const e=!t[ao]&&t.of&&u?.[t[ai]]
if(e?.at&&e.at!==d)continue
const n=t[ao]?t[ao][aa]:e?.id,r=t[ao]?t[ao][ag]:a8
if(!n||n===o?.[ao]?.[aa]||![aI,a8][af](r))continue
const a=t[ao]?t:{name:t[ai],file:{referenceId:n}}
if(c[aC](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]})))continue
if(s.has(n)){i.delete(n)
continue}s.add(n)
const m=f[aC](e=>C(e,a)||t[ao]?.[ai]&&C(e,{name:t[ao][ai],file:t[ao]}))
i.set(n,{file:n,type:r,name:t[ai],...m&&{guest:1}})}return{team:i,enemies:h,round:r.round}}(game,t,e.id),p=new Map,g=e.team?await async function(game,e,{team:t,enemies:n,round:r,gone:s},o,l){const c=(t,n)=>{const r=new Set
return e.moves[aQ](([e,a,i])=>{const s=t.get(a),o=e+"|"+i
return!s||["support","charge","reload"][af](i)||e<1||!n(e,i)||r.has(o+"|"+s[ao])?[]:(r.add(o+"|"+s[ao]),[[o,s,i]])})},f=e=>e[ad](([t,n])=>e[aC](e=>e[0]===t&&e[1]!==n))
if(s){const t=[...new Set(f(c(new Map(e.team.map(e=>[e[ai],e])),()=>!0)).map(e=>e[1][ai]))]
return t[ac]&&l[aA](t[b4](bl)+": respect for sharing an opponent not checked (the Valor combat tracker no longer shows this fight), their next shared win earns it"),[]}if(t.size<2)return[]
const d=new Map(e.team[ad](e=>t.get(e[ao])?.[ai]===e[ai]).map(e=>[e[ai],t.get(e[ao])])),h=c(d,(e,t)=>e<=r&&n.has(t))
if(!h[ac])return[]
const p=f(h),g="f@"+u(e.id,40),w=(t,n,r,a,i)=>[[t,n,a],[n,t,i]][ad](([,,e])=>!!e).map(([t,n,a])=>({file:t[ao],type:t.type,name:t[ai],partner:{file:n[ao],type:n.type,name:n[ai]},fight:e.id,change:a,why:r?"fought "+r+" alongside "+n[ai]+cv:"fought side by side with "+n[ai]+cv})),y=x(JSON[al](e.moves)),b=await a(game,b_)
if(2===b?.v&&b?.id===e.id&&b.moves===y)return b.pairs[aQ](e=>w(...e))
const v=[...d[bf]()]
for(const e of[aI,a8]){const t=v[ad](t=>t.type===e&&!o.has(t[ao]))
t[ac]&&(await game.files(a8===e?aX:an).getMany(t.map(t=>({referenceId:t[ao],fileTypeSlug:e})))).forEach((e,n)=>o.set(t[n][ao],e||null))}const k=new Set(v[ad](e=>{const t=o.get(e[ao])
return t||l[aA](e[ai]+bJ),t&&a5!==t[aj]})),S=(e,t)=>{if(e&&("hostile"===e[av]||"ended"===e[av]))return null
const n=e?.[bD]||0,r=e?.trust||0
return bD===t?n<3?b5:r<3?cw:null:r<3?cw:n<3?b5:null},I=new Map,$=async(e,t,n)=>{const[r,a]=await(async(e,t)=>{const n=[e[ao],t[ao]].sort()[b4]("|")
if(!I.has(n)){const r=o.get(e[ao]),a=o.get(t[ao]),i=await N(game,r,a,g),s=await N(game,a,r,g)
i.full&&!i.paid&&l[aA](r[ak]+aH+a[ak]+aD),s.full&&!s.paid&&l[aA](a[ak]+aH+r[ak]+aD),I.set(n,{[e[ao]]:{s:i,r:i.rows[m(i.rows,a)]},[t[ao]]:{s,r:s.rows[m(s.rows,r)]}})}const r=I.get(n)
return[r[e[ao]],r[t[ao]]]})(e,t)
if(r.s.paid||a.s.paid)return null
const i=r.s.full?null:S(r.r,n),s=a.s.full?null:S(a.r,n)
return i||s?{ca:i,cb:s,score:(r.r?.trust||0)+(r.r?.[bD]||0)+(a.r?.trust||0)+(a.r?.[bD]||0)}:null},M=new Set,j=[],C=[],P=new Map
for(const[e,t,n]of p){if(!k.has(t))continue
const r=P.get(e)||[]
for(const e of r){const r=await $(e,t,bD)
r&&C[aA]({a:e,b:t,at:n,info:r,ord:C[ac]})}r[aA](t),P.set(e,r)}C.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of C)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[aA]([e.a,e.b,e.at,e.info.ca,e.info.cb]))
const O=new Set(e.moves[ad](([e])=>e>=1&&e<=r).map(([,e])=>d.get(e)?.[ao])[ad](Boolean)),T=[...k][ad](e=>!M.has(e)&&(!e.guest||O.has(e[ao]))),_=[]
for(let e=0;e<T[ac];e++)for(let t=e+1;t<T[ac];t++){const n=await $(T[e],T[t],"trust")
n&&_[aA]({a:T[e],b:T[t],info:n,ord:_[ac]})}_.sort((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of _)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[aA]([e.a,e.b,"",e.info.ca,e.info.cb]))
return j[ac]&&await i(game,b_,{v:2,id:e.id,moves:y,pairs:j}),j[aQ](e=>w(...e))}(game,e,h,p,l):[]
async function w(e){return p.has(e[ao])||p.set(e[ao],e[ao]?await game.files(a8===e.type?aX:an).get(e[ao]):null),p.get(e[ao])}for(const e of d){let t=null,n=o
if(e[a0]&&![e,e[a0]].every(e=>h.team.get(e[ao])?.[ai]===e[ai]&&h.team.get(e[ao])?.type===e.type)){l[aA](e[ai]+aH+e[a0][ai]+": could not confirm both fighters")
continue}try{t=await w(e),e[a0]&&(n=await w(e[a0]))}catch(e){if(e&&e.code)throw e}if(!t){l[aA]((e[ai]||"someone")+bJ)
continue}if(e[a0]&&(!n||v(n,o)||[t,n][aC](e=>a5===e[aj]))){l[aA](e[ai]+aH+e[a0][ai]+": no living partner found")
continue}if(v(t,o)||v(t,n))continue
if(e.only&&t[aj]!==e.only)continue
const a=e[a4]?"f@"+u(e[a4],40):e.once&&u(e.once,60),{rows:i,kept:c,paid:f,full:d}=await N(game,t,n,a)
if(a&&f)continue
if(a&&d){l[aA](t[ak]+aH+n[ak]+aD)
continue}const p=k(e.change),g=i[m(i,n)]
if(e[a0]){for(const e of Object.keys(p))p[e]>0&&(g?.[e]||0)>=3&&delete p[e]
if(!Object.keys(p)[ac])continue}const y=I(i,n,p,{why:u(e.why,100),fight:!!e[a4]},r),b=y&&a&&y.rows[m(y.rows,n)]
b&&(b.once=[...c,a]),y&&(await t[a1]({relationships:y.rows}),s[aA](t[ak]+aH+n[ak]+(y.moved[ac]?co+y.moved[b4](bl)+")":"")))}return{done:s,bad:[...new Set(l)],pairs:g}}(game,JSON[br](e[bj]))
if("scene"!==e.by)throw new Error("Run Meet with scene.")
return async function(game,e,t){const n=Date.now(),s=await game.currentState.get(),o=e[bu]?null:await a(game,cm),l=e[bu]&&s[am][aJ](e=>e[au]),d=e[bu]&&await a(game,b6),h=new Set(d?.turn===game.currentTurn?d.pairs:[]),g=new Set,w=o&&o[aP]?{...s,place:o[aP],time:o[bv]}:s,y=bA+c(w),b=new Map,C=new Map,N=[],x=[],P={bonds:[]},O=e=>C.has(e[ab])?C.get(e[ab])[1]:e[aS]||[],T=(e,t)=>C.set(e[ab],[e,t]),_=()=>b.size>=12||Date.now()-n>2e3,E=(w[am]||[])[ad](e=>e&&e[ao]&&[aI,a8][af](e[ao][ag])).map(e=>e[ai]),A=!e[cD]?.[ac]&&!t,F=!e[bu]&&s[am][aJ](e=>e[au])?.[ao],L=F&&await game.files("Character").get(F),{filled:J=[],rows:q}=L?await M(game,L,y,O(L),$(s[am])):{}
J[ac]&&T(L,q)
const W=e.disclose&&await async function(game,e,t,n,r,a,i){const s=(e[am]||[])[ad](e=>e[ao]&&!e.out&&(!e[bI]||"disguised"===e[bI].how)),o=e=>{const t=s[ad](t=>f(t[ai])===f(e))
if(1!==t[ac])throw new Error(e+" must be present, awake and uniquely named for this disclosure.")
return t[0]},l=t.fact[cx](),c=o(t.from)
if(!l||!t.to[ac]||t.to[ac]>10)throw new Error("Give a fact and 1 to 10 listeners.")
const d=t.to.map(o),h=new Set(d.map(e=>e[ao][aa]))
if(h.size!==d[ac]||h.has(c[ao][aa]))throw new Error("Name each listener once. The speaker is separate.")
const g=await game.playerCharacter()
if(c[au]||g&&c[ao][aa]===g[ab]){const e=(await game.messages()).slice(-1)[0]
if(bz!==e?.role||f(e[aI])!==f(c[ai])||e.turn!==game.currentTurn&&e.turn!==game.currentTurn-1)throw new Error(c[ai]+" is the player's character: record their disclosure in the reply to the player's message that makes it.")}const w=await S(game,e,t.about||c[ai],!0,n)
if(w&&h.has(w[ab]))throw new Error("A listener cannot be told about themselves. Remove that listener. If none remain, omit disclose.")
if(!w)throw new Error("Name the Character, NPC or Ego this fact is about.")
const y=(e=>bA+(e[bv]&&Number[be](e[bv].day)?e[bv].day:Number((/\bday\s+(\d+)/i[b0](String(e[bv]?.[aR]||e[bv]||""))||[0,1])[1]))+(e[aP]&&e[aP][ai]?bl+u(String(e[aP][ai])[bF]("#")[0][ar](/:/g,""),30):""))(e),b=150-t.kind[ac]-l[ac],v=Math.min(b-y[bF](",")[0][ac],Math.max(20,b-y[ac])),k=Math.floor(v/3),I=e=>e[ac]<=v?e:e[aN](0,k)+"…"+e[aN](k+1-v),$=I(c[ai])
if(s[aC](e=>e!==c&&I(e[ai])[ah]()===$[ah]()))throw new Error("Two speakers would have the same abbreviated name. Shorten the fact and retry.")
const M=t.kind+" from "+$+bO+l,C=y[aN](0,158-M[ac])+bO+M,N=e=>e[cx]()[ah]()[ar](/\.$/,"")[ar](/\bis (planning|aiming|intending|preparing) to\b/g,(e,t)=>({planning:"plans",aiming:"aims",intending:"intends",preparing:"prepares"}[t]+" to")),x=C[aN](0,-l[ac])
for(const t of d){const s=await S(game,e,t[ai],!1,n,t[ao])
if(!s)throw new Error(t[ai]+" needs a Character or NPC sheet to remember this.")
const o=[],c=await j(game,r(s),w),f=c[m(c,w,i[w[ab]])]
if(f?.told?.[aC](e=>e[aF](x)&&N(e[aN](x[ac]))===N(l)))continue
const u=p(c,w,[],{told:[C],former:i[w[ab]]},o)
if(o[ac])throw new Error(t[ai]+bO+o[b4](bp))
u&&a(s,u)}return{speaker:c[ai],listeners:d.map(e=>e[ai]),about:w[ak],kind:t.kind,fact:l,tell_them:"Play the disclosure now for these listeners."}}(game,s,e.disclose,b,O,T,e[b9]||{}),z=async()=>{for(const[e,t]of C[bf]())await e[a1]({relationships:t})
C.size&&await i(game,"Scene knows",null)}
if(W&&A&&!e.nothing&&!e[bu])return await z(),{disclosure:W,saves:C.size}
const D=async()=>{if(e[bu])return
await i(game,cm,o&&o.next||null)
const t=await a(game,b7)
t&&(!o||o[aP]?.[ai]===t.record?.[aP]?.[ai])&&await i(game,b7,{...t,record:{...t.record,facts:[]},since:Number(game.currentTurn||0)})}
if(A){if(e[bu])throw new Error("Use scene {live: true, bonds: [...]} for a change in this reply.")
return await z(),e.nothing&&await D(),{...W&&{disclosure:W,saves:C.size},written:J[ac]?J:null,not_written:null,next_call:null,run_again:null,tell_them:e.nothing?"Noted: nothing new in that scene. Play the scene.":"Nothing was sent. Use scene {nothing: true}, or give bonds or place_saw."}}for(const t of e[cD]||[]){if(_()){if(e[bu])throw new Error("Send one live bond at a time.")
P[cD][aA](t)
continue}const n="bond "+(t&&t.a||"?")+" & "+(t&&t.b||"?")+bO,r=t?.a?await S(game,w,t.a,!1,b):null,a=t?.b?await S(game,w,t.b,!0,b):null,i=u(t&&t.why,100),o=k(t&&t.change)
if(!r||!a){x[aA](n+((r?t.b:t&&t.a)||"one of them")+" has no Character or NPC file. Here: "+E[b4](bl)+bU)
continue}if(v(r,a)){x[aA](n+"name two different people.")
continue}if(e[bu]&&![r,a].every(e=>s[am][aC](t=>(!t.out||/^(down|unconscious|knocked|out cold|asleep|sleep|bound|tied|captur|held|stun|faint|beaten|surrender)/i[a3](String(t.out)[cx]()))&&"unseen"!==t[bI]?.how&&t[ao]?.[aa]===e[ab]))){x[aA](n+"use two people present in this scene.")
continue}if(!i){x[aA](n+"give why, what happened in a few words.")
continue}if(!Object[bf](o)[aC](e=>e||t[aL])){x[aA](n+'give change, e.g. "trust +1". With no score change, leave the bond out.')
continue}if(e[bu]&&!u(t[bL],160)){x[aA](n+"give the viewpoint owner’s first-person thought.")
continue}const c=e=>l?.[ao]?.[aa]===e[ab]
if(e[bu]&&c(r)){x[aA](n+"record the companion as a. The player supplies their own view.")
continue}const f=!e[bu]||!c(a)&&t.b_current&&null!=t[cE]?null==t[cE]?o:k(t[cE]):{}
if(e[bu]&&[...Object[bf](o),...Object[bf](f)][aC](e=>Math.abs(e)>1)){x[aA](n+"move each score by one point.")
continue}const d="ego"!==a[bs]&&Object.keys(f)[ac]>0,m=r[ab]+">"+a[ab],p=a[ab]+">"+r[ab],$=e[bu]&&h.has(m),M=e[bu]&&d&&h.has(p)
if(e[bu]){if($&&(!d||M)){N[aA](r[ak]+" & "+a[ak]+": already recorded this reply")
continue}if(t[aL]||!$&&g.has(m)||d&&!M&&g.has(p)){x[aA](n+"record one present-day bond change for this pair.")
continue}}const C={why:i,bond:t.bond,status:t[av],established:!0===t[aL]},A=$?null:I(await j(game,O(r),a),a,o,{...C,current:t[bL],former:e[b9]?.[a[ab]]},y),F=d&&!M?I(await j(game,O(a),r),r,f,{...C,current:t.b_current,former:e[b9]?.[r[ab]]},y):null
if(!A&&!F){N[aA](r[ak]+" & "+a[ak]+": already written")
continue}const L=e=>e&&!e.moved[ac]&&e.held[ac]
if((!A||L(A))&&(!F||L(F))){const e=[...new Set([...A?.held||[],...F?.held||[]])]
x[aA](n+e[b4](bl)+": pick another score, or leave the bond out.")
continue}const J=[],q=(e,t=[...e.moved,...e.held])=>t[ac]?co+t[b4](bl)+")":""
if(A){const t=L(A)
t||(T(r,A.rows),e[bu]&&g.add(m)),J[aA](r[ak]+aH+a[ak]+q(A)+(t?aV:""))}if(F){const t=L(F)
t||(T(a,F.rows),e[bu]&&g.add(p)),J[aA](a[ak]+aH+r[ak]+q(F)+(t?aV:""))}N[aA](J[b4]("; "))}if(N[aA](...J),e[bu]&&x[ac])throw new Error(x[b4](bE))
await z()
const R=P[cD][ac]
return e[bu]&&g.size&&await i(game,b6,{turn:game.currentTurn,pairs:[...h,...g]}),e[bu]||await((game,e,t)=>r(game,"jobs","Scene",t))(game,0,R?P:null),R||await D(),{done:N,bad:x,more:R,disclosure:W,saves:C.size,...t?{place:w[aP],time:w[bv]}:{}}}(game,JSON[br](e[bj]),e.public_scene)}})

