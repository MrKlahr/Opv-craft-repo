// $craft {"referenceId":"01a1ec1a-dd12-7109-b347-fb52a7e6ee65","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="name",ag="attack",ah="concat",ai="Support",aj=" is not on this card.",ak="Attack",al="scene_state",am="Desperate Action",an="Use the latest card.",ao="slice",ap="push",aq="card_marks",ar=" spaces",au="secondary",av="round",aw="move",ax="neutral",ay="square",az="Move",aA="distances",aB="people",aC="valor",aD="replace",aE="stamina",aF="This card is used. Wait for the next one.",aG="boost",aH="startsWith",aI="variant_modifiers",aJ="whirlwind",aK=" · ",aL="Exceed Limitations",aM="reload",aN="cover",aO="overdrive_spent",aP="Unbreakable",aQ="immobilized",aR="ammunition-limit",aS="targets",aT="$referenceId",aU="split",aV="blast",aW="end",aX="Last player end",aY="damage",aZ="weaken",a$="Immobilized: break free first.",a_="skill_files",a0="options",a1="end_turn_id",a2="spaces",a3="Your Support action is spent.",a4="movement-limit",a5="Needs 3 Valor.",a6="entries",a7="Your Attack action is spent.",a8="walk",a9="valor_now",bb="shape",bc="escape",bd="some",bf=" cost double)",bg="exclusive",bh="kind",bi="clear",bj="Rush needs a Move action.",bk="pending",bl="find",bm="number",bn="charge",bo="set-up-limit",bp="radius",bq="up to ",br="Charging",bs="play",bu="string",bv="choice",bw="Ultimate",bx="basic-strike",bz=" ",bA="health_increment",bB="isPlayer",bC="the next square costs ",bD="Indomitable",bE="Player card",bF="Nobody to escape from.",bG="protect",bH=".",bI="reach",bJ="outline",bK="default",bL="ultimate-valor-limit",bM="main",bN=", ",bO="trait_free_mods",bP="prone",bQ="smart-area-of-effect",bR="footprints",bS="ally",bT="critical_health_threshold",bU="Nobody is in reach.",bV="current",bW="free",bX="conquerors-pressure",bY="join",bZ="Run Fight with {}.",b$="healing",b_="This card is used.",b0="Not enough Valor.",b1="fields",b2="final",b3=":",b4="count",b5="Stand up",b6="reduce",b7="label",b8="target",b9="flying",cb="support",cc="me_ref",cd="chosen",cf=" · Swift Step ",cg="ultimate-damage",ch="landbound-limit",ci="defend",cj="shield",ck="No choices yet.",cl="test",cm="/rush/0",cn="No open square",co="line",cp="unshift",cq="flatMap",cr="damage_type",cs="Attack action",cu="max_hp",cv="forms",cw="base",cx="blocked",cy="Weaken",cz="Move: ",cA="toward",cB="chain-attack",cC="limits",cD="enhancement_source",cE="fight_id",cF="grid",cG="hypot",cH="valor-limit",cI="pick",cJ="plan",cK="rush-attack",cL="agility",cM="barrier",cN="conditions",cO="core",cP="chain",cQ="ally-limit",cR="self-limit",cS="/rush",cT="Move there",cU="className",cV="minimum",cW="issued",cX="attack_id",cY="overdrives_used",cZ="Blocked: ",c$="crosshair",c_="map",c0="Only in ",c1="; ",c2=" (",c3="values",c4="file",c5="sort",c6="away",c7="Free",c8="sparkles",c9="hold",db="px-1",dc="reload:",dd="spare",df=" (ally)",dg="near",dh="|",di="marks",dj="modifiers",dk="leapOnly",dl="#fcd34d",dm="#d9c9a3",dn="berserk",dp="/rush/1",dq="/rush/2"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[ay]||"")
return t?[t[1][aU]("")[b6]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[cl](e)?6.56:/^km/i[cl](e)?.002:2
async function n(game){const e=JSON.parse(JSON.stringify(await game.currentState.get())),n=e[c_]&&e[c_][cF]&&e[c_][cF][ay]
return t=n&&n.value?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const s=e(n),o=e(r),i=s&&o?Math[cG](s[0]-o[0],s[1]-o[1]):0,l=i>=2?a/i:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const s="Valor combat",o={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},i=e=>String(e??"").toLowerCase(),l=e=>(e&&e.trackers||[])[bl](e=>e[af]===s),c=e=>String(e||"")[aU]("-")[c_](e=>e[ao](0,1).toUpperCase()+e[ao](1))[bY](bz),u=e=>e?e[bB]?bS:e.side||ax:ax,d=e=>Boolean(e)&&!e.out
function p(e,t){if(!e||!t||e===t||!e[aA])return null
let a=e[aA][t[af]]
if(bm!=typeof a){const n=Object.keys(e[aA])[bl](e=>i(e)===i(t[af]))
a=n?e[aA][n]:null}return bm==typeof a?r(a,e,t):null}const m=(e,t)=>{const a=p(e,t)
return null!=a&&a<=1.5}
function f(e,t){const a={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},n=[]
for(const r of e){if(!r.sign||!r.body[ad](b3))continue
if((t||[])[bd](e=>e&&r.body[ad](e)))continue
let e=r.body[aD](/slow to act/g,bz)[aD](/\(slow\)/g,bz)
for(const t of Object.keys(o)){const r=e.indexOf(t)
if(r<0)continue
const s=/^\s*(?:rank\s*)?(\d+)/.exec(e[ao](r+t[ab])),i=s?Math.max(1,Number(s[1])):1,[l,u,d]=o[t]
a[l]+=u+d*(i-1),n[ap](c(t[aD](/ /g,"-"))+bz+i),e=e[ao](0,r)+bz+e[ao](r+t[ab])}}return{sum:a,named:n}}const h=Math.max,g=Math.min,y=Math.round,k=Math.ceil,w=Math.floor,v=JSON.stringify,b=(e,t)=>(e.technique_reach||[])[bl](e=>e.key===t.key)
function _(t){for(const a of t[aB])for(const n of t[aB]){const t=a!==n&&a[aA]?a[aA][n[af]]:null,s=e(a),o=e(n),i=s&&o?Math[cG](s[0]-o[0],s[1]-o[1]):0
if(bm==typeof t&&i>=2)return r(t,a,n)/i}return null}const S=e=>e?.[bl](e=>"Fight ID"===e[b7])?.text||"legacy",x=(e,t)=>{const a=t=>((e||[])[bl](e=>e.key===t)||{}).rank||0,n=a("health-limit")
return(n?Math.max(1,Math.ceil((t&&t[cu]||0)*n/10)):0)+(a("ultimate-health-limit")&&t&&t[bA]||0)},M=(e,t)=>{const a=e[cv]?.[bl](e=>e?.key&&cw!==e.key&&e[af]&&i(t)[ad](i(e[af])))
return a&&a.key!==(e.active_form||cw)&&a[af]}
function q(e,t,a){const n=t=>(e||[])[bl](e=>e.key===t),r=e=>(n(e)||{}).rank||0,s=t.hp||0,o=t[cu]||0,l=r(cH)||r(bL)
if(l&&l>(t[aC]||0))return"Needs Valor "+l+" (has "+(t[aC]||0)+")."
if(r("vitality-limit")&&s<=(t[bT]??Math[av](.4*o)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&s>o-(t[bA]||Math[av](o/5)))return"Only after losing a fifth of their Health."
if(x(e,t)&&s<=x(e,t))return"Costs "+x(e,t)+" Health (has "+s+")."
const c=n("form-limit"),u=i(t.active_form||cw)
if(c&&(c[b8]?i(c[b8])!==u:cw===u))return c0+(c[b8]||"a transformed")+" form."
if(!a)return null
const d=(a.mine||[])[ac](e=>i(e[aw])===i(a[af])&&bn!==e.at),p=new Set(d[ac](e=>aM!==e.at)[c_](e=>e[av])).size,m=d[ac](e=>aM===e.at)[ab]+(t[al]?.[aq]||[])[ac](e=>e===dc+a.fid+b3+i(a[af]))[ab]
if(r(aR)&&p>=4-r(aR))return"Out of ammunition: "+(4-r(aR))+" uses a fight."
if(r("reload-limit")&&p>m)return"Reload it first: a Support action."
if(r(bo)&&(a[av]||1)<=r(bo))return"Usable from round "+(r(bo)+1)+bH
const f=n("sequence-limit"),h=(a.mine||[])[ac](e=>aM!==e.at&&bn!==e.at)[c_](e=>i(e[aw]))
return f&&f[b8]&&Math.max(-1,...h[c_]((e,t)=>e.endsWith(i(f[b8]))?t:-1))<=h.lastIndexOf(i(a[af]))?"Use "+f[b8]+" first (Combo).":!r("airborne-limit")&&!r("drop-limit")||a[b9]?r("immobile-limit")&&a.moved>.5?"Not after moving this turn (Immobile).":r(a4)&&null!=a.moved&&a.moved+.5<r(a4)?"Move "+r(a4)+" spaces first (Run-up).":null:"Only while Flying."}const N=(e,t)=>aJ===e[bh]?(e[bp]>1?"hits everyone within "+e[bp]+" spaces of you":"hits everyone beside you")+(e[dd]?", foes only":", allies too"):co===e[bh]?"a line of "+t+" spaces: hits everyone on it, allies too"+(e[b4]>1?c1+e[b4]+" lines":""):aV===e[bh]?"a blast: hits everyone within "+e[bp]+" space(s) of the centre, allies too"+(e[b4]>1?c1+e[b4]+" blasts":""):"multi"===e[bh]?bq+e[b4]+" targets":"one target",A=new WeakMap,C=t=>{let a=A.get(t)
if(!a){A.set(t,a=new Set)
for(const n of t.squares||[]){const[t,r=t]=n[aU](b3)[c_](t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let n=t[1];n<=r[1];n++)a.add(e+","+n)}}return a},O=(e,t,a)=>(e.terrain[bl](e=>a(e)&&C(e).has(t[0]+","+t[1]))||{})[af],T=(e,t)=>O(e,t,e=>"impassable"===e[bh]||cx===e.movement),I=(e,t)=>O(e,t,e=>/costs double/i[cl](e.note)),$=(e,t,a)=>Math.sign((t[0]-e[0])*(a[1]-e[1])-(t[1]-e[1])*(a[0]-e[0])),j=(e,t,a)=>{const n=[t[0]-.5,t[1]-.5],r=[a[0]-.5,a[1]-.5]
return e.walls[bd](e=>(e.points||[e.from,e.to])[c_](e=>[e.col,e.row])[bd]((e,t,a)=>t&&$(n,r,a[t-1])*$(n,r,e)<=0&&$(a[t-1],e,n)*$(a[t-1],e,r)<=0))}
function R(e,t,a){for(let n=1,r=e&&t&&a?Math.ceil(3*Math[cG](a[0]-t[0],a[1]-t[1])):0;n<r;n++){const s=[0,1][c_](e=>Math[av](t[e]+(a[e]-t[e])*n/r)),o=String(s)!==String(t)&&String(s)!==String(a)&&T(e,s)
if(o)return o}return e&&t&&a&&j(e,t,a)?"a wall":null}const F=(e,t)=>/damage/[cl](t)&&(e&&e[a_]||[])[bd](e=>e&&[e.key,e.specialization][bd](e=>"advancedarmament"===i(e)[aD](/\W/g,""))),P=(e,t,a)=>F(e,t)||/damage/[cl](t)&&a[ad]("phasing-attack"),B=(e,t,a)=>e?"behind "+e:a||t.has(aN)||t.has("in cover")?aN:"",D=e=>{const t=e[c_]&&e[c_][cF]&&e[c_][cF][ay]
return t&&t.value?t.value/a(t.unit):_(e)},W=(e,t,a)=>{const n=Math.abs(t[0]-a[0]),r=Math.abs(t[1]-a[1])
return Math.max(n,r)+Math.min(n,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e[cF]||{}).measurement]??Math.SQRT2-1)},E=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],U=e=>({col:e[0]-1,row:e[1]-1}),V=(e,t)=>Math[cG](e[0]-t[0],e[1]-t[1]),L=(t,a,n,r)=>{const s=a[aB][bl](t=>t!==n&&t[ay]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t[cF].columns||999)||r[1]>(t[cF].rows||999)?"the map's edge":T(t,r)||(s?s[af]+" stands on "+E(r):"")}
async function z(t,a,n,r,s){const o=e(n),i=D(a),l=s/i+1e-6,c=e=>!L(t,a,n,e)
let u=r[ab]?L(t,a,n,r[0]):"",d=null
for(const e of r[ac](c)[ao](0,4)){const a=await t[a8](U(o),U(e)),n=a.path[c_](e=>[e.col+1,e.row+1])
if(!a.reachable){u=E(e)+" is cut off by walls or solid ground"
continue}let r=0,p=o,m=0,f=o
for(const e of n[ao](1)){if(r>l)break
const a=f,n=e[c_]((e,t)=>e-a[t]),o=Math.max(...n[c_](Math.abs))
for(let e=1;e<=o;e++){const d=a[c_]((t,a)=>Math[av](t+n[a]*e/o)),h=I(t,d),g=W(t,f,d)*(h?2:1)
if(!r&&g>l&&(u=bC+Math[av](g*i)+ar+(h?c2+h+bf:"")+", more than "+s),r+=g,r>l)break
f=d,c(d)&&(p=d,m=r)}}if(r<=l)return{to:e,n:Math[av](r*i)}
d=d||String(p)!==String(o)&&{to:p,n:Math[av](m*i),short:1}}return d||{why:u||"no open square in reach"}}const H={"called-shot":1,intimidate:1,provoke:1,"size-up":1,"flunky-domination":1,duel:1,inspire:"",counterattack:0,"conquerors-pressure":1,cover:1},Y={Unbreakable:3,"Exceed Limitations":3,"Burst of Speed":3,"Sudden Action":3,Indomitable:3,"Desperate Action":3,Charging:0},J={acceleration:"dexterity 1",analysis:"intuition 1","burning-passion":"resolve 1","resolute-aura":"aura 1","strength-of-will":"muscle 1","hardened-defense":"defense 8","hardened-resistance":"resistance 8","fighting-spirit":"strength_attack 8 agility_attack 8","blazing-might":"mind_attack 8 spirit_attack 8"},G=(e,t)=>J[e][aU](bz)[b6]((e,a,n,r)=>n%2?e:e[ah]([{stat:a,amount:Number(r[n+1])+("8"===r[n+1]?4*Math.max(0,(t||1)-1):0)}]),[]),Z={"Burst of Speed":{Move:1},"Sudden Action":{Support:1},Charging:{Attack:0,Move:0,Support:0}},Q="Determination",K=e=>br===e?aW:e===Q||am===e||Z[e]?bs:null,X=(e,t)=>e[bl](e=>e[af]===t),ee=e=>e[af],te=game=>game.playerCharacter(),ae=(game,e)=>game.files("Character").get(e),ne=game=>game.currentState.turnOrder(),re=e=>({name:e[af],stamina:e[aE]||0}),se=e=>e[af]+(e[bS]?df:""),oe=(e,t,a)=>e.update({scene_state:{...t,...a}}),ie=(e,t)=>w(t?e/2:e),le=e=>({$state:e}),ce=e=>({$cond:e,$then:!0,$else:!1}),ue=(e,t)=>ce({$state:e,eq:t}),de=(e,t)=>({action:"setState",params:{statePath:e,value:t}}),pe=(e,t)=>({type:"Button",props:{...e,className:"w-full min-w-0 h-auto min-h-10 whitespace-normal break-words "+(e[cU]||"")},on:{press:t}}),me=(e,t)=>({type:"Grid",props:{columns:e,gap:"xs"},children:t}),fe=(e,t,a,n,r=e=>({label:e,value:e}))=>({type:"Select",props:{label:e,...n,value:le(t),options:a[c_](r)}}),he=(e,t,a,n)=>({type:"Stepper",props:{label:e,value:le(t),min:a,max:n}}),ge=e=>It({gap:"xs"},e),ye=(e,t,a)=>({type:"Table",props:{columns:e,rows:t,caption:a,wrapText:!0}}),ke=(e,t,a)=>({type:"Collapsible",props:{title:e,defaultOpen:!1,className:a},children:t})
let we=!1
const ve=(e,t)=>({action:t?cI:"act",params:we?{...e,fa:le("/fa")}:e}),be=e=>Object[c3](e[cJ]||{})[ac](e=>aC===e[bh]),_e=e=>be(e)[ah]([az,ai,ak][c_](t=>e[cJ]?.[t])[ac](Boolean)),Se=e=>e[cJ]?.["v:Exceed Limitations"]?.maximum??e.stamina_now,xe=(e,t)=>_e(e)[b6]((e,a)=>e+(a.slot===t?0:a[aC]||0),0),Me=(e,t,a)=>t.pays?t.pays[aU](bz)[0]:(t[cb]||cy===t[bh]||cb===a)&&e.pips[ai]?ai:aw===a?az:ak,qe="Not enough Stamina for both.",Ne=e=>be(e)[0]?.[bg],Ae="Clear choices first.",Ce="Play the saved move first.",Oe=e=>e[az]?az:e[ak]?ak:e[ai]?ai:null,Te=(e,t)=>_e(e)[b6]((a,n)=>{return n.slot===t?a:n[bg]&&bs!==n[bg]||n.a?.em?{}:{...a,[n.slot]:h(0,a[n.slot]-1),...X(e[a0],n[af])?.rush&&{Move:0},...(r=n[af],am===r?{Move:1,Attack:1,Support:1}:Z[r])}
var r},{...e.pips}),Ie=e=>az!==e&&e?e+" action"+(ai===e?" (half Move)":""):null,$e=(e,t,a=(ai===t?k(e/2):t?e:0))=>{return a+" spaces ("+(n=a,Math[av](2*n)+" m)")
var n},je=e=>a8===e||aw===e,Re=e=>e.pays?.[aU](bz)[0]||az,Fe=e=>e.overdrives[ah]([{name:Q,cost:3,does:e[dg]?"Your attack on "+e[dg][b8]+" missed by "+e[dg].missed_by+". Add 5 and it hits for "+e[dg].hit_for+bH:"Add 5 to a near miss.",off:e[dg]?e[dg].off:"No near miss this turn."}])
function Pe(e,t){const a=t[af]
return e[cJ]?.["v:"+a]?"Chosen. Clear choices to change.":Ne(e)||K(a)&&e[cJ]||_e(e)[bd](e=>e[bg]||e.a.em)?Ae:e[aO]?.[ad](a)?"Already used.":bD===a&&_e(e)[bd](e=>bi===e.a.k)||_e(e)[bd](a=>a[cV]>e[a9]-xe(e)-t.cost)?Ae:t.off||((e,t)=>"Burst of Speed"===e&&t[az]?"Spend Move first.":"Sudden Action"===e&&t[ai]?"Spend Support first.":null)(a,e.pips)||t.cost&&t.cost>e[a9]-xe(e)&&a5}const Be=e=>e.mate?{...e,mate:0,options:e.mate}:e
function De(e,t,a){if(Ne(e)||t.slow&&e[cJ]&&be(e)[ab])return Ae
if(t.off&&!(t[aE]<=Se(e)&&/^Needs \d+ Stamina\.$/[cl](t.off)))return t.off
const n=Me(e,t,a),r=e[a9]-xe(e,n)
return t.rush&&!Te(e,n)[az]?bj:(a?ag!==a:t.mates)||Ot(e,t)||At(t)?t[aE]&&_e(e)[b6]((e,t)=>e+(t.slot===n?0:t.cost),t[aE])>Se(e)?qe:bi===t.mk?.k&&e[cJ]?.["v:Indomitable"]?"Indomitable clears this.":t[cV]>r||t[aC]&&t[aC]>r?b0:void 0:bU}const We=(e,t)=>e[ac](e=>!e[aH]("fa:"))[ah]("fa:"+t)
async function Ee(game,e,t,a){if(e[cI]){const{pick:n,area:r,...s}=Be(e),o={...s[cJ],[n.slot]:{...n,a:t,says:a}},i=Object[c3](o)
return i[bd](e=>e[bg]||e.a.em)&&i[ab]>1&&Pt("This takes your whole turn. Clear choices first."),i[b6]((e,t)=>e+t.cost,0)>Se({...e,plan:o})&&Pt(qe),xe({plan:o})>h(0,e[a9])&&Pt(b0),{...s,view:bM,move:null,plan:o}}const n=await ae(game,e[cc]),r=n&&n[al]||{},s=_e(e),o=be(e),i=s[ao](o[ab]),l=i[c_](e=>e[aM]?{...e.a,reload:e[aM]}:e.a)
t&&l[ap](t)
const c=s[ab]||e.moved&&!e[cd]
let u=c&&e[a8][ay]
if(o[ab]){const a={k:aC,names:o[c_](ee),end:!!t,needs:i[c_](({slot:e,cost:t,a})=>({slot:e,cost:t,a})),near:o[0].a[dg]}
a[aS]=(await kt({...a,turn:e[a1],square:u,check:!0}))[aS],l[cp](a)}const d=r[aq]||[],p=e.fa?We(d,e.fa):d
return await oe(n,r,{card_marks:p[ah](l[c_](t=>{const a={...t,turn:e[a1],...c&&{batch:u||1}}
return u=null,"act:"+v(a)}))}),(s[ab]||ag===t?.k)&&await ft(game,bE,[null,e[cW],!0]),{...e,chosen:a,gm:"Run Do First. Run Fight with {}. The move and targets are saved."}}async function Ue(game,e,t,a,n,r,s,o){const{dirs:i,sqs:l,...c}=e[a8],{sq:u,how:d,gm:p,preview:m,pending:f,patch:h}=await gt({walk:v({...c,pl:t,pip:a,free:s,verify:o?.verify,who:e.turn,id:e[a1],plan:!!e[cI],walked:e.walked,issued:e[cW],revision:e.revision,clear:e[bk]})})
if(e[cI]||h){const t=u+aK+d
return{...await Wt({},{game},m||!1,o),attack_id:e[cX],issued:e[cW],...h||{pending:f,moved:t,walked:(e.walked||[])[ah]({...e[cI],moved:t,says:cz+t})}}}const g={...e,chosen:n,moved:d,gm:p+" Narrate it. A new card follows."}
return r?Ee(game,g,r,n):g}const Ve=(e,t)=>({...e,people:e[aB][cq](e=>e!==t&&e[ay]?.[ad]("–")?[...C({squares:[e[ay][aD]("–",b3)]})][c_](t=>({...e,square:E(t[aU](",")[c_](Number))})):e)})
function Le(e,t){const a=(t[a6]||[])[c_](e=>i(e[af]))
for(const t of e[aB])!t[c4]||bS!==t.side||t[bB]||a[ad](i(t[af]))||(t.side=ax)
return a}const ze=e=>({...e,people:e[aB][ac](e=>bS!==e.side&&!/^(?:down|knocked out|incapacitated|defeated|dead|unconscious|out cold)$/i[cl](e.out))})
async function He(game,e){if(!e[c_]?.[cF]||e[c_].isParentMap)return null
const t=e=>(e.points?.[ab]?e.points:[e.from,e.to]).every(e=>null!=e.col&&null!=e.row)
let a=await((await game.currentLocation())?.map())
const n=ay!==a?.[cF]?.[bh]||!a.walls||!a.terrain||a.walls[bd](t)||a.terrain[bd](e=>"custom"!==e[bh]||"normal"!==e.movement||/costs double/i[cl](e.note))
n&&(a=await async function(game,e){const t=e[c_]
if(!t?.[cF]||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.[cF])return e}catch(e){if(e?.code)throw e}const a=new Error("Grid unavailable. Retry.")
throw a.code="GRID",a}(game,e))
const r=a.walls[ac](t)
return{...a,walls:r,plain:!n,verify:r[ab]<a.walls[ab]}}async function Ye(game,e,{scene:t,order:a}){const n=X(t[aB],e.turn)
n?.[ay]||Pt("Blocked: your token is not on the map.")
const r=await He(game,t)
return r||Pt("Blocked: the map can't be read."),Le(t,a),[Ve(t,n),n,r]}const Je=(e,t,a,n,r)=>{const s=[n[0]+r[0],n[1]+r[1]],o=I(e,s),i=r[0]&&r[1]&&(T(e,[s[0],n[1]])||T(e,[n[0],s[1]]))
return L(e,t,a,s)||(j(e,n,s)?"a wall":i?"the corner of "+i:[s,D(t)*W(e,n,s)*(o?2:1),o])},Ge=e=>e?" (with my "+e+")":""
async function Ze(t,a,n,{who:r,aim:s,far:o}){const i=X(a[aB],r)
if(aN===s)return async function(t,a,n,r,s){const o=e(n),i=e(r),l=D(a),c=Math.floor(s/l),u=e(void 0)||o,d=[]
if(!(t&&o&&i&&l))return null
if(R(t,o,i))return{stay:R(t,o,i)}
for(let e=-c;e<=c;e++)for(let a=-c;a<=c;a++){const n=[o[0]+e,o[1]+a]
Math[cG](e,a)<=c&&R(t,n,i)&&d[ap](n)}const p=await z(t,a,n,d[c5]((e,t)=>V(e,u)-V(t,u)),s)
return p&&!p.short&&p.to?{...p,behind:R(t,p.to,i)}:{why:"no square in reach has cover from "+r[af]}}(t,a,n,i,t.plain?0:o)
const l=await function(t,a,n,r,s,o){const i=e(n),l=e(s),c=D(a),u=i&&l&&V(i,l),d=Math.floor(1.5/c),p=[]
if(!t||!u||!c||c6!==r&&u*c<=1.5)return null
if(c6===r)p[ap]([0,1][c_](e=>i[e]+Math[av]((i[e]-l[e])/u*Math.max(1,Math.floor(o/c)))))
else for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)Math[cG](e,t)*c<=1.5&&p[ap]([l[0]+e,l[1]+t])
return z(t,a,n,p[c5]((e,t)=>V(e,i)-V(t,i)),o)}(t,a,n,s,i,o)
return l?.to&&cA===s&&!t.verify?Xe(t,a,n,o,E(l.to),l.n):l}function Qe(t,a,n,r,s){const o=ze(a),i=[]
let l,c,u=e(n),d=0,p=""
for(;bu!=typeof(l=Je(t,o,n,u,r))&&d+l[1]<=s+1e-6;)d+=l[1],u=l[0],p||=l[2],L(t,a,n,u)||(c={to:u,n:y(d),g:p,via:i[ao]()}),i[ap](E(u))
return c||{why:d?E(u)+" is occupied":bu==typeof l?l:bC+y(l[1])+ar+(l[2]?c2+l[2]+bf:"")+bN+w(s)+" left"}}function Ke(t,a,n,r,s){const o=t=>new Set(t[aB][ac](e=>e!==n)[c_](t=>""+e(t))),i=o(ze(a)),l=o(a),c={...a,people:[]},u=e(n),d=new Map([[""+u,[u,0]]]),p=()=>[...d[c3]()][ac](([e,t])=>t&&!l.has(""+e))[c5]((e,t)=>e[1]-t[1])
let m=[u]
for(let e=1;m[ab];e++){const o=m
m=[]
for(const e of o){const a=d.get(""+e)[1]
for(const o of Object[c3](at)){const l=Je(t,c,n,e,o)
if(bu==typeof l)continue
const u=""+l[0],p=a+l[1],f=d.get(u)
p>r+1e-6||f&&f[1]<=p||i.has(u)||(d.set(u,[l[0],p,!s&&(d.get(""+e)[2]||[])[ah](E(e))]),m[ap](l[0]))}}if(!0===s&&d.size>100){const t=p()
if(t[ab]>=100&&(e+1)*D(a)>t[99][1]+1e-6)return t}}return p()}function Xe(e,t,a,n,r,s=1/0){const o=Ke(e,t,a,n)[bl](e=>E(e[0])===r)
return o&&y(o[1])<=s?{to:o[0],n:y(o[1]),via:o[2][ao](1),exact:o[1]}:{why:r+" is occupied or out of reach"}}const et=(e,t,a)=>E(e)+bN+y(t)+ar+(a?c2+a+bf:"")
function tt(e,t,a,n,r,s,o){const i=Ke(e,t,a,n+(r||0),o||!0)
return(o?i[ac](([e])=>e.every((e,t)=>Math.abs(e-o[t])<7)):i[ao](0,100))[c_](([t,a])=>{const r=y(a)-n
return et(t,a,I(e,t))+(r>0?cf+r+(s?" free":" St"):"")})}const at={N:[0,-1,"↑","north"],NE:[1,-1,"↗","north-east"],E:[1,0,"→","east"],SE:[1,1,"↘","south-east"],S:[0,1,"↓","south"],SW:[-1,1,"↙","south-west"],W:[-1,0,"←","west"],NW:[-1,-1,"↖","north-west"]}
function nt(e,t){return t&&t.tracker===s&&t[bV]?ot(e)+b3+t[av]+b3+t[bV]:null}const rt={attack:"Attack",protect:"Protect",hold:"Hold"}
function st(e,t){const[a,n]=(""+(e||""))[aU](dh),r=a===t?/^(attack|protect|hold)(?::(.*))?$/.exec(n||""):null
return r?rt[r[1]]+(r[2]?bz+r[2]:""):c7}const ot=e=>S(l(e)?.[b1]),it=(e,t)=>(e&&e[a_]||[])[ah](e&&e.flaw_files||[])[cq](e=>(e&&e.tr||[])[ac](e=>e&&e.when===t)[c_](t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),lt=e=>(e=>!!e&&!(e=>!!e&&bm==typeof e.hp&&e.hp<=(e=>e&&(e[aC]||0)>=2&&it(e,"falls")[bd](e=>"stand"===e.does)?-(e[bA]||Math.ceil((e[cu]||0)/5)):0)(e))(e)&&(e.hp||0)<=(e[bT]||0))(e)?it(e,"critical"):[],ct=(e,t)=>e[ac](e=>e.does===t)[b6]((e,t)=>e+t.n,0),ut="Script Memory",dt=async(game,e)=>await game.files(ut).get(ut)||(e?await game.files(ut).create({name:ut,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),pt=async(game,e,t)=>{const a=await dt(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON.stringify(n))},mt=(game,e)=>pt(game,di,e),ft=(game,e,t)=>async function(game,e,t,a){const n=await dt(game,!0),r={...n&&n[di]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n.update({[e]:r})}(game,di,e,t)
async function ht(game,e,t){const{chosen:a,gm:n}=await kt({direct:e[dg],land:t})
return{...e,near:null,chosen:a,gm:n}}const gt=e=>scripts.fightMoves({by:"f5x",...e}),yt=e=>gt({pick:v(e)}),kt=e=>gt({valor:v(e)})
async function wt(game,e,t,a){const n=X(e.overdrives,t)
n||Pt(t+aj),n.off&&Pt(n.off),e[aO][ad](t)&&Pt("You already used "+t+bH)
const r=await kt({legacy:!0,press:a,turn:e[a1],names:[t]})
return{...e,valor_now:r[aC],overdrive_spent:[...e[aO],t],gm:r.gm||e.gm}}async function vt(game,e,t){const a=await ne(game),r=await n(game),s=nt(r,a)
s!==(e[a1]||"legacy:"+e[av]+b3+e.turn)&&Pt("Card from a different turn. Use the latest card.")
const o=await mt(game,bE),i=(t?.[al]?.[aq]||[])[ac](e=>/^(act|mv):/[cl](e))
return((o?o[2]||e[cW]!==o[1]:e[cW]>1)||t&&(i[ab]>1||i[0]!==e[bk]))&&Pt(an),{id:s,scene:r,order:a}}const bt=(e,t)=>{const a=Bt((e?.[dj]||[])[ah](e?.[aI]||[]),t)
return a?a.rank||1:0},_t=(e,t,a)=>({action:"view",params:{which:e,move:t,center:a}}),St=(e,t)=>({..._t(e,t),onSuccess:{set:{"/rush":Ct}}}),xt=()=>ge([pe({label:"Back to my turn",variant:au,icon:"arrow-left"},_t(bM))]),Mt=e=>de(e,{$cond:ue(e,1).$cond,$then:0,$else:1}),qt=(e,t,a,n)=>ge([pe({label:t,variant:bv,icon:a,selected:ue(e,1),description:n},Mt(e))]),Nt=e=>!e.mercy&&[ak,bw][ad](e[bh]),At=e=>e.sweep?e.sweep[ac](e=>!e.endsWith(df))[ab]:e[aS][ac](e=>!e[dk])[ab],Ct=["",0,0,""],Ot=(e,t)=>t?.rush&&e[a8][cF],Tt=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),It=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),$t=(e,t)=>It({gap:"none"},[Tt(e,dl,"font-serif font-bold"),t?Tt(t,dm,"text-sm"):null]),jt="Damage pending. Wait for the player on the Fight card.",Rt=(e,t,a)=>{return e?.wait===t&&e.reaction&&(n=a,r=e.reaction,!(Boolean(r)&&((n&&n[al]||{})[aq]||[])[ad]("roll:"+r)))
var n,r},Ft=(e,t,a=[...t?.[dj]||[],...t?.[aI]||[]][c_](e=>e.key||e))=>a[ad](cK)||!a[ad]("ramming-attack")&&(e?.[bO]||[])[bd](e=>cK===(e.key||e)),Pt=e=>{throw new Error(e)},Bt=(e,t)=>e?.[bl](e=>e?.key===t),Dt=(e,t)=>bt(t,cB)||+(e[bO]?.[ad](cB)||!1)
async function Wt({spend:a,scene:r,recap:o},{game},w,x,A){const C=await pt(game,"fight","now")
if((C?.settlement||C?.close?.settled)&&Pt("Fight paused for a settlement. Run Fight."),C?.asked&&aP===a&&!C.close){const e=await kt({rescue:!0})
if(e.gm)return{gm:e.gm}}const O=void 0===w&&await te(game)
if(O?.[al]?.[aq]?.[bd](e=>e[aH]("act:"))&&Pt(bZ),a||r?.[ab]||o||!O||C?.tell!==game.currentTurn||Pt("No card yet. If this reply already tells the round, run Fight with no input: it opens the card. If not, write the round as story text first, then run Fight with no input."),!a&&O&&null!=C?.wait&&C.wait!==game.currentTurn&&Pt(bZ),!a&&O&&Rt(C,game.currentTurn,O)){const e=await n(game),t=e[aB][bl](e=>e[bB]&&!e.out&&e[c4]?.referenceId===O[aT])
let a=await ne(game)
if(t&&t[af]===a?.[bV]&&C[bk]){const n=a[a6].findIndex(e=>e[af]===t[af]),r=l(e)?.[b1][bl](e=>aX===e[b7])?.text?.[aU](dh)[1]
n>=0&&r===a[a6].at(n-1)?.[af]&&(a={...a,current:r,round:a[av]-(n?0:1)})}if(t&&t[af]!==a?.[bV]&&C.key&&C.key===nt(e,a))return{gm:jt}}const T=O?.[al]?.[aq]?.[bd](e=>/^(hit|mv):/[cl](e))?(await gt({})).said:[],I=await async function(game){const e=/```json([^`]*)/.exec((await game.files("Lore").get("Script Data - Fight Card Texts")||{}).content)
return e||Pt("Cannot read Script Data - Fight Card Texts."),JSON.parse(e[1])}(game),$=await n(game),j=await ne(game)
j&&j.tracker===s||Pt("No Valor fight is running."),j[bV]||Pt("Nobody's turn is open yet. Run Fight with {}.")
const E=$[aB][ac](e=>e[bB]),U=i(j[bV]),L=E[bl](e=>i(e[af])===U),z=E[bl](e=>!e.out&&i(e[af])===U)||E[bl](d)
!z&&L?.out&&Pt(L[af]+" is "+L.out+" and cannot act. Run Fight."),z||Pt("The player's character is not in the fight."),U!==i(z[af])&&Pt("It is "+j[bV]+"'s turn, not "+z[af]+"'s. Run Fight.")
const Z=l($),Q=Z?.[b1][bl](e=>"Fighters"===e[b7]),K=e=>Q?.[a6]?.[bl](t=>t.ref&&i(t.ref[af])===i(e)),le=K(z[af]),ce={Attack:0,Move:0,Support:0},ue=e=>b4===e[bh]&&e[b7] in ce,de=(e,t)=>{for(const a of le?.[b1]||[])ue(a)&&(ce[a[b7]]=a[e]||t)}
de("value",0)
const pe=z[ay]?x||await He(game,$):null
if(w){const[a,n]=w
n&&(ce[n]=h(0,ce[n]-1)),z[ay]=a
for(const a of $[aB])if(a!==z&&e(a)){const n=W(pe,e(z),e(a))*D($)*(t||2);(z[aA]||={})[a[af]]=(a[aA]||={})[z[af]]=n}}const me=(await async function(game,e){const t=l(e)?.[b1]||[],a=e=>t[bl](t=>t[b7]===e)?.items||[],n=a("Moves used"),r=a("Ultimates used")[ah](n[ab]>=16?(await async function(game,e){const t=S(e),a=(await dt(game))?.fight?.moves
return{id:t,rows:a?.id===t?a.rows:[]}}(game,t)).rows:[],n)
return r[cq](({text:e,note:t})=>{const a=/^R(\d+) (.+?) → (.+?): (.+)$/.exec(e)
return a?[{round:+a[1],by:a[2],at:a[3],move:a[4],note:t}]:[]})}(game,$))[ac](e=>i(e.by)===i(z[af])),fe=e=>(e=>{const t=e&&e[b1][bl](e=>"text"===e[bh]&&"Effects"===e[b7])
return t?t.text:""})(K(e)),he=e=>{return(t=fe(e))&&"—"!==String(t).trim()?String(t)[aU](" | ")[c_](e=>e.trim())[ac](Boolean)[c_](e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[ao](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[cl](a),body:i(a[aD](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]
var t},ge=e=>{const t=he(e[af]),a=e.details?.[cN]?i(e.details[cN])[aU](",")[c_](e=>e.trim()):[]
return{has:e=>t[bd](t=>t.body[aH](e))||a[bd](t=>t[aH](e)),move:f(t,e===z?(ke.temporary_effects||[])[c_](e=>i(e.source))[ac](Boolean):[]).sum[aw]}},ye=z[c4]?.referenceId||null,ke=z[c4]&&(!T[ab]&&ye&&ye===O?.[aT]?O:await ae(game,z[c4]))
ke||Pt(z[af]+" has no Character file.")
const we=ke.technique_view||[],ve=ke[a_]||[],be=(e,...t)=>we[ac](e=>!1!==e.usable&&t[ad](e[cO]))[ao](0,e),_e=async(e,t)=>{try{return t[ab]?await game.files(e).getMany(t):[]}catch(e){return[]}},Se=e=>_e("Technique",e[c_](ee)),xe=nt($,j),Me=ke[al]||{},qe=Me[cY]||[],Ne=Me[aq]||[],Ae=qe[ad]("da:"+xe)
if(qe[ad]("da:"+xe[aD](b3+j[av]+b3,b3+(j[av]-1)+b3))&&Pt(z[af]+(I.waitTurn||" skips. Run Fight.")),Ae&&!qe[ad]("dad:"+xe)&&Z){de("max",1)
const{name:e,...t}=Z
await game.currentState.update({trackers:{[s]:{...t,fields:Z[b1][c_](e=>aX===e[b7]?{...e,text:String(e.text||"")[aU](dh)[0]+dh+z[af]+dh+(z[ay]||"")}:e!==Q?e:{...e,entries:e[a6][c_](e=>e!==le?e:{...e,fields:e[b1][c_](e=>ue(e)?{...e,value:e.max||1}:e)})})}}}),await oe(ke,Me,{overdrives_used:qe[ah](["dad:"+xe])})}const Te=Le($,j),je=e=>Te[ad](i(e[af])),Re=((e,t)=>ax===u(t)?[]:e[aB][ac](e=>e!==t&&d(e)&&ax!==u(e)&&u(e)!==u(t)))($,z),Fe=((e,t)=>ax===u(t)?[]:e[aB][ac](e=>e!==t&&d(e)&&u(e)===u(t)))($,z),Pe=ge(z),Be=Pe.has(aQ),De=((e,t)=>[ak,az,ai].every(a=>e[a]&&e[a]>=((t||[])[bl](e=>e[b7]===a)?.max||1)))(ce,le?.[b1]),We=it(ke,aw),Ee=We[bd](e=>bW===e.does),Ue=Ee?" free":" St",ze=ce[az]&&+(Ne[bl](e=>e[aH]("sm:"+xe+b3))||"")[aU](b3).pop()||0,Ye=h(0,(ke[aw]||0)+Pe[aw]-ze),Je=be(10,aY,aZ,cg),Ke=await Se(Je),Xe=ot($),rt=function(t,a){const n=l(t)?.[b1][bl](e=>aX===e[b7]),[,r,s]=String(n?.text||"")[aU](dh),o=e({square:s}),i=e(a),c=_(t)
return a&&r===a[af]&&o&&i&&c?Math[cG](o[0]-i[0],o[1]-i[1])*c:null}($,z),ut=e=>(e[cC]||[])[ah](e.variant_limits||[]),mt=e=>{const t=M(ke,e[af])
return t&&c0+t+" form."},ft=e=>({name:e[af],round:j[av],fid:Xe,mine:me,moved:rt,flying:Pe.has(b9)}),yt=(e,t)=>Bt(e.lims,t)?.rank||0,vt=Je[ah](Bt(Je,bx)?[]:function(e){const t=e.attacks||{},a=(t.strength||0)>=(t[cL]||0)?"strength":cL
return{key:bx,name:"Basic Strike",core:aY,core_power:1,attribute:a,level:1,stamina:0,attack:t[a]||0,roll:(e.active_attributes||{})[cL===a?"dexterity":"muscle"]||0,damage:20+(t[a]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(ke))[c_]((e,t)=>{const a=Ke[t]||{},n=a[dj]||[],r=b(ke,e)||(bx===e.key?{spaces:1,reach:"adjacent",shape:{kind:"single",count:1,radius:0}}:null),s=r&&null!=r[a2]?r:null
return{lims:ut(a),blocked:mt(e)||q(a[cC],ke,ft(e)),cool:Bt(a[cC],"cooldown-limit")?.rank||0,shape:r?.[bb],chain:Dt(e,a),mods:n[ah](a[aI]||[])[c_](e=>e.key)[ah](e[bO]||[]),rush:Ft(e,a),flaws:(a.flaw_grants||[])[c_](e=>c(e.flaw?.slug||e.flaw)+bz+(e.rank||1)),reachRaw:r?String(r[bI]||"")+(r[bp]?", radius "+r[bp]:""):"",name:e[af],key:e.key,attribute:e.attribute,roll:e.roll||0,stamina:e[aE]||0,haki:e.haki,weapon_required:!0===e.weapon_required,damage_type:e[cr],core:e[cO],damage:e[aY]||0,reach:s,ultimate:cg===e[cO]}})[ac](e=>e[bI]),_t=e=>({p:e,name:e[af],d:p(z,e),on:Fe[ac](t=>m(t,e))}),St=(A?Fe:Re)[c_](t=>{const a=ge(t),n=pe&&R(pe,e(z),e(t))
return{..._t(t),open:[bP,aQ,"launched","shaken"][ac](e=>a.has(e)),cover:B(n,a)}}),xt=St[ac](e=>null!=e.d&&e.d<=1.5),Mt=St[ah]((A?Re:Fe)[c_](e=>({..._t(e),ally:!A}))),qt=(e,t,a)=>aV===e[bb][bh]?null==t.d||t.d-a<=h(1,e[bI][a2]-e[bb][bp])+.5:((e,t,a)=>null==t.d||t.d-a<=e[bI][a2]+.5)(e,t,a),Nt=(t,a)=>Mt[ac](n=>n[af]===a[af]||function(t,a,n,r,s,o,i,l,c){if(null==l)return!1
if(aV===t[bh])return l<=t[bp]+.5
const u=co===t[bh]&&o>0&&function(t,a,n,r,s,o,i){const l=e(t),c=e(a),u=e(n)
if(l&&c&&u&&r){const e=[c[0]-l[0],c[1]-l[1]],t=[u[0]-l[0],u[1]-l[1]],a=Math[cG](e[0],e[1])
if(a)return[(t[0]*e[0]+t[1]*e[1])/a/a*r,Math.abs(t[0]*e[1]-t[1]*e[0])/a*(i||r/a)]}if(!r||null==s||null==o)return null
const d=(s*s+r*r-o*o)/(2*r)
return[d,Math.sqrt(Math.max(0,s*s-d*d))]}(n,r,s,o,i,l,c)
return!(!u||"me"!==t.from&&(u[0]>o+.5||u[0]<o-t[co]-.5))&&u[0]>0&&u[0]<=a[a2]+.5&&u[1]<=t[bp]+.5+1e-6}(t[bb],t[bI],z,a.p,n.p,a.d,n.d,p(a.p,n.p),D($))),At=(e,t)=>(e.d??99)-(t.d??99),Ct=St[ac](e=>vt[bd](t=>qt(t,e,0)))[c5](At)[ao](0,6),Ot=Ct[ab]?await scripts.fightBoost({by:"f5x",preview:v({user:z[af],moves:vt[c_](({lims:e,...t})=>({...t,ryuo:F(ke,t[cO]),passes:P(ke,t[cO],t.mods)})),foes:Ct[c_](({name:e,d:t,on:a,open:n,cover:r})=>({name:e,d:t,flanks:a[ab],open:n[ab]>0,cover:!!r}))})}):null,Tt=(e,t)=>Ot?.[c3]?.[e[af]]?.[t[af]]||I.unknown||"—",It=[]
for(const e of St)for(const t of e.open)It[ap](e[af]+bz+(I["foe-"+t]||"is "+t)+bH)
for(const e of St)e.on[ab]&&It[ap](e[af]+" has "+e.on[ao](0,2)[c_](ee)[bY](" and ")+(I.flank||" beside them. Attack +")+g(2,e.on[ab])+bH)
for(const e of St)e[aN]&&It[ap](e[af]+" is in cover"+(aN!==e[aN]?c2+e[aN]+")":"")+": +2 to their Defense rolls.")
xt[ab]>=2&&It[ap](xt[ab]+(I.outnumbered||" foes. Their attacks +")+g(2,xt[ab]-1)+bH)
for(const e of[bP,aQ,"shaken"])Pe.has(e)&&It[ap](I["self-"+e]||"You are "+e+bH)
const $t=(ke[aE]||0)-(w?.[2]||0),Et=ce[ai]||ce[ak]?null:a3,Ut=e=>(e[aE]||0)>$t?"Needs "+e[aE]+" Stamina.":null,Vt=ke.technique_cards||[],Lt=(e,t)=>((e,t,a,n,r=a?.ranged)=>t.has(b9)&&!e.has(b9)&&(n||!r&&!a?.area))(Pe,ge(t),e[bI],yt(e,ch)),zt=(e,t,a)=>{if(t.out)return""+t.out
if(!a)return"not a foe"
if(!e[cP]&&!e.rush&&!qt(e,a,0))return"out of reach ("+(null==a.d?"unknown":y(a.d)+ar)+", reach "+e[bI][a2]+")"+(qt(e,a,Ye)?": in reach after a Move":"")
if(yt(e,"team-limit")&&!a.on[ab])return I.team||"Needs an ally."
const n=yt(e,"minimum-range-limit")
return n&&null!=a.d&&a.d<=n+.01?"too close (Minimum Range "+n+")":Lt(e,t)?yt(e,ch)?"flying (Landbound)":I.flight||"Flying":""},Ht=new Map(St[c_](e=>[e.p,e])),Yt=$[aB][ac](e=>e!==z&&ax!==u(e))[c5]((e,t)=>(p(z,e)??99)-(p(z,t)??99)),Jt=it(ke,ag),Gt=vt[c_](e=>{const t=Bt(Vt,e.key)||{},a=yt(e,"slow-limit"),n=yt(e,bL),r=yt(e,cH),s=aV===e[bb][bh]||co===e[bb][bh],o=(l=e[bb][bp],u=e[bI],l&&u&&u.ranged?Math.max(1.5,u[a2]+.5):1.5)
var l,u
const d=aJ===e[bb][bh]?Mt[ac](t=>{return null!=t.d&&t.d<=o&&(a=t.p,Boolean(a&&(a[c4]||a.of)))&&!(t[bS]&&e[bb][dd])&&!Lt(e,t.p)
var a}):null,p=me[ac](t=>t[aw]===e[af]&&bn!==t.at),m=e.ultimate&&p[ab],f=h(-1,...p[c_](e=>e[av])),y=e.cool>0&&f>=0&&j[av]>f&&j[av]-f<=e.cool?"On cooldown this turn (used in round "+f+"): ready on your "+(f+e.cool===j[av]?"next turn (round ":"turn in round ")+(f+e.cool+1)+(f+e.cool===j[av]?").":bH):null,k=[],w=[]
let v
if(aJ!==e[bb][bh])for(const t of Yt){const a=Ht.get(t)
if(A&&!a)continue
const n=zt(e,t,a),r=_t(t)
a||e.rush||!Fe[ad](t)||!qt(e,r,0)||zt(e,t,r)||(v=1),n?w[ap]([t[af],n]):k[ap]({name:a[af],stats:Tt(e,a),...e[cP]&&!qt(e,a,0)&&{leapOnly:!0},hits:s?(A?[a[af]]:[])[ah](Nt(e,a)[c_](se)):null})}const b=yt(e,"charge-time-limit")&&((e,t,a)=>{const n=(e||[])[ac](e=>i(e[aw])===i(t)&&aM!==e.at).pop()
return n&&bn===n.at?n[av]<a?"ready":"wait":bn})(me,e[af],j[av]),_=e.mods[c_](e=>I["mod-"+e]||!I["mod-knock-down"]&&c(e))[ac](Boolean)[ah](e.flaws[ab]?["weakens for 3 rounds: "+e.flaws[bY](bN)]:[],b?["ready"===b?"charged: it fires now":"Charge Time: "+("wait"===b?"charged this turn":"this turn only charges it")+"; it fires on your next turn (round "+(j[av]+1)+")"]:[])
return{name:e[af],kind:e.ultimate?bw:aZ===e[cO]?cy:ak,stamina:e[aE]||0,pays:aZ===e[cO]&&!ce[ai]&&ce[ak]?cs:null,rush:e.rush||void 0,...a&&{slow:1},...n&&{valor:n},...r&&{minimum:r},mercy:!!Bt(e.lims,"mercy-limit")||void 0,reck:aZ!==e[cO]&&ct(Jt,"reckless")||void 0,emp:aY!==e[cO]||e.rush||a||!De?void 0:ct(Jt,"empower")||void 0,spare:(s||d&&!e[bb][dd])&&e.mods[ad](bQ)?(d||Mt)[c_](ee):void 0,off:!e.rush||ce[az]&&Ye&&!Be?e[cx]?e[cx]:a&&!De?I.slow||"Slow: full turn.":aZ===e[cO]?Et||y||Ut(e):ce[ak]?m?"Used this fight.":y||Ut(e):a7:bj,shape:e.rush?"move through foes":N(e[bb],e[bI][a2]),chain:(e.rush&&!pe?h(1,g(Ye,k[ab])-1):e[cP])||void 0,max:aJ===e[bb][bh]?0:e[bb][b4],sweep:d?d[c_](se):null,sweep_stats:d?d[c_](t=>t[bS]?t[af]+" (ally): hit too":t[af]+": "+Tt(e,t)):null,mates:v,targets:k,no:aJ===e[bb][bh]?null:w,damage:aZ===e[cO]?"none (a Weaken)":(e[aY]||0)+bz+(t[cr]||e[cr]||"")+(t.haki||e.haki?", Haki":"")+" before Defense",effect:_[ab]?_[bY](c1):"none beyond damage",reach:e.reachRaw||(e[bI][a2]<=1?"beside":e[bI][a2]+ar)}}),Zt=ce[ak]?null:a7,Qt=[{name:"Defend",effect:I[ci]||"+1 Defense",off:Zt,says:"I Defend with my Attack action.",mk:{k:ci}}],Kt=it(ke,"falls")[bd](e=>b2===e.does)&&!qe[ad](b2)?be(99,aY)[ac](e=>!M(ke,e[af]))[c5]((e,t)=>t.level-e.level||t.core_power-e.core_power)[c_](ee):[],Xt=Oe(ce),ea=Ie(Xt),ta=w?Ce:Xt?null:"No action left to move with.",aa=ai===Xt,na=Pe.has(bP),ra=ie(Ye,na),sa=aa?k(ra/2):ra,oa=Be?0:h(0,sa-(xt[ab]?1:0)),ia=St[ao]()[c5](At)[0],la=xt[0]||ia,ca=pe&&St[ab],ua=ca&&Ve($,z),da=ca&&!Be?g(ct(We,"swift"),Ee?99:$t):0,pa=(e,t,a)=>({name:e,effect:t,...a,pays:ea,off:ta,says:cz+e+Ge(ea)+bH}),ma=Be?[{...pa("Break free","ends Immobilized; no move"),w:aQ}]:St[ac](e=>null==e.d||e.d>1.5)[c5]((e,t)=>(e.d||0)-(t.d||0))[ao](0,3)[c_](e=>{const t=null!=e.d&&e.d-1.5>sa&&e.d-1.5<=sa+da?sa+da:sa
return pa("Close in on "+e[af],null==e.d?bq+sa+ar:e.d-1.5<=t?"reach their side ("+k(e.d-1)+ar+(t>sa?", with Swift Step"+(Ee?", free":": 1 Stamina a space past "+sa):"")+")":sa+" spaces toward them; you end "+k(e.d-sa)+" spaces from them",{aim:cA,who:e[af],far:t,...t>sa&&{free:sa}})})[ah]([pa("Fall back",bq+sa+" spaces away"+(xt[ab]?", 1 extra space to leave "+xt[0][af]:""),la?{aim:c6,who:la[af],far:oa}:null)],Pe.has(bP)?[{...pa(b5,"ends Prone; no move"),w:bP}]:[])
ia&&!Be&&ma[ap](pa("Take cover",ca?bq+sa+" spaces, behind cover from "+ia[af]:"+2 Defense until you move",ca?{aim:aN,who:ia[af],far:sa}:{cover:1}))
const fa=ca&&ce[ai]&&Bt(ve,"mobile-cover")&&Fe[bl](e=>!m(e,z)&&(p(e,z)??99)<=sa+.5)
if(fa&&ma[ap]({...pa("Cover "+fa[af],I.coverMove||"Mobile Cover",{aim:cA,who:fa[af],far:sa}),mk:{k:aG,s:"Cover"}}),da&&We[bd](e=>"swap"===e.does))for(const[t,a]of St[c_](e=>e.p)[ah](Fe)[c_](t=>[t,e(t)?y(V(e(t),e(z))*D($)):99])[ac](e=>e[1]<=da)[c5]((e,t)=>e[1]-t[1])[ao](0,3))ma[ap]({...pa("Swap places with "+t[af],"Transposition: a Swift Step of "+a+" spaces, "+(Ee?bW:a+" Stamina")+(u(t)===u(z)?"":c1+(I.swap||"they resist"))),mk:{k:"swap",o:t[af]}})
if(ca)for(const e of ma[ac](e=>e.aim&&!e.off)){const t=await Ze(pe,ua,z,e)
t&&t.to?e.effect+="; to "+et(t.to,t.n)+(t.n>(e[bW]??99)?cf+(t.n-e[bW])+Ue:""):e.off=cZ+(t?t.why||"you already have cover (behind "+t.stay+")":"you stand there already")+bH}const ha=ca&&oa>=1?Object.fromEntries(Object[a6](at)[c_](([e,t])=>{const a=Qe(pe,ua,z,t,oa)
return[e,a.to?[et(a.to,a.n,a.g)]:a.why]})):null,ga=ha&&tt(pe,ua,z,oa,da,Ee),ya={max:oa,full:Ye,...na&&{pr:1},...da&&{sw:da,...Ee&&{fr:1}},...ca&&ce[az]&&!ze&&We[bd](e=>aU===e.does)&&{sp:1},...ze&&{sm:ze},pays:ea,off:ta||(Be?a$:oa<1?"No movement left this turn.":null),square:z[ay]||null,...ca&&{grid:1,dirs:ha,sqs:ga},leave:xt[0]?.[af]||null},ka={foe:ia?.[af]||null,bonus:xt[ab]?0:2,off:ia?Be?a$:De?null:I[bc]||"Needs a full turn.":bF},wa=ce[ai]?null:ce[ak]?cs:null,va=(e,t)=>Et||q(e[cC],ke,ft(t)),ba=wa?ak:ai,_a=(e,t,a)=>Pe.has(i(t))?[{name:e,effect:"ends "+t,pays:wa,off:Et,says:"Support: I "+a+bH,mk:{k:bi,w:i(t),p:ba}}]:[],Sa=(e,t)=>"Support: I use "+e+(t?" on "+t:"")+bH,xa=(e,t,a,n)=>{const r=b(ke,e),s=r?.[bb],o=Dt(e,t)
if(!s||!o&&1===s[b4]&&![aV,co][ad](s[bh]))return!1
const i=ut(t),l=r[a2]?r[a2]-(aV===s[bh]?s[bp]:0):1,c=e=>(p(z,e)??0)>l+.5,u=[z,...Fe][ac](e=>e[c4]&&(e===z?!Bt(i,cQ):!Bt(i,cR)&&(o||!c(e))))[ac](t=>aG!==e[cO]||!Ma(t[af],e))[c_](e=>({name:e[af],stats:"",...o&&c(e)&&{leapOnly:!0}}))
return Gt[ap]({...re(e),support:!0,kind:b$===e[cO]?"Healing":"Boost",spare:bt(t,bQ)?[z[af],...Mt[c_](ee)]:void 0,shape:N(s,l),chain:o||void 0,max:s[b4],targets:u,effect:a,reach:l+ar,off:n||(u[ab]?null:"Nobody eligible in reach.")}),!0},Ma=(e,t)=>i(fe(e))[ad](i(t[af])),qa=be(4,aG),Na=await Se(qa),Aa=vt[ac](e=>/^Reload/[cl](e[cx]||""))[c_](e=>({name:"Reload "+e[af],effect:"readies "+e[af]+" again",pays:wa,off:Et,reload:e[af],says:"Support: I reload "+e[af]+bH,mk:{k:"pips",set:{[ba]:0}}}))[ah](qa[cq]((e,t)=>{const a=Na[t]||{},n=(e.skill_text?"gives "+e.skill_text:"a Boost")+" for 3 rounds"+(a[cC]||[])[ac](e=>"grant-flaw-limit"===e.key)[c_](()=>", with its Flaws "+a.flaw_grants[c_](e=>c(e.flaw&&e.flaw.slug||e.flaw)+bz+e.rank)[bY](bN))[bY](""),r=mt(e)||va(a,e)||Ut(e)
return xa(e,a,n,r)?[]:[{...re(e),effect:aG===(ke[cD]||aG)?n:"Inactive on you ("+ke[cD]+"). "+n,pays:wa,off:Ma(z[af],e)?"Already active.":r,says:"Support: "+e[af]+(wa?" (with my Attack action)":"")+bH,mk:{k:aG,t:e[af]}}]}))[ah](be(3,"transformation")[c_](e=>{const t=Me.technique_uses?.[e.key]?.uses>=1
return{...re(e),effect:I.transform||"Transformation",pays:wa,off:ce[ai]?t?"Used this scene.":Ut(e):a3,says:Sa(e[af]),mk:{k:"transform",t:e[af],p:ba}}}))[ah](_a(b5,"Prone","stand up"),_a("Shake it off","Shaken","shake off Shaken")),Ca=bm==typeof ke[aC]?ke[aC]:0,{overdrives:Oa,nearMiss:Ta}=await async function(game,e,t,a,n,r,s={}){const o=e[a_]||[],i=e[aC]||0,l="id:"+t+b3,c=[][ah]((e[al]||{})[aq]||[],(e[al]||{})[cY]||[]),u=(await pt(game,"fight","receipts")||[])[bl](e=>String(e.text)[aH](l)),d=u&&!c[ad]("roll:"+u.text[ao](3))&&/ ~D(x?)(\d+):(\d+):(.+)$/.exec(u.note),p=d?{id:u.text,...d[1]&&{deathblow:!0},missed_by:+d[2],hit_for:+d[3],target:d[4],off:i<3?"Needs 3 Valor: you have "+i+bH:null}:null,m=Object[a6](Y)[c_](([o,l])=>({name:o,cost:l,does:s[o],off:l&&i<l?"Needs "+l+" Valor.":!l&&i>=(e.max_valor||10)?"Valor is full.":aP===o&&(e.hp||0)>=(e[cu]||0)?"Health is full.":aL===o&&a>=(e.max_stamina||0)?"Stamina is full.":bD!==o||n?am===o&&c[ad]("da:"+t)?"Desperate Action is already used this turn.":br===o&&c[ad]("ch:"+t)?"Charging is used this turn.":br!==o||r?am===o&&r?"Spend an action first.":null:"Charging takes your whole turn.":"Nothing to end.",says:br===o?"Charging: my whole turn gathers Valor.":bD===o?"Indomitable (3 Valor, paid): my Weakens end.":o+c2+l+" Valor, paid"+(aP===o||aL===o?", applied).":"): "+s[o]+bH)}))
for(const e of o){if(!J[e&&e.key]||m[bd](t=>t[af]===e[af]))continue
const t=G(e.key,e.rank)[c_](e=>e.stat[aD]("_attack"," Attack")+" +"+e.amount)[bY](bN)+" this scene"
m[ap]({name:e[af],cost:3,does:t,skill:e.key,rank:e.rank||1,off:c[ad]("od:"+e.key)?"Once per scene.":i<3?a5:null,says:e[af]+" (3 Valor, paid, applied): "+t+bH})}return{overdrives:m,nearMiss:p}}(game,ke,xe,$t,he(z[af])[bd](e=>"▼"===e.sign),De,I),Ia=Re[ac](je),$a=Fe[ac](e=>!e[bB]&&"character"===e[c4]?.fileTypeSlug&&je(e))[ao](0,8),ja=await _e("Character",Ia[ab]?$a[c_](e=>e[c4]):[]),Ra=$a[c_]((e,t)=>({p:e,f:ja[t]}))[ac](e=>e.f),Fa=Ra[ao](0,4),Pa=be(3,b$,cM)
if(Pa[ab]){const e=await Se(Pa),t=[{p:z,f:ke},...Ra],a=e=>(e.f.hp||0)/h(1,e.f[cu]||1)
Pa.forEach((n,r)=>{const s=e[r]||{},o=e=>!!Bt(s[cC],e),i=b$===n[cO],l=b(ke,n),c=i?h(1.5,(l?.[a2]||1)+.5):5.5,u=!i&&aV===s.free_barrier_shape,f=!!Bt(s[aI],"cleansing"),g=e=>f&&he(e.p[af])[bd](e=>"▼"===e.sign),y=t[ac](e=>(e.p===z?!o(cQ):!o(cR)&&(p(z,e.p)??0)<=c)&&(i?a(e)<1||g(e):!(he(e.p[af])[bd](e=>e.body[aH](cM))||u&&$[aB][bd](t=>t!==e.p&&d(t)&&m(t,e.p)))))[c5]((e,t)=>(a(e)>.4)-(a(t)>.4)||g(t)-g(e)||a(e)-a(t))[0],k="heals "+(n[b$]||0)
i&&xa(n,s,k,va(s,n)||Ut(n))||Aa[ap]({...re(n),pays:wa,effect:i?k+(y?": "+y.p[af]+bz+(y.f.hp||0)+"/"+(y.f[cu]||0):"")+(f&&I.cleanse||""):"a barrier around "+(y?y.p[af]:"someone")+(I[cM]||""),off:va(s,n)||(y?Ut(n):i?"Nobody hurt in reach.":I[cj]||"No target."),says:Sa(n[af],y?.p[af]),mk:{k:aG,t:n[af],...y&&y.p!==z&&{o:y.p[af]}}})})}for(const e of ve){const t=e&&e.key,a=H[t]
if(null==a)continue
if("counterattack"===t){const e=Gt[bl](e=>ak===e[bh]&&X(Je,e[af])&&(!e.off||/Counterattack|Your Attack/[cl](e.off)))
if(e){const t=ia?Tt(X(vt,e[af]),ia):"",a=+(/(\d+)% to hit/.exec(t)||[0,0])[1],n=xt[ab]&&e[aS][ab]?I.nearby||"A foe is beside you.":e[aS][ab]?/drops them/[cl](t)&&a>=50?(I.drop||"Strikes first (")+t[aU](aK)[ao](-2)[bY](bN)+").":I.counter||"Strike first.":"Strikes first when "+(ia?ia[af]:"a foe")+(I.counterFar||" attacks.")
Qt[ap]({name:"Prepare "+e[af],effect:n+(Bt(ve,"defensive-clash")?bz+(I.clash||"Cancels on hit."):"")+" Ready until it fires.",off:Zt,says:"I prepare "+e[af]+" as a Counterattack.",mk:{k:aG,s:"Counterattack",t:e[af]}})}continue}const n="called-shot"===t||aN===t?z:a?St[bl](e=>(null==e.d||e.d<=5.5)&&("flunky-domination"!==t||e.p.of&&!e.p[c4])):Fa[bl](e=>(e.f[aC]||0)<Ca),r=n&&"c"!==t[0]?n[af]||n.p[af]:null
Aa[ap]({name:e[af],pays:wa,effect:I[t],...bX===t&&{valor:3},..."inspire"===t&&n&&{minimum:(n.f[aC]||0)+1},off:Et||(/^(duel|conq)/[cl](t)&&me[bd](t=>t[aw]===e[af])?"Once a fight.":bX===t&&Ca<3?a5:n?null:"Nobody it can work on is near."),says:Sa(e[af],r),mk:{k:aG,s:e[af],...r&&{o:r}}})}const Ba=e=>Ia[c_](t=>({name:t[af],d:p(e,t)}))[c5](At)[ao](0,3)[c_](ee),Da=(e,t)=>{const a=/^(Attack|Protect) (.+)$/.exec(e)
return a?(ak===a[1]?X(Ia,a[2]):[z][ah](Fe)[bd](e=>e!==t&&d(e)&&je(e)&&e[af]===a[2]))?e:c7:e},Wa=Fa[c_](e=>({name:e.p[af],order:Da(st(e.f.crew_order,Xe),e.p),protect:[z[af]][ah](Fa[ac](t=>t!==e)[c_](e=>e.p[af]))[ao](0,2),attack:Ba(e.p)}));(Pe.has(dn)||(ke[cN]||[])[bd](e=>/^(berserk|rampag|out of control)/i[cl](e))||lt(ke)[bd](e=>dn===e.does))&&Pt(z[af]+" is berserk: Run Fight.")
const Ea=pe?Mt[ac](t=>!e(t.p))[c_](ee):[],Ua=pe?Ea[ab]?"Place "+Ea[ao](0,4)[bY](" and ")+" with update(); move nobody else. ":"Change no positions and no time. ":"",Va={crew:Wa,fight_id:Xe,me_ref:ye,view:bM,turn:z[af],round:j[av],end_turn_id:xe,attack_id:xe+b3+game.currentTurn,pips:ce,openings:It[ao](0,5),your_move:$e(ra,Xt)+(pe?.verify?" · Walls checked when you pick.":""),traits:{flaws:(ke.flaw_view||[])[c_](ee)[ac](Boolean)[ao](0,6)[bY](aK)||null,effects:fe(z[af])?.[ao](0,160)||null},options:Gt,defend:Qt,steps:ma,walk:ya,escape:ka,declared:C?.blow?.note||null,near:Ta,supports:Aa,overdrives:Oa,stamina_now:$t,valor_now:Ca,overdrive_spent:[],chosen:null,...Kt[ab]>1&&{final:{moves:Kt,pick:Kt[bl](e=>Ne[ad]("fa:"+e))||Kt[0]}},gm:(T[ab]?"Written: "+T[bY](bz)+bz:"")+(z[aA]&&!z[ay]?"No square grid: judge reach from the story, 1 space = 2 m. ":"")+Ua+"This is the reply's only card."}
if("Determination"===a){const e=Va[dg]
return e&&!e.off||Pt(e?.off||"No near miss. Nothing was spent."),ht(0,Va,!0)}if(a){const e=await wt(0,Va,a)
return Object.assign(e,await Wt({},{game}),{overdrive_spent:e[aO]}),{...e,gm:a+(I.overdrive||": already written. ")+(am===a?I.again||"Second turn.":"Their turn goes on.")}}return Va}async function Et({kind:e,name:t,picks:a,far:n,sequence:r,destination:s,spare:o,edge:l,fa:c},{game,result:u},d){const p=(e,t)=>{e&&Pt(t)},m=await te(game)
p(!m||u[cc]&&m[aT]!==u[cc],"Join the game to choose.")
const f=m[al]||{}
p(u[cd],aF)
const h=await vt(game,u,(d||u[cJ]||u.moved)&&m),g=h.id,y=u[b2]
if(p(u[cJ]&&(je(e)||!d&&aW!==e),Ae),d&&(u={...u,pick:{kind:e,name:t,slot:az,cost:0}}),d&&y?.moves[ad](c)&&(u={...u,final:{...y,pick:c}}),aC===e&&d){const e=X(Fe(u),t)
p(!e,t+aj)
const a=Pe(u,e)
return p(a,a),u[cI].slot="v:"+t,u[cI][bg]=K(t),u[cI][aC]=e.cost,aL===t&&(u[cI].maximum=m.max_stamina),Ee(game,u,t===Q?{near:u[dg].id}:{},t+(e.cost?" (3 Valor).":" (+2 Valor)."))}const k=Ne(u)
if(p(k&&(aW!==e||t!==k),aW===k?"Play and end turn.":"Use Play choices."),!d&&y?.moves[ad](c)&&(aW===e?u={...u,fa:c}:await oe(m,f,{card_marks:We(f[aq]||[],c)})),cv===e)return{...u,chosen:"Show my forms.",gm:"Run Transform with only "+u.turn+". Their new card opens after your reply."}
if("determination"===e){const e=u[dg]
return p(!e||e.id!==t,"No near miss is waiting on this card."),ht(0,u)}if(bc===e){const e=u[bc]||{}
return p(!e.foe,bF),p(e.off,e.off),Ee(game,u,{k:bc,foe:e.foe,bonus:e.bonus},"You try to escape the fight.")}if(aW===e){const e=bs===t
return p(e&&!u[cJ]&&!u[bk],ck),Ee(game,u,e?null:{k:aW,id:g},_e(u)[c_](e=>e.says)[ah](e?[]:["You end your turn."])[bY](bz))}if(a8===e){const e=u[a8]||{},a=at[t],r=/^[A-Z]+\d+$/[cl](t),s=e.max+(e.sw||0),o=r?s:w(+n||0)
p(!(a||r&&e[cF]),"Pick a square or a direction."),p(e.off,e.off),p(o<1||o>s,"Choose 1 to "+s+" spaces.")
const i=Re(e),l=r?"Move to "+t+bH:cz+o+" spaces "+a[3]+Ge(e.pays)+bH
if(e[cF]){const[n,s,c]=await Ye(game,u,h)
return Ue(game,u,r?Xe(c,n,s,o,t):Qe(c,n,s,a,o),i,l,null,e.max,c)}return d&&(u[cI].slot=i),Ee(game,u,{k:aw,p:i},l)}const v={attack:u[a0],defend:u[ci],move:u.steps,support:u.supports}[e],b=X(v,t)
p(!b,t+aj)
const _=De(u,b,e)
if(p(_,_),d&&(p(aw===e&&b.mk,"Use that move directly."),u[cI]={kind:e,name:t,slot:Me(u,b,e),...b[aC]&&{valor:b[aC]},...b[cV]&&{minimum:b[cV]},cost:b[aE]||0,exclusive:!!b.slow,reload:b[aM]||null}),aw===e){const e=Re(b)
if((u[a8]||{})[cF]&&b.aim){const[t,a,n]=await Ye(game,u,h)
return Ue(game,u,await Ze(n,t,a,b),e,b.says,b.mk,b[bW],n)}return Ee(game,u,b.mk?{...b.mk,p:e}:{k:aw,p:e,...b[aN]&&{cover:1},...b.w&&{w:b.w}},b.says)}if(b[aM]&&!d){const e=m[al]||{}
await oe(m,e,{card_marks:(e[aq]||[])[ah](dc+u[cE]+b3+i(b[aM]))})}return ag!==e?b.mk?Ee(game,u,b.mk,b.says):{...u,chosen:b.says}:Ee(game,u,...await yt({o:b,who:u.turn,square:u[a8]?.[ay],base:u[cX]||g+":card",kill:Nt(b),grid:Ot(u,b),picks:a,sequence:r,destination:s,spare:o,edge:l}))}export default defineScript({visibility:"player",waitsForPlayer:true,description:"Run once, after the story: the card ends the reply. Reopen a missing card on an open turn.",beforeNarrationTrigger:"The player asks for their fight turn card.",afterNarrationTrigger:"A Valor fight reply ends on the player's character's turn.",input:{scene:{type:"array",items:{type:"string"},optional:true,description:"Omit: the story is told in the reply."},recap:{type:"string",optional:true,description:"Omit: the story is told in the reply."},spend:{type:"string",optional:true,enum:["Unbreakable","Exceed Limitations","Burst of Speed","Sudden Action","Indomitable","Desperate Action","Charging","Acceleration","Analysis","Blazing Might","Burning Passion","Fighting Spirit","Hardened Defense","Hardened Resistance","Resolute Aura","Strength of Will","Determination"],description:"Only on the player's word. Sudden Action gives Support, not an attack."}},async run(e,t){const a=await Wt(e,t)
if(!a[cX])return a
const n=bE,r=await mt(t.game,n)
let s=0
for(const e of v({...a,gm:null}))s=31*s+e.charCodeAt(0)|0
if(!e.spend&&r?.[0]===s)return{duplicate:!0}
const o=(r?.[1]||0)+1
return await ft(t.game,n,[s,o]),{...a,issued:o}},card(e,t){if(!e[a0])return null
const a=X(e[a0],e[aw])
we=!!e[b2]
const n=(o="Round "+e[av]+aK+(6*e[av]-6)+"–"+6*e[av]+" s into the fight",i=e.turn+"'s turn",l=[ak,az,ai][ac](t=>e.pips[t])[bY](bN)||"nothing: end your turn",r=It({gap:"none",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/c9a75bc7-a5bd-44e3-ad21-7de74a7a1230",className:"self-center w-72 max-w-full min-h-24 pl-16 pr-4 pt-3 pb-5 break-words"},[Tt(o,"#5a3a1a","text-xs"),Tt(i,"#2b1a0e","text-lg font-serif font-bold italic"),Tt("Left: "+l,"#7a2e0e","text-xs font-bold")]),s=function(e,t){const a=!!e[cd],n=e.view
if(!a){if("orders"===n)return function(e){const t=[$t("Crew orders · free")]
for(const a of e.crew||[]){const e=(e,t,n,r)=>pe({label:n,variant:bv,icon:r,selected:a.order===n},{action:"order",params:{who:a[af],kind:e,on:t||""}})
t[ap]($t(a[af],a.order)),t[ap](ge([e(bW,"",c7,c8),e(c9,"","Hold",cj)][ah](a[bG][c_](t=>e(bG,t,"Protect "+t,"heart")),a[ag][c_](t=>e(ag,t,"Attack "+t,c$)))))}return t[ap](xt()),t}(e)
if(ag===n||c_===n)return function(e,t){const a=t&&Nt(t)?[qt("/dw","Deathblow","skull","At −10% Health, death has a 10% chance. A hit kills a flunky.")]:[]
if(!t||Ot(e,t)){const n=le(cm),r=ue(dp,0),[s,o,i,l=5,[c="px-0 ring-2 ring-amber-400",u="px-0 bg-emerald-400/15",d="text-xs text-center whitespace-pre-line"]=[]]=e.area||[],p=i?.[bd](e=>e[1]),m=!s&&[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890"][c_](e=>{const t=+(e<="9"),a="0"===e?r:t?ue(cm,""):ue(dp,1),s=ce({$or:[a.$cond,{$state:dq,gte:8}]})
return pe({label:e,variant:au,className:db,disabled:s},de(cS,[{$concat:[n,e]},t,{$math:"add",a:le(dq),b:1},""]))})
return[$t((t?.[af]||az)+(s?" · ↑ North":""),o),s&&me(l,s[c_](([e,t,a,r,s])=>a?{type:"Button",props:{label:e,variant:bJ,selected:ue(cm,e),className:{$cond:{...n,eq:e},$then:c,$else:u}},on:{press:de(cS,[e,1,e[ab],a])}}:Tt(e+(t?"\n"+t:""),r||"#999999",d+(s||"")))),p&&me(5,i[c_](([a,n])=>pe({label:a,disabled:!n,className:db},_t(e.view,t?.[af],n)))),m&&ge([me(5,m[ao](0,25)),me(2,[m[25],pe({label:"Clear square",variant:bJ,className:db},de(cS,Ct))]),me(5,m[ao](26))]),t&&pe({label:m?"Back to map":"Other squares",variant:bJ},_t(m?ag:"keys",t[af])),$t({$cond:{...n,eq:""},$then:m?"Enter a square":s[bd](e=>e[2])?"Choose a green square":"No landings here."+(p?" Pan with arrows.":"")+(t?" Try Other squares.":""),$else:{$concat:[n,le("/rush/3")]}}),...a,pe({label:t?"Rush":cT,variant:bK,disabled:r},ve(t?{kind:ag,name:t[af],destination:n,edge:[0,0,le("/dw")]}:{kind:a8,name:n},!0)),xt()][ac](Boolean)}const n=[["Effect",t.effect],["Reach",t[bI]]]
t[aY]&&n[cp](["Damage",t[aY]]),t.max>1&&n[ap](["Choose up to",""+t.max]),t.sweep&&n[ap](["In the sweep",t.sweep_stats[bY](c1)||"nobody"])
const r=At(t)
r||n[ap](["In reach","nobody now"])
const s=[$t(t[af]),ye([az,"Details"],n)]
if(t[cP])for(let e=0;e<=t[cP];e++)s[ap](fe(e?(t.rush?"Crossed foe "+(e+1):"Leap "+e)+" (optional)":"First target","/seq/"+e,t[aS][ac](t=>e||!t[dk])[c_](ee)))
return t[aS][ab]&&(!t[cP]||!t.rush&&t.max>1)&&s[ap](ge(t[aS][c_]((e,a)=>{if(e[dk])return null
const n="/tg/"+a,r=ue(n,1),s=(e.hits||[])[ac](t=>t!==e[af])
return pe({label:e[af],variant:bv,icon:c$,selected:r,description:e.stats+(s[ab]?" · also hits "+s[bY](bN):"")},t.max>1?Mt(n):de("/tg",t[aS][c_]((e,t)=>+(t===a))))}))),t.no?.[ab]&&s[ap](ye(["Target","Unavailable"],t.no)),t[dd]?.[ab]&&s[ap](fe("Spare from the area","/spare",t[dd],{multiple:!0})),t.reck&&s[ap]($t("Reckless Attack","Add to the attack roll. Lose as much on Defense rolls until your next turn."),he("Bonus","/rk",0,t.reck)),t.emp&&s[ap](qt("/em","Empower: +"+t.emp+" damage","flame","Takes your whole turn: Attack, Move and Support.")),s[ap](...a),(e.mate||t.mates)&&s[ap](pe({label:e.mate?"Target a foe":"Target an ally",variant:au},_t(bS,t[af]))),s[ap](ge([pe({label:"Choose "+t[af],variant:bK,icon:"sword",disabled:!r,reason:bU},ve({kind:ag,name:t[af],picks:le("/tg"),...t[cP]&&{sequence:le("/seq")},...t[dd]&&{spare:le("/spare")},...(t.reck||t.emp||Nt(t))&&{edge:[le("/rk"),le("/em"),le("/dw")]}},!0))]),xt()),s}(e,t)}const r=[],s=_e(e),o=(e.walked||[])[ah](s),i=new Set,l=(e,t)=>{const{kind:a,name:n,move:r}=t.params,s=[]
return o.forEach((e,t)=>{e[bh]===(a||ag)&&e[af]===(n||r)&&(s[ap]("#"+(t+1)),i.add(e))}),s[ab]&&(e.selected=!0,e[cU]=(e[cU]||"")+" ring-1 ring-amber-400",e.meta=s[ah](e.meta)[ac](Boolean)[bY](aK)),pe(e,t)},c=e[cJ]&&Ae,u=c&&[null,Ce][ad](e[a8].off)&&Oe(Te(e)),d=u?"Play choices, then move.":c,p=(t,n,r)=>t[c_](t=>{const s=t[af],o=aw===n&&d,i=o||De(e,t,n),c=o?Ie(u):t.pays,p=n||Ot(e,t)?null:At(t)
return[!a&&!i&&0!==p,l({label:s,variant:bv,icon:r||(bw===t[bh]?"star":"sword"),description:n?t.effect+(c?" · uses your "+c:""):(bw===t[bh]?"Ultimate · once a fight":t[bh])+aK+t[bb]+(null==p?"":aK+t[bI]+aK+p+" in reach"),meta:!n||t[aE]?t[aE]+" St":void 0,disabled:a||!!i,turn:aw===n&&t.mk?t.says:void 0},n?ve({kind:n,name:s},!t.mk||aw!==n):St(ag,s)),!o&&i]}),m=([,e,t])=>t?[e,Tt(t,"#fda4af","text-sm break-words pb-1")]:[e],f=(e,t,a,n=0,s)=>{const o=t[c5]((e,t)=>t[0]-e[0])[cq](m)
return r[ap](ke(e+aK+(s||t[ac](e=>e[0])[ab]+n+" ready"),o,"rounded-md "+a)),o}
o[ab]&&r[ap](ye(["#","Action"],o[c_]((e,t)=>[""+(t+1),e.says+(e.a?.l?" Leaps: "+e.a.l[bY](bN):"")+(e.a?.s0?" Spare: "+e.a.s0[bY](bN):"")]),"Chosen · Play order")),r[ap]({type:"Facts",props:{items:[{label:"Stamina",value:""+Se(e)},{label:"Valor",value:e[a9]+(xe(e)?" → "+(e[a9]-xe(e)):"")}]}}),e.declared&&r[ap]($t("Your declared attack",e.declared))
const h=e[bc]
h?.foe&&r[ap](pe({label:"Escape the fight",variant:"danger",icon:bR,disabled:a||!!c||!!h.off,reason:c||h.off||void 0,description:c||h.off?void 0:"Dexterity"+(h.bonus?" +2":"")+" vs "+h.foe+". Uses your whole turn.",turn:"I try to escape the fight."},{action:"act",params:{kind:bc,name:bc},confirm:{title:"Run from this fight?",message:"Win: everyone escapes for 1 Valor, no rewards. Lose: your turn ends."}}))
const g=[]
for(const t of Fe(e)){const n=t[af],s=a?b_:Pe(e,t),o=l({label:n,variant:bv,icon:"zap",description:t.does,meta:t.cost?"3 Valor":"+2 Valor",disabled:!!s},ve({kind:aC,name:n},!0)),i=[!s,o,s]
s&&!o.props.selected||aP!==n&&n!==Q?g[ap](i):r[ap](...m(i))}const{effects:y,flaws:k}=e.traits||{},w=y&&"—"!==y;(k||w)&&r[ap](ke("Effects and Flaws",[$t(w?y:k,w&&k)])),e.openings?.[ab]&&r[ap]($t("Openings",e.openings[ao](0,3)[bY](bz))),r[ap](It({},r.splice(1)))
const v=e[a8],b=a?b_:d||v.off||v[cF]&&!v.sqs?.[ab]&&cn,_=!!b,S=f(az,p(e.steps,aw,bR),"bg-emerald-400/10",+!_,!a&&u&&"after Play choices")
v[cF]&&S[cp](pe({label:"Choose on map",icon:c_,disabled:_},St(c_))),S[cp]($t(u?e.your_move[aD](/^.*?\)/,$e(ie(v.full,v.pr&&!X(_e(e),b5)),u)):e.your_move))
{if(_)S[ap]($t(b))
else{const e=v.pays?"It costs your "+(/Support/[cl](v.pays)?"Support action and goes half as far":v.pays)+". ":""
S[ap]($t(e?"Move again?":"Pick a direction",e+"Up to "+v.max+ar+(v.leave?", 1 reserved to leave "+v.leave:"")+bH+(v.sw?" Swift Step +"+v.sw+bN+(v.fr?bW:"1 Stamina a space")+bH:"")))}S[ap](he("How far (spaces)",_?"/result/walk/max":"/far",v.max?1:0,v.max+(v.sw||0)))
const e=v.dirs||{},t=t=>l({label:at[t][2]+bz+t,variant:au,className:"flex-wrap px-1",disabled:_||bu==typeof e[t]},ve({kind:a8,name:t,far:le("/far")},!0))
S[ap](me(3,["NW","N","NE","W",null,"E","SW","S","SE"][c_](e=>e?t(e):Tt("You",dl,"self-center text-center font-bold")))),v.dirs&&S[ap](ke("Routes and obstacles",[ye(["Route"],Object[a6](e)[c_](([e,t])=>[e+aK+(bu==typeof t?cZ+t+bH:bq+t[0])]))])),v[cF]&&S[ap](fe("Or move to a square","/to",v.sqs?.[ab]?v.sqs:[cn],{disabled:_},e=>({label:e[aD](/\(.+ cost double\)/s,"(double)"),value:e[aU](",")[0]})),ge([pe({label:cT,variant:bK,icon:bR,disabled:_||ue("/to","")},ve({kind:a8,name:le("/to")},!0))]))}o.forEach((e,t)=>{je(e[bh])&&!i.has(e)&&S[ap]($t("#"+(t+1)+bz+e.says))})
const x=e=>cy===e[bh]||e[cb],M=f(ai,p(e.supports,cb,cj)[ah](p(e[a0][ac](x))),"bg-blue-500/10")
M[ab]||M[ap]($t("No Support moves."))
const q=f(ak,p(e[a0][ac](e=>!x(e)))[ah](p(e[ci],ci,cj)),"bg-rose-500/10")
e[b2]&&q[ap](fe("Final Attack: your move if a foe drops you","/fa",e[b2].moves)),f("Valor · Free Actions",g,"bg-amber-300/10"),e.crew?.[ab]&&r[ap](pe({label:"Crew orders",meta:""+e.crew[ab],variant:au,icon:"users",disabled:a},_t("orders"))),r[ap](pe({label:"Change form",variant:au,icon:c8,disabled:a||!!c,reason:c||void 0,turn:"Show my forms (run Transform with only my character)."},ve({kind:cv,name:cv})))
const N=s[c_](e=>e.says)[bY](bz),A=Ne(e),C=!(!s[ab]&&!e[bk])&&aW!==A,O=le("/say"),T=(e,t,n,r,s)=>pe({label:e,variant:r?bK:au,disabled:a||(bs===t?!C:bs===A),reason:s||void 0,turn:n&&{$concat:[n,{$cond:{...O,eq:""},$then:"",$else:{$concat:["\nI say “",O,"”"]}}]}},ve({kind:aW,name:t}))
return r[ap](ge([pe({label:"Clear choices",variant:bJ,disabled:a||!e[bk]&&!s[ab]},_t(bi)),!a&&{type:"TextInput",props:{label:"Say (optional)",icon:"message",value:O,multiline:!0,rows:2}},T("Play choices",bs,N,C,aW===A&&"End turn required."),T(o[ab]?"Play and end turn":"End my turn",aW,N?N+" End my turn.":"I end my turn.",!C,bs===A&&"Play choices only.")])),a&&r[ap]($t("Chosen",e[cd])),r}(e,a),It({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[r][ah](s)))
var r,s,o,i,l
const c=t?.scene?.[c_](e=>e[aD](/^\s*[-•]\s+/,""))[bY](bz).trim(),u=(c||t?.recap)?.[aD](/<\/?[a-zA-Z][^<>]*>|[*_\x60{}[\]\u202a-\u202e\u2066-\u2069]/g,"")[aD](/\s+/g,bz).trim()
if(u&&bM===e.view){const e=[...u][ao](0,c?950:550)[bY]("")
n.children[cp](Tt(e===u?e:e.match(/^.*[.!?。！？]["”’']?(?= |$)/u)?.[0]||e,dm,"text-sm min-w-0 break-words"))}return{root:n,state:{say:"",to:"",...(e.area||Ot(e,a))&&{rush:Ct},...a&&Nt(a)&&{dw:0},...e[b2]&&{fa:e[b2][cI]},far:h(1,e[a8]?.max||1),tg:(a?.[aS]||[])[c_](()=>0),seq:Array((a?.[cP]||0)+1).fill(""),spare:[]}}},actions:{act:{input:{kind:{type:"string",enum:["attack","defend","move","walk","escape","determination","support","forms","end"]},far:{type:"number",optional:true},name:{type:"string"},picks:{type:"array",optional:true},sequence:{type:"array",items:{type:"string"},optional:true},destination:{type:"string",optional:true},spare:{type:"array",items:{type:"string"},optional:true},edge:{type:"array",optional:true},fa:{type:"string",optional:true}},startsTurn:true,run:(e,t)=>Et(e,t)},pick:{input:{kind:{type:"string",enum:["attack","defend","support","walk","move","valor"]},far:{type:"number",optional:true},name:{type:"string"},picks:{type:"array",optional:true},sequence:{type:"array",items:{type:"string"},optional:true},destination:{type:"string",optional:true},spare:{type:"array",items:{type:"string"},optional:true},edge:{type:"array",optional:true},fa:{type:"string",optional:true}},run:(e,t)=>Et(e,t,!0)},order:{input:{who:{type:"string"},kind:{type:"string",enum:["free","attack","protect","hold"]},on:{type:"string",optional:true}},async run({who:e,kind:t,on:a},{game,result:n}){const r=await te(game)
r||Pt("Join the game to give orders."),n[cc]&&r[aT]!==n[cc]&&Pt("Only "+n.turn+" gives orders on this card."),n[cd]&&Pt(aF)
const{scene:s,order:o}=await vt(game,n),l=(n.crew||[])[bl](t=>i(t[af])===i(e))
l||Pt(e+aj),ag!==t||l[ag][ad](a)||Pt(a+" is not a foe on this card."),bG!==t||l[bG][ad](a)||Pt(a+aj)
const c=e=>o[a6]?.[bd](t=>i(t[af])===i(e))&&s[aB][bl](t=>!t.out&&i(t[af])===i(e)),d=c(l[af]),p=c(n.turn),m=a&&c(a),f=(e,t="an ally")=>Pt(e+" is no longer "+t+" in this fight.")
d&&!d[bB]&&p&&u(d)===u(p)||f(l[af]),ag!==t||m&&u(m)!==u(p)&&ax!==u(m)||f(a,"a foe"),bG!==t||m&&u(m)===u(p)||f(a)
const h=d[c4]?await ae(game,d[c4]):null
h||Pt(l[af]+" has no sheet to take the order.")
const g=bW===t?"":c9===t?c9:t+b3+a
return await h.update({crew_order:g?n[cE]+dh+g+(ag===t&&Bt(r[a_],"captains-orders")?"|co":""):""}),{...n,crew:n.crew[c_](e=>e===l?{...e,order:st(g?n[cE]+dh+g:"",n[cE])}:e)}}},view:{input:{which:{type:"string",enum:["main","orders","attack","clear","map","keys","ally"]},move:{type:"string",optional:true},center:{type:"string",optional:true}},async run({which:t,move:a,center:n},{game,result:r}){if(r[cd]&&Pt(an),bM!==t&&bi!==t||(r=Be(r)),bi===t){const e=await te(game)
return e&&r[cc]&&e[aT]===r[cc]||Pt("Only the acting player can clear choices."),await vt(game,r,e),r[bk]?Ue(game,r):(r[cJ]||Pt(ck),{...r,plan:null,view:bM})}if(bS===t)return r.mate?Be(r):{...r,mate:r[a0],options:(await Wt({},{game},r[bk]?.match(/:(\w+):(\w+)(?:.*cost":(\d+))?/)?.[ao](1)||0,0,1))[a0]}
if("keys"===t)return r.area&&a===r[aw]&&ag===r.view||Pt(an),{...r,area:null}
const s=ag===t&&X(r[a0],a),o=c_===t,i=r[a8]
let l
if(ag!==t||s&&!De(r,s)||Pt("Choose an available Technique."),!o||!r[cJ]&&i[cF]&&!i.off&&i.sqs?.[ab]||Pt("Choose an available Move."),o||Ot(r,s)){!n||t===r.view&&a===r[aw]&&r.area?.[2]?.[bd](e=>e[1]===n)||Pt(an)
const s=await vt(game,r,await te(game))
let c=o&&i.sqs
if(100===c?.[ab]){const[t,a,o]=await Ye(game,r,s)
c=tt(o,t,a,i.max,i.sw,i.fr,e({square:n||i[ay]}))}l=await yt({who:r.turn,square:i[ay],moves:c,center:n,max:i.max+(i.sw||0)})}return{...r,view:t,move:s?.[af],area:l}}},overdrive:{input:{name:{type:"string"}},startsTurn:true,run:async({name:e},{game,result:t})=>((t[cJ]||t[cd])&&Pt(Ae),await vt(game,t),wt(0,t,e,!0))}}})

