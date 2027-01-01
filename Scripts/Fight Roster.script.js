// $craft {"referenceId":"01a250e1-04c1-73c9-8ed7-e73cb61ca4b1","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="name",ac="filter",ad="enemy",af="referenceId",ag="people",ah="isPlayer",ai="$referenceId",aj="includes",ak="fileTypeSlug",al="flunky",am="square",an="ally",ao="hidden",ap="replace",aq="side",ar="fighters",au="npc_type",av="Promoted",aw="combat_scale_m",ax="$name",ay="find",az="some",aA="count",aB="defender",aC="file",aD="fromEntries",aE="entries",aF="MOVE_BLOCKED",aG="number",aH="details",aI="stringify",aJ="monster",aK="attacker",aL="fields",aM="Flunkies standing",aN="operationAvailability",aO=" makes it on their first turn.",aP="push",aQ="targets",aR="slice",aS="concat",aT="dead",aU=" is dead and cannot fight.",aV="area",aW=", where a fight broke out.",aX=" ",aY="place",aZ="startsWith",a$="character",a_="sensed",a0="Wounds",a1=", ",a2="label",a3="grid",a4="update",a5="toLowerCase",a6="flatMap",a7="npc",a8="distances",a9="split",ba="join",bb="encounter",bc="trackers",bd="$fileTypeSlug",bf="level",bg="hit_for",bh="test",bi="technique",bj="blocked",bl="LIMIT_EXCEEDED",bm="Corrida",bo=" takes ",bp="soldier",bq="Fortress Hall",br="isParentMap",bs="master",bt="columns",bu="value",bv="order",bw="The deck of ",bx=" on ",bz="max_hp",bA="standing",bB="|",bC="impassable",bD="type",bE="Settlement",bF="reduce",bG="round",bH="updateMap",bI="chebyshev",bJ="findIndex",bK="Character",bL="stamina",bM="Townsfolk",bN="Where now",bO="exec",bP="ship",bQ="from",bR="close_start",bS="image",bT="Fortress",bU="Landmark",bV=" is ",bW="Fighters",bX=".",bY="down",bZ="Fight ID",b$="records",b_="movement",b0="every",b1="items",b2="valor"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),i=a&&a[e]&&a[e][n]
return null==i?null:JSON.parse(JSON[aI](i))}
async function a(game,e,n,a){const i=await t(game,!0),r={...i&&i[e]||{}}
if(null==a||""===a){if(!(n in r))return
delete r[n]}else r[n]=a
await i[a4]({[e]:r})}const i=(game,e)=>n(game,"marks",e),r=(game,e,t)=>a(game,"marks",e,t),o=(game,e)=>n(game,"jobs",e),s=(game,e,t)=>a(game,"jobs",e,t),l=e=>bs===e?2:1,c=e=>String(e||"")[a5](),f=(e,t)=>c(e[ab])===c(t[ab]),u=e=>{throw new Error(e)},m=(game,e)=>game.files("Monster").get(e),d=" Nothing was rolled.",p=(game,e)=>game.currentState.update(e),h=game=>game.currentState.get(),g=e=>c(e)[ap](/ \d+$/,""),w=e=>Number(/ (\d+)$/[bO](e)?.[1])||0,y=e=>((e[bc]||[])[ay](e=>"Party"===e[ab])?.[aL]||[])[ac](e=>b$===e.kind&&"Player faction"!==e[a2])[a6](e=>e[aE]||[]).map(e=>String(e.ref?.[ab]||"")[a5]())[ac](Boolean),b=(e,t,n=t[aC]?.[ab])=>[t[ab],n][az](t=>t&&e[aj](String(t)[a5]())),k=e=>new Set(y(e)),M=(e,t)=>e[ah]||an===e[aq]||ad!==e[aq]&&(t.has(c(e[ab]))||t.has(c(e[aC]?.[ab])))
function S(e,t){return!!e&&(e[af]?e[af]===t[ai]:c(e[ab])===c(t[ax]))}async function v(e,t){const n=await scripts.sceneBonds({by:st,request:JSON[aI](e)})
return n.spent.forEach((e,n)=>t[n]+=e),n}const x=(e,t)=>e>0?aX+e+" more found no room"+(t?" (a fight holds 12 rows).":" on open ground nearby."):""
async function _(game,e){for(const t of e)a7===t?.[aC]?.[ak]&&aT===(await game.files("NPC").get(t[aC]))?.operationAvailability&&u(t[ab]+aU)}const $=e=>Le({square:e}),j=(e,t)=>nt(e)+t,q=(e,t,n)=>j(1+Math.floor(t*e.map[a3][bt]),1+Math.floor(n*e.map[a3].rows)),T=(e,t)=>e[ag][ac](e=>!e.out&&M(e,t)).map(e=>$(e[am]))[ac](Boolean)
function P(e,t,n=0){const{columns:a,rows:i}=e.map[a3],r=T(e,t),o=[a,i],s=o.map((e,t)=>r[aa]?r[bF]((e,n)=>e+n[t],0)/r[aa]:e/3),l=[]
for(const e of[0,1])for(const t of[-1,1])l[aP]({axis:e,dir:t,room:1===t?o[e]-Math.max(s[e],...r.map(t=>t[e])):Math.min(s[e],...r.map(t=>t[e]))-1})
const{axis:c,dir:f,room:u}=l.sort((e,t)=>t.room-e.room)[0],m=1-c,d=Math.min(u,5+Math.floor(n/3)),p=r[aa]?1===f?Math.max(...r.map(e=>e[c])):Math.min(...r.map(e=>e[c])):s[c],h=[...s]
h[c]=p+d*f,h[m]+=[0,-1,1][n%3]
const[g,w]=h.map((e,t)=>Math.max(1,Math.min(o[t],Math[bG](e))))
return j(g,w)}async function I(game,e,t){if(!Ue(e))return{placed:!1}
const n=k(e),a=e[ag][ac](e=>!e.out&&!e[ao]),i=t[aa]>0,r=new Set(a[ac](e=>t[aj](e[ab])).map(e=>c(e[aV]))[ac](Boolean))
if(i&&r.size>1)return{placed:!1}
const o=a[ac](e=>i?ad===e[aq]&&t[aj](e[ab]):!e[am])
if(!o[aa])return{placed:!i}
const s=C(e)?await F(game,e):null,l=s&&s.wet[aa],f=l?await async function(game,e){const t=e.map(e=>e.of||(aJ===e[aC]?.[ak]?e[aC]:null)),n=await game.files("Monster").getMany(t[ac](Boolean))
let a=0
return new Set(e[ac]((e,i)=>t[i]&&O(n[a++])).map(e=>e[ab]))}(game,o):new Set,u=()=>A(game,e,s),m=async(t,a)=>{let i=0,r=0,s=0
await p(game,{people:Object[aD](o.map(o=>{const l=ad===o[aq]?P(e,n,i++):M(o,n)?q(e,.3,Math.min(.9,.35+.08*r++)):q(e,.5,Math.min(.9,.1+.08*s++))
return[o[ab],{to:t&&o[aV]?o[aV]:a?a(l,f.has(o[ab])):l}]}))})}
try{await m(!i,l&&await u())}catch(e){if(aF!==e.code&&"REFERENCE_NOT_FOUND"!==e.code)throw e
if(i)return{placed:!1}
if(o[az](e=>e[aV]))try{return await m(!1,l&&await u()),{placed:!0}}catch(e){if(aF!==e.code)throw e}try{await m(!1,await u())}catch(e){if(aF!==e.code)throw e
return{placed:!1}}}return{placed:!0}}const N=/\b(water|sea)\b/i,O=e=>(e?.keywords||[])[az](e=>/^(sea[- ]?(king|beast|monster)|aquatic|sharks?)$/i[bh](e)),C=e=>[bP,"ship-compartment"][aj](e[aY]?.[aC]?.[ak]),E=(e,t,n)=>e[az](([[e,a],[i,r]])=>t>=e&&t<=i&&n>=a&&n<=r)
async function F(game,e){const{columns:t,rows:n}=e.map[a3],a=await game.currentLocation(),i=a&&await a.map({include:["shapes"]}),r=i?.[a3]?.[bt]===t&&i[a3].rows===n,o=e=>r?i.terrain[ac](e)[a6](e=>e.squares||[]).map(B)[ac](Boolean):[]
return{solid:o(e=>bC===e.kind||bj===e[b_]),wet:C(e)?o(e=>bj!==e[b_]&&N[bh](e[ab])):[]}}const L=(e,t)=>[...t,...e[ag].map(e=>B(e[am]))[ac](Boolean)]
async function A(game,e,t){const{columns:n,rows:a}=e.map[a3],{solid:i,wet:r}=t||await F(game,e),o=L(e,i),s=new Set,l=(e,t,i)=>{for(let r=0;r<Math.max(n,a);r++)for(let l=Math.max(1,e-r);l<=Math.min(n,e+r);l++)for(let n=Math.max(1,t-r);n<=Math.min(a,t+r);n++)if(Math.max(Math.abs(l-e),Math.abs(n-t))===r&&!s.has(l+","+n)&&!E(o,l,n)&&i(l,n))return s.add(l+","+n),j(l,n)
return null}
return(e,t)=>{const[n,a]=$(e)
return r[aa]&&l(n,a,(e,n)=>E(r,e,n)===!!t)||l(n,a,()=>!0)||e}}function B(e){const[t,n=t]=String(e||"")[a9](":").map($)
return t&&n?[t,n]:null}async function D(game,e,t,n,a){const i=Ue(e)&&$(t[am])
if(!i||!n)return null
const{columns:r,rows:o}=e.map[a3],{solid:s,wet:l}=await F(game,e),c=L(e,s),f=[],u=[]
for(let e=1;e<=3&&f[aa]<n;e++)for(let t=Math.max(1,i[0]-e);t<=Math.min(r,i[0]+e)&&f[aa]<n;t++)for(let r=Math.max(1,i[1]-e);r<=Math.min(o,i[1]+e)&&f[aa]<n;r++)Math.max(Math.abs(t-i[0]),Math.abs(r-i[1]))!==e||E(c,t,r)||(l[aa]&&E(l,t,r)!==!!a?u:f)[aP](j(t,r))
return a?[...f,...u][aR](0,n):f}async function R(game,e,{name:t,of:n,count:a,room:i,others:r,fallen:l}){const d=await m(game,n),y=t[ap](/ \d+$/,""),b=c(y),k=(e[ag]||[])[ac](e=>g(e[ab])===b),M=e=>!e[ah]&&!e[ao]&&(!e[aC]||e[aC][af]===d[ai])&&(!e.of||S(e.of,d)),v=k[ay](e=>!e.out&&M(e)&&c(e[ab])===c(t))||k[ay](e=>!e.out&&M(e)),x=k[ac](e=>v&&e[aq]===v[aq]&&M(e)&&(c(e[ab])===c(t)||!r[aj](c(e[ab])))),_=x[ac](e=>!e.out)
if(_[aa]||u(t+" has no standing Flunky token of "+n+". Place its token or give the exact name."),_[aa]>=a&&_[b0](e=>e.of&&!e[aC]))return{name:t,arrived:0,standing:_[aa]}
const $=new Set([...k.map(e=>e[ab]),...l][ac](e=>g(e)===b).map(w))
let j=1
const q=()=>{for(;$.has(j);)j++
return y+aX+j++}
let T=_[0]
const P=k[az](e=>c(e[ab])===b&&!x[aj](e))?T[ab]:y,I=T[am]?T:(e[ag]||[])[ay](e=>!e.out&&e[aq]===T[aq]&&e[am]),N=O(d),C=!T[am]&&I?(await D(game,e,I,1,N))?.[0]:null,E=[]
for(const t of _){if(E[aa]>=i)break
const n=c(t[ab])===b
if(t.of&&!t[aC]&&(!n||!(_[aa]>1||_[aa]<a)))continue
const r=n&&(_[aa]>1||_[aa]<a)?q():t[ab],o=Ue(e)&&(/^[A-Z]+\d+/[bO](t[am]||"")?.[0]||t===T&&C)
E[aP]({old:t[ab],arrival:{name:r,of:d,side:t[aq]||ad,...o?{at:o}:t[aV]?{area:t[aV]}:{},...t[ao]?{hidden:t[ao]}:{},...t.what?{what:t.what}:{},...t[aH]&&Object.keys(t[aH])[aa]?{details:t[aH]}:{}}}),t===T&&(T={...t,name:r,square:o||t[am]})}for(let e=0;e<E[aa];e+=10){const t=E[aR](e,e+10)
await p(game,{leave:t.map(e=>e.old)}),await p(game,{arrive:t.map(e=>e.arrival)})}const F=E[aa],L=Math.max(0,Math.min(a-_[aa],i-F)),A=await D(game,e,T[am]?T:I||T,L,N),B=Array[bQ]({length:A?A[aa]:L},(e,t)=>({name:q(),of:d,side:T[aq]||ad,...A?{at:A[t]}:T[aV]?{area:T[aV]}:{}}))
for(let e=0;e<B[aa];e+=10)await p(game,{arrive:B[aR](e,e+10)})
return F+B[aa]&&await async function(game,e){const t=await o(game,$e)
if(!t||t.c)return
const n=await h(game),a=ae(n)[ac](e=>ad===e[aq]),i=new Set(e.map(c))
n[aY]?.[aC]?.[af]===t.at&&await s(game,$e,{...t,f:(t.f||[])[ac](e=>!i.has(c(e[ab]))&&!a[az](t=>f(t,e)))[aS](a)})}(game,E.map(e=>e.old)),{name:P,arrived:F+B[aa],standing:_[aa]+B[aa]}}const V="Send next_call first. Then run Fight with no input: it brings everyone ",W="Leave those Craft lists as left behind: Fight brings the right ones.",z=["Island","Sea","Kingdom","World","Sky Island","Town","City"],J="Fight spot",H=(e,t=e&&(e[bu]??e.width))=>aG==typeof t?t*({ft:.3048,km:1e3,mi:1609.344}[e.unit]||1):0,G=e=>e.$slug+"#"+function(e){const t=Array[bQ]({length:64},(e,t)=>Math.floor(4294967296*Math.abs(Math.sin(t+1)))>>>0),n=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],a=Array[bQ](String(e),e=>255&e.charCodeAt(0)),i=8*a[aa]
for(a[aP](128);a[aa]%64!=56;)a[aP](0)
for(let e=0;e<8;e++)a[aP](e<4?i>>>8*e&255:0)
let r=1732584193,o=4023233417,s=2562383102,l=271733878
for(let e=0;e<a[aa];e+=64){const i=Array[bQ]({length:16},(t,n)=>a[e+4*n]|a[e+4*n+1]<<8|a[e+4*n+2]<<16|a[e+4*n+3]<<24)
let c=r,f=o,u=s,m=l
for(let e=0;e<64;e++){const a=e>>4,r=0===a?e:1===a?(5*e+1)%16:2===a?(3*e+5)%16:7*e%16,o=c+(0===a?f&u|~f&m:1===a?m&f|~m&u:2===a?f^u^m:u^(f|~m))+t[e]+i[r]|0,s=n[4*a+e%4]
c=m,m=u,u=f,f=f+(o<<s|o>>>32-s)|0}r=r+c|0,o=o+f|0,s=s+u|0,l=l+m|0}return[0,8,16,24].map(e=>(r>>>e&255).toString(16).padStart(2,"0"))[ba]("")}(e[ai])[aR](0,8)
function K(e,t,n,a){const i=e[ag],r=i[ay](e=>e[ah]),o=Ue(e)&&e.map[a3][am],s=y(e)
return t[ac](e=>r&&ad!==e[aq]&&i[az](t=>{if(!f(t,e)||t[ah]||b(s,t))return!1
const i=t[a8]?.[r[ab]]
return i>=0?H({value:i,unit:o?o.unit:a})>Math.max(60,2.5*H(o)):n&&t[aV]&&r[aV]&&c(t[aV])!==c(r[aV])})).map(e=>e[ab])}const Z=(e,t)=>"string"==typeof t&&t.trim()&&(c(e[ab])+aX)[aZ](c(t).trim()+aX)
function U(e,t,n){const a={...e.i,...ie(t)}
return a[ar]&&!t[ar]&&a[ar][az](e=>!e.of&&!n[az](t=>f(t,e)||Z(t,e[ab])))&&delete a[ar],a}async function X(e){if(z[aj](e[bD])||e[aw]>300)return!0
let t=null
try{t=await e.map()}catch(e){t=null}if(!t||!t.ownMap)return!1
const n=H(t.size)
return H(t[a3]&&t[a3].squareSize)>2||aG!=typeof e[aw]&&n>300}let Y=null
async function Q(game){if(Y)return Y
let e=[]
try{e=await game.files("Lore").getMany(["Index - Places 1","Index - Places 2"])}catch(t){if(bl===t?.code)throw t
e=[]}return Y=e[a6](e=>[...String(e?.content||"").matchAll(/^- place \| (.+?) \[([^\]]+)\] \| (?:[^|\n]*;)?([^|;\n]+?) \|/gm)]),Y}const ee=async(game,e)=>{for(const t of["Location","Ship Compartment"])try{const n=await game.files(t).get(e)
if(n)return n}catch(e){}return null},te=e=>[e[af],e[ab],e[ak]][ba](bB),ne=e=>{const[t,n,a]=String(e)[a9](bB)
return{referenceId:t,name:n,fileTypeSlug:a}},ae=e=>(e[ag]||[])[ac](e=>!e[ah]).map(e=>({name:e[ab],...e[aC]?{f:te(e[aC])}:e.of?{o:te(e.of)}:{},...e.what&&!e[aC]?{what:e.what}:{},...e[aq]?{side:e[aq]}:{},...!e[aC]&&e[aH]&&Object.keys(e[aH])[aa]?{details:e[aH]}:{},...e[ao]?{hidden:e[ao]}:{},...e.out?{out:e.out}:{}})),ie=e=>Object[aD]([ar,bb,"orders","ambushed",bR][ac](t=>null!=e[t]&&!1!==e[t]).map(t=>[t,e[t]]))
async function re(e){let t=null
try{t=await e.map()}catch(e){t=null}return t&&t.ownMap?t:null}const oe="Battleground"
async function se(game,e,t,n,a){const i=await game.files("Location").get(oe),r=i&&await re(i)
if(!r)return null
const o=(e[ag]||[])[ac](e=>!e.out)[aa],s=n&&n.size?H(n.size):0,l=s&&s<=300?Math.max(20,Math[bG](s)):Math.max(20,Math.min(100,20+6*o)),c=Object[aD]((r.pins||[]).map(e=>[e.id,null]))
return await i[bH]({image:n&&n[bS]?n[bS]:null,size:{width:l,unit:"m"},grid:{squareSize:2,unit:"m",measurement:bI},...Object.keys(c)[aa]?{pins:c}:{}}),await i[a4]({combat_scale_m:l,description:a}),i}let le=!1
const ce={Village:"Village Street",Town:"Town Street",City:"City Street"},fe={Fortress:"Fortress Yard",Ruins:"Ruins"},ue=(e,t,n)=>{const a=c(e)
let i=null,r=-1,o=!1
if(a)for(const[e,s,l]of n)if((aV!==l||t)&&("weak"!==l||!i&&!/\b(stairs?|steps|staircases?|ropeways?|pads?|lifts?|ledges?)\b/[bh](a)))for(const t of a.matchAll(s)){const n=t.index+t[0][aa];("land"===l?!o:!o&&n>r)&&(r=n,i=e,o="land"===l)}return i},me=/\b(interior|inside|rooms?|halls?|cells?|corridors?|chambers?|dungeons?)\b/,de=e=>ce[e[bD]]||(bT===e[bD]&&me[bh](c(e[ab]))?bq:fe[e[bD]])||null
async function pe(game,e,t){const n=e[ag],a=(t.p||[]).map(e=>c(e[ab])),i=n[ac](e=>!e[ah]&&!e[aC]&&!a[aj](c(e[ab]))),r=[],o={}
for(const e of t.p||[]){const t=e.f?ne(e.f):null,a=e.o?ne(e.o):null
if(n[az](n=>f(n,e)||t&&n[aC]&&n[aC][af]===t[af]))continue
const s=t?-1:i[bJ](t=>(t[aq]||null)===(e[aq]||null)&&(!a||t.of&&t.of[af]===a[af]))
if(s>=0){i.splice(s,1)
continue}const{out:l,f:c,o:u,name:m,...d}=e
r[aP](t?{file:t,...d[aq]?{side:d[aq]}:{},...d[ao]?{hidden:d[ao]}:{}}:{name:m,...a?{of:a}:{},...d}),l&&(o[m]={out:l})}for(let e=0;e<r[aa]&&e<30;e+=10)await p(game,{arrive:r[aR](e,e+10)})
return Object.keys(o)[aa]&&await p(game,{people:o}),r[aa]}async function he(game,e,t,n){if(!t||an!==e[aq]||e.out||e[ah])return!1
const a=a7===t[ak]
return!(!a&&a$!==t[ak])&&(void 0===n&&(n=await game.files(a?"NPC":bK).get(t)),a?!n?.[aJ]:n?.noncombatant)}async function ge(game,e){const t=y(e),n=function(e,t=y(e)){const n=[],a=new Map
for(const i of e[ag]||[]){const e=ve(i,t)
if(!(i.out||i[ao]&&a_!==i[ao].how||an!==e&&ad!==e))if(i.of&&!i[aC]){const t=e+bB+(i.of[af]||i.of[ab])+bB+i[ab][a5]()[ap](i[aH]?.leader?"":/ \d+$/,""),r=a.get(t)
if(r){r[aA]++
continue}const o={name:i[ab],of:i.of[ab],count:1,side:e}
a.set(t,o),n[aP](o)}else n[aP]({name:i[ab],side:e})}for(const e of n)e[aA]>1||delete e[aA]
return n}(e,t),a=new Map(e[ag].map(e=>[e[ab],e])),i=n.map(e=>a.get(e[ab]))[ac](e=>e[aC]&&an===e[aq]&&!e[ah]&&!b(t,e)),r=new Set
for(const e of[bK,"NPC"]){const t=i[ac](t=>t[aC][ak]===c(e))
if(!t[aa])continue
const n=await game.files(e).getMany(t.map(e=>e[aC]))
for(const[e,a]of t[aE]())await he(game,a,a[aC],n[e])&&r.add(a[ab])}return n[ac](e=>!r.has(e[ab]))}const we=e=>"update("+JSON[aI]({edits:[{id:"current-state",op:"set",field:aY,value:e}]})+")"
async function ye(game,e,t){const n=e=>e.map&&!e.map[a3]&&!e.map[br],a=t[ax]!==oe&&n(e)&&await re(t)
return a&&(a[a3]||await Ee(game))&&n(await De(game))?(ye.on=a[bS],!0):ye.on=null}const be="Nothing was started: nobody in the scene is a foe. If someone attacks, set their side to enemy with update(), then run Fight. If not, play the scene."
async function ke(game){const e=game.currentTurn||0
return await i(game,"No foe")===e&&u(be),await r(game,"No foe",e),{next_call:be}}async function Me(game,e,{named:t=[],...n}){const a=!n[ar]&&!n[bb]&&!(e[ag]||[])[az](e=>!(e.out||e[ao]&&a_!==e[ao].how||ad!==e[aq]))
await Te(game)
const i=await Ce(game,e,!1,n)
if(i.next_call||i.done)return i
const l=await o(game,J),u=await(async game=>{const e=await o(game,"Fight spot")
return e&&(game.currentTurn||0)-(e.n||0)<=2?e:null})(game),m=e[aY]&&e[aY][aC]?await game.currentLocation():null,d=m&&"Sea"!==m[bD]?null:await async function(game){const e=await o(game,"Sail voyage"),t=e?.[bP]&&await game.files("Ship").get(e[bP])
if(!t)return null
const n=await re(t)
return{ship:t,map:n,deck:Boolean(n)&&!await X(t)}}(game),g=d&&d.deck?d[bP]:null,w=u&&m&&m[ai]!==u[bQ]&&(m[ai]===u.to||u.n===(game.currentTurn||0)),y=d||m&&function(e,t){const n=Ue(e)?e.map[a3]:null,a=n?H(n[am]):0,i=aG==typeof t[aw]?t[aw]:a*(n?n[bt]:0)||null
return z[aj](t[bD])||a>2||i>300}(e,m),b=m&&!Ue(e)&&(await re(m))?.size?.unit
if(!(y||m&&await ye(game,e,m)&&!w)){if(l&&await s(game,J,null),u&&m&&m[ai]===u[bQ])return{input:U(u,n,e[ag])}
if(!w)return a?ke(game):{}
e=await async function(game,e,t,n){const a=await o(game,je)
if(!a||a.at!==t.to||t[ab]!==oe)return e
const i=k(e),r=[][aS](n[ar]||[],t.i?.[ar]||[]),l=(e[ag]||[])[ac](e=>!e[ah]&&(!e[aC]||ad===e[aq])&&!i.has(c(e[ab]))&&a.p[az](t=>c(t)===c(e[ab]))&&((e=>(t.p||[])[az](t=>f(t,e)))(e)||!r[az](t=>f(t,e)))).map(e=>e[ab])
return l[aa]&&await p(game,{leave:l}),await s(game,je,null),l[aa]?await h(game):e}(game,e,u,n)
const i=n[ar]||u.i?.[ar],d=k(e),g=e=>i?.[az](t=>f(t,e)||c(t[ab])===c(e[ab][ap](/ \d+$/,""))),y=u.bk&&u[ab]===oe&&i?.[aa]&&e[ag][az](e=>e[ah]&&g(e))&&(!u.p[az](e=>ad===e[aq]&&!e.out)||u.p[az](e=>ad===e[aq]&&!e.out&&g(e))),b=[...t,...(n.orders||u.i?.orders||[])[a6](e=>[e[ab],String(e[bv])[ap](/^\w+[\s:]*/,"")])],M=e=>u.far?.[aj](e[ab])&&!b[az](t=>Z(e,t)),S=[],v=[]
for(const e of u.p||[])(u.bk&&e.out||u.bk&&!d.has(c(e[ab]))&&!g(e)&&(M(e)||y||await he(game,e,e.f&&ne(e.f)))?v:S)[aP](e)
await pe(game,e,{...u,p:S})
const x=await Te(game),_=S.map(e=>String(e.f||"")[a9](bB)[0]),$=(e,t)=>t.at===u[bQ]&&_[aj](e)
Object[aE](x)[az](([e,t])=>$(e,t))&&await r(game,a0,Object[aD](Object[aE](x).map(([e,t])=>[e,$(e,t)?{...t,at:u.to}:t]))),u[ab]===oe&&await Se(game,u.sq,u.g,u.m,!0)
const j=await h(game),q=U(u,n,j[ag])
return u[ab]===oe&&!u.g&&j[ag][b0](e=>u.sq?.[e[ab]])&&new Set(j[ag].map(e=>u.sq[e[ab]])).size===j[ag][aa]&&(q[bR]=!0),u.bk&&await s(game,$e,{back:u.bk,id:u.b,name:u.bn,at:u.to,sq:u.sq,m:u.m,n:game.currentTurn||0,f:ae(j)[ac](e=>ad===e[aq]),...v[aa]?{d:v}:{}}),{input:q,moved:u.to,left:v[ac](e=>M(e)&&an===e[aq]).map(e=>e[ab])[ba](a1),...i?.[aa]&&{listed:!0}}}const M=m?m[ai]:"sea"
if((!u||u[bQ]!==M)&&a)return ke(game)
let S=u&&u[bQ]===M?{name:u[ab],id:u.id,to:u.to,g:u.g}:null
if(!S){le=!1,Y=null
const t=g||await async function(game,e,t,n){if(!t)return n?se(game,e,n[bP],n.map,bw+n[bP][ax]+", where a fight broke out at sea."):null
if("Sea"===t[bD])return se(game,e,0,n?n.map:null,(n?bw+n[bP][ax]:"Open water")+bx+t[ax]+aW)
const a=e[ag][ay](e=>e[ah]&&e[aV])||e[ag][ay](e=>e[ah])||e[ag][ay](e=>e[aV]),i=c([e.purpose,a&&a[aV]][ac](Boolean)[ba](aX))
let r=t
const o=(await async function(game,e){return(await Q(game))[ac](t=>t[3]===e.$slug&&t[2]!==e.$slug).map(e=>({name:e[1],slug:e[2]}))}(game,t))[ac](e=>i[aj](c(e[ab]))||i[aj]((e=>c(e[ab][aj](": ")?e[ab][a9](": ")[aR](1)[ba](": "):e[ab]))(e))).sort((e,t)=>t[ab][aa]-e[ab][aa])[0],s=o?await ee(game,o.slug):null
if(a?.[aV]&&!s){let e=[]
try{e=(await t.map()||{}).areas||[]}catch(t){e=[]}const n=e[ay](e=>e?.[aC]&&c(e[ab])===c(a[aV])),i=n&&await ee(game,n[aC])
if(i&&!await X(i)&&await re(i))return await Ee(game,i),i}if(s)if(await X(s))r=s
else if(await re(s))return await Ee(game,s),s
const l=a&&a[aV]?String(a[aV]).trim()[aR](0,40):"",f=l&&c(l)!==c(r[ax])?l+" in "+r[ax]:r[ax],u=r===t&&[bU,bE][aj](t[bD])?await async function(game,e){const t=(await Q(game))[ay](t=>t[2]===e.$slug)
return t&&t[3]!==e.$slug?ee(game,t[3]):null}(game,t):null,m=r!==t?t:u,d=r===t&&ye.on?null:await async function(game,e,t){const n=await game.files("Lore").get("Script Data - Battle Ground Words"),a=((e,t,n)=>{const[a,i]=t
return(t[az](t=>t&&c(t[ab])===c(String(e||"").trim()))?null:ue(e,!0,n))||de(a)||(i&&ce[i[bD]]&&[bU,bE][aj](a[bD])?ue(a[ab],!1,n):null)||(i?bT===i[bD]&&me[bh](c(a[ab]))?bq:de(i):null)})(e,t,JSON.parse(n?.content||"[]").map(([e,t,n])=>[e,new RegExp(t,"g"),n]))
if(!a)return null
let i=null
try{i=await game.files("Lore").get("Script Data - Battle Ground - "+a)}catch(e){if(bl===e?.code)throw e
i=null}const r=i?.[bS]&&("string"==typeof i[bS]?i[bS]:i[bS].url)
return r?{image:{url:r},size:{width:60,unit:"m"},words:a+" ground"}:null}(game,l,m?[{name:r[ax],type:r[bD]},{name:m[ax],type:m[bD]}]:[{name:t[ax],type:t[bD]}])
let p=d
if(!p)try{p=r===t?await t.map():await re(r)||await t.map()}catch(e){p=null}return le=r===t&&!d,se(game,e,0,p,(d?d.words:"Open ground")+" at "+f+aW)}(game,e,m,d)
if(!t)return l&&await s(game,J,null),{}
S={name:t[ax],id:G(t),to:t[ai],g:le&&Ue(e)?[e.map[a3][bt],e.map[a3].rows]:null}}const v=Ue(e)?e.map[a3]:null,x=v?Object[aD]((e[ag]||[])[ac](e=>e[am]).map(e=>[e[ab],/^[A-Z]+\d+/[bO](e[am])?.[0]])[ac](e=>e[1])):{},_=ae(e)
return await s(game,J,{from:M,to:S.to,name:S[ab],id:S.id,n:game.currentTurn||0,p:_,far:[...u&&u[bQ]===M&&u.far||[],...K(e,_,y,b)],i:{...u?.[bQ]===M?u.i:{},...ie(n)},sq:x,m:v?H(v[am]):0,g:S.g,...!m&&!d||g?{}:{b:G(m||d[bP]),bn:(m||d[bP])[ax],bk:(m||d[bP])[ai]}}),{next_call:we(S.id),again:V+"who fights and starts the fight. "+W+aX+S[ab]+" is the fight's close-up map. Stay there until it ends."}}async function Se(game,e,t,n,a){const i=await h(game)
if(!Ue(i)||!e)return
const{columns:r,rows:o}=i.map[a3],s=i[ag]||[],l=s[ay](e=>e[ah]),c=l&&$(e[l[ab]]),f=(e,t)=>Math.max(1,Math.min(t?o:r,Math[bG](e))),u=a?c&&t?[f(.5+(c[0]-.5)*r/t[0],0),f(.5+(c[1]-.5)*o/t[1],1)]:[Math.ceil(r/2),Math.ceil(o/2)]:c,m=a?(n||2)/(H(i.map[a3][am])||2):1,d={},g=a?s[ac](t=>ad===t[aq]&&!$(e[t[ab]])).map(e=>e[ab]):[],w=s[ac](t=>!g[aj](t[ab])&&($(e[t[ab]])||u)).sort((e,t)=>t[ah]-e[ah]),y=await A(game,{...i,people:s[ac](e=>!w[aj](e))})
for(const n of w){const i=$(e[n[ab]])
if(!a&&i){d[n[ab]]={to:y(j(...i))}
continue}const s=i&&c?[i[0]-c[0],i[1]-c[1]]:[0,0],l=Math.max(Math.abs(s[0]),Math.abs(s[1])),p=l?Math.max(1,(l-1)*m)/l:0
if(a&&!t&&l>1){const t=w[ay](t=>{const a=d[t[ab]]&&t[aq]===n[aq]&&$(e[t[ab]])
return a&&1===Math.max(Math.abs(i[0]-a[0]),Math.abs(i[1]-a[1]))})
if(t){const a=$(e[t[ab]]),r=$(d[t[ab]].to)
d[n[ab]]={to:y(j(...r.map((e,t)=>f(e+i[t]-a[t],t))))}
continue}}const h=[s[0]*p,s[1]*p]
let g=1
for(const e of[0,1]){const t=h[e]>0?(e?o:r)-u[e]:u[e]-1
Math.abs(h[e])>t&&(g=Math.min(g,t/Math.abs(h[e])))}d[n[ab]]={to:y(j(f(u[0]+h[0]*g,0),f(u[1]+h[1]*g,1)))}}try{w[aa]&&await p(game,{people:d})}catch(e){if(aF!==e.code)throw e}g[aa]&&await I(game,await h(game),g)}const ve=(e,t)=>e[ah]?an:e[aq]||(!e[ao]&&b(t,e)?an:null)
async function xe(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[aY]?.[aC]?.[af]&&(await i(game,bm)||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}function _e(e,t,n,a){const i=e[ag][ay](e=>e[ah])
!i?.out||n[az](e=>an===e[aq])||a[az](n=>{const a=Ke(e,n[ab])
return a?!a.out&&an===ve(a,t):an===n[aq]||b(t,n)})||u("Nothing was started: nobody of the crew is standing. "+i[ab]+" is out ("+i.out+"). Awake in the story: set "+i[ab]+"'s out to null with update(), then run Fight. Else play the scene.")}const $e="Fight return",je="Battleground left",qe=async(game,e,t)=>{t?.[aa]&&await s(game,je,{at:e.at,p:t.map(e=>e[ab]||e)})}
async function Te(game){const e=await i(game,a0)||{},t=game.currentTurn||0,n=Object[aD](Object[aE](e)[ac](([,e])=>t-(e.n||0)<=20))
return Object.keys(n)[aa]!==Object.keys(e)[aa]&&await r(game,a0,Object.keys(n)[aa]?n:null),n}const Pe=(e,t)=>n=>{const a=c(n),i=e=>c(e[ab])[aZ](a+aX)
return e[ay](e=>c(e[ab])===a)||t&&e[ay](e=>!e.out&&i(e))||e[ay](i)}
async function Ie(game,e,{hp:t,...n}){const a=e[ag],i=Pe(a,!0),r=i(n[aK]),o=Boolean(r?.[ah]),s=e=>({text:"The declared attack is not made: "+e+". "+(o?n[aK]+" chooses anew.":"")})
if(!r||r.out)return s(n[aK]+bV+(r?.out||"not here"))
const l=e=>ad===r[aq]?e[ah]||an===e[aq]:ad===e[aq],f=e=>!e[ao]||a_===e[ao].how,u=(e,t)=>e?e.out?e[ab]+bV+e.out:f(e)?l(e)?null:e[ab]+" is no foe now":e[ab]+" is out of sight":t+" is not here",m=[n[aB],...n[aQ]||[]][ac](Boolean),d=m[aa]?m:a[ac](e=>!e.out&&f(e)&&l(e)).map(e=>e[ab])
if(!m[aa]&&1!==d[aa])return s(d[aa]?"it names no target and "+d[aa]+" foes stand":"no foe stands")
const p=e=>e.map(e=>({p:i(e),why:u(i(e),e)})),h=p(d),g=p(n.leaps||[]),w=h[ac](e=>!e.why).map(e=>e.p[ab]),y=h[aS](g)[ac](e=>e.why).map(e=>e.why)
if(!w[aa])return s(y[ba](a1))
if(o){let a,i=await game.playerCharacter()
try{a=((e,t,n,a=Fe(t).trim(),i=e=>Fe(e[ab])[ap](/\s*\(.*\)$/,""))=>{for(const r of[e[ac](n),e])for(const e of[e=>Fe(e.key)===a||Fe(e[ab])===a,e=>i(e)===a,e=>i(e)[a9](": ").pop()===a,e=>(aX+Fe(e[ab])+"| "+i(e)+bB)[aj](aX+a+bB)]){const n=a?r[ac](e)[ac]((e,t,n)=>n[bJ](t=>Fe(t[ab])===Fe(e[ab]))===t):[]
if(n[1])throw new Error('"'+t+'" fits '+n.map(e=>e[ab])[ba](" and ")+". Nothing was used. Send one of these names.")
if(n[0])return n[0]}})(i.technique_view||[],n[bi],e=>/damage|weaken/[bh](e.core))}catch(e){return s(e.message[ap](/\. Nothing was used\..*/,""))}a&&(n[bi]=a[ab])
const o=((We(e)?.[aL][ay](e=>bW===e[a2])||{})[aE]||[])[ay](e=>e.ref&&c(e.ref[ab])===c(r[ab])),l=o&&o[aL][ay](e=>"Attack"===e[a2])
if(l&&!l[bu])return s("their Attack action is spent")
if(a&&(a[bL]||0)>(i[bL]||0))return s(a[ab]+" needs "+a[bL]+" Stamina and "+(i[bL]||0)+" is left")
if(t>0&&t-i.hp>=t/2)return{ask:!0,note:"You had "+t+" Health when you declared "+n[bi]+bx+w[ba](a1)+", now "+i.hp+". Press it below, or choose again.",text:r[ab]+" had "+t+" Health when they declared the attack, now "+i.hp+". Not made yet: their card asks again."}}const{defender:b,targets:k,leaps:M,...S}=n,v=g[ac](e=>!e.why).map(e=>e.p[ab])
return{go:!0,a:{...S,attacker:r[ab],defender:w[0],...w[aa]>1?{targets:w[aR](1)}:{},...v[aa]?{leaps:v}:{}},text:y[aa]?"Left out of the declared attack: "+y[ba](a1)+bX:null}}const Ne=/\b(?:not?|never|cannot|\w+n t|if|when|once|unless|until|next|last|later|after|before|instead|still|already|twice|(?:w|c|sh)ould|might|maybe|let|kidding|wait|surrender|valor|boost|spend|as (?:soon|he|she|they|it)|(?:tell|ask|order|signal|yell|shout|plan|want|pretend|threat\w*|about|ready|going)\b.* to)\b|(?:\b(?:fir|us|shoot|launch|throw|hit|strik|attack)(?:e|ing)?\b.*){2}/
async function Oe(game,e,t){const n=(await game.messages()).at(-1),a="player"===n?.role&&n[a$]===t&&n.turn>=game.currentTurn-1?c(n.text)[ap](/["“][^"”]*["”]/g,bX):"?",i=e=>e[ap](/[^\p{L}\p{M}\p{N}]+/gu,aX).trim(),r=e=>i(c(e)[ap](/ *\(.*\)$/,"")),o=[],s=e[ag]
let l,f,u,m,d=a[aj]("?")
if(!d){const n=e=>/^i (?:just )?(?:grin|smile|smirk|laugh|yell|shout|scream|roar|growl|glare|stare|scowl|nod)(?: (?!and\b)[\p{L}\d.'’-]+){0,5}[:,]?$/u[bh](e.trim())
for(const e of a[ap](/\b(mr|ms)\./g,"$1")[a9](/[.!;:\n]+/)){const t=i(e[ap](/,/g," and ")),a=/^(.*?) ?\b(?:(?:and|then) )*(?:(?:i|that) )?end(?:s|ing)? (?:my |the )?turn$/[bO](t),l=a?a[1]:t
a&&(f=!0)
const c=/^(?:(?:and|then|now) )*i (?:then )?(.*(?:i|and|then) )?(?:fire|use|shoot|launch|throw|hit|strike|attack) (?:at )?(?:(?:an?|my|the|another|one more) )?(.+?) (at|on|against|with) (?:(?:an?|my|the) )?(.+?)(?: (?:and|then|before|as|while|to) (?:the )?(.+))?$/[bO](l)
c?(o[aP]("with"===c[3]?[c[4],c[2]]:[c[2],c[4]]),(c[1]||c[5])&&(d=!0),s[az](e=>RegExp("\\b(?:"+r(e[ab])[ap](/ /g,bB)+")\\b")[bh](c[5]))&&(m=!0)):!l||/^(ok|okay|done|that s (it|all|enough))$/[bh](l)||t===l&&n(e)||(d=!0)}if(1===o[aa]){const[[n,c]]=o,f=e=>r(g(e[ab]))[a9](aX).pop(),p=((await game.playerCharacter()).technique_view||[])[ac](e=>/damage|weaken/[bh](e.core)),h=e=>[r(e[ab]),s[az](t=>t!==e&&f(t)===f(e))?r(e[ab]):f(e)],w=e=>(aX+i(a)+aX)[a9](aX+e+aX)[aa]-1
let y=s[ac](e=>!e[ah]&&h(e)[az](w))
y[0]||d||(y=s[ac](e=>ad===e[aq]&&!e.out))
const b=/^(him|her|them|it)$/[bh](c)?!y[1]&&y[0]:s[ay](e=>h(e)[aj](c)),k=b&&p[ay](e=>r(e[ab][ap](/.*: /,""))===n),M=k&&await Ie(game,e,{attacker:t,technique:k[ab],defender:b[ab]})
m||=Ne[bh]([n,c][bF]((e,t)=>e[ap](t,""),i(a))),M?.go&&!m?l=M.a:u=M&&(M.go?"If they attack now, send attack: "+JSON[aI](M.a)+". Else":M.text+" Now")}f=!(!f||d||!l&&(o[aa]||Ne[bh](i(a))))}const p=" run playerTurn, then answer them in 1 to 3 sentences of story text"
return{a:l,end:f,text:l||f?t+"'s message says: "+[l&&l[bi]+bx+l[aB],f&&"end the turn"][ac](Boolean)[ba](", then ")+". Run Fight again with no input to play it. If not,"+p+" and wait.":t+"'s turn is still open. "+(u||"Send the attack, boost, join or end_turn they declare in Fight's input. Else")+p+" (Escape and Negotiate are on the card) and wait."}}async function Ce(game,e,t,n){const a=t&&await xe(game,e)
if(a&&!0!==a){const t=e[ag][ay](e=>!e[ah]&&ad===e[aq]&&e[aC]?.[af]===a)
t&&await p(game,{people:{[t[ab]]:{side:"neutral"}}}),await r(game,bm,!0)}const l=await o(game,$e),u=e[aY]?.[aC]?.[af],m=game.currentTurn||0
if(!l)return{}
const d=u===l.at,h=(e,t)=>(e||[])[az](e=>f(e,t))
if(t){if(!d)return await qe(game,l,l.f),await s(game,$e,null),{}
const t=ae(e),n=(e[ag]||[])[ay](e=>e[ah]),a=l.lost||n?.out&&!t[az](e=>an===e[aq]&&!e.out)&&t[az](e=>ad===e[aq]&&!e.out),r=await i(game,av)||{},o=t[ac](e=>a||ad!==e[aq]||e.out),c=(l.f||[])[ac](e=>!h(t,e)).map(e=>({...e,out:e.out||bY}))
await s(game,$e,{...l,f:null,lost:a,p:o[aS](c,(l.d||[])[ac](e=>!h(o,e)&&!h(c,e))),s:t[ac](e=>!h(o,e)).map(e=>e[ab]),l:t.map(e=>e[ab]),w:t[ac](e=>!h(o,e)&&(e.f||r[e[ab]])).map(e=>e[ab]),n:m,c:1})}else{if(!l.c)return!d&&m-(l.n||0)>2&&(await qe(game,l,l.f),await s(game,$e,null)),{}
if(d&&(n[ar]||n[bb]||(e[ag]||[])[az](e=>!(ad!==e[aq]||e.out||e[ao]||h(l.p,e)||(l.s||[])[az](t=>c(t)===c(e[ab]))))))return await s(game,$e,{...l,lost:!1,c:0,p:null,s:null,f:ae(e)[ac](e=>ad===e[aq])}),{}}if(d)return{next_call:we(l.id),again:V+"from the fight back to where they stood in "+l[ab]+". "+W}
if(await qe(game,l,l.l),await s(game,$e,null),u!==l.back||m-l.n>2)return{}
await pe(game,e,l),await Se(game,l.sq,null,l.m,!1)
const g=l.p[az](e=>e.out&&ad===e[aq]),w=l.lost,y=(l.s||[])[aa]
return{done:"Everyone from the fight is back in "+l[ab]+" where they stood before it."+(g?" The beaten lie there.":"")+(w?" The foes who won stand over the downed party.":"")+(y?" Foes still standing stayed behind: "+l.s[aR](0,6)[ba](a1)+bX:"")+((l.w||[])[aa]?" Still in the story: "+l.w[aR](0,4)[ba](a1)+". Bring them in by their file when met.":"")}}async function Ee(game,e){try{if(e||=await game.currentLocation(),!e||"function"!=typeof e[bH])return null
const t=await e.map()
if(!t||!t.ownMap||t[a3])return null
const n={m:1,ft:.3048,km:1e3}[t.size&&t.size.unit],a=aG==typeof e[aw]&&e[aw]>0?e[aw]:0,i=Math.min(300,Math.max(10,2*Math[bG]((a||n&&t.size.width*n||60)/2)))
return await e[bH]({size:{width:i,unit:"m"},grid:{squareSize:2,unit:"m",measurement:bI}}),e[ax]+" now has a 2 m square grid, "+i+" m across."}catch(e){return null}}const Fe=c,Le=e=>{const t=/^([A-Z]+)(\d+)/[bO](e&&e[am]||"")
return t?[t[1][a9]("")[bF]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let Ae=0
const Be=e=>/^f/i[bh](e)?6.56:/^km/i[bh](e)?.002:2
async function De(game){const e=JSON.parse(JSON[aI](await game.currentState.get())),t=e.map&&e.map[a3]&&e.map[a3][am]
return Ae=t&&t[bu]?Be(t.unit):0,e}function Re(e,t,n){if(Ae)return e/Ae
const a=Le(t),i=Le(n),r=a&&i?Math.hypot(a[0]-i[0],a[1]-i[1]):0,o=r>=2?e/r:1.5
return o>=3.3?e/6.56:o<.2?500*e:e/2}const Ve="Valor combat",We=e=>(e&&e[bc]||[])[ay](e=>e[ab]===Ve),ze=e=>{const t=e&&e[aH]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bO](n??"")
return aG==typeof n?n:a?+a[1]:null},Je=e=>e[aY]?.[aC]?.[af]||e[aY]?.[ab]||JSON[aI](e.travel||null)
async function He(game,e,t){const n=await i(game,"Cleared Flunkies")
return n?.[aY]===Je(e)&&n.fight===(e=>e?.[aL][ay](e=>bZ===e[a2])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const Ge=e=>"No Character or Monster file called "+e+(/^marine$/i[bh](e)?'. Set fighters[].of to "Marine Sentry", keeping names and count. Retry.':'. Run Fight again with fighters: [{name: "'+e+'", of: "<the Character or Monster file it is one of>"}]. Generic troops include Bandit and Town Guard.'),Ke=(e,t)=>{const n=Fe(t),a=e[ag]||[]
return a[ay](e=>Fe(e[ab])===n)||a[ay](e=>Fe(e[ab])[aZ](n+aX)&&/^\d+$/[bh](e[ab][aR](n[aa]+1)))||a[ay](e=>Fe(e[ab])[aZ](n+aX))}
async function Ze(game,e,t){const n=Ke(e,t)
if(!n||!n[aC]||a7!==n[aC][ak])return null
let a
try{const e=await game.files("NPC").get(n[aC])
a=e?.[aJ]&&await game.files("Monster").get(e[aJ])}catch(e){}return(a||await game.files("Monster").get(n[ab]))?.[ax]||bM}const Ue=e=>Boolean(e.map?.[a3]&&!e.map[br])
async function Xe(game,e,t,n,a,i,r){if(!Ue(e))return!1
const o=y(e),s=r||(b(o,{name:t},n[ax])?an:ad),l=(e[ag]||[])[ay](e=>!e.out&&e[am]&&(e[ah]?an:e[aq])===s)
return await game.currentState.update({arrive:[{...a||i>1&&al===n[au]&&aJ===n[bd]?{name:t,of:n}:{file:n},side:s,...l?{at:{beside:l[ab]}}:{}}]}),!0}function Ye(e,t){const n=Math.ceil((50+5*e.attributes.strength+10*e.attributes.guts+10*e[bf]+(e.stat_mods?.max_health||0))/2)
return{leader:n,hp:t??n}}function Qe(e,t,n,a){if(aT===t[aN]||aT===t.vital_status)throw new Error(a[ab]+aU)
if(a.of||aG!=typeof t.hp||t.hp>0)return!0
if(n?.[ah]||b(y(e),a,t[ax]))throw new Error(t[ax]+" is down ("+t.hp+"/"+t[bz]+" Health). Tell the player they need rest first.")
return!1}const{SHOVES:et,LAND:tt,colName:nt}=(()=>{const e=e=>!/ moved/[bh](e.note)&&/(?:^| )(rp|ram|rush)(\d+)(<?)(?= |>|$)/[bO](e.note)
async function n(game,e){const t=e.map
if(!t?.[a3]||t[br])return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.[a3])return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}const i=new WeakMap,r=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])),o=(e,t,n)=>{const a=[t[0]-.5,t[1]-.5],i=[n[0]-.5,n[1]-.5]
return e.walls[az](e=>(e.points||[e[bQ],e.to]).map(e=>[e.col,e.row])[az]((e,t,n)=>t&&r(a,i,n[t-1])*r(a,i,e)<=0&&r(n[t-1],e,a)*r(n[t-1],e,i)<=0))},s=e=>{const t=e.map&&e.map[a3]&&e.map[a3][am]
return t&&t[bu]?t[bu]/Be(t.unit):function(e){for(const t of e[ag])for(const n of e[ag]){const e=t!==n&&t[a8]?t[a8][n[ab]]:null,a=Le(t),i=Le(n),r=a&&i?Math.hypot(a[0]-i[0],a[1]-i[1]):0
if(aG==typeof e&&r>=2)return Re(e,t,n)/r}return null}(e)},l=e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t},c=e=>l(e[0])+e[1],f=e=>({col:e[0]-1,row:e[1]-1}),u=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),m=(e,t,n,a)=>{const r=t[ag][ay](e=>e!==n&&e[am]&&String(Le(e))===String(a))
return a[0]<1||a[1]<1||a[0]>(e[a3][bt]||999)||a[1]>(e[a3].rows||999)?"the map's edge":((e,t)=>((e,t)=>(e.terrain[ay](e=>(e=>bC===e.kind||bj===e[b_])(e)&&(e=>{let t=i.get(e)
if(!t){i.set(e,t=new Set)
for(const n of e.squares||[]){const[e,a=e]=n[a9](":").map(e=>Le({square:e}))
for(let n=e[0];n<=a[0];n++)for(let i=e[1];i<=a[1];i++)t.add(n+","+i)}}return t})(e).has(t[0]+","+t[1]))||{})[ab])(e,t))(e,a)||(r?r[ab]+" stands on "+c(a):"")},d=(e,t)=>{const[n,a=n]=String(e?.[am]||"")[a9]("–").map(e=>Le({square:e})),i=[]
for(let e=0;e<=(n?a[0]-n[0]:0);e++)for(let r=0;r<=(n?a[1]-n[1]:0);r++)i[aP]([t[0]+e,t[1]+r])
return i},p=(e,t,n,a)=>d(n,a).map(a=>m(e,t,n,a))[ay](Boolean)||"",h=(e,t)=>({...e,people:e[ag][a6](e=>e!==t&&Le(e)?d(e,Le(e)).map(t=>({...e,square:c(t)})):[e])})
function g(e,t,n,a,i){const r=[t]
let s=null
for(let l=1;l<=a&&!s;l++){const a=t.map((e,t)=>Math[bG](e+n[t]*l)),c=r[r[aa]-1]
String(a)!==String(c)&&(s=o(e,c,a)?"a wall":i(a),s||r[aP](a))}return{cs:r,hit:s}}async function w(game,n,i){const r=We(n),o=r?.[aL][ay](e=>"Moves used"===e[a2]),l=s(n),m=[],d={}
if(!i||!o)return m
const w=o[b1][aa]>=16&&await async function(game,e){const n=(e=>e?.[ay](e=>bZ===e[a2])?.text||"legacy")(e),a=(await t(game))?.fight?.moves
return{id:n,rows:a?.id===n?a.rows:[]}}(game,r[aL]),y=e=>n[ag][ay](t=>t[ab]===e),b=t=>{const a=e(t),r=/^R\d+ (.+?)(?: \+\d+)? → (.+?): /[bO](t.text)
if(!a||!r)return t
const o=y(r[1]),s=y(r[2]),w=Le(o),b=Le(s)
if(w&&b&&!s.out){const e=h(n,s),{cs:t,hit:r}=g(i,b,[0,1].map(e=>(b[e]-w[e])/u(w,b)*(a[3]?-1:1)),Math[bG](a[2]/l),t=>p(i,e,s,t)[ap](/ stands on .*/,"")),y=t[t[aa]-1],k=t[aa]-1
k&&(d[s[ab]]={to:f(y)}),k&&"ram"===a[1]&&!o.out&&(d[o[ab]]={to:f(t[k-1])}),m[aP](s[ab]+bV+(a[3]?"pulled":"pushed")+aX+k+" square(s)"+(k?" to "+c(y):"")+(r&&!a[3]?", into "+r+" (slamming damage: the GM's call)":"")+bX)}return{...t,note:t.note+" moved"}}
w&&w.rows[az](e)&&await a(game,"fight","moves",{...w,rows:w.rows.map(b)})
const k=o[b1].map(b),M=r[aL][ay](e=>"Last player end"===e[a2]),S=(M?.text||"")[a9](bB),v=d[S[1]]?.to,{name:x,..._}=r,$={trackers:{[Ve]:{..._,fields:r[aL].map(e=>e===o?{...o,items:k}:e===M&&v?{...e,text:S[0]+bB+S[1]+bB+c([v.col+1,v.row+1])}:e)}}}
try{await game.currentState.update({...$,people:d})}catch(e){if(aF!==e?.code)throw e
return await game.currentState.update($),["A shove was blocked ("+e.message+"): nobody moved."]}return m}return{colName:l,SHOVES:async(game,e)=>({said:await w(game,e,await n(game,e))}),LAND:async(game,e,{who:t,at:a,k:i})=>{const r=s(e)<=1&&await n(game,e),[o,l]=[t,a].map(t=>e[ag][ay](e=>e[ab]===t&&Le(e))),f=r&&o&&l&&function(e,t,n,a,i){const r=Le(n),o=d(a,Le(a)),l=[0,1].map(e=>(o[0][e]+o[o[aa]-1][e])/2),c=u(r,l),f=h(t,n),{cs:w}=g(e,r,[0,1].map(e=>(l[e]-r[e])/c),i/s(t),t=>m(e,{people:[]},n,t)),y=w[bJ]((t,a)=>a&&u(r,t)>c&&!p(e,f,n,t))
return y>0?{to:w[y],n:y}:null}(r,e,o,l,i)
return f?{square:c(f.to),n:f.n}:r&&o&&l?{none:1}:{}}}})()
async function at(game,e,t,n,a){const i=await game.playerCharacter()
if(!i)throw new Error("Join the game to spend Valor.")
if(aT===i[aN])throw new Error("The dead cannot spend Valor.")
if(r=i,o=e.id,Boolean(o)&&((r&&r.scene_state||{}).card_marks||[])[aj]("roll:"+o))throw new Error("This roll can't be changed any more.")
var r,o
const s=i.scene_state||{},l=e.target||{},c="attack"===e[aq],f=c&&l[aC]?await game.files("Character").get(l[aC]):null
if(aT===f?.[aN])throw new Error(l[ab]+" is dead. No Valor spent.")
const u={scene_state:{...s,card_marks:(s.card_marks||[])[aS](e.id?["roll:"+e.id]:[],!c||f||a?[]:["hit:"+e[bg]+":"+(l[al]?1:0)+":"+(l.max||0)+":"+(l.person||l[ab])])}}
if("teamwork"===t){if(!(e.crew||[])[aj](n))throw new Error(n+" can't help with this roll.")
const t=await game.files("Character").get(n)
if(!t||(t[b2]||0)<3)throw new Error(n+" no longer has 3 Valor.")
return await t[a4]({valor:t[b2]-3}),await i[a4](u),"Teamwork from "+n+": hit. "+await it(game,e,f,a)}if((i[b2]||0)<3)throw new Error("Determination costs 3 Valor; you have "+(i[b2]||0)+bX)
return c?(await i[a4]({valor:i[b2]-3,...u}),"Determination: hit. "+await it(game,e,f,a)):(await i[a4]({valor:i[b2]-3,hp:Math.min(i[bz]||0,(i.hp||0)+e.refund),...u}),"Determination: the hit misses, "+e.refund+" Health back."+(e.undo&&e.undo[aa]?" Remove "+e.undo[ba](a1)+" from the Fighters row.":""))}async function it(game,e,t,n){const a=e.target,i=e.deathblow?" The hit bought with Valor cannot kill.":""
if(t){const n=Math.max((t.hp||0)-e[bg],e.deathblow?1-t[bz]:-1/0)
return await t[a4]({hp:n}),a[ab]+bo+e[bg]+" ("+n+"/"+(t[bz]||a.max)+")."+(n<=0?" They are down: mark them out.":"")+i}return(n?await n(game,e):a[ab]+(a[al]?" falls":bo+e[bg])+": Player Turn writes it when it runs next.")+i}async function rt(game,e){const t=e.target,n=await De(game),a=n[ag][ay](e=>Fe(e[ab])===Fe(t[ab]))
if(!a||a[aC]||aT===a.out)return t[ab]+": not written."
const r=a.of&&!t.max?await game.files(ot[a.of[ak]]||"Monster").get(a.of):null
if(t[al]||r&&al===r[au])return await async function(game,e,t){const n=We(e),a=[][aS](t||[]),r={},o=n&&a[aa]&&await i(game,av)||{},s=a[aa]?a[ac](e=>!o[e])[aa]:1
if(n){const{name:e,...t}=n
r[bc]={[Ve]:{...t,fields:n[aL].map(e=>aA===e.kind&&aM===e[a2]?{...e,value:Math.max(0,(e[bu]||0)-s)}:e)}}}return a[aa]&&(r[ag]=Object[aD](a.map(e=>[e,{out:bY}]))),(r[bc]||r[ag])&&await game.currentState.update(r),n}(game,n,a[ab]),a[ab]+" falls."
const o=t.max||r&&r[bz]||0,s=(ze(a)??o)-e[bg]
return await game.currentState.update({people:{[a[ab]]:{details:{hp:s},out:s<=0?bY:null}}}),a[ab]+bo+e[bg]+" ("+s+"/"+o+(s>0?").":", down).")}const ot={character:"Character",monster:"Monster"},st="f5x"
async function lt(game,e="Run Fight."){throw new Error((await t(game))?.fight?.now?.handoff===game.currentTurn?"Wait for the player.":e)}async function ct(e,t,n,a){if(!a&&e.by!==st)return lt(t.game)
const i=t.game,r=i.currentState,o=[0,0,0],s=new Map,game={currentState:{get:()=>r.get(),turnOrder:()=>r.turnOrder(),update:(...e)=>(o[0]++,r[a4](...e))},files:e=>{const t=i.files(e)
return{get:async(n,a)=>{const i=!a&&n&&e+bB+(n[af]||n.slug||n[ab]||n),r=i&&s.get(i)
if(r)return r
o[1]++
const l=await t.get(n,a)
return i&&l&&s.set(i,l),l},getMany:(e,...n)=>(o[1]+=(e||[])[aa]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=s.get("pc")||(o[1]++,await i.playerCharacter())
return e&&s.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},l=await n(e,{...t,game,spent:o})
return a||!l||"object"!=typeof l||Array.isArray(l)?l:{...l,spent:o}}async function ft(game,e,{name:t,of:n,count:a,side:s},d){const k=We(e)
k||u("No fight is running. Run Fight with no input.")
const M=k[aL][ay](e=>bv===e.kind),$=e=>c(e[ab])===c(t),j=M?.[aE]?.[az]($),q=()=>{u(t+" is already in the Turn order.")}
j&&!a&&q()
const T=Ke(e,t)
if(!T&&Ue(e)){const n=await o(game,$e)
if(n?.at&&n.at===e[aY]?.[aC]?.[af]&&n.d?.[az](e=>$(e)&&ad!==e[aq]))return{tell_them:t+" stayed behind."}}await _(game,[T])
const P=k[aL][ay](e=>b$===e.kind&&bW===e[a2]),I=()=>{P?.[aE]?.[aa]>=12&&u("The Fighters table is full (12). To enlarge a group use join: {name: <token>, of: <file>, count: <N>}.")}
n||(n=await Ze(game,e,t)||void 0)
const N=n||a$===T?.[aC]?.[ak]&&T[aC][af]||T?.[aC]?.[ab]||t,C=await game.files("Character").get(N)||await m(game,N)
C||u(Ge(n||t)[ap]("fighters[].of","join.of")[ap]("Run Fight again with fighters: [{","Run Fight again with join: {"))
const E=aJ===C[bd]
if(E&&d&&!(a<0)){const{limit:e}=await v({join:{id:C[ai],name:t,count:a}},d)
if(0===e)return{tell_them:"No ready reinforcements here."}
e&&(a=e)}const F=E&&!(a<0)&&await async function(game,e,{name:t,of:n,count:a,fallen:r}){const o=e=>We(e)[aL],s=o(e)[ay](e=>bv===e.kind)[aE],l=await m(game,n),u=e[ag],d=g(t),w=u[ay](e=>c(e[ab])===c(t)),y=e=>!e.out&&!e[ao]&&!e[ah]&&!e[aH]?.leader&&g(e[ab])===d&&(e[aC]?e[aC][af]===l[ai]:S(e.of,l))
if(!l||al!==l[au]||w&&!y(w))return{}
const b=u[ac](e=>y(e)&&(!w||e[aq]===w[aq])&&s[az](t=>f(t,e)||c(t[ab])===d)),k=b[ay](e=>ad===e[aq])||b[0]
if(!k)return{}
const M=s[ay](e=>f(e,k))||s[ay](e=>c(e[ab])===d),v=u[ac](e=>y(e)&&e[aq]===k[aq]),x=o(e)[ay](e=>aM===e[a2]),_=e=>e.of||e[aC],$=[...new Map(u[ac](e=>!e.out&&aJ===_(e)?.[ak]).map(e=>[_(e)[af]||_(e)[ab],_(e)])).values()],j=(await game.files("Monster").getMany($)).filter(e=>al===e?.[au]),q=await i(game,av)||{},T=u[ac](e=>!e.out&&!e[aH]?.leader&&!q[e[ab]]&&j[az](t=>S(_(e),t))&&s[az](t=>f(t,e)||!e[aC]&&g(t[ab])===g(e[ab])))[aa],P=!w||s[az](e=>c(e[ab])===c(t))?0:Math.max(0,T-(x?.[bu]||0)),I=a?Math.max(0,a-P):w?0:1,N=I?await R(game,e,{name:k[ab],of:l[ax],count:v[aa]+I,room:24,others:[],fallen:r}):null,O=N?N[bA]:v[aa],C=O-v[aa],E=C+P
if(x&&E){const{name:e,...t}=We(await h(game))
await p(game,{trackers:{"Valor combat":{...t,fields:t[aL].map(e=>e[a2]===x[a2]?{...e,value:(e[bu]||0)+E}:e)}}})}const F=k[ab][ap](/ \d+$/,"")
return{joined:!0,added:E,tell_them:(E?E+" more "+F+(1===E?" joins ":" join ")+M[ab]+"'s group on the "+(an===k[aq]?"party's":"foes'")+" side: "+O+" stand now. They act on its turn, each once a round.":I?"":t+" already fights in "+M[ab]+"'s group. Nobody new came.")+(C<I?aX+(I-C)+" found no open square.":"")}}(game,e,{name:t,of:C[ax],count:a,fallen:(await He(game,e,k)).map(e=>e[ab])})
if(F?.joined)return F
if(E&&al!==C[au]&&(a>1||a&&j)&&M){const n=12-(P?.[aE]?.[aa]||0)
return n<1&&I(),async function(game,e,t,{name:n,file:a,count:i,free:r}){const o=g(n),s=(e[ag]||[])[ac](e=>!e[ao]&&!e[ah]&&g(e[ab])===o&&(S(e.of,a)||e[aC]?.[af]===a[ai]))[ac](e=>!e.out),l=s[ay](e=>ad===e[aq])||s[0],c=l?l[aq]:ad,u=n[ap](/ \d+$/,""),m=Math.min(i,r),d=s[ac](e=>e[aq]===c&&!(e=>(t[aE]||[])[az](t=>f(t,e)))(e)).map(e=>e[ab])[aR](0,m),h=l||(e[ag]||[])[ay](e=>!e.out&&e[am]&&e[aq]===c)||(e[ag]||[])[ay](e=>e[ah]),y=await D(game,e,h,m-d[aa],O(a)),b=new Set((e[ag]||[])[ac](e=>g(e[ab])===o).map(e=>w(e[ab])||1))
let k=1
const M=Array[bQ]({length:y?y[aa]:m-d[aa]},(e,t)=>{for(;b.has(k);)k++
return b.add(k),{name:u+aX+k,of:a,side:c,...y?{at:y[t]}:h&&h[aV]?{area:h[aV]}:{}}})
M[aa]&&await p(game,{arrive:M})
const v=d[aS](M.map(e=>e[ab]))
return{added:v[aa],wait:v,tell_them:v[aa]+" more "+u+(1===v[aa]?" comes, with a turn of its own.":" come, each with a turn of their own.")+x(i-v[aa],v[aa]>=m)}}(game,e,M,{name:t,file:C,count:a,free:n})}j&&q(),I()
const L=e[ag][ay]($),A=L?{...L}:null
if(!L&&!T)return await Xe(game,e,t,C,n,a,s)&&Ke(await De(game),t)||u("Nothing was changed. "+t+" is not in the scene. Bring them in with update() (arrive) and place their token. Then run Fight again."),ft(game,await De(game),{name:t,of:n,count:a})
const B=[]
if(a>1&&al===C[au]&&E){const i={name:t,count:a},r=await async function(game,e,t,n,a,i,r,o){const s=We(e),l=s?await He(game,e,s):[],c=t[aA],f=await o({name:t[ab],of:n[ax],count:c,room:24,others:i,fallen:l.map(e=>e[ab])})
return f[bA]<c&&r[aP](t[ab]+" has "+f[bA]+" of "+c+" requested Flunkies standing."),t[ab]=f[ab],t[aA]=Math.max(1,f[bA]),f.arrived}(game,e,i,C,0,(M?.[aE]||[]).map(e=>Fe(e[ab])),B,t=>R(game,e,t))
if(r){const e=await ft(game,await De(game),{name:i[ab],of:n||C[ax],count:-i[aA]})
return{...e,tell_them:[e.tell_them,...B][ba](aX)}}a=i[aA]}a<0&&(a=-a),Qe(e,C,L||T,{name:t,of:n})||u(t+" is still down.")
const V=await async function(game,e,t,n){if(!t||t[ah]||an===t[aq]||ad===t[aq])return!1
const a=b(y(e),t,n)?an:ad
return await game.currentState.update({people:{[t[ab]]:{side:a}}}),t[aq]=a,ad===a}(game,e,A,C[ax]),W=n&&a7===A?.[aC]?.[ak]
W&&await async function(game,e,t,n,a){const o=await(async(game,e)=>e[am]&&Ue(await De(game))?{at:/^[A-Z]+\d+/[bO](e[am])[0]}:null)(game,e),s=e[aC][af],l=(await i(game,a0)||{})[s],c=l&&l.at==Je(a)?l.hp:null,f=al===t[au]?Ye(t,c):null!=c?{hp:c}:null
await game.currentState.update({leave:[e[ab]]}),await game.currentState.update({arrive:[{name:e[ab],of:t,side:e[aq]||ad,...e[aV]&&!o?{area:e[aV]}:{},...o,...e[ao]?{hidden:e[ao]}:{},...f&&{details:f}}]}),await r(game,av,{...await i(game,av)||{},[e[ab]]:{id:s}}),n[aP](e[ab]+" fights as one "+t[ax]+(e[am]&&!o?" (put their token back on "+e[am]+")":"")+". Do First brings them back by their NPC file after the fight.")}(game,A,C,B,e)
const z=((e,t)=>al!==e[au]||!t?.[aH]?.leader&&a7!==t?.[aC]?.[ak]?e[au]||"normal":bp)(C,A),J=a$===C[bd]&&!n&&![al,bp,"swarm","summon"][aj](z),H=aG==typeof C.initiative?C.initiative:0,G=await game.roll("1d10"+(H>=0?"+"+H:String(H)),{reason:t+" initiative",kind:"chance",show:"none"}),K=k[aL].map(e=>{if(aA===e.kind&&aM===e[a2]&&al===z&&!W)return{...e,value:(e[bu]||0)+(a||1)}
if(e===P){const a=(e,t=1)=>({kind:aA,label:e,value:t,min:0,max:t,tone:"good",display:"pips"}),i=[a("Attack",l(z)),a("Move")]
return al!==z&&i[aP](a("Support",1+(n=(e=>(e&&e.skill_files||[])[aS](e&&e.flaw_files||[])[a6](e=>(e&&e.tr||[])[ac](e=>e&&"turn"===e.when).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ab]||e.key||"a Skill",crit:!!t.only_critical}))))(C),n[ac](e=>"support"===e.does)[bF]((e,t)=>e+t.n,0)))),i[aP]({kind:"text",label:"Effects",text:"—"}),{...e,entries:[...e[aE]||[],{ref:{name:t},fields:i}]}}var n
return"Valor holders"===e[a2]&&J&&e[b1][aa]<16&&!e[b1][az](e=>c(e.text)===c(t))?{...e,items:[...e[b1],{text:t,state:"done",...bs===z&&{note:bs}}]}:e}),{name:Z,...U}=k
return await p(game,{trackers:{"Valor combat":{...U,fields:K}}}),await p(game,{turnOrder:{add:[{name:t,score:G.total}]}}),{joined:t+" (initiative "+G.total+")",tell_them:t+" joins the fight at initiative "+G.total+bX+(V?aX+t+" now fights as a foe.":"")+B.map(e=>aX+e)[ba](""),next_call:null,run_again:null}}export default defineScript({visibility:"gm",description:"Internal to Fight. Stages the fight and starting orders.",input:{by:{type:"string"},encounter:{type:"object",optional:true,properties:{faction:{type:"string",optional:true},generic:{type:"string",optional:true},level:{type:"integer",minimum:1},count:{type:"integer",optional:true,minimum:1,maximum:24},entry:{type:"string",optional:true},close:{type:"boolean",optional:true}}},fighters:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true}}}},group:{type:"object",optional:true,properties:{name:{type:"string"},of:{type:"string"},count:{type:"integer",minimum:1},room:{type:"integer",minimum:0},others:{type:"array",items:{type:"string"}},fallen:{type:"array",items:{type:"string"}}}},close_start:{type:"boolean",optional:true},join:{type:"object",optional:true,properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true},side:{type:"string",optional:true}}},back:{type:"boolean",optional:true},judge:{type:"boolean",optional:true},shoves:{type:"boolean",optional:true},land:{type:"object",optional:true,properties:{who:{type:"string"},at:{type:"string"},k:{type:"number"}}},blow:{type:"object",optional:true,properties:{attacker:{type:"string",optional:true},defender:{type:"string",optional:true},start:{type:"boolean",optional:true},targets:{type:"array",optional:true,items:{type:"string"}},leaps:{type:"array",optional:true,items:{type:"string"}}}},heard:{type:"string",optional:true},declared:{type:"object",optional:true,properties:{attacker:{type:"string"},technique:{type:"string",optional:true},defender:{type:"string",optional:true},hp:{type:"number",optional:true},targets:{type:"array",optional:true,items:{type:"string"}},leaps:{type:"array",optional:true,items:{type:"string"}}}},spot:{type:"object",optional:true,properties:{fighters:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true}}}},encounter:{type:"object",optional:true,properties:{faction:{type:"string",optional:true},count:{type:"integer",optional:true},level:{type:"integer",optional:true},entry:{type:"string",optional:true}}},orders:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},order:{type:"string"}}}},ambushed:{type:"string",optional:true},close_start:{type:"boolean",optional:true},named:{type:"array",optional:true,items:{type:"string"}}}},fate:{type:"object",optional:true},spend:{type:"object",optional:true,properties:{offer:{type:"object"},how:{type:"string"},ally:{type:"string",optional:true},now:{type:"boolean",optional:true}}}},async run(e,t){const{game}=t
if(e.by!==st)return lt(game)
if(e.fate)return ct(e,t,(e,{game})=>async function(game,{name:e,attacker:t,after:n,max:a,safe:o,sheet:s,cause:l}){if(o)return{text:e+" is left alive."}
const c=Math[bG](100*-n/a),f=l?l+" roll":"Deathblow",m=n>-a&&await game.roll("1d100",{by:t,reason:f+bx+e+" ("+c+"%)",kind:"chance"}),d=!m||m.total<=c
if(d){if(!s){const t=(await i(game,av))?.[e]?.id
if(t){const n=await game.files("NPC").get(t)
n||u("Cannot find the NPC file for "+e+bX),await n[a4]({operationAvailability:aT}),s=n[ax]}}if(s){const e=await i(game,bN)||{}
await r(game,bN,{...e,dead:{...e[aT],[s]:e[aT]?.[s]||{new:1}}})}}return{dead:d,text:(m?f+aX+m.total+" against "+c+"%: ":"")+e+(d?" dies.":" lives.")}}(game,e.fate))
if(e.spend)return{text:await at(game,e.spend.offer,e.spend.how,e.spend[an],e.spend.now?rt:null)}
if(e.judge)return{said:'Nothing rolled yet. Judge the player\'s words to the foe. Run Fight again with offer: "good" for a fair offer, "bad" for an insult or a threat, "plain" for anything else.',again:'Run Fight with offer: "good", "bad" or "plain".'}
if(e[ba])return ct(e,t,async({join:e},{game,spent:t})=>ft(game,await De(game),e,t))
if(e.shoves)return ct(e,t,async(e,{game})=>et(game,await De(game)))
if(e.land)return ct(e,t,async(e,{game})=>tt(game,await De(game),e.land))
const n=await h(game)
return e.spot?async function(game,e,t){const n=e.input||t||{}
if(e.next_call||e.done)return e
if(n[bb]){const t=await h(game),a=y(t)
return _e(t,a,t[ag][ac](e=>!e.out).map(e=>({side:ve(e,a)})),n[ar]||[]),e}let a=await h(game)
const i=function(e,t=[]){const n=y(e),a=e=>t[az](t=>t.turned&&t[ab]===e[ab])
return e[ag][az](e=>!(ad!==e[aq]||e.out||e[ao]&&a_!==e[ao].how||a(e)))?e[ag][ac](e=>!e[ah]&&an!==e[aq]&&(ad!==e[aq]||a(e))&&!b(n,e)).map(e=>Fe(e[ab])):[]}(a),o=y(a),s=(n[ar]||[])[ac](e=>!i[aj](c(Ke(a,e[ab])?.[ab]))),l=(e,t)=>c(e)===c(t),f=e=>s[az](t=>!t.of&&l(t[ab],e))
if(a[ag][az](e=>{return!e[ah]&&!e.out&&!e[aC]&&!e.of&&(an===ve(e,o)||ad===e[aq]||f(e[ab]))&&(t=e[ab],!s[az](e=>e.of&&l(e[ab],t)))
var t})){try{await scripts.meet({extras:!0})}catch(e){if(e?.code)throw e}a=await h(game)}const m=await ge(game,a),d=a[ag],g=d[ay](e=>e[ah]),w=e=>String(e)[ap](/ \d+$/,""),k=(e,t)=>l(e[ab],t[ab])||l(e[ab],w(t[ab]))||t.of&&e.of&&l(e.of,t.of)&&/\d$/[bh](t[ab])&&(e=>ve(d[ay](t=>l(t[ab],e[ab])||l(w(t[ab]),e[ab]))||{},o)||ad)(e)===t[aq]&&!m[az](t=>l(t[ab],e[ab]))
s[aa]||m[az](e=>ad===e[aq])||u(be),_e(a,o,m,s)
const M=e=>d[ac](t=>t.of&&!t[aC]&&!t.out&&!(t[ao]&&a_!==t[ao].how)&&ve(t,o)===e[aq]&&l(t.of[ab],e.of)&&l(w(t[ab]),w(e[ab]))),S=m[ac](e=>e.of).sort((e,t)=>(ad===t[aq])-(ad===e[aq])),v=(e,t)=>M(t)[az](t=>l(t[ab],e[ab])),x=e=>{const t=S[ay](t=>v(e,t))||(d[az](t=>l(t[ab],e[ab]))?null:S[ay](t=>l(w(t[ab]),e[ab])))
return!t||e.of&&!l(e.of,t.of)?null:t},_=s[aa]?s[a6](e=>{const t=x(e)
if(!t){const t=!e.of&&m[ay](t=>t.of&&k(e,t))
return[t?{...e,of:t.of}:e]}const n=s[ac](e=>x(e)===t),a=M(t)[aa]
return 1===n[aa]&&(e[aA]||1===a)||n[aa]>=a&&n[b0](e=>v(e,t)&&!(e[aA]>1))?[{...e,of:t.of}]:n[0]===e?[{...e,of:t.of,count:Math.max(a,...n.map(e=>e[aA]||1))}]:[]}):m[aR](),$=s[aa]?m[ac](e=>!_[az](t=>x(t)?x(t)===e:k(t,e))):m
if(s[aa]&&_[aP](...$),_[aa]>12&&s[aa]<=12){const e=e=>$[ac](t=>t[aq]===e&&!(g&&l(t[ab],g[ab]))),t=e(an)[aS](e(ad),_[ac](e=>!($[aj](e)||g&&l(e[ab],g[ab]))).reverse())[aR](0,_[aa]-12).map(e=>e[ab])
u("Nothing was started: "+_[aa]+" stand with a side and a fight holds 12. Set "+t[ba](a1)+" to side neutral with update(), or give a Flunky group as one entry, then run Fight.")}if(2===_[aa]&&!s[az](e=>e.of)&&await xe(game,a)){const e=d[ay](e=>!e[ah]&&(s[aa]?f(e[ab]):ad===e[aq]))
if(e&&!e[ao]||u("Name a visible Corrida opponent in full."),g&&e[aC]&&!e.out&&an!==e[aq]&&!b(o,e)){const t=Ue(a)&&await A(game,{...a,people:d[ac](t=>t!==g&&t!==e)},{solid:[],wet:[]}),n=e=>t?t(q(a,e,.47)):"Arena Floor"
await p(game,{people:{[g[ab]]:{to:n(.475)},[e[ab]]:{side:ad,to:n(.52)}}}),await r(game,bm,e[aC][af])}}const j=m[bF]((e,t)=>e+(an===t[aq]?1:-1)*(t[aA]||1),0)>0,T=!e.listed&&!n[ar]?.[aa]&&j&&_[aa]<12&&"location"===a[aY]?.[aC]?.[ak]&&d[az](e=>ad===e[aq]&&(e[aC]||e.of)&&!e[ao]&&!e.out)&&!await xe(game,a),P=g&&!g.out&&!t?.named?.[aa]&&(await Oe(game,a,g[ab])).a
return _[aa]?{...e,...P&&{blow:{blow:{a:P,at:game.currentTurn,pl:1}}},...T&&{signal:"1"},input:{...n,fighters:_.map(({side:e,...t})=>t)}}:e}(game,await Me(game,n,e.spot),e.spot):e.back?Ce(game,n,!0,{}):e.declared?Ie(game,n,e.declared):e.heard?Oe(game,n,e.heard):e.blow?async function(game,e,t){const n=e[ag],a=[],o=Pe(n)
t[aK]||(t[aK]=n[ay](e=>e[ah])?.[ab]||(await game.playerCharacter())?.$name),!t[aB]&&t[aQ]?.[aa]&&([t[aB],...t[aQ]]=t[aQ])
const s=n[ac](e=>!e.out&&!e[ao]&&ad===e[aq]).map(e=>e[ab]),l=()=>({attacker:t[aK],...t[aB]?{defender:t[aB]}:{},...t[aQ]?.[aa]?{targets:t[aQ]}:{}})
if(t.start)return{kept:l(),go:"The fight starts. Not rolled now: "+t[aK]+aO}
!t[aB]&&s[aa]>1&&u("Name the defender: "+s[ba](a1)+bX+d),t[aB]||(t[aB]=s[0]),t[aB]||u("No foe stands here. Name the defender."+d)
const c=[t[aB],...t[aQ]||[],...t.leaps||[]].map(o)[ac](Boolean),f=c[ac](e=>e.out)
await _(game,[o(t[aK]),...c])
const h=c[ac](e=>!e.out&&ad===e[aq])
if(h[aa])return{kept:l(),go:h.map(e=>e[ab])[ba](a1)+(h[aa]>1?" stand":" stands")+" as a foe: the blow starts the fight. Not rolled now: "+t[aK]+aO}
if(f[aa])return{down:f.map(e=>e[ab])[ba](a1)+(f[aa]>1?" are":" is")+" already down: narrate the blow."+d}
const g=e[aY]?.[aC]?.[af]||e[aY]?.[ab]||JSON[aI](e.travel||null),w=await Te(game),y=JSON[aI](w),b=async t=>{const n=o(t)
if(!n||n[ah]||n.of||n[aC]&&a7!==n[aC][ak])return n?n[ab]:t
const s=await m(game,n[aC]?await Ze(game,e,n[ab]):bM)
if(!s)return n[ab]
await p(game,{leave:[n[ab]]})
const l=/^[A-Z]+\d+/[bO](String(n[am]||"")),c=n[aC]&&w[n[aC][af]]
c&&delete w[n[aC][af]]
const f=c?.at===g?c.hp:null,u=al===s[au]?Ye(s,f):null!=f?{hp:f}:null
return await p(game,{arrive:[{name:n[ab],of:s,...n[aq]?{side:n[aq]}:{},...l?{at:l[0]}:n[aV]?{area:n[aV]}:{},...n[ao]?{hidden:n[ao]}:{},...u&&{details:u}}]}),n[aC]&&await r(game,av,{...await i(game,av)||{},[n[ab]]:{id:n[aC][af],at:g}}),a[aP](n[ab]+" stands in as one "+s[ax]+(n[aC]?". Do First brings them back next reply, their Health kept.":bX)),n[ab]},k=Ue(e)&&H(e.map[a3][am])>2?{reach_ok:!0}:{}
for(const e of[aK,aB])t[e]&&(k[e]=await b(t[e]))
for(const e of[aQ,"leaps"])if(t[e]){k[e]=[]
for(const n of t[e])k[e][aP](await b(n))}const M=Object[aD](Object[aE](w)[ac](([,e])=>e.at===g))
return JSON[aI](M)!==y&&await r(game,a0,Object.keys(M)[aa]?M:null),{names:k,notes:a}}(game,n,e.blow):e.group?ct(e,t,(e,{game})=>R(game,n,e.group)):ct(e,t,async(e,{game,spent:t})=>async function(game,{fighters:e,encounter:t,close_start:n},a){let r,s=await De(game),l=[],d=!1
const h=(s[bc]||[])[ac](e=>!e[aL][b0](e=>bv===e.kind)),y=h[aa]>=10,b=y&&h[ay](e=>["Guests aboard","Split Party"][aj](e[ab])&&e[aL][b0](e=>!(e[aE]||e[b1]||[])[aa]))
if(y&&!b&&u("Nothing was started: the current state holds 10 trackers, the most it can ("+h.map(e=>e[ab])[ba](a1)+"). End one that is done with update(), then run Fight again."),t||e[aa]>6||e[az](e=>e.of||e[aA]>1||[a7,aJ][aj](Ke(s,e[ab])?.[aC]?.[ak]))){const n=await async function(game,e,t,n,a){if(n&&t){const n=(await ge(game,e))[ac](e=>an===e[aq]&&!t[az](t=>f(t,e)))
t=t[aS](n.map(({side:e,...t})=>t))}const i=await async function(game,e,t,n){await _(game,t.map(t=>Ke(e,t[ab])))
const a=[]
for(const n of t){const t=!n.of&&Ke(e,n[ab]),i=t&&(t.of&&!t[aC]?t.of[ab]:await Ze(game,e,n[ab]))
a[aP](i?{...n,of:i}:n)}const i=a[ac](t=>Ke(e,t[ab])),r=i.map(t=>t.of||Ke(e,t[ab])?.[aC]?.[ab]||t[ab]),o=r[aa]?[...await game.files("Character").getMany(r)]:[],s=r[ac]((e,t)=>!o[t]),l=s[aa]?await game.files("Monster").getMany(s):[]
let c=n||i[aa]<a[aa]
for(let t=0;t<i[aa];t++){const n=o[t]||l[s.indexOf(r[t])]
n||u(Ge(r[t]))
const a=Ke(e,i[t][ab])
!Qe(e,n,a,i[t])||a.out||M(a,k(e))||(c=!0)}return c||u("No standing foe. Play the scene."),a}(game,e,t||(await ge(game,e)).map(({side:e,...t})=>t),n),r=i[az](t=>t.of||t[aA]>1||aJ===Ke(e,t[ab])?.[aC]?.[ak]),s=n||r?await async function(game,e,t,n,a){const i=await v({encounter:t,cast:n},a),r=i[ar][i.group]
if(i.bring){const{entry:n,close:a}=t,i=k(e),s=e[ag][ac](e=>!e.out&&!e[ao]&&!M(e,i)),l=await m(game,r.of),f=T(e,i),d=s[ay](e=>{const t=ad===e[aq]&&$(e[am])
return t&&(a||f[b0](([e,n])=>Math.hypot(t[0]-e,t[1]-n)>=4))})||a&&e[ag][ay](e=>!e.out&&e[am]&&M(e,i))
let h=n&&Ue(e)?await async function(game,e,t){const{columns:n,rows:a}=e.map[a3],i=/^[A-Z]+[1-9]\d*$/i[bh](t)&&$(t.toUpperCase())
if(i&&i[0]<=n&&i[1]<=a)return t.toUpperCase()
const r=await((await game.currentLocation())?.map()),o=r?.areas[ay](e=>c(e[ab])===c(t))
if(o)return o[ab]
u("No entry square or area called "+t+". Choose an entry on this battle map.")}(game,e,n):d&&Ue(e)?{beside:d[ab]}:Ue(e)?P(e,i):null
if(h&&!n&&C(e)){const t=await F(game,e)
t.wet[aa]&&(h=(await A(game,e,t))(h.beside?d[am]:h,O(l)))}const w=al===l[au]&&r[aA]>1&&r[aA]<=24&&g(r[ab])===c(r[ab])&&!await o(game,$e)?r[ab]+" 1":r[ab]
await p(game,{arrive:[{name:w,of:l,side:ad,...h?{at:h}:n?{area:n}:{}}]})}return{...i,group:r}}(game,e,n,i,a):{fighters:i},l=await async function(game,e,t){const n=t[ac](e=>e[aA]>1),a=[],i=[],r=n[aa]?await game.files("Monster").getMany(n.map(e=>e.of||e[ab])):[]
let o=12-t[aa]
for(const s of t){const l=r[n.indexOf(s)]
if(!l||al===l[au]){a[aP](s)
continue}const u=t[ac](e=>e!==s).map(e=>c(e[ab])),m=Math.min(s[aA],1+Math.max(0,o)),d=()=>{const t=(e[ag]||[])[ac](e=>!e.out&&!e[ao]&&!e[ah]&&g(e[ab])===g(s[ab])&&(S(e.of,l)||e[aC]?.[af]===l[ai])&&!u[aj](c(e[ab]))),n=t[ay](e=>f(e,s))||t[ay](e=>ad===e[aq])||t[0]
return n?t[ac](e=>e[aq]===n[aq]):[]}
if(!d()[aa]){if(!await Xe(game,e,s[ab],l,l[ax])){a[aP](s)
continue}e=await De(game)}d()[aa]<m&&(await R(game,e,{name:d()[0][ab],of:l[ax],count:m,room:24,others:u,fallen:[]}),e=await De(game))
const p=d().map(e=>e[ab])[aR](0,1+Math.max(0,o))
o-=p[aa]-1,a[aP](...p.map(e=>({name:e,of:l[ax]}))),i[aP](p[aa]+aX+s[ab][ap](/ \d+$/,"")+(1===p[aa]?" stands, with a turn of its own.":" stand, each with a turn of their own.")+x(s[aA]-p[aa],p[aa]>=m))}return{fighters:a,notes:i}}(game,await De(game),s[ar])
return{...l,squad:s,notes:[...s.notes||[],...l.notes]}}(game,s,e,t,a)
e=n[ar],r=n.squad,l=n.notes||[],s=await De(game)}if(e=await async function(game,e,t,n,a){const r=k(e),o=e[ag][az](e=>e.of)&&await i(game,av),s=e=>e&&(a7===e[aC]?.[ak]||o?.[e[ab]]),l=[],f={},d=new Set
for(const n of t){if(n[aA]>1||n===a?.group)continue
let i=Ke(e,n[ab])
if(i&&(i.out||M(i,r)||i[aC]&&!s(i)))continue
if(!s(i)&&(w(n[ab])||w(i?.[ab])))continue
const o=n.of||i?.of||!i&&Ue(e)&&n[ab]
if(!o)continue
const l=await m(game,o)
if(al===l?.[au]&&(s(i)||i?.[aH]?.leader||!t[az](e=>e!==n&&c(e.of||e[ab])===c(l[ax]))&&!e[ag][az](e=>e!==i&&!e.out&&!M(e,r)&&(S(e.of||e[aC],l)||w(e[ab])&&g(e[ab])===g(n[ab])))))if(i?.[aC])d.add(l[ai])
else{if(!i){if(!await Xe(game,e,n[ab],l,l[ax]))continue
e=await De(game),i=Ke(e,n[ab])}i&&(d.add(l[ai]),i[aH]?.leader||(f[i[ab]]={details:Ye(l,ze(i))}))}}let h
Object.keys(f)[aa]&&await p(game,{people:f})
for(const i of t){if(!(i[aA]>=4))continue
const o=await m(game,i.of||i[ab])
if(al!==o?.[au]||d.has(o[ai]))continue
const s=i[ab][ap](/ \d+$/,"")+" Leader"
if([...t,...l][az](e=>c(e[ab])===c(s)))continue
if(t[aa]+l[aa]>=12){n[aP](s+" has no room in the 12-row Fighters table.")
continue}const f=e[ag][ay](e=>c(e[ab])===c(s))
if(f){!f.out&&ad===f[aq]&&f[aH]?.squadKind===o[ai]&&f.of&&l[aP]({name:f[ab],of:f.of[ab]})
continue}let w=Ke(e,i[ab])
if(!w){if(!await Xe(game,e,i[ab],o,o[ax],i[aA]))continue
e=await De(game),w=Ke(e,i[ab])}if(!w||w.out||M(w,r))continue
const y=o[bf]+(i[aA]>=10?5:3),b=(e,t)=>Math.abs(e[bf]-y)-Math.abs(t[bf]-y)||t[bf]-e[bf],k=a?.local?.[aj](i[ab])
if(k&&!a.free)continue
const v=(k||i===a?.group?a.roster[ac](e=>al!==e[au]&&e[bf]>o[bf]):[]).sort(b)[0]
let x=v&&await m(game,v.id)
if(k&&!x)continue
if(!x){if(!h){const e=await game.files("Lore").get("Script Data - Season Tables"),t=/```json\s*([\s\S]*?)```/[bO](e?.content||"")
try{h=JSON.parse(t[1]).TROOPS[ac](e=>bp===e[2]).map(([e,t])=>({level:e,name:t}))}catch{u("The page Script Data - Season Tables cannot be read. Tell the world's author.")}}const e=h[ac](e=>e[bf]>o[bf]).sort(b)[0]
e&&(x=await m(game,e[ab]))}if(!x||al===x[au]){n[aP](s+" has no stronger troop to draw from.")
continue}const _=e[ag][ac](e=>!e.out&&g(e[ab])===g(i[ab])&&S(e.of||e[aC],o))[aa],$=Math.max(0,i[aA]-_)+1,j=await D(game,e,w,$,O(x))
j&&j[aa]<$?n[aP](s+" found no room on the ground."):(await p(game,{arrive:[{name:s,of:x,side:ad,details:{hp:x[bz],squadKind:o[ai]},...j?{at:j.at(-1)}:w[aV]?{area:w[aV]}:{}}]}),k&&a.free--,l[aP]({name:s,of:x[ax]}),n[aP](s+" fights as "+x[ax]+" (level "+x[bf]+")."),e=await De(game))}return l[aa]?[...l,...t]:t}(game,s,e,l,r),s=await De(game),b&&(await p(game,{trackers:{[b[ab]]:null}}),l=l[aS](b[ab]+" was empty and ended, to make room for the fight."),s=await De(game)),Ue(s)&&(s[ag]||[])[az](e=>!e.out&&!e[am])){const{placed:e}=await I(game,s,[])
s=await De(game),e||u("Nothing was started. Place "+s[ag][ac](e=>!e.out&&!e[am]).map(e=>e[ab])[aR](0,6)[ba](a1)+" on squares with update(), then run Fight again.")}if(!n){const n=[]
for(const t of e)for(const e of s[ag]||[]){const a=c(e[ab]),i=c(t[ab])
a!==i&&!a[aZ](i+aX)||e.out||!e[a8]||n[aj](e)||n[aP](e)}let a=0,i=0
for(const e of n)for(const t of n){const n=e!==t&&e[a8][t[ab]]
aG==typeof n&&(i++,a=Math.max(a,Re(n,e,t)))}n[aa]>=4&&i&&a<=4&&Ue(s)&&!t?.entry&&(d=(await I(game,s,n.map(e=>e[ab]))).placed)}return{fighters:e,notes:l,spread:d}}(game,e,t))}})

