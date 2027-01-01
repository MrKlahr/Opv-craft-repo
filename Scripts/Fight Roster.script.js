// $craft {"referenceId":"01a250e1-04c1-73c9-8ed7-e73cb61ca4b1","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="name",ac="filter",ad="enemy",af="referenceId",ag="people",ah="isPlayer",ai="$referenceId",aj="includes",ak="fileTypeSlug",al="flunky",am="Nothing was started: nobody in the scene is a foe. Set side to enemy with update(), then run Fight.",an="square",ao="ally",ap="hidden",aq="side",ar="fighters",au="npc_type",av="replace",aw="Promoted",ax="combat_scale_m",ay="$name",az="find",aA="count",aB="file",aC="defender",aD="some",aE="fromEntries",aF="entries",aG="MOVE_BLOCKED",aH="number",aI="details",aJ="monster",aK="attacker",aL="stringify",aM="fields",aN="Flunkies standing",aO="operationAvailability",aP=" makes it on their first turn.",aQ="push",aR="targets",aS="area",aT="slice",aU="concat",aV="dead",aW=" is dead and cannot fight.",aX=", where a fight broke out.",aY="place",aZ="startsWith",a$="character",a_="Wounds",a0=", ",a1="label",a2="grid",a3="update",a4="toLowerCase",a5="flatMap",a6=" ",a7="npc",a8="distances",a9="join",ba="encounter",bb="sensed",bc="trackers",bd="split",bf="$fileTypeSlug",bg="level",bh="hit_for",bi="technique",bj="blocked",bl="LIMIT_EXCEEDED",bm="Corrida",bo=" takes ",bp="soldier",bq="Fortress Hall",br="isParentMap",bs="master",bt="columns",bu="test",bv="value",bw="order",bx="The deck of ",bz=" on ",bA="max_hp",bB="standing",bC="impassable",bD="type",bE="|",bF="Settlement",bG="exec",bH="round",bI="ship",bJ="updateMap",bK="image",bL="chebyshev",bM="findIndex",bN="Character",bO="stamina",bP="Townsfolk",bQ="Where now",bR="from",bS="close_start",bT="Fortress",bU="Landmark",bV=" is ",bW="Fighters",bX=".",bY="down",bZ="Fight ID",b$="records",b_="movement",b0="every",b1="items",b2="valor"
const e="Script Memory",t=async(game,t)=>await game.files(e).get(e)||(t?await game.files(e).create({name:e,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),n=async(game,e,n)=>{const a=await t(game,!1),i=a&&a[e]&&a[e][n]
return null==i?null:JSON.parse(JSON[aL](i))}
async function a(game,e,n,a){const i=await t(game,!0),r={...i&&i[e]||{}}
if(null==a||""===a){if(!(n in r))return
delete r[n]}else r[n]=a
await i[a3]({[e]:r})}const i=(game,e)=>n(game,"marks",e),r=(game,e,t)=>a(game,"marks",e,t),o=(game,e)=>n(game,"jobs",e),s=(game,e,t)=>a(game,"jobs",e,t),l=e=>bs===e?2:1,c=e=>String(e||"")[a4](),f=(e,t)=>c(e[ab])===c(t[ab]),u=e=>{throw new Error(e)},m=(game,e)=>game.files("Monster").get(e),d=" Nothing was rolled.",p=(game,e)=>game.currentState.update(e),h=game=>game.currentState.get(),g=e=>c(e)[av](/ \d+$/,""),w=e=>Number(/ (\d+)$/[bG](e)?.[1])||0,y=e=>((e[bc]||[])[az](e=>"Party"===e[ab])?.[aM]||[])[ac](e=>b$===e.kind&&"Player faction"!==e[a1])[a5](e=>e[aF]||[]).map(e=>String(e.ref?.[ab]||"")[a4]())[ac](Boolean),b=(e,t,n=t[aB]?.[ab])=>[t[ab],n][aD](t=>t&&e[aj](String(t)[a4]())),k=e=>new Set(y(e)),M=(e,t)=>e[ah]||ao===e[aq]||ad!==e[aq]&&(t.has(c(e[ab]))||t.has(c(e[aB]?.[ab])))
function S(e,t){return!!e&&(e[af]?e[af]===t[ai]:c(e[ab])===c(t[ay]))}async function v(e,t){const n=await scripts.sceneBonds({by:at,request:JSON[aL](e)})
return n.spent.forEach((e,n)=>t[n]+=e),n}const x=(e,t)=>e>0?a6+e+" more found no room"+(t?" (a fight holds 12 rows).":" on open ground nearby."):""
async function _(game,e){for(const t of e)a7===t?.[aB]?.[ak]&&aV===(await game.files("NPC").get(t[aB]))?.operationAvailability&&u(t[ab]+aW)}const $=e=>Ce({square:e}),j=(e,t)=>Ye(e)+t,q=(e,t,n)=>j(1+Math.floor(t*e.map[a2][bt]),1+Math.floor(n*e.map[a2].rows)),T=(e,t)=>e[ag][ac](e=>!e.out&&M(e,t)).map(e=>$(e[an]))[ac](Boolean)
function P(e,t,n=0){const{columns:a,rows:i}=e.map[a2],r=T(e,t),o=[a,i],s=o.map((e,t)=>r[aa]?r.reduce((e,n)=>e+n[t],0)/r[aa]:e/3),l=[]
for(const e of[0,1])for(const t of[-1,1])l[aQ]({axis:e,dir:t,room:1===t?o[e]-Math.max(s[e],...r.map(t=>t[e])):Math.min(s[e],...r.map(t=>t[e]))-1})
const{axis:c,dir:f,room:u}=l.sort((e,t)=>t.room-e.room)[0],m=1-c,d=Math.min(u,5+Math.floor(n/3)),p=r[aa]?1===f?Math.max(...r.map(e=>e[c])):Math.min(...r.map(e=>e[c])):s[c],h=[...s]
h[c]=p+d*f,h[m]+=[0,-1,1][n%3]
const[g,w]=h.map((e,t)=>Math.max(1,Math.min(o[t],Math[bH](e))))
return j(g,w)}async function I(game,e,t){if(!He(e))return{placed:!1}
const n=k(e),a=e[ag][ac](e=>!e.out&&!e[ap]),i=t[aa]>0,r=new Set(a[ac](e=>t[aj](e[ab])).map(e=>c(e[aS]))[ac](Boolean))
if(i&&r.size>1)return{placed:!1}
const o=a[ac](e=>i?ad===e[aq]&&t[aj](e[ab]):!e[an])
if(!o[aa])return{placed:!i}
const s=O(e)?await F(game,e):null,l=s&&s.wet[aa],f=l?await async function(game,e){const t=e.map(e=>e.of||(aJ===e[aB]?.[ak]?e[aB]:null)),n=await game.files("Monster").getMany(t[ac](Boolean))
let a=0
return new Set(e[ac]((e,i)=>t[i]&&C(n[a++])).map(e=>e[ab]))}(game,o):new Set,u=()=>A(game,e,s),m=async(t,a)=>{let i=0,r=0,s=0
await p(game,{people:Object[aE](o.map(o=>{const l=ad===o[aq]?P(e,n,i++):M(o,n)?q(e,.3,Math.min(.9,.35+.08*r++)):q(e,.5,Math.min(.9,.1+.08*s++))
return[o[ab],{to:t&&o[aS]?o[aS]:a?a(l,f.has(o[ab])):l}]}))})}
try{await m(!i,l&&await u())}catch(e){if(aG!==e.code&&"REFERENCE_NOT_FOUND"!==e.code)throw e
if(i)return{placed:!1}
if(o[aD](e=>e[aS]))try{return await m(!1,l&&await u()),{placed:!0}}catch(e){if(aG!==e.code)throw e}try{await m(!1,await u())}catch(e){if(aG!==e.code)throw e
return{placed:!1}}}return{placed:!0}}const N=/\b(water|sea)\b/i,C=e=>(e?.keywords||[])[aD](e=>/^(sea[- ]?(king|beast|monster)|aquatic|sharks?)$/i[bu](e)),O=e=>[bI,"ship-compartment"][aj](e[aY]?.[aB]?.[ak]),E=(e,t,n)=>e[aD](([[e,a],[i,r]])=>t>=e&&t<=i&&n>=a&&n<=r)
async function F(game,e){const{columns:t,rows:n}=e.map[a2],a=await game.currentLocation(),i=a&&await a.map({include:["shapes"]}),r=i?.[a2]?.[bt]===t&&i[a2].rows===n,o=e=>r?i.terrain[ac](e)[a5](e=>e.squares||[]).map(B)[ac](Boolean):[]
return{solid:o(e=>bC===e.kind||bj===e[b_]),wet:O(e)?o(e=>bj!==e[b_]&&N[bu](e[ab])):[]}}const L=(e,t)=>[...t,...e[ag].map(e=>B(e[an]))[ac](Boolean)]
async function A(game,e,t){const{columns:n,rows:a}=e.map[a2],{solid:i,wet:r}=t||await F(game,e),o=L(e,i),s=new Set,l=(e,t,i)=>{for(let r=0;r<Math.max(n,a);r++)for(let l=Math.max(1,e-r);l<=Math.min(n,e+r);l++)for(let n=Math.max(1,t-r);n<=Math.min(a,t+r);n++)if(Math.max(Math.abs(l-e),Math.abs(n-t))===r&&!s.has(l+","+n)&&!E(o,l,n)&&i(l,n))return s.add(l+","+n),j(l,n)
return null}
return(e,t)=>{const[n,a]=$(e)
return r[aa]&&l(n,a,(e,n)=>E(r,e,n)===!!t)||l(n,a,()=>!0)||e}}function B(e){const[t,n=t]=String(e||"")[bd](":").map($)
return t&&n?[t,n]:null}async function D(game,e,t,n,a){const i=He(e)&&$(t[an])
if(!i||!n)return null
const{columns:r,rows:o}=e.map[a2],{solid:s,wet:l}=await F(game,e),c=L(e,s),f=[],u=[]
for(let e=1;e<=3&&f[aa]<n;e++)for(let t=Math.max(1,i[0]-e);t<=Math.min(r,i[0]+e)&&f[aa]<n;t++)for(let r=Math.max(1,i[1]-e);r<=Math.min(o,i[1]+e)&&f[aa]<n;r++)Math.max(Math.abs(t-i[0]),Math.abs(r-i[1]))!==e||E(c,t,r)||(l[aa]&&E(l,t,r)!==!!a?u:f)[aQ](j(t,r))
return a?[...f,...u][aT](0,n):f}async function V(game,e,{name:t,of:n,count:a,room:i,others:r,fallen:l}){const d=await m(game,n),y=t[av](/ \d+$/,""),b=c(y),k=(e[ag]||[])[ac](e=>g(e[ab])===b),M=e=>!e[ah]&&!e[ap]&&(!e[aB]||e[aB][af]===d[ai])&&(!e.of||S(e.of,d)),v=k[az](e=>!e.out&&M(e)&&c(e[ab])===c(t))||k[az](e=>!e.out&&M(e)),x=k[ac](e=>v&&e[aq]===v[aq]&&M(e)&&(c(e[ab])===c(t)||!r[aj](c(e[ab])))),_=x[ac](e=>!e.out)
if(_[aa]||u(t+" has no standing Flunky token of "+n+". Place a token of that Monster or give the group's exact name."),_[aa]>=a&&_[b0](e=>e.of&&!e[aB]))return{name:t,arrived:0,standing:_[aa]}
const $=new Set([...k.map(e=>e[ab]),...l][ac](e=>g(e)===b).map(w))
let j=1
const q=()=>{for(;$.has(j);)j++
return y+a6+j++}
let T=_[0]
const P=k[aD](e=>c(e[ab])===b&&!x[aj](e))?T[ab]:y,I=T[an]?T:(e[ag]||[])[az](e=>!e.out&&e[aq]===T[aq]&&e[an]),N=C(d),O=!T[an]&&I?(await D(game,e,I,1,N))?.[0]:null,E=[]
for(const t of _){if(E[aa]>=i)break
const n=c(t[ab])===b
if(t.of&&!t[aB]&&(!n||!(_[aa]>1||_[aa]<a)))continue
const r=n&&(_[aa]>1||_[aa]<a)?q():t[ab],o=He(e)&&(/^[A-Z]+\d+/[bG](t[an]||"")?.[0]||t===T&&O)
E[aQ]({old:t[ab],arrival:{name:r,of:d,side:t[aq]||ad,...o?{at:o}:t[aS]?{area:t[aS]}:{},...t[ap]?{hidden:t[ap]}:{},...t.what?{what:t.what}:{},...t[aI]&&Object.keys(t[aI])[aa]?{details:t[aI]}:{}}}),t===T&&(T={...t,name:r,square:o||t[an]})}for(let e=0;e<E[aa];e+=10){const t=E[aT](e,e+10)
await p(game,{leave:t.map(e=>e.old)}),await p(game,{arrive:t.map(e=>e.arrival)})}const F=E[aa],L=Math.max(0,Math.min(a-_[aa],i-F)),A=await D(game,e,T[an]?T:I||T,L,N),B=Array[bR]({length:A?A[aa]:L},(e,t)=>({name:q(),of:d,side:T[aq]||ad,...A?{at:A[t]}:T[aS]?{area:T[aS]}:{}}))
for(let e=0;e<B[aa];e+=10)await p(game,{arrive:B[aT](e,e+10)})
return F+B[aa]&&await async function(game,e){const t=await o(game,xe)
if(!t||t.c)return
const n=await h(game),a=ae(n)[ac](e=>ad===e[aq]),i=new Set(e.map(c))
n[aY]?.[aB]?.[af]===t.at&&await s(game,xe,{...t,f:(t.f||[])[ac](e=>!i.has(c(e[ab]))&&!a[aD](t=>f(t,e)))[aU](a)})}(game,E.map(e=>e.old)),{name:P,arrived:F+B[aa],standing:_[aa]+B[aa]}}const R="Send next_call first, exactly as it is written. Then run Fight with no input: it brings everyone ",W="Craft may list people who stayed behind: leave them, Fight brings the right ones.",z=["Island","Sea","Kingdom","World","Sky Island","Town","City"],J="Fight spot",H=(e,t=e&&(e[bv]??e.width))=>aH==typeof t?t*({ft:.3048,km:1e3,mi:1609.344}[e.unit]||1):0,G=e=>e.$slug+"#"+function(e){const t=Array[bR]({length:64},(e,t)=>Math.floor(4294967296*Math.abs(Math.sin(t+1)))>>>0),n=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21],a=Array[bR](String(e),e=>255&e.charCodeAt(0)),i=8*a[aa]
for(a[aQ](128);a[aa]%64!=56;)a[aQ](0)
for(let e=0;e<8;e++)a[aQ](e<4?i>>>8*e&255:0)
let r=1732584193,o=4023233417,s=2562383102,l=271733878
for(let e=0;e<a[aa];e+=64){const i=Array[bR]({length:16},(t,n)=>a[e+4*n]|a[e+4*n+1]<<8|a[e+4*n+2]<<16|a[e+4*n+3]<<24)
let c=r,f=o,u=s,m=l
for(let e=0;e<64;e++){const a=e>>4,r=0===a?e:1===a?(5*e+1)%16:2===a?(3*e+5)%16:7*e%16,o=c+(0===a?f&u|~f&m:1===a?m&f|~m&u:2===a?f^u^m:u^(f|~m))+t[e]+i[r]|0,s=n[4*a+e%4]
c=m,m=u,u=f,f=f+(o<<s|o>>>32-s)|0}r=r+c|0,o=o+f|0,s=s+u|0,l=l+m|0}return[0,8,16,24].map(e=>(r>>>e&255).toString(16).padStart(2,"0"))[a9]("")}(e[ai])[aT](0,8)
function K(e,t,n,a){const i=e[ag],r=i[az](e=>e[ah]),o=He(e)&&e.map[a2][an],s=y(e)
return t[ac](e=>r&&ad!==e[aq]&&i[aD](t=>{if(!f(t,e)||t[ah]||b(s,t))return!1
const i=t[a8]?.[r[ab]]
return i>=0?H({value:i,unit:o?o.unit:a})>Math.max(60,2.5*H(o)):n&&t[aS]&&r[aS]&&c(t[aS])!==c(r[aS])})).map(e=>e[ab])}const Z=(e,t)=>"string"==typeof t&&t.trim()&&(c(e[ab])+a6)[aZ](c(t).trim()+a6)
function U(e,t,n){const a={...e.i,...ie(t)}
return a[ar]&&!t[ar]&&a[ar][aD](e=>!e.of&&!n[aD](t=>f(t,e)||Z(t,e[ab])))&&delete a[ar],a}async function X(e){if(z[aj](e[bD])||e[ax]>300)return!0
let t=null
try{t=await e.map()}catch(e){t=null}if(!t||!t.ownMap)return!1
const n=H(t.size)
return H(t[a2]&&t[a2].squareSize)>2||aH!=typeof e[ax]&&n>300}let Y=null
async function Q(game){if(Y)return Y
let e=[]
try{e=await game.files("Lore").getMany(["Index - Places 1","Index - Places 2"])}catch(t){if(t&&bl===t.code)throw t
e=[]}return Y=e[a5](e=>[...String(e&&e.content||"").matchAll(/^- place \| (.+?) \[([^\]]+)\] \| (?:[^|\n]*;)?([^|;\n]+?) \|/gm)]),Y}const ee=async(game,e)=>{for(const t of["Location","Ship Compartment"])try{const n=await game.files(t).get(e)
if(n)return n}catch(e){}return null},te=e=>[e[af],e[ab],e[ak]][a9](bE),ne=e=>{const[t,n,a]=String(e)[bd](bE)
return{referenceId:t,name:n,fileTypeSlug:a}},ae=e=>(e[ag]||[])[ac](e=>!e[ah]).map(e=>({name:e[ab],...e[aB]?{f:te(e[aB])}:e.of?{o:te(e.of)}:{},...e.what&&!e[aB]?{what:e.what}:{},...e[aq]?{side:e[aq]}:{},...!e[aB]&&e[aI]&&Object.keys(e[aI])[aa]?{details:e[aI]}:{},...e[ap]?{hidden:e[ap]}:{},...e.out?{out:e.out}:{}})),ie=e=>Object[aE]([ar,ba,"orders","ambushed",bS][ac](t=>null!=e[t]&&!1!==e[t]).map(t=>[t,e[t]]))
async function re(e){let t=null
try{t=await e.map()}catch(e){t=null}return t&&t.ownMap?t:null}const oe="Battleground"
async function se(game,e,t,n,a){const i=await game.files("Location").get(oe),r=i&&await re(i)
if(!r)return null
const o=(e[ag]||[])[ac](e=>!e.out)[aa],s=n&&n.size?H(n.size):0,l=s&&s<=300?Math.max(20,Math[bH](s)):Math.max(20,Math.min(100,20+6*o)),c=Object[aE]((r.pins||[]).map(e=>[e.id,null]))
return await i[bJ]({image:n&&n[bK]?n[bK]:null,size:{width:l,unit:"m"},grid:{squareSize:2,unit:"m",measurement:bL},...Object.keys(c)[aa]?{pins:c}:{}}),await i[a3]({combat_scale_m:l,description:a}),i}let le=!1
const ce={Village:"Village Street",Town:"Town Street",City:"City Street"},fe={Fortress:"Fortress Yard",Ruins:"Ruins"},ue=(e,t,n)=>{const a=c(e)
let i=null,r=-1,o=!1
if(a)for(const[e,s,l]of n)if((aS!==l||t)&&("weak"!==l||!i&&!/\b(stairs?|steps|staircases?|ropeways?|pads?|lifts?|ledges?)\b/[bu](a)))for(const t of a.matchAll(s)){const n=t.index+t[0][aa];("land"===l?!o:!o&&n>r)&&(r=n,i=e,o="land"===l)}return i},me=/\b(interior|inside|rooms?|halls?|cells?|corridors?|chambers?|dungeons?)\b/,de=e=>ce[e[bD]]||(bT===e[bD]&&me[bu](c(e[ab]))?bq:fe[e[bD]])||null
async function pe(game,e,t){const n=e[ag],a=(t.p||[]).map(e=>c(e[ab])),i=n[ac](e=>!e[ah]&&!e[aB]&&!a[aj](c(e[ab]))),r=[],o={}
for(const e of t.p||[]){const t=e.f?ne(e.f):null,a=e.o?ne(e.o):null
if(n[aD](n=>f(n,e)||t&&n[aB]&&n[aB][af]===t[af]))continue
const s=t?-1:i[bM](t=>(t[aq]||null)===(e[aq]||null)&&(!a||t.of&&t.of[af]===a[af]))
if(s>=0){i.splice(s,1)
continue}const{out:l,f:c,o:u,name:m,...d}=e
r[aQ](t?{file:t,...d[aq]?{side:d[aq]}:{},...d[ap]?{hidden:d[ap]}:{}}:{name:m,...a?{of:a}:{},...d}),l&&(o[m]={out:l})}for(let e=0;e<r[aa]&&e<30;e+=10)await p(game,{arrive:r[aT](e,e+10)})
return Object.keys(o)[aa]&&await p(game,{people:o}),r[aa]}async function he(game,e,t,n){if(!t||ao!==e[aq]||e.out||e[ah])return!1
const a=a7===t[ak]
return!(!a&&a$!==t[ak])&&(void 0===n&&(n=await game.files(a?"NPC":bN).get(t)),a?!n?.[aJ]:n?.noncombatant)}async function ge(game,e){const t=y(e),n=function(e,t=y(e)){const n=[],a=new Map
for(const i of e[ag]||[]){const e=Me(i,t)
if(!(i.out||i[ap]&&bb!==i[ap].how||ao!==e&&ad!==e))if(i.of&&!i[aB]){const t=e+bE+(i.of[af]||i.of[ab])+bE+i[ab][a4]()[av](i[aI]?.leader?"":/ \d+$/,""),r=a.get(t)
if(r){r[aA]++
continue}const o={name:i[ab],of:i.of[ab],count:1,side:e}
a.set(t,o),n[aQ](o)}else n[aQ]({name:i[ab],side:e})}for(const e of n)e[aA]>1||delete e[aA]
return n}(e,t),a=new Map(e[ag].map(e=>[e[ab],e])),i=n.map(e=>a.get(e[ab]))[ac](e=>e[aB]&&ao===e[aq]&&!e[ah]&&!b(t,e)),r=new Set
for(const e of[bN,"NPC"]){const t=i[ac](t=>t[aB][ak]===c(e))
if(!t[aa])continue
const n=await game.files(e).getMany(t.map(e=>e[aB]))
for(const[e,a]of t[aF]())await he(game,a,a[aB],n[e])&&r.add(a[ab])}return n[ac](e=>!r.has(e[ab]))}const we=e=>"update("+JSON[aL]({edits:[{id:"current-state",op:"set",field:aY,value:e}]})+")"
async function ye(game,e,t){const n=e=>e.map&&!e.map[a2]&&!e.map[br],a=t[ay]!==oe&&n(e)&&await re(t)
return a&&(a[a2]||await Ie(game))&&n(await Fe(game))?(ye.on=a[bK],!0):ye.on=null}async function be(game,e,{named:t=[],...n}){await je(game)
const a=await Pe(game,e,!1,n)
if(a.next_call||a.done)return a
const l=await o(game,J),m=await(async game=>{const e=await o(game,"Fight spot")
return e&&(game.currentTurn||0)-(e.n||0)<=2?e:null})(game),d=e[aY]&&e[aY][aB]?await game.currentLocation():null,g=d&&"Sea"!==d[bD]?null:await async function(game){const e=await o(game,"Sail voyage"),t=e&&e[bI]&&await game.files("Ship").get(e[bI])
if(!t)return null
const n=await re(t)
return{ship:t,map:n,deck:Boolean(n)&&!await X(t)}}(game),w=g&&g.deck?g[bI]:null,y=m&&d&&d[ai]!==m[bR]&&(d[ai]===m.to||m.n===(game.currentTurn||0)),b=g||d&&function(e,t){const n=He(e)?e.map[a2]:null,a=n?H(n[an]):0,i=aH==typeof t[ax]?t[ax]:a*(n?n[bt]:0)||null
return z[aj](t[bD])||a>2||i>300}(e,d),M=d&&!He(e)&&(await re(d))?.size?.unit
if(!(b||d&&await ye(game,e,d)&&!y)){if(l&&await s(game,J,null),m&&d&&d[ai]===m[bR])return{input:U(m,n,e[ag])}
if(!y)return{}
e=await async function(game,e,t,n){const a=await o(game,_e)
if(!a||a.at!==t.to||t[ab]!==oe)return e
const i=k(e),r=[][aU](n[ar]||[],(t.i||{})[ar]||[]),l=(e[ag]||[])[ac](e=>!e[ah]&&(!e[aB]||ad===e[aq])&&!i.has(c(e[ab]))&&a.p[aD](t=>c(t)===c(e[ab]))&&((e=>(t.p||[])[aD](t=>f(t,e)))(e)||!r[aD](t=>f(t,e)))).map(e=>e[ab])
return l[aa]&&await p(game,{leave:l}),await s(game,_e,null),l[aa]?await h(game):e}(game,e,m,n)
const a=n[ar]||m.i?.[ar],i=k(e),u=e=>a?.[aD](t=>f(t,e)||c(t[ab])===c(e[ab][av](/ \d+$/,""))),g=m.bk&&m[ab]===oe&&a?.[aa]&&e[ag][aD](e=>e[ah]&&u(e))&&(!m.p[aD](e=>ad===e[aq]&&!e.out)||m.p[aD](e=>ad===e[aq]&&!e.out&&u(e))),w=[...t,...(n.orders||m.i?.orders||[])[a5](e=>[e[ab],String(e[bw])[av](/^\w+[\s:]*/,"")])],b=e=>m.far?.[aj](e[ab])&&!w[aD](t=>Z(e,t)),M=[],S=[]
for(const e of m.p||[])(m.bk&&e.out||m.bk&&!i.has(c(e[ab]))&&!u(e)&&(b(e)||g||await he(game,e,e.f&&ne(e.f)))?S:M)[aQ](e)
await pe(game,e,{...m,p:M})
const v=await je(game),x=M.map(e=>String(e.f||"")[bd](bE)[0]),_=(e,t)=>t.at===m[bR]&&x[aj](e)
Object[aF](v)[aD](([e,t])=>_(e,t))&&await r(game,a_,Object[aE](Object[aF](v).map(([e,t])=>[e,_(e,t)?{...t,at:m.to}:t]))),m[ab]===oe&&await ke(game,m.sq,m.g,m.m,!0)
const $=await h(game),j=U(m,n,$[ag])
return m[ab]===oe&&!m.g&&$[ag][b0](e=>m.sq?.[e[ab]])&&new Set($[ag].map(e=>m.sq[e[ab]])).size===$[ag][aa]&&(j[bS]=!0),m.bk&&await s(game,xe,{back:m.bk,id:m.b,name:m.bn,at:m.to,sq:m.sq,m:m.m,n:game.currentTurn||0,f:ae($)[ac](e=>ad===e[aq]),...S[aa]?{d:S}:{}}),{input:j,moved:m.to,left:S[ac](e=>b(e)&&ao===e[aq]).map(e=>e[ab])[a9](a0),...a?.[aa]&&{listed:!0}}}const S=d?d[ai]:"sea"
if(!(m&&m[bR]===S||n[ar]||n[ba]||(e[ag]||[])[aD](e=>!e.out&&!e[ap]&&ad===e[aq]))){const e=am,t=game.currentTurn||0
return await i(game,"No foe")===t&&u(e),await r(game,"No foe",t),{next_call:e}}let v=m&&m[bR]===S?{name:m[ab],id:m.id,to:m.to,g:m.g}:null
if(!v){le=!1,Y=null
const t=w||await async function(game,e,t,n){if(!t)return n?se(game,e,n[bI],n.map,bx+n[bI][ay]+", where a fight broke out at sea."):null
if("Sea"===t[bD])return se(game,e,0,n?n.map:null,(n?bx+n[bI][ay]:"Open water")+bz+t[ay]+aX)
const a=e[ag][az](e=>e[ah]&&e[aS])||e[ag][az](e=>e[ah])||e[ag][az](e=>e[aS]),i=c([e.purpose,a&&a[aS]][ac](Boolean)[a9](a6))
let r=t
const o=(await async function(game,e){return(await Q(game))[ac](t=>t[3]===e.$slug&&t[2]!==e.$slug).map(e=>({name:e[1],slug:e[2]}))}(game,t))[ac](e=>i[aj](c(e[ab]))||i[aj]((e=>c(e[ab][aj](": ")?e[ab][bd](": ")[aT](1)[a9](": "):e[ab]))(e))).sort((e,t)=>t[ab][aa]-e[ab][aa])[0],s=o?await ee(game,o.slug):null
if(a&&a[aS]&&!s){let e=[]
try{e=(await t.map()||{}).areas||[]}catch(t){e=[]}const n=e[az](e=>e&&e[aB]&&c(e[ab])===c(a[aS])),i=n&&await ee(game,n[aB])
if(i&&!await X(i)&&await re(i))return await Ie(game,i),i}if(s)if(await X(s))r=s
else if(await re(s))return await Ie(game,s),s
const l=a&&a[aS]?String(a[aS]).trim()[aT](0,40):"",f=l&&c(l)!==c(r[ay])?l+" in "+r[ay]:r[ay],u=r===t&&[bU,bF][aj](t[bD])?await async function(game,e){const t=(await Q(game))[az](t=>t[2]===e.$slug)
return t&&t[3]!==e.$slug?ee(game,t[3]):null}(game,t):null,m=r!==t?t:u,d=r===t&&ye.on?null:await async function(game,e,t){const n=await game.files("Lore").get("Script Data - Battle Ground Words"),a=((e,t,n)=>{const[a,i]=t
return(t[aD](t=>t&&c(t[ab])===c(String(e||"").trim()))?null:ue(e,!0,n))||de(a)||(i&&ce[i[bD]]&&[bU,bF][aj](a[bD])?ue(a[ab],!1,n):null)||(i?bT===i[bD]&&me[bu](c(a[ab]))?bq:de(i):null)})(e,t,JSON.parse(n?.content||"[]").map(([e,t,n])=>[e,new RegExp(t,"g"),n]))
if(!a)return null
let i=null
try{i=await game.files("Lore").get("Script Data - Battle Ground - "+a)}catch(e){if(e&&bl===e.code)throw e
i=null}const r=i&&i[bK]&&("string"==typeof i[bK]?i[bK]:i[bK].url)
return r?{image:{url:r},size:{width:60,unit:"m"},words:a+" ground"}:null}(game,l,m?[{name:r[ay],type:r[bD]},{name:m[ay],type:m[bD]}]:[{name:t[ay],type:t[bD]}])
let p=d
if(!p)try{p=r===t?await t.map():await re(r)||await t.map()}catch(e){p=null}return le=r===t&&!d,se(game,e,0,p,(d?d.words:"Open ground")+" at "+f+aX)}(game,e,d,g)
if(!t)return l&&await s(game,J,null),{}
v={name:t[ay],id:G(t),to:t[ai],g:le&&He(e)?[e.map[a2][bt],e.map[a2].rows]:null}}const x=He(e)?e.map[a2]:null,_=x?Object[aE]((e[ag]||[])[ac](e=>e[an]).map(e=>[e[ab],/^[A-Z]+\d+/[bG](e[an])?.[0]])[ac](e=>e[1])):{},$=ae(e)
return await s(game,J,{from:S,to:v.to,name:v[ab],id:v.id,n:game.currentTurn||0,p:$,far:[...m?.[bR]===S&&m.far||[],...K(e,$,b,M)],i:{...m&&m[bR]===S?m.i:{},...ie(n)},sq:_,m:x?H(x[an]):0,g:v.g,...!d&&!g||w?{}:{b:G(d||g[bI]),bn:(d||g[bI])[ay],bk:(d||g[bI])[ai]}}),{next_call:we(v.id),again:R+"who fights and starts the fight. "+W+a6+v[ab]+" is the close-up map of the ground the fight is on. Keep the scene there until the fight ends."}}async function ke(game,e,t,n,a){const i=await h(game)
if(!He(i)||!e)return
const{columns:r,rows:o}=i.map[a2],s=i[ag]||[],l=s[az](e=>e[ah]),c=l&&$(e[l[ab]]),f=(e,t)=>Math.max(1,Math.min(t?o:r,Math[bH](e))),u=a?c&&t?[f(.5+(c[0]-.5)*r/t[0],0),f(.5+(c[1]-.5)*o/t[1],1)]:[Math.ceil(r/2),Math.ceil(o/2)]:c,m=a?(n||2)/(H(i.map[a2][an])||2):1,d={},g=a?s[ac](t=>ad===t[aq]&&!$(e[t[ab]])).map(e=>e[ab]):[],w=s[ac](t=>!g[aj](t[ab])&&($(e[t[ab]])||u)).sort((e,t)=>t[ah]-e[ah]),y=await A(game,{...i,people:s[ac](e=>!w[aj](e))})
for(const n of w){const i=$(e[n[ab]])
if(!a&&i){d[n[ab]]={to:y(j(...i))}
continue}const s=i&&c?[i[0]-c[0],i[1]-c[1]]:[0,0],l=Math.max(Math.abs(s[0]),Math.abs(s[1])),p=l?Math.max(1,(l-1)*m)/l:0
if(a&&!t&&l>1){const t=w[az](t=>{const a=d[t[ab]]&&t[aq]===n[aq]&&$(e[t[ab]])
return a&&1===Math.max(Math.abs(i[0]-a[0]),Math.abs(i[1]-a[1]))})
if(t){const a=$(e[t[ab]]),r=$(d[t[ab]].to)
d[n[ab]]={to:y(j(...r.map((e,t)=>f(e+i[t]-a[t],t))))}
continue}}const h=[s[0]*p,s[1]*p]
let g=1
for(const e of[0,1]){const t=h[e]>0?(e?o:r)-u[e]:u[e]-1
Math.abs(h[e])>t&&(g=Math.min(g,t/Math.abs(h[e])))}d[n[ab]]={to:y(j(f(u[0]+h[0]*g,0),f(u[1]+h[1]*g,1)))}}try{w[aa]&&await p(game,{people:d})}catch(e){if(aG!==e.code)throw e}g[aa]&&await I(game,await h(game),g)}const Me=(e,t)=>e[ah]?ao:e[aq]||(!e[ap]&&b(t,e)?ao:null)
async function Se(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[aY]?.[aB]?.[af]&&(await i(game,bm)||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}function ve(e,t,n,a){const i=e[ag][az](e=>e[ah])
!i?.out||n[aD](e=>ao===e[aq])||a[aD](n=>{const a=ze(e,n[ab])
return a?!a.out&&ao===Me(a,t):ao===n[aq]||b(t,n)})||u("Nothing was started: nobody of the crew is standing. "+i[ab]+" is out ("+i.out+"). Awake in the story: set "+i[ab]+"'s out to null with update(), then run Fight. Else play the scene.")}const xe="Fight return",_e="Battleground left",$e=async(game,e,t)=>{t&&t[aa]&&await s(game,_e,{at:e.at,p:t.map(e=>e[ab]||e)})}
async function je(game){const e=await i(game,a_)||{},t=game.currentTurn||0,n=Object[aE](Object[aF](e)[ac](([,e])=>t-(e.n||0)<=20))
return Object.keys(n)[aa]!==Object.keys(e)[aa]&&await r(game,a_,Object.keys(n)[aa]?n:null),n}const qe=(e,t)=>n=>{const a=c(n),i=e=>c(e[ab])[aZ](a+a6)
return e[az](e=>c(e[ab])===a)||t&&e[az](e=>!e.out&&i(e))||e[az](i)}
async function Te(game,e,{hp:t,...n}){const a=e[ag],i=qe(a,!0),r=i(n[aK]),o=Boolean(r&&r[ah]),s=e=>({text:"The declared attack is not made: "+e+". "+(o?n[aK]+" chooses anew.":"")})
if(!r||r.out)return s(n[aK]+bV+(r&&r.out||"not here"))
const l=e=>ad===r[aq]?e[ah]||ao===e[aq]:ad===e[aq],f=e=>!e[ap]||bb===e[ap].how,u=(e,t)=>e?e.out?e[ab]+bV+e.out:f(e)?l(e)?null:e[ab]+" is no foe now":e[ab]+" is out of sight":t+" is not here",m=[n[aC],...n[aR]||[]][ac](Boolean),d=m[aa]?m:a[ac](e=>!e.out&&f(e)&&l(e)).map(e=>e[ab])
if(!m[aa]&&1!==d[aa])return s(d[aa]?"it names no target and "+d[aa]+" foes stand":"no foe stands")
const p=e=>e.map(e=>({p:i(e),why:u(i(e),e)})),h=p(d),g=p(n.leaps||[]),w=h[ac](e=>!e.why).map(e=>e.p[ab]),y=h[aU](g)[ac](e=>e.why).map(e=>e.why)
if(!w[aa])return s(y[a9](a0))
if(o){let a,i=await game.playerCharacter()
try{a=((e,t,n,a=Ne(t).trim(),i=e=>Ne(e[ab])[av](/\s*\(.*\)$/,""))=>{for(const r of[e[ac](n),e])for(const e of[e=>Ne(e.key)===a||Ne(e[ab])===a,e=>i(e)===a,e=>i(e)[bd](": ").pop()===a,e=>(a6+Ne(e[ab])+"| "+i(e)+bE)[aj](a6+a+bE)]){const n=a?r[ac](e)[ac]((e,t,n)=>n[bM](t=>Ne(t[ab])===Ne(e[ab]))===t):[]
if(n[1])throw new Error('"'+t+'" fits '+n.map(e=>e[ab])[a9](" and ")+". Nothing was used. Send one of these names.")
if(n[0])return n[0]}})(i.technique_view||[],n[bi],e=>/damage|weaken/[bu](e.core))}catch(e){return s(e.message[av](/\. Nothing was used\..*/,""))}a&&(n[bi]=a[ab])
const o=((Be(e)[aM][az](e=>bW===e[a1])||{})[aF]||[])[az](e=>e.ref&&c(e.ref[ab])===c(r[ab])),l=o&&o[aM][az](e=>"Attack"===e[a1])
if(l&&!l[bv])return s("their Attack action is spent")
if(a&&(a[bO]||0)>(i[bO]||0))return s(a[ab]+" needs "+a[bO]+" Stamina and "+(i[bO]||0)+" is left")
if(t>0&&t-i.hp>=t/2)return{ask:!0,note:"You had "+t+" Health when you declared "+n[bi]+bz+w[a9](a0)+", now "+i.hp+". Press it below, or choose something else.",text:r[ab]+" had "+t+" Health when they declared the attack, now "+i.hp+". It is not made yet: their card asks whether they still want it."}}const{defender:b,targets:k,leaps:M,...S}=n,v=g[ac](e=>!e.why).map(e=>e.p[ab])
return{go:!0,a:{...S,attacker:r[ab],defender:w[0],...w[aa]>1?{targets:w[aT](1)}:{},...v[aa]?{leaps:v}:{}},text:y[aa]?"Left out of the declared attack: "+y[a9](a0)+bX:null}}async function Pe(game,e,t,n){const a=t&&await Se(game,e)
if(a&&!0!==a){const t=e[ag][az](e=>!e[ah]&&ad===e[aq]&&e[aB]?.[af]===a)
t&&await p(game,{people:{[t[ab]]:{side:"neutral"}}}),await r(game,bm,!0)}const l=await o(game,xe),u=e[aY]?.[aB]?.[af],m=game.currentTurn||0
if(!l)return{}
const d=u===l.at,h=(e,t)=>(e||[])[aD](e=>f(e,t))
if(t){if(!d)return await $e(game,l,l.f),await s(game,xe,null),{}
const t=ae(e),n=(e[ag]||[])[az](e=>e[ah]),a=l.lost||n&&n.out&&!t[aD](e=>ao===e[aq]&&!e.out)&&t[aD](e=>ad===e[aq]&&!e.out),r=await i(game,aw)||{},o=t[ac](e=>a||ad!==e[aq]||e.out),c=(l.f||[])[ac](e=>!h(t,e)).map(e=>({...e,out:e.out||bY}))
await s(game,xe,{...l,f:null,lost:a,p:o[aU](c,(l.d||[])[ac](e=>!h(o,e)&&!h(c,e))),s:t[ac](e=>!h(o,e)).map(e=>e[ab]),l:t.map(e=>e[ab]),w:t[ac](e=>!h(o,e)&&(e.f||r[e[ab]])).map(e=>e[ab]),n:m,c:1})}else{if(!l.c)return!d&&m-(l.n||0)>2&&(await $e(game,l,l.f),await s(game,xe,null)),{}
if(d&&(n[ar]||n[ba]||(e[ag]||[])[aD](e=>!(ad!==e[aq]||e.out||e[ap]||h(l.p,e)||(l.s||[])[aD](t=>c(t)===c(e[ab]))))))return await s(game,xe,{...l,lost:!1,c:0,p:null,s:null,f:ae(e)[ac](e=>ad===e[aq])}),{}}if(d)return{next_call:we(l.id),again:R+"from the fight back to where they stood in "+l[ab]+". "+W}
if(await $e(game,l,l.l),await s(game,xe,null),u!==l.back||m-l.n>2)return{}
await pe(game,e,l),await ke(game,l.sq,null,l.m,!1)
const g=l.p[aD](e=>e.out&&ad===e[aq]),w=l.lost,y=(l.s||[])[aa]
return{done:"Everyone from the fight is back in "+l[ab]+" where they stood before it."+(g?" The beaten lie there.":"")+(w?" The foes who won stand over the downed party.":"")+(y?" Foes still standing stayed behind: "+l.s[aT](0,6)[a9](a0)+bX:"")+((l.w||[])[aa]?" Still in the story: "+l.w[aT](0,4)[a9](a0)+". Bring them in by their file when it meets them again.":"")}}async function Ie(game,e){try{if(e||=await game.currentLocation(),!e||"function"!=typeof e[bJ])return null
const t=await e.map()
if(!t||!t.ownMap||t[a2])return null
const n={m:1,ft:.3048,km:1e3}[t.size&&t.size.unit],a=aH==typeof e[ax]&&e[ax]>0?e[ax]:0,i=Math.min(300,Math.max(10,2*Math[bH]((a||n&&t.size.width*n||60)/2)))
return await e[bJ]({size:{width:i,unit:"m"},grid:{squareSize:2,unit:"m",measurement:bL}}),e[ay]+" now has a 2 m square grid, "+i+" m across."}catch(e){return null}}const Ne=c,Ce=e=>{const t=/^([A-Z]+)(\d+)/[bG](e&&e[an]||"")
return t?[t[1][bd]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let Oe=0
const Ee=e=>/^f/i[bu](e)?6.56:/^km/i[bu](e)?.002:2
async function Fe(game){const e=JSON.parse(JSON[aL](await game.currentState.get())),t=e.map&&e.map[a2]&&e.map[a2][an]
return Oe=t&&t[bv]?Ee(t.unit):0,e}function Le(e,t,n){if(Oe)return e/Oe
const a=Ce(t),i=Ce(n),r=a&&i?Math.hypot(a[0]-i[0],a[1]-i[1]):0,o=r>=2?e/r:1.5
return o>=3.3?e/6.56:o<.2?500*e:e/2}const Ae="Valor combat",Be=e=>(e&&e[bc]||[])[az](e=>e[ab]===Ae),De=e=>{const t=e&&e[aI]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[bG](n??"")
return aH==typeof n?n:a?+a[1]:null},Ve=e=>e[aY]?.[aB]?.[af]||e[aY]?.[ab]||JSON[aL](e.travel||null)
async function Re(game,e,t){const n=await i(game,"Cleared Flunkies")
return n?.[aY]===Ve(e)&&n.fight===(e=>e?.[aM][az](e=>bZ===e[a1])?.text||"legacy")(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const We=e=>"No Character or Monster file called "+e+(/^marine$/i[bu](e)?'. Set fighters[].of to "Marine Sentry", keeping names and count. Retry.':'. Run Fight again with fighters: [{name: "'+e+'", of: "<the Character or Monster file it is one of>"}]. Generic troops include Bandit and Town Guard.'),ze=(e,t)=>{const n=Ne(t),a=e[ag]||[]
return a[az](e=>Ne(e[ab])===n)||a[az](e=>Ne(e[ab])[aZ](n+a6)&&/^\d+$/[bu](e[ab][aT](n[aa]+1)))||a[az](e=>Ne(e[ab])[aZ](n+a6))}
async function Je(game,e,t){const n=ze(e,t)
if(!n||!n[aB]||a7!==n[aB][ak])return null
let a
try{const e=await game.files("NPC").get(n[aB])
a=e?.[aJ]&&await game.files("Monster").get(e[aJ])}catch(e){}return(a||await game.files("Monster").get(n[ab]))?.[ay]||bP}const He=e=>Boolean(e.map?.[a2]&&!e.map[br])
async function Ge(game,e,t,n,a,i,r){if(!He(e))return!1
const o=y(e),s=r||(b(o,{name:t},n[ay])?ao:ad),l=(e[ag]||[])[az](e=>!e.out&&e[an]&&(e[ah]?ao:e[aq])===s)
return await game.currentState.update({arrive:[{...a||i>1&&al===n[au]&&aJ===n[bf]?{name:t,of:n}:{file:n},side:s,...l?{at:{beside:l[ab]}}:{}}]}),!0}function Ke(e,t){const n=Math.ceil((50+5*e.attributes.strength+10*e.attributes.guts+10*e[bg]+(e.stat_mods?.max_health||0))/2)
return{leader:n,hp:t??n}}function Ze(e,t,n,a){if(aV===t[aO]||aV===t.vital_status)throw new Error(a[ab]+aW)
if(a.of||aH!=typeof t.hp||t.hp>0)return!0
if(n?.[ah]||b(y(e),a,t[ay]))throw new Error(t[ay]+" is down ("+t.hp+"/"+t[bA]+" Health). Tell the player they need rest first.")
return!1}const{SHOVES:Ue,LAND:Xe,colName:Ye}=(()=>{const e=e=>!/ moved/[bu](e.note)&&/(?:^| )(rp|ram|rush)(\d+)(<?)(?= |>|$)/[bG](e.note)
async function n(game,e){const t=e.map
if(!t?.[a2]||t[br])return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.[a2])return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}const i=new WeakMap,r=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])),o=(e,t,n)=>{const a=[t[0]-.5,t[1]-.5],i=[n[0]-.5,n[1]-.5]
return e.walls[aD](e=>(e.points||[e[bR],e.to]).map(e=>[e.col,e.row])[aD]((e,t,n)=>t&&r(a,i,n[t-1])*r(a,i,e)<=0&&r(n[t-1],e,a)*r(n[t-1],e,i)<=0))},s=e=>{const t=e.map&&e.map[a2]&&e.map[a2][an]
return t&&t[bv]?t[bv]/Ee(t.unit):function(e){for(const t of e[ag])for(const n of e[ag]){const e=t!==n&&t[a8]?t[a8][n[ab]]:null,a=Ce(t),i=Ce(n),r=a&&i?Math.hypot(a[0]-i[0],a[1]-i[1]):0
if(aH==typeof e&&r>=2)return Le(e,t,n)/r}return null}(e)},l=e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t},c=e=>l(e[0])+e[1],f=e=>({col:e[0]-1,row:e[1]-1}),u=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),m=(e,t,n,a)=>{const r=t[ag][az](e=>e!==n&&e[an]&&String(Ce(e))===String(a))
return a[0]<1||a[1]<1||a[0]>(e[a2][bt]||999)||a[1]>(e[a2].rows||999)?"the map's edge":((e,t)=>((e,t)=>(e.terrain[az](e=>(e=>bC===e.kind||bj===e[b_])(e)&&(e=>{let t=i.get(e)
if(!t){i.set(e,t=new Set)
for(const n of e.squares||[]){const[e,a=e]=n[bd](":").map(e=>Ce({square:e}))
for(let n=e[0];n<=a[0];n++)for(let i=e[1];i<=a[1];i++)t.add(n+","+i)}}return t})(e).has(t[0]+","+t[1]))||{})[ab])(e,t))(e,a)||(r?r[ab]+" stands on "+c(a):"")},d=(e,t)=>{const[n,a=n]=String(e?.[an]||"")[bd]("–").map(e=>Ce({square:e})),i=[]
for(let e=0;e<=(n?a[0]-n[0]:0);e++)for(let r=0;r<=(n?a[1]-n[1]:0);r++)i[aQ]([t[0]+e,t[1]+r])
return i},p=(e,t,n,a)=>d(n,a).map(a=>m(e,t,n,a))[az](Boolean)||"",h=(e,t)=>({...e,people:e[ag][a5](e=>e!==t&&Ce(e)?d(e,Ce(e)).map(t=>({...e,square:c(t)})):[e])})
function g(e,t,n,a,i){const r=[t]
let s=null
for(let l=1;l<=a&&!s;l++){const a=t.map((e,t)=>Math[bH](e+n[t]*l)),c=r[r[aa]-1]
String(a)!==String(c)&&(s=o(e,c,a)?"a wall":i(a),s||r[aQ](a))}return{cs:r,hit:s}}async function w(game,n,i){const r=Be(n),o=r?.[aM][az](e=>"Moves used"===e[a1]),l=s(n),m=[],d={}
if(!i||!o)return m
const w=o[b1][aa]>=16&&await async function(game,e){const n=(e=>e?.[az](e=>bZ===e[a1])?.text||"legacy")(e),a=(await t(game))?.fight?.moves
return{id:n,rows:a?.id===n?a.rows:[]}}(game,r[aM]),y=e=>n[ag][az](t=>t[ab]===e),b=t=>{const a=e(t),r=/^R\d+ (.+?)(?: \+\d+)? → (.+?): /[bG](t.text)
if(!a||!r)return t
const o=y(r[1]),s=y(r[2]),w=Ce(o),b=Ce(s)
if(w&&b&&!s.out){const e=h(n,s),{cs:t,hit:r}=g(i,b,[0,1].map(e=>(b[e]-w[e])/u(w,b)*(a[3]?-1:1)),Math[bH](a[2]/l),t=>p(i,e,s,t)[av](/ stands on .*/,"")),y=t[t[aa]-1],k=t[aa]-1
k&&(d[s[ab]]={to:f(y)}),k&&"ram"===a[1]&&!o.out&&(d[o[ab]]={to:f(t[k-1])}),m[aQ](s[ab]+bV+(a[3]?"pulled":"pushed")+a6+k+" square(s)"+(k?" to "+c(y):"")+(r&&!a[3]?", into "+r+" (slamming damage: the GM's call)":"")+bX)}return{...t,note:t.note+" moved"}}
w&&w.rows[aD](e)&&await a(game,"fight","moves",{...w,rows:w.rows.map(b)})
const k=o[b1].map(b),M=r[aM][az](e=>"Last player end"===e[a1]),S=(M?.text||"")[bd](bE),v=d[S[1]]?.to,{name:x,..._}=r,$={trackers:{[Ae]:{..._,fields:r[aM].map(e=>e===o?{...o,items:k}:e===M&&v?{...e,text:S[0]+bE+S[1]+bE+c([v.col+1,v.row+1])}:e)}}}
try{await game.currentState.update({...$,people:d})}catch(e){if(aG!==e?.code)throw e
return await game.currentState.update($),["A shove was blocked ("+e.message+"): nobody moved."]}return m}return{colName:l,SHOVES:async(game,e)=>({said:await w(game,e,await n(game,e))}),LAND:async(game,e,{who:t,at:a,k:i})=>{const r=s(e)<=1&&await n(game,e),[o,l]=[t,a].map(t=>e[ag][az](e=>e[ab]===t&&Ce(e))),f=r&&o&&l&&function(e,t,n,a,i){const r=Ce(n),o=d(a,Ce(a)),l=[0,1].map(e=>(o[0][e]+o[o[aa]-1][e])/2),c=u(r,l),f=h(t,n),{cs:w}=g(e,r,[0,1].map(e=>(l[e]-r[e])/c),i/s(t),t=>m(e,{people:[]},n,t)),y=w[bM]((t,a)=>a&&u(r,t)>c&&!p(e,f,n,t))
return y>0?{to:w[y],n:y}:null}(r,e,o,l,i)
return f?{square:c(f.to),n:f.n}:r&&o&&l?{none:1}:{}}}})()
async function Qe(game,e,t,n,a){const i=await game.playerCharacter()
if(!i)throw new Error("Join the game to spend Valor.")
if(aV===i[aO])throw new Error("The dead cannot spend Valor.")
if(r=i,o=e.id,Boolean(o)&&((r&&r.scene_state||{}).card_marks||[])[aj]("roll:"+o))throw new Error("This roll can't be changed any more.")
var r,o
const s=i.scene_state||{},l=e.target||{},c="attack"===e[aq],f=c&&l[aB]?await game.files("Character").get(l[aB]):null
if(aV===f?.[aO])throw new Error(l[ab]+" is dead. No Valor spent.")
const u={scene_state:{...s,card_marks:(s.card_marks||[])[aU](e.id?["roll:"+e.id]:[],!c||f||a?[]:["hit:"+e[bh]+":"+(l[al]?1:0)+":"+(l.max||0)+":"+(l.person||l[ab])])}}
if("teamwork"===t){if(!(e.crew||[])[aj](n))throw new Error(n+" can't help with this roll.")
const t=await game.files("Character").get(n)
if(!t||(t[b2]||0)<3)throw new Error(n+" no longer has 3 Valor.")
return await t[a3]({valor:t[b2]-3}),await i[a3](u),"Teamwork from "+n+": hit. "+await et(game,e,f,a)}if((i[b2]||0)<3)throw new Error("Determination costs 3 Valor; you have "+(i[b2]||0)+bX)
return c?(await i[a3]({valor:i[b2]-3,...u}),"Determination: hit. "+await et(game,e,f,a)):(await i[a3]({valor:i[b2]-3,hp:Math.min(i[bA]||0,(i.hp||0)+e.refund),...u}),"Determination: the hit misses, "+e.refund+" Health back."+(e.undo&&e.undo[aa]?" Remove "+e.undo[a9](a0)+" from the Fighters row.":""))}async function et(game,e,t,n){const a=e.target,i=e.deathblow?" The hit bought with Valor cannot kill.":""
if(t){const n=Math.max((t.hp||0)-e[bh],e.deathblow?1-t[bA]:-1/0)
return await t[a3]({hp:n}),a[ab]+bo+e[bh]+" ("+n+"/"+(t[bA]||a.max)+")."+(n<=0?" They are down: mark them out.":"")+i}return(n?await n(game,e):a[ab]+(a[al]?" falls":bo+e[bh])+": Player Turn writes it when it runs next.")+i}async function tt(game,e){const t=e.target,n=await Fe(game),a=n[ag][az](e=>Ne(e[ab])===Ne(t[ab]))
if(!a||a[aB]||aV===a.out)return t[ab]+": not written."
const r=a.of&&!t.max?await game.files(nt[a.of[ak]]||"Monster").get(a.of):null
if(t[al]||r&&al===r[au])return await async function(game,e,t){const n=Be(e),a=[][aU](t||[]),r={},o=n&&a[aa]&&await i(game,aw)||{},s=a[aa]?a[ac](e=>!o[e])[aa]:1
if(n){const{name:e,...t}=n
r[bc]={[Ae]:{...t,fields:n[aM].map(e=>aA===e.kind&&aN===e[a1]?{...e,value:Math.max(0,(e[bv]||0)-s)}:e)}}}return a[aa]&&(r[ag]=Object[aE](a.map(e=>[e,{out:bY}]))),(r[bc]||r[ag])&&await game.currentState.update(r),n}(game,n,a[ab]),a[ab]+" falls."
const o=t.max||r&&r[bA]||0,s=(De(a)??o)-e[bh]
return await game.currentState.update({people:{[a[ab]]:{details:{hp:s},out:s<=0?bY:null}}}),a[ab]+bo+e[bh]+" ("+s+"/"+o+(s>0?").":", down).")}const nt={character:"Character",monster:"Monster"},at="f5x"
async function it(game,e="Run Fight."){throw new Error((await t(game))?.fight?.now?.handoff===game.currentTurn?"Wait for the player.":e)}async function rt(e,t,n,a){if(!a&&e.by!==at)return it(t.game)
const i=t.game,r=i.currentState,o=[0,0,0],s=new Map,game={currentState:{get:()=>r.get(),turnOrder:()=>r.turnOrder(),update:(...e)=>(o[0]++,r[a3](...e))},files:e=>{const t=i.files(e)
return{get:async(n,a)=>{const i=!a&&n&&e+bE+(n[af]||n.slug||n[ab]||n),r=i&&s.get(i)
if(r)return r
o[1]++
const l=await t.get(n,a)
return i&&l&&s.set(i,l),l},getMany:(e,...n)=>(o[1]+=(e||[])[aa]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(o[2]++,i.roll(...e)),playerCharacter:async()=>{const e=s.get("pc")||(o[1]++,await i.playerCharacter())
return e&&s.set("pc",e),e},currentLocation:()=>(o[1]+=2,i.currentLocation()),get currentTurn(){return i.currentTurn}},l=await n(e,{...t,game,spent:o})
return a||!l||"object"!=typeof l||Array.isArray(l)?l:{...l,spent:o}}async function ot(game,e,{name:t,of:n,count:a,side:s},d){const k=Be(e)
k||u("No fight is running. Run Fight with no input.")
const M=k[aM][az](e=>bw===e.kind),$=e=>c(e[ab])===c(t),j=M?.[aF]?.[aD]($),q=()=>{u(t+" is already in the Turn order. Nothing was changed; go on with the fight.")}
j&&!a&&q()
const T=ze(e,t)
if(!T&&He(e)){const n=await o(game,xe)
if(n?.at&&n.at===e[aY]?.[aB]?.[af]&&n.d?.[aD](e=>$(e)&&ad!==e[aq]))return{tell_them:t+" stayed behind."}}await _(game,[T])
const P=k[aM][az](e=>b$===e.kind&&bW===e[a1]),I=()=>{P?.[aF]?.[aa]>=12&&u("The Fighters table is full (12 rows). To enlarge a group use join: {name: <token>, of: <file>, count: <N>}.")}
n||(n=await Je(game,e,t)||void 0)
const N=n||a$===T?.[aB]?.[ak]&&T[aB][af]||T?.[aB]?.[ab]||t,O=await game.files("Character").get(N)||await m(game,N)
O||u(We(n||t)[av]("fighters[].of","join.of")[av]("Run Fight again with fighters: [{","Run Fight again with join: {"))
const E=aJ===O[bf]
if(E&&d&&!(a<0)){const{limit:e}=await v({join:{id:O[ai],name:t,count:a}},d)
if(0===e)return{tell_them:"No ready reinforcements here. Go on with the fight."}
e&&(a=e)}const F=E&&!(a<0)&&await async function(game,e,{name:t,of:n,count:a,fallen:r}){const o=e=>Be(e)[aM],s=o(e)[az](e=>bw===e.kind)[aF],l=await m(game,n),u=e[ag],d=g(t),w=u[az](e=>c(e[ab])===c(t)),y=e=>!e.out&&!e[ap]&&!e[ah]&&!e[aI]?.leader&&g(e[ab])===d&&(e[aB]?e[aB][af]===l[ai]:S(e.of,l))
if(!l||al!==l[au]||w&&!y(w))return{}
const b=u[ac](e=>y(e)&&(!w||e[aq]===w[aq])&&s[aD](t=>f(t,e)||c(t[ab])===d)),k=b[az](e=>ad===e[aq])||b[0]
if(!k)return{}
const M=s[az](e=>f(e,k))||s[az](e=>c(e[ab])===d),v=u[ac](e=>y(e)&&e[aq]===k[aq]),x=o(e)[az](e=>aN===e[a1]),_=e=>e.of||e[aB],$=[...new Map(u[ac](e=>!e.out&&aJ===_(e)?.[ak]).map(e=>[_(e)[af]||_(e)[ab],_(e)])).values()],j=(await game.files("Monster").getMany($)).filter(e=>e&&al===e[au]),q=await i(game,aw)||{},T=u[ac](e=>!e.out&&!e[aI]?.leader&&!q[e[ab]]&&j[aD](t=>S(_(e),t))&&s[aD](t=>f(t,e)||!e[aB]&&g(t[ab])===g(e[ab])))[aa],P=!w||s[aD](e=>c(e[ab])===c(t))?0:Math.max(0,T-(x?.[bv]||0)),I=a?Math.max(0,a-P):w?0:1,N=I?await V(game,e,{name:k[ab],of:l[ay],count:v[aa]+I,room:24,others:[],fallen:r}):null,C=N?N[bB]:v[aa],O=C-v[aa],E=O+P
if(x&&E){const{name:e,...t}=Be(await h(game))
await p(game,{trackers:{"Valor combat":{...t,fields:t[aM].map(e=>e[a1]===x[a1]?{...e,value:(e[bv]||0)+E}:e)}}})}const F=k[ab][av](/ \d+$/,"")
return{joined:!0,added:E,tell_them:(E?E+" more "+F+(1===E?" joins ":" join ")+M[ab]+"'s group on the "+(ao===k[aq]?"party's":"foes'")+" side: "+C+" stand now. They act on its turn, each once a round.":I?"":t+" already fights in "+M[ab]+"'s group. Nobody new came.")+(O<I?a6+(I-O)+" found no open square.":"")}}(game,e,{name:t,of:O[ay],count:a,fallen:(await Re(game,e,k)).map(e=>e[ab])})
if(F?.joined)return F
if(E&&al!==O[au]&&(a>1||a&&j)&&M){const n=12-(P?.[aF]?.[aa]||0)
return n<1&&I(),async function(game,e,t,{name:n,file:a,count:i,free:r}){const o=g(n),s=(e[ag]||[])[ac](e=>!e[ap]&&!e[ah]&&g(e[ab])===o&&(S(e.of,a)||e[aB]?.[af]===a[ai]))[ac](e=>!e.out),l=s[az](e=>ad===e[aq])||s[0],c=l?l[aq]:ad,u=n[av](/ \d+$/,""),m=Math.min(i,r),d=s[ac](e=>e[aq]===c&&!(e=>(t[aF]||[])[aD](t=>f(t,e)))(e)).map(e=>e[ab])[aT](0,m),h=l||(e[ag]||[])[az](e=>!e.out&&e[an]&&e[aq]===c)||(e[ag]||[])[az](e=>e[ah]),y=await D(game,e,h,m-d[aa],C(a)),b=new Set((e[ag]||[])[ac](e=>g(e[ab])===o).map(e=>w(e[ab])||1))
let k=1
const M=Array[bR]({length:y?y[aa]:m-d[aa]},(e,t)=>{for(;b.has(k);)k++
return b.add(k),{name:u+a6+k,of:a,side:c,...y?{at:y[t]}:h&&h[aS]?{area:h[aS]}:{}}})
M[aa]&&await p(game,{arrive:M})
const v=d[aU](M.map(e=>e[ab]))
return{added:v[aa],wait:v,tell_them:v[aa]+" more "+u+(1===v[aa]?" comes, with a turn of its own.":" come, each with a turn of their own.")+x(i-v[aa],v[aa]>=m)}}(game,e,M,{name:t,file:O,count:a,free:n})}j&&q(),I()
const L=e[ag][az]($),A=L?{...L}:null
if(!L&&!T)return await Ge(game,e,t,O,n,a,s)&&ze(await Fe(game),t)||u("Nothing was changed. "+t+" is not in the scene. Bring them in with update() (arrive) and place their token. Then run Fight again."),ot(game,await Fe(game),{name:t,of:n,count:a})
const B=[]
if(a>1&&al===O[au]&&E){const i={name:t,count:a},r=await async function(game,e,t,n,a,i,r,o){const s=Be(e),l=s?await Re(game,e,s):[],c=t[aA],f=await o({name:t[ab],of:n[ay],count:c,room:24,others:i,fallen:l.map(e=>e[ab])})
return f[bB]<c&&r[aQ](t[ab]+" has "+f[bB]+" of "+c+" requested Flunkies standing."),t[ab]=f[ab],t[aA]=Math.max(1,f[bB]),f.arrived}(game,e,i,O,0,(M?.[aF]||[]).map(e=>Ne(e[ab])),B,t=>V(game,e,t))
if(r){const e=await ot(game,await Fe(game),{name:i[ab],of:n||O[ay],count:-i[aA]})
return{...e,tell_them:[e.tell_them,...B][a9](a6)}}a=i[aA]}a<0&&(a=-a),Ze(e,O,L||T,{name:t,of:n})||u(t+" is still down.")
const R=await async function(game,e,t,n){if(!t||t[ah]||ao===t[aq]||ad===t[aq])return!1
const a=b(y(e),t,n)?ao:ad
return await game.currentState.update({people:{[t[ab]]:{side:a}}}),t[aq]=a,ad===a}(game,e,A,O[ay]),W=n&&a7===A?.[aB]?.[ak]
W&&await async function(game,e,t,n,a){const o=await(async(game,e)=>e[an]&&He(await Fe(game))?{at:/^[A-Z]+\d+/[bG](e[an])[0]}:null)(game,e),s=e[aB][af],l=(await i(game,a_)||{})[s],c=l&&l.at==Ve(a)?l.hp:null,f=al===t[au]?Ke(t,c):null!=c?{hp:c}:null
await game.currentState.update({leave:[e[ab]]}),await game.currentState.update({arrive:[{name:e[ab],of:t,side:e[aq]||ad,...e[aS]&&!o?{area:e[aS]}:{},...o,...e[ap]?{hidden:e[ap]}:{},...f&&{details:f}}]}),await r(game,aw,{...await i(game,aw)||{},[e[ab]]:{id:s}}),n[aQ](e[ab]+" fights as one "+t[ay]+(e[an]&&!o?" (put their token back on "+e[an]+")":"")+". Do First brings them back by their NPC file after the fight.")}(game,A,O,B,e)
const z=((e,t)=>al!==e[au]||!t?.[aI]?.leader&&a7!==t?.[aB]?.[ak]?e[au]||"normal":bp)(O,A),J=a$===O[bf]&&!n&&![al,bp,"swarm","summon"][aj](z),H=aH==typeof O.initiative?O.initiative:0,G=await game.roll("1d10"+(H>=0?"+"+H:String(H)),{reason:t+" initiative",kind:"chance",show:"none"}),K=k[aM].map(e=>{if(aA===e.kind&&aN===e[a1]&&al===z&&!W)return{...e,value:(e[bv]||0)+(a||1)}
if(e===P){const a=(e,t=1)=>({kind:aA,label:e,value:t,min:0,max:t,tone:"good",display:"pips"}),i=[a("Attack",l(z)),a("Move")]
return al!==z&&i[aQ](a("Support",1+(n=(e=>(e&&e.skill_files||[])[aU](e&&e.flaw_files||[])[a5](e=>(e&&e.tr||[])[ac](e=>e&&"turn"===e.when).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ab]||e.key||"a Skill",crit:!!t.only_critical}))))(O),n[ac](e=>"support"===e.does).reduce((e,t)=>e+t.n,0)))),i[aQ]({kind:"text",label:"Effects",text:"—"}),{...e,entries:[...e[aF]||[],{ref:{name:t},fields:i}]}}var n
return"Valor holders"===e[a1]&&J&&e[b1][aa]<16&&!e[b1][aD](e=>c(e.text)===c(t))?{...e,items:[...e[b1],{text:t,state:"done",...bs===z&&{note:bs}}]}:e}),{name:Z,...U}=k
return await p(game,{trackers:{"Valor combat":{...U,fields:K}}}),await p(game,{turnOrder:{add:[{name:t,score:G.total}]}}),{joined:t+" (initiative "+G.total+")",tell_them:t+" joins the fight at initiative "+G.total+bX+(R?a6+t+" now fights as a foe.":"")+B.map(e=>a6+e)[a9](""),next_call:null,run_again:null}}export default defineScript({visibility:"gm",description:"Internal to Fight. Stages the fight and starting orders.",input:{by:{type:"string"},encounter:{type:"object",optional:true,properties:{faction:{type:"string",optional:true},generic:{type:"string",optional:true},level:{type:"integer",minimum:1},count:{type:"integer",optional:true,minimum:1,maximum:24},entry:{type:"string",optional:true},close:{type:"boolean",optional:true}}},fighters:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true}}}},group:{type:"object",optional:true,properties:{name:{type:"string"},of:{type:"string"},count:{type:"integer",minimum:1},room:{type:"integer",minimum:0},others:{type:"array",items:{type:"string"}},fallen:{type:"array",items:{type:"string"}}}},close_start:{type:"boolean",optional:true},join:{type:"object",optional:true,properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true},side:{type:"string",optional:true}}},back:{type:"boolean",optional:true},shoves:{type:"boolean",optional:true},land:{type:"object",optional:true,properties:{who:{type:"string"},at:{type:"string"},k:{type:"number"}}},blow:{type:"object",optional:true,properties:{attacker:{type:"string",optional:true},defender:{type:"string",optional:true},start:{type:"boolean",optional:true},targets:{type:"array",optional:true,items:{type:"string"}},leaps:{type:"array",optional:true,items:{type:"string"}}}},heard:{type:"string",optional:true},declared:{type:"object",optional:true,properties:{attacker:{type:"string"},technique:{type:"string",optional:true},defender:{type:"string",optional:true},hp:{type:"number",optional:true},targets:{type:"array",optional:true,items:{type:"string"}},leaps:{type:"array",optional:true,items:{type:"string"}}}},spot:{type:"object",optional:true,properties:{fighters:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true}}}},encounter:{type:"object",optional:true,properties:{faction:{type:"string",optional:true},count:{type:"integer",optional:true},level:{type:"integer",optional:true},entry:{type:"string",optional:true}}},orders:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},order:{type:"string"}}}},ambushed:{type:"string",optional:true},close_start:{type:"boolean",optional:true},named:{type:"array",optional:true,items:{type:"string"}}}},fate:{type:"object",optional:true},spend:{type:"object",optional:true,properties:{offer:{type:"object"},how:{type:"string"},ally:{type:"string",optional:true},now:{type:"boolean",optional:true}}}},async run(e,t){const{game}=t
if(e.by!==at)return it(game)
if(e.fate)return rt(e,t,(e,{game})=>async function(game,{name:e,attacker:t,after:n,max:a,safe:o,sheet:s,cause:l}){if(o)return{text:e+" is left alive."}
const c=Math[bH](100*-n/a),f=l?l+" roll":"Deathblow",m=n>-a&&await game.roll("1d100",{by:t,reason:f+bz+e+" ("+c+"%)",kind:"chance"}),d=!m||m.total<=c
if(d){if(!s){const t=(await i(game,aw))?.[e]?.id
if(t){const n=await game.files("NPC").get(t)
n||u("Cannot find the NPC file for "+e+bX),await n[a3]({operationAvailability:aV}),s=n[ay]}}if(s){const e=await i(game,bQ)||{}
await r(game,bQ,{...e,dead:{...e[aV],[s]:e[aV]?.[s]||{new:1}}})}}return{dead:d,text:(m?f+a6+m.total+" against "+c+"%: ":"")+e+(d?" dies.":" lives.")}}(game,e.fate))
if(e.spend)return{text:await Qe(game,e.spend.offer,e.spend.how,e.spend[ao],e.spend.now?tt:null)}
if(e[a9])return rt(e,t,async({join:e},{game,spent:t})=>ot(game,await Fe(game),e,t))
if(e.shoves)return rt(e,t,async(e,{game})=>Ue(game,await Fe(game)))
if(e.land)return rt(e,t,async(e,{game})=>Xe(game,await Fe(game),e.land))
const n=await h(game)
return e.spot?async function(game,e,t){const n=e.input||t||{}
if(e.next_call||e.done)return e
if(n[ba]){const t=await h(game),a=y(t)
return ve(t,a,t[ag][ac](e=>!e.out).map(e=>({side:Me(e,a)})),n[ar]||[]),e}let a=await h(game)
const i=function(e,t=[]){const n=y(e),a=e=>t[aD](t=>t.turned&&t[ab]===e[ab])
return e[ag][aD](e=>!(ad!==e[aq]||e.out||e[ap]&&bb!==e[ap].how||a(e)))?e[ag][ac](e=>!e[ah]&&ao!==e[aq]&&(ad!==e[aq]||a(e))&&!b(n,e)).map(e=>Ne(e[ab])):[]}(a),o=y(a),s=(n[ar]||[])[ac](e=>!i[aj](c(ze(a,e[ab])?.[ab]))),l=(e,t)=>c(e)===c(t),f=e=>s[aD](t=>!t.of&&l(t[ab],e))
if(a[ag][aD](e=>{return!e[ah]&&!e.out&&!e[aB]&&!e.of&&(ao===Me(e,o)||ad===e[aq]||f(e[ab]))&&(t=e[ab],!s[aD](e=>e.of&&l(e[ab],t)))
var t})){try{await scripts.meet({extras:!0})}catch(e){if(e&&e.code)throw e}a=await h(game)}const m=await ge(game,a),d=a[ag],g=d[az](e=>e[ah]),w=e=>String(e)[av](/ \d+$/,""),k=(e,t)=>l(e[ab],t[ab])||l(e[ab],w(t[ab]))||t.of&&e.of&&l(e.of,t.of)&&/\d$/[bu](t[ab])&&(e=>Me(d[az](t=>l(t[ab],e[ab])||l(w(t[ab]),e[ab]))||{},o)||ad)(e)===t[aq]&&!m[aD](t=>l(t[ab],e[ab]))
s[aa]||m[aD](e=>ad===e[aq])||u(am),ve(a,o,m,s)
const M=e=>d[ac](t=>t.of&&!t[aB]&&!t.out&&!(t[ap]&&bb!==t[ap].how)&&Me(t,o)===e[aq]&&l(t.of[ab],e.of)&&l(w(t[ab]),w(e[ab]))),S=m[ac](e=>e.of).sort((e,t)=>(ad===t[aq])-(ad===e[aq])),v=(e,t)=>M(t)[aD](t=>l(t[ab],e[ab])),x=e=>{const t=S[az](t=>v(e,t))||(d[aD](t=>l(t[ab],e[ab]))?null:S[az](t=>l(w(t[ab]),e[ab])))
return!t||e.of&&!l(e.of,t.of)?null:t},_=s[aa]?s[a5](e=>{const t=x(e)
if(!t){const t=!e.of&&m[az](t=>t.of&&k(e,t))
return[t?{...e,of:t.of}:e]}const n=s[ac](e=>x(e)===t),a=M(t)[aa]
return 1===n[aa]&&(e[aA]||1===a)||n[aa]>=a&&n[b0](e=>v(e,t)&&!(e[aA]>1))?[{...e,of:t.of}]:n[0]===e?[{...e,of:t.of,count:Math.max(a,...n.map(e=>e[aA]||1))}]:[]}):m[aT](),$=s[aa]?m[ac](e=>!_[aD](t=>x(t)?x(t)===e:k(t,e))):m
if(s[aa]&&_[aQ](...$),_[aa]>12&&s[aa]<=12){const e=e=>$[ac](t=>t[aq]===e&&!(g&&l(t[ab],g[ab]))),t=e(ao)[aU](e(ad),_[ac](e=>!($[aj](e)||g&&l(e[ab],g[ab]))).reverse())[aT](0,_[aa]-12).map(e=>e[ab])
u("Nothing was started: "+_[aa]+" stand with a side and a fight holds 12. Set "+t[a9](a0)+" to side neutral with update(), or give a Flunky group as one entry, then run Fight.")}if(2===_[aa]&&!s[aD](e=>e.of)&&await Se(game,a)){const e=d[az](e=>!e[ah]&&(s[aa]?f(e[ab]):ad===e[aq]))
if(e&&!e[ap]||u("Name a visible Corrida opponent in full."),g&&e[aB]&&!e.out&&ao!==e[aq]&&!b(o,e)){const t=He(a)&&await A(game,{...a,people:d[ac](t=>t!==g&&t!==e)},{solid:[],wet:[]}),n=e=>t?t(q(a,e,.47)):"Arena Floor"
await p(game,{people:{[g[ab]]:{to:n(.475)},[e[ab]]:{side:ad,to:n(.52)}}}),await r(game,bm,e[aB][af])}}const j=m.reduce((e,t)=>e+(ao===t[aq]?1:-1)*(t[aA]||1),0)>0,T=!e.listed&&!n[ar]?.[aa]&&j&&_[aa]<12&&"location"===a[aY]?.[aB]?.[ak]&&d[aD](e=>ad===e[aq]&&(e[aB]||e.of)&&!e[ap]&&!e.out)&&!await Se(game,a)
return _[aa]?{...e,...T&&{signal:"1"},input:{...n,fighters:_.map(({side:e,...t})=>t)}}:e}(game,await be(game,n,e.spot),e.spot):e.back?Pe(game,n,!0,{}):e.declared?Te(game,n,e.declared):e.heard?async function(game,e,t){const n=(await game.messages()).at(-1),a="player"===n?.role&&n[a$]===t&&n.turn>=game.currentTurn-1?c(n.text)[av](/["“][^"”]*["”]/g,bX):"?",i=e=>e[av](/[^\p{L}\p{M}\p{N}]+/gu,a6).trim(),r=e=>i(c(e)[av](/ *\(.*\)$/,"")),o=[]
let s,l,f,u=a[aj]("?")
if(!u){const n=t=>{const n=/^i (?:just )?(?:grin|smile|smirk|laugh|yell|shout|scream|roar|growl|glare|stare|scowl|nod)(?: (?:up|down|back))?(?: at (?:(?:the|my|an?) (\p{L}+)|(.+)))?[:,]?$/u[bG](t.trim())
return n&&(!n[2]||/^(him|her|them|everyone)$/[bu](n[2])||e[ag][aD](e=>r(e[ab])===i(n[2])))}
for(const e of a[av](/\b(mr|ms)\./g,"$1")[bd](/[.!;\n]+/)){const t=i(e),a=/^(.*?) ?\b(?:(?:and|then) )*(?:(?:i|that) )?end(?:s|ing)? (?:my |the )?turn$/[bG](t),r=a?a[1]:t
a&&(l=!0)
const s=/^(?:(?:and|then|now) )*i (?:then )?(?:fire|use|shoot|launch|throw|hit|strike|attack) (?:at )?(?:(?:an?|my|the) )?(.+?) (at|on|against|with) (?:(?:an?|my|the) )?(.+)$/[bG](r)
s?o[aQ]("with"===s[2]?[s[3],s[1]]:[s[1],s[3]]):!r||/^(ok|okay|done|that s (it|all|enough))$/[bu](r)||t===r&&n(e)||(u=!0)}if(1===o[aa]&&!u){const[[n,a]]=o,i=e=>r(g(e[ab]))[bd](a6).pop(),l=e[ag][az](e=>r(e[ab])===a)||e[ag][ac](e=>i(e)===a)[az]((e,t,n)=>!n[1]),c=((await game.playerCharacter()).technique_view||[])[az](e=>r(e[ab])===n&&/damage|weaken/[bu](e.core))
if(l&&c){const n=await Te(game,e,{attacker:t,technique:c[ab],defender:l[ab]})
n.go?s=n.a:f=n.text}}l=!(!l||u||!s&&o[aa])}return{a:s,end:l,text:s||l?t+"'s message says: "+[s&&s[bi]+bz+s[aC],l&&"end the turn"][ac](Boolean)[a9](", then ")+". Run Fight again with no input to play it. If not, answer them in 1 to 3 sentences of story text, then run playerTurn and wait.":t+"'s turn is still open. "+(f?f+" Tell them why in one sentence of story text. Run playerTurn now, then wait.":"Send an attack, boost, join or end_turn from their message in Fight's input. Else answer what they said or tried in 1 to 3 sentences of story text (Escape and Negotiate are on the card), then run playerTurn and wait.")}}(game,n,e.heard):e.blow?async function(game,e,t){const n=e[ag],a=[],o=qe(n)
t[aK]||(t[aK]=n[az](e=>e[ah])?.[ab]||(await game.playerCharacter())?.$name),!t[aC]&&t[aR]?.[aa]&&([t[aC],...t[aR]]=t[aR])
const s=n[ac](e=>!e.out&&!e[ap]&&ad===e[aq]).map(e=>e[ab]),l=()=>({attacker:t[aK],...t[aC]?{defender:t[aC]}:{},...t[aR]?.[aa]?{targets:t[aR]}:{}})
if(t.start)return{kept:l(),go:"The fight starts; the attack is not rolled now: "+t[aK]+aP}
!t[aC]&&s[aa]>1&&u("Name the defender: "+s[a9](a0)+bX+d),t[aC]||(t[aC]=s[0]),t[aC]||u("No defender and no foe standing in the scene. Name the defender."+d)
const c=[t[aC],...t[aR]||[],...t.leaps||[]].map(o)[ac](Boolean),f=c[ac](e=>e.out)
await _(game,[o(t[aK]),...c])
const h=c[ac](e=>!e.out&&ad===e[aq])
if(h[aa])return{kept:l(),go:h.map(e=>e[ab])[a9](a0)+(h[aa]>1?" stand":" stands")+" as a foe: the blow starts the fight. It is not rolled now; "+t[aK]+aP}
if(f[aa])return{down:f.map(e=>e[ab])[a9](a0)+(f[aa]>1?" are":" is")+" already down: narrate the blow."+d}
const g=e[aY]?.[aB]?.[af]||e[aY]?.[ab]||JSON[aL](e.travel||null),w=await je(game),y=JSON[aL](w),b=async t=>{const n=o(t)
if(!n||n[ah]||n.of||n[aB]&&a7!==n[aB][ak])return n?n[ab]:t
const s=await m(game,n[aB]?await Je(game,e,n[ab]):bP)
if(!s)return n[ab]
await p(game,{leave:[n[ab]]})
const l=/^[A-Z]+\d+/[bG](String(n[an]||"")),c=n[aB]&&w[n[aB][af]]
c&&delete w[n[aB][af]]
const f=c?.at===g?c.hp:null,u=al===s[au]?Ke(s,f):null!=f?{hp:f}:null
return await p(game,{arrive:[{name:n[ab],of:s,...n[aq]?{side:n[aq]}:{},...l?{at:l[0]}:n[aS]?{area:n[aS]}:{},...n[ap]?{hidden:n[ap]}:{},...u&&{details:u}}]}),n[aB]&&await r(game,aw,{...await i(game,aw)||{},[n[ab]]:{id:n[aB][af],at:g}}),a[aQ](n[ab]+" stands in as one "+s[ay]+(n[aB]?". Do First brings them back by their NPC file next reply; their Health waits for the next blow here.":bX)),n[ab]},k=He(e)&&H(e.map[a2][an])>2?{reach_ok:!0}:{}
for(const e of[aK,aC])t[e]&&(k[e]=await b(t[e]))
for(const e of[aR,"leaps"])if(t[e]){k[e]=[]
for(const n of t[e])k[e][aQ](await b(n))}const M=Object[aE](Object[aF](w)[ac](([,e])=>e.at===g))
return JSON[aL](M)!==y&&await r(game,a_,Object.keys(M)[aa]?M:null),{names:k,notes:a}}(game,n,e.blow):e.group?rt(e,t,(e,{game})=>V(game,n,e.group)):rt(e,t,async(e,{game,spent:t})=>async function(game,{fighters:e,encounter:t,close_start:n},a){let r,s=await Fe(game),l=[],d=!1
const h=(s[bc]||[])[ac](e=>!e[aM][b0](e=>bw===e.kind)),y=h[aa]>=10,b=y&&h[az](e=>["Guests aboard","Split Party"][aj](e[ab])&&e[aM][b0](e=>!(e[aF]||e[b1]||[])[aa]))
if(y&&!b&&u("Nothing was started: the current state holds 10 trackers, the most it can ("+h.map(e=>e[ab])[a9](a0)+"). End one that is done with update(), then run Fight again."),t||e[aa]>6||e[aD](e=>e.of||e[aA]>1||[a7,aJ][aj](ze(s,e[ab])?.[aB]?.[ak]))){const n=await async function(game,e,t,n,a){if(n&&t){const n=(await ge(game,e))[ac](e=>ao===e[aq]&&!t[aD](t=>f(t,e)))
t=t[aU](n.map(({side:e,...t})=>t))}const i=await async function(game,e,t,n){await _(game,t.map(t=>ze(e,t[ab])))
const a=[]
for(const n of t){const t=!n.of&&ze(e,n[ab]),i=t&&(t.of&&!t[aB]?t.of[ab]:await Je(game,e,n[ab]))
a[aQ](i?{...n,of:i}:n)}const i=a[ac](t=>ze(e,t[ab])),r=i.map(t=>t.of||ze(e,t[ab])?.[aB]?.[ab]||t[ab]),o=r[aa]?[...await game.files("Character").getMany(r)]:[],s=r[ac]((e,t)=>!o[t]),l=s[aa]?await game.files("Monster").getMany(s):[]
let c=n||i[aa]<a[aa]
for(let t=0;t<i[aa];t++){const n=o[t]||l[s.indexOf(r[t])]
n||u(We(r[t]))
const a=ze(e,i[t][ab])
!Ze(e,n,a,i[t])||a.out||M(a,k(e))||(c=!0)}return c||u("No standing foe. Play the scene."),a}(game,e,t||(await ge(game,e)).map(({side:e,...t})=>t),n),r=i[aD](t=>t.of||t[aA]>1||aJ===ze(e,t[ab])?.[aB]?.[ak]),s=n||r?await async function(game,e,t,n,a){const i=await v({encounter:t,cast:n},a),r=i[ar][i.group]
if(i.bring){const{entry:n,close:a}=t,i=k(e),s=e[ag][ac](e=>!e.out&&!e[ap]&&!M(e,i)),l=await m(game,r.of),f=T(e,i),d=s[az](e=>{const t=ad===e[aq]&&$(e[an])
return t&&(a||f[b0](([e,n])=>Math.hypot(t[0]-e,t[1]-n)>=4))})||a&&e[ag][az](e=>!e.out&&e[an]&&M(e,i))
let h=n&&He(e)?await async function(game,e,t){const{columns:n,rows:a}=e.map[a2],i=/^[A-Z]+[1-9]\d*$/i[bu](t)&&$(t.toUpperCase())
if(i&&i[0]<=n&&i[1]<=a)return t.toUpperCase()
const r=await((await game.currentLocation())?.map()),o=r?.areas[az](e=>c(e[ab])===c(t))
if(o)return o[ab]
u("No entry square or area called "+t+". Choose an entry on this battle map.")}(game,e,n):d&&He(e)?{beside:d[ab]}:He(e)?P(e,i):null
if(h&&!n&&O(e)){const t=await F(game,e)
t.wet[aa]&&(h=(await A(game,e,t))(h.beside?d[an]:h,C(l)))}const w=al===l[au]&&r[aA]>1&&r[aA]<=24&&g(r[ab])===c(r[ab])&&!await o(game,xe)?r[ab]+" 1":r[ab]
await p(game,{arrive:[{name:w,of:l,side:ad,...h?{at:h}:n?{area:n}:{}}]})}return{...i,group:r}}(game,e,n,i,a):{fighters:i},l=await async function(game,e,t){const n=t[ac](e=>e[aA]>1),a=[],i=[],r=n[aa]?await game.files("Monster").getMany(n.map(e=>e.of||e[ab])):[]
let o=12-t[aa]
for(const s of t){const l=r[n.indexOf(s)]
if(!l||al===l[au]){a[aQ](s)
continue}const u=t[ac](e=>e!==s).map(e=>c(e[ab])),m=Math.min(s[aA],1+Math.max(0,o)),d=()=>{const t=(e[ag]||[])[ac](e=>!e.out&&!e[ap]&&!e[ah]&&g(e[ab])===g(s[ab])&&(S(e.of,l)||e[aB]?.[af]===l[ai])&&!u[aj](c(e[ab]))),n=t[az](e=>f(e,s))||t[az](e=>ad===e[aq])||t[0]
return n?t[ac](e=>e[aq]===n[aq]):[]}
if(!d()[aa]){if(!await Ge(game,e,s[ab],l,l[ay])){a[aQ](s)
continue}e=await Fe(game)}d()[aa]<m&&(await V(game,e,{name:d()[0][ab],of:l[ay],count:m,room:24,others:u,fallen:[]}),e=await Fe(game))
const p=d().map(e=>e[ab])[aT](0,1+Math.max(0,o))
o-=p[aa]-1,a[aQ](...p.map(e=>({name:e,of:l[ay]}))),i[aQ](p[aa]+a6+s[ab][av](/ \d+$/,"")+(1===p[aa]?" stands, with a turn of its own.":" stand, each with a turn of their own.")+x(s[aA]-p[aa],p[aa]>=m))}return{fighters:a,notes:i}}(game,await Fe(game),s[ar])
return{...l,squad:s,notes:[...s.notes||[],...l.notes]}}(game,s,e,t,a)
e=n[ar],r=n.squad,l=n.notes||[],s=await Fe(game)}if(e=await async function(game,e,t,n,a){const r=k(e),o=e[ag][aD](e=>e.of)&&await i(game,aw),s=e=>e&&(a7===e[aB]?.[ak]||o?.[e[ab]]),l=[],f={},d=new Set
for(const n of t){if(n[aA]>1||n===a?.group)continue
let i=ze(e,n[ab])
if(i&&(i.out||M(i,r)||i[aB]&&!s(i)))continue
if(!s(i)&&(w(n[ab])||w(i?.[ab])))continue
const o=n.of||i?.of||!i&&He(e)&&n[ab]
if(!o)continue
const l=await m(game,o)
if(al===l?.[au]&&(s(i)||i?.[aI]?.leader||!t[aD](e=>e!==n&&c(e.of||e[ab])===c(l[ay]))&&!e[ag][aD](e=>e!==i&&!e.out&&!M(e,r)&&(S(e.of||e[aB],l)||w(e[ab])&&g(e[ab])===g(n[ab])))))if(i?.[aB])d.add(l[ai])
else{if(!i){if(!await Ge(game,e,n[ab],l,l[ay]))continue
e=await Fe(game),i=ze(e,n[ab])}i&&(d.add(l[ai]),i[aI]?.leader||(f[i[ab]]={details:Ke(l,De(i))}))}}let h
Object.keys(f)[aa]&&await p(game,{people:f})
for(const i of t){if(!(i[aA]>=4))continue
const o=await m(game,i.of||i[ab])
if(al!==o?.[au]||d.has(o[ai]))continue
const s=i[ab][av](/ \d+$/,"")+" Leader"
if([...t,...l][aD](e=>c(e[ab])===c(s)))continue
if(t[aa]+l[aa]>=12){n[aQ](s+" has no room in the 12-row Fighters table.")
continue}const f=e[ag][az](e=>c(e[ab])===c(s))
if(f){!f.out&&ad===f[aq]&&f[aI]?.squadKind===o[ai]&&f.of&&l[aQ]({name:f[ab],of:f.of[ab]})
continue}let w=ze(e,i[ab])
if(!w){if(!await Ge(game,e,i[ab],o,o[ay],i[aA]))continue
e=await Fe(game),w=ze(e,i[ab])}if(!w||w.out||M(w,r))continue
const y=o[bg]+(i[aA]>=10?5:3),b=(e,t)=>Math.abs(e[bg]-y)-Math.abs(t[bg]-y)||t[bg]-e[bg],k=a?.local?.[aj](i[ab])
if(k&&!a.free)continue
const v=(k||i===a?.group?a.roster[ac](e=>al!==e[au]&&e[bg]>o[bg]):[]).sort(b)[0]
let x=v&&await m(game,v.id)
if(k&&!x)continue
if(!x){if(!h){const e=await game.files("Lore").get("Script Data - Season Tables"),t=/```json\s*([\s\S]*?)```/[bG](e?.content||"")
try{h=JSON.parse(t[1]).TROOPS[ac](e=>bp===e[2]).map(([e,t])=>({level:e,name:t}))}catch{u("The page Script Data - Season Tables cannot be read. Tell the world's author.")}}const e=h[ac](e=>e[bg]>o[bg]).sort(b)[0]
e&&(x=await m(game,e[ab]))}if(!x||al===x[au]){n[aQ](s+" has no stronger troop to draw from.")
continue}const _=e[ag][ac](e=>!e.out&&g(e[ab])===g(i[ab])&&S(e.of||e[aB],o))[aa],$=Math.max(0,i[aA]-_)+1,j=await D(game,e,w,$,C(x))
j&&j[aa]<$?n[aQ](s+" found no room on the ground."):(await p(game,{arrive:[{name:s,of:x,side:ad,details:{hp:x[bA],squadKind:o[ai]},...j?{at:j.at(-1)}:w[aS]?{area:w[aS]}:{}}]}),k&&a.free--,l[aQ]({name:s,of:x[ay]}),n[aQ](s+" fights as "+x[ay]+" (level "+x[bg]+")."),e=await Fe(game))}return l[aa]?[...l,...t]:t}(game,s,e,l,r),s=await Fe(game),b&&(await p(game,{trackers:{[b[ab]]:null}}),l=l[aU](b[ab]+" was empty and ended, to make room for the fight."),s=await Fe(game)),He(s)&&(s[ag]||[])[aD](e=>!e.out&&!e[an])){const{placed:e}=await I(game,s,[])
s=await Fe(game),e||u("Nothing was started. Place "+s[ag][ac](e=>!e.out&&!e[an]).map(e=>e[ab])[aT](0,6)[a9](a0)+" on squares with update(), then run Fight again.")}if(!n){const n=[]
for(const t of e)for(const e of s[ag]||[]){const a=c(e[ab]),i=c(t[ab])
a!==i&&!a[aZ](i+a6)||e.out||!e[a8]||n[aj](e)||n[aQ](e)}let a=0,i=0
for(const e of n)for(const t of n){const n=e!==t&&e[a8][t[ab]]
aH==typeof n&&(i++,a=Math.max(a,Le(n,e,t)))}n[aa]>=4&&i&&a<=4&&He(s)&&!t?.entry&&(d=(await I(game,s,n.map(e=>e[ab]))).placed)}return{fighters:e,notes:l,spread:d}}(game,e,t))}})

