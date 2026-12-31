// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-717bcff909bb","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ac="name",ad="fileTypeSlug",af="filter",ag="includes",ah="startsWith",ai="referenceId",aj="character",ak="conquerors-pressure",al="slice",am="people",an="replace",ao=". Nothing was used.",ap="toLowerCase",aq="concat",ar="flunky",au="$referenceId",av="push",aw=", ",ay="active_attributes",az="intuition",aA="npc_type",aB="ammunition-limit",aC="$fileTypeSlug",aD="stamina",aE="damage_type",aF="dead",aG="place",aH="number",aI="cooldown-limit",aJ="fight",aK="file",aL="join",aM="find",aN="conditions",aO="isPlayer",aP="marks",aQ="details",aR="lightning",aS="down (a flunky goes down in one hit)",aT="No Character or Monster file called ",aU="neutral",aV="variant_modifiers",aW=" Run Fight again with boost user: ",aX="stringify",aY="fields",aZ="effect",a$="findIndex",a_="escaped",a0="label",a1="flaw_files",a2="Run Fight again.",a3=".",a4="update",a5="damage_profile",a6="enemy",a7="attack_profile",a8="split",a9="some",ba="text-2xl font-serif font-bold",bb="movement-limit",bc="Support",bd="<one of these>",bf="down",bg="resolve",bh=": ",bi="Scene end held",bj="distances",bk="defense_roll_bonus",bl="dexterity",bm="max_hp",bn=" ",bo="resistance",bp="healing",bq="set-up-limit",br="chain-attack",bs="blast-radius",bt="$name",bu="line-attack",bv="electrified",bw="barrier",bz="skill_files",bA="fromEntries",bB="text-sm",bC="base",bD="self-limit",bE="ally-limit",bF="font-serif font-bold",bG="test",bH="Lessons from defeat",bI=" | ",bJ="entries",bK="reload",bL="Attack",bM="string",bN="has seen is full: ",bO="npc",bP="broken",bQ="Character",bR="Scene end",bS="technique_view",bT="Nothing was used. ",bU="round",bV="Promoted",bW="ally",bX="Fighters",bY="; ",bZ="none",b$=" on ",b_="boost",b0="grant-flaw-limit",b1="body",b2=" → ",b3="Effects",b4="Ultimates used",b5="tornado",b6=" (",b7="#fcd34d",b8="#3a2414",b9=", technique: ",ca="spaces",cb="defense",cc="immune to all",cd="; real name: ",cf="enemies",cg="counterattack",ch=" spaces from ",ci="target",cj="reload-limit",ck="trackers",cl=". Fighters: ",cm=" -> ",cn="Field Effect",co="ablaze",cp="person",cq="weaken",cr="rangedReduction",cs=" · ",ct=" challenges ",cu=" uses ",cv="count",cw="modifiers",cx="devil-fruit",cy="rush-attack",cz="worthy foes",cA="penalty",cB="health_increment",cC=", target: ",cD=" has ",cE="(^|[^a-z])",cF="([^a-z]|$)",cG="level",cH="Meter",cI="facts",cJ="Scene cast",cK="Story foes",cL="▲ Duel: ",cM="intimidate",cN="free_barrier_shape",cO="exec",cP="square",cQ="splice",cR="attribute",cS="indexOf",cT="immune to",cU="settled",cV="Defeated ",cW="hidden",cX="win",cY="run_again",cZ="tell_them",c$="core",c_=" reaches ",c0="immune",c1="technique_reach",c2="value",c3="Fight ID",c4="trait_free_mods",c5="aura",c6=")",c7=" vs ",c8=" is ",c9="heard of",da="captured",db=", form: ",dc="records",dd="text",df="valor",dg="soldier",dh="total",di=" damage",dj="#9aa0ad",dk="Watched",dl="Reserves",dm="bonus",dn="provoke",dp="size-up"
const e={character:"Character",monster:"Monster"},t=e=>{const t=/^([A-Z]+)(\d+)/[cO](e&&e[cP]||"")
return t?[t[1][a8]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let n=0
const a=e=>/^f/i[bG](e)?6.56:/^km/i[bG](e)?.002:2
async function i(game){const e=JSON.parse(JSON[aX](await game.currentState.get())),t=e.map&&e.map.grid&&e.map.grid[cP]
return n=t&&t[c2]?a(t.unit):0,e}function s(e,a,i){if(n)return e/n
const s=t(a),r=t(i),o=s&&r?Math.hypot(s[0]-r[0],s[1]-r[1]):0,l=o>=2?e/o:1.5
return l>=3.3?e/6.56:l<.2?500*e:e/2}const r={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},o=e=>String(e??"")[ap](),l=e=>String(e||"")[a8]("-").map(e=>e[al](0,1).toUpperCase()+e[al](1))[aL](bn),c=e=>e?e[aO]?bW:e.side||aU:aU,u=e=>Boolean(e)&&!e.out
function f(e,t){if(!e||!t||e===t||!e[bj])return null
let n=e[bj][t[ac]]
if(aH!=typeof n){const a=Object.keys(e[bj])[aM](e=>o(e)===o(t[ac]))
n=a?e[bj][a]:null}return aH==typeof n?s(n,e,t):null}const m=(e,t)=>{const n=f(e,t)
return null!=n&&n<=1.5},h=(e,t)=>aU===c(t)?[]:e[am][af](e=>e!==t&&u(e)&&aU!==c(e)&&c(e)!==c(t))
function d(e,n,a,i,s,r,o){const l=t(e),c=t(n),u=t(a)
if(l&&c&&u&&i){const e=[c[0]-l[0],c[1]-l[1]],t=[u[0]-l[0],u[1]-l[1]],n=Math.hypot(e[0],e[1])
if(n)return[(t[0]*e[0]+t[1]*e[1])/n/n*i,Math.abs(t[0]*e[1]-t[1]*e[0])/n*(o||i/n)]}if(!i||null==s||null==r)return null
const f=(s*s+i*i-r*r)/(2*i)
return[f,Math.sqrt(Math.max(0,s*s-f*f))]}function p(e){return e&&"—"!==String(e).trim()?String(e)[a8](bI).map(e=>e.trim())[af](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",n=(t?e[al](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[bG](n),body:o(n[an](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}const g=e=>{throw new Error(e)},y=(e,t)=>{const n=e?.[aY][aM](e=>dc===e.kind&&bX===e[a0])
return n?.[bJ]?.[aM](e=>o(e.ref?.[ac])===o(t))||null},w=e=>{const t=e&&e[aY][aM](e=>dd===e.kind&&b3===e[a0])
return t?t[dd]:""}
function b(e,t){const n=o(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cO](n)
return t?Number(t[1]):0},i=Number((/(\d+)/[cO](o(t))||[0,0])[1])
if(n[ah]("line")){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[ah]("centred"))return{spaces:a(/up to (\d+)/)+i,ranged:!0,area:!0}
if(n[ah]("adjacent"))return{spaces:1+i,ranged:!1,area:i>0||n[ag]("area")}
if(n[ah]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const s=a(/^(\d+)\s*spaces?/)
return s?{spaces:s,ranged:s>1,area:!1}:{spaces:1,ranged:!1,area:!1}}function k(e){for(const n of e[am])for(const a of e[am]){const e=n!==a&&n[bj]?n[bj][a[ac]]:null,i=t(n),r=t(a),o=i&&r?Math.hypot(i[0]-r[0],i[1]-r[1]):0
if(aH==typeof e&&o>=2)return s(e,n,a)/o}return null}const v="Moves used"
async function _(game,e){const t=(e=>e?.[aM](e=>c3===e[a0])?.[dd]||"legacy")(e),n=(await O(game))?.[aJ]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}async function S(game,e){const t=B(e)?.[aY]||[],n=e=>t[aM](t=>t[a0]===e)?.items||[],a=n(v)
return n(b4)[aq](a[aa]>=16?(await _(game,t)).rows:[],a).flatMap(({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cO](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}function x(e,n){const a=B(e)?.[aY][aM](e=>"Last player end"===e[a0]),[,i,s]=String(a?.[dd]||"")[a8]("|"),r=t({square:s}),o=t(n),l=k(e)
return n&&i===n[ac]&&r&&o&&l?Math.hypot(r[0]-o[0],r[1]-o[1])*l:null}const M=(e,t)=>{const n=t=>((e||[])[aM](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[bm]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[cB]||0)},N=(e,t)=>{const n=e.forms?.[aM](e=>e?.key&&bC!==e.key&&e[ac]&&o(t)[ag](o(e[ac])))
return n&&n.key!==(e.active_form||bC)&&n[ac]}
function j(game,e,t,n,a){return async function(game,e,t){const n=e[aM](e=>e[a0]===v)||e[aM](e=>b4===e[a0]),a=(n?.items||[])[aq](t)
if(a[aa]>16){const{id:t,rows:n}=await _(game,e),i=a[cQ](0,a[aa]-16)
await P(game,aJ,"moves",{id:t,rows:n[aq](i)})}const i={kind:"list",label:v,hidden:!0,items:a}
return n?e.map(e=>e===n?i:e):[...e,i]}(game,e[aY],{text:"R"+t+bn+n+" → support: "+a,state:"done"})}function T(e,t,n){return t&&e.ref&&o(e.ref[ac])===o(n)?{...e,fields:e[aY].map(e=>cv===e.kind&&e[a0]===t?{...e,value:Math.max(0,(e[c2]||0)-1)}:e)}:e}async function F(game,e,t,n,a,i,s,r){const l=s?.limits||[],c=e=>l[aM](t=>t.key===e)?.rank||0,u=await game.currentState.turnOrder(),f=u?.[bU]||1,m=B(e),h=Z(m),d=(await S(game,e))[af](e=>o(e.by)===o(n)),b=Math.max(-1,...d[af](e=>e.move===i[ac]&&bK!==e.at).map(e=>e[bU])),k=function(e,t,n){const a=t=>(e||[])[aM](e=>e.key===t),i=e=>(a(e)||{}).rank||0,s=t.hp||0,r=t[bm]||0,l=i("valor-limit")||i("ultimate-valor-limit")
if(l&&l>(t[df]||0))return"Needs Valor "+l+" (has "+(t[df]||0)+")."
if(i("vitality-limit")&&s<=(t.critical_health_threshold??Math[bU](.4*r)))return"Cannot be used at Critical Health."
if(i("injury-limit")&&s>r-(t[cB]||Math[bU](r/5)))return"Only after losing a fifth of their Health."
if(M(e,t)&&s<=M(e,t))return"Costs "+M(e,t)+" Health (has "+s+")."
const c=a("form-limit"),u=o(t.active_form||bC)
if(c&&(c[ci]?o(c[ci])!==u:bC===u))return"Only in "+(c[ci]||"a transformed")+" form."
if(!n)return null
const f=(n.mine||[])[af](e=>o(e.move)===o(n[ac])&&"charge"!==e.at),m=new Set(f[af](e=>bK!==e.at).map(e=>e[bU])).size,h=f[af](e=>bK===e.at)[aa]+(t.scene_state?.card_marks||[])[af](e=>e==="reload:"+n.fid+":"+o(n[ac]))[aa]
if(i(aB)&&m>=4-i(aB))return"Out of ammunition: "+(4-i(aB))+" uses a fight."
if(i(cj)&&m>h)return"Reload it first: a Support action."
if(i(bq)&&(n[bU]||1)<=i(bq))return"Usable from round "+(i(bq)+1)+a3
const d=a("sequence-limit"),p=(n.mine||[])[af](e=>bK!==e.at&&"charge"!==e.at).map(e=>o(e.move))
return d&&d[ci]&&Math.max(-1,...p.map((e,t)=>e.endsWith(o(d[ci]))?t:-1))<=p.lastIndexOf(o(n[ac]))?"Use "+d[ci]+" first (Combo).":!i("airborne-limit")&&!i("drop-limit")||n.flying?i("immobile-limit")&&n.moved>.5?"Not after moving this turn (Immobile).":i(bb)&&null!=n.moved&&n.moved+.5<i(bb)?"Move "+i(bb)+" spaces first (Run-up).":null:"Only while Flying."}(l,t,{name:i[ac],round:f,fid:h,mine:d,moved:a?x(e,a):null,flying:p(w(y(m,n)))[a9](e=>e[b1][ah]("flying"))})||(c(aI)&&b>=0&&f>b&&f-b<=c(aI)?"on Cooldown until round "+(b+c(aI)+1)+a3:!1===r&&c(bD)?"it works on "+n+" alone (Self Only).":!0===r&&c(bE)?"it never works on "+n+" (Allies Only).":null)
return k&&g(n+" cannot use "+i[ac]+" now: "+k+" Nothing was used."),{lim:l,r:c,round:f,brief:c("temporary-limit")?2:3}}const q=(e,t)=>aW+e+b9+t
function $(e,t,n,a,i,s,r,l,m,h){const p=[...m?.[cw]||[],...m?.[aV]||[]],y=e=>{const t=p[aM](t=>t.key===e)
return t?.rank||+!(!t&&!l[c4]?.[ag](e))},w=(m?.limits||[])[aq](m?.variant_limits||[]),k=e=>w[a9](t=>t.key===e),v=y("multiple-targets"),_=h?.shape?.[cv]??1+v+(v&&"agility"===o(l[cR])?1:0)
s||1!==_||!y(br)||y(bu)||(s=i,i=null)
const S=[a,...i||[]];(S[aa]>_||new Set(S[aq](s||[]).map(o)).size!==S[aa]+(s?.[aa]||0))&&g(l[ac]+" takes up to "+_+" distinct targets before Chain."),s?.[aa]>y(br)&&g(l[ac]+" only allows "+y(br)+" Chain leaps.")
const x=h?.shape?.radius||y(bs),M=h?.shape?.line||y(bu),N=h?.[ca]??b(h?.reach,"")?.[ca]??1,j=Math.max(1.5,N-(M?0:x)+.5),T=e=>o(e)===o(n)?!k(bE):!k(bD),F=S[aa]>1||x||M,q=S.map(n=>{T(n)||g(l[ac]+" cannot affect "+n+" within its Limits.")
const a=e[am][aM](e=>o(e[ac])===o(n))
return!a&&F&&g(n+" is not in this fight."),a&&t&&(f(t,a)??0)>j&&g(n+" is out of reach of "+l[ac]+". Move closer first."),a||{name:n}}),$=new Map(q.map(e=>[o(e[ac]),e]))
let C=q[0]
for(const t of s||[]){const n=e[am][aM](e=>o(e[ac])===o(t));(!n||!T(t)||(f(C,n)??0)>j)&&g(l[ac]+" cannot leap to "+t+". Choose a target in reach of "+C[ac]+a3),$.set(o(n[ac]),n),C=n}if(x||M)for(const n of e[am])u(n)&&aU!==c(n)&&T(n[ac])&&q[a9](a=>{const i=f(a,n)
if(!M&&x&&null!=i&&i<=x+.5)return!0
if(!M||null==i||!t)return!1
const s=f(t,a),r=s&&d(t,a,n,s,f(t,n),i,ce(e))
if(!r)return!1
const o="away"===h?.shape?.from?Math.max(0,s-M):0,l="away"===h?.shape?.from?s+.5:j
return r[0]>=o&&r[0]<=l&&r[1]<=x+.5+1e-6})&&$.set(o(n[ac]),n)
const I=new Set((y("smart-area-of-effect")&&r||[]).map(o)),O=[...$.values()][af](e=>!I.has(o(e[ac])))
return O[aa]||g("Everyone in the area was spared. Nothing was used."),O}const C={intimidate:[["aura","resolve"],["aura","resolve"]],provoke:[["resolve"],["resolve"]],"size-up":[["intuition"],["intuition","resolve"]],"flunky-domination":[["aura","intuition","resolve"],["aura","intuition","resolve"]],inspire:null,duel:null,counterattack:null,"conquerors-pressure":[["aura"],["resolve"]],"called-shot":null,cover:null},I="Script Memory",O=async(game,e)=>await game.files(I).get(I)||(e?await game.files(I).create({name:I,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),R=async(game,e,t)=>{const n=await O(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[aX](a))}
async function P(game,e,t,n){const a=await O(game,!0),i={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in i))return
delete i[t]}else i[t]=n
await a[a4]({[e]:i})}const W=(game,e)=>R(game,aP,e),A="Valor combat",B=e=>(e&&e[ck]||[])[aM](e=>e[ac]===A)
function D(e,t){const n=t?.[aQ],a=n?.leader,i={}
if(a>0&&ar===e?.[aA]){const e=Math.ceil(a/5)
Object.assign(i,{npc_type:dg,max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[aK]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){i.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[a8](aw))if(t){const[e,n]=t[a8](bn)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
i[bz]=t("Fight skills",e[bz]),i[a1]=t("Fight flaws",e[a1]),i[cb]=n["Fight Defense"]??e[cb],i[bo]=n["Fight Resistance"]??e[bo],i.move=n["Fight Move"]??e.move,i[bk]=(e[bk]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(i)[aa]?Object.create(e,Object[bA](Object[bJ](i).map(([e,t])=>[e,{value:t}]))):e}const E=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/
function L(e,t,n){const a=y(e,t),i=e=>a?.[aY][aM](t=>cv===t.kind&&t[a0]===e)?.[c2],s=!n&&i(bc)?bc:i(bL)?bL:null
return a&&!s&&g(t+" has no "+(n?"":"Support or ")+"Attack action left this turn. Nothing was used. Try again on their next turn."),s}const z=(e,t)=>e[aY].map(e=>dc!==e.kind||bX!==e[a0]?e:{...e,entries:(e[bJ]||[]).map(t)}),H=(e,t)=>({...e,fields:e[aY].map(e=>dd!==e.kind||b3!==e[a0]?e:{...e,text:t(p(e[dd]))})}),V=(e,t,n,a,i,s)=>{return y(e,t)||g((r=t,o=n,l=a[ac],c=i,u=s(i,t),r+" has no Fighters row."+q(o,l)+cC+(u||bd)+cl+c[aL](aw)+a3))
var r,o,l,c,u},U=(e,t,n)=>g(e[bt]+cD+(e[aD]||0)+" Stamina; "+t[ac]+" costs "+t[aD]+ao+(n||" Use the Support action another way.")),J=async(game,e,t,n,a,s)=>(n&&s[aD]&&await t[a4]({stamina:(t[aD]||0)-s[aD]}),async function(game,e,t,n,a,s){const r=M(e.lim,t),o=e.r("valor-consumption-limit"),l={},c=[]
r&&c[av]("Pays Health: "+a+" pays "+r+(n?", already written.":": lower it on their row.")),r&&n&&(l.hp=(t.hp||0)-r),o&&(l[df]=Math.max(-10,(t[df]||0)-o),c[av]("Burns Valor: "+o+" Valor, already written.")),Object.keys(l)[aa]&&await t[a4](l)
const u=[aB,cj,aI][a9](e.r)&&B(await i(game))
if(u){const{name:t,...n}=u,i=await j(game,u,e[bU],a,s[ac])
await game.currentState.update({trackers:{[A]:{...n,fields:i}}})}return c[aa]?bn+c[aL](bn):""}(game,e,t,n,a,s)),X=e=>g(e+"'s Effects row is full: clear what has ended, then run this again."),G=(game,{name:e,...t},n)=>game.currentState.update({trackers:{"Valor combat":{...t,fields:n}}})
async function K(game,e,t,n){const a=B(e),i=[][aq](t||[]),s={},r=a&&i[aa]&&await W(game,bV)||{},o=i[aa]?i[af](e=>!r[e])[aa]:1
if(a){const{name:e,...t}=a
s[ck]={[A]:{...t,fields:a[aY].map(e=>cv===e.kind&&"Flunkies standing"===e[a0]?{...e,value:Math.max(0,(e[c2]||0)-o)}:e)}}}return i[aa]&&(s[am]=Object[bA](i.map(e=>[e,{out:n?aF:bf}]))),(s[ck]||s[am])&&await game.currentState.update(s),a}const Z=e=>e?.[aY][aM](e=>c3===e[a0])?.[dd]||"legacy",Q=(()=>{const t={wet:1,flammable:1,icy:2,electrified:3},n={wet:[bl,az,bg],flammable:[bl,az,bg],icy:[bl,az,bg],electrified:[c5,az,bg]}
function a(e,t){const n=String(e||"")[ap]()[a8](/(?<=\.)\s+/),a=e=>new RegExp(cE+t+cF,"i")[bG]((e=>e[al](0,e[cS](":")>0?e[cS](":"):e[aa]))(e))
return!n[a9](e=>e[ah]("hit normally by")&&a(e))&&n[a9](e=>e[ah](cT)&&(e[ah](cc)||a(e)))}const s=async(game,e)=>await game.files("Character").get(e)||await game.files("Monster").get(e),r=e=>(e[am]||[])[af](e=>!e.out).map(e=>e[ac])[aL](aw)
async function l({weather:e,intensity:t,abundance:n,people:o},game,l,c){const u=Date.now(),f="Run Fight again with field weather: "+e+", intensity: "+t+(aR===e?", abundance: "+(n||"<1-10>"):"")
o&&o[aa]||(b5===e&&g("Name who the tornado passes over. "+f+", people: [{name: <who>}]. In the scene: "+r(l)+a3),(o=(l[am]||[])[af](e=>!e.out&&(e[aK]||e.of)).map(e=>e.of?{name:e[ac],of:e.of[ac]||e.of[ai]}:{name:e[ac]}))[aa]||g("Nobody in the scene has a file. "+f+", people: [{name: <who>, of: <their file>}].")),aR!==e||n||g("A Lightning Storm needs its Abundance. "+f+a3)
const m=[],h=[],d=(e,t,n,a)=>m[av](e+") HP "+t+cm+n+(n<=0?b6+a+c6:""))
let p=0,y=0
for(;y<o[aa]&&Date.now()-u+p<1800;y++){const i=o[y],r=Date.now()
if(l[am][a9](e=>e[ac]===i[ac]&&aF===e.out)){m[av](i[ac]+" is already dead.")
continue}const c=i.of||i[ac],u=await s(game,c)
if(p=Math.max(p,Date.now()-r),!u){m[av](i[ac]+": no Character or Monster file, skipped (give of: <its file>)")
continue}let f=0,g=""
if(aR===e){const e=await game.roll("1d10",{reason:i[ac]+": lightning (struck on "+n+" or less)"})
if(e[dh]>n){m[av](i[ac]+" rolled "+e[dh]+": not struck")
continue}if(a(u[a5],aR)){m[av](i[ac]+" is struck but unharmed (immune to lightning)")
continue}f=Math.max(0,30+10*t-(u[bo]||0)),g="struck"}else if(b5===e){if(a(u[a5],"wind")){m[av](i[ac]+" is unharmed (immune to wind)")
continue}f=Math.max(0,50+10*t-(u[cb]||0)),g=b5}else f=5+t,g=e
if(i.of||aj!==u[aC]){const e=l[am][aM](e=>e[ac][ap]()===i[ac][ap]())
if(!e){m[av](i[ac]+' is not in the scene: nothing written (bring them in with update(), then run Fight again with field people: [{name: "'+i[ac]+'"}])')
continue}if(ar===D(u,e)[aA]){f>0&&h[av](e[ac]),m[av](i[ac]+b6+g+") "+(f>0?aS:"unharmed"))
continue}const t=e&&aH==typeof e[aQ].hp?e[aQ].hp:u[bm]||0,n=t-f
e&&await game.currentState.update({people:{[e[ac]]:{details:{hp:n},out:n<=0?e.out||bf:null}}}),d(i[ac]+b6+g,t,n,bf)}else{const e=u.hp||0,t=Math.max(-(u[bm]||0),e-f)
await u[a4]({hp:t}),d(i[ac]+b6+g,e,t,"Incapacitated")}}h[aa]&&await K(game,await i(game),h)
const w=o[al](y)
return(w[aa]||c)&&await((game,e,t)=>P(game,"jobs",cn,t))(game,0,w[aa]?{weather:e,intensity:t,abundance:n,people:w}:null),{run_again:w[aa]?"Run Fight again ("+w[aa]+" still to take this round's weather).":null,next_call:null,weather:e,results:m,tell_them:m[aL](bY)+a3}}return{async run(c,{game}){const u=await i(game),f=await(game=>R(game,"jobs",cn))(game)
if(c.weather)return l({weather:c.weather,intensity:c.intensity||0,abundance:c.abundance,people:c[am]},game,u,f)
if(!c.mover&&!c[aZ]&&f)return l(f,game,u,f)
c.mover&&c[aZ]||g("Ground: run Fight with field mover: <who>, effect: <wet, flammable, icy, electrified, aflame or ablaze>, spaces: <N>. Weather: run Fight with field weather: <lightning, hail, hurricane or tornado>, intensity: <N>.")
const m=u[am][aM](e=>o(e[ac])===o(c.mover)),h=m?.[aK]||m?.of,d=c.of||c.mover,b=!c.of&&h&&e[h[ad]]?await game.files(e[h[ad]]).get(h):await s(game,d)
b||g(aT+d+". Run Fight again with field mover: "+c.mover+", of: <the file they are one of>. In the scene: "+r(u)+a3),(!m||m[aK]&&c.of||h?.[ai]&&h[ai]!==b[au]||!h&&!c.of)&&g("Use the mover's scene name and omit 'of' for a Character. In the scene: "+r(u)+a3)
const k=m[ac]
if(m.out)return{tell_them:k+" is already "+m.out+a3}
const v=aj===b[aC]&&!!m[aK],_=b[a5]||""
if(bv===c[aZ]&&a(_,aR))return{tell_them:k+" crosses the electrified ground unharmed."}
if(("aflame"===c[aZ]||co===c[aZ])&&a(_,"fire"))return{tell_them:k+" walks through the flames unharmed."}
const S=[]
let x=null
if(t[c[aZ]]){const e=b[ay]||{},a=n[c[aZ]].reduce((t,n)=>(e[n]||0)>(e[t]||0)?n:t),i=await game.roll("1d10+"+t[c[aZ]]*c[ca],{reason:c[aZ]+" ground ("+c[ca]+" space"+(c[ca]>1?"s":"")+c6}),s=await game.roll("1d10+"+(e[a]||0),{by:k,reason:"Keep footing ("+a+c6}),r=i[dh]>=s[dh]
x="GM "+i[dh]+c7+k+bn+s[dh]+(r?": caught":": keeps footing"),r&&(bv===c[aZ]?S[av]("Immobilized"):S[av]("Prone"),"flammable"===c[aZ]&&S[av]("Combustible"))}let M=0
if([bv,"aflame",co][ag](c[aZ])&&!c.already_hurt){let e
if(c.made_by){const t=await s(game,c.made_by)
t||g(aT+c.made_by+". Run Fight again with field made_by: <whose Technique made it>, or without made_by for natural ground."),e=t.damage_increment||0}else{const t=c.party_level?null:await game.playerCharacter(),n=c.party_level||t?.[cG]
n||g("A natural area takes its level from a player's character."),e=n+5}M=e*(co===c[aZ]?2:1)}const N=B(u),j=y(N,k)
if(j&&S[aa]){const e=j[aY][aM](e=>b3===e[a0]),t=p(w(j)),n=S[af](e=>!t[a9](t=>t[b1][ah](o(e))))
if(n[aa]){const a=t.map(e=>e.raw)[aq](n.map(e=>"▼ "+e))[aL](bI);(!e||a[aa]>160)&&X(k),e[dd]=a,await G(game,N,N[aY])}}let T=null
if(v){const e={}
!j&&S[aa]&&(e[aN]=[...new Set([...b[aN]||[],...S])]),M&&(e.hp=(b.hp||0)-M,T="HP "+(b.hp||0)+cm+e.hp),Object.keys(e)[aa]&&await b[a4](e)}else if(M||!j&&S[aa]){const e={},t=M&&ar===D(b,m)[aA]
if(t)T=aS
else if(M){const t=(e=>{const t=e&&e[aQ]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cO](n??"")
return aH==typeof n?n:a?+a[1]:null})(m)??b[bm]??0
e.hp=t-M,T="HP "+t+cm+e.hp}!j&&S[aa]&&(e[aN]=[...new Set([...String(m[aQ]?.[aN]||"")[a8](/, */),...S])][af](Boolean)[aL](aw),e[aN][aa]>160&&g(k+" has too many conditions. Clear what has ended and retry.")),await game.currentState.update({people:{[k]:{details:e,out:e.hp<=0?bf:void 0}}}),t&&await K(game,await i(game),k)}return{roll:x,conditions:S[aa]?S:null,damage:T?.[ah](bf)?bf:M||null,hp:T,tell_them:k+(S[aa]?c8+S[aL](" and "):x?" keeps their footing":" crosses")+(M?T?.[ah](bf)?", and goes down (a flunky goes down in one hit)":", taking "+M+di:"")+a3}}}})(),Y=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),ee=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),te=(e,t)=>ee({gap:bZ},[Y(e,b7,bF),t?Y(t,"#d9c9a3",bB):null]),ne=e=>Y(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),ae=(e,t)=>{const n=String(e??"")[an](/\s+/g,bn).trim()
return n[aa]>t?n[al](0,t-1).trimEnd()+"…":n},ie=e=>String(e??"")[ap]()[an](/ \(heard of\)$/,"")[an](/[^\p{L}\p{M}\p{N}]+/gu,"-")[an](/^-|-$/g,""),se=e=>"Day "+(e.time&&Number.isInteger(e.time.day)?e.time.day:Number((/\bday\s+(\d+)/i[cO](String(e.time?.[a0]||e.time||""))||[0,1])[1]))+(e[aG]&&e[aG][ac]?aw+ae(String(e[aG][ac])[a8]("#")[0][an](/:/g,""),30):"")
function re(e,t){if(!e||!t)return!1
const n=t[au]||t[ai],a=t.$slug||t.slug,i=t[aC]||t[ad]
if(bM==typeof e){const i=e[a8]("#")[0]
return i===a||i===n||i===t.$id}const s=e[ai]||e[au]
return n&&s?n===s:e===t||!!a&&(e.slug||e.$slug)===a&&(!e[ad]||!i||e[ad]===i)}function oe(e,t,n,a,i){const s=(e||[])[al](),r=a||{},o=e=>{i&&i[av](e)},l=function(e,t,n){let a=e[a$](e=>e&&re(e[cp],t))
if(a<0&&(a=e[a$](e=>function(e,t){return!(!e||!t)&&(e[cp]?re(e[cp],t):!!e[ac]&&ie(e[ac])===ie(bM==typeof t?t:t[bt]||t[ac]))}(e,t))),a<0&&n){const t=e[af](e=>e&&!e[cp]&&ie(e[ac])===ie(n))
1===t[aa]&&(a=e[cS](t[0]))}return a}(s,t,r.former),c=!!(t[au]||t[ai]||t.slug||t.$slug),u=l<0?{...c?{person:t}:{},status:r.heard?c9:"active",trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...s[l]},f=e=>String(e)[ap]()
let m=l<0&&(r.heard||r.met||!c)?1:0
l>=0&&!u[cp]&&c&&(u[cp]=t,m++)
const h=l>=0&&c9===u.status&&!r.heard&&(r.met||(n||[])[aa])
h&&(u.status="active",m++)
const d=(l<0||h&&!(u.history||[])[aa])&&/^(Day \d+), ([^:]+): (.*)$/[cO](String((n||[])[0]||""))
d&&(u.history=[ae(d[1]+bh+(/^met them\.?$/[bG](d[3])?"met at "+d[2]+a3:d[3][an](/\.$/,"")+b6+d[2]+")."),160)])
const p=String(u.knows_as||""),g=p[a8](cd)[0]||r[ac]||"",y=r.real?g&&ie(g)!==ie(r.real)?ae(g,50)+cd+ae(r.real,50):ae(r.real,50):p||ae(r[ac]||"",50)
y&&y!==p&&(u.knows_as=y,m++)
const w=(u.has_seen||[])[al](),b=(u.told||[])[al](),k=(n||[])[al]()
for(const e of r.seen||[]){const t=ae(e,60)
if(t&&!w[a9](e=>f(e)===f(t))){if(w[aa]>=16){const e=w[a$](e=>/^move: /[bG](e))
if(e<0&&/^move: /[bG](t)){o(bN+t+" not kept")
continue}o(bN+w[cQ](e<0?0:e,1)[0]+" dropped")}w[av](t),m++}}let v=(u.learned||[])[al](),_=(u.older||[])[al]()
for(const e of r.told||[]){const t=ae(e,160)
t&&!b[aq](_)[a9](e=>f(e)===f(t))&&(b[aa]>=8&&_[av](b[cQ](Math.max(0,b[a$](e=>/: secret from /[bG](e))),1)[0]),b[av](t),m++)}for(const e of k){const t=ae(e,160)
if(t&&!v[aq](_,b)[a9](e=>f(e)===f(t)))for(v[av](t),m++;v[aa]>8;)_[av](v.shift())}for(;_[aa]>60;){let e=_[a$]((e,t)=>t+1<_[aa]&&e[aa]+_[t+1][aa]+3<=300)
e<0&&(e=0),_[cQ](e,2,ae(_[e]+bI+_[e+1],300))}return m?(u[ac]=t[bt]||t[ac]||u[ac]||r[ac],w[aa]&&(u.has_seen=w),b[aa]&&(u.told=b),v[aa]&&(u.learned=v),_[aa]&&(u.older=_),l<0?s[av](u):s[l]=u,s):null}const le=(()=>{function t(e,t){const n=[...new Set(t.x.map(e=>e[0])[aq](t.h.map(e=>e[0])))],a=[...new Set(e[cf]||[])][af](e=>e!==t.top)
var i,s,r,o,l,c
return l=e.lost||e[a_]?ee({gap:"xs",className:"relative h-32 px-2 pt-2"},[Y(e[a_]?"Got away":"The crew is beaten",b7,ba),Y(e[a_]?"No XP for this fight.":bH,dj,bB),ne(e[a_]?"Escaped":"Beaten")]):(i=t.top||"The foe",s=t.b?"+"+t.b+" XP":"Paid",r=a[aa]?"with "+a[aL](aw):null,o=e[cU]?"Settled":"Defeated",ee({gap:bZ,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/1e739f41-df27-4fd1-a5f3-6552133574ab",className:"relative self-center w-72 h-56 shrink-0 px-8 pt-8 text-center"},[Y("W A N T E D",b8,"text-3xl font-serif font-bold leading-none opacity-70"),Y(i,b8,"mt-1 max-w-full truncate text-xl font-serif font-bold italic"),Y(s,"#7a2e0e",ba),r?Y(r,b8,"max-w-full truncate text-xs italic"):null,o?ne(o):null])),c=n[al](0,8).map(e=>function(e,t,n){const a=t?.[3]>0&&t[2]>=t[3],i=t&&"+"+(t[2]-t[1])+" XP · "+t[2]+(t[3]>0?" / "+t[3]:"")+" XP"
return ee({gap:"xs",className:"rounded-xl bg-black/20 px-3 py-2"},[Y(e+(t?" · level "+t[4]+(a?b2+(t[4]+1)+" ✦ Level up!":""):""),b7,bF),t?.[3]>0?{type:cH,props:{label:"XP",value:Math.min(t[2],t[3]),from:Math.min(t[1],t[3]),max:t[3],icon:"star",tone:a?"critical":"magic",caption:i}}:t?Y(i,"#f1e6cf",bB):null,n?{type:cH,props:{label:"Health",value:n[2],from:Math.min(n[1],n[3]),max:n[3],icon:"heart"}}:null,n?{type:cH,props:{label:"Stamina",value:n[5],from:Math.min(n[4],n[6]),max:n[6],icon:"zap",tone:"info"}}:null][af](Boolean))}(e,t.x[aM](t=>t[0]===e),t.h[aM](t=>t[0]===e)))[aq](n[aa]>8?[Y("and "+(n[aa]-8)+" more",dj,bB)]:[],t.e.map(t=>bM==typeof t?te(t):te(t[ac]+" · Level "+t.levels[an](cm,b2),"Growth milestone · "+(e[cU]?"Encounter with ":cV)+t.foe))),ee({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[l][aq](c))}const n=[aG,"island","sea","world"]
function a(e,t,a){const i="["+(n[ag](a)?a:aG)+"] "+String(t??"")[an](/\s+/g,bn).trim()[al](0,180),s=(e.remembered||[])[al](),r=(e.remembered_older||[])[al]()
if(s[aq](r)[a9](e=>String(e)[ap]()===i[ap]()))return null
for(s[av](i);s[aa]>8;)r[av](s.shift())
for(;r[aa]>100;)r[cQ](0,2,(r[0]+bI+r[1])[al](0,400))
return r[aa]?{remembered:s,remembered_older:r}:{remembered:s}}function s(e,t){const n=n=>[...new Set([...e[n]||[],...t[n]||[]])]
return{...e,...t,present:n("present"),who:n("who"),facts:n(cI)}}function r(e,t){return e?e.next?{...e,next:r(e.next,t)}:e[aG]&&t[aG]&&e[aG][ac]!==t[aG][ac]?{...e,next:t}:{...s(e,t),t:e.t,ok:e.ok||t.ok}:t}function l(e){const t=e.map(e=>e.of&&e.of[ac]||e[aK]&&e[aK][ac]||e[ac])[al](0,25)
return{label:(cV+[...new Set(t)][aL](aw))[al](0,80),enemies:t}}async function u(game,e){const t=await R(game,aJ,"ff"),{people:n}=await i(game)
return t?.t&&[t.id,void 0][ag](e.id)?t.t[af](e=>n[a9](t=>e.names[ag](t[ac])&&a6===t.side&&aF!==t.out)).map(e=>bn+e.say)[aL](""):""}return async function(n,game){if(!n.saw)return async function(t,game){const n=await i(game),f=await game.currentState.turnOrder(),m=(n[am]||[])[af](e=>e?.[aK]&&[aj,bO][ag](e[aK][ad])),h=B(n),d=t[bP]&&!h?e=>e[aO]||[bW,a6][ag](e.side):function(e,t){const n=e=>t[a9](t=>o(e[ac])===o(t[ac])||o(e[ac])[ah](o(t[ac])+bn)),a=e=>!e[aK]&&e.of&&(e.of[ai]||e.of[ac]),i=e[am][af](n).map(a)[af](Boolean)
return e=>n(e)||i[ag](a(e))}(n,f?.[bJ]||[]),p=m[af](d),g=n[am][af](d)[aq](await async function(game,e,t){const n=await W(game,"Cleared Flunkies")
return n?.[aG]===(e=>e[aG]?.[aK]?.[ai]||e[aG]?.[ac]||JSON[aX](e.travel||null))(e)&&n[aJ]===Z(t)?n.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}(game,n,h))
let y=t.si||0,w=0
const b=[],k=new Map,v=async e=>{for(const t of[aj,bO]){const n=e[af](e=>e?.[aK][ad]===t&&!k.has(e[ac])),a=n[aa]?await game.files(bO===t?"NPC":bQ).getMany(n.map(e=>e[aK])):[]
n.forEach((e,t)=>k.set(e[ac],a[t]))}}
if(!t.by){const e=m[af](e=>!d(e)&&!e.out)[al](0,20)
await v(e)
const n=e[af](e=>k.get(e[ac])&&(e=>[e.primaryFaction,e.faction][aq](e.factionTies||[])[a9](e=>E[bG](e?.slug||(bM==typeof e?e[a8]("#")[0]:""))))(k.get(e[ac])))[al](0,10)
if((t={...t,by:[...new Set([...e[al](0,Math.max(0,12-p[aa])),...n])].map(e=>e[ac])}).id&&n[0]&&(await((game,e,t)=>P(game,aP,dk,t))(game,0,[...(await W(game,dk)||[])[al](-7),[t.id,n.map(e=>e[aK])]]),w++),e[aa]>6)return{close:t,saves:w}}const _=p[al](0,12)[aq](t.by.map(e=>m[aM](t=>t[ac]===e))),x=y+5
await v(p[aq](_[al](y,x)))
const{conditions:M,lines:N,unlinked:j}=await async function(game,t,n){const a=new Map,i=new Map,s=new Map
for(const r of t){const t=r[aK]||r.of,o=n.get(r[ac]),l=aj===r[aK]?.[ad],u=l?o?.hp:parseInt(r[aQ]?.hp??r[aQ]?.HP,10)
if(!(u<=0&&null!=u||/^(?:down|knocked out|incapacitated|defeated|dead|unconscious|out cold)$/i[bG](r.out||"")))continue
const f=r.of||o?.monster||t,m=f&&e[f[ad]],h=m&&(f[ai]||f.slug||f[ac])
l||!h||s.has(h)||s.set(h,await game.files(m).get(f))
const d=l?o:D(s.get(h),r),p=aF===r.out||d?.[bm]>0&&u<=-d[bm]?aF:"out cold, alive"
a.set(r[ac],p)
const g=!r[aK]&&ar===d?.[aA],y=g?c(r)+"|"+d[au]:"person|"+r[ac]
i.has(y)||i.set(y,{name:g?d[bt]:r[ac],group:g,linked:n.has(r[ac]),counts:new Map})
const w=i.get(y).counts
w.set(p,(w.get(p)||0)+1)}const r=e=>e[ac]+bh+[...e.counts].map(([t,n])=>(e.group?n+bn:"")+t)[aL](aw),o=[...i.values()]
return{conditions:a,lines:o.map(r),unlinked:o[af](e=>!e.linked).map(r)}}(game,g,k)
if(t.lost&&!t.step&&!t[cf]){const e=g[af](e=>a6===c(e)).map(e=>bO!==e[aK]?.[ad]||e.of?e:{...e,of:k.get(e[ac])?.monster}),n=g[af](e=>bW===c(e)&&aj===e[aK]?.[ad]).map(e=>k.get(e[ac])?.[bt])[af](Boolean)
t={...t,label:bH,enemies:l(e)[cf],who:n,step:n[aa]?0:1}}const T=function(e){const t=(e[am]||[])[af](e=>!e[cW]||"unseen"!==e[cW].how)
return{place:e[aG]&&{name:e[aG][ac],file:e[aG][aK]||null},time:e.time,present:t.map(e=>e[ac]),who:t[af](e=>!e[aO]&&e[aK]&&[aj,bO][ag](e[aK][ad])).map(e=>e[ac]),facts:[]}}(n),F=e=>g[af](t=>c(t)===e).map(e=>e[ac])[aL](aw),q=F(bW),$=F(a6),C=t[a_]?"escaped from":t.lost?"lost to":t[cU]?"settled the fight with":"beat",I=t[bP]?"Fight broke off: "+t[a0]:q&&$?q+bn+C+bn+$:""
I&&T[cI][av](I)
const A=g[aM](e=>e[aO])
let L=null
if(A&&!t[bP]){const e=await R(game,aP,bV)||{},n=t=>t[aK]&&[aj,bO][ag](t[aK][ad])?{file:t[aK][ai],type:t[aK][ad]}:e[t[ac]]?.id?{file:e[t[ac]].id,type:bO}:null,a=(e,t,a,i)=>e.map(e=>{const s=n(e)
return s&&{...s,name:e[ac],change:t,why:a,...i}})[af](Boolean),i=await R(game,aJ,"ff"),s=i&&i.id===t.id?i.n:{},r=g[af](e=>!e[aO]&&!s[e[ac]]&&bW===c(e)&&aF!==M.get(e[ac])),o=g[af](e=>a6===c(e)),l=e=>t[a_]&&da===k.get(e[ac])?.operationAvailability,u={fight:t.id}
L=[...a(r[af](e=>!l(e)),"trust +1, respect +1","fought beside "+A[ac],u),...a(o[af](e=>aF!==M.get(e[ac])),"affection -1, fear +1","fought "+A[ac],u),...t.lost?a(o[af](e=>!M.get(e[ac])),"respect -1","won a fight against "+A[ac],{once:"fight:won-against"}):t[a_]?a(r,"trust -1","captured when "+A[ac]+" got away",{once:"fight:captured",only:da}):[]]}T[cI][av](...N)
{const e=await S(game,n),a=ie,i=(t,n)=>{const i=n.kit_files||[],s=i[aM](e=>"Universal Kit"===e?.[ac])?.techniques||[],r=i[aM](e=>e?.keywords?.[ag](cx)),l=[...new Set(e[af](e=>o(e.by)===o(t[ac])&&!/^reload/[bG](String(e.at))&&!s[ag](a(e.move))).map(e=>e.move))],c=/^WEAPON \(([^)]+)\)/[cO](String(n[a7]||"")),u=bC!==n.current_form?.kind&&n.current_form?.[ac],f=c&&n.item_files?.[aM](e=>e?.[ac]===c[1]),m="ego"===f?.power_class,h=c?m?/\+\d+ range/[bG](String(n[a7]))?"a ranged weapon":{slash:"a blade",pierce:"a piercing weapon",crush:"a blunt weapon"}[f[aE]]||"a named weapon":c[1]:null
return[h&&"weapon: "+h,r&&l[aa]&&"fruit: "+r[ac],u&&"form: "+u][af](Boolean)[aq](l.map(e=>"move: "+(m&&e[ah](c[1]+bh)?e[al](c[1][aa]+2):e[ah](t[ac]+bh)?e[al](t[ac][aa]+2):e)))},s=g[af](e=>k.get(e[ac])&&"unseen"!==e[cW]?.how).map(e=>({file:k.get(e[ac]),seen:i(e,k.get(e[ac])),name:e[ac]}))
for(const e of s)e.seen[aa]&&T[cI][av](e[ac]+" showed "+e.seen[aL](aw))
for(;y<_[aa]&&y<x;y++){const e=k.get(_[y]?.[ac])
let a=null
for(const i of s){if(!e||i[aK][au]===e[au])continue
const s=[],r=M.get(i[ac]),o=[se(n)+bh+(t[bP]?I:"saw them fight"+(r?" — "+r:""))]
for(const e of j)o[av](se(n)+bh+e)
a=oe(a||e.relationships||[],i[aK],o,{name:i[ac],seen:i.seen},s)||a
for(const t of s)b[av](e[bt]+" about "+i[ac]+bh+t)}a&&(await e[a4]({relationships:a}),w++)}}const z=y>=_[aa]
if(z){const e=await O(game,!0),i=e[aP]?.[cJ],l={...e[aP]},c={...l.Wounded}
delete l["Scene knows"],t[bP]&&(l[cJ]={...i,recovery:{hold:!0}})
for(const e of g)if(aj===e[aK]?.[ad]&&(!f||f[bJ][a9](t=>o(t[ac])===o(e[ac])))){const t=k.get(e[ac])
t&&aF!==M.get(e[ac])&&(t.hp<t[bm]||t[aD]<t.max_stamina)?c[t[au]]=n.time||null:delete c[e[aK][ai]]}l.Wounded=c
const u=l.Muster,m=l[dl]?.[u?.key]
if(m&&u.at===n[aG]?.[aK]?.[ai]){const e={...m,wounded:m.wounded[al](),missing:m.missing[al]()},t=new Set(u.before)
for(const a of g){const i=M.get(a[ac]),s=a[aK]||a.of
i&&a6===a.side&&!a[aO]&&!l[bV]?.[a[ac]]&&!t.has(a[ac])&&"monster"===s?.[ad]&&m.kinds[ag](s[ai])&&e.ready&&(t.add(a[ac]),e.ready--,aF===i?(e.lost++,e.missing[av](n.time||null)):e.wounded[av]({time:n.time||null,token:a[ac],id:s[ai],at:u.home}))}l[dl]={...l[dl],[u.key]:e}}delete l.Muster
const h=t[bP]||t.lost||t[a_]||!l["Where now"]?.local?.[aa]?[]:g[af](e=>a6===e.side&&aj===e[aK]?.[ad]&&M.get(e[ac])).map(e=>[e[ac],e[aK][ai]])
h[aa]&&(l[cK]={fell:[...l[cK]?.fell||[],...h],n:0})
const d=i?.record&&i.record[aG]?.[ac]===T[aG]?.[ac]?s(i.record,T):T,p=L?.[aa]?bi:bR;(d.who[aa]||N[aa]||t[bP])&&(l[p]=r(l[p],{...d,t:game.currentTurn||0})),await e[a4]({marks:l})
const y=n[aG]?.[aK]
if("location"===y?.[ad]&&I&&(!t[a_]||N[aa])){const e=await game.files("Location").get(y)
if(e){const t=se(n)[a8](",")[0]+bh
let i=e,s=null
for(const n of[T[cI][0]+" at "+e[bt],...N]){const e=a(i,t+n,aG)
e&&(s=e,i={...e})}s&&(await e[a4](s),w++)}}}const H=z?g[af](e=>aF===M.get(e[ac])&&e[aK]&&k.get(e[ac])?.kit_files?.[a9](e=>e?.keywords?.[ag](cx))).map(e=>{const t=k.get(e[ac])[bt]
return"Run Loot with source freed, owner "+t+" and key "+JSON[aX](t+" dies")+a3}):[]
return{close:{...t,saw:z?1:0,si:z?0:y,...z&&N[aa]?{conditions:N}:{},...z&&L?.[aa]?{bonds:L}:{}},conditions:z?N:[],saves:w+(z?2:0),tell_them:[b[aa]?"Not written, no room: "+[...new Set(b)][al](0,4)[aL](bY)+a3:"",...H,z&&t[bP]&&await u(game,t)][af](Boolean)[aL](bn)||null}}(n,game)
const f=await R(game,aJ,cX)||{x:[],h:[],e:[]}
if(n.bonds){const{bonds:e,wrote:t=[],...a}=n,s=e[a$](e=>e.partner),o=s>0?Math.min(s,4):4,l=e[al](0,o),c=e[al](o)
let u=[],f=[],m=l[aa]
try{const t=!n.wrote&&!n[cU]&&!n.lost&&!n[a_]&&n.id&&e[af](e=>e[aJ]&&/^trust/[bG](e.change)),a=await scripts.sceneBonds({by:aJ,request:JSON[aX]({bonds:l,id:n.id,...t?.[aa]>1&&{team:t,moves:(await S(game,await i(game))).map(e=>[e[bU],e.by,e.at])}})})
c[av](...a.pairs||[]),u=a.done||[],f=a.bad||[]}catch(e){if(e?.code)throw e
f=[String(e?.message||e)[al](0,120)]}const h=[...t,...u],d=!c[aa]&&await R(game,aP,bi)
if(d){const e=h[aa]?["Already written by the fight: "+h[aL](bY)]:[]
await P(game,aP,bR,r(await R(game,aP,bR),{...d,facts:[...d[cI]||[],...e]})),await P(game,aP,bi,null),m+=2}const p=(u[aa]?"Bonds written: "+u[aL](bY)+a3:"")+(f[aa]?" Bonds not written: "+f[aL](bY)+a3:"")
return{close:c[aa]?{...a,bonds:c,wrote:h}:a,saves:m,run_again:c[aa]?a2:null,tell_them:p.trim()||null}}if(!n.step){const e=await scripts.awardXP({label:n[a0],enemies:n[cf],...n.id?{transaction_key:n.id+"-close"}:{}})
for(const t of e.shown_all||(e.shown?[e.shown]:[]))f.x[av]([t[ac],t.from,t.to,t.next,t[cG]])
return f.e[av](...e.ego_milestones||e.ego_growth||[]),f.top||=e.combat?.featured||n[cf]?.[0],e.shown&&(f.b=e.shown.to-e.shown.from),await P(game,aJ,cX,f),{close:{...n,step:e[cY]?0:1},run_again:e[cY]?a2:null,tell_them:"The fight is over. "+(e[cZ]||"")}}const m=await scripts.restAndRecover({pause:"breather",...n.lost&&{loss:n.id}})
for(const e of m.healed||[])f.h[av]([e.n,...e.hp,...e.st])
return m[cY]?(await P(game,aJ,cX,f),{close:n,run_again:a2,tell_them:m[cZ]}):(await P(game,aJ,cX,null),{close:null,conditions:n[aN]||[],tell_them:m[cZ]+await u(game,n)+" XP and the breather are done: run neither again.",victory_card:t(n,f)})}})()
new WeakMap
const ce=e=>{const t=e.map&&e.map.grid&&e.map.grid[cP]
return t&&t[c2]?t[c2]/a(t.unit):k(e)},ue=["strength","agility"],fe={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},me=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],he=(e,t)=>new RegExp(cE+t+cF,"i")[bG](e),de=(e,t,n=[...t?.[cw]||[],...t?.[aV]||[]].map(e=>e.key||e))=>n[ag](cy)||!n[ag]("ramming-attack")&&(e?.[c4]||[])[a9](e=>cy===(e.key||e)),pe=(e,t,n,a=o(t).trim(),i=e=>o(e[ac])[an](/\s*\(.*\)$/,""))=>{for(const s of[e[af](n),e])for(const e of[e=>o(e.key)===a||o(e[ac])===a,e=>i(e)===a,e=>i(e)[a8](bh).pop()===a,e=>(bn+o(e[ac])+"| "+i(e)+"|")[ag](bn+a+"|")]){const n=a?s[af](e)[af]((e,t,n)=>n[a$](t=>o(t[ac])===o(e[ac]))===t):[]
if(n[1])throw new Error('"'+t+'" fits '+n.map(e=>e[ac])[aL](" and ")+". Nothing was used. Send one of these names.")
if(n[0])return n[0]}}
async function ge(e,t){const n=await scripts.fightMoves({by:"f5x",timed:JSON[aX](t)})
return n.spent.forEach((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}async function ye(game,e,t,n,a,i,s,r){const o=e=>n[ag](e),l=new Set,f={},m={},h=/strikes? women/[bG](n)
if(!n)return l
if(h||o(cz)){const e=h&&(await O(game)||{})[aP]?.[bV]||{}
for(const t of i){const n=!t[aK]&&e[t[ac]]?.id,a=t[aK]||t.of,i=n?"NPC":{character:bQ,npc:"NPC",monster:"Monster"}[a?.[ad]],s=n||a?.[ai]||a?.[ac]
i&&s&&((m[i]||={})[s]||=[])[av](t[ac])}for(const e of Object.keys(m)){const t=Object.keys(m[e])[al](0,25);(await game.files(e).getMany(t)).forEach((n,a)=>{for(const i of m[e][t[a]])f[i]=n})}}const d=t=>e[am][aM](e=>e[ac]===t),p=e=>c(d(e)),g=c(t),y=e=>e[an](/ \d+$/,""),w=(await S(game,e)).sort((e,t)=>e[bU]-t[bU])[aq](r?[{by:r[0],at:r[1]}]:[]).map(e=>({at:e.at,by:e.by,n:e.by[an](/ \+\d+$/,"")}))
for(const e of i){const n=f[e[ac]],i=aU===c(e),r=w[a9](n=>n.at===t[ac]&&(n.n===e[ac]||n.n!==n.by&&y(n.n)===y(e[ac]))),m=w[aM](t=>t.at===e[ac]&&p(t.n)===g&&u(d(t.n)));(o("pacifist")||h&&"Female"===n?.gender||o("the helpless")&&(i||s[ag](e[ac]))||o("bystanders")&&i||o("strikes first")&&!w[a9](t=>p(t.n)===c(e)&&p(t.at)===g)||o("fair duel")&&!r&&m&&m.n!==t[ac]||o(cz)&&!r&&n&&(n[cG]||1)<=a-5)&&l.add(e[ac])}return l}export default defineScript({description:"Fight runs this helper for support, ground, weather and combat close. Never run it: run Fight.",input:{by:{type:"string",optional:true},vow:{type:"object",optional:true},user:{type:"string",optional:true},technique:{type:"string",optional:true},skill:{type:"string",optional:true},accept:{type:"boolean",optional:true},target:{type:"string",optional:true},targets:{type:"array",items:{type:"string"},optional:true},leaps:{type:"array",items:{type:"string"},optional:true},spare:{type:"array",items:{type:"string"},optional:true},rush_to:{type:"string",optional:true},rush_at:{type:"string",optional:true},rush_through:{type:"array",items:{type:"string"},optional:true},preview:{type:"string",optional:true},close:{type:"object",optional:true,properties:{id:{type:"string",optional:true},bonds:{type:"array",optional:true,items:{type:"object",properties:{file:{type:"string"},type:{type:"string"},name:{type:"string"},change:{type:"string"},why:{type:"string"},once:{type:"string",optional:true},fight:{type:"string",optional:true},only:{type:"string",optional:true},partner:{type:"object",optional:true,properties:{file:{type:"string"},type:{type:"string"},name:{type:"string"}}}}}},wrote:{type:"array",optional:true,items:{type:"string"}},broken:{type:"integer",optional:true},conditions:{type:"array",items:{type:"string"},optional:true},label:{type:"string",optional:true},who:{type:"array",optional:true,items:{type:"string"}},enemies:{type:"array",optional:true,items:{type:"string"}},step:{type:"integer",optional:true},saw:{type:"integer",optional:true},by:{type:"array",optional:true,items:{type:"string"}},si:{type:"integer",optional:true},lost:{type:"integer",optional:true},escaped:{type:"integer",optional:true},settled:{type:"array",optional:true,items:{type:"string"}}}},field:{type:"object",optional:true,properties:{mover:{type:"string",optional:true},of:{type:"string",optional:true},effect:{type:"string",optional:true,enum:["wet","flammable","icy","electrified","aflame","ablaze"]},spaces:{type:"integer",optional:true,minimum:1},made_by:{type:"string",optional:true},already_hurt:{type:"boolean",optional:true},weather:{type:"string",optional:true,enum:["lightning","hail","hurricane","tornado","clear"]},intensity:{type:"integer",optional:true},abundance:{type:"integer",optional:true},people:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true}}}}}}},run:async(n,a)=>async function(n,a){if("f5x"!==n.by)return async function(game,e="Run Fight."){throw new Error((await O(game))?.[aJ]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(a.game)
const s=a.game,k=s.currentState,v=[0,0,0],_=new Map,game={currentState:{get:()=>k.get(),turnOrder:()=>k.turnOrder(),update:(...e)=>(v[0]++,k[a4](...e))},files:e=>{const t=s.files(e)
return{get:async(n,a)=>{const i=!a&&n&&e+"|"+(n[ai]||n.slug||n[ac]||n),s=i&&_.get(i)
if(s)return s
v[1]++
const r=await t.get(n,a)
return i&&r&&_.set(i,r),r},getMany:(e,...n)=>(v[1]+=(e||[])[aa]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(v[2]++,s.roll(...e)),playerCharacter:async()=>{const e=_.get("pc")||(v[1]++,await s.playerCharacter())
return e&&_.set("pc",e),e},currentLocation:()=>(v[1]+=2,s.currentLocation()),get currentTurn(){return s.currentTurn}},x=await(async({user:n,technique:a,target:s,targets:k,leaps:v,spare:_,rush_to:x,rush_at:M,rush_through:I,preview:O,skill:R,accept:P,field:W,close:E,vow:K},{game,spent:Y})=>{if(K)return async function(game,e,t){const n=t=>e[am][aM](e=>e[ac]===t),a=n(t.who),i=n(t.at[0]),s=t.area,r=s?s.near[af](r=>!t.at[ag](r[ac])&&(null!=s.circle?(r.ax??99)<=s.circle:function(e,t,n,a,i,s,r,o,l){if(null==o)return!1
if("blast"===e.kind)return o<=e.radius+.5
const c="line"===e.kind&&s>0&&d(n,a,i,s,r,o,l)
return!(!c||"me"!==e.from&&(c[0]>s+.5||c[0]<s-e.line-.5))&&c[0]>0&&c[0]<=t[ca]+.5&&c[1]<=e.radius+.5+1e-6}(s.shape,s.reach,a,i,n(r[ac]),s.ab,r.ax,r.bx,ce(e)))).map(e=>e[ac]):[]
return{bars:[...await ye(game,e,a,t.words,t[cG],t.at[aq](r).map(n)[af](Boolean),t.low,t.blow)]}}(game,await i(game),K)
if(E){const e=!E.saw&&!E.si&&await ge(Y,{end:!0})
return e?.saves>4?{close:E,saves:0}:le(E,game)}if(W)return Q.run(W,{game})
const ee=await i(game)
if(null!=x||I)return async function(game,n,a){const i=a.user||(await game.currentState.turnOrder())?.current,s=n[am][aM](e=>o(e[ac])===o(i)),c=t(s),u=t({square:a.rush_to?.toUpperCase()})
s||g("Name a fighter in the scene.")
const d=s[aK]||s.of,b=D(await game.files(e[d?.[ad]]||bQ).get(d||s[ac]),s),k=o(a.technique).trim(),v=b?.[bS]||[],_=v[aM](e=>o(e.key)===k||o(e[ac])===k),S=_?[_]:v[af](e=>o(e[ac])[an](/^[^:]+:\s*/,"")===k)
S[aa]>1&&g("Use an exact Technique name: "+S.map(e=>e[ac])[aL](aw)+a3)
const x=S[0],M=x&&await game.files("Technique").get(x[ac])
de(x,M)||g(x?x[ac]+" is no Rush. Nothing was used. Run Fight with the same attack and no rush_to or rush_through, or use one of "+s[ac]+"'s Rush Techniques.":s[ac]+" has no Technique named "+a.technique+". Nothing was used. Send its full name.")
const N=n.map?.grid&&!n.map.isParentMap
N&&!c&&g(s[ac]+" has no square on the grid. Nothing was used. Place "+s[ac]+" on the grid, then run Fight with the same attack.")
const j=y(B(n),s[ac]),T=p(w(j)),F=e=>j?.[aY][a9](t=>t[a0]===e&&t[c2]),q=($=F,cq===(M||x)?.[c$]&&$(bc)?bc:bL)
var $
const C=h(n,s)[af](e=>!e[cW]||"sensed"===e[cW].how),I=o(a.rush_at),O=C[aM](e=>o(e[ac])===I)||C[af](e=>o(e[ac])[an](/ \d+$/,"")===I).sort((e,t)=>f(s,e)-f(s,t))[0],R=O?.[ac],P=bT,W=P+(s[aO]?"Ask the player what "+s[ac]+" does instead.":"Run Fight with {}: Fight plays "+s[ac]+"'s turn."),A=s[aO]||v[a9](e=>"basic-strike"===e.key&&de(e))?W:P+'Run Fight with attack.technique "Basic Strike"'+(R?' and attack.defender "'+R+'"':""),E=e=>A===W?W:A+e
!s.out&&F("Move")&&F(q)&&!T[a9](e=>e[b1][ah]("immobilized"))||g("Rush needs "+s[ac]+"'s Move and "+q+" actions. "+(!F(bL)||s.out||N&&!m(s,O)?W:E(a3)))
const L=((e,t)=>((e?.move||0)+(e?.timed?0:function(e,t){const n={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},a=[]
for(const i of e){if(!i.sign||!i[b1][ag](":"))continue
if((t||[])[a9](e=>e&&i[b1][ag](e)))continue
let e=i[b1][an](/slow to act/g,bn)[an](/\(slow\)/g,bn)
for(const t of Object.keys(r)){const i=e[cS](t)
if(i<0)continue
const s=/^\s*(?:rank\s*)?(\d+)/[cO](e[al](i+t[aa])),o=s?Math.max(1,Number(s[1])):1,[c,u,f]=r[t]
n[c]+=u+f*(o-1),a[av](l(t[an](/ /g,"-"))+bn+o),e=e[al](0,i)+bn+e[al](i+t[aa])}}return{sum:n,named:a}}(t,(e?.temporary_effects||[]).map(e=>o(e.source))).sum.move))/(t[a9](e=>e[b1][ah]("prone"))?2:1))(b,T)
if(!N){const e=a.rush_through?.[aa]?a.rush_through:R?[R]:[]
e[aa]&&new Set(e.map(o)).size===e[aa]||g("Run Fight with attack.rush_through listing distinct foes in order.")
let t=s,i=0
for(const a of e){const e=n[am][aM](e=>o(e[ac])===o(a))
C[ag](e)||g(a+" is not a standing foe in this Rush."),i+=f(t,e)??1,t=e}return i>L+.5&&g("The declared Rush exceeds your Move. Pick a shorter path."),{name:s[ac],technique:x[ac],names:e,action:q}}const z=u&&/^[A-Z]+[1-9]\d*$/i[bG](a.rush_to)?u:null
z||R||g((a.rush_at?a.rush_at+" is not a standing foe of "+s[ac]+". ":"")+P+"Run Fight with attack.defender set to one of: "+C[al](0,8).map(e=>e[ac])[aL](aw)+a3)
const H=await scripts.fightMoves({by:"f5x",pick:JSON[aX]({resolve:!0,who:s[ac],square:s[cP],to:z,max:L,at:R})}),V=f(s,O)>=L
return H.names||g("No Rush from "+s[cP]+(V?c_:" lands beyond ")+R+". "+E(V?" to walk closer.":a3)),{name:s[ac],technique:x[ac],to:H.to||z,names:H.names,before:H.before,action:q}}(game,ee,{user:n,technique:a,rush_to:x,rush_at:M,rush_through:I})
if(O)return async function(game,t,{user:n,moves:a,foes:i}){const s=t[am][aM](e=>e[ac]===n),r=await game.files("Character").get(s[aK]),l=(t[ck]||[])[aM](e=>e[ac]===A),c=i.map(e=>{return{...e,solid:l&&(n=p(w(y(l,e[ac]))),n[a9](e=>"▼"===e.sign&&"solid"===e[b1])),p:t[am][aM](t=>t[ac]===e[ac])}
var n})[af](e=>e.p),u=new Map
for(const[t,n]of Object[bJ](e)){const e=c[af](e=>{const n=e.p[aK]||e.p.of
return n?.[ad]===t})
if(!e[aa])continue
let a=[]
try{a=await game.files(n).getMany(e.map(e=>e.p[aK]||e.p.of))}catch(e){a=[]}e.forEach((e,t)=>{a[t]&&u.set(e[ac],D(a[t],e.p))})}const f=(e,t)=>{const n=u.get(t[ac])
if(!n)return"numbers unknown (no sheet read)"
const a=o(e[cR]||"strength"),i=ue[ag](a),s=function(e,t){if(t[aE]&&bZ!==t[aE])return o(t[aE])
const n=(e.technique_cards||[])[aM](e=>e.key===t.key)
if(n&&n[aE]&&bZ!==n[aE])return o(n[aE])
const a=o(e[a7])
return me[aM](e=>he(a,e))||"crush"}(r,e),l=function(e,t,n,a){const i={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},s=(e,t)=>{i[e]=Math.max(i[e],Number(t))},r=String(e||"")[a8](/(?<=\.)\s+/),o=r[a9](e=>/^hit normally by/i[bG](e)&&he(e,t))
for(const e of r){const r=e[ap](),l=r[a8](":")[0]
r[ah](cT)&&(r[ah](cc)||he(l,t))&&(o?i.counter=!0:n&&!r[ag]("even from haki")||(i[c0]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cO](r),u=r[ah]("strong against")?dm:r[ah]("weak against")?cA:""
c&&c[3]?c[3]===t&&s("+"===c[1]?dm:cA,c[2]):c&&u&&(l[ag]("all attacks")||he(l,t))&&s(u,c[2])
const f=/ranged attack is reduced by\s+(\d+)/[cO](r)
f&&a&&s(cr,f[1]),r[ag]("halve every damage increment")&&(i.halve=!0)}return i}(n[a5]||"",s,!0===e.haki||t.solid||function(e,t,n,a,i){const s=String(e||"")[ap](),r=/^weapon \(.*?\)+:\s*([a-z]+)/[cO](s),o=r?r[1]:null,l=!!o&&(t&&!0===t.weapon_required||n&&i===o)
return/haki:\s*melee and weapon hits count as armament haki/[bG](s)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[bG](s)&&!l&&n&&!a}(r[a7],e,i,!!e.reach.ranged,s),e.reach.ranged&&t.d>1.5),c=function(e,t,n){const a=e&&e[ay]||{},i=a[fe[n]||"muscle"]||0
return(e&&e.sources||[])[a9](e=>["observation-haki","mantra"][ag](e&&e.slug||e))&&cq!==t?Math.max(i,a[az]||0):i}(n,e[c$],a)+(n[bk]||0)+(f=t.cover,m=e.passes,f&&!m?2:0)
var f,m
const h=function(e,t){let n=0
for(let a=1;a<=10;a++)for(let i=1;i<=10;i++)a+e>=i+t&&n++
return n/100}((e.roll||0)-!!r[a1]?.[a9](e=>"impaired-accuracy"===e.key)+Math.min(2,t.flanks)+(t.open?1:0),c)
let d=l[c0]?0:Math.max(0,(e.damage||0)-Math.max(0,(i?n[cb]||0:n[bo]||0)+(e.ryuo?0:l[dm])-l[cA]+l[cr]))
l.halve&&(d=Math.floor(d/2))
const p=t.p[aK]?n.hp:(e=>{const t=e[aQ]?.hp??e[aQ]?.HP,n=/^\s*(-?\d+)/[cO](t??"")
return n?Number(n[1]):null})(t.p)??n.hp,g=d>0&&(ar===n[aA]||aH==typeof p&&d>=p)
return(i?"Defense "+(n[cb]||0):"Resistance "+(n[bo]||0))+" · rolls "+((y=c)>=0?"+":"")+y+cs+(cq===e[c$]?"no damage":l[c0]?c0:d+di+(g?" (drops them)":""))+cs+Math[bU](100*h)+"% to hit"
var y}
return{values:Object[bA](a.map(e=>[e[ac],Object[bA](c.map(t=>[t[ac],f(e,t)]))]))}}(game,ee,JSON.parse(O))
const te=B(ee)
te||g("No Valor fight is running: narrate the Boost."),n||(n=(await game.currentState.turnOrder())?.current),n||g("No fight turn is open: run Fight with boost user: <their name>, technique: "+a+a3)
const ne=(te[aY][aM](e=>bX===e[a0])?.[bJ]||[]).map(e=>e.ref?.[ac])[af](Boolean),ae=(e,t)=>{const n=(e,t)=>{e=o(e),t=o(t)
const n=Array.from({length:t[aa]+1},(e,t)=>t)
for(let a=1;a<=e[aa];a++){let i=n[0]
n[0]=a
for(let s=1;s<=t[aa];s++){const r=n[s]
n[s]=Math.min(n[s]+1,n[s-1]+1,i+(e[a-1]===t[s-1]?0:1)),i=r}}return n[t[aa]]},a=e[al]().sort((e,a)=>n(e,t)-n(a,t))[0]
return a&&n(a,t)<=String(t)[aa]/2?a:""},ie=ee[am][aM](e=>o(e[ac])===o(n))||null
let se=null
ie?.[aK]&&e[ie[aK][ad]]&&(se=await game.files(e[ie[aK][ad]]).get(ie[aK])),!se&&ie?.of&&e[ie.of[ad]]&&(se=await game.files(e[ie.of[ad]]).get(ie.of)),se||(se=await game.files("Character").get(n)||await game.files("Monster").get(n)),se=D(se,ie),se||g("No Character or Monster called "+n+a3+(ne[aa]?aW+(ae(ne,n)||bd)+cl+ne[aL](aw)+a3:""))
const re=aj===se[aC]&&!(ie&&!ie[aK]),oe=ie?ie[ac]:se[bt]
if(R)return await async function(game,t,n,a,i,s,r,u,m,d){const p=o(r).normalize("NFD")[an](/[\u0300-\u036f]/g,"")[an](/[’']/g,"")[an](/[^\p{L}\p{M}\p{N}]+/gu,"-"),y=a[bz]?.[aM](e=>e&&(e.key===p||o(e[ac])===o(r))),w=Object.keys(C).map(l)[aL](aw)
y&&y.key in C||g(s+(y?"'s "+y[ac]+" is not used this way.":" has no Skill "+r+a3)+" Skills this runs: "+w+ao)
const b=y.key,k=y.rank||1,v=y[ac]||l(b),_=(e,t)=>aj===e[aC]&&!!t?.[aK],x=async t=>{const n=t&&(t[aK]||t.of)
return n&&e[n[ad]]?D(await game.files(e[n[ad]]).get(n),t):null},M=(Z(n),await game.currentState.turnOrder()),F=M?.[bU]||1,q=L(n,s,cg===b),$=(await S(game,t))[a9](e=>o(e.by)===o(s)&&e.move===v),I=e=>aH==typeof e[df]?e[df]:0,O=[],R=(e,t,n)=>{_(e,t)&&O[av](()=>e[a4]({valor:Math.max(-10,Math.min(20,I(e)+n))}))},P={},W=(e,t,n)=>{const a=P[o(e)]||(P[o(e)]={add:[],drop:[]})
t&&a.add[av](t),n&&a.drop[av](n)},A=async(e,t,n,a)=>{const i=t[ay]||{},s=n.reduce((e,t)=>(i[t]||0)>(i[e]||0)?t:e,n[0]),r=i[s]||0
return(await game.roll("1d10"+(r>=0?"+":"")+r,{by:e,reason:a+b6+s+c6,kind:"chance"})).total},B=[]
let E=null
const V=i?h(t,i):[],U=e=>!i||(f(i,e)??0)<=5.5,J=String(u||"")[a8](/\s*,\s*/)[af](Boolean),K=e=>t[am][aM](t=>o(t[ac])===o(e))||null
if(cg===b){const e=a[bS]||[],t=e=>/damage/[bG](e[c$])&&!N(a,e[ac]),n=pe(e,m,t),i=e[af](e=>!1!==e.usable&&t(e)).map(e=>e[ac])
n&&t(n)||g("Counterattack prepares a Damage Technique of the current form: run Fight with boost skill Counterattack, technique: "+(i[0]||"<a Damage Technique>")+ao),W(s,"▲ Counter: "+n[ac],e=>e[b1]==="counter: "+o(n[ac])),B[av](s+" prepares "+n[ac]+" as a Counterattack: it strikes first when a foe attacks them (Attack runs it)")}else if("called-shot"===b)W(s,"▲ Aim",e=>"aim"===e[b1]),B[av](s+" takes aim: their next ranged Technique this turn gets +2 to the attack roll at 5 or more spaces (Attack counts it)")
else if("cover"===b)W(s,"▲ Guard"+(k>1?bn+k:""),e=>e[b1][ah]("guard")),B[av](s+" guards until their next turn: Attack moves "+(k>1?"up to "+k+" hits":"the first hit")+" that lands on an ally "+(a[bz]?.[a9](e=>"mobile-cover"===e?.key)?"within their Move":"beside them")+" onto them")
else if("inspire"===b){const e=K(J[0]||""),t=e&&e!==i?await x(e):null
t&&_(t,e)&&c(e)===c(i)||g("Inspire gives 1 Valor to an ally with a sheet: run Fight with boost skill Inspire, target: <the ally>. Nothing was used."),I(t)>=I(a)&&g(e[ac]+cD+I(t)+" Valor, not less than "+s+"'s "+I(a)+": Inspire needs an ally with less. Nothing was used."),B[av](e[ac]+" gains 1 Valor ("+I(t)+b2+(I(t)+1)+c6),R(t,e,1)}else if("duel"===b){const e=K(J[0]||""),t=e?await x(e):null
e&&t&&V[ag](e)&&U(e)||g("Duel challenges one foe within 5 spaces: run Fight with boost skill Duel, target: <the foe>. Nothing was used."),ar===t[aA]&&g(e[ac]+" is a Flunky: a Duel challenges only an Elite. Nothing was used."),$&&null==d&&g(s+" already issued a Duel this fight. Nothing was used.")
const n=(t[a1]||[]).map(e=>e?.key),r=null!=d?d:e[aO]?null:n[a9](e=>["honor-code","hubris","hot-blooded","violent"][ag](e))||(t[cG]||0)>=(a[cG]||0)
if(null==r)return{duel:s+ct+e[ac],action_spent:null,tell_them:s+ct+e[ac]+" to a Duel.",gm:"Ask the player whether "+e[ac]+" accepts. Then run Fight with boost skill Duel, user "+s+", target "+e[ac]+", accept true or false."}
r?(W(s,cL+e[ac],e=>e[b1][ah]("duel:")),W(e[ac],cL+s,e=>e[b1][ah]("duel:")),R(a,i,2),R(t,e,2),B[av](e[ac]+" accepts. Both gain 2 Valor; neither may attack anyone else until one falls (Attack enforces it)")):(R(t,e,-2),B[av](e[ac]+" refuses and loses 2 Valor"))}else{const e=e=>e&&V[ag](e)&&U(e)
let t=J.map(K)[af](e)
ak===b?($&&g(v+" is once a fight, and "+s+" used it. Nothing was used."),I(a)<3&&g(v+" costs 3 Valor; "+s+cD+I(a)+ao),t=V[af](e),R(a,i,-3)):t[aa]||g(v+" needs a foe within 5 spaces: run Fight with boost skill "+v+cC+(V[aM](e)?.[ac]||"<a foe>")+ao),ak!==b&&(t=t[al](0,cM===b||dn===b||dp===b?k:1))
const[n,r]=C[b]
for(const e of t){const t=await x(e)
if(!t){B[av](e[ac]+": no sheet, judge it by hand")
continue}if("flunky-domination"===b&&ar!==t[aA]){B[av](e[ac]+" is not a Flunky")
continue}if(ak===b&&(ar===t[aA]||(a[cG]||0)-(t[cG]||0)>=5)){O[av](async()=>{_(t,e)&&await t[a4]({hp:Math.min(t.hp||0,0)}),await game.currentState.update({people:{[e[ac]]:{out:bf}}})}),B[av](e[ac]+" is Incapacitated by the pressure")
continue}const i=await A(s,a,n,v+b$+e[ac]),o=await A(e[ac],t,r,"resisting "+v)
if(i<o){B[av](e[ac]+" resists ("+i+c7+o+c6)
continue}const l=b6+i+c7+o+c6
if(cM===b||ak===b)W(e[ac],"▼ Shaken",e=>e[b1][ah]("shaken")),B[av](e[ac]+" is Shaken"+l)
else if(dn===b)W(e[ac],"▼ Provoked: "+s+" · 2 rds",e=>e[b1][ah]("provoked")),B[av](e[ac]+" is Provoked"+l+": their next Damage Technique must include "+s+" or they lose 1 Valor (Attack enforces it)")
else if(dp===b){const n=t[ay]||{}
B[av](e[ac]+l+bh+(ar===t[aA]?"a flunky (down in one hit)":"Health "+(_(t,e)?t.hp:e[aQ]?.hp??t[bm])+"/"+t[bm])+", Stamina "+(t[aD]??t.max_stamina)+aw+["muscle",bl,az,c5,bg].map(e=>e+bn+(n[e]||0))[aL](aw)+", Flaws: "+((t[a1]||[]).map(e=>e?.[ac])[af](Boolean)[aL](aw)||bZ))}else B[av](e[ac]+" obeys"+l),E=e[ac]+" now takes one Move or Attack action that "+s+" chooses: move its token, or run Fight with attack {attacker: "+e[ac]+", a Technique of its own}. It keeps its own turn."}}let Q=z(n,e=>{let t=e
const n=e.ref&&P[o(e.ref[ac])]
return n&&(t=H(t,t=>{const a=t[af](e=>!n.drop[a9](t=>t(e))).map(e=>e.raw)[aq](n.add)[aL](bI)
return a[aa]>160&&X(e.ref[ac]),a})),T(t,null==d&&q,s)})
for(const e of O)await e()
return"duel"!==b&&ak!==b||null!=d||(Q=await j(game,{fields:Q},F,s,v)),await G(game,n,Q),{skill:v+" by "+s,action_spent:null==d?q:null,stamina_spent:0,tell_them:s+cu+v+bh+B[aL](bY)+a3+(ak===b?" 3 Valor spent, already written.":""),...E?{gm:E}:{}}}(game,ee,te,se,ie,oe,R,s,a,P)
a||g("Name the technique (or the skill) to use. Nothing was used.")
const we=se[bS]||[],be=e=>[b_,bp,bw][ag](e[c$]),ke=pe(we,a,be),ve=we[af](be).map(e=>e[ac])
if(ke||g(se[bt]+" has no Technique "+a+a3+(ve[aa]?q(oe,ae(ve,a)||bd)+". Boosts: "+ve[aL](aw)+a3:" They have no Boost.")),bp===ke[c$]||bw===ke[c$]){const t=await async function(game,t,n,a,i,s,r,c,h,d,k,v,_){const S=await game.files("Technique").get(r[ac]),x=e=>S?.limits?.[a9](t=>t.key===e),M=(S?.[cw]||[]).map(e=>e.key),N=aj===a[aC]&&!(i&&!i[aK]),j=await F(game,t,a,s,i,r,S),C=c||s,I=t[am][aM](e=>o(e[ac])===o(C))||null
V(n,C,s,r,v,_),aF===I?.out&&g(C+" is dead. Nothing was used."+q(s,r[ac])+a3)
const O=o(C)===o(s),R=L(n,s),P=r[aD]||0
N&&P>(a[aD]||0)&&U(a,r)
const W=i&&I&&!O?f(i,I):null,A=a[c1]?.[aM](e=>e.key===r.key)||{}
let B
const E=[],K=new Map
if(bp===r[c$]){x(bD)&&!O&&g(r[ac]+" heals only "+s+" (Self Limit). Nothing was used."+q(s,r[ac])+a3),x(bE)&&O&&g(r[ac]+" cannot heal "+s+" (Ally Limit). Nothing was used. Run Fight again with boost target: the ally to heal.")
const l=Math.max(1.5,((b(A.reach,"")||{spaces:1})[ca]||1)+.5)
W>l&&g(C+c8+W.toFixed(1)+ch+s+bY+r[ac]+c_+(l<=1.5?"only someone beside them":Math.floor(l)+" spaces")+". Nothing was used. Move closer first.")
const c=$(t,i,s,C,h,d,k,r,S,A),u=[dg,ar][ag](a[aA]),f=S?.[aV]?.[a9](e=>"perfect-cleansing"===e.key)?100:S?.[aV]?.[aM](e=>"cleansing"===e.key)?.rank||0,m=[],v=[]
for(const t of c[af](e=>aF!==e.out)){const i=t[aK]||t.of,l=i&&e[i[ad]],c=l?D(await game.files(l).get(i),t):o(t[ac])===o(s)?a:null
if(!c){E[av](t[ac]+": no sheet, heal by hand")
continue}if(ar===c[aA]){v[av](t[ac])
continue}const h=!!t[aK]||a===c&&N&&o(t[ac])===o(s),d=c[a1]?.[a9](e=>/aggravated-wounds/[bG](o(e.key)))
let g=r[bp]||0
u&&(g=Math.ceil(g/2)),d&&(g=Math.ceil(g/2))
const b=c[bm]||0,k=t[aQ]||{},_=h?c.hp||0:aH==typeof k.hp?k.hp:b,S=Math.min(b,_+g),x=f?p(w(y(n,t[ac])))[af](e=>"▼"===e.sign).sort((e,t)=>e.timed-t.timed)[al](0,f):[]
m[av]({p:t,f:c,own:h,aggravated:d,max:b,before:_,after:S,gone:x})}E[aa]||m[aa]||!v[aa]||g(v[aL](aw)+(v[aa]>1?" are flunkies":" is a flunky")+": a flunky has no Health to heal. Nothing was used. Heal someone who has Health."),v[aa]&&E[av](v[aL](aw)+": a flunky has no Health to heal"),!E[aa]&&m[aa]&&m.every(e=>e.before>=e.max&&!e.gone[aa])&&g(C+" is at full Health. Nothing was used.")
const _={}
for(const{p:e,f:n,own:i,aggravated:s,max:r,before:l,after:c,gone:f}of m)i&&await n[a4]({hp:c,...f[aa]?{conditions:(n[aN]||[])[af](e=>!f[a9](t=>t.timed?/^Weakened: .* \(fight\)$/[bG](e):o(e)===t[b1]+" (fight)"))}:{}}),t[am][ag](e)&&(!i||e.out&&c>0)&&(_[e[ac]]=i?{out:null}:{details:{hp:c},out:c>0?null:e.out||null}),E[av](e[ac]+" Health "+l+b2+c+"/"+r+(u?" (half: "+a[aA]+c6:"")+(s?" (half: Aggravated Wounds)":"")+(l<=0&&c>0?", back on their feet":"")),f[aa]&&(K.set(o(e[ac]),f.map(e=>e.raw)),E[av]("Cleansing ends "+f.map(e=>e.raw[al](2)[an](/\s*·.*$/,""))[aL](aw)+b$+e[ac]))
Object.keys(_)[aa]&&await game.currentState.update({people:_}),B={healed:r[ac]+bh+E[aL](bY)}}else{(h?.[aa]||d?.[aa])&&g(r[ac]+" protects one target."),W>5.5&&g(C+c8+W.toFixed(1)+ch+s+": a barrier goes up within 5 spaces of its user. Nothing was used.")
const e="blast"===S?.[cN]||!S?.[cN]&&M[ag](bs),n=e&&I?t[am][af](e=>e!==I&&u(e)&&m(e,I)).map(e=>e[ac]):[]
n[aa]&&g(bT+r[ac]+" is a ring: the spaces beside "+C+" must be empty, and "+n[aL](aw)+" stand there. Shield someone else, or use the Support action another way.")
const i="mind"===o(r[cR])?az:c5,c=a[ay]?.[i]||0,f="▲ Barrier "+(r.core_power||1)+aw+l(i)+bn+c+", by "+s+(M[ag]("selective-barrier")?", selective":"")+(M[ag]("high-barrier")?", high":"")
E[av](f[al](2)),B={barrier:r[ac]+" shields "+C+b6+(e?"a ring":"a wall")+", Core Power "+(r.core_power||1)+c6,item:f}}let Z=null
const Q=z(n,e=>{let t=e
const n=K.get(o(e.ref?.[ac]))
return n&&(t=H(t,e=>e.map(e=>e.raw)[af](e=>!n[ag](e))[aL](bI)||"—")),B.item&&e.ref&&o(e.ref[ac])===o(C)&&(t=H(t,e=>Z=e[af](e=>!e[b1][ah](bw)).map(e=>e.raw)[aq]([B.item])[aL](bI))),T(t,R,s)})
B.item&&(!Z||Z[aa]>160)&&X(C),await G(game,n,Q)
const Y=await J(game,j,a,N,s,r),{item:ee,...te}=B
return{...te,action_spent:R,stamina_spent:N?P:0,tell_them:s+cu+r[ac]+(O?"":b$+C)+bh+E[aL](bY)+a3+Y+(B[bw]?" An attack from beyond it meets it first: Attack rolls Core Power against Core Power, and either way it breaks. To move through it, win opposed Active Attributes, then remove it from the row.":"")}}(game,ee,te,se,ie,oe,ke,s,k,v,_,ne,ae)
return bp===ke[c$]&&await ge(Y,{sync:!0}),t}b_!==ke[c$]&&g(ke[ac]+" is not a Boost (it is "+ke[c$]+"). "+("transformation"===ke[c$]?"Run Transform with character: "+se[bt]+b9+ke[ac]+a3:/damage|weaken/[bG](ke[c$])?"Run Fight with attack: attacker "+oe+", technique "+ke[ac]+", defender <the target>.":"Narrate it."))
{const e=N(se,ke[ac])
e&&g(se[bt]+" is not in "+e+" form. Run Transform with character: "+se[bt]+db+e+" first, then this Boost.")}const _e=se.forms_view?.[aM](e=>bC!==e.kind&&o(e[ac])===o(ke[ac]))
_e?.ready&&g(ke[ac]+" is also "+se[bt]+"'s form, and it is open. Nothing was changed. Run Transform with character: "+se[bt]+db+_e[ac]+" instead, so the look changes too.")
const Se=_e?"The "+_e[ac]+" look stays locked ("+_e.status+"): only the Boost applies.":null,xe=ke[aD]||0
if(re&&xe>(se[aD]||0)){const e=we[af](e=>b_===e[c$]&&(e[aD]||0)<=(se[aD]||0)).map(e=>e[ac])
U(se,ke,e[aa]&&q(oe,e[0])+a3)}const Me=await game.files("Technique").get(ke[ac]),Ne=(Me?.skill_grants||[]).map(e=>l(e.skill?.slug||e.skill)+bn+(e.rank||1))
if(Ne[aa]||g(ke[ac]+" lists no Skills to grant: write its effect on the row by hand."),Me?.limits?.[a9](e=>b0===e.key))for(const e of Me.flaw_grants||[])Ne[av](l(e.flaw?.slug||e.flaw)+bn+(e.rank||1))
const je=s||oe,Te=await F(game,ee,se,oe,ie,ke,Me,o(je)===o(oe)),Fe=(V(te,je,oe,ke,ne,ae),L(te,oe)),qe=se[c1]?.[aM](e=>e.key===ke.key),$e=Me?.[cw]||[],Ce=k?.[aa]||v?.[aa]||qe?.shape?.line||qe?.shape?.radius||$e[a9](e=>bs===e.key||bu===e.key)?$(ee,ie,oe,je,k,v,_,ke,Me,qe):[{name:je}],Ie=new Set(Ce.map(e=>o(e[ac]))[af](e=>{const t=y(te,e)
return t&&!p(w(t))[a9](e=>"▲"===e.sign&&(e[b1]===o(ke[ac])||e[b1][ah](o(ke[ac])+":")))}))
Ie.size||g(ke[ac]+" is already active on every eligible target. Nothing was used.")
const Oe=await ge(Y,{boost:[...Ie],userName:oe,spend:Fe,skills:Ne,rounds:Te.brief,source:ke[ac],skill_grants:Me.skill_grants,flaw_grants:Te.r(b0)?Me.flaw_grants:[]}),Re=await J(game,Te,se,re,oe,ke),Pe=Oe.does,We=Ce[af](e=>Oe.recipients[ag](o(e[ac]))).map(e=>e[ac])
return{boost:ke[ac]+b$+We[aL](aw)+bh+Ne[aL](aw)+" for "+Te.brief+" rounds",attack_will_count:Pe,action_spent:Fe,stamina_spent:re?xe:0,tell_them:oe+cu+ke[ac]+(We[aa]>1||o(We[0])!==o(oe)?b$+We[aL](aw):"")+bh+(Pe[aa]?Pe[aL](aw):Ne[aL](aw))+" for "+Te.brief+" rounds."+Re+(Se?bn+Se:"")}})(n,{...a,game,spent:v})
return!x||"object"!=typeof x||Array.isArray(x)?x:{...x,spent:v}}(n,a),card(e){const t=e[b_]||e.healed||e[bw]||e.skill
return t?{type:"Frame",props:{eyebrow:(e[b_]?"Boost":e.healed?"Healing":e.skill?"Skill":"Barrier")+cs+(e.stamina_spent||0)+" Stamina",title:t,icon:"shield",tone:"success"},children:[{type:"Facts",props:{items:[e[b_]?{label:"Activated",value:(e.attack_will_count||[])[aL](cs)||"see the Fighters row"}:null,{label:"Uses",value:(e.action_spent||bc)+" action"}][af](Boolean)}}]}:null}})

