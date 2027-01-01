// $craft {"referenceId":"01a1ec1a-dd12-7109-b347-fb52a7e6ee65","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="name",ag="attack",ah="concat",ai="Support",aj=" is not on this card.",ak="Attack",al="scene_state",am="Desperate Action",an="slice",ao="Use the latest card.",ap="push",aq="card_marks",ar=" spaces",au="secondary",av="round",aw="move",ax="neutral",ay="replace",az="valor",aA="square",aB="Move",aC="distances",aD="people",aE="stamina",aF="Unbreakable",aG="This card is used. Wait for the next one.",aH="boost",aI="startsWith",aJ="variant_modifiers",aK="whirlwind",aL=" · ",aM="Exceed Limitations",aN="reload",aO="cover",aP="overdrive_spent",aQ="Player card",aR="immobilized",aS="ammunition-limit",aT="targets",aU="$referenceId",aV="split",aW="blast",aX="end",aY="Last player end",aZ="damage",a$="weaken",a_="Immobilized: break free first.",a0="skill_files",a1="options",a2="end_turn_id",a3="spaces",a4="Your Support action is spent.",a5="movement-limit",a6="Needs 3 Valor.",a7="entries",a8="Your Attack action is spent.",a9="default",bb="walk",bc="valor_now",bd="shape",bf="escape",bg="some",bh=" cost double)",bi="exclusive",bj="find",bk="kind",bl="clear",bm="Rush needs a Move action.",bn="pending",bo="number",bp="charge",bq="set-up-limit",br="radius",bs="up to ",bu="Charging",bv="play",bw="string",bx="choice",bz="Ultimate",bA="basic-strike",bB=" ",bC="health_increment",bD="isPlayer",bE=".",bF="the next square costs ",bG="Indomitable",bH="Nobody to escape from.",bI="protect",bJ="reach",bK="outline",bL="ultimate-valor-limit",bM="main",bN=", ",bO="trait_free_mods",bP="prone",bQ="smart-area-of-effect",bR="footprints",bS="ally",bT="critical_health_threshold",bU="Nobody is in reach.",bV="current",bW="free",bX="conquerors-pressure",bY="join",bZ="Run Fight with {}.",b$="healing",b_="This card is used.",b0="Not enough Valor.",b1="fields",b2="conditions",b3="final",b4=":",b5="count",b6="Stand up",b7="reduce",b8="label",b9="target",cb="flying",cc="support",cd="me_ref",cf="chosen",cg=" · Swift Step ",ch="ultimate-damage",ci="landbound-limit",cj="defend",ck="shield",cl="No choices yet.",cm="test",cn="values",co="/rush/0",cp="message",cq="No open square",cr="line",cs="unshift",cu="flatMap",cv="damage_type",cw="Attack action",cx="max_hp",cy="forms",cz="base",cA="blocked",cB="Weaken",cC="Move: ",cD="toward",cE="chain-attack",cF="limits",cG="enhancement_source",cH="fight_id",cI="grid",cJ="hypot",cK="valor-limit",cL="pick",cM="plan",cN="rush-attack",cO="agility",cP="barrier",cQ="talk",cR="referenceId",cS="core",cT=" and ",cU="chain",cV="ally-limit",cW="self-limit",cX="/rush",cY="Move there",cZ="/deal",c$="className",c_="minimum",c0="issued",c1="attack_id",c2="file",c3="overdrives_used",c4="Blocked: ",c5="crosshair",c6="TextInput",c7="map",c8="Only in ",c9="; ",db=" (",dc="sort",dd="away",df="|",dg="Free",dh="sparkles",di="hold",dj="px-1",dk="/who",dl="keys",dm="reload:",dn="spare",dp=" (ally)",dq="near",dr="marks",ds="modifiers",du="leapOnly",dv="#fcd34d",dx="#d9c9a3",dy="berserk",dz="/rush/1",dA="/rush/2"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[aA]||"")
return t?[t[1][aV]("")[b7]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[cm](e)?6.56:/^km/i[cm](e)?.002:2
async function n(game){const e=JSON.parse(JSON.stringify(await game.currentState.get())),n=e[c7]&&e[c7][cI]&&e[c7][cI][aA]
return t=n&&n.value?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const s=e(n),o=e(r),i=s&&o?Math[cJ](s[0]-o[0],s[1]-o[1]):0,l=i>=2?a/i:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const s="Valor combat",o={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},i=e=>String(e??"").toLowerCase(),l=e=>(e&&e.trackers||[])[bj](e=>e[af]===s),c=e=>String(e||"")[aV]("-")[c7](e=>e[an](0,1).toUpperCase()+e[an](1))[bY](bB),u=e=>e?e[bD]?bS:e.side||ax:ax,d=e=>Boolean(e)&&!e.out
function p(e,t){if(!e||!t||e===t||!e[aC])return null
let a=e[aC][t[af]]
if(bo!=typeof a){const n=Object[dl](e[aC])[bj](e=>i(e)===i(t[af]))
a=n?e[aC][n]:null}return bo==typeof a?r(a,e,t):null}const m=(e,t)=>{const a=p(e,t)
return null!=a&&a<=1.5}
function f(e,t){const a={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},n=[]
for(const r of e){if(!r.sign||!r.body[ad](b4))continue
if((t||[])[bg](e=>e&&r.body[ad](e)))continue
let e=r.body[ay](/slow to act/g,bB)[ay](/\(slow\)/g,bB)
for(const t of Object[dl](o)){const r=e.indexOf(t)
if(r<0)continue
const s=/^\s*(?:rank\s*)?(\d+)/.exec(e[an](r+t[ab])),i=s?Math.max(1,Number(s[1])):1,[l,u,d]=o[t]
a[l]+=u+d*(i-1),n[ap](c(t[ay](/ /g,"-"))+bB+i),e=e[an](0,r)+bB+e[an](r+t[ab])}}return{sum:a,named:n}}const h=Math.max,g=Math.min,y=Math.round,k=Math.ceil,w=Math.floor,v=JSON.stringify,b=(e,t)=>(e.technique_reach||[])[bj](e=>e.key===t.key)
function _(t){for(const a of t[aD])for(const n of t[aD]){const t=a!==n&&a[aC]?a[aC][n[af]]:null,s=e(a),o=e(n),i=s&&o?Math[cJ](s[0]-o[0],s[1]-o[1]):0
if(bo==typeof t&&i>=2)return r(t,a,n)/i}return null}const S=e=>e?.[bj](e=>"Fight ID"===e[b8])?.text||"legacy",x=(e,t)=>{const a=t=>((e||[])[bj](e=>e.key===t)||{}).rank||0,n=a("health-limit")
return(n?Math.max(1,Math.ceil((t&&t[cx]||0)*n/10)):0)+(a("ultimate-health-limit")&&t&&t[bC]||0)},M=(e,t)=>{const a=e[cy]?.[bj](e=>e?.key&&cz!==e.key&&e[af]&&i(t)[ad](i(e[af])))
return a&&a.key!==(e.active_form||cz)&&a[af]}
function q(e,t,a){const n=t=>(e||[])[bj](e=>e.key===t),r=e=>(n(e)||{}).rank||0,s=t.hp||0,o=t[cx]||0,l=r(cK)||r(bL)
if(l&&l>(t[az]||0))return"Needs Valor "+l+" (has "+(t[az]||0)+")."
if(r("vitality-limit")&&s<=(t[bT]??Math[av](.4*o)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&s>o-(t[bC]||Math[av](o/5)))return"Only after losing a fifth of their Health."
if(x(e,t)&&s<=x(e,t))return"Costs "+x(e,t)+" Health (has "+s+")."
const c=n("form-limit"),u=i(t.active_form||cz)
if(c&&(c[b9]?i(c[b9])!==u:cz===u))return c8+(c[b9]||"a transformed")+" form."
if(!a)return null
const d=(a.mine||[])[ac](e=>i(e[aw])===i(a[af])&&bp!==e.at),p=new Set(d[ac](e=>aN!==e.at)[c7](e=>e[av])).size,m=d[ac](e=>aN===e.at)[ab]+(t[al]?.[aq]||[])[ac](e=>e===dm+a.fid+b4+i(a[af]))[ab]
if(r(aS)&&p>=4-r(aS))return"Out of ammunition: "+(4-r(aS))+" uses a fight."
if(r("reload-limit")&&p>m)return"Reload it first: a Support action."
if(r(bq)&&(a[av]||1)<=r(bq))return"Usable from round "+(r(bq)+1)+bE
const f=n("sequence-limit"),h=(a.mine||[])[ac](e=>aN!==e.at&&bp!==e.at)[c7](e=>i(e[aw]))
return f&&f[b9]&&Math.max(-1,...h[c7]((e,t)=>e.endsWith(i(f[b9]))?t:-1))<=h.lastIndexOf(i(a[af]))?"Use "+f[b9]+" first (Combo).":!r("airborne-limit")&&!r("drop-limit")||a[cb]?r("immobile-limit")&&a.moved>.5?"Not after moving this turn (Immobile).":r(a5)&&null!=a.moved&&a.moved+.5<r(a5)?"Move "+r(a5)+" spaces first (Run-up).":null:"Only while Flying."}const N=(e,t)=>aK===e[bk]?(e[br]>1?"hits everyone within "+e[br]+" spaces of you":"hits everyone beside you")+(e[dn]?", foes only":", allies too"):cr===e[bk]?"a line of "+t+" spaces: hits everyone on it, allies too"+(e[b5]>1?c9+e[b5]+" lines":""):aW===e[bk]?"a blast: hits everyone within "+e[br]+" space(s) of the centre, allies too"+(e[b5]>1?c9+e[b5]+" blasts":""):"multi"===e[bk]?bs+e[b5]+" targets":"one target",A=new WeakMap,C=t=>{let a=A.get(t)
if(!a){A.set(t,a=new Set)
for(const n of t.squares||[]){const[t,r=t]=n[aV](b4)[c7](t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let n=t[1];n<=r[1];n++)a.add(e+","+n)}}return a},O=(e,t,a)=>(e.terrain[bj](e=>a(e)&&C(e).has(t[0]+","+t[1]))||{})[af],T=(e,t)=>O(e,t,e=>"impassable"===e[bk]||cA===e.movement),$=(e,t)=>O(e,t,e=>/costs double/i[cm](e.note)),j=(e,t,a)=>Math.sign((t[0]-e[0])*(a[1]-e[1])-(t[1]-e[1])*(a[0]-e[0])),I=(e,t,a)=>{const n=[t[0]-.5,t[1]-.5],r=[a[0]-.5,a[1]-.5]
return e.walls[bg](e=>(e.points||[e.from,e.to])[c7](e=>[e.col,e.row])[bg]((e,t,a)=>t&&j(n,r,a[t-1])*j(n,r,e)<=0&&j(a[t-1],e,n)*j(a[t-1],e,r)<=0))}
function R(e,t,a){for(let n=1,r=e&&t&&a?Math.ceil(3*Math[cJ](a[0]-t[0],a[1]-t[1])):0;n<r;n++){const s=[0,1][c7](e=>Math[av](t[e]+(a[e]-t[e])*n/r)),o=String(s)!==String(t)&&String(s)!==String(a)&&T(e,s)
if(o)return o}return e&&t&&a&&I(e,t,a)?"a wall":null}const P=(e,t)=>/damage/[cm](t)&&(e&&e[a0]||[])[bg](e=>e&&[e.key,e.specialization][bg](e=>"advancedarmament"===i(e)[ay](/\W/g,""))),W=(e,t,a)=>P(e,t)||/damage/[cm](t)&&a[ad]("phasing-attack"),B=(e,t,a)=>e?"behind "+e:a||t.has(aO)||t.has("in cover")?aO:"",D=e=>{const t=e[c7]&&e[c7][cI]&&e[c7][cI][aA]
return t&&t.value?t.value/a(t.unit):_(e)},F=(e,t,a)=>{const n=Math.abs(t[0]-a[0]),r=Math.abs(t[1]-a[1])
return Math.max(n,r)+Math.min(n,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e[cI]||{}).measurement]??Math.SQRT2-1)},E=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],U=e=>({col:e[0]-1,row:e[1]-1}),V=(e,t)=>Math[cJ](e[0]-t[0],e[1]-t[1]),L=(t,a,n,r)=>{const s=a[aD][bj](t=>t!==n&&t[aA]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t[cI].columns||999)||r[1]>(t[cI].rows||999)?"the map's edge":T(t,r)||(s?s[af]+" stands on "+E(r):"")}
async function Y(t,a,n,r,s){const o=e(n),i=D(a),l=s/i+1e-6,c=e=>!L(t,a,n,e)
let u=r[ab]?L(t,a,n,r[0]):"",d=null
for(const e of r[ac](c)[an](0,4)){const a=await t[bb](U(o),U(e)),n=a.path[c7](e=>[e.col+1,e.row+1])
if(!a.reachable){u=E(e)+" is cut off by walls or solid ground"
continue}let r=0,p=o,m=0,f=o
for(const e of n[an](1)){if(r>l)break
const a=f,n=e[c7]((e,t)=>e-a[t]),o=Math.max(...n[c7](Math.abs))
for(let e=1;e<=o;e++){const d=a[c7]((t,a)=>Math[av](t+n[a]*e/o)),h=$(t,d),g=F(t,f,d)*(h?2:1)
if(!r&&g>l&&(u=bF+Math[av](g*i)+ar+(h?db+h+bh:"")+", more than "+s),r+=g,r>l)break
f=d,c(d)&&(p=d,m=r)}}if(r<=l)return{to:e,n:Math[av](r*i)}
d=d||String(p)!==String(o)&&{to:p,n:Math[av](m*i),short:1}}return d||{why:u||"no open square in reach"}}const z={"called-shot":1,intimidate:1,provoke:1,"size-up":1,"flunky-domination":1,duel:1,inspire:"",counterattack:0,"conquerors-pressure":1,cover:1},H={Unbreakable:3,"Exceed Limitations":3,"Burst of Speed":3,"Sudden Action":3,Indomitable:3,"Desperate Action":3,Charging:0},J={acceleration:"dexterity 1",analysis:"intuition 1","burning-passion":"resolve 1","resolute-aura":"aura 1","strength-of-will":"muscle 1","hardened-defense":"defense 8","hardened-resistance":"resistance 8","fighting-spirit":"strength_attack 8 agility_attack 8","blazing-might":"mind_attack 8 spirit_attack 8"},G=(e,t)=>J[e][aV](bB)[b7]((e,a,n,r)=>n%2?e:e[ah]([{stat:a,amount:Number(r[n+1])+("8"===r[n+1]?4*Math.max(0,(t||1)-1):0)}]),[]),Z={"Burst of Speed":{Move:1},"Sudden Action":{Support:1},Charging:{Attack:0,Move:0,Support:0}},Q="Determination",K=e=>bu===e?aX:e===Q||am===e||Z[e]?bv:null,X=(e,t)=>e[bj](e=>e[af]===t),ee=e=>e[af],te=game=>game.playerCharacter(),ae=(game,e)=>game.files("Character").get(e),ne=game=>game.currentState.turnOrder(),re=e=>({name:e[af],stamina:e[aE]||0}),se=e=>e[af]+(e[bS]?dp:""),oe=(e,t,a)=>e.update({scene_state:{...t,...a}}),ie=(e,t)=>w(t?e/2:e),le=e=>({$state:e}),ce=e=>({$cond:e,$then:!0,$else:!1}),ue=(e,t)=>ce({$state:e,eq:t}),de=(e,t)=>({action:"setState",params:{statePath:e,value:t}}),pe=(e,t)=>({type:"Button",props:{...e,className:"w-full min-w-0 h-auto min-h-10 whitespace-normal break-words "+(e[c$]||"")},on:{press:t}}),me=(e,t)=>({type:"Grid",props:{columns:e,gap:"xs"},children:t}),fe=(e,t,a,n,r=e=>({label:e,value:e}))=>({type:"Select",props:{label:e,...n,value:le(t),options:a[c7](r)}}),he=(e,t,a,n)=>({type:"Stepper",props:{label:e,value:le(t),min:a,max:n}}),ge=e=>jt({gap:"xs"},e),ye=(e,t,a)=>({type:"Table",props:{columns:e,rows:t,caption:a,wrapText:!0}}),ke=(e,t,a)=>({type:"Collapsible",props:{title:e,defaultOpen:!1,className:a},children:t})
let we=!1
const ve=(e,t)=>({action:t?cL:"act",params:we?{...e,fa:le("/fa")}:e}),be=e=>Object[cn](e[cM]||{})[ac](e=>az===e[bk]),_e=e=>be(e)[ah]([aB,ai,ak][c7](t=>e[cM]?.[t])[ac](Boolean)),Se=e=>e[cM]?.["v:Exceed Limitations"]?.maximum??e.stamina_now,xe=(e,t)=>_e(e)[b7]((e,a)=>e+(a.slot===t?0:a[az]||0),0),Me=(e,t,a)=>t.pays?t.pays[aV](bB)[0]:(t[cc]||cB===t[bk]||cc===a)&&e.pips[ai]?ai:aw===a?aB:ak,qe="Not enough Stamina for both.",Ne=e=>be(e)[0]?.[bi],Ae="Clear choices first.",Ce="Play the saved move first.",Oe=e=>e[aB]?aB:e[ak]?ak:e[ai]?ai:null,Te=(e,t)=>_e(e)[b7]((a,n)=>{return n.slot===t?a:n[bi]&&bv!==n[bi]||n.a?.em?{}:{...a,[n.slot]:h(0,a[n.slot]-1),...X(e[a1],n[af])?.rush&&{Move:0},...(r=n[af],am===r?{Move:1,Attack:1,Support:1}:Z[r])}
var r},{...e.pips}),$e=e=>aB!==e&&e?e+" action"+(ai===e?" (half Move)":""):null,je=(e,t,a=(ai===t?k(e/2):t?e:0))=>{return a+" spaces ("+(n=a,Math[av](2*n)+" m)")
var n},Ie=e=>bb===e||aw===e,Re=e=>e.pays?.[aV](bB)[0]||aB,Pe=e=>e.overdrives[ah]([{name:Q,cost:3,does:e[dq]?"Your attack on "+e[dq][b9]+" missed by "+e[dq].missed_by+". Add 5 and it hits for "+e[dq].hit_for+bE:"Add 5 to a near miss.",off:e[dq]?e[dq].off:"No near miss this turn."}])
function We(e,t){const a=t[af]
return e[cM]?.["v:"+a]?"Chosen. Clear choices to change.":Ne(e)||K(a)&&e[cM]||_e(e)[bg](e=>e[bi]||e.a.em)?Ae:e[aP]?.[ad](a)?"Already used.":bG===a&&_e(e)[bg](e=>bl===e.a.k)||_e(e)[bg](a=>a[c_]>e[bc]-xe(e)-t.cost)?Ae:t.off||((e,t)=>"Burst of Speed"===e&&t[aB]?"Spend Move first.":"Sudden Action"===e&&t[ai]?"Spend Support first.":null)(a,e.pips)||t.cost&&t.cost>e[bc]-xe(e)&&a6}const Be=e=>e.mate?{...e,mate:0,options:e.mate}:e
function De(e,t,a){if(Ne(e)||t.slow&&e[cM]&&be(e)[ab])return Ae
if(t.off&&!(t[aE]<=Se(e)&&/^Needs \d+ Stamina\.$/[cm](t.off)))return t.off
const n=Me(e,t,a),r=e[bc]-xe(e,n)
return t.rush&&!Te(e,n)[aB]?bm:(a?ag!==a:t.mates)||Tt(e,t)||Ct(t)?t[aE]&&_e(e)[b7]((e,t)=>e+(t.slot===n?0:t.cost),t[aE])>Se(e)?qe:bl===t.mk?.k&&e[cM]?.["v:Indomitable"]?"Indomitable clears this.":t[c_]>r||t[az]&&t[az]>r?b0:void 0:bU}const Fe=(e,t)=>e[ac](e=>!e[aI]("fa:"))[ah]("fa:"+t)
async function Ee(game,e,t,a){if(e[cL]){const{pick:n,area:r,...s}=Be(e),o={...s[cM],[n.slot]:{...n,a:t,says:a}},i=Object[cn](o)
return i[bg](e=>e[bi]||e.a.em)&&i[ab]>1&&Bt("This takes your whole turn. Clear choices first."),i[b7]((e,t)=>e+t.cost,0)>Se({...e,plan:o})&&Bt(qe),xe({plan:o})>h(0,e[bc])&&Bt(b0),{...s,view:bM,move:null,plan:o}}const n=await ae(game,e[cd]),r=n&&n[al]||{},s=_e(e),o=be(e),i=s[an](o[ab]),l=i[c7](e=>e[aN]?{...e.a,reload:e[aN]}:e.a)
t&&l[ap](t)
const c=s[ab]||e.moved&&!e[cf]
let u=c&&e[bb][aA]
if(o[ab]){const a={k:az,names:o[c7](ee),end:!!t,needs:i[c7](({slot:e,cost:t,a})=>({slot:e,cost:t,a})),near:o[0].a[dq]}
a[aT]=(await wt({...a,turn:e[a2],square:u,check:!0}))[aT],l[cs](a)}const d=r[aq]||[],p=e.fa?Fe(d,e.fa):d
return await oe(n,r,{card_marks:p[ah](l[c7](t=>{const a={...t,turn:e[a2],...c&&{batch:u||1}}
return u=null,"act:"+v(a)}))}),(s[ab]||ag===t?.k)&&await ht(game,aQ,[null,e[c0],!0,...(await ft(game,aQ)||[])[an](3)]),{...e,chosen:a,gm:"Run Do First. Run Fight with {}. The move and targets are saved."}}async function Ue(game,e,t,a,n,r,s,o){const{dirs:i,sqs:l,...c}=e[bb],{sq:u,how:d,gm:p,preview:m,pending:f,patch:h}=await yt({walk:v({...c,pl:t,pip:a,free:s,verify:o?.verify,who:e.turn,id:e[a2],plan:!!e[cL],walked:e.walked,issued:e[c0],revision:e.revision,clear:e[bn]})})
if(e[cL]||h){const t=u+aL+d
return{...await Et({},{game},m||!1,o),attack_id:e[c1],issued:e[c0],...h||{pending:f,moved:t,walked:(e.walked||[])[ah]({...e[cL],moved:t,says:cC+t})}}}const g={...e,chosen:n,moved:d,gm:p+" Narrate it. A new card follows."}
return r?Ee(game,g,r,n):g}const Ve=(e,t)=>({...e,people:e[aD][cu](e=>e!==t&&e[aA]?.[ad]("–")?[...C({squares:[e[aA][ay]("–",b4)]})][c7](t=>({...e,square:E(t[aV](",")[c7](Number))})):e)})
function Le(e,t){const a=(t[a7]||[])[c7](e=>i(e[af]))
for(const t of e[aD])!t[c2]||bS!==t.side||t[bD]||a[ad](i(t[af]))||(t.side=ax)
return a}const Ye=e=>({...e,people:e[aD][ac](e=>bS!==e.side&&!/^(?:down|knocked out|incapacitated|defeated|dead|unconscious|out cold)$/i[cm](e.out))})
async function ze(game,e){if(!e[c7]?.[cI]||e[c7].isParentMap)return null
const t=e=>(e.points?.[ab]?e.points:[e.from,e.to]).every(e=>null!=e.col&&null!=e.row)
let a=await((await game.currentLocation())?.map())
const n=aA!==a?.[cI]?.[bk]||!a.walls||!a.terrain||a.walls[bg](t)||a.terrain[bg](e=>"custom"!==e[bk]||"normal"!==e.movement||/costs double/i[cm](e.note))
n&&(a=await async function(game,e){const t=e[c7]
if(!t?.[cI]||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.[cI])return e}catch(e){if(e?.code)throw e}const a=new Error("Grid unavailable. Retry.")
throw a.code="GRID",a}(game,e))
const r=a.walls[ac](t)
return{...a,walls:r,plain:!n,verify:r[ab]<a.walls[ab]}}async function He(game,e,{scene:t,order:a}){const n=X(t[aD],e.turn)
n?.[aA]||Bt("Blocked: your token is not on the map.")
const r=await ze(game,t)
return r||Bt("Blocked: the map can't be read."),Le(t,a),[Ve(t,n),n,r]}const Je=(e,t,a,n,r)=>{const s=[n[0]+r[0],n[1]+r[1]],o=$(e,s),i=r[0]&&r[1]&&(T(e,[s[0],n[1]])||T(e,[n[0],s[1]]))
return L(e,t,a,s)||(I(e,n,s)?"a wall":i?"the corner of "+i:[s,D(t)*F(e,n,s)*(o?2:1),o])},Ge=e=>e?" (with my "+e+")":""
async function Ze(t,a,n,{who:r,aim:s,far:o}){const i=X(a[aD],r)
if(aO===s)return async function(t,a,n,r,s){const o=e(n),i=e(r),l=D(a),c=Math.floor(s/l),u=e(void 0)||o,d=[]
if(!(t&&o&&i&&l))return null
if(R(t,o,i))return{stay:R(t,o,i)}
for(let e=-c;e<=c;e++)for(let a=-c;a<=c;a++){const n=[o[0]+e,o[1]+a]
Math[cJ](e,a)<=c&&R(t,n,i)&&d[ap](n)}const p=await Y(t,a,n,d[dc]((e,t)=>V(e,u)-V(t,u)),s)
return p&&!p.short&&p.to?{...p,behind:R(t,p.to,i)}:{why:"no square in reach has cover from "+r[af]}}(t,a,n,i,t.plain?0:o)
const l=await function(t,a,n,r,s,o){const i=e(n),l=e(s),c=D(a),u=i&&l&&V(i,l),d=Math.floor(1.5/c),p=[]
if(!t||!u||!c||dd!==r&&u*c<=1.5)return null
if(dd===r)p[ap]([0,1][c7](e=>i[e]+Math[av]((i[e]-l[e])/u*Math.max(1,Math.floor(o/c)))))
else for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)Math[cJ](e,t)*c<=1.5&&p[ap]([l[0]+e,l[1]+t])
return Y(t,a,n,p[dc]((e,t)=>V(e,i)-V(t,i)),o)}(t,a,n,s,i,o)
return l?.to&&cD===s&&!t.verify?Xe(t,a,n,o,E(l.to),l.n):l}function Qe(t,a,n,r,s){const o=Ye(a),i=[]
let l,c,u=e(n),d=0,p=""
for(;bw!=typeof(l=Je(t,o,n,u,r))&&d+l[1]<=s+1e-6;)d+=l[1],u=l[0],p||=l[2],L(t,a,n,u)||(c={to:u,n:y(d),g:p,via:i[an]()}),i[ap](E(u))
return c||{why:d?E(u)+" is occupied":bw==typeof l?l:bF+y(l[1])+ar+(l[2]?db+l[2]+bh:"")+bN+w(s)+" left"}}function Ke(t,a,n,r,s){const o=t=>new Set(t[aD][ac](e=>e!==n)[c7](t=>""+e(t))),i=o(Ye(a)),l=o(a),c={...a,people:[]},u=e(n),d=new Map([[""+u,[u,0]]]),p=()=>[...d[cn]()][ac](([e,t])=>t&&!l.has(""+e))[dc]((e,t)=>e[1]-t[1])
let m=[u]
for(let e=1;m[ab];e++){const o=m
m=[]
for(const e of o){const a=d.get(""+e)[1]
for(const o of Object[cn](at)){const l=Je(t,c,n,e,o)
if(bw==typeof l)continue
const u=""+l[0],p=a+l[1],f=d.get(u)
p>r+1e-6||f&&f[1]<=p||i.has(u)||(d.set(u,[l[0],p,!s&&(d.get(""+e)[2]||[])[ah](E(e))]),m[ap](l[0]))}}if(!0===s&&d.size>100){const t=p()
if(t[ab]>=100&&(e+1)*D(a)>t[99][1]+1e-6)return t}}return p()}function Xe(e,t,a,n,r,s=1/0){const o=Ke(e,t,a,n)[bj](e=>E(e[0])===r)
return o&&y(o[1])<=s?{to:o[0],n:y(o[1]),via:o[2][an](1),exact:o[1]}:{why:r+" is occupied or out of reach"}}const et=(e,t,a)=>E(e)+bN+y(t)+ar+(a?db+a+bh:"")
function tt(e,t,a,n,r,s,o){const i=Ke(e,t,a,n+(r||0),o||!0)
return(o?i[ac](([e])=>e.every((e,t)=>Math.abs(e-o[t])<7)):i[an](0,100))[c7](([t,a])=>{const r=y(a)-n
return et(t,a,$(e,t))+(r>0?cg+r+(s?" free":" St"):"")})}const at={N:[0,-1,"↑","north"],NE:[1,-1,"↗","north-east"],E:[1,0,"→","east"],SE:[1,1,"↘","south-east"],S:[0,1,"↓","south"],SW:[-1,1,"↙","south-west"],W:[-1,0,"←","west"],NW:[-1,-1,"↖","north-west"]}
function nt(e,t){return t&&t.tracker===s&&t[bV]?ot(e)+b4+t[av]+b4+t[bV]:null}const rt={attack:"Attack",protect:"Protect",hold:"Hold"}
function st(e,t){const[a,n]=(""+(e||""))[aV](df),r=a===t?/^(attack|protect|hold)(?::(.*))?$/.exec(n||""):null
return r?rt[r[1]]+(r[2]?bB+r[2]:""):dg}const ot=e=>S(l(e)?.[b1]),it=(e,t)=>(e&&e[a0]||[])[ah](e&&e.flaw_files||[])[cu](e=>(e&&e.tr||[])[ac](e=>e&&e.when===t)[c7](t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),lt=e=>!!e&&bo==typeof e.hp&&e.hp<=(e=>e&&(e[az]||0)>=2&&it(e,"falls")[bg](e=>"stand"===e.does)?-(e[bC]||Math.ceil((e[cx]||0)/5)):0)(e),ct=e=>(e=>!!e&&!lt(e)&&(e.hp||0)<=(e[bT]||0))(e)?it(e,"critical"):[],ut=(e,t)=>e[ac](e=>e.does===t)[b7]((e,t)=>e+t.n,0),dt="Script Memory",pt=async(game,e)=>await game.files(dt).get(dt)||(e?await game.files(dt).create({name:dt,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),mt=async(game,e,t)=>{const a=await pt(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON.stringify(n))},ft=(game,e)=>mt(game,dr,e),ht=(game,e,t)=>async function(game,e,t,a){const n=await pt(game,!0),r={...n&&n[dr]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n.update({[e]:r})}(game,dr,e,t)
async function gt(game,e,t){const{chosen:a,gm:n}=await wt({direct:e[dq],land:t})
return{...e,near:null,chosen:a,gm:n}}const yt=e=>scripts.fightMoves({by:"f5x",...e}),kt=e=>yt({pick:v(e)}),wt=e=>yt({valor:v(e)})
async function vt(game,e,t,a){const n=X(e.overdrives,t)
n||Bt(t+aj),n.off&&Bt(n.off),e[aP][ad](t)&&Bt("You already used "+t+bE)
const r=await wt({legacy:!0,press:a,turn:e[a2],names:[t]})
return{...e,valor_now:r[az],overdrive_spent:[...e[aP],t],gm:r.gm||e.gm}}async function bt(game,e,t){const a=await ne(game),r=await n(game),s=nt(r,a)
s!==(e[a2]||"legacy:"+e[av]+b4+e.turn)&&Bt("Card from a different turn. Use the latest card.")
const o=await ft(game,aQ),i=(t?.[al]?.[aq]||[])[ac](e=>/^(act|mv):/[cm](e))
return((o?o[2]||e[c0]!==o[1]:e[c0]>1)||t&&(i[ab]>1||i[0]!==e[bn]))&&Bt(ao),{id:s,scene:r,order:a}}const _t=(e,t)=>{const a=Dt((e?.[ds]||[])[ah](e?.[aJ]||[]),t)
return a?a.rank||1:0},St=(e,t,a)=>({action:"view",params:{which:e,move:t,center:a}}),xt=(e,t)=>({...St(e,t),onSuccess:{set:{"/rush":Ot}}}),Mt=()=>ge([pe({label:"Back to my turn",variant:au,icon:"arrow-left"},St(bM))]),qt=e=>de(e,{$cond:ue(e,1).$cond,$then:0,$else:1}),Nt=(e,t,a,n)=>ge([pe({label:t,variant:bx,icon:a,selected:ue(e,1),description:n},qt(e))]),At=e=>!e.mercy&&[ak,bz][ad](e[bk]),Ct=e=>e.sweep?e.sweep[ac](e=>!e.endsWith(dp))[ab]:e[aT][ac](e=>!e[du])[ab],Ot=["",0,0,""],Tt=(e,t)=>t?.rush&&e[bb][cI],$t=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),jt=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),It=(e,t)=>jt({gap:"none"},[$t(e,dv,"font-serif font-bold"),t?$t(t,dx,"text-sm"):null]),Rt="Damage pending. Wait for the player on the Fight card.",Pt=(e,t,a)=>{return e?.wait===t&&e.reaction&&(n=a,r=e.reaction,!(Boolean(r)&&((n&&n[al]||{})[aq]||[])[ad]("roll:"+r)))
var n,r},Wt=(e,t,a=[...t?.[ds]||[],...t?.[aJ]||[]][c7](e=>e.key||e))=>a[ad](cN)||!a[ad]("ramming-attack")&&(e?.[bO]||[])[bg](e=>cN===(e.key||e)),Bt=e=>{throw new Error(e)},Dt=(e,t)=>e?.[bj](e=>e?.key===t),Ft=(e,t)=>_t(t,cE)||+(e[bO]?.[ad](cE)||!1)
async function Et({spend:a},{game},r,o,w){const x=await mt(game,"fight","now")
if((x?.settlement||x?.close?.settled)&&Bt("Fight paused for a settlement. Run Fight."),x?.asked&&aF===a&&!x.close){const e=await wt({rescue:!0})
if(e.gm)return{gm:e.gm}}const A=void 0===r&&await te(game)
if(A?.[al]?.[aq]?.[bg](e=>e[aI]("act:"))&&Bt(bZ),!a&&A&&null!=x?.wait&&x.wait!==game.currentTurn&&Bt(bZ),!a&&A&&Pt(x,game.currentTurn,A)){const e=await n(game),t=e[aD][bj](e=>e[bD]&&!e.out&&e[c2]?.[cR]===A[aU])
let a=await ne(game)
if(t&&t[af]===a?.[bV]&&x[bn]){const n=a[a7].findIndex(e=>e[af]===t[af]),r=l(e)?.[b1][bj](e=>aY===e[b8])?.text?.[aV](df)[1]
n>=0&&r===a[a7].at(n-1)?.[af]&&(a={...a,current:r,round:a[av]-(n?0:1)})}if(t&&t[af]!==a?.[bV]&&x.key&&x.key===nt(e,a))return{gm:Rt}}const C=A?.[al]?.[aq]?.[bg](e=>/^(hit|mv):/[cm](e))?(await yt({})).said:[],O=await async function(game){const e=/```json([^`]*)/.exec((await game.files("Lore").get("Script Data - Fight Card Texts")||{}).content)
return e||Bt("Cannot read Script Data - Fight Card Texts."),JSON.parse(e[1])}(game),T=await n(game),$=await ne(game)
$&&$.tracker===s||Bt("No Valor fight is running."),$[bV]||Bt("Nobody's turn is open yet. Run Fight with {}.")
const j=T[aD][ac](e=>e[bD]),I=i($[bV]),E=j[bj](e=>i(e[af])===I),U=j[bj](e=>!e.out&&i(e[af])===I)||j[bj](d)
!U&&E?.out&&Bt(E[af]+" is "+E.out+" and cannot act. Run Fight."),U||Bt("The player's character is not in the fight."),I!==i(U[af])&&Bt("It is "+$[bV]+"'s turn, not "+U[af]+"'s. Run Fight.")
const L=l(T),Y=L?.[b1][bj](e=>"Fighters"===e[b8]),Z=e=>Y?.[a7]?.[bj](t=>t.ref&&i(t.ref[af])===i(e)),Q=Z(U[af]),K={Attack:0,Move:0,Support:0},le=e=>b5===e[bk]&&e[b8] in K,ce=(e,t)=>{for(const a of Q?.[b1]||[])le(a)&&(K[a[b8]]=a[e]||t)}
ce("value",0)
const ue=U[aA]?o||await ze(game,T):null
if(r){const[a,n]=r
n&&(K[n]=h(0,K[n]-1)),U[aA]=a
for(const a of T[aD])if(a!==U&&e(a)){const n=F(ue,e(U),e(a))*D(T)*(t||2);(U[aC]||={})[a[af]]=(a[aC]||={})[U[af]]=n}}const de=(await async function(game,e){const t=l(e)?.[b1]||[],a=e=>t[bj](t=>t[b8]===e)?.items||[],n=a("Moves used"),r=a("Ultimates used")[ah](n[ab]>=16?(await async function(game,e){const t=S(e),a=(await pt(game))?.fight?.moves
return{id:t,rows:a?.id===t?a.rows:[]}}(game,t)).rows:[],n)
return r[cu](({text:e,note:t})=>{const a=/^R(\d+) (.+?) → (.+?): (.+)$/.exec(e)
return a?[{round:+a[1],by:a[2],at:a[3],move:a[4],note:t}]:[]})}(game,T))[ac](e=>i(e.by)===i(U[af])),pe=e=>(e=>{const t=e&&e[b1][bj](e=>"text"===e[bk]&&"Effects"===e[b8])
return t?t.text:""})(Z(e)),me=e=>{return(t=pe(e))&&"—"!==String(t).trim()?String(t)[aV](" | ")[c7](e=>e.trim())[ac](Boolean)[c7](e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[an](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[cm](a),body:i(a[ay](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]
var t},fe=e=>{const t=me(e[af]),a=e.details?.[b2]?i(e.details[b2])[aV](",")[c7](e=>e.trim()):[]
return{has:e=>t[bg](t=>t.body[aI](e))||a[bg](t=>t[aI](e)),move:f(t,e===U?(ge.temporary_effects||[])[c7](e=>i(e.source))[ac](Boolean):[]).sum[aw]}},he=U[c2]?.[cR]||null,ge=U[c2]&&(!C[ab]&&he&&he===A?.[aU]?A:await ae(game,U[c2]))
ge||Bt(U[af]+" has no Character file."),a||ge[az]>=H[aF]||void 0!==r||!lt(ge)||ge[b2]?.[ad]("Rising")||Bt(U[af]+" is down and gets no card. Write what is still untold as story text and end the reply there.")
const ye=ge.technique_view||[],ke=ge[a0]||[],we=(e,...t)=>ye[ac](e=>!1!==e.usable&&t[ad](e[cS]))[an](0,e),ve=async(e,t)=>{try{return t[ab]?await game.files(e).getMany(t):[]}catch(e){return[]}},be=e=>ve("Technique",e[c7](ee)),_e=nt(T,$),Se=ge[al]||{},xe=Se[c3]||[],Me=Se[aq]||[],qe=xe[ad]("da:"+_e)
if(xe[ad]("da:"+_e[ay](b4+$[av]+b4,b4+($[av]-1)+b4))&&Bt(U[af]+(O.waitTurn||" skips. Run Fight.")),qe&&!xe[ad]("dad:"+_e)&&L){ce("max",1)
const{name:e,...t}=L
await game.currentState.update({trackers:{[s]:{...t,fields:L[b1][c7](e=>aY===e[b8]?{...e,text:String(e.text||"")[aV](df)[0]+df+U[af]+df+(U[aA]||"")}:e!==Y?e:{...e,entries:e[a7][c7](e=>e!==Q?e:{...e,fields:e[b1][c7](e=>le(e)?{...e,value:e.max||1}:e)})})}}}),await oe(ge,Se,{overdrives_used:xe[ah](["dad:"+_e])})}const Ne=Le(T,$),Ae=e=>Ne[ad](i(e[af])),Te=((e,t)=>ax===u(t)?[]:e[aD][ac](e=>e!==t&&d(e)&&ax!==u(e)&&u(e)!==u(t)))(T,U),Ie=((e,t)=>ax===u(t)?[]:e[aD][ac](e=>e!==t&&d(e)&&u(e)===u(t)))(T,U),Re=fe(U),Pe=Re.has(aR),We=((e,t)=>[ak,aB,ai].every(a=>e[a]&&e[a]>=((t||[])[bj](e=>e[b8]===a)?.max||1)))(K,Q?.[b1]),Be=it(ge,aw),De=Be[bg](e=>bW===e.does),Fe=De?" free":" St",Ee=K[aB]&&+(Me[bj](e=>e[aI]("sm:"+_e+b4))||"")[aV](b4).pop()||0,Ue=h(0,(ge[aw]||0)+Re[aw]-Ee),Ye=we(10,aZ,a$,ch),He=await be(Ye),Je=ot(T),Ke=function(t,a){const n=l(t)?.[b1][bj](e=>aY===e[b8]),[,r,s]=String(n?.text||"")[aV](df),o=e({square:s}),i=e(a),c=_(t)
return a&&r===a[af]&&o&&i&&c?Math[cJ](o[0]-i[0],o[1]-i[1])*c:null}(T,U),Xe=e=>(e[cF]||[])[ah](e.variant_limits||[]),rt=e=>{const t=M(ge,e[af])
return t&&c8+t+" form."},dt=e=>({name:e[af],round:$[av],fid:Je,mine:de,moved:Ke,flying:Re.has(cb)}),ft=(e,t)=>Dt(e.lims,t)?.rank||0,ht=Ye[ah](Dt(Ye,bA)?[]:function(e){const t=e.attacks||{},a=(t.strength||0)>=(t[cO]||0)?"strength":cO
return{key:bA,name:"Basic Strike",core:aZ,core_power:1,attribute:a,level:1,stamina:0,attack:t[a]||0,roll:(e.active_attributes||{})[cO===a?"dexterity":"muscle"]||0,damage:20+(t[a]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(ge))[c7]((e,t)=>{const a=He[t]||{},n=a[ds]||[],r=b(ge,e)||(bA===e.key?{spaces:1,reach:"adjacent",shape:{kind:"single",count:1,radius:0}}:null),s=r&&null!=r[a3]?r:null
return{lims:Xe(a),blocked:rt(e)||q(a[cF],ge,dt(e)),cool:Dt(a[cF],"cooldown-limit")?.rank||0,shape:r?.[bd],chain:Ft(e,a),mods:n[ah](a[aJ]||[])[c7](e=>e.key)[ah](e[bO]||[]),rush:Wt(e,a),flaws:(a.flaw_grants||[])[c7](e=>c(e.flaw?.slug||e.flaw)+bB+(e.rank||1)),reachRaw:r?String(r[bJ]||"")+(r[br]?", radius "+r[br]:""):"",name:e[af],key:e.key,attribute:e.attribute,roll:e.roll||0,stamina:e[aE]||0,haki:e.haki,weapon_required:!0===e.weapon_required,damage_type:e[cv],core:e[cS],damage:e[aZ]||0,reach:s,ultimate:ch===e[cS]}})[ac](e=>e[bJ]),kt=e=>({p:e,name:e[af],d:p(U,e),on:Ie[ac](t=>m(t,e))}),bt=(w?Ie:Te)[c7](t=>{const a=fe(t),n=ue&&R(ue,e(U),e(t))
return{...kt(t),open:[bP,aR,"launched","shaken"][ac](e=>a.has(e)),cover:B(n,a)}}),St=bt[ac](e=>null!=e.d&&e.d<=1.5),xt=bt[ah]((w?Te:Ie)[c7](e=>({...kt(e),ally:!w}))),Mt=(e,t,a)=>aW===e[bd][bk]?null==t.d||t.d-a<=h(1,e[bJ][a3]-e[bd][br])+.5:((e,t,a)=>null==t.d||t.d-a<=e[bJ][a3]+.5)(e,t,a),qt=(t,a)=>xt[ac](n=>n[af]===a[af]||function(t,a,n,r,s,o,i,l,c){if(null==l)return!1
if(aW===t[bk])return l<=t[br]+.5
const u=cr===t[bk]&&o>0&&function(t,a,n,r,s,o,i){const l=e(t),c=e(a),u=e(n)
if(l&&c&&u&&r){const e=[c[0]-l[0],c[1]-l[1]],t=[u[0]-l[0],u[1]-l[1]],a=Math[cJ](e[0],e[1])
if(a)return[(t[0]*e[0]+t[1]*e[1])/a/a*r,Math.abs(t[0]*e[1]-t[1]*e[0])/a*(i||r/a)]}if(!r||null==s||null==o)return null
const d=(s*s+r*r-o*o)/(2*r)
return[d,Math.sqrt(Math.max(0,s*s-d*d))]}(n,r,s,o,i,l,c)
return!(!u||"me"!==t.from&&(u[0]>o+.5||u[0]<o-t[cr]-.5))&&u[0]>0&&u[0]<=a[a3]+.5&&u[1]<=t[br]+.5+1e-6}(t[bd],t[bJ],U,a.p,n.p,a.d,n.d,p(a.p,n.p),D(T))),Nt=(e,t)=>(e.d??99)-(t.d??99),At=bt[ac](e=>ht[bg](t=>Mt(t,e,0)))[dc](Nt)[an](0,6),Ct=At[ab]?await scripts.fightBoost({by:"f5x",preview:v({user:U[af],moves:ht[c7](({lims:e,...t})=>({...t,ryuo:P(ge,t[cS]),passes:W(ge,t[cS],t.mods)})),foes:At[c7](({name:e,d:t,on:a,open:n,cover:r})=>({name:e,d:t,flanks:a[ab],open:n[ab]>0,cover:!!r}))})}):null,Ot=(e,t)=>Ct?.[cn]?.[e[af]]?.[t[af]]||O.unknown||"—",Tt=[]
for(const e of bt)for(const t of e.open)Tt[ap](e[af]+bB+(O["foe-"+t]||"is "+t)+bE)
for(const e of bt)e.on[ab]&&Tt[ap](e[af]+" has "+e.on[an](0,2)[c7](ee)[bY](cT)+(O.flank||" beside them. Attack +")+g(2,e.on[ab])+bE)
for(const e of bt)e[aO]&&Tt[ap](e[af]+" is in cover"+(aO!==e[aO]?db+e[aO]+")":"")+": +2 to their Defense rolls.")
St[ab]>=2&&Tt[ap](St[ab]+(O.outnumbered||" foes. Their attacks +")+g(2,St[ab]-1)+bE)
for(const e of[bP,aR,"shaken"])Re.has(e)&&Tt[ap](O["self-"+e]||"You are "+e+bE)
const $t=(ge[aE]||0)-(r?.[2]||0),jt=K[ai]||K[ak]?null:a4,It=e=>(e[aE]||0)>$t?"Needs "+e[aE]+" Stamina.":null,Ut=ge.technique_cards||[],Vt=(e,t)=>((e,t,a,n,r=a?.ranged)=>t.has(cb)&&!e.has(cb)&&(n||!r&&!a?.area))(Re,fe(t),e[bJ],ft(e,ci)),Lt=(e,t,a)=>{if(t.out)return""+t.out
if(!a)return"not a foe"
if(!e[cU]&&!e.rush&&!Mt(e,a,0))return"out of reach ("+(null==a.d?"unknown":y(a.d)+ar)+", reach "+e[bJ][a3]+")"+(Mt(e,a,Ue)?": in reach after a Move":"")
if(ft(e,"team-limit")&&!a.on[ab])return O.team||"Needs an ally."
const n=ft(e,"minimum-range-limit")
return n&&null!=a.d&&a.d<=n+.01?"too close (Minimum Range "+n+")":Vt(e,t)?ft(e,ci)?"flying (Landbound)":O.flight||"Flying":""},Yt=new Map(bt[c7](e=>[e.p,e])),zt=T[aD][ac](e=>e!==U&&ax!==u(e))[dc]((e,t)=>(p(U,e)??99)-(p(U,t)??99)),Ht=it(ge,ag),Jt=ht[c7](e=>{const t=Dt(Ut,e.key)||{},a=ft(e,"slow-limit"),n=ft(e,bL),r=ft(e,cK),s=aW===e[bd][bk]||cr===e[bd][bk],o=(l=e[bd][br],u=e[bJ],l&&u&&u.ranged?Math.max(1.5,u[a3]+.5):1.5)
var l,u
const d=aK===e[bd][bk]?xt[ac](t=>{return null!=t.d&&t.d<=o&&(a=t.p,Boolean(a&&(a[c2]||a.of)))&&!(t[bS]&&e[bd][dn])&&!Vt(e,t.p)
var a}):null,p=de[ac](t=>t[aw]===e[af]&&bp!==t.at),m=e.ultimate&&p[ab],f=h(-1,...p[c7](e=>e[av])),y=e.cool>0&&f>=0&&$[av]>f&&$[av]-f<=e.cool?"On cooldown this turn (used in round "+f+"): ready on your "+(f+e.cool===$[av]?"next turn (round ":"turn in round ")+(f+e.cool+1)+(f+e.cool===$[av]?").":bE):null,k=[],v=[]
let b
if(aK!==e[bd][bk])for(const t of zt){const a=Yt.get(t)
if(w&&!a)continue
const n=Lt(e,t,a),r=kt(t)
a||e.rush||!Ie[ad](t)||!Mt(e,r,0)||Lt(e,t,r)||(b=1),n?v[ap]([t[af],n]):k[ap]({name:a[af],stats:Ot(e,a),...e[cU]&&!Mt(e,a,0)&&{leapOnly:!0},hits:s?(w?[a[af]]:[])[ah](qt(e,a)[c7](se)):null})}const _=ft(e,"charge-time-limit")&&((e,t,a)=>{const n=(e||[])[ac](e=>i(e[aw])===i(t)&&aN!==e.at).pop()
return n&&bp===n.at?n[av]<a?"ready":"wait":bp})(de,e[af],$[av]),S=e.mods[c7](e=>O["mod-"+e]||!O["mod-knock-down"]&&c(e))[ac](Boolean)[ah](e.flaws[ab]?["weakens for 3 rounds: "+e.flaws[bY](bN)]:[],_?["ready"===_?"charged: it fires now":"Charge Time: "+("wait"===_?"charged this turn":"this turn only charges it")+"; it fires on your next turn (round "+($[av]+1)+")"]:[])
return{name:e[af],kind:e.ultimate?bz:a$===e[cS]?cB:ak,stamina:e[aE]||0,pays:a$===e[cS]&&!K[ai]&&K[ak]?cw:null,rush:e.rush||void 0,...a&&{slow:1},...n&&{valor:n},...r&&{minimum:r},mercy:!!Dt(e.lims,"mercy-limit")||void 0,reck:a$!==e[cS]&&ut(Ht,"reckless")||void 0,emp:aZ!==e[cS]||e.rush||a||!We?void 0:ut(Ht,"empower")||void 0,spare:(s||d&&!e[bd][dn])&&e.mods[ad](bQ)?(d||xt)[c7](ee):void 0,off:!e.rush||K[aB]&&Ue&&!Pe?e[cA]?e[cA]:a&&!We?O.slow||"Slow: full turn.":a$===e[cS]?jt||y||It(e):K[ak]?m?"Used this fight.":y||It(e):a8:bm,shape:e.rush?"move through foes":N(e[bd],e[bJ][a3]),chain:(e.rush&&!ue?h(1,g(Ue,k[ab])-1):e[cU])||void 0,max:aK===e[bd][bk]?0:e[bd][b5],sweep:d?d[c7](se):null,sweep_stats:d?d[c7](t=>t[bS]?t[af]+" (ally): hit too":t[af]+": "+Ot(e,t)):null,mates:b,targets:k,no:aK===e[bd][bk]?null:v,damage:a$===e[cS]?"none (a Weaken)":(e[aZ]||0)+bB+(t[cv]||e[cv]||"")+(t.haki||e.haki?", Haki":"")+" before Defense",effect:S[ab]?S[bY](c9):"none beyond damage",reach:e.reachRaw||(e[bJ][a3]<=1?"beside":e[bJ][a3]+ar)}}),Gt=K[ak]?null:a8,Zt=[{name:"Defend",effect:O[cj]||"+1 Defense",off:Gt,says:"I Defend with my Attack action.",mk:{k:cj}}],Qt=it(ge,"falls")[bg](e=>b3===e.does)&&!xe[ad](b3)?we(99,aZ)[ac](e=>!M(ge,e[af]))[dc]((e,t)=>t.level-e.level||t.core_power-e.core_power)[c7](ee):[],Kt=Oe(K),Xt=$e(Kt),ea=r?Ce:Kt?null:"No action left to move with.",ta=ai===Kt,aa=Re.has(bP),na=ie(Ue,aa),ra=ta?k(na/2):na,sa=Pe?0:h(0,ra-(St[ab]?1:0)),oa=bt[an]()[dc](Nt)[0],ia=St[0]||oa,la=ue&&bt[ab],ca=la&&Ve(T,U),ua=la&&!Pe?g(ut(Be,"swift"),De?99:$t):0,da=(e,t,a)=>({name:e,effect:t,...a,pays:Xt,off:ea,says:cC+e+Ge(Xt)+bE}),pa=Pe?[{...da("Break free","ends Immobilized; no move"),w:aR}]:bt[ac](e=>null==e.d||e.d>1.5)[dc]((e,t)=>(e.d||0)-(t.d||0))[an](0,3)[c7](e=>{const t=null!=e.d&&e.d-1.5>ra&&e.d-1.5<=ra+ua?ra+ua:ra
return da("Close in on "+e[af],null==e.d?bs+ra+ar:e.d-1.5<=t?"reach their side ("+k(e.d-1)+ar+(t>ra?", with Swift Step"+(De?", free":": 1 Stamina a space past "+ra):"")+")":ra+" spaces toward them; you end "+k(e.d-ra)+" spaces from them",{aim:cD,who:e[af],far:t,...t>ra&&{free:ra}})})[ah]([da("Fall back",bs+ra+" spaces away"+(St[ab]?", 1 extra space to leave "+St[0][af]:""),ia?{aim:dd,who:ia[af],far:sa}:null)],Re.has(bP)?[{...da(b6,"ends Prone; no move"),w:bP}]:[])
oa&&!Pe&&pa[ap](da("Take cover",la?bs+ra+" spaces, behind cover from "+oa[af]:"+2 Defense until you move",la?{aim:aO,who:oa[af],far:ra}:{cover:1}))
const ma=la&&K[ai]&&Dt(ke,"mobile-cover")&&Ie[bj](e=>!m(e,U)&&(p(e,U)??99)<=ra+.5)
if(ma&&pa[ap]({...da("Cover "+ma[af],O.coverMove||"Mobile Cover",{aim:cD,who:ma[af],far:ra}),mk:{k:aH,s:"Cover"}}),ua&&Be[bg](e=>"swap"===e.does))for(const[t,a]of bt[c7](e=>e.p)[ah](Ie)[c7](t=>[t,e(t)?y(V(e(t),e(U))*D(T)):99])[ac](e=>e[1]<=ua)[dc]((e,t)=>e[1]-t[1])[an](0,3))pa[ap]({...da("Swap places with "+t[af],"Transposition: a Swift Step of "+a+" spaces, "+(De?bW:a+" Stamina")+(u(t)===u(U)?"":c9+(O.swap||"they resist"))),mk:{k:"swap",o:t[af]}})
if(la)for(const e of pa[ac](e=>e.aim&&!e.off)){const t=await Ze(ue,ca,U,e)
t&&t.to?e.effect+="; to "+et(t.to,t.n)+(t.n>(e[bW]??99)?cg+(t.n-e[bW])+Fe:""):e.off=c4+(t?t.why||"you already have cover (behind "+t.stay+")":"you stand there already")+bE}const fa=la&&sa>=1?Object.fromEntries(Object[a7](at)[c7](([e,t])=>{const a=Qe(ue,ca,U,t,sa)
return[e,a.to?[et(a.to,a.n,a.g)]:a.why]})):null,ha=fa&&tt(ue,ca,U,sa,ua,De),ga={max:sa,full:Ue,...aa&&{pr:1},...ua&&{sw:ua,...De&&{fr:1}},...la&&K[aB]&&!Ee&&Be[bg](e=>aV===e.does)&&{sp:1},...Ee&&{sm:Ee},pays:Xt,off:ea||(Pe?a_:sa<1?"No movement left this turn.":null),square:U[aA]||null,...la&&{grid:1,dirs:fa,sqs:ha},leave:St[0]?.[af]||null},ya={foe:oa?.[af]||null,bonus:St[ab]?0:2,off:oa?Pe?a_:We?null:O[bf]||"Needs a full turn.":bH},ka=K[ai]?null:K[ak]?cw:null,wa=(e,t)=>jt||q(e[cF],ge,dt(t)),va=ka?ak:ai,ba=e=>e[ay](/ \d+$/,""),_a=e=>e[c2]?e[af]:ba(e[af])+df+e.of?.[cR],Sa=Object[dl](x?.tk||{})[c7](ba),xa=Te[ac](e=>d(e)&&!e.hidden),Ma={to:Object[cn](Object.fromEntries(xa[c7](e=>[_a(e),xa[ac](t=>_a(t)===_a(e))[c7](e=>e[af])]))),p:va,off:null},qa=Ma.to[ac](e=>!Sa[ad](ba(e[0])))
Ma.off=Object[cn](x?.tk||{})[ad](_e)?"You already tried this turn.":jt||(qa[ab]?null:"You already tried everyone here."),qa[ab]&&(Ma.to=qa)
const Na=(e,t,a)=>Re.has(i(t))?[{name:e,effect:"ends "+t,pays:ka,off:jt,says:"Support: I "+a+bE,mk:{k:bl,w:i(t),p:va}}]:[],Aa=(e,t)=>"Support: I use "+e+(t?" on "+t:"")+bE,Ca=(e,t,a,n)=>{const r=b(ge,e),s=r?.[bd],o=Ft(e,t)
if(!s||!o&&1===s[b5]&&![aW,cr][ad](s[bk]))return!1
const i=Xe(t),l=r[a3]?r[a3]-(aW===s[bk]?s[br]:0):1,c=e=>(p(U,e)??0)>l+.5,u=[U,...Ie][ac](e=>e[c2]&&(e===U?!Dt(i,cV):!Dt(i,cW)&&(o||!c(e))))[ac](t=>aH!==e[cS]||!Oa(t[af],e))[c7](e=>({name:e[af],stats:"",...o&&c(e)&&{leapOnly:!0}}))
return Jt[ap]({...re(e),support:!0,kind:b$===e[cS]?"Healing":"Boost",spare:_t(t,bQ)?[U[af],...xt[c7](ee)]:void 0,shape:N(s,l),chain:o||void 0,max:s[b5],targets:u,effect:a,reach:l+ar,off:n||(u[ab]?null:"Nobody eligible in reach.")}),!0},Oa=(e,t)=>i(pe(e))[ad](i(t[af])),Ta=we(4,aH),$a=await be(Ta),ja=ht[ac](e=>/^Reload/[cm](e[cA]||""))[c7](e=>({name:"Reload "+e[af],effect:"readies "+e[af]+" again",pays:ka,off:jt,reload:e[af],says:"Support: I reload "+e[af]+bE,mk:{k:"pips",set:{[va]:0}}}))[ah](Ta[cu]((e,t)=>{const a=$a[t]||{},n=(e.skill_text?"gives "+e.skill_text:"a Boost")+" for 3 rounds"+(a[cF]||[])[ac](e=>"grant-flaw-limit"===e.key)[c7](()=>", with its Flaws "+a.flaw_grants[c7](e=>c(e.flaw&&e.flaw.slug||e.flaw)+bB+e.rank)[bY](bN))[bY](""),r=rt(e)||wa(a,e)||It(e)
return Ca(e,a,n,r)?[]:[{...re(e),effect:aH===(ge[cG]||aH)?n:"Inactive on you ("+ge[cG]+"). "+n,pays:ka,off:Oa(U[af],e)?"Already active.":r,says:"Support: "+e[af]+(ka?" (with my Attack action)":"")+bE,mk:{k:aH,t:e[af]}}]}))[ah](we(3,"transformation")[c7](e=>{const t=Se.technique_uses?.[e.key]?.uses>=1
return{...re(e),effect:O.transform||"Transformation",pays:ka,off:K[ai]?t?"Used this scene.":It(e):a4,says:Aa(e[af]),mk:{k:"transform",t:e[af],p:va}}}))[ah](Na(b6,"Prone","stand up"),Na("Shake it off","Shaken","shake off Shaken")),Ia=bo==typeof ge[az]?ge[az]:0,{overdrives:Ra,nearMiss:Pa}=await async function(game,e,t,a,n,r,s={}){const o=e[a0]||[],i=e[az]||0,l="id:"+t+b4,c=[][ah]((e[al]||{})[aq]||[],(e[al]||{})[c3]||[]),u=(await mt(game,"fight","receipts")||[])[bj](e=>String(e.text)[aI](l)),d=u&&!c[ad]("roll:"+u.text[an](3))&&/ ~D(x?)(\d+):(\d+):(.+)$/.exec(u.note),p=d?{id:u.text,...d[1]&&{deathblow:!0},missed_by:+d[2],hit_for:+d[3],target:d[4],off:i<3?"Needs 3 Valor: you have "+i+bE:null}:null,m=Object[a7](H)[c7](([o,l])=>({name:o,cost:l,does:s[o],off:l&&i<l?"Needs "+l+" Valor.":!l&&i>=(e.max_valor||10)?"Valor is full.":aF===o&&(e.hp||0)>=(e[cx]||0)?"Health is full.":aM===o&&a>=(e.max_stamina||0)?"Stamina is full.":bG!==o||n?am===o&&c[ad]("da:"+t)?"Desperate Action is already used this turn.":bu===o&&c[ad]("ch:"+t)?"Charging is used this turn.":bu!==o||r?am===o&&r?"Spend an action first.":null:"Charging takes your whole turn.":"Nothing to end.",says:bu===o?"Charging: my whole turn gathers Valor.":bG===o?"Indomitable (3 Valor, paid): my Weakens end.":o+db+l+" Valor, paid"+(aF===o||aM===o?", applied).":"): "+s[o]+bE)}))
for(const e of o){if(!J[e&&e.key]||m[bg](t=>t[af]===e[af]))continue
const t=G(e.key,e.rank)[c7](e=>e.stat[ay]("_attack"," Attack")+" +"+e.amount)[bY](bN)+" this scene"
m[ap]({name:e[af],cost:3,does:t,skill:e.key,rank:e.rank||1,off:c[ad]("od:"+e.key)?"Once per scene.":i<3?a6:null,says:e[af]+" (3 Valor, paid, applied): "+t+bE})}return{overdrives:m,nearMiss:p}}(game,ge,_e,$t,me(U[af])[bg](e=>"▼"===e.sign),We,O),Wa=Te[ac](Ae),Ba=Ie[ac](e=>!e[bD]&&"character"===e[c2]?.fileTypeSlug&&Ae(e))[an](0,8),Da=await ve("Character",Wa[ab]?Ba[c7](e=>e[c2]):[]),Fa=Ba[c7]((e,t)=>({p:e,f:Da[t]}))[ac](e=>e.f),Ea=Fa[an](0,4),Ua=we(3,b$,cP)
if(Ua[ab]){const e=await be(Ua),t=[{p:U,f:ge},...Fa],a=e=>(e.f.hp||0)/h(1,e.f[cx]||1)
Ua.forEach((n,r)=>{const s=e[r]||{},o=e=>!!Dt(s[cF],e),i=b$===n[cS],l=b(ge,n),c=i?h(1.5,(l?.[a3]||1)+.5):5.5,u=!i&&aW===s.free_barrier_shape,f=!!Dt(s[aJ],"cleansing"),g=e=>f&&me(e.p[af])[bg](e=>"▼"===e.sign),y=t[ac](e=>(e.p===U?!o(cV):!o(cW)&&(p(U,e.p)??0)<=c)&&(i?a(e)<1||g(e):!(me(e.p[af])[bg](e=>e.body[aI](cP))||u&&T[aD][bg](t=>t!==e.p&&d(t)&&m(t,e.p)))))[dc]((e,t)=>(a(e)>.4)-(a(t)>.4)||g(t)-g(e)||a(e)-a(t))[0],k="heals "+(n[b$]||0)
i&&Ca(n,s,k,wa(s,n)||It(n))||ja[ap]({...re(n),pays:ka,effect:i?k+(y?": "+y.p[af]+bB+(y.f.hp||0)+"/"+(y.f[cx]||0):"")+(f&&O.cleanse||""):"a barrier around "+(y?y.p[af]:"someone")+(O[cP]||""),off:wa(s,n)||(y?It(n):i?"Nobody hurt in reach.":O[ck]||"No target."),says:Aa(n[af],y?.p[af]),mk:{k:aH,t:n[af],...y&&y.p!==U&&{o:y.p[af]}}})})}for(const e of ke){const t=e&&e.key,a=z[t]
if(null==a)continue
if("counterattack"===t){const e=Jt[bj](e=>ak===e[bk]&&X(Ye,e[af])&&(!e.off||/Counterattack|Your Attack/[cm](e.off)))
if(e){const t=oa?Ot(X(ht,e[af]),oa):"",a=+(/(\d+)% to hit/.exec(t)||[0,0])[1],n=St[ab]&&e[aT][ab]?O.nearby||"A foe is beside you.":e[aT][ab]?/drops them/[cm](t)&&a>=50?(O.drop||"Strikes first (")+t[aV](aL)[an](-2)[bY](bN)+").":O.counter||"Strike first.":"Strikes first when "+(oa?oa[af]:"a foe")+(O.counterFar||" attacks.")
Zt[ap]({name:"Prepare "+e[af],effect:n+(Dt(ke,"defensive-clash")?bB+(O.clash||"Cancels on hit."):"")+" Ready until it fires.",off:Gt,says:"I prepare "+e[af]+" as a Counterattack.",mk:{k:aH,s:"Counterattack",t:e[af]}})}continue}const n="called-shot"===t||aO===t?U:a?bt[bj](e=>(null==e.d||e.d<=5.5)&&("flunky-domination"!==t||e.p.of&&!e.p[c2])):Ea[bj](e=>(e.f[az]||0)<Ia),r=n&&"c"!==t[0]?n[af]||n.p[af]:null
ja[ap]({name:e[af],pays:ka,effect:O[t],...bX===t&&{valor:3},..."inspire"===t&&n&&{minimum:(n.f[az]||0)+1},off:jt||(/^(duel|conq)/[cm](t)&&de[bg](t=>t[aw]===e[af])?"Once a fight.":bX===t&&Ia<3?a6:n?null:"Nobody it can work on is near."),says:Aa(e[af],r),mk:{k:aH,s:e[af],...r&&{o:r}}})}const Va=e=>Wa[c7](t=>({name:t[af],d:p(e,t)}))[dc](Nt)[an](0,3)[c7](ee),La=(e,t)=>{const a=/^(Attack|Protect) (.+)$/.exec(e)
return a?(ak===a[1]?X(Wa,a[2]):[U][ah](Ie)[bg](e=>e!==t&&d(e)&&Ae(e)&&e[af]===a[2]))?e:dg:e},Ya=Ea[c7](e=>({name:e.p[af],order:La(st(e.f.crew_order,Je),e.p),protect:[U[af]][ah](Ea[ac](t=>t!==e)[c7](e=>e.p[af]))[an](0,2),attack:Va(e.p)}));(Re.has(dy)||(ge[b2]||[])[bg](e=>/^(berserk|rampag|out of control)/i[cm](e))||ct(ge)[bg](e=>dy===e.does))&&Bt(U[af]+" is berserk: Run Fight.")
const za=ue?xt[ac](t=>!e(t.p))[c7](ee):[],Ha=ue?za[ab]?"Place "+za[an](0,4)[bY](cT)+" with update(); move nobody else. ":"Change no positions and no time. ":"",Ja={crew:Ya,fight_id:Je,me_ref:he,view:bM,turn:U[af],round:$[av],end_turn_id:_e,attack_id:_e+b4+game.currentTurn,pips:K,openings:Tt[an](0,5),your_move:je(na,Kt)+(ue?.verify?" · Walls checked when you pick.":""),traits:{flaws:(ge.flaw_view||[])[c7](ee)[ac](Boolean)[an](0,6)[bY](aL)||null,effects:pe(U[af])?.[an](0,160)||null},options:Jt,defend:Zt,steps:pa,walk:ga,escape:ya,talk:Ma,declared:x?.blow?.note||null,near:Pa,supports:ja,overdrives:Ra,stamina_now:$t,valor_now:Ia,overdrive_spent:[],chosen:null,...Qt[ab]>1&&{final:{moves:Qt,pick:Qt[bj](e=>Me[ad]("fa:"+e))||Qt[0]}},gm:(C[ab]?"Written: "+C[bY](bB)+bB:"")+(U[aC]&&!U[aA]?"No square grid: judge reach from the story, 1 space = 2 m. ":"")+Ha+"This is the reply's only card. Now write what the player has not read yet as story text, then stop: "+U[af]+" acts next."}
if("Determination"===a){const e=Ja[dq]
return e&&!e.off||Bt(e?.off||"No near miss. Nothing was spent."),gt(0,Ja,!0)}if(a){const e=await vt(0,Ja,a)
return Object.assign(e,await Et({},{game}),{overdrive_spent:e[aP]}),{...e,gm:a+(O.overdrive||": already written. ")+(am===a?O.again||"Second turn.":"Their turn goes on.")}}return Ja}async function Ut({kind:e,name:t,picks:a,far:n,sequence:r,destination:s,spare:o,edge:l,fa:c},{game,result:u},d){const p=(e,t)=>{e&&Bt(t)},m=await te(game)
p(!m||u[cd]&&m[aU]!==u[cd],"Join the game to choose.")
const f=m[al]||{}
p(u[cf],aG)
const h=await bt(game,u,(d||u[cM]||u.moved)&&m),g=h.id,y=u[b3]
if(p(u[cM]&&(Ie(e)||!d&&aX!==e),Ae),d&&(u={...u,pick:{kind:e,name:t,slot:aB,cost:0}}),d&&y?.moves[ad](c)&&(u={...u,final:{...y,pick:c}}),az===e&&d){const e=X(Pe(u),t)
p(!e,t+aj)
const a=We(u,e)
return p(a,a),u[cL].slot="v:"+t,u[cL][bi]=K(t),u[cL][az]=e.cost,aM===t&&(u[cL].maximum=m.max_stamina),Ee(game,u,t===Q?{near:u[dq].id}:{},t+(e.cost?" (3 Valor).":" (+2 Valor)."))}const k=Ne(u)
if(p(k&&(aX!==e||t!==k),aX===k?"Play and end turn.":"Use Play choices."),!d&&y?.moves[ad](c)&&(aX===e?u={...u,fa:c}:await oe(m,f,{card_marks:Fe(f[aq]||[],c)})),cy===e)return{...u,chosen:"Show my forms.",gm:"Run Transform with only "+u.turn+". Their new card opens after your reply."}
if("determination"===e){const e=u[dq]
return p(!e||e.id!==t,"No near miss is waiting on this card."),gt(0,u)}if(bf===e){const e=u[bf]||{}
return p(!e.foe,bH),p(e.off,e.off),Ee(game,u,{k:bf,foe:e.foe,bonus:e.bonus},"You try to escape the fight.")}if(cQ===e){const e=u[cQ]
p(e.off,e.off)
const a=e.to[bj](e=>e[0]===t)
return p(!a,"Pick a foe who still fights."),Ee(game,u,{k:cQ,to:t,g:a,p:e.p},"You negotiate with "+t+bE)}if(aX===e){const e=bv===t
return p(e&&!u[cM]&&!u[bn],cl),Ee(game,u,e?null:{k:aX,id:g},_e(u)[c7](e=>e.says)[ah](e?[]:["You end your turn."])[bY](bB))}if(bb===e){const e=u[bb]||{},a=at[t],r=/^[A-Z]+\d+$/[cm](t),s=e.max+(e.sw||0),o=r?s:w(+n||0)
p(!(a||r&&e[cI]),"Pick a square or a direction."),p(e.off,e.off),p(o<1||o>s,"Choose 1 to "+s+" spaces.")
const i=Re(e),l=r?"Move to "+t+bE:cC+o+" spaces "+a[3]+Ge(e.pays)+bE
if(e[cI]){const[n,s,c]=await He(game,u,h)
return Ue(game,u,r?Xe(c,n,s,o,t):Qe(c,n,s,a,o),i,l,null,e.max,c)}return d&&(u[cL].slot=i),Ee(game,u,{k:aw,p:i},l)}const v={attack:u[a1],defend:u[cj],move:u.steps,support:u.supports}[e],b=X(v,t)
p(!b,t+aj)
const _=De(u,b,e)
if(p(_,_),d&&(p(aw===e&&b.mk,"Use that move directly."),u[cL]={kind:e,name:t,slot:Me(u,b,e),...b[az]&&{valor:b[az]},...b[c_]&&{minimum:b[c_]},cost:b[aE]||0,exclusive:!!b.slow,reload:b[aN]||null}),aw===e){const e=Re(b)
if((u[bb]||{})[cI]&&b.aim){const[t,a,n]=await He(game,u,h)
return Ue(game,u,await Ze(n,t,a,b),e,b.says,b.mk,b[bW],n)}return Ee(game,u,b.mk?{...b.mk,p:e}:{k:aw,p:e,...b[aO]&&{cover:1},...b.w&&{w:b.w}},b.says)}if(b[aN]&&!d){const e=m[al]||{}
await oe(m,e,{card_marks:(e[aq]||[])[ah](dm+u[cH]+b4+i(b[aN]))})}return ag!==e?b.mk?Ee(game,u,b.mk,b.says):{...u,chosen:b.says}:Ee(game,u,...await kt({o:b,who:u.turn,square:u[bb]?.[aA],base:u[c1]||g+":card",kill:At(b),grid:Tt(u,b),picks:a,sequence:r,destination:s,spare:o,edge:l}))}export default defineScript({visibility:"player",description:"Run once: it opens the turn card. Then write what the player has not read yet as story text and end the reply. Reopen a missing card on an open turn.",beforeNarrationTrigger:"The player asks for their fight turn card.",afterNarrationTrigger:"A Valor fight reply ends on the player's character's turn.",input:{scene:{type:"array",items:{type:"string"},optional:true,description:"Omit: the story is told in the reply."},recap:{type:"string",optional:true,description:"Omit: the story is told in the reply."},spend:{type:"string",optional:true,enum:["Unbreakable","Exceed Limitations","Burst of Speed","Sudden Action","Indomitable","Desperate Action","Charging","Acceleration","Analysis","Blazing Might","Burning Passion","Fighting Spirit","Hardened Defense","Hardened Resistance","Resolute Aura","Strength of Will","Determination"],description:"Only on the player's word. Sudden Action gives Support, not an attack."}},async run(e,t){const a=aQ,n=await ft(t.game,a),r=t.game.currentTurn
if(e.spend&&n?.[3]===r)return{duplicate:!0,gm:"Nothing was spent: their card is open and takes it. Write what is still untold as story text, then stop."}
const s=await Et(e,t)
if(!s[c1])return s
let o=0
for(const e of v({...s,gm:null}))o=31*o+e.charCodeAt(0)|0
if(!e.spend&&n?.[0]===o)return{duplicate:!0,gm:"The card is open. Write what is still untold as story text, then stop."}
const i=(n?.[1]||0)+1
return await ht(t.game,a,[o,i,null,r,e.spend||null]),{...s,issued:i}},card(e,t){if(!e[a1])return null
const a=X(e[a1],e[aw])
we=!!e[b3]
const n=(o="Round "+e[av]+aL+(6*e[av]-6)+"–"+6*e[av]+" s into the fight",i=e.turn+"'s turn",l=[ak,aB,ai][ac](t=>e.pips[t])[bY](bN)||"nothing: end your turn",r=jt({gap:"none",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/c9a75bc7-a5bd-44e3-ad21-7de74a7a1230",className:"self-center w-72 max-w-full min-h-24 pl-16 pr-4 pt-3 pb-5 break-words"},[$t(o,"#5a3a1a","text-xs"),$t(i,"#2b1a0e","text-lg font-serif font-bold italic"),$t("Left: "+l,"#7a2e0e","text-xs font-bold")]),s=function(e,t){const a=!!e[cf],n=e.view
if(!a){if("orders"===n)return function(e){const t=[It("Crew orders · free")]
for(const a of e.crew||[]){const e=(e,t,n,r)=>pe({label:n,variant:bx,icon:r,selected:a.order===n},{action:"order",params:{who:a[af],kind:e,on:t||""}})
t[ap](It(a[af],a.order)),t[ap](ge([e(bW,"",dg,dh),e(di,"","Hold",ck)][ah](a[bI][c7](t=>e(bI,t,"Protect "+t,"heart")),a[ag][c7](t=>e(ag,t,"Attack "+t,c5)))))}return t[ap](Mt()),t}(e)
if(ag===n||c7===n)return function(e,t){const a=t&&At(t)?[Nt("/dw","Deathblow","skull","At −10% Health, death has a 10% chance. A hit kills a flunky.")]:[]
if(!t||Tt(e,t)){const n=le(co),r=ue(dz,0),[s,o,i,l=5,[c="px-0 ring-2 ring-amber-400",u="px-0 bg-emerald-400/15",d="text-xs text-center whitespace-pre-line"]=[]]=e.area||[],p=i?.[bg](e=>e[1]),m=!s&&[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890"][c7](e=>{const t=+(e<="9"),a="0"===e?r:t?ue(co,""):ue(dz,1),s=ce({$or:[a.$cond,{$state:dA,gte:8}]})
return pe({label:e,variant:au,className:dj,disabled:s},de(cX,[{$concat:[n,e]},t,{$math:"add",a:le(dA),b:1},""]))})
return[It((t?.[af]||aB)+(s?" · ↑ North":""),o),s&&me(l,s[c7](([e,t,a,r,s])=>a?{type:"Button",props:{label:e,variant:bK,selected:ue(co,e),className:{$cond:{...n,eq:e},$then:c,$else:u}},on:{press:de(cX,[e,1,e[ab],a])}}:$t(e+(t?"\n"+t:""),r||"#999999",d+(s||"")))),p&&me(5,i[c7](([a,n])=>pe({label:a,disabled:!n,className:dj},St(e.view,t?.[af],n)))),m&&ge([me(5,m[an](0,25)),me(2,[m[25],pe({label:"Clear square",variant:bK,className:dj},de(cX,Ot))]),me(5,m[an](26))]),t&&pe({label:m?"Back to map":"Other squares",variant:bK},St(m?ag:dl,t[af])),It({$cond:{...n,eq:""},$then:m?"Enter a square":s[bg](e=>e[2])?"Choose a green square":"No landings here."+(p?" Pan with arrows.":"")+(t?" Try Other squares.":""),$else:{$concat:[n,le("/rush/3")]}}),...a,pe({label:t?"Rush":cY,variant:a9,disabled:r},ve(t?{kind:ag,name:t[af],destination:n,edge:[0,0,le("/dw")]}:{kind:bb,name:n},!0)),Mt()][ac](Boolean)}const n=[["Effect",t.effect],["Reach",t[bJ]]]
t[aZ]&&n[cs](["Damage",t[aZ]]),t.max>1&&n[ap](["Choose up to",""+t.max]),t.sweep&&n[ap](["In the sweep",t.sweep_stats[bY](c9)||"nobody"])
const r=Ct(t)
r||n[ap](["In reach","nobody now"])
const s=[It(t[af]),ye([aB,"Details"],n)]
if(t[cU])for(let e=0;e<=t[cU];e++)s[ap](fe(e?(t.rush?"Crossed foe "+(e+1):"Leap "+e)+" (optional)":"First target","/seq/"+e,t[aT][ac](t=>e||!t[du])[c7](ee)))
return t[aT][ab]&&(!t[cU]||!t.rush&&t.max>1)&&s[ap](ge(t[aT][c7]((e,a)=>{if(e[du])return null
const n="/tg/"+a,r=ue(n,1),s=(e.hits||[])[ac](t=>t!==e[af])
return pe({label:e[af],variant:bx,icon:c5,selected:r,description:e.stats+(s[ab]?" · also hits "+s[bY](bN):"")},t.max>1?qt(n):de("/tg",t[aT][c7]((e,t)=>+(t===a))))}))),t.no?.[ab]&&s[ap](ye(["Target","Unavailable"],t.no)),t[dn]?.[ab]&&s[ap](fe("Spare from the area","/spare",t[dn],{multiple:!0})),t.reck&&s[ap](It("Reckless Attack","Add to the attack roll. Lose as much on Defense rolls until your next turn."),he("Bonus","/rk",0,t.reck)),t.emp&&s[ap](Nt("/em","Empower: +"+t.emp+" damage","flame","Takes your whole turn: Attack, Move and Support.")),s[ap](...a),(e.mate||t.mates)&&s[ap](pe({label:e.mate?"Target a foe":"Target an ally",variant:au},St(bS,t[af]))),s[ap](ge([pe({label:"Choose "+t[af],variant:a9,icon:"sword",disabled:!r,reason:bU},ve({kind:ag,name:t[af],picks:le("/tg"),...t[cU]&&{sequence:le("/seq")},...t[dn]&&{spare:le("/spare")},...(t.reck||t.emp||At(t))&&{edge:[le("/rk"),le("/em"),le("/dw")]}},!0))]),Mt()),s}(e,t)}const r=[],s=_e(e),o=(e.walked||[])[ah](s),i=new Set,l=(e,t)=>{const{kind:a,name:n,move:r}=t.params,s=[]
return o.forEach((e,t)=>{e[bk]===(a||ag)&&e[af]===(n||r)&&(s[ap]("#"+(t+1)),i.add(e))}),s[ab]&&(e.selected=!0,e[c$]=(e[c$]||"")+" ring-1 ring-amber-400",e.meta=s[ah](e.meta)[ac](Boolean)[bY](aL)),pe(e,t)},c=e[cM]&&Ae,u=c&&[null,Ce][ad](e[bb].off)&&Oe(Te(e)),d=u?"Play choices, then move.":c,p=(t,n,r)=>t[c7](t=>{const s=t[af],o=aw===n&&d,i=o||De(e,t,n),c=o?$e(u):t.pays,p=n||Tt(e,t)?null:Ct(t)
return[!a&&!i&&0!==p,l({label:s,variant:bx,icon:r||(bz===t[bk]?"star":"sword"),description:n?t.effect+(c?" · uses your "+c:""):(bz===t[bk]?"Ultimate · once a fight":t[bk])+aL+t[bd]+(null==p?"":aL+t[bJ]+aL+p+" in reach"),meta:!n||t[aE]?t[aE]+" St":void 0,disabled:a||!!i,turn:aw===n&&t.mk?t.says:void 0},n?ve({kind:n,name:s},!t.mk||aw!==n):xt(ag,s)),!o&&i]}),m=([,e,t])=>t?[e,$t(t,"#fda4af","text-sm break-words pb-1")]:[e],f=(e,t,a,n=0,s)=>{const o=t[dc]((e,t)=>t[0]-e[0])[cu](m)
return r[ap](ke(e+aL+(s||t[ac](e=>e[0])[ab]+n+" ready"),o,"rounded-md "+a)),o}
o[ab]&&r[ap](ye(["#","Action"],o[c7]((e,t)=>[""+(t+1),e.says+(e.a?.l?" Leaps: "+e.a.l[bY](bN):"")+(e.a?.s0?" Spare: "+e.a.s0[bY](bN):"")]),"Chosen · Play order")),r[ap]({type:"Facts",props:{items:[{label:"Stamina",value:""+Se(e)},{label:"Valor",value:e[bc]+(xe(e)?" → "+(e[bc]-xe(e)):"")}]}}),e.declared&&r[ap](It("Your declared attack",e.declared))
const h=e[bf]
h?.foe&&r[ap](pe({label:"Escape the fight",variant:"danger",icon:bR,disabled:a||!!c||!!h.off,reason:c||h.off||void 0,description:c||h.off?void 0:"Dexterity"+(h.bonus?" +2":"")+" vs "+h.foe+". Uses your whole turn.",turn:"I try to escape the fight."},{action:"act",params:{kind:bf,name:bf},confirm:{title:"Run from this fight?",message:"Win: everyone escapes for 1 Valor, no rewards. Lose: your turn ends."}}))
const g=e[cQ],y=!!c||!!g?.off
!a&&g?.to[ab]&&r[ap](ke("Negotiate · "+g.p,[fe("With",dk,g.to,{disabled:y},e=>({label:e[0]+(e[1]?cT+(e[ab]-1)+" more":""),value:e[0]})),{type:c6,props:{label:"Your words",icon:cp,value:le(cZ),multiline:!0,rows:2}},pe({label:"Negotiate",variant:a9,icon:cp,disabled:y||ue(cZ,""),reason:c||g.off||void 0,turn:{$concat:["I negotiate with ",le(dk),": “",le(cZ),"”"]}},ve({kind:cQ,name:le(dk)}))],"rounded-md bg-amber-300/10"))
const k=[]
for(const t of Pe(e)){const n=t[af],s=a?b_:We(e,t),o=l({label:n,variant:bx,icon:"zap",description:t.does,meta:t.cost?"3 Valor":"+2 Valor",disabled:!!s},ve({kind:az,name:n},!0)),i=[!s,o,s]
s&&!o.props.selected||aF!==n&&n!==Q?k[ap](i):r[ap](...m(i))}const{effects:w,flaws:v}=e.traits||{},b=w&&"—"!==w;(v||b)&&r[ap](ke("Effects and Flaws",[It(b?w:v,b&&v)])),e.openings?.[ab]&&r[ap](It("Openings",e.openings[an](0,3)[bY](bB))),r[ap](jt({},r.splice(1)))
const _=e[bb],S=a?b_:d||_.off||_[cI]&&!_.sqs?.[ab]&&cq,x=!!S,M=f(aB,p(e.steps,aw,bR),"bg-emerald-400/10",+!x,!a&&u&&"after Play choices")
_[cI]&&M[cs](pe({label:"Choose on map",icon:c7,disabled:x},xt(c7))),M[cs](It(u?e.your_move[ay](/^.*?\)/,je(ie(_.full,_.pr&&!X(_e(e),b6)),u)):e.your_move))
{if(x)M[ap](It(S))
else{const e=_.pays?"It costs your "+(/Support/[cm](_.pays)?"Support action and goes half as far":_.pays)+". ":""
M[ap](It(e?"Move again?":"Pick a direction",e+"Up to "+_.max+ar+(_.leave?", 1 reserved to leave "+_.leave:"")+bE+(_.sw?" Swift Step +"+_.sw+bN+(_.fr?bW:"1 Stamina a space")+bE:"")))}M[ap](he("How far (spaces)",x?"/result/walk/max":"/far",_.max?1:0,_.max+(_.sw||0)))
const e=_.dirs||{},t=t=>l({label:at[t][2]+bB+t,variant:au,className:"flex-wrap px-1",disabled:x||bw==typeof e[t]},ve({kind:bb,name:t,far:le("/far")},!0))
M[ap](me(3,["NW","N","NE","W",null,"E","SW","S","SE"][c7](e=>e?t(e):$t("You",dv,"self-center text-center font-bold")))),_.dirs&&M[ap](ke("Routes and obstacles",[ye(["Route"],Object[a7](e)[c7](([e,t])=>[e+aL+(bw==typeof t?c4+t+bE:bs+t[0])]))])),_[cI]&&M[ap](fe("Or move to a square","/to",_.sqs?.[ab]?_.sqs:[cq],{disabled:x},e=>({label:e[ay](/\(.+ cost double\)/s,"(double)"),value:e[aV](",")[0]})),ge([pe({label:cY,variant:a9,icon:bR,disabled:x||ue("/to","")},ve({kind:bb,name:le("/to")},!0))]))}o.forEach((e,t)=>{Ie(e[bk])&&!i.has(e)&&M[ap](It("#"+(t+1)+bB+e.says))})
const q=e=>cB===e[bk]||e[cc],N=f(ai,p(e.supports,cc,ck)[ah](p(e[a1][ac](q))),"bg-blue-500/10")
N[ab]||N[ap](It("No Support moves."))
const A=f(ak,p(e[a1][ac](e=>!q(e)))[ah](p(e[cj],cj,ck)),"bg-rose-500/10")
e[b3]&&A[ap](fe("Final Attack: your move if a foe drops you","/fa",e[b3].moves)),f("Valor · Free Actions",k,"bg-amber-300/10"),e.crew?.[ab]&&r[ap](pe({label:"Crew orders",meta:""+e.crew[ab],variant:au,icon:"users",disabled:a},St("orders"))),r[ap](pe({label:"Change form",variant:au,icon:dh,disabled:a||!!c,reason:c||void 0,turn:"Show my forms (run Transform with only my character)."},ve({kind:cy,name:cy})))
const C=s[c7](e=>e.says)[bY](bB),O=Ne(e),T=!(!s[ab]&&!e[bn])&&aX!==O,$=le("/say"),j=(e,t,n,r,s)=>pe({label:e,variant:r?a9:au,disabled:a||(bv===t?!T:bv===O),reason:s||void 0,turn:n&&{$concat:[n,{$cond:{...$,eq:""},$then:"",$else:{$concat:["\nI say “",$,"”"]}}]}},ve({kind:aX,name:t}))
return r[ap](ge([pe({label:"Clear choices",variant:bK,disabled:a||!e[bn]&&!s[ab]},St(bl)),!a&&{type:c6,props:{label:"Say (optional)",icon:cp,value:$,multiline:!0,rows:2}},j("Play choices",bv,C,T,aX===O&&"End turn required."),j(o[ab]?"Play and end turn":"End my turn",aX,C?C+" End my turn.":"I end my turn.",!T,bv===O&&"Play choices only.")])),a&&r[ap](It("Chosen",e[cf])),r}(e,a),jt({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[r][ah](s)))
var r,s,o,i,l
const c=t?.scene?.[c7](e=>e[ay](/^\s*[-•]\s+/,""))[bY](bB).trim(),u=(c||t?.recap)?.[ay](/<\/?[a-zA-Z][^<>]*>|[*_\x60{}[\]\u202a-\u202e\u2066-\u2069]/g,"")[ay](/\s+/g,bB).trim()
if(u&&bM===e.view){const e=[...u][an](0,c?950:550)[bY]("")
n.children[cs]($t(e===u?e:e.match(/^.*[.!?。！？]["”’']?(?= |$)/u)?.[0]||e,dx,"text-sm min-w-0 break-words"))}return{root:n,state:{say:"",to:"",deal:"",who:e[cQ]?.to[0]?.[0]||"",...(e.area||Tt(e,a))&&{rush:Ot},...a&&At(a)&&{dw:0},...e[b3]&&{fa:e[b3][cL]},far:h(1,e[bb]?.max||1),tg:(a?.[aT]||[])[c7](()=>0),seq:Array((a?.[cU]||0)+1).fill(""),spare:[]}}},actions:{act:{input:{kind:{type:"string",enum:["attack","defend","move","walk","escape","talk","determination","support","forms","end"]},far:{type:"number",optional:true},name:{type:"string"},picks:{type:"array",optional:true},sequence:{type:"array",items:{type:"string"},optional:true},destination:{type:"string",optional:true},spare:{type:"array",items:{type:"string"},optional:true},edge:{type:"array",optional:true},fa:{type:"string",optional:true}},startsTurn:true,run:(e,t)=>Ut(e,t)},pick:{input:{kind:{type:"string",enum:["attack","defend","support","walk","move","valor"]},far:{type:"number",optional:true},name:{type:"string"},picks:{type:"array",optional:true},sequence:{type:"array",items:{type:"string"},optional:true},destination:{type:"string",optional:true},spare:{type:"array",items:{type:"string"},optional:true},edge:{type:"array",optional:true},fa:{type:"string",optional:true}},run:(e,t)=>Ut(e,t,!0)},order:{input:{who:{type:"string"},kind:{type:"string",enum:["free","attack","protect","hold"]},on:{type:"string",optional:true}},async run({who:e,kind:t,on:a},{game,result:n}){const r=await te(game)
r||Bt("Join the game to give orders."),n[cd]&&r[aU]!==n[cd]&&Bt("Only "+n.turn+" gives orders on this card."),n[cf]&&Bt(aG)
const{scene:s,order:o}=await bt(game,n),l=(n.crew||[])[bj](t=>i(t[af])===i(e))
l||Bt(e+aj),ag!==t||l[ag][ad](a)||Bt(a+" is not a foe on this card."),bI!==t||l[bI][ad](a)||Bt(a+aj)
const c=e=>o[a7]?.[bg](t=>i(t[af])===i(e))&&s[aD][bj](t=>!t.out&&i(t[af])===i(e)),d=c(l[af]),p=c(n.turn),m=a&&c(a),f=(e,t="an ally")=>Bt(e+" is no longer "+t+" in this fight.")
d&&!d[bD]&&p&&u(d)===u(p)||f(l[af]),ag!==t||m&&u(m)!==u(p)&&ax!==u(m)||f(a,"a foe"),bI!==t||m&&u(m)===u(p)||f(a)
const h=d[c2]?await ae(game,d[c2]):null
h||Bt(l[af]+" has no sheet to take the order.")
const g=bW===t?"":di===t?di:t+b4+a
return await h.update({crew_order:g?n[cH]+df+g+(ag===t&&Dt(r[a0],"captains-orders")?"|co":""):""}),{...n,crew:n.crew[c7](e=>e===l?{...e,order:st(g?n[cH]+df+g:"",n[cH])}:e)}}},view:{input:{which:{type:"string",enum:["main","orders","attack","clear","map","keys","ally"]},move:{type:"string",optional:true},center:{type:"string",optional:true}},async run({which:t,move:a,center:n},{game,result:r}){if(r[cf]&&Bt(ao),bM!==t&&bl!==t||(r=Be(r)),bl===t){const e=await te(game)
return e&&r[cd]&&e[aU]===r[cd]||Bt("Only the acting player can clear choices."),await bt(game,r,e),r[bn]?Ue(game,r):(r[cM]||Bt(cl),{...r,plan:null,view:bM})}if(bS===t)return r.mate?Be(r):{...r,mate:r[a1],options:(await Et({},{game},r[bn]?.match(/:(\w+):(\w+)(?:.*cost":(\d+))?/)?.[an](1)||0,0,1))[a1]}
if(dl===t)return r.area&&a===r[aw]&&ag===r.view||Bt(ao),{...r,area:null}
const s=ag===t&&X(r[a1],a),o=c7===t,i=r[bb]
let l
if(ag!==t||s&&!De(r,s)||Bt("Choose an available Technique."),!o||!r[cM]&&i[cI]&&!i.off&&i.sqs?.[ab]||Bt("Choose an available Move."),o||Tt(r,s)){!n||t===r.view&&a===r[aw]&&r.area?.[2]?.[bg](e=>e[1]===n)||Bt(ao)
const s=await bt(game,r,await te(game))
let c=o&&i.sqs
if(100===c?.[ab]){const[t,a,o]=await He(game,r,s)
c=tt(o,t,a,i.max,i.sw,i.fr,e({square:n||i[aA]}))}l=await kt({who:r.turn,square:i[aA],moves:c,center:n,max:i.max+(i.sw||0)})}return{...r,view:t,move:s?.[af],area:l}}},overdrive:{input:{name:{type:"string"}},startsTurn:true,run:async({name:e},{game,result:t})=>((t[cM]||t[cf])&&Bt(Ae),await bt(game,t),vt(0,t,e,!0))}}})

