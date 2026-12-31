// $craft {"referenceId":"01a250fa-c026-722d-a600-e826a0ff41f8","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="$referenceId",ac="length",ad="includes",af="filter",ag="fileTypeSlug",ah="toLowerCase",ai="name",aj="operationAvailability",ak="$name",al="stringify",am="people",an="Character",ao="file",ap="Valor combat",aq="trackers",ar="status",au="isPlayer",av="replace",aw="Player faction",ax="active",ay="Promoted",az="primaryFaction",aA="push",aB="Join notices",aC="startsWith",aD="some",aE="character",aF=": the once list is full (8)",aG="entries",aH="established",aI="Open Get updates and take the Canon Calendar page.",aJ="find",aK=" about ",aL="person",aM="slice",aN="flatMap",aO="available",aP="fields",aQ="place",aR="label",aS="relationships",aT="Away jobs",aU="Whereabouts & Task",aV=" — not written, pick another score",aW="enemy",aX="NPC",aY="subject",aZ="situation",a$="vital_status",a_="history",a0="test",a1="partner",a2="update",a3="npc",a4="fight",a5="scheduled",a6="Where now",a7="faction",a8="dead",a9="monster",ba="string",bb=", ",bc="roster",bd="Fight ID",be="marks",bf="seen",bg="records",bh="isInteger",bi="findIndex",bj="values",bk="isArray",bl="member",bm="monsters",bn="request",bo="Party",bp="has seen is full: ",bq=". ",br="flunky",bs="live",bt="parse",bu=" ",bv="$fileTypeSlug",bw="npc_type",bx="time",bz="heard of",bA="New acquaintance",bB="player",bC="Day ",bD="ally",bE="ship-compartment",bF="respect",bG="split",bH="availability",bI="hidden",bJ=": no file found",bK="indexOf",bL="; real name: ",bM="current",bN="join",bO="factionTies",bP="wounded",bQ=": ",bR=" (",bS="concat",bT="accepted",bU="outcome",bV="Fight return",bW=" · ",bX="fighters",bY="requires",bZ=".",b$="party",b_="ready",b0="Reserves",b1="neutralized",b2="count",b3="Split Party",b4="Shared foes",b5="exec",b6="; ",b7=" and ",b8="resolution_notes",b9="kinds",cc="respect +1",cd="Live bonds",cf="Scene cast",cg="former",ch="requires_people",ci="here",cj="permanent",ck="instead",cl="missing",cm="preferred",cn="GM only. ",co="Away isle",cp="Last hour",cq="Scene end",cr="$slug",cs="resolved",ct="side",cu="ship",cv="captured",cw="deployed",cx="Progress",cy=" and won",cz="trust +1",cA="trim",cB="every",cC="sort",cD="isSafeInteger",cE="world_changes",cF="#dc2626",cG="Trouble",cH="bonds",cI="b_change"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const r=await t(game,!1),a=r&&r[e]&&r[e][n]
return null==a?null:JSON[bt](JSON[al](a))}
async function r(game,e,n,r){const a=await t(game,!0),i={...a&&a[e]||{}}
if(null==r||""===r){if(!(n in i))return
delete i[n]}else i[n]=r
await a[a2]({[e]:i})}const a=(game,e)=>n(game,be,e),i=(game,e,t)=>r(game,be,e,t),s=e=>bg===e.kind&&"Vessel"===e[aR],o=e=>e[aq][aJ](e=>"On Ship"===e[ai]),l=e=>e?.[aP]?.[aJ](s)?.[aG]||[],c=e=>{const t=e&&e[bx]
return t&&Number[bh](t.day)?t.day:Number((/\bday\s+(\d+)/i[b5](String(t&&(t[aR]||t)||""))||[0,1])[1])},f=e=>String(e??"")[ah]().normalize("NFD")[av](/[\u0300-\u036f]/g,"")[av](/['’"]/g,"")[av](/[^\p{L}\p{M}\p{N}]+/gu,bu)[cA](),d=(e,t)=>{const n=String(e??"")[av](/\s+/g,bu)[cA]()
return n[ac]>t?n[aM](0,t-1).trimEnd()+"…":n},u=e=>String(e??"")[ah]()[av](/ \(heard of\)$/,"")[av](/[^\p{L}\p{M}\p{N}]+/gu,"-")[av](/^-|-$/g,"")
function h(e,t){if(!e||!t)return!1
const n=t[ab]||t[aa],r=t[cr]||t.slug,a=t[bv]||t[ag]
if(ba==typeof e){const a=e[bG]("#")[0]
return a===r||a===n||a===t.$id}const i=e[aa]||e[ab]
return n&&i?n===i:e===t||!!r&&(e.slug||e[cr])===r&&(!e[ag]||!a||e[ag]===a)}function m(e,t,n){let r=e[bi](e=>e&&h(e[aL],t))
if(r<0&&(r=e[bi](e=>function(e,t){return!(!e||!t)&&(e[aL]?h(e[aL],t):!!e[ai]&&u(e[ai])===u(ba==typeof t?t:t[ak]||t[ai]))}(e,t))),r<0&&n){const t=e[af](e=>e&&!e[aL]&&u(e[ai])===u(n))
1===t[ac]&&(r=e[bK](t[0]))}return r}function p(e,t,n,r,a){const i=(e||[])[aM](),s=r||{},o=e=>{a&&a[aA](e)},l=m(i,t,s[cg]),c=!!(t[ab]||t[aa]||t.slug||t[cr]),f=l<0?{...c?{person:t}:{},status:s.heard?bz:ax,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[l]},h=e=>String(e)[ah]()
let p=l<0&&(s.heard||s.met||!c)?1:0
l>=0&&!f[aL]&&c&&(f[aL]=t,p++)
const g=l>=0&&bz===f[ar]&&!s.heard&&(s.met||(n||[])[ac])
g&&(f[ar]=ax,p++)
const w=(l<0||g&&!(f[a_]||[])[ac])&&/^(Day \d+), ([^:]+): (.*)$/[b5](String((n||[])[0]||""))
w&&(f[a_]=[d(w[1]+bQ+(/^met them\.?$/[a0](w[3])?"met at "+w[2]+bZ:w[3][av](/\.$/,"")+bR+w[2]+")."),160)])
const y=String(f.knows_as||""),b=y[bG](bL)[0]||s[ai]||"",v=s.real?b&&u(b)!==u(s.real)?d(b,50)+bL+d(s.real,50):d(s.real,50):y||d(s[ai]||"",50)
v&&v!==y&&(f.knows_as=v,p++)
const k=(f.has_seen||[])[aM](),S=(f.told||[])[aM](),I=(n||[])[aM]()
for(const e of s[bf]||[]){const t=d(e,60)
if(t&&!k[aD](e=>h(e)===h(t))){if(k[ac]>=16){const e=k[bi](e=>/^move: /[a0](e))
if(e<0&&/^move: /[a0](t)){o(bp+t+" not kept")
continue}o(bp+k.splice(e<0?0:e,1)[0]+" dropped")}k[aA](t),p++}}let $=(f.learned||[])[aM](),M=(f.older||[])[aM]()
for(const e of s.told||[]){const t=d(e,160)
t&&!S[bS](M)[aD](e=>h(e)===h(t))&&(S[ac]>=8&&M[aA](S.splice(Math.max(0,S[bi](e=>/: secret from /[a0](e))),1)[0]),S[aA](t),p++)}for(const e of I){const t=d(e,160)
if(t&&!$[bS](M,S)[aD](e=>h(e)===h(t)))for($[aA](t),p++;$[ac]>8;)M[aA]($.shift())}for(;M[ac]>60;){let e=M[bi]((e,t)=>t+1<M[ac]&&e[ac]+M[t+1][ac]+3<=300)
e<0&&(e=0),M.splice(e,2,d(M[e]+" | "+M[e+1],300))}return p?(f[ai]=t[ak]||t[ai]||f[ai]||s[ai],k[ac]&&(f.has_seen=k),S[ac]&&(f.told=S),$[ac]&&(f.learned=$),M[ac]&&(f.older=M),l<0?i[aA](f):i[l]=f,i):null}const g=["trust","affection","respect","fear","obligation"],w=["active","strained","hostile","distant","ended"],y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=e=>"fear"===e||"obligation"===e?0:-5,v=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
function k(e){const t={}
if(e&&"object"==typeof e){for(const n of g)null!=e[n]&&Number.isFinite(Number(e[n]))&&(t[n]=Math.round(Number(e[n])))
return t}const n=String(e||"")[ah]()
for(const e of g){const r=new RegExp(e+"\\s*[:=]?\\s*(?:to\\s*)?([+-]?\\s*\\d+|up|down)")[b5](n)||new RegExp("([+-]\\s*\\d+)\\s*(?:to\\s*)?"+e)[b5](n)
r&&(t[e]="up"===r[1]?1:"down"===r[1]?-1:Number(r[1][av](/\s/g,"")))}return t}async function S(game,e,t,n,r,a){const i=f(t)+(n?"|e":"")
if(r.has(i))return r.get(i)
const s=(e[am]||[])[aJ](e=>e&&e[ao]&&f(e[ai])===f(t)),o=a?.[ag]||s?.[ao]?.[ag]
let l=null
for(const e of a3===o?[aX]:aE===o?[an]:n?[an,aX,"Ego"]:[an,aX]){try{l=await game.files(e).get(a||(s&&o?s[ao]:t))}catch(e){l=null}if(l)break}return r.set(i,l),l}const I=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,$=e=>(e||[])[aN](e=>String(e)[bG](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[a0](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),I[a0](e)&&!/^Day \d+: fought /[a0](e)?3:0)}})
function M(e,t,n,r,a){const i=(e||[])[aM](),s=m(i,t,r[cg]),o=s<0?{person:t,status:ax,history:[]}:{...i[s],history:(i[s][a_]||[])[aM]()}
o[aL]||(o[aL]=t),bz===o[ar]&&(o[ar]=ax),o[ai]=t[ak]
const l=s<0||!o.bond&&g[cB](e=>!o[e])&&!o[bM],c=r[aH]?r.why:a+bQ+r.why,f=$(o[a_])[aD](e=>(b6+e.text+b6)[ad](b6+c+b6)||e.moved[ac]&&e.text[aC](c+bR))
if(f&&!r[a4]&&(!r[aH]||!g[aD](e=>void 0!==n[e]&&y(n[e],b(e),5)!==(o[e]||0))))return null
const u=[],h=[],p=[]
for(const e of g){const t=o[e]||0,a=void 0===n[e]?t:r[aH]?y(n[e],b(e),5):l?y(n[e],Math.max(-2,b(e)),2):y(t+y(n[e],-1,1),b(e),5)
a!==t?(u[aA](e+bu+t+"->"+a),p[aA](e+(a>t?" +":bu)+(a-t))):n[e]&&!r[aH]&&(n[e]>0?t>=5:t<=b(e))&&h[aA](e+" already "+t),o[e]=a}r.bond?o.bond=d(r.bond,80):o.bond||(o.bond=bA),o[ar]=w[ad](r[ar])?r[ar]:o[ar]||ax
const v=d(r[bM],160)
v&&(o[bM]=v)
const k=r[aH]||r[a4]?"":p[bN](bb)
return o[a_]=f?o[a_]:function(e,t){let n=[...e||[],t]
for(;n[ac]>3;){const e=$(n[aM](0,2))[cC]((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e.text)[bN](b6)
for(;t()[ac]>600&&e[1]?.dated;)e.splice(e[bK](e[af](e=>e.dated)[cC]((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aM](0,600),...n[aM](2)]}return n}(o[a_],c+(k&&bR+k+")")),s<0?i[aA](o):i[s]=o,{rows:i,moved:u,held:h}}const j=e=>new Map(e[af](e=>e[ao]?.[aa]).map(e=>[e[ao][aa],e[ai]]))
async function N(game,e,t,n,r){const a=[],i=[]
let s=1
for(const o of n){const n=o?.[aL]&&!o[ai]&&i[ac]<4&&o[aL][aa],l=n&&(r?.get(n)||s-- >0&&(await game.files({npc:aX,ego:"Ego"}[o[aL][ag]]||an).get(o[aL]))?.$name)
if(!l){a[aA](o)
continue}const c={...o,name:l,bond:o.bond||bA,status:w[ad](o[ar])?o[ar]:ax,history:o[a_]?.[ac]?o[a_]:[t+": Met "+l+bZ]}
for(const e of g)c[e]=Number.isFinite(c[e])?c[e]:0
a[aA](c),i[aA](e[ak]+"'s row about "+l+" filled")}return{rows:a,filled:i}}async function x(game,e,t){if(!t[ab]||e[aD](e=>h(e[aL],t)))return e
const n=e[af](e=>e[aL]?.[aa]&&e[aL].slug===t[cr]&&e[aL][ag]===t[bv])
if(1!==n[ac])return e
const r=n[0],{referenceId:a,fileTypeSlug:i}=r[aL]
return await game.files(a3===i?aX:"ego"===i?"Ego":an).get({referenceId:a,fileTypeSlug:i})?e:e.map(e=>e===r?{...e,person:t}:e)}const C=e=>[aE,a3][ad](e[ao]?.[ag])
function P(e,t){const n=e.ref,r=n?.[aa]||n?.[ao]?.[aa]||n?.[ao]
return r?r===t[ao]?.[aa]:n?.[ai]?.[ah]()===t[ai][ah]()}async function O(game,e,t,n){const r=await x(game,e[aS]||[],t),a=r[m(r,t)]?.once||[],i=n?.[aC]("f@")?a[af](e=>!e[aC]("f@")):a
return{rows:r,kept:i,paid:a[ad](n),full:i[ac]>=8}}function T(e){let t=2166136261
for(const n of String(e||"")[av](/\s+/g,bu)[cA]())t=Math.imul(t^n.codePointAt(0),16777619)
return(t>>>0).toString(36)}async function _(game,e){const t=(e,t)=>({tell_them:e,next_call:null,run_again:null,...t}),n=e=>t(e+" No affiliation changed."),r=await game.currentState.get(),s=Number[cD](r[bx]?.day)?r[bx].day:Number((/\bday\s+(\d+)/i[b5](String(r[bx]?.[aR]||r[bx]||""))||[0,0])[1]),o=e.auto||s
if(!o||r[aq][aD](e=>ap===e[ai]))return n("Check recruitment after the fight and once the day is known.")
const l=await game.files("Lore").get("Canon Calendar"),c=e=>new RegExp("```"+e+"\\s*([\\s\\S]*?)```")[b5](l?.content||"")?.[1]
let f,u
try{f=JSON[bt](c("state")),u=Object[bj](JSON[bt](c("json"))).flat()[af](e=>e[1]<=o)[ac]-1}catch{return n(aI)}const h=f?.recruitments
if(!Array[bk](h)||4!==h[ac]||h[aD](e=>!Array[bk](e)||6!==e[ac]||ba!=typeof e[0]||!e[0][cA]()))return n(aI)
const m=e.event[cA](),p=h[aJ](e=>e[0]===m)
if(!p||u<0)return n("Use the exact recruitment event on the current Canon Calendar.")
const g=await game.files("World Event").get(m)
if(!g||g[ak]!==m)return n("The recruitment event is missing.")
if(![a5,ax][ad](g[ar]))return n(m+" is already "+g[ar]+bZ)
const w=g[cE]?.[0],y=g[ch]?.[0],b=(e,t)=>e&&t&&(e[aa]?e[aa]===(t[ab]||t[aa]):e.slug?e.slug===(t[cr]||t.slug):e[ai]&&e[ai][ah]()===t[ak]?.[ah]())
if((y?.slug||null)!==p[4]||g[aY]?.slug!==p[2]||g.factions?.[0]?.slug!==p[3]||1!==g[cE]?.[ac]||"joins_faction"!==w.change||!w.primary||!b(w[aE],g[aY])||!b(w[a7],g.factions[0])||!g.causes?.[ac]||g.world_changes_applied)return n("Check the recruitment event and its participants before deciding.")
const[v,k]=await game.files("Character").getMany([g[aY],...y?[y]:[]]),S=await game.files("Faction").get(w[a7])
if(!b(g[aY],v)||!b(w[a7],S)||y&&!b(y,k))return n("Check the missing participant or faction.")
const I=p[5]&&await game.files("Faction").get(p[5])
if(p[5]&&I?.[cr]!==p[5])return n("Check the previous faction.")
const $=await a(game,a6)||{},M=r[aq][aJ](e=>bo===e[ai])?.[aP]||[],j=[v,k][af](Boolean),N=j.map(e=>{const t=r[am][aJ](t=>b(t[ao]?.[aa]?t[ao]:t,e)),n=t?.[au]||M[aD](t=>aw!==t[aR]&&t[aG]?.[aD](t=>b(t.ref,e))),a=$.at?.[e[ab]],i=$[a8]?.[e[ak]]?a8:t?.out?"out":e[a$]&&"alive"!==e[a$]?e[a$]:e[aj]||aO
return{name:e[ak],id:e[ab],player:!!t?.[au],party:!!n,here:!!t,availability:i,at:t?r[aQ]?.[ai]||"present":a?.[0],recorded:a,faction:e[az]?.slug,situation:d(e[aZ],200),history:T(JSON[al]([e.notes,e[aZ],e[aS]?.[af](e=>j[aD](t=>b(e[aL],t)))]))}}),x=S[bc]||[],C=v[bO]||[],P=x[aD](e=>b(e[bl],v)),O=C[aD](e=>b(e,S)),_=b(v[az],S),E=I?.[bc]||[],L=E[aD](e=>b(e[bl],v)),A=M[aD](e=>aw===e[aR]&&e[aG]?.[aD](e=>b(e.ref,S))),F=g.causes[aM](0,5).map(e=>d(e.condition,200)+bR+e[ar]+")"),J={event:m,day:s,requires:F,party:N,faction:S[ak],enrolled:P,tied:O,primary:_},q=T(JSON[al]([J,g.causes,A,L,S[ar],k&&S.boss,v[bO]])),W=k?.[ak]||S[ak],[D,z]=N,R=N[aD](e=>aO!==e[bH])||S[ar]&&ax!==S[ar]||g.causes[aD](e=>"intact"!==e[ar])?"A participant or a required condition is unavailable.":!k||b(k[az],S)&&b(S.boss,k)?_||!v[az]||b(v[az],I)?D[bB]&&!_?"Let the player choose first. Record their chosen primary faction before confirming their own membership.":!D[b$]||_||A||z?.[bB]?"":"Respect the player's existing crew and choice.":"Check the recruit's current commitment.":"The captain no longer represents that crew.",V=!_&&z&&(z[b$]&&!z[ci]&&!D[b$]||D[ci]!==z[ci]||!D[ci]&&D.at&&z.at&&D.at!==z.at&&![D.at,z.at][aD](e=>"crew"===e||e[aC]("with ")))&&"The live records put the travelers apart. Establish their meeting first."
if(e.auto&&!_){const t=r[aq][af](e=>/^(Split Party|Guests aboard)$/[a0](e[ai]))[aN](e=>e[aP]||[])[aN](e=>e[aG]||[]),n=M[aJ](e=>aw===e[aR])?.[aG]?.[0]?.ref,a=n&&!A?await game.files("Faction").get(n[aa]||n[ao]?.[aa]||n[ai]):null,i=e=>t[aD](t=>b(t.ref,j[e]))||a?.[bc]?.[aD](t=>b(t[bl],j[e])),s=D[b$]&&!D[bB]&&!e.no&&(A||z?.[bB]),o=!s&&j[aJ](e=>{const t=$.states?.[e[ab]]?.[0]||f.base?.[e[ab]]?.[0]
return t&&T(e[aZ]||"")!==t}),l=!e.changed&&!R&&!V&&!o&&(!k||z?.[ci]&&!z[bB])&&D[ci]&&!D[bB]&&!D[b$]&&!i(0)&&!i(1)&&!e.no,c=!e.changed&&!R&&s||l&&e.told,d=!c&&N[aJ]((e,n)=>e[b$]||e[ci]||t[aD](e=>b(e.ref,j[n]))||a?.[bc]?.[aD](e=>b(e[bl],j[n]))),u=N[aJ](e=>aO!==e[bH]),h=d?d[ai]+" is with the player":u?u[ai]+" is "+u[bH]:e.changed||R&&"the records speak against it"||(o?"play changed where "+o[ak]+" stands":"")
if(c&&(e.near=1),h)return{why:h,would:l,bar:R||V,reviewed:q,who:v[ak],target:k?.[ak]||S[ak]}}e.auto&&Object.assign(e,{reviewed:q,met:!0,accepted:!0,outcome:_?v[ak]+" belongs to the "+S[ak]+bZ:k?v[ak]+" met "+k[ak]+" and joined the "+S[ak]+bZ:"The "+S[ak]+" accepted "+v[ak]+bZ})
const B=e=>t(e+" Keep this choice open unless both sides agreed or it is permanently impossible.",{review:{...J,reviewed:q},next_call:"For a final decision, run World Update with recruit "+JSON[al]({event:m,reviewed:q})+". Inside recruit choose one option. For a confirmed join, add met true, accepted true and outcome describing the meeting and agreement. For permanent refusal or impossibility, add only permanent true and instead explaining why. Name "+v[ak]+b7+W+" in either account. Otherwise stop."})
if(!1===e[bT]&&!e[cj]){const e=await a(game,aB)||{}
return(e[m]||={}).no=1,await i(game,aB,e),t(v[ak]+" has not joined. The choice stays open.")}if(e.reviewed!==q)return B("Check the meeting, freedom to choose and both decisions, including any offscreen encounter.")
const G=e=>bu+e[ah]()[av](/[^\p{L}\p{M}\p{N}]+/gu,bu)[cA]()+bu,U=k?"":W[av](/s$/,""),K=e=>e[ah]()[ad](v[ak][ah]())&&(e[ah]()[ad](W[ah]())||!!U&&G(e)[ad](G(U))),H=e=>B("The "+e+" must name "+v[ak]+b7+W+bZ)
if(e[cj]&&K(d(e[ck],400))&&!e[bT]&&!e.met&&!e[bU]&&!_)return await g[a2]({status:"diverged",resolution_notes:(g[b8]||"")+"\nDay "+o+bq+d(e[ck],400)}),t("Recorded the alternative to "+m+bZ,{diverged:m})
if(e[cj]&&e[ck]&&!e[bT]&&!e.met&&!e[bU]&&!_)return H("text in instead")
const Z=d(e[bU],400)
if(e[ck]||!e.met||!e[bT])return B("No confirmed meeting and mutual acceptance on record.")
if(!e.auto&&!K(Z))return H(bU)
if(!e.auto&&(R||V))return n(R||V)
const Q={}
if(!_){Q[az]=w[a7]
const t=v[ab],n=$.states?.[t]||[f.base?.[t]?.[0]||"",-1],r=n[0],a=v[aZ]||"",i=bC+o+bq+Z,s=T(a)===r?i:i+bu+a
!(e.auto&&n[1]>u)&&s[ac]<=500&&s[cA]()[bG](/\s+/)[ac]<=50&&!a[ad](Z)&&(Q[aZ]=s),T(a)!==r?n[0]="played":Q[aZ]&&(n[0]=T(Q[aZ])),n[2]||=f.base?.[t]?.[2]||aO,n[3]=S[cr],($.states||={})[t]=n,($.joinDay||={})[t]=o,L&&await I[a2]({roster:E[af](e=>!b(e[bl],v))})}const X=_?C:C[af](e=>!b(e,I));(!O||X[ac]<C[ac])&&(Q[bO]=O?X:[...X,w[a7]]),w.rank&&!v.rank_held&&(Q.rank_held=e.auto&&$.owed?.[v[ab]]||w.rank),Object.keys(Q)[ac]&&await v[a2](Q),P||await S[a2]({roster:[...x,{member:g[aY]}]}),_||(!k||D[b$]||D.recorded?.[1]>u||(($.at||={})[v[ab]]=["crew",u]),await i(game,a6,$))
const Y=_?s:o
return await g[a2]({status:cs,last_fired_day:Y,world_changes_applied:!0,resolution_notes:(g[b8]||"")+"\nDay "+Y+bq+Z}),t("Recorded "+v[ak]+" with "+S[ak]+" on Day "+Y+bZ,{joined:m,news:!_&&!e.near&&Z,go:e.near&&A&&!D[b$]&&v[ak]})}const E=e=>Number[cD](e)&&e>=0
function L(e){const t=e?.[aR]??e,n=ba==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[b5](t)
if(!n)return null
let r=+n[2]
if(n[4]?!r||r>12:r>23)return null
n[4]&&(r=r%12+("pm"===n[4][ah]()?12:0))
const a=60*(24*+n[1]+r)+ +n[3]
return E(a)?a:null}async function A(game,e,t){const n=await a(game,"Cleared Flunkies")
return n?.[aQ]===(e=>e[aQ]?.[ao]?.[aa]||e[aQ]?.[ai]||JSON[al](e.travel||null))(e)&&n[a4]===(e=>e?.[aP][aJ](e=>bd===e[aR])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const F=e=>String(e||"")[cA]()[av](/ +\d+$/,""),J=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][ad](e),q=e=>((e[aq]||[])[aJ](e=>bo===e[ai])?.[aP]||[])[af](e=>bg===e.kind&&aw!==e[aR])[aN](e=>e[aG]||[]).map(e=>String(e.ref?.[ai]||"")[ah]())[af](Boolean),W=(e,t,n=t[ao]?.[ai])=>[t[ai],n][aD](t=>t&&e[ad](String(t)[ah]())),D=e=>new Set(q(e)),z=(e,t)=>e[au]||bD===e[ct]||aW!==e[ct]&&(t.has(R(e[ai]))||t.has(R(e[ao]?.[ai]))),R=e=>String(e||"")[ah](),V=e=>R(F(e)),B=(e,t)=>[e.seat,...e.locations||[]][aD](e=>"location"===e?.[ag]&&e[aa]===t),G=(e,t)=>t?.[a7]?.[aa]===e[ab]&&[e.flagship,...e.ships||[]][aD](e=>e?.[aa]===t[ab]),U=e=>e&&Number[bh](e.capacity)?y(e.capacity,0,24):24,K=(e,t)=>{const n=t?.jobs?.[bV],r=e[aQ]?.[ao]?.[aa]
return r&&n?.at===r&&!n.c?n.back:r},H=e=>a9===(e[ao]||e.of)?.[ag]&&(e[ao]||e.of)[aa],Z=(e,t,n)=>!e[au]&&aW===e[ct]&&!n?.[e[ai]]&&t[ad](H(e)),Q=e=>ax===e[ar]
function X(e,t,n){const r=e=>null!=n&&null==L(e)?function(e){const t=e%1440,n=Math.floor(t/60)
return bC+Math.floor(e/1440)+bb+(n%12||12)+":"+String(t%60).padStart(2,"0")+bu+(n<12?"am":"pm")}(n):e,a=e[bP][af](e=>null==n||n-(L(e[bx])??n)<1440).map(e=>({...e,time:r(e[bx])})),i=Math.min(e[b_]+e[bP][ac]-a[ac],Math.max(0,t-e[cl][ac]-a[ac]))
return{...e,ready:i,wounded:a,missing:e[cl].map(r)}}async function Y(game,e,t,n,r){const a=K(e,t)
if(!a)return
const i=e[aQ][ao],s=t?.[be]?.[b0]||{}
let o
if(bE===i[ag]){const e=await game.files("Ship Compartment").get(i)
if(!e?.[cu])return
if(o=await game.files("Ship").get(e[cu]),!o||o[ab]!==e[cu][aa])return}else cu!==i[ag]&&a===i[aa]||(o=await game.files("Ship").get(a))
const l=o?.[ab]||a
if(!n){const i=r[af](e=>{return e.of&&(t=e[ai],/\bpirates$/i[a0](F(t)))
var t}),c=Object[bj](s)[af](e=>e.site===l),f=c[af](n=>e[am][aD](e=>Z(e,n[b9],t[be]?.[ay]))||r[aD](e=>n.names[ad](R(e.of||e[ai]))||n[b9][ad](e.of))),d=o?.[a7]||1===f[ac]&&f[0].owner||1===i[ac]&&F(i[0][ai])||1===c[ac]&&c[0].owner
n=d?await game.files("Faction").get(d):await async function(game,e,t,n,r){const a=e[am][af](e=>aW===e[ct]&&!e.out&&H(e)&&!t?.[be]?.[ay]?.[e[ai]]&&r[aD](t=>R(t[ai])===R(e[ai])))
if(!a[ac])return
const i=n===e[aQ][ao][aa]?e[aQ][ai]:t.jobs[bV][ai],s=await game.files("Lore").get("Script Data - Factions"),o=[]
for(const e of String(s?.content||"")[bG]("\n")){const t=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[b5](e)
t&&t[3][bG](bb)[aD](e=>e[aC](i+bR)&&e.endsWith(")"))&&o[aA](t[2])}if(1!==o[ac])return
const l=await game.files("Faction").get(o[0])
return l&&B(l,n)&&l[bm]?.[aD](e=>a[aD](t=>H(t)===e[aa]))?l:void 0}(game,e,t,a,r)}if(!n?.[bm]?.[ac]||(o?!G(n,o):!B(n,l)))return
const c=n[ab]+"|"+l,f=n[bm].map(e=>e[aa])[af](e=>e&&!J(e))
if(!f[ac])return
const d=U(o)
return{key:c,faction:n,r:X(s[c]||{owner:n[ab],site:l,ship:!!o,ready:d,wounded:[],lost:0,missing:[]},d,L(e[bx])),kinds:f,enabled:Q(n)&&(!o||0!==o.hull)}}async function ee(game,e,n,r,a,i){const{key:s,r:o,kinds:l,enabled:c}=r,f=n?.[be]||{},d={key:s,at:e[aQ][ao][aa],home:K(e,n),enabled:c,before:a[af](e=>e.out).map(e=>e[ai])},u=n||await t(game,!0)
return await u[a2]({marks:{...f,Muster:d,Reserves:{...f[b0],[s]:{...o,kinds:l,names:i}}}}),d}async function te(game,e,t,n,r){const a=e[aq][aJ](e=>ap===e[ai]),i=e[am][bS](await A(game,e,a))[af](e=>Z(e,r[b9],t[ay])&&!n.before[ad](e[ai]))[ac]
return{used:i,free:n.enabled?Math.max(0,r[b_]-i):0}}async function ne(game,e,t){if(!t?.[aa])return!1
const n=e=>[a8,cv,b1,"defected"][ad](e)
if(e[bc]?.[aD](e=>e[bl]?.[aa]===t[aa]&&n(e[ar])))return!0
const r=await game.files(a3===t[ag]?aX:an).get(t)
return n(r?.[aj])||a8===r?.[a$]}let re={}
const ae=e=>{const t=(e=>String(e??"")[ah]().normalize("NFD")[av](/[\u0300-\u036f'’"]/g,"")[av](/[^\p{L}\p{M}\p{N}]+/gu,"-")[av](/^-|-$/g,""))(e)
return re[t]||t},ie={2:1,5:1,10:3,20:5},se=e=>e<=3?2:e<=7?5:e<=14?10:20
function oe(e,t){const n=e=>String(e||"")[ah]().match(/[\p{L}\p{M}\p{N}]+/gu)||[],r=n(e),a=n(t),[i,s]=r[ac]<a[ac]?[r,a]:[a,r]
return i[ac]>0&&i[cB](e=>s[aD](t=>((e,t)=>e===t||e[ac]>=4&&t[ac]>=4&&(t[aC](e)||e[aC](t)))(e,t)))}const le=[[20,/\b(hunt|hunting|expedition|voyage|another (?:town|island|village))\b/],[10,/\b(search|searching|look for|looking for|find|finding|track|tracking|trade|trading|sell|selling|bargain|bargaining|infiltrat\w*|sneak\w*|spy|spying|steal\w*|rescu\w*|train|training|repair\w*|build(?:ing)? (?:a|an|the|up)|investigat\w*)\b/],[2,/\b(buy|buying|shop|shopping|fetch|fetching|deliver\w*|carry|carrying|message|errand|bring|bringing|collect\w*|cook|cooking)\b/],[5,/\b(guard\w*|watch\w*|scout\w*|ask|asking|heal\w*(?! from)|treat\w*|patrol\w*|lookout|protect\w*|working|studying|research\w*|follow\w*|shadow\w*)\b/]],ce=/\b(captive|captured|prisoner|imprisoned|jail\w*|custody|cell|tied|held|chained|locked|kidnapped|caught|arrest\w*|unconscious|wounded|injured|hurt|cornered|dead)\b/,fe=/\b(captur\w*|captiv\w*|prison\w*|chain\w*|hostages?|cage\w*|cells?|brig|dungeon|taken|trapped|shackle\w*|abducted|restrained|bound(?! for)|gagged|surrounded|detain\w*|\w*cuff(s|ed)|enslav\w*|slaves?|execut\w*|confined)\b/
function de(e,t,n,r){const a=f(e),i=a+bu+f(t),s=e=>{const t=a.search(e)
return t<0?1e9:t},[o,l]=le.map(([e,t])=>[e,s(t)]).reduce((e,t)=>t[1]<e[1]?t:e)
if(s(ce)<l)return 0
if(r)return r
const c=n[aD](e=>e&&i[ad](e))||/\b(the|our|on|crew s|crews) (ship|deck)\b/[a0](i)
return 1e9===l||c&&/\b(guard\w*|watch\w*|mind\w*|stay\w*|wait\w*|keep\w*|rest\w*)\b/[a0](a)?0:o}const ue=e=>{const t=f(e)
return/\b(sneak\w*|spy|spying|infiltrat\w*|shadow\w*|tail\w*|follow\w*|steal\w*)\b/[a0](t)?"stealth":/\b(ask|asking|talk\w*|trade|trading|sell|selling|bargain\w*|rumou?rs?|message|buy|buying|persuad\w*)\b/[a0](t)?"empathy":/\b(carry|carrying|build\w*|haul\w*|climb\w*|hunt|hunting|train|training|rescu\w*|chas\w*)\b/[a0](t)?"athletic":/\b(repair\w*|research\w*|study\w*|read\w*|heal\w*|treat\w*|chart\w*|investigat\w*)\b/[a0](t)?"knowledge":"observation"}
export default defineScript({visibility:"gm",description:"Run Meet with scene instead. Internal to Meet, Fight and World Update. Saves relationship and recruitment changes. Takes no input from the GM.",input:{by:{type:"string"},request:{type:"string"},public_scene:{type:"boolean",optional:true}},async run(e,{game}){if("f5x"===e.by)return async function(e,a){if("f5x"!==e.by)return async function(game,e="Run Fight."){throw new Error((await t(game))?.[a4]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(a.game)
const i=a.game,s=i.currentState,o=[0,0,0],l=new Map,game={currentState:{get:()=>s.get(),turnOrder:()=>s.turnOrder(),update:(...e)=>(o[0]++,s[a2](...e))},files:e=>{const t=i.files(e)
return{get:async(n,r)=>{const a=!r&&n&&e+"|"+(n[aa]||n.slug||n[ai]||n),i=a&&l.get(a)
if(i)return i
o[1]++
const s=await t.get(n,r)
return a&&s&&l.set(a,s),s},getMany:(e,...n)=>(o[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=l.get("pc")||(o[1]++,await i.playerCharacter())
return e&&l.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},c=await(async(e,a)=>{const i=JSON[bt](e[bn])
return i.zone?async function(game,{zone:e,clear:t},n){const r={signal:e}
let a
try{a=JSON[bt](e)}catch{return r}if(!a?.at||!a[a4]||a.zone&&!Array[bk](a.zone)||t&&!a.zone?.[ac])return r
const i=a.spots
let s
if(!t){if(!Array[bk](i)||!i[ac]||i[ac]>2||i[aD](e=>!/^([A-Z]+)[1-9]\d*$/[a0](e))||new Set(i).size!==i[ac])return r
const e=await game.currentState.get(),t=await game.currentState.turnOrder(),n=e[aq][aJ](e=>ap===e[ai])
if(e[aQ]?.[ao]?.[aa]!==a.at||!e.map?.grid||e.map.isParentMap||n?.[aP][aJ](e=>bd===e[aR])?.text!==a[a4]||t?.tracker!==n[ai])return r
if(s=a.due-t.round,!Number[bh](s)||s<1)return r}try{const e=await game.files("Location").get(a.at)
if(e?.[ab]!==a.at)return r
n[1]++
const o=await e.map()
if(!o?.ownMap)return r
const l=o.areas||[],c=l[af](e=>!e[ao]&&!e.exit&&!e.image&&!e.locked&&cF===e.color&&a.zone?.[aD](t=>t.id===e.id&&t[ai]===e[ai]&&t.square===e.center?.square))
if(t)return c[ac]&&await e.updateMap({areas:Object.fromEntries(c.map(e=>[e.id,null]))}),r
if(!o.grid)return r
const f=e=>e+bW+s+(1===s?" round":" rounds"),d={},u=[]
for(const e of i){const t=c[aJ](t=>t.center.square===e),n=f(e)
t?t[ai]!==n&&(d[t.id]={name:n}):l[aD](e=>e[ai]===n)||u[aA]({kind:"area",name:n,squares:[e],color:cF})}if(!u[ac]&&!Object.keys(d)[ac])return r
const h=(await e.updateMap({...u[ac]&&{add:u},...Object.keys(d)[ac]&&{areas:d}})).areas[af](e=>c[aD](t=>t.id===e.id)||!l[aD](t=>t.id===e.id)).map(e=>({id:e.id,name:e[ai],square:e.center.square}))
return{signal:JSON[al]({...a,zone:h})}}catch(e){if(!["LOCKED","NOT_OWN_MAP","REFERENCE_NOT_FOUND","SCHEMA_VALIDATION"][ad](e.code))throw e
return r}}(a.game,i,a.spent):i.ff?async function(game,e){const t=await game.currentState.get(),a=t[aq][aJ](e=>ap===e[ai])?.[aP][aJ](e=>bd===e[aR])?.text
if(!a)return{card:"",said:"",turned:0}
const i=await n(game,a4,"ff"),s=i?.id===a?i:{id:a,n:{}},o={...s.n},l={...s.p},c=[...s.t||[]],f=[]
for(const[t,n,r]of e.r||[])/hit$/i[a0](n)?f[aA]([t,e.ff]):r&&(l[r]=[t,e.ff])
const d=await game.playerCharacter()
for(const[e,t]of Object[aG](l))d?.scene_state?.card_marks?.[ad]("roll:"+e)&&(f[aA](t),delete l[e])
const u=[],h=[],p=q(t),g=await n(game,be,ay)||{},w=e=>!e[ao]&&!g[e[ai]]&&(e.of?.[aa]||e.of?.[ai])
for(const[e,n]of f){const r=t[am][aJ](t=>t[ai]===e),a=r&&w(r),i=a||e,s=o[i]||[]
if(!r||s[ad](n))continue
o[i]=[...s,n]
const l=o[i][ac]<2?[]:t[am][af](e=>(a?w(e)===a&&bD===e[ct]:e===r)&&!e.out&&aW!==e[ct])
if(!l[ac])continue
const f=r[ao]||g[e]?.id,b=f&&await game.files(aE===r[ao]?.[ag]?an:aX).get(f),v=b?.[aS]||[],k=y(Math.trunc(v[m(v,d)]?.trust||0),-5,5),S=l.map(e=>e[ai])[bN](bb),I=1===l[ac],{total:$}=await game.roll("1d10"+(k<0?k:"+"+k),{reason:S+": loyalty + trust "+k,kind:"chance"}),M=$>=6
if(u[aA](S+": loyalty "+($-k)+" + trust "+k+" = "+$+bq+S+(M?I?" stays.":" stay.":I?" turns on you.":" turn on you.")),M)continue
await game.currentState.update({people:Object.fromEntries(l.map(e=>[e[ai],{side:aW}]))}),h[aA](S+(I?" has turned: an enemy now.":" have turned: enemies now."))
const j=I&&p[aJ](e=>W([e],l[0]))||""
c[aA]({names:l.map(e=>e[ai]),row:j,say:I?S+" turned on you in the fight. "+(j?"If "+S+" leaves the party, run Challenge Shift. If "+S+" stays, set ":"If "+S+" stays with you, set ")+S+"'s side back to ally.":S+" turned on you in the fight. If they stay with you, set each side back to ally."})}await r(game,a4,"ff",{id:a,n:o,p:l,t:c})
const b=u.map(e=>bu+e)[bN]("")
return{card:b,said:b+h.map(e=>bu+e)[bN](""),turned:h[ac]}}(a.game,i):async function(game,{encounter:e,cast:n,join:r,call:a}){const i=await game.currentState.get(),s=await t(game)
if(a)return async function(game,e,t,{owner:n,site:r,kind:a}){const i=await game.files("Faction").get(n)
if(i?.[ab]!==n||!Q(i)||K(e,t)!==r||!B(i,r))return{}
const s=await Y(game,e,t,i,[])
if(!s?.enabled||s.r[cu]||s.r.site!==r||s.r.owner!==n)return{}
const o=t?.[be]||{},l=o.Muster
if(l&&(l.key!==s.key||!l.enabled||l.at!==e[aQ]?.[ao]?.[aa]||l.home!==r))return{}
const{kinds:c,r:f}=s,d=e[am][af](e=>Z(e,c,o[ay])),{free:u}=await te(game,e,o,l||{enabled:!0,before:d[af](e=>e.out).map(e=>e[ai])},{...f,kinds:c})
if(!u||a&&!c[ad](a))return{}
const h=(await game.files("Monster").getMany(a?[a]:c[aM](0,6))).filter(Boolean).find(e=>br===e[bw]&&!e.members?.[ac]&&e.home?.[aD](e=>e[aa]===r))
return!h||a&&h[ab]!==a||f[bP][aD](e=>e.id===h[ab]&&V(e.token)===R(h[ak]+" patrol"))?{}:(a&&!l&&await ee(game,e,t,s,d,f.names||[R(h[ak])]),{id:h[ab],name:h[ak],free:u})}(game,i,s,a)
if(r)return async function(game,e,t,{id:n,name:r,count:a}){const i=t?.[be]||{}
let s=i.Muster,o=i[b0]?.[s?.key]
const l=e[am][aJ](e=>R(e[ai])===R(r))
if(l&&(bD===l[ct]||l[au]||l[ao]&&a9!==l[ao][ag]||i[ay]?.[l[ai]]))return{}
const c=e[aq][aJ](e=>ap===e[ai])
if(J(n)){const t=e[am][bS](await A(game,e,c)),r=Math.max(0,3-t[af](e=>H(e)===n)[ac])
return!a&&l?{}:{limit:Math.min(a||1,r)}}if(!o||s.at!==e[aQ]?.[ao]?.[aa]){const a=await Y(game,e,t,null,[{name:r,of:n}])
if(!a?.[b9][ad](n))return{}
o={...a.r,kinds:a[b9]}
const l=e[am][af](e=>Z(e,o[b9],i[ay]))
s=await ee(game,e,t,a,l,o.names||[])}if(!o[b9][ad](n))return{}
const{used:f,free:d}=await te(game,e,i,s,o),u=d+(!a&&f<=o[b_]&&l&&!l.out&&!c[aP][aJ](e=>"order"===e.kind)?.[aG][aD](e=>R(e[ai])===R(r))?1:0)
return u<(a||1)?{limit:u}:{}}(game,i,s,r)
const o=e?.[a7]&&await game.files("Faction").get(e[a7]),l=await Y(game,i,s,o,e?.generic?[...n,{of:e.generic}]:n)
let c=e?await async function(game,e,{faction:t,generic:n,count:r,level:a,entry:i,close:s},o,l,c,f){const d=new Map
let u,h=[]
const m=new Set((e[am]||[])[af](e=>!e.out).map(e=>R(e[ai]))),p=o[af](e=>!m.has(R(e[ai]))),g=p[aD](e=>e.of)?await game.files("Monster").getMany(p.map(e=>e.of||e[ai])):[],w=(e,t)=>{const n=g[p[bK](e)]
return n?n[ab]===t[ab]:!e.of&&V(e[ai])===V(t[ak])},y=(e,t)=>w(e,t)&&(e[b2]>1||br===t[bw]&&V(e[ai])===V(t[ak]))
if(t){if(!l)throw new Error("No Faction called "+t+". Check its name or slug and run Fight again.")
for(const e of l[bc]||[])e[bl]?.[aa]&&d.set(e[bl][aa],e[ar])
const n=l.boss?.[aa]
n&&!d.has(n)&&d.set(n,null)
const i=(await game.files("Monster").getMany(l[bm]||[])).filter(Boolean)
h=i
const s=i[af](e=>!J(e[ab])),o=s[af](e=>br===e[bw]),m=o[ac]||r>1?o:s,g=c&&o[aJ](t=>e[am][aD](e=>!e.out&&!e[bI]&&Z(e,[t[ab]],f?.[ay])))
u=g||i[aJ](e=>p[aD](t=>y(t,e)))||m[aJ](e=>e[ab]===c?.r[cm])||c&&o[0]||m[cC]((e,t)=>Math.abs(e.level-a)-Math.abs(t.level-a)||e.level-t.level)[0]}else u=await game.files("Monster").get(n)
const b=D(e),v=(e[am]||[])[af](e=>!e.out&&!e[bI]&&!z(e,b)),k=new Set(o.map(e=>R(e[ai]))),S=v[af](e=>d.has(e[ao]?.[aa])&&!k.has(R(e[ai]))),I=[]
for(const e of[an,aX]){const t=S[af](t=>R(e)===t[ao][ag])
if(!t[ac])continue
const n=await game.files(e).getMany(t.map(e=>e[ao]))
t.forEach((t,r)=>{const a=n[r],i=d.get(t[ao][aa])
!a||i&&![aO,cw][ad](i)||(aX!==e||a[a9])&&(a[aj]&&![aO,cw][ad](a[aj])||I[aA]({name:t[ai]}))})}const $=[...o,...I]
if(!u){if(t&&!r&&(I[ac]||v[aD](e=>k.has(R(e[ai]))&&d.has(e[ao]?.[aa])))&&$[ac]<=12)return{fighters:$}
throw new Error(t?t+" has no linked "+(r>1?"Flunky":"Monster")+" for this encounter. Name its opponents in fighters or add the faction's Monster link.":"The generic Monster "+n+" is missing.")}const M=u[ak],j=c&&v[aJ](e=>Z(e,[u[ab]],f?.[ay])),N=v[af](e=>{return aW===e[ct]&&V(e[ai])===V(j?.[ai]||M)&&(!c||!f?.[ay]?.[e[ai]])&&(t=e.of,n=u,!!t&&(t[aa]?t[aa]===n[ab]:R(t[ai])===R(n[ak]))||e[ao]?.[aa]===u[ab])
var t,n}),x=N[aJ](e=>R(e[ai])===R(M))||N[0],C=new Set(N.map(e=>R(e[ai]))),P=p[aJ](e=>w(e,u)&&V(e[ai])===V(M))||(!x||c)&&p[aJ](e=>y(e,u)),O=P?p[af](e=>w(e,u)&&V(e[ai])===V(P[ai])):[],T=$[af](e=>C.has(R(e[ai]))||O[ad](e)),_=$[af](e=>!T[ad](e))
let E=x?.[ai]||P?.[ai]||M
const L=new Set([...e[am]||[],..._].map(e=>V(e[ai])))
for(let e=1;!x&&L.has(V(E));e++)E="Squad "+e+bu+M
if(_[ac]>=12)throw new Error("This encounter needs one more Fighters row. Keep at most 11 other entries before adding the troop.")
const A=[O[ac],...T.map(e=>e[b2]||1)],F=br===u[bw]?Math.max(r||(O[aD](e=>e[b2])?1:u.default_count)||1,N[ac],...A):Math.max(P&&r||1,...A),q={name:E,of:M,count:F}
return{fighters:[..._,q],roster:h,group:q,bring:!x}}(game,i,e,n,o,l,s?.[be]):{fighters:n}
const f=await async function(game,e,t){const n=new Map,r=new Map
for(const a of t[bX]){const t=e[am][aJ](e=>R(e[ai])===R(a[ai]))
if(t?.[ao]&&a9!==t[ao][ag])continue
const i=H(t||{}),s=a.of&&R(t?.of?.[ai])!==R(a.of)||!i&&!t?await game.files("Monster").get(a.of||a[ai]):null,o=s?.[ab]||i
if(i&&s&&i!==o)throw new Error("Check the troop file for "+a[ai]+" before initiative.")
if(n.set(a,o),!J(o))continue
const l=r.get(o)||0
if(l+(a[b2]||1)>3)throw new Error((s?.[ak]||t.of?.[ai]||t[ao]?.[ai])+" has three people. Run Fight with at most three or ask for ordinary faction troops.")
r.set(o,l+(a[b2]||1))}return n}(game,i,c)
l&&(c=await async function(game,e,t,n,r,a){const{r:i,kinds:s,faction:o,enabled:l}=n,c=t?.[be]||{},f=e[am],d=f[af](e=>Z(e,s,c[ay])),u=d[af](e=>!e.out),h=r[bc]?.[ac]?r[bc]:(await game.files("Monster").getMany(o[bm])).filter(Boolean)
r[bc]=h
const m=h.map(e=>R(e[ak])),p=e=>f[aJ](t=>R(t[ai])===R(e)),g=[],w=[],y=[]
let b=l?Math.max(0,i[b_]-u[ac]):0
for(const t of r[bX]){const n=p(t[ai])
if(n&&(n.out||z(n,D(e))||c[ay]?.[n[ai]]||n[ao]&&a9!==n[ao][ag])){g[aA](t)
continue}const o=a.get(t)
if(!s[ad](o)){g[aA](t)
continue}const l=u[af](e=>H(e)===o&&V(e[ai])===V(t[ai]))[ac],f=t[b2]||1,d=Math.min(f,l+b)
b-=Math.max(0,d-l),d<f&&y[aA](d+" of "+f+bu+t[ai]+" ready here."),d&&(t[b2]&&(t[b2]=d),t!==r.group&&i[cm]||(i[cm]=o),w[aA](t[ai]),g[aA](t))}if(!w[ac]&&!y[ac])return r
if(u[ac]>i[b_])throw new Error("Only "+i[b_]+" troops ready here. Set "+u[aM](i[b_]).map(e=>e[ai])[bN](bb)+" to neutral, then play the scene or run Fight with the standing opponents.")
if(!g[aD](t=>{const n=p(t[ai])
return!n||!n.out&&!z(n,D(e))}))throw new Error("No ready troops here. Play the scene or run Fight with the standing opponents.")
return await ee(game,e,t,n,d,m),{...r,fighters:g,roster:h,local:w,free:b,notes:y}}(game,i,s,l,c,f))
const d=c[bX][bK](c.group)
return{fighters:c[bX],group:d,bring:d>=0&&!!c.bring,notes:c.notes||[],local:c.local||[],free:c.free||0,roster:(c[bc]||[]).map(e=>({id:e[ab],level:e.level,npc_type:e[bw]}))}}(a.game,i)})(e,{...a,game,spent:o})
return!c||"object"!=typeof c||Array[bk](c)?c:{...c,spent:o}}(e,{game})
if("joins"===e.by)return async function(game,e){const t=await game.currentState.get(),n=Number((/\bday\s+(\d+)/i[b5](String(t[bx]?.[aR]||t[bx]||""))||[0,0])[1])||t[bx]?.day
if(!n||t[aq][aD](e=>ap===e[ai]))return{}
const r=await a(game,aB)||{},s=JSON[al](r),o=game.currentTurn
let l
try{l=JSON[bt](/```state\s*([\s\S]*?)```/[b5]((await game.files("Lore").get("Canon Calendar")).content)[1]).recruitments}catch{return{}}if(!Array[bk](l)||4!==l[ac]||l[aD](e=>!Array[bk](e)||ba!=typeof e[0]))return{}
const c=await game.files("World Event").getMany(l.map(e=>e[0])),d=c.map((e,t)=>({e,name:l[t][0],due:l[t][1]}))[af](({e})=>e&&[a5,ax][ad](e[ar]))
if(!d[ac])return c[cB](Boolean)&&await i(game,aB,{done:!0}),{}
const u=e=>e&&t[am][aJ](t=>t[ao]?.[aa]?t[ao][aa]===e[aa]:f(t[ao]?.slug||t[ai])===f(e.slug))
for(const t of d)t[bf]=r[t[ai]]||={},t.key=u(t.e[aY])&&!u(t.e[aY])[au]?ci+(u(t.e[ch]?.[0])?"+":""):"",t.met=e&&t.key&&(t[bf].key||"")[ac]<t.key[ac]
const h=await game.files("World Event").getMany(d.map(e=>e.e[bY]?.[0])[af](Boolean)),m=(await a(game,a6))?.hat,p=e=>m&&!e.met&&[a5,ax][ad](h[aJ](t=>t?.[ab]===e.e[bY]?.[0]?.[aa])?.[ar]),g=e&&!(r.next>o),w=d[af](e=>e.due<=n),y=g&&w[af](e=>e[bf].q&&!p(e)&&!(e[bf].n?.[0]===n&&e[bf].n[1]>1))[cC]((e,t)=>(e[bf].asked||0)-(t[bf].asked||0))[0],b=d[af](e=>e.met||!p(e)&&e.due<=n&&(e===y||!e[bf].q||o-e[bf].at>11))[cC]((e,t)=>!!t.met-!!e.met||(t===y)-(e===y)||(e[bf].at||0)-(t[bf].at||0)||e.due-t.due)
let v=null,k=0
for(const e of b){const t=e.e[bY]?.[0]&&h[aJ](t=>t?.[ab]===e.e[bY][0][aa]),a=t&&[a5,ax][ad](t[ar])
if(a&&!e.met&&n<e.due+3)continue
if(++k>2)break
e[bf].at=o
const l=await _(game,{event:e[ai],auto:Math.min(e.due,n),no:e[bf].no,told:n>e.due&&e[bf].told&&e[bf].told<n,changed:e.due>n?"its day has not come":t?cs!==t[ar]?t[ak]+(a?" is still open":" went another way"):"":"check what came before it"})
if(l.joined)return JSON[al](r)!==s&&await i(game,aB,r),l.go?{text:cn+l.go+" is of the crew now. When they travel with the player, run Challenge Shift with go: "+JSON[al]([l.go])+bZ}:{text:l.news&&n-e.due<4?"GM only. Away from the player: "+l.news+" Tell it only as news they could hear.":null}
e[bf].q=l.why?1:0,l.why?v||e[bf].n?.[0]===n&&e[bf].n[1]>1||!e.met&&(!g||y&&e!==y&&e[bf].asked)||(v={o:e,r:l}):console.log("joins: "+e[ai]+bQ+l.tell_them)}const S=d[af](e=>e.due>n).map(e=>e.due)
if(r.idle={from:n,day:Math.min(1e6,...S),turn:w[ac]?o+(v?4:6):1e9,who:d[af](e=>"here+"!==e[bf].key&&!e.key&&!u(e.e[aY])?.[au])[aN](e=>[e.e[aY][aa],f(e.e[aY].slug)])},v){const e=v.o[bf].n||[]
v.o[bf].n=[n,e[0]===n?e[1]+1:1],v.o[bf].asked=o,v.r.would&&(v.o[bf].told||=n),v.o.key&&(v.o[bf].key=v.o.key),r.next=o+4}if(JSON[al](r)!==s&&await i(game,aB,r),!v)return{}
const{o:I,r:$}=v,M=e=>"World Update with recruit "+JSON[al]({event:I[ai],reviewed:$.reviewed,...e})
return{text:cn+I[ai]+" needs your ruling: "+$.why+bq+($.bar?$.bar+bu:"If both agreed in play, run "+M({met:!0,accepted:!0,outcome:"..."})+bq)+"If it can never happen, run "+M({permanent:!0,instead:"..."})+". Replace ... with one sentence that names "+$.who+b7+$.target+bq+($.would?"If they said no or want to wait, run "+M({accepted:!1})+". If you do nothing, "+$.who+" joins on a later day, as in canon.":"Else leave it open.")}}(game,"ask"===e[bn])
if("away"===e.by)return async function(game,e){const n=/^\{/[a0](e)?JSON[bt](e):null,r=n||e[aC]("--")?2:"-"===e[0]?1:0,a=n?"":e[av](/^-+/,""),s=await game.currentState.get(),d=s[aq][aJ](e=>b3===e[ai]),u=(e,t)=>(e?.[aP]||[])[af](e=>bg===e.kind&&(!t||e[aR]!==t))[aN](e=>e[aG]||[]),h=await t(game,!1),m=h?.[be]||{},p=await async function(game,e,t,n,r,a){const s=(e=>{const t=L(e)
if(null!=t)return t
const n=String(e?.[aR]??e??"")[ah](),r=c({time:e})
if(!Number[bh](e?.day)&&!/\bday\s+\d+/[a0](n))return null
const a=/\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm|a\.m|p\.m)/[b5](n)||/\b([01]?\d|2[0-3]):([0-5]\d)\b/[b5](n)
return 1440*r+(a?60*(a[3]?a[1]%12+("p"===a[3][0]?12:0):+a[1])+ +(a[2]||0):60*(/midnight/[a0](n)?0:/dawn|sunrise/[a0](n)?6:/morning/[a0](n)?9:/afternoon/[a0](n)?15:/evening|dusk|sunset/[a0](n)?19:/\bnight/[a0](n)?22:12))})(e[bx]),d=(t?.[aP]||[])[aN](e=>e[aG]||[])[af](e=>e.ref?.[ai])
if(!d[ac]&&n[aT]&&await i(game,aT,null),null==s||!d[ac]||e[aq][aD](e=>ap===e[ai]))return{text:null}
const u=n[aT]||{},h={},m=l(o(e)).map(e=>f(e.ref?.[ai])),p=(e,t)=>e[aP]?.[aJ](e=>e[aR]===t)
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[b5](String(e&&e.content||""))
return re=t?JSON[bt](t[1]):{},re}(game)
const g=new Set(Object[bj](re)),w=e=>{const t=ae(e)
return g.has(t)?t:null},y=e[aQ]?.[ai]||"",b=!!n["Voyage underway"],v=n[co],k=b?"":!(e=>[cu,bE][ad](e[aQ]?.[ao]?.[ag]))(e)&&w(y)||("-"===v?"":v||w(n["Known place"])||"");(b||k)&&(b?"-":k)!==v&&await i(game,co,b?"-":k)
const S=e=>"@"===e.w||!b&&(e.w||"")===k,I=Number(game.currentTurn||0),$=[],M=[],j=[],N=[]
for(const t of d){const n=String(p(t,aU)?.text||""),a=n[bK](bW),i=t.ref[ai],o=t.ref[aa]||t.ref[ao]?.[aa]||i
if(/^with the party/i[a0](n))continue
const l=a<0?n:n[aM](0,a),c=a<0?"":n[aM](a+3),d=["Reason","Until","Plans"][aD](e=>p(t,e)),g=p(t,cx)
let y=g?.value||0,b=p(t,cG)?.value||0,v=String(p(t,cp)?.text||"")[bG](bW)[0],x=u[o]&&{...u[o]}
const C=l[bG](",")[0],P=m[aD](e=>e&&f(l)[aC](e))?"@":w(C)||w(l)||(/\b(island|isle|islet|cay|atoll|archipelago)\s*$|^(island|isle) of\b/i[a0](C)?ae(C):k||x?.w||""),[O,T,_]=r[i]||[],E=d?0:O>0?de(c,l,m,se(O)):null,L=_&&x&&x.g===I&&!y&&!b&&(x.p||x.x)&&x.p<(2===x.h?2:20===x.h?4:3)&&oe(x.t,c)
L&&(y=x.p,b=x.x,v=x.l,N[aA]({e:t,p:x.p,x:x.x,max:2===x.h?2:20===x.h?4:3,l:x.l&&(x.l+bW+c)[aM](0,160)})),!x||_&&!L||x.t!==c&&!oe(x.t,c)?x={t:c,w:P,h:E??(d?0:de(c,l,m)),s,e:0,n:s,z:s,l:v,p:y,x:b,...x?.a&&{a:1},...x?.c&&{c:1},...x?.m&&{m:x.m},...(T||!_&&(x?.b||x?.x>=3))&&{b:1},f:1}:(x.t=c,i in r&&(x.w=P),null!=E&&E!==x.h&&(x.h||(x.s=x.n=s,x.f=1),x.h=E)),_&&(x.c=1),!x.w&&k&&(x.w=k),s<x.z&&(x.s+=s-x.z,x.n+=s-x.z),x.z=s,h[o]=x
const A=60*x.h/(2===x.h?2:4),F=g?.max||(2===x.h?2:20===x.h?4:3)
x.f&&(x.n=x.s+A,delete x.f)
const J=e[am][aJ](e=>{return e[ao]?.[aa]?e[ao][aa]===o:(t=e[ai],n=i,f(t)===f(n))
var t,n})
if(J&&aW!==J[ct]&&!J.out&&!J[bI]&&!J[au]){i in r&&(delete x.a,delete x.m,delete x.i)
const e=f(n)
x.a&&$[aA]({e:t,name:i,j:x,here:J[ai],held:!x.c||d||x.b||b>=3||x.i>=3||ce[a0](e)||fe[a0](e)||J.details?.hp<=0})
continue}if(x.a=1,delete x.i,!x.h)continue
if(v!==x.l||y!==x.p||b!==x.x){x.e+=Math.max(0,b-x.x)*ie[x.h]*60
do{x.n+=A}while(x.n<=s)
delete x.q,delete x.k,delete x.y,x.l=v,x.p=y,x.x=b}if(b>=3)continue
if(y>=F&&delete x.b,x.k>=2&&x.v!==I){do{x.n+=A}while(x.n<=s)
delete x.q,delete x.k}const q=x.s+60*x.h+x.e
y<F&&x.n<=s&&(x.b||x.n<=q)?M[aA]({e:t,name:i,j:x,at:l,task:c,goal:F}):!x.b&&s>=q&&s>=(x.u||0)&&(!x.o||S(x))&&j[aA]({e:t,name:i,j:x,at:l,task:c,how:y>=F?"It succeeded.":b>y?"It went badly.":"It is partly done."})}const x=async(e,t)=>{const n={character:an,npc:aX}[e.e.ref[ag]||e.e.ref[ao]?.[ag]],r=n&&await game.files(n).get(e.e.ref[aa]||e.e.ref[ao]?.[aa]||e[ai])
return r&&([a8,cv,b1][ad](r[aj])||a8===r[a$])?(e.j.h=0,!1):!(t&&r?.hp<=0)},C=e[am][aJ](e=>e[au])?.[ai]||"the player's character"
let P=null,O=null,T=!1
const _=[],E=12-(e[aq][aJ](e=>bo===e[ai])?.[aP]||[])[af](e=>"Members"===e[aR])[aN](e=>e[aG]||[])[ac]
if(a<2)for(const e of $)!e.held&&_[ac]<E&&await x(e,!0)&&(e.j.i=(e.j.i||0)+1,e.j.g=I,_[aA](e[ci]))
$[cC]((e,t)=>_[ad](e[ci])-_[ad](t[ci])),M[cC]((e,t)=>e.j.n-t.j.n)
const A=1===a&&[...$[af](({j:e})=>!(e.m?.[0]===y&&e.m[1]>=2)),...M,...j][0]?.j,F=A&&(A.v===I?4:A.y?.[0]===I?A.y[1]:(A.y?.[1]||0)+1)
if(A&&(A.y=[I,F]),F>3&&(a=0),!a)for(const e of Object[bj](h))delete e.y
if(!a)for(const{name:e,j:t,here:n}of $)if(!P){const r=t.m?.[0]===y?t.m[1]:0
if(r>=2)continue
t.m=[y,r+1],T=_[ad](n),P=e+" is here again but still listed as away. If they travel with "+C+" now, run Challenge Shift with go ["+JSON[al](e)+"]."}if(!a)for(const e of M)if(!P&&await x(e)){const{j:t,name:n,task:r,goal:a}=e
t.q="D"+Math.floor(t.n/1440)+"-"+Math.floor(t.n%1440/60),t.v!==I&&(t.k=(t.k||0)+1),t.v=I,O="Challenge Shift with away: "+JSON[al](n)+", task: "+JSON[al](r)+", hour_id: "+JSON[al](t.q)+', check: "'+ue(r)+'", difficulty: 5, goal: '+a,P="Roll for "+n+", away on a job: "+(F?"run "+O+bZ:"follow next_call.")}if(!a)for(const e of j)if(!P&&await x(e)){const{j:t,name:n,task:r,at:a,how:i}=e
S(t)?(t.v!==I&&(t.r=(t.r||0)+1),t.v=I,P=n+" comes back from the job: "+r+bq+i+" Add "+n+" to the scene. Then run Challenge Shift with go ["+JSON[al](n)+"].",t.r>=3&&(t.u=s+720,t.r=0)):(t.o=1,P="Word comes from "+n+", who waits at "+a+". Tell it in one line. The job: "+r+bq+i)}const{name:J,...q}=t
N[ac]&&await game.currentState.update({trackers:{"Split Party":{...q,fields:t[aP].map(e=>bg!==e.kind?e:{...e,entries:e[aG].map(e=>{const t=N[aJ](t=>t.e===e)
return t?{...e,fields:e[aP].map(e=>cx===e[aR]?{...e,value:t.p,min:0,max:t.max,display:"number"}:cG===e[aR]?{...e,value:t.x,min:0,max:3,display:"number"}:cp===e[aR]?{...e,text:t.l||""}:e)}:e})})}}})
const W=Object.keys(h)[ac]?h:null
return JSON[al](W)!==JSON[al](n[aT]||null)&&await i(game,aT,W),{text:P,call:O,..._[ac]&&{join:_,ask:T}}}(game,s,d,m,n||{},r)
if(!a)return p
const g=s[am].map(e=>f(e[ai])),w=s[am][aJ](e=>e[au])?.[ai],y=Object.keys(m[a6]?.[a8]||{}).map(f),b=u(d)[af](e=>!e[aP]?.[aD](e=>aU===e[aR]&&/^with the party/i[a0](e.text||"")))[bS]("c"===a&&s[am][aD](e=>!e[au])?u(s[aq][aJ](e=>bo===e[ai]),aw):[]),v=[...new Set(b.map(e=>e.ref?.[ai])[af](e=>e&&e!==w&&!g[ad](f(e))&&!y[ad](f(e))))]
return{...p,...v[ac]&&{away:"Away ("+v[bN](bb)+"): let news of them reach the scene."}}}(game,e[bn])
if("reserves"===e.by)return async function(game,e){const n=await t(game),r=n?.jobs?.["World update"]
if(!r||r.key!==e||r.recruited)throw new Error("Run World Update with the accepted update key.")
const a=await game.currentState.get(),i=L(a[bx]),s=n[be]
if(null==i)return{done:!0,rows:[]}
const c=await game.playerCharacter(),f=a[aq][aJ](e=>bo===e[ai])?.[aP][aJ](e=>aw===e[aR])?.[aG]?.[0]?.ref,d=l(o(a)),u=[],m=s[b0],p=Object.keys(m)[af](e=>m[e][cl][ac]||m[e][bP][ac])[af](e=>!r.lastPost||e>r.lastPost)[cC]()
for(const e of p[aM](0,4)){const t=X(m[e],24,i),r={id:e,r:t}
u[aA](r)
const a=L(t[cl][0])
if(null==a||i-a<4320||null!=t.hiredAt&&i-t.hiredAt<4320)continue
const o=await game.files("Faction").get(t.owner)
if(!o||o[ab]!==t.owner||!Q(o)||!o[bm]?.[aD](e=>t[b9][ad](e[aa]))||h(f,o)||R(f?.[ai])===R(o[ak])||!c||h(c[az],o)||h(o.boss,c)||o[bc]?.[aD](e=>h(e[bl],c)))continue
let l,p=t.site
if(t[cu]){if(l=await game.files("Ship").get(t.site),l?.[ab]!==t.site||!G(o,l)||0===l.hull||h(l.captain,c))continue
const e=n.jobs?.["Sail voyage"]
if(e?.vesselId===t.site||e?.[cu]===l[ak]||s["Leaves port"]?.[cu]===l[ak]||s["Pending berth"]?.vesselId===t.site||d[aD](e=>h(e.ref,l)||e.ref?.[ai]===l[ak]))continue
const r=s["Other ships"]?.[t.site]
if(r&&(r.vesselId!==t.site||!E(r.arrived)||r.arrived>i))continue
p=r?r.berth:(await l.relations()).inside?.[ab]}if(!p||!B(o,p)||t[b_]+t[bP][ac]>=U(l))continue
const g=await game.files("Location").get(p)
g?.[ab]!==p||["Sea","Ship","Battle Map"][ad](g.type)||await ne(game,o,l?.captain||o.boss)||o.treasury_closed&&l?.captain?.[aa]!==o.boss?.[aa]&&await ne(game,o,o.boss)||(r.hire=l?.[ak]||g[ak])}return{done:p[ac]<=4,rows:u,now:i}}(game,e[bn])
if("recruit"===e.by)return _(game,JSON[bt](e[bn]))
if(a4===e.by)return async function(game,e){const t=await game.currentState.get(),n=t[am][aJ](e=>e[au]),r=bC+c(t),s=[],o=n&&n[ao]?await game.files("Character").get(n[ao]):null,l=[]
if(!o)return{done:s,bad:["the player's character has no file"]}
const f=await N(game,o,r,o[aS]||[],new Map([...j(t[am]),...(e[cH]||[]).map(e=>[e[ao],e[ai]])]))
f.filled[ac]&&(await o[a2]({relationships:f.rows}),s[aA](...f.filled))
const u=(e[cH]||[])[aM](0,4),h=(e.team||u[aD](e=>e[a1]))&&await async function(game,e,t){const n=e[aq][aJ](e=>ap===e[ai])?.[aP]||[],r=n[aJ](e=>"order"===e.kind),i=new Map,s=new Set,o=e[am][aJ](e=>e[au])
if(!t||t!==n[aJ](e=>bd===e[aR])?.text||!r)return{team:i,gone:!0}
const l=new Set(r[aG].map(e=>e[ai])),c=(e[aq][aJ](e=>b3===e[ai])?.[aP]||[])[aN](e=>e[aG]||[])[af](e=>!e[aP]?.[aD](e=>aU===e[aR]&&/^with the party/i[a0](e.text||""))),f=(e[aq][aJ](e=>"Guests aboard"===e[ai])?.[aP]||[])[aN](e=>e[aG]||[]),d=e[am][aD](e=>e.of&&bD===e[ct])&&await a(game,ay),u=e[aQ]?.[ao]?.[aa]||e[aQ]?.[ai]||JSON[al](e.travel||null),h=new Set
for(const t of e[am]){if(t[au]||!l.has(t[ai]))continue
if(aW===t[ct]){h.add(t[ai])
continue}if(bD!==t[ct]||/^(dead|died|slain|fled)\b/i[a0](t.out||"")||t[bI])continue
const e=!t[ao]&&t.of&&d?.[t[ai]]
if(e?.at&&e.at!==u)continue
const n=t[ao]?t[ao][aa]:e?.id,r=t[ao]?t[ao][ag]:a3
if(!n||n===o?.[ao]?.[aa]||![aE,a3][ad](r))continue
const a=t[ao]?t:{name:t[ai],file:{referenceId:n}}
if(c[aD](e=>P(e,a)||t[ao]?.[ai]&&P(e,{name:t[ao][ai],file:t[ao]})))continue
if(s.has(n)){i.delete(n)
continue}s.add(n)
const m=f[aD](e=>P(e,a)||t[ao]?.[ai]&&P(e,{name:t[ao][ai],file:t[ao]}))
i.set(n,{file:n,type:r,name:t[ai],...m&&{guest:1}})}return{team:i,enemies:h,round:r.round}}(game,t,e.id),p=new Map,g=e.team?await async function(game,e,{team:t,enemies:n,round:r,gone:s},o,l){const c=(t,n)=>{const r=new Set
return e.moves[aN](([e,a,i])=>{const s=t.get(a),o=e+"|"+i
return!s||["support","charge","reload"][ad](i)||e<1||!n(e,i)||r.has(o+"|"+s[ao])?[]:(r.add(o+"|"+s[ao]),[[o,s,i]])})},f=e=>e[af](([t,n])=>e[aD](e=>e[0]===t&&e[1]!==n))
if(s){const t=[...new Set(f(c(new Map(e.team.map(e=>[e[ai],e])),()=>!0)).map(e=>e[1][ai]))]
return t[ac]&&l[aA](t[bN](bb)+": respect for sharing an opponent not checked (the Valor combat tracker no longer shows this fight), their next shared win earns it"),[]}if(t.size<2)return[]
const u=new Map(e.team[af](e=>t.get(e[ao])?.[ai]===e[ai]).map(e=>[e[ai],t.get(e[ao])])),h=c(u,(e,t)=>e<=r&&n.has(t))
if(!h[ac])return[]
const p=f(h),g="f@"+d(e.id,40),w=(t,n,r,a,i)=>[[t,n,a],[n,t,i]][af](([,,e])=>!!e).map(([t,n,a])=>({file:t[ao],type:t.type,name:t[ai],partner:{file:n[ao],type:n.type,name:n[ai]},fight:e.id,change:a,why:r?"fought "+r+" alongside "+n[ai]+cy:"fought side by side with "+n[ai]+cy})),y=T(JSON[al](e.moves)),b=await a(game,b4)
if(2===b?.v&&b?.id===e.id&&b.moves===y)return b.pairs[aN](e=>w(...e))
const v=[...u[bj]()]
for(const e of[aE,a3]){const t=v[af](t=>t.type===e&&!o.has(t[ao]))
t[ac]&&(await game.files(a3===e?aX:an).getMany(t.map(t=>({referenceId:t[ao],fileTypeSlug:e})))).forEach((e,n)=>o.set(t[n][ao],e||null))}const k=new Set(v[af](e=>{const t=o.get(e[ao])
return t||l[aA](e[ai]+bJ),t&&a8!==t[aj]})),S=(e,t)=>{if(e&&("hostile"===e[ar]||"ended"===e[ar]))return null
const n=e?.[bF]||0,r=e?.trust||0
return bF===t?n<3?cc:r<3?cz:null:r<3?cz:n<3?cc:null},I=new Map,$=async(e,t,n)=>{const[r,a]=await(async(e,t)=>{const n=[e[ao],t[ao]][cC]()[bN]("|")
if(!I.has(n)){const r=o.get(e[ao]),a=o.get(t[ao]),i=await O(game,r,a,g),s=await O(game,a,r,g)
i.full&&!i.paid&&l[aA](r[ak]+aK+a[ak]+aF),s.full&&!s.paid&&l[aA](a[ak]+aK+r[ak]+aF),I.set(n,{[e[ao]]:{s:i,r:i.rows[m(i.rows,a)]},[t[ao]]:{s,r:s.rows[m(s.rows,r)]}})}const r=I.get(n)
return[r[e[ao]],r[t[ao]]]})(e,t)
if(r.s.paid||a.s.paid)return null
const i=r.s.full?null:S(r.r,n),s=a.s.full?null:S(a.r,n)
return i||s?{ca:i,cb:s,score:(r.r?.trust||0)+(r.r?.[bF]||0)+(a.r?.trust||0)+(a.r?.[bF]||0)}:null},M=new Set,j=[],N=[],x=new Map
for(const[e,t,n]of p){if(!k.has(t))continue
const r=x.get(e)||[]
for(const e of r){const r=await $(e,t,bF)
r&&N[aA]({a:e,b:t,at:n,info:r,ord:N[ac]})}r[aA](t),x.set(e,r)}N[cC]((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of N)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[aA]([e.a,e.b,e.at,e.info.ca,e.info.cb]))
const C=new Set(e.moves[af](([e])=>e>=1&&e<=r).map(([,e])=>u.get(e)?.[ao])[af](Boolean)),P=[...k][af](e=>!M.has(e)&&(!e.guest||C.has(e[ao]))),_=[]
for(let e=0;e<P[ac];e++)for(let t=e+1;t<P[ac];t++){const n=await $(P[e],P[t],"trust")
n&&_[aA]({a:P[e],b:P[t],info:n,ord:_[ac]})}_[cC]((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of _)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),j[aA]([e.a,e.b,"",e.info.ca,e.info.cb]))
return j[ac]&&await i(game,b4,{v:2,id:e.id,moves:y,pairs:j}),j[aN](e=>w(...e))}(game,e,h,p,l):[]
async function w(e){return p.has(e[ao])||p.set(e[ao],e[ao]?await game.files(a3===e.type?aX:an).get(e[ao]):null),p.get(e[ao])}for(const e of u){let t=null,n=o
if(e[a1]&&![e,e[a1]][cB](e=>h.team.get(e[ao])?.[ai]===e[ai]&&h.team.get(e[ao])?.type===e.type)){l[aA](e[ai]+aK+e[a1][ai]+": could not confirm both fighters")
continue}try{t=await w(e),e[a1]&&(n=await w(e[a1]))}catch(e){if(e&&e.code)throw e}if(!t){l[aA]((e[ai]||"someone")+bJ)
continue}if(e[a1]&&(!n||v(n,o)||[t,n][aD](e=>a8===e[aj]))){l[aA](e[ai]+aK+e[a1][ai]+": no living partner found")
continue}if(v(t,o)||v(t,n))continue
if(e.only&&t[aj]!==e.only)continue
const a=e[a4]?"f@"+d(e[a4],40):e.once&&d(e.once,60),{rows:i,kept:c,paid:f,full:u}=await O(game,t,n,a)
if(a&&f)continue
if(a&&u){l[aA](t[ak]+aK+n[ak]+aF)
continue}const p=k(e.change),g=i[m(i,n)]
if(e[a1]){for(const e of Object.keys(p))p[e]>0&&(g?.[e]||0)>=3&&delete p[e]
if(!Object.keys(p)[ac])continue}const y=M(i,n,p,{why:d(e.why,100),fight:!!e[a4]},r),b=y&&a&&y.rows[m(y.rows,n)]
b&&(b.once=[...c,a]),y&&(await t[a2]({relationships:y.rows}),s[aA](t[ak]+aK+n[ak]+(y.moved[ac]?bR+y.moved[bN](bb)+")":"")))}return{done:s,bad:[...new Set(l)],pairs:g}}(game,JSON[bt](e[bn]))
if("scene"!==e.by)throw new Error("Run Meet with scene.")
return async function(game,e,t){const n=Date.now(),s=await game.currentState.get(),o=e[bs]?null:await a(game,cq),l=e[bs]&&s[am][aJ](e=>e[au]),u=e[bs]&&await a(game,cd),h=new Set(u?.turn===game.currentTurn?u.pairs:[]),g=new Set,w=o&&o[aQ]?{...s,place:o[aQ],time:o[bx]}:s,y=bC+c(w),b=new Map,I=new Map,$=[],P=[],O={bonds:[]},T=e=>I.has(e[ab])?I.get(e[ab])[1]:e[aS]||[],_=(e,t)=>I.set(e[ab],[e,t]),E=()=>b.size>=12||Date.now()-n>2e3,L=(w[am]||[])[af](e=>e&&e[ao]&&[aE,a3][ad](e[ao][ag])).map(e=>e[ai]),A=!e[cH]?.[ac]&&!t,F=!e[bs]&&s[am][aJ](e=>e[au])?.[ao],J=F&&await game.files("Character").get(F),{filled:q=[],rows:W}=J?await N(game,J,y,T(J),j(s[am])):{}
q[ac]&&_(J,W)
const D=e.disclose&&await async function(game,e,t,n,r,a,i){const s=(e[am]||[])[af](e=>!(e.out||e[bI]&&"disguised"!==e[bI].how)),o=e=>{const t=s[af](t=>f(t[ai])===f(e))
if(1!==t[ac])throw new Error(e+" must be present, awake and uniquely named for this disclosure.")
return t[0]},l=t.fact[cA](),c=o(t.from)
if(!l||!t.to[ac]||t.to[ac]>10)throw new Error("Give a fact and 1 to 10 listeners.")
const u=t.to.map(o),h=u[af](C),g=u[af](e=>!C(e)).map(e=>e[ai]),w=new Set(h.map(e=>e[ao][aa]))
if(new Set(u).size!==u[ac]||w.size!==h[ac]||u[ad](c)||w.has(c[ao]?.[aa]))throw new Error("Name each listener once. The speaker is separate.")
const y=await game.playerCharacter()
if(c[au]||y&&c[ao]?.[aa]===y[ab]){const e=(await game.messages()).slice(-1)[0]
if(bB!==e?.role||f(e[aE])!==f(c[ai])||e.turn!==game.currentTurn&&e.turn!==game.currentTurn-1)throw new Error(c[ai]+" is the player's character: record their disclosure in the reply to the player's message that makes it.")}const b=t.about||c[ai],v=s[aJ](e=>f(e[ai])===f(b)&&!C(e)&&"ego"!==e[ao]?.[ag]),k=v?{$name:v[ai]}:await S(game,e,b,!0,n)
if(v&&u[ad](v)||k&&w.has(k[ab]))throw new Error("A listener cannot be told about themselves. Remove that listener. If none remain, omit disclose.")
if(!k)throw new Error("Name the Character, NPC or Ego this fact is about.")
const I=(e=>bC+(e[bx]&&Number[bh](e[bx].day)?e[bx].day:Number((/\bday\s+(\d+)/i[b5](String(e[bx]?.[aR]||e[bx]||""))||[0,1])[1]))+(e[aQ]&&e[aQ][ai]?bb+d(String(e[aQ][ai])[bG]("#")[0][av](/:/g,""),30):""))(e),$=150-t.kind[ac]-l[ac],M=Math.min($-I[bG](",")[0][ac],Math.max(20,$-I[ac])),j=Math.floor(M/3),N=e=>e[ac]<=M?e:e[aM](0,j)+"…"+e[aM](j+1-M),P=N(c[ai])
if(s[aD](e=>e!==c&&N(e[ai])[ah]()===P[ah]()))throw new Error("Two speakers would have the same abbreviated name. Shorten the fact and retry.")
const O=t.kind+" from "+P+bQ+l,T=I[aM](0,158-O[ac])+bQ+O,_=e=>e[cA]()[ah]()[av](/\.$/,"")[av](/\bis (planning|aiming|intending|preparing) to\b/g,(e,t)=>({planning:"plans",aiming:"aims",intending:"intends",preparing:"prepares"}[t]+" to")),E=T[aM](0,-l[ac])
for(const t of h){const s=await S(game,e,t[ai],!1,n,t[ao])
if(!s)throw new Error(t[ai]+" needs a Character or NPC sheet to remember this.")
const o=[],c=await x(game,r(s),k),f=c[m(c,k,i[k[ab]])]
if((f?.told||[])[bS](f?.older||[])[aD](e=>e[aC](E)&&_(e[aM](E[ac]))===_(l)))continue
const d=p(c,k,[],{told:[T],former:i[k[ab]]},o)
if(o[ac])throw new Error(t[ai]+bQ+o[bN](bq))
d&&a(s,d)}return L={about:k[ak],...g[ac]&&{not_kept:g},tell_them:"Play the disclosure now for these listeners."+(g[ac]?bu+g[bN](bb)+" cannot keep it: no Character or NPC file. Go on.":"")},{speaker:c[ai],listeners:u.map(e=>e[ai]),kind:t.kind,fact:l,...L}
var L}(game,s,e.disclose,b,T,_,e[cg]||{}),z=async()=>{for(const[e,t]of I[bj]())await e[a2]({relationships:t})
I.size&&await i(game,"Scene knows",null)}
if(D&&A&&!e.nothing&&!e[bs])return await z(),{disclosure:D,saves:I.size}
const R=async()=>{if(e[bs])return
await i(game,cq,o&&o.next||null)
const t=await a(game,cf)
t&&(!o||o[aQ]?.[ai]===t.record?.[aQ]?.[ai])&&await i(game,cf,{...t,record:{...t.record,facts:[]},since:Number(game.currentTurn||0)})}
if(A){if(e[bs])throw new Error("Use scene {live: true, bonds: [...]} for a change in this reply.")
return await z(),e.nothing&&await R(),{...D&&{disclosure:D,saves:I.size},written:q[ac]?q:null,not_written:null,next_call:null,run_again:null,tell_them:e.nothing?"Noted: nothing new in that scene. Play the scene.":"Nothing was sent. Use scene {nothing: true}, or give bonds or place_saw."}}const V=e[bs]&&s[am][aD](e=>e.of&&!e[ao])&&await a(game,ay)||{},B=[]
for(const t of e[cH]||[]){if(E()){if(e[bs])throw new Error("Send one live bond at a time.")
O[cH][aA](t)
continue}const n="bond "+(t&&t.a||"?")+" & "+(t&&t.b||"?")+bQ,r=t?.a?await S(game,w,t.a,!1,b):null,a=t?.b?await S(game,w,t.b,!0,b):null,i=d(t&&t.why,100),o=k(t&&t.change),c=[!r&&t?.a,!a&&t?.b][af](Boolean)
if(c[ac]&&c[cB](e=>(w[am]||[])[aD](t=>f(t[ai])===f(e)&&!C(t)))){B[aA](...c)
continue}if(!r||!a){P[aA](n+((r?t.b:t&&t.a)||"one of them")+" has no Character or NPC file. Here: "+L[bN](bb)+bZ)
continue}if(v(r,a)){P[aA](n+"name two different people.")
continue}if(e[bs]&&![r,a][cB](e=>s[am][aD](t=>(!t.out||/^(down|unconscious|knocked|out cold|asleep|sleep|bound|tied|captur|held|stun|faint|beaten|surrender)/i[a0](String(t.out)[cA]()))&&"unseen"!==t[bI]?.how&&(t[ao]?t[ao][aa]:V[t[ai]]?.id)===e[ab]))){P[aA](n+"use two people present in this scene.")
continue}if(!i){P[aA](n+"give why, what happened in a few words.")
continue}if(!Object[bj](o)[aD](e=>e||t[aH])){P[aA](n+'give change, e.g. "trust +1". With no score change, leave the bond out.')
continue}if(e[bs]&&!d(t[bM],160)){P[aA](n+"give the viewpoint owner’s first-person thought.")
continue}const u=e=>l?.[ao]?.[aa]===e[ab]
if(e[bs]&&u(r)){P[aA](n+"record the companion as a. The player supplies their own view.")
continue}const m=!e[bs]||!u(a)&&t.b_current&&null!=t[cI]?null==t[cI]?o:k(t[cI]):{}
if(e[bs]&&[...Object[bj](o),...Object[bj](m)][aD](e=>Math.abs(e)>1)){P[aA](n+"move each score by one point.")
continue}const p="ego"!==a[bv]&&Object.keys(m)[ac]>0,I=r[ab]+">"+a[ab],j=a[ab]+">"+r[ab],N=e[bs]&&h.has(I),A=e[bs]&&p&&h.has(j)
if(e[bs]){if(N&&(!p||A)){$[aA](r[ak]+" & "+a[ak]+": already recorded this reply")
continue}if(t[aH]||!N&&g.has(I)||p&&!A&&g.has(j)){P[aA](n+"record one present-day bond change for this pair.")
continue}}const F={why:i,bond:t.bond,status:t[ar],established:!0===t[aH]},J=N?null:M(await x(game,T(r),a),a,o,{...F,current:t[bM],former:e[cg]?.[a[ab]]},y),q=p&&!A?M(await x(game,T(a),r),r,m,{...F,current:t.b_current,former:e[cg]?.[r[ab]]},y):null
if(!J&&!q){$[aA](r[ak]+" & "+a[ak]+": already written")
continue}const W=e=>e&&!e.moved[ac]&&e.held[ac]
if((!J||W(J))&&(!q||W(q))){const e=[...new Set([...J?.held||[],...q?.held||[]])]
P[aA](n+e[bN](bb)+": pick another score, or leave the bond out.")
continue}const D=[],z=(e,t=[...e.moved,...e.held])=>t[ac]?bR+t[bN](bb)+")":""
if(J){const t=W(J)
t||(_(r,J.rows),e[bs]&&g.add(I)),D[aA](r[ak]+aK+a[ak]+z(J)+(t?aV:""))}if(q){const t=W(q)
t||(_(a,q.rows),e[bs]&&g.add(j)),D[aA](a[ak]+aK+r[ak]+z(q)+(t?aV:""))}$[aA](D[bN](b6))}if($[aA](...q),e[bs]&&P[ac])throw new Error(P[bN](bu))
await z()
const G=O[cH][ac]
return e[bs]&&g.size&&await i(game,cd,{turn:game.currentTurn,pairs:[...h,...g]}),e[bs]||await((game,e,t)=>r(game,"jobs","Scene",t))(game,0,G?O:null),G||await R(),{done:$,bad:P,more:G,disclosure:D,saves:I.size,...B[ac]&&{no_sheet:[...new Set(B)]},...t?{place:w[aQ],time:w[bx]}:{}}}(game,JSON[bt](e[bn]),e.public_scene)}})

