// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-717bcff909bb","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="name",ac="fileTypeSlug",ad="filter",af="includes",ag="startsWith",ah="referenceId",ai="character",aj="conquerors-pressure",ak="slice",al="replace",am=". Nothing was used.",an="people",ao="toLowerCase",ap="flunky",aq="$referenceId",ar="push",au=", ",av="active_attributes",aw="concat",ax="intuition",ay="npc_type",az="ammunition-limit",aA="$fileTypeSlug",aB="stamina",aC="damage_type",aD="dead",aE="place",aF="number",aG="cooldown-limit",aH="fight",aI="join",aJ="conditions",aK="isPlayer",aL="details",aM="file",aN="lightning",aO="down (a flunky goes down in one hit)",aP="No Character or Monster file called ",aQ="find",aR="variant_modifiers",aS=" Run Fight again with boost user: ",aT="marks",aU="stringify",aV="fields",aW="effect",aX="label",aY="flaw_files",aZ="Run Fight again.",a$=".",a_="update",a0="damage_profile",a1="attack_profile",a2="split",a3="escaped",a4="text-2xl font-serif font-bold",a5="neutral",a6="movement-limit",a7="Support",a8="<one of these>",a9="down",ba="resolve",bb=": ",bc="Scene end held",bd="distances",bf="some",bg="defense_roll_bonus",bh="dexterity",bi="findIndex",bj="max_hp",bk=" ",bl="resistance",bm="enemy",bn="healing",bo="set-up-limit",bp="chain-attack",bq="blast-radius",br="$name",bs="line-attack",bt="electrified",bu="barrier",bv="skill_files",bw="fromEntries",bx="text-sm",bz="base",bA="self-limit",bB="ally-limit",bC="font-serif font-bold",bD="Lessons from defeat",bE=" | ",bF="entries",bG="reload",bH="Attack",bI="string",bJ="has seen is full: ",bK="npc",bL="Scene end",bM="technique_view",bN="Nothing was used. ",bO="test",bP="ally",bQ="Fighters",bR="; ",bS="none",bT=" on ",bU="boost",bV="grant-flaw-limit",bW="body",bX=" → ",bY="broken",bZ="Effects",b$="Ultimates used",b_="tornado",b0=" (",b1="#fcd34d",b2="#3a2414",b3="round",b4=", technique: ",b5="defense",b6="Promoted",b7="immune to all",b8="; real name: ",b9="enemies",ca="counterattack",cb=" spaces from ",cc="target",cd="reload-limit",cf="trackers",cg=". Fighters: ",ch=" -> ",ci="Field Effect",cj="ablaze",ck="person",cl="weaken",cm="rangedReduction",cn=" · ",co=" challenges ",cp=" uses ",cq="count",cr="modifiers",cs="devil-fruit",ct="rush-attack",cu="penalty",cv="health_increment",cw="spaces",cx=", target: ",cy=" has ",cz="(^|[^a-z])",cA="([^a-z]|$)",cB="Meter",cC="facts",cD="Scene cast",cE="▲ Duel: ",cF="intimidate",cG="free_barrier_shape",cH="exec",cI="square",cJ="attribute",cK="indexOf",cL="immune to",cM="settled",cN="Defeated ",cO="Character",cP="hidden",cQ="win",cR="run_again",cS="tell_them",cT="core",cU=" reaches ",cV="immune",cW="technique_reach",cX="value",cY="Fight ID",cZ="trait_free_mods",c$="aura",c_=")",c0=" vs ",c1=" is ",c2="heard of",c3="captured",c4=", form: ",c5="records",c6="text",c7="valor",c8="soldier",c9="total",da=" damage",db="#9aa0ad",dc="Watched",dd="Reserves",df="bonus",dg="provoke",dh="size-up"
const e={character:"Character",monster:"Monster"},t=e=>{const t=/^([A-Z]+)(\d+)/[cH](e&&e[cI]||"")
return t?[t[1][a2]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let n=0
const a=e=>/^f/i[bO](e)?6.56:/^km/i[bO](e)?.002:2
async function i(game){const e=JSON.parse(JSON[aU](await game.currentState.get())),t=e.map&&e.map.grid&&e.map.grid[cI]
return n=t&&t[cX]?a(t.unit):0,e}function s(e,a,i){if(n)return e/n
const s=t(a),r=t(i),o=s&&r?Math.hypot(s[0]-r[0],s[1]-r[1]):0,l=o>=2?e/o:1.5
return l>=3.3?e/6.56:l<.2?500*e:e/2}const r={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},o=e=>String(e??"")[ao](),l=e=>String(e||"")[a2]("-").map(e=>e[ak](0,1).toUpperCase()+e[ak](1))[aI](bk),c=e=>e?e[aK]?bP:e.side||a5:a5,u=e=>Boolean(e)&&!e.out
function f(e,t){if(!e||!t||e===t||!e[bd])return null
let n=e[bd][t[ab]]
if(aF!=typeof n){const a=Object.keys(e[bd])[aQ](e=>o(e)===o(t[ab]))
n=a?e[bd][a]:null}return aF==typeof n?s(n,e,t):null}const m=(e,t)=>{const n=f(e,t)
return null!=n&&n<=1.5},h=(e,t)=>a5===c(t)?[]:e[an][ad](e=>e!==t&&u(e)&&a5!==c(e)&&c(e)!==c(t))
function d(e,n,a,i,s,r,o){const l=t(e),c=t(n),u=t(a)
if(l&&c&&u&&i){const e=[c[0]-l[0],c[1]-l[1]],t=[u[0]-l[0],u[1]-l[1]],n=Math.hypot(e[0],e[1])
if(n)return[(t[0]*e[0]+t[1]*e[1])/n/n*i,Math.abs(t[0]*e[1]-t[1]*e[0])/n*(o||i/n)]}if(!i||null==s||null==r)return null
const f=(s*s+i*i-r*r)/(2*i)
return[f,Math.sqrt(Math.max(0,s*s-f*f))]}function p(e){return e&&"—"!==String(e).trim()?String(e)[a2](bE).map(e=>e.trim())[ad](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",n=(t?e[ak](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[bO](n),body:o(n[al](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}const g=e=>{throw new Error(e)},y=(e,t)=>{const n=e?.[aV][aQ](e=>c5===e.kind&&bQ===e[aX])
return n?.[bF]?.[aQ](e=>o(e.ref?.[ab])===o(t))||null},w=e=>{const t=e&&e[aV][aQ](e=>c6===e.kind&&bZ===e[aX])
return t?t[c6]:""}
function b(e,t){const n=o(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cH](n)
return t?Number(t[1]):0},i=Number((/(\d+)/[cH](o(t))||[0,0])[1])
if(n[ag]("line")){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[ag]("centred"))return{spaces:a(/up to (\d+)/)+i,ranged:!0,area:!0}
if(n[ag]("adjacent"))return{spaces:1+i,ranged:!1,area:i>0||n[af]("area")}
if(n[ag]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const s=a(/^(\d+)\s*spaces?/)
return s?{spaces:s,ranged:s>1,area:!1}:{spaces:1,ranged:!1,area:!1}}function k(e){for(const n of e[an])for(const a of e[an]){const e=n!==a&&n[bd]?n[bd][a[ab]]:null,i=t(n),r=t(a),o=i&&r?Math.hypot(i[0]-r[0],i[1]-r[1]):0
if(aF==typeof e&&o>=2)return s(e,n,a)/o}return null}const v="Moves used"
async function _(game,e){const t=(e=>e?.[aQ](e=>cY===e[aX])?.[c6]||"legacy")(e),n=(await O(game))?.[aH]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}async function S(game,e){const t=B(e)?.[aV]||[],n=e=>t[aQ](t=>t[aX]===e)?.items||[],a=n(v)
return n(b$)[aw](a[aa]>=16?(await _(game,t)).rows:[],a).flatMap(({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cH](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}function x(e,n){const a=B(e)?.[aV][aQ](e=>"Last player end"===e[aX]),[,i,s]=String(a?.[c6]||"")[a2]("|"),r=t({square:s}),o=t(n),l=k(e)
return n&&i===n[ab]&&r&&o&&l?Math.hypot(r[0]-o[0],r[1]-o[1])*l:null}const M=(e,t)=>{const n=t=>((e||[])[aQ](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[bj]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[cv]||0)},N=(e,t)=>{const n=e.forms?.[aQ](e=>e?.key&&bz!==e.key&&e[ab]&&o(t)[af](o(e[ab])))
return n&&n.key!==(e.active_form||bz)&&n[ab]}
function j(game,e,t,n,a){return async function(game,e,t){const n=e[aQ](e=>e[aX]===v)||e[aQ](e=>b$===e[aX]),a=(n?.items||[])[aw](t)
if(a[aa]>16){const{id:t,rows:n}=await _(game,e),i=a.splice(0,a[aa]-16)
await W(game,aH,"moves",{id:t,rows:n[aw](i)})}const i={kind:"list",label:v,hidden:!0,items:a}
return n?e.map(e=>e===n?i:e):[...e,i]}(game,e[aV],{text:"R"+t+bk+n+" → support: "+a,state:"done"})}function T(e,t,n){return t&&e.ref&&o(e.ref[ab])===o(n)?{...e,fields:e[aV].map(e=>cq===e.kind&&e[aX]===t?{...e,value:Math.max(0,(e[cX]||0)-1)}:e)}:e}async function F(game,e,t,n,a,i,s,r){const l=s?.limits||[],c=e=>l[aQ](t=>t.key===e)?.rank||0,u=await game.currentState.turnOrder(),f=u?.[b3]||1,m=B(e),h=Z(m),d=(await S(game,e))[ad](e=>o(e.by)===o(n)),b=Math.max(-1,...d[ad](e=>e.move===i[ab]&&bG!==e.at).map(e=>e[b3])),k=function(e,t,n){const a=t=>(e||[])[aQ](e=>e.key===t),i=e=>(a(e)||{}).rank||0,s=t.hp||0,r=t[bj]||0,l=i("valor-limit")||i("ultimate-valor-limit")
if(l&&l>(t[c7]||0))return"Needs Valor "+l+" (has "+(t[c7]||0)+")."
if(i("vitality-limit")&&s<=(t.critical_health_threshold??Math[b3](.4*r)))return"Cannot be used at Critical Health."
if(i("injury-limit")&&s>r-(t[cv]||Math[b3](r/5)))return"Only after losing a fifth of their Health."
if(M(e,t)&&s<=M(e,t))return"Costs "+M(e,t)+" Health (has "+s+")."
const c=a("form-limit"),u=o(t.active_form||bz)
if(c&&(c[cc]?o(c[cc])!==u:bz===u))return"Only in "+(c[cc]||"a transformed")+" form."
if(!n)return null
const f=(n.mine||[])[ad](e=>o(e.move)===o(n[ab])&&"charge"!==e.at),m=new Set(f[ad](e=>bG!==e.at).map(e=>e[b3])).size,h=f[ad](e=>bG===e.at)[aa]+(t.scene_state?.card_marks||[])[ad](e=>e==="reload:"+n.fid+":"+o(n[ab]))[aa]
if(i(az)&&m>=4-i(az))return"Out of ammunition: "+(4-i(az))+" uses a fight."
if(i(cd)&&m>h)return"Reload it first: a Support action."
if(i(bo)&&(n[b3]||1)<=i(bo))return"Usable from round "+(i(bo)+1)+a$
const d=a("sequence-limit"),p=(n.mine||[])[ad](e=>bG!==e.at&&"charge"!==e.at).map(e=>o(e.move))
return d&&d[cc]&&Math.max(-1,...p.map((e,t)=>e.endsWith(o(d[cc]))?t:-1))<=p.lastIndexOf(o(n[ab]))?"Use "+d[cc]+" first (Combo).":!i("airborne-limit")&&!i("drop-limit")||n.flying?i("immobile-limit")&&n.moved>.5?"Not after moving this turn (Immobile).":i(a6)&&null!=n.moved&&n.moved+.5<i(a6)?"Move "+i(a6)+" spaces first (Run-up).":null:"Only while Flying."}(l,t,{name:i[ab],round:f,fid:h,mine:d,moved:a?x(e,a):null,flying:p(w(y(m,n)))[bf](e=>e[bW][ag]("flying"))})||(c(aG)&&b>=0&&f>b&&f-b<=c(aG)?"on Cooldown until round "+(b+c(aG)+1)+a$:!1===r&&c(bA)?"it works on "+n+" alone (Self Only).":!0===r&&c(bB)?"it never works on "+n+" (Allies Only).":null)
return k&&g(n+" cannot use "+i[ab]+" now: "+k+" Nothing was used."),{lim:l,r:c,round:f,brief:c("temporary-limit")?2:3}}const q=(e,t)=>aS+e+b4+t
function $(e,t,n,a,i,s,r,l,m,h){const p=[...m?.[cr]||[],...m?.[aR]||[]],y=e=>{const t=p[aQ](t=>t.key===e)
return t?.rank||+!(!t&&!l[cZ]?.[af](e))},w=(m?.limits||[])[aw](m?.variant_limits||[]),k=e=>w[bf](t=>t.key===e),v=y("multiple-targets"),_=h?.shape?.[cq]??1+v+(v&&"agility"===o(l[cJ])?1:0)
s||1!==_||!y(bp)||y(bs)||(s=i,i=null)
const S=[a,...i||[]];(S[aa]>_||new Set(S[aw](s||[]).map(o)).size!==S[aa]+(s?.[aa]||0))&&g(l[ab]+" takes up to "+_+" distinct targets before Chain."),s?.[aa]>y(bp)&&g(l[ab]+" only allows "+y(bp)+" Chain leaps.")
const x=h?.shape?.radius||y(bq),M=h?.shape?.line||y(bs),N=h?.[cw]??b(h?.reach,"")?.[cw]??1,j=Math.max(1.5,N-(M?0:x)+.5),T=e=>o(e)===o(n)?!k(bB):!k(bA),F=S[aa]>1||x||M,q=S.map(n=>{T(n)||g(l[ab]+" cannot affect "+n+" within its Limits.")
const a=e[an][aQ](e=>o(e[ab])===o(n))
return!a&&F&&g(n+" is not in this fight."),a&&t&&(f(t,a)??0)>j&&g(n+" is out of reach of "+l[ab]+". Move closer first."),a||{name:n}}),$=new Map(q.map(e=>[o(e[ab]),e]))
let C=q[0]
for(const t of s||[]){const n=e[an][aQ](e=>o(e[ab])===o(t));(!n||!T(t)||(f(C,n)??0)>j)&&g(l[ab]+" cannot leap to "+t+". Choose a target in reach of "+C[ab]+a$),$.set(o(n[ab]),n),C=n}if(x||M)for(const n of e[an])u(n)&&a5!==c(n)&&T(n[ab])&&q[bf](a=>{const i=f(a,n)
if(!M&&x&&null!=i&&i<=x+.5)return!0
if(!M||null==i||!t)return!1
const s=f(t,a),r=s&&d(t,a,n,s,f(t,n),i,ce(e))
if(!r)return!1
const o="away"===h?.shape?.from?Math.max(0,s-M):0,l="away"===h?.shape?.from?s+.5:j
return r[0]>=o&&r[0]<=l&&r[1]<=x+.5+1e-6})&&$.set(o(n[ab]),n)
const I=new Set((y("smart-area-of-effect")&&r||[]).map(o)),O=[...$.values()][ad](e=>!I.has(o(e[ab])))
return O[aa]||g("Everyone in the area was spared. Nothing was used."),O}const C={intimidate:[["aura","resolve"],["aura","resolve"]],provoke:[["resolve"],["resolve"]],"size-up":[["intuition"],["intuition","resolve"]],"flunky-domination":[["aura","intuition","resolve"],["aura","intuition","resolve"]],inspire:null,duel:null,counterattack:null,"conquerors-pressure":[["aura"],["resolve"]],"called-shot":null,cover:null},I="Script Memory",O=async(game,e)=>await game.files(I).get(I)||(e?await game.files(I).create({name:I,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),R=async(game,e,t)=>{const n=await O(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[aU](a))}
async function W(game,e,t,n){const a=await O(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[a_]({[e]:i})}const P=(game,e)=>R(game,aT,e),A="Valor combat",B=e=>(e&&e[cf]||[])[aQ](e=>e[ab]===A)
function z(e,t){const n=t?.[aL],a=n?.leader,i={}
if(a>0&&ap===e?.[ay]){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:c8,max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[aM]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[a2](au))if(t){const[e,n]=t[a2](bk)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bv]=t("Fight skills",e[bv]),i[aY]=t("Fight flaws",e[aY]),i[b5]=n["Fight Defense"]??e[b5],i[bl]=n["Fight Resistance"]??e[bl],i.move=n["Fight Move"]??e.move,i[bg]=(e[bg]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(i)[aa]?Object.create(e,Object[bw](Object[bF](i).map(([e,t])=>[e,{value:t}]))):e}const D=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/
function E(e,t,n){const a=y(e,t),i=e=>a?.[aV][aQ](t=>cq===t.kind&&t[aX]===e)?.[cX],s=!n&&i(a7)?a7:i(bH)?bH:null
return a&&!s&&g(t+" has no "+(n?"":"Support or ")+"Attack action left this turn. Nothing was used. Try again on their next turn."),s}const L=(e,t)=>e[aV].map(e=>c5!==e.kind||bQ!==e[aX]?e:{...e,entries:(e[bF]||[]).map(t)}),H=(e,t)=>({...e,fields:e[aV].map(e=>c6!==e.kind||bZ!==e[aX]?e:{...e,text:t(p(e[c6]))})}),V=(e,t,n,a,i,s)=>{return y(e,t)||g((r=t,o=n,l=a[ab],c=i,u=s(i,t),r+" has no Fighters row."+q(o,l)+cx+(u||a8)+cg+c[aI](au)+a$))
var r,o,l,c,u},U=(e,t,n)=>g(e[br]+cy+(e[aB]||0)+" Stamina; "+t[ab]+" costs "+t[aB]+am+(n||" Use the Support action another way.")),J=async(game,e,t,n,a,s)=>(n&&s[aB]&&await t[a_]({stamina:(t[aB]||0)-s[aB]}),async function(game,e,t,n,a,s){const r=M(e.lim,t),o=e.r("valor-consumption-limit"),l={},c=[]
r&&c[ar]("Pays Health: "+a+" pays "+r+(n?", already written.":": lower it on their row.")),r&&n&&(l.hp=(t.hp||0)-r),o&&(l[c7]=Math.max(-10,(t[c7]||0)-o),c[ar]("Burns Valor: "+o+" Valor, already written.")),Object.keys(l)[aa]&&await t[a_](l)
const u=[az,cd,aG][bf](e.r)&&B(await i(game))
if(u){const{name:t,...n}=u,i=await j(game,u,e[b3],a,s[ab])
await game.currentState.update({trackers:{[A]:{...n,fields:i}}})}return c[aa]?bk+c[aI](bk):""}(game,e,t,n,a,s)),X=e=>g(e+"'s Effects row is full: clear what has ended, then run this again."),G=(game,{name:e,...t},n)=>game.currentState.update({trackers:{"Valor combat":{...t,fields:n}}})
async function K(game,e,t,n){const a=B(e),i=[][aw](t||[]),s={},r=a&&i[aa]&&await P(game,b6)||{},o=i[aa]?i[ad](e=>!r[e])[aa]:1
if(a){const{name:e,...t}=a
s[cf]={[A]:{...t,fields:a[aV].map(e=>cq===e.kind&&"Flunkies standing"===e[aX]?{...e,value:Math.max(0,(e[cX]||0)-o)}:e)}}}return i[aa]&&(s[an]=Object[bw](i.map(e=>[e,{out:n?aD:a9}]))),(s[cf]||s[an])&&await game.currentState.update(s),a}const Z=e=>e?.[aV][aQ](e=>cY===e[aX])?.[c6]||"legacy",Q=(()=>{const t={wet:1,flammable:1,icy:2,electrified:3},n={wet:[bh,ax,ba],flammable:[bh,ax,ba],icy:[bh,ax,ba],electrified:[c$,ax,ba]}
function a(e,t){const n=String(e||"")[ao]()[a2](/(?<=\.)\s+/),a=e=>new RegExp(cz+t+cA,"i")[bO]((e=>e[ak](0,e[cK](":")>0?e[cK](":"):e[aa]))(e))
return!n[bf](e=>e[ag]("hit normally by")&&a(e))&&n[bf](e=>e[ag](cL)&&(e[ag](b7)||a(e)))}const s=async(game,e)=>await game.files("Character").get(e)||await game.files("Monster").get(e),r=e=>(e[an]||[])[ad](e=>!e.out).map(e=>e[ab])[aI](au)
async function l({weather:e,intensity:t,abundance:n,people:o},game,l,c){const u=Date.now(),f="Run Fight again with field weather: "+e+", intensity: "+t+(aN===e?", abundance: "+(n||"<1-10>"):"")
o&&o[aa]||(b_===e&&g("Name who the tornado passes over. "+f+", people: [{name: <who>}]. In the scene: "+r(l)+a$),(o=(l[an]||[])[ad](e=>!e.out&&(e[aM]||e.of)).map(e=>e.of?{name:e[ab],of:e.of[ab]||e.of[ah]}:{name:e[ab]}))[aa]||g("Nobody in the scene has a file. "+f+", people: [{name: <who>, of: <their file>}].")),aN!==e||n||g("A Lightning Storm needs its Abundance. "+f+a$)
const m=[],h=[],d=(e,t,n,a)=>m[ar](e+") HP "+t+ch+n+(n<=0?b0+a+c_:""))
let p=0,y=0
for(;y<o[aa]&&Date.now()-u+p<1800;y++){const i=o[y],r=Date.now()
if(l[an][bf](e=>e[ab]===i[ab]&&aD===e.out)){m[ar](i[ab]+" is already dead.")
continue}const c=i.of||i[ab],u=await s(game,c)
if(p=Math.max(p,Date.now()-r),!u){m[ar](i[ab]+": no Character or Monster file, skipped (give of: <its file>)")
continue}let f=0,g=""
if(aN===e){const e=await game.roll("1d10",{reason:i[ab]+": lightning (struck on "+n+" or less)"})
if(e[c9]>n){m[ar](i[ab]+" rolled "+e[c9]+": not struck")
continue}if(a(u[a0],aN)){m[ar](i[ab]+" is struck but unharmed (immune to lightning)")
continue}f=Math.max(0,30+10*t-(u[bl]||0)),g="struck"}else if(b_===e){if(a(u[a0],"wind")){m[ar](i[ab]+" is unharmed (immune to wind)")
continue}f=Math.max(0,50+10*t-(u[b5]||0)),g=b_}else f=5+t,g=e
if(i.of||ai!==u[aA]){const e=l[an][aQ](e=>e[ab][ao]()===i[ab][ao]())
if(!e){m[ar](i[ab]+' is not in the scene: nothing written (bring them in with update(), then run Fight again with field people: [{name: "'+i[ab]+'"}])')
continue}if(ap===z(u,e)[ay]){f>0&&h[ar](e[ab]),m[ar](i[ab]+b0+g+") "+(f>0?aO:"unharmed"))
continue}const t=e&&aF==typeof e[aL].hp?e[aL].hp:u[bj]||0,n=t-f
e&&await game.currentState.update({people:{[e[ab]]:{details:{hp:n},out:n<=0?e.out||a9:null}}}),d(i[ab]+b0+g,t,n,a9)}else{const e=u.hp||0,t=Math.max(-(u[bj]||0),e-f)
await u[a_]({hp:t}),d(i[ab]+b0+g,e,t,"Incapacitated")}}h[aa]&&await K(game,await i(game),h)
const w=o[ak](y)
return(w[aa]||c)&&await((game,e,t)=>W(game,"jobs",ci,t))(game,0,w[aa]?{weather:e,intensity:t,abundance:n,people:w}:null),{run_again:w[aa]?"Run Fight again ("+w[aa]+" still to take this round's weather).":null,next_call:null,weather:e,results:m,tell_them:m[aI](bR)+a$}}return{async run(c,{game}){const u=await i(game),f=await(game=>R(game,"jobs",ci))(game)
if(c.weather)return l({weather:c.weather,intensity:c.intensity||0,abundance:c.abundance,people:c[an]},game,u,f)
if(!c.mover&&!c[aW]&&f)return l(f,game,u,f)
c.mover&&c[aW]||g("Ground: run Fight with field mover: <who>, effect: <wet, flammable, icy, electrified, aflame or ablaze>, spaces: <N>. Weather: run Fight with field weather: <lightning, hail, hurricane or tornado>, intensity: <N>.")
const m=u[an][aQ](e=>o(e[ab])===o(c.mover)),h=m?.[aM]||m?.of,d=c.of||c.mover,b=!c.of&&h&&e[h[ac]]?await game.files(e[h[ac]]).get(h):await s(game,d)
b||g(aP+d+". Run Fight again with field mover: "+c.mover+", of: <the file they are one of>. In the scene: "+r(u)+a$),(!m||m[aM]&&c.of||h?.[ah]&&h[ah]!==b[aq]||!h&&!c.of)&&g("Use the mover's scene name and omit 'of' for a Character. In the scene: "+r(u)+a$)
const k=m[ab]
if(m.out)return{tell_them:k+" is already "+m.out+a$}
const v=ai===b[aA]&&!!m[aM],_=b[a0]||""
if(bt===c[aW]&&a(_,aN))return{tell_them:k+" crosses the electrified ground unharmed."}
if(("aflame"===c[aW]||cj===c[aW])&&a(_,"fire"))return{tell_them:k+" walks through the flames unharmed."}
const S=[]
let x=null
if(t[c[aW]]){const e=b[av]||{},a=n[c[aW]].reduce((t,n)=>(e[n]||0)>(e[t]||0)?n:t),i=await game.roll("1d10+"+t[c[aW]]*c[cw],{reason:c[aW]+" ground ("+c[cw]+" space"+(c[cw]>1?"s":"")+c_}),s=await game.roll("1d10+"+(e[a]||0),{by:k,reason:"Keep footing ("+a+c_}),r=i[c9]>=s[c9]
x="GM "+i[c9]+c0+k+bk+s[c9]+(r?": caught":": keeps footing"),r&&(bt===c[aW]?S[ar]("Immobilized"):S[ar]("Prone"),"flammable"===c[aW]&&S[ar]("Combustible"))}let M=0
if([bt,"aflame",cj][af](c[aW])&&!c.already_hurt){let e
if(c.made_by){const t=await s(game,c.made_by)
t||g(aP+c.made_by+". Run Fight again with field made_by: <whose Technique made it>, or without made_by for natural ground."),e=t.damage_increment||0}else{const t=c.party_level?null:await game.playerCharacter(),n=c.party_level||t?.level
n||g("A natural area takes its level from a player's character."),e=n+5}M=e*(cj===c[aW]?2:1)}const N=B(u),j=y(N,k)
if(j&&S[aa]){const e=j[aV][aQ](e=>bZ===e[aX]),t=p(w(j)),n=S[ad](e=>!t[bf](t=>t[bW][ag](o(e))))
if(n[aa]){const a=t.map(e=>e.raw)[aw](n.map(e=>"▼ "+e))[aI](bE);(!e||a[aa]>160)&&X(k),e[c6]=a,await G(game,N,N[aV])}}let T=null
if(v){const e={}
!j&&S[aa]&&(e[aJ]=[...new Set([...b[aJ]||[],...S])]),M&&(e.hp=(b.hp||0)-M,T="HP "+(b.hp||0)+ch+e.hp),Object.keys(e)[aa]&&await b[a_](e)}else if(M||!j&&S[aa]){const e={},t=M&&ap===z(b,m)[ay]
if(t)T=aO
else if(M){const t=(e=>{const t=e&&e[aL]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cH](n??"")
return aF==typeof n?n:a?+a[1]:null})(m)??b[bj]??0
e.hp=t-M,T="HP "+t+ch+e.hp}!j&&S[aa]&&(e[aJ]=[...new Set([...String(m[aL]?.[aJ]||"")[a2](/, */),...S])][ad](Boolean)[aI](au),e[aJ][aa]>160&&g(k+" has too many conditions. Clear what has ended and retry.")),await game.currentState.update({people:{[k]:{details:e,out:e.hp<=0?a9:void 0}}}),t&&await K(game,await i(game),k)}return{roll:x,conditions:S[aa]?S:null,damage:T?.[ag](a9)?a9:M||null,hp:T,tell_them:k+(S[aa]?c1+S[aI](" and "):x?" keeps their footing":" crosses")+(M?T?.[ag](a9)?", and goes down (a flunky goes down in one hit)":", taking "+M+da:"")+a$}}}})(),Y=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),ee=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),te=(e,t)=>ee({gap:bS},[Y(e,b1,bC),t?Y(t,"#d9c9a3",bx):null]),ne=e=>Y(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),ae=(e,t)=>{const n=String(e??"")[al](/\s+/g,bk).trim()
return n[aa]>t?n[ak](0,t-1).trimEnd()+"…":n},ie=e=>String(e??"")[ao]()[al](/ \(heard of\)$/,"")[al](/[^a-z0-9]+/g,"-")[al](/^-+|-+$/g,""),se=e=>"Day "+(e.time&&Number.isInteger(e.time.day)?e.time.day:Number((/\bday\s+(\d+)/i[cH](String(e.time?.[aX]||e.time||""))||[0,1])[1]))+(e[aE]&&e[aE][ab]?au+ae(String(e[aE][ab])[a2]("#")[0][al](/:/g,""),30):"")
function re(e,t){if(!e||!t)return!1
const n=t[aq]||t[ah],a=t.$slug||t.slug,i=t[aA]||t[ac]
if(bI==typeof e){const i=e[a2]("#")[0]
return i===a||i===n||i===t.$id}const s=e[ah]||e[aq]
return n&&s?n===s:e===t||!!a&&(e.slug||e.$slug)===a&&(!e[ac]||!i||e[ac]===i)}function oe(e,t,n,a,i){const s=(e||[])[ak](),r=a||{},o=e=>{i&&i[ar](e)},l=function(e,t,n){let a=e[bi](e=>e&&re(e[ck],t))
if(a<0&&(a=e[bi](e=>function(e,t){return!(!e||!t)&&(e[ck]?re(e[ck],t):!!e[ab]&&ie(e[ab])===ie(bI==typeof t?t:t[br]||t[ab]))}(e,t))),a<0&&n){const t=e[ad](e=>e&&!e[ck]&&ie(e[ab])===ie(n))
1===t[aa]&&(a=e[cK](t[0]))}return a}(s,t,r.former),c=!!(t[aq]||t[ah]||t.slug||t.$slug),u=l<0?{...c?{person:t}:{},status:r.heard?c2:"active",trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...s[l]},f=e=>String(e)[ao]()
let m=l<0&&(r.heard||r.met||!c)?1:0
l>=0&&!u[ck]&&c&&(u[ck]=t,m++)
const h=l>=0&&c2===u.status&&!r.heard&&(r.met||(n||[])[aa])
h&&(u.status="active",m++)
const d=(l<0||h&&!(u.history||[])[aa])&&/^(Day \d+), ([^:]+): (.*)$/[cH](String((n||[])[0]||""))
d&&(u.history=[ae(d[1]+bb+(/^met them\.?$/[bO](d[3])?"met at "+d[2]+a$:d[3][al](/\.$/,"")+b0+d[2]+")."),160)])
const p=String(u.knows_as||""),g=p[a2](b8)[0]||r[ab]||"",y=r.real?g&&ie(g)!==ie(r.real)?ae(g,50)+b8+ae(r.real,50):ae(r.real,50):p||ae(r[ab]||"",50)
y&&y!==p&&(u.knows_as=y,m++)
const w=(u.has_seen||[])[ak](),b=(u.told||[])[ak](),k=(n||[])[ak]()
for(const e of r.seen||[]){const t=ae(e,60)
if(t&&!w[bf](e=>f(e)===f(t))){if(w[aa]>=16){const e=w[bi](e=>/^move: /[bO](e))
if(e<0&&/^move: /[bO](t)){o(bJ+t+" not kept")
continue}o(bJ+w.splice(e<0?0:e,1)[0]+" dropped")}w[ar](t),m++}}for(const e of r.told||[]){const t=ae(e,160)
t&&!b[bf](e=>f(e)===f(t))&&(b[aa]>=8?o("told holds 8 lasting facts, the most: fact not saved"):(b[ar](t),m++))}let v=(u.learned||[])[ak](),_=(u.older||[])[ak]()
for(const e of k){const t=ae(e,160)
if(t&&!v[aw](_,b)[bf](e=>f(e)===f(t))){for(v[ar](t),m++;v[aa]>8;)_[ar](v.shift())
for(;_[aa]>60;){let e=_[bi]((e,t)=>t+1<_[aa]&&e[aa]+_[t+1][aa]+3<=300)
e<0&&(e=0),_.splice(e,2,ae(_[e]+bE+_[e+1],300))}}}return m?(u[ab]=t[br]||t[ab]||u[ab]||r[ab],w[aa]&&(u.has_seen=w),b[aa]&&(u.told=b),v[aa]&&(u.learned=v),_[aa]&&(u.older=_),l<0?s[ar](u):s[l]=u,s):null}const le=(()=>{function t(e,t){const n=[...new Set(t.x.map(e=>e[0])[aw](t.h.map(e=>e[0])))],a=[...new Set(e[b9]||[])][ad](e=>e!==t.top)
var i,s,r,o,l,c
return l=e.lost||e[a3]?ee({gap:"xs",className:"relative h-32 px-2 pt-2"},[Y(e[a3]?"Got away":"The crew is beaten",b1,a4),Y(e[a3]?"No XP for this fight.":bD,db,bx),ne(e[a3]?"Escaped":"Beaten")]):(i=t.top||"The foe",s=t.b?"+"+t.b+" XP":"Paid",r=a[aa]?"with "+a[aI](au):null,o=e[cM]?"Settled":"Defeated",ee({gap:bS,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/1e739f41-df27-4fd1-a5f3-6552133574ab",className:"relative self-center w-72 h-56 shrink-0 px-8 pt-8 text-center"},[Y("W A N T E D",b2,"text-3xl font-serif font-bold leading-none opacity-70"),Y(i,b2,"mt-1 max-w-full truncate text-xl font-serif font-bold italic"),Y(s,"#7a2e0e",a4),r?Y(r,b2,"max-w-full truncate text-xs italic"):null,o?ne(o):null])),c=n[ak](0,8).map(e=>function(e,t,n){const a=t?.[3]>0&&t[2]>=t[3],i=t&&"+"+(t[2]-t[1])+" XP · "+t[2]+(t[3]>0?" / "+t[3]:"")+" XP"
return ee({gap:"xs",className:"rounded-xl bg-black/20 px-3 py-2"},[Y(e+(t?" · level "+t[4]+(a?bX+(t[4]+1)+" ✦ Level up!":""):""),b1,bC),t?.[3]>0?{type:cB,props:{label:"XP",value:Math.min(t[2],t[3]),from:Math.min(t[1],t[3]),max:t[3],icon:"star",tone:a?"critical":"magic",caption:i}}:t?Y(i,"#f1e6cf",bx):null,n?{type:cB,props:{label:"Health",value:n[2],from:Math.min(n[1],n[3]),max:n[3],icon:"heart"}}:null,n?{type:cB,props:{label:"Stamina",value:n[5],from:Math.min(n[4],n[6]),max:n[6],icon:"zap",tone:"info"}}:null][ad](Boolean))}(e,t.x[aQ](t=>t[0]===e),t.h[aQ](t=>t[0]===e)))[aw](n[aa]>8?[Y("and "+(n[aa]-8)+" more",db,bx)]:[],t.e.map(t=>bI==typeof t?te(t):te(t[ab]+" · Level "+t.levels[al](ch,bX),"Growth milestone · "+(e[cM]?"Encounter with ":cN)+t.foe))),ee({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[l][aw](c))}const n=[aE,"island","sea","world"]
function a(e,t,a){const i="["+(n[af](a)?a:aE)+"] "+String(t??"")[al](/\s+/g,bk).trim()[ak](0,180),s=(e.remembered||[])[ak](),r=(e.remembered_older||[])[ak]()
if(s[aw](r)[bf](e=>String(e)[ao]()===i[ao]()))return null
for(s[ar](i);s[aa]>8;)r[ar](s.shift())
for(;r[aa]>100;)r.splice(0,2,(r[0]+bE+r[1])[ak](0,400))
return r[aa]?{remembered:s,remembered_older:r}:{remembered:s}}function s(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n(cC)}}function r(e,t){return e?e.next?{...e,next:r(e.next,t)}:e[aE]&&t[aE]&&e[aE][ab]!==t[aE][ab]?{...e,next:t}:{...s(e,t),t:e.t,ok:e.ok||t.ok}:t}function l(e){const t=e.map(e=>e.of&&e.of[ab]||e[aM]&&e[aM][ab]||e[ab])[ak](0,25)
return{label:(cN+[...new Set(t)][aI](au))[ak](0,80),enemies:t}}async function u(game,e){const t=await R(game,aH,"ff"),{people:n}=await i(game)
return t?.t&&[t.id,void 0][af](e.id)?t.t[ad](e=>n[bf](t=>e.names[af](t[ab])&&bm===t.side&&aD!==t.out)).map(e=>bk+e.say)[aI](""):""}return async function(n,game){if(!n.saw)return async function(t,game){const n=await i(game),f=await game.currentState.turnOrder(),m=(n[an]||[])[ad](e=>e?.[aM]&&[ai,bK][af](e[aM][ac])),h=B(n),d=t[bY]&&!h?e=>e[aK]||[bP,bm][af](e.side):function(e,t){const n=e=>t[bf](t=>o(e[ab])===o(t[ab])||o(e[ab])[ag](o(t[ab])+bk)),a=e=>!e[aM]&&e.of&&(e.of[ah]||e.of[ab]),i=e[an][ad](n).map(a)[ad](Boolean)
return e=>n(e)||i[af](a(e))}(n,f?.[bF]||[]),p=m[ad](d),g=n[an][ad](d)[aw](await async function(game,e,t){const n=await P(game,"Cleared Flunkies")
return n?.[aE]===(e=>e[aE]?.[aM]?.[ah]||e[aE]?.[ab]||JSON[aU](e.travel||null))(e)&&n[aH]===Z(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,n,h))
let y=t.si||0,w=0
const b=[],k=new Map,v=async e=>{for(const t of[ai,bK]){const n=e[ad](e=>e?.[aM][ac]===t&&!k.has(e[ab])),a=n[aa]?await game.files(bK===t?"NPC":cO).getMany(n.map(e=>e[aM])):[]
n.forEach((e,t)=>k.set(e[ab],a[t]))}}
if(!t.by){const e=m[ad](e=>!d(e)&&!e.out)[ak](0,20)
await v(e)
const n=e[ad](e=>k.get(e[ab])&&(e=>[e.primaryFaction,e.faction][aw](e.factionTies||[])[bf](e=>D[bO](e?.slug||(bI==typeof e?e[a2]("#")[0]:""))))(k.get(e[ab])))[ak](0,10)
if((t={...t,by:[...new Set([...e[ak](0,Math.max(0,12-p[aa])),...n])].map(e=>e[ab])}).id&&n[0]&&(await((game,e,t)=>W(game,aT,dc,t))(game,0,[...(await P(game,dc)||[])[ak](-7),[t.id,n.map(e=>e[aM])]]),w++),e[aa]>6)return{close:t,saves:w}}const _=p[ak](0,12)[aw](t.by.map(e=>m[aQ](t=>t[ab]===e))),x=y+5
await v(p[aw](_[ak](y,x)))
const{conditions:M,lines:N,unlinked:j}=await async function(game,t,n){const a=new Map,i=new Map,s=new Map
for(const r of t){const t=r[aM]||r.of,o=n.get(r[ab]),l=ai===r[aM]?.[ac],u=l?o?.hp:parseInt(r[aL]?.hp??r[aL]?.HP,10)
if(!(u<=0&&null!=u||/^(?:down|knocked out|incapacitated|defeated|dead|unconscious|out cold)$/i[bO](r.out||"")))continue
const f=r.of||o?.monster||t,m=f&&e[f[ac]],h=m&&(f[ah]||f.slug||f[ab])
l||!h||s.has(h)||s.set(h,await game.files(m).get(f))
const d=l?o:z(s.get(h),r),p=aD===r.out||d?.[bj]>0&&u<=-d[bj]?aD:"out cold, alive"
a.set(r[ab],p)
const g=!r[aM]&&ap===d?.[ay],y=g?c(r)+"|"+d[aq]:"person|"+r[ab]
i.has(y)||i.set(y,{name:g?d[br]:r[ab],group:g,linked:n.has(r[ab]),counts:new Map})
const w=i.get(y).counts
w.set(p,(w.get(p)||0)+1)}const r=e=>e[ab]+bb+[...e.counts].map(([t,n])=>(e.group?n+bk:"")+t)[aI](au),o=[...i.values()]
return{conditions:a,lines:o.map(r),unlinked:o[ad](e=>!e.linked).map(r)}}(game,g,k)
if(t.lost&&!t.step&&!t[b9]){const e=g[ad](e=>bm===c(e)).map(e=>bK!==e[aM]?.[ac]||e.of?e:{...e,of:k.get(e[ab])?.monster}),n=g[ad](e=>bP===c(e)&&ai===e[aM]?.[ac]).map(e=>k.get(e[ab])?.[br])[ad](Boolean)
t={...t,label:bD,enemies:l(e)[b9],who:n,step:n[aa]?0:1}}const T=function(e){const t=(e[an]||[])[ad](e=>!e[cP]||"unseen"!==e[cP].how)
return{place:e[aE]&&{name:e[aE][ab],file:e[aE][aM]||null},time:e.time,present:t.map(e=>e[ab]),who:t[ad](e=>!e[aK]&&e[aM]&&[ai,bK][af](e[aM][ac])).map(e=>e[ab]),facts:[]}}(n),F=e=>g[ad](t=>c(t)===e).map(e=>e[ab])[aI](au),q=F(bP),$=F(bm),C=t[a3]?"escaped from":t.lost?"lost to":t[cM]?"settled the fight with":"beat",I=t[bY]?"Fight broke off: "+t[aX]:q&&$?q+bk+C+bk+$:""
I&&T[cC][ar](I)
const A=g[aQ](e=>e[aK])
let E=null
if(A&&!t[bY]){const e=await R(game,aT,b6)||{},n=t=>t[aM]&&[ai,bK][af](t[aM][ac])?{file:t[aM][ah],type:t[aM][ac]}:e[t[ab]]?.id?{file:e[t[ab]].id,type:bK}:null,a=(e,t,a,i)=>e.map(e=>{const s=n(e)
return s&&{...s,name:e[ab],change:t,why:a,...i}})[ad](Boolean),i=await R(game,aH,"ff"),s=i&&i.id===t.id?i.n:{},r=g[ad](e=>!e[aK]&&!s[e[ab]]&&bP===c(e)&&aD!==M.get(e[ab])),o=g[ad](e=>bm===c(e)),l=e=>t[a3]&&c3===k.get(e[ab])?.operationAvailability,u={fight:t.id}
E=[...a(r[ad](e=>!l(e)),"trust +1, respect +1","fought beside "+A[ab],u),...a(o[ad](e=>aD!==M.get(e[ab])),"affection -1, fear +1","fought "+A[ab],u),...t.lost?a(o[ad](e=>!M.get(e[ab])),"respect -1","won a fight against "+A[ab],{once:"fight:won-against"}):t[a3]?a(r,"trust -1","captured when "+A[ab]+" got away",{once:"fight:captured",only:c3}):[]]}T[cC][ar](...N)
{const e=await S(game,n),a=e=>o(e)[al](/[^a-z0-9]+/g,"-")[al](/^-|-$/g,""),i=(t,n)=>{const i=n.kit_files||[],s=i[aQ](e=>"Universal Kit"===e?.[ab])?.techniques||[],r=i[aQ](e=>e?.keywords?.[af](cs)),l=[...new Set(e[ad](e=>o(e.by)===o(t[ab])&&!/^reload/[bO](String(e.at))&&!s[af](a(e.move))).map(e=>e.move))],c=/^WEAPON \(([^)]+)\)/[cH](String(n[a1]||"")),u=bz!==n.current_form?.kind&&n.current_form?.[ab],f=c&&n.item_files?.[aQ](e=>e?.[ab]===c[1]),m="ego"===f?.power_class,h=c?m?/\+\d+ range/[bO](String(n[a1]))?"a ranged weapon":{slash:"a blade",pierce:"a piercing weapon",crush:"a blunt weapon"}[f[aC]]||"a named weapon":c[1]:null
return[h&&"weapon: "+h,r&&l[aa]&&"fruit: "+r[ab],u&&"form: "+u][ad](Boolean)[aw](l.map(e=>"move: "+(m&&e[ag](c[1]+bb)?e[ak](c[1][aa]+2):e[ag](t[ab]+bb)?e[ak](t[ab][aa]+2):e)))},s=g[ad](e=>k.get(e[ab])&&"unseen"!==e[cP]?.how).map(e=>({file:k.get(e[ab]),seen:i(e,k.get(e[ab])),name:e[ab]}))
for(const e of s)e.seen[aa]&&T[cC][ar](e[ab]+" showed "+e.seen[aI](au))
for(;y<_[aa]&&y<x;y++){const e=k.get(_[y]?.[ab])
let a=null
for(const i of s){if(!e||i[aM][aq]===e[aq])continue
const s=[],r=M.get(i[ab]),o=[se(n)+bb+(t[bY]?I:"saw them fight"+(r?" — "+r:""))]
for(const e of j)o[ar](se(n)+bb+e)
a=oe(a||e.relationships||[],i[aM],o,{name:i[ab],seen:i.seen},s)||a
for(const t of s)b[ar](e[br]+" about "+i[ab]+bb+t)}a&&(await e[a_]({relationships:a}),w++)}}const L=y>=_[aa]
if(L){const e=await O(game,!0),i=e[aT]?.[cD],l={...e[aT]},c={...l.Wounded}
delete l["Scene knows"],t[bY]&&(l[cD]={...i,recovery:{hold:!0}})
for(const e of g)if(ai===e[aM]?.[ac]&&(!f||f[bF][bf](t=>o(t[ab])===o(e[ab])))){const t=k.get(e[ab])
t&&aD!==M.get(e[ab])&&(t.hp<t[bj]||t[aB]<t.max_stamina)?c[t[aq]]=n.time||null:delete c[e[aM][ah]]}l.Wounded=c
const u=l.Muster,m=l[dd]?.[u?.key]
if(m&&u.at===n[aE]?.[aM]?.[ah]){const e={...m,wounded:m.wounded[ak](),missing:m.missing[ak]()},t=new Set(u.before)
for(const a of g){const i=M.get(a[ab]),s=a[aM]||a.of
i&&bm===a.side&&!a[aK]&&!l[b6]?.[a[ab]]&&!t.has(a[ab])&&"monster"===s?.[ac]&&m.kinds[af](s[ah])&&e.ready&&(t.add(a[ab]),e.ready--,aD===i?(e.lost++,e.missing[ar](n.time||null)):e.wounded[ar]({time:n.time||null,token:a[ab],id:s[ah],at:u.home}))}l[dd]={...l[dd],[u.key]:e}}delete l.Muster
const h=i?.record&&i.record[aE]?.[ab]===T[aE]?.[ab]?s(i.record,T):T,d=E?.[aa]?bc:bL;(h.who[aa]||N[aa]||t[bY])&&(l[d]=r(l[d],{...h,t:game.currentTurn||0})),await e[a_]({marks:l})
const p=n[aE]?.[aM]
if("location"===p?.[ac]&&I&&(!t[a3]||N[aa])){const e=await game.files("Location").get(p)
if(e){const t=se(n)[a2](",")[0]+bb
let i=e,s=null
for(const n of[T[cC][0]+" at "+e[br],...N]){const e=a(i,t+n,aE)
e&&(s=e,i={...e})}s&&(await e[a_](s),w++)}}}const H=L?g[ad](e=>aD===M.get(e[ab])&&e[aM]&&k.get(e[ab])?.kit_files?.[bf](e=>e?.keywords?.[af](cs))).map(e=>{const t=k.get(e[ab])[br]
return"Run Loot with source freed, owner "+t+" and key "+JSON[aU](t+" dies")+a$}):[]
return{close:{...t,saw:L?1:0,si:L?0:y,...L&&N[aa]?{conditions:N}:{},...L&&E?.[aa]?{bonds:E}:{}},conditions:L?N:[],saves:w+(L?2:0),tell_them:[b[aa]?"Not written, no room: "+[...new Set(b)][ak](0,4)[aI](bR)+a$:"",...H,L&&t[bY]&&await u(game,t)][ad](Boolean)[aI](bk)||null}}(n,game)
const f=await R(game,aH,cQ)||{x:[],h:[],e:[]}
if(n.bonds){const{bonds:e,wrote:t=[],...a}=n,s=e[bi](e=>e.partner),o=s>0?Math.min(s,4):4,l=e[ak](0,o),c=e[ak](o)
let u=[],f=[],m=l[aa]
try{const t=!n.wrote&&!n[cM]&&!n.lost&&!n[a3]&&n.id&&e[ad](e=>e[aH]&&/^trust/[bO](e.change)),a=await scripts.sceneBonds({by:aH,request:JSON[aU]({bonds:l,id:n.id,...t?.[aa]>1&&{team:t,moves:(await S(game,await i(game))).map(e=>[e[b3],e.by,e.at])}})})
c[ar](...a.pairs||[]),u=a.done||[],f=a.bad||[]}catch(e){if(e?.code)throw e
f=[String(e?.message||e)[ak](0,120)]}const h=[...t,...u],d=!c[aa]&&await R(game,aT,bc)
if(d){const e=h[aa]?["Already written by the fight: "+h[aI](bR)]:[]
await W(game,aT,bL,r(await R(game,aT,bL),{...d,facts:[...d[cC]||[],...e]})),await W(game,aT,bc,null),m+=2}const p=(u[aa]?"Bonds written: "+u[aI](bR)+a$:"")+(f[aa]?" Bonds not written: "+f[aI](bR)+a$:"")
return{close:c[aa]?{...a,bonds:c,wrote:h}:a,saves:m,run_again:c[aa]?aZ:null,tell_them:p.trim()||null}}if(!n.step){const e=await scripts.awardXP({label:n[aX],enemies:n[b9],...n.id?{transaction_key:n.id+"-close"}:{}})
for(const t of e.shown_all||(e.shown?[e.shown]:[]))f.x[ar]([t[ab],t.from,t.to,t.next,t.level])
return f.e[ar](...e.ego_milestones||e.ego_growth||[]),f.top||=e.combat?.featured||n[b9]?.[0],e.shown&&(f.b=e.shown.to-e.shown.from),await W(game,aH,cQ,f),{close:{...n,step:e[cR]?0:1},run_again:e[cR]?aZ:null,tell_them:"The fight is over. "+(e[cS]||"")}}const m=await scripts.restAndRecover({pause:"breather",...n.lost&&{loss:n.id}})
for(const e of m.healed||[])f.h[ar]([e.n,...e.hp,...e.st])
return m[cR]?(await W(game,aH,cQ,f),{close:n,run_again:aZ,tell_them:m[cS]}):(await W(game,aH,cQ,null),{close:null,conditions:n[aJ]||[],tell_them:m[cS]+await u(game,n)+" XP and the breather are done: run neither again.",victory_card:t(n,f)})}})()
new WeakMap
const ce=e=>{const t=e.map&&e.map.grid&&e.map.grid[cI]
return t&&t[cX]?t[cX]/a(t.unit):k(e)},ue=["strength","agility"],fe={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},me=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],he=(e,t)=>new RegExp(cz+t+cA,"i")[bO](e),de=(e,t,n=[...t?.[cr]||[],...t?.[aR]||[]].map(e=>e.key||e))=>n[af](ct)||!n[af]("ramming-attack")&&(e?.[cZ]||[])[bf](e=>ct===(e.key||e)),pe=(e,t,n,a=o(t).trim(),i=e=>o(e[ab])[al](/\s*\(.*\)$/,""))=>{for(const s of[e[ad](n),e])for(const e of[e=>o(e.key)===a||o(e[ab])===a,e=>i(e)===a,e=>i(e)[a2](bb).pop()===a,e=>(bk+o(e[ab])+"| "+i(e)+"|")[af](bk+a+"|")]){const n=a?s[ad](e)[ad]((e,t,n)=>n[bi](t=>o(t[ab])===o(e[ab]))===t):[]
if(n[1])throw new Error('"'+t+'" fits '+n.map(e=>e[ab])[aI](" and ")+". Nothing was used. Send one of these names.")
if(n[0])return n[0]}}
async function ge(e,t){const n=await scripts.fightMoves({by:"f5x",timed:JSON[aU](t)})
return n.spent.forEach((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}export default defineScript({description:"Fight runs this helper for support, ground, weather and combat close. Never run it: run Fight.",input:{by:{type:"string",optional:true},user:{type:"string",optional:true},technique:{type:"string",optional:true},skill:{type:"string",optional:true},accept:{type:"boolean",optional:true},target:{type:"string",optional:true},targets:{type:"array",items:{type:"string"},optional:true},leaps:{type:"array",items:{type:"string"},optional:true},spare:{type:"array",items:{type:"string"},optional:true},rush_to:{type:"string",optional:true},rush_at:{type:"string",optional:true},rush_through:{type:"array",items:{type:"string"},optional:true},preview:{type:"string",optional:true},close:{type:"object",optional:true,properties:{id:{type:"string",optional:true},bonds:{type:"array",optional:true,items:{type:"object",properties:{file:{type:"string"},type:{type:"string"},name:{type:"string"},change:{type:"string"},why:{type:"string"},once:{type:"string",optional:true},fight:{type:"string",optional:true},only:{type:"string",optional:true},partner:{type:"object",optional:true,properties:{file:{type:"string"},type:{type:"string"},name:{type:"string"}}}}}},wrote:{type:"array",optional:true,items:{type:"string"}},broken:{type:"integer",optional:true},conditions:{type:"array",items:{type:"string"},optional:true},label:{type:"string",optional:true},who:{type:"array",optional:true,items:{type:"string"}},enemies:{type:"array",optional:true,items:{type:"string"}},step:{type:"integer",optional:true},saw:{type:"integer",optional:true},by:{type:"array",optional:true,items:{type:"string"}},si:{type:"integer",optional:true},lost:{type:"integer",optional:true},escaped:{type:"integer",optional:true},settled:{type:"array",optional:true,items:{type:"string"}}}},field:{type:"object",optional:true,properties:{mover:{type:"string",optional:true},of:{type:"string",optional:true},effect:{type:"string",optional:true,enum:["wet","flammable","icy","electrified","aflame","ablaze"]},spaces:{type:"integer",optional:true,minimum:1},made_by:{type:"string",optional:true},already_hurt:{type:"boolean",optional:true},weather:{type:"string",optional:true,enum:["lightning","hail","hurricane","tornado","clear"]},intensity:{type:"integer",optional:true},abundance:{type:"integer",optional:true},people:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true}}}}}}},run:async(n,a)=>async function(n,a){if("f5x"!==n.by)return async function(game,e="Run Fight."){throw new Error((await O(game))?.[aH]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(a.game)
const s=a.game,d=s.currentState,k=[0,0,0],v=new Map,game={currentState:{get:()=>d.get(),turnOrder:()=>d.turnOrder(),update:(...e)=>(k[0]++,d[a_](...e))},files:e=>{const t=s.files(e)
return{get:async(n,a)=>{const i=!a&&n&&e+"|"+(n[ah]||n.slug||n[ab]||n),s=i&&v.get(i)
if(s)return s
k[1]++
const r=await t.get(n,a)
return i&&r&&v.set(i,r),r},getMany:(e,...n)=>(k[1]+=(e||[])[aa]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(k[2]++,s.roll(...e)),playerCharacter:async()=>{const e=v.get("pc")||(k[1]++,await s.playerCharacter())
return e&&v.set("pc",e),e},currentLocation:()=>(k[1]+=2,s.currentLocation()),get currentTurn(){return s.currentTurn}},_=await(async({user:n,technique:a,target:s,targets:d,leaps:k,spare:v,rush_to:_,rush_at:x,rush_through:M,preview:I,skill:O,accept:R,field:W,close:P},{game,spent:D})=>{if(P){const e=!P.saw&&!P.si&&await ge(D,{end:!0})
return e?.saves>4?{close:P,saves:0}:le(P,game)}if(W)return Q.run(W,{game})
const K=await i(game)
if(null!=_||M)return async function(game,n,a){const i=a.user||(await game.currentState.turnOrder())?.current,s=n[an][aQ](e=>o(e[ab])===o(i)),c=t(s),u=t({square:a.rush_to?.toUpperCase()})
s||g("Name a fighter in the scene.")
const d=s[aM]||s.of,b=z(await game.files(e[d?.[ac]]||cO).get(d||s[ab]),s),k=o(a.technique).trim(),v=b?.[bM]||[],_=v[aQ](e=>o(e.key)===k||o(e[ab])===k),S=_?[_]:v[ad](e=>o(e[ab])[al](/^[^:]+:\s*/,"")===k)
S[aa]>1&&g("Use an exact Technique name: "+S.map(e=>e[ab])[aI](au)+a$)
const x=S[0],M=x&&await game.files("Technique").get(x[ab])
de(x,M)||g(x?x[ab]+" is no Rush. Nothing was used. Run Fight with the same attack and no rush_to or rush_through, or use one of "+s[ab]+"'s Rush Techniques.":s[ab]+" has no Technique named "+a.technique+". Nothing was used. Send its full name.")
const N=n.map?.grid&&!n.map.isParentMap
N&&!c&&g(s[ab]+" has no square on the grid. Nothing was used. Place "+s[ab]+" on the grid, then run Fight with the same attack.")
const j=y(B(n),s[ab]),T=p(w(j)),F=e=>j?.[aV][bf](t=>t[aX]===e&&t[cX]),q=($=F,cl===(M||x)?.[cT]&&$(a7)?a7:bH)
var $
const C=h(n,s)[ad](e=>!e[cP]||"sensed"===e[cP].how),I=o(a.rush_at),O=C[aQ](e=>o(e[ab])===I)||C[ad](e=>o(e[ab])[al](/ \d+$/,"")===I).sort((e,t)=>f(s,e)-f(s,t))[0],R=O?.[ab],W=bN,P=W+(s[aK]?"Ask the player what "+s[ab]+" does instead.":"Run Fight with {}: Fight plays "+s[ab]+"'s turn."),A=s[aK]||v[bf](e=>"basic-strike"===e.key&&de(e))?P:W+'Run Fight with attack.technique "Basic Strike"'+(R?' and attack.defender "'+R+'"':""),D=e=>A===P?P:A+e
!s.out&&F("Move")&&F(q)&&!T[bf](e=>e[bW][ag]("immobilized"))||g("Rush needs "+s[ab]+"'s Move and "+q+" actions. "+(!F(bH)||s.out||N&&!m(s,O)?P:D(a$)))
const E=((e,t)=>((e?.move||0)+(e?.timed?0:function(e,t){const n={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},a=[]
for(const i of e){if(!i.sign||!i[bW][af](":"))continue
if((t||[])[bf](e=>e&&i[bW][af](e)))continue
let e=i[bW][al](/slow to act/g,bk)[al](/\(slow\)/g,bk)
for(const t of Object.keys(r)){const i=e[cK](t)
if(i<0)continue
const s=/^\s*(?:rank\s*)?(\d+)/[cH](e[ak](i+t[aa])),o=s?Math.max(1,Number(s[1])):1,[c,u,f]=r[t]
n[c]+=u+f*(o-1),a[ar](l(t[al](/ /g,"-"))+bk+o),e=e[ak](0,i)+bk+e[ak](i+t[aa])}}return{sum:n,named:a}}(t,(e?.temporary_effects||[]).map(e=>o(e.source))).sum.move))/(t[bf](e=>e[bW][ag]("prone"))?2:1))(b,T)
if(!N){const e=a.rush_through?.[aa]?a.rush_through:R?[R]:[]
e[aa]&&new Set(e.map(o)).size===e[aa]||g("Run Fight with attack.rush_through listing distinct foes in order.")
let t=s,i=0
for(const a of e){const e=n[an][aQ](e=>o(e[ab])===o(a))
C[af](e)||g(a+" is not a standing foe in this Rush."),i+=f(t,e)??1,t=e}return i>E+.5&&g("The declared Rush exceeds your Move. Pick a shorter path."),{name:s[ab],technique:x[ab],names:e,action:q}}const L=u&&/^[A-Z]+[1-9]\d*$/i[bO](a.rush_to)?u:null
L||R||g((a.rush_at?a.rush_at+" is not a standing foe of "+s[ab]+". ":"")+W+"Run Fight with attack.defender set to one of: "+C[ak](0,8).map(e=>e[ab])[aI](au)+a$)
const H=await scripts.fightMoves({by:"f5x",pick:JSON[aU]({resolve:!0,who:s[ab],square:s[cI],to:L,max:E,at:R})}),V=f(s,O)>=E
return H.names||g("No Rush from "+s[cI]+(V?cU:" lands beyond ")+R+". "+D(V?" to walk closer.":a$)),{name:s[ab],technique:x[ab],to:H.to||L,names:H.names,before:H.before,action:q}}(game,K,{user:n,technique:a,rush_to:_,rush_at:x,rush_through:M})
if(I)return async function(game,t,{user:n,moves:a,foes:i}){const s=t[an][aQ](e=>e[ab]===n),r=await game.files("Character").get(s[aM]),l=(t[cf]||[])[aQ](e=>e[ab]===A),c=i.map(e=>{return{...e,solid:l&&(n=p(w(y(l,e[ab]))),n[bf](e=>"▼"===e.sign&&"solid"===e[bW])),p:t[an][aQ](t=>t[ab]===e[ab])}
var n})[ad](e=>e.p),u=new Map
for(const[t,n]of Object[bF](e)){const e=c[ad](e=>{const n=e.p[aM]||e.p.of
return n?.[ac]===t})
if(!e[aa])continue
let a=[]
try{a=await game.files(n).getMany(e.map(e=>e.p[aM]||e.p.of))}catch(e){a=[]}e.forEach((e,t)=>{a[t]&&u.set(e[ab],z(a[t],e.p))})}const f=(e,t)=>{const n=u.get(t[ab])
if(!n)return"numbers unknown (no sheet read)"
const a=o(e[cJ]||"strength"),i=ue[af](a),s=function(e,t){if(t[aC]&&bS!==t[aC])return o(t[aC])
const n=(e.technique_cards||[])[aQ](e=>e.key===t.key)
if(n&&n[aC]&&bS!==n[aC])return o(n[aC])
const a=o(e[a1])
return me[aQ](e=>he(a,e))||"crush"}(r,e),l=function(e,t,n,a){const i={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},s=(e,t)=>{i[e]=Math.max(i[e],Number(t))},r=String(e||"")[a2](/(?<=\.)\s+/),o=r[bf](e=>/^hit normally by/i[bO](e)&&he(e,t))
for(const e of r){const r=e[ao](),l=r[a2](":")[0]
r[ag](cL)&&(r[ag](b7)||he(l,t))&&(o?i.counter=!0:n&&!r[af]("even from haki")||(i[cV]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cH](r),u=r[ag]("strong against")?df:r[ag]("weak against")?cu:""
c&&c[3]?c[3]===t&&s("+"===c[1]?df:cu,c[2]):c&&u&&(l[af]("all attacks")||he(l,t))&&s(u,c[2])
const f=/ranged attack is reduced by\s+(\d+)/[cH](r)
f&&a&&s(cm,f[1]),r[af]("halve every damage increment")&&(i.halve=!0)}return i}(n[a0]||"",s,!0===e.haki||t.solid||function(e,t,n,a,i){const s=String(e||"")[ao](),r=/^weapon \(.*?\)+:\s*([a-z]+)/[cH](s),o=r?r[1]:null,l=!!o&&(t&&!0===t.weapon_required||n&&i===o)
return/haki:\s*melee and weapon hits count as armament haki/[bO](s)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[bO](s)&&!l&&n&&!a}(r[a1],e,i,!!e.reach.ranged,s),e.reach.ranged&&t.d>1.5),c=function(e,t,n){const a=e&&e[av]||{},i=a[fe[n]||"muscle"]||0
return(e&&e.sources||[])[bf](e=>["observation-haki","mantra"][af](e&&e.slug||e))&&cl!==t?Math.max(i,a[ax]||0):i}(n,e[cT],a)+(n[bg]||0)+(f=t.cover,m=e.passes,f&&!m?2:0)
var f,m
const h=function(e,t){let n=0
for(let a=1;a<=10;a++)for(let i=1;i<=10;i++)a+e>=i+t&&n++
return n/100}((e.roll||0)-!!r[aY]?.[bf](e=>"impaired-accuracy"===e.key)+Math.min(2,t.flanks)+(t.open?1:0),c)
let d=l[cV]?0:Math.max(0,(e.damage||0)-Math.max(0,(i?n[b5]||0:n[bl]||0)+(e.ryuo?0:l[df])-l[cu]+l[cm]))
l.halve&&(d=Math.floor(d/2))
const p=t.p[aM]?n.hp:(e=>{const t=e[aL]?.hp??e[aL]?.HP,n=/^\s*(-?\d+)/[cH](t??"")
return n?Number(n[1]):null})(t.p)??n.hp,g=d>0&&(ap===n[ay]||aF==typeof p&&d>=p)
return(i?"Defense "+(n[b5]||0):"Resistance "+(n[bl]||0))+" · rolls "+((y=c)>=0?"+":"")+y+cn+(cl===e[cT]?"no damage":l[cV]?cV:d+da+(g?" (drops them)":""))+cn+Math[b3](100*h)+"% to hit"
var y}
return{values:Object[bw](a.map(e=>[e[ab],Object[bw](c.map(t=>[t[ab],f(e,t)]))]))}}(game,K,JSON.parse(I))
const Y=B(K)
Y||g("No Valor fight is running: narrate the Boost."),n||(n=(await game.currentState.turnOrder())?.current),n||g("No fight turn is open: run Fight with boost user: <their name>, technique: "+a+a$)
const ee=(Y[aV][aQ](e=>bQ===e[aX])?.[bF]||[]).map(e=>e.ref?.[ab])[ad](Boolean),te=(e,t)=>{const n=(e,t)=>{e=o(e),t=o(t)
const n=Array.from({length:t[aa]+1},(e,t)=>t)
for(let a=1;a<=e[aa];a++){let i=n[0]
n[0]=a
for(let s=1;s<=t[aa];s++){const r=n[s]
n[s]=Math.min(n[s]+1,n[s-1]+1,i+(e[a-1]===t[s-1]?0:1)),i=r}}return n[t[aa]]},a=e[ak]().sort((e,a)=>n(e,t)-n(a,t))[0]
return a&&n(a,t)<=String(t)[aa]/2?a:""},ne=K[an][aQ](e=>o(e[ab])===o(n))||null
let ae=null
ne?.[aM]&&e[ne[aM][ac]]&&(ae=await game.files(e[ne[aM][ac]]).get(ne[aM])),!ae&&ne?.of&&e[ne.of[ac]]&&(ae=await game.files(e[ne.of[ac]]).get(ne.of)),ae||(ae=await game.files("Character").get(n)||await game.files("Monster").get(n)),ae=z(ae,ne),ae||g("No Character or Monster called "+n+a$+(ee[aa]?aS+(te(ee,n)||a8)+cg+ee[aI](au)+a$:""))
const ie=ai===ae[aA]&&!(ne&&!ne[aM]),se=ne?ne[ab]:ae[br]
if(O)return await async function(game,t,n,a,i,s,r,u,m,d){const p=o(r).normalize("NFD")[al](/[\u0300-\u036f]/g,"")[al](/[’']/g,"")[al](/[^a-z0-9]+/g,"-"),y=a[bv]?.[aQ](e=>e&&(e.key===p||o(e[ab])===o(r))),w=Object.keys(C).map(l)[aI](au)
y&&y.key in C||g(s+(y?"'s "+y[ab]+" is not used this way.":" has no Skill "+r+a$)+" Skills this runs: "+w+am)
const b=y.key,k=y.rank||1,v=y[ab]||l(b),_=(e,t)=>ai===e[aA]&&!!t?.[aM],x=async t=>{const n=t&&(t[aM]||t.of)
return n&&e[n[ac]]?z(await game.files(e[n[ac]]).get(n),t):null},M=(Z(n),await game.currentState.turnOrder()),F=M?.[b3]||1,q=E(n,s,ca===b),$=(await S(game,t))[bf](e=>o(e.by)===o(s)&&e.move===v),I=e=>aF==typeof e[c7]?e[c7]:0,O=[],R=(e,t,n)=>{_(e,t)&&O[ar](()=>e[a_]({valor:Math.max(-10,Math.min(20,I(e)+n))}))},W={},P=(e,t,n)=>{const a=W[o(e)]||(W[o(e)]={add:[],drop:[]})
t&&a.add[ar](t),n&&a.drop[ar](n)},A=async(e,t,n,a)=>{const i=t[av]||{},s=n.reduce((e,t)=>(i[t]||0)>(i[e]||0)?t:e,n[0]),r=i[s]||0
return(await game.roll("1d10"+(r>=0?"+":"")+r,{by:e,reason:a+b0+s+c_,kind:"chance"})).total},B=[]
let D=null
const V=i?h(t,i):[],U=e=>!i||(f(i,e)??0)<=5.5,J=String(u||"")[a2](/\s*,\s*/)[ad](Boolean),K=e=>t[an][aQ](t=>o(t[ab])===o(e))||null
if(ca===b){const e=a[bM]||[],t=e=>/damage/[bO](e[cT])&&!N(a,e[ab]),n=pe(e,m,t),i=e[ad](e=>!1!==e.usable&&t(e)).map(e=>e[ab])
n&&t(n)||g("Counterattack prepares a Damage Technique of the current form: run Fight with boost skill Counterattack, technique: "+(i[0]||"<a Damage Technique>")+am),P(s,"▲ Counter: "+n[ab],e=>e[bW]==="counter: "+o(n[ab])),B[ar](s+" prepares "+n[ab]+" as a Counterattack: it strikes first when a foe attacks them (Attack runs it)")}else if("called-shot"===b)P(s,"▲ Aim",e=>"aim"===e[bW]),B[ar](s+" takes aim: their next ranged Technique this turn gets +2 to the attack roll at 5 or more spaces (Attack counts it)")
else if("cover"===b)P(s,"▲ Guard"+(k>1?bk+k:""),e=>e[bW][ag]("guard")),B[ar](s+" guards until their next turn: Attack moves "+(k>1?"up to "+k+" hits":"the first hit")+" that lands on an ally "+(a[bv]?.[bf](e=>"mobile-cover"===e?.key)?"within their Move":"beside them")+" onto them")
else if("inspire"===b){const e=K(J[0]||""),t=e&&e!==i?await x(e):null
t&&_(t,e)&&c(e)===c(i)||g("Inspire gives 1 Valor to an ally with a sheet: run Fight with boost skill Inspire, target: <the ally>. Nothing was used."),I(t)>=I(a)&&g(e[ab]+cy+I(t)+" Valor, not less than "+s+"'s "+I(a)+": Inspire needs an ally with less. Nothing was used."),B[ar](e[ab]+" gains 1 Valor ("+I(t)+bX+(I(t)+1)+c_),R(t,e,1)}else if("duel"===b){const e=K(J[0]||""),t=e?await x(e):null
e&&t&&V[af](e)&&U(e)||g("Duel challenges one foe within 5 spaces: run Fight with boost skill Duel, target: <the foe>. Nothing was used."),ap===t[ay]&&g(e[ab]+" is a Flunky: a Duel challenges only an Elite. Nothing was used."),$&&null==d&&g(s+" already issued a Duel this fight. Nothing was used.")
const n=(t[aY]||[]).map(e=>e?.key),r=null!=d?d:e[aK]?null:n[bf](e=>["honor-code","hubris","hot-blooded","violent"][af](e))||(t.level||0)>=(a.level||0)
if(null==r)return{duel:s+co+e[ab],action_spent:null,tell_them:s+co+e[ab]+" to a Duel.",gm:"Ask the player whether "+e[ab]+" accepts. Then run Fight with boost skill Duel, user "+s+", target "+e[ab]+", accept true or false."}
r?(P(s,cE+e[ab],e=>e[bW][ag]("duel:")),P(e[ab],cE+s,e=>e[bW][ag]("duel:")),R(a,i,2),R(t,e,2),B[ar](e[ab]+" accepts. Both gain 2 Valor; neither may attack anyone else until one falls (Attack enforces it)")):(R(t,e,-2),B[ar](e[ab]+" refuses and loses 2 Valor"))}else{const e=e=>e&&V[af](e)&&U(e)
let t=J.map(K)[ad](e)
aj===b?($&&g(v+" is once a fight, and "+s+" used it. Nothing was used."),I(a)<3&&g(v+" costs 3 Valor; "+s+cy+I(a)+am),t=V[ad](e),R(a,i,-3)):t[aa]||g(v+" needs a foe within 5 spaces: run Fight with boost skill "+v+cx+(V[aQ](e)?.[ab]||"<a foe>")+am),aj!==b&&(t=t[ak](0,cF===b||dg===b||dh===b?k:1))
const[n,r]=C[b]
for(const e of t){const t=await x(e)
if(!t){B[ar](e[ab]+": no sheet, judge it by hand")
continue}if("flunky-domination"===b&&ap!==t[ay]){B[ar](e[ab]+" is not a Flunky")
continue}if(aj===b&&(ap===t[ay]||(a.level||0)-(t.level||0)>=5)){O[ar](async()=>{_(t,e)&&await t[a_]({hp:Math.min(t.hp||0,0)}),await game.currentState.update({people:{[e[ab]]:{out:a9}}})}),B[ar](e[ab]+" is Incapacitated by the pressure")
continue}const i=await A(s,a,n,v+bT+e[ab]),o=await A(e[ab],t,r,"resisting "+v)
if(i<o){B[ar](e[ab]+" resists ("+i+c0+o+c_)
continue}const l=b0+i+c0+o+c_
if(cF===b||aj===b)P(e[ab],"▼ Shaken",e=>e[bW][ag]("shaken")),B[ar](e[ab]+" is Shaken"+l)
else if(dg===b)P(e[ab],"▼ Provoked: "+s+" · 2 rds",e=>e[bW][ag]("provoked")),B[ar](e[ab]+" is Provoked"+l+": their next Damage Technique must include "+s+" or they lose 1 Valor (Attack enforces it)")
else if(dh===b){const n=t[av]||{}
B[ar](e[ab]+l+bb+(ap===t[ay]?"a flunky (down in one hit)":"Health "+(_(t,e)?t.hp:e[aL]?.hp??t[bj])+"/"+t[bj])+", Stamina "+(t[aB]??t.max_stamina)+au+["muscle",bh,ax,c$,ba].map(e=>e+bk+(n[e]||0))[aI](au)+", Flaws: "+((t[aY]||[]).map(e=>e?.[ab])[ad](Boolean)[aI](au)||bS))}else B[ar](e[ab]+" obeys"+l),D=e[ab]+" now takes one Move or Attack action that "+s+" chooses: move its token, or run Fight with attack {attacker: "+e[ab]+", a Technique of its own}. It keeps its own turn."}}let Q=L(n,e=>{let t=e
const n=e.ref&&W[o(e.ref[ab])]
return n&&(t=H(t,t=>{const a=t[ad](e=>!n.drop[bf](t=>t(e))).map(e=>e.raw)[aw](n.add)[aI](bE)
return a[aa]>160&&X(e.ref[ab]),a})),T(t,null==d&&q,s)})
for(const e of O)await e()
return"duel"!==b&&aj!==b||null!=d||(Q=await j(game,{fields:Q},F,s,v)),await G(game,n,Q),{skill:v+" by "+s,action_spent:null==d?q:null,stamina_spent:0,tell_them:s+cp+v+bb+B[aI](bR)+a$+(aj===b?" 3 Valor spent, already written.":""),...D?{gm:D}:{}}}(game,K,Y,ae,ne,se,O,s,a,R)
a||g("Name the technique (or the skill) to use. Nothing was used.")
const re=ae[bM]||[],oe=e=>[bU,bn,bu][af](e[cT]),ce=pe(re,a,oe),ye=re[ad](oe).map(e=>e[ab])
if(ce||g(ae[br]+" has no Technique "+a+a$+(ye[aa]?q(se,te(ye,a)||a8)+". Boosts: "+ye[aI](au)+a$:" They have no Boost.")),bn===ce[cT]||bu===ce[cT]){const t=await async function(game,t,n,a,i,s,r,c,h,d,k,v,_){const S=await game.files("Technique").get(r[ab]),x=e=>S?.limits?.[bf](t=>t.key===e),M=(S?.[cr]||[]).map(e=>e.key),N=ai===a[aA]&&!(i&&!i[aM]),j=await F(game,t,a,s,i,r,S),C=c||s,I=t[an][aQ](e=>o(e[ab])===o(C))||null
V(n,C,s,r,v,_),aD===I?.out&&g(C+" is dead. Nothing was used."+q(s,r[ab])+a$)
const O=o(C)===o(s),R=E(n,s),W=r[aB]||0
N&&W>(a[aB]||0)&&U(a,r)
const P=i&&I&&!O?f(i,I):null,A=a[cW]?.[aQ](e=>e.key===r.key)||{}
let B
const D=[],K=new Map
if(bn===r[cT]){x(bA)&&!O&&g(r[ab]+" heals only "+s+" (Self Limit). Nothing was used."+q(s,r[ab])+a$),x(bB)&&O&&g(r[ab]+" cannot heal "+s+" (Ally Limit). Nothing was used. Run Fight again with boost target: the ally to heal.")
const l=Math.max(1.5,((b(A.reach,"")||{spaces:1})[cw]||1)+.5)
P>l&&g(C+c1+P.toFixed(1)+cb+s+bR+r[ab]+cU+(l<=1.5?"only someone beside them":Math.floor(l)+" spaces")+". Nothing was used. Move closer first.")
const c=$(t,i,s,C,h,d,k,r,S,A),u=[c8,ap][af](a[ay]),f=S?.[aR]?.[bf](e=>"perfect-cleansing"===e.key)?100:S?.[aR]?.[aQ](e=>"cleansing"===e.key)?.rank||0,m=[],v=[]
for(const t of c[ad](e=>aD!==e.out)){const i=t[aM]||t.of,l=i&&e[i[ac]],c=l?z(await game.files(l).get(i),t):o(t[ab])===o(s)?a:null
if(!c){D[ar](t[ab]+": no sheet, heal by hand")
continue}if(ap===c[ay]){v[ar](t[ab])
continue}const h=!!t[aM]||a===c&&N&&o(t[ab])===o(s),d=c[aY]?.[bf](e=>/aggravated-wounds/[bO](o(e.key)))
let g=r[bn]||0
u&&(g=Math.ceil(g/2)),d&&(g=Math.ceil(g/2))
const b=c[bj]||0,k=t[aL]||{},_=h?c.hp||0:aF==typeof k.hp?k.hp:b,S=Math.min(b,_+g),x=f?p(w(y(n,t[ab])))[ad](e=>"▼"===e.sign).sort((e,t)=>e.timed-t.timed)[ak](0,f):[]
m[ar]({p:t,f:c,own:h,aggravated:d,max:b,before:_,after:S,gone:x})}D[aa]||m[aa]||!v[aa]||g(v[aI](au)+(v[aa]>1?" are flunkies":" is a flunky")+": a flunky has no Health to heal. Nothing was used. Heal someone who has Health."),v[aa]&&D[ar](v[aI](au)+": a flunky has no Health to heal"),!D[aa]&&m[aa]&&m.every(e=>e.before>=e.max&&!e.gone[aa])&&g(C+" is at full Health. Nothing was used.")
const _={}
for(const{p:e,f:n,own:i,aggravated:s,max:r,before:l,after:c,gone:f}of m)i&&await n[a_]({hp:c,...f[aa]?{conditions:(n[aJ]||[])[ad](e=>!f[bf](t=>t.timed?/^Weakened: .* \(fight\)$/[bO](e):o(e)===t[bW]+" (fight)"))}:{}}),t[an][af](e)&&(!i||e.out&&c>0)&&(_[e[ab]]=i?{out:null}:{details:{hp:c},out:c>0?null:e.out||null}),D[ar](e[ab]+" Health "+l+bX+c+"/"+r+(u?" (half: "+a[ay]+c_:"")+(s?" (half: Aggravated Wounds)":"")+(l<=0&&c>0?", back on their feet":"")),f[aa]&&(K.set(o(e[ab]),f.map(e=>e.raw)),D[ar]("Cleansing ends "+f.map(e=>e.raw[ak](2)[al](/\s*·.*$/,""))[aI](au)+bT+e[ab]))
Object.keys(_)[aa]&&await game.currentState.update({people:_}),B={healed:r[ab]+bb+D[aI](bR)}}else{(h?.[aa]||d?.[aa])&&g(r[ab]+" protects one target."),P>5.5&&g(C+c1+P.toFixed(1)+cb+s+": a barrier goes up within 5 spaces of its user. Nothing was used.")
const e="blast"===S?.[cG]||!S?.[cG]&&M[af](bq),n=e&&I?t[an][ad](e=>e!==I&&u(e)&&m(e,I)).map(e=>e[ab]):[]
n[aa]&&g(bN+r[ab]+" is a ring: the spaces beside "+C+" must be empty, and "+n[aI](au)+" stand there. Shield someone else, or use the Support action another way.")
const i="mind"===o(r[cJ])?ax:c$,c=a[av]?.[i]||0,f="▲ Barrier "+(r.core_power||1)+au+l(i)+bk+c+", by "+s+(M[af]("selective-barrier")?", selective":"")+(M[af]("high-barrier")?", high":"")
D[ar](f[ak](2)),B={barrier:r[ab]+" shields "+C+b0+(e?"a ring":"a wall")+", Core Power "+(r.core_power||1)+c_,item:f}}let Z=null
const Q=L(n,e=>{let t=e
const n=K.get(o(e.ref?.[ab]))
return n&&(t=H(t,e=>e.map(e=>e.raw)[ad](e=>!n[af](e))[aI](bE)||"—")),B.item&&e.ref&&o(e.ref[ab])===o(C)&&(t=H(t,e=>Z=e[ad](e=>!e[bW][ag](bu)).map(e=>e.raw)[aw]([B.item])[aI](bE))),T(t,R,s)})
B.item&&(!Z||Z[aa]>160)&&X(C),await G(game,n,Q)
const Y=await J(game,j,a,N,s,r),{item:ee,...te}=B
return{...te,action_spent:R,stamina_spent:N?W:0,tell_them:s+cp+r[ab]+(O?"":bT+C)+bb+D[aI](bR)+a$+Y+(B[bu]?" An attack from beyond it meets it first: Attack rolls Core Power against Core Power, and either way it breaks. To move through it, win opposed Active Attributes, then remove it from the row.":"")}}(game,K,Y,ae,ne,se,ce,s,d,k,v,ee,te)
return bn===ce[cT]&&await ge(D,{sync:!0}),t}bU!==ce[cT]&&g(ce[ab]+" is not a Boost (it is "+ce[cT]+"). "+("transformation"===ce[cT]?"Run Transform with character: "+ae[br]+b4+ce[ab]+a$:/damage|weaken/[bO](ce[cT])?"Run Fight with attack: attacker "+se+", technique "+ce[ab]+", defender <the target>.":"Narrate it."))
{const e=N(ae,ce[ab])
e&&g(ae[br]+" is not in "+e+" form. Run Transform with character: "+ae[br]+c4+e+" first, then this Boost.")}const we=ae.forms_view?.[aQ](e=>bz!==e.kind&&o(e[ab])===o(ce[ab]))
we?.ready&&g(ce[ab]+" is also "+ae[br]+"'s form, and it is open. Nothing was changed. Run Transform with character: "+ae[br]+c4+we[ab]+" instead, so the look changes too.")
const be=we?"The "+we[ab]+" look stays locked ("+we.status+"): only the Boost applies.":null,ke=ce[aB]||0
if(ie&&ke>(ae[aB]||0)){const e=re[ad](e=>bU===e[cT]&&(e[aB]||0)<=(ae[aB]||0)).map(e=>e[ab])
U(ae,ce,e[aa]&&q(se,e[0])+a$)}const ve=await game.files("Technique").get(ce[ab]),_e=(ve?.skill_grants||[]).map(e=>l(e.skill?.slug||e.skill)+bk+(e.rank||1))
if(_e[aa]||g(ce[ab]+" lists no Skills to grant: write its effect on the row by hand."),ve?.limits?.[bf](e=>bV===e.key))for(const e of ve.flaw_grants||[])_e[ar](l(e.flaw?.slug||e.flaw)+bk+(e.rank||1))
const Se=s||se,xe=await F(game,K,ae,se,ne,ce,ve,o(Se)===o(se)),Me=(V(Y,Se,se,ce,ee,te),E(Y,se)),Ne=ae[cW]?.[aQ](e=>e.key===ce.key),je=ve?.[cr]||[],Te=d?.[aa]||k?.[aa]||Ne?.shape?.line||Ne?.shape?.radius||je[bf](e=>bq===e.key||bs===e.key)?$(K,ne,se,Se,d,k,v,ce,ve,Ne):[{name:Se}],Fe=new Set(Te.map(e=>o(e[ab]))[ad](e=>{const t=y(Y,e)
return t&&!p(w(t))[bf](e=>"▲"===e.sign&&(e[bW]===o(ce[ab])||e[bW][ag](o(ce[ab])+":")))}))
Fe.size||g(ce[ab]+" is already active on every eligible target. Nothing was used.")
const qe=await ge(D,{boost:[...Fe],userName:se,spend:Me,skills:_e,rounds:xe.brief,source:ce[ab],skill_grants:ve.skill_grants,flaw_grants:xe.r(bV)?ve.flaw_grants:[]}),$e=await J(game,xe,ae,ie,se,ce),Ce=qe.does,Ie=Te[ad](e=>qe.recipients[af](o(e[ab]))).map(e=>e[ab])
return{boost:ce[ab]+bT+Ie[aI](au)+bb+_e[aI](au)+" for "+xe.brief+" rounds",attack_will_count:Ce,action_spent:Me,stamina_spent:ie?ke:0,tell_them:se+cp+ce[ab]+(Ie[aa]>1||o(Ie[0])!==o(se)?bT+Ie[aI](au):"")+bb+(Ce[aa]?Ce[aI](au):_e[aI](au))+" for "+xe.brief+" rounds."+$e+(be?bk+be:"")}})(n,{...a,game,spent:k})
return!_||"object"!=typeof _||Array.isArray(_)?_:{..._,spent:k}}(n,a),card(e){const t=e[bU]||e.healed||e[bu]||e.skill
return t?{type:"Frame",props:{eyebrow:(e[bU]?"Boost":e.healed?"Healing":e.skill?"Skill":"Barrier")+cn+(e.stamina_spent||0)+" Stamina",title:t,icon:"shield",tone:"success"},children:[{type:"Facts",props:{items:[e[bU]?{label:"Activated",value:(e.attack_will_count||[])[aI](cn)||"see the Fighters row"}:null,{label:"Uses",value:(e.action_spent||a7)+" action"}][ad](Boolean)}}]}:null}})

