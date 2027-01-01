// $craft {"referenceId":"01a1ec1a-dd12-7109-b347-fb52a7e6ee65","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="name",ag="attack",ah="concat",ai="Support",aj=" is not on this card.",ak="Attack",al="scene_state",am="Desperate Action",an="Use the latest card.",ao="slice",ap="push",aq="card_marks",ar=" spaces",au="secondary",av="round",aw="move",ax="neutral",ay="replace",az="valor",aA="square",aB="Move",aC="distances",aD="people",aE="stamina",aF="Unbreakable",aG="This card is used. Wait for the next one.",aH="boost",aI="startsWith",aJ="variant_modifiers",aK="whirlwind",aL=" · ",aM="Exceed Limitations",aN="reload",aO="cover",aP="overdrive_spent",aQ="immobilized",aR="ammunition-limit",aS="targets",aT="$referenceId",aU="split",aV="blast",aW="end",aX="Last player end",aY="damage",aZ="weaken",a$="Immobilized: break free first.",a_="skill_files",a0="options",a1="end_turn_id",a2="spaces",a3="Your Support action is spent.",a4="movement-limit",a5="Needs 3 Valor.",a6="entries",a7="Your Attack action is spent.",a8="default",a9="walk",bb="valor_now",bc="shape",bd="escape",bf="some",bg=" cost double)",bh="exclusive",bi="find",bj="kind",bk="clear",bl="Rush needs a Move action.",bm="pending",bn="number",bo="charge",bp="set-up-limit",bq="radius",br="up to ",bs="Charging",bu="play",bv="string",bw="choice",bx="Ultimate",bz="basic-strike",bA=" ",bB="health_increment",bC="isPlayer",bD=".",bE="the next square costs ",bF="Indomitable",bG="Player card",bH="Nobody to escape from.",bI="protect",bJ="reach",bK="outline",bL="ultimate-valor-limit",bM="main",bN=", ",bO="trait_free_mods",bP="prone",bQ="smart-area-of-effect",bR="footprints",bS="ally",bT="critical_health_threshold",bU="Nobody is in reach.",bV="current",bW="free",bX="conquerors-pressure",bY="join",bZ="Run Fight with {}.",b$="healing",b_="This card is used.",b0="Not enough Valor.",b1="fields",b2="conditions",b3="final",b4=":",b5="count",b6="Stand up",b7="reduce",b8="label",b9="target",cb="flying",cc="support",cd="me_ref",cf="chosen",cg=" · Swift Step ",ch="ultimate-damage",ci="landbound-limit",cj="defend",ck="shield",cl="No choices yet.",cm="test",cn="values",co="/rush/0",cp="message",cq="No open square",cr="line",cs="unshift",cu="flatMap",cv="damage_type",cw="Attack action",cx="max_hp",cy="forms",cz="base",cA="blocked",cB="Weaken",cC="Move: ",cD="toward",cE="chain-attack",cF="limits",cG="enhancement_source",cH="fight_id",cI="grid",cJ="hypot",cK="valor-limit",cL="pick",cM="plan",cN="rush-attack",cO="agility",cP="barrier",cQ="talk",cR="referenceId",cS="core",cT=" and ",cU="chain",cV="ally-limit",cW="self-limit",cX="/rush",cY="Move there",cZ="/deal",c$="className",c_="minimum",c0="issued",c1="attack_id",c2="file",c3="overdrives_used",c4="Blocked: ",c5="crosshair",c6="TextInput",c7="map",c8="Only in ",c9="; ",db=" (",dc="sort",dd="away",df="|",dg="Free",dh="sparkles",di="hold",dj="px-1",dk="/who",dl="keys",dm="reload:",dn="spare",dp=" (ally)",dq="near",dr="marks",ds="modifiers",du="leapOnly",dv="#fcd34d",dx="#d9c9a3",dy="berserk",dz="/rush/1",dA="/rush/2"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[aA]||"")
return t?[t[1][aU]("")[b7]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[cm](e)?6.56:/^km/i[cm](e)?.002:2
async function n(game){const e=JSON.parse(JSON.stringify(await game.currentState.get())),n=e[c7]&&e[c7][cI]&&e[c7][cI][aA]
return t=n&&n.value?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const s=e(n),o=e(r),i=s&&o?Math[cJ](s[0]-o[0],s[1]-o[1]):0,l=i>=2?a/i:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const s="Valor combat",o={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},i=e=>String(e??"").toLowerCase(),l=e=>(e&&e.trackers||[])[bi](e=>e[af]===s),c=e=>String(e||"")[aU]("-")[c7](e=>e[ao](0,1).toUpperCase()+e[ao](1))[bY](bA),u=e=>e?e[bC]?bS:e.side||ax:ax,d=e=>Boolean(e)&&!e.out
function m(e,t){if(!e||!t||e===t||!e[aC])return null
let a=e[aC][t[af]]
if(bn!=typeof a){const n=Object[dl](e[aC])[bi](e=>i(e)===i(t[af]))
a=n?e[aC][n]:null}return bn==typeof a?r(a,e,t):null}const p=(e,t)=>{const a=m(e,t)
return null!=a&&a<=1.5}
function f(e,t){const a={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},n=[]
for(const r of e){if(!r.sign||!r.body[ad](b4))continue
if((t||[])[bf](e=>e&&r.body[ad](e)))continue
let e=r.body[ay](/slow to act/g,bA)[ay](/\(slow\)/g,bA)
for(const t of Object[dl](o)){const r=e.indexOf(t)
if(r<0)continue
const s=/^\s*(?:rank\s*)?(\d+)/.exec(e[ao](r+t[ab])),i=s?Math.max(1,Number(s[1])):1,[l,u,d]=o[t]
a[l]+=u+d*(i-1),n[ap](c(t[ay](/ /g,"-"))+bA+i),e=e[ao](0,r)+bA+e[ao](r+t[ab])}}return{sum:a,named:n}}const h=Math.max,g=Math.min,y=Math.round,k=Math.ceil,w=Math.floor,v=JSON.stringify,b=(e,t)=>(e.technique_reach||[])[bi](e=>e.key===t.key)
function _(t){for(const a of t[aD])for(const n of t[aD]){const t=a!==n&&a[aC]?a[aC][n[af]]:null,s=e(a),o=e(n),i=s&&o?Math[cJ](s[0]-o[0],s[1]-o[1]):0
if(bn==typeof t&&i>=2)return r(t,a,n)/i}return null}const S=e=>e?.[bi](e=>"Fight ID"===e[b8])?.text||"legacy",x=(e,t)=>{const a=t=>((e||[])[bi](e=>e.key===t)||{}).rank||0,n=a("health-limit")
return(n?Math.max(1,Math.ceil((t&&t[cx]||0)*n/10)):0)+(a("ultimate-health-limit")&&t&&t[bB]||0)},M=(e,t)=>{const a=e[cy]?.[bi](e=>e?.key&&cz!==e.key&&e[af]&&i(t)[ad](i(e[af])))
return a&&a.key!==(e.active_form||cz)&&a[af]}
function q(e,t,a){const n=t=>(e||[])[bi](e=>e.key===t),r=e=>(n(e)||{}).rank||0,s=t.hp||0,o=t[cx]||0,l=r(cK)||r(bL)
if(l&&l>(t[az]||0))return"Needs Valor "+l+" (has "+(t[az]||0)+")."
if(r("vitality-limit")&&s<=(t[bT]??Math[av](.4*o)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&s>o-(t[bB]||Math[av](o/5)))return"Only after losing a fifth of their Health."
if(x(e,t)&&s<=x(e,t))return"Costs "+x(e,t)+" Health (has "+s+")."
const c=n("form-limit"),u=i(t.active_form||cz)
if(c&&(c[b9]?i(c[b9])!==u:cz===u))return c8+(c[b9]||"a transformed")+" form."
if(!a)return null
const d=(a.mine||[])[ac](e=>i(e[aw])===i(a[af])&&bo!==e.at),m=new Set(d[ac](e=>aN!==e.at)[c7](e=>e[av])).size,p=d[ac](e=>aN===e.at)[ab]+(t[al]?.[aq]||[])[ac](e=>e===dm+a.fid+b4+i(a[af]))[ab]
if(r(aR)&&m>=4-r(aR))return"Out of ammunition: "+(4-r(aR))+" uses a fight."
if(r("reload-limit")&&m>p)return"Reload it first: a Support action."
if(r(bp)&&(a[av]||1)<=r(bp))return"Usable from round "+(r(bp)+1)+bD
const f=n("sequence-limit"),h=(a.mine||[])[ac](e=>aN!==e.at&&bo!==e.at)[c7](e=>i(e[aw]))
return f&&f[b9]&&Math.max(-1,...h[c7]((e,t)=>e.endsWith(i(f[b9]))?t:-1))<=h.lastIndexOf(i(a[af]))?"Use "+f[b9]+" first (Combo).":!r("airborne-limit")&&!r("drop-limit")||a[cb]?r("immobile-limit")&&a.moved>.5?"Not after moving this turn (Immobile).":r(a4)&&null!=a.moved&&a.moved+.5<r(a4)?"Move "+r(a4)+" spaces first (Run-up).":null:"Only while Flying."}const N=(e,t)=>aK===e[bj]?(e[bq]>1?"hits everyone within "+e[bq]+" spaces of you":"hits everyone beside you")+(e[dn]?", foes only":", allies too"):cr===e[bj]?"a line of "+t+" spaces: hits everyone on it, allies too"+(e[b5]>1?c9+e[b5]+" lines":""):aV===e[bj]?"a blast: hits everyone within "+e[bq]+" space(s) of the centre, allies too"+(e[b5]>1?c9+e[b5]+" blasts":""):"multi"===e[bj]?br+e[b5]+" targets":"one target",A=new WeakMap,C=t=>{let a=A.get(t)
if(!a){A.set(t,a=new Set)
for(const n of t.squares||[]){const[t,r=t]=n[aU](b4)[c7](t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let n=t[1];n<=r[1];n++)a.add(e+","+n)}}return a},T=(e,t,a)=>(e.terrain[bi](e=>a(e)&&C(e).has(t[0]+","+t[1]))||{})[af],O=(e,t)=>T(e,t,e=>"impassable"===e[bj]||cA===e.movement),$=(e,t)=>T(e,t,e=>/costs double/i[cm](e.note)),j=(e,t,a)=>Math.sign((t[0]-e[0])*(a[1]-e[1])-(t[1]-e[1])*(a[0]-e[0])),I=(e,t,a)=>{const n=[t[0]-.5,t[1]-.5],r=[a[0]-.5,a[1]-.5]
return e.walls[bf](e=>(e.points||[e.from,e.to])[c7](e=>[e.col,e.row])[bf]((e,t,a)=>t&&j(n,r,a[t-1])*j(n,r,e)<=0&&j(a[t-1],e,n)*j(a[t-1],e,r)<=0))}
function R(e,t,a){for(let n=1,r=e&&t&&a?Math.ceil(3*Math[cJ](a[0]-t[0],a[1]-t[1])):0;n<r;n++){const s=[0,1][c7](e=>Math[av](t[e]+(a[e]-t[e])*n/r)),o=String(s)!==String(t)&&String(s)!==String(a)&&O(e,s)
if(o)return o}return e&&t&&a&&I(e,t,a)?"a wall":null}const P=(e,t)=>/damage/[cm](t)&&(e&&e[a_]||[])[bf](e=>e&&[e.key,e.specialization][bf](e=>"advancedarmament"===i(e)[ay](/\W/g,""))),D=(e,t,a)=>P(e,t)||/damage/[cm](t)&&a[ad]("phasing-attack"),F=(e,t,a)=>e?"behind "+e:a||t.has(aO)||t.has("in cover")?aO:"",W=e=>{const t=e[c7]&&e[c7][cI]&&e[c7][cI][aA]
return t&&t.value?t.value/a(t.unit):_(e)},B=(e,t,a)=>{const n=Math.abs(t[0]-a[0]),r=Math.abs(t[1]-a[1])
return Math.max(n,r)+Math.min(n,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e[cI]||{}).measurement]??Math.SQRT2-1)},E=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],U=e=>({col:e[0]-1,row:e[1]-1}),V=(e,t)=>Math[cJ](e[0]-t[0],e[1]-t[1]),L=(t,a,n,r)=>{const s=a[aD][bi](t=>t!==n&&t[aA]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t[cI].columns||999)||r[1]>(t[cI].rows||999)?"the map's edge":O(t,r)||(s?s[af]+" stands on "+E(r):"")}
async function Y(t,a,n,r,s){const o=e(n),i=W(a),l=s/i+1e-6,c=e=>!L(t,a,n,e)
let u=r[ab]?L(t,a,n,r[0]):"",d=null
for(const e of r[ac](c)[ao](0,4)){const a=await t[a9](U(o),U(e)),n=a.path[c7](e=>[e.col+1,e.row+1])
if(!a.reachable){u=E(e)+" is cut off by walls or solid ground"
continue}let r=0,m=o,p=0,f=o
for(const e of n[ao](1)){if(r>l)break
const a=f,n=e[c7]((e,t)=>e-a[t]),o=Math.max(...n[c7](Math.abs))
for(let e=1;e<=o;e++){const d=a[c7]((t,a)=>Math[av](t+n[a]*e/o)),h=$(t,d),g=B(t,f,d)*(h?2:1)
if(!r&&g>l&&(u=bE+Math[av](g*i)+ar+(h?db+h+bg:"")+", more than "+s),r+=g,r>l)break
f=d,c(d)&&(m=d,p=r)}}if(r<=l)return{to:e,n:Math[av](r*i)}
d=d||String(m)!==String(o)&&{to:m,n:Math[av](p*i),short:1}}return d||{why:u||"no open square in reach"}}const z={"called-shot":1,intimidate:1,provoke:1,"size-up":1,"flunky-domination":1,duel:1,inspire:"",counterattack:0,"conquerors-pressure":1,cover:1},H={Unbreakable:3,"Exceed Limitations":3,"Burst of Speed":3,"Sudden Action":3,Indomitable:3,"Desperate Action":3,Charging:0},J={acceleration:"dexterity 1",analysis:"intuition 1","burning-passion":"resolve 1","resolute-aura":"aura 1","strength-of-will":"muscle 1","hardened-defense":"defense 8","hardened-resistance":"resistance 8","fighting-spirit":"strength_attack 8 agility_attack 8","blazing-might":"mind_attack 8 spirit_attack 8"},G=(e,t)=>J[e][aU](bA)[b7]((e,a,n,r)=>n%2?e:e[ah]([{stat:a,amount:Number(r[n+1])+("8"===r[n+1]?4*Math.max(0,(t||1)-1):0)}]),[]),Z={"Burst of Speed":{Move:1},"Sudden Action":{Support:1},Charging:{Attack:0,Move:0,Support:0}},Q="Determination",K=e=>bs===e?aW:e===Q||am===e||Z[e]?bu:null,X=(e,t)=>e[bi](e=>e[af]===t),ee=e=>e[af],te=game=>game.playerCharacter(),ae=(game,e)=>game.files("Character").get(e),ne=game=>game.currentState.turnOrder(),re=e=>({name:e[af],stamina:e[aE]||0}),se=e=>e[af]+(e[bS]?dp:""),oe=(e,t,a)=>e.update({scene_state:{...t,...a}}),ie=(e,t)=>w(t?e/2:e),le=e=>({$state:e}),ce=e=>({$cond:e,$then:!0,$else:!1}),ue=(e,t)=>ce({$state:e,eq:t}),de=(e,t)=>({action:"setState",params:{statePath:e,value:t}}),me=(e,t)=>({type:"Button",props:{...e,className:"w-full min-w-0 h-auto min-h-10 whitespace-normal break-words "+(e[c$]||"")},on:{press:t}}),pe=(e,t)=>({type:"Grid",props:{columns:e,gap:"xs"},children:t}),fe=(e,t,a,n,r=e=>({label:e,value:e}))=>({type:"Select",props:{label:e,...n,value:le(t),options:a[c7](r)}}),he=(e,t,a,n)=>({type:"Stepper",props:{label:e,value:le(t),min:a,max:n}}),ge=e=>jt({gap:"xs"},e),ye=(e,t,a)=>({type:"Table",props:{columns:e,rows:t,caption:a,wrapText:!0}}),ke=(e,t,a)=>({type:"Collapsible",props:{title:e,defaultOpen:!1,className:a},children:t})
let we=!1
const ve=(e,t)=>({action:t?cL:"act",params:we?{...e,fa:le("/fa")}:e}),be=e=>Object[cn](e[cM]||{})[ac](e=>az===e[bj]),_e=e=>be(e)[ah]([aB,ai,ak][c7](t=>e[cM]?.[t])[ac](Boolean)),Se=e=>e[cM]?.["v:Exceed Limitations"]?.maximum??e.stamina_now,xe=(e,t)=>_e(e)[b7]((e,a)=>e+(a.slot===t?0:a[az]||0),0),Me=(e,t,a)=>t.pays?t.pays[aU](bA)[0]:(t[cc]||cB===t[bj]||cc===a)&&e.pips[ai]?ai:aw===a?aB:ak,qe="Not enough Stamina for both.",Ne=e=>be(e)[0]?.[bh],Ae="Clear choices first.",Ce="Play the saved move first.",Te=e=>e[aB]?aB:e[ak]?ak:e[ai]?ai:null,Oe=(e,t)=>_e(e)[b7]((a,n)=>{return n.slot===t?a:n[bh]&&bu!==n[bh]||n.a?.em?{}:{...a,[n.slot]:h(0,a[n.slot]-1),...X(e[a0],n[af])?.rush&&{Move:0},...(r=n[af],am===r?{Move:1,Attack:1,Support:1}:Z[r])}
var r},{...e.pips}),$e=e=>aB!==e&&e?e+" action"+(ai===e?" (half Move)":""):null,je=(e,t,a=(ai===t?k(e/2):t?e:0))=>{return a+" spaces ("+(n=a,Math[av](2*n)+" m)")
var n},Ie=e=>a9===e||aw===e,Re=e=>e.pays?.[aU](bA)[0]||aB,Pe=e=>e.overdrives[ah]([{name:Q,cost:3,does:e[dq]?"Your attack on "+e[dq][b9]+" missed by "+e[dq].missed_by+". Add 5 and it hits for "+e[dq].hit_for+bD:"Add 5 to a near miss.",off:e[dq]?e[dq].off:"No near miss this turn."}])
function De(e,t){const a=t[af]
return e[cM]?.["v:"+a]?"Chosen. Clear choices to change.":Ne(e)||K(a)&&e[cM]||_e(e)[bf](e=>e[bh]||e.a.em)?Ae:e[aP]?.[ad](a)?"Already used.":bF===a&&_e(e)[bf](e=>bk===e.a.k)||_e(e)[bf](a=>a[c_]>e[bb]-xe(e)-t.cost)?Ae:t.off||((e,t)=>"Burst of Speed"===e&&t[aB]?"Spend Move first.":"Sudden Action"===e&&t[ai]?"Spend Support first.":null)(a,e.pips)||t.cost&&t.cost>e[bb]-xe(e)&&a5}const Fe=e=>e.mate?{...e,mate:0,options:e.mate}:e
function We(e,t,a){if(Ne(e)||t.slow&&e[cM]&&be(e)[ab])return Ae
if(t.off&&!(t[aE]<=Se(e)&&/^Needs \d+ Stamina\.$/[cm](t.off)))return t.off
const n=Me(e,t,a),r=e[bb]-xe(e,n)
return t.rush&&!Oe(e,n)[aB]?bl:(a?ag!==a:t.mates)||Ot(e,t)||Ct(t)?t[aE]&&_e(e)[b7]((e,t)=>e+(t.slot===n?0:t.cost),t[aE])>Se(e)?qe:bk===t.mk?.k&&e[cM]?.["v:Indomitable"]?"Indomitable clears this.":t[c_]>r||t[az]&&t[az]>r?b0:void 0:bU}const Be=(e,t)=>e[ac](e=>!e[aI]("fa:"))[ah]("fa:"+t)
async function Ee(game,e,t,a){if(e[cL]){const{pick:n,area:r,...s}=Fe(e),o={...s[cM],[n.slot]:{...n,a:t,says:a}},i=Object[cn](o)
return i[bf](e=>e[bh]||e.a.em)&&i[ab]>1&&Ft("This takes your whole turn. Clear choices first."),i[b7]((e,t)=>e+t.cost,0)>Se({...e,plan:o})&&Ft(qe),xe({plan:o})>h(0,e[bb])&&Ft(b0),{...s,view:bM,move:null,plan:o}}const n=await ae(game,e[cd]),r=n&&n[al]||{},s=_e(e),o=be(e),i=s[ao](o[ab]),l=i[c7](e=>e[aN]?{...e.a,reload:e[aN]}:e.a)
t&&l[ap](t)
const c=s[ab]||e.moved&&!e[cf]
let u=c&&e[a9][aA]
if(o[ab]){const a={k:az,names:o[c7](ee),end:!!t,needs:i[c7](({slot:e,cost:t,a})=>({slot:e,cost:t,a})),near:o[0].a[dq]}
a[aS]=(await wt({...a,turn:e[a1],square:u,check:!0}))[aS],l[cs](a)}const d=r[aq]||[],m=e.fa?Be(d,e.fa):d
return await oe(n,r,{card_marks:m[ah](l[c7](t=>{const a={...t,turn:e[a1],...c&&{batch:u||1}}
return u=null,"act:"+v(a)}))}),(s[ab]||ag===t?.k)&&await ht(game,bG,[null,e[c0],!0]),{...e,chosen:a,gm:"Run Do First. Run Fight with {}. The move and targets are saved."}}async function Ue(game,e,t,a,n,r,s,o){const{dirs:i,sqs:l,...c}=e[a9],{sq:u,how:d,gm:m,preview:p,pending:f,patch:h}=await yt({walk:v({...c,pl:t,pip:a,free:s,verify:o?.verify,who:e.turn,id:e[a1],plan:!!e[cL],walked:e.walked,issued:e[c0],revision:e.revision,clear:e[bm]})})
if(e[cL]||h){const t=u+aL+d
return{...await Et({},{game},p||!1,o),attack_id:e[c1],issued:e[c0],...h||{pending:f,moved:t,walked:(e.walked||[])[ah]({...e[cL],moved:t,says:cC+t})}}}const g={...e,chosen:n,moved:d,gm:m+" Narrate it. A new card follows."}
return r?Ee(game,g,r,n):g}const Ve=(e,t)=>({...e,people:e[aD][cu](e=>e!==t&&e[aA]?.[ad]("–")?[...C({squares:[e[aA][ay]("–",b4)]})][c7](t=>({...e,square:E(t[aU](",")[c7](Number))})):e)})
function Le(e,t){const a=(t[a6]||[])[c7](e=>i(e[af]))
for(const t of e[aD])!t[c2]||bS!==t.side||t[bC]||a[ad](i(t[af]))||(t.side=ax)
return a}const Ye=e=>({...e,people:e[aD][ac](e=>bS!==e.side&&!/^(?:down|knocked out|incapacitated|defeated|dead|unconscious|out cold)$/i[cm](e.out))})
async function ze(game,e){if(!e[c7]?.[cI]||e[c7].isParentMap)return null
const t=e=>(e.points?.[ab]?e.points:[e.from,e.to]).every(e=>null!=e.col&&null!=e.row)
let a=await((await game.currentLocation())?.map())
const n=aA!==a?.[cI]?.[bj]||!a.walls||!a.terrain||a.walls[bf](t)||a.terrain[bf](e=>"custom"!==e[bj]||"normal"!==e.movement||/costs double/i[cm](e.note))
n&&(a=await async function(game,e){const t=e[c7]
if(!t?.[cI]||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.[cI])return e}catch(e){if(e?.code)throw e}const a=new Error("Grid unavailable. Retry.")
throw a.code="GRID",a}(game,e))
const r=a.walls[ac](t)
return{...a,walls:r,plain:!n,verify:r[ab]<a.walls[ab]}}async function He(game,e,{scene:t,order:a}){const n=X(t[aD],e.turn)
n?.[aA]||Ft("Blocked: your token is not on the map.")
const r=await ze(game,t)
return r||Ft("Blocked: the map can't be read."),Le(t,a),[Ve(t,n),n,r]}const Je=(e,t,a,n,r)=>{const s=[n[0]+r[0],n[1]+r[1]],o=$(e,s),i=r[0]&&r[1]&&(O(e,[s[0],n[1]])||O(e,[n[0],s[1]]))
return L(e,t,a,s)||(I(e,n,s)?"a wall":i?"the corner of "+i:[s,W(t)*B(e,n,s)*(o?2:1),o])},Ge=e=>e?" (with my "+e+")":""
async function Ze(t,a,n,{who:r,aim:s,far:o}){const i=X(a[aD],r)
if(aO===s)return async function(t,a,n,r,s){const o=e(n),i=e(r),l=W(a),c=Math.floor(s/l),u=e(void 0)||o,d=[]
if(!(t&&o&&i&&l))return null
if(R(t,o,i))return{stay:R(t,o,i)}
for(let e=-c;e<=c;e++)for(let a=-c;a<=c;a++){const n=[o[0]+e,o[1]+a]
Math[cJ](e,a)<=c&&R(t,n,i)&&d[ap](n)}const m=await Y(t,a,n,d[dc]((e,t)=>V(e,u)-V(t,u)),s)
return m&&!m.short&&m.to?{...m,behind:R(t,m.to,i)}:{why:"no square in reach has cover from "+r[af]}}(t,a,n,i,t.plain?0:o)
const l=await function(t,a,n,r,s,o){const i=e(n),l=e(s),c=W(a),u=i&&l&&V(i,l),d=Math.floor(1.5/c),m=[]
if(!t||!u||!c||dd!==r&&u*c<=1.5)return null
if(dd===r)m[ap]([0,1][c7](e=>i[e]+Math[av]((i[e]-l[e])/u*Math.max(1,Math.floor(o/c)))))
else for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)Math[cJ](e,t)*c<=1.5&&m[ap]([l[0]+e,l[1]+t])
return Y(t,a,n,m[dc]((e,t)=>V(e,i)-V(t,i)),o)}(t,a,n,s,i,o)
return l?.to&&cD===s&&!t.verify?Xe(t,a,n,o,E(l.to),l.n):l}function Qe(t,a,n,r,s){const o=Ye(a),i=[]
let l,c,u=e(n),d=0,m=""
for(;bv!=typeof(l=Je(t,o,n,u,r))&&d+l[1]<=s+1e-6;)d+=l[1],u=l[0],m||=l[2],L(t,a,n,u)||(c={to:u,n:y(d),g:m,via:i[ao]()}),i[ap](E(u))
return c||{why:d?E(u)+" is occupied":bv==typeof l?l:bE+y(l[1])+ar+(l[2]?db+l[2]+bg:"")+bN+w(s)+" left"}}function Ke(t,a,n,r,s){const o=t=>new Set(t[aD][ac](e=>e!==n)[c7](t=>""+e(t))),i=o(Ye(a)),l=o(a),c={...a,people:[]},u=e(n),d=new Map([[""+u,[u,0]]]),m=()=>[...d[cn]()][ac](([e,t])=>t&&!l.has(""+e))[dc]((e,t)=>e[1]-t[1])
let p=[u]
for(let e=1;p[ab];e++){const o=p
p=[]
for(const e of o){const a=d.get(""+e)[1]
for(const o of Object[cn](at)){const l=Je(t,c,n,e,o)
if(bv==typeof l)continue
const u=""+l[0],m=a+l[1],f=d.get(u)
m>r+1e-6||f&&f[1]<=m||i.has(u)||(d.set(u,[l[0],m,!s&&(d.get(""+e)[2]||[])[ah](E(e))]),p[ap](l[0]))}}if(!0===s&&d.size>100){const t=m()
if(t[ab]>=100&&(e+1)*W(a)>t[99][1]+1e-6)return t}}return m()}function Xe(e,t,a,n,r,s=1/0){const o=Ke(e,t,a,n)[bi](e=>E(e[0])===r)
return o&&y(o[1])<=s?{to:o[0],n:y(o[1]),via:o[2][ao](1),exact:o[1]}:{why:r+" is occupied or out of reach"}}const et=(e,t,a)=>E(e)+bN+y(t)+ar+(a?db+a+bg:"")
function tt(e,t,a,n,r,s,o){const i=Ke(e,t,a,n+(r||0),o||!0)
return(o?i[ac](([e])=>e.every((e,t)=>Math.abs(e-o[t])<7)):i[ao](0,100))[c7](([t,a])=>{const r=y(a)-n
return et(t,a,$(e,t))+(r>0?cg+r+(s?" free":" St"):"")})}const at={N:[0,-1,"↑","north"],NE:[1,-1,"↗","north-east"],E:[1,0,"→","east"],SE:[1,1,"↘","south-east"],S:[0,1,"↓","south"],SW:[-1,1,"↙","south-west"],W:[-1,0,"←","west"],NW:[-1,-1,"↖","north-west"]}
function nt(e,t){return t&&t.tracker===s&&t[bV]?ot(e)+b4+t[av]+b4+t[bV]:null}const rt={attack:"Attack",protect:"Protect",hold:"Hold"}
function st(e,t){const[a,n]=(""+(e||""))[aU](df),r=a===t?/^(attack|protect|hold)(?::(.*))?$/.exec(n||""):null
return r?rt[r[1]]+(r[2]?bA+r[2]:""):dg}const ot=e=>S(l(e)?.[b1]),it=(e,t)=>(e&&e[a_]||[])[ah](e&&e.flaw_files||[])[cu](e=>(e&&e.tr||[])[ac](e=>e&&e.when===t)[c7](t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),lt=e=>!!e&&bn==typeof e.hp&&e.hp<=(e=>e&&(e[az]||0)>=2&&it(e,"falls")[bf](e=>"stand"===e.does)?-(e[bB]||Math.ceil((e[cx]||0)/5)):0)(e),ct=e=>(e=>!!e&&!lt(e)&&(e.hp||0)<=(e[bT]||0))(e)?it(e,"critical"):[],ut=(e,t)=>e[ac](e=>e.does===t)[b7]((e,t)=>e+t.n,0),dt="Script Memory",mt=async(game,e)=>await game.files(dt).get(dt)||(e?await game.files(dt).create({name:dt,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),pt=async(game,e,t)=>{const a=await mt(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON.stringify(n))},ft=(game,e)=>pt(game,dr,e),ht=(game,e,t)=>async function(game,e,t,a){const n=await mt(game,!0),r={...n&&n[dr]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n.update({[e]:r})}(game,dr,e,t)
async function gt(game,e,t){const{chosen:a,gm:n}=await wt({direct:e[dq],land:t})
return{...e,near:null,chosen:a,gm:n}}const yt=e=>scripts.fightMoves({by:"f5x",...e}),kt=e=>yt({pick:v(e)}),wt=e=>yt({valor:v(e)})
async function vt(game,e,t,a){const n=X(e.overdrives,t)
n||Ft(t+aj),n.off&&Ft(n.off),e[aP][ad](t)&&Ft("You already used "+t+bD)
const r=await wt({legacy:!0,press:a,turn:e[a1],names:[t]})
return{...e,valor_now:r[az],overdrive_spent:[...e[aP],t],gm:r.gm||e.gm}}async function bt(game,e,t){const a=await ne(game),r=await n(game),s=nt(r,a)
s!==(e[a1]||"legacy:"+e[av]+b4+e.turn)&&Ft("Card from a different turn. Use the latest card.")
const o=await ft(game,bG),i=(t?.[al]?.[aq]||[])[ac](e=>/^(act|mv):/[cm](e))
return((o?o[2]||e[c0]!==o[1]:e[c0]>1)||t&&(i[ab]>1||i[0]!==e[bm]))&&Ft(an),{id:s,scene:r,order:a}}const _t=(e,t)=>{const a=Wt((e?.[ds]||[])[ah](e?.[aJ]||[]),t)
return a?a.rank||1:0},St=(e,t,a)=>({action:"view",params:{which:e,move:t,center:a}}),xt=(e,t)=>({...St(e,t),onSuccess:{set:{"/rush":Tt}}}),Mt=()=>ge([me({label:"Back to my turn",variant:au,icon:"arrow-left"},St(bM))]),qt=e=>de(e,{$cond:ue(e,1).$cond,$then:0,$else:1}),Nt=(e,t,a,n)=>ge([me({label:t,variant:bw,icon:a,selected:ue(e,1),description:n},qt(e))]),At=e=>!e.mercy&&[ak,bx][ad](e[bj]),Ct=e=>e.sweep?e.sweep[ac](e=>!e.endsWith(dp))[ab]:e[aS][ac](e=>!e[du])[ab],Tt=["",0,0,""],Ot=(e,t)=>t?.rush&&e[a9][cI],$t=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),jt=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),It=(e,t)=>jt({gap:"none"},[$t(e,dv,"font-serif font-bold"),t?$t(t,dx,"text-sm"):null]),Rt="Damage pending. Wait for the player on the Fight card.",Pt=(e,t,a)=>{return e?.wait===t&&e.reaction&&(n=a,r=e.reaction,!(Boolean(r)&&((n&&n[al]||{})[aq]||[])[ad]("roll:"+r)))
var n,r},Dt=(e,t,a=[...t?.[ds]||[],...t?.[aJ]||[]][c7](e=>e.key||e))=>a[ad](cN)||!a[ad]("ramming-attack")&&(e?.[bO]||[])[bf](e=>cN===(e.key||e)),Ft=e=>{throw new Error(e)},Wt=(e,t)=>e?.[bi](e=>e?.key===t),Bt=(e,t)=>_t(t,cE)||+(e[bO]?.[ad](cE)||!1)
async function Et({spend:a,scene:r,recap:o},{game},w,x,A){const C=await pt(game,"fight","now")
if((C?.settlement||C?.close?.settled)&&Ft("Fight paused for a settlement. Run Fight."),C?.asked&&aF===a&&!C.close){const e=await wt({rescue:!0})
if(e.gm)return{gm:e.gm}}const T=void 0===w&&await te(game)
if(T?.[al]?.[aq]?.[bf](e=>e[aI]("act:"))&&Ft(bZ),!a&&!r?.[bf](e=>e.trim())&&!o&&T&&C?.tell===game.currentTurn&&Date.now()-C.tellAt<2e3){for(;Date.now()-C.tellAt<2e3;);Ft("The round is untold. Run playerTurn with scene: the story Fight asked for, as a list of sentences.")}if(!a&&T&&null!=C?.wait&&C.wait!==game.currentTurn&&Ft(bZ),!a&&T&&Pt(C,game.currentTurn,T)){const e=await n(game),t=e[aD][bi](e=>e[bC]&&!e.out&&e[c2]?.[cR]===T[aT])
let a=await ne(game)
if(t&&t[af]===a?.[bV]&&C[bm]){const n=a[a6].findIndex(e=>e[af]===t[af]),r=l(e)?.[b1][bi](e=>aX===e[b8])?.text?.[aU](df)[1]
n>=0&&r===a[a6].at(n-1)?.[af]&&(a={...a,current:r,round:a[av]-(n?0:1)})}if(t&&t[af]!==a?.[bV]&&C.key&&C.key===nt(e,a))return{gm:Rt}}const O=T?.[al]?.[aq]?.[bf](e=>/^(hit|mv):/[cm](e))?(await yt({})).said:[],$=await async function(game){const e=/```json([^`]*)/.exec((await game.files("Lore").get("Script Data - Fight Card Texts")||{}).content)
return e||Ft("Cannot read Script Data - Fight Card Texts."),JSON.parse(e[1])}(game),j=await n(game),I=await ne(game)
I&&I.tracker===s||Ft("No Valor fight is running."),I[bV]||Ft("Nobody's turn is open yet. Run Fight with {}.")
const E=j[aD][ac](e=>e[bC]),U=i(I[bV]),L=E[bi](e=>i(e[af])===U),Y=E[bi](e=>!e.out&&i(e[af])===U)||E[bi](d)
!Y&&L?.out&&Ft(L[af]+" is "+L.out+" and cannot act. Run Fight."),Y||Ft("The player's character is not in the fight."),U!==i(Y[af])&&Ft("It is "+I[bV]+"'s turn, not "+Y[af]+"'s. Run Fight.")
const Z=l(j),Q=Z?.[b1][bi](e=>"Fighters"===e[b8]),K=e=>Q?.[a6]?.[bi](t=>t.ref&&i(t.ref[af])===i(e)),le=K(Y[af]),ce={Attack:0,Move:0,Support:0},ue=e=>b5===e[bj]&&e[b8] in ce,de=(e,t)=>{for(const a of le?.[b1]||[])ue(a)&&(ce[a[b8]]=a[e]||t)}
de("value",0)
const me=Y[aA]?x||await ze(game,j):null
if(w){const[a,n]=w
n&&(ce[n]=h(0,ce[n]-1)),Y[aA]=a
for(const a of j[aD])if(a!==Y&&e(a)){const n=B(me,e(Y),e(a))*W(j)*(t||2);(Y[aC]||={})[a[af]]=(a[aC]||={})[Y[af]]=n}}const pe=(await async function(game,e){const t=l(e)?.[b1]||[],a=e=>t[bi](t=>t[b8]===e)?.items||[],n=a("Moves used"),r=a("Ultimates used")[ah](n[ab]>=16?(await async function(game,e){const t=S(e),a=(await mt(game))?.fight?.moves
return{id:t,rows:a?.id===t?a.rows:[]}}(game,t)).rows:[],n)
return r[cu](({text:e,note:t})=>{const a=/^R(\d+) (.+?) → (.+?): (.+)$/.exec(e)
return a?[{round:+a[1],by:a[2],at:a[3],move:a[4],note:t}]:[]})}(game,j))[ac](e=>i(e.by)===i(Y[af])),fe=e=>(e=>{const t=e&&e[b1][bi](e=>"text"===e[bj]&&"Effects"===e[b8])
return t?t.text:""})(K(e)),he=e=>{return(t=fe(e))&&"—"!==String(t).trim()?String(t)[aU](" | ")[c7](e=>e.trim())[ac](Boolean)[c7](e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[ao](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[cm](a),body:i(a[ay](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]
var t},ge=e=>{const t=he(e[af]),a=e.details?.[b2]?i(e.details[b2])[aU](",")[c7](e=>e.trim()):[]
return{has:e=>t[bf](t=>t.body[aI](e))||a[bf](t=>t[aI](e)),move:f(t,e===Y?(ke.temporary_effects||[])[c7](e=>i(e.source))[ac](Boolean):[]).sum[aw]}},ye=Y[c2]?.[cR]||null,ke=Y[c2]&&(!O[ab]&&ye&&ye===T?.[aT]?T:await ae(game,Y[c2]))
ke||Ft(Y[af]+" has no Character file."),a||ke[az]>=H[aF]||void 0!==w||!lt(ke)||ke[b2]?.[ad]("Rising")||Ft(Y[af]+" is down and gets no card. Write what is still untold as story text and end the reply there.")
const we=ke.technique_view||[],ve=ke[a_]||[],be=(e,...t)=>we[ac](e=>!1!==e.usable&&t[ad](e[cS]))[ao](0,e),_e=async(e,t)=>{try{return t[ab]?await game.files(e).getMany(t):[]}catch(e){return[]}},Se=e=>_e("Technique",e[c7](ee)),xe=nt(j,I),Me=ke[al]||{},qe=Me[c3]||[],Ne=Me[aq]||[],Ae=qe[ad]("da:"+xe)
if(qe[ad]("da:"+xe[ay](b4+I[av]+b4,b4+(I[av]-1)+b4))&&Ft(Y[af]+($.waitTurn||" skips. Run Fight.")),Ae&&!qe[ad]("dad:"+xe)&&Z){de("max",1)
const{name:e,...t}=Z
await game.currentState.update({trackers:{[s]:{...t,fields:Z[b1][c7](e=>aX===e[b8]?{...e,text:String(e.text||"")[aU](df)[0]+df+Y[af]+df+(Y[aA]||"")}:e!==Q?e:{...e,entries:e[a6][c7](e=>e!==le?e:{...e,fields:e[b1][c7](e=>ue(e)?{...e,value:e.max||1}:e)})})}}}),await oe(ke,Me,{overdrives_used:qe[ah](["dad:"+xe])})}const Oe=Le(j,I),Ie=e=>Oe[ad](i(e[af])),Re=((e,t)=>ax===u(t)?[]:e[aD][ac](e=>e!==t&&d(e)&&ax!==u(e)&&u(e)!==u(t)))(j,Y),Pe=((e,t)=>ax===u(t)?[]:e[aD][ac](e=>e!==t&&d(e)&&u(e)===u(t)))(j,Y),De=ge(Y),Fe=De.has(aQ),We=((e,t)=>[ak,aB,ai].every(a=>e[a]&&e[a]>=((t||[])[bi](e=>e[b8]===a)?.max||1)))(ce,le?.[b1]),Be=it(ke,aw),Ee=Be[bf](e=>bW===e.does),Ue=Ee?" free":" St",Ye=ce[aB]&&+(Ne[bi](e=>e[aI]("sm:"+xe+b4))||"")[aU](b4).pop()||0,He=h(0,(ke[aw]||0)+De[aw]-Ye),Je=be(10,aY,aZ,ch),Ke=await Se(Je),Xe=ot(j),rt=function(t,a){const n=l(t)?.[b1][bi](e=>aX===e[b8]),[,r,s]=String(n?.text||"")[aU](df),o=e({square:s}),i=e(a),c=_(t)
return a&&r===a[af]&&o&&i&&c?Math[cJ](o[0]-i[0],o[1]-i[1])*c:null}(j,Y),dt=e=>(e[cF]||[])[ah](e.variant_limits||[]),ft=e=>{const t=M(ke,e[af])
return t&&c8+t+" form."},ht=e=>({name:e[af],round:I[av],fid:Xe,mine:pe,moved:rt,flying:De.has(cb)}),kt=(e,t)=>Wt(e.lims,t)?.rank||0,bt=Je[ah](Wt(Je,bz)?[]:function(e){const t=e.attacks||{},a=(t.strength||0)>=(t[cO]||0)?"strength":cO
return{key:bz,name:"Basic Strike",core:aY,core_power:1,attribute:a,level:1,stamina:0,attack:t[a]||0,roll:(e.active_attributes||{})[cO===a?"dexterity":"muscle"]||0,damage:20+(t[a]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(ke))[c7]((e,t)=>{const a=Ke[t]||{},n=a[ds]||[],r=b(ke,e)||(bz===e.key?{spaces:1,reach:"adjacent",shape:{kind:"single",count:1,radius:0}}:null),s=r&&null!=r[a2]?r:null
return{lims:dt(a),blocked:ft(e)||q(a[cF],ke,ht(e)),cool:Wt(a[cF],"cooldown-limit")?.rank||0,shape:r?.[bc],chain:Bt(e,a),mods:n[ah](a[aJ]||[])[c7](e=>e.key)[ah](e[bO]||[]),rush:Dt(e,a),flaws:(a.flaw_grants||[])[c7](e=>c(e.flaw?.slug||e.flaw)+bA+(e.rank||1)),reachRaw:r?String(r[bJ]||"")+(r[bq]?", radius "+r[bq]:""):"",name:e[af],key:e.key,attribute:e.attribute,roll:e.roll||0,stamina:e[aE]||0,haki:e.haki,weapon_required:!0===e.weapon_required,damage_type:e[cv],core:e[cS],damage:e[aY]||0,reach:s,ultimate:ch===e[cS]}})[ac](e=>e[bJ]),St=e=>({p:e,name:e[af],d:m(Y,e),on:Pe[ac](t=>p(t,e))}),xt=(A?Pe:Re)[c7](t=>{const a=ge(t),n=me&&R(me,e(Y),e(t))
return{...St(t),open:[bP,aQ,"launched","shaken"][ac](e=>a.has(e)),cover:F(n,a)}}),Mt=xt[ac](e=>null!=e.d&&e.d<=1.5),qt=xt[ah]((A?Re:Pe)[c7](e=>({...St(e),ally:!A}))),Nt=(e,t,a)=>aV===e[bc][bj]?null==t.d||t.d-a<=h(1,e[bJ][a2]-e[bc][bq])+.5:((e,t,a)=>null==t.d||t.d-a<=e[bJ][a2]+.5)(e,t,a),At=(t,a)=>qt[ac](n=>n[af]===a[af]||function(t,a,n,r,s,o,i,l,c){if(null==l)return!1
if(aV===t[bj])return l<=t[bq]+.5
const u=cr===t[bj]&&o>0&&function(t,a,n,r,s,o,i){const l=e(t),c=e(a),u=e(n)
if(l&&c&&u&&r){const e=[c[0]-l[0],c[1]-l[1]],t=[u[0]-l[0],u[1]-l[1]],a=Math[cJ](e[0],e[1])
if(a)return[(t[0]*e[0]+t[1]*e[1])/a/a*r,Math.abs(t[0]*e[1]-t[1]*e[0])/a*(i||r/a)]}if(!r||null==s||null==o)return null
const d=(s*s+r*r-o*o)/(2*r)
return[d,Math.sqrt(Math.max(0,s*s-d*d))]}(n,r,s,o,i,l,c)
return!(!u||"me"!==t.from&&(u[0]>o+.5||u[0]<o-t[cr]-.5))&&u[0]>0&&u[0]<=a[a2]+.5&&u[1]<=t[bq]+.5+1e-6}(t[bc],t[bJ],Y,a.p,n.p,a.d,n.d,m(a.p,n.p),W(j))),Ct=(e,t)=>(e.d??99)-(t.d??99),Tt=xt[ac](e=>bt[bf](t=>Nt(t,e,0)))[dc](Ct)[ao](0,6),Ot=Tt[ab]?await scripts.fightBoost({by:"f5x",preview:v({user:Y[af],moves:bt[c7](({lims:e,...t})=>({...t,ryuo:P(ke,t[cS]),passes:D(ke,t[cS],t.mods)})),foes:Tt[c7](({name:e,d:t,on:a,open:n,cover:r})=>({name:e,d:t,flanks:a[ab],open:n[ab]>0,cover:!!r}))})}):null,$t=(e,t)=>Ot?.[cn]?.[e[af]]?.[t[af]]||$.unknown||"—",jt=[]
for(const e of xt)for(const t of e.open)jt[ap](e[af]+bA+($["foe-"+t]||"is "+t)+bD)
for(const e of xt)e.on[ab]&&jt[ap](e[af]+" has "+e.on[ao](0,2)[c7](ee)[bY](cT)+($.flank||" beside them. Attack +")+g(2,e.on[ab])+bD)
for(const e of xt)e[aO]&&jt[ap](e[af]+" is in cover"+(aO!==e[aO]?db+e[aO]+")":"")+": +2 to their Defense rolls.")
Mt[ab]>=2&&jt[ap](Mt[ab]+($.outnumbered||" foes. Their attacks +")+g(2,Mt[ab]-1)+bD)
for(const e of[bP,aQ,"shaken"])De.has(e)&&jt[ap]($["self-"+e]||"You are "+e+bD)
const It=(ke[aE]||0)-(w?.[2]||0),Ut=ce[ai]||ce[ak]?null:a3,Vt=e=>(e[aE]||0)>It?"Needs "+e[aE]+" Stamina.":null,Lt=ke.technique_cards||[],Yt=(e,t)=>((e,t,a,n,r=a?.ranged)=>t.has(cb)&&!e.has(cb)&&(n||!r&&!a?.area))(De,ge(t),e[bJ],kt(e,ci)),zt=(e,t,a)=>{if(t.out)return""+t.out
if(!a)return"not a foe"
if(!e[cU]&&!e.rush&&!Nt(e,a,0))return"out of reach ("+(null==a.d?"unknown":y(a.d)+ar)+", reach "+e[bJ][a2]+")"+(Nt(e,a,He)?": in reach after a Move":"")
if(kt(e,"team-limit")&&!a.on[ab])return $.team||"Needs an ally."
const n=kt(e,"minimum-range-limit")
return n&&null!=a.d&&a.d<=n+.01?"too close (Minimum Range "+n+")":Yt(e,t)?kt(e,ci)?"flying (Landbound)":$.flight||"Flying":""},Ht=new Map(xt[c7](e=>[e.p,e])),Jt=j[aD][ac](e=>e!==Y&&ax!==u(e))[dc]((e,t)=>(m(Y,e)??99)-(m(Y,t)??99)),Gt=it(ke,ag),Zt=bt[c7](e=>{const t=Wt(Lt,e.key)||{},a=kt(e,"slow-limit"),n=kt(e,bL),r=kt(e,cK),s=aV===e[bc][bj]||cr===e[bc][bj],o=(l=e[bc][bq],u=e[bJ],l&&u&&u.ranged?Math.max(1.5,u[a2]+.5):1.5)
var l,u
const d=aK===e[bc][bj]?qt[ac](t=>{return null!=t.d&&t.d<=o&&(a=t.p,Boolean(a&&(a[c2]||a.of)))&&!(t[bS]&&e[bc][dn])&&!Yt(e,t.p)
var a}):null,m=pe[ac](t=>t[aw]===e[af]&&bo!==t.at),p=e.ultimate&&m[ab],f=h(-1,...m[c7](e=>e[av])),y=e.cool>0&&f>=0&&I[av]>f&&I[av]-f<=e.cool?"On cooldown this turn (used in round "+f+"): ready on your "+(f+e.cool===I[av]?"next turn (round ":"turn in round ")+(f+e.cool+1)+(f+e.cool===I[av]?").":bD):null,k=[],w=[]
let v
if(aK!==e[bc][bj])for(const t of Jt){const a=Ht.get(t)
if(A&&!a)continue
const n=zt(e,t,a),r=St(t)
a||e.rush||!Pe[ad](t)||!Nt(e,r,0)||zt(e,t,r)||(v=1),n?w[ap]([t[af],n]):k[ap]({name:a[af],stats:$t(e,a),...e[cU]&&!Nt(e,a,0)&&{leapOnly:!0},hits:s?(A?[a[af]]:[])[ah](At(e,a)[c7](se)):null})}const b=kt(e,"charge-time-limit")&&((e,t,a)=>{const n=(e||[])[ac](e=>i(e[aw])===i(t)&&aN!==e.at).pop()
return n&&bo===n.at?n[av]<a?"ready":"wait":bo})(pe,e[af],I[av]),_=e.mods[c7](e=>$["mod-"+e]||!$["mod-knock-down"]&&c(e))[ac](Boolean)[ah](e.flaws[ab]?["weakens for 3 rounds: "+e.flaws[bY](bN)]:[],b?["ready"===b?"charged: it fires now":"Charge Time: "+("wait"===b?"charged this turn":"this turn only charges it")+"; it fires on your next turn (round "+(I[av]+1)+")"]:[])
return{name:e[af],kind:e.ultimate?bx:aZ===e[cS]?cB:ak,stamina:e[aE]||0,pays:aZ===e[cS]&&!ce[ai]&&ce[ak]?cw:null,rush:e.rush||void 0,...a&&{slow:1},...n&&{valor:n},...r&&{minimum:r},mercy:!!Wt(e.lims,"mercy-limit")||void 0,reck:aZ!==e[cS]&&ut(Gt,"reckless")||void 0,emp:aY!==e[cS]||e.rush||a||!We?void 0:ut(Gt,"empower")||void 0,spare:(s||d&&!e[bc][dn])&&e.mods[ad](bQ)?(d||qt)[c7](ee):void 0,off:!e.rush||ce[aB]&&He&&!Fe?e[cA]?e[cA]:a&&!We?$.slow||"Slow: full turn.":aZ===e[cS]?Ut||y||Vt(e):ce[ak]?p?"Used this fight.":y||Vt(e):a7:bl,shape:e.rush?"move through foes":N(e[bc],e[bJ][a2]),chain:(e.rush&&!me?h(1,g(He,k[ab])-1):e[cU])||void 0,max:aK===e[bc][bj]?0:e[bc][b5],sweep:d?d[c7](se):null,sweep_stats:d?d[c7](t=>t[bS]?t[af]+" (ally): hit too":t[af]+": "+$t(e,t)):null,mates:v,targets:k,no:aK===e[bc][bj]?null:w,damage:aZ===e[cS]?"none (a Weaken)":(e[aY]||0)+bA+(t[cv]||e[cv]||"")+(t.haki||e.haki?", Haki":"")+" before Defense",effect:_[ab]?_[bY](c9):"none beyond damage",reach:e.reachRaw||(e[bJ][a2]<=1?"beside":e[bJ][a2]+ar)}}),Qt=ce[ak]?null:a7,Kt=[{name:"Defend",effect:$[cj]||"+1 Defense",off:Qt,says:"I Defend with my Attack action.",mk:{k:cj}}],Xt=it(ke,"falls")[bf](e=>b3===e.does)&&!qe[ad](b3)?be(99,aY)[ac](e=>!M(ke,e[af]))[dc]((e,t)=>t.level-e.level||t.core_power-e.core_power)[c7](ee):[],ea=Te(ce),ta=$e(ea),aa=w?Ce:ea?null:"No action left to move with.",na=ai===ea,ra=De.has(bP),sa=ie(He,ra),oa=na?k(sa/2):sa,ia=Fe?0:h(0,oa-(Mt[ab]?1:0)),la=xt[ao]()[dc](Ct)[0],ca=Mt[0]||la,ua=me&&xt[ab],da=ua&&Ve(j,Y),ma=ua&&!Fe?g(ut(Be,"swift"),Ee?99:It):0,pa=(e,t,a)=>({name:e,effect:t,...a,pays:ta,off:aa,says:cC+e+Ge(ta)+bD}),fa=Fe?[{...pa("Break free","ends Immobilized; no move"),w:aQ}]:xt[ac](e=>null==e.d||e.d>1.5)[dc]((e,t)=>(e.d||0)-(t.d||0))[ao](0,3)[c7](e=>{const t=null!=e.d&&e.d-1.5>oa&&e.d-1.5<=oa+ma?oa+ma:oa
return pa("Close in on "+e[af],null==e.d?br+oa+ar:e.d-1.5<=t?"reach their side ("+k(e.d-1)+ar+(t>oa?", with Swift Step"+(Ee?", free":": 1 Stamina a space past "+oa):"")+")":oa+" spaces toward them; you end "+k(e.d-oa)+" spaces from them",{aim:cD,who:e[af],far:t,...t>oa&&{free:oa}})})[ah]([pa("Fall back",br+oa+" spaces away"+(Mt[ab]?", 1 extra space to leave "+Mt[0][af]:""),ca?{aim:dd,who:ca[af],far:ia}:null)],De.has(bP)?[{...pa(b6,"ends Prone; no move"),w:bP}]:[])
la&&!Fe&&fa[ap](pa("Take cover",ua?br+oa+" spaces, behind cover from "+la[af]:"+2 Defense until you move",ua?{aim:aO,who:la[af],far:oa}:{cover:1}))
const ha=ua&&ce[ai]&&Wt(ve,"mobile-cover")&&Pe[bi](e=>!p(e,Y)&&(m(e,Y)??99)<=oa+.5)
if(ha&&fa[ap]({...pa("Cover "+ha[af],$.coverMove||"Mobile Cover",{aim:cD,who:ha[af],far:oa}),mk:{k:aH,s:"Cover"}}),ma&&Be[bf](e=>"swap"===e.does))for(const[t,a]of xt[c7](e=>e.p)[ah](Pe)[c7](t=>[t,e(t)?y(V(e(t),e(Y))*W(j)):99])[ac](e=>e[1]<=ma)[dc]((e,t)=>e[1]-t[1])[ao](0,3))fa[ap]({...pa("Swap places with "+t[af],"Transposition: a Swift Step of "+a+" spaces, "+(Ee?bW:a+" Stamina")+(u(t)===u(Y)?"":c9+($.swap||"they resist"))),mk:{k:"swap",o:t[af]}})
if(ua)for(const e of fa[ac](e=>e.aim&&!e.off)){const t=await Ze(me,da,Y,e)
t&&t.to?e.effect+="; to "+et(t.to,t.n)+(t.n>(e[bW]??99)?cg+(t.n-e[bW])+Ue:""):e.off=c4+(t?t.why||"you already have cover (behind "+t.stay+")":"you stand there already")+bD}const ga=ua&&ia>=1?Object.fromEntries(Object[a6](at)[c7](([e,t])=>{const a=Qe(me,da,Y,t,ia)
return[e,a.to?[et(a.to,a.n,a.g)]:a.why]})):null,ya=ga&&tt(me,da,Y,ia,ma,Ee),ka={max:ia,full:He,...ra&&{pr:1},...ma&&{sw:ma,...Ee&&{fr:1}},...ua&&ce[aB]&&!Ye&&Be[bf](e=>aU===e.does)&&{sp:1},...Ye&&{sm:Ye},pays:ta,off:aa||(Fe?a$:ia<1?"No movement left this turn.":null),square:Y[aA]||null,...ua&&{grid:1,dirs:ga,sqs:ya},leave:Mt[0]?.[af]||null},wa={foe:la?.[af]||null,bonus:Mt[ab]?0:2,off:la?Fe?a$:We?null:$[bd]||"Needs a full turn.":bH},va=ce[ai]?null:ce[ak]?cw:null,ba=(e,t)=>Ut||q(e[cF],ke,ht(t)),_a=va?ak:ai,Sa=e=>e[ay](/ \d+$/,""),xa=e=>e[c2]?e[af]:Sa(e[af])+df+e.of?.[cR],Ma=Object[dl](C?.tk||{})[c7](Sa),qa=Re[ac](e=>d(e)&&!e.hidden),Na={to:Object[cn](Object.fromEntries(qa[c7](e=>[xa(e),qa[ac](t=>xa(t)===xa(e))[c7](e=>e[af])]))),p:_a,off:null},Aa=Na.to[ac](e=>!Ma[ad](Sa(e[0])))
Na.off=Object[cn](C?.tk||{})[ad](xe)?"You already tried this turn.":Ut||(Aa[ab]?null:"You already tried everyone here."),Aa[ab]&&(Na.to=Aa)
const Ca=(e,t,a)=>De.has(i(t))?[{name:e,effect:"ends "+t,pays:va,off:Ut,says:"Support: I "+a+bD,mk:{k:bk,w:i(t),p:_a}}]:[],Ta=(e,t)=>"Support: I use "+e+(t?" on "+t:"")+bD,Oa=(e,t,a,n)=>{const r=b(ke,e),s=r?.[bc],o=Bt(e,t)
if(!s||!o&&1===s[b5]&&![aV,cr][ad](s[bj]))return!1
const i=dt(t),l=r[a2]?r[a2]-(aV===s[bj]?s[bq]:0):1,c=e=>(m(Y,e)??0)>l+.5,u=[Y,...Pe][ac](e=>e[c2]&&(e===Y?!Wt(i,cV):!Wt(i,cW)&&(o||!c(e))))[ac](t=>aH!==e[cS]||!$a(t[af],e))[c7](e=>({name:e[af],stats:"",...o&&c(e)&&{leapOnly:!0}}))
return Zt[ap]({...re(e),support:!0,kind:b$===e[cS]?"Healing":"Boost",spare:_t(t,bQ)?[Y[af],...qt[c7](ee)]:void 0,shape:N(s,l),chain:o||void 0,max:s[b5],targets:u,effect:a,reach:l+ar,off:n||(u[ab]?null:"Nobody eligible in reach.")}),!0},$a=(e,t)=>i(fe(e))[ad](i(t[af])),ja=be(4,aH),Ia=await Se(ja),Ra=bt[ac](e=>/^Reload/[cm](e[cA]||""))[c7](e=>({name:"Reload "+e[af],effect:"readies "+e[af]+" again",pays:va,off:Ut,reload:e[af],says:"Support: I reload "+e[af]+bD,mk:{k:"pips",set:{[_a]:0}}}))[ah](ja[cu]((e,t)=>{const a=Ia[t]||{},n=(e.skill_text?"gives "+e.skill_text:"a Boost")+" for 3 rounds"+(a[cF]||[])[ac](e=>"grant-flaw-limit"===e.key)[c7](()=>", with its Flaws "+a.flaw_grants[c7](e=>c(e.flaw&&e.flaw.slug||e.flaw)+bA+e.rank)[bY](bN))[bY](""),r=ft(e)||ba(a,e)||Vt(e)
return Oa(e,a,n,r)?[]:[{...re(e),effect:aH===(ke[cG]||aH)?n:"Inactive on you ("+ke[cG]+"). "+n,pays:va,off:$a(Y[af],e)?"Already active.":r,says:"Support: "+e[af]+(va?" (with my Attack action)":"")+bD,mk:{k:aH,t:e[af]}}]}))[ah](be(3,"transformation")[c7](e=>{const t=Me.technique_uses?.[e.key]?.uses>=1
return{...re(e),effect:$.transform||"Transformation",pays:va,off:ce[ai]?t?"Used this scene.":Vt(e):a3,says:Ta(e[af]),mk:{k:"transform",t:e[af],p:_a}}}))[ah](Ca(b6,"Prone","stand up"),Ca("Shake it off","Shaken","shake off Shaken")),Pa=bn==typeof ke[az]?ke[az]:0,{overdrives:Da,nearMiss:Fa}=await async function(game,e,t,a,n,r,s={}){const o=e[a_]||[],i=e[az]||0,l="id:"+t+b4,c=[][ah]((e[al]||{})[aq]||[],(e[al]||{})[c3]||[]),u=(await pt(game,"fight","receipts")||[])[bi](e=>String(e.text)[aI](l)),d=u&&!c[ad]("roll:"+u.text[ao](3))&&/ ~D(x?)(\d+):(\d+):(.+)$/.exec(u.note),m=d?{id:u.text,...d[1]&&{deathblow:!0},missed_by:+d[2],hit_for:+d[3],target:d[4],off:i<3?"Needs 3 Valor: you have "+i+bD:null}:null,p=Object[a6](H)[c7](([o,l])=>({name:o,cost:l,does:s[o],off:l&&i<l?"Needs "+l+" Valor.":!l&&i>=(e.max_valor||10)?"Valor is full.":aF===o&&(e.hp||0)>=(e[cx]||0)?"Health is full.":aM===o&&a>=(e.max_stamina||0)?"Stamina is full.":bF!==o||n?am===o&&c[ad]("da:"+t)?"Desperate Action is already used this turn.":bs===o&&c[ad]("ch:"+t)?"Charging is used this turn.":bs!==o||r?am===o&&r?"Spend an action first.":null:"Charging takes your whole turn.":"Nothing to end.",says:bs===o?"Charging: my whole turn gathers Valor.":bF===o?"Indomitable (3 Valor, paid): my Weakens end.":o+db+l+" Valor, paid"+(aF===o||aM===o?", applied).":"): "+s[o]+bD)}))
for(const e of o){if(!J[e&&e.key]||p[bf](t=>t[af]===e[af]))continue
const t=G(e.key,e.rank)[c7](e=>e.stat[ay]("_attack"," Attack")+" +"+e.amount)[bY](bN)+" this scene"
p[ap]({name:e[af],cost:3,does:t,skill:e.key,rank:e.rank||1,off:c[ad]("od:"+e.key)?"Once per scene.":i<3?a5:null,says:e[af]+" (3 Valor, paid, applied): "+t+bD})}return{overdrives:p,nearMiss:m}}(game,ke,xe,It,he(Y[af])[bf](e=>"▼"===e.sign),We,$),Wa=Re[ac](Ie),Ba=Pe[ac](e=>!e[bC]&&"character"===e[c2]?.fileTypeSlug&&Ie(e))[ao](0,8),Ea=await _e("Character",Wa[ab]?Ba[c7](e=>e[c2]):[]),Ua=Ba[c7]((e,t)=>({p:e,f:Ea[t]}))[ac](e=>e.f),Va=Ua[ao](0,4),La=be(3,b$,cP)
if(La[ab]){const e=await Se(La),t=[{p:Y,f:ke},...Ua],a=e=>(e.f.hp||0)/h(1,e.f[cx]||1)
La.forEach((n,r)=>{const s=e[r]||{},o=e=>!!Wt(s[cF],e),i=b$===n[cS],l=b(ke,n),c=i?h(1.5,(l?.[a2]||1)+.5):5.5,u=!i&&aV===s.free_barrier_shape,f=!!Wt(s[aJ],"cleansing"),g=e=>f&&he(e.p[af])[bf](e=>"▼"===e.sign),y=t[ac](e=>(e.p===Y?!o(cV):!o(cW)&&(m(Y,e.p)??0)<=c)&&(i?a(e)<1||g(e):!(he(e.p[af])[bf](e=>e.body[aI](cP))||u&&j[aD][bf](t=>t!==e.p&&d(t)&&p(t,e.p)))))[dc]((e,t)=>(a(e)>.4)-(a(t)>.4)||g(t)-g(e)||a(e)-a(t))[0],k="heals "+(n[b$]||0)
i&&Oa(n,s,k,ba(s,n)||Vt(n))||Ra[ap]({...re(n),pays:va,effect:i?k+(y?": "+y.p[af]+bA+(y.f.hp||0)+"/"+(y.f[cx]||0):"")+(f&&$.cleanse||""):"a barrier around "+(y?y.p[af]:"someone")+($[cP]||""),off:ba(s,n)||(y?Vt(n):i?"Nobody hurt in reach.":$[ck]||"No target."),says:Ta(n[af],y?.p[af]),mk:{k:aH,t:n[af],...y&&y.p!==Y&&{o:y.p[af]}}})})}for(const e of ve){const t=e&&e.key,a=z[t]
if(null==a)continue
if("counterattack"===t){const e=Zt[bi](e=>ak===e[bj]&&X(Je,e[af])&&(!e.off||/Counterattack|Your Attack/[cm](e.off)))
if(e){const t=la?$t(X(bt,e[af]),la):"",a=+(/(\d+)% to hit/.exec(t)||[0,0])[1],n=Mt[ab]&&e[aS][ab]?$.nearby||"A foe is beside you.":e[aS][ab]?/drops them/[cm](t)&&a>=50?($.drop||"Strikes first (")+t[aU](aL)[ao](-2)[bY](bN)+").":$.counter||"Strike first.":"Strikes first when "+(la?la[af]:"a foe")+($.counterFar||" attacks.")
Kt[ap]({name:"Prepare "+e[af],effect:n+(Wt(ve,"defensive-clash")?bA+($.clash||"Cancels on hit."):"")+" Ready until it fires.",off:Qt,says:"I prepare "+e[af]+" as a Counterattack.",mk:{k:aH,s:"Counterattack",t:e[af]}})}continue}const n="called-shot"===t||aO===t?Y:a?xt[bi](e=>(null==e.d||e.d<=5.5)&&("flunky-domination"!==t||e.p.of&&!e.p[c2])):Va[bi](e=>(e.f[az]||0)<Pa),r=n&&"c"!==t[0]?n[af]||n.p[af]:null
Ra[ap]({name:e[af],pays:va,effect:$[t],...bX===t&&{valor:3},..."inspire"===t&&n&&{minimum:(n.f[az]||0)+1},off:Ut||(/^(duel|conq)/[cm](t)&&pe[bf](t=>t[aw]===e[af])?"Once a fight.":bX===t&&Pa<3?a5:n?null:"Nobody it can work on is near."),says:Ta(e[af],r),mk:{k:aH,s:e[af],...r&&{o:r}}})}const Ya=e=>Wa[c7](t=>({name:t[af],d:m(e,t)}))[dc](Ct)[ao](0,3)[c7](ee),za=(e,t)=>{const a=/^(Attack|Protect) (.+)$/.exec(e)
return a?(ak===a[1]?X(Wa,a[2]):[Y][ah](Pe)[bf](e=>e!==t&&d(e)&&Ie(e)&&e[af]===a[2]))?e:dg:e},Ha=Va[c7](e=>({name:e.p[af],order:za(st(e.f.crew_order,Xe),e.p),protect:[Y[af]][ah](Va[ac](t=>t!==e)[c7](e=>e.p[af]))[ao](0,2),attack:Ya(e.p)}));(De.has(dy)||(ke[b2]||[])[bf](e=>/^(berserk|rampag|out of control)/i[cm](e))||ct(ke)[bf](e=>dy===e.does))&&Ft(Y[af]+" is berserk: Run Fight.")
const Ja=me?qt[ac](t=>!e(t.p))[c7](ee):[],Ga=me?Ja[ab]?"Place "+Ja[ao](0,4)[bY](cT)+" with update(); move nobody else. ":"Change no positions and no time. ":"",Za={crew:Ha,fight_id:Xe,me_ref:ye,view:bM,turn:Y[af],round:I[av],end_turn_id:xe,attack_id:xe+b4+game.currentTurn,pips:ce,openings:jt[ao](0,5),your_move:je(sa,ea)+(me?.verify?" · Walls checked when you pick.":""),traits:{flaws:(ke.flaw_view||[])[c7](ee)[ac](Boolean)[ao](0,6)[bY](aL)||null,effects:fe(Y[af])?.[ao](0,160)||null},options:Zt,defend:Kt,steps:fa,walk:ka,escape:wa,talk:Na,declared:C?.blow?.note||null,near:Fa,supports:Ra,overdrives:Da,stamina_now:It,valor_now:Pa,overdrive_spent:[],chosen:null,...Xt[ab]>1&&{final:{moves:Xt,pick:Xt[bi](e=>Ne[ad]("fa:"+e))||Xt[0]}},gm:(O[ab]?"Written: "+O[bY](bA)+bA:"")+(Y[aC]&&!Y[aA]?"No square grid: judge reach from the story, 1 space = 2 m. ":"")+Ga+"This is the reply's only card."}
if("Determination"===a){const e=Za[dq]
return e&&!e.off||Ft(e?.off||"No near miss. Nothing was spent."),gt(0,Za,!0)}if(a){const e=await vt(0,Za,a)
return Object.assign(e,await Et({},{game}),{overdrive_spent:e[aP]}),{...e,gm:a+($.overdrive||": already written. ")+(am===a?$.again||"Second turn.":"Their turn goes on.")}}return Za}async function Ut({kind:e,name:t,picks:a,far:n,sequence:r,destination:s,spare:o,edge:l,fa:c},{game,result:u},d){const m=(e,t)=>{e&&Ft(t)},p=await te(game)
m(!p||u[cd]&&p[aT]!==u[cd],"Join the game to choose.")
const f=p[al]||{}
m(u[cf],aG)
const h=await bt(game,u,(d||u[cM]||u.moved)&&p),g=h.id,y=u[b3]
if(m(u[cM]&&(Ie(e)||!d&&aW!==e),Ae),d&&(u={...u,pick:{kind:e,name:t,slot:aB,cost:0}}),d&&y?.moves[ad](c)&&(u={...u,final:{...y,pick:c}}),az===e&&d){const e=X(Pe(u),t)
m(!e,t+aj)
const a=De(u,e)
return m(a,a),u[cL].slot="v:"+t,u[cL][bh]=K(t),u[cL][az]=e.cost,aM===t&&(u[cL].maximum=p.max_stamina),Ee(game,u,t===Q?{near:u[dq].id}:{},t+(e.cost?" (3 Valor).":" (+2 Valor)."))}const k=Ne(u)
if(m(k&&(aW!==e||t!==k),aW===k?"Play and end turn.":"Use Play choices."),!d&&y?.moves[ad](c)&&(aW===e?u={...u,fa:c}:await oe(p,f,{card_marks:Be(f[aq]||[],c)})),cy===e)return{...u,chosen:"Show my forms.",gm:"Run Transform with only "+u.turn+". Their new card opens after your reply."}
if("determination"===e){const e=u[dq]
return m(!e||e.id!==t,"No near miss is waiting on this card."),gt(0,u)}if(bd===e){const e=u[bd]||{}
return m(!e.foe,bH),m(e.off,e.off),Ee(game,u,{k:bd,foe:e.foe,bonus:e.bonus},"You try to escape the fight.")}if(cQ===e){const e=u[cQ]
m(e.off,e.off)
const a=e.to[bi](e=>e[0]===t)
return m(!a,"Pick a foe who still fights."),Ee(game,u,{k:cQ,to:t,g:a,p:e.p},"You negotiate with "+t+bD)}if(aW===e){const e=bu===t
return m(e&&!u[cM]&&!u[bm],cl),Ee(game,u,e?null:{k:aW,id:g},_e(u)[c7](e=>e.says)[ah](e?[]:["You end your turn."])[bY](bA))}if(a9===e){const e=u[a9]||{},a=at[t],r=/^[A-Z]+\d+$/[cm](t),s=e.max+(e.sw||0),o=r?s:w(+n||0)
m(!(a||r&&e[cI]),"Pick a square or a direction."),m(e.off,e.off),m(o<1||o>s,"Choose 1 to "+s+" spaces.")
const i=Re(e),l=r?"Move to "+t+bD:cC+o+" spaces "+a[3]+Ge(e.pays)+bD
if(e[cI]){const[n,s,c]=await He(game,u,h)
return Ue(game,u,r?Xe(c,n,s,o,t):Qe(c,n,s,a,o),i,l,null,e.max,c)}return d&&(u[cL].slot=i),Ee(game,u,{k:aw,p:i},l)}const v={attack:u[a0],defend:u[cj],move:u.steps,support:u.supports}[e],b=X(v,t)
m(!b,t+aj)
const _=We(u,b,e)
if(m(_,_),d&&(m(aw===e&&b.mk,"Use that move directly."),u[cL]={kind:e,name:t,slot:Me(u,b,e),...b[az]&&{valor:b[az]},...b[c_]&&{minimum:b[c_]},cost:b[aE]||0,exclusive:!!b.slow,reload:b[aN]||null}),aw===e){const e=Re(b)
if((u[a9]||{})[cI]&&b.aim){const[t,a,n]=await He(game,u,h)
return Ue(game,u,await Ze(n,t,a,b),e,b.says,b.mk,b[bW],n)}return Ee(game,u,b.mk?{...b.mk,p:e}:{k:aw,p:e,...b[aO]&&{cover:1},...b.w&&{w:b.w}},b.says)}if(b[aN]&&!d){const e=p[al]||{}
await oe(p,e,{card_marks:(e[aq]||[])[ah](dm+u[cH]+b4+i(b[aN]))})}return ag!==e?b.mk?Ee(game,u,b.mk,b.says):{...u,chosen:b.says}:Ee(game,u,...await kt({o:b,who:u.turn,square:u[a9]?.[aA],base:u[c1]||g+":card",kill:At(b),grid:Ot(u,b),picks:a,sequence:r,destination:s,spare:o,edge:l}))}export default defineScript({visibility:"player",waitsForPlayer:true,description:"Run once, with the round's story in scene: the card shows it and ends the reply. Reopen a missing card on an open turn.",beforeNarrationTrigger:"The player asks for their fight turn card.",afterNarrationTrigger:"A Valor fight reply ends on the player's character's turn.",input:{scene:{type:"array",items:{type:"string"},optional:true,description:"What the player has not read yet, as present-tense story sentences: the round, or your answer. The card shows it."},recap:{type:"string",optional:true,description:"Omit: use scene."},spend:{type:"string",optional:true,enum:["Unbreakable","Exceed Limitations","Burst of Speed","Sudden Action","Indomitable","Desperate Action","Charging","Acceleration","Analysis","Blazing Might","Burning Passion","Fighting Spirit","Hardened Defense","Hardened Resistance","Resolute Aura","Strength of Will","Determination"],description:"Only on the player's word. Sudden Action gives Support, not an attack."}},async run(e,t){const a=await Et(e,t)
if(!a[c1])return a
const n=bG,r=await ft(t.game,n)
let s=0
for(const e of v({...a,gm:null}))s=31*s+e.charCodeAt(0)|0
if(!e.spend&&r?.[0]===s)return{duplicate:!0}
const o=(r?.[1]||0)+1
return await ht(t.game,n,[s,o]),{...a,issued:o}},card(e,t){if(!e[a0])return null
const a=X(e[a0],e[aw])
we=!!e[b3]
const n=(o="Round "+e[av]+aL+(6*e[av]-6)+"–"+6*e[av]+" s into the fight",i=e.turn+"'s turn",l=[ak,aB,ai][ac](t=>e.pips[t])[bY](bN)||"nothing: end your turn",r=jt({gap:"none",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/c9a75bc7-a5bd-44e3-ad21-7de74a7a1230",className:"self-center w-72 max-w-full min-h-24 pl-16 pr-4 pt-3 pb-5 break-words"},[$t(o,"#5a3a1a","text-xs"),$t(i,"#2b1a0e","text-lg font-serif font-bold italic"),$t("Left: "+l,"#7a2e0e","text-xs font-bold")]),s=function(e,t){const a=!!e[cf],n=e.view
if(!a){if("orders"===n)return function(e){const t=[It("Crew orders · free")]
for(const a of e.crew||[]){const e=(e,t,n,r)=>me({label:n,variant:bw,icon:r,selected:a.order===n},{action:"order",params:{who:a[af],kind:e,on:t||""}})
t[ap](It(a[af],a.order)),t[ap](ge([e(bW,"",dg,dh),e(di,"","Hold",ck)][ah](a[bI][c7](t=>e(bI,t,"Protect "+t,"heart")),a[ag][c7](t=>e(ag,t,"Attack "+t,c5)))))}return t[ap](Mt()),t}(e)
if(ag===n||c7===n)return function(e,t){const a=t&&At(t)?[Nt("/dw","Deathblow","skull","At −10% Health, death has a 10% chance. A hit kills a flunky.")]:[]
if(!t||Ot(e,t)){const n=le(co),r=ue(dz,0),[s,o,i,l=5,[c="px-0 ring-2 ring-amber-400",u="px-0 bg-emerald-400/15",d="text-xs text-center whitespace-pre-line"]=[]]=e.area||[],m=i?.[bf](e=>e[1]),p=!s&&[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890"][c7](e=>{const t=+(e<="9"),a="0"===e?r:t?ue(co,""):ue(dz,1),s=ce({$or:[a.$cond,{$state:dA,gte:8}]})
return me({label:e,variant:au,className:dj,disabled:s},de(cX,[{$concat:[n,e]},t,{$math:"add",a:le(dA),b:1},""]))})
return[It((t?.[af]||aB)+(s?" · ↑ North":""),o),s&&pe(l,s[c7](([e,t,a,r,s])=>a?{type:"Button",props:{label:e,variant:bK,selected:ue(co,e),className:{$cond:{...n,eq:e},$then:c,$else:u}},on:{press:de(cX,[e,1,e[ab],a])}}:$t(e+(t?"\n"+t:""),r||"#999999",d+(s||"")))),m&&pe(5,i[c7](([a,n])=>me({label:a,disabled:!n,className:dj},St(e.view,t?.[af],n)))),p&&ge([pe(5,p[ao](0,25)),pe(2,[p[25],me({label:"Clear square",variant:bK,className:dj},de(cX,Tt))]),pe(5,p[ao](26))]),t&&me({label:p?"Back to map":"Other squares",variant:bK},St(p?ag:dl,t[af])),It({$cond:{...n,eq:""},$then:p?"Enter a square":s[bf](e=>e[2])?"Choose a green square":"No landings here."+(m?" Pan with arrows.":"")+(t?" Try Other squares.":""),$else:{$concat:[n,le("/rush/3")]}}),...a,me({label:t?"Rush":cY,variant:a8,disabled:r},ve(t?{kind:ag,name:t[af],destination:n,edge:[0,0,le("/dw")]}:{kind:a9,name:n},!0)),Mt()][ac](Boolean)}const n=[["Effect",t.effect],["Reach",t[bJ]]]
t[aY]&&n[cs](["Damage",t[aY]]),t.max>1&&n[ap](["Choose up to",""+t.max]),t.sweep&&n[ap](["In the sweep",t.sweep_stats[bY](c9)||"nobody"])
const r=Ct(t)
r||n[ap](["In reach","nobody now"])
const s=[It(t[af]),ye([aB,"Details"],n)]
if(t[cU])for(let e=0;e<=t[cU];e++)s[ap](fe(e?(t.rush?"Crossed foe "+(e+1):"Leap "+e)+" (optional)":"First target","/seq/"+e,t[aS][ac](t=>e||!t[du])[c7](ee)))
return t[aS][ab]&&(!t[cU]||!t.rush&&t.max>1)&&s[ap](ge(t[aS][c7]((e,a)=>{if(e[du])return null
const n="/tg/"+a,r=ue(n,1),s=(e.hits||[])[ac](t=>t!==e[af])
return me({label:e[af],variant:bw,icon:c5,selected:r,description:e.stats+(s[ab]?" · also hits "+s[bY](bN):"")},t.max>1?qt(n):de("/tg",t[aS][c7]((e,t)=>+(t===a))))}))),t.no?.[ab]&&s[ap](ye(["Target","Unavailable"],t.no)),t[dn]?.[ab]&&s[ap](fe("Spare from the area","/spare",t[dn],{multiple:!0})),t.reck&&s[ap](It("Reckless Attack","Add to the attack roll. Lose as much on Defense rolls until your next turn."),he("Bonus","/rk",0,t.reck)),t.emp&&s[ap](Nt("/em","Empower: +"+t.emp+" damage","flame","Takes your whole turn: Attack, Move and Support.")),s[ap](...a),(e.mate||t.mates)&&s[ap](me({label:e.mate?"Target a foe":"Target an ally",variant:au},St(bS,t[af]))),s[ap](ge([me({label:"Choose "+t[af],variant:a8,icon:"sword",disabled:!r,reason:bU},ve({kind:ag,name:t[af],picks:le("/tg"),...t[cU]&&{sequence:le("/seq")},...t[dn]&&{spare:le("/spare")},...(t.reck||t.emp||At(t))&&{edge:[le("/rk"),le("/em"),le("/dw")]}},!0))]),Mt()),s}(e,t)}const r=[],s=_e(e),o=(e.walked||[])[ah](s),i=new Set,l=(e,t)=>{const{kind:a,name:n,move:r}=t.params,s=[]
return o.forEach((e,t)=>{e[bj]===(a||ag)&&e[af]===(n||r)&&(s[ap]("#"+(t+1)),i.add(e))}),s[ab]&&(e.selected=!0,e[c$]=(e[c$]||"")+" ring-1 ring-amber-400",e.meta=s[ah](e.meta)[ac](Boolean)[bY](aL)),me(e,t)},c=e[cM]&&Ae,u=c&&[null,Ce][ad](e[a9].off)&&Te(Oe(e)),d=u?"Play choices, then move.":c,m=(t,n,r)=>t[c7](t=>{const s=t[af],o=aw===n&&d,i=o||We(e,t,n),c=o?$e(u):t.pays,m=n||Ot(e,t)?null:Ct(t)
return[!a&&!i&&0!==m,l({label:s,variant:bw,icon:r||(bx===t[bj]?"star":"sword"),description:n?t.effect+(c?" · uses your "+c:""):(bx===t[bj]?"Ultimate · once a fight":t[bj])+aL+t[bc]+(null==m?"":aL+t[bJ]+aL+m+" in reach"),meta:!n||t[aE]?t[aE]+" St":void 0,disabled:a||!!i,turn:aw===n&&t.mk?t.says:void 0},n?ve({kind:n,name:s},!t.mk||aw!==n):xt(ag,s)),!o&&i]}),p=([,e,t])=>t?[e,$t(t,"#fda4af","text-sm break-words pb-1")]:[e],f=(e,t,a,n=0,s)=>{const o=t[dc]((e,t)=>t[0]-e[0])[cu](p)
return r[ap](ke(e+aL+(s||t[ac](e=>e[0])[ab]+n+" ready"),o,"rounded-md "+a)),o}
o[ab]&&r[ap](ye(["#","Action"],o[c7]((e,t)=>[""+(t+1),e.says+(e.a?.l?" Leaps: "+e.a.l[bY](bN):"")+(e.a?.s0?" Spare: "+e.a.s0[bY](bN):"")]),"Chosen · Play order")),r[ap]({type:"Facts",props:{items:[{label:"Stamina",value:""+Se(e)},{label:"Valor",value:e[bb]+(xe(e)?" → "+(e[bb]-xe(e)):"")}]}}),e.declared&&r[ap](It("Your declared attack",e.declared))
const h=e[bd]
h?.foe&&r[ap](me({label:"Escape the fight",variant:"danger",icon:bR,disabled:a||!!c||!!h.off,reason:c||h.off||void 0,description:c||h.off?void 0:"Dexterity"+(h.bonus?" +2":"")+" vs "+h.foe+". Uses your whole turn.",turn:"I try to escape the fight."},{action:"act",params:{kind:bd,name:bd},confirm:{title:"Run from this fight?",message:"Win: everyone escapes for 1 Valor, no rewards. Lose: your turn ends."}}))
const g=e[cQ],y=!!c||!!g?.off
!a&&g?.to[ab]&&r[ap](ke("Negotiate · "+g.p,[fe("With",dk,g.to,{disabled:y},e=>({label:e[0]+(e[1]?cT+(e[ab]-1)+" more":""),value:e[0]})),{type:c6,props:{label:"Your words",icon:cp,value:le(cZ),multiline:!0,rows:2}},me({label:"Negotiate",variant:a8,icon:cp,disabled:y||ue(cZ,""),reason:c||g.off||void 0,turn:{$concat:["I negotiate with ",le(dk),": “",le(cZ),"”"]}},ve({kind:cQ,name:le(dk)}))],"rounded-md bg-amber-300/10"))
const k=[]
for(const t of Pe(e)){const n=t[af],s=a?b_:De(e,t),o=l({label:n,variant:bw,icon:"zap",description:t.does,meta:t.cost?"3 Valor":"+2 Valor",disabled:!!s},ve({kind:az,name:n},!0)),i=[!s,o,s]
s&&!o.props.selected||aF!==n&&n!==Q?k[ap](i):r[ap](...p(i))}const{effects:w,flaws:v}=e.traits||{},b=w&&"—"!==w;(v||b)&&r[ap](ke("Effects and Flaws",[It(b?w:v,b&&v)])),e.openings?.[ab]&&r[ap](It("Openings",e.openings[ao](0,3)[bY](bA))),r[ap](jt({},r.splice(1)))
const _=e[a9],S=a?b_:d||_.off||_[cI]&&!_.sqs?.[ab]&&cq,x=!!S,M=f(aB,m(e.steps,aw,bR),"bg-emerald-400/10",+!x,!a&&u&&"after Play choices")
_[cI]&&M[cs](me({label:"Choose on map",icon:c7,disabled:x},xt(c7))),M[cs](It(u?e.your_move[ay](/^.*?\)/,je(ie(_.full,_.pr&&!X(_e(e),b6)),u)):e.your_move))
{if(x)M[ap](It(S))
else{const e=_.pays?"It costs your "+(/Support/[cm](_.pays)?"Support action and goes half as far":_.pays)+". ":""
M[ap](It(e?"Move again?":"Pick a direction",e+"Up to "+_.max+ar+(_.leave?", 1 reserved to leave "+_.leave:"")+bD+(_.sw?" Swift Step +"+_.sw+bN+(_.fr?bW:"1 Stamina a space")+bD:"")))}M[ap](he("How far (spaces)",x?"/result/walk/max":"/far",_.max?1:0,_.max+(_.sw||0)))
const e=_.dirs||{},t=t=>l({label:at[t][2]+bA+t,variant:au,className:"flex-wrap px-1",disabled:x||bv==typeof e[t]},ve({kind:a9,name:t,far:le("/far")},!0))
M[ap](pe(3,["NW","N","NE","W",null,"E","SW","S","SE"][c7](e=>e?t(e):$t("You",dv,"self-center text-center font-bold")))),_.dirs&&M[ap](ke("Routes and obstacles",[ye(["Route"],Object[a6](e)[c7](([e,t])=>[e+aL+(bv==typeof t?c4+t+bD:br+t[0])]))])),_[cI]&&M[ap](fe("Or move to a square","/to",_.sqs?.[ab]?_.sqs:[cq],{disabled:x},e=>({label:e[ay](/\(.+ cost double\)/s,"(double)"),value:e[aU](",")[0]})),ge([me({label:cY,variant:a8,icon:bR,disabled:x||ue("/to","")},ve({kind:a9,name:le("/to")},!0))]))}o.forEach((e,t)=>{Ie(e[bj])&&!i.has(e)&&M[ap](It("#"+(t+1)+bA+e.says))})
const q=e=>cB===e[bj]||e[cc],N=f(ai,m(e.supports,cc,ck)[ah](m(e[a0][ac](q))),"bg-blue-500/10")
N[ab]||N[ap](It("No Support moves."))
const A=f(ak,m(e[a0][ac](e=>!q(e)))[ah](m(e[cj],cj,ck)),"bg-rose-500/10")
e[b3]&&A[ap](fe("Final Attack: your move if a foe drops you","/fa",e[b3].moves)),f("Valor · Free Actions",k,"bg-amber-300/10"),e.crew?.[ab]&&r[ap](me({label:"Crew orders",meta:""+e.crew[ab],variant:au,icon:"users",disabled:a},St("orders"))),r[ap](me({label:"Change form",variant:au,icon:dh,disabled:a||!!c,reason:c||void 0,turn:"Show my forms (run Transform with only my character)."},ve({kind:cy,name:cy})))
const C=s[c7](e=>e.says)[bY](bA),T=Ne(e),O=!(!s[ab]&&!e[bm])&&aW!==T,$=le("/say"),j=(e,t,n,r,s)=>me({label:e,variant:r?a8:au,disabled:a||(bu===t?!O:bu===T),reason:s||void 0,turn:n&&{$concat:[n,{$cond:{...$,eq:""},$then:"",$else:{$concat:["\nI say “",$,"”"]}}]}},ve({kind:aW,name:t}))
return r[ap](ge([me({label:"Clear choices",variant:bK,disabled:a||!e[bm]&&!s[ab]},St(bk)),!a&&{type:c6,props:{label:"Say (optional)",icon:cp,value:$,multiline:!0,rows:2}},j("Play choices",bu,C,O,aW===T&&"End turn required."),j(o[ab]?"Play and end turn":"End my turn",aW,C?C+" End my turn.":"I end my turn.",!O,bu===T&&"Play choices only.")])),a&&r[ap](It("Chosen",e[cf])),r}(e,a),jt({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[r][ah](s)))
var r,s,o,i,l
const c=t?.scene?.[c7](e=>e[ay](/^\s*[-•]\s+/,""))[bY](bA).trim(),u=(c||t?.recap)?.[ay](/<\/?[a-zA-Z][^<>]*>|[*_\x60{}[\]\u202a-\u202e\u2066-\u2069]/g,"")[ay](/\s+/g,bA).trim()
if(u&&bM===e.view){const e=[...u][ao](0,c?950:550)[bY]("")
n.children[cs]($t(e===u?e:e.match(/^.*[.!?。！？]["”’']?(?= |$)/u)?.[0]||e,dx,"text-sm min-w-0 break-words"))}return{root:n,state:{say:"",to:"",deal:"",who:e[cQ]?.to[0]?.[0]||"",...(e.area||Ot(e,a))&&{rush:Tt},...a&&At(a)&&{dw:0},...e[b3]&&{fa:e[b3][cL]},far:h(1,e[a9]?.max||1),tg:(a?.[aS]||[])[c7](()=>0),seq:Array((a?.[cU]||0)+1).fill(""),spare:[]}}},actions:{act:{input:{kind:{type:"string",enum:["attack","defend","move","walk","escape","talk","determination","support","forms","end"]},far:{type:"number",optional:true},name:{type:"string"},picks:{type:"array",optional:true},sequence:{type:"array",items:{type:"string"},optional:true},destination:{type:"string",optional:true},spare:{type:"array",items:{type:"string"},optional:true},edge:{type:"array",optional:true},fa:{type:"string",optional:true}},startsTurn:true,run:(e,t)=>Ut(e,t)},pick:{input:{kind:{type:"string",enum:["attack","defend","support","walk","move","valor"]},far:{type:"number",optional:true},name:{type:"string"},picks:{type:"array",optional:true},sequence:{type:"array",items:{type:"string"},optional:true},destination:{type:"string",optional:true},spare:{type:"array",items:{type:"string"},optional:true},edge:{type:"array",optional:true},fa:{type:"string",optional:true}},run:(e,t)=>Ut(e,t,!0)},order:{input:{who:{type:"string"},kind:{type:"string",enum:["free","attack","protect","hold"]},on:{type:"string",optional:true}},async run({who:e,kind:t,on:a},{game,result:n}){const r=await te(game)
r||Ft("Join the game to give orders."),n[cd]&&r[aT]!==n[cd]&&Ft("Only "+n.turn+" gives orders on this card."),n[cf]&&Ft(aG)
const{scene:s,order:o}=await bt(game,n),l=(n.crew||[])[bi](t=>i(t[af])===i(e))
l||Ft(e+aj),ag!==t||l[ag][ad](a)||Ft(a+" is not a foe on this card."),bI!==t||l[bI][ad](a)||Ft(a+aj)
const c=e=>o[a6]?.[bf](t=>i(t[af])===i(e))&&s[aD][bi](t=>!t.out&&i(t[af])===i(e)),d=c(l[af]),m=c(n.turn),p=a&&c(a),f=(e,t="an ally")=>Ft(e+" is no longer "+t+" in this fight.")
d&&!d[bC]&&m&&u(d)===u(m)||f(l[af]),ag!==t||p&&u(p)!==u(m)&&ax!==u(p)||f(a,"a foe"),bI!==t||p&&u(p)===u(m)||f(a)
const h=d[c2]?await ae(game,d[c2]):null
h||Ft(l[af]+" has no sheet to take the order.")
const g=bW===t?"":di===t?di:t+b4+a
return await h.update({crew_order:g?n[cH]+df+g+(ag===t&&Wt(r[a_],"captains-orders")?"|co":""):""}),{...n,crew:n.crew[c7](e=>e===l?{...e,order:st(g?n[cH]+df+g:"",n[cH])}:e)}}},view:{input:{which:{type:"string",enum:["main","orders","attack","clear","map","keys","ally"]},move:{type:"string",optional:true},center:{type:"string",optional:true}},async run({which:t,move:a,center:n},{game,result:r}){if(r[cf]&&Ft(an),bM!==t&&bk!==t||(r=Fe(r)),bk===t){const e=await te(game)
return e&&r[cd]&&e[aT]===r[cd]||Ft("Only the acting player can clear choices."),await bt(game,r,e),r[bm]?Ue(game,r):(r[cM]||Ft(cl),{...r,plan:null,view:bM})}if(bS===t)return r.mate?Fe(r):{...r,mate:r[a0],options:(await Et({},{game},r[bm]?.match(/:(\w+):(\w+)(?:.*cost":(\d+))?/)?.[ao](1)||0,0,1))[a0]}
if(dl===t)return r.area&&a===r[aw]&&ag===r.view||Ft(an),{...r,area:null}
const s=ag===t&&X(r[a0],a),o=c7===t,i=r[a9]
let l
if(ag!==t||s&&!We(r,s)||Ft("Choose an available Technique."),!o||!r[cM]&&i[cI]&&!i.off&&i.sqs?.[ab]||Ft("Choose an available Move."),o||Ot(r,s)){!n||t===r.view&&a===r[aw]&&r.area?.[2]?.[bf](e=>e[1]===n)||Ft(an)
const s=await bt(game,r,await te(game))
let c=o&&i.sqs
if(100===c?.[ab]){const[t,a,o]=await He(game,r,s)
c=tt(o,t,a,i.max,i.sw,i.fr,e({square:n||i[aA]}))}l=await kt({who:r.turn,square:i[aA],moves:c,center:n,max:i.max+(i.sw||0)})}return{...r,view:t,move:s?.[af],area:l}}},overdrive:{input:{name:{type:"string"}},startsTurn:true,run:async({name:e},{game,result:t})=>((t[cM]||t[cf])&&Ft(Ae),await bt(game,t),vt(0,t,e,!0))}}})

