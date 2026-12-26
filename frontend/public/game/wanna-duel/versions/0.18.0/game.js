var Cv=Object.defineProperty;var at=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Rv=(n,e)=>{for(var t in e)Cv(n,t,{get:e[t],enumerable:!0})};function vs(n,e,t,i=16,s=20){n.action=t>=0&&t<i+s?{key:e,age:t,wind:i,recovery:s,angle:n.angle}:null}function Pv(n){return n<Rt.open?"early":n<Rt.close?"duet":"solo"}function lf(n,e){let[t,i]=n;i.hit=0;let s=Math.sin(Math.PI*Vt(e/49)),r=Math.sin(Math.PI*Vt((e-39)/48));if(t.x=-2.55+s*1.15+Vt((e-64)/37)*1.18,i.x=2.22-r*1.16-Vt((e-66)/35)*1.13,t.z=.58,i.z=-.66,t.vx=i.vx=0,t.angle=Oa,i.angle=-Oa,e<45?vs(t,"fire",e-8):e<77?vs(t,"spell",(e-45)*.54,14,18):vs(t,"fire",Math.min(12,(e-77)*.6)),e<41)vs(i,"slash",e-13,20,8);else if(e<85)vs(i,"fire",e-46);else{let o=Vt((e-90)/11);i.angle=-Oa-o*.73,i.height=.17*o,vs(i,"spell",o*14,20,16)}}function Iv(n,e,t){let[i,s]=n,r=Vt(e/27),o=Vt(e/25);i.x=-1.37+(t?-2.64:1.62)*r,i.z=.58+.65*r,i.angle=Oa+(t?-1.42:0)*r,vs(i,"fire",t?12*(1-Vt(e/19)):12+e*.36),s.x=1.09-1.06*o,s.angle=-Oa-.73+Vt(e/45)*Math.PI*2,s.height=.17*(1-o)+.32*Math.sin(Math.PI*o),vs(s,"fire",Math.min(26,e*.68),21,24),e>44&&(s.angle+=.72*Vt((e-44)/20),vs(s,"slash",Math.min(7,e-44),18,14),t&&(s.hit=.17*Math.sin(Math.PI*Vt((e-54)/30))))}function bo(n,e=!1){if(!n.dance||n.dance.verdict)return;let t=e&&n.state.tick>=Rt.second?Rt.second:0;n.dance.early=e,n.state.tick=t,n.record.length=t,n.started=!1,n.dance.recover=0,lf(n.state.actors,t)}function rp(n,e){let t=n.dance,i=n.state;if(i.events=[],!n.started&&!e){if(t.recover>0){let o=Math.sin(Math.PI*--t.recover/26),a=i.actors[1];lf(i.actors,i.tick),a.x+=o*.38,a.angle+=o*.56,a.hit=o*.14}return}if(n.started||(n.started=!0,t.early=!1,t.recover=0,i.actors[1].hit=0),!t.verdict&&(!e||i.tick>=Rt.close)){let o=Pv(i.tick);if(o==="early"){t.misses++,bo(n,!0),t.recover=26,i.events.push({type:"hesitate"});return}t.verdict=o,t.at=i.tick,i.events.push({type:o})}let s=++i.tick,r=i.actors.map(o=>o.x);t.verdict?(Iv(i.actors,s-t.at,t.verdict==="duet"),s===t.at+34&&i.events.push({type:"bow"}),s>=t.at+Rt.finish&&(n.score=t.verdict)):(lf(i.actors,s),(s===Rt.first||s===Rt.second)&&i.events.push({type:"clack"}),s===Rt.open&&i.events.push({type:"invite"})),i.actors.forEach((o,a)=>o.vx=(o.x-r[a])*50)}function op(n,e,t=!1){let i=Math.min(n.record.length-1,Math.max(0,e)),s=n.record[i];if(t||n.score!=="duet"||i<n.dance.at)return s;let r=i-n.dance.at+1;return[{...n.record[Math.min(Rt.first+5,Rt.first-5+Math.floor(r*.32))][0],x:-1.37+1.55*Vt(r/26),vx:r<26?3:0,z:.58},s[1]]}var Rt,Vt,Oa,Mo=at(()=>{Rt={first:24,second:62,open:101,close:160,finish:88},Vt=n=>{let e=Math.max(0,Math.min(1,n));return e*e*(3-2*e)},Oa=Math.PI/2});function ap(n,e,t,i,s){let r=null,o=!1;function a(d){return!t()||r!==null?!1:(r=d,o=!0,s(),!0)}function l(d){r===d&&(r=null)}function c(){r=null,o=!1}function h(d){r===d&&(c(),i())}for(let d of[n,e])d.addEventListener("pointerdown",u=>{u.button!==0||!a(u.pointerId)||(u.preventDefault(),d.setPointerCapture(u.pointerId))}),d.addEventListener("pointerup",u=>l(u.pointerId)),d.addEventListener("pointercancel",u=>h(u.pointerId)),d.addEventListener("lostpointercapture",u=>h(u.pointerId));return window.addEventListener("keydown",d=>{!t()||d.metaKey||d.altKey||d.ctrlKey||(d.code==="KeyJ"||d.code==="Space"&&(d.target===n||d.target===document.body))&&(d.preventDefault(),d.repeat||a(d.code))}),window.addEventListener("keyup",d=>l(d.code)),{clear:c,read(){let d=r!==null||o;return o=!1,d}}}var lp=at(()=>{});function cp(n,e,t,i,s,r,o){if(!e?.length)return;let a=Math.min(t,e.length),l=h=>{let d=e[h][0],u=h/Math.max(e.length-1,90);return[i-s*u,r+37*d.z+12*(d.x+2.55)-31*d.height+5*Math.sin(u*13)]},c=n.createLinearGradient(0,300,0,540);c.addColorStop(0,o?"#a434208c":"#163233a1"),c.addColorStop(1,"#73635100"),n.beginPath(),n.moveTo(i,548);for(let h=0;h<a;h++)n.lineTo(...l(h));n.lineTo(l(a-1)[0],548),n.fillStyle=c,n.fill(),n.lineCap="round";for(let h=1;h<a;h++){let d=e[h][0],[u,f]=l(h),[m,x]=l(h-1),p=d.dash>0||Math.abs(x-f)>42;for(let g=0;g<11;g++){if(p&&g%3===0)continue;let _=w=>Math.sin(w*.25+g)*1.45+(g-5)*(p?4.4:1.16);n.beginPath(),n.moveTo(m,x+_(h-1)),n.lineTo(u,f+_(h)),n.lineWidth=p?1:1+(1-Math.abs(g-5)/6)*3,n.strokeStyle=o?"#9c2a1b9c":"#172d30a1",n.stroke()}if(p||d.action?.age===1){n.fillStyle=o?"#aa291b9a":"#19262989";for(let g=0;g<13;g++)n.beginPath(),n.arc(u+25*Math.cos(g*7),f+35*Math.sin(g*33),.6+g%4,0,2*Math.PI),n.fill()}}}function cf(n,e,t,i){n.save(),n.fillStyle="#f8e6bacc",n.fillRect(222,261,1156,296);for(let s of[252,554]){let r=n.createLinearGradient(0,s,0,s+16);r.addColorStop(0,"#261814"),r.addColorStop(.4,"#b97130"),r.addColorStop(1,"#301911"),n.fillStyle=r,n.fillRect(198,s,1204,16);for(let o of[209,1377])n.fillStyle="#c49657",n.fillRect(o,s,15,16)}n.beginPath(),n.rect(222,268,1156,286),n.clip(),n.fillStyle="#c2432590",n.beginPath(),n.arc(1058,345,48,0,2*Math.PI),n.fill(),cp(n,e,i,1300,965,386,!1),cp(n,t,i,1300,965,437,!0),n.restore()}function hp(n,e,t,i){let s=document.createElement("canvas");s.width=1600,s.height=620,s.setAttribute("aria-label","\u4EE5\u672C\u5C40\u52A8\u4F5C\u7ED8\u6210\u7684\u5C71\u6C34\u624B\u5377");let r=s.getContext("2d");r.fillStyle="#e1b879",r.fillRect(0,0,1600,620),r.fillStyle="#ffecc3",r.fillRect(19,19,1562,582),r.lineWidth=2,r.strokeStyle="#9e7755",r.strokeRect(34,34,1532,552),r.save(),r.translate(-37,-203),r.scale(1.05,1.21),cf(r,n,t?e:null,1/0),r.restore(),r.save(),r.beginPath(),r.rect(196,124,1134,338),r.clip();for(let o=0;o<5;o++){r.fillStyle=["#284e5620","#48726f38","#18373b33","#3b484036","#1a373857"][o],r.beginPath(),r.moveTo(195,470);for(let a=0;a<=1140;a+=3){let l=180*Math.sin(a/1140*Math.PI),c=240+40*o+l+Math.cos(a*.023+o*3)*21+Math.sin(a*.048+o)*7+Math.cos(a*1.33)*3;r.lineTo(a+195,c)}r.lineTo(1335,470),r.fill()}return i?.(r,t?e:n),r.restore(),r.fillStyle="#301a12",r.font='bold 61px "Kaiti SC",serif',r.fillText(t?"\u4ECA\u4EBA\u7EED":"\u534A\u5E45\u65E7\u753B",106,90),r.font='26px "Songti SC",serif',r.fillText("\u957F\u5B89\u591C\u8BDD\u3000\xB7\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB",1125,82),r.font='bold 30px "Kaiti SC",serif',r.fillText(t?"\u58A8\u7EBF\u4E3A\u521D\u89C1\uFF0C\u6731\u7EBF\u4E3A\u91CD\u9022\u3002":"\u7559\u4E00\u534A\uFF0C\u7ED9\u8BB0\u4E0D\u5F97\u7684\u90A3\u4E2A\u4EBA\u3002",154,545),r.fillStyle="#9c2c1a",r.fillRect(1407,488,65,75),r.fillStyle="#fff1ce",r.font='bold 30px "Kaiti SC",serif',r.fillText("\u8FC7",1425,522),r.fillText("\u62DB",1425,552),s}var hf=at(()=>{});function On(n,e){n.x=Math.min(dn[0]-e,Math.max(e-dn[0],n.x)),n.z=Math.min(dn[1]-e,Math.max(e-dn[1],n.z))}function up(n,e,t=0){let i=Math.sin(e),s=Math.cos(e),r=Math.abs(i)<1e-9?1/0:((i>0?1:-1)*(dn[0]-t)-n.x)/i,o=Math.abs(s)<1e-9?1/0:((s>0?1:-1)*(dn[1]-t)-n.z)/s;return Math.max(0,Math.min(r,o))}function Ir(n,e,t,i){let s=t.x-n.x,r=t.z-n.z,o=Math.sin(e),a=Math.cos(e),l=s*o+r*a,c=s*a-r*o,h=i*i-c*c;if(h<=0)return 1/0;let d=Math.sqrt(h);return l+d<=1e-8?1/0:Math.max(0,l-d)}function ys(n,e,t,i,s=0,r){let o=Math.min(i,up(e,t,s));for(let a of n.obstacles)a.hp&&a!==r&&(o=Math.min(o,Ir(e,t,a,a.r+s)));return o}function yn(n,e,t,i){return hn(e,t,ys(n,e,t,i,.48))}function sn(n,e,t){let i=Ge(e,t);return ys(n,e,dt(e,t),i,0,t)<i-1e-7}function _s(n,e,t,i,s,r,o=!1){let a={key:i,angle:s,wind:t.wind,recovery:t.recovery,age:0};if(t.retreat)a.from={x:e.x,z:e.z},a.landing=yn(n,e,s+Math.PI,t.retreat);else if(t.shape==="cross")o&&(a.manual=!0),a.landing=yn(n,e,s,Math.min(t.reach,Math.max(0,r)+(o?0:t.beyond)));else if(t.range){if(a.target=hn(e,s,Math.min(t.range,Math.max(0,r))),On(a.target,.48),t.shape==="jump"){for(let l of n.obstacles)if(l.hp&&Ge(a.target,l)<l.r+.48){let c=Ge(a.target,l)<1e-7?dt(l,e):dt(l,a.target),h=hn(l,c,l.r+.48);Ge(e,h)>t.range&&(h=hn(l,dt(l,e),l.r+.48)),a.target=h,On(h,.48)}}a.from={x:e.x,z:e.z}}return a}function Lr(n,e,t,i,s,r,o=-1,a=null){let l=up(e,t),c=Math.min(i,l),h=[];for(let[f,m]of n.obstacles.entries()){if(!m.hp||f===o)continue;let x=Ir(e,t,m,m.r+s);x<=c&&h.push({t:x,cover:f})}if(a){let f=Ir(e,t,a,Ei);f<=c&&h.push({t:f,actor:a.seat})}h.sort((f,m)=>f.t-m.t);let d=r&&h[0]?.cover!=null?h.shift():null,u=h[0];return{penetrated:d,end:u,length:u?.t??c,edge:l<=i}}function Ba(n,e,t,i,s){let r=hn(e,t,Fn),o=Lr(n,r,t,i.reach-Fn,uf(i),i.pierce,-1,s),a=o.length+Fn;return{...o,length:a,steps:Math.max(0,Math.ceil(o.length/((i.speed??15)*Ct))-1)}}var dn,Ct,Bn,Fn,Ei,Ge,dt,hn,uf,zn=at(()=>{dn=[12.9,7.2],Ct=.02,Bn=5,Fn=.42,Ei=.86,Ge=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),dt=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),hn=(n,e,t)=>({x:n.x+Math.sin(e)*t,z:n.z+Math.cos(e)*t});uf=n=>n.pierce?.38:.29});function dp(n,e,t){let i=t&1?1:-1;return e.mobs.map((s,r)=>{let o=s==="lantern"?3.6:-1,a=i*(r?-1:1)*(s==="fuse"?2.1:3.5),c=[{x:o,z:a},{x:6,z:a},{x:r?5:-3,z:i*(r?-1:1)*4.7},{x:r?9:-6,z:i*5}].find(d=>n.obstacles.every(u=>Ge(d,u)>u.r+.75)),h=s==="fuse"?12:22;return{...c,id:r,kind:s,hp:h,maxHp:h,ready:s==="fuse"?36:e.hard?192:92,until:0,angle:0,hurt:0}})}function za(n,e){n.hp<=0||(n.hp=Math.max(0,n.hp-e),n.hurt=7)}function ff(n,e,t,i){for(let s of n){let r=1<<s.id;!s.hp||e.grazed&r||Ir(e,t,s,.55+e.r)>i||(e.grazed=(e.grazed??0)|r,za(s,e.damage))}}function fp(n,e,t,i,s){let[r,o]=n.actors,a=t?3.4:So,l=c=>Ge(c,e)<=a&&!sn(n,e,c)&&!c.dash&&!c.height;if(t?(n.vault.kills++,s(n,r,10)):l(r)&&(i[0]+=12),l(o)){let c=t?22:16;i[1]+=c,t&&(r.stats.damage+=c)}n.events.push({type:t?"shatter":"fuse",seat:t?0:1,kind:t?r.kind:o.kind,x:e.x,z:e.z,r:a}),n.vault.rings.push({x:e.x,z:e.z,r:a,won:t,until:n.tick+19}),e.hp=0}function pp(n,e,t,i){let s=n.actors[0],r=n.vault;r.rings=r.rings.filter(o=>o.until>n.tick);for(let o of r.mobs){if(!o.hp){fp(n,o,!0,e,t);continue}if(o.hurt&&o.hurt--,o.until){if(n.tick<o.until)continue;o.kind==="fuse"?fp(n,o,!1,e,t):(i(n,o,1,o.angle,8.5,7),o.until=0,o.ready=n.tick+143);continue}if(n.tick<o.ready)continue;o.angle=dt(o,s);let a=Ge(o,s);if(o.kind==="fuse"){if(a<2.05&&!sn(n,o,s)){o.until=n.tick+53;continue}let l=yn(n,o,o.angle,.072),c=Ge(o,l)<.02?yn(n,o,o.angle+(o.id?1:-1)*1.55,.072):l;Object.assign(o,c)}else{if(sn(n,o,s)){let l=yn(n,o,o.angle+(o.z>0?1:-1)*1.3,.05);if(!r.fountain||Ge(l,r.fountain)>2.35){Object.assign(o,l);continue}}o.until=n.tick+48}}r.mobs=r.mobs.filter(o=>o.hp>0)}var So,mc,Va=at(()=>{zn();So=2.55,mc={fuse:"\u7206\u8424",lantern:"\u706F\u7075"}});function ke(n,e=n.action?.key){return wt[n.kind]?.skills[e]}function ji(n,e){return Math.cos(dt(n,e)-n.angle)<-.5}function ui(n,e){let t=ke(n);return t?.shape==="shield"&&n.action.age<t.wind&&Math.cos(n.action.angle-e)>=Math.cos(t.arc)}function fi(n){let e=ke(n),t=n.action;if(e?.pierce&&t.age<e.wind/2&&!n.cd.slash)return"slash";if(e?.shape==="shield"&&t.blocked&&!n.cd.spell)return"spell"}function df(n,e=0){let t=n.action,i=ke(n),s=(t?.age??0)+e;return n.stun>e*Ct||n.dash>e*Ct?0:!t||s>=t.wind+t.recovery?1:i.shape==="target"&&s>=9?.86:s>=i.wind?.48:i.shape==="jump"||i.retreat||i.shape==="cross"?0:.26}function js(n){return!n.stun&&!n.dash&&!n.cd.dash&&(!n.action||n.action.age>n.action.wind)}function Vn(n,e,t,i,s=0){let r=Ge(n,i),o=dt(n,i)-e.angle;switch(t.shape){case"target":case"jump":return Ge(e.target,i)<=t.reach+s;case"arc":return r<=t.reach+s&&Math.cos(o)>=Math.cos(t.arc);case"line":return r*Math.cos(o)>=0&&r*Math.cos(o)<=t.reach+s&&Math.abs(r*Math.sin(o))<=t.width+s;default:return r<=t.reach+s}}function mp({event:n,hit:e,smash:t,idOf:i}){function s(u,f,m){f.stats.counters=(f.stats.counters??0)+1,n(u,m,f)}function r(u,f,m,x,p){let g=p??["dash","slash","spell","fire"].find(v=>m[v]&&!f.cd[v]);if(!g)return;let _=ke(f,g),w=m.aimPoints?.[g];w&&(f.angle=dt(f,w));let b=f.angle;if(f.cd[g]=_.cooldown/50,g==="dash"){f.action=null;let v=m.dashAngle??(m.x||m.z?Math.atan2(m.x||0,m.z||0):b),T=yn(u,f,v,_.reach);n(u,"dash",f,f,1,{angle:v,length:Ge(f,T)}),f.departure={x:f.x,z:f.z,tick:u.tick},f.dir=v,Object.assign(f,T),f.kx=f.kz=0,f.dash=_.recovery/50;return}let M=f.action=_s(u,f,_,g,b,w?Ge(f,w):m.distance??x,m.manual);p==="spell"&&(M.reprisal=!0),_.shape==="guard"&&(f.guard=_.wind/50,n(u,"ward",f)),g==="spell"&&f.stats.cast++,n(u,{fire:"throw",slash:"slash",spell:"cast"}[g],f,f,1,{action:g,reprisal:!!M.reprisal})}function o(u,f,m,x){for(let T of hi)f.cd[T]=Math.max(0,Math.round(f.cd[T]*50-1)/50);for(let T of["dash","guard","hit","stun"])f[T]=Math.max(0,Math.round(f[T]*50-1)/50);f.cd.dash||delete f.departure,f.action&&++f.action.age>=f.action.wind+f.action.recovery&&(f.action=null);let p=fi(f);m.dash&&js(f)&&f.action?(Number.isFinite(m.angle)&&(f.angle=m.angle),r(u,f,m,x,"dash")):p&&m[p]&&!f.stun?(p==="slash"&&n(u,"feint",f),Number.isFinite(m.angle)&&(f.angle=m.angle),r(u,f,m,x,p)):!f.action&&!f.dash&&!f.stun&&(Number.isFinite(m.angle)&&(f.angle=m.angle),r(u,f,m,x));let g=f.action,_=ke(f);if(f.height=0,(_?.shape==="jump"||_?.retreat)&&g.age>=Bn-1&&g.age<=g.wind){let T=(g.age-Bn+1)/(g.wind-Bn+1),y=g.landing??g.target;f.x=g.from.x+(y.x-g.from.x)*T,f.z=g.from.z+(y.z-g.from.z)*T,f.height=g.age===g.wind?0:(_.retreat?1.25:2.15)*Math.sin(Math.PI*T),f.kx=f.kz=f.vx=f.vz=0;return}let w=m.x||0,b=m.z||0,M=df(f),v=wt[f.kind].speed*M/Math.max(1,Math.hypot(w,b));f.vx=w*v+f.kx,f.vz=b*v+f.kz,f.kx*=.78,f.kz*=.78,f.x+=f.vx/50,f.z+=f.vz/50,On(f,.48)}function a(u,f,m){return!f.dash&&(!f.height||m.air)?!1:(s(u,f,f.dash?"evade":"vault"),!0)}function l(u,f){f.stats.parry++,f.guard=0,f.action=null,s(u,f,"parry")}function c(u,f,m){return ui(f,m)?(f.action.blocked=!0,s(u,f,"block"),!0):!1}function h(u,f,m,x,p,g,_){if(["guard","shield","cross"].includes(p.shape))return;if(p.shape==="bolt"){let T=x.angle,y=p.speed??15;n(u,"loose",f,f,1,{action:x.key,heavy:!!p.pierce}),u.shots.push({...hn(f,T,Fn),seat:f.seat,kind:p.speed?"arrow":"ray",id:i(u),vx:Math.sin(T)*y,vz:Math.cos(T)*y,r:uf(p),remaining:p.reach-Fn,...p.pierce?{pierce:!0}:{},damage:p.damage});return}let w=x.target??f;n(u,"swing",f,w,p.reach,{action:x.key,angle:x.angle});let b=Vn(f,x,p,m),M=b&&(x.target||!sn(u,f,m)),v=!1;if(u.vault&&f.seat===0)for(let T of u.vault.mobs)Vn(f,x,p,T,.32)&&(x.target||!sn(u,f,T))&&(za(T,p.damage),v=!0);if(!M&&!v&&n(u,"miss",f,m,1,{reason:b?"cover":Ge(w,m)>p.reach?"range":"angle",key:x.key}),!M&&m.departure&&(m.dash||x.target&&m.departure.tick>=u.tick-x.age)&&Vn(f,x,p,m.departure)&&(x.target||!sn(u,f,m.departure))&&s(u,m,"evade"),M&&!a(u,m,p)){if(!p.ground&&p.shape!=="circle"&&c(u,m,dt(m,f))){x.stopped=!0;return}if(m.guard&&!p.ground&&p.shape!=="circle"){l(u,m);let T=ke(m,"slash");Ge(f,m)<=T.reach&&e(u,m,f,T.damage,dt(m,f),10,g,"riposte"),f.stun=.28}else{let T=p.shape==="circle",y=T&&m.height>0;y&&(m.action=null,m.height=0,m.stun=.36,s(u,f,"drop"));let A=p.back&&(x.flank||ji(m,f));A&&n(u,"backstab",f,m),x.reprisal&&n(u,"reprisal",f,m);let R=!1;if(p.shove){ke(m)?.ground&&m.action.age<m.action.wind&&(m.action=null,s(u,f,"interrupt"));let L=dt(f,m),F=yn(u,m,L,p.shove);R=Ge(m,F)<p.shove-.025,x.stopAt=Math.max(0,Ge(f,F)-1.12),_.push([m,F]),R&&n(u,"slam",f,F)}e(u,f,m,p.damage+(y?8:0)+(A?p.back:0)+(R?p.wall:0),dt(w,m),p.shove?0:T?27:p.ground?14:5,g,p.shape)}}}function d(u,f){for(let p of u.actors)if(ke(p)?.back&&p.action.age===0){let g=u.actors[1-p.seat];p.action.flank=ji(g,p)&&Ge(p,g)<=ke(p).reach}let m=u.actors.filter(p=>p.action&&p.action.age===p.action.wind),x=[];for(let p of m)h(u,p,u.actors[1-p.seat],p.action,ke(p),f,x);for(let p of m){let g=p.action,_=ke(p);_?.shape==="cross"?(n(u,"cross",p,p,1,{end:g.landing}),Object.assign(p,g.landing)):_?.shove&&!g.stopped&&!p.stun&&!x.some(([w])=>w===p)&&x.push([p,yn(u,p,g.angle,Math.min(g.stopAt??_.travel,_.travel))])}for(let p of m)ke(p)?.shape==="cross"&&!p.action.manual&&(p.angle=dt(p,u.actors[1-p.seat]),p.action.angle=p.angle);for(let p of m){let g=ke(p);if(!(!g||["bolt","guard","shield","cross"].includes(g.shape)))for(let _ of u.obstacles)_.hp&&Vn(p,p.action,g,_,_.r*.7)&&(p.action.target||!sn(u,p,_))&&t(u,p,_,g.damage)}for(let p of m){let g=ke(p);g?.travel&&!g.shove&&!p.stun&&Object.assign(p,yn(u,p,p.action.angle,g.travel))}for(let[p,g]of x)Object.assign(p,g);for(let p of u.shots){let g=u.actors[p.seat],_=u.actors[1-p.seat],w=Math.atan2(p.vx,p.vz),b=Math.min(p.remaining,Math.hypot(p.vx,p.vz)*Ct),M=Lr(u,p,w,b,p.r,p.pierce,p.passed,_);if(M.penetrated&&(u.vault&&p.seat===0&&ff(u.vault.mobs,p,w,M.penetrated.t),p.passed=M.penetrated.cover,p.pierce=!1,t(u,g,u.obstacles[p.passed],p.damage),p.damage-=9,n(u,"pierce",g,hn(p,w,M.penetrated.t))),u.vault&&p.seat===0&&ff(u.vault.mobs,p,w,M.length),Object.assign(p,hn(p,w,M.length)),p.remaining=M.edge?0:p.remaining-M.length,p.passed!=null&&Ge(p,u.obstacles[p.passed])>=u.obstacles[p.passed].r+p.r&&delete p.passed,M.end?.cover!=null){t(u,g,u.obstacles[M.end.cover],p.damage),n(u,"miss",g,p,1,{reason:"cover"}),p.remaining=0;continue}if(!M.end){p.remaining<=1e-8&&n(u,"miss",g,p,1,{reason:"flight"});continue}if(_.dash){s(u,_,"evade"),p.remaining=0;continue}if(c(u,_,w+Math.PI)){p.remaining=0;continue}if(_.guard){l(u,_),p.seat=_.seat,p.damage+=7,p.remaining=1044*Ct;let v=dt(p,g);p.vx=Math.sin(v)*18,p.vz=Math.cos(v)*18}else{if(p.kind==="orb"&&_.seat===0){if(_.lastOrbWave===p.wave){p.remaining=0;continue}_.lastOrbWave=p.wave}p.pierce===!1&&n(u,"through",g,_),e(u,g,_,p.damage,w,5,f,"bolt"),p.remaining=0}}u.shots=u.shots.filter(p=>p.remaining>1e-8)}return{move:o,resolve:d}}var _n,wo,wt,hi,Jn=at(()=>{Va();zn();_n=(n,e,t,i,s,r,o,a={})=>({name:n,shape:e,wind:t,recovery:i,cooldown:s,damage:r,reach:o,...a}),wo=_n("\u95EA\u73B0","flash",0,8,230,0,4.4),wt={duelist:{name:"\u5251\u58EB",title:"\u8FC5\u65A9 \xB7 \u89C1\u62DB\u62C6\u62DB",hp:173,speed:6.25,hint:"\u67B6\u53CD\u80FD\u63A5\u4F4F\u5200\u5251\u3001\u53CD\u5C04\u98DE\u5F39\u3002\u770B\u89C1\u5730\u9762\u91D1\u7EB9\u5C31\u6362\u4F4D\uFF0C\u522B\u786C\u63A5\u3002\u7A81\u523A\u80FD\u6253\u5230\u7A7A\u4E2D\u3002",skills:{fire:_n("\u5FEB\u65A9","arc",7,11,39,12,2.95,{arc:1.14}),slash:_n("\u67B6\u53CD","guard",20,10,122,14,3.8),spell:_n("\u7A81\u523A","line",20,12,172,20,6.4,{width:1.02,travel:4.15,air:!0}),dash:wo}},breaker:{name:"\u5927\u5251\u58EB",title:"\u8DF3\u5288 \xB7 \u88C2\u5730\u538B\u5236",hp:214,speed:4.95,hint:"\u8DF3\u5288\u817E\u7A7A\u65F6\u80FD\u8D8A\u8FC7\u88C2\u5730\u548C\u843D\u661F\u3002\u88C2\u5730\u65E0\u6CD5\u67B6\u53CD\uFF0C\u843D\u70B9\u9501\u5B9A\u540E\u5C0F\u5FC3\u5BF9\u624B\u7ED5\u80CC\u3002",skills:{fire:_n("\u6A2A\u626B","arc",16,16,53,22,3.7,{arc:1.55}),slash:_n("\u8DF3\u5288","jump",27,18,221,24,2.7,{range:6.6,near:3.3,ground:!0}),spell:_n("\u88C2\u5730","arc",32,23,255,33,5.45,{arc:1.09,ground:!0}),dash:wo}},arcanist:{name:"\u6CD5\u5E08",title:"\u843D\u661F \xB7 \u5C01\u9501\u843D\u70B9",hp:148,speed:5.15,hint:"\u843D\u661F\u903C\u5BF9\u65B9\u4EA4\u95EA\u3002\u7B49\u5927\u5251\u58EB\u8D77\u8DF3\u65F6\u7528\u65A5\u73AF\u51FB\u843D\uFF0C\u5F39\u9053\u88AB\u67B6\u53CD\u540E\u8BB0\u5F97\u6A2A\u79FB\u3002",skills:{fire:_n("\u661F\u5F39","bolt",10,12,48,13,17.5,{air:!0}),slash:_n("\u65A5\u73AF","circle",7,12,175,13,4.35,{air:!0}),spell:_n("\u843D\u661F","target",37,8,270,29,3.35,{range:12,near:5.5,ground:!0}),dash:wo}},ranger:{name:"\u5F13\u7BAD\u624B",title:"\u8DC3\u5C04 \xB7 \u62C9\u5F00\u5C04\u7A0B",hp:162,speed:5.65,hint:"\u8DC3\u5C04\u5411\u540E\u817E\u7A7A\u3002\u7A7F\u6797\u7BAD\u80FD\u7A7F\u4E00\u5C42\u63A9\u4F53\uFF0C\u8D77\u624B\u524D\u534A\u6BB5\u53EF\u7528\u8DC3\u5C04\u64A4\u62DB\uFF0C\u4ECD\u6D88\u8017\u51B7\u5374\u3002",skills:{fire:_n("\u8F7B\u7BAD","bolt",8,11,44,12,18,{air:!0,speed:19}),slash:_n("\u8DC3\u5C04","bolt",20,10,185,12,15,{air:!0,speed:18,retreat:3.8}),spell:_n("\u7A7F\u6797\u7BAD","bolt",30,16,215,29,24,{air:!0,speed:24,pierce:!0}),dash:wo}},shade:{name:"\u523A\u5BA2",title:"\u7A7F\u5F71 \xB7 \u60E9\u7F5A\u80CC\u8EAB",hp:174,speed:6.55,hint:"\u7A7F\u5F71\u540E\u671D\u53CD\u65B9\u5411\u63A5\u80CC\u523A\u3002\u8D81\u5BF9\u65B9\u51FA\u62DB\u9501\u5411\u65F6\u80CC\u523A\uFF0C\u6B63\u9762\u4F24\u5BB3\u8F83\u4F4E\u3002\u7A7F\u5F71\u4E0D\u514D\u4F24\u3002",skills:{fire:_n("\u5203\u821E","arc",6,9,32,12,2.9,{arc:1.23}),slash:_n("\u7A7F\u5F71","cross",15,2,110,0,6.5,{beyond:1.55,near:4}),spell:_n("\u80CC\u523A","arc",14,10,132,17,3.1,{arc:.95,back:21}),dash:wo}},warden:{name:"\u76FE\u536B",title:"\u4E3E\u76FE \xB7 \u903C\u5899\u731B\u51FB",hp:217,speed:5.15,hint:"\u4E3E\u76FE\u9501\u5B9A\u6B63\u9762\uFF0C\u6321\u4F4F\u53EF\u63A5\u76FE\u51B2\u3002\u649E\u5899\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u8FD8\u80FD\u6253\u65AD\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u3002",skills:{fire:_n("\u9524\u51FB","arc",12,14,44,18,3.25,{arc:1.32}),slash:_n("\u4E3E\u76FE","shield",39,10,170,0,1.68,{arc:Math.PI*65/180}),spell:_n("\u76FE\u51B2","line",20,16,178,20,6.15,{width:1.2,travel:4.5,shove:2.45,wall:12}),dash:wo}}},hi=["fire","slash","spell","dash"]});function gp(n){let e=n.height?0:df(n,1);return(wt[n.kind]?.speed??6.55)*Ct*e}function To(n){let e={x:n.x,z:n.z};return On(e,Ur),e}function mf(n,e,t){let i=e.x-n.x,s=e.z-n.z,r=i*i+s*s;if(!r)return!1;let o=Math.min(1,Math.max(0,((t.x-n.x)*i+(t.z-n.z)*s)/r)),a=n.x+o*i-t.x,l=n.z+o*s-t.z;return a*a+l*l<(t.r+Ur-1e-7)**2}function Ao(n,e,t){return!t.some(i=>mf(n,e,i))}function Dv(n,e,t){let i=To(e),s=t.find(a=>Ge(a,i)<a.r+Ur+gc);if(!s)return i;let r=dt(n,i),o=Ir(n,r,s,s.r+Ur+gc);return Number.isFinite(o)?To(hn(n,r,o)):To(hn(s,dt(s,n),s.r+Ur+gc))}function Uv(n){let e=n.flatMap(i=>{let s=(i.r+Ur+gc)/Math.cos(Math.PI/pf);return Array.from({length:pf},(r,o)=>To(hn(i,o*2*Math.PI/pf,s)))}).filter(i=>n.every(s=>Ge(i,s)>=s.r+Ur)),t=e.map(()=>[]);for(let i=0;i<e.length;i++)for(let s=i+1;s<e.length;s++){if(!Ao(e[i],e[s],n))continue;let r=Ge(e[i],e[s]);t[i].push([s,r]),t[s].push([i,r])}return{nodes:e,edges:t}}function Nv(n,e,t,i){let{nodes:s,edges:r}=i,o=s.map(()=>!1),a=s.map(f=>Ao(f,e,t)),l=s.map(f=>Ge(f,e)),c=s.map(f=>Ao(n,f,t)?Ge(n,f):1/0),h=s.map(()=>-1),d=-1;for(let f=0;f<s.length;f++){let m=-1,x=1/0;for(let p=0;p<s.length;p++)o[p]||c[p]+l[p]>=x||(m=p,x=c[p]+l[p]);if(m<0)break;if(a[m]){d=m;break}o[m]=!0;for(let[p,g]of r[m]){let _=c[m]+g;_>=c[p]||(c[p]=_,h[p]=m)}}if(d<0)return[];let u=[e];for(let f=d;f!==-1;f=h[f])u.push(s[f]);return u.reverse()}function xc(){let n=null,e=null,t=null,i=0,s=[],r=null;function o(){n=e=t=null,i=0}function a(c){!Number.isFinite(c?.x)||!Number.isFinite(c?.z)||n&&Ge(n,c)<.025||(n={x:c.x,z:c.z},e=null,i=0)}function l(c,h){if(!n)return Dr;let d=c.obstacles.filter(b=>b.hp>0);(d.length!==s.length||d.some((b,M)=>b.x!==s[M].x||b.z!==s[M].z||b.r!==s[M].r))&&(s=d.map(({x:b,z:M,r:v})=>({x:b,z:M,r:v})),r=null,e=null);let f=t&&Ge(t.position,h)>.28,m=gp(h);if(!m)return Dr;if(t&&(i=(h.x-t.position.x)*t.axes.x+(h.z-t.position.z)*t.axes.z>=.003||f?0:i+1,i>=36))return o(),Dr;if(!e||f||!Ao(h,e.path[0],s)){let b=Dv(h,n,s);Ao(h,b,s)?e={goal:b,path:[b]}:(r??=Uv(s),e={goal:b,path:Nv(h,b,s,r)})}let{goal:x,path:p}=e;if(!p.length||Ge(h,x)<=Lv)return o(),Dr;for(;p.length>1&&Ao(h,p[1],s);)p.shift();let g=p[0],_=Math.max(Ge(h,g),m),w={x:(g.x-h.x)/_,z:(g.z-h.z)/_};return t={position:{x:h.x,z:h.z},axes:w},w}return{set:a,clear:o,step:l,destination:()=>e?{...e.goal}:null,route:()=>e?.path.map(c=>({...c}))??[]}}function xp(n,e,t){let i=Math.hypot(t.x,t.z),s=gp(e);if(!i||!s)return t;let r=s/Math.max(1,i),o={x:e.x+t.x*r,z:e.z+t.z*r},a=To(o);for(let d of n.obstacles){if(d.hp<=0||!mf(e,a,d))continue;let u=e.x-d.x,f=e.z-d.z,m=u*u+f*f;if(!m)return Dr;let x=a.x-e.x,p=a.z-e.z,g=Math.min(0,(x*u+p*f)/m);a=To({x:a.x-g*u,z:a.z-g*f})}if(a.x===o.x&&a.z===o.z)return t;if(n.obstacles.some(d=>d.hp>0&&mf(e,a,d)))return Dr;let l={x:(a.x-e.x)/r,z:(a.z-e.z)/r},c=Math.sin(e.angle),h=Math.cos(e.angle);return t.x*c+t.z*h<-1e-7&&l.x*c+l.z*h>1e-7?Dr:l}var Ur,gc,pf,Lv,Dr,gf=at(()=>{zn();Jn();Ur=.48,gc=.015,pf=16,Lv=.045,Dr=Object.freeze({x:0,z:0})});function vp(n,e){let t=e.earned.length;if(t>=3)return null;let i=n.obstacles.map((o,a)=>o.x<=0?a:-1).filter(o=>o>=0);if(!i.length)return null;let s=i[(e.seed>>>t*5)%i.length],r=Object.keys(bs)[(e.seed%3+t)%3];return{floor:t,pillar:s,id:r,found:!1,loose:!1}}function yp(n){let{secret:e}=n.vault;if(!e||e.found)return;let t=n.obstacles[e.pillar],i=n.actors[0];if(!t||t.hp>0)return;let s=!e.loose;e.loose=!0,!i.height&&Ge(i,t)<=1.48&&(e.found=!0),(s||e.found)&&n.events.push({type:e.found?"key":"unlock",x:t.x,z:t.z,r:1,kind:i.kind,seat:0})}function _p(n,e,t){let i=e.vault.secret;if(!i?.found||e.result?.winner!==0||i.floor!==n.earned.length||n.reward?.floor===i.floor||!["rest","gift"].includes(t))throw Error("\u5BC6\u5BA4\u5C1A\u672A\u5F00\u653E\u6216\u5DF2\u9886\u53D6");let s=t==="gift"?i.id:null,r=s?bs[s].cost:0;if(e.actors[0].hp<=r)throw Error("\u751F\u547D\u4E0D\u8DB3");return{...n,reward:{floor:i.floor,gift:s,health:s?-r:30},discoveries:(n.discoveries??0)+1}}function bp(n,e){let t=e.vault.secret;return t?.found&&n.reward?.floor!==t.floor?bs[t.id]:null}var bs,xf=at(()=>{zn();bs={kiln:{name:"\u8D64\u7130\u7089",gift:"\u8840\u5951",effect:"\u4EA4\u51FA 20 \u70B9\u751F\u547D\uFF0C\u4E0B\u5BA4\u6BCF\u6B21\u547D\u4E2D\u5B88\u5C06\u8FFD\u52A0 4 \u70B9\u4F24\u5BB3",cost:20},well:{name:"\u7167\u6708\u4E95",gift:"\u53CC\u6CC9",effect:"\u4E0B\u5BA4\u6E05\u6CC9\u53EF\u7528\u4E24\u6B21\uFF0C\u79BB\u5F00\u540E\u518D\u8E0F\u5165\u5373\u53EF\u89E6\u53D1",cost:0},wind:{name:"\u98CE\u94C3\u53F0",gift:"\u8FFD\u98CE",effect:"\u4E0B\u5BA4\u524D\u4E09\u6B21\u666E\u653B\u989D\u5916\u5C04\u51FA\u4E24\u679A\u8FFD\u98CE\u7BAD",cost:0}}});function Sp(n){let e=n&1?["stone","tide"]:["tide","stone"],t=n&2?["edge","echo"]:["echo","edge"];return{stages:[{foe:"duelist",map:0,style:"balanced",choices:[e[0],t[0]]},{foe:n&4?"ranger":"arcanist",map:n&8?2:1,style:"kite",choices:[e[1],t[1]]},{foe:["breaker","warden","shade"][(n>>>4)%3],map:3,style:"rush",choices:[]}],earned:[]}}function wp(n,e,t){if(e!==n.earned.length||!n.stages[e]?.choices.includes(t))throw Error("\u672C\u5173\u65E0\u6CD5\u9009\u53D6\u8BE5\u7B26\u5370");return{...n,earned:[...n.earned,t]}}function vc(n,e){n.charms=[...e.earned],n.charms.includes("stone")&&(n.maxHp+=45,n.hp=n.maxHp)}function Tp(n,e){let t=n.charms.includes("echo")&&(n.stats.hit+1)%3===0,i=n.charms.includes("edge")&&e.hp*2<=e.maxHp;return(t?12:0)+(i?6:0)}var Mp,yc=at(()=>{Mp={stone:{name:"\u78D0\u77F3",effect:"\u751F\u547D\u4E0A\u9650 +45"},tide:{name:"\u56DE\u6F6E",effect:"\u6BCF\u6B21\u95EA\u73B0\u6062\u590D 18 \u70B9\u751F\u547D"},echo:{name:"\u53E0\u6D6A",effect:"\u6BCF\u7B2C 3 \u6B21\u547D\u4E2D\u8FFD\u52A0 12 \u70B9\u4F24\u5BB3"},edge:{name:"\u7834\u9635",effect:"\u5BF9\u624B\u534A\u8840\u4EE5\u4E0B\u65F6\u4F24\u5BB3 +6"}}});function vf(n,e){for(let t=n.length-1;t>0;t--){let i=kv(e+t*7919,t+1);[n[t],n[i]]=[n[i],n[t]]}return n}function Ap(n){let e=vf(["stone","spring","tide","frost"],n),t=vf(["nova","fan","echo","edge"],n^991),i=t.findIndex(a=>a==="nova"||a==="fan");[t[0],t[i]]=[t[i],t[0]];let s=vf(["arcanist","ranger","shade","warden"],n^127),r=[{foe:"duelist",style:"balanced",map:0,name:"\u5916\u5EAD",mobs:["fuse"]}],o=Array.from({length:3},(a,l)=>[0,1].map(c=>{let h=l===2;return{name:h?"\u738B\u5EA7":c?"\u7130\u5BA4":"\u6CC9\u5BA4",foe:h?"breaker":s[l*2+c],map:h?3:(n+l+c)%2+1,style:h?"rush":c?"counter":"balanced",mobs:h?[]:c?["fuse","lantern"]:[n>>>l+4&1?"fuse":"lantern"],hard:!!c,boss:h,heal:c?20:45,relic:c?t[l]:e[l]}}));return{vault:!0,seed:n,stages:r,doors:o,earned:[],revive:!0,hp:null}}function Ep(n,e,t,i){let s=n.doors[e]?.[t];if(!s||e!==n.earned.length||i<=0)throw Error("\u65E0\u6CD5\u8FDB\u5165\u8BE5\u95E8");return{...n,stages:[...n.stages,s],earned:[...n.earned,s.relic],hp:i+s.heal+(n.reward?.floor===e?n.reward.health:0),boon:n.reward?.floor===e?n.reward.gift:null}}function Cp(n,e){if(n.earned.length!==1||n.forged||!Object.hasOwn(Co,e))throw Error("\u53EA\u80FD\u5728\u7B2C\u4E8C\u5BA4\u901A\u5173\u65F6\u6DEC\u70BC\u4E00\u6B21");return{...n,forged:e}}function _c(n){return n.forged?[...n.earned,n.forged]:n.earned}function Rp(n){if(!n.revive)throw Error("\u590D\u751F\u5DF2\u7528\u5C3D");return{...n,revive:!1,hp:null}}function Pp(n,e){let t=e.stages.at(-1),[i,s]=n.actors;n.seed=e.seed+101*e.earned.length>>>0,vc(i,{earned:_c(e)}),i.hp=Math.min(i.maxHp,e.hp??i.maxHp),s.hp=s.maxHp=Math.round(s.maxHp*(t.boss?1.12:t.hard?.84:.74));let r={x:0,z:e.seed>>>e.earned.length&1?-5:5};n.vault={fountain:r,secret:vp(n,e),boon:e.boon,wind:e.boon==="wind"?3:0,recharge:e.boon==="well",mobs:dp(n,t,e.seed>>>e.earned.length),kills:0,rings:[],basics:0,boss:!!t.boss,hard:!!t.hard,second:!1,next:110,volley:0,warning:null}}function Eo(n,e,t,i,s,r){n.shots.push({...hn(e,i,.42),seat:t,kind:"orb",wave:n.tick,id:++n.serial,vx:Math.sin(i)*s,vz:Math.cos(i)*s,r:.29,remaining:22,damage:r})}function Ip(n,e){let t=n.vault,[i,s]=n.actors,r=o=>n.events.some(a=>a.type===o&&a.seat===0);if(i.charms.includes("nova")&&r("dash"))for(let o=0;o<10;o++)Eo(n,i.departure,0,o*Math.PI/5,10,10);if(i.charms.includes("frost")&&r("throw")&&(i.cd.dash=Math.max(0,Math.round(i.cd.dash*50-30)/50)),r("cast")&&(i.charms.includes("spring")&&e(n,i,12),i.charms.includes("fan")))for(let o of[-.32,0,.32])Eo(n,i,0,i.angle+o,12,7);if(t.sleeping&&Ge(i,t.sleeping)>1.65&&(t.fountain=t.sleeping,delete t.sleeping),t.wind>0&&r("throw")){for(let o of[-.16,.16])Eo(n,i,0,i.angle+o,13,9);t.wind--}if(t.fountain&&Ge(i,t.fountain)<=1.15&&!i.height){t.recharge&&(t.sleeping=t.fountain,t.recharge=!1),t.fountain=null,n.shots=n.shots.filter(o=>o.seat===0),t.warning=null;for(let o of t.mobs)o.kind==="lantern"&&(o.until=0,o.ready=Math.max(o.ready,n.tick+120));t.next=Math.max(t.next,n.tick+120),e(n,i,25),n.events.push({type:"purify",seat:0,kind:i.kind,x:i.x,z:i.z,r:2.1})}if(r("throw")&&i.charms.includes("twin")&&++t.basics%2===0){let o=i.charms.includes("fan")?[-.3,-.09,.09,.3]:[-.09,.09];for(let a of o)Eo(n,i,0,i.angle+a,14,8)}if(r("dash")&&i.charms.includes("moon")&&(i.cd.dash=Math.max(0,Math.round(i.cd.dash*50-50)/50),t.moon={x:i.x,z:i.z,r:i.charms.includes("nova")?4:3,until:n.tick+8}),!(!t.boss&&!t.hard)){if(t.boss&&!t.second&&s.hp*2<=s.maxHp&&(t.second=!0,t.next=Math.min(t.next,n.tick+15),n.events.push({type:"awaken",seat:1,kind:s.kind,x:s.x,z:s.z,r:1.6})),!t.warning&&n.tick>=t.next){let{x:o,z:a}=s,l=dt(s,i),c=t.second?12:t.boss?8:5,h=Array.from({length:c},(d,u)=>l+(t.boss?(u+.5*(t.volley%2))*2*Math.PI/c:(u-2)*.32));t.warning={x:o,z:a,angles:h,until:n.tick+50}}if(t.warning&&n.tick>=t.warning.until){for(let o of t.warning.angles)Eo(n,t.warning,1,o,6.5,6);t.warning=null,t.volley++,t.next=n.tick+(t.second?t.hard?65:95:t.hard?120:155)}}}function Lp(n,e,t){let{moon:i}=n.vault;if(i&&n.tick>=i.until){let[s,r]=n.actors,o=a=>Ge(i,a)<=i.r&&!sn(n,i,a);o(r)&&!r.dash&&!r.height&&(e[1]+=22,s.stats.damage+=22);for(let a of n.vault.mobs)o(a)&&za(a,22);n.vault.rings.push({...i,won:!0,until:n.tick+19}),n.events.push({type:"moon",seat:0,kind:s.kind,x:i.x,z:i.z,r:i.r}),delete n.vault.moon}pp(n,e,t,Eo),yp(n)}var Co,Ms,kv,yf=at(()=>{xf();Va();zn();yc();Co={twin:{name:"\u53CC\u661F\u5F29",effect:"\u6BCF\u4E24\u6B21\u666E\u653B\u8FFD\u52A0\u4E24\u7BAD",link:"fan",bonus:"\u6247\u706B\u4F7F\u4E24\u7BAD\u53D8\u4E3A\u56DB\u7BAD"},moon:{name:"\u6708\u843D",effect:"\u95EA\u73B0\u843D\u5730\u9707\u51FB\uFF0C\u95EA\u73B0\u51B7\u5374\u7F29\u77ED 1 \u79D2",link:"nova",bonus:"\u661F\u8F6E\u4F7F\u9707\u51FB\u534A\u5F84\u6269\u5927 1 \u7C73"}},Ms={...Co,...Mp,nova:{name:"\u661F\u8F6E",effect:"\u95EA\u73B0\u8D77\u70B9\u5C04\u51FA 10 \u679A\u661F\u5F39"},fan:{name:"\u6247\u706B",effect:"\u91CD\u62DB\u8D77\u624B\u8FFD\u52A0\u4E09\u5411\u98DE\u5F39"},frost:{name:"\u8E0F\u96EA",effect:"\u666E\u653B\u8D77\u624B\u7F29\u77ED\u95EA\u73B0\u51B7\u5374 0.6 \u79D2"},spring:{name:"\u7518\u9732",effect:"\u6BCF\u6B21\u91CD\u62DB\u8D77\u624B\u6062\u590D 12 \u70B9\u751F\u547D"}},kv=(n,e)=>(Math.imul(n^n>>>16,73244475)>>>0)%e});function Dp(n,e){let t=e?.split(",").slice(2,4);return t?.length===2&&Object.values(Ss).find(i=>t.every(s=>i.ids.includes(s)))||(Object.hasOwn(Ss,n)?Ss[n]:Ss.guild)}var Ss,ln,_f=at(()=>{Jn();Ss={guild:{title:"\u8FC7\u4E24\u62DB",subtitle:"Wanna Spar?",badge:"\u51B3\u6597",atlas:"guild.webp",extraAtlas:"guild-extra.webp",ids:Object.keys(wt),route:["duelist","breaker","arcanist","ranger","warden","shade"],colors:["#158e8c","#b14422","#8456bb","#287649","#882539","#2f628e"]},classic:{title:"\u98CE\u5207",subtitle:"KAZEKIRI\u3000 /\u3000 SHINOBI DUEL",badge:"\u5FCD\u51B3",atlas:"roster.webp",ids:["ember","tide","gale"],route:["ember","gale","tide"],colors:["#a64429","#268289","#a78032"]},echo:{title:"\u8680\u754C",subtitle:"ECLIPSE\u3000 /\u3000 RITUAL DUEL",badge:"\u672F\u6218",atlas:"echo.webp",ids:["prism","forge","flock"],route:["forge","flock","prism"],colors:["#652c7e","#b13d18","#167361"]}};ln={...wt,ember:{name:"\u8D64\u70EC",element:"\u706B",title:"\u71C3\u70E7\u5C01\u8DEF",spell:"\u71CE\u539F",ult:"\u70EC\u96E8",hint:"\u706B\u7403\u70B8\u5F00\u540E\u7559\u4E0B\u5730\u706B\u3002\u7528\u70C8\u7130\u5C01\u8DEF\uFF0C\u518D\u7528\u624B\u91CC\u5251\u5C01\u4F4F\u51FA\u53E3\u3002",finish:"\u4E09\u5904\u843D\u706B\u8FFD\u51FB\u76EE\u6807\u9644\u8FD1\uFF0C\u843D\u5730\u524D\u6709\u7EA2\u5708\u9884\u8B66\u3002",hp:136,speed:5.3,cd:4.8},tide:{name:"\u6C50\u767D",element:"\u6C34",title:"\u5FA1\u6C34\u53CD\u51FB",spell:"\u65AD\u6F6E",ult:"\u56DE\u6F9C",hint:"\u6C34\u6D6A\u53EF\u4EE5\u622A\u4E0B\u624B\u91CC\u5251\u3002\u79EF\u6C34\u8BA9\u654C\u4EBA\u51CF\u901F\uFF0C\u4E5F\u4F1A\u6251\u706D\u5730\u706B\u3002",finish:"\u516B\u9053\u8F7B\u6D6A\u51FB\u9000\u654C\u4EBA\uFF0C\u6062\u590D 8 \u70B9\u751F\u547D\u3002",hp:114,speed:5.6,cd:4.1},gale:{name:"\u5C9A\u7B20",element:"\u98CE",title:"\u7275\u5F15\u7A81\u88AD",spell:"\u65CB\u5203",ult:"\u98CE\u773C",hint:"\u4E09\u9053\u98CE\u5203\u80FD\u5207\u5F00\u6C34\u6D6A\uFF0C\u649E\u4E0A\u8FB9\u754C\u4F1A\u53CD\u5F39\u4E00\u6B21\u3002",finish:"\u5728\u7784\u51C6\u5904\u5524\u8D77\u98CE\u773C\uFF0C\u505C\u6B62\u7275\u5F15\u540E\u7206\u88C2\uFF0C\u8D8A\u9760\u4E2D\u5FC3\u4F24\u5BB3\u8D8A\u9AD8\u3002",hp:128,speed:6,cd:4.4},prism:{name:"\u66DC\u8861",weapon:{shot:"ray",fire:"\u6676\u67AA",period:.61,reach:3.5,arc:1.08,strike:13,push:16,cycle:.66,recall:"\u8DC3\u8FC1",reload:3.5},tactic:"\u6676\u67AA\u843D\u7A7A\u7559\u4E0B\u661F\u951A\uFF0C\u8DC3\u8FC1\u53EF\u8F6C\u79FB\u5230\u6700\u65B0\u7684\u951A\u70B9\u3002\u661F\u6756\u80FD\u628A\u8FD1\u654C\u51FB\u9000\u3002",element:"\u661F",title:"\u6298\u5149\u63A7\u573A",spell:"\u5F15\u661F\u76D8",ult:"\u8D2F\u65E5\u8F68",hint:"\u661F\u76D8\u7275\u5F15\u76EE\u6807\u5E76\u5438\u6536\u654C\u65B9\u666E\u653B\u5F39\uFF0C\u968F\u540E\u5F15\u7206\u3002",finish:"\u91D1\u7EBF\u84C4\u529B\u540E\u8D2F\u7A7F\u6218\u573A\u3002\u4FA7\u79FB\u8EB2\u907F\uFF0C\u63A9\u4F53\u80FD\u6321\u4E0B\u8FD9\u4E00\u51FB\u3002",melee:"\u661F\u6756",hp:120,speed:5.35,cd:4.6},forge:{name:"\u7089\u94E0",weapon:{shot:"slug",fire:"\u7206\u94F3",period:.58,reach:2.75,arc:1.42,strike:14,push:6,cycle:.48,recall:"\u6CC4\u538B",reload:3.8},tactic:"\u8FD1\u8DDD\u79BB\u7206\u94F3\u6216\u62F3\u51FB\u547D\u4E2D\u79EF\u70ED\u3002\u6EE1\u4E24\u683C\u53EF\u6CC4\u538B\u9707\u9000\u654C\u4EBA\uFF0C\u94F3\u62F3\u540E\u63A5\u94C1\u62F3\u6253\u91CD\u51FB\u3002",element:"\u94F8",title:"\u7A81\u88AD\u8FDE\u62F3",spell:"\u94F3\u62F3",ult:"\u7194\u57CE\u9707",hint:"\u5411\u524D\u51B2\u62F3\u3002\u547D\u4E2D\u540E 0.7 \u79D2\u5185\u63A5\u8FD1\u6218\uFF0C\u89E6\u53D1\u91CD\u51FB\u3002",finish:"\u811A\u4E0B\u9707\u6CE2\u80FD\u9707\u788E\u63A9\u4F53\u3002\u5F39\u53CD\u51B2\u62F3\uFF0C\u6216\u64A4\u51FA\u9707\u5708\u3002",melee:"\u94C1\u62F3",hp:132,speed:5.75,cd:3.6},flock:{name:"\u7EB8\u9E22",weapon:{shot:"feather",fire:"\u53CC\u7FBD",period:.58,reach:2.55,arc:1.67,strike:11,push:5,cycle:.44,recall:"\u5B75\u5316",reload:3.2},tactic:"\u53CC\u7FBD\u4ECE\u4E24\u4FA7\u4EA4\u6C47\u3002\u547D\u4E2D\u9644\u7FBD\u5370\uFF0C\u7EB8\u9E64\u53EF\u7834\u5370\u8FFD\u52A0\u4F24\u5BB3\u3002\u843D\u7A7A\u53EF\u5B75\u5316\u7EB8\u5DE2\u3002",element:"\u7FBD",title:"\u53CC\u7FFC\u5939\u51FB",spell:"\u6298\u7FFC",ult:"\u56DB\u65B9\u9E64\u9635",hint:"\u4ECE\u4E24\u7FFC\u653E\u51FA\u7EB8\u9E64\uFF0C\u98DE\u884C\u65B9\u5411\u5728\u51FA\u5DE2\u65F6\u9501\u5B9A\u3002",finish:"\u56DB\u5EA7\u7EB8\u5DE2\u4EA4\u66FF\u51FA\u51FB\u3002\u8FD1\u6218\u53EF\u62C6\u5DE2\uFF0C\u5F39\u53CD\u80FD\u628A\u7EB8\u9E64\u6253\u56DE\u3002",melee:"\u53CC\u523A",hp:127,speed:5.6,cd:4.3}}});function bc(n,e){if(n.kind!=="rail")return Nr(n,e)<n.r;let t=kp(e,n,n.angle);return t>=0&&t<=n.length&&Np(e,n,n.angle)<n.r}function bf(n,e,t,i){let s=i,r;for(let o of n.obstacles){let a=kp(o,e,t),l=Np(o,e,t);if(o.hp<=0||l>=o.r||a<0)continue;let c=a-Math.sqrt(o.r*o.r-l*l);c<s&&(s=c,r=o)}return{length:s,wall:r}}function Fp({event:n,zone:e,vec:t,hit:i,smash:s,parry:r,idOf:o}){function a(u,f,m,x){let p=f.angle;switch(f.kind){case"prism":if(x){let g=e(u,f,"rail",f,1.9,.52);g.angle=p,g.length=bf(u,f,p,26).length}else e(u,f,"lens",m,3,.66);break;case"forge":x?e(u,f,"hammer",f,4.65,.62):(f.attack=.34,f.lock=.31,f.fist=!0,f.kx+=Math.sin(p)*45,f.kz+=Math.cos(p)*45,n(u,"punch",f,f,3));break;case"flock":{let g=x?4:2;for(let _=0;_<g;_++){let w=p+Math.PI*(x?.25+_*.5:.5+_),b=t(x?m:f,w,x?5.3:3.1),M=e(u,f,"nest",b,.85,(x?.46:.36)+_*.24);M.angle=Ga(M,m),M.damage=x?13:11}break}default:return!1}return!0}function l(u,f,m,x){if(!f.fist||f.attack>.17||(f.fist=!1,f.stun||f.dash))return;let{wall:p}=bf(u,f,f.angle,3.05),g=Nr(f,m);if(p&&(!c(f,m)||Nr(f,p)-p.r<g)){s(u,f,p,38);return}if(!(!c(f,m)||g>3.05||m.dash)){if(m.guard){r(u,m),f.stun=.35;return}i(u,f,m,17,f.angle,3,x,"punch"),f.comboUntil=u.tick+35,f.cd.slash=0}}function c(u,f){return Math.cos(u.angle-Ga(u,f))>.5}function h(u,f,m){for(let x of u.zones)x.kind==="nest"&&x.seat!==f.seat&&x.life>0&&m(x)&&(x.life=0,n(u,"break",f,x,.85,{source:"nest"}))}function d(u,f,m,x,p){if(f.kind==="lens"){let g=Nr(f,x);if(g<f.r&&!x.dash&&f.life>.24){let _=Ga(x,f),w=Math.min(1,g*2);x.kx+=Math.sin(_)*w,x.kz+=Math.cos(_)*w}}if(!(f.life>0)){if(f.kind==="nest"){let g=Math.min(Nr(f,x)/17*.65,.2),_=Ga(f,{x:x.x+Math.max(-6,Math.min(6,x.vx))*g,z:x.z+Math.max(-6,Math.min(6,x.vz))*g});u.shots.push({id:o(u),x:f.x,z:f.z,seat:m.seat,kind:"crane",r:.48,life:1.52,damage:f.damage,vx:Math.sin(_)*17,vz:Math.cos(_)*17})}else{let g=Ga(f,x);if(bc(f,x)&&i(u,m,x,{lens:17,rail:32,hammer:Math.round(30-12*Nr(f,x)/f.r)}[f.kind],f.kind==="rail"?f.angle:g,12,p,f.kind),f.kind==="rail"){let{wall:_}=bf(u,f,f.angle,f.length+.01);_&&s(u,m,_,40)}if(f.kind==="hammer")for(let _ of u.obstacles)_.hp>0&&Nr(f,_)<f.r+_.r&&s(u,m,_,45)}n(u,f.kind,m,f,f.r,{angle:f.angle??m.angle,length:f.length})}}return{cast:a,punch:l,cut:h,step:d}}var Ha,Up,Nr,Ga,Np,kp,Mc=at(()=>{Ha=new Set(["lens","rail","hammer","nest"]),Up=new Set([...Ha,"punch","echo"]),Nr=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Ga=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Np=(n,e,t)=>Math.abs((n.x-e.x)*Math.cos(t)-(n.z-e.z)*Math.sin(t)),kp=(n,e,t)=>(n.x-e.x)*Math.sin(t)+(n.z-e.z)*Math.cos(t)});function Tc(n=["ember","tide"],e=0){if(!Array.isArray(n)||n.length!==2||n.some(s=>typeof s!="string"||!Object.hasOwn(ln,s))||!!wt[n[0]]!=!!wt[n[1]]||!Number.isInteger(e)||!Ro[e])throw Error("\u65E0\u6548\u7684\u6D41\u6D3E\u6216\u573A\u5730");let i=[[[4.6,3.15],[4.6,-3.15]],[[6,-2],[2.1,3.8],[.1,-.1]],[[7.6,3.4],[3,1.9],[3,-4.3]],[[5.7,2.8],[4.1,-3.45],[0,0]]][e].flatMap(([s,r])=>(s<1?[0]:[-1,1]).map(o=>({x:o*s,z:o*r,r:.89,hp:36,maxHp:36})));return{tick:0,serial:0,variant:e,obstacles:i,shots:[],marks:[],zones:[],events:[],pickup:null,result:null,actors:n.map((s,r)=>({kind:s,...wt[s]?{action:null,height:0}:{},seat:r,x:r?8.9:-8.9,z:r?-1:1,vx:0,vz:0,kx:0,kz:0,angle:r?-Math.PI/2:Math.PI/2,hp:ln[s].hp,maxHp:ln[s].hp,energy:18,volley:0,cd:Object.fromEntries(Or.map(([o])=>[o,0])),hit:0,dash:0,guard:0,attack:0,cast:0,stun:0,slow:0,lock:0,stats:{damage:0,parry:0,hit:0,cast:0,heal:0}}))}}function $t(n,e,t,i=t,s=1,r={}){n.events.push({type:e,seat:t.seat,kind:t.kind,x:i.x,z:i.z,angle:t.angle,r:s,...r})}function Sc(n,e,t){let i=Zt(n,e);if(i>=t)return;let s=i?di(e,n):n.seat?-Math.PI/2:Math.PI/2;Object.assign(n,Qs(e,s,t)),On(n,.48)}function qa(n,e,t){let i=Math.min(t,e.maxHp-e.hp);e.hp+=i,e.stats.heal+=i,$t(n,"heal",e,e,1,{amount:i})}function Za(n,e){n.energy=Math.min(100,n.energy+e)}function Io(n,e,t,i){t.hp<=0||(t.hp=Math.max(0,t.hp-i),$t(n,t.hp?"hit":"break",e,t,t.hp?.5:1.7))}function kr(n,e,t,i,s,r){let o={id:Po(n),kind:t,seat:e.seat,x:i.x,z:i.z,r:s,life:r,maxLife:r};if(On(o,0),t==="pool"||t==="fire"){let a=t==="pool"?"fire":"pool";if(n.zones.some(c=>c.life>0&&c.kind===a&&Zt(c,o)<c.r+o.r*.7)){for(let c of n.zones)c.kind===a&&Zt(c,o)<c.r+o.r*.7&&(c.life=0);if($t(n,"steam",e,o,2),t==="fire")return}}return n.zones.push(o),o}function Wa(n,e,t,i,s=!1){let[r,o,a,l]=Ov[t],[c,h]=wc(i);n.shots.push({id:Po(n),seat:e.seat,kind:t,...Qs(e,i,.42),vx:c*r,vz:h*r,r:o,damage:s?8:a,ripple:s,life:l,ricochet:t==="wind"?1:0})}function Bv(n,e,t){for(let c in e.cd)e.cd[c]=Math.max(0,e.cd[c]-rn);for(let c of["guard","hit","attack","cast","stun","dash","slow","lock","volley"])e[c]=Math.max(0,e[c]-rn);Za(e,rn*1.5);let i=t.x||0,s=t.z||0,r=Math.max(1,Math.hypot(i,s));!e.stun&&!e.dash&&(Number.isFinite(t.angle)&&!e.attack&&(e.angle=t.angle),t.dash&&!e.cd.dash&&(e.dash=.16,e.cd.dash=1.55,e.guard=0,e.lock=.16,e.dir=i||s?Math.atan2(i,s):e.angle,$t(n,"dash",e,e,1,{angle:e.dir})));let o=ln[e.kind].speed*(e.stun?.1:e.slow?.52:e.guard?.68:e.attack?.65:1),[a,l]=wc(e.dir??e.angle);e.vx=e.dash?a*21:i*o/r+e.kx,e.vz=e.dash?l*21:s*o/r+e.kz,e.kx*=.78,e.kz*=.78,e.x+=e.vx*rn,e.z+=e.vz*rn,On(e,.48)}function zv(n,e,t,i){if(e.stun||e.dash||e.guard)return;let s=ln[e.kind];if(t.guard&&!e.cd.guard&&!e.attack){e.guard=.32,e.rewarded=!1,e.guardStart=n.tick,e.cd.guard=1.85,$t(n,"ward",e);return}if(!e.lock){if(t.ult&&e.energy>=100){e.energy=0,e.cast=.36,e.lock=.32;let r=Qs(e,e.angle,Xa(t.distance??Zt(e,i),1,13));if($t(n,"ultimate",e,e,3),Ya.cast(n,e,r,!0))return;if(e.kind==="ember"){let o=Po(n);for(let a=-1;a<=1;a++){let l=kr(n,e,"warning",Qs(r,e.angle+Math.PI/2,3*a),2.45,.78+a*.14);l.castId=o}}else if(e.kind==="tide"){qa(n,e,8);for(let o=0;o<8;o++)Wa(n,e,"wave",e.angle+Math.PI*o/4,!0)}else kr(n,e,"vortex",r,4.35,1.6)}else if(t.spell&&!e.cd.spell){if(e.cd.spell=s.cd,e.cast=.36,e.lock=.24,e.stats.cast++,$t(n,"cast",e,e,1.5),Ya.cast(n,e,Qs(e,e.angle,Xa(t.distance??Zt(e,i),1,12)),!1))return;if(e.kind==="gale")for(let r of[-.27,0,.27])Wa(n,e,"wind",e.angle+r);else Wa(n,e,e.kind==="ember"?"fire":"wave",e.angle)}else if(t.slash&&!e.cd.slash)e.attack=.24,e.cd.slash=s.weapon?.cycle??.64,e.lock=.23,e.swing=!0,$t(n,"slash",e,e,s.weapon?.reach??2.8);else if(t.fire&&!e.cd.fire){if(s.weapon?.shot==="feather"){let r=Qs(e,e.angle,Xa(t.distance??Zt(e,i),2,15));for(let o of[-1,1]){let a=Qs(e,e.angle+o*Math.PI/2,.66);On(a,.32),Wa(n,{...a,seat:e.seat},"feather",di(a,r))}}else Wa(n,e,s.weapon?.shot??"steel",e.angle);e.cd.fire=s.weapon?.period??.5,e.cast=.2,e.lock=.115,$t(n,"throw",e)}}}function Fr(n,e,t,i,s,r,o,a){t.dash>0||(e.charms&&(i+=Tp(e,t)),n.vault?.boon==="kiln"&&e.seat===0&&(i+=4),o[t.seat]+=i,e.stats.damage+=i,e.kind==="forge"&&["punch","blade","slug"].includes(a)&&(e.heat=Math.min(2,(e.heat??0)+1)),e.stats.hit++,Za(e,i*.85),Za(t,i*.56),t.hit=.18,t.kx+=Math.sin(s)*r,t.kz+=Math.cos(s)*r,$t(n,"hit",e,t,i>13?1.5:.85,{amount:i,target:t.seat,source:a}))}function Ac(n,e){n.actors[1-e.seat].kind==="flock"&&(n.actors[1-e.seat].featherUntil=0),!e.rewarded&&(e.rewarded=!0,e.stats.parry++,Za(e,18),e.cd.dash=0,$t(n,"parry",e,e,1.7))}function Vv(n,e,t,i){if(!e.swing||e.attack>.17)return;e.swing=!1;let s=ln[e.kind].weapon,r=c=>Zt(e,c)<(s?.reach??2.9)&&Fv(e.angle,di(e,c))<(s?.arc??1.35);Ya.cut(n,e,r);let o=n.obstacles.filter(c=>c.hp>0&&r(c)),a=o.some(c=>Zt(e,c)<Zt(e,t)&&Math.abs(Math.sin(di(e,t)-di(e,c)))*Zt(e,c)<c.r);for(let c of o)Io(n,e,c,23);if(!r(t)||a||t.dash)return;if(t.guard){Ac(n,t),e.stun=.35;return}let l=e.comboUntil>=n.tick;l&&(e.comboUntil=0,$t(n,"echo",e,t,2.1)),Fr(n,e,t,l?25:s?.strike??16,di(e,t),l?17:s?.push??11,i,"blade")}function Mf(n,e,t){e.kind==="fire"?(kr(n,t,"fire",e,1.95,3.1),$t(n,"blast",t,e,1.95)):e.kind==="wave"&&!e.ripple&&kr(n,t,"pool",e,2.25,3.5)}function Sf(n,e){if(e.returning||!zp.has(e.kind))return;let t=n.actors[e.seat].kind;if(t==="forge")return;let i=n.marks.filter(r=>r.seat===e.seat);i.length>=(t==="prism"?1:2)&&n.marks.splice(n.marks.indexOf(i[0]),1);let s={x:e.x-e.vx*rn,z:e.z-e.vz*rn};On(s,.35),n.marks.push({...s,seat:e.seat,life:4})}function Tf(n,e){return e.cd.recall?!1:e.kind==="forge"?e.heat===2:e.kind==="prism"?!!Vp(n,e):n.marks.some(t=>t.seat===e.seat)}function Vp(n,e){let t=n.marks.find(s=>s.seat===e.seat);if(!t)return null;let i={x:t.x,z:t.z};On(i,.48);for(let s of n.obstacles)s.hp>0&&Sc(i,s,s.r+.48);return Zt(i,n.actors[1-e.seat])<1.12?null:i}function Gv(n,e,t){let i=ln[e.kind].weapon;if(i){if(e.stun||e.guard||e.dash||e.lock||!Tf(n,e))return;let r=n.marks.filter(a=>a.seat===e.seat),o=n.actors[1-e.seat];if(e.kind==="prism")$t(n,"shift",e,e,1.1),Object.assign(e,Vp(n,e)),e.kx=e.kz=0,$t(n,"shift",e,e,1.1);else if(e.kind==="forge"){e.heat=0,$t(n,"vent",e,e,3.9),Zt(e,o)<3.9&&!o.dash&&(o.guard?Ac(n,o):Fr(n,e,o,13,di(e,o),18,t,"vent"));for(let a of n.obstacles)Zt(e,a)<3.9&&Io(n,e,a,18)}else for(let[a,l]of r.entries()){let c=kr(n,e,"nest",l,.85,.32+.22*a);c.angle=di(l,o),c.damage=11}e.cd.recall=i.reload,e.lock=.14,e.cast=.24,n.marks=n.marks.filter(a=>a.seat!==e.seat),$t(n,"recall",e);return}let s=n.marks.filter(r=>r.seat===e.seat);if(!(!s.length||e.stun||e.cd.recall)){n.marks=n.marks.filter(r=>r.seat!==e.seat),e.cd.recall=2.4;for(let r of s){let[o,a]=wc(di(r,e));n.shots.push({id:Po(n),seat:e.seat,kind:"steel",x:r.x,z:r.z,vx:o*20,vz:a*20,r:.36,damage:13,life:Zt(r,e)/20+.02,returning:!0})}$t(n,"recall",e)}}function Hv(n,e){for(let t of n.shots)t.x+=t.vx*rn,t.z+=t.vz*rn,t.life-=rn;for(let t of n.shots)if(!(t.life<=0||t.kind!=="wind"))for(let i of n.shots)i.seat===t.seat||i.life<=0||i.kind!=="wave"||Zt(t,i)>t.r+i.r||(i.life=0,$t(n,"steam",n.actors[t.seat],i,1.4));for(let t of n.shots)if(t.kind==="wave"&&t.life>0){for(let i of n.shots)i.seat===t.seat||i.life<=0||Zt(t,i)>t.r+i.r||(i.kind==="fire"||i.kind==="steel")&&(i.life=0,$t(n,"steam",n.actors[t.seat],i,1.4));for(let i of n.zones)i.kind==="fire"&&i.life>0&&Zt(i,t)<i.r+t.r&&(i.life=0,$t(n,"steam",n.actors[t.seat],i,i.r))}for(let t of n.shots){if(t.life<=0){t.life<0&&Sf(n,t);continue}let i=n.actors[t.seat],s=n.actors[1-t.seat],r=Math.abs(t.x)>dn[0]-t.r,o=Math.abs(t.z)>dn[1]-t.r;if(r||o){if(t.ricochet){r&&(t.vx*=-1),o&&(t.vz*=-1),On(t,t.r),t.ricochet--;continue}Sf(n,t),t.life=0,Mf(n,t,i);continue}let a=n.obstacles.find(l=>l.hp>0&&Zt(t,l)<l.r+t.r*.7);if(a){Io(n,i,a,t.damage),Sf(n,t),t.life=0,Mf(n,t,i);continue}if(Zt(t,s)<.55+t.r&&!s.dash)if(s.guard){if(t.lastGuard&&t.lastGuard[s.seat]===s.guardStart){t.life=0;continue}t.lastGuard??=[],t.lastGuard[s.seat]=s.guardStart,Ac(n,s),t.seat=s.seat,t.returning=!1;let[l,c]=wc(di(s,i)),h=Math.min(24,Math.hypot(t.vx,t.vz)*1.25);t.vx=l*h,t.vz=c*h,t.damage=Math.min(24,t.damage+3),t.life=1.5}else{if(!s.volley){let l=t.kind==="crane"&&i.kind==="flock"&&i.featherUntil>=n.tick;l&&(i.featherUntil=0,$t(n,"plume",i,s,1.6)),t.kind==="feather"&&i.kind==="flock"&&(i.featherUntil=n.tick+90),Fr(n,i,s,t.damage+(l?7:0),Math.atan2(t.vx,t.vz),t.kind==="wave"?10:4,e,t.kind),s.volley=.18}t.life=0,Mf(n,t,i)}}n.shots=n.shots.filter(t=>t.life>0)}function Wv(n,e){for(let t of n.zones.slice()){if(t.life<=0)continue;t.life-=rn;let i=n.actors[t.seat],s=n.actors[1-t.seat];if(Ha.has(t.kind)){Ya.step(n,t,i,s,e);continue}let r=Zt(t,s),o=di(s,t);if(r<t.r&&!s.dash&&(t.kind==="fire"&&n.tick%15===0&&!s.burned&&(Fr(n,i,s,3,0,0,e,"fire"),s.burned=!0),t.kind==="pool"&&(s.slow=.32),t.kind==="vortex"&&t.life>.38&&Math.round((t.maxLife-t.life)/rn)%20===1)){let a=Math.min(21,r*9);s.kx+=Math.sin(o+.24)*a,s.kz+=Math.cos(o+.24)*a}if(t.life<=0&&(t.kind==="warning"||t.kind==="vortex")){r<t.r&&!s.dash&&(t.kind==="vortex"||s.lastRain!==t.castId)&&(t.kind==="warning"&&(s.lastRain=t.castId),Fr(n,i,s,t.kind==="warning"?28:Math.round(32-15*r/t.r),o+Math.PI,14,e,t.kind));for(let a of n.obstacles)Zt(t,a)<a.r+t.r&&Io(n,i,a,40);$t(n,"blast",i,t,t.r),t.kind==="warning"&&kr(n,i,"fire",t,t.r,2.8)}}n.zones=n.zones.filter(t=>t.life>0)}function Br(n,e){if(n.result)return;n.tick++,n.events=[];let t=[0,0],[i,s]=n.actors;Zt(i,s)>1e-6&&(n.approach=di(i,s));let r=!!wt[i.kind];if(r){let o=Zt(i,s);n.actors.forEach((a,l)=>Op.move(n,a,e[l],o))}else n.actors.forEach((o,a)=>Bv(n,o,e[a]));Bp(n,i,s),r?(i.charms?.includes("tide")&&n.events.some(o=>o.type==="dash"&&o.seat===0)&&qa(n,i,18),n.vault&&Ip(n,qa),Op.resolve(n,t),n.vault&&Lp(n,t,qa),Bp(n,i,s)):Xv(n,e,t),qv(n,t,i,s)}function Bp(n,e,t){if(e.height||t.height){for(let i of n.actors)if(!i.height)for(let s of n.obstacles)s.hp>0&&Sc(i,s,s.r+.48);return}for(let i=0;i<5;i++){for(let f of n.actors)for(let m of n.obstacles)m.hp>0&&Sc(f,m,m.r+.48);let s=Zt(e,t);if(e.dash||t.dash||s>=1.12-1e-6)break;let r=s<1e-6?n.approach??Math.PI/2:di(e,t),o={x:(e.x+t.x)/2,z:(e.z+t.z)/2},a=Math.sin(r)*.56,l=Math.cos(r)*.56,c=dn[0]-.48-Math.abs(a),h=dn[1]-.48-Math.abs(l),d=Xa(o.x,-c,c),u=Xa(o.z,-h,h);e.x=d-a,e.z=u-l,t.x=d+a,t.z=u+l}for(let i of n.actors)for(let s of n.obstacles)s.hp>0&&Sc(i,s,s.r+.48)}function Xv(n,e,t){let[i,s]=n.actors;n.marks=n.marks.filter(r=>(r.life-=rn)>0),n.actors.forEach((r,o)=>{e[o].recall&&Gv(n,r,t),zv(n,r,e[o],n.actors[1-o])}),n.actors.forEach((r,o)=>{Ya.punch(n,r,n.actors[1-o],t),Vv(n,r,n.actors[1-o],t)}),n.zones.some(r=>r.kind==="lens")&&(n.shots=n.shots.filter(r=>!zp.has(r.kind)||!n.zones.some(o=>o.kind==="lens"&&o.seat!==r.seat&&Zt(r,o)<=o.r))),Hv(n,t),i.burned=s.burned=!1,Wv(n,t)}function qv(n,e,t,i){if(n.tick%550===0&&(n.pickup={x:0,z:n.variant===1||n.variant===3?n.tick/550%2?3:-3:0}),n.pickup){let s=n.actors.map(r=>Zt(r,n.pickup)<1.08);if(s[0]!==s[1]){let r=s[0]?t:i;qa(n,r,10),Za(r,20),n.pickup=null}}for(let s=0;s<2;s++){let r=n.actors[s];r.hp=Math.max(0,r.hp-e[s]),r.hp||$t(n,"ko",r,r,2.4)}if(!t.hp||!i.hp||n.tick>=wf/rn){let s=t.hp*i.maxHp-i.hp*t.maxHp;n.result={winner:s===0?null:s>0?0:1,reason:t.hp*i.hp?"time":"ko"}}}var rn,wf,Ro,Or,Xa,Zt,di,wc,Qs,Fv,Po,Op,Ya,Ov,zp,zr=at(()=>{yf();yc();zn();Jn();_f();Mc();rn=Ct,wf=60,Ro=["\u67AB\u5EAD","\u6708\u6E21","\u96EA\u89C1","\u5929\u9645"],Or=[["fire","\u624B\u91CC\u5251",.5],["slash","\u62D4\u5200",.64],["guard","\u5F39\u53CD",1.85],["dash","\u95EA\u6B65",1.55],["spell","\u5FCD\u672F",0],["ult","\u5965\u4E49",0],["recall","\u56DE\u5203",2.4]],Xa=(n,e,t)=>Math.min(t,Math.max(e,n)),Zt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),di=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),wc=n=>[Math.sin(n),Math.cos(n)],Qs=(n,e,t)=>({x:n.x+Math.sin(e)*t,z:n.z+Math.cos(e)*t}),Fv=(n,e)=>Math.abs(Math.atan2(Math.sin(n-e),Math.cos(n-e))),Po=n=>++n.serial,Op=mp({event:$t,hit:Fr,smash:Io,idOf:Po}),Ya=Fp({event:$t,zone:kr,vec:Qs,hit:Fr,smash:Io,parry:Ac,idOf:Po});Ov={ray:[21,.3,11,1.2],slug:[14,.52,12,.61],feather:[16,.24,10,1.55],steel:[16,.32,9,1.55],fire:[12,.65,19,1.35],wave:[13,.95,15,1.3],wind:[15,.49,10,1.35]},zp=new Set(["steel","ray","slug","feather"])});function Zv(){try{return globalThis.localStorage?.getItem(Hp)==="point"?"point":"wasd"}catch{return"wasd"}}function Rc(n,e,t,i,s=!1,r=()=>!n(),o=!1){let a=s?Zv():"wasd",l=xc(),c=!1,h=new Map,d=new Map,u=()=>s&&a==="point"&&e()!=="local"&&e()!=="watch",f=()=>s&&!o&&a==="wasd"&&e()!=="local"&&e()!=="watch",m=Math.PI/4,x=null,p=null;function g(q){return q.x||q.z?Math.atan2(q.x,q.z):x}function _(q,j=!0){if(!(!s||!r()||e()==="local"||e()==="watch"||!Object.hasOwn(Cc,q))&&(X(),a=q,!!j))try{globalThis.localStorage?.setItem(Hp,a)}catch{}}let w=[null,null],b=null,M=null,v=0,T=0,y=new Set,A=new Map,R=[null,null],L=[new Map,new Map];function F(q){if(y.add(q),f()){let V=W(0);["KeyW","KeyA","KeyS","KeyD"].includes(q)?(x=g(V),p=null):x!==null&&h.set(q,{angle:g(V),far:!!(V.x||V.z)})}else s&&e()!=="local"&&b&&h.set(q,N());A.set(q,performance.now());let j=e()==="local",U=j&&q==="Enter"?1:0;if(q===Af(Ci[j?U+1:0][3])){let V=W(U);R[U]=V.x||V.z?V:null}}function X(){y.clear(),x=null,p=null,l.clear(),c=!1,h.clear(),d.clear(),w.fill(null),R.fill(null),A.clear();for(let q of L)q.clear();b=null,M=null,v=T=0,H.style.transform=""}window.addEventListener("keydown",q=>{if(!(!n()||q.target?.tagName==="SELECT"||q.metaKey||q.altKey||q.ctrlKey)){if(q.code==="KeyC"){!s&&e()!=="local"&&!q.repeat&&(b=null,i("\u81EA\u52A8\u7784\u51C6"));return}if(u()&&q.code==="KeyS"){l.clear(),c=!1;return}q.repeat||F(q.code),(q.code==="Space"||q.key.startsWith("Arrow"))&&q.preventDefault()}}),window.addEventListener("keyup",q=>{let j=f()&&y.has(q.code)&&["KeyW","KeyA","KeyS","KeyD"].includes(q.code),U=j&&W(0);if(y.delete(q.code),!j)return;let V=W(0);U.x&&U.z&&(p={time:performance.now(),angle:g(U)}),x=V.x||V.z?g(V):p&&performance.now()-p.time<=55?p.angle:g(U)});let k=document.getElementById("world");function G(q){!f()&&n()&&["solo","training","trial"].includes(e())&&q.pointerType==="mouse"&&(b={x:q.clientX,y:q.clientY},c&&u()&&l.set(N()))}k.onpointermove=G,k.onpointerdown=q=>{s&&!f()&&n()&&q.pointerType==="touch"&&e()!=="local"&&e()!=="watch"&&(q.preventDefault(),b={x:q.clientX,y:q.clientY})},k.onmousedown=q=>{if(!(!n()||f()||!["solo","training","trial"].includes(e())||q.button>2||q.sourceCapabilities?.firesTouchEvents)){if(q.preventDefault(),b={x:q.clientX,y:q.clientY},q.button===2&&u()){c=!0,l.set(N());return}F("mouse"+q.button)}},k.oncontextmenu=k.onauxclick=q=>q.preventDefault(),window.addEventListener("mouseup",q=>{y.delete("mouse"+q.button),q.button===2&&(c=!1)}),window.addEventListener("pointercancel",q=>{if(q.pointerType==="mouse"){c=!1;for(let j of[0,1,2])y.delete("mouse"+j)}});let $=document.getElementById("stick"),H=$.querySelector("i");function te(q){if(M!==q.pointerId)return;let j=$.getBoundingClientRect(),U=j.width*.5,V=(q.clientX-j.left-U)/U,D=(q.clientY-j.top-U)/U,ce=Math.max(1,Math.hypot(V,D));v=V/ce,T=D/ce,H.style.transform="translate("+v*U*.64+"px,"+T*U*.64+"px)"}$.onpointerdown=q=>{n()&&($.setPointerCapture(q.pointerId),M=q.pointerId,b=null,l.clear(),te(q))},$.onpointermove=te,$.onlostpointercapture=()=>{M=null,v=T=0,H.style.transform=""};function K(q,j){let U;q.onpointerdown=V=>{!n()||f()||(V.preventDefault(),q.setPointerCapture(V.pointerId),U=q.dataset?.skill&&u()?{fire:"KeyJ",slash:"KeyQ",spell:"KeyE",dash:"Space"}[q.dataset.skill]:Af(j),F(U))},q.onlostpointercapture=()=>y.delete(U)}let N=()=>b?t.target(b.x,b.y):null;function W(q){let[j,U,V,D]=q?["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]:["KeyW","KeyA","KeyS","KeyD"];return{x:Number(y.has(D))-y.has(U)+(q?0:v),z:Number(y.has(V))-y.has(j)+(q?0:T)}}function Y(q,j){let U=q.actors[j],V=W(j);if(!j&&f()){let he=g(V)??Math.round(U.angle/m)*m,be=ke(U,"slash").near??ke(U,"spell").near;return{...V,angle:he,distance:!V.x&&!V.z&&be||30}}let D=!j&&e()!=="local"&&N()||(wt[U.kind]?null:q.actors[1-j]);if(D)return{...V,angle:Math.atan2(D.x-U.x,D.z-U.z),distance:Math.hypot(D.x-U.x,D.z-U.z)};let ce=!u()&&(V.x||V.z);return{...V,angle:ce?Math.atan2(V.x,V.z):U.angle,distance:30}}function le(q,j){let U=q.actors[j],V=!!wt[U.kind],D=e()==="local",ce=Ci[D?1+j:0],he=Y(q,j);if(V){he.manual=!0;let oe=u()&&M==null?l.step(q,U):xp(q,U,he);he.x=oe.x,he.z=oe.z}let be=performance.now(),Se=L[j],ae=U.action;if(w[j]&&w[j].action!==ae&&(w[j]=null),Or.forEach(([oe],se)=>{let ue=u()&&oe==="spell"?"KeyE":Af(ce[se]),ye=!j&&!D?u()&&oe==="slash"?"KeyQ":$v[oe]:void 0;if(V&&!wt[U.kind].skills[oe])return;let C=V&&!D&&j===0&&oe==="spell"?[ue,"KeyL","ShiftLeft","mouse1"]:[ue,ye],B=-1/0;for(let I of C)A.has(I)&&A.get(I)>=B&&(B=A.get(I),V&&!D&&h.has(I)?d.set(oe,h.get(I)):d.delete(oe));V&&ae&&B>=be-Gp&&!U.stun&&!U.cd[oe]&&(ke(U).shape==="cross"&&oe==="spell"||ke(U).travel&&!ke(U).shove&&ae.age>=ae.wind-2&&oe==="slash")&&(w[j]={action:ae,id:oe});let J=Math.max(B+(V?Gp:Yv),Se.get(oe)??0);J>0&&J>=be?Se.set(oe,J):Se.delete(oe),he[oe]=w[j]?.id===oe||Se.has(oe)||(se===0||se===1&&!wt[U.kind])&&(y.has(ue)||y.has(ye))}),V&&he.fire&&!Se.has("fire")&&["dash","spell","slash"].some(oe=>Se.has(oe)&&U.cd[oe]*1e3<=Se.get(oe)-be+20)&&(he.fire=!1),V&&!D){for(let oe of d.keys())!Se.has(oe)&&w[j]?.id!==oe&&d.delete(oe);if(d.size){he.aimPoints={};for(let[oe,se]of d)he.aimPoints[oe]=f()?hn(U,se.angle,se.far?30:ke(U,oe).near??30):se}}if(V&&he.dash){let oe=he.aimPoints?.dash??(!D&&N());oe?he.dashAngle=Math.atan2(oe.x-U.x,oe.z-U.z):R[j]?he.dashAngle=Math.atan2(R[j].x,R[j].z):he.dashAngle=he.angle}return he}function Te(q){A.clear(),h.clear();for(let{type:j,seat:U,action:V}of q.events){if(!U&&Ec[j]){d.delete(Ec[j]);let D=V&&ke(q.actors[U],V);(j==="dash"||D?.travel||D?.retreat||D?.shape==="cross"||D?.shape==="jump")&&(l.clear(),c=!1)}Ec[j]&&(w[U]=null),L[U]?.delete(Ec[j])}if(q.result){w.fill(null);for(let j of L)j.clear()}}return{clear:X,read:le,connect:K,target:N,end:Te,aim:Y,changeMovement:_,clickMove:u,keyboard:f,route:()=>u()?l.route():[],labels:()=>Cc[u()?"point":"wasd"],aimMode:()=>u()?"\u53F3\u952E\u79FB\u52A8":"WASD \u516B\u5411",queued:(q,j)=>L[q].has(j)||w[q]?.id===j}}var Ci,Yv,Gp,Cc,Hp,$v,Ec,Af,Lo,Ef=at(()=>{gf();Jn();zn();zr();Ci=[["J","K","L","Space","Q","E","F"],["F","G","H","Space","R","T","V"],["J","K","L","Enter","U","I","O"]],Yv=120,Gp=180,Cc={wasd:["J","K","L","\u7A7A\u683C"],point:["\u5DE6\u952E","Q","E","\u7A7A\u683C"]},Hp="arena.edgefall.movement";$v={fire:"mouse0",slash:"mouse2",guard:"ShiftLeft"},Ec={throw:"fire",slash:"slash",ward:"guard",dash:"dash",cast:"spell",ultimate:"ult",recall:"recall"},Af=n=>n.length===1?"Key"+n:n,Lo=n=>n==="Space"?"\u7A7A\u683C":n==="Enter"?"\u56DE\u8F66":n});function Ts(n){if(tr=n,!n||!window.AudioContext){for(let e of Do)e.gain.disconnect(),e.source.stop();Do.clear(),on?.suspend();return}if(on??=new AudioContext,on.resume().catch(()=>{}),!$a){$a=on.createBuffer(1,on.sampleRate,on.sampleRate);let e=$a.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}}function ri(n){if(!tr||!on||!Wp[n])return;let[e,t,i,s,r]=Wp[n],o=on.currentTime,a=on.createGain(),l=on.createOscillator();if(l.type=r,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(t,o+i),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(s,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(a).connect(on.destination),l.start(),l.stop(o+i),["slash","throw","cut","hit","blast","dash","steam","break","cast"].includes(n)){let c=on.createBufferSource(),h=on.createBiquadFilter();h.type="lowpass",h.frequency.value=n==="hit"||n==="blast"?820:4200,c.buffer=$a,c.connect(h).connect(a),c.start(),c.stop(o+i)}}function Yp(n,e,t){if(!n)return;ws||(ws=on.createDynamicsCompressor(),ws.threshold.value=-12,ws.knee.value=6,ws.ratio.value=12,ws.attack.value=.003,ws.release.value=.08,ws.connect(on.destination));let i=on.currentTime,s=t?18:12;for(let[r,o,a,l,c]of n){if(Do.size>=s)break;let h=on.createGain(),d={gain:h,windSeat:e,end:i+l};if(r==="air"){let u=on.createBufferSource(),f=on.createBiquadFilter();f.type="bandpass",f.Q.value=.72,f.frequency.setValueAtTime(o,i),f.frequency.exponentialRampToValueAtTime(a,i+l),u.buffer=$a,u.connect(f).connect(h),Object.assign(d,{source:u,filter:f})}else{let u=on.createOscillator();u.type=r,u.frequency.setValueAtTime(o,i),u.frequency.exponentialRampToValueAtTime(a,i+l),u.connect(h),d.source=u}h.connect(ws),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(c,i+(e===void 0?.007:.023)),h.gain.exponentialRampToValueAtTime(1e-4,i+l),d.source.onended=()=>{d.source.disconnect(),d.filter?.disconnect(),h.disconnect(),Do.delete(d)},Do.add(d),d.source.start(i),d.source.stop(d.end)}}function Pc(n){let e=on.currentTime;for(let t of Do){if(t.windSeat!==n)continue;t.windSeat=void 0;let i=Math.min(t.end,e+.012);if(i<=e)continue;let s=t.gain.gain;s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(e):s.cancelScheduledValues(e),s.linearRampToValueAtTime(0,i),t.source.stop(i)}}function Ic(n){if(!tr||on?.state!=="running"||!Xp[n.kind])return;if(n.type==="throw"||n.type==="slash"||n.type==="cast"){Pc(n.seat);let t=n.reprisal?er.reprisalWind:Xp[n.kind][n.action];Yp(t,n.seat,n.type!=="throw");return}(n.type==="swing"||n.type==="loose"||n.type==="cross"||n.type==="feint")&&Pc(n.seat),(n.type==="drop"||n.type==="interrupt"||n.type==="parry")&&Pc(1-n.seat),n.type==="parry"&&Pc(n.seat);let e=er[n.type];if(n.type==="swing"&&(e=Kv[n.kind]?.[n.action]),n.type==="loose"&&(e=n.kind==="arcanist"?er.bolt:n.heavy?er.chargedArrow:er.arrow),n.type==="hit")if(n.amount===void 0){if(on.currentTime-qp[n.seat]<.045)return;qp[n.seat]=on.currentTime,e=er.cover}else n.amount>=18&&(e=er.heavyHit);Yp(e,void 0,n.type!=="swing"&&e!==er.cover)}var Wp,on,$a,tr,Xp,Kv,er,ws,Do,qp,Cf=at(()=>{Wp={loose:[990,150,.16,.095,"triangle"],block:[740,260,.22,.15,"square"],slam:[112,29,.36,.21,"triangle"],cross:[530,1580,.16,.068,"sine"],backstab:[1600,164,.14,.12,"triangle"],pierce:[1660,390,.2,.09,"triangle"],feint:[480,230,.12,.065,"sine"],ray:[1350,360,.19,.085,"sine"],slug:[160,33,.24,.24,"triangle"],feather:[640,1420,.13,.044,"triangle"],vent:[148,24,.52,.23,"triangle"],shift:[380,1880,.28,.085,"sine"],lens:[950,160,.3,.09,"sine"],rail:[1410,54,.58,.12,"sawtooth"],punch:[185,48,.23,.21,"triangle"],hammer:[130,29,.82,.26,"triangle"],echo:[320,43,.41,.18,"sawtooth"],nest:[880,540,.2,.064,"sine"],recall:[390,1480,.21,.08,"triangle"],throw:[850,110,.095,.047,"triangle"],cast:[160,720,.23,.08,"triangle"],slash:[520,60,.19,.06,"sawtooth"],cut:[224,40,.16,.23,"triangle"],hit:[132,30,.18,.24,"triangle"],parry:[1550,1070,.48,.115,"sine"],break:[92,30,.28,.14,"square"],dash:[355,80,.145,.06,"triangle"],ward:[641,1100,.21,.05,"sine"],heal:[540,1080,.44,.075,"sine"],ko:[185,32,.8,.25,"sine"],blast:[123,29,.55,.22,"triangle"],steam:[235,860,.19,.05,"triangle"],ultimate:[240,65,.66,.15,"sawtooth"],start:[97,46,.65,.3,"sine"],tap:[780,465,.065,.055,"sine"]},tr=!0;Xp={duelist:{fire:[["air",1820,2750,.055,.045]],slash:[["sine",620,810,.14,.043]],spell:[["air",1060,3090,.13,.11],["triangle",180,420,.13,.05]]},breaker:{fire:[["air",420,700,.15,.085]],slash:[["triangle",158,290,.18,.082],["air",390,920,.18,.085]],spell:[["triangle",190,104,.26,.1],["air",290,740,.24,.098]]},arcanist:{fire:[["sine",350,610,.12,.06]],slash:[["sine",275,555,.095,.075],["air",500,1120,.1,.07]],spell:[["sine",365,590,.27,.09],["sine",546,884,.22,.038]]},ranger:{fire:[["air",940,615,.088,.07]],slash:[["air",840,2100,.16,.12],["sine",355,170,.12,.035]],spell:[["air",720,1280,.27,.13],["triangle",132,244,.22,.055]]},shade:{fire:[["air",2190,3400,.05,.036]],slash:[["sine",265,136,.14,.068],["air",1100,470,.14,.11]],spell:[["air",2700,950,.092,.12],["sine",430,245,.08,.036]]},warden:{fire:[["air",730,510,.12,.09]],slash:[["triangle",355,128,.18,.083],["air",1370,440,.12,.14]],spell:[["triangle",107,197,.23,.082],["air",460,680,.2,.12]]}},Kv={duelist:{fire:[["air",2900,1180,.086,.15]],spell:[["air",3250,1320,.14,.19],["triangle",310,140,.11,.068]]},breaker:{fire:[["air",1380,475,.17,.16],["triangle",190,90,.13,.073]],slash:[["air",840,210,.21,.25],["triangle",135,51,.25,.18]],spell:[["air",1e3,280,.26,.25],["triangle",175,46,.3,.18]]},arcanist:{slash:[["sine",720,139,.21,.14],["air",1560,315,.19,.14]],spell:[["air",2360,360,.29,.24],["triangle",202,55,.28,.16]]},shade:{fire:[["air",3780,1900,.086,.13]],spell:[["air",3700,850,.13,.15],["sine",340,153,.095,.071]]},warden:{fire:[["air",920,460,.13,.13],["triangle",173,80,.12,.08]],spell:[["air",1490,500,.19,.2],["triangle",222,100,.16,.11]]}},er={arrow:[["triangle",660,290,.086,.085],["air",2900,1110,.11,.12]],chargedArrow:[["triangle",790,275,.16,.12],["air",3650,1580,.16,.18]],bolt:[["sine",820,390,.13,.09],["sine",1100,580,.1,.038]],cross:[["air",630,2420,.13,.19],["sine",240,475,.13,.075]],dash:[["air",3220,1140,.115,.17],["sine",920,270,.14,.095]],cover:[["air",1130,450,.09,.14]],break:[["air",1780,485,.2,.2],["triangle",190,83,.17,.1]],hit:[["triangle",158,64,.13,.145],["air",1150,515,.11,.15]],heavyHit:[["triangle",174,55,.2,.21],["air",1450,435,.15,.2]],block:[["triangle",470,197,.12,.12],["air",1370,465,.15,.21]],parry:[["sine",1090,1230,.19,.14],["sine",1570,1510,.15,.09]],evade:[["air",1480,2670,.085,.082]],vault:[["sine",400,620,.11,.054]],feint:[["air",1560,480,.085,.15]],pierce:[["air",940,2830,.14,.21],["triangle",520,235,.14,.092]],through:[["sine",730,280,.12,.07]],backstab:[["air",3300,560,.15,.19],["triangle",600,109,.115,.13]],reprisalWind:[["triangle",275,392,.13,.1],["air",890,1220,.11,.16]],reprisal:[["triangle",380,149,.125,.092]],drop:[["sine",540,102,.18,.115],["air",1280,440,.16,.16]],interrupt:[["triangle",405,111,.11,.1],["air",1830,402,.12,.17]],slam:[["triangle",112,49,.23,.24],["air",630,225,.19,.21]],ko:[["sine",167,42,.42,.19]]},Do=new Set,qp=[-1/0,-1/0]});function $p(n){let e=Tc(["breaker","duelist"],2);e.obstacles=[],e.actors.forEach((i,s)=>Object.assign(i,{x:Jv[n][s],z:0})),n==="borrow"&&(e.actors[1].z=-1.45);let t={kind:n,state:e,started:!1,hold:0,score:null,record:[],note:"",evaded:!1,focus:0,attacked:!1};return n==="dance"&&(t.dance={at:null,verdict:null,early:!1,misses:0},bo(t)),t}function Zp(n){return n.actors.map(({x:e,z:t,angle:i,height:s,action:r,stun:o,hit:a,guard:l,hp:c,vx:h,vz:d,dash:u,kind:f,seat:m})=>({x:e,z:t,angle:i,height:s,action:r&&{...r},stun:o,hit:a,guard:l,hp:c,vx:h,vz:d,dash:u,kind:f,seat:m}))}function Kp(n,e){if(n.score)return;if(n.dance){rp(n,!!e.fire),n.state.tick>n.record.length&&n.record.push(Zp(n.state));return}if(!n.started&&!jv(e))return;n.started=!0;let{state:t,kind:i}=n,[s,r]=t.actors,o=t.tick,a=["spar","ink","gift"].includes(i),l={angle:-Math.PI/2};a&&o===Uo&&(l.spell=!0);let c=i==="borrow"?{x:e.x,z:e.z,angle:e.angle}:a&&!n.evaded?{...e,fire:!1,spell:!1}:e;Br(t,[c,l]),t.pickup=null;for(let x of t.actors)for(let[p,g]of Object.entries(No))x[p]=Math.max(-g,Math.min(g,x[p]));n.record.push(Zp(t));let h=t.tick,d=s.hp<s.maxHp,u=x=>{n.score=x},f=s.action&&s.action.age===0;if(i==="borrow"){s.x<-4.2&&(n.note="\u6563\u5E02\u94B2\u65E9\u54CD\u4E86\uFF0C\u706F\u8F66\u4E0A\u53EA\u5269\u7A7A\u67B6\u3002\u5F80\u53F3\u53BB\uFF0C\u963F\u5A18\u7684\u706F\u8FD8\u4EAE\u7740\u3002"),s.x>4.2&&u("lamp"),h>480&&!n.score&&(n.note="\u8D70\u5230\u53F3\u624B\u8FB9\u91D1\u5708\u91CC\uFF0C\u501F\u963F\u5A18\u505A\u9488\u7EBF\u7684\u5C0F\u706F\u3002"),h>=530&&!n.score&&u("wait");return}let m=Uo+1+ke(r,"spell").wind;if(h<m&&r.hp<r.maxHp){u("early");return}if(!(h<m)){if(d){h>=m+14&&u("caught");return}n.evaded=!0,i==="ink"?h>=m+32&&u(n.record.some(x=>x[0].dash)?"dry":"silk"):i==="gift"?((f||r.hp<r.maxHp||s.action)&&(n.attacked=!0),n.farthestGap=Math.max(n.farthestGap??0,Ge(s,r)),(e.x||e.z)&&Ge(s,r)<n.farthestGap-.08&&(n.approach=!0),n.hold=n.approach&&Ge(s,r)<=Lc&&!s.action&&!s.dash&&Math.hypot(s.vx,s.vz)<.25?n.hold+1:0,n.attacked&&h>m+17?u("cut"):n.hold>=22?u("pass"):h>=m+255&&u("blank")):r.hp<r.maxHp?(n.focus||=h,h>=n.focus+13&&u("answer")):h>=m+255&&u("miss")}}var No,Jv,jv,Uo,Lc,Rf=at(()=>{Mo();zr();zn();Jn();No={x:6.05,z:2.55},Jv={borrow:[-1,2.6],spar:[-2.55,2.55],dance:[-2.55,2.22],ink:[-2.55,2.55],gift:[-2.55,2.55]};jv=n=>!!(n.x||n.z||n.dash||n.fire||n.slash||n.spell),Uo=38,Lc=1.94});function Qv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ey(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ug(){let n=hl("canvas");return n.style.display="block",n}function Ud(...n){let e="THREE."+n.shift();ea?ea("log",e,...n):console.log(e,...n)}function fg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=fg(n);let e="THREE."+n.shift();if(ea)ea("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=fg(n);let e="THREE."+n.shift();if(ea)ea("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xr(...n){let e=n.join(" ");e in Jp||(Jp[e]=!0,it(...n))}function dg(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function to(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Nd(n,e){return(n%e+e)%e}function ty(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function ny(n,e,t){return n!==e?(t-n)/(e-n):0}function sl(n,e,t){return(1-t)*n+t*e}function iy(n,e,t,i){return sl(n,e,1-Math.exp(-t*i))}function sy(n,e=1){return e-Math.abs(Nd(n,e*2)-e)}function ry(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function oy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ay(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ly(n,e){return n+Math.random()*(e-n)}function cy(n){return n*(.5-Math.random())}function hy(n){n!==void 0&&(jp=n);let e=jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function uy(n){return n*il}function fy(n){return n*ta}function dy(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function py(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function my(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*h,a*c);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ko(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function xy(){let n={enabled:!0,workingColorSpace:ll,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Jo(s.r),s.g=Jo(s.g),s.b=Jo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?cl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Xr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Xr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ll]:{primaries:e,whitePoint:i,transfer:cl,toXYZ:em,fromXYZ:tm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:i,transfer:Dt,toXYZ:em,fromXYZ:tm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),n}function Is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?mh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}function Nf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Hf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gr.fromArray(n,r);let a=s.x*Math.abs(Gr.x)+s.y*Math.abs(Gr.y)+s.z*Math.abs(Gr.z),l=e.dot(Gr),c=t.dot(Gr),h=i.dot(Gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Dy(n,e,t,i,s,r,o,a){let l;if(e.side===ei?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===ls,a),l===null)return null;Yc.copy(a),Yc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Yc);return c<t.near||c>t.far?null:{distance:c,point:Yc.clone(),object:n}}function Zc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Hc),n.getVertexPosition(l,Wc),n.getVertexPosition(c,Xc);let h=Dy(n,e,t,i,Hc,Wc,Xc,fm);if(h){let d=new O;ar.getBarycoord(fm,Hc,Wc,Xc,d),s&&(h.uv=ar.getInterpolatedAttribute(s,a,l,c,d,new Ee)),r&&(h.uv1=ar.getInterpolatedAttribute(r,a,l,c,d,new Ee)),o&&(h.normal=ar.getInterpolatedAttribute(o,a,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new O,materialIndex:0};ar.getNormal(Hc,Wc,Xc,u.normal),h.face=u,h.barycoord=d}return h}function gm(n,e,t,i,s,r,o){let a=sd.distanceSqToPoint(n);if(a<t){let l=new O;sd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function kd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function ym(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function ky(n,e){let t=1-n;return t*t*e}function Fy(n,e){return 2*(1-n)*n*e}function Oy(n,e){return n*n*e}function rl(n,e,t,i){return ky(n,e)+Fy(n,t)+Oy(n,i)}function By(n,e){let t=1-n;return t*t*t*e}function zy(n,e){let t=1-n;return 3*t*t*n*e}function Vy(n,e){return 3*(1-n)*n*n*e}function Gy(n,e){return n*n*n*e}function ol(n,e,t,i,s){return By(n,e)+zy(n,t)+Vy(n,i)+Gy(n,s)}function Hy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=gg(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Zy(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=n[u],m=n[u+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Tl(r,o,t,a,l,c,0),o}function gg(n,e,t,i,s){let r;if(s===r_(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=_m(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=_m(o/i|0,n[o],n[o+1],r);return r&&ha(r,r.next)&&(El(r),r=r.next),r}function Yr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ha(t,t.next)||cn(t.prev,t,t.next)===0)){if(El(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Tl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Qy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Xy(n,i,s,r):Wy(n)){e.push(l.i,n.i,c.i),El(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=qy(Yr(n),e),Tl(n,e,t,i,s,r,2)):o===2&&Yy(n,e,t,i,s,r):Tl(Yr(n),e,t,i,s,r,1);break}}}function Wy(n){let e=n.prev,t=n,i=n.next;if(cn(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&nl(s,a,r,l,o,c,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Xy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(cn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),m=Math.min(h,d,u),x=Math.max(a,l,c),p=Math.max(h,d,u),g=od(f,m,e,t,i),_=od(x,p,e,t,i),w=n.prevZ,b=n.nextZ;for(;w&&w.z>=g&&b&&b.z<=_;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&nl(a,h,l,d,c,u,w.x,w.y)&&cn(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&nl(a,h,l,d,c,u,b.x,b.y)&&cn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&nl(a,h,l,d,c,u,w.x,w.y)&&cn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&nl(a,h,l,d,c,u,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function qy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ha(i,s)&&vg(i,t,t.next,s)&&Al(i,s)&&Al(s,i)&&(e.push(i.i,t.i,s.i),El(t),El(t.next),t=n=s),t=t.next}while(t!==n);return Yr(t)}function Yy(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&n_(o,a)){let l=yg(o,a);o=Yr(o,o.next),l=Yr(l,l.next),Tl(o,e,t,i,s,r,0),Tl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Zy(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=gg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(t_(c))}s.sort($y);for(let r=0;r<s.length;r++)t=Ky(s[r],t);return t}function $y(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ky(n,e){let t=Jy(n,e);if(!t)return e;let i=yg(t,n);return Yr(i,i.next),Yr(t,t.next)}function Jy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(ha(n,t))return t;do{if(ha(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&xg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);Al(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&jy(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function jy(n,e){return cn(n.prev,n,e.prev)<0&&cn(e.next,n,n.next)<0}function Qy(n,e,t,i){let s=n;do s.z===0&&(s.z=od(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,e_(s)}function e_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function od(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function t_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function xg(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function nl(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&xg(n,e,t,i,s,r,o,a)}function n_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!i_(n,e)&&(Al(n,e)&&Al(e,n)&&s_(n,e)&&(cn(n.prev,n,e.prev)||cn(n,e.prev,e))||ha(n,e)&&cn(n.prev,n,n.next)>0&&cn(e.prev,e,e.next)>0)}function cn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ha(n,e){return n.x===e.x&&n.y===e.y}function vg(n,e,t,i){let s=eh(cn(n,e,t)),r=eh(cn(n,e,i)),o=eh(cn(t,i,n)),a=eh(cn(t,i,e));return!!(s!==r&&o!==a||s===0&&Qc(n,t,e)||r===0&&Qc(n,i,e)||o===0&&Qc(t,n,i)||a===0&&Qc(t,e,i))}function Qc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function eh(n){return n>0?1:n<0?-1:0}function i_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&vg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Al(n,e){return cn(n.prev,n,n.next)<0?cn(n,e,n.next)>=0&&cn(n,n.prev,e)>=0:cn(n,e,n.prev)<0||cn(n,n.next,e)<0}function s_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function yg(n,e){let t=ad(n.i,n.x,n.y),i=ad(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function _m(n,e,t,i){let s=ad(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function El(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ad(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function bm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function a_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function l_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function no(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Sm(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Sm(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function qn(n){let e={};for(let t=0;t<n.length;t++){let i=no(n[t]);for(let s in i)e[s]=i[s]}return e}function Sm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function c_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}function Yo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function jf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function bg(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function f_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function d_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=bg(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=f_(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function wm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Pm(n,e){return n.distance-e.distance}function ud(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)ud(r[o],e,t,!0)}}function zd(n,e,t,i){let s=M_(i);switch(t){case Id:return n*e;case Zh:return n*e/s.components*s.byteLength;case $h:return n*e/s.components*s.byteLength;case mr:return n*e*2/s.components*s.byteLength;case Kh:return n*e*2/s.components*s.byteLength;case Ld:return n*e*3/s.components*s.byteLength;case Li:return n*e*4/s.components*s.byteLength;case Jh:return n*e*4/s.components*s.byteLength;case Nl:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qh:case tu:return Math.max(n,16)*Math.max(e,8)/4;case jh:case eu:return Math.max(n,8)*Math.max(e,8)/2;case nu:case iu:case ru:case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:case Bl:case au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Mu:case Su:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Tu:case Au:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zl:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function M_(n){switch(n){case oi:case Ed:return{byteLength:1,components:1};case fa:case Cd:case Wi:return{byteLength:2,components:1};case qh:case Yh:return{byteLength:2,components:4};case Hi:case Xh:case Ii:return{byteLength:4,components:1};case Rd:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Im,dd,Lm,jr,Dm,ua,ls,ei,Tt,cs,hs,ti,pd,md,Um,Qr,Nm,km,Fm,Om,Bm,zm,Vm,Gm,gd,xd,Hm,Wm,Xm,qm,Ym,Zm,$m,Km,Jm,rh,oh,ah,jo,lh,ch,hh,uh,vd,jm,Qm,Gi,yd,_d,bd,Md,Sd,wd,Td,Ad,fr,eo,Gh,Hh,Dl,fh,es,dh,Cn,eg,Ul,xn,Wh,dr,oi,Ed,Cd,fa,Xh,Hi,Ii,Wi,qh,Yh,da,Rd,Pd,Id,Ld,Li,ns,pr,Zh,$h,mr,Kh,Jh,Nl,kl,Fl,Ol,jh,Qh,eu,tu,nu,iu,su,ru,ou,Bl,au,lu,cu,hu,uu,fu,du,pu,mu,gu,xu,vu,yu,_u,bu,Mu,Su,wu,Tu,Au,zl,Eu,al,ph,ih,ed,td,nd,id,tg,Cu,ng,ks,In,ll,cl,Dt,sh,ig,sg,rg,og,Ru,ag,lg,Pu,cg,hg,Xi,Dd,zi,Qo,Jp,ea,pg,is,Gn,jp,il,ta,Fs,Ee,pn,O,Pf,Qp,lt,If,em,tm,bt,ko,mh,vy,na,yy,Df,Qn,Kt,gh,Wn,ul,xh,Nt,Fo,Fi,_y,by,nr,Dc,pi,nm,im,Ls,ia,My,sm,Oo,As,Uc,Ka,Sy,wy,rm,om,am,lm,Ty,Bo,Uf,kt,ct,Ay,sa,mg,ir,Nc,Fe,Hn,ss,Oi,Es,kf,Cs,zo,Vo,cm,Ff,Of,Bf,zf,Vf,Gf,ar,rs,Rs,Bi,kc,Go,Ho,Wo,sr,rr,Vr,Ja,Fc,Oc,Gr,gn,Bc,Ey,Et,fl,dl,tt,Cy,ja,Wf,Ds,Ry,Ri,Xf,Xo,mi,Qa,En,yt,qf,Py,Iy,gi,Ly,Us,Ps,Yf,zc,Vc,ra,_t,hm,Hr,Gc,um,Hc,Wc,Xc,Zf,qc,fm,Yc,ht,pl,oa,qo,dm,$c,pm,Uy,el,tl,xi,Wr,Ny,Kc,aa,vh,mm,sd,Jc,jc,ml,gl,qr,lr,yh,xl,Xn,vl,Dn,yl,la,vi,ca,_h,xm,vm,$f,Kf,Jf,bh,_l,Mh,bl,Sh,Ml,wh,Sl,rd,Th,wl,Vi,ld,ts,Zr,o_,yi,Un,en,os,Cl,$r,Rl,Pi,_g,h_,u_,Ft,Ah,Rn,Eh,Ch,cr,Rh,Ph,Ih,Lh,_i,hr,Dh,Uh,Nh,Pl,ur,kh,Fh,Mg,Oh,Il,Kr,Qf,Tm,Am,Bh,th,nh,Qi,Jr,or,Em,Cm,Ln,as,cd,Ns,Zo,$o,zh,Vh,Od,p_,Bd,m_,g_,x_,v_,y_,__,b_,hd,Qt,AA,Rm,Ll,fd,Vd=at(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Im=0,dd=1,Lm=2,jr=1,Dm=2,ua=3,ls=0,ei=1,Tt=2,cs=0,hs=1,ti=2,pd=3,md=4,Um=5,Qr=100,Nm=101,km=102,Fm=103,Om=104,Bm=200,zm=201,Vm=202,Gm=203,gd=204,xd=205,Hm=206,Wm=207,Xm=208,qm=209,Ym=210,Zm=211,$m=212,Km=213,Jm=214,rh=0,oh=1,ah=2,jo=3,lh=4,ch=5,hh=6,uh=7,vd=0,jm=1,Qm=2,Gi=0,yd=1,_d=2,bd=3,Md=4,Sd=5,wd=6,Td=7,Ad=300,fr=301,eo=302,Gh=303,Hh=304,Dl=306,fh=1e3,es=1001,dh=1002,Cn=1003,eg=1004,Ul=1005,xn=1006,Wh=1007,dr=1008,oi=1009,Ed=1010,Cd=1011,fa=1012,Xh=1013,Hi=1014,Ii=1015,Wi=1016,qh=1017,Yh=1018,da=1020,Rd=35902,Pd=35899,Id=1021,Ld=1022,Li=1023,ns=1026,pr=1027,Zh=1028,$h=1029,mr=1030,Kh=1031,Jh=1033,Nl=33776,kl=33777,Fl=33778,Ol=33779,jh=35840,Qh=35841,eu=35842,tu=35843,nu=36196,iu=37492,su=37496,ru=37488,ou=37489,Bl=37490,au=37491,lu=37808,cu=37809,hu=37810,uu=37811,fu=37812,du=37813,pu=37814,mu=37815,gu=37816,xu=37817,vu=37818,yu=37819,_u=37820,bu=37821,Mu=36492,Su=36494,wu=36495,Tu=36283,Au=36284,zl=36285,Eu=36286,al=2300,ph=2301,ih=2302,ed=2303,td=2400,nd=2401,id=2402,tg=3200,Cu=0,ng=1,ks="",In="srgb",ll="srgb-linear",cl="linear",Dt="srgb",sh=7680,ig=519,sg=512,rg=513,og=514,Ru=515,ag=516,lg=517,Pu=518,cg=519,hg=35044,Xi=35048,Dd="300 es",zi=2e3,Qo=2001;Jp={},ea=null;pg={[rh]:oh,[ah]:hh,[lh]:uh,[jo]:ch,[oh]:rh,[hh]:ah,[uh]:lh,[ch]:jo},is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jp=1234567,il=Math.PI/180,ta=180/Math.PI;Fs={DEG2RAD:il,RAD2DEG:ta,generateUUID:to,clamp:xt,euclideanModulo:Nd,mapLinear:ty,inverseLerp:ny,lerp:sl,damp:iy,pingpong:sy,smoothstep:ry,smootherstep:oy,randInt:ay,randFloat:ly,randFloatSpread:cy,seededRandom:hy,degToRad:uy,radToDeg:fy,isPowerOfTwo:dy,ceilPowerOfTwo:py,floorPowerOfTwo:my,setQuaternionFromProperEuler:gy,normalize:jn,denormalize:Ko},Ee=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),w=Math.sin(_);g=Math.sin(g*_)/w,a=Math.sin(a*_)/w,l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+x*a}else{l=l*g+u*a,c=c*g+f*a,h=h*g+m*a,d=d*g+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-a*f,e[t+2]=c*m+h*f+a*u-l*d,e[t+3]=h*m-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pf.copy(this).projectOnVector(e),this.sub(Pf)}reflect(e){return this.sub(Pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pf=new O,Qp=new pn,lt=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=s[0],p=s[3],g=s[6],_=s[1],w=s[4],b=s[7],M=s[2],v=s[5],T=s[8];return r[0]=o*x+a*_+l*M,r[3]=o*p+a*w+l*v,r[6]=o*g+a*b+l*T,r[1]=c*x+h*_+d*M,r[4]=c*p+h*w+d*v,r[7]=c*g+h*b+d*T,r[2]=u*x+f*_+m*M,r[5]=u*p+f*w+m*v,r[8]=u*g+f*b+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,m=t*d+i*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(If.makeScale(e,t)),this}rotate(e){return Xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(If.makeRotation(-e)),this}translate(e,t){return Xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(If.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},If=new lt,em=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tm=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);bt=xy();mh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ko===void 0&&(ko=hl("canvas")),ko.width=e.width,ko.height=e.height;let s=ko.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ko}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Is(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Is(t[i]/255)*255):t[i]=Is(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vy=0,na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=to(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lf(s[o].image)):r.push(Lf(s[o]))}else r=Lf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};yy=0,Df=new O,Qn=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=es,s=es,r=xn,o=dr,a=Li,l=oi,c=n.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yy++}),this.uuid=to(),this.name="",this.source=new na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Df).x}get height(){return this.source.getSize(Df).y}get depth(){return this.source.getSize(Df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fh:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fh:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Ad;Qn.DEFAULT_ANISOTROPY=1;Kt=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,b=(f+1)/2,M=(g+1)/2,v=(h+u)/4,T=(d+x)/4,y=(m+p)/4;return w>b&&w>M?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=v/i,r=T/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=v/s,r=y/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=y/r),this.set(i,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(d-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gh=class extends is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Qn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new na(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends gh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ul=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xh=class extends Qn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,m,x,p)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Fo.setFromMatrixColumn(e,0).length(),r=1/Fo.setFromMatrixColumn(e,1).length(),o=1/Fo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_y,e,by)}lookAt(e,t,i){let s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),nr.crossVectors(i,pi),nr.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),nr.crossVectors(i,pi)),nr.normalize(),Dc.crossVectors(pi,nr),s[0]=nr.x,s[4]=Dc.x,s[8]=pi.x,s[1]=nr.y,s[5]=Dc.y,s[9]=pi.y,s[2]=nr.z,s[6]=Dc.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],_=i[3],w=i[7],b=i[11],M=i[15],v=s[0],T=s[4],y=s[8],A=s[12],R=s[1],L=s[5],F=s[9],X=s[13],k=s[2],G=s[6],$=s[10],H=s[14],te=s[3],K=s[7],N=s[11],W=s[15];return r[0]=o*v+a*R+l*k+c*te,r[4]=o*T+a*L+l*G+c*K,r[8]=o*y+a*F+l*$+c*N,r[12]=o*A+a*X+l*H+c*W,r[1]=h*v+d*R+u*k+f*te,r[5]=h*T+d*L+u*G+f*K,r[9]=h*y+d*F+u*$+f*N,r[13]=h*A+d*X+u*H+f*W,r[2]=m*v+x*R+p*k+g*te,r[6]=m*T+x*L+p*G+g*K,r[10]=m*y+x*F+p*$+g*N,r[14]=m*A+x*X+p*H+g*W,r[3]=_*v+w*R+b*k+M*te,r[7]=_*T+w*L+b*G+M*K,r[11]=_*y+w*F+b*$+M*N,r[15]=_*A+w*X+b*H+M*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],_=l*f-c*u,w=a*f-c*d,b=a*u-l*d,M=o*f-c*h,v=o*u-l*h,T=o*d-a*h;return t*(x*_-p*w+g*b)-i*(m*_-p*M+g*v)+s*(m*w-x*M+g*T)-r*(m*b-x*v+p*T)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],_=t*a-i*o,w=t*l-s*o,b=t*c-r*o,M=i*l-s*a,v=i*c-r*a,T=s*c-r*l,y=h*x-d*m,A=h*p-u*m,R=h*g-f*m,L=d*p-u*x,F=d*g-f*x,X=u*g-f*p,k=_*X-w*F+b*L+M*R-v*A+T*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/k;return e[0]=(a*X-l*F+c*L)*G,e[1]=(s*F-i*X-r*L)*G,e[2]=(x*T-p*v+g*M)*G,e[3]=(u*v-d*T-f*M)*G,e[4]=(l*R-o*X-c*A)*G,e[5]=(t*X-s*R+r*A)*G,e[6]=(p*b-m*T-g*w)*G,e[7]=(h*T-u*b+f*w)*G,e[8]=(o*F-a*R+c*y)*G,e[9]=(i*R-t*F-r*y)*G,e[10]=(m*v-x*b+g*_)*G,e[11]=(d*b-h*v-f*_)*G,e[12]=(a*A-o*L-l*y)*G,e[13]=(t*L-i*A+s*y)*G,e[14]=(x*w-m*M-p*_)*G,e[15]=(h*M-d*w+u*_)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,m=r*d,x=o*h,p=o*d,g=a*d,_=l*c,w=l*h,b=l*d,M=i.x,v=i.y,T=i.z;return s[0]=(1-(x+g))*M,s[1]=(f+b)*M,s[2]=(m-w)*M,s[3]=0,s[4]=(f-b)*v,s[5]=(1-(u+g))*v,s[6]=(p+_)*v,s[7]=0,s[8]=(m+w)*T,s[9]=(p-_)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Fo.set(s[0],s[1],s[2]).length(),a=Fo.set(s[4],s[5],s[6]).length(),l=Fo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fi.copy(this);let c=1/o,h=1/a,d=1/l;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=d,Fi.elements[9]*=d,Fi.elements[10]*=d,t.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=zi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===zi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qo)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=zi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===zi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qo)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Fo=new O,Fi=new Nt,_y=new O(0,0,0),by=new O(1,1,1),nr=new O,Dc=new O,pi=new O,nm=new Nt,im=new pn,Ls=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return nm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return im.setFromEuler(this),this.setFromQuaternion(im,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ls.DEFAULT_ORDER="XYZ";ia=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},My=0,sm=new O,Oo=new pn,As=new Nt,Uc=new O,Ka=new O,Sy=new O,wy=new pn,rm=new O(1,0,0),om=new O(0,1,0),am=new O(0,0,1),lm={type:"added"},Ty={type:"removed"},Bo={type:"childadded",child:null},Uf={type:"childremoved",child:null},kt=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=to(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Ls,i=new pn,s=new O(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new lt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(rm,e)}rotateY(e){return this.rotateOnAxis(om,e)}rotateZ(e){return this.rotateOnAxis(am,e)}translateOnAxis(e,t){return sm.copy(e).applyQuaternion(this.quaternion),this.position.add(sm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rm,e)}translateY(e){return this.translateOnAxis(om,e)}translateZ(e){return this.translateOnAxis(am,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uc.copy(e):Uc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ka.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Ka,Uc,this.up):As.lookAt(Uc,Ka,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Oo.setFromRotationMatrix(As),this.quaternion.premultiply(Oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lm),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ty),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lm),Bo.child=e,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,e,Sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ka,wy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};kt.DEFAULT_UP=new O(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ct=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ay={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ay)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Nc={h:0,s:0,l:0};Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=i,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=bt.workingColorSpace){if(e=Nd(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Nf(o,r,e+1/3),this.g=Nf(o,r,e),this.b=Nf(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function i(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let i=mg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=Jo(e.r),this.g=Jo(e.g),this.b=Jo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return bt.workingToColorSpace(Hn.copy(this),e),Math.round(xt(Hn.r*255,0,255))*65536+Math.round(xt(Hn.g*255,0,255))*256+Math.round(xt(Hn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Hn.copy(this),t);let i=Hn.r,s=Hn.g,r=Hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Hn.copy(this),t),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=In){bt.workingToColorSpace(Hn.copy(this),e);let t=Hn.r,i=Hn.g,s=Hn.b;return e!==In?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(Nc);let i=sl(ir.h,Nc.h,t),s=sl(ir.s,Nc.s,t),r=sl(ir.l,Nc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Fe;Fe.NAMES=mg;ss=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ls,this.environmentIntensity=1,this.environmentRotation=new Ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new O,Es=new O,kf=new O,Cs=new O,zo=new O,Vo=new O,cm=new O,Ff=new O,Of=new O,Bf=new O,zf=new Kt,Vf=new Kt,Gf=new Kt,ar=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Oi.subVectors(s,t),Es.subVectors(i,t),kf.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(Es),l=Oi.dot(kf),c=Es.dot(Es),h=Es.dot(kf),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cs.x),l.addScaledVector(o,Cs.y),l.addScaledVector(a,Cs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return zf.setScalar(0),Vf.setScalar(0),Gf.setScalar(0),zf.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,i),Gf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(zf,r.x),o.addScaledVector(Vf,r.y),o.addScaledVector(Gf,r.z),o}static isFrontFacing(e,t,i,s){return Oi.subVectors(i,t),Es.subVectors(e,t),Oi.cross(Es).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Oi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;zo.subVectors(s,i),Vo.subVectors(r,i),Ff.subVectors(e,i);let l=zo.dot(Ff),c=Vo.dot(Ff);if(l<=0&&c<=0)return t.copy(i);Of.subVectors(e,s);let h=zo.dot(Of),d=Vo.dot(Of);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(zo,o);Bf.subVectors(e,r);let f=zo.dot(Bf),m=Vo.dot(Bf);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Vo,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return cm.subVectors(r,s),a=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(cm,a);let g=1/(p+x+u);return o=x*g,a=u*g,t.copy(i).addScaledVector(zo,o).addScaledVector(Vo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rs=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kc.copy(i.boundingBox)),kc.applyMatrix4(e.matrixWorld),this.union(kc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),Fc.subVectors(this.max,Ja),Go.subVectors(e.a,Ja),Ho.subVectors(e.b,Ja),Wo.subVectors(e.c,Ja),sr.subVectors(Ho,Go),rr.subVectors(Wo,Ho),Vr.subVectors(Go,Wo);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Vr.z,Vr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Vr.z,0,-Vr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Vr.y,Vr.x,0];return!Hf(t,Go,Ho,Wo,Fc)||(t=[1,0,0,0,1,0,0,0,1],!Hf(t,Go,Ho,Wo,Fc))?!1:(Oc.crossVectors(sr,rr),t=[Oc.x,Oc.y,Oc.z],Hf(t,Go,Ho,Wo,Fc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rs=[new O,new O,new O,new O,new O,new O,new O,new O],Bi=new O,kc=new rs,Go=new O,Ho=new O,Wo=new O,sr=new O,rr=new O,Vr=new O,Ja=new O,Fc=new O,Oc=new O,Gr=new O;gn=new O,Bc=new Ee,Ey=0,Et=class extends is{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ey++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hg,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bc.fromBufferAttribute(this,t),Bc.applyMatrix3(e),this.setXY(t,Bc.x,Bc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ko(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=jn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ko(t,this.array)),t}setX(e,t){return this.normalized&&(t=jn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ko(t,this.array)),t}setY(e,t){return this.normalized&&(t=jn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ko(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ko(t,this.array)),t}setW(e,t){return this.normalized&&(t=jn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=jn(t,this.array),i=jn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=jn(t,this.array),i=jn(i,this.array),s=jn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=jn(t,this.array),i=jn(i,this.array),s=jn(s,this.array),r=jn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},fl=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}},dl=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}},tt=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},Cy=new rs,ja=new O,Wf=new O,Ds=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Cy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Wf)),this.expandByPoint(ja.copy(e.center).sub(Wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ry=0,Ri=new Nt,Xf=new kt,Xo=new O,mi=new rs,Qa=new rs,En=new O,yt=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ry++}),this.uuid=to(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qv(e)?dl:fl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new lt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return Xf.lookAt(e),Xf.updateMatrix(),this.applyMatrix4(Xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xo).negate(),this.translate(Xo.x,Xo.y,Xo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qa.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(mi.min,Qa.min),mi.expandByPoint(En),En.addVectors(mi.max,Qa.max),mi.expandByPoint(En)):(mi.expandByPoint(Qa.min),mi.expandByPoint(Qa.max))}mi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)En.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(En));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)En.fromBufferAttribute(a,c),l&&(Xo.fromBufferAttribute(e,c),En.add(Xo)),s=Math.max(s,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Et(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new O,l[y]=new O;let c=new O,h=new O,d=new O,u=new Ee,f=new Ee,m=new Ee,x=new O,p=new O;function g(y,A,R){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,R),u.fromBufferAttribute(r,y),f.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),m.sub(u);let L=1/(f.x*m.y-m.x*f.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(L),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(L),a[y].add(x),a[A].add(x),a[R].add(x),l[y].add(p),l[A].add(p),l[R].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let y=0,A=_.length;y<A;++y){let R=_[y],L=R.start,F=R.count;for(let X=L,k=L+F;X<k;X+=3)g(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let w=new O,b=new O,M=new O,v=new O;function T(y){M.fromBufferAttribute(s,y),v.copy(M);let A=a[y];w.copy(A),w.sub(M.multiplyScalar(M.dot(A))).normalize(),b.crossVectors(v,A);let L=b.dot(l[y])<0?-1:1;o.setXYZW(y,w.x,w.y,w.z,L)}for(let y=0,A=_.length;y<A;++y){let R=_[y],L=R.start,F=R.count;for(let X=L,k=L+F;X<k;X+=3)T(e.getX(X+0)),T(e.getX(X+1)),T(e.getX(X+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new Et(u,h,d)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qf=new O,Py=new O,Iy=new lt,gi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=qf.subVectors(i,t).cross(Py.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(qf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Iy.getNormalMatrix(e),s=this.coplanarPoint(qf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ly=0,Us=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ly++}),this.uuid=to(),this.name="",this.type="Material",this.blending=hs,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=xd,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ig,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sh,this.stencilZFail=sh,this.stencilZPass=sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new gi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ps=new O,Yf=new O,zc=new O,Vc=new O,ra=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yf.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),Vc.copy(this.origin).sub(Yf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zc),a=Vc.dot(this.direction),l=-Vc.dot(zc),c=Vc.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*l-a,u=o*a-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yf).addScaledVector(zc,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ps.subVectors(e.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=i.x-o.x,_=i.y-o.y,w=i.z-o.z,b=Math.abs(l),M=Math.abs(c),v=Math.abs(h),T,y,A,R,L,F,X,k,G,$,H,te;if(b>=M&&b>=v?(A=l,F=d,G=m,te=g,l>=0?(T=c,y=h,R=u,L=f,X=x,k=p,$=_,H=w):(T=h,y=c,R=f,L=u,X=p,k=x,$=w,H=_)):M>=v?(A=c,F=u,G=x,te=_,c>=0?(T=h,y=l,R=f,L=d,X=p,k=m,$=w,H=g):(T=l,y=h,R=d,L=f,X=m,k=p,$=g,H=w)):(A=h,F=f,G=p,te=w,h>=0?(T=l,y=c,R=d,L=u,X=m,k=x,$=g,H=_):(T=c,y=l,R=u,L=d,X=x,k=m,$=_,H=g)),A===0)return null;let K=T/A,N=y/A,W=1/A,Y=R-K*F,le=L-N*F,Te=X-K*G,q=k-N*G,j=$-K*te,U=H-N*te,V=j*q-U*Te,D=Y*U-le*j,ce=Te*le-q*Y;if(s){if(V<0||D<0||ce<0)return null}else if((V<0||D<0||ce<0)&&(V>0||D>0||ce>0))return null;let he=V+D+ce;if(he===0)return null;let be=W*(V*F+D*G+ce*te);return(he>0?be<0:be>0)?null:this.at(be/he,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.combine=vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hm=new Nt,Hr=new ra,Gc=new Ds,um=new O,Hc=new O,Wc=new O,Xc=new O,Zf=new O,qc=new O,fm=new O,Yc=new O,ht=class extends kt{constructor(e=new yt,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Zf.fromBufferAttribute(d,e),o?qc.addScaledVector(Zf,h):qc.addScaledVector(Zf.sub(t),h))}t.add(qc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(r),Hr.copy(e.ray).recast(e.near),!(Gc.containsPoint(Hr.origin)===!1&&(Hr.intersectSphere(Gc,um)===null||Hr.origin.distanceToSquared(um)>(e.far-e.near)**2))&&(hm.copy(r).invert(),Hr.copy(e.ray).applyMatrix4(hm),!(i.boundingBox!==null&&Hr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,M=w;b<M;b+=3){let v=a.getX(b),T=a.getX(b+1),y=a.getX(b+2);s=Zc(this,g,e,i,c,h,d,v,T,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=a.getX(p),w=a.getX(p+1),b=a.getX(p+2);s=Zc(this,o,e,i,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,M=w;b<M;b+=3){let v=b,T=b+1,y=b+2;s=Zc(this,g,e,i,c,h,d,v,T,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let _=p,w=p+1,b=p+2;s=Zc(this,o,e,i,c,h,d,_,w,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};pl=class extends Qn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Cn,h=Cn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oa=class extends Et{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qo=new Nt,dm=new Nt,$c=[],pm=new rs,Uy=new Nt,el=new ht,tl=new Ds,xi=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Uy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qo),pm.copy(e.boundingBox).applyMatrix4(qo),this.boundingBox.union(pm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qo),tl.copy(e.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(tl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(el.geometry=this.geometry,el.material=this.material,el.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(i),e.ray.intersectsSphere(tl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qo),dm.multiplyMatrices(i,qo),el.matrixWorld=dm,el.raycast(e,$c);for(let o=0,a=$c.length;o<a;o++){let l=$c[o];l.instanceId=r,l.object=this,t.push(l)}$c.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pl(new Float32Array(s*this.count),s,this.count,Zh,Ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wr=new Ds,Ny=new Ee(.5,.5),Kc=new O,aa=class{constructor(e=new gi,t=new gi,i=new gi,s=new gi,r=new gi,o=new gi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],w=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,g-m,M-_).normalize(),s[1].setComponents(c+o,f+h,g+m,M+_).normalize(),s[2].setComponents(c+a,f+d,g+x,M+w).normalize(),s[3].setComponents(c-a,f-d,g-x,M-w).normalize(),i)s[4].setComponents(l,u,p,b).normalize(),s[5].setComponents(c-l,f-u,g-p,M-b).normalize();else if(s[4].setComponents(c-l,f-u,g-p,M-b).normalize(),t===zi)s[5].setComponents(c+l,f+u,g+p,M+b).normalize();else if(t===Qo)s[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);let t=Ny.distanceTo(e.center);return Wr.radius=.7071067811865476+t,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Kc.x=s.normal.x>0?e.max.x:e.min.x,Kc.y=s.normal.y>0?e.max.y:e.min.y,Kc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vh=class extends Us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mm=new Nt,sd=new ra,Jc=new Ds,jc=new O,ml=class extends kt{constructor(e=new yt,t=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,e.ray.intersectsSphere(Jc)===!1)return;mm.copy(s).invert(),sd.copy(e.ray).applyMatrix4(mm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let p=c.getX(m);jc.fromBufferAttribute(d,p),gm(jc,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)jc.fromBufferAttribute(d,m),gm(jc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};gl=class extends Qn{constructor(e=[],t=fr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qr=class extends Qn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lr=class extends Qn{constructor(e,t,i=Hi,s,r,o,a=Cn,l=Cn,c,h=ns,d=1){if(h!==ns&&h!==pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yh=class extends lr{constructor(e,t=Hi,i=fr,s,r,o=Cn,a=Cn,l,c=ns){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xl=class extends Qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xn=class n extends yt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(d,2));function m(x,p,g,_,w,b,M,v,T,y,A){let R=b/T,L=M/y,F=b/2,X=M/2,k=v/2,G=T+1,$=y+1,H=0,te=0,K=new O;for(let N=0;N<$;N++){let W=N*L-X;for(let Y=0;Y<G;Y++){let le=Y*R-F;K[x]=le*_,K[p]=W*w,K[g]=k,c.push(K.x,K.y,K.z),K[x]=0,K[p]=0,K[g]=v>0?1:-1,h.push(K.x,K.y,K.z),d.push(Y/T),d.push(1-N/y),H+=1}}for(let N=0;N<y;N++)for(let W=0;W<T;W++){let Y=u+W+G*N,le=u+W+G*(N+1),Te=u+(W+1)+G*(N+1),q=u+(W+1)+G*N;l.push(Y,le,q),l.push(le,Te,q),te+=6}a.addGroup(f,te,A),f+=te,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},vl=class n extends yt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new O,h=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dn=class n extends yt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],p=i/2,g=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new tt(d,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(f,2));function _(){let b=new O,M=new O,v=0,T=(t-e)/i;for(let y=0;y<=r;y++){let A=[],R=y/r,L=R*(t-e)+e;for(let F=0;F<=s;F++){let X=F/s,k=X*l+a,G=Math.sin(k),$=Math.cos(k);M.x=L*G,M.y=-R*i+p,M.z=L*$,d.push(M.x,M.y,M.z),b.set(G,T,$).normalize(),u.push(b.x,b.y,b.z),f.push(X,1-R),A.push(m++)}x.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let R=x[A][y],L=x[A+1][y],F=x[A+1][y+1],X=x[A][y+1];(e>0||A!==0)&&(h.push(R,L,X),v+=3),(t>0||A!==r-1)&&(h.push(L,F,X),v+=3)}c.addGroup(g,v,0),g+=v}function w(b){let M=m,v=new Ee,T=new O,y=0,A=b===!0?e:t,R=b===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let k=F/s*l+a,G=Math.cos(k),$=Math.sin(k);T.x=A*$,T.y=p*R,T.z=A*G,d.push(T.x,T.y,T.z),u.push(0,R,0),v.x=G*.5+.5,v.y=$*.5*R+.5,f.push(v.x,v.y),m++}for(let F=0;F<s;F++){let X=M+F,k=L+F;b===!0?h.push(k,k+1,X):h.push(k+1,k,X),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yl=class n extends Dn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},la=class n extends yt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new O,b=new O,M=new O;for(let v=0;v<t.length;v+=3)f(t[v+0],w),f(t[v+1],b),f(t[v+2],M),l(w,b,M,_)}function l(_,w,b,M){let v=M+1,T=[];for(let y=0;y<=v;y++){T[y]=[];let A=_.clone().lerp(b,y/v),R=w.clone().lerp(b,y/v),L=v-y;for(let F=0;F<=L;F++)F===0&&y===v?T[y][F]=A:T[y][F]=A.clone().lerp(R,F/L)}for(let y=0;y<v;y++)for(let A=0;A<2*(v-y)-1;A++){let R=Math.floor(A/2);A%2===0?(u(T[y][R+1]),u(T[y+1][R]),u(T[y][R])):(u(T[y][R+1]),u(T[y+1][R+1]),u(T[y+1][R]))}}function c(_){let w=new O;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(_),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let _=new O;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let b=p(_)/2/Math.PI+.5,M=g(_)/Math.PI+.5;o.push(b,1-M)}m(),d()}function d(){for(let _=0;_<o.length;_+=6){let w=o[_+0],b=o[_+2],M=o[_+4],v=Math.max(w,b,M),T=Math.min(w,b,M);v>.9&&T<.1&&(w<.2&&(o[_+0]+=1),b<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,w){let b=_*3;w.x=e[b+0],w.y=e[b+1],w.z=e[b+2]}function m(){let _=new O,w=new O,b=new O,M=new O,v=new Ee,T=new Ee,y=new Ee;for(let A=0,R=0;A<r.length;A+=9,R+=6){_.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),v.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),y.set(o[R+4],o[R+5]),M.copy(_).add(w).add(b).divideScalar(3);let L=p(M);x(v,R+0,_,L),x(T,R+2,w,L),x(y,R+4,b,L)}}function x(_,w,b,M){M<0&&_.x===1&&(o[w]=_.x-1),b.x===0&&b.z===0&&(o[w]=M/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,s=[],r=[],o=[],a=new O,l=new Nt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ca=class extends vi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_h=class extends ca{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};xm=new O,vm=new O,$f=new kd,Kf=new kd,Jf=new kd,bh=class extends vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new O){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(vm.subVectors(s[0],s[1]).add(s[0]),c=vm);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(xm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),$f.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,x,p),Kf.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,x,p),Jf.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&($f.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Kf.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Jf.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set($f.calc(l),Kf.calc(l),Jf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};_l=class extends vi{constructor(e=new Ee,t=new Ee,i=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ol(e,s.x,r.x,o.x,a.x),ol(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mh=class extends vi{constructor(e=new O,t=new O,i=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ol(e,s.x,r.x,o.x,a.x),ol(e,s.y,r.y,o.y,a.y),ol(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends vi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends vi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ml=class extends vi{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(rl(e,s.x,r.x,o.x),rl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends vi{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(rl(e,s.x,r.x,o.x),rl(e,s.y,r.y,o.y),rl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ym(a,l.x,c.x,h.x,d.x),ym(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},rd=Object.freeze({__proto__:null,ArcCurve:_h,CatmullRomCurve3:bh,CubicBezierCurve:_l,CubicBezierCurve3:Mh,EllipseCurve:ca,LineCurve:bl,LineCurve3:Sh,QuadraticBezierCurve:Ml,QuadraticBezierCurve3:wh,SplineCurve:Sl}),Th=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rd[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new rd[s.type]().fromJSON(s))}return this}},wl=class extends Th{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new bl(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ml(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new _l(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Sl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new ca(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vi=class extends wl{constructor(e){super(e),this.uuid=to(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wl().fromJSON(s))}return this}};ld=class{static triangulate(e,t,i=2){return Hy(e,t,i)}},ts=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];bm(e),Mm(i,e);let o=e.length;t.forEach(bm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Mm(i,t[l]);let a=ld.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Zr=class n extends yt{constructor(e=new Vi([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:o_,w,b=!1,M,v,T,y;if(g){w=g.getSpacedPoints(h),b=!0,u=!1;let ae=g.isCatmullRomCurve3?g.closed:!1;M=g.computeFrenetFrames(h,ae),v=new O,T=new O,y=new O}u||(p=0,f=0,m=0,x=0);let A=a.extractPoints(c),R=A.shape,L=A.holes;if(!ts.isClockWise(R)){R=R.reverse();for(let ae=0,oe=L.length;ae<oe;ae++){let se=L[ae];ts.isClockWise(se)&&(L[ae]=se.reverse())}}function X(ae){let se=10000000000000001e-36,ue=ae[0];for(let ye=1;ye<=ae.length;ye++){let me=ye%ae.length,C=ae[me],B=C.x-ue.x,J=C.y-ue.y,I=B*B+J*J,ee=Math.max(Math.abs(C.x),Math.abs(C.y),Math.abs(ue.x),Math.abs(ue.y)),ve=se*ee*ee;if(I<=ve){ae.splice(me,1),ye--;continue}ue=C}}X(R),L.forEach(X);let k=L.length,G=R;for(let ae=0;ae<k;ae++){let oe=L[ae];R=R.concat(oe)}function $(ae,oe,se){return oe||rt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(oe,se)}let H=R.length;function te(ae,oe,se){let ue,ye,me,C=ae.x-oe.x,B=ae.y-oe.y,J=se.x-ae.x,I=se.y-ae.y,ee=C*C+B*B,ve=C*I-B*J;if(Math.abs(ve)>Number.EPSILON){let E=Math.sqrt(ee),S=Math.sqrt(J*J+I*I),z=oe.x-B/E,Z=oe.y+C/E,ie=se.x-I/S,_e=se.y+J/S,Me=((ie-z)*I-(_e-Z)*J)/(C*I-B*J);ue=z+C*Me-ae.x,ye=Z+B*Me-ae.y;let pe=ue*ue+ye*ye;if(pe<=2)return new Ee(ue,ye);me=Math.sqrt(pe/2)}else{let E=!1;C>Number.EPSILON?J>Number.EPSILON&&(E=!0):C<-Number.EPSILON?J<-Number.EPSILON&&(E=!0):Math.sign(B)===Math.sign(I)&&(E=!0),E?(ue=-B,ye=C,me=Math.sqrt(ee)):(ue=C,ye=B,me=Math.sqrt(ee/2))}return new Ee(ue/me,ye/me)}let K=[];for(let ae=0,oe=G.length,se=oe-1,ue=ae+1;ae<oe;ae++,se++,ue++)se===oe&&(se=0),ue===oe&&(ue=0),K[ae]=te(G[ae],G[se],G[ue]);let N=[],W,Y=K.concat();for(let ae=0,oe=k;ae<oe;ae++){let se=L[ae];W=[];for(let ue=0,ye=se.length,me=ye-1,C=ue+1;ue<ye;ue++,me++,C++)me===ye&&(me=0),C===ye&&(C=0),W[ue]=te(se[ue],se[me],se[C]);N.push(W),Y=Y.concat(W)}let le;if(p===0)le=ts.triangulateShape(G,L);else{let ae=[],oe=[];for(let se=0;se<p;se++){let ue=se/p,ye=f*Math.cos(ue*Math.PI/2),me=m*Math.sin(ue*Math.PI/2)+x;for(let C=0,B=G.length;C<B;C++){let J=$(G[C],K[C],me);D(J.x,J.y,-ye),ue===0&&ae.push(J)}for(let C=0,B=k;C<B;C++){let J=L[C];W=N[C];let I=[];for(let ee=0,ve=J.length;ee<ve;ee++){let E=$(J[ee],W[ee],me);D(E.x,E.y,-ye),ue===0&&I.push(E)}ue===0&&oe.push(I)}}le=ts.triangulateShape(ae,oe)}let Te=le.length,q=m+x;for(let ae=0;ae<H;ae++){let oe=u?$(R[ae],Y[ae],q):R[ae];b?(T.copy(M.normals[0]).multiplyScalar(oe.x),v.copy(M.binormals[0]).multiplyScalar(oe.y),y.copy(w[0]).add(T).add(v),D(y.x,y.y,y.z)):D(oe.x,oe.y,0)}for(let ae=1;ae<=h;ae++)for(let oe=0;oe<H;oe++){let se=u?$(R[oe],Y[oe],q):R[oe];b?(T.copy(M.normals[ae]).multiplyScalar(se.x),v.copy(M.binormals[ae]).multiplyScalar(se.y),y.copy(w[ae]).add(T).add(v),D(y.x,y.y,y.z)):D(se.x,se.y,d/h*ae)}for(let ae=p-1;ae>=0;ae--){let oe=ae/p,se=f*Math.cos(oe*Math.PI/2),ue=m*Math.sin(oe*Math.PI/2)+x;for(let ye=0,me=G.length;ye<me;ye++){let C=$(G[ye],K[ye],ue);D(C.x,C.y,d+se)}for(let ye=0,me=L.length;ye<me;ye++){let C=L[ye];W=N[ye];for(let B=0,J=C.length;B<J;B++){let I=$(C[B],W[B],ue);b?D(I.x,I.y+w[h-1].y,w[h-1].x+se):D(I.x,I.y,d+se)}}}j(),U();function j(){let ae=s.length/3;if(u){let oe=0,se=H*oe;for(let ue=0;ue<Te;ue++){let ye=le[ue];ce(ye[2]+se,ye[1]+se,ye[0]+se)}oe=h+p*2,se=H*oe;for(let ue=0;ue<Te;ue++){let ye=le[ue];ce(ye[0]+se,ye[1]+se,ye[2]+se)}}else{for(let oe=0;oe<Te;oe++){let se=le[oe];ce(se[2],se[1],se[0])}for(let oe=0;oe<Te;oe++){let se=le[oe];ce(se[0]+H*h,se[1]+H*h,se[2]+H*h)}}i.addGroup(ae,s.length/3-ae,0)}function U(){let ae=s.length/3,oe=0;V(G,oe),oe+=G.length;for(let se=0,ue=L.length;se<ue;se++){let ye=L[se];V(ye,oe),oe+=ye.length}i.addGroup(ae,s.length/3-ae,1)}function V(ae,oe){let se=ae.length;for(;--se>=0;){let ue=se,ye=se-1;ye<0&&(ye=ae.length-1);for(let me=0,C=h+p*2;me<C;me++){let B=H*me,J=H*(me+1),I=oe+ue+B,ee=oe+ye+B,ve=oe+ye+J,E=oe+ue+J;he(I,ee,ve,E)}}}function D(ae,oe,se){l.push(ae),l.push(oe),l.push(se)}function ce(ae,oe,se){be(ae),be(oe),be(se);let ue=s.length/3,ye=_.generateTopUV(i,s,ue-3,ue-2,ue-1);Se(ye[0]),Se(ye[1]),Se(ye[2])}function he(ae,oe,se,ue){be(ae),be(oe),be(ue),be(oe),be(se),be(ue);let ye=s.length/3,me=_.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);Se(me[0]),Se(me[1]),Se(me[3]),Se(me[1]),Se(me[2]),Se(me[3])}function be(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Se(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return a_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new rd[s.type]().fromJSON(s)),new n(i,e.options)}},o_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-d),new Ee(u,1-m),new Ee(x,1-g)]:[new Ee(a,1-l),new Ee(h,1-d),new Ee(f,1-m),new Ee(p,1-g)]}};yi=class n extends la{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Un=class n extends la{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},en=class n extends yt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*u-o;for(let w=0;w<c;w++){let b=w*d-r;m.push(b,-_,0),x.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let w=_+c*g,b=_+c*(g+1),M=_+1+c*(g+1),v=_+1+c*g;f.push(w,b,v),f.push(b,M,v)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},os=class n extends yt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new O,m=new Ee;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let g=r+p/i*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let p=x*(i+1);for(let g=0;g<i;g++){let _=g+p,w=_,b=_+i+1,M=_+i+2,v=_+1;a.push(w,b,v),a.push(b,M,v)}}this.setIndex(a),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Cl=class n extends yt{constructor(e=new Vi([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,m=u.holes;ts.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];ts.isClockWise(_)===!0&&(m[p]=_.reverse())}let x=ts.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];f=f.concat(_)}for(let p=0,g=f.length;p<g;p++){let _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let p=0,g=x.length;p<g;p++){let _=x[p],w=_[0]+d,b=_[1]+d,M=_[2]+d;i.push(w,b,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return l_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};$r=class n extends yt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new O,u=new O,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let _=[],w=g/i,b=o+w*a,M=e*Math.cos(b),v=Math.sqrt(e*e-M*M),T=0;g===0&&o===0?T=.5/t:g===i&&l===Math.PI&&(T=-.5/t);for(let y=0;y<=t;y++){let A=y/t,R=s+A*r;d.x=-v*Math.cos(R),d.y=M,d.z=v*Math.sin(R),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(A+T,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let w=h[g][_+1],b=h[g][_],M=h[g+1][_],v=h[g+1][_+1];(g!==0||o>0)&&f.push(w,b,v),(g!==i-1||l<Math.PI)&&f.push(b,M,v)}this.setIndex(f),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Rl=class n extends la{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pi=class n extends yt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new O,f=new O,m=new O;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,b=(s+1)*x+p;l.push(g,_,b),l.push(_,w,b)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};_g={clone:no,merge:qn},h_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h_,this.fragmentShader=u_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=c_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ah=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rn=class extends Us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ls,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eh=class extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ch=class extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};cr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rh=class extends cr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nd:r=e,a=2*t-i;break;case id:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nd:o=e,l=2*i-t;break;case id:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,w=(-1-f)*p+(1.5+f)*x+.5*m,b=f*p-f*x;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+_*o[c+M]+w*o[l+M]+b*o[d+M];return r}},Ph=class extends cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},Ih=class extends cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Lh=class extends cr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(s-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let u=a*2,f=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=f*u+m*2,_=d[g],w=d[g+1],b=e*u+m*2,M=h[b],v=h[b+1],T=d_(i,t,_,M,s);r[m]=bg(T,x,w,v,p)}return r}};_i=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),jf(e.settings)&&(i.settings={inTangents:Yo(e.settings.inTangents,Array),outTangents:Yo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Lh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case al:t=this.InterpolantFactoryMethodDiscrete;break;case ph:t=this.InterpolantFactoryMethodLinear;break;case ih:t=this.InterpolantFactoryMethodSmooth;break;case ed:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return al;case this.InterpolantFactoryMethodLinear:return ph;case this.InterpolantFactoryMethodSmooth:return ih;case this.InterpolantFactoryMethodBezier:return ed}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;jf(this.settings)&&(wm(this.settings.inTangents,e),wm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){rt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){rt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ey(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){rt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ih,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,jf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=ph;hr=class extends _i{constructor(e,t,i){super(e,t,i)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=al;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;Dh=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Dh.prototype.ValueTypeName="color";Uh=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Uh.prototype.ValueTypeName="number";Nh=class extends cr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pl=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Nh(this.times,this.values,this.getValueSize(),e)}};Pl.prototype.ValueTypeName="quaternion";Pl.prototype.InterpolantFactoryMethodSmooth=void 0;ur=class extends _i{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=al;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;kh=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};kh.prototype.ValueTypeName="vector";Fh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mg=new Fh,Oh=class{constructor(e){this.manager=e!==void 0?e:Mg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Oh.DEFAULT_MATERIAL_NAME="__DEFAULT";Il=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Kr=class extends Il{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qf=new Nt,Tm=new O,Am=new O,Bh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tm),Am.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Am),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Qo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},th=new O,nh=new pn,Qi=new O,Jr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(th,nh,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,nh,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(th,nh,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(th,nh,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},or=new O,Em=new Ee,Cm=new Ee,Ln=class extends Jr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ta*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Em,Cm),t.subVectors(Cm,Em)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(il*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=class extends Jr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cd=class extends Bh{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new cd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Zo=-90,$o=1,zh=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Zo,$o,e,t);s.layers=this.layers,this.add(s);let r=new Ln(Zo,$o,e,t);r.layers=this.layers,this.add(r);let o=new Ln(Zo,$o,e,t);o.layers=this.layers,this.add(o);let a=new Ln(Zo,$o,e,t);a.layers=this.layers,this.add(a);let l=new Ln(Zo,$o,e,t);l.layers=this.layers,this.add(l);let c=new Ln(Zo,$o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Vh=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Od="\\[\\]\\.:\\/",p_=new RegExp("["+Od+"]","g"),Bd="[^"+Od+"]",m_="[^"+Od.replace("\\.","")+"]",g_=/((?:WC+[\/:])*)/.source.replace("WC",Bd),x_=/(WCOD+)?/.source.replace("WCOD",m_),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bd),y_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bd),__=new RegExp("^"+g_+x_+v_+y_+"$"),b_=["material","materials","bones","map"],hd=class{constructor(e,t,i){let s=i||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p_,"")}static parseTrackName(e){let t=__.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=hd;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];AA=new Float32Array(1),Rm=new Nt,Ll=class{constructor(e,t,i=0,s=1/0){this.ray=new ra(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rm),this}intersectObject(e,t=!0,i=[]){return ud(e,this,i,t),i.sort(Pm),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)ud(e[s],this,i,t);return i.sort(Pm),i}};fd=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function Wg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function R_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function uM(n,e,t,i,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let b=_.backgroundBlurriness>0;w=e.get(w,b)}return w}function m(_){let w=!1,b=f(_);b===null?p(o,a):b&&b.isColor&&(p(b,1),w=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(_,w){let b=f(w);b&&(b.isCubeTexture||b.mapping===Dl)?(c===void 0&&(c=new ht(new Xn(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:no(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,v,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hM.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xg),c.material.toneMapped=bt.getTransfer(b.colorSpace)!==Dt,(h!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ht(new en(2,2),new Ft({name:"BackgroundMaterial",uniforms:no(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=bt.getTransfer(b.colorSpace)!==Dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,w){_.getRGB(Iu,Fd(n)),t.buffers.color.setClear(Iu.r,Iu.g,Iu.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:m,addToRenderList:x,dispose:g}}function fM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,F,X,k,G){let $=!1,H=d(L,k,X,F);r!==H&&(r=H,c(r.object)),$=f(L,k,X,G),$&&m(L,k,X,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,b(L,F,X,k),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function d(L,F,X,k){let G=k.wireframe===!0,$=i[F.id];$===void 0&&($={},i[F.id]=$);let H=L.isInstancedMesh===!0?L.id:0,te=$[H];te===void 0&&(te={},$[H]=te);let K=te[X.id];K===void 0&&(K={},te[X.id]=K);let N=K[G];return N===void 0&&(N=u(l()),K[G]=N),N}function u(L){let F=[],X=[],k=[];for(let G=0;G<t;G++)F[G]=0,X[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:X,attributeDivisors:k,object:L,attributes:{},index:null}}function f(L,F,X,k){let G=r.attributes,$=F.attributes,H=0,te=X.getAttributes();for(let K in te)if(te[K].location>=0){let W=G[K],Y=$[K];if(Y===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;H++}return r.attributesNum!==H||r.index!==k}function m(L,F,X,k){let G={},$=F.attributes,H=0,te=X.getAttributes();for(let K in te)if(te[K].location>=0){let W=$[K];W===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),G[K]=Y,H++}r.attributes=G,r.attributesNum=H,r.index=k}function x(){let L=r.newAttributes;for(let F=0,X=L.length;F<X;F++)L[F]=0}function p(L){g(L,0)}function g(L,F){let X=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;X[L]=1,k[L]===0&&(n.enableVertexAttribArray(L),k[L]=1),G[L]!==F&&(n.vertexAttribDivisor(L,F),G[L]=F)}function _(){let L=r.newAttributes,F=r.enabledAttributes;for(let X=0,k=F.length;X<k;X++)F[X]!==L[X]&&(n.disableVertexAttribArray(X),F[X]=0)}function w(L,F,X,k,G,$,H){H===!0?n.vertexAttribIPointer(L,F,X,G,$):n.vertexAttribPointer(L,F,X,k,G,$)}function b(L,F,X,k){x();let G=k.attributes,$=X.getAttributes(),H=F.defaultAttributeValues;for(let te in $){let K=$[te];if(K.location>=0){let N=G[te];if(N===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(N=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(N=L.instanceColor)),N!==void 0){let W=N.normalized,Y=N.itemSize,le=e.get(N);if(le===void 0)continue;let Te=le.buffer,q=le.type,j=le.bytesPerElement,U=q===n.INT||q===n.UNSIGNED_INT||N.gpuType===Xh;if(N.isInterleavedBufferAttribute){let V=N.data,D=V.stride,ce=N.offset;if(V.isInstancedInterleavedBuffer){for(let he=0;he<K.locationSize;he++)g(K.location+he,V.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let he=0;he<K.locationSize;he++)p(K.location+he);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let he=0;he<K.locationSize;he++)w(K.location+he,Y/K.locationSize,q,W,D*j,(ce+Y/K.locationSize*he)*j,U)}else{if(N.isInstancedBufferAttribute){for(let V=0;V<K.locationSize;V++)g(K.location+V,N.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let V=0;V<K.locationSize;V++)p(K.location+V);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let V=0;V<K.locationSize;V++)w(K.location+V,Y/K.locationSize,q,W,Y*j,Y/K.locationSize*V*j,U)}}else if(H!==void 0){let W=H[te];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(K.location,W);break;case 3:n.vertexAttrib3fv(K.location,W);break;case 4:n.vertexAttrib4fv(K.location,W);break;default:n.vertexAttrib1fv(K.location,W)}}}}_()}function M(){A();for(let L in i){let F=i[L];for(let X in F){let k=F[X];for(let G in k){let $=k[G];for(let H in $)h($[H].object),delete $[H];delete k[G]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let X in F){let k=F[X];for(let G in k){let $=k[G];for(let H in $)h($[H].object),delete $[H];delete k[G]}}delete i[L.id]}function T(L){for(let F in i){let X=i[F];for(let k in X){let G=X[k];if(G[L.id]===void 0)continue;let $=G[L.id];for(let H in $)h($[H].object),delete $[H];delete G[L.id]}}}function y(L){for(let F in i){let X=i[F],k=L.isInstancedMesh===!0?L.id:0,G=X[k];if(G!==void 0){for(let $ in G){let H=G[$];for(let te in H)h(H[te].object),delete H[te];delete G[$]}delete X[k],Object.keys(X).length===0&&delete i[F]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function dM(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Li&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let y=T===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==oi&&T!==Ii&&!y&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(it("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:b,maxSamples:M,samples:v}}function mM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new gi,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:i,w=_*4,b=g.clippingState||null;l.value=b,b=h(m,u,w,f);for(let M=0;M!==w;++M)b[M]=t[M];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=f;w!==x;++w,b+=4)o.copy(d[w]).applyMatrix4(_,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function _M(n){let e=[],t=[],i=n,s=n-ma+1+gM;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,m=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let g=0;g<d;g++){let _=g%3*2/3-1,w=g>2?0:-1,b=[_,w,0,_+2/3,w,0,_+2/3,w+1,0,_,w,0,_+2/3,w+1,0,_,w+1,0];m.set(b,f*u*g);for(let M=0;M<u;M++){let v=h[M*2]*2-1,T=h[M*2+1]*2-1;g===0?io.set(1,T,v):g===1?io.set(-v,1,-T):g===2?io.set(-v,T,1):g===3?io.set(-1,T,-v):g===4?io.set(-v,-1,T):io.set(v,T,-1),io.toArray(x,(g*u+M)*f)}}let p=new yt;p.setAttribute("position",new Et(m,f)),p.setAttribute("outputDirection",new Et(x,f)),t.push(new ht(p,null)),i>ma&&i--}return{lodMeshes:t,sizeLods:e}}function wg(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function pa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function bM(n,e,t){return new Ft({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Nu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function MM(n,e,t){return new Ft({name:"SphericalGaussianBlur",defines:{SAMPLES:xM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Nu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Tg(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Ag(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cs,depthTest:!1,depthWrite:!1})}function Nu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function SM(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Gh||f===Hh)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Uu(m.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,m=f===Gh||f===Hh,x=f===fr||f===eo;if(m||x){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Du(n)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let _=u.image;return m&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Du(n)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Gh?u.mapping=fr:f===Hh&&(u.mapping=eo),u}function l(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function wM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xr("WebGLRenderer: "+i+" extension not supported."),s}}}function TM(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(f!==null){let _=f.array;x=f.version;for(let w=0,b=_.length;w<b;w+=3){let M=_[w+0],v=_[w+1],T=_[w+2];u.push(M,v,v,T,T,M)}}else{let _=m.array;x=m.version;for(let w=0,b=_.length/3-1;w<b;w+=3){let M=w+0,v=w+1,T=w+2;u.push(M,v,v,T,T,M)}}let p=new(m.count>=65535?dl:fl)(u,1);p.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function AM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function EM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function CM(n,e,t){let i=new WeakMap,s=new Kt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let A=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let v=new Float32Array(b*M*4*d),T=new ul(v,b,M,d);T.type=Ii,T.needsUpdate=!0;let y=w*4;for(let R=0;R<d;R++){let L=p[R],F=g[R],X=_[R],k=b*M*4*R;for(let G=0;G<L.count;G++){let $=G*y;f===!0&&(s.fromBufferAttribute(L,G),v[k+$+0]=s.x,v[k+$+1]=s.y,v[k+$+2]=s.z,v[k+$+3]=0),m===!0&&(s.fromBufferAttribute(F,G),v[k+$+4]=s.x,v[k+$+5]=s.y,v[k+$+6]=s.z,v[k+$+7]=0),x===!0&&(s.fromBufferAttribute(X,G),v[k+$+8]=s.x,v[k+$+9]=s.y,v[k+$+10]=s.z,v[k+$+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new Ee(b,M)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function RM(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function IM(n,e,t,i,s,r){let o=new Wn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new yt;c.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new tt([0,2,0,0,2,0],2));let h=new Ah({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ht(c,h),u=new as(-1,1,1,-1,0,1),f=null,m=null,x=!1,p,g=null,_=[],w=!1;this.setSize=function(b,M){o.setSize(b,M),a!==null&&a.setSize(b,M),l!==null&&l.setSize(b,M);for(let v=0;v<_.length;v++){let T=_[v];T.setSize&&T.setSize(b,M)}},this.setEffects=function(b){_=b,w=_.length>0&&_[0].isRenderPass===!0;let M=o.width,v=o.height;_.length>0&&a===null&&(a=new Wn(M,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(M,v,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<_.length;T++){let y=_[T];y.setSize&&y.setSize(M,v)}},this.begin=function(b,M){if(x||b.toneMapping===Gi&&_.length===0)return!1;if(g=M,M!==null){let v=M.width,T=M.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return w===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Gi,!0},this.hasRenderPass=function(){return w},this.end=function(b,M){b.toneMapping=p,x=!0;let v=o,T=a;for(let y=0;y<_.length;y++){let A=_[y];A.enabled!==!1&&(A.render(b,T,v,M),A.needsSwap!==!1&&(v=T,T=T===a?l:a))}if(f!==b.outputColorSpace||m!==b.toneMapping){f=b.outputColorSpace,m=b.toneMapping,h.defines={},bt.getTransfer(f)===Dt&&(h.defines.SRGB_TRANSFER="");let y=PM[m];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(g),b.render(d,u),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}function xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Eg[s];if(r===void 0&&(r=new Float32Array(s),Eg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ku(n,e){let t=Cg[e];t===void 0&&(t=new Int32Array(e),Cg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function LM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function DM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function kM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;Ig.set(i),n.uniformMatrix2fv(this.addr,!1,Ig),Mn(t,i)}}function FM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;Pg.set(i),n.uniformMatrix3fv(this.addr,!1,Pg),Mn(t,i)}}function OM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;Rg.set(i),n.uniformMatrix4fv(this.addr,!1,Rg),Mn(t,i)}}function BM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function VM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function GM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function HM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function qM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function YM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zd.compareFunction=t.isReversedDepthBuffer()?Pu:Ru,r=Zd):r=qg,t.setTexture2D(e||r,s)}function ZM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zg,s)}function $M(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||$g,s)}function KM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Yg,s)}function JM(n){switch(n){case 5126:return LM;case 35664:return DM;case 35665:return UM;case 35666:return NM;case 35674:return kM;case 35675:return FM;case 35676:return OM;case 5124:case 35670:return BM;case 35667:case 35671:return zM;case 35668:case 35672:return VM;case 35669:case 35673:return GM;case 5125:return HM;case 36294:return WM;case 36295:return XM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return KM}}function jM(n,e){n.uniform1fv(this.addr,e)}function QM(n,e){let t=xa(e,this.size,2);n.uniform2fv(this.addr,t)}function eS(n,e){let t=xa(e,this.size,3);n.uniform3fv(this.addr,t)}function tS(n,e){let t=xa(e,this.size,4);n.uniform4fv(this.addr,t)}function nS(n,e){let t=xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iS(n,e){let t=xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sS(n,e){let t=xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rS(n,e){n.uniform1iv(this.addr,e)}function oS(n,e){n.uniform2iv(this.addr,e)}function aS(n,e){n.uniform3iv(this.addr,e)}function lS(n,e){n.uniform4iv(this.addr,e)}function cS(n,e){n.uniform1uiv(this.addr,e)}function hS(n,e){n.uniform2uiv(this.addr,e)}function uS(n,e){n.uniform3uiv(this.addr,e)}function fS(n,e){n.uniform4uiv(this.addr,e)}function dS(n,e,t){let i=this.cache,s=e.length,r=ku(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Zd:o=qg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function pS(n,e,t){let i=this.cache,s=e.length,r=ku(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Zg,r[o])}function mS(n,e,t){let i=this.cache,s=e.length,r=ku(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$g,r[o])}function gS(n,e,t){let i=this.cache,s=e.length,r=ku(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),Mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Yg,r[o])}function xS(n){switch(n){case 5126:return jM;case 35664:return QM;case 35665:return eS;case 35666:return tS;case 35674:return nS;case 35675:return iS;case 35676:return sS;case 5124:case 35670:return rS;case 35667:case 35671:return oS;case 35668:case 35672:return aS;case 35669:case 35673:return lS;case 5125:return cS;case 36294:return hS;case 36295:return uS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return dS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}function Lg(n,e){n.seq.push(e),n.map[e.id]=e}function vS(n,e,t){let i=n.name,s=i.length;for(qd.lastIndex=0;;){let r=qd.exec(i),o=qd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lg(t,c===void 0?new $d(a,n,e):new Kd(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Jd(a),Lg(t,d)),t=d}}}function Dg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function bS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function MS(n){bt._getMatrix(Ug,bt.workingColorSpace,n);let e=`mat3( ${Ug.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(n)){case cl:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ng(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bS(n.getShaderSource(e),a)}else return r}function SS(n,e){let t=MS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function TS(n,e){let t=wS[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function AS(){bt.getLuminanceCoefficients(Lu);let n=Lu.x.toFixed(4),e=Lu.y.toFixed(4),t=Lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ES(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hl).join(`
`)}function CS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function RS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Hl(n){return n!==""}function kg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function jd(n){return n.replace(PS,LS)}function LS(n,e){let t=pt[e];if(t===void 0){let i=IS.get(e);if(i!==void 0)t=pt[i],it('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return jd(t)}function Og(n){return n.replace(DS,US)}function US(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function kS(n){return NS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function OS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":FS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function zS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":BS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function GS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":VS[n.combine]||"ENVMAP_BLENDING_NONE"}function HS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function WS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=kS(t),c=OS(t),h=zS(t),d=GS(t),u=HS(t),f=ES(t),m=CS(r),x=s.createProgram(),p,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hl).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hl).join(`
`),g.length>0&&(g+=`
`)):(p=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hl).join(`
`),g=[Bg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?pt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?TS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,SS("linearToOutputTexel",t.outputColorSpace),AS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hl).join(`
`)),o=jd(o),o=kg(o,t),o=Fg(o,t),a=jd(a),a=kg(a,t),a=Fg(a,t),o=Og(o),a=Og(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=_+p+o,b=_+g+a,M=Dg(s,s.VERTEX_SHADER,w),v=Dg(s,s.FRAGMENT_SHADER,b);s.attachShader(x,M),s.attachShader(x,v),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(v)||"",G=F.trim(),$=X.trim(),H=k.trim(),te=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,v);else{let N=Ng(s,M,"vertex"),W=Ng(s,v,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+N+`
`+W)}else G!==""?it("WebGLProgram: Program Info Log:",G):($===""||H==="")&&(K=!1);K&&(L.diagnostics={runnable:te,programLog:G,vertexShader:{log:$,prefix:p},fragmentShader:{log:H,prefix:g}})}s.deleteShader(M),s.deleteShader(v),y=new ga(s,x),A=RS(s,x)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,yS)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_S++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=v,this}function qS(n){return n===mr||n===Bl||n===zl}function YS(n,e,t,i,s,r){let o=new ia,a=new Qd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,A,R,L,F,X){let k=L.fog,G=F.geometry,$=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,te=e.get(y.envMap||$,H),K=te&&te.mapping===Dl?te.image.height:null,N=f[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&it("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let W=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Y=W!==void 0?W.length:0,le=0;G.morphAttributes.position!==void 0&&(le=1),G.morphAttributes.normal!==void 0&&(le=2),G.morphAttributes.color!==void 0&&(le=3);let Te,q,j,U;if(N){let qt=fs[N];Te=qt.vertexShader,q=qt.fragmentShader}else{Te=y.vertexShader,q=y.fragmentShader;let qt=a.getVertexShaderStage(y),It=a.getFragmentShaderStage(y);a.update(y,qt,It),j=qt.id,U=It.id}let V=n.getRenderTarget(),D=n.state.buffers.depth.getReversed(),ce=F.isInstancedMesh===!0,he=F.isBatchedMesh===!0,be=!!y.map,Se=!!y.matcap,ae=!!te,oe=!!y.aoMap,se=!!y.lightMap,ue=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,me=!!y.displacementMap,C=!!y.emissiveMap,B=!!y.metalnessMap,J=!!y.roughnessMap,I=y.anisotropy>0,ee=y.clearcoat>0,ve=y.dispersion>0,E=y.retroreflectivity>0,S=y.iridescence>0,z=y.sheen>0,Z=y.transmission>0,ie=I&&!!y.anisotropyMap,_e=ee&&!!y.clearcoatMap,Me=ee&&!!y.clearcoatNormalMap,pe=ee&&!!y.clearcoatRoughnessMap,xe=S&&!!y.iridescenceMap,Re=S&&!!y.iridescenceThicknessMap,Xe=z&&!!y.sheenColorMap,Le=z&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,Ke=!!y.specularColorMap,nt=!!y.specularIntensityMap,ut=Z&&!!y.transmissionMap,ne=Z&&!!y.thicknessMap,Ue=!!y.gradientMap,we=!!y.alphaMap,Ne=y.alphaTest>0,Ve=!!y.alphaHash,Ae=!!y.extensions,Qe=Gi;y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let $e={shaderID:N,shaderType:y.type,shaderName:y.name,vertexShader:Te,fragmentShader:q,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:U,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:he,batchingColor:he&&F._colorsTexture!==null,instancing:ce,instancingColor:ce&&F.instanceColor!==null,instancingMorph:ce&&F.morphTexture!==null,outputColorSpace:V===null?n.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:be,matcap:Se,envMap:ae,envMapMode:ae&&te.mapping,envMapCubeUVHeight:K,aoMap:oe,lightMap:se,bumpMap:ue,normalMap:ye,displacementMap:me,emissiveMap:C,normalMapObjectSpace:ye&&y.normalMapType===ng,normalMapTangentSpace:ye&&y.normalMapType===Cu,packedNormalMap:ye&&y.normalMapType===Cu&&qS(y.normalMap.format),metalnessMap:B,roughnessMap:J,anisotropy:I,anisotropyMap:ie,clearcoat:ee,clearcoatMap:_e,clearcoatNormalMap:Me,clearcoatRoughnessMap:pe,dispersion:ve,retroreflection:E,iridescence:S,iridescenceMap:xe,iridescenceThicknessMap:Re,sheen:z,sheenColorMap:Xe,sheenRoughnessMap:Le,specularMap:Ie,specularColorMap:Ke,specularIntensityMap:nt,transmission:Z,transmissionMap:ut,thicknessMap:ne,gradientMap:Ue,opaque:y.transparent===!1&&y.blending===hs&&y.alphaToCoverage===!1,alphaMap:we,alphaTest:Ne,alphaHash:Ve,combine:y.combine,mapUv:be&&m(y.map.channel),aoMapUv:oe&&m(y.aoMap.channel),lightMapUv:se&&m(y.lightMap.channel),bumpMapUv:ue&&m(y.bumpMap.channel),normalMapUv:ye&&m(y.normalMap.channel),displacementMapUv:me&&m(y.displacementMap.channel),emissiveMapUv:C&&m(y.emissiveMap.channel),metalnessMapUv:B&&m(y.metalnessMap.channel),roughnessMapUv:J&&m(y.roughnessMap.channel),anisotropyMapUv:ie&&m(y.anisotropyMap.channel),clearcoatMapUv:_e&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Le&&m(y.sheenRoughnessMap.channel),specularMapUv:Ie&&m(y.specularMap.channel),specularColorMapUv:Ke&&m(y.specularColorMap.channel),specularIntensityMapUv:nt&&m(y.specularIntensityMap.channel),transmissionMapUv:ut&&m(y.transmissionMap.channel),thicknessMapUv:ne&&m(y.thicknessMap.channel),alphaMapUv:we&&m(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ye||I),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(be||we),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:D,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:le,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:X.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:be&&y.map.isVideoTexture===!0&&bt.getTransfer(y.map.colorSpace)===Dt,decodeVideoTextureEmissive:C&&y.emissiveMap.isVideoTexture===!0&&bt.getTransfer(y.emissiveMap.colorSpace)===Dt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tt,flipSided:y.side===ei,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ae&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&y.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)A.push(R),A.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(g(A,y),_(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function _(y,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function w(y){let A=f[y.type],R;if(A){let L=fs[A];R=_g.clone(L.uniforms)}else R=y.uniforms;return R}function b(y,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new WS(n,A,y,s),c.push(R),h.set(A,R)),R}function M(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function v(y){a.remove(y)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:w,acquireProgram:b,releaseProgram:M,releaseShaderCache:v,programs:c,dispose:T}}function ZS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $S(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Vg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,x,p,g){let _=n[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},n[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=m,_.materialVariant=o(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=g),e++,_}function l(u,f,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let w=a(u,f,m,x,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(u,f,m,x,p,g){let _=a(u,f,m,x,p,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,f){t.length>1&&t.sort(u||$S),i.length>1&&i.sort(f||zg),s.length>1&&s.sort(f||zg)}function d(){for(let u=e,f=n.length;u<f;u++){let m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function KS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Vg,n.set(i,[o])):s>=r.length?(o=new Vg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function JS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Fe};break;case"SpotLight":t={position:new O,direction:new O,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function jS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function e3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function t3(n){let e=new JS,t=jS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let s=new O,r=new Nt,o=new Nt;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,_=0,w=0,b=0,M=0,v=0,T=0,y=0,A=0,R=0;c.sort(e3);for(let F=0,X=c.length;F<X;F++){let k=c[F],G=k.color,$=k.intensity,H=k.distance,te=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===mr?te=k.shadow.map.texture:te=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=G.r*$,d+=G.g*$,u+=G.b*$;else if(k.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(k.sh.coefficients[K],$);R++}else if(k.isSunLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,W=t.get(k);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),i.sunShadow[m]=W,i.sunShadowMap[m]=te;let Y=N.getViewportCount();for(let le=0;le<Y;le++)i.sunShadowMatrix[x+le]=N.getMatrix(le),i.sunShadowCascade[x+le]=N._cascadeData[le];x+=Y,m++}i.sun[f]=K,f++}else if(k.isDirectionalLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let N=k.shadow,W=t.get(k);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,i.directionalShadow[p]=W,i.directionalShadowMap[p]=te,i.directionalShadowMatrix[p]=k.shadow.matrix,M++}i.directional[p]=K,p++}else if(k.isSpotLight){let K=e.get(k);K.position.setFromMatrixPosition(k.matrixWorld),K.color.copy(G).multiplyScalar($),K.distance=H,K.coneCos=Math.cos(k.angle),K.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),K.decay=k.decay,i.spot[_]=K;let N=k.shadow;if(k.map&&(i.spotLightMap[y]=k.map,y++,N.updateMatrices(k),k.castShadow&&A++),i.spotLightMatrix[_]=N.matrix,k.castShadow){let W=t.get(k);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=te,T++}_++}else if(k.isRectAreaLight){let K=e.get(k);K.color.copy(G).multiplyScalar($),K.halfWidth.set(k.width*.5,0,0),K.halfHeight.set(0,k.height*.5,0),i.rectArea[w]=K,w++}else if(k.isPointLight){let K=e.get(k);if(K.color.copy(k.color).multiplyScalar(k.intensity),K.distance=k.distance,K.decay=k.decay,k.castShadow){let N=k.shadow,W=t.get(k);W.shadowIntensity=N.intensity,W.shadowBias=N.bias,W.shadowNormalBias=N.normalBias,W.shadowRadius=N.radius,W.shadowMapSize=N.mapSize,W.shadowCameraNear=N.camera.near,W.shadowCameraFar=N.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=te,i.pointShadowMatrix[g]=k.shadow.matrix,v++}i.point[g]=K,g++}else if(k.isHemisphereLight){let K=e.get(k);K.skyColor.copy(k.color).multiplyScalar($),K.groundColor.copy(k.groundColor).multiplyScalar($),i.hemi[b]=K,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let L=i.hash;(L.sunLength!==f||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==w||L.hemiLength!==b||L.numSunShadows!==m||L.numDirectionalShadows!==M||L.numPointShadows!==v||L.numSpotShadows!==T||L.numSpotMaps!==y||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=T,i.spotShadowMap.length=T,i.spotLightMatrix.length=T+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.sunLength=f,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=w,L.hemiLength=b,L.numSunShadows=m,L.numDirectionalShadows=M,L.numPointShadows=v,L.numSpotShadows=T,L.numSpotMaps=y,L.numLightProbes=R,i.version=QS++)}function l(c,h){let d=0,u=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let b=c[_];if(b.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let M=i.hemi[p];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function Gg(n){let e=new t3(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function n3(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Gg(n),e.set(s,[a])):r>=o.length?(a=new Gg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function a3(n,e,t){let i=new aa,s=new Ee,r=new Ee,o=new Kt,a=new Eh,l=new Ch,c={},h=t.maxTextureSize,d={[ls]:ei,[ei]:ls,[Tt]:Tt},u=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:i3,fragmentShader:s3}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let g=this.type;this.render=function(v,T,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===Dm&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let A=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(cs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let X=g!==this.type;X&&T.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(G=>G.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,G=v.length;k<G;k++){let $=v[k],H=$.shadow;if(H===void 0){it("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let te=H.getFrameExtents();s.multiply(te),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,H.mapSize.y=r.y));let K=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||X===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ua){if($.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Wn(s.x,s.y,{format:mr,type:Wi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new lr(s.x,s.y,Ii),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=ns,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn}else $.isPointLight?(H.map=new Uu(s.x),H.map.depthTexture=new yh(s.x,Hi)):(H.map=new Wn(s.x,s.y),H.map.depthTexture=new lr(s.x,s.y,Hi)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=ns,this.type===jr?(H.map.depthTexture.compareFunction=K?Pu:Ru,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Cn,H.map.depthTexture.magFilter=Cn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let N=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,y);for(let W=0;W<N;W++){let Y=H.getCamera(W);if($.isPointLight){let le=H.camera,Te=H.matrix,q=$.distance||le.far;q!==le.far&&(le.far=q,le.updateProjectionMatrix()),Gl.setFromMatrixPosition($.matrixWorld),le.position.copy(Gl),Yd.copy(le.position),Yd.add(r3[W]),le.up.copy(o3[W]),le.lookAt(Yd),le.updateMatrixWorld(),Te.makeTranslation(-Gl.x,-Gl.y,-Gl.z),Hg.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hg,le.coordinateSystem,le.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,W),n.clear();else{W===0&&(n.setRenderTarget(H.map),n.clear());let le=H.getViewport(W);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),F.viewport(o)}i=H.getFrustum(W),b(T,y,Y,$,this.type)}H.isPointLightShadow!==!0&&this.type===ua&&_(H,y),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(A,R,L)};function _(v,T){let y=e.update(x);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Wn(s.x,s.y,{format:mr,type:Wi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(T,null,y,u,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(T,null,y,f,x,null)}function w(v,T,y,A){let R=null,L=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)R=L;else if(R=y.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let F=R.uuid,X=T.uuid,k=c[F];k===void 0&&(k={},c[F]=k);let G=k[X];G===void 0&&(G=R.clone(),k[X]=G,T.addEventListener("dispose",M)),R=G}if(R.visible=T.visible,R.wireframe=T.wireframe,A===ua?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:d[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=y}return R}function b(v,T,y,A,R){if(v.visible===!1)return;if(v.layers.test(T.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&R===ua)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let X=e.update(v),k=v.material;if(Array.isArray(k)){let G=X.groups;for(let $=0,H=G.length;$<H;$++){let te=G[$],K=k[te.materialIndex];if(K&&K.visible){let N=w(v,K,A,R);v.onBeforeShadow(n,v,T,y,X,N,te),n.renderBufferDirect(y,null,X,N,v,te),v.onAfterShadow(n,v,T,y,X,N,te)}}}else if(k.visible){let G=w(v,k,A,R);v.onBeforeShadow(n,v,T,y,X,G,null),n.renderBufferDirect(y,null,X,G,v,null),v.onAfterShadow(n,v,T,y,X,G,null)}}let F=v.children;for(let X=0,k=F.length;X<k;X++)b(F[X],T,y,A,R)}function M(v){v.target.removeEventListener("dispose",M);for(let y in c){let A=c[y],R=v.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function l3(n,e){function t(){let ne=!1,Ue=new Kt,we=null,Ne=new Kt(0,0,0,0);return{setMask:function(Ve){we!==Ve&&!ne&&(n.colorMask(Ve,Ve,Ve,Ve),we=Ve)},setLocked:function(Ve){ne=Ve},setClear:function(Ve,Ae,Qe,$e,qt){qt===!0&&(Ve*=$e,Ae*=$e,Qe*=$e),Ue.set(Ve,Ae,Qe,$e),Ne.equals(Ue)===!1&&(n.clearColor(Ve,Ae,Qe,$e),Ne.copy(Ue))},reset:function(){ne=!1,we=null,Ne.set(-1,0,0,0)}}}function i(){let ne=!1,Ue=!1,we=null,Ne=null,Ve=null;return{setReversed:function(Ae){if(Ue!==Ae){let Qe=e.get("EXT_clip_control");Ae?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Ue=Ae;let $e=Ve;Ve=null,this.setClear($e)}},getReversed:function(){return Ue},setTest:function(Ae){Ae?V(n.DEPTH_TEST):D(n.DEPTH_TEST)},setMask:function(Ae){we!==Ae&&!ne&&(n.depthMask(Ae),we=Ae)},setFunc:function(Ae){if(Ue&&(Ae=pg[Ae]),Ne!==Ae){switch(Ae){case rh:n.depthFunc(n.NEVER);break;case oh:n.depthFunc(n.ALWAYS);break;case ah:n.depthFunc(n.LESS);break;case jo:n.depthFunc(n.LEQUAL);break;case lh:n.depthFunc(n.EQUAL);break;case ch:n.depthFunc(n.GEQUAL);break;case hh:n.depthFunc(n.GREATER);break;case uh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Ae}},setLocked:function(Ae){ne=Ae},setClear:function(Ae){Ve!==Ae&&(Ve=Ae,Ue&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){ne=!1,we=null,Ne=null,Ve=null,Ue=!1}}}function s(){let ne=!1,Ue=null,we=null,Ne=null,Ve=null,Ae=null,Qe=null,$e=null,qt=null;return{setTest:function(It){ne||(It?V(n.STENCIL_TEST):D(n.STENCIL_TEST))},setMask:function(It){Ue!==It&&!ne&&(n.stencilMask(It),Ue=It)},setFunc:function(It,ki,Ki){(we!==It||Ne!==ki||Ve!==Ki)&&(n.stencilFunc(It,ki,Ki),we=It,Ne=ki,Ve=Ki)},setOp:function(It,ki,Ki){(Ae!==It||Qe!==ki||$e!==Ki)&&(n.stencilOp(It,ki,Ki),Ae=It,Qe=ki,$e=Ki)},setLocked:function(It){ne=It},setClear:function(It){qt!==It&&(n.clearStencil(It),qt=It)},reset:function(){ne=!1,Ue=null,we=null,Ne=null,Ve=null,Ae=null,Qe=null,$e=null,qt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,w=null,b=null,M=null,v=null,T=null,y=new Fe(0,0,0),A=0,R=!1,L=null,F=null,X=null,k=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=te>=1):K.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=te>=2);let N=null,W={},Y=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),Te=new Kt().fromArray(Y),q=new Kt().fromArray(le);function j(ne,Ue,we,Ne){let Ve=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(ne,Ae),n.texParameteri(ne,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ne,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<we;Qe++)ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?n.texImage3D(Ue,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(Ue+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return Ae}let U={};U[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),U[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),U[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(n.DEPTH_TEST),o.setFunc(jo),ue(!1),ye(dd),V(n.CULL_FACE),oe(cs);function V(ne){h[ne]!==!0&&(n.enable(ne),h[ne]=!0)}function D(ne){h[ne]!==!1&&(n.disable(ne),h[ne]=!1)}function ce(ne,Ue){return u[ne]!==Ue?(n.bindFramebuffer(ne,Ue),u[ne]=Ue,ne===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ue),ne===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ue),!0):!1}function he(ne,Ue){let we=m,Ne=!1;if(ne){we=f.get(Ue),we===void 0&&(we=[],f.set(Ue,we));let Ve=ne.textures;if(we.length!==Ve.length||we[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,Qe=Ve.length;Ae<Qe;Ae++)we[Ae]=n.COLOR_ATTACHMENT0+Ae;we.length=Ve.length,Ne=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(we)}function be(ne){return x!==ne?(n.useProgram(ne),x=ne,!0):!1}let Se={[Qr]:n.FUNC_ADD,[Nm]:n.FUNC_SUBTRACT,[km]:n.FUNC_REVERSE_SUBTRACT};Se[Fm]=n.MIN,Se[Om]=n.MAX;let ae={[Bm]:n.ZERO,[zm]:n.ONE,[Vm]:n.SRC_COLOR,[gd]:n.SRC_ALPHA,[Ym]:n.SRC_ALPHA_SATURATE,[Xm]:n.DST_COLOR,[Hm]:n.DST_ALPHA,[Gm]:n.ONE_MINUS_SRC_COLOR,[xd]:n.ONE_MINUS_SRC_ALPHA,[qm]:n.ONE_MINUS_DST_COLOR,[Wm]:n.ONE_MINUS_DST_ALPHA,[Zm]:n.CONSTANT_COLOR,[$m]:n.ONE_MINUS_CONSTANT_COLOR,[Km]:n.CONSTANT_ALPHA,[Jm]:n.ONE_MINUS_CONSTANT_ALPHA};function oe(ne,Ue,we,Ne,Ve,Ae,Qe,$e,qt,It){if(ne===cs){p===!0&&(D(n.BLEND),p=!1);return}if(p===!1&&(V(n.BLEND),p=!0),ne!==Um){if(ne!==g||It!==R){if((_!==Qr||M!==Qr)&&(n.blendEquation(n.FUNC_ADD),_=Qr,M=Qr),It)switch(ne){case hs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case md:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",ne);break}else switch(ne){case hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pd:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",ne);break}w=null,b=null,v=null,T=null,y.set(0,0,0),A=0,g=ne,R=It}return}Ve=Ve||Ue,Ae=Ae||we,Qe=Qe||Ne,(Ue!==_||Ve!==M)&&(n.blendEquationSeparate(Se[Ue],Se[Ve]),_=Ue,M=Ve),(we!==w||Ne!==b||Ae!==v||Qe!==T)&&(n.blendFuncSeparate(ae[we],ae[Ne],ae[Ae],ae[Qe]),w=we,b=Ne,v=Ae,T=Qe),($e.equals(y)===!1||qt!==A)&&(n.blendColor($e.r,$e.g,$e.b,qt),y.copy($e),A=qt),g=ne,R=!1}function se(ne,Ue){ne.side===Tt?D(n.CULL_FACE):V(n.CULL_FACE);let we=ne.side===ei;Ue&&(we=!we),ue(we),ne.blending===hs&&ne.transparent===!1?oe(cs):oe(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),o.setFunc(ne.depthFunc),o.setTest(ne.depthTest),o.setMask(ne.depthWrite),r.setMask(ne.colorWrite);let Ne=ne.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(ne.stencilWriteMask),a.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),a.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),C(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):D(n.SAMPLE_ALPHA_TO_COVERAGE)}function ue(ne){L!==ne&&(ne?n.frontFace(n.CW):n.frontFace(n.CCW),L=ne)}function ye(ne){ne!==Im?(V(n.CULL_FACE),ne!==F&&(ne===dd?n.cullFace(n.BACK):ne===Lm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):D(n.CULL_FACE),F=ne}function me(ne){ne!==X&&(H&&n.lineWidth(ne),X=ne)}function C(ne,Ue,we){ne?(V(n.POLYGON_OFFSET_FILL),(k!==Ue||G!==we)&&(k=Ue,G=we,o.getReversed()&&(Ue=-Ue),n.polygonOffset(Ue,we))):D(n.POLYGON_OFFSET_FILL)}function B(ne){ne?V(n.SCISSOR_TEST):D(n.SCISSOR_TEST)}function J(ne){ne===void 0&&(ne=n.TEXTURE0+$-1),N!==ne&&(n.activeTexture(ne),N=ne)}function I(ne,Ue,we){we===void 0&&(N===null?we=n.TEXTURE0+$-1:we=N);let Ne=W[we];Ne===void 0&&(Ne={type:void 0,texture:void 0},W[we]=Ne),(Ne.type!==ne||Ne.texture!==Ue)&&(N!==we&&(n.activeTexture(we),N=we),n.bindTexture(ne,Ue||U[ne]),Ne.type=ne,Ne.texture=Ue)}function ee(){let ne=W[N];ne!==void 0&&ne.type!==void 0&&(n.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function E(){try{n.compressedTexImage3D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function S(){try{n.texSubImage2D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function z(){try{n.texSubImage3D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function ie(){try{n.compressedTexSubImage3D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function _e(){try{n.texStorage2D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function Me(){try{n.texStorage3D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function pe(){try{n.texImage2D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function xe(){try{n.texImage3D(...arguments)}catch(ne){rt("WebGLState:",ne)}}function Re(ne){return d[ne]!==void 0?d[ne]:n.getParameter(ne)}function Xe(ne,Ue){d[ne]!==Ue&&(n.pixelStorei(ne,Ue),d[ne]=Ue)}function Le(ne){Te.equals(ne)===!1&&(n.scissor(ne.x,ne.y,ne.z,ne.w),Te.copy(ne))}function Ie(ne){q.equals(ne)===!1&&(n.viewport(ne.x,ne.y,ne.z,ne.w),q.copy(ne))}function Ke(ne,Ue){let we=c.get(Ue);we===void 0&&(we=new WeakMap,c.set(Ue,we));let Ne=we.get(ne);Ne===void 0&&(Ne=n.getUniformBlockIndex(Ue,ne.name),we.set(ne,Ne))}function nt(ne,Ue){let Ne=c.get(Ue).get(ne);l.get(Ue)!==Ne&&(n.uniformBlockBinding(Ue,Ne,ne.__bindingPointIndex),l.set(Ue,Ne))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},N=null,W={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,_=null,w=null,b=null,M=null,v=null,T=null,y=new Fe(0,0,0),A=0,R=!1,L=null,F=null,X=null,k=null,G=null,Te.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:D,bindFramebuffer:ce,drawBuffers:he,useProgram:be,setBlending:oe,setMaterial:se,setFlipSided:ue,setCullFace:ye,setLineWidth:me,setPolygonOffset:C,setScissorTest:B,activeTexture:J,bindTexture:I,unbindTexture:ee,compressedTexImage2D:ve,compressedTexImage3D:E,texImage2D:pe,texImage3D:xe,pixelStorei:Xe,getParameter:Re,updateUBOMapping:Ke,uniformBlockBinding:nt,texStorage2D:_e,texStorage3D:Me,texSubImage2D:S,texSubImage3D:z,compressedTexSubImage2D:Z,compressedTexSubImage3D:ie,scissor:Le,viewport:Ie,reset:ut}}function c3(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,S){return m?new OffscreenCanvas(E,S):hl("canvas")}function p(E,S,z){let Z=1,ie=ve(E);if((ie.width>z||ie.height>z)&&(Z=z/Math.max(ie.width,ie.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let _e=Math.floor(Z*ie.width),Me=Math.floor(Z*ie.height);u===void 0&&(u=x(_e,Me));let pe=S?x(_e,Me):u;return pe.width=_e,pe.height=Me,pe.getContext("2d").drawImage(E,0,0,_e,Me),it("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_e+"x"+Me+")."),pe}else return"data"in E&&it("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),E;return E}function g(E){return E.generateMipmaps}function _(E){n.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,S,z,Z,ie,_e=!1){if(E!==null){if(n[E]!==void 0)return n[E];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Me;Z&&(Me=e.get("EXT_texture_norm16"),Me||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=S;if(S===n.RED&&(z===n.FLOAT&&(pe=n.R32F),z===n.HALF_FLOAT&&(pe=n.R16F),z===n.UNSIGNED_BYTE&&(pe=n.R8),z===n.UNSIGNED_SHORT&&Me&&(pe=Me.R16_EXT),z===n.SHORT&&Me&&(pe=Me.R16_SNORM_EXT)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(pe=n.R8UI),z===n.UNSIGNED_SHORT&&(pe=n.R16UI),z===n.UNSIGNED_INT&&(pe=n.R32UI),z===n.BYTE&&(pe=n.R8I),z===n.SHORT&&(pe=n.R16I),z===n.INT&&(pe=n.R32I)),S===n.RG&&(z===n.FLOAT&&(pe=n.RG32F),z===n.HALF_FLOAT&&(pe=n.RG16F),z===n.UNSIGNED_BYTE&&(pe=n.RG8),z===n.UNSIGNED_SHORT&&Me&&(pe=Me.RG16_EXT),z===n.SHORT&&Me&&(pe=Me.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(pe=n.RG8UI),z===n.UNSIGNED_SHORT&&(pe=n.RG16UI),z===n.UNSIGNED_INT&&(pe=n.RG32UI),z===n.BYTE&&(pe=n.RG8I),z===n.SHORT&&(pe=n.RG16I),z===n.INT&&(pe=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),z===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),z===n.UNSIGNED_INT&&(pe=n.RGB32UI),z===n.BYTE&&(pe=n.RGB8I),z===n.SHORT&&(pe=n.RGB16I),z===n.INT&&(pe=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),z===n.UNSIGNED_INT&&(pe=n.RGBA32UI),z===n.BYTE&&(pe=n.RGBA8I),z===n.SHORT&&(pe=n.RGBA16I),z===n.INT&&(pe=n.RGBA32I)),S===n.RGB&&(z===n.UNSIGNED_SHORT&&Me&&(pe=Me.RGB16_EXT),z===n.SHORT&&Me&&(pe=Me.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(pe=n.R11F_G11F_B10F)),S===n.RGBA){let xe=_e?cl:bt.getTransfer(ie);z===n.FLOAT&&(pe=n.RGBA32F),z===n.HALF_FLOAT&&(pe=n.RGBA16F),z===n.UNSIGNED_BYTE&&(pe=xe===Dt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&Me&&(pe=Me.RGBA16_EXT),z===n.SHORT&&Me&&(pe=Me.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function M(E,S){let z;return E?S===null||S===Hi||S===da?z=n.DEPTH24_STENCIL8:S===Ii?z=n.DEPTH32F_STENCIL8:S===fa&&(z=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===da?z=n.DEPTH_COMPONENT24:S===Ii?z=n.DEPTH_COMPONENT32F:S===fa&&(z=n.DEPTH_COMPONENT16),z}function v(E,S){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==Cn&&E.minFilter!==xn?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function T(E){let S=E.target;S.removeEventListener("dispose",T),A(S),S.isVideoTexture&&h.delete(S),S.isHTMLTexture&&d.delete(S)}function y(E){let S=E.target;S.removeEventListener("dispose",y),L(S)}function A(E){let S=i.get(E);if(S.__webglInit===void 0)return;let z=E.source,Z=f.get(z);if(Z){let ie=Z[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&R(E),Object.keys(Z).length===0&&f.delete(z)}i.remove(E)}function R(E){let S=i.get(E);n.deleteTexture(S.__webglTexture);let z=E.source,Z=f.get(z);delete Z[S.__cacheKey],o.memory.textures--}function L(E){let S=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let ie=0;ie<S.__webglFramebuffer[Z].length;ie++)n.deleteFramebuffer(S.__webglFramebuffer[Z][ie]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let z=E.textures;for(let Z=0,ie=z.length;Z<ie;Z++){let _e=i.get(z[Z]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(z[Z])}i.remove(E)}let F=0;function X(){F=0}function k(){return F}function G(E){F=E}function $(){let E=F;return E>=s.maxTextures&&it("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,E}function H(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function te(E,S){let z=i.get(E);if(E.isVideoTexture&&I(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let Z=E.image;if(Z===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{D(z,E,S);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function K(E,S){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){D(z,E,S);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function N(E,S){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){D(z,E,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function W(E,S){let z=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&z.__version!==E.version){ce(z,E,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}let Y={[fh]:n.REPEAT,[es]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},le={[Cn]:n.NEAREST,[eg]:n.NEAREST_MIPMAP_NEAREST,[Ul]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Wh]:n.LINEAR_MIPMAP_NEAREST,[dr]:n.LINEAR_MIPMAP_LINEAR},Te={[sg]:n.NEVER,[cg]:n.ALWAYS,[rg]:n.LESS,[Ru]:n.LEQUAL,[og]:n.EQUAL,[Pu]:n.GEQUAL,[ag]:n.GREATER,[lg]:n.NOTEQUAL};function q(E,S){if(S.type===Ii&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===xn||S.magFilter===Wh||S.magFilter===Ul||S.magFilter===dr||S.minFilter===xn||S.minFilter===Wh||S.minFilter===Ul||S.minFilter===dr)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Y[S.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Y[S.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Y[S.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,le[S.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,le[S.minFilter]),S.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Cn||S.minFilter!==Ul&&S.minFilter!==dr||S.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function j(E,S){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",T));let Z=S.source,ie=f.get(Z);ie===void 0&&(ie={},f.set(Z,ie));let _e=H(S);if(_e!==E.__cacheKey){ie[_e]===void 0&&(ie[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ie[_e].usedTimes++;let Me=ie[E.__cacheKey];Me!==void 0&&(ie[E.__cacheKey].usedTimes--,Me.usedTimes===0&&R(S)),E.__cacheKey=_e,E.__webglTexture=ie[_e].texture}return z}function U(E,S,z){return Math.floor(Math.floor(E/z)/S)}function V(E,S,z,Z){let _e=E.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,z,Z,S.data);else{_e.sort((Xe,Le)=>Xe.start-Le.start);let Me=0;for(let Xe=1;Xe<_e.length;Xe++){let Le=_e[Me],Ie=_e[Xe],Ke=Le.start+Le.count,nt=U(Ie.start,S.width,4),ut=U(Le.start,S.width,4);Ie.start<=Ke+1&&nt===ut&&U(Ie.start+Ie.count-1,S.width,4)===nt?Le.count=Math.max(Le.count,Ie.start+Ie.count-Le.start):(++Me,_e[Me]=Ie)}_e.length=Me+1;let pe=t.getParameter(n.UNPACK_ROW_LENGTH),xe=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Xe=0,Le=_e.length;Xe<Le;Xe++){let Ie=_e[Xe],Ke=Math.floor(Ie.start/4),nt=Math.ceil(Ie.count/4),ut=Ke%S.width,ne=Math.floor(Ke/S.width),Ue=nt,we=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(n.TEXTURE_2D,0,ut,ne,Ue,we,z,Z,S.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,pe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function D(E,S,z){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);let ie=j(E,S),_e=S.source;t.bindTexture(Z,E.__webglTexture,n.TEXTURE0+z);let Me=i.get(_e);if(_e.version!==Me.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let we=bt.getPrimaries(bt.workingColorSpace),Ne=S.colorSpace===ks?null:bt.getPrimaries(S.colorSpace),Ve=S.colorSpace===ks||we===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let xe=p(S.image,!1,s.maxTextureSize);xe=ee(S,xe);let Re=r.convert(S.format,S.colorSpace),Xe=r.convert(S.type),Le=b(S.internalFormat,Re,Xe,S.normalized,S.colorSpace,S.isVideoTexture);q(Z,S);let Ie,Ke=S.mipmaps,nt=S.isVideoTexture!==!0,ut=Me.__version===void 0||ie===!0,ne=_e.dataReady,Ue=v(S,xe);if(S.isDepthTexture)Le=M(S.format===pr,S.type),ut&&(nt?t.texStorage2D(n.TEXTURE_2D,1,Le,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Re,Xe,null));else if(S.isDataTexture)if(Ke.length>0){nt&&ut&&t.texStorage2D(n.TEXTURE_2D,Ue,Le,Ke[0].width,Ke[0].height);for(let we=0,Ne=Ke.length;we<Ne;we++)Ie=Ke[we],nt?ne&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ie.width,Ie.height,Re,Xe,Ie.data):t.texImage2D(n.TEXTURE_2D,we,Le,Ie.width,Ie.height,0,Re,Xe,Ie.data);S.generateMipmaps=!1}else nt?(ut&&t.texStorage2D(n.TEXTURE_2D,Ue,Le,xe.width,xe.height),ne&&V(S,xe,Re,Xe)):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Re,Xe,xe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){nt&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Le,Ke[0].width,Ke[0].height,xe.depth);for(let we=0,Ne=Ke.length;we<Ne;we++)if(Ie=Ke[we],S.format!==Li)if(Re!==null)if(nt){if(ne)if(S.layerUpdates.size>0){let Ve=zd(Ie.width,Ie.height,S.format,S.type);for(let Ae of S.layerUpdates){let Qe=Ie.data.subarray(Ae*Ve/Ie.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,Ae,Ie.width,Ie.height,1,Re,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ie.width,Ie.height,xe.depth,Re,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,we,Le,Ie.width,Ie.height,xe.depth,0,Ie.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,we,0,0,0,Ie.width,Ie.height,xe.depth,Re,Xe,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,we,Le,Ie.width,Ie.height,xe.depth,0,Re,Xe,Ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{nt&&ut&&t.texStorage2D(n.TEXTURE_2D,Ue,Le,Ke[0].width,Ke[0].height);for(let we=0,Ne=Ke.length;we<Ne;we++)Ie=Ke[we],S.format!==Li?Re!==null?nt?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,we,0,0,Ie.width,Ie.height,Re,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,we,Le,Ie.width,Ie.height,0,Ie.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?ne&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Ie.width,Ie.height,Re,Xe,Ie.data):t.texImage2D(n.TEXTURE_2D,we,Le,Ie.width,Ie.height,0,Re,Xe,Ie.data)}else if(S.isDataArrayTexture)if(nt){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Le,xe.width,xe.height,xe.depth),ne)if(S.layerUpdates.size>0){let we=zd(xe.width,xe.height,S.format,S.type);for(let Ne of S.layerUpdates){let Ve=xe.data.subarray(Ne*we/xe.data.BYTES_PER_ELEMENT,(Ne+1)*we/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,xe.width,xe.height,1,Re,Xe,Ve)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,Xe,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,xe.width,xe.height,xe.depth,0,Re,Xe,xe.data);else if(S.isData3DTexture)nt?(ut&&t.texStorage3D(n.TEXTURE_3D,Ue,Le,xe.width,xe.height,xe.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,Xe,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,xe.width,xe.height,xe.depth,0,Re,Xe,xe.data);else if(S.isFramebufferTexture){if(ut)if(nt)t.texStorage2D(n.TEXTURE_2D,Ue,Le,xe.width,xe.height);else{let we=xe.width,Ne=xe.height;for(let Ve=0;Ve<Ue;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,Le,we,Ne,0,Re,Xe,null),we>>=1,Ne>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in n){let we=n.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),xe.parentNode!==we){we.appendChild(xe),d.add(S),we.onpaint=Ne=>{let Ve=Ne.changedElements;for(let Ae of d)Ve.includes(Ae.image)&&(Ae.needsUpdate=!0)},we.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xe);else{let Ve=n.RGBA,Ae=n.RGBA,Qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,Ae,Qe,xe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ke.length>0){if(nt&&ut){let we=ve(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Ue,Le,we.width,we.height)}for(let we=0,Ne=Ke.length;we<Ne;we++)Ie=Ke[we],nt?ne&&t.texSubImage2D(n.TEXTURE_2D,we,0,0,Re,Xe,Ie):t.texImage2D(n.TEXTURE_2D,we,Le,Re,Xe,Ie);S.generateMipmaps=!1}else if(nt){if(ut){let we=ve(xe);t.texStorage2D(n.TEXTURE_2D,Ue,Le,we.width,we.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Xe,xe)}else t.texImage2D(n.TEXTURE_2D,0,Le,Re,Xe,xe);g(S)&&_(Z),Me.__version=_e.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function ce(E,S,z){if(S.image.length!==6)return;let Z=j(E,S),ie=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let _e=i.get(ie);if(ie.version!==_e.__version||Z===!0){t.activeTexture(n.TEXTURE0+z);let Me=bt.getPrimaries(bt.workingColorSpace),pe=S.colorSpace===ks?null:bt.getPrimaries(S.colorSpace),xe=S.colorSpace===ks||Me===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=S.isCompressedTexture||S.image[0].isCompressedTexture,Xe=S.image[0]&&S.image[0].isDataTexture,Le=[];for(let Ae=0;Ae<6;Ae++)!Re&&!Xe?Le[Ae]=p(S.image[Ae],!0,s.maxCubemapSize):Le[Ae]=Xe?S.image[Ae].image:S.image[Ae],Le[Ae]=ee(S,Le[Ae]);let Ie=Le[0],Ke=r.convert(S.format,S.colorSpace),nt=r.convert(S.type),ut=b(S.internalFormat,Ke,nt,S.normalized,S.colorSpace),ne=S.isVideoTexture!==!0,Ue=_e.__version===void 0||Z===!0,we=ie.dataReady,Ne=v(S,Ie);q(n.TEXTURE_CUBE_MAP,S);let Ve;if(Re){ne&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ut,Ie.width,Ie.height);for(let Ae=0;Ae<6;Ae++){Ve=Le[Ae].mipmaps;for(let Qe=0;Qe<Ve.length;Qe++){let $e=Ve[Qe];S.format!==Li?Ke!==null?ne?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,$e.width,$e.height,Ke,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,ut,$e.width,$e.height,0,$e.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,$e.width,$e.height,Ke,nt,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,ut,$e.width,$e.height,0,Ke,nt,$e.data)}}}else{if(Ve=S.mipmaps,ne&&Ue){Ve.length>0&&Ne++;let Ae=ve(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,ut,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Xe){ne?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Le[Ae].width,Le[Ae].height,Ke,nt,Le[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ut,Le[Ae].width,Le[Ae].height,0,Ke,nt,Le[Ae].data);for(let Qe=0;Qe<Ve.length;Qe++){let qt=Ve[Qe].image[Ae].image;ne?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,qt.width,qt.height,Ke,nt,qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,ut,qt.width,qt.height,0,Ke,nt,qt.data)}}else{ne?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ke,nt,Le[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ut,Ke,nt,Le[Ae]);for(let Qe=0;Qe<Ve.length;Qe++){let $e=Ve[Qe];ne?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,Ke,nt,$e.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,ut,Ke,nt,$e.image[Ae])}}}g(S)&&_(n.TEXTURE_CUBE_MAP),_e.__version=ie.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function he(E,S,z,Z,ie,_e){let Me=r.convert(z.format,z.colorSpace),pe=r.convert(z.type),xe=b(z.internalFormat,Me,pe,z.normalized,z.colorSpace),Re=i.get(S),Xe=i.get(z);if(Xe.__renderTarget=S,!Re.__hasExternalTextures){let Le=Math.max(1,S.width>>_e),Ie=Math.max(1,S.height>>_e);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,_e,xe,Le,Ie,S.depth,0,Me,pe,null):t.texImage2D(ie,_e,xe,Le,Ie,0,Me,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),J(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,ie,Xe.__webglTexture,0,B(S)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,ie,Xe.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(E,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),S.depthBuffer){let Z=S.depthTexture,ie=Z&&Z.isDepthTexture?Z.type:null,_e=M(S.stencilBuffer,ie),Me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;J(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B(S),_e,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,B(S),_e,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,_e,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,E)}else{let Z=S.textures;for(let ie=0;ie<Z.length;ie++){let _e=Z[ie],Me=r.convert(_e.format,_e.colorSpace),pe=r.convert(_e.type),xe=b(_e.internalFormat,Me,pe,_e.normalized,_e.colorSpace);J(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B(S),xe,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,B(S),xe,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,xe,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(E,S,z){let Z=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(S.depthTexture);if(ie.__renderTarget=S,(!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z){if(ie.__webglInit===void 0&&(ie.__webglInit=!0,S.depthTexture.addEventListener("dispose",T)),ie.__webglTexture===void 0){ie.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),q(n.TEXTURE_CUBE_MAP,S.depthTexture);let Re=r.convert(S.depthTexture.format),Xe=r.convert(S.depthTexture.type),Le;S.depthTexture.format===ns?Le=n.DEPTH_COMPONENT24:S.depthTexture.format===pr&&(Le=n.DEPTH24_STENCIL8);for(let Ie=0;Ie<6;Ie++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Le,S.width,S.height,0,Re,Xe,null)}}else te(S.depthTexture,0);let _e=ie.__webglTexture,Me=B(S),pe=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,xe=S.depthTexture.format===pr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===ns)J(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,pe,_e,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,xe,pe,_e,0);else if(S.depthTexture.format===pr)J(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,pe,_e,0,Me):n.framebufferTexture2D(n.FRAMEBUFFER,xe,pe,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(E){let S=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",ie)};Z.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=Z}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let Z=0;Z<6;Z++)Se(S.__webglFramebuffer[Z],E,Z);else{let Z=E.texture.mipmaps;Z&&Z.length>0?Se(S.__webglFramebuffer[0],E,0):Se(S.__webglFramebuffer,E,0)}else if(z){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),be(S.__webglDepthbuffer[Z],E,!1);else{let ie=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,_e)}}else{let Z=E.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),be(S.__webglDepthbuffer,E,!1);else{let ie=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,_e)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(E,S,z){let Z=i.get(E);S!==void 0&&he(Z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ae(E)}function se(E){let S=E.texture,z=i.get(E),Z=i.get(S);E.addEventListener("dispose",y);let ie=E.textures,_e=E.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(Me||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,o.memory.textures++),_e){z.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[pe]=[];for(let xe=0;xe<S.mipmaps.length;xe++)z.__webglFramebuffer[pe][xe]=n.createFramebuffer()}else z.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)z.__webglFramebuffer[pe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Me)for(let pe=0,xe=ie.length;pe<xe;pe++){let Re=i.get(ie[pe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&J(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){let xe=ie[pe];z.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[pe]);let Re=r.convert(xe.format,xe.colorSpace),Xe=r.convert(xe.type),Le=b(xe.internalFormat,Re,Xe,xe.normalized,xe.colorSpace,E.isXRRenderTarget===!0),Ie=B(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,z.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),be(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),q(n.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)he(z.__webglFramebuffer[pe][xe],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe);else he(z.__webglFramebuffer[pe],E,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(S)&&_(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let pe=0,xe=ie.length;pe<xe;pe++){let Re=ie[pe],Xe=i.get(Re),Le=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Le=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,Xe.__webglTexture),q(Le,Re),he(z.__webglFramebuffer,E,Re,n.COLOR_ATTACHMENT0+pe,Le,0),g(Re)&&_(Le)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),q(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)he(z.__webglFramebuffer[xe],E,S,n.COLOR_ATTACHMENT0,pe,xe);else he(z.__webglFramebuffer,E,S,n.COLOR_ATTACHMENT0,pe,0);g(S)&&_(pe),t.unbindTexture()}E.depthBuffer&&ae(E)}function ue(E){let S=E.textures;for(let z=0,Z=S.length;z<Z;z++){let ie=S[z];if(g(ie)){let _e=w(E),Me=i.get(ie).__webglTexture;t.bindTexture(_e,Me),_(_e),t.unbindTexture()}}}let ye=[],me=[];function C(E){if(E.samples>0){if(J(E)===!1){let S=E.textures,z=E.width,Z=E.height,ie=n.COLOR_BUFFER_BIT,_e=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(E),pe=S.length>1;if(pe)for(let Re=0;Re<S.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let xe=E.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Re=0;Re<S.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Re]);let Xe=i.get(S[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,ie,n.NEAREST),l===!0&&(ye.length=0,me.length=0,ye.push(n.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(ye.push(_e),me.push(_e),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Re=0;Re<S.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Me.__webglColorRenderbuffer[Re]);let Xe=i.get(S[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let S=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function B(E){return Math.min(s.maxSamples,E.samples)}function J(E){let S=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function I(E){let S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function ee(E,S){let z=E.colorSpace,Z=E.format,ie=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==ll&&z!==ks&&(bt.getTransfer(z)===Dt?(Z!==Li||ie!==oi)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",z)),S}function ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=X,this.getTextureUnits=k,this.setTextureUnits=G,this.setTexture2D=te,this.setTexture2DArray=K,this.setTexture3D=N,this.setTextureCube=W,this.rebindTextures=oe,this.setupRenderTarget=se,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=he,this.useMultisampledRTT=J,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function h3(n,e){function t(i,s=ks){let r,o=bt.getTransfer(s);if(i===oi)return n.UNSIGNED_BYTE;if(i===qh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ed)return n.BYTE;if(i===Cd)return n.SHORT;if(i===fa)return n.UNSIGNED_SHORT;if(i===Xh)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Wi)return n.HALF_FLOAT;if(i===Id)return n.ALPHA;if(i===Ld)return n.RGB;if(i===Li)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===pr)return n.DEPTH_STENCIL;if(i===Zh)return n.RED;if(i===$h)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===Kh)return n.RG_INTEGER;if(i===Jh)return n.RGBA_INTEGER;if(i===Nl||i===kl||i===Fl||i===Ol)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Nl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jh||i===Qh||i===eu||i===tu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===su||i===ru||i===ou||i===Bl||i===au)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nu||i===iu)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===su)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ru)return r.COMPRESSED_R11_EAC;if(i===ou)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Bl)return r.COMPRESSED_RG11_EAC;if(i===au)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===vu||i===yu||i===_u||i===bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===du)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_u)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bu)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mu||i===Su||i===wu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Mu)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Su)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tu||i===Au||i===zl||i===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Au)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===da?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function p3(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Fd(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ei&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ei&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),w=_.envMap,b=_.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(d3.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Kg),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function m3(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let v=M.program;i.uniformBlockBinding(b,v)}function c(b,M){let v=s[b.id];v===void 0&&(p(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",_));let T=M.program;i.updateUBOMapping(b,T);let y=e.render.frame;r[b.id]!==y&&(u(b),r[b.id]=y)}function h(b){let M=d();b.__bindingPointIndex=M;let v=n.createBuffer(),T=b.__size,y=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],v=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,A=v.length;y<A;y++){let R=v[y];if(Array.isArray(R))for(let L=0,F=R.length;L<F;L++)f(R[L],y,L,T);else f(R,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,M,v,T){if(x(b,M,v,T)===!0){let y=b.__offset,A=b.value;if(Array.isArray(A)){let R=0;for(let L=0;L<A.length;L++){let F=A[L],X=g(F);m(F,b.__data,R),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,b.__data)}}function m(b,M,v){typeof b=="number"||typeof b=="boolean"?M[0]=b:b.isMatrix3?(M[0]=b.elements[0],M[1]=b.elements[1],M[2]=b.elements[2],M[3]=0,M[4]=b.elements[3],M[5]=b.elements[4],M[6]=b.elements[5],M[7]=0,M[8]=b.elements[6],M[9]=b.elements[7],M[10]=b.elements[8],M[11]=0):ArrayBuffer.isView(b)?M.set(new b.constructor(b.buffer,b.byteOffset,M.length)):b.toArray(M,v)}function x(b,M,v,T){let y=b.value,A=M+"_"+v;if(T[A]===void 0)return typeof y=="number"||typeof y=="boolean"?T[A]=y:ArrayBuffer.isView(y)?T[A]=y.slice():T[A]=y.clone(),!0;{let R=T[A];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(b){let M=b.uniforms,v=0,T=16;for(let A=0,R=M.length;A<R;A++){let L=Array.isArray(M[A])?M[A]:[M[A]];for(let F=0,X=L.length;F<X;F++){let k=L[F],G=Array.isArray(k.value)?k.value:[k.value];for(let $=0,H=G.length;$<H;$++){let te=G[$],K=g(te),N=v%T,W=N%K.boundary,Y=N+W;v+=W,Y!==0&&T-Y<K.storage&&(v+=T-Y),k.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=K.storage}}}let y=v%T;return y>0&&(v+=T-y),b.__size=v,b.__cache={},this}function g(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):it("WebGLRenderer: Unsupported uniform value type.",b),M}function _(b){let M=b.target;M.removeEventListener("dispose",_);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function w(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:w}}function x3(){return us===null&&(us=new pl(g3,16,16,mr,Wi),us.name="DFG_LUT",us.minFilter=xn,us.magFilter=xn,us.wrapS=es,us.wrapT=es,us.generateMipmaps=!1,us.needsUpdate=!0),us}var P_,I_,L_,D_,U_,N_,k_,F_,O_,B_,z_,V_,G_,H_,W_,X_,q_,Y_,Z_,$_,K_,J_,j_,Q_,e2,t2,n2,i2,s2,r2,o2,a2,l2,c2,h2,u2,f2,d2,p2,m2,g2,x2,v2,y2,_2,b2,M2,S2,w2,T2,A2,E2,C2,R2,P2,I2,L2,D2,U2,N2,k2,F2,O2,B2,z2,V2,G2,H2,W2,X2,q2,Y2,Z2,$2,K2,J2,j2,Q2,eb,tb,nb,ib,sb,rb,ob,ab,lb,cb,hb,ub,fb,db,pb,mb,gb,xb,vb,yb,_b,bb,Mb,Sb,wb,Tb,Ab,Eb,Cb,Rb,Pb,Ib,Lb,Db,Ub,Nb,kb,Fb,Ob,Bb,zb,Vb,Gb,Hb,Wb,Xb,qb,Yb,Zb,$b,Kb,Jb,jb,Qb,eM,tM,nM,iM,sM,rM,oM,aM,lM,cM,pt,Oe,fs,Iu,hM,Xg,ma,gM,xM,vM,Vl,Sg,Gd,Hd,Wd,Xd,yM,io,Du,Uu,PM,qg,Zd,Yg,Zg,$g,Eg,Cg,Rg,Pg,Ig,$d,Kd,Jd,qd,ga,yS,_S,Ug,wS,Lu,PS,IS,DS,NS,FS,BS,VS,XS,Qd,e0,QS,i3,s3,r3,o3,Hg,Gl,Yd,u3,f3,t0,n0,d3,Kg,g3,us,gr,Yn=at(()=>{Vd();Vd();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */P_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,L_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,B_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,W_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Q_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,e2=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,t2=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,n2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,o2="gl_FragColor = linearToOutputTexel( gl_FragColor );",a2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,c2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,h2=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,u2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,v2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,M2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,S2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C2=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,R2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L2=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,D2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,F2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,B2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,z2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,G2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Y2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ub=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,db=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_b=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ib=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Db=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ob=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$b=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Jb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,oM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:P_,alphahash_pars_fragment:I_,alphamap_fragment:L_,alphamap_pars_fragment:D_,alphatest_fragment:U_,alphatest_pars_fragment:N_,aomap_fragment:k_,aomap_pars_fragment:F_,batching_pars_vertex:O_,batching_vertex:B_,begin_vertex:z_,beginnormal_vertex:V_,bsdfs:G_,iridescence_fragment:H_,bumpmap_pars_fragment:W_,clipping_planes_fragment:X_,clipping_planes_pars_fragment:q_,clipping_planes_pars_vertex:Y_,clipping_planes_vertex:Z_,color_fragment:$_,color_pars_fragment:K_,color_pars_vertex:J_,color_vertex:j_,common:Q_,cube_uv_reflection_fragment:e2,defaultnormal_vertex:t2,displacementmap_pars_vertex:n2,displacementmap_vertex:i2,emissivemap_fragment:s2,emissivemap_pars_fragment:r2,colorspace_fragment:o2,colorspace_pars_fragment:a2,envmap_fragment:l2,envmap_common_pars_fragment:c2,envmap_pars_fragment:h2,envmap_pars_vertex:u2,envmap_physical_pars_fragment:M2,envmap_vertex:f2,fog_vertex:d2,fog_pars_vertex:p2,fog_fragment:m2,fog_pars_fragment:g2,gradientmap_pars_fragment:x2,lightmap_pars_fragment:v2,lights_lambert_fragment:y2,lights_lambert_pars_fragment:_2,lights_pars_begin:b2,lights_toon_fragment:S2,lights_toon_pars_fragment:w2,lights_phong_fragment:T2,lights_phong_pars_fragment:A2,lights_physical_fragment:E2,lights_physical_pars_fragment:C2,lights_fragment_begin:R2,lights_fragment_maps:P2,lights_fragment_end:I2,lightprobes_pars_fragment:L2,logdepthbuf_fragment:D2,logdepthbuf_pars_fragment:U2,logdepthbuf_pars_vertex:N2,logdepthbuf_vertex:k2,map_fragment:F2,map_pars_fragment:O2,map_particle_fragment:B2,map_particle_pars_fragment:z2,metalnessmap_fragment:V2,metalnessmap_pars_fragment:G2,morphinstance_vertex:H2,morphcolor_vertex:W2,morphnormal_vertex:X2,morphtarget_pars_vertex:q2,morphtarget_vertex:Y2,normal_fragment_begin:Z2,normal_fragment_maps:$2,normal_pars_fragment:K2,normal_pars_vertex:J2,normal_vertex:j2,normalmap_pars_fragment:Q2,clearcoat_normal_fragment_begin:eb,clearcoat_normal_fragment_maps:tb,clearcoat_pars_fragment:nb,iridescence_pars_fragment:ib,opaque_fragment:sb,packing:rb,premultiplied_alpha_fragment:ob,project_vertex:ab,dithering_fragment:lb,dithering_pars_fragment:cb,roughnessmap_fragment:hb,roughnessmap_pars_fragment:ub,shadowmap_pars_fragment:fb,shadowmap_pars_vertex:db,shadowmap_vertex:pb,shadowmask_pars_fragment:mb,skinbase_vertex:gb,skinning_pars_vertex:xb,skinning_vertex:vb,skinnormal_vertex:yb,specularmap_fragment:_b,specularmap_pars_fragment:bb,tonemapping_fragment:Mb,tonemapping_pars_fragment:Sb,transmission_fragment:wb,transmission_pars_fragment:Tb,uv_pars_fragment:Ab,uv_pars_vertex:Eb,uv_vertex:Cb,worldpos_vertex:Rb,background_vert:Pb,background_frag:Ib,backgroundCube_vert:Lb,backgroundCube_frag:Db,cube_vert:Ub,cube_frag:Nb,depth_vert:kb,depth_frag:Fb,distance_vert:Ob,distance_frag:Bb,equirect_vert:zb,equirect_frag:Vb,linedashed_vert:Gb,linedashed_frag:Hb,meshbasic_vert:Wb,meshbasic_frag:Xb,meshlambert_vert:qb,meshlambert_frag:Yb,meshmatcap_vert:Zb,meshmatcap_frag:$b,meshnormal_vert:Kb,meshnormal_frag:Jb,meshphong_vert:jb,meshphong_frag:Qb,meshphysical_vert:eM,meshphysical_frag:tM,meshtoon_vert:nM,meshtoon_frag:iM,points_vert:sM,points_frag:rM,shadow_vert:oM,shadow_frag:aM,sprite_vert:lM,sprite_frag:cM},Oe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},fs={basic:{uniforms:qn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:qn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:qn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:qn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:qn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:qn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:qn([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:qn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:qn([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:qn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:qn([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:qn([Oe.common,Oe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:qn([Oe.lights,Oe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fs.physical={uniforms:qn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};Iu={r:0,b:0,g:0},hM=new Nt,Xg=new lt;Xg.set(-1,0,0,0,1,0,0,0,1);ma=4,gM=6,xM=20,vM=256,Vl=new as,Sg=new Fe,Gd=null,Hd=0,Wd=0,Xd=!1,yM=new O,io=new O,Du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=yM}=r;Gd=this._renderer.getRenderTarget(),Hd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ag(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Gd,Hd,Wd),this._renderer.xr.enabled=Xd,e.scissorTest=!1,pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gd=this._renderer.getRenderTarget(),Hd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Wi,format:Li,colorSpace:ll,depthBuffer:!1},s=wg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wg(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=_M(r)),this._blurMaterial=MM(r,e,t),this._ggxMaterial=bM(r,e,t)}return s}_compileMaterial(e){let t=new ht(new yt,e);this._renderer.compile(t,Vl)}_sceneToCubeUV(e,t,i,s,r){let l=new Ln(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Sg),d.toneMapping=Gi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ht(new Xn,new _t({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,g=!1,_=e.background;_?_.isColor&&(p.color.copy(_),e.background=null,g=!0):(p.color.copy(Sg),g=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let M=this._cubeSize;pa(s,b*M,w>2?M:0,M,M),d.setRenderTarget(s),g&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fr||e.mapping===eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ag()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Vl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:m}=this,x=this._sizeLods[i],p=3*x*(i>m-ma?i-m+ma:0),g=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=m-t,pa(r,p,g,3*x,2*x),s.setRenderTarget(r),s.render(a,Vl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-i,pa(e,p,g,3*x,2*x),s.setRenderTarget(e),s.render(a,Vl)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-ma?s-this._lodMax+ma:0),u=4*(this._cubeSize-h);pa(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,Vl)}};Uu=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xn(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:no(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:cs});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===dr&&(t.minFilter=xn),new zh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};PM={[yd]:"LINEAR_TONE_MAPPING",[_d]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[Md]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};qg=new Qn,Zd=new lr(1,1),Yg=new ul,Zg=new xh,$g=new gl,Eg=[],Cg=[],Rg=new Float32Array(16),Pg=new Float32Array(9),Ig=new Float32Array(4);$d=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=JM(t.type)}},Kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xS(t.type)}},Jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},qd=/(\w+)(\])?(\[|\.)?/g;ga=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);vS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};yS=37297,_S=0;Ug=new lt;wS={[yd]:"Linear",[_d]:"Reinhard",[bd]:"Cineon",[Md]:"ACESFilmic",[wd]:"AgX",[Td]:"Neutral",[Sd]:"Custom"};Lu=new O;PS=/^[ \t]*#include +<([\w\d./]+)>/gm;IS=new Map;DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;NS={[jr]:"SHADOWMAP_TYPE_PCF",[ua]:"SHADOWMAP_TYPE_VSM"};FS={[fr]:"ENVMAP_TYPE_CUBE",[eo]:"ENVMAP_TYPE_CUBE",[Dl]:"ENVMAP_TYPE_CUBE_UV"};BS={[eo]:"ENVMAP_MODE_REFRACTION"};VS={[vd]:"ENVMAP_BLENDING_MULTIPLY",[jm]:"ENVMAP_BLENDING_MIX",[Qm]:"ENVMAP_BLENDING_ADD"};XS=0,Qd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new e0(e),t.set(e,i)),i}},e0=class{constructor(e){this.id=XS++,this.code=e,this.usedTimes=0}};QS=0;i3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r3=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],o3=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Hg=new Nt,Gl=new O,Yd=new O;u3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,t0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:u3,fragmentShader:f3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new en(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},n0=class extends is{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new t0,g={},_=t.getContextAttributes(),w=null,b=null,M=[],v=[],T=new Ee,y=null,A=null,R=new Ln;R.viewport=new Kt;let L=new Ln;L.viewport=new Kt;let F=[R,L],X=new Vh,k=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let V=M[U];return V===void 0&&(V=new sa,M[U]=V),V.getTargetRaySpace()},this.getControllerGrip=function(U){let V=M[U];return V===void 0&&(V=new sa,M[U]=V),V.getGripSpace()},this.getHand=function(U){let V=M[U];return V===void 0&&(V=new sa,M[U]=V),V.getHandSpace()};function $(U){let V=v.indexOf(U.inputSource);if(V===-1)return;let D=M[V];D!==void 0&&(D.update(U.inputSource,U.frame,c||o),D.dispatchEvent({type:U.type,data:U.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let U=0;U<M.length;U++){let V=v[U];V!==null&&(v[U]=null,M[U].disconnect(V))}k=null,G=null,p.reset();for(let U in g)delete g[U];if(e.setRenderTarget(w),f=null,u=null,d=null,s=null,b=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(T.width,T.height,!1),A!==null){let U=A.camera;U.fov=A.fov,U.zoom=A.zoom,U.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let D=null,ce=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,D=_.stencil?pr:ns,ce=_.stencil?da:Hi);let be={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Wn(u.textureWidth,u.textureHeight,{format:Li,type:oi,depthTexture:new lr(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,D),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let D={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,D),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Wn(f.framebufferWidth,f.framebufferHeight,{format:Li,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function te(U){for(let V=0;V<U.removed.length;V++){let D=U.removed[V],ce=v.indexOf(D);ce>=0&&(v[ce]=null,M[ce].disconnect(D))}for(let V=0;V<U.added.length;V++){let D=U.added[V],ce=v.indexOf(D);if(ce===-1){for(let be=0;be<M.length;be++)if(be>=v.length){v.push(D),ce=be;break}else if(v[be]===null){v[be]=D,ce=be;break}if(ce===-1)break}let he=M[ce];he&&he.connect(D)}}let K=new O,N=new O;function W(U,V,D){K.setFromMatrixPosition(V.matrixWorld),N.setFromMatrixPosition(D.matrixWorld);let ce=K.distanceTo(N),he=V.projectionMatrix.elements,be=D.projectionMatrix.elements,Se=he[14]/(he[10]-1),ae=he[14]/(he[10]+1),oe=(he[9]+1)/he[5],se=(he[9]-1)/he[5],ue=(he[8]-1)/he[0],ye=(be[8]+1)/be[0],me=Se*ue,C=Se*ye,B=ce/(-ue+ye),J=B*-ue;if(V.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(J),U.translateZ(B),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),he[10]===-1)U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let I=Se+B,ee=ae+B,ve=me-J,E=C+(ce-J),S=oe*ae/ee*I,z=se*ae/ee*I;U.projectionMatrix.makePerspective(ve,E,S,z,I,ee),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Y(U,V){V===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(V.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let V=U.near,D=U.far;p.texture!==null&&(p.depthNear>0&&(V=p.depthNear),p.depthFar>0&&(D=p.depthFar)),X.near=L.near=R.near=V,X.far=L.far=R.far=D,(k!==X.near||G!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),k=X.near,G=X.far),X.layers.mask=U.layers.mask|6,R.layers.mask=X.layers.mask&-5,L.layers.mask=X.layers.mask&-3;let ce=U.parent,he=X.cameras;Y(X,ce);for(let be=0;be<he.length;be++)Y(he[be],ce);he.length===2?W(X,R,L):X.projectionMatrix.copy(R.projectionMatrix),A===null&&U.isPerspectiveCamera&&(A={camera:U,fov:U.fov,zoom:U.zoom}),le(U,X,ce)};function le(U,V,D){D===null?U.matrix.copy(V.matrixWorld):(U.matrix.copy(D.matrixWorld),U.matrix.invert(),U.matrix.multiply(V.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(V.projectionMatrix),U.projectionMatrixInverse.copy(V.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ta*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(U){return g[U]};let Te=null;function q(U,V){if(h=V.getViewerPose(c||o),m=V,h!==null){let D=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ce=!1;D.length!==X.cameras.length&&(X.cameras.length=0,ce=!0);for(let ae=0;ae<D.length;ae++){let oe=D[ae],se=null;if(f!==null)se=f.getViewport(oe);else{let ye=d.getViewSubImage(u,oe);se=ye.viewport,ae===0&&(e.setRenderTargetTextures(b,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(b))}let ue=F[ae];ue===void 0&&(ue=new Ln,ue.layers.enable(ae),ue.viewport=new Kt,F[ae]=ue),ue.matrix.fromArray(oe.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(oe.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(se.x,se.y,se.width,se.height),ae===0&&(X.matrix.copy(ue.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ce===!0&&X.cameras.push(ue)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let ae=d.getDepthInformation(D[0]);ae&&ae.isValid&&ae.texture&&p.init(ae,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<D.length;ae++){let oe=D[ae].camera;if(oe){let se=g[oe];se||(se=new xl,g[oe]=se);let ue=d.getCameraImage(oe);se.sourceTexture=ue}}}}for(let D=0;D<M.length;D++){let ce=v[D],he=M[D];ce!==null&&he!==void 0&&he.update(ce,V,c||o)}Te&&Te(U,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),m=null}let j=new Wg;j.setAnimationLoop(q),this.setAnimationLoop=function(U){Te=U},this.dispose=function(){}}},d3=new Nt,Kg=new lt;Kg.set(-1,0,0,0,1,0,0,0,1);g3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;gr=class{constructor(e={}){let{canvas:t=ug(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=oi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=f,p=new Set([Jh,Kh,$h]),g=new Set([oi,Hi,fa,da,qh,Yh]),_=new Uint32Array(4),w=new Int32Array(4),b=new O,M=null,v=null,T=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,X=null,k=null,G=null;this._outputColorSpace=In;let $=0,H=0,te=null,K=-1,N=null,W=new Kt,Y=new Kt,le=null,Te=new Fe(0),q=0,j=t.width,U=t.height,V=1,D=null,ce=null,he=new Kt(0,0,j,U),be=new Kt(0,0,j,U),Se=!1,ae=new aa,oe=!1,se=!1,ue=new Nt,ye=new O,me=new Kt,C={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function J(){return te===null?V:1}let I=i;function ee(P,Q){return t.getContext(P,Q)}let ve,E,S,z,Z,ie,_e,Me,pe,xe,Re,Xe,Le,Ie,Ke,nt,ut,ne,Ue,we,Ne,Ve,Ae;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",qt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",ki,!1),I===null){let Q="webgl2";if(I=ee(Q,P),I===null)throw ee(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(P){throw t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",ki,!1),rt("WebGLRenderer: "+P.message),P}function Qe(){ve=new wM(I),ve.init(),Ne=new h3(I,ve),E=new pM(I,ve,e,Ne),S=new l3(I,ve),E.reversedDepthBuffer&&u&&S.buffers.depth.setReversed(!0),X=I.createFramebuffer(),k=I.createFramebuffer(),G=I.createFramebuffer(),z=new EM(I),Z=new ZS,ie=new c3(I,ve,S,Z,E,Ne,z),_e=new SM(R),Me=new R_(I),Ve=new fM(I,Me),pe=new TM(I,Me,z,Ve),xe=new RM(I,pe,Me,Ve,z),ne=new CM(I,E,ie),Ke=new mM(Z),Re=new YS(R,_e,ve,E,Ve,Ke),Xe=new p3(R,Z),Le=new KS,Ie=new n3(ve),ut=new uM(R,_e,S,xe,m,l),nt=new a3(R,xe,E),Ae=new m3(I,z,E,S),Ue=new dM(I,ve,z),we=new AM(I,ve,z),z.programs=Re.programs,R.capabilities=E,R.extensions=ve,R.properties=Z,R.renderLists=Le,R.shadowMap=nt,R.state=S,R.info=z}x!==oi&&(A=new IM(x,t.width,t.height,a,s,r));let $e=new n0(R,I);this.xr=$e,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(P){P!==void 0&&(V=P,this.setSize(j,U,!1))},this.getSize=function(P){return P.set(j,U)},this.setSize=function(P,Q,ge=!0){if($e.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}j=P,U=Q,t.width=Math.floor(P*V),t.height=Math.floor(Q*V),ge===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(j*V,U*V).floor()},this.setDrawingBufferSize=function(P,Q,ge){j=P,U=Q,V=ge,t.width=Math.floor(P*ge),t.height=Math.floor(Q*ge),this.setViewport(0,0,P,Q)},this.setEffects=function(P){if(x===oi){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Q=0;Q<P.length;Q++)if(P[Q].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(W)},this.getViewport=function(P){return P.copy(he)},this.setViewport=function(P,Q,ge,fe){P.isVector4?he.set(P.x,P.y,P.z,P.w):he.set(P,Q,ge,fe),S.viewport(W.copy(he).multiplyScalar(V).round())},this.getScissor=function(P){return P.copy(be)},this.setScissor=function(P,Q,ge,fe){P.isVector4?be.set(P.x,P.y,P.z,P.w):be.set(P,Q,ge,fe),S.scissor(Y.copy(be).multiplyScalar(V).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(P){S.setScissorTest(Se=P)},this.setOpaqueSort=function(P){D=P},this.setTransparentSort=function(P){ce=P},this.getClearColor=function(P){return P.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,ge=!0){let fe=0;if(P){let de=!1;if(te!==null){let ze=te.texture.format;de=p.has(ze)}if(de){let ze=te.texture.type,We=g.has(ze),Be=ut.getClearColor(),qe=ut.getClearAlpha(),Je=Be.r,ft=Be.g,vt=Be.b;We?(_[0]=Je,_[1]=ft,_[2]=vt,_[3]=qe,I.clearBufferuiv(I.COLOR,0,_)):(w[0]=Je,w[1]=ft,w[2]=vt,w[3]=qe,I.clearBufferiv(I.COLOR,0,w))}else fe|=I.COLOR_BUFFER_BIT}Q&&(fe|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(fe|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&I.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),F=P},this.dispose=function(){t.removeEventListener("webglcontextlost",qt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",ki,!1),ut.dispose(),Le.dispose(),Ie.dispose(),Z.dispose(),_e.dispose(),xe.dispose(),Ve.dispose(),Ae.dispose(),Re.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",K0),$e.removeEventListener("sessionend",J0),Pr.stop()};function qt(P){P.preventDefault(),Ud("WebGLRenderer: Context Lost."),L=!0}function It(){Ud("WebGLRenderer: Context Restored."),L=!1;let P=z.autoReset,Q=nt.enabled,ge=nt.autoUpdate,fe=nt.needsUpdate,de=nt.type;Qe(),z.autoReset=P,nt.enabled=Q,nt.autoUpdate=ge,nt.needsUpdate=fe,nt.type=de}function ki(P){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ki(P){let Q=P.target;Q.removeEventListener("dispose",Ki),bv(Q)}function bv(P){Mv(P),Z.remove(P)}function Mv(P){let Q=Z.get(P).programs;Q!==void 0&&(Q.forEach(function(ge){Re.releaseProgram(ge)}),P.isShaderMaterial&&Re.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,ge,fe,de,ze){Q===null&&(Q=C);let We=de.isMesh&&de.matrixWorld.determinantAffine()<0,Be=Tv(P,Q,ge,fe,de);S.setMaterial(fe,We);let qe=ge.index,Je=1;if(fe.wireframe===!0){if(qe=pe.getWireframeAttribute(ge),qe===void 0)return;Je=2}let ft=ge.drawRange,vt=ge.attributes.position,Ye=ft.start*Je,Lt=(ft.start+ft.count)*Je;ze!==null&&(Ye=Math.max(Ye,ze.start*Je),Lt=Math.min(Lt,(ze.start+ze.count)*Je)),qe!==null?(Ye=Math.max(Ye,0),Lt=Math.min(Lt,qe.count)):vt!=null&&(Ye=Math.max(Ye,0),Lt=Math.min(Lt,vt.count));let mn=Lt-Ye;if(mn<0||mn===1/0)return;Ve.setup(de,fe,Be,ge,qe);let jt,Wt=Ue;if(qe!==null&&(jt=Me.get(qe),Wt=we,Wt.setIndex(jt)),de.isMesh)fe.wireframe===!0?(S.setLineWidth(fe.wireframeLinewidth*J()),Wt.setMode(I.LINES)):Wt.setMode(I.TRIANGLES);else if(de.isLine){let kn=fe.linewidth;kn===void 0&&(kn=1),S.setLineWidth(kn*J()),de.isLineSegments?Wt.setMode(I.LINES):de.isLineLoop?Wt.setMode(I.LINE_LOOP):Wt.setMode(I.LINE_STRIP)}else de.isPoints?Wt.setMode(I.POINTS):de.isSprite&&Wt.setMode(I.TRIANGLES);if(de.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Wt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let kn=de._multiDrawStarts,He=de._multiDrawCounts,Kn=de._multiDrawCount,At=qe?Me.get(qe).bytesPerElement:1,Ai=Z.get(fe).currentProgram.getUniforms();for(let Ji=0;Ji<Kn;Ji++)Ai.setValue(I,"_gl_DrawID",Ji),Wt.render(kn[Ji]/At,He[Ji])}else if(de.isInstancedMesh)Wt.renderInstances(Ye,mn,de.count);else if(ge.isInstancedBufferGeometry){let kn=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,He=Math.min(ge.instanceCount,kn);Wt.renderInstances(Ye,mn,He)}else Wt.render(Ye,mn)};function $0(P,Q,ge,fe){F!==null&&P.isNodeMaterial&&F.setObject(fe,P),oe===!0&&Ke.setState(P,ge,!1),P.transparent===!0&&P.side===Tt&&P.forceSinglePass===!1?(P.side=ei,P.needsUpdate=!0,pc(P,Q,fe),P.side=ls,P.needsUpdate=!0,pc(P,Q,fe),P.side=Tt):pc(P,Q,fe)}this.compile=function(P,Q,ge=null){ge===null&&(ge=P),F!==null&&F.renderStart(P,Q,ge),v=Ie.get(ge),v.init(Q),y.push(v),ge.traverseVisible(function(de){de.isLight&&de.layers.test(Q.layers)&&(v.pushLight(de),de.castShadow&&v.pushShadow(de))}),P!==ge&&P.traverseVisible(function(de){de.isLight&&de.layers.test(Q.layers)&&(v.pushLight(de),de.castShadow&&v.pushShadow(de))}),v.setupLights(),F!==null&&F.updateLights(v.state.lightsArray),se=this.localClippingEnabled,oe=Ke.init(this.clippingPlanes,se),oe===!0&&Ke.setGlobalState(this.clippingPlanes,Q),F!==null&&nt.render(v.state.shadowsArray,ge,Q);let fe=new Set;return P.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let ze=de.material;if(ze)if(Array.isArray(ze))for(let We=0;We<ze.length;We++){let Be=ze[We];$0(Be,ge,Q,de),fe.add(Be)}else $0(ze,ge,Q,de),fe.add(ze)}),v=y.pop(),F!==null&&F.renderEnd(),fe},this.compileAsync=function(P,Q,ge=null){let fe=this.compile(P,Q,ge);return new Promise(de=>{function ze(){if(fe.forEach(function(We){let qe=Z.get(We).currentProgram;(qe===void 0||qe.isReady())&&fe.delete(We)}),fe.size===0){de(P);return}setTimeout(ze,10)}ve.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let of=null;function Sv(P){of&&of(P)}function K0(){Pr.stop()}function J0(){Pr.start()}let Pr=new Wg;Pr.setAnimationLoop(Sv),typeof self<"u"&&Pr.setContext(self),this.setAnimationLoop=function(P){of=P,$e.setAnimationLoop(P),P===null?Pr.stop():Pr.start()},$e.addEventListener("sessionstart",K0),$e.addEventListener("sessionend",J0),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(P,Q);let ge=$e.enabled===!0&&$e.isPresenting===!0,fe=A!==null&&(te===null||ge)&&A.begin(R,te);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(Q),Q=$e.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,Q,te),v=Ie.get(P,y.length),v.init(Q),v.state.textureUnits=ie.getTextureUnits(),y.push(v),ue.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ae.setFromProjectionMatrix(ue,zi,Q.reversedDepth),se=this.localClippingEnabled,oe=Ke.init(this.clippingPlanes,se),M=Le.get(P,T.length),M.init(),T.push(M),$e.enabled===!0&&$e.isPresenting===!0){let We=R.xr.getDepthSensingMesh();We!==null&&af(We,Q,-1/0,R.sortObjects)}af(P,Q,0,R.sortObjects),M.finish(),F!==null&&F.updateLights(v.state.lightsArray),R.sortObjects===!0&&M.sort(D,ce),B=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,B&&ut.addToRenderList(M,P),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),oe===!0&&Ke.beginShadows();let de=v.state.shadowsArray;if(nt.render(de,P,Q),oe===!0&&Ke.endShadows(),(fe&&A.hasRenderPass())===!1){let We=M.opaque,Be=M.transmissive;if(v.setupLights(),Q.isArrayCamera){let qe=Q.cameras;if(Be.length>0)for(let Je=0,ft=qe.length;Je<ft;Je++){let vt=qe[Je];Q0(We,Be,P,vt)}B&&ut.render(P);for(let Je=0,ft=qe.length;Je<ft;Je++){let vt=qe[Je];j0(M,P,vt,vt.viewport)}}else Be.length>0&&Q0(We,Be,P,Q),B&&ut.render(P),j0(M,P,Q)}te!==null&&H===0&&(ie.updateMultisampleRenderTarget(te),ie.updateRenderTargetMipmap(te)),fe&&A.end(R),P.isScene===!0&&P.onAfterRender(R,P,Q),Ve.resetDefaultState(),K=-1,N=null,y.pop(),y.length>0?(v=y[y.length-1],ie.setTextureUnits(v.state.textureUnits),oe===!0&&Ke.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,T.pop(),T.length>0?M=T[T.length-1]:M=null,F!==null&&F.renderEnd()};function af(P,Q,ge,fe){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)ge=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLightProbeGrid)v.pushLightProbeGrid(P);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||P.intersectsFrustum(ae)){fe&&me.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ue);let We=xe.update(P),Be=P.material;Be.visible&&M.push(P,We,Be,ge,me.z,null,Q)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||P.intersectsFrustum(ae))){let We=xe.update(P),Be=P.material;if(fe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),me.copy(P.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),me.copy(We.boundingSphere.center)),me.applyMatrix4(P.matrixWorld).applyMatrix4(ue)),Array.isArray(Be)){let qe=We.groups;for(let Je=0,ft=qe.length;Je<ft;Je++){let vt=qe[Je],Ye=Be[vt.materialIndex];Ye&&Ye.visible&&M.push(P,We,Ye,ge,me.z,vt,Q)}}else Be.visible&&M.push(P,We,Be,ge,me.z,null,Q)}}let ze=P.children;for(let We=0,Be=ze.length;We<Be;We++)af(ze[We],Q,ge,fe)}function j0(P,Q,ge,fe){let{opaque:de,transmissive:ze,transparent:We}=P;v.setupLightsView(ge),oe===!0&&Ke.setGlobalState(R.clippingPlanes,ge),fe&&S.viewport(W.copy(fe)),de.length>0&&dc(de,Q,ge),ze.length>0&&dc(ze,Q,ge),We.length>0&&dc(We,Q,ge),S.buffers.depth.setTest(!0),S.buffers.depth.setMask(!0),S.buffers.color.setMask(!0),S.setPolygonOffset(!1)}function Q0(P,Q,ge,fe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[fe.id]===void 0){let Ye=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[fe.id]=new Wn(1,1,{generateMipmaps:!0,type:Ye?Wi:oi,minFilter:dr,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let ze=v.state.transmissionRenderTarget[fe.id],We=fe.viewport||W;ze.setSize(We.z*R.transmissionResolutionScale,We.w*R.transmissionResolutionScale);let Be=R.getRenderTarget(),qe=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(ze),R.getClearColor(Te),q=R.getClearAlpha(),q<1&&R.setClearColor(16777215,.5),R.clear(),B&&ut.render(ge);let ft=R.toneMapping;R.toneMapping=Gi;let vt=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),v.setupLightsView(fe),oe===!0&&Ke.setGlobalState(R.clippingPlanes,fe),dc(P,ge,fe),ie.updateMultisampleRenderTarget(ze),ie.updateRenderTargetMipmap(ze),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Lt=0,mn=Q.length;Lt<mn;Lt++){let jt=Q[Lt],{object:Wt,geometry:kn,material:He,group:Kn}=jt;if(He.side===Tt&&Wt.layers.test(fe.layers)){let At=He.side;He.side=ei,He.needsUpdate=!0,ep(Wt,ge,fe,kn,He,Kn),He.side=At,He.needsUpdate=!0,Ye=!0}}Ye===!0&&(ie.updateMultisampleRenderTarget(ze),ie.updateRenderTargetMipmap(ze))}R.setRenderTarget(Be,qe,Je),R.setClearColor(Te,q),vt!==void 0&&(fe.viewport=vt),R.toneMapping=ft}function dc(P,Q,ge){let fe=Q.isScene===!0?Q.overrideMaterial:null;for(let de=0,ze=P.length;de<ze;de++){let We=P[de],{object:Be,geometry:qe,group:Je}=We,ft=We.material;ft.allowOverride===!0&&fe!==null&&(ft=fe),Be.layers.test(ge.layers)&&ep(Be,Q,ge,qe,ft,Je)}}function ep(P,Q,ge,fe,de,ze){F!==null&&de.isNodeMaterial&&F.setObject(P,de),P.onBeforeRender(R,Q,ge,fe,de,ze),P.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),de.onBeforeRender(R,Q,ge,fe,P,ze),de.transparent===!0&&de.side===Tt&&de.forceSinglePass===!1?(de.side=ei,de.needsUpdate=!0,R.renderBufferDirect(ge,Q,fe,de,P,ze),de.side=ls,de.needsUpdate=!0,R.renderBufferDirect(ge,Q,fe,de,P,ze),de.side=Tt):R.renderBufferDirect(ge,Q,fe,de,P,ze),P.onAfterRender(R,Q,ge,fe,de,ze)}function pc(P,Q,ge){Q.isScene!==!0&&(Q=C);let fe=Z.get(P),de=v.state.lights,ze=v.state.shadowsArray,We=de.state.version,Be=Re.getParameters(P,de.state,ze,Q,ge,v.state.lightProbeGridArray),qe=Re.getProgramCacheKey(Be),Je=fe.programs;fe.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Q.environment:null,fe.fog=Q.fog;let ft=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;fe.envMap=_e.get(P.envMap||fe.environment,ft),fe.envMapRotation=fe.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,Je===void 0&&(P.addEventListener("dispose",Ki),Je=new Map,fe.programs=Je);let vt=Je.get(qe);if(vt!==void 0){if(fe.currentProgram===vt&&fe.lightsStateVersion===We)return np(P,Be),vt}else Be.uniforms=Re.getUniforms(P),F!==null&&P.isNodeMaterial&&F.build(P,ge,Be),P.onBeforeCompile(Be,R),vt=Re.acquireProgram(Be,qe),Je.set(qe,vt),fe.uniforms=Be.uniforms;let Ye=fe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=Ke.uniform),np(P,Be),fe.needsLights=Ev(P),fe.lightsStateVersion=We,fe.needsLights&&(Ye.ambientLightColor.value=de.state.ambient,Ye.lightProbe.value=de.state.probe,Ye.sunLights.value=de.state.sun,Ye.sunLightShadows.value=de.state.sunShadow,Ye.directionalLights.value=de.state.directional,Ye.directionalLightShadows.value=de.state.directionalShadow,Ye.spotLights.value=de.state.spot,Ye.spotLightShadows.value=de.state.spotShadow,Ye.rectAreaLights.value=de.state.rectArea,Ye.ltc_1.value=de.state.rectAreaLTC1,Ye.ltc_2.value=de.state.rectAreaLTC2,Ye.pointLights.value=de.state.point,Ye.pointLightShadows.value=de.state.pointShadow,Ye.hemisphereLights.value=de.state.hemi,Ye.sunShadowMatrix.value=de.state.sunShadowMatrix,Ye.sunShadowCascade.value=de.state.sunShadowCascade,Ye.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Ye.spotLightMatrix.value=de.state.spotLightMatrix,Ye.spotLightMap.value=de.state.spotLightMap,Ye.pointShadowMatrix.value=de.state.pointShadowMatrix),fe.lightProbeGrid=v.state.lightProbeGridArray.length>0,fe.currentProgram=vt,fe.uniformsList=null,vt}function tp(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=ga.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function np(P,Q){let ge=Z.get(P);ge.outputColorSpace=Q.outputColorSpace,ge.batching=Q.batching,ge.batchingColor=Q.batchingColor,ge.instancing=Q.instancing,ge.instancingColor=Q.instancingColor,ge.instancingMorph=Q.instancingMorph,ge.skinning=Q.skinning,ge.morphTargets=Q.morphTargets,ge.morphNormals=Q.morphNormals,ge.morphColors=Q.morphColors,ge.morphTargetsCount=Q.morphTargetsCount,ge.numClippingPlanes=Q.numClippingPlanes,ge.numIntersection=Q.numClipIntersection,ge.vertexAlphas=Q.vertexAlphas,ge.vertexTangents=Q.vertexTangents,ge.toneMapping=Q.toneMapping}function wv(P,Q){if(P.length===0)return null;if(P.length===1)return P[0].texture!==null?P[0]:null;b.setFromMatrixPosition(Q.matrixWorld);for(let ge=0,fe=P.length;ge<fe;ge++){let de=P[ge];if(de.texture!==null&&de.boundingBox.containsPoint(b))return de}return null}function Tv(P,Q,ge,fe,de){Q.isScene!==!0&&(Q=C),ie.resetTextureUnits();let ze=Q.fog,We=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?Q.environment:null,Be=te===null?R.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:bt.workingColorSpace,qe=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,Je=_e.get(fe.envMap||We,qe),ft=fe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,vt=!!ge.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Ye=!!ge.morphAttributes.position,Lt=!!ge.morphAttributes.normal,mn=!!ge.morphAttributes.color,jt=Gi;fe.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(jt=R.toneMapping);let Wt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,kn=Wt!==void 0?Wt.length:0,He=Z.get(fe),Kn=v.state.lights;if(oe===!0&&(se===!0||P!==N)){let Yt=P===N&&fe.id===K;Ke.setState(fe,P,Yt)}let At=!1;fe.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Kn.state.version||He.outputColorSpace!==Be||de.isBatchedMesh&&He.batching===!1||!de.isBatchedMesh&&He.batching===!0||de.isBatchedMesh&&He.batchingColor===!0&&de._colorsTexture===null||de.isBatchedMesh&&He.batchingColor===!1&&de._colorsTexture!==null||de.isInstancedMesh&&He.instancing===!1||!de.isInstancedMesh&&He.instancing===!0||de.isSkinnedMesh&&He.skinning===!1||!de.isSkinnedMesh&&He.skinning===!0||de.isInstancedMesh&&He.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&He.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&He.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&He.instancingMorph===!1&&de.morphTexture!==null||He.envMap!==Je||fe.fog===!0&&He.fog!==ze||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ke.numPlanes||He.numIntersection!==Ke.numIntersection)||He.vertexAlphas!==ft||He.vertexTangents!==vt||He.morphTargets!==Ye||He.morphNormals!==Lt||He.morphColors!==mn||He.toneMapping!==jt||He.morphTargetsCount!==kn||!!He.lightProbeGrid!=v.state.lightProbeGridArray.length>0)&&(At=!0):(At=!0,He.__version=fe.version);let Ai=He.currentProgram;At===!0&&(Ai=pc(fe,Q,de),F&&fe.isNodeMaterial&&F.onUpdateProgram(fe,Ai,He));let Ji=!1,$s=!1,yo=!1,zt=Ai.getUniforms(),fn=He.uniforms;if(S.useProgram(Ai.program)&&(Ji=!0,$s=!0,yo=!0),fe.id!==K&&(K=fe.id,$s=!0),He.needsLights){let Yt=wv(v.state.lightProbeGridArray,de);He.lightProbeGrid!==Yt&&(He.lightProbeGrid=Yt,$s=!0)}if(Ji||N!==P){S.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),zt.setValue(I,"projectionMatrix",P.projectionMatrix),zt.setValue(I,"viewMatrix",P.matrixWorldInverse);let Js=zt.map.cameraPosition;Js!==void 0&&Js.setValue(I,ye.setFromMatrixPosition(P.matrixWorld)),E.logarithmicDepthBuffer&&zt.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&zt.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),N!==P&&(N=P,$s=!0,yo=!0)}if(He.needsLights&&(Kn.state.sunShadowMap.length>0&&zt.setValue(I,"sunShadowMap",Kn.state.sunShadowMap,ie),Kn.state.directionalShadowMap.length>0&&zt.setValue(I,"directionalShadowMap",Kn.state.directionalShadowMap,ie),Kn.state.spotShadowMap.length>0&&zt.setValue(I,"spotShadowMap",Kn.state.spotShadowMap,ie),Kn.state.pointShadowMap.length>0&&zt.setValue(I,"pointShadowMap",Kn.state.pointShadowMap,ie)),de.isSkinnedMesh){zt.setOptional(I,de,"bindMatrix"),zt.setOptional(I,de,"bindMatrixInverse");let Yt=de.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),zt.setValue(I,"boneTexture",Yt.boneTexture,ie))}de.isBatchedMesh&&(zt.setOptional(I,de,"batchingTexture"),zt.setValue(I,"batchingTexture",de._matricesTexture,ie),zt.setOptional(I,de,"batchingIdTexture"),zt.setValue(I,"batchingIdTexture",de._indirectTexture,ie),zt.setOptional(I,de,"batchingColorTexture"),de._colorsTexture!==null&&zt.setValue(I,"batchingColorTexture",de._colorsTexture,ie));let Ks=ge.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&ne.update(de,ge,Ai),($s||He.receiveShadow!==de.receiveShadow)&&(He.receiveShadow=de.receiveShadow,zt.setValue(I,"receiveShadow",de.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&Q.environment!==null&&(fn.envMapIntensity.value=Q.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=x3()),$s){if(zt.setValue(I,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&Av(fn,yo),ze&&fe.fog===!0&&Xe.refreshFogUniforms(fn,ze),Xe.refreshMaterialUniforms(fn,fe,V,U,v.state.transmissionRenderTarget[P.id]),He.needsLights&&He.lightProbeGrid){let Yt=He.lightProbeGrid;fn.probesSH.value=Yt.texture,fn.probesMin.value.copy(Yt.boundingBox.min),fn.probesMax.value.copy(Yt.boundingBox.max),fn.probesResolution.value.copy(Yt.resolution)}ga.upload(I,tp(He),fn,ie)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(ga.upload(I,tp(He),fn,ie),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&zt.setValue(I,"center",de.center),zt.setValue(I,"modelViewMatrix",de.modelViewMatrix),zt.setValue(I,"normalMatrix",de.normalMatrix),zt.setValue(I,"modelMatrix",de.matrixWorld),fe.uniformsGroups!==void 0){let Yt=fe.uniformsGroups;for(let Js=0,_o=Yt.length;Js<_o;Js++){let sp=Yt[Js];Ae.update(sp,Ai),Ae.bind(sp,Ai)}}return Ai}function Av(P,Q){P.ambientLightColor.needsUpdate=Q,P.lightProbe.needsUpdate=Q,P.sunLights.needsUpdate=Q,P.sunLightShadows.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function Ev(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(P,Q,ge){let fe=Z.get(P);fe.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),Z.get(P.texture).__webglTexture=Q,Z.get(P.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:ge,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let ge=Z.get(P);ge.__webglFramebuffer=Q,ge.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,ge=0){te=P,$=Q,H=ge;let fe=null,de=!1,ze=!1;if(P){let Be=Z.get(P);if(Be.__useDefaultFramebuffer!==void 0){S.bindFramebuffer(I.FRAMEBUFFER,Be.__webglFramebuffer),W.copy(P.viewport),Y.copy(P.scissor),le=P.scissorTest,S.viewport(W),S.scissor(Y),S.setScissorTest(le),K=-1;return}else if(Be.__webglFramebuffer===void 0)ie.setupRenderTarget(P);else if(Be.__hasExternalTextures)ie.rebindTextures(P,Z.get(P.texture).__webglTexture,Z.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ft=P.depthTexture;if(Be.__boundDepthTexture!==ft){if(ft!==null&&Z.has(ft)&&(P.width!==ft.image.width||P.height!==ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(P)}}let qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ze=!0);let Je=Z.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[Q])?fe=Je[Q][ge]:fe=Je[Q],de=!0):P.samples>0&&ie.useMultisampledRTT(P)===!1?fe=Z.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?fe=Je[ge]:fe=Je,W.copy(P.viewport),Y.copy(P.scissor),le=P.scissorTest}else W.copy(he).multiplyScalar(V).floor(),Y.copy(be).multiplyScalar(V).floor(),le=Se;if(ge!==0&&(fe=X),S.bindFramebuffer(I.FRAMEBUFFER,fe)&&S.drawBuffers(P,fe),S.viewport(W),S.scissor(Y),S.setScissorTest(le),de){let Be=Z.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Be.__webglTexture,ge)}else if(ze){let Be=Q;for(let qe=0;qe<P.textures.length;qe++){let Je=Z.get(P.textures[qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qe,Je.__webglTexture,ge,Be)}}else if(P!==null&&ge!==0){let Be=Z.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Be.__webglTexture,ge)}K=-1};function ip(P){let Q=Z.get(P);return(Q.__readFormat!==P.format||Q.__readType!==P.type)&&(Q.__readFormat=P.format,Q.__readType=P.type,Q.__formatReadable=E.textureFormatReadable(P.format),Q.__typeReadable=E.textureTypeReadable(P.type)),Q}this.readRenderTargetPixels=function(P,Q,ge,fe,de,ze,We,Be=0){if(!(P&&P.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(qe=qe[We]),qe){S.bindFramebuffer(I.FRAMEBUFFER,qe);try{let Je=P.textures[Be],ft=Je.format,vt=Je.type;P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be);let Ye=ip(Je);if(Ye.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-fe&&ge>=0&&ge<=P.height-de&&I.readPixels(Q,ge,fe,de,Ne.convert(ft),Ne.convert(vt),ze)}finally{let Je=te!==null?Z.get(te).__webglFramebuffer:null;S.bindFramebuffer(I.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(P,Q,ge,fe,de,ze,We,Be=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(qe=qe[We]),qe)if(Q>=0&&Q<=P.width-fe&&ge>=0&&ge<=P.height-de){S.bindFramebuffer(I.FRAMEBUFFER,qe);let Je=P.textures[Be],ft=Je.format,vt=Je.type;P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be);let Ye=ip(Je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,ze.byteLength,I.STREAM_READ),I.readPixels(Q,ge,fe,de,Ne.convert(ft),Ne.convert(vt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let mn=te!==null?Z.get(te).__webglFramebuffer:null;S.bindFramebuffer(I.FRAMEBUFFER,mn);let jt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await dg(I,jt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ze),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Lt),I.deleteSync(jt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,ge=0){let fe=Math.pow(2,-ge),de=Math.floor(P.image.width*fe),ze=Math.floor(P.image.height*fe),We=Q!==null?Q.x:0,Be=Q!==null?Q.y:0;ie.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,ge,0,0,We,Be,de,ze),S.unbindTexture()},this.copyTextureToTexture=function(P,Q,ge=null,fe=null,de=0,ze=0){let We,Be,qe,Je,ft,vt,Ye,Lt,mn,jt=P.isCompressedTexture?P.mipmaps[ze]:P.image;if(ge!==null)We=ge.max.x-ge.min.x,Be=ge.max.y-ge.min.y,qe=ge.isBox3?ge.max.z-ge.min.z:1,Je=ge.min.x,ft=ge.min.y,vt=ge.isBox3?ge.min.z:0;else{let fn=Math.pow(2,-de);We=Math.floor(jt.width*fn),Be=Math.floor(jt.height*fn),P.isDataArrayTexture?qe=jt.depth:P.isData3DTexture?qe=Math.floor(jt.depth*fn):qe=1,Je=0,ft=0,vt=0}fe!==null?(Ye=fe.x,Lt=fe.y,mn=fe.z):(Ye=0,Lt=0,mn=0);let Wt=Ne.convert(Q.format),kn=Ne.convert(Q.type),He;Q.isData3DTexture?(ie.setTexture3D(Q,0),He=I.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ie.setTexture2DArray(Q,0),He=I.TEXTURE_2D_ARRAY):(ie.setTexture2D(Q,0),He=I.TEXTURE_2D),S.activeTexture(I.TEXTURE0),S.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Q.flipY),S.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),S.pixelStorei(I.UNPACK_ALIGNMENT,Q.unpackAlignment);let Kn=S.getParameter(I.UNPACK_ROW_LENGTH),At=S.getParameter(I.UNPACK_IMAGE_HEIGHT),Ai=S.getParameter(I.UNPACK_SKIP_PIXELS),Ji=S.getParameter(I.UNPACK_SKIP_ROWS),$s=S.getParameter(I.UNPACK_SKIP_IMAGES);S.pixelStorei(I.UNPACK_ROW_LENGTH,jt.width),S.pixelStorei(I.UNPACK_IMAGE_HEIGHT,jt.height),S.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),S.pixelStorei(I.UNPACK_SKIP_ROWS,ft),S.pixelStorei(I.UNPACK_SKIP_IMAGES,vt);let yo=P.isDataArrayTexture||P.isData3DTexture,zt=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let fn=Z.get(P),Ks=Z.get(Q),Yt=Z.get(fn.__renderTarget),Js=Z.get(Ks.__renderTarget);S.bindFramebuffer(I.READ_FRAMEBUFFER,Yt.__webglFramebuffer),S.bindFramebuffer(I.DRAW_FRAMEBUFFER,Js.__webglFramebuffer);for(let _o=0;_o<qe;_o++)yo&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Z.get(P).__webglTexture,de,vt+_o),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Z.get(Q).__webglTexture,ze,mn+_o)),I.blitFramebuffer(Je,ft,We,Be,Ye,Lt,We,Be,I.DEPTH_BUFFER_BIT,I.NEAREST);S.bindFramebuffer(I.READ_FRAMEBUFFER,null),S.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(de!==0||P.isRenderTargetTexture||Z.has(P)){let fn=Z.get(P),Ks=Z.get(Q);S.bindFramebuffer(I.READ_FRAMEBUFFER,k),S.bindFramebuffer(I.DRAW_FRAMEBUFFER,G);for(let Yt=0;Yt<qe;Yt++)yo?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,de,vt+Yt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,de),zt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ks.__webglTexture,ze,mn+Yt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ks.__webglTexture,ze),de!==0?I.blitFramebuffer(Je,ft,We,Be,Ye,Lt,We,Be,I.COLOR_BUFFER_BIT,I.NEAREST):zt?I.copyTexSubImage3D(He,ze,Ye,Lt,mn+Yt,Je,ft,We,Be):I.copyTexSubImage2D(He,ze,Ye,Lt,Je,ft,We,Be);S.bindFramebuffer(I.READ_FRAMEBUFFER,null),S.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else zt?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(He,ze,Ye,Lt,mn,We,Be,qe,Wt,kn,jt.data):Q.isCompressedArrayTexture?I.compressedTexSubImage3D(He,ze,Ye,Lt,mn,We,Be,qe,Wt,jt.data):I.texSubImage3D(He,ze,Ye,Lt,mn,We,Be,qe,Wt,kn,jt):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ze,Ye,Lt,We,Be,Wt,kn,jt.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ze,Ye,Lt,jt.width,jt.height,Wt,jt.data):I.texSubImage2D(I.TEXTURE_2D,ze,Ye,Lt,We,Be,Wt,kn,jt);S.pixelStorei(I.UNPACK_ROW_LENGTH,Kn),S.pixelStorei(I.UNPACK_IMAGE_HEIGHT,At),S.pixelStorei(I.UNPACK_SKIP_PIXELS,Ai),S.pixelStorei(I.UNPACK_SKIP_ROWS,Ji),S.pixelStorei(I.UNPACK_SKIP_IMAGES,$s),ze===0&&Q.generateMipmaps&&I.generateMipmap(He),S.unbindTexture()},this.initRenderTarget=function(P){Z.get(P).__webglFramebuffer===void 0&&ie.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ie.setTextureCube(P,0):P.isData3DTexture?ie.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ie.setTexture2DArray(P,0):ie.setTexture2D(P,0),S.unbindTexture()},this.resetState=function(){$=0,H=0,te=null,S.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}}});function r0(n,e){let t=new yt,i=n.vertices.length/9;for(let[s,r]of[["position",0],["normal",3],["color",6]]){let o=new Float32Array(i*3);for(let a=0;a<i;a++){let l=a*9+r;for(let c=0;c<3;c++)o[a*3+c]=n.vertices[l+c]}t.setAttribute(s,new Et(o,3))}return t.setIndex(Array.isArray(n.indices)?n.indices:new Et(n.indices,1)),new ht(t,e)}function ro(n,e,t=!0){let i=new ct,s=new Map;for(let r of n){let o=new ct;if(o.name=r.name,o.position.fromArray(r.pivot),o.rotation.order="ZYX",(r.parent?s.get(r.parent):i).add(o),r.indices.length){let a=r0(r,typeof e=="function"?e(r.name):e);t&&a.layers.enable(1),o.add(a)}s.set(r.name,o)}return{root:i,joints:s,blade:s.get("sword")}}function Fu(n,e,t,i){let s=n.get("hair_ribbons"),r=n.get("sash_tails");!s||!r||(s.rotation.set(.09*Math.cos(e*5),.12*Math.sin(e*3),.14*Math.sin(e*3.2+t)+i*.36),r.rotation.set(.11*Math.sin(e*5),.11*Math.cos(e*3),.15*Math.sin(e*4+t)-i*.5))}function Ou(n,e,t){let i=new ct,{root:s,joints:r}=ro(n.actors.mother,e,!1),o=ro(n.props.stool,e,!1).root;o.position.fromArray(n.anchors.motherStoolOffset),i.add(o,s);let a=ro(n.props.sewingLamp,m=>m==="flame"?t:e,!1).root;i.add(a),a.position.set(-.61,-.34,0);let l=["motherSeated","motherStanding","motherApplause","motherApplauseOpen"],c=[...r].map(([m,x])=>[x,l.map(p=>new O().fromArray(n.poses[p][m]??[0,0,0]))]),h=r.get("hips"),d=h.position.clone(),u=new O().fromArray(n.translations.motherSeated.hips),f=new O;return{root:i,lamp:a,move(m,x=0,p=0){let g=p*(.5+.5*Math.cos(m*19)),_=[1-x,x-p,p-g,g];for(let[w,b]of c){f.set(0,0,0);for(let M=0;M<4;M++)f.addScaledVector(b[M],_[M]);w.rotation.set(f.x,f.y,f.z)}h.position.copy(d).addScaledVector(u,1-x),s.position.y=-x*.19,r.get("head").rotation.z+=.07*Math.sin(m*1.8),r.get("chest").rotation.x+=.017*Math.sin(m*2.8)}}}function Xl(n){let e=new Set;n.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&e.add(t.material)});for(let t of e)t.dispose();n.clear()}function ql(n,e,t){if(n.getWorldPosition(i0),n.localToWorld(s0.set(0,0,e)),s0[t]>=.026)return;Wl.subVectors(s0,i0);let i=Wl.length(),s=(.026-i0[t])/i;Wl.normalize(),so.copy(Wl),so[t]=0,so.lengthSq()<1e-7&&(so.x=1),so.normalize().multiplyScalar(Math.sqrt(Math.max(0,1-s*s))),so[t]=s,n.getWorldQuaternion(jg),n.parent.getWorldQuaternion(Qg),Jg.setFromUnitVectors(Wl,so),n.quaternion.copy(Qg.invert().multiply(Jg).multiply(jg))}var i0,s0,Wl,so,Jg,jg,Qg,o0=at(()=>{Yn();i0=new O,s0=new O,Wl=new O,so=new O,Jg=new pn,jg=new pn,Qg=new pn});function e1(n,e,t){let{root:i,joints:s}=ro(n,e),r=["rest","guard","thrust","yield","finish"],o=[...s].map(([a,l])=>[l,r.map(c=>t[c][a]??[0,0,0])]);return{root:i,blade:s.get("sword"),apply(a,l,c,h,d){i.position.set(a[0]+(l[0]-a[0])*c,a[1]+(l[1]-a[1])*c,a[2]+(l[2]-a[2])*c),i.rotation.z=a[3]+(l[3]-a[3])*c;for(let[u,f]of o){let m=0,x=0,p=0;for(let g=0;g<f.length;g++){let _=a[g+4]+(l[g+4]-a[g+4])*c;m+=f[g][0]*_,x+=f[g][1]*_,p+=f[g][2]*_}u.rotation.set(m,x,p,"ZYX")}s.get("chest").rotation.x+=h*.014,s.get("head").rotation.z+=h*.035,Fu(s,d,i.rotation.z,a[6]+a[8]*.72)}}}function t1(n=!1){let e=93175;function t(){return e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296}let i=n?35:1220,s=new Float32Array(i*3),r=new Float32Array(i);for(let c=0;c<i;c++)s[c*3]=n?3.35+t()*2.4:(t()-.5)*22,s[c*3+1]=n?1.64+t()*1.1:-6.5+t()*18,s[c*3+2]=n?2.1+t()*2.45:t()*7.2,r[c]=t();let o=new yt;o.setAttribute("position",new Et(s,3)),o.setAttribute("flake",new Et(r,1));let a=new Ft({vertexShader:n?w3:M3,fragmentShader:n?T3:S3,transparent:!0,depthWrite:!1,uniforms:{time:{value:0},pixelRatio:{value:1}}}),l=new ml(o,a);return l.frustumCulled=!1,l.renderOrder=n?5:6,l}function n1(n,e){let t=new Ft({vertexShader:"varying vec2 uvLocal; void main(){uvLocal=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:b3,transparent:!0,depthWrite:!1,blending:ti,uniforms:{pulse:{value:1},rose:{value:n}}}),i=new ht(new en(e,e),t);return i.renderOrder=7,i}function s1(n,e,t){let i=t??new gr({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"});i.autoClear=!1,i.setClearColor(0,0);let s=new ss,r=new Ln(32,1,.07,40),o=new O().fromArray(e.scene.cameraPosition),a=new O().fromArray(e.scene.cameraTarget);r.position.copy(o),r.up.set(0,0,1),r.lookAt(a);let l=new ss,c=new ht(new en(2,2),new Ft({vertexShader:"void main(){gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:_3,depthTest:!1,depthWrite:!1,uniforms:{extent:{value:new Ee(1,1)}}}));c.frustumCulled=!1,l.add(c);let h=new Jr,d=new O().fromArray(e.scene.lampPosition),u=new Ln(105,1,.04,19);u.up.set(0,0,1),u.position.copy(d),u.lookAt(d.x,e.scene.wallY,d.z),u.updateMatrixWorld(),u.layers.set(1);let f=n.clientWidth<850?640:896,m=new Wn(f,f,{minFilter:xn,magFilter:xn}),x=new _t({color:16777215,side:Tt,toneMapped:!1}),p=new _t({color:16711680,side:Tt,toneMapped:!1}),g={lamp:{value:d},occlusion:{value:m.texture},moonlight:{value:.88},flicker:{value:1},feetA:{value:new O},feetB:{value:new O},lightMatrix:{value:u.projectionMatrix.clone().multiply(u.matrixWorldInverse)}},_=Array.from({length:8},(q,j)=>new Ft({side:Tt,vertexColors:!0,vertexShader:v3,fragmentShader:y3,uniforms:{...g,kind:{value:j}}})),w={plaster:1,flagstones:3,frost:4,ground_snow:4,coping_snow:4,gate_snow:4,branch_snow:4,west_roof:5,east_roof:5,flame:6,oil_lamp:7};for(let q of e.stage)s.add(r0(q,_[w[q.name]??0]));let b=[e1(e.actors.you,_[2],e.poses),e1(e.actors.aling,_[2],e.poses)];for(let q of b)s.add(q.root);let M=e.actors.mother?Ou(e,_[2],_[6]):null;M&&(M.root.position.set(2.61,.47,0),M.root.rotation.z=-1.04,M.lamp.visible=!1,s.add(M.root));let v=t1(),T=t1(!0);s.add(v,T);let y=n1(0,1.02);y.position.copy(d),y.position.y-=.035,y.quaternion.copy(r.quaternion),s.add(y);let A=n1(1,1.06);A.quaternion.copy(r.quaternion),A.visible=!1,s.add(A);let R=e.scene.cameraHorizontalFov*Math.PI/360,L=c.material.uniforms.extent.value,F=0,X=0,k=0,G=0,$=r.fov;function H(){let{clientWidth:q,clientHeight:j}=n;if(!q||!j)return;let U=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(162e4/(q*j)));t||(i.setPixelRatio(U),i.setSize(q,j,!1)),i.getDrawingBufferSize(L);for(let V of[v,T])V.material.uniforms.pixelRatio.value=U;r.aspect=q/j,$=2*Math.atan(Math.tan(R)/Math.max(.8,Math.min(2.05,r.aspect)))*180/Math.PI,r.fov=$,r.updateProjectionMatrix()}H(),window.addEventListener("resize",H);let te=new ResizeObserver(([q])=>{q.contentRect.width&&q.contentRect.height&&H()});te.observe(n);let K=new O,N,W=matchMedia("(prefers-reduced-motion:reduce)").matches;function Y(q,j,U,V,D){let{idle:ce=!1,wideIdle:he=!1,shadowOnly:be=!1,signal:Se=!1}=D,ae=N===void 0?0:Math.abs(V-N);N=V;let oe=W||ae>.32?1:1-Math.exp(-Math.max(ae,.015)*6);k+=(Number(he)-k)*oe,X+=((D.gather??0)-X)*oe,G+=((ce?.1*Math.sin(V*.37):0)-G)*.13,F+=(Number(be)-F)*oe,r.position.set(o.x+G,o.y+F*1.36+X*.65,o.z+G*.24+F*.42),r.lookAt(a.x+G*.39,a.y+2.45*F,a.z+F*.4),r.fov=$+k*1.35,r.updateProjectionMatrix(),y.quaternion.copy(r.quaternion),A.quaternion.copy(r.quaternion);for(let se=0;se<b.length;se++)b[se].apply(q[se],j[se],U,ce*Math.sin(V*1.72+se*1.1),V);M&&(M.root.visible=!be,M.move(V,D.rise??0,D.applause??0)),ql(b[0].blade,1.23,"z"),ql(b[1].blade,1.08,"z"),g.flicker.value=1+(D.applause??0)*.1+Math.sin(V*6.8)*.023+Math.sin(V*12.5+1.7)*.016;for(let se of[v,T])se.material.uniforms.time.value=V;if(g.feetA.value.copy(b[0].root.position),g.feetB.value.copy(b[1].root.position),be&&(g.feetA.value.z=1,g.feetB.value.z=1),y.material.uniforms.pulse.value=.88+Math.sin(V*9.7)*.075+Math.sin(V*17.4)*.055,A.visible=Se,Se&&(b[1].blade.localToWorld(A.position.set(0,0,1.08)),A.position.y-=.14,A.position.z+=.015,A.material.uniforms.pulse.value=1.28+Math.sin(V*6)*.14),D.overstep&&b[0].root.traverse(se=>{se.isMesh&&(se.material=p)}),i.setRenderTarget(m),i.clear(),s.overrideMaterial=D.overstep?null:x,D.overstep&&b[1].root.traverse(se=>{se.isMesh&&(se.material=x)}),i.render(s,u),s.overrideMaterial=null,D.overstep)for(let se of b)se.root.traverse(ue=>{ue.isMesh&&(ue.material=_[2])});i.setRenderTarget(null);for(let se of b)se.root.visible=!be;i.clear(),i.render(l,h),i.render(s,r);for(let se of b)se.root.visible=!0}function le(q){return b[q].blade.localToWorld(K.set(0,0,q?1.08:1.23)),K.project(r),[(K.x+1)*800,(1-K.y)*450]}function Te(){te.disconnect(),window.removeEventListener("resize",H),Xl(s),Xl(l),m.dispose(),x.dispose(),p.dispose();for(let q of _)q.dispose();t||i.dispose()}return{draw:Y,projectTip:le,dispose:Te,resize:H}}var i1,v3,y3,_3,b3,M3,S3,w3,T3,r1=at(()=>{o0();Yn();i1=`
  float hash(vec2 v) {
    vec3 p = fract(vec3(v.xyx) * .1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float grain(vec2 p) {
    vec2 ip = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(ip),hash(ip+vec2(1.,0.)),f.x),mix(hash(ip+vec2(0.,1.)),hash(ip+1.),f.x),f.y);
  }
  float brush(vec2 p) {
    return grain(p)*.55 + grain(p*2.07+7.)*.24 + grain(p*4.12+13.)*.15 + grain(p*8.04+29.)*.06;
  }
`,v3=`
  varying vec3 world, surfaceNormal, paint, local;
  void main() {
    world = (modelMatrix * vec4(position,1.)).xyz;
    local = position;
    surfaceNormal = normalize(mat3(modelMatrix) * normal);
    paint = color;
    gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
  }
`,y3=`
  ${i1}
  uniform float kind, flicker, moonlight;
  uniform vec3 lamp, feetA, feetB;
  uniform mat4 lightMatrix;
  uniform sampler2D occlusion;
  varying vec3 world, surfaceNormal, paint, local;

  float contact(vec3 body) {
    vec2 p = (body.xy-world.xy)*vec2(3.8,5.5);
    return exp(-dot(p,p)) * (1. - smoothstep(.015,.31,body.z));
  }

  float silhouette(vec3 p, float softness) {
    vec4 lp = lightMatrix * vec4(p,1.);
    if (lp.w <= 0.) return 0.;
    vec2 uv = (lp.xy / lp.w) * .5 + .5;
    if (any(lessThan(uv, vec2(.01))) || any(greaterThan(uv, vec2(.99)))) return 0.;
    vec2 d = vec2(softness);
    return texture2D(occlusion, uv).r*.32 +
      (texture2D(occlusion, uv+vec2(d.x,0.)).r + texture2D(occlusion, uv-vec2(d.x,0.)).r +
       texture2D(occlusion, uv+vec2(0.,d.y)).r + texture2D(occlusion, uv-vec2(0.,d.y)).r)*.12 +
      (texture2D(occlusion, uv+d).r + texture2D(occlusion, uv-d).r +
       texture2D(occlusion, uv+vec2(d.x,-d.y)).r + texture2D(occlusion, uv+vec2(-d.x,d.y)).r)*.05;
  }

  void main() {
    vec3 n = normalize(surfaceNormal);
    vec2 coords = world.xy + vec2(world.z*.23, world.z*.96);
    float mottles = brush(coords * vec2(3.6,5.2));
    float fine = grain(coords * 92. + vec2(world.z*39.,world.x*36.));
    float broad = brush(coords * vec2(.83,1.45) + 17.);
    vec3 base = max(paint,0.) * (.78 + mottles*.37 + fine*.12);
    float rim = max(0.,dot(n,normalize(vec3(.7,.34,1.))));
    float fill = max(0.,dot(n,normalize(vec3(-.5,-.67,.55))));
    vec3 delta = lamp - world;
    float distance2 = dot(delta,delta);
    vec3 towardLamp = normalize(delta);
    float bounce = max(0.,dot(n,towardLamp));
    float warm = flicker * bounce * 3.35 / (1.22 + distance2*1.17);
    vec3 cold = (vec3(.069,.095,.175) + rim * vec3(.13,.22,.39) + fill * vec3(.042,.075,.117)) * moonlight;
    vec3 rgb = base * (cold + warm * vec3(1.06,.44,.16));

    if (kind == 1.) {
      vec2 wall = vec2(world.x*.263,(world.z-1.71)*.49);
      float oval = exp(-dot(wall,wall)*1.17);
      float upper = smoothstep(3.03,3.72,world.z);
      float foot = 1. - smoothstep(.33,.95,world.z);
      float side = smoothstep(2.3,5.2,abs(world.x));
      float spread = brush(vec2(world.x*2.7,world.z*.8));
      float lime = grain(vec2(world.x*89.,world.z*222.));
      float aged = .81 + broad*.26 + mottles*.12 + spread*.07 + lime*.072;
      float glaze = flicker * oval * (1.-upper*.38) * (1.-foot*.22) * aged;
      vec3 dusk = vec3(.041,.058,.116) * (.77 + broad*.55 + fine*.14) * (1.-foot*.29);
      vec3 plaster = base * vec3(1.37,.74,.32) * glaze;
      plaster += vec3(.16,.054,.011) * warm;
      float pits = smoothstep(.79,.94,grain(vec2(world.x*23.,world.z*46.))) * .075;
      float casting = silhouette(world, .00105 + world.z*.00014);
      vec3 shadow = (vec3(.045,.015,.010) + base*vec3(.038,.017,.018)) * (.73+broad*.29+fine*.13);
      vec4 l=lightMatrix * vec4(world,1.);
      vec3 m=texture2D(occlusion,l.xy/l.w*.5+.5).rgb;
      shadow=mix(shadow,vec3(.31,.035,.012),max(0.,m.r-m.g));
      rgb = mix(dusk+plaster, shadow + dusk*.29, casting*mix(.39,.97,smoothstep(.10,.61,oval)));
      rgb *= (1.-pits)*(1.-side*.22);
      rgb += vec3(.019,.023,.045) * upper;
    }

    if (kind == 2.) {
      float edge = pow(max(0.,1. - abs(dot(n, normalize(cameraPosition-world)))), 3.1);
      float blueRim = edge * smoothstep(-.12,.72, dot(n,normalize(vec3(.55,.56,.77))));
      vec2 fabric = vec2(local.x+local.y*.66,local.z+local.y*.31);
      float nubs = grain(fabric*vec2(111.,235.));
      float silk = .86 + nubs*.18 + grain(fabric*vec2(9.,52.))*.075;
      rgb = base * silk * (cold*1.48 + warm*vec3(1.28,.58,.28)) + blueRim*vec3(.065,.141,.265);
      rgb += base * vec3(.09,.07,.072) * fill;
    }

    if (kind == 3.) {
      float along = 1. / (1. + distance2 * .86);
      float mineral = .86+.17*brush(world.xy*22.)+.16*grain(world.xy*134.);
      rgb += base * (vec3(.040,.080,.155)*(.38+.62*broad) + vec3(.39,.133,.036)*along);
      rgb *= (1. - (contact(feetA)+contact(feetB))*.51) * mineral;
    }

    if (kind == 4.) {
      float crystals = smoothstep(.76,.98,grain(coords * 148.));
      rgb = base * (cold*1.18 + warm*vec3(.91,.40,.20)) + crystals*vec3(.031,.054,.085);
    }

    if (kind == 5.) {
      rgb = base * (.56 + rim*.12) + warm*vec3(.035,.011,.004) + vec3(.014,.019,.043)*broad;
    }

    if (kind == 6.) {
      rgb = vec3(5.3,2.25,.38) * flicker;
    }

    if (kind == 7.) {
      rgb = base * (cold*1.55 + warm*vec3(1.82,.89,.24));
    }

    if (kind != 6.) {
      float recede = smoothstep(3.5,9.,length(vec2(world.x*.81,world.y*.51)));
      rgb = mix(rgb,vec3(.026,.036,.081),recede*.44);
      rgb *= .97 + .07 * hash(gl_FragCoord.xy);
    }
    gl_FragColor = vec4(rgb/(1.+rgb*.38), 1.);
    #include <colorspace_fragment>
  }
`,_3=`
  ${i1}
  uniform vec2 extent;
  void main() {
    vec2 uv = gl_FragCoord.xy/extent;
    vec2 p = vec2((uv.x-.5)*extent.x/extent.y,uv.y);
    float cloud = brush(p*vec2(2.1,16.) + vec2(.3,6.8));
    float d = length(p-vec2(.24,.943));
    float lunar = (1.-smoothstep(.016,.021,d)) * (.69+grain(p*236.)*.31);
    float halo = exp(-d*21.);
    vec3 rgb = mix(vec3(.047,.069,.143), vec3(.009,.018,.054), smoothstep(.30,1.03,uv.y));
    float vapour = smoothstep(.37,.77,cloud) * (1.-smoothstep(.55,1.14,uv.y));
    rgb += vec3(.055,.072,.134) * vapour;
    rgb += vec3(.024,.042,.095)*halo + vec3(.37,.44,.61)*lunar*(1.-vapour*.66);
    rgb += (hash(gl_FragCoord.xy)-.5)*.005;
    gl_FragColor = vec4(rgb,1.);
    #include <colorspace_fragment>
  }
`,b3=`
  varying vec2 uvLocal;
  uniform float pulse, rose;
  void main() {
    vec2 p = (uvLocal-.5)*2.;
    float d = length(p);
    float a = (exp(-d*4.9)*.62 + exp(-d*d*41.)*.76) * (1.-smoothstep(.55,1.,d));
    float flower = 0.;
    if (rose > .5) {
      float angle = atan(p.y,p.x);
      float edge = .245+cos(5.*angle+.3)*.080;
      flower = exp(-pow(abs(d-edge)*42.,2.))*.81 + exp(-d*d*105.)*.9 + (1.-smoothstep(.13,edge+.02,d))*.34;
      a *= .45;
    }
    vec3 color = mix(vec3(1.,.47,.11),vec3(1.,.65,.26),rose);
    gl_FragColor = vec4(color, (a + flower) * pulse);
  }
`,M3=`
  uniform float time, pixelRatio;
  attribute float flake;
  varying float glow, blur, amber;
  void main() {
    vec3 p = position;
    p.z = mod(p.z-time * (.14+flake*.53) + 35., 7.2) - .15;
    p.x += .27*sin(p.y*1.6 + time*(.36+flake*.12)) + .12*sin(p.z*1.3 + p.x*2.);
    vec4 view = modelViewMatrix * vec4(p,1.);
    float space = max(.5,-view.z);
    float close = 1. - smoothstep(1.1,3.8,space);
    glow = (.22+.37*flake) * (1.-smoothstep(11.,17.,space)) * (.70+.45*close);
    blur = close;
    amber = exp(-dot((p-vec3(.05,-1.95,1.))*vec3(1.4,.9,.86),(p-vec3(.05,-1.95,1.))*vec3(1.4,.9,.86)));
    gl_PointSize = clamp((4.+flake*9.) / space + close*4., 1.55, 10.5)*pixelRatio;
    gl_Position = projectionMatrix * view;
  }
`,S3=`
  varying float glow, blur, amber;
  void main() {
    float radius = length((gl_PointCoord-.5)*vec2(1.05,.95));
    float alpha = (1.-smoothstep(.06,.49,radius))*glow;
    vec3 snow = mix(vec3(.63,.76,.98),vec3(.90,.93,.99),blur);
    gl_FragColor = vec4(mix(snow,vec3(1.,.68,.39),amber),alpha);
  }
`,w3=`
  uniform float time,pixelRatio;
  attribute float flake;
  varying float alpha,tint,turn;
  void main() {
    float phase = fract(flake * 13. + time * (.035+flake*.025));
    vec3 p = position;
    p.x -= phase*phase*(1.3+flake*3.6) + .21*sin(phase*17.+flake*12.);
    p.y -= phase*(.3+flake*1.65);
    p.z = mix(p.z,.04,phase) + sin(phase*18.+flake*7.)*.12;
    vec4 view = modelViewMatrix * vec4(p,1.);
    alpha = sin(phase*3.14159)*(.37+flake*.35);
    tint = flake;
    turn = phase*19.+flake*12.;
    gl_PointSize = clamp((20.+21.*flake)/max(1.,-view.z),2.4,11.)*pixelRatio;
    gl_Position = projectionMatrix*view;
  }
`,T3=`
  varying float alpha,tint,turn;
  void main() {
    vec2 uv=gl_PointCoord-.5;
    float c=cos(turn),s=sin(turn);
    vec2 p=mat2(c,-s,s,c)*uv;
    p.x /= .58+.35*abs(cos(turn*1.7));
    float d=length(p*vec2(1.8,1.)+vec2(abs(p.y)*.29,0.));
    float shape=(1.-smoothstep(.31,.46,d))*alpha;
    vec3 ink=mix(vec3(.59,.205,.285),vec3(.95,.438,.452),tint);
    gl_FragColor=vec4(ink*(.88+p.y*.18),shape);
  }
`});function ds(n,e,t,i){for(let s of A3){let r=e[s]??o1,o=t[s]??o1;n[s]=r.map((a,l)=>c0(a,o[l],i))}}function U3(n,e,t){let i=e.vx??0,s=e.vz??0,r=Math.hypot(i,s);if(r<.08||e.dash||e.height)return 0;let o=qi(r/2.8),a=e.action?.angle??e.angle??0,l=(i*Math.cos(a)-s*Math.sin(a))/r,c=(i*Math.sin(a)+s*Math.cos(a))/r,h=.46,d=.34,u=2*d*1.32/h,f=(e.x*i+e.z*s)/(r*u),[m,x]=t;for(let[g,_]of["R","L"].entries()){let w=f+g*.5,b=w-Math.floor(w),M=b<h,v=M?b/h:(b-h)/(1-h),T=d*o*(M?1-2*v:2*qi(v)-1),y=M?0:.135*o*Math.sin(Math.PI*v)**2,A=l*T,R=-c*T,L=(m+x)*(.993-.235*o)-y,F=Math.min(m+x-.001,Math.hypot(A,R,L)),X=Math.PI-Math.acos((m**2+x**2-F**2)/(2*m*x)),k=Math.atan2(-A,L),G=Math.atan2(R,Math.hypot(A,L))-Math.atan2(x*Math.sin(X),m+x*Math.cos(X));n[`hip_${_}`]=[G,k,0],n[`knee_${_}`]=[X,0,0]}let p=Math.sin(f*2*Math.PI)*o;return n.chest[0]+=.12*c*o,n.chest[1]+=.1*l*o,n.chest[2]-=.11*p,n.hem[0]-=(.09+.17*Math.abs(p))*o,n.hem[1]+=.14*l*o-.1*p,n.shoulder_R[0]+=.075*p,n.shoulder_L[0]-=.34*p,n.elbow_L[0]-=.18*o,o}function N3(n,e,t,i){let{key:s,age:r,wind:o,recovery:a}=t.action,l=t.kind==="breaker",c=s==="slash"&&!l,h=s==="spell"&&!l,d=s==="slash"&&l,u=s!=="fire"&&l,f=c||h?i.guard:u?L3:R3,m=c?i.guard:h?{...i.thrust,...D3}:u?l1:P3,x=c||h?i.guard:u?l1:I3,p=r/o,g=(r-o)/a;r<o?d&&r<4?ds(n,e,a1,qi(r/4)):d&&p<.7?ds(n,a1,f,qi((r-4)/(o*.7-4))):!d&&p<.67?ds(n,e,f,qi(p/(c?.24:.56))):ds(n,f,m,qi((p-(d?.7:.67))/(d?.3:.33))):g<.3?ds(n,m,x,qi(g/.3)):ds(n,x,e,qi((g-.3)/.7))}function a0([n,e,t],[i,s,r]){let o=Math.sin(i),a=Math.cos(i),l=Math.sin(s),c=Math.cos(s),h=Math.sin(r),d=Math.cos(r),u=e*a-t*o,f=e*o+t*a,m=n*c+f*l;return[m*d-u*h,m*h+u*d,f*c-n*l]}function l0([n,e,t],[i,s,r]){let o=Math.sin(i),a=Math.cos(i),l=Math.sin(s),c=Math.cos(s),h=Math.sin(r),d=Math.cos(r),u=n*d+e*h,f=e*d-n*h,m=u*l+t*c;return[u*c-t*l,f*a+m*o,m*a-f*o]}function k3(n,[e,t,i],s){let r=-1/0;for(let o of["R","L"]){let a=n[`hip_${o}`],l=n[`knee_${o}`],[c,h,d]=a0([0,0,-t],l),u=a0([c,h,d-e],a);u[0]+=o==="R"?-i:i;let f=-a0(u,n.hips)[2];r=Math.max(r,f-e-t);let[m,x,p]=l0(l0(l0([0,0,1],n.hips),a),l),g=n[`foot_${o}`];g[0]=c0(Math.atan2(-x,Math.hypot(m,p)),.13,s),g[1]=c0(Math.atan2(m,p),0,s)}return r*(1-s)}function c1(n,e,t){let i={};ds(i,{...t.rest,...E3},{},0);let s=n.kind==="breaker"?[.3,.27,.1155]:[.291,.2619,.0945],r=U3(i,n,s),o={};if(n.action)N3(o,i,n,t);else if(n.dash){let d=qi(n.dash/.12);ds(o,i,{...t.yield,...C3},d),o.chest[0]+=.32*d,o.hip_R[0]-=.4*d,o.knee_R[0]+=.38*d}else n.guard?ds(o,i,t.guard,qi(n.guard/.12)):ds(o,i,i,0);let a=qi((n.height??0)/.72),l=h0((n.hit??0)/.18),c=h0((n.stun??0)/.28),h=Math.sin(e*3.2+(n.seat??0)*1.9)*(1-r*.6);o.chest[0]+=h*.017-l*.21,o.chest[1]+=l*.14,o.head[0]+=h*.01-l*.14,o.shoulder_R[0]-=l*.12,o.shoulder_L[1]-=l*.26,o.hem[0]-=.21*a;for(let d of["R","L"])o[`hip_${d}`][0]-=c*.1+a*(d==="R"?.35:.16),o[`knee_${d}`][0]+=c*.22+a*(d==="R"?.42:.68);if(o.hipOffset=k3(o,s,a),n.kind!=="breaker"){let d=n.action?.angle??n.angle??0,u=(n.vx??0)/6.25,f=(n.vz??0)/6.25,m=u*Math.sin(d)+f*Math.cos(d),x=u*Math.cos(d)-f*Math.sin(d),p=Math.sin(e*8)*(.035+.075*r);o.hair_ribbons=[.3*m+p,.28*x,-.36*o.chest[2]],o.sash_tails=[.25*m-.6*p,.21*x,-.3*o.hips[2]]}return o}var A3,o1,c0,h0,qi,Os,E3,C3,R3,P3,I3,a1,L3,l1,D3,h1=at(()=>{A3=["hips","chest","head","hem","shoulder_R","elbow_R","hand_R","hip_R","knee_R","foot_R","shoulder_L","elbow_L","hand_L","hip_L","knee_L","foot_L","sword"],o1=[0,0,0],c0=(n,e,t)=>n+(e-n)*t,h0=n=>Math.max(0,Math.min(1,n)),qi=n=>{let e=h0(n);return e*e*(3-2*e)},Os=n=>Object.fromEntries(Object.entries(n).map(([e,t])=>[e,t.map(i=>i*Math.PI/180)])),E3=Os({shoulder_R:[-6,12,-7],elbow_R:[-32,0,0],sword:[153,0,0],hip_R:[-8,0,0],knee_R:[12,0,0],hip_L:[-5,0,0],knee_L:[9,0,0]}),C3=Os({sword:[97,0,0]}),R3=Os({hips:[0,0,-15],chest:[8,0,-39],head:[-7,0,37],hem:[-8,0,7],hip_R:[-12,0,-7],knee_R:[30,0,0],hip_L:[-23,0,6],knee_L:[26,0,0],shoulder_R:[-61,15,-37],elbow_R:[-30,0,0],sword:[178,0,0],shoulder_L:[-31,-7,8],elbow_L:[-49,0,0]}),P3=Os({hips:[0,0,3],chest:[12,0,7],head:[-11,0,-8],hem:[-20,3,-6],hip_R:[-33,0,-5],knee_R:[47,0,0],hip_L:[16,0,5],knee_L:[13,0,0],shoulder_R:[-82,7,-16],elbow_R:[-10,0,0],sword:[173,0,0],shoulder_L:[-32,-5,9],elbow_L:[-57,0,0]}),I3=Os({hips:[0,0,19],chest:[14,0,43],head:[-12,0,-48],hem:[-15,5,-13],hip_R:[-30,0,-8],knee_R:[44,0,0],hip_L:[4,0,11],knee_L:[20,0,0],shoulder_R:[-65,-8,17],elbow_R:[-27,0,0],sword:[168,0,0],shoulder_L:[-28,-12,8],elbow_L:[-60,0,0]}),a1=Os({hips:[0,0,-5],chest:[18,0,-13],head:[-14,0,13],hem:[-24,0,0],hip_R:[-34,0,0],knee_R:[62,0,0],hip_L:[-28,0,0],knee_L:[59,0,0],shoulder_R:[-76,9,-10],elbow_R:[-52,0,0],sword:[148,0,0],shoulder_L:[-32,-17,10],elbow_L:[-60,0,0]}),L3=Os({hips:[0,0,-8],chest:[-10,0,-12],head:[8,0,14],hem:[-10,0,3],hip_R:[-27,0,2],knee_R:[41,0,0],hip_L:[-22,0,-3],knee_L:[50,0,0],shoulder_R:[-155,12,-3],elbow_R:[-21,0,0],sword:[164,0,0],shoulder_L:[-54,-27,6],elbow_L:[-50,0,0]}),l1=Os({hips:[3,0,-4],chest:[32,0,5],head:[-19,0,-2],hem:[-28,0,-4],hip_R:[-42,0,3],knee_R:[68,0,0],hip_L:[-13,0,-5],knee_L:[34,0,0],shoulder_R:[-53,7,3],elbow_R:[-7,0,0],sword:[136,0,0],shoulder_L:[-12,-29,5],elbow_L:[-49,0,0]}),D3=Os({hips:[5,0,-9],chest:[12,0,-10],head:[-14,0,16],hip_R:[-40,0,4],knee_R:[49,0,0],hip_L:[28,0,-6],knee_L:[5,0,0],shoulder_R:[-100,4,17],elbow_R:[-6,0,0],sword:[176,0,0],shoulder_L:[36,-25,0],elbow_L:[-24,0,0]})});function u1(n,e,t){let[i,s]=n,r=t.at==null?0:Math.max(0,e-t.at),o=t.verdict==="duet",a=Vt((e-72)/(Rt.open-72)),l=Vt(r/27),c=Bu(e,Rt.first,19),h=Bu(e,Rt.second,18),d=Math.sin(e*.08)*(1-a),u=a*(1-Vt(r/19)),f=o?Vt(r/25):0,m=o?0:Bu(r,21,19),x=(c+m+(1-c-m)*.45*u)*(1-f),p=h+Bu(r,22,18),g=p+(1-p)*.45*u,_=Vt((e-86)/15)*(1-g)*Vt(r/35),w=s.hit*.98,b=1.18682389;return[[i.x*.49-.29*u,-.14-.2*l,i.height,b+.3*c-.24*h+.36*u+(o?-.93:.62)*l+.03*d,0,1-x-f,x,f,0],[s.x*.55+.24*u,.2+.19*s.hit,s.height,-b-.29*h-.66*u+2*Math.PI*Vt(r/45)-.13*l-.03*d,0,1-g-_,g,_*w,_*(1-w)]]}var Bu,f1=at(()=>{Mo();Bu=(n,e,t)=>Vt(1-Math.abs(n-e)/t)});function O3(n,e){if(!Array.isArray(n?.stage))throw new Error("Invalid art stage");let t={...n,stage:n.stage.map(e)};for(let i of["actors","props"])Object.hasOwn(n,i)&&(t[i]=Object.fromEntries(Object.entries(n[i]).map(([s,r])=>[s,r.map(e)])));return t}function B3(n,e,t,i,s,r){let o=r===2?65535:4294967295,a=0;for(let l=0;l<e;l++){let c=0;for(let h=0;h<r;h++)c|=n[l+h*e]<<h*8;a=(a+c&o)>>>0,t[l*9+i]=s+a/2048}}function z3(n,e,t,i,s){for(let r=0;r<s;r++){let o=r*9;for(let a=0;a<3;a++){let l=n[a][r],c=e[a][r]|(t[r]>>>a&1)<<8;i[o+a+3]=(l>127?l-256:l)/127,i[o+a+6]=c/511}}}function V3(n,e,t){let i=t>65536?new Uint32Array(e):new Uint16Array(e),s=0,r=0;for(let o=0;o<e;o++){let a=0;for(let h=1;;h*=128){if(r>=n.length||h>128**4)throw new Error("Invalid art index encoding");let d=n[r++];if(a+=(d&127)*h,d<128)break}let l=a%2?-(a+1)/2:a/2,c=s+l;if(c<0||c>=t||c>4294967295)throw new Error("Art index is out of range");i[o]=c,s=c}if(r!==n.length)throw new Error("Unexpected art index data");return i}function d1(n){if(!(n instanceof Uint8Array)||n.length<12)throw new Error("Truncated art header");if(String.fromCharCode(...n.subarray(0,4))!==F3)throw new Error("Invalid art header");let e=new DataView(n.buffer,n.byteOffset,12),t=e.getUint32(4,!0);if(t!==1)throw new Error(`Unsupported art format version ${t}`);let i=12,s=l=>{let c=i;if(i+=l,i>n.length)throw new Error("Truncated art data");return n.subarray(c,i)},r=s(e.getUint32(8,!0)),o=JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(r)),a=O3(o,l=>{let[c,h]=l.vertices,[d,u]=l.indices;if(!Number.isSafeInteger(c)||c<0||!Number.isSafeInteger(d)||d<0||d%3!==0||!Number.isSafeInteger(u)||u<d||u>d*5||!Array.isArray(h)||h.length!==3||h.some(w=>!Array.isArray(w)||!Number.isFinite(w[0])||![2,4].includes(w[1])))throw new Error("Invalid art mesh metadata");let f=h.map(([,w])=>s(c*w)),m=[s(c),s(c),s(c)],x=[s(c),s(c),s(c)],p=s(c),g=s(u),_=new Float32Array(c*9);return h.forEach(([w,b],M)=>B3(f[M],c,_,M,w,b)),z3(m,x,p,_,c),{...l,vertices:_,indices:V3(g,d,c)}});if(i!==n.length)throw new Error("Unexpected trailing art data");return a}var F3,p1=at(()=>{F3="WSPK"});async function g1(n,e){let t=e?new Response(Uint8Array.from(atob(e),s=>s.charCodeAt(0))):await fetch("./changan/court.bin",{signal:n});if(!t.ok)throw Error("Missing court asset");let i=t.body.pipeThrough(new DecompressionStream("gzip"));return d1(new Uint8Array(await new Response(i).arrayBuffer()))}function m1(n,e,t){let i=new ct;return i.rotation.x=-Math.PI/2,i.scale.setScalar(t),i.add(e),n.add(i),i}function G3(n,e){let t=new Rn({vertexColors:!0,roughness:.89,side:Tt}),i=new _t({color:16772505}),s=Ou(e,t,i),r=m1(n,s.root,1.14);r.position.set(7.22,0,-.89),s.root.rotation.z=-1.03;let o=new Map;function a(c){if(!o.has(c)){let h=ro(e.actors[c],t);h.anchor=m1(n,h.root,1.32),h.hips=h.joints.get("hips").position.z,o.set(c,h)}return o.get(c)}function l(c,h,d){let u=a(c),f=c1(h,d,e.poses);u.anchor.visible=!0,u.anchor.position.set(h.x,h.height,h.z);let m=h.action?.angle??h.angle;u.root.rotation.z=m;for(let[x,p]of u.joints)f[x]&&p.rotation.set(...f[x]);return u.joints.get("hips").position.z=u.hips+f.hipOffset,f.hair_ribbons||Fu(u.joints,d,m,h.action?.age?1:0),ql(u.blade,c==="you"?1.23:c==="ayan"?1.01:1.08,"y"),u}return{place(c,h,d,u=!1){r.visible=!1;for(let f of o.values())f.anchor.visible=!1;l("you",c[0],h),u||l(d?"ayan":"aling",c[1],h)},audience(c,h){r.visible=h,h&&s.move(c)},tip(c,h,d){let f=a(h===0?"you":c?"ayan":"aling").blade.localToWorld(new O(0,0,h===0?1.23:c?1.01:1.08)).project(d);return[(f.x+1)*800,(1-f.y)*450]}}}function x1(n,e,t,i,s,r,o){let a=n.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!0,powerPreference:"low-power"});if(!a||!e)return null;let l=new gr({canvas:n,context:a,alpha:!0,antialias:!0});l.autoClear=!1;let c=new ss,h=t(i,s,r/i),d=t(86,544,0),u=new Ns(16770492,2.1),f=new Ns(12836095,2.45);u.position.set(3,5,6),f.position.set(-3,4,-6),c.add(u,f,new Kr(16772559,12494498,1.23));let m=G3(c,e),x=new Ft({uniforms:{tone:{value:new Kt}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec4 tone; void main(){gl_FragColor=tone;}",side:Tt}),p=null,g=0;function _(){let w=Math.round(Math.min(1616,Math.max(864,innerWidth*devicePixelRatio))/16)*16;g!==w&&l.setSize(w,w*9/16,!1),g=w}return _(),window.addEventListener("resize",_),{normal(w,b,M,v){l.clear(),c.overrideMaterial=x,l.setScissorTest(!0),l.setScissor(.13*g,.379*g*9/16,.74*g,.345*g*9/16),M&&(m.place([M],b,v,!0),x.uniforms.tone.value.set(.19,.06,.014,.36),l.render(c,d),l.clearDepth()),m.place(w,b,v),x.uniforms.tone.value.set(.079,.031,.025,v?.89:.74),l.render(c,d),l.setScissorTest(!1),l.clearDepth(),c.overrideMaterial=null,m.audience(b,!v),l.render(c,h)},tip(w,b){return m.tip(b,w,h)},perform(w,b,M){p??=s1(n,e,l);let{tick:v,actors:T}=w.state,y=w.dance,A=u1(T,v,y),R=y.at==null?0:Math.max(0,v-y.at),L=Vt((R-(y.verdict==="solo"?7:33))/23);return p.draw(A,A,0,M?0:b,{idle:!w.started,wideIdle:!w.started,shadowOnly:!!w.wallOnly,signal:v>=Rt.open&&v<Rt.close&&!y.verdict,overstep:w.wallOnly&&y.verdict==="solo",rise:L,gather:w.wallOnly||M?0:Vt((v-52)/45)*(1-Vt(R/40)),applause:y.verdict==="duet"?L:0}),p},imprint(w,b){let M=b.findIndex(([y])=>y.action&&y.action.age===y.action.wind),v=M>=0?M:Math.min(b.length-1,o+21),T=b[v].map((y,A)=>({...y,x:A?2.1:-2.1,height:0}));m.place(T,v/50,!0),c.overrideMaterial=x,x.uniforms.tone.value.set(.026,.024,.019,.9),l.clear(),l.render(c,d),w.drawImage(n,350,210,900,506),c.overrideMaterial=null},dispose(){window.removeEventListener("resize",_),p?.dispose(),Xl(c),x.dispose(),l.dispose()}}}var u0=at(()=>{Yn();r1();o0();h1();f1();Mo();p1()});function Vu(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,"rgba(255,248,191,"+s+")"),r.addColorStop(.55,"rgba(255,197,80,"+s*.55+")"),r.addColorStop(1,"#ffbd5f00"),n.fillStyle=r,n.fillRect(e-i,t-i,2*i,2*i)}function f0(n,e,t,i,s){n.save(),n.translate(e,t),n.rotate(i),n.scale(s,s),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(-26,-16,-5,-37,0,-28),n.bezierCurveTo(12,-40,22,-14,0,0),n.fill(),n.restore()}function v1(n,e,t,i){let s=e.state.tick,{at:r,verdict:o}=e.dance,a=Vt((s-87)/14),l=r==null?-1:s-r,c=a*(1-Vt((l-18)/66)),h=800+e.state.actors[1].x*86;if(n.save(),n.fillStyle=e.wallOnly?"#060917b5":"#070d2138",n.fillRect(0,0,1600,900),n.save(),n.beginPath(),n.rect(210,249,1180,311),n.clip(),Vu(n,800,439,780,e.wallOnly?.58:.23),c>0&&Vu(n,h,430,322,(o==="solo"?.28:.72)*c),n.restore(),!e.wallOnly){let d=800+e.state.actors[1].x*91;if(n.save(),n.translate(d,670),n.scale(1,.31),Vu(n,0,0,263,.3+c*.65),c>0){n.globalAlpha=c,n.lineWidth=5,n.strokeStyle="#ffe391",n.beginPath(),n.arc(0,0,92+55*a,0,Math.PI*2),n.stroke(),n.fillStyle="#fff2b5";for(let u=0;u<8;u++)f0(n,0,0,u*Math.PI/4,3.6)}n.restore()}if(e.wallOnly){let d=n.createLinearGradient(0,532,0,734);d.addColorStop(0,"#040a1200"),d.addColorStop(1,"#040a12f5"),n.fillStyle=d,n.fillRect(0,532,1600,368)}n.restore()}function zu(n,e,t,i,s,r,o){s<0||s>=1||(n.save(),n.translate(e,t),n.scale(o?-1:1,.63),n.rotate(-.28),n.globalAlpha=Math.sin(Math.PI*s),n.beginPath(),n.arc(0,0,i,-2.5+s*1.75,-2.28+s*3.9),n.arc(0,0,i-17,-2.28+s*3.9,-2.5+s*1.75,!0),n.closePath(),n.fillStyle=r,n.shadowBlur=17,n.shadowColor=r,n.fill(),n.beginPath(),n.arc(0,0,i+8,-2.6+s*1.75,-2.3+s*3.9),n.lineWidth=2,n.strokeStyle="#fffcde",n.stroke(),n.restore())}function y1(n,e,t){let{tick:i,actors:s}=e.state,{at:r,verdict:o}=e.dance,a=r==null?-1:i-r,l=d=>800+s[d].x*(e.wallOnly?86:91),c=d=>e.wallOnly?455:602+s[d].z*35,h=i>=Rt.open&&a<0;if(n.save(),t||(zu(n,l(0),c(0),210,(i-14)/22,"#ffbc59",!1),zu(n,l(1),c(1),176,(i-52)/23,"#fffee2",!0),o==="solo"&&zu(n,l(0),c(0),239,(a-3)/31,"#fb7141",!1),o==="duet"&&zu(n,l(1),c(1)-10,233,(a-15)/35,"#ffdf87",!0)),h){n.save(),n.translate(l(1)-114,c(1)-(e.wallOnly?59:165)),Vu(n,0,0,65,.6),n.fillStyle="#fff6bc",n.shadowColor="#ff9007",n.shadowBlur=8;for(let d=0;d<5;d++)f0(n,0,0,d*2*Math.PI/5,1.2);n.beginPath(),n.fillStyle="#b73118",n.arc(0,0,7,0,Math.PI*2),n.fill(),n.restore()}if(!t&&a>0&&o==="duet")for(let d=0;d<52;d++){let u=(a-d%10)/82;if(u<=0||u>=1)continue;let f=d*2.4,m=100+12*(d%14);n.globalAlpha=Math.sin(Math.PI*u),n.fillStyle=d%3?"#fff3c3":"#fc8366",f0(n,800+Math.sin(f)*m*Math.sqrt(u)*2,c(1)+Math.cos(f)*m*u-340*Math.sin(u*2.85)+u*102,f+u*7,.16+.18*(d%3))}n.restore()}var _1=at(()=>{Mo()});function H3(n,e,t){let i=new as(-800/n,800/n,e/n,(e-900)/n,.1,80);return i.position.set(0,30*t,30*Math.sqrt(1-t**2)),i.lookAt(0,0,0),i}function Zn(n,e,t,i,s,r,o,a=3){n.beginPath(),n.ellipse(e,t,i,s,0,0,2*Math.PI),r&&(n.fillStyle=r,n.fill()),o&&(n.lineWidth=a,n.strokeStyle=o,n.stroke())}function M1(n,e,t,i,s="#ffe9b8",r=24){n.save(),n.font="bold "+r+'px "Songti SC",serif',n.textAlign="center",n.textBaseline="middle";let o=n.measureText(e).width+30;n.fillStyle="#14151aeb",n.beginPath(),n.roundRect(t-o/2,i-r*.79,o,r*1.58,6),n.fill(),n.fillStyle=s,n.fillText(e,t,i+1),n.restore()}function b1(n,e,t,i,s,r){let o=oo(e),a=Yl(t);Zn(n,o,a,i*Yi,i*xr,s+"42",s,4),Zn(n,o,a,i*Yi-9,i*xr-5,null,s,1),M1(n,r,o,a-66,s)}function W3(n,e,t,i){if(n.save(),e==="borrow"){n.translate(138,640),n.strokeStyle="#512918",n.lineWidth=7;for(let s of[-48,52]){Zn(n,s,12,26,34,"#251b18aa","#291915",6);for(let r=0;r<4;r++)n.beginPath(),n.moveTo(s-24*Math.sin(r*.79),12-31*Math.cos(r*.79)),n.lineTo(s+24*Math.sin(r*.79),12+31*Math.cos(r*.79)),n.stroke()}n.fillStyle="#442317",n.fillRect(-74,-25,162,18),n.fillRect(-78,-117,10,104),n.fillRect(68,-117,10,104),n.fillStyle="#91603e",n.fillRect(-87,-124,172,11),n.fillRect(-88,-52,185,17),n.fillStyle="#dadce1",n.fillRect(-84,-127,164,5),n.translate(-138,-640)}if(i&&e==="borrow"){n.restore();return}n.translate(e==="borrow"?1377:800,e==="borrow"?645:810),n.fillStyle="#211b1b",n.fillRect(-28,0,56,7),n.shadowColor="#ffc953",n.shadowBlur=23+4*Math.sin(t*3),Zn(n,0,-27,23,29,"#ffd973","#94451f",4),Zn(n,0,-26,14,22,"#fff8bc"),n.shadowBlur=0,n.fillStyle="#6c2a14",n.fillRect(-17,-58,34,9),n.fillRect(-19,-7,38,8),n.restore()}function X3(n,e){n.save(),n.translate(1460+(e?36:0),658),n.fillStyle="#371b1c",n.fillRect(-38,0,82,11),n.fillRect(-32,8,10,49),n.fillRect(25,8,10,49),n.translate(0,e?-26:0),e&&(n.fillStyle="#4a2825",n.fillRect(-55,35,66,41));let t=(i,s)=>{n.fillStyle=s,n.fill(new Path2D(i))};t("M-20 -47 Q8 -84 25 -51 L39 3 Q12 11 -24 4 L-45 51 L-79 50 Q-73 5 -55 -13Z","#633443"),t("M-20 -48 L-46 -12 L-11 -26 L-35 4 L-61 -7Z","#bb6743"),Zn(n,-7,-78,21,23,"#f2aa73"),Zn(n,4,-86,23,19,"#2b1b22"),Zn(n,14,-105,15,13,"#2b1b22"),n.fillStyle="#efbf74",n.fillRect(-1,-102,36,3),t("M-18 -92 Q-21 -78 -26 -75 L-23 -68 L-7 -61 L-11 -82Z","#edad76"),t("M-17 -54 Q-35 -26 -37 6 L-14 2 L-2 -56Z","#b55f3b"),t("M11 -54 Q34 -33 39 0 Q10 -6 5 3 L-14 -2Z","#793740"),t("M-8 -47 L-45 -23 L-31 -26 L-53 -14 L-22 -11 L6 -26Z","#f0af69"),t("M-60 41 L-25 8 L-5 2 L-23 45Z","#893d34"),Zn(n,-20,-76,1.7,1.2,"#472522"),n.restore()}function d0(n,e,t,i,s=!1){n.save(),n.translate(i?800+e.x*86:oo(e.x),i?544-e.height*86:Yl(e.z)-e.height*82),n.scale(Math.sin(e.angle)<0?-1:1,1);let r=s?"#962e19e6":i?"#3c1f1bdc":t?"#145669":"#882e1c";n.fillStyle=r,n.fill(new Path2D("M-18 -132 Q0 -144 20 -125 L39 -37 L-50 -37 Z M-17 -39L-40 -2H-18L0 -39L23 0H42L13 -46Z")),Zn(n,3,-150,20,25,r),Zn(n,-6,-175,10,10,r),n.translate(12,-77),n.rotate(e.action?Math.min(e.action.age/e.action.wind,1)*1.3-1.2:-.64),n.fillStyle=i?r:p0[t],n.fillRect(0,-6,111,9),n.restore()}function q3(n,e,t){let[i,s]=t;if(e.kind==="borrow"){b1(n,-5.25,0,.84,"#ccd9ea","\u706F\u8F66"),b1(n,5.25,0,.84,"#ffe28e","\u9488\u7EBF\u706F");return}if(!e.evaded&&e.state.tick<=Uo+21){let r=ke(s,"spell"),o=oo(2.55-r.reach),a=r.width*xr;n.fillStyle="#d94227a3",n.fillRect(o,Bs-a,r.reach*Yi,2*a),n.strokeStyle="#ffc7a3",n.lineWidth=3,n.strokeRect(o,Bs-a,r.reach*Yi,2*a);let l=Math.min(1,e.state.tick/(Uo+21));n.fillStyle="#ffab506b",n.fillRect(oo(2.55)-l*r.reach*Yi,Bs-a,l*r.reach*Yi,2*a);for(let c=0;c<6;c++){let h=o+35+c*90;n.beginPath(),n.moveTo(h+15,Bs-11),n.lineTo(h,Bs),n.lineTo(h+15,Bs+11),n.stroke()}}else e.kind==="gift"&&e.evaded&&Zn(n,oo(s.x),Yl(s.z),Yi*Lc,xr*Lc,"#f7cc6d41","#ffe6a7");if(e.kind==="spar"&&e.evaded&&!e.focus){let r=ke(i,"fire");n.save(),n.translate(oo(i.x),Yl(i.z)),n.scale(Yi,xr),n.beginPath(),n.moveTo(0,0),n.arc(0,0,r.reach,Math.PI/2-i.angle-r.arc,Math.PI/2-i.angle+r.arc),n.closePath(),n.fillStyle="#ffc05755",n.fill(),n.lineWidth=.035,n.strokeStyle="#ffe798",n.stroke(),n.restore()}}function S1(n,e,t,i){let s=i&&x1(n,i,H3,Yi,Bs,xr,Uo);n.addEventListener("webglcontextlost",()=>{s?.dispose(),s=null,n.style.opacity="0",n.parentElement.closest("main").dataset.detail="lite"},{once:!0});let r=e.getContext("2d"),o=t.getContext("2d"),a=()=>n.getBoundingClientRect(),l=[[],[]],c=null,h=-1,d=!1;function u(f,m,x){if(!(va||x))for(let p=0;p<2;p++){let g=l[p];if(f!==h){let _=m(p);for(g.push({xy:_,tick:f});g.length&&(g[0].tick<f-8||g.length>9);)g.shift()}if(!(g.length<2)){o.save(),o.lineCap="round",o.shadowBlur=9,o.shadowColor=p?"#ffe4ad":"#ffa94b",o.strokeStyle=p?"#fff9c4":"#ffca75";for(let _=1;_<g.length;_++){let w=g[_-1].xy,b=g[_].xy,M=Math.hypot(b[0]-w[0],b[1]-w[1]);if(M<2||M>325)continue;let v=_/g.length;o.lineWidth=1+5*v,o.globalAlpha=Math.min(1,M/22)*v*.9,o.beginPath(),o.moveTo(...w),o.lineTo(...b),o.stroke()}o.restore()}}}return{detailed:!!s,target(f,m){let x=a();return{x:Fs.clamp(((f-x.left)*1600/x.width-800)/Yi,-No.x,No.x),z:Fs.clamp(((m-x.top)*900/x.height-Bs)/xr,-No.z,No.z)}},draw(f,m,x,p=!0){let{state:g,kind:_}=f,w=g.actors,b=["ink","gift"].includes(_);if(r.clearRect(0,0,1600,900),o.clearRect(0,0,1600,900),(c!==_||g.tick<h||!!f.wallOnly!==d)&&(l.forEach(v=>v.length=0),h=-1,c=_,d=!!f.wallOnly),f.dance&&s){let v=s.perform(f,m,va);if(u(g.tick,v.projectTip,f.wallOnly),!va&&!f.wallOnly&&f.dance.verdict==="duet"){let T=g.tick-f.dance.at;if(T>0&&T<76){let y=v.projectTip(1);o.save();for(let A=0;A<36;A++){let R=(T-A%8)/70;if(R<=0||R>=1)continue;let L=A*2.4,F=35+13*(A%13),X=y[0]*(1-R)+800*R+Math.cos(L)*F*Math.sqrt(R)*2.4,k=y[1]*(1-R)+570*R+Math.sin(L)*F*R-100*Math.sin(R*2.9);o.globalAlpha=Math.sin(R*Math.PI)*.85,o.beginPath(),o.ellipse(X,k,3+A%4,1.7+A%3,L+4*R,0,Math.PI*2),o.fillStyle=A%4?"#fff7c5":"#fb866b",o.fill()}o.restore()}}h=g.tick;return}let M=x?.[Math.min(x.length-1,g.tick)]?.[0];if(b&&cf(r,x||f.record,x?f.record:null,g.tick+1),f.dance?v1(r,f,m,va):p&&q3(r,f,w),!b&&!f.wallOnly&&(s||X3(r,f.dance?.verdict==="solo"&&g.tick>f.dance.at+15),W3(r,_,m,!!s)),w.forEach((v,T)=>{let y=oo(v.x),A=Yl(v.z);if(f.wallOnly){s||d0(r,v,T,!0,T===0&&f.dance.verdict==="solo");return}if(Zn(r,y,A,52,17,"#130c15a8",p0[T]),v.guard&&Zn(r,y,A-84,92,106,"#56ffe431","#bbfff2",4),!f.dance&&v.hit&&Zn(o,y,A-84,64,61,"#fff2ab33","#ffe7b5"),!f.dance&&!s&&v.action?.key==="fire"){let R=v.action.age/v.action.wind;o.save(),o.translate(y,A-86),o.scale(1,.53),o.rotate(Math.PI/2-v.action.angle),o.beginPath(),o.arc(0,0,T?118:175,Math.min(R,1.35)*2.5-2.37,Math.min(R,1.35)*2.5-.92),o.strokeStyle=T?"#a9fff7cc":"#fff2cbda",o.lineWidth=6,o.stroke(),o.restore()}s||(d0(r,v,T,!0),d0(r,v,T,!1)),!f.dance&&p&&!f.started&&M1(o,T?b?"\u963F\u781A":"\u963F\u7EEB":"\u4F60",y,A+43,p0[T],23)}),s&&(s.normal(w,m,M,b),u(g.tick,v=>s.tip(v,b),f.wallOnly)),h=g.tick,f.dance&&y1(o,f,va),!va)for(let v=0;v<104;v++){let T=(v*179+m*(8+v%23)+Math.sin(v+m)*12)%1600,y=(v*v*71+m*(26+v%57))%900;Zn(o,T,y,1+v%3,1+v%3,"#fff8eaa1")}},imprint:s?.imprint,dispose(){s?.dispose()}}}var Yi,xr,Bs,oo,Yl,p0,va,w1=at(()=>{_1();hf();Yn();u0();Jn();Rf();Yi=91,xr=35,Bs=690,oo=n=>800+n*Yi,Yl=n=>Bs+n*xr,p0=["#ffce7c","#a0fcfb"],va=matchMedia("(prefers-reduced-motion: reduce)").matches});function T1(n,e){let t=n==="snow";return'<button data-act="close" aria-label="\u5173\u95ED\u672D\u8BB0">\u6536\u8D77\u3000\xD7</button><div class="ribbon">\u957F\u5B89\u591C\u8BDD\u3000/\u3000\u5377\u65C1\u5C0F\u8BB0</div><h2>\u706F\u4E0B\u672D\u8BB0</h2><p class="fiction">'+(t?"\u963F\u7EEB\u4E00\u5BB6\u3001\u821E\u8C31\u3001\u6765\u4FE1\u548C\u5C0F\u9662\u5408\u821E\uFF0C\u90FD\u662F\u8FD9\u56DE\u65B0\u7F16\u7684\u6545\u4E8B\u3002\u53F2\u4E66\u7559\u4E0B\u7684\u662F\u4E00\u573A\u96EA\u548C\u6539\u671F\u7684\u6D88\u606F\u3002":"\u963F\u781A\u4E0E\u7236\u4EB2\u3001\u7AF9\u7247\u5251\u5F71\u548C\u534A\u5E45\u65E7\u753B\u5747\u5C5E\u865A\u6784\u3002\u7ED9\u6211\u4EEC\u7075\u611F\u7684\uFF0C\u662F\u6D1B\u9633\u4E00\u573A\u5251\u821E\u3002")+"</p>"+(t?Y3:Z3).map(([i,s,r,o,a,l])=>"<article><h3>"+i+"</h3><p>"+s+'</p><a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/'+o+'">'+r+" \u2197</a> "+(a?'<a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/'+l+'">'+a+" \u2197</a>":"")+"</article>").join("")+(e?'<article><h3>\u518D\u542C\u4E00\u5219\u3000\xB7\u3000\u9694\u5899\u542C\u68CB</h3><p>\u68CB\u624B\u738B\u79EF\u85AA\u501F\u5BBF\u65F6\uFF0C\u542C\u4E00\u5BF9\u5A46\u5AB3\u5728\u9ED1\u6697\u4E2D\u9694\u5899\u62A5\u68CB\u3002\u7B2C\u4E8C\u5929\u4ED6\u6446\u56DE\u68CB\u76D8\uFF0C\u624D\u53D1\u73B0\u81EA\u5DF1\u8BB0\u4F4F\u4E86\u6BCF\u4E00\u6B65\uFF0C\u5374\u6CA1\u770B\u61C2\u5979\u4EEC\u7684\u7528\u610F\u3002\u300A\u96C6\u5F02\u8BB0\u300B\u53C8\u7ED9\u8FD9\u8D9F\u5947\u9047\u6DFB\u4E86\u4E00\u7B14\u3002\u4ED6\u8F9E\u522B\u540E\u56DE\u5934\uFF0C\u8FDE\u90A3\u95F4\u5C4B\u5B50\u90FD\u4E0D\u89C1\u4E86\u3002</p><a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/\u5510\u570B\u53F2\u88DC_%28\u56DB\u5EAB\u5168\u66F8\u672C%29/\u5377\u4E0A">\u5510\u56FD\u53F2\u8865 \u2197</a> <a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/\u592A\u5E73\u5EE3\u8A18/\u5377\u7B2C228">\u592A\u5E73\u5E7F\u8BB0 \u2197</a></article>':"")}var Y3,Z3,A1=at(()=>{Y3=[["\u5927\u96EA\u505C\u4E86\u8C01\u7684\u706F\uFF1F","\u5F00\u5143\u4E8C\u5341\u516B\u5E74\uFF08740\uFF09\u6B63\u6708\u671B\uFF0C\u697C\u524D\u5BB4\u706F\u56E0\u96EA\u544A\u7F62\uFF0C\u4F20\u4EE4\u6539\u5728\u4E8C\u6708\u671B\u591C\u3002\u300A\u65E7\u5510\u4E66\u300B\u4E0E\u300A\u5510\u4F1A\u8981\u300B\u5199\u52E4\u653F\u697C\uFF0C\u300A\u518C\u5E9C\u5143\u9F9F\u300B\u5199\u82B1\u843C\u697C\u3002\u51E0\u90E8\u4E66\u90FD\u6CA1\u8BF4\u5168\u57CE\u7684\u4EBA\u5FC5\u987B\u5439\u7184\u5BB6\u706F\u3002","\u65E7\u5510\u4E66 \xB7 \u5377\u4E5D","\u820A\u5510\u66F8/\u53779","\u518C\u5E9C\u5143\u9F9F \xB7 \u5377\u4E00\u767E\u4E00\u5341","\u518A\u5E9C\u5143\u9F9C_%28\u56DB\u5EAB\u5168\u66F8\u672C%29/\u53770110"],["\u706F\u5E16\u662F\u771F\u7684\uFF0C\u8FD8\u80FD\u7167\u65E7\u8D74\u7EA6\u5417\uFF1F","\u5929\u5B9D\u4E09\u8F7D\uFF08744\uFF09\u5341\u4E00\u6708\uFF0C\u6555\u4EE4\u91CD\u7533\u6B63\u6708\u5341\u56DB\u81F3\u5341\u516D\u5F00\u574A\u5E02\u95E8\u71C3\u706F\u3002\u5929\u5B9D\u516D\u8F7D\u53C8\u6709\u8BCF\u4EE4\uFF0C\u56E0\u4E0A\u5143\u4FEE\u658B\u548C\u5BB4\u5E2D\u8364\u98DF\u76F8\u51B2\uFF0C\u591C\u5F00\u574A\u5E02\u95E8\u6539\u5728\u5341\u4E03\u81F3\u5341\u4E5D\u3002\u65E7\u7EB8\u7EA6\u7684\u662F\u5F00\u95E8\uFF0C\u8FD8\u662F\u67D0\u4E00\u5BB6\u4EBA\u81EA\u5DF1\u7684\u56E2\u805A\uFF1F","\u5510\u4F1A\u8981 \xB7 \u71C3\u706F","\u5510\u6703\u8981/\u5377049","\u518C\u5E9C\u5143\u9F9F \xB7 \u5377\u516D\u5341","\u518A\u5E9C\u5143\u9F9C_%28\u56DB\u5EAB\u5168\u66F8\u672C%29/\u53770060"],["\u6563\u5E02\u94B2\u54CD\uFF0C\u574A\u91CC\u8FD8\u80FD\u8D70\u5417\uFF1F","\u6309\u300A\u5510\u516D\u5178\u300B\uFF0C\u4E24\u4EAC\u5B98\u5E02\u6B63\u5348\u51FB\u9F13\u4F1A\u5E02\uFF0C\u65E5\u5165\u524D\u4E03\u523B\u51FB\u94B2\u6563\u5E02\u3002\u300A\u5510\u5F8B\u758F\u8BAE\u300B\u8BB2\u72AF\u591C\u65F6\uFF0C\u574A\u5185\u884C\u8D70\u53C8\u4E0D\u53D7\u8FD9\u4E00\u6761\u62D8\u675F\u3002\u8981\u4E70\u706F\u7EB8\u3001\u8981\u7A7F\u8FC7\u8857\u95E8\u3001\u8981\u5728\u5BB6\u95E8\u53E3\u8DF3\u4E00\u652F\u821E\uFF0C\u5F97\u5206\u522B\u95EE\u3002","\u5510\u516D\u5178 \xB7 \u5377\u4E8C\u5341","\u5510\u516D\u5178/\u537720","\u5510\u5F8B\u758F\u8BAE \xB7 \u72AF\u591C","\u5510\u5F8B\u758F\u8B70/\u5377\u7B2C\u4E8C\u5341\u516D"]],Z3=[["\u91D1\u5E1B\u9000\u56DE\uFF0C\u501F\u4E00\u573A\u5251\u821E","\u5510\u4EBA\u6731\u666F\u7384\u8BB0\u8F7D\uFF0C\u88F4\u65FB\u8BF7\u5434\u9053\u5B50\u5728\u6D1B\u9633\u5929\u5BAB\u5BFA\u4F5C\u753B\u3002\u5434\u9053\u5B50\u9000\u8FD8\u91D1\u5E1B\uFF0C\u60F3\u770B\u4E00\u56DE\u5251\u821E\uFF0C\u501F\u5C06\u519B\u7684\u6C14\u52BF\u4E0B\u7B14\u3002\u5F20\u65ED\u4E5F\u9898\u4E86\u4E00\u58C1\u5B57\u3002\u90A3\u5929\u7684\u4EBA\u5F97\u89C1\u4E09\u7EDD\u3002\u4E66\u91CC\u6CA1\u6709\u8BF4\uFF0C\u5899\u4E0A\u753B\u7684\u5C31\u662F\u821E\u5251\u4EBA\u3002","\u5510\u671D\u540D\u753B\u5F55 \xB7 \u5434\u9053\u7384","\u5510\u671D\u540D\u756B\u9304"],["\u53E6\u4E00\u79CD\u8BB2\u6CD5","\u300A\u72EC\u5F02\u5FD7\u300B\u91CC\u7684\u5C06\u519B\u5728\u4E3A\u6BCD\u4EB2\u670D\u4E27\uFF0C\u8BF7\u753B\u5BB6\u753B\u795E\u9B3C\uFF0C\u4E3A\u4EA1\u6BCD\u7948\u798F\u3002\u4ED6\u9A70\u9A6C\u3001\u629B\u5251\u3001\u5F15\u9798\u76F8\u63A5\u3002\u540E\u4E16\u300A\u592A\u5E73\u5E7F\u8BB0\u300B\u4E5F\u6536\u4E86\u8FD9\u6761\uFF0C\u6CE8\u660E\u51FA\u5904\u3002\u4E24\u90E8\u4E66\u4E0D\u80FD\u7B97\u4E24\u4F4D\u76EE\u51FB\u8005\u3002","\u72EC\u5F02\u5FD7","\u7368\u7570\u5FD7","\u592A\u5E73\u5E7F\u8BB0 \xB7 \u5377\u4E8C\u767E\u4E00\u5341\u4E8C","\u592A\u5E73\u5EE3\u8A18/\u5377\u7B2C212"],["\u675C\u752B\u8BA4\u5F97\u90A3\u4E00\u6B65\u5417\uFF1F","\u5927\u5386\u4E8C\u5E74\uFF08767\uFF09\uFF0C\u675C\u752B\u5728\u5914\u5E9C\u770B\u674E\u5341\u4E8C\u5A18\u821E\u5251\u5668\u3002\u5148\u95EE\u4E86\u5E08\u627F\uFF0C\u542C\u5979\u8BF4\u8D77\u516C\u5B59\u5927\u5A18\uFF0C\u7AE5\u5E74\u5728\u90FE\u57CE\u89C1\u8FC7\u7684\u821E\u624D\u56DE\u5230\u773C\u524D\u3002\u68A8\u56ED\u7684\u4EBA\u5DF2\u56DB\u6563\uFF0C\u52A8\u4F5C\u8FD8\u5728\u4EBA\u95F4\u3002","\u89C2\u516C\u5B59\u5927\u5A18\u5F1F\u5B50\u821E\u5251\u5668\u884C\u5E76\u5E8F","\u89C0\u516C\u5B6B\u5927\u5A18\u5F1F\u5B50\u821E\u528D\u5668\u884C\u4E26\u5E8F"]]});var C1={};Rv(C1,{run:()=>K3});async function K3(n){let e=document.createElement("link");e.rel="stylesheet",e.href="./changan/story.css",import.meta.standalone||document.head.append(e);let t=document.getElementById("embedded-court")?.textContent,i=n,s,r,o="cover",a=!0,l=!1,c=0,h=0,d=0,u,f,m,x,p=0,g,_,w,b,M=matchMedia("(pointer: coarse)").matches,v=document.createElement("main");v.id="lantern",document.body.replaceChildren(v),v.innerHTML=`
  <section id="courtyard" hidden>
    <canvas id="floor" width="1600" height="900"></canvas>
    <canvas id="world" aria-label="\u706F\u4E0B\u5251\u573A"></canvas>
    <canvas id="flakes" width="1600" height="900"></canvas>
  </section>
  <div id="vellum"></div>
  <div id="topline"><a id="back">\u2039\u3000\u8FC7\u4E24\u62DB</a><div id="rail">
    ${ot("notes","\u706F\u4E0B\u672D\u8BB0")}${ot("sound","\u58F0\u97F3 \u5F00")}${ot("pause","\u6682\u505C")}
  </div></div>
  <section id="letter"></section>
  <div id="goal" aria-live="polite"></div>
  <div id="padbar"><div id="stick"><i></i></div><div id="techniques"></div></div>
  <div id="duetBar" hidden>
   <div id="beats" aria-hidden="true"><i>\u58F9</i><i>\u8D30</i><i>\u53C1</i></div>
   <button id="holdBlade" aria-label="\u6309\u4F4F\u84C4\u52BF\uFF0C\u82B1\u5F00\u65F6\u677E\u624B"><strong></strong><small></small></button>
   <button id="slowDance" data-act="pace">\u534A\u901F</button>
  </div>
  <div id="again"></div>
  <dialog id="reader"></dialog>`,et("back").href=location.pathname,import.meta.standalone&&(et("back").textContent="\u2039\u3000\u56DE\u5377\u9996",et("back").onclick=C=>{C.preventDefault(),v.dataset.detail&&N(i)}),et("rail").hidden=!0,et("padbar").hidden=!0,et("again").hidden=!0;let T=new URLSearchParams(location.search).get("detail")==="lite",y=new AbortController;et("letter").innerHTML='<div class="ribbon">\u957F\u5B89\u591C\u8BDD</div><h2>\u5165\u591C</h2><p>\u6B63\u5728\u70B9\u4EAE\u96EA\u9662\u2026</p>'+ot("lite","\u7528\u7B80\u5F71\u8FDB\u5165"),v.dataset.chapter=n,v.querySelector("[data-act=lite]").onclick=()=>y.abort();let A=setTimeout(()=>y.abort(),12e3),R;try{!T&&window.WebGL2RenderingContext&&window.DecompressionStream&&(R=await g1(y.signal,t))}catch(C){y.signal.aborted||console.warn("\u96EA\u9662\u8D44\u6E90\u4E0D\u53EF\u7528\uFF0C\u5207\u6362\u7B80\u5F71",C.message)}finally{clearTimeout(A)}et("rail").hidden=!1,v.dataset.detail=R?"full":"lite";let L=C=>v.querySelector('[data-act="'+C+'"]'),F=!1,X=0,k=!1,G=Rc(()=>o==="stage"&&!s?.dance&&!et("reader").open&&!F,()=>"solo",{target:(C,B)=>r.target(C,B)},()=>{},!0,()=>o==="cover",M),$=new URLSearchParams(location.search).get("control");$&&G.changeMovement($,!1),M&&G.changeMovement("wasd",!1);let H=ap(et("holdBlade"),et("world"),()=>o==="stage"&&!!s?.dance&&!s.dance.verdict&&!et("reader").open,()=>bo(s),()=>{a&&Ts(!0)});function te(){o==="stage"&&s?.dance&&bo(s),H.clear(),G.clear()}function K(C){te(),h=0,o=C,v.dataset.phase=C,et("letter").hidden=!["cover","end","decision"].includes(C),et("goal").hidden=!["stage","review","pause","echo","taught"].includes(C),et("courtyard").hidden=["cover","end"].includes(C),et("padbar").hidden=C!=="stage"||!!s?.dance,et("duetBar").hidden=C!=="stage"||!s?.dance,v.dataset.wall=String(C==="echo"||C==="taught"),L("pause").hidden=!["stage","pause","review","echo","taught"].includes(C),L("pause").textContent=C==="pause"?"\u7EE7\u7EED":"\u6682\u505C",et("again").hidden=!["review","echo","taught"].includes(C),et("again").innerHTML=C==="review"?ot("done","\u7ED3\u675F\u56DE\u770B"):ot("skip","\u8DF3\u8FC7\u3000\u203A"),document.activeElement?.blur()}function N(C){i=C,v.dataset.chapter=C,delete v.dataset.scene;let B=C==="snow";K("cover");let J=B?"\u7F62\u706F":"\u753B\u4E2D\u7F3A\u4E00\u62DB";document.title=J+" \xB7 \u957F\u5B89\u591C\u8BDD | \u8FC7\u4E24\u62DB";let I=new URL(location.href);I.searchParams.set("story",C),x=u=m=s=g=void 0,I.searchParams.delete("beat"),import.meta.standalone||history.replaceState(null,"",I),p=0,et("letter").innerHTML=`
   <div class="ribbon"><i></i> \u957F\u5B89\u591C\u8BDD\u3000 /\u3000${B?"\u5377\u4E00":"\u5377\u4E8C"}</div>
   <h1>${J}<em>\u957F<br>\u5B89</em></h1>
   <p>${B?"\u697C\u524D\u7684\u706F\u5BB4\u56E0\u96EA\u4F5C\u7F62\u3002<br>\u963F\u7EEB\u660E\u65E9\u5C31\u8981\u8D70\uFF0C\u4ECA\u591C\u8FD8\u7F3A\u4E00\u4E2A\u821E\u4F34\u3002":"\u753B\u4E0A\u90A3\u4E2A\u4EBA\uFF0C\u5DF2\u7ECF\u53BB\u4E16\u4E09\u5E74\u4E86\u3002<br>\u753B\u5E08\u628A\u706F\u63A8\u8FC7\u6765\uFF0C\u60F3\u8BF7\u4F60\u8DDF\u5979\u7239\u8FC7\u4E24\u62DB\u3002"}</p>
   <div id="choose">${M?"\u89E6\u5C4F\u3000\xB7\u3000\u6447\u6746\u79FB\u52A8\uFF0C\u70B9\u5730\u7784\u51C6":ot("wasd","WASD \u7EAF\u952E\u76D8")+ot("point","\u53F3\u952E\u70B9\u5730")}</div>
   <div class="options">${ot("begin",B?"\u8D70\u8FDB\u96EA\u9662\u3000\u2192":"\u8FDB\u753B\u94FA\u3000\u2192",!0)}${ot("other",B?"\u5377\u4E8C\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB":"\u5377\u4E00\u3000\u7F62\u706F")}</div>`,B&&et("letter").querySelector(".options").insertAdjacentHTML("beforeend",ot("solo-dance","\u5355\u7EC3\u8BA9\u534A\u6B65")),W()}function W(){if(!M)for(let C of["wasd","point"])L(C).ariaPressed=String(G.clickMove()===(C==="point"))}let Y=["fire","slash","spell","dash"],le=["\u6A2A\u626B","\u8DF3\u5288","\u88C2\u5730","\u95EA\u73B0"];function Te(C,B=!1){if(r||(r=S1(et("world"),et("floor"),et("flakes"),R),v.dataset.detail=r.detailed?"full":"lite",r.detailed||(et("back").textContent="\u2039\u3000\u8FC7\u4E24\u62DB \xB7 \u7B80\u5F71")),B||(p=0),F=!1,g=null,s=$p(C),K("stage"),m=C==="gift"?x:null,v.dataset.scene=C,s.dance){k=!1,j();return}let J=C==="borrow"?[]:Y,I=M?"button":"span";if(et("techniques").innerHTML=J.map((ee,ve)=>"<"+I+' data-skill="'+ee+'"><b>'+le[ve]+"</b><small>"+(M?"":G.labels()[ve])+"</small></"+I+">").join("")+(M?"":ot("pace",l?"\u534A\u901F":"\u539F\u901F")),M)for(let[ee,ve]of et("techniques").querySelectorAll("[data-skill]").entries())G.connect(ve,["J","K","L","Space"][ee]);et("stick").hidden=!M,j(),ri("start")}function q(){let C=s.state.tick,B=s.dance,J=C>=Rt.open,I=B.verdict||(s.started?J?"open":"hold":B.early?"early":"idle"),ee={idle:["\u6309\u4F4F\u84C4\u52BF","\u963F\u7EEB\u3000\u201C\u8DDF\u6211\u4E24\u62CD\u3002\u82B1\u4E00\u5F00\uFF0C\u4F60\u5C31\u677E\u624B\u3002\u201D"],hold:["\u522B\u677E\u624B","\u7B49\u5979\u4E3E\u5251\uFF0C\u7B49\u82B1\u5F00\u3002"],open:["\u677E\u624B","\u73B0\u5728\uFF0C\u6536\u5251\u8BA9\u4F4D\uFF01"],early:["\u518D\u6309\u4F4F",B.misses>1?"\u70B9\u300C\u534A\u901F\u300D\u518D\u6765\u3002\u770B\u89C1\u82B1\uFF0C\u677E\u624B\u3002":"\u963F\u7EEB\u3000\u201C\u65E9\u4E86\u4E00\u70B9\u3002\u7B49\u6211\u5251\u5C16\u7684\u82B1\u5F00\u4E86\u518D\u677E\u624B\u3002\u201D"],duet:["\u8BA9","\u963F\u7EEB\u3000\u201C\u63A5\u4F4F\u4E86\uFF01\u201D"],solo:["\u51FA\u5251","\u4E24\u9053\u5F71\u5B50\uFF0C\u53E0\u5728\u4E86\u4E00\u8D77\u3002"]},ve=et("duetBar"),E=ee[I],S=M?"\u6309\u4F4F\u8FD9\u91CC":G.clickMove()?"\u9F20\u6807\u5DE6\u952E":"J";(ve.dataset.gesture!==I||et("goal").dataset.last!==I||!et("goal").querySelector("span"))&&(ve.dataset.gesture=I,et("goal").dataset.last=I,et("goal").innerHTML="<b>\u53C1\u3000\u8BA9\u534A\u6B65</b><span>"+E[1]+"</span>",et("holdBlade").querySelector("strong").textContent=E[0],et("holdBlade").querySelector("small").textContent=M?"":S),et("slowDance").ariaPressed!==String(l)&&(et("slowDance").textContent=l?"\u6062\u590D\u539F\u901F":"\u534A\u901F",et("slowDance").ariaPressed=String(l)),ve.hidden=!!B.verdict;for(let[Z,ie]of[...et("beats").children].entries())ie.className=C>=[Rt.first,Rt.second,Rt.open][Z]?"lit":"";ve.style.setProperty("--travel",Math.min(100,100*C/Rt.open)+"%"),ve.style.setProperty("--time",Math.min(100,100*(Rt.close-C)/(Rt.close-Rt.open))+"%")}function j(){if(o==="pause"){et("goal").innerHTML='<b>\u5DF2\u6682\u505C</b><div class="options">'+ot("pause","\u7EE7\u7EED",!0)+ot("retry","\u91CD\u6765\u8FD9\u4E00\u6BB5")+ot("pace",l?"\u6062\u590D\u539F\u901F":"\u534A\u901F\u7EC3\u4E60")+ot("home","\u56DE\u5230\u5377\u9996")+"</div>";return}if(o==="echo"||o==="taught"){et("goal").innerHTML="<b>"+(o==="echo"?"\u5C3E\u58F0\u3000\xB7\u3000\u4EBA\u6563\u5F71\u672A\u6563":"\u91CD\u6F14\u3000\xB7\u3000\u8FD9\u4E00\u62CD\uFF0C\u968F\u4F60")+"</b>";return}if(o==="stage"&&s.dance){q();return}let C=s.kind,B="",J=M?"\u63A8\u6447\u6746":G.clickMove()?"\u53F3\u952E\u70B9\u5730":"WASD",I=M?"\u70B9\u5BF9\u624B\u7784\u51C6\uFF0C\u6309\u6A2A\u626B":G.clickMove()?"\u5DE6\u952E\u70B9\u5BF9\u624B":"\u671D\u5411\u5979\uFF0C\u6309 J \u6A2A\u626B";o==="review"?B="\u521A\u624D\u7684\u4F60\u3000\xB7\u3000\u518D\u770B\u4E00\u904D\u811A\u6B65\u548C\u5251\u5F71":C==="borrow"?B=s.note||"\u963F\u7EEB\u3000\u201C\u80FD\u501F\u76CF\u706F\u4E48\uFF1F\u201D\u3000"+J+" \u8D70\u8FD1\u706F\u8F66\u6216\u9488\u7EBF\u706F\u3002":s.evaded?C==="spar"?B=s.focus?"\u63A5\u4E0A\u4E86\uFF01":"\u8F6E\u5230\u4F60\u4E86\u3000\xB7\u3000\u9760\u8FD1\u963F\u7EEB\uFF0C"+I:C==="ink"?B="\u963F\u781A\u3000\u201C\u522B\u52A8\uFF0C\u6211\u628A\u8FD9\u4E00\u6B65\u753B\u4E0B\u6765\u3002\u201D":B=s.attacked?"\u4F60\u8865\u4E86\u4E00\u5251\u3002":"\u518D\u8D70\u4E00\u6B65\uFF0C\u9760\u8FD1\u91D1\u5708\u4E2D\u5FC3\uFF0C\u505C\u624B\u7247\u523B\u3002\u4E5F\u53EF\u51FA\u624B\u62C6\u62DB\u3002":B=s.state.actors[0].hit?"\u76F4\u523A\u4E5F\u80FD\u6253\u5230\u7A7A\u4E2D\u3002\u8BD5\u8BD5\u6A2A\u5411\u79BB\u5F00\u7EA2\u7EBF\u3002":(M?"\u5411\u4E0A\u6216\u4E0B\u63A8\u6447\u6746":G.clickMove()?"\u53F3\u952E\u70B9\u7EA2\u7EBF\u5916\u7684\u5730\u9762":"\u6309 W \u6216 S \u79BB\u5F00\u7EA2\u7EBF")+"\uFF0C\u7B49\u5979\u523A\u8FC7\u53BB\u3002";let ee=E1[C]+(m&&o==="stage"?"\u3000\xB7\u3000\u6731\u5F71\u662F\u4E0A\u56DE\u7684\u4F60":"");if((et("goal").dataset.last!==B+ee||!et("goal").querySelector("span"))&&(et("goal").innerHTML="<b>"+ee+"</b><span>"+B+"</span>",et("goal").dataset.last=B+ee),o==="stage")for(let ve of et("techniques").querySelectorAll("[data-skill]")){let E=s.state.actors[0].cd[ve.dataset.skill],S=E>0?E.toFixed(1):M?"":G.labels()[Y.indexOf(ve.dataset.skill)];ve.lastChild.textContent!==S&&(ve.lastChild.textContent=S);let z=["ink","gift","spar"].includes(C)&&!s.evaded&&["fire","spell"].includes(ve.dataset.skill);ve.classList.toggle("cool",E>0||z)}}function U(C,B,J,I=!1){K(I?"end":"decision"),w=[C,B,J,I],et("letter").innerHTML='<div class="ribbon">'+(i==="snow"?"\u7F62\u706F":"\u753B\u4E2D\u7F3A\u4E00\u62DB")+"\u3000/\u3000"+(I?"\u5377\u7EC8":E1[s.kind])+"</div><h2>"+C+"</h2><p>"+B+'</p><div class="options">'+J+"</div>"}function V(){_=s.score,u=s.record,f=s,p++;let C=ot("review","\u56DE\u770B\u52A8\u4F5C"),B=ot("retry","\u518D\u8BD5\u4E00\u6B21",!0);if($3.includes(_)){ri("block");let J={early:["\u62A2\u65E9\u4E86","\u8BA9\u5979\u5148\u628A\u7B2C\u4E00\u5251\u9012\u5B8C\uFF0C\u518D\u56DE\u62DB\u3002"],caught:["\u5251\u5C16\u70B9\u5230\u4E86\u8863\u895F","\u5148\u5F80\u753B\u9762\u4E0A\u65B9\u6216\u4E0B\u65B9\u8D70\u3002\u7EA2\u7EBF\u4ECE\u773C\u524D\u63A0\u8FC7\u65F6\uFF0C\u518D\u8F6C\u8EAB\u3002"],miss:["\u9519\u8FC7\u4E86\u8FD9\u6B21\u56DE\u5251","\u7A81\u523A\u540E\u5979\u4F1A\u5728\u539F\u5730\u7B49\u4F60\u3002\u8D70\u8FD1\u4E00\u4E9B\uFF0C\u8BA9\u91D1\u8272\u6247\u9762\u76D6\u4F4F\u5979\uFF0C\u518D\u6A2A\u626B\u3002"],wait:["\u706F\u8F66\u8D70\u8FDC\u4E86","\u6BCD\u4EB2\u624B\u8FB9\u7684\u9488\u7EBF\u706F\u8FD8\u4EAE\u7740\u3002\u5F80\u53F3\u8D70\uFF0C\u5230\u91D1\u5708\u91CC\u501F\u706F\u3002"]}[_];U(...J,B+ot("slow","\u534A\u901F\u518D\u8BD5")+(p>=2?ot("pass","\u8BA9\u540C\u4F34\u793A\u8303"):C));return}if(ri("heal"),_==="lamp")return U("\u9662\u91CC\u8FD8\u6709\u4E00\u76CF\u706F",(s.note?"\u706F\u8F66\u5DF2\u7A7A\uFF0C\u6563\u5E02\u94B2\u65E9\u54CD\u8FC7\u4E86\u3002":"")+"\u963F\u5A18\u653E\u4E0B\u9488\u7EBF\u3002\u201C\u697C\u524D\u4E0D\u6F14\u4E86\uFF0C\u8C01\u8BF4\u54B1\u5BB6\u4E5F\u5F97\u7B49\u4E8C\u6708\uFF1F\u5C31\u5728\u8FD9\u513F\uFF0C\u6F14\u7ED9\u6211\u770B\u3002\u201D",ot("spar","\u966A\u963F\u7EEB\u7EC3\u5251\u3000\u2192",!0)+ot("notes","\u8BFB\u4E00\u8BFB\u53F2\u4E66"));if(_==="answer")return U("\u597D\u4E00\u8BB0\u56DE\u5251","\u963F\u7EEB\u6307\u4E86\u6307\u706F\u5899\u3002\u201C\u770B\uFF0C\u4F60\u7684\u5F71\u5B50\u628A\u6574\u62DB\u90FD\u8BB0\u4F4F\u4E86\u3002\u53EF\u4F60\u518D\u8FFD\u4E00\u6B65\uFF0C\u6211\u5A18\u5C31\u770B\u4E0D\u89C1\u6211\u4E86\u3002\u201D",ot("dance","\u501F\u5979\u534A\u9762\u5899\u3000\u2192",!0)+C);if(["silk","dry"].includes(_))return U(_==="dry"?"\u4E00\u7B14\u98DE\u767D":"\u8863\u5E26\u7ED5\u51FA\u4E00\u9053\u5F2F","\u963F\u781A\u653E\u4E0B\u526A\u6210\u5251\u5F62\u7684\u7AF9\u7247\u3002\u201C\u5F53\u5E74\u6211\u5F80\u524D\u8FCE\u4E86\u4E00\u6B65\uFF0C\u7239\u5374\u628A\u624B\u8155\u7FFB\u4E86\u8FC7\u6765\u3002\u4F60\u80FD\u8BD5\u8BD5\u5417\uFF1F\u201D",ot("gift","\u518D\u4F1A\u7B2C\u4E00\u5251\u3000\u2192",!0)+C);if(_==="duet"){D(!1);return}if(_==="solo"){U("\u963F\u5A18\u7AD9\u4E86\u8D77\u6765","\u4F60\u8FD8\u662F\u51FA\u4E86\u7B2C\u4E09\u5251\u3002\u963F\u5A18\u632A\u5F00\u51F3\u5B50\uFF0C\u7AD9\u7740\u770B\u5979\u8DF3\u5B8C\u4E86\u72EC\u821E\u3002",ot("retry","\u518D\u628A\u6700\u540E\u4E00\u62CD\u8BA9\u7ED9\u5979",!0)+ot("choose","\u9001\u5979\u4E00\u7A0B\u3000\u2192")+C);return}U({pass:"\u201C\u90A3\u5929\uFF0C\u7239\u628A\u5251\u7ED9\u6211\u4E86\u3002\u201D",cut:"\u65B0\u6DFB\u4E86\u4E00\u5F0F",blank:"\u4E00\u7B14\u672A\u843D"}[_],{pass:"\u4F60\u5728\u5251\u67C4\u524D\u505C\u4F4F\u3002\u963F\u781A\u4E5F\u505C\u4E86\u7B14\u3002\u201C\u65B9\u624D\u662F\u6211\u8BB0\u8D77\u6765\u7684\uFF0C\u8FD8\u662F\u54B1\u4FE9\u521A\u60F3\u51FA\u6765\u7684\uFF1F\u201D",cut:"\u4F60\u5148\u51FA\u4E86\u624B\u3002\u963F\u781A\u753B\u4E0B\u5251\u52BF\uFF0C\u5374\u8FDF\u8FDF\u4E0D\u80AF\u7F72\u4E0A\u7236\u4EB2\u7684\u540D\u5B57\u3002",blank:"\u4E24\u4E2A\u4EBA\u90FD\u6CA1\u6709\u8D70\u8FD1\u3002\u963F\u781A\u6536\u8D77\u7AF9\u7247\u3002\u201C\u90A3\u534A\u5E45\uFF0C\u7559\u7ED9\u540E\u6765\u7684\u4EBA\u5427\u3002\u201D"}[_],ot("choose","\u4E3A\u753B\u843D\u6B3E\u3000\u2192",!0)+ot("retry","\u518D\u8D70\u4E00\u904D")+C)}function D(C){X=0,K(C?"taught":"echo"),j()}function ce(){let C=o==="taught";k=C,U(C?"\u5899\u4E0A\u7A7A\u51FA\u4E86\u534A\u6B65":"\u201C\u54A6\uFF0C\u4F60\u521A\u624D\u660E\u660E\u505C\u4E86\u5440\u3002\u201D",C?"\u8FD9\u56DE\uFF0C\u5F71\u5B50\u8DDF\u7740\u4F60\u6536\u4E86\u5251\u3002\u963F\u7EEB\u51B2\u5899\u4E0A\u8F7B\u8F7B\u4E00\u63D6\uFF0C\u5899\u4E0A\u7684\u5979\u4E5F\u56DE\u4E86\u4E00\u793C\u3002":"\u963F\u7EEB\u770B\u7740\u5899\u3002\u201C\u524D\u4E24\u4E0B\uFF0C\u4E00\u6A21\u4E00\u6837\u3002\u7B2C\u4E09\u4E0B\u2026\u2026\u5B83\u600E\u4E48\u53C8\u62A2\u8D70\u4E86\uFF1F\u201D",(C?"":ot("teach","\u6559\u5B83\u505C\u8FD9\u4E00\u62CD",!0))+ot("choose","\u9001\u5979\u4E00\u7A0B\u3000\u2192",C)+ot("retry","\u91CD\u6F14\u5408\u821E")+ot("review","\u56DE\u770B\u6211\u7684\u52A8\u4F5C"))}function he(){i==="snow"?U("\u7B7E\u8FC7\u540D\u7684\u821E\u8C31\uFF0C\u53EA\u6709\u4E00\u5F20","\u5362\u4E09\u5DF2\u7ECF\u8FD8\u4E86\u706F\u67B6\u3002\u821E\u8C31\u7559\u4E0B\uFF0C\u73ED\u4E3B\u80AF\u4E3A\u963F\u7EEB\u7559\u4E00\u4E2A\u6708\u7684\u4F4D\u7F6E\u3002\u5E26\u8D70\uFF0C\u5916\u5730\u7684\u620F\u73ED\u4E5F\u8BA4\u8FD9\u4EFD\u8350\u4E66\u3002",ot("keep","\u7559\u7ED9\u73ED\u4E3B",!0)+ot("send","\u4EA4\u7ED9\u963F\u7EEB")):U("\u7A7A\u767D\u5904\uFF0C\u5199\u8C01\u7684\u540D\u5B57\uFF1F","\u963F\u781A\u77E5\u9053\u7236\u4EB2\u7684\u8D77\u624B\u3002\u540E\u534A\u5F0F\uFF0C\u662F\u4F60\u4EEC\u5728\u706F\u4E0B\u8BD5\u51FA\u6765\u7684\u3002",ot("keep","\u4FDD\u7559\u534A\u5E45",!0)+ot("send","\u9898\u4F5C\u300C\u4ECA\u4EBA\u7EED\u300D"))}function be(C){g=C;let B=C==="keep",J=i==="snow";if(U(J?B?"\u4E8C\u6708\u6709\u7EA6":"\u5979\u5E26\u8D70\u4E86\u90A3\u534A\u6B65":B?"\u534A\u5E45\u65E7\u753B":"\u4ECA\u4EBA\u7EED",J?B?"\u73ED\u4E3B\u628A\u821E\u8C31\u538B\u8FDB\u706F\u5323\u3002\u201C\u4F4D\u7F6E\u7ED9\u5979\u7559\u7740\u3002\u5979\u82E5\u56DE\u6765\uFF0C\u8FD8\u662F\u4F60\u966A\u5979\u3002\u201D":"\u963F\u7EEB\u628A\u821E\u8C31\u7F1D\u8FDB\u5305\u88B1\u3002\u4E0A\u8F66\u524D\uFF0C\u5979\u5A18\u4E5F\u5B66\u7740\u5979\u7684\u6837\u5B50\uFF0C\u8BA9\u4E86\u534A\u6B65\u3002":B?"\u963F\u781A\u5377\u8D77\u534A\u5E45\u753B\uFF0C\u81EA\u5DF1\u7AD9\u5230\u7A7A\u767D\u90A3\u4E00\u4FA7\u3002\u201C\u8FD9\u4E00\u6B21\uFF0C\u6211\u6765\u63A5\u4ED6\u7684\u5251\u3002\u201D":"\u5979\u628A\u4E24\u4E2A\u4EBA\u7684\u540D\u5B57\u5199\u5728\u4ECA\u5929\u7684\u65E5\u671F\u65C1\u3002\u7236\u4EB2\u7684\u8D77\u624B\uFF0C\u7EC8\u4E8E\u6709\u4E86\u4F60\u4EEC\u81EA\u5DF1\u7684\u4E0B\u6587\u3002",ot("other",J?"\u4E0B\u4E00\u5377\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB\u3000\u2192":"\u518D\u8BBF\u96EA\u9662\u3000\u2192",!0)+(J?ot("post","\u4E94\u5E74\u540E\u6765\u4FE1"):ot("notes","\u5178\u6545\u4E0E\u865A\u6784"))+ot("retry","\u6362\u4E2A\u6F14\u6CD5")+ot("home","\u5377\u9996"),!0),!J&&x?.length&&u?.length){let ve=hp(x,u,!B,r.imprint);ve.id="scroll",et("letter").querySelector("p").after(ve),et("letter").querySelector(".options").insertAdjacentHTML("beforeend",ot("save","\u4FDD\u5B58\u753B\u5377 \u2193"))}}function Se(){o==="pause"?K(b):["stage","review","echo","taught"].includes(o)&&(b=o,K("pause")),j()}function ae(C){if(C){if(C==="sound"){a=!a,Ts(a),L("sound").textContent="\u58F0\u97F3 "+(a?"\u5F00":"\u5173");return}if(C==="post"){U("\u5929\u5B9D\u56DB\u8F7D \xB7 \u65E7\u7EA6",(g==="keep"?"\u5362\u4E09\u7FFB\u51FA\u4F60\u7559\u4E0B\u7684\u821E\u8C31\uFF0C\u5939\u7740\u963F\u7EEB\u7684\u4FE1\u3002":"\u4E00\u540D\u5916\u5730\u6765\u7684\u5C0F\u5F92\u5F1F\u9012\u6765\u90A3\u5F20\u821E\u8C31\u3002\u7EB8\u80CC\u662F\u963F\u7EEB\u7684\u5B57\u3002")+"\u201C\u4E8C\u6708\u5341\u4E94\uFF0C\u8001\u5730\u65B9\u7B49\u6211\u3002\u201D \u65B0\u544A\u793A\u8BF4\u6B63\u6708\u5341\u56DB\u81F3\u5341\u516D\u5F00\u574A\u5E02\u95E8\u71C3\u706F\u3002\u4F60\u54EA\u5929\u53BB\u8D74\u7EA6\uFF1F",ot("jan","\u6B63\u6708\u5341\u4E94")+ot("feb","\u4E8C\u6708\u5341\u4E94")+ot("notes","\u67E5\u706F\u671F"),!0);return}if(C==="jan"||C==="feb"){let B=C==="feb";U(B?"\u6545\u4EBA\u5982\u671F\u800C\u81F3":"\u4F60\u65E9\u6765\u4E86\u4E00\u4E2A\u6708",(B?"\u4F60\u5728\u4E8C\u6708\u671B\u591C\u63A8\u5F00\u9662\u95E8\u3002":"\u6B63\u6708\u5341\u4E94\uFF0C\u5362\u4E09\u7B11\u4E86\u3002\u201C\u544A\u793A\u8BF4\u54EA\u5929\u5F00\u95E8\uFF0C\u6CA1\u66FF\u4F60\u4FE9\u6539\u7EA6\u554A\u3002\u201D \u53C8\u7B49\u4E00\u4E2A\u6708\uFF0C\u963F\u7EEB\u56DE\u6765\u4E86\u3002")+(k?"\u4F60\u4EEC\u90FD\u6CA1\u52A8\u3002\u5899\u4E0A\u7684\u5F71\u5B50\u5148\u8BA9\u4E86\u534A\u6B65\u3002\u963F\u7EEB\u7B11\u4E86\u3002\u201C\u5B83\u8FD8\u8BB0\u5F97\u3002\u201D":_==="duet"?"\u5979\u5148\u5F80\u65C1\u8FB9\u8BA9\u4E86\u534A\u6B65\u3002\u201C\u6362\u4F60\u6536\u5251\u3002\u201D":"\u5979\u63D0\u7740\u77EE\u51F3\u3002\u201C\u8FD9\u56DE\u8BA9\u963F\u5A18\u5750\u7740\u770B\uFF0C\u597D\u4E48\uFF1F\u201D"),ot("other","\u4E0B\u4E00\u5377\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB\u3000\u2192",!0)+ot("notes","\u53F2\u5B9E\u4E0E\u865A\u6784")+ot(g,"\u8FD4\u56DE\u5377\u7EC8"),!0);return}if(C==="save"){let B=document.createElement("a");B.download="\u8FC7\u4E24\u62DB-"+(g==="send"?"\u4ECA\u4EBA\u7EED":"\u534A\u5E45\u65E7\u753B")+".png",B.href=et("scroll").toDataURL("image/png"),B.click();return}if(C==="notes"){let B=et("reader");B.innerHTML=T1(i,g),te(),B.showModal(),B.scrollTop=0;return}if(C==="close"){et("reader").close();return}if(C==="pause"){Se();return}if(C==="solo-dance"){Ts(a),Te("dance");return}if(C==="home"||C==="other"){F=!1,N(C==="home"?i:i==="snow"?"ink":"snow");return}if(C==="wasd"||C==="point"){G.changeMovement(C),W();return}if(C==="pace"){l=!l,o==="pause"?j():s.dance||(L("pace").textContent=l?"\u534A\u901F":"\u539F\u901F");return}if(C==="teach"){D(!0);return}if(C==="skip"){ce();return}if(C==="review"){X=0,K("review"),j();return}if(C==="done"){s=f,U(...w);return}if(C==="begin"){Ts(a),Te(i==="snow"?"borrow":"ink");return}if(C==="pass"||C==="slow"||C==="retry"){C==="slow"&&(l=!0),Te(s.kind,!0),F=C==="pass";return}if(C==="gift"&&(x=u),["spar","dance","gift"].includes(C)){Te(C);return}C==="choose"&&he(),["keep","send"].includes(C)&&be(C)}}v.onclick=C=>ae(C.target.closest("[data-act]")?.dataset.act),addEventListener("keydown",C=>{if(!(C.repeat||et("reader").open)&&(C.key==="Escape"&&["stage","review","pause","echo","taught"].includes(o)&&Se(),C.key==="Enter"&&C.target.tagName!=="BUTTON"&&C.target.tagName!=="A")){let B=v.querySelector("[data-act].bright:not([hidden])");o==="pause"?Se():["cover","decision","end"].includes(o)&&B&&B.click()}});function oe(){!et("reader").open&&["stage","review","echo","taught"].includes(o)&&Se(),G.clear()}addEventListener("blur",oe),document.addEventListener("visibilitychange",()=>{document.hidden&&oe()}),addEventListener("pagehide",C=>{C.persisted||r?.dispose()});let se=(C,B)=>C==="borrow"?{x:1}:B<17?{z:1,angle:0}:{angle:Math.PI*.875,fire:C==="spar"&&B>=65},ue=0;function ye(C){requestAnimationFrame(ye);let B=Math.max(0,Math.min(100,C-c));if(c=C,!(et("reader").open||document.hidden||!["stage","review","echo","taught"].includes(o))){if(d+=B/1e3,h+=B*(l?.5:1),o==="echo"||o==="taught"){let J=o==="taught",I=Math.floor(X)-28;X+=h/22,h=0;let ee=Math.floor(X)-28;if(ee>=u.length+31){ce();return}let ve=Math.min(u.length-1,Math.max(0,ee)),E=op(s,ve,J),z=ve>=s.dance.at?J?"duet":"solo":null;for(let Z of[Rt.first,Rt.second])I<Z&&ee>=Z&&ri("cut");ee>=s.dance.at&&I<s.dance.at&&ri(J?"heal":"cut"),r.draw({...s,wallOnly:!0,dance:{...s.dance,verdict:z},state:{tick:ve+1,actors:E}},(ve+1)/50,null,!1);return}if(o==="review"){if(X+=h/26,h=0,X>=u.length+20){ae("done");return}let J=Math.min(u.length-1,Math.floor(X)),I=s.dance&&{...s.dance,verdict:J>=s.dance.at?s.score:null};r.draw({...s,dance:I,state:{tick:J+1,actors:u[J]}},(J+1)/50,null,!1);return}for(;h>=20&&!s.score;){h-=20;let J=s.state.tick,I=s.dance?{fire:H.read()}:F?se(s.kind,J):G.read(s.state,0);if(Kp(s,I),s.dance)for(let ee of s.state.events)ri({hesitate:"tap",duet:"cross",solo:"hammer",clack:"cut",invite:"ward",bow:"heal"}[ee.type]);else if(G.end(s.state),s.state.tick!==J)for(let ee of s.state.events)Ic(ee)}j(),F&&(et("goal").querySelector("span").textContent="\u540C\u4F34\u793A\u8303\u3000\xB7\u3000\u53EA\u4F5C\u6F14\u793A\uFF0C\u4E0D\u8BB0\u4F5C\u4F60\u7684\u52A8\u4F5C"),!(!s.started&&!s.dance?.recover&&C-ue<32)&&(ue=C,r.draw(s,s.started?s.state.tick/50:d,m),s.score&&(F?(F=!1,U("\u8F6E\u5230\u4F60\u4E86","\u7167\u521A\u624D\u7684\u52A8\u4F5C\u81EA\u5DF1\u8BD5\u4E00\u6B21\uFF0C\u6216\u76F4\u63A5\u5F80\u4E0B\u770B\u3002",ot("retry","\u81EA\u5DF1\u8BD5\u8BD5",!0)+ot(s.kind==="borrow"?"spar":s.kind==="ink"?"gift":"dance","\u7EE7\u7EED\u6545\u4E8B")),u=null,x=null):V()))}}i==="snow"&&new URLSearchParams(location.search).get("beat")==="dance"?(v.dataset.chapter=i,document.title="\u8BA9\u534A\u6B65 \xB7 \u7F62\u706F | \u8FC7\u4E24\u62DB",Te("dance")):N(i),requestAnimationFrame(ye)}var et,ot,E1,$3,R1=at(()=>{Mo();lp();hf();Ef();Cf();Rf();u0();w1();A1();et=n=>document.getElementById(n),ot=(n,e,t=!1)=>'<button type="button" data-act="'+n+'" class="'+(t?"bright":"")+'">'+e+"</button>",E1={borrow:"\u58F9\u3000\u501F\u4E00\u76CF\u706F",spar:"\u8D30\u3000\u8BD5\u5251",dance:"\u53C1\u3000\u8BA9\u534A\u6B65",ink:"\u58F9\u3000\u843D\u7B14",gift:"\u8D30\u3000\u8FD8\u5251"},$3=["caught","wait","miss","early"]});function P1(n,e,t,i){let[s,r]=n.actors;if(s.kind!=="breaker"||r.kind!=="duelist")return null;let[o,a,l,c]=t,h=Ge(s,r),d=r.action,u=ke(r),f=d&&d.age<d.wind&&Vn(r,d,u,s)&&!sn(n,r,s);return s.stun?{text:"\u521A\u88AB\u67B6\u53CD \xB7 \u770B\u89C1\u62A4\u5708\u5148\u505C\u624B"}:f&&u.shape==="line"?js(s)?{text:"\u7A81\u523A\u80FD\u5BF9\u7A7A \xB7 \u6307\u5411\u4FA7\u9762\u6309"+c+"\u95EA\u5F00"}:{text:"\u79BB\u5F00\u76F4\u7EBF \xB7 "+(i?"\u53F3\u952E\u70B9\u5411\u4E24\u4FA7":"\u6A2A\u5411\u8D70\u4F4D")+"\uFF0C\u522B\u76F4\u7740\u8DF3"}:s.action?s.height?{text:"\u843D\u5730\u540E\u522B\u6025\u7740\u8865\u5200 \xB7 \u5148\u770B\u5251\u58EB\u662F\u5426\u67B6\u53CD"}:s.action.age<s.action.wind?{text:ke(s).name+"\u8D77\u624B\u4E2D \xB7 \u65B9\u5411\u5DF2\u56FA\u5B9A"}:{text:js(s)?"\u6536\u62DB\u53EF\u4EE5\u95EA\u73B0 \xB7 \u6307\u5411\u5B89\u5168\u5904\u518D\u6309"+c:"\u6536\u62DB\u65F6\u7EE7\u7EED\u8D70\u4F4D"}:r.guard?!s.cd.spell&&h<=ke(s,"spell").reach&&!sn(n,s,r)?{key:"spell",text:"\u62A4\u5708\u80FD\u53CD\u6A2A\u626B \xB7 \u5BF9\u51C6\u5251\u58EB\u6309"+l+"\u88C2\u5730"}:s.cd.slash?{text:"\u5BF9\u65B9\u6B63\u5728\u67B6\u53CD \xB7 \u7B49\u62A4\u5708\u6D88\u5931\u518D\u6325\u5251"}:{key:"slash",text:"\u8DF3\u5288\u4E0D\u6015\u67B6\u53CD \xB7 \u7784\u51C6\u843D\u70B9\u6309"+a}:sn(n,s,r)?!s.cd.slash&&h<ke(s,"slash").range+1?{key:"slash",text:"\u63A9\u4F53\u6321\u4F4F\u6A2A\u626B \xB7 \u6307\u5411\u53E6\u4E00\u4FA7\u6309"+a+"\u8D8A\u8FC7"}:{text:"\u63A9\u4F53\u6321\u4F4F\u53BB\u8DEF \xB7 "+(i?"\u53F3\u952E\u70B9\u5230\u67F1\u5B50\u4FA7\u9762":"\u4ECE\u4FA7\u9762\u9760\u8FD1")}:f&&u.shape==="arc"&&!s.cd.slash&&d.wind-d.age>=6?{key:"slash",text:"\u5FEB\u65A9\u53EA\u6253\u5730\u9762 \xB7 \u6307\u5411\u4FA7\u540E\u65B9\u6309"+a+"\u8D77\u8DF3"}:h>ke(s,"slash").range+1?{text:i?"\u53F3\u952E\u70B9\u5730\u9760\u8FD1 \xB7 \u51C6\u661F\u653E\u5728\u60F3\u843D\u811A\u7684\u7A7A\u5730":a==="K"?"WASD \u516B\u5411\u9760\u8FD1 \xB7 \u65B9\u5411\u952E\u63A7\u5236\u671D\u5411":"\u63A8\u52A8\u6447\u6746\u9760\u8FD1\uFF0C\u70B9\u5730\u9009\u62E9\u843D\u70B9"}:h>ke(s,"fire").reach?s.cd.slash?{text:"\u5411\u4FA7\u9762\u9760\u8FD1 \xB7 \u4FDD\u6301\u5728\u6A2A\u626B\u5916\u6CBF"}:{key:"slash",text:a==="K"?"\u9762\u5411\u5251\u58EB \xB7 \u6309\u4F4F\u65B9\u5411\u6309 K \u8FDC\u8DF3\uFF0C\u505C\u6B65\u6309 K \u8FD1\u8DF3":"\u7784\u51C6\u5BF9\u624B\u811A\u8FB9 \xB7 "+a+"\u8DF3\u5288\uFF0C\u843D\u5730\u518D\u8FFD\u51FB"}:s.cd.fire?{text:"\u62C9\u5F00\u5230\u6A2A\u626B\u5916\u6CBF \xB7 \u4FDD\u7559\u95EA\u73B0\u8EB2\u7A81\u523A"}:Vn(s,e,ke(s,"fire"),r)?h>ke(r,"fire").reach?{key:"fire",text:"\u73B0\u5728\u4F60\u591F\u5F97\u5230\u4ED6 \xB7 \u6309"+o+"\u6A2A\u626B\u540E\u9000\u5F00"}:{key:"fire",text:"\u8D34\u8EAB\u5BB9\u6613\u5403\u5FEB\u65A9 \xB7 "+o+"\u6A2A\u626B\u540E\u62C9\u5F00"}:{key:"fire",text:"\u6A2A\u626B\u6CA1\u5BF9\u51C6 \xB7 \u8BA9\u6247\u9762\u76D6\u4F4F\u5251\u58EB"}}function I1(n){let e=n.events.find(s=>s.type==="hit"&&s.seat===1&&s.target===0&&s.amount);if(!e)return null;let t=ke(n.actors[1]),i={riposte:"\u666E\u653B\u88AB\u67B6\u53CD\u3002\u770B\u89C1\u62A4\u5708\u5148\u505C\u624B\uFF0C\u6216\u6539\u7528\u5730\u9762\u6280\u3002",line:t?.shove?"\u76FE\u51B2\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u95EA\uFF0C\u522B\u80CC\u9760\u5899\u3002":"\u7A81\u523A\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u8D70\u51FA\u76F4\u7EBF\uFF0C\u817E\u7A7A\u4E5F\u4F1A\u88AB\u523A\u4E2D\u3002",bolt:"\u98DE\u5F39\u547D\u4E2D\u3002\u79BB\u5F00\u5C04\u7EBF\u6216\u7ED5\u5230\u63A9\u4F53\u540E\u3002",circle:"\u65A5\u73AF\u547D\u4E2D\u3002\u5148\u9A97\u51FA\u65A5\u73AF\u518D\u8DF3\u8FDB\u8FD1\u8EAB\u8303\u56F4\u3002",jump:"\u843D\u5730\u9707\u6CE2\u547D\u4E2D\u3002\u63D0\u524D\u79BB\u5F00\u843D\u70B9\u5708\u3002",target:"\u843D\u661F\u547D\u4E2D\u3002\u51FA\u5708\u3001\u95EA\u73B0\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002",arc:t?.ground?"\u88C2\u5730\u547D\u4E2D\u3002\u5730\u9762\u6280\u4E0D\u80FD\u67B6\u53CD\uFF0C\u4FA7\u79FB\u79BB\u5F00\u6247\u9762\u3002":t?.back?"\u80CC\u523A\u547D\u4E2D\u3002\u7559\u5FC3\u7A7F\u5F71\u7684\u843D\u70B9\uFF0C\u56DE\u8EAB\u9632\u5B88\u3002":"\u8FD1\u6218\u547D\u4E2D\u3002\u9000\u5230\u6247\u9762\u5916\uFF0C\u8D81\u5BF9\u65B9\u6536\u62DB\u53CD\u6253\u3002"}[e.source]??"\u63D0\u524D\u89C2\u5BDF\u51FA\u624B\u65B9\u5411\uFF0C\u907F\u5F00\u653B\u51FB\u8303\u56F4\u3002";return{tick:n.tick,damage:e.amount,tip:i}}function L1(n,e,t){let i=Math.max(0,t.tick-125),s=structuredClone(n);for(let r=0;r<i;r++)Br(s,e[r]);return{state:s,bot:i?structuredClone(e[i-1][1]):null,start:i,until:Math.min(e.length,t.tick+25)}}var D1=at(()=>{Jn();zn();zr()});function J3({kinds:n,variant:e,mode:t,seed:i,level:s,levels:r}){let o=t==="watch";return{mode:t,level:s,...r?{levels:r}:{},controllers:[o?"rule":"human",t==="local"?"human":"rule"],state:{...Tc(n,e),seed:i??crypto.getRandomValues(new Uint32Array(1))[0],seat:o?null:0}}}async function U1(n){return J3(n)}var N1=at(()=>{zr()});function F1(n,e,t){let i=ke(t),s=t.action,r=null;i&&s.age<i.wind&&!Zl(i)&&!["cross","bolt"].includes(i.shape)&&Vn(t,s,i,e,.12)&&(s.target||!sn(n,t,e))&&(r={left:i.wind-s.age,area:i.ground||i.shape==="circle",low:!i.air,from:s.target??t});for(let o of n.shots){if(o.seat===e.seat)continue;let a=Math.atan2(o.vx,o.vz),l=Lr(n,o,a,o.remaining,o.r,o.pierce,o.passed,e);if(l.end?.actor==null)continue;let c=l.length/(Math.hypot(o.vx,o.vz)*Ct);(!r||c<r.left)&&(r={left:c,area:!1,low:!1,from:o})}return r}function j3(n,e,t){let i=Math.min(.66,e*Ct)*t,s={x:n.x+n.vx*i,z:n.z+n.vz*i};return On(s,.48),s}function Q3(n,e,t,i,s,r,o){let a=ke(e,"fire"),c=(a.shape==="bolt"?8.2:a.reach*.72)*s[0],h=dt(e,t),d=wt[e.kind].speed*i.period*Ct,u=-1/0,f;for(let m=0;m<i.directions;m++){let x=h+2*Math.PI*m/i.directions,p=yn(n,e,x,d),g=Ge(p,t),_=-Math.abs(g-c)+s[1]*Math.sin(x-h)*r*d;_-=2.5*(d-Ge(p,e)),n.pickup&&e.hp<e.maxHp-9&&Ge(n.pickup,e)<4&&(_-=.82*Ge(p,n.pickup)),o&&o.area&&(_+=1.9*Ge(p,o.from)),ui(t,dt(t,e))&&(_-=ui(t,dt(t,p))?.62:0),_>u&&(f={x:Math.sin(x),z:Math.cos(x)},u=_)}return f}function ew(n,e,t,i,s,r,o,a,l,c){let h=a&&a.left<=i.wind+2,d=i.retreat||i.shape==="jump",u=h&&a.low&&d&&a.left>Bn&&a.left<=i.wind;if(Zl(i))return a&&!a.area&&a.left<=i.wind?76:-1;if(i.shape==="cross"){let M=Ge(s.landing,t);return sn(n,e,t)||M>3.1||c<1.5||!h&&c<=3.1&&(!t.action||e.cd.spell>.36)?-1:(e.cd.spell?10:26)+(t.action?13:0)+(h?12:0)}if(i.back&&ji(t,e)&&c<i.reach)return 58;if(i.shape==="circle"&&t.height&&t.action.wind-t.action.age>i.wind&&c<i.reach+1)return 70;if(i.shove&&ke(t)?.ground&&t.action.wind-t.action.age>i.wind&&c<i.reach)return 55;let f=i.shape==="bolt",m=i.retreat?s.landing:e,x=f?Ba(n,m,r,i):null,p=!f&&!s.target&&sn(n,e,t),g=!i.ground&&i.shape!=="circle";if(l&&g&&(t.guard>i.wind*Ct||ui(t,dt(t,e))&&t.action.wind-t.action.age>i.wind))return-2;let _=t.height&&t.action.wind-t.action.age>i.wind&&!i.air,w=0;for(let M of o)if(f){let v=M.x-m.x,T=M.z-m.z,y=v*Math.sin(r)+T*Math.cos(r);y>=0&&y<x.length+.74&&Math.abs(v*Math.cos(r)-T*Math.sin(r))<1.15&&w++}else!p&&!_&&Vn(e,s,i,M,.09)&&w++;let b=w/o.length;return u?83:i.retreat&&c<4.3&&Ge(m,e)>1.4?32:b?i.damage*(.48+.52*b)+(i.shove&&Ge(t,yn(n,t,dt(e,t),i.shove))<i.shove-.03?10:0)-(i.retreat&&c>4.3?9:0):i.travel&&c>i.reach&&c<i.reach+2.7&&!p?5:f&&x.wall&&c<=i.reach?4:p&&c<=i.reach?3:-1}function tw(n,e,t,i="balanced",s){let r=n.actors[e],o=n.actors[1-e],a=m0[t],l=k1[i];if(!a||!l||!wt[r.kind])throw Error("\u65E0\u6548\u7684\u804C\u4E1A\u3001\u6253\u6CD5\u6216\u6863\u4F4D");let c=Math.floor(n.tick/a.period),h=n.seed??0,d=Ge(r,o),u=dt(r,o),f=ya(h,c,e),m=(ya(h^8713,c,e)*2-1)*a.error,x=ya(h,Math.floor(n.tick/49),e)<.5?-1:1,p=F1(n,r,o),g=f<Math.min(1,a.read*l[2])?p:null,_=Q3(n,r,o,a,l,x,g),w=0,b=null,M=fi(r),v=Math.min(a.period,9),T=r.action?r.action.wind+r.action.recovery-r.action.age:0,y=ke(r,"fire");for(let A of hi){let R=ke(r,A),L=R.wind+(R.shape==="bolt"?d/((R.speed??15)*Ct):0),F=[];for(let te=0;te<a.samples;te++)F.push(j3(o,L,a.lead*(te+1)/a.samples));let X=F.at(-1),k=(Zl(R)&&g?dt(r,g.from):R.shape==="cross"?u:dt(r,X))+m,G=Ge(r,X),$=_s(n,r,R,A,k,G),H;if(A==="dash"?H=g&&g.left<=a.period+3?62:d>5.3&&d<4.4+y.reach&&y.shape!=="bolt"&&(ke(o,"fire").shape==="bolt"||i==="rush")?6:-1:H=ew(n,r,o,R,$,k,F,g,t,d),s&&s.options++,!(r.stun>v*Ct||r.dash>v*Ct||r.cd[A]>v*Ct)&&!(r.action&&T>v&&(A==="dash"?!js(r):A!==M))&&!(M==="slash"&&!g&&d>4.3)&&H>w&&(w=H,b={..._,angle:k,distance:G,[A]:!0},A==="dash"&&!g&&(b.x=Math.sin(u),b.z=Math.cos(u)),A==="dash"&&g)){let te=dt(g.from,r)+x*.78;b.x=Math.sin(te),b.z=Math.cos(te)}}return s&&(s.decisions++,s.options++,s.projections+=a.samples*4,s.headings+=a.directions),b??{..._,angle:u+m,distance:d}}function nw(n,e,t,i,s){let r=n.actors[e],o=n.actors[1-e],{warning:a,pause:l,stride:c}=s,h=i?.count??0,d=ke(r,"fire"),u=ke(r,"slash"),f=Math.max(0,d.damage-13)*(s.powerDelay??0),m=s.technique&&!r.action&&!r.stun&&!r.cd.slash;if(i?.prepare){if(n.tick<i.strikeTick)return i;let{angle:v,distance:T,prepare:y}=i,A=ke(r,y);return{angle:v,distance:T,[y]:!0,count:h+1,restUntil:n.tick+A.wind+A.recovery+l+f+Math.floor(12*ya(n.seed??0,h,e))}}if(m&&Zl(u)&&n.tick%16===0){let v=F1(n,r,o);if(v&&!v.area&&v.left<=u.wind&&ya(n.seed??0,n.tick,e)<.62)return{angle:dt(r,v.from),slash:!0,count:h,restUntil:n.tick+u.wind+u.recovery+l}}if(n.tick<i?.restUntil){let v={count:h,angle:i.angle,restUntil:i.restUntil};if(s.flank&&!r.action&&!r.stun&&(s.technique||h%2===0)){let T=ya(n.seed??0,h,e)<.5?1:-1;v.x=Math.cos(v.angle)*T*s.flank,v.z=-Math.sin(v.angle)*T*s.flank}return v}if(n.tick<i?.walkUntil)return i;let x=Ge(r,o),p=dt(r,o),_=(d.shape==="bolt"?6:Math.min(2.2,d.reach*.88))*Math.min(1.1,k1[t][0]);if(m&&h>=1&&x<5&&!Zl(u))return{angle:p,distance:x,slash:!0,count:h,restUntil:n.tick+u.wind+u.recovery+l};let w=ke(r,"spell"),b=s.technique&&!h&&x<=Math.min(8,w.range??w.reach)&&!sn(n,r,o);if(x>_&&!b){let v=p;if(ys(n,r,p,x,.48)<x-.001){let y=xc();y.set(o);let A=y.step(n,r);(A.x||A.z)&&(v=Math.atan2(A.x,A.z))}let T=Math.min(s.pace,(x-_+.2)/(wt[r.kind].speed*c*Ct));return{count:h,angle:v,x:T*Math.sin(v),z:T*Math.cos(v),walkUntil:n.tick+c}}if(n.tick<50||r.stun||r.action)return{count:h,angle:p};let M=(b||(h+1)%s.cadence===0)&&!r.cd.spell?"spell":"fire";return{count:h,angle:p,distance:x,prepare:M,strikeTick:n.tick+a}}function O1(n,e,t,i="balanced",s,r){if(bi[t]?.warning)return nw(n,e,i,s,bi[t]);let o=n.actors[e],a=n.actors[1-e];if(!s||n.tick%bi[t].period===0){let f=tw(n,e,t,i,r);return{...f,bearingOffset:f.angle-dt(o,a),rangeOffset:f.distance-Ge(o,a)}}let{x:l,z:c,bearingOffset:h,rangeOffset:d}=s,u={x:l,z:c,bearingOffset:h,rangeOffset:d,angle:dt(o,a)+h,distance:Math.max(0,Ge(o,a)+d)};return n.tick%bi[t].period<9?{...s,...u}:u}var m0,$l,bi,ao,k1,ya,Zl,B1=at(()=>{gf();Jn();zn();m0=[{name:"Level 4",period:16,directions:4,samples:1,lead:0,error:.26,read:.32},{name:"Level 5",period:10,directions:8,samples:2,lead:.45,error:.12,read:.7},{name:"Level 6",period:6,directions:12,samples:3,lead:.76,error:.045,read:.95}],$l=m0.length,bi=[...m0,{name:"Level 1",warning:30,pause:50,stride:16,pace:.72,cadence:3},{name:"Level 2",warning:16,pause:16,powerDelay:4,flank:.48,stride:14,pace:.84,cadence:3},{name:"Level 3",warning:7,pause:6,powerDelay:2,stride:12,pace:.94,cadence:2,flank:.95,technique:!0}],ao=[3,4,5,0,1,2],k1={balanced:[1,.32,1],rush:[.76,.08,.8],kite:[1.23,.67,1],counter:[1.04,.38,1.22]},ya=(n,e,t)=>{let i=Math.imul(n^Math.imul(e+1,2654435761)^Math.imul(t+1,2246822519),2146121005);return i=Math.imul(i^i>>>16,2221713035),((i^i>>>16)>>>0)/4294967296},Zl=n=>n.shape==="guard"||n.shape==="shield"});function z1(n,e,t=!1,i=["J","K","L","\u7A7A\u683C"]){let[s,r]=n.actors,o=ke(r),a=r.action,l=a?a.wind-a.age:0,c=ke(s,"slash"),h=ke(s,"spell"),d=t?c.name:i[1],u=t?h.name:i[2];if(s.stun)return"";if(e==="block"&&fi(s)==="spell")return"\u5DF2\u683C\u6321 \xB7 \u73B0\u5728\u6309 "+u+" \u53CD\u51B2";if(e==="flank"&&a&&o.shape==="shield"&&l>0){if(s.action?.key==="spell")return"";if(s.action?.key==="slash"&&s.action.age<s.action.wind)return!t&&d==="K"?"\u7A7F\u5F71\u4E2D \xB7 \u53CD\u65B9\u5411 + L \u80CC\u523A":"\u7A7F\u5F71\u4E2D \xB7 \u91CD\u65B0\u6307\u5411\u5BF9\u624B";if(ji(r,s)&&Ge(r,s)<=h.reach&&!s.cd.spell)return"\u5DF2\u7ECF\u7ED5\u80CC \xB7 \u63A5 "+u;if(!s.cd.slash&&!sn(n,s,r))return!t&&d==="K"?"\u9762\u5411\u5BF9\u624B \xB7 \u505C\u6B65\u6309 K \u7A7F\u5230\u80CC\u540E":"\u6307\u5411\u5BF9\u624B\u80CC\u540E \xB7 \u6309 "+d+" \u7A7F\u5230\u80CC\u540E"}if(!a||l<=0)return"";if(e==="block"&&o.pierce&&!s.cd.slash)return"\u6B63\u9762\u8FCE\u7BAD \xB7 \u6309 "+d+" \u4E3E\u76FE";if(!Vn(r,a,o,s))return"";if(e==="jump"){if(s.action?.key==="slash")return s.action.wind-s.action.age<=l?"\u8FD9\u6B21\u8DF3\u65E9\u4E86 \xB7 \u4F1A\u5148\u843D\u5730":s.action.age+l<Bn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u8FD8\u6CA1\u79BB\u5730":"\u4FDD\u6301\u817E\u7A7A \xB7 \u7B49\u843D\u661F\u843D\u4E0B";if(s.cd.slash||s.action)return"";if(l>c.wind)return"\u5148\u7B49\u4E00\u7B49 \xB7 \u843D\u661F\u8FD8\u5728\u84C4\u529B";if(l>Bn)return"\u73B0\u5728\u6309 "+d+" \xB7 \u8DF3\u8FC7\u843D\u661F"}return e==="flash"&&!s.cd.dash&&!s.action?"\u6307\u5411\u5708\u5916\u7A7A\u5730 \xB7 \u6309"+(t?"\u95EA\u73B0":"\u7A7A\u683C")+"\u51FA\u5708":e==="parry"&&!s.cd.slash&&!s.action&&l<=c.wind?"\u73B0\u5728\u6309 "+d+" \xB7 \u67B6\u53CD\u7A81\u523A":""}function V1(n,e,t){let[i]=n.actors;if(!e.find(a=>a.type==="hit"&&a.target===0&&a.amount))return"";let r=ke(i,"slash"),o=i.cd.slash?r.cooldown-Math.round(i.cd.slash/Ct):null;return t==="jump"?o!==null&&o<Bn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u79BB\u5730\u9700\u8981 "+(Bn*Ct).toFixed(2)+" \u79D2":o!==null&&o>=r.wind?"\u8DF3\u65E9\u4E86 \xB7 \u843D\u661F\u524D\u5DF2\u7740\u5730":"\u843D\u661F\u547D\u4E2D \xB7 \u91D1\u5708\u5C55\u5F00\u4E00\u534A\u65F6\u6309\u8DF3\u5288":t==="parry"?o!==null&&o>=r.wind?"\u67B6\u53CD\u592A\u65E9 \xB7 \u9632\u5FA1\u5DF2\u7ED3\u675F":"\u7A81\u523A\u547D\u4E2D \xB7 \u770B\u5230\u76F4\u7EBF\u518D\u67B6\u53CD":t==="flash"?i.cd.dash?"\u95EA\u73B0\u540E\u4ECD\u5728\u5708\u5185 \xB7 \u6362\u4E2A\u65B9\u5411\u907F\u5F00\u63A9\u4F53":"\u843D\u661F\u547D\u4E2D \xB7 \u8BD5\u7740\u5411\u5708\u5916\u95EA\u73B0":t==="block"?o!==null&&o>=r.wind?"\u4E3E\u76FE\u8FC7\u65E9 \xB7 \u7BAD\u5230\u65F6\u5DF2\u6536\u76FE":i.action?.key==="slash"?"\u7BAD\u4ECE\u4FA7\u540E\u65B9\u6253\u5165 \xB7 \u9762\u5411\u5C04\u624B\u4E3E\u76FE":"\u6CA1\u63A5\u4F4F\u7BAD \xB7 \u7B49\u7EFF\u7EBF\u51FA\u73B0\u518D\u4E3E\u76FE":""}var G1=at(()=>{Jn();zn()});function sw(n){let{shape:e,wind:t,recovery:i}=n,s=e==="shield"||e==="guard",r=e==="flash",o=e==="bolt",a=n.speed||15,l=o?Math.ceil((n.reach-Fn)/(a*Ct)):0,c=t+i,h=Math.max(c,o?t+l:0);return{defense:s,flash:r,bolt:o,speed:a,flight:l,end:h,lock:c}}function rw(n,e){let[,t,i,s]=e;if(n.near&&t==="K")return"\u505C\u6B65\u6CBF\u671D\u5411\u65BD\u653E "+ni(n.near)+"\uFF0C\u6309\u4F4F\u65B9\u5411\u65BD\u653E "+ni(n.range??n.reach)+"\u3002"+(n.shape==="cross"?"\u7A7F\u8FC7\u5BF9\u624B\u540E\u6309\u53CD\u65B9\u5411 + L \u80CC\u523A\u3002":n.shape==="jump"?"\u8D77\u624B 0.10 \u79D2\u540E\u817E\u7A7A\u3002":"\u8D77\u624B\u65F6\u786E\u5B9A\u843D\u70B9\u3002");switch(n.shape){case"guard":return`\u8FD1\u8EAB\u67B6\u53CD\u81EA\u52A8\u56DE\u51FB ${n.damage} \u70B9\u3002\u5F39\u56DE\u98DE\u5F39\u8FFD\u52A0 7 \u70B9\u3002\u67B6\u53CD\u6210\u529F\u53EF\u9A6C\u4E0A\u7528\u4EFB\u610F\u5DF2\u5C31\u7EEA\u7684\u62DB\u5F0F\u3002`;case"shield":return`\u6321\u4F4F\u540E\u53EF\u4EE5\u7528 ${i} \u63A5\u76FE\u51B2\uFF0C\u683C\u6321\u671F\u95F4\u548C\u6536\u62DB\u671F\u95F4\u90FD\u80FD\u63A5\u3002\u76FE\u53EA\u4FDD\u62A4\u6B63\u9762 ${v0(n.arc)}\u3002`;case"flash":return"\u95EA\u73B0\u671F\u95F4\u514D\u4F24\uFF0C\u5899\u548C\u63A9\u4F53\u4F1A\u622A\u77ED\u4F4D\u79FB\u3002\u51FA\u62DB\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u53EF\u7528\u95EA\u73B0\u53D6\u6D88\u5269\u4F59\u6536\u62DB\u3002";case"target":return"\u8D77\u624B 0.18 \u79D2\u540E\u79FB\u52A8\u52A0\u5FEB\uFF0C\u843D\u661F\u4ECD\u4F1A\u6253\u5411\u539F\u5148\u9501\u5B9A\u7684\u843D\u70B9\u3002";case"jump":return`\u8D77\u624B ${zs(Bn)} \u65F6\u817E\u7A7A\uFF0C\u76F4\u5230\u843D\u5730\u3002\u7A7A\u4E2D\u80FD\u8EB2\u8FC7\u5730\u9762\u6280\u548C\u4E00\u822C\u6325\u780D\uFF0C\u4ECD\u53EF\u80FD\u88AB\u98DE\u5F39\u3001\u7A81\u523A\u6216\u65A5\u73AF\u51FB\u4E2D\u3002`;case"circle":return"\u51FB\u843D\u7A7A\u4E2D\u7684\u5BF9\u624B\u65F6\u8FFD\u52A0 8 \u70B9\u4F24\u5BB3\uFF0C\u5E76\u6253\u65AD\u5BF9\u65B9\u5F53\u524D\u62DB\u5F0F\u3002";case"cross":return`\u628A\u5149\u6807\u653E\u5230\u5BF9\u624B\u8EAB\u540E\uFF0C\u7A7F\u8FC7\u53BB\u540E\u91CD\u65B0\u7784\u51C6\uFF0C\u63A5 ${i} \u80CC\u523A\u3002\u5899\u548C\u63A9\u4F53\u4F1A\u6321\u4F4F\u7A7F\u5F71\u3002`;case"bolt":return n.pierce?`\u7A7F\u7B2C\u4E00\u5C42\u63A9\u4F53\u540E\u5C11\u6253 9 \u70B9\uFF0C\u7B2C\u4E8C\u5C42\u4F1A\u62E6\u7BAD\u3002\u524D ${zs(n.wind/2)} \u53EF\u7528 ${t} \u8DC3\u5C04\u64A4\u62DB\uFF0C\u4E24\u62DB\u90FD\u8FDB\u51B7\u5374\u3002`:n.retreat?`\u6700\u591A\u540E\u8DC3 ${ni(n.retreat)}\u3002\u817E\u7A7A\u53EF\u8D8A\u8FC7\u5730\u9762\u6280\uFF0C\u843D\u5730\u624D\u4F1A\u51FA\u7BAD\u3002`:"\u98DE\u5F39\u53EF\u88AB\u5251\u58EB\u5F39\u56DE\uFF0C\u4E5F\u80FD\u88AB\u76FE\u536B\u6B63\u9762\u6321\u4F4F\u3002";default:return n.back?"\u80CC\u540E\u6307\u76EE\u6807\u671D\u5411\u7684\u53CD\u65B9\u5411\uFF0C\u4E24\u4FA7\u5404 60\xB0\u3002\u6B63\u9762\u547D\u4E2D\u4ECD\u6709\u57FA\u7840\u4F24\u5BB3\u3002":n.shove?`\u6700\u591A\u63A8\u5F00\u654C\u4EBA ${ni(n.shove)}\u3002\u628A\u654C\u4EBA\u649E\u5230\u5899\u6216\u63A9\u4F53\u65F6\u8FFD\u52A0 ${n.wall} \u70B9\u4F24\u5BB3\u3002`:n.ground?"\u5730\u9762\u6280\u53EF\u8D8A\u8FC7\u76FE\u548C\u67B6\u53CD\uFF0C\u817E\u7A7A\u548C\u95EA\u73B0\u53EF\u907F\u5F00\u3002":`\u6765\u4E0D\u53CA\u8D70\u51FA\u8303\u56F4\u65F6\uFF0C\u53EF\u4EE5\u7528 ${s} \u95EA\u73B0\u3002\u4E5F\u53EF\u4EE5\u63D0\u524D\u62C9\u5F00\u8DDD\u79BB\u3002`}}function ow(n){let{shape:e,reach:t}=n;switch(e){case"guard":return["\u5468\u8EAB\u67B6\u53CD","\u8FD1\u8EAB\u56DE\u51FB "+ni(t)];case"shield":return["\u6B63\u9762 "+v0(n.arc)];case"target":case"jump":return["\u843D\u70B9\u6700\u8FDC "+ni(n.range),"\u5224\u5B9A\u534A\u5F84 "+ni(t)];case"arc":return["\u5224\u5B9A\u534A\u5F84 "+ni(t),"\u6247\u9762 "+v0(n.arc)];case"line":return["\u5224\u5B9A\u957F "+ni(t),"\u5224\u5B9A\u5BBD "+ni(2*n.width),"\u4F4D\u79FB\u6700\u591A "+ni(n.travel)];case"circle":return["\u5224\u5B9A\u534A\u5F84 "+ni(t)];case"bolt":return["\u5F39\u5FC3\u6700\u8FDC "+ni(t),"\u5224\u5B9A\u5BBD "+ni(2*Ei),(n.speed||15)+" \u7C73/\u79D2"];default:return["\u4F4D\u79FB\u6700\u591A "+ni(t)]}}function aw(n){return n.shape==="shield"||n.shape==="cross"||n.shape==="flash"?["\u2014","\u65E0\u76F4\u63A5\u4F24\u5BB3"]:n.shape==="guard"?[n.damage,"\u8FD1\u8EAB\u56DE\u51FB"]:n.wall?[n.damage+" / "+(n.damage+n.wall),"\u547D\u4E2D / \u649E\u5899"]:n.back?[n.damage+" / "+(n.damage+n.back),"\u6B63\u9762 / \u80CC\u540E"]:n.pierce?[n.damage+" / "+(n.damage-9),"\u547D\u4E2D / \u7A7F\u63A9\u4F53"]:n.shape==="circle"?[n.damage+" / "+(n.damage+8),"\u547D\u4E2D / \u51FB\u843D"]:[n.damage,"\u4F24\u5BB3"]}function W1(n,e){let t=n*Math.cos(e),i=n*Math.sin(e);return`M0 0 L${t} ${-i} A${n} ${n} 0 ${e>Math.PI/2?1:0} 1 ${t} ${i} Z`}function hw(n){let{shape:e,reach:t,range:i,arc:s,retreat:r,travel:o,ground:a,pierce:l,width:c}=n,h=0,d=t,u=3.35,f="",m="",x="",p=[];switch(e){case"arc":f=`<path d="${W1(t,s)}" class="gb-area"/>`,u=Math.max(u,t+.65),p=[[t*.62,.42],[t*.5,t*Math.sin(s)+.48]];break;case"line":f=`<rect x="0" y="${-c}" width="${t}" height="${2*c}" class="gb-area"/>`,m=Kl(.4,o),p=[[t*.77,c*.38],[t*.77,c+.68]];break;case"bolt":{let g=-(r??0);f=`<rect x="${g+Fn-Ei}" y="${-Ei}" width="${t-Fn+2*Ei}"
        height="${2*Ei}" rx="${Ei}" class="gb-area"/>`,r&&(m=Kl(0,g)),l&&(x=_a(6,0,1.05,"gb-cover")+'<path d="M5.45 .45l.76-.63m-.24 .63 .66-.89" class="gb-axis"/>'),p=[[g+t*.64,Ei*.3],[g+t*.64,1.78]],h=g,d=g+t;break}case"circle":f=_a(0,0,t,"gb-area"),h=-t,u=t+1.24,p=[[t*.65,.55],[t*.6,-(t+.15)]];break;case"target":case"jump":f=_a(i,0,t,"gb-area"),m=Kl(0,i),p=[[i+t*.36,.48],[i+t*.36,t+.57]],d=i+t,u=Math.max(u,t+1.4);break;case"guard":f=_a(0,0,t,"gb-area"),h=-t,u=t+1.15,p=[[t*.52,.43],[t+.62,.5]];break;case"shield":{let g=t+.9;f=`<path d="${W1(g,s)}" class="gb-area"/>`,d=g+.9,p=[[g*.73,.1],[-1.4,-1.5]];break}case"cross":m=Kl(0,t),x=_a(t-n.beyond,0,.42,"gb-dummy");break;case"flash":m=Kl(0,t);break}return{start:h,end:d,vertical:u,area:f,movement:m,landmark:x,sample:p,ground:a}}function uw(n,e){let{start:t,end:i,vertical:s,area:r,movement:o,landmark:a,sample:l,ground:c}=hw(n),h=Math.max(1.7,(i-t)*.115),d=Math.min(516/(i-t+h*2),209/(2*s)),u=280-(t+i)*d/2,f=d<22?5:1,m=126;e.innerHTML=`
    <defs>
      <pattern id="gb-grid" x="${u}" y="${m}" width="${d}" height="${d}" patternUnits="userSpaceOnUse">
        <path d="M${d} 0H0V${d}"/>
      </pattern>
      <pattern id="gb-hatch" width=".34" height=".34" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <path d="M0 0V.34"/>
      </pattern>
    </defs>
    <rect width="560" height="260" fill="url(#gb-grid)"/>
    <path d="M8 ${m}H552 M${u} 16V237" class="gb-axis"/>
    <g transform="translate(${u} ${m}) scale(${d})">
      <g class="gb-area-group ${c?"gb-ground":""}">${r}</g>
      ${o}
      ${a}
      ${l.map(([x,p],g)=>cw(x,p,g===0)).join("")}
    </g>
    <g class="gb-ruler-labels" aria-hidden="true">
      <path d="M24 230v8m0-4h${d*f}m0-4v8" class="gb-ruler"/>
      <text x="24" y="223" class="gb-distance">${f} \u7C73</text>
      <path d="M472 234h62m-7-4 7 4-7 4" class="gb-ruler"/>
      <text x="472" y="223" class="gb-distance">\u7784\u51C6\u65B9\u5411</text>
    </g>
    <circle cx="${u}" cy="${m}" r="4.5" class="gb-origin"/>
    <g class="gb-caster">${lw()}</g>
    <g class="gb-shot">
      <path d="M-21 0H0" class="gb-trail"/>
      <circle r="4.5"/>
    </g>`;for(let x of e.querySelectorAll(".gb-example"))x.setAttribute("transform",`scale(${1/d})`);return{scale:d,shift:u,origin:m,zone:e.querySelector(".gb-area-group"),caster:e.querySelector(".gb-caster"),shot:e.querySelector(".gb-shot")}}function fw(n,e,t){let{shape:i,wind:s,reach:r,range:o,travel:a,retreat:l,recovery:c}=n,{defense:h,flash:d,bolt:u,flight:f,speed:m,lock:x}=e,p=(i==="jump"||l)&&t>=Bn&&t<s,g=X1((t-Bn+1)/Math.max(1,s-Bn+1),0,1),_=u&&t>=s&&t<s+f,w=0;d&&(w=r),l&&(w=-l*g),i==="jump"&&(w=o*g),i==="cross"&&t>=s&&(w=r),a&&t>=s&&(w=a);let b=t>=x?"\u52A8\u4F5C\u7ED3\u675F":"\u6536\u62DB",M=b;return h?M=t<s?i==="shield"?"\u4E3E\u76FE\u751F\u6548":"\u67B6\u53CD\u751F\u6548":b:d?M=t<c?"\u95EA\u73B0\u514D\u4F24":"\u95EA\u73B0\u7ED3\u675F":p?M="\u817E\u7A7A":t<s?M="\u8D77\u624B":_?M=t===s?"\u53D1\u5C04":"\u98DE\u5F39\u5728\u9014":t===s&&(M=i==="cross"?"\u7A7F\u5F71\u5230\u8FBE":"\u653B\u51FB\u5224\u5B9A"),{x:w,airborne:p,turn:!1,projectile:_,shot:w+Math.min(r,Fn+(1+t-s)*m*Ct),active:h?t<s:d?t<c:u?_:t===s,after:h?t>=s:t>s&&!_,label:M}}function dw(n){return n.shape==="guard"?"\u5708\u5185\u67B6\u53CD\u53EF\u56DE\u51FB \xB7 \u5708\u5916\u4ECD\u53EF\u6321\u62DB":n.shape==="shield"?"\u793A\u610F\u6B63\u9762\u683C\u6321\u89D2\u5EA6 \xB7 \u4FA7\u540E\u65B9\u9732\u7A7A":n.shape==="cross"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5706\u70B9\u4E3A\u793A\u4F8B\u5BF9\u624B":n.shape==="flash"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5B9E\u70B9\u4E3A\u8D77\u6B65\u4F4D\u7F6E":"\u4FEF\u89C6\u793A\u610F \xB7 \u2713 \u8303\u56F4\u5185 \xB7 \xD7 \u8303\u56F4\u5916"}function q1(){if(Gu)return Gu;let n=document.createElement("dialog");n.className="guild-book",n.setAttribute("aria-labelledby","gb-title"),n.innerHTML=`
    <div class="gb-shell">
      <div class="gb-header">
        <h2 id="gb-title">\u804C\u4E1A\u62DB\u5F0F</h2>
        <button type="button" class="gb-close" aria-label="\u5173\u95ED\u804C\u4E1A\u62DB\u5F0F">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      <div class="gb-classes" role="tablist" aria-label="\u804C\u4E1A">
        ${Object.entries(wt).map(([v,T])=>`
          <button type="button" data-kind="${v}" id="gb-kind-${v}" role="tab" aria-controls="gb-profession" style="--gb-kind:${g0[v][0]}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${g0[v][1]}"/></svg>
            <span>${T.name}</span>
          </button>`).join("")}
      </div>
      <div id="gb-profession" role="tabpanel">
        <div class="gb-skills" role="tablist" aria-label="\u62DB\u5F0F"></div>
        <div class="gb-detail" id="gb-detail" role="tabpanel">
          <div class="gb-figure">
            <div class="gb-figure-head"><span class="gb-figure-state"></span><span class="gb-figure-legend"></span></div>
            <svg class="gb-map" role="img" viewBox="0 0 560 260" aria-label="\u6280\u80FD\u4FEF\u89C6\u793A\u610F\uFF0C\u542B\u7C73\u5236\u6807\u5C3A\u548C\u7784\u51C6\u65B9\u5411"></svg>
            <div class="gb-measures" aria-label="\u8303\u56F4\u4E0E\u89D2\u5EA6"></div>
            <div class="gb-playback">
              <button class="gb-play" type="button"></button>
              <label class="gb-timeline">
                <span class="gb-segments" aria-hidden="true"></span>
                <input type="range" min="0" step="1" aria-label="\u62DB\u5F0F\u65F6\u95F4">
              </label>
              <span class="gb-counter" aria-hidden="true"></span>
            </div>
          </div>
          <div class="gb-instructions">
            <div class="gb-name"><kbd></kbd><h3></h3></div>
            <p class="gb-intent"></p>
            <div class="gb-stats"></div>
            <div class="gb-tell"><b>\u770B\u54EA\u91CC</b><p></p></div>
            <div class="gb-answer"><b>\u600E\u4E48\u8EB2</b><p></p></div>
            <p class="gb-interactions"></p>
          </div>
        </div>
      </div>
      <div class="gb-foot">\u51B7\u5374\u4ECE\u62DB\u5F0F\u5F00\u59CB\u8BA1\u65F6\u3002\u8F93\u5165\u6700\u591A\u53EF\u63D0\u524D 0.18 \u79D2\u6392\u961F\u3002</div>
    </div>`,document.body.append(n);let e=v=>n.querySelector(v),t=e(".gb-play"),i=e("input"),s=e(".gb-classes"),r=e(".gb-skills"),o,a,l,c,h,d=x0,u=0,f=0,m=0,x=0,p=!1;function g(v){u=X1(v,0,c.end),i.value=u;let T=fw(l,c,u);e(".gb-figure-state").textContent=T.label,e(".gb-counter").textContent=zs(u),i.setAttribute("aria-valuetext",zs(u)+"\uFF0C"+T.label),h.zone.classList.toggle("gb-active",T.active),h.zone.classList.toggle("gb-after",T.after),h.caster.classList.toggle("gb-airborne",!!T.airborne),h.caster.setAttribute("transform",`translate(${h.shift+T.x*h.scale} ${h.origin})${T.turn?" rotate(180)":""}`),h.shot.classList.toggle("gb-flying",T.projectile),h.shot.setAttribute("transform",`translate(${h.shift+T.shot*h.scale} ${h.origin})`)}function _(){cancelAnimationFrame(f),f=0,t.textContent=u>=c?.end?"\u21BB \u91CD\u64AD":"\u25B6 \u6162\u653E"}function w(v){if(!n.open){_();return}m||(m=v);let T=x+Math.floor((v-m)*iw/(Ct*1e3));if(T>c.end){_();return}T!==u&&g(T),f=requestAnimationFrame(w)}function b(v,T,y){_(),o=Object.hasOwn(wt,v)?v:"duelist",a=hi.includes(T)?T:"spell",l=wt[o].skills[a],c=sw(l),n.style.setProperty("--gb-accent",g0[o][0]);for(let H of s.children){let te=H.dataset.kind===o;H.setAttribute("aria-selected",String(te)),H.tabIndex=te?0:-1}if(e("#gb-profession").setAttribute("aria-labelledby","gb-kind-"+o),r.childElementCount===0)for(let H of hi){let te=document.createElement("button");te.type="button",te.id="gb-skill-"+H,te.dataset.key=H,te.setAttribute("role","tab"),te.setAttribute("aria-controls","gb-detail"),te.innerHTML="<kbd></kbd><span></span>",r.append(te)}for(let[H,te]of[...r.children].entries()){let K=hi[H]===a;te.setAttribute("aria-selected",String(K)),te.tabIndex=K?0:-1,te.firstElementChild.textContent=d[H],te.lastElementChild.textContent=wt[o].skills[hi[H]].name}e("#gb-detail").setAttribute("aria-labelledby","gb-skill-"+a),e(".gb-name kbd").textContent=d[hi.indexOf(a)],e(".gb-name h3").textContent=l.name;let[A,R,L]=a==="dash"?H1.dash:H1[o][a];e(".gb-intent").textContent=A,e(".gb-tell p").textContent=R,e(".gb-answer p").textContent=L,e(".gb-interactions").textContent=rw(l,d),e(".gb-figure-legend").textContent=dw(l),e(".gb-measures").innerHTML=ow(l).map(H=>`<span>${H}</span>`).join("");let F=c.defense?[zs(l.wind),"\u7ACB\u5373\u751F\u6548"]:c.flash?[zs(l.recovery),"\u7ACB\u5373\u514D\u4F24"]:[zs(l.wind),c.bolt?"\u6309\u4E0B\u5230\u51FA\u5F39":"\u6309\u4E0B\u5230\u5224\u5B9A"],X=[aw(l),F,[zs(l.cooldown),"\u51B7\u5374"]];c.flash||X.splice(2,0,[zs(l.recovery),"\u6536\u62DB"]),e(".gb-stats").innerHTML=X.map(([H,te])=>`<div><strong>${H}</strong><span>${te}</span></div>`).join(""),h=uw(l,e(".gb-map")),i.max=c.end;let k=100*l.wind/c.end,G=100*l.recovery/c.end,$=c.flash?[100,0,0]:[k,G,Math.max(0,100-k-G)];e(".gb-segments").style.gridTemplateColumns=$.map(H=>H+"%").join(" "),e(".gb-segments").innerHTML=`<i class="${c.defense||c.flash?"gb-window":"gb-wind"}"></i><i class="gb-recovery"></i><i class="gb-flight"></i>`,p=!0,g(l.wind&&!c.defense?l.wind:0),_(),y&&e(y)?.focus()}function M(v,T,y){v.addEventListener("click",A=>{let R=A.target.closest(T);R&&y(R)}),v.addEventListener("keydown",A=>{let R={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:0,End:0};if(!Object.hasOwn(R,A.key))return;let L=[...v.querySelectorAll(T)],F=L.indexOf(A.target);if(F<0)return;A.preventDefault();let X=(F+R[A.key]+L.length)%L.length;y(L[A.key==="Home"?0:A.key==="End"?L.length-1:X])})}return M(s,"[data-kind]",v=>b(v.dataset.kind,a,"#"+v.id)),M(r,"[data-key]",v=>b(o,v.dataset.key,"#"+v.id)),e(".gb-close").onclick=()=>n.close(),t.onclick=()=>{if(f){_();return}(u>=c.end||p)&&g(0),p=!1,t.textContent="\u2161 \u6682\u505C",x=u,m=0,f=requestAnimationFrame(w)},i.oninput=()=>{p=!1,g(Number(i.value)),_()},n.addEventListener("keydown",v=>v.stopPropagation()),n.addEventListener("keyup",v=>v.stopPropagation()),n.addEventListener("cancel",_),n.addEventListener("close",_),Gu={open(v,T="spell",y=x0){d=x0.map((A,R)=>y?.[R]||A),b(v,T),n.open||n.showModal(),n.scrollTop=0,e("#gb-kind-"+o).focus({preventScroll:!0})}},Gu}var g0,H1,iw,zs,ni,v0,X1,x0,_a,Kl,lw,cw,Gu,Y1=at(()=>{Jn();zn();g0={duelist:["#81e9d3","M4 20 19 5m-3 0h3v3M6 13l5 5m-6-2-2 2 3 3 2-2"],breaker:["#ffab7f","m4 20 7-7m-4 0 4 4m-1-5L17 4l3 3-7 8z"],arcanist:["#dec0ff","M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"],ranger:["#c9e787","M5 4c10 1 14 5 15 15M5 4l15 15m-15 1L18 7m-5 0h5v5"],shade:["#ff9db6","M4 7c5-3 11-3 16 0-1 7-4 11-8 13-4-2-7-6-8-13zm3 4 3 1m7-1-3 1"],warden:["#a4cbff","M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6zm0 5v8m-4-4h8"]},H1={duelist:{fire:["\u8D34\u8EAB\u671D\u524D\u5FEB\u65A9\u3002","\u8EAB\u524D\u7684\u77ED\u6247\u9762\u5F88\u5FEB\u4EAE\u8D77\u3002","\u9000\u5230\u6247\u9762\u5916\uFF0C\u6216\u5728\u8FD1\u8EAB\u65F6\u7528\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u67B6\u4F4F\u5200\u5251\u548C\u98DE\u5F39\u3002","\u5251\u58EB\u5468\u8EAB\u4EAE\u8D77\u67B6\u53CD\u7279\u6548\u3002","\u7B49\u67B6\u53CD\u7ED3\u675F\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u5148\u5224\u5B9A\u524D\u65B9\u76F4\u7EBF\uFF0C\u518D\u5411\u524D\u51B2\u3002\u4E5F\u80FD\u51FB\u4E2D\u7A7A\u4E2D\u7684\u5BF9\u624B\u3002","\u76F4\u7EBF\u7A84\u9053\u4EAE\u8D77\uFF0C\u5251\u58EB\u9501\u5B9A\u65B9\u5411\u3002","\u6A2A\u79FB\u79BB\u5F00\u7A84\u9053\u3002\u6B63\u9762\u5E94\u5BF9\u53EF\u4E3E\u76FE\u6216\u67B6\u53CD\u3002"]},breaker:{fire:["\u6A2A\u5411\u6325\u5251\uFF0C\u626B\u8FC7\u9762\u524D\u7684\u4E00\u5927\u7247\u3002","\u524D\u65B9\u5F20\u5F00\u5BBD\u6247\u9762\u3002","\u5F80\u540E\u9000\uFF0C\u8D34\u8EAB\u65F6\u53EF\u4EE5\u7ED5\u80CC\u3002\u8D77\u8DF3\u6216\u67B6\u53CD\u4E5F\u80FD\u907F\u5F00\u3002"],slash:["\u9501\u5B9A\u843D\u70B9\uFF0C\u8DF3\u8FC7\u53BB\u7838\u4E2D\u5708\u5185\u4ECD\u5728\u5730\u4E0A\u7684\u5BF9\u624B\u3002","\u5730\u4E0A\u4EAE\u8D77\u91D1\u5708\uFF0C\u5927\u5251\u58EB\u968F\u540E\u817E\u7A7A\u3002","\u5148\u79BB\u5F00\u91D1\u5708\u3002\u5BF9\u624B\u817E\u7A7A\u540E\uFF0C\u53EF\u7528\u65A5\u73AF\u51FB\u843D\u3002"],spell:["\u84C4\u529B\u540E\u6253\u51FA\u91D1\u8272\u6247\u9762\u3002\u53EA\u6253\u5730\u9762\uFF0C\u53EF\u7A7F\u8FC7\u683C\u6321\u3002","\u91D1\u8272\u6247\u9762\u7684\u4EAE\u8FB9\u5411\u5916\u5C55\u5F00\u3002","\u79BB\u5F00\u6247\u9762\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002\u8D34\u8EAB\u53EF\u7ED5\u5230\u80CC\u540E\u3002"]},arcanist:{fire:["\u6CBF\u7784\u51C6\u65B9\u5411\u53D1\u5C04\u661F\u5F39\uFF0C\u80FD\u6253\u5230\u7A7A\u4E2D\u3002","\u5148\u51FA\u73B0\u7EC6\u957F\u9884\u8B66\u7EBF\uFF0C\u518D\u98DE\u51FA\u4E00\u9897\u661F\u5F39\u3002","\u6A2A\u79FB\u6216\u501F\u63A9\u4F53\u62E6\u4F4F\u661F\u5F39\uFF0C\u67B6\u53CD\u53EF\u628A\u5B83\u5F39\u56DE\u3002"],slash:["\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\u8FF8\u53D1\u5706\u73AF\uFF0C\u63A8\u5F00\u5730\u9762\u654C\u4EBA\u5E76\u51FB\u843D\u7A7A\u4E2D\u654C\u4EBA\u3002","\u6CD5\u5E08\u811A\u8FB9\u4EAE\u8D77\u4E00\u5708\u5149\u3002","\u62C9\u5F00\u8DDD\u79BB\uFF0C\u6216\u5728\u5706\u73AF\u6269\u5F00\u65F6\u95EA\u73B0\u3002\u4E3E\u76FE\u548C\u67B6\u53CD\u90FD\u6321\u4E0D\u4F4F\u3002"],spell:["\u8D77\u624B\u9501\u5B9A\u5730\u9762\uFF0C\u843D\u661F\u8D8A\u8FC7\u63A9\u4F53\u7838\u4E2D\u5708\u5185\u3002","\u91D1\u5708\u51FA\u73B0\u5728\u5730\u4E0A\uFF0C\u76EF\u4F4F\u843D\u70B9\u3002","\u8D76\u5728\u843D\u661F\u524D\u51FA\u5708\u3002\u6765\u4E0D\u53CA\u8D70\u65F6\u7528\u95EA\u73B0\uFF0C\u4E5F\u53EF\u8DF3\u8D77\u6765\u907F\u5F00\u5224\u5B9A\u3002"]},ranger:{fire:["\u5FEB\u901F\u53D1\u5C04\u76F4\u7EBF\u8F7B\u7BAD\uFF0C\u80FD\u6253\u7A7A\u4E2D\u3002","\u6709\u77ED\u6682\u76F4\u7EBF\u9884\u8B66\uFF0C\u968F\u540E\u51FA\u7BAD\u3002","\u6A2A\u79FB\uFF0C\u6216\u8BA9\u63A9\u4F53\u6321\u5728\u4F60\u548C\u5F13\u7BAD\u624B\u4E4B\u95F4\u3002"],slash:["\u5411\u540E\u8DF3\uFF0C\u843D\u5730\u65F6\u671D\u539F\u7784\u51C6\u65B9\u5411\u5C04\u7BAD\u3002","\u540E\u65B9\u51FA\u73B0\u865A\u7EBF\u548C\u843D\u70B9\u5708\u3002","\u79BB\u5F00\u539F\u5148\u7684\u5C04\u7EBF\u3002\u53EF\u4EE5\u7528\u65A5\u73AF\u51FB\u843D\u6B63\u5728\u540E\u8DC3\u7684\u5F13\u7BAD\u624B\u3002"],spell:["\u957F\u8DDD\u79BB\u5C04\u51FB\uFF0C\u7BAD\u53EF\u7A7F\u8FC7\u4E00\u5C42\u63A9\u4F53\u3002","\u51FA\u73B0\u8F83\u957F\u7684\u7EFF\u8272\u76F4\u7EBF\u9884\u8B66\u3002","\u6A2A\u79FB\u79BB\u7EBF\u3002\u53EA\u6709\u4E00\u5C42\u63A9\u4F53\u65F6\uFF0C\u4ECD\u9700\u8981\u8EB2\u7BAD\u6216\u7528\u6B63\u9762\u4E3E\u76FE\u3001\u67B6\u53CD\u3002"]},shade:{fire:["\u8FC5\u901F\u524A\u8FC7\u8EAB\u524D\u4E00\u5C0F\u7247\u6247\u9762\u3002","\u8D34\u8EAB\u65F6\u7559\u5FC3\u523A\u5BA2\u9762\u524D\u7684\u77ED\u6247\u9762\u3002","\u7528\u8EAB\u4F4D\u4FDD\u6301\u8DDD\u79BB\u3002\u8FD1\u8EAB\u4E5F\u53EF\u4EE5\u67B6\u53CD\u3002"],slash:["\u7A7F\u5230\u6307\u5B9A\u7684\u843D\u70B9\uFF0C\u81EA\u5DF1\u7784\u51C6\u4E0B\u4E00\u51FB\u3002","\u7EA2\u8272\u843D\u70B9\u5708\u548C\u865A\u7EBF\u6807\u51FA\u7A7F\u5F71\u53BB\u5411\u3002","\u8C03\u6574\u671D\u5411\uFF0C\u522B\u5728\u843D\u70B9\u9644\u8FD1\u7A7A\u6325\u3002\u7A7F\u5F71\u9014\u4E2D\u4ECD\u53EF\u53D7\u4F24\u3002"],spell:["\u8FD1\u8EAB\u51FA\u624B\u3002\u8D77\u624B\u65F6\u4FBF\u5728\u654C\u4EBA\u80CC\u540E\u4E14\u591F\u8FD1\uFF0C\u6216\u547D\u4E2D\u65F6\u5728\u80CC\u540E\uFF0C\u90FD\u6709\u989D\u5916\u4F24\u5BB3\u3002","\u80CC\u523A\u5DF2\u7ECF\u5BF9\u51C6\u80CC\u8EAB\u65F6\uFF0C\u6247\u9762\u4F1A\u6CDB\u7EA2\u3002","\u9762\u5BF9\u523A\u5BA2\u5E76\u79BB\u5F00\u6247\u9762\uFF0C\u6216\u5728\u547D\u4E2D\u65F6\u67B6\u53CD\u3002"]},warden:{fire:["\u5411\u524D\u6325\u9524\uFF0C\u6253\u4E2D\u6247\u9762\u5185\u7684\u5BF9\u624B\u3002","\u76FE\u536B\u8EAB\u524D\u51FA\u73B0\u6247\u9762\u3002","\u5411\u540E\u9000\u6216\u6A2A\u79FB\u7ED5\u80CC\u3002\u5200\u5251\u548C\u9524\u51FB\u90FD\u53EF\u88AB\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u4E3E\u76FE\uFF0C\u62B5\u6321\u6B63\u9762\u5200\u5251\u548C\u98DE\u5F39\u3002","\u6B63\u9762\u4EAE\u8D77\u84DD\u8272\u76FE\u5F27\uFF0C\u6321\u4F4F\u4E4B\u540E\u76FE\u5F27\u53D8\u4EAE\u3002","\u7ED5\u5230\u76FE\u540E\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u6CBF\u76F4\u9053\u51B2\u950B\uFF0C\u628A\u547D\u4E2D\u7684\u654C\u4EBA\u5F80\u524D\u63A8\u3002","\u76FE\u536B\u524D\u65B9\u51FA\u73B0\u76F4\u9053\uFF0C\u6B64\u65F6\u76FE\u4E0D\u518D\u683C\u6321\u3002","\u6A2A\u79FB\u51FA\u76F4\u9053\uFF0C\u9009\u79BB\u5899\u8FDC\u7684\u4E00\u4FA7\u3002\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u4F1A\u88AB\u76FE\u51B2\u6253\u65AD\u3002"]},dash:["\u671D\u9009\u5B9A\u65B9\u5411\u95EA\u73B0\u3002\u952E\u76D8\u505C\u6B65\u65F6\u6CBF\u6700\u540E\u671D\u5411\u3002","\u77AC\u79FB\u65F6\u539F\u5730\u7559\u4E0B\u95EA\u73B0\u75D5\u8FF9\u3002","\u7B49\u5BF9\u624B\u73B0\u8EAB\u3001\u95EA\u907F\u7ED3\u675F\u518D\u51FA\u62DB\uFF0C\u6216\u9884\u5224\u5176\u843D\u811A\u70B9\u3002"]},iw=.5,zs=n=>(n*Ct).toFixed(2)+" \u79D2",ni=n=>Number(n.toFixed(2))+" \u7C73",v0=n=>Math.round(2*n*180/Math.PI)+"\xB0",X1=(n,e,t)=>Math.max(e,Math.min(t,n)),x0=["J","K","L","\u7A7A\u683C"];_a=(n,e,t,i)=>`<circle cx="${n}" cy="${e}" r="${t}" class="${i}" />`,Kl=(n,e)=>`<line x1="${n}" x2="${e}" y1="0" y2="0" class="gb-route"/>${_a(e,0,.34,"gb-waypoint")}`,lw=()=>'<circle r="7" class="gb-pawn-halo"/><path d="M8 0 -4-5 -2 0 -4 5Z" class="gb-pawn"/>',cw=(n,e,t)=>`<g transform="translate(${n} ${e})"><g class="gb-example ${t?"gb-in":"gb-out"}">
    <circle r="7"/><path d="${t?"m-3 0 2 2 4-4":"m-2.5-2.5 5 5m0-5-5 5"}"/>
  </g></g>`});function $1(n){if(n.stun)return{label:"\u786C\u76F4",time:n.stun.toFixed(2)+"s",state:"stun",fraction:0};if(n.dash)return{label:"\u95EA\u73B0 \xB7 \u907F\u4F24",time:n.dash.toFixed(2)+"s",state:"active",fraction:n.dash/(ke(n,"dash").recovery*Ct)};let e=n.action,t=ke(n);if(!t)return null;let i=e.wind-e.age,s=fi(n);return i===0&&!ba(t)?{label:t.name+" \xB7 "+Z1(t),state:"active",time:"\u6B64\u523B",fraction:1}:i<=0?s==="spell"?{label:"\u53EF\u63A5\u76FE\u51B2",time:lo(i+e.recovery),state:"chain",fraction:(i+e.recovery)/e.recovery}:{label:js(n)?"\u6536\u62DB \xB7 \u53EF\u95EA\u73B0":"\u6536\u62DB",time:lo(i+e.recovery),state:"recover",fraction:(i+e.recovery)/e.recovery}:ba(t)?{label:s==="spell"?"\u683C\u6321 \xB7 \u53EF\u63A5\u76FE\u51B2":t.name+" \xB7 \u9632\u5FA1\u4E2D",time:lo(i),state:s?"chain":"active",fraction:i/e.wind}:{label:t.name+" \xB7 "+(s?"\u53EF\u64A4\u62DB":n.height?"\u817E\u7A7A":Z1(t)),time:lo(i),state:s?"chain":"wind",fraction:e.age/e.wind}}function Jl(n,e,t,i,s=!0){let r=n.actors[1-e.seat],o=ke(e,t),a=s?i?.angle??e.angle:e.action.angle,l=s?_s(n,e,o,t,a,i?.distance??o.reach,!0):e.action,c=o.retreat?l.landing:e,h=l.target??c,d={q:l,m:o,center:h,origin:c,preview:s,length:o.reach,landing:l.landing};if(o.shape==="flash"){let u=a;d.landing=yn(n,e,u,o.reach),d.note="\u79FB\u52A8 "+Ge(e,d.landing).toFixed(1)+" \u7C73 \xB7 \u907F\u4F24 "+lo(o.recovery)}else if(o.shape==="cross")d.note="\u843D\u70B9 "+Ge(e,l.landing).toFixed(1)+" \u7C73 \xB7 \u9014\u4E2D\u53EF\u88AB\u547D\u4E2D";else if(o.shape==="bolt"){let u=Ba(n,c,a,o),f=Ba(n,c,a,o,r);d.length=u.length,d.pierce=u.penetrated,d.wall=u.end?.cover!=null,d.inZone=f.end?.actor===r.seat;let m=Math.max(0,l.wind-l.age)+f.steps;d.note=d.inZone?(f.penetrated?"\u7A7F\u900F\u540E ":"\u9884\u8BA1 ")+lo(m)+" \u89E6\u53CA\u76EE\u6807":d.wall?"\u63A9\u4F53\u622A\u65AD":"\u504F\u79BB\u76EE\u6807"}else if(ba(o))d.note=o.shape==="guard"?"\u67B6\u53CD \xB7 \u8FD1\u8EAB\u8FD8\u51FB\u5708":"\u6B63\u9762\u9632\u5FA1 \xB7 \u84DD\u5F27\u5916\u4E0D\u683C\u6321";else{let u=Vn(e,l,o,r),f=u&&!l.target&&sn(n,e,r);d.inZone=u&&!f,d.note=f?"\u63A9\u4F53\u963B\u6321":u?o.back&&ji(r,e)?"\u80CC\u8EAB \xB7 \u53EF\u8FFD\u52A0\u4F24\u5BB3":"\u76EE\u6807\u5728\u8303\u56F4\u5185":Ge(h,r)>o.reach?"\u8D85\u51FA\u8303\u56F4":"\u504F\u79BB\u65B9\u5411",o.shape==="jump"&&!d.inZone&&(d.note="\u7A7A\u5730\u843D\u70B9 "+Ge(e,l.target).toFixed(1)+" \u7C73"),o.travel&&(d.landing=yn(n,e,a,o.travel),d.inZone&&o.shove&&(d.pushed=yn(n,r,dt(e,r),o.shove),d.slam=Ge(r,d.pushed)<o.shove-.025,d.landing=yn(n,e,a,Math.min(o.travel,Math.max(0,Ge(e,d.pushed)-1.12))),d.slam&&(d.note="\u9884\u8BA1\u649E\u5899 \xB7 \u8FFD\u52A0 "+o.wall)))}return d.inZone&&(r.height&&!o.air&&(d.note="\u5BF9\u624B\u817E\u7A7A"),!o.ground&&o.shape!=="circle"&&ui(r,dt(r,c))&&(d.note="\u6B63\u9762\u6709\u76FE")),d}function Wu(n,e,t,i,s,r=!0){let[o,a]=e(t.x,.06,t.z),[l,c]=e(i.x,.06,i.z);n.save(),n.strokeStyle=s,n.lineWidth=2.8,r&&n.setLineDash([9,7]),n.beginPath(),n.moveTo(o,a),n.lineTo(l,c),n.stroke(),n.setLineDash([]),n.translate(l,c),n.rotate(Math.atan2(c-a,l-o)),n.beginPath(),n.moveTo(-12,-6),n.lineTo(0,0),n.lineTo(-12,6),n.stroke(),n.restore()}function pw(n,e,t,i,s){let r=i.reach+(i.width??0);if(!e.obstacles.some(a=>a.hp&&Ge(a,t)<=r+a.r))return;let o=[];for(let a=0;a<80;a++)o.push(a*Math.PI/40);for(let a of e.obstacles)if(a.hp){let l=Math.asin(Math.min(1,a.r/Ge(t,a)));for(let c of[-1,1]){let h=s-dt(t,a)+c*l;for(let d of[-1e-4,1e-4])o.push((h+d+Math.PI*4)%(Math.PI*2))}}n.beginPath();for(let a of o.sort((l,c)=>l-c)){let l=ys(e,t,s-a,r+.06);n.lineTo(Math.cos(a)*l,Math.sin(a)*l)}n.closePath(),n.clip()}function Hu(n,e,t,i,s,r){let{m:o,q:a,center:l,preview:c,landing:h}=t,[d,u]=s(l.x,.04,l.z),f=s(l.x+1,.04,l.z)[0]-d,m=s(l.x,.04,l.z+1)[1]-u,x=t.preparing?e.seat?"#ff816e":"#73f5ff":c?"#97e5ff":ba(o)?"#88d6ff":o.ground?"#ffbf5b":o.pierce?"#86ffc4":a.flank?"#ff6d9c":e.seat?"#ff816e":"#73f5ff",p=c?0:a.age/a.wind;i.save();let[g,_]=s(-dn[0],.04,-dn[1]),[w,b]=s(dn[0],.04,dn[1]);if(i.beginPath(),i.rect(g,_,w-g,b-_),i.clip(),h){let T=o.shape==="cross"?"#ff6994":x;Wu(i,s,e,h,T);let[y,A]=s(h.x,.04,h.z);i.beginPath(),i.ellipse(y,A,f*.48,m*.48,0,0,Math.PI*2),i.strokeStyle=T,i.lineWidth=2.6,i.stroke(),o.shape==="cross"&&!c&&(i.beginPath(),i.ellipse(y,A,f*.64,m*.64,0,-Math.PI/2,(p*2-.5)*Math.PI),i.lineWidth=5,i.strokeStyle="#fff1db",i.stroke())}if(o.shape==="cross"||o.shape==="flash"){i.restore();return}o.shape==="jump"&&Wu(i,s,e,l,x),t.pushed&&Wu(i,s,n.actors[1-e.seat],t.pushed,t.slam?"#ffe785":"#c4ddff"),i.translate(d,u),i.scale(f,m),i.rotate(Math.PI/2-a.angle);let M=new Path2D,v=t.length;if(o.shape==="arc"||o.shape==="shield")M.moveTo(0,0),M.arc(0,0,v,-o.arc,o.arc),M.closePath();else if(o.shape==="line"||o.shape==="bolt"){let T=o.width??Ei;o.shape==="bolt"&&!t.wall?(M.moveTo(Fn,-T),M.lineTo(v,-T),M.arc(v,0,T,-Math.PI/2,Math.PI/2),M.lineTo(Fn,T),M.arc(Fn,0,T,Math.PI/2,3*Math.PI/2),M.closePath()):M.rect(0,-T,v,T*2)}else M.arc(0,0,v,0,Math.PI*2);if(!a.target&&!ba(o)&&o.shape!=="bolt"&&pw(i,n,l,o,a.angle),i.fillStyle=x,i.globalAlpha=c?.085:o.shape==="bolt"?.055:.09+.08*p,i.fill(M),i.globalAlpha=c?.72:.94,i.lineWidth=2.4/f,i.strokeStyle=x,(c||o.shape==="bolt")&&i.setLineDash([.16,.12]),i.stroke(M),i.setLineDash([]),o.ground){i.save(),i.clip(M),i.globalAlpha=.28,i.lineWidth=.036,i.beginPath();for(let T=-2*v;T<2*v;T+=.56){let y=e.seat?-1:1;i.moveTo(T-v*y,-v),i.lineTo(T+v*y,v)}i.stroke(),i.restore()}if(o.shape==="bolt"){let T=t.pierce?t.pierce.t+Fn:v;i.lineWidth=.055,i.beginPath(),i.moveTo(0,0),i.lineTo(T,0),i.stroke(),t.pierce&&(i.setLineDash([.25,.15]),i.beginPath(),i.moveTo(T,0),i.lineTo(v,0),i.stroke(),i.setLineDash([])),t.wall&&(i.strokeStyle="#ff9576",i.lineWidth=.1,i.beginPath(),i.moveTo(v,-.4),i.lineTo(v,.4),i.stroke())}if(!c)if(i.strokeStyle=fi(e)?"#ffdd78":"#fff8dc",i.globalAlpha=.95,ba(o)){let T=o.arc??Math.PI;i.beginPath(),i.arc(0,0,v,-T,T-2*T*p),i.lineWidth=.1,i.stroke()}else if(o.shape==="bolt"||o.shape==="line"){let T=o.width??Ei;i.beginPath(),i.moveTo(v*p,-T),i.lineTo(v*p,T),i.lineWidth=.075,i.stroke()}else p>0&&(i.scale(p,p),i.lineWidth=.067/p,i.stroke(M));if(i.restore(),!c&&o.ground){let T=e.seat?"#ff9276":"#85fff5",y=(e.seat?"P2 ":"P1 ")+o.name,A=Math.max(70,Math.min(i.canvas.width-70,d+(e.seat?1:-1)*Math.min(118,f*v*.68))),R=Math.max(140,Math.min(i.canvas.height-108,u+m*v*.68));i.save(),i.fillStyle="#08161fe8",i.fillRect(A-52,R-16,104,32),i.fillStyle=T,i.fillRect(A-52,R+14,104*(1-p),3),r(y,A,R+6,18,T),i.restore()}if(!c&&t.inZone&&a.wind>=13){let T=n.actors[1-e.seat];if(T.dash||T.height&&!o.air||!o.ground&&o.shape!=="circle"&&(T.guard||ui(T,dt(T,t.origin))))return;let A=n.actors[1-e.seat],[R,L]=s(A.x,.05,A.z);i.save(),i.strokeStyle="#fff5df",i.fillStyle="#ff644d",i.lineWidth=2,i.beginPath(),i.arc(R+f*.92,L,12,0,2*Math.PI),i.fill(),i.stroke(),i.restore(),r("!",R+f*.92,L+7,18,"#fff")}}function mw(n,e){let t=n.actors[1-e.seat],i=Math.atan2(e.vx,e.vz),s=Math.hypot(e.vx,e.vz),r=Lr(n,e,i,Math.min(e.remaining,s*.65),e.r,e.pierce,e.passed,t);if(r.end?.actor==null)return null;let o=hn(e,i,r.length),a=Math.max(1,Math.ceil(r.length/(Ct*s))),l=t.dash>0||t.guard>0||ui(t,i+Math.PI);return{at:o,ticks:a,defended:l}}function gw(n,e,t,i){for(let s of n.shots){let r=mw(n,s);if(!r||r.ticks<3)continue;let[o,a]=t(s.x,1,s.z),[l,c]=t(r.at.x,1,r.at.z),h=r.defended?"#9ddaff":"#ffca87";e.save(),e.beginPath(),e.moveTo(o,a),e.lineTo(l,c),e.setLineDash([8,9]),e.strokeStyle=h,e.lineWidth=2,e.stroke(),e.beginPath(),e.setLineDash([]),e.arc(l,c,6,0,Math.PI*2),e.stroke(),r.ticks>=8&&i("\u7EA6 "+lo(r.ticks),(o+l)/2,(a+c)/2-14,17,h),e.restore()}}function K1(n,e,t,i,s,r){gw(n,e,t,i),s&&!n.actors[0].action&&!n.actors[0].dash&&Hu(n,n.actors[0],s,e,t,i);for(let o of n.actors){let a=o.action,l=r?.[o.seat];if(!a&&!o.stun&&l?.prepare){let c=Jl(n,o,l.prepare,l);Hu(n,o,{...c,preparing:!0},e,t,i)}if(a&&a.age<a.wind)Hu(n,o,Jl(n,o,a.key,null,!1),e,t,i);else if(a&&a.age===a.wind){let c=n.events.find(h=>h.seat===o.seat&&h.type==="swing");if(c){let h={...o,x:c.x,z:c.z},d=Jl(n,h,a.key,null,!1);Hu(n,h,{...d,inZone:!1,landing:null,pushed:null},e,t,i)}}o.dash&&o.departure&&Wu(e,t,o.departure,o,o.seat?"#ff816e":"#73f5ff")}}var lo,ba,Z1,y0=at(()=>{Jn();zn();lo=n=>(n*Ct).toFixed(2)+"s",ba=n=>n.shape==="guard"||n.shape==="shield",Z1=n=>n.shape==="bolt"?"\u53D1\u5C04":n.shape==="cross"?"\u6362\u4F4D":n.shape==="jump"?"\u843D\u5730":"\u751F\u6548"});function j1(n){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=x=>{let p={tier:x};for(let[g]of jl)p[g]=_0[x].enabled.includes(g);return e.matches&&(p.shake=!1,p.trails=!1),p},i;try{i=JSON.parse(localStorage.getItem(J1))}catch{}let s=typeof i?.tier=="string"&&Object.hasOwn(_0,i.tier)?i.tier:"high",r={};for(let[x]of jl)typeof i?.effects?.[x]=="boolean"&&(r[x]=i.effects[x]);let o=document.createElement("dialog");o.id="display-settings",o.setAttribute("aria-labelledby","display-settings-title"),o.setAttribute("aria-describedby","display-settings-note"),o.innerHTML=`
    <div class="display-heading">
      <h2 id="display-settings-title">Dev \u9762\u677F</h2>
      <button type="button" class="display-close" aria-label="\u5173\u95ED Dev \u9762\u677F" autofocus>\xD7</button>
    </div>
    <div class="display-options">
      <fieldset class="display-presets">
        <legend>\u753B\u8D28\u9884\u8BBE <span class="display-custom" hidden>\u5DF2\u5FAE\u8C03</span></legend>
        ${Object.entries(_0).map(([x,{label:p,detail:g}])=>`
            <label class="display-preset">
              <input type="radio" name="display-tier" value="${x}" />
              <span class="display-preset-mark" aria-hidden="true"></span>
              <b>${p}</b><span class="display-detail">${g}</span>
            </label>`).join("")}
      </fieldset>
      <fieldset class="display-effects">
        <legend>\u7279\u6548</legend>
        ${jl.map(([x,p])=>`
            <label class="display-effect">
              <span>${p}</span>
              <input type="checkbox" role="switch" name="${x}" />
              <span class="display-switch" aria-hidden="true"></span>
            </label>`).join("")}
      </fieldset>
    </div>
    <p id="display-settings-note">\u51FA\u62DB\u8303\u56F4\u3001\u5F39\u9053\u548C\u547D\u4E2D\u63D0\u793A\u59CB\u7EC8\u53EF\u89C1\u3002</p>
  `;let a=document.getElementById("devOptions");o.querySelector(".display-options").before(a),a.hidden=!1;let l=o.querySelectorAll(".display-preset input"),c=o.querySelectorAll(".display-effect input"),h=o.querySelector(".display-custom");function d(){let x=t(s),p={...x,...r};for(let g of l)g.checked=g.value===p.tier;for(let g of c)g.checked=p[g.name];h.hidden=jl.every(([g])=>x[g]===p[g]),n(p)}function u(){try{localStorage.setItem(J1,JSON.stringify({tier:s,effects:r}))}catch{}d()}for(let x of l)x.addEventListener("click",()=>{s=x.value,r={},u()});for(let x of c)x.addEventListener("change",()=>{let p=x.name;x.checked===t(s)[p]?delete r[p]:r[p]=x.checked,u()});o.querySelector(".display-close").addEventListener("click",()=>o.close());let f=x=>{if(x.target!==o)return!1;let{left:p,right:g,top:_,bottom:w}=o.getBoundingClientRect(),{clientX:b,clientY:M}=x;return b<p||b>g||M<_||M>w},m=!1;return o.addEventListener("pointerdown",x=>{m=f(x)}),o.addEventListener("click",x=>{m&&f(x)&&o.close(),m=!1}),o.addEventListener("keydown",x=>x.stopPropagation()),e.addEventListener("change",d),document.body.append(o),d(),{open(x=!1){document.getElementById("devMatch").hidden=x;for(let p of a.querySelectorAll("a"))p.hidden=x;o.open||o.showModal()}}}var J1,jl,_0,Q1=at(()=>{J1="arena.kazekiri.display.v1",jl=[["shadows","\u573A\u666F\u9634\u5F71"],["particles","\u88C5\u9970\u7C92\u5B50"],["trails","\u88C5\u9970\u62D6\u5C3E"],["shake","\u955C\u5934\u9707\u52A8"],["seals","\u88C5\u9970\u6CD5\u9635"]],_0={low:{label:"\u8F7B\u91CF",detail:"\u4F4E\u5206\u8FA8\u7387",enabled:[]},medium:{label:"\u5747\u8861",detail:"\u4E2D\u7B49\u5206\u8FA8\u7387",enabled:["particles","trails","seals"]},high:{label:"\u9AD8\u753B\u8D28",detail:"\u9AD8\u5206\u8FA8\u7387",enabled:jl.map(([n])=>n)}}});function ex(n){let e=new Rn({color:3153972,roughness:.42,metalness:.42}),t=new Rn({color:15907176,metalness:.5}),i=new Un(1),s=new yi(1,1),r=new Pi(1,.085,5,12),o=new _t({color:16774334});function a(c){let h=new ct;n.add(h);let d=new _t,u=(p,g,_,w,b,M,v,T)=>{let y=new ht(p,g);return y.position.set(_,w,b),y.scale.set(M,v,T),h.add(y),y};u(s,e,0,0,0,.53,.49,.48),u(c?i:s,d,0,.08,.28,.47,.44,.35);let f=u(r,t,0,0,0,.58,.58,.58);f.rotation.x=Math.PI/2;let m=[];for(let p of[-1,1]){if(c)u(i,t,p*.53,0,0,.13,.69,.17),u(i,d,p*.49,-.58,0,.085,.23,.1);else{let g=u(i,t,p*.68,.16,-.02,.49,.11,.31);m.push([p,g]),u(i,d,p*.32,.49,-.12,.08,.24,.08).rotation.z=-p*.34}u(s,e,p*.16,.24,.55,.135,.12,.09).rotation.z=-p*.2,u(s,o,p*.16,.28,.62,.05,.055,.05)}c&&(u(i,e,0,.52,0,.78,.31,.75),u(i,d,0,.86,0,.17,.26,.17),u(i,t,0,-.5,0,.45,.31,.45));let x=u(s,new _t({color:1051172,transparent:!0,opacity:.46,depthWrite:!1}),0,-1,0,.51,.01,.46);return{root:h,light:d,ring:f,shade:x,wings:m}}let l={};return c=>{for(let h of Object.values(l))h.root.visible=!1;for(let h of c.vault?.mobs??[]){let d=h.kind==="lantern",{root:u,light:f,ring:m,shade:x,wings:p}=l[h.kind]??=a(d),g=c.tick*.02,_=(d?1.06:.79)+.1*Math.sin(g*5+h.id);u.visible=!0,u.position.set(h.x,_,h.z),x.position.y=.04-_,u.rotation.y=.48*Math.sin(h.angle),m.rotation.y=g*1.6,f.color.setHex(h.hurt||h.until&&c.tick%12<4?16775655:d?12748031:16737324);for(let[w,b]of p)b.rotation.z=w*(.36+.46*Math.sin(g*24))}}}var tx=at(()=>{Yn()});function nx(n,e,t,i){let{warning:s,boss:r,second:o}=n.vault;e.save();let[a,l]=t(0,0,0),c=t(1,0,0)[0]-a,h=t(0,0,1)[1]-l;if(xw(n,e,t,i,c,h),vw(n,e,t,i,c,h),n.vault.fountain){let d=n.vault.fountain,[u,f]=t(d.x,.05,d.z);e.save(),e.fillStyle="#116052aa",e.strokeStyle="#74ffe0",e.lineWidth=2.7,e.beginPath(),e.ellipse(u,f,1.15*c,1.15*h,0,0,2*Math.PI),e.fill(),e.stroke(),e.translate(u,f),e.rotate(.016*n.tick),e.setLineDash([4,6]),e.beginPath(),e.arc(0,0,.76*h,0,2*Math.PI),e.stroke(),e.restore(),e.fillStyle="#9dffde",e.fillRect(u-12,f-3,24,6),e.fillRect(u-3,f-12,6,24),i("\u6E05\u5F39 +25",u,d.z<0?f+1.15*h+22:f-1.15*h-9,18,"#a5ffe2")}if(r){let d=n.actors[1],[u,f]=t(d.x,.03,d.z),m=o?"#ff7458":"#ffc866";e.save(),e.translate(u,f),e.scale(c,h),e.rotate(n.tick*.008),e.strokeStyle=m,e.lineWidth=.035,e.setLineDash([.68,.17]),e.beginPath(),e.arc(0,0,1.37,0,Math.PI*2),e.stroke(),e.fillStyle=m;for(let x=0;x<8;x++)e.rotate(Math.PI/4),e.beginPath(),e.moveTo(1.25,0),e.lineTo(1.5,.1),e.lineTo(o?2:1.69,0),e.lineTo(1.5,-.1),e.fill();e.restore()}if(s){let[d,u]=t(s.x,.14,s.z),f=1-(s.until-n.tick)/50;e.lineWidth=2.4;for(let m of s.angles){let x=hn(s,m,ys(n,s,m,22,.29)),[p,g]=t(x.x,.14,x.z),_=e.createLinearGradient(d,u,p,g);_.addColorStop(0,"#fff4b5"),_.addColorStop(1,"#ffb62fa8"),e.strokeStyle=_,e.setLineDash([10,8]),e.lineDashOffset=-f*36,e.beginPath(),e.moveTo(d,u),e.lineTo(p,g),e.stroke()}e.setLineDash([]),e.lineWidth=5,e.strokeStyle="#ffda75",e.beginPath(),e.ellipse(d,u,c,h,0,-Math.PI/2,Math.PI*(f*2-.5)),e.stroke()}e.lineCap="round";for(let d of n.shots){if(d.kind!=="orb")continue;let[u,f]=t(d.x,.62,d.z),[m,x]=t(d.x-d.vx*.11,.62,d.z-d.vz*.11),p=d.r*c,g=d.seat?"#ff783d":"#5cfff3",_=e.createLinearGradient(m,x,u,f);_.addColorStop(0,g+"00"),_.addColorStop(1,g),e.strokeStyle=_,e.lineWidth=p*1.2,e.beginPath(),e.moveTo(m,x),e.lineTo(u,f),e.stroke(),e.fillStyle=g,e.strokeStyle="#231625",e.lineWidth=2,e.beginPath(),e.arc(u,f,p,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#fffadd",e.beginPath(),e.arc(u,f,p*.56,0,Math.PI*2),e.fill()}e.restore()}function xw(n,e,t,i,s,r){let o=(a,l,c,h)=>{let[d,u]=t(a.x,.09,a.z);e.beginPath(),e.ellipse(d,u,s*l,r*l,0,0,Math.PI*2),e.strokeStyle=c,e.fillStyle=c,e.lineWidth=2.6,e.stroke(),e.globalAlpha=h,e.fill(),e.globalAlpha=1};for(let a of n.vault.rings){let l=(a.until-n.tick)/19;o(a,a.r*(1-l*l),a.won?"#72ffe1":"#ff733c",l*.32)}n.vault.moon&&o(n.vault.moon,n.vault.moon.r,"#74fffb",.1);for(let a of n.vault.mobs){let[l,c]=t(a.x,.07,a.z),h=a.kind==="lantern",d=h?"#e0a4ff":"#ff994d";if(a.until){let f=1-(a.until-n.tick)/(h?48:53);if(!h)o(a,So,"#ff5937",.07+.09*f),o(a,So*f,"#ffae56",.12);else{let m=hn(a,a.angle,ys(n,a,a.angle,22,.29)),[x,p]=t(m.x,.07,m.z);e.save(),e.lineWidth=3,e.strokeStyle=d,e.setLineDash([12,7]),e.lineDashOffset=-f*24,e.beginPath(),e.moveTo(l,c),e.lineTo(x,p),e.stroke(),e.restore()}}let u=c-(h?76:57);e.fillStyle="#100f1dda",e.fillRect(l-21,u,42,7),e.fillStyle=d,e.fillRect(l-20,u+1,40*a.hp/a.maxHp,5),i(a.until?(h?"\u9501\u5B9A":"\u7206\u7834")+" "+((a.until-n.tick)*.02).toFixed(1):mc[a.kind],l,u-4,17,d)}}function vw(n,e,t,i,s,r){let o=n.vault.secret;if(!o||o.found)return;let a=n.obstacles[o.pillar];if(!a)return;let[l,c]=t(a.x,.05,a.z),[h,d]=t(a.x,o.loose?1.1:2.2,a.z),u=n.tick/50;e.save(),e.fillStyle="#ffbb2615",e.strokeStyle="#ffc359",e.lineWidth=2.8,e.beginPath(),e.ellipse(l,c,s*1.48,r*1.48,0,0,Math.PI*2),e.fill(),e.setLineDash([6,6]),e.lineDashOffset=-u*12,e.stroke(),e.setLineDash([]),e.translate(h,d+3*Math.sin(u*3));let f=o.loose?25:17;e.rotate(Math.PI/4),e.fillStyle="#312010",e.shadowColor="#ffb533",e.shadowBlur=12,e.fillRect(-f,-f,f*2,f*2),e.strokeRect(-f,-f,f*2,f*2),e.shadowBlur=0,e.strokeStyle="#ffe5a3",e.lineWidth=4,e.beginPath(),e.arc(0,-f*.4,f*.29,0,Math.PI*2),e.moveTo(0,-f*.1),e.lineTo(0,f*.63),e.lineTo(f*.3,f*.63),e.moveTo(0,f*.28),e.lineTo(f*.28,f*.28),e.stroke(),e.restore(),i(o.loose?"\u62FE\u53D6\u5BC6\u94A5":"\u51FB\u788E",h,d-f-13,17,"#ffe198")}var ix=at(()=>{Va();zn()});function vr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new yt,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=sx(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let m=sx(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function sx(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Et(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);a.setComponent(u+d,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ql=at(()=>{Yn()});function b0(n,e=0,t=0,i=0){let s=new ct;return s.position.set(e,t,i),n.add(s),s}function Ma(n,e,t,i,s,r,o=0,a=0,l=0){let c=t.index?t.toNonIndexed():t;c!==t&&t.dispose(),c.deleteAttribute("uv"),c.rotateX(o).rotateY(a).rotateZ(l).translate(i,s,r);let h=new Fe(e),d=new Float32Array(3*c.attributes.position.count);for(let u=0;u<d.length;u+=3)h.toArray(d,u);c.setAttribute("color",new Et(d,3)),n.pieces.push(c)}function tn(n,e,t,i,s,r,o,a,l=0,c=0,h=0){Ma(n,e,new Xn(r,o,a),t,i,s,l,c,h)}function mt(n,e,t,i,s,r,o,a,l=0,c=0,h=0){Ma(n,e,new yi(1,0).scale(r,o,a),t,i,s,l,c,h)}function Gt(n,e,t,i,s,r,o,a,l=1,c=8,h=0){let d=new Dn(r,o,a,c).scale(1,1,l);Ma(n,e,d,t,i,s,0,0,h)}function gt(n,e,t,i,s,r,o=6){let a=new O(...t),l=new O(...i).sub(a),c=new Dn(r,s,l.length(),o),h=new pn().setFromUnitVectors(cx,l.clone().normalize());c.applyQuaternion(h),a.addScaledVector(l,.5),Ma(n,e,c,a.x,a.y,a.z)}function Xt(n,e,t,i,s,r=0,o=0,a=0){let l=new Vi;l.moveTo(...t[0]);for(let h of t.slice(1))l.lineTo(...h);l.closePath();let c=new Zr(l,{depth:s,bevelEnabled:!1});Ma(n,e,c,r,o,i,0,0,a)}function S0(n,e,t,i,s,r,o,a=0,l=0){Ma(n,e,new Pi(r,o,5,18),t,i,s,a,l)}function Vs(n,e,t,i,s,r){let o=[[0,r],[r*.68,0],[0,-r],[-r*.68,0]];Xt(n,e.trim,o,s,.02,t,i),mt(n,e.light,t,i,s+.027,r*.36,r*.58,r*.24)}function _w(n,e,t){let i=e.width;if(Gt(n,e.cloth,0,.335,0,i,i*.63,.59,.72,10),Gt(n,e.dark,0,.11,0,i*.73,i*.73,.12,.78,10),Gt(n,e.trim,0,.153,0,i*.74,i*.74,.022,.79,10),Vs(n,e,0,.113,i*.58,.052),t==="breaker"){mt(n,e.armor,0,.444,.125,.43,.235,.232);let s=[[-.32,.07],[0,-.032],[.32,.07],[.25,-.01],[0,-.1],[-.25,-.01]];for(let r=0;r<3;r++)Xt(n,r===0?e.trim:e.dark,s,.287,.027,0,.495-r*.09);Vs(n,e,0,.518,.321,.075),Gt(n,e.dark,0,.654,0,.224,.264,.108,.9,10),tn(n,e.accent,.05,.009,.27,.222,.285,.04,-.12,0,-.14);return}if(t==="ranger"){Xt(n,e.armor,[[-.262,.59],[.214,.582],[.188,.235],[0,.172],[-.185,.258]],.155,.036),gt(n,6505519,[-.24,.605,.188],[.162,.183,.202],.036,.028),Vs(n,e,-.11,.477,.215,.045),gt(n,6898734,[-.255,.94,-.257],[.186,.116,-.231],.094,.077,8),gt(n,e.trim,[-.255,.94,-.257],[-.221,.876,-.255],.099,.099,8);for(let s of[-.057,0,.052])gt(n,e.trim,[-.223+s,.884,-.253],[-.389+s,1.194,-.269],.013,.013),mt(n,e.light,-.365+s,1.164,-.267,.033,.075,.018,0,0,.49);return}if(t==="shade"){Xt(n,e.armor,[[-.325,.606],[.29,.625],[.259,.482],[.08,.432],[-.275,.512]],.145,.055);for(let s of[-1,1])gt(n,e.dark,[s*.263,.55,.195],[-s*.168,.187,.162],.037,.028),gt(n,e.accent,[s*.25,.523,.22],[-s*.162,.193,.182],.009,.009);return}if(t==="warden"){let s=[[-.358,.572],[-.23,.651],[.23,.651],[.358,.572],[.27,.314],[0,.206],[-.27,.314]];Xt(n,e.skin,s,.17,.12),Xt(n,e.armor,s.map(([r,o])=>[r*.91,o*.86+.054]),.29,.034),Vs(n,e,0,.494,.329,.123);for(let r of[-1,1])gt(n,e.trim,[r*.311,.52,.32],[0,.283,.322],.015,.015);Gt(n,e.skin,0,.646,0,.18,.235,.095,.85,10);return}for(let s of[-1,1]){let r=[s*i*.83,.59],o=[s*(t==="duelist"?-.11:.06),.245];Xt(n,e.armor,[r,[s*i,.515],[s*i*.67,.245],o],.168,.022),gt(n,e.trim,[...r,.195],[...o,.195],.013,.017)}if(t==="duelist")Gt(n,e.accent,0,.657,.005,.177,.243,.13,.91,9,-.13),Xt(n,1485994,[[-.22,.062],[.206,.1],[.13,-.045],[.027,-.102],[-.115,-.042]],.166,.06,0,.617),tn(n,e.light,.035,.652,.232,.214,.023,.008,0,0,.12);else{Gt(n,e.dark,0,.625,0,.153,.223,.106,.92,10),Vs(n,e,0,.512,.199,.085);for(let s of[-.2,.2])gt(n,e.trim,[s,.555,.187],[s*.72,.417,.218],.011,.009),mt(n,e.accent,s*.72,.401,.225,.021,.041,.012)}}function bw(n,e,t){if(t==="warden"){mt(n,e.skin,0,.206,.006,.252,.279,.244),mt(n,e.armor,0,.311,.029,.259,.189,.242),Xt(n,e.shade,[[-.217,.24],[.217,.24],[.207,.049],[0,-.014],[-.207,.049]],.175,.08),tn(n,e.dark,0,.194,.261,.343,.05,.039),tn(n,e.light,0,.199,.285,.229,.019,.013);for(let i of[-1,1])gt(n,e.trim,[i*.19,.238,.24],[i*.098,.064,.267],.019,.018),tn(n,e.dark,i*.056,.09,.264,.022,.057,.021);Xt(n,e.trim,[[-.036,.25],[0,.306],[.036,.25],[0,.157]],.272,.033),gt(n,e.trim,[0,.408,.107],[0,.526,-.109],.072,.042),mt(n,e.accent,0,.509,-.1,.083,.09,.233,-.29);return}if(t==="shade"){Gt(n,e.dark,0,-.023,0,.111,.133,.14),mt(n,e.armor,0,.197,-.02,.246,.267,.235),mt(n,e.cloth,0,.321,-.052,.249,.217,.24,-.19),Xt(n,e.dark,[[-.194,.257],[0,.289],[.194,.257],[.156,.058],[0,.012],[-.156,.058]],.177,.051);for(let i of[-1,1])tn(n,e.light,i*.083,.204,.234,.079,.027,.012,0,0,i*.13),gt(n,e.armor,[i*.02,.284,.229],[i*.193,.227,.218],.025,.035);Xt(n,e.accent,[[-.176,.135],[0,.166],[.176,.135],[.126,.072],[0,.035],[-.126,.072]],.222,.036);return}Gt(n,e.shade,0,-.036,0,.093,.1,.16),mt(n,e.skin,0,.167,.044,.214,.235,.197);for(let i of[-1,1])mt(n,e.shade,i*.183,.132,.028,.063,.087,.054),tn(n,e.dark,i*.084,.195,.212,.075,.022,.012,0,0,i*.15),tn(n,e.trim,i*.085,.196,.222,.021,.015,.007);if(mt(n,e.skin,0,.159,.221,.036,.052,.048),mt(n,e.hair,0,.263,-.016,.221,.198,.215),t==="ranger")gt(n,e.hair,[-.135,.344,.098],[.17,.183,.136],.09,.007),gt(n,15039033,[-.121,.362,.145],[.143,.215,.178],.038,.005),gt(n,e.hair,[-.137,.306,.108],[-.179,.081,.088],.061,.01),mt(n,e.trim,-.187,.104,.125,.026,.041,.02),tn(n,10111826,0,.079,.207,.055,.012,.016);else if(t==="duelist")gt(n,e.hair,[.094,.337,.12],[-.206,.126,.145],.112,.006),gt(n,10667476,[.065,.376,.142],[-.181,.164,.166],.039,.004),gt(n,e.hair,[.109,.341,.132],[.21,.217,.106],.084,.01),mt(n,e.trim,-.198,.081,.097,.024,.04,.025),Xt(n,e.dark,[[-.177,.024],[.177,.017],[.142,-.052],[0,-.096],[-.12,-.068]],.135,.064,0,.09);else if(t==="breaker"){mt(n,e.dark,0,.189,-.02,.265,.291,.235),mt(n,e.armor,0,.295,.006,.264,.181,.251),Xt(n,e.dark,[[-.232,.07],[.232,.07],[.194,-.047],[0,-.131],[-.194,-.047]],.17,.091,0,.123),Xt(n,e.trim,[[-.211,.04],[0,0],[.211,.04],[.178,.002],[0,-.042],[-.178,.002]],.248,.023,0,.193),tn(n,e.accent,0,.312,.087,.098,.202,.241,-.2);for(let i of[-1,1])tn(n,e.light,i*.106,.182,.278,.105,.018,.012,0,0,i*.23),mt(n,e.armor,i*.209,.139,.07,.095,.181,.125,0,0,i*.2)}else{mt(n,e.hair,0,.062,.153,.135,.083,.093),gt(n,e.hair,[-.022,.075,.18],[-.08,-.183,.155],.095,.008,5);for(let i of[-1,1])gt(n,e.hair,[0,.131,.222],[i*.125,.066,.18],.022,.009);Gt(n,e.dark,0,.365,-.008,.448,.475,.045,.87,16,-.1),Gt(n,e.trim,0,.381,-.008,.455,.461,.021,.87,16,-.1),Gt(n,e.armor,0,.411,-.008,.262,.446,.056,.87,16,-.1),gt(n,e.cloth,[.007,.435,-.01],[.086,.678,-.062],.257,.127,9),gt(n,e.armor,[.083,.675,-.06],[.223,.855,-.122],.125,.006,8),Gt(n,e.trim,.014,.46,-.02,.221,.245,.034,.96,10,-.21),Vs(n,e,-.057,.469,.229,.068)}}function Mw(n,e,t,i,s,r){let o=i.arm;if(Gt(n,i.cloth,0,-.169,0,o*.135,o*.109,.353),s==="breaker"){mt(n,i.armor,r*.033,-.058,.012,.257,.19,.217,0,0,r*.36),mt(n,i.trim,r*.092,.053,-.011,.165,.096,.166,0,0,r*.48);for(let a=0;a<2;a++)tn(n,i.dark,r*.045,-.136-a*.066,.157,.238-a*.039,.045,.084,0,r*.21,r*.13)}else s==="warden"?(mt(n,i.skin,r*.063,-.056,.01,.233,.18,.198,0,0,r*.18),mt(n,i.armor,r*.11,-.028,.03,.185,.16,.187,0,0,r*.36),tn(n,i.trim,r*.093,-.105,.171,.231,.042,.026,0,0,r*.32),tn(e,i.skin,0,-.15,.051,.232,.235,.145)):(mt(n,i.armor,r*.024,-.061,.022,o*.181,.124,.145,0,0,r*.27),tn(n,i.trim,r*.032,-.087,.129,o*.22,.032,.043,0,0,r*.28));Gt(e,i.dark,0,-.16,0,o*.113,o*.082,.317),tn(e,i.armor,0,-.146,.091,o*.17,.226,.071),Gt(e,i.trim,0,-.25,0,o*.093,o*.092,.035),mt(t,s==="arcanist"?i.skin:i.dark,0,-.02,0,o*.09,.081,.087),s!=="arcanist"&&tn(t,i.armor,0,-.002,.056,o*.13,.071,.029)}function Sw(n,e,t,i,s){Gt(n,i.cloth,0,-.206,0,i.boot*1.38,i.boot*1.03,.437,.93),mt(e,i.armor,0,-.02,.05,i.boot*1.15,.121,.118),Gt(e,i.dark,0,-.214,0,i.boot,i.boot*.84,.415,.96),s==="breaker"||s==="warden"?(Xt(e,s==="warden"?i.skin:i.armor,[[-.125,.02],[.125,.02],[.091,-.289],[0,-.334],[-.091,-.289]],.075,.068,0,-.045),tn(e,i.trim,0,-.181,.151,.033,.234,.023)):(tn(e,i.armor,0,-.184,.083,.1,.249,.049),Gt(e,i.trim,0,-.097,0,i.boot*1.05,i.boot*1.05,.023)),mt(t,i.dark,0,-.027,.084,i.boot*1.14,.096,.207),tn(t,i.dark,0,-.078,.057,i.boot*1.98,.055,.306),mt(t,i.armor,0,-.036,.188,i.boot*1.02,.06,.103)}function ww(n,e){let t=[[-.347,.62],[-.253,.728],[.253,.728],[.347,.62],[.32,-.504],[0,-.744],[-.32,-.504]];Xt(n,e.trim,t,.039,.09),Xt(n,e.armor,t.map(([i,s])=>[i*.87,s*.91]),.127,.034),Xt(n,e.cloth,[[-.271,.49],[-.269,-.46],[0,-.655],[.268,-.46],[.268,.49],[0,.592]],.156,.021),Vs(n,e,0,.196,.176,.187),tn(n,e.trim,0,-.244,.184,.061,.462,.018);for(let i of[-1,1]){gt(n,e.skin,[0,-.106,.192],[i*.235,.056,.192],.019,.021);for(let s of[-.454,.47])mt(n,e.skin,i*.268,s,.165,.042,.048,.034)}tn(n,e.shade,0,0,-.011,.27,.142,.106)}function lx(n,e,t){if(ax[t]){ax[t](n,e);return}if(t==="arcanist"){gt(n,e.dark,[0,-.88,0],[0,.975,0],.043,.052),gt(n,e.armor,[0,-.82,.016],[0,.9,.016],.025,.03);for(let l of[-.86,-.42,.15,.9])Gt(n,e.trim,0,l,0,.062,.054,.066);S0(n,e.trim,0,1.145,0,.198,.022),S0(n,e.trim,0,1.145,0,.151,.015,0,Math.PI/2);for(let l of[-1,1])gt(n,e.trim,[l*.028,.888,0],[l*.158,1.173,0],.031,.015);return}let i=t==="breaker",s=i?.316:.178,r=i?.208:.16;Gt(n,e.dark,0,i?-.145:-.029,0,i?.064:.043,i?.058:.045,i?.61:.34);for(let l=0;l<(i?8:4);l++)Gt(n,l%2?e.cloth:e.accent,0,.093-l*.068,0,i?.067:.049,i?.067:.049,.028);mt(n,e.trim,0,i?-.456:-.208,0,.063,.069,.059);for(let l of[-1,1])gt(n,e.trim,[0,r,0],[l*s,r+(i?.113:-.053),0],i?.066:.041,.025);let o=i?[[-.153,r],[.153,r],[.239,.39],[.215,1.56],[0,1.83],[-.215,1.56],[-.239,.39]]:[[-.051,r],[.054,r],[.046,.75],[.003,1.205],[-.134,1.45],[-.099,1.154],[-.066,.75]],a=i?[[-.111,r],[.111,r],[.165,.4],[.148,1.526],[0,1.76],[-.148,1.526],[-.165,.4]]:[[-.039,r],[.053,r],[.044,.75],[.001,1.197],[-.131,1.441],[-.056,1.172],[-.032,.75]];Xt(n,i?16765332:14483455,o,i?-.059:-.025,i?.118:.05);for(let l of[-1,1]){let c=i?.06:.026;if(Xt(n,i?5650241:3434371,a,l*c+(l<0?-.006:0),.006),i){let h=[[-.023,.45],[.019,.45],[.011,1.536],[0,1.622],[-.012,1.536]];Xt(n,e.accent,h,l*(c+.007),.008);for(let d of[.54,.67,.8])Vs(n,e,0,d,l*(c+.016),.042)}}}function Ze(n,e,t,{dip:i=0,lean:s=0,turn:r=0,tilt:o=0,step:a=0,offhand:l=null}={}){return{grip:n,free:e,blade:t,dip:i,lean:s,turn:r,tilt:o,step:a,offhand:l}}function yr(n,e,t,i){for(let s of["dip","lean","turn","tilt","step"])n[s]=ox(e[s],t[s],i);for(let s of["grip","free","blade","offhand"])if(n[s])for(let r=0;r<3;r++)n[s][r]=ox(e[s][r],t[s][r],i)}function Tw(n,e,t){let i=hx[e],s=t.action,r=s&&ec[e][s.key];if(!r){let m=e==="breaker"?ec.breaker.spell[0]:ec[e].slash[0],x=co((t.guard??0)/.1);return yr(n,i,m,x*(e==="breaker"?.35:1)),x}let[o,a,l]=r,c=Math.max(0,s.wind),h=Math.max(0,c-2),d=Math.max(1,s.recovery),u=Math.min(5,Math.max(1,d*.45)),f=s.age;if((e==="duelist"||e==="warden")&&s.key==="slash"){let m=f<c?Mi(f/2):1-Mi((f-c)/d);return yr(n,i,o,m),m}return f<h?yr(n,i,o,Mi(f/Math.max(1,h*.78))):f<c?yr(n,o,a,Mi((f-h)/(c-h))):f<c+u?yr(n,a,l,Mi((f-c)/u)):yr(n,l,i,Mi((f-c-u)/Math.max(1,d-u))),f<c+u?1:1-Mi((f-c-u)/Math.max(1,d-u))}function M0(n,e,t,i,s){n.position.copy(e),s.subVectors(t,e),n.scale.y=s.length()/i,n.quaternion.setFromUnitVectors(yw,s.normalize())}function ux(n,e,t){Object.hasOwn(rx,e)||(e="duelist");let i=rx[e],s=(Number(t)||0)*2.07,r=b0(n),o=b0(r),a=[],l=new Rn({vertexColors:!0,roughness:.67,metalness:.06}),c=e==="arcanist"?new Rn({vertexColors:!0,emissive:13735679,emissiveIntensity:.42,roughness:.28}):null;function h(j,U,V,D,ce=l){let he=b0(j,U,V,D);return he.pieces=[],a.push({part:he,material:ce}),he}let d=h(o,0,1.012,0),u=h(d,0,.02,0),f=h(u,0,.727,.035);Gt(d,i.dark,0,0,0,i.hips*1.28,i.hips*1.28,.202,.82),_w(u,i,e),bw(f,i,e);let m=[-1,1].map(j=>{let U=h(u),V=h(u),D=h(u);return Mw(U,V,D,i,e,j),{side:j,upper:U,lower:V,hand:D}}),x=[-1,1].map(j=>{let U=h(d,j*i.hips,-.038,0),V=h(U,0,-.44,0),D=h(V,0,-.43,0);return Sw(U,V,D,i,e),{side:j,upper:U,lower:V,boot:D}}),p=[],g;if(e==="ranger"&&(g=h(f,.08,.303,-.179),mt(g,i.trim,0,0,0,.09,.074,.076),gt(g,i.hair,[.01,0,0],[.067,-.1,-.146],.082,.093,8),gt(g,i.hair,[.067,-.1,-.146],[.19,-.252,-.213],.095,.079,8),gt(g,i.hair,[.19,-.252,-.213],[.245,-.475,-.223],.078,.009,8),gt(g,15038008,[.077,-.095,-.077],[.207,-.296,-.154],.03,.008)),e==="duelist"){let j=h(u,-.146,.656,-.163),U=h(j,.025,-.434,.016);Xt(j,i.accent,[[-.105,.03],[.117,.019],[.138,-.23],[.106,-.465],[-.09,-.448]],-.015,.035),Xt(U,i.accent,[[-.118,.03],[.096,.025],[.132,-.26],[.064,-.46],[-.014,-.325],[-.071,-.41]],-.016,.03),gt(j,i.light,[.077,0,.027],[.108,-.442,.025],.012,.01),gt(U,i.light,[.065,0,.027],[.099,-.272,.024],.011,.008),p.push(j,U)}else{let j=e==="arcanist";for(let U of[-1,1]){let V=h(d,U*i.hips*1.02,.068,j?-.144:.114),D=j?.755:e==="shade"?.48:e==="ranger"?.349:.412;Xt(V,i.armor,[[-.13,0],[.137,0],[.162,-D*.72],[.089,-D],[-.162,-D*.91]],-.039,.078);for(let ce of[-.046,.046])gt(V,i.trim,[.12,-.022,ce],[.139,-D*.71,ce],.015,.012),gt(V,i.trim,[.139,-D*.71,ce],[.087,-D+.019,ce],.012,.009);if(j)Vs(V,i,0,-.61,-.06,.072);else for(let ce=1;ce<4;ce++)tn(V,i.dark,0,-ce*.09,.046,.226,.028,.049);p.push(V)}}let _=h(u);_.rotation.order="YXZ",lx(_,i,e);let w;(e==="shade"||e==="warden")&&(w=h(u),w.rotation.order="YXZ",e==="shade"?lx(w,i,e):ww(w,i));let b,M,v,T,y,A=new O(0,0,1);if(e==="ranger"){v=new O,T=new O,y=new O,b=[-1,1].map(j=>{let U=h(_,ho[0],j*ho[1],ho[2]);return gt(U,i.light,[0,0,0],[0,-1,0],.008,.008,4),U}),M=h(_),gt(M,i.trim,[0,0,0],[0,0,.915],.015,.012,5),mt(M,i.light,0,0,.915,.048,.034,.133);for(let j of[-1,1])tn(M,i.accent,0,j*.026,.078,.012,.035,.118)}let R,L=e==="shade"?new _t({vertexColors:!0,transparent:!0,depthWrite:!1}):null;if(L){R=h(r,0,0,0,L);for(let[j,U,V,D]of[[0,.8,3.6,.15],[-.3,.51,2.8,.12],[.31,1.19,2,.075]])mt(R,i.accent,j,U,-V*.5,D,D*.42,V*.53);R.visible=!1}let F,X;if(e==="arcanist"){F=h(_,0,1.145,0,c),mt(F,i.accent,0,0,0,.105,.177,.105),mt(F,i.light,0,.042,0,.068,.116,.073,.12,.52),X=h(_,0,1.145,0,c),S0(X,16243450,0,0,0,.268,.013);for(let[j,U]of[[.269,0],[0,.269],[-.269,0],[0,-.269]])mt(X,i.light,j,U,0,.043,.045,.019);X.visible=!1}for(let{part:j,material:U}of a){let V=new ht(vr(j.pieces),U);V.castShadow=U===l,V.receiveShadow=U===l,j.add(V);for(let D of j.pieces)D.dispose();delete j.pieces}let k=Ze([0,0,0],e==="breaker"?null:[0,0,0],[0,0,0],{offhand:w?[0,0,0]:null}),G=new O,$=new O,H=new O,te=new O,K=new O,N,W,Y,le=-1/0;function Te(j,U,V=!0){let D=j.hp<=0;D?N??=U:N=void 0;let ce=D?Mi((U-N)/.44):0,he=co(Math.hypot(j.vx??0,j.vz??0)/4.5),be=co((j.dash??0)/.16),Se=co((j.hit??0)/.18),ae=co((j.stun??0)/.25),oe=j.height??0,se=co(oe/.9),ue=U*14.6+s,ye=Tw(k,e,j);if(e==="duelist"){let E=j.stats?.parry??0;(U<le||E<W||j.action||be)&&(Y=void 0),U>=le&&E>W&&(Y=U),W=E,le=U;let S=U-(Y??-1/0);if(!D&&!j.action&&!be&&S<.22){let[,z,Z]=ec.duelist.slash;ye=1-Mi((S-.06)/.16),S<.06?yr(k,z,Z,Mi(S/.06)):yr(k,Z,hx.duelist,1-ye)}}let me=he*(1-ye*.73);r.position.set(j.x,oe,j.z),r.rotation.y=j.action?.angle??j.angle,o.position.set(0,ce*.108,0),o.rotation.set(1.37*ce-Se*.14,0,-.34*ce),d.position.y=1.012+Math.sin(U*4.3+s)*.018+Math.abs(Math.sin(ue))*me*.05-k.dip-be*.125-ae*.06,u.rotation.set(k.lean+me*.19+be*.4-Se*.21,k.turn-Math.sin(ue)*me*.14,k.tilt+Se*.2+Math.cos(ue)*me*.08),f.rotation.set(-me*.13-be*.23-k.lean*.44,-k.turn*.65,-u.rotation.z*.48);for(let{side:E,upper:S,lower:z,boot:Z}of x){let ie=Math.sin(ue)*E;S.rotation.set(-E*.16+ie*.75*me-E*(k.step*.59+be*.53)-se*(E>0?.82:.29)-k.dip*1.4,E*.1,E*(.07+Math.abs(k.step)*.11)),z.rotation.x=.145+Math.max(0,-ie)*.72*me+be*.34+se*(E>0?.53:.92)+k.dip*2.15,Z.rotation.x=-S.rotation.x*.78-z.rotation.x*.75}for(let[E,S]of p.entries()){let z=Math.sin(U*(7+me*4)+s-E*1.56);if(e==="duelist")S.rotation.set((E?-.13:1.06+me*.35+be*.41)+z*(.14+me*.15),-k.turn*(E?.79:.57)+z*.14,(E?-.14:.33)+z*.15);else{let Z=E?1:-1;S.rotation.set((e==="arcanist"?.29:-.11)+me*.32+be*.48+z*.08,-k.turn*.22,Z*(.17+se*.3)+z*.07)}}g&&(g.rotation.x=me*.55+be*.61+se*.32+Math.sin(U*9)*.09,g.rotation.z=k.turn*.39+Math.cos(ue)*(.06+me*.22));let[C,B,J]=k.blade,[I,ee,ve]=k.grip;_.position.set(I,ee+Math.sin(ue)*me*.047,ve-be*(1-ye)*.34),_.rotation.set(Math.PI/2-B-be*(1-ye)*.48,C,J),$.copy(cx).applyQuaternion(_.quaternion);for(let{side:E,upper:S,lower:z,hand:Z}of m){K.set(E*i.width,.578,.007),E>0?te.copy(_.position):k.free?(te.fromArray(k.free),te.z+=Math.sin(ue)*me*.12-be*(1-ye)*.36):te.copy(_.position).addScaledVector($,-.274),$.subVectors(te,K);let ie=$.length();$.normalize();let _e=e==="breaker"?.397:.355,Me=e==="breaker"?.359:.323,pe=Math.max(1,ie/(_e+Me-.015)),xe=_e*pe,Re=Me*pe,Xe=Math.min(xe,(ie*ie+xe*xe-Re*Re)/(2*Math.max(ie,Math.abs(xe-Re)+.001)));if(G.set(E*.84,-.63,-.28),G.addScaledVector($,-G.dot($)).normalize(),H.copy(K).addScaledVector($,Xe).addScaledVector(G,Math.sqrt(Math.max(0,xe*xe-Xe*Xe))),M0(S,K,H,.353,G),M0(z,H,te,.317,G),Z.position.copy(te),Z.quaternion.copy(E>0||!k.free?_.quaternion:z.quaternion),E<0&&w){let[Le,Ie,Ke]=k.offhand;w.position.copy(te),w.rotation.set(Math.PI/2-Ie,Le,Ke),Z.quaternion.copy(w.quaternion)}}if(b){let E=j.action,S=!D&&E&&ec.ranger[E.key]&&E.age<E.wind,z=E?Mi((E.age-E.wind)/3):1;v.set(0,.027,ho[2]-(1-z)*.09),S&&(te.copy(m[0].hand.position).sub(_.position),M.quaternion.copy(_.quaternion).invert(),te.applyQuaternion(M.quaternion),v.lerp(te,Mi(E.age/Math.max(1,E.wind*.53))));for(let Z of b)M0(Z,Z.position,v,1,$);M.visible=!!S,S&&(M.position.copy(v),T.subVectors(y.set(0,.045,.109),v).normalize(),M.quaternion.setFromUnitVectors(A,T),M.scale.z=Math.max(1,v.length()/.75))}if(R){let E=j.action,S=E?.age-E?.wind;R.visible=V&&!D&&E?.key==="slash"&&S>=0&&S<8,R.visible&&(L.opacity=.6*(1-Mi(S/8)),R.scale.set(1+S*.09,1,1))}if(F){let E=j.action?ye:0;F.rotation.y=U*(.8+E*2.3),F.scale.setScalar(1+E*.16+.055*Math.sin(U*6)),c.emissiveIntensity=.33+E*.53,X.visible=!D&&E>.06&&j.action?.key!=="fire",X.visible&&(X.rotation.set(U*.39,U*1.8,U*.87),X.scale.setScalar(.73+E*.47))}}function q(){r.removeFromParent();for(let{part:j}of a)for(let U of j.children)U.isMesh&&U.geometry.dispose();l.dispose(),c?.dispose(),L?.dispose()}return{update:Te,dispose:q}}var rx,co,Mi,ox,cx,yw,ho,ax,hx,ec,fx=at(()=>{Yn();Ql();rx={duelist:{width:.32,hips:.17,arm:.86,boot:.105,dark:795696,cloth:2312283,armor:3765123,trim:11137756,accent:1166777,light:10878959,skin:14263425,shade:9920086,hair:4466463},breaker:{width:.45,hips:.23,arm:1.28,boot:.145,dark:2432040,cloth:5056824,armor:10045750,trim:16757627,accent:14371367,light:16767138,skin:11827031,shade:6897997,hair:3876661},arcanist:{width:.33,hips:.18,arm:.93,boot:.1,dark:2168120,cloth:4665444,armor:6635664,trim:15385211,accent:11631850,light:16374783,skin:10842713,shade:6439764,hair:14861779},ranger:{width:.28,hips:.174,arm:.82,boot:.096,dark:2108712,cloth:3041085,armor:6657604,trim:15780215,accent:11066465,light:15269800,skin:14854279,shade:12153942,hair:11948073},shade:{width:.265,hips:.152,arm:.83,boot:.092,dark:2168352,cloth:4268076,armor:7417921,trim:13800589,accent:13120854,light:16750753,skin:13276803,shade:8080982,hair:2102561},warden:{width:.405,hips:.218,arm:1.18,boot:.13,dark:1516354,cloth:2506361,armor:4024244,trim:15517308,accent:5410282,light:14543615,skin:11847387,shade:4609652,hair:2437967}},co=n=>Math.max(0,Math.min(1,n)),Mi=n=>{let e=co(n);return e*e*(3-2*e)},ox=Fs.lerp,cx=new O(0,1,0),yw=new O(0,-1,0);ho=[0,.898,-.128],ax={ranger(n,e){let t=[[0,.07,.065],[0,.26,.108],[0,.52,.015],[0,.742,-.203],[0,.82,-.198],ho];Gt(n,e.dark,0,0,.037,.059,.059,.244);for(let i of[-1,1]){for(let s=1;s<t.length;s++){let r=t[s-1],o=t[s];gt(n,s%2?e.trim:e.armor,[r[0],r[1]*i,r[2]],[o[0],o[1]*i,o[2]],.066-s*.008,.058-s*.008)}mt(n,e.light,0,i*ho[1],ho[2],.038,.037,.042)}},shade(n,e){Gt(n,e.dark,0,-.013,0,.041,.041,.237),mt(n,e.accent,0,-.15,0,.05,.055,.046),gt(n,e.trim,[-.117,.095,0],[.108,.16,0],.026,.022),Xt(n,16766417,[[-.079,.12],[.088,.127],[.141,.387],[.019,.738],[-.029,.452],[-.088,.351]],-.031,.063),Xt(n,e.armor,[[-.044,.157],[.06,.157],[.106,.395],[.019,.663],[.004,.399]],.032,.013)},warden(n,e){gt(n,e.shade,[0,-.219,0],[0,.624,0],.062,.046),mt(n,e.trim,0,-.213,0,.073,.081,.073),Gt(n,e.dark,0,-.049,0,.07,.07,.248),Gt(n,e.trim,0,.451,0,.105,.075,.083),Gt(n,e.skin,0,.584,0,.135,.139,.27,1,8);for(let t=0;t<4;t++){let i=t*Math.PI/2;tn(n,e.armor,Math.sin(i)*.113,.589,Math.cos(i)*.113,.145,.225,.115,0,i)}mt(n,e.trim,0,.735,0,.109,.078,.109)}};hx={duelist:Ze([.46,.19,.31],[-.45,.3,.08],[1.17,.69,-.13]),breaker:Ze([.395,.43,.27],null,[1.32,1.07,.12],{dip:.032,turn:.11}),arcanist:Ze([.46,.26,.2],[-.36,.27,.18],[.58,1.4,0]),ranger:Ze([.43,.25,.29],[-.39,.27,.17],[.45,1.39,-.32],{turn:.15}),shade:Ze([.42,.25,.29],[-.43,.3,.27],[1.54,-.98,.1],{dip:.09,lean:.19,turn:-.12,offhand:[-1.57,-.94,-.14]}),warden:Ze([.5,.26,.17],[-.43,.29,.36],[.52,1.13,-.18],{dip:.035,turn:-.12,offhand:[-.24,1.41,-.08]})},ec={duelist:{fire:[Ze([.55,.44,-.14],[-.44,.46,.35],[1.92,.38,.16],{turn:.39,tilt:-.09}),Ze([.21,.51,.63],[-.53,.4,-.17],[.01,.16,.12],{lean:.21,turn:-.14,step:.35}),Ze([-.16,.34,.45],[-.51,.25,-.18],[-1.74,.02,.14],{lean:.19,turn:-.51,step:.4})],slash:[Ze([.21,.59,.41],[-.19,.62,.47],[-1.24,.57,.22],{dip:.13,lean:.17,turn:-.25}),Ze([.25,.64,.59],[-.49,.44,.07],[-.02,.32,.34],{lean:.15,step:.3}),Ze([.57,.7,.23],[-.44,.34,-.13],[1.52,.62,.2],{turn:.31,tilt:-.12,step:.26})],spell:[Ze([.43,.36,-.2],[-.25,.53,.47],[.08,.15,-.27],{dip:.13,turn:.4,step:-.16}),Ze([.29,.46,.73],[-.46,.51,-.25],[0,-.045,-.15],{dip:.12,lean:.39,turn:-.14,step:.7}),Ze([.25,.41,.62],[-.45,.4,-.2],[0,-.11,-.1],{dip:.13,lean:.29,turn:-.12,step:.66})]},breaker:{fire:[Ze([.57,.33,-.16],null,[1.97,.17,.3],{dip:.16,turn:.56,tilt:-.08}),Ze([.23,.32,.6],null,[.025,.075,.26],{dip:.095,lean:.24,turn:-.15,step:.42}),Ze([-.22,.36,.44],null,[-1.75,.09,.22],{dip:.12,lean:.24,turn:-.5,step:.39})],slash:[Ze([.27,.91,.12],null,[.1,Math.PI-.85,.03],{dip:.04,lean:-.21,turn:.18,step:-.15}),Ze([.17,.56,.61],null,[-.12,-.24,.1],{dip:.22,lean:.37,turn:-.08,step:.51}),Ze([.13,.27,.61],null,[-.24,-.17,.12],{dip:.22,lean:.32,turn:-.12,step:.53})],spell:[Ze([.22,1.03,-.04],null,[0,Math.PI-.23,-.02],{lean:-.26,turn:.02,step:-.13}),Ze([.19,.44,.61],null,[0,-.15,.11],{dip:.18,lean:.45,turn:.02,step:.58}),Ze([.2,.21,.57],null,[0,-.155,.11],{dip:.23,lean:.29,turn:.02,step:.58})]},arcanist:{fire:[Ze([.42,.29,.03],[-.19,.56,.37],[.2,1.27,0],{dip:.03,turn:.16}),Ze([.3,.37,.58],[-.21,.57,.62],[0,.59,.16],{lean:.17,turn:-.09,step:.23}),Ze([.35,.26,.45],[-.27,.56,.43],[.14,.79,.11],{lean:.085,turn:-.14,step:.13})],slash:[Ze([.32,.42,.38],[-.22,.52,.48],[-1.6,1.08,.35],{dip:.11,lean:.13}),Ze([.34,.53,.45],[-.38,.62,.52],[-1.59,.52,.39],{dip:.16,lean:.23,step:.18}),Ze([.39,.38,.39],[-.33,.48,.41],[-1.34,.92,.32],{dip:.12,lean:.17,step:.14})],spell:[Ze([.37,.91,.15],[-.38,.87,.27],[0,1.43,.04],{lean:-.13,tilt:-.07}),Ze([.39,.43,.53],[-.49,.57,.61],[-.09,.45,.13],{dip:.16,lean:.27,turn:-.07,step:.34}),Ze([.44,.25,.47],[-.55,.43,.37],[.11,.69,.08],{dip:.19,lean:.22,tilt:.08,step:.24})]},ranger:{fire:[Ze([.21,.48,.65],[.08,.54,.08],[-.09,1.49,-.15],{turn:-.09,step:.15}),Ze([.21,.5,.69],[.07,.535,.03],[-.08,1.53,-.13],{turn:-.07,step:.16}),Ze([.22,.47,.66],[-.04,.53,-.16],[-.11,1.57,-.21],{turn:-.12,step:.12})],slash:[Ze([.25,.42,.57],[.09,.49,.09],[-.12,1.43,-.58],{dip:.18,lean:-.29,step:-.48}),Ze([.22,.43,.66],[.05,.51,.04],[-.11,1.48,-.81],{lean:-.32,turn:-.13,tilt:.17,step:-.73}),Ze([.25,.41,.58],[-.15,.57,-.08],[-.1,1.61,-.56],{dip:.16,lean:-.16,tilt:.09,step:-.55})],spell:[Ze([.21,.61,.7],[.16,.654,-.125],[-.09,1.47,-.03],{turn:-.08,lean:.08,step:.31}),Ze([.21,.55,.72],[.16,.608,-.15],[-.07,1.53,-.01],{turn:-.07,lean:.1,step:.4}),Ze([.23,.66,.6],[-.07,.72,-.24],[.12,1.79,.14],{turn:-.22,lean:-.19,step:.53})]},shade:{fire:[Ze([.48,.29,-.04],[-.29,.48,.48],[1.55,.13,.3],{dip:.14,turn:.33,offhand:[-1.47,-.52,.29]}),Ze([.14,.49,.66],[-.39,.29,.36],[-.35,-.12,.3],{dip:.09,lean:.34,turn:-.18,step:.31,offhand:[-1.61,-.37,-.05]}),Ze([-.17,.34,.49],[-.28,.46,.54],[-1.53,-.41,.1],{dip:.1,lean:.27,turn:-.43,step:.37,offhand:[.03,.29,-.36]})],slash:[Ze([.43,.26,.11],[-.4,.28,.34],[1.89,-.41,.13],{dip:.28,lean:.36,turn:.29,step:-.36,offhand:[-1.29,-.41,.16]}),Ze([.54,.25,.04],[-.52,.27,.15],[2.08,-.08,.16],{dip:.28,lean:.7,turn:.04,step:.75,offhand:[-2.05,.02,.22]}),Ze([.39,.28,.47],[-.4,.19,.08],[1.11,-.54,-.12],{dip:.23,lean:.41,turn:-.26,step:.59,offhand:[-2.02,-.26,.17]})],spell:[Ze([.33,.63,-.06],[-.15,.45,.54],[-.18,.08,-.15],{dip:.2,lean:.09,turn:.42,step:-.34,offhand:[-.65,-.41,-.16]}),Ze([.19,.52,.76],[-.2,.46,.62],[.02,-.075,-.13],{dip:.14,lean:.5,turn:-.12,step:.68,offhand:[-.17,-.11,-.1]}),Ze([.22,.38,.64],[-.36,.31,.45],[.13,-.58,-.14],{dip:.19,lean:.43,turn:-.23,step:.64,offhand:[-.71,-.57,.14]})]},warden:{fire:[Ze([.48,.59,-.12],[-.37,.29,.46],[1.55,.69,-.12],{dip:.09,turn:.43,offhand:[-.16,1.54,-.09]}),Ze([.29,.52,.66],[-.43,.31,.38],[.02,.35,-.23],{dip:.11,lean:.26,turn:-.08,step:.38,offhand:[-.37,1.47,.14]}),Ze([-.15,.3,.48],[-.44,.31,.39],[-1.38,.16,.08],{dip:.1,lean:.22,turn:-.41,step:.38,offhand:[.11,1.51,.16]})],slash:[Ze([.5,.29,.06],[-.17,.45,.56],[.57,1.37,-.18],{dip:.16,lean:.13,turn:-.12,step:-.12,offhand:[.13,1.6,.04]}),Ze([.5,.29,.04],[-.16,.47,.61],[.58,1.38,-.19],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]}),Ze([.5,.29,.04],[-.17,.43,.58],[.56,1.36,-.18],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]})],spell:[Ze([.51,.34,-.05],[-.43,.31,.43],[1.06,1.35,.02],{dip:.21,lean:.34,turn:.14,step:-.28,offhand:[-.35,1.41,-.31]}),Ze([.49,.38,.04],[-.18,.35,.7],[1.51,.97,.04],{dip:.18,lean:.49,turn:.12,step:.82,offhand:[-.12,1.82,-.17]}),Ze([.45,.42,.16],[-.18,.3,.65],[1.06,1.17,-.08],{dip:.15,lean:.35,turn:.1,step:.71,offhand:[-.1,1.73,-.15]})]}}});function dx(n){let e=[],t=[];function i(l,c,h,d){for(let u of[l,c,h])e.push(...u),t.push(d)}function s(l,c,h,d,u,f=0){let m=[l-c,0,h],x=[l+c,0,h],p=[l+c+f,0,d],g=[l-c+f,0,d];i(m,x,p,u),i(m,p,g,u)}let r=2*Math.PI;for(let l=0;l<120;l++){let c=l*r/120;s(c,.027,.925,.933,0),s(c,.016,.984,1,1),s(c,.006,.87,l%5?.91:.97,1),l%5===0&&i([c-.086,0,.84],[c+.086,0,.84],[c,0,.66],2),l%10===0&&(s(c,.008,.23,.84,0,.52),s(c,-.008,.23,.84,0,-.52));let h=.52+.4*(l*73%127)/127,d=.3+l*19%37/37;i([c-.022,0,h],[c+.028,0,h+.04],[c+.014,d,h],3)}let o=new yt;o.setAttribute("position",new tt(e,3)),o.setAttribute("tag",new tt(t,1));let a=[0,1].map(()=>{let l=new Ft({transparent:!0,depthWrite:!1,side:Tt,blending:ti,uniforms:{phase:{value:0},styleId:{value:0},ink:{value:new Fe},edge:{value:new Fe}},vertexShader:`
   attribute float tag;
   uniform float phase,styleId;
   varying float opacity,accent;
   void main(){
     float swell=1.-pow(1.-phase,4.);
     float a=position.x+phase*(styleId==1.?-.52:styleId==0.?1.46:2.3);
     float r=position.z*(.2+swell*.8);
     float h=.048;
     accent=mod(tag,2.);
     opacity=smoothstep(0.,.08,phase)*(1.-smoothstep(.51,1.,phase))*(tag==2.?.38:.94);
     if(tag>2.5){
       float u=fract(phase+position.x*1.77);
       h=.12+u*u*(styleId==0.?3.8:2.75)+position.y*(styleId==1.?1.2:.47);
       a+=styleId==2.?u*.73:u*.09;
       r+=u*.16;
       opacity*=sin(3.14159*u);
     }
     if(styleId==1.) r*=.92+.085*cos(6.*a);
     if(styleId==2.) r*=.9+.12*cos(4.*a+phase*6.);
     gl_Position=projectionMatrix*modelViewMatrix*vec4(sin(a)*r,h,cos(a)*r,1.);
   }`,fragmentShader:`
    uniform vec3 ink,edge;
    varying float opacity,accent;
    void main(){
      gl_FragColor=vec4(mix(ink,edge,accent),opacity);
      #include <colorspace_fragment>
    }`});l.forceSinglePass=!0;let c=new ht(o,l);return c.frustumCulled=!1,c.visible=!1,n.add(c),c});return{start(l){let c=Aw[l.kind];if(!c)return;let h=a[l.seat],d=h.material.uniforms;h.visible=!0,h.position.set(l.x,0,l.z);let u=l.type==="swing"?Math.min(l.r,3.35):l.kind==="forge"?4.65:3.4;h.scale.set(u,1,u),d.ink.value.setHex(c[0]),d.edge.value.setHex(c[1]),d.styleId.value=c[2],d.phase.value=0},update(l){for(let c of a)if(c.visible){let h=c.material.uniforms.phase;h.value+=l/.92,h.value>=1&&(c.visible=!1)}},reset(){for(let l of a)l.visible=!1}}}var Aw,px=at(()=>{Yn();Aw={ranger:[3717745,16770714,2],shade:[13115737,16759429,2],warden:[4491484,16766327,1],duelist:[2348742,11534322,2],breaker:[16338206,16760643,1],arcanist:[11757823,16771505,0],prism:[12026879,16768902,0],forge:[16730395,16759362,1],flock:[1308090,13762553,2]}});function xx(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function Ew(){let n=document.createElement("canvas");n.width=1536,n.height=864;let e=n.getContext("2d");e.scale(n.width/tc,n.height/nc),e.translate(tc/2,nc/2);let t=xx(5219),i=(l,c,h,d,u)=>{e.fillStyle=l,e.fillRect(c,h,d,u)},s=(l,c,h)=>{e.strokeStyle=l,e.lineWidth=c,e.beginPath(),e.moveTo(...h[0]);for(let d=1;d<h.length;d++)e.lineTo(...h[d]);e.stroke()},r=(l,c,h,d,u=1)=>{e.save(),e.translate(l,c),e.scale(1,u);let f=e.createRadialGradient(0,0,0,0,0,h);f.addColorStop(0,d),f.addColorStop(1,"#00000000"),i(f,-h,-h,h*2,h*2),e.restore()};i("#202734",-13,-7.3,26,14.6),r(1,0,13,"#45536d47",.66),r(-10,-5,5.8,"#36a9b35c",.58),r(11.2,-4,5,"#a5327755",.9),r(-11.8,4.7,4.2,"#2b758b71",.57),r(8.2,7.8,6.7,"#9c40565f",.58);for(let l=0;l<240;l++){let c=t()*26-13,h=t()*14.5-7.25;r(c,h,.3+t()*2.2,l%4===0?"#7492a327":"#090e1927",.08+t()*.48)}for(let l=0;l<18500;l++){let c=t()*26-13,h=t()*14.5-7.25;i(l%3===0?"#bacbd718":"#080d171e",c,h,.011+t()*.061,.007+t()*.017)}for(let[l,c,h]of[[-10.3,-6.85,"#6ae8eb"],[9.7,-6.78,"#ee77ba"],[-12.2,2.1,"#88d7e2"],[11.5,4.9,"#de75aa"],[-6.8,6.7,"#6ae8eb"]]){r(l,c,2.9,h+"46",.62);for(let d=0;d<95;d++){let u=(t()-.65)*2.25,f=.12+Math.abs(u)*.63;e.globalAlpha=Math.pow(t(),3)*.43*(1-Math.min(.95,Math.abs(u)/1.5)),i(h,l+(t()-.5)*f*3.5,c+u,.03+t()*f,.008+t()*.032)}e.globalAlpha=1}for(let l of[-5.87,5.82]){s("#09111eae",.043,[[-13,l],[13,l]]),s("#73808b48",.015,[[-13,l+.04],[13,l+.04]]);for(let c of[-8.1,-2.69,2.72,8.16]){let h=Math.sign(l);s("#09111e8c",.035,[[c,l],[c,l+h*1.5]]),i("#5a657674",c+.13,l+h*.28,.052,.052)}}for(let l of[-11.55,11.55])s("#0b131fc2",.048,[[l,-5.86],[l,5.85]]),s("#62788350",.017,[[l+.045,-5.86],[l+.045,5.85]]);e.strokeStyle="#a58a5674",e.lineWidth=.04,e.strokeRect(-12.72,-7.01,25.44,14.02);for(let l of[-1,1]){for(let c of[-11,11]){let h=l*6.52;i("#131822",c-1.31,h-.23,2.62,.46),e.save(),e.beginPath(),e.rect(c-1.31,h-.23,2.62,.46),e.clip();for(let d=-4;d<=4;d++)s("#bb98598d",.125,[[c+d*.34-.14,h+.28],[c+d*.34+.14,h-.28]]);e.restore()}for(let c of[-2.8,0,2.8]){let h=l*12.16;s("#5f879486",.04,[[h-.19,c-.2],[h,c],[h-.19,c+.2]]),s("#5f879486",.04,[[h+.04,c-.2],[h+.23,c],[h+.04,c+.2]])}}e.save(),e.translate(0,-.24);let o=(l,c,h,d,u)=>{e.strokeStyle=d,e.lineWidth=u,e.beginPath(),e.arc(0,0,l,c,h),e.stroke()};o(3.57,0,Xu,"#649d9c73",.024),o(2.89,0,Xu,"#bb9f6b73",.029);for(let l=0;l<4;l++)o(3.36,.11,Math.PI/2-.11,"#c3a875dc",.048),o(3.44,.26,Math.PI/2-.26,"#7cb4ae96",.02),s("#a5b9aa9c",.043,[[-.19,-3.37],[0,-3.55],[.19,-3.37],[0,-3.19],[-.19,-3.37]]),s("#b29b7592",.026,[[0,-3.68],[0,-4.01],[-.23,-4.24],[0,-4.45],[.23,-4.24],[0,-4.01]]),e.rotate(Math.PI/2);for(let l=0;l<32;l++)s(l%4?"#aba47d73":"#dfbb83aa",.028,[[0,-3.23],[0,l%4?-3.1:-3.02]]),e.rotate(Xu/32);for(let l=0;l<4;l++)e.fillStyle="#417f801c",e.strokeStyle="#89bfada9",e.lineWidth=.037,e.beginPath(),e.moveTo(0,-.36),e.bezierCurveTo(-1.43,-.84,-1.16,-1.77,0,-2.63),e.bezierCurveTo(1.16,-1.77,1.43,-.84,0,-.36),e.fill(),e.stroke(),s("#c8aa76ac",.028,[[0,-.64],[.27,-1.37],[0,-2.18],[-.27,-1.37],[0,-.64]]),e.rotate(Math.PI/2);o(.32,0,Xu,"#bda272be",.032),e.restore();let a=new qr(n);return a.colorSpace=In,a.anisotropy=4,a}function _r(){let n=[];function e(t,i,s,r,o,a=0,l=0,c=!0){let h=t.index?t.toNonIndexed():t;h!==t&&t.dispose(),h.rotateZ(l).rotateY(a).translate(s,r,o);let d=h.getAttribute("normal"),u=new Float32Array(d.count*3),f=new Fe(i);for(let m=0;m<d.count;m++){let x=c?.52+.48*Math.max(0,d.getY(m))+.2*Math.max(0,d.getZ(m)):1;u[m*3]=f.r*x,u[m*3+1]=f.g*x,u[m*3+2]=f.b*x}h.setAttribute("color",new Et(u,3)),h.deleteAttribute("uv"),h.deleteAttribute("normal"),n.push(h)}return{add:e,box:(t,i,s,r,o,a,l,c=0,h=0)=>e(new Xn(r,o,a),l,t,i,s,c,h),cylinder:(t,i,s,r,o,a,l,c=8)=>e(new Dn(r,o,a,c),l,t,i,s,Math.PI/c),finish(){let t=vr(n);for(let i of n)i.dispose();return t}}}function Cw(n,e){let t=xx(611),i=[3285307,2110535,2504014,3746119,1585982],s=[16489393,9100516,15384485,8303568,11045841],r=new Fe;function o(a,l,c,h,d,u,f){let x=c- -18,p=i[u%i.length];n.box(a,-18+x/2,l,h,x,d,p),n.box(a,c+.04,l,h+.1,.14,d+.1,f?2698566:3356751),n.box(a+h*.17,c+.22,l-d*.12,h*.47,.32,d*.54,p),n.box(a-h*.43,c-x/2,l+d/2+.015,.07,x,.055,3617863),u%4===0&&(n.box(a-h*.19,c+.6,l-d*.1,.053,1.25,.055,5720936),e.box(a-h*.19,c+1.21,l-d*.1,.1,.13,.09,14772634));let g=Math.max(2,Math.floor(h/.39)),_=Math.min(10,Math.floor(x/.46));for(let w=0;w<_;w++){let b=c-.27-w*.43;for(let M=0;M<g;M++){if(t()>(f?.51:.64))continue;let v=a+h*((M+.5)/g-.5);r.set(s[Math.floor(t()*s.length)]).multiplyScalar(f?.24+t()*.36:.36+t()*.54);let T=new en(.08+t()*.11,.063+t()*.073);e.add(T,r,v,b,l+d/2+.017,0,0,!1)}}if(!f&&u%3===1){let w=u%2?7007713:16414904;n.box(a+h*.29,c-.64,l+d/2+.06,.25,.94,.12,4469837);for(let b=0;b<4;b++)e.box(a+h*.29,c-.31-b*.19,l+d/2+.131,.16,.062,.03,w)}if(!f&&u%5===2){let w=u%2?5821914:16082594;e.box(a,c-.13,l+d/2+.08,h*.83,.035,.026,w),e.box(a,c-.24,l+d/2+.08,h*.54,.019,.022,w)}}for(let a=0;a<3;a++)for(let l=0;l<16;l++){let c=-12.1-a*4.7-t()*1.6,h=(l-7.5)*2.43+(t()-.5)*1.1,d=-8.02-a*1.05+(t()-.5)*2,u=((c+.55)*.826-d)/.563;o(h,c,u,1.14+t()*.94,1.1+t()*.95,l+a*16,a>0)}for(let a of[-1,1])for(let l=0;l<9;l++){let c=a*(14.62+t()*1),h=-9.1+l*2.35;o(c,h,-1.3-t()*4,1.62+t(),1.4+t(),l+61,!1)}for(let a=0;a<15;a++){let l=8.42+t()*1.26;o((a-7)*2.67,l,-.12-t()*2.56,1.18+t()*1.2,1.28+t()*.8,a+73,!1)}}function Rw(n,e,t){n.box(0,-.9,0,tc+.4,1.74,nc+.36,2433846),n.box(0,-.24,0,tc+.58,.23,nc+.54,Gs);for(let i of[-1,1]){let s=i*7.31,r=i<0?.68:.43,o=i<0?mx:gx;n.box(0,.043,s,26.03,.13,.23,uo),n.box(0,r,s,26.05,.086,.13,T0),n.box(0,r*.51,s,26.05,.055,.084,1843244);for(let d=-8;d<=8;d++){let u=d*1.59;n.box(u,r*.49,s,.078,r,.089,Gs),n.box(u+.33,r+.011,s,.31,.072,.141,uo),d%2===0&&(e.box(u,-.078,s+i*.181,.91,.026,.045,o),e.box(u,.078,s-i*.16,.48,.017,.039,o))}let a=i*13.02;n.box(a,.42,0,.14,.09,14.68,T0),n.box(a,.07,0,.23,.16,14.68,uo);for(let d=-4;d<=4;d++){let u=d*1.61;n.box(a,.23,u,.092,.48,.072,Gs),n.box(a,.425,u+.31,.15,.078,.31,uo),e.box(a-i*.16,.075,u,.04,.024,.49,o)}let l=i*11.94,c=-7.51,h=i<0?1.47:1.24;n.box(l,.01,c,.57,.31,.47,w0),n.box(l,h*.87,c,.066,h*1.76,.066,Gs),n.box(l,h*1.27,c,1.1,.049,.061,Gs),n.box(l,h*1.58,c,.51,.038,.043,Gs),t.box(l,h*1.79,c,.115,.15,.115,i<0?gx:mx);for(let d of[-1,1])n.box(l+d*.43,h*.55,c,.037,h*1.26,.041,Gs,0,d*.44);for(let d=0;d<3;d++){let u=-6.9+d*.36,f=i*(8.73+d*.08);n.box(f,.14,u,2.14,.23,.21,w0),n.box(f,.259,u,2.04,.024,.146,Gs);for(let m=-1;m<=1;m++)n.box(f+m*.71,.145,u,.053,.28,.24,uo)}}}function Pw(){let n=_r(),e=_r(),t=_r(),i=_r(),s=_r();n.cylinder(0,.079,0,.88,1,.15,uo),n.cylinder(0,.158,0,.87,.87,.055,T0),n.cylinder(0,.184,0,.77,.79,.068,w0),e.cylinder(0,.615,0,.59,.71,.85,3420479),e.cylinder(0,1.079,0,.76,.63,.197,Gs),e.cylinder(0,1.202,0,.7,.77,.095,2565688),e.cylinder(0,1.238,0,.46,.46,.035,1712177),t.cylinder(0,1.265,0,.38,.38,.024,4357766),t.add(new Un(.29).scale(.83,1.22,.83),9564650,0,1.49,0,.37);let r=[[-.15,.98],[-.045,.83],[-.09,.65],[.12,.49],[.032,.36]];for(let o=0;o<4;o++){let a=o*Math.PI/2,l=Math.sin(a),c=Math.cos(a);e.box(l*.639,.62,c*.639,.157,.78,.115,uo,a),t.box(l*.713,.63,c*.713,.041,.46,.024,5556691,a),t.box(l*.551,1.219,c*.551,.28,.052,.043,11298909,a);for(let h=1;h<r.length;h++){let[d,u]=r[h-1],[f,m]=r[h],x=f-d,p=m-u,g=(d+f)*.5+.25,_=(u+m)*.5,w=.58+(1.08-_)*.13;i.box(w*l+g*c,_,w*c-g*l,.058,Math.hypot(x,p)+.065,.07,16098475,a,Math.atan2(-x,p))}}for(let o=0;o<9;o++){let a=o*2.399,l=.11+o*.078;s.add(new yi(.28,0).scale(1.42,.7+o*.027,.73),o%3?3617602:5656673,Math.cos(a)*l,.22+o%4*.035,Math.sin(a)*l,a,.33)}return[n.finish(),e.finish(),t.finish(),i.finish(),s.finish()]}function vx(n,e){let t=new ct;t.name="Night roof",n.add(t);let i=new _t({vertexColors:!0,toneMapped:!1}),s=i.clone(),r=Ew(),o=new _t({map:r,toneMapped:!1}),a=new _t({color:2104630,toneMapped:!1}),l=new Set;function c(w,b,M=i){l.add(b);let v=new ht(b,M);return w.add(v),v}let h=c(t,new en(tc,nc),o);h.rotation.x=-Math.PI/2;let d=c(t,new en(96,96),a);d.position.y=-17.91,d.rotation.x=-Math.PI/2;let u=_r(),f=_r(),m=_r();Cw(u,f),Rw(u,f,m),c(t,u.finish()),c(t,f.finish()),c(t,m.finish(),s);let x=Pw(),p=[],g=i.clone();function _(w,b){for(s.color.setScalar(.49+.51*(.5+.5*Math.sin(w*3.7))),g.color.setScalar(.76+.24*Math.sin(w*2.8)**2);p.length<b.length;){let M=new ct;t.add(M),c(M,x[0]);let v=c(M,x[1]),T=c(M,x[2],g),y=c(M,x[3]),A=c(M,x[4]);p.push({group:M,shell:v,energy:T,fractures:y,debris:A})}for(let M=0;M<p.length;M++){let v=p[M],T=b[M];v.group.visible=!!T,T&&(v.group.position.set(T.x,0,T.z),v.group.scale.setScalar(T.r),v.shell.visible=v.energy.visible=T.hp>0,v.fractures.visible=T.hp>0&&T.hp<(T.maxHp||1)*.68,v.debris.visible=T.hp<=0)}}return _(0,e),{update:_,dispose(){t.removeFromParent();for(let w of new Set([...l,...x]))w.dispose();for(let w of[i,g,o,a,s])w.dispose();r.dispose()}}}var tc,nc,Xu,w0,Gs,uo,T0,mx,gx,yx=at(()=>{Yn();Ql();tc=25.8,nc=14.4,Xu=Math.PI*2,w0=2436153,Gs=4805216,uo=1119004,T0=9729610,mx=6939366,gx=15890349});function Zu(n){let e=[],t=[],i=new Fe;function s(a,l,c,h){i.setHex(h);for(let d of[a,l,c])e.push(...d),t.push(i.r,i.g,i.b)}function r(a,l,c,h,d){s(a,l,c,d),s(a,c,h,d)}n(s,r);let o=new yt;return o.setAttribute("position",new tt(e,3)),o.setAttribute("color",new tt(t,3)),o}function br(n,e,t,i=0){return Array.from({length:n},(s,r)=>{let o=r/n*Zi+i;return[Math.cos(o)*e,Math.sin(o)*e,t]})}function Lw(){return Zu((n,e)=>{let t=br(5,.048,-.88),i=br(5,.048,.45);for(let s=0;s<5;s++){let r=(s+1)%5;e(t[s],t[r],i[r],i[s],s%2?16771246:13734464)}for(let s of[-1,1])n([0,0,1],[.22*s,0,.25],[0,.1,.37],16448987),n([0,0,1],[.22*s,0,.25],[0,-.1,.37],9235893),e([0,0,-.46],[.14*s,0,-.65],[.17*s,0,-.96],[0,0,-.8],3928747)})}function Dw(){return Zu((n,e)=>{let t=[[.27,0,-.16],[.035,.24,-.14],[-.25,.03,-.17],[-.03,-.16,-.18]],i=[[.19,0,-.53],[.015,.14,-.51],[-.19,0,-.52],[0,-.1,-.56]],s=[15975423,10705654,4661633,7880916],r=[.035,.065,.98],o=[-.035,-.035,-.91];for(let a=0;a<4;a++){let l=(a+1)%4;n(t[a],t[l],r,s[a]),e(i[a],i[l],t[l],t[a],[16765794,14195772,6765143,12481837][a]),n(i[a],i[l],o,s[(a+2)%4])}n([.035,.243,-.14],[.1,.151,-.03],[.037,.081,.88],16777180);for(let a of[-1,1])n([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.23,.03,-.09],16765021),n([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.16,-.11,-.37],6827670)})}function Uw(){return Zu((n,e)=>{let i=[br(8,.24,-.62,Zi/16),br(8,.37,-.42,Zi/16),br(8,.43,-.1,Zi/16),br(8,.39,.18,Zi/16),br(8,.31,.55,Zi/16),br(8,.19,.61,Zi/16)],s=[16755555,16770474,16748367,12993316,10037287,6101795,7609891,15289896];for(let r=0;r<8;r++){let o=(r+1)%8,a=s[r],l=[a,r<3?9316646:5839651,a,r<3?8201243:5314594,a];for(let h=0;h<i.length-1;h++)e(i[h][r],i[h][o],i[h+1][o],i[h+1][r],l[h]);n(i[0][r],i[0][o],[0,0,-.65],16741428),n(i[5][r],i[5][o],[0,0,.68],r<4?16774332:16760909);let c=i[3][r];n([c[0],c[1],-.18],[c[0]*.74,c[1]*.74,.48],[c[0]*1.12,c[1]*1.12,.19],16738103)}})}function Nw(){return Zu((n,e)=>{function i(s,r,o){let a=Math.sin(Math.PI*s);return[.47*a-.32*s-r*a,o*a,.71-s*1.49]}for(let s=0;s<16;s++){let r=s/16,o=(s+1)/16,a=i(r,0,.015),l=i(o,0,.015),c=i(r,.13,.08),h=i(o,.13,.08),d=i(r,.29,-.025),u=i(o,.29,-.025),f=i(r,.34,-.018),m=i(o,.34,-.018);e(a,l,h,c,s<7?13041627:7597744),e(c,h,u,d,s%4===2?1549172:492384),e(d,u,m,f,1195832),e(f,m,l,a,1469268),(s===5||s===8||s===11)&&n(i(r,.12,.085),i(o,.29,-.023),i(r,.29,-.023),6806438)}})}function bx(n,e,t,i,s=hs){let r=new Float32Array(t*12),o=new Float32Array(t*16),a=new Uint16Array(t*6);for(let R=0;R<t;R++){let L=R*4;a.set([L,L+1,L+2,L,L+2,L+3],R*6)}let l=new yt;l.setIndex(new Et(a,1));let c=new Et(r,3).setUsage(Xi),h=new Et(o,4).setUsage(Xi);l.setAttribute("position",c),l.setAttribute("ink",h),l.setDrawRange(0,0);let d=new Ft({vertexShader:Ow,fragmentShader:Bw,side:Tt,blending:s,transparent:!0,depthWrite:!1,forceSinglePass:!0}),u=new ht(l,d);u.name=e,u.frustumCulled=!1,u.renderOrder=i,n.add(u);let f=0,m=0,x=0,p=0,g=1,_=0,w=0,b=1;function M(R,L,F,X,k){m=R,x=L,p=F,w=X,b=k,g=k,_=-X}function v(R,L,F,X,k,G){let $=R*3,H=R*4;r[$]=m+L*g+X*w,r[$+1]=x+F,r[$+2]=p+L*_+X*b,o[H]=k.r,o[H+1]=k.g,o[H+2]=k.b,o[H+3]=G}function T(R,L,F,X,k,G,$,H,te,K,N,W,Y,le,Te=le){if(f>=t)return;let q=f++*4;v(q,R,L,F,Y,le),v(q+1,X,k,G,Y,le),v(q+2,$,H,te,Y,Te),v(q+3,K,N,W,Y,Te)}function y(){l.setDrawRange(0,f*6),c.clearUpdateRanges(),h.clearUpdateRanges(),f>0&&(c.addUpdateRange(0,f*12),h.addUpdateRange(0,f*16),c.needsUpdate=!0,h.needsUpdate=!0),u.visible=f>0,f=0}function A(){l.dispose(),d.dispose()}return{origin:M,quad:T,commit:y,dispose:A}}function Yu(n,e,t,i,s,r,o,a,l){let c=r*.24,h=.1,d=-.31,u=o*.16,f=l;for(let m=1;m<=e;m++){let x=m/e,p=r*(.24+.64*x)+Math.sin(x*4.5-t)*s*x,g=.1+Math.sin(x*5.1-t*.7)*s*x*.8+x*.06,_=-.31-x*i,w=o*((1-x)*Math.sin(Math.PI*x)+.13*(1-x)),b=l*(1-x)**.72;n.quad(c-u,h,d,c+u,h+u*.48,d,p+w,g+w*.48,_,p-w,g,_,a,f,b),c=p,h=g,d=_,u=w,f=b}}function A0(n,e,t,i,s,r,o,a){n.quad(e-s,t,i,e,t+.06*r,i+r,e+s,t,i,e,t-.06*r,i-r,o,a)}function zw(n,e,t,i,s,r,o,a){for(let l=0;l<r;l++){if(l%5===4)continue;let c=i+l/r*Zi,h=i+(l+.9)/r*Zi,d=Math.cos(c)*e,u=Math.sin(c)*e,f=Math.cos(h)*e,m=Math.sin(h)*e;n.quad(d,u,t+u*.34,d*s,u*s,t+u*.4,f*s,m*s,t+m*.4,f,m,t+m*.34,o,a)}}function Mx(n){let e=new ct;e.name="Arena projectile trails",n.add(e);function t(M,v,T,y=0){let A=new xi(v,T,qu);return A.name=M,A.count=0,A.frustumCulled=!1,A.renderOrder=y,A.instanceMatrix.setUsage(Xi),e.add(A),A}let i=new _t({vertexColors:!0,side:Tt}),s={arrow:t("Longbow arrow",Lw(),i),ray:t("Crystal lance",Dw(),i),slug:t("Copper piston",Uw(),i),feather:t("Folded jade knife",Nw(),i)},r=Object.values(s),o=new en(2,2).rotateX(-Math.PI/2),a=new Ft({vertexShader:kw,fragmentShader:Fw,transparent:!0,depthWrite:!1}),l=t("Projectile ground shadows",o,a,2),c=bx(e,"Swept projectile ribbons",qu*50,3),h=bx(e,"Projectile shock rings and stars",qu*37,4,ti),d=new kt,u=Object.fromEntries(Object.entries(_x).map(([M,v])=>[M,{ink:new Fe(v.ink),edge:new Fe(v.edge),light:new Fe(v.light)}])),f=!0,m=!0,x=!0,p=!1;function g(M,v,T,y,A,R,L,F,X){d.position.set(v,T,y),d.rotation.set(0,A,R,"YXZ"),d.scale.set(L,F,X),d.updateMatrix(),M.setMatrixAt(M.count++,d.matrix)}function _(M,v){if(p)return;let T=Number.isFinite(v)?v:0;for(let y of r)y.count=0;l.count=0;for(let y of M?.shots??[]){if(l.count>=qu)break;let A=y.kind;if(!Object.hasOwn(s,A))continue;let{x:R,z:L,vx:F,vz:X}=y;if(!Number.isFinite(R)||!Number.isFinite(L)||!Number.isFinite(F)||!Number.isFinite(X))continue;let k=_x[A],G=u[A],$=Number.isFinite(y.id)?y.id%997*.618:0,H=Math.atan2(F,X),te=Math.sin(H),K=Math.cos(H),N=T*(A==="slug"?21:11)+$,W=Number.isFinite(y.r)&&y.r>0?Math.min(1.65,Math.max(.7,y.r/k.r)):1,Y=A==="feather"&&y.returning,le=Iw+Math.sin(N*.58)*.065,Te=A==="ray"?N*.2:Math.sin(N*.78)*(A==="feather"?.36:.12);g(s[A],R,le,L,H,Te,W,W,W),g(l,R,.042,L,H,0,W*.53,1,W*(A==="ray"?.97:.76)),c.origin(R,le,L,te,K),h.origin(R,le,L,te,K);let q=k.length*(Y?1.15:1)*(.91+.09*Math.cos(N));if(m){let ce=f?12:8;Yu(c,ce,N,q,.2,0,k.width*1.7,G.ink,.6),Yu(c,ce,N,q*.91,.2,0,k.width*.72,G.edge,.94),Yu(c,ce,N+.7,q*.79,.27,.52,k.width*.49,G.light,.68),(f||Y)&&Yu(c,ce,N+2.3,q*.83,.29,-.29,k.width*.41,G.edge,.86)}if(!x)continue;let j=Math.pow(.5+.5*Math.sin(N*.81),6),U=A==="ray"?.78:.48,V=.65+j*.11;A0(h,.035,.2,U,.038+.075*j,.25+.26*j,G.light,V),A0(h,.035,.2,U,.18+.15*j,.047+.05*j,G.light,V);let D=f?13:6;for(let ce=0;ce<D;ce++){let he=T*(.8+ce%4*.24)+ce*.373+$,be=he-Math.floor(he),Se=(ce%2?1:-1)*(.18+be*.55)+.12*Math.sin(ce*9),ae=.12+be*.34*Math.sin(ce*3.54),oe=Math.sin(Math.PI*be)*(Y?.91:.65),se=(.018+ce%3*.014)*(1-be*.51);A0(h,Se,ae,-.3-be*q,se,se*(2+ce%5),ce%3?G.edge:G.light,oe)}if(A==="slug"){let ce=N/Zi-Math.floor(N/Zi);zw(h,.46+ce*.49,.36-ce*.67,N*.1,.91,f?22:13,G.light,.78*(1-ce))}}for(let y of r)y.instanceMatrix.needsUpdate=y.count>0;l.instanceMatrix.needsUpdate=l.count>0,c.commit(),h.commit()}function w(M){f=M.tier==="high",m=M.trails,x=M.particles}function b(){if(!p){p=!0,e.removeFromParent();for(let M of r)M.dispose(),M.geometry.dispose();i.dispose(),l.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose(),e.clear()}}return{update:_,dispose:b,setQuality:w}}var qu,Iw,Zi,_x,kw,Fw,Ow,Bw,Sx=at(()=>{Yn();qu=64,Iw=1,Zi=Math.PI*2,_x={arrow:{r:.29,length:2.9,width:.095,ink:1543492,edge:7798704,light:16771738},ray:{r:.3,length:3.4,width:.17,ink:7812052,edge:14721279,light:16768907},slug:{r:.52,length:2.35,width:.27,ink:12987428,edge:16740670,light:16769428},feather:{r:.24,length:2.85,width:.15,ink:30811,edge:5373889,light:15728606}};kw=`
  varying vec2 local;
  void main() {
    local = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,Fw=`
  varying vec2 local;
  void main() {
    float shade = 1.0 - smoothstep(.12, 1.0, length(local));
    gl_FragColor = vec4(.013, .006, .025, .58 * shade * shade);
    #include <colorspace_fragment>
  }
`,Ow=`
  attribute vec4 ink;
  varying vec4 paint;
  void main() {
    paint = ink;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Bw=`
  varying vec4 paint;
  void main() {
    gl_FragColor = paint;
    #include <colorspace_fragment>
  }
`});function $u(n,e=0,t=0,i=0){let s=new ct;return s.position.set(e,t,i),n.add(s),s}function fo(n,e,t,i,s,r,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),o&&c.rotateX(o),a&&c.rotateY(a),l&&c.rotateZ(l),c.translate(i,s,r),Tx.setHex(t);let h=c.getAttribute("position"),d=new Float32Array(h.count*3);for(let u=0;u<h.count;u++)Tx.toArray(d,u*3);c.setAttribute("color",new Et(d,3)),n.pieces.push(c)}function st(n,e,t,i,s,r,o,a,l=0){Sa.has("sphere")||Sa.set("sphere",new $r(1,12,8));let c=Sa.get("sphere").clone().scale(r,o,a);fo(n,c,e,t,i,s,0,0,l),c.dispose()}function Sn(n,e,t,i,s,r,o,a,l=0,c=0,h=0){Sa.has("box")||Sa.set("box",new Xn(1,1,1));let d=Sa.get("box").clone().scale(r,o,a);fo(n,d,e,t,i,s,l,c,h),d.dispose()}function St(n,e,t,i,s,r,o,a,l=1,c=10,h=0){let d=new Dn(r,o,a,c).scale(1,1,l);fo(n,d,e,t,i,s,0,0,h),d.dispose()}function Mt(n,e,t,i,s,r,o=5,a=1){let l=new O(...t),c=new O(...i),h=c.clone().sub(l),d=h.length(),u=new pn().setFromUnitVectors(C0,h.normalize()),f=new Dn(r,s,d,o).scale(1,1,a);f.applyQuaternion(u),l.add(c).multiplyScalar(.5),fo(n,f,e,l.x,l.y,l.z),f.dispose()}function un(n,e,t,i,s,r=0,o=0,a=0){let l=new Vi;l.moveTo(...t[0]);for(let h of t.slice(1))l.lineTo(...h);l.closePath();let c=new Zr(l,{depth:s,bevelEnabled:!1});fo(n,c,e,r,o,i,0,0,a),c.dispose()}function Sr(n,e,t,i,s,r,o,a=0,l=0,c=0){let h=new Pi(r,o,5,18);fo(n,h,e,t,i,s,a,l,c),h.dispose()}function Gw(n,e){for(let t of n){let i=new ht(vr(t.pieces),t.lightMaterial??e);i.castShadow=!t.lightMaterial,i.receiveShadow=!0,t.add(i);for(let s of t.pieces)s.dispose();delete t.pieces,delete t.lightMaterial}}function Hw(n,e,t){let i=e,s=i.width;St(n,i.cloth,0,.37,0,.332*s,.213*s,.52,.66,8),st(n,i.armor,0,.48,.08,.325*s,.244,.174),St(n,i.shadow,0,.144,0,.249*s,.256*s,.122,.78,10),St(n,i.hem,0,.177,0,.257*s,.255*s,.022,.79,10),St(n,i.fold,0,.103,0,.257*s,.257*s,.022,.79,10);let r=[[-.12,-.038],[-.067,-.072],[.15,.2],[.11,.232]],o=[[.13,-.14],[.165,-.105],[-.134,.223],[-.177,.202]];un(n,i.shadow,r,.181,.026,0,.38),un(n,i.hem,o,.182,.029,0,.403);for(let l=0;l<3;l++){let c=.25+l*.067;for(let h of[-1,1])Sn(n,l===2?i.hem:i.armor,h*.141,c,.206,.149,.046,.037,0,h*.41,h*.07),st(n,i.gold,h*.128,c+.01,.229,.016,.016,.012)}un(n,i.gold,[[0,.054],[.052,0],[0,-.054],[-.052,0]],.202,.026,0,.144),un(n,i.fold,[[0,.028],[.028,0],[0,-.028],[-.028,0]],.228,.007,0,.144),St(n,i.scarf,0,.675,0,.225,.244,.136,.88,10,-.11);let a=[[-.198,.077],[.198,.121],[.159,.016],[.073,-.098],[-.028,-.076],[-.161,-.011]];if(un(n,i.scarf,a,.164,.036,0,.627),Mt(n,i.edge,[-.167,.672,.207],[.165,.715,.207],.015,.009),Mt(n,i.fold,[-.115,.613,.205],[.114,.65,.207],.017,.009),st(n,i.scarf,-.202,.667,-.11,.159,.098,.132,-.24),t==="gale"){Mt(n,i.gold,[-.255,.632,.147],[.201,.224,.207],.029,.027,7);for(let l=0;l<8;l++){let c=l/8;Sn(n,i.fold,Ht(-.248,.203,c),Ht(.628,.224,c),Ht(.177,.24,c),.063,.009,.019,0,0,-.25)}}Mt(n,i.shadow,[.46,-.142,-.234],[-.53,.224,-.247],.055,.047,7),Mt(n,i.hem,[.42,-.127,-.273],[-.43,.19,-.286],.023,.014,5);for(let l of[.17,.68,.93])st(n,i.gold,Ht(.46,-.53,l),Ht(-.142,.224,l),-.246,.062,.061,.058)}function Ww(n,e,t){St(n,e.shadow,0,-.03,0,.118,.14,.195),st(n,e.hair,0,.204,-.031,.283,.321,.245),st(n,e.skin,0,.176,.038,.247,.273,.225);for(let s of[-1,1])st(n,e.shade,s*.232,.156,.005,.058,.082,.064,s*.21),st(n,e.gold,s*.245,.114,.037,.022,.032,.023);let i=[[-.233,.121],[-.143,.099],[0,.144],[.148,.102],[.233,.123],[.204,-.01],[.091,-.105],[-.086,-.104],[-.202,-.007]];st(n,e.shadow,0,.025,.089,.228,.146,.169),un(n,e.shadow,i,.168,.056,0,.021),un(n,e.armor,[[-.143,.089],[0,.134],[.142,.078],[.083,.019],[.059,-.051],[-.064,-.051],[-.112,.035]],.213,.049,0,.015);for(let s of[-1,1])Mt(n,e.hem,[s*.052,-.026,.268],[s*.137,.038,.229],.011,.011),st(n,e.shadow,s*.108,.225,.231,.099,.052,.026,s*.16),st(n,16772832,s*.107,.225,.253,.077,.029,.016,s*.17),st(n,e.iris,s*.105,.227,.268,.025,.029,.009),st(n,e.shadow,s*.103,.227,.277,.012,.019,.006),st(n,16774876,s*.104-.009,.238,.279,.008,.009,.005),Mt(n,e.hair,[s*.041,.267,.257],[s*.178,.299,.217],.021,.025);t!=="gale"&&(St(n,e.hem,0,.32,0,.266,.273,.083,.91,10,-.11),un(n,e.gold,[[-.103,.045],[.108,.033],[.105,-.036],[-.118,-.041]],.241,.014,-.015,.322),un(n,e.shadow,[[-.044,-.02],[0,.025],[.043,-.02],[0,-.012]],.256,.006,-.014,.322),t==="ember"?([[[-.179,.346,.095],[-.346,.496,.095],.122],[[-.151,.39,.169],[-.279,.521,.249],.111],[[-.069,.419,.181],[-.109,.565,.268],.104],[[.062,.432,.129],[.158,.594,.14],.108],[[.148,.413,.095],[.31,.519,.152],.137],[[.179,.36,.092],[.295,.28,.194],.12],[[-.177,.353,.131],[-.259,.21,.171],.11]].forEach(([r,o,a],l)=>Mt(n,l===3?e.strand:e.hair,r,o,a,.003,5,.67)),st(n,e.hair,0,.425,-.053,.244,.168,.215)):(st(n,e.hair,0,.407,-.047,.276,.162,.255),Mt(n,e.hair,[-.072,.41,.177],[-.276,.158,.172],.132,.008,6,.76),Mt(n,e.strand,[-.136,.398,.191],[-.265,.18,.181],.046,.006,5,.67),Mt(n,e.hair,[.135,.411,.154],[.266,.207,.145],.129,.008,6,.79),Mt(n,e.hair,[.205,.34,.012],[.265,.04,.049],.112,.011,6,.81),Mt(n,e.strand,[-.022,.492,.094],[.155,.385,.228],.045,.007,5,.67)))}function Xw(n,e){let t=$u(n,0,.362,-.027);t.rotation.x=-.095,t.rotation.z=-.075,t.pieces=[],St(t,5785395,0,0,0,.552,.562,.049,.94,20),St(t,11239754,0,.104,0,.27,.551,.184,.94,20),St(t,14529905,0,.224,0,.08,.272,.062,.94,20),Sr(t,15521175,0,.011,0,.54,.024,Math.PI/2);for(let i of[.121,.183,.258,.326,.398,.466,.512]){let s=i<=.27?Ht(.255,.196,(i-.08)/.19):Ht(.196,.012,(i-.27)/.281);Sr(t,i>.3?13344867:15585941,0,s,0,i,.012,Math.PI/2)}for(let i=0;i<20;i++){let s=i*Math.PI/10,r=Math.cos(s),o=Math.sin(s)*.94;Mt(t,i%2?14728579:9728577,[r*.074,.257,o*.074],[r*.272,.198,o*.272],.008,.009),Mt(t,i%2?14072445:9531458,[r*.271,.199,o*.271],[r*.543,.018,o*.543],.011,.01)}Sr(t,e.hem,0,.155,0,.333,.016,Math.PI/2);for(let i of[-1,1])Mt(t,e.gold,[i*.336,.064,.143],[i*.206,-.309,.159],.022,.02,7);return st(t,e.scarf,-.503,.011,.09,.056,.058,.048),t}function qw(n,e,t,i,s,r){let o=r*.5,a=i===3?[[-o,.015],[o,-.014],[o*.91,-s*.43],[o*.46,-s*.28],[-o*.12,-s],[-o*.73,-s*.54]]:[[-o,.009],[o,-.024],[o*.86,-s*1.08],[-o*.9,-s]];un(n,i%2?e.scarf:e.fold,a,-.017,.045),un(n,e.scarf,[[-o*.94,.002],[o,-.021],[o*.2,-s*.28],[-o*.67,-s*.85]],.027,.009),Mt(n,e.edge,[o*.74,-.038,.032],[o*(i===3?.37:.65),-s*.75,.032],.012,.007),t==="ember"&&un(n,e.edge,[[-o*.78,-s*.42],[-o*.44,-s*.59],[-o*.74,-s*.78]],.035,.005)}function Yw(n,e,t,i,s,r){St(n,i.cloth,0,-.17,0,.158,.12,.363,.92,8),st(n,i.armor,s*.007,-.064,.031,.171,.135,.174);for(let o=0;o<3;o++){let a=-.12-o*.074;Sn(n,o===0?i.hem:i.armor,s*.024,a,.105,.249-o*.027,.059,.116,-.07,s*.18,s*.15),Sn(n,i.gold,s*.057,a,.172,.018,.025,.008,0,0,s*.15)}r==="gale"&&(St(n,i.gold,0,-.237,.008,.133,.138,.041,.95,9),St(n,i.fold,0,-.267,.008,.131,.136,.025,.95,9)),St(e,i.shadow,0,-.121,0,.116,.084,.291,.95,8),Sn(e,i.armor,0,-.129,.083,.153,.21,.065,.05,0,0);for(let o=0;o<3;o++)Sn(e,o===1?i.hem:i.fold,0,-.072-o*.067,.122,.174-o*.017,.027,.014,0,0,s*.2);st(t,i.shadow,0,-.035,.023,.1,.105,.09),st(t,i.skin,0,-.091,.041,.092,.041,.065),st(t,i.skin,-s*.072,-.038,.072,.041,.057,.041)}function Ax(n,e,t,i,s){St(n,i.cloth,0,-.23,0,.173,.129,.47,.91,8),st(n,i.shadow,0,-.374,.01,.131,.154,.132);let r=[[-.162,.165],[.159,.124],[.153,-.151],[.09,-.217],[-.114,-.159]];un(n,i.armor,r,.109,.058,0,-.145,s*.16);for(let o=0;o<3;o++)Sn(n,o===2?i.hem:i.shadow,.009*s,-.103-o*.084,.179,.26-o*.017,.024,.012,0,0,s*.15),st(n,i.gold,s*.073,-.065-o*.093,.182,.015,.013,.009);St(e,i.shadow,0,-.184,0,.127,.086,.405,.94,8),st(e,i.armor,0,-.047,.084,.119,.103,.069),un(e,i.hem,[[-.074,.059],[.083,.055],[.059,-.162],[0,-.211],[-.057,-.15]],.076,.033,0,-.128);for(let o=0;o<3;o++)Sn(e,o%2?i.shadow:i.armor,0,-.16-o*.054,.099,.174,.024,.069,0,0,s*.16);st(t,i.shadow,0,-.037,.077,.108,.096,.187),Sn(t,i.armor,0,-.083,.071,.207,.055,.321),Sn(t,i.hem,0,-.011,.133,.178,.031,.089,-.16,0,s*.2),Mt(t,i.shadow,[0,-.016,.231],[0,-.074,.265],.014,.012)}function Zw(n,e){St(n,e.shadow,0,-.026,0,.044,.048,.348,.93,8);for(let s=0;s<5;s++)Sn(n,e.scarf,0,-.151+s*.062,.039,.071,.033,.015,0,0,s%2?.42:-.42);St(n,e.gold,0,-.199,0,.055,.049,.047,.89,7),St(n,e.gold,0,.162,0,.131,.119,.043,.69,8),St(n,14995626,0,.208,0,.065,.064,.063,.55,6),un(n,6847897,[[-.055,.208],[.052,.208],[.039,.791],[.002,1.28],[-.093,1.475],[-.11,1.276],[-.077,.801]],-.035,.07);let i=[[-.056,.242],[-.021,.242],[-.042,.805],[-.064,1.286],[-.093,1.474],[-.11,1.276],[-.077,.801]];un(n,15268863,i,.035,.007),un(n,11856114,i,-.042,.007),Mt(n,13822455,[.052,.23,.037],[.037,.785,.037],.016,.011,5)}function $w(n,e,t){St(n,e.cloth,0,.37,0,.334*e.width,.211*e.width,.57,.69,8),st(n,e.cloth,0,.49,.037,.32*e.width,.224,.192),St(n,e.scarf,0,.13,0,.259*e.width,.265*e.width,.137,.76,8);for(let i of[-1,1])if(t==="forge")Mt(n,e.shadow,[i*.269,.62,.174],[i*.099,.179,.213],.064,.051,6),Sn(n,e.hem,i*.158,.337,.224,.1,.091,.033,0,0,i*.33);else{let s=t==="prism"?.22:.17;un(n,e.armor,[[0,.45],[i*s,.66],[i*.287,.55],[i*.158,.21]],.184,.022),Mt(n,e.gold,[i*s,.66,.208],[i*.047,.36,.224],.018,.013)}t==="prism"?(Sr(n,e.gold,0,.325,.238,.062,.014),st(n,e.edge,0,.325,.238,.021,.028,.014)):t==="forge"?(Sn(n,e.scarf,.225,.08,.196,.146,.249,.052,.18,.2,-.21),Sn(n,e.gold,0,.12,.218,.186,.107,.027,0,0,.11)):un(n,e.hem,[[0,.524],[.088,.463],[0,.317],[-.088,.463]],.224,.015)}function Px(n,e,t){St(n,e.shade,0,-.035,0,.114,.135,.187),st(n,e.skin,0,.183,.029,t?.216:.258,t?.254:.288,.224),st(n,e.skin,0,.162,.248,.047,.063,.051);for(let i of[-1,1])st(n,e.skin,i*(t?.209:.252),.146,.016,.055,.074,.057,i*.2),st(n,e.shade,i*.103,.221,.23,.071,.029,.026,i*-.16),Mt(n,e.hair,[i*.045,.256,.251],[i*.157,.278,.212],.018,.013);st(n,e.shade,0,.076,.237,.064,.016,.021)}function Kw(n,e,t,i,s){Px(n,t,!0);let r=s(n);st(n,t.hair,0,.287,-.052,.25,.229,.227);let o=i(n,0,.308,-.355);Sr(o,t.gold,0,0,0,.523,.036),Sr(o,t.edge,0,0,0,.437,.018);for(let c=0;c<12;c++){let h=c*Math.PI/6,d=Math.sin(h),u=Math.cos(h),f=c%3===0?.624:.536;Mt(o,t.gold,[d*.428,u*.428,0],[d*f,u*f,0],.019,.012),c%3===0&&st(o,t.edge,d*f,u*f,0,.033,.033,.029)}let a=[],l=[];for(let c of[-1,1]){st(r,t.iris,c*.103,.223,.258,.051,.016,.009,c*-.17),st(n,t.gold,c*.235,.057,.068,.027,.075,.025,c*.16);for(let u=0;u<2;u++){let f=i(n,c*(.185+u*.049),.33-u*.08,-.075+u*.12),m=.72-u*.13;for(let x=0;x<8;x++){let p=.06-x*.003,g=-x*m/8;st(f,x%2?t.strand:t.hair,c*(.02*(x%2)+x*.014),g,-x*.009,p,.092,p,c*(x%2?.38:-.36))}st(f,t.gold,c*.096,-m*.82,-.065,.043,.034,.046),a.push({tail:f,side:c,braid:u})}let h=i(e,c*.145,.14,-.1),d=[[-.12,0],[.12,0],[c*.18,-.67],[-c*.049,-.78],[-c*.162,-.55]];un(h,t.armor,d,-.017,.032),Mt(h,t.gold,[c*.12,0,.018],[c*.18,-.67,.018],.017,.013),Mt(h,t.gold,[c*.18,-.67,.018],[-c*.049,-.78,.018],.013,.014),l.push({panel:h,side:c})}return(c,h,d,u,f)=>{o.rotation.set(-.72-.1*d,0,.18*c+f);for(let{tail:m,side:x,braid:p}of a)m.rotation.set(.28+h*.78+d*.5,x*.12,x*.07+.15*Math.sin(c*6.2+p));for(let{panel:m,side:x}of l)m.rotation.set(.33+h*.88+d*.62+u*.14,0,x*(.12+.07*Math.sin(c*6)))}}function Jw(n,e,t){Px(n,t,!1),st(n,t.hair,0,.051,.096,.217,.156,.162),st(n,t.hair,0,.1,.239,.126,.043,.043);for(let i of[-1,1])st(n,16770507,i*.104,.222,.254,.048,.012,.01,i*-.16),st(n,t.hair,i*.099,.222,.264,.013,.015,.008),Mt(e,t.skin,[i*.252,.578,0],[i*.389,.586,.012],.12,.129,8)}function Mr(n,e,t,i,s){let r=new yt;r.setAttribute("position",new tt([...t,...i,...s,...t,...s,...i],3)),r.computeVertexNormals(),fo(n,r,e,0,0,0),r.dispose()}function jw(n,e,t,i){st(n,t.cloth,0,.211,-.04,.288,.306,.256),Mt(n,t.cloth,[0,.374,-.154],[0,.585,-.252],.171,.006,5,.83),st(n,t.shadow,0,.202,.128,.246,.253,.161),un(n,15986660,[[-.21,.337],[0,.401],[.21,.337],[.188,.129],[0,.044],[-.188,.129]],.253,.042);let s=[0,.082,.568],r=[0,.253,.306];for(let a of[-1,1]){let l=[a*.134,.142,.293];Mr(n,a>0?15921641:14081239,r,l,s),Mr(n,12044740,l,[0,.061,.273],s),un(n,t.shadow,[[a*.044,.226],[a*.186,.276],[a*.165,.235],[a*.067,.205]],.298,.007),Mt(n,t.gold,[a*.079,.291,.305],[a*.17,.331,.305],.018,.013)}let o=[-1,1].map(a=>{let l=i(e,a*.177,.576,-.198);for(let c=0;c<4;c++){let h=[a*c*.104,-c*.07,-c*.008],d=[a*(.82-c*.05),-.387-c*.139,-.045],u=[a*(.5-c*.043),-.29-c*.112,.099],f=[a*(.135+c*.093),-.257-c*.071,-.046];Mr(l,t.armor,h,d,u),Mr(l,t.fold,h,u,f),Mr(l,t.shadow,f,u,d),Mt(l,t.hem,u,d,.012,.004)}return l});return(a,l,c,h,d,u)=>{o.forEach((f,m)=>{let x=m?1:-1,p=.1*Math.sin(a*7+m);f.rotation.set(.83+l*.32+c*.31+u*.29,x*(.12+h*.79-d*.45+p),x*(-.13-.2*u))})}}function Qw(n,e,t,i,s,r,o){if(r!=="forge"){St(n,i.cloth,0,-.172,0,.148,.1,.354,.91,8),St(e,i.armor,0,-.124,0,.108,.089,.285,.91,8),St(e,i.gold,0,-.236,0,.095,.098,.049,.89,8),st(n,i.armor,s*.02,-.04,.016,.147,.12,.132),st(t,r==="prism"?i.skin:i.shadow,0,-.034,.025,.091,.099,.078);return}st(n,i.skin,0,-.129,0,.173,.229,.148),st(n,i.shade,0,-.312,0,.115,.104,.117),St(e,i.shadow,0,-.12,0,.138,.176,.296,.9,8);for(let c=0;c<3;c++)St(e,c===1?i.hem:i.armor,0,-.05-c*.09,0,.139+c*.018,.153+c*.016,.071,.9,8);Sn(t,i.shadow,0,-.09,.07,.39,.253,.285),Sn(t,i.armor,0,-.058,.063,.365,.183,.31,.14,0,0);let a=o(t);for(let c=0;c<4;c++){let h=(c-1.5)*.096,d=-.195+.02*Math.abs(c-1.5);Sn(t,i.hem,h,d,.091,.084,.156,.285,.08,0,h*.43),Sn(t,i.armor,h,d-.054,.12,.076,.043,.219,.08,0,h*.43),Mt(a,i.edge,[h-.031,d+.035,.237],[h+.015,d-.025,.239],.012,.006)}st(t,i.armor,-s*.178,-.05,.163,.069,.101,.089,s*.49);let l=[[-.151,.002,.224],[-.06,-.034,.222],[.004,-.011,.219],[.08,-.046,.222],[.152,-.006,.221]];l.slice(1).forEach((c,h)=>Mt(a,i.edge,l[h],c,.012,.01))}function eT(n,e,t){St(n,e.shadow,0,.245,0,.043,.059,.876,.97,7),St(n,e.gold,0,.31,0,.032,.041,.588,.93,8);for(let i of[-.17,.09,.593])St(n,e.hem,0,i,0,.058,.055,.057,.9,7);Sr(n,e.gold,0,.73,0,.173,.024),Sr(n,e.gold,0,.73,0,.173,.013,0,Math.PI/2),st(t(n),e.iris,0,.729,0,.075,.075,.075)}function Cx(n,e){St(n,e.shadow,0,-.04,0,.039,.05,.245,.77,6),Sn(n,e.gold,0,.08,0,.145,.039,.069);let t=[-.101,.561,.007],i=[.064,.168,0],s=[-.076,.113,0],r=[.014,.302,.027];Mr(n,14876656,t,i,r),Mr(n,6142374,t,r,s),Mr(n,11790554,i,s,t)}function Rx(n,e,t,i){n.position.copy(e),E0.subVectors(t,e),n.scale.y=E0.length()/i,n.quaternion.setFromUnitVectors(Vw,E0.normalize())}function Ix(n,e,t){let i=wx[e]??wx.ember,s=Object.hasOwn(Ex,e)?Ex[e]:void 0,r=e==="forge",o=e==="flock",a=Number.isFinite(Number(t))?Number(t)*2.05:0,l=new Rn({vertexColors:!0,roughness:.77,metalness:.07}),c=e==="prism"||r?new _t({vertexColors:!0}):void 0,h=$u(n),d=$u(h),u=[];function f(H,te,K,N){let W=$u(H,te,K,N);return W.pieces=[],u.push(W),W}function m(H){let te=f(H);return te.lightMaterial=c,te}let x=f(d,0,.996,0);St(x,i.shadow,0,.018,0,.253*i.width,.272*i.width,.203,.76,8);let p=f(x,0,.001,0),g=f(p,0,.774,.03);s?$w(p,i,e):(Hw(p,i,e),Ww(g,i,e));let _=s?.(g,p,i,f,m),w,b;if(e==="gale"){let H=Xw(g,i);u.push(H),w=f(H,-.501,-.02,.091),Mt(w,i.gold,[0,0,0],[-.015,-.2,.012],.021,.016),b=f(w,-.015,-.198,.012),St(b,i.scarf,0,-.078,0,.027,.063,.159,.76,6),St(b,i.edge,0,-.018,0,.045,.042,.035,.79,7)}else if(!s){w=f(g,0,.456,-.185),st(w,i.hair,0,.045,-.084,.129,.127,.147),St(w,i.scarf,0,.056,-.131,.111,.117,.043,1.1,7,-.35),Mt(w,i.hair,[0,.083,-.165],[.015,-.033,-.351],.121,.071,7);let H=e==="tide"?.37:.25;b=f(w,.015,-.033,-.321),Mt(b,i.hair,[0,.024,.013],[.042,-.22,-H],.11,.008,7),Mt(b,i.strand,[.037,.006,.002],[.145,-.122,-H*.89],.063,.002,6),Mt(b,i.hair,[-.043,.016,.009],[-.112,-.165,-H*1.13],.069,.003,6)}let M=(s?[]:[-1,1]).map((H,te)=>{let K=p,N=0;return Array.from({length:4},(W,Y)=>{let le=f(K,Y===0?-.179+H*.045:0,Y===0?.664:-N,Y===0?-.171:0);return N=(e==="tide"?.391:.35)*(te===0?1:.78)*(1-Y*.061),qw(le,i,e,Y,N,(.288-Y*.035)*(te===0?1:.81)),K=le,le})}),v=[-1,1].map(H=>{let te=f(p),K=f(p),N=f(p);return s?Qw(te,K,N,i,H,e,m):Yw(te,K,N,i,H,e),{upper:te,lower:K,hand:N}}),T=r?void 0:f(v[1].hand,0,-.05,.035),y=o?f(v[0].hand,0,-.05,.035):void 0;o?(Cx(T,i),Cx(y,i)):e==="prism"?eT(T,i,m):T&&Zw(T,i);let A=[-1,1].map(H=>{let te=f(x,H*.151*i.width,-.035,0),K=f(te,0,-.458,0),N=f(K,0,-.41,0);if(r){let W={...i,armor:i.cloth,hem:6509128,gold:i.armor};Ax(te,K,N,W,H)}else Ax(te,K,N,i,H);return{thigh:te,calf:K,boot:N}});Gw(u,l);let R=new O,L=new O,F=new O,X=new O,k=new pn,G;function $(H,te){let K=Math.hypot(H.vx??0,H.vz??0),N=Hs(K/4.7,0,1),W=te*14.3+a,Y=Hs((H.dash??0)/.16,0,1),le=Hs((H.hit??0)/.18,0,1),Te=Hs((H.stun??0)/.25,0,1),q=Hs((H.attack??0)/.24,0,1),j=r&&q?0:Hs((H.cast??0)/.36,0,1),U=Hs((H.guard??0)/.32,0,1),V=q?ic(1-q):0,D=q?ic(Math.min(q*6,1)):0,ce=j?Math.min(j*5,1):0,he=U?Math.min(U*6,1):0,be=Math.max(D,ce,he),Se=N*(1-be*.72),ae=H.hp<=0;ae?G??=te:G=void 0;let oe=ae?ic(Hs((te-G)/.43,0,1)):0;h.position.set(H.x,0,H.z),h.rotation.y=H.angle,d.position.set(oe*.14,.15*oe,0),d.rotation.set(-.18*le+1.3*oe,0,-.23*oe),x.position.y=.991+.032*Math.sin(te*4.1)+.073*Math.abs(Math.sin(W))*Se-Y*.182-he*.1-Te*.12-oe*.17,x.rotation.y=Se*.13*Math.sin(W),p.rotation.set(.23*N+.46*Y+.13*he-le*.27+Te*.21,Se*-.14*Math.sin(W)+D*Ht(r?.46:.86,r?-.4:-.78,V)+ce*.18,Se*.12*Math.cos(W)-D*.11+le*.22+Te*.16*Math.sin(te*40)),g.rotation.set(-.15*N-.31*Y-.12*he+le*.17,-.17*p.rotation.y,.05*Math.sin(te*3.9)-p.rotation.z*.53),_?.(te,N,Y,he,ce,D),w?.rotation.set(-.11*N+.24*Y+.15*le+.17*Math.sin(te*11+1.1)*Math.max(.2,N),.18*Math.sin(te*9.8)*Math.max(.2,N),.12*Math.sin(te*8)),b?.rotation.set(.18*Y+.18*Math.sin(te*11-.8)*Math.max(.2,N),.16*Math.sin(te*9.8-1.4),.18*Math.sin(te*8-.75)),M.forEach((se,ue)=>se.forEach((ye,me)=>{let C=Math.sin(te*(N?13:8)-me*1.14+ue*1.65);ye.rotation.set(me===0?1.08+.53*N+C*.12+Y*.29:-.14+C*(.13+N*.18)+.12*Y,(ue?-.19:.14)+.21*C+D*(V-.5)*.5,(me===0?ue?.35:-.36:.03)+C*.17)})),A.forEach(({thigh:se,calf:ue,boot:ye},me)=>{let C=me===0?-1:1,B=Math.sin(W+me*Math.PI);se.rotation.set(-.17*C+B*.86*Se-Y*(C>0?-.73:.79)+.35*he-oe*.41,.03*C,C*(.12+.09*be)),ue.rotation.x=.135+Math.max(0,-B)*.82*Se+.39*he+.44*Y+oe*.25,ye.rotation.x=-.72*se.rotation.x-.57*ue.rotation.x});for(let se=0;se<v.length;se++){let{upper:ue,lower:ye,hand:me}=v[se],C=se?1:-1,B=Math.sin(W+se*Math.PI);if(L.set(C*.34*i.width,.604,.015),F.set(C*(.43+.04*Se+.1*Y),.286+Se*.079*Math.abs(B),-.023-B*.237*Se-.189*Y),R.set(C*(.415+.08*Se+.17*Y),.029+.18*Se*Math.abs(B)+se*.05,.17-B*.43*Se-.55*Y),r){if(R.lerp(Pt.set(C*.38,.35,.29-Y*.69),.82-Se*.3),q&&se){let J=ic(Hs((.22-H.attack)/.055,0,1));R.lerp(Pt.set(Ht(.48,.192,J),Ht(.43,.58,J),Ht(.08,.86,J)),D),F.lerp(Pt.set(Ht(.53,.31,J),Ht(.31,.56,J),Ht(-.03,.47,J)),D)}}else if(o&&q){let J=Math.sin(V*Math.PI);R.lerp(Pt.set(C*Ht(.61,.17,V),.37+.13*J,Ht(-.07,.65,V)),D),F.lerp(Pt.set(C*Ht(.47,.34,V),.4,.23*V),D)}else if(q&&se){let J=Ht(-.15,3.05,V);Pt.set(.08+.57*Math.cos(J),.47+.19*Math.sin(J),-.08+.65*Math.sin(J)),R.lerp(Pt,D),Pt.set(.28+.3*Math.cos(J),.43,.06+.25*Math.sin(J)),F.lerp(Pt,D)}if(U&&(Pt.set(C*(r?.211:.255),r?.646:se?.49:.41,r?.358:.348),R.lerp(Pt,he),Pt.set(C*.455,.34,.079),F.lerp(Pt,he)),j){let J=ic(1-j);o?Pt.set(C*Ht(.19,.78,J),.57,.47):r?Pt.set(C*.28,se?.61:.45,se?Ht(.38,.81,J):.25):e==="prism"?Pt.set(C*.28,se?.85:.57,se?.28:Ht(.4,.85,J)):Pt.set(C*(se?.27:Ht(.16,.28,J)),se?.42:Ht(.48,.64,J),se?.205:Ht(.21,.76,J)),R.lerp(Pt,ce),o?Pt.set(C*Ht(.35,.58,J),.45,.21):r?Pt.set(C*.37,.42,se?Ht(.1,.39,J):.08):e==="prism"?Pt.set(C*.39,se?.63:.49,se?.1:.31):Pt.set(C*.42,.42,se?.112:.235),F.lerp(Pt,ce)}Te&&(Pt.set(C*.48,.57,.23),R.lerp(Pt,Te*.51)),Rx(ue,L,F,.342),Rx(ye,F,R,.264),me.position.copy(R),me.quaternion.copy(ye.quaternion)}if(X.set(.5+Y*.32,.26-N*.51-Y*.14,.88-Y*2.05),q){let se=Ht(-.38,3.3,V);Pt.set(Math.cos(se),Ht(.77,-.22,V),Math.sin(se)),X.lerp(Pt,D)}U&&X.lerp(Pt.set(-1.16,.7,.23),he),j&&X.lerp(Pt.set(.76,.77,-.22),ce),y&&(k.copy(v[0].hand.quaternion).invert(),Pt.set(-X.x,X.y,X.z).normalize().applyQuaternion(k),y.quaternion.setFromUnitVectors(C0,Pt)),T&&(k.copy(v[1].hand.quaternion).invert(),X.normalize().applyQuaternion(k),T.quaternion.setFromUnitVectors(C0,X),T.rotateY(-.35+.85*V)),l.color.setRGB(1,1-le*.29,1-le*.4),l.emissive.setRGB(le*.37,le*.063,le*.04)}return{root:h,update:$,dispose(){h.removeFromParent(),h.traverse(H=>{H.isMesh&&H.geometry.dispose()}),l.dispose(),c?.dispose()}}}var wx,C0,Vw,Tx,Hs,Ht,ic,Sa,E0,Pt,Ex,Lx=at(()=>{Yn();Ql();wx={ember:{cloth:2236465,armor:3942711,shadow:1512993,hem:11813943,scarf:15878705,fold:10232350,edge:16754266,gold:16300395,skin:15644820,shade:12023136,hair:2170154,strand:4864844,iris:16755289,width:1.02},tide:{cloth:2437975,armor:3426151,shadow:1515326,hem:6389170,scarf:2677708,fold:2591382,edge:11075568,gold:12840439,skin:16768464,shade:13802396,hair:14937087,strand:11255263,iris:4361182,width:.9},gale:{cloth:2698283,armor:4474171,shadow:1777188,hem:8812878,scarf:14854712,fold:9856038,edge:16767612,gold:14202989,skin:13013869,shade:8410680,hair:2565408,strand:4865836,iris:14134869,width:1.13},prism:{cloth:2497349,armor:3876953,shadow:1642790,hem:13212741,scarf:6109566,fold:3613777,edge:16437361,gold:16499299,skin:7882025,shade:4926503,hair:1317954,strand:2899314,iris:16766293,width:.89},forge:{cloth:3420213,armor:12080686,shadow:2301731,hem:16751447,scarf:11350059,fold:7808545,edge:16740388,gold:16494708,skin:11891270,shade:9129010,hair:2890785,iris:15773285,width:1.27},flock:{cloth:2323812,armor:4764310,shadow:1391677,hem:8840636,scarf:2391154,fold:3055492,edge:10154442,gold:15580252,width:.91}},C0=new O(0,1,0),Vw=new O(0,-1,0),Tx=new Fe,Hs=Fs.clamp,Ht=Fs.lerp,ic=n=>n*n*(3-2*n),Sa=new Map,E0=new O,Pt=new O;Ex={prism:Kw,forge:Jw,flock:jw}});function Nx(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function kx(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new qr(i);return s.colorSpace=In,s.anisotropy=4,s}function tT(n,e){let t=Nx(6217),i=new Fe(n.floor);return kx(1536,864,(s,r,o)=>{s.fillStyle=n.grout,s.fillRect(0,0,r,o);let a=34;for(let h=a,d=0;h<o-a-1;d++){let u=Math.min(o-a-h,43+t()*12);for(let f=a;f<r-a-1;){let m=Math.min(r-a-f,53+t()*(d%2?109:141)),x=i.clone().multiplyScalar(.79+t()*.43);s.fillStyle=x.getStyle();let p=2+t()*5;s.beginPath(),s.moveTo(f+p,h+1),s.lineTo(f+m-4,h+1.5),s.lineTo(f+m-1.5,h+p+1),s.lineTo(f+m-1.8,h+u-5),s.lineTo(f+m-5,h+u-2.3),s.lineTo(f+3,h+u-2),s.lineTo(f+1,h+u-p-1),s.lineTo(f+1.6,h+p),s.closePath(),s.fill(),s.fillStyle="rgba(218,226,207,.09)",s.fillRect(f+p,h+2,m-p-8,1.5),t()<.45&&m>24&&u>10&&(s.strokeStyle="rgba(6,18,24,.21)",s.lineWidth=1,s.beginPath(),s.moveTo(f+m-18,h+u-2),s.lineTo(f+m-21,h+u-9),s.lineTo(f+m-33,h+u-12),s.lineTo(f+m-38,h+u-19),s.stroke()),f+=m}h+=u}let l=s.createRadialGradient(r/2,o/2,70,r/2,o/2,755);l.addColorStop(0,e===1?"#84b2ba32":"#ced3ac26"),l.addColorStop(1,"#080d1963"),s.fillStyle=l,s.fillRect(0,0,r,o);for(let h=0;h<320;h++){let d=t()*r,u=t()*o,f=12+t()*95,m=s.createRadialGradient(d,u,0,d,u,f);m.addColorStop(0,h%4===0?"#aedbc52e":"#24223447"),m.addColorStop(1,"#00000000"),s.fillStyle=m,s.fillRect(d-f,u-f,f*2,f*2)}s.save(),s.translate(r/2,o/2),s.strokeStyle=n.crest,s.fillStyle=n.crest;let c=(h,d,u)=>{s.globalAlpha=d,s.lineWidth=u,s.beginPath(),s.arc(0,0,h,0,Math.PI*2),s.stroke()};c(265,.64,4),c(252,.44,2),c(220,.28,2),c(174,.39,2);for(let h=0;h<24;h++)s.rotate(Math.PI/12),s.globalAlpha=h%6===0?.75:.41,s.beginPath(),s.moveTo(0,-243),s.lineTo(h%6===0?9:4,-233),s.lineTo(0,-225),s.lineTo(h%6===0?-9:-4,-233),s.closePath(),s.fill();for(let h=0;h<6;h++)s.rotate(Math.PI/3),s.globalAlpha=.21,s.beginPath(),s.moveTo(0,-15),s.bezierCurveTo(-108,-49,-49,-119,0,-161),s.bezierCurveTo(49,-119,108,-49,0,-15),s.fill(),s.globalAlpha=.61,s.lineWidth=2.5,s.stroke(),s.beginPath(),s.moveTo(0,-140),s.bezierCurveTo(-18,-113,22,-74,0,-35),s.stroke(),s.beginPath(),s.moveTo(0,-54),s.quadraticCurveTo(30,-81,34,-104),s.moveTo(-1,-79),s.quadraticCurveTo(-30,-93,-29,-112),s.stroke();c(12,.7,3),s.restore(),s.lineWidth=4,s.strokeStyle=n.trim,s.strokeRect(15,15,r-30,o-30),s.globalAlpha=.58,s.lineWidth=1.5,s.strokeRect(25,25,r-50,o-50),s.strokeStyle=n.crest;for(let[h,d,u,f]of[[36,36,1,1],[r-36,36,-1,1],[36,o-36,1,-1],[r-36,o-36,-1,-1]])s.save(),s.translate(h,d),s.scale(u,f),s.lineWidth=4,s.beginPath(),s.moveTo(101,0),s.lineTo(0,0),s.lineTo(0,101),s.moveTo(73,12),s.lineTo(12,12),s.lineTo(12,73),s.moveTo(21,48),s.lineTo(21,21),s.lineTo(48,21),s.stroke(),s.restore();s.globalAlpha=1;for(let h=0;h<53e3;h++){let d=t()*r,u=t()*o;s.fillStyle=h%3===0?"rgba(215,230,222,.1)":"rgba(14,22,24,.13)",s.fillRect(d,u,1+t()*2.5,.7+t()*2)}for(let h=0;h<620;h++){let d=t()*r,u=t()<.5?t()**3*114:o-t()**3*114;s.save(),s.translate(d,u),s.rotate(t()*Math.PI),s.globalAlpha=.12+t()*.66,s.fillStyle=n.leaves[h%4],s.beginPath(),s.ellipse(0,0,1.3+t()*4,.9+t()*2,0,0,Math.PI*2),s.fill(),s.restore()}})}function R0(n){return kx(128,128,e=>{let t=e.createRadialGradient(64,64,3,64,64,62);t.addColorStop(0,n),t.addColorStop(.36,n),t.addColorStop(1,"#00000000"),e.fillStyle=t,e.fillRect(0,0,128,128)})}function wa(n){let e=[],t=(l,c,h,d,u,f=1,m=1,x=1,p=0,g=0,_=0)=>{if(l.index){let v=l;l=v.toNonIndexed(),v.dispose()}let w=l.attributes.position.count,b=new Float32Array(w*3),M=new Fe(c);for(let v=0;v<w;v++){let T=.92+Math.floor(v/3)%7*.018;b[v*3]=M.r*T,b[v*3+1]=M.g*T,b[v*3+2]=M.b*T}l.setAttribute("color",new Et(b,3)),l.deleteAttribute("uv"),l.scale(f,m,x).rotateX(p).rotateY(g).rotateZ(_).translate(h,d,u),e.push(l)};return{paint:t,box:(l,c,h,d,u,f,m,x=0)=>t(new Xn(1,1,1),m,l,c,h,d,u,f,0,0,x),disc:(l,c,h,d,u,f,m,x=8,p=0)=>t(new Dn(d,u,f,x),m,l,c,h,1,1,1,0,p),rock:(l,c,h,d,u,f,m,x,p=0)=>t(new yi(1,p),m,l,c,h,d,u,f,0,x,.14),rod:(l,c,h,d,u,f=7)=>{let m=new O().subVectors(c,l),x=new O().addVectors(l,c).multiplyScalar(.5),p=new Dn(h,d,m.length(),f);p.applyQuaternion(new pn().setFromUnitVectors(new O(0,1,0),m.normalize())),t(p,u,x.x,x.y,x.z)},finish:l=>{let c=vr(e);e.forEach(d=>d.dispose());let h=new ht(c,n);return l.add(h),h}}}function nT(n,e,t){let s=t.wood;for(let r of[-1,1]){let o=2.54*r;n.disc(o,-1.93,-8.4,.39,.61,.37,t.cliffTop),n.disc(o,-1.68,-8.4,.26,.34,.17,t.tiles),n.disc(o,-.48,-8.4,.19,.28,2.38,s,9),n.disc(o,-1.5,-8.4,.277,.283,.08,t.gold,9),n.disc(o,.58,-8.4,.204,.212,.105,t.gold,9),n.box(o,-.05,-8.4+.235,.067,1.92,.018,new Fe(s).multiplyScalar(1.22))}n.box(0,.17,-8.4,6.37,.18,.38,s),n.box(0,.255,-8.4,6.44,.07,.42,t.darkWood),n.box(0,.545,-8.4+.195,.63,.59,.12,t.darkWood),n.box(0,.58,-8.4+.26,.51,.45,.012,t.gold);for(let[r,o,a,l,c]of[[0,.56,.3,.042,0],[0,.67,.27,.037,0],[0,.505,.18,.04,0],[0,.61,.035,.24,0],[-.1,.49,.04,.18,-.64],[.1,.49,.04,.18,.64]])n.box(r,o,-8.4+.27,a,l,.014,t.darkWood,c);for(let r=-9;r<=9;r++){let o=r*.403,a=Math.pow(Math.abs(o/3.6),4)*.34,l=Math.sign(o)*Math.pow(Math.abs(o/3.6),3)*.28;n.box(o,.89+a,-8.4,.43,.23,.59,s,l),n.box(o,1.052+a,-8.4,.43,.2,.89,t.tiles,l),n.rod(new O(o,1.14+a,-8.4-.45),new O(o,1.16+a,-8.4+.45),.041,.039,t.darkWood,7),t.snow&&n.box(o,1.175+a,-8.4-.09,.425,.06,.6,t.snow,l)}for(let r of[-3.44,3.44])n.box(r,.26,-8.4,.065,.5,.065,t.darkWood),P0(n,e,t,r,-.22,-8.4+.02,.69)}function P0(n,e,t,i,s,r,o){let a=o*.31;n.disc(i,s-o*.36,r,a*1.13,a*.87,o*.16,t.darkWood,6,Math.PI/6),n.disc(i,s+o*.35,r,a*.47,a*1.4,o*.26,t.tiles,6,Math.PI/6),n.disc(i,s+o*.51,r,a*.16,a*.51,o*.15,t.gold,6,Math.PI/6),e.disc(i,s,r,a,a*.98,o*.55,t.paper,6,Math.PI/6);for(let l=0;l<6;l++){let c=(l/3+.16666666666666666)*Math.PI;n.box(i+Math.sin(c)*a,s,r+Math.cos(c)*a,.033,o*.59,.033,t.darkWood)}}function Ux(n,e,t,i,s,r,o,a){let l=(d,u,f)=>new O(i+d*o,s+u*o,r+f*o),c=l(.23*a,1.3,.06),h=l(.08*a,2.2,0);n.rod(l(0,0,0),c,.115*o,.26*o,e.bark),n.rod(c,h,.069*o,.119*o,e.bark);for(let d=0;d<8;d++){let u=d*2.389+t()*.6,f=.46+t()*1.11,m=l(Math.cos(u)*f+a*.28,2.2+t()*.96,Math.sin(u)*f*.83);n.rod(d%2===0?h:c,m,.025*o,.066*o,e.bark,5);for(let x=0;x<6;x++){let p=(t()-.5)*.98*o,g=(t()-.5)*1.15*o;n.rock(m.x+p,m.y+(t()-.3)*.55*o,m.z+g,(.43+t()*.31)*o,(.22+t()*.31)*o,(.43+t()*.32)*o,e.leaves[(d+x)%4],u+x,x%3===0?1:0)}}for(let d=0;d<4;d++){let u=d*Math.PI/2+.4;n.rod(l(0,.24,0),l(Math.cos(u)*.52,-.02,Math.sin(u)*.49),.024*o,.12*o,e.bark,5)}}function iT(n,e,t,i){let{box:s,rock:r,disc:o,rod:a}=n;s(0,-.56,0,sc+.32,1.09,rc+.32,t.cliffTop),s(0,-1.16,0,sc+.07,.25,rc+.07,t.shadow),s(0,-.19,0,sc+.46,.26,rc+.46,t.tiles),s(0,-.095,0,sc+.53,.14,rc+.53,t.cliffTop);for(let l of[-1,1]){for(let c=0;c<18;c++){let h=c*1.55-13.2,d=.6+i()*1.7;r(h,-1.8-d*.67,l*(7.08+i()*.63),1.04+i(),d,.68+i()*.47,c%3===0?t.cliffTop:t.cliff,i()*Math.PI)}for(let c=0;c<9;c++){let h=c*1.85-7.19;r(l*(13.25+i()),-1.7-i()*2,h,.8+i()*1.64,1.4+i()*1.9,1.15+i(),c%3===0?t.cliffTop:t.cliff,i()*Math.PI)}}for(let l of[-1,1]){let c=l*7.79;for(let h=0;h<12;h++){let d=4.45+.71*h;s(l*d,-.146-h*.019,c,.72,.355,.69,t.cliffTop),s(l*d,-.281-h*.02,c,.73,.075,.72,t.tiles)}}for(let l of[-1,1]){let c=l*(l>0?8.05:7.86),h=l>0?-.29:-.82;for(let d of[-1,1])for(let u=0;u<6;u++){let f=d*(4.49+u*1.51);o(f,h,c,.2,.26,.23,t.tiles,4,Math.PI/4),s(f,h+.47,c,.185,1.01,.188,t.wood),s(f,h+.99,c,.235,.092,.225,t.gold),o(f,h+1.085,c,.034,.113,.13,t.darkWood,6),u>0&&(s(f-d*.75,h+.52,c,1.49,.13,.115,t.wood),s(f-d*.75,h+.81,c,1.5,.135,.159,t.wood),s(f-d*.75,h+.89,c,1.49,.044,.19,t.darkWood),s(f-d*.75,h+.66,c,.1,.39,.092,t.darkWood)),(u===0||u===4)&&P0(n,e,t,f,h+1.25,c,.59)}}for(let l=0;l<12;l++){let c=l<6?-1:1,h=l%6,d=c*(7.47+h*.39),u=-.24-h*.21-(c<0?h*.09:0);s(0,u,d,6.33-h*.13,.36,.54,t.cliffTop),s(0,u+.17,d+.06,6.35-h*.13,.069,.49,t.tiles),s(0,u+.212,d+.11,6.24-h*.13,.024,.07,t.trim)}for(let l of[-1,1]){s(l*3.63,-1.39,-8.42,1.26,.31,2.46,t.cliffTop);for(let h of[5.9*l,10.45*l])o(h,-1.48+.11,-8.53,.28,.34,.22,t.cliffTop,6),s(h,-1.48+.84,-8.53,.091,1.51,.091,t.darkWood),s(h,-1.48+1.58,-8.53,.63,.07,.079,t.gold),s(h,-1.48+1.13,-8.53+.035,.49,.827,.035,t.wood),s(h,-1.48+1.14,-8.53+.06,.08,.67,.011,t.gold),s(h,-1.48+.76,-8.53+.062,.49,.053,.012,t.gold),n.paint(new Un(1),t.paper,h,-1.48+1.31,-8.53+.075,.12,.12,.035);for(let h=0;h<4;h++){let d=l*(10.3+h*1.35);r(d,-2.08-i()*.9,-8-i()*2.25,1.04+i(),.7+i()*.8,1+i(),t.cliffTop,i()),t.snow&&r(d,-1.29-i()*.45,-8.7,.85,.18,.7,t.snow,i())}for(let h=0;h<2;h++){let d=l*(13.58+h*.34),u=h===0?-3.9:5.8;r(d,-1.64,u,1.32,1.17,1.44,t.cliffTop,i(),1),Ux(n,t,i,d,-1.22,u,h===0?.87:.64,l)}Ux(n,t,i,l*8.27,-1.9,-9.4,.67,l);let c=new O(l*3.54,-.27,-8.97);for(let h=1;h<10;h++){let d=new O(l*(3.54+h*.87),-.27-Math.sin(h*.35)*.28,-8.97);a(c,d,.023,.023,t.gold,5),h%2===1&&s(d.x,d.y-.14,d.z,.066,.23,.026,t.paper,.23*l),c.copy(d)}}nT(n,e,t)}function sT(n,e,t,i,s){let r=R0(e.clouds+"92");i.push(r);let o=new _t({map:r,transparent:!0,opacity:.36,depthWrite:!1});s.push(o);let a=[[-11,16,17,5],[-2,17,18,5.5],[9,16.8,18,6],[-13,-11.5,15,7],[0,-13,25,7],[14,-12,15,7],[-17,2,13,16],[17,2.8,14,18]],l=new xi(new en(1,1),o,a.length),c=new kt;for(let[h,[d,u,f,m]]of a.entries())c.position.set(d,-5-t()*.5,u),c.rotation.set(-Math.PI/2,0,0),c.scale.set(f,m,1),c.updateMatrix(),l.setMatrixAt(h,c.matrix);n.add(l)}function rT(n,e,t,i,s){let r=R0(e.paper+"94");i.push(r);let o=new _t({map:r,blending:ti,depthWrite:!1,transparent:!0,opacity:t===1?.74:.36,toneMapped:!1});s.push(o);let a=new xi(new en(1,1),o,10),l=new kt;l.rotation.x=-Math.PI*.31;let c=0;for(let h of[-1,1]){for(let d of[4.49,10.53])for(let[u,f]of[[.96,8.22],[.43,-7.7]])l.position.set(h*d,u,f),l.scale.set(1.33,1.33,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix);l.position.set(h*3.44,-.22,-8.21),l.scale.set(1.59,1.59,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix)}n.add(a)}function oT(n,e,t){let i=new ct,s=new ct,r=new ct,o=new ct;i.add(s,r),s.add(o);let a=wa(e),l=wa(e),c=wa(e),h=wa(t),d=n.cliffTop,u=new Fe(n.cliffTop).lerp(new Fe("#899797"),.36),f=u.clone().multiplyScalar(1.35);a.disc(0,.075,0,.79,.97,.15,d,8,Math.PI/8),a.disc(0,.18,0,.61,.775,.12,f,8,Math.PI/8),a.disc(0,.29,0,.41,.55,.14,u,8,Math.PI/8),a.disc(0,.65,0,.26,.34,.62,u,4,Math.PI/4),a.disc(0,.996,0,.49,.3,.145,d,6,Math.PI/6),a.disc(0,1.08,0,.56,.51,.083,f,6,Math.PI/6),P0(a,h,n,0,1.41,0,.79);let m=n.snow??f;a.disc(0,1.77,0,.31,.64,.155,m,6,Math.PI/6),a.disc(0,1.94,0,.155,.31,.179,d,6,Math.PI/6),a.rock(0,2.09,0,.112,.13,.112,f,.8);for(let x=0;x<4;x++){let p=x*Math.PI/2;a.paint(new Un(.085),d,Math.sin(p)*.221,.69,Math.cos(p)*.221,1,1.63,1);let g=[[-.19,.92],[-.06,.81],[-.1,.67],[.046,.52],[.027,.37]];for(let _=1;_<g.length;_++){let w=([b,M])=>new O(b*Math.cos(p)+.257*Math.sin(p),M,.257*Math.cos(p)-b*Math.sin(p));c.rod(w(g[_-1]),w(g[_]),.024,.027,n.shadow,5)}}l.disc(0,.061,0,.86,.95,.12,d,7,.22);for(let x=0;x<7;x++){let p=x*2.399,g=.11+x*.088;l.rock(Math.cos(p)*g,.185-x*.016,Math.sin(p)*g,.265,.195-x*.013,.21,x%2?f:u,p)}return a.finish(s).castShadow=!0,h.finish(s),c.finish(o),l.finish(r),{display:i,standing:s,rubble:r,crack:o,hp:void 0,hit:-100}}function aT(n,e,t,i,s){let r=t===2?96:61,o=t===2?new Un(1):new Cl(new Vi([new Ee(-.13,0),new Ee(-.05,.046),new Ee(-.06,.1),new Ee(.005,.069),new Ee(.066,.112),new Ee(.061,.045),new Ee(.13,.008),new Ee(.049,-.043),new Ee(.034,-.1),new Ee(-.022,-.053),new Ee(-.086,-.067)])),a=new _t({side:Tt,transparent:!0,opacity:t===0?.75:.6});s.push(a);let l=new xi(o,a,r);l.instanceMatrix.setUsage(Xi),l.frustumCulled=!1,n.add(l);let c=Array.from({length:r},(d,u)=>(l.setColorAt(u,new Fe(e.leaves[u%4])),{x:i()*33,y:i()*4.9,z:i()*20,spin:i()*6.28,speed:.18+i()*.52,size:.29+i()*.71})),h=new kt;return d=>{for(let[u,f]of c.entries()){let m=f.spin+d*f.speed,x=d*(t===2?.4:.58)+Math.sin(m)*.54;h.position.set(-16.5+(f.x+x+33)%33,.06+((f.y-d*f.speed)%4.9+4.9)%4.9,-9.2+f.z+Math.sin(m*.9)*.8),h.rotation.set(m*1.65,m,m*.42),h.scale.setScalar(f.size*(t===2?.035:.88)),h.updateMatrix(),l.setMatrixAt(u,h.matrix)}l.instanceMatrix.needsUpdate=!0}}function Fx(n,e,t=0){let i=Dx[t]??Dx[0],s=Nx(8372),r=new ct;r.name="Mountain shrine",n.add(r);let o=[],a=[],l=tT(i,t);o.push(l);let c=new Rn({map:l,roughness:.94,metalness:.015}),h=new Rn({roughness:.91,vertexColors:!0,flatShading:!0}),d=new _t({vertexColors:!0,toneMapped:!1}),u=new _t({color:i.ravine});a.push(c,h,d,u);let f=new ht(new en(sc,rc),c);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,r.add(f);let m=new ht(new en(100,100),u);m.rotation.x=-Math.PI/2,m.position.y=-7,r.add(m),sT(r,i,s,o,a);let x=wa(h),p=wa(d);iT(x,p,i,s),x.finish(r).receiveShadow=!0,p.finish(r),rT(r,i,t,o,a);let g=R0("#141a238a"),_=new _t({map:g,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});o.push(g),a.push(_);let w=new en(1,1),b=[],M=aT(r,i,t,s,a);function v(T,y){for(M(T);b.length<y.length;){let A=oT(i,h,d),R=new ht(w,_);R.rotation.x=-Math.PI/2,R.position.y=.012,A.display.add(R),A.shade=R,r.add(A.display),b.push(A)}for(let[A,R]of b.entries()){let L=y[A];if(R.display.visible=!!L,!L){R.hp=void 0;continue}let{x:F,z:X,r:k,hp:G,maxHp:$}=L,H=G/($||1);R.hp!==void 0&&G<R.hp&&(R.hit=T),(G>R.hp||T<R.hit)&&(R.hit=-100),R.hp=G,R.display.position.set(F,0,X),R.display.scale.setScalar(k),R.shade.scale.set(2.73,2.3,1),R.shade.position.x=.14,R.shade.position.z=.12,R.standing.visible=G>0,R.rubble.visible=G<=0,R.crack.visible=H<.67;let te=Math.max(0,1-(T-R.hit)*5);R.standing.rotation.z=Math.sin((T-R.hit)*55)*te*.1}}return v(0,e),{update:v,dispose(){let T=new Set([w]);r.traverse(y=>{y.geometry&&T.add(y.geometry),y.isInstancedMesh&&y.dispose()});for(let y of T)y.dispose();for(let y of a)y.dispose();for(let y of o)y.dispose();n.remove(r)}}}var sc,rc,Dx,Ox=at(()=>{Yn();Ql();sc=25.8,rc=14.4,Dx=[{floor:"#345454",grout:"#283d40",crest:"#d3ad74",trim:"#9a7050",cliff:"#2d3939",cliffTop:"#464944",shadow:"#1c292d",ravine:"#13272b",clouds:"#8b7769",wood:"#a53d2d",darkWood:"#472929",bark:"#513334",tiles:"#233c3c",leaves:["#ca492b","#e4843f","#96342c","#ad4b30"],gold:"#d99350",paper:"#ffc873",snow:null},{floor:"#273f55",grout:"#1d3143",crest:"#74a5a6",trim:"#638591",cliff:"#222e47",cliffTop:"#394960",shadow:"#192539",ravine:"#0a152b",clouds:"#597997",wood:"#315a70",darkWood:"#252e4d",bark:"#26394d",tiles:"#1e2b4a",leaves:["#5e8092","#426d91","#355674","#746eaa"],gold:"#c79d72",paper:"#ffd293",snow:null},{floor:"#3d5869",grout:"#2c4555",crest:"#b8cbd4",trim:"#8fa5a9",cliff:"#374b61",cliffTop:"#6d8796",shadow:"#263943",ravine:"#233a51",clouds:"#8dabb9",wood:"#865053",darkWood:"#503f4f",bark:"#4f4853",tiles:"#466374",leaves:["#a6c8d8","#e4e9e7","#839fb5","#c3d2dd"],gold:"#bba397",paper:"#ffe0a2",snow:"#c8dce3"}]});function Vx(n,e){let t=e.flatMap(s=>s.flatMap(r=>n[r])),i=new yt;return i.setAttribute("position",new tt(t,3)),i}function dT(n,e){let t=[n.getAttribute("position"),e.getAttribute("position")],i=new kt;i.position.set(.25,.04,-.06),i.rotation.y=.18,i.scale.set(.29,.025,.026),i.updateMatrix();let s=new O,r=[],o=[];for(let[a,l]of[8316348,2132593].entries()){let c=new Fe(l),h=t[a];for(let d=0;d<h.count;d++)s.fromBufferAttribute(h,d),a===1&&s.applyMatrix4(i.matrix),r.push(s.x,s.y,s.z),o.push(c.r,c.g,c.b)}n.setAttribute("position",new tt(r,3)),n.setAttribute("color",new tt(o,3))}function Gx(n){let e=new ct;e.name="Echo spell effects",n.add(e);let t=new Map,i=new Map,s=[],r={plane:new en(1,1),box:new Xn(1,1,1),gem:new Un(1,0),chip:new Rl(1,0),hoop:new Pi(1,.033,6,64).rotateX(Math.PI/2),hex:new Pi(1,.045,5,6).rotateX(Math.PI/2),ring:new os(.95,1,80).rotateX(-Math.PI/2),beam:new Dn(1,1,1,8,1).rotateX(Math.PI/2),bird:Vx([[0,.09,.6],[0,.14,.15],[0,.17,-.43],[-.15,0,.01],[.15,0,.01],[0,-.07,-.13],[0,.28,.34]],[[0,1,6],[0,6,3],[0,4,6],[3,6,1],[4,1,6],[1,3,2],[1,2,4],[2,3,5],[2,5,4],[0,5,3],[0,4,5]]),wing:Vx([[0,.04,.18],[0,0,-.3],[.37,.08,-.06],[.66,-.035,-.22],[.31,-.09,-.32],[.23,.025,.06]],[[0,5,2],[0,2,1],[1,2,4],[5,3,2],[2,3,4]])};dT(r.wing,r.gem);let o=new Map,a=new kt,l,c=!0,h=!0,d=!0,u=(N=e)=>{let W=new ct;return N.add(W),W};function f(N,W=1,Y=!1){return new _t({color:N,opacity:W,transparent:W<1||Y,side:Tt,depthWrite:W===1&&!Y,blending:Y?ti:hs,toneMapped:!1,forceSinglePass:Y})}function m(N,W,Y,le=0,Te=0,q=0){let j=new ht(W,Y);return j.position.set(le,Te,q),N.add(j),j}function x(N,W,Y,le){let Te=new xi(W,Y,le);return Te.instanceMatrix.setUsage(Xi),Te.frustumCulled=!1,N.add(Te),Te}function p(N){return Array.from({length:N},()=>new kt)}function g(N,W){let Y=0;for(let le of W)le.visible&&(le.updateMatrix(),N.setMatrixAt(Y++,le.matrix));N.count=Y,N.visible=Y>0,Y>0&&(N.instanceMatrix.needsUpdate=!0)}function _(N,W,Y){let[le,Te,q]=Ku[W],j=m(N,r.plane,new Ft({vertexShader:uT,fragmentShader:fT,transparent:!0,depthWrite:!1,side:Tt,toneMapped:!1,uniforms:{mode:{value:Y},clock:{value:0},remaining:{value:1},alpha:{value:1},low:{value:new Fe(le)},high:{value:new Fe(Te)},white:{value:new Fe(q)}}}),0,.045);return j.rotation.x=-Math.PI/2,j}function w(N,W=!1){let Y=u(N),le=f(15400946),Te=f(16777215);Te.vertexColors=!0,m(Y,r.bird,le);let q=[-1,1].map(U=>{let V=u(Y);return V.scale.x=U,V.position.x=U*.05,m(V,r.wing,Te),V}),j;if(W){let U=_(Y,"nest",4);j=U.material;let V=m(Y,r.plane,j);U.position.set(-.17,-.055,-.88),V.position.set(.17,-.055,-.88),U.rotation.set(-Math.PI/2,0,-.15),V.rotation.set(-Math.PI/2,0,.15),U.scale.set(.42,1.52,1),V.scale.copy(U.scale)}return{group:Y,wings:q,tailMaterial:j}}function b(N,W){N.group.rotation.z=.1*Math.sin(W*8),N.wings.forEach((Y,le)=>{Y.rotation.z=(le?1:-1)*(.24+.61*Math.sin(W*20))}),N.tailMaterial&&(N.tailMaterial.visible=d,N.tailMaterial.uniforms.clock.value=W)}function M(N){let W=u(),Y=_(W,N,zx[N]),[,le,Te]=Ku[N],q=u(W),j=[],U=[],V={lens:8,nest:6,hammer:11,rail:6}[N],D=p(V),ce=N==="hammer"?f(le,.82,!0):N==="lens"?f(le,.88,!0):f(Te,.9,!0),he=x(q,N==="hammer"?r.chip:r.gem,ce,V);if(N==="lens"){j.push(m(q,r.hoop,f(le,.91,!0)),m(q,r.hoop,f(Te,.72,!0)),m(q,r.hex,f(11830527,.8,!0)));let be=m(q,r.gem,f(Te,.9,!0));be.scale.set(.25,.53,.25),j.push(be)}else if(N==="nest"){j.push(m(q,r.hex,f(le,.77,!0)));for(let be=0;be<3;be++)U.push(w(q))}else N==="rail"&&j.push(m(q,r.hex,f(le,.86,!0)));return{node:W,surface:Y,details:q,hoops:j,shards:D,shardBatch:he,cranes:U}}function v(N,W,Y){let{kind:le,x:Te,z:q,angle:j=0,r:U=1,length:V=12}=N,D=lT(N.life/Math.max(.01,N.maxLife||1)),ce=1-D,{node:he,surface:be,details:Se,hoops:ae,shards:oe,shardBatch:se,cranes:ue}=W;if(he.position.set(Te,0,q),he.rotation.y=j,be.material.uniforms.remaining.value=D,be.material.uniforms.clock.value=Y,be.scale.set(2*U,le==="rail"?V:2*U,1),be.position.z=le==="rail"?V*.5:0,le==="lens"){Se.position.y=1.63-.63*ce;let ye=Math.min(U*.67,2.1)*(1-ce*.34);ae[0].rotation.set(.63+Math.sin(Y*2)*.23,Y*1.3,.38),ae[1].rotation.set(-.58,-Y*1.8,-.48),ae[2].rotation.set(.12,Y*.96,.07),ae[0].scale.setScalar(ye),ae[1].scale.setScalar(ye*.84),ae[2].scale.setScalar(ye*1.14),ae[3].rotation.set(.22,Y*3,.19),oe.forEach((me,C)=>{let B=C*oc/oe.length-Y*(1.4+ce);me.position.set(Math.sin(B)*ye,.22*Math.sin(B*3),Math.cos(B)*ye),me.scale.set(.1,.19+ce*.09,.1),me.rotation.y=B})}else if(le==="hammer")oe.forEach((ye,me)=>{let C=me*oc/oe.length,B=.55+.45*Math.sin(Y*17+me*2),J=U*(.18+ce*(.52+.21*Math.sin(me*5)));ye.position.set(Math.sin(C)*J,.04+ce*.47*B,Math.cos(C)*J),ye.rotation.set(C,Y+me,B*.73),ye.scale.setScalar(.1+ce*.16*B)});else if(le==="nest"){Se.position.y=1.09+.09*Math.sin(Y*5);let ye=Math.min(1,U*.72);ae[0].scale.setScalar(ye),ae[0].rotation.y=-Y*.74,ue.forEach((me,C)=>{let B=Y*(1.15+ce*.8)+C*oc/ue.length;me.group.position.set(Math.sin(B)*ye,.12+.17*Math.sin(B*2),Math.cos(B)*ye),me.group.rotation.y=B+Math.PI/2,me.group.scale.setScalar(.49+ce*.13),b(me,Y+C*.26)}),oe.forEach((me,C)=>{let B=C*oc/oe.length;me.visible=(C+1)/oe.length>ce,me.visible&&(me.position.set(Math.sin(B)*ye*1.2,-.11,Math.cos(B)*ye*1.2),me.scale.setScalar(.12))})}else Se.position.y=.66,ae[0].scale.setScalar(Math.min(U,1.12)*(.95-ce*.47)),ae[0].rotation.set(Math.PI/2,0,Y*1.8),oe.forEach((ye,me)=>{let C=Y*3+me*oc/oe.length,B=Math.min(U,1.12)*(.93-ce*.53);ye.position.set(Math.sin(C)*B,Math.cos(C)*B,.03),ye.scale.set(.1,.1,.22+ce*.28),ye.rotation.z=-C});g(se,oe)}function T(N){N.removeFromParent();let W=new Set;N.traverse(Y=>{Y.material&&W.add(Y.material),Y.isInstancedMesh&&Y.dispose()});for(let Y of W)Y.dispose()}function y(N,W){let Y=o.get(N)?.pop();return Y?(e.add(Y.node??Y.group),Y):W()}function A(N,W,Y){let le=o.get(N);le||(le=[],o.set(N,le));let Te=W.node??W.group;le.length===Y?T(Te):(Te.removeFromParent(),le.push(W))}function R(N,W){for(let[Y,le]of N)W.has(Y)||(A(le.poolKey,le,le.poolKey==="crane"?8:2),N.delete(Y));W.clear()}function L(N){let[W,Y,le]=Ku[N],Te=u(),q=[],j=p(N==="rail"?8:N==="punch"?4:0),U=[],V=N==="rail"||N==="punch",D=f(Y,.72,!0),ce=f(W,.38,!0),he=f(le,.96,!0),be=m(Te,N==="lens"?r.hex:r.ring,D,0,.073),Se=m(Te,r.ring,ce,0,.062);if(V){let se=N==="rail"?r.beam:r.gem;for(let ue of[ce,D,he])q.push(m(Te,se,ue));if(N==="punch")j.forEach((ue,ye)=>ue.rotation.set(.23,.16,ye*.05-.08)),U.push({mesh:x(Te,r.box,D,4),transforms:j});else for(let[ue,ye]of[he,D].entries())U.push({mesh:x(Te,r.hex,ye,4),transforms:j.filter((me,C)=>C%2===ue)})}else for(let se of[ce,D,he])q.push(m(Te,N==="hammer"?r.chip:r.gem,se));let ae=x(Te,r.chip,f(16777215,.92,!0),N==="rail"?70:40),oe=Array.from({length:ae.count},(se,ue)=>{let ye=ue*2.399963;return ae.setColorAt(ue,hT[N][ue%3]),{x:Math.sin(ye),z:Math.cos(ye),speed:0,size:0,position:0,lift:0}});return{node:Te,type:N,line:V,layers:q,glints:j,glintBatches:U,ring:be,outer:Se,dust:ae,debris:oe,bloom:ce,glow:D,flash:he}}function F(N){A("impact:"+N.type,N,4)}function X(N){let W=N.type;if(!Object.hasOwn(Bx,W))return;s.length===cT&&F(s.shift());let Y=y("impact:"+W,()=>L(W));Y.start=void 0,Y.radius=N.r??(W==="punch"?.8:2.4),Y.length=N.length??(W==="rail"?12:3.25),Y.node.position.set(N.x,0,N.z),Y.node.rotation.y=N.angle??0;let le=(Te,q)=>Math.abs(Math.sin(Te*47.359+q*391.6+N.x*.4+N.z*1.3)*5973.108)%1;Y.debris.forEach((Te,q)=>{Te.size=.055+le(q,1)*.13,Te.speed=.76+le(q,2)*1.03,Te.position=Y.line?le(q,3)*Y.length:0,Te.lift=.38+le(q,4)*2.1}),s.push(Y)}function k(N,W){let{type:Y,radius:le,length:Te,line:q,ring:j,outer:U,glow:V,bloom:D,flash:ce,layers:he,glints:be,glintBatches:Se,dust:ae,debris:oe}=N,se=1-(1-W)**3,ue=(1-W)**1.46;V.opacity=.82*ue,D.opacity=.5*ue,ce.opacity=.99*ue**1.68,ae.material.opacity=.86*ue,j.scale.setScalar((q?Math.min(le,1.2):le)*(.27+se*1.18)),j.rotation.y=se*.6,U.scale.setScalar((q?Math.min(le,1.2):le)*(.42+se*1.39)),Y==="rail"?(he.forEach((me,C)=>{let B=le*[.99,.68,.26][C]*Math.max(.06,1-W*1.21);me.scale.set(B,B*[.96,.72,.64][C],Te),me.position.set(0,.77+C*.03,Te*.5),me.rotation.z=.42+se*.31*(C%2?-1:1)}),be.forEach((me,C)=>{me.position.set(0,.78,Te*((C+.32)/be.length)),me.rotation.set(Math.PI/2,0,C*.34+se),me.scale.setScalar(le*(.52+Math.sin(W*Math.PI)*.69))})):Y==="punch"?(he.forEach((me,C)=>{me.position.set(0,.9+C*.055,Te*(.4+se*.48)),me.scale.set(le*[.97,.69,.43][C]*(.46+ue*.55),.57-C*.14,Te*(.34-C*.053)),me.rotation.z=se*.47}),be.forEach((me,C)=>{me.position.set((C-1.5)*.2,1.04+.08*Math.sin(C),Te*(.54+se*.47)),me.scale.set(.19*ue,.25*ue,.39*ue)})):he.forEach((me,C)=>{let B=Y==="hammer"?2.15:Y==="lens"?1.78:.84;me.position.set(0,.21+(1-W)*(.47+C*.09),0),me.scale.set(le*(.44-C*.11)*ue,B*(.84-C*.18)*ue,le*(.47-C*.11)*ue),me.rotation.set(.12+se*.2,C*.73+se*1.2,-.14)});for(let{mesh:me,transforms:C}of Se)g(me,C);if(ae.visible=h,!h)return;ae.count=c?oe.length:Y==="rail"?36:24;let ye=Math.sin(W*Math.PI);for(let me=0;me<ae.count;me++){let C=oe[me],B=le*se*C.speed;a.position.set(C.x*B,Math.max(.07,.21+ye*C.lift+(q?.43:0)),q?C.position+C.z*se*.57:C.z*B),a.rotation.set(me+W*5,W*7-me,W*8),a.scale.set(C.size*ue,C.size*ue*1.5,C.size*ue),a.updateMatrix(),ae.setMatrixAt(me,a.matrix)}ae.instanceMatrix.clearUpdateRanges(),ae.instanceMatrix.addUpdateRange(0,ae.count*16),ae.instanceMatrix.needsUpdate=!0}let G=new Set,$=new Set;function H(N,W){if(Number.isFinite(W)||(W=l??0),l!==void 0&&W<l)for(let Y=s.length-1;Y>=0;Y--)s[Y].start!==void 0&&(F(s[Y]),s.splice(Y,1));l=W;for(let Y of N.zones??[]){if(!Object.hasOwn(zx,Y.kind)||Y.life<=0)continue;let le=Y.kind+":"+Y.id;if(G.add(le),!t.has(le)){let Te="zone:"+Y.kind,q=y(Te,()=>M(Y.kind));q.poolKey=Te,t.set(le,q)}v(Y,t.get(le),W)}R(t,G);for(let Y of N.shots??[]){if(Y.kind!=="crane")continue;if($.add(Y.id),!i.has(Y.id)){let q=y("crane",()=>w(e,!0));q.poolKey="crane",i.set(Y.id,q)}let le=i.get(Y.id),Te=W+(Number(Y.id)||0)*.37;le.group.position.set(Y.x,1.04+.13*Math.sin(Te*9),Y.z),le.group.rotation.y=Math.atan2(Y.vx,Y.vz),le.group.scale.setScalar(Math.max(.74,2*(Y.r??.4))),b(le,Te)}R(i,$);for(let Y=s.length-1;Y>=0;Y--){let le=s[Y];le.start??=W;let Te=(W-le.start)/Bx[le.type];Te>=1?(F(le),s.splice(Y,1)):k(le,Te)}}function te(){T(e),e.clear();for(let N of o.values())for(let W of N)T(W.node??W.group);o.clear(),t.clear(),i.clear(),s.length=0;for(let N of Object.values(r))N.dispose()}function K(N){c=N.tier==="high",h=N.particles,d=N.trails}return{update:H,burst:X,dispose:te,setQuality:K}}var oc,lT,Ku,Bx,zx,cT,hT,uT,fT,Hx=at(()=>{Yn();oc=Math.PI*2,lT=n=>Math.max(0,Math.min(1,n)),Ku={lens:[10050047,16762202,16777165],rail:[10050047,16762202,16777165],hammer:[14038033,16742443,16773282],punch:[14562577,16748082,16773808],echo:[14562577,16748082,16773808],nest:[2530414,9043921,15400946]},Bx={lens:.82,rail:.68,hammer:.92,punch:.53,echo:.61,nest:.56},zx={lens:0,hammer:1,nest:2,rail:3},cT=24,hT=Object.fromEntries(Object.entries(Ku).map(([n,e])=>[n,e.map(t=>new Fe(t))])),uT=`
  varying vec2 u;
  void main() {
    u = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,fT=`
  varying vec2 u;
  uniform float mode, clock, remaining, alpha;
  uniform vec3 low, high, white;
  float band(float p, float c, float w) {
    return 1. - smoothstep(w, w + .012, abs(p - c));
  }
  void main() {
    vec2 p = u * 2. - 1.;
    float d = length(p), a = atan(p.y, p.x);
    float charge = 1. - remaining;
    float hot = 0., shade = 0.;
    if (mode < 3.) {
      float edge = 1. - smoothstep(.96, 1., d);
      float sweep = step(fract((a + 1.5708) / 6.28318), remaining);
      hot = band(d, .967, .022) * (.40 + .5 * sweep);
      hot += band(d, .86, .025) * step(.10, cos(a * 24.)) * (.32 + .44 * sweep);
      shade = edge * (.13 + charge * .12);
      if (mode < .5) {
        float spiral = sin(d * 38. + a * 6. + clock * 9.);
        hot += edge * smoothstep(.91, 1., spiral) * (.27 + .20 * charge);
        hot += band(d, .75 - mod(clock * .34, .62), .014) * .26;
      } else if (mode < 1.5) {
        float ray = 0., cells = 0.;
        for(int i = 0; i < 11; i++) {
          float n = float(i);
          float heading = (n + .12 * sin(n * 83.9)) * .5712;
          vec2 axis = vec2(cos(heading), sin(heading));
          float span = dot(p, axis);
          float slit = dot(p, vec2(axis.y, -axis.x));
          float jag = .036 * sin(span * 23. + n) + .020 * sin(span * 61. + n * 4.);
          float origin = .055 + fract(n * .371) * .19;
          float end = origin + charge * (.72 + sin(n * 2.5) * .15);
          float inside = smoothstep(origin - .04, origin, span) * (1. - smoothstep(end, end + .08, span));
          ray = max(ray, inside * band(slit, jag, .014 + charge * .009));
          cells = max(cells, inside * band(slit, jag, .054));
        }
        hot += edge * ray * (1.1 + charge * .8);
        shade += edge * cells * .37;
      } else {
        hot += band(d, .65 + .07 * cos(a * 6. - clock * 2.3), .015) * .44;
      }
    } else if (mode < 4.) {
      float x = abs(p.x), narrow = .84 - charge * .68;
      float end = band(u.y, .046, .028) + band(u.y, .967, .026);
      hot = band(x, .96, .030) * .65 + band(x, narrow, .019) * (.39 + charge * .49);
      float arrows = band(fract(u.y * 8. - x * .62 + clock * 2.5), .5, .035);
      hot += arrows * (1. - smoothstep(.68, .92, x)) * (.20 + charge * .46) + end * .42;
      shade = .12 + .20 * (1. - smoothstep(narrow * .51, narrow, x));
    } else {
      float width = 1. - pow(u.y, 1.8) * .82;
      float fringe = 1. - smoothstep(width * .14, width, abs(p.x));
      shade = fringe * (.17 + .39 * (1. - u.y));
      hot = fringe * smoothstep(.49, .99, sin(p.x * 18. + u.y * 22. + clock * 39.)) * (1. - u.y) * .74;
    }
    float intensity = clamp(shade + hot * .94, 0., .99);
    vec3 tint = mix(low, high, clamp(.13 + hot, 0., 1.));
    tint = mix(tint, white, clamp((hot - .56) * .72, 0., .86));
    gl_FragColor = vec4(tint, intensity * alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`});function I0(n,e,t){let i=[],s=[],r=[];for(let a=0;a<=t;a++){let l=a/t,c=n(l),h=n(l+.001).sub(c),d=new O(-h.z,0,h.x).normalize().multiplyScalar(e(l)*.5);if(i.push(c.x-d.x,c.y-.035,c.z-d.z),i.push(c.x+d.x,c.y+.035,c.z+d.z),s.push(l,0,l,1),a<t){let u=a*2;r.push(u,u+2,u+1,u+1,u+2,u+3)}}let o=new yt;return o.setAttribute("position",new tt(i,3)),o.setAttribute("uv",new tt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function _T(){let n=[],e=[],t=[[.14,.02,.1],[.17,0,.31],[-.05,.012,.98],[-.21,-.025,.45],[-.1,-.07,.12],[-.018,.085,.42]],i=[[0,1,5,11588569],[1,2,5,16187391],[2,3,5,8036011],[3,4,5,5403007],[4,0,5,14609904],[4,3,2,2701640],[4,2,1,6060678],[4,1,0,7243665]],s=new Fe;for(let o=0;o<4;o++){let a=Math.cos(o*Ju/4),l=Math.sin(o*Ju/4);for(let[c,h,d,u]of i){s.setHex(u);for(let f of[c,h,d]){let[m,x,p]=t[f];n.push(m*a+p*l,x,-m*l+p*a),e.push(s.r,s.g,s.b)}}}let r=new yt;return r.setAttribute("position",new tt(n,3)),r.setAttribute("color",new tt(e,3)),r.computeVertexNormals(),r}function Xx(n){let e=new ct;e.name="Combat effects",n.add(e);let t=new Set,i=C=>(t.add(C),C),s=C=>i(new _t({toneMapped:!1,...C})),r=(C,B)=>i(new Ft({vertexShader:gT,fragmentShader:C,uniforms:B,depthWrite:!1,transparent:!0,side:Tt,toneMapped:!1})),o=(C,B)=>r(vT,{color:{value:new Fe(C)},core:{value:new Fe(B)},opacity:{value:1},time:{value:0}});function a(C,B,J,I=0){let ee=new ht(C,B);return ee.renderOrder=I,J.add(ee),ee}let l=i(new en(2,2).rotateX(-Math.PI/2)),c=i(new os(.89,1,64).rotateX(-Math.PI/2)),h=i(new vl(1,28).rotateX(-Math.PI/2)),d=i(new $r(1,28,16)),u=i(new yi(1,1)),f=i(_T()),m=i(new os(.075,.145,18).rotateX(-Math.PI/2)),x=i(new en(2,2)),p=i(new Un(1,0)),g=s({color:925739,transparent:!0,opacity:.3,depthWrite:!1}),_=s({vertexColors:!0,side:Tt}),w=s({color:1717312,side:Tt}),b=r(`
    varying vec2 vUv;
    uniform vec3 color;
    void main(){
      vec2 p = abs(vUv*2.0 - 1.0);
      float ray = max(0.,1.-p.x*1.14)*exp(-p.y*38.0);
      ray += max(0.,1.-p.y*1.14)*exp(-p.x*43.0);
      float center = max(0., 1.-length(p)*4.8);
      gl_FragColor = vec4(color, clamp(ray+center,0.,1.));
      #include <colorspace_fragment>
    }
  `,{color:{value:new Fe(15859711)}});b.blending=ti;let M=i(I0(C=>new O(Math.sin(C*Math.PI)*.44,Math.sin(C*Math.PI)*.25,-3+C*3.27),C=>.09+C*.52,30)),v=i(I0(C=>{let B=-1.26+C*2.52;return new O(Math.sin(B),.12+Math.sin(B)*.28,Math.cos(B))},C=>.07+.38*Math.sin(C*Math.PI),32)),T=i(I0(C=>{let B=-1.45+C*2.9,J=.82+C*.24;return new O(Math.sin(B)*J,.25+C*.73,Math.cos(B)*J)},C=>.1+.45*Math.sin(C*Math.PI),42)),y={};for(let[C,[B,J,I]]of Object.entries(ps))y[C]={trail:o(B,J),arc:o(J,I),core:s({color:I}),rim:s({color:J}),color:s({color:B}),shadow:s({color:B,transparent:!0,opacity:.21,depthWrite:!1,side:Tt})};let A=[],R=[],L=[],F=[],X=[],k=!0,G=!0,$=0,H=0,te=0,K=250,N=new xi(p,s({color:16777215}),K);N.frustumCulled=!1,N.instanceMatrix.setUsage(Xi),N.count=0,e.add(N);let W=new kt,Y=new Fe,le=new O(0,1,0),Te=new O;function q(C,B,J,I,ee,ve,E,S,z,Z=7){if(!k)return;let ie=H++%K,_e=X[ie]??(X[ie]={});Object.assign(_e,{x:C,y:B,z:J,vx:I,vy:ee,vz:ve,color:E,life:S,size:z,gravity:Z,started:$})}function j(C,B,J,I,[ee,ve,E],S=.9,z=null){if(k)for(let Z=0;Z<J;Z++){let ie=z==null?Math.random()*Ju:z+(Math.random()-.5)*2.2,_e=I*(.25+Math.random()*.85);q(C,S,B,Math.sin(ie)*_e,1.1+Math.random()*I*.55,Math.cos(ie)*_e,[ee,ve,E][Z%3],.18+Math.random()*.46,.026+Math.random()*.12)}}function U(){let C=new ct;e.add(C);let B=a(h,g,C,1),J=a(h,y.blue.shadow,C,1),I=new ct,ee=new ct,ve=new ct,E=new ct;C.add(I),I.add(ee),ee.add(ve,E);let S=a(M,y.blue.trail,I,6),z=a(M,y.blue.arc,I,7);z.position.set(-.12,-.11,.08),z.scale.set(.42,.5,.84),a(f,_,ve);let Z=a(m,w,ve);Z.position.y=.045;let ie=a(x,b,ve,12);ie.rotation.set(-.95,.18,-.27);let _e=a(u,y.ember.color,E),Me=a(u,y.ember.core,E),pe=a(v,y.ember.arc,E,8),xe=a(v,y.ember.trail,E,7);return{rig:C,shade:B,halo:J,air:I,model:ee,steel:ve,magic:E,wake:S,wakeFine:z,shine:ie,body:_e,heart:Me,lip:pe,flare:xe}}function V(){let C=r(xT,{time:{value:0},phase:{value:0},fade:{value:1},color:{value:new Fe}});return{surface:a(l,C,e,3),material:C,lastEmission:-1}}function D(){let C=r(yT,{time:{value:0},opacity:{value:1},color:{value:new Fe(10287103)}});C.side=ls;let B=a(d,C,e,9),J=a(c,s({color:10287103,transparent:!0,opacity:.78,depthWrite:!1,side:Tt}),e,4);return{surface:B,underlay:J,material:C}}function ce(){let C=new ct;e.add(C);let B=a(T,o(16777215,16777215),C,9),J=a(T,o(16777215,16777215),C,10),I=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Tt}),C,5),ee=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Tt}),C,4),ve=a(x,b,C,11);return{node:C,sweep:B,edge:J,rim:I,shimmer:ee,ray:ve,type:"",duration:0,started:-10}}function he(C){let{type:B,kind:J,x:I,z:ee,seat:ve}=C,E=C.angle??0,S=C.r??1,z=Object.hasOwn(ps,J)?J:ve===1?"coral":"blue",ie=ps[B==="parry"?"blue":z],_e=te++%36,Me=F[_e]??(F[_e]=ce()),pe=B==="hit"||B==="break"||B==="ko",xe=B==="slash"||B==="dash",Re=Math.max(xe?1.35:.68,S);Object.assign(Me,{type:B,started:$,duration:B==="ko"?.83:B==="blast"?.6:B==="steam"?.65:xe?.33:.41,radius:Re,angle:E}),Me.node.position.set(I,.038,ee),Me.node.rotation.y=E,Me.node.visible=!0,Me.sweep.visible=xe,Me.edge.visible=xe,Me.rim.visible=B!=="dash",Me.shimmer.visible=B!=="dash"&&B!=="slash",Me.ray.visible=pe||B==="parry"||B==="cast"||B==="blast",Me.sweep.material.uniforms.color.value.setHex(ie[0]),Me.sweep.material.uniforms.core.value.setHex(ie[1]),Me.edge.material.uniforms.color.value.setHex(ie[1]),Me.edge.material.uniforms.core.value.setHex(ie[2]),Me.rim.material.color.setHex(ie[1]),Me.shimmer.material.color.setHex(ie[0]),Me.sweep.rotation.y=B==="dash"?Math.PI:0,Me.edge.rotation.y=Me.sweep.rotation.y-.12,Me.edge.position.y=.14,Me.ray.position.y=pe?1.1:.62,Me.ray.rotation.set(-.79,-E,.27),B==="steam"?j(I,ee,28,4,[11394266,14151403,16056312],.28):j(I,ee,B==="ko"||B==="blast"?40:B==="parry"?23:xe?15:13,B==="ko"||B==="blast"?7:B==="break"?5.6:4.5,ie,xe?.6:.9,B==="slash"?E:null)}function be(C){let B=0;for(let J of C.slice(0,48)){let I=A[B]??(A[B]=U());B++;let ee=J.kind==="steel",ve=ee?J.seat===1?"coral":"blue":pT[J.kind]??"gale",E=y[ve],S=Math.atan2(J.vx,J.vz),z=$*(ee?18:8)+J.id,Z=1+(ee?.012:.11)*Math.sin(z),ie=ee?Math.max(.62,J.r*2.2):Math.max(.54,J.r);if(I.rig.visible=!0,I.rig.position.set(J.x,0,J.z),I.rig.rotation.y=S,I.shade.position.set(.14,.034,.055),I.shade.scale.set(ie*.95,1,ie*.66),I.halo.position.set(0,.032,0),I.halo.scale.set(ie*1.26,1,ie*.95),I.halo.material=E.shadow,I.air.position.y=Z,I.wake.visible=I.wakeFine.visible=G,I.wake.material=E.trail,I.wakeFine.material=E.arc,I.wake.scale.set(ee?.67:ie*1.2,1,ee?.87:1.13),I.wake.rotation.z=Math.sin(z)*.18,I.model.scale.setScalar(ie),I.model.rotation.set(0,0,0),I.steel.visible=ee,I.magic.visible=!ee,ee){I.steel.rotation.set(.13+.08*Math.sin(z),z,.19);let _e=Math.pow(Math.abs(Math.sin(z*.42)),11);I.shine.position.set(.023,.079,.76),I.shine.scale.set(.19+_e*.27,.13+_e*.19,1)}else{let _e=J.kind==="wave",Me=J.kind==="fire";if(I.body.visible=Me,I.heart.visible=!_e,I.body.material=E.color,I.body.scale.set(.79,.88,1.02),I.body.rotation.set(z*.59,-z*.38,z*.14),I.heart.material=E.core,I.heart.position.set(0,.04,Me?.38:0),I.heart.scale.setScalar(Me?.66:.48),I.heart.rotation.set(z,-z*.54,0),I.lip.material=E.arc,I.lip.scale.set(_e?1.46:.92,1,_e?.77:.89),I.lip.rotation.set(_e?-.3:z*.77,_e?.02:z,.15),I.flare.material=E.trail,I.flare.scale.set(_e?1.25:1.12,1,_e?.68:1),I.flare.position.set(.08,-.09,_e?-.41:-.27),I.flare.rotation.set(_e?-.42:-z*.89,_e?.12:-z,.27),Math.floor($*40+J.id)!==I.dustStep){I.dustStep=Math.floor($*40+J.id);let[pe,xe]=ps[ve];q(J.x+(Math.random()-.5)*ie,Z,J.z,-J.vx*.22,Me?1.47:.53,-J.vz*.22,Math.random()>.6?xe:pe,.32,ie*.17,Me?-1.5:1.2)}}}for(let J=B;J<A.length;J++)A[J].rig.visible=!1}function Se(C){let B=0;for(let J of C.slice(0,22)){let I=R[B]??(R[B]=V());B++;let ee=mT[J.kind],ve=["ember","tide","gale","coral"][ee]??"coral",E=Wx(J.life/(J.maxLife||1)),S=J.r||1;if(I.surface.position.set(J.x,.028,J.z),I.surface.scale.set(S,1,S),I.surface.visible=!0,I.material.uniforms.phase.value=ee??3,I.material.uniforms.time.value=$+J.id*.57,I.material.uniforms.fade.value=ee===3?E:Math.min(1,E*4.8),I.material.uniforms.color.value.setHex(ps[ve][1]),(ee===0||ee===2)&&$>I.lastEmission+.044){I.lastEmission=$;for(let z=0;z<3;z++){let Z=$*4+Math.random()*Ju,ie=S*(.36+Math.random()*.57),_e=ee===0?.49:2.25;q(J.x+Math.sin(Z)*ie,.06,J.z+Math.cos(Z)*ie,Math.cos(Z)*_e,.92+Math.random()*2,-Math.sin(Z)*_e,ps[ve][z],.42+Math.random()*.25,.045+Math.random()*.068,-1.7)}}}for(let J=B;J<R.length;J++)R[J].surface.visible=!1}function ae(C){for(let B=0;B<C.length;B++){let J=C[B],I=L[B]??(L[B]=D()),ee=J.guard>0&&J.hp>0;if(I.surface.visible=ee,I.underlay.visible=ee,ee){let ve=Math.sin($*25)*.045,E=J.kind==="gale"?ps.gale[1]:ps.blue[1];I.surface.position.set(J.x,1.06,J.z),I.surface.scale.set(1.3+ve,1.42+ve,1.3+ve),I.surface.rotation.y=$*2,I.material.uniforms.color.value.setHex(E),I.material.uniforms.opacity.value=.68+ve*2,I.material.uniforms.time.value=$,I.underlay.position.set(J.x,.04,J.z),I.underlay.scale.set(1.18+ve,1,1.18+ve),I.underlay.material.color.setHex(E)}if(k&&J.dash>0&&J.hp>0&&$>(I.dashStep??-1)+.027){I.dashStep=$;let ve=J.angle??0,E=ps[J.kind]??ps.blue;for(let S=0;S<6;S++){let z=(Math.random()-.5)*1.4;q(J.x+Math.cos(ve)*z,.2+Math.random()*1.4,J.z-Math.sin(ve)*z,-Math.sin(ve)*12,.4,-Math.cos(ve)*12,E[S%3],.2+Math.random()*.11,.12,0)}}}for(let B=C.length;B<L.length;B++)L[B].surface.visible=!1,L[B].underlay.visible=!1}function oe(){for(let C of F){let B=Wx(($-C.started)/C.duration);if(C.node.visible=B<1,!C.node.visible)continue;let J=1-(1-B)**3,I=1-B;C.sweep.scale.set(C.radius*(.59+J*.44),1,C.radius*(.43+J*.53)),C.edge.scale.set(C.radius*(.61+J*.48),.95,C.radius*(.46+J*.56)),C.sweep.material.uniforms.opacity.value=I**1.35,C.edge.material.uniforms.opacity.value=I**1.7*.92,C.sweep.material.uniforms.time.value=$,C.edge.material.uniforms.time.value=$;let ee=C.radius*(.29+J*1.12);C.rim.scale.set(ee,1,ee),C.shimmer.scale.set(ee*.81,1,ee*.81),C.rim.material.opacity=I**1.9*.73,C.shimmer.material.opacity=I**1.55*.37,C.shimmer.position.y=.012,C.ray.visible=C.ray.visible&&B<.32,C.ray.scale.setScalar(C.radius*(.1+Math.sin(Math.PI*B*2.6)*.49)),C.node.rotation.y=C.angle+(C.type==="slash"?-.18+J*.38:0)}}function se(){let C=0;for(let B of X){let J=$-B.started;if(J<0||J>B.life)continue;let I=1-J/B.life,ee=B.size*Math.min(1,I*2.9);W.position.set(B.x+B.vx*J,Math.max(.044,B.y+B.vy*J-.5*B.gravity*J**2),B.z+B.vz*J),Te.set(B.vx,B.vy-B.gravity*J,B.vz).normalize(),W.quaternion.setFromUnitVectors(le,Te),W.scale.set(ee*.52,ee*(1.43+Math.hypot(B.vx,B.vz)*.15),ee*.52),W.updateMatrix(),N.setMatrixAt(C,W.matrix),N.setColorAt(C,Y.setHex(B.color).multiplyScalar(.43+I*.57)),C++}N.count=C,N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0)}function ue(C,B){let J=Number.isFinite(B)?B:$;if($===0&&J>.2){for(let I of F)I.started===0&&(I.started=J);for(let I of X)I.started===0&&(I.started=J)}$=J;for(let I of Object.values(y))I.trail.uniforms.time.value=$,I.arc.uniforms.time.value=$;be(C.shots??[]),Se(C.zones??[]),ae(C.actors??[]),oe(),se()}function ye(){e.removeFromParent(),N.dispose();for(let C of t)C.dispose();t.clear(),e.clear()}function me(C){k=C.particles,G=C.trails,k||(X.length=0,H=0,N.count=0)}return{update:ue,burst:he,dispose:ye,setQuality:me}}var Ju,Wx,ps,pT,mT,gT,xT,vT,yT,qx=at(()=>{Yn();Ju=Math.PI*2,Wx=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),ps={prism:[9590015,16763984,16773068],forge:[16728097,16747032,16768934],flock:[641685,8912863,15532024],ember:[16737835,16765291,16774092],tide:[1363925,8911850,15925235],gale:[16103751,16771221,16775375],blue:[3054019,10287103,16121855],coral:[14174787,16751217,16772834]},pT={fire:"ember",wave:"tide",wind:"gale"},mT={fire:0,pool:1,vortex:2,warning:3},gT=`
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,xT=`
  varying vec2 vUv;
  uniform float time;
  uniform float phase;
  uniform float fade;
  uniform vec3 color;
  float ring(float d, float radius, float width) {
    return 1.0 - smoothstep(width, width + .015, abs(d-radius));
  }
  void main() {
    vec2 p = (vUv - .5) * 2.0;
    float d = length(p);
    float a = atan(p.y, p.x);
    float edge = 1.0 - smoothstep(.91, 1.0, d);
    float pattern = 0.0;
    float bright = 0.0;
    vec3 ink = color * .22;
    if (phase < .5) {
      float lick = sin(a*13.0 + time*9.0) + .5*sin(a*29.0-time*6.0);
      float coals = step(.71, sin(p.x*32.0+time*2.0) * sin(p.y*30.0-time));
      bright = ring(d, .79 + lick*.055, .027) + coals*.62*edge;
      pattern = edge * (.38 + .22 * sin(p.y*24.0 + p.x*11.0 + time*7.0));
    } else if (phase < 1.5) {
      float ripples = sin(d*31.0 - time*7.4 + sin(a*5.0 + time)*.28);
      bright = ring(d, .88 + .016*sin(a*9.0 + time*4.0), .015) * .7;
      bright += edge * smoothstep(.66, .97, ripples) * (.38 + .18*sin(a*3.0));
      pattern = edge * (.28 + .1*sin(p.y*13.0+p.x*17.0+time*1.5));
    } else if (phase < 2.5) {
      float spiral = sin(d*21.0 - a*3.0 + time*8.0);
      bright = edge * smoothstep(.78, .995, spiral) * (.36 + .35*d);
      bright += ring(d, .88, .018) * step(.05, sin(a*6.0 + time*5.0)) * .54;
      pattern = edge*.23;
    } else {
      float alert = .67 + .19*sin(time*18.0);
      float countdown = 1.0 - fade;
      float ticks = step(.47, sin(a*24.0));
      float arc = step((a + 3.14159)/6.28318, countdown);
      bright = ring(d, .945, .017) * (.45 + arc*.55);
      bright += ring(d, .835, .027) * ticks * alert;
      bright += ring(d, .18+countdown*.58, .011)*.44;
      bright += (1.-smoothstep(.014,.027,min(abs(p.x),abs(p.y))))
        * (1.-smoothstep(.14,.16,d))*.78;
      pattern = edge * (.13 + alert*step(.77,fract((p.x+p.y)*8.0))*.11);
    }
    float alpha = clamp(pattern + bright*.86, 0.0, .94) * (phase < 2.5 ? fade : 1.0);
    vec3 rgb = mix(ink, color, clamp(bright*1.5 + .25, 0.0, 1.0));
    rgb = mix(rgb, vec3(1.0,.93,.77), clamp(bright-.62, 0.0, 1.0) * .48);
    gl_FragColor = vec4(rgb, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,vT=`
  varying vec2 vUv;
  uniform vec3 color;
  uniform vec3 core;
  uniform float opacity;
  uniform float time;
  void main(){
    float along = vUv.x;
    float edge = abs(vUv.y * 2.0 - 1.0);
    float taper = sin(3.14159 * along);
    float feather = 1.0 - smoothstep(.34, 1.0, edge);
    float shimmer = smoothstep(.06, .30, along) * (1.0 - smoothstep(.91, 1.0, along));
    float warp = sin(along*46.0 - time*9.0 + vUv.y*3.0);
    float stripe = 1.0 - smoothstep(.14, .55, abs(vUv.y - .39));
    vec3 rgb = mix(color, core, stripe * (.71 + warp*.10));
    gl_FragColor = vec4(rgb, opacity * feather * shimmer * (.52 + taper*.48));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,yT=`
  varying vec2 vUv;
  varying vec3 vNormal;
  uniform vec3 color;
  uniform float opacity;
  uniform float time;
  void main(){
    float rim = pow(1.0 - abs(vNormal.z), 2.0);
    float bands = smoothstep(.71,.96,sin(vUv.y * 78.0 + vUv.x * 16.0 - time*9.0));
    float stripe = smoothstep(.81, .95, sin(vUv.x*31.4 + time*4.0));
    float fresnel = .05 + rim*.78 + bands*stripe*.32;
    vec3 rgb = mix(color, vec3(1.0), rim*.42 + bands*.15);
    gl_FragColor = vec4(rgb, clamp(fresnel*opacity,0.0, .8));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`});function Zx(n,e){let t=new gr({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=new ss,s=new as(-15,15,8.4375,-8.4375,.1,80);i.background=new Fe(1648169);let r=new Ns(16768941,2.05);r.position.set(-10,17,6),r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:16,bottom:-16,near:1,far:46}),r.shadow.normalBias=.022,r.shadow.bias=-4e-4,r.castShadow=!0;let o=new Kr(14872831,11703442,1.85),a=new Ns(16768423,1.1);a.position.set(5,5,-8),i.add(r,o,a),t.shadowMap.type=jr;let l=e.getContext("2d"),c=Mx(i),h=dx(i),d=[],u=[],f=new O,m=new gi(new O(0,1,0),0),x=new Ll,p=ex(i),g=(D,ce=1)=>new _t({color:D,opacity:ce,transparent:!0,depthWrite:!1});function _(D,ce,he,be){let Se=new ht(new os(D,ce,48),g(he,be));return Se.rotation.x=-Math.PI/2,Se}for(let D=0;D<2;D++){let ce=new ct,he=new ht(new yl(.17,.34,3),g(Yx[D]));he.rotation.x=Math.PI/2,he.position.set(0,.01,1.09);let be=_(0,.82,789017,.46);be.scale.y=.76,ce.add(be,_(.82,.88,Yx[D],.94),he),u.push(ce),i.add(ce)}let w=new ct;w.add(_(.57,.63,16768627,.94));let b=new ht(new Un(.44),new Rn({color:16767850,emissive:16752384,emissiveIntensity:.7,flatShading:!0}));w.add(b),i.add(w);let M,v,T,y=-1,A=[],R=0,L=0,F={tier:"high",shadows:!0,seals:!0,particles:!0,trails:!0,shake:!0};function X(){let D=n.clientWidth,ce=n.clientHeight,he=Math.min(devicePixelRatio,{high:1.65,medium:1.25,low:1}[F.tier],{high:1830,medium:1440,low:1120}[F.tier]/Math.max(D,1));t.setSize(Math.max(1,Math.round(D*he)),Math.max(1,Math.round(ce*he)),!1);let be=Math.max(16.8,29.2*ce/D),Se=be*D/ce;s.left=-Se/2,s.right=Se/2,s.top=be/2,s.bottom=-be/2,s.updateProjectionMatrix()}function k(D){F=D,D.seals||h.reset(),D.shake||(R=0),c.setQuality(D),T?.setQuality(D),v?.setQuality(D),t.shadowMap.enabled!==D.shadows&&(t.shadowMap.enabled=D.shadows,i.traverse(ce=>{ce.material&&(ce.material.needsUpdate=!0)})),X()}function G(){h.reset(),v?.dispose(),T?.dispose(),T=Gx(i),T.setQuality(F),v=Xx(i),v.setQuality(F),A=[],R=0}let $=0,H=0;function te(D){y!==D.variant&&(M?.dispose(),y=D.variant,o.intensity=y===1?1.37:1.85,r.color.set([16768941,12377343,16774632,13818879][y]),r.intensity=y===1?1.49:2.05,M=D.variant===3?vx(i,D.obstacles):Fx(i,D.obstacles,D.variant));for(let ce of d)ce.dispose();d.splice(0,2,...D.actors.map(ce=>(wt[ce.kind]?ux:Ix)(i,ce.kind,ce.seat))),$=0,H=0,s.zoom=1,s.updateProjectionMatrix(),G()}let K=(D,ce,he)=>(f.set(D,ce,he).project(s),[(1+f.x)*e.width/2,(1-f.y)*e.height/2]),N=0,W=0;function Y(D,ce){let he=n.getBoundingClientRect();return x.setFromCamera({x:(D-he.left)/he.width*2-1,y:1-(ce-he.top)/he.height*2},s),x.ray.intersectPlane(m,f),{x:f.x-N,z:f.z-W}}let le={interrupt:"\u6253\u65AD",block:"\u683C\u6321",backstab:"\u80CC\u523A",pierce:"\u7A7F\u900F",slam:"\u649E\u5899",feint:"\u64A4\u62DB",vault:"\u817E\u7A7A",drop:"\u51FB\u843D",evade:"\u95EA\u907F",parry:"\u5F39\u53CD",break:"\u7834\u969C",heal:"\u56DE\u751F",steam:"\u84B8\u6C7D",ultimate:"\u5965\u4E49"};function Te(D,ce){if((D.type==="ultimate"||D.type==="loose"&&D.heavy||D.type==="swing"&&D.action==="spell")&&F.seals&&ce&&h.start(D),wt[D.kind]&&D.action&&["throw","slash","cast"].includes(D.type)||["through","reprisal","miss"].includes(D.type))return;if(["moon","shatter","fuse"].includes(D.type)){v.burst({...D,type:D.type==="fuse"?"blast":"parry"});return}if(D.type==="purify")T.burst({...D,type:"lens"});else if(D.type==="awaken")T.burst({...D,type:"hammer"});else if(D.type==="cross")F.trails&&v.burst({...D,type:"dash"}),v.burst({...D,...D.end,type:"dash"});else if(D.type==="block"||D.type==="slam")v.burst({...D,type:D.type==="block"?"parry":"hit"});else if(D.type==="loose")D.heavy&&v.burst({...D,type:"cast"});else if(D.type==="swing"){let be=ke(D,D.action);be.shape==="line"&&be.shove&&v.burst({...D,type:"dash",r:1.3}),be.shape==="arc"&&!be.ground&&v.burst({...D,type:"slash"}),be.shape==="line"&&!be.shove&&T.burst({...D,type:"punch",length:be.reach,r:be.width}),(be.ground||be.shape==="circle")&&T.burst({...D,type:D.kind==="breaker"?"hammer":"lens"})}else D.type==="plume"?T.burst({...D,type:"nest"}):D.type==="vent"||D.type==="shift"?T.burst({...D,type:D.type==="vent"?"hammer":"lens"}):D.type==="slash"&&D.kind==="forge"?T.burst({...D,type:"punch",length:2.3,r:1.35}):Up.has(D.type)?T.burst(D):["throw","ward","heal","ultimate","backstab","pierce","feint"].includes(D.type)||v.burst(D);ce&&F.shake&&(R=Math.max(R,{slam:.14,block:.045,backstab:.1,parry:.095,ko:.22,blast:.15,rail:.12,hammer:.19,punch:.08,echo:.16,hit:D.amount>=15?.09:.025}[D.type]||0));let he=D.source==="nest"?"\u62C6\u5DE2":le[D.type]||(D.amount?"\u2212"+D.amount:"");he&&A.push({...D,label:he,life:.66})}function q(D,ce,he,be,Se){l.font="900 "+be+"px system-ui",l.textAlign="center",l.lineWidth=4,l.lineJoin="round",l.strokeStyle="#12141fb3",l.strokeText(D,ce,he),l.fillStyle=Se,l.fillText(D,ce,he)}let j={actors:[],shots:[],zones:[]},U=new Set(["orb","arrow","crane","ray","slug","feather"]);function V(D,ce,he,be=!1,Se=null,ae=[],oe=null,se){L+=ce,R*=Math.exp(-ce*18);let ue=Math.sin(L*237)*R,ye=Math.cos(L*283)*R,[me,C]=D.actors,B=be?Math.min(1.54,25/(Math.abs(me.x-C.x)+7),16/(Math.abs(me.z-C.z)*.83+6)):1,J=1-Math.exp(-ce*3),I=(ee,ve)=>ee+(ve-ee)*J;$=I($,be?(me.x+C.x)/2:0),H=I(H,be?(me.z+C.z)/2:0),s.zoom=I(s.zoom,Math.max(1,B)),s.updateProjectionMatrix(),N=ue,W=ye,s.position.set($+ue,22,14.45+H+ye),s.lookAt($+ue,0,-.55+H+ye),s.updateMatrixWorld(),M.update(L,D.obstacles),h.update(ce),j.shots.length=0,j.zones.length=0,j.actors=D.actors;for(let ee of D.shots)U.has(ee.kind)||j.shots.push(ee);for(let ee of D.zones)Ha.has(ee.kind)||j.zones.push(ee);v.update(j,L),T.update(D,L),c.update(D,L);for(let[ee,ve]of D.actors.entries())d[ee].update(ve,L,F.trails),u[ee].visible=ve.hp>0,u[ee].position.set(ve.x,.032,ve.z),u[ee].rotation.y=ve.angle;w.visible=!!D.pickup,D.pickup&&(w.position.set(D.pickup.x,.05,D.pickup.z),b.position.y=.88+.17*Math.sin(L*5),b.rotation.y=L*2.8),p(D),t.render(i,s),l.clearRect(0,0,e.width,e.height),D.vault&&nx(D,l,K,q),wt[me.kind]&&K1(D,l,K,q,Se,se);for(let ee of D.zones){if(!["vortex","warning","hammer","lens","nest"].includes(ee.kind))continue;let[ve,E]=K(ee.x,.06,ee.z),S=K(ee.x+ee.r,.06,ee.z)[0]-ve,z=K(ee.x,.06,ee.z+ee.r)[1]-E;l.save(),l.lineWidth=ee.life<.38?5:3,l.strokeStyle=ee.life<.38?"#fff9d9":"#ffc76b",l.beginPath(),l.ellipse(ve,E,S,z,0,-Math.PI/2,Math.PI*(2*ee.life/ee.maxLife-.5)),l.stroke(),l.restore()}for(let ee of D.actors){if(ee.hp<=0)continue;let[ve,E]=K(ee.x,wt[ee.kind]?3+(ee.height||0):2.7,ee.z);D.actors[1-ee.seat].featherUntil>=D.tick&&q("\u7FBD\u5370",ve+56,E+1,17,"#93ffe5");let S=ee.seat?"#ff8369":"#61fff3";if(ee.guard>0&&!wt[ee.kind]){let[z,Z]=K(ee.x,1,ee.z);l.save(),l.beginPath(),l.arc(z,Z,e.width*s.zoom*.046,-Math.PI/2,Math.PI*(2*ee.guard/.32-.5)),l.lineWidth=4,l.strokeStyle="#ffedaa",l.stroke(),l.restore()}if(l.fillStyle="#091419dd",l.fillRect(ve-33,E-7,66,10),l.fillStyle=S,l.fillRect(ve-31,E-5,62*ee.hp/ee.maxHp,6),ee.kind==="forge"){l.fillStyle=ee.heat===2?"#ffd360":"#fa834f";for(let z=0;z<(ee.heat??0);z++)l.fillRect(ve-30+z*32,E+5,28,5)}q(ee.comboUntil>=D.tick?"\u63A5\u62F3":ee.stun?"\u786C\u76F4":ee.slow?"\u7F13\u901F":ee.guard?"\u53CD":"P"+(ee.seat+1),ve,E-13,16,S)}if(oe){let ee=D.actors[0],ve=oe.angle,E=(z,Z=0)=>K(ee.x+Math.sin(ve+Z)*z,.075,ee.z+Math.cos(ve+Z)*z);l.save(),l.beginPath(),l.moveTo(...E(1.55)),l.lineTo(...E(1.03,.26)),l.lineTo(...E(1.14)),l.lineTo(...E(1.03,-.26)),l.closePath(),l.lineWidth=3,l.strokeStyle="#06181f",l.stroke(),l.fillStyle="#96fff6",l.fill();let S=ke(ee,"slash").near?"slash":ke(ee,"spell").near?"spell":null;if(S&&!Se&&!ee.action&&!ee.stun&&!ee.dash&&!ee.cd[S]){let z=ke(ee,S),Z=_s(D,ee,z,S,ve,oe.distance,!0),ie=Z.target??Z.landing,[_e,Me]=K(ie.x,.08,ie.z);l.strokeStyle="#88f2e7",l.lineWidth=2.5,l.beginPath(),l.ellipse(_e,Me,15,12,0,0,Math.PI*2),l.stroke(),l.beginPath(),l.arc(_e,Me,3.5,0,Math.PI*2),l.fill(),q(z.name+(oe.distance===z.near?" \xB7 \u8FD1":" \xB7 \u8FDC"),Math.max(55,Math.min(_e,e.width-55)),Math.min(Me+35,e.height-100),17,"#a6fff5")}l.restore()}if(ae.length){let ee=D.actors[0],ve=ae.at(-1),[E,S]=K(ve.x,.05,ve.z);l.save(),l.strokeStyle="#8cf1b6",l.lineWidth=3,l.setLineDash([5,9]),l.beginPath(),l.moveTo(...K(ee.x,.05,ee.z));for(let z of ae)l.lineTo(...K(z.x,.05,z.z));l.stroke(),l.setLineDash([]),l.translate(E,S),l.fillStyle="#0e442ca8",l.beginPath(),l.ellipse(0,0,22,16,0,0,2*Math.PI),l.fill(),l.stroke(),l.beginPath(),l.moveTo(-9,-8),l.lineTo(0,2),l.lineTo(9,-8),l.stroke(),l.restore()}if(he){let[ee,ve]=K(he.x,.05,he.z),E=D.actors[0];if(!Se&&!E.action&&!E.dash&&wt[E.kind]){let Z=ke(E,"slash").shape==="jump"||ke(E,"slash").shape==="cross"?"slash":ke(E,"spell").shape==="target"?"spell":null;if(Z&&!E.cd[Z]){let ie=ke(E,Z),_e=Math.atan2(he.x-E.x,he.z-E.z),Me=_s(D,E,ie,Z,_e,Math.hypot(he.x-E.x,he.z-E.z),!0),pe=Me.target??Me.landing;if(Math.hypot(pe.x-he.x,pe.z-he.z)>.48){let[xe,Re]=K(pe.x,.08,pe.z);l.save(),l.beginPath(),l.ellipse(xe,Re,21,16,0,0,Math.PI*2),l.strokeStyle="#8af7ed",l.lineWidth=2.8,l.stroke(),q(ie.name+"\u843D\u70B9",xe,Re+37,17,"#a6fff5"),l.restore()}}}let[S,z]=K(E.x,.04,E.z);l.save(),l.lineWidth=1.6,l.strokeStyle="#fff7d999",l.setLineDash([5,9]),l.beginPath(),l.moveTo(S,z),l.lineTo(ee,ve),l.stroke(),l.strokeStyle="#fffbe1",l.setLineDash([]),l.lineWidth=2.4,l.beginPath(),l.arc(ee,ve,12,0,Math.PI*2);for(let Z=0;Z<4;Z++){let ie=Math.cos(Z*Math.PI/2),_e=Math.sin(Z*Math.PI/2);l.moveTo(ee+ie*8,ve+_e*8),l.lineTo(ee+ie*19,ve+_e*19)}l.stroke(),l.restore()}for(let ee of D.marks){let ve=D.actors[ee.seat],[E,S]=K(ee.x,.28,ee.z),[z,Z]=K(ve.x,.28,ve.z);if(l.save(),l.globalAlpha=Math.min(.88,ee.life*2),l.strokeStyle=ee.seat?"#ff957a":"#92fff8",ve.kind==="prism"||ve.kind==="flock")l.strokeStyle=ve.kind==="prism"?"#edbcff":"#8cffe0",l.lineWidth=3,l.beginPath(),l.arc(E,S,20,-Math.PI*.5,Math.PI*(ee.life*.5-.5)),l.stroke();else if(!ve.cd.recall){let ie=D.actors[1-ee.seat],_e=ve.x-ee.x,Me=ve.z-ee.z,pe=((ie.x-ee.x)*_e+(ie.z-ee.z)*Me)/(_e*_e+Me*Me),xe=pe>0&&pe<1&&Math.hypot(ie.x-ee.x-pe*_e,ie.z-ee.z-pe*Me)<.91;xe&&(l.strokeStyle="#ffe89b"),l.setLineDash(xe?[10,4]:[4,10]),l.lineWidth=xe?2.6:1.3,l.beginPath(),l.moveTo(E,S),l.lineTo(z,Z),l.stroke()}l.setLineDash([]),l.translate(E,S),l.rotate(L*1.7),l.lineWidth=2.3,l.fillStyle="#15202f",l.beginPath();for(let ie=0;ie<8;ie++){let _e=ie%2?5:14;l.lineTo(Math.cos(ie*Math.PI/4)*_e,Math.sin(ie*Math.PI/4)*_e)}l.closePath(),l.fill(),l.stroke(),l.restore()}if(D.pickup){let[ee,ve]=K(D.pickup.x,1.75,D.pickup.z);q("\u56DE\u751F",ee,ve,17,"#ffdf86")}for(let ee of A){let[ve,E]=K(ee.x,1.95,ee.z);l.globalAlpha=Math.min(1,ee.life*5),q(ee.label,ve+12,E-110*(.66-ee.life),ee.amount?24:31,ee.type==="hit"?"#fff7df":"#ffe08a"),ee.life-=ce}l.globalAlpha=1,A=A.filter(ee=>ee.life>0)}return new ResizeObserver(X).observe(n),k(F),{setup:te,target:Y,burst:Te,draw:V,setQuality:k,resize:X,resetEffects:G}}var Yx,$x=at(()=>{tx();ix();zn();Jn();y0();fx();px();yx();Sx();Yn();Lx();Ox();Mc();Hx();qx();Yx=[6946806,16741974]});function Kx(n,e,t=1,i="balanced"){let{actors:s,tick:r,shots:o,zones:a,obstacles:l,pickup:c}=n,h=s[e],d=s[1-e],u=Si(h,d);if(t===-1)return{};let f=L0(t),m=Math.floor(r/f),x=(n.seed??0)%1009/1009*Math.PI*2,p=Math.sin(r*rn*1.65+e*2.3+x)>0?1:-1,g=Math.sin(m*2.57+e*3.17+x)*[.34,.13,.035][t],_=Math.min(.52,i==="rush"&&u<3.2?.06:u/16)*[0,.58,.83][t],w=ii(h,{x:d.x+d.vx*_,z:d.z+d.vz*_})+g;if(wt[h.kind])return bT(n,h,d,i,w,u,p,m,t);let b=h.kind==="forge",M=h.kind==="flock",v=h.kind==="prism",T=b?2.3:M?7.6:v?8:h.kind==="gale"?4.6:h.kind==="tide"?7:6,y=Math.cos(r*.039+e+x)>.43,A=i==="rush",R=i==="kite",L=i==="counter",F=L&&(d.stun>0||d.cd.guard>1.3&&!d.guard),X=b&&u>7?4.9:A?h.cd.slash>.25||d.guard?4.6:1.9:R?9.6:L?F?1.65:5.1:y?1.5:T,k=c&&h.hp<h.maxHp-8?c:d,G=o.find(Se=>{if(Se.seat===e)return!1;let ae=h.x-Se.x,oe=h.z-Se.z,se=Math.hypot(Se.vx,Se.vz),ue=(ae*Se.vx+oe*Se.vz)/(se*se);return ue>0&&ue<(L?[.15,.25,.29][t]:[.08,.19,.255][t])&&Math.abs(ae*Se.vz-oe*Se.vx)/se<.75+Se.r}),$=a.some(Se=>Se.seat!==e&&Se.kind!=="nest"&&(Se.kind==="rail"?bc(Se,h):Si(Se,h)<Se.r+.38)),H=a.find(Se=>Se.kind==="nest"&&Se.seat!==e&&Si(Se,h)<2.7&&Se.life>.1),te=-1/0,K=0,N=0;for(let Se=0;Se<16;Se++){let ae=Se*Math.PI/8,oe=Math.sin(ae),se=Math.cos(ae),ue={x:h.x+oe*1.5,z:h.z+se*1.5};if(Math.min(dn[0]-.48-Math.abs(ue.x),dn[1]-.48-Math.abs(ue.z))<-.05)continue;let me=-Math.abs(Si(ue,k)-(k===d?X:0));me+=p*Math.sin(ae-ii(h,d))*(k===d?A?.76:R?1.3:.82:.1),Si(ue,d)<1.1&&u<2.5&&(me-=3);for(let C of l)C.hp>0&&Si(ue,C)<C.r+.65&&(me-=5);for(let C of a)C.seat===e||C.kind==="nest"||(C.kind==="rail"?bc(C,ue)&&(me-=9):Si(C,ue)<C.r+.3&&(me-=6-Si(C,ue)));G&&(me+=2*Math.abs(Math.sin(ae-ii(h,G)))),me>te&&(K=oe,N=se,te=me)}let W=r>=[42,27,17][t],Y=W&&(m+e*3)%[6,3,6][t]<(t===0?1:t===1?2:5),le=!!((Y||L&&W&&t>0)&&(G||d.attack>.16&&u<3.2)&&!h.cd.guard),Te=A||F||!R&&!L&&y,q=!le&&(!A||!d.guard&&h.cd.slash<.18)&&W&&Te&&u>3.9&&u<6.3&&t>0,j=!le&&Y&&($||!!G||R&&u<3.1),U=t>0&&n.marks.some(Se=>{if(Se.seat!==e||Si(h,Se)<u)return!1;let ae=ii(h,d)-ii(h,Se);return Math.cos(ae)>0&&Math.abs(Math.sin(ae))*u<.82}),V=n.marks.filter(Se=>Se.seat===e),D=b?h.heat===2&&u<3.7&&!d.guard&&!(h.comboUntil>=r):v?V.length>0&&($||!!G||u<3)&&Si(V[0],d)>4:M?V.length===2||V.some(Se=>Se.life<1):U;q&&A&&!h.cd.dash&&!j&&(K=Math.sin(w),N=Math.cos(w));let ce=!!H&&u>3&&!h.cd.slash&&!G,he=b&&h.comboUntil>=r&&u<2.95,be=b?u<6.4&&u>2.3&&!d.guard:M?u<13:u<13&&u>(A&&h.cd.slash>0?1.4:2);return{x:K,z:N,angle:ce?ii(h,H):w,distance:u,recall:D,fire:W&&(!b||u<8.5)&&u>(A?h.cd.slash>.1?1.15:2.7:L?4.2:2.45)&&(!(A||L)||!d.guard)&&(t>0||m%3===0),slash:W&&(ce||he||u<2.7&&!((L||A)&&d.guard)),guard:le,dash:!!(j||q&&(A||F||Y)),spell:W&&be&&!ce&&!he&&(t>0||m%5===1),ult:W&&!he&&!ce&&u<(b?3.8:11)&&h.energy>=100}}function bT(n,e,t,i,s,r,o,a,l){let c=e.kind==="arcanist",h=e.kind==="duelist",d=e.kind==="breaker",u=e.kind==="ranger",f=e.kind==="shade",m=e.kind==="warden",x=i==="kite"?.78:i==="rush"?.07:.31,p=r>(c?i==="rush"?4:8:h?1.95:2.7)?1:c?-.8:.1;(e.stun||e.action)&&(p*=.65);let g={x:Math.sin(s)*p+Math.cos(s)*o*x,z:Math.cos(s)*p-Math.sin(s)*o*x,angle:s,distance:r};if(u||f||m){let T=r>(u?i==="rush"?5:9.5:f?1.65:2.35)?1:u?-.8:.05,y=f&&ui(t,ii(t,e))?1.15:x;g.x=Math.sin(s)*T+Math.cos(s)*y*o,g.z=Math.cos(s)*T-Math.sin(s)*y*o,(f||m)&&(Math.abs(e.x)>dn[0]-.75&&e.x*g.x>0&&(g.x=-Math.sign(e.x)*.65),Math.abs(e.z)>dn[1]-.75&&e.z*g.z>0&&(g.z=-Math.sign(e.z)*.65)),u&&(Math.abs(e.x)>10&&e.x*g.x>0&&(g.x=-Math.sign(e.x)*.4),Math.abs(e.z)>5.45&&e.z*g.z>0&&(g.z=-Math.sign(e.z)*.4))}for(let v of n.obstacles)if(v.hp&&Si(e,v)<2.27){let T=e.x-v.x,y=e.z-v.z;if(T*g.x+y*g.z<0){let A=Math.sign(T*g.z-y*g.x)||o;g.x=-y*A+.12*T,g.z=T*A+.12*y}}let _=ke(t);if(e.action||e.dash||e.stun){let v=fi(e);return v==="spell"&&r<5.6?{...g,spell:!0}:v==="slash"&&(r<3.7||_?.ground||t.guard)?{...g,slash:!0}:g}let w=_&&t.action.age<_.wind&&_.wind-t.action.age<=14&&Vn(t,t.action,_,e,.28)&&!["bolt","guard","cross","shield"].includes(_.shape),b=n.shots.some(v=>v.seat!==e.seat&&Si(e,v)<4.3&&(e.x-v.x)*v.vx+(e.z-v.z)*v.vz>0),M=(a+Math.floor(n.seed??0)+e.seat*3)%10<[3,i==="counter"?9:i==="rush"?4:7,10][l];if(c&&t.height&&!e.cd.slash&&r<5.2&&_.wind-t.action.age>7)return{...g,slash:!0};if(f&&ji(t,e)&&r<3&&!e.cd.spell)return{...g,angle:ii(e,t),spell:!0};if(m&&_?.ground&&!e.cd.spell&&!t.height&&r<5.65&&_.wind-t.action.age>ke(e,"spell").wind)return{...g,spell:!0,angle:ii(e,t)};if(M&&(w||b)){if(m&&!e.cd.slash&&(b||!_.ground&&_.shape!=="circle"))return{...g,angle:ii(e,t),slash:!0};if(u&&!e.cd.slash&&w&&!_.air&&_.wind-t.action.age>4)return{...g,slash:!0};if(f&&!e.cd.slash&&w&&r<4.8&&_.wind-t.action.age>10&&_.shape!=="circle")return{...g,angle:ii(e,t),slash:!0};if(h&&!e.cd.slash&&(!w||!_.ground&&_.shape!=="circle"))return{...g,slash:!0};if(d&&!e.cd.slash&&w&&!_.air&&_.wind-t.action.age>4)return{...g,slash:!0};if(!e.cd.dash)return{...g,dash:!0,x:-Math.sin(s)*.85+o*Math.cos(s),z:-Math.cos(s)*.85-o*Math.sin(s)}}if(u){if(ui(t,ii(t,e))&&l>0){let v=_.wind-t.action.age,T=e.cd.spell?ke(e,"fire"):ke(e,"spell");if(v>T.wind+Math.max(0,r-1)*50/T.speed-3)return g}if(!e.cd.slash&&r<4.3)return{...g,slash:!0};if(!e.cd.spell&&r<18&&(r>5||t.action)&&!t.guard)return{...g,spell:!0};if(r<17&&!t.guard)return{...g,fire:!0}}else if(f){if(!e.cd.slash&&r<5.85&&(r>3.6||t.action&&e.cd.spell<.35))return{...g,angle:ii(e,t),slash:!0};if(!t.guard&&!ui(t,ii(t,e))){if(!e.cd.spell&&r<3.15&&(!t.action||e.cd.slash>.4))return{...g,spell:!0};if(r<2.55)return{...g,fire:!0}}if(!e.cd.dash&&r>6&&r<9&&i==="rush")return{...g,dash:!0}}else if(m){if(t.height)return g;if(!e.cd.spell&&r<5.9&&!t.guard&&(r>3||t.action||a%4===0))return{...g,spell:!0};if(r<3.2&&!t.guard)return{...g,fire:!0};if(!e.cd.dash&&r>6&&r<9&&i==="rush")return{...g,dash:!0}}else if(c){if(!e.cd.slash&&r<4.25&&!(t.kind==="breaker"&&!t.cd.slash&&r>2.8))return{...g,slash:!0};if(!e.cd.spell&&r<=12.5){let v=[0,.22,.38][l],T={x:t.x+v*t.vx,z:t.z+v*t.vz};return{...g,spell:!0,angle:ii(e,T),distance:Si(e,T)}}if(r<14)return{...g,fire:!0}}else{if(!e.cd.spell&&r<(h?6.2:4.8)&&(!d||t.action||t.cd.dash>0||a%3===0))return{...g,spell:!0};if(d&&r<7.2&&!e.cd.slash&&(r>3.4||!_))return{...g,slash:!0};if(r<ke(e,"fire").reach+.1)return{...g,fire:!0};if(!e.cd.dash&&r>5.8&&r<7.6&&i==="rush")return{...g,dash:!0}}return g}var Si,ii,ju,L0,Jx=at(()=>{Jn();Mc();zr();Si=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),ii=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),ju={balanced:{name:"\u5747\u8861",tip:"\u8FDC\u8FD1\u5207\u6362\uFF0C\u6309\u5C40\u52BF\u4E89\u593A\u8865\u7ED9\u3002"},rush:{name:"\u8FFD\u5200",tip:"\u8D34\u8FD1\u62D4\u5200\uFF0C\u501F\u95EA\u6B65\u8FFD\u51FB\u3002"},kite:{name:"\u6E38\u51FB",tip:"\u6A2A\u79FB\u62C9\u5F00\u8DDD\u79BB\uFF0C\u7528\u98DE\u5203\u538B\u5236\u3002"},counter:{name:"\u53CD\u6253",tip:"\u7559\u5F39\u53CD\u63A5\u62DB\uFF0C\u4F3A\u673A\u6536\u5203\u548C\u8FD1\u8EAB\u60E9\u7F5A\u3002"}},L0=n=>[16,8,5][n]});var FT={};function O0(n){let e=Rr.indexOf(n);return'--atlas:url("./'+(e<3?Ti.atlas:Ti.extraAtlas)+'");--pos:'+e%3*50+"%;--color:"+MT[e]}function z0(n){return Pe==="local"?F0(Ci[1+n]).map(Lo):Ut.labels()}function av(n){if(Ut.keyboard()){if(Jt.value==="flank")return"T \u4E3E\u76FE \xB7 \u677E\u5F00\u65B9\u5411\u6309 K\uFF0C\u518D\u6309 A + L \u56DE\u8EAB\u80CC\u523A";if(Jt.value==="jump")return"T \u5F00\u542F\u843D\u661F \xB7 \u91D1\u5708\u8FC7\u534A\u6309 K \u8FD1\u8DF3"}if(Ui)return n.replace(/按 T|T 开启|T 键切换|T 让/g,"\u70B9\u6728\u6869").replaceAll(" K"," \u804C\u4E1A\u6280").replaceAll(" Q"," \u91CD\u62DB").replaceAll(" J"," \u666E\u653B").replaceAll("\u7A7A\u683C","\u95EA\u73B0");let[e,t,i]=Ut.labels();return n.replace(/ [KQJ]/g,s=>" "+{K:t,Q:i,J:e}[s[1]])}function lv(){return Ut.clickMove()?"\u53F3\u952E\u79FB\u52A8 \xB7 S \u505C\u6B65 \xB7 \u5DE6\u952E\u666E\u653B \xB7 Q \u804C\u4E1A\u6280 \xB7 E \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0":"WASD \u516B\u5411 \xB7 J \u666E\u653B \xB7 K \u804C\u4E1A\u6280 \xB7 L \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0"}function AT(n){let e=cv[n.seat];e.style=O0(n.kind),e.querySelector("b").textContent=ln[n.kind].ult,e.getAnimations().forEach(t=>t.cancel()),e.animate([{opacity:0,transform:cc?"none":"translateY(-25%)"},{opacity:1,transform:"none",offset:.13},{opacity:1,offset:.68},{opacity:0,transform:cc?"none":"translateY(-10%)"}],{duration:840,easing:"ease-out"})}function V0(n="spell"){let e=Ot==="home"?Pn:0;ET.open(an[e],n,z0(e))}function xs(){sv.forEach(r=>r.ariaPressed=String(r.dataset.mode===Pe&&(Pe!=="trial"||r.id==="rogueMode"==!!hc))),re("difficulty").hidden=!["solo","watch"].includes(Pe)&&!wr();let n=De&&Pe==="watch";Pa.hidden=!n,re("difficulty").querySelector("label").textContent=n?"\u53CC\u65B9\u5F3A\u5EA6":wr()&&!hc?"\u8D77\u59CB\u5F3A\u5EA6":"\u7535\u8111\u5F3A\u5EA6";let e=bi[si.value],t=De&&Pe==="solo"&&!!e.warning;if(De)for(let r of si.options)r.textContent=(n?"\u8D64 \xB7 ":"")+bi[r.value].name+(!n&&Number(r.value)===$l?" \xB7 \u966A\u7EC3":"");n||(Ia=!1),re("profiles").hidden=re("difficulty").hidden,re("blueBot").hidden=Pe!=="watch",re("mentor").hidden=!De||Pe!=="solo",re("inputMode").hidden=!De||Ui||Pe==="watch"||Pe==="local";for(let r of re("inputMode").querySelectorAll("button"))r.ariaPressed=String(r.dataset.control==="point"===Ut.clickMove());let i=Pe==="trial";re("format").parentElement.hidden=i||Pe==="training",Jt.parentElement.hidden=!De||Pe!=="training",re("map").parentElement.hidden=i||Pe==="training"&&!!Jt.value,De&&(re("dummy").textContent=tf()==="slash"?"\u6728\u6869\u4E3E\u76FE":"\u6728\u6869\u91CD\u62DB"),re("itinerary").hidden=!wr(),wr()&&(re("itinerary").innerHTML=po()?"<span>\u5916\u5EAD</span><i></i><span>\u5C94\u8DEF</span><i></i><span>\u6DF1\u5904</span><i></i><span>\u738B\u5EA7</span>":"<span>01\u3000\u5251\u58EB</span><span>02\u3000\u8FDC\u7A0B</span><span>03\u3000\u5B88\u5173</span>"),re("p2").disabled=i,i&&(Pn=0,an[1]=ac[0],Jt.value="");for(let r=0;r<2;r++){let o=re("p"+(r+1));o.ariaPressed=String(Pn===r),o.textContent=(Pn===r?"\u25C6  ":"")+Ca(r)+"  /  "+Nn()[r],o.onclick=()=>{Pn=r,xs()}}xo(".card").forEach((r,o)=>{r.ariaPressed=String(Rr[o]===an[Pn]),r.querySelector("em").textContent=[0,1].filter(a=>an[a]===Rr[o]).map(Ca).join(" \xB7 ")});let s=ln[an[Pn]];if(De){let r=z0(Pn);re("description").innerHTML="<b>"+hi.map((o,a)=>'<button data-skill="'+o+'"><kbd>'+Lo(r[a])+"</kbd> "+s.skills[o].name+"</button>").join("")+'<button data-skill="spell" class="open-moves">\u770B\u8303\u56F4\u4E0E\u65F6\u673A \u2197</button></b><p>'+(Ut.keyboard()&&["breaker","shade","arcanist"].includes(an[Pn])?"\u6309\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002":"")+s.hint+'</p><span id="matchtip">\u5BF9\u9635 '+ln[an[1-Pn]].name+"\u3000"+(wr()?po()?"\u51FB\u788E\u91D1\u7EB9\u67F1\uFF0C\u8D70\u8FD1\u62FE\u53D6\u5BC6\u94A5\u3002\u80DC\u540E\u53EF\u8FDB\u5BC6\u5BA4\uFF0C\u4E5F\u53EF\u76F4\u63A5\u9009\u95E8\u3002":"\u6BCF\u5173\u6EE1\u8840\uFF0C\u80DC\u540E\u9009\u4E00\u679A\u7B26\u5370\u3002\u5931\u8D25\u53EF\u91CD\u8BD5\u672C\u5173\u3002":t&&!Pn?["\u5148\u8EB2\u5F00\u865A\u7EBF\u8303\u56F4\u3002\u5BF9\u624B\u6536\u62DB\u540E\u4F1A\u505C\u987F 1 \u79D2\u3002","\u9884\u8B66\u7F29\u77ED\uFF0C\u7559\u610F\u5BF9\u65B9\u6536\u62DB\u540E\u7684\u8D70\u4F4D\u3002","\u5BF9\u624B\u4F1A\u4FA7\u79FB\u548C\u4F7F\u7528\u804C\u4E1A\u6280\u3002\u770B\u5230\u9632\u5FA1\u518D\u6362\u62DB\u3002"][Number(si.value)-$l]:TT[an[1-Pn]])+"</span>"}else re("description").innerHTML="<b>"+(Pe==="local"?Ci[1+Pn][4]:"Q")+"\u3000"+s.spell+"\u3000\u3000 "+(Pe==="local"?Ci[1+Pn][5]:"E")+"\u3000"+s.ult+(s.weapon?"\u3000\u3000 "+(Pe==="local"?Ci[1+Pn][6]:"F")+"\u3000"+s.weapon.recall:"")+"</b><p>"+(s.weapon?"<span>"+s.weapon.fire+" \xB7 "+s.melee+"\u3000"+s.tactic+"</span>":"")+s.hint+" "+s.finish+"</p>";if(re("home").inert=!1,re("start").disabled=!1,re("start").textContent={trial:po()?"\u8FDB\u5165\u5730\u5BAB":wr()?"\u5F00\u59CB\u4E09\u5173\u8BD5\u70BC":"\u6311\u6218\u4E09\u5EA7\u5EAD\u9662",training:"\u8FDB\u5165\u7EC3\u4E60",solo:"\u5F00\u59CB\u5BF9\u51B3",local:"\u53CC\u4EBA\u5F00\u6218",watch:"\u5F00\u59CB\u89C2\u6218"}[Pe]+"\u3000 \u2192",re("hint").textContent=i?De?po()?"\u56DB\u5BA4\u63A2\u9669\u3000\xB7\u3000\u4E00\u6B21\u590D\u751F\u3000\xB7\u3000\u4E8C\u5BA4\u6DEC\u70BC":"Level "+[1,2,3].map(r=>ao.indexOf(G0(r))+1).join(" \u2192 ")+"\u3000\xB7\u3000\u7B26\u5370\u4EC5\u672C\u8F6E\u6709\u6548":ac.map(r=>ln[r].name).join(" \u2192 ")+"\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":Pe==="training"?"\u968F\u65F6\u6309 T \u5207\u6362\u6728\u6869\u6295\u63B7\u6A21\u5F0F":"\u70B9\u51FB\u5E2D\u4F4D\uFF0C\u518D\u9009\u4E0B\u65B9\u89D2\u8272\u3000\xB7\u3000\u6BCF\u5C40 60 \u79D2",Pe==="solo"&&(re("hint").textContent="\u9009\u62E9\u804C\u4E1A\u548C\u7535\u8111\u5F3A\u5EA6"),Pe==="watch"&&(re("hint").textContent=mo==null?"\u9009\u62E9\u53CC\u65B9\u804C\u4E1A\u548C\u7535\u8111\u5F3A\u5EA6\u3002":"\u590D\u73B0\u573A\u6B21 \xB7 \u79CD\u5B50 "+mo+" \xB7 \u9996\u5C40\u751F\u6548"),re("hint").hidden=De&&Pe==="solo",De&&Pe==="training"&&(re("hint").textContent=an[1]==="arcanist"?an[0]==="breaker"?"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u6DA8\u5230\u4E00\u534A\u6309 K \u8DF3\u5288":"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u95ED\u5408\u524D\u6309\u7A7A\u683C\u95EA\u73B0":an[1]==="duelist"&&an[0]==="duelist"?"T \u5F00\u542F\u7A81\u523A\u3000\xB7\u3000\u770B\u89C1\u76F4\u7EBF\u6309 K \u67B6\u53CD":"T \u8BA9\u5BF9\u624B\u5FAA\u73AF\u91CD\u62DB\u3000\xB7\u3000R \u91CD\u7F6E"),De&&Pe==="training"&&Jt.value&&(re("hint").textContent=Ua[Jt.value][3]),n){let r=hv().map(o=>bi[o].name);re("hint").textContent=Ia?"\u65E7\u89C2\u6218\u94FE\u63A5 \xB7 \u6539\u52A8\u6863\u4F4D\u53EF\u5207\u6362\u65B0 Bot":r.join(" \u5BF9 ")+(mo==null?"\u3000\xB7\u3000\u540C\u6863\u5171\u7528\u51B3\u7B56\u9884\u7B97":"\u3000\xB7\u3000\u79CD\u5B50 "+mo)}De&&Pe==="training"&&(re("hint").textContent=av(re("hint").textContent)),document.body.dataset.keyboard=String(Ut.keyboard()),re("helpText").textContent=Pe==="local"?"\u9752\u5E2D WASD\u3000/\u3000\u8D64\u5E2D \u65B9\u5411\u952E\u3000\xB7\u3000\u5404\u81EA\u6309\u65B9\u5411\u7784\u51C6":Ui?"\u6A2A\u5C4F\u6E38\u73A9\u3000\xB7\u3000\u5DE6\u4FA7\u79FB\u52A8\uFF0C\u53F3\u4FA7\u51FA\u62DB":De?(Ut.keyboard()?"1\u20136 \u9009\u89D2 \xB7 Enter \u5F00\u6218\u3000 /\u3000 ":"")+lv():"WASD \u79FB\u52A8\u3000 \xB7\u3000 \u5DE6\u952E\u8FDC\u653B\u3000 \xB7\u3000 \u53F3\u952E\u8FD1\u6218\u3000 \xB7\u3000 \u7A7A\u683C\u95EA\u6B65"}function pv(){let n=Pe==="local";if(re("drill").hidden=Pe!=="training",re("trainingBar").hidden=!(Ys||vn),re("assistName").textContent=vn?"\u53D7\u51FB\u91CD\u7EC3":"\u5927\u5251\u58EB\u5E26\u7EC3",re("assistPace").textContent=Er+"\xD7",re("exitRetry").hidden=!vn,re("equipped").hidden=!je?.vault&&!je?.earned.length,re("equipped").textContent=je?.vault?[je.revive?"\u590D\u751F \xD71":"\u590D\u751F \xD70",uc(),bs[je.boon]?.gift].filter(Boolean).join("\u3000/\u3000"):je?uc():"",re("aimMode").hidden=!De||Pe==="local"||Pe==="watch"||Ui,li(re("aimMode"),Ut.aimMode()),Qu=null,Ra=0,$i.hidden=!De||Pe!=="training",!$i.hidden){let e={jump:"slash",flash:"dash",parry:"slash",wall:"spell",pierce:"spell",flank:"slash",block:"slash"};$i.replaceChildren(new Option("\u4E0D\u9884\u89C8",""),...hi.map(t=>new Option("\u9884\u89C8 \xB7 "+ke(Ce.actors[0],t).name,t))),$i.value=e[Jt.value]??"spell"}re("pace").textContent=Ea+"\xD7",re("dummy").ariaPressed=String(Xs),re("stick").hidden=!Ui||n||Pe==="watch";for(let e=0;e<2;e++){let t=Ce.actors[e],i=ln[t.kind];if(k0[e].innerHTML='<i class="portrait" style="'+O0(t.kind)+'"></i><div><b>'+Ca(e)+(wn.levels&&(Pe==="watch"||["solo","trial"].includes(Pe)&&e)?" \xB7 "+bi[wn.levels[e]].name:"")+"\u3000"+i.name+'</b><output></output><div class="hp"><div class="fill"></div></div><div class="power"><div class="fill"></div></div></div>',De){let o=document.createElement("div");o.className="phase-meter",o.innerHTML="<i></i><strong></strong><span></span>",k0[e].lastElementChild.append(o)}let s=fv[e];s.hidden=Ui&&e===1&&!n&&Pe!=="watch",s.replaceChildren();let r=F0(Ci[n?e+1:0]);for(let[o,[a,l]]of ef.entries()){let c=document.createElement("button");c.className="key";let h={spell:i.spell,ult:i.ult,slash:i.melee,fire:i.weapon?.fire,recall:i.weapon?.recall};c.innerHTML="<b></b>"+(i.skills?.[a].name??h[a]??l),c.cap=i.skills?.[a]?.cooldown/50||({fire:i.weapon?.period,slash:i.weapon?.cycle,recall:i.weapon?.reload}[a]??(ef[o][2]||i.cd)),c.dataset.label=Pe==="watch"||e&&!n?"\xB7":Ui&&!n?"\u25C6":De?z0(e)[o]:Lo(r[o]),De&&(c.dataset.skill=a),De&&!e&&!n&&!Ut.keyboard()&&Pe!=="watch"&&(c.onpointerenter=d=>{d.pointerType==="mouse"&&(Qu=a)},c.onpointerleave=()=>{Qu=null}),Ut.keyboard()?(c.tabIndex=-1,c.style.pointerEvents="none"):Pe!=="watch"&&(!e||n)?Ut.connect(c,r[o]):c.style.pointerEvents="none",s.append(c)}}re("round").textContent=Pe==="training"?"\u7EC3\u4E60":Pe==="trial"?je?.vault?ms().name+"\u3000"+Bt+" / 4":"\u7B2C "+Bt+" / "+(je?.stages.length??ac.length)+" \u5173":Ro[Ce.variant]+"\u3000"+uv()}function li(n,e){n.textContent!==String(e)&&(n.textContent=e)}function H0(){return Tn?Ni[Ce.tick-1]:go}function RT(n,e){let t=n.querySelector(".phase-meter"),i=H0()?.[e.seat],s=bi[wn.levels?.[e.seat]],r=$1(e);if(!r&&i?.prepare){let o=i.strikeTick-Ce.tick+1;r={label:"\u51C6\u5907 \xB7 "+ke(e,i.prepare).name,state:"wind",fraction:1-o/s.warning,time:(o*rn).toFixed(2)+"s"}}if(!r&&i?.restUntil>=Ce.tick){let o=i.restUntil-Ce.tick+1;r={label:s.technique||i.x||i.z?"\u8C03\u6574":"\u505C\u987F",state:"chain",fraction:Math.min(1,o/s.pause),time:(o*rn).toFixed(2)+"s"}}t.hidden=!r,r&&(t.dataset.phase=r.state,t.firstChild.style.transform="scaleX("+r.fraction+")",li(t.children[1],r.label),li(t.lastChild,r.time))}function PT(){let n=re("readout");if(!De||Tn||Ot!=="fight"||Pe==="local"||Pe==="watch"){n.hidden=!0;return}if(Pe==="training"){let a=Xs&&!Ra?z1(Ce,Jt.value,Ui,Ut.labels()):"";re("coach").hidden=!a,a&&li(re("coach"),a)}else re("coach").hidden=!0;let e;if(Ce.vault?.mobs.some(a=>a.kind==="fuse"&&a.until&&Math.hypot(a.x-Ce.actors[0].x,a.z-Ce.actors[0].z)<So+.3))re("coach").hidden=!1,li(re("coach"),"\u7206\u8424\u84C4\u529B \xB7 \u653B\u51FB\u6253\u65AD\u6216\u8D70\u51FA\u7EA2\u5708");else if(Ce.vault?.warning)re("coach").hidden=!1,li(re("coach"),"\u5F39\u5E55\u5C06\u81F3 \xB7 \u8EB2\u5F00\u91D1\u7EBF\u6216\u501F\u63A9\u4F53");else if((Pe==="solo"||je)&&wn.level===$l&&!Ys&&!vn){let a=H0()?.[1],l=a?.prepare?"\u907F\u5F00\u865A\u7EBF\u8303\u56F4":a?.restUntil>=Ce.tick&&!Ce.actors[1].action&&!Ce.shots.some(c=>c.seat===1)?Ui?"\u5BF9\u624B\u505C\u987F \xB7 \u9760\u8FD1\u540E\u70B9\u666E\u653B":"\u5BF9\u624B\u505C\u987F \xB7 \u5BF9\u51C6\u540E\u6309\u4F4F "+Ut.labels()[0]:"";re("coach").hidden=!l,l&&li(re("coach"),l)}if(Ys||vn){let a=Ui?["\u6A2A\u626B","\u8DF3\u5288","\u88C2\u5730","\u95EA\u73B0"]:Ut.labels();e=P1(Ce,Ut.aim(Ce,0),a,Ut.clickMove());let l=e?.text??(vn?qs.tip:"");re("coach").hidden=!l,l&&li(re("coach"),l)}let t=Qu||e?.key||Pe==="training"&&$i.value,i=Ce.actors[0];if(!t||i.action||i.dash||i.stun){n.hidden=!0;return}let s=Jl(Ce,i,t,Ut.aim(Ce,0)),r=s.m,o=["guard","shield","flash"].includes(r.shape)?"\u5373\u65F6":(r.wind*rn).toFixed(2)+"s "+(r.shape==="bolt"?"\u51FA\u624B":"\u751F\u6548");return n.hidden=!!e,li(n,r.name+"\u3000"+o+"\u3000\xB7\u3000"+s.note),s}function fc(){if(Tn&&(li(re("frameTime"),(Ce.tick*rn).toFixed(2)+"s"),re("frameBack").disabled=Ce.tick===0,re("frameNext").disabled=Ce.tick===Ni.length),Ce.vault){let n=[je.revive?"\u590D\u751F \xD71":"\u590D\u751F \xD70",uc(),bs[je.boon]?.gift,Ce.vault.secret?.found?"\u5BC6\u94A5 \u2713":""].filter(Boolean).join("\u3000/\u3000");li(re("equipped"),n)}Pe==="training"&&li(re("record"),De?Jt.value?"\u62C6\u62DB\u6210\u529F "+B0+" \u6B21":"\u6210\u529F\u53CD\u5236 "+(Ce.actors[0].stats.counters??0)+" \u6B21":"\u6210\u529F\u5F39\u53CD "+Ce.actors[0].stats.parry+" \u6B21"),li(re("timer").querySelector("strong"),Pe==="training"?"\u221E":Math.max(0,Math.ceil(wf-Ce.tick*rn)));for(let n=0;n<2;n++){let e=Ce.actors[n],t=k0[n];De&&RT(t,e),li(t.querySelector("output"),e.hp+" / "+e.maxHp);let i=e.hp*100/e.maxHp+"%";t.querySelector(".hp .fill").style.width=i,t.querySelector(".hp").style.setProperty("--hp",i),t.querySelector(".power .fill").style.width=(De?100*(1-e.cd.dash*50/ke(e,"dash").cooldown):e.energy)+"%",ef.forEach(([s],r)=>{let o=fv[n].children[r],a=s==="ult",l=s==="recall"&&Tf(Ce,e);if(De){let u=!Tn&&Ut.queued(n,s);o.classList.toggle("buffered",u),u?o.dataset.feedback=e.cd[s]>.18?"\u51B7\u5374\u4E2D":"\u5F85\u63A5":delete o.dataset.feedback,o.classList.toggle("casting",s===e.action?.key&&e.action.age<e.action.wind||s==="dash"&&e.dash>0),o.classList.toggle("previewing",!n&&Pe==="training"&&$i.value===s)}let c=o.cap,h=e.cd[s],d=a&&e.energy<100?Math.floor(e.energy)+"%":h>0?(Math.ceil(h*10)/10).toFixed(1):s==="recall"&&e.kind==="forge"&&!l?(e.heat??0)+"/2":o.dataset.label;o.firstChild.textContent!==d&&(o.firstChild.textContent=d),o.style.setProperty("--wait",(a?100-e.energy:h/c*100)+"%"),o.classList.toggle("dim",h>0||s==="recall"&&!l),o.classList.toggle("lit",De&&fi(e)===s||a&&e.energy>=100||s==="recall"&&l>0&&!h)})}}function La(n){re("announce").hidden=!n,re("announce").textContent=n}function gs(n){Ut.clear();for(let e of cv)e.getAnimations().forEach(t=>t.cancel());Ot=n,Aa=0,Ws=0,La(""),re("callout").textContent="",re("coach").hidden=re("readout").hidden=!0,lc=0,Ra=0}function Na(){je=null,Bt=1,vn=null,Ys=!1,An.close(),gs("home"),re("hud").hidden=!0,re("home").hidden=!1,re("error").hidden=!0,Tn=!1,xs()}function IT(n){console.error(n),Na(),re("error").hidden=!1,re("error").textContent="\u65E0\u6CD5\u8F7D\u5165\u6218\u573A\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL 2 \u652F\u6301\uFF0C\u5237\u65B0\u540E\u91CD\u8BD5\u3002"}async function wi(n=!0){if(vn=null,qs=null,Ot!=="opening"){re("home").inert=!0,An.close(),gs("opening"),re("replayBar").hidden=!0,re("start").disabled=!0,re("start").textContent="\u51C6\u5907\u6218\u573A\u2026",n&&(Bt=1,sf=[0,0],rv=Ys?1:re("format").selectedIndex+1,Xs=!1,B0=0);try{let e=Pe==="trial";if(n&&(je=null,wr())){let i=crypto.getRandomValues(new Uint32Array(1))[0];je=po()?Ap(jx??i):Sp(i),po()&&(jx=null)}e&&(an[1]=ms()?.foe??ac[Bt-1]),wn=await U1({mode:Pe,seed:Pe==="watch"?mo:void 0,levels:De&&Pe==="watch"&&!Ia?hv():void 0,kinds:an,variant:e?Qx():Pe==="training"&&Jt.value?3:re("map").selectedIndex,level:e?je?G0(Bt):Math.min(2,Bt-1):De?Number(si.value):si.selectedIndex}),De&&Pe!=="watch"&&(wn.levels=[wn.level,wn.level]),go.fill(null),Pe==="watch"&&(mo=void 0,Ia=!1);let t=e?["balanced",ms()?.style??CT[Bt-1]]:["rush","balanced"];if(wn.styles=nf.map((i,s)=>i.value==="auto"?t[s]:i.value),Ce=wn.state,je?.vault?Pp(Ce,je):je&&vc(Ce.actors[0],je),!Zs&&Pe==="training"){let i=De?1.25:an[0]==="forge"?2.15:4.4;Ce.actors.forEach((s,r)=>{s.x=r?i:-i,s.z=Ce.variant===1||Ce.variant===3?2:0}),(Jt.value==="pierce"||Jt.value==="block")&&Ce.actors.forEach((s,r)=>{s.x=(r?1:-1)*(Jt.value==="pierce"?3.6:2.55),s.z=Jt.value==="pierce"?0:2}),Jt.value==="wall"&&Ce.actors.forEach((s,r)=>{s.x=r?11.3:7.6,s.z=0}),Ce.actors[0].energy=100}ai||(ai=Zx(re("world"),re("overlay"))),re("home").hidden=!0,re("hud").hidden=!1,re("commands").hidden=!1,re("replayBar").hidden=!0,ai.setQuality(ov),ai.resize(),ai.setup(Ce),pv(),fc(),ai.draw(Ce,0,null),rf=structuredClone(Ce),Ni=[],N0=performance.now(),Tn=!1,gs("ready"),Tr=1.45,La(Ys?"\u534A\u901F\u5E26\u7EC3":Pe==="training"?"\u8BD5\u3000\u62DB":e?je?.vault?"\u7B2C "+Bt+" \u5BA4 \xB7 "+ms().name:"\u7B2C "+Bt+" \u5173 \xB7 "+Ro[Qx()]:"\u7B2C "+Bt+" \u5C40"),ri("start")}catch(e){IT(e)}}}function vo(n,e,t,i){An.classList.remove("run-result","vault-result","forge-result","secret-panel"),re("tag").textContent=n,re("heading").textContent=e,re("summary").innerHTML=t,re("actions").replaceChildren(...i.map(([s,r],o)=>{let a=document.createElement("button");return a.textContent=s,o||(a.className="primary"),a.onclick=r,a})),An.showModal()}function ka(){if(Ot==="pause"){An.close(),gs(ev);return}["ready","fight"].includes(Ot)&&(ev=Ot,gs("pause"),vo(Ro[Ce.variant]+"\u3000/\u3000\u7B2C "+Bt+" \u5C40","\u6682\u65F6\u505C\u624B",je?(je.vault?"<p>\u5730\u5BAB #"+je.seed+"\u3000\xB7\u3000"+(je.revive?"\u590D\u751F\u53EF\u7528":"\u590D\u751F\u5DF2\u7528")+"\u3000\xB7\u3000\u8FD4\u56DE\u9009\u89D2\u5C06\u7ED3\u675F\u672C\u8F6E</p>":"<p>\u91CD\u8BD5\u4FDD\u7559\u7B26\u5370\uFF0C\u8FD4\u56DE\u9009\u89D2\u7ED3\u675F\u672C\u8F6E\u3002</p>")+(je.boon?"<p>"+bs[je.boon].gift+"\u3000"+bs[je.boon].effect+"</p>":"")+_c(je).map(n=>"<p>"+Ms[n].name+"\u3000"+Ms[n].effect+(je.earned.includes(Ms[n].link)?" \xB7 "+Ms[n].bonus:"")+"</p>").join(""):"<p>\u6062\u590D\u540E\u4ECE\u5F53\u524D\u5E27\u7EE7\u7EED\u3002\u66F4\u6362\u89D2\u8272\u4F1A\u91CD\u7F6E\u672C\u573A\u6BD4\u5206\u3002</p>",[["\u7EE7\u7EED\u5BF9\u51B3",ka],["Dev \u9762\u677F",()=>mv.open(!0)],...De?[["\u62DB\u5F0F\u56FE\u9274",()=>V0($i.hidden?"spell":$i.value||"spell")]]:[],["\u64CD\u4F5C\u6307\u5357",()=>re("book").showModal()],...je?.vault?[]:[vn?["\u91CD\u8BD5\u7247\u6BB5",()=>W0()]:je?["\u91CD\u8BD5\u672C\u5173",()=>wi(!1)]:["\u91CD\u65B0\u5F00\u59CB",()=>wi()]],["\u8FD4\u56DE\u9009\u89D2",Na]]))}function W0(){An.close(),vn=L1(rf,Ni,qs),Ce=vn.state,vn.damage=Ce.actors[1].stats.damage,go[1]=vn.bot,Er=.5,Tn=!1,ci=!1,re("commands").hidden=!1,re("replayBar").hidden=!0,ai.resetEffects(),pv(),fc(),gs("ready"),Tr=1.2,La("\u8BD5\u4E00\u6B21")}function gv(){vn=null,An.close(),Fa(Ni.length),q0()}function LT(){let n=Ce.result?.winner===1?"\u518D\u8BD5\u4E00\u6B21":"\u7247\u6BB5\u5B8C\u6210";gs("score"),vo("\u53D7\u51FB\u91CD\u7EC3\u3000/\u3000\u4E0D\u8BA1\u5165\u6BD4\u5206",n,"<p>\u8FD9\u6B21\u627F\u53D7 "+(Ce.actors[1].stats.damage-vn.damage)+" \u70B9\u4F24\u5BB3\u3002\u539F\u5C40\u6BD4\u5206\u4E0E\u56DE\u653E\u5DF2\u4FDD\u7559\u3002</p>",[["\u518D\u7EC3\u4E00\u6B21",W0],["\u8FD4\u56DE\u539F\u5C40\u7ED3\u7B97",gv],["\u8FD4\u56DE\u9009\u89D2",Na]])}function DT(){let n=Object.entries(Co);vo("\u5730\u5BAB\u3000/\u3000\u7B2C\u4E8C\u5BA4\u5DF2\u6E05\u3000\xB7\u3000\u6DEC\u70BC","\u9009\u4E00\u79CD\u6218\u6280\u5F3A\u5316","<p>\u4FDD\u7559\u73B0\u6709\u9057\u7269\u3002\u5F3A\u5316\u6301\u7EED\u5230\u672C\u8F6E\u7ED3\u675F\u3002</p>",n.map(([e,t])=>[t.name,()=>{je=Cp(je,e),An.close(),X0(0)}])),An.classList.add("run-result","vault-result","forge-result");for(let[e,[t,i]]of n.entries()){let s=re("actions").children[e],r=je.earned.includes(i.link);s.className="charm door",s.innerHTML="<small>"+(t==="twin"?"\u666E\u653B\u5F3A\u5316":"\u95EA\u73B0\u5F3A\u5316")+"</small><b>"+i.name+"</b><span>"+i.effect+"</span><em>"+(r?"\u5171\u9E23\u751F\u6548 \xB7 ":"\u53EF\u5171\u9E23 \xB7 ")+i.bonus+"</em>"}}function UT(n){let e=Ce.actors[0],t=i=>{i&&(je=_p(je,Ce,i)),An.close(),X0(0)};An.close(),vo("\u5BC6\u5BA4\u3000/\u3000\u751F\u547D "+e.hp+" / "+e.maxHp,n.name,"<p>\u4EFB\u9009\u4E00\u79CD\u9988\u8D60\u3002\u79BB\u5F00\u540E\u4ECD\u53EF\u9009\u62E9\u6CC9\u95E8\u6216\u7130\u95E8\u3002</p>",[["\u4F11\u606F",()=>t("rest")],[n.gift,()=>t("gift")],["\u6682\u4E0D\u9886\u53D6",()=>t()]]),An.classList.add("run-result","vault-result","secret-panel");for(let[i,s]of["\u989D\u5916\u6062\u590D 30 \u70B9\u751F\u547D\uFF0C\u8FDB\u5165\u4E0B\u5BA4\u65F6\u7ED3\u7B97",n.effect].entries()){let r=re("actions").children[i];r.className="charm door",r.disabled=i===1&&e.hp<=n.cost;let o=document.createElement("span");o.textContent=r.disabled?"\u751F\u547D\u4E0D\u8DB3 \xB7 "+s:s,r.append(o)}}function X0(n){let e=Ce.actors[0],t=n===0;if(t&&Bt===2&&!je.forged)return DT();let i=t?je.doors[Bt-1]:null,s=i&&bp(je,Ce),r=je.reward?.floor===Bt-1?je.reward:null,o=n===null||!t&&je.revive,a=i?"\u9009\u4E00\u9053\u95E8\uFF0C\u63A5\u7740\u8D70":t?"\u5730\u5BAB\u5DF2\u7834":n===null?"\u5E73\u5C40":o?"\u4F59\u70EC\u672A\u7184":"\u6B62\u6B65\u4E8E\u6B64",l=i?"\u751F\u547D "+e.hp+" / "+e.maxHp+"\u3000\xB7\u3000\u51FB\u7834 "+Ce.vault.kills+" \u53EA\u3000\xB7\u3000"+(r?r.gift?bs[r.gift].gift:"\u4F11\u606F +30":s?"\u5BC6\u5BA4\u5DF2\u5F00\u542F":"\u9009\u62E9\u4E0B\u4E00\u5BA4"):t?"\u56DB\u5BA4\u901A\u5173\u3000\xB7\u3000\u5BC6\u5BA4 "+(je.discoveries??0)+"/3\u3000\xB7\u3000"+uc()+"\u3000#"+je.seed:n===null?"\u4FDD\u7559\u672C\u5BA4\u8D77\u59CB\u72B6\u6001\uFF0C\u4E0D\u6D88\u8017\u590D\u751F":o?"\u4EC5\u6B64\u4E00\u6B21\uFF0C\u4FDD\u7559\u9057\u7269\u5E76\u6EE1\u8840\u91CD\u8BD5\u672C\u5BA4":"\u91CD\u5F00\u5C06\u751F\u6210\u65B0\u7684\u8DEF\u7EBF\u548C\u9057\u7269",c=i?i.map((h,d)=>[h.hard?"\u7130\u95E8":"\u6CC9\u95E8",()=>{je=Ep(je,Bt-1,d,e.hp),Bt++,wi(!1)}]):o?[[n===null?"\u91CD\u8BD5\u672C\u5BA4":"\u6EE1\u8840\u590D\u751F",()=>{n!==null&&(je=Rp(je)),wi(!1)}]]:[["\u518D\u63A2\u5730\u5BAB",()=>wi()]];if(vo("\u5730\u5BAB\u3000/\u30000"+Bt+"\u3000"+ms().name+"\u3000\xB7\u3000"+Nn()[1],a,"<p>"+l+"</p>",[...c,...s?[["\u63A2\u8BBF\u5BC6\u5BA4 \xB7 "+s.name,()=>UT(s)]]:[],["\u51B3\u80DC\u6162\u653E",()=>Da(!0)],["\u56DE\u770B\u672C\u5C40",()=>Da(!1)],["\u8FD4\u56DE\u9009\u89D2",Na]]),An.classList.add("run-result","vault-result"),s&&(re("actions").children[2].className="secret-entry"),i)for(let[h,d]of i.entries()){let u=re("actions").children[h];u.className="charm door";let f=Ms[d.relic],m=d.boss?d.hard?"\u72C2\u66B4\u9996\u9886":"\u9996\u9886":d.mobs.map(p=>mc[p]).join(" + ")+(d.hard?" \xB7 \u5F39\u5E55":""),x=je.forged&&Co[je.forged].link===d.relic?"<strong>\u5171\u9E23 \xB7 "+Co[je.forged].bonus+"</strong>":"";u.innerHTML="<small>"+(d.hard?"\u7130\u95E8":"\u6CC9\u95E8")+"\u3000\xB7\u3000\u6062\u590D "+d.heal+"</small><b>"+f.name+"</b><span>"+f.effect+"</span>"+x+"<em>"+ln[d.foe].name+"\u3000/\u3000"+m+"\u3000\u2192</em>"}}function NT(n){let e=n===0,t=je.stages[Bt],i=e&&t,s=i?"\u9009\u4E00\u679A\u7B26\u5370\uFF0C\u5E26\u5165\u4E0B\u5173":e?"\u8BD5\u70BC\u901A\u5173":n===null?"\u5E73\u5C40":"\u60DC\u8D25 \xB7 \u518D\u8BD5\u672C\u5173",r=i?"\u4E0B\u5173\u3000"+Ro[t.map]+"\u3000/\u3000"+ln[t.foe].name+" \xB7 Level "+(ao.indexOf(G0(Bt+1))+1):e?Nn()[0]+"\u3000\xB7\u3000"+uc():"\u6EE1\u8840\u91CD\u8BD5\uFF0C\u4FDD\u7559\u672C\u8F6E\u7B26\u5370",o=i?ms().choices.map(a=>[Ms[a].name,()=>{je=wp(je,Bt-1,a),Bt++,wi(!1)}]):[e?["\u518D\u95EF\u4E00\u8F6E",()=>wi()]:["\u91CD\u8BD5\u672C\u5173",()=>wi(!1)]];if(vo("\u4E09\u5173\u8BD5\u70BC\u3000/\u3000"+Bt+" \xB7 "+ln[ms().foe].name+"\u3000/\u3000"+(e?"\u80DC":"\u672A\u901A\u8FC7"),s,"<p>"+r+"</p>",[...o,["\u51B3\u80DC\u6162\u653E",()=>Da(!0)],["\u56DE\u770B\u672C\u5C40",()=>Da(!1)],["\u8FD4\u56DE\u9009\u89D2",Na]]),An.classList.add("run-result"),i)for(let[a,l]of ms().choices.entries()){let c=re("actions").children[a];c.className="charm";let h=document.createElement("span");h.textContent=Ms[l].effect,c.append(h)}}function q0(){gs("score");let n=Ce.result.winner;if(je?.vault)return X0(n);if(je)return NT(n);let e=Pe==="trial";Ta=e?n===1||n===0&&Bt===ac.length:n!==null&&sf[n]>=rv;let t=n===null?"\u5E73\u5C40":e?n===1?"\u95EF\u5173\u5931\u8D25":Ta?"\u4E09\u5173\u5236\u9738":"\u901A\u8FC7\u7B2C "+Bt+" \u5173":Ca(n)+" "+Nn()[n]+(Ta?" \xB7 \u80DC\u51FA":" \xB7 \u62FF\u4E0B\u4E00\u5C40"),i=(s,r)=>'<div class="line"><span>'+r(Ce.actors[0])+"</span><b>"+s+"</b><span>"+r(Ce.actors[1])+"</span></div>";vo(Nn()[0]+"\u3000"+uv()+"\u3000"+Nn()[1]+"\u3000 /\u3000"+(Ce.result.reason==="ko"?"\u51FB\u5012":"\u65F6\u95F4\u5230"),t,i("\u5269\u4F59\u751F\u547D",s=>s.hp)+i("\u4F24\u5BB3",s=>s.stats.damage)+i(De?"\u53CD\u5236":"\u5F39\u53CD",s=>De?s.stats.counters??0:s.stats.parry)+i(De?"\u91CD\u62DB":"\u5FCD\u672F",s=>s.stats.cast)+(qs?'<p class="lesson-result">\u6700\u540E\u53D7\u51FB \xB7 '+qs.damage+" \u70B9\u3000"+qs.tip+"</p>":"")+(Pe==="watch"?'<p class="seed">\u79CD\u5B50 '+Ce.seed+"\u3000\xB7\u3000"+Ca(0)+" \u5BF9 "+Ca(1)+(wn.levels?"\u3000"+wn.levels.map(s=>bi[s].name).join(" / "):"")+"</p>":""),[[Ta?"\u518D\u6765\u4E00\u573A":e?n===null?"\u91CD\u8BD5\u672C\u5173":"\u8FDB\u5165\u4E0B\u4E00\u5173":"\u4E0B\u4E00\u5C40",()=>{!Ta&&(!e||n!==null)&&Bt++,wi(Ta)}],...qs?[["\u56DE\u5230\u53D7\u51FB\u524D\u91CD\u7EC3",W0]]:[],["\u51B3\u80DC\u6162\u653E",()=>Da(!0)],["\u56DE\u770B\u672C\u5C40",()=>Da(!1)],["\u8FD4\u56DE\u9009\u89D2",Na]])}function Da(n){re("trainingBar").hidden=!0,An.close(),gs("replay"),Tn=!0,re("aimMode").hidden=!0,ci=!1,Ar=1,re("commands").hidden=!0,re("stick").hidden=!0,re("replayBar").hidden=!1;for(let e of["frameBack","frameNext","frameTime"])re(e).hidden=!De;re("seek").max=Ni.length,n&&(Ar=.5),re("rate").textContent=Ar+"\xD7",re("play").textContent="\u6682\u505C",Fa(n?Math.max(0,Ni.length-180):0)}function Fa(n){Ce=structuredClone(rf);for(let e=0;e<n;e++)Br(Ce,Ni[e]);re("callout").textContent="",lc=0,De&&vv(Ce.events),ai.resetEffects(),ai.draw(Ce,0,null),fc(),Aa=0,re("seek").value=n}function Y0(n){ci=!0,re("play").textContent="\u7EE7\u7EED",Fa(Math.max(0,Math.min(Ce.tick+n,Ni.length)))}function xv(){Xs=!Xs,re("dummy").ariaPressed=String(Xs),nn(Xs?De?"\u6728\u6869 \xB7 "+ke(Ce.actors[1],tf()).name:"\u6728\u6869\u5F00\u59CB\u6295\u63B7":"\u6728\u6869\u505C\u6B62\u653B\u51FB")}function vv(n){let e=n.find(s=>["parry","vault","block","evade","drop","interrupt","backstab","slam","pierce","through","feint"].includes(s.type));if(e){let s={parry:"\u67B6\u53CD\u6210\u529F",vault:"\u817E\u7A7A\u907F\u5F00",block:"\u6B63\u9762\u683C\u6321",evade:"\u95EA\u73B0\u907F\u5F00",drop:"\u51FB\u843D",interrupt:"\u84C4\u529B\u88AB\u6253\u65AD",backstab:"\u80CC\u523A\u547D\u4E2D",slam:"\u649E\u5899",pierce:"\u7A7F\u8FC7\u63A9\u4F53",through:"\u7A7F\u900F\u547D\u4E2D",feint:"\u64A4\u62DB\u8DC3\u5C04"}[e.type];nn(Nn()[e.seat]+"\u3000"+s);return}let t=n.find(s=>s.type==="miss"),i=n.find(s=>s.type==="hit"&&s.amount);i?nn(Nn()[i.seat]+"\u3000\u547D\u4E2D "+i.amount):t&&t.key==="slash"&&t.kind==="breaker"?nn("\u8DF3\u5288 \xB7 \u843D\u5728\u7A7A\u5730"):t&&nn(Nn()[t.seat]+"\u3000"+{cover:"\u63A9\u4F53\u963B\u6321",range:"\u76EE\u6807\u5728\u8303\u56F4\u5916",angle:"\u65B9\u5411\u504F\u79BB",flight:"\u98DE\u5F39\u843D\u7A7A"}[t.reason])}function kT(){if(Tn&&Ce.result){ci=!0,re("play").textContent="\u91CD\u64AD";return}let n=Tn?Ni[Ce.tick]:wn.controllers.map((i,s)=>{if(i==="human")return Ut.read(Ce,s);if(Pe==="training")return{angle:Math.atan2(Ce.actors[0].x-Ce.actors[1].x,Ce.actors[0].z-Ce.actors[1].z),fire:!De&&Xs&&Ce.tick%55===0,[tf()]:De&&Xs&&!Ce.actors[1].cd[tf()]};if(wn.levels)return go[s]=O1(Ce,s,wn.levels[s],wn.styles[s],go[s]);let r=L0(wn.level);return Ce.tick%r===0&&(go[s]=Kx(Ce,s,wn.level,wn.styles[s])),go[s]});!Tn&&!vn&&Pe!=="training"&&Ni.push(n),Br(Ce,n),Ut.end(Ce),!Tn&&!vn&&De&&Pe==="solo"&&(qs=I1(Ce)??qs);let e=Ce.events,t=Pe==="training"&&De?V1(Ce,e,Jt.value):"";if(Pe==="training"){if(De&&Ce.result)Ce=structuredClone(rf),ai.resetEffects();else if(Ce.result){for(let i of Ce.actors)i.hp=i.maxHp,delete i.comboUntil,delete i.heat,delete i.featherUntil;Ce.result=null,Ce.tick=0}Ce.actors[0].energy=100}De&&(Pe==="training"||Tn)&&vv(e);for(let i of e){ai.burst(i,!cc);let s=ln[i.kind]?.weapon;De?Ic(i):ri(i.type==="swing"?i.kind==="breaker"?"hammer":i.kind==="arcanist"?"lens":"cut":i.source==="blade"?"cut":i.type==="throw"&&s?s.shot:i.type),De&&i.type==="miss"&&!(i.key==="slash"&&i.kind==="breaker")&&i.seat===0&&["solo","trial"].includes(Pe)&&(i.key==="spell"||i.key==="slash"||i.reason==="cover")&&!e.some(r=>r.type==="evade")&&nn({cover:"\u88AB\u63A9\u4F53\u6321\u4F4F",range:"\u8DDD\u79BB\u4E0D\u591F",angle:"\u65B9\u5411\u504F\u4E86"}[i.reason]??"\u843D\u7A7A"),i.type==="key"&&nn("\u5BC6\u94A5\u5165\u624B \xB7 \u80DC\u540E\u53EF\u8FDB\u5BC6\u5BA4"),i.type==="unlock"&&nn("\u91D1\u7EB9\u67F1\u5DF2\u788E \xB7 \u9760\u8FD1\u62FE\u53D6\u5BC6\u94A5"),i.type==="shatter"&&nn("\u51FB\u7834 \xB7 \u56DE\u8840\u5E76\u5F15\u7206"),i.type==="fuse"&&nn("\u7206\u8424\u5F15\u7206"),i.type==="moon"&&nn("\u6708\u843D \xB7 \u95EA\u73B0\u9707\u51FB"),i.type==="purify"&&nn("\u6E05\u6CC9 \xB7 \u6E05\u9664\u98DE\u5F39\uFF0C\u6062\u590D\u751F\u547D"),i.type==="awaken"&&nn("\u5B88\u5173\u8005\u89C9\u9192 \xB7 \u5F39\u5E55\u52A0\u901F"),i.type==="echo"&&nn(Nn()[i.seat]+"\u3000\u8FFD\u51FB \xB7 \u9707\u94F8"),i.type==="break"&&i.source==="nest"&&nn(Nn()[i.seat]+"\u3000\u62C6\u9664\u7EB8\u5DE2"),i.type==="plume"&&nn("\u7EB8\u9E64\u7834\u5370 \xB7 \u8FFD\u52A0\u4F24\u5BB3"),i.type==="recall"&&nn(Nn()[i.seat]+"\u3000"+(ln[i.kind].weapon?.recall??"\u56DE\u5203")),Pe==="training"&&i.seat===0&&i.type===wT[Jt.value]&&B0++,De&&["block","slam","backstab","pierce","feint","interrupt"].includes(i.type)&&nn(Nn()[i.seat]+"\u3000"+{interrupt:"\u6253\u65AD \xB7 \u5730\u9762\u84C4\u529B",block:fi(Ce.actors[i.seat])?"\u683C\u6321\u6210\u529F \xB7 \u53EF\u76FE\u51B2":"\u683C\u6321\u6210\u529F",slam:"\u649E\u5899 \xB7 \u8FFD\u52A0 12",backstab:"\u80CC\u523A \xB7 \u8FFD\u52A0 21",pierce:"\u7A7F\u900F\u63A9\u4F53 \xB7 \u4F24\u5BB3\u8870\u51CF",feint:"\u64A4\u62DB \xB7 \u8DC3\u5C04"}[i.type]),De&&["drop","evade","vault","parry"].includes(i.type)&&nn(Nn()[i.seat]+"\u3000"+{drop:"\u51FB\u843D \xB7 \u7A7A\u4E2D\u62DB\u5F0F\u4E2D\u65AD",evade:"\u95EA\u907F",vault:"\u817E\u7A7A\u907F\u5F00",parry:"\u67B6\u53CD\u6210\u529F"}[i.type]),!De&&i.type==="parry"&&nn(Nn()[i.seat]+"\u3000\u5F39\u53CD \xB7 \u95EA\u6B65\u91CD\u7F6E"),!Zs&&i.type==="ultimate"&&AT(i),i.type==="ultimate"&&nn(Nn()[i.seat]+"\u3000\u5965\u4E49 \xB7 "+ln[i.kind].ult),i.type==="heal"&&i.amount&&nn(Nn()[i.seat]+"\u3000\u6062\u590D "+i.amount),cc||(i.type==="parry"&&(Ws=Math.max(Ws,.044)),i.type==="hit"&&i.amount&&(Ws=Math.max(Ws,i.source==="blade"?.036:i.amount>=18?.042:0)))}if(t&&(nn(t),Ra=1.3),Tn)re("seek").value=Ce.tick,Ce.result&&(ci=!0,re("play").textContent="\u91CD\u64AD");else if(vn&&(Ce.result||Ce.tick>=vn.until))LT();else if(Ce.result){let i=Ce.result.winner;i!==null&&sf[i]++,gs("outro"),Tr=1.1,La(Ce.result.reason==="ko"?"\u51B3\u3000\u80DC":"\u65F6\u3000\u5C3D")}}function tv(){return Tn?Ar:vn||Ys?Er:Pe==="training"?Ea:1}function yv(n){let e=Math.max(0,Math.min(.18,(n-N0)/1e3));if(N0=n,Ot==="ready")Tr-=e,Tr<=0?(Ot="fight",Aa=0,La(""),ri("start"),nn(Pe==="training"?De?av(Ua[Jt.value]?.[3]??"T \u5207\u6362\u6728\u6869\u91CD\u62DB \xB7 R \u91CD\u5F00"):"T \u952E\u5207\u6362\u6728\u6869\u6295\u63B7 \xB7 \u5965\u4E49\u65E0\u9650":["solo","trial"].includes(Pe)?De?Ui?"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u70B9\u6309\u51FA\u62DB":lv():"\u5DE6\u952E\u8FDC\u653B \xB7 \u53F3\u952E\u8FD1\u6218 \xB7 Shift \u5F39\u53CD \xB7 \u7A7A\u683C\u95EA\u6B65":"")):Tr<.55&&La("\u5F00\u3000\u6218");else if(Ot==="fight"||Ot==="replay"&&!ci){let t=Math.max(0,e-Ws);if(Ws=Math.max(0,Ws-e),t>0)for(Aa+=t*tv();Aa>=rn&&(Ot==="fight"||Ot==="replay"&&!ci)&&Ws<=0;)Aa-=rn,kT();fc()}else Ot==="outro"&&(Tr-=e,fc(),Tr<=0&&q0());if(["fight","outro","ready","replay"].includes(Ot)){Ra=Math.max(0,Ra-e),lc>0&&(!Tn||!ci)&&(lc-=e)<=0&&(re("callout").textContent="");let t=!cc&&(Tn||Pe==="watch"||Ot==="outro");ai.draw(Ce,Ot==="replay"&&ci?0:e*tv(),Ut.target(),t,PT(),Ut.route(),Ut.keyboard()&&!Tn&&Ot==="fight"?Ut.aim(Ce,0):null,H0())}requestAnimationFrame(yv)}var re,xo,$n,Cr,Ti,De,ef,F0,Zs,Rr,MT,ac,an,ST,Ua,wT,B0,TT,Jt,U0,nv,tf,iv,Pe,Pn,Ce,Ot,ai,wn,sv,Bt,sf,rv,Ni,rf,N0,Aa,Ws,Tr,lc,ov,Ea,Xs,Ar,Tn,ci,Ta,Ui,cc,nn,Ut,cv,Nn,ET,Ys,vn,qs,Er,$i,Qu,Ra,CT,hc,D0,jx,wr,po,G0,je,ms,Qx,uc,nf,mo,Pa,si,hv,Ia,Ca,uv,fv,k0,An,dv,mv,ev,go,_v=at(()=>{xf();Va();yc();yf();D1();N1();B1();G1();Y1();y0();Q1();Jn();_f();$x();zr();Jx();Ef();Cf();re=n=>document.getElementById(n),xo=n=>[...document.querySelectorAll(n)],$n=new URLSearchParams(location.search),Cr=$n.get("spar"),Ti=Dp($n.get("pack"),Cr),De=Ti===Ss.guild,ef=De?hi.map(n=>Or.find(([e])=>n===e)):Or,F0=n=>ef.map(e=>n[Or.indexOf(e)]),Zs=Ti===Ss.classic,{ids:Rr,colors:MT,route:ac}=Ti,an=Rr.slice(0,2);De&&!Cr&&Rr.includes($n.get("hero"))&&(an[0]=$n.get("hero"));ST=De&&!Cr&&$n.get("lesson")==="breaker";ST&&an.splice(0,2,"breaker","duelist");document.body.dataset.pack=De?"guild":Zs?"classic":"echo";document.body.style.setProperty("--atlas",'url("./'+Ti.atlas+'")');document.title=De?"\u8FC7\u4E24\u62DB Wanna Spar?":Ti.title+" \xB7 Arena";re("storyEntry").hidden=!De;re("storyEntry").href=location.pathname+"?story=snow";re("siteHome").hidden=location.protocol==="file:";re("title").textContent=re("edition").textContent=Ti.title;re("badge").textContent=Ti.badge;re("subtitle").textContent=Ti.subtitle;re("brand").textContent=De?"\u804C\u4E1A\u5BF9\u51B3":Zs?"\u5FCD\u8005\u5BF9\u51B3":"\u672F\u5F0F\u5BF9\u51B3";re("seal").textContent=De?"\u62DB":Ti.title[1];re("previous").textContent=Ti===Ss.echo?"\u8FC7\u4E24\u62DB":"\u8680\u754C";re("previous").href=Ti===Ss.echo?location.pathname+"?pack=guild":location.pathname+"?pack=echo";re("switch").href=Zs?location.pathname+"?pack=guild":location.pathname+"?pack=classic";re("switch").textContent=Zs?"\u8FC7\u4E24\u62DB \u2197":"\u98CE\u5207";re("artsGuide").hidden=Zs||De;re("guildGuide").hidden=!De;re("oldGuide").hidden=De;re("legacyAim").hidden=De;De||(re("aimHelp").textContent="\u540C\u5C4F\u53CC\u4EBA\u548C\u89E6\u63A7\u81EA\u52A8\u671D\u5411\u5BF9\u624B\u3002");De&&(re("supply").textContent="\u6062\u590D 10 \u70B9\u751F\u547D\u3002",re("dummy").textContent="\u6728\u6869\u91CD\u62DB");re("classicGuide").hidden=!Zs;Zs?re("map").options[3].remove():re("map").selectedIndex=3;Ua={jump:["breaker","arcanist","\u8DF3\u5288\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F \xB7 \u6307\u5411\u4FA7\u9762\uFF0C\u91D1\u5708\u8FC7\u534A\u6309 K"],flash:["duelist","arcanist","\u95EA\u73B0\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F\uFF0C\u91D1\u5708\u5408\u62E2\u524D\u6309\u7A7A\u683C"],parry:["duelist","duelist","\u67B6\u53CD\u63A5\u7A81\u523A","T \u5F00\u542F\u7A81\u523A\uFF0C\u770B\u89C1\u76F4\u7EBF\u6309 K"],pierce:["ranger","duelist","\u7A7F\u6797\u7BAD\u7834\u63A9\u4F53","\u7784\u51C6\u6728\u6869\u6309 Q \u7A7F\u900F\u63A9\u4F53\uFF0C\u518D\u7528 J \u5BF9\u6BD4"],flank:["shade","warden","\u7A7F\u5F71\u7834\u76FE","T \u4E3E\u76FE \xB7 \u6307\u5411\u76FE\u540E\u6309 K \xB7 \u56DE\u8EAB\u7784\u51C6\u6309 Q"],block:["warden","ranger","\u683C\u6321\u53CD\u51B2","T \u653E\u7BAD \xB7 \u9762\u5411\u5C04\u624B\u6309 K \xB7 \u6321\u4F4F\u63A5 Q"],wall:["warden","shade","\u649E\u5899\u8FFD\u51FB","\u7784\u51C6\u6728\u6869\u6309 Q \u649E\u5899\uFF0C\u89C2\u5BDF\u8FFD\u52A0\u4F24\u5BB3"]},wT={jump:"vault",flash:"evade",parry:"parry",pierce:"through",flank:"backstab",block:"reprisal",wall:"slam"},B0=0,TT={duelist:"\u5148\u9A97\u51FA\u67B6\u53CD\uFF0C\u518D\u8FDB\u653B\u3002\u5730\u9762\u6280\u548C\u65A5\u73AF\u53EF\u4EE5\u76F4\u63A5\u7834\u62DB\u3002",breaker:"\u88C2\u5730\u9501\u4F4F\u671D\u5411\u3002\u7ED5\u5230\u8EAB\u540E\uFF0C\u7559\u610F\u8DF3\u5288\u843D\u70B9\u3002",arcanist:"\u8D70\u51FA\u843D\u661F\u5708\uFF0C\u7B49\u65A5\u73AF\u4EA4\u6389\u518D\u8FD1\u8EAB\u3002",ranger:"\u7EFF\u7EBF\u4EAE\u8D77\u5C31\u6A2A\u79FB\u3002\u4E00\u5C42\u63A9\u4F53\u6321\u4E0D\u4F4F\u7A7F\u6797\u7BAD\u3002",shade:"\u7EA2\u5708\u662F\u7A7F\u5F71\u843D\u70B9\u3002\u8F6C\u8EAB\u76EF\u4F4F\u523A\u5BA2\uFF0C\u522B\u5BF9\u7740\u539F\u5730\u6325\u7A7A\u3002",warden:"\u84DD\u6247\u9762\u53EA\u80FD\u62A4\u6B63\u9762\u3002\u7ED5\u5230\u76FE\u540E\u6216\u7528\u5730\u9762\u6280\u3002"},Jt=re("lesson");if(De)for(let[n,e]of Object.entries(Ua))Jt.add(new Option(e[2],n));U0=$n.get("drill"),nv=De&&!Cr&&Object.hasOwn(Ua,U0);nv&&(Jt.value=U0,an.splice(0,2,...Ua[U0].slice(0,2)));Jt.onchange=()=>{Jt.value&&(an.splice(0,2,...Ua[Jt.value].slice(0,2)),re("map").selectedIndex=3,Pn=0),xs()};tf=()=>Jt.value==="flank"?"slash":"spell",iv=De&&!Cr&&["short","classic","rogue"].includes($n.get("run")),Pe=nv?"training":iv?"trial":"solo",Pn=0,Ot="home",sv=xo("[data-mode]"),Bt=1,sf=[0,0],rv=2,Ni=[],N0=0,Aa=0,Ws=0,Tr=0,lc=0,Ea=1,Xs=!1,Ar=1,Tn=!1,ci=!1,Ta=!1,Ui=matchMedia("(pointer:coarse)").matches,cc=matchMedia("(prefers-reduced-motion: reduce)").matches,nn=n=>{re("callout").textContent=n,lc=1.3},Ut=Rc(()=>Ot==="fight"||Ot==="ready",()=>Pe,{target:(...n)=>ai.target(...n)},nn,De,()=>Ot==="home",Ui);for(let n of re("inputMode").querySelectorAll("button"))n.onclick=()=>{if(Ot==="home"){if(Ut.changeMovement(n.dataset.control),$n.has("control")){$n.delete("control");let e=new URL(location.href);e.searchParams.delete("control"),history.replaceState(history.state,"",e)}xs()}};cv=xo(".cutin");Nn=()=>an.map(n=>ln[n].name),ET=De?q1():null,Ys=!1,vn=null,qs=null,Er=.5,$i=re("preview"),Qu=null,Ra=0;re("skillBook").hidden=!De;re("skillBook").onclick=()=>V0();re("description").onclick=n=>{let e=n.target.closest("[data-skill]");e&&V0(e.dataset.skill)};CT=["rush","kite","counter"];re("rogueMode").hidden=!De;hc=iv&&$n.get("run")==="rogue",D0=$n.get("seed"),jx=hc&&/^\d{1,10}$/.test(D0)&&Number(D0)<=4294967295?Number(D0):null,wr=()=>De&&Pe==="trial",po=()=>wr()&&hc,G0=n=>ao[Math.min(ao.length-1,si.selectedIndex+(po()?0:n-1))],ms=()=>je?.stages[Bt-1],Qx=()=>ms()?.map??Bt-1,uc=()=>_c(je).map(n=>Ms[n].name).join(" \xB7 "),nf=[re("blueBot"),re("redBot")];for(let[n,e]of nf.entries()){e.add(new Option((n?"\u8D64 \xB7 ":"\u9752 \xB7 ")+"\u81EA\u52A8","auto"));for(let[t,i]of Object.entries(ju))e.add(new Option((n?"\u8D64 \xB7 ":"\u9752 \xB7 ")+i.name,t));e.onchange=xs}Pa=re("blueLevel"),si=re("level");if(De){si.replaceChildren();for(let t of ao)Pa.add(new Option("\u9752 \xB7 "+bi[t].name,t)),si.add(new Option(bi[t].name,t));Pa.value="1";let n=$n.get("level"),e=$n.get("tier");Cr?si.value="1":(si.value=$l,/^[1-6]$/.test(n)?si.value=ao[Number(n)-1]:/^[012]$/.test(e)&&(si.value=e))}hv=()=>[Number(Pa.value),Number(si.value)],Ia=!1;for(let n of[Pa,si])n.onchange=()=>{Ia=!1,xs()};if(Cr){let[n,e,t,i,s,r]=Cr.split(",");if(Object.hasOwn(ju,n)&&Object.hasOwn(ju,e)&&Rr.includes(t)&&Rr.includes(i)&&/^[0-3]$/.test(s)&&Number(s)<re("map").options.length&&/^\d{1,10}$/.test(r)&&Number(r)<=4294967295){Pe="watch",an[0]=t,an[1]=i,nf[0].value=n,nf[1].value=e,re("map").selectedIndex=Number(s),re("format").selectedIndex=0,mo=Number(r);let o=$n.get("tiers");De&&/^[0-5],[0-5]$/.test(o)?[Pa.value,si.value]=o.split(","):De&&(Ia=!0)}}Ca=n=>Pe==="watch"?n?"\u8D64\u5E2D":"\u9752\u5E2D":n?Pe==="training"?"\u6728\u6869":Pe==="local"?"P2":ms()?.boss?"\u9996\u9886":"\u7535\u8111":"P1",uv=()=>sf.join(" \u2236 "),fv=xo(".keys"),k0=xo(".fighter"),An=re("panel"),dv=[["\u5355\u4EBA","WASD"],["\u53CC\u4EBA \xB7 \u9752","WASD"],["\u53CC\u4EBA \xB7 \u8D64","\u65B9\u5411\u952E"]];re("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u8FDC / \u8FD1 / \u53CD</b><b>\u95EA\u6B65</b><b>\u672F / \u5965\u4E49 / \u7279\u6280</b></div>'+dv.map(([n,e],t)=>'<div class="line"><small>'+n+" "+e+"</small><b>"+Ci[t].slice(0,3).join(" ")+"</b><b>"+Lo(Ci[t][3])+"</b><b>"+Ci[t].slice(4).join(" ")+"</b></div>").join("")+"<p>\u5355\u4EBA\u8FD8\u53EF\u7528\u5DE6\u952E\u8FDC\u653B\u3001\u53F3\u952E\u8FD1\u6218\u3001\u5DE6 Shift \u5F39\u53CD\u3002</p>";De&&(re("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u666E\u653B / \u804C\u4E1A\u6280</b><b>\u91CD\u62DB</b><b>\u95EA\u73B0</b></div>'+dv.map(([n,e],t)=>{let[i,s,r,o]=t===0?Cc.wasd:F0(Ci[t]).map(Lo);return'<div class="line"><small>'+n+" "+e+"</small><b>"+i+" / "+s+"</b><b>"+r+"</b><b>"+o+"</b></div>"}).join("")+'<div class="line"><small>\u5355\u4EBA \u53F3\u952E\u79FB\u52A8</small><b>\u5DE6\u952E / Q</b><b>E</b><b>\u7A7A\u683C</b></div><p>WASD \u7EAF\u952E\u76D8\u6A21\u5F0F\u4E0B\uFF0C\u4E24\u952E\u7EC4\u5408\u8D70\u659C\u7EBF\u3002\u505C\u6B65\u4FDD\u7559\u671D\u5411\uFF0C\u6309\u4F4F J \u8FDE\u7EED\u666E\u653B\u3002\u8DF3\u5288\u3001\u7A7F\u5F71\u3001\u843D\u661F\u6309\u4F4F\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002\u53F3\u952E\u70B9\u5730\u6A21\u5F0F\u7528\u9F20\u6807\u7784\u51C6\uFF0C\u53F3\u952E\u6539\u8DEF\uFF0CS \u505C\u6B65\uFF0C\u6309\u4F4F\u5DE6\u952E\u8FDE\u7EED\u666E\u653B\u3002</p>');for(let n of Rr){let e=document.createElement("button");e.className="card",e.style=O0(n),e.innerHTML="<em></em><strong>"+ln[n].name+"</strong><small>"+ln[n].title+"</small>",e.onclick=()=>{Jt.value="",an[Pn]=n,xs(),ri("tap")},re("cards").append(e)}sv.forEach(n=>n.onclick=()=>{hc=n.id==="rogueMode",Pe=n.dataset.mode,Bt=1,xs(),ri("tap")});re("mentor").onclick=()=>{an.splice(0,2,"breaker","duelist"),Pn=0,xs(),Ys=!0,Er=.5,Ts(tr),wi()};re("assistPace").onclick=()=>{Er=Er===1?.5:1,re("assistPace").textContent=Er+"\xD7"};re("exitRetry").onclick=()=>gv();re("start").onclick=()=>{Ys=!1,Er=1,Ts(tr),wi()};re("guide").onclick=()=>re("book").showModal();xo(".close,.closeBook").forEach(n=>n.onclick=()=>re("book").close());mv=j1(n=>{ov=n,ai?.setQuality(n)});re("dev").onclick=()=>mv.open();re("sound").onclick=()=>{Ts(!tr),re("sound").textContent=tr?"\u97F3\u6548 \u5F00":"\u97F3\u6548 \u5173",ri("tap")};re("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{re("hint").textContent="\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"}};re("pause").onclick=ka;An.addEventListener("keydown",n=>{if(!An.classList.contains("vault-result")||!["ArrowLeft","ArrowRight"].includes(n.key))return;let e=An.querySelectorAll(".door");e.length===2&&(n.preventDefault(),e[n.key==="ArrowRight"?1:0].focus())});An.oncancel=n=>{n.preventDefault(),Ot==="pause"&&ka()};re("frameBack").onclick=()=>Y0(-1);re("frameNext").onclick=()=>Y0(1);re("seek").oninput=n=>{ci=!0,re("play").textContent="\u7EE7\u7EED",Fa(+n.target.value)};re("leave").onclick=()=>{Tn=!1,Fa(Ni.length),q0()};re("play").onclick=()=>{Ce.result&&(Fa(0),ci=!0),ci=!ci,re("play").textContent=ci?"\u7EE7\u7EED":"\u6682\u505C"};re("rate").onclick=()=>{Ar=Ar===2?.5:Ar*2,re("rate").textContent=Ar+"\xD7"};window.addEventListener("keydown",n=>{if(Ot==="home"&&Ut.keyboard()&&!n.repeat&&!n.metaKey&&!n.altKey&&!n.ctrlKey&&!document.querySelector("dialog[open]")&&n.target?.tagName!=="SELECT"){let e=Number(n.code.match(/^Digit([1-6])$/)?.[1]);if(e){xo(".card")[e-1].click(),re("start").focus();return}if(n.code==="Enter"&&n.target===document.body){n.preventDefault(),re("start").click();return}}if(!(n.repeat||re("book").open||n.target===$i&&n.code!=="Escape")){if(De&&Ot==="replay"&&["ArrowRight","ArrowLeft"].includes(n.code)){n.preventDefault(),Y0(n.code==="ArrowRight"?1:-1);return}n.code==="Escape"&&["ready","fight"].includes(Ot)&&(n.preventDefault(),ka()),n.code==="KeyR"&&Pe==="training"&&Ot==="fight"&&wi(),n.code==="KeyT"&&Ot==="fight"&&Pe==="training"&&xv()}});addEventListener("blur",()=>{Ut.clear(),Ot==="fight"&&Pe!=="watch"&&ka()});document.addEventListener("visibilitychange",()=>{document.hidden&&ka()});re("dummy").onclick=xv;re("pace").onclick=()=>{Ea=Ea===1?.5:Ea===.5?.25:1,re("pace").textContent=Ea+"\xD7"};re("reset").onclick=()=>wi();$i.onchange=()=>$i.blur();go=[{},{}];De&&$n.has("control")&&Ut.changeMovement($n.get("control"),!1);xs();requestAnimationFrame(yv)});var Z0=new URLSearchParams(location.search).get("story");Z0==="snow"||Z0==="ink"?Promise.resolve().then(()=>(R1(),C1)).then(({run:n})=>n(Z0)):Promise.resolve().then(()=>(_v(),FT));
