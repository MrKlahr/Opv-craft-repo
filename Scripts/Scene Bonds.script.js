// $craft {"referenceId":"01a250fa-c026-722d-a600-e826a0ff41f8","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="$referenceId",ac="length",ad="includes",af="filter",ag="fileTypeSlug",ah="toLowerCase",ai="operationAvailability",aj="name",ak="$name",al="stringify",am="people",an="Valor combat",ao="trackers",ap="Character",aq="file",ar="Player faction",au="replace",av="isPlayer",aw="status",ax="push",ay="active",az="character",aA="Promoted",aB="primaryFaction",aC="Join notices",aD="some",aE="startsWith",aF="entries",aG="available",aH=": the once list is full (8)",aI="flatMap",aJ="established",aK="find",aL="Open Get updates and take the Canon Calendar page.",aM=" about ",aN="slice",aO="person",aP="fields",aQ="place",aR="label",aS="vital_status",aT="captured",aU="situation",aV="relationships",aW="Away jobs",aX="Whereabouts & Task",aY=" — not written, pick another score",aZ="enemy",a$="NPC",a_="subject",a0="dead",a1="update",a2="test",a3="faction",a4="history",a5="partner",a6="npc",a7="fight",a8="scheduled",a9="Where now",ba="monster",bb="request",bc="string",bd=", ",be="roster",bf="Fight ID",bg="marks",bh="seen",bi="records",bj="isInteger",bk="findIndex",bl="values",bm="isArray",bn="member",bo="monsters",bp="Party",bq=". ",br="Day ",bs="parse",bt="time",bu=" ",bv="has seen is full: ",bw="flunky",bx="live",bz="$fileTypeSlug",bA="npc_type",bB="heard of",bC="New acquaintance",bD="player",bE="ally",bF="ship-compartment",bG="respect",bH="split",bI="concat",bJ="availability",bK="hidden",bL=": no file found",bM=": ",bN="join",bO="indexOf",bP="; real name: ",bQ="current",bR="factionTies",bS="wounded",bT=".",bU=" (",bV="accepted",bW="outcome",bX="Fight return",bY=" · ",bZ="fighters",b$="requires",b_="exec",b0="party",b1="ready",b2="Reserves",b3="neutralized",b4="count",b5="Split Party",b6="Shared foes",b7="trim",b8="; ",b9=" and ",cc="resolution_notes",cd="kinds",cf="Run Fight.",cg="respect +1",ch="Live bonds",ci="Scene cast",cj="former",ck="requires_people",cl="here",cm="permanent",cn="instead",co="missing",cp="preferred",cq="GM only. ",cr="Away isle",cs="Last hour",ct="Scene end",cu="$slug",cv="resolved",cw="side",cx="ship",cy="deployed",cz="Progress",cA=" and won",cB="trust +1",cC="every",cD="sort",cE="isSafeInteger",cF="world_changes",cG="#dc2626",cH="level",cI="Trouble",cJ="bonds",cK="b_change"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),r=a&&a[e]&&a[e][n]
return null==r?null:JSON[bs](JSON[al](r))}
async function a(game,e,n,a){const r=await t(game,!0),i={...r&&r[e]||{}}
if(null==a||""===a){if(!(n in i))return
delete i[n]}else i[n]=a
await r[a1]({[e]:i})}const r=(game,e)=>n(game,bg,e),i=(game,e,t)=>a(game,bg,e,t),s=e=>bi===e.kind&&"Vessel"===e[aR],o=e=>e[ao][aK](e=>"On Ship"===e[aj]),l=e=>e?.[aP]?.[aK](s)?.[aF]||[],c=e=>{const t=e&&e[bt]
return t&&Number[bj](t.day)?t.day:Number((/\bday\s+(\d+)/i[b_](String(t&&(t[aR]||t)||""))||[0,1])[1])},f=e=>String(e??"")[ah]().normalize("NFD")[au](/[\u0300-\u036f]/g,"")[au](/['’"]/g,"")[au](/[^\p{L}\p{M}\p{N}]+/gu,bu)[b7](),u=(e,t)=>{const n=String(e??"")[au](/\s+/g,bu)[b7]()
return n[ac]>t?n[aN](0,t-1).trimEnd()+"…":n},d=e=>String(e??"")[ah]()[au](/ \(heard of\)$/,"")[au](/[^\p{L}\p{M}\p{N}]+/gu,"-")[au](/^-|-$/g,"")
function h(e,t){if(!e||!t)return!1
const n=t[ab]||t[aa],a=t[cu]||t.slug,r=t[bz]||t[ag]
if(bc==typeof e){const r=e[bH]("#")[0]
return r===a||r===n||r===t.$id}const i=e[aa]||e[ab]
return n&&i?n===i:e===t||!!a&&(e.slug||e[cu])===a&&(!e[ag]||!r||e[ag]===r)}function m(e,t,n){let a=e[bk](e=>e&&h(e[aO],t))
if(a<0&&(a=e[bk](e=>function(e,t){return!(!e||!t)&&(e[aO]?h(e[aO],t):!!e[aj]&&d(e[aj])===d(bc==typeof t?t:t[ak]||t[aj]))}(e,t))),a<0&&n){const t=e[af](e=>e&&!e[aO]&&d(e[aj])===d(n))
1===t[ac]&&(a=e[bO](t[0]))}return a}function p(e,t,n,a,r){const i=(e||[])[aN](),s=a||{},o=e=>{r&&r[ax](e)},l=m(i,t,s[cj]),c=!!(t[ab]||t[aa]||t.slug||t[cu]),f=l<0?{...c?{person:t}:{},status:s.heard?bB:ay,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[l]},h=e=>String(e)[ah]()
let p=l<0&&(s.heard||s.met||!c)?1:0
l>=0&&!f[aO]&&c&&(f[aO]=t,p++)
const g=l>=0&&bB===f[aw]&&!s.heard&&(s.met||(n||[])[ac])
g&&(f[aw]=ay,p++)
const w=(l<0||g&&!(f[a4]||[])[ac])&&/^(Day \d+), ([^:]+): (.*)$/[b_](String((n||[])[0]||""))
w&&(f[a4]=[u(w[1]+bM+(/^met them\.?$/[a2](w[3])?"met at "+w[2]+bT:w[3][au](/\.$/,"")+bU+w[2]+")."),160)])
const y=String(f.knows_as||""),b=y[bH](bP)[0]||s[aj]||"",k=s.real?b&&d(b)!==d(s.real)?u(b,50)+bP+u(s.real,50):u(s.real,50):y||u(s[aj]||"",50)
k&&k!==y&&(f.knows_as=k,p++)
const v=(f.has_seen||[])[aN](),S=(f.told||[])[aN](),I=(n||[])[aN]()
for(const e of s[bh]||[]){const t=u(e,60)
if(t&&!v[aD](e=>h(e)===h(t))){if(v[ac]>=16){const e=v[bk](e=>/^move: /[a2](e))
if(e<0&&/^move: /[a2](t)){o(bv+t+" not kept")
continue}o(bv+v.splice(e<0?0:e,1)[0]+" dropped")}v[ax](t),p++}}let $=(f.learned||[])[aN](),M=(f.older||[])[aN]()
for(const e of s.told||[]){const t=u(e,160)
t&&!S[bI](M)[aD](e=>h(e)===h(t))&&(S[ac]>=8&&M[ax](S.splice(Math.max(0,S[bk](e=>/: secret from /[a2](e))),1)[0]),S[ax](t),p++)}for(const e of I){const t=u(e,160)
if(t&&!$[bI](M,S)[aD](e=>h(e)===h(t)))for($[ax](t),p++;$[ac]>8;)M[ax]($.shift())}for(;M[ac]>60;){let e=M[bk]((e,t)=>t+1<M[ac]&&e[ac]+M[t+1][ac]+3<=300)
e<0&&(e=0),M.splice(e,2,u(M[e]+" | "+M[e+1],300))}return p?(f[aj]=t[ak]||t[aj]||f[aj]||s[aj],v[ac]&&(f.has_seen=v),S[ac]&&(f.told=S),$[ac]&&(f.learned=$),M[ac]&&(f.older=M),l<0?i[ax](f):i[l]=f,i):null}const g=["trust","affection","respect","fear","obligation"],w=["active","strained","hostile","distant","ended"],y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=e=>"fear"===e||"obligation"===e?0:-5,k=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
function v(e){const t={}
if(e&&"object"==typeof e){for(const n of g)null!=e[n]&&Number.isFinite(Number(e[n]))&&(t[n]=Math.round(Number(e[n])))
return t}const n=String(e||"")[ah]()
for(const e of g){const a=new RegExp(e+"\\s*[:=]?\\s*(?:to\\s*)?([+-]?\\s*\\d+|up|down)")[b_](n)||new RegExp("([+-]\\s*\\d+)\\s*(?:to\\s*)?"+e)[b_](n)
a&&(t[e]="up"===a[1]?1:"down"===a[1]?-1:Number(a[1][au](/\s/g,"")))}return t}async function S(game,e,t,n,a,r){const i=f(t)+(n?"|e":"")
if(a.has(i))return a.get(i)
const s=(e[am]||[])[aK](e=>e&&e[aq]&&f(e[aj])===f(t)),o=r?.[ag]||s?.[aq]?.[ag]
let l=null
for(const e of a6===o?[a$]:az===o?[ap]:n?[ap,a$,"Ego"]:[ap,a$]){try{l=await game.files(e).get(r||(s&&o?s[aq]:t))}catch(e){l=null}if(l)break}return a.set(i,l),l}const I=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,$=e=>(e||[])[aI](e=>String(e)[bH](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[a2](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),I[a2](e)&&!/^Day \d+: fought /[a2](e)?3:0)}})
function M(e,t,n,a,r){const i=(e||[])[aN](),s=m(i,t,a[cj]),o=s<0?{person:t,status:ay,history:[]}:{...i[s],history:(i[s][a4]||[])[aN]()}
o[aO]||(o[aO]=t),bB===o[aw]&&(o[aw]=ay),o[aj]=t[ak]
const l=s<0||!o.bond&&g[cC](e=>!o[e])&&!o[bQ],c=a[aJ]?a.why:r+bM+a.why,f=$(o[a4])[aD](e=>(b8+e.text+b8)[ad](b8+c+b8)||e.moved[ac]&&e.text[aE](c+bU))
if(f&&!a[a7]&&(!a[aJ]||!g[aD](e=>void 0!==n[e]&&y(n[e],b(e),5)!==(o[e]||0))))return null
const d=[],h=[],p=[]
for(const e of g){const t=o[e]||0,r=void 0===n[e]?t:a[aJ]?y(n[e],b(e),5):l?y(n[e],Math.max(-2,b(e)),2):y(t+y(n[e],-1,1),b(e),5)
r!==t?(d[ax](e+bu+t+"->"+r),p[ax](e+(r>t?" +":bu)+(r-t))):n[e]&&!a[aJ]&&(n[e]>0?t>=5:t<=b(e))&&h[ax](e+" already "+t),o[e]=r}a.bond?o.bond=u(a.bond,80):o.bond||(o.bond=bC),o[aw]=w[ad](a[aw])?a[aw]:o[aw]||ay
const k=u(a[bQ],160)
k&&(o[bQ]=k)
const v=a[aJ]||a[a7]?"":p[bN](bd)
return o[a4]=f?o[a4]:function(e,t){let n=[...e||[],t]
for(;n[ac]>3;){const e=$(n[aN](0,2))[cD]((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e.text)[bN](b8)
for(;t()[ac]>600&&e[1]?.dated;)e.splice(e[bO](e[af](e=>e.dated)[cD]((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aN](0,600),...n[aN](2)]}return n}(o[a4],c+(v&&bU+v+")")),s<0?i[ax](o):i[s]=o,{rows:i,moved:d,held:h}}const C=e=>new Map(e[af](e=>e[aq]?.[aa]).map(e=>[e[aq][aa],e[aj]]))
async function N(game,e,t,n,a){const r=[],i=[]
let s=1
for(const o of n){const n=o?.[aO]&&!o[aj]&&i[ac]<4&&o[aO][aa],l=n&&(a?.get(n)||s-- >0&&(await game.files({npc:a$,ego:"Ego"}[o[aO][ag]]||ap).get(o[aO]))?.$name)
if(!l){r[ax](o)
continue}const c={...o,name:l,bond:o.bond||bC,status:w[ad](o[aw])?o[aw]:ay,history:o[a4]?.[ac]?o[a4]:[t+": Met "+l+bT]}
for(const e of g)c[e]=Number.isFinite(c[e])?c[e]:0
r[ax](c),i[ax](e[ak]+"'s row about "+l+" filled")}return{rows:r,filled:i}}async function j(game,e,t){if(!t[ab]||e[aD](e=>h(e[aO],t)))return e
const n=e[af](e=>e[aO]?.[aa]&&e[aO].slug===t[cu]&&e[aO][ag]===t[bz])
if(1!==n[ac])return e
const a=n[0],{referenceId:r,fileTypeSlug:i}=a[aO]
return await game.files(a6===i?a$:"ego"===i?"Ego":ap).get({referenceId:r,fileTypeSlug:i})?e:e.map(e=>e===a?{...e,person:t}:e)}const x=e=>[az,a6][ad](e[aq]?.[ag])
function P(e,t){const n=e.ref,a=n?.[aa]||n?.[aq]?.[aa]||n?.[aq]
return a?a===t[aq]?.[aa]:n?.[aj]?.[ah]()===t[aj][ah]()}async function O(game,e,t,n){const a=await j(game,e[aV]||[],t),r=a[m(a,t)]?.once||[],i=n?.[aE]("f@")?r[af](e=>!e[aE]("f@")):r
return{rows:a,kept:i,paid:r[ad](n),full:i[ac]>=8}}function T(e){let t=2166136261
for(const n of String(e||"")[au](/\s+/g,bu)[b7]())t=Math.imul(t^n.codePointAt(0),16777619)
return(t>>>0).toString(36)}async function _(game,e){const t=(e,t)=>({tell_them:e,next_call:null,run_again:null,...t}),n=e=>t(e+" No affiliation changed."),a=await game.currentState.get(),s=Number[cE](a[bt]?.day)?a[bt].day:Number((/\bday\s+(\d+)/i[b_](String(a[bt]?.[aR]||a[bt]||""))||[0,0])[1]),o=e.auto||s
if(!o||a[ao][aD](e=>an===e[aj]))return n("Check recruitment after the fight and once the day is known.")
const l=await game.files("Lore").get("Canon Calendar"),c=e=>new RegExp("```"+e+"\\s*([\\s\\S]*?)```")[b_](l?.content||"")?.[1]
let f,d
try{f=JSON[bs](c("state")),d=Object[bl](JSON[bs](c("json"))).flat()[af](e=>e[1]<=o)[ac]-1}catch{return n(aL)}const h=f?.recruitments
if(!Array[bm](h)||4!==h[ac]||h[aD](e=>!Array[bm](e)||6!==e[ac]||bc!=typeof e[0]||!e[0][b7]()))return n(aL)
const m=e.event[b7](),p=h[aK](e=>e[0]===m)
if(!p||d<0)return n("Use the exact recruitment event on the current Canon Calendar.")
const g=await game.files("World Event").get(m)
if(!g||g[ak]!==m)return n("The recruitment event is missing.")
if(![a8,ay][ad](g[aw]))return n(m+" is already "+g[aw]+bT)
const w=g[cF]?.[0],y=g[ck]?.[0],b=(e,t)=>e&&t&&(e[aa]?e[aa]===(t[ab]||t[aa]):e.slug?e.slug===(t[cu]||t.slug):e[aj]&&e[aj][ah]()===t[ak]?.[ah]())
if((y?.slug||null)!==p[4]||g[a_]?.slug!==p[2]||g.factions?.[0]?.slug!==p[3]||1!==g[cF]?.[ac]||"joins_faction"!==w.change||!w.primary||!b(w[az],g[a_])||!b(w[a3],g.factions[0])||!g.causes?.[ac]||g.world_changes_applied)return n("Check the recruitment event and its participants before deciding.")
const[k,v]=await game.files("Character").getMany([g[a_],...y?[y]:[]]),S=await game.files("Faction").get(w[a3])
if(!b(g[a_],k)||!b(w[a3],S)||y&&!b(y,v))return n("Check the missing participant or faction.")
const I=p[5]&&await game.files("Faction").get(p[5])
if(p[5]&&I?.[cu]!==p[5])return n("Check the previous faction.")
const $=await r(game,a9)||{},M=a[ao][aK](e=>bp===e[aj])?.[aP]||[],C=[k,v][af](Boolean),N=C.map(e=>{const t=a[am][aK](t=>b(t[aq]?.[aa]?t[aq]:t,e)),n=t?.[av]||M[aD](t=>ar!==t[aR]&&t[aF]?.[aD](t=>b(t.ref,e))),r=$.at?.[e[ab]],i=$[a0]?.[e[ak]]?a0:t?.out?"out":e[aS]&&"alive"!==e[aS]?e[aS]:e[ai]||aG
return{name:e[ak],id:e[ab],player:!!t?.[av],party:!!n,here:!!t,availability:i,at:t?a[aQ]?.[aj]||"present":r?.[0],recorded:r,faction:e[aB]?.slug,situation:u(e[aU],200),history:T(JSON[al]([e.notes,e[aU],e[aV]?.[af](e=>C[aD](t=>b(e[aO],t)))]))}}),j=S[be]||[],x=k[bR]||[],P=j[aD](e=>b(e[bn],k)),O=x[aD](e=>b(e,S)),_=b(k[aB],S),A=I?.[be]||[],E=A[aD](e=>b(e[bn],k)),L=M[aD](e=>ar===e[aR]&&e[aF]?.[aD](e=>b(e.ref,S))),F=g.causes[aN](0,5).map(e=>u(e.condition,200)+bU+e[aw]+")"),J={event:m,day:s,requires:F,party:N,faction:S[ak],enrolled:P,tied:O,primary:_},q=T(JSON[al]([J,g.causes,L,E,S[aw],v&&S.boss,k[bR]])),W=v?.[ak]||S[ak],[D,R]=N,z=N[aD](e=>aG!==e[bJ])||S[aw]&&ay!==S[aw]||g.causes[aD](e=>"intact"!==e[aw])?"A participant or a required condition is unavailable.":!v||b(v[aB],S)&&b(S.boss,v)?_||!k[aB]||b(k[aB],I)?D[bD]&&!_?"Let the player choose first. Record their chosen primary faction before confirming their own membership.":!D[b0]||_||L||R?.[bD]?"":"Respect the player's existing crew and choice.":"Check the recruit's current commitment.":"The captain no longer represents that crew.",G=!_&&R&&(R[b0]&&!R[cl]&&!D[b0]||D[cl]!==R[cl]||!D[cl]&&D.at&&R.at&&D.at!==R.at&&![D.at,R.at][aD](e=>"crew"===e||e[aE]("with ")))&&"The live records put the travelers apart. Establish their meeting first."
if(e.auto&&!_){const t=a[ao][af](e=>/^(Split Party|Guests aboard)$/[a2](e[aj]))[aI](e=>e[aP]||[])[aI](e=>e[aF]||[]),n=M[aK](e=>ar===e[aR])?.[aF]?.[0]?.ref,r=n&&!L?await game.files("Faction").get(n[aa]||n[aq]?.[aa]||n[aj]):null,i=e=>t[aD](t=>b(t.ref,C[e]))||r?.[be]?.[aD](t=>b(t[bn],C[e])),s=D[b0]&&!D[bD]&&!e.no&&(L||R?.[bD]),o=!s&&C[aK](e=>{const t=$.states?.[e[ab]]?.[0]||f.base?.[e[ab]]?.[0]
return t&&T(e[aU]||"")!==t}),l=!e.changed&&!z&&!G&&!o&&(!v||R?.[cl]&&!R[bD])&&D[cl]&&!D[bD]&&!D[b0]&&!i(0)&&!i(1)&&!e.no,c=!e.changed&&!z&&s||l&&e.told,u=!c&&N[aK]((e,n)=>e[b0]||e[cl]||t[aD](e=>b(e.ref,C[n]))||r?.[be]?.[aD](e=>b(e[bn],C[n]))),d=N[aK](e=>aG!==e[bJ]),h=u?u[aj]+" is with the player":d?d[aj]+" is "+d[bJ]:e.changed||z&&"the records speak against it"||(o?"play changed where "+o[ak]+" stands":"")
if(c&&(e.near=1),h)return{why:h,would:l,bar:z||G,reviewed:q,who:k[ak],target:v?.[ak]||S[ak]}}e.auto&&Object.assign(e,{reviewed:q,met:!0,accepted:!0,outcome:_?k[ak]+" belongs to the "+S[ak]+bT:v?k[ak]+" met "+v[ak]+" and joined the "+S[ak]+bT:"The "+S[ak]+" accepted "+k[ak]+bT})
const V=e=>t(e+" Keep this choice open unless both sides agreed or it is permanently impossible.",{review:{...J,reviewed:q},next_call:"For a final decision, run World Update with recruit "+JSON[al]({event:m,reviewed:q})+". Inside recruit choose one option. For a confirmed join, add met true, accepted true and outcome describing the meeting and agreement. For permanent refusal or impossibility, add only permanent true and instead explaining why. Name "+k[ak]+b9+W+" in either account. Otherwise stop."})
if(!1===e[bV]&&!e[cm]){const e=await r(game,aC)||{}
return(e[m]||={}).no=1,await i(game,aC,e),t(k[ak]+" has not joined. The choice stays open.")}if(e.reviewed!==q)return V("Check the meeting, freedom to choose and both decisions, including any offscreen encounter.")
const B=e=>bu+e[ah]()[au](/[^\p{L}\p{M}\p{N}]+/gu,bu)[b7]()+bu,U=v?"":W[au](/s$/,""),H=e=>e[ah]()[ad](k[ak][ah]())&&(e[ah]()[ad](W[ah]())||!!U&&B(e)[ad](B(U))),K=e=>V("The "+e+" must name "+k[ak]+b9+W+bT)
if(e[cm]&&H(u(e[cn],400))&&!e[bV]&&!e.met&&!e[bW]&&!_)return await g[a1]({status:"diverged",resolution_notes:(g[cc]||"")+"\nDay "+o+bq+u(e[cn],400)}),t("Recorded the alternative to "+m+bT,{diverged:m})
if(e[cm]&&e[cn]&&!e[bV]&&!e.met&&!e[bW]&&!_)return K("text in instead")
const Z=u(e[bW],400)
if(e[cn]||!e.met||!e[bV])return V("No confirmed meeting and mutual acceptance on record.")
if(!e.auto&&!H(Z))return K(bW)
if(!e.auto&&(z||G))return n(z||G)
const Q={}
if(!_){Q[aB]=w[a3]
const t=k[ab],n=$.states?.[t]||[f.base?.[t]?.[0]||"",-1],a=n[0],r=k[aU]||"",i=br+o+bq+Z,s=T(r)===a?i:i+bu+r
!(e.auto&&n[1]>d)&&s[ac]<=500&&s[b7]()[bH](/\s+/)[ac]<=50&&!r[ad](Z)&&(Q[aU]=s),T(r)!==a?n[0]="played":Q[aU]&&(n[0]=T(Q[aU])),n[2]||=f.base?.[t]?.[2]||aG,n[3]=S[cu],($.states||={})[t]=n,($.joinDay||={})[t]=o,E&&await I[a1]({roster:A[af](e=>!b(e[bn],k))})}const X=_?x:x[af](e=>!b(e,I));(!O||X[ac]<x[ac])&&(Q[bR]=O?X:[...X,w[a3]]),w.rank&&!k.rank_held&&(Q.rank_held=e.auto&&$.owed?.[k[ab]]||w.rank),Object.keys(Q)[ac]&&await k[a1](Q),P||await S[a1]({roster:[...j,{member:g[a_]}]}),_||(!v||D[b0]||D.recorded?.[1]>d||(($.at||={})[k[ab]]=["crew",d]),await i(game,a9,$))
const Y=_?s:o
return await g[a1]({status:cv,last_fired_day:Y,world_changes_applied:!0,resolution_notes:(g[cc]||"")+"\nDay "+Y+bq+Z}),t("Recorded "+k[ak]+" with "+S[ak]+" on Day "+Y+bT,{joined:m,news:!_&&!e.near&&Z,go:e.near&&L&&!D[b0]&&k[ak]})}const A=e=>Number[cE](e)&&e>=0
function E(e){const t=e?.[aR]??e,n=bc==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b_](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ah]()?12:0))
const r=60*(24*+n[1]+a)+ +n[3]
return A(r)?r:null}async function L(game,e,t){const n=await r(game,"Cleared Flunkies")
return n?.[aQ]===(e=>e[aQ]?.[aq]?.[aa]||e[aQ]?.[aj]||JSON[al](e.travel||null))(e)&&n[a7]===(e=>e?.[aP][aK](e=>bf===e[aR])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const F=e=>String(e||"")[b7]()[au](/ +\d+$/,""),J=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][ad](e),q=e=>((e[ao]||[])[aK](e=>bp===e[aj])?.[aP]||[])[af](e=>bi===e.kind&&ar!==e[aR])[aI](e=>e[aF]||[]).map(e=>String(e.ref?.[aj]||"")[ah]())[af](Boolean),W=(e,t,n=t[aq]?.[aj])=>[t[aj],n][aD](t=>t&&e[ad](String(t)[ah]())),D=e=>new Set(q(e)),R=(e,t)=>e[av]||bE===e[cw]||aZ!==e[cw]&&(t.has(z(e[aj]))||t.has(z(e[aq]?.[aj]))),z=e=>String(e||"")[ah](),G=e=>z(F(e)),V=[[1,"Hired Thug","flunky"],[2,"Bandit","flunky"],[2,"Pirate Deckhand","flunky"],[2,"Town Guard","flunky"],[4,"Smuggler","flunky"],[5,"Castle Guard","flunky"],[5,"Pirate Raider","flunky"],[6,"Hired Blade","flunky"],[6,"Pirate Gunner","flunky"],[8,"Slave Catcher","flunky"],[10,"Seasoned Pirate","flunky"],[12,"New World Pirate","flunky"],[13,"Veteran Enforcer","flunky"]],B=(e,t)=>[e.seat,...e.locations||[]][aD](e=>"location"===e?.[ag]&&e[aa]===t),U=(e,t)=>t?.[a3]?.[aa]===e[ab]&&[e.flagship,...e.ships||[]][aD](e=>e?.[aa]===t[ab]),H=e=>e&&Number[bj](e.capacity)?y(e.capacity,0,24):24,K=(e,t)=>{const n=t?.jobs?.[bX],a=e[aQ]?.[aq]?.[aa]
return a&&n?.at===a&&!n.c?n.back:a},Z=e=>ba===(e[aq]||e.of)?.[ag]&&(e[aq]||e.of)[aa],Q=(e,t,n)=>!e[av]&&aZ===e[cw]&&!n?.[e[aj]]&&t[ad](Z(e)),X=e=>ay===e[aw]
function Y(e,t,n){const a=e=>null!=n&&null==E(e)?function(e){const t=e%1440,n=Math.floor(t/60)
return br+Math.floor(e/1440)+bd+(n%12||12)+":"+String(t%60).padStart(2,"0")+bu+(n<12?"am":"pm")}(n):e,r=e[bS][af](e=>null==n||n-(E(e[bt])??n)<1440).map(e=>({...e,time:a(e[bt])})),i=Math.min(e[b1]+e[bS][ac]-r[ac],Math.max(0,t-e[co][ac]-r[ac]))
return{...e,ready:i,wounded:r,missing:e[co].map(a)}}async function ee(game,e,t,n,a){const r=K(e,t)
if(!r)return
const i=e[aQ][aq],s=t?.[bg]?.[b2]||{}
let o
if(bF===i[ag]){const e=await game.files("Ship Compartment").get(i)
if(!e?.[cx])return
if(o=await game.files("Ship").get(e[cx]),!o||o[ab]!==e[cx][aa])return}else cx!==i[ag]&&r===i[aa]||(o=await game.files("Ship").get(r))
const l=o?.[ab]||r
if(!n){const i=a[af](e=>{return e.of&&(t=e[aj],/\bpirates$/i[a2](F(t)))
var t}),c=Object[bl](s)[af](e=>e.site===l),f=c[af](n=>e[am][aD](e=>Q(e,n[cd],t[bg]?.[aA]))||a[aD](e=>n.names[ad](z(e.of||e[aj]))||n[cd][ad](e.of))),u=o?.[a3]||1===f[ac]&&f[0].owner||1===i[ac]&&F(i[0][aj])||1===c[ac]&&c[0].owner
n=u?await game.files("Faction").get(u):await async function(game,e,t,n,a){const r=e[am][af](e=>aZ===e[cw]&&!e.out&&Z(e)&&!t?.[bg]?.[aA]?.[e[aj]]&&a[aD](t=>z(t[aj])===z(e[aj])))
if(!r[ac])return
const i=n===e[aQ][aq][aa]?e[aQ][aj]:t.jobs[bX][aj],s=await game.files("Lore").get("Script Data - Factions"),o=[]
for(const e of String(s?.content||"")[bH]("\n")){const t=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[b_](e)
t&&t[3][bH](bd)[aD](e=>e[aE](i+bU)&&e.endsWith(")"))&&o[ax](t[2])}if(1!==o[ac])return
const l=await game.files("Faction").get(o[0])
return l&&B(l,n)&&l[bo]?.[aD](e=>r[aD](t=>Z(t)===e[aa]))?l:void 0}(game,e,t,r,a)}if(!n?.[bo]?.[ac]||(o?!U(n,o):!B(n,l)))return
const c=n[ab]+"|"+l,f=n[bo].map(e=>e[aa])[af](e=>e&&!J(e))
if(!f[ac])return
const u=H(o)
return{key:c,faction:n,r:Y(s[c]||{owner:n[ab],site:l,ship:!!o,ready:u,wounded:[],lost:0,missing:[]},u,E(e[bt])),kinds:f,enabled:X(n)&&(!o||0!==o.hull)}}async function te(game,e,n,a,r,i){const{key:s,r:o,kinds:l,enabled:c}=a,f=n?.[bg]||{},u={key:s,at:e[aQ][aq][aa],home:K(e,n),enabled:c,before:r[af](e=>e.out).map(e=>e[aj])},d=n||await t(game,!0)
return await d[a1]({marks:{...f,Muster:u,Reserves:{...f[b2],[s]:{...o,kinds:l,names:i}}}}),u}async function ne(game,e,t,n,a){const r=e[ao][aK](e=>an===e[aj]),i=e[am][bI](await L(game,e,r))[af](e=>Q(e,a[cd],t[aA])&&!n.before[ad](e[aj]))[ac]
return{used:i,free:n.enabled?Math.max(0,a[b1]-i):0}}async function ae(game,e,t){if(!t?.[aa])return!1
const n=e=>[a0,aT,b3,"defected"][ad](e)
if(e[be]?.[aD](e=>e[bn]?.[aa]===t[aa]&&n(e[aw])))return!0
const a=await game.files(a6===t[ag]?a$:ap).get(t)
return n(a?.[ai])||a0===a?.[aS]}let re={}
const ie=e=>{const t=(e=>String(e??"")[ah]().normalize("NFD")[au](/[\u0300-\u036f'’"]/g,"")[au](/[^\p{L}\p{M}\p{N}]+/gu,"-")[au](/^-|-$/g,""))(e)
return re[t]||t},se={2:1,5:1,10:3,20:5},oe=e=>e<=3?2:e<=7?5:e<=14?10:20
function le(e,t){const n=e=>String(e||"")[ah]().match(/[\p{L}\p{M}\p{N}]+/gu)||[],a=n(e),r=n(t),[i,s]=a[ac]<r[ac]?[a,r]:[r,a]
return i[ac]>0&&i[cC](e=>s[aD](t=>((e,t)=>e===t||e[ac]>=4&&t[ac]>=4&&(t[aE](e)||e[aE](t)))(e,t)))}const ce=[[20,/\b(hunt|hunting|expedition|voyage|another (?:town|island|village))\b/],[10,/\b(search|searching|look for|looking for|find|finding|track|tracking|trade|trading|sell|selling|bargain|bargaining|infiltrat\w*|sneak\w*|spy|spying|steal\w*|rescu\w*|train|training|repair\w*|build(?:ing)? (?:a|an|the|up)|investigat\w*)\b/],[2,/\b(buy|buying|shop|shopping|fetch|fetching|deliver\w*|carry|carrying|message|errand|bring|bringing|collect\w*|cook|cooking)\b/],[5,/\b(guard\w*|watch\w*|scout\w*|ask|asking|heal\w*(?! from)|treat\w*|patrol\w*|lookout|protect\w*|working|studying|research\w*|follow\w*|shadow\w*)\b/]],fe=/\b(captive|captured|prisoner|imprisoned|jail\w*|custody|cell|tied|held|chained|locked|kidnapped|caught|arrest\w*|unconscious|wounded|injured|hurt|cornered|dead)\b/,ue=/\b(captur\w*|captiv\w*|prison\w*|chain\w*|hostages?|cage\w*|cells?|brig|dungeon|taken|trapped|shackle\w*|abducted|restrained|bound(?! for)|gagged|surrounded|detain\w*|\w*cuff(s|ed)|enslav\w*|slaves?|execut\w*|confined)\b/
function de(e,t,n,a){const r=f(e),i=r+bu+f(t),s=e=>{const t=r.search(e)
return t<0?1e9:t},[o,l]=ce.map(([e,t])=>[e,s(t)]).reduce((e,t)=>t[1]<e[1]?t:e)
if(s(fe)<l)return 0
if(a)return a
const c=n[aD](e=>e&&i[ad](e))||/\b(the|our|on|crew s|crews) (ship|deck)\b/[a2](i)
return 1e9===l||c&&/\b(guard\w*|watch\w*|mind\w*|stay\w*|wait\w*|keep\w*|rest\w*)\b/[a2](r)?0:o}const he=e=>{const t=f(e)
return/\b(sneak\w*|spy|spying|infiltrat\w*|shadow\w*|tail\w*|follow\w*|steal\w*)\b/[a2](t)?"stealth":/\b(ask|asking|talk\w*|trade|trading|sell|selling|bargain\w*|rumou?rs?|message|buy|buying|persuad\w*)\b/[a2](t)?"empathy":/\b(carry|carrying|build\w*|haul\w*|climb\w*|hunt|hunting|train|training|rescu\w*|chas\w*)\b/[a2](t)?"athletic":/\b(repair\w*|research\w*|study\w*|read\w*|heal\w*|treat\w*|chart\w*|investigat\w*)\b/[a2](t)?"knowledge":"observation"}
export default defineScript({visibility:"gm",description:"Run Meet with scene instead. Internal to Meet, Fight and World Update. Saves relationship and recruitment changes. Takes no input from the GM.",input:{by:{type:"string"},request:{type:"string"},public_scene:{type:"boolean",optional:true}},async run(e,{game}){if("f5x"===e.by)return async function(e,r){if("f5x"!==e.by)return async function(game,e=cf){throw new Error((await t(game))?.[a7]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(r.game)
const i=r.game,s=i.currentState,o=[0,0,0],l=new Map,game={currentState:{get:()=>s.get(),turnOrder:()=>s.turnOrder(),update:(...e)=>(o[0]++,s[a1](...e))},files:e=>{const t=i.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+"|"+(n[aa]||n.slug||n[aj]||n),i=r&&l.get(r)
if(i)return i
o[1]++
const s=await t.get(n,a)
return r&&s&&l.set(r,s),s},getMany:(e,...n)=>(o[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=l.get("pc")||(o[1]++,await i.playerCharacter())
return e&&l.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},c=await(async(e,r)=>{const i=JSON[bs](e[bb])
return i.zone?async function(game,{zone:e,clear:t},n){const a={signal:e}
let r
try{r=JSON[bs](e)}catch{return a}if(!r?.at||!r[a7]||r.zone&&!Array[bm](r.zone)||t&&!r.zone?.[ac])return a
const i=r.spots
let s
if(!t){if(!Array[bm](i)||!i[ac]||i[ac]>2||i[aD](e=>!/^([A-Z]+)[1-9]\d*$/[a2](e))||new Set(i).size!==i[ac])return a
const e=await game.currentState.get(),t=await game.currentState.turnOrder(),n=e[ao][aK](e=>an===e[aj])
if(e[aQ]?.[aq]?.[aa]!==r.at||!e.map?.grid||e.map.isParentMap||n?.[aP][aK](e=>bf===e[aR])?.text!==r[a7]||t?.tracker!==n[aj])return a
if(s=r.due-t.round,!Number[bj](s)||s<1)return a}try{const e=await game.files("Location").get(r.at)
if(e?.[ab]!==r.at)return a
n[1]++
const o=await e.map()
if(!o?.ownMap)return a
const l=o.areas||[],c=l[af](e=>!e[aq]&&!e.exit&&!e.image&&!e.locked&&cG===e.color&&r.zone?.[aD](t=>t.id===e.id&&t[aj]===e[aj]&&t.square===e.center?.square))
if(t)return c[ac]&&await e.updateMap({areas:Object.fromEntries(c.map(e=>[e.id,null]))}),a
if(!o.grid)return a
const f=e=>e+bY+s+(1===s?" round":" rounds"),u={},d=[]
for(const e of i){const t=c[aK](t=>t.center.square===e),n=f(e)
t?t[aj]!==n&&(u[t.id]={name:n}):l[aD](e=>e[aj]===n)||d[ax]({kind:"area",name:n,squares:[e],color:cG})}if(!d[ac]&&!Object.keys(u)[ac])return a
const h=(await e.updateMap({...d[ac]&&{add:d},...Object.keys(u)[ac]&&{areas:u}})).areas[af](e=>c[aD](t=>t.id===e.id)||!l[aD](t=>t.id===e.id)).map(e=>({id:e.id,name:e[aj],square:e.center.square}))
return{signal:JSON[al]({...r,zone:h})}}catch(e){if(!["LOCKED","NOT_OWN_MAP","REFERENCE_NOT_FOUND","SCHEMA_VALIDATION"][ad](e.code))throw e
return a}}(r.game,i,r.spent):i.ff?async function(game,e){const t=await game.currentState.get(),r=t[ao][aK](e=>an===e[aj])?.[aP][aK](e=>bf===e[aR])?.text
if(!r)return{card:"",said:"",turned:0}
const i=await n(game,a7,"ff"),s=i?.id===r?i:{id:r,n:{}},o={...s.n},l={...s.p},c=[...s.t||[]],f=[]
for(const[t,n,a]of e.r||[])/hit$/i[a2](n)?f[ax]([t,e.ff]):a&&(l[a]=[t,e.ff])
const u=await game.playerCharacter()
for(const[e,t]of Object[aF](l))u?.scene_state?.card_marks?.[ad]("roll:"+e)&&(f[ax](t),delete l[e])
const d=[],h=[],p=q(t),g=await n(game,bg,aA)||{},w=e=>!e[aq]&&!g[e[aj]]&&(e.of?.[aa]||e.of?.[aj])
for(const[e,n]of f){const a=t[am][aK](t=>t[aj]===e),r=a&&w(a),i=r||e,s=o[i]||[]
if(!a||s[ad](n))continue
o[i]=[...s,n]
const l=o[i][ac]<2?[]:t[am][af](e=>(r?w(e)===r&&bE===e[cw]:e===a)&&!e.out&&aZ!==e[cw])
if(!l[ac])continue
const f=a[aq]||g[e]?.id,b=f&&await game.files(az===a[aq]?.[ag]?ap:a$).get(f),k=b?.[aV]||[],v=y(Math.trunc(k[m(k,u)]?.trust||0),-5,5),S=l.map(e=>e[aj])[bN](bd),I=1===l[ac],{total:$}=await game.roll("1d10"+(v<0?v:"+"+v),{reason:S+": loyalty + trust "+v,kind:"chance"}),M=$>=6
if(d[ax](S+": loyalty "+($-v)+" + trust "+v+" = "+$+bq+S+(M?I?" stays.":" stay.":I?" turns on you.":" turn on you.")),M)continue
await game.currentState.update({people:Object.fromEntries(l.map(e=>[e[aj],{side:aZ}]))}),h[ax](S+(I?" has turned: an enemy now.":" have turned: enemies now."))
const C=I&&p[aK](e=>W([e],l[0]))||""
c[ax]({names:l.map(e=>e[aj]),row:C,say:I?S+" turned on you in the fight. "+(C?"If "+S+" leaves the party, run Challenge Shift. If "+S+" stays, set ":"If "+S+" stays with you, set ")+S+"'s side back to ally.":S+" turned on you in the fight. If they stay with you, set each side back to ally."})}await a(game,a7,"ff",{id:r,n:o,p:l,t:c})
const b=d.map(e=>bu+e)[bN]("")
return{card:b,said:b+h.map(e=>bu+e)[bN](""),turned:h[ac]}}(r.game,i):async function(game,{encounter:e,cast:n,join:a,call:r}){const i=await game.currentState.get(),s=await t(game)
if(r)return async function(game,e,t,{owner:n,site:a,kind:r}){const i=await game.files("Faction").get(n)
if(i?.[ab]!==n||!X(i)||K(e,t)!==a||!B(i,a))return{}
const s=await ee(game,e,t,i,[])
if(!s?.enabled||s.r[cx]||s.r.site!==a||s.r.owner!==n)return{}
const o=t?.[bg]||{},l=o.Muster
if(l&&(l.key!==s.key||!l.enabled||l.at!==e[aQ]?.[aq]?.[aa]||l.home!==a))return{}
const{kinds:c,r:f}=s,u=e[am][af](e=>Q(e,c,o[aA])),{free:d}=await ne(game,e,o,l||{enabled:!0,before:u[af](e=>e.out).map(e=>e[aj])},{...f,kinds:c})
if(!d||r&&!c[ad](r))return{}
const h=(await game.files("Monster").getMany(r?[r]:c[aN](0,6))).filter(Boolean).find(e=>bw===e[bA]&&!e.members?.[ac]&&e.home?.[aD](e=>e[aa]===a))
return!h||r&&h[ab]!==r||f[bS][aD](e=>e.id===h[ab]&&G(e.token)===z(h[ak]+" patrol"))?{}:(r&&!l&&await te(game,e,t,s,u,f.names||[z(h[ak])]),{id:h[ab],name:h[ak],free:d})}(game,i,s,r)
if(a)return async function(game,e,t,{id:n,name:a,count:r}){const i=t?.[bg]||{}
let s=i.Muster,o=i[b2]?.[s?.key]
const l=e[am][aK](e=>z(e[aj])===z(a))
if(l&&(bE===l[cw]||l[av]||l[aq]&&ba!==l[aq][ag]||i[aA]?.[l[aj]]))return{}
const c=e[ao][aK](e=>an===e[aj])
if(J(n)){const t=e[am][bI](await L(game,e,c)),a=Math.max(0,3-t[af](e=>Z(e)===n)[ac])
return!r&&l?{}:{limit:Math.min(r||1,a)}}if(!o||s.at!==e[aQ]?.[aq]?.[aa]){const r=await ee(game,e,t,null,[{name:a,of:n}])
if(!r?.[cd][ad](n))return{}
o={...r.r,kinds:r[cd]}
const l=e[am][af](e=>Q(e,o[cd],i[aA]))
s=await te(game,e,t,r,l,o.names||[])}if(!o[cd][ad](n))return{}
const{used:f,free:u}=await ne(game,e,i,s,o),d=u+(!r&&f<=o[b1]&&l&&!l.out&&!c[aP][aK](e=>"order"===e.kind)?.[aF][aD](e=>z(e[aj])===z(a))?1:0)
return d<(r||1)?{limit:d}:{}}(game,i,s,a)
var o
e&&!e[a3]&&(e={generic:(o=e[cH]||1,V[aK](e=>e[0]===Math.max(...V.map(e=>e[0])[af](e=>e<=o),V[0][0]))[1]),...e})
const l=e?.[a3]&&await game.files("Faction").get(e[a3]),c=await ee(game,i,s,l,e?.generic?[...n,{of:e.generic}]:n)
let f=e?await async function(game,e,{faction:t,generic:n,count:a,level:r,entry:i,close:s},o,l,c,f){const u=new Map
let d,h=[]
const m=new Set((e[am]||[])[af](e=>!e.out).map(e=>z(e[aj]))),p=o[af](e=>!m.has(z(e[aj]))),g=p[aD](e=>e.of)?await game.files("Monster").getMany(p.map(e=>e.of||e[aj])):[],w=(e,t)=>{const n=g[p[bO](e)]
return n?n[ab]===t[ab]:!e.of&&G(e[aj])===G(t[ak])},y=(e,t)=>w(e,t)&&(e[b4]>1||bw===t[bA]&&G(e[aj])===G(t[ak]))
if(t){if(!l)throw new Error("No Faction called "+t+". Check its name or slug and run Fight again.")
for(const e of l[be]||[])e[bn]?.[aa]&&u.set(e[bn][aa],e[aw])
const n=l.boss?.[aa]
n&&!u.has(n)&&u.set(n,null)
const i=(await game.files("Monster").getMany(l[bo]||[])).filter(Boolean)
h=i
const s=i[af](e=>!J(e[ab])),o=s[af](e=>bw===e[bA]),m=o[ac]||a>1?o:s,g=c&&o[aK](t=>e[am][aD](e=>!e.out&&!e[bK]&&Q(e,[t[ab]],f?.[aA])))
d=g||i[aK](e=>p[aD](t=>y(t,e)))||m[aK](e=>e[ab]===c?.r[cp])||c&&o[0]||m[cD]((e,t)=>Math.abs(e[cH]-r)-Math.abs(t[cH]-r)||e[cH]-t[cH])[0]}else d=await game.files("Monster").get(n)
const b=D(e),k=(e[am]||[])[af](e=>!e.out&&!e[bK]&&!R(e,b)),v=new Set(o.map(e=>z(e[aj]))),S=k[af](e=>u.has(e[aq]?.[aa])&&!v.has(z(e[aj]))),I=[]
for(const e of[ap,a$]){const t=S[af](t=>z(e)===t[aq][ag])
if(!t[ac])continue
const n=await game.files(e).getMany(t.map(e=>e[aq]))
t.forEach((t,a)=>{const r=n[a],i=u.get(t[aq][aa])
!r||i&&![aG,cy][ad](i)||(a$!==e||r[ba])&&(r[ai]&&![aG,cy][ad](r[ai])||I[ax]({name:t[aj]}))})}const $=[...o,...I]
if(!d){if(t&&!a&&(I[ac]||k[aD](e=>v.has(z(e[aj]))&&u.has(e[aq]?.[aa])))&&$[ac]<=12)return{fighters:$}
throw new Error(t?t+" has no linked "+(a>1?"Flunky":"Monster")+" for this encounter. Name its opponents in fighters or add the faction's Monster link.":"The generic Monster "+n+" is missing.")}const M=d[ak],C=c&&k[aK](e=>Q(e,[d[ab]],f?.[aA])),N=k[af](e=>{return aZ===e[cw]&&G(e[aj])===G(C?.[aj]||M)&&(!c||!f?.[aA]?.[e[aj]])&&(t=e.of,n=d,!!t&&(t[aa]?t[aa]===n[ab]:z(t[aj])===z(n[ak]))||e[aq]?.[aa]===d[ab])
var t,n}),j=N[aK](e=>z(e[aj])===z(M))||N[0],x=new Set(N.map(e=>z(e[aj]))),P=p[aK](e=>w(e,d)&&G(e[aj])===G(M))||(!j||c)&&p[aK](e=>y(e,d)),O=P?p[af](e=>w(e,d)&&G(e[aj])===G(P[aj])):[],T=$[af](e=>x.has(z(e[aj]))||O[ad](e)),_=$[af](e=>!T[ad](e))
let A=j?.[aj]||P?.[aj]||M
const E=new Set([...e[am]||[],..._].map(e=>G(e[aj])))
for(let e=1;!j&&E.has(G(A));e++)A="Squad "+e+bu+M
if(_[ac]>=12)throw new Error("This encounter needs one more Fighters row. Keep at most 11 other entries before adding the troop.")
const L=[O[ac],...T.map(e=>e[b4]||1)],F=bw===d[bA]?Math.max(a||(O[aD](e=>e[b4])?1:d.default_count)||1,N[ac],...L):Math.max(P&&a||1,...L),q={name:A,of:M,count:F}
return{fighters:[..._,q],roster:h,group:q,bring:!j}}(game,i,e,n,l,c,s?.[bg]):{fighters:n}
const u=await async function(game,e,t){const n=new Map,a=new Map
for(const r of t[bZ]){const t=e[am][aK](e=>z(e[aj])===z(r[aj]))
if(t?.[aq]&&ba!==t[aq][ag])continue
const i=Z(t||{}),s=r.of&&z(t?.of?.[aj])!==z(r.of)||!i&&!t?await game.files("Monster").get(r.of||r[aj]):null,o=s?.[ab]||i
if(i&&s&&i!==o)throw new Error("Check the troop file for "+r[aj]+" before initiative.")
if(n.set(r,o),!J(o))continue
const l=a.get(o)||0
if(l+(r[b4]||1)>3)throw new Error((s?.[ak]||t.of?.[aj]||t[aq]?.[aj])+" has three people. Run Fight with at most three or ask for ordinary faction troops.")
a.set(o,l+(r[b4]||1))}return n}(game,i,f)
c&&(f=await async function(game,e,t,n,a,r){const{r:i,kinds:s,faction:o,enabled:l}=n,c=t?.[bg]||{},f=e[am],u=f[af](e=>Q(e,s,c[aA])),d=u[af](e=>!e.out),h=a[be]?.[ac]?a[be]:(await game.files("Monster").getMany(o[bo])).filter(Boolean)
a[be]=h
const m=h.map(e=>z(e[ak])),p=e=>f[aK](t=>z(t[aj])===z(e)),g=[],w=[],y=[]
let b=l?Math.max(0,i[b1]-d[ac]):0
for(const t of a[bZ]){const n=p(t[aj])
if(n&&(n.out||R(n,D(e))||c[aA]?.[n[aj]]||n[aq]&&ba!==n[aq][ag])){g[ax](t)
continue}const o=r.get(t)
if(!s[ad](o)){g[ax](t)
continue}const l=d[af](e=>Z(e)===o&&G(e[aj])===G(t[aj]))[ac],f=t[b4]||1,u=Math.min(f,l+b)
b-=Math.max(0,u-l),u<f&&y[ax](u+" of "+f+bu+t[aj]+" ready here."),u&&(t[b4]&&(t[b4]=u),t!==a.group&&i[cp]||(i[cp]=o),w[ax](t[aj]),g[ax](t))}if(!w[ac]&&!y[ac])return a
if(d[ac]>i[b1])throw new Error("Only "+i[b1]+" troops ready here. Set "+d[aN](i[b1]).map(e=>e[aj])[bN](bd)+" to neutral, then play the scene or run Fight with the standing opponents.")
if(!g[aD](t=>{const n=p(t[aj])
return!n||!n.out&&!R(n,D(e))}))throw new Error("No ready troops here. Play the scene or run Fight with the standing opponents.")
return await te(game,e,t,n,u,m),{...a,fighters:g,roster:h,local:w,free:b,notes:y}}(game,i,s,c,f,u))
const d=f[bZ][bO](f.group)
return{fighters:f[bZ],group:d,bring:d>=0&&!!f.bring,notes:f.notes||[],local:f.local||[],free:f.free||0,roster:(f[be]||[]).map(e=>({id:e[ab],level:e[cH],npc_type:e[bA]}))}}(r.game,i)})(e,{...r,game,spent:o})
return!c||"object"!=typeof c||Array[bm](c)?c:{...c,spent:o}}(e,{game})
if("joins"===e.by)return async function(game,e){const t=await game.currentState.get(),n=Number((/\bday\s+(\d+)/i[b_](String(t[bt]?.[aR]||t[bt]||""))||[0,0])[1])||t[bt]?.day
if(!n||t[ao][aD](e=>an===e[aj]))return{}
const a=await r(game,aC)||{},s=JSON[al](a),o=game.currentTurn
let l
try{l=JSON[bs](/```state\s*([\s\S]*?)```/[b_]((await game.files("Lore").get("Canon Calendar")).content)[1]).recruitments}catch{return{}}if(!Array[bm](l)||4!==l[ac]||l[aD](e=>!Array[bm](e)||bc!=typeof e[0]))return{}
const c=await game.files("World Event").getMany(l.map(e=>e[0])),u=c.map((e,t)=>({e,name:l[t][0],due:l[t][1]}))[af](({e})=>e&&[a8,ay][ad](e[aw]))
if(!u[ac])return c[cC](Boolean)&&await i(game,aC,{done:!0}),{}
const d=e=>e&&t[am][aK](t=>t[aq]?.[aa]?t[aq][aa]===e[aa]:f(t[aq]?.slug||t[aj])===f(e.slug))
for(const t of u)t[bh]=a[t[aj]]||={},t.key=d(t.e[a_])&&!d(t.e[a_])[av]?cl+(d(t.e[ck]?.[0])?"+":""):"",t.met=e&&t.key&&(t[bh].key||"")[ac]<t.key[ac]
const h=await game.files("World Event").getMany(u.map(e=>e.e[b$]?.[0])[af](Boolean)),m=(await r(game,a9))?.hat,p=e=>m&&!e.met&&[a8,ay][ad](h[aK](t=>t?.[ab]===e.e[b$]?.[0]?.[aa])?.[aw]),g=e&&!(a.next>o),w=u[af](e=>e.due<=n),y=g&&w[af](e=>e[bh].q&&!p(e)&&!(e[bh].n?.[0]===n&&e[bh].n[1]>1))[cD]((e,t)=>(e[bh].asked||0)-(t[bh].asked||0))[0],b=u[af](e=>e.met||!p(e)&&e.due<=n&&(e===y||!e[bh].q||o-e[bh].at>11))[cD]((e,t)=>!!t.met-!!e.met||(t===y)-(e===y)||(e[bh].at||0)-(t[bh].at||0)||e.due-t.due)
let k=null,v=0
for(const e of b){const t=e.e[b$]?.[0]&&h[aK](t=>t?.[ab]===e.e[b$][0][aa]),r=t&&[a8,ay][ad](t[aw])
if(r&&!e.met&&n<e.due+3)continue
if(++v>2)break
e[bh].at=o
const l=await _(game,{event:e[aj],auto:Math.min(e.due,n),no:e[bh].no,told:n>e.due&&e[bh].told&&e[bh].told<n,changed:e.due>n?"its day has not come":t?cv!==t[aw]?t[ak]+(r?" is still open":" went another way"):"":"check what came before it"})
if(l.joined)return JSON[al](a)!==s&&await i(game,aC,a),l.go?{text:cq+l.go+" is of the crew now. When they travel with the player, run Challenge Shift with go: "+JSON[al]([l.go])+bT}:{text:l.news&&n-e.due<4?"GM only. Away from the player: "+l.news+" Tell it only as news they could hear.":null}
e[bh].q=l.why?1:0,l.why?k||e[bh].n?.[0]===n&&e[bh].n[1]>1||!e.met&&(!g||y&&e!==y&&e[bh].asked)||(k={o:e,r:l}):console.log("joins: "+e[aj]+bM+l.tell_them)}const S=u[af](e=>e.due>n).map(e=>e.due)
if(a.idle={from:n,day:Math.min(1e6,...S),turn:w[ac]?o+(k?4:6):1e9,who:u[af](e=>"here+"!==e[bh].key&&!e.key&&!d(e.e[a_])?.[av])[aI](e=>[e.e[a_][aa],f(e.e[a_].slug)])},k){const e=k.o[bh].n||[]
k.o[bh].n=[n,e[0]===n?e[1]+1:1],k.o[bh].asked=o,k.r.would&&(k.o[bh].told||=n),k.o.key&&(k.o[bh].key=k.o.key),a.next=o+4}if(JSON[al](a)!==s&&await i(game,aC,a),!k)return{}
const{o:I,r:$}=k,M=e=>"World Update with recruit "+JSON[al]({event:I[aj],reviewed:$.reviewed,...e})
return{text:cq+I[aj]+" needs your ruling: "+$.why+bq+($.bar?$.bar+bu:"If both agreed in play, run "+M({met:!0,accepted:!0,outcome:"..."})+bq)+"If it can never happen, run "+M({permanent:!0,instead:"..."})+". Replace ... with one sentence that names "+$.who+b9+$.target+bq+($.would?"If they said no or want to wait, run "+M({accepted:!1})+". If you do nothing, "+$.who+" joins on a later day, as in canon.":"Else leave it open.")}}(game,"ask"===e[bb])
if("away"===e.by)return async function(game,e){const n=/^\{/[a2](e)?JSON[bs](e):null,a=n||e[aE]("--")?2:"-"===e[0]?1:0,r=n?"":e[au](/^-+/,""),s=await game.currentState.get(),u=s[ao][aK](e=>b5===e[aj]),d=(e,t)=>(e?.[aP]||[])[af](e=>bi===e.kind&&(!t||e[aR]!==t))[aI](e=>e[aF]||[]),h=await t(game,!1),m=h?.[bg]||{},p=await async function(game,e,t,n,a,r){const s=(e=>{const t=E(e)
if(null!=t)return t
const n=String(e?.[aR]??e??"")[ah](),a=c({time:e})
if(!Number[bj](e?.day)&&!/\bday\s+\d+/[a2](n))return null
const r=/\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm|a\.m|p\.m)/[b_](n)||/\b([01]?\d|2[0-3]):([0-5]\d)\b/[b_](n)
return 1440*a+(r?60*(r[3]?r[1]%12+("p"===r[3][0]?12:0):+r[1])+ +(r[2]||0):60*(/midnight/[a2](n)?0:/dawn|sunrise/[a2](n)?6:/morning/[a2](n)?9:/afternoon/[a2](n)?15:/evening|dusk|sunset/[a2](n)?19:/\bnight/[a2](n)?22:12))})(e[bt]),u=(t?.[aP]||[])[aI](e=>e[aF]||[])[af](e=>e.ref?.[aj])
if(!u[ac]&&n[aW]&&await i(game,aW,null),null==s||!u[ac]||e[ao][aD](e=>an===e[aj]))return{text:null}
const d=n[aW]||{},h={},m=l(o(e)).map(e=>f(e.ref?.[aj])),p=(e,t)=>e[aP]?.[aK](e=>e[aR]===t)
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b_](String(e&&e.content||""))
return re=t?JSON[bs](t[1]):{},re}(game)
const g=new Set(Object[bl](re)),w=e=>{const t=ie(e)
return g.has(t)?t:null},y=e[aQ]?.[aj]||"",b=!!n["Voyage underway"],k=n[cr],v=b?"":!(e=>[cx,bF][ad](e[aQ]?.[aq]?.[ag]))(e)&&w(y)||("-"===k?"":k||w(n["Known place"])||"");(b||v)&&(b?"-":v)!==k&&await i(game,cr,b?"-":v)
const S=e=>"@"===e.w||!b&&(e.w||"")===v,I=Number(game.currentTurn||0),$=[],M=[],C=[],N=[]
for(const t of u){const n=String(p(t,aX)?.text||""),r=n[bO](bY),i=t.ref[aj],o=t.ref[aa]||t.ref[aq]?.[aa]||i
if(/^with the party/i[a2](n))continue
const l=r<0?n:n[aN](0,r),c=r<0?"":n[aN](r+3),u=["Reason","Until","Plans"][aD](e=>p(t,e)),g=p(t,cz)
let y=g?.value||0,b=p(t,cI)?.value||0,k=String(p(t,cs)?.text||"")[bH](bY)[0],j=d[o]&&{...d[o]}
const x=l[bH](",")[0],P=m[aD](e=>e&&f(l)[aE](e))?"@":w(x)||w(l)||(/\b(island|isle|islet|cay|atoll|archipelago)\s*$|^(island|isle) of\b/i[a2](x)?ie(x):v||j?.w||""),[O,T,_]=a[i]||[],A=u?0:O>0?de(c,l,m,oe(O)):null,E=_&&j&&j.g===I&&!y&&!b&&(j.p||j.x)&&j.p<(2===j.h?2:20===j.h?4:3)&&le(j.t,c)
E&&(y=j.p,b=j.x,k=j.l,N[ax]({e:t,p:j.p,x:j.x,max:2===j.h?2:20===j.h?4:3,l:j.l&&(j.l+bY+c)[aN](0,160)})),!j||_&&!E||j.t!==c&&!le(j.t,c)?j={t:c,w:P,h:A??(u?0:de(c,l,m)),s,e:0,n:s,z:s,l:k,p:y,x:b,...j?.a&&{a:1},...j?.c&&{c:1},...j?.m&&{m:j.m},...(T||!_&&(j?.b||j?.x>=3))&&{b:1},f:1}:(j.t=c,i in a&&(j.w=P),null!=A&&A!==j.h&&(j.h||(j.s=j.n=s,j.f=1),j.h=A)),_&&(j.c=1),!j.w&&v&&(j.w=v),s<j.z&&(j.s+=s-j.z,j.n+=s-j.z),j.z=s,h[o]=j
const L=60*j.h/(2===j.h?2:4),F=g?.max||(2===j.h?2:20===j.h?4:3)
j.f&&(j.n=j.s+L,delete j.f)
const J=e[am][aK](e=>{return e[aq]?.[aa]?e[aq][aa]===o:(t=e[aj],n=i,f(t)===f(n))
var t,n})
if(J&&aZ!==J[cw]&&!J.out&&!J[bK]&&!J[av]){i in a&&(delete j.a,delete j.m,delete j.i)
const e=f(n)
j.a&&$[ax]({e:t,name:i,j,here:J[aj],held:!j.c||u||j.b||b>=3||j.i>=3||fe[a2](e)||ue[a2](e)||J.details?.hp<=0})
continue}if(j.a=1,delete j.i,!j.h)continue
if(k!==j.l||y!==j.p||b!==j.x){j.e+=Math.max(0,b-j.x)*se[j.h]*60
do{j.n+=L}while(j.n<=s)
delete j.q,delete j.k,delete j.y,j.l=k,j.p=y,j.x=b}if(b>=3)continue
if(y>=F&&delete j.b,j.k>=2&&j.v!==I){do{j.n+=L}while(j.n<=s)
delete j.q,delete j.k}const q=j.s+60*j.h+j.e
y<F&&j.n<=s&&(j.b||j.n<=q)?M[ax]({e:t,name:i,j,at:l,task:c,goal:F}):!j.b&&s>=q&&s>=(j.u||0)&&(!j.o||S(j))&&C[ax]({e:t,name:i,j,at:l,task:c,how:y>=F?"It succeeded.":b>y?"It went badly.":"It is partly done."})}const j=async(e,t)=>{const n={character:ap,npc:a$}[e.e.ref[ag]||e.e.ref[aq]?.[ag]],a=n&&await game.files(n).get(e.e.ref[aa]||e.e.ref[aq]?.[aa]||e[aj])
return a&&([a0,aT,b3][ad](a[ai])||a0===a[aS])?(e.j.h=0,!1):!(t&&a?.hp<=0)},x=e[am][aK](e=>e[av])?.[aj]||"the player's character"
let P=null,O=null,T=!1
const _=[],A=12-(e[ao][aK](e=>bp===e[aj])?.[aP]||[])[af](e=>"Members"===e[aR])[aI](e=>e[aF]||[])[ac]
if(r<2)for(const e of $)!e.held&&_[ac]<A&&await j(e,!0)&&(e.j.i=(e.j.i||0)+1,e.j.g=I,_[ax](e[cl]))
$[cD]((e,t)=>_[ad](e[cl])-_[ad](t[cl])),M[cD]((e,t)=>e.j.n-t.j.n)
const L=1===r&&[...$[af](({j:e})=>!(e.m?.[0]===y&&e.m[1]>=2)),...M,...C][0]?.j,F=L&&(L.v===I?4:L.y?.[0]===I?L.y[1]:(L.y?.[1]||0)+1)
if(L&&(L.y=[I,F]),F>3&&(r=0),!r)for(const e of Object[bl](h))delete e.y
if(!r)for(const{name:e,j:t,here:n}of $)if(!P){const a=t.m?.[0]===y?t.m[1]:0
if(a>=2)continue
t.m=[y,a+1],T=_[ad](n),P=e+" is here again but still listed as away. If they travel with "+x+" now, run Challenge Shift with go ["+JSON[al](e)+"]."}if(!r)for(const e of M)if(!P&&await j(e)){const{j:t,name:n,task:a,goal:r}=e
t.q="D"+Math.floor(t.n/1440)+"-"+Math.floor(t.n%1440/60),t.v!==I&&(t.k=(t.k||0)+1),t.v=I,O="Challenge Shift with away: "+JSON[al](n)+", task: "+JSON[al](a)+", hour_id: "+JSON[al](t.q)+', check: "'+he(a)+'", difficulty: 5, goal: '+r,P="Roll for "+n+", away on a job: "+(F?"run "+O+bT:"follow next_call.")}if(!r)for(const e of C)if(!P&&await j(e)){const{j:t,name:n,task:a,at:r,how:i}=e
S(t)?(t.v!==I&&(t.r=(t.r||0)+1),t.v=I,P=n+" comes back from the job: "+a+bq+i+" Add "+n+" to the scene. Then run Challenge Shift with go ["+JSON[al](n)+"].",t.r>=3&&(t.u=s+720,t.r=0)):(t.o=1,P="Word comes from "+n+", who waits at "+r+". Tell it in one line. The job: "+a+bq+i)}const{name:J,...q}=t
N[ac]&&await game.currentState.update({trackers:{"Split Party":{...q,fields:t[aP].map(e=>bi!==e.kind?e:{...e,entries:e[aF].map(e=>{const t=N[aK](t=>t.e===e)
return t?{...e,fields:e[aP].map(e=>cz===e[aR]?{...e,value:t.p,min:0,max:t.max,display:"number"}:cI===e[aR]?{...e,value:t.x,min:0,max:3,display:"number"}:cs===e[aR]?{...e,text:t.l||""}:e)}:e})})}}})
const W=Object.keys(h)[ac]?h:null
return JSON[al](W)!==JSON[al](n[aW]||null)&&await i(game,aW,W),{text:P,call:O,..._[ac]&&{join:_,ask:T}}}(game,s,u,m,n||{},a)
if(!r)return p
const g=s[am].map(e=>f(e[aj])),w=s[am][aK](e=>e[av])?.[aj],y=Object.keys(m[a9]?.[a0]||{}).map(f),b=d(u)[af](e=>!e[aP]?.[aD](e=>aX===e[aR]&&/^with the party/i[a2](e.text||"")))[bI]("c"===r&&s[am][aD](e=>!e[av])?d(s[ao][aK](e=>bp===e[aj]),ar):[]),k=[...new Set(b.map(e=>e.ref?.[aj])[af](e=>e&&e!==w&&!g[ad](f(e))&&!y[ad](f(e))))]
return{...p,...k[ac]&&{away:"Away ("+k[bN](bd)+"): let news of them reach the scene."}}}(game,e[bb])
if("custody"===e.by)return async function(game,{captive:e,release:t}){const n=await game.currentState.get(),a=[],r={},i=e=>String(e||"")[b7]()[ah](),s=n[bt]?.day||Number(/\bday\s+(\d+)/i[b_](n[bt]?.[aR]||n[bt])?.[1])||1,o=n[ao][af](e=>/^(Party|Split Party)$/[a2](e[aj]))[aI](e=>e[aP]||[])[aI](e=>ar===e[aR]?[]:e[aF]||[]).map(e=>e.ref)
if(n[ao][aD](e=>an===e[aj]))return{tell_them:"The fight is still open: nobody is marked. Run Fight. Once it has closed, send captive or release again.",next_call:cf,run_again:null}
for(const{name:l,at:c,free:f}of e[bI](t.map(e=>({name:e,free:!0})))){const e=n[am][aK](e=>i(e[aj])===i(l))
if(e?.[av]){a[ax](e[aj]+" is the player's character: play it, nothing is marked.")
continue}const t=e?.[aq]?.[ag]
let d=null
if(!e||az===t)try{d=await game.files("Character").get(e?e[aq]:String(l)[b7]())}catch(e){if("AMBIGUOUS_NAME"!==e?.code)throw e}if(!d){a[ax]("No Character called "+l+": nothing to mark, play it.")
continue}const h=d[ak],m=/Day \d+: (held prisoner at [^.]*|free again)\. ?/g,p=aT===d[ai]||aT===e?.out
if(a0===d[ai]||a0===d[aS]){a[ax](h+" is dead.")
continue}if(o[aD](e=>e&&(e[aa]?e[aa]===d[ab]:i(e[aj])===i(h)))){a[ax](h+" is of the party. "+(f?'Run Challenge Shift with go ["'+h+'"].':'Run Challenge Shift with stay [{name: "'+h+'", task: "held captive", at}].'))
continue}if(f&&!p){a[ax](h+" was not held: nothing changes.")
continue}const g=String(c||n[aQ]?.[aj]||"sea")[au](/\s*\.+\s*/g,bu)[b7]()[aN](0,80)
await d[a1]({operationAvailability:f?aG:aT,situation:u(br+s+bM+(f?"free again":"held prisoner at "+g)+bq+String(d[aU]||"")[au](m,""),480)}),e&&(r[e[aj]]=f?{out:d.hp<=0?"down":null}:{out:aT,side:"neutral"}),a[ax](h+(f?" is free again.":" is held at "+g+bT))}return Object.keys(r)[ac]&&await game.currentState.update({people:r}),{tell_them:a[bN](bu),next_call:null,run_again:null}}(game,JSON[bs](e[bb]))
if("reserves"===e.by)return async function(game,e){const n=await t(game),a=n?.jobs?.["World update"]
if(!a||a.key!==e||a.recruited)throw new Error("Run World Update with the accepted update key.")
const r=await game.currentState.get(),i=E(r[bt]),s=n[bg]
if(null==i)return{done:!0,rows:[]}
const c=await game.playerCharacter(),f=r[ao][aK](e=>bp===e[aj])?.[aP][aK](e=>ar===e[aR])?.[aF]?.[0]?.ref,u=l(o(r)),d=[],m=s[b2],p=Object.keys(m)[af](e=>m[e][co][ac]||m[e][bS][ac])[af](e=>!a.lastPost||e>a.lastPost)[cD]()
for(const e of p[aN](0,4)){const t=Y(m[e],24,i),a={id:e,r:t}
d[ax](a)
const r=E(t[co][0])
if(null==r||i-r<4320||null!=t.hiredAt&&i-t.hiredAt<4320)continue
const o=await game.files("Faction").get(t.owner)
if(!o||o[ab]!==t.owner||!X(o)||!o[bo]?.[aD](e=>t[cd][ad](e[aa]))||h(f,o)||z(f?.[aj])===z(o[ak])||!c||h(c[aB],o)||h(o.boss,c)||o[be]?.[aD](e=>h(e[bn],c)))continue
let l,p=t.site
if(t[cx]){if(l=await game.files("Ship").get(t.site),l?.[ab]!==t.site||!U(o,l)||0===l.hull||h(l.captain,c))continue
const e=n.jobs?.["Sail voyage"]
if(e?.vesselId===t.site||e?.[cx]===l[ak]||s["Leaves port"]?.[cx]===l[ak]||s["Pending berth"]?.vesselId===t.site||u[aD](e=>h(e.ref,l)||e.ref?.[aj]===l[ak]))continue
const a=s["Other ships"]?.[t.site]
if(a&&(a.vesselId!==t.site||!A(a.arrived)||a.arrived>i))continue
p=a?a.berth:(await l.relations()).inside?.[ab]}if(!p||!B(o,p)||t[b1]+t[bS][ac]>=H(l))continue
const g=await game.files("Location").get(p)
g?.[ab]!==p||["Sea","Ship","Battle Map"][ad](g.type)||await ae(game,o,l?.captain||o.boss)||o.treasury_closed&&l?.captain?.[aa]!==o.boss?.[aa]&&await ae(game,o,o.boss)||(a.hire=l?.[ak]||g[ak])}return{done:p[ac]<=4,rows:d,now:i}}(game,e[bb])
if("recruit"===e.by)return _(game,JSON[bs](e[bb]))
if(a7===e.by)return async function(game,e){const t=await game.currentState.get(),n=t[am][aK](e=>e[av]),a=br+c(t),s=[],o=n&&n[aq]?await game.files("Character").get(n[aq]):null,l=[]
if(!o)return{done:s,bad:["the player's character has no file"]}
const f=await N(game,o,a,o[aV]||[],new Map([...C(t[am]),...(e[cJ]||[]).map(e=>[e[aq],e[aj]])]))
f.filled[ac]&&(await o[a1]({relationships:f.rows}),s[ax](...f.filled))
const d=(e[cJ]||[])[aN](0,4),h=(e.team||d[aD](e=>e[a5]))&&await async function(game,e,t){const n=e[ao][aK](e=>an===e[aj])?.[aP]||[],a=n[aK](e=>"order"===e.kind),i=new Map,s=new Set,o=e[am][aK](e=>e[av])
if(!t||t!==n[aK](e=>bf===e[aR])?.text||!a)return{team:i,gone:!0}
const l=new Set(a[aF].map(e=>e[aj])),c=(e[ao][aK](e=>b5===e[aj])?.[aP]||[])[aI](e=>e[aF]||[])[af](e=>!e[aP]?.[aD](e=>aX===e[aR]&&/^with the party/i[a2](e.text||""))),f=(e[ao][aK](e=>"Guests aboard"===e[aj])?.[aP]||[])[aI](e=>e[aF]||[]),u=e[am][aD](e=>e.of&&bE===e[cw])&&await r(game,aA),d=e[aQ]?.[aq]?.[aa]||e[aQ]?.[aj]||JSON[al](e.travel||null),h=new Set
for(const t of e[am]){if(t[av]||!l.has(t[aj]))continue
if(aZ===t[cw]){h.add(t[aj])
continue}if(bE!==t[cw]||/^(dead|died|slain|fled)\b/i[a2](t.out||"")||t[bK])continue
const e=!t[aq]&&t.of&&u?.[t[aj]]
if(e?.at&&e.at!==d)continue
const n=t[aq]?t[aq][aa]:e?.id,a=t[aq]?t[aq][ag]:a6
if(!n||n===o?.[aq]?.[aa]||![az,a6][ad](a))continue
const r=t[aq]?t:{name:t[aj],file:{referenceId:n}}
if(c[aD](e=>P(e,r)||t[aq]?.[aj]&&P(e,{name:t[aq][aj],file:t[aq]})))continue
if(s.has(n)){i.delete(n)
continue}s.add(n)
const m=f[aD](e=>P(e,r)||t[aq]?.[aj]&&P(e,{name:t[aq][aj],file:t[aq]}))
i.set(n,{file:n,type:a,name:t[aj],...m&&{guest:1}})}return{team:i,enemies:h,round:a.round}}(game,t,e.id),p=new Map,g=e.team?await async function(game,e,{team:t,enemies:n,round:a,gone:s},o,l){const c=(t,n)=>{const a=new Set
return e.moves[aI](([e,r,i])=>{const s=t.get(r),o=e+"|"+i
return!s||["support","charge","reload"][ad](i)||e<1||!n(e,i)||a.has(o+"|"+s[aq])?[]:(a.add(o+"|"+s[aq]),[[o,s,i]])})},f=e=>e[af](([t,n])=>e[aD](e=>e[0]===t&&e[1]!==n))
if(s){const t=[...new Set(f(c(new Map(e.team.map(e=>[e[aj],e])),()=>!0)).map(e=>e[1][aj]))]
return t[ac]&&l[ax](t[bN](bd)+": respect for sharing an opponent not checked (the Valor combat tracker no longer shows this fight), their next shared win earns it"),[]}if(t.size<2)return[]
const d=new Map(e.team[af](e=>t.get(e[aq])?.[aj]===e[aj]).map(e=>[e[aj],t.get(e[aq])])),h=c(d,(e,t)=>e<=a&&n.has(t))
if(!h[ac])return[]
const p=f(h),g="f@"+u(e.id,40),w=(t,n,a,r,i)=>[[t,n,r],[n,t,i]][af](([,,e])=>!!e).map(([t,n,r])=>({file:t[aq],type:t.type,name:t[aj],partner:{file:n[aq],type:n.type,name:n[aj]},fight:e.id,change:r,why:a?"fought "+a+" alongside "+n[aj]+cA:"fought side by side with "+n[aj]+cA})),y=T(JSON[al](e.moves)),b=await r(game,b6)
if(2===b?.v&&b?.id===e.id&&b.moves===y)return b.pairs[aI](e=>w(...e))
const k=[...d[bl]()]
for(const e of[az,a6]){const t=k[af](t=>t.type===e&&!o.has(t[aq]))
t[ac]&&(await game.files(a6===e?a$:ap).getMany(t.map(t=>({referenceId:t[aq],fileTypeSlug:e})))).forEach((e,n)=>o.set(t[n][aq],e||null))}const v=new Set(k[af](e=>{const t=o.get(e[aq])
return t||l[ax](e[aj]+bL),t&&a0!==t[ai]})),S=(e,t)=>{if(e&&("hostile"===e[aw]||"ended"===e[aw]))return null
const n=e?.[bG]||0,a=e?.trust||0
return bG===t?n<3?cg:a<3?cB:null:a<3?cB:n<3?cg:null},I=new Map,$=async(e,t,n)=>{const[a,r]=await(async(e,t)=>{const n=[e[aq],t[aq]][cD]()[bN]("|")
if(!I.has(n)){const a=o.get(e[aq]),r=o.get(t[aq]),i=await O(game,a,r,g),s=await O(game,r,a,g)
i.full&&!i.paid&&l[ax](a[ak]+aM+r[ak]+aH),s.full&&!s.paid&&l[ax](r[ak]+aM+a[ak]+aH),I.set(n,{[e[aq]]:{s:i,r:i.rows[m(i.rows,r)]},[t[aq]]:{s,r:s.rows[m(s.rows,a)]}})}const a=I.get(n)
return[a[e[aq]],a[t[aq]]]})(e,t)
if(a.s.paid||r.s.paid)return null
const i=a.s.full?null:S(a.r,n),s=r.s.full?null:S(r.r,n)
return i||s?{ca:i,cb:s,score:(a.r?.trust||0)+(a.r?.[bG]||0)+(r.r?.trust||0)+(r.r?.[bG]||0)}:null},M=new Set,C=[],N=[],j=new Map
for(const[e,t,n]of p){if(!v.has(t))continue
const a=j.get(e)||[]
for(const e of a){const a=await $(e,t,bG)
a&&N[ax]({a:e,b:t,at:n,info:a,ord:N[ac]})}a[ax](t),j.set(e,a)}N[cD]((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of N)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),C[ax]([e.a,e.b,e.at,e.info.ca,e.info.cb]))
const x=new Set(e.moves[af](([e])=>e>=1&&e<=a).map(([,e])=>d.get(e)?.[aq])[af](Boolean)),P=[...v][af](e=>!M.has(e)&&(!e.guest||x.has(e[aq]))),_=[]
for(let e=0;e<P[ac];e++)for(let t=e+1;t<P[ac];t++){const n=await $(P[e],P[t],"trust")
n&&_[ax]({a:P[e],b:P[t],info:n,ord:_[ac]})}_[cD]((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of _)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),C[ax]([e.a,e.b,"",e.info.ca,e.info.cb]))
return C[ac]&&await i(game,b6,{v:2,id:e.id,moves:y,pairs:C}),C[aI](e=>w(...e))}(game,e,h,p,l):[]
async function w(e){return p.has(e[aq])||p.set(e[aq],e[aq]?await game.files(a6===e.type?a$:ap).get(e[aq]):null),p.get(e[aq])}for(const e of d){let t=null,n=o
if(e[a5]&&![e,e[a5]][cC](e=>h.team.get(e[aq])?.[aj]===e[aj]&&h.team.get(e[aq])?.type===e.type)){l[ax](e[aj]+aM+e[a5][aj]+": could not confirm both fighters")
continue}try{t=await w(e),e[a5]&&(n=await w(e[a5]))}catch(e){if(e&&e.code)throw e}if(!t){l[ax]((e[aj]||"someone")+bL)
continue}if(e[a5]&&(!n||k(n,o)||[t,n][aD](e=>a0===e[ai]))){l[ax](e[aj]+aM+e[a5][aj]+": no living partner found")
continue}if(k(t,o)||k(t,n))continue
if(e.only&&t[ai]!==e.only)continue
const r=e[a7]?"f@"+u(e[a7],40):e.once&&u(e.once,60),{rows:i,kept:c,paid:f,full:d}=await O(game,t,n,r)
if(r&&f)continue
if(r&&d){l[ax](t[ak]+aM+n[ak]+aH)
continue}const p=v(e.change),g=i[m(i,n)]
if(e[a5]){for(const e of Object.keys(p))p[e]>0&&(g?.[e]||0)>=3&&delete p[e]
if(!Object.keys(p)[ac])continue}const y=M(i,n,p,{why:u(e.why,100),fight:!!e[a7]},a),b=y&&r&&y.rows[m(y.rows,n)]
b&&(b.once=[...c,r]),y&&(await t[a1]({relationships:y.rows}),s[ax](t[ak]+aM+n[ak]+(y.moved[ac]?bU+y.moved[bN](bd)+")":"")))}return{done:s,bad:[...new Set(l)],pairs:g}}(game,JSON[bs](e[bb]))
if("scene"!==e.by)throw new Error("Run Meet with scene.")
return async function(game,e,t){const n=Date.now(),s=await game.currentState.get(),o=e[bx]?null:await r(game,ct),l=e[bx]&&s[am][aK](e=>e[av]),d=e[bx]&&await r(game,ch),h=new Set(d?.turn===game.currentTurn?d.pairs:[]),g=new Set,w=o&&o[aQ]?{...s,place:o[aQ],time:o[bt]}:s,y=br+c(w),b=new Map,I=new Map,$=[],P=[],O={bonds:[]},T=e=>I.has(e[ab])?I.get(e[ab])[1]:e[aV]||[],_=(e,t)=>I.set(e[ab],[e,t]),A=()=>b.size>=12||Date.now()-n>2e3,E=(w[am]||[])[af](e=>e&&e[aq]&&[az,a6][ad](e[aq][ag])).map(e=>e[aj]),L=!e[cJ]?.[ac]&&!t,F=!e[bx]&&s[am][aK](e=>e[av])?.[aq],J=F&&await game.files("Character").get(F),{filled:q=[],rows:W}=J?await N(game,J,y,T(J),C(s[am])):{}
q[ac]&&_(J,W)
const D=e.disclose&&await async function(game,e,t,n,a,r,i){const s=(e[am]||[])[af](e=>!(e.out||e[bK]&&"disguised"!==e[bK].how)),o=e=>{const t=s[af](t=>f(t[aj])===f(e))
if(1!==t[ac])throw new Error(e+" must be present, awake and uniquely named for this disclosure.")
return t[0]},l=t.fact[b7](),c=o(t.from)
if(!l||!t.to[ac]||t.to[ac]>10)throw new Error("Give a fact and 1 to 10 listeners.")
const d=t.to.map(o),h=d[af](x),g=d[af](e=>!x(e)).map(e=>e[aj]),w=new Set(h.map(e=>e[aq][aa]))
if(new Set(d).size!==d[ac]||w.size!==h[ac]||d[ad](c)||w.has(c[aq]?.[aa]))throw new Error("Name each listener once. The speaker is separate.")
const y=await game.playerCharacter()
if(c[av]||y&&c[aq]?.[aa]===y[ab]){const e=(await game.messages()).slice(-1)[0]
if(bD!==e?.role||f(e[az])!==f(c[aj])||e.turn!==game.currentTurn&&e.turn!==game.currentTurn-1)throw new Error(c[aj]+" is the player's character: record their disclosure in the reply to the player's message that makes it.")}const b=t.about||c[aj],k=s[aK](e=>f(e[aj])===f(b)&&!x(e)&&"ego"!==e[aq]?.[ag]),v=k?{$name:k[aj]}:await S(game,e,b,!0,n)
if(k&&d[ad](k)||v&&w.has(v[ab]))throw new Error("A listener cannot be told about themselves. Remove that listener. If none remain, omit disclose.")
if(!v)throw new Error("Name the Character, NPC or Ego this fact is about.")
const I=(e=>br+(e[bt]&&Number[bj](e[bt].day)?e[bt].day:Number((/\bday\s+(\d+)/i[b_](String(e[bt]?.[aR]||e[bt]||""))||[0,1])[1]))+(e[aQ]&&e[aQ][aj]?bd+u(String(e[aQ][aj])[bH]("#")[0][au](/:/g,""),30):""))(e),$=150-t.kind[ac]-l[ac],M=Math.min($-I[bH](",")[0][ac],Math.max(20,$-I[ac])),C=Math.floor(M/3),N=e=>e[ac]<=M?e:e[aN](0,C)+"…"+e[aN](C+1-M),P=N(c[aj])
if(s[aD](e=>e!==c&&N(e[aj])[ah]()===P[ah]()))throw new Error("Two speakers would have the same abbreviated name. Shorten the fact and retry.")
const O=t.kind+" from "+P+bM+l,T=I[aN](0,158-O[ac])+bM+O,_=e=>e[b7]()[ah]()[au](/\.$/,"")[au](/\bis (planning|aiming|intending|preparing) to\b/g,(e,t)=>({planning:"plans",aiming:"aims",intending:"intends",preparing:"prepares"}[t]+" to")),A=T[aN](0,-l[ac])
for(const t of h){const s=await S(game,e,t[aj],!1,n,t[aq])
if(!s)throw new Error(t[aj]+" needs a Character or NPC sheet to remember this.")
const o=[],c=await j(game,a(s),v),f=c[m(c,v,i[v[ab]])]
if((f?.told||[])[bI](f?.older||[])[aD](e=>e[aE](A)&&_(e[aN](A[ac]))===_(l)))continue
const u=p(c,v,[],{told:[T],former:i[v[ab]]},o)
if(o[ac])throw new Error(t[aj]+bM+o[bN](bq))
u&&r(s,u)}return E={about:v[ak],...g[ac]&&{not_kept:g},tell_them:"Play the disclosure now for these listeners."+(g[ac]?bu+g[bN](bd)+" cannot keep it: no Character or NPC file. Go on.":"")},{speaker:c[aj],listeners:d.map(e=>e[aj]),kind:t.kind,fact:l,...E}
var E}(game,s,e.disclose,b,T,_,e[cj]||{}),R=async()=>{for(const[e,t]of I[bl]())await e[a1]({relationships:t})
I.size&&await i(game,"Scene knows",null)}
if(D&&L&&!e.nothing&&!e[bx])return await R(),{disclosure:D,saves:I.size}
const z=async()=>{if(e[bx])return
await i(game,ct,o&&o.next||null)
const t=await r(game,ci)
t&&(!o||o[aQ]?.[aj]===t.record?.[aQ]?.[aj])&&await i(game,ci,{...t,record:{...t.record,facts:[]},since:Number(game.currentTurn||0)})}
if(L){if(e[bx])throw new Error("Use scene {live: true, bonds: [...]} for a change in this reply.")
return await R(),e.nothing&&await z(),{...D&&{disclosure:D,saves:I.size},written:q[ac]?q:null,not_written:null,next_call:null,run_again:null,tell_them:e.nothing?"Noted: nothing new in that scene. Play the scene.":"Nothing was sent. Use scene {nothing: true}, or give bonds or place_saw."}}const G=e[bx]&&s[am][aD](e=>e.of&&!e[aq])&&await r(game,aA)||{},V=[]
for(const t of e[cJ]||[]){if(A()){if(e[bx])throw new Error("Send one live bond at a time.")
O[cJ][ax](t)
continue}const n="bond "+(t&&t.a||"?")+" & "+(t&&t.b||"?")+bM,a=t?.a?await S(game,w,t.a,!1,b):null,r=t?.b?await S(game,w,t.b,!0,b):null,i=u(t&&t.why,100),o=v(t&&t.change),c=[!a&&t?.a,!r&&t?.b][af](Boolean)
if(c[ac]&&c[cC](e=>(w[am]||[])[aD](t=>f(t[aj])===f(e)&&!x(t)))){V[ax](...c)
continue}if(!a||!r){P[ax](n+((a?t.b:t&&t.a)||"one of them")+" has no Character or NPC file. Here: "+E[bN](bd)+bT)
continue}if(k(a,r)){P[ax](n+"name two different people.")
continue}if(e[bx]&&![a,r][cC](e=>s[am][aD](t=>(!t.out||/^(down|unconscious|knocked|out cold|asleep|sleep|bound|tied|captur|held|stun|faint|beaten|surrender)/i[a2](String(t.out)[b7]()))&&"unseen"!==t[bK]?.how&&(t[aq]?t[aq][aa]:G[t[aj]]?.id)===e[ab]))){P[ax](n+"use two people present in this scene.")
continue}if(!i){P[ax](n+"give why, what happened in a few words.")
continue}if(!Object[bl](o)[aD](e=>e||t[aJ])){P[ax](n+'give change, e.g. "trust +1". With no score change, leave the bond out.')
continue}if(e[bx]&&!u(t[bQ],160)){P[ax](n+"give the viewpoint owner’s first-person thought.")
continue}const d=e=>l?.[aq]?.[aa]===e[ab]
if(e[bx]&&d(a)){P[ax](n+"record the companion as a. The player supplies their own view.")
continue}const m=!e[bx]||!d(r)&&t.b_current&&null!=t[cK]?null==t[cK]?o:v(t[cK]):{}
if(e[bx]&&[...Object[bl](o),...Object[bl](m)][aD](e=>Math.abs(e)>1)){P[ax](n+"move each score by one point.")
continue}const p="ego"!==r[bz]&&Object.keys(m)[ac]>0,I=a[ab]+">"+r[ab],C=r[ab]+">"+a[ab],N=e[bx]&&h.has(I),L=e[bx]&&p&&h.has(C)
if(e[bx]){if(N&&(!p||L)){$[ax](a[ak]+" & "+r[ak]+": already recorded this reply")
continue}if(t[aJ]||!N&&g.has(I)||p&&!L&&g.has(C)){P[ax](n+"record one present-day bond change for this pair.")
continue}}const F={why:i,bond:t.bond,status:t[aw],established:!0===t[aJ]},J=N?null:M(await j(game,T(a),r),r,o,{...F,current:t[bQ],former:e[cj]?.[r[ab]]},y),q=p&&!L?M(await j(game,T(r),a),a,m,{...F,current:t.b_current,former:e[cj]?.[a[ab]]},y):null
if(!J&&!q){$[ax](a[ak]+" & "+r[ak]+": already written")
continue}const W=e=>e&&!e.moved[ac]&&e.held[ac]
if((!J||W(J))&&(!q||W(q))){const e=[...new Set([...J?.held||[],...q?.held||[]])]
P[ax](n+e[bN](bd)+": pick another score, or leave the bond out.")
continue}const D=[],R=(e,t=[...e.moved,...e.held])=>t[ac]?bU+t[bN](bd)+")":""
if(J){const t=W(J)
t||(_(a,J.rows),e[bx]&&g.add(I)),D[ax](a[ak]+aM+r[ak]+R(J)+(t?aY:""))}if(q){const t=W(q)
t||(_(r,q.rows),e[bx]&&g.add(C)),D[ax](r[ak]+aM+a[ak]+R(q)+(t?aY:""))}$[ax](D[bN](b8))}if($[ax](...q),e[bx]&&P[ac])throw new Error(P[bN](bu))
await R()
const B=O[cJ][ac]
return e[bx]&&g.size&&await i(game,ch,{turn:game.currentTurn,pairs:[...h,...g]}),e[bx]||await((game,e,t)=>a(game,"jobs","Scene",t))(game,0,B?O:null),B||await z(),{done:$,bad:P,more:B,disclosure:D,saves:I.size,...V[ac]&&{no_sheet:[...new Set(V)]},...t?{place:w[aQ],time:w[bt]}:{}}}(game,JSON[bs](e[bb]),e.public_scene)}})

