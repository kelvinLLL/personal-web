var xx=Object.defineProperty;var ct=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var yx=(n,e)=>{for(var t in e)xx(n,t,{get:e[t],enumerable:!0})};function A0(n,e,t,i,s,r,o){if(!e?.length)return;let a=Math.min(t,e.length),l=h=>{let d=e[h][0],u=h/Math.max(e.length-1,90);return[i-s*u,r+37*d.z+12*(d.x+2.55)-31*d.height+5*Math.sin(u*13)]},c=n.createLinearGradient(0,300,0,540);c.addColorStop(0,o?"#a434208c":"#163233a1"),c.addColorStop(1,"#73635100"),n.beginPath(),n.moveTo(i,548);for(let h=0;h<a;h++)n.lineTo(...l(h));n.lineTo(l(a-1)[0],548),n.fillStyle=c,n.fill(),n.lineCap="round";for(let h=1;h<a;h++){let d=e[h][0],[u,f]=l(h),[g,x]=l(h-1),p=d.dash>0||Math.abs(x-f)>42;for(let m=0;m<11;m++){if(p&&m%3===0)continue;let v=T=>Math.sin(T*.25+m)*1.45+(m-5)*(p?4.4:1.16);n.beginPath(),n.moveTo(g,x+v(h-1)),n.lineTo(u,f+v(h)),n.lineWidth=p?1:1+(1-Math.abs(m-5)/6)*3,n.strokeStyle=o?"#9c2a1b9c":"#172d30a1",n.stroke()}if(p||d.action?.age===1){n.fillStyle=o?"#aa291b9a":"#19262989";for(let m=0;m<13;m++)n.beginPath(),n.arc(u+25*Math.cos(m*7),f+35*Math.sin(m*33),.6+m%4,0,2*Math.PI),n.fill()}}}function Bu(n,e,t,i){n.save(),n.fillStyle="#f8e6bacc",n.fillRect(222,261,1156,296);for(let s of[252,554]){let r=n.createLinearGradient(0,s,0,s+16);r.addColorStop(0,"#261814"),r.addColorStop(.4,"#b97130"),r.addColorStop(1,"#301911"),n.fillStyle=r,n.fillRect(198,s,1204,16);for(let o of[209,1377])n.fillStyle="#c49657",n.fillRect(o,s,15,16)}n.beginPath(),n.rect(222,268,1156,286),n.clip(),n.fillStyle="#c2432590",n.beginPath(),n.arc(1058,345,48,0,2*Math.PI),n.fill(),A0(n,e,i,1300,965,386,!1),A0(n,t,i,1300,965,437,!0),n.restore()}function E0(n,e,t,i){let s=document.createElement("canvas");s.width=1600,s.height=620,s.setAttribute("aria-label","\u4EE5\u672C\u5C40\u52A8\u4F5C\u7ED8\u6210\u7684\u5C71\u6C34\u624B\u5377");let r=s.getContext("2d");r.fillStyle="#e1b879",r.fillRect(0,0,1600,620),r.fillStyle="#ffecc3",r.fillRect(19,19,1562,582),r.lineWidth=2,r.strokeStyle="#9e7755",r.strokeRect(34,34,1532,552),r.save(),r.translate(-37,-203),r.scale(1.05,1.21),Bu(r,n,t?e:null,1/0),r.restore(),r.save(),r.beginPath(),r.rect(196,124,1134,338),r.clip();for(let o=0;o<5;o++){r.fillStyle=["#284e5620","#48726f38","#18373b33","#3b484036","#1a373857"][o],r.beginPath(),r.moveTo(195,470);for(let a=0;a<=1140;a+=3){let l=180*Math.sin(a/1140*Math.PI),c=240+40*o+l+Math.cos(a*.023+o*3)*21+Math.sin(a*.048+o)*7+Math.cos(a*1.33)*3;r.lineTo(a+195,c)}r.lineTo(1335,470),r.fill()}return i?.(r,t?e:n),r.restore(),r.fillStyle="#301a12",r.font='bold 61px "Kaiti SC",serif',r.fillText(t?"\u4ECA\u4EBA\u7EED":"\u534A\u5E45\u65E7\u753B",106,90),r.font='26px "Songti SC",serif',r.fillText("\u957F\u5B89\u591C\u8BDD\u3000\xB7\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB",1125,82),r.font='bold 30px "Kaiti SC",serif',r.fillText(t?"\u58A8\u7EBF\u4E3A\u521D\u89C1\uFF0C\u6731\u7EBF\u4E3A\u91CD\u9022\u3002":"\u7559\u4E00\u534A\uFF0C\u7ED9\u8BB0\u4E0D\u5F97\u7684\u90A3\u4E2A\u4EBA\u3002",154,545),r.fillStyle="#9c2c1a",r.fillRect(1407,488,65,75),r.fillStyle="#fff1ce",r.font='bold 30px "Kaiti SC",serif',r.fillText("\u8FC7",1425,522),r.fillText("\u62DB",1425,552),s}var zu=ct(()=>{});function Un(n,e){n.x=Math.min(un[0]-e,Math.max(e-un[0],n.x)),n.z=Math.min(un[1]-e,Math.max(e-un[1],n.z))}function C0(n,e,t=0){let i=Math.sin(e),s=Math.cos(e),r=Math.abs(i)<1e-9?1/0:((i>0?1:-1)*(un[0]-t)-n.x)/i,o=Math.abs(s)<1e-9?1/0:((s>0?1:-1)*(un[1]-t)-n.z)/s;return Math.max(0,Math.min(r,o))}function Tr(n,e,t,i){let s=t.x-n.x,r=t.z-n.z,o=Math.sin(e),a=Math.cos(e),l=s*o+r*a,c=s*a-r*o,h=i*i-c*c;if(h<=0)return 1/0;let d=Math.sqrt(h);return l+d<=1e-8?1/0:Math.max(0,l-d)}function ms(n,e,t,i,s=0,r){let o=Math.min(i,C0(e,t,s));for(let a of n.obstacles)a.hp&&a!==r&&(o=Math.min(o,Tr(e,t,a,a.r+s)));return o}function mn(n,e,t,i){return an(e,t,ms(n,e,t,i,.48))}function Qt(n,e,t){let i=Ge(e,t);return ms(n,e,ht(e,t),i,0,t)<i-1e-7}function gs(n,e,t,i,s,r,o=!1){let a={key:i,angle:s,wind:t.wind,recovery:t.recovery,age:0};if(t.retreat)a.from={x:e.x,z:e.z},a.landing=mn(n,e,s+Math.PI,t.retreat);else if(t.shape==="cross")o&&(a.manual=!0),a.landing=mn(n,e,s,Math.min(t.reach,Math.max(0,r)+(o?0:t.beyond)));else if(t.range){if(a.target=an(e,s,Math.min(t.range,Math.max(0,r))),Un(a.target,.48),t.shape==="jump"){for(let l of n.obstacles)if(l.hp&&Ge(a.target,l)<l.r+.48){let c=Ge(a.target,l)<1e-7?ht(l,e):ht(l,a.target),h=an(l,c,l.r+.48);Ge(e,h)>t.range&&(h=an(l,ht(l,e),l.r+.48)),a.target=h,Un(h,.48)}}a.from={x:e.x,z:e.z}}return a}function Ar(n,e,t,i,s,r,o=-1,a=null){let l=C0(e,t),c=Math.min(i,l),h=[];for(let[f,g]of n.obstacles.entries()){if(!g.hp||f===o)continue;let x=Tr(e,t,g,g.r+s);x<=c&&h.push({t:x,cover:f})}if(a){let f=Tr(e,t,a,Ai);f<=c&&h.push({t:f,actor:a.seat})}h.sort((f,g)=>f.t-g.t);let d=r&&h[0]?.cover!=null?h.shift():null,u=h[0];return{penetrated:d,end:u,length:u?.t??c,edge:l<=i}}function Ea(n,e,t,i,s){let r=an(e,t,Dn),o=Ar(n,r,t,i.reach-Dn,Vu(i),i.pierce,-1,s),a=o.length+Dn;return{...o,length:a,steps:Math.max(0,Math.ceil(o.length/((i.speed??15)*St))-1)}}var un,St,Nn,Dn,Ai,Ge,ht,an,Vu,kn=ct(()=>{un=[12.9,7.2],St=.02,Nn=5,Dn=.42,Ai=.86,Ge=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),ht=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),an=(n,e,t)=>({x:n.x+Math.sin(e)*t,z:n.z+Math.cos(e)*t});Vu=n=>n.pierce?.38:.29});function P0(n,e,t){let i=t&1?1:-1;return e.mobs.map((s,r)=>{let o=s==="lantern"?3.6:-1,a=i*(r?-1:1)*(s==="fuse"?2.1:3.5),c=[{x:o,z:a},{x:6,z:a},{x:r?5:-3,z:i*(r?-1:1)*4.7},{x:r?9:-6,z:i*5}].find(d=>n.obstacles.every(u=>Ge(d,u)>u.r+.75)),h=s==="fuse"?12:22;return{...c,id:r,kind:s,hp:h,maxHp:h,ready:s==="fuse"?36:e.hard?192:92,until:0,angle:0,hurt:0}})}function Ca(n,e){n.hp<=0||(n.hp=Math.max(0,n.hp-e),n.hurt=7)}function Gu(n,e,t,i){for(let s of n){let r=1<<s.id;!s.hp||e.grazed&r||Tr(e,t,s,.55+e.r)>i||(e.grazed=(e.grazed??0)|r,Ca(s,e.damage))}}function R0(n,e,t,i,s){let[r,o]=n.actors,a=t?3.4:fo,l=c=>Ge(c,e)<=a&&!Qt(n,e,c)&&!c.dash&&!c.height;if(t?(n.vault.kills++,s(n,r,10)):l(r)&&(i[0]+=12),l(o)){let c=t?22:16;i[1]+=c,t&&(r.stats.damage+=c)}n.events.push({type:t?"shatter":"fuse",seat:t?0:1,kind:t?r.kind:o.kind,x:e.x,z:e.z,r:a}),n.vault.rings.push({x:e.x,z:e.z,r:a,won:t,until:n.tick+19}),e.hp=0}function I0(n,e,t,i){let s=n.actors[0],r=n.vault;r.rings=r.rings.filter(o=>o.until>n.tick);for(let o of r.mobs){if(!o.hp){R0(n,o,!0,e,t);continue}if(o.hurt&&o.hurt--,o.until){if(n.tick<o.until)continue;o.kind==="fuse"?R0(n,o,!1,e,t):(i(n,o,1,o.angle,8.5,7),o.until=0,o.ready=n.tick+143);continue}if(n.tick<o.ready)continue;o.angle=ht(o,s);let a=Ge(o,s);if(o.kind==="fuse"){if(a<2.05&&!Qt(n,o,s)){o.until=n.tick+53;continue}let l=mn(n,o,o.angle,.072),c=Ge(o,l)<.02?mn(n,o,o.angle+(o.id?1:-1)*1.55,.072):l;Object.assign(o,c)}else{if(Qt(n,o,s)){let l=mn(n,o,o.angle+(o.z>0?1:-1)*1.3,.05);if(!r.fountain||Ge(l,r.fountain)>2.35){Object.assign(o,l);continue}}o.until=n.tick+48}}r.mobs=r.mobs.filter(o=>o.hp>0)}var fo,ec,Ra=ct(()=>{kn();fo=2.55,ec={fuse:"\u7206\u8424",lantern:"\u706F\u7075"}});function ke(n,e=n.action?.key){return bt[n.kind]?.skills[e]}function Ji(n,e){return Math.cos(ht(n,e)-n.angle)<-.5}function oi(n,e){let t=ke(n);return t?.shape==="shield"&&n.action.age<t.wind&&Math.cos(n.action.angle-e)>=Math.cos(t.arc)}function ai(n){let e=ke(n),t=n.action;if(e?.pierce&&t.age<e.wind/2&&!n.cd.slash)return"slash";if(e?.shape==="shield"&&t.blocked&&!n.cd.spell)return"spell"}function Hu(n,e=0){let t=n.action,i=ke(n),s=(t?.age??0)+e;return n.stun>e*St||n.dash>e*St?0:!t||s>=t.wind+t.recovery?1:i.shape==="target"&&s>=9?.86:s>=i.wind?.48:i.shape==="jump"||i.retreat||i.shape==="cross"?0:.26}function qs(n){return!n.stun&&!n.dash&&!n.cd.dash&&(!n.action||n.action.age>n.action.wind)}function Fn(n,e,t,i,s=0){let r=Ge(n,i),o=ht(n,i)-e.angle;switch(t.shape){case"target":case"jump":return Ge(e.target,i)<=t.reach+s;case"arc":return r<=t.reach+s&&Math.cos(o)>=Math.cos(t.arc);case"line":return r*Math.cos(o)>=0&&r*Math.cos(o)<=t.reach+s&&Math.abs(r*Math.sin(o))<=t.width+s;default:return r<=t.reach+s}}function L0({event:n,hit:e,smash:t,idOf:i}){function s(u,f,g){f.stats.counters=(f.stats.counters??0)+1,n(u,g,f)}function r(u,f,g,x,p){let m=p??["dash","slash","spell","fire"].find(b=>g[b]&&!f.cd[b]);if(!m)return;let v=ke(f,m),T=g.aimPoints?.[m];T&&(f.angle=ht(f,T));let _=f.angle;if(f.cd[m]=v.cooldown/50,m==="dash"){f.action=null;let b=g.dashAngle??(g.x||g.z?Math.atan2(g.x||0,g.z||0):_),w=mn(u,f,b,v.reach);n(u,"dash",f,f,1,{angle:b,length:Ge(f,w)}),f.departure={x:f.x,z:f.z,tick:u.tick},f.dir=b,Object.assign(f,w),f.kx=f.kz=0,f.dash=v.recovery/50;return}let S=f.action=gs(u,f,v,m,_,T?Ge(f,T):g.distance??x,g.manual);p==="spell"&&(S.reprisal=!0),v.shape==="guard"&&(f.guard=v.wind/50,n(u,"ward",f)),m==="spell"&&f.stats.cast++,n(u,{fire:"throw",slash:"slash",spell:"cast"}[m],f,f,1,{action:m,reprisal:!!S.reprisal})}function o(u,f,g,x){for(let w of ri)f.cd[w]=Math.max(0,Math.round(f.cd[w]*50-1)/50);for(let w of["dash","guard","hit","stun"])f[w]=Math.max(0,Math.round(f[w]*50-1)/50);f.cd.dash||delete f.departure,f.action&&++f.action.age>=f.action.wind+f.action.recovery&&(f.action=null);let p=ai(f);g.dash&&qs(f)&&f.action?(Number.isFinite(g.angle)&&(f.angle=g.angle),r(u,f,g,x,"dash")):p&&g[p]&&!f.stun?(p==="slash"&&n(u,"feint",f),Number.isFinite(g.angle)&&(f.angle=g.angle),r(u,f,g,x,p)):!f.action&&!f.dash&&!f.stun&&(Number.isFinite(g.angle)&&(f.angle=g.angle),r(u,f,g,x));let m=f.action,v=ke(f);if(f.height=0,(v?.shape==="jump"||v?.retreat)&&m.age>=Nn-1&&m.age<=m.wind){let w=(m.age-Nn+1)/(m.wind-Nn+1),y=m.landing??m.target;f.x=m.from.x+(y.x-m.from.x)*w,f.z=m.from.z+(y.z-m.from.z)*w,f.height=m.age===m.wind?0:(v.retreat?1.25:2.15)*Math.sin(Math.PI*w),f.kx=f.kz=f.vx=f.vz=0;return}let T=g.x||0,_=g.z||0,S=Hu(f),b=bt[f.kind].speed*S/Math.max(1,Math.hypot(T,_));f.vx=T*b+f.kx,f.vz=_*b+f.kz,f.kx*=.78,f.kz*=.78,f.x+=f.vx/50,f.z+=f.vz/50,Un(f,.48)}function a(u,f,g){return!f.dash&&(!f.height||g.air)?!1:(s(u,f,f.dash?"evade":"vault"),!0)}function l(u,f){f.stats.parry++,f.guard=0,f.action=null,s(u,f,"parry")}function c(u,f,g){return oi(f,g)?(f.action.blocked=!0,s(u,f,"block"),!0):!1}function h(u,f,g,x,p,m,v){if(["guard","shield","cross"].includes(p.shape))return;if(p.shape==="bolt"){let w=x.angle,y=p.speed??15;n(u,"loose",f,f,1,{action:x.key,heavy:!!p.pierce}),u.shots.push({...an(f,w,Dn),seat:f.seat,kind:p.speed?"arrow":"ray",id:i(u),vx:Math.sin(w)*y,vz:Math.cos(w)*y,r:Vu(p),remaining:p.reach-Dn,...p.pierce?{pierce:!0}:{},damage:p.damage});return}let T=x.target??f;n(u,"swing",f,T,p.reach,{action:x.key,angle:x.angle});let _=Fn(f,x,p,g),S=_&&(x.target||!Qt(u,f,g)),b=!1;if(u.vault&&f.seat===0)for(let w of u.vault.mobs)Fn(f,x,p,w,.32)&&(x.target||!Qt(u,f,w))&&(Ca(w,p.damage),b=!0);if(!S&&!b&&n(u,"miss",f,g,1,{reason:_?"cover":Ge(T,g)>p.reach?"range":"angle",key:x.key}),!S&&g.departure&&(g.dash||x.target&&g.departure.tick>=u.tick-x.age)&&Fn(f,x,p,g.departure)&&(x.target||!Qt(u,f,g.departure))&&s(u,g,"evade"),S&&!a(u,g,p)){if(!p.ground&&p.shape!=="circle"&&c(u,g,ht(g,f))){x.stopped=!0;return}if(g.guard&&!p.ground&&p.shape!=="circle"){l(u,g);let w=ke(g,"slash");Ge(f,g)<=w.reach&&e(u,g,f,w.damage,ht(g,f),10,m,"riposte"),f.stun=.28}else{let w=p.shape==="circle",y=w&&g.height>0;y&&(g.action=null,g.height=0,g.stun=.36,s(u,f,"drop"));let A=p.back&&(x.flank||Ji(g,f));A&&n(u,"backstab",f,g),x.reprisal&&n(u,"reprisal",f,g);let P=!1;if(p.shove){ke(g)?.ground&&g.action.age<g.action.wind&&(g.action=null,s(u,f,"interrupt"));let U=ht(f,g),O=mn(u,g,U,p.shove);P=Ge(g,O)<p.shove-.025,x.stopAt=Math.max(0,Ge(f,O)-1.12),v.push([g,O]),P&&n(u,"slam",f,O)}e(u,f,g,p.damage+(y?8:0)+(A?p.back:0)+(P?p.wall:0),ht(T,g),p.shove?0:w?27:p.ground?14:5,m,p.shape)}}}function d(u,f){for(let p of u.actors)if(ke(p)?.back&&p.action.age===0){let m=u.actors[1-p.seat];p.action.flank=Ji(m,p)&&Ge(p,m)<=ke(p).reach}let g=u.actors.filter(p=>p.action&&p.action.age===p.action.wind),x=[];for(let p of g)h(u,p,u.actors[1-p.seat],p.action,ke(p),f,x);for(let p of g){let m=p.action,v=ke(p);v?.shape==="cross"?(n(u,"cross",p,p,1,{end:m.landing}),Object.assign(p,m.landing)):v?.shove&&!m.stopped&&!p.stun&&!x.some(([T])=>T===p)&&x.push([p,mn(u,p,m.angle,Math.min(m.stopAt??v.travel,v.travel))])}for(let p of g)ke(p)?.shape==="cross"&&!p.action.manual&&(p.angle=ht(p,u.actors[1-p.seat]),p.action.angle=p.angle);for(let p of g){let m=ke(p);if(!(!m||["bolt","guard","shield","cross"].includes(m.shape)))for(let v of u.obstacles)v.hp&&Fn(p,p.action,m,v,v.r*.7)&&(p.action.target||!Qt(u,p,v))&&t(u,p,v,m.damage)}for(let p of g){let m=ke(p);m?.travel&&!m.shove&&!p.stun&&Object.assign(p,mn(u,p,p.action.angle,m.travel))}for(let[p,m]of x)Object.assign(p,m);for(let p of u.shots){let m=u.actors[p.seat],v=u.actors[1-p.seat],T=Math.atan2(p.vx,p.vz),_=Math.min(p.remaining,Math.hypot(p.vx,p.vz)*St),S=Ar(u,p,T,_,p.r,p.pierce,p.passed,v);if(S.penetrated&&(u.vault&&p.seat===0&&Gu(u.vault.mobs,p,T,S.penetrated.t),p.passed=S.penetrated.cover,p.pierce=!1,t(u,m,u.obstacles[p.passed],p.damage),p.damage-=9,n(u,"pierce",m,an(p,T,S.penetrated.t))),u.vault&&p.seat===0&&Gu(u.vault.mobs,p,T,S.length),Object.assign(p,an(p,T,S.length)),p.remaining=S.edge?0:p.remaining-S.length,p.passed!=null&&Ge(p,u.obstacles[p.passed])>=u.obstacles[p.passed].r+p.r&&delete p.passed,S.end?.cover!=null){t(u,m,u.obstacles[S.end.cover],p.damage),n(u,"miss",m,p,1,{reason:"cover"}),p.remaining=0;continue}if(!S.end){p.remaining<=1e-8&&n(u,"miss",m,p,1,{reason:"flight"});continue}if(v.dash){s(u,v,"evade"),p.remaining=0;continue}if(c(u,v,T+Math.PI)){p.remaining=0;continue}if(v.guard){l(u,v),p.seat=v.seat,p.damage+=7,p.remaining=1044*St;let b=ht(p,m);p.vx=Math.sin(b)*18,p.vz=Math.cos(b)*18}else{if(p.kind==="orb"&&v.seat===0){if(v.lastOrbWave===p.wave){p.remaining=0;continue}v.lastOrbWave=p.wave}p.pierce===!1&&n(u,"through",m,v),e(u,m,v,p.damage,T,5,f,"bolt"),p.remaining=0}}u.shots=u.shots.filter(p=>p.remaining>1e-8)}return{move:o,resolve:d}}var gn,po,bt,ri,qn=ct(()=>{Ra();kn();gn=(n,e,t,i,s,r,o,a={})=>({name:n,shape:e,wind:t,recovery:i,cooldown:s,damage:r,reach:o,...a}),po=gn("\u95EA\u73B0","flash",0,8,230,0,4.4),bt={duelist:{name:"\u5251\u58EB",title:"\u8FC5\u65A9 \xB7 \u89C1\u62DB\u62C6\u62DB",hp:173,speed:6.25,hint:"\u67B6\u53CD\u80FD\u63A5\u4F4F\u5200\u5251\u3001\u53CD\u5C04\u98DE\u5F39\u3002\u770B\u89C1\u5730\u9762\u91D1\u7EB9\u5C31\u6362\u4F4D\uFF0C\u522B\u786C\u63A5\u3002\u7A81\u523A\u80FD\u6253\u5230\u7A7A\u4E2D\u3002",skills:{fire:gn("\u5FEB\u65A9","arc",7,11,39,12,2.95,{arc:1.14}),slash:gn("\u67B6\u53CD","guard",20,10,122,14,3.8),spell:gn("\u7A81\u523A","line",20,12,172,20,6.4,{width:1.02,travel:4.15,air:!0}),dash:po}},breaker:{name:"\u5927\u5251\u58EB",title:"\u8DF3\u5288 \xB7 \u88C2\u5730\u538B\u5236",hp:214,speed:4.95,hint:"\u8DF3\u5288\u817E\u7A7A\u65F6\u80FD\u8D8A\u8FC7\u88C2\u5730\u548C\u843D\u661F\u3002\u88C2\u5730\u65E0\u6CD5\u67B6\u53CD\uFF0C\u843D\u70B9\u9501\u5B9A\u540E\u5C0F\u5FC3\u5BF9\u624B\u7ED5\u80CC\u3002",skills:{fire:gn("\u6A2A\u626B","arc",16,16,53,22,3.7,{arc:1.55}),slash:gn("\u8DF3\u5288","jump",27,18,221,24,2.7,{range:6.6,near:3.3,ground:!0}),spell:gn("\u88C2\u5730","arc",32,23,255,33,5.45,{arc:1.09,ground:!0}),dash:po}},arcanist:{name:"\u6CD5\u5E08",title:"\u843D\u661F \xB7 \u5C01\u9501\u843D\u70B9",hp:148,speed:5.15,hint:"\u843D\u661F\u903C\u5BF9\u65B9\u4EA4\u95EA\u3002\u7B49\u5927\u5251\u58EB\u8D77\u8DF3\u65F6\u7528\u65A5\u73AF\u51FB\u843D\uFF0C\u5F39\u9053\u88AB\u67B6\u53CD\u540E\u8BB0\u5F97\u6A2A\u79FB\u3002",skills:{fire:gn("\u661F\u5F39","bolt",10,12,48,13,17.5,{air:!0}),slash:gn("\u65A5\u73AF","circle",7,12,175,13,4.35,{air:!0}),spell:gn("\u843D\u661F","target",37,8,270,29,3.35,{range:12,near:5.5,ground:!0}),dash:po}},ranger:{name:"\u5F13\u7BAD\u624B",title:"\u8DC3\u5C04 \xB7 \u62C9\u5F00\u5C04\u7A0B",hp:162,speed:5.65,hint:"\u8DC3\u5C04\u5411\u540E\u817E\u7A7A\u3002\u7A7F\u6797\u7BAD\u80FD\u7A7F\u4E00\u5C42\u63A9\u4F53\uFF0C\u8D77\u624B\u524D\u534A\u6BB5\u53EF\u7528\u8DC3\u5C04\u64A4\u62DB\uFF0C\u4ECD\u6D88\u8017\u51B7\u5374\u3002",skills:{fire:gn("\u8F7B\u7BAD","bolt",8,11,44,12,18,{air:!0,speed:19}),slash:gn("\u8DC3\u5C04","bolt",20,10,185,12,15,{air:!0,speed:18,retreat:3.8}),spell:gn("\u7A7F\u6797\u7BAD","bolt",30,16,215,29,24,{air:!0,speed:24,pierce:!0}),dash:po}},shade:{name:"\u523A\u5BA2",title:"\u7A7F\u5F71 \xB7 \u60E9\u7F5A\u80CC\u8EAB",hp:174,speed:6.55,hint:"\u7A7F\u5F71\u540E\u671D\u53CD\u65B9\u5411\u63A5\u80CC\u523A\u3002\u8D81\u5BF9\u65B9\u51FA\u62DB\u9501\u5411\u65F6\u80CC\u523A\uFF0C\u6B63\u9762\u4F24\u5BB3\u8F83\u4F4E\u3002\u7A7F\u5F71\u4E0D\u514D\u4F24\u3002",skills:{fire:gn("\u5203\u821E","arc",6,9,32,12,2.9,{arc:1.23}),slash:gn("\u7A7F\u5F71","cross",15,2,110,0,6.5,{beyond:1.55,near:4}),spell:gn("\u80CC\u523A","arc",14,10,132,17,3.1,{arc:.95,back:21}),dash:po}},warden:{name:"\u76FE\u536B",title:"\u4E3E\u76FE \xB7 \u903C\u5899\u731B\u51FB",hp:217,speed:5.15,hint:"\u4E3E\u76FE\u9501\u5B9A\u6B63\u9762\uFF0C\u6321\u4F4F\u53EF\u63A5\u76FE\u51B2\u3002\u649E\u5899\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u8FD8\u80FD\u6253\u65AD\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u3002",skills:{fire:gn("\u9524\u51FB","arc",12,14,44,18,3.25,{arc:1.32}),slash:gn("\u4E3E\u76FE","shield",39,10,170,0,1.68,{arc:Math.PI*65/180}),spell:gn("\u76FE\u51B2","line",20,16,178,20,6.15,{width:1.2,travel:4.5,shove:2.45,wall:12}),dash:po}}},ri=["fire","slash","spell","dash"]});function D0(n){let e=n.height?0:Hu(n,1);return(bt[n.kind]?.speed??6.55)*St*e}function mo(n){let e={x:n.x,z:n.z};return Un(e,Cr),e}function Xu(n,e,t){let i=e.x-n.x,s=e.z-n.z,r=i*i+s*s;if(!r)return!1;let o=Math.min(1,Math.max(0,((t.x-n.x)*i+(t.z-n.z)*s)/r)),a=n.x+o*i-t.x,l=n.z+o*s-t.z;return a*a+l*l<(t.r+Cr-1e-7)**2}function go(n,e,t){return!t.some(i=>Xu(n,e,i))}function vx(n,e,t){let i=mo(e),s=t.find(a=>Ge(a,i)<a.r+Cr+tc);if(!s)return i;let r=ht(n,i),o=Tr(n,r,s,s.r+Cr+tc);return Number.isFinite(o)?mo(an(n,r,o)):mo(an(s,ht(s,n),s.r+Cr+tc))}function bx(n){let e=n.flatMap(i=>{let s=(i.r+Cr+tc)/Math.cos(Math.PI/Wu);return Array.from({length:Wu},(r,o)=>mo(an(i,o*2*Math.PI/Wu,s)))}).filter(i=>n.every(s=>Ge(i,s)>=s.r+Cr)),t=e.map(()=>[]);for(let i=0;i<e.length;i++)for(let s=i+1;s<e.length;s++){if(!go(e[i],e[s],n))continue;let r=Ge(e[i],e[s]);t[i].push([s,r]),t[s].push([i,r])}return{nodes:e,edges:t}}function Mx(n,e,t,i){let{nodes:s,edges:r}=i,o=s.map(()=>!1),a=s.map(f=>go(f,e,t)),l=s.map(f=>Ge(f,e)),c=s.map(f=>go(n,f,t)?Ge(n,f):1/0),h=s.map(()=>-1),d=-1;for(let f=0;f<s.length;f++){let g=-1,x=1/0;for(let p=0;p<s.length;p++)o[p]||c[p]+l[p]>=x||(g=p,x=c[p]+l[p]);if(g<0)break;if(a[g]){d=g;break}o[g]=!0;for(let[p,m]of r[g]){let v=c[g]+m;v>=c[p]||(c[p]=v,h[p]=g)}}if(d<0)return[];let u=[e];for(let f=d;f!==-1;f=h[f])u.push(s[f]);return u.reverse()}function nc(){let n=null,e=null,t=null,i=0,s=[],r=null;function o(){n=e=t=null,i=0}function a(c){!Number.isFinite(c?.x)||!Number.isFinite(c?.z)||n&&Ge(n,c)<.025||(n={x:c.x,z:c.z},e=null,i=0)}function l(c,h){if(!n)return Er;let d=c.obstacles.filter(_=>_.hp>0);(d.length!==s.length||d.some((_,S)=>_.x!==s[S].x||_.z!==s[S].z||_.r!==s[S].r))&&(s=d.map(({x:_,z:S,r:b})=>({x:_,z:S,r:b})),r=null,e=null);let f=t&&Ge(t.position,h)>.28,g=D0(h);if(!g)return Er;if(t&&(i=(h.x-t.position.x)*t.axes.x+(h.z-t.position.z)*t.axes.z>=.003||f?0:i+1,i>=36))return o(),Er;if(!e||f||!go(h,e.path[0],s)){let _=vx(h,n,s);go(h,_,s)?e={goal:_,path:[_]}:(r??=bx(s),e={goal:_,path:Mx(h,_,s,r)})}let{goal:x,path:p}=e;if(!p.length||Ge(h,x)<=_x)return o(),Er;for(;p.length>1&&go(h,p[1],s);)p.shift();let m=p[0],v=Math.max(Ge(h,m),g),T={x:(m.x-h.x)/v,z:(m.z-h.z)/v};return t={position:{x:h.x,z:h.z},axes:T},T}return{set:a,clear:o,step:l,destination:()=>e?{...e.goal}:null,route:()=>e?.path.map(c=>({...c}))??[]}}function U0(n,e,t){let i=Math.hypot(t.x,t.z),s=D0(e);if(!i||!s)return t;let r=s/Math.max(1,i),o={x:e.x+t.x*r,z:e.z+t.z*r},a=mo(o);for(let d of n.obstacles){if(d.hp<=0||!Xu(e,a,d))continue;let u=e.x-d.x,f=e.z-d.z,g=u*u+f*f;if(!g)return Er;let x=a.x-e.x,p=a.z-e.z,m=Math.min(0,(x*u+p*f)/g);a=mo({x:a.x-m*u,z:a.z-m*f})}if(a.x===o.x&&a.z===o.z)return t;if(n.obstacles.some(d=>d.hp>0&&Xu(e,a,d)))return Er;let l={x:(a.x-e.x)/r,z:(a.z-e.z)/r},c=Math.sin(e.angle),h=Math.cos(e.angle);return t.x*c+t.z*h<-1e-7&&l.x*c+l.z*h>1e-7?Er:l}var Cr,tc,Wu,_x,Er,qu=ct(()=>{kn();qn();Cr=.48,tc=.015,Wu=16,_x=.045,Er=Object.freeze({x:0,z:0})});function N0(n,e){let t=e.earned.length;if(t>=3)return null;let i=n.obstacles.map((o,a)=>o.x<=0?a:-1).filter(o=>o>=0);if(!i.length)return null;let s=i[(e.seed>>>t*5)%i.length],r=Object.keys(xs)[(e.seed%3+t)%3];return{floor:t,pillar:s,id:r,found:!1,loose:!1}}function k0(n){let{secret:e}=n.vault;if(!e||e.found)return;let t=n.obstacles[e.pillar],i=n.actors[0];if(!t||t.hp>0)return;let s=!e.loose;e.loose=!0,!i.height&&Ge(i,t)<=1.48&&(e.found=!0),(s||e.found)&&n.events.push({type:e.found?"key":"unlock",x:t.x,z:t.z,r:1,kind:i.kind,seat:0})}function F0(n,e,t){let i=e.vault.secret;if(!i?.found||e.result?.winner!==0||i.floor!==n.earned.length||n.reward?.floor===i.floor||!["rest","gift"].includes(t))throw Error("\u5BC6\u5BA4\u5C1A\u672A\u5F00\u653E\u6216\u5DF2\u9886\u53D6");let s=t==="gift"?i.id:null,r=s?xs[s].cost:0;if(e.actors[0].hp<=r)throw Error("\u751F\u547D\u4E0D\u8DB3");return{...n,reward:{floor:i.floor,gift:s,health:s?-r:30},discoveries:(n.discoveries??0)+1}}function O0(n,e){let t=e.vault.secret;return t?.found&&n.reward?.floor!==t.floor?xs[t.id]:null}var xs,Yu=ct(()=>{kn();xs={kiln:{name:"\u8D64\u7130\u7089",gift:"\u8840\u5951",effect:"\u4EA4\u51FA 20 \u70B9\u751F\u547D\uFF0C\u4E0B\u5BA4\u6BCF\u6B21\u547D\u4E2D\u5B88\u5C06\u8FFD\u52A0 4 \u70B9\u4F24\u5BB3",cost:20},well:{name:"\u7167\u6708\u4E95",gift:"\u53CC\u6CC9",effect:"\u4E0B\u5BA4\u6E05\u6CC9\u53EF\u7528\u4E24\u6B21\uFF0C\u79BB\u5F00\u540E\u518D\u8E0F\u5165\u5373\u53EF\u89E6\u53D1",cost:0},wind:{name:"\u98CE\u94C3\u53F0",gift:"\u8FFD\u98CE",effect:"\u4E0B\u5BA4\u524D\u4E09\u6B21\u666E\u653B\u989D\u5916\u5C04\u51FA\u4E24\u679A\u8FFD\u98CE\u7BAD",cost:0}}});function z0(n){let e=n&1?["stone","tide"]:["tide","stone"],t=n&2?["edge","echo"]:["echo","edge"];return{stages:[{foe:"duelist",map:0,style:"balanced",choices:[e[0],t[0]]},{foe:n&4?"ranger":"arcanist",map:n&8?2:1,style:"kite",choices:[e[1],t[1]]},{foe:["breaker","warden","shade"][(n>>>4)%3],map:3,style:"rush",choices:[]}],earned:[]}}function V0(n,e,t){if(e!==n.earned.length||!n.stages[e]?.choices.includes(t))throw Error("\u672C\u5173\u65E0\u6CD5\u9009\u53D6\u8BE5\u7B26\u5370");return{...n,earned:[...n.earned,t]}}function ic(n,e){n.charms=[...e.earned],n.charms.includes("stone")&&(n.maxHp+=45,n.hp=n.maxHp)}function G0(n,e){let t=n.charms.includes("echo")&&(n.stats.hit+1)%3===0,i=n.charms.includes("edge")&&e.hp*2<=e.maxHp;return(t?12:0)+(i?6:0)}var B0,sc=ct(()=>{B0={stone:{name:"\u78D0\u77F3",effect:"\u751F\u547D\u4E0A\u9650 +45"},tide:{name:"\u56DE\u6F6E",effect:"\u6BCF\u6B21\u95EA\u73B0\u6062\u590D 18 \u70B9\u751F\u547D"},echo:{name:"\u53E0\u6D6A",effect:"\u6BCF\u7B2C 3 \u6B21\u547D\u4E2D\u8FFD\u52A0 12 \u70B9\u4F24\u5BB3"},edge:{name:"\u7834\u9635",effect:"\u5BF9\u624B\u534A\u8840\u4EE5\u4E0B\u65F6\u4F24\u5BB3 +6"}}});function Zu(n,e){for(let t=n.length-1;t>0;t--){let i=Sx(e+t*7919,t+1);[n[t],n[i]]=[n[i],n[t]]}return n}function H0(n){let e=Zu(["stone","spring","tide","frost"],n),t=Zu(["nova","fan","echo","edge"],n^991),i=t.findIndex(a=>a==="nova"||a==="fan");[t[0],t[i]]=[t[i],t[0]];let s=Zu(["arcanist","ranger","shade","warden"],n^127),r=[{foe:"duelist",style:"balanced",map:0,name:"\u5916\u5EAD",mobs:["fuse"]}],o=Array.from({length:3},(a,l)=>[0,1].map(c=>{let h=l===2;return{name:h?"\u738B\u5EA7":c?"\u7130\u5BA4":"\u6CC9\u5BA4",foe:h?"breaker":s[l*2+c],map:h?3:(n+l+c)%2+1,style:h?"rush":c?"counter":"balanced",mobs:h?[]:c?["fuse","lantern"]:[n>>>l+4&1?"fuse":"lantern"],hard:!!c,boss:h,heal:c?20:45,relic:c?t[l]:e[l]}}));return{vault:!0,seed:n,stages:r,doors:o,earned:[],revive:!0,hp:null}}function W0(n,e,t,i){let s=n.doors[e]?.[t];if(!s||e!==n.earned.length||i<=0)throw Error("\u65E0\u6CD5\u8FDB\u5165\u8BE5\u95E8");return{...n,stages:[...n.stages,s],earned:[...n.earned,s.relic],hp:i+s.heal+(n.reward?.floor===e?n.reward.health:0),boon:n.reward?.floor===e?n.reward.gift:null}}function X0(n,e){if(n.earned.length!==1||n.forged||!Object.hasOwn(yo,e))throw Error("\u53EA\u80FD\u5728\u7B2C\u4E8C\u5BA4\u901A\u5173\u65F6\u6DEC\u70BC\u4E00\u6B21");return{...n,forged:e}}function rc(n){return n.forged?[...n.earned,n.forged]:n.earned}function q0(n){if(!n.revive)throw Error("\u590D\u751F\u5DF2\u7528\u5C3D");return{...n,revive:!1,hp:null}}function Y0(n,e){let t=e.stages.at(-1),[i,s]=n.actors;n.seed=e.seed+101*e.earned.length>>>0,ic(i,{earned:rc(e)}),i.hp=Math.min(i.maxHp,e.hp??i.maxHp),s.hp=s.maxHp=Math.round(s.maxHp*(t.boss?1.12:t.hard?.84:.74));let r={x:0,z:e.seed>>>e.earned.length&1?-5:5};n.vault={fountain:r,secret:N0(n,e),boon:e.boon,wind:e.boon==="wind"?3:0,recharge:e.boon==="well",mobs:P0(n,t,e.seed>>>e.earned.length),kills:0,rings:[],basics:0,boss:!!t.boss,hard:!!t.hard,second:!1,next:110,volley:0,warning:null}}function xo(n,e,t,i,s,r){n.shots.push({...an(e,i,.42),seat:t,kind:"orb",wave:n.tick,id:++n.serial,vx:Math.sin(i)*s,vz:Math.cos(i)*s,r:.29,remaining:22,damage:r})}function Z0(n,e){let t=n.vault,[i,s]=n.actors,r=o=>n.events.some(a=>a.type===o&&a.seat===0);if(i.charms.includes("nova")&&r("dash"))for(let o=0;o<10;o++)xo(n,i.departure,0,o*Math.PI/5,10,10);if(i.charms.includes("frost")&&r("throw")&&(i.cd.dash=Math.max(0,Math.round(i.cd.dash*50-30)/50)),r("cast")&&(i.charms.includes("spring")&&e(n,i,12),i.charms.includes("fan")))for(let o of[-.32,0,.32])xo(n,i,0,i.angle+o,12,7);if(t.sleeping&&Ge(i,t.sleeping)>1.65&&(t.fountain=t.sleeping,delete t.sleeping),t.wind>0&&r("throw")){for(let o of[-.16,.16])xo(n,i,0,i.angle+o,13,9);t.wind--}if(t.fountain&&Ge(i,t.fountain)<=1.15&&!i.height){t.recharge&&(t.sleeping=t.fountain,t.recharge=!1),t.fountain=null,n.shots=n.shots.filter(o=>o.seat===0),t.warning=null;for(let o of t.mobs)o.kind==="lantern"&&(o.until=0,o.ready=Math.max(o.ready,n.tick+120));t.next=Math.max(t.next,n.tick+120),e(n,i,25),n.events.push({type:"purify",seat:0,kind:i.kind,x:i.x,z:i.z,r:2.1})}if(r("throw")&&i.charms.includes("twin")&&++t.basics%2===0){let o=i.charms.includes("fan")?[-.3,-.09,.09,.3]:[-.09,.09];for(let a of o)xo(n,i,0,i.angle+a,14,8)}if(r("dash")&&i.charms.includes("moon")&&(i.cd.dash=Math.max(0,Math.round(i.cd.dash*50-50)/50),t.moon={x:i.x,z:i.z,r:i.charms.includes("nova")?4:3,until:n.tick+8}),!(!t.boss&&!t.hard)){if(t.boss&&!t.second&&s.hp*2<=s.maxHp&&(t.second=!0,t.next=Math.min(t.next,n.tick+15),n.events.push({type:"awaken",seat:1,kind:s.kind,x:s.x,z:s.z,r:1.6})),!t.warning&&n.tick>=t.next){let{x:o,z:a}=s,l=ht(s,i),c=t.second?12:t.boss?8:5,h=Array.from({length:c},(d,u)=>l+(t.boss?(u+.5*(t.volley%2))*2*Math.PI/c:(u-2)*.32));t.warning={x:o,z:a,angles:h,until:n.tick+50}}if(t.warning&&n.tick>=t.warning.until){for(let o of t.warning.angles)xo(n,t.warning,1,o,6.5,6);t.warning=null,t.volley++,t.next=n.tick+(t.second?t.hard?65:95:t.hard?120:155)}}}function $0(n,e,t){let{moon:i}=n.vault;if(i&&n.tick>=i.until){let[s,r]=n.actors,o=a=>Ge(i,a)<=i.r&&!Qt(n,i,a);o(r)&&!r.dash&&!r.height&&(e[1]+=22,s.stats.damage+=22);for(let a of n.vault.mobs)o(a)&&Ca(a,22);n.vault.rings.push({...i,won:!0,until:n.tick+19}),n.events.push({type:"moon",seat:0,kind:s.kind,x:i.x,z:i.z,r:i.r}),delete n.vault.moon}I0(n,e,t,xo),k0(n)}var yo,ys,Sx,$u=ct(()=>{Yu();Ra();kn();sc();yo={twin:{name:"\u53CC\u661F\u5F29",effect:"\u6BCF\u4E24\u6B21\u666E\u653B\u8FFD\u52A0\u4E24\u7BAD",link:"fan",bonus:"\u6247\u706B\u4F7F\u4E24\u7BAD\u53D8\u4E3A\u56DB\u7BAD"},moon:{name:"\u6708\u843D",effect:"\u95EA\u73B0\u843D\u5730\u9707\u51FB\uFF0C\u95EA\u73B0\u51B7\u5374\u7F29\u77ED 1 \u79D2",link:"nova",bonus:"\u661F\u8F6E\u4F7F\u9707\u51FB\u534A\u5F84\u6269\u5927 1 \u7C73"}},ys={...yo,...B0,nova:{name:"\u661F\u8F6E",effect:"\u95EA\u73B0\u8D77\u70B9\u5C04\u51FA 10 \u679A\u661F\u5F39"},fan:{name:"\u6247\u706B",effect:"\u91CD\u62DB\u8D77\u624B\u8FFD\u52A0\u4E09\u5411\u98DE\u5F39"},frost:{name:"\u8E0F\u96EA",effect:"\u666E\u653B\u8D77\u624B\u7F29\u77ED\u95EA\u73B0\u51B7\u5374 0.6 \u79D2"},spring:{name:"\u7518\u9732",effect:"\u6BCF\u6B21\u91CD\u62DB\u8D77\u624B\u6062\u590D 12 \u70B9\u751F\u547D"}},Sx=(n,e)=>(Math.imul(n^n>>>16,73244475)>>>0)%e});function K0(n,e){let t=e?.split(",").slice(2,4);return t?.length===2&&Object.values(_s).find(i=>t.every(s=>i.ids.includes(s)))||(Object.hasOwn(_s,n)?_s[n]:_s.guild)}var _s,rn,Ku=ct(()=>{qn();_s={guild:{title:"\u8FC7\u4E24\u62DB",subtitle:"Wanna Duel?",badge:"\u51B3\u6597",atlas:"guild.webp",extraAtlas:"guild-extra.webp",ids:Object.keys(bt),route:["duelist","breaker","arcanist","ranger","warden","shade"],colors:["#158e8c","#b14422","#8456bb","#287649","#882539","#2f628e"]},classic:{title:"\u98CE\u5207",subtitle:"KAZEKIRI\u3000 /\u3000 SHINOBI DUEL",badge:"\u5FCD\u51B3",atlas:"roster.webp",ids:["ember","tide","gale"],route:["ember","gale","tide"],colors:["#a64429","#268289","#a78032"]},echo:{title:"\u8680\u754C",subtitle:"ECLIPSE\u3000 /\u3000 RITUAL DUEL",badge:"\u672F\u6218",atlas:"echo.webp",ids:["prism","forge","flock"],route:["forge","flock","prism"],colors:["#652c7e","#b13d18","#167361"]}};rn={...bt,ember:{name:"\u8D64\u70EC",element:"\u706B",title:"\u71C3\u70E7\u5C01\u8DEF",spell:"\u71CE\u539F",ult:"\u70EC\u96E8",hint:"\u706B\u7403\u70B8\u5F00\u540E\u7559\u4E0B\u5730\u706B\u3002\u7528\u70C8\u7130\u5C01\u8DEF\uFF0C\u518D\u7528\u624B\u91CC\u5251\u5C01\u4F4F\u51FA\u53E3\u3002",finish:"\u4E09\u5904\u843D\u706B\u8FFD\u51FB\u76EE\u6807\u9644\u8FD1\uFF0C\u843D\u5730\u524D\u6709\u7EA2\u5708\u9884\u8B66\u3002",hp:136,speed:5.3,cd:4.8},tide:{name:"\u6C50\u767D",element:"\u6C34",title:"\u5FA1\u6C34\u53CD\u51FB",spell:"\u65AD\u6F6E",ult:"\u56DE\u6F9C",hint:"\u6C34\u6D6A\u53EF\u4EE5\u622A\u4E0B\u624B\u91CC\u5251\u3002\u79EF\u6C34\u8BA9\u654C\u4EBA\u51CF\u901F\uFF0C\u4E5F\u4F1A\u6251\u706D\u5730\u706B\u3002",finish:"\u516B\u9053\u8F7B\u6D6A\u51FB\u9000\u654C\u4EBA\uFF0C\u6062\u590D 8 \u70B9\u751F\u547D\u3002",hp:114,speed:5.6,cd:4.1},gale:{name:"\u5C9A\u7B20",element:"\u98CE",title:"\u7275\u5F15\u7A81\u88AD",spell:"\u65CB\u5203",ult:"\u98CE\u773C",hint:"\u4E09\u9053\u98CE\u5203\u80FD\u5207\u5F00\u6C34\u6D6A\uFF0C\u649E\u4E0A\u8FB9\u754C\u4F1A\u53CD\u5F39\u4E00\u6B21\u3002",finish:"\u5728\u7784\u51C6\u5904\u5524\u8D77\u98CE\u773C\uFF0C\u505C\u6B62\u7275\u5F15\u540E\u7206\u88C2\uFF0C\u8D8A\u9760\u4E2D\u5FC3\u4F24\u5BB3\u8D8A\u9AD8\u3002",hp:128,speed:6,cd:4.4},prism:{name:"\u66DC\u8861",weapon:{shot:"ray",fire:"\u6676\u67AA",period:.61,reach:3.5,arc:1.08,strike:13,push:16,cycle:.66,recall:"\u8DC3\u8FC1",reload:3.5},tactic:"\u6676\u67AA\u843D\u7A7A\u7559\u4E0B\u661F\u951A\uFF0C\u8DC3\u8FC1\u53EF\u8F6C\u79FB\u5230\u6700\u65B0\u7684\u951A\u70B9\u3002\u661F\u6756\u80FD\u628A\u8FD1\u654C\u51FB\u9000\u3002",element:"\u661F",title:"\u6298\u5149\u63A7\u573A",spell:"\u5F15\u661F\u76D8",ult:"\u8D2F\u65E5\u8F68",hint:"\u661F\u76D8\u7275\u5F15\u76EE\u6807\u5E76\u5438\u6536\u654C\u65B9\u666E\u653B\u5F39\uFF0C\u968F\u540E\u5F15\u7206\u3002",finish:"\u91D1\u7EBF\u84C4\u529B\u540E\u8D2F\u7A7F\u6218\u573A\u3002\u4FA7\u79FB\u8EB2\u907F\uFF0C\u63A9\u4F53\u80FD\u6321\u4E0B\u8FD9\u4E00\u51FB\u3002",melee:"\u661F\u6756",hp:120,speed:5.35,cd:4.6},forge:{name:"\u7089\u94E0",weapon:{shot:"slug",fire:"\u7206\u94F3",period:.58,reach:2.75,arc:1.42,strike:14,push:6,cycle:.48,recall:"\u6CC4\u538B",reload:3.8},tactic:"\u8FD1\u8DDD\u79BB\u7206\u94F3\u6216\u62F3\u51FB\u547D\u4E2D\u79EF\u70ED\u3002\u6EE1\u4E24\u683C\u53EF\u6CC4\u538B\u9707\u9000\u654C\u4EBA\uFF0C\u94F3\u62F3\u540E\u63A5\u94C1\u62F3\u6253\u91CD\u51FB\u3002",element:"\u94F8",title:"\u7A81\u88AD\u8FDE\u62F3",spell:"\u94F3\u62F3",ult:"\u7194\u57CE\u9707",hint:"\u5411\u524D\u51B2\u62F3\u3002\u547D\u4E2D\u540E 0.7 \u79D2\u5185\u63A5\u8FD1\u6218\uFF0C\u89E6\u53D1\u91CD\u51FB\u3002",finish:"\u811A\u4E0B\u9707\u6CE2\u80FD\u9707\u788E\u63A9\u4F53\u3002\u5F39\u53CD\u51B2\u62F3\uFF0C\u6216\u64A4\u51FA\u9707\u5708\u3002",melee:"\u94C1\u62F3",hp:132,speed:5.75,cd:3.6},flock:{name:"\u7EB8\u9E22",weapon:{shot:"feather",fire:"\u53CC\u7FBD",period:.58,reach:2.55,arc:1.67,strike:11,push:5,cycle:.44,recall:"\u5B75\u5316",reload:3.2},tactic:"\u53CC\u7FBD\u4ECE\u4E24\u4FA7\u4EA4\u6C47\u3002\u547D\u4E2D\u9644\u7FBD\u5370\uFF0C\u7EB8\u9E64\u53EF\u7834\u5370\u8FFD\u52A0\u4F24\u5BB3\u3002\u843D\u7A7A\u53EF\u5B75\u5316\u7EB8\u5DE2\u3002",element:"\u7FBD",title:"\u53CC\u7FFC\u5939\u51FB",spell:"\u6298\u7FFC",ult:"\u56DB\u65B9\u9E64\u9635",hint:"\u4ECE\u4E24\u7FFC\u653E\u51FA\u7EB8\u9E64\uFF0C\u98DE\u884C\u65B9\u5411\u5728\u51FA\u5DE2\u65F6\u9501\u5B9A\u3002",finish:"\u56DB\u5EA7\u7EB8\u5DE2\u4EA4\u66FF\u51FA\u51FB\u3002\u8FD1\u6218\u53EF\u62C6\u5DE2\uFF0C\u5F39\u53CD\u80FD\u628A\u7EB8\u9E64\u6253\u56DE\u3002",melee:"\u53CC\u523A",hp:127,speed:5.6,cd:4.3}}});function oc(n,e){if(n.kind!=="rail")return Rr(n,e)<n.r;let t=Q0(e,n,n.angle);return t>=0&&t<=n.length&&j0(e,n,n.angle)<n.r}function Ju(n,e,t,i){let s=i,r;for(let o of n.obstacles){let a=Q0(o,e,t),l=j0(o,e,t);if(o.hp<=0||l>=o.r||a<0)continue;let c=a-Math.sqrt(o.r*o.r-l*l);c<s&&(s=c,r=o)}return{length:s,wall:r}}function ep({event:n,zone:e,vec:t,hit:i,smash:s,parry:r,idOf:o}){function a(u,f,g,x){let p=f.angle;switch(f.kind){case"prism":if(x){let m=e(u,f,"rail",f,1.9,.52);m.angle=p,m.length=Ju(u,f,p,26).length}else e(u,f,"lens",g,3,.66);break;case"forge":x?e(u,f,"hammer",f,4.65,.62):(f.attack=.34,f.lock=.31,f.fist=!0,f.kx+=Math.sin(p)*45,f.kz+=Math.cos(p)*45,n(u,"punch",f,f,3));break;case"flock":{let m=x?4:2;for(let v=0;v<m;v++){let T=p+Math.PI*(x?.25+v*.5:.5+v),_=t(x?g:f,T,x?5.3:3.1),S=e(u,f,"nest",_,.85,(x?.46:.36)+v*.24);S.angle=Pa(S,g),S.damage=x?13:11}break}default:return!1}return!0}function l(u,f,g,x){if(!f.fist||f.attack>.17||(f.fist=!1,f.stun||f.dash))return;let{wall:p}=Ju(u,f,f.angle,3.05),m=Rr(f,g);if(p&&(!c(f,g)||Rr(f,p)-p.r<m)){s(u,f,p,38);return}if(!(!c(f,g)||m>3.05||g.dash)){if(g.guard){r(u,g),f.stun=.35;return}i(u,f,g,17,f.angle,3,x,"punch"),f.comboUntil=u.tick+35,f.cd.slash=0}}function c(u,f){return Math.cos(u.angle-Pa(u,f))>.5}function h(u,f,g){for(let x of u.zones)x.kind==="nest"&&x.seat!==f.seat&&x.life>0&&g(x)&&(x.life=0,n(u,"break",f,x,.85,{source:"nest"}))}function d(u,f,g,x,p){if(f.kind==="lens"){let m=Rr(f,x);if(m<f.r&&!x.dash&&f.life>.24){let v=Pa(x,f),T=Math.min(1,m*2);x.kx+=Math.sin(v)*T,x.kz+=Math.cos(v)*T}}if(!(f.life>0)){if(f.kind==="nest"){let m=Math.min(Rr(f,x)/17*.65,.2),v=Pa(f,{x:x.x+Math.max(-6,Math.min(6,x.vx))*m,z:x.z+Math.max(-6,Math.min(6,x.vz))*m});u.shots.push({id:o(u),x:f.x,z:f.z,seat:g.seat,kind:"crane",r:.48,life:1.52,damage:f.damage,vx:Math.sin(v)*17,vz:Math.cos(v)*17})}else{let m=Pa(f,x);if(oc(f,x)&&i(u,g,x,{lens:17,rail:32,hammer:Math.round(30-12*Rr(f,x)/f.r)}[f.kind],f.kind==="rail"?f.angle:m,12,p,f.kind),f.kind==="rail"){let{wall:v}=Ju(u,f,f.angle,f.length+.01);v&&s(u,g,v,40)}if(f.kind==="hammer")for(let v of u.obstacles)v.hp>0&&Rr(f,v)<f.r+v.r&&s(u,g,v,45)}n(u,f.kind,g,f,f.r,{angle:f.angle??g.angle,length:f.length})}}return{cast:a,punch:l,cut:h,step:d}}var Ia,J0,Rr,Pa,j0,Q0,ac=ct(()=>{Ia=new Set(["lens","rail","hammer","nest"]),J0=new Set([...Ia,"punch","echo"]),Rr=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Pa=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),j0=(n,e,t)=>Math.abs((n.x-e.x)*Math.cos(t)-(n.z-e.z)*Math.sin(t)),Q0=(n,e,t)=>(n.x-e.x)*Math.sin(t)+(n.z-e.z)*Math.cos(t)});function hc(n=["ember","tide"],e=0){if(!Array.isArray(n)||n.length!==2||n.some(s=>typeof s!="string"||!Object.hasOwn(rn,s))||!!bt[n[0]]!=!!bt[n[1]]||!Number.isInteger(e)||!_o[e])throw Error("\u65E0\u6548\u7684\u6D41\u6D3E\u6216\u573A\u5730");let i=[[[4.6,3.15],[4.6,-3.15]],[[6,-2],[2.1,3.8],[.1,-.1]],[[7.6,3.4],[3,1.9],[3,-4.3]],[[5.7,2.8],[4.1,-3.45],[0,0]]][e].flatMap(([s,r])=>(s<1?[0]:[-1,1]).map(o=>({x:o*s,z:o*r,r:.89,hp:36,maxHp:36})));return{tick:0,serial:0,variant:e,obstacles:i,shots:[],marks:[],zones:[],events:[],pickup:null,result:null,actors:n.map((s,r)=>({kind:s,...bt[s]?{action:null,height:0}:{},seat:r,x:r?8.9:-8.9,z:r?-1:1,vx:0,vz:0,kx:0,kz:0,angle:r?-Math.PI/2:Math.PI/2,hp:rn[s].hp,maxHp:rn[s].hp,energy:18,volley:0,cd:Object.fromEntries(Lr.map(([o])=>[o,0])),hit:0,dash:0,guard:0,attack:0,cast:0,stun:0,slow:0,lock:0,stats:{damage:0,parry:0,hit:0,cast:0,heal:0}}))}}function qt(n,e,t,i=t,s=1,r={}){n.events.push({type:e,seat:t.seat,kind:t.kind,x:i.x,z:i.z,angle:t.angle,r:s,...r})}function lc(n,e,t){let i=Xt(n,e);if(i>=t)return;let s=i?li(e,n):n.seat?-Math.PI/2:Math.PI/2;Object.assign(n,Ys(e,s,t)),Un(n,.48)}function Ua(n,e,t){let i=Math.min(t,e.maxHp-e.hp);e.hp+=i,e.stats.heal+=i,qt(n,"heal",e,e,1,{amount:i})}function ka(n,e){n.energy=Math.min(100,n.energy+e)}function bo(n,e,t,i){t.hp<=0||(t.hp=Math.max(0,t.hp-i),qt(n,t.hp?"hit":"break",e,t,t.hp?.5:1.7))}function Pr(n,e,t,i,s,r){let o={id:vo(n),kind:t,seat:e.seat,x:i.x,z:i.z,r:s,life:r,maxLife:r};if(Un(o,0),t==="pool"||t==="fire"){let a=t==="pool"?"fire":"pool";if(n.zones.some(c=>c.life>0&&c.kind===a&&Xt(c,o)<c.r+o.r*.7)){for(let c of n.zones)c.kind===a&&Xt(c,o)<c.r+o.r*.7&&(c.life=0);if(qt(n,"steam",e,o,2),t==="fire")return}}return n.zones.push(o),o}function La(n,e,t,i,s=!1){let[r,o,a,l]=Tx[t],[c,h]=cc(i);n.shots.push({id:vo(n),seat:e.seat,kind:t,...Ys(e,i,.42),vx:c*r,vz:h*r,r:o,damage:s?8:a,ripple:s,life:l,ricochet:t==="wind"?1:0})}function Ax(n,e,t){for(let c in e.cd)e.cd[c]=Math.max(0,e.cd[c]-en);for(let c of["guard","hit","attack","cast","stun","dash","slow","lock","volley"])e[c]=Math.max(0,e[c]-en);ka(e,en*1.5);let i=t.x||0,s=t.z||0,r=Math.max(1,Math.hypot(i,s));!e.stun&&!e.dash&&(Number.isFinite(t.angle)&&!e.attack&&(e.angle=t.angle),t.dash&&!e.cd.dash&&(e.dash=.16,e.cd.dash=1.55,e.guard=0,e.lock=.16,e.dir=i||s?Math.atan2(i,s):e.angle,qt(n,"dash",e,e,1,{angle:e.dir})));let o=rn[e.kind].speed*(e.stun?.1:e.slow?.52:e.guard?.68:e.attack?.65:1),[a,l]=cc(e.dir??e.angle);e.vx=e.dash?a*21:i*o/r+e.kx,e.vz=e.dash?l*21:s*o/r+e.kz,e.kx*=.78,e.kz*=.78,e.x+=e.vx*en,e.z+=e.vz*en,Un(e,.48)}function Ex(n,e,t,i){if(e.stun||e.dash||e.guard)return;let s=rn[e.kind];if(t.guard&&!e.cd.guard&&!e.attack){e.guard=.32,e.rewarded=!1,e.guardStart=n.tick,e.cd.guard=1.85,qt(n,"ward",e);return}if(!e.lock){if(t.ult&&e.energy>=100){e.energy=0,e.cast=.36,e.lock=.32;let r=Ys(e,e.angle,Da(t.distance??Xt(e,i),1,13));if(qt(n,"ultimate",e,e,3),Na.cast(n,e,r,!0))return;if(e.kind==="ember"){let o=vo(n);for(let a=-1;a<=1;a++){let l=Pr(n,e,"warning",Ys(r,e.angle+Math.PI/2,3*a),2.45,.78+a*.14);l.castId=o}}else if(e.kind==="tide"){Ua(n,e,8);for(let o=0;o<8;o++)La(n,e,"wave",e.angle+Math.PI*o/4,!0)}else Pr(n,e,"vortex",r,4.35,1.6)}else if(t.spell&&!e.cd.spell){if(e.cd.spell=s.cd,e.cast=.36,e.lock=.24,e.stats.cast++,qt(n,"cast",e,e,1.5),Na.cast(n,e,Ys(e,e.angle,Da(t.distance??Xt(e,i),1,12)),!1))return;if(e.kind==="gale")for(let r of[-.27,0,.27])La(n,e,"wind",e.angle+r);else La(n,e,e.kind==="ember"?"fire":"wave",e.angle)}else if(t.slash&&!e.cd.slash)e.attack=.24,e.cd.slash=s.weapon?.cycle??.64,e.lock=.23,e.swing=!0,qt(n,"slash",e,e,s.weapon?.reach??2.8);else if(t.fire&&!e.cd.fire){if(s.weapon?.shot==="feather"){let r=Ys(e,e.angle,Da(t.distance??Xt(e,i),2,15));for(let o of[-1,1]){let a=Ys(e,e.angle+o*Math.PI/2,.66);Un(a,.32),La(n,{...a,seat:e.seat},"feather",li(a,r))}}else La(n,e,s.weapon?.shot??"steel",e.angle);e.cd.fire=s.weapon?.period??.5,e.cast=.2,e.lock=.115,qt(n,"throw",e)}}}function Ir(n,e,t,i,s,r,o,a){t.dash>0||(e.charms&&(i+=G0(e,t)),n.vault?.boon==="kiln"&&e.seat===0&&(i+=4),o[t.seat]+=i,e.stats.damage+=i,e.kind==="forge"&&["punch","blade","slug"].includes(a)&&(e.heat=Math.min(2,(e.heat??0)+1)),e.stats.hit++,ka(e,i*.85),ka(t,i*.56),t.hit=.18,t.kx+=Math.sin(s)*r,t.kz+=Math.cos(s)*r,qt(n,"hit",e,t,i>13?1.5:.85,{amount:i,target:t.seat,source:a}))}function uc(n,e){n.actors[1-e.seat].kind==="flock"&&(n.actors[1-e.seat].featherUntil=0),!e.rewarded&&(e.rewarded=!0,e.stats.parry++,ka(e,18),e.cd.dash=0,qt(n,"parry",e,e,1.7))}function Cx(n,e,t,i){if(!e.swing||e.attack>.17)return;e.swing=!1;let s=rn[e.kind].weapon,r=c=>Xt(e,c)<(s?.reach??2.9)&&wx(e.angle,li(e,c))<(s?.arc??1.35);Na.cut(n,e,r);let o=n.obstacles.filter(c=>c.hp>0&&r(c)),a=o.some(c=>Xt(e,c)<Xt(e,t)&&Math.abs(Math.sin(li(e,t)-li(e,c)))*Xt(e,c)<c.r);for(let c of o)bo(n,e,c,23);if(!r(t)||a||t.dash)return;if(t.guard){uc(n,t),e.stun=.35;return}let l=e.comboUntil>=n.tick;l&&(e.comboUntil=0,qt(n,"echo",e,t,2.1)),Ir(n,e,t,l?25:s?.strike??16,li(e,t),l?17:s?.push??11,i,"blade")}function ju(n,e,t){e.kind==="fire"?(Pr(n,t,"fire",e,1.95,3.1),qt(n,"blast",t,e,1.95)):e.kind==="wave"&&!e.ripple&&Pr(n,t,"pool",e,2.25,3.5)}function Qu(n,e){if(e.returning||!ip.has(e.kind))return;let t=n.actors[e.seat].kind;if(t==="forge")return;let i=n.marks.filter(r=>r.seat===e.seat);i.length>=(t==="prism"?1:2)&&n.marks.splice(n.marks.indexOf(i[0]),1);let s={x:e.x-e.vx*en,z:e.z-e.vz*en};Un(s,.35),n.marks.push({...s,seat:e.seat,life:4})}function tf(n,e){return e.cd.recall?!1:e.kind==="forge"?e.heat===2:e.kind==="prism"?!!sp(n,e):n.marks.some(t=>t.seat===e.seat)}function sp(n,e){let t=n.marks.find(s=>s.seat===e.seat);if(!t)return null;let i={x:t.x,z:t.z};Un(i,.48);for(let s of n.obstacles)s.hp>0&&lc(i,s,s.r+.48);return Xt(i,n.actors[1-e.seat])<1.12?null:i}function Rx(n,e,t){let i=rn[e.kind].weapon;if(i){if(e.stun||e.guard||e.dash||e.lock||!tf(n,e))return;let r=n.marks.filter(a=>a.seat===e.seat),o=n.actors[1-e.seat];if(e.kind==="prism")qt(n,"shift",e,e,1.1),Object.assign(e,sp(n,e)),e.kx=e.kz=0,qt(n,"shift",e,e,1.1);else if(e.kind==="forge"){e.heat=0,qt(n,"vent",e,e,3.9),Xt(e,o)<3.9&&!o.dash&&(o.guard?uc(n,o):Ir(n,e,o,13,li(e,o),18,t,"vent"));for(let a of n.obstacles)Xt(e,a)<3.9&&bo(n,e,a,18)}else for(let[a,l]of r.entries()){let c=Pr(n,e,"nest",l,.85,.32+.22*a);c.angle=li(l,o),c.damage=11}e.cd.recall=i.reload,e.lock=.14,e.cast=.24,n.marks=n.marks.filter(a=>a.seat!==e.seat),qt(n,"recall",e);return}let s=n.marks.filter(r=>r.seat===e.seat);if(!(!s.length||e.stun||e.cd.recall)){n.marks=n.marks.filter(r=>r.seat!==e.seat),e.cd.recall=2.4;for(let r of s){let[o,a]=cc(li(r,e));n.shots.push({id:vo(n),seat:e.seat,kind:"steel",x:r.x,z:r.z,vx:o*20,vz:a*20,r:.36,damage:13,life:Xt(r,e)/20+.02,returning:!0})}qt(n,"recall",e)}}function Px(n,e){for(let t of n.shots)t.x+=t.vx*en,t.z+=t.vz*en,t.life-=en;for(let t of n.shots)if(!(t.life<=0||t.kind!=="wind"))for(let i of n.shots)i.seat===t.seat||i.life<=0||i.kind!=="wave"||Xt(t,i)>t.r+i.r||(i.life=0,qt(n,"steam",n.actors[t.seat],i,1.4));for(let t of n.shots)if(t.kind==="wave"&&t.life>0){for(let i of n.shots)i.seat===t.seat||i.life<=0||Xt(t,i)>t.r+i.r||(i.kind==="fire"||i.kind==="steel")&&(i.life=0,qt(n,"steam",n.actors[t.seat],i,1.4));for(let i of n.zones)i.kind==="fire"&&i.life>0&&Xt(i,t)<i.r+t.r&&(i.life=0,qt(n,"steam",n.actors[t.seat],i,i.r))}for(let t of n.shots){if(t.life<=0){t.life<0&&Qu(n,t);continue}let i=n.actors[t.seat],s=n.actors[1-t.seat],r=Math.abs(t.x)>un[0]-t.r,o=Math.abs(t.z)>un[1]-t.r;if(r||o){if(t.ricochet){r&&(t.vx*=-1),o&&(t.vz*=-1),Un(t,t.r),t.ricochet--;continue}Qu(n,t),t.life=0,ju(n,t,i);continue}let a=n.obstacles.find(l=>l.hp>0&&Xt(t,l)<l.r+t.r*.7);if(a){bo(n,i,a,t.damage),Qu(n,t),t.life=0,ju(n,t,i);continue}if(Xt(t,s)<.55+t.r&&!s.dash)if(s.guard){if(t.lastGuard&&t.lastGuard[s.seat]===s.guardStart){t.life=0;continue}t.lastGuard??=[],t.lastGuard[s.seat]=s.guardStart,uc(n,s),t.seat=s.seat,t.returning=!1;let[l,c]=cc(li(s,i)),h=Math.min(24,Math.hypot(t.vx,t.vz)*1.25);t.vx=l*h,t.vz=c*h,t.damage=Math.min(24,t.damage+3),t.life=1.5}else{if(!s.volley){let l=t.kind==="crane"&&i.kind==="flock"&&i.featherUntil>=n.tick;l&&(i.featherUntil=0,qt(n,"plume",i,s,1.6)),t.kind==="feather"&&i.kind==="flock"&&(i.featherUntil=n.tick+90),Ir(n,i,s,t.damage+(l?7:0),Math.atan2(t.vx,t.vz),t.kind==="wave"?10:4,e,t.kind),s.volley=.18}t.life=0,ju(n,t,i)}}n.shots=n.shots.filter(t=>t.life>0)}function Ix(n,e){for(let t of n.zones.slice()){if(t.life<=0)continue;t.life-=en;let i=n.actors[t.seat],s=n.actors[1-t.seat];if(Ia.has(t.kind)){Na.step(n,t,i,s,e);continue}let r=Xt(t,s),o=li(s,t);if(r<t.r&&!s.dash&&(t.kind==="fire"&&n.tick%15===0&&!s.burned&&(Ir(n,i,s,3,0,0,e,"fire"),s.burned=!0),t.kind==="pool"&&(s.slow=.32),t.kind==="vortex"&&t.life>.38&&Math.round((t.maxLife-t.life)/en)%20===1)){let a=Math.min(21,r*9);s.kx+=Math.sin(o+.24)*a,s.kz+=Math.cos(o+.24)*a}if(t.life<=0&&(t.kind==="warning"||t.kind==="vortex")){r<t.r&&!s.dash&&(t.kind==="vortex"||s.lastRain!==t.castId)&&(t.kind==="warning"&&(s.lastRain=t.castId),Ir(n,i,s,t.kind==="warning"?28:Math.round(32-15*r/t.r),o+Math.PI,14,e,t.kind));for(let a of n.obstacles)Xt(t,a)<a.r+t.r&&bo(n,i,a,40);qt(n,"blast",i,t,t.r),t.kind==="warning"&&Pr(n,i,"fire",t,t.r,2.8)}}n.zones=n.zones.filter(t=>t.life>0)}function Dr(n,e){if(n.result)return;n.tick++,n.events=[];let t=[0,0],[i,s]=n.actors;Xt(i,s)>1e-6&&(n.approach=li(i,s));let r=!!bt[i.kind];if(r){let o=Xt(i,s);n.actors.forEach((a,l)=>tp.move(n,a,e[l],o))}else n.actors.forEach((o,a)=>Ax(n,o,e[a]));np(n,i,s),r?(i.charms?.includes("tide")&&n.events.some(o=>o.type==="dash"&&o.seat===0)&&Ua(n,i,18),n.vault&&Z0(n,Ua),tp.resolve(n,t),n.vault&&$0(n,t,Ua),np(n,i,s)):Lx(n,e,t),Dx(n,t,i,s)}function np(n,e,t){if(e.height||t.height){for(let i of n.actors)if(!i.height)for(let s of n.obstacles)s.hp>0&&lc(i,s,s.r+.48);return}for(let i=0;i<5;i++){for(let f of n.actors)for(let g of n.obstacles)g.hp>0&&lc(f,g,g.r+.48);let s=Xt(e,t);if(e.dash||t.dash||s>=1.12-1e-6)break;let r=s<1e-6?n.approach??Math.PI/2:li(e,t),o={x:(e.x+t.x)/2,z:(e.z+t.z)/2},a=Math.sin(r)*.56,l=Math.cos(r)*.56,c=un[0]-.48-Math.abs(a),h=un[1]-.48-Math.abs(l),d=Da(o.x,-c,c),u=Da(o.z,-h,h);e.x=d-a,e.z=u-l,t.x=d+a,t.z=u+l}for(let i of n.actors)for(let s of n.obstacles)s.hp>0&&lc(i,s,s.r+.48)}function Lx(n,e,t){let[i,s]=n.actors;n.marks=n.marks.filter(r=>(r.life-=en)>0),n.actors.forEach((r,o)=>{e[o].recall&&Rx(n,r,t),Ex(n,r,e[o],n.actors[1-o])}),n.actors.forEach((r,o)=>{Na.punch(n,r,n.actors[1-o],t),Cx(n,r,n.actors[1-o],t)}),n.zones.some(r=>r.kind==="lens")&&(n.shots=n.shots.filter(r=>!ip.has(r.kind)||!n.zones.some(o=>o.kind==="lens"&&o.seat!==r.seat&&Xt(r,o)<=o.r))),Px(n,t),i.burned=s.burned=!1,Ix(n,t)}function Dx(n,e,t,i){if(n.tick%550===0&&(n.pickup={x:0,z:n.variant===1||n.variant===3?n.tick/550%2?3:-3:0}),n.pickup){let s=n.actors.map(r=>Xt(r,n.pickup)<1.08);if(s[0]!==s[1]){let r=s[0]?t:i;Ua(n,r,10),ka(r,20),n.pickup=null}}for(let s=0;s<2;s++){let r=n.actors[s];r.hp=Math.max(0,r.hp-e[s]),r.hp||qt(n,"ko",r,r,2.4)}if(!t.hp||!i.hp||n.tick>=ef/en){let s=t.hp*i.maxHp-i.hp*t.maxHp;n.result={winner:s===0?null:s>0?0:1,reason:t.hp*i.hp?"time":"ko"}}}var en,ef,_o,Lr,Da,Xt,li,cc,Ys,wx,vo,tp,Na,Tx,ip,Ur=ct(()=>{$u();sc();kn();qn();Ku();ac();en=St,ef=60,_o=["\u67AB\u5EAD","\u6708\u6E21","\u96EA\u89C1","\u5929\u9645"],Lr=[["fire","\u624B\u91CC\u5251",.5],["slash","\u62D4\u5200",.64],["guard","\u5F39\u53CD",1.85],["dash","\u95EA\u6B65",1.55],["spell","\u5FCD\u672F",0],["ult","\u5965\u4E49",0],["recall","\u56DE\u5203",2.4]],Da=(n,e,t)=>Math.min(t,Math.max(e,n)),Xt=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),li=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),cc=n=>[Math.sin(n),Math.cos(n)],Ys=(n,e,t)=>({x:n.x+Math.sin(e)*t,z:n.z+Math.cos(e)*t}),wx=(n,e)=>Math.abs(Math.atan2(Math.sin(n-e),Math.cos(n-e))),vo=n=>++n.serial,tp=L0({event:qt,hit:Ir,smash:bo,idOf:vo}),Na=ep({event:qt,zone:Pr,vec:Ys,hit:Ir,smash:bo,parry:uc,idOf:vo});Tx={ray:[21,.3,11,1.2],slug:[14,.52,12,.61],feather:[16,.24,10,1.55],steel:[16,.32,9,1.55],fire:[12,.65,19,1.35],wave:[13,.95,15,1.3],wind:[15,.49,10,1.35]},ip=new Set(["steel","ray","slug","feather"])});function Nx(){try{return globalThis.localStorage?.getItem(op)==="point"?"point":"wasd"}catch{return"wasd"}}function pc(n,e,t,i,s=!1,r=()=>!n(),o=!1){let a=s?Nx():"wasd",l=nc(),c=!1,h=new Map,d=new Map,u=()=>s&&a==="point"&&e()!=="local"&&e()!=="watch",f=()=>s&&!o&&a==="wasd"&&e()!=="local"&&e()!=="watch",g=Math.PI/4,x=null,p=null;function m(Y){return Y.x||Y.z?Math.atan2(Y.x,Y.z):x}function v(Y,ee=!0){if(!(!s||!r()||e()==="local"||e()==="watch"||!Object.hasOwn(dc,Y))&&(q(),a=Y,!!ee))try{globalThis.localStorage?.setItem(op,a)}catch{}}let T=[null,null],_=null,S=null,b=0,w=0,y=new Set,A=new Map,P=[null,null],U=[new Map,new Map];function O(Y){if(y.add(Y),f()){let N=V(0);["KeyW","KeyA","KeyS","KeyD"].includes(Y)?(x=m(N),p=null):x!==null&&h.set(Y,{angle:m(N),far:!!(N.x||N.z)})}else s&&e()!=="local"&&_&&h.set(Y,D());A.set(Y,performance.now());let ee=e()==="local",C=ee&&Y==="Enter"?1:0;if(Y===nf(Ei[ee?C+1:0][3])){let N=V(C);P[C]=N.x||N.z?N:null}}function q(){y.clear(),x=null,p=null,l.clear(),c=!1,h.clear(),d.clear(),T.fill(null),P.fill(null),A.clear();for(let Y of U)Y.clear();_=null,S=null,b=w=0,G.style.transform=""}window.addEventListener("keydown",Y=>{if(!(!n()||Y.target?.tagName==="SELECT"||Y.metaKey||Y.altKey||Y.ctrlKey)){if(Y.code==="KeyC"){!s&&e()!=="local"&&!Y.repeat&&(_=null,i("\u81EA\u52A8\u7784\u51C6"));return}if(u()&&Y.code==="KeyS"){l.clear(),c=!1;return}Y.repeat||O(Y.code),(Y.code==="Space"||Y.key.startsWith("Arrow"))&&Y.preventDefault()}}),window.addEventListener("keyup",Y=>{let ee=f()&&y.has(Y.code)&&["KeyW","KeyA","KeyS","KeyD"].includes(Y.code),C=ee&&V(0);if(y.delete(Y.code),!ee)return;let N=V(0);C.x&&C.z&&(p={time:performance.now(),angle:m(C)}),x=N.x||N.z?m(N):p&&performance.now()-p.time<=55?p.angle:m(C)});let k=document.getElementById("world");function H(Y){!f()&&n()&&["solo","training","trial"].includes(e())&&Y.pointerType==="mouse"&&(_={x:Y.clientX,y:Y.clientY},c&&u()&&l.set(D()))}k.onpointermove=H,k.onpointerdown=Y=>{s&&!f()&&n()&&Y.pointerType==="touch"&&e()!=="local"&&e()!=="watch"&&(Y.preventDefault(),_={x:Y.clientX,y:Y.clientY})},k.onmousedown=Y=>{if(!(!n()||f()||!["solo","training","trial"].includes(e())||Y.button>2||Y.sourceCapabilities?.firesTouchEvents)){if(Y.preventDefault(),_={x:Y.clientX,y:Y.clientY},Y.button===2&&u()){c=!0,l.set(D());return}O("mouse"+Y.button)}},k.oncontextmenu=k.onauxclick=Y=>Y.preventDefault(),window.addEventListener("mouseup",Y=>{y.delete("mouse"+Y.button),Y.button===2&&(c=!1)}),window.addEventListener("pointercancel",Y=>{if(Y.pointerType==="mouse"){c=!1;for(let ee of[0,1,2])y.delete("mouse"+ee)}});let X=document.getElementById("stick"),G=X.querySelector("i");function Q(Y){if(S!==Y.pointerId)return;let ee=X.getBoundingClientRect(),C=ee.width*.5,N=(Y.clientX-ee.left-C)/C,L=(Y.clientY-ee.top-C)/C,ie=Math.max(1,Math.hypot(N,L));b=N/ie,w=L/ie,G.style.transform="translate("+b*C*.64+"px,"+w*C*.64+"px)"}X.onpointerdown=Y=>{n()&&(X.setPointerCapture(Y.pointerId),S=Y.pointerId,_=null,l.clear(),Q(Y))},X.onpointermove=Q,X.onlostpointercapture=()=>{S=null,b=w=0,G.style.transform=""};function J(Y,ee){let C;Y.onpointerdown=N=>{!n()||f()||(N.preventDefault(),Y.setPointerCapture(N.pointerId),C=Y.dataset?.skill&&u()?{fire:"KeyJ",slash:"KeyQ",spell:"KeyE",dash:"Space"}[Y.dataset.skill]:nf(ee),O(C))},Y.onlostpointercapture=()=>y.delete(C)}let D=()=>_?t.target(_.x,_.y):null;function V(Y){let[ee,C,N,L]=Y?["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]:["KeyW","KeyA","KeyS","KeyD"];return{x:Number(y.has(L))-y.has(C)+(Y?0:b),z:Number(y.has(N))-y.has(ee)+(Y?0:w)}}function W(Y,ee){let C=Y.actors[ee],N=V(ee);if(!ee&&f()){let ce=m(N)??Math.round(C.angle/g)*g,ye=ke(C,"slash").near??ke(C,"spell").near;return{...N,angle:ce,distance:!N.x&&!N.z&&ye||30}}let L=!ee&&e()!=="local"&&D()||(bt[C.kind]?null:Y.actors[1-ee]);if(L)return{...N,angle:Math.atan2(L.x-C.x,L.z-C.z),distance:Math.hypot(L.x-C.x,L.z-C.z)};let ie=!u()&&(N.x||N.z);return{...N,angle:ie?Math.atan2(N.x,N.z):C.angle,distance:30}}function oe(Y,ee){let C=Y.actors[ee],N=!!bt[C.kind],L=e()==="local",ie=Ei[L?1+ee:0],ce=W(Y,ee);if(N){ce.manual=!0;let se=u()&&S==null?l.step(Y,C):U0(Y,C,ce);ce.x=se.x,ce.z=se.z}let ye=performance.now(),Se=U[ee],ae=C.action;if(T[ee]&&T[ee].action!==ae&&(T[ee]=null),Lr.forEach(([se],he)=>{let de=u()&&se==="spell"?"KeyE":nf(ie[he]),_e=!ee&&!L?u()&&se==="slash"?"KeyQ":kx[se]:void 0;if(N&&!bt[C.kind].skills[se])return;let F=N&&!L&&ee===0&&se==="spell"?[de,"KeyL","ShiftLeft","mouse1"]:[de,_e],K=-1/0;for(let I of F)A.has(I)&&A.get(I)>=K&&(K=A.get(I),N&&!L&&h.has(I)?d.set(se,h.get(I)):d.delete(se));N&&ae&&K>=ye-rp&&!C.stun&&!C.cd[se]&&(ke(C).shape==="cross"&&se==="spell"||ke(C).travel&&!ke(C).shove&&ae.age>=ae.wind-2&&se==="slash")&&(T[ee]={action:ae,id:se});let le=Math.max(K+(N?rp:Ux),Se.get(se)??0);le>0&&le>=ye?Se.set(se,le):Se.delete(se),ce[se]=T[ee]?.id===se||Se.has(se)||(he===0||he===1&&!bt[C.kind])&&(y.has(de)||y.has(_e))}),N&&ce.fire&&!Se.has("fire")&&["dash","spell","slash"].some(se=>Se.has(se)&&C.cd[se]*1e3<=Se.get(se)-ye+20)&&(ce.fire=!1),N&&!L){for(let se of d.keys())!Se.has(se)&&T[ee]?.id!==se&&d.delete(se);if(d.size){ce.aimPoints={};for(let[se,he]of d)ce.aimPoints[se]=f()?an(C,he.angle,he.far?30:ke(C,se).near??30):he}}if(N&&ce.dash){let se=ce.aimPoints?.dash??(!L&&D());se?ce.dashAngle=Math.atan2(se.x-C.x,se.z-C.z):P[ee]?ce.dashAngle=Math.atan2(P[ee].x,P[ee].z):ce.dashAngle=ce.angle}return ce}function Te(Y){A.clear(),h.clear();for(let{type:ee,seat:C,action:N}of Y.events){if(!C&&fc[ee]){d.delete(fc[ee]);let L=N&&ke(Y.actors[C],N);(ee==="dash"||L?.travel||L?.retreat||L?.shape==="cross"||L?.shape==="jump")&&(l.clear(),c=!1)}fc[ee]&&(T[C]=null),U[C]?.delete(fc[ee])}if(Y.result){T.fill(null);for(let ee of U)ee.clear()}}return{clear:q,read:oe,connect:J,target:D,end:Te,aim:W,changeMovement:v,clickMove:u,keyboard:f,route:()=>u()?l.route():[],labels:()=>dc[u()?"point":"wasd"],aimMode:()=>u()?"\u53F3\u952E\u79FB\u52A8":"WASD \u516B\u5411",queued:(Y,ee)=>U[Y].has(ee)||T[Y]?.id===ee}}var Ei,Ux,rp,dc,op,kx,fc,nf,Mo,sf=ct(()=>{qu();qn();kn();Ur();Ei=[["J","K","L","Space","Q","E","F"],["F","G","H","Space","R","T","V"],["J","K","L","Enter","U","I","O"]],Ux=120,rp=180,dc={wasd:["J","K","L","\u7A7A\u683C"],point:["\u5DE6\u952E","Q","E","\u7A7A\u683C"]},op="arena.edgefall.movement";kx={fire:"mouse0",slash:"mouse2",guard:"ShiftLeft"},fc={throw:"fire",slash:"slash",ward:"guard",dash:"dash",cast:"spell",ultimate:"ult",recall:"recall"},nf=n=>n.length===1?"Key"+n:n,Mo=n=>n==="Space"?"\u7A7A\u683C":n==="Enter"?"\u56DE\u8F66":n});function Nr(n){if($s=n,!n||!window.AudioContext){for(let e of So)e.gain.disconnect(),e.source.stop();So.clear(),tn?.suspend();return}if(tn??=new AudioContext,tn.resume().catch(()=>{}),!Fa){Fa=tn.createBuffer(1,tn.sampleRate,tn.sampleRate);let e=Fa.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}}function Ni(n){if(!$s||!tn||!ap[n])return;let[e,t,i,s,r]=ap[n],o=tn.currentTime,a=tn.createGain(),l=tn.createOscillator();if(l.type=r,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(t,o+i),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(s,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+i),l.connect(a).connect(tn.destination),l.start(),l.stop(o+i),["slash","throw","cut","hit","blast","dash","steam","break","cast"].includes(n)){let c=tn.createBufferSource(),h=tn.createBiquadFilter();h.type="lowpass",h.frequency.value=n==="hit"||n==="blast"?820:4200,c.buffer=Fa,c.connect(h).connect(a),c.start(),c.stop(o+i)}}function hp(n,e,t){if(!n)return;vs||(vs=tn.createDynamicsCompressor(),vs.threshold.value=-12,vs.knee.value=6,vs.ratio.value=12,vs.attack.value=.003,vs.release.value=.08,vs.connect(tn.destination));let i=tn.currentTime,s=t?18:12;for(let[r,o,a,l,c]of n){if(So.size>=s)break;let h=tn.createGain(),d={gain:h,windSeat:e,end:i+l};if(r==="air"){let u=tn.createBufferSource(),f=tn.createBiquadFilter();f.type="bandpass",f.Q.value=.72,f.frequency.setValueAtTime(o,i),f.frequency.exponentialRampToValueAtTime(a,i+l),u.buffer=Fa,u.connect(f).connect(h),Object.assign(d,{source:u,filter:f})}else{let u=tn.createOscillator();u.type=r,u.frequency.setValueAtTime(o,i),u.frequency.exponentialRampToValueAtTime(a,i+l),u.connect(h),d.source=u}h.connect(vs),h.gain.setValueAtTime(1e-4,i),h.gain.linearRampToValueAtTime(c,i+(e===void 0?.007:.023)),h.gain.exponentialRampToValueAtTime(1e-4,i+l),d.source.onended=()=>{d.source.disconnect(),d.filter?.disconnect(),h.disconnect(),So.delete(d)},So.add(d),d.source.start(i),d.source.stop(d.end)}}function mc(n){let e=tn.currentTime;for(let t of So){if(t.windSeat!==n)continue;t.windSeat=void 0;let i=Math.min(t.end,e+.012);if(i<=e)continue;let s=t.gain.gain;s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(e):s.cancelScheduledValues(e),s.linearRampToValueAtTime(0,i),t.source.stop(i)}}function gc(n){if(!$s||tn?.state!=="running"||!lp[n.kind])return;if(n.type==="throw"||n.type==="slash"||n.type==="cast"){mc(n.seat);let t=n.reprisal?Zs.reprisalWind:lp[n.kind][n.action];hp(t,n.seat,n.type!=="throw");return}(n.type==="swing"||n.type==="loose"||n.type==="cross"||n.type==="feint")&&mc(n.seat),(n.type==="drop"||n.type==="interrupt"||n.type==="parry")&&mc(1-n.seat),n.type==="parry"&&mc(n.seat);let e=Zs[n.type];if(n.type==="swing"&&(e=Fx[n.kind]?.[n.action]),n.type==="loose"&&(e=n.kind==="arcanist"?Zs.bolt:n.heavy?Zs.chargedArrow:Zs.arrow),n.type==="hit")if(n.amount===void 0){if(tn.currentTime-cp[n.seat]<.045)return;cp[n.seat]=tn.currentTime,e=Zs.cover}else n.amount>=18&&(e=Zs.heavyHit);hp(e,void 0,n.type!=="swing"&&e!==Zs.cover)}var ap,tn,Fa,$s,lp,Fx,Zs,vs,So,cp,rf=ct(()=>{ap={loose:[990,150,.16,.095,"triangle"],block:[740,260,.22,.15,"square"],slam:[112,29,.36,.21,"triangle"],cross:[530,1580,.16,.068,"sine"],backstab:[1600,164,.14,.12,"triangle"],pierce:[1660,390,.2,.09,"triangle"],feint:[480,230,.12,.065,"sine"],ray:[1350,360,.19,.085,"sine"],slug:[160,33,.24,.24,"triangle"],feather:[640,1420,.13,.044,"triangle"],vent:[148,24,.52,.23,"triangle"],shift:[380,1880,.28,.085,"sine"],lens:[950,160,.3,.09,"sine"],rail:[1410,54,.58,.12,"sawtooth"],punch:[185,48,.23,.21,"triangle"],hammer:[130,29,.82,.26,"triangle"],echo:[320,43,.41,.18,"sawtooth"],nest:[880,540,.2,.064,"sine"],recall:[390,1480,.21,.08,"triangle"],throw:[850,110,.095,.047,"triangle"],cast:[160,720,.23,.08,"triangle"],slash:[520,60,.19,.06,"sawtooth"],cut:[224,40,.16,.23,"triangle"],hit:[132,30,.18,.24,"triangle"],parry:[1550,1070,.48,.115,"sine"],break:[92,30,.28,.14,"square"],dash:[355,80,.145,.06,"triangle"],ward:[641,1100,.21,.05,"sine"],heal:[540,1080,.44,.075,"sine"],ko:[185,32,.8,.25,"sine"],blast:[123,29,.55,.22,"triangle"],steam:[235,860,.19,.05,"triangle"],ultimate:[240,65,.66,.15,"sawtooth"],start:[97,46,.65,.3,"sine"],tap:[780,465,.065,.055,"sine"]},$s=!0;lp={duelist:{fire:[["air",1820,2750,.055,.045]],slash:[["sine",620,810,.14,.043]],spell:[["air",1060,3090,.13,.11],["triangle",180,420,.13,.05]]},breaker:{fire:[["air",420,700,.15,.085]],slash:[["triangle",158,290,.18,.082],["air",390,920,.18,.085]],spell:[["triangle",190,104,.26,.1],["air",290,740,.24,.098]]},arcanist:{fire:[["sine",350,610,.12,.06]],slash:[["sine",275,555,.095,.075],["air",500,1120,.1,.07]],spell:[["sine",365,590,.27,.09],["sine",546,884,.22,.038]]},ranger:{fire:[["air",940,615,.088,.07]],slash:[["air",840,2100,.16,.12],["sine",355,170,.12,.035]],spell:[["air",720,1280,.27,.13],["triangle",132,244,.22,.055]]},shade:{fire:[["air",2190,3400,.05,.036]],slash:[["sine",265,136,.14,.068],["air",1100,470,.14,.11]],spell:[["air",2700,950,.092,.12],["sine",430,245,.08,.036]]},warden:{fire:[["air",730,510,.12,.09]],slash:[["triangle",355,128,.18,.083],["air",1370,440,.12,.14]],spell:[["triangle",107,197,.23,.082],["air",460,680,.2,.12]]}},Fx={duelist:{fire:[["air",2900,1180,.086,.15]],spell:[["air",3250,1320,.14,.19],["triangle",310,140,.11,.068]]},breaker:{fire:[["air",1380,475,.17,.16],["triangle",190,90,.13,.073]],slash:[["air",840,210,.21,.25],["triangle",135,51,.25,.18]],spell:[["air",1e3,280,.26,.25],["triangle",175,46,.3,.18]]},arcanist:{slash:[["sine",720,139,.21,.14],["air",1560,315,.19,.14]],spell:[["air",2360,360,.29,.24],["triangle",202,55,.28,.16]]},shade:{fire:[["air",3780,1900,.086,.13]],spell:[["air",3700,850,.13,.15],["sine",340,153,.095,.071]]},warden:{fire:[["air",920,460,.13,.13],["triangle",173,80,.12,.08]],spell:[["air",1490,500,.19,.2],["triangle",222,100,.16,.11]]}},Zs={arrow:[["triangle",660,290,.086,.085],["air",2900,1110,.11,.12]],chargedArrow:[["triangle",790,275,.16,.12],["air",3650,1580,.16,.18]],bolt:[["sine",820,390,.13,.09],["sine",1100,580,.1,.038]],cross:[["air",630,2420,.13,.19],["sine",240,475,.13,.075]],dash:[["air",3220,1140,.115,.17],["sine",920,270,.14,.095]],cover:[["air",1130,450,.09,.14]],break:[["air",1780,485,.2,.2],["triangle",190,83,.17,.1]],hit:[["triangle",158,64,.13,.145],["air",1150,515,.11,.15]],heavyHit:[["triangle",174,55,.2,.21],["air",1450,435,.15,.2]],block:[["triangle",470,197,.12,.12],["air",1370,465,.15,.21]],parry:[["sine",1090,1230,.19,.14],["sine",1570,1510,.15,.09]],evade:[["air",1480,2670,.085,.082]],vault:[["sine",400,620,.11,.054]],feint:[["air",1560,480,.085,.15]],pierce:[["air",940,2830,.14,.21],["triangle",520,235,.14,.092]],through:[["sine",730,280,.12,.07]],backstab:[["air",3300,560,.15,.19],["triangle",600,109,.115,.13]],reprisalWind:[["triangle",275,392,.13,.1],["air",890,1220,.11,.16]],reprisal:[["triangle",380,149,.125,.092]],drop:[["sine",540,102,.18,.115],["air",1280,440,.16,.16]],interrupt:[["triangle",405,111,.11,.1],["air",1830,402,.12,.17]],slam:[["triangle",112,49,.23,.24],["air",630,225,.19,.21]],ko:[["sine",167,42,.42,.19]]},So=new Set,cp=[-1/0,-1/0]});function up(n){let e=hc(["breaker","duelist"],2);return e.obstacles=[],e.actors.forEach((t,i)=>Object.assign(t,{x:Ox[n][i],z:0})),n==="borrow"&&(e.actors[1].z=-1.45),n==="dance"&&(e.actors[1].z=-.85),{kind:n,state:e,started:!1,hold:0,score:null,record:[],note:"",evaded:!1,focus:0,attacked:!1}}function Bx(n){return n.actors.map(({x:e,z:t,angle:i,height:s,action:r,stun:o,hit:a,guard:l,hp:c,vx:h,vz:d,dash:u,kind:f,seat:g})=>({x:e,z:t,angle:i,height:s,action:r&&{...r},stun:o,hit:a,guard:l,hp:c,vx:h,vz:d,dash:u,kind:f,seat:g}))}function fp(n,e){if(n.score||!n.started&&!zx(e))return;n.started=!0;let{state:t,kind:i}=n,[s,r]=t.actors,o=t.tick,a=["spar","ink","gift"].includes(i),l={angle:-Math.PI/2};a&&o===wo&&(l.spell=!0),i==="dance"&&(o===24&&(l.slash=!0),o>=44&&o<105&&r.x>.1&&(l.x=-.52),o===105&&(l.fire=!0));let c=i==="borrow"?{x:e.x,z:e.z,angle:e.angle}:a&&!n.evaded?{...e,fire:!1,spell:!1}:e;Dr(t,[c,l]),t.pickup=null;for(let x of t.actors)for(let[p,m]of Object.entries(ci))x[p]=Math.max(-m,Math.min(m,x[p]));n.record.push(Bx(t));let h=t.tick,d=s.hp<s.maxHp,u=x=>{n.score=x},f=s.action&&s.action.age===0;if(i==="borrow"){s.x<-4.2&&(n.note="\u6563\u5E02\u94B2\u65E9\u54CD\u4E86\uFF0C\u706F\u8F66\u4E0A\u53EA\u5269\u7A7A\u67B6\u3002\u5F80\u53F3\u53BB\uFF0C\u963F\u5A18\u7684\u706F\u8FD8\u4EAE\u7740\u3002"),s.x>4.2&&u("lamp"),h>480&&!n.score&&(n.note="\u8D70\u5230\u53F3\u624B\u8FB9\u91D1\u5708\u91CC\uFF0C\u501F\u963F\u5A18\u505A\u9488\u7EBF\u7684\u5C0F\u706F\u3002"),h>=530&&!n.score&&u("wait");return}if(i==="dance"){n.hold=Math.abs(s.x)>=To&&!e.fire&&!e.slash&&!e.spell&&!s.action&&!s.stun&&!s.dash&&!d?n.hold+1:0,h>=114&&n.hold>=17?u("duet"):h>=160&&u("solo");return}let g=wo+1+ke(r,"spell").wind;if(h<g&&r.hp<r.maxHp){u("early");return}if(!(h<g)){if(d){h>=g+14&&u("caught");return}n.evaded=!0,i==="ink"?h>=g+32&&u(n.record.some(x=>x[0].dash)?"dry":"silk"):i==="gift"?((f||r.hp<r.maxHp||s.action)&&(n.attacked=!0),n.farthestGap=Math.max(n.farthestGap??0,Ge(s,r)),(e.x||e.z)&&Ge(s,r)<n.farthestGap-.08&&(n.approach=!0),n.hold=n.approach&&Ge(s,r)<=xc&&!s.action&&!s.dash&&Math.hypot(s.vx,s.vz)<.25?n.hold+1:0,n.attacked&&h>g+17?u("cut"):n.hold>=22?u("pass"):h>=g+255&&u("blank")):r.hp<r.maxHp?(n.focus||=h,h>=n.focus+13&&u("answer")):h>=g+255&&u("miss")}}var ci,To,Ox,zx,wo,xc,of=ct(()=>{Ur();kn();qn();ci={x:6.05,z:2.55},To=3.2,Ox={borrow:[-1,2.6],spar:[-2.55,2.55],dance:[-1.5,1.4],ink:[-2.55,2.55],gift:[-2.55,2.55]};zx=n=>!!(n.x||n.z||n.dash||n.fire||n.slash||n.spell),wo=38,xc=1.94});function Vx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tm(){let n=ja("canvas");return n.style.display="block",n}function hd(...n){let e="THREE."+n.shift();Wo?Wo("log",e,...n):console.log(e,...n)}function Am(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=Am(n);let e="THREE."+n.shift();if(Wo)Wo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Am(n);let e="THREE."+n.shift();if(Wo)Wo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zr(...n){let e=n.join(" ");e in dp||(dp[e]=!0,nt(...n))}function Em(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function ud(n,e){return(n%e+e)%e}function Hx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Wx(n,e,t){return n!==e?(t-n)/(e-n):0}function qa(n,e,t){return(1-t)*n+t*e}function Xx(n,e,t,i){return qa(n,e,1-Math.exp(-t*i))}function qx(n,e=1){return e-Math.abs(ud(n,e*2)-e)}function Yx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $x(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Kx(n,e){return n+Math.random()*(e-n)}function Jx(n){return n*(.5-Math.random())}function jx(n){n!==void 0&&(pp=n);let e=pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qx(n){return n*Xa}function ey(n){return n*Xo}function ty(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function ny(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function iy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ry(){let n={enabled:!0,workingColorSpace:Ka,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Vo(s.r),s.g=Vo(s.g),s.b=Vo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Rs?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return zr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return zr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ka]:{primaries:e,whitePoint:i,transfer:Ja,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function cf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}function ff(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function vf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Fr.fromArray(n,r);let a=s.x*Math.abs(Fr.x)+s.y*Math.abs(Fr.y)+s.z*Math.abs(Fr.z),l=e.dot(Fr),c=t.dot(Fr),h=i.dot(Fr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function by(n,e,t,i,s,r,o,a){let l;if(e.side===$n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===os,a),l===null)return null;Lc.copy(a),Lc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Lc);return c<t.near||c>t.far?null:{distance:c,point:Lc.clone(),object:n}}function Dc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Cc),n.getVertexPosition(l,Rc),n.getVertexPosition(c,Pc);let h=by(n,e,t,i,Cc,Rc,Pc,Cp);if(h){let d=new z;tr.getBarycoord(Cp,Cc,Rc,Pc,d),s&&(h.uv=tr.getInterpolatedAttribute(s,a,l,c,d,new Ce)),r&&(h.uv1=tr.getInterpolatedAttribute(r,a,l,c,d,new Ce)),o&&(h.normal=tr.getInterpolatedAttribute(o,a,l,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};tr.getNormal(Cc,Rc,Pc,u.normal),h.face=u,h.barycoord=d}return h}function fd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}function Dp(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function wy(n,e){let t=1-n;return t*t*e}function Ty(n,e){return 2*(1-n)*n*e}function Ay(n,e){return n*n*e}function Ya(n,e,t,i){return wy(n,e)+Ty(n,t)+Ay(n,i)}function Ey(n,e){let t=1-n;return t*t*t*e}function Cy(n,e){let t=1-n;return 3*t*t*n*e}function Ry(n,e){return 3*(1-n)*n*n*e}function Py(n,e){return n*n*n*e}function Za(n,e,t,i,s){return Ey(n,e)+Cy(n,t)+Ry(n,i)+Py(n,s)}function Iy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Pm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=ky(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=n[u],g=n[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return dl(r,o,t,a,l,c,0),o}function Pm(n,e,t,i,s){let r;if(s===Yy(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Up(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Up(o/i|0,n[o],n[o+1],r);return r&&Qo(r,r.next)&&(ml(r),r=r.next),r}function Hr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Qo(t,t.next)||on(t.prev,t,t.next)===0)){if(ml(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function dl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Vy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Dy(n,i,s,r):Ly(n)){e.push(l.i,n.i,c.i),ml(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Uy(Hr(n),e),dl(n,e,t,i,s,r,2)):o===2&&Ny(n,e,t,i,s,r):dl(Hr(n),e,t,i,s,r,1);break}}}function Ly(n){let e=n.prev,t=n,i=n.next;if(on(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Wa(s,a,r,l,o,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dy(n,e,t,i){let s=n.prev,r=n,o=n.next;if(on(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),x=Math.max(a,l,c),p=Math.max(h,d,u),m=kf(f,g,e,t,i),v=kf(x,p,e,t,i),T=n.prevZ,_=n.nextZ;for(;T&&T.z>=m&&_&&_.z<=v;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Wa(a,h,l,d,c,u,T.x,T.y)&&on(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Wa(a,h,l,d,c,u,_.x,_.y)&&on(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=m;){if(T.x>=f&&T.x<=x&&T.y>=g&&T.y<=p&&T!==s&&T!==o&&Wa(a,h,l,d,c,u,T.x,T.y)&&on(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Wa(a,h,l,d,c,u,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Uy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Qo(i,s)&&Lm(i,t,t.next,s)&&pl(i,s)&&pl(s,i)&&(e.push(i.i,t.i,s.i),ml(t),ml(t.next),t=n=s),t=t.next}while(t!==n);return Hr(t)}function Ny(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wy(o,a)){let l=Dm(o,a);o=Hr(o,o.next),l=Hr(l,l.next),dl(o,e,t,i,s,r,0),dl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function ky(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Pm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Hy(c))}s.sort(Fy);for(let r=0;r<s.length;r++)t=Oy(s[r],t);return t}function Fy(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Oy(n,e){let t=By(n,e);if(!t)return e;let i=Dm(t,n);return Hr(i,i.next),Hr(t,t.next)}function By(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Qo(n,t))return t;do{if(Qo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Im(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);pl(t,n)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&zy(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function zy(n,e){return on(n.prev,n,e.prev)<0&&on(e.next,n,n.next)<0}function Vy(n,e,t,i){let s=n;do s.z===0&&(s.z=kf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Gy(s)}function Gy(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function kf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Hy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Im(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Wa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Im(n,e,t,i,s,r,o,a)}function Wy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Xy(n,e)&&(pl(n,e)&&pl(e,n)&&qy(n,e)&&(on(n.prev,n,e.prev)||on(n,e.prev,e))||Qo(n,e)&&on(n.prev,n,n.next)>0&&on(e.prev,e,e.next)>0)}function on(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Qo(n,e){return n.x===e.x&&n.y===e.y}function Lm(n,e,t,i){let s=Fc(on(n,e,t)),r=Fc(on(n,e,i)),o=Fc(on(t,i,n)),a=Fc(on(t,i,e));return!!(s!==r&&o!==a||s===0&&kc(n,t,e)||r===0&&kc(n,i,e)||o===0&&kc(t,n,i)||a===0&&kc(t,e,i))}function kc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fc(n){return n>0?1:n<0?-1:0}function Xy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Lm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function pl(n,e){return on(n.prev,n,n.next)<0?on(n,e,n.next)>=0&&on(n,n.prev,e)>=0:on(n,e,n.prev)<0||on(n,n.next,e)<0}function qy(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Dm(n,e){let t=Ff(n.i,n.x,n.y),i=Ff(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Up(n,e,t,i){let s=Ff(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ml(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ff(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}function Np(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function $y(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Ky(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}function Jr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Fp(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Fp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=Jr(n[t]);for(let s in i)e[s]=i[s]}return e}function Fp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}function Fo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Nm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function e_(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function t_(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=Nm(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=e_(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Op(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Wp(n,e){return n.distance-e.distance}function Vf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Vf(r[o],e,t,!0)}}function gd(n,e,t,i){let s=h_(i);switch(t){case ad:return n*e;case Ph:return n*e/s.components*s.byteLength;case Ih:return n*e/s.components*s.byteLength;case ur:return n*e*2/s.components*s.byteLength;case Lh:return n*e*2/s.components*s.byteLength;case ld:return n*e*3/s.components*s.byteLength;case Ii:return n*e*4/s.components*s.byteLength;case Dh:return n*e*4/s.components*s.byteLength;case wl:case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Al:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Fh:return Math.max(n,16)*Math.max(e,8)/4;case Uh:case kh:return Math.max(n,8)*Math.max(e,8)/2;case Oh:case Bh:case Vh:case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zh:case Cl:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case su:case ru:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*16;case au:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rl:case cu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(n){switch(n){case ti:case id:return{byteLength:1,components:1};case ta:case sd:case Hi:return{byteLength:2,components:1};case Ch:case Rh:return{byteLength:2,components:4};case Gi:case Eh:case Pi:return{byteLength:4,components:1};case rd:case od:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Xp,Hf,qp,Yr,Yp,ea,os,$n,Pt,as,ls,xi,Wf,Xf,Zp,Zr,$p,Kp,Jp,jp,Qp,em,tm,nm,qf,Yf,im,sm,rm,om,am,lm,cm,hm,um,Gc,Hc,Wc,Go,Xc,qc,Yc,Zc,Zf,fm,dm,Vi,$f,Kf,Jf,jf,Qf,ed,td,nd,lr,$r,wh,Th,Ml,$c,Qi,Kc,wn,pm,Sl,En,Ah,cr,ti,id,sd,ta,Eh,Gi,Pi,Hi,Ch,Rh,na,rd,od,ad,ld,Ii,ts,hr,Ph,Ih,ur,Lh,Dh,wl,Tl,Al,El,Uh,Nh,kh,Fh,Oh,Bh,zh,Vh,Gh,Cl,Hh,Wh,Xh,qh,Yh,Zh,$h,Kh,Jh,jh,Qh,eu,tu,nu,iu,su,ru,ou,au,lu,Rl,cu,$a,Jc,zc,If,Lf,Df,Uf,mm,hu,gm,Rs,An,Ka,Ja,Rt,Vc,xm,ym,_m,vm,uu,bm,Mm,fu,Sm,wm,Wi,cd,Bi,Ho,dp,Wo,Cm,ns,On,pp,Xa,Xo,Ps,Ce,Cn,z,af,mp,rt,lf,gp,xp,yt,Ao,jc,oy,qo,ay,hf,Zn,Yt,Qc,ei,Qa,eh,kt,Eo,ki,ly,cy,Ks,yc,hi,yp,_p,Es,Yo,hy,vp,Co,bs,_c,Oa,uy,fy,bp,Mp,Sp,wp,dy,Ro,uf,Ft,ut,py,Zo,Rm,Js,vc,Fe,Bn,Vr,Fi,Ms,df,Ss,Po,Io,Tp,pf,mf,gf,xf,yf,_f,tr,is,ws,Oi,bc,Lo,Do,Uo,js,Qs,kr,Ba,Mc,Sc,Fr,dn,wc,my,Vt,el,tl,et,gy,za,bf,nr,xy,Ci,Mf,No,ui,Va,Sn,wt,Sf,yy,_y,fi,vy,ir,Ts,wf,Tc,Ac,nl,Tt,Ap,Or,Ec,Ep,Cc,Rc,Pc,Tf,Ic,Cp,Lc,mt,il,$o,ko,Rp,Uc,Pp,My,Ga,Ha,di,Br,Sy,Nc,Ko,sl,Gr,sr,th,rl,zn,ol,Rn,al,Jo,pi,jo,nh,Ip,Lp,Af,Ef,Cf,ih,ll,sh,cl,rh,hl,oh,ul,Nf,ah,fl,zi,Of,es,Wr,Zy,mi,Pn,ln,ss,gl,Xr,xl,Ri,Um,jy,Qy,nn,lh,Vn,ch,hh,rr,uh,fh,dh,ph,gi,or,mh,gh,xh,yl,ar,yh,_h,km,vh,_l,qr,Pf,Bp,zp,bh,Oc,Bc,ji,vl,er,Vp,Gp,Qn,rs,Bf,Cs,Oo,Bo,Mh,Sh,pd,n_,md,i_,s_,r_,o_,a_,l_,c_,zf,Kt,Vw,Hp,bl,Gf,xd=ct(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Xp=0,Hf=1,qp=2,Yr=1,Yp=2,ea=3,os=0,$n=1,Pt=2,as=0,ls=1,xi=2,Wf=3,Xf=4,Zp=5,Zr=100,$p=101,Kp=102,Jp=103,jp=104,Qp=200,em=201,tm=202,nm=203,qf=204,Yf=205,im=206,sm=207,rm=208,om=209,am=210,lm=211,cm=212,hm=213,um=214,Gc=0,Hc=1,Wc=2,Go=3,Xc=4,qc=5,Yc=6,Zc=7,Zf=0,fm=1,dm=2,Vi=0,$f=1,Kf=2,Jf=3,jf=4,Qf=5,ed=6,td=7,nd=300,lr=301,$r=302,wh=303,Th=304,Ml=306,$c=1e3,Qi=1001,Kc=1002,wn=1003,pm=1004,Sl=1005,En=1006,Ah=1007,cr=1008,ti=1009,id=1010,sd=1011,ta=1012,Eh=1013,Gi=1014,Pi=1015,Hi=1016,Ch=1017,Rh=1018,na=1020,rd=35902,od=35899,ad=1021,ld=1022,Ii=1023,ts=1026,hr=1027,Ph=1028,Ih=1029,ur=1030,Lh=1031,Dh=1033,wl=33776,Tl=33777,Al=33778,El=33779,Uh=35840,Nh=35841,kh=35842,Fh=35843,Oh=36196,Bh=37492,zh=37496,Vh=37488,Gh=37489,Cl=37490,Hh=37491,Wh=37808,Xh=37809,qh=37810,Yh=37811,Zh=37812,$h=37813,Kh=37814,Jh=37815,jh=37816,Qh=37817,eu=37818,tu=37819,nu=37820,iu=37821,su=36492,ru=36494,ou=36495,au=36283,lu=36284,Rl=36285,cu=36286,$a=2300,Jc=2301,zc=2302,If=2303,Lf=2400,Df=2401,Uf=2402,mm=3200,hu=0,gm=1,Rs="",An="srgb",Ka="srgb-linear",Ja="linear",Rt="srgb",Vc=7680,xm=519,ym=512,_m=513,vm=514,uu=515,bm=516,Mm=517,fu=518,Sm=519,wm=35044,Wi=35048,cd="300 es",Bi=2e3,Ho=2001;dp={},Wo=null;Cm={[Gc]:Hc,[Wc]:Yc,[Xc]:Zc,[Go]:qc,[Hc]:Gc,[Yc]:Wc,[Zc]:Xc,[qc]:Go},ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pp=1234567,Xa=Math.PI/180,Xo=180/Math.PI;Ps={DEG2RAD:Xa,RAD2DEG:Xo,generateUUID:Kr,clamp:gt,euclideanModulo:ud,mapLinear:Hx,inverseLerp:Wx,lerp:qa,damp:Xx,pingpong:qx,smoothstep:Yx,smootherstep:Zx,randInt:$x,randFloat:Kx,randFloatSpread:Jx,seededRandom:jx,degToRad:Qx,radToDeg:ey,isPowerOfTwo:ty,ceilPowerOfTwo:ny,floorPowerOfTwo:iy,setQuaternionFromProperEuler:sy,normalize:Yn,denormalize:zo},Ce=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,a=Math.sin(a*v)/T,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return af.copy(this).projectOnVector(e),this.sub(af)}reflect(e){return this.sub(af.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},af=new z,mp=new Cn,rt=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],T=s[4],_=s[7],S=s[2],b=s[5],w=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*p+a*T+l*b,r[6]=o*m+a*_+l*w,r[1]=c*x+h*v+d*S,r[4]=c*p+h*T+d*b,r[7]=c*m+h*_+d*w,r[2]=u*x+f*v+g*S,r[5]=u*p+f*T+g*b,r[8]=u*m+f*_+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lf.makeScale(e,t)),this}rotate(e){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lf.makeRotation(-e)),this}translate(e,t){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lf=new rt,gp=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);yt=ry();jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ao===void 0&&(Ao=ja("canvas")),Ao.width=e.width,Ao.height=e.height;let s=Ao.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=As(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(As(t[i]/255)*255):t[i]=As(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},oy=0,qo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cf(s[o].image)):r.push(cf(s[o]))}else r=cf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};ay=0,hf=new z,Zn=class n extends ns{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,s=Qi,r=En,o=cr,a=Ii,l=ti,c=n.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ay++}),this.uuid=Kr(),this.name="",this.source=new qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $c:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $c:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=nd;Zn.DEFAULT_ANISOTROPY=1;Yt=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(f+1)/2,S=(m+1)/2,b=(h+u)/4,w=(d+x)/4,y=(g+p)/4;return T>_&&T>S?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=b/i,r=w/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=y/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=w/r,s=y/r),this.set(i,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qc=class extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Zn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qa=class extends Zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},eh=class extends Zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},kt=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p)}set(e,t,i,s,r,o,a,l,c,h,d,u,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Eo.setFromMatrixColumn(e,0).length(),r=1/Eo.setFromMatrixColumn(e,1).length(),o=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ly,e,cy)}lookAt(e,t,i){let s=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ks.crossVectors(i,hi),Ks.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ks.crossVectors(i,hi)),Ks.normalize(),yc.crossVectors(hi,Ks),s[0]=Ks.x,s[4]=yc.x,s[8]=hi.x,s[1]=Ks.y,s[5]=yc.y,s[9]=hi.y,s[2]=Ks.z,s[6]=yc.z,s[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],T=i[7],_=i[11],S=i[15],b=s[0],w=s[4],y=s[8],A=s[12],P=s[1],U=s[5],O=s[9],q=s[13],k=s[2],H=s[6],X=s[10],G=s[14],Q=s[3],J=s[7],D=s[11],V=s[15];return r[0]=o*b+a*P+l*k+c*Q,r[4]=o*w+a*U+l*H+c*J,r[8]=o*y+a*O+l*X+c*D,r[12]=o*A+a*q+l*G+c*V,r[1]=h*b+d*P+u*k+f*Q,r[5]=h*w+d*U+u*H+f*J,r[9]=h*y+d*O+u*X+f*D,r[13]=h*A+d*q+u*G+f*V,r[2]=g*b+x*P+p*k+m*Q,r[6]=g*w+x*U+p*H+m*J,r[10]=g*y+x*O+p*X+m*D,r[14]=g*A+x*q+p*G+m*V,r[3]=v*b+T*P+_*k+S*Q,r[7]=v*w+T*U+_*H+S*J,r[11]=v*y+T*O+_*X+S*D,r[15]=v*A+T*q+_*G+S*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=l*f-c*u,T=a*f-c*d,_=a*u-l*d,S=o*f-c*h,b=o*u-l*h,w=o*d-a*h;return t*(x*v-p*T+m*_)-i*(g*v-p*S+m*b)+s*(g*T-x*S+m*w)-r*(g*_-x*b+p*w)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*a-i*o,T=t*l-s*o,_=t*c-r*o,S=i*l-s*a,b=i*c-r*a,w=s*c-r*l,y=h*x-d*g,A=h*p-u*g,P=h*m-f*g,U=d*p-u*x,O=d*m-f*x,q=u*m-f*p,k=v*q-T*O+_*U+S*P-b*A+w*y;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(a*q-l*O+c*U)*H,e[1]=(s*O-i*q-r*U)*H,e[2]=(x*w-p*b+m*S)*H,e[3]=(u*b-d*w-f*S)*H,e[4]=(l*P-o*q-c*A)*H,e[5]=(t*q-s*P+r*A)*H,e[6]=(p*_-g*w-m*T)*H,e[7]=(h*w-u*_+f*T)*H,e[8]=(o*O-a*P+c*y)*H,e[9]=(i*P-t*O-r*y)*H,e[10]=(g*b-x*_+m*v)*H,e[11]=(d*_-h*b-f*v)*H,e[12]=(a*A-o*U-l*y)*H,e[13]=(t*U-i*A+s*y)*H,e[14]=(x*T-g*S-p*v)*H,e[15]=(h*S-d*T+u*v)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,p=o*d,m=a*d,v=l*c,T=l*h,_=l*d,S=i.x,b=i.y,w=i.z;return s[0]=(1-(x+m))*S,s[1]=(f+_)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(f-_)*b,s[5]=(1-(u+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+T)*w,s[9]=(p-v)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Eo.set(s[0],s[1],s[2]).length(),a=Eo.set(s[4],s[5],s[6]).length(),l=Eo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ki.copy(this);let c=1/o,h=1/a,d=1/l;return ki.elements[0]*=c,ki.elements[1]*=c,ki.elements[2]*=c,ki.elements[4]*=h,ki.elements[5]*=h,ki.elements[6]*=h,ki.elements[8]*=d,ki.elements[9]*=d,ki.elements[10]*=d,t.setFromRotationMatrix(ki),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Bi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ho)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Bi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ho)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Eo=new z,ki=new kt,ly=new z(0,0,0),cy=new z(1,1,1),Ks=new z,yc=new z,hi=new z,yp=new kt,_p=new Cn,Es=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _p.setFromEuler(this),this.setFromQuaternion(_p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Es.DEFAULT_ORDER="XYZ";Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hy=0,vp=new z,Co=new Cn,bs=new kt,_c=new z,Oa=new z,uy=new z,fy=new Cn,bp=new z(1,0,0),Mp=new z(0,1,0),Sp=new z(0,0,1),wp={type:"added"},dy={type:"removed"},Ro={type:"childadded",child:null},uf={type:"childremoved",child:null},Ft=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Es,i=new Cn,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new rt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Co.setFromAxisAngle(e,t),this.quaternion.multiply(Co),this}rotateOnWorldAxis(e,t){return Co.setFromAxisAngle(e,t),this.quaternion.premultiply(Co),this}rotateX(e){return this.rotateOnAxis(bp,e)}rotateY(e){return this.rotateOnAxis(Mp,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return vp.copy(e).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bp,e)}translateY(e){return this.translateOnAxis(Mp,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_c.copy(e):_c.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Oa,_c,this.up):bs.lookAt(_c,Oa,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Co.setFromRotationMatrix(bs),this.quaternion.premultiply(Co.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wp),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(dy),uf.child=e,this.dispatchEvent(uf),uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wp),Ro.child=e,this.dispatchEvent(Ro),Ro.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,uy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,fy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ft.DEFAULT_UP=new z(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ut=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},py={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(py)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Js={h:0,s:0,l:0},vc={h:0,s:0,l:0};Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=ud(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ff(o,r,e+1/3),this.g=ff(o,r,e),this.b=ff(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=An){function i(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=An){let i=Rm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Vo(e.r),this.g=Vo(e.g),this.b=Vo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return yt.workingToColorSpace(Bn.copy(this),e),Math.round(gt(Bn.r*255,0,255))*65536+Math.round(gt(Bn.g*255,0,255))*256+Math.round(gt(Bn.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=An){yt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,s=Bn.b;return e!==An?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Js),this.setHSL(Js.h+e,Js.s+t,Js.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Js),e.getHSL(vc);let i=qa(Js.h,vc.h,t),s=qa(Js.s,vc.s,t),r=qa(Js.l,vc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Fe;Fe.NAMES=Rm;Vr=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Es,this.environmentIntensity=1,this.environmentRotation=new Es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new z,Ms=new z,df=new z,Ss=new z,Po=new z,Io=new z,Tp=new z,pf=new z,mf=new z,gf=new z,xf=new Yt,yf=new Yt,_f=new Yt,tr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fi.subVectors(s,t),Ms.subVectors(i,t),df.subVectors(e,t);let o=Fi.dot(Fi),a=Fi.dot(Ms),l=Fi.dot(df),c=Ms.dot(Ms),h=Ms.dot(df),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,Ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ss.x),l.addScaledVector(o,Ss.y),l.addScaledVector(a,Ss.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return xf.setScalar(0),yf.setScalar(0),_f.setScalar(0),xf.fromBufferAttribute(e,t),yf.fromBufferAttribute(e,i),_f.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xf,r.x),o.addScaledVector(yf,r.y),o.addScaledVector(_f,r.z),o}static isFrontFacing(e,t,i,s){return Fi.subVectors(i,t),Ms.subVectors(e,t),Fi.cross(Ms).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),Fi.cross(Ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Po.subVectors(s,i),Io.subVectors(r,i),pf.subVectors(e,i);let l=Po.dot(pf),c=Io.dot(pf);if(l<=0&&c<=0)return t.copy(i);mf.subVectors(e,s);let h=Po.dot(mf),d=Io.dot(mf);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Po,o);gf.subVectors(e,r);let f=Po.dot(gf),g=Io.dot(gf);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Io,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return Tp.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Tp,a);let m=1/(p+x+u);return o=x*m,a=u*m,t.copy(i).addScaledVector(Po,o).addScaledVector(Io,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Oi):Oi.fromBufferAttribute(r,o),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bc.copy(i.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ba),Mc.subVectors(this.max,Ba),Lo.subVectors(e.a,Ba),Do.subVectors(e.b,Ba),Uo.subVectors(e.c,Ba),js.subVectors(Do,Lo),Qs.subVectors(Uo,Do),kr.subVectors(Lo,Uo);let t=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-kr.z,kr.y,js.z,0,-js.x,Qs.z,0,-Qs.x,kr.z,0,-kr.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-kr.y,kr.x,0];return!vf(t,Lo,Do,Uo,Mc)||(t=[1,0,0,0,1,0,0,0,1],!vf(t,Lo,Do,Uo,Mc))?!1:(Sc.crossVectors(js,Qs),t=[Sc.x,Sc.y,Sc.z],vf(t,Lo,Do,Uo,Mc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ws=[new z,new z,new z,new z,new z,new z,new z,new z],Oi=new z,bc=new is,Lo=new z,Do=new z,Uo=new z,js=new z,Qs=new z,kr=new z,Ba=new z,Mc=new z,Sc=new z,Fr=new z;dn=new z,wc=new Ce,my=0,Vt=class extends ns{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:my++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=wm,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),i=Yn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),i=Yn(i,this.array),s=Yn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),i=Yn(i,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}},el=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},tl=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},et=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},gy=new is,za=new z,bf=new z,nr=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(bf)),this.expandByPoint(za.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xy=0,Ci=new kt,Mf=new Ft,No=new z,ui=new is,Va=new is,Sn=new z,wt=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vx(e)?tl:el)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,i){return Ci.makeTranslation(e,t,i),this.applyMatrix4(Ci),this}scale(e,t,i){return Ci.makeScale(e,t,i),this.applyMatrix4(Ci),this}lookAt(e){return Mf.lookAt(e),Mf.updateMatrix(),this.applyMatrix4(Mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Va.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ui.min,Va.min),ui.expandByPoint(Sn),Sn.addVectors(ui.max,Va.max),ui.expandByPoint(Sn)):(ui.expandByPoint(Va.min),ui.expandByPoint(Va.max))}ui.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Sn.fromBufferAttribute(a,c),l&&(No.fromBufferAttribute(e,c),Sn.add(No)),s=Math.max(s,i.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let y=0;y<i.count;y++)a[y]=new z,l[y]=new z;let c=new z,h=new z,d=new z,u=new Ce,f=new Ce,g=new Ce,x=new z,p=new z;function m(y,A,P){c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),u.fromBufferAttribute(r,y),f.fromBufferAttribute(r,A),g.fromBufferAttribute(r,P),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let U=1/(f.x*g.y-g.x*f.y);isFinite(U)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(U),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(U),a[y].add(x),a[A].add(x),a[P].add(x),l[y].add(p),l[A].add(p),l[P].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,A=v.length;y<A;++y){let P=v[y],U=P.start,O=P.count;for(let q=U,k=U+O;q<k;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let T=new z,_=new z,S=new z,b=new z;function w(y){S.fromBufferAttribute(s,y),b.copy(S);let A=a[y];T.copy(A),T.sub(S.multiplyScalar(S.dot(A))).normalize(),_.crossVectors(b,A);let U=_.dot(l[y])<0?-1:1;o.setXYZW(y,T.x,T.y,T.z,U)}for(let y=0,A=v.length;y<A;++y){let P=v[y],U=P.start,O=P.count;for(let q=U,k=U+O;q<k;q+=3)w(e.getX(q+0)),w(e.getX(q+1)),w(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new Vt(u,h,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new z,yy=new z,_y=new rt,fi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Sf.subVectors(i,t).cross(yy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Sf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||_y.getNormalMatrix(e),s=this.coplanarPoint(Sf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vy=0,ir=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=ls,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qf,this.blendDst=Yf,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new fi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ts=new z,wf=new z,Tc=new z,Ac=new z,nl=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){wf.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ac.copy(this.origin).sub(wf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tc),a=Ac.dot(this.direction),l=-Ac.dot(Tc),c=Ac.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wf).addScaledVector(Tc,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let i=Ts.dot(this.direction),s=Ts.dot(Ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=i.x-o.x,v=i.y-o.y,T=i.z-o.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h),w,y,A,P,U,O,q,k,H,X,G,Q;if(_>=S&&_>=b?(A=l,O=d,H=g,Q=m,l>=0?(w=c,y=h,P=u,U=f,q=x,k=p,X=v,G=T):(w=h,y=c,P=f,U=u,q=p,k=x,X=T,G=v)):S>=b?(A=c,O=u,H=x,Q=v,c>=0?(w=h,y=l,P=f,U=d,q=p,k=g,X=T,G=m):(w=l,y=h,P=d,U=f,q=g,k=p,X=m,G=T)):(A=h,O=f,H=p,Q=T,h>=0?(w=l,y=c,P=d,U=u,q=g,k=x,X=m,G=v):(w=c,y=l,P=u,U=d,q=x,k=g,X=v,G=m)),A===0)return null;let J=w/A,D=y/A,V=1/A,W=P-J*O,oe=U-D*O,Te=q-J*H,Y=k-D*H,ee=X-J*Q,C=G-D*Q,N=ee*Y-C*Te,L=W*C-oe*ee,ie=Te*oe-Y*W;if(s){if(N<0||L<0||ie<0)return null}else if((N<0||L<0||ie<0)&&(N>0||L>0||ie>0))return null;let ce=N+L+ie;if(ce===0)return null;let ye=V*(N*O+L*H+ie*Q);return(ce>0?ye<0:ye>0)?null:this.at(ye/ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.combine=Zf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ap=new kt,Or=new nl,Ec=new nr,Ep=new z,Cc=new z,Rc=new z,Pc=new z,Tf=new z,Ic=new z,Cp=new z,Lc=new z,mt=class extends Ft{constructor(e=new wt,t=new Tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ic.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Tf.fromBufferAttribute(d,e),o?Ic.addScaledVector(Tf,h):Ic.addScaledVector(Tf.sub(t),h))}t.add(Ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Or.copy(e.ray).recast(e.near),!(Ec.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Ec,Ep)===null||Or.origin.distanceToSquared(Ep)>(e.far-e.near)**2))&&(Ap.copy(r).invert(),Or.copy(e.ray).applyMatrix4(Ap),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,S=T;_<S;_+=3){let b=a.getX(_),w=a.getX(_+1),y=a.getX(_+2);s=Dc(this,m,e,i,c,h,d,b,w,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),T=a.getX(p+1),_=a.getX(p+2);s=Dc(this,o,e,i,c,h,d,v,T,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=v,S=T;_<S;_+=3){let b=_,w=_+1,y=_+2;s=Dc(this,m,e,i,c,h,d,b,w,y),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,T=p+1,_=p+2;s=Dc(this,o,e,i,c,h,d,v,T,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};il=class extends Zn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=wn,h=wn,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$o=class extends Vt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ko=new kt,Rp=new kt,Uc=[],Pp=new is,My=new kt,Ga=new mt,Ha=new nr,di=class extends mt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $o(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,My)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ko),Pp.copy(e.boundingBox).applyMatrix4(ko),this.boundingBox.union(Pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ko),Ha.copy(e.boundingSphere).applyMatrix4(ko),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ko),Rp.multiplyMatrices(i,ko),Ga.matrixWorld=Rp,Ga.raycast(e,Uc);for(let o=0,a=Uc.length;o<a;o++){let l=Uc[o];l.instanceId=r,l.object=this,t.push(l)}Uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $o(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(s*this.count),s,this.count,Ph,Pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Br=new nr,Sy=new Ce(.5,.5),Nc=new z,Ko=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],T=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,f-h,m-g,S-v).normalize(),s[1].setComponents(c+o,f+h,m+g,S+v).normalize(),s[2].setComponents(c+a,f+d,m+x,S+T).normalize(),s[3].setComponents(c-a,f-d,m-x,S-T).normalize(),i)s[4].setComponents(l,u,p,_).normalize(),s[5].setComponents(c-l,f-u,m-p,S-_).normalize();else if(s[4].setComponents(c-l,f-u,m-p,S-_).normalize(),t===Bi)s[5].setComponents(c+l,f+u,m+p,S+_).normalize();else if(t===Ho)s[5].setComponents(l,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=Sy.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Nc.x=s.normal.x>0?e.max.x:e.min.x,Nc.y=s.normal.y>0?e.max.y:e.min.y,Nc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sl=class extends Zn{constructor(e=[],t=lr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gr=class extends Zn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sr=class extends Zn{constructor(e,t,i=Gi,s,r,o,a=wn,l=wn,c,h=ts,d=1){if(h!==ts&&h!==hr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},th=class extends sr{constructor(e,t=Gi,i=lr,s,r,o=wn,a=wn,l,c=ts){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},rl=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zn=class n extends wt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2));function g(x,p,m,v,T,_,S,b,w,y,A){let P=_/w,U=S/y,O=_/2,q=S/2,k=b/2,H=w+1,X=y+1,G=0,Q=0,J=new z;for(let D=0;D<X;D++){let V=D*U-q;for(let W=0;W<H;W++){let oe=W*P-O;J[x]=oe*v,J[p]=V*T,J[m]=k,c.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[m]=b>0?1:-1,h.push(J.x,J.y,J.z),d.push(W/w),d.push(1-D/y),G+=1}}for(let D=0;D<y;D++)for(let V=0;V<w;V++){let W=u+V+H*D,oe=u+V+H*(D+1),Te=u+(V+1)+H*(D+1),Y=u+(V+1)+H*D;l.push(W,oe,Y),l.push(oe,Te,Y),Q+=6}a.addGroup(f,Q,A),f+=Q,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ol=class n extends wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new Ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rn=class n extends wt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],p=i/2,m=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function v(){let _=new z,S=new z,b=0,w=(t-e)/i;for(let y=0;y<=r;y++){let A=[],P=y/r,U=P*(t-e)+e;for(let O=0;O<=s;O++){let q=O/s,k=q*l+a,H=Math.sin(k),X=Math.cos(k);S.x=U*H,S.y=-P*i+p,S.z=U*X,d.push(S.x,S.y,S.z),_.set(H,w,X).normalize(),u.push(_.x,_.y,_.z),f.push(q,1-P),A.push(g++)}x.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let P=x[A][y],U=x[A+1][y],O=x[A+1][y+1],q=x[A][y+1];(e>0||A!==0)&&(h.push(P,U,q),b+=3),(t>0||A!==r-1)&&(h.push(U,O,q),b+=3)}c.addGroup(m,b,0),m+=b}function T(_){let S=g,b=new Ce,w=new z,y=0,A=_===!0?e:t,P=_===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,p*P,0),u.push(0,P,0),f.push(.5,.5),g++;let U=g;for(let O=0;O<=s;O++){let k=O/s*l+a,H=Math.cos(k),X=Math.sin(k);w.x=A*X,w.y=p*P,w.z=A*H,d.push(w.x,w.y,w.z),u.push(0,P,0),b.x=H*.5+.5,b.y=X*.5*P+.5,f.push(b.x,b.y),g++}for(let O=0;O<s;O++){let q=S+O,k=U+O;_===!0?h.push(k,k+1,q):h.push(k+1,k,q),y+=3}c.addGroup(m,y,_===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},al=class n extends Rn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jo=class n extends wt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new z,_=new z,S=new z;for(let b=0;b<t.length;b+=3)f(t[b+0],T),f(t[b+1],_),f(t[b+2],S),l(T,_,S,v)}function l(v,T,_,S){let b=S+1,w=[];for(let y=0;y<=b;y++){w[y]=[];let A=v.clone().lerp(_,y/b),P=T.clone().lerp(_,y/b),U=b-y;for(let O=0;O<=U;O++)O===0&&y===b?w[y][O]=A:w[y][O]=A.clone().lerp(P,O/U)}for(let y=0;y<b;y++)for(let A=0;A<2*(b-y)-1;A++){let P=Math.floor(A/2);A%2===0?(u(w[y][P+1]),u(w[y+1][P]),u(w[y][P])):(u(w[y][P+1]),u(w[y+1][P+1]),u(w[y+1][P]))}}function c(v){let T=new z;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(v),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function h(){let v=new z;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let _=p(v)/2/Math.PI+.5,S=m(v)/Math.PI+.5;o.push(_,1-S)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let T=o[v+0],_=o[v+2],S=o[v+4],b=Math.max(T,_,S),w=Math.min(T,_,S);b>.9&&w<.1&&(T<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,T){let _=v*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function g(){let v=new z,T=new z,_=new z,S=new z,b=new Ce,w=new Ce,y=new Ce;for(let A=0,P=0;A<r.length;A+=9,P+=6){v.set(r[A+0],r[A+1],r[A+2]),T.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),b.set(o[P+0],o[P+1]),w.set(o[P+2],o[P+3]),y.set(o[P+4],o[P+5]),S.copy(v).add(T).add(_).divideScalar(3);let U=p(S);x(b,P+0,v,U),x(w,P+2,T,U),x(y,P+4,_,U)}}function x(v,T,_,S){S<0&&v.x===1&&(o[T]=v.x-1),_.x===0&&_.z===0&&(o[T]=S/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ce:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new kt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jo=class extends pi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nh=class extends jo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ip=new z,Lp=new z,Af=new fd,Ef=new fd,Cf=new fd,ih=class extends pi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Lp.subVectors(s[0],s[1]).add(s[0]),c=Lp);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ip.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ip),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Af.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,p),Ef.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,p),Cf.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Af.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Ef.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Cf.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Af.calc(l),Ef.calc(l),Cf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ll=class extends pi{constructor(e=new Ce,t=new Ce,i=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Za(e,s.x,r.x,o.x,a.x),Za(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sh=class extends pi{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Za(e,s.x,r.x,o.x,a.x),Za(e,s.y,r.y,o.y,a.y),Za(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends pi{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rh=class extends pi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends pi{constructor(e=new Ce,t=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(e,s.x,r.x,o.x),Ya(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends pi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(e,s.x,r.x,o.x),Ya(e,s.y,r.y,o.y),Ya(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Dp(a,l.x,c.x,h.x,d.x),Dp(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Nf=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:ih,CubicBezierCurve:ll,CubicBezierCurve3:sh,EllipseCurve:jo,LineCurve:cl,LineCurve3:rh,QuadraticBezierCurve:hl,QuadraticBezierCurve3:oh,SplineCurve:ul}),ah=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Nf[s.type]().fromJSON(s))}return this}},fl=class extends ah{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new cl(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new hl(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ll(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ul(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new jo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},zi=class extends fl{constructor(e){super(e),this.uuid=Kr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new fl().fromJSON(s))}return this}};Of=class{static triangulate(e,t,i=2){return Iy(e,t,i)}},es=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Np(e),kp(i,e);let o=e.length;t.forEach(Np);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,kp(i,t[l]);let a=Of.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Wr=class n extends wt{constructor(e=new zi([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Zy,T,_=!1,S,b,w,y;if(m){T=m.getSpacedPoints(h),_=!0,u=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,ae),b=new z,w=new z,y=new z}u||(p=0,f=0,g=0,x=0);let A=a.extractPoints(c),P=A.shape,U=A.holes;if(!es.isClockWise(P)){P=P.reverse();for(let ae=0,se=U.length;ae<se;ae++){let he=U[ae];es.isClockWise(he)&&(U[ae]=he.reverse())}}function q(ae){let he=10000000000000001e-36,de=ae[0];for(let _e=1;_e<=ae.length;_e++){let me=_e%ae.length,F=ae[me],K=F.x-de.x,le=F.y-de.y,I=K*K+le*le,re=Math.max(Math.abs(F.x),Math.abs(F.y),Math.abs(de.x),Math.abs(de.y)),we=he*re*re;if(I<=we){ae.splice(me,1),_e--;continue}de=F}}q(P),U.forEach(q);let k=U.length,H=P;for(let ae=0;ae<k;ae++){let se=U[ae];P=P.concat(se)}function X(ae,se,he){return se||st("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(se,he)}let G=P.length;function Q(ae,se,he){let de,_e,me,F=ae.x-se.x,K=ae.y-se.y,le=he.x-ae.x,I=he.y-ae.y,re=F*F+K*K,we=F*I-K*le;if(Math.abs(we)>Number.EPSILON){let E=Math.sqrt(re),M=Math.sqrt(le*le+I*I),B=se.x-K/E,Z=se.y+F/E,te=he.x-I/M,ve=he.y+le/M,be=((te-B)*I-(ve-Z)*le)/(F*I-K*le);de=B+F*be-ae.x,_e=Z+K*be-ae.y;let pe=de*de+_e*_e;if(pe<=2)return new Ce(de,_e);me=Math.sqrt(pe/2)}else{let E=!1;F>Number.EPSILON?le>Number.EPSILON&&(E=!0):F<-Number.EPSILON?le<-Number.EPSILON&&(E=!0):Math.sign(K)===Math.sign(I)&&(E=!0),E?(de=-K,_e=F,me=Math.sqrt(re)):(de=F,_e=K,me=Math.sqrt(re/2))}return new Ce(de/me,_e/me)}let J=[];for(let ae=0,se=H.length,he=se-1,de=ae+1;ae<se;ae++,he++,de++)he===se&&(he=0),de===se&&(de=0),J[ae]=Q(H[ae],H[he],H[de]);let D=[],V,W=J.concat();for(let ae=0,se=k;ae<se;ae++){let he=U[ae];V=[];for(let de=0,_e=he.length,me=_e-1,F=de+1;de<_e;de++,me++,F++)me===_e&&(me=0),F===_e&&(F=0),V[de]=Q(he[de],he[me],he[F]);D.push(V),W=W.concat(V)}let oe;if(p===0)oe=es.triangulateShape(H,U);else{let ae=[],se=[];for(let he=0;he<p;he++){let de=he/p,_e=f*Math.cos(de*Math.PI/2),me=g*Math.sin(de*Math.PI/2)+x;for(let F=0,K=H.length;F<K;F++){let le=X(H[F],J[F],me);L(le.x,le.y,-_e),de===0&&ae.push(le)}for(let F=0,K=k;F<K;F++){let le=U[F];V=D[F];let I=[];for(let re=0,we=le.length;re<we;re++){let E=X(le[re],V[re],me);L(E.x,E.y,-_e),de===0&&I.push(E)}de===0&&se.push(I)}}oe=es.triangulateShape(ae,se)}let Te=oe.length,Y=g+x;for(let ae=0;ae<G;ae++){let se=u?X(P[ae],W[ae],Y):P[ae];_?(w.copy(S.normals[0]).multiplyScalar(se.x),b.copy(S.binormals[0]).multiplyScalar(se.y),y.copy(T[0]).add(w).add(b),L(y.x,y.y,y.z)):L(se.x,se.y,0)}for(let ae=1;ae<=h;ae++)for(let se=0;se<G;se++){let he=u?X(P[se],W[se],Y):P[se];_?(w.copy(S.normals[ae]).multiplyScalar(he.x),b.copy(S.binormals[ae]).multiplyScalar(he.y),y.copy(T[ae]).add(w).add(b),L(y.x,y.y,y.z)):L(he.x,he.y,d/h*ae)}for(let ae=p-1;ae>=0;ae--){let se=ae/p,he=f*Math.cos(se*Math.PI/2),de=g*Math.sin(se*Math.PI/2)+x;for(let _e=0,me=H.length;_e<me;_e++){let F=X(H[_e],J[_e],de);L(F.x,F.y,d+he)}for(let _e=0,me=U.length;_e<me;_e++){let F=U[_e];V=D[_e];for(let K=0,le=F.length;K<le;K++){let I=X(F[K],V[K],de);_?L(I.x,I.y+T[h-1].y,T[h-1].x+he):L(I.x,I.y,d+he)}}}ee(),C();function ee(){let ae=s.length/3;if(u){let se=0,he=G*se;for(let de=0;de<Te;de++){let _e=oe[de];ie(_e[2]+he,_e[1]+he,_e[0]+he)}se=h+p*2,he=G*se;for(let de=0;de<Te;de++){let _e=oe[de];ie(_e[0]+he,_e[1]+he,_e[2]+he)}}else{for(let se=0;se<Te;se++){let he=oe[se];ie(he[2],he[1],he[0])}for(let se=0;se<Te;se++){let he=oe[se];ie(he[0]+G*h,he[1]+G*h,he[2]+G*h)}}i.addGroup(ae,s.length/3-ae,0)}function C(){let ae=s.length/3,se=0;N(H,se),se+=H.length;for(let he=0,de=U.length;he<de;he++){let _e=U[he];N(_e,se),se+=_e.length}i.addGroup(ae,s.length/3-ae,1)}function N(ae,se){let he=ae.length;for(;--he>=0;){let de=he,_e=he-1;_e<0&&(_e=ae.length-1);for(let me=0,F=h+p*2;me<F;me++){let K=G*me,le=G*(me+1),I=se+de+K,re=se+_e+K,we=se+_e+le,E=se+de+le;ce(I,re,we,E)}}}function L(ae,se,he){l.push(ae),l.push(se),l.push(he)}function ie(ae,se,he){ye(ae),ye(se),ye(he);let de=s.length/3,_e=v.generateTopUV(i,s,de-3,de-2,de-1);Se(_e[0]),Se(_e[1]),Se(_e[2])}function ce(ae,se,he,de){ye(ae),ye(se),ye(de),ye(se),ye(he),ye(de);let _e=s.length/3,me=v.generateSideWallUV(i,s,_e-6,_e-3,_e-2,_e-1);Se(me[0]),Se(me[1]),Se(me[3]),Se(me[1]),Se(me[2]),Se(me[3])}function ye(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function Se(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $y(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Nf[s.type]().fromJSON(s)),new n(i,e.options)}},Zy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Ce(r,o),new Ce(a,l),new Ce(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-d),new Ce(u,1-g),new Ce(x,1-m)]:[new Ce(a,1-l),new Ce(h,1-d),new Ce(f,1-g),new Ce(p,1-m)]}};mi=class n extends Jo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pn=class n extends Jo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ln=class n extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*u-o;for(let T=0;T<c;T++){let _=T*d-r;g.push(_,-v,0),x.push(0,0,1),p.push(T/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let T=v+c*m,_=v+c*(m+1),S=v+1+c*(m+1),b=v+1+c*m;f.push(T,_,b),f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ss=class n extends wt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new z,g=new Ce;for(let x=0;x<=s;x++){for(let p=0;p<=i;p++){let m=r+p/i*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let p=x*(i+1);for(let m=0;m<i;m++){let v=m+p,T=v,_=v+i+1,S=v+i+2,b=v+1;a.push(T,_,b),a.push(_,S,b)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},gl=class n extends wt{constructor(e=new zi([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;es.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];es.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=es.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],T=v[0]+d,_=v[1]+d,S=v[2]+d;i.push(T,_,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ky(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};Xr=class n extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new z,u=new z,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],T=m/i,_=o+T*a,S=e*Math.cos(_),b=Math.sqrt(e*e-S*S),w=0;m===0&&o===0?w=.5/t:m===i&&l===Math.PI&&(w=-.5/t);for(let y=0;y<=t;y++){let A=y/t,P=s+A*r;d.x=-b*Math.cos(P),d.y=S,d.z=b*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(A+w,1-T),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let T=h[m][v+1],_=h[m][v],S=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&f.push(T,_,b),(m!==i-1||l<Math.PI)&&f.push(_,S,b)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},xl=class n extends Jo{constructor(e=1,t=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ri=class n extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new z,f=new z,g=new z;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,_=(s+1)*x+p;l.push(m,v,_),l.push(v,T,_)}this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Um={clone:Jr,merge:Gn},jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jy,this.fragmentShader=Qy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=Jy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lh=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vn=class extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ch=class extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hh=class extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};rr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uh=class extends rr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Df:r=e,a=2*t-i;break;case Uf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Df:o=e,l=2*i-t;break;case Uf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+v*o[c+S]+T*o[l+S]+_*o[d+S];return r}},fh=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},dh=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ph=class extends rr{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-t)/(s-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=f*u+g*2,v=d[m],T=d[m+1],_=e*u+g*2,S=h[_],b=h[_+1],w=t_(i,t,v,S,s);r[g]=Nm(w,x,T,b,p)}return r}};gi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fo(t,this.TimeBufferType),this.values=Fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fo(e.times,Array),values:Fo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Rf(e.settings)&&(i.settings={inTangents:Fo(e.settings.inTangents,Array),outTangents:Fo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ph(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case Jc:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break;case If:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return If}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Rf(this.settings)&&(Op(this.settings.inTangents,e),Op(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Rf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Jc;or=class extends gi{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=$a;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;mh=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};mh.prototype.ValueTypeName="color";gh=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};gh.prototype.ValueTypeName="number";xh=class extends rr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},yl=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new xh(this.times,this.values,this.getValueSize(),e)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;ar=class extends gi{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=$a;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;yh=class extends gi{constructor(e,t,i,s){super(e,t,i,s)}};yh.prototype.ValueTypeName="vector";_h=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},km=new _h,vh=class{constructor(e){this.manager=e!==void 0?e:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";_l=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qr=class extends _l{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pf=new kt,Bp=new z,zp=new z,bh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ko,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bp),zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ho||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oc=new z,Bc=new Cn,ji=new z,vl=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,Bc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Bc,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Oc,Bc,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Bc,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},er=new z,Vp=new Ce,Gp=new Ce,Qn=class extends vl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xo*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Vp,Gp),t.subVectors(Gp,Vp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rs=class extends vl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bf=class extends bh{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends _l{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Oo=-90,Bo=1,Mh=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Oo,Bo,e,t);s.layers=this.layers,this.add(s);let r=new Qn(Oo,Bo,e,t);r.layers=this.layers,this.add(r);let o=new Qn(Oo,Bo,e,t);o.layers=this.layers,this.add(o);let a=new Qn(Oo,Bo,e,t);a.layers=this.layers,this.add(a);let l=new Qn(Oo,Bo,e,t);l.layers=this.layers,this.add(l);let c=new Qn(Oo,Bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sh=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},pd="\\[\\]\\.:\\/",n_=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",i_="[^"+pd.replace("\\.","")+"]",s_=/((?:WC+[\/:])*)/.source.replace("WC",md),r_=/(WCOD+)?/.source.replace("WCOD",i_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),l_=new RegExp("^"+s_+r_+o_+a_+"$"),c_=["material","materials","bones","map"],zf=class{constructor(e,t,i){let s=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=l_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);c_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=zf;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Vw=new Float32Array(1),Hp=new kt,bl=class{constructor(e,t,i=0,s=1/0){this.ray=new nl(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Yo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Hp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hp),this}intersectObject(e,t=!0,i=[]){return Vf(e,this,i,t),i.sort(Wp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Vf(e[s],this,i,t);return i.sort(Wp),i}};Gf=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186")});function sg(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function x_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function Q2(n,e,t,i,s,r){let o=new Fe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let _=v.backgroundBlurriness>0;T=e.get(T,_)}return T}function g(v){let T=!1,_=f(v);_===null?p(o,a):_&&_.isColor&&(p(_,1),T=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(v,T){let _=f(T);_&&(_.isCubeTexture||_.mapping===Ml)?(c===void 0&&(c=new mt(new zn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Jr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j2.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rg),c.material.toneMapped=yt.getTransfer(_.colorSpace)!==Rt,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new mt(new ln(2,2),new nn({name:"BackgroundMaterial",uniforms:Jr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=yt.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(du,dd(n)),t.buffers.color.setClear(du.r,du.g,du.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,T=1){o.set(v),a=T,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function eb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(U,O,q,k,H){let X=!1,G=d(U,k,q,O);r!==G&&(r=G,c(r.object)),X=f(U,k,q,H),X&&g(U,k,q,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(U,O,q,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,O,q,k){let H=k.wireframe===!0,X=i[O.id];X===void 0&&(X={},i[O.id]=X);let G=U.isInstancedMesh===!0?U.id:0,Q=X[G];Q===void 0&&(Q={},X[G]=Q);let J=Q[q.id];J===void 0&&(J={},Q[q.id]=J);let D=J[H];return D===void 0&&(D=u(l()),J[H]=D),D}function u(U){let O=[],q=[],k=[];for(let H=0;H<t;H++)O[H]=0,q[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:k,object:U,attributes:{},index:null}}function f(U,O,q,k){let H=r.attributes,X=O.attributes,G=0,Q=q.getAttributes();for(let J in Q)if(Q[J].location>=0){let V=H[J],W=X[J];if(W===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function g(U,O,q,k){let H={},X=O.attributes,G=0,Q=q.getAttributes();for(let J in Q)if(Q[J].location>=0){let V=X[J];V===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),H[J]=W,G++}r.attributes=H,r.attributesNum=G,r.index=k}function x(){let U=r.newAttributes;for(let O=0,q=U.length;O<q;O++)U[O]=0}function p(U){m(U,0)}function m(U,O){let q=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;q[U]=1,k[U]===0&&(n.enableVertexAttribArray(U),k[U]=1),H[U]!==O&&(n.vertexAttribDivisor(U,O),H[U]=O)}function v(){let U=r.newAttributes,O=r.enabledAttributes;for(let q=0,k=O.length;q<k;q++)O[q]!==U[q]&&(n.disableVertexAttribArray(q),O[q]=0)}function T(U,O,q,k,H,X,G){G===!0?n.vertexAttribIPointer(U,O,q,H,X):n.vertexAttribPointer(U,O,q,k,H,X)}function _(U,O,q,k){x();let H=k.attributes,X=q.getAttributes(),G=O.defaultAttributeValues;for(let Q in X){let J=X[Q];if(J.location>=0){let D=H[Q];if(D===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(D=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(D=U.instanceColor)),D!==void 0){let V=D.normalized,W=D.itemSize,oe=e.get(D);if(oe===void 0)continue;let Te=oe.buffer,Y=oe.type,ee=oe.bytesPerElement,C=Y===n.INT||Y===n.UNSIGNED_INT||D.gpuType===Eh;if(D.isInterleavedBufferAttribute){let N=D.data,L=N.stride,ie=D.offset;if(N.isInstancedInterleavedBuffer){for(let ce=0;ce<J.locationSize;ce++)m(J.location+ce,N.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ce=0;ce<J.locationSize;ce++)p(J.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let ce=0;ce<J.locationSize;ce++)T(J.location+ce,W/J.locationSize,Y,V,L*ee,(ie+W/J.locationSize*ce)*ee,C)}else{if(D.isInstancedBufferAttribute){for(let N=0;N<J.locationSize;N++)m(J.location+N,D.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let N=0;N<J.locationSize;N++)p(J.location+N);n.bindBuffer(n.ARRAY_BUFFER,Te);for(let N=0;N<J.locationSize;N++)T(J.location+N,W/J.locationSize,Y,V,W*ee,W/J.locationSize*N*ee,C)}}else if(G!==void 0){let V=G[Q];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(J.location,V);break;case 3:n.vertexAttrib3fv(J.location,V);break;case 4:n.vertexAttrib4fv(J.location,V);break;default:n.vertexAttrib1fv(J.location,V)}}}}v()}function S(){A();for(let U in i){let O=i[U];for(let q in O){let k=O[q];for(let H in k){let X=k[H];for(let G in X)h(X[G].object),delete X[G];delete k[H]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let O=i[U.id];for(let q in O){let k=O[q];for(let H in k){let X=k[H];for(let G in X)h(X[G].object),delete X[G];delete k[H]}}delete i[U.id]}function w(U){for(let O in i){let q=i[O];for(let k in q){let H=q[k];if(H[U.id]===void 0)continue;let X=H[U.id];for(let G in X)h(X[G].object),delete X[G];delete H[U.id]}}}function y(U){for(let O in i){let q=i[O],k=U.isInstancedMesh===!0?U.id:0,H=q[k];if(H!==void 0){for(let X in H){let G=H[X];for(let Q in G)h(G[Q].object),delete G[Q];delete H[X]}delete q[k],Object.keys(q).length===0&&delete i[O]}}}function A(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function tb(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function nb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Ii&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let y=w===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ti&&w!==Pi&&!y&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:_,maxSamples:S,samples:b}}function ib(n){let e=this,t=null,i=0,s=!1,r=!1,o=new fi,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,T=v*4,_=m.clippingState||null;l.value=_,_=h(g,u,T,f);for(let S=0;S!==T;++S)_[S]=t[S];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,_=f;T!==x;++T,_+=4)o.copy(d[T]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function lb(n){let e=[],t=[],i=n,s=n-sa+1+sb;for(let r=0;r<s;r++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let m=0;m<d;m++){let v=m%3*2/3-1,T=m>2?0:-1,_=[v,T,0,v+2/3,T,0,v+2/3,T+1,0,v,T,0,v+2/3,T+1,0,v,T+1,0];g.set(_,f*u*m);for(let S=0;S<u;S++){let b=h[S*2]*2-1,w=h[S*2+1]*2-1;m===0?jr.set(1,w,b):m===1?jr.set(-b,1,-w):m===2?jr.set(-b,w,1):m===3?jr.set(-1,w,-b):m===4?jr.set(-b,-1,w):jr.set(b,w,-1),jr.toArray(x,(m*u+S)*f)}}let p=new wt;p.setAttribute("position",new Vt(g,f)),p.setAttribute("outputDirection",new Vt(x,f)),t.push(new mt(p,null)),i>sa&&i--}return{lodMeshes:t,sizeLods:e}}function Om(n,e,t){let i=new ei(n,e,t);return i.texture.mapping=Ml,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cb(n,e,t){return new nn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ob,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function hb(n,e,t){return new nn({name:"SphericalGaussianBlur",defines:{SAMPLES:rb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:xu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function Bm(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function zm(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function xu(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}function ub(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===wh||f===Th)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new gu(g.height);return x.fromEquirectangularTexture(n,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===wh||f===Th,x=f===lr||f===$r;if(g||x){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new mu(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new mu(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===wh?u.mapping=lr:f===Th&&(u.mapping=$r),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&zr("WebGLRenderer: "+i+" extension not supported."),s}}}function db(n,e,t,i){let s={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)e.update(u[f],n.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(f!==null){let v=f.array;x=f.version;for(let T=0,_=v.length;T<_;T+=3){let S=v[T+0],b=v[T+1],w=v[T+2];u.push(S,b,b,w,w,S)}}else{let v=g.array;x=g.version;for(let T=0,_=v.length/3-1;T<_;T+=3){let S=T+0,b=T+1,w=T+2;u.push(S,b,b,w,w,S)}}let p=new(g.count>=65535?tl:el)(u,1);p.version=x;let m=r.get(d);m&&e.remove(m),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function pb(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),t.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function gb(n,e,t){let i=new WeakMap,s=new Yt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let A=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let _=a.attributes.position.count*T,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*S*4*d),w=new Qa(b,_,S,d);w.type=Pi,w.needsUpdate=!0;let y=T*4;for(let P=0;P<d;P++){let U=p[P],O=m[P],q=v[P],k=_*S*4*P;for(let H=0;H<U.count;H++){let X=H*y;f===!0&&(s.fromBufferAttribute(U,H),b[k+X+0]=s.x,b[k+X+1]=s.y,b[k+X+2]=s.z,b[k+X+3]=0),g===!0&&(s.fromBufferAttribute(O,H),b[k+X+4]=s.x,b[k+X+5]=s.y,b[k+X+6]=s.z,b[k+X+7]=0),x===!0&&(s.fromBufferAttribute(q,H),b[k+X+8]=s.x,b[k+X+9]=s.y,b[k+X+10]=s.z,b[k+X+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:w,size:new Ce(_,S)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function xb(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function _b(n,e,t,i,s,r){let o=new ei(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new wt;c.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new et([0,2,0,0,2,0],2));let h=new lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(c,h),u=new rs(-1,1,1,-1,0,1),f=null,g=null,x=!1,p,m=null,v=[],T=!1;this.setSize=function(_,S){o.setSize(_,S),a!==null&&a.setSize(_,S),l!==null&&l.setSize(_,S);for(let b=0;b<v.length;b++){let w=v[b];w.setSize&&w.setSize(_,S)}},this.setEffects=function(_){v=_,T=v.length>0&&v[0].isRenderPass===!0;let S=o.width,b=o.height;v.length>0&&a===null&&(a=new ei(S,b,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new ei(S,b,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));for(let w=0;w<v.length;w++){let y=v[w];y.setSize&&y.setSize(S,b)}},this.begin=function(_,S){if(x||_.toneMapping===Vi&&v.length===0)return!1;if(m=S,S!==null){let b=S.width,w=S.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return T===!1&&_.setRenderTarget(o),p=_.toneMapping,_.toneMapping=Vi,!0},this.hasRenderPass=function(){return T},this.end=function(_,S){_.toneMapping=p,x=!0;let b=o,w=a;for(let y=0;y<v.length;y++){let A=v[y];A.enabled!==!1&&(A.render(_,w,b,S),A.needsSwap!==!1&&(b=w,w=w===a?l:a))}if(f!==_.outputColorSpace||g!==_.toneMapping){f=_.outputColorSpace,g=_.toneMapping,h.defines={},yt.getTransfer(f)===Rt&&(h.defines.SRGB_TRANSFER="");let y=yb[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(m),_.render(d,u),m=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}function aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Vm[s];if(r===void 0&&(r=new Float32Array(s),Vm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function xn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function yn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yu(n,e){let t=Gm[e];t===void 0&&(t=new Int32Array(e),Gm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function bb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2fv(this.addr,e),yn(t,e)}}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;n.uniform3fv(this.addr,e),yn(t,e)}}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4fv(this.addr,e),yn(t,e)}}function wb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;Xm.set(i),n.uniformMatrix2fv(this.addr,!1,Xm),yn(t,i)}}function Tb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;Wm.set(i),n.uniformMatrix3fv(this.addr,!1,Wm),yn(t,i)}}function Ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;Hm.set(i),n.uniformMatrix4fv(this.addr,!1,Hm),yn(t,i)}}function Eb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2iv(this.addr,e),yn(t,e)}}function Rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3iv(this.addr,e),yn(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4iv(this.addr,e),yn(t,e)}}function Ib(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Lb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;n.uniform2uiv(this.addr,e),yn(t,e)}}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;n.uniform3uiv(this.addr,e),yn(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;n.uniform4uiv(this.addr,e),yn(t,e)}}function Nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(wd.compareFunction=t.isReversedDepthBuffer()?fu:uu,r=wd):r=og,t.setTexture2D(e||r,s)}function kb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||lg,s)}function Fb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||cg,s)}function Ob(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ag,s)}function Bb(n){switch(n){case 5126:return vb;case 35664:return bb;case 35665:return Mb;case 35666:return Sb;case 35674:return wb;case 35675:return Tb;case 35676:return Ab;case 5124:case 35670:return Eb;case 35667:case 35671:return Cb;case 35668:case 35672:return Rb;case 35669:case 35673:return Pb;case 5125:return Ib;case 36294:return Lb;case 36295:return Db;case 36296:return Ub;case 35678:case 36198:case 36298:case 36306:case 35682:return Nb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return Fb;case 36289:case 36303:case 36311:case 36292:return Ob}}function zb(n,e){n.uniform1fv(this.addr,e)}function Vb(n,e){let t=aa(e,this.size,2);n.uniform2fv(this.addr,t)}function Gb(n,e){let t=aa(e,this.size,3);n.uniform3fv(this.addr,t)}function Hb(n,e){let t=aa(e,this.size,4);n.uniform4fv(this.addr,t)}function Wb(n,e){let t=aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xb(n,e){let t=aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qb(n,e){let t=aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yb(n,e){n.uniform1iv(this.addr,e)}function Zb(n,e){n.uniform2iv(this.addr,e)}function $b(n,e){n.uniform3iv(this.addr,e)}function Kb(n,e){n.uniform4iv(this.addr,e)}function Jb(n,e){n.uniform1uiv(this.addr,e)}function jb(n,e){n.uniform2uiv(this.addr,e)}function Qb(n,e){n.uniform3uiv(this.addr,e)}function eM(n,e){n.uniform4uiv(this.addr,e)}function tM(n,e,t){let i=this.cache,s=e.length,r=yu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=wd:o=og;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function nM(n,e,t){let i=this.cache,s=e.length,r=yu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||lg,r[o])}function iM(n,e,t){let i=this.cache,s=e.length,r=yu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cg,r[o])}function sM(n,e,t){let i=this.cache,s=e.length,r=yu(t,s);xn(i,r)||(n.uniform1iv(this.addr,r),yn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ag,r[o])}function rM(n){switch(n){case 5126:return zb;case 35664:return Vb;case 35665:return Gb;case 35666:return Hb;case 35674:return Wb;case 35675:return Xb;case 35676:return qb;case 5124:case 35670:return Yb;case 35667:case 35671:return Zb;case 35668:case 35672:return $b;case 35669:case 35673:return Kb;case 5125:return Jb;case 36294:return jb;case 36295:return Qb;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}function qm(n,e){n.seq.push(e),n.map[e.id]=e}function oM(n,e,t){let i=n.name,s=i.length;for(Md.lastIndex=0;;){let r=Md.exec(i),o=Md.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qm(t,c===void 0?new Td(a,n,e):new Ad(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Ed(a),qm(t,d)),t=d}}}function Ym(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function cM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function hM(n){yt._getMatrix(Zm,yt.workingColorSpace,n);let e=`mat3( ${Zm.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case Ja:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $m(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+cM(n.getShaderSource(e),a)}else return r}function uM(n,e){let t=hM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dM(n,e){let t=fM[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function pM(){yt.getLuminanceCoefficients(pu);let n=pu.x.toFixed(4),e=pu.y.toFixed(4),t=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function gM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ll(n){return n!==""}function Km(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Cd(n){return n.replace(yM,vM)}function vM(n,e){let t=ft[e];if(t===void 0){let i=_M.get(e);if(i!==void 0)t=ft[i],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Cd(t)}function jm(n){return n.replace(bM,MM)}function MM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function wM(n){return SM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function AM(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":TM[n.envMapMode]||"ENVMAP_TYPE_CUBE"}function CM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":EM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function PM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":RM[n.combine]||"ENVMAP_BLENDING_NONE"}function IM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function LM(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=wM(t),c=AM(t),h=CM(t),d=PM(t),u=IM(t),f=mM(t),g=gM(r),x=s.createProgram(),p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ll).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ll).join(`
`),m.length>0&&(m+=`
`)):(p=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),m=[Qm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?ft.tonemapping_pars_fragment:"",t.toneMapping!==Vi?dM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,uM("linearToOutputTexel",t.outputColorSpace),pM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ll).join(`
`)),o=Cd(o),o=Km(o,t),o=Jm(o,t),a=Cd(a),a=Km(a,t),a=Jm(a,t),o=jm(o),a=jm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===cd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=v+p+o,_=v+m+a,S=Ym(s,s.VERTEX_SHADER,T),b=Ym(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(U){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(S)||"",k=s.getShaderInfoLog(b)||"",H=O.trim(),X=q.trim(),G=k.trim(),Q=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,b);else{let D=$m(s,S,"vertex"),V=$m(s,b,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+D+`
`+V)}else H!==""?nt("WebGLProgram: Program Info Log:",H):(X===""||G==="")&&(J=!1);J&&(U.diagnostics={runnable:Q,programLog:H,vertexShader:{log:X,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(S),s.deleteShader(b),y=new ra(s,x),A=xM(s,x)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,aM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}function UM(n){return n===ur||n===Cl||n===Rl}function NM(n,e,t,i,s,r){let o=new Yo,a=new Rd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,A,P,U,O,q){let k=U.fog,H=O.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,G=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Q=e.get(y.envMap||X,G),J=Q&&Q.mapping===Ml?Q.image.height:null,D=f[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,W=V!==void 0?V.length:0,oe=0;H.morphAttributes.position!==void 0&&(oe=1),H.morphAttributes.normal!==void 0&&(oe=2),H.morphAttributes.color!==void 0&&(oe=3);let Te,Y,ee,C;if(D){let Ht=hs[D];Te=Ht.vertexShader,Y=Ht.fragmentShader}else{Te=y.vertexShader,Y=y.fragmentShader;let Ht=a.getVertexShaderStage(y),Et=a.getFragmentShaderStage(y);a.update(y,Ht,Et),ee=Ht.id,C=Et.id}let N=n.getRenderTarget(),L=n.state.buffers.depth.getReversed(),ie=O.isInstancedMesh===!0,ce=O.isBatchedMesh===!0,ye=!!y.map,Se=!!y.matcap,ae=!!Q,se=!!y.aoMap,he=!!y.lightMap,de=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,me=!!y.displacementMap,F=!!y.emissiveMap,K=!!y.metalnessMap,le=!!y.roughnessMap,I=y.anisotropy>0,re=y.clearcoat>0,we=y.dispersion>0,E=y.retroreflectivity>0,M=y.iridescence>0,B=y.sheen>0,Z=y.transmission>0,te=I&&!!y.anisotropyMap,ve=re&&!!y.clearcoatMap,be=re&&!!y.clearcoatNormalMap,pe=re&&!!y.clearcoatRoughnessMap,xe=M&&!!y.iridescenceMap,Re=M&&!!y.iridescenceThicknessMap,Xe=B&&!!y.sheenColorMap,Le=B&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,Ke=!!y.specularColorMap,tt=!!y.specularIntensityMap,at=Z&&!!y.transmissionMap,j=Z&&!!y.thicknessMap,Ue=!!y.gradientMap,Me=!!y.alphaMap,Ne=y.alphaTest>0,Ve=!!y.alphaHash,Ae=!!y.extensions,Qe=Vi;y.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let $e={shaderID:D,shaderType:y.type,shaderName:y.name,vertexShader:Te,fragmentShader:Y,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:C,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:ce,batchingColor:ce&&O._colorsTexture!==null,instancing:ie,instancingColor:ie&&O.instanceColor!==null,instancingMorph:ie&&O.morphTexture!==null,outputColorSpace:N===null?n.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ye,matcap:Se,envMap:ae,envMapMode:ae&&Q.mapping,envMapCubeUVHeight:J,aoMap:se,lightMap:he,bumpMap:de,normalMap:_e,displacementMap:me,emissiveMap:F,normalMapObjectSpace:_e&&y.normalMapType===gm,normalMapTangentSpace:_e&&y.normalMapType===hu,packedNormalMap:_e&&y.normalMapType===hu&&UM(y.normalMap.format),metalnessMap:K,roughnessMap:le,anisotropy:I,anisotropyMap:te,clearcoat:re,clearcoatMap:ve,clearcoatNormalMap:be,clearcoatRoughnessMap:pe,dispersion:we,retroreflection:E,iridescence:M,iridescenceMap:xe,iridescenceThicknessMap:Re,sheen:B,sheenColorMap:Xe,sheenRoughnessMap:Le,specularMap:Ie,specularColorMap:Ke,specularIntensityMap:tt,transmission:Z,transmissionMap:at,thicknessMap:j,gradientMap:Ue,opaque:y.transparent===!1&&y.blending===ls&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Ve,combine:y.combine,mapUv:ye&&g(y.map.channel),aoMapUv:se&&g(y.aoMap.channel),lightMapUv:he&&g(y.lightMap.channel),bumpMapUv:de&&g(y.bumpMap.channel),normalMapUv:_e&&g(y.normalMap.channel),displacementMapUv:me&&g(y.displacementMap.channel),emissiveMapUv:F&&g(y.emissiveMap.channel),metalnessMapUv:K&&g(y.metalnessMap.channel),roughnessMapUv:le&&g(y.roughnessMap.channel),anisotropyMapUv:te&&g(y.anisotropyMap.channel),clearcoatMapUv:ve&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Le&&g(y.sheenRoughnessMap.channel),specularMapUv:Ie&&g(y.specularMap.channel),specularColorMapUv:Ke&&g(y.specularColorMap.channel),specularIntensityMapUv:tt&&g(y.specularIntensityMap.channel),transmissionMapUv:at&&g(y.transmissionMap.channel),thicknessMapUv:j&&g(y.thicknessMap.channel),alphaMapUv:Me&&g(y.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(_e||I),vertexNormals:!!H.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(ye||Me),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||H.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:L,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:oe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:ye&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:F&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pt,flipSided:y.side===$n,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ae&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&y.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function p(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)A.push(P),A.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(A,y),v(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function m(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function v(y,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function T(y){let A=f[y.type],P;if(A){let U=hs[A];P=Um.clone(U.uniforms)}else P=y.uniforms;return P}function _(y,A){let P=h.get(A);return P!==void 0?++P.usedTimes:(P=new LM(n,A,y,s),c.push(P),h.set(A,P)),P}function S(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:T,acquireProgram:_,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:w}}function kM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function FM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function eg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function tg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,x,p,m){let v=n[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},n[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),e++,v}function l(u,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let T=a(u,f,g,x,p,m);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,f,g,x,p,m){let v=a(u,f,g,x,p,m);g.transmission>0?i.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||FM),i.length>1&&i.sort(f||eg),s.length>1&&s.sort(f||eg)}function d(){for(let u=e,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function OM(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new tg,n.set(i,[o])):s>=r.length?(o=new tg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function BM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Fe};break;case"SpotLight":t={position:new z,direction:new z,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function zM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function GM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function HM(n){let e=new BM,t=zM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new kt,o=new kt;function a(c){let h=0,d=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,T=0,_=0,S=0,b=0,w=0,y=0,A=0,P=0;c.sort(GM);for(let O=0,q=c.length;O<q;O++){let k=c[O],H=k.color,X=k.intensity,G=k.distance,Q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ur?Q=k.shadow.map.texture:Q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=H.r*X,d+=H.g*X,u+=H.b*X;else if(k.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(k.sh.coefficients[J],X);P++}else if(k.isSunLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let D=k.shadow,V=t.get(k);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),i.sunShadow[g]=V,i.sunShadowMap[g]=Q;let W=D.getViewportCount();for(let oe=0;oe<W;oe++)i.sunShadowMatrix[x+oe]=D.getMatrix(oe),i.sunShadowCascade[x+oe]=D._cascadeData[oe];x+=W,g++}i.sun[f]=J,f++}else if(k.isDirectionalLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let D=k.shadow,V=t.get(k);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=Q,i.directionalShadowMatrix[p]=k.shadow.matrix,S++}i.directional[p]=J,p++}else if(k.isSpotLight){let J=e.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(H).multiplyScalar(X),J.distance=G,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,i.spot[v]=J;let D=k.shadow;if(k.map&&(i.spotLightMap[y]=k.map,y++,D.updateMatrices(k),k.castShadow&&A++),i.spotLightMatrix[v]=D.matrix,k.castShadow){let V=t.get(k);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,i.spotShadow[v]=V,i.spotShadowMap[v]=Q,w++}v++}else if(k.isRectAreaLight){let J=e.get(k);J.color.copy(H).multiplyScalar(X),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),i.rectArea[T]=J,T++}else if(k.isPointLight){let J=e.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){let D=k.shadow,V=t.get(k);V.shadowIntensity=D.intensity,V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,V.shadowCameraNear=D.camera.near,V.shadowCameraFar=D.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=Q,i.pointShadowMatrix[m]=k.shadow.matrix,b++}i.point[m]=J,m++}else if(k.isHemisphereLight){let J=e.get(k);J.skyColor.copy(k.color).multiplyScalar(X),J.groundColor.copy(k.groundColor).multiplyScalar(X),i.hemi[_]=J,_++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==f||U.directionalLength!==p||U.pointLength!==m||U.spotLength!==v||U.rectAreaLength!==T||U.hemiLength!==_||U.numSunShadows!==g||U.numDirectionalShadows!==S||U.numPointShadows!==b||U.numSpotShadows!==w||U.numSpotMaps!==y||U.numLightProbes!==P)&&(i.sun.length=f,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=w,i.spotShadowMap.length=w,i.spotLightMatrix.length=w+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,U.sunLength=f,U.directionalLength=p,U.pointLength=m,U.spotLength=v,U.rectAreaLength=T,U.hemiLength=_,U.numSunShadows=g,U.numDirectionalShadows=S,U.numPointShadows=b,U.numSpotShadows=w,U.numSpotMaps=y,U.numLightProbes=P,i.version=VM++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let _=c[v];if(_.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(_.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function ng(n){let e=new HM(n),t=[],i=[],s=[];function r(u){d.camera=u,t.length=0,i.length=0,s.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function l(u){s.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function WM(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ng(n),e.set(s,[a])):r>=o.length?(a=new ng(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function $M(n,e,t){let i=new Ko,s=new Ce,r=new Ce,o=new Yt,a=new ch,l=new hh,c={},h=t.maxTextureSize,d={[os]:$n,[$n]:os,[Pt]:Pt},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new wt;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let m=this.type;this.render=function(b,w,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Yp&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);let A=n.getRenderTarget(),P=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),O=n.state;O.setBlending(as),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=m!==this.type;q&&w.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=b.length;k<H;k++){let X=b[k],G=X.shadow;if(G===void 0){nt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ea){if(X.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new ei(s.x,s.y,{format:ur,type:Hi,minFilter:En,magFilter:En,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new sr(s.x,s.y,Pi),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=ts,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wn,G.map.depthTexture.magFilter=wn}else X.isPointLight?(G.map=new gu(s.x),G.map.depthTexture=new th(s.x,Gi)):(G.map=new ei(s.x,s.y),G.map.depthTexture=new sr(s.x,s.y,Gi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=ts,this.type===Yr?(G.map.depthTexture.compareFunction=J?fu:uu,G.map.depthTexture.minFilter=En,G.map.depthTexture.magFilter=En):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=wn,G.map.depthTexture.magFilter=wn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let D=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,y);for(let V=0;V<D;V++){let W=G.getCamera(V);if(X.isPointLight){let oe=G.camera,Te=G.matrix,Y=X.distance||oe.far;Y!==oe.far&&(oe.far=Y,oe.updateProjectionMatrix()),Il.setFromMatrixPosition(X.matrixWorld),oe.position.copy(Il),Sd.copy(oe.position),Sd.add(YM[V]),oe.up.copy(ZM[V]),oe.lookAt(Sd),oe.updateMatrixWorld(),Te.makeTranslation(-Il.x,-Il.y,-Il.z),ig.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),G._frustum.setFromProjectionMatrix(ig,oe.coordinateSystem,oe.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,V),n.clear();else{V===0&&(n.setRenderTarget(G.map),n.clear());let oe=G.getViewport(V);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),O.viewport(o)}i=G.getFrustum(V),_(w,y,W,X,this.type)}G.isPointLightShadow!==!0&&this.type===ea&&v(G,y),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,P,U)};function v(b,w){let y=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ei(s.x,s.y,{format:ur,type:Hi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,y,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,y,f,x,null)}function T(b,w,y,A){let P=null,U=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)P=U;else if(P=y.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let O=P.uuid,q=w.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let H=k[q];H===void 0&&(H=P.clone(),k[q]=H,w.addEventListener("dispose",S)),P=H}if(P.visible=w.visible,P.wireframe=w.wireframe,A===ea?P.side=w.shadowSide!==null?w.shadowSide:w.side:P.side=w.shadowSide!==null?w.shadowSide:d[w.side],P.alphaMap=w.alphaMap,P.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,P.map=w.map,P.clipShadows=w.clipShadows,P.clippingPlanes=w.clippingPlanes,P.clipIntersection=w.clipIntersection,P.displacementMap=w.displacementMap,P.displacementScale=w.displacementScale,P.displacementBias=w.displacementBias,P.wireframeLinewidth=w.wireframeLinewidth,P.linewidth=w.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=y}return P}function _(b,w,y,A,P){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===ea)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let q=e.update(b),k=b.material;if(Array.isArray(k)){let H=q.groups;for(let X=0,G=H.length;X<G;X++){let Q=H[X],J=k[Q.materialIndex];if(J&&J.visible){let D=T(b,J,A,P);b.onBeforeShadow(n,b,w,y,q,D,Q),n.renderBufferDirect(y,null,q,D,b,Q),b.onAfterShadow(n,b,w,y,q,D,Q)}}}else if(k.visible){let H=T(b,k,A,P);b.onBeforeShadow(n,b,w,y,q,H,null),n.renderBufferDirect(y,null,q,H,b,null),b.onAfterShadow(n,b,w,y,q,H,null)}}let O=b.children;for(let q=0,k=O.length;q<k;q++)_(O[q],w,y,A,P)}function S(b){b.target.removeEventListener("dispose",S);for(let y in c){let A=c[y],P=b.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function KM(n,e){function t(){let j=!1,Ue=new Yt,Me=null,Ne=new Yt(0,0,0,0);return{setMask:function(Ve){Me!==Ve&&!j&&(n.colorMask(Ve,Ve,Ve,Ve),Me=Ve)},setLocked:function(Ve){j=Ve},setClear:function(Ve,Ae,Qe,$e,Ht){Ht===!0&&(Ve*=$e,Ae*=$e,Qe*=$e),Ue.set(Ve,Ae,Qe,$e),Ne.equals(Ue)===!1&&(n.clearColor(Ve,Ae,Qe,$e),Ne.copy(Ue))},reset:function(){j=!1,Me=null,Ne.set(-1,0,0,0)}}}function i(){let j=!1,Ue=!1,Me=null,Ne=null,Ve=null;return{setReversed:function(Ae){if(Ue!==Ae){let Qe=e.get("EXT_clip_control");Ae?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Ue=Ae;let $e=Ve;Ve=null,this.setClear($e)}},getReversed:function(){return Ue},setTest:function(Ae){Ae?N(n.DEPTH_TEST):L(n.DEPTH_TEST)},setMask:function(Ae){Me!==Ae&&!j&&(n.depthMask(Ae),Me=Ae)},setFunc:function(Ae){if(Ue&&(Ae=Cm[Ae]),Ne!==Ae){switch(Ae){case Gc:n.depthFunc(n.NEVER);break;case Hc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case Go:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Ae}},setLocked:function(Ae){j=Ae},setClear:function(Ae){Ve!==Ae&&(Ve=Ae,Ue&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){j=!1,Me=null,Ne=null,Ve=null,Ue=!1}}}function s(){let j=!1,Ue=null,Me=null,Ne=null,Ve=null,Ae=null,Qe=null,$e=null,Ht=null;return{setTest:function(Et){j||(Et?N(n.STENCIL_TEST):L(n.STENCIL_TEST))},setMask:function(Et){Ue!==Et&&!j&&(n.stencilMask(Et),Ue=Et)},setFunc:function(Et,Ui,$i){(Me!==Et||Ne!==Ui||Ve!==$i)&&(n.stencilFunc(Et,Ui,$i),Me=Et,Ne=Ui,Ve=$i)},setOp:function(Et,Ui,$i){(Ae!==Et||Qe!==Ui||$e!==$i)&&(n.stencilOp(Et,Ui,$i),Ae=Et,Qe=Ui,$e=$i)},setLocked:function(Et){j=Et},setClear:function(Et){Ht!==Et&&(n.clearStencil(Et),Ht=Et)},reset:function(){j=!1,Ue=null,Me=null,Ne=null,Ve=null,Ae=null,Qe=null,$e=null,Ht=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,T=null,_=null,S=null,b=null,w=null,y=new Fe(0,0,0),A=0,P=!1,U=null,O=null,q=null,k=null,H=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Q=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=Q>=1):J.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=Q>=2);let D=null,V={},W=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),Te=new Yt().fromArray(W),Y=new Yt().fromArray(oe);function ee(j,Ue,Me,Ne){let Ve=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(j,Ae),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<Me;Qe++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Ue,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(Ue+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return Ae}let C={};C[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),C[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),C[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(n.DEPTH_TEST),o.setFunc(Go),de(!1),_e(Hf),N(n.CULL_FACE),se(as);function N(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function L(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function ie(j,Ue){return u[j]!==Ue?(n.bindFramebuffer(j,Ue),u[j]=Ue,j===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ue),j===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ue),!0):!1}function ce(j,Ue){let Me=g,Ne=!1;if(j){Me=f.get(Ue),Me===void 0&&(Me=[],f.set(Ue,Me));let Ve=j.textures;if(Me.length!==Ve.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,Qe=Ve.length;Ae<Qe;Ae++)Me[Ae]=n.COLOR_ATTACHMENT0+Ae;Me.length=Ve.length,Ne=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(Me)}function ye(j){return x!==j?(n.useProgram(j),x=j,!0):!1}let Se={[Zr]:n.FUNC_ADD,[$p]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};Se[Jp]=n.MIN,Se[jp]=n.MAX;let ae={[Qp]:n.ZERO,[em]:n.ONE,[tm]:n.SRC_COLOR,[qf]:n.SRC_ALPHA,[am]:n.SRC_ALPHA_SATURATE,[rm]:n.DST_COLOR,[im]:n.DST_ALPHA,[nm]:n.ONE_MINUS_SRC_COLOR,[Yf]:n.ONE_MINUS_SRC_ALPHA,[om]:n.ONE_MINUS_DST_COLOR,[sm]:n.ONE_MINUS_DST_ALPHA,[lm]:n.CONSTANT_COLOR,[cm]:n.ONE_MINUS_CONSTANT_COLOR,[hm]:n.CONSTANT_ALPHA,[um]:n.ONE_MINUS_CONSTANT_ALPHA};function se(j,Ue,Me,Ne,Ve,Ae,Qe,$e,Ht,Et){if(j===as){p===!0&&(L(n.BLEND),p=!1);return}if(p===!1&&(N(n.BLEND),p=!0),j!==Zp){if(j!==m||Et!==P){if((v!==Zr||S!==Zr)&&(n.blendEquation(n.FUNC_ADD),v=Zr,S=Zr),Et)switch(j){case ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFunc(n.ONE,n.ONE);break;case Wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",j);break}else switch(j){case ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wf:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",j);break}T=null,_=null,b=null,w=null,y.set(0,0,0),A=0,m=j,P=Et}return}Ve=Ve||Ue,Ae=Ae||Me,Qe=Qe||Ne,(Ue!==v||Ve!==S)&&(n.blendEquationSeparate(Se[Ue],Se[Ve]),v=Ue,S=Ve),(Me!==T||Ne!==_||Ae!==b||Qe!==w)&&(n.blendFuncSeparate(ae[Me],ae[Ne],ae[Ae],ae[Qe]),T=Me,_=Ne,b=Ae,w=Qe),($e.equals(y)===!1||Ht!==A)&&(n.blendColor($e.r,$e.g,$e.b,Ht),y.copy($e),A=Ht),m=j,P=!1}function he(j,Ue){j.side===Pt?L(n.CULL_FACE):N(n.CULL_FACE);let Me=j.side===$n;Ue&&(Me=!Me),de(Me),j.blending===ls&&j.transparent===!1?se(as):se(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ne=j.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),F(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?N(n.SAMPLE_ALPHA_TO_COVERAGE):L(n.SAMPLE_ALPHA_TO_COVERAGE)}function de(j){U!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),U=j)}function _e(j){j!==Xp?(N(n.CULL_FACE),j!==O&&(j===Hf?n.cullFace(n.BACK):j===qp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):L(n.CULL_FACE),O=j}function me(j){j!==q&&(G&&n.lineWidth(j),q=j)}function F(j,Ue,Me){j?(N(n.POLYGON_OFFSET_FILL),(k!==Ue||H!==Me)&&(k=Ue,H=Me,o.getReversed()&&(Ue=-Ue),n.polygonOffset(Ue,Me))):L(n.POLYGON_OFFSET_FILL)}function K(j){j?N(n.SCISSOR_TEST):L(n.SCISSOR_TEST)}function le(j){j===void 0&&(j=n.TEXTURE0+X-1),D!==j&&(n.activeTexture(j),D=j)}function I(j,Ue,Me){Me===void 0&&(D===null?Me=n.TEXTURE0+X-1:Me=D);let Ne=V[Me];Ne===void 0&&(Ne={type:void 0,texture:void 0},V[Me]=Ne),(Ne.type!==j||Ne.texture!==Ue)&&(D!==Me&&(n.activeTexture(Me),D=Me),n.bindTexture(j,Ue||C[j]),Ne.type=j,Ne.texture=Ue)}function re(){let j=V[D];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function E(){try{n.compressedTexImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function M(){try{n.texSubImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function B(){try{n.texSubImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function ve(){try{n.texStorage2D(...arguments)}catch(j){st("WebGLState:",j)}}function be(){try{n.texStorage3D(...arguments)}catch(j){st("WebGLState:",j)}}function pe(){try{n.texImage2D(...arguments)}catch(j){st("WebGLState:",j)}}function xe(){try{n.texImage3D(...arguments)}catch(j){st("WebGLState:",j)}}function Re(j){return d[j]!==void 0?d[j]:n.getParameter(j)}function Xe(j,Ue){d[j]!==Ue&&(n.pixelStorei(j,Ue),d[j]=Ue)}function Le(j){Te.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Te.copy(j))}function Ie(j){Y.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),Y.copy(j))}function Ke(j,Ue){let Me=c.get(Ue);Me===void 0&&(Me=new WeakMap,c.set(Ue,Me));let Ne=Me.get(j);Ne===void 0&&(Ne=n.getUniformBlockIndex(Ue,j.name),Me.set(j,Ne))}function tt(j,Ue){let Ne=c.get(Ue).get(j);l.get(Ue)!==Ne&&(n.uniformBlockBinding(Ue,Ne,j.__bindingPointIndex),l.set(Ue,Ne))}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},D=null,V={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,T=null,_=null,S=null,b=null,w=null,y=new Fe(0,0,0),A=0,P=!1,U=null,O=null,q=null,k=null,H=null,Te.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:L,bindFramebuffer:ie,drawBuffers:ce,useProgram:ye,setBlending:se,setMaterial:he,setFlipSided:de,setCullFace:_e,setLineWidth:me,setPolygonOffset:F,setScissorTest:K,activeTexture:le,bindTexture:I,unbindTexture:re,compressedTexImage2D:we,compressedTexImage3D:E,texImage2D:pe,texImage3D:xe,pixelStorei:Xe,getParameter:Re,updateUBOMapping:Ke,uniformBlockBinding:tt,texStorage2D:ve,texStorage3D:be,texSubImage2D:M,texSubImage3D:B,compressedTexSubImage2D:Z,compressedTexSubImage3D:te,scissor:Le,viewport:Ie,reset:at}}function JM(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return g?new OffscreenCanvas(E,M):ja("canvas")}function p(E,M,B){let Z=1,te=we(E);if((te.width>B||te.height>B)&&(Z=B/Math.max(te.width,te.height)),Z<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ve=Math.floor(Z*te.width),be=Math.floor(Z*te.height);u===void 0&&(u=x(ve,be));let pe=M?x(ve,be):u;return pe.width=ve,pe.height=be,pe.getContext("2d").drawImage(E,0,0,ve,be),nt("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ve+"x"+be+")."),pe}else return"data"in E&&nt("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),E;return E}function m(E){return E.generateMipmaps}function v(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(E,M,B,Z,te,ve=!1){if(E!==null){if(n[E]!==void 0)return n[E];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let be;Z&&(be=e.get("EXT_texture_norm16"),be||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=M;if(M===n.RED&&(B===n.FLOAT&&(pe=n.R32F),B===n.HALF_FLOAT&&(pe=n.R16F),B===n.UNSIGNED_BYTE&&(pe=n.R8),B===n.UNSIGNED_SHORT&&be&&(pe=be.R16_EXT),B===n.SHORT&&be&&(pe=be.R16_SNORM_EXT)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(pe=n.R8UI),B===n.UNSIGNED_SHORT&&(pe=n.R16UI),B===n.UNSIGNED_INT&&(pe=n.R32UI),B===n.BYTE&&(pe=n.R8I),B===n.SHORT&&(pe=n.R16I),B===n.INT&&(pe=n.R32I)),M===n.RG&&(B===n.FLOAT&&(pe=n.RG32F),B===n.HALF_FLOAT&&(pe=n.RG16F),B===n.UNSIGNED_BYTE&&(pe=n.RG8),B===n.UNSIGNED_SHORT&&be&&(pe=be.RG16_EXT),B===n.SHORT&&be&&(pe=be.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(pe=n.RG8UI),B===n.UNSIGNED_SHORT&&(pe=n.RG16UI),B===n.UNSIGNED_INT&&(pe=n.RG32UI),B===n.BYTE&&(pe=n.RG8I),B===n.SHORT&&(pe=n.RG16I),B===n.INT&&(pe=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),B===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),B===n.UNSIGNED_INT&&(pe=n.RGB32UI),B===n.BYTE&&(pe=n.RGB8I),B===n.SHORT&&(pe=n.RGB16I),B===n.INT&&(pe=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),B===n.UNSIGNED_INT&&(pe=n.RGBA32UI),B===n.BYTE&&(pe=n.RGBA8I),B===n.SHORT&&(pe=n.RGBA16I),B===n.INT&&(pe=n.RGBA32I)),M===n.RGB&&(B===n.UNSIGNED_SHORT&&be&&(pe=be.RGB16_EXT),B===n.SHORT&&be&&(pe=be.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(pe=n.R11F_G11F_B10F)),M===n.RGBA){let xe=ve?Ja:yt.getTransfer(te);B===n.FLOAT&&(pe=n.RGBA32F),B===n.HALF_FLOAT&&(pe=n.RGBA16F),B===n.UNSIGNED_BYTE&&(pe=xe===Rt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&be&&(pe=be.RGBA16_EXT),B===n.SHORT&&be&&(pe=be.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function S(E,M){let B;return E?M===null||M===Gi||M===na?B=n.DEPTH24_STENCIL8:M===Pi?B=n.DEPTH32F_STENCIL8:M===ta&&(B=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gi||M===na?B=n.DEPTH_COMPONENT24:M===Pi?B=n.DEPTH_COMPONENT32F:M===ta&&(B=n.DEPTH_COMPONENT16),B}function b(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==wn&&E.minFilter!==En?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function w(E){let M=E.target;M.removeEventListener("dispose",w),A(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function y(E){let M=E.target;M.removeEventListener("dispose",y),U(M)}function A(E){let M=i.get(E);if(M.__webglInit===void 0)return;let B=E.source,Z=f.get(B);if(Z){let te=Z[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&P(E),Object.keys(Z).length===0&&f.delete(B)}i.remove(E)}function P(E){let M=i.get(E);n.deleteTexture(M.__webglTexture);let B=E.source,Z=f.get(B);delete Z[M.__cacheKey],o.memory.textures--}function U(E){let M=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let te=0;te<M.__webglFramebuffer[Z].length;te++)n.deleteFramebuffer(M.__webglFramebuffer[Z][te]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=E.textures;for(let Z=0,te=B.length;Z<te;Z++){let ve=i.get(B[Z]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(B[Z])}i.remove(E)}let O=0;function q(){O=0}function k(){return O}function H(E){O=E}function X(){let E=O;return E>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,E}function G(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Q(E,M){let B=i.get(E);if(E.isVideoTexture&&I(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let Z=E.image;if(Z===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{L(B,E,M);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function J(E,M){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){L(B,E,M);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function D(E,M){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){L(B,E,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function V(E,M){let B=i.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&B.__version!==E.version){ie(B,E,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let W={[$c]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},oe={[wn]:n.NEAREST,[pm]:n.NEAREST_MIPMAP_NEAREST,[Sl]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Ah]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},Te={[ym]:n.NEVER,[Sm]:n.ALWAYS,[_m]:n.LESS,[uu]:n.LEQUAL,[vm]:n.EQUAL,[fu]:n.GEQUAL,[bm]:n.GREATER,[Mm]:n.NOTEQUAL};function Y(E,M){if(M.type===Pi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===En||M.magFilter===Ah||M.magFilter===Sl||M.magFilter===cr||M.minFilter===En||M.minFilter===Ah||M.minFilter===Sl||M.minFilter===cr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,W[M.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,W[M.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,W[M.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,oe[M.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Te[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wn||M.minFilter!==Sl&&M.minFilter!==cr||M.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ee(E,M){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",w));let Z=M.source,te=f.get(Z);te===void 0&&(te={},f.set(Z,te));let ve=G(M);if(ve!==E.__cacheKey){te[ve]===void 0&&(te[ve]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),te[ve].usedTimes++;let be=te[E.__cacheKey];be!==void 0&&(te[E.__cacheKey].usedTimes--,be.usedTimes===0&&P(M)),E.__cacheKey=ve,E.__webglTexture=te[ve].texture}return B}function C(E,M,B){return Math.floor(Math.floor(E/B)/M)}function N(E,M,B,Z){let ve=E.updateRanges;if(ve.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,B,Z,M.data);else{ve.sort((Xe,Le)=>Xe.start-Le.start);let be=0;for(let Xe=1;Xe<ve.length;Xe++){let Le=ve[be],Ie=ve[Xe],Ke=Le.start+Le.count,tt=C(Ie.start,M.width,4),at=C(Le.start,M.width,4);Ie.start<=Ke+1&&tt===at&&C(Ie.start+Ie.count-1,M.width,4)===tt?Le.count=Math.max(Le.count,Ie.start+Ie.count-Le.start):(++be,ve[be]=Ie)}ve.length=be+1;let pe=t.getParameter(n.UNPACK_ROW_LENGTH),xe=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Xe=0,Le=ve.length;Xe<Le;Xe++){let Ie=ve[Xe],Ke=Math.floor(Ie.start/4),tt=Math.ceil(Ie.count/4),at=Ke%M.width,j=Math.floor(Ke/M.width),Ue=tt,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,at),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,at,j,Ue,Me,B,Z,M.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,pe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function L(E,M,B){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);let te=ee(E,M),ve=M.source;t.bindTexture(Z,E.__webglTexture,n.TEXTURE0+B);let be=i.get(ve);if(ve.version!==be.__version||te===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Me=yt.getPrimaries(yt.workingColorSpace),Ne=M.colorSpace===Rs?null:yt.getPrimaries(M.colorSpace),Ve=M.colorSpace===Rs||Me===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let xe=p(M.image,!1,s.maxTextureSize);xe=re(M,xe);let Re=r.convert(M.format,M.colorSpace),Xe=r.convert(M.type),Le=_(M.internalFormat,Re,Xe,M.normalized,M.colorSpace,M.isVideoTexture);Y(Z,M);let Ie,Ke=M.mipmaps,tt=M.isVideoTexture!==!0,at=be.__version===void 0||te===!0,j=ve.dataReady,Ue=b(M,xe);if(M.isDepthTexture)Le=S(M.format===hr,M.type),at&&(tt?t.texStorage2D(n.TEXTURE_2D,1,Le,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Re,Xe,null));else if(M.isDataTexture)if(Ke.length>0){tt&&at&&t.texStorage2D(n.TEXTURE_2D,Ue,Le,Ke[0].width,Ke[0].height);for(let Me=0,Ne=Ke.length;Me<Ne;Me++)Ie=Ke[Me],tt?j&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Re,Xe,Ie.data):t.texImage2D(n.TEXTURE_2D,Me,Le,Ie.width,Ie.height,0,Re,Xe,Ie.data);M.generateMipmaps=!1}else tt?(at&&t.texStorage2D(n.TEXTURE_2D,Ue,Le,xe.width,xe.height),j&&N(M,xe,Re,Xe)):t.texImage2D(n.TEXTURE_2D,0,Le,xe.width,xe.height,0,Re,Xe,xe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){tt&&at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Le,Ke[0].width,Ke[0].height,xe.depth);for(let Me=0,Ne=Ke.length;Me<Ne;Me++)if(Ie=Ke[Me],M.format!==Ii)if(Re!==null)if(tt){if(j)if(M.layerUpdates.size>0){let Ve=gd(Ie.width,Ie.height,M.format,M.type);for(let Ae of M.layerUpdates){let Qe=Ie.data.subarray(Ae*Ve/Ie.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Ae,Ie.width,Ie.height,1,Re,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,xe.depth,Re,Ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Le,Ie.width,Ie.height,xe.depth,0,Ie.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ie.width,Ie.height,xe.depth,Re,Xe,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Le,Ie.width,Ie.height,xe.depth,0,Re,Xe,Ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{tt&&at&&t.texStorage2D(n.TEXTURE_2D,Ue,Le,Ke[0].width,Ke[0].height);for(let Me=0,Ne=Ke.length;Me<Ne;Me++)Ie=Ke[Me],M.format!==Ii?Re!==null?tt?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Re,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Le,Ie.width,Ie.height,0,Ie.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?j&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ie.width,Ie.height,Re,Xe,Ie.data):t.texImage2D(n.TEXTURE_2D,Me,Le,Ie.width,Ie.height,0,Re,Xe,Ie.data)}else if(M.isDataArrayTexture)if(tt){if(at&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,Le,xe.width,xe.height,xe.depth),j)if(M.layerUpdates.size>0){let Me=gd(xe.width,xe.height,M.format,M.type);for(let Ne of M.layerUpdates){let Ve=xe.data.subarray(Ne*Me/xe.data.BYTES_PER_ELEMENT,(Ne+1)*Me/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ne,xe.width,xe.height,1,Re,Xe,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Re,Xe,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,xe.width,xe.height,xe.depth,0,Re,Xe,xe.data);else if(M.isData3DTexture)tt?(at&&t.texStorage3D(n.TEXTURE_3D,Ue,Le,xe.width,xe.height,xe.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Re,Xe,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,xe.width,xe.height,xe.depth,0,Re,Xe,xe.data);else if(M.isFramebufferTexture){if(at)if(tt)t.texStorage2D(n.TEXTURE_2D,Ue,Le,xe.width,xe.height);else{let Me=xe.width,Ne=xe.height;for(let Ve=0;Ve<Ue;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,Le,Me,Ne,0,Re,Xe,null),Me>>=1,Ne>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let Me=n.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),xe.parentNode!==Me){Me.appendChild(xe),d.add(M),Me.onpaint=Ne=>{let Ve=Ne.changedElements;for(let Ae of d)Ve.includes(Ae.image)&&(Ae.needsUpdate=!0)},Me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,xe);else{let Ve=n.RGBA,Ae=n.RGBA,Qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,Ae,Qe,xe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ke.length>0){if(tt&&at){let Me=we(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Ue,Le,Me.width,Me.height)}for(let Me=0,Ne=Ke.length;Me<Ne;Me++)Ie=Ke[Me],tt?j&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Re,Xe,Ie):t.texImage2D(n.TEXTURE_2D,Me,Le,Re,Xe,Ie);M.generateMipmaps=!1}else if(tt){if(at){let Me=we(xe);t.texStorage2D(n.TEXTURE_2D,Ue,Le,Me.width,Me.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Xe,xe)}else t.texImage2D(n.TEXTURE_2D,0,Le,Re,Xe,xe);m(M)&&v(Z),be.__version=ve.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ie(E,M,B){if(M.image.length!==6)return;let Z=ee(E,M),te=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let ve=i.get(te);if(te.version!==ve.__version||Z===!0){t.activeTexture(n.TEXTURE0+B);let be=yt.getPrimaries(yt.workingColorSpace),pe=M.colorSpace===Rs?null:yt.getPrimaries(M.colorSpace),xe=M.colorSpace===Rs||be===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,Xe=M.image[0]&&M.image[0].isDataTexture,Le=[];for(let Ae=0;Ae<6;Ae++)!Re&&!Xe?Le[Ae]=p(M.image[Ae],!0,s.maxCubemapSize):Le[Ae]=Xe?M.image[Ae].image:M.image[Ae],Le[Ae]=re(M,Le[Ae]);let Ie=Le[0],Ke=r.convert(M.format,M.colorSpace),tt=r.convert(M.type),at=_(M.internalFormat,Ke,tt,M.normalized,M.colorSpace),j=M.isVideoTexture!==!0,Ue=ve.__version===void 0||Z===!0,Me=te.dataReady,Ne=b(M,Ie);Y(n.TEXTURE_CUBE_MAP,M);let Ve;if(Re){j&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,at,Ie.width,Ie.height);for(let Ae=0;Ae<6;Ae++){Ve=Le[Ae].mipmaps;for(let Qe=0;Qe<Ve.length;Qe++){let $e=Ve[Qe];M.format!==Ii?Ke!==null?j?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,$e.width,$e.height,Ke,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,at,$e.width,$e.height,0,$e.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,0,0,$e.width,$e.height,Ke,tt,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe,at,$e.width,$e.height,0,Ke,tt,$e.data)}}}else{if(Ve=M.mipmaps,j&&Ue){Ve.length>0&&Ne++;let Ae=we(Le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,at,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Xe){j?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Le[Ae].width,Le[Ae].height,Ke,tt,Le[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,at,Le[Ae].width,Le[Ae].height,0,Ke,tt,Le[Ae].data);for(let Qe=0;Qe<Ve.length;Qe++){let Ht=Ve[Qe].image[Ae].image;j?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,Ht.width,Ht.height,Ke,tt,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,at,Ht.width,Ht.height,0,Ke,tt,Ht.data)}}else{j?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ke,tt,Le[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,at,Ke,tt,Le[Ae]);for(let Qe=0;Qe<Ve.length;Qe++){let $e=Ve[Qe];j?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,0,0,Ke,tt,$e.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Qe+1,at,Ke,tt,$e.image[Ae])}}}m(M)&&v(n.TEXTURE_CUBE_MAP),ve.__version=te.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function ce(E,M,B,Z,te,ve){let be=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),xe=_(B.internalFormat,be,pe,B.normalized,B.colorSpace),Re=i.get(M),Xe=i.get(B);if(Xe.__renderTarget=M,!Re.__hasExternalTextures){let Le=Math.max(1,M.width>>ve),Ie=Math.max(1,M.height>>ve);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,ve,xe,Le,Ie,M.depth,0,be,pe,null):t.texImage2D(te,ve,xe,Le,Ie,0,be,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,te,Xe.__webglTexture,0,K(M)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,te,Xe.__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(E,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),M.depthBuffer){let Z=M.depthTexture,te=Z&&Z.isDepthTexture?Z.type:null,ve=S(M.stencilBuffer,te),be=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;le(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K(M),ve,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,K(M),ve,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ve,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,E)}else{let Z=M.textures;for(let te=0;te<Z.length;te++){let ve=Z[te],be=r.convert(ve.format,ve.colorSpace),pe=r.convert(ve.type),xe=_(ve.internalFormat,be,pe,ve.normalized,ve.colorSpace);le(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K(M),xe,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,K(M),xe,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,xe,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Se(E,M,B){let Z=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(M.depthTexture);if(te.__renderTarget=M,(!te.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z){if(te.__webglInit===void 0&&(te.__webglInit=!0,M.depthTexture.addEventListener("dispose",w)),te.__webglTexture===void 0){te.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Y(n.TEXTURE_CUBE_MAP,M.depthTexture);let Re=r.convert(M.depthTexture.format),Xe=r.convert(M.depthTexture.type),Le;M.depthTexture.format===ts?Le=n.DEPTH_COMPONENT24:M.depthTexture.format===hr&&(Le=n.DEPTH24_STENCIL8);for(let Ie=0;Ie<6;Ie++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Le,M.width,M.height,0,Re,Xe,null)}}else Q(M.depthTexture,0);let ve=te.__webglTexture,be=K(M),pe=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,xe=M.depthTexture.format===hr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ts)le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,pe,ve,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,xe,pe,ve,0);else if(M.depthTexture.format===hr)le(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,pe,ve,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,xe,pe,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(E){let M=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",te)};Z.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Z}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let Z=0;Z<6;Z++)Se(M.__webglFramebuffer[Z],E,Z);else{let Z=E.texture.mipmaps;Z&&Z.length>0?Se(M.__webglFramebuffer[0],E,0):Se(M.__webglFramebuffer,E,0)}else if(B){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),ye(M.__webglDepthbuffer[Z],E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ve)}}else{let Z=E.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ye(M.__webglDepthbuffer,E,!1);else{let te=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,ve)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(E,M,B){let Z=i.get(E);M!==void 0&&ce(Z.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ae(E)}function he(E){let M=E.texture,B=i.get(E),Z=i.get(M);E.addEventListener("dispose",y);let te=E.textures,ve=E.isWebGLCubeRenderTarget===!0,be=te.length>1;if(be||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,o.memory.textures++),ve){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let xe=0;xe<M.mipmaps.length;xe++)B.__webglFramebuffer[pe][xe]=n.createFramebuffer()}else B.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)B.__webglFramebuffer[pe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(be)for(let pe=0,xe=te.length;pe<xe;pe++){let Re=i.get(te[pe]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&le(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<te.length;pe++){let xe=te[pe];B.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let Re=r.convert(xe.format,xe.colorSpace),Xe=r.convert(xe.type),Le=_(xe.internalFormat,Re,Xe,xe.normalized,xe.colorSpace,E.isXRRenderTarget===!0),Ie=K(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Le,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Y(n.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ce(B.__webglFramebuffer[pe][xe],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,xe);else ce(B.__webglFramebuffer[pe],E,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(M)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let pe=0,xe=te.length;pe<xe;pe++){let Re=te[pe],Xe=i.get(Re),Le=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Le=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,Xe.__webglTexture),Y(Le,Re),ce(B.__webglFramebuffer,E,Re,n.COLOR_ATTACHMENT0+pe,Le,0),m(Re)&&v(Le)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(pe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Z.__webglTexture),Y(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let xe=0;xe<M.mipmaps.length;xe++)ce(B.__webglFramebuffer[xe],E,M,n.COLOR_ATTACHMENT0,pe,xe);else ce(B.__webglFramebuffer,E,M,n.COLOR_ATTACHMENT0,pe,0);m(M)&&v(pe),t.unbindTexture()}E.depthBuffer&&ae(E)}function de(E){let M=E.textures;for(let B=0,Z=M.length;B<Z;B++){let te=M[B];if(m(te)){let ve=T(E),be=i.get(te).__webglTexture;t.bindTexture(ve,be),v(ve),t.unbindTexture()}}}let _e=[],me=[];function F(E){if(E.samples>0){if(le(E)===!1){let M=E.textures,B=E.width,Z=E.height,te=n.COLOR_BUFFER_BIT,ve=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(E),pe=M.length>1;if(pe)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let xe=E.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let Xe=i.get(M[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,B,Z,0,0,B,Z,te,n.NEAREST),l===!0&&(_e.length=0,me.length=0,_e.push(n.COLOR_ATTACHMENT0+Re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(_e.push(ve),me.push(ve),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,me)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,be.__webglColorRenderbuffer[Re]);let Xe=i.get(M[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function K(E){return Math.min(s.maxSamples,E.samples)}function le(E){let M=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function I(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function re(E,M){let B=E.colorSpace,Z=E.format,te=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Ka&&B!==Rs&&(yt.getTransfer(B)===Rt?(Z!==Ii||te!==ti)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",B)),M}function we(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=q,this.getTextureUnits=k,this.setTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=J,this.setTexture3D=D,this.setTextureCube=V,this.rebindTextures=se,this.setupRenderTarget=he,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=le,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function jM(n,e){function t(i,s=Rs){let r,o=yt.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===Ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===id)return n.BYTE;if(i===sd)return n.SHORT;if(i===ta)return n.UNSIGNED_SHORT;if(i===Eh)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===ad)return n.ALPHA;if(i===ld)return n.RGB;if(i===Ii)return n.RGBA;if(i===ts)return n.DEPTH_COMPONENT;if(i===hr)return n.DEPTH_STENCIL;if(i===Ph)return n.RED;if(i===Ih)return n.RED_INTEGER;if(i===ur)return n.RG;if(i===Lh)return n.RG_INTEGER;if(i===Dh)return n.RGBA_INTEGER;if(i===wl||i===Tl||i===Al||i===El)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uh||i===Nh||i===kh||i===Fh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oh||i===Bh||i===zh||i===Vh||i===Gh||i===Cl||i===Hh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oh||i===Bh)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vh)return r.COMPRESSED_R11_EAC;if(i===Gh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cl)return r.COMPRESSED_RG11_EAC;if(i===Hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wh||i===Xh||i===qh||i===Yh||i===Zh||i===$h||i===Kh||i===Jh||i===jh||i===Qh||i===eu||i===tu||i===nu||i===iu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===iu)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===su||i===ru||i===ou)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===su)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ru)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===au||i===lu||i===Rl||i===cu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===au)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function nS(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,dd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,T,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$n&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$n&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),T=v.envMap,_=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(tS.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(hg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let b=S.program;i.uniformBlockBinding(_,b)}function c(_,S){let b=s[_.id];b===void 0&&(p(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",v));let w=S.program;i.updateUBOMapping(_,w);let y=e.render.frame;r[_.id]!==y&&(u(_),r[_.id]=y)}function h(_){let S=d();_.__bindingPointIndex=S;let b=n.createBuffer(),w=_.__size,y=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,w,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function d(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let S=s[_.id],b=_.uniforms,w=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let y=0,A=b.length;y<A;y++){let P=b[y];if(Array.isArray(P))for(let U=0,O=P.length;U<O;U++)f(P[U],y,U,w);else f(P,y,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,S,b,w){if(x(_,S,b,w)===!0){let y=_.__offset,A=_.value;if(Array.isArray(A)){let P=0;for(let U=0;U<A.length;U++){let O=A[U],q=m(O);g(O,_.__data,P),typeof O!="number"&&typeof O!="boolean"&&!O.isMatrix3&&!ArrayBuffer.isView(O)&&(P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(A,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,_.__data)}}function g(_,S,b){typeof _=="number"||typeof _=="boolean"?S[0]=_:_.isMatrix3?(S[0]=_.elements[0],S[1]=_.elements[1],S[2]=_.elements[2],S[3]=0,S[4]=_.elements[3],S[5]=_.elements[4],S[6]=_.elements[5],S[7]=0,S[8]=_.elements[6],S[9]=_.elements[7],S[10]=_.elements[8],S[11]=0):ArrayBuffer.isView(_)?S.set(new _.constructor(_.buffer,_.byteOffset,S.length)):_.toArray(S,b)}function x(_,S,b,w){let y=_.value,A=S+"_"+b;if(w[A]===void 0)return typeof y=="number"||typeof y=="boolean"?w[A]=y:ArrayBuffer.isView(y)?w[A]=y.slice():w[A]=y.clone(),!0;{let P=w[A];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return w[A]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function p(_){let S=_.uniforms,b=0,w=16;for(let A=0,P=S.length;A<P;A++){let U=Array.isArray(S[A])?S[A]:[S[A]];for(let O=0,q=U.length;O<q;O++){let k=U[O],H=Array.isArray(k.value)?k.value:[k.value];for(let X=0,G=H.length;X<G;X++){let Q=H[X],J=m(Q),D=b%w,V=D%J.boundary,W=D+V;b+=V,W!==0&&w-W<J.storage&&(b+=w-W),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=J.storage}}}let y=b%w;return y>0&&(b+=w-y),_.__size=b,_.__cache={},this}function m(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",_),S}function v(_){let S=_.target;S.removeEventListener("dispose",v);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function T(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:T}}function rS(){return cs===null&&(cs=new il(sS,16,16,ur,Hi),cs.name="DFG_LUT",cs.minFilter=En,cs.magFilter=En,cs.wrapS=Qi,cs.wrapT=Qi,cs.generateMipmaps=!1,cs.needsUpdate=!0),cs}var y_,__,v_,b_,M_,S_,w_,T_,A_,E_,C_,R_,P_,I_,L_,D_,U_,N_,k_,F_,O_,B_,z_,V_,G_,H_,W_,X_,q_,Y_,Z_,$_,K_,J_,j_,Q_,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,fv,dv,pv,mv,gv,xv,yv,_v,vv,bv,Mv,Sv,wv,Tv,Av,Ev,Cv,Rv,Pv,Iv,Lv,Dv,Uv,Nv,kv,Fv,Ov,Bv,zv,Vv,Gv,Hv,Wv,Xv,qv,Yv,Zv,$v,Kv,Jv,jv,Qv,e2,t2,n2,i2,s2,r2,o2,a2,l2,c2,h2,u2,f2,d2,p2,m2,g2,x2,y2,_2,v2,b2,M2,S2,w2,T2,A2,E2,C2,R2,P2,I2,L2,D2,U2,N2,k2,F2,O2,B2,z2,V2,G2,H2,W2,X2,q2,Y2,Z2,$2,K2,J2,ft,Oe,hs,du,j2,rg,sa,sb,rb,ob,Pl,Fm,yd,_d,vd,bd,ab,jr,mu,gu,yb,og,wd,ag,lg,cg,Vm,Gm,Hm,Wm,Xm,Td,Ad,Ed,Md,ra,aM,lM,Zm,fM,pu,yM,_M,bM,SM,TM,EM,RM,DM,Rd,Pd,VM,XM,qM,YM,ZM,ig,Il,Sd,QM,eS,Id,Ld,tS,hg,sS,cs,oa,yi=ct(()=>{xd();xd();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */y_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,__=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V_=`#define PI 3.141592653589793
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
} // validated`,G_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,H_=`vec3 transformedNormal = objectNormal;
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
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mv=`PhysicalMaterial material;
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
#endif`,gv=`uniform sampler2D dfgLUT;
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
}`,xv=`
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vv=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cv=`#if defined( USE_POINTS_UV )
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
#endif`,Rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i2=`float getShadowMask() {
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
}`,s2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r2=`#ifdef USE_SKINNING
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
#endif`,o2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a2=`#ifdef USE_SKINNING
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
#endif`,l2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f2=`#ifdef USE_TRANSMISSION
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
#endif`,d2=`#ifdef USE_TRANSMISSION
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
#endif`,p2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_2=`uniform sampler2D t2D;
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w2=`#include <common>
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
}`,T2=`#if DEPTH_PACKING == 3200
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
}`,A2=`#define DISTANCE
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
}`,E2=`#define DISTANCE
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
}`,C2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P2=`uniform float scale;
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
}`,I2=`uniform vec3 diffuse;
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
}`,L2=`#include <common>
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
}`,D2=`uniform vec3 diffuse;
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
}`,U2=`#define LAMBERT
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
}`,N2=`#define LAMBERT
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
}`,k2=`#define MATCAP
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
}`,F2=`#define MATCAP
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
}`,O2=`#define NORMAL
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
}`,B2=`#define NORMAL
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
}`,z2=`#define PHONG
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
}`,V2=`#define PHONG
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
}`,G2=`#define STANDARD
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
}`,H2=`#define STANDARD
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
}`,W2=`#define TOON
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
}`,X2=`#define TOON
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
}`,q2=`uniform float size;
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
}`,Y2=`uniform vec3 diffuse;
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
}`,Z2=`#include <common>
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
}`,$2=`uniform vec3 color;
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
}`,K2=`uniform float rotation;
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
}`,J2=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:y_,alphahash_pars_fragment:__,alphamap_fragment:v_,alphamap_pars_fragment:b_,alphatest_fragment:M_,alphatest_pars_fragment:S_,aomap_fragment:w_,aomap_pars_fragment:T_,batching_pars_vertex:A_,batching_vertex:E_,begin_vertex:C_,beginnormal_vertex:R_,bsdfs:P_,iridescence_fragment:I_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:U_,clipping_planes_pars_vertex:N_,clipping_planes_vertex:k_,color_fragment:F_,color_pars_fragment:O_,color_pars_vertex:B_,color_vertex:z_,common:V_,cube_uv_reflection_fragment:G_,defaultnormal_vertex:H_,displacementmap_pars_vertex:W_,displacementmap_vertex:X_,emissivemap_fragment:q_,emissivemap_pars_fragment:Y_,colorspace_fragment:Z_,colorspace_pars_fragment:$_,envmap_fragment:K_,envmap_common_pars_fragment:J_,envmap_pars_fragment:j_,envmap_pars_vertex:Q_,envmap_physical_pars_fragment:hv,envmap_vertex:ev,fog_vertex:tv,fog_pars_vertex:nv,fog_fragment:iv,fog_pars_fragment:sv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:ov,lights_lambert_fragment:av,lights_lambert_pars_fragment:lv,lights_pars_begin:cv,lights_toon_fragment:uv,lights_toon_pars_fragment:fv,lights_phong_fragment:dv,lights_phong_pars_fragment:pv,lights_physical_fragment:mv,lights_physical_pars_fragment:gv,lights_fragment_begin:xv,lights_fragment_maps:yv,lights_fragment_end:_v,lightprobes_pars_fragment:vv,logdepthbuf_fragment:bv,logdepthbuf_pars_fragment:Mv,logdepthbuf_pars_vertex:Sv,logdepthbuf_vertex:wv,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Ev,map_particle_pars_fragment:Cv,metalnessmap_fragment:Rv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Iv,morphcolor_vertex:Lv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Nv,normal_fragment_begin:kv,normal_fragment_maps:Fv,normal_pars_fragment:Ov,normal_pars_vertex:Bv,normal_vertex:zv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Wv,iridescence_pars_fragment:Xv,opaque_fragment:qv,packing:Yv,premultiplied_alpha_fragment:Zv,project_vertex:$v,dithering_fragment:Kv,dithering_pars_fragment:Jv,roughnessmap_fragment:jv,roughnessmap_pars_fragment:Qv,shadowmap_pars_fragment:e2,shadowmap_pars_vertex:t2,shadowmap_vertex:n2,shadowmask_pars_fragment:i2,skinbase_vertex:s2,skinning_pars_vertex:r2,skinning_vertex:o2,skinnormal_vertex:a2,specularmap_fragment:l2,specularmap_pars_fragment:c2,tonemapping_fragment:h2,tonemapping_pars_fragment:u2,transmission_fragment:f2,transmission_pars_fragment:d2,uv_pars_fragment:p2,uv_pars_vertex:m2,uv_vertex:g2,worldpos_vertex:x2,background_vert:y2,background_frag:_2,backgroundCube_vert:v2,backgroundCube_frag:b2,cube_vert:M2,cube_frag:S2,depth_vert:w2,depth_frag:T2,distance_vert:A2,distance_frag:E2,equirect_vert:C2,equirect_frag:R2,linedashed_vert:P2,linedashed_frag:I2,meshbasic_vert:L2,meshbasic_frag:D2,meshlambert_vert:U2,meshlambert_frag:N2,meshmatcap_vert:k2,meshmatcap_frag:F2,meshnormal_vert:O2,meshnormal_frag:B2,meshphong_vert:z2,meshphong_frag:V2,meshphysical_vert:G2,meshphysical_frag:H2,meshtoon_vert:W2,meshtoon_frag:X2,points_vert:q2,points_frag:Y2,shadow_vert:Z2,shadow_frag:$2,sprite_vert:K2,sprite_frag:J2},Oe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},hs={basic:{uniforms:Gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Gn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Gn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Gn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Gn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Gn([Oe.points,Oe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Gn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Gn([Oe.common,Oe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Gn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Gn([Oe.sprite,Oe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Gn([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Gn([Oe.lights,Oe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};hs.physical={uniforms:Gn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};du={r:0,b:0,g:0},j2=new kt,rg=new rt;rg.set(-1,0,0,0,1,0,0,0,1);sa=4,sb=6,rb=20,ob=256,Pl=new rs,Fm=new Fe,yd=null,_d=0,vd=0,bd=!1,ab=new z,jr=new z,mu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=ab}=r;yd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(yd,_d,vd),this._renderer.xr.enabled=bd,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===$r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yd=this._renderer.getRenderTarget(),_d=this._renderer.getActiveCubeFace(),vd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Hi,format:Ii,colorSpace:Ka,depthBuffer:!1},s=Om(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Om(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lb(r)),this._blurMaterial=hb(r,e,t),this._ggxMaterial=cb(r,e,t)}return s}_compileMaterial(e){let t=new mt(new wt,e);this._renderer.compile(t,Pl)}_sceneToCubeUV(e,t,i,s,r){let l=new Qn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Fm),d.toneMapping=Vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new zn,new Tt({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,m=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,m=!0):(p.color.copy(Fm),m=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):_===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let S=this._cubeSize;ia(s,_*S,T>2?S:0,S,S),d.setRenderTarget(s),m&&d.render(x,l),d.render(e,l)}d.toneMapping=f,d.autoClear=u,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===lr||e.mapping===$r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ia(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Pl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,x=this._sizeLods[i],p=3*x*(i>g-sa?i-g+sa:0),m=4*(this._cubeSize-x);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,ia(r,p,m,3*x,2*x),s.setRenderTarget(r),s.render(a,Pl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,ia(e,p,m,3*x,2*x),s.setRenderTarget(e),s.render(a,Pl)}_blur(e,t,i,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-sa?s-this._lodMax+sa:0),u=4*(this._cubeSize-h);ia(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(l,Pl)}};gu=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:as});r.uniforms.tEquirect.value=t;let o=new mt(s,r),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=En),new Mh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};yb={[$f]:"LINEAR_TONE_MAPPING",[Kf]:"REINHARD_TONE_MAPPING",[Jf]:"CINEON_TONE_MAPPING",[jf]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[Qf]:"CUSTOM_TONE_MAPPING"};og=new Zn,wd=new sr(1,1),ag=new Qa,lg=new eh,cg=new sl,Vm=[],Gm=[],Hm=new Float32Array(16),Wm=new Float32Array(9),Xm=new Float32Array(4);Td=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Bb(t.type)}},Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rM(t.type)}},Ed=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Md=/(\w+)(\])?(\[|\.)?/g;ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);oM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};aM=37297,lM=0;Zm=new rt;fM={[$f]:"Linear",[Kf]:"Reinhard",[Jf]:"Cineon",[jf]:"ACESFilmic",[ed]:"AgX",[td]:"Neutral",[Qf]:"Custom"};pu=new z;yM=/^[ \t]*#include +<([\w\d./]+)>/gm;_M=new Map;bM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;SM={[Yr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};TM={[lr]:"ENVMAP_TYPE_CUBE",[$r]:"ENVMAP_TYPE_CUBE",[Ml]:"ENVMAP_TYPE_CUBE_UV"};EM={[$r]:"ENVMAP_MODE_REFRACTION"};RM={[Zf]:"ENVMAP_BLENDING_MULTIPLY",[fm]:"ENVMAP_BLENDING_MIX",[dm]:"ENVMAP_BLENDING_ADD"};DM=0,Rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Pd(e),t.set(e,i)),i}},Pd=class{constructor(e){this.id=DM++,this.code=e,this.usedTimes=0}};VM=0;XM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
}`,YM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ZM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ig=new kt,Il=new z,Sd=new z;QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eS=`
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

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new rl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:QM,fragmentShader:eS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends ns{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Id,m={},v=t.getContextAttributes(),T=null,_=null,S=[],b=[],w=new Ce,y=null,A=null,P=new Qn;P.viewport=new Yt;let U=new Qn;U.viewport=new Yt;let O=[P,U],q=new Sh,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let N=S[C];return N===void 0&&(N=new Zo,S[C]=N),N.getTargetRaySpace()},this.getControllerGrip=function(C){let N=S[C];return N===void 0&&(N=new Zo,S[C]=N),N.getGripSpace()},this.getHand=function(C){let N=S[C];return N===void 0&&(N=new Zo,S[C]=N),N.getHandSpace()};function X(C){let N=b.indexOf(C.inputSource);if(N===-1)return;let L=S[N];L!==void 0&&(L.update(C.inputSource,C.frame,c||o),L.dispatchEvent({type:C.type,data:C.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let C=0;C<S.length;C++){let N=b[C];N!==null&&(b[C]=null,S[C].disconnect(N))}k=null,H=null,p.reset();for(let C in m)delete m[C];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,_=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(w.width,w.height,!1),A!==null){let C=A.camera;C.fov=A.fov,C.zoom=A.zoom,C.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){a=C,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let L=null,ie=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,L=v.stencil?hr:ts,ie=v.stencil?na:Gi);let ye={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new ei(u.textureWidth,u.textureHeight,{format:Ii,type:ti,depthTexture:new sr(u.textureWidth,u.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,L),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let L={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,L),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ei(f.framebufferWidth,f.framebufferHeight,{format:Ii,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(C){for(let N=0;N<C.removed.length;N++){let L=C.removed[N],ie=b.indexOf(L);ie>=0&&(b[ie]=null,S[ie].disconnect(L))}for(let N=0;N<C.added.length;N++){let L=C.added[N],ie=b.indexOf(L);if(ie===-1){for(let ye=0;ye<S.length;ye++)if(ye>=b.length){b.push(L),ie=ye;break}else if(b[ye]===null){b[ye]=L,ie=ye;break}if(ie===-1)break}let ce=S[ie];ce&&ce.connect(L)}}let J=new z,D=new z;function V(C,N,L){J.setFromMatrixPosition(N.matrixWorld),D.setFromMatrixPosition(L.matrixWorld);let ie=J.distanceTo(D),ce=N.projectionMatrix.elements,ye=L.projectionMatrix.elements,Se=ce[14]/(ce[10]-1),ae=ce[14]/(ce[10]+1),se=(ce[9]+1)/ce[5],he=(ce[9]-1)/ce[5],de=(ce[8]-1)/ce[0],_e=(ye[8]+1)/ye[0],me=Se*de,F=Se*_e,K=ie/(-de+_e),le=K*-de;if(N.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(le),C.translateZ(K),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),ce[10]===-1)C.projectionMatrix.copy(N.projectionMatrix),C.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let I=Se+K,re=ae+K,we=me-le,E=F+(ie-le),M=se*ae/re*I,B=he*ae/re*I;C.projectionMatrix.makePerspective(we,E,M,B,I,re),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function W(C,N){N===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(N.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let N=C.near,L=C.far;p.texture!==null&&(p.depthNear>0&&(N=p.depthNear),p.depthFar>0&&(L=p.depthFar)),q.near=U.near=P.near=N,q.far=U.far=P.far=L,(k!==q.near||H!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),k=q.near,H=q.far),q.layers.mask=C.layers.mask|6,P.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;let ie=C.parent,ce=q.cameras;W(q,ie);for(let ye=0;ye<ce.length;ye++)W(ce[ye],ie);ce.length===2?V(q,P,U):q.projectionMatrix.copy(P.projectionMatrix),A===null&&C.isPerspectiveCamera&&(A={camera:C,fov:C.fov,zoom:C.zoom}),oe(C,q,ie)};function oe(C,N,L){L===null?C.matrix.copy(N.matrixWorld):(C.matrix.copy(L.matrixWorld),C.matrix.invert(),C.matrix.multiply(N.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(N.projectionMatrix),C.projectionMatrixInverse.copy(N.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Xo*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(C){l=C,u!==null&&(u.fixedFoveation=C),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=C)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(C){return m[C]};let Te=null;function Y(C,N){if(h=N.getViewerPose(c||o),g=N,h!==null){let L=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ie=!1;L.length!==q.cameras.length&&(q.cameras.length=0,ie=!0);for(let ae=0;ae<L.length;ae++){let se=L[ae],he=null;if(f!==null)he=f.getViewport(se);else{let _e=d.getViewSubImage(u,se);he=_e.viewport,ae===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let de=O[ae];de===void 0&&(de=new Qn,de.layers.enable(ae),de.viewport=new Yt,O[ae]=de),de.matrix.fromArray(se.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(se.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(he.x,he.y,he.width,he.height),ae===0&&(q.matrix.copy(de.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ie===!0&&q.cameras.push(de)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let ae=d.getDepthInformation(L[0]);ae&&ae.isValid&&ae.texture&&p.init(ae,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let ae=0;ae<L.length;ae++){let se=L[ae].camera;if(se){let he=m[se];he||(he=new rl,m[se]=he);let de=d.getCameraImage(se);he.sourceTexture=de}}}}for(let L=0;L<S.length;L++){let ie=b[L],ce=S[L];ie!==null&&ce!==void 0&&ce.update(ie,N,c||o)}Te&&Te(C,N),N.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:N}),g=null}let ee=new sg;ee.setAnimationLoop(Y),this.setAnimationLoop=function(C){Te=C},this.dispose=function(){}}},tS=new kt,hg=new rt;hg.set(-1,0,0,0,1,0,0,0,1);sS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),cs=null;oa=class{constructor(e={}){let{canvas:t=Tm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,p=new Set([Dh,Lh,Ih]),m=new Set([ti,Gi,ta,na,Ch,Rh]),v=new Uint32Array(4),T=new Int32Array(4),_=new z,S=null,b=null,w=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,O=null,q=null,k=null,H=null;this._outputColorSpace=An;let X=0,G=0,Q=null,J=-1,D=null,V=new Yt,W=new Yt,oe=null,Te=new Fe(0),Y=0,ee=t.width,C=t.height,N=1,L=null,ie=null,ce=new Yt(0,0,ee,C),ye=new Yt(0,0,ee,C),Se=!1,ae=new Ko,se=!1,he=!1,de=new kt,_e=new z,me=new Yt,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function le(){return Q===null?N:1}let I=i;function re(R,$){return t.getContext(R,$)}let we,E,M,B,Z,te,ve,be,pe,xe,Re,Xe,Le,Ie,Ke,tt,at,j,Ue,Me,Ne,Ve,Ae;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",Ui,!1),I===null){let $="webgl2";if(I=re($,R),I===null)throw re($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(R){throw t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Ui,!1),st("WebGLRenderer: "+R.message),R}function Qe(){we=new fb(I),we.init(),Ne=new jM(I,we),E=new nb(I,we,e,Ne),M=new KM(I,we),E.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),q=I.createFramebuffer(),k=I.createFramebuffer(),H=I.createFramebuffer(),B=new mb(I),Z=new kM,te=new JM(I,we,M,Z,E,Ne,B),ve=new ub(P),be=new x_(I),Ve=new eb(I,be),pe=new db(I,be,B,Ve),xe=new xb(I,pe,be,Ve,B),j=new gb(I,E,te),Ke=new ib(Z),Re=new NM(P,ve,we,E,Ve,Ke),Xe=new nS(P,Z),Le=new OM,Ie=new WM(we),at=new Q2(P,ve,M,xe,g,l),tt=new $M(P,xe,E),Ae=new iS(I,B,E,M),Ue=new tb(I,we,B),Me=new pb(I,we,B),B.programs=Re.programs,P.capabilities=E,P.extensions=we,P.properties=Z,P.renderLists=Le,P.shadowMap=tt,P.state=M,P.info=B}x!==ti&&(A=new _b(x,t.width,t.height,a,s,r));let $e=new Ld(P,I);this.xr=$e,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(ee,C,!1))},this.getSize=function(R){return R.set(ee,C)},this.setSize=function(R,$,ge=!0){if($e.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=R,C=$,t.width=Math.floor(R*N),t.height=Math.floor($*N),ge===!0&&(t.style.width=R+"px",t.style.height=$+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(ee*N,C*N).floor()},this.setDrawingBufferSize=function(R,$,ge){ee=R,C=$,N=ge,t.width=Math.floor(R*ge),t.height=Math.floor($*ge),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(x===ti){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(V)},this.getViewport=function(R){return R.copy(ce)},this.setViewport=function(R,$,ge,ue){R.isVector4?ce.set(R.x,R.y,R.z,R.w):ce.set(R,$,ge,ue),M.viewport(V.copy(ce).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(ye)},this.setScissor=function(R,$,ge,ue){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,$,ge,ue),M.scissor(W.copy(ye).multiplyScalar(N).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(R){M.setScissorTest(Se=R)},this.setOpaqueSort=function(R){L=R},this.setTransparentSort=function(R){ie=R},this.getClearColor=function(R){return R.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ge=!0){let ue=0;if(R){let fe=!1;if(Q!==null){let ze=Q.texture.format;fe=p.has(ze)}if(fe){let ze=Q.texture.type,We=m.has(ze),Be=at.getClearColor(),qe=at.getClearAlpha(),Je=Be.r,lt=Be.g,xt=Be.b;We?(v[0]=Je,v[1]=lt,v[2]=xt,v[3]=qe,I.clearBufferuiv(I.COLOR,0,v)):(T[0]=Je,T[1]=lt,T[2]=xt,T[3]=qe,I.clearBufferiv(I.COLOR,0,T))}else ue|=I.COLOR_BUFFER_BIT}$&&(ue|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ue|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&I.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",Ui,!1),at.dispose(),Le.dispose(),Ie.dispose(),Z.dispose(),ve.dispose(),xe.dispose(),Ve.dispose(),Ae.dispose(),Re.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",x0),$e.removeEventListener("sessionend",y0),wr.stop()};function Ht(R){R.preventDefault(),hd("WebGLRenderer: Context Lost."),U=!0}function Et(){hd("WebGLRenderer: Context Restored."),U=!1;let R=B.autoReset,$=tt.enabled,ge=tt.autoUpdate,ue=tt.needsUpdate,fe=tt.type;Qe(),B.autoReset=R,tt.enabled=$,tt.autoUpdate=ge,tt.needsUpdate=ue,tt.type=fe}function Ui(R){st("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $i(R){let $=R.target;$.removeEventListener("dispose",$i),hx($)}function hx(R){ux(R),Z.remove(R)}function ux(R){let $=Z.get(R).programs;$!==void 0&&($.forEach(function(ge){Re.releaseProgram(ge)}),R.isShaderMaterial&&Re.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ge,ue,fe,ze){$===null&&($=F);let We=fe.isMesh&&fe.matrixWorld.determinantAffine()<0,Be=px(R,$,ge,ue,fe);M.setMaterial(ue,We);let qe=ge.index,Je=1;if(ue.wireframe===!0){if(qe=pe.getWireframeAttribute(ge),qe===void 0)return;Je=2}let lt=ge.drawRange,xt=ge.attributes.position,Ye=lt.start*Je,Ct=(lt.start+lt.count)*Je;ze!==null&&(Ye=Math.max(Ye,ze.start*Je),Ct=Math.min(Ct,(ze.start+ze.count)*Je)),qe!==null?(Ye=Math.max(Ye,0),Ct=Math.min(Ct,qe.count)):xt!=null&&(Ye=Math.max(Ye,0),Ct=Math.min(Ct,xt.count));let fn=Ct-Ye;if(fn<0||fn===1/0)return;Ve.setup(fe,ue,Be,ge,qe);let $t,zt=Ue;if(qe!==null&&($t=be.get(qe),zt=Me,zt.setIndex($t)),fe.isMesh)ue.wireframe===!0?(M.setLineWidth(ue.wireframeLinewidth*le()),zt.setMode(I.LINES)):zt.setMode(I.TRIANGLES);else if(fe.isLine){let Ln=ue.linewidth;Ln===void 0&&(Ln=1),M.setLineWidth(Ln*le()),fe.isLineSegments?zt.setMode(I.LINES):fe.isLineLoop?zt.setMode(I.LINE_LOOP):zt.setMode(I.LINE_STRIP)}else fe.isPoints?zt.setMode(I.POINTS):fe.isSprite&&zt.setMode(I.TRIANGLES);if(fe.isBatchedMesh)if(we.get("WEBGL_multi_draw"))zt.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let Ln=fe._multiDrawStarts,He=fe._multiDrawCounts,Xn=fe._multiDrawCount,Mt=qe?be.get(qe).bytesPerElement:1,Ti=Z.get(ue).currentProgram.getUniforms();for(let Ki=0;Ki<Xn;Ki++)Ti.setValue(I,"_gl_DrawID",Ki),zt.render(Ln[Ki]/Mt,He[Ki])}else if(fe.isInstancedMesh)zt.renderInstances(Ye,fn,fe.count);else if(ge.isInstancedBufferGeometry){let Ln=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,He=Math.min(ge.instanceCount,Ln);zt.renderInstances(Ye,fn,He)}else zt.render(Ye,fn)};function g0(R,$,ge,ue){O!==null&&R.isNodeMaterial&&O.setObject(ue,R),se===!0&&Ke.setState(R,ge,!1),R.transparent===!0&&R.side===Pt&&R.forceSinglePass===!1?(R.side=$n,R.needsUpdate=!0,Ql(R,$,ue),R.side=os,R.needsUpdate=!0,Ql(R,$,ue),R.side=Pt):Ql(R,$,ue)}this.compile=function(R,$,ge=null){ge===null&&(ge=R),O!==null&&O.renderStart(R,$,ge),b=Ie.get(ge),b.init($),y.push(b),ge.traverseVisible(function(fe){fe.isLight&&fe.layers.test($.layers)&&(b.pushLight(fe),fe.castShadow&&b.pushShadow(fe))}),R!==ge&&R.traverseVisible(function(fe){fe.isLight&&fe.layers.test($.layers)&&(b.pushLight(fe),fe.castShadow&&b.pushShadow(fe))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),he=this.localClippingEnabled,se=Ke.init(this.clippingPlanes,he),se===!0&&Ke.setGlobalState(this.clippingPlanes,$),O!==null&&tt.render(b.state.shadowsArray,ge,$);let ue=new Set;return R.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let ze=fe.material;if(ze)if(Array.isArray(ze))for(let We=0;We<ze.length;We++){let Be=ze[We];g0(Be,ge,$,fe),ue.add(Be)}else g0(ze,ge,$,fe),ue.add(ze)}),b=y.pop(),O!==null&&O.renderEnd(),ue},this.compileAsync=function(R,$,ge=null){let ue=this.compile(R,$,ge);return new Promise(fe=>{function ze(){if(ue.forEach(function(We){let qe=Z.get(We).currentProgram;(qe===void 0||qe.isReady())&&ue.delete(We)}),ue.size===0){fe(R);return}setTimeout(ze,10)}we.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Fu=null;function fx(R){Fu&&Fu(R)}function x0(){wr.stop()}function y0(){wr.start()}let wr=new sg;wr.setAnimationLoop(fx),typeof self<"u"&&wr.setContext(self),this.setAnimationLoop=function(R){Fu=R,$e.setAnimationLoop(R),R===null?wr.stop():wr.start()},$e.addEventListener("sessionstart",x0),$e.addEventListener("sessionend",y0),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;O!==null&&O.renderStart(R,$);let ge=$e.enabled===!0&&$e.isPresenting===!0,ue=A!==null&&(Q===null||ge)&&A.begin(P,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera($),$=$e.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,$,Q),b=Ie.get(R,y.length),b.init($),b.state.textureUnits=te.getTextureUnits(),y.push(b),de.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),ae.setFromProjectionMatrix(de,Bi,$.reversedDepth),he=this.localClippingEnabled,se=Ke.init(this.clippingPlanes,he),S=Le.get(R,w.length),S.init(),w.push(S),$e.enabled===!0&&$e.isPresenting===!0){let We=P.xr.getDepthSensingMesh();We!==null&&Ou(We,$,-1/0,P.sortObjects)}Ou(R,$,0,P.sortObjects),S.finish(),O!==null&&O.updateLights(b.state.lightsArray),P.sortObjects===!0&&S.sort(L,ie),K=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,K&&at.addToRenderList(S,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&Ke.beginShadows();let fe=b.state.shadowsArray;if(tt.render(fe,R,$),se===!0&&Ke.endShadows(),(ue&&A.hasRenderPass())===!1){let We=S.opaque,Be=S.transmissive;if(b.setupLights(),$.isArrayCamera){let qe=$.cameras;if(Be.length>0)for(let Je=0,lt=qe.length;Je<lt;Je++){let xt=qe[Je];v0(We,Be,R,xt)}K&&at.render(R);for(let Je=0,lt=qe.length;Je<lt;Je++){let xt=qe[Je];_0(S,R,xt,xt.viewport)}}else Be.length>0&&v0(We,Be,R,$),K&&at.render(R),_0(S,R,$)}Q!==null&&G===0&&(te.updateMultisampleRenderTarget(Q),te.updateRenderTargetMipmap(Q)),ue&&A.end(P),R.isScene===!0&&R.onAfterRender(P,R,$),Ve.resetDefaultState(),J=-1,D=null,y.pop(),y.length>0?(b=y[y.length-1],te.setTextureUnits(b.state.textureUnits),se===!0&&Ke.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?S=w[w.length-1]:S=null,O!==null&&O.renderEnd()};function Ou(R,$,ge,ue){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ge=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLightProbeGrid)b.pushLightProbeGrid(R);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(ae)){ue&&me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(de);let We=xe.update(R),Be=R.material;Be.visible&&S.push(R,We,Be,ge,me.z,null,$)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(ae))){let We=xe.update(R),Be=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),me.copy(R.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),me.copy(We.boundingSphere.center)),me.applyMatrix4(R.matrixWorld).applyMatrix4(de)),Array.isArray(Be)){let qe=We.groups;for(let Je=0,lt=qe.length;Je<lt;Je++){let xt=qe[Je],Ye=Be[xt.materialIndex];Ye&&Ye.visible&&S.push(R,We,Ye,ge,me.z,xt,$)}}else Be.visible&&S.push(R,We,Be,ge,me.z,null,$)}}let ze=R.children;for(let We=0,Be=ze.length;We<Be;We++)Ou(ze[We],$,ge,ue)}function _0(R,$,ge,ue){let{opaque:fe,transmissive:ze,transparent:We}=R;b.setupLightsView(ge),se===!0&&Ke.setGlobalState(P.clippingPlanes,ge),ue&&M.viewport(V.copy(ue)),fe.length>0&&jl(fe,$,ge),ze.length>0&&jl(ze,$,ge),We.length>0&&jl(We,$,ge),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function v0(R,$,ge,ue){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ue.id]===void 0){let Ye=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ue.id]=new ei(1,1,{generateMipmaps:!0,type:Ye?Hi:ti,minFilter:cr,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ze=b.state.transmissionRenderTarget[ue.id],We=ue.viewport||V;ze.setSize(We.z*P.transmissionResolutionScale,We.w*P.transmissionResolutionScale);let Be=P.getRenderTarget(),qe=P.getActiveCubeFace(),Je=P.getActiveMipmapLevel();P.setRenderTarget(ze),P.getClearColor(Te),Y=P.getClearAlpha(),Y<1&&P.setClearColor(16777215,.5),P.clear(),K&&at.render(ge);let lt=P.toneMapping;P.toneMapping=Vi;let xt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),b.setupLightsView(ue),se===!0&&Ke.setGlobalState(P.clippingPlanes,ue),jl(R,ge,ue),te.updateMultisampleRenderTarget(ze),te.updateRenderTargetMipmap(ze),we.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ct=0,fn=$.length;Ct<fn;Ct++){let $t=$[Ct],{object:zt,geometry:Ln,material:He,group:Xn}=$t;if(He.side===Pt&&zt.layers.test(ue.layers)){let Mt=He.side;He.side=$n,He.needsUpdate=!0,b0(zt,ge,ue,Ln,He,Xn),He.side=Mt,He.needsUpdate=!0,Ye=!0}}Ye===!0&&(te.updateMultisampleRenderTarget(ze),te.updateRenderTargetMipmap(ze))}P.setRenderTarget(Be,qe,Je),P.setClearColor(Te,Y),xt!==void 0&&(ue.viewport=xt),P.toneMapping=lt}function jl(R,$,ge){let ue=$.isScene===!0?$.overrideMaterial:null;for(let fe=0,ze=R.length;fe<ze;fe++){let We=R[fe],{object:Be,geometry:qe,group:Je}=We,lt=We.material;lt.allowOverride===!0&&ue!==null&&(lt=ue),Be.layers.test(ge.layers)&&b0(Be,$,ge,qe,lt,Je)}}function b0(R,$,ge,ue,fe,ze){O!==null&&fe.isNodeMaterial&&O.setObject(R,fe),R.onBeforeRender(P,$,ge,ue,fe,ze),R.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),fe.onBeforeRender(P,$,ge,ue,R,ze),fe.transparent===!0&&fe.side===Pt&&fe.forceSinglePass===!1?(fe.side=$n,fe.needsUpdate=!0,P.renderBufferDirect(ge,$,ue,fe,R,ze),fe.side=os,fe.needsUpdate=!0,P.renderBufferDirect(ge,$,ue,fe,R,ze),fe.side=Pt):P.renderBufferDirect(ge,$,ue,fe,R,ze),R.onAfterRender(P,$,ge,ue,fe,ze)}function Ql(R,$,ge){$.isScene!==!0&&($=F);let ue=Z.get(R),fe=b.state.lights,ze=b.state.shadowsArray,We=fe.state.version,Be=Re.getParameters(R,fe.state,ze,$,ge,b.state.lightProbeGridArray),qe=Re.getProgramCacheKey(Be),Je=ue.programs;ue.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ue.fog=$.fog;let lt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ue.envMap=ve.get(R.envMap||ue.environment,lt),ue.envMapRotation=ue.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",$i),Je=new Map,ue.programs=Je);let xt=Je.get(qe);if(xt!==void 0){if(ue.currentProgram===xt&&ue.lightsStateVersion===We)return S0(R,Be),xt}else Be.uniforms=Re.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,ge,Be),R.onBeforeCompile(Be,P),xt=Re.acquireProgram(Be,qe),Je.set(qe,xt),ue.uniforms=Be.uniforms;let Ye=ue.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=Ke.uniform),S0(R,Be),ue.needsLights=gx(R),ue.lightsStateVersion=We,ue.needsLights&&(Ye.ambientLightColor.value=fe.state.ambient,Ye.lightProbe.value=fe.state.probe,Ye.sunLights.value=fe.state.sun,Ye.sunLightShadows.value=fe.state.sunShadow,Ye.directionalLights.value=fe.state.directional,Ye.directionalLightShadows.value=fe.state.directionalShadow,Ye.spotLights.value=fe.state.spot,Ye.spotLightShadows.value=fe.state.spotShadow,Ye.rectAreaLights.value=fe.state.rectArea,Ye.ltc_1.value=fe.state.rectAreaLTC1,Ye.ltc_2.value=fe.state.rectAreaLTC2,Ye.pointLights.value=fe.state.point,Ye.pointLightShadows.value=fe.state.pointShadow,Ye.hemisphereLights.value=fe.state.hemi,Ye.sunShadowMatrix.value=fe.state.sunShadowMatrix,Ye.sunShadowCascade.value=fe.state.sunShadowCascade,Ye.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,Ye.spotLightMatrix.value=fe.state.spotLightMatrix,Ye.spotLightMap.value=fe.state.spotLightMap,Ye.pointShadowMatrix.value=fe.state.pointShadowMatrix),ue.lightProbeGrid=b.state.lightProbeGridArray.length>0,ue.currentProgram=xt,ue.uniformsList=null,xt}function M0(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=ra.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function S0(R,$){let ge=Z.get(R);ge.outputColorSpace=$.outputColorSpace,ge.batching=$.batching,ge.batchingColor=$.batchingColor,ge.instancing=$.instancing,ge.instancingColor=$.instancingColor,ge.instancingMorph=$.instancingMorph,ge.skinning=$.skinning,ge.morphTargets=$.morphTargets,ge.morphNormals=$.morphNormals,ge.morphColors=$.morphColors,ge.morphTargetsCount=$.morphTargetsCount,ge.numClippingPlanes=$.numClippingPlanes,ge.numIntersection=$.numClipIntersection,ge.vertexAlphas=$.vertexAlphas,ge.vertexTangents=$.vertexTangents,ge.toneMapping=$.toneMapping}function dx(R,$){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;_.setFromMatrixPosition($.matrixWorld);for(let ge=0,ue=R.length;ge<ue;ge++){let fe=R[ge];if(fe.texture!==null&&fe.boundingBox.containsPoint(_))return fe}return null}function px(R,$,ge,ue,fe){$.isScene!==!0&&($=F),te.resetTextureUnits();let ze=$.fog,We=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?$.environment:null,Be=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:yt.workingColorSpace,qe=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,Je=ve.get(ue.envMap||We,qe),lt=ue.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,xt=!!ge.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Ye=!!ge.morphAttributes.position,Ct=!!ge.morphAttributes.normal,fn=!!ge.morphAttributes.color,$t=Vi;ue.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&($t=P.toneMapping);let zt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Ln=zt!==void 0?zt.length:0,He=Z.get(ue),Xn=b.state.lights;if(se===!0&&(he===!0||R!==D)){let Wt=R===D&&ue.id===J;Ke.setState(ue,R,Wt)}let Mt=!1;ue.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Xn.state.version||He.outputColorSpace!==Be||fe.isBatchedMesh&&He.batching===!1||!fe.isBatchedMesh&&He.batching===!0||fe.isBatchedMesh&&He.batchingColor===!0&&fe._colorsTexture===null||fe.isBatchedMesh&&He.batchingColor===!1&&fe._colorsTexture!==null||fe.isInstancedMesh&&He.instancing===!1||!fe.isInstancedMesh&&He.instancing===!0||fe.isSkinnedMesh&&He.skinning===!1||!fe.isSkinnedMesh&&He.skinning===!0||fe.isInstancedMesh&&He.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&He.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&He.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&He.instancingMorph===!1&&fe.morphTexture!==null||He.envMap!==Je||ue.fog===!0&&He.fog!==ze||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ke.numPlanes||He.numIntersection!==Ke.numIntersection)||He.vertexAlphas!==lt||He.vertexTangents!==xt||He.morphTargets!==Ye||He.morphNormals!==Ct||He.morphColors!==fn||He.toneMapping!==$t||He.morphTargetsCount!==Ln||!!He.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Mt=!0):(Mt=!0,He.__version=ue.version);let Ti=He.currentProgram;Mt===!0&&(Ti=Ql(ue,$,fe),O&&ue.isNodeMaterial&&O.onUpdateProgram(ue,Ti,He));let Ki=!1,Hs=!1,ho=!1,Nt=Ti.getUniforms(),hn=He.uniforms;if(M.useProgram(Ti.program)&&(Ki=!0,Hs=!0,ho=!0),ue.id!==J&&(J=ue.id,Hs=!0),He.needsLights){let Wt=dx(b.state.lightProbeGridArray,fe);He.lightProbeGrid!==Wt&&(He.lightProbeGrid=Wt,Hs=!0)}if(Ki||D!==R){M.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Nt.setValue(I,"projectionMatrix",R.projectionMatrix),Nt.setValue(I,"viewMatrix",R.matrixWorldInverse);let Xs=Nt.map.cameraPosition;Xs!==void 0&&Xs.setValue(I,_e.setFromMatrixPosition(R.matrixWorld)),E.logarithmicDepthBuffer&&Nt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Nt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),D!==R&&(D=R,Hs=!0,ho=!0)}if(He.needsLights&&(Xn.state.sunShadowMap.length>0&&Nt.setValue(I,"sunShadowMap",Xn.state.sunShadowMap,te),Xn.state.directionalShadowMap.length>0&&Nt.setValue(I,"directionalShadowMap",Xn.state.directionalShadowMap,te),Xn.state.spotShadowMap.length>0&&Nt.setValue(I,"spotShadowMap",Xn.state.spotShadowMap,te),Xn.state.pointShadowMap.length>0&&Nt.setValue(I,"pointShadowMap",Xn.state.pointShadowMap,te)),fe.isSkinnedMesh){Nt.setOptional(I,fe,"bindMatrix"),Nt.setOptional(I,fe,"bindMatrixInverse");let Wt=fe.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Nt.setValue(I,"boneTexture",Wt.boneTexture,te))}fe.isBatchedMesh&&(Nt.setOptional(I,fe,"batchingTexture"),Nt.setValue(I,"batchingTexture",fe._matricesTexture,te),Nt.setOptional(I,fe,"batchingIdTexture"),Nt.setValue(I,"batchingIdTexture",fe._indirectTexture,te),Nt.setOptional(I,fe,"batchingColorTexture"),fe._colorsTexture!==null&&Nt.setValue(I,"batchingColorTexture",fe._colorsTexture,te));let Ws=ge.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&j.update(fe,ge,Ti),(Hs||He.receiveShadow!==fe.receiveShadow)&&(He.receiveShadow=fe.receiveShadow,Nt.setValue(I,"receiveShadow",fe.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&$.environment!==null&&(hn.envMapIntensity.value=$.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=rS()),Hs){if(Nt.setValue(I,"toneMappingExposure",P.toneMappingExposure),He.needsLights&&mx(hn,ho),ze&&ue.fog===!0&&Xe.refreshFogUniforms(hn,ze),Xe.refreshMaterialUniforms(hn,ue,N,C,b.state.transmissionRenderTarget[R.id]),He.needsLights&&He.lightProbeGrid){let Wt=He.lightProbeGrid;hn.probesSH.value=Wt.texture,hn.probesMin.value.copy(Wt.boundingBox.min),hn.probesMax.value.copy(Wt.boundingBox.max),hn.probesResolution.value.copy(Wt.resolution)}ra.upload(I,M0(He),hn,te)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(ra.upload(I,M0(He),hn,te),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Nt.setValue(I,"center",fe.center),Nt.setValue(I,"modelViewMatrix",fe.modelViewMatrix),Nt.setValue(I,"normalMatrix",fe.normalMatrix),Nt.setValue(I,"modelMatrix",fe.matrixWorld),ue.uniformsGroups!==void 0){let Wt=ue.uniformsGroups;for(let Xs=0,uo=Wt.length;Xs<uo;Xs++){let T0=Wt[Xs];Ae.update(T0,Ti),Ae.bind(T0,Ti)}}return Ti}function mx(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function gx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,$,ge){let ue=Z.get(R);ue.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Z.get(R.texture).__webglTexture=$,Z.get(R.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ge,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let ge=Z.get(R);ge.__webglFramebuffer=$,ge.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,ge=0){Q=R,X=$,G=ge;let ue=null,fe=!1,ze=!1;if(R){let Be=Z.get(R);if(Be.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(I.FRAMEBUFFER,Be.__webglFramebuffer),V.copy(R.viewport),W.copy(R.scissor),oe=R.scissorTest,M.viewport(V),M.scissor(W),M.setScissorTest(oe),J=-1;return}else if(Be.__webglFramebuffer===void 0)te.setupRenderTarget(R);else if(Be.__hasExternalTextures)te.rebindTextures(R,Z.get(R.texture).__webglTexture,Z.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let lt=R.depthTexture;if(Be.__boundDepthTexture!==lt){if(lt!==null&&Z.has(lt)&&(R.width!==lt.image.width||R.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(R)}}let qe=R.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ze=!0);let Je=Z.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?ue=Je[$][ge]:ue=Je[$],fe=!0):R.samples>0&&te.useMultisampledRTT(R)===!1?ue=Z.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?ue=Je[ge]:ue=Je,V.copy(R.viewport),W.copy(R.scissor),oe=R.scissorTest}else V.copy(ce).multiplyScalar(N).floor(),W.copy(ye).multiplyScalar(N).floor(),oe=Se;if(ge!==0&&(ue=q),M.bindFramebuffer(I.FRAMEBUFFER,ue)&&M.drawBuffers(R,ue),M.viewport(V),M.scissor(W),M.setScissorTest(oe),fe){let Be=Z.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+$,Be.__webglTexture,ge)}else if(ze){let Be=$;for(let qe=0;qe<R.textures.length;qe++){let Je=Z.get(R.textures[qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qe,Je.__webglTexture,ge,Be)}}else if(R!==null&&ge!==0){let Be=Z.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Be.__webglTexture,ge)}J=-1};function w0(R){let $=Z.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=E.textureFormatReadable(R.format),$.__typeReadable=E.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,ge,ue,fe,ze,We,Be=0){if(!(R&&R.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(qe=qe[We]),qe){M.bindFramebuffer(I.FRAMEBUFFER,qe);try{let Je=R.textures[Be],lt=Je.format,xt=Je.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be);let Ye=w0(Je);if(Ye.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ue&&ge>=0&&ge<=R.height-fe&&I.readPixels($,ge,ue,fe,Ne.convert(lt),Ne.convert(xt),ze)}finally{let Je=Q!==null?Z.get(Q).__webglFramebuffer:null;M.bindFramebuffer(I.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,$,ge,ue,fe,ze,We,Be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&We!==void 0&&(qe=qe[We]),qe)if($>=0&&$<=R.width-ue&&ge>=0&&ge<=R.height-fe){M.bindFramebuffer(I.FRAMEBUFFER,qe);let Je=R.textures[Be],lt=Je.format,xt=Je.type;R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Be);let Ye=w0(Je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,ze.byteLength,I.STREAM_READ),I.readPixels($,ge,ue,fe,Ne.convert(lt),Ne.convert(xt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let fn=Q!==null?Z.get(Q).__webglFramebuffer:null;M.bindFramebuffer(I.FRAMEBUFFER,fn);let $t=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Em(I,$t,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ze),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Ct),I.deleteSync($t),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ge=0){let ue=Math.pow(2,-ge),fe=Math.floor(R.image.width*ue),ze=Math.floor(R.image.height*ue),We=$!==null?$.x:0,Be=$!==null?$.y:0;te.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,ge,0,0,We,Be,fe,ze),M.unbindTexture()},this.copyTextureToTexture=function(R,$,ge=null,ue=null,fe=0,ze=0){let We,Be,qe,Je,lt,xt,Ye,Ct,fn,$t=R.isCompressedTexture?R.mipmaps[ze]:R.image;if(ge!==null)We=ge.max.x-ge.min.x,Be=ge.max.y-ge.min.y,qe=ge.isBox3?ge.max.z-ge.min.z:1,Je=ge.min.x,lt=ge.min.y,xt=ge.isBox3?ge.min.z:0;else{let hn=Math.pow(2,-fe);We=Math.floor($t.width*hn),Be=Math.floor($t.height*hn),R.isDataArrayTexture?qe=$t.depth:R.isData3DTexture?qe=Math.floor($t.depth*hn):qe=1,Je=0,lt=0,xt=0}ue!==null?(Ye=ue.x,Ct=ue.y,fn=ue.z):(Ye=0,Ct=0,fn=0);let zt=Ne.convert($.format),Ln=Ne.convert($.type),He;$.isData3DTexture?(te.setTexture3D($,0),He=I.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(te.setTexture2DArray($,0),He=I.TEXTURE_2D_ARRAY):(te.setTexture2D($,0),He=I.TEXTURE_2D),M.activeTexture(I.TEXTURE0),M.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,$.flipY),M.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),M.pixelStorei(I.UNPACK_ALIGNMENT,$.unpackAlignment);let Xn=M.getParameter(I.UNPACK_ROW_LENGTH),Mt=M.getParameter(I.UNPACK_IMAGE_HEIGHT),Ti=M.getParameter(I.UNPACK_SKIP_PIXELS),Ki=M.getParameter(I.UNPACK_SKIP_ROWS),Hs=M.getParameter(I.UNPACK_SKIP_IMAGES);M.pixelStorei(I.UNPACK_ROW_LENGTH,$t.width),M.pixelStorei(I.UNPACK_IMAGE_HEIGHT,$t.height),M.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),M.pixelStorei(I.UNPACK_SKIP_ROWS,lt),M.pixelStorei(I.UNPACK_SKIP_IMAGES,xt);let ho=R.isDataArrayTexture||R.isData3DTexture,Nt=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let hn=Z.get(R),Ws=Z.get($),Wt=Z.get(hn.__renderTarget),Xs=Z.get(Ws.__renderTarget);M.bindFramebuffer(I.READ_FRAMEBUFFER,Wt.__webglFramebuffer),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xs.__webglFramebuffer);for(let uo=0;uo<qe;uo++)ho&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Z.get(R).__webglTexture,fe,xt+uo),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Z.get($).__webglTexture,ze,fn+uo)),I.blitFramebuffer(Je,lt,We,Be,Ye,Ct,We,Be,I.DEPTH_BUFFER_BIT,I.NEAREST);M.bindFramebuffer(I.READ_FRAMEBUFFER,null),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(fe!==0||R.isRenderTargetTexture||Z.has(R)){let hn=Z.get(R),Ws=Z.get($);M.bindFramebuffer(I.READ_FRAMEBUFFER,k),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,H);for(let Wt=0;Wt<qe;Wt++)ho?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,hn.__webglTexture,fe,xt+Wt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,hn.__webglTexture,fe),Nt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ws.__webglTexture,ze,fn+Wt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ws.__webglTexture,ze),fe!==0?I.blitFramebuffer(Je,lt,We,Be,Ye,Ct,We,Be,I.COLOR_BUFFER_BIT,I.NEAREST):Nt?I.copyTexSubImage3D(He,ze,Ye,Ct,fn+Wt,Je,lt,We,Be):I.copyTexSubImage2D(He,ze,Ye,Ct,Je,lt,We,Be);M.bindFramebuffer(I.READ_FRAMEBUFFER,null),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Nt?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(He,ze,Ye,Ct,fn,We,Be,qe,zt,Ln,$t.data):$.isCompressedArrayTexture?I.compressedTexSubImage3D(He,ze,Ye,Ct,fn,We,Be,qe,zt,$t.data):I.texSubImage3D(He,ze,Ye,Ct,fn,We,Be,qe,zt,Ln,$t):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ze,Ye,Ct,We,Be,zt,Ln,$t.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ze,Ye,Ct,$t.width,$t.height,zt,$t.data):I.texSubImage2D(I.TEXTURE_2D,ze,Ye,Ct,We,Be,zt,Ln,$t);M.pixelStorei(I.UNPACK_ROW_LENGTH,Xn),M.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt),M.pixelStorei(I.UNPACK_SKIP_PIXELS,Ti),M.pixelStorei(I.UNPACK_SKIP_ROWS,Ki),M.pixelStorei(I.UNPACK_SKIP_IMAGES,Hs),ze===0&&$.generateMipmaps&&I.generateMipmap(He),M.unbindTexture()},this.initRenderTarget=function(R){Z.get(R).__webglFramebuffer===void 0&&te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?te.setTextureCube(R,0):R.isData3DTexture?te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?te.setTexture2DArray(R,0):te.setTexture2D(R,0),M.unbindTexture()},this.resetState=function(){X=0,G=0,Q=null,M.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}});function fr(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new wt,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=ug(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][u]);let g=ug(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function ug(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Vt(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<t;g++){let x=h.getComponent(u,g);a.setComponent(u+d,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Dl=ct(()=>{yi()});function Dd(n,e=0,t=0,i=0){let s=new ut;return s.position.set(e,t,i),n.add(s),s}function la(n,e,t,i,s,r,o=0,a=0,l=0){let c=t.index?t.toNonIndexed():t;c!==t&&t.dispose(),c.deleteAttribute("uv"),c.rotateX(o).rotateY(a).rotateZ(l).translate(i,s,r);let h=new Fe(e),d=new Float32Array(3*c.attributes.position.count);for(let u=0;u<d.length;u+=3)h.toArray(d,u);c.setAttribute("color",new Vt(d,3)),n.pieces.push(c)}function Jt(n,e,t,i,s,r,o,a,l=0,c=0,h=0){la(n,e,new zn(r,o,a),t,i,s,l,c,h)}function dt(n,e,t,i,s,r,o,a,l=0,c=0,h=0){la(n,e,new mi(1,0).scale(r,o,a),t,i,s,l,c,h)}function Ot(n,e,t,i,s,r,o,a,l=1,c=8,h=0){let d=new Rn(r,o,a,c).scale(1,1,l);la(n,e,d,t,i,s,0,0,h)}function pt(n,e,t,i,s,r,o=6){let a=new z(...t),l=new z(...i).sub(a),c=new Rn(r,s,l.length(),o),h=new Cn().setFromUnitVectors(gg,l.clone().normalize());c.applyQuaternion(h),a.addScaledVector(l,.5),la(n,e,c,a.x,a.y,a.z)}function Gt(n,e,t,i,s,r=0,o=0,a=0){let l=new zi;l.moveTo(...t[0]);for(let h of t.slice(1))l.lineTo(...h);l.closePath();let c=new Wr(l,{depth:s,bevelEnabled:!1});la(n,e,c,r,o,i,0,0,a)}function Nd(n,e,t,i,s,r,o,a=0,l=0){la(n,e,new Ri(r,o,5,18),t,i,s,a,l)}function Is(n,e,t,i,s,r){let o=[[0,r],[r*.68,0],[0,-r],[-r*.68,0]];Gt(n,e.trim,o,s,.02,t,i),dt(n,e.light,t,i,s+.027,r*.36,r*.58,r*.24)}function aS(n,e,t){let i=e.width;if(Ot(n,e.cloth,0,.335,0,i,i*.63,.59,.72,10),Ot(n,e.dark,0,.11,0,i*.73,i*.73,.12,.78,10),Ot(n,e.trim,0,.153,0,i*.74,i*.74,.022,.79,10),Is(n,e,0,.113,i*.58,.052),t==="breaker"){dt(n,e.armor,0,.444,.125,.43,.235,.232);let s=[[-.32,.07],[0,-.032],[.32,.07],[.25,-.01],[0,-.1],[-.25,-.01]];for(let r=0;r<3;r++)Gt(n,r===0?e.trim:e.dark,s,.287,.027,0,.495-r*.09);Is(n,e,0,.518,.321,.075),Ot(n,e.dark,0,.654,0,.224,.264,.108,.9,10),Jt(n,e.accent,.05,.009,.27,.222,.285,.04,-.12,0,-.14);return}if(t==="ranger"){Gt(n,e.armor,[[-.262,.59],[.214,.582],[.188,.235],[0,.172],[-.185,.258]],.155,.036),pt(n,6505519,[-.24,.605,.188],[.162,.183,.202],.036,.028),Is(n,e,-.11,.477,.215,.045),pt(n,6898734,[-.255,.94,-.257],[.186,.116,-.231],.094,.077,8),pt(n,e.trim,[-.255,.94,-.257],[-.221,.876,-.255],.099,.099,8);for(let s of[-.057,0,.052])pt(n,e.trim,[-.223+s,.884,-.253],[-.389+s,1.194,-.269],.013,.013),dt(n,e.light,-.365+s,1.164,-.267,.033,.075,.018,0,0,.49);return}if(t==="shade"){Gt(n,e.armor,[[-.325,.606],[.29,.625],[.259,.482],[.08,.432],[-.275,.512]],.145,.055);for(let s of[-1,1])pt(n,e.dark,[s*.263,.55,.195],[-s*.168,.187,.162],.037,.028),pt(n,e.accent,[s*.25,.523,.22],[-s*.162,.193,.182],.009,.009);return}if(t==="warden"){let s=[[-.358,.572],[-.23,.651],[.23,.651],[.358,.572],[.27,.314],[0,.206],[-.27,.314]];Gt(n,e.skin,s,.17,.12),Gt(n,e.armor,s.map(([r,o])=>[r*.91,o*.86+.054]),.29,.034),Is(n,e,0,.494,.329,.123);for(let r of[-1,1])pt(n,e.trim,[r*.311,.52,.32],[0,.283,.322],.015,.015);Ot(n,e.skin,0,.646,0,.18,.235,.095,.85,10);return}for(let s of[-1,1]){let r=[s*i*.83,.59],o=[s*(t==="duelist"?-.11:.06),.245];Gt(n,e.armor,[r,[s*i,.515],[s*i*.67,.245],o],.168,.022),pt(n,e.trim,[...r,.195],[...o,.195],.013,.017)}if(t==="duelist")Ot(n,e.accent,0,.657,.005,.177,.243,.13,.91,9,-.13),Gt(n,1485994,[[-.22,.062],[.206,.1],[.13,-.045],[.027,-.102],[-.115,-.042]],.166,.06,0,.617),Jt(n,e.light,.035,.652,.232,.214,.023,.008,0,0,.12);else{Ot(n,e.dark,0,.625,0,.153,.223,.106,.92,10),Is(n,e,0,.512,.199,.085);for(let s of[-.2,.2])pt(n,e.trim,[s,.555,.187],[s*.72,.417,.218],.011,.009),dt(n,e.accent,s*.72,.401,.225,.021,.041,.012)}}function lS(n,e,t){if(t==="warden"){dt(n,e.skin,0,.206,.006,.252,.279,.244),dt(n,e.armor,0,.311,.029,.259,.189,.242),Gt(n,e.shade,[[-.217,.24],[.217,.24],[.207,.049],[0,-.014],[-.207,.049]],.175,.08),Jt(n,e.dark,0,.194,.261,.343,.05,.039),Jt(n,e.light,0,.199,.285,.229,.019,.013);for(let i of[-1,1])pt(n,e.trim,[i*.19,.238,.24],[i*.098,.064,.267],.019,.018),Jt(n,e.dark,i*.056,.09,.264,.022,.057,.021);Gt(n,e.trim,[[-.036,.25],[0,.306],[.036,.25],[0,.157]],.272,.033),pt(n,e.trim,[0,.408,.107],[0,.526,-.109],.072,.042),dt(n,e.accent,0,.509,-.1,.083,.09,.233,-.29);return}if(t==="shade"){Ot(n,e.dark,0,-.023,0,.111,.133,.14),dt(n,e.armor,0,.197,-.02,.246,.267,.235),dt(n,e.cloth,0,.321,-.052,.249,.217,.24,-.19),Gt(n,e.dark,[[-.194,.257],[0,.289],[.194,.257],[.156,.058],[0,.012],[-.156,.058]],.177,.051);for(let i of[-1,1])Jt(n,e.light,i*.083,.204,.234,.079,.027,.012,0,0,i*.13),pt(n,e.armor,[i*.02,.284,.229],[i*.193,.227,.218],.025,.035);Gt(n,e.accent,[[-.176,.135],[0,.166],[.176,.135],[.126,.072],[0,.035],[-.126,.072]],.222,.036);return}Ot(n,e.shade,0,-.036,0,.093,.1,.16),dt(n,e.skin,0,.167,.044,.214,.235,.197);for(let i of[-1,1])dt(n,e.shade,i*.183,.132,.028,.063,.087,.054),Jt(n,e.dark,i*.084,.195,.212,.075,.022,.012,0,0,i*.15),Jt(n,e.trim,i*.085,.196,.222,.021,.015,.007);if(dt(n,e.skin,0,.159,.221,.036,.052,.048),dt(n,e.hair,0,.263,-.016,.221,.198,.215),t==="ranger")pt(n,e.hair,[-.135,.344,.098],[.17,.183,.136],.09,.007),pt(n,15039033,[-.121,.362,.145],[.143,.215,.178],.038,.005),pt(n,e.hair,[-.137,.306,.108],[-.179,.081,.088],.061,.01),dt(n,e.trim,-.187,.104,.125,.026,.041,.02),Jt(n,10111826,0,.079,.207,.055,.012,.016);else if(t==="duelist")pt(n,e.hair,[.094,.337,.12],[-.206,.126,.145],.112,.006),pt(n,10667476,[.065,.376,.142],[-.181,.164,.166],.039,.004),pt(n,e.hair,[.109,.341,.132],[.21,.217,.106],.084,.01),dt(n,e.trim,-.198,.081,.097,.024,.04,.025),Gt(n,e.dark,[[-.177,.024],[.177,.017],[.142,-.052],[0,-.096],[-.12,-.068]],.135,.064,0,.09);else if(t==="breaker"){dt(n,e.dark,0,.189,-.02,.265,.291,.235),dt(n,e.armor,0,.295,.006,.264,.181,.251),Gt(n,e.dark,[[-.232,.07],[.232,.07],[.194,-.047],[0,-.131],[-.194,-.047]],.17,.091,0,.123),Gt(n,e.trim,[[-.211,.04],[0,0],[.211,.04],[.178,.002],[0,-.042],[-.178,.002]],.248,.023,0,.193),Jt(n,e.accent,0,.312,.087,.098,.202,.241,-.2);for(let i of[-1,1])Jt(n,e.light,i*.106,.182,.278,.105,.018,.012,0,0,i*.23),dt(n,e.armor,i*.209,.139,.07,.095,.181,.125,0,0,i*.2)}else{dt(n,e.hair,0,.062,.153,.135,.083,.093),pt(n,e.hair,[-.022,.075,.18],[-.08,-.183,.155],.095,.008,5);for(let i of[-1,1])pt(n,e.hair,[0,.131,.222],[i*.125,.066,.18],.022,.009);Ot(n,e.dark,0,.365,-.008,.448,.475,.045,.87,16,-.1),Ot(n,e.trim,0,.381,-.008,.455,.461,.021,.87,16,-.1),Ot(n,e.armor,0,.411,-.008,.262,.446,.056,.87,16,-.1),pt(n,e.cloth,[.007,.435,-.01],[.086,.678,-.062],.257,.127,9),pt(n,e.armor,[.083,.675,-.06],[.223,.855,-.122],.125,.006,8),Ot(n,e.trim,.014,.46,-.02,.221,.245,.034,.96,10,-.21),Is(n,e,-.057,.469,.229,.068)}}function cS(n,e,t,i,s,r){let o=i.arm;if(Ot(n,i.cloth,0,-.169,0,o*.135,o*.109,.353),s==="breaker"){dt(n,i.armor,r*.033,-.058,.012,.257,.19,.217,0,0,r*.36),dt(n,i.trim,r*.092,.053,-.011,.165,.096,.166,0,0,r*.48);for(let a=0;a<2;a++)Jt(n,i.dark,r*.045,-.136-a*.066,.157,.238-a*.039,.045,.084,0,r*.21,r*.13)}else s==="warden"?(dt(n,i.skin,r*.063,-.056,.01,.233,.18,.198,0,0,r*.18),dt(n,i.armor,r*.11,-.028,.03,.185,.16,.187,0,0,r*.36),Jt(n,i.trim,r*.093,-.105,.171,.231,.042,.026,0,0,r*.32),Jt(e,i.skin,0,-.15,.051,.232,.235,.145)):(dt(n,i.armor,r*.024,-.061,.022,o*.181,.124,.145,0,0,r*.27),Jt(n,i.trim,r*.032,-.087,.129,o*.22,.032,.043,0,0,r*.28));Ot(e,i.dark,0,-.16,0,o*.113,o*.082,.317),Jt(e,i.armor,0,-.146,.091,o*.17,.226,.071),Ot(e,i.trim,0,-.25,0,o*.093,o*.092,.035),dt(t,s==="arcanist"?i.skin:i.dark,0,-.02,0,o*.09,.081,.087),s!=="arcanist"&&Jt(t,i.armor,0,-.002,.056,o*.13,.071,.029)}function hS(n,e,t,i,s){Ot(n,i.cloth,0,-.206,0,i.boot*1.38,i.boot*1.03,.437,.93),dt(e,i.armor,0,-.02,.05,i.boot*1.15,.121,.118),Ot(e,i.dark,0,-.214,0,i.boot,i.boot*.84,.415,.96),s==="breaker"||s==="warden"?(Gt(e,s==="warden"?i.skin:i.armor,[[-.125,.02],[.125,.02],[.091,-.289],[0,-.334],[-.091,-.289]],.075,.068,0,-.045),Jt(e,i.trim,0,-.181,.151,.033,.234,.023)):(Jt(e,i.armor,0,-.184,.083,.1,.249,.049),Ot(e,i.trim,0,-.097,0,i.boot*1.05,i.boot*1.05,.023)),dt(t,i.dark,0,-.027,.084,i.boot*1.14,.096,.207),Jt(t,i.dark,0,-.078,.057,i.boot*1.98,.055,.306),dt(t,i.armor,0,-.036,.188,i.boot*1.02,.06,.103)}function uS(n,e){let t=[[-.347,.62],[-.253,.728],[.253,.728],[.347,.62],[.32,-.504],[0,-.744],[-.32,-.504]];Gt(n,e.trim,t,.039,.09),Gt(n,e.armor,t.map(([i,s])=>[i*.87,s*.91]),.127,.034),Gt(n,e.cloth,[[-.271,.49],[-.269,-.46],[0,-.655],[.268,-.46],[.268,.49],[0,.592]],.156,.021),Is(n,e,0,.196,.176,.187),Jt(n,e.trim,0,-.244,.184,.061,.462,.018);for(let i of[-1,1]){pt(n,e.skin,[0,-.106,.192],[i*.235,.056,.192],.019,.021);for(let s of[-.454,.47])dt(n,e.skin,i*.268,s,.165,.042,.048,.034)}Jt(n,e.shade,0,0,-.011,.27,.142,.106)}function mg(n,e,t){if(pg[t]){pg[t](n,e);return}if(t==="arcanist"){pt(n,e.dark,[0,-.88,0],[0,.975,0],.043,.052),pt(n,e.armor,[0,-.82,.016],[0,.9,.016],.025,.03);for(let l of[-.86,-.42,.15,.9])Ot(n,e.trim,0,l,0,.062,.054,.066);Nd(n,e.trim,0,1.145,0,.198,.022),Nd(n,e.trim,0,1.145,0,.151,.015,0,Math.PI/2);for(let l of[-1,1])pt(n,e.trim,[l*.028,.888,0],[l*.158,1.173,0],.031,.015);return}let i=t==="breaker",s=i?.316:.178,r=i?.208:.16;Ot(n,e.dark,0,i?-.145:-.029,0,i?.064:.043,i?.058:.045,i?.61:.34);for(let l=0;l<(i?8:4);l++)Ot(n,l%2?e.cloth:e.accent,0,.093-l*.068,0,i?.067:.049,i?.067:.049,.028);dt(n,e.trim,0,i?-.456:-.208,0,.063,.069,.059);for(let l of[-1,1])pt(n,e.trim,[0,r,0],[l*s,r+(i?.113:-.053),0],i?.066:.041,.025);let o=i?[[-.153,r],[.153,r],[.239,.39],[.215,1.56],[0,1.83],[-.215,1.56],[-.239,.39]]:[[-.051,r],[.054,r],[.046,.75],[.003,1.205],[-.134,1.45],[-.099,1.154],[-.066,.75]],a=i?[[-.111,r],[.111,r],[.165,.4],[.148,1.526],[0,1.76],[-.148,1.526],[-.165,.4]]:[[-.039,r],[.053,r],[.044,.75],[.001,1.197],[-.131,1.441],[-.056,1.172],[-.032,.75]];Gt(n,i?16765332:14483455,o,i?-.059:-.025,i?.118:.05);for(let l of[-1,1]){let c=i?.06:.026;if(Gt(n,i?5650241:3434371,a,l*c+(l<0?-.006:0),.006),i){let h=[[-.023,.45],[.019,.45],[.011,1.536],[0,1.622],[-.012,1.536]];Gt(n,e.accent,h,l*(c+.007),.008);for(let d of[.54,.67,.8])Is(n,e,0,d,l*(c+.016),.042)}}}function Ze(n,e,t,{dip:i=0,lean:s=0,turn:r=0,tilt:o=0,step:a=0,offhand:l=null}={}){return{grip:n,free:e,blade:t,dip:i,lean:s,turn:r,tilt:o,step:a,offhand:l}}function dr(n,e,t,i){for(let s of["dip","lean","turn","tilt","step"])n[s]=dg(e[s],t[s],i);for(let s of["grip","free","blade","offhand"])if(n[s])for(let r=0;r<3;r++)n[s][r]=dg(e[s][r],t[s][r],i)}function fS(n,e,t){let i=xg[e],s=t.action,r=s&&Ul[e][s.key];if(!r){let g=e==="breaker"?Ul.breaker.spell[0]:Ul[e].slash[0],x=Qr((t.guard??0)/.1);return dr(n,i,g,x*(e==="breaker"?.35:1)),x}let[o,a,l]=r,c=Math.max(0,s.wind),h=Math.max(0,c-2),d=Math.max(1,s.recovery),u=Math.min(5,Math.max(1,d*.45)),f=s.age;if((e==="duelist"||e==="warden")&&s.key==="slash"){let g=f<c?_i(f/2):1-_i((f-c)/d);return dr(n,i,o,g),g}return f<h?dr(n,i,o,_i(f/Math.max(1,h*.78))):f<c?dr(n,o,a,_i((f-h)/(c-h))):f<c+u?dr(n,a,l,_i((f-c)/u)):dr(n,l,i,_i((f-c-u)/Math.max(1,d-u))),f<c+u?1:1-_i((f-c-u)/Math.max(1,d-u))}function Ud(n,e,t,i,s){n.position.copy(e),s.subVectors(t,e),n.scale.y=s.length()/i,n.quaternion.setFromUnitVectors(oS,s.normalize())}function _u(n,e,t){Object.hasOwn(fg,e)||(e="duelist");let i=fg[e],s=(Number(t)||0)*2.07,r=Dd(n),o=Dd(r),a=[],l=new Vn({vertexColors:!0,roughness:.67,metalness:.06}),c=e==="arcanist"?new Vn({vertexColors:!0,emissive:13735679,emissiveIntensity:.42,roughness:.28}):null;function h(ee,C,N,L,ie=l){let ce=Dd(ee,C,N,L);return ce.pieces=[],a.push({part:ce,material:ie}),ce}let d=h(o,0,1.012,0),u=h(d,0,.02,0),f=h(u,0,.727,.035);Ot(d,i.dark,0,0,0,i.hips*1.28,i.hips*1.28,.202,.82),aS(u,i,e),lS(f,i,e);let g=[-1,1].map(ee=>{let C=h(u),N=h(u),L=h(u);return cS(C,N,L,i,e,ee),{side:ee,upper:C,lower:N,hand:L}}),x=[-1,1].map(ee=>{let C=h(d,ee*i.hips,-.038,0),N=h(C,0,-.44,0),L=h(N,0,-.43,0);return hS(C,N,L,i,e),{side:ee,upper:C,lower:N,boot:L}}),p=[],m;if(e==="ranger"&&(m=h(f,.08,.303,-.179),dt(m,i.trim,0,0,0,.09,.074,.076),pt(m,i.hair,[.01,0,0],[.067,-.1,-.146],.082,.093,8),pt(m,i.hair,[.067,-.1,-.146],[.19,-.252,-.213],.095,.079,8),pt(m,i.hair,[.19,-.252,-.213],[.245,-.475,-.223],.078,.009,8),pt(m,15038008,[.077,-.095,-.077],[.207,-.296,-.154],.03,.008)),e==="duelist"){let ee=h(u,-.146,.656,-.163),C=h(ee,.025,-.434,.016);Gt(ee,i.accent,[[-.105,.03],[.117,.019],[.138,-.23],[.106,-.465],[-.09,-.448]],-.015,.035),Gt(C,i.accent,[[-.118,.03],[.096,.025],[.132,-.26],[.064,-.46],[-.014,-.325],[-.071,-.41]],-.016,.03),pt(ee,i.light,[.077,0,.027],[.108,-.442,.025],.012,.01),pt(C,i.light,[.065,0,.027],[.099,-.272,.024],.011,.008),p.push(ee,C)}else{let ee=e==="arcanist";for(let C of[-1,1]){let N=h(d,C*i.hips*1.02,.068,ee?-.144:.114),L=ee?.755:e==="shade"?.48:e==="ranger"?.349:.412;Gt(N,i.armor,[[-.13,0],[.137,0],[.162,-L*.72],[.089,-L],[-.162,-L*.91]],-.039,.078);for(let ie of[-.046,.046])pt(N,i.trim,[.12,-.022,ie],[.139,-L*.71,ie],.015,.012),pt(N,i.trim,[.139,-L*.71,ie],[.087,-L+.019,ie],.012,.009);if(ee)Is(N,i,0,-.61,-.06,.072);else for(let ie=1;ie<4;ie++)Jt(N,i.dark,0,-ie*.09,.046,.226,.028,.049);p.push(N)}}let v=h(u);v.rotation.order="YXZ",mg(v,i,e);let T;(e==="shade"||e==="warden")&&(T=h(u),T.rotation.order="YXZ",e==="shade"?mg(T,i,e):uS(T,i));let _,S,b,w,y,A=new z(0,0,1);if(e==="ranger"){b=new z,w=new z,y=new z,_=[-1,1].map(ee=>{let C=h(v,eo[0],ee*eo[1],eo[2]);return pt(C,i.light,[0,0,0],[0,-1,0],.008,.008,4),C}),S=h(v),pt(S,i.trim,[0,0,0],[0,0,.915],.015,.012,5),dt(S,i.light,0,0,.915,.048,.034,.133);for(let ee of[-1,1])Jt(S,i.accent,0,ee*.026,.078,.012,.035,.118)}let P,U=e==="shade"?new Tt({vertexColors:!0,transparent:!0,depthWrite:!1}):null;if(U){P=h(r,0,0,0,U);for(let[ee,C,N,L]of[[0,.8,3.6,.15],[-.3,.51,2.8,.12],[.31,1.19,2,.075]])dt(P,i.accent,ee,C,-N*.5,L,L*.42,N*.53);P.visible=!1}let O,q;if(e==="arcanist"){O=h(v,0,1.145,0,c),dt(O,i.accent,0,0,0,.105,.177,.105),dt(O,i.light,0,.042,0,.068,.116,.073,.12,.52),q=h(v,0,1.145,0,c),Nd(q,16243450,0,0,0,.268,.013);for(let[ee,C]of[[.269,0],[0,.269],[-.269,0],[0,-.269]])dt(q,i.light,ee,C,0,.043,.045,.019);q.visible=!1}for(let{part:ee,material:C}of a){let N=new mt(fr(ee.pieces),C);N.castShadow=C===l,N.receiveShadow=C===l,ee.add(N);for(let L of ee.pieces)L.dispose();delete ee.pieces}let k=Ze([0,0,0],e==="breaker"?null:[0,0,0],[0,0,0],{offhand:T?[0,0,0]:null}),H=new z,X=new z,G=new z,Q=new z,J=new z,D,V,W,oe=-1/0;function Te(ee,C,N=!0){let L=ee.hp<=0;L?D??=C:D=void 0;let ie=L?_i((C-D)/.44):0,ce=Qr(Math.hypot(ee.vx??0,ee.vz??0)/4.5),ye=Qr((ee.dash??0)/.16),Se=Qr((ee.hit??0)/.18),ae=Qr((ee.stun??0)/.25),se=ee.height??0,he=Qr(se/.9),de=C*14.6+s,_e=fS(k,e,ee);if(e==="duelist"){let E=ee.stats?.parry??0;(C<oe||E<V||ee.action||ye)&&(W=void 0),C>=oe&&E>V&&(W=C),V=E,oe=C;let M=C-(W??-1/0);if(!L&&!ee.action&&!ye&&M<.22){let[,B,Z]=Ul.duelist.slash;_e=1-_i((M-.06)/.16),M<.06?dr(k,B,Z,_i(M/.06)):dr(k,Z,xg.duelist,1-_e)}}let me=ce*(1-_e*.73);r.position.set(ee.x,se,ee.z),r.rotation.y=ee.action?.angle??ee.angle,o.position.set(0,ie*.108,0),o.rotation.set(1.37*ie-Se*.14,0,-.34*ie),d.position.y=1.012+Math.sin(C*4.3+s)*.018+Math.abs(Math.sin(de))*me*.05-k.dip-ye*.125-ae*.06,u.rotation.set(k.lean+me*.19+ye*.4-Se*.21,k.turn-Math.sin(de)*me*.14,k.tilt+Se*.2+Math.cos(de)*me*.08),f.rotation.set(-me*.13-ye*.23-k.lean*.44,-k.turn*.65,-u.rotation.z*.48);for(let{side:E,upper:M,lower:B,boot:Z}of x){let te=Math.sin(de)*E;M.rotation.set(-E*.16+te*.75*me-E*(k.step*.59+ye*.53)-he*(E>0?.82:.29)-k.dip*1.4,E*.1,E*(.07+Math.abs(k.step)*.11)),B.rotation.x=.145+Math.max(0,-te)*.72*me+ye*.34+he*(E>0?.53:.92)+k.dip*2.15,Z.rotation.x=-M.rotation.x*.78-B.rotation.x*.75}for(let[E,M]of p.entries()){let B=Math.sin(C*(7+me*4)+s-E*1.56);if(e==="duelist")M.rotation.set((E?-.13:1.06+me*.35+ye*.41)+B*(.14+me*.15),-k.turn*(E?.79:.57)+B*.14,(E?-.14:.33)+B*.15);else{let Z=E?1:-1;M.rotation.set((e==="arcanist"?.29:-.11)+me*.32+ye*.48+B*.08,-k.turn*.22,Z*(.17+he*.3)+B*.07)}}m&&(m.rotation.x=me*.55+ye*.61+he*.32+Math.sin(C*9)*.09,m.rotation.z=k.turn*.39+Math.cos(de)*(.06+me*.22));let[F,K,le]=k.blade,[I,re,we]=k.grip;v.position.set(I,re+Math.sin(de)*me*.047,we-ye*(1-_e)*.34),v.rotation.set(Math.PI/2-K-ye*(1-_e)*.48,F,le),X.copy(gg).applyQuaternion(v.quaternion);for(let{side:E,upper:M,lower:B,hand:Z}of g){J.set(E*i.width,.578,.007),E>0?Q.copy(v.position):k.free?(Q.fromArray(k.free),Q.z+=Math.sin(de)*me*.12-ye*(1-_e)*.36):Q.copy(v.position).addScaledVector(X,-.274),X.subVectors(Q,J);let te=X.length();X.normalize();let ve=e==="breaker"?.397:.355,be=e==="breaker"?.359:.323,pe=Math.max(1,te/(ve+be-.015)),xe=ve*pe,Re=be*pe,Xe=Math.min(xe,(te*te+xe*xe-Re*Re)/(2*Math.max(te,Math.abs(xe-Re)+.001)));if(H.set(E*.84,-.63,-.28),H.addScaledVector(X,-H.dot(X)).normalize(),G.copy(J).addScaledVector(X,Xe).addScaledVector(H,Math.sqrt(Math.max(0,xe*xe-Xe*Xe))),Ud(M,J,G,.353,H),Ud(B,G,Q,.317,H),Z.position.copy(Q),Z.quaternion.copy(E>0||!k.free?v.quaternion:B.quaternion),E<0&&T){let[Le,Ie,Ke]=k.offhand;T.position.copy(Q),T.rotation.set(Math.PI/2-Ie,Le,Ke),Z.quaternion.copy(T.quaternion)}}if(_){let E=ee.action,M=!L&&E&&Ul.ranger[E.key]&&E.age<E.wind,B=E?_i((E.age-E.wind)/3):1;b.set(0,.027,eo[2]-(1-B)*.09),M&&(Q.copy(g[0].hand.position).sub(v.position),S.quaternion.copy(v.quaternion).invert(),Q.applyQuaternion(S.quaternion),b.lerp(Q,_i(E.age/Math.max(1,E.wind*.53))));for(let Z of _)Ud(Z,Z.position,b,1,X);S.visible=!!M,M&&(S.position.copy(b),w.subVectors(y.set(0,.045,.109),b).normalize(),S.quaternion.setFromUnitVectors(A,w),S.scale.z=Math.max(1,b.length()/.75))}if(P){let E=ee.action,M=E?.age-E?.wind;P.visible=N&&!L&&E?.key==="slash"&&M>=0&&M<8,P.visible&&(U.opacity=.6*(1-_i(M/8)),P.scale.set(1+M*.09,1,1))}if(O){let E=ee.action?_e:0;O.rotation.y=C*(.8+E*2.3),O.scale.setScalar(1+E*.16+.055*Math.sin(C*6)),c.emissiveIntensity=.33+E*.53,q.visible=!L&&E>.06&&ee.action?.key!=="fire",q.visible&&(q.rotation.set(C*.39,C*1.8,C*.87),q.scale.setScalar(.73+E*.47))}}function Y(){r.removeFromParent();for(let{part:ee}of a)for(let C of ee.children)C.isMesh&&C.geometry.dispose();l.dispose(),c?.dispose(),U?.dispose()}return{update:Te,dispose:Y}}var fg,Qr,_i,dg,gg,oS,eo,pg,xg,Ul,kd=ct(()=>{yi();Dl();fg={duelist:{width:.32,hips:.17,arm:.86,boot:.105,dark:795696,cloth:2312283,armor:3765123,trim:11137756,accent:1166777,light:10878959,skin:14263425,shade:9920086,hair:4466463},breaker:{width:.45,hips:.23,arm:1.28,boot:.145,dark:2432040,cloth:5056824,armor:10045750,trim:16757627,accent:14371367,light:16767138,skin:11827031,shade:6897997,hair:3876661},arcanist:{width:.33,hips:.18,arm:.93,boot:.1,dark:2168120,cloth:4665444,armor:6635664,trim:15385211,accent:11631850,light:16374783,skin:10842713,shade:6439764,hair:14861779},ranger:{width:.28,hips:.174,arm:.82,boot:.096,dark:2108712,cloth:3041085,armor:6657604,trim:15780215,accent:11066465,light:15269800,skin:14854279,shade:12153942,hair:11948073},shade:{width:.265,hips:.152,arm:.83,boot:.092,dark:2168352,cloth:4268076,armor:7417921,trim:13800589,accent:13120854,light:16750753,skin:13276803,shade:8080982,hair:2102561},warden:{width:.405,hips:.218,arm:1.18,boot:.13,dark:1516354,cloth:2506361,armor:4024244,trim:15517308,accent:5410282,light:14543615,skin:11847387,shade:4609652,hair:2437967}},Qr=n=>Math.max(0,Math.min(1,n)),_i=n=>{let e=Qr(n);return e*e*(3-2*e)},dg=Ps.lerp,gg=new z(0,1,0),oS=new z(0,-1,0);eo=[0,.898,-.128],pg={ranger(n,e){let t=[[0,.07,.065],[0,.26,.108],[0,.52,.015],[0,.742,-.203],[0,.82,-.198],eo];Ot(n,e.dark,0,0,.037,.059,.059,.244);for(let i of[-1,1]){for(let s=1;s<t.length;s++){let r=t[s-1],o=t[s];pt(n,s%2?e.trim:e.armor,[r[0],r[1]*i,r[2]],[o[0],o[1]*i,o[2]],.066-s*.008,.058-s*.008)}dt(n,e.light,0,i*eo[1],eo[2],.038,.037,.042)}},shade(n,e){Ot(n,e.dark,0,-.013,0,.041,.041,.237),dt(n,e.accent,0,-.15,0,.05,.055,.046),pt(n,e.trim,[-.117,.095,0],[.108,.16,0],.026,.022),Gt(n,16766417,[[-.079,.12],[.088,.127],[.141,.387],[.019,.738],[-.029,.452],[-.088,.351]],-.031,.063),Gt(n,e.armor,[[-.044,.157],[.06,.157],[.106,.395],[.019,.663],[.004,.399]],.032,.013)},warden(n,e){pt(n,e.shade,[0,-.219,0],[0,.624,0],.062,.046),dt(n,e.trim,0,-.213,0,.073,.081,.073),Ot(n,e.dark,0,-.049,0,.07,.07,.248),Ot(n,e.trim,0,.451,0,.105,.075,.083),Ot(n,e.skin,0,.584,0,.135,.139,.27,1,8);for(let t=0;t<4;t++){let i=t*Math.PI/2;Jt(n,e.armor,Math.sin(i)*.113,.589,Math.cos(i)*.113,.145,.225,.115,0,i)}dt(n,e.trim,0,.735,0,.109,.078,.109)}};xg={duelist:Ze([.46,.19,.31],[-.45,.3,.08],[1.17,.69,-.13]),breaker:Ze([.395,.43,.27],null,[1.32,1.07,.12],{dip:.032,turn:.11}),arcanist:Ze([.46,.26,.2],[-.36,.27,.18],[.58,1.4,0]),ranger:Ze([.43,.25,.29],[-.39,.27,.17],[.45,1.39,-.32],{turn:.15}),shade:Ze([.42,.25,.29],[-.43,.3,.27],[1.54,-.98,.1],{dip:.09,lean:.19,turn:-.12,offhand:[-1.57,-.94,-.14]}),warden:Ze([.5,.26,.17],[-.43,.29,.36],[.52,1.13,-.18],{dip:.035,turn:-.12,offhand:[-.24,1.41,-.08]})},Ul={duelist:{fire:[Ze([.55,.44,-.14],[-.44,.46,.35],[1.92,.38,.16],{turn:.39,tilt:-.09}),Ze([.21,.51,.63],[-.53,.4,-.17],[.01,.16,.12],{lean:.21,turn:-.14,step:.35}),Ze([-.16,.34,.45],[-.51,.25,-.18],[-1.74,.02,.14],{lean:.19,turn:-.51,step:.4})],slash:[Ze([.21,.59,.41],[-.19,.62,.47],[-1.24,.57,.22],{dip:.13,lean:.17,turn:-.25}),Ze([.25,.64,.59],[-.49,.44,.07],[-.02,.32,.34],{lean:.15,step:.3}),Ze([.57,.7,.23],[-.44,.34,-.13],[1.52,.62,.2],{turn:.31,tilt:-.12,step:.26})],spell:[Ze([.43,.36,-.2],[-.25,.53,.47],[.08,.15,-.27],{dip:.13,turn:.4,step:-.16}),Ze([.29,.46,.73],[-.46,.51,-.25],[0,-.045,-.15],{dip:.12,lean:.39,turn:-.14,step:.7}),Ze([.25,.41,.62],[-.45,.4,-.2],[0,-.11,-.1],{dip:.13,lean:.29,turn:-.12,step:.66})]},breaker:{fire:[Ze([.57,.33,-.16],null,[1.97,.17,.3],{dip:.16,turn:.56,tilt:-.08}),Ze([.23,.32,.6],null,[.025,.075,.26],{dip:.095,lean:.24,turn:-.15,step:.42}),Ze([-.22,.36,.44],null,[-1.75,.09,.22],{dip:.12,lean:.24,turn:-.5,step:.39})],slash:[Ze([.27,.91,.12],null,[.1,Math.PI-.85,.03],{dip:.04,lean:-.21,turn:.18,step:-.15}),Ze([.17,.56,.61],null,[-.12,-.24,.1],{dip:.22,lean:.37,turn:-.08,step:.51}),Ze([.13,.27,.61],null,[-.24,-.17,.12],{dip:.22,lean:.32,turn:-.12,step:.53})],spell:[Ze([.22,1.03,-.04],null,[0,Math.PI-.23,-.02],{lean:-.26,turn:.02,step:-.13}),Ze([.19,.44,.61],null,[0,-.15,.11],{dip:.18,lean:.45,turn:.02,step:.58}),Ze([.2,.21,.57],null,[0,-.155,.11],{dip:.23,lean:.29,turn:.02,step:.58})]},arcanist:{fire:[Ze([.42,.29,.03],[-.19,.56,.37],[.2,1.27,0],{dip:.03,turn:.16}),Ze([.3,.37,.58],[-.21,.57,.62],[0,.59,.16],{lean:.17,turn:-.09,step:.23}),Ze([.35,.26,.45],[-.27,.56,.43],[.14,.79,.11],{lean:.085,turn:-.14,step:.13})],slash:[Ze([.32,.42,.38],[-.22,.52,.48],[-1.6,1.08,.35],{dip:.11,lean:.13}),Ze([.34,.53,.45],[-.38,.62,.52],[-1.59,.52,.39],{dip:.16,lean:.23,step:.18}),Ze([.39,.38,.39],[-.33,.48,.41],[-1.34,.92,.32],{dip:.12,lean:.17,step:.14})],spell:[Ze([.37,.91,.15],[-.38,.87,.27],[0,1.43,.04],{lean:-.13,tilt:-.07}),Ze([.39,.43,.53],[-.49,.57,.61],[-.09,.45,.13],{dip:.16,lean:.27,turn:-.07,step:.34}),Ze([.44,.25,.47],[-.55,.43,.37],[.11,.69,.08],{dip:.19,lean:.22,tilt:.08,step:.24})]},ranger:{fire:[Ze([.21,.48,.65],[.08,.54,.08],[-.09,1.49,-.15],{turn:-.09,step:.15}),Ze([.21,.5,.69],[.07,.535,.03],[-.08,1.53,-.13],{turn:-.07,step:.16}),Ze([.22,.47,.66],[-.04,.53,-.16],[-.11,1.57,-.21],{turn:-.12,step:.12})],slash:[Ze([.25,.42,.57],[.09,.49,.09],[-.12,1.43,-.58],{dip:.18,lean:-.29,step:-.48}),Ze([.22,.43,.66],[.05,.51,.04],[-.11,1.48,-.81],{lean:-.32,turn:-.13,tilt:.17,step:-.73}),Ze([.25,.41,.58],[-.15,.57,-.08],[-.1,1.61,-.56],{dip:.16,lean:-.16,tilt:.09,step:-.55})],spell:[Ze([.21,.61,.7],[.16,.654,-.125],[-.09,1.47,-.03],{turn:-.08,lean:.08,step:.31}),Ze([.21,.55,.72],[.16,.608,-.15],[-.07,1.53,-.01],{turn:-.07,lean:.1,step:.4}),Ze([.23,.66,.6],[-.07,.72,-.24],[.12,1.79,.14],{turn:-.22,lean:-.19,step:.53})]},shade:{fire:[Ze([.48,.29,-.04],[-.29,.48,.48],[1.55,.13,.3],{dip:.14,turn:.33,offhand:[-1.47,-.52,.29]}),Ze([.14,.49,.66],[-.39,.29,.36],[-.35,-.12,.3],{dip:.09,lean:.34,turn:-.18,step:.31,offhand:[-1.61,-.37,-.05]}),Ze([-.17,.34,.49],[-.28,.46,.54],[-1.53,-.41,.1],{dip:.1,lean:.27,turn:-.43,step:.37,offhand:[.03,.29,-.36]})],slash:[Ze([.43,.26,.11],[-.4,.28,.34],[1.89,-.41,.13],{dip:.28,lean:.36,turn:.29,step:-.36,offhand:[-1.29,-.41,.16]}),Ze([.54,.25,.04],[-.52,.27,.15],[2.08,-.08,.16],{dip:.28,lean:.7,turn:.04,step:.75,offhand:[-2.05,.02,.22]}),Ze([.39,.28,.47],[-.4,.19,.08],[1.11,-.54,-.12],{dip:.23,lean:.41,turn:-.26,step:.59,offhand:[-2.02,-.26,.17]})],spell:[Ze([.33,.63,-.06],[-.15,.45,.54],[-.18,.08,-.15],{dip:.2,lean:.09,turn:.42,step:-.34,offhand:[-.65,-.41,-.16]}),Ze([.19,.52,.76],[-.2,.46,.62],[.02,-.075,-.13],{dip:.14,lean:.5,turn:-.12,step:.68,offhand:[-.17,-.11,-.1]}),Ze([.22,.38,.64],[-.36,.31,.45],[.13,-.58,-.14],{dip:.19,lean:.43,turn:-.23,step:.64,offhand:[-.71,-.57,.14]})]},warden:{fire:[Ze([.48,.59,-.12],[-.37,.29,.46],[1.55,.69,-.12],{dip:.09,turn:.43,offhand:[-.16,1.54,-.09]}),Ze([.29,.52,.66],[-.43,.31,.38],[.02,.35,-.23],{dip:.11,lean:.26,turn:-.08,step:.38,offhand:[-.37,1.47,.14]}),Ze([-.15,.3,.48],[-.44,.31,.39],[-1.38,.16,.08],{dip:.1,lean:.22,turn:-.41,step:.38,offhand:[.11,1.51,.16]})],slash:[Ze([.5,.29,.06],[-.17,.45,.56],[.57,1.37,-.18],{dip:.16,lean:.13,turn:-.12,step:-.12,offhand:[.13,1.6,.04]}),Ze([.5,.29,.04],[-.16,.47,.61],[.58,1.38,-.19],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]}),Ze([.5,.29,.04],[-.17,.43,.58],[.56,1.36,-.18],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]})],spell:[Ze([.51,.34,-.05],[-.43,.31,.43],[1.06,1.35,.02],{dip:.21,lean:.34,turn:.14,step:-.28,offhand:[-.35,1.41,-.31]}),Ze([.49,.38,.04],[-.18,.35,.7],[1.51,.97,.04],{dip:.18,lean:.49,turn:.12,step:.82,offhand:[-.12,1.82,-.17]}),Ze([.45,.42,.16],[-.18,.3,.65],[1.06,1.17,-.08],{dip:.15,lean:.35,turn:.1,step:.71,offhand:[-.1,1.73,-.15]})]}}});function yg(n,e,t){let i=new rs(-800/n,800/n,e/n,(e-900)/n,.1,80);return i.position.set(0,30*t,30*Math.sqrt(1-t**2)),i.lookAt(0,0,0),i}function pS(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,premultipliedAlpha:!0});if(!e)return null;let t=new oa({canvas:n,context:e,alpha:!0,antialias:!0}),i=Math.min(1920,Math.max(832,Math.round(innerWidth*devicePixelRatio)));t.setSize(i,Math.round(i*9/16),!1),t.autoClear=!1;let s=new Vr,r=yg(vi,Ls,Us/vi),o=yg(86,544,0),a=new Cs(16772030,2.65),l=new Cs(16759653,3.1);a.position.set(3,9,5),l.position.set(-2,4,-6),s.add(a,l,new qr(16772559,12307162,1.8));let c=["breaker","duelist"].map((u,f)=>{let g=new ut;return s.add(g),{group:g,rig:_u(g,u,f)}}),h=new nn({uniforms:{tone:{value:new Yt}},vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec4 tone; void main(){gl_FragColor=tone;}",side:Pt});function d(u,f){c.forEach(({rig:g},x)=>g.update(u[x],f,!1))}return{draw(u,f,g,x){t.clear(),s.overrideMaterial=h,t.setScissorTest(!0),t.setScissor(.13*i,.379*i*9/16,.74*i,.345*i*9/16),g&&(c[1].group.visible=!1,c[0].rig.update(g,f,!1),h.uniforms.tone.value.set(.19,.06,.014,.36),t.render(s,o),t.clearDepth(),c[1].group.visible=!0),d(u,f),h.uniforms.tone.value.set(.079,.031,.025,x?.89:.77),t.render(s,o),t.setScissorTest(!1),t.clearDepth(),s.overrideMaterial=null,t.render(s,r)},imprint(u,f){let g=f.findIndex(([m])=>m.action?.age===m.action?.wind&&m.action),x=g>=0?g:Math.min(f.length-1,wo+21),p=f[x].map((m,v)=>({...m,x:v?2.1:-2.1,height:0}));d(p,x/50),s.overrideMaterial=h,h.uniforms.tone.value.set(.026,.024,.019,.9),t.clear(),t.render(s,o),u.drawImage(n,350,132,900,506),s.overrideMaterial=null},dispose(){c.forEach(u=>u.rig.dispose()),h.dispose(),t.dispose()}}}function Hn(n,e,t,i,s,r,o,a=3){n.beginPath(),n.ellipse(e,t,i,s,0,0,2*Math.PI),r&&(n.fillStyle=r,n.fill()),o&&(n.lineWidth=a,n.strokeStyle=o,n.stroke())}function Od(n,e,t,i,s="#ffe9b8",r=24){n.save(),n.font="bold "+r+'px "Songti SC",serif',n.textAlign="center",n.textBaseline="middle";let o=n.measureText(e).width+30;n.fillStyle="#14151aeb",n.beginPath(),n.roundRect(t-o/2,i-r*.79,o,r*1.58,6),n.fill(),n.fillStyle=s,n.fillText(e,t,i+1),n.restore()}function _g(n,e,t,i,s,r){let o=qi(e),a=Ds(t);Hn(n,o,a,i*vi,i*Us,s+"42",s,4),Hn(n,o,a,i*vi-9,i*Us-5,null,s,1),Od(n,r,o,a-66,s)}function mS(n,e,t){if(n.save(),e==="borrow"){n.translate(138,640),n.strokeStyle="#512918",n.lineWidth=7;for(let i of[-48,52]){Hn(n,i,12,26,34,"#251b18aa","#291915",6);for(let s=0;s<4;s++)n.beginPath(),n.moveTo(i-24*Math.sin(s*.79),12-31*Math.cos(s*.79)),n.lineTo(i+24*Math.sin(s*.79),12+31*Math.cos(s*.79)),n.stroke()}n.fillStyle="#442317",n.fillRect(-74,-25,162,18),n.fillRect(-78,-117,10,104),n.fillRect(68,-117,10,104),n.fillStyle="#91603e",n.fillRect(-87,-124,172,11),n.fillRect(-88,-52,185,17),n.fillStyle="#dadce1",n.fillRect(-84,-127,164,5),n.translate(-138,-640)}n.translate(e==="borrow"?1377:800,e==="borrow"?645:810),n.fillStyle="#211b1b",n.fillRect(-28,0,56,7),n.shadowColor="#ffc953",n.shadowBlur=23+4*Math.sin(t*3),Hn(n,0,-27,23,29,"#ffd973","#94451f",4),Hn(n,0,-26,14,22,"#fff8bc"),n.shadowBlur=0,n.fillStyle="#6c2a14",n.fillRect(-17,-58,34,9),n.fillRect(-19,-7,38,8),n.restore()}function gS(n,e){n.save(),n.translate(1460+(e?36:0),658),n.fillStyle="#371b1c",n.fillRect(-38,0,82,11),n.fillRect(-32,8,10,49),n.fillRect(25,8,10,49),n.translate(0,e?-26:0),e&&(n.fillStyle="#4a2825",n.fillRect(-55,35,66,41));let t=(i,s)=>{n.fillStyle=s,n.fill(new Path2D(i))};t("M-20 -47 Q8 -84 25 -51 L39 3 Q12 11 -24 4 L-45 51 L-79 50 Q-73 5 -55 -13Z","#633443"),t("M-20 -48 L-46 -12 L-11 -26 L-35 4 L-61 -7Z","#bb6743"),Hn(n,-7,-78,21,23,"#f2aa73"),Hn(n,4,-86,23,19,"#2b1b22"),Hn(n,14,-105,15,13,"#2b1b22"),n.fillStyle="#efbf74",n.fillRect(-1,-102,36,3),t("M-18 -92 Q-21 -78 -26 -75 L-23 -68 L-7 -61 L-11 -82Z","#edad76"),t("M-17 -54 Q-35 -26 -37 6 L-14 2 L-2 -56Z","#b55f3b"),t("M11 -54 Q34 -33 39 0 Q10 -6 5 3 L-14 -2Z","#793740"),t("M-8 -47 L-45 -23 L-31 -26 L-53 -14 L-22 -11 L6 -26Z","#f0af69"),t("M-60 41 L-25 8 L-5 2 L-23 45Z","#893d34"),Hn(n,-20,-76,1.7,1.2,"#472522"),n.restore()}function vg(n,e,t,i){n.save(),n.translate(i?800+e.x*86:qi(e.x),i?544:Ds(e.z)-e.height*82),n.scale(Math.sin(e.angle)<0?-1:1,1);let s=i?"#3c1f1bdc":t?"#145669":"#882e1c";n.fillStyle=s,n.fill(new Path2D("M-18 -132 Q0 -144 20 -125 L39 -37 L-50 -37 Z M-17 -39L-40 -2H-18L0 -39L23 0H42L13 -46Z")),Hn(n,3,-150,20,25,s),Hn(n,-6,-175,10,10,s),n.translate(12,-77),n.rotate(e.action?Math.min(e.action.age/e.action.wind,1)*1.3-1.2:-.64),n.fillStyle=i?s:Fd[t],n.fillRect(0,-6,111,9),n.restore()}function xS(n,e,t){let[i,s]=t;if(e.kind==="borrow"){_g(n,-5.25,0,.84,"#ccd9ea","\u706F\u8F66"),_g(n,5.25,0,.84,"#ffe28e","\u9488\u7EBF\u706F");return}if(e.kind==="dance")for(let r of[-1,1]){let o=r===1?To:-ci.x;n.fillStyle="#f4bc503b",n.fillRect(qi(o),Ds(-ci.z),(ci.x-To)*vi,ci.z*2*Us),n.strokeStyle="#ffdf9e",n.lineWidth=3,n.beginPath(),n.moveTo(qi(r*To),Ds(-ci.z)),n.lineTo(qi(r*To),Ds(ci.z)),n.stroke(),Od(n,"\u8BA9\u4F4D",qi(r*4.55),Ds(ci.z)-7,"#ffe9af",25)}else if(!e.evaded&&e.state.tick<=wo+21){let r=ke(s,"spell"),o=qi(2.55-r.reach),a=r.width*Us;n.fillStyle="#d94227a3",n.fillRect(o,Ls-a,r.reach*vi,2*a),n.strokeStyle="#ffc7a3",n.lineWidth=3,n.strokeRect(o,Ls-a,r.reach*vi,2*a);let l=Math.min(1,e.state.tick/(wo+21));n.fillStyle="#ffab506b",n.fillRect(qi(2.55)-l*r.reach*vi,Ls-a,l*r.reach*vi,2*a);for(let c=0;c<6;c++){let h=o+35+c*90;n.beginPath(),n.moveTo(h+15,Ls-11),n.lineTo(h,Ls),n.lineTo(h+15,Ls+11),n.stroke()}}else e.kind==="gift"&&e.evaded&&Hn(n,qi(s.x),Ds(s.z),vi*xc,Us*xc,"#f7cc6d41","#ffe6a7");if(e.kind==="spar"&&e.evaded&&!e.focus){let r=ke(i,"fire");n.save(),n.translate(qi(i.x),Ds(i.z)),n.scale(vi,Us),n.beginPath(),n.moveTo(0,0),n.arc(0,0,r.reach,Math.PI/2-i.angle-r.arc,Math.PI/2-i.angle+r.arc),n.closePath(),n.fillStyle="#ffc05755",n.fill(),n.lineWidth=.035,n.strokeStyle="#ffe798",n.stroke(),n.restore()}}function bg(n,e,t){let i=pS(n),s=e.getContext("2d"),r=t.getContext("2d"),o=()=>n.getBoundingClientRect();return{target(a,l){let c=o();return{x:Ps.clamp(((a-c.left)*1600/c.width-800)/vi,-ci.x,ci.x),z:Ps.clamp(((l-c.top)*900/c.height-Ls)/Us,-ci.z,ci.z)}},draw(a,l,c,h=!0){let{state:d,kind:u}=a,f=d.actors,g=["ink","gift"].includes(u);s.clearRect(0,0,1600,900),r.clearRect(0,0,1600,900);let x=c?.[Math.min(c.length-1,d.tick)]?.[0];if(g&&Bu(s,c||a.record,c?a.record:null,d.tick+1),h&&xS(s,a,f),g||(gS(s,u==="dance"&&d.tick>94&&a.hold<10),mS(s,u,l)),f.forEach((p,m)=>{let v=qi(p.x),T=Ds(p.z);if(Hn(s,v,T,52,17,"#130c15a8",Fd[m]),p.guard&&Hn(s,v,T-84,92,106,"#56ffe431","#bbfff2",4),p.hit&&Hn(r,v,T-84,64,61,"#fff2ab33","#ffe7b5"),p.action?.key==="fire"){let _=p.action.age/p.action.wind;r.save(),r.translate(v,T-86),r.scale(1,.53),r.rotate(Math.PI/2-p.action.angle),r.beginPath(),r.arc(0,0,m?118:175,Math.min(_,1.35)*2.5-2.37,Math.min(_,1.35)*2.5-.92),r.strokeStyle=m?"#a9fff7cc":"#fff2cbda",r.lineWidth=6,r.stroke(),r.restore()}i||(vg(s,p,m,!0),vg(s,p,m,!1)),h&&(!a.started||d.tick<32)&&Od(r,m?g?"\u963F\u781A":"\u963F\u7EEB":"\u4F60",v,T-216,Fd[m],23)}),i?.draw(f,l,x,g),!dS)for(let p=0;p<104;p++){let m=(p*179+l*(8+p%23)+Math.sin(p+l)*12)%1600,v=(p*p*71+l*(26+p%57))%900;Hn(r,m,v,1+p%3,1+p%3,"#fff8eaa1")}},imprint:i?.imprint,dispose(){i?.dispose()}}}var vi,Us,Ls,qi,Ds,Fd,dS,Mg=ct(()=>{zu();yi();kd();qn();of();vi=91,Us=35,Ls=690,qi=n=>800+n*vi,Ds=n=>Ls+n*Us,Fd=["#ffce7c","#a0fcfb"],dS=matchMedia("(prefers-reduced-motion: reduce)").matches});function Sg(n,e){let t=n==="snow";return'<button data-act="close" aria-label="\u5173\u95ED\u672D\u8BB0">\u6536\u8D77\u3000\xD7</button><div class="ribbon">\u957F\u5B89\u591C\u8BDD\u3000/\u3000\u5377\u65C1\u5C0F\u8BB0</div><h2>\u706F\u4E0B\u672D\u8BB0</h2><p class="fiction">'+(t?"\u963F\u7EEB\u4E00\u5BB6\u3001\u821E\u8C31\u3001\u6765\u4FE1\u548C\u5C0F\u9662\u5408\u821E\uFF0C\u90FD\u662F\u8FD9\u56DE\u65B0\u7F16\u7684\u6545\u4E8B\u3002\u53F2\u4E66\u7559\u4E0B\u7684\u662F\u4E00\u573A\u96EA\u548C\u6539\u671F\u7684\u6D88\u606F\u3002":"\u963F\u781A\u4E0E\u7236\u4EB2\u3001\u7AF9\u7247\u5251\u5F71\u548C\u534A\u5E45\u65E7\u753B\u5747\u5C5E\u865A\u6784\u3002\u7ED9\u6211\u4EEC\u7075\u611F\u7684\uFF0C\u662F\u6D1B\u9633\u4E00\u573A\u5251\u821E\u3002")+"</p>"+(t?yS:_S).map(([i,s,r,o,a,l])=>"<article><h3>"+i+"</h3><p>"+s+'</p><a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/'+o+'">'+r+" \u2197</a> "+(a?'<a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/'+l+'">'+a+" \u2197</a>":"")+"</article>").join("")+(e?'<article><h3>\u518D\u542C\u4E00\u5219\u3000\xB7\u3000\u9694\u5899\u542C\u68CB</h3><p>\u68CB\u624B\u738B\u79EF\u85AA\u501F\u5BBF\u65F6\uFF0C\u542C\u4E00\u5BF9\u5A46\u5AB3\u5728\u9ED1\u6697\u4E2D\u9694\u5899\u62A5\u68CB\u3002\u7B2C\u4E8C\u5929\u4ED6\u6446\u56DE\u68CB\u76D8\uFF0C\u624D\u53D1\u73B0\u81EA\u5DF1\u8BB0\u4F4F\u4E86\u6BCF\u4E00\u6B65\uFF0C\u5374\u6CA1\u770B\u61C2\u5979\u4EEC\u7684\u7528\u610F\u3002\u300A\u96C6\u5F02\u8BB0\u300B\u53C8\u7ED9\u8FD9\u8D9F\u5947\u9047\u6DFB\u4E86\u4E00\u7B14\u3002\u4ED6\u8F9E\u522B\u540E\u56DE\u5934\uFF0C\u8FDE\u90A3\u95F4\u5C4B\u5B50\u90FD\u4E0D\u89C1\u4E86\u3002</p><a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/\u5510\u570B\u53F2\u88DC_%28\u56DB\u5EAB\u5168\u66F8\u672C%29/\u5377\u4E0A">\u5510\u56FD\u53F2\u8865 \u2197</a> <a target="_blank" rel="noopener noreferrer" href="https://zh.wikisource.org/wiki/\u592A\u5E73\u5EE3\u8A18/\u5377\u7B2C228">\u592A\u5E73\u5E7F\u8BB0 \u2197</a></article>':"")}var yS,_S,wg=ct(()=>{yS=[["\u5927\u96EA\u505C\u4E86\u8C01\u7684\u706F\uFF1F","\u5F00\u5143\u4E8C\u5341\u516B\u5E74\uFF08740\uFF09\u6B63\u6708\u671B\uFF0C\u697C\u524D\u5BB4\u706F\u56E0\u96EA\u544A\u7F62\uFF0C\u4F20\u4EE4\u6539\u5728\u4E8C\u6708\u671B\u591C\u3002\u300A\u65E7\u5510\u4E66\u300B\u4E0E\u300A\u5510\u4F1A\u8981\u300B\u5199\u52E4\u653F\u697C\uFF0C\u300A\u518C\u5E9C\u5143\u9F9F\u300B\u5199\u82B1\u843C\u697C\u3002\u51E0\u90E8\u4E66\u90FD\u6CA1\u8BF4\u5168\u57CE\u7684\u4EBA\u5FC5\u987B\u5439\u7184\u5BB6\u706F\u3002","\u65E7\u5510\u4E66 \xB7 \u5377\u4E5D","\u820A\u5510\u66F8/\u53779","\u518C\u5E9C\u5143\u9F9F \xB7 \u5377\u4E00\u767E\u4E00\u5341","\u518A\u5E9C\u5143\u9F9C_%28\u56DB\u5EAB\u5168\u66F8\u672C%29/\u53770110"],["\u706F\u5E16\u662F\u771F\u7684\uFF0C\u8FD8\u80FD\u7167\u65E7\u8D74\u7EA6\u5417\uFF1F","\u5929\u5B9D\u4E09\u8F7D\uFF08744\uFF09\u5341\u4E00\u6708\uFF0C\u6555\u4EE4\u91CD\u7533\u6B63\u6708\u5341\u56DB\u81F3\u5341\u516D\u5F00\u574A\u5E02\u95E8\u71C3\u706F\u3002\u5929\u5B9D\u516D\u8F7D\u53C8\u6709\u8BCF\u4EE4\uFF0C\u56E0\u4E0A\u5143\u4FEE\u658B\u548C\u5BB4\u5E2D\u8364\u98DF\u76F8\u51B2\uFF0C\u591C\u5F00\u574A\u5E02\u95E8\u6539\u5728\u5341\u4E03\u81F3\u5341\u4E5D\u3002\u65E7\u7EB8\u7EA6\u7684\u662F\u5F00\u95E8\uFF0C\u8FD8\u662F\u67D0\u4E00\u5BB6\u4EBA\u81EA\u5DF1\u7684\u56E2\u805A\uFF1F","\u5510\u4F1A\u8981 \xB7 \u71C3\u706F","\u5510\u6703\u8981/\u5377049","\u518C\u5E9C\u5143\u9F9F \xB7 \u5377\u516D\u5341","\u518A\u5E9C\u5143\u9F9C_%28\u56DB\u5EAB\u5168\u66F8\u672C%29/\u53770060"],["\u6563\u5E02\u94B2\u54CD\uFF0C\u574A\u91CC\u8FD8\u80FD\u8D70\u5417\uFF1F","\u6309\u300A\u5510\u516D\u5178\u300B\uFF0C\u4E24\u4EAC\u5B98\u5E02\u6B63\u5348\u51FB\u9F13\u4F1A\u5E02\uFF0C\u65E5\u5165\u524D\u4E03\u523B\u51FB\u94B2\u6563\u5E02\u3002\u300A\u5510\u5F8B\u758F\u8BAE\u300B\u8BB2\u72AF\u591C\u65F6\uFF0C\u574A\u5185\u884C\u8D70\u53C8\u4E0D\u53D7\u8FD9\u4E00\u6761\u62D8\u675F\u3002\u8981\u4E70\u706F\u7EB8\u3001\u8981\u7A7F\u8FC7\u8857\u95E8\u3001\u8981\u5728\u5BB6\u95E8\u53E3\u8DF3\u4E00\u652F\u821E\uFF0C\u5F97\u5206\u522B\u95EE\u3002","\u5510\u516D\u5178 \xB7 \u5377\u4E8C\u5341","\u5510\u516D\u5178/\u537720","\u5510\u5F8B\u758F\u8BAE \xB7 \u72AF\u591C","\u5510\u5F8B\u758F\u8B70/\u5377\u7B2C\u4E8C\u5341\u516D"]],_S=[["\u91D1\u5E1B\u9000\u56DE\uFF0C\u501F\u4E00\u573A\u5251\u821E","\u5510\u4EBA\u6731\u666F\u7384\u8BB0\u8F7D\uFF0C\u88F4\u65FB\u8BF7\u5434\u9053\u5B50\u5728\u6D1B\u9633\u5929\u5BAB\u5BFA\u4F5C\u753B\u3002\u5434\u9053\u5B50\u9000\u8FD8\u91D1\u5E1B\uFF0C\u60F3\u770B\u4E00\u56DE\u5251\u821E\uFF0C\u501F\u5C06\u519B\u7684\u6C14\u52BF\u4E0B\u7B14\u3002\u5F20\u65ED\u4E5F\u9898\u4E86\u4E00\u58C1\u5B57\u3002\u90A3\u5929\u7684\u4EBA\u5F97\u89C1\u4E09\u7EDD\u3002\u4E66\u91CC\u6CA1\u6709\u8BF4\uFF0C\u5899\u4E0A\u753B\u7684\u5C31\u662F\u821E\u5251\u4EBA\u3002","\u5510\u671D\u540D\u753B\u5F55 \xB7 \u5434\u9053\u7384","\u5510\u671D\u540D\u756B\u9304"],["\u53E6\u4E00\u79CD\u8BB2\u6CD5","\u300A\u72EC\u5F02\u5FD7\u300B\u91CC\u7684\u5C06\u519B\u5728\u4E3A\u6BCD\u4EB2\u670D\u4E27\uFF0C\u8BF7\u753B\u5BB6\u753B\u795E\u9B3C\uFF0C\u4E3A\u4EA1\u6BCD\u7948\u798F\u3002\u4ED6\u9A70\u9A6C\u3001\u629B\u5251\u3001\u5F15\u9798\u76F8\u63A5\u3002\u540E\u4E16\u300A\u592A\u5E73\u5E7F\u8BB0\u300B\u4E5F\u6536\u4E86\u8FD9\u6761\uFF0C\u6CE8\u660E\u51FA\u5904\u3002\u4E24\u90E8\u4E66\u4E0D\u80FD\u7B97\u4E24\u4F4D\u76EE\u51FB\u8005\u3002","\u72EC\u5F02\u5FD7","\u7368\u7570\u5FD7","\u592A\u5E73\u5E7F\u8BB0 \xB7 \u5377\u4E8C\u767E\u4E00\u5341\u4E8C","\u592A\u5E73\u5EE3\u8A18/\u5377\u7B2C212"],["\u675C\u752B\u8BA4\u5F97\u90A3\u4E00\u6B65\u5417\uFF1F","\u5927\u5386\u4E8C\u5E74\uFF08767\uFF09\uFF0C\u675C\u752B\u5728\u5914\u5E9C\u770B\u674E\u5341\u4E8C\u5A18\u821E\u5251\u5668\u3002\u5148\u95EE\u4E86\u5E08\u627F\uFF0C\u542C\u5979\u8BF4\u8D77\u516C\u5B59\u5927\u5A18\uFF0C\u7AE5\u5E74\u5728\u90FE\u57CE\u89C1\u8FC7\u7684\u821E\u624D\u56DE\u5230\u773C\u524D\u3002\u68A8\u56ED\u7684\u4EBA\u5DF2\u56DB\u6563\uFF0C\u52A8\u4F5C\u8FD8\u5728\u4EBA\u95F4\u3002","\u89C2\u516C\u5B59\u5927\u5A18\u5F1F\u5B50\u821E\u5251\u5668\u884C\u5E76\u5E8F","\u89C0\u516C\u5B6B\u5927\u5A18\u5F1F\u5B50\u821E\u528D\u5668\u884C\u4E26\u5E8F"]]});var Ag={};yx(Ag,{run:()=>bS});function bS(n){let e=document.createElement("link");e.rel="stylesheet",e.href="./changan/story.css",document.head.append(e);let t=n,i,s,r="cover",o=!0,a=!1,l=0,c=0,h=0,d,u,f,g,x=0,p,m,v,T,_=matchMedia("(pointer: coarse)").matches,S=document.createElement("main");S.id="lantern",document.body.replaceChildren(S),S.innerHTML=`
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
  <div id="again"></div>
  <dialog id="reader"></dialog>`,It("back").href=location.pathname;let b=C=>S.querySelector('[data-act="'+C+'"]'),w=pc(()=>r==="stage",()=>"solo",{target:(C,N)=>s.target(C,N)},()=>{},!0,()=>r==="cover",_),y=new URLSearchParams(location.search).get("control");y&&w.changeMovement(y,!1),_&&w.changeMovement("wasd",!1);function A(C){w.clear(),c=0,r=C,S.dataset.phase=C,It("letter").hidden=!["cover","end","decision"].includes(C),It("goal").hidden=!["stage","review","pause"].includes(C),It("courtyard").hidden=["cover","end"].includes(C),It("padbar").hidden=C!=="stage",b("pause").hidden=!["stage","pause","review"].includes(C),b("pause").textContent=C==="pause"?"\u7EE7\u7EED":"\u6682\u505C",It("again").hidden=C!=="review",It("again").innerHTML=ot("done","\u7ED3\u675F\u56DE\u770B"),document.activeElement?.blur()}function P(C){t=C,S.dataset.chapter=C;let N=C==="snow";A("cover");let L=N?"\u7F62\u706F":"\u753B\u4E2D\u7F3A\u4E00\u62DB";document.title=L+" \xB7 \u957F\u5B89\u591C\u8BDD | \u8FC7\u4E24\u62DB";let ie=new URL(location.href);ie.searchParams.set("story",C),history.replaceState(null,"",ie),g=d=f=i=p=void 0,x=0,It("letter").innerHTML=`
   <div class="ribbon"><i></i> \u957F\u5B89\u591C\u8BDD\u3000 /\u3000${N?"\u5377\u4E00":"\u5377\u4E8C"}</div>
   <h1>${L}<em>\u957F<br>\u5B89</em></h1>
   <p>${N?"\u697C\u524D\u7684\u706F\u5BB4\u56E0\u96EA\u4F5C\u7F62\u3002<br>\u963F\u7EEB\u660E\u65E9\u5C31\u8981\u8D70\uFF0C\u4ECA\u591C\u8FD8\u7F3A\u4E00\u4E2A\u821E\u4F34\u3002":"\u753B\u4E0A\u90A3\u4E2A\u4EBA\uFF0C\u5DF2\u7ECF\u53BB\u4E16\u4E09\u5E74\u4E86\u3002<br>\u753B\u5E08\u628A\u706F\u63A8\u8FC7\u6765\uFF0C\u60F3\u8BF7\u4F60\u8DDF\u5979\u7239\u8FC7\u4E24\u62DB\u3002"}</p>
   <div id="choose">${_?"\u89E6\u5C4F\u3000\xB7\u3000\u6447\u6746\u79FB\u52A8\uFF0C\u70B9\u5730\u7784\u51C6":ot("wasd","WASD \u7EAF\u952E\u76D8")+ot("point","\u53F3\u952E\u70B9\u5730")}</div>
   <div class="options">${ot("begin",N?"\u8D70\u8FDB\u96EA\u9662\u3000\u2192":"\u8FDB\u753B\u94FA\u3000\u2192",!0)}${ot("other",N?"\u5377\u4E8C\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB":"\u5377\u4E00\u3000\u7F62\u706F")}</div>`,U()}function U(){if(!_)for(let C of["wasd","point"])b(C).ariaPressed=String(w.clickMove()===(C==="point"))}let O=["fire","slash","spell","dash"],q=["\u6A2A\u626B","\u8DF3\u5288","\u88C2\u5730","\u95EA\u73B0"];function k(C,N=!1){s||(s=bg(It("world"),It("floor"),It("flakes"))),N||(x=0),D=!1,p=null,A("stage"),i=up(C),f=["dance","gift"].includes(C)?g:null,S.dataset.scene=C;let L=C==="borrow"?[]:O,ie=_?"button":"span";if(It("techniques").innerHTML=L.map((ce,ye)=>"<"+ie+' data-skill="'+ce+'"><b>'+q[ye]+"</b><small>"+(_?"":w.labels()[ye])+"</small></"+ie+">").join("")+(_?"":ot("pace",a?"\u534A\u901F":"\u539F\u901F")),_)for(let[ce,ye]of It("techniques").querySelectorAll("[data-skill]").entries())w.connect(ye,["J","K","L","Space"][ce]);It("stick").hidden=!_,H(),Ni("start")}function H(){if(r==="pause"){It("goal").innerHTML='<b>\u5DF2\u6682\u505C</b><div class="options">'+ot("pause","\u7EE7\u7EED",!0)+ot("retry","\u91CD\u6765\u8FD9\u4E00\u6BB5")+ot("pace",a?"\u6062\u590D\u539F\u901F":"\u534A\u901F\u7EC3\u4E60")+ot("home","\u56DE\u5230\u5377\u9996")+"</div>";return}let C=i.kind,N="",L=_?"\u63A8\u6447\u6746":w.clickMove()?"\u53F3\u952E\u70B9\u5730":"WASD",ie=_?"\u70B9\u5BF9\u624B\u7784\u51C6\uFF0C\u6309\u6A2A\u626B":w.clickMove()?"\u5DE6\u952E\u70B9\u5BF9\u624B":"\u671D\u5411\u5979\uFF0C\u6309 J \u6A2A\u626B";r==="review"?N="\u521A\u624D\u7684\u4F60\u3000\xB7\u3000\u518D\u770B\u4E00\u904D\u811A\u6B65\u548C\u5251\u5F71":C==="borrow"?N=i.note||"\u963F\u7EEB\u3000\u201C\u80FD\u501F\u76CF\u706F\u4E48\uFF1F\u201D\u3000"+L+" \u8D70\u8FD1\u706F\u8F66\u6216\u9488\u7EBF\u706F\u3002":C==="dance"?N="\u963F\u7EEB\u3000\u201C\u6700\u540E\u4E00\u62CD\u7559\u7ED9\u6211\u3002\u201D\u3000\u9000\u5165\u4EFB\u4E00\u4FA7\u91D1\u5149\u91CC\uFF0C\u505C\u624B\u7B49\u5979\u6536\u5251\u3002":i.evaded?C==="spar"?N=i.focus?"\u63A5\u4E0A\u4E86\uFF01":"\u8F6E\u5230\u4F60\u4E86\u3000\xB7\u3000\u9760\u8FD1\u963F\u7EEB\uFF0C"+ie:C==="ink"?N="\u963F\u781A\u3000\u201C\u522B\u52A8\uFF0C\u6211\u628A\u8FD9\u4E00\u6B65\u753B\u4E0B\u6765\u3002\u201D":N=i.attacked?"\u4F60\u8865\u4E86\u4E00\u5251\u3002":"\u518D\u8D70\u4E00\u6B65\uFF0C\u9760\u8FD1\u91D1\u5708\u4E2D\u5FC3\uFF0C\u505C\u624B\u7247\u523B\u3002\u4E5F\u53EF\u51FA\u624B\u62C6\u62DB\u3002":N=i.state.actors[0].hit?"\u76F4\u523A\u4E5F\u80FD\u6253\u5230\u7A7A\u4E2D\u3002\u8BD5\u8BD5\u6A2A\u5411\u79BB\u5F00\u7EA2\u7EBF\u3002":(_?"\u5411\u4E0A\u6216\u4E0B\u63A8\u6447\u6746":w.clickMove()?"\u53F3\u952E\u70B9\u7EA2\u7EBF\u5916\u7684\u5730\u9762":"\u6309 W \u6216 S \u79BB\u5F00\u7EA2\u7EBF")+"\uFF0C\u7B49\u5979\u523A\u8FC7\u53BB\u3002";let ce=Tg[C]+(f&&r==="stage"?"\u3000\xB7\u3000\u6731\u5F71\u662F\u4E0A\u56DE\u7684\u4F60":"");if((It("goal").dataset.last!==N+ce||!It("goal").querySelector("span"))&&(It("goal").innerHTML="<b>"+ce+"</b><span>"+N+"</span>",It("goal").dataset.last=N+ce),r==="stage")for(let ye of It("techniques").querySelectorAll("[data-skill]")){let Se=i.state.actors[0].cd[ye.dataset.skill],ae=Se>0?Se.toFixed(1):_?"":w.labels()[O.indexOf(ye.dataset.skill)];ye.lastChild.textContent!==ae&&(ye.lastChild.textContent=ae);let se=["ink","gift","spar"].includes(C)&&!i.evaded&&["fire","spell"].includes(ye.dataset.skill);ye.classList.toggle("cool",Se>0||se)}}function X(C,N,L,ie=!1){A(ie?"end":"decision"),v=[C,N,L,ie],It("letter").innerHTML='<div class="ribbon">'+(t==="snow"?"\u7F62\u706F":"\u753B\u4E2D\u7F3A\u4E00\u62DB")+"\u3000/\u3000"+(ie?"\u5377\u7EC8":Tg[i.kind])+"</div><h2>"+C+"</h2><p>"+N+'</p><div class="options">'+L+"</div>"}function G(){m=i.score,d=i.record,u=i,x++;let C=ot("review","\u56DE\u770B\u52A8\u4F5C"),N=ot("retry","\u518D\u8BD5\u4E00\u6B21",!0);if(vS.includes(m)){Ni("block");let L={early:["\u62A2\u65E9\u4E86","\u8BA9\u5979\u5148\u628A\u7B2C\u4E00\u5251\u9012\u5B8C\uFF0C\u518D\u56DE\u62DB\u3002"],caught:["\u5251\u5C16\u70B9\u5230\u4E86\u8863\u895F","\u5148\u5F80\u753B\u9762\u4E0A\u65B9\u6216\u4E0B\u65B9\u8D70\u3002\u7EA2\u7EBF\u4ECE\u773C\u524D\u63A0\u8FC7\u65F6\uFF0C\u518D\u8F6C\u8EAB\u3002"],miss:["\u9519\u8FC7\u4E86\u8FD9\u6B21\u56DE\u5251","\u7A81\u523A\u540E\u5979\u4F1A\u5728\u539F\u5730\u7B49\u4F60\u3002\u8D70\u8FD1\u4E00\u4E9B\uFF0C\u8BA9\u91D1\u8272\u6247\u9762\u76D6\u4F4F\u5979\uFF0C\u518D\u6A2A\u626B\u3002"],wait:["\u706F\u8F66\u8D70\u8FDC\u4E86","\u6BCD\u4EB2\u624B\u8FB9\u7684\u9488\u7EBF\u706F\u8FD8\u4EAE\u7740\u3002\u5F80\u53F3\u8D70\uFF0C\u5230\u91D1\u5708\u91CC\u501F\u706F\u3002"]}[m];X(...L,N+ot("slow","\u534A\u901F\u518D\u8BD5")+(x>=2?ot("pass","\u8BA9\u540C\u4F34\u793A\u8303"):C));return}if(Ni("heal"),m==="lamp")return X("\u9662\u91CC\u8FD8\u6709\u4E00\u76CF\u706F",(i.note?"\u706F\u8F66\u5DF2\u7A7A\uFF0C\u6563\u5E02\u94B2\u65E9\u54CD\u8FC7\u4E86\u3002":"")+"\u963F\u5A18\u653E\u4E0B\u9488\u7EBF\u3002\u201C\u697C\u524D\u4E0D\u6F14\u4E86\uFF0C\u8C01\u8BF4\u54B1\u5BB6\u4E5F\u5F97\u7B49\u4E8C\u6708\uFF1F\u5C31\u5728\u8FD9\u513F\uFF0C\u6F14\u7ED9\u6211\u770B\u3002\u201D",ot("spar","\u966A\u963F\u7EEB\u7EC3\u5251\u3000\u2192",!0)+ot("notes","\u8BFB\u4E00\u8BFB\u53F2\u4E66"));if(m==="answer")return X("\u597D\u4E00\u8BB0\u56DE\u5251","\u963F\u7EEB\u6307\u4E86\u6307\u706F\u5899\u3002\u201C\u770B\uFF0C\u4F60\u7684\u5F71\u5B50\u628A\u6574\u62DB\u90FD\u8BB0\u4F4F\u4E86\u3002\u53EF\u4F60\u518D\u8FFD\u4E00\u6B65\uFF0C\u6211\u5A18\u5C31\u770B\u4E0D\u89C1\u6211\u4E86\u3002\u201D",ot("dance","\u501F\u5979\u534A\u9762\u5899\u3000\u2192",!0)+C);if(["silk","dry"].includes(m))return X(m==="dry"?"\u4E00\u7B14\u98DE\u767D":"\u8863\u5E26\u7ED5\u51FA\u4E00\u9053\u5F2F","\u963F\u781A\u653E\u4E0B\u526A\u6210\u5251\u5F62\u7684\u7AF9\u7247\u3002\u201C\u5F53\u5E74\u6211\u5F80\u524D\u8FCE\u4E86\u4E00\u6B65\uFF0C\u7239\u5374\u628A\u624B\u8155\u7FFB\u4E86\u8FC7\u6765\u3002\u4F60\u80FD\u8BD5\u8BD5\u5417\uFF1F\u201D",ot("gift","\u518D\u4F1A\u7B2C\u4E00\u5251\u3000\u2192",!0)+C);if(m==="solo"||m==="duet"){X(m==="solo"?"\u963F\u5A18\u7AD9\u4E86\u8D77\u6765":"\u534A\u9762\u5899\uFF0C\u521A\u597D\u4E24\u4E2A\u4EBA",m==="solo"?"\u4E24\u9053\u5F71\u5B50\u53E0\u5728\u4E00\u8D77\u3002\u963F\u5A18\u632A\u5F00\u51F3\u5B50\uFF0C\u7AD9\u7740\u770B\u5979\u8DF3\u5B8C\u4E86\u72EC\u821E\u3002":"\u963F\u7EEB\u8F6C\u8FDB\u4F60\u8BA9\u51FA\u7684\u90A3\u7247\u5149\u91CC\u3002\u7B2C\u4E00\u58F0\u638C\u58F0\u4ECE\u77EE\u51F3\u4E0A\u4F20\u6765\u3002",ot("choose","\u9001\u5979\u4E00\u7A0B\u3000\u2192",!0)+ot("retry","\u91CD\u6F14\u6700\u540E\u4E00\u62CD")+C);return}X({pass:"\u201C\u90A3\u5929\uFF0C\u7239\u628A\u5251\u7ED9\u6211\u4E86\u3002\u201D",cut:"\u65B0\u6DFB\u4E86\u4E00\u5F0F",blank:"\u4E00\u7B14\u672A\u843D"}[m],{pass:"\u4F60\u5728\u5251\u67C4\u524D\u505C\u4F4F\u3002\u963F\u781A\u4E5F\u505C\u4E86\u7B14\u3002\u201C\u65B9\u624D\u662F\u6211\u8BB0\u8D77\u6765\u7684\uFF0C\u8FD8\u662F\u54B1\u4FE9\u521A\u60F3\u51FA\u6765\u7684\uFF1F\u201D",cut:"\u4F60\u5148\u51FA\u4E86\u624B\u3002\u963F\u781A\u753B\u4E0B\u5251\u52BF\uFF0C\u5374\u8FDF\u8FDF\u4E0D\u80AF\u7F72\u4E0A\u7236\u4EB2\u7684\u540D\u5B57\u3002",blank:"\u4E24\u4E2A\u4EBA\u90FD\u6CA1\u6709\u8D70\u8FD1\u3002\u963F\u781A\u6536\u8D77\u7AF9\u7247\u3002\u201C\u90A3\u534A\u5E45\uFF0C\u7559\u7ED9\u540E\u6765\u7684\u4EBA\u5427\u3002\u201D"}[m],ot("choose","\u4E3A\u753B\u843D\u6B3E\u3000\u2192",!0)+ot("retry","\u518D\u8D70\u4E00\u904D")+C)}function Q(){t==="snow"?X("\u7B7E\u8FC7\u540D\u7684\u821E\u8C31\uFF0C\u53EA\u6709\u4E00\u5F20","\u5362\u4E09\u5DF2\u7ECF\u8FD8\u4E86\u706F\u67B6\u3002\u821E\u8C31\u7559\u4E0B\uFF0C\u73ED\u4E3B\u80AF\u4E3A\u963F\u7EEB\u7559\u4E00\u4E2A\u6708\u7684\u4F4D\u7F6E\u3002\u5E26\u8D70\uFF0C\u5916\u5730\u7684\u620F\u73ED\u4E5F\u8BA4\u8FD9\u4EFD\u8350\u4E66\u3002",ot("keep","\u7559\u7ED9\u73ED\u4E3B",!0)+ot("send","\u4EA4\u7ED9\u963F\u7EEB")):X("\u7A7A\u767D\u5904\uFF0C\u5199\u8C01\u7684\u540D\u5B57\uFF1F","\u963F\u781A\u77E5\u9053\u7236\u4EB2\u7684\u8D77\u624B\u3002\u540E\u534A\u5F0F\uFF0C\u662F\u4F60\u4EEC\u5728\u706F\u4E0B\u8BD5\u51FA\u6765\u7684\u3002",ot("keep","\u4FDD\u7559\u534A\u5E45",!0)+ot("send","\u9898\u4F5C\u300C\u4ECA\u4EBA\u7EED\u300D"))}function J(C){p=C;let N=C==="keep",L=t==="snow";if(X(L?N?"\u4E8C\u6708\u6709\u7EA6":"\u5979\u5E26\u8D70\u4E86\u90A3\u534A\u6B65":N?"\u534A\u5E45\u65E7\u753B":"\u4ECA\u4EBA\u7EED",L?N?"\u73ED\u4E3B\u628A\u821E\u8C31\u538B\u8FDB\u706F\u5323\u3002\u201C\u4F4D\u7F6E\u7ED9\u5979\u7559\u7740\u3002\u5979\u82E5\u56DE\u6765\uFF0C\u8FD8\u662F\u4F60\u966A\u5979\u3002\u201D":"\u963F\u7EEB\u628A\u821E\u8C31\u7F1D\u8FDB\u5305\u88B1\u3002\u4E0A\u8F66\u524D\uFF0C\u5979\u5A18\u4E5F\u5B66\u7740\u5979\u7684\u6837\u5B50\uFF0C\u8BA9\u4E86\u534A\u6B65\u3002":N?"\u963F\u781A\u5377\u8D77\u534A\u5E45\u753B\uFF0C\u81EA\u5DF1\u7AD9\u5230\u7A7A\u767D\u90A3\u4E00\u4FA7\u3002\u201C\u8FD9\u4E00\u6B21\uFF0C\u6211\u6765\u63A5\u4ED6\u7684\u5251\u3002\u201D":"\u5979\u628A\u4E24\u4E2A\u4EBA\u7684\u540D\u5B57\u5199\u5728\u4ECA\u5929\u7684\u65E5\u671F\u65C1\u3002\u7236\u4EB2\u7684\u8D77\u624B\uFF0C\u7EC8\u4E8E\u6709\u4E86\u4F60\u4EEC\u81EA\u5DF1\u7684\u4E0B\u6587\u3002",ot("other",L?"\u4E0B\u4E00\u5377\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB\u3000\u2192":"\u518D\u8BBF\u96EA\u9662\u3000\u2192",!0)+(L?ot("post","\u4E94\u5E74\u540E\u6765\u4FE1"):ot("notes","\u5178\u6545\u4E0E\u865A\u6784"))+ot("retry","\u6362\u4E2A\u6F14\u6CD5")+ot("home","\u5377\u9996"),!0),!L&&g?.length&&d?.length){let ye=E0(g,d,!N,s.imprint);ye.id="scroll",It("letter").querySelector("p").after(ye),It("letter").querySelector(".options").insertAdjacentHTML("beforeend",ot("save","\u4FDD\u5B58\u753B\u5377 \u2193"))}}let D=!1,V=0;function W(){r==="pause"?A(T):["stage","review"].includes(r)&&(T=r,A("pause")),H()}function oe(C){if(C){if(C==="sound"){o=!o,Nr(o),b("sound").textContent="\u58F0\u97F3 "+(o?"\u5F00":"\u5173");return}if(C==="post"){X("\u5929\u5B9D\u56DB\u8F7D \xB7 \u65E7\u7EA6",(p==="keep"?"\u5362\u4E09\u7FFB\u51FA\u4F60\u7559\u4E0B\u7684\u821E\u8C31\uFF0C\u5939\u7740\u963F\u7EEB\u7684\u4FE1\u3002":"\u4E00\u540D\u5916\u5730\u6765\u7684\u5C0F\u5F92\u5F1F\u9012\u6765\u90A3\u5F20\u821E\u8C31\u3002\u7EB8\u80CC\u662F\u963F\u7EEB\u7684\u5B57\u3002")+"\u201C\u4E8C\u6708\u5341\u4E94\uFF0C\u8001\u5730\u65B9\u7B49\u6211\u3002\u201D \u65B0\u544A\u793A\u8BF4\u6B63\u6708\u5341\u56DB\u81F3\u5341\u516D\u5F00\u574A\u5E02\u95E8\u71C3\u706F\u3002\u4F60\u54EA\u5929\u53BB\u8D74\u7EA6\uFF1F",ot("jan","\u6B63\u6708\u5341\u4E94")+ot("feb","\u4E8C\u6708\u5341\u4E94")+ot("notes","\u67E5\u706F\u671F"),!0);return}if(C==="jan"||C==="feb"){let N=C==="feb";X(N?"\u6545\u4EBA\u5982\u671F\u800C\u81F3":"\u4F60\u65E9\u6765\u4E86\u4E00\u4E2A\u6708",(N?"\u4F60\u5728\u4E8C\u6708\u671B\u591C\u63A8\u5F00\u9662\u95E8\u3002":"\u6B63\u6708\u5341\u4E94\uFF0C\u5362\u4E09\u7B11\u4E86\u3002\u201C\u544A\u793A\u8BF4\u54EA\u5929\u5F00\u95E8\uFF0C\u6CA1\u66FF\u4F60\u4FE9\u6539\u7EA6\u554A\u3002\u201D \u53C8\u7B49\u4E00\u4E2A\u6708\uFF0C\u963F\u7EEB\u56DE\u6765\u4E86\u3002")+(m==="duet"?"\u5979\u5148\u5F80\u65C1\u8FB9\u8BA9\u4E86\u534A\u6B65\u3002\u201C\u6362\u4F60\u6536\u5251\u3002\u201D":"\u5979\u63D0\u7740\u77EE\u51F3\u3002\u201C\u8FD9\u56DE\u8BA9\u963F\u5A18\u5750\u7740\u770B\uFF0C\u597D\u4E48\uFF1F\u201D"),ot("other","\u4E0B\u4E00\u5377\u3000\u753B\u4E2D\u7F3A\u4E00\u62DB\u3000\u2192",!0)+ot("notes","\u53F2\u5B9E\u4E0E\u865A\u6784")+ot(p,"\u8FD4\u56DE\u5377\u7EC8"),!0);return}if(C==="save"){let N=document.createElement("a");N.download="\u8FC7\u4E24\u62DB-"+(p==="send"?"\u4ECA\u4EBA\u7EED":"\u534A\u5E45\u65E7\u753B")+".png",N.href=It("scroll").toDataURL("image/png"),N.click();return}if(C==="notes"){let N=It("reader");N.innerHTML=Sg(t,p),w.clear(),N.showModal(),N.scrollTop=0;return}if(C==="close"){It("reader").close();return}if(C==="pause"){W();return}if(C==="home"||C==="other"){D=!1,P(C==="home"?t:t==="snow"?"ink":"snow");return}if(C==="wasd"||C==="point"){w.changeMovement(C),U();return}if(C==="pace"){a=!a,b("pace").textContent=a?"\u534A\u901F":"\u539F\u901F";return}if(C==="review"){V=0,A("review"),H();return}if(C==="done"){i=u,X(...v);return}if(C==="begin"){Nr(o),k(t==="snow"?"borrow":"ink");return}if(C==="pass"||C==="slow"||C==="retry"){C==="slow"&&(a=!0),k(i.kind,!0),D=C==="pass";return}if((C==="dance"||C==="gift")&&(g=d),["spar","dance","gift"].includes(C)){k(C);return}C==="choose"&&Q(),["keep","send"].includes(C)&&J(C)}}S.onclick=C=>oe(C.target.closest("[data-act]")?.dataset.act),addEventListener("keydown",C=>{if(!(C.repeat||It("reader").open)&&(C.key==="Escape"&&["stage","review","pause"].includes(r)&&W(),C.key==="Enter"&&C.target.tagName!=="BUTTON"&&C.target.tagName!=="A")){let N=S.querySelector("[data-act].bright:not([hidden])");r==="pause"?W():["cover","decision","end"].includes(r)&&N&&N.click()}});function Te(){!It("reader").open&&["stage","review"].includes(r)&&W(),w.clear()}addEventListener("blur",Te),document.addEventListener("visibilitychange",()=>{document.hidden&&Te()}),addEventListener("pagehide",C=>{C.persisted||s?.dispose()});let Y=(C,N)=>C==="borrow"?{x:1}:N<17?{z:1,angle:0}:{angle:Math.PI*.875,fire:C==="spar"&&N>=65};function ee(C){requestAnimationFrame(ee);let N=Math.max(0,Math.min(100,C-l));if(l=C,!(It("reader").open||document.hidden||!["stage","review"].includes(r))){if(h+=N/1e3,c+=N*(a?.5:1),r==="review"){if(V+=c/26,c=0,V>=d.length+20){oe("done");return}let L=Math.min(d.length-1,Math.floor(V));s.draw({...i,state:{tick:L,actors:d[L]}},L/50,null,!1);return}for(;c>=20&&!i.score;){c-=20;let L=i.state.tick,ie=D?Y(i.kind,L):w.read(i.state,0);if(fp(i,ie),w.end(i.state),i.state.tick!==L)for(let ce of i.state.events)gc(ce)}H(),D&&(It("goal").querySelector("span").textContent="\u540C\u4F34\u793A\u8303\u3000\xB7\u3000\u53EA\u4F5C\u6F14\u793A\uFF0C\u4E0D\u8BB0\u4F5C\u4F60\u7684\u52A8\u4F5C"),s.draw(i,i.started?i.state.tick/50:h,f),i.score&&(D?(D=!1,X("\u8F6E\u5230\u4F60\u4E86","\u7167\u521A\u624D\u7684\u52A8\u4F5C\u81EA\u5DF1\u8BD5\u4E00\u6B21\uFF0C\u6216\u76F4\u63A5\u5F80\u4E0B\u770B\u3002",ot("retry","\u81EA\u5DF1\u8BD5\u8BD5",!0)+ot(i.kind==="borrow"?"spar":i.kind==="ink"?"gift":"dance","\u7EE7\u7EED\u6545\u4E8B")),d=null,g=null):G())}}P(t),requestAnimationFrame(ee)}var It,ot,Tg,vS,Eg=ct(()=>{zu();sf();rf();of();Mg();wg();It=n=>document.getElementById(n),ot=(n,e,t=!1)=>'<button type="button" data-act="'+n+'" class="'+(t?"bright":"")+'">'+e+"</button>",Tg={borrow:"\u58F9\u3000\u501F\u4E00\u76CF\u706F",spar:"\u8D30\u3000\u8BD5\u5251",dance:"\u53C1\u3000\u8BA9\u534A\u6B65",ink:"\u58F9\u3000\u843D\u7B14",gift:"\u8D30\u3000\u8FD8\u5251"},vS=["caught","wait","miss","early"]});function Cg(n,e,t,i){let[s,r]=n.actors;if(s.kind!=="breaker"||r.kind!=="duelist")return null;let[o,a,l,c]=t,h=Ge(s,r),d=r.action,u=ke(r),f=d&&d.age<d.wind&&Fn(r,d,u,s)&&!Qt(n,r,s);return s.stun?{text:"\u521A\u88AB\u67B6\u53CD \xB7 \u770B\u89C1\u62A4\u5708\u5148\u505C\u624B"}:f&&u.shape==="line"?qs(s)?{text:"\u7A81\u523A\u80FD\u5BF9\u7A7A \xB7 \u6307\u5411\u4FA7\u9762\u6309"+c+"\u95EA\u5F00"}:{text:"\u79BB\u5F00\u76F4\u7EBF \xB7 "+(i?"\u53F3\u952E\u70B9\u5411\u4E24\u4FA7":"\u6A2A\u5411\u8D70\u4F4D")+"\uFF0C\u522B\u76F4\u7740\u8DF3"}:s.action?s.height?{text:"\u843D\u5730\u540E\u522B\u6025\u7740\u8865\u5200 \xB7 \u5148\u770B\u5251\u58EB\u662F\u5426\u67B6\u53CD"}:s.action.age<s.action.wind?{text:ke(s).name+"\u8D77\u624B\u4E2D \xB7 \u65B9\u5411\u5DF2\u56FA\u5B9A"}:{text:qs(s)?"\u6536\u62DB\u53EF\u4EE5\u95EA\u73B0 \xB7 \u6307\u5411\u5B89\u5168\u5904\u518D\u6309"+c:"\u6536\u62DB\u65F6\u7EE7\u7EED\u8D70\u4F4D"}:r.guard?!s.cd.spell&&h<=ke(s,"spell").reach&&!Qt(n,s,r)?{key:"spell",text:"\u62A4\u5708\u80FD\u53CD\u6A2A\u626B \xB7 \u5BF9\u51C6\u5251\u58EB\u6309"+l+"\u88C2\u5730"}:s.cd.slash?{text:"\u5BF9\u65B9\u6B63\u5728\u67B6\u53CD \xB7 \u7B49\u62A4\u5708\u6D88\u5931\u518D\u6325\u5251"}:{key:"slash",text:"\u8DF3\u5288\u4E0D\u6015\u67B6\u53CD \xB7 \u7784\u51C6\u843D\u70B9\u6309"+a}:Qt(n,s,r)?!s.cd.slash&&h<ke(s,"slash").range+1?{key:"slash",text:"\u63A9\u4F53\u6321\u4F4F\u6A2A\u626B \xB7 \u6307\u5411\u53E6\u4E00\u4FA7\u6309"+a+"\u8D8A\u8FC7"}:{text:"\u63A9\u4F53\u6321\u4F4F\u53BB\u8DEF \xB7 "+(i?"\u53F3\u952E\u70B9\u5230\u67F1\u5B50\u4FA7\u9762":"\u4ECE\u4FA7\u9762\u9760\u8FD1")}:f&&u.shape==="arc"&&!s.cd.slash&&d.wind-d.age>=6?{key:"slash",text:"\u5FEB\u65A9\u53EA\u6253\u5730\u9762 \xB7 \u6307\u5411\u4FA7\u540E\u65B9\u6309"+a+"\u8D77\u8DF3"}:h>ke(s,"slash").range+1?{text:i?"\u53F3\u952E\u70B9\u5730\u9760\u8FD1 \xB7 \u51C6\u661F\u653E\u5728\u60F3\u843D\u811A\u7684\u7A7A\u5730":a==="K"?"WASD \u516B\u5411\u9760\u8FD1 \xB7 \u65B9\u5411\u952E\u63A7\u5236\u671D\u5411":"\u63A8\u52A8\u6447\u6746\u9760\u8FD1\uFF0C\u70B9\u5730\u9009\u62E9\u843D\u70B9"}:h>ke(s,"fire").reach?s.cd.slash?{text:"\u5411\u4FA7\u9762\u9760\u8FD1 \xB7 \u4FDD\u6301\u5728\u6A2A\u626B\u5916\u6CBF"}:{key:"slash",text:a==="K"?"\u9762\u5411\u5251\u58EB \xB7 \u6309\u4F4F\u65B9\u5411\u6309 K \u8FDC\u8DF3\uFF0C\u505C\u6B65\u6309 K \u8FD1\u8DF3":"\u7784\u51C6\u5BF9\u624B\u811A\u8FB9 \xB7 "+a+"\u8DF3\u5288\uFF0C\u843D\u5730\u518D\u8FFD\u51FB"}:s.cd.fire?{text:"\u62C9\u5F00\u5230\u6A2A\u626B\u5916\u6CBF \xB7 \u4FDD\u7559\u95EA\u73B0\u8EB2\u7A81\u523A"}:Fn(s,e,ke(s,"fire"),r)?h>ke(r,"fire").reach?{key:"fire",text:"\u73B0\u5728\u4F60\u591F\u5F97\u5230\u4ED6 \xB7 \u6309"+o+"\u6A2A\u626B\u540E\u9000\u5F00"}:{key:"fire",text:"\u8D34\u8EAB\u5BB9\u6613\u5403\u5FEB\u65A9 \xB7 "+o+"\u6A2A\u626B\u540E\u62C9\u5F00"}:{key:"fire",text:"\u6A2A\u626B\u6CA1\u5BF9\u51C6 \xB7 \u8BA9\u6247\u9762\u76D6\u4F4F\u5251\u58EB"}}function Rg(n){let e=n.events.find(s=>s.type==="hit"&&s.seat===1&&s.target===0&&s.amount);if(!e)return null;let t=ke(n.actors[1]),i={riposte:"\u666E\u653B\u88AB\u67B6\u53CD\u3002\u770B\u89C1\u62A4\u5708\u5148\u505C\u624B\uFF0C\u6216\u6539\u7528\u5730\u9762\u6280\u3002",line:t?.shove?"\u76FE\u51B2\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u95EA\uFF0C\u522B\u80CC\u9760\u5899\u3002":"\u7A81\u523A\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u8D70\u51FA\u76F4\u7EBF\uFF0C\u817E\u7A7A\u4E5F\u4F1A\u88AB\u523A\u4E2D\u3002",bolt:"\u98DE\u5F39\u547D\u4E2D\u3002\u79BB\u5F00\u5C04\u7EBF\u6216\u7ED5\u5230\u63A9\u4F53\u540E\u3002",circle:"\u65A5\u73AF\u547D\u4E2D\u3002\u5148\u9A97\u51FA\u65A5\u73AF\u518D\u8DF3\u8FDB\u8FD1\u8EAB\u8303\u56F4\u3002",jump:"\u843D\u5730\u9707\u6CE2\u547D\u4E2D\u3002\u63D0\u524D\u79BB\u5F00\u843D\u70B9\u5708\u3002",target:"\u843D\u661F\u547D\u4E2D\u3002\u51FA\u5708\u3001\u95EA\u73B0\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002",arc:t?.ground?"\u88C2\u5730\u547D\u4E2D\u3002\u5730\u9762\u6280\u4E0D\u80FD\u67B6\u53CD\uFF0C\u4FA7\u79FB\u79BB\u5F00\u6247\u9762\u3002":t?.back?"\u80CC\u523A\u547D\u4E2D\u3002\u7559\u5FC3\u7A7F\u5F71\u7684\u843D\u70B9\uFF0C\u56DE\u8EAB\u9632\u5B88\u3002":"\u8FD1\u6218\u547D\u4E2D\u3002\u9000\u5230\u6247\u9762\u5916\uFF0C\u8D81\u5BF9\u65B9\u6536\u62DB\u53CD\u6253\u3002"}[e.source]??"\u63D0\u524D\u89C2\u5BDF\u51FA\u624B\u65B9\u5411\uFF0C\u907F\u5F00\u653B\u51FB\u8303\u56F4\u3002";return{tick:n.tick,damage:e.amount,tip:i}}function Pg(n,e,t){let i=Math.max(0,t.tick-125),s=structuredClone(n);for(let r=0;r<i;r++)Dr(s,e[r]);return{state:s,bot:i?structuredClone(e[i-1][1]):null,start:i,until:Math.min(e.length,t.tick+25)}}var Ig=ct(()=>{qn();kn();Ur()});function MS({kinds:n,variant:e,mode:t,seed:i,level:s,levels:r}){let o=t==="watch";return{mode:t,level:s,...r?{levels:r}:{},controllers:[o?"rule":"human",t==="local"?"human":"rule"],state:{...hc(n,e),seed:i??crypto.getRandomValues(new Uint32Array(1))[0],seat:o?null:0}}}async function Lg(n){return MS(n)}var Dg=ct(()=>{Ur()});function Ng(n,e,t){let i=ke(t),s=t.action,r=null;i&&s.age<i.wind&&!Nl(i)&&!["cross","bolt"].includes(i.shape)&&Fn(t,s,i,e,.12)&&(s.target||!Qt(n,t,e))&&(r={left:i.wind-s.age,area:i.ground||i.shape==="circle",low:!i.air,from:s.target??t});for(let o of n.shots){if(o.seat===e.seat)continue;let a=Math.atan2(o.vx,o.vz),l=Ar(n,o,a,o.remaining,o.r,o.pierce,o.passed,e);if(l.end?.actor==null)continue;let c=l.length/(Math.hypot(o.vx,o.vz)*St);(!r||c<r.left)&&(r={left:c,area:!1,low:!1,from:o})}return r}function SS(n,e,t){let i=Math.min(.66,e*St)*t,s={x:n.x+n.vx*i,z:n.z+n.vz*i};return Un(s,.48),s}function wS(n,e,t,i,s,r,o){let a=ke(e,"fire"),c=(a.shape==="bolt"?8.2:a.reach*.72)*s[0],h=ht(e,t),d=bt[e.kind].speed*i.period*St,u=-1/0,f;for(let g=0;g<i.directions;g++){let x=h+2*Math.PI*g/i.directions,p=mn(n,e,x,d),m=Ge(p,t),v=-Math.abs(m-c)+s[1]*Math.sin(x-h)*r*d;v-=2.5*(d-Ge(p,e)),n.pickup&&e.hp<e.maxHp-9&&Ge(n.pickup,e)<4&&(v-=.82*Ge(p,n.pickup)),o&&o.area&&(v+=1.9*Ge(p,o.from)),oi(t,ht(t,e))&&(v-=oi(t,ht(t,p))?.62:0),v>u&&(f={x:Math.sin(x),z:Math.cos(x)},u=v)}return f}function TS(n,e,t,i,s,r,o,a,l,c){let h=a&&a.left<=i.wind+2,d=i.retreat||i.shape==="jump",u=h&&a.low&&d&&a.left>Nn&&a.left<=i.wind;if(Nl(i))return a&&!a.area&&a.left<=i.wind?76:-1;if(i.shape==="cross"){let S=Ge(s.landing,t);return Qt(n,e,t)||S>3.1||c<1.5||!h&&c<=3.1&&(!t.action||e.cd.spell>.36)?-1:(e.cd.spell?10:26)+(t.action?13:0)+(h?12:0)}if(i.back&&Ji(t,e)&&c<i.reach)return 58;if(i.shape==="circle"&&t.height&&t.action.wind-t.action.age>i.wind&&c<i.reach+1)return 70;if(i.shove&&ke(t)?.ground&&t.action.wind-t.action.age>i.wind&&c<i.reach)return 55;let f=i.shape==="bolt",g=i.retreat?s.landing:e,x=f?Ea(n,g,r,i):null,p=!f&&!s.target&&Qt(n,e,t),m=!i.ground&&i.shape!=="circle";if(l&&m&&(t.guard>i.wind*St||oi(t,ht(t,e))&&t.action.wind-t.action.age>i.wind))return-2;let v=t.height&&t.action.wind-t.action.age>i.wind&&!i.air,T=0;for(let S of o)if(f){let b=S.x-g.x,w=S.z-g.z,y=b*Math.sin(r)+w*Math.cos(r);y>=0&&y<x.length+.74&&Math.abs(b*Math.cos(r)-w*Math.sin(r))<1.15&&T++}else!p&&!v&&Fn(e,s,i,S,.09)&&T++;let _=T/o.length;return u?83:i.retreat&&c<4.3&&Ge(g,e)>1.4?32:_?i.damage*(.48+.52*_)+(i.shove&&Ge(t,mn(n,t,ht(e,t),i.shove))<i.shove-.03?10:0)-(i.retreat&&c>4.3?9:0):i.travel&&c>i.reach&&c<i.reach+2.7&&!p?5:f&&x.wall&&c<=i.reach?4:p&&c<=i.reach?3:-1}function AS(n,e,t,i="balanced",s){let r=n.actors[e],o=n.actors[1-e],a=Bd[t],l=Ug[i];if(!a||!l||!bt[r.kind])throw Error("\u65E0\u6548\u7684\u804C\u4E1A\u3001\u6253\u6CD5\u6216\u6863\u4F4D");let c=Math.floor(n.tick/a.period),h=n.seed??0,d=Ge(r,o),u=ht(r,o),f=ca(h,c,e),g=(ca(h^8713,c,e)*2-1)*a.error,x=ca(h,Math.floor(n.tick/49),e)<.5?-1:1,p=Ng(n,r,o),m=f<Math.min(1,a.read*l[2])?p:null,v=wS(n,r,o,a,l,x,m),T=0,_=null,S=ai(r),b=Math.min(a.period,9),w=r.action?r.action.wind+r.action.recovery-r.action.age:0,y=ke(r,"fire");for(let A of ri){let P=ke(r,A),U=P.wind+(P.shape==="bolt"?d/((P.speed??15)*St):0),O=[];for(let Q=0;Q<a.samples;Q++)O.push(SS(o,U,a.lead*(Q+1)/a.samples));let q=O.at(-1),k=(Nl(P)&&m?ht(r,m.from):P.shape==="cross"?u:ht(r,q))+g,H=Ge(r,q),X=gs(n,r,P,A,k,H),G;if(A==="dash"?G=m&&m.left<=a.period+3?62:d>5.3&&d<4.4+y.reach&&y.shape!=="bolt"&&(ke(o,"fire").shape==="bolt"||i==="rush")?6:-1:G=TS(n,r,o,P,X,k,O,m,t,d),s&&s.options++,!(r.stun>b*St||r.dash>b*St||r.cd[A]>b*St)&&!(r.action&&w>b&&(A==="dash"?!qs(r):A!==S))&&!(S==="slash"&&!m&&d>4.3)&&G>T&&(T=G,_={...v,angle:k,distance:H,[A]:!0},A==="dash"&&!m&&(_.x=Math.sin(u),_.z=Math.cos(u)),A==="dash"&&m)){let Q=ht(m.from,r)+x*.78;_.x=Math.sin(Q),_.z=Math.cos(Q)}}return s&&(s.decisions++,s.options++,s.projections+=a.samples*4,s.headings+=a.directions),_??{...v,angle:u+g,distance:d}}function ES(n,e,t,i,s){let r=n.actors[e],o=n.actors[1-e],{warning:a,pause:l,stride:c}=s,h=i?.count??0,d=ke(r,"fire"),u=ke(r,"slash"),f=Math.max(0,d.damage-13)*(s.powerDelay??0),g=s.technique&&!r.action&&!r.stun&&!r.cd.slash;if(i?.prepare){if(n.tick<i.strikeTick)return i;let{angle:b,distance:w,prepare:y}=i,A=ke(r,y);return{angle:b,distance:w,[y]:!0,count:h+1,restUntil:n.tick+A.wind+A.recovery+l+f+Math.floor(12*ca(n.seed??0,h,e))}}if(g&&Nl(u)&&n.tick%16===0){let b=Ng(n,r,o);if(b&&!b.area&&b.left<=u.wind&&ca(n.seed??0,n.tick,e)<.62)return{angle:ht(r,b.from),slash:!0,count:h,restUntil:n.tick+u.wind+u.recovery+l}}if(n.tick<i?.restUntil){let b={count:h,angle:i.angle,restUntil:i.restUntil};if(s.flank&&!r.action&&!r.stun&&(s.technique||h%2===0)){let w=ca(n.seed??0,h,e)<.5?1:-1;b.x=Math.cos(b.angle)*w*s.flank,b.z=-Math.sin(b.angle)*w*s.flank}return b}if(n.tick<i?.walkUntil)return i;let x=Ge(r,o),p=ht(r,o),v=(d.shape==="bolt"?6:Math.min(2.2,d.reach*.88))*Math.min(1.1,Ug[t][0]);if(g&&h>=1&&x<5&&!Nl(u))return{angle:p,distance:x,slash:!0,count:h,restUntil:n.tick+u.wind+u.recovery+l};let T=ke(r,"spell"),_=s.technique&&!h&&x<=Math.min(8,T.range??T.reach)&&!Qt(n,r,o);if(x>v&&!_){let b=p;if(ms(n,r,p,x,.48)<x-.001){let y=nc();y.set(o);let A=y.step(n,r);(A.x||A.z)&&(b=Math.atan2(A.x,A.z))}let w=Math.min(s.pace,(x-v+.2)/(bt[r.kind].speed*c*St));return{count:h,angle:b,x:w*Math.sin(b),z:w*Math.cos(b),walkUntil:n.tick+c}}if(n.tick<50||r.stun||r.action)return{count:h,angle:p};let S=(_||(h+1)%s.cadence===0)&&!r.cd.spell?"spell":"fire";return{count:h,angle:p,distance:x,prepare:S,strikeTick:n.tick+a}}function kg(n,e,t,i="balanced",s,r){if(bi[t]?.warning)return ES(n,e,i,s,bi[t]);let o=n.actors[e],a=n.actors[1-e];if(!s||n.tick%bi[t].period===0){let f=AS(n,e,t,i,r);return{...f,bearingOffset:f.angle-ht(o,a),rangeOffset:f.distance-Ge(o,a)}}let{x:l,z:c,bearingOffset:h,rangeOffset:d}=s,u={x:l,z:c,bearingOffset:h,rangeOffset:d,angle:ht(o,a)+h,distance:Math.max(0,Ge(o,a)+d)};return n.tick%bi[t].period<9?{...s,...u}:u}var Bd,kl,bi,to,Ug,ca,Nl,Fg=ct(()=>{qu();qn();kn();Bd=[{name:"Level 4",period:16,directions:4,samples:1,lead:0,error:.26,read:.32},{name:"Level 5",period:10,directions:8,samples:2,lead:.45,error:.12,read:.7},{name:"Level 6",period:6,directions:12,samples:3,lead:.76,error:.045,read:.95}],kl=Bd.length,bi=[...Bd,{name:"Level 1",warning:30,pause:50,stride:16,pace:.72,cadence:3},{name:"Level 2",warning:16,pause:16,powerDelay:4,flank:.48,stride:14,pace:.84,cadence:3},{name:"Level 3",warning:7,pause:6,powerDelay:2,stride:12,pace:.94,cadence:2,flank:.95,technique:!0}],to=[3,4,5,0,1,2],Ug={balanced:[1,.32,1],rush:[.76,.08,.8],kite:[1.23,.67,1],counter:[1.04,.38,1.22]},ca=(n,e,t)=>{let i=Math.imul(n^Math.imul(e+1,2654435761)^Math.imul(t+1,2246822519),2146121005);return i=Math.imul(i^i>>>16,2221713035),((i^i>>>16)>>>0)/4294967296},Nl=n=>n.shape==="guard"||n.shape==="shield"});function Og(n,e,t=!1,i=["J","K","L","\u7A7A\u683C"]){let[s,r]=n.actors,o=ke(r),a=r.action,l=a?a.wind-a.age:0,c=ke(s,"slash"),h=ke(s,"spell"),d=t?c.name:i[1],u=t?h.name:i[2];if(s.stun)return"";if(e==="block"&&ai(s)==="spell")return"\u5DF2\u683C\u6321 \xB7 \u73B0\u5728\u6309 "+u+" \u53CD\u51B2";if(e==="flank"&&a&&o.shape==="shield"&&l>0){if(s.action?.key==="spell")return"";if(s.action?.key==="slash"&&s.action.age<s.action.wind)return!t&&d==="K"?"\u7A7F\u5F71\u4E2D \xB7 \u53CD\u65B9\u5411 + L \u80CC\u523A":"\u7A7F\u5F71\u4E2D \xB7 \u91CD\u65B0\u6307\u5411\u5BF9\u624B";if(Ji(r,s)&&Ge(r,s)<=h.reach&&!s.cd.spell)return"\u5DF2\u7ECF\u7ED5\u80CC \xB7 \u63A5 "+u;if(!s.cd.slash&&!Qt(n,s,r))return!t&&d==="K"?"\u9762\u5411\u5BF9\u624B \xB7 \u505C\u6B65\u6309 K \u7A7F\u5230\u80CC\u540E":"\u6307\u5411\u5BF9\u624B\u80CC\u540E \xB7 \u6309 "+d+" \u7A7F\u5230\u80CC\u540E"}if(!a||l<=0)return"";if(e==="block"&&o.pierce&&!s.cd.slash)return"\u6B63\u9762\u8FCE\u7BAD \xB7 \u6309 "+d+" \u4E3E\u76FE";if(!Fn(r,a,o,s))return"";if(e==="jump"){if(s.action?.key==="slash")return s.action.wind-s.action.age<=l?"\u8FD9\u6B21\u8DF3\u65E9\u4E86 \xB7 \u4F1A\u5148\u843D\u5730":s.action.age+l<Nn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u8FD8\u6CA1\u79BB\u5730":"\u4FDD\u6301\u817E\u7A7A \xB7 \u7B49\u843D\u661F\u843D\u4E0B";if(s.cd.slash||s.action)return"";if(l>c.wind)return"\u5148\u7B49\u4E00\u7B49 \xB7 \u843D\u661F\u8FD8\u5728\u84C4\u529B";if(l>Nn)return"\u73B0\u5728\u6309 "+d+" \xB7 \u8DF3\u8FC7\u843D\u661F"}return e==="flash"&&!s.cd.dash&&!s.action?"\u6307\u5411\u5708\u5916\u7A7A\u5730 \xB7 \u6309"+(t?"\u95EA\u73B0":"\u7A7A\u683C")+"\u51FA\u5708":e==="parry"&&!s.cd.slash&&!s.action&&l<=c.wind?"\u73B0\u5728\u6309 "+d+" \xB7 \u67B6\u53CD\u7A81\u523A":""}function Bg(n,e,t){let[i]=n.actors;if(!e.find(a=>a.type==="hit"&&a.target===0&&a.amount))return"";let r=ke(i,"slash"),o=i.cd.slash?r.cooldown-Math.round(i.cd.slash/St):null;return t==="jump"?o!==null&&o<Nn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u79BB\u5730\u9700\u8981 "+(Nn*St).toFixed(2)+" \u79D2":o!==null&&o>=r.wind?"\u8DF3\u65E9\u4E86 \xB7 \u843D\u661F\u524D\u5DF2\u7740\u5730":"\u843D\u661F\u547D\u4E2D \xB7 \u91D1\u5708\u5C55\u5F00\u4E00\u534A\u65F6\u6309\u8DF3\u5288":t==="parry"?o!==null&&o>=r.wind?"\u67B6\u53CD\u592A\u65E9 \xB7 \u9632\u5FA1\u5DF2\u7ED3\u675F":"\u7A81\u523A\u547D\u4E2D \xB7 \u770B\u5230\u76F4\u7EBF\u518D\u67B6\u53CD":t==="flash"?i.cd.dash?"\u95EA\u73B0\u540E\u4ECD\u5728\u5708\u5185 \xB7 \u6362\u4E2A\u65B9\u5411\u907F\u5F00\u63A9\u4F53":"\u843D\u661F\u547D\u4E2D \xB7 \u8BD5\u7740\u5411\u5708\u5916\u95EA\u73B0":t==="block"?o!==null&&o>=r.wind?"\u4E3E\u76FE\u8FC7\u65E9 \xB7 \u7BAD\u5230\u65F6\u5DF2\u6536\u76FE":i.action?.key==="slash"?"\u7BAD\u4ECE\u4FA7\u540E\u65B9\u6253\u5165 \xB7 \u9762\u5411\u5C04\u624B\u4E3E\u76FE":"\u6CA1\u63A5\u4F4F\u7BAD \xB7 \u7B49\u7EFF\u7EBF\u51FA\u73B0\u518D\u4E3E\u76FE":""}var zg=ct(()=>{qn();kn()});function RS(n){let{shape:e,wind:t,recovery:i}=n,s=e==="shield"||e==="guard",r=e==="flash",o=e==="bolt",a=n.speed||15,l=o?Math.ceil((n.reach-Dn)/(a*St)):0,c=t+i,h=Math.max(c,o?t+l:0);return{defense:s,flash:r,bolt:o,speed:a,flight:l,end:h,lock:c}}function PS(n,e){let[,t,i,s]=e;if(n.near&&t==="K")return"\u505C\u6B65\u6CBF\u671D\u5411\u65BD\u653E "+Kn(n.near)+"\uFF0C\u6309\u4F4F\u65B9\u5411\u65BD\u653E "+Kn(n.range??n.reach)+"\u3002"+(n.shape==="cross"?"\u7A7F\u8FC7\u5BF9\u624B\u540E\u6309\u53CD\u65B9\u5411 + L \u80CC\u523A\u3002":n.shape==="jump"?"\u8D77\u624B 0.10 \u79D2\u540E\u817E\u7A7A\u3002":"\u8D77\u624B\u65F6\u786E\u5B9A\u843D\u70B9\u3002");switch(n.shape){case"guard":return`\u8FD1\u8EAB\u67B6\u53CD\u81EA\u52A8\u56DE\u51FB ${n.damage} \u70B9\u3002\u5F39\u56DE\u98DE\u5F39\u8FFD\u52A0 7 \u70B9\u3002\u67B6\u53CD\u6210\u529F\u53EF\u9A6C\u4E0A\u7528\u4EFB\u610F\u5DF2\u5C31\u7EEA\u7684\u62DB\u5F0F\u3002`;case"shield":return`\u6321\u4F4F\u540E\u53EF\u4EE5\u7528 ${i} \u63A5\u76FE\u51B2\uFF0C\u683C\u6321\u671F\u95F4\u548C\u6536\u62DB\u671F\u95F4\u90FD\u80FD\u63A5\u3002\u76FE\u53EA\u4FDD\u62A4\u6B63\u9762 ${Gd(n.arc)}\u3002`;case"flash":return"\u95EA\u73B0\u671F\u95F4\u514D\u4F24\uFF0C\u5899\u548C\u63A9\u4F53\u4F1A\u622A\u77ED\u4F4D\u79FB\u3002\u51FA\u62DB\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u53EF\u7528\u95EA\u73B0\u53D6\u6D88\u5269\u4F59\u6536\u62DB\u3002";case"target":return"\u8D77\u624B 0.18 \u79D2\u540E\u79FB\u52A8\u52A0\u5FEB\uFF0C\u843D\u661F\u4ECD\u4F1A\u6253\u5411\u539F\u5148\u9501\u5B9A\u7684\u843D\u70B9\u3002";case"jump":return`\u8D77\u624B ${Ns(Nn)} \u65F6\u817E\u7A7A\uFF0C\u76F4\u5230\u843D\u5730\u3002\u7A7A\u4E2D\u80FD\u8EB2\u8FC7\u5730\u9762\u6280\u548C\u4E00\u822C\u6325\u780D\uFF0C\u4ECD\u53EF\u80FD\u88AB\u98DE\u5F39\u3001\u7A81\u523A\u6216\u65A5\u73AF\u51FB\u4E2D\u3002`;case"circle":return"\u51FB\u843D\u7A7A\u4E2D\u7684\u5BF9\u624B\u65F6\u8FFD\u52A0 8 \u70B9\u4F24\u5BB3\uFF0C\u5E76\u6253\u65AD\u5BF9\u65B9\u5F53\u524D\u62DB\u5F0F\u3002";case"cross":return`\u628A\u5149\u6807\u653E\u5230\u5BF9\u624B\u8EAB\u540E\uFF0C\u7A7F\u8FC7\u53BB\u540E\u91CD\u65B0\u7784\u51C6\uFF0C\u63A5 ${i} \u80CC\u523A\u3002\u5899\u548C\u63A9\u4F53\u4F1A\u6321\u4F4F\u7A7F\u5F71\u3002`;case"bolt":return n.pierce?`\u7A7F\u7B2C\u4E00\u5C42\u63A9\u4F53\u540E\u5C11\u6253 9 \u70B9\uFF0C\u7B2C\u4E8C\u5C42\u4F1A\u62E6\u7BAD\u3002\u524D ${Ns(n.wind/2)} \u53EF\u7528 ${t} \u8DC3\u5C04\u64A4\u62DB\uFF0C\u4E24\u62DB\u90FD\u8FDB\u51B7\u5374\u3002`:n.retreat?`\u6700\u591A\u540E\u8DC3 ${Kn(n.retreat)}\u3002\u817E\u7A7A\u53EF\u8D8A\u8FC7\u5730\u9762\u6280\uFF0C\u843D\u5730\u624D\u4F1A\u51FA\u7BAD\u3002`:"\u98DE\u5F39\u53EF\u88AB\u5251\u58EB\u5F39\u56DE\uFF0C\u4E5F\u80FD\u88AB\u76FE\u536B\u6B63\u9762\u6321\u4F4F\u3002";default:return n.back?"\u80CC\u540E\u6307\u76EE\u6807\u671D\u5411\u7684\u53CD\u65B9\u5411\uFF0C\u4E24\u4FA7\u5404 60\xB0\u3002\u6B63\u9762\u547D\u4E2D\u4ECD\u6709\u57FA\u7840\u4F24\u5BB3\u3002":n.shove?`\u6700\u591A\u63A8\u5F00\u654C\u4EBA ${Kn(n.shove)}\u3002\u628A\u654C\u4EBA\u649E\u5230\u5899\u6216\u63A9\u4F53\u65F6\u8FFD\u52A0 ${n.wall} \u70B9\u4F24\u5BB3\u3002`:n.ground?"\u5730\u9762\u6280\u53EF\u8D8A\u8FC7\u76FE\u548C\u67B6\u53CD\uFF0C\u817E\u7A7A\u548C\u95EA\u73B0\u53EF\u907F\u5F00\u3002":`\u6765\u4E0D\u53CA\u8D70\u51FA\u8303\u56F4\u65F6\uFF0C\u53EF\u4EE5\u7528 ${s} \u95EA\u73B0\u3002\u4E5F\u53EF\u4EE5\u63D0\u524D\u62C9\u5F00\u8DDD\u79BB\u3002`}}function IS(n){let{shape:e,reach:t}=n;switch(e){case"guard":return["\u5468\u8EAB\u67B6\u53CD","\u8FD1\u8EAB\u56DE\u51FB "+Kn(t)];case"shield":return["\u6B63\u9762 "+Gd(n.arc)];case"target":case"jump":return["\u843D\u70B9\u6700\u8FDC "+Kn(n.range),"\u5224\u5B9A\u534A\u5F84 "+Kn(t)];case"arc":return["\u5224\u5B9A\u534A\u5F84 "+Kn(t),"\u6247\u9762 "+Gd(n.arc)];case"line":return["\u5224\u5B9A\u957F "+Kn(t),"\u5224\u5B9A\u5BBD "+Kn(2*n.width),"\u4F4D\u79FB\u6700\u591A "+Kn(n.travel)];case"circle":return["\u5224\u5B9A\u534A\u5F84 "+Kn(t)];case"bolt":return["\u5F39\u5FC3\u6700\u8FDC "+Kn(t),"\u5224\u5B9A\u5BBD "+Kn(2*Ai),(n.speed||15)+" \u7C73/\u79D2"];default:return["\u4F4D\u79FB\u6700\u591A "+Kn(t)]}}function LS(n){return n.shape==="shield"||n.shape==="cross"||n.shape==="flash"?["\u2014","\u65E0\u76F4\u63A5\u4F24\u5BB3"]:n.shape==="guard"?[n.damage,"\u8FD1\u8EAB\u56DE\u51FB"]:n.wall?[n.damage+" / "+(n.damage+n.wall),"\u547D\u4E2D / \u649E\u5899"]:n.back?[n.damage+" / "+(n.damage+n.back),"\u6B63\u9762 / \u80CC\u540E"]:n.pierce?[n.damage+" / "+(n.damage-9),"\u547D\u4E2D / \u7A7F\u63A9\u4F53"]:n.shape==="circle"?[n.damage+" / "+(n.damage+8),"\u547D\u4E2D / \u51FB\u843D"]:[n.damage,"\u4F24\u5BB3"]}function Gg(n,e){let t=n*Math.cos(e),i=n*Math.sin(e);return`M0 0 L${t} ${-i} A${n} ${n} 0 ${e>Math.PI/2?1:0} 1 ${t} ${i} Z`}function NS(n){let{shape:e,reach:t,range:i,arc:s,retreat:r,travel:o,ground:a,pierce:l,width:c}=n,h=0,d=t,u=3.35,f="",g="",x="",p=[];switch(e){case"arc":f=`<path d="${Gg(t,s)}" class="gb-area"/>`,u=Math.max(u,t+.65),p=[[t*.62,.42],[t*.5,t*Math.sin(s)+.48]];break;case"line":f=`<rect x="0" y="${-c}" width="${t}" height="${2*c}" class="gb-area"/>`,g=Fl(.4,o),p=[[t*.77,c*.38],[t*.77,c+.68]];break;case"bolt":{let m=-(r??0);f=`<rect x="${m+Dn-Ai}" y="${-Ai}" width="${t-Dn+2*Ai}"
        height="${2*Ai}" rx="${Ai}" class="gb-area"/>`,r&&(g=Fl(0,m)),l&&(x=ha(6,0,1.05,"gb-cover")+'<path d="M5.45 .45l.76-.63m-.24 .63 .66-.89" class="gb-axis"/>'),p=[[m+t*.64,Ai*.3],[m+t*.64,1.78]],h=m,d=m+t;break}case"circle":f=ha(0,0,t,"gb-area"),h=-t,u=t+1.24,p=[[t*.65,.55],[t*.6,-(t+.15)]];break;case"target":case"jump":f=ha(i,0,t,"gb-area"),g=Fl(0,i),p=[[i+t*.36,.48],[i+t*.36,t+.57]],d=i+t,u=Math.max(u,t+1.4);break;case"guard":f=ha(0,0,t,"gb-area"),h=-t,u=t+1.15,p=[[t*.52,.43],[t+.62,.5]];break;case"shield":{let m=t+.9;f=`<path d="${Gg(m,s)}" class="gb-area"/>`,d=m+.9,p=[[m*.73,.1],[-1.4,-1.5]];break}case"cross":g=Fl(0,t),x=ha(t-n.beyond,0,.42,"gb-dummy");break;case"flash":g=Fl(0,t);break}return{start:h,end:d,vertical:u,area:f,movement:g,landmark:x,sample:p,ground:a}}function kS(n,e){let{start:t,end:i,vertical:s,area:r,movement:o,landmark:a,sample:l,ground:c}=NS(n),h=Math.max(1.7,(i-t)*.115),d=Math.min(516/(i-t+h*2),209/(2*s)),u=280-(t+i)*d/2,f=d<22?5:1,g=126;e.innerHTML=`
    <defs>
      <pattern id="gb-grid" x="${u}" y="${g}" width="${d}" height="${d}" patternUnits="userSpaceOnUse">
        <path d="M${d} 0H0V${d}"/>
      </pattern>
      <pattern id="gb-hatch" width=".34" height=".34" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <path d="M0 0V.34"/>
      </pattern>
    </defs>
    <rect width="560" height="260" fill="url(#gb-grid)"/>
    <path d="M8 ${g}H552 M${u} 16V237" class="gb-axis"/>
    <g transform="translate(${u} ${g}) scale(${d})">
      <g class="gb-area-group ${c?"gb-ground":""}">${r}</g>
      ${o}
      ${a}
      ${l.map(([x,p],m)=>US(x,p,m===0)).join("")}
    </g>
    <g class="gb-ruler-labels" aria-hidden="true">
      <path d="M24 230v8m0-4h${d*f}m0-4v8" class="gb-ruler"/>
      <text x="24" y="223" class="gb-distance">${f} \u7C73</text>
      <path d="M472 234h62m-7-4 7 4-7 4" class="gb-ruler"/>
      <text x="472" y="223" class="gb-distance">\u7784\u51C6\u65B9\u5411</text>
    </g>
    <circle cx="${u}" cy="${g}" r="4.5" class="gb-origin"/>
    <g class="gb-caster">${DS()}</g>
    <g class="gb-shot">
      <path d="M-21 0H0" class="gb-trail"/>
      <circle r="4.5"/>
    </g>`;for(let x of e.querySelectorAll(".gb-example"))x.setAttribute("transform",`scale(${1/d})`);return{scale:d,shift:u,origin:g,zone:e.querySelector(".gb-area-group"),caster:e.querySelector(".gb-caster"),shot:e.querySelector(".gb-shot")}}function FS(n,e,t){let{shape:i,wind:s,reach:r,range:o,travel:a,retreat:l,recovery:c}=n,{defense:h,flash:d,bolt:u,flight:f,speed:g,lock:x}=e,p=(i==="jump"||l)&&t>=Nn&&t<s,m=Hg((t-Nn+1)/Math.max(1,s-Nn+1),0,1),v=u&&t>=s&&t<s+f,T=0;d&&(T=r),l&&(T=-l*m),i==="jump"&&(T=o*m),i==="cross"&&t>=s&&(T=r),a&&t>=s&&(T=a);let _=t>=x?"\u52A8\u4F5C\u7ED3\u675F":"\u6536\u62DB",S=_;return h?S=t<s?i==="shield"?"\u4E3E\u76FE\u751F\u6548":"\u67B6\u53CD\u751F\u6548":_:d?S=t<c?"\u95EA\u73B0\u514D\u4F24":"\u95EA\u73B0\u7ED3\u675F":p?S="\u817E\u7A7A":t<s?S="\u8D77\u624B":v?S=t===s?"\u53D1\u5C04":"\u98DE\u5F39\u5728\u9014":t===s&&(S=i==="cross"?"\u7A7F\u5F71\u5230\u8FBE":"\u653B\u51FB\u5224\u5B9A"),{x:T,airborne:p,turn:!1,projectile:v,shot:T+Math.min(r,Dn+(1+t-s)*g*St),active:h?t<s:d?t<c:u?v:t===s,after:h?t>=s:t>s&&!v,label:S}}function OS(n){return n.shape==="guard"?"\u5708\u5185\u67B6\u53CD\u53EF\u56DE\u51FB \xB7 \u5708\u5916\u4ECD\u53EF\u6321\u62DB":n.shape==="shield"?"\u793A\u610F\u6B63\u9762\u683C\u6321\u89D2\u5EA6 \xB7 \u4FA7\u540E\u65B9\u9732\u7A7A":n.shape==="cross"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5706\u70B9\u4E3A\u793A\u4F8B\u5BF9\u624B":n.shape==="flash"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5B9E\u70B9\u4E3A\u8D77\u6B65\u4F4D\u7F6E":"\u4FEF\u89C6\u793A\u610F \xB7 \u2713 \u8303\u56F4\u5185 \xB7 \xD7 \u8303\u56F4\u5916"}function Wg(){if(vu)return vu;let n=document.createElement("dialog");n.className="guild-book",n.setAttribute("aria-labelledby","gb-title"),n.innerHTML=`
    <div class="gb-shell">
      <div class="gb-header">
        <h2 id="gb-title">\u804C\u4E1A\u62DB\u5F0F</h2>
        <button type="button" class="gb-close" aria-label="\u5173\u95ED\u804C\u4E1A\u62DB\u5F0F">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      <div class="gb-classes" role="tablist" aria-label="\u804C\u4E1A">
        ${Object.entries(bt).map(([b,w])=>`
          <button type="button" data-kind="${b}" id="gb-kind-${b}" role="tab" aria-controls="gb-profession" style="--gb-kind:${zd[b][0]}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${zd[b][1]}"/></svg>
            <span>${w.name}</span>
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
    </div>`,document.body.append(n);let e=b=>n.querySelector(b),t=e(".gb-play"),i=e("input"),s=e(".gb-classes"),r=e(".gb-skills"),o,a,l,c,h,d=Vd,u=0,f=0,g=0,x=0,p=!1;function m(b){u=Hg(b,0,c.end),i.value=u;let w=FS(l,c,u);e(".gb-figure-state").textContent=w.label,e(".gb-counter").textContent=Ns(u),i.setAttribute("aria-valuetext",Ns(u)+"\uFF0C"+w.label),h.zone.classList.toggle("gb-active",w.active),h.zone.classList.toggle("gb-after",w.after),h.caster.classList.toggle("gb-airborne",!!w.airborne),h.caster.setAttribute("transform",`translate(${h.shift+w.x*h.scale} ${h.origin})${w.turn?" rotate(180)":""}`),h.shot.classList.toggle("gb-flying",w.projectile),h.shot.setAttribute("transform",`translate(${h.shift+w.shot*h.scale} ${h.origin})`)}function v(){cancelAnimationFrame(f),f=0,t.textContent=u>=c?.end?"\u21BB \u91CD\u64AD":"\u25B6 \u6162\u653E"}function T(b){if(!n.open){v();return}g||(g=b);let w=x+Math.floor((b-g)*CS/(St*1e3));if(w>c.end){v();return}w!==u&&m(w),f=requestAnimationFrame(T)}function _(b,w,y){v(),o=Object.hasOwn(bt,b)?b:"duelist",a=ri.includes(w)?w:"spell",l=bt[o].skills[a],c=RS(l),n.style.setProperty("--gb-accent",zd[o][0]);for(let G of s.children){let Q=G.dataset.kind===o;G.setAttribute("aria-selected",String(Q)),G.tabIndex=Q?0:-1}if(e("#gb-profession").setAttribute("aria-labelledby","gb-kind-"+o),r.childElementCount===0)for(let G of ri){let Q=document.createElement("button");Q.type="button",Q.id="gb-skill-"+G,Q.dataset.key=G,Q.setAttribute("role","tab"),Q.setAttribute("aria-controls","gb-detail"),Q.innerHTML="<kbd></kbd><span></span>",r.append(Q)}for(let[G,Q]of[...r.children].entries()){let J=ri[G]===a;Q.setAttribute("aria-selected",String(J)),Q.tabIndex=J?0:-1,Q.firstElementChild.textContent=d[G],Q.lastElementChild.textContent=bt[o].skills[ri[G]].name}e("#gb-detail").setAttribute("aria-labelledby","gb-skill-"+a),e(".gb-name kbd").textContent=d[ri.indexOf(a)],e(".gb-name h3").textContent=l.name;let[A,P,U]=a==="dash"?Vg.dash:Vg[o][a];e(".gb-intent").textContent=A,e(".gb-tell p").textContent=P,e(".gb-answer p").textContent=U,e(".gb-interactions").textContent=PS(l,d),e(".gb-figure-legend").textContent=OS(l),e(".gb-measures").innerHTML=IS(l).map(G=>`<span>${G}</span>`).join("");let O=c.defense?[Ns(l.wind),"\u7ACB\u5373\u751F\u6548"]:c.flash?[Ns(l.recovery),"\u7ACB\u5373\u514D\u4F24"]:[Ns(l.wind),c.bolt?"\u6309\u4E0B\u5230\u51FA\u5F39":"\u6309\u4E0B\u5230\u5224\u5B9A"],q=[LS(l),O,[Ns(l.cooldown),"\u51B7\u5374"]];c.flash||q.splice(2,0,[Ns(l.recovery),"\u6536\u62DB"]),e(".gb-stats").innerHTML=q.map(([G,Q])=>`<div><strong>${G}</strong><span>${Q}</span></div>`).join(""),h=kS(l,e(".gb-map")),i.max=c.end;let k=100*l.wind/c.end,H=100*l.recovery/c.end,X=c.flash?[100,0,0]:[k,H,Math.max(0,100-k-H)];e(".gb-segments").style.gridTemplateColumns=X.map(G=>G+"%").join(" "),e(".gb-segments").innerHTML=`<i class="${c.defense||c.flash?"gb-window":"gb-wind"}"></i><i class="gb-recovery"></i><i class="gb-flight"></i>`,p=!0,m(l.wind&&!c.defense?l.wind:0),v(),y&&e(y)?.focus()}function S(b,w,y){b.addEventListener("click",A=>{let P=A.target.closest(w);P&&y(P)}),b.addEventListener("keydown",A=>{let P={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:0,End:0};if(!Object.hasOwn(P,A.key))return;let U=[...b.querySelectorAll(w)],O=U.indexOf(A.target);if(O<0)return;A.preventDefault();let q=(O+P[A.key]+U.length)%U.length;y(U[A.key==="Home"?0:A.key==="End"?U.length-1:q])})}return S(s,"[data-kind]",b=>_(b.dataset.kind,a,"#"+b.id)),S(r,"[data-key]",b=>_(o,b.dataset.key,"#"+b.id)),e(".gb-close").onclick=()=>n.close(),t.onclick=()=>{if(f){v();return}(u>=c.end||p)&&m(0),p=!1,t.textContent="\u2161 \u6682\u505C",x=u,g=0,f=requestAnimationFrame(T)},i.oninput=()=>{p=!1,m(Number(i.value)),v()},n.addEventListener("keydown",b=>b.stopPropagation()),n.addEventListener("keyup",b=>b.stopPropagation()),n.addEventListener("cancel",v),n.addEventListener("close",v),vu={open(b,w="spell",y=Vd){d=Vd.map((A,P)=>y?.[P]||A),_(b,w),n.open||n.showModal(),n.scrollTop=0,e("#gb-kind-"+o).focus({preventScroll:!0})}},vu}var zd,Vg,CS,Ns,Kn,Gd,Hg,Vd,ha,Fl,DS,US,vu,Xg=ct(()=>{qn();kn();zd={duelist:["#81e9d3","M4 20 19 5m-3 0h3v3M6 13l5 5m-6-2-2 2 3 3 2-2"],breaker:["#ffab7f","m4 20 7-7m-4 0 4 4m-1-5L17 4l3 3-7 8z"],arcanist:["#dec0ff","M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"],ranger:["#c9e787","M5 4c10 1 14 5 15 15M5 4l15 15m-15 1L18 7m-5 0h5v5"],shade:["#ff9db6","M4 7c5-3 11-3 16 0-1 7-4 11-8 13-4-2-7-6-8-13zm3 4 3 1m7-1-3 1"],warden:["#a4cbff","M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6zm0 5v8m-4-4h8"]},Vg={duelist:{fire:["\u8D34\u8EAB\u671D\u524D\u5FEB\u65A9\u3002","\u8EAB\u524D\u7684\u77ED\u6247\u9762\u5F88\u5FEB\u4EAE\u8D77\u3002","\u9000\u5230\u6247\u9762\u5916\uFF0C\u6216\u5728\u8FD1\u8EAB\u65F6\u7528\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u67B6\u4F4F\u5200\u5251\u548C\u98DE\u5F39\u3002","\u5251\u58EB\u5468\u8EAB\u4EAE\u8D77\u67B6\u53CD\u7279\u6548\u3002","\u7B49\u67B6\u53CD\u7ED3\u675F\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u5148\u5224\u5B9A\u524D\u65B9\u76F4\u7EBF\uFF0C\u518D\u5411\u524D\u51B2\u3002\u4E5F\u80FD\u51FB\u4E2D\u7A7A\u4E2D\u7684\u5BF9\u624B\u3002","\u76F4\u7EBF\u7A84\u9053\u4EAE\u8D77\uFF0C\u5251\u58EB\u9501\u5B9A\u65B9\u5411\u3002","\u6A2A\u79FB\u79BB\u5F00\u7A84\u9053\u3002\u6B63\u9762\u5E94\u5BF9\u53EF\u4E3E\u76FE\u6216\u67B6\u53CD\u3002"]},breaker:{fire:["\u6A2A\u5411\u6325\u5251\uFF0C\u626B\u8FC7\u9762\u524D\u7684\u4E00\u5927\u7247\u3002","\u524D\u65B9\u5F20\u5F00\u5BBD\u6247\u9762\u3002","\u5F80\u540E\u9000\uFF0C\u8D34\u8EAB\u65F6\u53EF\u4EE5\u7ED5\u80CC\u3002\u8D77\u8DF3\u6216\u67B6\u53CD\u4E5F\u80FD\u907F\u5F00\u3002"],slash:["\u9501\u5B9A\u843D\u70B9\uFF0C\u8DF3\u8FC7\u53BB\u7838\u4E2D\u5708\u5185\u4ECD\u5728\u5730\u4E0A\u7684\u5BF9\u624B\u3002","\u5730\u4E0A\u4EAE\u8D77\u91D1\u5708\uFF0C\u5927\u5251\u58EB\u968F\u540E\u817E\u7A7A\u3002","\u5148\u79BB\u5F00\u91D1\u5708\u3002\u5BF9\u624B\u817E\u7A7A\u540E\uFF0C\u53EF\u7528\u65A5\u73AF\u51FB\u843D\u3002"],spell:["\u84C4\u529B\u540E\u6253\u51FA\u91D1\u8272\u6247\u9762\u3002\u53EA\u6253\u5730\u9762\uFF0C\u53EF\u7A7F\u8FC7\u683C\u6321\u3002","\u91D1\u8272\u6247\u9762\u7684\u4EAE\u8FB9\u5411\u5916\u5C55\u5F00\u3002","\u79BB\u5F00\u6247\u9762\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002\u8D34\u8EAB\u53EF\u7ED5\u5230\u80CC\u540E\u3002"]},arcanist:{fire:["\u6CBF\u7784\u51C6\u65B9\u5411\u53D1\u5C04\u661F\u5F39\uFF0C\u80FD\u6253\u5230\u7A7A\u4E2D\u3002","\u5148\u51FA\u73B0\u7EC6\u957F\u9884\u8B66\u7EBF\uFF0C\u518D\u98DE\u51FA\u4E00\u9897\u661F\u5F39\u3002","\u6A2A\u79FB\u6216\u501F\u63A9\u4F53\u62E6\u4F4F\u661F\u5F39\uFF0C\u67B6\u53CD\u53EF\u628A\u5B83\u5F39\u56DE\u3002"],slash:["\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\u8FF8\u53D1\u5706\u73AF\uFF0C\u63A8\u5F00\u5730\u9762\u654C\u4EBA\u5E76\u51FB\u843D\u7A7A\u4E2D\u654C\u4EBA\u3002","\u6CD5\u5E08\u811A\u8FB9\u4EAE\u8D77\u4E00\u5708\u5149\u3002","\u62C9\u5F00\u8DDD\u79BB\uFF0C\u6216\u5728\u5706\u73AF\u6269\u5F00\u65F6\u95EA\u73B0\u3002\u4E3E\u76FE\u548C\u67B6\u53CD\u90FD\u6321\u4E0D\u4F4F\u3002"],spell:["\u8D77\u624B\u9501\u5B9A\u5730\u9762\uFF0C\u843D\u661F\u8D8A\u8FC7\u63A9\u4F53\u7838\u4E2D\u5708\u5185\u3002","\u91D1\u5708\u51FA\u73B0\u5728\u5730\u4E0A\uFF0C\u76EF\u4F4F\u843D\u70B9\u3002","\u8D76\u5728\u843D\u661F\u524D\u51FA\u5708\u3002\u6765\u4E0D\u53CA\u8D70\u65F6\u7528\u95EA\u73B0\uFF0C\u4E5F\u53EF\u8DF3\u8D77\u6765\u907F\u5F00\u5224\u5B9A\u3002"]},ranger:{fire:["\u5FEB\u901F\u53D1\u5C04\u76F4\u7EBF\u8F7B\u7BAD\uFF0C\u80FD\u6253\u7A7A\u4E2D\u3002","\u6709\u77ED\u6682\u76F4\u7EBF\u9884\u8B66\uFF0C\u968F\u540E\u51FA\u7BAD\u3002","\u6A2A\u79FB\uFF0C\u6216\u8BA9\u63A9\u4F53\u6321\u5728\u4F60\u548C\u5F13\u7BAD\u624B\u4E4B\u95F4\u3002"],slash:["\u5411\u540E\u8DF3\uFF0C\u843D\u5730\u65F6\u671D\u539F\u7784\u51C6\u65B9\u5411\u5C04\u7BAD\u3002","\u540E\u65B9\u51FA\u73B0\u865A\u7EBF\u548C\u843D\u70B9\u5708\u3002","\u79BB\u5F00\u539F\u5148\u7684\u5C04\u7EBF\u3002\u53EF\u4EE5\u7528\u65A5\u73AF\u51FB\u843D\u6B63\u5728\u540E\u8DC3\u7684\u5F13\u7BAD\u624B\u3002"],spell:["\u957F\u8DDD\u79BB\u5C04\u51FB\uFF0C\u7BAD\u53EF\u7A7F\u8FC7\u4E00\u5C42\u63A9\u4F53\u3002","\u51FA\u73B0\u8F83\u957F\u7684\u7EFF\u8272\u76F4\u7EBF\u9884\u8B66\u3002","\u6A2A\u79FB\u79BB\u7EBF\u3002\u53EA\u6709\u4E00\u5C42\u63A9\u4F53\u65F6\uFF0C\u4ECD\u9700\u8981\u8EB2\u7BAD\u6216\u7528\u6B63\u9762\u4E3E\u76FE\u3001\u67B6\u53CD\u3002"]},shade:{fire:["\u8FC5\u901F\u524A\u8FC7\u8EAB\u524D\u4E00\u5C0F\u7247\u6247\u9762\u3002","\u8D34\u8EAB\u65F6\u7559\u5FC3\u523A\u5BA2\u9762\u524D\u7684\u77ED\u6247\u9762\u3002","\u7528\u8EAB\u4F4D\u4FDD\u6301\u8DDD\u79BB\u3002\u8FD1\u8EAB\u4E5F\u53EF\u4EE5\u67B6\u53CD\u3002"],slash:["\u7A7F\u5230\u6307\u5B9A\u7684\u843D\u70B9\uFF0C\u81EA\u5DF1\u7784\u51C6\u4E0B\u4E00\u51FB\u3002","\u7EA2\u8272\u843D\u70B9\u5708\u548C\u865A\u7EBF\u6807\u51FA\u7A7F\u5F71\u53BB\u5411\u3002","\u8C03\u6574\u671D\u5411\uFF0C\u522B\u5728\u843D\u70B9\u9644\u8FD1\u7A7A\u6325\u3002\u7A7F\u5F71\u9014\u4E2D\u4ECD\u53EF\u53D7\u4F24\u3002"],spell:["\u8FD1\u8EAB\u51FA\u624B\u3002\u8D77\u624B\u65F6\u4FBF\u5728\u654C\u4EBA\u80CC\u540E\u4E14\u591F\u8FD1\uFF0C\u6216\u547D\u4E2D\u65F6\u5728\u80CC\u540E\uFF0C\u90FD\u6709\u989D\u5916\u4F24\u5BB3\u3002","\u80CC\u523A\u5DF2\u7ECF\u5BF9\u51C6\u80CC\u8EAB\u65F6\uFF0C\u6247\u9762\u4F1A\u6CDB\u7EA2\u3002","\u9762\u5BF9\u523A\u5BA2\u5E76\u79BB\u5F00\u6247\u9762\uFF0C\u6216\u5728\u547D\u4E2D\u65F6\u67B6\u53CD\u3002"]},warden:{fire:["\u5411\u524D\u6325\u9524\uFF0C\u6253\u4E2D\u6247\u9762\u5185\u7684\u5BF9\u624B\u3002","\u76FE\u536B\u8EAB\u524D\u51FA\u73B0\u6247\u9762\u3002","\u5411\u540E\u9000\u6216\u6A2A\u79FB\u7ED5\u80CC\u3002\u5200\u5251\u548C\u9524\u51FB\u90FD\u53EF\u88AB\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u4E3E\u76FE\uFF0C\u62B5\u6321\u6B63\u9762\u5200\u5251\u548C\u98DE\u5F39\u3002","\u6B63\u9762\u4EAE\u8D77\u84DD\u8272\u76FE\u5F27\uFF0C\u6321\u4F4F\u4E4B\u540E\u76FE\u5F27\u53D8\u4EAE\u3002","\u7ED5\u5230\u76FE\u540E\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u6CBF\u76F4\u9053\u51B2\u950B\uFF0C\u628A\u547D\u4E2D\u7684\u654C\u4EBA\u5F80\u524D\u63A8\u3002","\u76FE\u536B\u524D\u65B9\u51FA\u73B0\u76F4\u9053\uFF0C\u6B64\u65F6\u76FE\u4E0D\u518D\u683C\u6321\u3002","\u6A2A\u79FB\u51FA\u76F4\u9053\uFF0C\u9009\u79BB\u5899\u8FDC\u7684\u4E00\u4FA7\u3002\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u4F1A\u88AB\u76FE\u51B2\u6253\u65AD\u3002"]},dash:["\u671D\u9009\u5B9A\u65B9\u5411\u95EA\u73B0\u3002\u952E\u76D8\u505C\u6B65\u65F6\u6CBF\u6700\u540E\u671D\u5411\u3002","\u77AC\u79FB\u65F6\u539F\u5730\u7559\u4E0B\u95EA\u73B0\u75D5\u8FF9\u3002","\u7B49\u5BF9\u624B\u73B0\u8EAB\u3001\u95EA\u907F\u7ED3\u675F\u518D\u51FA\u62DB\uFF0C\u6216\u9884\u5224\u5176\u843D\u811A\u70B9\u3002"]},CS=.5,Ns=n=>(n*St).toFixed(2)+" \u79D2",Kn=n=>Number(n.toFixed(2))+" \u7C73",Gd=n=>Math.round(2*n*180/Math.PI)+"\xB0",Hg=(n,e,t)=>Math.max(e,Math.min(t,n)),Vd=["J","K","L","\u7A7A\u683C"];ha=(n,e,t,i)=>`<circle cx="${n}" cy="${e}" r="${t}" class="${i}" />`,Fl=(n,e)=>`<line x1="${n}" x2="${e}" y1="0" y2="0" class="gb-route"/>${ha(e,0,.34,"gb-waypoint")}`,DS=()=>'<circle r="7" class="gb-pawn-halo"/><path d="M8 0 -4-5 -2 0 -4 5Z" class="gb-pawn"/>',US=(n,e,t)=>`<g transform="translate(${n} ${e})"><g class="gb-example ${t?"gb-in":"gb-out"}">
    <circle r="7"/><path d="${t?"m-3 0 2 2 4-4":"m-2.5-2.5 5 5m0-5-5 5"}"/>
  </g></g>`});function Yg(n){if(n.stun)return{label:"\u786C\u76F4",time:n.stun.toFixed(2)+"s",state:"stun",fraction:0};if(n.dash)return{label:"\u95EA\u73B0 \xB7 \u907F\u4F24",time:n.dash.toFixed(2)+"s",state:"active",fraction:n.dash/(ke(n,"dash").recovery*St)};let e=n.action,t=ke(n);if(!t)return null;let i=e.wind-e.age,s=ai(n);return i===0&&!ua(t)?{label:t.name+" \xB7 "+qg(t),state:"active",time:"\u6B64\u523B",fraction:1}:i<=0?s==="spell"?{label:"\u53EF\u63A5\u76FE\u51B2",time:no(i+e.recovery),state:"chain",fraction:(i+e.recovery)/e.recovery}:{label:qs(n)?"\u6536\u62DB \xB7 \u53EF\u95EA\u73B0":"\u6536\u62DB",time:no(i+e.recovery),state:"recover",fraction:(i+e.recovery)/e.recovery}:ua(t)?{label:s==="spell"?"\u683C\u6321 \xB7 \u53EF\u63A5\u76FE\u51B2":t.name+" \xB7 \u9632\u5FA1\u4E2D",time:no(i),state:s?"chain":"active",fraction:i/e.wind}:{label:t.name+" \xB7 "+(s?"\u53EF\u64A4\u62DB":n.height?"\u817E\u7A7A":qg(t)),time:no(i),state:s?"chain":"wind",fraction:e.age/e.wind}}function Ol(n,e,t,i,s=!0){let r=n.actors[1-e.seat],o=ke(e,t),a=s?i?.angle??e.angle:e.action.angle,l=s?gs(n,e,o,t,a,i?.distance??o.reach,!0):e.action,c=o.retreat?l.landing:e,h=l.target??c,d={q:l,m:o,center:h,origin:c,preview:s,length:o.reach,landing:l.landing};if(o.shape==="flash"){let u=a;d.landing=mn(n,e,u,o.reach),d.note="\u79FB\u52A8 "+Ge(e,d.landing).toFixed(1)+" \u7C73 \xB7 \u907F\u4F24 "+no(o.recovery)}else if(o.shape==="cross")d.note="\u843D\u70B9 "+Ge(e,l.landing).toFixed(1)+" \u7C73 \xB7 \u9014\u4E2D\u53EF\u88AB\u547D\u4E2D";else if(o.shape==="bolt"){let u=Ea(n,c,a,o),f=Ea(n,c,a,o,r);d.length=u.length,d.pierce=u.penetrated,d.wall=u.end?.cover!=null,d.inZone=f.end?.actor===r.seat;let g=Math.max(0,l.wind-l.age)+f.steps;d.note=d.inZone?(f.penetrated?"\u7A7F\u900F\u540E ":"\u9884\u8BA1 ")+no(g)+" \u89E6\u53CA\u76EE\u6807":d.wall?"\u63A9\u4F53\u622A\u65AD":"\u504F\u79BB\u76EE\u6807"}else if(ua(o))d.note=o.shape==="guard"?"\u67B6\u53CD \xB7 \u8FD1\u8EAB\u8FD8\u51FB\u5708":"\u6B63\u9762\u9632\u5FA1 \xB7 \u84DD\u5F27\u5916\u4E0D\u683C\u6321";else{let u=Fn(e,l,o,r),f=u&&!l.target&&Qt(n,e,r);d.inZone=u&&!f,d.note=f?"\u63A9\u4F53\u963B\u6321":u?o.back&&Ji(r,e)?"\u80CC\u8EAB \xB7 \u53EF\u8FFD\u52A0\u4F24\u5BB3":"\u76EE\u6807\u5728\u8303\u56F4\u5185":Ge(h,r)>o.reach?"\u8D85\u51FA\u8303\u56F4":"\u504F\u79BB\u65B9\u5411",o.shape==="jump"&&!d.inZone&&(d.note="\u7A7A\u5730\u843D\u70B9 "+Ge(e,l.target).toFixed(1)+" \u7C73"),o.travel&&(d.landing=mn(n,e,a,o.travel),d.inZone&&o.shove&&(d.pushed=mn(n,r,ht(e,r),o.shove),d.slam=Ge(r,d.pushed)<o.shove-.025,d.landing=mn(n,e,a,Math.min(o.travel,Math.max(0,Ge(e,d.pushed)-1.12))),d.slam&&(d.note="\u9884\u8BA1\u649E\u5899 \xB7 \u8FFD\u52A0 "+o.wall)))}return d.inZone&&(r.height&&!o.air&&(d.note="\u5BF9\u624B\u817E\u7A7A"),!o.ground&&o.shape!=="circle"&&oi(r,ht(r,c))&&(d.note="\u6B63\u9762\u6709\u76FE")),d}function Mu(n,e,t,i,s,r=!0){let[o,a]=e(t.x,.06,t.z),[l,c]=e(i.x,.06,i.z);n.save(),n.strokeStyle=s,n.lineWidth=2.8,r&&n.setLineDash([9,7]),n.beginPath(),n.moveTo(o,a),n.lineTo(l,c),n.stroke(),n.setLineDash([]),n.translate(l,c),n.rotate(Math.atan2(c-a,l-o)),n.beginPath(),n.moveTo(-12,-6),n.lineTo(0,0),n.lineTo(-12,6),n.stroke(),n.restore()}function BS(n,e,t,i,s){let r=i.reach+(i.width??0);if(!e.obstacles.some(a=>a.hp&&Ge(a,t)<=r+a.r))return;let o=[];for(let a=0;a<80;a++)o.push(a*Math.PI/40);for(let a of e.obstacles)if(a.hp){let l=Math.asin(Math.min(1,a.r/Ge(t,a)));for(let c of[-1,1]){let h=s-ht(t,a)+c*l;for(let d of[-1e-4,1e-4])o.push((h+d+Math.PI*4)%(Math.PI*2))}}n.beginPath();for(let a of o.sort((l,c)=>l-c)){let l=ms(e,t,s-a,r+.06);n.lineTo(Math.cos(a)*l,Math.sin(a)*l)}n.closePath(),n.clip()}function bu(n,e,t,i,s,r){let{m:o,q:a,center:l,preview:c,landing:h}=t,[d,u]=s(l.x,.04,l.z),f=s(l.x+1,.04,l.z)[0]-d,g=s(l.x,.04,l.z+1)[1]-u,x=t.preparing?e.seat?"#ff816e":"#73f5ff":c?"#97e5ff":ua(o)?"#88d6ff":o.ground?"#ffbf5b":o.pierce?"#86ffc4":a.flank?"#ff6d9c":e.seat?"#ff816e":"#73f5ff",p=c?0:a.age/a.wind;i.save();let[m,v]=s(-un[0],.04,-un[1]),[T,_]=s(un[0],.04,un[1]);if(i.beginPath(),i.rect(m,v,T-m,_-v),i.clip(),h){let w=o.shape==="cross"?"#ff6994":x;Mu(i,s,e,h,w);let[y,A]=s(h.x,.04,h.z);i.beginPath(),i.ellipse(y,A,f*.48,g*.48,0,0,Math.PI*2),i.strokeStyle=w,i.lineWidth=2.6,i.stroke(),o.shape==="cross"&&!c&&(i.beginPath(),i.ellipse(y,A,f*.64,g*.64,0,-Math.PI/2,(p*2-.5)*Math.PI),i.lineWidth=5,i.strokeStyle="#fff1db",i.stroke())}if(o.shape==="cross"||o.shape==="flash"){i.restore();return}o.shape==="jump"&&Mu(i,s,e,l,x),t.pushed&&Mu(i,s,n.actors[1-e.seat],t.pushed,t.slam?"#ffe785":"#c4ddff"),i.translate(d,u),i.scale(f,g),i.rotate(Math.PI/2-a.angle);let S=new Path2D,b=t.length;if(o.shape==="arc"||o.shape==="shield")S.moveTo(0,0),S.arc(0,0,b,-o.arc,o.arc),S.closePath();else if(o.shape==="line"||o.shape==="bolt"){let w=o.width??Ai;o.shape==="bolt"&&!t.wall?(S.moveTo(Dn,-w),S.lineTo(b,-w),S.arc(b,0,w,-Math.PI/2,Math.PI/2),S.lineTo(Dn,w),S.arc(Dn,0,w,Math.PI/2,3*Math.PI/2),S.closePath()):S.rect(0,-w,b,w*2)}else S.arc(0,0,b,0,Math.PI*2);if(!a.target&&!ua(o)&&o.shape!=="bolt"&&BS(i,n,l,o,a.angle),i.fillStyle=x,i.globalAlpha=c?.085:o.shape==="bolt"?.055:.09+.08*p,i.fill(S),i.globalAlpha=c?.72:.94,i.lineWidth=2.4/f,i.strokeStyle=x,(c||o.shape==="bolt")&&i.setLineDash([.16,.12]),i.stroke(S),i.setLineDash([]),o.ground){i.save(),i.clip(S),i.globalAlpha=.28,i.lineWidth=.036,i.beginPath();for(let w=-2*b;w<2*b;w+=.56){let y=e.seat?-1:1;i.moveTo(w-b*y,-b),i.lineTo(w+b*y,b)}i.stroke(),i.restore()}if(o.shape==="bolt"){let w=t.pierce?t.pierce.t+Dn:b;i.lineWidth=.055,i.beginPath(),i.moveTo(0,0),i.lineTo(w,0),i.stroke(),t.pierce&&(i.setLineDash([.25,.15]),i.beginPath(),i.moveTo(w,0),i.lineTo(b,0),i.stroke(),i.setLineDash([])),t.wall&&(i.strokeStyle="#ff9576",i.lineWidth=.1,i.beginPath(),i.moveTo(b,-.4),i.lineTo(b,.4),i.stroke())}if(!c)if(i.strokeStyle=ai(e)?"#ffdd78":"#fff8dc",i.globalAlpha=.95,ua(o)){let w=o.arc??Math.PI;i.beginPath(),i.arc(0,0,b,-w,w-2*w*p),i.lineWidth=.1,i.stroke()}else if(o.shape==="bolt"||o.shape==="line"){let w=o.width??Ai;i.beginPath(),i.moveTo(b*p,-w),i.lineTo(b*p,w),i.lineWidth=.075,i.stroke()}else p>0&&(i.scale(p,p),i.lineWidth=.067/p,i.stroke(S));if(i.restore(),!c&&o.ground){let w=e.seat?"#ff9276":"#85fff5",y=(e.seat?"P2 ":"P1 ")+o.name,A=Math.max(70,Math.min(i.canvas.width-70,d+(e.seat?1:-1)*Math.min(118,f*b*.68))),P=Math.max(140,Math.min(i.canvas.height-108,u+g*b*.68));i.save(),i.fillStyle="#08161fe8",i.fillRect(A-52,P-16,104,32),i.fillStyle=w,i.fillRect(A-52,P+14,104*(1-p),3),r(y,A,P+6,18,w),i.restore()}if(!c&&t.inZone&&a.wind>=13){let w=n.actors[1-e.seat];if(w.dash||w.height&&!o.air||!o.ground&&o.shape!=="circle"&&(w.guard||oi(w,ht(w,t.origin))))return;let A=n.actors[1-e.seat],[P,U]=s(A.x,.05,A.z);i.save(),i.strokeStyle="#fff5df",i.fillStyle="#ff644d",i.lineWidth=2,i.beginPath(),i.arc(P+f*.92,U,12,0,2*Math.PI),i.fill(),i.stroke(),i.restore(),r("!",P+f*.92,U+7,18,"#fff")}}function zS(n,e){let t=n.actors[1-e.seat],i=Math.atan2(e.vx,e.vz),s=Math.hypot(e.vx,e.vz),r=Ar(n,e,i,Math.min(e.remaining,s*.65),e.r,e.pierce,e.passed,t);if(r.end?.actor==null)return null;let o=an(e,i,r.length),a=Math.max(1,Math.ceil(r.length/(St*s))),l=t.dash>0||t.guard>0||oi(t,i+Math.PI);return{at:o,ticks:a,defended:l}}function VS(n,e,t,i){for(let s of n.shots){let r=zS(n,s);if(!r||r.ticks<3)continue;let[o,a]=t(s.x,1,s.z),[l,c]=t(r.at.x,1,r.at.z),h=r.defended?"#9ddaff":"#ffca87";e.save(),e.beginPath(),e.moveTo(o,a),e.lineTo(l,c),e.setLineDash([8,9]),e.strokeStyle=h,e.lineWidth=2,e.stroke(),e.beginPath(),e.setLineDash([]),e.arc(l,c,6,0,Math.PI*2),e.stroke(),r.ticks>=8&&i("\u7EA6 "+no(r.ticks),(o+l)/2,(a+c)/2-14,17,h),e.restore()}}function Zg(n,e,t,i,s,r){VS(n,e,t,i),s&&!n.actors[0].action&&!n.actors[0].dash&&bu(n,n.actors[0],s,e,t,i);for(let o of n.actors){let a=o.action,l=r?.[o.seat];if(!a&&!o.stun&&l?.prepare){let c=Ol(n,o,l.prepare,l);bu(n,o,{...c,preparing:!0},e,t,i)}if(a&&a.age<a.wind)bu(n,o,Ol(n,o,a.key,null,!1),e,t,i);else if(a&&a.age===a.wind){let c=n.events.find(h=>h.seat===o.seat&&h.type==="swing");if(c){let h={...o,x:c.x,z:c.z},d=Ol(n,h,a.key,null,!1);bu(n,h,{...d,inZone:!1,landing:null,pushed:null},e,t,i)}}o.dash&&o.departure&&Mu(e,t,o.departure,o,o.seat?"#ff816e":"#73f5ff")}}var no,ua,qg,Hd=ct(()=>{qn();kn();no=n=>(n*St).toFixed(2)+"s",ua=n=>n.shape==="guard"||n.shape==="shield",qg=n=>n.shape==="bolt"?"\u53D1\u5C04":n.shape==="cross"?"\u6362\u4F4D":n.shape==="jump"?"\u843D\u5730":"\u751F\u6548"});function Kg(n){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=x=>{let p={tier:x};for(let[m]of Bl)p[m]=Wd[x].enabled.includes(m);return e.matches&&(p.shake=!1,p.trails=!1),p},i;try{i=JSON.parse(localStorage.getItem($g))}catch{}let s=typeof i?.tier=="string"&&Object.hasOwn(Wd,i.tier)?i.tier:"high",r={};for(let[x]of Bl)typeof i?.effects?.[x]=="boolean"&&(r[x]=i.effects[x]);let o=document.createElement("dialog");o.id="display-settings",o.setAttribute("aria-labelledby","display-settings-title"),o.setAttribute("aria-describedby","display-settings-note"),o.innerHTML=`
    <div class="display-heading">
      <h2 id="display-settings-title">Dev \u9762\u677F</h2>
      <button type="button" class="display-close" aria-label="\u5173\u95ED Dev \u9762\u677F" autofocus>\xD7</button>
    </div>
    <div class="display-options">
      <fieldset class="display-presets">
        <legend>\u753B\u8D28\u9884\u8BBE <span class="display-custom" hidden>\u5DF2\u5FAE\u8C03</span></legend>
        ${Object.entries(Wd).map(([x,{label:p,detail:m}])=>`
            <label class="display-preset">
              <input type="radio" name="display-tier" value="${x}" />
              <span class="display-preset-mark" aria-hidden="true"></span>
              <b>${p}</b><span class="display-detail">${m}</span>
            </label>`).join("")}
      </fieldset>
      <fieldset class="display-effects">
        <legend>\u7279\u6548</legend>
        ${Bl.map(([x,p])=>`
            <label class="display-effect">
              <span>${p}</span>
              <input type="checkbox" role="switch" name="${x}" />
              <span class="display-switch" aria-hidden="true"></span>
            </label>`).join("")}
      </fieldset>
    </div>
    <p id="display-settings-note">\u51FA\u62DB\u8303\u56F4\u3001\u5F39\u9053\u548C\u547D\u4E2D\u63D0\u793A\u59CB\u7EC8\u53EF\u89C1\u3002</p>
  `;let a=document.getElementById("devOptions");o.querySelector(".display-options").before(a),a.hidden=!1;let l=o.querySelectorAll(".display-preset input"),c=o.querySelectorAll(".display-effect input"),h=o.querySelector(".display-custom");function d(){let x=t(s),p={...x,...r};for(let m of l)m.checked=m.value===p.tier;for(let m of c)m.checked=p[m.name];h.hidden=Bl.every(([m])=>x[m]===p[m]),n(p)}function u(){try{localStorage.setItem($g,JSON.stringify({tier:s,effects:r}))}catch{}d()}for(let x of l)x.addEventListener("click",()=>{s=x.value,r={},u()});for(let x of c)x.addEventListener("change",()=>{let p=x.name;x.checked===t(s)[p]?delete r[p]:r[p]=x.checked,u()});o.querySelector(".display-close").addEventListener("click",()=>o.close());let f=x=>{if(x.target!==o)return!1;let{left:p,right:m,top:v,bottom:T}=o.getBoundingClientRect(),{clientX:_,clientY:S}=x;return _<p||_>m||S<v||S>T},g=!1;return o.addEventListener("pointerdown",x=>{g=f(x)}),o.addEventListener("click",x=>{g&&f(x)&&o.close(),g=!1}),o.addEventListener("keydown",x=>x.stopPropagation()),e.addEventListener("change",d),document.body.append(o),d(),{open(x=!1){document.getElementById("devMatch").hidden=x;for(let p of a.querySelectorAll("a"))p.hidden=x;o.open||o.showModal()}}}var $g,Bl,Wd,Jg=ct(()=>{$g="arena.kazekiri.display.v1",Bl=[["shadows","\u573A\u666F\u9634\u5F71"],["particles","\u88C5\u9970\u7C92\u5B50"],["trails","\u88C5\u9970\u62D6\u5C3E"],["shake","\u955C\u5934\u9707\u52A8"],["seals","\u88C5\u9970\u6CD5\u9635"]],Wd={low:{label:"\u8F7B\u91CF",detail:"\u4F4E\u5206\u8FA8\u7387",enabled:[]},medium:{label:"\u5747\u8861",detail:"\u4E2D\u7B49\u5206\u8FA8\u7387",enabled:["particles","trails","seals"]},high:{label:"\u9AD8\u753B\u8D28",detail:"\u9AD8\u5206\u8FA8\u7387",enabled:Bl.map(([n])=>n)}}});function jg(n){let e=new Vn({color:3153972,roughness:.42,metalness:.42}),t=new Vn({color:15907176,metalness:.5}),i=new Pn(1),s=new mi(1,1),r=new Ri(1,.085,5,12),o=new Tt({color:16774334});function a(c){let h=new ut;n.add(h);let d=new Tt,u=(p,m,v,T,_,S,b,w)=>{let y=new mt(p,m);return y.position.set(v,T,_),y.scale.set(S,b,w),h.add(y),y};u(s,e,0,0,0,.53,.49,.48),u(c?i:s,d,0,.08,.28,.47,.44,.35);let f=u(r,t,0,0,0,.58,.58,.58);f.rotation.x=Math.PI/2;let g=[];for(let p of[-1,1]){if(c)u(i,t,p*.53,0,0,.13,.69,.17),u(i,d,p*.49,-.58,0,.085,.23,.1);else{let m=u(i,t,p*.68,.16,-.02,.49,.11,.31);g.push([p,m]),u(i,d,p*.32,.49,-.12,.08,.24,.08).rotation.z=-p*.34}u(s,e,p*.16,.24,.55,.135,.12,.09).rotation.z=-p*.2,u(s,o,p*.16,.28,.62,.05,.055,.05)}c&&(u(i,e,0,.52,0,.78,.31,.75),u(i,d,0,.86,0,.17,.26,.17),u(i,t,0,-.5,0,.45,.31,.45));let x=u(s,new Tt({color:1051172,transparent:!0,opacity:.46,depthWrite:!1}),0,-1,0,.51,.01,.46);return{root:h,light:d,ring:f,shade:x,wings:g}}let l={};return c=>{for(let h of Object.values(l))h.root.visible=!1;for(let h of c.vault?.mobs??[]){let d=h.kind==="lantern",{root:u,light:f,ring:g,shade:x,wings:p}=l[h.kind]??=a(d),m=c.tick*.02,v=(d?1.06:.79)+.1*Math.sin(m*5+h.id);u.visible=!0,u.position.set(h.x,v,h.z),x.position.y=.04-v,u.rotation.y=.48*Math.sin(h.angle),g.rotation.y=m*1.6,f.color.setHex(h.hurt||h.until&&c.tick%12<4?16775655:d?12748031:16737324);for(let[T,_]of p)_.rotation.z=T*(.36+.46*Math.sin(m*24))}}}var Qg=ct(()=>{yi()});function e1(n,e,t,i){let{warning:s,boss:r,second:o}=n.vault;e.save();let[a,l]=t(0,0,0),c=t(1,0,0)[0]-a,h=t(0,0,1)[1]-l;if(GS(n,e,t,i,c,h),HS(n,e,t,i,c,h),n.vault.fountain){let d=n.vault.fountain,[u,f]=t(d.x,.05,d.z);e.save(),e.fillStyle="#116052aa",e.strokeStyle="#74ffe0",e.lineWidth=2.7,e.beginPath(),e.ellipse(u,f,1.15*c,1.15*h,0,0,2*Math.PI),e.fill(),e.stroke(),e.translate(u,f),e.rotate(.016*n.tick),e.setLineDash([4,6]),e.beginPath(),e.arc(0,0,.76*h,0,2*Math.PI),e.stroke(),e.restore(),e.fillStyle="#9dffde",e.fillRect(u-12,f-3,24,6),e.fillRect(u-3,f-12,6,24),i("\u6E05\u5F39 +25",u,d.z<0?f+1.15*h+22:f-1.15*h-9,18,"#a5ffe2")}if(r){let d=n.actors[1],[u,f]=t(d.x,.03,d.z),g=o?"#ff7458":"#ffc866";e.save(),e.translate(u,f),e.scale(c,h),e.rotate(n.tick*.008),e.strokeStyle=g,e.lineWidth=.035,e.setLineDash([.68,.17]),e.beginPath(),e.arc(0,0,1.37,0,Math.PI*2),e.stroke(),e.fillStyle=g;for(let x=0;x<8;x++)e.rotate(Math.PI/4),e.beginPath(),e.moveTo(1.25,0),e.lineTo(1.5,.1),e.lineTo(o?2:1.69,0),e.lineTo(1.5,-.1),e.fill();e.restore()}if(s){let[d,u]=t(s.x,.14,s.z),f=1-(s.until-n.tick)/50;e.lineWidth=2.4;for(let g of s.angles){let x=an(s,g,ms(n,s,g,22,.29)),[p,m]=t(x.x,.14,x.z),v=e.createLinearGradient(d,u,p,m);v.addColorStop(0,"#fff4b5"),v.addColorStop(1,"#ffb62fa8"),e.strokeStyle=v,e.setLineDash([10,8]),e.lineDashOffset=-f*36,e.beginPath(),e.moveTo(d,u),e.lineTo(p,m),e.stroke()}e.setLineDash([]),e.lineWidth=5,e.strokeStyle="#ffda75",e.beginPath(),e.ellipse(d,u,c,h,0,-Math.PI/2,Math.PI*(f*2-.5)),e.stroke()}e.lineCap="round";for(let d of n.shots){if(d.kind!=="orb")continue;let[u,f]=t(d.x,.62,d.z),[g,x]=t(d.x-d.vx*.11,.62,d.z-d.vz*.11),p=d.r*c,m=d.seat?"#ff783d":"#5cfff3",v=e.createLinearGradient(g,x,u,f);v.addColorStop(0,m+"00"),v.addColorStop(1,m),e.strokeStyle=v,e.lineWidth=p*1.2,e.beginPath(),e.moveTo(g,x),e.lineTo(u,f),e.stroke(),e.fillStyle=m,e.strokeStyle="#231625",e.lineWidth=2,e.beginPath(),e.arc(u,f,p,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle="#fffadd",e.beginPath(),e.arc(u,f,p*.56,0,Math.PI*2),e.fill()}e.restore()}function GS(n,e,t,i,s,r){let o=(a,l,c,h)=>{let[d,u]=t(a.x,.09,a.z);e.beginPath(),e.ellipse(d,u,s*l,r*l,0,0,Math.PI*2),e.strokeStyle=c,e.fillStyle=c,e.lineWidth=2.6,e.stroke(),e.globalAlpha=h,e.fill(),e.globalAlpha=1};for(let a of n.vault.rings){let l=(a.until-n.tick)/19;o(a,a.r*(1-l*l),a.won?"#72ffe1":"#ff733c",l*.32)}n.vault.moon&&o(n.vault.moon,n.vault.moon.r,"#74fffb",.1);for(let a of n.vault.mobs){let[l,c]=t(a.x,.07,a.z),h=a.kind==="lantern",d=h?"#e0a4ff":"#ff994d";if(a.until){let f=1-(a.until-n.tick)/(h?48:53);if(!h)o(a,fo,"#ff5937",.07+.09*f),o(a,fo*f,"#ffae56",.12);else{let g=an(a,a.angle,ms(n,a,a.angle,22,.29)),[x,p]=t(g.x,.07,g.z);e.save(),e.lineWidth=3,e.strokeStyle=d,e.setLineDash([12,7]),e.lineDashOffset=-f*24,e.beginPath(),e.moveTo(l,c),e.lineTo(x,p),e.stroke(),e.restore()}}let u=c-(h?76:57);e.fillStyle="#100f1dda",e.fillRect(l-21,u,42,7),e.fillStyle=d,e.fillRect(l-20,u+1,40*a.hp/a.maxHp,5),i(a.until?(h?"\u9501\u5B9A":"\u7206\u7834")+" "+((a.until-n.tick)*.02).toFixed(1):ec[a.kind],l,u-4,17,d)}}function HS(n,e,t,i,s,r){let o=n.vault.secret;if(!o||o.found)return;let a=n.obstacles[o.pillar];if(!a)return;let[l,c]=t(a.x,.05,a.z),[h,d]=t(a.x,o.loose?1.1:2.2,a.z),u=n.tick/50;e.save(),e.fillStyle="#ffbb2615",e.strokeStyle="#ffc359",e.lineWidth=2.8,e.beginPath(),e.ellipse(l,c,s*1.48,r*1.48,0,0,Math.PI*2),e.fill(),e.setLineDash([6,6]),e.lineDashOffset=-u*12,e.stroke(),e.setLineDash([]),e.translate(h,d+3*Math.sin(u*3));let f=o.loose?25:17;e.rotate(Math.PI/4),e.fillStyle="#312010",e.shadowColor="#ffb533",e.shadowBlur=12,e.fillRect(-f,-f,f*2,f*2),e.strokeRect(-f,-f,f*2,f*2),e.shadowBlur=0,e.strokeStyle="#ffe5a3",e.lineWidth=4,e.beginPath(),e.arc(0,-f*.4,f*.29,0,Math.PI*2),e.moveTo(0,-f*.1),e.lineTo(0,f*.63),e.lineTo(f*.3,f*.63),e.moveTo(0,f*.28),e.lineTo(f*.28,f*.28),e.stroke(),e.restore(),i(o.loose?"\u62FE\u53D6\u5BC6\u94A5":"\u51FB\u788E",h,d-f-13,17,"#ffe198")}var t1=ct(()=>{Ra();kn()});function n1(n){let e=[],t=[];function i(l,c,h,d){for(let u of[l,c,h])e.push(...u),t.push(d)}function s(l,c,h,d,u,f=0){let g=[l-c,0,h],x=[l+c,0,h],p=[l+c+f,0,d],m=[l-c+f,0,d];i(g,x,p,u),i(g,p,m,u)}let r=2*Math.PI;for(let l=0;l<120;l++){let c=l*r/120;s(c,.027,.925,.933,0),s(c,.016,.984,1,1),s(c,.006,.87,l%5?.91:.97,1),l%5===0&&i([c-.086,0,.84],[c+.086,0,.84],[c,0,.66],2),l%10===0&&(s(c,.008,.23,.84,0,.52),s(c,-.008,.23,.84,0,-.52));let h=.52+.4*(l*73%127)/127,d=.3+l*19%37/37;i([c-.022,0,h],[c+.028,0,h+.04],[c+.014,d,h],3)}let o=new wt;o.setAttribute("position",new et(e,3)),o.setAttribute("tag",new et(t,1));let a=[0,1].map(()=>{let l=new nn({transparent:!0,depthWrite:!1,side:Pt,blending:xi,uniforms:{phase:{value:0},styleId:{value:0},ink:{value:new Fe},edge:{value:new Fe}},vertexShader:`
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
    }`});l.forceSinglePass=!0;let c=new mt(o,l);return c.frustumCulled=!1,c.visible=!1,n.add(c),c});return{start(l){let c=WS[l.kind];if(!c)return;let h=a[l.seat],d=h.material.uniforms;h.visible=!0,h.position.set(l.x,0,l.z);let u=l.type==="swing"?Math.min(l.r,3.35):l.kind==="forge"?4.65:3.4;h.scale.set(u,1,u),d.ink.value.setHex(c[0]),d.edge.value.setHex(c[1]),d.styleId.value=c[2],d.phase.value=0},update(l){for(let c of a)if(c.visible){let h=c.material.uniforms.phase;h.value+=l/.92,h.value>=1&&(c.visible=!1)}},reset(){for(let l of a)l.visible=!1}}}var WS,i1=ct(()=>{yi();WS={ranger:[3717745,16770714,2],shade:[13115737,16759429,2],warden:[4491484,16766327,1],duelist:[2348742,11534322,2],breaker:[16338206,16760643,1],arcanist:[11757823,16771505,0],prism:[12026879,16768902,0],forge:[16730395,16759362,1],flock:[1308090,13762553,2]}});function o1(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function XS(){let n=document.createElement("canvas");n.width=1536,n.height=864;let e=n.getContext("2d");e.scale(n.width/zl,n.height/Vl),e.translate(zl/2,Vl/2);let t=o1(5219),i=(l,c,h,d,u)=>{e.fillStyle=l,e.fillRect(c,h,d,u)},s=(l,c,h)=>{e.strokeStyle=l,e.lineWidth=c,e.beginPath(),e.moveTo(...h[0]);for(let d=1;d<h.length;d++)e.lineTo(...h[d]);e.stroke()},r=(l,c,h,d,u=1)=>{e.save(),e.translate(l,c),e.scale(1,u);let f=e.createRadialGradient(0,0,0,0,0,h);f.addColorStop(0,d),f.addColorStop(1,"#00000000"),i(f,-h,-h,h*2,h*2),e.restore()};i("#202734",-13,-7.3,26,14.6),r(1,0,13,"#45536d47",.66),r(-10,-5,5.8,"#36a9b35c",.58),r(11.2,-4,5,"#a5327755",.9),r(-11.8,4.7,4.2,"#2b758b71",.57),r(8.2,7.8,6.7,"#9c40565f",.58);for(let l=0;l<240;l++){let c=t()*26-13,h=t()*14.5-7.25;r(c,h,.3+t()*2.2,l%4===0?"#7492a327":"#090e1927",.08+t()*.48)}for(let l=0;l<18500;l++){let c=t()*26-13,h=t()*14.5-7.25;i(l%3===0?"#bacbd718":"#080d171e",c,h,.011+t()*.061,.007+t()*.017)}for(let[l,c,h]of[[-10.3,-6.85,"#6ae8eb"],[9.7,-6.78,"#ee77ba"],[-12.2,2.1,"#88d7e2"],[11.5,4.9,"#de75aa"],[-6.8,6.7,"#6ae8eb"]]){r(l,c,2.9,h+"46",.62);for(let d=0;d<95;d++){let u=(t()-.65)*2.25,f=.12+Math.abs(u)*.63;e.globalAlpha=Math.pow(t(),3)*.43*(1-Math.min(.95,Math.abs(u)/1.5)),i(h,l+(t()-.5)*f*3.5,c+u,.03+t()*f,.008+t()*.032)}e.globalAlpha=1}for(let l of[-5.87,5.82]){s("#09111eae",.043,[[-13,l],[13,l]]),s("#73808b48",.015,[[-13,l+.04],[13,l+.04]]);for(let c of[-8.1,-2.69,2.72,8.16]){let h=Math.sign(l);s("#09111e8c",.035,[[c,l],[c,l+h*1.5]]),i("#5a657674",c+.13,l+h*.28,.052,.052)}}for(let l of[-11.55,11.55])s("#0b131fc2",.048,[[l,-5.86],[l,5.85]]),s("#62788350",.017,[[l+.045,-5.86],[l+.045,5.85]]);e.strokeStyle="#a58a5674",e.lineWidth=.04,e.strokeRect(-12.72,-7.01,25.44,14.02);for(let l of[-1,1]){for(let c of[-11,11]){let h=l*6.52;i("#131822",c-1.31,h-.23,2.62,.46),e.save(),e.beginPath(),e.rect(c-1.31,h-.23,2.62,.46),e.clip();for(let d=-4;d<=4;d++)s("#bb98598d",.125,[[c+d*.34-.14,h+.28],[c+d*.34+.14,h-.28]]);e.restore()}for(let c of[-2.8,0,2.8]){let h=l*12.16;s("#5f879486",.04,[[h-.19,c-.2],[h,c],[h-.19,c+.2]]),s("#5f879486",.04,[[h+.04,c-.2],[h+.23,c],[h+.04,c+.2]])}}e.save(),e.translate(0,-.24);let o=(l,c,h,d,u)=>{e.strokeStyle=d,e.lineWidth=u,e.beginPath(),e.arc(0,0,l,c,h),e.stroke()};o(3.57,0,Su,"#649d9c73",.024),o(2.89,0,Su,"#bb9f6b73",.029);for(let l=0;l<4;l++)o(3.36,.11,Math.PI/2-.11,"#c3a875dc",.048),o(3.44,.26,Math.PI/2-.26,"#7cb4ae96",.02),s("#a5b9aa9c",.043,[[-.19,-3.37],[0,-3.55],[.19,-3.37],[0,-3.19],[-.19,-3.37]]),s("#b29b7592",.026,[[0,-3.68],[0,-4.01],[-.23,-4.24],[0,-4.45],[.23,-4.24],[0,-4.01]]),e.rotate(Math.PI/2);for(let l=0;l<32;l++)s(l%4?"#aba47d73":"#dfbb83aa",.028,[[0,-3.23],[0,l%4?-3.1:-3.02]]),e.rotate(Su/32);for(let l=0;l<4;l++)e.fillStyle="#417f801c",e.strokeStyle="#89bfada9",e.lineWidth=.037,e.beginPath(),e.moveTo(0,-.36),e.bezierCurveTo(-1.43,-.84,-1.16,-1.77,0,-2.63),e.bezierCurveTo(1.16,-1.77,1.43,-.84,0,-.36),e.fill(),e.stroke(),s("#c8aa76ac",.028,[[0,-.64],[.27,-1.37],[0,-2.18],[-.27,-1.37],[0,-.64]]),e.rotate(Math.PI/2);o(.32,0,Su,"#bda272be",.032),e.restore();let a=new Gr(n);return a.colorSpace=An,a.anisotropy=4,a}function pr(){let n=[];function e(t,i,s,r,o,a=0,l=0,c=!0){let h=t.index?t.toNonIndexed():t;h!==t&&t.dispose(),h.rotateZ(l).rotateY(a).translate(s,r,o);let d=h.getAttribute("normal"),u=new Float32Array(d.count*3),f=new Fe(i);for(let g=0;g<d.count;g++){let x=c?.52+.48*Math.max(0,d.getY(g))+.2*Math.max(0,d.getZ(g)):1;u[g*3]=f.r*x,u[g*3+1]=f.g*x,u[g*3+2]=f.b*x}h.setAttribute("color",new Vt(u,3)),h.deleteAttribute("uv"),h.deleteAttribute("normal"),n.push(h)}return{add:e,box:(t,i,s,r,o,a,l,c=0,h=0)=>e(new zn(r,o,a),l,t,i,s,c,h),cylinder:(t,i,s,r,o,a,l,c=8)=>e(new Rn(r,o,a,c),l,t,i,s,Math.PI/c),finish(){let t=fr(n);for(let i of n)i.dispose();return t}}}function qS(n,e){let t=o1(611),i=[3285307,2110535,2504014,3746119,1585982],s=[16489393,9100516,15384485,8303568,11045841],r=new Fe;function o(a,l,c,h,d,u,f){let x=c- -18,p=i[u%i.length];n.box(a,-18+x/2,l,h,x,d,p),n.box(a,c+.04,l,h+.1,.14,d+.1,f?2698566:3356751),n.box(a+h*.17,c+.22,l-d*.12,h*.47,.32,d*.54,p),n.box(a-h*.43,c-x/2,l+d/2+.015,.07,x,.055,3617863),u%4===0&&(n.box(a-h*.19,c+.6,l-d*.1,.053,1.25,.055,5720936),e.box(a-h*.19,c+1.21,l-d*.1,.1,.13,.09,14772634));let m=Math.max(2,Math.floor(h/.39)),v=Math.min(10,Math.floor(x/.46));for(let T=0;T<v;T++){let _=c-.27-T*.43;for(let S=0;S<m;S++){if(t()>(f?.51:.64))continue;let b=a+h*((S+.5)/m-.5);r.set(s[Math.floor(t()*s.length)]).multiplyScalar(f?.24+t()*.36:.36+t()*.54);let w=new ln(.08+t()*.11,.063+t()*.073);e.add(w,r,b,_,l+d/2+.017,0,0,!1)}}if(!f&&u%3===1){let T=u%2?7007713:16414904;n.box(a+h*.29,c-.64,l+d/2+.06,.25,.94,.12,4469837);for(let _=0;_<4;_++)e.box(a+h*.29,c-.31-_*.19,l+d/2+.131,.16,.062,.03,T)}if(!f&&u%5===2){let T=u%2?5821914:16082594;e.box(a,c-.13,l+d/2+.08,h*.83,.035,.026,T),e.box(a,c-.24,l+d/2+.08,h*.54,.019,.022,T)}}for(let a=0;a<3;a++)for(let l=0;l<16;l++){let c=-12.1-a*4.7-t()*1.6,h=(l-7.5)*2.43+(t()-.5)*1.1,d=-8.02-a*1.05+(t()-.5)*2,u=((c+.55)*.826-d)/.563;o(h,c,u,1.14+t()*.94,1.1+t()*.95,l+a*16,a>0)}for(let a of[-1,1])for(let l=0;l<9;l++){let c=a*(14.62+t()*1),h=-9.1+l*2.35;o(c,h,-1.3-t()*4,1.62+t(),1.4+t(),l+61,!1)}for(let a=0;a<15;a++){let l=8.42+t()*1.26;o((a-7)*2.67,l,-.12-t()*2.56,1.18+t()*1.2,1.28+t()*.8,a+73,!1)}}function YS(n,e,t){n.box(0,-.9,0,zl+.4,1.74,Vl+.36,2433846),n.box(0,-.24,0,zl+.58,.23,Vl+.54,ks);for(let i of[-1,1]){let s=i*7.31,r=i<0?.68:.43,o=i<0?s1:r1;n.box(0,.043,s,26.03,.13,.23,io),n.box(0,r,s,26.05,.086,.13,qd),n.box(0,r*.51,s,26.05,.055,.084,1843244);for(let d=-8;d<=8;d++){let u=d*1.59;n.box(u,r*.49,s,.078,r,.089,ks),n.box(u+.33,r+.011,s,.31,.072,.141,io),d%2===0&&(e.box(u,-.078,s+i*.181,.91,.026,.045,o),e.box(u,.078,s-i*.16,.48,.017,.039,o))}let a=i*13.02;n.box(a,.42,0,.14,.09,14.68,qd),n.box(a,.07,0,.23,.16,14.68,io);for(let d=-4;d<=4;d++){let u=d*1.61;n.box(a,.23,u,.092,.48,.072,ks),n.box(a,.425,u+.31,.15,.078,.31,io),e.box(a-i*.16,.075,u,.04,.024,.49,o)}let l=i*11.94,c=-7.51,h=i<0?1.47:1.24;n.box(l,.01,c,.57,.31,.47,Xd),n.box(l,h*.87,c,.066,h*1.76,.066,ks),n.box(l,h*1.27,c,1.1,.049,.061,ks),n.box(l,h*1.58,c,.51,.038,.043,ks),t.box(l,h*1.79,c,.115,.15,.115,i<0?r1:s1);for(let d of[-1,1])n.box(l+d*.43,h*.55,c,.037,h*1.26,.041,ks,0,d*.44);for(let d=0;d<3;d++){let u=-6.9+d*.36,f=i*(8.73+d*.08);n.box(f,.14,u,2.14,.23,.21,Xd),n.box(f,.259,u,2.04,.024,.146,ks);for(let g=-1;g<=1;g++)n.box(f+g*.71,.145,u,.053,.28,.24,io)}}}function ZS(){let n=pr(),e=pr(),t=pr(),i=pr(),s=pr();n.cylinder(0,.079,0,.88,1,.15,io),n.cylinder(0,.158,0,.87,.87,.055,qd),n.cylinder(0,.184,0,.77,.79,.068,Xd),e.cylinder(0,.615,0,.59,.71,.85,3420479),e.cylinder(0,1.079,0,.76,.63,.197,ks),e.cylinder(0,1.202,0,.7,.77,.095,2565688),e.cylinder(0,1.238,0,.46,.46,.035,1712177),t.cylinder(0,1.265,0,.38,.38,.024,4357766),t.add(new Pn(.29).scale(.83,1.22,.83),9564650,0,1.49,0,.37);let r=[[-.15,.98],[-.045,.83],[-.09,.65],[.12,.49],[.032,.36]];for(let o=0;o<4;o++){let a=o*Math.PI/2,l=Math.sin(a),c=Math.cos(a);e.box(l*.639,.62,c*.639,.157,.78,.115,io,a),t.box(l*.713,.63,c*.713,.041,.46,.024,5556691,a),t.box(l*.551,1.219,c*.551,.28,.052,.043,11298909,a);for(let h=1;h<r.length;h++){let[d,u]=r[h-1],[f,g]=r[h],x=f-d,p=g-u,m=(d+f)*.5+.25,v=(u+g)*.5,T=.58+(1.08-v)*.13;i.box(T*l+m*c,v,T*c-m*l,.058,Math.hypot(x,p)+.065,.07,16098475,a,Math.atan2(-x,p))}}for(let o=0;o<9;o++){let a=o*2.399,l=.11+o*.078;s.add(new mi(.28,0).scale(1.42,.7+o*.027,.73),o%3?3617602:5656673,Math.cos(a)*l,.22+o%4*.035,Math.sin(a)*l,a,.33)}return[n.finish(),e.finish(),t.finish(),i.finish(),s.finish()]}function a1(n,e){let t=new ut;t.name="Night roof",n.add(t);let i=new Tt({vertexColors:!0,toneMapped:!1}),s=i.clone(),r=XS(),o=new Tt({map:r,toneMapped:!1}),a=new Tt({color:2104630,toneMapped:!1}),l=new Set;function c(T,_,S=i){l.add(_);let b=new mt(_,S);return T.add(b),b}let h=c(t,new ln(zl,Vl),o);h.rotation.x=-Math.PI/2;let d=c(t,new ln(96,96),a);d.position.y=-17.91,d.rotation.x=-Math.PI/2;let u=pr(),f=pr(),g=pr();qS(u,f),YS(u,f,g),c(t,u.finish()),c(t,f.finish()),c(t,g.finish(),s);let x=ZS(),p=[],m=i.clone();function v(T,_){for(s.color.setScalar(.49+.51*(.5+.5*Math.sin(T*3.7))),m.color.setScalar(.76+.24*Math.sin(T*2.8)**2);p.length<_.length;){let S=new ut;t.add(S),c(S,x[0]);let b=c(S,x[1]),w=c(S,x[2],m),y=c(S,x[3]),A=c(S,x[4]);p.push({group:S,shell:b,energy:w,fractures:y,debris:A})}for(let S=0;S<p.length;S++){let b=p[S],w=_[S];b.group.visible=!!w,w&&(b.group.position.set(w.x,0,w.z),b.group.scale.setScalar(w.r),b.shell.visible=b.energy.visible=w.hp>0,b.fractures.visible=w.hp>0&&w.hp<(w.maxHp||1)*.68,b.debris.visible=w.hp<=0)}}return v(0,e),{update:v,dispose(){t.removeFromParent();for(let T of new Set([...l,...x]))T.dispose();for(let T of[i,m,o,a,s])T.dispose();r.dispose()}}}var zl,Vl,Su,Xd,ks,io,qd,s1,r1,l1=ct(()=>{yi();Dl();zl=25.8,Vl=14.4,Su=Math.PI*2,Xd=2436153,ks=4805216,io=1119004,qd=9729610,s1=6939366,r1=15890349});function Au(n){let e=[],t=[],i=new Fe;function s(a,l,c,h){i.setHex(h);for(let d of[a,l,c])e.push(...d),t.push(i.r,i.g,i.b)}function r(a,l,c,h,d){s(a,l,c,d),s(a,c,h,d)}n(s,r);let o=new wt;return o.setAttribute("position",new et(e,3)),o.setAttribute("color",new et(t,3)),o}function mr(n,e,t,i=0){return Array.from({length:n},(s,r)=>{let o=r/n*Yi+i;return[Math.cos(o)*e,Math.sin(o)*e,t]})}function KS(){return Au((n,e)=>{let t=mr(5,.048,-.88),i=mr(5,.048,.45);for(let s=0;s<5;s++){let r=(s+1)%5;e(t[s],t[r],i[r],i[s],s%2?16771246:13734464)}for(let s of[-1,1])n([0,0,1],[.22*s,0,.25],[0,.1,.37],16448987),n([0,0,1],[.22*s,0,.25],[0,-.1,.37],9235893),e([0,0,-.46],[.14*s,0,-.65],[.17*s,0,-.96],[0,0,-.8],3928747)})}function JS(){return Au((n,e)=>{let t=[[.27,0,-.16],[.035,.24,-.14],[-.25,.03,-.17],[-.03,-.16,-.18]],i=[[.19,0,-.53],[.015,.14,-.51],[-.19,0,-.52],[0,-.1,-.56]],s=[15975423,10705654,4661633,7880916],r=[.035,.065,.98],o=[-.035,-.035,-.91];for(let a=0;a<4;a++){let l=(a+1)%4;n(t[a],t[l],r,s[a]),e(i[a],i[l],t[l],t[a],[16765794,14195772,6765143,12481837][a]),n(i[a],i[l],o,s[(a+2)%4])}n([.035,.243,-.14],[.1,.151,-.03],[.037,.081,.88],16777180);for(let a of[-1,1])n([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.23,.03,-.09],16765021),n([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.16,-.11,-.37],6827670)})}function jS(){return Au((n,e)=>{let i=[mr(8,.24,-.62,Yi/16),mr(8,.37,-.42,Yi/16),mr(8,.43,-.1,Yi/16),mr(8,.39,.18,Yi/16),mr(8,.31,.55,Yi/16),mr(8,.19,.61,Yi/16)],s=[16755555,16770474,16748367,12993316,10037287,6101795,7609891,15289896];for(let r=0;r<8;r++){let o=(r+1)%8,a=s[r],l=[a,r<3?9316646:5839651,a,r<3?8201243:5314594,a];for(let h=0;h<i.length-1;h++)e(i[h][r],i[h][o],i[h+1][o],i[h+1][r],l[h]);n(i[0][r],i[0][o],[0,0,-.65],16741428),n(i[5][r],i[5][o],[0,0,.68],r<4?16774332:16760909);let c=i[3][r];n([c[0],c[1],-.18],[c[0]*.74,c[1]*.74,.48],[c[0]*1.12,c[1]*1.12,.19],16738103)}})}function QS(){return Au((n,e)=>{function i(s,r,o){let a=Math.sin(Math.PI*s);return[.47*a-.32*s-r*a,o*a,.71-s*1.49]}for(let s=0;s<16;s++){let r=s/16,o=(s+1)/16,a=i(r,0,.015),l=i(o,0,.015),c=i(r,.13,.08),h=i(o,.13,.08),d=i(r,.29,-.025),u=i(o,.29,-.025),f=i(r,.34,-.018),g=i(o,.34,-.018);e(a,l,h,c,s<7?13041627:7597744),e(c,h,u,d,s%4===2?1549172:492384),e(d,u,g,f,1195832),e(f,g,l,a,1469268),(s===5||s===8||s===11)&&n(i(r,.12,.085),i(o,.29,-.023),i(r,.29,-.023),6806438)}})}function h1(n,e,t,i,s=ls){let r=new Float32Array(t*12),o=new Float32Array(t*16),a=new Uint16Array(t*6);for(let P=0;P<t;P++){let U=P*4;a.set([U,U+1,U+2,U,U+2,U+3],P*6)}let l=new wt;l.setIndex(new Vt(a,1));let c=new Vt(r,3).setUsage(Wi),h=new Vt(o,4).setUsage(Wi);l.setAttribute("position",c),l.setAttribute("ink",h),l.setDrawRange(0,0);let d=new nn({vertexShader:n3,fragmentShader:i3,side:Pt,blending:s,transparent:!0,depthWrite:!1,forceSinglePass:!0}),u=new mt(l,d);u.name=e,u.frustumCulled=!1,u.renderOrder=i,n.add(u);let f=0,g=0,x=0,p=0,m=1,v=0,T=0,_=1;function S(P,U,O,q,k){g=P,x=U,p=O,T=q,_=k,m=k,v=-q}function b(P,U,O,q,k,H){let X=P*3,G=P*4;r[X]=g+U*m+q*T,r[X+1]=x+O,r[X+2]=p+U*v+q*_,o[G]=k.r,o[G+1]=k.g,o[G+2]=k.b,o[G+3]=H}function w(P,U,O,q,k,H,X,G,Q,J,D,V,W,oe,Te=oe){if(f>=t)return;let Y=f++*4;b(Y,P,U,O,W,oe),b(Y+1,q,k,H,W,oe),b(Y+2,X,G,Q,W,Te),b(Y+3,J,D,V,W,Te)}function y(){l.setDrawRange(0,f*6),c.clearUpdateRanges(),h.clearUpdateRanges(),f>0&&(c.addUpdateRange(0,f*12),h.addUpdateRange(0,f*16),c.needsUpdate=!0,h.needsUpdate=!0),u.visible=f>0,f=0}function A(){l.dispose(),d.dispose()}return{origin:S,quad:w,commit:y,dispose:A}}function Tu(n,e,t,i,s,r,o,a,l){let c=r*.24,h=.1,d=-.31,u=o*.16,f=l;for(let g=1;g<=e;g++){let x=g/e,p=r*(.24+.64*x)+Math.sin(x*4.5-t)*s*x,m=.1+Math.sin(x*5.1-t*.7)*s*x*.8+x*.06,v=-.31-x*i,T=o*((1-x)*Math.sin(Math.PI*x)+.13*(1-x)),_=l*(1-x)**.72;n.quad(c-u,h,d,c+u,h+u*.48,d,p+T,m+T*.48,v,p-T,m,v,a,f,_),c=p,h=m,d=v,u=T,f=_}}function Yd(n,e,t,i,s,r,o,a){n.quad(e-s,t,i,e,t+.06*r,i+r,e+s,t,i,e,t-.06*r,i-r,o,a)}function s3(n,e,t,i,s,r,o,a){for(let l=0;l<r;l++){if(l%5===4)continue;let c=i+l/r*Yi,h=i+(l+.9)/r*Yi,d=Math.cos(c)*e,u=Math.sin(c)*e,f=Math.cos(h)*e,g=Math.sin(h)*e;n.quad(d,u,t+u*.34,d*s,u*s,t+u*.4,f*s,g*s,t+g*.4,f,g,t+g*.34,o,a)}}function u1(n){let e=new ut;e.name="Arena projectile trails",n.add(e);function t(S,b,w,y=0){let A=new di(b,w,wu);return A.name=S,A.count=0,A.frustumCulled=!1,A.renderOrder=y,A.instanceMatrix.setUsage(Wi),e.add(A),A}let i=new Tt({vertexColors:!0,side:Pt}),s={arrow:t("Longbow arrow",KS(),i),ray:t("Crystal lance",JS(),i),slug:t("Copper piston",jS(),i),feather:t("Folded jade knife",QS(),i)},r=Object.values(s),o=new ln(2,2).rotateX(-Math.PI/2),a=new nn({vertexShader:e3,fragmentShader:t3,transparent:!0,depthWrite:!1}),l=t("Projectile ground shadows",o,a,2),c=h1(e,"Swept projectile ribbons",wu*50,3),h=h1(e,"Projectile shock rings and stars",wu*37,4,xi),d=new Ft,u=Object.fromEntries(Object.entries(c1).map(([S,b])=>[S,{ink:new Fe(b.ink),edge:new Fe(b.edge),light:new Fe(b.light)}])),f=!0,g=!0,x=!0,p=!1;function m(S,b,w,y,A,P,U,O,q){d.position.set(b,w,y),d.rotation.set(0,A,P,"YXZ"),d.scale.set(U,O,q),d.updateMatrix(),S.setMatrixAt(S.count++,d.matrix)}function v(S,b){if(p)return;let w=Number.isFinite(b)?b:0;for(let y of r)y.count=0;l.count=0;for(let y of S?.shots??[]){if(l.count>=wu)break;let A=y.kind;if(!Object.hasOwn(s,A))continue;let{x:P,z:U,vx:O,vz:q}=y;if(!Number.isFinite(P)||!Number.isFinite(U)||!Number.isFinite(O)||!Number.isFinite(q))continue;let k=c1[A],H=u[A],X=Number.isFinite(y.id)?y.id%997*.618:0,G=Math.atan2(O,q),Q=Math.sin(G),J=Math.cos(G),D=w*(A==="slug"?21:11)+X,V=Number.isFinite(y.r)&&y.r>0?Math.min(1.65,Math.max(.7,y.r/k.r)):1,W=A==="feather"&&y.returning,oe=$S+Math.sin(D*.58)*.065,Te=A==="ray"?D*.2:Math.sin(D*.78)*(A==="feather"?.36:.12);m(s[A],P,oe,U,G,Te,V,V,V),m(l,P,.042,U,G,0,V*.53,1,V*(A==="ray"?.97:.76)),c.origin(P,oe,U,Q,J),h.origin(P,oe,U,Q,J);let Y=k.length*(W?1.15:1)*(.91+.09*Math.cos(D));if(g){let ie=f?12:8;Tu(c,ie,D,Y,.2,0,k.width*1.7,H.ink,.6),Tu(c,ie,D,Y*.91,.2,0,k.width*.72,H.edge,.94),Tu(c,ie,D+.7,Y*.79,.27,.52,k.width*.49,H.light,.68),(f||W)&&Tu(c,ie,D+2.3,Y*.83,.29,-.29,k.width*.41,H.edge,.86)}if(!x)continue;let ee=Math.pow(.5+.5*Math.sin(D*.81),6),C=A==="ray"?.78:.48,N=.65+ee*.11;Yd(h,.035,.2,C,.038+.075*ee,.25+.26*ee,H.light,N),Yd(h,.035,.2,C,.18+.15*ee,.047+.05*ee,H.light,N);let L=f?13:6;for(let ie=0;ie<L;ie++){let ce=w*(.8+ie%4*.24)+ie*.373+X,ye=ce-Math.floor(ce),Se=(ie%2?1:-1)*(.18+ye*.55)+.12*Math.sin(ie*9),ae=.12+ye*.34*Math.sin(ie*3.54),se=Math.sin(Math.PI*ye)*(W?.91:.65),he=(.018+ie%3*.014)*(1-ye*.51);Yd(h,Se,ae,-.3-ye*Y,he,he*(2+ie%5),ie%3?H.edge:H.light,se)}if(A==="slug"){let ie=D/Yi-Math.floor(D/Yi);s3(h,.46+ie*.49,.36-ie*.67,D*.1,.91,f?22:13,H.light,.78*(1-ie))}}for(let y of r)y.instanceMatrix.needsUpdate=y.count>0;l.instanceMatrix.needsUpdate=l.count>0,c.commit(),h.commit()}function T(S){f=S.tier==="high",g=S.trails,x=S.particles}function _(){if(!p){p=!0,e.removeFromParent();for(let S of r)S.dispose(),S.geometry.dispose();i.dispose(),l.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose(),e.clear()}}return{update:v,dispose:_,setQuality:T}}var wu,$S,Yi,c1,e3,t3,n3,i3,f1=ct(()=>{yi();wu=64,$S=1,Yi=Math.PI*2,c1={arrow:{r:.29,length:2.9,width:.095,ink:1543492,edge:7798704,light:16771738},ray:{r:.3,length:3.4,width:.17,ink:7812052,edge:14721279,light:16768907},slug:{r:.52,length:2.35,width:.27,ink:12987428,edge:16740670,light:16769428},feather:{r:.24,length:2.85,width:.15,ink:30811,edge:5373889,light:15728606}};e3=`
  varying vec2 local;
  void main() {
    local = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,t3=`
  varying vec2 local;
  void main() {
    float shade = 1.0 - smoothstep(.12, 1.0, length(local));
    gl_FragColor = vec4(.013, .006, .025, .58 * shade * shade);
    #include <colorspace_fragment>
  }
`,n3=`
  attribute vec4 ink;
  varying vec4 paint;
  void main() {
    paint = ink;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,i3=`
  varying vec4 paint;
  void main() {
    gl_FragColor = paint;
    #include <colorspace_fragment>
  }
`});function Eu(n,e=0,t=0,i=0){let s=new ut;return s.position.set(e,t,i),n.add(s),s}function so(n,e,t,i,s,r,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),o&&c.rotateX(o),a&&c.rotateY(a),l&&c.rotateZ(l),c.translate(i,s,r),p1.setHex(t);let h=c.getAttribute("position"),d=new Float32Array(h.count*3);for(let u=0;u<h.count;u++)p1.toArray(d,u*3);c.setAttribute("color",new Vt(d,3)),n.pieces.push(c)}function it(n,e,t,i,s,r,o,a,l=0){fa.has("sphere")||fa.set("sphere",new Xr(1,12,8));let c=fa.get("sphere").clone().scale(r,o,a);so(n,c,e,t,i,s,0,0,l),c.dispose()}function _n(n,e,t,i,s,r,o,a,l=0,c=0,h=0){fa.has("box")||fa.set("box",new zn(1,1,1));let d=fa.get("box").clone().scale(r,o,a);so(n,d,e,t,i,s,l,c,h),d.dispose()}function vt(n,e,t,i,s,r,o,a,l=1,c=10,h=0){let d=new Rn(r,o,a,c).scale(1,1,l);so(n,d,e,t,i,s,0,0,h),d.dispose()}function _t(n,e,t,i,s,r,o=5,a=1){let l=new z(...t),c=new z(...i),h=c.clone().sub(l),d=h.length(),u=new Cn().setFromUnitVectors($d,h.normalize()),f=new Rn(r,s,d,o).scale(1,1,a);f.applyQuaternion(u),l.add(c).multiplyScalar(.5),so(n,f,e,l.x,l.y,l.z),f.dispose()}function cn(n,e,t,i,s,r=0,o=0,a=0){let l=new zi;l.moveTo(...t[0]);for(let h of t.slice(1))l.lineTo(...h);l.closePath();let c=new Wr(l,{depth:s,bevelEnabled:!1});so(n,c,e,r,o,i,0,0,a),c.dispose()}function xr(n,e,t,i,s,r,o,a=0,l=0,c=0){let h=new Ri(r,o,5,18);so(n,h,e,t,i,s,a,l,c),h.dispose()}function o3(n,e){for(let t of n){let i=new mt(fr(t.pieces),t.lightMaterial??e);i.castShadow=!t.lightMaterial,i.receiveShadow=!0,t.add(i);for(let s of t.pieces)s.dispose();delete t.pieces,delete t.lightMaterial}}function a3(n,e,t){let i=e,s=i.width;vt(n,i.cloth,0,.37,0,.332*s,.213*s,.52,.66,8),it(n,i.armor,0,.48,.08,.325*s,.244,.174),vt(n,i.shadow,0,.144,0,.249*s,.256*s,.122,.78,10),vt(n,i.hem,0,.177,0,.257*s,.255*s,.022,.79,10),vt(n,i.fold,0,.103,0,.257*s,.257*s,.022,.79,10);let r=[[-.12,-.038],[-.067,-.072],[.15,.2],[.11,.232]],o=[[.13,-.14],[.165,-.105],[-.134,.223],[-.177,.202]];cn(n,i.shadow,r,.181,.026,0,.38),cn(n,i.hem,o,.182,.029,0,.403);for(let l=0;l<3;l++){let c=.25+l*.067;for(let h of[-1,1])_n(n,l===2?i.hem:i.armor,h*.141,c,.206,.149,.046,.037,0,h*.41,h*.07),it(n,i.gold,h*.128,c+.01,.229,.016,.016,.012)}cn(n,i.gold,[[0,.054],[.052,0],[0,-.054],[-.052,0]],.202,.026,0,.144),cn(n,i.fold,[[0,.028],[.028,0],[0,-.028],[-.028,0]],.228,.007,0,.144),vt(n,i.scarf,0,.675,0,.225,.244,.136,.88,10,-.11);let a=[[-.198,.077],[.198,.121],[.159,.016],[.073,-.098],[-.028,-.076],[-.161,-.011]];if(cn(n,i.scarf,a,.164,.036,0,.627),_t(n,i.edge,[-.167,.672,.207],[.165,.715,.207],.015,.009),_t(n,i.fold,[-.115,.613,.205],[.114,.65,.207],.017,.009),it(n,i.scarf,-.202,.667,-.11,.159,.098,.132,-.24),t==="gale"){_t(n,i.gold,[-.255,.632,.147],[.201,.224,.207],.029,.027,7);for(let l=0;l<8;l++){let c=l/8;_n(n,i.fold,Bt(-.248,.203,c),Bt(.628,.224,c),Bt(.177,.24,c),.063,.009,.019,0,0,-.25)}}_t(n,i.shadow,[.46,-.142,-.234],[-.53,.224,-.247],.055,.047,7),_t(n,i.hem,[.42,-.127,-.273],[-.43,.19,-.286],.023,.014,5);for(let l of[.17,.68,.93])it(n,i.gold,Bt(.46,-.53,l),Bt(-.142,.224,l),-.246,.062,.061,.058)}function l3(n,e,t){vt(n,e.shadow,0,-.03,0,.118,.14,.195),it(n,e.hair,0,.204,-.031,.283,.321,.245),it(n,e.skin,0,.176,.038,.247,.273,.225);for(let s of[-1,1])it(n,e.shade,s*.232,.156,.005,.058,.082,.064,s*.21),it(n,e.gold,s*.245,.114,.037,.022,.032,.023);let i=[[-.233,.121],[-.143,.099],[0,.144],[.148,.102],[.233,.123],[.204,-.01],[.091,-.105],[-.086,-.104],[-.202,-.007]];it(n,e.shadow,0,.025,.089,.228,.146,.169),cn(n,e.shadow,i,.168,.056,0,.021),cn(n,e.armor,[[-.143,.089],[0,.134],[.142,.078],[.083,.019],[.059,-.051],[-.064,-.051],[-.112,.035]],.213,.049,0,.015);for(let s of[-1,1])_t(n,e.hem,[s*.052,-.026,.268],[s*.137,.038,.229],.011,.011),it(n,e.shadow,s*.108,.225,.231,.099,.052,.026,s*.16),it(n,16772832,s*.107,.225,.253,.077,.029,.016,s*.17),it(n,e.iris,s*.105,.227,.268,.025,.029,.009),it(n,e.shadow,s*.103,.227,.277,.012,.019,.006),it(n,16774876,s*.104-.009,.238,.279,.008,.009,.005),_t(n,e.hair,[s*.041,.267,.257],[s*.178,.299,.217],.021,.025);t!=="gale"&&(vt(n,e.hem,0,.32,0,.266,.273,.083,.91,10,-.11),cn(n,e.gold,[[-.103,.045],[.108,.033],[.105,-.036],[-.118,-.041]],.241,.014,-.015,.322),cn(n,e.shadow,[[-.044,-.02],[0,.025],[.043,-.02],[0,-.012]],.256,.006,-.014,.322),t==="ember"?([[[-.179,.346,.095],[-.346,.496,.095],.122],[[-.151,.39,.169],[-.279,.521,.249],.111],[[-.069,.419,.181],[-.109,.565,.268],.104],[[.062,.432,.129],[.158,.594,.14],.108],[[.148,.413,.095],[.31,.519,.152],.137],[[.179,.36,.092],[.295,.28,.194],.12],[[-.177,.353,.131],[-.259,.21,.171],.11]].forEach(([r,o,a],l)=>_t(n,l===3?e.strand:e.hair,r,o,a,.003,5,.67)),it(n,e.hair,0,.425,-.053,.244,.168,.215)):(it(n,e.hair,0,.407,-.047,.276,.162,.255),_t(n,e.hair,[-.072,.41,.177],[-.276,.158,.172],.132,.008,6,.76),_t(n,e.strand,[-.136,.398,.191],[-.265,.18,.181],.046,.006,5,.67),_t(n,e.hair,[.135,.411,.154],[.266,.207,.145],.129,.008,6,.79),_t(n,e.hair,[.205,.34,.012],[.265,.04,.049],.112,.011,6,.81),_t(n,e.strand,[-.022,.492,.094],[.155,.385,.228],.045,.007,5,.67)))}function c3(n,e){let t=Eu(n,0,.362,-.027);t.rotation.x=-.095,t.rotation.z=-.075,t.pieces=[],vt(t,5785395,0,0,0,.552,.562,.049,.94,20),vt(t,11239754,0,.104,0,.27,.551,.184,.94,20),vt(t,14529905,0,.224,0,.08,.272,.062,.94,20),xr(t,15521175,0,.011,0,.54,.024,Math.PI/2);for(let i of[.121,.183,.258,.326,.398,.466,.512]){let s=i<=.27?Bt(.255,.196,(i-.08)/.19):Bt(.196,.012,(i-.27)/.281);xr(t,i>.3?13344867:15585941,0,s,0,i,.012,Math.PI/2)}for(let i=0;i<20;i++){let s=i*Math.PI/10,r=Math.cos(s),o=Math.sin(s)*.94;_t(t,i%2?14728579:9728577,[r*.074,.257,o*.074],[r*.272,.198,o*.272],.008,.009),_t(t,i%2?14072445:9531458,[r*.271,.199,o*.271],[r*.543,.018,o*.543],.011,.01)}xr(t,e.hem,0,.155,0,.333,.016,Math.PI/2);for(let i of[-1,1])_t(t,e.gold,[i*.336,.064,.143],[i*.206,-.309,.159],.022,.02,7);return it(t,e.scarf,-.503,.011,.09,.056,.058,.048),t}function h3(n,e,t,i,s,r){let o=r*.5,a=i===3?[[-o,.015],[o,-.014],[o*.91,-s*.43],[o*.46,-s*.28],[-o*.12,-s],[-o*.73,-s*.54]]:[[-o,.009],[o,-.024],[o*.86,-s*1.08],[-o*.9,-s]];cn(n,i%2?e.scarf:e.fold,a,-.017,.045),cn(n,e.scarf,[[-o*.94,.002],[o,-.021],[o*.2,-s*.28],[-o*.67,-s*.85]],.027,.009),_t(n,e.edge,[o*.74,-.038,.032],[o*(i===3?.37:.65),-s*.75,.032],.012,.007),t==="ember"&&cn(n,e.edge,[[-o*.78,-s*.42],[-o*.44,-s*.59],[-o*.74,-s*.78]],.035,.005)}function u3(n,e,t,i,s,r){vt(n,i.cloth,0,-.17,0,.158,.12,.363,.92,8),it(n,i.armor,s*.007,-.064,.031,.171,.135,.174);for(let o=0;o<3;o++){let a=-.12-o*.074;_n(n,o===0?i.hem:i.armor,s*.024,a,.105,.249-o*.027,.059,.116,-.07,s*.18,s*.15),_n(n,i.gold,s*.057,a,.172,.018,.025,.008,0,0,s*.15)}r==="gale"&&(vt(n,i.gold,0,-.237,.008,.133,.138,.041,.95,9),vt(n,i.fold,0,-.267,.008,.131,.136,.025,.95,9)),vt(e,i.shadow,0,-.121,0,.116,.084,.291,.95,8),_n(e,i.armor,0,-.129,.083,.153,.21,.065,.05,0,0);for(let o=0;o<3;o++)_n(e,o===1?i.hem:i.fold,0,-.072-o*.067,.122,.174-o*.017,.027,.014,0,0,s*.2);it(t,i.shadow,0,-.035,.023,.1,.105,.09),it(t,i.skin,0,-.091,.041,.092,.041,.065),it(t,i.skin,-s*.072,-.038,.072,.041,.057,.041)}function m1(n,e,t,i,s){vt(n,i.cloth,0,-.23,0,.173,.129,.47,.91,8),it(n,i.shadow,0,-.374,.01,.131,.154,.132);let r=[[-.162,.165],[.159,.124],[.153,-.151],[.09,-.217],[-.114,-.159]];cn(n,i.armor,r,.109,.058,0,-.145,s*.16);for(let o=0;o<3;o++)_n(n,o===2?i.hem:i.shadow,.009*s,-.103-o*.084,.179,.26-o*.017,.024,.012,0,0,s*.15),it(n,i.gold,s*.073,-.065-o*.093,.182,.015,.013,.009);vt(e,i.shadow,0,-.184,0,.127,.086,.405,.94,8),it(e,i.armor,0,-.047,.084,.119,.103,.069),cn(e,i.hem,[[-.074,.059],[.083,.055],[.059,-.162],[0,-.211],[-.057,-.15]],.076,.033,0,-.128);for(let o=0;o<3;o++)_n(e,o%2?i.shadow:i.armor,0,-.16-o*.054,.099,.174,.024,.069,0,0,s*.16);it(t,i.shadow,0,-.037,.077,.108,.096,.187),_n(t,i.armor,0,-.083,.071,.207,.055,.321),_n(t,i.hem,0,-.011,.133,.178,.031,.089,-.16,0,s*.2),_t(t,i.shadow,[0,-.016,.231],[0,-.074,.265],.014,.012)}function f3(n,e){vt(n,e.shadow,0,-.026,0,.044,.048,.348,.93,8);for(let s=0;s<5;s++)_n(n,e.scarf,0,-.151+s*.062,.039,.071,.033,.015,0,0,s%2?.42:-.42);vt(n,e.gold,0,-.199,0,.055,.049,.047,.89,7),vt(n,e.gold,0,.162,0,.131,.119,.043,.69,8),vt(n,14995626,0,.208,0,.065,.064,.063,.55,6),cn(n,6847897,[[-.055,.208],[.052,.208],[.039,.791],[.002,1.28],[-.093,1.475],[-.11,1.276],[-.077,.801]],-.035,.07);let i=[[-.056,.242],[-.021,.242],[-.042,.805],[-.064,1.286],[-.093,1.474],[-.11,1.276],[-.077,.801]];cn(n,15268863,i,.035,.007),cn(n,11856114,i,-.042,.007),_t(n,13822455,[.052,.23,.037],[.037,.785,.037],.016,.011,5)}function d3(n,e,t){vt(n,e.cloth,0,.37,0,.334*e.width,.211*e.width,.57,.69,8),it(n,e.cloth,0,.49,.037,.32*e.width,.224,.192),vt(n,e.scarf,0,.13,0,.259*e.width,.265*e.width,.137,.76,8);for(let i of[-1,1])if(t==="forge")_t(n,e.shadow,[i*.269,.62,.174],[i*.099,.179,.213],.064,.051,6),_n(n,e.hem,i*.158,.337,.224,.1,.091,.033,0,0,i*.33);else{let s=t==="prism"?.22:.17;cn(n,e.armor,[[0,.45],[i*s,.66],[i*.287,.55],[i*.158,.21]],.184,.022),_t(n,e.gold,[i*s,.66,.208],[i*.047,.36,.224],.018,.013)}t==="prism"?(xr(n,e.gold,0,.325,.238,.062,.014),it(n,e.edge,0,.325,.238,.021,.028,.014)):t==="forge"?(_n(n,e.scarf,.225,.08,.196,.146,.249,.052,.18,.2,-.21),_n(n,e.gold,0,.12,.218,.186,.107,.027,0,0,.11)):cn(n,e.hem,[[0,.524],[.088,.463],[0,.317],[-.088,.463]],.224,.015)}function _1(n,e,t){vt(n,e.shade,0,-.035,0,.114,.135,.187),it(n,e.skin,0,.183,.029,t?.216:.258,t?.254:.288,.224),it(n,e.skin,0,.162,.248,.047,.063,.051);for(let i of[-1,1])it(n,e.skin,i*(t?.209:.252),.146,.016,.055,.074,.057,i*.2),it(n,e.shade,i*.103,.221,.23,.071,.029,.026,i*-.16),_t(n,e.hair,[i*.045,.256,.251],[i*.157,.278,.212],.018,.013);it(n,e.shade,0,.076,.237,.064,.016,.021)}function p3(n,e,t,i,s){_1(n,t,!0);let r=s(n);it(n,t.hair,0,.287,-.052,.25,.229,.227);let o=i(n,0,.308,-.355);xr(o,t.gold,0,0,0,.523,.036),xr(o,t.edge,0,0,0,.437,.018);for(let c=0;c<12;c++){let h=c*Math.PI/6,d=Math.sin(h),u=Math.cos(h),f=c%3===0?.624:.536;_t(o,t.gold,[d*.428,u*.428,0],[d*f,u*f,0],.019,.012),c%3===0&&it(o,t.edge,d*f,u*f,0,.033,.033,.029)}let a=[],l=[];for(let c of[-1,1]){it(r,t.iris,c*.103,.223,.258,.051,.016,.009,c*-.17),it(n,t.gold,c*.235,.057,.068,.027,.075,.025,c*.16);for(let u=0;u<2;u++){let f=i(n,c*(.185+u*.049),.33-u*.08,-.075+u*.12),g=.72-u*.13;for(let x=0;x<8;x++){let p=.06-x*.003,m=-x*g/8;it(f,x%2?t.strand:t.hair,c*(.02*(x%2)+x*.014),m,-x*.009,p,.092,p,c*(x%2?.38:-.36))}it(f,t.gold,c*.096,-g*.82,-.065,.043,.034,.046),a.push({tail:f,side:c,braid:u})}let h=i(e,c*.145,.14,-.1),d=[[-.12,0],[.12,0],[c*.18,-.67],[-c*.049,-.78],[-c*.162,-.55]];cn(h,t.armor,d,-.017,.032),_t(h,t.gold,[c*.12,0,.018],[c*.18,-.67,.018],.017,.013),_t(h,t.gold,[c*.18,-.67,.018],[-c*.049,-.78,.018],.013,.014),l.push({panel:h,side:c})}return(c,h,d,u,f)=>{o.rotation.set(-.72-.1*d,0,.18*c+f);for(let{tail:g,side:x,braid:p}of a)g.rotation.set(.28+h*.78+d*.5,x*.12,x*.07+.15*Math.sin(c*6.2+p));for(let{panel:g,side:x}of l)g.rotation.set(.33+h*.88+d*.62+u*.14,0,x*(.12+.07*Math.sin(c*6)))}}function m3(n,e,t){_1(n,t,!1),it(n,t.hair,0,.051,.096,.217,.156,.162),it(n,t.hair,0,.1,.239,.126,.043,.043);for(let i of[-1,1])it(n,16770507,i*.104,.222,.254,.048,.012,.01,i*-.16),it(n,t.hair,i*.099,.222,.264,.013,.015,.008),_t(e,t.skin,[i*.252,.578,0],[i*.389,.586,.012],.12,.129,8)}function gr(n,e,t,i,s){let r=new wt;r.setAttribute("position",new et([...t,...i,...s,...t,...s,...i],3)),r.computeVertexNormals(),so(n,r,e,0,0,0),r.dispose()}function g3(n,e,t,i){it(n,t.cloth,0,.211,-.04,.288,.306,.256),_t(n,t.cloth,[0,.374,-.154],[0,.585,-.252],.171,.006,5,.83),it(n,t.shadow,0,.202,.128,.246,.253,.161),cn(n,15986660,[[-.21,.337],[0,.401],[.21,.337],[.188,.129],[0,.044],[-.188,.129]],.253,.042);let s=[0,.082,.568],r=[0,.253,.306];for(let a of[-1,1]){let l=[a*.134,.142,.293];gr(n,a>0?15921641:14081239,r,l,s),gr(n,12044740,l,[0,.061,.273],s),cn(n,t.shadow,[[a*.044,.226],[a*.186,.276],[a*.165,.235],[a*.067,.205]],.298,.007),_t(n,t.gold,[a*.079,.291,.305],[a*.17,.331,.305],.018,.013)}let o=[-1,1].map(a=>{let l=i(e,a*.177,.576,-.198);for(let c=0;c<4;c++){let h=[a*c*.104,-c*.07,-c*.008],d=[a*(.82-c*.05),-.387-c*.139,-.045],u=[a*(.5-c*.043),-.29-c*.112,.099],f=[a*(.135+c*.093),-.257-c*.071,-.046];gr(l,t.armor,h,d,u),gr(l,t.fold,h,u,f),gr(l,t.shadow,f,u,d),_t(l,t.hem,u,d,.012,.004)}return l});return(a,l,c,h,d,u)=>{o.forEach((f,g)=>{let x=g?1:-1,p=.1*Math.sin(a*7+g);f.rotation.set(.83+l*.32+c*.31+u*.29,x*(.12+h*.79-d*.45+p),x*(-.13-.2*u))})}}function x3(n,e,t,i,s,r,o){if(r!=="forge"){vt(n,i.cloth,0,-.172,0,.148,.1,.354,.91,8),vt(e,i.armor,0,-.124,0,.108,.089,.285,.91,8),vt(e,i.gold,0,-.236,0,.095,.098,.049,.89,8),it(n,i.armor,s*.02,-.04,.016,.147,.12,.132),it(t,r==="prism"?i.skin:i.shadow,0,-.034,.025,.091,.099,.078);return}it(n,i.skin,0,-.129,0,.173,.229,.148),it(n,i.shade,0,-.312,0,.115,.104,.117),vt(e,i.shadow,0,-.12,0,.138,.176,.296,.9,8);for(let c=0;c<3;c++)vt(e,c===1?i.hem:i.armor,0,-.05-c*.09,0,.139+c*.018,.153+c*.016,.071,.9,8);_n(t,i.shadow,0,-.09,.07,.39,.253,.285),_n(t,i.armor,0,-.058,.063,.365,.183,.31,.14,0,0);let a=o(t);for(let c=0;c<4;c++){let h=(c-1.5)*.096,d=-.195+.02*Math.abs(c-1.5);_n(t,i.hem,h,d,.091,.084,.156,.285,.08,0,h*.43),_n(t,i.armor,h,d-.054,.12,.076,.043,.219,.08,0,h*.43),_t(a,i.edge,[h-.031,d+.035,.237],[h+.015,d-.025,.239],.012,.006)}it(t,i.armor,-s*.178,-.05,.163,.069,.101,.089,s*.49);let l=[[-.151,.002,.224],[-.06,-.034,.222],[.004,-.011,.219],[.08,-.046,.222],[.152,-.006,.221]];l.slice(1).forEach((c,h)=>_t(a,i.edge,l[h],c,.012,.01))}function y3(n,e,t){vt(n,e.shadow,0,.245,0,.043,.059,.876,.97,7),vt(n,e.gold,0,.31,0,.032,.041,.588,.93,8);for(let i of[-.17,.09,.593])vt(n,e.hem,0,i,0,.058,.055,.057,.9,7);xr(n,e.gold,0,.73,0,.173,.024),xr(n,e.gold,0,.73,0,.173,.013,0,Math.PI/2),it(t(n),e.iris,0,.729,0,.075,.075,.075)}function x1(n,e){vt(n,e.shadow,0,-.04,0,.039,.05,.245,.77,6),_n(n,e.gold,0,.08,0,.145,.039,.069);let t=[-.101,.561,.007],i=[.064,.168,0],s=[-.076,.113,0],r=[.014,.302,.027];gr(n,14876656,t,i,r),gr(n,6142374,t,r,s),gr(n,11790554,i,s,t)}function y1(n,e,t,i){n.position.copy(e),Zd.subVectors(t,e),n.scale.y=Zd.length()/i,n.quaternion.setFromUnitVectors(r3,Zd.normalize())}function v1(n,e,t){let i=d1[e]??d1.ember,s=Object.hasOwn(g1,e)?g1[e]:void 0,r=e==="forge",o=e==="flock",a=Number.isFinite(Number(t))?Number(t)*2.05:0,l=new Vn({vertexColors:!0,roughness:.77,metalness:.07}),c=e==="prism"||r?new Tt({vertexColors:!0}):void 0,h=Eu(n),d=Eu(h),u=[];function f(G,Q,J,D){let V=Eu(G,Q,J,D);return V.pieces=[],u.push(V),V}function g(G){let Q=f(G);return Q.lightMaterial=c,Q}let x=f(d,0,.996,0);vt(x,i.shadow,0,.018,0,.253*i.width,.272*i.width,.203,.76,8);let p=f(x,0,.001,0),m=f(p,0,.774,.03);s?d3(p,i,e):(a3(p,i,e),l3(m,i,e));let v=s?.(m,p,i,f,g),T,_;if(e==="gale"){let G=c3(m,i);u.push(G),T=f(G,-.501,-.02,.091),_t(T,i.gold,[0,0,0],[-.015,-.2,.012],.021,.016),_=f(T,-.015,-.198,.012),vt(_,i.scarf,0,-.078,0,.027,.063,.159,.76,6),vt(_,i.edge,0,-.018,0,.045,.042,.035,.79,7)}else if(!s){T=f(m,0,.456,-.185),it(T,i.hair,0,.045,-.084,.129,.127,.147),vt(T,i.scarf,0,.056,-.131,.111,.117,.043,1.1,7,-.35),_t(T,i.hair,[0,.083,-.165],[.015,-.033,-.351],.121,.071,7);let G=e==="tide"?.37:.25;_=f(T,.015,-.033,-.321),_t(_,i.hair,[0,.024,.013],[.042,-.22,-G],.11,.008,7),_t(_,i.strand,[.037,.006,.002],[.145,-.122,-G*.89],.063,.002,6),_t(_,i.hair,[-.043,.016,.009],[-.112,-.165,-G*1.13],.069,.003,6)}let S=(s?[]:[-1,1]).map((G,Q)=>{let J=p,D=0;return Array.from({length:4},(V,W)=>{let oe=f(J,W===0?-.179+G*.045:0,W===0?.664:-D,W===0?-.171:0);return D=(e==="tide"?.391:.35)*(Q===0?1:.78)*(1-W*.061),h3(oe,i,e,W,D,(.288-W*.035)*(Q===0?1:.81)),J=oe,oe})}),b=[-1,1].map(G=>{let Q=f(p),J=f(p),D=f(p);return s?x3(Q,J,D,i,G,e,g):u3(Q,J,D,i,G,e),{upper:Q,lower:J,hand:D}}),w=r?void 0:f(b[1].hand,0,-.05,.035),y=o?f(b[0].hand,0,-.05,.035):void 0;o?(x1(w,i),x1(y,i)):e==="prism"?y3(w,i,g):w&&f3(w,i);let A=[-1,1].map(G=>{let Q=f(x,G*.151*i.width,-.035,0),J=f(Q,0,-.458,0),D=f(J,0,-.41,0);if(r){let V={...i,armor:i.cloth,hem:6509128,gold:i.armor};m1(Q,J,D,V,G)}else m1(Q,J,D,i,G);return{thigh:Q,calf:J,boot:D}});o3(u,l);let P=new z,U=new z,O=new z,q=new z,k=new Cn,H;function X(G,Q){let J=Math.hypot(G.vx??0,G.vz??0),D=Fs(J/4.7,0,1),V=Q*14.3+a,W=Fs((G.dash??0)/.16,0,1),oe=Fs((G.hit??0)/.18,0,1),Te=Fs((G.stun??0)/.25,0,1),Y=Fs((G.attack??0)/.24,0,1),ee=r&&Y?0:Fs((G.cast??0)/.36,0,1),C=Fs((G.guard??0)/.32,0,1),N=Y?Gl(1-Y):0,L=Y?Gl(Math.min(Y*6,1)):0,ie=ee?Math.min(ee*5,1):0,ce=C?Math.min(C*6,1):0,ye=Math.max(L,ie,ce),Se=D*(1-ye*.72),ae=G.hp<=0;ae?H??=Q:H=void 0;let se=ae?Gl(Fs((Q-H)/.43,0,1)):0;h.position.set(G.x,0,G.z),h.rotation.y=G.angle,d.position.set(se*.14,.15*se,0),d.rotation.set(-.18*oe+1.3*se,0,-.23*se),x.position.y=.991+.032*Math.sin(Q*4.1)+.073*Math.abs(Math.sin(V))*Se-W*.182-ce*.1-Te*.12-se*.17,x.rotation.y=Se*.13*Math.sin(V),p.rotation.set(.23*D+.46*W+.13*ce-oe*.27+Te*.21,Se*-.14*Math.sin(V)+L*Bt(r?.46:.86,r?-.4:-.78,N)+ie*.18,Se*.12*Math.cos(V)-L*.11+oe*.22+Te*.16*Math.sin(Q*40)),m.rotation.set(-.15*D-.31*W-.12*ce+oe*.17,-.17*p.rotation.y,.05*Math.sin(Q*3.9)-p.rotation.z*.53),v?.(Q,D,W,ce,ie,L),T?.rotation.set(-.11*D+.24*W+.15*oe+.17*Math.sin(Q*11+1.1)*Math.max(.2,D),.18*Math.sin(Q*9.8)*Math.max(.2,D),.12*Math.sin(Q*8)),_?.rotation.set(.18*W+.18*Math.sin(Q*11-.8)*Math.max(.2,D),.16*Math.sin(Q*9.8-1.4),.18*Math.sin(Q*8-.75)),S.forEach((he,de)=>he.forEach((_e,me)=>{let F=Math.sin(Q*(D?13:8)-me*1.14+de*1.65);_e.rotation.set(me===0?1.08+.53*D+F*.12+W*.29:-.14+F*(.13+D*.18)+.12*W,(de?-.19:.14)+.21*F+L*(N-.5)*.5,(me===0?de?.35:-.36:.03)+F*.17)})),A.forEach(({thigh:he,calf:de,boot:_e},me)=>{let F=me===0?-1:1,K=Math.sin(V+me*Math.PI);he.rotation.set(-.17*F+K*.86*Se-W*(F>0?-.73:.79)+.35*ce-se*.41,.03*F,F*(.12+.09*ye)),de.rotation.x=.135+Math.max(0,-K)*.82*Se+.39*ce+.44*W+se*.25,_e.rotation.x=-.72*he.rotation.x-.57*de.rotation.x});for(let he=0;he<b.length;he++){let{upper:de,lower:_e,hand:me}=b[he],F=he?1:-1,K=Math.sin(V+he*Math.PI);if(U.set(F*.34*i.width,.604,.015),O.set(F*(.43+.04*Se+.1*W),.286+Se*.079*Math.abs(K),-.023-K*.237*Se-.189*W),P.set(F*(.415+.08*Se+.17*W),.029+.18*Se*Math.abs(K)+he*.05,.17-K*.43*Se-.55*W),r){if(P.lerp(At.set(F*.38,.35,.29-W*.69),.82-Se*.3),Y&&he){let le=Gl(Fs((.22-G.attack)/.055,0,1));P.lerp(At.set(Bt(.48,.192,le),Bt(.43,.58,le),Bt(.08,.86,le)),L),O.lerp(At.set(Bt(.53,.31,le),Bt(.31,.56,le),Bt(-.03,.47,le)),L)}}else if(o&&Y){let le=Math.sin(N*Math.PI);P.lerp(At.set(F*Bt(.61,.17,N),.37+.13*le,Bt(-.07,.65,N)),L),O.lerp(At.set(F*Bt(.47,.34,N),.4,.23*N),L)}else if(Y&&he){let le=Bt(-.15,3.05,N);At.set(.08+.57*Math.cos(le),.47+.19*Math.sin(le),-.08+.65*Math.sin(le)),P.lerp(At,L),At.set(.28+.3*Math.cos(le),.43,.06+.25*Math.sin(le)),O.lerp(At,L)}if(C&&(At.set(F*(r?.211:.255),r?.646:he?.49:.41,r?.358:.348),P.lerp(At,ce),At.set(F*.455,.34,.079),O.lerp(At,ce)),ee){let le=Gl(1-ee);o?At.set(F*Bt(.19,.78,le),.57,.47):r?At.set(F*.28,he?.61:.45,he?Bt(.38,.81,le):.25):e==="prism"?At.set(F*.28,he?.85:.57,he?.28:Bt(.4,.85,le)):At.set(F*(he?.27:Bt(.16,.28,le)),he?.42:Bt(.48,.64,le),he?.205:Bt(.21,.76,le)),P.lerp(At,ie),o?At.set(F*Bt(.35,.58,le),.45,.21):r?At.set(F*.37,.42,he?Bt(.1,.39,le):.08):e==="prism"?At.set(F*.39,he?.63:.49,he?.1:.31):At.set(F*.42,.42,he?.112:.235),O.lerp(At,ie)}Te&&(At.set(F*.48,.57,.23),P.lerp(At,Te*.51)),y1(de,U,O,.342),y1(_e,O,P,.264),me.position.copy(P),me.quaternion.copy(_e.quaternion)}if(q.set(.5+W*.32,.26-D*.51-W*.14,.88-W*2.05),Y){let he=Bt(-.38,3.3,N);At.set(Math.cos(he),Bt(.77,-.22,N),Math.sin(he)),q.lerp(At,L)}C&&q.lerp(At.set(-1.16,.7,.23),ce),ee&&q.lerp(At.set(.76,.77,-.22),ie),y&&(k.copy(b[0].hand.quaternion).invert(),At.set(-q.x,q.y,q.z).normalize().applyQuaternion(k),y.quaternion.setFromUnitVectors($d,At)),w&&(k.copy(b[1].hand.quaternion).invert(),q.normalize().applyQuaternion(k),w.quaternion.setFromUnitVectors($d,q),w.rotateY(-.35+.85*N)),l.color.setRGB(1,1-oe*.29,1-oe*.4),l.emissive.setRGB(oe*.37,oe*.063,oe*.04)}return{root:h,update:X,dispose(){h.removeFromParent(),h.traverse(G=>{G.isMesh&&G.geometry.dispose()}),l.dispose(),c?.dispose()}}}var d1,$d,r3,p1,Fs,Bt,Gl,fa,Zd,At,g1,b1=ct(()=>{yi();Dl();d1={ember:{cloth:2236465,armor:3942711,shadow:1512993,hem:11813943,scarf:15878705,fold:10232350,edge:16754266,gold:16300395,skin:15644820,shade:12023136,hair:2170154,strand:4864844,iris:16755289,width:1.02},tide:{cloth:2437975,armor:3426151,shadow:1515326,hem:6389170,scarf:2677708,fold:2591382,edge:11075568,gold:12840439,skin:16768464,shade:13802396,hair:14937087,strand:11255263,iris:4361182,width:.9},gale:{cloth:2698283,armor:4474171,shadow:1777188,hem:8812878,scarf:14854712,fold:9856038,edge:16767612,gold:14202989,skin:13013869,shade:8410680,hair:2565408,strand:4865836,iris:14134869,width:1.13},prism:{cloth:2497349,armor:3876953,shadow:1642790,hem:13212741,scarf:6109566,fold:3613777,edge:16437361,gold:16499299,skin:7882025,shade:4926503,hair:1317954,strand:2899314,iris:16766293,width:.89},forge:{cloth:3420213,armor:12080686,shadow:2301731,hem:16751447,scarf:11350059,fold:7808545,edge:16740388,gold:16494708,skin:11891270,shade:9129010,hair:2890785,iris:15773285,width:1.27},flock:{cloth:2323812,armor:4764310,shadow:1391677,hem:8840636,scarf:2391154,fold:3055492,edge:10154442,gold:15580252,width:.91}},$d=new z(0,1,0),r3=new z(0,-1,0),p1=new Fe,Fs=Ps.clamp,Bt=Ps.lerp,Gl=n=>n*n*(3-2*n),fa=new Map,Zd=new z,At=new z;g1={prism:p3,forge:m3,flock:g3}});function w1(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296)}function T1(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Gr(i);return s.colorSpace=An,s.anisotropy=4,s}function _3(n,e){let t=w1(6217),i=new Fe(n.floor);return T1(1536,864,(s,r,o)=>{s.fillStyle=n.grout,s.fillRect(0,0,r,o);let a=34;for(let h=a,d=0;h<o-a-1;d++){let u=Math.min(o-a-h,43+t()*12);for(let f=a;f<r-a-1;){let g=Math.min(r-a-f,53+t()*(d%2?109:141)),x=i.clone().multiplyScalar(.79+t()*.43);s.fillStyle=x.getStyle();let p=2+t()*5;s.beginPath(),s.moveTo(f+p,h+1),s.lineTo(f+g-4,h+1.5),s.lineTo(f+g-1.5,h+p+1),s.lineTo(f+g-1.8,h+u-5),s.lineTo(f+g-5,h+u-2.3),s.lineTo(f+3,h+u-2),s.lineTo(f+1,h+u-p-1),s.lineTo(f+1.6,h+p),s.closePath(),s.fill(),s.fillStyle="rgba(218,226,207,.09)",s.fillRect(f+p,h+2,g-p-8,1.5),t()<.45&&g>24&&u>10&&(s.strokeStyle="rgba(6,18,24,.21)",s.lineWidth=1,s.beginPath(),s.moveTo(f+g-18,h+u-2),s.lineTo(f+g-21,h+u-9),s.lineTo(f+g-33,h+u-12),s.lineTo(f+g-38,h+u-19),s.stroke()),f+=g}h+=u}let l=s.createRadialGradient(r/2,o/2,70,r/2,o/2,755);l.addColorStop(0,e===1?"#84b2ba32":"#ced3ac26"),l.addColorStop(1,"#080d1963"),s.fillStyle=l,s.fillRect(0,0,r,o);for(let h=0;h<320;h++){let d=t()*r,u=t()*o,f=12+t()*95,g=s.createRadialGradient(d,u,0,d,u,f);g.addColorStop(0,h%4===0?"#aedbc52e":"#24223447"),g.addColorStop(1,"#00000000"),s.fillStyle=g,s.fillRect(d-f,u-f,f*2,f*2)}s.save(),s.translate(r/2,o/2),s.strokeStyle=n.crest,s.fillStyle=n.crest;let c=(h,d,u)=>{s.globalAlpha=d,s.lineWidth=u,s.beginPath(),s.arc(0,0,h,0,Math.PI*2),s.stroke()};c(265,.64,4),c(252,.44,2),c(220,.28,2),c(174,.39,2);for(let h=0;h<24;h++)s.rotate(Math.PI/12),s.globalAlpha=h%6===0?.75:.41,s.beginPath(),s.moveTo(0,-243),s.lineTo(h%6===0?9:4,-233),s.lineTo(0,-225),s.lineTo(h%6===0?-9:-4,-233),s.closePath(),s.fill();for(let h=0;h<6;h++)s.rotate(Math.PI/3),s.globalAlpha=.21,s.beginPath(),s.moveTo(0,-15),s.bezierCurveTo(-108,-49,-49,-119,0,-161),s.bezierCurveTo(49,-119,108,-49,0,-15),s.fill(),s.globalAlpha=.61,s.lineWidth=2.5,s.stroke(),s.beginPath(),s.moveTo(0,-140),s.bezierCurveTo(-18,-113,22,-74,0,-35),s.stroke(),s.beginPath(),s.moveTo(0,-54),s.quadraticCurveTo(30,-81,34,-104),s.moveTo(-1,-79),s.quadraticCurveTo(-30,-93,-29,-112),s.stroke();c(12,.7,3),s.restore(),s.lineWidth=4,s.strokeStyle=n.trim,s.strokeRect(15,15,r-30,o-30),s.globalAlpha=.58,s.lineWidth=1.5,s.strokeRect(25,25,r-50,o-50),s.strokeStyle=n.crest;for(let[h,d,u,f]of[[36,36,1,1],[r-36,36,-1,1],[36,o-36,1,-1],[r-36,o-36,-1,-1]])s.save(),s.translate(h,d),s.scale(u,f),s.lineWidth=4,s.beginPath(),s.moveTo(101,0),s.lineTo(0,0),s.lineTo(0,101),s.moveTo(73,12),s.lineTo(12,12),s.lineTo(12,73),s.moveTo(21,48),s.lineTo(21,21),s.lineTo(48,21),s.stroke(),s.restore();s.globalAlpha=1;for(let h=0;h<53e3;h++){let d=t()*r,u=t()*o;s.fillStyle=h%3===0?"rgba(215,230,222,.1)":"rgba(14,22,24,.13)",s.fillRect(d,u,1+t()*2.5,.7+t()*2)}for(let h=0;h<620;h++){let d=t()*r,u=t()<.5?t()**3*114:o-t()**3*114;s.save(),s.translate(d,u),s.rotate(t()*Math.PI),s.globalAlpha=.12+t()*.66,s.fillStyle=n.leaves[h%4],s.beginPath(),s.ellipse(0,0,1.3+t()*4,.9+t()*2,0,0,Math.PI*2),s.fill(),s.restore()}})}function Kd(n){return T1(128,128,e=>{let t=e.createRadialGradient(64,64,3,64,64,62);t.addColorStop(0,n),t.addColorStop(.36,n),t.addColorStop(1,"#00000000"),e.fillStyle=t,e.fillRect(0,0,128,128)})}function da(n){let e=[],t=(l,c,h,d,u,f=1,g=1,x=1,p=0,m=0,v=0)=>{if(l.index){let b=l;l=b.toNonIndexed(),b.dispose()}let T=l.attributes.position.count,_=new Float32Array(T*3),S=new Fe(c);for(let b=0;b<T;b++){let w=.92+Math.floor(b/3)%7*.018;_[b*3]=S.r*w,_[b*3+1]=S.g*w,_[b*3+2]=S.b*w}l.setAttribute("color",new Vt(_,3)),l.deleteAttribute("uv"),l.scale(f,g,x).rotateX(p).rotateY(m).rotateZ(v).translate(h,d,u),e.push(l)};return{paint:t,box:(l,c,h,d,u,f,g,x=0)=>t(new zn(1,1,1),g,l,c,h,d,u,f,0,0,x),disc:(l,c,h,d,u,f,g,x=8,p=0)=>t(new Rn(d,u,f,x),g,l,c,h,1,1,1,0,p),rock:(l,c,h,d,u,f,g,x,p=0)=>t(new mi(1,p),g,l,c,h,d,u,f,0,x,.14),rod:(l,c,h,d,u,f=7)=>{let g=new z().subVectors(c,l),x=new z().addVectors(l,c).multiplyScalar(.5),p=new Rn(h,d,g.length(),f);p.applyQuaternion(new Cn().setFromUnitVectors(new z(0,1,0),g.normalize())),t(p,u,x.x,x.y,x.z)},finish:l=>{let c=fr(e);e.forEach(d=>d.dispose());let h=new mt(c,n);return l.add(h),h}}}function v3(n,e,t){let s=t.wood;for(let r of[-1,1]){let o=2.54*r;n.disc(o,-1.93,-8.4,.39,.61,.37,t.cliffTop),n.disc(o,-1.68,-8.4,.26,.34,.17,t.tiles),n.disc(o,-.48,-8.4,.19,.28,2.38,s,9),n.disc(o,-1.5,-8.4,.277,.283,.08,t.gold,9),n.disc(o,.58,-8.4,.204,.212,.105,t.gold,9),n.box(o,-.05,-8.4+.235,.067,1.92,.018,new Fe(s).multiplyScalar(1.22))}n.box(0,.17,-8.4,6.37,.18,.38,s),n.box(0,.255,-8.4,6.44,.07,.42,t.darkWood),n.box(0,.545,-8.4+.195,.63,.59,.12,t.darkWood),n.box(0,.58,-8.4+.26,.51,.45,.012,t.gold);for(let[r,o,a,l,c]of[[0,.56,.3,.042,0],[0,.67,.27,.037,0],[0,.505,.18,.04,0],[0,.61,.035,.24,0],[-.1,.49,.04,.18,-.64],[.1,.49,.04,.18,.64]])n.box(r,o,-8.4+.27,a,l,.014,t.darkWood,c);for(let r=-9;r<=9;r++){let o=r*.403,a=Math.pow(Math.abs(o/3.6),4)*.34,l=Math.sign(o)*Math.pow(Math.abs(o/3.6),3)*.28;n.box(o,.89+a,-8.4,.43,.23,.59,s,l),n.box(o,1.052+a,-8.4,.43,.2,.89,t.tiles,l),n.rod(new z(o,1.14+a,-8.4-.45),new z(o,1.16+a,-8.4+.45),.041,.039,t.darkWood,7),t.snow&&n.box(o,1.175+a,-8.4-.09,.425,.06,.6,t.snow,l)}for(let r of[-3.44,3.44])n.box(r,.26,-8.4,.065,.5,.065,t.darkWood),Jd(n,e,t,r,-.22,-8.4+.02,.69)}function Jd(n,e,t,i,s,r,o){let a=o*.31;n.disc(i,s-o*.36,r,a*1.13,a*.87,o*.16,t.darkWood,6,Math.PI/6),n.disc(i,s+o*.35,r,a*.47,a*1.4,o*.26,t.tiles,6,Math.PI/6),n.disc(i,s+o*.51,r,a*.16,a*.51,o*.15,t.gold,6,Math.PI/6),e.disc(i,s,r,a,a*.98,o*.55,t.paper,6,Math.PI/6);for(let l=0;l<6;l++){let c=(l/3+.16666666666666666)*Math.PI;n.box(i+Math.sin(c)*a,s,r+Math.cos(c)*a,.033,o*.59,.033,t.darkWood)}}function S1(n,e,t,i,s,r,o,a){let l=(d,u,f)=>new z(i+d*o,s+u*o,r+f*o),c=l(.23*a,1.3,.06),h=l(.08*a,2.2,0);n.rod(l(0,0,0),c,.115*o,.26*o,e.bark),n.rod(c,h,.069*o,.119*o,e.bark);for(let d=0;d<8;d++){let u=d*2.389+t()*.6,f=.46+t()*1.11,g=l(Math.cos(u)*f+a*.28,2.2+t()*.96,Math.sin(u)*f*.83);n.rod(d%2===0?h:c,g,.025*o,.066*o,e.bark,5);for(let x=0;x<6;x++){let p=(t()-.5)*.98*o,m=(t()-.5)*1.15*o;n.rock(g.x+p,g.y+(t()-.3)*.55*o,g.z+m,(.43+t()*.31)*o,(.22+t()*.31)*o,(.43+t()*.32)*o,e.leaves[(d+x)%4],u+x,x%3===0?1:0)}}for(let d=0;d<4;d++){let u=d*Math.PI/2+.4;n.rod(l(0,.24,0),l(Math.cos(u)*.52,-.02,Math.sin(u)*.49),.024*o,.12*o,e.bark,5)}}function b3(n,e,t,i){let{box:s,rock:r,disc:o,rod:a}=n;s(0,-.56,0,Hl+.32,1.09,Wl+.32,t.cliffTop),s(0,-1.16,0,Hl+.07,.25,Wl+.07,t.shadow),s(0,-.19,0,Hl+.46,.26,Wl+.46,t.tiles),s(0,-.095,0,Hl+.53,.14,Wl+.53,t.cliffTop);for(let l of[-1,1]){for(let c=0;c<18;c++){let h=c*1.55-13.2,d=.6+i()*1.7;r(h,-1.8-d*.67,l*(7.08+i()*.63),1.04+i(),d,.68+i()*.47,c%3===0?t.cliffTop:t.cliff,i()*Math.PI)}for(let c=0;c<9;c++){let h=c*1.85-7.19;r(l*(13.25+i()),-1.7-i()*2,h,.8+i()*1.64,1.4+i()*1.9,1.15+i(),c%3===0?t.cliffTop:t.cliff,i()*Math.PI)}}for(let l of[-1,1]){let c=l*7.79;for(let h=0;h<12;h++){let d=4.45+.71*h;s(l*d,-.146-h*.019,c,.72,.355,.69,t.cliffTop),s(l*d,-.281-h*.02,c,.73,.075,.72,t.tiles)}}for(let l of[-1,1]){let c=l*(l>0?8.05:7.86),h=l>0?-.29:-.82;for(let d of[-1,1])for(let u=0;u<6;u++){let f=d*(4.49+u*1.51);o(f,h,c,.2,.26,.23,t.tiles,4,Math.PI/4),s(f,h+.47,c,.185,1.01,.188,t.wood),s(f,h+.99,c,.235,.092,.225,t.gold),o(f,h+1.085,c,.034,.113,.13,t.darkWood,6),u>0&&(s(f-d*.75,h+.52,c,1.49,.13,.115,t.wood),s(f-d*.75,h+.81,c,1.5,.135,.159,t.wood),s(f-d*.75,h+.89,c,1.49,.044,.19,t.darkWood),s(f-d*.75,h+.66,c,.1,.39,.092,t.darkWood)),(u===0||u===4)&&Jd(n,e,t,f,h+1.25,c,.59)}}for(let l=0;l<12;l++){let c=l<6?-1:1,h=l%6,d=c*(7.47+h*.39),u=-.24-h*.21-(c<0?h*.09:0);s(0,u,d,6.33-h*.13,.36,.54,t.cliffTop),s(0,u+.17,d+.06,6.35-h*.13,.069,.49,t.tiles),s(0,u+.212,d+.11,6.24-h*.13,.024,.07,t.trim)}for(let l of[-1,1]){s(l*3.63,-1.39,-8.42,1.26,.31,2.46,t.cliffTop);for(let h of[5.9*l,10.45*l])o(h,-1.48+.11,-8.53,.28,.34,.22,t.cliffTop,6),s(h,-1.48+.84,-8.53,.091,1.51,.091,t.darkWood),s(h,-1.48+1.58,-8.53,.63,.07,.079,t.gold),s(h,-1.48+1.13,-8.53+.035,.49,.827,.035,t.wood),s(h,-1.48+1.14,-8.53+.06,.08,.67,.011,t.gold),s(h,-1.48+.76,-8.53+.062,.49,.053,.012,t.gold),n.paint(new Pn(1),t.paper,h,-1.48+1.31,-8.53+.075,.12,.12,.035);for(let h=0;h<4;h++){let d=l*(10.3+h*1.35);r(d,-2.08-i()*.9,-8-i()*2.25,1.04+i(),.7+i()*.8,1+i(),t.cliffTop,i()),t.snow&&r(d,-1.29-i()*.45,-8.7,.85,.18,.7,t.snow,i())}for(let h=0;h<2;h++){let d=l*(13.58+h*.34),u=h===0?-3.9:5.8;r(d,-1.64,u,1.32,1.17,1.44,t.cliffTop,i(),1),S1(n,t,i,d,-1.22,u,h===0?.87:.64,l)}S1(n,t,i,l*8.27,-1.9,-9.4,.67,l);let c=new z(l*3.54,-.27,-8.97);for(let h=1;h<10;h++){let d=new z(l*(3.54+h*.87),-.27-Math.sin(h*.35)*.28,-8.97);a(c,d,.023,.023,t.gold,5),h%2===1&&s(d.x,d.y-.14,d.z,.066,.23,.026,t.paper,.23*l),c.copy(d)}}v3(n,e,t)}function M3(n,e,t,i,s){let r=Kd(e.clouds+"92");i.push(r);let o=new Tt({map:r,transparent:!0,opacity:.36,depthWrite:!1});s.push(o);let a=[[-11,16,17,5],[-2,17,18,5.5],[9,16.8,18,6],[-13,-11.5,15,7],[0,-13,25,7],[14,-12,15,7],[-17,2,13,16],[17,2.8,14,18]],l=new di(new ln(1,1),o,a.length),c=new Ft;for(let[h,[d,u,f,g]]of a.entries())c.position.set(d,-5-t()*.5,u),c.rotation.set(-Math.PI/2,0,0),c.scale.set(f,g,1),c.updateMatrix(),l.setMatrixAt(h,c.matrix);n.add(l)}function S3(n,e,t,i,s){let r=Kd(e.paper+"94");i.push(r);let o=new Tt({map:r,blending:xi,depthWrite:!1,transparent:!0,opacity:t===1?.74:.36,toneMapped:!1});s.push(o);let a=new di(new ln(1,1),o,10),l=new Ft;l.rotation.x=-Math.PI*.31;let c=0;for(let h of[-1,1]){for(let d of[4.49,10.53])for(let[u,f]of[[.96,8.22],[.43,-7.7]])l.position.set(h*d,u,f),l.scale.set(1.33,1.33,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix);l.position.set(h*3.44,-.22,-8.21),l.scale.set(1.59,1.59,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix)}n.add(a)}function w3(n,e,t){let i=new ut,s=new ut,r=new ut,o=new ut;i.add(s,r),s.add(o);let a=da(e),l=da(e),c=da(e),h=da(t),d=n.cliffTop,u=new Fe(n.cliffTop).lerp(new Fe("#899797"),.36),f=u.clone().multiplyScalar(1.35);a.disc(0,.075,0,.79,.97,.15,d,8,Math.PI/8),a.disc(0,.18,0,.61,.775,.12,f,8,Math.PI/8),a.disc(0,.29,0,.41,.55,.14,u,8,Math.PI/8),a.disc(0,.65,0,.26,.34,.62,u,4,Math.PI/4),a.disc(0,.996,0,.49,.3,.145,d,6,Math.PI/6),a.disc(0,1.08,0,.56,.51,.083,f,6,Math.PI/6),Jd(a,h,n,0,1.41,0,.79);let g=n.snow??f;a.disc(0,1.77,0,.31,.64,.155,g,6,Math.PI/6),a.disc(0,1.94,0,.155,.31,.179,d,6,Math.PI/6),a.rock(0,2.09,0,.112,.13,.112,f,.8);for(let x=0;x<4;x++){let p=x*Math.PI/2;a.paint(new Pn(.085),d,Math.sin(p)*.221,.69,Math.cos(p)*.221,1,1.63,1);let m=[[-.19,.92],[-.06,.81],[-.1,.67],[.046,.52],[.027,.37]];for(let v=1;v<m.length;v++){let T=([_,S])=>new z(_*Math.cos(p)+.257*Math.sin(p),S,.257*Math.cos(p)-_*Math.sin(p));c.rod(T(m[v-1]),T(m[v]),.024,.027,n.shadow,5)}}l.disc(0,.061,0,.86,.95,.12,d,7,.22);for(let x=0;x<7;x++){let p=x*2.399,m=.11+x*.088;l.rock(Math.cos(p)*m,.185-x*.016,Math.sin(p)*m,.265,.195-x*.013,.21,x%2?f:u,p)}return a.finish(s).castShadow=!0,h.finish(s),c.finish(o),l.finish(r),{display:i,standing:s,rubble:r,crack:o,hp:void 0,hit:-100}}function T3(n,e,t,i,s){let r=t===2?96:61,o=t===2?new Pn(1):new gl(new zi([new Ce(-.13,0),new Ce(-.05,.046),new Ce(-.06,.1),new Ce(.005,.069),new Ce(.066,.112),new Ce(.061,.045),new Ce(.13,.008),new Ce(.049,-.043),new Ce(.034,-.1),new Ce(-.022,-.053),new Ce(-.086,-.067)])),a=new Tt({side:Pt,transparent:!0,opacity:t===0?.75:.6});s.push(a);let l=new di(o,a,r);l.instanceMatrix.setUsage(Wi),l.frustumCulled=!1,n.add(l);let c=Array.from({length:r},(d,u)=>(l.setColorAt(u,new Fe(e.leaves[u%4])),{x:i()*33,y:i()*4.9,z:i()*20,spin:i()*6.28,speed:.18+i()*.52,size:.29+i()*.71})),h=new Ft;return d=>{for(let[u,f]of c.entries()){let g=f.spin+d*f.speed,x=d*(t===2?.4:.58)+Math.sin(g)*.54;h.position.set(-16.5+(f.x+x+33)%33,.06+((f.y-d*f.speed)%4.9+4.9)%4.9,-9.2+f.z+Math.sin(g*.9)*.8),h.rotation.set(g*1.65,g,g*.42),h.scale.setScalar(f.size*(t===2?.035:.88)),h.updateMatrix(),l.setMatrixAt(u,h.matrix)}l.instanceMatrix.needsUpdate=!0}}function A1(n,e,t=0){let i=M1[t]??M1[0],s=w1(8372),r=new ut;r.name="Mountain shrine",n.add(r);let o=[],a=[],l=_3(i,t);o.push(l);let c=new Vn({map:l,roughness:.94,metalness:.015}),h=new Vn({roughness:.91,vertexColors:!0,flatShading:!0}),d=new Tt({vertexColors:!0,toneMapped:!1}),u=new Tt({color:i.ravine});a.push(c,h,d,u);let f=new mt(new ln(Hl,Wl),c);f.rotation.x=-Math.PI/2,f.receiveShadow=!0,r.add(f);let g=new mt(new ln(100,100),u);g.rotation.x=-Math.PI/2,g.position.y=-7,r.add(g),M3(r,i,s,o,a);let x=da(h),p=da(d);b3(x,p,i,s),x.finish(r).receiveShadow=!0,p.finish(r),S3(r,i,t,o,a);let m=Kd("#141a238a"),v=new Tt({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});o.push(m),a.push(v);let T=new ln(1,1),_=[],S=T3(r,i,t,s,a);function b(w,y){for(S(w);_.length<y.length;){let A=w3(i,h,d),P=new mt(T,v);P.rotation.x=-Math.PI/2,P.position.y=.012,A.display.add(P),A.shade=P,r.add(A.display),_.push(A)}for(let[A,P]of _.entries()){let U=y[A];if(P.display.visible=!!U,!U){P.hp=void 0;continue}let{x:O,z:q,r:k,hp:H,maxHp:X}=U,G=H/(X||1);P.hp!==void 0&&H<P.hp&&(P.hit=w),(H>P.hp||w<P.hit)&&(P.hit=-100),P.hp=H,P.display.position.set(O,0,q),P.display.scale.setScalar(k),P.shade.scale.set(2.73,2.3,1),P.shade.position.x=.14,P.shade.position.z=.12,P.standing.visible=H>0,P.rubble.visible=H<=0,P.crack.visible=G<.67;let Q=Math.max(0,1-(w-P.hit)*5);P.standing.rotation.z=Math.sin((w-P.hit)*55)*Q*.1}}return b(0,e),{update:b,dispose(){let w=new Set([T]);r.traverse(y=>{y.geometry&&w.add(y.geometry),y.isInstancedMesh&&y.dispose()});for(let y of w)y.dispose();for(let y of a)y.dispose();for(let y of o)y.dispose();n.remove(r)}}}var Hl,Wl,M1,E1=ct(()=>{yi();Dl();Hl=25.8,Wl=14.4,M1=[{floor:"#345454",grout:"#283d40",crest:"#d3ad74",trim:"#9a7050",cliff:"#2d3939",cliffTop:"#464944",shadow:"#1c292d",ravine:"#13272b",clouds:"#8b7769",wood:"#a53d2d",darkWood:"#472929",bark:"#513334",tiles:"#233c3c",leaves:["#ca492b","#e4843f","#96342c","#ad4b30"],gold:"#d99350",paper:"#ffc873",snow:null},{floor:"#273f55",grout:"#1d3143",crest:"#74a5a6",trim:"#638591",cliff:"#222e47",cliffTop:"#394960",shadow:"#192539",ravine:"#0a152b",clouds:"#597997",wood:"#315a70",darkWood:"#252e4d",bark:"#26394d",tiles:"#1e2b4a",leaves:["#5e8092","#426d91","#355674","#746eaa"],gold:"#c79d72",paper:"#ffd293",snow:null},{floor:"#3d5869",grout:"#2c4555",crest:"#b8cbd4",trim:"#8fa5a9",cliff:"#374b61",cliffTop:"#6d8796",shadow:"#263943",ravine:"#233a51",clouds:"#8dabb9",wood:"#865053",darkWood:"#503f4f",bark:"#4f4853",tiles:"#466374",leaves:["#a6c8d8","#e4e9e7","#839fb5","#c3d2dd"],gold:"#bba397",paper:"#ffe0a2",snow:"#c8dce3"}]});function P1(n,e){let t=e.flatMap(s=>s.flatMap(r=>n[r])),i=new wt;return i.setAttribute("position",new et(t,3)),i}function I3(n,e){let t=[n.getAttribute("position"),e.getAttribute("position")],i=new Ft;i.position.set(.25,.04,-.06),i.rotation.y=.18,i.scale.set(.29,.025,.026),i.updateMatrix();let s=new z,r=[],o=[];for(let[a,l]of[8316348,2132593].entries()){let c=new Fe(l),h=t[a];for(let d=0;d<h.count;d++)s.fromBufferAttribute(h,d),a===1&&s.applyMatrix4(i.matrix),r.push(s.x,s.y,s.z),o.push(c.r,c.g,c.b)}n.setAttribute("position",new et(r,3)),n.setAttribute("color",new et(o,3))}function I1(n){let e=new ut;e.name="Echo spell effects",n.add(e);let t=new Map,i=new Map,s=[],r={plane:new ln(1,1),box:new zn(1,1,1),gem:new Pn(1,0),chip:new xl(1,0),hoop:new Ri(1,.033,6,64).rotateX(Math.PI/2),hex:new Ri(1,.045,5,6).rotateX(Math.PI/2),ring:new ss(.95,1,80).rotateX(-Math.PI/2),beam:new Rn(1,1,1,8,1).rotateX(Math.PI/2),bird:P1([[0,.09,.6],[0,.14,.15],[0,.17,-.43],[-.15,0,.01],[.15,0,.01],[0,-.07,-.13],[0,.28,.34]],[[0,1,6],[0,6,3],[0,4,6],[3,6,1],[4,1,6],[1,3,2],[1,2,4],[2,3,5],[2,5,4],[0,5,3],[0,4,5]]),wing:P1([[0,.04,.18],[0,0,-.3],[.37,.08,-.06],[.66,-.035,-.22],[.31,-.09,-.32],[.23,.025,.06]],[[0,5,2],[0,2,1],[1,2,4],[5,3,2],[2,3,4]])};I3(r.wing,r.gem);let o=new Map,a=new Ft,l,c=!0,h=!0,d=!0,u=(D=e)=>{let V=new ut;return D.add(V),V};function f(D,V=1,W=!1){return new Tt({color:D,opacity:V,transparent:V<1||W,side:Pt,depthWrite:V===1&&!W,blending:W?xi:ls,toneMapped:!1,forceSinglePass:W})}function g(D,V,W,oe=0,Te=0,Y=0){let ee=new mt(V,W);return ee.position.set(oe,Te,Y),D.add(ee),ee}function x(D,V,W,oe){let Te=new di(V,W,oe);return Te.instanceMatrix.setUsage(Wi),Te.frustumCulled=!1,D.add(Te),Te}function p(D){return Array.from({length:D},()=>new Ft)}function m(D,V){let W=0;for(let oe of V)oe.visible&&(oe.updateMatrix(),D.setMatrixAt(W++,oe.matrix));D.count=W,D.visible=W>0,W>0&&(D.instanceMatrix.needsUpdate=!0)}function v(D,V,W){let[oe,Te,Y]=Cu[V],ee=g(D,r.plane,new nn({vertexShader:R3,fragmentShader:P3,transparent:!0,depthWrite:!1,side:Pt,toneMapped:!1,uniforms:{mode:{value:W},clock:{value:0},remaining:{value:1},alpha:{value:1},low:{value:new Fe(oe)},high:{value:new Fe(Te)},white:{value:new Fe(Y)}}}),0,.045);return ee.rotation.x=-Math.PI/2,ee}function T(D,V=!1){let W=u(D),oe=f(15400946),Te=f(16777215);Te.vertexColors=!0,g(W,r.bird,oe);let Y=[-1,1].map(C=>{let N=u(W);return N.scale.x=C,N.position.x=C*.05,g(N,r.wing,Te),N}),ee;if(V){let C=v(W,"nest",4);ee=C.material;let N=g(W,r.plane,ee);C.position.set(-.17,-.055,-.88),N.position.set(.17,-.055,-.88),C.rotation.set(-Math.PI/2,0,-.15),N.rotation.set(-Math.PI/2,0,.15),C.scale.set(.42,1.52,1),N.scale.copy(C.scale)}return{group:W,wings:Y,tailMaterial:ee}}function _(D,V){D.group.rotation.z=.1*Math.sin(V*8),D.wings.forEach((W,oe)=>{W.rotation.z=(oe?1:-1)*(.24+.61*Math.sin(V*20))}),D.tailMaterial&&(D.tailMaterial.visible=d,D.tailMaterial.uniforms.clock.value=V)}function S(D){let V=u(),W=v(V,D,R1[D]),[,oe,Te]=Cu[D],Y=u(V),ee=[],C=[],N={lens:8,nest:6,hammer:11,rail:6}[D],L=p(N),ie=D==="hammer"?f(oe,.82,!0):D==="lens"?f(oe,.88,!0):f(Te,.9,!0),ce=x(Y,D==="hammer"?r.chip:r.gem,ie,N);if(D==="lens"){ee.push(g(Y,r.hoop,f(oe,.91,!0)),g(Y,r.hoop,f(Te,.72,!0)),g(Y,r.hex,f(11830527,.8,!0)));let ye=g(Y,r.gem,f(Te,.9,!0));ye.scale.set(.25,.53,.25),ee.push(ye)}else if(D==="nest"){ee.push(g(Y,r.hex,f(oe,.77,!0)));for(let ye=0;ye<3;ye++)C.push(T(Y))}else D==="rail"&&ee.push(g(Y,r.hex,f(oe,.86,!0)));return{node:V,surface:W,details:Y,hoops:ee,shards:L,shardBatch:ce,cranes:C}}function b(D,V,W){let{kind:oe,x:Te,z:Y,angle:ee=0,r:C=1,length:N=12}=D,L=A3(D.life/Math.max(.01,D.maxLife||1)),ie=1-L,{node:ce,surface:ye,details:Se,hoops:ae,shards:se,shardBatch:he,cranes:de}=V;if(ce.position.set(Te,0,Y),ce.rotation.y=ee,ye.material.uniforms.remaining.value=L,ye.material.uniforms.clock.value=W,ye.scale.set(2*C,oe==="rail"?N:2*C,1),ye.position.z=oe==="rail"?N*.5:0,oe==="lens"){Se.position.y=1.63-.63*ie;let _e=Math.min(C*.67,2.1)*(1-ie*.34);ae[0].rotation.set(.63+Math.sin(W*2)*.23,W*1.3,.38),ae[1].rotation.set(-.58,-W*1.8,-.48),ae[2].rotation.set(.12,W*.96,.07),ae[0].scale.setScalar(_e),ae[1].scale.setScalar(_e*.84),ae[2].scale.setScalar(_e*1.14),ae[3].rotation.set(.22,W*3,.19),se.forEach((me,F)=>{let K=F*Xl/se.length-W*(1.4+ie);me.position.set(Math.sin(K)*_e,.22*Math.sin(K*3),Math.cos(K)*_e),me.scale.set(.1,.19+ie*.09,.1),me.rotation.y=K})}else if(oe==="hammer")se.forEach((_e,me)=>{let F=me*Xl/se.length,K=.55+.45*Math.sin(W*17+me*2),le=C*(.18+ie*(.52+.21*Math.sin(me*5)));_e.position.set(Math.sin(F)*le,.04+ie*.47*K,Math.cos(F)*le),_e.rotation.set(F,W+me,K*.73),_e.scale.setScalar(.1+ie*.16*K)});else if(oe==="nest"){Se.position.y=1.09+.09*Math.sin(W*5);let _e=Math.min(1,C*.72);ae[0].scale.setScalar(_e),ae[0].rotation.y=-W*.74,de.forEach((me,F)=>{let K=W*(1.15+ie*.8)+F*Xl/de.length;me.group.position.set(Math.sin(K)*_e,.12+.17*Math.sin(K*2),Math.cos(K)*_e),me.group.rotation.y=K+Math.PI/2,me.group.scale.setScalar(.49+ie*.13),_(me,W+F*.26)}),se.forEach((me,F)=>{let K=F*Xl/se.length;me.visible=(F+1)/se.length>ie,me.visible&&(me.position.set(Math.sin(K)*_e*1.2,-.11,Math.cos(K)*_e*1.2),me.scale.setScalar(.12))})}else Se.position.y=.66,ae[0].scale.setScalar(Math.min(C,1.12)*(.95-ie*.47)),ae[0].rotation.set(Math.PI/2,0,W*1.8),se.forEach((_e,me)=>{let F=W*3+me*Xl/se.length,K=Math.min(C,1.12)*(.93-ie*.53);_e.position.set(Math.sin(F)*K,Math.cos(F)*K,.03),_e.scale.set(.1,.1,.22+ie*.28),_e.rotation.z=-F});m(he,se)}function w(D){D.removeFromParent();let V=new Set;D.traverse(W=>{W.material&&V.add(W.material),W.isInstancedMesh&&W.dispose()});for(let W of V)W.dispose()}function y(D,V){let W=o.get(D)?.pop();return W?(e.add(W.node??W.group),W):V()}function A(D,V,W){let oe=o.get(D);oe||(oe=[],o.set(D,oe));let Te=V.node??V.group;oe.length===W?w(Te):(Te.removeFromParent(),oe.push(V))}function P(D,V){for(let[W,oe]of D)V.has(W)||(A(oe.poolKey,oe,oe.poolKey==="crane"?8:2),D.delete(W));V.clear()}function U(D){let[V,W,oe]=Cu[D],Te=u(),Y=[],ee=p(D==="rail"?8:D==="punch"?4:0),C=[],N=D==="rail"||D==="punch",L=f(W,.72,!0),ie=f(V,.38,!0),ce=f(oe,.96,!0),ye=g(Te,D==="lens"?r.hex:r.ring,L,0,.073),Se=g(Te,r.ring,ie,0,.062);if(N){let he=D==="rail"?r.beam:r.gem;for(let de of[ie,L,ce])Y.push(g(Te,he,de));if(D==="punch")ee.forEach((de,_e)=>de.rotation.set(.23,.16,_e*.05-.08)),C.push({mesh:x(Te,r.box,L,4),transforms:ee});else for(let[de,_e]of[ce,L].entries())C.push({mesh:x(Te,r.hex,_e,4),transforms:ee.filter((me,F)=>F%2===de)})}else for(let he of[ie,L,ce])Y.push(g(Te,D==="hammer"?r.chip:r.gem,he));let ae=x(Te,r.chip,f(16777215,.92,!0),D==="rail"?70:40),se=Array.from({length:ae.count},(he,de)=>{let _e=de*2.399963;return ae.setColorAt(de,C3[D][de%3]),{x:Math.sin(_e),z:Math.cos(_e),speed:0,size:0,position:0,lift:0}});return{node:Te,type:D,line:N,layers:Y,glints:ee,glintBatches:C,ring:ye,outer:Se,dust:ae,debris:se,bloom:ie,glow:L,flash:ce}}function O(D){A("impact:"+D.type,D,4)}function q(D){let V=D.type;if(!Object.hasOwn(C1,V))return;s.length===E3&&O(s.shift());let W=y("impact:"+V,()=>U(V));W.start=void 0,W.radius=D.r??(V==="punch"?.8:2.4),W.length=D.length??(V==="rail"?12:3.25),W.node.position.set(D.x,0,D.z),W.node.rotation.y=D.angle??0;let oe=(Te,Y)=>Math.abs(Math.sin(Te*47.359+Y*391.6+D.x*.4+D.z*1.3)*5973.108)%1;W.debris.forEach((Te,Y)=>{Te.size=.055+oe(Y,1)*.13,Te.speed=.76+oe(Y,2)*1.03,Te.position=W.line?oe(Y,3)*W.length:0,Te.lift=.38+oe(Y,4)*2.1}),s.push(W)}function k(D,V){let{type:W,radius:oe,length:Te,line:Y,ring:ee,outer:C,glow:N,bloom:L,flash:ie,layers:ce,glints:ye,glintBatches:Se,dust:ae,debris:se}=D,he=1-(1-V)**3,de=(1-V)**1.46;N.opacity=.82*de,L.opacity=.5*de,ie.opacity=.99*de**1.68,ae.material.opacity=.86*de,ee.scale.setScalar((Y?Math.min(oe,1.2):oe)*(.27+he*1.18)),ee.rotation.y=he*.6,C.scale.setScalar((Y?Math.min(oe,1.2):oe)*(.42+he*1.39)),W==="rail"?(ce.forEach((me,F)=>{let K=oe*[.99,.68,.26][F]*Math.max(.06,1-V*1.21);me.scale.set(K,K*[.96,.72,.64][F],Te),me.position.set(0,.77+F*.03,Te*.5),me.rotation.z=.42+he*.31*(F%2?-1:1)}),ye.forEach((me,F)=>{me.position.set(0,.78,Te*((F+.32)/ye.length)),me.rotation.set(Math.PI/2,0,F*.34+he),me.scale.setScalar(oe*(.52+Math.sin(V*Math.PI)*.69))})):W==="punch"?(ce.forEach((me,F)=>{me.position.set(0,.9+F*.055,Te*(.4+he*.48)),me.scale.set(oe*[.97,.69,.43][F]*(.46+de*.55),.57-F*.14,Te*(.34-F*.053)),me.rotation.z=he*.47}),ye.forEach((me,F)=>{me.position.set((F-1.5)*.2,1.04+.08*Math.sin(F),Te*(.54+he*.47)),me.scale.set(.19*de,.25*de,.39*de)})):ce.forEach((me,F)=>{let K=W==="hammer"?2.15:W==="lens"?1.78:.84;me.position.set(0,.21+(1-V)*(.47+F*.09),0),me.scale.set(oe*(.44-F*.11)*de,K*(.84-F*.18)*de,oe*(.47-F*.11)*de),me.rotation.set(.12+he*.2,F*.73+he*1.2,-.14)});for(let{mesh:me,transforms:F}of Se)m(me,F);if(ae.visible=h,!h)return;ae.count=c?se.length:W==="rail"?36:24;let _e=Math.sin(V*Math.PI);for(let me=0;me<ae.count;me++){let F=se[me],K=oe*he*F.speed;a.position.set(F.x*K,Math.max(.07,.21+_e*F.lift+(Y?.43:0)),Y?F.position+F.z*he*.57:F.z*K),a.rotation.set(me+V*5,V*7-me,V*8),a.scale.set(F.size*de,F.size*de*1.5,F.size*de),a.updateMatrix(),ae.setMatrixAt(me,a.matrix)}ae.instanceMatrix.clearUpdateRanges(),ae.instanceMatrix.addUpdateRange(0,ae.count*16),ae.instanceMatrix.needsUpdate=!0}let H=new Set,X=new Set;function G(D,V){if(Number.isFinite(V)||(V=l??0),l!==void 0&&V<l)for(let W=s.length-1;W>=0;W--)s[W].start!==void 0&&(O(s[W]),s.splice(W,1));l=V;for(let W of D.zones??[]){if(!Object.hasOwn(R1,W.kind)||W.life<=0)continue;let oe=W.kind+":"+W.id;if(H.add(oe),!t.has(oe)){let Te="zone:"+W.kind,Y=y(Te,()=>S(W.kind));Y.poolKey=Te,t.set(oe,Y)}b(W,t.get(oe),V)}P(t,H);for(let W of D.shots??[]){if(W.kind!=="crane")continue;if(X.add(W.id),!i.has(W.id)){let Y=y("crane",()=>T(e,!0));Y.poolKey="crane",i.set(W.id,Y)}let oe=i.get(W.id),Te=V+(Number(W.id)||0)*.37;oe.group.position.set(W.x,1.04+.13*Math.sin(Te*9),W.z),oe.group.rotation.y=Math.atan2(W.vx,W.vz),oe.group.scale.setScalar(Math.max(.74,2*(W.r??.4))),_(oe,Te)}P(i,X);for(let W=s.length-1;W>=0;W--){let oe=s[W];oe.start??=V;let Te=(V-oe.start)/C1[oe.type];Te>=1?(O(oe),s.splice(W,1)):k(oe,Te)}}function Q(){w(e),e.clear();for(let D of o.values())for(let V of D)w(V.node??V.group);o.clear(),t.clear(),i.clear(),s.length=0;for(let D of Object.values(r))D.dispose()}function J(D){c=D.tier==="high",h=D.particles,d=D.trails}return{update:G,burst:q,dispose:Q,setQuality:J}}var Xl,A3,Cu,C1,R1,E3,C3,R3,P3,L1=ct(()=>{yi();Xl=Math.PI*2,A3=n=>Math.max(0,Math.min(1,n)),Cu={lens:[10050047,16762202,16777165],rail:[10050047,16762202,16777165],hammer:[14038033,16742443,16773282],punch:[14562577,16748082,16773808],echo:[14562577,16748082,16773808],nest:[2530414,9043921,15400946]},C1={lens:.82,rail:.68,hammer:.92,punch:.53,echo:.61,nest:.56},R1={lens:0,hammer:1,nest:2,rail:3},E3=24,C3=Object.fromEntries(Object.entries(Cu).map(([n,e])=>[n,e.map(t=>new Fe(t))])),R3=`
  varying vec2 u;
  void main() {
    u = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,P3=`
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
`});function jd(n,e,t){let i=[],s=[],r=[];for(let a=0;a<=t;a++){let l=a/t,c=n(l),h=n(l+.001).sub(c),d=new z(-h.z,0,h.x).normalize().multiplyScalar(e(l)*.5);if(i.push(c.x-d.x,c.y-.035,c.z-d.z),i.push(c.x+d.x,c.y+.035,c.z+d.z),s.push(l,0,l,1),a<t){let u=a*2;r.push(u,u+2,u+1,u+1,u+2,u+3)}}let o=new wt;return o.setAttribute("position",new et(i,3)),o.setAttribute("uv",new et(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function O3(){let n=[],e=[],t=[[.14,.02,.1],[.17,0,.31],[-.05,.012,.98],[-.21,-.025,.45],[-.1,-.07,.12],[-.018,.085,.42]],i=[[0,1,5,11588569],[1,2,5,16187391],[2,3,5,8036011],[3,4,5,5403007],[4,0,5,14609904],[4,3,2,2701640],[4,2,1,6060678],[4,1,0,7243665]],s=new Fe;for(let o=0;o<4;o++){let a=Math.cos(o*Ru/4),l=Math.sin(o*Ru/4);for(let[c,h,d,u]of i){s.setHex(u);for(let f of[c,h,d]){let[g,x,p]=t[f];n.push(g*a+p*l,x,-g*l+p*a),e.push(s.r,s.g,s.b)}}}let r=new wt;return r.setAttribute("position",new et(n,3)),r.setAttribute("color",new et(e,3)),r.computeVertexNormals(),r}function U1(n){let e=new ut;e.name="Combat effects",n.add(e);let t=new Set,i=F=>(t.add(F),F),s=F=>i(new Tt({toneMapped:!1,...F})),r=(F,K)=>i(new nn({vertexShader:U3,fragmentShader:F,uniforms:K,depthWrite:!1,transparent:!0,side:Pt,toneMapped:!1})),o=(F,K)=>r(k3,{color:{value:new Fe(F)},core:{value:new Fe(K)},opacity:{value:1},time:{value:0}});function a(F,K,le,I=0){let re=new mt(F,K);return re.renderOrder=I,le.add(re),re}let l=i(new ln(2,2).rotateX(-Math.PI/2)),c=i(new ss(.89,1,64).rotateX(-Math.PI/2)),h=i(new ol(1,28).rotateX(-Math.PI/2)),d=i(new Xr(1,28,16)),u=i(new mi(1,1)),f=i(O3()),g=i(new ss(.075,.145,18).rotateX(-Math.PI/2)),x=i(new ln(2,2)),p=i(new Pn(1,0)),m=s({color:925739,transparent:!0,opacity:.3,depthWrite:!1}),v=s({vertexColors:!0,side:Pt}),T=s({color:1717312,side:Pt}),_=r(`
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
  `,{color:{value:new Fe(15859711)}});_.blending=xi;let S=i(jd(F=>new z(Math.sin(F*Math.PI)*.44,Math.sin(F*Math.PI)*.25,-3+F*3.27),F=>.09+F*.52,30)),b=i(jd(F=>{let K=-1.26+F*2.52;return new z(Math.sin(K),.12+Math.sin(K)*.28,Math.cos(K))},F=>.07+.38*Math.sin(F*Math.PI),32)),w=i(jd(F=>{let K=-1.45+F*2.9,le=.82+F*.24;return new z(Math.sin(K)*le,.25+F*.73,Math.cos(K)*le)},F=>.1+.45*Math.sin(F*Math.PI),42)),y={};for(let[F,[K,le,I]]of Object.entries(us))y[F]={trail:o(K,le),arc:o(le,I),core:s({color:I}),rim:s({color:le}),color:s({color:K}),shadow:s({color:K,transparent:!0,opacity:.21,depthWrite:!1,side:Pt})};let A=[],P=[],U=[],O=[],q=[],k=!0,H=!0,X=0,G=0,Q=0,J=250,D=new di(p,s({color:16777215}),J);D.frustumCulled=!1,D.instanceMatrix.setUsage(Wi),D.count=0,e.add(D);let V=new Ft,W=new Fe,oe=new z(0,1,0),Te=new z;function Y(F,K,le,I,re,we,E,M,B,Z=7){if(!k)return;let te=G++%J,ve=q[te]??(q[te]={});Object.assign(ve,{x:F,y:K,z:le,vx:I,vy:re,vz:we,color:E,life:M,size:B,gravity:Z,started:X})}function ee(F,K,le,I,[re,we,E],M=.9,B=null){if(k)for(let Z=0;Z<le;Z++){let te=B==null?Math.random()*Ru:B+(Math.random()-.5)*2.2,ve=I*(.25+Math.random()*.85);Y(F,M,K,Math.sin(te)*ve,1.1+Math.random()*I*.55,Math.cos(te)*ve,[re,we,E][Z%3],.18+Math.random()*.46,.026+Math.random()*.12)}}function C(){let F=new ut;e.add(F);let K=a(h,m,F,1),le=a(h,y.blue.shadow,F,1),I=new ut,re=new ut,we=new ut,E=new ut;F.add(I),I.add(re),re.add(we,E);let M=a(S,y.blue.trail,I,6),B=a(S,y.blue.arc,I,7);B.position.set(-.12,-.11,.08),B.scale.set(.42,.5,.84),a(f,v,we);let Z=a(g,T,we);Z.position.y=.045;let te=a(x,_,we,12);te.rotation.set(-.95,.18,-.27);let ve=a(u,y.ember.color,E),be=a(u,y.ember.core,E),pe=a(b,y.ember.arc,E,8),xe=a(b,y.ember.trail,E,7);return{rig:F,shade:K,halo:le,air:I,model:re,steel:we,magic:E,wake:M,wakeFine:B,shine:te,body:ve,heart:be,lip:pe,flare:xe}}function N(){let F=r(N3,{time:{value:0},phase:{value:0},fade:{value:1},color:{value:new Fe}});return{surface:a(l,F,e,3),material:F,lastEmission:-1}}function L(){let F=r(F3,{time:{value:0},opacity:{value:1},color:{value:new Fe(10287103)}});F.side=os;let K=a(d,F,e,9),le=a(c,s({color:10287103,transparent:!0,opacity:.78,depthWrite:!1,side:Pt}),e,4);return{surface:K,underlay:le,material:F}}function ie(){let F=new ut;e.add(F);let K=a(w,o(16777215,16777215),F,9),le=a(w,o(16777215,16777215),F,10),I=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Pt}),F,5),re=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Pt}),F,4),we=a(x,_,F,11);return{node:F,sweep:K,edge:le,rim:I,shimmer:re,ray:we,type:"",duration:0,started:-10}}function ce(F){let{type:K,kind:le,x:I,z:re,seat:we}=F,E=F.angle??0,M=F.r??1,B=Object.hasOwn(us,le)?le:we===1?"coral":"blue",te=us[K==="parry"?"blue":B],ve=Q++%36,be=O[ve]??(O[ve]=ie()),pe=K==="hit"||K==="break"||K==="ko",xe=K==="slash"||K==="dash",Re=Math.max(xe?1.35:.68,M);Object.assign(be,{type:K,started:X,duration:K==="ko"?.83:K==="blast"?.6:K==="steam"?.65:xe?.33:.41,radius:Re,angle:E}),be.node.position.set(I,.038,re),be.node.rotation.y=E,be.node.visible=!0,be.sweep.visible=xe,be.edge.visible=xe,be.rim.visible=K!=="dash",be.shimmer.visible=K!=="dash"&&K!=="slash",be.ray.visible=pe||K==="parry"||K==="cast"||K==="blast",be.sweep.material.uniforms.color.value.setHex(te[0]),be.sweep.material.uniforms.core.value.setHex(te[1]),be.edge.material.uniforms.color.value.setHex(te[1]),be.edge.material.uniforms.core.value.setHex(te[2]),be.rim.material.color.setHex(te[1]),be.shimmer.material.color.setHex(te[0]),be.sweep.rotation.y=K==="dash"?Math.PI:0,be.edge.rotation.y=be.sweep.rotation.y-.12,be.edge.position.y=.14,be.ray.position.y=pe?1.1:.62,be.ray.rotation.set(-.79,-E,.27),K==="steam"?ee(I,re,28,4,[11394266,14151403,16056312],.28):ee(I,re,K==="ko"||K==="blast"?40:K==="parry"?23:xe?15:13,K==="ko"||K==="blast"?7:K==="break"?5.6:4.5,te,xe?.6:.9,K==="slash"?E:null)}function ye(F){let K=0;for(let le of F.slice(0,48)){let I=A[K]??(A[K]=C());K++;let re=le.kind==="steel",we=re?le.seat===1?"coral":"blue":L3[le.kind]??"gale",E=y[we],M=Math.atan2(le.vx,le.vz),B=X*(re?18:8)+le.id,Z=1+(re?.012:.11)*Math.sin(B),te=re?Math.max(.62,le.r*2.2):Math.max(.54,le.r);if(I.rig.visible=!0,I.rig.position.set(le.x,0,le.z),I.rig.rotation.y=M,I.shade.position.set(.14,.034,.055),I.shade.scale.set(te*.95,1,te*.66),I.halo.position.set(0,.032,0),I.halo.scale.set(te*1.26,1,te*.95),I.halo.material=E.shadow,I.air.position.y=Z,I.wake.visible=I.wakeFine.visible=H,I.wake.material=E.trail,I.wakeFine.material=E.arc,I.wake.scale.set(re?.67:te*1.2,1,re?.87:1.13),I.wake.rotation.z=Math.sin(B)*.18,I.model.scale.setScalar(te),I.model.rotation.set(0,0,0),I.steel.visible=re,I.magic.visible=!re,re){I.steel.rotation.set(.13+.08*Math.sin(B),B,.19);let ve=Math.pow(Math.abs(Math.sin(B*.42)),11);I.shine.position.set(.023,.079,.76),I.shine.scale.set(.19+ve*.27,.13+ve*.19,1)}else{let ve=le.kind==="wave",be=le.kind==="fire";if(I.body.visible=be,I.heart.visible=!ve,I.body.material=E.color,I.body.scale.set(.79,.88,1.02),I.body.rotation.set(B*.59,-B*.38,B*.14),I.heart.material=E.core,I.heart.position.set(0,.04,be?.38:0),I.heart.scale.setScalar(be?.66:.48),I.heart.rotation.set(B,-B*.54,0),I.lip.material=E.arc,I.lip.scale.set(ve?1.46:.92,1,ve?.77:.89),I.lip.rotation.set(ve?-.3:B*.77,ve?.02:B,.15),I.flare.material=E.trail,I.flare.scale.set(ve?1.25:1.12,1,ve?.68:1),I.flare.position.set(.08,-.09,ve?-.41:-.27),I.flare.rotation.set(ve?-.42:-B*.89,ve?.12:-B,.27),Math.floor(X*40+le.id)!==I.dustStep){I.dustStep=Math.floor(X*40+le.id);let[pe,xe]=us[we];Y(le.x+(Math.random()-.5)*te,Z,le.z,-le.vx*.22,be?1.47:.53,-le.vz*.22,Math.random()>.6?xe:pe,.32,te*.17,be?-1.5:1.2)}}}for(let le=K;le<A.length;le++)A[le].rig.visible=!1}function Se(F){let K=0;for(let le of F.slice(0,22)){let I=P[K]??(P[K]=N());K++;let re=D3[le.kind],we=["ember","tide","gale","coral"][re]??"coral",E=D1(le.life/(le.maxLife||1)),M=le.r||1;if(I.surface.position.set(le.x,.028,le.z),I.surface.scale.set(M,1,M),I.surface.visible=!0,I.material.uniforms.phase.value=re??3,I.material.uniforms.time.value=X+le.id*.57,I.material.uniforms.fade.value=re===3?E:Math.min(1,E*4.8),I.material.uniforms.color.value.setHex(us[we][1]),(re===0||re===2)&&X>I.lastEmission+.044){I.lastEmission=X;for(let B=0;B<3;B++){let Z=X*4+Math.random()*Ru,te=M*(.36+Math.random()*.57),ve=re===0?.49:2.25;Y(le.x+Math.sin(Z)*te,.06,le.z+Math.cos(Z)*te,Math.cos(Z)*ve,.92+Math.random()*2,-Math.sin(Z)*ve,us[we][B],.42+Math.random()*.25,.045+Math.random()*.068,-1.7)}}}for(let le=K;le<P.length;le++)P[le].surface.visible=!1}function ae(F){for(let K=0;K<F.length;K++){let le=F[K],I=U[K]??(U[K]=L()),re=le.guard>0&&le.hp>0;if(I.surface.visible=re,I.underlay.visible=re,re){let we=Math.sin(X*25)*.045,E=le.kind==="gale"?us.gale[1]:us.blue[1];I.surface.position.set(le.x,1.06,le.z),I.surface.scale.set(1.3+we,1.42+we,1.3+we),I.surface.rotation.y=X*2,I.material.uniforms.color.value.setHex(E),I.material.uniforms.opacity.value=.68+we*2,I.material.uniforms.time.value=X,I.underlay.position.set(le.x,.04,le.z),I.underlay.scale.set(1.18+we,1,1.18+we),I.underlay.material.color.setHex(E)}if(k&&le.dash>0&&le.hp>0&&X>(I.dashStep??-1)+.027){I.dashStep=X;let we=le.angle??0,E=us[le.kind]??us.blue;for(let M=0;M<6;M++){let B=(Math.random()-.5)*1.4;Y(le.x+Math.cos(we)*B,.2+Math.random()*1.4,le.z-Math.sin(we)*B,-Math.sin(we)*12,.4,-Math.cos(we)*12,E[M%3],.2+Math.random()*.11,.12,0)}}}for(let K=F.length;K<U.length;K++)U[K].surface.visible=!1,U[K].underlay.visible=!1}function se(){for(let F of O){let K=D1((X-F.started)/F.duration);if(F.node.visible=K<1,!F.node.visible)continue;let le=1-(1-K)**3,I=1-K;F.sweep.scale.set(F.radius*(.59+le*.44),1,F.radius*(.43+le*.53)),F.edge.scale.set(F.radius*(.61+le*.48),.95,F.radius*(.46+le*.56)),F.sweep.material.uniforms.opacity.value=I**1.35,F.edge.material.uniforms.opacity.value=I**1.7*.92,F.sweep.material.uniforms.time.value=X,F.edge.material.uniforms.time.value=X;let re=F.radius*(.29+le*1.12);F.rim.scale.set(re,1,re),F.shimmer.scale.set(re*.81,1,re*.81),F.rim.material.opacity=I**1.9*.73,F.shimmer.material.opacity=I**1.55*.37,F.shimmer.position.y=.012,F.ray.visible=F.ray.visible&&K<.32,F.ray.scale.setScalar(F.radius*(.1+Math.sin(Math.PI*K*2.6)*.49)),F.node.rotation.y=F.angle+(F.type==="slash"?-.18+le*.38:0)}}function he(){let F=0;for(let K of q){let le=X-K.started;if(le<0||le>K.life)continue;let I=1-le/K.life,re=K.size*Math.min(1,I*2.9);V.position.set(K.x+K.vx*le,Math.max(.044,K.y+K.vy*le-.5*K.gravity*le**2),K.z+K.vz*le),Te.set(K.vx,K.vy-K.gravity*le,K.vz).normalize(),V.quaternion.setFromUnitVectors(oe,Te),V.scale.set(re*.52,re*(1.43+Math.hypot(K.vx,K.vz)*.15),re*.52),V.updateMatrix(),D.setMatrixAt(F,V.matrix),D.setColorAt(F,W.setHex(K.color).multiplyScalar(.43+I*.57)),F++}D.count=F,D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0)}function de(F,K){let le=Number.isFinite(K)?K:X;if(X===0&&le>.2){for(let I of O)I.started===0&&(I.started=le);for(let I of q)I.started===0&&(I.started=le)}X=le;for(let I of Object.values(y))I.trail.uniforms.time.value=X,I.arc.uniforms.time.value=X;ye(F.shots??[]),Se(F.zones??[]),ae(F.actors??[]),se(),he()}function _e(){e.removeFromParent(),D.dispose();for(let F of t)F.dispose();t.clear(),e.clear()}function me(F){k=F.particles,H=F.trails,k||(q.length=0,G=0,D.count=0)}return{update:de,burst:ce,dispose:_e,setQuality:me}}var Ru,D1,us,L3,D3,U3,N3,k3,F3,N1=ct(()=>{yi();Ru=Math.PI*2,D1=(n,e=0,t=1)=>Math.max(e,Math.min(t,n)),us={prism:[9590015,16763984,16773068],forge:[16728097,16747032,16768934],flock:[641685,8912863,15532024],ember:[16737835,16765291,16774092],tide:[1363925,8911850,15925235],gale:[16103751,16771221,16775375],blue:[3054019,10287103,16121855],coral:[14174787,16751217,16772834]},L3={fire:"ember",wave:"tide",wind:"gale"},D3={fire:0,pool:1,vortex:2,warning:3},U3=`
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,N3=`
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
`,k3=`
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
`,F3=`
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
`});function F1(n,e){let t=new oa({canvas:n,antialias:!0,alpha:!1,powerPreference:"high-performance"}),i=new Vr,s=new rs(-15,15,8.4375,-8.4375,.1,80);i.background=new Fe(1648169);let r=new Cs(16768941,2.05);r.position.set(-10,17,6),r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:16,bottom:-16,near:1,far:46}),r.shadow.normalBias=.022,r.shadow.bias=-4e-4,r.castShadow=!0;let o=new qr(14872831,11703442,1.85),a=new Cs(16768423,1.1);a.position.set(5,5,-8),i.add(r,o,a),t.shadowMap.type=Yr;let l=e.getContext("2d"),c=u1(i),h=n1(i),d=[],u=[],f=new z,g=new fi(new z(0,1,0),0),x=new bl,p=jg(i),m=(L,ie=1)=>new Tt({color:L,opacity:ie,transparent:!0,depthWrite:!1});function v(L,ie,ce,ye){let Se=new mt(new ss(L,ie,48),m(ce,ye));return Se.rotation.x=-Math.PI/2,Se}for(let L=0;L<2;L++){let ie=new ut,ce=new mt(new al(.17,.34,3),m(k1[L]));ce.rotation.x=Math.PI/2,ce.position.set(0,.01,1.09);let ye=v(0,.82,789017,.46);ye.scale.y=.76,ie.add(ye,v(.82,.88,k1[L],.94),ce),u.push(ie),i.add(ie)}let T=new ut;T.add(v(.57,.63,16768627,.94));let _=new mt(new Pn(.44),new Vn({color:16767850,emissive:16752384,emissiveIntensity:.7,flatShading:!0}));T.add(_),i.add(T);let S,b,w,y=-1,A=[],P=0,U=0,O={tier:"high",shadows:!0,seals:!0,particles:!0,trails:!0,shake:!0};function q(){let L=n.clientWidth,ie=n.clientHeight,ce=Math.min(devicePixelRatio,{high:1.65,medium:1.25,low:1}[O.tier],{high:1830,medium:1440,low:1120}[O.tier]/Math.max(L,1));t.setSize(Math.max(1,Math.round(L*ce)),Math.max(1,Math.round(ie*ce)),!1);let ye=Math.max(16.8,29.2*ie/L),Se=ye*L/ie;s.left=-Se/2,s.right=Se/2,s.top=ye/2,s.bottom=-ye/2,s.updateProjectionMatrix()}function k(L){O=L,L.seals||h.reset(),L.shake||(P=0),c.setQuality(L),w?.setQuality(L),b?.setQuality(L),t.shadowMap.enabled!==L.shadows&&(t.shadowMap.enabled=L.shadows,i.traverse(ie=>{ie.material&&(ie.material.needsUpdate=!0)})),q()}function H(){h.reset(),b?.dispose(),w?.dispose(),w=I1(i),w.setQuality(O),b=U1(i),b.setQuality(O),A=[],P=0}let X=0,G=0;function Q(L){y!==L.variant&&(S?.dispose(),y=L.variant,o.intensity=y===1?1.37:1.85,r.color.set([16768941,12377343,16774632,13818879][y]),r.intensity=y===1?1.49:2.05,S=L.variant===3?a1(i,L.obstacles):A1(i,L.obstacles,L.variant));for(let ie of d)ie.dispose();d.splice(0,2,...L.actors.map(ie=>(bt[ie.kind]?_u:v1)(i,ie.kind,ie.seat))),X=0,G=0,s.zoom=1,s.updateProjectionMatrix(),H()}let J=(L,ie,ce)=>(f.set(L,ie,ce).project(s),[(1+f.x)*e.width/2,(1-f.y)*e.height/2]),D=0,V=0;function W(L,ie){let ce=n.getBoundingClientRect();return x.setFromCamera({x:(L-ce.left)/ce.width*2-1,y:1-(ie-ce.top)/ce.height*2},s),x.ray.intersectPlane(g,f),{x:f.x-D,z:f.z-V}}let oe={interrupt:"\u6253\u65AD",block:"\u683C\u6321",backstab:"\u80CC\u523A",pierce:"\u7A7F\u900F",slam:"\u649E\u5899",feint:"\u64A4\u62DB",vault:"\u817E\u7A7A",drop:"\u51FB\u843D",evade:"\u95EA\u907F",parry:"\u5F39\u53CD",break:"\u7834\u969C",heal:"\u56DE\u751F",steam:"\u84B8\u6C7D",ultimate:"\u5965\u4E49"};function Te(L,ie){if((L.type==="ultimate"||L.type==="loose"&&L.heavy||L.type==="swing"&&L.action==="spell")&&O.seals&&ie&&h.start(L),bt[L.kind]&&L.action&&["throw","slash","cast"].includes(L.type)||["through","reprisal","miss"].includes(L.type))return;if(["moon","shatter","fuse"].includes(L.type)){b.burst({...L,type:L.type==="fuse"?"blast":"parry"});return}if(L.type==="purify")w.burst({...L,type:"lens"});else if(L.type==="awaken")w.burst({...L,type:"hammer"});else if(L.type==="cross")O.trails&&b.burst({...L,type:"dash"}),b.burst({...L,...L.end,type:"dash"});else if(L.type==="block"||L.type==="slam")b.burst({...L,type:L.type==="block"?"parry":"hit"});else if(L.type==="loose")L.heavy&&b.burst({...L,type:"cast"});else if(L.type==="swing"){let ye=ke(L,L.action);ye.shape==="line"&&ye.shove&&b.burst({...L,type:"dash",r:1.3}),ye.shape==="arc"&&!ye.ground&&b.burst({...L,type:"slash"}),ye.shape==="line"&&!ye.shove&&w.burst({...L,type:"punch",length:ye.reach,r:ye.width}),(ye.ground||ye.shape==="circle")&&w.burst({...L,type:L.kind==="breaker"?"hammer":"lens"})}else L.type==="plume"?w.burst({...L,type:"nest"}):L.type==="vent"||L.type==="shift"?w.burst({...L,type:L.type==="vent"?"hammer":"lens"}):L.type==="slash"&&L.kind==="forge"?w.burst({...L,type:"punch",length:2.3,r:1.35}):J0.has(L.type)?w.burst(L):["throw","ward","heal","ultimate","backstab","pierce","feint"].includes(L.type)||b.burst(L);ie&&O.shake&&(P=Math.max(P,{slam:.14,block:.045,backstab:.1,parry:.095,ko:.22,blast:.15,rail:.12,hammer:.19,punch:.08,echo:.16,hit:L.amount>=15?.09:.025}[L.type]||0));let ce=L.source==="nest"?"\u62C6\u5DE2":oe[L.type]||(L.amount?"\u2212"+L.amount:"");ce&&A.push({...L,label:ce,life:.66})}function Y(L,ie,ce,ye,Se){l.font="900 "+ye+"px system-ui",l.textAlign="center",l.lineWidth=4,l.lineJoin="round",l.strokeStyle="#12141fb3",l.strokeText(L,ie,ce),l.fillStyle=Se,l.fillText(L,ie,ce)}let ee={actors:[],shots:[],zones:[]},C=new Set(["orb","arrow","crane","ray","slug","feather"]);function N(L,ie,ce,ye=!1,Se=null,ae=[],se=null,he){U+=ie,P*=Math.exp(-ie*18);let de=Math.sin(U*237)*P,_e=Math.cos(U*283)*P,[me,F]=L.actors,K=ye?Math.min(1.54,25/(Math.abs(me.x-F.x)+7),16/(Math.abs(me.z-F.z)*.83+6)):1,le=1-Math.exp(-ie*3),I=(re,we)=>re+(we-re)*le;X=I(X,ye?(me.x+F.x)/2:0),G=I(G,ye?(me.z+F.z)/2:0),s.zoom=I(s.zoom,Math.max(1,K)),s.updateProjectionMatrix(),D=de,V=_e,s.position.set(X+de,22,14.45+G+_e),s.lookAt(X+de,0,-.55+G+_e),s.updateMatrixWorld(),S.update(U,L.obstacles),h.update(ie),ee.shots.length=0,ee.zones.length=0,ee.actors=L.actors;for(let re of L.shots)C.has(re.kind)||ee.shots.push(re);for(let re of L.zones)Ia.has(re.kind)||ee.zones.push(re);b.update(ee,U),w.update(L,U),c.update(L,U);for(let[re,we]of L.actors.entries())d[re].update(we,U,O.trails),u[re].visible=we.hp>0,u[re].position.set(we.x,.032,we.z),u[re].rotation.y=we.angle;T.visible=!!L.pickup,L.pickup&&(T.position.set(L.pickup.x,.05,L.pickup.z),_.position.y=.88+.17*Math.sin(U*5),_.rotation.y=U*2.8),p(L),t.render(i,s),l.clearRect(0,0,e.width,e.height),L.vault&&e1(L,l,J,Y),bt[me.kind]&&Zg(L,l,J,Y,Se,he);for(let re of L.zones){if(!["vortex","warning","hammer","lens","nest"].includes(re.kind))continue;let[we,E]=J(re.x,.06,re.z),M=J(re.x+re.r,.06,re.z)[0]-we,B=J(re.x,.06,re.z+re.r)[1]-E;l.save(),l.lineWidth=re.life<.38?5:3,l.strokeStyle=re.life<.38?"#fff9d9":"#ffc76b",l.beginPath(),l.ellipse(we,E,M,B,0,-Math.PI/2,Math.PI*(2*re.life/re.maxLife-.5)),l.stroke(),l.restore()}for(let re of L.actors){if(re.hp<=0)continue;let[we,E]=J(re.x,bt[re.kind]?3+(re.height||0):2.7,re.z);L.actors[1-re.seat].featherUntil>=L.tick&&Y("\u7FBD\u5370",we+56,E+1,17,"#93ffe5");let M=re.seat?"#ff8369":"#61fff3";if(re.guard>0&&!bt[re.kind]){let[B,Z]=J(re.x,1,re.z);l.save(),l.beginPath(),l.arc(B,Z,e.width*s.zoom*.046,-Math.PI/2,Math.PI*(2*re.guard/.32-.5)),l.lineWidth=4,l.strokeStyle="#ffedaa",l.stroke(),l.restore()}if(l.fillStyle="#091419dd",l.fillRect(we-33,E-7,66,10),l.fillStyle=M,l.fillRect(we-31,E-5,62*re.hp/re.maxHp,6),re.kind==="forge"){l.fillStyle=re.heat===2?"#ffd360":"#fa834f";for(let B=0;B<(re.heat??0);B++)l.fillRect(we-30+B*32,E+5,28,5)}Y(re.comboUntil>=L.tick?"\u63A5\u62F3":re.stun?"\u786C\u76F4":re.slow?"\u7F13\u901F":re.guard?"\u53CD":"P"+(re.seat+1),we,E-13,16,M)}if(se){let re=L.actors[0],we=se.angle,E=(B,Z=0)=>J(re.x+Math.sin(we+Z)*B,.075,re.z+Math.cos(we+Z)*B);l.save(),l.beginPath(),l.moveTo(...E(1.55)),l.lineTo(...E(1.03,.26)),l.lineTo(...E(1.14)),l.lineTo(...E(1.03,-.26)),l.closePath(),l.lineWidth=3,l.strokeStyle="#06181f",l.stroke(),l.fillStyle="#96fff6",l.fill();let M=ke(re,"slash").near?"slash":ke(re,"spell").near?"spell":null;if(M&&!Se&&!re.action&&!re.stun&&!re.dash&&!re.cd[M]){let B=ke(re,M),Z=gs(L,re,B,M,we,se.distance,!0),te=Z.target??Z.landing,[ve,be]=J(te.x,.08,te.z);l.strokeStyle="#88f2e7",l.lineWidth=2.5,l.beginPath(),l.ellipse(ve,be,15,12,0,0,Math.PI*2),l.stroke(),l.beginPath(),l.arc(ve,be,3.5,0,Math.PI*2),l.fill(),Y(B.name+(se.distance===B.near?" \xB7 \u8FD1":" \xB7 \u8FDC"),Math.max(55,Math.min(ve,e.width-55)),Math.min(be+35,e.height-100),17,"#a6fff5")}l.restore()}if(ae.length){let re=L.actors[0],we=ae.at(-1),[E,M]=J(we.x,.05,we.z);l.save(),l.strokeStyle="#8cf1b6",l.lineWidth=3,l.setLineDash([5,9]),l.beginPath(),l.moveTo(...J(re.x,.05,re.z));for(let B of ae)l.lineTo(...J(B.x,.05,B.z));l.stroke(),l.setLineDash([]),l.translate(E,M),l.fillStyle="#0e442ca8",l.beginPath(),l.ellipse(0,0,22,16,0,0,2*Math.PI),l.fill(),l.stroke(),l.beginPath(),l.moveTo(-9,-8),l.lineTo(0,2),l.lineTo(9,-8),l.stroke(),l.restore()}if(ce){let[re,we]=J(ce.x,.05,ce.z),E=L.actors[0];if(!Se&&!E.action&&!E.dash&&bt[E.kind]){let Z=ke(E,"slash").shape==="jump"||ke(E,"slash").shape==="cross"?"slash":ke(E,"spell").shape==="target"?"spell":null;if(Z&&!E.cd[Z]){let te=ke(E,Z),ve=Math.atan2(ce.x-E.x,ce.z-E.z),be=gs(L,E,te,Z,ve,Math.hypot(ce.x-E.x,ce.z-E.z),!0),pe=be.target??be.landing;if(Math.hypot(pe.x-ce.x,pe.z-ce.z)>.48){let[xe,Re]=J(pe.x,.08,pe.z);l.save(),l.beginPath(),l.ellipse(xe,Re,21,16,0,0,Math.PI*2),l.strokeStyle="#8af7ed",l.lineWidth=2.8,l.stroke(),Y(te.name+"\u843D\u70B9",xe,Re+37,17,"#a6fff5"),l.restore()}}}let[M,B]=J(E.x,.04,E.z);l.save(),l.lineWidth=1.6,l.strokeStyle="#fff7d999",l.setLineDash([5,9]),l.beginPath(),l.moveTo(M,B),l.lineTo(re,we),l.stroke(),l.strokeStyle="#fffbe1",l.setLineDash([]),l.lineWidth=2.4,l.beginPath(),l.arc(re,we,12,0,Math.PI*2);for(let Z=0;Z<4;Z++){let te=Math.cos(Z*Math.PI/2),ve=Math.sin(Z*Math.PI/2);l.moveTo(re+te*8,we+ve*8),l.lineTo(re+te*19,we+ve*19)}l.stroke(),l.restore()}for(let re of L.marks){let we=L.actors[re.seat],[E,M]=J(re.x,.28,re.z),[B,Z]=J(we.x,.28,we.z);if(l.save(),l.globalAlpha=Math.min(.88,re.life*2),l.strokeStyle=re.seat?"#ff957a":"#92fff8",we.kind==="prism"||we.kind==="flock")l.strokeStyle=we.kind==="prism"?"#edbcff":"#8cffe0",l.lineWidth=3,l.beginPath(),l.arc(E,M,20,-Math.PI*.5,Math.PI*(re.life*.5-.5)),l.stroke();else if(!we.cd.recall){let te=L.actors[1-re.seat],ve=we.x-re.x,be=we.z-re.z,pe=((te.x-re.x)*ve+(te.z-re.z)*be)/(ve*ve+be*be),xe=pe>0&&pe<1&&Math.hypot(te.x-re.x-pe*ve,te.z-re.z-pe*be)<.91;xe&&(l.strokeStyle="#ffe89b"),l.setLineDash(xe?[10,4]:[4,10]),l.lineWidth=xe?2.6:1.3,l.beginPath(),l.moveTo(E,M),l.lineTo(B,Z),l.stroke()}l.setLineDash([]),l.translate(E,M),l.rotate(U*1.7),l.lineWidth=2.3,l.fillStyle="#15202f",l.beginPath();for(let te=0;te<8;te++){let ve=te%2?5:14;l.lineTo(Math.cos(te*Math.PI/4)*ve,Math.sin(te*Math.PI/4)*ve)}l.closePath(),l.fill(),l.stroke(),l.restore()}if(L.pickup){let[re,we]=J(L.pickup.x,1.75,L.pickup.z);Y("\u56DE\u751F",re,we,17,"#ffdf86")}for(let re of A){let[we,E]=J(re.x,1.95,re.z);l.globalAlpha=Math.min(1,re.life*5),Y(re.label,we+12,E-110*(.66-re.life),re.amount?24:31,re.type==="hit"?"#fff7df":"#ffe08a"),re.life-=ie}l.globalAlpha=1,A=A.filter(re=>re.life>0)}return new ResizeObserver(q).observe(n),k(O),{setup:Q,target:W,burst:Te,draw:N,setQuality:k,resize:q,resetEffects:H}}var k1,O1=ct(()=>{Qg();t1();kn();qn();Hd();kd();i1();l1();f1();yi();b1();E1();ac();L1();N1();k1=[6946806,16741974]});function B1(n,e,t=1,i="balanced"){let{actors:s,tick:r,shots:o,zones:a,obstacles:l,pickup:c}=n,h=s[e],d=s[1-e],u=Mi(h,d);if(t===-1)return{};let f=Qd(t),g=Math.floor(r/f),x=(n.seed??0)%1009/1009*Math.PI*2,p=Math.sin(r*en*1.65+e*2.3+x)>0?1:-1,m=Math.sin(g*2.57+e*3.17+x)*[.34,.13,.035][t],v=Math.min(.52,i==="rush"&&u<3.2?.06:u/16)*[0,.58,.83][t],T=Jn(h,{x:d.x+d.vx*v,z:d.z+d.vz*v})+m;if(bt[h.kind])return B3(n,h,d,i,T,u,p,g,t);let _=h.kind==="forge",S=h.kind==="flock",b=h.kind==="prism",w=_?2.3:S?7.6:b?8:h.kind==="gale"?4.6:h.kind==="tide"?7:6,y=Math.cos(r*.039+e+x)>.43,A=i==="rush",P=i==="kite",U=i==="counter",O=U&&(d.stun>0||d.cd.guard>1.3&&!d.guard),q=_&&u>7?4.9:A?h.cd.slash>.25||d.guard?4.6:1.9:P?9.6:U?O?1.65:5.1:y?1.5:w,k=c&&h.hp<h.maxHp-8?c:d,H=o.find(Se=>{if(Se.seat===e)return!1;let ae=h.x-Se.x,se=h.z-Se.z,he=Math.hypot(Se.vx,Se.vz),de=(ae*Se.vx+se*Se.vz)/(he*he);return de>0&&de<(U?[.15,.25,.29][t]:[.08,.19,.255][t])&&Math.abs(ae*Se.vz-se*Se.vx)/he<.75+Se.r}),X=a.some(Se=>Se.seat!==e&&Se.kind!=="nest"&&(Se.kind==="rail"?oc(Se,h):Mi(Se,h)<Se.r+.38)),G=a.find(Se=>Se.kind==="nest"&&Se.seat!==e&&Mi(Se,h)<2.7&&Se.life>.1),Q=-1/0,J=0,D=0;for(let Se=0;Se<16;Se++){let ae=Se*Math.PI/8,se=Math.sin(ae),he=Math.cos(ae),de={x:h.x+se*1.5,z:h.z+he*1.5};if(Math.min(un[0]-.48-Math.abs(de.x),un[1]-.48-Math.abs(de.z))<-.05)continue;let me=-Math.abs(Mi(de,k)-(k===d?q:0));me+=p*Math.sin(ae-Jn(h,d))*(k===d?A?.76:P?1.3:.82:.1),Mi(de,d)<1.1&&u<2.5&&(me-=3);for(let F of l)F.hp>0&&Mi(de,F)<F.r+.65&&(me-=5);for(let F of a)F.seat===e||F.kind==="nest"||(F.kind==="rail"?oc(F,de)&&(me-=9):Mi(F,de)<F.r+.3&&(me-=6-Mi(F,de)));H&&(me+=2*Math.abs(Math.sin(ae-Jn(h,H)))),me>Q&&(J=se,D=he,Q=me)}let V=r>=[42,27,17][t],W=V&&(g+e*3)%[6,3,6][t]<(t===0?1:t===1?2:5),oe=!!((W||U&&V&&t>0)&&(H||d.attack>.16&&u<3.2)&&!h.cd.guard),Te=A||O||!P&&!U&&y,Y=!oe&&(!A||!d.guard&&h.cd.slash<.18)&&V&&Te&&u>3.9&&u<6.3&&t>0,ee=!oe&&W&&(X||!!H||P&&u<3.1),C=t>0&&n.marks.some(Se=>{if(Se.seat!==e||Mi(h,Se)<u)return!1;let ae=Jn(h,d)-Jn(h,Se);return Math.cos(ae)>0&&Math.abs(Math.sin(ae))*u<.82}),N=n.marks.filter(Se=>Se.seat===e),L=_?h.heat===2&&u<3.7&&!d.guard&&!(h.comboUntil>=r):b?N.length>0&&(X||!!H||u<3)&&Mi(N[0],d)>4:S?N.length===2||N.some(Se=>Se.life<1):C;Y&&A&&!h.cd.dash&&!ee&&(J=Math.sin(T),D=Math.cos(T));let ie=!!G&&u>3&&!h.cd.slash&&!H,ce=_&&h.comboUntil>=r&&u<2.95,ye=_?u<6.4&&u>2.3&&!d.guard:S?u<13:u<13&&u>(A&&h.cd.slash>0?1.4:2);return{x:J,z:D,angle:ie?Jn(h,G):T,distance:u,recall:L,fire:V&&(!_||u<8.5)&&u>(A?h.cd.slash>.1?1.15:2.7:U?4.2:2.45)&&(!(A||U)||!d.guard)&&(t>0||g%3===0),slash:V&&(ie||ce||u<2.7&&!((U||A)&&d.guard)),guard:oe,dash:!!(ee||Y&&(A||O||W)),spell:V&&ye&&!ie&&!ce&&(t>0||g%5===1),ult:V&&!ce&&!ie&&u<(_?3.8:11)&&h.energy>=100}}function B3(n,e,t,i,s,r,o,a,l){let c=e.kind==="arcanist",h=e.kind==="duelist",d=e.kind==="breaker",u=e.kind==="ranger",f=e.kind==="shade",g=e.kind==="warden",x=i==="kite"?.78:i==="rush"?.07:.31,p=r>(c?i==="rush"?4:8:h?1.95:2.7)?1:c?-.8:.1;(e.stun||e.action)&&(p*=.65);let m={x:Math.sin(s)*p+Math.cos(s)*o*x,z:Math.cos(s)*p-Math.sin(s)*o*x,angle:s,distance:r};if(u||f||g){let w=r>(u?i==="rush"?5:9.5:f?1.65:2.35)?1:u?-.8:.05,y=f&&oi(t,Jn(t,e))?1.15:x;m.x=Math.sin(s)*w+Math.cos(s)*y*o,m.z=Math.cos(s)*w-Math.sin(s)*y*o,(f||g)&&(Math.abs(e.x)>un[0]-.75&&e.x*m.x>0&&(m.x=-Math.sign(e.x)*.65),Math.abs(e.z)>un[1]-.75&&e.z*m.z>0&&(m.z=-Math.sign(e.z)*.65)),u&&(Math.abs(e.x)>10&&e.x*m.x>0&&(m.x=-Math.sign(e.x)*.4),Math.abs(e.z)>5.45&&e.z*m.z>0&&(m.z=-Math.sign(e.z)*.4))}for(let b of n.obstacles)if(b.hp&&Mi(e,b)<2.27){let w=e.x-b.x,y=e.z-b.z;if(w*m.x+y*m.z<0){let A=Math.sign(w*m.z-y*m.x)||o;m.x=-y*A+.12*w,m.z=w*A+.12*y}}let v=ke(t);if(e.action||e.dash||e.stun){let b=ai(e);return b==="spell"&&r<5.6?{...m,spell:!0}:b==="slash"&&(r<3.7||v?.ground||t.guard)?{...m,slash:!0}:m}let T=v&&t.action.age<v.wind&&v.wind-t.action.age<=14&&Fn(t,t.action,v,e,.28)&&!["bolt","guard","cross","shield"].includes(v.shape),_=n.shots.some(b=>b.seat!==e.seat&&Mi(e,b)<4.3&&(e.x-b.x)*b.vx+(e.z-b.z)*b.vz>0),S=(a+Math.floor(n.seed??0)+e.seat*3)%10<[3,i==="counter"?9:i==="rush"?4:7,10][l];if(c&&t.height&&!e.cd.slash&&r<5.2&&v.wind-t.action.age>7)return{...m,slash:!0};if(f&&Ji(t,e)&&r<3&&!e.cd.spell)return{...m,angle:Jn(e,t),spell:!0};if(g&&v?.ground&&!e.cd.spell&&!t.height&&r<5.65&&v.wind-t.action.age>ke(e,"spell").wind)return{...m,spell:!0,angle:Jn(e,t)};if(S&&(T||_)){if(g&&!e.cd.slash&&(_||!v.ground&&v.shape!=="circle"))return{...m,angle:Jn(e,t),slash:!0};if(u&&!e.cd.slash&&T&&!v.air&&v.wind-t.action.age>4)return{...m,slash:!0};if(f&&!e.cd.slash&&T&&r<4.8&&v.wind-t.action.age>10&&v.shape!=="circle")return{...m,angle:Jn(e,t),slash:!0};if(h&&!e.cd.slash&&(!T||!v.ground&&v.shape!=="circle"))return{...m,slash:!0};if(d&&!e.cd.slash&&T&&!v.air&&v.wind-t.action.age>4)return{...m,slash:!0};if(!e.cd.dash)return{...m,dash:!0,x:-Math.sin(s)*.85+o*Math.cos(s),z:-Math.cos(s)*.85-o*Math.sin(s)}}if(u){if(oi(t,Jn(t,e))&&l>0){let b=v.wind-t.action.age,w=e.cd.spell?ke(e,"fire"):ke(e,"spell");if(b>w.wind+Math.max(0,r-1)*50/w.speed-3)return m}if(!e.cd.slash&&r<4.3)return{...m,slash:!0};if(!e.cd.spell&&r<18&&(r>5||t.action)&&!t.guard)return{...m,spell:!0};if(r<17&&!t.guard)return{...m,fire:!0}}else if(f){if(!e.cd.slash&&r<5.85&&(r>3.6||t.action&&e.cd.spell<.35))return{...m,angle:Jn(e,t),slash:!0};if(!t.guard&&!oi(t,Jn(t,e))){if(!e.cd.spell&&r<3.15&&(!t.action||e.cd.slash>.4))return{...m,spell:!0};if(r<2.55)return{...m,fire:!0}}if(!e.cd.dash&&r>6&&r<9&&i==="rush")return{...m,dash:!0}}else if(g){if(t.height)return m;if(!e.cd.spell&&r<5.9&&!t.guard&&(r>3||t.action||a%4===0))return{...m,spell:!0};if(r<3.2&&!t.guard)return{...m,fire:!0};if(!e.cd.dash&&r>6&&r<9&&i==="rush")return{...m,dash:!0}}else if(c){if(!e.cd.slash&&r<4.25&&!(t.kind==="breaker"&&!t.cd.slash&&r>2.8))return{...m,slash:!0};if(!e.cd.spell&&r<=12.5){let b=[0,.22,.38][l],w={x:t.x+b*t.vx,z:t.z+b*t.vz};return{...m,spell:!0,angle:Jn(e,w),distance:Mi(e,w)}}if(r<14)return{...m,fire:!0}}else{if(!e.cd.spell&&r<(h?6.2:4.8)&&(!d||t.action||t.cd.dash>0||a%3===0))return{...m,spell:!0};if(d&&r<7.2&&!e.cd.slash&&(r>3.4||!v))return{...m,slash:!0};if(r<ke(e,"fire").reach+.1)return{...m,fire:!0};if(!e.cd.dash&&r>5.8&&r<7.6&&i==="rush")return{...m,dash:!0}}return m}var Mi,Jn,Pu,Qd,z1=ct(()=>{qn();ac();Ur();Mi=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Jn=(n,e)=>Math.atan2(e.x-n.x,e.z-n.z),Pu={balanced:{name:"\u5747\u8861",tip:"\u8FDC\u8FD1\u5207\u6362\uFF0C\u6309\u5C40\u52BF\u4E89\u593A\u8865\u7ED9\u3002"},rush:{name:"\u8FFD\u5200",tip:"\u8D34\u8FD1\u62D4\u5200\uFF0C\u501F\u95EA\u6B65\u8FFD\u51FB\u3002"},kite:{name:"\u6E38\u51FB",tip:"\u6A2A\u79FB\u62C9\u5F00\u8DDD\u79BB\uFF0C\u7528\u98DE\u5203\u538B\u5236\u3002"},counter:{name:"\u53CD\u6253",tip:"\u7559\u5F39\u53CD\u63A5\u62DB\uFF0C\u4F3A\u673A\u6536\u5203\u548C\u8FD1\u8EAB\u60E9\u7F5A\u3002"}},Qd=n=>[16,8,5][n]});var tw={};function r0(n){let e=Sr.indexOf(n);return'--atlas:url("./'+(e<3?wi.atlas:wi.extraAtlas)+'");--pos:'+e%3*50+"%;--color:"+z3[e]}function a0(n){return Pe==="local"?s0(Ei[1+n]).map(Mo):Lt.labels()}function K1(n){if(Lt.keyboard()){if(Zt.value==="flank")return"T \u4E3E\u76FE \xB7 \u677E\u5F00\u65B9\u5411\u6309 K\uFF0C\u518D\u6309 A + L \u56DE\u8EAB\u80CC\u523A";if(Zt.value==="jump")return"T \u5F00\u542F\u843D\u661F \xB7 \u91D1\u5708\u8FC7\u534A\u6309 K \u8FD1\u8DF3"}if(Li)return n.replace(/按 T|T 开启|T 键切换|T 让/g,"\u70B9\u6728\u6869").replaceAll(" K"," \u804C\u4E1A\u6280").replaceAll(" Q"," \u91CD\u62DB").replaceAll(" J"," \u666E\u653B").replaceAll("\u7A7A\u683C","\u95EA\u73B0");let[e,t,i]=Lt.labels();return n.replace(/ [KQJ]/g,s=>" "+{K:t,Q:i,J:e}[s[1]])}function J1(){return Lt.clickMove()?"\u53F3\u952E\u79FB\u52A8 \xB7 S \u505C\u6B65 \xB7 \u5DE6\u952E\u666E\u653B \xB7 Q \u804C\u4E1A\u6280 \xB7 E \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0":"WASD \u516B\u5411 \xB7 J \u666E\u653B \xB7 K \u804C\u4E1A\u6280 \xB7 L \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0"}function W3(n){let e=j1[n.seat];e.style=r0(n.kind),e.querySelector("b").textContent=rn[n.kind].ult,e.getAnimations().forEach(t=>t.cancel()),e.animate([{opacity:0,transform:Zl?"none":"translateY(-25%)"},{opacity:1,transform:"none",offset:.13},{opacity:1,offset:.68},{opacity:0,transform:Zl?"none":"translateY(-10%)"}],{duration:840,easing:"ease-out"})}function l0(n="spell"){let e=Dt==="home"?Tn:0;X3.open(sn[e],n,a0(e))}function ps(){Y1.forEach(r=>r.ariaPressed=String(r.dataset.mode===Pe&&(Pe!=="trial"||r.id==="rogueMode"==!!$l))),ne("difficulty").hidden=!["solo","watch"].includes(Pe)&&!yr();let n=De&&Pe==="watch";_a.hidden=!n,ne("difficulty").querySelector("label").textContent=n?"\u53CC\u65B9\u5F3A\u5EA6":yr()&&!$l?"\u8D77\u59CB\u5F3A\u5EA6":"\u7535\u8111\u5F3A\u5EA6";let e=bi[jn.value],t=De&&Pe==="solo"&&!!e.warning;if(De)for(let r of jn.options)r.textContent=(n?"\u8D64 \xB7 ":"")+bi[r.value].name+(!n&&Number(r.value)===kl?" \xB7 \u966A\u7EC3":"");n||(va=!1),ne("profiles").hidden=ne("difficulty").hidden,ne("blueBot").hidden=Pe!=="watch",ne("mentor").hidden=!De||Pe!=="solo",ne("inputMode").hidden=!De||Li||Pe==="watch"||Pe==="local";for(let r of ne("inputMode").querySelectorAll("button"))r.ariaPressed=String(r.dataset.control==="point"===Lt.clickMove());let i=Pe==="trial";ne("format").parentElement.hidden=i||Pe==="training",Zt.parentElement.hidden=!De||Pe!=="training",ne("map").parentElement.hidden=i||Pe==="training"&&!!Zt.value,De&&(ne("dummy").textContent=Du()==="slash"?"\u6728\u6869\u4E3E\u76FE":"\u6728\u6869\u91CD\u62DB"),ne("itinerary").hidden=!yr(),yr()&&(ne("itinerary").innerHTML=ro()?"<span>\u5916\u5EAD</span><i></i><span>\u5C94\u8DEF</span><i></i><span>\u6DF1\u5904</span><i></i><span>\u738B\u5EA7</span>":"<span>01\u3000\u5251\u58EB</span><span>02\u3000\u8FDC\u7A0B</span><span>03\u3000\u5B88\u5173</span>"),ne("p2").disabled=i,i&&(Tn=0,sn[1]=ql[0],Zt.value="");for(let r=0;r<2;r++){let o=ne("p"+(r+1));o.ariaPressed=String(Tn===r),o.textContent=(Tn===r?"\u25C6  ":"")+xa(r)+"  /  "+In()[r],o.onclick=()=>{Tn=r,ps()}}lo(".card").forEach((r,o)=>{r.ariaPressed=String(Sr[o]===sn[Tn]),r.querySelector("em").textContent=[0,1].filter(a=>sn[a]===Sr[o]).map(xa).join(" \xB7 ")});let s=rn[sn[Tn]];if(De){let r=a0(Tn);ne("description").innerHTML="<b>"+ri.map((o,a)=>'<button data-skill="'+o+'"><kbd>'+Mo(r[a])+"</kbd> "+s.skills[o].name+"</button>").join("")+'<button data-skill="spell" class="open-moves">\u770B\u8303\u56F4\u4E0E\u65F6\u673A \u2197</button></b><p>'+(Lt.keyboard()&&["breaker","shade","arcanist"].includes(sn[Tn])?"\u6309\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002":"")+s.hint+'</p><span id="matchtip">\u5BF9\u9635 '+rn[sn[1-Tn]].name+"\u3000"+(yr()?ro()?"\u51FB\u788E\u91D1\u7EB9\u67F1\uFF0C\u8D70\u8FD1\u62FE\u53D6\u5BC6\u94A5\u3002\u80DC\u540E\u53EF\u8FDB\u5BC6\u5BA4\uFF0C\u4E5F\u53EF\u76F4\u63A5\u9009\u95E8\u3002":"\u6BCF\u5173\u6EE1\u8840\uFF0C\u80DC\u540E\u9009\u4E00\u679A\u7B26\u5370\u3002\u5931\u8D25\u53EF\u91CD\u8BD5\u672C\u5173\u3002":t&&!Tn?["\u5148\u8EB2\u5F00\u865A\u7EBF\u8303\u56F4\u3002\u5BF9\u624B\u6536\u62DB\u540E\u4F1A\u505C\u987F 1 \u79D2\u3002","\u9884\u8B66\u7F29\u77ED\uFF0C\u7559\u610F\u5BF9\u65B9\u6536\u62DB\u540E\u7684\u8D70\u4F4D\u3002","\u5BF9\u624B\u4F1A\u4FA7\u79FB\u548C\u4F7F\u7528\u804C\u4E1A\u6280\u3002\u770B\u5230\u9632\u5FA1\u518D\u6362\u62DB\u3002"][Number(jn.value)-kl]:H3[sn[1-Tn]])+"</span>"}else ne("description").innerHTML="<b>"+(Pe==="local"?Ei[1+Tn][4]:"Q")+"\u3000"+s.spell+"\u3000\u3000 "+(Pe==="local"?Ei[1+Tn][5]:"E")+"\u3000"+s.ult+(s.weapon?"\u3000\u3000 "+(Pe==="local"?Ei[1+Tn][6]:"F")+"\u3000"+s.weapon.recall:"")+"</b><p>"+(s.weapon?"<span>"+s.weapon.fire+" \xB7 "+s.melee+"\u3000"+s.tactic+"</span>":"")+s.hint+" "+s.finish+"</p>";if(ne("home").inert=!1,ne("start").disabled=!1,ne("start").textContent={trial:ro()?"\u8FDB\u5165\u5730\u5BAB":yr()?"\u5F00\u59CB\u4E09\u5173\u8BD5\u70BC":"\u6311\u6218\u4E09\u5EA7\u5EAD\u9662",training:"\u8FDB\u5165\u7EC3\u4E60",solo:"\u5F00\u59CB\u5BF9\u51B3",local:"\u53CC\u4EBA\u5F00\u6218",watch:"\u5F00\u59CB\u89C2\u6218"}[Pe]+"\u3000 \u2192",ne("hint").textContent=i?De?ro()?"\u56DB\u5BA4\u63A2\u9669\u3000\xB7\u3000\u4E00\u6B21\u590D\u751F\u3000\xB7\u3000\u4E8C\u5BA4\u6DEC\u70BC":"Level "+[1,2,3].map(r=>to.indexOf(c0(r))+1).join(" \u2192 ")+"\u3000\xB7\u3000\u7B26\u5370\u4EC5\u672C\u8F6E\u6709\u6548":ql.map(r=>rn[r].name).join(" \u2192 ")+"\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":Pe==="training"?"\u968F\u65F6\u6309 T \u5207\u6362\u6728\u6869\u6295\u63B7\u6A21\u5F0F":"\u70B9\u51FB\u5E2D\u4F4D\uFF0C\u518D\u9009\u4E0B\u65B9\u89D2\u8272\u3000\xB7\u3000\u6BCF\u5C40 60 \u79D2",Pe==="solo"&&(ne("hint").textContent="\u9009\u62E9\u804C\u4E1A\u548C\u7535\u8111\u5F3A\u5EA6"),Pe==="watch"&&(ne("hint").textContent=oo==null?"\u9009\u62E9\u53CC\u65B9\u804C\u4E1A\u548C\u7535\u8111\u5F3A\u5EA6\u3002":"\u590D\u73B0\u573A\u6B21 \xB7 \u79CD\u5B50 "+oo+" \xB7 \u9996\u5C40\u751F\u6548"),ne("hint").hidden=De&&Pe==="solo",De&&Pe==="training"&&(ne("hint").textContent=sn[1]==="arcanist"?sn[0]==="breaker"?"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u6DA8\u5230\u4E00\u534A\u6309 K \u8DF3\u5288":"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u95ED\u5408\u524D\u6309\u7A7A\u683C\u95EA\u73B0":sn[1]==="duelist"&&sn[0]==="duelist"?"T \u5F00\u542F\u7A81\u523A\u3000\xB7\u3000\u770B\u89C1\u76F4\u7EBF\u6309 K \u67B6\u53CD":"T \u8BA9\u5BF9\u624B\u5FAA\u73AF\u91CD\u62DB\u3000\xB7\u3000R \u91CD\u7F6E"),De&&Pe==="training"&&Zt.value&&(ne("hint").textContent=Sa[Zt.value][3]),n){let r=Q1().map(o=>bi[o].name);ne("hint").textContent=va?"\u65E7\u89C2\u6218\u94FE\u63A5 \xB7 \u6539\u52A8\u6863\u4F4D\u53EF\u5207\u6362\u65B0 Bot":r.join(" \u5BF9 ")+(oo==null?"\u3000\xB7\u3000\u540C\u6863\u5171\u7528\u51B3\u7B56\u9884\u7B97":"\u3000\xB7\u3000\u79CD\u5B50 "+oo)}De&&Pe==="training"&&(ne("hint").textContent=K1(ne("hint").textContent)),document.body.dataset.keyboard=String(Lt.keyboard()),ne("helpText").textContent=Pe==="local"?"\u9752\u5E2D WASD\u3000/\u3000\u8D64\u5E2D \u65B9\u5411\u952E\u3000\xB7\u3000\u5404\u81EA\u6309\u65B9\u5411\u7784\u51C6":Li?"\u6A2A\u5C4F\u6E38\u73A9\u3000\xB7\u3000\u5DE6\u4FA7\u79FB\u52A8\uFF0C\u53F3\u4FA7\u51FA\u62DB":De?(Lt.keyboard()?"1\u20136 \u9009\u89D2 \xB7 Enter \u5F00\u6218\u3000 /\u3000 ":"")+J1():"WASD \u79FB\u52A8\u3000 \xB7\u3000 \u5DE6\u952E\u8FDC\u653B\u3000 \xB7\u3000 \u53F3\u952E\u8FD1\u6218\u3000 \xB7\u3000 \u7A7A\u683C\u95EA\u6B65"}function ix(){let n=Pe==="local";if(ne("drill").hidden=Pe!=="training",ne("trainingBar").hidden=!(Vs||pn),ne("assistName").textContent=pn?"\u53D7\u51FB\u91CD\u7EC3":"\u5927\u5251\u58EB\u5E26\u7EC3",ne("assistPace").textContent=br+"\xD7",ne("exitRetry").hidden=!pn,ne("equipped").hidden=!je?.vault&&!je?.earned.length,ne("equipped").textContent=je?.vault?[je.revive?"\u590D\u751F \xD71":"\u590D\u751F \xD70",Kl(),xs[je.boon]?.gift].filter(Boolean).join("\u3000/\u3000"):je?Kl():"",ne("aimMode").hidden=!De||Pe==="local"||Pe==="watch"||Li,ii(ne("aimMode"),Lt.aimMode()),Iu=null,ya=0,Zi.hidden=!De||Pe!=="training",!Zi.hidden){let e={jump:"slash",flash:"dash",parry:"slash",wall:"spell",pierce:"spell",flank:"slash",block:"slash"};Zi.replaceChildren(new Option("\u4E0D\u9884\u89C8",""),...ri.map(t=>new Option("\u9884\u89C8 \xB7 "+ke(Ee.actors[0],t).name,t))),Zi.value=e[Zt.value]??"spell"}ne("pace").textContent=ga+"\xD7",ne("dummy").ariaPressed=String(Bs),ne("stick").hidden=!Li||n||Pe==="watch";for(let e=0;e<2;e++){let t=Ee.actors[e],i=rn[t.kind];if(i0[e].innerHTML='<i class="portrait" style="'+r0(t.kind)+'"></i><div><b>'+xa(e)+(vn.levels&&(Pe==="watch"||["solo","trial"].includes(Pe)&&e)?" \xB7 "+bi[vn.levels[e]].name:"")+"\u3000"+i.name+'</b><output></output><div class="hp"><div class="fill"></div></div><div class="power"><div class="fill"></div></div></div>',De){let o=document.createElement("div");o.className="phase-meter",o.innerHTML="<i></i><strong></strong><span></span>",i0[e].lastElementChild.append(o)}let s=tx[e];s.hidden=Li&&e===1&&!n&&Pe!=="watch",s.replaceChildren();let r=s0(Ei[n?e+1:0]);for(let[o,[a,l]]of Lu.entries()){let c=document.createElement("button");c.className="key";let h={spell:i.spell,ult:i.ult,slash:i.melee,fire:i.weapon?.fire,recall:i.weapon?.recall};c.innerHTML="<b></b>"+(i.skills?.[a].name??h[a]??l),c.cap=i.skills?.[a]?.cooldown/50||({fire:i.weapon?.period,slash:i.weapon?.cycle,recall:i.weapon?.reload}[a]??(Lu[o][2]||i.cd)),c.dataset.label=Pe==="watch"||e&&!n?"\xB7":Li&&!n?"\u25C6":De?a0(e)[o]:Mo(r[o]),De&&(c.dataset.skill=a),De&&!e&&!n&&!Lt.keyboard()&&Pe!=="watch"&&(c.onpointerenter=d=>{d.pointerType==="mouse"&&(Iu=a)},c.onpointerleave=()=>{Iu=null}),Lt.keyboard()?(c.tabIndex=-1,c.style.pointerEvents="none"):Pe!=="watch"&&(!e||n)?Lt.connect(c,r[o]):c.style.pointerEvents="none",s.append(c)}}ne("round").textContent=Pe==="training"?"\u7EC3\u4E60":Pe==="trial"?je?.vault?fs().name+"\u3000"+Ut+" / 4":"\u7B2C "+Ut+" / "+(je?.stages.length??ql.length)+" \u5173":_o[Ee.variant]+"\u3000"+ex()}function ii(n,e){n.textContent!==String(e)&&(n.textContent=e)}function h0(){return bn?Di[Ee.tick-1]:ao}function Y3(n,e){let t=n.querySelector(".phase-meter"),i=h0()?.[e.seat],s=bi[vn.levels?.[e.seat]],r=Yg(e);if(!r&&i?.prepare){let o=i.strikeTick-Ee.tick+1;r={label:"\u51C6\u5907 \xB7 "+ke(e,i.prepare).name,state:"wind",fraction:1-o/s.warning,time:(o*en).toFixed(2)+"s"}}if(!r&&i?.restUntil>=Ee.tick){let o=i.restUntil-Ee.tick+1;r={label:s.technique||i.x||i.z?"\u8C03\u6574":"\u505C\u987F",state:"chain",fraction:Math.min(1,o/s.pause),time:(o*en).toFixed(2)+"s"}}t.hidden=!r,r&&(t.dataset.phase=r.state,t.firstChild.style.transform="scaleX("+r.fraction+")",ii(t.children[1],r.label),ii(t.lastChild,r.time))}function Z3(){let n=ne("readout");if(!De||bn||Dt!=="fight"||Pe==="local"||Pe==="watch"){n.hidden=!0;return}if(Pe==="training"){let a=Bs&&!ya?Og(Ee,Zt.value,Li,Lt.labels()):"";ne("coach").hidden=!a,a&&ii(ne("coach"),a)}else ne("coach").hidden=!0;let e;if(Ee.vault?.mobs.some(a=>a.kind==="fuse"&&a.until&&Math.hypot(a.x-Ee.actors[0].x,a.z-Ee.actors[0].z)<fo+.3))ne("coach").hidden=!1,ii(ne("coach"),"\u7206\u8424\u84C4\u529B \xB7 \u653B\u51FB\u6253\u65AD\u6216\u8D70\u51FA\u7EA2\u5708");else if(Ee.vault?.warning)ne("coach").hidden=!1,ii(ne("coach"),"\u5F39\u5E55\u5C06\u81F3 \xB7 \u8EB2\u5F00\u91D1\u7EBF\u6216\u501F\u63A9\u4F53");else if((Pe==="solo"||je)&&vn.level===kl&&!Vs&&!pn){let a=h0()?.[1],l=a?.prepare?"\u907F\u5F00\u865A\u7EBF\u8303\u56F4":a?.restUntil>=Ee.tick&&!Ee.actors[1].action&&!Ee.shots.some(c=>c.seat===1)?Li?"\u5BF9\u624B\u505C\u987F \xB7 \u9760\u8FD1\u540E\u70B9\u666E\u653B":"\u5BF9\u624B\u505C\u987F \xB7 \u5BF9\u51C6\u540E\u6309\u4F4F "+Lt.labels()[0]:"";ne("coach").hidden=!l,l&&ii(ne("coach"),l)}if(Vs||pn){let a=Li?["\u6A2A\u626B","\u8DF3\u5288","\u88C2\u5730","\u95EA\u73B0"]:Lt.labels();e=Cg(Ee,Lt.aim(Ee,0),a,Lt.clickMove());let l=e?.text??(pn?zs.tip:"");ne("coach").hidden=!l,l&&ii(ne("coach"),l)}let t=Iu||e?.key||Pe==="training"&&Zi.value,i=Ee.actors[0];if(!t||i.action||i.dash||i.stun){n.hidden=!0;return}let s=Ol(Ee,i,t,Lt.aim(Ee,0)),r=s.m,o=["guard","shield","flash"].includes(r.shape)?"\u5373\u65F6":(r.wind*en).toFixed(2)+"s "+(r.shape==="bolt"?"\u51FA\u624B":"\u751F\u6548");return n.hidden=!!e,ii(n,r.name+"\u3000"+o+"\u3000\xB7\u3000"+s.note),s}function Jl(){if(bn&&(ii(ne("frameTime"),(Ee.tick*en).toFixed(2)+"s"),ne("frameBack").disabled=Ee.tick===0,ne("frameNext").disabled=Ee.tick===Di.length),Ee.vault){let n=[je.revive?"\u590D\u751F \xD71":"\u590D\u751F \xD70",Kl(),xs[je.boon]?.gift,Ee.vault.secret?.found?"\u5BC6\u94A5 \u2713":""].filter(Boolean).join("\u3000/\u3000");ii(ne("equipped"),n)}Pe==="training"&&ii(ne("record"),De?Zt.value?"\u62C6\u62DB\u6210\u529F "+o0+" \u6B21":"\u6210\u529F\u53CD\u5236 "+(Ee.actors[0].stats.counters??0)+" \u6B21":"\u6210\u529F\u5F39\u53CD "+Ee.actors[0].stats.parry+" \u6B21"),ii(ne("timer").querySelector("strong"),Pe==="training"?"\u221E":Math.max(0,Math.ceil(ef-Ee.tick*en)));for(let n=0;n<2;n++){let e=Ee.actors[n],t=i0[n];De&&Y3(t,e),ii(t.querySelector("output"),e.hp+" / "+e.maxHp);let i=e.hp*100/e.maxHp+"%";t.querySelector(".hp .fill").style.width=i,t.querySelector(".hp").style.setProperty("--hp",i),t.querySelector(".power .fill").style.width=(De?100*(1-e.cd.dash*50/ke(e,"dash").cooldown):e.energy)+"%",Lu.forEach(([s],r)=>{let o=tx[n].children[r],a=s==="ult",l=s==="recall"&&tf(Ee,e);if(De){let u=!bn&&Lt.queued(n,s);o.classList.toggle("buffered",u),u?o.dataset.feedback=e.cd[s]>.18?"\u51B7\u5374\u4E2D":"\u5F85\u63A5":delete o.dataset.feedback,o.classList.toggle("casting",s===e.action?.key&&e.action.age<e.action.wind||s==="dash"&&e.dash>0),o.classList.toggle("previewing",!n&&Pe==="training"&&Zi.value===s)}let c=o.cap,h=e.cd[s],d=a&&e.energy<100?Math.floor(e.energy)+"%":h>0?(Math.ceil(h*10)/10).toFixed(1):s==="recall"&&e.kind==="forge"&&!l?(e.heat??0)+"/2":o.dataset.label;o.firstChild.textContent!==d&&(o.firstChild.textContent=d),o.style.setProperty("--wait",(a?100-e.energy:h/c*100)+"%"),o.classList.toggle("dim",h>0||s==="recall"&&!l),o.classList.toggle("lit",De&&ai(e)===s||a&&e.energy>=100||s==="recall"&&l>0&&!h)})}}function ba(n){ne("announce").hidden=!n,ne("announce").textContent=n}function ds(n){Lt.clear();for(let e of j1)e.getAnimations().forEach(t=>t.cancel());Dt=n,ma=0,Os=0,ba(""),ne("callout").textContent="",ne("coach").hidden=ne("readout").hidden=!0,Yl=0,ya=0}function wa(){je=null,Ut=1,pn=null,Vs=!1,Mn.close(),ds("home"),ne("hud").hidden=!0,ne("home").hidden=!1,ne("error").hidden=!0,bn=!1,ps()}function $3(n){console.error(n),wa(),ne("error").hidden=!1,ne("error").textContent="\u65E0\u6CD5\u8F7D\u5165\u6218\u573A\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL 2 \u652F\u6301\uFF0C\u5237\u65B0\u540E\u91CD\u8BD5\u3002"}async function Si(n=!0){if(pn=null,zs=null,Dt!=="opening"){ne("home").inert=!0,Mn.close(),ds("opening"),ne("replayBar").hidden=!0,ne("start").disabled=!0,ne("start").textContent="\u51C6\u5907\u6218\u573A\u2026",n&&(Ut=1,Nu=[0,0],Z1=Vs?1:ne("format").selectedIndex+1,Bs=!1,o0=0);try{let e=Pe==="trial";if(n&&(je=null,yr())){let i=crypto.getRandomValues(new Uint32Array(1))[0];je=ro()?H0(V1??i):z0(i),ro()&&(V1=null)}e&&(sn[1]=fs()?.foe??ql[Ut-1]),vn=await Lg({mode:Pe,seed:Pe==="watch"?oo:void 0,levels:De&&Pe==="watch"&&!va?Q1():void 0,kinds:sn,variant:e?G1():Pe==="training"&&Zt.value?3:ne("map").selectedIndex,level:e?je?c0(Ut):Math.min(2,Ut-1):De?Number(jn.value):jn.selectedIndex}),De&&Pe!=="watch"&&(vn.levels=[vn.level,vn.level]),ao.fill(null),Pe==="watch"&&(oo=void 0,va=!1);let t=e?["balanced",fs()?.style??q3[Ut-1]]:["rush","balanced"];if(vn.styles=Uu.map((i,s)=>i.value==="auto"?t[s]:i.value),Ee=vn.state,je?.vault?Y0(Ee,je):je&&ic(Ee.actors[0],je),!Gs&&Pe==="training"){let i=De?1.25:sn[0]==="forge"?2.15:4.4;Ee.actors.forEach((s,r)=>{s.x=r?i:-i,s.z=Ee.variant===1||Ee.variant===3?2:0}),(Zt.value==="pierce"||Zt.value==="block")&&Ee.actors.forEach((s,r)=>{s.x=(r?1:-1)*(Zt.value==="pierce"?3.6:2.55),s.z=Zt.value==="pierce"?0:2}),Zt.value==="wall"&&Ee.actors.forEach((s,r)=>{s.x=r?11.3:7.6,s.z=0}),Ee.actors[0].energy=100}ni||(ni=F1(ne("world"),ne("overlay"))),ne("home").hidden=!0,ne("hud").hidden=!1,ne("commands").hidden=!1,ne("replayBar").hidden=!0,ni.setQuality($1),ni.resize(),ni.setup(Ee),ix(),Jl(),ni.draw(Ee,0,null),ku=structuredClone(Ee),Di=[],n0=performance.now(),bn=!1,ds("ready"),_r=1.45,ba(Vs?"\u534A\u901F\u5E26\u7EC3":Pe==="training"?"\u8BD5\u3000\u62DB":e?je?.vault?"\u7B2C "+Ut+" \u5BA4 \xB7 "+fs().name:"\u7B2C "+Ut+" \u5173 \xB7 "+_o[G1()]:"\u7B2C "+Ut+" \u5C40"),Ni("start")}catch(e){$3(e)}}}function co(n,e,t,i){Mn.classList.remove("run-result","vault-result","forge-result","secret-panel"),ne("tag").textContent=n,ne("heading").textContent=e,ne("summary").innerHTML=t,ne("actions").replaceChildren(...i.map(([s,r],o)=>{let a=document.createElement("button");return a.textContent=s,o||(a.className="primary"),a.onclick=r,a})),Mn.showModal()}function Ta(){if(Dt==="pause"){Mn.close(),ds(H1);return}["ready","fight"].includes(Dt)&&(H1=Dt,ds("pause"),co(_o[Ee.variant]+"\u3000/\u3000\u7B2C "+Ut+" \u5C40","\u6682\u65F6\u505C\u624B",je?(je.vault?"<p>\u5730\u5BAB #"+je.seed+"\u3000\xB7\u3000"+(je.revive?"\u590D\u751F\u53EF\u7528":"\u590D\u751F\u5DF2\u7528")+"\u3000\xB7\u3000\u8FD4\u56DE\u9009\u89D2\u5C06\u7ED3\u675F\u672C\u8F6E</p>":"<p>\u91CD\u8BD5\u4FDD\u7559\u7B26\u5370\uFF0C\u8FD4\u56DE\u9009\u89D2\u7ED3\u675F\u672C\u8F6E\u3002</p>")+(je.boon?"<p>"+xs[je.boon].gift+"\u3000"+xs[je.boon].effect+"</p>":"")+rc(je).map(n=>"<p>"+ys[n].name+"\u3000"+ys[n].effect+(je.earned.includes(ys[n].link)?" \xB7 "+ys[n].bonus:"")+"</p>").join(""):"<p>\u6062\u590D\u540E\u4ECE\u5F53\u524D\u5E27\u7EE7\u7EED\u3002\u66F4\u6362\u89D2\u8272\u4F1A\u91CD\u7F6E\u672C\u573A\u6BD4\u5206\u3002</p>",[["\u7EE7\u7EED\u5BF9\u51B3",Ta],["Dev \u9762\u677F",()=>sx.open(!0)],...De?[["\u62DB\u5F0F\u56FE\u9274",()=>l0(Zi.hidden?"spell":Zi.value||"spell")]]:[],["\u64CD\u4F5C\u6307\u5357",()=>ne("book").showModal()],...je?.vault?[]:[pn?["\u91CD\u8BD5\u7247\u6BB5",()=>u0()]:je?["\u91CD\u8BD5\u672C\u5173",()=>Si(!1)]:["\u91CD\u65B0\u5F00\u59CB",()=>Si()]],["\u8FD4\u56DE\u9009\u89D2",wa]]))}function u0(){Mn.close(),pn=Pg(ku,Di,zs),Ee=pn.state,pn.damage=Ee.actors[1].stats.damage,ao[1]=pn.bot,br=.5,bn=!1,si=!1,ne("commands").hidden=!1,ne("replayBar").hidden=!0,ni.resetEffects(),ix(),Jl(),ds("ready"),_r=1.2,ba("\u8BD5\u4E00\u6B21")}function rx(){pn=null,Mn.close(),Aa(Di.length),d0()}function K3(){let n=Ee.result?.winner===1?"\u518D\u8BD5\u4E00\u6B21":"\u7247\u6BB5\u5B8C\u6210";ds("score"),co("\u53D7\u51FB\u91CD\u7EC3\u3000/\u3000\u4E0D\u8BA1\u5165\u6BD4\u5206",n,"<p>\u8FD9\u6B21\u627F\u53D7 "+(Ee.actors[1].stats.damage-pn.damage)+" \u70B9\u4F24\u5BB3\u3002\u539F\u5C40\u6BD4\u5206\u4E0E\u56DE\u653E\u5DF2\u4FDD\u7559\u3002</p>",[["\u518D\u7EC3\u4E00\u6B21",u0],["\u8FD4\u56DE\u539F\u5C40\u7ED3\u7B97",rx],["\u8FD4\u56DE\u9009\u89D2",wa]])}function J3(){let n=Object.entries(yo);co("\u5730\u5BAB\u3000/\u3000\u7B2C\u4E8C\u5BA4\u5DF2\u6E05\u3000\xB7\u3000\u6DEC\u70BC","\u9009\u4E00\u79CD\u6218\u6280\u5F3A\u5316","<p>\u4FDD\u7559\u73B0\u6709\u9057\u7269\u3002\u5F3A\u5316\u6301\u7EED\u5230\u672C\u8F6E\u7ED3\u675F\u3002</p>",n.map(([e,t])=>[t.name,()=>{je=X0(je,e),Mn.close(),f0(0)}])),Mn.classList.add("run-result","vault-result","forge-result");for(let[e,[t,i]]of n.entries()){let s=ne("actions").children[e],r=je.earned.includes(i.link);s.className="charm door",s.innerHTML="<small>"+(t==="twin"?"\u666E\u653B\u5F3A\u5316":"\u95EA\u73B0\u5F3A\u5316")+"</small><b>"+i.name+"</b><span>"+i.effect+"</span><em>"+(r?"\u5171\u9E23\u751F\u6548 \xB7 ":"\u53EF\u5171\u9E23 \xB7 ")+i.bonus+"</em>"}}function j3(n){let e=Ee.actors[0],t=i=>{i&&(je=F0(je,Ee,i)),Mn.close(),f0(0)};Mn.close(),co("\u5BC6\u5BA4\u3000/\u3000\u751F\u547D "+e.hp+" / "+e.maxHp,n.name,"<p>\u4EFB\u9009\u4E00\u79CD\u9988\u8D60\u3002\u79BB\u5F00\u540E\u4ECD\u53EF\u9009\u62E9\u6CC9\u95E8\u6216\u7130\u95E8\u3002</p>",[["\u4F11\u606F",()=>t("rest")],[n.gift,()=>t("gift")],["\u6682\u4E0D\u9886\u53D6",()=>t()]]),Mn.classList.add("run-result","vault-result","secret-panel");for(let[i,s]of["\u989D\u5916\u6062\u590D 30 \u70B9\u751F\u547D\uFF0C\u8FDB\u5165\u4E0B\u5BA4\u65F6\u7ED3\u7B97",n.effect].entries()){let r=ne("actions").children[i];r.className="charm door",r.disabled=i===1&&e.hp<=n.cost;let o=document.createElement("span");o.textContent=r.disabled?"\u751F\u547D\u4E0D\u8DB3 \xB7 "+s:s,r.append(o)}}function f0(n){let e=Ee.actors[0],t=n===0;if(t&&Ut===2&&!je.forged)return J3();let i=t?je.doors[Ut-1]:null,s=i&&O0(je,Ee),r=je.reward?.floor===Ut-1?je.reward:null,o=n===null||!t&&je.revive,a=i?"\u9009\u4E00\u9053\u95E8\uFF0C\u63A5\u7740\u8D70":t?"\u5730\u5BAB\u5DF2\u7834":n===null?"\u5E73\u5C40":o?"\u4F59\u70EC\u672A\u7184":"\u6B62\u6B65\u4E8E\u6B64",l=i?"\u751F\u547D "+e.hp+" / "+e.maxHp+"\u3000\xB7\u3000\u51FB\u7834 "+Ee.vault.kills+" \u53EA\u3000\xB7\u3000"+(r?r.gift?xs[r.gift].gift:"\u4F11\u606F +30":s?"\u5BC6\u5BA4\u5DF2\u5F00\u542F":"\u9009\u62E9\u4E0B\u4E00\u5BA4"):t?"\u56DB\u5BA4\u901A\u5173\u3000\xB7\u3000\u5BC6\u5BA4 "+(je.discoveries??0)+"/3\u3000\xB7\u3000"+Kl()+"\u3000#"+je.seed:n===null?"\u4FDD\u7559\u672C\u5BA4\u8D77\u59CB\u72B6\u6001\uFF0C\u4E0D\u6D88\u8017\u590D\u751F":o?"\u4EC5\u6B64\u4E00\u6B21\uFF0C\u4FDD\u7559\u9057\u7269\u5E76\u6EE1\u8840\u91CD\u8BD5\u672C\u5BA4":"\u91CD\u5F00\u5C06\u751F\u6210\u65B0\u7684\u8DEF\u7EBF\u548C\u9057\u7269",c=i?i.map((h,d)=>[h.hard?"\u7130\u95E8":"\u6CC9\u95E8",()=>{je=W0(je,Ut-1,d,e.hp),Ut++,Si(!1)}]):o?[[n===null?"\u91CD\u8BD5\u672C\u5BA4":"\u6EE1\u8840\u590D\u751F",()=>{n!==null&&(je=q0(je)),Si(!1)}]]:[["\u518D\u63A2\u5730\u5BAB",()=>Si()]];if(co("\u5730\u5BAB\u3000/\u30000"+Ut+"\u3000"+fs().name+"\u3000\xB7\u3000"+In()[1],a,"<p>"+l+"</p>",[...c,...s?[["\u63A2\u8BBF\u5BC6\u5BA4 \xB7 "+s.name,()=>j3(s)]]:[],["\u51B3\u80DC\u6162\u653E",()=>Ma(!0)],["\u56DE\u770B\u672C\u5C40",()=>Ma(!1)],["\u8FD4\u56DE\u9009\u89D2",wa]]),Mn.classList.add("run-result","vault-result"),s&&(ne("actions").children[2].className="secret-entry"),i)for(let[h,d]of i.entries()){let u=ne("actions").children[h];u.className="charm door";let f=ys[d.relic],g=d.boss?d.hard?"\u72C2\u66B4\u9996\u9886":"\u9996\u9886":d.mobs.map(p=>ec[p]).join(" + ")+(d.hard?" \xB7 \u5F39\u5E55":""),x=je.forged&&yo[je.forged].link===d.relic?"<strong>\u5171\u9E23 \xB7 "+yo[je.forged].bonus+"</strong>":"";u.innerHTML="<small>"+(d.hard?"\u7130\u95E8":"\u6CC9\u95E8")+"\u3000\xB7\u3000\u6062\u590D "+d.heal+"</small><b>"+f.name+"</b><span>"+f.effect+"</span>"+x+"<em>"+rn[d.foe].name+"\u3000/\u3000"+g+"\u3000\u2192</em>"}}function Q3(n){let e=n===0,t=je.stages[Ut],i=e&&t,s=i?"\u9009\u4E00\u679A\u7B26\u5370\uFF0C\u5E26\u5165\u4E0B\u5173":e?"\u8BD5\u70BC\u901A\u5173":n===null?"\u5E73\u5C40":"\u60DC\u8D25 \xB7 \u518D\u8BD5\u672C\u5173",r=i?"\u4E0B\u5173\u3000"+_o[t.map]+"\u3000/\u3000"+rn[t.foe].name+" \xB7 Level "+(to.indexOf(c0(Ut+1))+1):e?In()[0]+"\u3000\xB7\u3000"+Kl():"\u6EE1\u8840\u91CD\u8BD5\uFF0C\u4FDD\u7559\u672C\u8F6E\u7B26\u5370",o=i?fs().choices.map(a=>[ys[a].name,()=>{je=V0(je,Ut-1,a),Ut++,Si(!1)}]):[e?["\u518D\u95EF\u4E00\u8F6E",()=>Si()]:["\u91CD\u8BD5\u672C\u5173",()=>Si(!1)]];if(co("\u4E09\u5173\u8BD5\u70BC\u3000/\u3000"+Ut+" \xB7 "+rn[fs().foe].name+"\u3000/\u3000"+(e?"\u80DC":"\u672A\u901A\u8FC7"),s,"<p>"+r+"</p>",[...o,["\u51B3\u80DC\u6162\u653E",()=>Ma(!0)],["\u56DE\u770B\u672C\u5C40",()=>Ma(!1)],["\u8FD4\u56DE\u9009\u89D2",wa]]),Mn.classList.add("run-result"),i)for(let[a,l]of fs().choices.entries()){let c=ne("actions").children[a];c.className="charm";let h=document.createElement("span");h.textContent=ys[l].effect,c.append(h)}}function d0(){ds("score");let n=Ee.result.winner;if(je?.vault)return f0(n);if(je)return Q3(n);let e=Pe==="trial";pa=e?n===1||n===0&&Ut===ql.length:n!==null&&Nu[n]>=Z1;let t=n===null?"\u5E73\u5C40":e?n===1?"\u95EF\u5173\u5931\u8D25":pa?"\u4E09\u5173\u5236\u9738":"\u901A\u8FC7\u7B2C "+Ut+" \u5173":xa(n)+" "+In()[n]+(pa?" \xB7 \u80DC\u51FA":" \xB7 \u62FF\u4E0B\u4E00\u5C40"),i=(s,r)=>'<div class="line"><span>'+r(Ee.actors[0])+"</span><b>"+s+"</b><span>"+r(Ee.actors[1])+"</span></div>";co(In()[0]+"\u3000"+ex()+"\u3000"+In()[1]+"\u3000 /\u3000"+(Ee.result.reason==="ko"?"\u51FB\u5012":"\u65F6\u95F4\u5230"),t,i("\u5269\u4F59\u751F\u547D",s=>s.hp)+i("\u4F24\u5BB3",s=>s.stats.damage)+i(De?"\u53CD\u5236":"\u5F39\u53CD",s=>De?s.stats.counters??0:s.stats.parry)+i(De?"\u91CD\u62DB":"\u5FCD\u672F",s=>s.stats.cast)+(zs?'<p class="lesson-result">\u6700\u540E\u53D7\u51FB \xB7 '+zs.damage+" \u70B9\u3000"+zs.tip+"</p>":"")+(Pe==="watch"?'<p class="seed">\u79CD\u5B50 '+Ee.seed+"\u3000\xB7\u3000"+xa(0)+" \u5BF9 "+xa(1)+(vn.levels?"\u3000"+vn.levels.map(s=>bi[s].name).join(" / "):"")+"</p>":""),[[pa?"\u518D\u6765\u4E00\u573A":e?n===null?"\u91CD\u8BD5\u672C\u5173":"\u8FDB\u5165\u4E0B\u4E00\u5173":"\u4E0B\u4E00\u5C40",()=>{!pa&&(!e||n!==null)&&Ut++,Si(pa)}],...zs?[["\u56DE\u5230\u53D7\u51FB\u524D\u91CD\u7EC3",u0]]:[],["\u51B3\u80DC\u6162\u653E",()=>Ma(!0)],["\u56DE\u770B\u672C\u5C40",()=>Ma(!1)],["\u8FD4\u56DE\u9009\u89D2",wa]])}function Ma(n){ne("trainingBar").hidden=!0,Mn.close(),ds("replay"),bn=!0,ne("aimMode").hidden=!0,si=!1,vr=1,ne("commands").hidden=!0,ne("stick").hidden=!0,ne("replayBar").hidden=!1;for(let e of["frameBack","frameNext","frameTime"])ne(e).hidden=!De;ne("seek").max=Di.length,n&&(vr=.5),ne("rate").textContent=vr+"\xD7",ne("play").textContent="\u6682\u505C",Aa(n?Math.max(0,Di.length-180):0)}function Aa(n){Ee=structuredClone(ku);for(let e=0;e<n;e++)Dr(Ee,Di[e]);ne("callout").textContent="",Yl=0,De&&ax(Ee.events),ni.resetEffects(),ni.draw(Ee,0,null),Jl(),ma=0,ne("seek").value=n}function p0(n){si=!0,ne("play").textContent="\u7EE7\u7EED",Aa(Math.max(0,Math.min(Ee.tick+n,Di.length)))}function ox(){Bs=!Bs,ne("dummy").ariaPressed=String(Bs),jt(Bs?De?"\u6728\u6869 \xB7 "+ke(Ee.actors[1],Du()).name:"\u6728\u6869\u5F00\u59CB\u6295\u63B7":"\u6728\u6869\u505C\u6B62\u653B\u51FB")}function ax(n){let e=n.find(s=>["parry","vault","block","evade","drop","interrupt","backstab","slam","pierce","through","feint"].includes(s.type));if(e){let s={parry:"\u67B6\u53CD\u6210\u529F",vault:"\u817E\u7A7A\u907F\u5F00",block:"\u6B63\u9762\u683C\u6321",evade:"\u95EA\u73B0\u907F\u5F00",drop:"\u51FB\u843D",interrupt:"\u84C4\u529B\u88AB\u6253\u65AD",backstab:"\u80CC\u523A\u547D\u4E2D",slam:"\u649E\u5899",pierce:"\u7A7F\u8FC7\u63A9\u4F53",through:"\u7A7F\u900F\u547D\u4E2D",feint:"\u64A4\u62DB\u8DC3\u5C04"}[e.type];jt(In()[e.seat]+"\u3000"+s);return}let t=n.find(s=>s.type==="miss"),i=n.find(s=>s.type==="hit"&&s.amount);i?jt(In()[i.seat]+"\u3000\u547D\u4E2D "+i.amount):t&&t.key==="slash"&&t.kind==="breaker"?jt("\u8DF3\u5288 \xB7 \u843D\u5728\u7A7A\u5730"):t&&jt(In()[t.seat]+"\u3000"+{cover:"\u63A9\u4F53\u963B\u6321",range:"\u76EE\u6807\u5728\u8303\u56F4\u5916",angle:"\u65B9\u5411\u504F\u79BB",flight:"\u98DE\u5F39\u843D\u7A7A"}[t.reason])}function ew(){if(bn&&Ee.result){si=!0,ne("play").textContent="\u91CD\u64AD";return}let n=bn?Di[Ee.tick]:vn.controllers.map((i,s)=>{if(i==="human")return Lt.read(Ee,s);if(Pe==="training")return{angle:Math.atan2(Ee.actors[0].x-Ee.actors[1].x,Ee.actors[0].z-Ee.actors[1].z),fire:!De&&Bs&&Ee.tick%55===0,[Du()]:De&&Bs&&!Ee.actors[1].cd[Du()]};if(vn.levels)return ao[s]=kg(Ee,s,vn.levels[s],vn.styles[s],ao[s]);let r=Qd(vn.level);return Ee.tick%r===0&&(ao[s]=B1(Ee,s,vn.level,vn.styles[s])),ao[s]});!bn&&!pn&&Pe!=="training"&&Di.push(n),Dr(Ee,n),Lt.end(Ee),!bn&&!pn&&De&&Pe==="solo"&&(zs=Rg(Ee)??zs);let e=Ee.events,t=Pe==="training"&&De?Bg(Ee,e,Zt.value):"";if(Pe==="training"){if(De&&Ee.result)Ee=structuredClone(ku),ni.resetEffects();else if(Ee.result){for(let i of Ee.actors)i.hp=i.maxHp,delete i.comboUntil,delete i.heat,delete i.featherUntil;Ee.result=null,Ee.tick=0}Ee.actors[0].energy=100}De&&(Pe==="training"||bn)&&ax(e);for(let i of e){ni.burst(i,!Zl);let s=rn[i.kind]?.weapon;De?gc(i):Ni(i.type==="swing"?i.kind==="breaker"?"hammer":i.kind==="arcanist"?"lens":"cut":i.source==="blade"?"cut":i.type==="throw"&&s?s.shot:i.type),De&&i.type==="miss"&&!(i.key==="slash"&&i.kind==="breaker")&&i.seat===0&&["solo","trial"].includes(Pe)&&(i.key==="spell"||i.key==="slash"||i.reason==="cover")&&!e.some(r=>r.type==="evade")&&jt({cover:"\u88AB\u63A9\u4F53\u6321\u4F4F",range:"\u8DDD\u79BB\u4E0D\u591F",angle:"\u65B9\u5411\u504F\u4E86"}[i.reason]??"\u843D\u7A7A"),i.type==="key"&&jt("\u5BC6\u94A5\u5165\u624B \xB7 \u80DC\u540E\u53EF\u8FDB\u5BC6\u5BA4"),i.type==="unlock"&&jt("\u91D1\u7EB9\u67F1\u5DF2\u788E \xB7 \u9760\u8FD1\u62FE\u53D6\u5BC6\u94A5"),i.type==="shatter"&&jt("\u51FB\u7834 \xB7 \u56DE\u8840\u5E76\u5F15\u7206"),i.type==="fuse"&&jt("\u7206\u8424\u5F15\u7206"),i.type==="moon"&&jt("\u6708\u843D \xB7 \u95EA\u73B0\u9707\u51FB"),i.type==="purify"&&jt("\u6E05\u6CC9 \xB7 \u6E05\u9664\u98DE\u5F39\uFF0C\u6062\u590D\u751F\u547D"),i.type==="awaken"&&jt("\u5B88\u5173\u8005\u89C9\u9192 \xB7 \u5F39\u5E55\u52A0\u901F"),i.type==="echo"&&jt(In()[i.seat]+"\u3000\u8FFD\u51FB \xB7 \u9707\u94F8"),i.type==="break"&&i.source==="nest"&&jt(In()[i.seat]+"\u3000\u62C6\u9664\u7EB8\u5DE2"),i.type==="plume"&&jt("\u7EB8\u9E64\u7834\u5370 \xB7 \u8FFD\u52A0\u4F24\u5BB3"),i.type==="recall"&&jt(In()[i.seat]+"\u3000"+(rn[i.kind].weapon?.recall??"\u56DE\u5203")),Pe==="training"&&i.seat===0&&i.type===G3[Zt.value]&&o0++,De&&["block","slam","backstab","pierce","feint","interrupt"].includes(i.type)&&jt(In()[i.seat]+"\u3000"+{interrupt:"\u6253\u65AD \xB7 \u5730\u9762\u84C4\u529B",block:ai(Ee.actors[i.seat])?"\u683C\u6321\u6210\u529F \xB7 \u53EF\u76FE\u51B2":"\u683C\u6321\u6210\u529F",slam:"\u649E\u5899 \xB7 \u8FFD\u52A0 12",backstab:"\u80CC\u523A \xB7 \u8FFD\u52A0 21",pierce:"\u7A7F\u900F\u63A9\u4F53 \xB7 \u4F24\u5BB3\u8870\u51CF",feint:"\u64A4\u62DB \xB7 \u8DC3\u5C04"}[i.type]),De&&["drop","evade","vault","parry"].includes(i.type)&&jt(In()[i.seat]+"\u3000"+{drop:"\u51FB\u843D \xB7 \u7A7A\u4E2D\u62DB\u5F0F\u4E2D\u65AD",evade:"\u95EA\u907F",vault:"\u817E\u7A7A\u907F\u5F00",parry:"\u67B6\u53CD\u6210\u529F"}[i.type]),!De&&i.type==="parry"&&jt(In()[i.seat]+"\u3000\u5F39\u53CD \xB7 \u95EA\u6B65\u91CD\u7F6E"),!Gs&&i.type==="ultimate"&&W3(i),i.type==="ultimate"&&jt(In()[i.seat]+"\u3000\u5965\u4E49 \xB7 "+rn[i.kind].ult),i.type==="heal"&&i.amount&&jt(In()[i.seat]+"\u3000\u6062\u590D "+i.amount),Zl||(i.type==="parry"&&(Os=Math.max(Os,.044)),i.type==="hit"&&i.amount&&(Os=Math.max(Os,i.source==="blade"?.036:i.amount>=18?.042:0)))}if(t&&(jt(t),ya=1.3),bn)ne("seek").value=Ee.tick,Ee.result&&(si=!0,ne("play").textContent="\u91CD\u64AD");else if(pn&&(Ee.result||Ee.tick>=pn.until))K3();else if(Ee.result){let i=Ee.result.winner;i!==null&&Nu[i]++,ds("outro"),_r=1.1,ba(Ee.result.reason==="ko"?"\u51B3\u3000\u80DC":"\u65F6\u3000\u5C3D")}}function W1(){return bn?vr:pn||Vs?br:Pe==="training"?ga:1}function lx(n){let e=Math.max(0,Math.min(.18,(n-n0)/1e3));if(n0=n,Dt==="ready")_r-=e,_r<=0?(Dt="fight",ma=0,ba(""),Ni("start"),jt(Pe==="training"?De?K1(Sa[Zt.value]?.[3]??"T \u5207\u6362\u6728\u6869\u91CD\u62DB \xB7 R \u91CD\u5F00"):"T \u952E\u5207\u6362\u6728\u6869\u6295\u63B7 \xB7 \u5965\u4E49\u65E0\u9650":["solo","trial"].includes(Pe)?De?Li?"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u70B9\u6309\u51FA\u62DB":J1():"\u5DE6\u952E\u8FDC\u653B \xB7 \u53F3\u952E\u8FD1\u6218 \xB7 Shift \u5F39\u53CD \xB7 \u7A7A\u683C\u95EA\u6B65":"")):_r<.55&&ba("\u5F00\u3000\u6218");else if(Dt==="fight"||Dt==="replay"&&!si){let t=Math.max(0,e-Os);if(Os=Math.max(0,Os-e),t>0)for(ma+=t*W1();ma>=en&&(Dt==="fight"||Dt==="replay"&&!si)&&Os<=0;)ma-=en,ew();Jl()}else Dt==="outro"&&(_r-=e,Jl(),_r<=0&&d0());if(["fight","outro","ready","replay"].includes(Dt)){ya=Math.max(0,ya-e),Yl>0&&(!bn||!si)&&(Yl-=e)<=0&&(ne("callout").textContent="");let t=!Zl&&(bn||Pe==="watch"||Dt==="outro");ni.draw(Ee,Dt==="replay"&&si?0:e*W1(),Lt.target(),t,Z3(),Lt.route(),Lt.keyboard()&&!bn&&Dt==="fight"?Lt.aim(Ee,0):null,h0())}requestAnimationFrame(lx)}var ne,lo,Wn,Mr,wi,De,Lu,s0,Gs,Sr,z3,ql,sn,V3,Sa,G3,o0,H3,Zt,t0,X1,Du,q1,Pe,Tn,Ee,Dt,ni,vn,Y1,Ut,Nu,Z1,Di,ku,n0,ma,Os,_r,Yl,$1,ga,Bs,vr,bn,si,pa,Li,Zl,jt,Lt,j1,In,X3,Vs,pn,zs,br,Zi,Iu,ya,q3,$l,e0,V1,yr,ro,c0,je,fs,G1,Kl,Uu,oo,_a,jn,Q1,va,xa,ex,tx,i0,Mn,nx,sx,H1,ao,cx=ct(()=>{Yu();Ra();sc();$u();Ig();Dg();Fg();zg();Xg();Hd();Jg();qn();Ku();O1();Ur();z1();sf();rf();ne=n=>document.getElementById(n),lo=n=>[...document.querySelectorAll(n)],Wn=new URLSearchParams(location.search),Mr=Wn.get("spar"),wi=K0(Wn.get("pack"),Mr),De=wi===_s.guild,Lu=De?ri.map(n=>Lr.find(([e])=>n===e)):Lr,s0=n=>Lu.map(e=>n[Lr.indexOf(e)]),Gs=wi===_s.classic,{ids:Sr,colors:z3,route:ql}=wi,sn=Sr.slice(0,2);De&&!Mr&&Sr.includes(Wn.get("hero"))&&(sn[0]=Wn.get("hero"));V3=De&&!Mr&&Wn.get("lesson")==="breaker";V3&&sn.splice(0,2,"breaker","duelist");document.body.dataset.pack=De?"guild":Gs?"classic":"echo";document.body.style.setProperty("--atlas",'url("./'+wi.atlas+'")');document.title=De?"\u8FC7\u4E24\u62DB Wanna Duel?":wi.title+" \xB7 Arena";ne("storyEntry").hidden=!De;ne("storyEntry").href=location.pathname+"?story=snow";ne("siteHome").hidden=location.protocol==="file:";ne("title").textContent=ne("edition").textContent=wi.title;ne("badge").textContent=wi.badge;ne("subtitle").textContent=wi.subtitle;ne("brand").textContent=De?"\u804C\u4E1A\u5BF9\u51B3":Gs?"\u5FCD\u8005\u5BF9\u51B3":"\u672F\u5F0F\u5BF9\u51B3";ne("seal").textContent=De?"\u62DB":wi.title[1];ne("previous").textContent=wi===_s.echo?"\u8FC7\u4E24\u62DB":"\u8680\u754C";ne("previous").href=wi===_s.echo?location.pathname+"?pack=guild":location.pathname+"?pack=echo";ne("switch").href=Gs?location.pathname+"?pack=guild":location.pathname+"?pack=classic";ne("switch").textContent=Gs?"\u8FC7\u4E24\u62DB \u2197":"\u98CE\u5207";ne("artsGuide").hidden=Gs||De;ne("guildGuide").hidden=!De;ne("oldGuide").hidden=De;ne("legacyAim").hidden=De;De||(ne("aimHelp").textContent="\u540C\u5C4F\u53CC\u4EBA\u548C\u89E6\u63A7\u81EA\u52A8\u671D\u5411\u5BF9\u624B\u3002");De&&(ne("supply").textContent="\u6062\u590D 10 \u70B9\u751F\u547D\u3002",ne("dummy").textContent="\u6728\u6869\u91CD\u62DB");ne("classicGuide").hidden=!Gs;Gs?ne("map").options[3].remove():ne("map").selectedIndex=3;Sa={jump:["breaker","arcanist","\u8DF3\u5288\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F \xB7 \u6307\u5411\u4FA7\u9762\uFF0C\u91D1\u5708\u8FC7\u534A\u6309 K"],flash:["duelist","arcanist","\u95EA\u73B0\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F\uFF0C\u91D1\u5708\u5408\u62E2\u524D\u6309\u7A7A\u683C"],parry:["duelist","duelist","\u67B6\u53CD\u63A5\u7A81\u523A","T \u5F00\u542F\u7A81\u523A\uFF0C\u770B\u89C1\u76F4\u7EBF\u6309 K"],pierce:["ranger","duelist","\u7A7F\u6797\u7BAD\u7834\u63A9\u4F53","\u7784\u51C6\u6728\u6869\u6309 Q \u7A7F\u900F\u63A9\u4F53\uFF0C\u518D\u7528 J \u5BF9\u6BD4"],flank:["shade","warden","\u7A7F\u5F71\u7834\u76FE","T \u4E3E\u76FE \xB7 \u6307\u5411\u76FE\u540E\u6309 K \xB7 \u56DE\u8EAB\u7784\u51C6\u6309 Q"],block:["warden","ranger","\u683C\u6321\u53CD\u51B2","T \u653E\u7BAD \xB7 \u9762\u5411\u5C04\u624B\u6309 K \xB7 \u6321\u4F4F\u63A5 Q"],wall:["warden","shade","\u649E\u5899\u8FFD\u51FB","\u7784\u51C6\u6728\u6869\u6309 Q \u649E\u5899\uFF0C\u89C2\u5BDF\u8FFD\u52A0\u4F24\u5BB3"]},G3={jump:"vault",flash:"evade",parry:"parry",pierce:"through",flank:"backstab",block:"reprisal",wall:"slam"},o0=0,H3={duelist:"\u5148\u9A97\u51FA\u67B6\u53CD\uFF0C\u518D\u8FDB\u653B\u3002\u5730\u9762\u6280\u548C\u65A5\u73AF\u53EF\u4EE5\u76F4\u63A5\u7834\u62DB\u3002",breaker:"\u88C2\u5730\u9501\u4F4F\u671D\u5411\u3002\u7ED5\u5230\u8EAB\u540E\uFF0C\u7559\u610F\u8DF3\u5288\u843D\u70B9\u3002",arcanist:"\u8D70\u51FA\u843D\u661F\u5708\uFF0C\u7B49\u65A5\u73AF\u4EA4\u6389\u518D\u8FD1\u8EAB\u3002",ranger:"\u7EFF\u7EBF\u4EAE\u8D77\u5C31\u6A2A\u79FB\u3002\u4E00\u5C42\u63A9\u4F53\u6321\u4E0D\u4F4F\u7A7F\u6797\u7BAD\u3002",shade:"\u7EA2\u5708\u662F\u7A7F\u5F71\u843D\u70B9\u3002\u8F6C\u8EAB\u76EF\u4F4F\u523A\u5BA2\uFF0C\u522B\u5BF9\u7740\u539F\u5730\u6325\u7A7A\u3002",warden:"\u84DD\u6247\u9762\u53EA\u80FD\u62A4\u6B63\u9762\u3002\u7ED5\u5230\u76FE\u540E\u6216\u7528\u5730\u9762\u6280\u3002"},Zt=ne("lesson");if(De)for(let[n,e]of Object.entries(Sa))Zt.add(new Option(e[2],n));t0=Wn.get("drill"),X1=De&&!Mr&&Object.hasOwn(Sa,t0);X1&&(Zt.value=t0,sn.splice(0,2,...Sa[t0].slice(0,2)));Zt.onchange=()=>{Zt.value&&(sn.splice(0,2,...Sa[Zt.value].slice(0,2)),ne("map").selectedIndex=3,Tn=0),ps()};Du=()=>Zt.value==="flank"?"slash":"spell",q1=De&&!Mr&&["short","classic","rogue"].includes(Wn.get("run")),Pe=X1?"training":q1?"trial":"solo",Tn=0,Dt="home",Y1=lo("[data-mode]"),Ut=1,Nu=[0,0],Z1=2,Di=[],n0=0,ma=0,Os=0,_r=0,Yl=0,ga=1,Bs=!1,vr=1,bn=!1,si=!1,pa=!1,Li=matchMedia("(pointer:coarse)").matches,Zl=matchMedia("(prefers-reduced-motion: reduce)").matches,jt=n=>{ne("callout").textContent=n,Yl=1.3},Lt=pc(()=>Dt==="fight"||Dt==="ready",()=>Pe,{target:(...n)=>ni.target(...n)},jt,De,()=>Dt==="home",Li);for(let n of ne("inputMode").querySelectorAll("button"))n.onclick=()=>{if(Dt==="home"){if(Lt.changeMovement(n.dataset.control),Wn.has("control")){Wn.delete("control");let e=new URL(location.href);e.searchParams.delete("control"),history.replaceState(history.state,"",e)}ps()}};j1=lo(".cutin");In=()=>sn.map(n=>rn[n].name),X3=De?Wg():null,Vs=!1,pn=null,zs=null,br=.5,Zi=ne("preview"),Iu=null,ya=0;ne("skillBook").hidden=!De;ne("skillBook").onclick=()=>l0();ne("description").onclick=n=>{let e=n.target.closest("[data-skill]");e&&l0(e.dataset.skill)};q3=["rush","kite","counter"];ne("rogueMode").hidden=!De;$l=q1&&Wn.get("run")==="rogue",e0=Wn.get("seed"),V1=$l&&/^\d{1,10}$/.test(e0)&&Number(e0)<=4294967295?Number(e0):null,yr=()=>De&&Pe==="trial",ro=()=>yr()&&$l,c0=n=>to[Math.min(to.length-1,jn.selectedIndex+(ro()?0:n-1))],fs=()=>je?.stages[Ut-1],G1=()=>fs()?.map??Ut-1,Kl=()=>rc(je).map(n=>ys[n].name).join(" \xB7 "),Uu=[ne("blueBot"),ne("redBot")];for(let[n,e]of Uu.entries()){e.add(new Option((n?"\u8D64 \xB7 ":"\u9752 \xB7 ")+"\u81EA\u52A8","auto"));for(let[t,i]of Object.entries(Pu))e.add(new Option((n?"\u8D64 \xB7 ":"\u9752 \xB7 ")+i.name,t));e.onchange=ps}_a=ne("blueLevel"),jn=ne("level");if(De){jn.replaceChildren();for(let t of to)_a.add(new Option("\u9752 \xB7 "+bi[t].name,t)),jn.add(new Option(bi[t].name,t));_a.value="1";let n=Wn.get("level"),e=Wn.get("tier");Mr?jn.value="1":(jn.value=kl,/^[1-6]$/.test(n)?jn.value=to[Number(n)-1]:/^[012]$/.test(e)&&(jn.value=e))}Q1=()=>[Number(_a.value),Number(jn.value)],va=!1;for(let n of[_a,jn])n.onchange=()=>{va=!1,ps()};if(Mr){let[n,e,t,i,s,r]=Mr.split(",");if(Object.hasOwn(Pu,n)&&Object.hasOwn(Pu,e)&&Sr.includes(t)&&Sr.includes(i)&&/^[0-3]$/.test(s)&&Number(s)<ne("map").options.length&&/^\d{1,10}$/.test(r)&&Number(r)<=4294967295){Pe="watch",sn[0]=t,sn[1]=i,Uu[0].value=n,Uu[1].value=e,ne("map").selectedIndex=Number(s),ne("format").selectedIndex=0,oo=Number(r);let o=Wn.get("tiers");De&&/^[0-5],[0-5]$/.test(o)?[_a.value,jn.value]=o.split(","):De&&(va=!0)}}xa=n=>Pe==="watch"?n?"\u8D64\u5E2D":"\u9752\u5E2D":n?Pe==="training"?"\u6728\u6869":Pe==="local"?"P2":fs()?.boss?"\u9996\u9886":"\u7535\u8111":"P1",ex=()=>Nu.join(" \u2236 "),tx=lo(".keys"),i0=lo(".fighter"),Mn=ne("panel"),nx=[["\u5355\u4EBA","WASD"],["\u53CC\u4EBA \xB7 \u9752","WASD"],["\u53CC\u4EBA \xB7 \u8D64","\u65B9\u5411\u952E"]];ne("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u8FDC / \u8FD1 / \u53CD</b><b>\u95EA\u6B65</b><b>\u672F / \u5965\u4E49 / \u7279\u6280</b></div>'+nx.map(([n,e],t)=>'<div class="line"><small>'+n+" "+e+"</small><b>"+Ei[t].slice(0,3).join(" ")+"</b><b>"+Mo(Ei[t][3])+"</b><b>"+Ei[t].slice(4).join(" ")+"</b></div>").join("")+"<p>\u5355\u4EBA\u8FD8\u53EF\u7528\u5DE6\u952E\u8FDC\u653B\u3001\u53F3\u952E\u8FD1\u6218\u3001\u5DE6 Shift \u5F39\u53CD\u3002</p>";De&&(ne("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u666E\u653B / \u804C\u4E1A\u6280</b><b>\u91CD\u62DB</b><b>\u95EA\u73B0</b></div>'+nx.map(([n,e],t)=>{let[i,s,r,o]=t===0?dc.wasd:s0(Ei[t]).map(Mo);return'<div class="line"><small>'+n+" "+e+"</small><b>"+i+" / "+s+"</b><b>"+r+"</b><b>"+o+"</b></div>"}).join("")+'<div class="line"><small>\u5355\u4EBA \u53F3\u952E\u79FB\u52A8</small><b>\u5DE6\u952E / Q</b><b>E</b><b>\u7A7A\u683C</b></div><p>WASD \u7EAF\u952E\u76D8\u6A21\u5F0F\u4E0B\uFF0C\u4E24\u952E\u7EC4\u5408\u8D70\u659C\u7EBF\u3002\u505C\u6B65\u4FDD\u7559\u671D\u5411\uFF0C\u6309\u4F4F J \u8FDE\u7EED\u666E\u653B\u3002\u8DF3\u5288\u3001\u7A7F\u5F71\u3001\u843D\u661F\u6309\u4F4F\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002\u53F3\u952E\u70B9\u5730\u6A21\u5F0F\u7528\u9F20\u6807\u7784\u51C6\uFF0C\u53F3\u952E\u6539\u8DEF\uFF0CS \u505C\u6B65\uFF0C\u6309\u4F4F\u5DE6\u952E\u8FDE\u7EED\u666E\u653B\u3002</p>');for(let n of Sr){let e=document.createElement("button");e.className="card",e.style=r0(n),e.innerHTML="<em></em><strong>"+rn[n].name+"</strong><small>"+rn[n].title+"</small>",e.onclick=()=>{Zt.value="",sn[Tn]=n,ps(),Ni("tap")},ne("cards").append(e)}Y1.forEach(n=>n.onclick=()=>{$l=n.id==="rogueMode",Pe=n.dataset.mode,Ut=1,ps(),Ni("tap")});ne("mentor").onclick=()=>{sn.splice(0,2,"breaker","duelist"),Tn=0,ps(),Vs=!0,br=.5,Nr($s),Si()};ne("assistPace").onclick=()=>{br=br===1?.5:1,ne("assistPace").textContent=br+"\xD7"};ne("exitRetry").onclick=()=>rx();ne("start").onclick=()=>{Vs=!1,br=1,Nr($s),Si()};ne("guide").onclick=()=>ne("book").showModal();lo(".close,.closeBook").forEach(n=>n.onclick=()=>ne("book").close());sx=Kg(n=>{$1=n,ni?.setQuality(n)});ne("dev").onclick=()=>sx.open();ne("sound").onclick=()=>{Nr(!$s),ne("sound").textContent=$s?"\u97F3\u6548 \u5F00":"\u97F3\u6548 \u5173",Ni("tap")};ne("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ne("hint").textContent="\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"}};ne("pause").onclick=Ta;Mn.addEventListener("keydown",n=>{if(!Mn.classList.contains("vault-result")||!["ArrowLeft","ArrowRight"].includes(n.key))return;let e=Mn.querySelectorAll(".door");e.length===2&&(n.preventDefault(),e[n.key==="ArrowRight"?1:0].focus())});Mn.oncancel=n=>{n.preventDefault(),Dt==="pause"&&Ta()};ne("frameBack").onclick=()=>p0(-1);ne("frameNext").onclick=()=>p0(1);ne("seek").oninput=n=>{si=!0,ne("play").textContent="\u7EE7\u7EED",Aa(+n.target.value)};ne("leave").onclick=()=>{bn=!1,Aa(Di.length),d0()};ne("play").onclick=()=>{Ee.result&&(Aa(0),si=!0),si=!si,ne("play").textContent=si?"\u7EE7\u7EED":"\u6682\u505C"};ne("rate").onclick=()=>{vr=vr===2?.5:vr*2,ne("rate").textContent=vr+"\xD7"};window.addEventListener("keydown",n=>{if(Dt==="home"&&Lt.keyboard()&&!n.repeat&&!n.metaKey&&!n.altKey&&!n.ctrlKey&&!document.querySelector("dialog[open]")&&n.target?.tagName!=="SELECT"){let e=Number(n.code.match(/^Digit([1-6])$/)?.[1]);if(e){lo(".card")[e-1].click(),ne("start").focus();return}if(n.code==="Enter"&&n.target===document.body){n.preventDefault(),ne("start").click();return}}if(!(n.repeat||ne("book").open||n.target===Zi&&n.code!=="Escape")){if(De&&Dt==="replay"&&["ArrowRight","ArrowLeft"].includes(n.code)){n.preventDefault(),p0(n.code==="ArrowRight"?1:-1);return}n.code==="Escape"&&["ready","fight"].includes(Dt)&&(n.preventDefault(),Ta()),n.code==="KeyR"&&Pe==="training"&&Dt==="fight"&&Si(),n.code==="KeyT"&&Dt==="fight"&&Pe==="training"&&ox()}});addEventListener("blur",()=>{Lt.clear(),Dt==="fight"&&Pe!=="watch"&&Ta()});document.addEventListener("visibilitychange",()=>{document.hidden&&Ta()});ne("dummy").onclick=ox;ne("pace").onclick=()=>{ga=ga===1?.5:ga===.5?.25:1,ne("pace").textContent=ga+"\xD7"};ne("reset").onclick=()=>Si();Zi.onchange=()=>Zi.blur();ao=[{},{}];De&&Wn.has("control")&&Lt.changeMovement(Wn.get("control"),!1);ps();requestAnimationFrame(lx)});var m0=new URLSearchParams(location.search).get("story");m0==="snow"||m0==="ink"?Promise.resolve().then(()=>(Eg(),Ag)).then(({run:n})=>n(m0)):Promise.resolve().then(()=>(cx(),tw));
