// $craft {"referenceId":"01a250fa-c026-722d-a600-e826a0ff41f8","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="referenceId",ab="$referenceId",ac="length",ad="includes",af="filter",ag="fileTypeSlug",ah="toLowerCase",ai="operationAvailability",aj="name",ak="stringify",al="$name",am="people",an="replace",ao="Valor combat",ap="trackers",aq="Character",ar="file",au="Player faction",av="isPlayer",aw="status",ax="character",ay="push",az="active",aA="Promoted",aB="entries",aC="primaryFaction",aD="Join notices",aE="some",aF="startsWith",aG="available",aH=": the once list is full (8)",aI="flatMap",aJ="established",aK="find",aL="Open Get updates and take the Canon Calendar page.",aM=" about ",aN="slice",aO="person",aP="fields",aQ="place",aR="label",aS="vital_status",aT="captured",aU="situation",aV="request",aW="relationships",aX=" — not written, pick another score",aY="Where now",aZ="Away jobs",a$="Whereabouts & Task",a_="enemy",a0="update",a1="NPC",a2="subject",a3="dead",a4="test",a5="faction",a6="history",a7="partner",a8="findIndex",a9="npc",ba="fight",bb="scheduled",bc="marks",bd="monster",be="string",bf=", ",bg="roster",bh="Fight ID",bi="parse",bj="seen",bk="player",bl="records",bm="isInteger",bn=" ",bo="values",bp="isArray",bq="member",br="monsters",bs="Day ",bt=". ",bu="Party",bv="time",bw="split",bx="has seen is full: ",bz="concat",bA="live",bB="Scene end",bC="flunky",bD="$fileTypeSlug",bE="npc_type",bF="heard of",bG="New acquaintance",bH="ally",bI="ship-compartment",bJ="respect",bK="hidden",bL="availability",bM=": no file found",bN=": ",bO="join",bP="indexOf",bQ="; real name: ",bR="every",bS="current",bT="factionTies",bU="wounded",bV="exec",bW=".",bX=" (",bY="Fight return",bZ=" · ",b$="fighters",b_="requires",b0="trim",b1="party",b2="ready",b3="Reserves",b4="neutralized",b5="count",b6="Split Party",b7="Shared foes",b8="; ",b9="Live bonds",cc="Scene cast",cd=" and ",cf="resolution_notes",cg="kinds",ch="Run Fight.",ci="respect +1",cj="normalize",ck="former",cl="routes",cm="requires_people",cn="here",co="missing",cp="preferred",cq="GM only. ",cr="Away isle",cs="Last hour",ct="$slug",cu="outcome",cv="resolved",cw="side",cx="ship",cy="deployed",cz="Progress",cA=" and won",cB="trust +1",cC="sort",cD="keys",cE="bonds",cF="b_change",cG="isSafeInteger",cH="world_changes",cI="accepted",cJ="#dc2626",cK="level",cL="asked",cM="Trouble"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),r=a&&a[e]&&a[e][n]
return null==r?null:JSON[bi](JSON[ak](r))}
async function a(game,e,n,a){const r=await t(game,!0),i={...r&&r[e]||{}}
if(null==a||""===a){if(!(n in i))return
delete i[n]}else i[n]=a
await r[a0]({[e]:i})}const r=(game,e)=>n(game,bc,e),i=(game,e,t)=>a(game,bc,e,t),s=e=>bl===e.kind&&"Vessel"===e[aR],o=e=>e[ap][aK](e=>"On Ship"===e[aj]),l=e=>e?.[aP]?.[aK](s)?.[aB]||[],c=e=>{const t=e&&e[bv]
return t&&Number[bm](t.day)?t.day:Number((/\bday\s+(\d+)/i[bV](String(t&&(t[aR]||t)||""))||[0,1])[1])},f=e=>String(e??"")[ah]()[cj]("NFD")[an](/[\u0300-\u036f]/g,"")[an](/['’"]/g,"")[an](/[^\p{L}\p{M}\p{N}]+/gu,bn)[b0](),u=(e,t)=>{const n=String(e??"")[an](/\s+/g,bn)[b0]()
return n[ac]>t?n[aN](0,t-1).trimEnd()+"…":n},d=e=>String(e??"")[ah]()[an](/ \(heard of\)$/,"")[an](/[^\p{L}\p{M}\p{N}]+/gu,"-")[an](/^-|-$/g,"")
function h(e,t){if(!e||!t)return!1
const n=t[ab]||t[aa],a=t[ct]||t.slug,r=t[bD]||t[ag]
if(be==typeof e){const r=e[bw]("#")[0]
return r===a||r===n||r===t.$id}const i=e[aa]||e[ab]
return n&&i?n===i:e===t||!!a&&(e.slug||e[ct])===a&&(!e[ag]||!r||e[ag]===r)}function p(e,t,n){let a=e[a8](e=>e&&h(e[aO],t))
if(a<0&&(a=e[a8](e=>function(e,t){return!(!e||!t)&&(e[aO]?h(e[aO],t):!!e[aj]&&d(e[aj])===d(be==typeof t?t:t[al]||t[aj]))}(e,t))),a<0&&n){const t=e[af](e=>e&&!e[aO]&&d(e[aj])===d(n))
1===t[ac]&&(a=e[bP](t[0]))}return a}function m(e,t,n,a,r){const i=(e||[])[aN](),s=a||{},o=e=>{r&&r[ay](e)},l=p(i,t,s[ck]),c=!!(t[ab]||t[aa]||t.slug||t[ct]),f=l<0?{...c?{person:t}:{},status:s.heard?bF:az,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[l]},h=e=>String(e)[ah]()
let m=l<0&&(s.heard||s.met||!c)?1:0
l>=0&&!f[aO]&&c&&(f[aO]=t,m++)
const g=l>=0&&bF===f[aw]&&!s.heard&&(s.met||(n||[])[ac])
g&&(f[aw]=az,m++)
const w=(l<0||g&&!(f[a6]||[])[ac])&&/^(Day \d+), ([^:]+): (.*)$/[bV](String((n||[])[0]||""))
w&&(f[a6]=[u(w[1]+bN+(/^met them\.?$/[a4](w[3])?"met at "+w[2]+bW:w[3][an](/\.$/,"")+bX+w[2]+")."),160)])
const y=String(f.knows_as||""),b=y[bw](bQ)[0]||s[aj]||"",k=s.real?b&&d(b)!==d(s.real)?u(b,50)+bQ+u(s.real,50):u(s.real,50):y||u(s[aj]||"",50)
k&&k!==y&&(f.knows_as=k,m++)
const v=(f.has_seen||[])[aN](),S=(f.told||[])[aN](),I=(n||[])[aN]()
for(const e of s[bj]||[]){const t=u(e,60)
if(t&&!v[aE](e=>h(e)===h(t))){if(v[ac]>=16){const e=v[a8](e=>/^move: /[a4](e))
if(e<0&&/^move: /[a4](t)){o(bx+t+" not kept")
continue}o(bx+v.splice(e<0?0:e,1)[0]+" dropped")}v[ay](t),m++}}let $=(f.learned||[])[aN](),M=(f.older||[])[aN]()
for(const e of s.told||[]){const t=u(e,160)
t&&!S[bz](M)[aE](e=>h(e)===h(t))&&(S[ac]>=8&&M[ay](S.splice(Math.max(0,S[a8](e=>/: secret from /[a4](e))),1)[0]),S[ay](t),m++)}for(const e of I){const t=u(e,160)
if(t&&!$[bz](M,S)[aE](e=>h(e)===h(t)))for($[ay](t),m++;$[ac]>8;)M[ay]($.shift())}for(;M[ac]>60;){let e=M[a8]((e,t)=>t+1<M[ac]&&e[ac]+M[t+1][ac]+3<=300)
e<0&&(e=0),M.splice(e,2,u(M[e]+" | "+M[e+1],300))}return m?(f[aj]=t[al]||t[aj]||f[aj]||s[aj],v[ac]&&(f.has_seen=v),S[ac]&&(f.told=S),$[ac]&&(f.learned=$),M[ac]&&(f.older=M),l<0?i[ay](f):i[l]=f,i):null}const g=["trust","affection","respect","fear","obligation"],w=["active","strained","hostile","distant","ended"],y=(e,t,n)=>Math.max(t,Math.min(n,e)),b=e=>"fear"===e||"obligation"===e?0:-5,k=(e,t)=>e===t||!!e[ab]&&e[ab]===t[ab]
function v(e){const t={}
if(e&&"object"==typeof e){for(const n of g)null!=e[n]&&Number.isFinite(Number(e[n]))&&(t[n]=Math.round(Number(e[n])))
return t}const n=String(e||"")[ah]()
for(const e of g){const a=new RegExp(e+"\\s*[:=]?\\s*(?:to\\s*)?([+-]?\\s*\\d+|up|down)")[bV](n)||new RegExp("([+-]\\s*\\d+)\\s*(?:to\\s*)?"+e)[bV](n)
a&&(t[e]="up"===a[1]?1:"down"===a[1]?-1:Number(a[1][an](/\s/g,"")))}return t}async function S(game,e,t,n,a,r){const i=f(t)+(n?"|e":"")
if(a.has(i))return a.get(i)
const s=(e[am]||[])[aK](e=>e&&e[ar]&&f(e[aj])===f(t)),o=r?.[ag]||s?.[ar]?.[ag]
let l=null
for(const e of a9===o?[a1]:ax===o?[aq]:n?[aq,a1,"Ego"]:[aq,a1]){try{l=await game.files(e).get(r||(s&&o?s[ar]:t))}catch(e){l=null}if(l)break}return a.set(i,l),l}const I=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,$=e=>(e||[])[aI](e=>String(e)[bw](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[a4](e),weight:t.reduce((e,t)=>e+Math.abs(t[2]),I[a4](e)&&!/^Day \d+: fought /[a4](e)?3:0)}})
function M(e,t,n,a,r){const i=(e||[])[aN](),s=p(i,t,a[ck]),o=s<0?{person:t,status:az,history:[]}:{...i[s],history:(i[s][a6]||[])[aN]()}
o[aO]||(o[aO]=t),bF===o[aw]&&(o[aw]=az),o[aj]=t[al]
const l=s<0||!o.bond&&g[bR](e=>!o[e])&&!o[bS],c=a[aJ]?a.why:r+bN+a.why,f=$(o[a6])[aE](e=>(b8+e.text+b8)[ad](b8+c+b8)||e.moved[ac]&&e.text[aF](c+bX))
if(f&&!a[ba]&&(!a[aJ]||!g[aE](e=>void 0!==n[e]&&y(n[e],b(e),5)!==(o[e]||0))))return null
const d=[],h=[],m=[]
for(const e of g){const t=o[e]||0,r=void 0===n[e]?t:a[aJ]?y(n[e],b(e),5):l?y(n[e],Math.max(-2,b(e)),2):y(t+y(n[e],-1,1),b(e),5)
r!==t?(d[ay](e+bn+t+"->"+r),m[ay](e+(r>t?" +":bn)+(r-t))):n[e]&&!a[aJ]&&(n[e]>0?t>=5:t<=b(e))&&h[ay](e+" already "+t),o[e]=r}a.bond?o.bond=u(a.bond,80):o.bond||(o.bond=bG),o[aw]=w[ad](a[aw])?a[aw]:o[aw]||az
const k=u(a[bS],160)
k&&(o[bS]=k)
const v=a[aJ]||a[ba]?"":m[bO](bf)
return o[a6]=f?o[a6]:function(e,t){let n=[...e||[],t]
for(;n[ac]>3;){const e=$(n[aN](0,2))[cC]((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e.text)[bO](b8)
for(;t()[ac]>600&&e[1]?.dated;)e.splice(e[bP](e[af](e=>e.dated)[cC]((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[aN](0,600),...n[aN](2)]}return n}(o[a6],c+(v&&bX+v+")")),s<0?i[ay](o):i[s]=o,{rows:i,moved:d,held:h}}const N=e=>new Map(e[af](e=>e[ar]?.[aa]).map(e=>[e[ar][aa],e[aj]]))
async function C(game,e,t,n,a){const r=[],i=[]
let s=1
for(const o of n){const n=o?.[aO]&&!o[aj]&&i[ac]<4&&o[aO][aa],l=n&&(a?.get(n)||s-- >0&&(await game.files({npc:a1,ego:"Ego"}[o[aO][ag]]||aq).get(o[aO]))?.$name)
if(!l){r[ay](o)
continue}const c={...o,name:l,bond:o.bond||bG,status:w[ad](o[aw])?o[aw]:az,history:o[a6]?.[ac]?o[a6]:[t+": Met "+l+bW]}
for(const e of g)c[e]=Number.isFinite(c[e])?c[e]:0
r[ay](c),i[ay](e[al]+"'s row about "+l+" filled")}return{rows:r,filled:i}}async function x(game,e,t){if(!t[ab]||e[aE](e=>h(e[aO],t)))return e
const n=e[af](e=>e[aO]?.[aa]&&e[aO].slug===t[ct]&&e[aO][ag]===t[bD])
if(1!==n[ac])return e
const a=n[0],{referenceId:r,fileTypeSlug:i}=a[aO]
return await game.files(a9===i?a1:"ego"===i?"Ego":aq).get({referenceId:r,fileTypeSlug:i})?e:e.map(e=>e===a?{...e,person:t}:e)}const j=e=>[ax,a9][ad](e[ar]?.[ag])
function P([e,t]){const n=String(e||"")[ah]()[cj]("NFD")[an](/[\u0300-\u036f]/g,"")[an](/[^\p{L}\p{M}\p{N}]+/gu,bn)[b0](),a=(e,t)=>{let n=[...Array(t[ac]+1)[cD]()]
for(let a=1;a<=e[ac];a++){const r=[a]
for(let i=1;i<=t[ac];i++)r[i]=Math.min(n[i]+1,r[i-1]+1,n[i-1]+(e[a-1]!==t[i-1]))
n=r}return n[t[ac]]}
let r=null,i=4
for(const e of t.map(e=>e[an](/-/g,bn))){const t=a(n,e)
t<i&&(i=t,r=e)}return r&&r[an](/\b[a-z]/g,e=>e.toUpperCase())}async function O(game,{card:e,mark:t,call:n}){const{cast_off:a,plan:r,destination:i,km:s,hours:o,sea:l,weather:c,guide:f,...u}=n,d=e=>le(e.destination),h=i&&le(String(i)[an](/#[0-9a-f]{6,}$/,"")),p=e.input,m=e.crew[bz](p.aboard||[]).map(le),g=e=>le(JSON[ak](e)),w=([e,t])=>!t||("aboard"===e?t[bR](e=>m[ad](le(e))):"stations"===e?Object[aB](t)[bR](([e,t])=>!t||g(t)===g(p.stations?.[e])):g(t)===g(p[e])),y=t=>!Object[aB](u)[bR](w)||!e[cl][t]||h&&h!==d(e[cl][t])||f&&f!==e[cl][t].guide?null:t
if(t)return h?y(Number(t[bw]("|")[1])):null
const b=(await game.messages()).at(-1),k=await game.playerCharacter(),v=(await game.currentState.get()).people.find(e=>e[av])
if(bk!==b?.role||![k?.[al],v?.[aj]][ad](b[ax])||b.turn<game.currentTurn-1||/\?/[a4](b.text))return null
let S,I=!1
for(const t of b.text[bw](/[.!,;:"“”—–\n]+/).map(le)[af](Boolean)){if(/^(-?(ok|okay|alright|aye|yes|now|everyone|everybody|all-hands|crew|men|captain|lets-go|i-(shout|yell|call|say|order))(?![^-]))+$/[a4](t))continue
const n=/^(?:(?:ok|okay|alright|yes|right|now|and|then|lets|let-us|we|i)-)*(?:set-sail|cast-off|weigh-anchor)(?:-(?:for|to|towards?))?(?:-the)?(?:-(.+?))?(?:-now)?$/[bV](t)
if(!n)return null
if(I=!0,n[1]&&"now"!==n[1]){const t=e[cl][a8](e=>d(e)===n[1])
if(t<0||null!=S&&S!==t)return null
S=t}}return I?y(S??(e[cl][1]?-1:0)):null}async function T(game,e,t){const n=Date.now(),s=await game.currentState.get(),o=e[bA]?null:await r(game,bB),l=e[bA]&&s[am][aK](e=>e[av]),d=e[bA]&&await r(game,b9),h=new Set(d?.turn===game.currentTurn?d.pairs:[]),g=new Set,w=o&&o[aQ]?{...s,place:o[aQ],time:o[bv]}:s,y=bs+c(w),b=new Map,I=new Map,$=[],P=[],O={bonds:[]},T=e=>I.has(e[ab])?I.get(e[ab])[1]:e[aW]||[],_=(e,t)=>I.set(e[ab],[e,t]),A=()=>b.size>=12||Date.now()-n>2e3,L=(w[am]||[])[af](e=>e&&e[ar]&&[ax,a9][ad](e[ar][ag])).map(e=>e[aj]),E=!e[cE]?.[ac]&&!t,F=!e[bA]&&s[am][aK](e=>e[av])?.[ar],J=F&&await game.files("Character").get(F),{filled:q=[],rows:W}=J?await C(game,J,y,T(J),N(s[am])):{}
q[ac]&&_(J,W)
const D=e.disclose&&await async function(game,e,t,n,a,r,i){const s=(e[am]||[])[af](e=>!(e.out||e[bK]&&"disguised"!==e[bK].how)),o=e=>{const t=s[af](t=>f(t[aj])===f(e))
if(1!==t[ac])throw new Error(e+" must be present, awake and uniquely named for this disclosure.")
return t[0]},l=t.fact[b0](),c=o(t.from)
if(!l||!t.to[ac]||t.to[ac]>10)throw new Error("Give a fact and 1 to 10 listeners.")
const d=t.to.map(o),h=d[af](j),g=d[af](e=>!j(e)).map(e=>e[aj]),w=new Set(h.map(e=>e[ar][aa]))
if(new Set(d).size!==d[ac]||w.size!==h[ac]||d[ad](c)||w.has(c[ar]?.[aa]))throw new Error("Name each listener once. The speaker is separate.")
const y=await game.playerCharacter()
if(c[av]||y&&c[ar]?.[aa]===y[ab]){const e=(await game.messages()).slice(-1)[0]
if(bk!==e?.role||f(e[ax])!==f(c[aj])||e.turn!==game.currentTurn&&e.turn!==game.currentTurn-1)throw new Error(c[aj]+" is the player's character: record their disclosure in the reply to the player's message that makes it.")}const b=t.about||c[aj],k=s[aK](e=>f(e[aj])===f(b)&&!j(e)&&"ego"!==e[ar]?.[ag]),v=k?{$name:k[aj]}:await S(game,e,b,!0,n)
if(k&&d[ad](k)||v&&w.has(v[ab]))throw new Error("A listener cannot be told about themselves. Remove that listener. If none remain, omit disclose.")
if(!v)throw new Error("Name the Character, NPC or Ego this fact is about.")
const I=(e=>bs+(e[bv]&&Number[bm](e[bv].day)?e[bv].day:Number((/\bday\s+(\d+)/i[bV](String(e[bv]?.[aR]||e[bv]||""))||[0,1])[1]))+(e[aQ]&&e[aQ][aj]?bf+u(String(e[aQ][aj])[bw]("#")[0][an](/:/g,""),30):""))(e),$=150-t.kind[ac]-l[ac],M=Math.min($-I[bw](",")[0][ac],Math.max(20,$-I[ac])),N=Math.floor(M/3),C=e=>e[ac]<=M?e:e[aN](0,N)+"…"+e[aN](N+1-M),P=C(c[aj])
if(s[aE](e=>e!==c&&C(e[aj])[ah]()===P[ah]()))throw new Error("Two speakers would have the same abbreviated name. Shorten the fact and retry.")
const O=t.kind+" from "+P+bN+l,T=I[aN](0,158-O[ac])+bN+O,_=e=>e[b0]()[ah]()[an](/\.$/,"")[an](/\bis (planning|aiming|intending|preparing) to\b/g,(e,t)=>({planning:"plans",aiming:"aims",intending:"intends",preparing:"prepares"}[t]+" to")),A=T[aN](0,-l[ac])
for(const t of h){const s=await S(game,e,t[aj],!1,n,t[ar])
if(!s)throw new Error(t[aj]+" needs a Character or NPC sheet to remember this.")
const o=[],c=await x(game,a(s),v),f=c[p(c,v,i[v[ab]])]
if((f?.told||[])[bz](f?.older||[])[aE](e=>e[aF](A)&&_(e[aN](A[ac]))===_(l)))continue
const u=m(c,v,[],{told:[T],former:i[v[ab]]},o)
if(o[ac])throw new Error(t[aj]+bN+o[bO](bt))
u&&r(s,u)}return L={about:v[al],...g[ac]&&{not_kept:g},tell_them:"Play the disclosure now for these listeners."+(g[ac]?bn+g[bO](bf)+" cannot keep it: no Character or NPC file. Go on.":"")},{speaker:c[aj],listeners:d.map(e=>e[aj]),kind:t.kind,fact:l,...L}
var L}(game,s,e.disclose,b,T,_,e[ck]||{}),z=async()=>{for(const[e,t]of I[bo]())await e[a0]({relationships:t})
I.size&&await i(game,"Scene knows",null)}
if(D&&E&&!e.nothing&&!e[bA])return await z(),{disclosure:D,saves:I.size}
const R=async()=>{if(e[bA])return
await i(game,bB,o&&o.next||null)
const t=await r(game,cc)
t&&(!o||o[aQ]?.[aj]===t.record?.[aQ]?.[aj])&&await i(game,cc,{...t,record:{...t.record,facts:[]},since:Number(game.currentTurn||0)})}
if(E){if(e[bA])throw new Error("Use scene {live: true, bonds: [...]} for a change in this reply.")
return await z(),e.nothing&&await R(),{...D&&{disclosure:D,saves:I.size},written:q[ac]?q:null,not_written:null,next_call:null,run_again:null,tell_them:e.nothing?"Noted: nothing new in that scene. Play the scene.":"Nothing was sent. Use scene {nothing: true}, or give bonds or place_saw."}}const B=e[bA]&&s[am][aE](e=>e.of&&!e[ar])&&await r(game,aA)||{},G=[]
for(const t of e[cE]||[]){if(A()){if(e[bA])throw new Error("Send one live bond at a time.")
O[cE][ay](t)
continue}const n="bond "+(t&&t.a||"?")+" & "+(t&&t.b||"?")+bN,a=t?.a?await S(game,w,t.a,!1,b):null,r=t?.b?await S(game,w,t.b,!0,b):null,i=u(t&&t.why,100),o=v(t&&t.change),c=[!a&&t?.a,!r&&t?.b][af](Boolean)
if(c[ac]&&c[bR](e=>(w[am]||[])[aE](t=>f(t[aj])===f(e)&&!j(t)))){G[ay](...c)
continue}if(!a||!r){P[ay](n+((a?t.b:t&&t.a)||"one of them")+" has no Character or NPC file. Here: "+L[bO](bf)+bW)
continue}if(k(a,r)){P[ay](n+"name two different people.")
continue}if(e[bA]&&![a,r][bR](e=>s[am][aE](t=>(!t.out||/^(down|unconscious|knocked|out cold|asleep|sleep|bound|tied|captur|held|stun|faint|beaten|surrender)/i[a4](String(t.out)[b0]()))&&"unseen"!==t[bK]?.how&&(t[ar]?t[ar][aa]:B[t[aj]]?.id)===e[ab]))){P[ay](n+"use two people present in this scene.")
continue}if(!i){P[ay](n+"give why, what happened in a few words.")
continue}if(!Object[bo](o)[aE](e=>e||t[aJ])){P[ay](n+'give change, e.g. "trust +1". With no score change, leave the bond out.')
continue}if(e[bA]&&!u(t[bS],160)){P[ay](n+"give the viewpoint owner’s first-person thought.")
continue}const d=e=>l?.[ar]?.[aa]===e[ab]
if(e[bA]&&d(a)){P[ay](n+"record the companion as a. The player supplies their own view.")
continue}const p=!e[bA]||!d(r)&&t.b_current&&null!=t[cF]?null==t[cF]?o:v(t[cF]):{}
if(e[bA]&&[...Object[bo](o),...Object[bo](p)][aE](e=>Math.abs(e)>1)){P[ay](n+"move each score by one point.")
continue}const m="ego"!==r[bD]&&Object[cD](p)[ac]>0,I=a[ab]+">"+r[ab],N=r[ab]+">"+a[ab],C=e[bA]&&h.has(I),E=e[bA]&&m&&h.has(N)
if(e[bA]){if(C&&(!m||E)){$[ay](a[al]+" & "+r[al]+": already recorded this reply")
continue}if(t[aJ]||!C&&g.has(I)||m&&!E&&g.has(N)){P[ay](n+"record one present-day bond change for this pair.")
continue}}const F={why:i,bond:t.bond,status:t[aw],established:!0===t[aJ]},J=C?null:M(await x(game,T(a),r),r,o,{...F,current:t[bS],former:e[ck]?.[r[ab]]},y),q=m&&!E?M(await x(game,T(r),a),a,p,{...F,current:t.b_current,former:e[ck]?.[a[ab]]},y):null
if(!J&&!q){$[ay](a[al]+" & "+r[al]+": already written")
continue}const W=e=>e&&!e.moved[ac]&&e.held[ac]
if((!J||W(J))&&(!q||W(q))){const e=[...new Set([...J?.held||[],...q?.held||[]])]
P[ay](n+e[bO](bf)+": pick another score, or leave the bond out.")
continue}const D=[],z=(e,t=[...e.moved,...e.held])=>t[ac]?bX+t[bO](bf)+")":""
if(J){const t=W(J)
t||(_(a,J.rows),e[bA]&&g.add(I)),D[ay](a[al]+aM+r[al]+z(J)+(t?aX:""))}if(q){const t=W(q)
t||(_(r,q.rows),e[bA]&&g.add(N)),D[ay](r[al]+aM+a[al]+z(q)+(t?aX:""))}$[ay](D[bO](b8))}if($[ay](...q),e[bA]&&P[ac])throw new Error(P[bO](bn))
await z()
const V=O[cE][ac]
return e[bA]&&g.size&&await i(game,b9,{turn:game.currentTurn,pairs:[...h,...g]}),e[bA]||await((game,e,t)=>a(game,"jobs","Scene",t))(game,0,V?O:null),V||await R(),{done:$,bad:P,more:V,disclosure:D,saves:I.size,...G[ac]&&{no_sheet:[...new Set(G)]},...t?{place:w[aQ],time:w[bv]}:{}}}function _(e,t){const n=e.ref,a=n?.[aa]||n?.[ar]?.[aa]||n?.[ar]
return a?a===t[ar]?.[aa]:n?.[aj]?.[ah]()===t[aj][ah]()}async function A(game,e,t,n){const a=await x(game,e[aW]||[],t),r=a[p(a,t)]?.once||[],i=n?.[aF]("f@")?r[af](e=>!e[aF]("f@")):r
return{rows:a,kept:i,paid:r[ad](n),full:i[ac]>=8}}function L(e){let t=2166136261
for(const n of String(e||"")[an](/\s+/g,bn)[b0]())t=Math.imul(t^n.codePointAt(0),16777619)
return(t>>>0).toString(36)}async function E(game,e){const t=(e,t)=>({tell_them:e,next_call:null,run_again:null,...t}),n=e=>t(e+" No affiliation changed."),a=await game.currentState.get(),s=Number[cG](a[bv]?.day)?a[bv].day:Number((/\bday\s+(\d+)/i[bV](String(a[bv]?.[aR]||a[bv]||""))||[0,0])[1]),o=e.auto||s
if(!o||a[ap][aE](e=>ao===e[aj]))return n("Check recruitment after the fight and once the day is known.")
const l=await game.files("Lore").get("Canon Calendar"),c=e=>new RegExp("```"+e+"\\s*([\\s\\S]*?)```")[bV](l?.content||"")?.[1]
let f,d
try{f=JSON[bi](c("state")),d=Object[bo](JSON[bi](c("json"))).flat()[af](e=>e[1]<=o)[ac]-1}catch{return n(aL)}const h=f?.recruitments
if(!Array[bp](h)||4!==h[ac]||h[aE](e=>!Array[bp](e)||6!==e[ac]||be!=typeof e[0]||!e[0][b0]()))return n(aL)
const p=e.event[b0](),m=h[aK](e=>e[0]===p)
if(!m||d<0)return n("Use the exact recruitment event on the current Canon Calendar.")
const g=await game.files("World Event").get(p)
if(!g||g[al]!==p)return n("The recruitment event is missing.")
if(![bb,az][ad](g[aw]))return n(p+" is already "+g[aw]+bW)
const w=g[cH]?.[0],y=g[cm]?.[0],b=(e,t)=>e&&t&&(e[aa]?e[aa]===(t[ab]||t[aa]):e.slug?e.slug===(t[ct]||t.slug):e[aj]&&e[aj][ah]()===t[al]?.[ah]())
if((y?.slug||null)!==m[4]||g[a2]?.slug!==m[2]||g.factions?.[0]?.slug!==m[3]||1!==g[cH]?.[ac]||"joins_faction"!==w.change||!w.primary||!b(w[ax],g[a2])||!b(w[a5],g.factions[0])||!g.causes?.[ac]||g.world_changes_applied)return n("Check the recruitment event and its participants before deciding.")
const[k,v]=await game.files("Character").getMany([g[a2],...y?[y]:[]]),S=await game.files("Faction").get(w[a5])
if(!b(g[a2],k)||!b(w[a5],S)||y&&!b(y,v))return n("Check the missing participant or faction.")
const I=m[5]&&await game.files("Faction").get(m[5])
if(m[5]&&I?.[ct]!==m[5])return n("Check the previous faction.")
const $=await r(game,aY)||{},M=a[ap][aK](e=>bu===e[aj])?.[aP]||[],N=[k,v][af](Boolean),C=N.map(e=>{const t=a[am][aK](t=>b(t[ar]?.[aa]?t[ar]:t,e)),n=t?.[av]||M[aE](t=>au!==t[aR]&&t[aB]?.[aE](t=>b(t.ref,e))),r=$.at?.[e[ab]],i=$[a3]?.[e[al]]?a3:t?.out?"out":e[aS]&&"alive"!==e[aS]?e[aS]:e[ai]||aG
return{name:e[al],id:e[ab],player:!!t?.[av],party:!!n,here:!!t,availability:i,at:t?a[aQ]?.[aj]||"present":r?.[0],recorded:r,faction:e[aC]?.slug,situation:u(e[aU],200),history:L(JSON[ak]([e.notes,e[aU],e[aW]?.[af](e=>N[aE](t=>b(e[aO],t)))]))}}),x=S[bg]||[],j=k[bT]||[],P=x[aE](e=>b(e[bq],k)),O=j[aE](e=>b(e,S)),T=b(k[aC],S),_=I?.[bg]||[],A=_[aE](e=>b(e[bq],k)),E=M[aE](e=>au===e[aR]&&e[aB]?.[aE](e=>b(e.ref,S))),F=g.causes[aN](0,5).map(e=>u(e.condition,200)+bX+e[aw]+")"),J={event:p,day:s,requires:F,party:C,faction:S[al],enrolled:P,tied:O,primary:T},q=L(JSON[ak]([J,g.causes,E,A,S[aw],v&&S.boss,k[bT]])),W=v?.[al]||S[al],[D,z]=C,R=C[aE](e=>aG!==e[bL])||S[aw]&&az!==S[aw]||g.causes[aE](e=>"intact"!==e[aw])?"A participant or a required condition is unavailable.":!v||b(v[aC],S)&&b(S.boss,v)?T||!k[aC]||b(k[aC],I)?D[bk]&&!T?"Let the player choose first. Record their chosen primary faction before confirming their own membership.":!D[b1]||T||E||z?.[bk]?"":"Respect the player's existing crew and choice.":"Check the recruit's current commitment.":"The captain no longer represents that crew.",B=!T&&z&&(z[b1]&&!z[cn]&&!D[b1]||D[cn]!==z[cn]||!D[cn]&&D.at&&z.at&&D.at!==z.at&&![D.at,z.at][aE](e=>"crew"===e||e[aF]("with ")))&&"The live records put the travelers apart. Establish their meeting first."
if(e.auto&&!T){const t=a[ap][af](e=>/^(Split Party|Guests aboard)$/[a4](e[aj]))[aI](e=>e[aP]||[])[aI](e=>e[aB]||[]),n=M[aK](e=>au===e[aR])?.[aB]?.[0]?.ref,r=n&&!E?await game.files("Faction").get(n[aa]||n[ar]?.[aa]||n[aj]):null,i=e=>t[aE](t=>b(t.ref,N[e]))||r?.[bg]?.[aE](t=>b(t[bq],N[e])),s=D[b1]&&!D[bk]&&!e.no&&(E||z?.[bk]),o=!s&&N[aK](e=>{const t=$.states?.[e[ab]]?.[0]||f.base?.[e[ab]]?.[0]
return t&&L(e[aU]||"")!==t}),l=!e.changed&&!R&&!B&&!o&&(!v||z?.[cn]&&!z[bk])&&D[cn]&&!D[bk]&&!D[b1]&&!i(0)&&!i(1)&&!e.no,c=!e.changed&&!R&&s||l&&e.told,u=!c&&C[aK]((e,n)=>e[b1]||e[cn]||t[aE](e=>b(e.ref,N[n]))||r?.[bg]?.[aE](e=>b(e[bq],N[n]))),d=C[aK](e=>aG!==e[bL]),h=u?u[aj]+" is with the player":d?d[aj]+" is "+d[bL]:e.changed||R&&"the records speak against it"||(o?"play changed where "+o[al]+" stands":"")
if(c&&(e.near=1),h)return{why:h,would:l,bar:R||B,reviewed:q,who:k[al],target:v?.[al]||S[al]}}e.auto&&Object.assign(e,{reviewed:q,met:!0,accepted:!0,outcome:T?k[al]+" belongs to the "+S[al]+bW:v?k[al]+" met "+v[al]+" and joined the "+S[al]+bW:"The "+S[al]+" accepted "+k[al]+bW})
const G=e=>t(e+" Keep this choice open unless both sides agreed or it is permanently impossible.",{review:{...J,reviewed:q},next_call:"For a final decision, run World Update with recruit "+JSON[ak]({event:p,reviewed:q})+". Inside recruit choose one option. For a confirmed join, add met true, accepted true and outcome describing the meeting and agreement. For permanent refusal or impossibility, add only permanent true and instead explaining why. Name "+k[al]+cd+W+" in either account. Otherwise stop."})
if(!1===e[cI]&&!e.permanent){const e=await r(game,aD)||{}
return(e[p]||={}).no=1,await i(game,aD,e),t(k[al]+" has not joined. The choice stays open.")}if(e.reviewed!==q)return G("Check the meeting, freedom to choose and both decisions, including any offscreen encounter.")
const V=e=>bn+e[ah]()[an](/[^\p{L}\p{M}\p{N}]+/gu,bn)[b0]()+bn,U=v?"":W[an](/s$/,""),H=e=>e[ah]()[ad](k[al][ah]())&&(e[ah]()[ad](W[ah]())||!!U&&V(e)[ad](V(U))),K=e=>G("The "+e+" must name "+k[al]+cd+W+bW),Z=u(e.instead,400),Q=e.permanent&&Z&&!e[cI]&&!e.met&&!e[cu]&&!T
if(Q&&H(Z))return await g[a0]({status:"diverged",resolution_notes:(g[cf]||"")+"\nDay "+o+bt+Z}),($.instead||={})[p]=Z,await i(game,aY,$),t("Recorded the alternative to "+p+bW,{diverged:p})
if(Q)return K("text in instead")
const X=u(e[cu],400)
if(e.instead||!e.met||!e[cI])return G("No confirmed meeting and mutual acceptance on record.")
if(!e.auto&&!H(X))return K(cu)
if(!e.auto&&(R||B))return n(R||B)
const Y={}
if(!T){Y[aC]=w[a5]
const t=k[ab],n=$.states?.[t]||[f.base?.[t]?.[0]||"",-1],a=n[0],r=k[aU]||"",i=bs+o+bt+X,s=L(r)===a?i:i+bn+r
!(e.auto&&n[1]>d)&&s[ac]<=500&&s[b0]()[bw](/\s+/)[ac]<=50&&!r[ad](X)&&(Y[aU]=s),L(r)!==a?n[0]="played":Y[aU]&&(n[0]=L(Y[aU])),n[2]||=f.base?.[t]?.[2]||aG,n[3]=S[ct],($.states||={})[t]=n,($.joinDay||={})[t]=o,A&&await I[a0]({roster:_[af](e=>!b(e[bq],k))})}const ee=T?j:j[af](e=>!b(e,I));(!O||ee[ac]<j[ac])&&(Y[bT]=O?ee:[...ee,w[a5]]),w.rank&&!k.rank_held&&(Y.rank_held=e.auto&&$.owed?.[k[ab]]||w.rank),Object[cD](Y)[ac]&&await k[a0](Y),P||await S[a0]({roster:[...x,{member:g[a2]}]}),T||(!v||D[b1]||D.recorded?.[1]>d||(($.at||={})[k[ab]]=["crew",d]),await i(game,aY,$))
const te=T?s:o
return await g[a0]({status:cv,last_fired_day:te,world_changes_applied:!0,resolution_notes:(g[cf]||"")+"\nDay "+te+bt+X}),t("Recorded "+k[al]+" with "+S[al]+" on Day "+te+bW,{joined:p,news:!T&&!e.near&&X,go:e.near&&E&&!D[b1]&&k[al]})}const F=e=>Number[cG](e)&&e>=0
function J(e){const t=e?.[aR]??e,n=be==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[bV](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][ah]()?12:0))
const r=60*(24*+n[1]+a)+ +n[3]
return F(r)?r:null}async function q(game,e,t){const n=await r(game,"Cleared Flunkies")
return n?.[aQ]===(e=>e[aQ]?.[ar]?.[aa]||e[aQ]?.[aj]||JSON[ak](e.travel||null))(e)&&n[ba]===(e=>e?.[aP][aK](e=>bh===e[aR])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const W=e=>String(e||"")[b0]()[an](/ +\d+$/,""),D=e=>["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][ad](e),z=e=>((e[ap]||[])[aK](e=>bu===e[aj])?.[aP]||[])[af](e=>bl===e.kind&&au!==e[aR])[aI](e=>e[aB]||[]).map(e=>String(e.ref?.[aj]||"")[ah]())[af](Boolean),R=(e,t,n=t[ar]?.[aj])=>[t[aj],n][aE](t=>t&&e[ad](String(t)[ah]())),B=e=>new Set(z(e)),G=(e,t)=>e[av]||bH===e[cw]||a_!==e[cw]&&(t.has(V(e[aj]))||t.has(V(e[ar]?.[aj]))),V=e=>String(e||"")[ah](),U=e=>V(W(e)),H=[[1,"Hired Thug","flunky"],[2,"Bandit","flunky"],[2,"Pirate Deckhand","flunky"],[2,"Town Guard","flunky"],[4,"Smuggler","flunky"],[5,"Castle Guard","flunky"],[5,"Pirate Raider","flunky"],[6,"Hired Blade","flunky"],[6,"Pirate Gunner","flunky"],[8,"Slave Catcher","flunky"],[10,"Seasoned Pirate","flunky"],[12,"New World Pirate","flunky"],[13,"Veteran Enforcer","flunky"]],K=(e,t)=>[e.seat,...e.locations||[]][aE](e=>"location"===e?.[ag]&&e[aa]===t),Z=(e,t)=>t?.[a5]?.[aa]===e[ab]&&[e.flagship,...e.ships||[]][aE](e=>e?.[aa]===t[ab]),Q=e=>e&&Number[bm](e.capacity)?y(e.capacity,0,24):24,X=(e,t)=>{const n=t?.jobs?.[bY],a=e[aQ]?.[ar]?.[aa]
return a&&n?.at===a&&!n.c?n.back:a},Y=e=>bd===(e[ar]||e.of)?.[ag]&&(e[ar]||e.of)[aa],ee=(e,t,n)=>!e[av]&&a_===e[cw]&&!n?.[e[aj]]&&t[ad](Y(e)),te=e=>az===e[aw]
function ne(e,t,n){const a=e=>null!=n&&null==J(e)?function(e){const t=e%1440,n=Math.floor(t/60)
return bs+Math.floor(e/1440)+bf+(n%12||12)+":"+String(t%60).padStart(2,"0")+bn+(n<12?"am":"pm")}(n):e,r=e[bU][af](e=>null==n||n-(J(e[bv])??n)<1440).map(e=>({...e,time:a(e[bv])})),i=Math.min(e[b2]+e[bU][ac]-r[ac],Math.max(0,t-e[co][ac]-r[ac]))
return{...e,ready:i,wounded:r,missing:e[co].map(a)}}async function ae(game,e,t,n,a){const r=X(e,t)
if(!r)return
const i=e[aQ][ar],s=t?.[bc]?.[b3]||{}
let o
if(bI===i[ag]){const e=await game.files("Ship Compartment").get(i)
if(!e?.[cx])return
if(o=await game.files("Ship").get(e[cx]),!o||o[ab]!==e[cx][aa])return}else cx!==i[ag]&&r===i[aa]||(o=await game.files("Ship").get(r))
const l=o?.[ab]||r
if(!n){const i=a[af](e=>{return e.of&&(t=e[aj],/\bpirates$/i[a4](W(t)))
var t}),c=Object[bo](s)[af](e=>e.site===l),f=c[af](n=>e[am][aE](e=>ee(e,n[cg],t[bc]?.[aA]))||a[aE](e=>n.names[ad](V(e.of||e[aj]))||n[cg][ad](e.of))),u=o?.[a5]||1===f[ac]&&f[0].owner||1===i[ac]&&W(i[0][aj])||1===c[ac]&&c[0].owner
n=u?await game.files("Faction").get(u):await async function(game,e,t,n,a){const r=e[am][af](e=>a_===e[cw]&&!e.out&&Y(e)&&!t?.[bc]?.[aA]?.[e[aj]]&&a[aE](t=>V(t[aj])===V(e[aj])))
if(!r[ac])return
const i=n===e[aQ][ar][aa]?e[aQ][aj]:t.jobs[bY][aj],s=await game.files("Lore").get("Script Data - Factions"),o=[]
for(const e of String(s?.content||"")[bw]("\n")){const t=/^- (.+?) \[([^\]]+)\] [—–-] (.+)$/[bV](e)
t&&t[3][bw](bf)[aE](e=>e[aF](i+bX)&&e.endsWith(")"))&&o[ay](t[2])}if(1!==o[ac])return
const l=await game.files("Faction").get(o[0])
return l&&K(l,n)&&l[br]?.[aE](e=>r[aE](t=>Y(t)===e[aa]))?l:void 0}(game,e,t,r,a)}if(!n?.[br]?.[ac]||(o?!Z(n,o):!K(n,l)))return
const c=n[ab]+"|"+l,f=n[br].map(e=>e[aa])[af](e=>e&&!D(e))
if(!f[ac])return
const u=Q(o)
return{key:c,faction:n,r:ne(s[c]||{owner:n[ab],site:l,ship:!!o,ready:u,wounded:[],lost:0,missing:[]},u,J(e[bv])),kinds:f,enabled:te(n)&&(!o||0!==o.hull)}}async function re(game,e,n,a,r,i){const{key:s,r:o,kinds:l,enabled:c}=a,f=n?.[bc]||{},u={key:s,at:e[aQ][ar][aa],home:X(e,n),enabled:c,before:r[af](e=>e.out).map(e=>e[aj])},d=n||await t(game,!0)
return await d[a0]({marks:{...f,Muster:u,Reserves:{...f[b3],[s]:{...o,kinds:l,names:i}}}}),u}async function ie(game,e,t,n,a){const r=e[ap][aK](e=>ao===e[aj]),i=e[am][bz](await q(game,e,r))[af](e=>ee(e,a[cg],t[aA])&&!n.before[ad](e[aj]))[ac]
return{used:i,free:n.enabled?Math.max(0,a[b2]-i):0}}async function se(game,e,t){if(!t?.[aa])return!1
const n=e=>[a3,aT,b4,"defected"][ad](e)
if(e[bg]?.[aE](e=>e[bq]?.[aa]===t[aa]&&n(e[aw])))return!0
const a=await game.files(a9===t[ag]?a1:aq).get(t)
return n(a?.[ai])||a3===a?.[aS]}let oe={}
const le=e=>String(e??"")[ah]()[cj]("NFD")[an](/[\u0300-\u036f'’"]/g,"")[an](/[^\p{L}\p{M}\p{N}]+/gu,"-")[an](/^-|-$/g,""),ce=e=>{const t=le(e)
return oe[t]||t},fe={2:1,5:1,10:3,20:5},ue=e=>e<=3?2:e<=7?5:e<=14?10:20
function de(e,t){const n=e=>String(e||"")[ah]().match(/[\p{L}\p{M}\p{N}]+/gu)||[],a=n(e),r=n(t),[i,s]=a[ac]<r[ac]?[a,r]:[r,a]
return i[ac]>0&&i[bR](e=>s[aE](t=>((e,t)=>e===t||e[ac]>=4&&t[ac]>=4&&(t[aF](e)||e[aF](t)))(e,t)))}const he=[[20,/\b(hunt|hunting|expedition|voyage|another (?:town|island|village))\b/],[10,/\b(search|searching|look for|looking for|find|finding|track|tracking|trade|trading|sell|selling|bargain|bargaining|infiltrat\w*|sneak\w*|spy|spying|steal\w*|rescu\w*|train|training|repair\w*|build(?:ing)? (?:a|an|the|up)|investigat\w*)\b/],[2,/\b(buy|buying|shop|shopping|fetch|fetching|deliver\w*|carry|carrying|message|errand|bring|bringing|collect\w*|cook|cooking)\b/],[5,/\b(guard\w*|watch\w*|scout\w*|ask|asking|heal\w*(?! from)|treat\w*|patrol\w*|lookout|protect\w*|working|studying|research\w*|follow\w*|shadow\w*)\b/]],pe=/\b(captive|captured|prisoner|imprisoned|jail\w*|custody|cell|tied|held|chained|locked|kidnapped|caught|arrest\w*|unconscious|wounded|injured|hurt|cornered|dead)\b/,me=/\b(captur\w*|captiv\w*|prison\w*|chain\w*|hostages?|cage\w*|cells?|brig|dungeon|taken|trapped|shackle\w*|abducted|restrained|bound(?! for)|gagged|surrounded|detain\w*|\w*cuff(s|ed)|enslav\w*|slaves?|execut\w*|confined)\b/
function ge(e,t,n,a){const r=f(e),i=r+bn+f(t),s=e=>{const t=r.search(e)
return t<0?1e9:t},[o,l]=he.map(([e,t])=>[e,s(t)]).reduce((e,t)=>t[1]<e[1]?t:e)
if(s(pe)<l)return 0
if(a)return a
const c=n[aE](e=>e&&i[ad](e))||/\b(the|our|on|crew s|crews) (ship|deck)\b/[a4](i)
return 1e9===l||c&&/\b(guard\w*|watch\w*|mind\w*|stay\w*|wait\w*|keep\w*|rest\w*)\b/[a4](r)?0:o}const we=e=>{const t=f(e)
return/\b(sneak\w*|spy|spying|infiltrat\w*|shadow\w*|tail\w*|follow\w*|steal\w*)\b/[a4](t)?"stealth":/\b(ask|asking|talk\w*|trade|trading|sell|selling|bargain\w*|rumou?rs?|message|buy|buying|persuad\w*)\b/[a4](t)?"empathy":/\b(carry|carrying|build\w*|haul\w*|climb\w*|hunt|hunting|train|training|rescu\w*|chas\w*)\b/[a4](t)?"athletic":/\b(repair\w*|research\w*|study\w*|read\w*|heal\w*|treat\w*|chart\w*|investigat\w*)\b/[a4](t)?"knowledge":"observation"}
export default defineScript({visibility:"gm",description:"Run Meet with scene instead. Internal to Meet, Fight and World Update. Saves relationship and recruitment changes. Takes no input from the GM.",input:{by:{type:"string"},request:{type:"string"},public_scene:{type:"boolean",optional:true}},async run(e,{game}){if("f5x"===e.by)return async function(e,r){if("f5x"!==e.by)return async function(game,e=ch){throw new Error((await t(game))?.[ba]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(r.game)
const i=r.game,s=i.currentState,o=[0,0,0],l=new Map,game={currentState:{get:()=>s.get(),turnOrder:()=>s.turnOrder(),update:(...e)=>(o[0]++,s[a0](...e))},files:e=>{const t=i.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+"|"+(n[aa]||n.slug||n[aj]||n),i=r&&l.get(r)
if(i)return i
o[1]++
const s=await t.get(n,a)
return r&&s&&l.set(r,s),s},getMany:(e,...n)=>(o[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=l.get("pc")||(o[1]++,await i.playerCharacter())
return e&&l.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},c=await(async(e,r)=>{const i=JSON[bi](e[aV])
return i.zone?async function(game,{zone:e,clear:t},n){const a={signal:e}
let r
try{r=JSON[bi](e)}catch{return a}if(!r?.at||!r[ba]||r.zone&&!Array[bp](r.zone)||t&&!r.zone?.[ac])return a
const i=r.spots
let s
if(!t){if(!Array[bp](i)||!i[ac]||i[ac]>2||i[aE](e=>!/^([A-Z]+)[1-9]\d*$/[a4](e))||new Set(i).size!==i[ac])return a
const e=await game.currentState.get(),t=await game.currentState.turnOrder(),n=e[ap][aK](e=>ao===e[aj])
if(e[aQ]?.[ar]?.[aa]!==r.at||!e.map?.grid||e.map.isParentMap||n?.[aP][aK](e=>bh===e[aR])?.text!==r[ba]||t?.tracker!==n[aj])return a
if(s=r.due-t.round,!Number[bm](s)||s<1)return a}try{const e=await game.files("Location").get(r.at)
if(e?.[ab]!==r.at)return a
n[1]++
const o=await e.map()
if(!o?.ownMap)return a
const l=o.areas||[],c=l[af](e=>!e[ar]&&!e.exit&&!e.image&&!e.locked&&cJ===e.color&&r.zone?.[aE](t=>t.id===e.id&&t[aj]===e[aj]&&t.square===e.center?.square))
if(t)return c[ac]&&await e.updateMap({areas:Object.fromEntries(c.map(e=>[e.id,null]))}),a
if(!o.grid)return a
const f=e=>e+bZ+s+(1===s?" round":" rounds"),u={},d=[]
for(const e of i){const t=c[aK](t=>t.center.square===e),n=f(e)
t?t[aj]!==n&&(u[t.id]={name:n}):l[aE](e=>e[aj]===n)||d[ay]({kind:"area",name:n,squares:[e],color:cJ})}if(!d[ac]&&!Object[cD](u)[ac])return a
const h=(await e.updateMap({...d[ac]&&{add:d},...Object[cD](u)[ac]&&{areas:u}})).areas[af](e=>c[aE](t=>t.id===e.id)||!l[aE](t=>t.id===e.id)).map(e=>({id:e.id,name:e[aj],square:e.center.square}))
return{signal:JSON[ak]({...r,zone:h})}}catch(e){if(!["LOCKED","NOT_OWN_MAP","REFERENCE_NOT_FOUND","SCHEMA_VALIDATION"][ad](e.code))throw e
return a}}(r.game,i,r.spent):i.ff?async function(game,e){const t=await game.currentState.get(),r=t[ap][aK](e=>ao===e[aj])?.[aP][aK](e=>bh===e[aR])?.text
if(!r)return{card:"",said:"",turned:0}
const i=await n(game,ba,"ff"),s=i?.id===r?i:{id:r,n:{}},o={...s.n},l={...s.p},c=[...s.t||[]],f=[]
for(const[t,n,a]of e.r||[])/hit$/i[a4](n)?f[ay]([t,e.ff]):a&&(l[a]=[t,e.ff])
const u=await game.playerCharacter()
for(const[e,t]of Object[aB](l))u?.scene_state?.card_marks?.[ad]("roll:"+e)&&(f[ay](t),delete l[e])
const d=[],h=[],m=z(t),g=await n(game,bc,aA)||{},w=e=>!e[ar]&&!g[e[aj]]&&(e.of?.[aa]||e.of?.[aj])
for(const[e,n]of f){const a=t[am][aK](t=>t[aj]===e),r=a&&w(a),i=r||e,s=o[i]||[]
if(!a||s[ad](n))continue
o[i]=[...s,n]
const l=o[i][ac]<2?[]:t[am][af](e=>(r?w(e)===r&&bH===e[cw]:e===a)&&!e.out&&a_!==e[cw])
if(!l[ac])continue
const f=a[ar]||g[e]?.id,b=f&&await game.files(ax===a[ar]?.[ag]?aq:a1).get(f),k=b?.[aW]||[],v=y(Math.trunc(k[p(k,u)]?.trust||0),-5,5),S=l.map(e=>e[aj])[bO](bf),I=1===l[ac],{total:$}=await game.roll("1d10"+(v<0?v:"+"+v),{reason:S+": loyalty + trust "+v,kind:"chance"}),M=$>=6
if(d[ay](S+": loyalty "+($-v)+" + trust "+v+" = "+$+bt+S+(M?I?" stays.":" stay.":I?" turns on you.":" turn on you.")),M)continue
await game.currentState.update({people:Object.fromEntries(l.map(e=>[e[aj],{side:a_}]))}),h[ay](S+(I?" has turned: an enemy now.":" have turned: enemies now."))
const N=I&&m[aK](e=>R([e],l[0]))||""
c[ay]({names:l.map(e=>e[aj]),row:N,say:I?S+" turned on you in the fight. "+(N?"If "+S+" leaves the party, run Challenge Shift. If "+S+" stays, set ":"If "+S+" stays with you, set ")+S+"'s side back to ally.":S+" turned on you in the fight. If they stay with you, set each side back to ally."})}await a(game,ba,"ff",{id:r,n:o,p:l,t:c})
const b=d.map(e=>bn+e)[bO]("")
return{card:b,said:b+h.map(e=>bn+e)[bO](""),turned:h[ac]}}(r.game,i):async function(game,{encounter:e,cast:n,join:a,call:r}){const i=await game.currentState.get(),s=await t(game)
if(r)return async function(game,e,t,{owner:n,site:a,kind:r}){const i=await game.files("Faction").get(n)
if(i?.[ab]!==n||!te(i)||X(e,t)!==a||!K(i,a))return{}
const s=await ae(game,e,t,i,[])
if(!s?.enabled||s.r[cx]||s.r.site!==a||s.r.owner!==n)return{}
const o=t?.[bc]||{},l=o.Muster
if(l&&(l.key!==s.key||!l.enabled||l.at!==e[aQ]?.[ar]?.[aa]||l.home!==a))return{}
const{kinds:c,r:f}=s,u=e[am][af](e=>ee(e,c,o[aA])),{free:d}=await ie(game,e,o,l||{enabled:!0,before:u[af](e=>e.out).map(e=>e[aj])},{...f,kinds:c})
if(!d||r&&!c[ad](r))return{}
const h=(await game.files("Monster").getMany(r?[r]:c[aN](0,6))).filter(Boolean).find(e=>bC===e[bE]&&!e.members?.[ac]&&e.home?.[aE](e=>e[aa]===a))
return!h||r&&h[ab]!==r||f[bU][aE](e=>e.id===h[ab]&&U(e.token)===V(h[al]+" patrol"))?{}:(r&&!l&&await re(game,e,t,s,u,f.names||[V(h[al])]),{id:h[ab],name:h[al],free:d})}(game,i,s,r)
if(a)return async function(game,e,t,{id:n,name:a,count:r}){const i=t?.[bc]||{}
let s=i.Muster,o=i[b3]?.[s?.key]
const l=e[am][aK](e=>V(e[aj])===V(a))
if(l&&(bH===l[cw]||l[av]||l[ar]&&bd!==l[ar][ag]||i[aA]?.[l[aj]]))return{}
const c=e[ap][aK](e=>ao===e[aj])
if(D(n)){const t=e[am][bz](await q(game,e,c)),a=Math.max(0,3-t[af](e=>Y(e)===n)[ac])
return!r&&l?{}:{limit:Math.min(r||1,a)}}if(!o||s.at!==e[aQ]?.[ar]?.[aa]){const r=await ae(game,e,t,null,[{name:a,of:n}])
if(!r?.[cg][ad](n))return{}
o={...r.r,kinds:r[cg]}
const l=e[am][af](e=>ee(e,o[cg],i[aA]))
s=await re(game,e,t,r,l,o.names||[])}if(!o[cg][ad](n))return{}
const{used:f,free:u}=await ie(game,e,i,s,o),d=u+(!r&&f<=o[b2]&&l&&!l.out&&!c[aP][aK](e=>"order"===e.kind)?.[aB][aE](e=>V(e[aj])===V(a))?1:0)
return d<(r||1)?{limit:d}:{}}(game,i,s,a)
var o
e&&!e[a5]&&(e={generic:(o=e[cK]||1,H[aK](e=>e[0]===Math.max(...H.map(e=>e[0])[af](e=>e<=o),H[0][0]))[1]),...e})
const l=e?.[a5]&&await game.files("Faction").get(e[a5]),c=await ae(game,i,s,l,e?.generic?[...n,{of:e.generic}]:n)
let f=e?await async function(game,e,{faction:t,generic:n,count:a,level:r,entry:i,close:s},o,l,c,f){const u=new Map
let d,h=[]
const p=new Set((e[am]||[])[af](e=>!e.out).map(e=>V(e[aj]))),m=o[af](e=>!p.has(V(e[aj]))),g=m[aE](e=>e.of)?await game.files("Monster").getMany(m.map(e=>e.of||e[aj])):[],w=(e,t)=>{const n=g[m[bP](e)]
return n?n[ab]===t[ab]:!e.of&&U(e[aj])===U(t[al])},y=(e,t)=>w(e,t)&&(e[b5]>1||bC===t[bE]&&U(e[aj])===U(t[al]))
if(t){if(!l)throw new Error("No Faction called "+t+". Check its name or slug and run Fight again.")
for(const e of l[bg]||[])e[bq]?.[aa]&&u.set(e[bq][aa],e[aw])
const n=l.boss?.[aa]
n&&!u.has(n)&&u.set(n,null)
const i=(await game.files("Monster").getMany(l[br]||[])).filter(Boolean)
h=i
const s=i[af](e=>!D(e[ab])),o=s[af](e=>bC===e[bE]),p=o[ac]||a>1?o:s,g=c&&o[aK](t=>e[am][aE](e=>!e.out&&!e[bK]&&ee(e,[t[ab]],f?.[aA])))
d=g||i[aK](e=>m[aE](t=>y(t,e)))||p[aK](e=>e[ab]===c?.r[cp])||c&&o[0]||p[cC]((e,t)=>Math.abs(e[cK]-r)-Math.abs(t[cK]-r)||e[cK]-t[cK])[0]}else d=await game.files("Monster").get(n)
const b=B(e),k=(e[am]||[])[af](e=>!e.out&&!e[bK]&&!G(e,b)),v=new Set(o.map(e=>V(e[aj]))),S=k[af](e=>u.has(e[ar]?.[aa])&&!v.has(V(e[aj]))),I=[]
for(const e of[aq,a1]){const t=S[af](t=>V(e)===t[ar][ag])
if(!t[ac])continue
const n=await game.files(e).getMany(t.map(e=>e[ar]))
t.forEach((t,a)=>{const r=n[a],i=u.get(t[ar][aa])
!r||i&&![aG,cy][ad](i)||(a1!==e||r[bd])&&(r[ai]&&![aG,cy][ad](r[ai])||I[ay]({name:t[aj]}))})}const $=[...o,...I]
if(!d){if(t&&!a&&(I[ac]||k[aE](e=>v.has(V(e[aj]))&&u.has(e[ar]?.[aa])))&&$[ac]<=12)return{fighters:$}
throw new Error(t?t+" has no linked "+(a>1?"Flunky":"Monster")+" for this encounter. Name its opponents in fighters or add the faction's Monster link.":"The generic Monster "+n+" is missing.")}const M=d[al],N=c&&k[aK](e=>ee(e,[d[ab]],f?.[aA])),C=k[af](e=>{return a_===e[cw]&&U(e[aj])===U(N?.[aj]||M)&&(!c||!f?.[aA]?.[e[aj]])&&(t=e.of,n=d,!!t&&(t[aa]?t[aa]===n[ab]:V(t[aj])===V(n[al]))||e[ar]?.[aa]===d[ab])
var t,n}),x=C[aK](e=>V(e[aj])===V(M))||C[0],j=new Set(C.map(e=>V(e[aj]))),P=m[aK](e=>w(e,d)&&U(e[aj])===U(M))||(!x||c)&&m[aK](e=>y(e,d)),O=P?m[af](e=>w(e,d)&&U(e[aj])===U(P[aj])):[],T=$[af](e=>j.has(V(e[aj]))||O[ad](e)),_=$[af](e=>!T[ad](e))
let A=x?.[aj]||P?.[aj]||M
const L=new Set([...e[am]||[],..._].map(e=>U(e[aj])))
for(let e=1;!x&&L.has(U(A));e++)A="Squad "+e+bn+M
if(_[ac]>=12)throw new Error("This encounter needs one more Fighters row. Keep at most 11 other entries before adding the troop.")
const E=[O[ac],...T.map(e=>e[b5]||1)],F=bC===d[bE]?Math.max(a||(O[aE](e=>e[b5])?1:d.default_count)||1,C[ac],...E):Math.max(P&&a||1,...E),J={name:A,of:M,count:F}
return{fighters:[..._,J],roster:h,group:J,bring:!x}}(game,i,e,n,l,c,s?.[bc]):{fighters:n}
const u=await async function(game,e,t){const n=new Map,a=new Map
for(const r of t[b$]){const t=e[am][aK](e=>V(e[aj])===V(r[aj]))
if(t?.[ar]&&bd!==t[ar][ag])continue
const i=Y(t||{}),s=r.of&&V(t?.of?.[aj])!==V(r.of)||!i&&!t?await game.files("Monster").get(r.of||r[aj]):null,o=s?.[ab]||i
if(i&&s&&i!==o)throw new Error("Check the troop file for "+r[aj]+" before initiative.")
if(n.set(r,o),!D(o))continue
const l=a.get(o)||0
if(l+(r[b5]||1)>3)throw new Error((s?.[al]||t.of?.[aj]||t[ar]?.[aj])+" has three people. Run Fight with at most three or ask for ordinary faction troops.")
a.set(o,l+(r[b5]||1))}return n}(game,i,f)
c&&(f=await async function(game,e,t,n,a,r){const{r:i,kinds:s,faction:o,enabled:l}=n,c=t?.[bc]||{},f=e[am],u=f[af](e=>ee(e,s,c[aA])),d=u[af](e=>!e.out),h=a[bg]?.[ac]?a[bg]:(await game.files("Monster").getMany(o[br])).filter(Boolean)
a[bg]=h
const p=h.map(e=>V(e[al])),m=e=>f[aK](t=>V(t[aj])===V(e)),g=[],w=[],y=[]
let b=l?Math.max(0,i[b2]-d[ac]):0
for(const t of a[b$]){const n=m(t[aj])
if(n&&(n.out||G(n,B(e))||c[aA]?.[n[aj]]||n[ar]&&bd!==n[ar][ag])){g[ay](t)
continue}const o=r.get(t)
if(!s[ad](o)){g[ay](t)
continue}const l=d[af](e=>Y(e)===o&&U(e[aj])===U(t[aj]))[ac],f=t[b5]||1,u=Math.min(f,l+b)
b-=Math.max(0,u-l),u<f&&y[ay](u+" of "+f+bn+t[aj]+" ready here."),u&&(t[b5]&&(t[b5]=u),t!==a.group&&i[cp]||(i[cp]=o),w[ay](t[aj]),g[ay](t))}if(!w[ac]&&!y[ac])return a
if(d[ac]>i[b2])throw new Error("Only "+i[b2]+" troops ready here. Set "+d[aN](i[b2]).map(e=>e[aj])[bO](bf)+" to neutral, then play the scene or run Fight with the standing opponents.")
if(!g[aE](t=>{const n=m(t[aj])
return!n||!n.out&&!G(n,B(e))}))throw new Error("No ready troops here. Play the scene or run Fight with the standing opponents.")
return await re(game,e,t,n,u,p),{...a,fighters:g,roster:h,local:w,free:b,notes:y}}(game,i,s,c,f,u))
const d=f[b$][bP](f.group)
return{fighters:f[b$],group:d,bring:d>=0&&!!f.bring,notes:f.notes||[],local:f.local||[],free:f.free||0,roster:(f[bg]||[]).map(e=>({id:e[ab],level:e[cK],npc_type:e[bE]}))}}(r.game,i)})(e,{...r,game,spent:o})
return!c||"object"!=typeof c||Array[bp](c)?c:{...c,spent:o}}(e,{game})
if("sail"===e.by)return{at:await O(game,JSON[bi](e[aV]))}
if("sea"===e.by)return async function(game,e){const n=await t(game,!0),a=n[bc]?.[bB],r=a&&JSON[ak]([a.who,a.facts])
return a?a[cL]===r&&e?(await T(game,{nothing:!0}),{closed:!0}):(a[cL]!==r&&await n[a0]({marks:{...n[bc],"Scene end":{...a,asked:r}}}),{closed:!1}):{closed:!0}}(game,"true"===e[aV])
if("near"===e.by)return{near:P(JSON[bi](e[aV]))}
if("joins"===e.by)return async function(game,e){const t=await game.currentState.get(),n=Number((/\bday\s+(\d+)/i[bV](String(t[bv]?.[aR]||t[bv]||""))||[0,0])[1])||t[bv]?.day
if(!n||t[ap][aE](e=>ao===e[aj]))return{}
const a=await r(game,aD)||{},s=JSON[ak](a),o=game.currentTurn
let l
try{l=JSON[bi](/```state\s*([\s\S]*?)```/[bV]((await game.files("Lore").get("Canon Calendar")).content)[1]).recruitments}catch{return{}}if(!Array[bp](l)||4!==l[ac]||l[aE](e=>!Array[bp](e)||be!=typeof e[0]))return{}
const c=await game.files("World Event").getMany(l.map(e=>e[0])),u=c.map((e,t)=>({e,name:l[t][0],due:l[t][1]}))[af](({e})=>e&&[bb,az][ad](e[aw]))
if(!u[ac])return c[bR](Boolean)&&await i(game,aD,{done:!0}),{}
const d=e=>e&&t[am][aK](t=>t[ar]?.[aa]?t[ar][aa]===e[aa]:f(t[ar]?.slug||t[aj])===f(e.slug))
for(const t of u)t[bj]=a[t[aj]]||={},t.key=d(t.e[a2])&&!d(t.e[a2])[av]?cn+(d(t.e[cm]?.[0])?"+":""):"",t.met=e&&t.key&&(t[bj].key||"")[ac]<t.key[ac]
const h=await game.files("World Event").getMany(u.map(e=>e.e[b_]?.[0])[af](Boolean)),p=(await r(game,aY))?.hat,m=e=>p&&!e.met&&[bb,az][ad](h[aK](t=>t?.[ab]===e.e[b_]?.[0]?.[aa])?.[aw]),g=e&&!(a.next>o),w=u[af](e=>e.due<=n),y=g&&w[af](e=>e[bj].q&&!m(e)&&!(e[bj].n?.[0]===n&&e[bj].n[1]>1))[cC]((e,t)=>(e[bj][cL]||0)-(t[bj][cL]||0))[0],b=u[af](e=>e.met||!m(e)&&e.due<=n&&(e===y||!e[bj].q||o-e[bj].at>11))[cC]((e,t)=>!!t.met-!!e.met||(t===y)-(e===y)||(e[bj].at||0)-(t[bj].at||0)||e.due-t.due)
let k=null,v=0
for(const e of b){const t=e.e[b_]?.[0]&&h[aK](t=>t?.[ab]===e.e[b_][0][aa]),r=t&&[bb,az][ad](t[aw])
if(r&&!e.met&&n<e.due+3)continue
if(++v>2)break
e[bj].at=o
const l=await E(game,{event:e[aj],auto:Math.min(e.due,n),no:e[bj].no,told:n>e.due&&e[bj].told&&e[bj].told<n,changed:e.due>n?"its day has not come":t?cv!==t[aw]?t[al]+(r?" is still open":" went another way"):"":"check what came before it"})
if(l.joined)return JSON[ak](a)!==s&&await i(game,aD,a),l.go?{text:cq+l.go+" is of the crew now. When they travel with the player, run Challenge Shift with go: "+JSON[ak]([l.go])+bW}:{text:l.news&&n-e.due<4?"GM only. Away from the player: "+l.news+" Tell it only as news they could hear.":null}
e[bj].q=l.why?1:0,l.why?k||e[bj].n?.[0]===n&&e[bj].n[1]>1||!e.met&&(!g||y&&e!==y&&e[bj][cL])||(k={o:e,r:l}):console.log("joins: "+e[aj]+bN+l.tell_them)}const S=u[af](e=>e.due>n).map(e=>e.due)
if(a.idle={from:n,day:Math.min(1e6,...S),turn:w[ac]?o+(k?4:6):1e9,who:u[af](e=>"here+"!==e[bj].key&&!e.key&&!d(e.e[a2])?.[av])[aI](e=>[e.e[a2][aa],f(e.e[a2].slug)])},k){const e=k.o[bj].n||[]
k.o[bj].n=[n,e[0]===n?e[1]+1:1],k.o[bj][cL]=o,k.r.would&&(k.o[bj].told||=n),k.o.key&&(k.o[bj].key=k.o.key),a.next=o+4}if(JSON[ak](a)!==s&&await i(game,aD,a),!k)return{}
const{o:I,r:$}=k,M=e=>"World Update with recruit "+JSON[ak]({event:I[aj],reviewed:$.reviewed,...e})
return{text:cq+I[aj]+" needs your ruling: "+$.why+bt+($.bar?$.bar+bn:"If both agreed in play, run "+M({met:!0,accepted:!0,outcome:"..."})+bt)+"If it can never happen, run "+M({permanent:!0,instead:"..."})+". Replace ... with one sentence that names "+$.who+cd+$.target+bt+($.would?"If they said no or want to wait, run "+M({accepted:!1})+". If you do nothing, "+$.who+" joins on a later day, as in canon.":"Else leave it open.")}}(game,"ask"===e[aV])
if("away"===e.by)return async function(game,e){const n=/^\{/[a4](e)?JSON[bi](e):null,a=n||e[aF]("--")?2:"-"===e[0]?1:0,r=n?"":e[an](/^-+/,""),s=await game.currentState.get(),u=s[ap][aK](e=>b6===e[aj]),d=(e,t)=>(e?.[aP]||[])[af](e=>bl===e.kind&&(!t||e[aR]!==t))[aI](e=>e[aB]||[]),h=await t(game,!1),p=h?.[bc]||{},m=await async function(game,e,t,n,a,r){const s=(e=>{const t=J(e)
if(null!=t)return t
const n=String(e?.[aR]??e??"")[ah](),a=c({time:e})
if(!Number[bm](e?.day)&&!/\bday\s+\d+/[a4](n))return null
const r=/\b(\d{1,2})(?::([0-5]\d))?\s*(am|pm|a\.m|p\.m)/[bV](n)||/\b([01]?\d|2[0-3]):([0-5]\d)\b/[bV](n)
return 1440*a+(r?60*(r[3]?r[1]%12+("p"===r[3][0]?12:0):+r[1])+ +(r[2]||0):60*(/midnight/[a4](n)?0:/dawn|sunrise/[a4](n)?6:/morning/[a4](n)?9:/afternoon/[a4](n)?15:/evening|dusk|sunset/[a4](n)?19:/\bnight/[a4](n)?22:12))})(e[bv]),u=(t?.[aP]||[])[aI](e=>e[aB]||[])[af](e=>e.ref?.[aj])
if(!u[ac]&&n[aZ]&&await i(game,aZ,null),null==s||!u[ac]||e[ap][aE](e=>ao===e[aj]))return{text:null}
const d=n[aZ]||{},h={},p=l(o(e)).map(e=>f(e.ref?.[aj])),m=(e,t)=>e[aP]?.[aK](e=>e[aR]===t)
await async function(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/[bV](String(e&&e.content||""))
return oe=t?JSON[bi](t[1]):{},oe}(game)
const g=new Set(Object[bo](oe)),w=e=>{const t=ce(e)
return g.has(t)?t:null},y=e[aQ]?.[aj]||"",b=!!n["Voyage underway"],k=n[cr],v=b?"":!(e=>[cx,bI][ad](e[aQ]?.[ar]?.[ag]))(e)&&w(y)||("-"===k?"":k||w(n["Known place"])||"");(b||v)&&(b?"-":v)!==k&&await i(game,cr,b?"-":v)
const S=e=>"@"===e.w||!b&&(e.w||"")===v,I=Number(game.currentTurn||0),$=[],M=[],N=[],C=[]
for(const t of u){const n=String(m(t,a$)?.text||""),r=n[bP](bZ),i=t.ref[aj],o=t.ref[aa]||t.ref[ar]?.[aa]||i
if(/^with the party/i[a4](n))continue
const l=r<0?n:n[aN](0,r),c=r<0?"":n[aN](r+3),u=["Reason","Until","Plans"][aE](e=>m(t,e)),g=m(t,cz)
let y=g?.value||0,b=m(t,cM)?.value||0,k=String(m(t,cs)?.text||"")[bw](bZ)[0],x=d[o]&&{...d[o]}
const j=l[bw](",")[0],P=p[aE](e=>e&&f(l)[aF](e))?"@":w(j)||w(l)||(/\b(island|isle|islet|cay|atoll|archipelago)\s*$|^(island|isle) of\b/i[a4](j)?ce(j):v||x?.w||""),[O,T,_]=a[i]||[],A=u?0:O>0?ge(c,l,p,ue(O)):null,L=_&&x&&x.g===I&&!y&&!b&&(x.p||x.x)&&x.p<(2===x.h?2:20===x.h?4:3)&&de(x.t,c)
L&&(y=x.p,b=x.x,k=x.l,C[ay]({e:t,p:x.p,x:x.x,max:2===x.h?2:20===x.h?4:3,l:x.l&&(x.l+bZ+c)[aN](0,160)})),!x||_&&!L||x.t!==c&&!de(x.t,c)?x={t:c,w:P,h:A??(u?0:ge(c,l,p)),s,e:0,n:s,z:s,l:k,p:y,x:b,...x?.a&&{a:1},...x?.c&&{c:1},...x?.m&&{m:x.m},...(T||!_&&(x?.b||x?.x>=3))&&{b:1},f:1}:(x.t=c,i in a&&(x.w=P),null!=A&&A!==x.h&&(x.h||(x.s=x.n=s,x.f=1),x.h=A)),_&&(x.c=1),!x.w&&v&&(x.w=v),s<x.z&&(x.s+=s-x.z,x.n+=s-x.z),x.z=s,h[o]=x
const E=60*x.h/(2===x.h?2:4),F=g?.max||(2===x.h?2:20===x.h?4:3)
x.f&&(x.n=x.s+E,delete x.f)
const J=e[am][aK](e=>{return e[ar]?.[aa]?e[ar][aa]===o:(t=e[aj],n=i,f(t)===f(n))
var t,n})
if(J&&a_!==J[cw]&&!J.out&&!J[bK]&&!J[av]){i in a&&(delete x.a,delete x.m,delete x.i)
const e=f(n)
x.a&&$[ay]({e:t,name:i,j:x,here:J[aj],held:!x.c||u||x.b||b>=3||x.i>=3||pe[a4](e)||me[a4](e)||J.details?.hp<=0})
continue}if(x.a=1,delete x.i,!x.h)continue
if(k!==x.l||y!==x.p||b!==x.x){x.e+=Math.max(0,b-x.x)*fe[x.h]*60
do{x.n+=E}while(x.n<=s)
delete x.q,delete x.k,delete x.y,x.l=k,x.p=y,x.x=b}if(b>=3)continue
if(y>=F&&delete x.b,x.k>=2&&x.v!==I){do{x.n+=E}while(x.n<=s)
delete x.q,delete x.k}const q=x.s+60*x.h+x.e
y<F&&x.n<=s&&(x.b||x.n<=q)?M[ay]({e:t,name:i,j:x,at:l,task:c,goal:F}):!x.b&&s>=q&&s>=(x.u||0)&&(!x.o||S(x))&&N[ay]({e:t,name:i,j:x,at:l,task:c,how:y>=F?"It succeeded.":b>y?"It went badly.":"It is partly done."})}const x=async(e,t)=>{const n={character:aq,npc:a1}[e.e.ref[ag]||e.e.ref[ar]?.[ag]],a=n&&await game.files(n).get(e.e.ref[aa]||e.e.ref[ar]?.[aa]||e[aj])
return a&&([a3,aT,b4][ad](a[ai])||a3===a[aS])?(e.j.h=0,!1):!(t&&a?.hp<=0)},j=e[am][aK](e=>e[av])?.[aj]||"the player's character"
let P=null,O=null,T=!1
const _=[],A=12-(e[ap][aK](e=>bu===e[aj])?.[aP]||[])[af](e=>"Members"===e[aR])[aI](e=>e[aB]||[])[ac]
if(r<2)for(const e of $)!e.held&&_[ac]<A&&await x(e,!0)&&(e.j.i=(e.j.i||0)+1,e.j.g=I,_[ay](e[cn]))
$[cC]((e,t)=>_[ad](e[cn])-_[ad](t[cn])),M[cC]((e,t)=>e.j.n-t.j.n)
const L=1===r&&[...$[af](({j:e})=>!(e.m?.[0]===y&&e.m[1]>=2)),...M,...N][0]?.j,E=L&&(L.v===I?4:L.y?.[0]===I?L.y[1]:(L.y?.[1]||0)+1)
if(L&&(L.y=[I,E]),E>3&&(r=0),!r)for(const e of Object[bo](h))delete e.y
if(!r)for(const{name:e,j:t,here:n}of $)if(!P){const a=t.m?.[0]===y?t.m[1]:0
if(a>=2)continue
t.m=[y,a+1],T=_[ad](n),P=e+" is here again but still listed as away. If they travel with "+j+" now, run Challenge Shift with go ["+JSON[ak](e)+"]."}if(!r)for(const e of M)if(!P&&await x(e)){const{j:t,name:n,task:a,goal:r}=e
t.q="D"+Math.floor(t.n/1440)+"-"+Math.floor(t.n%1440/60),t.v!==I&&(t.k=(t.k||0)+1),t.v=I,O="Challenge Shift with away: "+JSON[ak](n)+", task: "+JSON[ak](a)+", hour_id: "+JSON[ak](t.q)+', check: "'+we(a)+'", difficulty: 5, goal: '+r,P="Roll for "+n+", away on a job: "+(E?"run "+O+bW:"follow next_call.")}if(!r)for(const e of N)if(!P&&await x(e)){const{j:t,name:n,task:a,at:r,how:i}=e
S(t)?(t.v!==I&&(t.r=(t.r||0)+1),t.v=I,P=n+" comes back from the job: "+a+bt+i+" Add "+n+" to the scene. Then run Challenge Shift with go ["+JSON[ak](n)+"].",t.r>=3&&(t.u=s+720,t.r=0)):(t.o=1,P="Word comes from "+n+", who waits at "+r+". Tell it in one line. The job: "+a+bt+i)}const{name:F,...q}=t
C[ac]&&await game.currentState.update({trackers:{"Split Party":{...q,fields:t[aP].map(e=>bl!==e.kind?e:{...e,entries:e[aB].map(e=>{const t=C[aK](t=>t.e===e)
return t?{...e,fields:e[aP].map(e=>cz===e[aR]?{...e,value:t.p,min:0,max:t.max,display:"number"}:cM===e[aR]?{...e,value:t.x,min:0,max:3,display:"number"}:cs===e[aR]?{...e,text:t.l||""}:e)}:e})})}}})
const W=Object[cD](h)[ac]?h:null
return JSON[ak](W)!==JSON[ak](n[aZ]||null)&&await i(game,aZ,W),{text:P,call:O,..._[ac]&&{join:_,ask:T}}}(game,s,u,p,n||{},a)
if(!r)return m
const g=s[am].map(e=>f(e[aj])),w=s[am][aK](e=>e[av])?.[aj],y=Object[cD](p[aY]?.[a3]||{}).map(f),b=d(u)[af](e=>!e[aP]?.[aE](e=>a$===e[aR]&&/^with the party/i[a4](e.text||"")))[bz]("c"===r&&s[am][aE](e=>!e[av])?d(s[ap][aK](e=>bu===e[aj]),au):[]),k=[...new Set(b.map(e=>e.ref?.[aj])[af](e=>e&&e!==w&&!g[ad](f(e))&&!y[ad](f(e))))]
return{...m,...k[ac]&&{away:"Away ("+k[bO](bf)+"): let news of them reach the scene."}}}(game,e[aV])
if("custody"===e.by)return async function(game,{captive:e,release:t}){const n=await game.currentState.get(),a=[],r={},i=e=>String(e||"")[b0]()[ah](),s=n[bv]?.day||Number(/\bday\s+(\d+)/i[bV](n[bv]?.[aR]||n[bv])?.[1])||1,o=n[ap][af](e=>/^(Party|Split Party)$/[a4](e[aj]))[aI](e=>e[aP]||[])[aI](e=>au===e[aR]?[]:e[aB]||[]).map(e=>e.ref)
if(n[ap][aE](e=>ao===e[aj]))return{tell_them:"The fight is still open: nobody is marked. Run Fight. Once it has closed, send captive or release again.",next_call:ch,run_again:null}
for(const{name:l,at:c,free:f}of e[bz](t.map(e=>({name:e,free:!0})))){const e=n[am][aK](e=>i(e[aj])===i(l))
if(e?.[av]){a[ay](e[aj]+" is the player's character: play it, nothing is marked.")
continue}const t=e?.[ar]?.[ag]
let d=null
if(!e||ax===t)try{d=await game.files("Character").get(e?e[ar]:String(l)[b0]())}catch(e){if("AMBIGUOUS_NAME"!==e?.code)throw e}if(!d){a[ay]("No Character called "+l+": nothing to mark, play it.")
continue}const h=d[al],p=/Day \d+: (held prisoner at [^.]*|free again)\. ?/g,m=aT===d[ai]||aT===e?.out
if(a3===d[ai]||a3===d[aS]){a[ay](h+" is dead.")
continue}if(o[aE](e=>e&&(e[aa]?e[aa]===d[ab]:i(e[aj])===i(h)))){a[ay](h+" is of the party. "+(f?'Run Challenge Shift with go ["'+h+'"].':'Run Challenge Shift with stay [{name: "'+h+'", task: "held captive", at}].'))
continue}if(f&&!m){a[ay](h+" was not held: nothing changes.")
continue}const g=String(c||n[aQ]?.[aj]||"sea")[an](/\s*\.+\s*/g,bn)[b0]()[aN](0,80)
await d[a0]({operationAvailability:f?aG:aT,situation:u(bs+s+bN+(f?"free again":"held prisoner at "+g)+bt+String(d[aU]||"")[an](p,""),480)}),e&&(r[e[aj]]=f?{out:d.hp<=0?"down":null}:{out:aT,side:"neutral"}),a[ay](h+(f?" is free again.":" is held at "+g+bW))}return Object[cD](r)[ac]&&await game.currentState.update({people:r}),{tell_them:a[bO](bn),next_call:null,run_again:null}}(game,JSON[bi](e[aV]))
if("reserves"===e.by)return async function(game,e){const n=await t(game),a=n?.jobs?.["World update"]
if(!a||a.key!==e||a.recruited)throw new Error("Run World Update with the accepted update key.")
const r=await game.currentState.get(),i=J(r[bv]),s=n[bc]
if(null==i)return{done:!0,rows:[]}
const c=await game.playerCharacter(),f=r[ap][aK](e=>bu===e[aj])?.[aP][aK](e=>au===e[aR])?.[aB]?.[0]?.ref,u=l(o(r)),d=[],p=s[b3],m=Object[cD](p)[af](e=>p[e][co][ac]||p[e][bU][ac])[af](e=>!a.lastPost||e>a.lastPost)[cC]()
for(const e of m[aN](0,4)){const t=ne(p[e],24,i),a={id:e,r:t}
d[ay](a)
const r=J(t[co][0])
if(null==r||i-r<4320||null!=t.hiredAt&&i-t.hiredAt<4320)continue
const o=await game.files("Faction").get(t.owner)
if(!o||o[ab]!==t.owner||!te(o)||!o[br]?.[aE](e=>t[cg][ad](e[aa]))||h(f,o)||V(f?.[aj])===V(o[al])||!c||h(c[aC],o)||h(o.boss,c)||o[bg]?.[aE](e=>h(e[bq],c)))continue
let l,m=t.site
if(t[cx]){if(l=await game.files("Ship").get(t.site),l?.[ab]!==t.site||!Z(o,l)||0===l.hull||h(l.captain,c))continue
const e=n.jobs?.["Sail voyage"]
if(e?.vesselId===t.site||e?.[cx]===l[al]||s["Leaves port"]?.[cx]===l[al]||s["Pending berth"]?.vesselId===t.site||u[aE](e=>h(e.ref,l)||e.ref?.[aj]===l[al]))continue
const a=s["Other ships"]?.[t.site]
if(a&&(a.vesselId!==t.site||!F(a.arrived)||a.arrived>i))continue
m=a?a.berth:(await l.relations()).inside?.[ab]}if(!m||!K(o,m)||t[b2]+t[bU][ac]>=Q(l))continue
const g=await game.files("Location").get(m)
g?.[ab]!==m||["Sea","Ship","Battle Map"][ad](g.type)||await se(game,o,l?.captain||o.boss)||o.treasury_closed&&l?.captain?.[aa]!==o.boss?.[aa]&&await se(game,o,o.boss)||(a.hire=l?.[al]||g[al])}return{done:m[ac]<=4,rows:d,now:i}}(game,e[aV])
if("recruit"===e.by)return E(game,JSON[bi](e[aV]))
if(ba===e.by)return async function(game,e){const t=await game.currentState.get(),n=t[am][aK](e=>e[av]),a=bs+c(t),s=[],o=n&&n[ar]?await game.files("Character").get(n[ar]):null,l=[]
if(!o)return{done:s,bad:["the player's character has no file"]}
const f=await C(game,o,a,o[aW]||[],new Map([...N(t[am]),...(e[cE]||[]).map(e=>[e[ar],e[aj]])]))
f.filled[ac]&&(await o[a0]({relationships:f.rows}),s[ay](...f.filled))
const d=(e[cE]||[])[aN](0,4),h=(e.team||d[aE](e=>e[a7]))&&await async function(game,e,t){const n=e[ap][aK](e=>ao===e[aj])?.[aP]||[],a=n[aK](e=>"order"===e.kind),i=new Map,s=new Set,o=e[am][aK](e=>e[av])
if(!t||t!==n[aK](e=>bh===e[aR])?.text||!a)return{team:i,gone:!0}
const l=new Set(a[aB].map(e=>e[aj])),c=(e[ap][aK](e=>b6===e[aj])?.[aP]||[])[aI](e=>e[aB]||[])[af](e=>!e[aP]?.[aE](e=>a$===e[aR]&&/^with the party/i[a4](e.text||""))),f=(e[ap][aK](e=>"Guests aboard"===e[aj])?.[aP]||[])[aI](e=>e[aB]||[]),u=e[am][aE](e=>e.of&&bH===e[cw])&&await r(game,aA),d=e[aQ]?.[ar]?.[aa]||e[aQ]?.[aj]||JSON[ak](e.travel||null),h=new Set
for(const t of e[am]){if(t[av]||!l.has(t[aj]))continue
if(a_===t[cw]){h.add(t[aj])
continue}if(bH!==t[cw]||/^(dead|died|slain|fled)\b/i[a4](t.out||"")||t[bK])continue
const e=!t[ar]&&t.of&&u?.[t[aj]]
if(e?.at&&e.at!==d)continue
const n=t[ar]?t[ar][aa]:e?.id,a=t[ar]?t[ar][ag]:a9
if(!n||n===o?.[ar]?.[aa]||![ax,a9][ad](a))continue
const r=t[ar]?t:{name:t[aj],file:{referenceId:n}}
if(c[aE](e=>_(e,r)||t[ar]?.[aj]&&_(e,{name:t[ar][aj],file:t[ar]})))continue
if(s.has(n)){i.delete(n)
continue}s.add(n)
const p=f[aE](e=>_(e,r)||t[ar]?.[aj]&&_(e,{name:t[ar][aj],file:t[ar]}))
i.set(n,{file:n,type:a,name:t[aj],...p&&{guest:1}})}return{team:i,enemies:h,round:a.round}}(game,t,e.id),m=new Map,g=e.team?await async function(game,e,{team:t,enemies:n,round:a,gone:s},o,l){const c=(t,n)=>{const a=new Set
return e.moves[aI](([e,r,i])=>{const s=t.get(r),o=e+"|"+i
return!s||["support","charge","reload"][ad](i)||e<1||!n(e,i)||a.has(o+"|"+s[ar])?[]:(a.add(o+"|"+s[ar]),[[o,s,i]])})},f=e=>e[af](([t,n])=>e[aE](e=>e[0]===t&&e[1]!==n))
if(s){const t=[...new Set(f(c(new Map(e.team.map(e=>[e[aj],e])),()=>!0)).map(e=>e[1][aj]))]
return t[ac]&&l[ay](t[bO](bf)+": respect for sharing an opponent not checked (the Valor combat tracker no longer shows this fight), their next shared win earns it"),[]}if(t.size<2)return[]
const d=new Map(e.team[af](e=>t.get(e[ar])?.[aj]===e[aj]).map(e=>[e[aj],t.get(e[ar])])),h=c(d,(e,t)=>e<=a&&n.has(t))
if(!h[ac])return[]
const m=f(h),g="f@"+u(e.id,40),w=(t,n,a,r,i)=>[[t,n,r],[n,t,i]][af](([,,e])=>!!e).map(([t,n,r])=>({file:t[ar],type:t.type,name:t[aj],partner:{file:n[ar],type:n.type,name:n[aj]},fight:e.id,change:r,why:a?"fought "+a+" alongside "+n[aj]+cA:"fought side by side with "+n[aj]+cA})),y=L(JSON[ak](e.moves)),b=await r(game,b7)
if(2===b?.v&&b?.id===e.id&&b.moves===y)return b.pairs[aI](e=>w(...e))
const k=[...d[bo]()]
for(const e of[ax,a9]){const t=k[af](t=>t.type===e&&!o.has(t[ar]))
t[ac]&&(await game.files(a9===e?a1:aq).getMany(t.map(t=>({referenceId:t[ar],fileTypeSlug:e})))).forEach((e,n)=>o.set(t[n][ar],e||null))}const v=new Set(k[af](e=>{const t=o.get(e[ar])
return t||l[ay](e[aj]+bM),t&&a3!==t[ai]})),S=(e,t)=>{if(e&&("hostile"===e[aw]||"ended"===e[aw]))return null
const n=e?.[bJ]||0,a=e?.trust||0
return bJ===t?n<3?ci:a<3?cB:null:a<3?cB:n<3?ci:null},I=new Map,$=async(e,t,n)=>{const[a,r]=await(async(e,t)=>{const n=[e[ar],t[ar]][cC]()[bO]("|")
if(!I.has(n)){const a=o.get(e[ar]),r=o.get(t[ar]),i=await A(game,a,r,g),s=await A(game,r,a,g)
i.full&&!i.paid&&l[ay](a[al]+aM+r[al]+aH),s.full&&!s.paid&&l[ay](r[al]+aM+a[al]+aH),I.set(n,{[e[ar]]:{s:i,r:i.rows[p(i.rows,r)]},[t[ar]]:{s,r:s.rows[p(s.rows,a)]}})}const a=I.get(n)
return[a[e[ar]],a[t[ar]]]})(e,t)
if(a.s.paid||r.s.paid)return null
const i=a.s.full?null:S(a.r,n),s=r.s.full?null:S(r.r,n)
return i||s?{ca:i,cb:s,score:(a.r?.trust||0)+(a.r?.[bJ]||0)+(r.r?.trust||0)+(r.r?.[bJ]||0)}:null},M=new Set,N=[],C=[],x=new Map
for(const[e,t,n]of m){if(!v.has(t))continue
const a=x.get(e)||[]
for(const e of a){const a=await $(e,t,bJ)
a&&C[ay]({a:e,b:t,at:n,info:a,ord:C[ac]})}a[ay](t),x.set(e,a)}C[cC]((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of C)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),N[ay]([e.a,e.b,e.at,e.info.ca,e.info.cb]))
const j=new Set(e.moves[af](([e])=>e>=1&&e<=a).map(([,e])=>d.get(e)?.[ar])[af](Boolean)),P=[...v][af](e=>!M.has(e)&&(!e.guest||j.has(e[ar]))),O=[]
for(let e=0;e<P[ac];e++)for(let t=e+1;t<P[ac];t++){const n=await $(P[e],P[t],"trust")
n&&O[ay]({a:P[e],b:P[t],info:n,ord:O[ac]})}O[cC]((e,t)=>e.info.score-t.info.score||e.ord-t.ord)
for(const e of O)M.has(e.a)||M.has(e.b)||(M.add(e.a).add(e.b),N[ay]([e.a,e.b,"",e.info.ca,e.info.cb]))
return N[ac]&&await i(game,b7,{v:2,id:e.id,moves:y,pairs:N}),N[aI](e=>w(...e))}(game,e,h,m,l):[]
async function w(e){return m.has(e[ar])||m.set(e[ar],e[ar]?await game.files(a9===e.type?a1:aq).get(e[ar]):null),m.get(e[ar])}for(const e of d){let t=null,n=o
if(e[a7]&&![e,e[a7]][bR](e=>h.team.get(e[ar])?.[aj]===e[aj]&&h.team.get(e[ar])?.type===e.type)){l[ay](e[aj]+aM+e[a7][aj]+": could not confirm both fighters")
continue}try{t=await w(e),e[a7]&&(n=await w(e[a7]))}catch(e){if(e&&e.code)throw e}if(!t){l[ay]((e[aj]||"someone")+bM)
continue}if(e[a7]&&(!n||k(n,o)||[t,n][aE](e=>a3===e[ai]))){l[ay](e[aj]+aM+e[a7][aj]+": no living partner found")
continue}if(k(t,o)||k(t,n))continue
if(e.only&&t[ai]!==e.only)continue
const r=e[ba]?"f@"+u(e[ba],40):e.once&&u(e.once,60),{rows:i,kept:c,paid:f,full:d}=await A(game,t,n,r)
if(r&&f)continue
if(r&&d){l[ay](t[al]+aM+n[al]+aH)
continue}const m=v(e.change),g=i[p(i,n)]
if(e[a7]){for(const e of Object[cD](m))m[e]>0&&(g?.[e]||0)>=3&&delete m[e]
if(!Object[cD](m)[ac])continue}const y=M(i,n,m,{why:u(e.why,100),fight:!!e[ba]},a),b=y&&r&&y.rows[p(y.rows,n)]
b&&(b.once=[...c,r]),y&&(await t[a0]({relationships:y.rows}),s[ay](t[al]+aM+n[al]+(y.moved[ac]?bX+y.moved[bO](bf)+")":"")))}return{done:s,bad:[...new Set(l)],pairs:g}}(game,JSON[bi](e[aV]))
if("scene"!==e.by)throw new Error("Run Meet with scene.")
return T(game,JSON[bi](e[aV]),e.public_scene)}})

