var Qe=[12.9,7.2],Ue=.02,yn=5,_n=.42,ri=.86,ce=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),ye=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),di=(i,t,e)=>({x:i.x+Math.sin(t)*e,z:i.z+Math.cos(t)*e});function Nn(i,t){i.x=Math.min(Qe[0]-t,Math.max(t-Qe[0],i.x)),i.z=Math.min(Qe[1]-t,Math.max(t-Qe[1],i.z))}function Qf(i,t,e=0){let n=Math.sin(t),s=Math.cos(t),r=Math.abs(n)<1e-9?1/0:((n>0?1:-1)*(Qe[0]-e)-i.x)/n,o=Math.abs(s)<1e-9?1/0:((s>0?1:-1)*(Qe[1]-e)-i.z)/s;return Math.max(0,Math.min(r,o))}function Ih(i,t,e,n){let s=e.x-i.x,r=e.z-i.z,o=Math.sin(t),a=Math.cos(t),l=s*o+r*a,c=s*a-r*o,h=n*n-c*c;if(h<=0)return 1/0;let d=Math.sqrt(h);return l+d<=1e-8?1/0:Math.max(0,l-d)}function el(i,t,e,n,s=0,r){let o=Math.min(n,Qf(t,e,s));for(let a of i.obstacles)a.hp&&a!==r&&(o=Math.min(o,Ih(t,e,a,a.r+s)));return o}function En(i,t,e,n){return di(t,e,el(i,t,e,n,.48))}function oi(i,t,e){let n=ce(t,e);return el(i,t,ye(t,e),n,0,e)<n-1e-7}function Ar(i,t,e,n,s,r){let o={key:n,angle:s,wind:e.wind,recovery:e.recovery,age:0};if(e.retreat)o.from={x:t.x,z:t.z},o.landing=En(i,t,s+Math.PI,e.retreat);else if(e.shape==="cross")o.landing=En(i,t,s,Math.min(e.reach,Math.max(0,r)+e.beyond));else if(e.range){if(o.target=di(t,s,Math.min(e.range,Math.max(0,r))),Nn(o.target,.48),e.shape==="jump"){for(let a of i.obstacles)if(a.hp&&ce(o.target,a)<a.r+.48){let l=ce(o.target,a)<1e-7?ye(a,t):ye(a,o.target),c=di(a,l,a.r+.48);ce(t,c)>e.range&&(c=di(a,ye(a,t),a.r+.48)),o.target=c,Nn(c,.48)}}o.from={x:t.x,z:t.z}}return o}var Ph=i=>i.pierce?.38:.29;function qs(i,t,e,n,s,r,o=-1,a=null){let l=Qf(t,e),c=Math.min(n,l),h=[];for(let[u,m]of i.obstacles.entries()){if(!m.hp||u===o)continue;let x=Ih(t,e,m,m.r+s);x<=c&&h.push({t:x,cover:u})}if(a){let u=Ih(t,e,a,ri);u<=c&&h.push({t:u,actor:a.seat})}h.sort((u,m)=>u.t-m.t);let d=r&&h[0]?.cover!=null?h.shift():null,f=h[0];return{penetrated:d,end:f,length:f?.t??c,edge:l<=n}}function Ro(i,t,e,n,s){let r=di(t,e,_n),o=qs(i,r,e,n.reach-_n,Ph(n),n.pierce,-1,s),a=o.length+_n;return{...o,length:a,steps:Math.max(0,Math.ceil(o.length/((n.speed??15)*Ue))-1)}}var rn=(i,t,e,n,s,r,o,a={})=>({name:i,shape:t,wind:e,recovery:n,cooldown:s,damage:r,reach:o,...a}),Er=rn("\u95EA\u73B0","flash",0,8,230,0,4.4),Se={duelist:{name:"\u5251\u58EB",title:"\u8FC5\u65A9 \xB7 \u89C1\u62DB\u62C6\u62DB",hp:173,speed:6.25,hint:"\u67B6\u53CD\u80FD\u63A5\u4F4F\u5200\u5251\u3001\u53CD\u5C04\u98DE\u5F39\u3002\u770B\u89C1\u5730\u9762\u91D1\u7EB9\u5C31\u6362\u4F4D\uFF0C\u522B\u786C\u63A5\u3002\u7A81\u523A\u80FD\u6253\u5230\u7A7A\u4E2D\u3002",skills:{fire:rn("\u5FEB\u65A9","arc",7,11,23,12,2.95,{arc:1.14}),slash:rn("\u67B6\u53CD","guard",20,10,122,14,3.8),spell:rn("\u7A81\u523A","line",20,12,139,20,6.4,{width:1.02,travel:4.15,air:!0}),dash:Er}},breaker:{name:"\u5927\u5251\u58EB",title:"\u8DF3\u5288 \xB7 \u88C2\u5730\u538B\u5236",hp:214,speed:4.95,hint:"\u8DF3\u5288\u817E\u7A7A\u65F6\u80FD\u8D8A\u8FC7\u88C2\u5730\u548C\u843D\u661F\u3002\u88C2\u5730\u65E0\u6CD5\u67B6\u53CD\uFF0C\u843D\u70B9\u9501\u5B9A\u540E\u5C0F\u5FC3\u5BF9\u624B\u7ED5\u80CC\u3002",skills:{fire:rn("\u6A2A\u626B","arc",16,16,39,22,3.7,{arc:1.55}),slash:rn("\u8DF3\u5288","jump",27,18,190,24,2.7,{range:6.6,ground:!0}),spell:rn("\u88C2\u5730","arc",32,23,200,33,5.45,{arc:1.09,ground:!0}),dash:Er}},arcanist:{name:"\u6CD5\u5E08",title:"\u843D\u661F \xB7 \u5C01\u9501\u843D\u70B9",hp:148,speed:5.15,hint:"\u843D\u661F\u903C\u5BF9\u65B9\u4EA4\u95EA\u3002\u7B49\u5927\u5251\u58EB\u8D77\u8DF3\u65F6\u7528\u65A5\u73AF\u51FB\u843D\uFF0C\u5F39\u9053\u88AB\u67B6\u53CD\u540E\u8BB0\u5F97\u6A2A\u79FB\u3002",skills:{fire:rn("\u661F\u5F39","bolt",10,12,34,13,17.5,{air:!0}),slash:rn("\u65A5\u73AF","circle",7,12,175,13,4.35,{air:!0}),spell:rn("\u843D\u661F","target",37,8,210,29,3.35,{range:12,ground:!0}),dash:Er}},ranger:{name:"\u5F13\u7BAD\u624B",title:"\u8DC3\u5C04 \xB7 \u62C9\u5F00\u5C04\u7A0B",hp:162,speed:5.65,hint:"\u8DC3\u5C04\u5411\u540E\u817E\u7A7A\u3002\u7A7F\u6797\u7BAD\u80FD\u7A7F\u4E00\u5C42\u63A9\u4F53\uFF0C\u8D77\u624B\u524D\u534A\u6BB5\u53EF\u7528\u8DC3\u5C04\u64A4\u62DB\uFF0C\u4ECD\u6D88\u8017\u51B7\u5374\u3002",skills:{fire:rn("\u8F7B\u7BAD","bolt",8,11,29,12,18,{air:!0,speed:19}),slash:rn("\u8DC3\u5C04","bolt",20,10,161,12,15,{air:!0,speed:18,retreat:3.8}),spell:rn("\u7A7F\u6797\u7BAD","bolt",30,16,172,29,24,{air:!0,speed:24,pierce:!0}),dash:Er}},shade:{name:"\u523A\u5BA2",title:"\u7A7F\u5F71 \xB7 \u60E9\u7F5A\u80CC\u8EAB",hp:174,speed:6.55,hint:"\u7A7F\u5F71\u8D8A\u8FC7\u5BF9\u624B\u540E\u81EA\u52A8\u56DE\u8EAB\u3002\u8D81\u5BF9\u65B9\u51FA\u62DB\u9501\u5411\u65F6\u80CC\u523A\uFF0C\u6B63\u9762\u4F24\u5BB3\u8F83\u4F4E\u3002\u7A7F\u5F71\u4E0D\u514D\u4F24\u3002",skills:{fire:rn("\u5203\u821E","arc",6,9,19,12,2.9,{arc:1.23}),slash:rn("\u7A7F\u5F71","cross",15,2,110,0,6.5,{beyond:1.55}),spell:rn("\u80CC\u523A","arc",14,10,102,17,3.1,{arc:.95,back:21}),dash:Er}},warden:{name:"\u76FE\u536B",title:"\u4E3E\u76FE \xB7 \u903C\u5899\u731B\u51FB",hp:217,speed:5.15,hint:"\u4E3E\u76FE\u9501\u5B9A\u6B63\u9762\uFF0C\u6321\u4F4F\u53EF\u63A5\u76FE\u51B2\u3002\u649E\u5899\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u8FD8\u80FD\u6253\u65AD\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u3002",skills:{fire:rn("\u9524\u51FB","arc",12,14,31,18,3.25,{arc:1.32}),slash:rn("\u4E3E\u76FE","shield",39,10,170,0,1.68,{arc:Math.PI*65/180}),spell:rn("\u76FE\u51B2","line",20,16,140,20,6.15,{width:1.2,travel:4.5,shove:2.45,wall:12}),dash:Er}}},Vn=["fire","slash","spell","dash"];function ne(i,t=i.action?.key){return Se[i.kind]?.skills[t]}function Ci(i,t){return Math.cos(ye(i,t)-i.angle)<-.5}function Gn(i,t){let e=ne(i);return e?.shape==="shield"&&i.action.age<e.wind&&Math.cos(i.action.angle-t)>=Math.cos(e.arc)}function Hn(i){let t=ne(i),e=i.action;if(t?.pierce&&e.age<t.wind/2&&!i.cd.slash)return"slash";if(t?.shape==="shield"&&e.blocked&&!i.cd.spell)return"spell"}function Io(i){return!i.stun&&!i.dash&&!i.cd.dash&&(!i.action||i.action.age>i.action.wind)}function ai(i,t,e,n,s=0){let r=ce(i,n),o=ye(i,n)-t.angle;switch(e.shape){case"target":case"jump":return ce(t.target,n)<=e.reach+s;case"arc":return r<=e.reach+s&&Math.cos(o)>=Math.cos(e.arc);case"line":return r*Math.cos(o)>=0&&r*Math.cos(o)<=e.reach+s&&Math.abs(r*Math.sin(o))<=e.width+s;default:return r<=e.reach+s}}function td({event:i,hit:t,smash:e,idOf:n}){function s(f,u,m){u.stats.counters=(u.stats.counters??0)+1,i(f,m,u)}function r(f,u,m,x,p){let g=p??["dash","slash","spell","fire"].find(S=>m[S]&&!u.cd[S]);if(!g)return;let y=ne(u,g),w=u.angle;if(u.cd[g]=y.cooldown/50,g==="dash"){u.action=null;let S=m.dashAngle??(m.x||m.z?Math.atan2(m.x||0,m.z||0):w),M=En(f,u,S,y.reach);i(f,"dash",u,u,1,{angle:S,length:ce(u,M)}),u.departure={x:u.x,z:u.z,tick:f.tick},u.dir=S,Object.assign(u,M),u.kx=u.kz=0,u.dash=y.recovery/50;return}let b=u.action=Ar(f,u,y,g,w,m.distance??x);p==="spell"&&(b.reprisal=!0),y.shape==="guard"&&(u.guard=y.wind/50,i(f,"ward",u)),g==="spell"&&u.stats.cast++,i(f,{fire:"throw",slash:"slash",spell:"cast"}[g],u,u,1,{action:g,reprisal:!!b.reprisal})}function o(f,u,m,x){for(let T of Vn)u.cd[T]=Math.max(0,Math.round(u.cd[T]*50-1)/50);for(let T of["dash","guard","hit","stun"])u[T]=Math.max(0,Math.round(u[T]*50-1)/50);u.cd.dash||delete u.departure,u.action&&++u.action.age>=u.action.wind+u.action.recovery&&(u.action=null);let p=Hn(u);m.dash&&Io(u)&&u.action?(Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x,"dash")):p&&m[p]&&!u.stun?(p==="slash"&&i(f,"feint",u),Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x,p)):!u.action&&!u.dash&&!u.stun&&(Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x));let g=u.action,y=ne(u);if(u.height=0,(y?.shape==="jump"||y?.retreat)&&g.age>=yn-1&&g.age<=g.wind){let T=(g.age-yn+1)/(g.wind-yn+1),_=g.landing??g.target;u.x=g.from.x+(_.x-g.from.x)*T,u.z=g.from.z+(_.z-g.from.z)*T,u.height=g.age===g.wind?0:(y.retreat?1.25:2.15)*Math.sin(Math.PI*T),u.kx=u.kz=u.vx=u.vz=0;return}let w=m.x||0,b=m.z||0,S=u.stun||u.dash?0:g?y.shape==="target"&&g.age>=9?.86:g.age>=y.wind?.48:y.shape==="jump"||y.retreat||y.shape==="cross"?0:.26:1,M=Se[u.kind].speed*S/Math.max(1,Math.hypot(w,b));u.vx=w*M+u.kx,u.vz=b*M+u.kz,u.kx*=.78,u.kz*=.78,u.x+=u.vx/50,u.z+=u.vz/50,Nn(u,.48)}function a(f,u,m){return!u.dash&&(!u.height||m.air)?!1:(s(f,u,u.dash?"evade":"vault"),!0)}function l(f,u){u.stats.parry++,u.guard=0,u.action=null,s(f,u,"parry")}function c(f,u,m){return Gn(u,m)?(u.action.blocked=!0,s(f,u,"block"),!0):!1}function h(f,u,m,x,p,g,y){if(["guard","shield","cross"].includes(p.shape))return;if(p.shape==="bolt"){let M=x.angle,T=p.speed??15;i(f,"loose",u,u,1,{action:x.key,heavy:!!p.pierce}),f.shots.push({...di(u,M,_n),seat:u.seat,kind:p.speed?"arrow":"ray",id:n(f),vx:Math.sin(M)*T,vz:Math.cos(M)*T,r:Ph(p),remaining:p.reach-_n,...p.pierce?{pierce:!0}:{},damage:p.damage});return}let w=x.target??u;i(f,"swing",u,w,p.reach,{action:x.key,angle:x.angle});let b=ai(u,x,p,m),S=b&&(x.target||!oi(f,u,m));if(S||i(f,"miss",u,m,1,{reason:b?"cover":ce(w,m)>p.reach?"range":"angle",key:x.key}),!S&&m.departure&&(m.dash||x.target&&m.departure.tick>=f.tick-x.age)&&ai(u,x,p,m.departure)&&(x.target||!oi(f,u,m.departure))&&s(f,m,"evade"),S&&!a(f,m,p)){if(!p.ground&&p.shape!=="circle"&&c(f,m,ye(m,u))){x.stopped=!0;return}if(m.guard&&!p.ground&&p.shape!=="circle"){l(f,m);let M=ne(m,"slash");ce(u,m)<=M.reach&&t(f,m,u,M.damage,ye(m,u),10,g,"riposte"),u.stun=.28}else{let M=p.shape==="circle",T=M&&m.height>0;T&&(m.action=null,m.height=0,m.stun=.36,s(f,u,"drop"));let _=p.back&&(x.flank||Ci(m,u));_&&i(f,"backstab",u,m),x.reprisal&&i(f,"reprisal",u,m);let A=!1;if(p.shove){ne(m)?.ground&&m.action.age<m.action.wind&&(m.action=null,s(f,u,"interrupt"));let R=ye(u,m),U=En(f,m,R,p.shove);A=ce(m,U)<p.shove-.025,x.stopAt=Math.max(0,ce(u,U)-1.12),y.push([m,U]),A&&i(f,"slam",u,U)}t(f,u,m,p.damage+(T?8:0)+(_?p.back:0)+(A?p.wall:0),ye(w,m),p.shove?0:M?27:p.ground?14:5,g,p.shape)}}}function d(f,u){for(let p of f.actors)if(ne(p)?.back&&p.action.age===0){let g=f.actors[1-p.seat];p.action.flank=Ci(g,p)&&ce(p,g)<=ne(p).reach}let m=f.actors.filter(p=>p.action&&p.action.age===p.action.wind),x=[];for(let p of m)h(f,p,f.actors[1-p.seat],p.action,ne(p),u,x);for(let p of m){let g=p.action,y=ne(p);y?.shape==="cross"?(i(f,"cross",p,p,1,{end:g.landing}),Object.assign(p,g.landing)):y?.shove&&!g.stopped&&!p.stun&&!x.some(([w])=>w===p)&&x.push([p,En(f,p,g.angle,Math.min(g.stopAt??y.travel,y.travel))])}for(let p of m)ne(p)?.shape==="cross"&&(p.angle=ye(p,f.actors[1-p.seat]),p.action.angle=p.angle);for(let p of m){let g=ne(p);if(!(!g||["bolt","guard","shield","cross"].includes(g.shape)))for(let y of f.obstacles)y.hp&&ai(p,p.action,g,y,y.r*.7)&&(p.action.target||!oi(f,p,y))&&e(f,p,y,g.damage)}for(let p of m){let g=ne(p);g?.travel&&!g.shove&&!p.stun&&Object.assign(p,En(f,p,p.action.angle,g.travel))}for(let[p,g]of x)Object.assign(p,g);for(let p of f.shots){let g=f.actors[p.seat],y=f.actors[1-p.seat],w=Math.atan2(p.vx,p.vz),b=Math.min(p.remaining,Math.hypot(p.vx,p.vz)*Ue),S=qs(f,p,w,b,p.r,p.pierce,p.passed,y);if(S.penetrated&&(p.passed=S.penetrated.cover,p.pierce=!1,e(f,g,f.obstacles[p.passed],p.damage),p.damage-=9,i(f,"pierce",g,di(p,w,S.penetrated.t))),Object.assign(p,di(p,w,S.length)),p.remaining=S.edge?0:p.remaining-S.length,p.passed!=null&&ce(p,f.obstacles[p.passed])>=f.obstacles[p.passed].r+p.r&&delete p.passed,S.end?.cover!=null){e(f,g,f.obstacles[S.end.cover],p.damage),i(f,"miss",g,p,1,{reason:"cover"}),p.remaining=0;continue}if(!S.end){p.remaining<=1e-8&&i(f,"miss",g,p,1,{reason:"flight"});continue}if(y.dash){s(f,y,"evade"),p.remaining=0;continue}if(c(f,y,w+Math.PI)){p.remaining=0;continue}if(y.guard){l(f,y),p.seat=y.seat,p.damage+=7,p.remaining=1044*Ue;let M=ye(p,g);p.vx=Math.sin(M)*18,p.vz=Math.cos(M)*18}else p.pierce===!1&&i(f,"through",g,y),t(f,g,y,p.damage,w,5,u,"bolt"),p.remaining=0}f.shots=f.shots.filter(p=>p.remaining>1e-8)}return{move:o,resolve:d}}var Hi={guild:{title:"\u950B\u5883",subtitle:"EDGEFALL\u3000 /\u3000 DUELISTS",badge:"\u51B3\u6597",atlas:"guild.webp",extraAtlas:"guild-extra.webp",ids:Object.keys(Se),route:["duelist","breaker","arcanist","ranger","warden","shade"],colors:["#158e8c","#b14422","#8456bb","#287649","#882539","#2f628e"]},classic:{title:"\u98CE\u5207",subtitle:"KAZEKIRI\u3000 /\u3000 SHINOBI DUEL",badge:"\u5FCD\u51B3",atlas:"roster.webp",ids:["ember","tide","gale"],route:["ember","gale","tide"],colors:["#a64429","#268289","#a78032"]},echo:{title:"\u8680\u754C",subtitle:"ECLIPSE\u3000 /\u3000 RITUAL DUEL",badge:"\u672F\u6218",atlas:"echo.webp",ids:["prism","forge","flock"],route:["forge","flock","prism"],colors:["#652c7e","#b13d18","#167361"]}};function ed(i,t){let e=t?.split(",").slice(2,4);return e?.length===2&&Object.values(Hi).find(n=>e.every(s=>n.ids.includes(s)))||(Object.hasOwn(Hi,i)?Hi[i]:Hi.guild)}var en={...Se,ember:{name:"\u8D64\u70EC",element:"\u706B",title:"\u71C3\u70E7\u5C01\u8DEF",spell:"\u71CE\u539F",ult:"\u70EC\u96E8",hint:"\u706B\u7403\u70B8\u5F00\u540E\u7559\u4E0B\u5730\u706B\u3002\u7528\u70C8\u7130\u5C01\u8DEF\uFF0C\u518D\u7528\u624B\u91CC\u5251\u5C01\u4F4F\u51FA\u53E3\u3002",finish:"\u4E09\u5904\u843D\u706B\u8FFD\u51FB\u76EE\u6807\u9644\u8FD1\uFF0C\u843D\u5730\u524D\u6709\u7EA2\u5708\u9884\u8B66\u3002",hp:136,speed:5.3,cd:4.8},tide:{name:"\u6C50\u767D",element:"\u6C34",title:"\u5FA1\u6C34\u53CD\u51FB",spell:"\u65AD\u6F6E",ult:"\u56DE\u6F9C",hint:"\u6C34\u6D6A\u53EF\u4EE5\u622A\u4E0B\u624B\u91CC\u5251\u3002\u79EF\u6C34\u8BA9\u654C\u4EBA\u51CF\u901F\uFF0C\u4E5F\u4F1A\u6251\u706D\u5730\u706B\u3002",finish:"\u516B\u9053\u8F7B\u6D6A\u51FB\u9000\u654C\u4EBA\uFF0C\u6062\u590D 8 \u70B9\u751F\u547D\u3002",hp:114,speed:5.6,cd:4.1},gale:{name:"\u5C9A\u7B20",element:"\u98CE",title:"\u7275\u5F15\u7A81\u88AD",spell:"\u65CB\u5203",ult:"\u98CE\u773C",hint:"\u4E09\u9053\u98CE\u5203\u80FD\u5207\u5F00\u6C34\u6D6A\uFF0C\u649E\u4E0A\u8FB9\u754C\u4F1A\u53CD\u5F39\u4E00\u6B21\u3002",finish:"\u5728\u7784\u51C6\u5904\u5524\u8D77\u98CE\u773C\uFF0C\u505C\u6B62\u7275\u5F15\u540E\u7206\u88C2\uFF0C\u8D8A\u9760\u4E2D\u5FC3\u4F24\u5BB3\u8D8A\u9AD8\u3002",hp:128,speed:6,cd:4.4},prism:{name:"\u66DC\u8861",weapon:{shot:"ray",fire:"\u6676\u67AA",period:.61,reach:3.5,arc:1.08,strike:13,push:16,cycle:.66,recall:"\u8DC3\u8FC1",reload:3.5},tactic:"\u6676\u67AA\u843D\u7A7A\u7559\u4E0B\u661F\u951A\uFF0C\u8DC3\u8FC1\u53EF\u8F6C\u79FB\u5230\u6700\u65B0\u7684\u951A\u70B9\u3002\u661F\u6756\u80FD\u628A\u8FD1\u654C\u51FB\u9000\u3002",element:"\u661F",title:"\u6298\u5149\u63A7\u573A",spell:"\u5F15\u661F\u76D8",ult:"\u8D2F\u65E5\u8F68",hint:"\u661F\u76D8\u7275\u5F15\u76EE\u6807\u5E76\u5438\u6536\u654C\u65B9\u666E\u653B\u5F39\uFF0C\u968F\u540E\u5F15\u7206\u3002",finish:"\u91D1\u7EBF\u84C4\u529B\u540E\u8D2F\u7A7F\u6218\u573A\u3002\u4FA7\u79FB\u8EB2\u907F\uFF0C\u63A9\u4F53\u80FD\u6321\u4E0B\u8FD9\u4E00\u51FB\u3002",melee:"\u661F\u6756",hp:120,speed:5.35,cd:4.6},forge:{name:"\u7089\u94E0",weapon:{shot:"slug",fire:"\u7206\u94F3",period:.58,reach:2.75,arc:1.42,strike:14,push:6,cycle:.48,recall:"\u6CC4\u538B",reload:3.8},tactic:"\u8FD1\u8DDD\u79BB\u7206\u94F3\u6216\u62F3\u51FB\u547D\u4E2D\u79EF\u70ED\u3002\u6EE1\u4E24\u683C\u53EF\u6CC4\u538B\u9707\u9000\u654C\u4EBA\uFF0C\u94F3\u62F3\u540E\u63A5\u94C1\u62F3\u6253\u91CD\u51FB\u3002",element:"\u94F8",title:"\u7A81\u88AD\u8FDE\u62F3",spell:"\u94F3\u62F3",ult:"\u7194\u57CE\u9707",hint:"\u5411\u524D\u51B2\u62F3\u3002\u547D\u4E2D\u540E 0.7 \u79D2\u5185\u63A5\u8FD1\u6218\uFF0C\u89E6\u53D1\u91CD\u51FB\u3002",finish:"\u811A\u4E0B\u9707\u6CE2\u80FD\u9707\u788E\u63A9\u4F53\u3002\u5F39\u53CD\u51B2\u62F3\uFF0C\u6216\u64A4\u51FA\u9707\u5708\u3002",melee:"\u94C1\u62F3",hp:132,speed:5.75,cd:3.6},flock:{name:"\u7EB8\u9E22",weapon:{shot:"feather",fire:"\u53CC\u7FBD",period:.58,reach:2.55,arc:1.67,strike:11,push:5,cycle:.44,recall:"\u5B75\u5316",reload:3.2},tactic:"\u53CC\u7FBD\u4ECE\u4E24\u4FA7\u4EA4\u6C47\u3002\u547D\u4E2D\u9644\u7FBD\u5370\uFF0C\u7EB8\u9E64\u53EF\u7834\u5370\u8FFD\u52A0\u4F24\u5BB3\u3002\u843D\u7A7A\u53EF\u5B75\u5316\u7EB8\u5DE2\u3002",element:"\u7FBD",title:"\u53CC\u7FFC\u5939\u51FB",spell:"\u6298\u7FFC",ult:"\u56DB\u65B9\u9E64\u9635",hint:"\u4ECE\u4E24\u7FFC\u653E\u51FA\u7EB8\u9E64\uFF0C\u98DE\u884C\u65B9\u5411\u5728\u51FA\u5DE2\u65F6\u9501\u5B9A\u3002",finish:"\u56DB\u5EA7\u7EB8\u5DE2\u4EA4\u66FF\u51FA\u51FB\u3002\u8FD1\u6218\u53EF\u62C6\u5DE2\uFF0C\u5F39\u53CD\u80FD\u628A\u7EB8\u9E64\u6253\u56DE\u3002",melee:"\u53CC\u523A",hp:127,speed:5.6,cd:4.3}};var Lo=new Set(["lens","rail","hammer","nest"]),nd=new Set([...Lo,"punch","echo"]),Ys=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Po=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),id=(i,t,e)=>Math.abs((i.x-t.x)*Math.cos(e)-(i.z-t.z)*Math.sin(e)),sd=(i,t,e)=>(i.x-t.x)*Math.sin(e)+(i.z-t.z)*Math.cos(e);function nl(i,t){if(i.kind!=="rail")return Ys(i,t)<i.r;let e=sd(t,i,i.angle);return e>=0&&e<=i.length&&id(t,i,i.angle)<i.r}function Lh(i,t,e,n){let s=n,r;for(let o of i.obstacles){let a=sd(o,t,e),l=id(o,t,e);if(o.hp<=0||l>=o.r||a<0)continue;let c=a-Math.sqrt(o.r*o.r-l*l);c<s&&(s=c,r=o)}return{length:s,wall:r}}function rd({event:i,zone:t,vec:e,hit:n,smash:s,parry:r,idOf:o}){function a(f,u,m,x){let p=u.angle;switch(u.kind){case"prism":if(x){let g=t(f,u,"rail",u,1.9,.52);g.angle=p,g.length=Lh(f,u,p,26).length}else t(f,u,"lens",m,3,.66);break;case"forge":x?t(f,u,"hammer",u,4.65,.62):(u.attack=.34,u.lock=.31,u.fist=!0,u.kx+=Math.sin(p)*45,u.kz+=Math.cos(p)*45,i(f,"punch",u,u,3));break;case"flock":{let g=x?4:2;for(let y=0;y<g;y++){let w=p+Math.PI*(x?.25+y*.5:.5+y),b=e(x?m:u,w,x?5.3:3.1),S=t(f,u,"nest",b,.85,(x?.46:.36)+y*.24);S.angle=Po(S,m),S.damage=x?13:11}break}default:return!1}return!0}function l(f,u,m,x){if(!u.fist||u.attack>.17||(u.fist=!1,u.stun||u.dash))return;let{wall:p}=Lh(f,u,u.angle,3.05),g=Ys(u,m);if(p&&(!c(u,m)||Ys(u,p)-p.r<g)){s(f,u,p,38);return}if(!(!c(u,m)||g>3.05||m.dash)){if(m.guard){r(f,m),u.stun=.35;return}n(f,u,m,17,u.angle,3,x,"punch"),u.comboUntil=f.tick+35,u.cd.slash=0}}function c(f,u){return Math.cos(f.angle-Po(f,u))>.5}function h(f,u,m){for(let x of f.zones)x.kind==="nest"&&x.seat!==u.seat&&x.life>0&&m(x)&&(x.life=0,i(f,"break",u,x,.85,{source:"nest"}))}function d(f,u,m,x,p){if(u.kind==="lens"){let g=Ys(u,x);if(g<u.r&&!x.dash&&u.life>.24){let y=Po(x,u),w=Math.min(1,g*2);x.kx+=Math.sin(y)*w,x.kz+=Math.cos(y)*w}}if(!(u.life>0)){if(u.kind==="nest"){let g=Math.min(Ys(u,x)/17*.65,.2),y=Po(u,{x:x.x+Math.max(-6,Math.min(6,x.vx))*g,z:x.z+Math.max(-6,Math.min(6,x.vz))*g});f.shots.push({id:o(f),x:u.x,z:u.z,seat:m.seat,kind:"crane",r:.48,life:1.52,damage:u.damage,vx:Math.sin(y)*17,vz:Math.cos(y)*17})}else{let g=Po(u,x);if(nl(u,x)&&n(f,m,x,{lens:17,rail:32,hammer:Math.round(30-12*Ys(u,x)/u.r)}[u.kind],u.kind==="rail"?u.angle:g,12,p,u.kind),u.kind==="rail"){let{wall:y}=Lh(f,u,u.angle,u.length+.01);y&&s(f,m,y,40)}if(u.kind==="hammer")for(let y of f.obstacles)y.hp>0&&Ys(u,y)<u.r+y.r&&s(f,m,y,45)}i(f,u.kind,m,u,u.r,{angle:u.angle??m.angle,length:u.length})}}return{cast:a,punch:l,cut:h,step:d}}var Ze=Ue,Nh=60,Oo=["\u67AB\u5EAD","\u6708\u6E21","\u96EA\u89C1","\u5929\u9645"],Js=[["fire","\u624B\u91CC\u5251",.5],["slash","\u62D4\u5200",.64],["guard","\u5F39\u53CD",1.85],["dash","\u95EA\u6B65",1.55],["spell","\u5FCD\u672F",0],["ult","\u5965\u4E49",0],["recall","\u56DE\u5203",2.4]],Uo=(i,t,e)=>Math.min(e,Math.max(t,i)),ke=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Wn=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),sl=i=>[Math.sin(i),Math.cos(i)],gs=(i,t,e)=>({x:i.x+Math.sin(t)*e,z:i.z+Math.cos(t)*e}),Vm=(i,t)=>Math.abs(Math.atan2(Math.sin(i-t),Math.cos(i-t))),Cr=i=>++i.serial,od=td({event:ze,hit:$s,smash:Rr,idOf:Cr}),No=rd({event:ze,zone:Zs,vec:gs,hit:$s,smash:Rr,parry:rl,idOf:Cr});function ld(i=["ember","tide"],t=0){if(!Array.isArray(i)||i.length!==2||i.some(s=>typeof s!="string"||!Object.hasOwn(en,s))||!!Se[i[0]]!=!!Se[i[1]]||!Number.isInteger(t)||!Oo[t])throw Error("\u65E0\u6548\u7684\u6D41\u6D3E\u6216\u573A\u5730");let n=[[[4.6,3.15],[4.6,-3.15]],[[6,-2],[2.1,3.8],[.1,-.1]],[[7.6,3.4],[3,1.9],[3,-4.3]],[[5.7,2.8],[4.1,-3.45],[0,0]]][t].flatMap(([s,r])=>(s<1?[0]:[-1,1]).map(o=>({x:o*s,z:o*r,r:.89,hp:36,maxHp:36})));return{tick:0,serial:0,variant:t,obstacles:n,shots:[],marks:[],zones:[],events:[],pickup:null,result:null,actors:i.map((s,r)=>({kind:s,...Se[s]?{action:null,height:0}:{},seat:r,x:r?8.9:-8.9,z:r?-1:1,vx:0,vz:0,kx:0,kz:0,angle:r?-Math.PI/2:Math.PI/2,hp:en[s].hp,maxHp:en[s].hp,energy:18,volley:0,cd:Object.fromEntries(Js.map(([o])=>[o,0])),hit:0,dash:0,guard:0,attack:0,cast:0,stun:0,slow:0,lock:0,stats:{damage:0,parry:0,hit:0,cast:0,heal:0}}))}}function ze(i,t,e,n=e,s=1,r={}){i.events.push({type:t,seat:e.seat,kind:e.kind,x:n.x,z:n.z,angle:e.angle,r:s,...r})}function il(i,t,e){let n=ke(i,t);if(n>=e)return;let s=n?Wn(t,i):i.seat?-Math.PI/2:Math.PI/2;Object.assign(i,gs(t,s,e)),Nn(i,.48)}function cd(i,t,e){let n=Math.min(e,t.maxHp-t.hp);t.hp+=n,t.stats.heal+=n,ze(i,"heal",t,t,1,{amount:n})}function Fo(i,t){i.energy=Math.min(100,i.energy+t)}function Rr(i,t,e,n){e.hp<=0||(e.hp=Math.max(0,e.hp-n),ze(i,e.hp?"hit":"break",t,e,e.hp?.5:1.7))}function Zs(i,t,e,n,s,r){let o={id:Cr(i),kind:e,seat:t.seat,x:n.x,z:n.z,r:s,life:r,maxLife:r};if(Nn(o,0),e==="pool"||e==="fire"){let a=e==="pool"?"fire":"pool";if(i.zones.some(c=>c.life>0&&c.kind===a&&ke(c,o)<c.r+o.r*.7)){for(let c of i.zones)c.kind===a&&ke(c,o)<c.r+o.r*.7&&(c.life=0);if(ze(i,"steam",t,o,2),e==="fire")return}}return i.zones.push(o),o}var Gm={ray:[21,.3,11,1.2],slug:[14,.52,12,.61],feather:[16,.24,10,1.55],steel:[16,.32,9,1.55],fire:[12,.65,19,1.35],wave:[13,.95,15,1.3],wind:[15,.49,10,1.35]},hd=new Set(["steel","ray","slug","feather"]);function Do(i,t,e,n,s=!1){let[r,o,a,l]=Gm[e],[c,h]=sl(n);i.shots.push({id:Cr(i),seat:t.seat,kind:e,...gs(t,n,.42),vx:c*r,vz:h*r,r:o,damage:s?8:a,ripple:s,life:l,ricochet:e==="wind"?1:0})}function Hm(i,t,e){for(let c in t.cd)t.cd[c]=Math.max(0,t.cd[c]-Ze);for(let c of["guard","hit","attack","cast","stun","dash","slow","lock","volley"])t[c]=Math.max(0,t[c]-Ze);Fo(t,Ze*1.5);let n=e.x||0,s=e.z||0,r=Math.max(1,Math.hypot(n,s));!t.stun&&!t.dash&&(Number.isFinite(e.angle)&&!t.attack&&(t.angle=e.angle),e.dash&&!t.cd.dash&&(t.dash=.16,t.cd.dash=1.55,t.guard=0,t.lock=.16,t.dir=n||s?Math.atan2(n,s):t.angle,ze(i,"dash",t,t,1,{angle:t.dir})));let o=en[t.kind].speed*(t.stun?.1:t.slow?.52:t.guard?.68:t.attack?.65:1),[a,l]=sl(t.dir??t.angle);t.vx=t.dash?a*21:n*o/r+t.kx,t.vz=t.dash?l*21:s*o/r+t.kz,t.kx*=.78,t.kz*=.78,t.x+=t.vx*Ze,t.z+=t.vz*Ze,Nn(t,.48)}function Wm(i,t,e,n){if(t.stun||t.dash||t.guard)return;let s=en[t.kind];if(e.guard&&!t.cd.guard&&!t.attack){t.guard=.32,t.rewarded=!1,t.guardStart=i.tick,t.cd.guard=1.85,ze(i,"ward",t);return}if(!t.lock){if(e.ult&&t.energy>=100){t.energy=0,t.cast=.36,t.lock=.32;let r=gs(t,t.angle,Uo(e.distance??ke(t,n),1,13));if(ze(i,"ultimate",t,t,3),No.cast(i,t,r,!0))return;if(t.kind==="ember"){let o=Cr(i);for(let a=-1;a<=1;a++){let l=Zs(i,t,"warning",gs(r,t.angle+Math.PI/2,3*a),2.45,.78+a*.14);l.castId=o}}else if(t.kind==="tide"){cd(i,t,8);for(let o=0;o<8;o++)Do(i,t,"wave",t.angle+Math.PI*o/4,!0)}else Zs(i,t,"vortex",r,4.35,1.6)}else if(e.spell&&!t.cd.spell){if(t.cd.spell=s.cd,t.cast=.36,t.lock=.24,t.stats.cast++,ze(i,"cast",t,t,1.5),No.cast(i,t,gs(t,t.angle,Uo(e.distance??ke(t,n),1,12)),!1))return;if(t.kind==="gale")for(let r of[-.27,0,.27])Do(i,t,"wind",t.angle+r);else Do(i,t,t.kind==="ember"?"fire":"wave",t.angle)}else if(e.slash&&!t.cd.slash)t.attack=.24,t.cd.slash=s.weapon?.cycle??.64,t.lock=.23,t.swing=!0,ze(i,"slash",t,t,s.weapon?.reach??2.8);else if(e.fire&&!t.cd.fire){if(s.weapon?.shot==="feather"){let r=gs(t,t.angle,Uo(e.distance??ke(t,n),2,15));for(let o of[-1,1]){let a=gs(t,t.angle+o*Math.PI/2,.66);Nn(a,.32),Do(i,{...a,seat:t.seat},"feather",Wn(a,r))}}else Do(i,t,s.weapon?.shot??"steel",t.angle);t.cd.fire=s.weapon?.period??.5,t.cast=.2,t.lock=.115,ze(i,"throw",t)}}}function $s(i,t,e,n,s,r,o,a){e.dash>0||(o[e.seat]+=n,t.stats.damage+=n,t.kind==="forge"&&["punch","blade","slug"].includes(a)&&(t.heat=Math.min(2,(t.heat??0)+1)),t.stats.hit++,Fo(t,n*.85),Fo(e,n*.56),e.hit=.18,e.kx+=Math.sin(s)*r,e.kz+=Math.cos(s)*r,ze(i,"hit",t,e,n>13?1.5:.85,{amount:n,target:e.seat,source:a}))}function rl(i,t){i.actors[1-t.seat].kind==="flock"&&(i.actors[1-t.seat].featherUntil=0),!t.rewarded&&(t.rewarded=!0,t.stats.parry++,Fo(t,18),t.cd.dash=0,ze(i,"parry",t,t,1.7))}function Xm(i,t,e,n){if(!t.swing||t.attack>.17)return;t.swing=!1;let s=en[t.kind].weapon,r=c=>ke(t,c)<(s?.reach??2.9)&&Vm(t.angle,Wn(t,c))<(s?.arc??1.35);No.cut(i,t,r);let o=i.obstacles.filter(c=>c.hp>0&&r(c)),a=o.some(c=>ke(t,c)<ke(t,e)&&Math.abs(Math.sin(Wn(t,e)-Wn(t,c)))*ke(t,c)<c.r);for(let c of o)Rr(i,t,c,23);if(!r(e)||a||e.dash)return;if(e.guard){rl(i,e),t.stun=.35;return}let l=t.comboUntil>=i.tick;l&&(t.comboUntil=0,ze(i,"echo",t,e,2.1)),$s(i,t,e,l?25:s?.strike??16,Wn(t,e),l?17:s?.push??11,n,"blade")}function Dh(i,t,e){t.kind==="fire"?(Zs(i,e,"fire",t,1.95,3.1),ze(i,"blast",e,t,1.95)):t.kind==="wave"&&!t.ripple&&Zs(i,e,"pool",t,2.25,3.5)}function Uh(i,t){if(t.returning||!hd.has(t.kind))return;let e=i.actors[t.seat].kind;if(e==="forge")return;let n=i.marks.filter(r=>r.seat===t.seat);n.length>=(e==="prism"?1:2)&&i.marks.splice(i.marks.indexOf(n[0]),1);let s={x:t.x-t.vx*Ze,z:t.z-t.vz*Ze};Nn(s,.35),i.marks.push({...s,seat:t.seat,life:4})}function Fh(i,t){return t.cd.recall?!1:t.kind==="forge"?t.heat===2:t.kind==="prism"?!!ud(i,t):i.marks.some(e=>e.seat===t.seat)}function ud(i,t){let e=i.marks.find(s=>s.seat===t.seat);if(!e)return null;let n={x:e.x,z:e.z};Nn(n,.48);for(let s of i.obstacles)s.hp>0&&il(n,s,s.r+.48);return ke(n,i.actors[1-t.seat])<1.12?null:n}function qm(i,t,e){let n=en[t.kind].weapon;if(n){if(t.stun||t.guard||t.dash||t.lock||!Fh(i,t))return;let r=i.marks.filter(a=>a.seat===t.seat),o=i.actors[1-t.seat];if(t.kind==="prism")ze(i,"shift",t,t,1.1),Object.assign(t,ud(i,t)),t.kx=t.kz=0,ze(i,"shift",t,t,1.1);else if(t.kind==="forge"){t.heat=0,ze(i,"vent",t,t,3.9),ke(t,o)<3.9&&!o.dash&&(o.guard?rl(i,o):$s(i,t,o,13,Wn(t,o),18,e,"vent"));for(let a of i.obstacles)ke(t,a)<3.9&&Rr(i,t,a,18)}else for(let[a,l]of r.entries()){let c=Zs(i,t,"nest",l,.85,.32+.22*a);c.angle=Wn(l,o),c.damage=11}t.cd.recall=n.reload,t.lock=.14,t.cast=.24,i.marks=i.marks.filter(a=>a.seat!==t.seat),ze(i,"recall",t);return}let s=i.marks.filter(r=>r.seat===t.seat);if(!(!s.length||t.stun||t.cd.recall)){i.marks=i.marks.filter(r=>r.seat!==t.seat),t.cd.recall=2.4;for(let r of s){let[o,a]=sl(Wn(r,t));i.shots.push({id:Cr(i),seat:t.seat,kind:"steel",x:r.x,z:r.z,vx:o*20,vz:a*20,r:.36,damage:13,life:ke(r,t)/20+.02,returning:!0})}ze(i,"recall",t)}}function Ym(i,t){for(let e of i.shots)e.x+=e.vx*Ze,e.z+=e.vz*Ze,e.life-=Ze;for(let e of i.shots)if(!(e.life<=0||e.kind!=="wind"))for(let n of i.shots)n.seat===e.seat||n.life<=0||n.kind!=="wave"||ke(e,n)>e.r+n.r||(n.life=0,ze(i,"steam",i.actors[e.seat],n,1.4));for(let e of i.shots)if(e.kind==="wave"&&e.life>0){for(let n of i.shots)n.seat===e.seat||n.life<=0||ke(e,n)>e.r+n.r||(n.kind==="fire"||n.kind==="steel")&&(n.life=0,ze(i,"steam",i.actors[e.seat],n,1.4));for(let n of i.zones)n.kind==="fire"&&n.life>0&&ke(n,e)<n.r+e.r&&(n.life=0,ze(i,"steam",i.actors[e.seat],n,n.r))}for(let e of i.shots){if(e.life<=0){e.life<0&&Uh(i,e);continue}let n=i.actors[e.seat],s=i.actors[1-e.seat],r=Math.abs(e.x)>Qe[0]-e.r,o=Math.abs(e.z)>Qe[1]-e.r;if(r||o){if(e.ricochet){r&&(e.vx*=-1),o&&(e.vz*=-1),Nn(e,e.r),e.ricochet--;continue}Uh(i,e),e.life=0,Dh(i,e,n);continue}let a=i.obstacles.find(l=>l.hp>0&&ke(e,l)<l.r+e.r*.7);if(a){Rr(i,n,a,e.damage),Uh(i,e),e.life=0,Dh(i,e,n);continue}if(ke(e,s)<.55+e.r&&!s.dash)if(s.guard){if(e.lastGuard&&e.lastGuard[s.seat]===s.guardStart){e.life=0;continue}e.lastGuard??=[],e.lastGuard[s.seat]=s.guardStart,rl(i,s),e.seat=s.seat,e.returning=!1;let[l,c]=sl(Wn(s,n)),h=Math.min(24,Math.hypot(e.vx,e.vz)*1.25);e.vx=l*h,e.vz=c*h,e.damage=Math.min(24,e.damage+3),e.life=1.5}else{if(!s.volley){let l=e.kind==="crane"&&n.kind==="flock"&&n.featherUntil>=i.tick;l&&(n.featherUntil=0,ze(i,"plume",n,s,1.6)),e.kind==="feather"&&n.kind==="flock"&&(n.featherUntil=i.tick+90),$s(i,n,s,e.damage+(l?7:0),Math.atan2(e.vx,e.vz),e.kind==="wave"?10:4,t,e.kind),s.volley=.18}e.life=0,Dh(i,e,n)}}i.shots=i.shots.filter(e=>e.life>0)}function Zm(i,t){for(let e of i.zones.slice()){if(e.life<=0)continue;e.life-=Ze;let n=i.actors[e.seat],s=i.actors[1-e.seat];if(Lo.has(e.kind)){No.step(i,e,n,s,t);continue}let r=ke(e,s),o=Wn(s,e);if(r<e.r&&!s.dash&&(e.kind==="fire"&&i.tick%15===0&&!s.burned&&($s(i,n,s,3,0,0,t,"fire"),s.burned=!0),e.kind==="pool"&&(s.slow=.32),e.kind==="vortex"&&e.life>.38&&Math.round((e.maxLife-e.life)/Ze)%20===1)){let a=Math.min(21,r*9);s.kx+=Math.sin(o+.24)*a,s.kz+=Math.cos(o+.24)*a}if(e.life<=0&&(e.kind==="warning"||e.kind==="vortex")){r<e.r&&!s.dash&&(e.kind==="vortex"||s.lastRain!==e.castId)&&(e.kind==="warning"&&(s.lastRain=e.castId),$s(i,n,s,e.kind==="warning"?28:Math.round(32-15*r/e.r),o+Math.PI,14,t,e.kind));for(let a of i.obstacles)ke(e,a)<a.r+e.r&&Rr(i,n,a,40);ze(i,"blast",n,e,e.r),e.kind==="warning"&&Zs(i,n,"fire",e,e.r,2.8)}}i.zones=i.zones.filter(e=>e.life>0)}function Oh(i,t){if(i.result)return;i.tick++,i.events=[];let e=[0,0],[n,s]=i.actors;ke(n,s)>1e-6&&(i.approach=Wn(n,s));let r=!!Se[n.kind];if(r){let o=ke(n,s);i.actors.forEach((a,l)=>od.move(i,a,t[l],o))}else i.actors.forEach((o,a)=>Hm(i,o,t[a]));ad(i,n,s),r?(od.resolve(i,e),ad(i,n,s)):$m(i,t,e),Jm(i,e,n,s)}function ad(i,t,e){if(t.height||e.height){for(let n of i.actors)if(!n.height)for(let s of i.obstacles)s.hp>0&&il(n,s,s.r+.48);return}for(let n=0;n<5;n++){for(let u of i.actors)for(let m of i.obstacles)m.hp>0&&il(u,m,m.r+.48);let s=ke(t,e);if(t.dash||e.dash||s>=1.12-1e-6)break;let r=s<1e-6?i.approach??Math.PI/2:Wn(t,e),o={x:(t.x+e.x)/2,z:(t.z+e.z)/2},a=Math.sin(r)*.56,l=Math.cos(r)*.56,c=Qe[0]-.48-Math.abs(a),h=Qe[1]-.48-Math.abs(l),d=Uo(o.x,-c,c),f=Uo(o.z,-h,h);t.x=d-a,t.z=f-l,e.x=d+a,e.z=f+l}for(let n of i.actors)for(let s of i.obstacles)s.hp>0&&il(n,s,s.r+.48)}function $m(i,t,e){let[n,s]=i.actors;i.marks=i.marks.filter(r=>(r.life-=Ze)>0),i.actors.forEach((r,o)=>{t[o].recall&&qm(i,r,e),Wm(i,r,t[o],i.actors[1-o])}),i.actors.forEach((r,o)=>{No.punch(i,r,i.actors[1-o],e),Xm(i,r,i.actors[1-o],e)}),i.zones.some(r=>r.kind==="lens")&&(i.shots=i.shots.filter(r=>!hd.has(r.kind)||!i.zones.some(o=>o.kind==="lens"&&o.seat!==r.seat&&ke(r,o)<=o.r))),Ym(i,e),n.burned=s.burned=!1,Zm(i,e)}function Jm(i,t,e,n){if(i.tick%550===0&&(i.pickup={x:0,z:i.variant===1||i.variant===3?i.tick/550%2?3:-3:0}),i.pickup){let s=i.actors.map(r=>ke(r,i.pickup)<1.08);if(s[0]!==s[1]){let r=s[0]?e:n;cd(i,r,10),Fo(r,20),i.pickup=null}}for(let s=0;s<2;s++){let r=i.actors[s];r.hp=Math.max(0,r.hp-t[s]),r.hp||ze(i,"ko",r,r,2.4)}if(!e.hp||!n.hp||i.tick>=Nh/Ze){let s=e.hp*n.maxHp-n.hp*e.maxHp;i.result={winner:s===0?null:s>0?0:1,reason:e.hp*n.hp?"time":"ko"}}}function Km({kinds:i,variant:t,mode:e,seed:n,level:s,levels:r}){let o=e==="watch";return{mode:e,level:s,...r?{levels:r}:{},controllers:[o?"rule":"human",e==="local"?"human":"rule"],state:{...ld(i,t),seed:n??crypto.getRandomValues(new Uint32Array(1))[0],seat:o?null:0}}}async function fd(i){return Km(i)}var Wi=[{name:"\u5165\u95E8",period:16,directions:4,samples:1,lead:0,error:.26,read:.32},{name:"\u6807\u51C6",period:10,directions:8,samples:2,lead:.45,error:.12,read:.7},{name:"\u9AD8\u624B",period:6,directions:12,samples:3,lead:.76,error:.045,read:.95}],jm={balanced:[1,.32,1],rush:[.76,.08,.8],kite:[1.23,.67,1],counter:[1.04,.38,1.22]},Bh=(i,t,e)=>{let n=Math.imul(i^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822519),2146121005);return n=Math.imul(n^n>>>16,2221713035),((n^n>>>16)>>>0)/4294967296},kh=i=>i.shape==="guard"||i.shape==="shield";function Qm(i,t,e){let n=ne(e),s=e.action,r=null;n&&s.age<n.wind&&!kh(n)&&!["cross","bolt"].includes(n.shape)&&ai(e,s,n,t,.12)&&(s.target||!oi(i,e,t))&&(r={left:n.wind-s.age,area:n.ground||n.shape==="circle",low:!n.air,from:s.target??e});for(let o of i.shots){if(o.seat===t.seat)continue;let a=Math.atan2(o.vx,o.vz),l=qs(i,o,a,o.remaining,o.r,o.pierce,o.passed,t);if(l.end?.actor==null)continue;let c=l.length/(Math.hypot(o.vx,o.vz)*Ue);(!r||c<r.left)&&(r={left:c,area:!1,low:!1,from:o})}return r}function tg(i,t,e){let n=Math.min(.66,t*Ue)*e,s={x:i.x+i.vx*n,z:i.z+i.vz*n};return Nn(s,.48),s}function eg(i,t,e,n,s,r,o){let a=ne(t,"fire"),c=(a.shape==="bolt"?8.2:a.reach*.72)*s[0],h=ye(t,e),d=Se[t.kind].speed*n.period*Ue,f=-1/0,u;for(let m=0;m<n.directions;m++){let x=h+2*Math.PI*m/n.directions,p=En(i,t,x,d),g=ce(p,e),y=-Math.abs(g-c)+s[1]*Math.sin(x-h)*r*d;y-=2.5*(d-ce(p,t)),i.pickup&&t.hp<t.maxHp-9&&ce(i.pickup,t)<4&&(y-=.82*ce(p,i.pickup)),o&&o.area&&(y+=1.9*ce(p,o.from)),Gn(e,ye(e,t))&&(y-=Gn(e,ye(e,p))?.62:0),y>f&&(u={x:Math.sin(x),z:Math.cos(x)},f=y)}return u}function ng(i,t,e,n,s,r,o,a,l,c){let h=a&&a.left<=n.wind+2,d=n.retreat||n.shape==="jump",f=h&&a.low&&d&&a.left>yn&&a.left<=n.wind;if(kh(n))return a&&!a.area&&a.left<=n.wind?76:-1;if(n.shape==="cross"){let S=ce(s.landing,e);return oi(i,t,e)||S>3.1||c<1.5||!h&&c<=3.1&&(!e.action||t.cd.spell>.36)?-1:(t.cd.spell?10:26)+(e.action?13:0)+(h?12:0)}if(n.back&&Ci(e,t)&&c<n.reach)return 58;if(n.shape==="circle"&&e.height&&e.action.wind-e.action.age>n.wind&&c<n.reach+1)return 70;if(n.shove&&ne(e)?.ground&&e.action.wind-e.action.age>n.wind&&c<n.reach)return 55;let u=n.shape==="bolt",m=n.retreat?s.landing:t,x=u?Ro(i,m,r,n):null,p=!u&&!s.target&&oi(i,t,e),g=!n.ground&&n.shape!=="circle";if(l&&g&&(e.guard>n.wind*Ue||Gn(e,ye(e,t))&&e.action.wind-e.action.age>n.wind))return-2;let y=e.height&&e.action.wind-e.action.age>n.wind&&!n.air,w=0;for(let S of o)if(u){let M=S.x-m.x,T=S.z-m.z,_=M*Math.sin(r)+T*Math.cos(r);_>=0&&_<x.length+.74&&Math.abs(M*Math.cos(r)-T*Math.sin(r))<1.15&&w++}else!p&&!y&&ai(t,s,n,S,.09)&&w++;let b=w/o.length;return f?83:n.retreat&&c<4.3&&ce(m,t)>1.4?32:b?n.damage*(.48+.52*b)+(n.shove&&ce(e,En(i,e,ye(t,e),n.shove))<n.shove-.03?10:0)-(n.retreat&&c>4.3?9:0):n.travel&&c>n.reach&&c<n.reach+2.7&&!p?5:u&&x.wall&&c<=n.reach?4:p&&c<=n.reach?3:-1}function ig(i,t,e,n="balanced",s){let r=i.actors[t],o=i.actors[1-t],a=Wi[e],l=jm[n];if(!a||!l||!Se[r.kind])throw Error("\u65E0\u6548\u7684\u804C\u4E1A\u3001\u6253\u6CD5\u6216\u6863\u4F4D");let c=Math.floor(i.tick/a.period),h=i.seed??0,d=ce(r,o),f=ye(r,o),u=Bh(h,c,t),m=(Bh(h^8713,c,t)*2-1)*a.error,x=Bh(h,Math.floor(i.tick/49),t)<.5?-1:1,p=Qm(i,r,o),g=u<Math.min(1,a.read*l[2])?p:null,y=eg(i,r,o,a,l,x,g),w=0,b=null,S=Hn(r),M=Math.min(a.period,9),T=r.action?r.action.wind+r.action.recovery-r.action.age:0,_=ne(r,"fire");for(let A of Vn){let R=ne(r,A),U=R.wind+(R.shape==="bolt"?d/((R.speed??15)*Ue):0),k=[];for(let Y=0;Y<a.samples;Y++)k.push(tg(o,U,a.lead*(Y+1)/a.samples));let q=k.at(-1),P=(kh(R)&&g?ye(r,g.from):R.shape==="cross"?f:ye(r,q))+m,F=ce(r,q),z=Ar(i,r,R,A,P,F),B;if(A==="dash"?B=g&&g.left<=a.period+3?62:d>5.3&&d<4.4+_.reach&&_.shape!=="bolt"&&(ne(o,"fire").shape==="bolt"||n==="rush")?6:-1:B=ng(i,r,o,R,z,P,k,g,e,d),s&&s.options++,!(r.stun>M*Ue||r.dash>M*Ue||r.cd[A]>M*Ue)&&!(r.action&&T>M&&(A==="dash"?!Io(r):A!==S))&&!(S==="slash"&&!g&&d>4.3)&&B>w&&(w=B,b={...y,angle:P,distance:F,[A]:!0},A==="dash"&&!g&&(b.x=Math.sin(f),b.z=Math.cos(f)),A==="dash"&&g)){let Y=ye(g.from,r)+x*.78;b.x=Math.sin(Y),b.z=Math.cos(Y)}}return s&&(s.decisions++,s.options++,s.projections+=a.samples*4,s.headings+=a.directions),b??{...y,angle:f+m,distance:d}}function dd(i,t,e,n,s,r){let o=i.actors[t],a=i.actors[1-t];if(!s||i.tick%Wi[e].period===0){let u=ig(i,t,e,n,r);return{...u,bearingOffset:u.angle-ye(o,a),rangeOffset:u.distance-ce(o,a)}}let{x:l,z:c,bearingOffset:h,rangeOffset:d}=s,f={x:l,z:c,bearingOffset:h,rangeOffset:d,angle:ye(o,a)+h,distance:Math.max(0,ce(o,a)+d)};return i.tick%Wi[e].period<9?{...s,...f}:f}function pd(i,t,e=!1,n=["J","K","L","\u7A7A\u683C"]){let[s,r]=i.actors,o=ne(r),a=r.action,l=a?a.wind-a.age:0,c=ne(s,"slash"),h=ne(s,"spell"),d=e?c.name:n[1],f=e?h.name:n[2];if(s.stun)return"";if(t==="block"&&Hn(s)==="spell")return"\u5DF2\u683C\u6321 \xB7 \u73B0\u5728\u6309 "+f+" \u53CD\u51B2";if(t==="flank"&&a&&o.shape==="shield"&&l>0){if(s.action?.key==="spell")return"";if(s.action?.key==="slash"&&s.action.age<s.action.wind)return"\u7A7F\u5F71\u4E2D \xB7 \u7B49\u843D\u70B9\u53D8\u5B9E";if(Ci(r,s)&&ce(r,s)<=h.reach&&!s.cd.spell)return"\u5DF2\u7ECF\u7ED5\u80CC \xB7 \u63A5 "+f;if(!s.cd.slash&&!oi(i,s,r))return"\u5BF9\u65B9\u4E3E\u76FE \xB7 \u6309 "+d+" \u7A7F\u5230\u80CC\u540E"}if(!a||l<=0)return"";if(t==="block"&&o.pierce&&!s.cd.slash)return"\u6B63\u9762\u8FCE\u7BAD \xB7 \u6309 "+d+" \u4E3E\u76FE";if(!ai(r,a,o,s))return"";if(t==="jump"){if(s.action?.key==="slash")return s.action.wind-s.action.age<=l?"\u8FD9\u6B21\u8DF3\u65E9\u4E86 \xB7 \u4F1A\u5148\u843D\u5730":s.action.age+l<yn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u8FD8\u6CA1\u79BB\u5730":"\u4FDD\u6301\u817E\u7A7A \xB7 \u7B49\u843D\u661F\u843D\u4E0B";if(s.cd.slash||s.action)return"";if(l>c.wind)return"\u5148\u7B49\u4E00\u7B49 \xB7 \u843D\u661F\u8FD8\u5728\u84C4\u529B";if(l>yn)return"\u73B0\u5728\u6309 "+d+" \xB7 \u8DF3\u8FC7\u843D\u661F"}return t==="flash"&&!s.cd.dash&&!s.action?"\u671D\u7A7A\u5730\u79FB\u52A8 \xB7 \u6309"+(e?"\u95EA\u73B0":"\u7A7A\u683C")+"\u51FA\u5708":t==="parry"&&!s.cd.slash&&!s.action&&l<=c.wind?"\u73B0\u5728\u6309 "+d+" \xB7 \u67B6\u53CD\u7A81\u523A":""}function md(i,t,e){let[n]=i.actors;if(!t.find(a=>a.type==="hit"&&a.target===0&&a.amount))return"";let r=ne(n,"slash"),o=n.cd.slash?r.cooldown-Math.round(n.cd.slash/Ue):null;return e==="jump"?o!==null&&o<yn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u79BB\u5730\u9700\u8981 "+(yn*Ue).toFixed(2)+" \u79D2":o!==null&&o>=r.wind?"\u8DF3\u65E9\u4E86 \xB7 \u843D\u661F\u524D\u5DF2\u7740\u5730":"\u843D\u661F\u547D\u4E2D \xB7 \u91D1\u5708\u5C55\u5F00\u4E00\u534A\u65F6\u6309\u8DF3\u5288":e==="parry"?o!==null&&o>=r.wind?"\u67B6\u53CD\u592A\u65E9 \xB7 \u9632\u5FA1\u5DF2\u7ED3\u675F":"\u7A81\u523A\u547D\u4E2D \xB7 \u770B\u5230\u76F4\u7EBF\u518D\u67B6\u53CD":e==="flash"?n.cd.dash?"\u95EA\u73B0\u540E\u4ECD\u5728\u5708\u5185 \xB7 \u6362\u4E2A\u65B9\u5411\u907F\u5F00\u63A9\u4F53":"\u843D\u661F\u547D\u4E2D \xB7 \u8BD5\u7740\u5411\u5708\u5916\u95EA\u73B0":e==="block"?o!==null&&o>=r.wind?"\u4E3E\u76FE\u8FC7\u65E9 \xB7 \u7BAD\u5230\u65F6\u5DF2\u6536\u76FE":n.action?.key==="slash"?"\u7BAD\u4ECE\u4FA7\u540E\u65B9\u6253\u5165 \xB7 \u9762\u5411\u5C04\u624B\u4E3E\u76FE":"\u6CA1\u63A5\u4F4F\u7BAD \xB7 \u7B49\u7EFF\u7EBF\u51FA\u73B0\u518D\u4E3E\u76FE":""}var zh={duelist:["#81e9d3","M4 20 19 5m-3 0h3v3M6 13l5 5m-6-2-2 2 3 3 2-2"],breaker:["#ffab7f","m4 20 7-7m-4 0 4 4m-1-5L17 4l3 3-7 8z"],arcanist:["#dec0ff","M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"],ranger:["#c9e787","M5 4c10 1 14 5 15 15M5 4l15 15m-15 1L18 7m-5 0h5v5"],shade:["#ff9db6","M4 7c5-3 11-3 16 0-1 7-4 11-8 13-4-2-7-6-8-13zm3 4 3 1m7-1-3 1"],warden:["#a4cbff","M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6zm0 5v8m-4-4h8"]},gd={duelist:{fire:["\u8D34\u8EAB\u671D\u524D\u5FEB\u65A9\u3002","\u8EAB\u524D\u7684\u77ED\u6247\u9762\u5F88\u5FEB\u4EAE\u8D77\u3002","\u9000\u5230\u6247\u9762\u5916\uFF0C\u6216\u5728\u8FD1\u8EAB\u65F6\u7528\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u67B6\u4F4F\u5200\u5251\u548C\u98DE\u5F39\u3002","\u5251\u58EB\u5468\u8EAB\u4EAE\u8D77\u67B6\u53CD\u7279\u6548\u3002","\u7B49\u67B6\u53CD\u7ED3\u675F\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u5148\u5224\u5B9A\u524D\u65B9\u76F4\u7EBF\uFF0C\u518D\u5411\u524D\u51B2\u3002\u4E5F\u80FD\u51FB\u4E2D\u7A7A\u4E2D\u7684\u5BF9\u624B\u3002","\u76F4\u7EBF\u7A84\u9053\u4EAE\u8D77\uFF0C\u5251\u58EB\u9501\u5B9A\u65B9\u5411\u3002","\u6A2A\u79FB\u79BB\u5F00\u7A84\u9053\u3002\u6B63\u9762\u5E94\u5BF9\u53EF\u4E3E\u76FE\u6216\u67B6\u53CD\u3002"]},breaker:{fire:["\u6A2A\u5411\u6325\u5251\uFF0C\u626B\u8FC7\u9762\u524D\u7684\u4E00\u5927\u7247\u3002","\u524D\u65B9\u5F20\u5F00\u5BBD\u6247\u9762\u3002","\u5F80\u540E\u9000\uFF0C\u8D34\u8EAB\u65F6\u53EF\u4EE5\u7ED5\u80CC\u3002\u8D77\u8DF3\u6216\u67B6\u53CD\u4E5F\u80FD\u907F\u5F00\u3002"],slash:["\u9501\u5B9A\u843D\u70B9\uFF0C\u8DF3\u8FC7\u53BB\u7838\u4E2D\u5708\u5185\u4ECD\u5728\u5730\u4E0A\u7684\u5BF9\u624B\u3002","\u5730\u4E0A\u4EAE\u8D77\u91D1\u5708\uFF0C\u5927\u5251\u58EB\u968F\u540E\u817E\u7A7A\u3002","\u5148\u79BB\u5F00\u91D1\u5708\u3002\u5BF9\u624B\u817E\u7A7A\u540E\uFF0C\u53EF\u7528\u65A5\u73AF\u51FB\u843D\u3002"],spell:["\u84C4\u529B\u540E\u6253\u51FA\u91D1\u8272\u6247\u9762\u3002\u53EA\u6253\u5730\u9762\uFF0C\u53EF\u7A7F\u8FC7\u683C\u6321\u3002","\u91D1\u8272\u6247\u9762\u7684\u4EAE\u8FB9\u5411\u5916\u5C55\u5F00\u3002","\u79BB\u5F00\u6247\u9762\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002\u8D34\u8EAB\u53EF\u7ED5\u5230\u80CC\u540E\u3002"]},arcanist:{fire:["\u6CBF\u7784\u51C6\u65B9\u5411\u53D1\u5C04\u661F\u5F39\uFF0C\u80FD\u6253\u5230\u7A7A\u4E2D\u3002","\u5148\u51FA\u73B0\u7EC6\u957F\u9884\u8B66\u7EBF\uFF0C\u518D\u98DE\u51FA\u4E00\u9897\u661F\u5F39\u3002","\u6A2A\u79FB\u6216\u501F\u63A9\u4F53\u62E6\u4F4F\u661F\u5F39\uFF0C\u67B6\u53CD\u53EF\u628A\u5B83\u5F39\u56DE\u3002"],slash:["\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\u8FF8\u53D1\u5706\u73AF\uFF0C\u63A8\u5F00\u5730\u9762\u654C\u4EBA\u5E76\u51FB\u843D\u7A7A\u4E2D\u654C\u4EBA\u3002","\u6CD5\u5E08\u811A\u8FB9\u4EAE\u8D77\u4E00\u5708\u5149\u3002","\u62C9\u5F00\u8DDD\u79BB\uFF0C\u6216\u5728\u5706\u73AF\u6269\u5F00\u65F6\u95EA\u73B0\u3002\u4E3E\u76FE\u548C\u67B6\u53CD\u90FD\u6321\u4E0D\u4F4F\u3002"],spell:["\u8D77\u624B\u9501\u5B9A\u5730\u9762\uFF0C\u843D\u661F\u8D8A\u8FC7\u63A9\u4F53\u7838\u4E2D\u5708\u5185\u3002","\u91D1\u5708\u51FA\u73B0\u5728\u5730\u4E0A\uFF0C\u76EF\u4F4F\u843D\u70B9\u3002","\u8D76\u5728\u843D\u661F\u524D\u51FA\u5708\u3002\u6765\u4E0D\u53CA\u8D70\u65F6\u7528\u95EA\u73B0\uFF0C\u4E5F\u53EF\u8DF3\u8D77\u6765\u907F\u5F00\u5224\u5B9A\u3002"]},ranger:{fire:["\u5FEB\u901F\u53D1\u5C04\u76F4\u7EBF\u8F7B\u7BAD\uFF0C\u80FD\u6253\u7A7A\u4E2D\u3002","\u6709\u77ED\u6682\u76F4\u7EBF\u9884\u8B66\uFF0C\u968F\u540E\u51FA\u7BAD\u3002","\u6A2A\u79FB\uFF0C\u6216\u8BA9\u63A9\u4F53\u6321\u5728\u4F60\u548C\u5F13\u7BAD\u624B\u4E4B\u95F4\u3002"],slash:["\u5411\u540E\u8DF3\uFF0C\u843D\u5730\u65F6\u671D\u539F\u7784\u51C6\u65B9\u5411\u5C04\u7BAD\u3002","\u540E\u65B9\u51FA\u73B0\u865A\u7EBF\u548C\u843D\u70B9\u5708\u3002","\u79BB\u5F00\u539F\u5148\u7684\u5C04\u7EBF\u3002\u53EF\u4EE5\u7528\u65A5\u73AF\u51FB\u843D\u6B63\u5728\u540E\u8DC3\u7684\u5F13\u7BAD\u624B\u3002"],spell:["\u957F\u8DDD\u79BB\u5C04\u51FB\uFF0C\u7BAD\u53EF\u7A7F\u8FC7\u4E00\u5C42\u63A9\u4F53\u3002","\u51FA\u73B0\u8F83\u957F\u7684\u7EFF\u8272\u76F4\u7EBF\u9884\u8B66\u3002","\u6A2A\u79FB\u79BB\u7EBF\u3002\u53EA\u6709\u4E00\u5C42\u63A9\u4F53\u65F6\uFF0C\u4ECD\u9700\u8981\u8EB2\u7BAD\u6216\u7528\u6B63\u9762\u4E3E\u76FE\u3001\u67B6\u53CD\u3002"]},shade:{fire:["\u8FC5\u901F\u524A\u8FC7\u8EAB\u524D\u4E00\u5C0F\u7247\u6247\u9762\u3002","\u8D34\u8EAB\u65F6\u7559\u5FC3\u523A\u5BA2\u9762\u524D\u7684\u77ED\u6247\u9762\u3002","\u7528\u8EAB\u4F4D\u4FDD\u6301\u8DDD\u79BB\u3002\u8FD1\u8EAB\u4E5F\u53EF\u4EE5\u67B6\u53CD\u3002"],slash:["\u6CBF\u7784\u51C6\u65B9\u5411\u7A7F\u8FC7\u53BB\uFF0C\u843D\u811A\u65F6\u8F6C\u5411\u5BF9\u624B\u3002","\u7EA2\u8272\u843D\u70B9\u5708\u548C\u865A\u7EBF\u6807\u51FA\u7A7F\u5F71\u53BB\u5411\u3002","\u8C03\u6574\u671D\u5411\uFF0C\u522B\u5728\u843D\u70B9\u9644\u8FD1\u7A7A\u6325\u3002\u7A7F\u5F71\u9014\u4E2D\u4ECD\u53EF\u53D7\u4F24\u3002"],spell:["\u8FD1\u8EAB\u51FA\u624B\u3002\u8D77\u624B\u65F6\u4FBF\u5728\u654C\u4EBA\u80CC\u540E\u4E14\u591F\u8FD1\uFF0C\u6216\u547D\u4E2D\u65F6\u5728\u80CC\u540E\uFF0C\u90FD\u6709\u989D\u5916\u4F24\u5BB3\u3002","\u80CC\u523A\u5DF2\u7ECF\u5BF9\u51C6\u80CC\u8EAB\u65F6\uFF0C\u6247\u9762\u4F1A\u6CDB\u7EA2\u3002","\u9762\u5BF9\u523A\u5BA2\u5E76\u79BB\u5F00\u6247\u9762\uFF0C\u6216\u5728\u547D\u4E2D\u65F6\u67B6\u53CD\u3002"]},warden:{fire:["\u5411\u524D\u6325\u9524\uFF0C\u6253\u4E2D\u6247\u9762\u5185\u7684\u5BF9\u624B\u3002","\u76FE\u536B\u8EAB\u524D\u51FA\u73B0\u6247\u9762\u3002","\u5411\u540E\u9000\u6216\u6A2A\u79FB\u7ED5\u80CC\u3002\u5200\u5251\u548C\u9524\u51FB\u90FD\u53EF\u88AB\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u4E3E\u76FE\uFF0C\u62B5\u6321\u6B63\u9762\u5200\u5251\u548C\u98DE\u5F39\u3002","\u6B63\u9762\u4EAE\u8D77\u84DD\u8272\u76FE\u5F27\uFF0C\u6321\u4F4F\u4E4B\u540E\u76FE\u5F27\u53D8\u4EAE\u3002","\u7ED5\u5230\u76FE\u540E\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u6CBF\u76F4\u9053\u51B2\u950B\uFF0C\u628A\u547D\u4E2D\u7684\u654C\u4EBA\u5F80\u524D\u63A8\u3002","\u76FE\u536B\u524D\u65B9\u51FA\u73B0\u76F4\u9053\uFF0C\u6B64\u65F6\u76FE\u4E0D\u518D\u683C\u6321\u3002","\u6A2A\u79FB\u51FA\u76F4\u9053\uFF0C\u9009\u79BB\u5899\u8FDC\u7684\u4E00\u4FA7\u3002\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u4F1A\u88AB\u76FE\u51B2\u6253\u65AD\u3002"]},dash:["\u7ACB\u5373\u6CBF\u79FB\u52A8\u65B9\u5411\u95EA\u73B0\u3002\u6CA1\u6709\u79FB\u52A8\u8F93\u5165\u65F6\uFF0C\u671D\u7784\u51C6\u65B9\u5411\u3002","\u77AC\u79FB\u65F6\u539F\u5730\u7559\u4E0B\u95EA\u73B0\u75D5\u8FF9\u3002","\u7B49\u5BF9\u624B\u73B0\u8EAB\u3001\u95EA\u907F\u7ED3\u675F\u518D\u51FA\u62DB\uFF0C\u6216\u9884\u5224\u5176\u843D\u811A\u70B9\u3002"]},sg=.5,Xi=i=>(i*Ue).toFixed(2)+" \u79D2",Fn=i=>Number(i.toFixed(2))+" \u7C73",Gh=i=>Math.round(2*i*180/Math.PI)+"\xB0",_d=(i,t,e)=>Math.max(t,Math.min(e,i)),Vh=["J","K","L","\u7A7A\u683C"];function rg(i){let{shape:t,wind:e,recovery:n}=i,s=t==="shield"||t==="guard",r=t==="flash",o=t==="bolt",a=i.speed||15,l=o?Math.ceil((i.reach-_n)/(a*Ue)):0,c=e+n,h=Math.max(c,o?e+l:0);return{defense:s,flash:r,bolt:o,speed:a,flight:l,end:h,lock:c}}function og(i,t){let[,e,n,s]=t;switch(i.shape){case"guard":return`\u8FD1\u8EAB\u67B6\u53CD\u81EA\u52A8\u56DE\u51FB ${i.damage} \u70B9\u3002\u5F39\u56DE\u98DE\u5F39\u8FFD\u52A0 7 \u70B9\u3002\u67B6\u53CD\u6210\u529F\u53EF\u9A6C\u4E0A\u7528\u4EFB\u610F\u5DF2\u5C31\u7EEA\u7684\u62DB\u5F0F\u3002`;case"shield":return`\u6321\u4F4F\u540E\u53EF\u4EE5\u7528 ${n} \u63A5\u76FE\u51B2\uFF0C\u683C\u6321\u671F\u95F4\u548C\u6536\u62DB\u671F\u95F4\u90FD\u80FD\u63A5\u3002\u76FE\u53EA\u4FDD\u62A4\u6B63\u9762 ${Gh(i.arc)}\u3002`;case"flash":return"\u95EA\u73B0\u671F\u95F4\u514D\u4F24\uFF0C\u5899\u548C\u63A9\u4F53\u4F1A\u622A\u77ED\u4F4D\u79FB\u3002\u51FA\u62DB\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u53EF\u7528\u95EA\u73B0\u53D6\u6D88\u5269\u4F59\u6536\u62DB\u3002";case"target":return"\u8D77\u624B 0.18 \u79D2\u540E\u79FB\u52A8\u52A0\u5FEB\uFF0C\u843D\u661F\u4ECD\u4F1A\u6253\u5411\u539F\u5148\u9501\u5B9A\u7684\u843D\u70B9\u3002";case"jump":return`\u8D77\u624B ${Xi(yn)} \u65F6\u817E\u7A7A\uFF0C\u76F4\u5230\u843D\u5730\u3002\u7A7A\u4E2D\u80FD\u8EB2\u8FC7\u5730\u9762\u6280\u548C\u4E00\u822C\u6325\u780D\uFF0C\u4ECD\u53EF\u80FD\u88AB\u98DE\u5F39\u3001\u7A81\u523A\u6216\u65A5\u73AF\u51FB\u4E2D\u3002`;case"circle":return"\u51FB\u843D\u7A7A\u4E2D\u7684\u5BF9\u624B\u65F6\u8FFD\u52A0 8 \u70B9\u4F24\u5BB3\uFF0C\u5E76\u6253\u65AD\u5BF9\u65B9\u5F53\u524D\u62DB\u5F0F\u3002";case"cross":return`\u6709\u8D70\u4F4D\u7A7A\u95F4\u65F6\uFF0C\u4F1A\u505C\u5728\u76EE\u6807\u65B9\u5411\u518D\u5F80\u524D ${Fn(i.beyond)} \u7684\u4F4D\u7F6E\u3002\u53D7\u6700\u5927\u8DDD\u79BB\u548C\u63A9\u4F53\u9650\u5236\uFF0C\u9002\u5408\u63A5 ${n} \u80CC\u523A\u3002`;case"bolt":return i.pierce?`\u7A7F\u7B2C\u4E00\u5C42\u63A9\u4F53\u540E\u5C11\u6253 9 \u70B9\uFF0C\u7B2C\u4E8C\u5C42\u4F1A\u62E6\u7BAD\u3002\u524D ${Xi(i.wind/2)} \u53EF\u7528 ${e} \u8DC3\u5C04\u64A4\u62DB\uFF0C\u4E24\u62DB\u90FD\u8FDB\u51B7\u5374\u3002`:i.retreat?`\u6700\u591A\u540E\u8DC3 ${Fn(i.retreat)}\u3002\u817E\u7A7A\u53EF\u8D8A\u8FC7\u5730\u9762\u6280\uFF0C\u843D\u5730\u624D\u4F1A\u51FA\u7BAD\u3002`:"\u98DE\u5F39\u53EF\u88AB\u5251\u58EB\u5F39\u56DE\uFF0C\u4E5F\u80FD\u88AB\u76FE\u536B\u6B63\u9762\u6321\u4F4F\u3002";default:return i.back?"\u80CC\u540E\u6307\u76EE\u6807\u671D\u5411\u7684\u53CD\u65B9\u5411\uFF0C\u4E24\u4FA7\u5404 60\xB0\u3002\u6B63\u9762\u547D\u4E2D\u4ECD\u6709\u57FA\u7840\u4F24\u5BB3\u3002":i.shove?`\u6700\u591A\u63A8\u5F00\u654C\u4EBA ${Fn(i.shove)}\u3002\u628A\u654C\u4EBA\u649E\u5230\u5899\u6216\u63A9\u4F53\u65F6\u8FFD\u52A0 ${i.wall} \u70B9\u4F24\u5BB3\u3002`:i.ground?"\u5730\u9762\u6280\u53EF\u8D8A\u8FC7\u76FE\u548C\u67B6\u53CD\uFF0C\u817E\u7A7A\u548C\u95EA\u73B0\u53EF\u907F\u5F00\u3002":`\u6765\u4E0D\u53CA\u8D70\u51FA\u8303\u56F4\u65F6\uFF0C\u53EF\u4EE5\u7528 ${s} \u95EA\u73B0\u3002\u4E5F\u53EF\u4EE5\u63D0\u524D\u62C9\u5F00\u8DDD\u79BB\u3002`}}function ag(i){let{shape:t,reach:e}=i;switch(t){case"guard":return["\u5468\u8EAB\u67B6\u53CD","\u8FD1\u8EAB\u56DE\u51FB "+Fn(e)];case"shield":return["\u6B63\u9762 "+Gh(i.arc)];case"target":case"jump":return["\u843D\u70B9\u6700\u8FDC "+Fn(i.range),"\u5224\u5B9A\u534A\u5F84 "+Fn(e)];case"arc":return["\u5224\u5B9A\u534A\u5F84 "+Fn(e),"\u6247\u9762 "+Gh(i.arc)];case"line":return["\u5224\u5B9A\u957F "+Fn(e),"\u5224\u5B9A\u5BBD "+Fn(2*i.width),"\u4F4D\u79FB\u6700\u591A "+Fn(i.travel)];case"circle":return["\u5224\u5B9A\u534A\u5F84 "+Fn(e)];case"bolt":return["\u5F39\u5FC3\u6700\u8FDC "+Fn(e),"\u5224\u5B9A\u5BBD "+Fn(2*ri),(i.speed||15)+" \u7C73/\u79D2"];default:return["\u4F4D\u79FB\u6700\u591A "+Fn(e)]}}function lg(i){return i.shape==="shield"||i.shape==="cross"||i.shape==="flash"?["\u2014","\u65E0\u76F4\u63A5\u4F24\u5BB3"]:i.shape==="guard"?[i.damage,"\u8FD1\u8EAB\u56DE\u51FB"]:i.wall?[i.damage+" / "+(i.damage+i.wall),"\u547D\u4E2D / \u649E\u5899"]:i.back?[i.damage+" / "+(i.damage+i.back),"\u6B63\u9762 / \u80CC\u540E"]:i.pierce?[i.damage+" / "+(i.damage-9),"\u547D\u4E2D / \u7A7F\u63A9\u4F53"]:i.shape==="circle"?[i.damage+" / "+(i.damage+8),"\u547D\u4E2D / \u51FB\u843D"]:[i.damage,"\u4F24\u5BB3"]}function xd(i,t){let e=i*Math.cos(t),n=i*Math.sin(t);return`M0 0 L${e} ${-n} A${i} ${i} 0 ${t>Math.PI/2?1:0} 1 ${e} ${n} Z`}var Ir=(i,t,e,n)=>`<circle cx="${i}" cy="${t}" r="${e}" class="${n}" />`,Bo=(i,t)=>`<line x1="${i}" x2="${t}" y1="0" y2="0" class="gb-route"/>${Ir(t,0,.34,"gb-waypoint")}`,cg=()=>'<circle r="7" class="gb-pawn-halo"/><path d="M8 0 -4-5 -2 0 -4 5Z" class="gb-pawn"/>',hg=(i,t,e)=>`<g transform="translate(${i} ${t})"><g class="gb-example ${e?"gb-in":"gb-out"}">
    <circle r="7"/><path d="${e?"m-3 0 2 2 4-4":"m-2.5-2.5 5 5m0-5-5 5"}"/>
  </g></g>`;function ug(i){let{shape:t,reach:e,range:n,arc:s,retreat:r,travel:o,ground:a,pierce:l,width:c}=i,h=0,d=e,f=3.35,u="",m="",x="",p=[];switch(t){case"arc":u=`<path d="${xd(e,s)}" class="gb-area"/>`,f=Math.max(f,e+.65),p=[[e*.62,.42],[e*.5,e*Math.sin(s)+.48]];break;case"line":u=`<rect x="0" y="${-c}" width="${e}" height="${2*c}" class="gb-area"/>`,m=Bo(.4,o),p=[[e*.77,c*.38],[e*.77,c+.68]];break;case"bolt":{let g=-(r??0);u=`<rect x="${g+_n-ri}" y="${-ri}" width="${e-_n+2*ri}"
        height="${2*ri}" rx="${ri}" class="gb-area"/>`,r&&(m=Bo(0,g)),l&&(x=Ir(6,0,1.05,"gb-cover")+'<path d="M5.45 .45l.76-.63m-.24 .63 .66-.89" class="gb-axis"/>'),p=[[g+e*.64,ri*.3],[g+e*.64,1.78]],h=g,d=g+e;break}case"circle":u=Ir(0,0,e,"gb-area"),h=-e,f=e+1.24,p=[[e*.65,.55],[e*.6,-(e+.15)]];break;case"target":case"jump":u=Ir(n,0,e,"gb-area"),m=Bo(0,n),p=[[n+e*.36,.48],[n+e*.36,e+.57]],d=n+e,f=Math.max(f,e+1.4);break;case"guard":u=Ir(0,0,e,"gb-area"),h=-e,f=e+1.15,p=[[e*.52,.43],[e+.62,.5]];break;case"shield":{let g=e+.9;u=`<path d="${xd(g,s)}" class="gb-area"/>`,d=g+.9,p=[[g*.73,.1],[-1.4,-1.5]];break}case"cross":m=Bo(0,e),x=Ir(e-i.beyond,0,.42,"gb-dummy");break;case"flash":m=Bo(0,e);break}return{start:h,end:d,vertical:f,area:u,movement:m,landmark:x,sample:p,ground:a}}function fg(i,t){let{start:e,end:n,vertical:s,area:r,movement:o,landmark:a,sample:l,ground:c}=ug(i),h=Math.max(1.7,(n-e)*.115),d=Math.min(516/(n-e+h*2),209/(2*s)),f=280-(e+n)*d/2,u=d<22?5:1,m=126;t.innerHTML=`
    <defs>
      <pattern id="gb-grid" x="${f}" y="${m}" width="${d}" height="${d}" patternUnits="userSpaceOnUse">
        <path d="M${d} 0H0V${d}"/>
      </pattern>
      <pattern id="gb-hatch" width=".34" height=".34" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <path d="M0 0V.34"/>
      </pattern>
    </defs>
    <rect width="560" height="260" fill="url(#gb-grid)"/>
    <path d="M8 ${m}H552 M${f} 16V237" class="gb-axis"/>
    <g transform="translate(${f} ${m}) scale(${d})">
      <g class="gb-area-group ${c?"gb-ground":""}">${r}</g>
      ${o}
      ${a}
      ${l.map(([x,p],g)=>hg(x,p,g===0)).join("")}
    </g>
    <g class="gb-ruler-labels" aria-hidden="true">
      <path d="M24 230v8m0-4h${d*u}m0-4v8" class="gb-ruler"/>
      <text x="24" y="223" class="gb-distance">${u} \u7C73</text>
      <path d="M472 234h62m-7-4 7 4-7 4" class="gb-ruler"/>
      <text x="472" y="223" class="gb-distance">\u7784\u51C6\u65B9\u5411</text>
    </g>
    <circle cx="${f}" cy="${m}" r="4.5" class="gb-origin"/>
    <g class="gb-caster">${cg()}</g>
    <g class="gb-shot">
      <path d="M-21 0H0" class="gb-trail"/>
      <circle r="4.5"/>
    </g>`;for(let x of t.querySelectorAll(".gb-example"))x.setAttribute("transform",`scale(${1/d})`);return{scale:d,shift:f,origin:m,zone:t.querySelector(".gb-area-group"),caster:t.querySelector(".gb-caster"),shot:t.querySelector(".gb-shot")}}function dg(i,t,e){let{shape:n,wind:s,reach:r,range:o,travel:a,retreat:l,recovery:c}=i,{defense:h,flash:d,bolt:f,flight:u,speed:m,lock:x}=t,p=(n==="jump"||l)&&e>=yn&&e<s,g=_d((e-yn+1)/Math.max(1,s-yn+1),0,1),y=f&&e>=s&&e<s+u,w=0;d&&(w=r),l&&(w=-l*g),n==="jump"&&(w=o*g),n==="cross"&&e>=s&&(w=r),a&&e>=s&&(w=a);let b=e>=x?"\u52A8\u4F5C\u7ED3\u675F":"\u6536\u62DB",S=b;return h?S=e<s?n==="shield"?"\u4E3E\u76FE\u751F\u6548":"\u67B6\u53CD\u751F\u6548":b:d?S=e<c?"\u95EA\u73B0\u514D\u4F24":"\u95EA\u73B0\u7ED3\u675F":p?S="\u817E\u7A7A":e<s?S="\u8D77\u624B":y?S=e===s?"\u53D1\u5C04":"\u98DE\u5F39\u5728\u9014":e===s&&(S=n==="cross"?"\u7A7F\u5F71\u5230\u8FBE":"\u653B\u51FB\u5224\u5B9A"),{x:w,airborne:p,turn:n==="cross"&&e>=s,projectile:y,shot:w+Math.min(r,_n+(1+e-s)*m*Ue),active:h?e<s:d?e<c:f?y:e===s,after:h?e>=s:e>s&&!y,label:S}}function pg(i){return i.shape==="guard"?"\u5708\u5185\u67B6\u53CD\u53EF\u56DE\u51FB \xB7 \u5708\u5916\u4ECD\u53EF\u6321\u62DB":i.shape==="shield"?"\u793A\u610F\u6B63\u9762\u683C\u6321\u89D2\u5EA6 \xB7 \u4FA7\u540E\u65B9\u9732\u7A7A":i.shape==="cross"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5706\u70B9\u4E3A\u793A\u4F8B\u5BF9\u624B":i.shape==="flash"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5B9E\u70B9\u4E3A\u8D77\u6B65\u4F4D\u7F6E":"\u4FEF\u89C6\u793A\u610F \xB7 \u2713 \u8303\u56F4\u5185 \xB7 \xD7 \u8303\u56F4\u5916"}var ol;function yd(){if(ol)return ol;let i=document.createElement("dialog");i.className="guild-book",i.setAttribute("aria-labelledby","gb-title"),i.innerHTML=`
    <div class="gb-shell">
      <div class="gb-header">
        <h2 id="gb-title">\u804C\u4E1A\u62DB\u5F0F</h2>
        <button type="button" class="gb-close" aria-label="\u5173\u95ED\u804C\u4E1A\u62DB\u5F0F">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      <div class="gb-classes" role="tablist" aria-label="\u804C\u4E1A">
        ${Object.entries(Se).map(([M,T])=>`
          <button type="button" data-kind="${M}" id="gb-kind-${M}" role="tab" aria-controls="gb-profession" style="--gb-kind:${zh[M][0]}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${zh[M][1]}"/></svg>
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
    </div>`,document.body.append(i);let t=M=>i.querySelector(M),e=t(".gb-play"),n=t("input"),s=t(".gb-classes"),r=t(".gb-skills"),o,a,l,c,h,d=Vh,f=0,u=0,m=0,x=0,p=!1;function g(M){f=_d(M,0,c.end),n.value=f;let T=dg(l,c,f);t(".gb-figure-state").textContent=T.label,t(".gb-counter").textContent=Xi(f),n.setAttribute("aria-valuetext",Xi(f)+"\uFF0C"+T.label),h.zone.classList.toggle("gb-active",T.active),h.zone.classList.toggle("gb-after",T.after),h.caster.classList.toggle("gb-airborne",!!T.airborne),h.caster.setAttribute("transform",`translate(${h.shift+T.x*h.scale} ${h.origin})${T.turn?" rotate(180)":""}`),h.shot.classList.toggle("gb-flying",T.projectile),h.shot.setAttribute("transform",`translate(${h.shift+T.shot*h.scale} ${h.origin})`)}function y(){cancelAnimationFrame(u),u=0,e.textContent=f>=c?.end?"\u21BB \u91CD\u64AD":"\u25B6 \u6162\u653E"}function w(M){if(!i.open){y();return}m||(m=M);let T=x+Math.floor((M-m)*sg/(Ue*1e3));if(T>c.end){y();return}T!==f&&g(T),u=requestAnimationFrame(w)}function b(M,T,_){y(),o=Object.hasOwn(Se,M)?M:"duelist",a=Vn.includes(T)?T:"spell",l=Se[o].skills[a],c=rg(l),i.style.setProperty("--gb-accent",zh[o][0]);for(let B of s.children){let Y=B.dataset.kind===o;B.setAttribute("aria-selected",String(Y)),B.tabIndex=Y?0:-1}if(t("#gb-profession").setAttribute("aria-labelledby","gb-kind-"+o),r.childElementCount===0)for(let B of Vn){let Y=document.createElement("button");Y.type="button",Y.id="gb-skill-"+B,Y.dataset.key=B,Y.setAttribute("role","tab"),Y.setAttribute("aria-controls","gb-detail"),Y.innerHTML="<kbd></kbd><span></span>",r.append(Y)}for(let[B,Y]of[...r.children].entries()){let j=Vn[B]===a;Y.setAttribute("aria-selected",String(j)),Y.tabIndex=j?0:-1,Y.firstElementChild.textContent=d[B],Y.lastElementChild.textContent=Se[o].skills[Vn[B]].name}t("#gb-detail").setAttribute("aria-labelledby","gb-skill-"+a),t(".gb-name kbd").textContent=d[Vn.indexOf(a)],t(".gb-name h3").textContent=l.name;let[A,R,U]=a==="dash"?gd.dash:gd[o][a];t(".gb-intent").textContent=A,t(".gb-tell p").textContent=R,t(".gb-answer p").textContent=U,t(".gb-interactions").textContent=og(l,d),t(".gb-figure-legend").textContent=pg(l),t(".gb-measures").innerHTML=ag(l).map(B=>`<span>${B}</span>`).join("");let k=c.defense?[Xi(l.wind),"\u7ACB\u5373\u751F\u6548"]:c.flash?[Xi(l.recovery),"\u7ACB\u5373\u514D\u4F24"]:[Xi(l.wind),c.bolt?"\u6309\u4E0B\u5230\u51FA\u5F39":"\u6309\u4E0B\u5230\u5224\u5B9A"],q=[lg(l),k,[Xi(l.cooldown),"\u51B7\u5374"]];c.flash||q.splice(2,0,[Xi(l.recovery),"\u6536\u62DB"]),t(".gb-stats").innerHTML=q.map(([B,Y])=>`<div><strong>${B}</strong><span>${Y}</span></div>`).join(""),h=fg(l,t(".gb-map")),n.max=c.end;let P=100*l.wind/c.end,F=100*l.recovery/c.end,z=c.flash?[100,0,0]:[P,F,Math.max(0,100-P-F)];t(".gb-segments").style.gridTemplateColumns=z.map(B=>B+"%").join(" "),t(".gb-segments").innerHTML=`<i class="${c.defense||c.flash?"gb-window":"gb-wind"}"></i><i class="gb-recovery"></i><i class="gb-flight"></i>`,p=!0,g(l.wind&&!c.defense?l.wind:0),y(),_&&t(_)?.focus()}function S(M,T,_){M.addEventListener("click",A=>{let R=A.target.closest(T);R&&_(R)}),M.addEventListener("keydown",A=>{let R={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:0,End:0};if(!Object.hasOwn(R,A.key))return;let U=[...M.querySelectorAll(T)],k=U.indexOf(A.target);if(k<0)return;A.preventDefault();let q=(k+R[A.key]+U.length)%U.length;_(U[A.key==="Home"?0:A.key==="End"?U.length-1:q])})}return S(s,"[data-kind]",M=>b(M.dataset.kind,a,"#"+M.id)),S(r,"[data-key]",M=>b(o,M.dataset.key,"#"+M.id)),t(".gb-close").onclick=()=>i.close(),e.onclick=()=>{if(u){y();return}(f>=c.end||p)&&g(0),p=!1,e.textContent="\u2161 \u6682\u505C",x=f,m=0,u=requestAnimationFrame(w)},n.oninput=()=>{p=!1,g(Number(n.value)),y()},i.addEventListener("keydown",M=>M.stopPropagation()),i.addEventListener("keyup",M=>M.stopPropagation()),i.addEventListener("cancel",y),i.addEventListener("close",y),ol={open(M,T="spell",_=Vh){d=Vh.map((A,R)=>_?.[R]||A),b(M,T),i.open||i.showModal(),i.scrollTop=0,t("#gb-kind-"+o).focus({preventScroll:!0})}},ol}var Ks=i=>(i*Ue).toFixed(2)+"s",Pr=i=>i.shape==="guard"||i.shape==="shield",vd=i=>i.shape==="bolt"?"\u53D1\u5C04":i.shape==="cross"?"\u6362\u4F4D":i.shape==="jump"?"\u843D\u5730":"\u751F\u6548";function Md(i){if(i.stun)return{label:"\u786C\u76F4",time:i.stun.toFixed(2)+"s",state:"stun",fraction:0};if(i.dash)return{label:"\u95EA\u73B0 \xB7 \u907F\u4F24",time:i.dash.toFixed(2)+"s",state:"active",fraction:i.dash/(ne(i,"dash").recovery*Ue)};let t=i.action,e=ne(i);if(!e)return null;let n=t.wind-t.age,s=Hn(i);return n===0&&!Pr(e)?{label:e.name+" \xB7 "+vd(e),state:"active",time:"\u6B64\u523B",fraction:1}:n<=0?s==="spell"?{label:"\u53EF\u63A5\u76FE\u51B2",time:Ks(n+t.recovery),state:"chain",fraction:(n+t.recovery)/t.recovery}:{label:Io(i)?"\u6536\u62DB \xB7 \u53EF\u95EA\u73B0":"\u6536\u62DB",time:Ks(n+t.recovery),state:"recover",fraction:(n+t.recovery)/t.recovery}:Pr(e)?{label:s==="spell"?"\u683C\u6321 \xB7 \u53EF\u63A5\u76FE\u51B2":e.name+" \xB7 \u9632\u5FA1\u4E2D",time:Ks(n),state:s?"chain":"active",fraction:n/t.wind}:{label:e.name+" \xB7 "+(s?"\u53EF\u64A4\u62DB":i.height?"\u817E\u7A7A":vd(e)),time:Ks(n),state:s?"chain":"wind",fraction:t.age/t.wind}}function ll(i,t,e,n,s=!0){let r=i.actors[1-t.seat],o=ne(t,e),a=s?n?.angle??ye(t,r):t.action.angle,l=s?Ar(i,t,o,e,a,n?.distance??ce(t,r)):t.action,c=o.retreat?l.landing:t,h=l.target??c,d={q:l,m:o,center:h,origin:c,preview:s,length:o.reach,landing:l.landing};if(o.shape==="flash"){let f=n?.x||n?.z?Math.atan2(n.x,n.z):a;d.landing=En(i,t,f,o.reach),d.note="\u79FB\u52A8 "+ce(t,d.landing).toFixed(1)+" \u7C73 \xB7 \u907F\u4F24 "+Ks(o.recovery)}else if(o.shape==="cross")d.note="\u843D\u70B9 "+ce(t,l.landing).toFixed(1)+" \u7C73 \xB7 \u9014\u4E2D\u53EF\u88AB\u547D\u4E2D";else if(o.shape==="bolt"){let f=Ro(i,c,a,o),u=Ro(i,c,a,o,r);d.length=f.length,d.pierce=f.penetrated,d.wall=f.end?.cover!=null,d.inZone=u.end?.actor===r.seat;let m=Math.max(0,l.wind-l.age)+u.steps;d.note=d.inZone?(u.penetrated?"\u7A7F\u900F\u540E ":"\u9884\u8BA1 ")+Ks(m)+" \u89E6\u53CA\u76EE\u6807":d.wall?"\u63A9\u4F53\u622A\u65AD":"\u504F\u79BB\u76EE\u6807"}else if(Pr(o))d.note=o.shape==="guard"?"\u67B6\u53CD \xB7 \u8FD1\u8EAB\u8FD8\u51FB\u5708":"\u6B63\u9762\u9632\u5FA1 \xB7 \u84DD\u5F27\u5916\u4E0D\u683C\u6321";else{let f=ai(t,l,o,r),u=f&&!l.target&&oi(i,t,r);d.inZone=f&&!u,d.note=u?"\u63A9\u4F53\u963B\u6321":f?o.back&&Ci(r,t)?"\u80CC\u8EAB \xB7 \u53EF\u8FFD\u52A0\u4F24\u5BB3":"\u76EE\u6807\u5728\u8303\u56F4\u5185":ce(h,r)>o.reach?"\u8D85\u51FA\u8303\u56F4":"\u504F\u79BB\u65B9\u5411",o.travel&&(d.landing=En(i,t,a,o.travel),d.inZone&&o.shove&&(d.pushed=En(i,r,ye(t,r),o.shove),d.slam=ce(r,d.pushed)<o.shove-.025,d.landing=En(i,t,a,Math.min(o.travel,Math.max(0,ce(t,d.pushed)-1.12))),d.slam&&(d.note="\u9884\u8BA1\u649E\u5899 \xB7 \u8FFD\u52A0 "+o.wall)))}return d.inZone&&(r.height&&!o.air&&(d.note="\u5BF9\u624B\u817E\u7A7A"),!o.ground&&o.shape!=="circle"&&Gn(r,ye(r,c))&&(d.note="\u6B63\u9762\u6709\u76FE")),d}function al(i,t,e,n,s,r=!0){let[o,a]=t(e.x,.06,e.z),[l,c]=t(n.x,.06,n.z);i.save(),i.strokeStyle=s,i.lineWidth=2.8,r&&i.setLineDash([9,7]),i.beginPath(),i.moveTo(o,a),i.lineTo(l,c),i.stroke(),i.setLineDash([]),i.translate(l,c),i.rotate(Math.atan2(c-a,l-o)),i.beginPath(),i.moveTo(-12,-6),i.lineTo(0,0),i.lineTo(-12,6),i.stroke(),i.restore()}function mg(i,t,e,n,s){let r=n.reach+(n.width??0);if(!t.obstacles.some(a=>a.hp&&ce(a,e)<=r+a.r))return;let o=[];for(let a=0;a<80;a++)o.push(a*Math.PI/40);for(let a of t.obstacles)if(a.hp){let l=Math.asin(Math.min(1,a.r/ce(e,a)));for(let c of[-1,1]){let h=s-ye(e,a)+c*l;for(let d of[-1e-4,1e-4])o.push((h+d+Math.PI*4)%(Math.PI*2))}}i.beginPath();for(let a of o.sort((l,c)=>l-c)){let l=el(t,e,s-a,r+.06);i.lineTo(Math.cos(a)*l,Math.sin(a)*l)}i.closePath(),i.clip()}function Hh(i,t,e,n,s,r){let{m:o,q:a,center:l,preview:c,landing:h}=e,[d,f]=s(l.x,.04,l.z),u=s(l.x+1,.04,l.z)[0]-d,m=s(l.x,.04,l.z+1)[1]-f,x=c?"#97e5ff":Pr(o)?"#88d6ff":o.ground?"#ffbf5b":o.pierce?"#86ffc4":a.flank?"#ff6d9c":t.seat?"#ff816e":"#73f5ff",p=c?0:a.age/a.wind;n.save();let[g,y]=s(-Qe[0],.04,-Qe[1]),[w,b]=s(Qe[0],.04,Qe[1]);if(n.beginPath(),n.rect(g,y,w-g,b-y),n.clip(),h){let T=o.shape==="cross"?"#ff6994":x;al(n,s,t,h,T);let[_,A]=s(h.x,.04,h.z);n.beginPath(),n.ellipse(_,A,u*.48,m*.48,0,0,Math.PI*2),n.strokeStyle=T,n.lineWidth=2.6,n.stroke(),o.shape==="cross"&&!c&&(n.beginPath(),n.ellipse(_,A,u*.64,m*.64,0,-Math.PI/2,(p*2-.5)*Math.PI),n.lineWidth=5,n.strokeStyle="#fff1db",n.stroke())}if(o.shape==="cross"||o.shape==="flash"){n.restore();return}o.shape==="jump"&&al(n,s,t,l,x),e.pushed&&al(n,s,i.actors[1-t.seat],e.pushed,e.slam?"#ffe785":"#c4ddff"),n.translate(d,f),n.scale(u,m),n.rotate(Math.PI/2-a.angle);let S=new Path2D,M=e.length;if(o.shape==="arc"||o.shape==="shield")S.moveTo(0,0),S.arc(0,0,M,-o.arc,o.arc),S.closePath();else if(o.shape==="line"||o.shape==="bolt"){let T=o.width??ri;o.shape==="bolt"&&!e.wall?(S.moveTo(_n,-T),S.lineTo(M,-T),S.arc(M,0,T,-Math.PI/2,Math.PI/2),S.lineTo(_n,T),S.arc(_n,0,T,Math.PI/2,3*Math.PI/2),S.closePath()):S.rect(0,-T,M,T*2)}else S.arc(0,0,M,0,Math.PI*2);if(!a.target&&!Pr(o)&&o.shape!=="bolt"&&mg(n,i,l,o,a.angle),n.fillStyle=x,n.globalAlpha=c?.085:o.shape==="bolt"?.055:.09+.08*p,n.fill(S),n.globalAlpha=c?.72:.94,n.lineWidth=2.4/u,n.strokeStyle=x,(c||o.shape==="bolt")&&n.setLineDash([.16,.12]),n.stroke(S),n.setLineDash([]),o.ground){n.save(),n.clip(S),n.globalAlpha=.28,n.lineWidth=.036,n.beginPath();for(let T=-2*M;T<2*M;T+=.56){let _=t.seat?-1:1;n.moveTo(T-M*_,-M),n.lineTo(T+M*_,M)}n.stroke(),n.restore()}if(o.shape==="bolt"){let T=e.pierce?e.pierce.t+_n:M;n.lineWidth=.055,n.beginPath(),n.moveTo(0,0),n.lineTo(T,0),n.stroke(),e.pierce&&(n.setLineDash([.25,.15]),n.beginPath(),n.moveTo(T,0),n.lineTo(M,0),n.stroke(),n.setLineDash([])),e.wall&&(n.strokeStyle="#ff9576",n.lineWidth=.1,n.beginPath(),n.moveTo(M,-.4),n.lineTo(M,.4),n.stroke())}if(!c)if(n.strokeStyle=Hn(t)?"#ffdd78":"#fff8dc",n.globalAlpha=.95,Pr(o)){let T=o.arc??Math.PI;n.beginPath(),n.arc(0,0,M,-T,T-2*T*p),n.lineWidth=.1,n.stroke()}else if(o.shape==="bolt"||o.shape==="line"){let T=o.width??ri;n.beginPath(),n.moveTo(M*p,-T),n.lineTo(M*p,T),n.lineWidth=.075,n.stroke()}else p>0&&(n.scale(p,p),n.lineWidth=.067/p,n.stroke(S));if(n.restore(),!c&&o.ground){let T=t.seat?"#ff9276":"#85fff5",_=(t.seat?"P2 ":"P1 ")+o.name,A=Math.max(70,Math.min(n.canvas.width-70,d+(t.seat?1:-1)*Math.min(118,u*M*.68))),R=Math.max(140,Math.min(n.canvas.height-108,f+m*M*.68));n.save(),n.fillStyle="#08161fe8",n.fillRect(A-52,R-16,104,32),n.fillStyle=T,n.fillRect(A-52,R+14,104*(1-p),3),r(_,A,R+6,18,T),n.restore()}if(!c&&e.inZone&&a.wind>=13){let T=i.actors[1-t.seat];if(T.dash||T.height&&!o.air||!o.ground&&o.shape!=="circle"&&(T.guard||Gn(T,ye(T,e.origin))))return;let A=i.actors[1-t.seat],[R,U]=s(A.x,.05,A.z);n.save(),n.strokeStyle="#fff5df",n.fillStyle="#ff644d",n.lineWidth=2,n.beginPath(),n.arc(R+u*.92,U,12,0,2*Math.PI),n.fill(),n.stroke(),n.restore(),r("!",R+u*.92,U+7,18,"#fff")}}function gg(i,t){let e=i.actors[1-t.seat],n=Math.atan2(t.vx,t.vz),s=Math.hypot(t.vx,t.vz),r=qs(i,t,n,Math.min(t.remaining,s*.65),t.r,t.pierce,t.passed,e);if(r.end?.actor==null)return null;let o=di(t,n,r.length),a=Math.max(1,Math.ceil(r.length/(Ue*s))),l=e.dash>0||e.guard>0||Gn(e,n+Math.PI);return{at:o,ticks:a,defended:l}}function xg(i,t,e,n){for(let s of i.shots){let r=gg(i,s);if(!r||r.ticks<3)continue;let[o,a]=e(s.x,1,s.z),[l,c]=e(r.at.x,1,r.at.z),h=r.defended?"#9ddaff":"#ffca87";t.save(),t.beginPath(),t.moveTo(o,a),t.lineTo(l,c),t.setLineDash([8,9]),t.strokeStyle=h,t.lineWidth=2,t.stroke(),t.beginPath(),t.setLineDash([]),t.arc(l,c,6,0,Math.PI*2),t.stroke(),r.ticks>=8&&n("\u7EA6 "+Ks(r.ticks),(o+l)/2,(a+c)/2-14,17,h),t.restore()}}function bd(i,t,e,n,s){xg(i,t,e,n),s&&!i.actors[0].action&&!i.actors[0].dash&&Hh(i,i.actors[0],s,t,e,n);for(let r of i.actors){let o=r.action;if(o&&o.age<o.wind)Hh(i,r,ll(i,r,o.key,null,!1),t,e,n);else if(o&&o.age===o.wind){let a=i.events.find(l=>l.seat===r.seat&&l.type==="swing");if(a){let l={...r,x:a.x,z:a.z},c=ll(i,l,o.key,null,!1);Hh(i,l,{...c,inZone:!1,landing:null,pushed:null},t,e,n)}}r.dash&&r.departure&&al(t,e,r.departure,r,r.seat?"#ff816e":"#73f5ff")}}var Sd="arena.kazekiri.display.v1",ko=[["shadows","\u573A\u666F\u9634\u5F71"],["particles","\u88C5\u9970\u7C92\u5B50"],["trails","\u88C5\u9970\u62D6\u5C3E"],["shake","\u955C\u5934\u9707\u52A8"],["seals","\u88C5\u9970\u6CD5\u9635"]],Wh={low:{label:"\u8F7B\u91CF",detail:"\u4F4E\u5206\u8FA8\u7387",enabled:[]},medium:{label:"\u5747\u8861",detail:"\u4E2D\u7B49\u5206\u8FA8\u7387",enabled:["particles","trails","seals"]},high:{label:"\u9AD8\u753B\u8D28",detail:"\u9AD8\u5206\u8FA8\u7387",enabled:ko.map(([i])=>i)}};function wd(i){let t=matchMedia("(prefers-reduced-motion: reduce)"),e=m=>{let x={tier:m};for(let[p]of ko)x[p]=Wh[m].enabled.includes(p);return t.matches&&(x.shake=!1,x.trails=!1),x},n;try{n=JSON.parse(localStorage.getItem(Sd))}catch{}let s=typeof n?.tier=="string"&&Object.hasOwn(Wh,n.tier)?n.tier:"high",r={};for(let[m]of ko)typeof n?.effects?.[m]=="boolean"&&(r[m]=n.effects[m]);let o=document.createElement("dialog");o.id="display-settings",o.setAttribute("aria-labelledby","display-settings-title"),o.setAttribute("aria-describedby","display-settings-note"),o.innerHTML=`
    <div class="display-heading">
      <h2 id="display-settings-title">\u753B\u8D28\u8BBE\u7F6E</h2>
      <button type="button" class="display-close" aria-label="\u5173\u95ED\u753B\u8D28\u8BBE\u7F6E" autofocus>\xD7</button>
    </div>
    <div class="display-options">
      <fieldset class="display-presets">
        <legend>\u753B\u8D28\u9884\u8BBE <span class="display-custom" hidden>\u5DF2\u5FAE\u8C03</span></legend>
        ${Object.entries(Wh).map(([m,{label:x,detail:p}])=>`
            <label class="display-preset">
              <input type="radio" name="display-tier" value="${m}" />
              <span class="display-preset-mark" aria-hidden="true"></span>
              <b>${x}</b><span class="display-detail">${p}</span>
            </label>`).join("")}
      </fieldset>
      <fieldset class="display-effects">
        <legend>\u7279\u6548</legend>
        ${ko.map(([m,x])=>`
            <label class="display-effect">
              <span>${x}</span>
              <input type="checkbox" role="switch" name="${m}" />
              <span class="display-switch" aria-hidden="true"></span>
            </label>`).join("")}
      </fieldset>
    </div>
    <p id="display-settings-note">\u51FA\u62DB\u8303\u56F4\u3001\u5F39\u9053\u548C\u547D\u4E2D\u63D0\u793A\u59CB\u7EC8\u53EF\u89C1\u3002</p>
  `;let a=o.querySelectorAll(".display-preset input"),l=o.querySelectorAll(".display-effect input"),c=o.querySelector(".display-custom");function h(){let m=e(s),x={...m,...r};for(let p of a)p.checked=p.value===x.tier;for(let p of l)p.checked=x[p.name];c.hidden=ko.every(([p])=>m[p]===x[p]),i(x)}function d(){try{localStorage.setItem(Sd,JSON.stringify({tier:s,effects:r}))}catch{}h()}for(let m of a)m.addEventListener("click",()=>{s=m.value,r={},d()});for(let m of l)m.addEventListener("change",()=>{let x=m.name;m.checked===e(s)[x]?delete r[x]:r[x]=m.checked,d()});o.querySelector(".display-close").addEventListener("click",()=>o.close());let f=m=>{if(m.target!==o)return!1;let{left:x,right:p,top:g,bottom:y}=o.getBoundingClientRect(),{clientX:w,clientY:b}=m;return w<x||w>p||b<g||b>y},u=!1;return o.addEventListener("pointerdown",m=>{u=f(m)}),o.addEventListener("click",m=>{u&&f(m)&&o.close(),u=!1}),o.addEventListener("keydown",m=>m.stopPropagation()),t.addEventListener("change",h),document.body.append(o),h(),{open(){o.open||o.showModal()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var i0=0,Eu=1,s0=2;var ar=1,r0=2,ao=3,Oi=0,Pn=1,Ie=2,Bi=0,ki=1,jn=2,Cu=3,Ru=4,o0=5;var lr=100,a0=101,l0=102,c0=103,h0=104,u0=200,f0=201,d0=202,p0=203,Iu=204,Pu=205,m0=206,g0=207,x0=208,_0=209,y0=210,v0=211,M0=212,b0=213,S0=214,Dl=0,Ul=1,Nl=2,Zr=3,Fl=4,Ol=5,Bl=6,kl=7,Lu=0,w0=1,T0=2,vi=0,Du=1,Uu=2,Nu=3,Fu=4,Ou=5,Bu=6,ku=7;var zu=300,Is=301,cr=302,mc=303,gc=304,Aa=306,zl=1e3,Ii=1001,Vl=1002,hn=1003,A0=1004;var Ea=1005;var fn=1006,xc=1007;var Ps=1008;var kn=1009,Vu=1010,Gu=1011,lo=1012,_c=1013,Mi=1014,ci=1015,bi=1016,yc=1017,vc=1018,co=1020,Hu=35902,Wu=35899,Xu=1021,qu=1022,hi=1023,Li=1026,Ls=1027,Mc=1028,bc=1029,Ds=1030,Sc=1031;var wc=1033,Ca=33776,Ra=33777,Ia=33778,Pa=33779,Tc=35840,Ac=35841,Ec=35842,Cc=35843,Rc=36196,Ic=37492,Pc=37496,Lc=37488,Dc=37489,La=37490,Uc=37491,Nc=37808,Fc=37809,Oc=37810,Bc=37811,kc=37812,zc=37813,Vc=37814,Gc=37815,Hc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,$c=36492,Jc=36494,Kc=36495,jc=36283,Qc=36284,Da=36285,th=36286;var Ko=2300,Gl=2301,Pl=2302,mu=2303,gu=2400,xu=2401,_u=2402;var E0=3200;var eh=0,C0=1,Qi="",un="srgb",jo="srgb-linear",Qo="linear",we="srgb";var Ll=7680;var R0=519,I0=512,P0=513,L0=514,nh=515,D0=516,U0=517,ih=518,N0=519,F0=35044,Si=35048;var Yu="300 es",xi=2e3,$r=2001;function _g(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function O0(){let i=ta("canvas");return i.style.display="block",i}var Td={},Jr=null;function Zu(...i){let t="THREE."+i.shift();Jr?Jr("log",t,...i):console.log(t,...i)}function B0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=B0(i);let t="THREE."+i.shift();if(Jr)Jr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=B0(i);let t="THREE."+i.shift();if(Jr)Jr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function nr(...i){let t=i.join(" ");t in Td||(Td[t]=!0,Qt(...i))}function k0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var z0={[Dl]:Ul,[Nl]:Bl,[Fl]:kl,[Zr]:Ol,[Ul]:Dl,[Bl]:Nl,[kl]:Fl,[Ol]:Zr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ad=1234567,Yo=Math.PI/180,Kr=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function $u(i,t){return(i%t+t)%t}function vg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Mg(i,t,e){return i!==t?(e-i)/(t-i):0}function Zo(i,t,e){return(1-e)*i+e*t}function bg(i,t,e,n){return Zo(i,t,1-Math.exp(-e*n))}function Sg(i,t=1){return t-Math.abs($u(i,t*2)-t)}function wg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ag(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Eg(i,t){return i+Math.random()*(t-i)}function Cg(i){return i*(.5-Math.random())}function Rg(i){i!==void 0&&(Ad=i);let t=Ad+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ig(i){return i*Yo}function Pg(i){return i*Kr}function Lg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ug(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ng(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*u,a*h,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ho={DEG2RAD:Yo,RAD2DEG:Kr,generateUUID:hr,clamp:he,euclideanModulo:$u,mapLinear:vg,inverseLerp:Mg,lerp:Zo,damp:bg,pingpong:Sg,smoothstep:wg,smootherstep:Tg,randInt:Ag,randFloat:Eg,randFloatSpread:Cg,seededRandom:Rg,degToRad:Ig,radToDeg:Pg,isPowerOfTwo:Lg,ceilPowerOfTwo:Dg,floorPowerOfTwo:Ug,setQuaternionFromProperEuler:Ng,normalize:Cn,denormalize:qr},Tt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||l!==f||c!==u||h!==m){let p=l*f+c*u+h*m+d*x;p<0&&(f=-f,u=-u,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,d=d*g+x*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+m*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new O,Ed=new dn,ie=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],w=s[4],b=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*p+a*w+l*M,r[6]=o*g+a*b+l*T,r[1]=c*x+h*y+d*S,r[4]=c*p+h*w+d*M,r[7]=c*g+h*b+d*T,r[2]=f*x+u*y+m*S,r[5]=f*p+u*w+m*M,r[8]=f*g+u*b+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(t,e)),this}rotate(t){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-t)),this}translate(t,e){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qh=new ie,Cd=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let i={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return nr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return nr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jo]:{primaries:t,whitePoint:n,transfer:Qo,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Cd,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var de=Fg();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lr,Hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=ta("canvas")),Lr.width=t.width,Lr.height=t.height;let s=Lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ta("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ki(e[n]/255)*255):e[n]=Ki(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Og=0,jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yh(s[o].image)):r.push(Yh(s[o]))}else r=Yh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Yh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Bg=0,Zh=new O,Rn=class i extends Di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=fn,o=Ps,a=hi,l=kn,c=i.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=hr(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zl:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Vl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zl:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Vl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=zu;Rn.DEFAULT_ANISOTROPY=1;var We=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(u+1)/2,S=(g+1)/2,M=(h+f)/4,T=(d+x)/4,_=(m+p)/4;return w>b&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=T/n):b>S?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=M/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Rn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Wl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,f,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,u,m,x,p)}set(t,e,n,s,r,o,a,l,c,h,d,f,u,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Dr.setFromMatrixColumn(t,0).length(),r=1/Dr.setFromMatrixColumn(t,1).length(),o=1/Dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,x=c*d;e[0]=f+x*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=a*h,x=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kg,t,zg)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),xs.crossVectors(n,Xn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),xs.crossVectors(n,Xn)),xs.normalize(),cl.crossVectors(Xn,xs),s[0]=xs.x,s[4]=cl.x,s[8]=Xn.x,s[1]=xs.y,s[5]=cl.y,s[9]=Xn.y,s[2]=xs.z,s[6]=cl.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],w=n[7],b=n[11],S=n[15],M=s[0],T=s[4],_=s[8],A=s[12],R=s[1],U=s[5],k=s[9],q=s[13],P=s[2],F=s[6],z=s[10],B=s[14],Y=s[3],j=s[7],N=s[11],V=s[15];return r[0]=o*M+a*R+l*P+c*Y,r[4]=o*T+a*U+l*F+c*j,r[8]=o*_+a*k+l*z+c*N,r[12]=o*A+a*q+l*B+c*V,r[1]=h*M+d*R+f*P+u*Y,r[5]=h*T+d*U+f*F+u*j,r[9]=h*_+d*k+f*z+u*N,r[13]=h*A+d*q+f*B+u*V,r[2]=m*M+x*R+p*P+g*Y,r[6]=m*T+x*U+p*F+g*j,r[10]=m*_+x*k+p*z+g*N,r[14]=m*A+x*q+p*B+g*V,r[3]=y*M+w*R+b*P+S*Y,r[7]=y*T+w*U+b*F+S*j,r[11]=y*_+w*k+b*z+S*N,r[15]=y*A+w*q+b*B+S*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=l*u-c*f,w=a*u-c*d,b=a*f-l*d,S=o*u-c*h,M=o*f-l*h,T=o*d-a*h;return e*(x*y-p*w+g*b)-n*(m*y-p*S+g*M)+s*(m*w-x*S+g*T)-r*(m*b-x*M+p*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*a-n*o,w=e*l-s*o,b=e*c-r*o,S=n*l-s*a,M=n*c-r*a,T=s*c-r*l,_=h*x-d*m,A=h*p-f*m,R=h*g-u*m,U=d*p-f*x,k=d*g-u*x,q=f*g-u*p,P=y*q-w*k+b*U+S*R-M*A+T*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return t[0]=(a*q-l*k+c*U)*F,t[1]=(s*k-n*q-r*U)*F,t[2]=(x*T-p*M+g*S)*F,t[3]=(f*M-d*T-u*S)*F,t[4]=(l*R-o*q-c*A)*F,t[5]=(e*q-s*R+r*A)*F,t[6]=(p*b-m*T-g*w)*F,t[7]=(h*T-f*b+u*w)*F,t[8]=(o*k-a*R+c*_)*F,t[9]=(n*R-e*k-r*_)*F,t[10]=(m*M-x*b+g*y)*F,t[11]=(d*b-h*M-u*y)*F,t[12]=(a*A-o*U-l*_)*F,t[13]=(e*U-n*A+s*_)*F,t[14]=(x*w-m*S-p*y)*F,t[15]=(h*S-d*w+f*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,x=o*h,p=o*d,g=a*d,y=l*c,w=l*h,b=l*d,S=n.x,M=n.y,T=n.z;return s[0]=(1-(x+g))*S,s[1]=(u+b)*S,s[2]=(m-w)*S,s[3]=0,s[4]=(u-b)*M,s[5]=(1-(f+g))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(m+w)*T,s[9]=(p-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),a=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),pi.copy(this);let c=1/o,h=1/a,d=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=xi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===xi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$r)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===xi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===$r)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Dr=new O,pi=new Ee,kg=new O(0,0,0),zg=new O(1,1,1),xs=new O,cl=new O,Xn=new O,Id=new Ee,Pd=new dn,ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Id,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ji.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vg=0,Ld=new O,Ur=new dn,qi=new Ee,hl=new O,zo=new O,Gg=new O,Hg=new dn,Dd=new O(1,0,0),Ud=new O(0,1,0),Nd=new O(0,0,1),Fd={type:"added"},Wg={type:"removed"},Nr={type:"childadded",child:null},$h={type:"childremoved",child:null},Ce=class i extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new ji,n=new dn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new ie}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(Dd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Nd,t)}translateOnAxis(t,e){return Ld.copy(t).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Nd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(zo,hl,this.up):qi.lookAt(hl,zo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(qi),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wg),$h.child=t,this.dispatchEvent($h),$h.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fd),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,t,Gg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,Hg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new O(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pe=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xg={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Jh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=$u(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jh(o,r,t+1/3),this.g=Jh(o,r,t),this.b=Jh(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=V0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return de.workingToColorSpace(Mn.copy(this),t),Math.round(he(Mn.r*255,0,255))*65536+Math.round(he(Mn.g*255,0,255))*256+Math.round(he(Mn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Mn.copy(this),e);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=un){de.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,n=Mn.g,s=Mn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_s),this.setHSL(_s.h+t,_s.s+e,_s.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_s),t.getHSL(ul);let n=Zo(_s.h,ul.h,e),s=Zo(_s.s,ul.s,e),r=Zo(_s.l,ul.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ut;Ut.NAMES=V0;var na=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new O,Yi=new O,Kh=new O,Zi=new O,Fr=new O,Or=new O,Od=new O,jh=new O,Qh=new O,tu=new O,eu=new We,nu=new We,iu=new We,bs=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),Yi.subVectors(n,e),Kh.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Yi),l=mi.dot(Kh),c=Yi.dot(Yi),h=Yi.dot(Kh),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zi.x),l.addScaledVector(o,Zi.y),l.addScaledVector(a,Zi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,n),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),Yi.subVectors(t,e),mi.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),mi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Fr.subVectors(s,n),Or.subVectors(r,n),jh.subVectors(t,n);let l=Fr.dot(jh),c=Or.dot(jh);if(l<=0&&c<=0)return e.copy(n);Qh.subVectors(t,s);let h=Fr.dot(Qh),d=Or.dot(Qh);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Fr,o);tu.subVectors(t,r);let u=Fr.dot(tu),m=Or.dot(tu);if(m>=0&&u<=m)return e.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Or,a);let p=h*m-u*d;if(p<=0&&d-h>=0&&u-m>=0)return Od.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(Od,a);let g=1/(p+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Fr,o).addScaledVector(Or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(t.matrixWorld),this.union(fl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vo),dl.subVectors(this.max,Vo),Br.subVectors(t.a,Vo),kr.subVectors(t.b,Vo),zr.subVectors(t.c,Vo),ys.subVectors(kr,Br),vs.subVectors(zr,kr),js.subVectors(Br,zr);let e=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-js.z,js.y,ys.z,0,-ys.x,vs.z,0,-vs.x,js.z,0,-js.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-js.y,js.x,0];return!su(e,Br,kr,zr,dl)||(e=[1,0,0,0,1,0,0,0,1],!su(e,Br,kr,zr,dl))?!1:(pl.crossVectors(ys,vs),e=[pl.x,pl.y,pl.z],su(e,Br,kr,zr,dl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new O,new O,new O,new O,new O,new O,new O,new O],gi=new O,fl=new Ui,Br=new O,kr=new O,zr=new O,ys=new O,vs=new O,js=new O,Vo=new O,dl=new O,pl=new O,Qs=new O;function su(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qs.fromArray(i,r);let a=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=t.dot(Qs),c=e.dot(Qs),h=n.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new O,ml=new Tt,qg=0,Ne=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=F0,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ml.fromBufferAttribute(this,e),ml.applyMatrix3(t),this.setXY(e,ml.x,ml.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Cn(e,this.array),n=Cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Cn(e,this.array),n=Cn(n,this.array),s=Cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Cn(e,this.array),n=Cn(n,this.array),s=Cn(s,this.array),r=Cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ia=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yg=new Ui,Go=new O,ru=new O,Ss=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Go.subVectors(t,this.center);let e=Go.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Go,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ru.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Go.copy(t.center).add(ru)),this.expandByPoint(Go.copy(t.center).sub(ru))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zg=0,li=new Ee,ou=new Ce,Vr=new O,qn=new Ui,Ho=new Ui,cn=new O,_e=class i extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_g(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(qn.min,Ho.min),qn.expandByPoint(cn),cn.addVectors(qn.max,Ho.max),qn.expandByPoint(cn)):(qn.expandByPoint(Ho.min),qn.expandByPoint(Ho.max))}qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Vr.fromBufferAttribute(t,c),cn.add(Vr)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<n.count;_++)a[_]=new O,l[_]=new O;let c=new O,h=new O,d=new O,f=new Tt,u=new Tt,m=new Tt,x=new O,p=new O;function g(_,A,R){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,_),u.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),h.sub(c),d.sub(c),u.sub(f),m.sub(f);let U=1/(u.x*m.y-m.x*u.y);isFinite(U)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(U),p.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(U),a[_].add(x),a[A].add(x),a[R].add(x),l[_].add(p),l[A].add(p),l[R].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,A=y.length;_<A;++_){let R=y[_],U=R.start,k=R.count;for(let q=U,P=U+k;q<P;q+=3)g(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let w=new O,b=new O,S=new O,M=new O;function T(_){S.fromBufferAttribute(s,_),M.copy(S);let A=a[_];w.copy(A),w.sub(S.multiplyScalar(S.dot(A))).normalize(),b.crossVectors(M,A);let U=b.dot(l[_])<0?-1:1;o.setXYZW(_,w.x,w.y,w.z,U)}for(let _=0,A=y.length;_<A;++_){let R=y[_],U=R.start,k=R.count;for(let q=U,P=U+k;q<P;q+=3)T(t.getX(q+0)),T(t.getX(q+1)),T(t.getX(q+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let g=0;g<h;g++)f[m++]=c[u++]}return new Ne(f,h,d)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var au=new O,$g=new O,Jg=new ie,Yn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=au.subVectors(n,e).cross($g.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jg.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Kg=0,ws=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=ki,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Pu,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ll,this.stencilZFail=Ll,this.stencilZPass=Ll,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new O,lu=new O,gl=new O,xl=new O,ra=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lu.copy(t).add(e).multiplyScalar(.5),gl.copy(e).sub(t).normalize(),xl.copy(this.origin).sub(lu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gl),a=xl.dot(this.direction),l=-xl.dot(gl),c=xl.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lu).addScaledVector(gl,f),u}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let n=Ji.dot(this.direction),s=Ji.dot(Ji)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,w=n.z-o.z,b=Math.abs(l),S=Math.abs(c),M=Math.abs(h),T,_,A,R,U,k,q,P,F,z,B,Y;if(b>=S&&b>=M?(A=l,k=d,F=m,Y=g,l>=0?(T=c,_=h,R=f,U=u,q=x,P=p,z=y,B=w):(T=h,_=c,R=u,U=f,q=p,P=x,z=w,B=y)):S>=M?(A=c,k=f,F=x,Y=y,c>=0?(T=h,_=l,R=u,U=d,q=p,P=m,z=w,B=g):(T=l,_=h,R=d,U=u,q=m,P=p,z=g,B=w)):(A=h,k=u,F=p,Y=w,h>=0?(T=l,_=c,R=d,U=f,q=m,P=x,z=g,B=y):(T=c,_=l,R=f,U=d,q=x,P=m,z=y,B=g)),A===0)return null;let j=T/A,N=_/A,V=1/A,W=R-j*k,Q=U-N*k,xt=q-j*F,yt=P-N*F,dt=z-j*Y,X=B-N*Y,D=dt*yt-X*xt,tt=W*X-Q*dt,ot=xt*Q-yt*W;if(s){if(D<0||tt<0||ot<0)return null}else if((D<0||tt<0||ot<0)&&(D>0||tt>0||ot>0))return null;let mt=D+tt+ot;if(mt===0)return null;let St=V*(D*k+tt*F+ot*Y);return(mt>0?St<0:St>0)?null:this.at(St/mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bd=new Ee,tr=new ra,_l=new Ss,kd=new O,yl=new O,vl=new O,Ml=new O,cu=new O,bl=new O,zd=new O,Sl=new O,fe=class extends Ce{constructor(t=new _e,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(cu.fromBufferAttribute(d,t),o?bl.addScaledVector(cu,h):bl.addScaledVector(cu.sub(e),h))}e.add(bl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),tr.copy(t.ray).recast(t.near),!(_l.containsPoint(tr.origin)===!1&&(tr.intersectSphere(_l,kd)===null||tr.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(Bd.copy(r).invert(),tr.copy(t.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,tr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let b=y,S=w;b<S;b+=3){let M=a.getX(b),T=a.getX(b+1),_=a.getX(b+2);s=wl(this,g,t,n,c,h,d,M,T,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),w=a.getX(p+1),b=a.getX(p+2);s=wl(this,o,t,n,c,h,d,y,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let b=y,S=w;b<S;b+=3){let M=b,T=b+1,_=b+2;s=wl(this,g,t,n,c,h,d,M,T,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let y=p,w=p+1,b=p+2;s=wl(this,o,t,n,c,h,d,y,w,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function jg(i,t,e,n,s,r,o,a){let l;if(t.side===Pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Oi,a),l===null)return null;Sl.copy(a),Sl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sl);return c<e.near||c>e.far?null:{distance:c,point:Sl.clone(),object:i}}function wl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,yl),i.getVertexPosition(l,vl),i.getVertexPosition(c,Ml);let h=jg(i,t,e,n,yl,vl,Ml,zd);if(h){let d=new O;bs.getBarycoord(zd,yl,vl,Ml,d),s&&(h.uv=bs.getInterpolatedAttribute(s,a,l,c,d,new Tt)),r&&(h.uv1=bs.getInterpolatedAttribute(r,a,l,c,d,new Tt)),o&&(h.normal=bs.getInterpolatedAttribute(o,a,l,c,d,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};bs.getNormal(yl,vl,Ml,f.normal),h.face=f,h.barycoord=d}return h}var oa=class extends Rn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=hn,h=hn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var eo=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new Ee,Vd=new Ee,Tl=[],Gd=new Ui,Qg=new Ee,Wo=new fe,Xo=new Ss,Zn=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new eo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Gd.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Gr),Xo.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),t.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),Vd.multiplyMatrices(n,Gr),Wo.matrixWorld=Vd,Wo.raycast(t,Tl);for(let o=0,a=Tl.length;o<a;o++){let l=Tl[o];l.instanceId=r,l.object=this,e.push(l)}Tl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new eo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Mc,ci));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new Ss,t1=new Tt(.5,.5),Al=new O,no=class{constructor(t=new Yn,e=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],w=r[13],b=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,g-m,S-y).normalize(),s[1].setComponents(c+o,u+h,g+m,S+y).normalize(),s[2].setComponents(c+a,u+d,g+x,S+w).normalize(),s[3].setComponents(c-a,u-d,g-x,S-w).normalize(),n)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,u-f,g-p,S-b).normalize();else if(s[4].setComponents(c-l,u-f,g-p,S-b).normalize(),e===xi)s[5].setComponents(c+l,u+f,g+p,S+b).normalize();else if(e===$r)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(t){er.center.set(0,0,0);let e=t1.distanceTo(t.center);return er.radius=.7071067811865476+e,er.applyMatrix4(t.matrixWorld),this.intersectsSphere(er)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Al.x=s.normal.x>0?t.max.x:t.min.x,Al.y=s.normal.y>0?t.max.y:t.min.y,Al.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Al)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var aa=class extends Rn{constructor(t=[],e=Is,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ir=class extends Rn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends Rn{constructor(t,e,n=Mi,s,r,o,a=hn,l=hn,c,h=Li,d=1){if(h!==Li&&h!==Ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ql=class extends Ts{constructor(t,e=Mi,n=Is,s,r,o=hn,a=hn,l,c=Li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},la=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bn=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function m(x,p,g,y,w,b,S,M,T,_,A){let R=b/T,U=S/_,k=b/2,q=S/2,P=M/2,F=T+1,z=_+1,B=0,Y=0,j=new O;for(let N=0;N<z;N++){let V=N*U-q;for(let W=0;W<F;W++){let Q=W*R-k;j[x]=Q*y,j[p]=V*w,j[g]=P,c.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[g]=M>0?1:-1,h.push(j.x,j.y,j.z),d.push(W/T),d.push(1-N/_),B+=1}}for(let N=0;N<_;N++)for(let V=0;V<T;V++){let W=f+V+F*N,Q=f+V+F*(N+1),xt=f+(V+1)+F*(N+1),yt=f+(V+1)+F*N;l.push(W,Q,yt),l.push(Q,xt,yt),Y+=6}a.addGroup(u,Y,A),u+=Y,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ca=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pn=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(u,2));function y(){let b=new O,S=new O,M=0,T=(e-t)/n;for(let _=0;_<=r;_++){let A=[],R=_/r,U=R*(e-t)+t;for(let k=0;k<=s;k++){let q=k/s,P=q*l+a,F=Math.sin(P),z=Math.cos(P);S.x=U*F,S.y=-R*n+p,S.z=U*z,d.push(S.x,S.y,S.z),b.set(F,T,z).normalize(),f.push(b.x,b.y,b.z),u.push(q,1-R),A.push(m++)}x.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let R=x[A][_],U=x[A+1][_],k=x[A+1][_+1],q=x[A][_+1];(t>0||A!==0)&&(h.push(R,U,q),M+=3),(e>0||A!==r-1)&&(h.push(U,k,q),M+=3)}c.addGroup(g,M,0),g+=M}function w(b){let S=m,M=new Tt,T=new O,_=0,A=b===!0?t:e,R=b===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,p*R,0),f.push(0,R,0),u.push(.5,.5),m++;let U=m;for(let k=0;k<=s;k++){let P=k/s*l+a,F=Math.cos(P),z=Math.sin(P);T.x=A*z,T.y=p*R,T.z=A*F,d.push(T.x,T.y,T.z),f.push(0,R,0),M.x=F*.5+.5,M.y=z*.5*R+.5,u.push(M.x,M.y),m++}for(let k=0;k<s;k++){let q=S+k,P=U+k;b===!0?h.push(P,P+1,q):h.push(P+1,P,q),_+=3}c.addGroup(g,_,b===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class i extends pn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new O,b=new O,S=new O;for(let M=0;M<e.length;M+=3)u(e[M+0],w),u(e[M+1],b),u(e[M+2],S),l(w,b,S,y)}function l(y,w,b,S){let M=S+1,T=[];for(let _=0;_<=M;_++){T[_]=[];let A=y.clone().lerp(b,_/M),R=w.clone().lerp(b,_/M),U=M-_;for(let k=0;k<=U;k++)k===0&&_===M?T[_][k]=A:T[_][k]=A.clone().lerp(R,k/U)}for(let _=0;_<M;_++)for(let A=0;A<2*(M-_)-1;A++){let R=Math.floor(A/2);A%2===0?(f(T[_][R+1]),f(T[_+1][R]),f(T[_][R])):(f(T[_][R+1]),f(T[_+1][R+1]),f(T[_+1][R]))}}function c(y){let w=new O;for(let b=0;b<r.length;b+=3)w.x=r[b+0],w.y=r[b+1],w.z=r[b+2],w.normalize().multiplyScalar(y),r[b+0]=w.x,r[b+1]=w.y,r[b+2]=w.z}function h(){let y=new O;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let b=p(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(b,1-S)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let w=o[y+0],b=o[y+2],S=o[y+4],M=Math.max(w,b,S),T=Math.min(w,b,S);M>.9&&T<.1&&(w<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,w){let b=y*3;w.x=t[b+0],w.y=t[b+1],w.z=t[b+2]}function m(){let y=new O,w=new O,b=new O,S=new O,M=new Tt,T=new Tt,_=new Tt;for(let A=0,R=0;A<r.length;A+=9,R+=6){y.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),M.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),S.copy(y).add(w).add(b).divideScalar(3);let U=p(S);x(M,R+0,y,U),x(T,R+2,w,U),x(_,R+4,b,U)}}function x(y,w,b,S){S<0&&y.x===1&&(o[w]=y.x-1),b.x===0&&b.z===0&&(o[w]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new Ee;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(he(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},so=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yl=class extends so{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ju(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Hd=new O,Wd=new O,hu=new Ju,uu=new Ju,fu=new Ju,Zl=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Wd.subVectors(s[0],s[1]).add(s[0]),c=Wd);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),hu.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,x,p),uu.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,x,p),fu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),uu.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),fu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(hu.calc(l),uu.calc(l),fu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function e1(i,t){let e=1-i;return e*e*t}function n1(i,t){return 2*(1-i)*i*t}function i1(i,t){return i*i*t}function $o(i,t,e,n){return e1(i,t)+n1(i,e)+i1(i,n)}function s1(i,t){let e=1-i;return e*e*e*t}function r1(i,t){let e=1-i;return 3*e*e*i*t}function o1(i,t){return 3*(1-i)*i*i*t}function a1(i,t){return i*i*i*t}function Jo(i,t,e,n,s){return s1(i,t)+r1(i,e)+o1(i,n)+a1(i,s)}var ua=class extends $n{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends $n{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jo(t,s.x,r.x,o.x,a.x),Jo(t,s.y,r.y,o.y,a.y),Jo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends $n{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jl=class extends $n{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends $n{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends $n{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y),$o(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Xd(a,l.x,c.x,h.x,d.x),Xd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},yu=Object.freeze({__proto__:null,ArcCurve:Yl,CatmullRomCurve3:Zl,CubicBezierCurve:ua,CubicBezierCurve3:$l,EllipseCurve:so,LineCurve:fa,LineCurve3:Jl,QuadraticBezierCurve:da,QuadraticBezierCurve3:Kl,SplineCurve:pa}),jl=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new yu[s.type]().fromJSON(s))}return this}},ma=class extends jl{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ua(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new so(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_i=class extends ma{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}};function l1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=G0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=d1(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let u=i[f],m=i[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ga(r,o,e,a,l,c,0),o}function G0(i,t,e,n,s){let r;if(s===w1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qd(o/n|0,i[o],i[o+1],r);return r&&ro(r,r.next)&&(_a(r),r=r.next),r}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||Ye(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?h1(i,n,s,r):c1(i)){t.push(l.i,i.i,c.i),_a(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=u1(sr(i),t),ga(i,t,e,n,s,r,2)):o===2&&f1(i,t,e,n,s,r):ga(sr(i),t,e,n,s,r,1);break}}}function c1(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&qo(s,a,r,l,o,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function h1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),x=Math.max(a,l,c),p=Math.max(h,d,f),g=vu(u,m,t,e,n),y=vu(x,p,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=g&&b&&b.z<=y;){if(w.x>=u&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&qo(a,h,l,d,c,f,w.x,w.y)&&Ye(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=u&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&qo(a,h,l,d,c,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=g;){if(w.x>=u&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&qo(a,h,l,d,c,f,w.x,w.y)&&Ye(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=y;){if(b.x>=u&&b.x<=x&&b.y>=m&&b.y<=p&&b!==s&&b!==o&&qo(a,h,l,d,c,f,b.x,b.y)&&Ye(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function u1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ro(n,s)&&W0(n,e,e.next,s)&&xa(n,s)&&xa(s,n)&&(t.push(n.i,e.i,s.i),_a(e),_a(e.next),e=i=s),e=e.next}while(e!==i);return sr(e)}function f1(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&M1(o,a)){let l=X0(o,a);o=sr(o,o.next),l=sr(l,l.next),ga(o,t,e,n,s,r,0),ga(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function d1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=G0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(v1(c))}s.sort(p1);for(let r=0;r<s.length;r++)e=m1(s[r],e);return e}function p1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function m1(i,t){let e=g1(i,t);if(!e)return t;let n=X0(e,i);return sr(n,n.next),sr(e,e.next)}function g1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(ro(i,e))return e;do{if(ro(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&H0(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);xa(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&x1(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function x1(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function _1(i,t,e,n){let s=i;do s.z===0&&(s.z=vu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,y1(s)}function y1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function v1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function H0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&H0(i,t,e,n,s,r,o,a)}function M1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!b1(i,t)&&(xa(i,t)&&xa(t,i)&&S1(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||ro(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ro(i,t){return i.x===t.x&&i.y===t.y}function W0(i,t,e,n){let s=Cl(Ye(i,t,e)),r=Cl(Ye(i,t,n)),o=Cl(Ye(e,n,i)),a=Cl(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&El(i,e,t)||r===0&&El(i,n,t)||o===0&&El(e,i,n)||a===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Cl(i){return i>0?1:i<0?-1:0}function b1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&W0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xa(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function S1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function X0(i,t){let e=Mu(i.i,i.x,i.y),n=Mu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qd(i,t,e,n){let s=Mu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function w1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bu=class{static triangulate(t,e,n=2){return l1(t,e,n)}},Pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Yd(t),Zd(n,t);let o=t.length;e.forEach(Yd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Zd(n,e[l]);let a=bu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rr=class i extends _e{constructor(t=new _i([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:T1,w,b=!1,S,M,T,_;if(g){w=g.getSpacedPoints(h),b=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,nt),M=new O,T=new O,_=new O}f||(p=0,u=0,m=0,x=0);let A=a.extractPoints(c),R=A.shape,U=A.holes;if(!Pi.isClockWise(R)){R=R.reverse();for(let nt=0,ut=U.length;nt<ut;nt++){let it=U[nt];Pi.isClockWise(it)&&(U[nt]=it.reverse())}}function q(nt){let it=10000000000000001e-36,at=nt[0];for(let gt=1;gt<=nt.length;gt++){let ht=gt%nt.length,I=nt[ht],H=I.x-at.x,K=I.y-at.y,L=H*H+K*K,At=Math.max(Math.abs(I.x),Math.abs(I.y),Math.abs(at.x),Math.abs(at.y)),Ct=it*At*At;if(L<=Ct){nt.splice(ht,1),gt--;continue}at=I}}q(R),U.forEach(q);let P=U.length,F=R;for(let nt=0;nt<P;nt++){let ut=U[nt];R=R.concat(ut)}function z(nt,ut,it){return ut||ee("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ut,it)}let B=R.length;function Y(nt,ut,it){let at,gt,ht,I=nt.x-ut.x,H=nt.y-ut.y,K=it.x-nt.x,L=it.y-nt.y,At=I*I+H*H,Ct=I*L-H*K;if(Math.abs(Ct)>Number.EPSILON){let E=Math.sqrt(At),v=Math.sqrt(K*K+L*L),G=ut.x-H/E,J=ut.y+I/E,et=it.x-L/v,vt=it.y+K/v,Mt=((et-G)*L-(vt-J)*K)/(I*L-H*K);at=G+I*Mt-nt.x,gt=J+H*Mt-nt.y;let ft=at*at+gt*gt;if(ft<=2)return new Tt(at,gt);ht=Math.sqrt(ft/2)}else{let E=!1;I>Number.EPSILON?K>Number.EPSILON&&(E=!0):I<-Number.EPSILON?K<-Number.EPSILON&&(E=!0):Math.sign(H)===Math.sign(L)&&(E=!0),E?(at=-H,gt=I,ht=Math.sqrt(At)):(at=I,gt=H,ht=Math.sqrt(At/2))}return new Tt(at/ht,gt/ht)}let j=[];for(let nt=0,ut=F.length,it=ut-1,at=nt+1;nt<ut;nt++,it++,at++)it===ut&&(it=0),at===ut&&(at=0),j[nt]=Y(F[nt],F[it],F[at]);let N=[],V,W=j.concat();for(let nt=0,ut=P;nt<ut;nt++){let it=U[nt];V=[];for(let at=0,gt=it.length,ht=gt-1,I=at+1;at<gt;at++,ht++,I++)ht===gt&&(ht=0),I===gt&&(I=0),V[at]=Y(it[at],it[ht],it[I]);N.push(V),W=W.concat(V)}let Q;if(p===0)Q=Pi.triangulateShape(F,U);else{let nt=[],ut=[];for(let it=0;it<p;it++){let at=it/p,gt=u*Math.cos(at*Math.PI/2),ht=m*Math.sin(at*Math.PI/2)+x;for(let I=0,H=F.length;I<H;I++){let K=z(F[I],j[I],ht);tt(K.x,K.y,-gt),at===0&&nt.push(K)}for(let I=0,H=P;I<H;I++){let K=U[I];V=N[I];let L=[];for(let At=0,Ct=K.length;At<Ct;At++){let E=z(K[At],V[At],ht);tt(E.x,E.y,-gt),at===0&&L.push(E)}at===0&&ut.push(L)}}Q=Pi.triangulateShape(nt,ut)}let xt=Q.length,yt=m+x;for(let nt=0;nt<B;nt++){let ut=f?z(R[nt],W[nt],yt):R[nt];b?(T.copy(S.normals[0]).multiplyScalar(ut.x),M.copy(S.binormals[0]).multiplyScalar(ut.y),_.copy(w[0]).add(T).add(M),tt(_.x,_.y,_.z)):tt(ut.x,ut.y,0)}for(let nt=1;nt<=h;nt++)for(let ut=0;ut<B;ut++){let it=f?z(R[ut],W[ut],yt):R[ut];b?(T.copy(S.normals[nt]).multiplyScalar(it.x),M.copy(S.binormals[nt]).multiplyScalar(it.y),_.copy(w[nt]).add(T).add(M),tt(_.x,_.y,_.z)):tt(it.x,it.y,d/h*nt)}for(let nt=p-1;nt>=0;nt--){let ut=nt/p,it=u*Math.cos(ut*Math.PI/2),at=m*Math.sin(ut*Math.PI/2)+x;for(let gt=0,ht=F.length;gt<ht;gt++){let I=z(F[gt],j[gt],at);tt(I.x,I.y,d+it)}for(let gt=0,ht=U.length;gt<ht;gt++){let I=U[gt];V=N[gt];for(let H=0,K=I.length;H<K;H++){let L=z(I[H],V[H],at);b?tt(L.x,L.y+w[h-1].y,w[h-1].x+it):tt(L.x,L.y,d+it)}}}dt(),X();function dt(){let nt=s.length/3;if(f){let ut=0,it=B*ut;for(let at=0;at<xt;at++){let gt=Q[at];ot(gt[2]+it,gt[1]+it,gt[0]+it)}ut=h+p*2,it=B*ut;for(let at=0;at<xt;at++){let gt=Q[at];ot(gt[0]+it,gt[1]+it,gt[2]+it)}}else{for(let ut=0;ut<xt;ut++){let it=Q[ut];ot(it[2],it[1],it[0])}for(let ut=0;ut<xt;ut++){let it=Q[ut];ot(it[0]+B*h,it[1]+B*h,it[2]+B*h)}}n.addGroup(nt,s.length/3-nt,0)}function X(){let nt=s.length/3,ut=0;D(F,ut),ut+=F.length;for(let it=0,at=U.length;it<at;it++){let gt=U[it];D(gt,ut),ut+=gt.length}n.addGroup(nt,s.length/3-nt,1)}function D(nt,ut){let it=nt.length;for(;--it>=0;){let at=it,gt=it-1;gt<0&&(gt=nt.length-1);for(let ht=0,I=h+p*2;ht<I;ht++){let H=B*ht,K=B*(ht+1),L=ut+at+H,At=ut+gt+H,Ct=ut+gt+K,E=ut+at+K;mt(L,At,Ct,E)}}}function tt(nt,ut,it){l.push(nt),l.push(ut),l.push(it)}function ot(nt,ut,it){St(nt),St(ut),St(it);let at=s.length/3,gt=y.generateTopUV(n,s,at-3,at-2,at-1);wt(gt[0]),wt(gt[1]),wt(gt[2])}function mt(nt,ut,it,at){St(nt),St(ut),St(at),St(ut),St(it),St(at);let gt=s.length/3,ht=y.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);wt(ht[0]),wt(ht[1]),wt(ht[3]),wt(ht[1]),wt(ht[2]),wt(ht[3])}function St(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function wt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return A1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yu[s.type]().fromJSON(s)),new i(n,t.options)}},T1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-d),new Tt(f,1-m),new Tt(x,1-g)]:[new Tt(a,1-l),new Tt(h,1-d),new Tt(u,1-m),new Tt(p,1-g)]}};function A1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var yi=class i extends io{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var In=class i extends io{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$e=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*f-o;for(let w=0;w<c;w++){let b=w*d-r;m.push(b,-y,0),x.push(0,0,1),p.push(w/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,b=y+c*(g+1),S=y+1+c*(g+1),M=y+1+c*g;u.push(w,b,M),u.push(b,S,M)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ni=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new O,m=new Tt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;u.x=d*Math.cos(g),u.y=d*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}d+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let y=g+p,w=y,b=y+n+1,S=y+n+2,M=y+1;a.push(w,b,M),a.push(b,S,M)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ya=class i extends _e{constructor(t=new _i([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,m=f.holes;Pi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Pi.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=Pi.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];u=u.concat(y)}for(let p=0,g=u.length;p<g;p++){let y=u[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],w=y[0]+d,b=y[1]+d,S=y[2]+d;n.push(w,b,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return E1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function E1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var or=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new O,f=new O,u=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],w=g/n,b=o+w*a,S=t*Math.cos(b),M=Math.sqrt(t*t-S*S),T=0;g===0&&o===0?T=.5/e:g===n&&l===Math.PI&&(T=-.5/e);for(let _=0;_<=e;_++){let A=_/e,R=s+A*r;d.x=-M*Math.cos(R),d.y=S,d.z=M*Math.sin(R),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(A+T,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=h[g][y+1],b=h[g][y],S=h[g+1][y],M=h[g+1][y+1];(g!==0||o>0)&&u.push(w,b,M),(g!==n-1||l<Math.PI)&&u.push(b,S,M)}this.setIndex(u),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},va=class i extends io{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Fi=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new O,u=new O,m=new O;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,b=(s+1)*x+p;l.push(g,y,b),l.push(y,w,b)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($d(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function C1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ku(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var q0={clone:ur,merge:Sn},R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=I1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=C1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ql=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jn=class extends ws{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tc=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function du(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nc=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gu,endingEnd:gu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xu:r=t,a=2*e-n;break;case _u:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xu:o=t,l=2*n-e;break;case _u:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-u)*p+(1.5+u)*x+.5*m,b=u*p-u*x;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+w*o[l+S]+b*o[d+S];return r}},ic=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},sc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rc=class extends As{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*m;return r}let f=a*2,u=t-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=u*f+m*2,y=d[g],w=d[g+1],b=t*f+m*2,S=h[b],M=h[b+1],T=L1(n,e,y,S,s);r[m]=Y0(T,x,w,M,p)}return r}};function Y0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function P1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function L1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Y0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=P1(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),du(t.settings)&&(n.settings={inTangents:Hr(t.settings.inTangents,Array),outTangents:Hr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ko:e=this.InterpolantFactoryMethodDiscrete;break;case Gl:e=this.InterpolantFactoryMethodLinear;break;case Pl:e=this.InterpolantFactoryMethodSmooth;break;case mu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Pl;case this.InterpolantFactoryMethodBezier:return mu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;du(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&yg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,du(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Gl;var Es=class extends Kn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ko;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="color";var ac=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="number";var lc=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)dn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Kn{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ko;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="vector";var hc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Z0=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pu=new Ee,Kd=new O,jd=new O,fc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(pu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rl=new O,Il=new dn,Ri=new O,wa=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rl,Il,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Il,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Rl,Il,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rl,Il,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ms=new O,Qd=new Tt,t0=new Tt,On=class extends wa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Qd,t0),e.subVectors(t0,Qd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rs=class extends wa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Su=class extends fc{constructor(){super(new Rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Su}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Wr=-90,Xr=1,dc=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new On(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let o=new On(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let a=new On(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new On(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new On(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pc=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ju="\\[\\]\\.:\\/",D1=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",U1="[^"+ju.replace("\\.","")+"]",N1=/((?:WC+[\/:])*)/.source.replace("WC",Qu),F1=/(WCOD+)?/.source.replace("WCOD",U1),O1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),B1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),k1=new RegExp("^"+N1+F1+O1+B1+"$"),z1=["material","materials","bones","map"],wu=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(D1,"")}static parseTrackName(t){let e=k1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);z1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=wu;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T2=new Float32Array(1);var e0=new Ee,Ta=class{constructor(t,e,n=0,s=1/0){this.ray=new ra(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return e0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(e0),this}intersectObject(t,e=!0,n=[]){return Tu(t,this,n,e),n.sort(n0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Tu(t[s],this,n,e);return n.sort(n0),n}};function n0(i,t){return i.distance-t.distance}function Tu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Tu(r[o],t,e,!0)}}var Au=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function tf(i,t,e,n){let s=V1(n);switch(e){case Xu:return i*t;case Mc:return i*t/s.components*s.byteLength;case bc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case qu:return i*t*3/s.components*s.byteLength;case hi:return i*t*4/s.components*s.byteLength;case wc:return i*t*4/s.components*s.byteLength;case Ca:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(t,8)/4;case Tc:case Ec:return Math.max(i,8)*Math.max(t,8)/2;case Rc:case Ic:case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pc:case La:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $c:case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case th:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function V1(i){switch(i){case kn:case Vu:return{byteLength:1,components:1};case lo:case Gu:case bi:return{byteLength:2,components:1};case yc:case vc:return{byteLength:2,components:4};case Mi:case _c:case ci:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Z1(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var $1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ex=`#ifdef USE_AOMAP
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
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,yx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ex=`#ifdef USE_ENVMAP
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
#endif`,Cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ux=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fx=`#ifdef USE_GRADIENTMAP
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
}`,Ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qx=`PhysicalMaterial material;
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
#endif`,Yx=`uniform sampler2D dfgLUT;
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
}`,Zx=`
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
#endif`,$x=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r_=`#if defined( USE_POINTS_UV )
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
#endif`,o_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,N_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,O_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B_=`#ifdef USE_SKINNING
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
#endif`,k_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,dy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,_y=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,vy=`#define STANDARD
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
}`,My=`#define TOON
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
}`,by=`#define TOON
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
}`,Sy=`uniform float size;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ay=`uniform vec3 color;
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
}`,Ey=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:$1,alphahash_pars_fragment:J1,alphamap_fragment:K1,alphamap_pars_fragment:j1,alphatest_fragment:Q1,alphatest_pars_fragment:tx,aomap_fragment:ex,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:hx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:fx,clipping_planes_vertex:dx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:xx,common:_x,cube_uv_reflection_fragment:yx,defaultnormal_vertex:vx,displacementmap_pars_vertex:Mx,displacementmap_vertex:bx,emissivemap_fragment:Sx,emissivemap_pars_fragment:wx,colorspace_fragment:Tx,colorspace_pars_fragment:Ax,envmap_fragment:Ex,envmap_common_pars_fragment:Cx,envmap_pars_fragment:Rx,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Vx,envmap_vertex:Px,fog_vertex:Lx,fog_pars_vertex:Dx,fog_fragment:Ux,fog_pars_fragment:Nx,gradientmap_pars_fragment:Fx,lightmap_pars_fragment:Ox,lights_lambert_fragment:Bx,lights_lambert_pars_fragment:kx,lights_pars_begin:zx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Hx,lights_phong_fragment:Wx,lights_phong_pars_fragment:Xx,lights_physical_fragment:qx,lights_physical_pars_fragment:Yx,lights_fragment_begin:Zx,lights_fragment_maps:$x,lights_fragment_end:Jx,lightprobes_pars_fragment:Kx,logdepthbuf_fragment:jx,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:t_,logdepthbuf_vertex:e_,map_fragment:n_,map_pars_fragment:i_,map_particle_fragment:s_,map_particle_pars_fragment:r_,metalnessmap_fragment:o_,metalnessmap_pars_fragment:a_,morphinstance_vertex:l_,morphcolor_vertex:c_,morphnormal_vertex:h_,morphtarget_pars_vertex:u_,morphtarget_vertex:f_,normal_fragment_begin:d_,normal_fragment_maps:p_,normal_pars_fragment:m_,normal_pars_vertex:g_,normal_vertex:x_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:y_,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:M_,iridescence_pars_fragment:b_,opaque_fragment:S_,packing:w_,premultiplied_alpha_fragment:T_,project_vertex:A_,dithering_fragment:E_,dithering_pars_fragment:C_,roughnessmap_fragment:R_,roughnessmap_pars_fragment:I_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:L_,shadowmap_vertex:D_,shadowmask_pars_fragment:U_,skinbase_vertex:N_,skinning_pars_vertex:F_,skinning_vertex:O_,skinnormal_vertex:B_,specularmap_fragment:k_,specularmap_pars_fragment:z_,tonemapping_fragment:V_,tonemapping_pars_fragment:G_,transmission_fragment:H_,transmission_pars_fragment:W_,uv_pars_fragment:X_,uv_pars_vertex:q_,uv_vertex:Y_,worldpos_vertex:Z_,background_vert:$_,background_frag:J_,backgroundCube_vert:K_,backgroundCube_frag:j_,cube_vert:Q_,cube_frag:ty,depth_vert:ey,depth_frag:ny,distance_vert:iy,distance_frag:sy,equirect_vert:ry,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:ly,meshbasic_vert:cy,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:fy,meshmatcap_vert:dy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:_y,meshphysical_vert:yy,meshphysical_frag:vy,meshtoon_vert:My,meshtoon_frag:by,points_vert:Sy,points_frag:wy,shadow_vert:Ty,shadow_frag:Ay,sprite_vert:Ey,sprite_frag:Cy},Nt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Vi={basic:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Sn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Sn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Sn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Sn([Nt.points,Nt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Sn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Sn([Nt.common,Nt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Sn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Sn([Nt.sprite,Nt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Sn([Nt.common,Nt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Sn([Nt.lights,Nt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Vi.physical={uniforms:Sn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var sh={r:0,b:0,g:0},Ry=new Ee,xp=new ie;xp.set(-1,0,0,0,1,0,0,0,1);function Iy(i,t,e,n,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let b=y.backgroundBlurriness>0;w=t.get(w,b)}return w}function m(y){let w=!1,b=u(y);b===null?p(o,a):b&&b.isColor&&(p(b,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,w){let b=u(w);b&&(b.isCubeTexture||b.mapping===Aa)?(c===void 0&&(c=new fe(new bn(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:ur(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(w.backgroundRotation)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=de.getTransfer(b.colorSpace)!==we,(h!==b||d!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new fe(new $e(2,2),new Je({name:"BackgroundMaterial",uniforms:ur(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(b.colorSpace)!==we,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,w){y.getRGB(sh,Ku(i)),e.buffers.color.setClear(sh.r,sh.g,sh.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:x,dispose:g}}function Py(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(U,k,q,P,F){let z=!1,B=d(U,P,q,k);r!==B&&(r=B,c(r.object)),z=u(U,P,q,F),z&&m(U,P,q,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(U,k,q,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,k,q,P){let F=P.wireframe===!0,z=n[k.id];z===void 0&&(z={},n[k.id]=z);let B=U.isInstancedMesh===!0?U.id:0,Y=z[B];Y===void 0&&(Y={},z[B]=Y);let j=Y[q.id];j===void 0&&(j={},Y[q.id]=j);let N=j[F];return N===void 0&&(N=f(l()),j[F]=N),N}function f(U){let k=[],q=[],P=[];for(let F=0;F<e;F++)k[F]=0,q[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:P,object:U,attributes:{},index:null}}function u(U,k,q,P){let F=r.attributes,z=k.attributes,B=0,Y=q.getAttributes();for(let j in Y)if(Y[j].location>=0){let V=F[j],W=z[j];if(W===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),V===void 0||V.attribute!==W||W&&V.data!==W.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function m(U,k,q,P){let F={},z=k.attributes,B=0,Y=q.getAttributes();for(let j in Y)if(Y[j].location>=0){let V=z[j];V===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(V=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(V=U.instanceColor));let W={};W.attribute=V,V&&V.data&&(W.data=V.data),F[j]=W,B++}r.attributes=F,r.attributesNum=B,r.index=P}function x(){let U=r.newAttributes;for(let k=0,q=U.length;k<q;k++)U[k]=0}function p(U){g(U,0)}function g(U,k){let q=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;q[U]=1,P[U]===0&&(i.enableVertexAttribArray(U),P[U]=1),F[U]!==k&&(i.vertexAttribDivisor(U,k),F[U]=k)}function y(){let U=r.newAttributes,k=r.enabledAttributes;for(let q=0,P=k.length;q<P;q++)k[q]!==U[q]&&(i.disableVertexAttribArray(q),k[q]=0)}function w(U,k,q,P,F,z,B){B===!0?i.vertexAttribIPointer(U,k,q,F,z):i.vertexAttribPointer(U,k,q,P,F,z)}function b(U,k,q,P){x();let F=P.attributes,z=q.getAttributes(),B=k.defaultAttributeValues;for(let Y in z){let j=z[Y];if(j.location>=0){let N=F[Y];if(N===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(N=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(N=U.instanceColor)),N!==void 0){let V=N.normalized,W=N.itemSize,Q=t.get(N);if(Q===void 0)continue;let xt=Q.buffer,yt=Q.type,dt=Q.bytesPerElement,X=yt===i.INT||yt===i.UNSIGNED_INT||N.gpuType===_c;if(N.isInterleavedBufferAttribute){let D=N.data,tt=D.stride,ot=N.offset;if(D.isInstancedInterleavedBuffer){for(let mt=0;mt<j.locationSize;mt++)g(j.location+mt,D.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let mt=0;mt<j.locationSize;mt++)p(j.location+mt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let mt=0;mt<j.locationSize;mt++)w(j.location+mt,W/j.locationSize,yt,V,tt*dt,(ot+W/j.locationSize*mt)*dt,X)}else{if(N.isInstancedBufferAttribute){for(let D=0;D<j.locationSize;D++)g(j.location+D,N.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let D=0;D<j.locationSize;D++)p(j.location+D);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let D=0;D<j.locationSize;D++)w(j.location+D,W/j.locationSize,yt,V,W*dt,W/j.locationSize*D*dt,X)}}else if(B!==void 0){let V=B[Y];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(j.location,V);break;case 3:i.vertexAttrib3fv(j.location,V);break;case 4:i.vertexAttrib4fv(j.location,V);break;default:i.vertexAttrib1fv(j.location,V)}}}}y()}function S(){A();for(let U in n){let k=n[U];for(let q in k){let P=k[q];for(let F in P){let z=P[F];for(let B in z)h(z[B].object),delete z[B];delete P[F]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let k=n[U.id];for(let q in k){let P=k[q];for(let F in P){let z=P[F];for(let B in z)h(z[B].object),delete z[B];delete P[F]}}delete n[U.id]}function T(U){for(let k in n){let q=n[k];for(let P in q){let F=q[P];if(F[U.id]===void 0)continue;let z=F[U.id];for(let B in z)h(z[B].object),delete z[B];delete F[U.id]}}}function _(U){for(let k in n){let q=n[k],P=U.isInstancedMesh===!0?U.id:0,F=q[P];if(F!==void 0){for(let z in F){let B=F[z];for(let Y in B)h(B[Y].object),delete B[Y];delete F[z]}delete q[P],Object.keys(q).length===0&&delete n[k]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Ly(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==hi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let _=T===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==kn&&T!==ci&&!_&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:S,samples:M}}function Uy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Yn,a=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,b=g.clippingState||null;l.value=b,b=h(m,f,w,u);for(let S=0;S!==w;++S)b[S]=e[S];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=u+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=u;w!==x;++w,b+=4)o.copy(d[w]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var fo=4,Ny=6,Fy=20,Oy=256,Ua=new Rs,$0=new Ut,ef=null,nf=0,sf=0,rf=!1,By=new O,fr=new O,oh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=By}=r;ef=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ef,nf,sf),this._renderer.xr.enabled=rf,t.scissorTest=!1,uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ef=this._renderer.getRenderTarget(),nf=this._renderer.getActiveCubeFace(),sf=this._renderer.getActiveMipmapLevel(),rf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:bi,format:hi,colorSpace:jo,depthBuffer:!1},s=J0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=J0(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ky(r)),this._blurMaterial=Vy(r,t,e),this._ggxMaterial=zy(r,t,e)}return s}_compileMaterial(t){let e=new fe(new _e,t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,n,s,r){let l=new On(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor($0),d.toneMapping=vi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fe(new bn,new Re({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,g=!1,y=t.background;y?y.isColor&&(p.color.copy(y),t.background=null,g=!0):(p.color.copy($0),g=!0);for(let w=0;w<6;w++){let b=w%3;b===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[w],r.y,r.z)):b===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[w]));let S=this._cubeSize;uo(s,b*S,w>2?S:0,S,S),d.setRenderTarget(s),g&&d.render(x,l),d.render(t,l)}d.toneMapping=u,d.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Is||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=K0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;uo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),f=c*1.25,u=d*f,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-fo?n-m+fo:0),g=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=u,l.mipInt.value=m-e,uo(r,p,g,3*x,2*x),s.setRenderTarget(r),s.render(a,Ua),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,uo(t,p,g,3*x,2*x),s.setRenderTarget(t),s.render(a,Ua)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[s];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-fo?s-this._lodMax+fo:0),f=4*(this._cubeSize-h);uo(e,d,f,3*h,2*h),o.setRenderTarget(e),o.render(l,Ua)}};function ky(i){let t=[],e=[],n=i,s=i-fo+1+Ny;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,f=6,u=3,m=new Float32Array(u*f*d),x=new Float32Array(u*f*d);for(let g=0;g<d;g++){let y=g%3*2/3-1,w=g>2?0:-1,b=[y,w,0,y+2/3,w,0,y+2/3,w+1,0,y,w,0,y+2/3,w+1,0,y,w+1,0];m.set(b,u*f*g);for(let S=0;S<f;S++){let M=h[S*2]*2-1,T=h[S*2+1]*2-1;g===0?fr.set(1,T,M):g===1?fr.set(-M,1,-T):g===2?fr.set(-M,T,1):g===3?fr.set(-1,T,-M):g===4?fr.set(-M,-1,T):fr.set(M,T,-1),fr.toArray(x,(g*f+S)*u)}}let p=new _e;p.setAttribute("position",new Ne(m,u)),p.setAttribute("outputDirection",new Ne(x,u)),e.push(new fe(p,null)),n>fo&&n--}return{lodMeshes:e,sizeLods:t}}function J0(i,t,e){let n=new Bn(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zy(i,t,e){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Oy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Vy(i,t,e){return new Je({name:"SphericalGaussianBlur",defines:{SAMPLES:Fy,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function K0(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function j0(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function ch(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var ah=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bn(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Bi});r.uniforms.tEquirect.value=e;let o=new fe(s,r),a=e.minFilter;return e.minFilter===Ps&&(e.minFilter=fn),new dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function Gy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===mc||u===gc)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new ah(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let u=f.mapping,m=u===mc||u===gc,x=u===Is||u===cr;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new oh(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new oh(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,u){return u===mc?f.mapping=Is:u===gc&&(f.mapping=cr),f}function l(f){let u=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Hy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&nr("WebGLRenderer: "+n+" extension not supported."),s}}}function Wy(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER)}function c(d){let f=[],u=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(u!==null){let y=u.array;x=u.version;for(let w=0,b=y.length;w<b;w+=3){let S=y[w+0],M=y[w+1],T=y[w+2];f.push(S,M,M,T,T,S)}}else{let y=m.array;x=m.version;for(let w=0,b=y.length/3-1;w<b;w+=3){let S=w+0,M=w+1,T=w+2;f.push(S,M,M,T,T,S)}}let p=new(m.count>=65535?sa:ia)(f,1);p.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,p)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Xy(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let p=0;p<u;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Yy(i,t,e){let n=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let A=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let b=a.attributes.position.count*w,S=1;b>t.maxTextureSize&&(S=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let M=new Float32Array(b*S*4*d),T=new ea(M,b,S,d);T.type=ci,T.needsUpdate=!0;let _=w*4;for(let R=0;R<d;R++){let U=p[R],k=g[R],q=y[R],P=b*S*4*R;for(let F=0;F<U.count;F++){let z=F*_;u===!0&&(s.fromBufferAttribute(U,F),M[P+z+0]=s.x,M[P+z+1]=s.y,M[P+z+2]=s.z,M[P+z+3]=0),m===!0&&(s.fromBufferAttribute(k,F),M[P+z+4]=s.x,M[P+z+5]=s.y,M[P+z+6]=s.z,M[P+z+7]=0),x===!0&&(s.fromBufferAttribute(q,F),M[P+z+8]=s.x,M[P+z+9]=s.y,M[P+z+10]=s.z,M[P+z+11]=q.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new Tt(b,S)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Zy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var $y={[Du]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[ku]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function Jy(i,t,e,n,s,r){let o=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new _e;c.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let h=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fe(c,h),f=new Rs(-1,1,1,-1,0,1),u=null,m=null,x=!1,p,g=null,y=[],w=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let M=0;M<y.length;M++){let T=y[M];T.setSize&&T.setSize(b,S)}},this.setEffects=function(b){y=b,w=y.length>0&&y[0].isRenderPass===!0;let S=o.width,M=o.height;y.length>0&&a===null&&(a=new Bn(S,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(S,M,{type:bi,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<y.length;T++){let _=y[T];_.setSize&&_.setSize(S,M)}},this.begin=function(b,S){if(x||b.toneMapping===vi&&y.length===0)return!1;if(g=S,S!==null){let M=S.width,T=S.height;(o.width!==M||o.height!==T)&&this.setSize(M,T)}return w===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=vi,!0},this.hasRenderPass=function(){return w},this.end=function(b,S){b.toneMapping=p,x=!0;let M=o,T=a;for(let _=0;_<y.length;_++){let A=y[_];A.enabled!==!1&&(A.render(b,T,M,S),A.needsSwap!==!1&&(M=T,T=T===a?l:a))}if(u!==b.outputColorSpace||m!==b.toneMapping){u=b.outputColorSpace,m=b.toneMapping,h.defines={},de.getTransfer(u)===we&&(h.defines.SRGB_TRANSFER="");let _=$y[m];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(g),b.render(d,f),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var _p=new Rn,lf=new Ts(1,1),yp=new ea,vp=new Xl,Mp=new aa,Q0=[],tp=[],ep=new Float32Array(16),np=new Float32Array(9),ip=new Float32Array(4);function mo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Q0[s];if(r===void 0&&(r=new Float32Array(s),Q0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hh(i,t){let e=tp[t];e===void 0&&(e=new Int32Array(t),tp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ky(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function jy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function Qy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function ev(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;ip.set(n),i.uniformMatrix2fv(this.addr,!1,ip),an(e,n)}}function nv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;np.set(n),i.uniformMatrix3fv(this.addr,!1,np),an(e,n)}}function iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),an(e,n)}}function sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lf.compareFunction=e.isReversedDepthBuffer()?ih:nh,r=lf):r=_p,e.setTexture2D(t||r,s)}function dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vp,s)}function pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mp,s)}function mv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yp,s)}function gv(i){switch(i){case 5126:return Ky;case 35664:return jy;case 35665:return Qy;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(i,t){i.uniform1fv(this.addr,t)}function _v(i,t){let e=mo(t,this.size,2);i.uniform2fv(this.addr,e)}function yv(i,t){let e=mo(t,this.size,3);i.uniform3fv(this.addr,e)}function vv(i,t){let e=mo(t,this.size,4);i.uniform4fv(this.addr,e)}function Mv(i,t){let e=mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bv(i,t){let e=mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sv(i,t){let e=mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wv(i,t){i.uniform1iv(this.addr,t)}function Tv(i,t){i.uniform2iv(this.addr,t)}function Av(i,t){i.uniform3iv(this.addr,t)}function Ev(i,t){i.uniform4iv(this.addr,t)}function Cv(i,t){i.uniform1uiv(this.addr,t)}function Rv(i,t){i.uniform2uiv(this.addr,t)}function Iv(i,t){i.uniform3uiv(this.addr,t)}function Pv(i,t){i.uniform4uiv(this.addr,t)}function Lv(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=lf:o=_p;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Dv(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vp,r[o])}function Uv(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mp,r[o])}function Nv(i,t,e){let n=this.cache,s=t.length,r=hh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yp,r[o])}function Fv(i){switch(i){case 5126:return xv;case 35664:return _v;case 35665:return yv;case 35666:return vv;case 35674:return Mv;case 35675:return bv;case 35676:return Sv;case 5124:case 35670:return wv;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Ev;case 5125:return Cv;case 36294:return Rv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}var cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},of=/(\w+)(\])?(\[|\.)?/g;function sp(i,t){i.seq.push(t),i.map[t.id]=t}function Ov(i,t,e){let n=i.name,s=n.length;for(of.lastIndex=0;;){let r=of.exec(n),o=of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){sp(e,c===void 0?new cf(a,i,t):new hf(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new uf(a),sp(e,d)),e=d}}}var po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Ov(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function rp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bv=37297,kv=0;function zv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var op=new ie;function Vv(i){de._getMatrix(op,de.workingColorSpace,i);let t=`mat3( ${op.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Qo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zv(i.getShaderSource(t),a)}else return r}function Gv(i,t){let e=Vv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Hv={[Du]:"Linear",[Uu]:"Reinhard",[Nu]:"Cineon",[Fu]:"ACESFilmic",[Bu]:"AgX",[ku]:"Neutral",[Ou]:"Custom"};function Wv(i,t){let e=Hv[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rh=new O;function Xv(){de.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),t=rh.y.toFixed(4),e=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function Yv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fa(i){return i!==""}function lp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(i){return i.replace($v,Kv)}var Jv=new Map;function Kv(i,t){let e=oe[t];if(e===void 0){let n=Jv.get(t);if(n!==void 0)e=oe[n],Qt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ff(e)}var jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(i){return i.replace(jv,Qv)}function Qv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var tM={[ar]:"SHADOWMAP_TYPE_PCF",[ao]:"SHADOWMAP_TYPE_VSM"};function eM(i){return tM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nM={[Is]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[Aa]:"ENVMAP_TYPE_CUBE_UV"};function iM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":nM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var sM={[cr]:"ENVMAP_MODE_REFRACTION"};function rM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oM={[Lu]:"ENVMAP_BLENDING_MULTIPLY",[w0]:"ENVMAP_BLENDING_MIX",[T0]:"ENVMAP_BLENDING_ADD"};function aM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":oM[i.combine]||"ENVMAP_BLENDING_NONE"}function lM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=eM(e),c=iM(e),h=rM(e),d=aM(e),f=lM(e),u=qv(e),m=Yv(r),x=s.createProgram(),p,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fa).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fa).join(`
`),g.length>0&&(g+=`
`)):(p=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),g=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?oe.tonemapping_pars_fragment:"",e.toneMapping!==vi?Wv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Gv("linearToOutputTexel",e.outputColorSpace),Xv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),o=ff(o),o=lp(o,e),o=cp(o,e),a=ff(a),a=lp(a,e),a=cp(a,e),o=hp(o),a=hp(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=y+p+o,b=y+g+a,S=rp(s,s.VERTEX_SHADER,w),M=rp(s,s.FRAGMENT_SHADER,b);s.attachShader(x,S),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(U){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(M)||"",F=k.trim(),z=q.trim(),B=P.trim(),Y=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,M);else{let N=ap(s,S,"vertex"),V=ap(s,M,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+N+`
`+V)}else F!==""?Qt("WebGLProgram: Program Info Log:",F):(z===""||B==="")&&(j=!1);j&&(U.diagnostics={runnable:Y,programLog:F,vertexShader:{log:z,prefix:p},fragmentShader:{log:B,prefix:g}})}s.deleteShader(S),s.deleteShader(M),_=new po(s,x),A=Zv(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Bv)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var hM=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pf(t),e.set(t,n)),n}},pf=class{constructor(t){this.id=hM++,this.code=t,this.usedTimes=0}};function uM(i){return i===Ds||i===La||i===Da}function fM(i,t,e,n,s,r){let o=new Qr,a=new df,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,A,R,U,k,q){let P=U.fog,F=k.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=t.get(_.envMap||z,B),j=Y&&Y.mapping===Aa?Y.image.height:null,N=u[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&Qt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let V=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,W=V!==void 0?V.length:0,Q=0;F.morphAttributes.position!==void 0&&(Q=1),F.morphAttributes.normal!==void 0&&(Q=2),F.morphAttributes.color!==void 0&&(Q=3);let xt,yt,dt,X;if(N){let Oe=Vi[N];xt=Oe.vertexShader,yt=Oe.fragmentShader}else{xt=_.vertexShader,yt=_.fragmentShader;let Oe=a.getVertexShaderStage(_),Me=a.getFragmentShaderStage(_);a.update(_,Oe,Me),dt=Oe.id,X=Me.id}let D=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),ot=k.isInstancedMesh===!0,mt=k.isBatchedMesh===!0,St=!!_.map,wt=!!_.matcap,nt=!!Y,ut=!!_.aoMap,it=!!_.lightMap,at=!!_.bumpMap&&_.wireframe===!1,gt=!!_.normalMap,ht=!!_.displacementMap,I=!!_.emissiveMap,H=!!_.metalnessMap,K=!!_.roughnessMap,L=_.anisotropy>0,At=_.clearcoat>0,Ct=_.dispersion>0,E=_.retroreflectivity>0,v=_.iridescence>0,G=_.sheen>0,J=_.transmission>0,et=L&&!!_.anisotropyMap,vt=At&&!!_.clearcoatMap,Mt=At&&!!_.clearcoatNormalMap,ft=At&&!!_.clearcoatRoughnessMap,pt=v&&!!_.iridescenceMap,Et=v&&!!_.iridescenceThicknessMap,Ht=G&&!!_.sheenColorMap,It=G&&!!_.sheenRoughnessMap,Rt=!!_.specularMap,Zt=!!_.specularColorMap,jt=!!_.specularIntensityMap,se=J&&!!_.transmissionMap,$=J&&!!_.thicknessMap,Pt=!!_.gradientMap,_t=!!_.alphaMap,Lt=_.alphaTest>0,Bt=!!_.alphaHash,bt=!!_.extensions,Jt=vi;_.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Jt=i.toneMapping);let Yt={shaderID:N,shaderType:_.type,shaderName:_.name,vertexShader:xt,fragmentShader:yt,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:mt,batchingColor:mt&&k._colorsTexture!==null,instancing:ot,instancingColor:ot&&k.instanceColor!==null,instancingMorph:ot&&k.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:St,matcap:wt,envMap:nt,envMapMode:nt&&Y.mapping,envMapCubeUVHeight:j,aoMap:ut,lightMap:it,bumpMap:at,normalMap:gt,displacementMap:ht,emissiveMap:I,normalMapObjectSpace:gt&&_.normalMapType===C0,normalMapTangentSpace:gt&&_.normalMapType===eh,packedNormalMap:gt&&_.normalMapType===eh&&uM(_.normalMap.format),metalnessMap:H,roughnessMap:K,anisotropy:L,anisotropyMap:et,clearcoat:At,clearcoatMap:vt,clearcoatNormalMap:Mt,clearcoatRoughnessMap:ft,dispersion:Ct,retroreflection:E,iridescence:v,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:G,sheenColorMap:Ht,sheenRoughnessMap:It,specularMap:Rt,specularColorMap:Zt,specularIntensityMap:jt,transmission:J,transmissionMap:se,thicknessMap:$,gradientMap:Pt,opaque:_.transparent===!1&&_.blending===ki&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:Lt,alphaHash:Bt,combine:_.combine,mapUv:St&&m(_.map.channel),aoMapUv:ut&&m(_.aoMap.channel),lightMapUv:it&&m(_.lightMap.channel),bumpMapUv:at&&m(_.bumpMap.channel),normalMapUv:gt&&m(_.normalMap.channel),displacementMapUv:ht&&m(_.displacementMap.channel),emissiveMapUv:I&&m(_.emissiveMap.channel),metalnessMapUv:H&&m(_.metalnessMap.channel),roughnessMapUv:K&&m(_.roughnessMap.channel),anisotropyMapUv:et&&m(_.anisotropyMap.channel),clearcoatMapUv:vt&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:It&&m(_.sheenRoughnessMap.channel),specularMapUv:Rt&&m(_.specularMap.channel),specularColorMapUv:Zt&&m(_.specularColorMap.channel),specularIntensityMapUv:jt&&m(_.specularIntensityMap.channel),transmissionMapUv:se&&m(_.transmissionMap.channel),thicknessMapUv:$&&m(_.thicknessMap.channel),alphaMapUv:_t&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(gt||L),vertexNormals:!!F.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(St||_t),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||F.attributes.normal===void 0&&gt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:tt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Q,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:St&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:I&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ie,flipSided:_.side===Pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:bt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&_.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function p(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)A.push(R),A.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(A,_),y(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function y(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function w(_){let A=u[_.type],R;if(A){let U=Vi[A];R=q0.clone(U.uniforms)}else R=_.uniforms;return R}function b(_,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new cM(i,A,_,s),c.push(R),h.set(A,R)),R}function S(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function T(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:w,acquireProgram:b,releaseProgram:S,releaseShaderCache:M,programs:c,dispose:T}}function dM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function pM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,m,x,p,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=m,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=p,y.group=g),t++,y}function l(f,u,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let w=a(f,u,m,x,p,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(f,u,m,x,p,g){let y=a(f,u,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||pM),n.length>1&&n.sort(u||fp),s.length>1&&s.sort(u||fp)}function d(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function mM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new dp,i.set(n,[o])):s>=r.length?(o=new dp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function gM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ut};break;case"SpotLight":e={position:new O,direction:new O,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function xM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _M=0;function yM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vM(i){let t=new gM,e=xM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Ee,o=new Ee;function a(c){let h=0,d=0,f=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,y=0,w=0,b=0,S=0,M=0,T=0,_=0,A=0,R=0;c.sort(yM);for(let k=0,q=c.length;k<q;k++){let P=c[k],F=P.color,z=P.intensity,B=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ds?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*z,d+=F.g*z,f+=F.b*z;else if(P.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(P.sh.coefficients[j],z);R++}else if(P.isSunLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,V=e.get(P);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[m]=V,n.sunShadowMap[m]=Y;let W=N.getViewportCount();for(let Q=0;Q<W;Q++)n.sunShadowMatrix[x+Q]=N.getMatrix(Q),n.sunShadowCascade[x+Q]=N._cascadeData[Q];x+=W,m++}n.sun[u]=j,u++}else if(P.isDirectionalLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let N=P.shadow,V=e.get(P);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=P.shadow.matrix,S++}n.directional[p]=j,p++}else if(P.isSpotLight){let j=t.get(P);j.position.setFromMatrixPosition(P.matrixWorld),j.color.copy(F).multiplyScalar(z),j.distance=B,j.coneCos=Math.cos(P.angle),j.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),j.decay=P.decay,n.spot[y]=j;let N=P.shadow;if(P.map&&(n.spotLightMap[_]=P.map,_++,N.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[y]=N.matrix,P.castShadow){let V=e.get(P);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=Y,T++}y++}else if(P.isRectAreaLight){let j=t.get(P);j.color.copy(F).multiplyScalar(z),j.halfWidth.set(P.width*.5,0,0),j.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=j,w++}else if(P.isPointLight){let j=t.get(P);if(j.color.copy(P.color).multiplyScalar(P.intensity),j.distance=P.distance,j.decay=P.decay,P.castShadow){let N=P.shadow,V=e.get(P);V.shadowIntensity=N.intensity,V.shadowBias=N.bias,V.shadowNormalBias=N.normalBias,V.shadowRadius=N.radius,V.shadowMapSize=N.mapSize,V.shadowCameraNear=N.camera.near,V.shadowCameraFar=N.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=j,g++}else if(P.isHemisphereLight){let j=t.get(P);j.skyColor.copy(P.color).multiplyScalar(z),j.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[b]=j,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.sunLength!==u||U.directionalLength!==p||U.pointLength!==g||U.spotLength!==y||U.rectAreaLength!==w||U.hemiLength!==b||U.numSunShadows!==m||U.numDirectionalShadows!==S||U.numPointShadows!==M||U.numSpotShadows!==T||U.numSpotMaps!==_||U.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,U.sunLength=u,U.directionalLength=p,U.pointLength=g,U.spotLength=y,U.rectAreaLength=w,U.hemiLength=b,U.numSunShadows=m,U.numDirectionalShadows=S,U.numPointShadows=M,U.numSpotShadows=T,U.numSpotMaps=_,U.numLightProbes=R,n.version=_M++)}function l(c,h){let d=0,f=0,u=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let b=c[y];if(b.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(b.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function pp(i){let t=new vM(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function o(f){e.push(f)}function a(f){n.push(f)}function l(f){s.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function MM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new pp(i),t.set(s,[a])):r>=o.length?(a=new pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`,wM=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],TM=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],mp=new Ee,Na=new O,af=new O;function AM(i,t,e){let n=new no,s=new Tt,r=new Tt,o=new We,a=new tc,l=new ec,c={},h=e.maxTextureSize,d={[Oi]:Pn,[Pn]:Oi,[Ie]:Ie},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:bM,fragmentShader:SM}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let g=this.type;this.render=function(M,T,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===r0&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Bi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=g!==this.type;q&&T.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=M.length;P<F;P++){let z=M[P],B=z.shadow;if(B===void 0){Qt("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();s.multiply(Y),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=j,B.map===null||q===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ao){if(z.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Bn(s.x,s.y,{format:Ds,type:bi,minFilter:fn,magFilter:fn,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new Ts(s.x,s.y,ci),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=Li,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn}else z.isPointLight?(B.map=new ah(s.x),B.map.depthTexture=new ql(s.x,Mi)):(B.map=new Bn(s.x,s.y),B.map.depthTexture=new Ts(s.x,s.y,Mi)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=Li,this.type===ar?(B.map.depthTexture.compareFunction=j?ih:nh,B.map.depthTexture.minFilter=fn,B.map.depthTexture.magFilter=fn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=hn,B.map.depthTexture.magFilter=hn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let N=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,_);for(let V=0;V<N;V++){let W=B.getCamera(V);if(z.isPointLight){let Q=B.camera,xt=B.matrix,yt=z.distance||Q.far;yt!==Q.far&&(Q.far=yt,Q.updateProjectionMatrix()),Na.setFromMatrixPosition(z.matrixWorld),Q.position.copy(Na),af.copy(Q.position),af.add(wM[V]),Q.up.copy(TM[V]),Q.lookAt(af),Q.updateMatrixWorld(),xt.makeTranslation(-Na.x,-Na.y,-Na.z),mp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(mp,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,V),i.clear();else{V===0&&(i.setRenderTarget(B.map),i.clear());let Q=B.getViewport(V);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),k.viewport(o)}n=B.getFrustum(V),b(T,_,W,z,this.type)}B.isPointLightShadow!==!0&&this.type===ao&&y(B,_),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,R,U)};function y(M,T){let _=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bn(s.x,s.y,{format:Ds,type:bi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,_,f,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,_,u,x,null)}function w(M,T,_,A){let R=null,U=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=_.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let k=R.uuid,q=T.uuid,P=c[k];P===void 0&&(P={},c[k]=P);let F=P[q];F===void 0&&(F=R.clone(),P[q]=F,T.addEventListener("dispose",S)),R=F}if(R.visible=T.visible,R.wireframe=T.wireframe,A===ao?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:d[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=_}return R}function b(M,T,_,A,R){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ao)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let q=t.update(M),P=M.material;if(Array.isArray(P)){let F=q.groups;for(let z=0,B=F.length;z<B;z++){let Y=F[z],j=P[Y.materialIndex];if(j&&j.visible){let N=w(M,j,A,R);M.onBeforeShadow(i,M,T,_,q,N,Y),i.renderBufferDirect(_,null,q,N,M,Y),M.onAfterShadow(i,M,T,_,q,N,Y)}}}else if(P.visible){let F=w(M,P,A,R);M.onBeforeShadow(i,M,T,_,q,F,null),i.renderBufferDirect(_,null,q,F,M,null),M.onAfterShadow(i,M,T,_,q,F,null)}}let k=M.children;for(let q=0,P=k.length;q<P;q++)b(k[q],T,_,A,R)}function S(M){M.target.removeEventListener("dispose",S);for(let _ in c){let A=c[_],R=M.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function EM(i,t){function e(){let $=!1,Pt=new We,_t=null,Lt=new We(0,0,0,0);return{setMask:function(Bt){_t!==Bt&&!$&&(i.colorMask(Bt,Bt,Bt,Bt),_t=Bt)},setLocked:function(Bt){$=Bt},setClear:function(Bt,bt,Jt,Yt,Oe){Oe===!0&&(Bt*=Yt,bt*=Yt,Jt*=Yt),Pt.set(Bt,bt,Jt,Yt),Lt.equals(Pt)===!1&&(i.clearColor(Bt,bt,Jt,Yt),Lt.copy(Pt))},reset:function(){$=!1,_t=null,Lt.set(-1,0,0,0)}}}function n(){let $=!1,Pt=!1,_t=null,Lt=null,Bt=null;return{setReversed:function(bt){if(Pt!==bt){let Jt=t.get("EXT_clip_control");bt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),Pt=bt;let Yt=Bt;Bt=null,this.setClear(Yt)}},getReversed:function(){return Pt},setTest:function(bt){bt?D(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(bt){_t!==bt&&!$&&(i.depthMask(bt),_t=bt)},setFunc:function(bt){if(Pt&&(bt=z0[bt]),Lt!==bt){switch(bt){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case Ol:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=bt}},setLocked:function(bt){$=bt},setClear:function(bt){Bt!==bt&&(Bt=bt,Pt&&(bt=1-bt),i.clearDepth(bt))},reset:function(){$=!1,_t=null,Lt=null,Bt=null,Pt=!1}}}function s(){let $=!1,Pt=null,_t=null,Lt=null,Bt=null,bt=null,Jt=null,Yt=null,Oe=null;return{setTest:function(Me){$||(Me?D(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function(Me){Pt!==Me&&!$&&(i.stencilMask(Me),Pt=Me)},setFunc:function(Me,fi,Ai){(_t!==Me||Lt!==fi||Bt!==Ai)&&(i.stencilFunc(Me,fi,Ai),_t=Me,Lt=fi,Bt=Ai)},setOp:function(Me,fi,Ai){(bt!==Me||Jt!==fi||Yt!==Ai)&&(i.stencilOp(Me,fi,Ai),bt=Me,Jt=fi,Yt=Ai)},setLocked:function(Me){$=Me},setClear:function(Me){Oe!==Me&&(i.clearStencil(Me),Oe=Me)},reset:function(){$=!1,Pt=null,_t=null,Lt=null,Bt=null,bt=null,Jt=null,Yt=null,Oe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],x=null,p=!1,g=null,y=null,w=null,b=null,S=null,M=null,T=null,_=new Ut(0,0,0),A=0,R=!1,U=null,k=null,q=null,P=null,F=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(j)[1]),B=Y>=1):j.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),B=Y>=2);let N=null,V={},W=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),xt=new We().fromArray(W),yt=new We().fromArray(Q);function dt($,Pt,_t,Lt){let Bt=new Uint8Array(4),bt=i.createTexture();i.bindTexture($,bt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<_t;Jt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Pt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return bt}let X={};X[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(Zr),at(!1),gt(Eu),D(i.CULL_FACE),ut(Bi);function D($){h[$]!==!0&&(i.enable($),h[$]=!0)}function tt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function ot($,Pt){return f[$]!==Pt?(i.bindFramebuffer($,Pt),f[$]=Pt,$===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Pt),$===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function mt($,Pt){let _t=m,Lt=!1;if($){_t=u.get(Pt),_t===void 0&&(_t=[],u.set(Pt,_t));let Bt=$.textures;if(_t.length!==Bt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Jt=Bt.length;bt<Jt;bt++)_t[bt]=i.COLOR_ATTACHMENT0+bt;_t.length=Bt.length,Lt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(_t)}function St($){return x!==$?(i.useProgram($),x=$,!0):!1}let wt={[lr]:i.FUNC_ADD,[a0]:i.FUNC_SUBTRACT,[l0]:i.FUNC_REVERSE_SUBTRACT};wt[c0]=i.MIN,wt[h0]=i.MAX;let nt={[u0]:i.ZERO,[f0]:i.ONE,[d0]:i.SRC_COLOR,[Iu]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[x0]:i.DST_COLOR,[m0]:i.DST_ALPHA,[p0]:i.ONE_MINUS_SRC_COLOR,[Pu]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[g0]:i.ONE_MINUS_DST_ALPHA,[v0]:i.CONSTANT_COLOR,[M0]:i.ONE_MINUS_CONSTANT_COLOR,[b0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function ut($,Pt,_t,Lt,Bt,bt,Jt,Yt,Oe,Me){if($===Bi){p===!0&&(tt(i.BLEND),p=!1);return}if(p===!1&&(D(i.BLEND),p=!0),$!==o0){if($!==g||Me!==R){if((y!==lr||S!==lr)&&(i.blendEquation(i.FUNC_ADD),y=lr,S=lr),Me)switch($){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ru:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",$);break}else switch($){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",$);break}w=null,b=null,M=null,T=null,_.set(0,0,0),A=0,g=$,R=Me}return}Bt=Bt||Pt,bt=bt||_t,Jt=Jt||Lt,(Pt!==y||Bt!==S)&&(i.blendEquationSeparate(wt[Pt],wt[Bt]),y=Pt,S=Bt),(_t!==w||Lt!==b||bt!==M||Jt!==T)&&(i.blendFuncSeparate(nt[_t],nt[Lt],nt[bt],nt[Jt]),w=_t,b=Lt,M=bt,T=Jt),(Yt.equals(_)===!1||Oe!==A)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Oe),_.copy(Yt),A=Oe),g=$,R=!1}function it($,Pt){$.side===Ie?tt(i.CULL_FACE):D(i.CULL_FACE);let _t=$.side===Pn;Pt&&(_t=!_t),at(_t),$.blending===ki&&$.transparent===!1?ut(Bi):ut($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Lt=$.stencilWrite;a.setTest(Lt),Lt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),I($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function at($){U!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),U=$)}function gt($){$!==i0?(D(i.CULL_FACE),$!==k&&($===Eu?i.cullFace(i.BACK):$===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),k=$}function ht($){$!==q&&(B&&i.lineWidth($),q=$)}function I($,Pt,_t){$?(D(i.POLYGON_OFFSET_FILL),(P!==Pt||F!==_t)&&(P=Pt,F=_t,o.getReversed()&&(Pt=-Pt),i.polygonOffset(Pt,_t))):tt(i.POLYGON_OFFSET_FILL)}function H($){$?D(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function K($){$===void 0&&($=i.TEXTURE0+z-1),N!==$&&(i.activeTexture($),N=$)}function L($,Pt,_t){_t===void 0&&(N===null?_t=i.TEXTURE0+z-1:_t=N);let Lt=V[_t];Lt===void 0&&(Lt={type:void 0,texture:void 0},V[_t]=Lt),(Lt.type!==$||Lt.texture!==Pt)&&(N!==_t&&(i.activeTexture(_t),N=_t),i.bindTexture($,Pt||X[$]),Lt.type=$,Lt.texture=Pt)}function At(){let $=V[N];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function E(){try{i.compressedTexImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function v(){try{i.texSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function G(){try{i.texSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function vt(){try{i.texStorage2D(...arguments)}catch($){ee("WebGLState:",$)}}function Mt(){try{i.texStorage3D(...arguments)}catch($){ee("WebGLState:",$)}}function ft(){try{i.texImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function pt(){try{i.texImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function Et($){return d[$]!==void 0?d[$]:i.getParameter($)}function Ht($,Pt){d[$]!==Pt&&(i.pixelStorei($,Pt),d[$]=Pt)}function It($){xt.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),xt.copy($))}function Rt($){yt.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),yt.copy($))}function Zt($,Pt){let _t=c.get(Pt);_t===void 0&&(_t=new WeakMap,c.set(Pt,_t));let Lt=_t.get($);Lt===void 0&&(Lt=i.getUniformBlockIndex(Pt,$.name),_t.set($,Lt))}function jt($,Pt){let Lt=c.get(Pt).get($);l.get(Pt)!==Lt&&(i.uniformBlockBinding(Pt,Lt,$.__bindingPointIndex),l.set(Pt,Lt))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},N=null,V={},f={},u=new WeakMap,m=[],x=null,p=!1,g=null,y=null,w=null,b=null,S=null,M=null,T=null,_=new Ut(0,0,0),A=0,R=!1,U=null,k=null,q=null,P=null,F=null,xt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:tt,bindFramebuffer:ot,drawBuffers:mt,useProgram:St,setBlending:ut,setMaterial:it,setFlipSided:at,setCullFace:gt,setLineWidth:ht,setPolygonOffset:I,setScissorTest:H,activeTexture:K,bindTexture:L,unbindTexture:At,compressedTexImage2D:Ct,compressedTexImage3D:E,texImage2D:ft,texImage3D:pt,pixelStorei:Ht,getParameter:Et,updateUBOMapping:Zt,uniformBlockBinding:jt,texStorage2D:vt,texStorage3D:Mt,texSubImage2D:v,texSubImage3D:G,compressedTexSubImage2D:J,compressedTexSubImage3D:et,scissor:It,viewport:Rt,reset:se}}function CM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,d=new Set,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,v){return m?new OffscreenCanvas(E,v):ta("canvas")}function p(E,v,G){let J=1,et=Ct(E);if((et.width>G||et.height>G)&&(J=G/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let vt=Math.floor(J*et.width),Mt=Math.floor(J*et.height);f===void 0&&(f=x(vt,Mt));let ft=v?x(vt,Mt):f;return ft.width=vt,ft.height=Mt,ft.getContext("2d").drawImage(E,0,0,vt,Mt),Qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+vt+"x"+Mt+")."),ft}else return"data"in E&&Qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function g(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,v,G,J,et,vt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Mt;J&&(Mt=t.get("EXT_texture_norm16"),Mt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=v;if(v===i.RED&&(G===i.FLOAT&&(ft=i.R32F),G===i.HALF_FLOAT&&(ft=i.R16F),G===i.UNSIGNED_BYTE&&(ft=i.R8),G===i.UNSIGNED_SHORT&&Mt&&(ft=Mt.R16_EXT),G===i.SHORT&&Mt&&(ft=Mt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ft=i.R8UI),G===i.UNSIGNED_SHORT&&(ft=i.R16UI),G===i.UNSIGNED_INT&&(ft=i.R32UI),G===i.BYTE&&(ft=i.R8I),G===i.SHORT&&(ft=i.R16I),G===i.INT&&(ft=i.R32I)),v===i.RG&&(G===i.FLOAT&&(ft=i.RG32F),G===i.HALF_FLOAT&&(ft=i.RG16F),G===i.UNSIGNED_BYTE&&(ft=i.RG8),G===i.UNSIGNED_SHORT&&Mt&&(ft=Mt.RG16_EXT),G===i.SHORT&&Mt&&(ft=Mt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ft=i.RG8UI),G===i.UNSIGNED_SHORT&&(ft=i.RG16UI),G===i.UNSIGNED_INT&&(ft=i.RG32UI),G===i.BYTE&&(ft=i.RG8I),G===i.SHORT&&(ft=i.RG16I),G===i.INT&&(ft=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),G===i.UNSIGNED_INT&&(ft=i.RGB32UI),G===i.BYTE&&(ft=i.RGB8I),G===i.SHORT&&(ft=i.RGB16I),G===i.INT&&(ft=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),G===i.UNSIGNED_INT&&(ft=i.RGBA32UI),G===i.BYTE&&(ft=i.RGBA8I),G===i.SHORT&&(ft=i.RGBA16I),G===i.INT&&(ft=i.RGBA32I)),v===i.RGB&&(G===i.UNSIGNED_SHORT&&Mt&&(ft=Mt.RGB16_EXT),G===i.SHORT&&Mt&&(ft=Mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),v===i.RGBA){let pt=vt?Qo:de.getTransfer(et);G===i.FLOAT&&(ft=i.RGBA32F),G===i.HALF_FLOAT&&(ft=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ft=pt===we?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Mt&&(ft=Mt.RGBA16_EXT),G===i.SHORT&&Mt&&(ft=Mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function S(E,v){let G;return E?v===null||v===Mi||v===co?G=i.DEPTH24_STENCIL8:v===ci?G=i.DEPTH32F_STENCIL8:v===lo&&(G=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Mi||v===co?G=i.DEPTH_COMPONENT24:v===ci?G=i.DEPTH_COMPONENT32F:v===lo&&(G=i.DEPTH_COMPONENT16),G}function M(E,v){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==hn&&E.minFilter!==fn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){let v=E.target;v.removeEventListener("dispose",T),A(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function _(E){let v=E.target;v.removeEventListener("dispose",_),U(v)}function A(E){let v=n.get(E);if(v.__webglInit===void 0)return;let G=E.source,J=u.get(G);if(J){let et=J[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&R(E),Object.keys(J).length===0&&u.delete(G)}n.remove(E)}function R(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let G=E.source,J=u.get(G);delete J[v.__cacheKey],o.memory.textures--}function U(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let et=0;et<v.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(v.__webglFramebuffer[J][et]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=E.textures;for(let J=0,et=G.length;J<et;J++){let vt=n.get(G[J]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(E)}let k=0;function q(){k=0}function P(){return k}function F(E){k=E}function z(){let E=k;return E>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function B(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Y(E,v){let G=n.get(E);if(E.isVideoTexture&&L(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let J=E.image;if(J===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(G,E,v);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function j(E,v){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){tt(G,E,v);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function N(E,v){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){tt(G,E,v);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function V(E,v){let G=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&G.__version!==E.version){ot(G,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}let W={[zl]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},Q={[hn]:i.NEAREST,[A0]:i.NEAREST_MIPMAP_NEAREST,[Ea]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[Ps]:i.LINEAR_MIPMAP_LINEAR},xt={[I0]:i.NEVER,[N0]:i.ALWAYS,[P0]:i.LESS,[nh]:i.LEQUAL,[L0]:i.EQUAL,[ih]:i.GEQUAL,[D0]:i.GREATER,[U0]:i.NOTEQUAL};function yt(E,v){if(v.type===ci&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===fn||v.magFilter===xc||v.magFilter===Ea||v.magFilter===Ps||v.minFilter===fn||v.minFilter===xc||v.minFilter===Ea||v.minFilter===Ps)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,W[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,W[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,W[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Q[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Q[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===hn||v.minFilter!==Ea&&v.minFilter!==Ps||v.type===ci&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function dt(E,v){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));let J=v.source,et=u.get(J);et===void 0&&(et={},u.set(J,et));let vt=B(v);if(vt!==E.__cacheKey){et[vt]===void 0&&(et[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[vt].usedTimes++;let Mt=et[E.__cacheKey];Mt!==void 0&&(et[E.__cacheKey].usedTimes--,Mt.usedTimes===0&&R(v)),E.__cacheKey=vt,E.__webglTexture=et[vt].texture}return G}function X(E,v,G){return Math.floor(Math.floor(E/G)/v)}function D(E,v,G,J){let vt=E.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,G,J,v.data);else{vt.sort((Ht,It)=>Ht.start-It.start);let Mt=0;for(let Ht=1;Ht<vt.length;Ht++){let It=vt[Mt],Rt=vt[Ht],Zt=It.start+It.count,jt=X(Rt.start,v.width,4),se=X(It.start,v.width,4);Rt.start<=Zt+1&&jt===se&&X(Rt.start+Rt.count-1,v.width,4)===jt?It.count=Math.max(It.count,Rt.start+Rt.count-It.start):(++Mt,vt[Mt]=Rt)}vt.length=Mt+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ht=0,It=vt.length;Ht<It;Ht++){let Rt=vt[Ht],Zt=Math.floor(Rt.start/4),jt=Math.ceil(Rt.count/4),se=Zt%v.width,$=Math.floor(Zt/v.width),Pt=jt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,se),e.pixelStorei(i.UNPACK_SKIP_ROWS,$),e.texSubImage2D(i.TEXTURE_2D,0,se,$,Pt,_t,G,J,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function tt(E,v,G){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);let et=dt(E,v),vt=v.source;e.bindTexture(J,E.__webglTexture,i.TEXTURE0+G);let Mt=n.get(vt);if(vt.version!==Mt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let _t=de.getPrimaries(de.workingColorSpace),Lt=v.colorSpace===Qi?null:de.getPrimaries(v.colorSpace),Bt=v.colorSpace===Qi||_t===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let pt=p(v.image,!1,s.maxTextureSize);pt=At(v,pt);let Et=r.convert(v.format,v.colorSpace),Ht=r.convert(v.type),It=b(v.internalFormat,Et,Ht,v.normalized,v.colorSpace,v.isVideoTexture);yt(J,v);let Rt,Zt=v.mipmaps,jt=v.isVideoTexture!==!0,se=Mt.__version===void 0||et===!0,$=vt.dataReady,Pt=M(v,pt);if(v.isDepthTexture)It=S(v.format===Ls,v.type),se&&(jt?e.texStorage2D(i.TEXTURE_2D,1,It,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,It,pt.width,pt.height,0,Et,Ht,null));else if(v.isDataTexture)if(Zt.length>0){jt&&se&&e.texStorage2D(i.TEXTURE_2D,Pt,It,Zt[0].width,Zt[0].height);for(let _t=0,Lt=Zt.length;_t<Lt;_t++)Rt=Zt[_t],jt?$&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,Et,Ht,Rt.data):e.texImage2D(i.TEXTURE_2D,_t,It,Rt.width,Rt.height,0,Et,Ht,Rt.data);v.generateMipmaps=!1}else jt?(se&&e.texStorage2D(i.TEXTURE_2D,Pt,It,pt.width,pt.height),$&&D(v,pt,Et,Ht)):e.texImage2D(i.TEXTURE_2D,0,It,pt.width,pt.height,0,Et,Ht,pt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){jt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,It,Zt[0].width,Zt[0].height,pt.depth);for(let _t=0,Lt=Zt.length;_t<Lt;_t++)if(Rt=Zt[_t],v.format!==hi)if(Et!==null)if(jt){if($)if(v.layerUpdates.size>0){let Bt=tf(Rt.width,Rt.height,v.format,v.type);for(let bt of v.layerUpdates){let Jt=Rt.data.subarray(bt*Bt/Rt.data.BYTES_PER_ELEMENT,(bt+1)*Bt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,bt,Rt.width,Rt.height,1,Et,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Rt.width,Rt.height,pt.depth,Et,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,It,Rt.width,Rt.height,pt.depth,0,Rt.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,Rt.width,Rt.height,pt.depth,Et,Ht,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,It,Rt.width,Rt.height,pt.depth,0,Et,Ht,Rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{jt&&se&&e.texStorage2D(i.TEXTURE_2D,Pt,It,Zt[0].width,Zt[0].height);for(let _t=0,Lt=Zt.length;_t<Lt;_t++)Rt=Zt[_t],v.format!==hi?Et!==null?jt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,Et,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,It,Rt.width,Rt.height,0,Rt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?$&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Rt.width,Rt.height,Et,Ht,Rt.data):e.texImage2D(i.TEXTURE_2D,_t,It,Rt.width,Rt.height,0,Et,Ht,Rt.data)}else if(v.isDataArrayTexture)if(jt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,It,pt.width,pt.height,pt.depth),$)if(v.layerUpdates.size>0){let _t=tf(pt.width,pt.height,v.format,v.type);for(let Lt of v.layerUpdates){let Bt=pt.data.subarray(Lt*_t/pt.data.BYTES_PER_ELEMENT,(Lt+1)*_t/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,pt.width,pt.height,1,Et,Ht,Bt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Et,Ht,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,pt.width,pt.height,pt.depth,0,Et,Ht,pt.data);else if(v.isData3DTexture)jt?(se&&e.texStorage3D(i.TEXTURE_3D,Pt,It,pt.width,pt.height,pt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Et,Ht,pt.data)):e.texImage3D(i.TEXTURE_3D,0,It,pt.width,pt.height,pt.depth,0,Et,Ht,pt.data);else if(v.isFramebufferTexture){if(se)if(jt)e.texStorage2D(i.TEXTURE_2D,Pt,It,pt.width,pt.height);else{let _t=pt.width,Lt=pt.height;for(let Bt=0;Bt<Pt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,It,_t,Lt,0,Et,Ht,null),_t>>=1,Lt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let _t=i.canvas;if(_t.hasAttribute("layoutsubtree")||_t.setAttribute("layoutsubtree","true"),pt.parentNode!==_t){_t.appendChild(pt),d.add(v),_t.onpaint=Lt=>{let Bt=Lt.changedElements;for(let bt of d)Bt.includes(bt.image)&&(bt.needsUpdate=!0)},_t.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,pt);else{let Bt=i.RGBA,bt=i.RGBA,Jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,bt,Jt,pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Zt.length>0){if(jt&&se){let _t=Ct(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,It,_t.width,_t.height)}for(let _t=0,Lt=Zt.length;_t<Lt;_t++)Rt=Zt[_t],jt?$&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Et,Ht,Rt):e.texImage2D(i.TEXTURE_2D,_t,It,Et,Ht,Rt);v.generateMipmaps=!1}else if(jt){if(se){let _t=Ct(pt);e.texStorage2D(i.TEXTURE_2D,Pt,It,_t.width,_t.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ht,pt)}else e.texImage2D(i.TEXTURE_2D,0,It,Et,Ht,pt);g(v)&&y(J),Mt.__version=vt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ot(E,v,G){if(v.image.length!==6)return;let J=dt(E,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let vt=n.get(et);if(et.version!==vt.__version||J===!0){e.activeTexture(i.TEXTURE0+G);let Mt=de.getPrimaries(de.workingColorSpace),ft=v.colorSpace===Qi?null:de.getPrimaries(v.colorSpace),pt=v.colorSpace===Qi||Mt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Et=v.isCompressedTexture||v.image[0].isCompressedTexture,Ht=v.image[0]&&v.image[0].isDataTexture,It=[];for(let bt=0;bt<6;bt++)!Et&&!Ht?It[bt]=p(v.image[bt],!0,s.maxCubemapSize):It[bt]=Ht?v.image[bt].image:v.image[bt],It[bt]=At(v,It[bt]);let Rt=It[0],Zt=r.convert(v.format,v.colorSpace),jt=r.convert(v.type),se=b(v.internalFormat,Zt,jt,v.normalized,v.colorSpace),$=v.isVideoTexture!==!0,Pt=vt.__version===void 0||J===!0,_t=et.dataReady,Lt=M(v,Rt);yt(i.TEXTURE_CUBE_MAP,v);let Bt;if(Et){$&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,se,Rt.width,Rt.height);for(let bt=0;bt<6;bt++){Bt=It[bt].mipmaps;for(let Jt=0;Jt<Bt.length;Jt++){let Yt=Bt[Jt];v.format!==hi?Zt!==null?$?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,0,0,Yt.width,Yt.height,Zt,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,se,Yt.width,Yt.height,0,Yt.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,0,0,Yt.width,Yt.height,Zt,jt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt,se,Yt.width,Yt.height,0,Zt,jt,Yt.data)}}}else{if(Bt=v.mipmaps,$&&Pt){Bt.length>0&&Lt++;let bt=Ct(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,se,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ht){$?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,It[bt].width,It[bt].height,Zt,jt,It[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,se,It[bt].width,It[bt].height,0,Zt,jt,It[bt].data);for(let Jt=0;Jt<Bt.length;Jt++){let Oe=Bt[Jt].image[bt].image;$?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,0,0,Oe.width,Oe.height,Zt,jt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,se,Oe.width,Oe.height,0,Zt,jt,Oe.data)}}else{$?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Zt,jt,It[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,se,Zt,jt,It[bt]);for(let Jt=0;Jt<Bt.length;Jt++){let Yt=Bt[Jt];$?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,0,0,Zt,jt,Yt.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Jt+1,se,Zt,jt,Yt.image[bt])}}}g(v)&&y(i.TEXTURE_CUBE_MAP),vt.__version=et.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function mt(E,v,G,J,et,vt){let Mt=r.convert(G.format,G.colorSpace),ft=r.convert(G.type),pt=b(G.internalFormat,Mt,ft,G.normalized,G.colorSpace),Et=n.get(v),Ht=n.get(G);if(Ht.__renderTarget=v,!Et.__hasExternalTextures){let It=Math.max(1,v.width>>vt),Rt=Math.max(1,v.height>>vt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,vt,pt,It,Rt,v.depth,0,Mt,ft,null):e.texImage2D(et,vt,pt,It,Rt,0,Mt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),K(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,Ht.__webglTexture,0,H(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,Ht.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(E,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let J=v.depthTexture,et=J&&J.isDepthTexture?J.type:null,vt=S(v.stencilBuffer,et),Mt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(v),vt,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(v),vt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,vt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,E)}else{let J=v.textures;for(let et=0;et<J.length;et++){let vt=J[et],Mt=r.convert(vt.format,vt.colorSpace),ft=r.convert(vt.type),pt=b(vt.internalFormat,Mt,ft,vt.normalized,vt.colorSpace);K(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(v),pt,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(v),pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(E,v,G){let J=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(v.depthTexture);if(et.__renderTarget=v,(!et.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),J){if(et.__webglInit===void 0&&(et.__webglInit=!0,v.depthTexture.addEventListener("dispose",T)),et.__webglTexture===void 0){et.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),yt(i.TEXTURE_CUBE_MAP,v.depthTexture);let Et=r.convert(v.depthTexture.format),Ht=r.convert(v.depthTexture.type),It;v.depthTexture.format===Li?It=i.DEPTH_COMPONENT24:v.depthTexture.format===Ls&&(It=i.DEPTH24_STENCIL8);for(let Rt=0;Rt<6;Rt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,It,v.width,v.height,0,Et,Ht,null)}}else Y(v.depthTexture,0);let vt=et.__webglTexture,Mt=H(v),ft=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,pt=v.depthTexture.format===Ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Li)K(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ft,vt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,ft,vt,0);else if(v.depthTexture.format===Ls)K(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,ft,vt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,pt,ft,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(E){let v=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=J}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(G)for(let J=0;J<6;J++)wt(v.__webglFramebuffer[J],E,J);else{let J=E.texture.mipmaps;J&&J.length>0?wt(v.__webglFramebuffer[0],E,0):wt(v.__webglFramebuffer,E,0)}else if(G){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),St(v.__webglDepthbuffer[J],E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,vt)}}else{let J=E.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),St(v.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,vt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,v,G){let J=n.get(E);v!==void 0&&mt(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&nt(E)}function it(E){let v=E.texture,G=n.get(E),J=n.get(v);E.addEventListener("dispose",_);let et=E.textures,vt=E.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,o.memory.textures++),vt){G.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[ft]=[];for(let pt=0;pt<v.mipmaps.length;pt++)G.__webglFramebuffer[ft][pt]=i.createFramebuffer()}else G.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let ft=0;ft<v.mipmaps.length;ft++)G.__webglFramebuffer[ft]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ft=0,pt=et.length;ft<pt;ft++){let Et=n.get(et[ft]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&K(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){let pt=et[ft];G.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ft]);let Et=r.convert(pt.format,pt.colorSpace),Ht=r.convert(pt.type),It=b(pt.internalFormat,Et,Ht,pt.normalized,pt.colorSpace,E.isXRRenderTarget===!0),Rt=H(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,It,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,G.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),St(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),yt(i.TEXTURE_CUBE_MAP,v);for(let ft=0;ft<6;ft++)if(v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)mt(G.__webglFramebuffer[ft][pt],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,pt);else mt(G.__webglFramebuffer[ft],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(v)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ft=0,pt=et.length;ft<pt;ft++){let Et=et[ft],Ht=n.get(Et),It=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(It=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,Ht.__webglTexture),yt(It,Et),mt(G.__webglFramebuffer,E,Et,i.COLOR_ATTACHMENT0+ft,It,0),g(Et)&&y(It)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),yt(ft,v),v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)mt(G.__webglFramebuffer[pt],E,v,i.COLOR_ATTACHMENT0,ft,pt);else mt(G.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,ft,0);g(v)&&y(ft),e.unbindTexture()}E.depthBuffer&&nt(E)}function at(E){let v=E.textures;for(let G=0,J=v.length;G<J;G++){let et=v[G];if(g(et)){let vt=w(E),Mt=n.get(et).__webglTexture;e.bindTexture(vt,Mt),y(vt),e.unbindTexture()}}}let gt=[],ht=[];function I(E){if(E.samples>0){if(K(E)===!1){let v=E.textures,G=E.width,J=E.height,et=i.COLOR_BUFFER_BIT,vt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(E),ft=v.length>1;if(ft)for(let Et=0;Et<v.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let pt=E.texture.mipmaps;pt&&pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Et=0;Et<v.length;Et++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);let Ht=n.get(v[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,G,J,0,0,G,J,et,i.NEAREST),l===!0&&(gt.length=0,ht.length=0,gt.push(i.COLOR_ATTACHMENT0+Et),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(gt.push(vt),ht.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Et=0;Et<v.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Et]);let Ht=n.get(v[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function H(E){return Math.min(s.maxSamples,E.samples)}function K(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function L(E){let v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function At(E,v){let G=E.colorSpace,J=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==jo&&G!==Qi&&(de.getTransfer(G)===we?(J!==hi||et!==kn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",G)),v}function Ct(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=q,this.getTextureUnits=P,this.setTextureUnits=F,this.setTexture2D=Y,this.setTexture2DArray=j,this.setTexture3D=N,this.setTextureCube=V,this.rebindTextures=ut,this.setupRenderTarget=it,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=I,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=K,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function RM(i,t){function e(n,s=Qi){let r,o=de.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===bi)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===qu)return i.RGB;if(n===hi)return i.RGBA;if(n===Li)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Ca||n===Ra||n===Ia||n===Pa)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ac||n===Ec||n===Cc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Ic||n===Pc||n===Lc||n===Dc||n===La||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Ic)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lc)return r.COMPRESSED_R11_EAC;if(n===Dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===Uc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nc||n===Fc||n===Oc||n===Bc||n===kc||n===zc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$c||n===Jc||n===Kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$c)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===Qc||n===Da||n===th)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var IM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PM=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:IM,fragmentShader:PM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends Di{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",p=new mf,g={},y=e.getContextAttributes(),w=null,b=null,S=[],M=[],T=new Tt,_=null,A=null,R=new On;R.viewport=new We;let U=new On;U.viewport=new We;let k=[R,U],q=new pc,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let D=S[X];return D===void 0&&(D=new to,S[X]=D),D.getTargetRaySpace()},this.getControllerGrip=function(X){let D=S[X];return D===void 0&&(D=new to,S[X]=D),D.getGripSpace()},this.getHand=function(X){let D=S[X];return D===void 0&&(D=new to,S[X]=D),D.getHandSpace()};function z(X){let D=M.indexOf(X.inputSource);if(D===-1)return;let tt=S[D];tt!==void 0&&(tt.update(X.inputSource,X.frame,c||o),tt.dispatchEvent({type:X.type,data:X.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let X=0;X<S.length;X++){let D=M[X];D!==null&&(M[X]=null,S[X].disconnect(D))}P=null,F=null,p.reset();for(let X in g)delete g[X];if(t.setRenderTarget(w),u=null,f=null,d=null,s=null,b=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(T.width,T.height,!1),A!==null){let X=A.camera;X.fov=A.fov,X.zoom=A.zoom,X.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,ot=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=y.stencil?Ls:Li,ot=y.stencil?co:Mi);let St={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(St),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new Bn(f.textureWidth,f.textureHeight,{format:hi,type:kn,depthTexture:new Ts(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Bn(u.framebufferWidth,u.framebufferHeight,{format:hi,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(X){for(let D=0;D<X.removed.length;D++){let tt=X.removed[D],ot=M.indexOf(tt);ot>=0&&(M[ot]=null,S[ot].disconnect(tt))}for(let D=0;D<X.added.length;D++){let tt=X.added[D],ot=M.indexOf(tt);if(ot===-1){for(let St=0;St<S.length;St++)if(St>=M.length){M.push(tt),ot=St;break}else if(M[St]===null){M[St]=tt,ot=St;break}if(ot===-1)break}let mt=S[ot];mt&&mt.connect(tt)}}let j=new O,N=new O;function V(X,D,tt){j.setFromMatrixPosition(D.matrixWorld),N.setFromMatrixPosition(tt.matrixWorld);let ot=j.distanceTo(N),mt=D.projectionMatrix.elements,St=tt.projectionMatrix.elements,wt=mt[14]/(mt[10]-1),nt=mt[14]/(mt[10]+1),ut=(mt[9]+1)/mt[5],it=(mt[9]-1)/mt[5],at=(mt[8]-1)/mt[0],gt=(St[8]+1)/St[0],ht=wt*at,I=wt*gt,H=ot/(-at+gt),K=H*-at;if(D.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(K),X.translateZ(H),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),mt[10]===-1)X.projectionMatrix.copy(D.projectionMatrix),X.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let L=wt+H,At=nt+H,Ct=ht-K,E=I+(ot-K),v=ut*nt/At*L,G=it*nt/At*L;X.projectionMatrix.makePerspective(Ct,E,v,G,L,At),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function W(X,D){D===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(D.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let D=X.near,tt=X.far;p.texture!==null&&(p.depthNear>0&&(D=p.depthNear),p.depthFar>0&&(tt=p.depthFar)),q.near=U.near=R.near=D,q.far=U.far=R.far=tt,(P!==q.near||F!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,F=q.far),q.layers.mask=X.layers.mask|6,R.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;let ot=X.parent,mt=q.cameras;W(q,ot);for(let St=0;St<mt.length;St++)W(mt[St],ot);mt.length===2?V(q,R,U):q.projectionMatrix.copy(R.projectionMatrix),A===null&&X.isPerspectiveCamera&&(A={camera:X,fov:X.fov,zoom:X.zoom}),Q(X,q,ot)};function Q(X,D,tt){tt===null?X.matrix.copy(D.matrixWorld):(X.matrix.copy(tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(D.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(D.projectionMatrix),X.projectionMatrixInverse.copy(D.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Kr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(X){return g[X]};let xt=null;function yt(X,D){if(h=D.getViewerPose(c||o),m=D,h!==null){let tt=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let ot=!1;tt.length!==q.cameras.length&&(q.cameras.length=0,ot=!0);for(let nt=0;nt<tt.length;nt++){let ut=tt[nt],it=null;if(u!==null)it=u.getViewport(ut);else{let gt=d.getViewSubImage(f,ut);it=gt.viewport,nt===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let at=k[nt];at===void 0&&(at=new On,at.layers.enable(nt),at.viewport=new We,k[nt]=at),at.matrix.fromArray(ut.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(ut.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(it.x,it.y,it.width,it.height),nt===0&&(q.matrix.copy(at.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),ot===!0&&q.cameras.push(at)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let nt=d.getDepthInformation(tt[0]);nt&&nt.isValid&&nt.texture&&p.init(nt,s.renderState)}if(mt&&mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let nt=0;nt<tt.length;nt++){let ut=tt[nt].camera;if(ut){let it=g[ut];it||(it=new la,g[ut]=it);let at=d.getCameraImage(ut);it.sourceTexture=at}}}}for(let tt=0;tt<S.length;tt++){let ot=M[tt],mt=S[tt];ot!==null&&mt!==void 0&&mt.update(ot,D,c||o)}xt&&xt(X,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),m=null}let dt=new gp;dt.setAnimationLoop(yt),this.setAnimationLoop=function(X){xt=X},this.dispose=function(){}}},LM=new Ee,bp=new ie;bp.set(-1,0,0,0,1,0,0,0,1);function DM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ku(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,b=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function UM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,S){let M=S.program;n.uniformBlockBinding(b,M)}function c(b,S){let M=s[b.id];M===void 0&&(p(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",y));let T=S.program;n.updateUBOMapping(b,T);let _=t.render.frame;r[b.id]!==_&&(f(b),r[b.id]=_)}function h(b){let S=d();b.__bindingPointIndex=S;let M=i.createBuffer(),T=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return ee("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=s[b.id],M=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,A=M.length;_<A;_++){let R=M[_];if(Array.isArray(R))for(let U=0,k=R.length;U<k;U++)u(R[U],_,U,T);else u(R,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,S,M,T){if(x(b,S,M,T)===!0){let _=b.__offset,A=b.value;if(Array.isArray(A)){let R=0;for(let U=0;U<A.length;U++){let k=A[U],q=g(k);m(k,b.__data,R),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(R+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,b.__data)}}function m(b,S,M){typeof b=="number"||typeof b=="boolean"?S[0]=b:b.isMatrix3?(S[0]=b.elements[0],S[1]=b.elements[1],S[2]=b.elements[2],S[3]=0,S[4]=b.elements[3],S[5]=b.elements[4],S[6]=b.elements[5],S[7]=0,S[8]=b.elements[6],S[9]=b.elements[7],S[10]=b.elements[8],S[11]=0):ArrayBuffer.isView(b)?S.set(new b.constructor(b.buffer,b.byteOffset,S.length)):b.toArray(S,M)}function x(b,S,M,T){let _=b.value,A=S+"_"+M;if(T[A]===void 0)return typeof _=="number"||typeof _=="boolean"?T[A]=_:ArrayBuffer.isView(_)?T[A]=_.slice():T[A]=_.clone(),!0;{let R=T[A];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return T[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(b){let S=b.uniforms,M=0,T=16;for(let A=0,R=S.length;A<R;A++){let U=Array.isArray(S[A])?S[A]:[S[A]];for(let k=0,q=U.length;k<q;k++){let P=U[k],F=Array.isArray(P.value)?P.value:[P.value];for(let z=0,B=F.length;z<B;z++){let Y=F[z],j=g(Y),N=M%T,V=N%j.boundary,W=N+V;M+=V,W!==0&&T-W<j.storage&&(M+=T-W),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=j.storage}}}let _=M%T;return _>0&&(M+=T-_),b.__size=M,b.__cache={},this}function g(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",b),S}function y(b){let S=b.target;S.removeEventListener("dispose",y);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function w(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:w}}var NM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function FM(){return zi===null&&(zi=new oa(NM,16,16,Ds,bi),zi.name="DFG_LUT",zi.minFilter=fn,zi.magFilter=fn,zi.wrapS=Ii,zi.wrapT=Ii,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var lh=class{constructor(t={}){let{canvas:e=O0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=kn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=u,p=new Set([wc,Sc,bc]),g=new Set([kn,Mi,lo,co,yc,vc]),y=new Uint32Array(4),w=new Int32Array(4),b=new O,S=null,M=null,T=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,k=null,q=null,P=null,F=null;this._outputColorSpace=un;let z=0,B=0,Y=null,j=-1,N=null,V=new We,W=new We,Q=null,xt=new Ut(0),yt=0,dt=e.width,X=e.height,D=1,tt=null,ot=null,mt=new We(0,0,dt,X),St=new We(0,0,dt,X),wt=!1,nt=new no,ut=!1,it=!1,at=new Ee,gt=new O,ht=new We,I={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function K(){return Y===null?D:1}let L=n;function At(C,Z){return e.getContext(C,Z)}let Ct,E,v,G,J,et,vt,Mt,ft,pt,Et,Ht,It,Rt,Zt,jt,se,$,Pt,_t,Lt,Bt,bt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",fi,!1),L===null){let Z="webgl2";if(L=At(Z,C),L===null)throw At(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(C){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",fi,!1),ee("WebGLRenderer: "+C.message),C}function Jt(){Ct=new Hy(L),Ct.init(),Lt=new RM(L,Ct),E=new Dy(L,Ct,t,Lt),v=new EM(L,Ct),E.reversedDepthBuffer&&f&&v.buffers.depth.setReversed(!0),q=L.createFramebuffer(),P=L.createFramebuffer(),F=L.createFramebuffer(),G=new qy(L),J=new dM,et=new CM(L,Ct,v,J,E,Lt,G),vt=new Gy(R),Mt=new Z1(L),Bt=new Py(L,Mt),ft=new Wy(L,Mt,G,Bt),pt=new Zy(L,ft,Mt,Bt,G),$=new Yy(L,E,et),Zt=new Uy(J),Et=new fM(R,vt,Ct,E,Bt,Zt),Ht=new DM(R,J),It=new mM,Rt=new MM(Ct),se=new Iy(R,vt,v,pt,m,l),jt=new AM(R,pt,E),bt=new UM(L,G,E,v),Pt=new Ly(L,Ct,G),_t=new Xy(L,Ct,G),G.programs=Et.programs,R.capabilities=E,R.extensions=Ct,R.properties=J,R.renderLists=It,R.shadowMap=jt,R.state=v,R.info=G}x!==kn&&(A=new Jy(x,e.width,e.height,a,s,r));let Yt=new gf(R,L);this.xr=Yt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let C=Ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(C){C!==void 0&&(D=C,this.setSize(dt,X,!1))},this.getSize=function(C){return C.set(dt,X)},this.setSize=function(C,Z,ct=!0){if(Yt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=C,X=Z,e.width=Math.floor(C*D),e.height=Math.floor(Z*D),ct===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(dt*D,X*D).floor()},this.setDrawingBufferSize=function(C,Z,ct){dt=C,X=Z,D=ct,e.width=Math.floor(C*ct),e.height=Math.floor(Z*ct),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(x===kn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(V)},this.getViewport=function(C){return C.copy(mt)},this.setViewport=function(C,Z,ct,st){C.isVector4?mt.set(C.x,C.y,C.z,C.w):mt.set(C,Z,ct,st),v.viewport(V.copy(mt).multiplyScalar(D).round())},this.getScissor=function(C){return C.copy(St)},this.setScissor=function(C,Z,ct,st){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,Z,ct,st),v.scissor(W.copy(St).multiplyScalar(D).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(C){v.setScissorTest(wt=C)},this.setOpaqueSort=function(C){tt=C},this.setTransparentSort=function(C){ot=C},this.getClearColor=function(C){return C.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ct=!0){let st=0;if(C){let rt=!1;if(Y!==null){let Ot=Y.texture.format;rt=p.has(Ot)}if(rt){let Ot=Y.texture.type,Vt=g.has(Ot),Ft=se.getClearColor(),Wt=se.getClearAlpha(),$t=Ft.r,re=Ft.g,ue=Ft.b;Vt?(y[0]=$t,y[1]=re,y[2]=ue,y[3]=Wt,L.clearBufferuiv(L.COLOR,0,y)):(w[0]=$t,w[1]=re,w[2]=ue,w[3]=Wt,L.clearBufferiv(L.COLOR,0,w))}else st|=L.COLOR_BUFFER_BIT}Z&&(st|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&L.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",fi,!1),se.dispose(),It.dispose(),Rt.dispose(),J.dispose(),vt.dispose(),pt.dispose(),Bt.dispose(),bt.dispose(),Et.dispose(),Yt.dispose(),Yt.removeEventListener("sessionstart",Wf),Yt.removeEventListener("sessionend",Xf),Xs.stop()};function Oe(C){C.preventDefault(),Zu("WebGLRenderer: Context Lost."),U=!0}function Me(){Zu("WebGLRenderer: Context Restored."),U=!1;let C=G.autoReset,Z=jt.enabled,ct=jt.autoUpdate,st=jt.needsUpdate,rt=jt.type;Jt(),G.autoReset=C,jt.enabled=Z,jt.autoUpdate=ct,jt.needsUpdate=st,jt.type=rt}function fi(C){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ai(C){let Z=C.target;Z.removeEventListener("dispose",Ai),Um(Z)}function Um(C){Nm(C),J.remove(C)}function Nm(C){let Z=J.get(C).programs;Z!==void 0&&(Z.forEach(function(ct){Et.releaseProgram(ct)}),C.isShaderMaterial&&Et.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ct,st,rt,Ot){Z===null&&(Z=I);let Vt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ft=Bm(C,Z,ct,st,rt);v.setMaterial(st,Vt);let Wt=ct.index,$t=1;if(st.wireframe===!0){if(Wt=ft.getWireframeAttribute(ct),Wt===void 0)return;$t=2}let re=ct.drawRange,ue=ct.attributes.position,Xt=re.start*$t,be=(re.start+re.count)*$t;Ot!==null&&(Xt=Math.max(Xt,Ot.start*$t),be=Math.min(be,(Ot.start+Ot.count)*$t)),Wt!==null?(Xt=Math.max(Xt,0),be=Math.min(be,Wt.count)):ue!=null&&(Xt=Math.max(Xt,0),be=Math.min(be,ue.count));let tn=be-Xt;if(tn<0||tn===1/0)return;Bt.setup(rt,st,Ft,ct,Wt);let Ve,De=Pt;if(Wt!==null&&(Ve=Mt.get(Wt),De=_t,De.setIndex(Ve)),rt.isMesh)st.wireframe===!0?(v.setLineWidth(st.wireframeLinewidth*K()),De.setMode(L.LINES)):De.setMode(L.TRIANGLES);else if(rt.isLine){let xn=st.linewidth;xn===void 0&&(xn=1),v.setLineWidth(xn*K()),rt.isLineSegments?De.setMode(L.LINES):rt.isLineLoop?De.setMode(L.LINE_LOOP):De.setMode(L.LINE_STRIP)}else rt.isPoints?De.setMode(L.POINTS):rt.isSprite&&De.setMode(L.TRIANGLES);if(rt.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))De.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let xn=rt._multiDrawStarts,zt=rt._multiDrawCounts,An=rt._multiDrawCount,xe=Wt?Mt.get(Wt).bytesPerElement:1,si=J.get(st).currentProgram.getUniforms();for(let Ei=0;Ei<An;Ei++)si.setValue(L,"_gl_DrawID",Ei),De.render(xn[Ei]/xe,zt[Ei])}else if(rt.isInstancedMesh)De.renderInstances(Xt,tn,rt.count);else if(ct.isInstancedBufferGeometry){let xn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,zt=Math.min(ct.instanceCount,xn);De.renderInstances(Xt,tn,zt)}else De.render(Xt,tn)};function Hf(C,Z,ct,st){k!==null&&C.isNodeMaterial&&k.setObject(st,C),ut===!0&&Zt.setState(C,ct,!1),C.transparent===!0&&C.side===Ie&&C.forceSinglePass===!1?(C.side=Pn,C.needsUpdate=!0,tl(C,Z,st),C.side=Oi,C.needsUpdate=!0,tl(C,Z,st),C.side=Ie):tl(C,Z,st)}this.compile=function(C,Z,ct=null){ct===null&&(ct=C),k!==null&&k.renderStart(C,Z,ct),M=Rt.get(ct),M.init(Z),_.push(M),ct.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),C!==ct&&C.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(M.pushLight(rt),rt.castShadow&&M.pushShadow(rt))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),it=this.localClippingEnabled,ut=Zt.init(this.clippingPlanes,it),ut===!0&&Zt.setGlobalState(this.clippingPlanes,Z),k!==null&&jt.render(M.state.shadowsArray,ct,Z);let st=new Set;return C.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ot=rt.material;if(Ot)if(Array.isArray(Ot))for(let Vt=0;Vt<Ot.length;Vt++){let Ft=Ot[Vt];Hf(Ft,ct,Z,rt),st.add(Ft)}else Hf(Ot,ct,Z,rt),st.add(Ot)}),M=_.pop(),k!==null&&k.renderEnd(),st},this.compileAsync=function(C,Z,ct=null){let st=this.compile(C,Z,ct);return new Promise(rt=>{function Ot(){if(st.forEach(function(Vt){let Wt=J.get(Vt).currentProgram;(Wt===void 0||Wt.isReady())&&st.delete(Vt)}),st.size===0){rt(C);return}setTimeout(Ot,10)}Ct.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Ch=null;function Fm(C){Ch&&Ch(C)}function Wf(){Xs.stop()}function Xf(){Xs.start()}let Xs=new gp;Xs.setAnimationLoop(Fm),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(C){Ch=C,Yt.setAnimationLoop(C),C===null?Xs.stop():Xs.start()},Yt.addEventListener("sessionstart",Wf),Yt.addEventListener("sessionend",Xf),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(C,Z);let ct=Yt.enabled===!0&&Yt.isPresenting===!0,st=A!==null&&(Y===null||ct)&&A.begin(R,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Yt.enabled===!0&&Yt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Yt.cameraAutoUpdate===!0&&Yt.updateCamera(Z),Z=Yt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Z,Y),M=Rt.get(C,_.length),M.init(Z),M.state.textureUnits=et.getTextureUnits(),_.push(M),at.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),nt.setFromProjectionMatrix(at,xi,Z.reversedDepth),it=this.localClippingEnabled,ut=Zt.init(this.clippingPlanes,it),S=It.get(C,T.length),S.init(),T.push(S),Yt.enabled===!0&&Yt.isPresenting===!0){let Vt=R.xr.getDepthSensingMesh();Vt!==null&&Rh(Vt,Z,-1/0,R.sortObjects)}Rh(C,Z,0,R.sortObjects),S.finish(),k!==null&&k.updateLights(M.state.lightsArray),R.sortObjects===!0&&S.sort(tt,ot),H=Yt.enabled===!1||Yt.isPresenting===!1||Yt.hasDepthSensing()===!1,H&&se.addToRenderList(S,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ut===!0&&Zt.beginShadows();let rt=M.state.shadowsArray;if(jt.render(rt,C,Z),ut===!0&&Zt.endShadows(),(st&&A.hasRenderPass())===!1){let Vt=S.opaque,Ft=S.transmissive;if(M.setupLights(),Z.isArrayCamera){let Wt=Z.cameras;if(Ft.length>0)for(let $t=0,re=Wt.length;$t<re;$t++){let ue=Wt[$t];Yf(Vt,Ft,C,ue)}H&&se.render(C);for(let $t=0,re=Wt.length;$t<re;$t++){let ue=Wt[$t];qf(S,C,ue,ue.viewport)}}else Ft.length>0&&Yf(Vt,Ft,C,Z),H&&se.render(C),qf(S,C,Z)}Y!==null&&B===0&&(et.updateMultisampleRenderTarget(Y),et.updateRenderTargetMipmap(Y)),st&&A.end(R),C.isScene===!0&&C.onAfterRender(R,C,Z),Bt.resetDefaultState(),j=-1,N=null,_.pop(),_.length>0?(M=_[_.length-1],et.setTextureUnits(M.state.textureUnits),ut===!0&&Zt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,T.pop(),T.length>0?S=T[T.length-1]:S=null,k!==null&&k.renderEnd()};function Rh(C,Z,ct,st){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLightProbeGrid)M.pushLightProbeGrid(C);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(nt)){st&&ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(at);let Vt=pt.update(C),Ft=C.material;Ft.visible&&S.push(C,Vt,Ft,ct,ht.z,null,Z)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(nt))){let Vt=pt.update(C),Ft=C.material;if(st&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ht.copy(C.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),ht.copy(Vt.boundingSphere.center)),ht.applyMatrix4(C.matrixWorld).applyMatrix4(at)),Array.isArray(Ft)){let Wt=Vt.groups;for(let $t=0,re=Wt.length;$t<re;$t++){let ue=Wt[$t],Xt=Ft[ue.materialIndex];Xt&&Xt.visible&&S.push(C,Vt,Xt,ct,ht.z,ue,Z)}}else Ft.visible&&S.push(C,Vt,Ft,ct,ht.z,null,Z)}}let Ot=C.children;for(let Vt=0,Ft=Ot.length;Vt<Ft;Vt++)Rh(Ot[Vt],Z,ct,st)}function qf(C,Z,ct,st){let{opaque:rt,transmissive:Ot,transparent:Vt}=C;M.setupLightsView(ct),ut===!0&&Zt.setGlobalState(R.clippingPlanes,ct),st&&v.viewport(V.copy(st)),rt.length>0&&Qa(rt,Z,ct),Ot.length>0&&Qa(Ot,Z,ct),Vt.length>0&&Qa(Vt,Z,ct),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Yf(C,Z,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let Xt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new Bn(1,1,{generateMipmaps:!0,type:Xt?bi:kn,minFilter:Ps,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let Ot=M.state.transmissionRenderTarget[st.id],Vt=st.viewport||V;Ot.setSize(Vt.z*R.transmissionResolutionScale,Vt.w*R.transmissionResolutionScale);let Ft=R.getRenderTarget(),Wt=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();R.setRenderTarget(Ot),R.getClearColor(xt),yt=R.getClearAlpha(),yt<1&&R.setClearColor(16777215,.5),R.clear(),H&&se.render(ct);let re=R.toneMapping;R.toneMapping=vi;let ue=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),ut===!0&&Zt.setGlobalState(R.clippingPlanes,st),Qa(C,ct,st),et.updateMultisampleRenderTarget(Ot),et.updateRenderTargetMipmap(Ot),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let be=0,tn=Z.length;be<tn;be++){let Ve=Z[be],{object:De,geometry:xn,material:zt,group:An}=Ve;if(zt.side===Ie&&De.layers.test(st.layers)){let xe=zt.side;zt.side=Pn,zt.needsUpdate=!0,Zf(De,ct,st,xn,zt,An),zt.side=xe,zt.needsUpdate=!0,Xt=!0}}Xt===!0&&(et.updateMultisampleRenderTarget(Ot),et.updateRenderTargetMipmap(Ot))}R.setRenderTarget(Ft,Wt,$t),R.setClearColor(xt,yt),ue!==void 0&&(st.viewport=ue),R.toneMapping=re}function Qa(C,Z,ct){let st=Z.isScene===!0?Z.overrideMaterial:null;for(let rt=0,Ot=C.length;rt<Ot;rt++){let Vt=C[rt],{object:Ft,geometry:Wt,group:$t}=Vt,re=Vt.material;re.allowOverride===!0&&st!==null&&(re=st),Ft.layers.test(ct.layers)&&Zf(Ft,Z,ct,Wt,re,$t)}}function Zf(C,Z,ct,st,rt,Ot){k!==null&&rt.isNodeMaterial&&k.setObject(C,rt),C.onBeforeRender(R,Z,ct,st,rt,Ot),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),rt.onBeforeRender(R,Z,ct,st,C,Ot),rt.transparent===!0&&rt.side===Ie&&rt.forceSinglePass===!1?(rt.side=Pn,rt.needsUpdate=!0,R.renderBufferDirect(ct,Z,st,rt,C,Ot),rt.side=Oi,rt.needsUpdate=!0,R.renderBufferDirect(ct,Z,st,rt,C,Ot),rt.side=Ie):R.renderBufferDirect(ct,Z,st,rt,C,Ot),C.onAfterRender(R,Z,ct,st,rt,Ot)}function tl(C,Z,ct){Z.isScene!==!0&&(Z=I);let st=J.get(C),rt=M.state.lights,Ot=M.state.shadowsArray,Vt=rt.state.version,Ft=Et.getParameters(C,rt.state,Ot,Z,ct,M.state.lightProbeGridArray),Wt=Et.getProgramCacheKey(Ft),$t=st.programs;st.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,st.fog=Z.fog;let re=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;st.envMap=vt.get(C.envMap||st.environment,re),st.envMapRotation=st.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",Ai),$t=new Map,st.programs=$t);let ue=$t.get(Wt);if(ue!==void 0){if(st.currentProgram===ue&&st.lightsStateVersion===Vt)return Jf(C,Ft),ue}else Ft.uniforms=Et.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,ct,Ft),C.onBeforeCompile(Ft,R),ue=Et.acquireProgram(Ft,Wt),$t.set(Wt,ue),st.uniforms=Ft.uniforms;let Xt=st.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=Zt.uniform),Jf(C,Ft),st.needsLights=zm(C),st.lightsStateVersion=Vt,st.needsLights&&(Xt.ambientLightColor.value=rt.state.ambient,Xt.lightProbe.value=rt.state.probe,Xt.sunLights.value=rt.state.sun,Xt.sunLightShadows.value=rt.state.sunShadow,Xt.directionalLights.value=rt.state.directional,Xt.directionalLightShadows.value=rt.state.directionalShadow,Xt.spotLights.value=rt.state.spot,Xt.spotLightShadows.value=rt.state.spotShadow,Xt.rectAreaLights.value=rt.state.rectArea,Xt.ltc_1.value=rt.state.rectAreaLTC1,Xt.ltc_2.value=rt.state.rectAreaLTC2,Xt.pointLights.value=rt.state.point,Xt.pointLightShadows.value=rt.state.pointShadow,Xt.hemisphereLights.value=rt.state.hemi,Xt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Xt.sunShadowCascade.value=rt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=rt.state.spotLightMatrix,Xt.spotLightMap.value=rt.state.spotLightMap,Xt.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.lightProbeGrid=M.state.lightProbeGridArray.length>0,st.currentProgram=ue,st.uniformsList=null,ue}function $f(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=po.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Jf(C,Z){let ct=J.get(C);ct.outputColorSpace=Z.outputColorSpace,ct.batching=Z.batching,ct.batchingColor=Z.batchingColor,ct.instancing=Z.instancing,ct.instancingColor=Z.instancingColor,ct.instancingMorph=Z.instancingMorph,ct.skinning=Z.skinning,ct.morphTargets=Z.morphTargets,ct.morphNormals=Z.morphNormals,ct.morphColors=Z.morphColors,ct.morphTargetsCount=Z.morphTargetsCount,ct.numClippingPlanes=Z.numClippingPlanes,ct.numIntersection=Z.numClipIntersection,ct.vertexAlphas=Z.vertexAlphas,ct.vertexTangents=Z.vertexTangents,ct.toneMapping=Z.toneMapping}function Om(C,Z){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;b.setFromMatrixPosition(Z.matrixWorld);for(let ct=0,st=C.length;ct<st;ct++){let rt=C[ct];if(rt.texture!==null&&rt.boundingBox.containsPoint(b))return rt}return null}function Bm(C,Z,ct,st,rt){Z.isScene!==!0&&(Z=I),et.resetTextureUnits();let Ot=Z.fog,Vt=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Z.environment:null,Ft=Y===null?R.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:de.workingColorSpace,Wt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,$t=vt.get(st.envMap||Vt,Wt),re=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ue=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),Xt=!!ct.morphAttributes.position,be=!!ct.morphAttributes.normal,tn=!!ct.morphAttributes.color,Ve=vi;st.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ve=R.toneMapping);let De=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,xn=De!==void 0?De.length:0,zt=J.get(st),An=M.state.lights;if(ut===!0&&(it===!0||C!==N)){let Be=C===N&&st.id===j;Zt.setState(st,C,Be)}let xe=!1;st.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==An.state.version||zt.outputColorSpace!==Ft||rt.isBatchedMesh&&zt.batching===!1||!rt.isBatchedMesh&&zt.batching===!0||rt.isBatchedMesh&&zt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&zt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&zt.instancing===!1||!rt.isInstancedMesh&&zt.instancing===!0||rt.isSkinnedMesh&&zt.skinning===!1||!rt.isSkinnedMesh&&zt.skinning===!0||rt.isInstancedMesh&&zt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&zt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&zt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&zt.instancingMorph===!1&&rt.morphTexture!==null||zt.envMap!==$t||st.fog===!0&&zt.fog!==Ot||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Zt.numPlanes||zt.numIntersection!==Zt.numIntersection)||zt.vertexAlphas!==re||zt.vertexTangents!==ue||zt.morphTargets!==Xt||zt.morphNormals!==be||zt.morphColors!==tn||zt.toneMapping!==Ve||zt.morphTargetsCount!==xn||!!zt.lightProbeGrid!=M.state.lightProbeGridArray.length>0)&&(xe=!0):(xe=!0,zt.__version=st.version);let si=zt.currentProgram;xe===!0&&(si=tl(st,Z,rt),k&&st.isNodeMaterial&&k.onUpdateProgram(st,si,zt));let Ei=!1,ds=!1,wr=!1,Ae=si.getUniforms(),je=zt.uniforms;if(v.useProgram(si.program)&&(Ei=!0,ds=!0,wr=!0),st.id!==j&&(j=st.id,ds=!0),zt.needsLights){let Be=Om(M.state.lightProbeGridArray,rt);zt.lightProbeGrid!==Be&&(zt.lightProbeGrid=Be,ds=!0)}if(Ei||N!==C){v.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ae.setValue(L,"projectionMatrix",C.projectionMatrix),Ae.setValue(L,"viewMatrix",C.matrixWorldInverse);let ms=Ae.map.cameraPosition;ms!==void 0&&ms.setValue(L,gt.setFromMatrixPosition(C.matrixWorld)),E.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),N!==C&&(N=C,ds=!0,wr=!0)}if(zt.needsLights&&(An.state.sunShadowMap.length>0&&Ae.setValue(L,"sunShadowMap",An.state.sunShadowMap,et),An.state.directionalShadowMap.length>0&&Ae.setValue(L,"directionalShadowMap",An.state.directionalShadowMap,et),An.state.spotShadowMap.length>0&&Ae.setValue(L,"spotShadowMap",An.state.spotShadowMap,et),An.state.pointShadowMap.length>0&&Ae.setValue(L,"pointShadowMap",An.state.pointShadowMap,et)),rt.isSkinnedMesh){Ae.setOptional(L,rt,"bindMatrix"),Ae.setOptional(L,rt,"bindMatrixInverse");let Be=rt.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ae.setValue(L,"boneTexture",Be.boneTexture,et))}rt.isBatchedMesh&&(Ae.setOptional(L,rt,"batchingTexture"),Ae.setValue(L,"batchingTexture",rt._matricesTexture,et),Ae.setOptional(L,rt,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",rt._indirectTexture,et),Ae.setOptional(L,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",rt._colorsTexture,et));let ps=ct.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0)&&$.update(rt,ct,si),(ds||zt.receiveShadow!==rt.receiveShadow)&&(zt.receiveShadow=rt.receiveShadow,Ae.setValue(L,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Z.environment!==null&&(je.envMapIntensity.value=Z.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=FM()),ds){if(Ae.setValue(L,"toneMappingExposure",R.toneMappingExposure),zt.needsLights&&km(je,wr),Ot&&st.fog===!0&&Ht.refreshFogUniforms(je,Ot),Ht.refreshMaterialUniforms(je,st,D,X,M.state.transmissionRenderTarget[C.id]),zt.needsLights&&zt.lightProbeGrid){let Be=zt.lightProbeGrid;je.probesSH.value=Be.texture,je.probesMin.value.copy(Be.boundingBox.min),je.probesMax.value.copy(Be.boundingBox.max),je.probesResolution.value.copy(Be.resolution)}po.upload(L,$f(zt),je,et)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(po.upload(L,$f(zt),je,et),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ae.setValue(L,"center",rt.center),Ae.setValue(L,"modelViewMatrix",rt.modelViewMatrix),Ae.setValue(L,"normalMatrix",rt.normalMatrix),Ae.setValue(L,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let Be=st.uniformsGroups;for(let ms=0,Tr=Be.length;ms<Tr;ms++){let jf=Be[ms];bt.update(jf,si),bt.bind(jf,si)}}return si}function km(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function zm(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,Z,ct){let st=J.get(C);st.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),J.get(C.texture).__webglTexture=Z,J.get(C.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let ct=J.get(C);ct.__webglFramebuffer=Z,ct.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ct=0){Y=C,z=Z,B=ct;let st=null,rt=!1,Ot=!1;if(C){let Ft=J.get(C);if(Ft.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(L.FRAMEBUFFER,Ft.__webglFramebuffer),V.copy(C.viewport),W.copy(C.scissor),Q=C.scissorTest,v.viewport(V),v.scissor(W),v.setScissorTest(Q),j=-1;return}else if(Ft.__webglFramebuffer===void 0)et.setupRenderTarget(C);else if(Ft.__hasExternalTextures)et.rebindTextures(C,J.get(C.texture).__webglTexture,J.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let re=C.depthTexture;if(Ft.__boundDepthTexture!==re){if(re!==null&&J.has(re)&&(C.width!==re.image.width||C.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ot=!0);let $t=J.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[Z])?st=$t[Z][ct]:st=$t[Z],rt=!0):C.samples>0&&et.useMultisampledRTT(C)===!1?st=J.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?st=$t[ct]:st=$t,V.copy(C.viewport),W.copy(C.scissor),Q=C.scissorTest}else V.copy(mt).multiplyScalar(D).floor(),W.copy(St).multiplyScalar(D).floor(),Q=wt;if(ct!==0&&(st=q),v.bindFramebuffer(L.FRAMEBUFFER,st)&&v.drawBuffers(C,st),v.viewport(V),v.scissor(W),v.setScissorTest(Q),rt){let Ft=J.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ft.__webglTexture,ct)}else if(Ot){let Ft=Z;for(let Wt=0;Wt<C.textures.length;Wt++){let $t=J.get(C.textures[Wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,ct,Ft)}}else if(C!==null&&ct!==0){let Ft=J.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ft.__webglTexture,ct)}j=-1};function Kf(C){let Z=J.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=E.textureFormatReadable(C.format),Z.__typeReadable=E.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,ct,st,rt,Ot,Vt,Ft=0){if(!(C&&C.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Wt=Wt[Vt]),Wt){v.bindFramebuffer(L.FRAMEBUFFER,Wt);try{let $t=C.textures[Ft],re=$t.format,ue=$t.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft);let Xt=Kf($t);if(Xt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-st&&ct>=0&&ct<=C.height-rt&&L.readPixels(Z,ct,st,rt,Lt.convert(re),Lt.convert(ue),Ot)}finally{let $t=Y!==null?J.get(Y).__webglFramebuffer:null;v.bindFramebuffer(L.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ct,st,rt,Ot,Vt,Ft=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Vt!==void 0&&(Wt=Wt[Vt]),Wt)if(Z>=0&&Z<=C.width-st&&ct>=0&&ct<=C.height-rt){v.bindFramebuffer(L.FRAMEBUFFER,Wt);let $t=C.textures[Ft],re=$t.format,ue=$t.type;C.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ft);let Xt=Kf($t);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,be),L.bufferData(L.PIXEL_PACK_BUFFER,Ot.byteLength,L.STREAM_READ),L.readPixels(Z,ct,st,rt,Lt.convert(re),Lt.convert(ue),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let tn=Y!==null?J.get(Y).__webglFramebuffer:null;v.bindFramebuffer(L.FRAMEBUFFER,tn);let Ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await k0(L,Ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,be),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ot),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(be),L.deleteSync(Ve),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,ct=0){let st=Math.pow(2,-ct),rt=Math.floor(C.image.width*st),Ot=Math.floor(C.image.height*st),Vt=Z!==null?Z.x:0,Ft=Z!==null?Z.y:0;et.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,ct,0,0,Vt,Ft,rt,Ot),v.unbindTexture()},this.copyTextureToTexture=function(C,Z,ct=null,st=null,rt=0,Ot=0){let Vt,Ft,Wt,$t,re,ue,Xt,be,tn,Ve=C.isCompressedTexture?C.mipmaps[Ot]:C.image;if(ct!==null)Vt=ct.max.x-ct.min.x,Ft=ct.max.y-ct.min.y,Wt=ct.isBox3?ct.max.z-ct.min.z:1,$t=ct.min.x,re=ct.min.y,ue=ct.isBox3?ct.min.z:0;else{let je=Math.pow(2,-rt);Vt=Math.floor(Ve.width*je),Ft=Math.floor(Ve.height*je),C.isDataArrayTexture?Wt=Ve.depth:C.isData3DTexture?Wt=Math.floor(Ve.depth*je):Wt=1,$t=0,re=0,ue=0}st!==null?(Xt=st.x,be=st.y,tn=st.z):(Xt=0,be=0,tn=0);let De=Lt.convert(Z.format),xn=Lt.convert(Z.type),zt;Z.isData3DTexture?(et.setTexture3D(Z,0),zt=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(et.setTexture2DArray(Z,0),zt=L.TEXTURE_2D_ARRAY):(et.setTexture2D(Z,0),zt=L.TEXTURE_2D),v.activeTexture(L.TEXTURE0),v.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),v.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),v.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let An=v.getParameter(L.UNPACK_ROW_LENGTH),xe=v.getParameter(L.UNPACK_IMAGE_HEIGHT),si=v.getParameter(L.UNPACK_SKIP_PIXELS),Ei=v.getParameter(L.UNPACK_SKIP_ROWS),ds=v.getParameter(L.UNPACK_SKIP_IMAGES);v.pixelStorei(L.UNPACK_ROW_LENGTH,Ve.width),v.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ve.height),v.pixelStorei(L.UNPACK_SKIP_PIXELS,$t),v.pixelStorei(L.UNPACK_SKIP_ROWS,re),v.pixelStorei(L.UNPACK_SKIP_IMAGES,ue);let wr=C.isDataArrayTexture||C.isData3DTexture,Ae=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let je=J.get(C),ps=J.get(Z),Be=J.get(je.__renderTarget),ms=J.get(ps.__renderTarget);v.bindFramebuffer(L.READ_FRAMEBUFFER,Be.__webglFramebuffer),v.bindFramebuffer(L.DRAW_FRAMEBUFFER,ms.__webglFramebuffer);for(let Tr=0;Tr<Wt;Tr++)wr&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,J.get(C).__webglTexture,rt,ue+Tr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,J.get(Z).__webglTexture,Ot,tn+Tr)),L.blitFramebuffer($t,re,Vt,Ft,Xt,be,Vt,Ft,L.DEPTH_BUFFER_BIT,L.NEAREST);v.bindFramebuffer(L.READ_FRAMEBUFFER,null),v.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(rt!==0||C.isRenderTargetTexture||J.has(C)){let je=J.get(C),ps=J.get(Z);v.bindFramebuffer(L.READ_FRAMEBUFFER,P),v.bindFramebuffer(L.DRAW_FRAMEBUFFER,F);for(let Be=0;Be<Wt;Be++)wr?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,rt,ue+Be):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,rt),Ae?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ps.__webglTexture,Ot,tn+Be):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ps.__webglTexture,Ot),rt!==0?L.blitFramebuffer($t,re,Vt,Ft,Xt,be,Vt,Ft,L.COLOR_BUFFER_BIT,L.NEAREST):Ae?L.copyTexSubImage3D(zt,Ot,Xt,be,tn+Be,$t,re,Vt,Ft):L.copyTexSubImage2D(zt,Ot,Xt,be,$t,re,Vt,Ft);v.bindFramebuffer(L.READ_FRAMEBUFFER,null),v.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ae?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(zt,Ot,Xt,be,tn,Vt,Ft,Wt,De,xn,Ve.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(zt,Ot,Xt,be,tn,Vt,Ft,Wt,De,Ve.data):L.texSubImage3D(zt,Ot,Xt,be,tn,Vt,Ft,Wt,De,xn,Ve):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ot,Xt,be,Vt,Ft,De,xn,Ve.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ot,Xt,be,Ve.width,Ve.height,De,Ve.data):L.texSubImage2D(L.TEXTURE_2D,Ot,Xt,be,Vt,Ft,De,xn,Ve);v.pixelStorei(L.UNPACK_ROW_LENGTH,An),v.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe),v.pixelStorei(L.UNPACK_SKIP_PIXELS,si),v.pixelStorei(L.UNPACK_SKIP_ROWS,Ei),v.pixelStorei(L.UNPACK_SKIP_IMAGES,ds),Ot===0&&Z.generateMipmaps&&L.generateMipmap(zt),v.unbindTexture()},this.initRenderTarget=function(C){J.get(C).__webglFramebuffer===void 0&&et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?et.setTextureCube(C,0):C.isData3DTexture?et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?et.setTexture2DArray(C,0):et.setTexture2D(C,0),v.unbindTexture()},this.resetState=function(){z=0,B=0,Y=null,v.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function Us(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _e,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Sp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][f]);let m=Sp(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Sp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ne(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);a.setComponent(f+d,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var wp={duelist:{width:.32,hips:.17,arm:.86,boot:.105,dark:795696,cloth:2312283,armor:3765123,trim:11137756,accent:1166777,light:10878959,skin:14263425,shade:9920086,hair:4466463},breaker:{width:.45,hips:.23,arm:1.28,boot:.145,dark:2432040,cloth:5056824,armor:10045750,trim:16757627,accent:14371367,light:16767138,skin:11827031,shade:6897997,hair:3876661},arcanist:{width:.33,hips:.18,arm:.93,boot:.1,dark:2168120,cloth:4665444,armor:6635664,trim:15385211,accent:11631850,light:16374783,skin:10842713,shade:6439764,hair:14861779},ranger:{width:.28,hips:.174,arm:.82,boot:.096,dark:2108712,cloth:3041085,armor:6657604,trim:15780215,accent:11066465,light:15269800,skin:14854279,shade:12153942,hair:11948073},shade:{width:.265,hips:.152,arm:.83,boot:.092,dark:2168352,cloth:4268076,armor:7417921,trim:13800589,accent:13120854,light:16750753,skin:13276803,shade:8080982,hair:2102561},warden:{width:.405,hips:.218,arm:1.18,boot:.13,dark:1516354,cloth:2506361,armor:4024244,trim:15517308,accent:5410282,light:14543615,skin:11847387,shade:4609652,hair:2437967}},dr=i=>Math.max(0,Math.min(1,i)),Qn=i=>{let t=dr(i);return t*t*(3-2*t)},Tp=ho.lerp,Cp=new O(0,1,0),OM=new O(0,-1,0);function xf(i,t=0,e=0,n=0){let s=new pe;return s.position.set(t,e,n),i.add(s),s}function go(i,t,e,n,s,r,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e;c!==e&&e.dispose(),c.deleteAttribute("uv"),c.rotateX(o).rotateY(a).rotateZ(l).translate(n,s,r);let h=new Ut(t),d=new Float32Array(3*c.attributes.position.count);for(let f=0;f<d.length;f+=3)h.toArray(d,f);c.setAttribute("color",new Ne(d,3)),i.pieces.push(c)}function He(i,t,e,n,s,r,o,a,l=0,c=0,h=0){go(i,t,new bn(r,o,a),e,n,s,l,c,h)}function ae(i,t,e,n,s,r,o,a,l=0,c=0,h=0){go(i,t,new yi(1,0).scale(r,o,a),e,n,s,l,c,h)}function Pe(i,t,e,n,s,r,o,a,l=1,c=8,h=0){let d=new pn(r,o,a,c).scale(1,1,l);go(i,t,d,e,n,s,0,0,h)}function le(i,t,e,n,s,r,o=6){let a=new O(...e),l=new O(...n).sub(a),c=new pn(r,s,l.length(),o),h=new dn().setFromUnitVectors(Cp,l.clone().normalize());c.applyQuaternion(h),a.addScaledVector(l,.5),go(i,t,c,a.x,a.y,a.z)}function Fe(i,t,e,n,s,r=0,o=0,a=0){let l=new _i;l.moveTo(...e[0]);for(let h of e.slice(1))l.lineTo(...h);l.closePath();let c=new rr(l,{depth:s,bevelEnabled:!1});go(i,t,c,r,o,n,0,0,a)}function yf(i,t,e,n,s,r,o,a=0,l=0){go(i,t,new Fi(r,o,5,18),e,n,s,a,l)}function es(i,t,e,n,s,r){let o=[[0,r],[r*.68,0],[0,-r],[-r*.68,0]];Fe(i,t.trim,o,s,.02,e,n),ae(i,t.light,e,n,s+.027,r*.36,r*.58,r*.24)}function BM(i,t,e){let n=t.width;if(Pe(i,t.cloth,0,.335,0,n,n*.63,.59,.72,10),Pe(i,t.dark,0,.11,0,n*.73,n*.73,.12,.78,10),Pe(i,t.trim,0,.153,0,n*.74,n*.74,.022,.79,10),es(i,t,0,.113,n*.58,.052),e==="breaker"){ae(i,t.armor,0,.444,.125,.43,.235,.232);let s=[[-.32,.07],[0,-.032],[.32,.07],[.25,-.01],[0,-.1],[-.25,-.01]];for(let r=0;r<3;r++)Fe(i,r===0?t.trim:t.dark,s,.287,.027,0,.495-r*.09);es(i,t,0,.518,.321,.075),Pe(i,t.dark,0,.654,0,.224,.264,.108,.9,10),He(i,t.accent,.05,.009,.27,.222,.285,.04,-.12,0,-.14);return}if(e==="ranger"){Fe(i,t.armor,[[-.262,.59],[.214,.582],[.188,.235],[0,.172],[-.185,.258]],.155,.036),le(i,6505519,[-.24,.605,.188],[.162,.183,.202],.036,.028),es(i,t,-.11,.477,.215,.045),le(i,6898734,[-.255,.94,-.257],[.186,.116,-.231],.094,.077,8),le(i,t.trim,[-.255,.94,-.257],[-.221,.876,-.255],.099,.099,8);for(let s of[-.057,0,.052])le(i,t.trim,[-.223+s,.884,-.253],[-.389+s,1.194,-.269],.013,.013),ae(i,t.light,-.365+s,1.164,-.267,.033,.075,.018,0,0,.49);return}if(e==="shade"){Fe(i,t.armor,[[-.325,.606],[.29,.625],[.259,.482],[.08,.432],[-.275,.512]],.145,.055);for(let s of[-1,1])le(i,t.dark,[s*.263,.55,.195],[-s*.168,.187,.162],.037,.028),le(i,t.accent,[s*.25,.523,.22],[-s*.162,.193,.182],.009,.009);return}if(e==="warden"){let s=[[-.358,.572],[-.23,.651],[.23,.651],[.358,.572],[.27,.314],[0,.206],[-.27,.314]];Fe(i,t.skin,s,.17,.12),Fe(i,t.armor,s.map(([r,o])=>[r*.91,o*.86+.054]),.29,.034),es(i,t,0,.494,.329,.123);for(let r of[-1,1])le(i,t.trim,[r*.311,.52,.32],[0,.283,.322],.015,.015);Pe(i,t.skin,0,.646,0,.18,.235,.095,.85,10);return}for(let s of[-1,1]){let r=[s*n*.83,.59],o=[s*(e==="duelist"?-.11:.06),.245];Fe(i,t.armor,[r,[s*n,.515],[s*n*.67,.245],o],.168,.022),le(i,t.trim,[...r,.195],[...o,.195],.013,.017)}if(e==="duelist")Pe(i,t.accent,0,.657,.005,.177,.243,.13,.91,9,-.13),Fe(i,1485994,[[-.22,.062],[.206,.1],[.13,-.045],[.027,-.102],[-.115,-.042]],.166,.06,0,.617),He(i,t.light,.035,.652,.232,.214,.023,.008,0,0,.12);else{Pe(i,t.dark,0,.625,0,.153,.223,.106,.92,10),es(i,t,0,.512,.199,.085);for(let s of[-.2,.2])le(i,t.trim,[s,.555,.187],[s*.72,.417,.218],.011,.009),ae(i,t.accent,s*.72,.401,.225,.021,.041,.012)}}function kM(i,t,e){if(e==="warden"){ae(i,t.skin,0,.206,.006,.252,.279,.244),ae(i,t.armor,0,.311,.029,.259,.189,.242),Fe(i,t.shade,[[-.217,.24],[.217,.24],[.207,.049],[0,-.014],[-.207,.049]],.175,.08),He(i,t.dark,0,.194,.261,.343,.05,.039),He(i,t.light,0,.199,.285,.229,.019,.013);for(let n of[-1,1])le(i,t.trim,[n*.19,.238,.24],[n*.098,.064,.267],.019,.018),He(i,t.dark,n*.056,.09,.264,.022,.057,.021);Fe(i,t.trim,[[-.036,.25],[0,.306],[.036,.25],[0,.157]],.272,.033),le(i,t.trim,[0,.408,.107],[0,.526,-.109],.072,.042),ae(i,t.accent,0,.509,-.1,.083,.09,.233,-.29);return}if(e==="shade"){Pe(i,t.dark,0,-.023,0,.111,.133,.14),ae(i,t.armor,0,.197,-.02,.246,.267,.235),ae(i,t.cloth,0,.321,-.052,.249,.217,.24,-.19),Fe(i,t.dark,[[-.194,.257],[0,.289],[.194,.257],[.156,.058],[0,.012],[-.156,.058]],.177,.051);for(let n of[-1,1])He(i,t.light,n*.083,.204,.234,.079,.027,.012,0,0,n*.13),le(i,t.armor,[n*.02,.284,.229],[n*.193,.227,.218],.025,.035);Fe(i,t.accent,[[-.176,.135],[0,.166],[.176,.135],[.126,.072],[0,.035],[-.126,.072]],.222,.036);return}Pe(i,t.shade,0,-.036,0,.093,.1,.16),ae(i,t.skin,0,.167,.044,.214,.235,.197);for(let n of[-1,1])ae(i,t.shade,n*.183,.132,.028,.063,.087,.054),He(i,t.dark,n*.084,.195,.212,.075,.022,.012,0,0,n*.15),He(i,t.trim,n*.085,.196,.222,.021,.015,.007);if(ae(i,t.skin,0,.159,.221,.036,.052,.048),ae(i,t.hair,0,.263,-.016,.221,.198,.215),e==="ranger")le(i,t.hair,[-.135,.344,.098],[.17,.183,.136],.09,.007),le(i,15039033,[-.121,.362,.145],[.143,.215,.178],.038,.005),le(i,t.hair,[-.137,.306,.108],[-.179,.081,.088],.061,.01),ae(i,t.trim,-.187,.104,.125,.026,.041,.02),He(i,10111826,0,.079,.207,.055,.012,.016);else if(e==="duelist")le(i,t.hair,[.094,.337,.12],[-.206,.126,.145],.112,.006),le(i,10667476,[.065,.376,.142],[-.181,.164,.166],.039,.004),le(i,t.hair,[.109,.341,.132],[.21,.217,.106],.084,.01),ae(i,t.trim,-.198,.081,.097,.024,.04,.025),Fe(i,t.dark,[[-.177,.024],[.177,.017],[.142,-.052],[0,-.096],[-.12,-.068]],.135,.064,0,.09);else if(e==="breaker"){ae(i,t.dark,0,.189,-.02,.265,.291,.235),ae(i,t.armor,0,.295,.006,.264,.181,.251),Fe(i,t.dark,[[-.232,.07],[.232,.07],[.194,-.047],[0,-.131],[-.194,-.047]],.17,.091,0,.123),Fe(i,t.trim,[[-.211,.04],[0,0],[.211,.04],[.178,.002],[0,-.042],[-.178,.002]],.248,.023,0,.193),He(i,t.accent,0,.312,.087,.098,.202,.241,-.2);for(let n of[-1,1])He(i,t.light,n*.106,.182,.278,.105,.018,.012,0,0,n*.23),ae(i,t.armor,n*.209,.139,.07,.095,.181,.125,0,0,n*.2)}else{ae(i,t.hair,0,.062,.153,.135,.083,.093),le(i,t.hair,[-.022,.075,.18],[-.08,-.183,.155],.095,.008,5);for(let n of[-1,1])le(i,t.hair,[0,.131,.222],[n*.125,.066,.18],.022,.009);Pe(i,t.dark,0,.365,-.008,.448,.475,.045,.87,16,-.1),Pe(i,t.trim,0,.381,-.008,.455,.461,.021,.87,16,-.1),Pe(i,t.armor,0,.411,-.008,.262,.446,.056,.87,16,-.1),le(i,t.cloth,[.007,.435,-.01],[.086,.678,-.062],.257,.127,9),le(i,t.armor,[.083,.675,-.06],[.223,.855,-.122],.125,.006,8),Pe(i,t.trim,.014,.46,-.02,.221,.245,.034,.96,10,-.21),es(i,t,-.057,.469,.229,.068)}}function zM(i,t,e,n,s,r){let o=n.arm;if(Pe(i,n.cloth,0,-.169,0,o*.135,o*.109,.353),s==="breaker"){ae(i,n.armor,r*.033,-.058,.012,.257,.19,.217,0,0,r*.36),ae(i,n.trim,r*.092,.053,-.011,.165,.096,.166,0,0,r*.48);for(let a=0;a<2;a++)He(i,n.dark,r*.045,-.136-a*.066,.157,.238-a*.039,.045,.084,0,r*.21,r*.13)}else s==="warden"?(ae(i,n.skin,r*.063,-.056,.01,.233,.18,.198,0,0,r*.18),ae(i,n.armor,r*.11,-.028,.03,.185,.16,.187,0,0,r*.36),He(i,n.trim,r*.093,-.105,.171,.231,.042,.026,0,0,r*.32),He(t,n.skin,0,-.15,.051,.232,.235,.145)):(ae(i,n.armor,r*.024,-.061,.022,o*.181,.124,.145,0,0,r*.27),He(i,n.trim,r*.032,-.087,.129,o*.22,.032,.043,0,0,r*.28));Pe(t,n.dark,0,-.16,0,o*.113,o*.082,.317),He(t,n.armor,0,-.146,.091,o*.17,.226,.071),Pe(t,n.trim,0,-.25,0,o*.093,o*.092,.035),ae(e,s==="arcanist"?n.skin:n.dark,0,-.02,0,o*.09,.081,.087),s!=="arcanist"&&He(e,n.armor,0,-.002,.056,o*.13,.071,.029)}function VM(i,t,e,n,s){Pe(i,n.cloth,0,-.206,0,n.boot*1.38,n.boot*1.03,.437,.93),ae(t,n.armor,0,-.02,.05,n.boot*1.15,.121,.118),Pe(t,n.dark,0,-.214,0,n.boot,n.boot*.84,.415,.96),s==="breaker"||s==="warden"?(Fe(t,s==="warden"?n.skin:n.armor,[[-.125,.02],[.125,.02],[.091,-.289],[0,-.334],[-.091,-.289]],.075,.068,0,-.045),He(t,n.trim,0,-.181,.151,.033,.234,.023)):(He(t,n.armor,0,-.184,.083,.1,.249,.049),Pe(t,n.trim,0,-.097,0,n.boot*1.05,n.boot*1.05,.023)),ae(e,n.dark,0,-.027,.084,n.boot*1.14,.096,.207),He(e,n.dark,0,-.078,.057,n.boot*1.98,.055,.306),ae(e,n.armor,0,-.036,.188,n.boot*1.02,.06,.103)}var pr=[0,.898,-.128],Ap={ranger(i,t){let e=[[0,.07,.065],[0,.26,.108],[0,.52,.015],[0,.742,-.203],[0,.82,-.198],pr];Pe(i,t.dark,0,0,.037,.059,.059,.244);for(let n of[-1,1]){for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s];le(i,s%2?t.trim:t.armor,[r[0],r[1]*n,r[2]],[o[0],o[1]*n,o[2]],.066-s*.008,.058-s*.008)}ae(i,t.light,0,n*pr[1],pr[2],.038,.037,.042)}},shade(i,t){Pe(i,t.dark,0,-.013,0,.041,.041,.237),ae(i,t.accent,0,-.15,0,.05,.055,.046),le(i,t.trim,[-.117,.095,0],[.108,.16,0],.026,.022),Fe(i,16766417,[[-.079,.12],[.088,.127],[.141,.387],[.019,.738],[-.029,.452],[-.088,.351]],-.031,.063),Fe(i,t.armor,[[-.044,.157],[.06,.157],[.106,.395],[.019,.663],[.004,.399]],.032,.013)},warden(i,t){le(i,t.shade,[0,-.219,0],[0,.624,0],.062,.046),ae(i,t.trim,0,-.213,0,.073,.081,.073),Pe(i,t.dark,0,-.049,0,.07,.07,.248),Pe(i,t.trim,0,.451,0,.105,.075,.083),Pe(i,t.skin,0,.584,0,.135,.139,.27,1,8);for(let e=0;e<4;e++){let n=e*Math.PI/2;He(i,t.armor,Math.sin(n)*.113,.589,Math.cos(n)*.113,.145,.225,.115,0,n)}ae(i,t.trim,0,.735,0,.109,.078,.109)}};function GM(i,t){let e=[[-.347,.62],[-.253,.728],[.253,.728],[.347,.62],[.32,-.504],[0,-.744],[-.32,-.504]];Fe(i,t.trim,e,.039,.09),Fe(i,t.armor,e.map(([n,s])=>[n*.87,s*.91]),.127,.034),Fe(i,t.cloth,[[-.271,.49],[-.269,-.46],[0,-.655],[.268,-.46],[.268,.49],[0,.592]],.156,.021),es(i,t,0,.196,.176,.187),He(i,t.trim,0,-.244,.184,.061,.462,.018);for(let n of[-1,1]){le(i,t.skin,[0,-.106,.192],[n*.235,.056,.192],.019,.021);for(let s of[-.454,.47])ae(i,t.skin,n*.268,s,.165,.042,.048,.034)}He(i,t.shade,0,0,-.011,.27,.142,.106)}function Ep(i,t,e){if(Ap[e]){Ap[e](i,t);return}if(e==="arcanist"){le(i,t.dark,[0,-.88,0],[0,.975,0],.043,.052),le(i,t.armor,[0,-.82,.016],[0,.9,.016],.025,.03);for(let l of[-.86,-.42,.15,.9])Pe(i,t.trim,0,l,0,.062,.054,.066);yf(i,t.trim,0,1.145,0,.198,.022),yf(i,t.trim,0,1.145,0,.151,.015,0,Math.PI/2);for(let l of[-1,1])le(i,t.trim,[l*.028,.888,0],[l*.158,1.173,0],.031,.015);return}let n=e==="breaker",s=n?.316:.178,r=n?.208:.16;Pe(i,t.dark,0,n?-.145:-.029,0,n?.064:.043,n?.058:.045,n?.61:.34);for(let l=0;l<(n?8:4);l++)Pe(i,l%2?t.cloth:t.accent,0,.093-l*.068,0,n?.067:.049,n?.067:.049,.028);ae(i,t.trim,0,n?-.456:-.208,0,.063,.069,.059);for(let l of[-1,1])le(i,t.trim,[0,r,0],[l*s,r+(n?.113:-.053),0],n?.066:.041,.025);let o=n?[[-.153,r],[.153,r],[.239,.39],[.215,1.56],[0,1.83],[-.215,1.56],[-.239,.39]]:[[-.051,r],[.054,r],[.046,.75],[.003,1.205],[-.134,1.45],[-.099,1.154],[-.066,.75]],a=n?[[-.111,r],[.111,r],[.165,.4],[.148,1.526],[0,1.76],[-.148,1.526],[-.165,.4]]:[[-.039,r],[.053,r],[.044,.75],[.001,1.197],[-.131,1.441],[-.056,1.172],[-.032,.75]];Fe(i,n?16765332:14483455,o,n?-.059:-.025,n?.118:.05);for(let l of[-1,1]){let c=n?.06:.026;if(Fe(i,n?5650241:3434371,a,l*c+(l<0?-.006:0),.006),n){let h=[[-.023,.45],[.019,.45],[.011,1.536],[0,1.622],[-.012,1.536]];Fe(i,t.accent,h,l*(c+.007),.008);for(let d of[.54,.67,.8])es(i,t,0,d,l*(c+.016),.042)}}}function qt(i,t,e,{dip:n=0,lean:s=0,turn:r=0,tilt:o=0,step:a=0,offhand:l=null}={}){return{grip:i,free:t,blade:e,dip:n,lean:s,turn:r,tilt:o,step:a,offhand:l}}var Rp={duelist:qt([.46,.19,.31],[-.45,.3,.08],[1.17,.69,-.13]),breaker:qt([.395,.43,.27],null,[1.32,1.07,.12],{dip:.032,turn:.11}),arcanist:qt([.46,.26,.2],[-.36,.27,.18],[.58,1.4,0]),ranger:qt([.43,.25,.29],[-.39,.27,.17],[.45,1.39,-.32],{turn:.15}),shade:qt([.42,.25,.29],[-.43,.3,.27],[1.54,-.98,.1],{dip:.09,lean:.19,turn:-.12,offhand:[-1.57,-.94,-.14]}),warden:qt([.5,.26,.17],[-.43,.29,.36],[.52,1.13,-.18],{dip:.035,turn:-.12,offhand:[-.24,1.41,-.08]})},Oa={duelist:{fire:[qt([.55,.44,-.14],[-.44,.46,.35],[1.92,.38,.16],{turn:.39,tilt:-.09}),qt([.21,.51,.63],[-.53,.4,-.17],[.01,.16,.12],{lean:.21,turn:-.14,step:.35}),qt([-.16,.34,.45],[-.51,.25,-.18],[-1.74,.02,.14],{lean:.19,turn:-.51,step:.4})],slash:[qt([.21,.59,.41],[-.19,.62,.47],[-1.24,.57,.22],{dip:.13,lean:.17,turn:-.25}),qt([.25,.64,.59],[-.49,.44,.07],[-.02,.32,.34],{lean:.15,step:.3}),qt([.57,.7,.23],[-.44,.34,-.13],[1.52,.62,.2],{turn:.31,tilt:-.12,step:.26})],spell:[qt([.43,.36,-.2],[-.25,.53,.47],[.08,.15,-.27],{dip:.13,turn:.4,step:-.16}),qt([.29,.46,.73],[-.46,.51,-.25],[0,-.045,-.15],{dip:.12,lean:.39,turn:-.14,step:.7}),qt([.25,.41,.62],[-.45,.4,-.2],[0,-.11,-.1],{dip:.13,lean:.29,turn:-.12,step:.66})]},breaker:{fire:[qt([.57,.33,-.16],null,[1.97,.17,.3],{dip:.16,turn:.56,tilt:-.08}),qt([.23,.32,.6],null,[.025,.075,.26],{dip:.095,lean:.24,turn:-.15,step:.42}),qt([-.22,.36,.44],null,[-1.75,.09,.22],{dip:.12,lean:.24,turn:-.5,step:.39})],slash:[qt([.27,.91,.12],null,[.1,Math.PI-.85,.03],{dip:.04,lean:-.21,turn:.18,step:-.15}),qt([.17,.56,.61],null,[-.12,-.24,.1],{dip:.22,lean:.37,turn:-.08,step:.51}),qt([.13,.27,.61],null,[-.24,-.17,.12],{dip:.22,lean:.32,turn:-.12,step:.53})],spell:[qt([.22,1.03,-.04],null,[0,Math.PI-.23,-.02],{lean:-.26,turn:.02,step:-.13}),qt([.19,.44,.61],null,[0,-.15,.11],{dip:.18,lean:.45,turn:.02,step:.58}),qt([.2,.21,.57],null,[0,-.155,.11],{dip:.23,lean:.29,turn:.02,step:.58})]},arcanist:{fire:[qt([.42,.29,.03],[-.19,.56,.37],[.2,1.27,0],{dip:.03,turn:.16}),qt([.3,.37,.58],[-.21,.57,.62],[0,.59,.16],{lean:.17,turn:-.09,step:.23}),qt([.35,.26,.45],[-.27,.56,.43],[.14,.79,.11],{lean:.085,turn:-.14,step:.13})],slash:[qt([.32,.42,.38],[-.22,.52,.48],[-1.6,1.08,.35],{dip:.11,lean:.13}),qt([.34,.53,.45],[-.38,.62,.52],[-1.59,.52,.39],{dip:.16,lean:.23,step:.18}),qt([.39,.38,.39],[-.33,.48,.41],[-1.34,.92,.32],{dip:.12,lean:.17,step:.14})],spell:[qt([.37,.91,.15],[-.38,.87,.27],[0,1.43,.04],{lean:-.13,tilt:-.07}),qt([.39,.43,.53],[-.49,.57,.61],[-.09,.45,.13],{dip:.16,lean:.27,turn:-.07,step:.34}),qt([.44,.25,.47],[-.55,.43,.37],[.11,.69,.08],{dip:.19,lean:.22,tilt:.08,step:.24})]},ranger:{fire:[qt([.21,.48,.65],[.08,.54,.08],[-.09,1.49,-.15],{turn:-.09,step:.15}),qt([.21,.5,.69],[.07,.535,.03],[-.08,1.53,-.13],{turn:-.07,step:.16}),qt([.22,.47,.66],[-.04,.53,-.16],[-.11,1.57,-.21],{turn:-.12,step:.12})],slash:[qt([.25,.42,.57],[.09,.49,.09],[-.12,1.43,-.58],{dip:.18,lean:-.29,step:-.48}),qt([.22,.43,.66],[.05,.51,.04],[-.11,1.48,-.81],{lean:-.32,turn:-.13,tilt:.17,step:-.73}),qt([.25,.41,.58],[-.15,.57,-.08],[-.1,1.61,-.56],{dip:.16,lean:-.16,tilt:.09,step:-.55})],spell:[qt([.21,.61,.7],[.16,.654,-.125],[-.09,1.47,-.03],{turn:-.08,lean:.08,step:.31}),qt([.21,.55,.72],[.16,.608,-.15],[-.07,1.53,-.01],{turn:-.07,lean:.1,step:.4}),qt([.23,.66,.6],[-.07,.72,-.24],[.12,1.79,.14],{turn:-.22,lean:-.19,step:.53})]},shade:{fire:[qt([.48,.29,-.04],[-.29,.48,.48],[1.55,.13,.3],{dip:.14,turn:.33,offhand:[-1.47,-.52,.29]}),qt([.14,.49,.66],[-.39,.29,.36],[-.35,-.12,.3],{dip:.09,lean:.34,turn:-.18,step:.31,offhand:[-1.61,-.37,-.05]}),qt([-.17,.34,.49],[-.28,.46,.54],[-1.53,-.41,.1],{dip:.1,lean:.27,turn:-.43,step:.37,offhand:[.03,.29,-.36]})],slash:[qt([.43,.26,.11],[-.4,.28,.34],[1.89,-.41,.13],{dip:.28,lean:.36,turn:.29,step:-.36,offhand:[-1.29,-.41,.16]}),qt([.54,.25,.04],[-.52,.27,.15],[2.08,-.08,.16],{dip:.28,lean:.7,turn:.04,step:.75,offhand:[-2.05,.02,.22]}),qt([.39,.28,.47],[-.4,.19,.08],[1.11,-.54,-.12],{dip:.23,lean:.41,turn:-.26,step:.59,offhand:[-2.02,-.26,.17]})],spell:[qt([.33,.63,-.06],[-.15,.45,.54],[-.18,.08,-.15],{dip:.2,lean:.09,turn:.42,step:-.34,offhand:[-.65,-.41,-.16]}),qt([.19,.52,.76],[-.2,.46,.62],[.02,-.075,-.13],{dip:.14,lean:.5,turn:-.12,step:.68,offhand:[-.17,-.11,-.1]}),qt([.22,.38,.64],[-.36,.31,.45],[.13,-.58,-.14],{dip:.19,lean:.43,turn:-.23,step:.64,offhand:[-.71,-.57,.14]})]},warden:{fire:[qt([.48,.59,-.12],[-.37,.29,.46],[1.55,.69,-.12],{dip:.09,turn:.43,offhand:[-.16,1.54,-.09]}),qt([.29,.52,.66],[-.43,.31,.38],[.02,.35,-.23],{dip:.11,lean:.26,turn:-.08,step:.38,offhand:[-.37,1.47,.14]}),qt([-.15,.3,.48],[-.44,.31,.39],[-1.38,.16,.08],{dip:.1,lean:.22,turn:-.41,step:.38,offhand:[.11,1.51,.16]})],slash:[qt([.5,.29,.06],[-.17,.45,.56],[.57,1.37,-.18],{dip:.16,lean:.13,turn:-.12,step:-.12,offhand:[.13,1.6,.04]}),qt([.5,.29,.04],[-.16,.47,.61],[.58,1.38,-.19],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]}),qt([.5,.29,.04],[-.17,.43,.58],[.56,1.36,-.18],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]})],spell:[qt([.51,.34,-.05],[-.43,.31,.43],[1.06,1.35,.02],{dip:.21,lean:.34,turn:.14,step:-.28,offhand:[-.35,1.41,-.31]}),qt([.49,.38,.04],[-.18,.35,.7],[1.51,.97,.04],{dip:.18,lean:.49,turn:.12,step:.82,offhand:[-.12,1.82,-.17]}),qt([.45,.42,.16],[-.18,.3,.65],[1.06,1.17,-.08],{dip:.15,lean:.35,turn:.1,step:.71,offhand:[-.1,1.73,-.15]})]}};function Ns(i,t,e,n){for(let s of["dip","lean","turn","tilt","step"])i[s]=Tp(t[s],e[s],n);for(let s of["grip","free","blade","offhand"])if(i[s])for(let r=0;r<3;r++)i[s][r]=Tp(t[s][r],e[s][r],n)}function HM(i,t,e){let n=Rp[t],s=e.action,r=s&&Oa[t][s.key];if(!r){let m=t==="breaker"?Oa.breaker.spell[0]:Oa[t].slash[0],x=dr((e.guard??0)/.1);return Ns(i,n,m,x*(t==="breaker"?.35:1)),x}let[o,a,l]=r,c=Math.max(0,s.wind),h=Math.max(0,c-2),d=Math.max(1,s.recovery),f=Math.min(5,Math.max(1,d*.45)),u=s.age;if((t==="duelist"||t==="warden")&&s.key==="slash"){let m=u<c?Qn(u/2):1-Qn((u-c)/d);return Ns(i,n,o,m),m}return u<h?Ns(i,n,o,Qn(u/Math.max(1,h*.78))):u<c?Ns(i,o,a,Qn((u-h)/(c-h))):u<c+f?Ns(i,a,l,Qn((u-c)/f)):Ns(i,l,n,Qn((u-c-f)/Math.max(1,d-f))),u<c+f?1:1-Qn((u-c-f)/Math.max(1,d-f))}function _f(i,t,e,n,s){i.position.copy(t),s.subVectors(e,t),i.scale.y=s.length()/n,i.quaternion.setFromUnitVectors(OM,s.normalize())}function Ip(i,t,e){Object.hasOwn(wp,t)||(t="duelist");let n=wp[t],s=(Number(e)||0)*2.07,r=xf(i),o=xf(r),a=[],l=new Jn({vertexColors:!0,roughness:.67,metalness:.06}),c=t==="arcanist"?new Jn({vertexColors:!0,emissive:13735679,emissiveIntensity:.42,roughness:.28}):null;function h(dt,X,D,tt,ot=l){let mt=xf(dt,X,D,tt);return mt.pieces=[],a.push({part:mt,material:ot}),mt}let d=h(o,0,1.012,0),f=h(d,0,.02,0),u=h(f,0,.727,.035);Pe(d,n.dark,0,0,0,n.hips*1.28,n.hips*1.28,.202,.82),BM(f,n,t),kM(u,n,t);let m=[-1,1].map(dt=>{let X=h(f),D=h(f),tt=h(f);return zM(X,D,tt,n,t,dt),{side:dt,upper:X,lower:D,hand:tt}}),x=[-1,1].map(dt=>{let X=h(d,dt*n.hips,-.038,0),D=h(X,0,-.44,0),tt=h(D,0,-.43,0);return VM(X,D,tt,n,t),{side:dt,upper:X,lower:D,boot:tt}}),p=[],g;if(t==="ranger"&&(g=h(u,.08,.303,-.179),ae(g,n.trim,0,0,0,.09,.074,.076),le(g,n.hair,[.01,0,0],[.067,-.1,-.146],.082,.093,8),le(g,n.hair,[.067,-.1,-.146],[.19,-.252,-.213],.095,.079,8),le(g,n.hair,[.19,-.252,-.213],[.245,-.475,-.223],.078,.009,8),le(g,15038008,[.077,-.095,-.077],[.207,-.296,-.154],.03,.008)),t==="duelist"){let dt=h(f,-.146,.656,-.163),X=h(dt,.025,-.434,.016);Fe(dt,n.accent,[[-.105,.03],[.117,.019],[.138,-.23],[.106,-.465],[-.09,-.448]],-.015,.035),Fe(X,n.accent,[[-.118,.03],[.096,.025],[.132,-.26],[.064,-.46],[-.014,-.325],[-.071,-.41]],-.016,.03),le(dt,n.light,[.077,0,.027],[.108,-.442,.025],.012,.01),le(X,n.light,[.065,0,.027],[.099,-.272,.024],.011,.008),p.push(dt,X)}else{let dt=t==="arcanist";for(let X of[-1,1]){let D=h(d,X*n.hips*1.02,.068,dt?-.144:.114),tt=dt?.755:t==="shade"?.48:t==="ranger"?.349:.412;Fe(D,n.armor,[[-.13,0],[.137,0],[.162,-tt*.72],[.089,-tt],[-.162,-tt*.91]],-.039,.078);for(let ot of[-.046,.046])le(D,n.trim,[.12,-.022,ot],[.139,-tt*.71,ot],.015,.012),le(D,n.trim,[.139,-tt*.71,ot],[.087,-tt+.019,ot],.012,.009);if(dt)es(D,n,0,-.61,-.06,.072);else for(let ot=1;ot<4;ot++)He(D,n.dark,0,-ot*.09,.046,.226,.028,.049);p.push(D)}}let y=h(f);y.rotation.order="YXZ",Ep(y,n,t);let w;(t==="shade"||t==="warden")&&(w=h(f),w.rotation.order="YXZ",t==="shade"?Ep(w,n,t):GM(w,n));let b,S,M,T,_,A=new O(0,0,1);if(t==="ranger"){M=new O,T=new O,_=new O,b=[-1,1].map(dt=>{let X=h(y,pr[0],dt*pr[1],pr[2]);return le(X,n.light,[0,0,0],[0,-1,0],.008,.008,4),X}),S=h(y),le(S,n.trim,[0,0,0],[0,0,.915],.015,.012,5),ae(S,n.light,0,0,.915,.048,.034,.133);for(let dt of[-1,1])He(S,n.accent,0,dt*.026,.078,.012,.035,.118)}let R,U=t==="shade"?new Re({vertexColors:!0,transparent:!0,depthWrite:!1}):null;if(U){R=h(r,0,0,0,U);for(let[dt,X,D,tt]of[[0,.8,3.6,.15],[-.3,.51,2.8,.12],[.31,1.19,2,.075]])ae(R,n.accent,dt,X,-D*.5,tt,tt*.42,D*.53);R.visible=!1}let k,q;if(t==="arcanist"){k=h(y,0,1.145,0,c),ae(k,n.accent,0,0,0,.105,.177,.105),ae(k,n.light,0,.042,0,.068,.116,.073,.12,.52),q=h(y,0,1.145,0,c),yf(q,16243450,0,0,0,.268,.013);for(let[dt,X]of[[.269,0],[0,.269],[-.269,0],[0,-.269]])ae(q,n.light,dt,X,0,.043,.045,.019);q.visible=!1}for(let{part:dt,material:X}of a){let D=new fe(Us(dt.pieces),X);D.castShadow=X===l,D.receiveShadow=X===l,dt.add(D);for(let tt of dt.pieces)tt.dispose();delete dt.pieces}let P=qt([0,0,0],t==="breaker"?null:[0,0,0],[0,0,0],{offhand:w?[0,0,0]:null}),F=new O,z=new O,B=new O,Y=new O,j=new O,N,V,W,Q=-1/0;function xt(dt,X,D=!0){let tt=dt.hp<=0;tt?N??=X:N=void 0;let ot=tt?Qn((X-N)/.44):0,mt=dr(Math.hypot(dt.vx??0,dt.vz??0)/4.5),St=dr((dt.dash??0)/.16),wt=dr((dt.hit??0)/.18),nt=dr((dt.stun??0)/.25),ut=dt.height??0,it=dr(ut/.9),at=X*14.6+s,gt=HM(P,t,dt);if(t==="duelist"){let E=dt.stats?.parry??0;(X<Q||E<V||dt.action||St)&&(W=void 0),X>=Q&&E>V&&(W=X),V=E,Q=X;let v=X-(W??-1/0);if(!tt&&!dt.action&&!St&&v<.22){let[,G,J]=Oa.duelist.slash;gt=1-Qn((v-.06)/.16),v<.06?Ns(P,G,J,Qn(v/.06)):Ns(P,J,Rp.duelist,1-gt)}}let ht=mt*(1-gt*.73);r.position.set(dt.x,ut,dt.z),r.rotation.y=dt.action?.angle??dt.angle,o.position.set(0,ot*.108,0),o.rotation.set(1.37*ot-wt*.14,0,-.34*ot),d.position.y=1.012+Math.sin(X*4.3+s)*.018+Math.abs(Math.sin(at))*ht*.05-P.dip-St*.125-nt*.06,f.rotation.set(P.lean+ht*.19+St*.4-wt*.21,P.turn-Math.sin(at)*ht*.14,P.tilt+wt*.2+Math.cos(at)*ht*.08),u.rotation.set(-ht*.13-St*.23-P.lean*.44,-P.turn*.65,-f.rotation.z*.48);for(let{side:E,upper:v,lower:G,boot:J}of x){let et=Math.sin(at)*E;v.rotation.set(-E*.16+et*.75*ht-E*(P.step*.59+St*.53)-it*(E>0?.82:.29)-P.dip*1.4,E*.1,E*(.07+Math.abs(P.step)*.11)),G.rotation.x=.145+Math.max(0,-et)*.72*ht+St*.34+it*(E>0?.53:.92)+P.dip*2.15,J.rotation.x=-v.rotation.x*.78-G.rotation.x*.75}for(let[E,v]of p.entries()){let G=Math.sin(X*(7+ht*4)+s-E*1.56);if(t==="duelist")v.rotation.set((E?-.13:1.06+ht*.35+St*.41)+G*(.14+ht*.15),-P.turn*(E?.79:.57)+G*.14,(E?-.14:.33)+G*.15);else{let J=E?1:-1;v.rotation.set((t==="arcanist"?.29:-.11)+ht*.32+St*.48+G*.08,-P.turn*.22,J*(.17+it*.3)+G*.07)}}g&&(g.rotation.x=ht*.55+St*.61+it*.32+Math.sin(X*9)*.09,g.rotation.z=P.turn*.39+Math.cos(at)*(.06+ht*.22));let[I,H,K]=P.blade,[L,At,Ct]=P.grip;y.position.set(L,At+Math.sin(at)*ht*.047,Ct-St*(1-gt)*.34),y.rotation.set(Math.PI/2-H-St*(1-gt)*.48,I,K),z.copy(Cp).applyQuaternion(y.quaternion);for(let{side:E,upper:v,lower:G,hand:J}of m){j.set(E*n.width,.578,.007),E>0?Y.copy(y.position):P.free?(Y.fromArray(P.free),Y.z+=Math.sin(at)*ht*.12-St*(1-gt)*.36):Y.copy(y.position).addScaledVector(z,-.274),z.subVectors(Y,j);let et=z.length();z.normalize();let vt=t==="breaker"?.397:.355,Mt=t==="breaker"?.359:.323,ft=Math.max(1,et/(vt+Mt-.015)),pt=vt*ft,Et=Mt*ft,Ht=Math.min(pt,(et*et+pt*pt-Et*Et)/(2*Math.max(et,Math.abs(pt-Et)+.001)));if(F.set(E*.84,-.63,-.28),F.addScaledVector(z,-F.dot(z)).normalize(),B.copy(j).addScaledVector(z,Ht).addScaledVector(F,Math.sqrt(Math.max(0,pt*pt-Ht*Ht))),_f(v,j,B,.353,F),_f(G,B,Y,.317,F),J.position.copy(Y),J.quaternion.copy(E>0||!P.free?y.quaternion:G.quaternion),E<0&&w){let[It,Rt,Zt]=P.offhand;w.position.copy(Y),w.rotation.set(Math.PI/2-Rt,It,Zt),J.quaternion.copy(w.quaternion)}}if(b){let E=dt.action,v=!tt&&E&&Oa.ranger[E.key]&&E.age<E.wind,G=E?Qn((E.age-E.wind)/3):1;M.set(0,.027,pr[2]-(1-G)*.09),v&&(Y.copy(m[0].hand.position).sub(y.position),S.quaternion.copy(y.quaternion).invert(),Y.applyQuaternion(S.quaternion),M.lerp(Y,Qn(E.age/Math.max(1,E.wind*.53))));for(let J of b)_f(J,J.position,M,1,z);S.visible=!!v,v&&(S.position.copy(M),T.subVectors(_.set(0,.045,.109),M).normalize(),S.quaternion.setFromUnitVectors(A,T),S.scale.z=Math.max(1,M.length()/.75))}if(R){let E=dt.action,v=E?.age-E?.wind;R.visible=D&&!tt&&E?.key==="slash"&&v>=0&&v<8,R.visible&&(U.opacity=.6*(1-Qn(v/8)),R.scale.set(1+v*.09,1,1))}if(k){let E=dt.action?gt:0;k.rotation.y=X*(.8+E*2.3),k.scale.setScalar(1+E*.16+.055*Math.sin(X*6)),c.emissiveIntensity=.33+E*.53,q.visible=!tt&&E>.06&&dt.action?.key!=="fire",q.visible&&(q.rotation.set(X*.39,X*1.8,X*.87),q.scale.setScalar(.73+E*.47))}}function yt(){r.removeFromParent();for(let{part:dt}of a)for(let X of dt.children)X.isMesh&&X.geometry.dispose();l.dispose(),c?.dispose(),U?.dispose()}return{update:xt,dispose:yt}}var WM={ranger:[3717745,16770714,2],shade:[13115737,16759429,2],warden:[4491484,16766327,1],duelist:[2348742,11534322,2],breaker:[16338206,16760643,1],arcanist:[11757823,16771505,0],prism:[12026879,16768902,0],forge:[16730395,16759362,1],flock:[1308090,13762553,2]};function Pp(i){let t=[],e=[];function n(l,c,h,d){for(let f of[l,c,h])t.push(...f),e.push(d)}function s(l,c,h,d,f,u=0){let m=[l-c,0,h],x=[l+c,0,h],p=[l+c+u,0,d],g=[l-c+u,0,d];n(m,x,p,f),n(m,p,g,f)}let r=2*Math.PI;for(let l=0;l<120;l++){let c=l*r/120;s(c,.027,.925,.933,0),s(c,.016,.984,1,1),s(c,.006,.87,l%5?.91:.97,1),l%5===0&&n([c-.086,0,.84],[c+.086,0,.84],[c,0,.66],2),l%10===0&&(s(c,.008,.23,.84,0,.52),s(c,-.008,.23,.84,0,-.52));let h=.52+.4*(l*73%127)/127,d=.3+l*19%37/37;n([c-.022,0,h],[c+.028,0,h+.04],[c+.014,d,h],3)}let o=new _e;o.setAttribute("position",new Kt(t,3)),o.setAttribute("tag",new Kt(e,1));let a=[0,1].map(()=>{let l=new Je({transparent:!0,depthWrite:!1,side:Ie,blending:jn,uniforms:{phase:{value:0},styleId:{value:0},ink:{value:new Ut},edge:{value:new Ut}},vertexShader:`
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
    }`});l.forceSinglePass=!0;let c=new fe(o,l);return c.frustumCulled=!1,c.visible=!1,i.add(c),c});return{start(l){let c=WM[l.kind];if(!c)return;let h=a[l.seat],d=h.material.uniforms;h.visible=!0,h.position.set(l.x,0,l.z);let f=l.type==="swing"?Math.min(l.r,3.35):l.kind==="forge"?4.65:3.4;h.scale.set(f,1,f),d.ink.value.setHex(c[0]),d.edge.value.setHex(c[1]),d.styleId.value=c[2],d.phase.value=0},update(l){for(let c of a)if(c.visible){let h=c.material.uniforms.phase;h.value+=l/.92,h.value>=1&&(c.visible=!1)}},reset(){for(let l of a)l.visible=!1}}}var Ba=25.8,ka=14.4,uh=Math.PI*2,vf=2436153,ns=4805216,mr=1119004,Mf=9729610,Lp=6939366,Dp=15890349;function Up(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function XM(){let i=document.createElement("canvas");i.width=1536,i.height=864;let t=i.getContext("2d");t.scale(i.width/Ba,i.height/ka),t.translate(Ba/2,ka/2);let e=Up(5219),n=(l,c,h,d,f)=>{t.fillStyle=l,t.fillRect(c,h,d,f)},s=(l,c,h)=>{t.strokeStyle=l,t.lineWidth=c,t.beginPath(),t.moveTo(...h[0]);for(let d=1;d<h.length;d++)t.lineTo(...h[d]);t.stroke()},r=(l,c,h,d,f=1)=>{t.save(),t.translate(l,c),t.scale(1,f);let u=t.createRadialGradient(0,0,0,0,0,h);u.addColorStop(0,d),u.addColorStop(1,"#00000000"),n(u,-h,-h,h*2,h*2),t.restore()};n("#202734",-13,-7.3,26,14.6),r(1,0,13,"#45536d47",.66),r(-10,-5,5.8,"#36a9b35c",.58),r(11.2,-4,5,"#a5327755",.9),r(-11.8,4.7,4.2,"#2b758b71",.57),r(8.2,7.8,6.7,"#9c40565f",.58);for(let l=0;l<240;l++){let c=e()*26-13,h=e()*14.5-7.25;r(c,h,.3+e()*2.2,l%4===0?"#7492a327":"#090e1927",.08+e()*.48)}for(let l=0;l<18500;l++){let c=e()*26-13,h=e()*14.5-7.25;n(l%3===0?"#bacbd718":"#080d171e",c,h,.011+e()*.061,.007+e()*.017)}for(let[l,c,h]of[[-10.3,-6.85,"#6ae8eb"],[9.7,-6.78,"#ee77ba"],[-12.2,2.1,"#88d7e2"],[11.5,4.9,"#de75aa"],[-6.8,6.7,"#6ae8eb"]]){r(l,c,2.9,h+"46",.62);for(let d=0;d<95;d++){let f=(e()-.65)*2.25,u=.12+Math.abs(f)*.63;t.globalAlpha=Math.pow(e(),3)*.43*(1-Math.min(.95,Math.abs(f)/1.5)),n(h,l+(e()-.5)*u*3.5,c+f,.03+e()*u,.008+e()*.032)}t.globalAlpha=1}for(let l of[-5.87,5.82]){s("#09111eae",.043,[[-13,l],[13,l]]),s("#73808b48",.015,[[-13,l+.04],[13,l+.04]]);for(let c of[-8.1,-2.69,2.72,8.16]){let h=Math.sign(l);s("#09111e8c",.035,[[c,l],[c,l+h*1.5]]),n("#5a657674",c+.13,l+h*.28,.052,.052)}}for(let l of[-11.55,11.55])s("#0b131fc2",.048,[[l,-5.86],[l,5.85]]),s("#62788350",.017,[[l+.045,-5.86],[l+.045,5.85]]);t.strokeStyle="#a58a5674",t.lineWidth=.04,t.strokeRect(-12.72,-7.01,25.44,14.02);for(let l of[-1,1]){for(let c of[-11,11]){let h=l*6.52;n("#131822",c-1.31,h-.23,2.62,.46),t.save(),t.beginPath(),t.rect(c-1.31,h-.23,2.62,.46),t.clip();for(let d=-4;d<=4;d++)s("#bb98598d",.125,[[c+d*.34-.14,h+.28],[c+d*.34+.14,h-.28]]);t.restore()}for(let c of[-2.8,0,2.8]){let h=l*12.16;s("#5f879486",.04,[[h-.19,c-.2],[h,c],[h-.19,c+.2]]),s("#5f879486",.04,[[h+.04,c-.2],[h+.23,c],[h+.04,c+.2]])}}t.save(),t.translate(0,-.24);let o=(l,c,h,d,f)=>{t.strokeStyle=d,t.lineWidth=f,t.beginPath(),t.arc(0,0,l,c,h),t.stroke()};o(3.57,0,uh,"#649d9c73",.024),o(2.89,0,uh,"#bb9f6b73",.029);for(let l=0;l<4;l++)o(3.36,.11,Math.PI/2-.11,"#c3a875dc",.048),o(3.44,.26,Math.PI/2-.26,"#7cb4ae96",.02),s("#a5b9aa9c",.043,[[-.19,-3.37],[0,-3.55],[.19,-3.37],[0,-3.19],[-.19,-3.37]]),s("#b29b7592",.026,[[0,-3.68],[0,-4.01],[-.23,-4.24],[0,-4.45],[.23,-4.24],[0,-4.01]]),t.rotate(Math.PI/2);for(let l=0;l<32;l++)s(l%4?"#aba47d73":"#dfbb83aa",.028,[[0,-3.23],[0,l%4?-3.1:-3.02]]),t.rotate(uh/32);for(let l=0;l<4;l++)t.fillStyle="#417f801c",t.strokeStyle="#89bfada9",t.lineWidth=.037,t.beginPath(),t.moveTo(0,-.36),t.bezierCurveTo(-1.43,-.84,-1.16,-1.77,0,-2.63),t.bezierCurveTo(1.16,-1.77,1.43,-.84,0,-.36),t.fill(),t.stroke(),s("#c8aa76ac",.028,[[0,-.64],[.27,-1.37],[0,-2.18],[-.27,-1.37],[0,-.64]]),t.rotate(Math.PI/2);o(.32,0,uh,"#bda272be",.032),t.restore();let a=new ir(i);return a.colorSpace=un,a.anisotropy=4,a}function Fs(){let i=[];function t(e,n,s,r,o,a=0,l=0,c=!0){let h=e.index?e.toNonIndexed():e;h!==e&&e.dispose(),h.rotateZ(l).rotateY(a).translate(s,r,o);let d=h.getAttribute("normal"),f=new Float32Array(d.count*3),u=new Ut(n);for(let m=0;m<d.count;m++){let x=c?.52+.48*Math.max(0,d.getY(m))+.2*Math.max(0,d.getZ(m)):1;f[m*3]=u.r*x,f[m*3+1]=u.g*x,f[m*3+2]=u.b*x}h.setAttribute("color",new Ne(f,3)),h.deleteAttribute("uv"),h.deleteAttribute("normal"),i.push(h)}return{add:t,box:(e,n,s,r,o,a,l,c=0,h=0)=>t(new bn(r,o,a),l,e,n,s,c,h),cylinder:(e,n,s,r,o,a,l,c=8)=>t(new pn(r,o,a,c),l,e,n,s,Math.PI/c),finish(){let e=Us(i);for(let n of i)n.dispose();return e}}}function qM(i,t){let e=Up(611),n=[3285307,2110535,2504014,3746119,1585982],s=[16489393,9100516,15384485,8303568,11045841],r=new Ut;function o(a,l,c,h,d,f,u){let x=c- -18,p=n[f%n.length];i.box(a,-18+x/2,l,h,x,d,p),i.box(a,c+.04,l,h+.1,.14,d+.1,u?2698566:3356751),i.box(a+h*.17,c+.22,l-d*.12,h*.47,.32,d*.54,p),i.box(a-h*.43,c-x/2,l+d/2+.015,.07,x,.055,3617863),f%4===0&&(i.box(a-h*.19,c+.6,l-d*.1,.053,1.25,.055,5720936),t.box(a-h*.19,c+1.21,l-d*.1,.1,.13,.09,14772634));let g=Math.max(2,Math.floor(h/.39)),y=Math.min(10,Math.floor(x/.46));for(let w=0;w<y;w++){let b=c-.27-w*.43;for(let S=0;S<g;S++){if(e()>(u?.51:.64))continue;let M=a+h*((S+.5)/g-.5);r.set(s[Math.floor(e()*s.length)]).multiplyScalar(u?.24+e()*.36:.36+e()*.54);let T=new $e(.08+e()*.11,.063+e()*.073);t.add(T,r,M,b,l+d/2+.017,0,0,!1)}}if(!u&&f%3===1){let w=f%2?7007713:16414904;i.box(a+h*.29,c-.64,l+d/2+.06,.25,.94,.12,4469837);for(let b=0;b<4;b++)t.box(a+h*.29,c-.31-b*.19,l+d/2+.131,.16,.062,.03,w)}if(!u&&f%5===2){let w=f%2?5821914:16082594;t.box(a,c-.13,l+d/2+.08,h*.83,.035,.026,w),t.box(a,c-.24,l+d/2+.08,h*.54,.019,.022,w)}}for(let a=0;a<3;a++)for(let l=0;l<16;l++){let c=-12.1-a*4.7-e()*1.6,h=(l-7.5)*2.43+(e()-.5)*1.1,d=-8.02-a*1.05+(e()-.5)*2,f=((c+.55)*.826-d)/.563;o(h,c,f,1.14+e()*.94,1.1+e()*.95,l+a*16,a>0)}for(let a of[-1,1])for(let l=0;l<9;l++){let c=a*(14.62+e()*1),h=-9.1+l*2.35;o(c,h,-1.3-e()*4,1.62+e(),1.4+e(),l+61,!1)}for(let a=0;a<15;a++){let l=8.42+e()*1.26;o((a-7)*2.67,l,-.12-e()*2.56,1.18+e()*1.2,1.28+e()*.8,a+73,!1)}}function YM(i,t,e){i.box(0,-.9,0,Ba+.4,1.74,ka+.36,2433846),i.box(0,-.24,0,Ba+.58,.23,ka+.54,ns);for(let n of[-1,1]){let s=n*7.31,r=n<0?.68:.43,o=n<0?Lp:Dp;i.box(0,.043,s,26.03,.13,.23,mr),i.box(0,r,s,26.05,.086,.13,Mf),i.box(0,r*.51,s,26.05,.055,.084,1843244);for(let d=-8;d<=8;d++){let f=d*1.59;i.box(f,r*.49,s,.078,r,.089,ns),i.box(f+.33,r+.011,s,.31,.072,.141,mr),d%2===0&&(t.box(f,-.078,s+n*.181,.91,.026,.045,o),t.box(f,.078,s-n*.16,.48,.017,.039,o))}let a=n*13.02;i.box(a,.42,0,.14,.09,14.68,Mf),i.box(a,.07,0,.23,.16,14.68,mr);for(let d=-4;d<=4;d++){let f=d*1.61;i.box(a,.23,f,.092,.48,.072,ns),i.box(a,.425,f+.31,.15,.078,.31,mr),t.box(a-n*.16,.075,f,.04,.024,.49,o)}let l=n*11.94,c=-7.51,h=n<0?1.47:1.24;i.box(l,.01,c,.57,.31,.47,vf),i.box(l,h*.87,c,.066,h*1.76,.066,ns),i.box(l,h*1.27,c,1.1,.049,.061,ns),i.box(l,h*1.58,c,.51,.038,.043,ns),e.box(l,h*1.79,c,.115,.15,.115,n<0?Dp:Lp);for(let d of[-1,1])i.box(l+d*.43,h*.55,c,.037,h*1.26,.041,ns,0,d*.44);for(let d=0;d<3;d++){let f=-6.9+d*.36,u=n*(8.73+d*.08);i.box(u,.14,f,2.14,.23,.21,vf),i.box(u,.259,f,2.04,.024,.146,ns);for(let m=-1;m<=1;m++)i.box(u+m*.71,.145,f,.053,.28,.24,mr)}}}function ZM(){let i=Fs(),t=Fs(),e=Fs(),n=Fs(),s=Fs();i.cylinder(0,.079,0,.88,1,.15,mr),i.cylinder(0,.158,0,.87,.87,.055,Mf),i.cylinder(0,.184,0,.77,.79,.068,vf),t.cylinder(0,.615,0,.59,.71,.85,3420479),t.cylinder(0,1.079,0,.76,.63,.197,ns),t.cylinder(0,1.202,0,.7,.77,.095,2565688),t.cylinder(0,1.238,0,.46,.46,.035,1712177),e.cylinder(0,1.265,0,.38,.38,.024,4357766),e.add(new In(.29).scale(.83,1.22,.83),9564650,0,1.49,0,.37);let r=[[-.15,.98],[-.045,.83],[-.09,.65],[.12,.49],[.032,.36]];for(let o=0;o<4;o++){let a=o*Math.PI/2,l=Math.sin(a),c=Math.cos(a);t.box(l*.639,.62,c*.639,.157,.78,.115,mr,a),e.box(l*.713,.63,c*.713,.041,.46,.024,5556691,a),e.box(l*.551,1.219,c*.551,.28,.052,.043,11298909,a);for(let h=1;h<r.length;h++){let[d,f]=r[h-1],[u,m]=r[h],x=u-d,p=m-f,g=(d+u)*.5+.25,y=(f+m)*.5,w=.58+(1.08-y)*.13;n.box(w*l+g*c,y,w*c-g*l,.058,Math.hypot(x,p)+.065,.07,16098475,a,Math.atan2(-x,p))}}for(let o=0;o<9;o++){let a=o*2.399,l=.11+o*.078;s.add(new yi(.28,0).scale(1.42,.7+o*.027,.73),o%3?3617602:5656673,Math.cos(a)*l,.22+o%4*.035,Math.sin(a)*l,a,.33)}return[i.finish(),t.finish(),e.finish(),n.finish(),s.finish()]}function Np(i,t){let e=new pe;e.name="Night roof",i.add(e);let n=new Re({vertexColors:!0,toneMapped:!1}),s=n.clone(),r=XM(),o=new Re({map:r,toneMapped:!1}),a=new Re({color:2104630,toneMapped:!1}),l=new Set;function c(w,b,S=n){l.add(b);let M=new fe(b,S);return w.add(M),M}let h=c(e,new $e(Ba,ka),o);h.rotation.x=-Math.PI/2;let d=c(e,new $e(96,96),a);d.position.y=-17.91,d.rotation.x=-Math.PI/2;let f=Fs(),u=Fs(),m=Fs();qM(f,u),YM(f,u,m),c(e,f.finish()),c(e,u.finish()),c(e,m.finish(),s);let x=ZM(),p=[],g=n.clone();function y(w,b){for(s.color.setScalar(.49+.51*(.5+.5*Math.sin(w*3.7))),g.color.setScalar(.76+.24*Math.sin(w*2.8)**2);p.length<b.length;){let S=new pe;e.add(S),c(S,x[0]);let M=c(S,x[1]),T=c(S,x[2],g),_=c(S,x[3]),A=c(S,x[4]);p.push({group:S,shell:M,energy:T,fractures:_,debris:A})}for(let S=0;S<p.length;S++){let M=p[S],T=b[S];M.group.visible=!!T,T&&(M.group.position.set(T.x,0,T.z),M.group.scale.setScalar(T.r),M.shell.visible=M.energy.visible=T.hp>0,M.fractures.visible=T.hp>0&&T.hp<(T.maxHp||1)*.68,M.debris.visible=T.hp<=0)}}return y(0,t),{update:y,dispose(){e.removeFromParent();for(let w of new Set([...l,...x]))w.dispose();for(let w of[n,g,o,a,s])w.dispose();r.dispose()}}}var fh=64,$M=1,wi=Math.PI*2,Fp={arrow:{r:.29,length:2.9,width:.095,ink:1543492,edge:7798704,light:16771738},ray:{r:.3,length:3.4,width:.17,ink:7812052,edge:14721279,light:16768907},slug:{r:.52,length:2.35,width:.27,ink:12987428,edge:16740670,light:16769428},feather:{r:.24,length:2.85,width:.15,ink:30811,edge:5373889,light:15728606}};function ph(i){let t=[],e=[],n=new Ut;function s(a,l,c,h){n.setHex(h);for(let d of[a,l,c])t.push(...d),e.push(n.r,n.g,n.b)}function r(a,l,c,h,d){s(a,l,c,d),s(a,c,h,d)}i(s,r);let o=new _e;return o.setAttribute("position",new Kt(t,3)),o.setAttribute("color",new Kt(e,3)),o}function Os(i,t,e,n=0){return Array.from({length:i},(s,r)=>{let o=r/i*wi+n;return[Math.cos(o)*t,Math.sin(o)*t,e]})}function JM(){return ph((i,t)=>{let e=Os(5,.048,-.88),n=Os(5,.048,.45);for(let s=0;s<5;s++){let r=(s+1)%5;t(e[s],e[r],n[r],n[s],s%2?16771246:13734464)}for(let s of[-1,1])i([0,0,1],[.22*s,0,.25],[0,.1,.37],16448987),i([0,0,1],[.22*s,0,.25],[0,-.1,.37],9235893),t([0,0,-.46],[.14*s,0,-.65],[.17*s,0,-.96],[0,0,-.8],3928747)})}function KM(){return ph((i,t)=>{let e=[[.27,0,-.16],[.035,.24,-.14],[-.25,.03,-.17],[-.03,-.16,-.18]],n=[[.19,0,-.53],[.015,.14,-.51],[-.19,0,-.52],[0,-.1,-.56]],s=[15975423,10705654,4661633,7880916],r=[.035,.065,.98],o=[-.035,-.035,-.91];for(let a=0;a<4;a++){let l=(a+1)%4;i(e[a],e[l],r,s[a]),t(n[a],n[l],e[l],e[a],[16765794,14195772,6765143,12481837][a]),i(n[a],n[l],o,s[(a+2)%4])}i([.035,.243,-.14],[.1,.151,-.03],[.037,.081,.88],16777180);for(let a of[-1,1])i([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.23,.03,-.09],16765021),i([a*.13,.08,-.42],[a*.42,.11,-.65],[a*.16,-.11,-.37],6827670)})}function jM(){return ph((i,t)=>{let n=[Os(8,.24,-.62,wi/16),Os(8,.37,-.42,wi/16),Os(8,.43,-.1,wi/16),Os(8,.39,.18,wi/16),Os(8,.31,.55,wi/16),Os(8,.19,.61,wi/16)],s=[16755555,16770474,16748367,12993316,10037287,6101795,7609891,15289896];for(let r=0;r<8;r++){let o=(r+1)%8,a=s[r],l=[a,r<3?9316646:5839651,a,r<3?8201243:5314594,a];for(let h=0;h<n.length-1;h++)t(n[h][r],n[h][o],n[h+1][o],n[h+1][r],l[h]);i(n[0][r],n[0][o],[0,0,-.65],16741428),i(n[5][r],n[5][o],[0,0,.68],r<4?16774332:16760909);let c=n[3][r];i([c[0],c[1],-.18],[c[0]*.74,c[1]*.74,.48],[c[0]*1.12,c[1]*1.12,.19],16738103)}})}function QM(){return ph((i,t)=>{function n(s,r,o){let a=Math.sin(Math.PI*s);return[.47*a-.32*s-r*a,o*a,.71-s*1.49]}for(let s=0;s<16;s++){let r=s/16,o=(s+1)/16,a=n(r,0,.015),l=n(o,0,.015),c=n(r,.13,.08),h=n(o,.13,.08),d=n(r,.29,-.025),f=n(o,.29,-.025),u=n(r,.34,-.018),m=n(o,.34,-.018);t(a,l,h,c,s<7?13041627:7597744),t(c,h,f,d,s%4===2?1549172:492384),t(d,f,m,u,1195832),t(u,m,l,a,1469268),(s===5||s===8||s===11)&&i(n(r,.12,.085),n(o,.29,-.023),n(r,.29,-.023),6806438)}})}var tb=`
  varying vec2 local;
  void main() {
    local = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,eb=`
  varying vec2 local;
  void main() {
    float shade = 1.0 - smoothstep(.12, 1.0, length(local));
    gl_FragColor = vec4(.013, .006, .025, .58 * shade * shade);
    #include <colorspace_fragment>
  }
`,nb=`
  attribute vec4 ink;
  varying vec4 paint;
  void main() {
    paint = ink;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ib=`
  varying vec4 paint;
  void main() {
    gl_FragColor = paint;
    #include <colorspace_fragment>
  }
`;function Op(i,t,e,n,s=ki){let r=new Float32Array(e*12),o=new Float32Array(e*16),a=new Uint16Array(e*6);for(let R=0;R<e;R++){let U=R*4;a.set([U,U+1,U+2,U,U+2,U+3],R*6)}let l=new _e;l.setIndex(new Ne(a,1));let c=new Ne(r,3).setUsage(Si),h=new Ne(o,4).setUsage(Si);l.setAttribute("position",c),l.setAttribute("ink",h),l.setDrawRange(0,0);let d=new Je({vertexShader:nb,fragmentShader:ib,side:Ie,blending:s,transparent:!0,depthWrite:!1,forceSinglePass:!0}),f=new fe(l,d);f.name=t,f.frustumCulled=!1,f.renderOrder=n,i.add(f);let u=0,m=0,x=0,p=0,g=1,y=0,w=0,b=1;function S(R,U,k,q,P){m=R,x=U,p=k,w=q,b=P,g=P,y=-q}function M(R,U,k,q,P,F){let z=R*3,B=R*4;r[z]=m+U*g+q*w,r[z+1]=x+k,r[z+2]=p+U*y+q*b,o[B]=P.r,o[B+1]=P.g,o[B+2]=P.b,o[B+3]=F}function T(R,U,k,q,P,F,z,B,Y,j,N,V,W,Q,xt=Q){if(u>=e)return;let yt=u++*4;M(yt,R,U,k,W,Q),M(yt+1,q,P,F,W,Q),M(yt+2,z,B,Y,W,xt),M(yt+3,j,N,V,W,xt)}function _(){l.setDrawRange(0,u*6),c.clearUpdateRanges(),h.clearUpdateRanges(),u>0&&(c.addUpdateRange(0,u*12),h.addUpdateRange(0,u*16),c.needsUpdate=!0,h.needsUpdate=!0),f.visible=u>0,u=0}function A(){l.dispose(),d.dispose()}return{origin:S,quad:T,commit:_,dispose:A}}function dh(i,t,e,n,s,r,o,a,l){let c=r*.24,h=.1,d=-.31,f=o*.16,u=l;for(let m=1;m<=t;m++){let x=m/t,p=r*(.24+.64*x)+Math.sin(x*4.5-e)*s*x,g=.1+Math.sin(x*5.1-e*.7)*s*x*.8+x*.06,y=-.31-x*n,w=o*((1-x)*Math.sin(Math.PI*x)+.13*(1-x)),b=l*(1-x)**.72;i.quad(c-f,h,d,c+f,h+f*.48,d,p+w,g+w*.48,y,p-w,g,y,a,u,b),c=p,h=g,d=y,f=w,u=b}}function bf(i,t,e,n,s,r,o,a){i.quad(t-s,e,n,t,e+.06*r,n+r,t+s,e,n,t,e-.06*r,n-r,o,a)}function sb(i,t,e,n,s,r,o,a){for(let l=0;l<r;l++){if(l%5===4)continue;let c=n+l/r*wi,h=n+(l+.9)/r*wi,d=Math.cos(c)*t,f=Math.sin(c)*t,u=Math.cos(h)*t,m=Math.sin(h)*t;i.quad(d,f,e+f*.34,d*s,f*s,e+f*.4,u*s,m*s,e+m*.4,u,m,e+m*.34,o,a)}}function Bp(i){let t=new pe;t.name="Arena projectile trails",i.add(t);function e(S,M,T,_=0){let A=new Zn(M,T,fh);return A.name=S,A.count=0,A.frustumCulled=!1,A.renderOrder=_,A.instanceMatrix.setUsage(Si),t.add(A),A}let n=new Re({vertexColors:!0,side:Ie}),s={arrow:e("Longbow arrow",JM(),n),ray:e("Crystal lance",KM(),n),slug:e("Copper piston",jM(),n),feather:e("Folded jade knife",QM(),n)},r=Object.values(s),o=new $e(2,2).rotateX(-Math.PI/2),a=new Je({vertexShader:tb,fragmentShader:eb,transparent:!0,depthWrite:!1}),l=e("Projectile ground shadows",o,a,2),c=Op(t,"Swept projectile ribbons",fh*50,3),h=Op(t,"Projectile shock rings and stars",fh*37,4,jn),d=new Ce,f=Object.fromEntries(Object.entries(Fp).map(([S,M])=>[S,{ink:new Ut(M.ink),edge:new Ut(M.edge),light:new Ut(M.light)}])),u=!0,m=!0,x=!0,p=!1;function g(S,M,T,_,A,R,U,k,q){d.position.set(M,T,_),d.rotation.set(0,A,R,"YXZ"),d.scale.set(U,k,q),d.updateMatrix(),S.setMatrixAt(S.count++,d.matrix)}function y(S,M){if(p)return;let T=Number.isFinite(M)?M:0;for(let _ of r)_.count=0;l.count=0;for(let _ of S?.shots??[]){if(l.count>=fh)break;let A=_.kind;if(!Object.hasOwn(s,A))continue;let{x:R,z:U,vx:k,vz:q}=_;if(!Number.isFinite(R)||!Number.isFinite(U)||!Number.isFinite(k)||!Number.isFinite(q))continue;let P=Fp[A],F=f[A],z=Number.isFinite(_.id)?_.id%997*.618:0,B=Math.atan2(k,q),Y=Math.sin(B),j=Math.cos(B),N=T*(A==="slug"?21:11)+z,V=Number.isFinite(_.r)&&_.r>0?Math.min(1.65,Math.max(.7,_.r/P.r)):1,W=A==="feather"&&_.returning,Q=$M+Math.sin(N*.58)*.065,xt=A==="ray"?N*.2:Math.sin(N*.78)*(A==="feather"?.36:.12);g(s[A],R,Q,U,B,xt,V,V,V),g(l,R,.042,U,B,0,V*.53,1,V*(A==="ray"?.97:.76)),c.origin(R,Q,U,Y,j),h.origin(R,Q,U,Y,j);let yt=P.length*(W?1.15:1)*(.91+.09*Math.cos(N));if(m){let ot=u?12:8;dh(c,ot,N,yt,.2,0,P.width*1.7,F.ink,.6),dh(c,ot,N,yt*.91,.2,0,P.width*.72,F.edge,.94),dh(c,ot,N+.7,yt*.79,.27,.52,P.width*.49,F.light,.68),(u||W)&&dh(c,ot,N+2.3,yt*.83,.29,-.29,P.width*.41,F.edge,.86)}if(!x)continue;let dt=Math.pow(.5+.5*Math.sin(N*.81),6),X=A==="ray"?.78:.48,D=.65+dt*.11;bf(h,.035,.2,X,.038+.075*dt,.25+.26*dt,F.light,D),bf(h,.035,.2,X,.18+.15*dt,.047+.05*dt,F.light,D);let tt=u?13:6;for(let ot=0;ot<tt;ot++){let mt=T*(.8+ot%4*.24)+ot*.373+z,St=mt-Math.floor(mt),wt=(ot%2?1:-1)*(.18+St*.55)+.12*Math.sin(ot*9),nt=.12+St*.34*Math.sin(ot*3.54),ut=Math.sin(Math.PI*St)*(W?.91:.65),it=(.018+ot%3*.014)*(1-St*.51);bf(h,wt,nt,-.3-St*yt,it,it*(2+ot%5),ot%3?F.edge:F.light,ut)}if(A==="slug"){let ot=N/wi-Math.floor(N/wi);sb(h,.46+ot*.49,.36-ot*.67,N*.1,.91,u?22:13,F.light,.78*(1-ot))}}for(let _ of r)_.instanceMatrix.needsUpdate=_.count>0;l.instanceMatrix.needsUpdate=l.count>0,c.commit(),h.commit()}function w(S){u=S.tier==="high",m=S.trails,x=S.particles}function b(){if(!p){p=!0,t.removeFromParent();for(let S of r)S.dispose(),S.geometry.dispose();n.dispose(),l.dispose(),o.dispose(),a.dispose(),c.dispose(),h.dispose(),t.clear()}}return{update:y,dispose:b,setQuality:w}}var kp={ember:{cloth:2236465,armor:3942711,shadow:1512993,hem:11813943,scarf:15878705,fold:10232350,edge:16754266,gold:16300395,skin:15644820,shade:12023136,hair:2170154,strand:4864844,iris:16755289,width:1.02},tide:{cloth:2437975,armor:3426151,shadow:1515326,hem:6389170,scarf:2677708,fold:2591382,edge:11075568,gold:12840439,skin:16768464,shade:13802396,hair:14937087,strand:11255263,iris:4361182,width:.9},gale:{cloth:2698283,armor:4474171,shadow:1777188,hem:8812878,scarf:14854712,fold:9856038,edge:16767612,gold:14202989,skin:13013869,shade:8410680,hair:2565408,strand:4865836,iris:14134869,width:1.13},prism:{cloth:2497349,armor:3876953,shadow:1642790,hem:13212741,scarf:6109566,fold:3613777,edge:16437361,gold:16499299,skin:7882025,shade:4926503,hair:1317954,strand:2899314,iris:16766293,width:.89},forge:{cloth:3420213,armor:12080686,shadow:2301731,hem:16751447,scarf:11350059,fold:7808545,edge:16740388,gold:16494708,skin:11891270,shade:9129010,hair:2890785,iris:15773285,width:1.27},flock:{cloth:2323812,armor:4764310,shadow:1391677,hem:8840636,scarf:2391154,fold:3055492,edge:10154442,gold:15580252,width:.91}},wf=new O(0,1,0),rb=new O(0,-1,0),zp=new Ut,is=ho.clamp,Le=ho.lerp,za=i=>i*i*(3-2*i),xo=new Map,Sf=new O,ve=new O;function mh(i,t=0,e=0,n=0){let s=new pe;return s.position.set(t,e,n),i.add(s),s}function gr(i,t,e,n,s,r,o=0,a=0,l=0){let c=t.index?t.toNonIndexed():t.clone();c.deleteAttribute("uv"),o&&c.rotateX(o),a&&c.rotateY(a),l&&c.rotateZ(l),c.translate(n,s,r),zp.setHex(e);let h=c.getAttribute("position"),d=new Float32Array(h.count*3);for(let f=0;f<h.count;f++)zp.toArray(d,f*3);c.setAttribute("color",new Ne(d,3)),i.pieces.push(c)}function te(i,t,e,n,s,r,o,a,l=0){xo.has("sphere")||xo.set("sphere",new or(1,12,8));let c=xo.get("sphere").clone().scale(r,o,a);gr(i,c,t,e,n,s,0,0,l),c.dispose()}function ln(i,t,e,n,s,r,o,a,l=0,c=0,h=0){xo.has("box")||xo.set("box",new bn(1,1,1));let d=xo.get("box").clone().scale(r,o,a);gr(i,d,t,e,n,s,l,c,h),d.dispose()}function ge(i,t,e,n,s,r,o,a,l=1,c=10,h=0){let d=new pn(r,o,a,c).scale(1,1,l);gr(i,d,t,e,n,s,0,0,h),d.dispose()}function me(i,t,e,n,s,r,o=5,a=1){let l=new O(...e),c=new O(...n),h=c.clone().sub(l),d=h.length(),f=new dn().setFromUnitVectors(wf,h.normalize()),u=new pn(r,s,d,o).scale(1,1,a);u.applyQuaternion(f),l.add(c).multiplyScalar(.5),gr(i,u,t,l.x,l.y,l.z),u.dispose()}function Ke(i,t,e,n,s,r=0,o=0,a=0){let l=new _i;l.moveTo(...e[0]);for(let h of e.slice(1))l.lineTo(...h);l.closePath();let c=new rr(l,{depth:s,bevelEnabled:!1});gr(i,c,t,r,o,n,0,0,a),c.dispose()}function ks(i,t,e,n,s,r,o,a=0,l=0,c=0){let h=new Fi(r,o,5,18);gr(i,h,t,e,n,s,a,l,c),h.dispose()}function ob(i,t){for(let e of i){let n=new fe(Us(e.pieces),e.lightMaterial??t);n.castShadow=!e.lightMaterial,n.receiveShadow=!0,e.add(n);for(let s of e.pieces)s.dispose();delete e.pieces,delete e.lightMaterial}}function ab(i,t,e){let n=t,s=n.width;ge(i,n.cloth,0,.37,0,.332*s,.213*s,.52,.66,8),te(i,n.armor,0,.48,.08,.325*s,.244,.174),ge(i,n.shadow,0,.144,0,.249*s,.256*s,.122,.78,10),ge(i,n.hem,0,.177,0,.257*s,.255*s,.022,.79,10),ge(i,n.fold,0,.103,0,.257*s,.257*s,.022,.79,10);let r=[[-.12,-.038],[-.067,-.072],[.15,.2],[.11,.232]],o=[[.13,-.14],[.165,-.105],[-.134,.223],[-.177,.202]];Ke(i,n.shadow,r,.181,.026,0,.38),Ke(i,n.hem,o,.182,.029,0,.403);for(let l=0;l<3;l++){let c=.25+l*.067;for(let h of[-1,1])ln(i,l===2?n.hem:n.armor,h*.141,c,.206,.149,.046,.037,0,h*.41,h*.07),te(i,n.gold,h*.128,c+.01,.229,.016,.016,.012)}Ke(i,n.gold,[[0,.054],[.052,0],[0,-.054],[-.052,0]],.202,.026,0,.144),Ke(i,n.fold,[[0,.028],[.028,0],[0,-.028],[-.028,0]],.228,.007,0,.144),ge(i,n.scarf,0,.675,0,.225,.244,.136,.88,10,-.11);let a=[[-.198,.077],[.198,.121],[.159,.016],[.073,-.098],[-.028,-.076],[-.161,-.011]];if(Ke(i,n.scarf,a,.164,.036,0,.627),me(i,n.edge,[-.167,.672,.207],[.165,.715,.207],.015,.009),me(i,n.fold,[-.115,.613,.205],[.114,.65,.207],.017,.009),te(i,n.scarf,-.202,.667,-.11,.159,.098,.132,-.24),e==="gale"){me(i,n.gold,[-.255,.632,.147],[.201,.224,.207],.029,.027,7);for(let l=0;l<8;l++){let c=l/8;ln(i,n.fold,Le(-.248,.203,c),Le(.628,.224,c),Le(.177,.24,c),.063,.009,.019,0,0,-.25)}}me(i,n.shadow,[.46,-.142,-.234],[-.53,.224,-.247],.055,.047,7),me(i,n.hem,[.42,-.127,-.273],[-.43,.19,-.286],.023,.014,5);for(let l of[.17,.68,.93])te(i,n.gold,Le(.46,-.53,l),Le(-.142,.224,l),-.246,.062,.061,.058)}function lb(i,t,e){ge(i,t.shadow,0,-.03,0,.118,.14,.195),te(i,t.hair,0,.204,-.031,.283,.321,.245),te(i,t.skin,0,.176,.038,.247,.273,.225);for(let s of[-1,1])te(i,t.shade,s*.232,.156,.005,.058,.082,.064,s*.21),te(i,t.gold,s*.245,.114,.037,.022,.032,.023);let n=[[-.233,.121],[-.143,.099],[0,.144],[.148,.102],[.233,.123],[.204,-.01],[.091,-.105],[-.086,-.104],[-.202,-.007]];te(i,t.shadow,0,.025,.089,.228,.146,.169),Ke(i,t.shadow,n,.168,.056,0,.021),Ke(i,t.armor,[[-.143,.089],[0,.134],[.142,.078],[.083,.019],[.059,-.051],[-.064,-.051],[-.112,.035]],.213,.049,0,.015);for(let s of[-1,1])me(i,t.hem,[s*.052,-.026,.268],[s*.137,.038,.229],.011,.011),te(i,t.shadow,s*.108,.225,.231,.099,.052,.026,s*.16),te(i,16772832,s*.107,.225,.253,.077,.029,.016,s*.17),te(i,t.iris,s*.105,.227,.268,.025,.029,.009),te(i,t.shadow,s*.103,.227,.277,.012,.019,.006),te(i,16774876,s*.104-.009,.238,.279,.008,.009,.005),me(i,t.hair,[s*.041,.267,.257],[s*.178,.299,.217],.021,.025);e!=="gale"&&(ge(i,t.hem,0,.32,0,.266,.273,.083,.91,10,-.11),Ke(i,t.gold,[[-.103,.045],[.108,.033],[.105,-.036],[-.118,-.041]],.241,.014,-.015,.322),Ke(i,t.shadow,[[-.044,-.02],[0,.025],[.043,-.02],[0,-.012]],.256,.006,-.014,.322),e==="ember"?([[[-.179,.346,.095],[-.346,.496,.095],.122],[[-.151,.39,.169],[-.279,.521,.249],.111],[[-.069,.419,.181],[-.109,.565,.268],.104],[[.062,.432,.129],[.158,.594,.14],.108],[[.148,.413,.095],[.31,.519,.152],.137],[[.179,.36,.092],[.295,.28,.194],.12],[[-.177,.353,.131],[-.259,.21,.171],.11]].forEach(([r,o,a],l)=>me(i,l===3?t.strand:t.hair,r,o,a,.003,5,.67)),te(i,t.hair,0,.425,-.053,.244,.168,.215)):(te(i,t.hair,0,.407,-.047,.276,.162,.255),me(i,t.hair,[-.072,.41,.177],[-.276,.158,.172],.132,.008,6,.76),me(i,t.strand,[-.136,.398,.191],[-.265,.18,.181],.046,.006,5,.67),me(i,t.hair,[.135,.411,.154],[.266,.207,.145],.129,.008,6,.79),me(i,t.hair,[.205,.34,.012],[.265,.04,.049],.112,.011,6,.81),me(i,t.strand,[-.022,.492,.094],[.155,.385,.228],.045,.007,5,.67)))}function cb(i,t){let e=mh(i,0,.362,-.027);e.rotation.x=-.095,e.rotation.z=-.075,e.pieces=[],ge(e,5785395,0,0,0,.552,.562,.049,.94,20),ge(e,11239754,0,.104,0,.27,.551,.184,.94,20),ge(e,14529905,0,.224,0,.08,.272,.062,.94,20),ks(e,15521175,0,.011,0,.54,.024,Math.PI/2);for(let n of[.121,.183,.258,.326,.398,.466,.512]){let s=n<=.27?Le(.255,.196,(n-.08)/.19):Le(.196,.012,(n-.27)/.281);ks(e,n>.3?13344867:15585941,0,s,0,n,.012,Math.PI/2)}for(let n=0;n<20;n++){let s=n*Math.PI/10,r=Math.cos(s),o=Math.sin(s)*.94;me(e,n%2?14728579:9728577,[r*.074,.257,o*.074],[r*.272,.198,o*.272],.008,.009),me(e,n%2?14072445:9531458,[r*.271,.199,o*.271],[r*.543,.018,o*.543],.011,.01)}ks(e,t.hem,0,.155,0,.333,.016,Math.PI/2);for(let n of[-1,1])me(e,t.gold,[n*.336,.064,.143],[n*.206,-.309,.159],.022,.02,7);return te(e,t.scarf,-.503,.011,.09,.056,.058,.048),e}function hb(i,t,e,n,s,r){let o=r*.5,a=n===3?[[-o,.015],[o,-.014],[o*.91,-s*.43],[o*.46,-s*.28],[-o*.12,-s],[-o*.73,-s*.54]]:[[-o,.009],[o,-.024],[o*.86,-s*1.08],[-o*.9,-s]];Ke(i,n%2?t.scarf:t.fold,a,-.017,.045),Ke(i,t.scarf,[[-o*.94,.002],[o,-.021],[o*.2,-s*.28],[-o*.67,-s*.85]],.027,.009),me(i,t.edge,[o*.74,-.038,.032],[o*(n===3?.37:.65),-s*.75,.032],.012,.007),e==="ember"&&Ke(i,t.edge,[[-o*.78,-s*.42],[-o*.44,-s*.59],[-o*.74,-s*.78]],.035,.005)}function ub(i,t,e,n,s,r){ge(i,n.cloth,0,-.17,0,.158,.12,.363,.92,8),te(i,n.armor,s*.007,-.064,.031,.171,.135,.174);for(let o=0;o<3;o++){let a=-.12-o*.074;ln(i,o===0?n.hem:n.armor,s*.024,a,.105,.249-o*.027,.059,.116,-.07,s*.18,s*.15),ln(i,n.gold,s*.057,a,.172,.018,.025,.008,0,0,s*.15)}r==="gale"&&(ge(i,n.gold,0,-.237,.008,.133,.138,.041,.95,9),ge(i,n.fold,0,-.267,.008,.131,.136,.025,.95,9)),ge(t,n.shadow,0,-.121,0,.116,.084,.291,.95,8),ln(t,n.armor,0,-.129,.083,.153,.21,.065,.05,0,0);for(let o=0;o<3;o++)ln(t,o===1?n.hem:n.fold,0,-.072-o*.067,.122,.174-o*.017,.027,.014,0,0,s*.2);te(e,n.shadow,0,-.035,.023,.1,.105,.09),te(e,n.skin,0,-.091,.041,.092,.041,.065),te(e,n.skin,-s*.072,-.038,.072,.041,.057,.041)}function Vp(i,t,e,n,s){ge(i,n.cloth,0,-.23,0,.173,.129,.47,.91,8),te(i,n.shadow,0,-.374,.01,.131,.154,.132);let r=[[-.162,.165],[.159,.124],[.153,-.151],[.09,-.217],[-.114,-.159]];Ke(i,n.armor,r,.109,.058,0,-.145,s*.16);for(let o=0;o<3;o++)ln(i,o===2?n.hem:n.shadow,.009*s,-.103-o*.084,.179,.26-o*.017,.024,.012,0,0,s*.15),te(i,n.gold,s*.073,-.065-o*.093,.182,.015,.013,.009);ge(t,n.shadow,0,-.184,0,.127,.086,.405,.94,8),te(t,n.armor,0,-.047,.084,.119,.103,.069),Ke(t,n.hem,[[-.074,.059],[.083,.055],[.059,-.162],[0,-.211],[-.057,-.15]],.076,.033,0,-.128);for(let o=0;o<3;o++)ln(t,o%2?n.shadow:n.armor,0,-.16-o*.054,.099,.174,.024,.069,0,0,s*.16);te(e,n.shadow,0,-.037,.077,.108,.096,.187),ln(e,n.armor,0,-.083,.071,.207,.055,.321),ln(e,n.hem,0,-.011,.133,.178,.031,.089,-.16,0,s*.2),me(e,n.shadow,[0,-.016,.231],[0,-.074,.265],.014,.012)}function fb(i,t){ge(i,t.shadow,0,-.026,0,.044,.048,.348,.93,8);for(let s=0;s<5;s++)ln(i,t.scarf,0,-.151+s*.062,.039,.071,.033,.015,0,0,s%2?.42:-.42);ge(i,t.gold,0,-.199,0,.055,.049,.047,.89,7),ge(i,t.gold,0,.162,0,.131,.119,.043,.69,8),ge(i,14995626,0,.208,0,.065,.064,.063,.55,6),Ke(i,6847897,[[-.055,.208],[.052,.208],[.039,.791],[.002,1.28],[-.093,1.475],[-.11,1.276],[-.077,.801]],-.035,.07);let n=[[-.056,.242],[-.021,.242],[-.042,.805],[-.064,1.286],[-.093,1.474],[-.11,1.276],[-.077,.801]];Ke(i,15268863,n,.035,.007),Ke(i,11856114,n,-.042,.007),me(i,13822455,[.052,.23,.037],[.037,.785,.037],.016,.011,5)}function db(i,t,e){ge(i,t.cloth,0,.37,0,.334*t.width,.211*t.width,.57,.69,8),te(i,t.cloth,0,.49,.037,.32*t.width,.224,.192),ge(i,t.scarf,0,.13,0,.259*t.width,.265*t.width,.137,.76,8);for(let n of[-1,1])if(e==="forge")me(i,t.shadow,[n*.269,.62,.174],[n*.099,.179,.213],.064,.051,6),ln(i,t.hem,n*.158,.337,.224,.1,.091,.033,0,0,n*.33);else{let s=e==="prism"?.22:.17;Ke(i,t.armor,[[0,.45],[n*s,.66],[n*.287,.55],[n*.158,.21]],.184,.022),me(i,t.gold,[n*s,.66,.208],[n*.047,.36,.224],.018,.013)}e==="prism"?(ks(i,t.gold,0,.325,.238,.062,.014),te(i,t.edge,0,.325,.238,.021,.028,.014)):e==="forge"?(ln(i,t.scarf,.225,.08,.196,.146,.249,.052,.18,.2,-.21),ln(i,t.gold,0,.12,.218,.186,.107,.027,0,0,.11)):Ke(i,t.hem,[[0,.524],[.088,.463],[0,.317],[-.088,.463]],.224,.015)}function Xp(i,t,e){ge(i,t.shade,0,-.035,0,.114,.135,.187),te(i,t.skin,0,.183,.029,e?.216:.258,e?.254:.288,.224),te(i,t.skin,0,.162,.248,.047,.063,.051);for(let n of[-1,1])te(i,t.skin,n*(e?.209:.252),.146,.016,.055,.074,.057,n*.2),te(i,t.shade,n*.103,.221,.23,.071,.029,.026,n*-.16),me(i,t.hair,[n*.045,.256,.251],[n*.157,.278,.212],.018,.013);te(i,t.shade,0,.076,.237,.064,.016,.021)}function pb(i,t,e,n,s){Xp(i,e,!0);let r=s(i);te(i,e.hair,0,.287,-.052,.25,.229,.227);let o=n(i,0,.308,-.355);ks(o,e.gold,0,0,0,.523,.036),ks(o,e.edge,0,0,0,.437,.018);for(let c=0;c<12;c++){let h=c*Math.PI/6,d=Math.sin(h),f=Math.cos(h),u=c%3===0?.624:.536;me(o,e.gold,[d*.428,f*.428,0],[d*u,f*u,0],.019,.012),c%3===0&&te(o,e.edge,d*u,f*u,0,.033,.033,.029)}let a=[],l=[];for(let c of[-1,1]){te(r,e.iris,c*.103,.223,.258,.051,.016,.009,c*-.17),te(i,e.gold,c*.235,.057,.068,.027,.075,.025,c*.16);for(let f=0;f<2;f++){let u=n(i,c*(.185+f*.049),.33-f*.08,-.075+f*.12),m=.72-f*.13;for(let x=0;x<8;x++){let p=.06-x*.003,g=-x*m/8;te(u,x%2?e.strand:e.hair,c*(.02*(x%2)+x*.014),g,-x*.009,p,.092,p,c*(x%2?.38:-.36))}te(u,e.gold,c*.096,-m*.82,-.065,.043,.034,.046),a.push({tail:u,side:c,braid:f})}let h=n(t,c*.145,.14,-.1),d=[[-.12,0],[.12,0],[c*.18,-.67],[-c*.049,-.78],[-c*.162,-.55]];Ke(h,e.armor,d,-.017,.032),me(h,e.gold,[c*.12,0,.018],[c*.18,-.67,.018],.017,.013),me(h,e.gold,[c*.18,-.67,.018],[-c*.049,-.78,.018],.013,.014),l.push({panel:h,side:c})}return(c,h,d,f,u)=>{o.rotation.set(-.72-.1*d,0,.18*c+u);for(let{tail:m,side:x,braid:p}of a)m.rotation.set(.28+h*.78+d*.5,x*.12,x*.07+.15*Math.sin(c*6.2+p));for(let{panel:m,side:x}of l)m.rotation.set(.33+h*.88+d*.62+f*.14,0,x*(.12+.07*Math.sin(c*6)))}}function mb(i,t,e){Xp(i,e,!1),te(i,e.hair,0,.051,.096,.217,.156,.162),te(i,e.hair,0,.1,.239,.126,.043,.043);for(let n of[-1,1])te(i,16770507,n*.104,.222,.254,.048,.012,.01,n*-.16),te(i,e.hair,n*.099,.222,.264,.013,.015,.008),me(t,e.skin,[n*.252,.578,0],[n*.389,.586,.012],.12,.129,8)}function Bs(i,t,e,n,s){let r=new _e;r.setAttribute("position",new Kt([...e,...n,...s,...e,...s,...n],3)),r.computeVertexNormals(),gr(i,r,t,0,0,0),r.dispose()}function gb(i,t,e,n){te(i,e.cloth,0,.211,-.04,.288,.306,.256),me(i,e.cloth,[0,.374,-.154],[0,.585,-.252],.171,.006,5,.83),te(i,e.shadow,0,.202,.128,.246,.253,.161),Ke(i,15986660,[[-.21,.337],[0,.401],[.21,.337],[.188,.129],[0,.044],[-.188,.129]],.253,.042);let s=[0,.082,.568],r=[0,.253,.306];for(let a of[-1,1]){let l=[a*.134,.142,.293];Bs(i,a>0?15921641:14081239,r,l,s),Bs(i,12044740,l,[0,.061,.273],s),Ke(i,e.shadow,[[a*.044,.226],[a*.186,.276],[a*.165,.235],[a*.067,.205]],.298,.007),me(i,e.gold,[a*.079,.291,.305],[a*.17,.331,.305],.018,.013)}let o=[-1,1].map(a=>{let l=n(t,a*.177,.576,-.198);for(let c=0;c<4;c++){let h=[a*c*.104,-c*.07,-c*.008],d=[a*(.82-c*.05),-.387-c*.139,-.045],f=[a*(.5-c*.043),-.29-c*.112,.099],u=[a*(.135+c*.093),-.257-c*.071,-.046];Bs(l,e.armor,h,d,f),Bs(l,e.fold,h,f,u),Bs(l,e.shadow,u,f,d),me(l,e.hem,f,d,.012,.004)}return l});return(a,l,c,h,d,f)=>{o.forEach((u,m)=>{let x=m?1:-1,p=.1*Math.sin(a*7+m);u.rotation.set(.83+l*.32+c*.31+f*.29,x*(.12+h*.79-d*.45+p),x*(-.13-.2*f))})}}var Gp={prism:pb,forge:mb,flock:gb};function xb(i,t,e,n,s,r,o){if(r!=="forge"){ge(i,n.cloth,0,-.172,0,.148,.1,.354,.91,8),ge(t,n.armor,0,-.124,0,.108,.089,.285,.91,8),ge(t,n.gold,0,-.236,0,.095,.098,.049,.89,8),te(i,n.armor,s*.02,-.04,.016,.147,.12,.132),te(e,r==="prism"?n.skin:n.shadow,0,-.034,.025,.091,.099,.078);return}te(i,n.skin,0,-.129,0,.173,.229,.148),te(i,n.shade,0,-.312,0,.115,.104,.117),ge(t,n.shadow,0,-.12,0,.138,.176,.296,.9,8);for(let c=0;c<3;c++)ge(t,c===1?n.hem:n.armor,0,-.05-c*.09,0,.139+c*.018,.153+c*.016,.071,.9,8);ln(e,n.shadow,0,-.09,.07,.39,.253,.285),ln(e,n.armor,0,-.058,.063,.365,.183,.31,.14,0,0);let a=o(e);for(let c=0;c<4;c++){let h=(c-1.5)*.096,d=-.195+.02*Math.abs(c-1.5);ln(e,n.hem,h,d,.091,.084,.156,.285,.08,0,h*.43),ln(e,n.armor,h,d-.054,.12,.076,.043,.219,.08,0,h*.43),me(a,n.edge,[h-.031,d+.035,.237],[h+.015,d-.025,.239],.012,.006)}te(e,n.armor,-s*.178,-.05,.163,.069,.101,.089,s*.49);let l=[[-.151,.002,.224],[-.06,-.034,.222],[.004,-.011,.219],[.08,-.046,.222],[.152,-.006,.221]];l.slice(1).forEach((c,h)=>me(a,n.edge,l[h],c,.012,.01))}function _b(i,t,e){ge(i,t.shadow,0,.245,0,.043,.059,.876,.97,7),ge(i,t.gold,0,.31,0,.032,.041,.588,.93,8);for(let n of[-.17,.09,.593])ge(i,t.hem,0,n,0,.058,.055,.057,.9,7);ks(i,t.gold,0,.73,0,.173,.024),ks(i,t.gold,0,.73,0,.173,.013,0,Math.PI/2),te(e(i),t.iris,0,.729,0,.075,.075,.075)}function Hp(i,t){ge(i,t.shadow,0,-.04,0,.039,.05,.245,.77,6),ln(i,t.gold,0,.08,0,.145,.039,.069);let e=[-.101,.561,.007],n=[.064,.168,0],s=[-.076,.113,0],r=[.014,.302,.027];Bs(i,14876656,e,n,r),Bs(i,6142374,e,r,s),Bs(i,11790554,n,s,e)}function Wp(i,t,e,n){i.position.copy(t),Sf.subVectors(e,t),i.scale.y=Sf.length()/n,i.quaternion.setFromUnitVectors(rb,Sf.normalize())}function qp(i,t,e){let n=kp[t]??kp.ember,s=Object.hasOwn(Gp,t)?Gp[t]:void 0,r=t==="forge",o=t==="flock",a=Number.isFinite(Number(e))?Number(e)*2.05:0,l=new Jn({vertexColors:!0,roughness:.77,metalness:.07}),c=t==="prism"||r?new Re({vertexColors:!0}):void 0,h=mh(i),d=mh(h),f=[];function u(B,Y,j,N){let V=mh(B,Y,j,N);return V.pieces=[],f.push(V),V}function m(B){let Y=u(B);return Y.lightMaterial=c,Y}let x=u(d,0,.996,0);ge(x,n.shadow,0,.018,0,.253*n.width,.272*n.width,.203,.76,8);let p=u(x,0,.001,0),g=u(p,0,.774,.03);s?db(p,n,t):(ab(p,n,t),lb(g,n,t));let y=s?.(g,p,n,u,m),w,b;if(t==="gale"){let B=cb(g,n);f.push(B),w=u(B,-.501,-.02,.091),me(w,n.gold,[0,0,0],[-.015,-.2,.012],.021,.016),b=u(w,-.015,-.198,.012),ge(b,n.scarf,0,-.078,0,.027,.063,.159,.76,6),ge(b,n.edge,0,-.018,0,.045,.042,.035,.79,7)}else if(!s){w=u(g,0,.456,-.185),te(w,n.hair,0,.045,-.084,.129,.127,.147),ge(w,n.scarf,0,.056,-.131,.111,.117,.043,1.1,7,-.35),me(w,n.hair,[0,.083,-.165],[.015,-.033,-.351],.121,.071,7);let B=t==="tide"?.37:.25;b=u(w,.015,-.033,-.321),me(b,n.hair,[0,.024,.013],[.042,-.22,-B],.11,.008,7),me(b,n.strand,[.037,.006,.002],[.145,-.122,-B*.89],.063,.002,6),me(b,n.hair,[-.043,.016,.009],[-.112,-.165,-B*1.13],.069,.003,6)}let S=(s?[]:[-1,1]).map((B,Y)=>{let j=p,N=0;return Array.from({length:4},(V,W)=>{let Q=u(j,W===0?-.179+B*.045:0,W===0?.664:-N,W===0?-.171:0);return N=(t==="tide"?.391:.35)*(Y===0?1:.78)*(1-W*.061),hb(Q,n,t,W,N,(.288-W*.035)*(Y===0?1:.81)),j=Q,Q})}),M=[-1,1].map(B=>{let Y=u(p),j=u(p),N=u(p);return s?xb(Y,j,N,n,B,t,m):ub(Y,j,N,n,B,t),{upper:Y,lower:j,hand:N}}),T=r?void 0:u(M[1].hand,0,-.05,.035),_=o?u(M[0].hand,0,-.05,.035):void 0;o?(Hp(T,n),Hp(_,n)):t==="prism"?_b(T,n,m):T&&fb(T,n);let A=[-1,1].map(B=>{let Y=u(x,B*.151*n.width,-.035,0),j=u(Y,0,-.458,0),N=u(j,0,-.41,0);if(r){let V={...n,armor:n.cloth,hem:6509128,gold:n.armor};Vp(Y,j,N,V,B)}else Vp(Y,j,N,n,B);return{thigh:Y,calf:j,boot:N}});ob(f,l);let R=new O,U=new O,k=new O,q=new O,P=new dn,F;function z(B,Y){let j=Math.hypot(B.vx??0,B.vz??0),N=is(j/4.7,0,1),V=Y*14.3+a,W=is((B.dash??0)/.16,0,1),Q=is((B.hit??0)/.18,0,1),xt=is((B.stun??0)/.25,0,1),yt=is((B.attack??0)/.24,0,1),dt=r&&yt?0:is((B.cast??0)/.36,0,1),X=is((B.guard??0)/.32,0,1),D=yt?za(1-yt):0,tt=yt?za(Math.min(yt*6,1)):0,ot=dt?Math.min(dt*5,1):0,mt=X?Math.min(X*6,1):0,St=Math.max(tt,ot,mt),wt=N*(1-St*.72),nt=B.hp<=0;nt?F??=Y:F=void 0;let ut=nt?za(is((Y-F)/.43,0,1)):0;h.position.set(B.x,0,B.z),h.rotation.y=B.angle,d.position.set(ut*.14,.15*ut,0),d.rotation.set(-.18*Q+1.3*ut,0,-.23*ut),x.position.y=.991+.032*Math.sin(Y*4.1)+.073*Math.abs(Math.sin(V))*wt-W*.182-mt*.1-xt*.12-ut*.17,x.rotation.y=wt*.13*Math.sin(V),p.rotation.set(.23*N+.46*W+.13*mt-Q*.27+xt*.21,wt*-.14*Math.sin(V)+tt*Le(r?.46:.86,r?-.4:-.78,D)+ot*.18,wt*.12*Math.cos(V)-tt*.11+Q*.22+xt*.16*Math.sin(Y*40)),g.rotation.set(-.15*N-.31*W-.12*mt+Q*.17,-.17*p.rotation.y,.05*Math.sin(Y*3.9)-p.rotation.z*.53),y?.(Y,N,W,mt,ot,tt),w?.rotation.set(-.11*N+.24*W+.15*Q+.17*Math.sin(Y*11+1.1)*Math.max(.2,N),.18*Math.sin(Y*9.8)*Math.max(.2,N),.12*Math.sin(Y*8)),b?.rotation.set(.18*W+.18*Math.sin(Y*11-.8)*Math.max(.2,N),.16*Math.sin(Y*9.8-1.4),.18*Math.sin(Y*8-.75)),S.forEach((it,at)=>it.forEach((gt,ht)=>{let I=Math.sin(Y*(N?13:8)-ht*1.14+at*1.65);gt.rotation.set(ht===0?1.08+.53*N+I*.12+W*.29:-.14+I*(.13+N*.18)+.12*W,(at?-.19:.14)+.21*I+tt*(D-.5)*.5,(ht===0?at?.35:-.36:.03)+I*.17)})),A.forEach(({thigh:it,calf:at,boot:gt},ht)=>{let I=ht===0?-1:1,H=Math.sin(V+ht*Math.PI);it.rotation.set(-.17*I+H*.86*wt-W*(I>0?-.73:.79)+.35*mt-ut*.41,.03*I,I*(.12+.09*St)),at.rotation.x=.135+Math.max(0,-H)*.82*wt+.39*mt+.44*W+ut*.25,gt.rotation.x=-.72*it.rotation.x-.57*at.rotation.x});for(let it=0;it<M.length;it++){let{upper:at,lower:gt,hand:ht}=M[it],I=it?1:-1,H=Math.sin(V+it*Math.PI);if(U.set(I*.34*n.width,.604,.015),k.set(I*(.43+.04*wt+.1*W),.286+wt*.079*Math.abs(H),-.023-H*.237*wt-.189*W),R.set(I*(.415+.08*wt+.17*W),.029+.18*wt*Math.abs(H)+it*.05,.17-H*.43*wt-.55*W),r){if(R.lerp(ve.set(I*.38,.35,.29-W*.69),.82-wt*.3),yt&&it){let K=za(is((.22-B.attack)/.055,0,1));R.lerp(ve.set(Le(.48,.192,K),Le(.43,.58,K),Le(.08,.86,K)),tt),k.lerp(ve.set(Le(.53,.31,K),Le(.31,.56,K),Le(-.03,.47,K)),tt)}}else if(o&&yt){let K=Math.sin(D*Math.PI);R.lerp(ve.set(I*Le(.61,.17,D),.37+.13*K,Le(-.07,.65,D)),tt),k.lerp(ve.set(I*Le(.47,.34,D),.4,.23*D),tt)}else if(yt&&it){let K=Le(-.15,3.05,D);ve.set(.08+.57*Math.cos(K),.47+.19*Math.sin(K),-.08+.65*Math.sin(K)),R.lerp(ve,tt),ve.set(.28+.3*Math.cos(K),.43,.06+.25*Math.sin(K)),k.lerp(ve,tt)}if(X&&(ve.set(I*(r?.211:.255),r?.646:it?.49:.41,r?.358:.348),R.lerp(ve,mt),ve.set(I*.455,.34,.079),k.lerp(ve,mt)),dt){let K=za(1-dt);o?ve.set(I*Le(.19,.78,K),.57,.47):r?ve.set(I*.28,it?.61:.45,it?Le(.38,.81,K):.25):t==="prism"?ve.set(I*.28,it?.85:.57,it?.28:Le(.4,.85,K)):ve.set(I*(it?.27:Le(.16,.28,K)),it?.42:Le(.48,.64,K),it?.205:Le(.21,.76,K)),R.lerp(ve,ot),o?ve.set(I*Le(.35,.58,K),.45,.21):r?ve.set(I*.37,.42,it?Le(.1,.39,K):.08):t==="prism"?ve.set(I*.39,it?.63:.49,it?.1:.31):ve.set(I*.42,.42,it?.112:.235),k.lerp(ve,ot)}xt&&(ve.set(I*.48,.57,.23),R.lerp(ve,xt*.51)),Wp(at,U,k,.342),Wp(gt,k,R,.264),ht.position.copy(R),ht.quaternion.copy(gt.quaternion)}if(q.set(.5+W*.32,.26-N*.51-W*.14,.88-W*2.05),yt){let it=Le(-.38,3.3,D);ve.set(Math.cos(it),Le(.77,-.22,D),Math.sin(it)),q.lerp(ve,tt)}X&&q.lerp(ve.set(-1.16,.7,.23),mt),dt&&q.lerp(ve.set(.76,.77,-.22),ot),_&&(P.copy(M[0].hand.quaternion).invert(),ve.set(-q.x,q.y,q.z).normalize().applyQuaternion(P),_.quaternion.setFromUnitVectors(wf,ve)),T&&(P.copy(M[1].hand.quaternion).invert(),q.normalize().applyQuaternion(P),T.quaternion.setFromUnitVectors(wf,q),T.rotateY(-.35+.85*D)),l.color.setRGB(1,1-Q*.29,1-Q*.4),l.emissive.setRGB(Q*.37,Q*.063,Q*.04)}return{root:h,update:z,dispose(){h.removeFromParent(),h.traverse(B=>{B.isMesh&&B.geometry.dispose()}),l.dispose(),c?.dispose()}}}var Va=25.8,Ga=14.4,Yp=[{floor:"#345454",grout:"#283d40",crest:"#d3ad74",trim:"#9a7050",cliff:"#2d3939",cliffTop:"#464944",shadow:"#1c292d",ravine:"#13272b",clouds:"#8b7769",wood:"#a53d2d",darkWood:"#472929",bark:"#513334",tiles:"#233c3c",leaves:["#ca492b","#e4843f","#96342c","#ad4b30"],gold:"#d99350",paper:"#ffc873",snow:null},{floor:"#273f55",grout:"#1d3143",crest:"#74a5a6",trim:"#638591",cliff:"#222e47",cliffTop:"#394960",shadow:"#192539",ravine:"#0a152b",clouds:"#597997",wood:"#315a70",darkWood:"#252e4d",bark:"#26394d",tiles:"#1e2b4a",leaves:["#5e8092","#426d91","#355674","#746eaa"],gold:"#c79d72",paper:"#ffd293",snow:null},{floor:"#3d5869",grout:"#2c4555",crest:"#b8cbd4",trim:"#8fa5a9",cliff:"#374b61",cliffTop:"#6d8796",shadow:"#263943",ravine:"#233a51",clouds:"#8dabb9",wood:"#865053",darkWood:"#503f4f",bark:"#4f4853",tiles:"#466374",leaves:["#a6c8d8","#e4e9e7","#839fb5","#c3d2dd"],gold:"#bba397",paper:"#ffe0a2",snow:"#c8dce3"}];function $p(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Jp(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ir(n);return s.colorSpace=un,s.anisotropy=4,s}function yb(i,t){let e=$p(6217),n=new Ut(i.floor);return Jp(1536,864,(s,r,o)=>{s.fillStyle=i.grout,s.fillRect(0,0,r,o);let a=34;for(let h=a,d=0;h<o-a-1;d++){let f=Math.min(o-a-h,43+e()*12);for(let u=a;u<r-a-1;){let m=Math.min(r-a-u,53+e()*(d%2?109:141)),x=n.clone().multiplyScalar(.79+e()*.43);s.fillStyle=x.getStyle();let p=2+e()*5;s.beginPath(),s.moveTo(u+p,h+1),s.lineTo(u+m-4,h+1.5),s.lineTo(u+m-1.5,h+p+1),s.lineTo(u+m-1.8,h+f-5),s.lineTo(u+m-5,h+f-2.3),s.lineTo(u+3,h+f-2),s.lineTo(u+1,h+f-p-1),s.lineTo(u+1.6,h+p),s.closePath(),s.fill(),s.fillStyle="rgba(218,226,207,.09)",s.fillRect(u+p,h+2,m-p-8,1.5),e()<.45&&m>24&&f>10&&(s.strokeStyle="rgba(6,18,24,.21)",s.lineWidth=1,s.beginPath(),s.moveTo(u+m-18,h+f-2),s.lineTo(u+m-21,h+f-9),s.lineTo(u+m-33,h+f-12),s.lineTo(u+m-38,h+f-19),s.stroke()),u+=m}h+=f}let l=s.createRadialGradient(r/2,o/2,70,r/2,o/2,755);l.addColorStop(0,t===1?"#84b2ba32":"#ced3ac26"),l.addColorStop(1,"#080d1963"),s.fillStyle=l,s.fillRect(0,0,r,o);for(let h=0;h<320;h++){let d=e()*r,f=e()*o,u=12+e()*95,m=s.createRadialGradient(d,f,0,d,f,u);m.addColorStop(0,h%4===0?"#aedbc52e":"#24223447"),m.addColorStop(1,"#00000000"),s.fillStyle=m,s.fillRect(d-u,f-u,u*2,u*2)}s.save(),s.translate(r/2,o/2),s.strokeStyle=i.crest,s.fillStyle=i.crest;let c=(h,d,f)=>{s.globalAlpha=d,s.lineWidth=f,s.beginPath(),s.arc(0,0,h,0,Math.PI*2),s.stroke()};c(265,.64,4),c(252,.44,2),c(220,.28,2),c(174,.39,2);for(let h=0;h<24;h++)s.rotate(Math.PI/12),s.globalAlpha=h%6===0?.75:.41,s.beginPath(),s.moveTo(0,-243),s.lineTo(h%6===0?9:4,-233),s.lineTo(0,-225),s.lineTo(h%6===0?-9:-4,-233),s.closePath(),s.fill();for(let h=0;h<6;h++)s.rotate(Math.PI/3),s.globalAlpha=.21,s.beginPath(),s.moveTo(0,-15),s.bezierCurveTo(-108,-49,-49,-119,0,-161),s.bezierCurveTo(49,-119,108,-49,0,-15),s.fill(),s.globalAlpha=.61,s.lineWidth=2.5,s.stroke(),s.beginPath(),s.moveTo(0,-140),s.bezierCurveTo(-18,-113,22,-74,0,-35),s.stroke(),s.beginPath(),s.moveTo(0,-54),s.quadraticCurveTo(30,-81,34,-104),s.moveTo(-1,-79),s.quadraticCurveTo(-30,-93,-29,-112),s.stroke();c(12,.7,3),s.restore(),s.lineWidth=4,s.strokeStyle=i.trim,s.strokeRect(15,15,r-30,o-30),s.globalAlpha=.58,s.lineWidth=1.5,s.strokeRect(25,25,r-50,o-50),s.strokeStyle=i.crest;for(let[h,d,f,u]of[[36,36,1,1],[r-36,36,-1,1],[36,o-36,1,-1],[r-36,o-36,-1,-1]])s.save(),s.translate(h,d),s.scale(f,u),s.lineWidth=4,s.beginPath(),s.moveTo(101,0),s.lineTo(0,0),s.lineTo(0,101),s.moveTo(73,12),s.lineTo(12,12),s.lineTo(12,73),s.moveTo(21,48),s.lineTo(21,21),s.lineTo(48,21),s.stroke(),s.restore();s.globalAlpha=1;for(let h=0;h<53e3;h++){let d=e()*r,f=e()*o;s.fillStyle=h%3===0?"rgba(215,230,222,.1)":"rgba(14,22,24,.13)",s.fillRect(d,f,1+e()*2.5,.7+e()*2)}for(let h=0;h<620;h++){let d=e()*r,f=e()<.5?e()**3*114:o-e()**3*114;s.save(),s.translate(d,f),s.rotate(e()*Math.PI),s.globalAlpha=.12+e()*.66,s.fillStyle=i.leaves[h%4],s.beginPath(),s.ellipse(0,0,1.3+e()*4,.9+e()*2,0,0,Math.PI*2),s.fill(),s.restore()}})}function Tf(i){return Jp(128,128,t=>{let e=t.createRadialGradient(64,64,3,64,64,62);e.addColorStop(0,i),e.addColorStop(.36,i),e.addColorStop(1,"#00000000"),t.fillStyle=e,t.fillRect(0,0,128,128)})}function _o(i){let t=[],e=(l,c,h,d,f,u=1,m=1,x=1,p=0,g=0,y=0)=>{if(l.index){let M=l;l=M.toNonIndexed(),M.dispose()}let w=l.attributes.position.count,b=new Float32Array(w*3),S=new Ut(c);for(let M=0;M<w;M++){let T=.92+Math.floor(M/3)%7*.018;b[M*3]=S.r*T,b[M*3+1]=S.g*T,b[M*3+2]=S.b*T}l.setAttribute("color",new Ne(b,3)),l.deleteAttribute("uv"),l.scale(u,m,x).rotateX(p).rotateY(g).rotateZ(y).translate(h,d,f),t.push(l)};return{paint:e,box:(l,c,h,d,f,u,m,x=0)=>e(new bn(1,1,1),m,l,c,h,d,f,u,0,0,x),disc:(l,c,h,d,f,u,m,x=8,p=0)=>e(new pn(d,f,u,x),m,l,c,h,1,1,1,0,p),rock:(l,c,h,d,f,u,m,x,p=0)=>e(new yi(1,p),m,l,c,h,d,f,u,0,x,.14),rod:(l,c,h,d,f,u=7)=>{let m=new O().subVectors(c,l),x=new O().addVectors(l,c).multiplyScalar(.5),p=new pn(h,d,m.length(),u);p.applyQuaternion(new dn().setFromUnitVectors(new O(0,1,0),m.normalize())),e(p,f,x.x,x.y,x.z)},finish:l=>{let c=Us(t);t.forEach(d=>d.dispose());let h=new fe(c,i);return l.add(h),h}}}function vb(i,t,e){let s=e.wood;for(let r of[-1,1]){let o=2.54*r;i.disc(o,-1.93,-8.4,.39,.61,.37,e.cliffTop),i.disc(o,-1.68,-8.4,.26,.34,.17,e.tiles),i.disc(o,-.48,-8.4,.19,.28,2.38,s,9),i.disc(o,-1.5,-8.4,.277,.283,.08,e.gold,9),i.disc(o,.58,-8.4,.204,.212,.105,e.gold,9),i.box(o,-.05,-8.4+.235,.067,1.92,.018,new Ut(s).multiplyScalar(1.22))}i.box(0,.17,-8.4,6.37,.18,.38,s),i.box(0,.255,-8.4,6.44,.07,.42,e.darkWood),i.box(0,.545,-8.4+.195,.63,.59,.12,e.darkWood),i.box(0,.58,-8.4+.26,.51,.45,.012,e.gold);for(let[r,o,a,l,c]of[[0,.56,.3,.042,0],[0,.67,.27,.037,0],[0,.505,.18,.04,0],[0,.61,.035,.24,0],[-.1,.49,.04,.18,-.64],[.1,.49,.04,.18,.64]])i.box(r,o,-8.4+.27,a,l,.014,e.darkWood,c);for(let r=-9;r<=9;r++){let o=r*.403,a=Math.pow(Math.abs(o/3.6),4)*.34,l=Math.sign(o)*Math.pow(Math.abs(o/3.6),3)*.28;i.box(o,.89+a,-8.4,.43,.23,.59,s,l),i.box(o,1.052+a,-8.4,.43,.2,.89,e.tiles,l),i.rod(new O(o,1.14+a,-8.4-.45),new O(o,1.16+a,-8.4+.45),.041,.039,e.darkWood,7),e.snow&&i.box(o,1.175+a,-8.4-.09,.425,.06,.6,e.snow,l)}for(let r of[-3.44,3.44])i.box(r,.26,-8.4,.065,.5,.065,e.darkWood),Af(i,t,e,r,-.22,-8.4+.02,.69)}function Af(i,t,e,n,s,r,o){let a=o*.31;i.disc(n,s-o*.36,r,a*1.13,a*.87,o*.16,e.darkWood,6,Math.PI/6),i.disc(n,s+o*.35,r,a*.47,a*1.4,o*.26,e.tiles,6,Math.PI/6),i.disc(n,s+o*.51,r,a*.16,a*.51,o*.15,e.gold,6,Math.PI/6),t.disc(n,s,r,a,a*.98,o*.55,e.paper,6,Math.PI/6);for(let l=0;l<6;l++){let c=(l/3+.16666666666666666)*Math.PI;i.box(n+Math.sin(c)*a,s,r+Math.cos(c)*a,.033,o*.59,.033,e.darkWood)}}function Zp(i,t,e,n,s,r,o,a){let l=(d,f,u)=>new O(n+d*o,s+f*o,r+u*o),c=l(.23*a,1.3,.06),h=l(.08*a,2.2,0);i.rod(l(0,0,0),c,.115*o,.26*o,t.bark),i.rod(c,h,.069*o,.119*o,t.bark);for(let d=0;d<8;d++){let f=d*2.389+e()*.6,u=.46+e()*1.11,m=l(Math.cos(f)*u+a*.28,2.2+e()*.96,Math.sin(f)*u*.83);i.rod(d%2===0?h:c,m,.025*o,.066*o,t.bark,5);for(let x=0;x<6;x++){let p=(e()-.5)*.98*o,g=(e()-.5)*1.15*o;i.rock(m.x+p,m.y+(e()-.3)*.55*o,m.z+g,(.43+e()*.31)*o,(.22+e()*.31)*o,(.43+e()*.32)*o,t.leaves[(d+x)%4],f+x,x%3===0?1:0)}}for(let d=0;d<4;d++){let f=d*Math.PI/2+.4;i.rod(l(0,.24,0),l(Math.cos(f)*.52,-.02,Math.sin(f)*.49),.024*o,.12*o,t.bark,5)}}function Mb(i,t,e,n){let{box:s,rock:r,disc:o,rod:a}=i;s(0,-.56,0,Va+.32,1.09,Ga+.32,e.cliffTop),s(0,-1.16,0,Va+.07,.25,Ga+.07,e.shadow),s(0,-.19,0,Va+.46,.26,Ga+.46,e.tiles),s(0,-.095,0,Va+.53,.14,Ga+.53,e.cliffTop);for(let l of[-1,1]){for(let c=0;c<18;c++){let h=c*1.55-13.2,d=.6+n()*1.7;r(h,-1.8-d*.67,l*(7.08+n()*.63),1.04+n(),d,.68+n()*.47,c%3===0?e.cliffTop:e.cliff,n()*Math.PI)}for(let c=0;c<9;c++){let h=c*1.85-7.19;r(l*(13.25+n()),-1.7-n()*2,h,.8+n()*1.64,1.4+n()*1.9,1.15+n(),c%3===0?e.cliffTop:e.cliff,n()*Math.PI)}}for(let l of[-1,1]){let c=l*7.79;for(let h=0;h<12;h++){let d=4.45+.71*h;s(l*d,-.146-h*.019,c,.72,.355,.69,e.cliffTop),s(l*d,-.281-h*.02,c,.73,.075,.72,e.tiles)}}for(let l of[-1,1]){let c=l*(l>0?8.05:7.86),h=l>0?-.29:-.82;for(let d of[-1,1])for(let f=0;f<6;f++){let u=d*(4.49+f*1.51);o(u,h,c,.2,.26,.23,e.tiles,4,Math.PI/4),s(u,h+.47,c,.185,1.01,.188,e.wood),s(u,h+.99,c,.235,.092,.225,e.gold),o(u,h+1.085,c,.034,.113,.13,e.darkWood,6),f>0&&(s(u-d*.75,h+.52,c,1.49,.13,.115,e.wood),s(u-d*.75,h+.81,c,1.5,.135,.159,e.wood),s(u-d*.75,h+.89,c,1.49,.044,.19,e.darkWood),s(u-d*.75,h+.66,c,.1,.39,.092,e.darkWood)),(f===0||f===4)&&Af(i,t,e,u,h+1.25,c,.59)}}for(let l=0;l<12;l++){let c=l<6?-1:1,h=l%6,d=c*(7.47+h*.39),f=-.24-h*.21-(c<0?h*.09:0);s(0,f,d,6.33-h*.13,.36,.54,e.cliffTop),s(0,f+.17,d+.06,6.35-h*.13,.069,.49,e.tiles),s(0,f+.212,d+.11,6.24-h*.13,.024,.07,e.trim)}for(let l of[-1,1]){s(l*3.63,-1.39,-8.42,1.26,.31,2.46,e.cliffTop);for(let h of[5.9*l,10.45*l])o(h,-1.48+.11,-8.53,.28,.34,.22,e.cliffTop,6),s(h,-1.48+.84,-8.53,.091,1.51,.091,e.darkWood),s(h,-1.48+1.58,-8.53,.63,.07,.079,e.gold),s(h,-1.48+1.13,-8.53+.035,.49,.827,.035,e.wood),s(h,-1.48+1.14,-8.53+.06,.08,.67,.011,e.gold),s(h,-1.48+.76,-8.53+.062,.49,.053,.012,e.gold),i.paint(new In(1),e.paper,h,-1.48+1.31,-8.53+.075,.12,.12,.035);for(let h=0;h<4;h++){let d=l*(10.3+h*1.35);r(d,-2.08-n()*.9,-8-n()*2.25,1.04+n(),.7+n()*.8,1+n(),e.cliffTop,n()),e.snow&&r(d,-1.29-n()*.45,-8.7,.85,.18,.7,e.snow,n())}for(let h=0;h<2;h++){let d=l*(13.58+h*.34),f=h===0?-3.9:5.8;r(d,-1.64,f,1.32,1.17,1.44,e.cliffTop,n(),1),Zp(i,e,n,d,-1.22,f,h===0?.87:.64,l)}Zp(i,e,n,l*8.27,-1.9,-9.4,.67,l);let c=new O(l*3.54,-.27,-8.97);for(let h=1;h<10;h++){let d=new O(l*(3.54+h*.87),-.27-Math.sin(h*.35)*.28,-8.97);a(c,d,.023,.023,e.gold,5),h%2===1&&s(d.x,d.y-.14,d.z,.066,.23,.026,e.paper,.23*l),c.copy(d)}}vb(i,t,e)}function bb(i,t,e,n,s){let r=Tf(t.clouds+"92");n.push(r);let o=new Re({map:r,transparent:!0,opacity:.36,depthWrite:!1});s.push(o);let a=[[-11,16,17,5],[-2,17,18,5.5],[9,16.8,18,6],[-13,-11.5,15,7],[0,-13,25,7],[14,-12,15,7],[-17,2,13,16],[17,2.8,14,18]],l=new Zn(new $e(1,1),o,a.length),c=new Ce;for(let[h,[d,f,u,m]]of a.entries())c.position.set(d,-5-e()*.5,f),c.rotation.set(-Math.PI/2,0,0),c.scale.set(u,m,1),c.updateMatrix(),l.setMatrixAt(h,c.matrix);i.add(l)}function Sb(i,t,e,n,s){let r=Tf(t.paper+"94");n.push(r);let o=new Re({map:r,blending:jn,depthWrite:!1,transparent:!0,opacity:e===1?.74:.36,toneMapped:!1});s.push(o);let a=new Zn(new $e(1,1),o,10),l=new Ce;l.rotation.x=-Math.PI*.31;let c=0;for(let h of[-1,1]){for(let d of[4.49,10.53])for(let[f,u]of[[.96,8.22],[.43,-7.7]])l.position.set(h*d,f,u),l.scale.set(1.33,1.33,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix);l.position.set(h*3.44,-.22,-8.21),l.scale.set(1.59,1.59,1),l.updateMatrix(),a.setMatrixAt(c++,l.matrix)}i.add(a)}function wb(i,t,e){let n=new pe,s=new pe,r=new pe,o=new pe;n.add(s,r),s.add(o);let a=_o(t),l=_o(t),c=_o(t),h=_o(e),d=i.cliffTop,f=new Ut(i.cliffTop).lerp(new Ut("#899797"),.36),u=f.clone().multiplyScalar(1.35);a.disc(0,.075,0,.79,.97,.15,d,8,Math.PI/8),a.disc(0,.18,0,.61,.775,.12,u,8,Math.PI/8),a.disc(0,.29,0,.41,.55,.14,f,8,Math.PI/8),a.disc(0,.65,0,.26,.34,.62,f,4,Math.PI/4),a.disc(0,.996,0,.49,.3,.145,d,6,Math.PI/6),a.disc(0,1.08,0,.56,.51,.083,u,6,Math.PI/6),Af(a,h,i,0,1.41,0,.79);let m=i.snow??u;a.disc(0,1.77,0,.31,.64,.155,m,6,Math.PI/6),a.disc(0,1.94,0,.155,.31,.179,d,6,Math.PI/6),a.rock(0,2.09,0,.112,.13,.112,u,.8);for(let x=0;x<4;x++){let p=x*Math.PI/2;a.paint(new In(.085),d,Math.sin(p)*.221,.69,Math.cos(p)*.221,1,1.63,1);let g=[[-.19,.92],[-.06,.81],[-.1,.67],[.046,.52],[.027,.37]];for(let y=1;y<g.length;y++){let w=([b,S])=>new O(b*Math.cos(p)+.257*Math.sin(p),S,.257*Math.cos(p)-b*Math.sin(p));c.rod(w(g[y-1]),w(g[y]),.024,.027,i.shadow,5)}}l.disc(0,.061,0,.86,.95,.12,d,7,.22);for(let x=0;x<7;x++){let p=x*2.399,g=.11+x*.088;l.rock(Math.cos(p)*g,.185-x*.016,Math.sin(p)*g,.265,.195-x*.013,.21,x%2?u:f,p)}return a.finish(s).castShadow=!0,h.finish(s),c.finish(o),l.finish(r),{display:n,standing:s,rubble:r,crack:o,hp:void 0,hit:-100}}function Tb(i,t,e,n,s){let r=e===2?96:61,o=e===2?new In(1):new ya(new _i([new Tt(-.13,0),new Tt(-.05,.046),new Tt(-.06,.1),new Tt(.005,.069),new Tt(.066,.112),new Tt(.061,.045),new Tt(.13,.008),new Tt(.049,-.043),new Tt(.034,-.1),new Tt(-.022,-.053),new Tt(-.086,-.067)])),a=new Re({side:Ie,transparent:!0,opacity:e===0?.75:.6});s.push(a);let l=new Zn(o,a,r);l.instanceMatrix.setUsage(Si),l.frustumCulled=!1,i.add(l);let c=Array.from({length:r},(d,f)=>(l.setColorAt(f,new Ut(t.leaves[f%4])),{x:n()*33,y:n()*4.9,z:n()*20,spin:n()*6.28,speed:.18+n()*.52,size:.29+n()*.71})),h=new Ce;return d=>{for(let[f,u]of c.entries()){let m=u.spin+d*u.speed,x=d*(e===2?.4:.58)+Math.sin(m)*.54;h.position.set(-16.5+(u.x+x+33)%33,.06+((u.y-d*u.speed)%4.9+4.9)%4.9,-9.2+u.z+Math.sin(m*.9)*.8),h.rotation.set(m*1.65,m,m*.42),h.scale.setScalar(u.size*(e===2?.035:.88)),h.updateMatrix(),l.setMatrixAt(f,h.matrix)}l.instanceMatrix.needsUpdate=!0}}function Kp(i,t,e=0){let n=Yp[e]??Yp[0],s=$p(8372),r=new pe;r.name="Mountain shrine",i.add(r);let o=[],a=[],l=yb(n,e);o.push(l);let c=new Jn({map:l,roughness:.94,metalness:.015}),h=new Jn({roughness:.91,vertexColors:!0,flatShading:!0}),d=new Re({vertexColors:!0,toneMapped:!1}),f=new Re({color:n.ravine});a.push(c,h,d,f);let u=new fe(new $e(Va,Ga),c);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,r.add(u);let m=new fe(new $e(100,100),f);m.rotation.x=-Math.PI/2,m.position.y=-7,r.add(m),bb(r,n,s,o,a);let x=_o(h),p=_o(d);Mb(x,p,n,s),x.finish(r).receiveShadow=!0,p.finish(r),Sb(r,n,e,o,a);let g=Tf("#141a238a"),y=new Re({map:g,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});o.push(g),a.push(y);let w=new $e(1,1),b=[],S=Tb(r,n,e,s,a);function M(T,_){for(S(T);b.length<_.length;){let A=wb(n,h,d),R=new fe(w,y);R.rotation.x=-Math.PI/2,R.position.y=.012,A.display.add(R),A.shade=R,r.add(A.display),b.push(A)}for(let[A,R]of b.entries()){let U=_[A];if(R.display.visible=!!U,!U){R.hp=void 0;continue}let{x:k,z:q,r:P,hp:F,maxHp:z}=U,B=F/(z||1);R.hp!==void 0&&F<R.hp&&(R.hit=T),(F>R.hp||T<R.hit)&&(R.hit=-100),R.hp=F,R.display.position.set(k,0,q),R.display.scale.setScalar(P),R.shade.scale.set(2.73,2.3,1),R.shade.position.x=.14,R.shade.position.z=.12,R.standing.visible=F>0,R.rubble.visible=F<=0,R.crack.visible=B<.67;let Y=Math.max(0,1-(T-R.hit)*5);R.standing.rotation.z=Math.sin((T-R.hit)*55)*Y*.1}}return M(0,t),{update:M,dispose(){let T=new Set([w]);r.traverse(_=>{_.geometry&&T.add(_.geometry),_.isInstancedMesh&&_.dispose()});for(let _ of T)_.dispose();for(let _ of a)_.dispose();for(let _ of o)_.dispose();i.remove(r)}}}var Ha=Math.PI*2,Ab=i=>Math.max(0,Math.min(1,i)),gh={lens:[10050047,16762202,16777165],rail:[10050047,16762202,16777165],hammer:[14038033,16742443,16773282],punch:[14562577,16748082,16773808],echo:[14562577,16748082,16773808],nest:[2530414,9043921,15400946]},jp={lens:.82,rail:.68,hammer:.92,punch:.53,echo:.61,nest:.56},Qp={lens:0,hammer:1,nest:2,rail:3},Eb=24,Cb=Object.fromEntries(Object.entries(gh).map(([i,t])=>[i,t.map(e=>new Ut(e))])),Rb=`
  varying vec2 u;
  void main() {
    u = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ib=`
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
`;function tm(i,t){let e=t.flatMap(s=>s.flatMap(r=>i[r])),n=new _e;return n.setAttribute("position",new Kt(e,3)),n}function Pb(i,t){let e=[i.getAttribute("position"),t.getAttribute("position")],n=new Ce;n.position.set(.25,.04,-.06),n.rotation.y=.18,n.scale.set(.29,.025,.026),n.updateMatrix();let s=new O,r=[],o=[];for(let[a,l]of[8316348,2132593].entries()){let c=new Ut(l),h=e[a];for(let d=0;d<h.count;d++)s.fromBufferAttribute(h,d),a===1&&s.applyMatrix4(n.matrix),r.push(s.x,s.y,s.z),o.push(c.r,c.g,c.b)}i.setAttribute("position",new Kt(r,3)),i.setAttribute("color",new Kt(o,3))}function em(i){let t=new pe;t.name="Echo spell effects",i.add(t);let e=new Map,n=new Map,s=[],r={plane:new $e(1,1),box:new bn(1,1,1),gem:new In(1,0),chip:new va(1,0),hoop:new Fi(1,.033,6,64).rotateX(Math.PI/2),hex:new Fi(1,.045,5,6).rotateX(Math.PI/2),ring:new Ni(.95,1,80).rotateX(-Math.PI/2),beam:new pn(1,1,1,8,1).rotateX(Math.PI/2),bird:tm([[0,.09,.6],[0,.14,.15],[0,.17,-.43],[-.15,0,.01],[.15,0,.01],[0,-.07,-.13],[0,.28,.34]],[[0,1,6],[0,6,3],[0,4,6],[3,6,1],[4,1,6],[1,3,2],[1,2,4],[2,3,5],[2,5,4],[0,5,3],[0,4,5]]),wing:tm([[0,.04,.18],[0,0,-.3],[.37,.08,-.06],[.66,-.035,-.22],[.31,-.09,-.32],[.23,.025,.06]],[[0,5,2],[0,2,1],[1,2,4],[5,3,2],[2,3,4]])};Pb(r.wing,r.gem);let o=new Map,a=new Ce,l,c=!0,h=!0,d=!0,f=(N=t)=>{let V=new pe;return N.add(V),V};function u(N,V=1,W=!1){return new Re({color:N,opacity:V,transparent:V<1||W,side:Ie,depthWrite:V===1&&!W,blending:W?jn:ki,toneMapped:!1,forceSinglePass:W})}function m(N,V,W,Q=0,xt=0,yt=0){let dt=new fe(V,W);return dt.position.set(Q,xt,yt),N.add(dt),dt}function x(N,V,W,Q){let xt=new Zn(V,W,Q);return xt.instanceMatrix.setUsage(Si),xt.frustumCulled=!1,N.add(xt),xt}function p(N){return Array.from({length:N},()=>new Ce)}function g(N,V){let W=0;for(let Q of V)Q.visible&&(Q.updateMatrix(),N.setMatrixAt(W++,Q.matrix));N.count=W,N.visible=W>0,W>0&&(N.instanceMatrix.needsUpdate=!0)}function y(N,V,W){let[Q,xt,yt]=gh[V],dt=m(N,r.plane,new Je({vertexShader:Rb,fragmentShader:Ib,transparent:!0,depthWrite:!1,side:Ie,toneMapped:!1,uniforms:{mode:{value:W},clock:{value:0},remaining:{value:1},alpha:{value:1},low:{value:new Ut(Q)},high:{value:new Ut(xt)},white:{value:new Ut(yt)}}}),0,.045);return dt.rotation.x=-Math.PI/2,dt}function w(N,V=!1){let W=f(N),Q=u(15400946),xt=u(16777215);xt.vertexColors=!0,m(W,r.bird,Q);let yt=[-1,1].map(X=>{let D=f(W);return D.scale.x=X,D.position.x=X*.05,m(D,r.wing,xt),D}),dt;if(V){let X=y(W,"nest",4);dt=X.material;let D=m(W,r.plane,dt);X.position.set(-.17,-.055,-.88),D.position.set(.17,-.055,-.88),X.rotation.set(-Math.PI/2,0,-.15),D.rotation.set(-Math.PI/2,0,.15),X.scale.set(.42,1.52,1),D.scale.copy(X.scale)}return{group:W,wings:yt,tailMaterial:dt}}function b(N,V){N.group.rotation.z=.1*Math.sin(V*8),N.wings.forEach((W,Q)=>{W.rotation.z=(Q?1:-1)*(.24+.61*Math.sin(V*20))}),N.tailMaterial&&(N.tailMaterial.visible=d,N.tailMaterial.uniforms.clock.value=V)}function S(N){let V=f(),W=y(V,N,Qp[N]),[,Q,xt]=gh[N],yt=f(V),dt=[],X=[],D={lens:8,nest:6,hammer:11,rail:6}[N],tt=p(D),ot=N==="hammer"?u(Q,.82,!0):N==="lens"?u(Q,.88,!0):u(xt,.9,!0),mt=x(yt,N==="hammer"?r.chip:r.gem,ot,D);if(N==="lens"){dt.push(m(yt,r.hoop,u(Q,.91,!0)),m(yt,r.hoop,u(xt,.72,!0)),m(yt,r.hex,u(11830527,.8,!0)));let St=m(yt,r.gem,u(xt,.9,!0));St.scale.set(.25,.53,.25),dt.push(St)}else if(N==="nest"){dt.push(m(yt,r.hex,u(Q,.77,!0)));for(let St=0;St<3;St++)X.push(w(yt))}else N==="rail"&&dt.push(m(yt,r.hex,u(Q,.86,!0)));return{node:V,surface:W,details:yt,hoops:dt,shards:tt,shardBatch:mt,cranes:X}}function M(N,V,W){let{kind:Q,x:xt,z:yt,angle:dt=0,r:X=1,length:D=12}=N,tt=Ab(N.life/Math.max(.01,N.maxLife||1)),ot=1-tt,{node:mt,surface:St,details:wt,hoops:nt,shards:ut,shardBatch:it,cranes:at}=V;if(mt.position.set(xt,0,yt),mt.rotation.y=dt,St.material.uniforms.remaining.value=tt,St.material.uniforms.clock.value=W,St.scale.set(2*X,Q==="rail"?D:2*X,1),St.position.z=Q==="rail"?D*.5:0,Q==="lens"){wt.position.y=1.63-.63*ot;let gt=Math.min(X*.67,2.1)*(1-ot*.34);nt[0].rotation.set(.63+Math.sin(W*2)*.23,W*1.3,.38),nt[1].rotation.set(-.58,-W*1.8,-.48),nt[2].rotation.set(.12,W*.96,.07),nt[0].scale.setScalar(gt),nt[1].scale.setScalar(gt*.84),nt[2].scale.setScalar(gt*1.14),nt[3].rotation.set(.22,W*3,.19),ut.forEach((ht,I)=>{let H=I*Ha/ut.length-W*(1.4+ot);ht.position.set(Math.sin(H)*gt,.22*Math.sin(H*3),Math.cos(H)*gt),ht.scale.set(.1,.19+ot*.09,.1),ht.rotation.y=H})}else if(Q==="hammer")ut.forEach((gt,ht)=>{let I=ht*Ha/ut.length,H=.55+.45*Math.sin(W*17+ht*2),K=X*(.18+ot*(.52+.21*Math.sin(ht*5)));gt.position.set(Math.sin(I)*K,.04+ot*.47*H,Math.cos(I)*K),gt.rotation.set(I,W+ht,H*.73),gt.scale.setScalar(.1+ot*.16*H)});else if(Q==="nest"){wt.position.y=1.09+.09*Math.sin(W*5);let gt=Math.min(1,X*.72);nt[0].scale.setScalar(gt),nt[0].rotation.y=-W*.74,at.forEach((ht,I)=>{let H=W*(1.15+ot*.8)+I*Ha/at.length;ht.group.position.set(Math.sin(H)*gt,.12+.17*Math.sin(H*2),Math.cos(H)*gt),ht.group.rotation.y=H+Math.PI/2,ht.group.scale.setScalar(.49+ot*.13),b(ht,W+I*.26)}),ut.forEach((ht,I)=>{let H=I*Ha/ut.length;ht.visible=(I+1)/ut.length>ot,ht.visible&&(ht.position.set(Math.sin(H)*gt*1.2,-.11,Math.cos(H)*gt*1.2),ht.scale.setScalar(.12))})}else wt.position.y=.66,nt[0].scale.setScalar(Math.min(X,1.12)*(.95-ot*.47)),nt[0].rotation.set(Math.PI/2,0,W*1.8),ut.forEach((gt,ht)=>{let I=W*3+ht*Ha/ut.length,H=Math.min(X,1.12)*(.93-ot*.53);gt.position.set(Math.sin(I)*H,Math.cos(I)*H,.03),gt.scale.set(.1,.1,.22+ot*.28),gt.rotation.z=-I});g(it,ut)}function T(N){N.removeFromParent();let V=new Set;N.traverse(W=>{W.material&&V.add(W.material),W.isInstancedMesh&&W.dispose()});for(let W of V)W.dispose()}function _(N,V){let W=o.get(N)?.pop();return W?(t.add(W.node??W.group),W):V()}function A(N,V,W){let Q=o.get(N);Q||(Q=[],o.set(N,Q));let xt=V.node??V.group;Q.length===W?T(xt):(xt.removeFromParent(),Q.push(V))}function R(N,V){for(let[W,Q]of N)V.has(W)||(A(Q.poolKey,Q,Q.poolKey==="crane"?8:2),N.delete(W));V.clear()}function U(N){let[V,W,Q]=gh[N],xt=f(),yt=[],dt=p(N==="rail"?8:N==="punch"?4:0),X=[],D=N==="rail"||N==="punch",tt=u(W,.72,!0),ot=u(V,.38,!0),mt=u(Q,.96,!0),St=m(xt,N==="lens"?r.hex:r.ring,tt,0,.073),wt=m(xt,r.ring,ot,0,.062);if(D){let it=N==="rail"?r.beam:r.gem;for(let at of[ot,tt,mt])yt.push(m(xt,it,at));if(N==="punch")dt.forEach((at,gt)=>at.rotation.set(.23,.16,gt*.05-.08)),X.push({mesh:x(xt,r.box,tt,4),transforms:dt});else for(let[at,gt]of[mt,tt].entries())X.push({mesh:x(xt,r.hex,gt,4),transforms:dt.filter((ht,I)=>I%2===at)})}else for(let it of[ot,tt,mt])yt.push(m(xt,N==="hammer"?r.chip:r.gem,it));let nt=x(xt,r.chip,u(16777215,.92,!0),N==="rail"?70:40),ut=Array.from({length:nt.count},(it,at)=>{let gt=at*2.399963;return nt.setColorAt(at,Cb[N][at%3]),{x:Math.sin(gt),z:Math.cos(gt),speed:0,size:0,position:0,lift:0}});return{node:xt,type:N,line:D,layers:yt,glints:dt,glintBatches:X,ring:St,outer:wt,dust:nt,debris:ut,bloom:ot,glow:tt,flash:mt}}function k(N){A("impact:"+N.type,N,4)}function q(N){let V=N.type;if(!Object.hasOwn(jp,V))return;s.length===Eb&&k(s.shift());let W=_("impact:"+V,()=>U(V));W.start=void 0,W.radius=N.r??(V==="punch"?.8:2.4),W.length=N.length??(V==="rail"?12:3.25),W.node.position.set(N.x,0,N.z),W.node.rotation.y=N.angle??0;let Q=(xt,yt)=>Math.abs(Math.sin(xt*47.359+yt*391.6+N.x*.4+N.z*1.3)*5973.108)%1;W.debris.forEach((xt,yt)=>{xt.size=.055+Q(yt,1)*.13,xt.speed=.76+Q(yt,2)*1.03,xt.position=W.line?Q(yt,3)*W.length:0,xt.lift=.38+Q(yt,4)*2.1}),s.push(W)}function P(N,V){let{type:W,radius:Q,length:xt,line:yt,ring:dt,outer:X,glow:D,bloom:tt,flash:ot,layers:mt,glints:St,glintBatches:wt,dust:nt,debris:ut}=N,it=1-(1-V)**3,at=(1-V)**1.46;D.opacity=.82*at,tt.opacity=.5*at,ot.opacity=.99*at**1.68,nt.material.opacity=.86*at,dt.scale.setScalar((yt?Math.min(Q,1.2):Q)*(.27+it*1.18)),dt.rotation.y=it*.6,X.scale.setScalar((yt?Math.min(Q,1.2):Q)*(.42+it*1.39)),W==="rail"?(mt.forEach((ht,I)=>{let H=Q*[.99,.68,.26][I]*Math.max(.06,1-V*1.21);ht.scale.set(H,H*[.96,.72,.64][I],xt),ht.position.set(0,.77+I*.03,xt*.5),ht.rotation.z=.42+it*.31*(I%2?-1:1)}),St.forEach((ht,I)=>{ht.position.set(0,.78,xt*((I+.32)/St.length)),ht.rotation.set(Math.PI/2,0,I*.34+it),ht.scale.setScalar(Q*(.52+Math.sin(V*Math.PI)*.69))})):W==="punch"?(mt.forEach((ht,I)=>{ht.position.set(0,.9+I*.055,xt*(.4+it*.48)),ht.scale.set(Q*[.97,.69,.43][I]*(.46+at*.55),.57-I*.14,xt*(.34-I*.053)),ht.rotation.z=it*.47}),St.forEach((ht,I)=>{ht.position.set((I-1.5)*.2,1.04+.08*Math.sin(I),xt*(.54+it*.47)),ht.scale.set(.19*at,.25*at,.39*at)})):mt.forEach((ht,I)=>{let H=W==="hammer"?2.15:W==="lens"?1.78:.84;ht.position.set(0,.21+(1-V)*(.47+I*.09),0),ht.scale.set(Q*(.44-I*.11)*at,H*(.84-I*.18)*at,Q*(.47-I*.11)*at),ht.rotation.set(.12+it*.2,I*.73+it*1.2,-.14)});for(let{mesh:ht,transforms:I}of wt)g(ht,I);if(nt.visible=h,!h)return;nt.count=c?ut.length:W==="rail"?36:24;let gt=Math.sin(V*Math.PI);for(let ht=0;ht<nt.count;ht++){let I=ut[ht],H=Q*it*I.speed;a.position.set(I.x*H,Math.max(.07,.21+gt*I.lift+(yt?.43:0)),yt?I.position+I.z*it*.57:I.z*H),a.rotation.set(ht+V*5,V*7-ht,V*8),a.scale.set(I.size*at,I.size*at*1.5,I.size*at),a.updateMatrix(),nt.setMatrixAt(ht,a.matrix)}nt.instanceMatrix.clearUpdateRanges(),nt.instanceMatrix.addUpdateRange(0,nt.count*16),nt.instanceMatrix.needsUpdate=!0}let F=new Set,z=new Set;function B(N,V){if(Number.isFinite(V)||(V=l??0),l!==void 0&&V<l)for(let W=s.length-1;W>=0;W--)s[W].start!==void 0&&(k(s[W]),s.splice(W,1));l=V;for(let W of N.zones??[]){if(!Object.hasOwn(Qp,W.kind)||W.life<=0)continue;let Q=W.kind+":"+W.id;if(F.add(Q),!e.has(Q)){let xt="zone:"+W.kind,yt=_(xt,()=>S(W.kind));yt.poolKey=xt,e.set(Q,yt)}M(W,e.get(Q),V)}R(e,F);for(let W of N.shots??[]){if(W.kind!=="crane")continue;if(z.add(W.id),!n.has(W.id)){let yt=_("crane",()=>w(t,!0));yt.poolKey="crane",n.set(W.id,yt)}let Q=n.get(W.id),xt=V+(Number(W.id)||0)*.37;Q.group.position.set(W.x,1.04+.13*Math.sin(xt*9),W.z),Q.group.rotation.y=Math.atan2(W.vx,W.vz),Q.group.scale.setScalar(Math.max(.74,2*(W.r??.4))),b(Q,xt)}R(n,z);for(let W=s.length-1;W>=0;W--){let Q=s[W];Q.start??=V;let xt=(V-Q.start)/jp[Q.type];xt>=1?(k(Q),s.splice(W,1)):P(Q,xt)}}function Y(){T(t),t.clear();for(let N of o.values())for(let V of N)T(V.node??V.group);o.clear(),e.clear(),n.clear(),s.length=0;for(let N of Object.values(r))N.dispose()}function j(N){c=N.tier==="high",h=N.particles,d=N.trails}return{update:B,burst:q,dispose:Y,setQuality:j}}var xh=Math.PI*2,nm=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Gi={prism:[9590015,16763984,16773068],forge:[16728097,16747032,16768934],flock:[641685,8912863,15532024],ember:[16737835,16765291,16774092],tide:[1363925,8911850,15925235],gale:[16103751,16771221,16775375],blue:[3054019,10287103,16121855],coral:[14174787,16751217,16772834]},Lb={fire:"ember",wave:"tide",wind:"gale"},Db={fire:0,pool:1,vortex:2,warning:3},Ub=`
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Nb=`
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
`,Fb=`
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
`,Ob=`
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
`;function Ef(i,t,e){let n=[],s=[],r=[];for(let a=0;a<=e;a++){let l=a/e,c=i(l),h=i(l+.001).sub(c),d=new O(-h.z,0,h.x).normalize().multiplyScalar(t(l)*.5);if(n.push(c.x-d.x,c.y-.035,c.z-d.z),n.push(c.x+d.x,c.y+.035,c.z+d.z),s.push(l,0,l,1),a<e){let f=a*2;r.push(f,f+2,f+1,f+1,f+2,f+3)}}let o=new _e;return o.setAttribute("position",new Kt(n,3)),o.setAttribute("uv",new Kt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Bb(){let i=[],t=[],e=[[.14,.02,.1],[.17,0,.31],[-.05,.012,.98],[-.21,-.025,.45],[-.1,-.07,.12],[-.018,.085,.42]],n=[[0,1,5,11588569],[1,2,5,16187391],[2,3,5,8036011],[3,4,5,5403007],[4,0,5,14609904],[4,3,2,2701640],[4,2,1,6060678],[4,1,0,7243665]],s=new Ut;for(let o=0;o<4;o++){let a=Math.cos(o*xh/4),l=Math.sin(o*xh/4);for(let[c,h,d,f]of n){s.setHex(f);for(let u of[c,h,d]){let[m,x,p]=e[u];i.push(m*a+p*l,x,-m*l+p*a),t.push(s.r,s.g,s.b)}}}let r=new _e;return r.setAttribute("position",new Kt(i,3)),r.setAttribute("color",new Kt(t,3)),r.computeVertexNormals(),r}function im(i){let t=new pe;t.name="Combat effects",i.add(t);let e=new Set,n=I=>(e.add(I),I),s=I=>n(new Re({toneMapped:!1,...I})),r=(I,H)=>n(new Je({vertexShader:Ub,fragmentShader:I,uniforms:H,depthWrite:!1,transparent:!0,side:Ie,toneMapped:!1})),o=(I,H)=>r(Fb,{color:{value:new Ut(I)},core:{value:new Ut(H)},opacity:{value:1},time:{value:0}});function a(I,H,K,L=0){let At=new fe(I,H);return At.renderOrder=L,K.add(At),At}let l=n(new $e(2,2).rotateX(-Math.PI/2)),c=n(new Ni(.89,1,64).rotateX(-Math.PI/2)),h=n(new ca(1,28).rotateX(-Math.PI/2)),d=n(new or(1,28,16)),f=n(new yi(1,1)),u=n(Bb()),m=n(new Ni(.075,.145,18).rotateX(-Math.PI/2)),x=n(new $e(2,2)),p=n(new In(1,0)),g=s({color:925739,transparent:!0,opacity:.3,depthWrite:!1}),y=s({vertexColors:!0,side:Ie}),w=s({color:1717312,side:Ie}),b=r(`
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
  `,{color:{value:new Ut(15859711)}});b.blending=jn;let S=n(Ef(I=>new O(Math.sin(I*Math.PI)*.44,Math.sin(I*Math.PI)*.25,-3+I*3.27),I=>.09+I*.52,30)),M=n(Ef(I=>{let H=-1.26+I*2.52;return new O(Math.sin(H),.12+Math.sin(H)*.28,Math.cos(H))},I=>.07+.38*Math.sin(I*Math.PI),32)),T=n(Ef(I=>{let H=-1.45+I*2.9,K=.82+I*.24;return new O(Math.sin(H)*K,.25+I*.73,Math.cos(H)*K)},I=>.1+.45*Math.sin(I*Math.PI),42)),_={};for(let[I,[H,K,L]]of Object.entries(Gi))_[I]={trail:o(H,K),arc:o(K,L),core:s({color:L}),rim:s({color:K}),color:s({color:H}),shadow:s({color:H,transparent:!0,opacity:.21,depthWrite:!1,side:Ie})};let A=[],R=[],U=[],k=[],q=[],P=!0,F=!0,z=0,B=0,Y=0,j=250,N=new Zn(p,s({color:16777215}),j);N.frustumCulled=!1,N.instanceMatrix.setUsage(Si),N.count=0,t.add(N);let V=new Ce,W=new Ut,Q=new O(0,1,0),xt=new O;function yt(I,H,K,L,At,Ct,E,v,G,J=7){if(!P)return;let et=B++%j,vt=q[et]??(q[et]={});Object.assign(vt,{x:I,y:H,z:K,vx:L,vy:At,vz:Ct,color:E,life:v,size:G,gravity:J,started:z})}function dt(I,H,K,L,[At,Ct,E],v=.9,G=null){if(P)for(let J=0;J<K;J++){let et=G==null?Math.random()*xh:G+(Math.random()-.5)*2.2,vt=L*(.25+Math.random()*.85);yt(I,v,H,Math.sin(et)*vt,1.1+Math.random()*L*.55,Math.cos(et)*vt,[At,Ct,E][J%3],.18+Math.random()*.46,.026+Math.random()*.12)}}function X(){let I=new pe;t.add(I);let H=a(h,g,I,1),K=a(h,_.blue.shadow,I,1),L=new pe,At=new pe,Ct=new pe,E=new pe;I.add(L),L.add(At),At.add(Ct,E);let v=a(S,_.blue.trail,L,6),G=a(S,_.blue.arc,L,7);G.position.set(-.12,-.11,.08),G.scale.set(.42,.5,.84),a(u,y,Ct);let J=a(m,w,Ct);J.position.y=.045;let et=a(x,b,Ct,12);et.rotation.set(-.95,.18,-.27);let vt=a(f,_.ember.color,E),Mt=a(f,_.ember.core,E),ft=a(M,_.ember.arc,E,8),pt=a(M,_.ember.trail,E,7);return{rig:I,shade:H,halo:K,air:L,model:At,steel:Ct,magic:E,wake:v,wakeFine:G,shine:et,body:vt,heart:Mt,lip:ft,flare:pt}}function D(){let I=r(Nb,{time:{value:0},phase:{value:0},fade:{value:1},color:{value:new Ut}});return{surface:a(l,I,t,3),material:I,lastEmission:-1}}function tt(){let I=r(Ob,{time:{value:0},opacity:{value:1},color:{value:new Ut(10287103)}});I.side=Oi;let H=a(d,I,t,9),K=a(c,s({color:10287103,transparent:!0,opacity:.78,depthWrite:!1,side:Ie}),t,4);return{surface:H,underlay:K,material:I}}function ot(){let I=new pe;t.add(I);let H=a(T,o(16777215,16777215),I,9),K=a(T,o(16777215,16777215),I,10),L=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Ie}),I,5),At=a(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Ie}),I,4),Ct=a(x,b,I,11);return{node:I,sweep:H,edge:K,rim:L,shimmer:At,ray:Ct,type:"",duration:0,started:-10}}function mt(I){let{type:H,kind:K,x:L,z:At,seat:Ct}=I,E=I.angle??0,v=I.r??1,G=Object.hasOwn(Gi,K)?K:Ct===1?"coral":"blue",et=Gi[H==="parry"?"blue":G],vt=Y++%36,Mt=k[vt]??(k[vt]=ot()),ft=H==="hit"||H==="break"||H==="ko",pt=H==="slash"||H==="dash",Et=Math.max(pt?1.35:.68,v);Object.assign(Mt,{type:H,started:z,duration:H==="ko"?.83:H==="blast"?.6:H==="steam"?.65:pt?.33:.41,radius:Et,angle:E}),Mt.node.position.set(L,.038,At),Mt.node.rotation.y=E,Mt.node.visible=!0,Mt.sweep.visible=pt,Mt.edge.visible=pt,Mt.rim.visible=H!=="dash",Mt.shimmer.visible=H!=="dash"&&H!=="slash",Mt.ray.visible=ft||H==="parry"||H==="cast"||H==="blast",Mt.sweep.material.uniforms.color.value.setHex(et[0]),Mt.sweep.material.uniforms.core.value.setHex(et[1]),Mt.edge.material.uniforms.color.value.setHex(et[1]),Mt.edge.material.uniforms.core.value.setHex(et[2]),Mt.rim.material.color.setHex(et[1]),Mt.shimmer.material.color.setHex(et[0]),Mt.sweep.rotation.y=H==="dash"?Math.PI:0,Mt.edge.rotation.y=Mt.sweep.rotation.y-.12,Mt.edge.position.y=.14,Mt.ray.position.y=ft?1.1:.62,Mt.ray.rotation.set(-.79,-E,.27),H==="steam"?dt(L,At,28,4,[11394266,14151403,16056312],.28):dt(L,At,H==="ko"||H==="blast"?40:H==="parry"?23:pt?15:13,H==="ko"||H==="blast"?7:H==="break"?5.6:4.5,et,pt?.6:.9,H==="slash"?E:null)}function St(I){let H=0;for(let K of I.slice(0,48)){let L=A[H]??(A[H]=X());H++;let At=K.kind==="steel",Ct=At?K.seat===1?"coral":"blue":Lb[K.kind]??"gale",E=_[Ct],v=Math.atan2(K.vx,K.vz),G=z*(At?18:8)+K.id,J=1+(At?.012:.11)*Math.sin(G),et=At?Math.max(.62,K.r*2.2):Math.max(.54,K.r);if(L.rig.visible=!0,L.rig.position.set(K.x,0,K.z),L.rig.rotation.y=v,L.shade.position.set(.14,.034,.055),L.shade.scale.set(et*.95,1,et*.66),L.halo.position.set(0,.032,0),L.halo.scale.set(et*1.26,1,et*.95),L.halo.material=E.shadow,L.air.position.y=J,L.wake.visible=L.wakeFine.visible=F,L.wake.material=E.trail,L.wakeFine.material=E.arc,L.wake.scale.set(At?.67:et*1.2,1,At?.87:1.13),L.wake.rotation.z=Math.sin(G)*.18,L.model.scale.setScalar(et),L.model.rotation.set(0,0,0),L.steel.visible=At,L.magic.visible=!At,At){L.steel.rotation.set(.13+.08*Math.sin(G),G,.19);let vt=Math.pow(Math.abs(Math.sin(G*.42)),11);L.shine.position.set(.023,.079,.76),L.shine.scale.set(.19+vt*.27,.13+vt*.19,1)}else{let vt=K.kind==="wave",Mt=K.kind==="fire";if(L.body.visible=Mt,L.heart.visible=!vt,L.body.material=E.color,L.body.scale.set(.79,.88,1.02),L.body.rotation.set(G*.59,-G*.38,G*.14),L.heart.material=E.core,L.heart.position.set(0,.04,Mt?.38:0),L.heart.scale.setScalar(Mt?.66:.48),L.heart.rotation.set(G,-G*.54,0),L.lip.material=E.arc,L.lip.scale.set(vt?1.46:.92,1,vt?.77:.89),L.lip.rotation.set(vt?-.3:G*.77,vt?.02:G,.15),L.flare.material=E.trail,L.flare.scale.set(vt?1.25:1.12,1,vt?.68:1),L.flare.position.set(.08,-.09,vt?-.41:-.27),L.flare.rotation.set(vt?-.42:-G*.89,vt?.12:-G,.27),Math.floor(z*40+K.id)!==L.dustStep){L.dustStep=Math.floor(z*40+K.id);let[ft,pt]=Gi[Ct];yt(K.x+(Math.random()-.5)*et,J,K.z,-K.vx*.22,Mt?1.47:.53,-K.vz*.22,Math.random()>.6?pt:ft,.32,et*.17,Mt?-1.5:1.2)}}}for(let K=H;K<A.length;K++)A[K].rig.visible=!1}function wt(I){let H=0;for(let K of I.slice(0,22)){let L=R[H]??(R[H]=D());H++;let At=Db[K.kind],Ct=["ember","tide","gale","coral"][At]??"coral",E=nm(K.life/(K.maxLife||1)),v=K.r||1;if(L.surface.position.set(K.x,.028,K.z),L.surface.scale.set(v,1,v),L.surface.visible=!0,L.material.uniforms.phase.value=At??3,L.material.uniforms.time.value=z+K.id*.57,L.material.uniforms.fade.value=At===3?E:Math.min(1,E*4.8),L.material.uniforms.color.value.setHex(Gi[Ct][1]),(At===0||At===2)&&z>L.lastEmission+.044){L.lastEmission=z;for(let G=0;G<3;G++){let J=z*4+Math.random()*xh,et=v*(.36+Math.random()*.57),vt=At===0?.49:2.25;yt(K.x+Math.sin(J)*et,.06,K.z+Math.cos(J)*et,Math.cos(J)*vt,.92+Math.random()*2,-Math.sin(J)*vt,Gi[Ct][G],.42+Math.random()*.25,.045+Math.random()*.068,-1.7)}}}for(let K=H;K<R.length;K++)R[K].surface.visible=!1}function nt(I){for(let H=0;H<I.length;H++){let K=I[H],L=U[H]??(U[H]=tt()),At=K.guard>0&&K.hp>0;if(L.surface.visible=At,L.underlay.visible=At,At){let Ct=Math.sin(z*25)*.045,E=K.kind==="gale"?Gi.gale[1]:Gi.blue[1];L.surface.position.set(K.x,1.06,K.z),L.surface.scale.set(1.3+Ct,1.42+Ct,1.3+Ct),L.surface.rotation.y=z*2,L.material.uniforms.color.value.setHex(E),L.material.uniforms.opacity.value=.68+Ct*2,L.material.uniforms.time.value=z,L.underlay.position.set(K.x,.04,K.z),L.underlay.scale.set(1.18+Ct,1,1.18+Ct),L.underlay.material.color.setHex(E)}if(P&&K.dash>0&&K.hp>0&&z>(L.dashStep??-1)+.027){L.dashStep=z;let Ct=K.angle??0,E=Gi[K.kind]??Gi.blue;for(let v=0;v<6;v++){let G=(Math.random()-.5)*1.4;yt(K.x+Math.cos(Ct)*G,.2+Math.random()*1.4,K.z-Math.sin(Ct)*G,-Math.sin(Ct)*12,.4,-Math.cos(Ct)*12,E[v%3],.2+Math.random()*.11,.12,0)}}}for(let H=I.length;H<U.length;H++)U[H].surface.visible=!1,U[H].underlay.visible=!1}function ut(){for(let I of k){let H=nm((z-I.started)/I.duration);if(I.node.visible=H<1,!I.node.visible)continue;let K=1-(1-H)**3,L=1-H;I.sweep.scale.set(I.radius*(.59+K*.44),1,I.radius*(.43+K*.53)),I.edge.scale.set(I.radius*(.61+K*.48),.95,I.radius*(.46+K*.56)),I.sweep.material.uniforms.opacity.value=L**1.35,I.edge.material.uniforms.opacity.value=L**1.7*.92,I.sweep.material.uniforms.time.value=z,I.edge.material.uniforms.time.value=z;let At=I.radius*(.29+K*1.12);I.rim.scale.set(At,1,At),I.shimmer.scale.set(At*.81,1,At*.81),I.rim.material.opacity=L**1.9*.73,I.shimmer.material.opacity=L**1.55*.37,I.shimmer.position.y=.012,I.ray.visible=I.ray.visible&&H<.32,I.ray.scale.setScalar(I.radius*(.1+Math.sin(Math.PI*H*2.6)*.49)),I.node.rotation.y=I.angle+(I.type==="slash"?-.18+K*.38:0)}}function it(){let I=0;for(let H of q){let K=z-H.started;if(K<0||K>H.life)continue;let L=1-K/H.life,At=H.size*Math.min(1,L*2.9);V.position.set(H.x+H.vx*K,Math.max(.044,H.y+H.vy*K-.5*H.gravity*K**2),H.z+H.vz*K),xt.set(H.vx,H.vy-H.gravity*K,H.vz).normalize(),V.quaternion.setFromUnitVectors(Q,xt),V.scale.set(At*.52,At*(1.43+Math.hypot(H.vx,H.vz)*.15),At*.52),V.updateMatrix(),N.setMatrixAt(I,V.matrix),N.setColorAt(I,W.setHex(H.color).multiplyScalar(.43+L*.57)),I++}N.count=I,N.instanceMatrix.needsUpdate=!0,N.instanceColor&&(N.instanceColor.needsUpdate=!0)}function at(I,H){let K=Number.isFinite(H)?H:z;if(z===0&&K>.2){for(let L of k)L.started===0&&(L.started=K);for(let L of q)L.started===0&&(L.started=K)}z=K;for(let L of Object.values(_))L.trail.uniforms.time.value=z,L.arc.uniforms.time.value=z;St(I.shots??[]),wt(I.zones??[]),nt(I.actors??[]),ut(),it()}function gt(){t.removeFromParent(),N.dispose();for(let I of e)I.dispose();e.clear(),t.clear()}function ht(I){P=I.particles,F=I.trails,P||(q.length=0,B=0,N.count=0)}return{update:at,burst:mt,dispose:gt,setQuality:ht}}var sm=[6946806,16741974];function rm(i,t){let e=new lh({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new na,s=new Rs(-15,15,8.4375,-8.4375,.1,80);n.background=new Ut(1648169);let r=new oo(16768941,2.05);r.position.set(-10,17,6),r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:16,bottom:-16,near:1,far:46}),r.shadow.normalBias=.022,r.shadow.bias=-4e-4,r.castShadow=!0;let o=new Sa(14872831,11703442,1.85),a=new oo(16768423,1.1);a.position.set(5,5,-8),n.add(r,o,a),e.shadowMap.type=ar;let l=t.getContext("2d"),c=Bp(n),h=Pp(n),d=[],f=[],u=new O,m=new Yn(new O(0,1,0),0),x=new Ta,p=(D,tt=1)=>new Re({color:D,opacity:tt,transparent:!0,depthWrite:!1});function g(D,tt,ot,mt){let St=new fe(new Ni(D,tt,48),p(ot,mt));return St.rotation.x=-Math.PI/2,St}for(let D=0;D<2;D++){let tt=new pe,ot=new fe(new ha(.17,.34,3),p(sm[D]));ot.rotation.x=Math.PI/2,ot.position.set(0,.01,1.09);let mt=g(0,.82,789017,.46);mt.scale.y=.76,tt.add(mt,g(.82,.88,sm[D],.94),ot),f.push(tt),n.add(tt)}let y=new pe;y.add(g(.57,.63,16768627,.94));let w=new fe(new In(.44),new Jn({color:16767850,emissive:16752384,emissiveIntensity:.7,flatShading:!0}));y.add(w),n.add(y);let b,S,M,T=-1,_=[],A=0,R=0,U={tier:"high",shadows:!0,seals:!0,particles:!0,trails:!0,shake:!0};function k(){let D=i.clientWidth,tt=i.clientHeight,ot=Math.min(devicePixelRatio,{high:1.65,medium:1.25,low:1}[U.tier],{high:1830,medium:1440,low:1120}[U.tier]/Math.max(D,1));e.setSize(Math.max(1,Math.round(D*ot)),Math.max(1,Math.round(tt*ot)),!1);let mt=Math.max(16.8,29.2*tt/D),St=mt*D/tt;s.left=-St/2,s.right=St/2,s.top=mt/2,s.bottom=-mt/2,s.updateProjectionMatrix()}function q(D){U=D,D.seals||h.reset(),D.shake||(A=0),c.setQuality(D),M?.setQuality(D),S?.setQuality(D),e.shadowMap.enabled!==D.shadows&&(e.shadowMap.enabled=D.shadows,n.traverse(tt=>{tt.material&&(tt.material.needsUpdate=!0)})),k()}function P(){h.reset(),S?.dispose(),M?.dispose(),M=em(n),M.setQuality(U),S=im(n),S.setQuality(U),_=[],A=0}let F=0,z=0;function B(D){T!==D.variant&&(b?.dispose(),T=D.variant,o.intensity=T===1?1.37:1.85,r.color.set([16768941,12377343,16774632,13818879][T]),r.intensity=T===1?1.49:2.05,b=D.variant===3?Np(n,D.obstacles):Kp(n,D.obstacles,D.variant));for(let tt of d)tt.dispose();d.splice(0,2,...D.actors.map(tt=>(Se[tt.kind]?Ip:qp)(n,tt.kind,tt.seat))),F=0,z=0,s.zoom=1,s.updateProjectionMatrix(),P()}let Y=(D,tt,ot)=>(u.set(D,tt,ot).project(s),[(1+u.x)*t.width/2,(1-u.y)*t.height/2]),j=0,N=0;function V(D,tt){let ot=i.getBoundingClientRect();return x.setFromCamera({x:(D-ot.left)/ot.width*2-1,y:1-(tt-ot.top)/ot.height*2},s),x.ray.intersectPlane(m,u),{x:u.x-j,z:u.z-N}}let W={interrupt:"\u6253\u65AD",block:"\u683C\u6321",backstab:"\u80CC\u523A",pierce:"\u7A7F\u900F",slam:"\u649E\u5899",feint:"\u64A4\u62DB",vault:"\u817E\u7A7A",drop:"\u51FB\u843D",evade:"\u95EA\u907F",parry:"\u5F39\u53CD",break:"\u7834\u969C",heal:"\u56DE\u751F",steam:"\u84B8\u6C7D",ultimate:"\u5965\u4E49"};function Q(D,tt){if((D.type==="ultimate"||D.type==="loose"&&D.heavy||D.type==="swing"&&D.action==="spell")&&U.seals&&tt&&h.start(D),Se[D.kind]&&D.action&&["throw","slash","cast"].includes(D.type)||["through","reprisal","miss"].includes(D.type))return;if(D.type==="cross")U.trails&&S.burst({...D,type:"dash"}),S.burst({...D,...D.end,type:"dash"});else if(D.type==="block"||D.type==="slam")S.burst({...D,type:D.type==="block"?"parry":"hit"});else if(D.type==="loose")D.heavy&&S.burst({...D,type:"cast"});else if(D.type==="swing"){let mt=ne(D,D.action);mt.shape==="line"&&mt.shove&&S.burst({...D,type:"dash",r:1.3}),mt.shape==="arc"&&!mt.ground&&S.burst({...D,type:"slash"}),mt.shape==="line"&&!mt.shove&&M.burst({...D,type:"punch",length:mt.reach,r:mt.width}),(mt.ground||mt.shape==="circle")&&M.burst({...D,type:D.kind==="breaker"?"hammer":"lens"})}else D.type==="plume"?M.burst({...D,type:"nest"}):D.type==="vent"||D.type==="shift"?M.burst({...D,type:D.type==="vent"?"hammer":"lens"}):D.type==="slash"&&D.kind==="forge"?M.burst({...D,type:"punch",length:2.3,r:1.35}):nd.has(D.type)?M.burst(D):["throw","ward","heal","ultimate","backstab","pierce","feint"].includes(D.type)||S.burst(D);tt&&U.shake&&(A=Math.max(A,{slam:.14,block:.045,backstab:.1,parry:.095,ko:.22,blast:.15,rail:.12,hammer:.19,punch:.08,echo:.16,hit:D.amount>=15?.09:.025}[D.type]||0));let ot=D.source==="nest"?"\u62C6\u5DE2":W[D.type]||(D.amount?"\u2212"+D.amount:"");ot&&_.push({...D,label:ot,life:.66})}function xt(D,tt,ot,mt,St){l.font="900 "+mt+"px system-ui",l.textAlign="center",l.lineWidth=4,l.lineJoin="round",l.strokeStyle="#12141fb3",l.strokeText(D,tt,ot),l.fillStyle=St,l.fillText(D,tt,ot)}let yt={actors:[],shots:[],zones:[]},dt=new Set(["arrow","crane","ray","slug","feather"]);function X(D,tt,ot,mt=!1,St=null){R+=tt,A*=Math.exp(-tt*18);let wt=Math.sin(R*237)*A,nt=Math.cos(R*283)*A,[ut,it]=D.actors,at=mt?Math.min(1.54,25/(Math.abs(ut.x-it.x)+7),16/(Math.abs(ut.z-it.z)*.83+6)):1,gt=1-Math.exp(-tt*3),ht=(I,H)=>I+(H-I)*gt;F=ht(F,mt?(ut.x+it.x)/2:0),z=ht(z,mt?(ut.z+it.z)/2:0),s.zoom=ht(s.zoom,Math.max(1,at)),s.updateProjectionMatrix(),j=wt,N=nt,s.position.set(F+wt,22,14.45+z+nt),s.lookAt(F+wt,0,-.55+z+nt),s.updateMatrixWorld(),b.update(R,D.obstacles),h.update(tt),yt.shots.length=0,yt.zones.length=0,yt.actors=D.actors;for(let I of D.shots)dt.has(I.kind)||yt.shots.push(I);for(let I of D.zones)Lo.has(I.kind)||yt.zones.push(I);S.update(yt,R),M.update(D,R),c.update(D,R);for(let[I,H]of D.actors.entries())d[I].update(H,R,U.trails),f[I].visible=H.hp>0,f[I].position.set(H.x,.032,H.z),f[I].rotation.y=H.angle;y.visible=!!D.pickup,D.pickup&&(y.position.set(D.pickup.x,.05,D.pickup.z),w.position.y=.88+.17*Math.sin(R*5),w.rotation.y=R*2.8),e.render(n,s),l.clearRect(0,0,t.width,t.height),Se[ut.kind]&&bd(D,l,Y,xt,St);for(let I of D.zones){if(!["vortex","warning","hammer","lens","nest"].includes(I.kind))continue;let[H,K]=Y(I.x,.06,I.z),L=Y(I.x+I.r,.06,I.z)[0]-H,At=Y(I.x,.06,I.z+I.r)[1]-K;l.save(),l.lineWidth=I.life<.38?5:3,l.strokeStyle=I.life<.38?"#fff9d9":"#ffc76b",l.beginPath(),l.ellipse(H,K,L,At,0,-Math.PI/2,Math.PI*(2*I.life/I.maxLife-.5)),l.stroke(),l.restore()}for(let I of D.actors){if(I.hp<=0)continue;let[H,K]=Y(I.x,Se[I.kind]?3+(I.height||0):2.7,I.z);D.actors[1-I.seat].featherUntil>=D.tick&&xt("\u7FBD\u5370",H+56,K+1,17,"#93ffe5");let L=I.seat?"#ff8369":"#61fff3";if(I.guard>0&&!Se[I.kind]){let[At,Ct]=Y(I.x,1,I.z);l.save(),l.beginPath(),l.arc(At,Ct,t.width*s.zoom*.046,-Math.PI/2,Math.PI*(2*I.guard/.32-.5)),l.lineWidth=4,l.strokeStyle="#ffedaa",l.stroke(),l.restore()}if(l.fillStyle="#091419dd",l.fillRect(H-33,K-7,66,10),l.fillStyle=L,l.fillRect(H-31,K-5,62*I.hp/I.maxHp,6),I.kind==="forge"){l.fillStyle=I.heat===2?"#ffd360":"#fa834f";for(let At=0;At<(I.heat??0);At++)l.fillRect(H-30+At*32,K+5,28,5)}xt(I.comboUntil>=D.tick?"\u63A5\u62F3":I.stun?"\u786C\u76F4":I.slow?"\u7F13\u901F":I.guard?"\u53CD":"P"+(I.seat+1),H,K-13,16,L)}if(ot){let[I,H]=Y(ot.x,.05,ot.z),K=D.actors[0],[L,At]=Y(K.x,.04,K.z);l.save(),l.lineWidth=1.6,l.strokeStyle="#fff7d999",l.setLineDash([5,9]),l.beginPath(),l.moveTo(L,At),l.lineTo(I,H),l.stroke(),l.strokeStyle="#fffbe1",l.setLineDash([]),l.lineWidth=2.4,l.beginPath(),l.arc(I,H,12,0,Math.PI*2);for(let Ct=0;Ct<4;Ct++){let E=Math.cos(Ct*Math.PI/2),v=Math.sin(Ct*Math.PI/2);l.moveTo(I+E*8,H+v*8),l.lineTo(I+E*19,H+v*19)}l.stroke(),l.restore()}for(let I of D.marks){let H=D.actors[I.seat],[K,L]=Y(I.x,.28,I.z),[At,Ct]=Y(H.x,.28,H.z);if(l.save(),l.globalAlpha=Math.min(.88,I.life*2),l.strokeStyle=I.seat?"#ff957a":"#92fff8",H.kind==="prism"||H.kind==="flock")l.strokeStyle=H.kind==="prism"?"#edbcff":"#8cffe0",l.lineWidth=3,l.beginPath(),l.arc(K,L,20,-Math.PI*.5,Math.PI*(I.life*.5-.5)),l.stroke();else if(!H.cd.recall){let E=D.actors[1-I.seat],v=H.x-I.x,G=H.z-I.z,J=((E.x-I.x)*v+(E.z-I.z)*G)/(v*v+G*G),et=J>0&&J<1&&Math.hypot(E.x-I.x-J*v,E.z-I.z-J*G)<.91;et&&(l.strokeStyle="#ffe89b"),l.setLineDash(et?[10,4]:[4,10]),l.lineWidth=et?2.6:1.3,l.beginPath(),l.moveTo(K,L),l.lineTo(At,Ct),l.stroke()}l.setLineDash([]),l.translate(K,L),l.rotate(R*1.7),l.lineWidth=2.3,l.fillStyle="#15202f",l.beginPath();for(let E=0;E<8;E++){let v=E%2?5:14;l.lineTo(Math.cos(E*Math.PI/4)*v,Math.sin(E*Math.PI/4)*v)}l.closePath(),l.fill(),l.stroke(),l.restore()}if(D.pickup){let[I,H]=Y(D.pickup.x,1.75,D.pickup.z);xt("\u56DE\u751F",I,H,17,"#ffdf86")}for(let I of _){let[H,K]=Y(I.x,1.95,I.z);l.globalAlpha=Math.min(1,I.life*5),xt(I.label,H+12,K-110*(.66-I.life),I.amount?24:31,I.type==="hit"?"#fff7df":"#ffe08a"),I.life-=tt}l.globalAlpha=1,_=_.filter(I=>I.life>0)}return new ResizeObserver(k).observe(i),q(U),{setup:B,target:V,burst:Q,draw:X,setQuality:q,resize:k,resetEffects:P}}var ti=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Ln=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),zs={balanced:{name:"\u5747\u8861",tip:"\u8FDC\u8FD1\u5207\u6362\uFF0C\u6309\u5C40\u52BF\u4E89\u593A\u8865\u7ED9\u3002"},rush:{name:"\u8FFD\u5200",tip:"\u8D34\u8FD1\u62D4\u5200\uFF0C\u501F\u95EA\u6B65\u8FFD\u51FB\u3002"},kite:{name:"\u6E38\u51FB",tip:"\u6A2A\u79FB\u62C9\u5F00\u8DDD\u79BB\uFF0C\u7528\u98DE\u5203\u538B\u5236\u3002"},counter:{name:"\u53CD\u6253",tip:"\u7559\u5F39\u53CD\u63A5\u62DB\uFF0C\u4F3A\u673A\u6536\u5203\u548C\u8FD1\u8EAB\u60E9\u7F5A\u3002"}},Cf=i=>[16,8,5][i];function om(i,t,e=1,n="balanced"){let{actors:s,tick:r,shots:o,zones:a,obstacles:l,pickup:c}=i,h=s[t],d=s[1-t],f=ti(h,d);if(e===-1)return{};let u=Cf(e),m=Math.floor(r/u),x=(i.seed??0)%1009/1009*Math.PI*2,p=Math.sin(r*Ze*1.65+t*2.3+x)>0?1:-1,g=Math.sin(m*2.57+t*3.17+x)*[.34,.13,.035][e],y=Math.min(.52,n==="rush"&&f<3.2?.06:f/16)*[0,.58,.83][e],w=Ln(h,{x:d.x+d.vx*y,z:d.z+d.vz*y})+g;if(Se[h.kind])return kb(i,h,d,n,w,f,p,m,e);let b=h.kind==="forge",S=h.kind==="flock",M=h.kind==="prism",T=b?2.3:S?7.6:M?8:h.kind==="gale"?4.6:h.kind==="tide"?7:6,_=Math.cos(r*.039+t+x)>.43,A=n==="rush",R=n==="kite",U=n==="counter",k=U&&(d.stun>0||d.cd.guard>1.3&&!d.guard),q=b&&f>7?4.9:A?h.cd.slash>.25||d.guard?4.6:1.9:R?9.6:U?k?1.65:5.1:_?1.5:T,P=c&&h.hp<h.maxHp-8?c:d,F=o.find(wt=>{if(wt.seat===t)return!1;let nt=h.x-wt.x,ut=h.z-wt.z,it=Math.hypot(wt.vx,wt.vz),at=(nt*wt.vx+ut*wt.vz)/(it*it);return at>0&&at<(U?[.15,.25,.29][e]:[.08,.19,.255][e])&&Math.abs(nt*wt.vz-ut*wt.vx)/it<.75+wt.r}),z=a.some(wt=>wt.seat!==t&&wt.kind!=="nest"&&(wt.kind==="rail"?nl(wt,h):ti(wt,h)<wt.r+.38)),B=a.find(wt=>wt.kind==="nest"&&wt.seat!==t&&ti(wt,h)<2.7&&wt.life>.1),Y=-1/0,j=0,N=0;for(let wt=0;wt<16;wt++){let nt=wt*Math.PI/8,ut=Math.sin(nt),it=Math.cos(nt),at={x:h.x+ut*1.5,z:h.z+it*1.5};if(Math.min(Qe[0]-.48-Math.abs(at.x),Qe[1]-.48-Math.abs(at.z))<-.05)continue;let ht=-Math.abs(ti(at,P)-(P===d?q:0));ht+=p*Math.sin(nt-Ln(h,d))*(P===d?A?.76:R?1.3:.82:.1),ti(at,d)<1.1&&f<2.5&&(ht-=3);for(let I of l)I.hp>0&&ti(at,I)<I.r+.65&&(ht-=5);for(let I of a)I.seat===t||I.kind==="nest"||(I.kind==="rail"?nl(I,at)&&(ht-=9):ti(I,at)<I.r+.3&&(ht-=6-ti(I,at)));F&&(ht+=2*Math.abs(Math.sin(nt-Ln(h,F)))),ht>Y&&(j=ut,N=it,Y=ht)}let V=r>=[42,27,17][e],W=V&&(m+t*3)%[6,3,6][e]<(e===0?1:e===1?2:5),Q=!!((W||U&&V&&e>0)&&(F||d.attack>.16&&f<3.2)&&!h.cd.guard),xt=A||k||!R&&!U&&_,yt=!Q&&(!A||!d.guard&&h.cd.slash<.18)&&V&&xt&&f>3.9&&f<6.3&&e>0,dt=!Q&&W&&(z||!!F||R&&f<3.1),X=e>0&&i.marks.some(wt=>{if(wt.seat!==t||ti(h,wt)<f)return!1;let nt=Ln(h,d)-Ln(h,wt);return Math.cos(nt)>0&&Math.abs(Math.sin(nt))*f<.82}),D=i.marks.filter(wt=>wt.seat===t),tt=b?h.heat===2&&f<3.7&&!d.guard&&!(h.comboUntil>=r):M?D.length>0&&(z||!!F||f<3)&&ti(D[0],d)>4:S?D.length===2||D.some(wt=>wt.life<1):X;yt&&A&&!h.cd.dash&&!dt&&(j=Math.sin(w),N=Math.cos(w));let ot=!!B&&f>3&&!h.cd.slash&&!F,mt=b&&h.comboUntil>=r&&f<2.95,St=b?f<6.4&&f>2.3&&!d.guard:S?f<13:f<13&&f>(A&&h.cd.slash>0?1.4:2);return{x:j,z:N,angle:ot?Ln(h,B):w,distance:f,recall:tt,fire:V&&(!b||f<8.5)&&f>(A?h.cd.slash>.1?1.15:2.7:U?4.2:2.45)&&(!(A||U)||!d.guard)&&(e>0||m%3===0),slash:V&&(ot||mt||f<2.7&&!((U||A)&&d.guard)),guard:Q,dash:!!(dt||yt&&(A||k||W)),spell:V&&St&&!ot&&!mt&&(e>0||m%5===1),ult:V&&!mt&&!ot&&f<(b?3.8:11)&&h.energy>=100}}function kb(i,t,e,n,s,r,o,a,l){let c=t.kind==="arcanist",h=t.kind==="duelist",d=t.kind==="breaker",f=t.kind==="ranger",u=t.kind==="shade",m=t.kind==="warden",x=n==="kite"?.78:n==="rush"?.07:.31,p=r>(c?n==="rush"?4:8:h?1.95:2.7)?1:c?-.8:.1;(t.stun||t.action)&&(p*=.65);let g={x:Math.sin(s)*p+Math.cos(s)*o*x,z:Math.cos(s)*p-Math.sin(s)*o*x,angle:s,distance:r};if(f||u||m){let T=r>(f?n==="rush"?5:9.5:u?1.65:2.35)?1:f?-.8:.05,_=u&&Gn(e,Ln(e,t))?1.15:x;g.x=Math.sin(s)*T+Math.cos(s)*_*o,g.z=Math.cos(s)*T-Math.sin(s)*_*o,(u||m)&&(Math.abs(t.x)>Qe[0]-.75&&t.x*g.x>0&&(g.x=-Math.sign(t.x)*.65),Math.abs(t.z)>Qe[1]-.75&&t.z*g.z>0&&(g.z=-Math.sign(t.z)*.65)),f&&(Math.abs(t.x)>10&&t.x*g.x>0&&(g.x=-Math.sign(t.x)*.4),Math.abs(t.z)>5.45&&t.z*g.z>0&&(g.z=-Math.sign(t.z)*.4))}for(let M of i.obstacles)if(M.hp&&ti(t,M)<2.27){let T=t.x-M.x,_=t.z-M.z;if(T*g.x+_*g.z<0){let A=Math.sign(T*g.z-_*g.x)||o;g.x=-_*A+.12*T,g.z=T*A+.12*_}}let y=ne(e);if(t.action||t.dash||t.stun){let M=Hn(t);return M==="spell"&&r<5.6?{...g,spell:!0}:M==="slash"&&(r<3.7||y?.ground||e.guard)?{...g,slash:!0}:g}let w=y&&e.action.age<y.wind&&y.wind-e.action.age<=14&&ai(e,e.action,y,t,.28)&&!["bolt","guard","cross","shield"].includes(y.shape),b=i.shots.some(M=>M.seat!==t.seat&&ti(t,M)<4.3&&(t.x-M.x)*M.vx+(t.z-M.z)*M.vz>0),S=(a+Math.floor(i.seed??0)+t.seat*3)%10<[3,n==="counter"?9:n==="rush"?4:7,10][l];if(c&&e.height&&!t.cd.slash&&r<5.2&&y.wind-e.action.age>7)return{...g,slash:!0};if(u&&Ci(e,t)&&r<3&&!t.cd.spell)return{...g,angle:Ln(t,e),spell:!0};if(m&&y?.ground&&!t.cd.spell&&!e.height&&r<5.65&&y.wind-e.action.age>ne(t,"spell").wind)return{...g,spell:!0,angle:Ln(t,e)};if(S&&(w||b)){if(m&&!t.cd.slash&&(b||!y.ground&&y.shape!=="circle"))return{...g,angle:Ln(t,e),slash:!0};if(f&&!t.cd.slash&&w&&!y.air&&y.wind-e.action.age>4)return{...g,slash:!0};if(u&&!t.cd.slash&&w&&r<4.8&&y.wind-e.action.age>10&&y.shape!=="circle")return{...g,angle:Ln(t,e),slash:!0};if(h&&!t.cd.slash&&(!w||!y.ground&&y.shape!=="circle"))return{...g,slash:!0};if(d&&!t.cd.slash&&w&&!y.air&&y.wind-e.action.age>4)return{...g,slash:!0};if(!t.cd.dash)return{...g,dash:!0,x:-Math.sin(s)*.85+o*Math.cos(s),z:-Math.cos(s)*.85-o*Math.sin(s)}}if(f){if(Gn(e,Ln(e,t))&&l>0){let M=y.wind-e.action.age,T=t.cd.spell?ne(t,"fire"):ne(t,"spell");if(M>T.wind+Math.max(0,r-1)*50/T.speed-3)return g}if(!t.cd.slash&&r<4.3)return{...g,slash:!0};if(!t.cd.spell&&r<18&&(r>5||e.action)&&!e.guard)return{...g,spell:!0};if(r<17&&!e.guard)return{...g,fire:!0}}else if(u){if(!t.cd.slash&&r<5.85&&(r>3.6||e.action&&t.cd.spell<.35))return{...g,angle:Ln(t,e),slash:!0};if(!e.guard&&!Gn(e,Ln(e,t))){if(!t.cd.spell&&r<3.15&&(!e.action||t.cd.slash>.4))return{...g,spell:!0};if(r<2.55)return{...g,fire:!0}}if(!t.cd.dash&&r>6&&r<9&&n==="rush")return{...g,dash:!0}}else if(m){if(e.height)return g;if(!t.cd.spell&&r<5.9&&!e.guard&&(r>3||e.action||a%4===0))return{...g,spell:!0};if(r<3.2&&!e.guard)return{...g,fire:!0};if(!t.cd.dash&&r>6&&r<9&&n==="rush")return{...g,dash:!0}}else if(c){if(!t.cd.slash&&r<4.25&&!(e.kind==="breaker"&&!e.cd.slash&&r>2.8))return{...g,slash:!0};if(!t.cd.spell&&r<=12.5){let M=[0,.22,.38][l],T={x:e.x+M*e.vx,z:e.z+M*e.vz};return{...g,spell:!0,angle:Ln(t,T),distance:ti(t,T)}}if(r<14)return{...g,fire:!0}}else{if(!t.cd.spell&&r<(h?6.2:4.8)&&(!d||e.action||e.cd.dash>0||a%3===0))return{...g,spell:!0};if(d&&r<7.2&&!t.cd.slash&&(r>3.4||!y))return{...g,slash:!0};if(r<ne(t,"fire").reach+.1)return{...g,fire:!0};if(!t.cd.dash&&r>5.8&&r<7.6&&n==="rush")return{...g,dash:!0}}return g}var ui=[["J","K","L","Space","Q","E","F"],["F","G","H","Space","R","T","V"],["J","K","L","Enter","U","I","O"]],zb=120,am=180,yh={locked:["J","K","L","\u7A7A\u683C"],free:["\u5DE6\u952E","\u53F3\u952E","Shift","\u7A7A\u683C"]},Vb={fire:"mouse0",slash:"mouse2",guard:"ShiftLeft"},lm={throw:"fire",slash:"slash",ward:"guard",dash:"dash",cast:"spell",ultimate:"ult",recall:"recall"},_h=i=>i.length===1?"Key"+i:i,yo=i=>i==="Space"?"\u7A7A\u683C":i==="Enter"?"\u56DE\u8F66":i;function cm(i,t,e,n,s=!1,r=()=>{}){let o=s;function a(){!s||t()==="local"||t()==="watch"||(o=!o,c=null,r(),i()&&n(o?"\u81EA\u52A8\u9501\u5B9A \xB7 \u79FB\u52A8\u4E0D\u6539\u53D8\u671D\u5411":"\u81EA\u7531\u7784\u51C6 \xB7 \u79FB\u52A8\u9F20\u6807\u9009\u62E9\u843D\u70B9"))}let l=[null,null],c=null,h=null,d=0,f=0,u=new Set,m=new Map,x=[null,null],p=[new Map,new Map];function g(P){u.add(P),m.set(P,performance.now());let F=t()==="local",z=F&&P==="Enter"?1:0;if(P===_h(ui[F?z+1:0][3])){let B=R(z);x[z]=B.x||B.z?B:null}}function y(){u.clear(),l.fill(null),x.fill(null),m.clear();for(let P of p)P.clear();c=null,h=null,d=f=0,M.style.transform=""}window.addEventListener("keydown",P=>{if(!(!i()||P.target?.tagName==="SELECT"||P.metaKey||P.altKey||P.ctrlKey)){if(P.code==="KeyC"&&t()!=="local"){P.repeat||(s?a():(c=null,n("\u81EA\u52A8\u7784\u51C6")));return}P.repeat||g(P.code),(P.code==="Space"||P.key.startsWith("Arrow"))&&P.preventDefault()}}),window.addEventListener("keyup",P=>u.delete(P.code));let w=document.getElementById("world");function b(P){i()&&["solo","training","trial"].includes(t())&&!o&&P.pointerType==="mouse"&&(c={x:P.clientX,y:P.clientY})}w.onpointermove=b,w.onmousedown=P=>{!i()||!["solo","training","trial"].includes(t())||P.button>2||P.sourceCapabilities?.firesTouchEvents||(P.preventDefault(),o||(c={x:P.clientX,y:P.clientY}),g("mouse"+P.button))},w.oncontextmenu=w.onauxclick=P=>P.preventDefault(),window.addEventListener("mouseup",P=>u.delete("mouse"+P.button)),window.addEventListener("pointercancel",P=>{if(P.pointerType==="mouse")for(let F of[0,1,2])u.delete("mouse"+F)});let S=document.getElementById("stick"),M=S.querySelector("i");function T(P){if(h!==P.pointerId)return;let F=S.getBoundingClientRect(),z=F.width*.5,B=(P.clientX-F.left-z)/z,Y=(P.clientY-F.top-z)/z,j=Math.max(1,Math.hypot(B,Y));d=B/j,f=Y/j,M.style.transform="translate("+d*z*.64+"px,"+f*z*.64+"px)"}S.onpointerdown=P=>{i()&&(S.setPointerCapture(P.pointerId),h=P.pointerId,c=null,T(P))},S.onpointermove=T,S.onlostpointercapture=()=>{h=null,d=f=0,M.style.transform=""};function _(P,F){P.onpointerdown=z=>{i()&&(z.preventDefault(),P.setPointerCapture(z.pointerId),P.dataset?.skill&&(c=null),g(_h(F)))},P.onlostpointercapture=()=>u.delete(_h(F))}let A=()=>c?e.target(c.x,c.y):null;function R(P){let[F,z,B,Y]=P?["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]:["KeyW","KeyA","KeyS","KeyD"];return{x:Number(u.has(Y))-u.has(z)+(P?0:d),z:Number(u.has(B))-u.has(F)+(P?0:f)}}function U(P,F){let z=!F&&A()||P.actors[1-F],B=z.x-P.actors[F].x,Y=z.z-P.actors[F].z;return{...R(F),angle:Math.atan2(B,Y),distance:Math.hypot(B,Y)}}function k(P,F){let z=P.actors[F],B=!!Se[z.kind],Y=t()==="local",j=ui[Y?1+F:0],N=U(P,F),V=performance.now(),W=p[F],Q=z.action;return l[F]&&l[F].action!==Q&&(l[F]=null),Js.forEach(([xt],yt)=>{let dt=_h(j[yt]),X=!F&&!Y?Vb[xt]:void 0;if(B&&!Se[z.kind].skills[xt])return;let D=B&&!Y&&F===0&&xt==="spell",tt=Math.max(m.get(dt)??-1/0,m.get(X)??-1/0,D?m.get("KeyL")??-1/0:-1/0,D?m.get("ShiftLeft")??-1/0:-1/0,D?m.get("mouse1")??-1/0:-1/0);B&&Q&&tt>=V-am&&!z.stun&&!z.cd[xt]&&(ne(z).shape==="cross"&&xt==="spell"||ne(z).travel&&!ne(z).shove&&Q.age>=Q.wind-2&&xt==="slash")&&(l[F]={action:Q,id:xt});let ot=Math.max(tt+(B?am:zb),W.get(xt)??0);ot>0&&ot>=V?W.set(xt,ot):W.delete(xt),N[xt]=l[F]?.id===xt||W.has(xt)||(yt===0||yt===1&&!Se[z.kind])&&(u.has(dt)||u.has(X))}),B&&N.fire&&!W.has("fire")&&["dash","spell","slash"].some(xt=>W.has(xt)&&z.cd[xt]*1e3<=W.get(xt)-V+20)&&(N.fire=!1),B&&N.dash&&x[F]&&(N.dashAngle=Math.atan2(x[F].x,x[F].z)),N}function q(P){m.clear();for(let{type:F,seat:z}of P.events)lm[F]&&(l[z]=null),p[z]?.delete(lm[F]);if(P.result){l.fill(null);for(let F of p)F.clear()}}return{clear:y,read:k,connect:_,target:A,end:q,aim:U,toggleAim:a,labels:()=>o?yh.locked:yh.free,aimMode:()=>o?"\u81EA\u52A8\u9501\u5B9A":"\u81EA\u7531\u7784\u51C6",queued:(P,F)=>p[P].has(F)||l[P]?.id===F}}var hm={loose:[990,150,.16,.095,"triangle"],block:[740,260,.22,.15,"square"],slam:[112,29,.36,.21,"triangle"],cross:[530,1580,.16,.068,"sine"],backstab:[1600,164,.14,.12,"triangle"],pierce:[1660,390,.2,.09,"triangle"],feint:[480,230,.12,.065,"sine"],ray:[1350,360,.19,.085,"sine"],slug:[160,33,.24,.24,"triangle"],feather:[640,1420,.13,.044,"triangle"],vent:[148,24,.52,.23,"triangle"],shift:[380,1880,.28,.085,"sine"],lens:[950,160,.3,.09,"sine"],rail:[1410,54,.58,.12,"sawtooth"],punch:[185,48,.23,.21,"triangle"],hammer:[130,29,.82,.26,"triangle"],echo:[320,43,.41,.18,"sawtooth"],nest:[880,540,.2,.064,"sine"],recall:[390,1480,.21,.08,"triangle"],throw:[850,110,.095,.047,"triangle"],cast:[160,720,.23,.08,"triangle"],slash:[520,60,.19,.06,"sawtooth"],cut:[224,40,.16,.23,"triangle"],hit:[132,30,.18,.24,"triangle"],parry:[1550,1070,.48,.115,"sine"],break:[92,30,.28,.14,"square"],dash:[355,80,.145,.06,"triangle"],ward:[641,1100,.21,.05,"sine"],heal:[540,1080,.44,.075,"sine"],ko:[185,32,.8,.25,"sine"],blast:[123,29,.55,.22,"triangle"],steam:[235,860,.19,.05,"triangle"],ultimate:[240,65,.66,.15,"sawtooth"],start:[97,46,.65,.3,"sine"],tap:[780,465,.065,.055,"sine"]},Xe,Wa,Gs=!0;function Rf(i){if(Gs=i,!i||!window.AudioContext){for(let t of vo)t.gain.disconnect(),t.source.stop();vo.clear(),Xe?.suspend();return}if(Xe??=new AudioContext,Xe.resume().catch(()=>{}),!Wa){Wa=Xe.createBuffer(1,Xe.sampleRate,Xe.sampleRate);let t=Wa.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}}function xr(i){if(!Gs||!Xe||!hm[i])return;let[t,e,n,s,r]=hm[i],o=Xe.currentTime,a=Xe.createGain(),l=Xe.createOscillator();if(l.type=r,l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(e,o+n),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(s,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(a).connect(Xe.destination),l.start(),l.stop(o+n),["slash","throw","cut","hit","blast","dash","steam","break","cast"].includes(i)){let c=Xe.createBufferSource(),h=Xe.createBiquadFilter();h.type="lowpass",h.frequency.value=i==="hit"||i==="blast"?820:4200,c.buffer=Wa,c.connect(h).connect(a),c.start(),c.stop(o+n)}}var um={duelist:{fire:[["air",1820,2750,.055,.045]],slash:[["sine",620,810,.14,.043]],spell:[["air",1060,3090,.13,.11],["triangle",180,420,.13,.05]]},breaker:{fire:[["air",420,700,.15,.085]],slash:[["triangle",158,290,.18,.082],["air",390,920,.18,.085]],spell:[["triangle",190,104,.26,.1],["air",290,740,.24,.098]]},arcanist:{fire:[["sine",350,610,.12,.06]],slash:[["sine",275,555,.095,.075],["air",500,1120,.1,.07]],spell:[["sine",365,590,.27,.09],["sine",546,884,.22,.038]]},ranger:{fire:[["air",940,615,.088,.07]],slash:[["air",840,2100,.16,.12],["sine",355,170,.12,.035]],spell:[["air",720,1280,.27,.13],["triangle",132,244,.22,.055]]},shade:{fire:[["air",2190,3400,.05,.036]],slash:[["sine",265,136,.14,.068],["air",1100,470,.14,.11]],spell:[["air",2700,950,.092,.12],["sine",430,245,.08,.036]]},warden:{fire:[["air",730,510,.12,.09]],slash:[["triangle",355,128,.18,.083],["air",1370,440,.12,.14]],spell:[["triangle",107,197,.23,.082],["air",460,680,.2,.12]]}},Gb={duelist:{fire:[["air",2900,1180,.086,.15]],spell:[["air",3250,1320,.14,.19],["triangle",310,140,.11,.068]]},breaker:{fire:[["air",1380,475,.17,.16],["triangle",190,90,.13,.073]],slash:[["air",840,210,.21,.25],["triangle",135,51,.25,.18]],spell:[["air",1e3,280,.26,.25],["triangle",175,46,.3,.18]]},arcanist:{slash:[["sine",720,139,.21,.14],["air",1560,315,.19,.14]],spell:[["air",2360,360,.29,.24],["triangle",202,55,.28,.16]]},shade:{fire:[["air",3780,1900,.086,.13]],spell:[["air",3700,850,.13,.15],["sine",340,153,.095,.071]]},warden:{fire:[["air",920,460,.13,.13],["triangle",173,80,.12,.08]],spell:[["air",1490,500,.19,.2],["triangle",222,100,.16,.11]]}},Vs={arrow:[["triangle",660,290,.086,.085],["air",2900,1110,.11,.12]],chargedArrow:[["triangle",790,275,.16,.12],["air",3650,1580,.16,.18]],bolt:[["sine",820,390,.13,.09],["sine",1100,580,.1,.038]],cross:[["air",630,2420,.13,.19],["sine",240,475,.13,.075]],dash:[["air",3220,1140,.115,.17],["sine",920,270,.14,.095]],cover:[["air",1130,450,.09,.14]],break:[["air",1780,485,.2,.2],["triangle",190,83,.17,.1]],hit:[["triangle",158,64,.13,.145],["air",1150,515,.11,.15]],heavyHit:[["triangle",174,55,.2,.21],["air",1450,435,.15,.2]],block:[["triangle",470,197,.12,.12],["air",1370,465,.15,.21]],parry:[["sine",1090,1230,.19,.14],["sine",1570,1510,.15,.09]],evade:[["air",1480,2670,.085,.082]],vault:[["sine",400,620,.11,.054]],feint:[["air",1560,480,.085,.15]],pierce:[["air",940,2830,.14,.21],["triangle",520,235,.14,.092]],through:[["sine",730,280,.12,.07]],backstab:[["air",3300,560,.15,.19],["triangle",600,109,.115,.13]],reprisalWind:[["triangle",275,392,.13,.1],["air",890,1220,.11,.16]],reprisal:[["triangle",380,149,.125,.092]],drop:[["sine",540,102,.18,.115],["air",1280,440,.16,.16]],interrupt:[["triangle",405,111,.11,.1],["air",1830,402,.12,.17]],slam:[["triangle",112,49,.23,.24],["air",630,225,.19,.21]],ko:[["sine",167,42,.42,.19]]},ss,vo=new Set,fm=[-1/0,-1/0];function dm(i,t,e){if(!i)return;ss||(ss=Xe.createDynamicsCompressor(),ss.threshold.value=-12,ss.knee.value=6,ss.ratio.value=12,ss.attack.value=.003,ss.release.value=.08,ss.connect(Xe.destination));let n=Xe.currentTime,s=e?18:12;for(let[r,o,a,l,c]of i){if(vo.size>=s)break;let h=Xe.createGain(),d={gain:h,windSeat:t,end:n+l};if(r==="air"){let f=Xe.createBufferSource(),u=Xe.createBiquadFilter();u.type="bandpass",u.Q.value=.72,u.frequency.setValueAtTime(o,n),u.frequency.exponentialRampToValueAtTime(a,n+l),f.buffer=Wa,f.connect(u).connect(h),Object.assign(d,{source:f,filter:u})}else{let f=Xe.createOscillator();f.type=r,f.frequency.setValueAtTime(o,n),f.frequency.exponentialRampToValueAtTime(a,n+l),f.connect(h),d.source=f}h.connect(ss),h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(c,n+(t===void 0?.007:.023)),h.gain.exponentialRampToValueAtTime(1e-4,n+l),d.source.onended=()=>{d.source.disconnect(),d.filter?.disconnect(),h.disconnect(),vo.delete(d)},vo.add(d),d.source.start(n),d.source.stop(d.end)}}function vh(i){let t=Xe.currentTime;for(let e of vo){if(e.windSeat!==i)continue;e.windSeat=void 0;let n=Math.min(e.end,t+.012);if(n<=t)continue;let s=e.gain.gain;s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(t):s.cancelScheduledValues(t),s.linearRampToValueAtTime(0,n),e.source.stop(n)}}function pm(i){if(!Gs||Xe?.state!=="running"||!um[i.kind])return;if(i.type==="throw"||i.type==="slash"||i.type==="cast"){vh(i.seat);let e=i.reprisal?Vs.reprisalWind:um[i.kind][i.action];dm(e,i.seat,i.type!=="throw");return}(i.type==="swing"||i.type==="loose"||i.type==="cross"||i.type==="feint")&&vh(i.seat),(i.type==="drop"||i.type==="interrupt"||i.type==="parry")&&vh(1-i.seat),i.type==="parry"&&vh(i.seat);let t=Vs[i.type];if(i.type==="swing"&&(t=Gb[i.kind]?.[i.action]),i.type==="loose"&&(t=i.kind==="arcanist"?Vs.bolt:i.heavy?Vs.chargedArrow:Vs.arrow),i.type==="hit")if(i.amount===void 0){if(Xe.currentTime-fm[i.seat]<.045)return;fm[i.seat]=Xe.currentTime,t=Vs.cover}else i.amount>=18&&(t=Vs.heavyHit);dm(t,void 0,i.type!=="swing"&&t!==Vs.cover)}var lt=i=>document.getElementById(i),Ao=i=>[...document.querySelectorAll(i)],Th=new URLSearchParams(location.search),Mh=Th.get("spar"),ii=ed(Th.get("pack"),Mh),Gt=ii===Hi.guild,bh=Gt?Vn.map(i=>Js.find(([t])=>i===t)):Js,Uf=i=>bh.map(t=>i[Js.indexOf(t)]),us=ii===Hi.classic,{ids:Mr,colors:Hb,route:Ya}=ii,sn=Mr.slice(0,2);function Nf(i){let t=Mr.indexOf(i);return'--atlas:url("./'+(t<3?ii.atlas:ii.extraAtlas)+'");--pos:'+t%3*50+"%;--color:"+Hb[t]}document.body.dataset.pack=Gt?"guild":us?"classic":"echo";document.body.style.setProperty("--atlas",'url("./'+ii.atlas+'")');document.title=ii.title+" \xB7 Arena";lt("title").textContent=lt("edition").textContent=ii.title;lt("badge").textContent=ii.badge;lt("subtitle").textContent=ii.subtitle;lt("brand").textContent=Gt?"\u804C\u4E1A\u5BF9\u51B3":us?"\u5FCD\u8005\u5BF9\u51B3":"\u672F\u5F0F\u5BF9\u51B3";lt("seal").textContent=ii.title[1];lt("previous").textContent=ii===Hi.echo?"\u950B\u5883":"\u8680\u754C";lt("previous").href=ii===Hi.echo?location.pathname+"?pack=guild":location.pathname+"?pack=echo";lt("switch").href=us?location.pathname+"?pack=guild":location.pathname+"?pack=classic";lt("switch").textContent=us?"\u950B\u5883 \u2197":"\u98CE\u5207";lt("artsGuide").hidden=us||Gt;lt("guildGuide").hidden=!Gt;lt("oldGuide").hidden=Gt;lt("legacyAim").hidden=Gt;Gt&&(lt("supply").textContent="\u6062\u590D 10 \u70B9\u751F\u547D\u3002",lt("dummy").textContent="\u6728\u6869\u91CD\u62DB");lt("classicGuide").hidden=!us;us?lt("map").options[3].remove():lt("map").selectedIndex=3;var Eo={jump:["breaker","arcanist","\u8DF3\u5288\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F\uFF0C\u91D1\u5708\u6DA8\u5230\u4E00\u534A\u6309 K"],flash:["duelist","arcanist","\u95EA\u73B0\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F\uFF0C\u91D1\u5708\u5408\u62E2\u524D\u6309\u7A7A\u683C"],parry:["duelist","duelist","\u67B6\u53CD\u63A5\u7A81\u523A","T \u5F00\u542F\u7A81\u523A\uFF0C\u770B\u89C1\u76F4\u7EBF\u6309 K"],pierce:["ranger","duelist","\u7A7F\u6797\u7BAD\u7834\u63A9\u4F53","\u6309 Q \u7A7F\u8FC7\u4E2D\u95F4\u7684\u63A9\u4F53\u3002\u518D\u8BD5 J \u5BF9\u6BD4"],flank:["shade","warden","\u7A7F\u5F71\u7834\u76FE","\u6309 T \u4E3E\u76FE\uFF0C\u6309 K \u7ED5\u80CC\uFF0C\u843D\u5730\u63A5 Q"],block:["warden","ranger","\u683C\u6321\u53CD\u51B2","\u6309 T\uFF0C\u7BAD\u79BB\u5F26\u524D\u6309 K\uFF0C\u6321\u4F4F\u540E\u7ACB\u523B\u6309 Q"],wall:["warden","shade","\u649E\u5899\u8FFD\u51FB","\u6309 Q \u628A\u5BF9\u624B\u63A8\u5411\u573A\u8FB9\uFF0C\u89C2\u5BDF\u8FFD\u52A0\u4F24\u5BB3"]},Wb={jump:"vault",flash:"evade",parry:"parry",pierce:"through",flank:"backstab",block:"reprisal",wall:"slam"},Ff=0,Xb={duelist:"\u5148\u9A97\u51FA\u67B6\u53CD\uFF0C\u518D\u8FDB\u653B\u3002\u5730\u9762\u6280\u548C\u65A5\u73AF\u53EF\u4EE5\u76F4\u63A5\u7834\u62DB\u3002",breaker:"\u88C2\u5730\u9501\u4F4F\u671D\u5411\u3002\u7ED5\u5230\u8EAB\u540E\uFF0C\u7559\u610F\u8DF3\u5288\u843D\u70B9\u3002",arcanist:"\u8D70\u51FA\u843D\u661F\u5708\uFF0C\u7B49\u65A5\u73AF\u4EA4\u6389\u518D\u8FD1\u8EAB\u3002",ranger:"\u7EFF\u7EBF\u4EAE\u8D77\u5C31\u6A2A\u79FB\u3002\u4E00\u5C42\u63A9\u4F53\u6321\u4E0D\u4F4F\u7A7F\u6797\u7BAD\u3002",shade:"\u7EA2\u5708\u662F\u7A7F\u5F71\u843D\u70B9\u3002\u8F6C\u8EAB\u76EF\u4F4F\u523A\u5BA2\uFF0C\u522B\u5BF9\u7740\u539F\u5730\u6325\u7A7A\u3002",warden:"\u84DD\u6247\u9762\u53EA\u80FD\u62A4\u6B63\u9762\u3002\u7ED5\u5230\u76FE\u540E\u6216\u7528\u5730\u9762\u6280\u3002"},qe=lt("lesson");if(Gt)for(let[i,t]of Object.entries(Eo))qe.add(new Option(t[2],i));var Pf=Th.get("drill"),xm=Gt&&!Mh&&Object.hasOwn(Eo,Pf);xm&&(qe.value=Pf,sn.splice(0,2,...Eo[Pf].slice(0,2)));qe.onchange=()=>{qe.value&&(sn.splice(0,2,...Eo[qe.value].slice(0,2)),lt("map").selectedIndex=3,Dn=0),fs()};var Sh=()=>qe.value==="flank"?"slash":"spell",Dt=xm?"training":"solo",Dn=0,kt,Te="home",ei,gn,_m=Ao("[data-mode]"),zn=1,Ah=[0,0],ym=2,hs=[],Of,Lf=0,bo=0,os=0,_r=0,Za=0,vm,yr=1,as=!1,ls=1,wn=!1,ni=!1,Mo=!1,cs=matchMedia("(pointer:coarse)").matches,$a=matchMedia("(prefers-reduced-motion: reduce)").matches,mn=i=>{lt("callout").textContent=i,Za=1.3},Tn=cm(()=>Te==="fight"||Te==="ready",()=>Dt,{target:(...i)=>ei.target(...i)},mn,Gt,()=>{Te==="home"?fs():(Te==="fight"||Te==="ready")&&[...zf[0].children].forEach((i,t)=>{i.dataset.label=Tn.labels()[t]})});lt("inputMode").onclick=()=>Tn.toggleAim();function Bf(i){return Dt==="local"?Uf(ui[1+i]).map(yo):Tn.labels()}function Mm(i){if(cs)return i.replace(/按 T|T 开启|T 键切换|T 让/g,"\u70B9\u6728\u6869").replaceAll(" K"," \u804C\u4E1A\u6280").replaceAll(" Q"," \u91CD\u62DB").replaceAll(" J"," \u666E\u653B").replaceAll("\u7A7A\u683C","\u95EA\u73B0");let[t,e,n]=Tn.labels();return i.replaceAll(" K"," "+e).replaceAll(" Q"," "+n).replaceAll(" J"," "+t)}function bm(){let[i,t,e]=Tn.labels();return"WASD \u79FB\u52A8 \xB7 "+i+" \u666E\u653B \xB7 "+t+" \u804C\u4E1A\u6280 \xB7 "+e+" \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0"}var Sm=Ao(".cutin");function qb(i){let t=Sm[i.seat];t.style=Nf(i.kind),t.querySelector("b").textContent=en[i.kind].ult,t.getAnimations().forEach(e=>e.cancel()),t.animate([{opacity:0,transform:$a?"none":"translateY(-25%)"},{opacity:1,transform:"none",offset:.13},{opacity:1,offset:.68},{opacity:0,transform:$a?"none":"translateY(-10%)"}],{duration:840,easing:"ease-out"})}var Un=()=>sn.map(i=>en[i].name),Yb=Gt?yd():null,Ti=lt("preview"),qa=null,wo=0;lt("skillBook").hidden=!Gt;function kf(i="spell"){let t=Te==="home"?Dn:0;Yb.open(sn[t],i,Bf(t))}lt("skillBook").onclick=()=>kf();lt("description").onclick=i=>{let t=i.target.closest("[data-skill]");t&&kf(t.dataset.skill)};var wm=["rush","kite","counter","kite","balanced","counter"],mm=()=>[0,1,2,3,1,3][zn-1],Hs=[lt("blueBot"),lt("redBot")];for(let[i,t]of Hs.entries()){for(let[e,n]of Object.entries(zs))t.add(new Option((i?"\u8D64 \xB7 ":"\u9752 \xB7 ")+n.name,e));t.onchange=fs}Hs[0].value="rush";var vr,Co=lt("blueLevel"),Eh=lt("level");for(let i of Wi)Co.add(new Option("\u9752 \xB7 "+i.name));Co.selectedIndex=1;var Tm=()=>[Co.selectedIndex,Eh.selectedIndex],To=!1;for(let i of[Co,Eh])i.onchange=()=>{To=!1,fs()};if(Mh){let[i,t,e,n,s,r]=Mh.split(",");if(Object.hasOwn(zs,i)&&Object.hasOwn(zs,t)&&Mr.includes(e)&&Mr.includes(n)&&/^[0-3]$/.test(s)&&Number(s)<lt("map").options.length&&/^\d{1,10}$/.test(r)&&Number(r)<=4294967295){Dt="watch",sn[0]=e,sn[1]=n,Hs[0].value=i,Hs[1].value=t,lt("map").selectedIndex=Number(s),lt("format").selectedIndex=0,vr=Number(r);let o=Th.get("tiers");Gt&&/^[012],[012]$/.test(o)?[Co.selectedIndex,Eh.selectedIndex]=o.split(",").map(Number):Gt&&(To=!0)}}var So=i=>Dt==="watch"?zs[Hs[i].value].name:i?Dt==="training"?"\u6728\u6869":Dt==="solo"?zs[Hs[1].value].name:Dt==="trial"?zs[wm[zn-1]].name:"P2":"P1",Am=()=>Ah.join(" \u2236 "),zf=Ao(".keys"),Df=Ao(".fighter"),br=lt("panel"),Em=[["\u5355\u4EBA","WASD"],["\u53CC\u4EBA \xB7 \u9752","WASD"],["\u53CC\u4EBA \xB7 \u8D64","\u65B9\u5411\u952E"]];lt("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u8FDC / \u8FD1 / \u53CD</b><b>\u95EA\u6B65</b><b>\u672F / \u5965\u4E49 / \u7279\u6280</b></div>'+Em.map(([i,t],e)=>'<div class="line"><small>'+i+" "+t+"</small><b>"+ui[e].slice(0,3).join(" ")+"</b><b>"+yo(ui[e][3])+"</b><b>"+ui[e].slice(4).join(" ")+"</b></div>").join("")+"<p>\u5355\u4EBA\u8FD8\u53EF\u7528\u5DE6\u952E\u8FDC\u653B\u3001\u53F3\u952E\u8FD1\u6218\u3001\u5DE6 Shift \u5F39\u53CD\u3002</p>";Gt&&(lt("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u666E\u653B / \u804C\u4E1A\u6280</b><b>\u91CD\u62DB</b><b>\u95EA\u73B0</b></div>'+Em.map(([i,t],e)=>{let[n,s,r,o]=e===0?yh.locked:Uf(ui[e]).map(yo);return'<div class="line"><small>'+i+" "+t+"</small><b>"+n+" / "+s+"</b><b>"+r+"</b><b>"+o+"</b></div>"}).join("")+"<p>\u5355\u4EBA\u9ED8\u8BA4\u81EA\u52A8\u9501\u5B9A\u3002\u5DE6\u624B WASD \u8D70\u4F4D\u3001\u62C7\u6307\u6309\u7A7A\u683C\uFF0C\u53F3\u624B J / K / L \u51FA\u62DB\u3002\u6309 C \u5207\u6362\u81EA\u7531\u7784\u51C6\uFF0C\u6539\u7528\u9F20\u6807\u5DE6\u952E\u666E\u653B\u3001\u53F3\u952E\u804C\u4E1A\u6280\u3001\u5DE6 Shift \u91CD\u62DB\u3002\u6309\u4F4F\u666E\u653B\u53EF\u8FDE\u53D1\uFF0CQ \u6216\u9F20\u6807\u4E2D\u952E\u4E5F\u80FD\u653E\u91CD\u62DB\u3002</p>");for(let i of Mr){let t=document.createElement("button");t.className="card",t.style=Nf(i),t.innerHTML="<em></em><strong>"+en[i].name+"</strong><small>"+en[i].title+"</small>",t.onclick=()=>{qe.value="",sn[Dn]=i,fs(),xr("tap")},lt("cards").append(t)}function fs(){_m.forEach(n=>n.ariaPressed=String(n.dataset.mode===Dt)),lt("difficulty").hidden=!["solo","watch"].includes(Dt);let i=Gt&&Dt==="watch";Co.hidden=!i,lt("difficulty").querySelector("label").textContent=i?"\u6863\u4F4D":"\u5BF9\u624B";for(let[n,s]of[...Eh.options].entries())s.textContent=(i?"\u8D64 \xB7 ":"")+Wi[n].name;i||(To=!1),lt("profiles").hidden=lt("difficulty").hidden,lt("blueBot").hidden=Dt!=="watch",lt("inputMode").hidden=!Gt||cs||Dt==="watch"||Dt==="local",lt("inputMode").textContent=Tn.aimMode()+" \u21C4";let t=Dt==="trial";lt("format").parentElement.hidden=t||Dt==="training",qe.parentElement.hidden=!Gt||Dt!=="training",lt("map").parentElement.hidden=t||Dt==="training"&&!!qe.value,Gt&&(lt("dummy").textContent=Sh()==="slash"?"\u6728\u6869\u4E3E\u76FE":"\u6728\u6869\u91CD\u62DB"),lt("p2").disabled=t,t&&(Dn=0,sn[1]=Ya[0],qe.value="");for(let n=0;n<2;n++){let s=lt("p"+(n+1));s.ariaPressed=String(Dn===n),s.textContent=(Dn===n?"\u25C6  ":"")+So(n)+"  /  "+Un()[n],s.onclick=()=>{Dn=n,fs()}}Ao(".card").forEach((n,s)=>{n.ariaPressed=String(Mr[s]===sn[Dn]),n.querySelector("em").textContent=[0,1].filter(r=>sn[r]===Mr[s]).map(So).join(" \xB7 ")});let e=en[sn[Dn]];if(Gt){let n=Bf(Dn);lt("description").innerHTML="<b>"+Vn.map((s,r)=>'<button data-skill="'+s+'"><kbd>'+yo(n[r])+"</kbd> "+e.skills[s].name+"</button>").join("")+'<button data-skill="spell" class="open-moves">\u770B\u8303\u56F4\u4E0E\u65F6\u673A \u2197</button></b><p>'+e.hint+'</p><span id="matchtip">\u5BF9\u9635 '+en[sn[1-Dn]].name+"\u3000"+Xb[sn[1-Dn]]+"</span>"}else lt("description").innerHTML="<b>"+(Dt==="local"?ui[1+Dn][4]:"Q")+"\u3000"+e.spell+"\u3000\u3000 "+(Dt==="local"?ui[1+Dn][5]:"E")+"\u3000"+e.ult+(e.weapon?"\u3000\u3000 "+(Dt==="local"?ui[1+Dn][6]:"F")+"\u3000"+e.weapon.recall:"")+"</b><p>"+(e.weapon?"<span>"+e.weapon.fire+" \xB7 "+e.melee+"\u3000"+e.tactic+"</span>":"")+e.hint+" "+e.finish+"</p>";if(lt("home").inert=!1,lt("start").disabled=!1,lt("start").textContent={trial:Gt?"\u6311\u6218\u516D\u804C\u4E1A":"\u6311\u6218\u4E09\u5EA7\u5EAD\u9662",training:"\u8FDB\u5165\u7EC3\u4E60",solo:"\u5F00\u59CB\u5BF9\u51B3",local:"\u53CC\u4EBA\u5F00\u6218",watch:"\u5F00\u59CB\u89C2\u6218"}[Dt]+"\u3000 \u2192",lt("hint").textContent=t?Gt?"\u516D\u573A\u63A5\u529B\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":Ya.map(n=>en[n].name).join(" \u2192 ")+"\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":Dt==="training"?"\u968F\u65F6\u6309 T \u5207\u6362\u6728\u6869\u6295\u63B7\u6A21\u5F0F":"\u70B9\u51FB\u5E2D\u4F4D\uFF0C\u518D\u9009\u4E0B\u65B9\u89D2\u8272\u3000\xB7\u3000\u6BCF\u5C40 60 \u79D2",Dt==="solo"&&(lt("hint").textContent=zs[Hs[1].value].tip),Dt==="watch"&&(lt("hint").textContent=vr==null?"\u9009\u62E9\u4E24\u5E2D\u6253\u6CD5\uFF0C\u53EF\u81EA\u7531\u642D\u914D\u89D2\u8272\u3002":"\u590D\u73B0\u573A\u6B21 \xB7 \u79CD\u5B50 "+vr+" \xB7 \u9996\u5C40\u751F\u6548"),Gt&&Dt==="solo"&&(lt("hint").textContent="\u666E\u653B\u53EF\u957F\u6309\u3000\xB7\u3000\u95EA\u73B0\u51B7\u5374 4.6 \u79D2"),Gt&&Dt==="training"&&(lt("hint").textContent=sn[1]==="arcanist"?sn[0]==="breaker"?"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u6DA8\u5230\u4E00\u534A\u6309 K \u8DF3\u5288":"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u95ED\u5408\u524D\u6309\u7A7A\u683C\u95EA\u73B0":sn[1]==="duelist"&&sn[0]==="duelist"?"T \u5F00\u542F\u7A81\u523A\u3000\xB7\u3000\u770B\u89C1\u76F4\u7EBF\u6309 K \u67B6\u53CD":"T \u8BA9\u5BF9\u624B\u5FAA\u73AF\u91CD\u62DB\u3000\xB7\u3000R \u91CD\u7F6E"),Gt&&Dt==="training"&&qe.value&&(lt("hint").textContent=Eo[qe.value][3]),i){let n=Tm().map(s=>Wi[s].name);lt("hint").textContent=To?"\u65E7\u89C2\u6218\u94FE\u63A5 \xB7 \u6539\u52A8\u6863\u4F4D\u53EF\u5207\u6362\u65B0 Bot":n.join(" \u5BF9 ")+(vr==null?"\u3000\xB7\u3000\u540C\u6863\u5171\u7528\u51B3\u7B56\u9884\u7B97":"\u3000\xB7\u3000\u79CD\u5B50 "+vr)}Gt&&Dt==="training"&&(lt("hint").textContent=Mm(lt("hint").textContent)),lt("helpText").textContent=Dt==="local"?"\u9752\u5E2D WASD\u3000/\u3000\u8D64\u5E2D \u65B9\u5411\u952E\u3000\xB7\u3000\u5747\u81EA\u52A8\u7784\u51C6":cs?"\u6A2A\u5C4F\u6E38\u73A9\u3000\xB7\u3000\u5DE6\u4FA7\u79FB\u52A8\uFF0C\u53F3\u4FA7\u51FA\u62DB":Gt?bm():"WASD \u79FB\u52A8\u3000 \xB7\u3000 \u5DE6\u952E\u8FDC\u653B\u3000 \xB7\u3000 \u53F3\u952E\u8FD1\u6218\u3000 \xB7\u3000 \u7A7A\u683C\u95EA\u6B65"}_m.forEach(i=>i.onclick=()=>{Dt=i.dataset.mode,zn=1,fs(),xr("tap")});function Zb(){let i=Dt==="local";if(lt("drill").hidden=Dt!=="training",lt("aimMode").hidden=!Gt||Dt==="local"||Dt==="watch"||cs,qa=null,wo=0,Ti.hidden=!Gt||Dt!=="training",!Ti.hidden){let t={jump:"slash",flash:"dash",parry:"slash",wall:"spell",pierce:"spell",flank:"slash",block:"slash"};Ti.replaceChildren(new Option("\u4E0D\u9884\u89C8",""),...Vn.map(e=>new Option("\u9884\u89C8 \xB7 "+ne(kt.actors[0],e).name,e))),Ti.value=t[qe.value]??"spell"}lt("pace").textContent=yr+"\xD7",lt("dummy").ariaPressed=String(as),lt("stick").hidden=!cs||i||Dt==="watch";for(let t=0;t<2;t++){let e=kt.actors[t],n=en[e.kind];if(Df[t].innerHTML='<i class="portrait" style="'+Nf(e.kind)+'"></i><div><b>'+So(t)+(gn.levels&&Dt==="watch"?" \xB7 "+Wi[gn.levels[t]].name:"")+"\u3000"+n.name+'</b><output></output><div class="hp"><div class="fill"></div></div><div class="power"><div class="fill"></div></div></div>',Gt){let o=document.createElement("div");o.className="phase-meter",o.innerHTML="<i></i><strong></strong><span></span>",Df[t].lastElementChild.append(o)}let s=zf[t];s.hidden=cs&&t===1&&!i&&Dt!=="watch",s.replaceChildren();let r=Uf(ui[i?t+1:0]);for(let[o,[a,l]]of bh.entries()){let c=document.createElement("button");c.className="key";let h={spell:n.spell,ult:n.ult,slash:n.melee,fire:n.weapon?.fire,recall:n.weapon?.recall};c.innerHTML="<b></b>"+(n.skills?.[a].name??h[a]??l),c.cap=n.skills?.[a]?.cooldown/50||({fire:n.weapon?.period,slash:n.weapon?.cycle,recall:n.weapon?.reload}[a]??(bh[o][2]||n.cd)),c.dataset.label=Dt==="watch"||t&&!i?"\xB7":cs&&!i?"\u25C6":Gt?Bf(t)[o]:yo(r[o]),Gt&&(c.dataset.skill=a),Gt&&!t&&!i&&Dt!=="watch"&&(c.onpointerenter=d=>{d.pointerType==="mouse"&&(qa=a)},c.onpointerleave=()=>{qa=null}),Dt!=="watch"&&(!t||i)?Tn.connect(c,r[o]):c.style.pointerEvents="none",s.append(c)}}lt("round").textContent=Dt==="training"?"\u7EC3\u4E60":Dt==="trial"?"\u7B2C "+zn+" / "+Ya.length+" \u5173":Oo[kt.variant]+"\u3000"+Am()}function rs(i,t){i.textContent!==String(t)&&(i.textContent=t)}function $b(i,t){let e=i.querySelector(".phase-meter"),n=Md(t);e.hidden=!n,n&&(e.dataset.phase=n.state,e.firstChild.style.transform="scaleX("+n.fraction+")",rs(e.children[1],n.label),rs(e.lastChild,n.time))}function Jb(){let i=lt("readout");if(!Gt||wn||Te!=="fight"||Dt==="local"||Dt==="watch"){i.hidden=!0;return}if(Dt==="training"){let o=as&&!wo?pd(kt,qe.value,cs,Tn.labels()):"";lt("coach").hidden=!o,o&&rs(lt("coach"),o)}else lt("coach").hidden=!0;let t=qa||Dt==="training"&&Ti.value,e=kt.actors[0];if(!t||e.action||e.dash||e.stun){i.hidden=!0;return}let n=ll(kt,e,t,qa?null:Tn.aim(kt,0)),s=n.m,r=["guard","shield","flash"].includes(s.shape)?"\u5373\u65F6":(s.wind*Ze).toFixed(2)+"s "+(s.shape==="bolt"?"\u51FA\u624B":"\u751F\u6548");return i.hidden=!1,rs(i,s.name+"\u3000"+r+"\u3000\xB7\u3000"+n.note),n}function wh(){lt("aimMode").hidden||rs(lt("aimMode"),Tn.aimMode()+" \xB7 C"),wn&&(rs(lt("frameTime"),(kt.tick*Ze).toFixed(2)+"s"),lt("frameBack").disabled=kt.tick===0,lt("frameNext").disabled=kt.tick===hs.length),Dt==="training"&&rs(lt("record"),Gt?qe.value?"\u62C6\u62DB\u6210\u529F "+Ff+" \u6B21":"\u6210\u529F\u53CD\u5236 "+(kt.actors[0].stats.counters??0)+" \u6B21":"\u6210\u529F\u5F39\u53CD "+kt.actors[0].stats.parry+" \u6B21"),rs(lt("timer").querySelector("strong"),Dt==="training"?"\u221E":Math.max(0,Math.ceil(Nh-kt.tick*Ze)));for(let i=0;i<2;i++){let t=kt.actors[i],e=Df[i];Gt&&$b(e,t),rs(e.querySelector("output"),t.hp+" / "+t.maxHp);let n=t.hp*100/t.maxHp+"%";e.querySelector(".hp .fill").style.width=n,e.querySelector(".hp").style.setProperty("--hp",n),e.querySelector(".power .fill").style.width=(Gt?100*(1-t.cd.dash*50/ne(t,"dash").cooldown):t.energy)+"%",bh.forEach(([s],r)=>{let o=zf[i].children[r],a=s==="ult",l=s==="recall"&&Fh(kt,t);if(Gt){let f=!wn&&Tn.queued(i,s);o.classList.toggle("buffered",f),f?o.dataset.feedback=t.cd[s]>.18?"\u51B7\u5374\u4E2D":"\u5F85\u63A5":delete o.dataset.feedback,o.classList.toggle("casting",s===t.action?.key&&t.action.age<t.action.wind||s==="dash"&&t.dash>0),o.classList.toggle("previewing",!i&&Dt==="training"&&Ti.value===s)}let c=o.cap,h=t.cd[s],d=a&&t.energy<100?Math.floor(t.energy)+"%":h>0?(Math.ceil(h*10)/10).toFixed(1):s==="recall"&&t.kind==="forge"&&!l?(t.heat??0)+"/2":o.dataset.label;o.firstChild.textContent!==d&&(o.firstChild.textContent=d),o.style.setProperty("--wait",(a?100-t.energy:h/c*100)+"%"),o.classList.toggle("dim",h>0||s==="recall"&&!l),o.classList.toggle("lit",Gt&&Hn(t)===s||a&&t.energy>=100||s==="recall"&&l>0&&!h)})}}function Ja(i){lt("announce").hidden=!i,lt("announce").textContent=i}function Ws(i){Tn.clear();for(let t of Sm)t.getAnimations().forEach(e=>e.cancel());Te=i,bo=0,os=0,Ja(""),lt("callout").textContent="",lt("coach").hidden=lt("readout").hidden=!0,Za=0,wo=0}function Vf(){br.close(),Ws("home"),lt("hud").hidden=!0,lt("home").hidden=!1,lt("error").hidden=!0,wn=!1,fs()}function Kb(i){console.error(i),Vf(),lt("error").hidden=!1,lt("error").textContent="\u65E0\u6CD5\u8F7D\u5165\u6218\u573A\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL 2 \u652F\u6301\uFF0C\u5237\u65B0\u540E\u91CD\u8BD5\u3002"}async function Ka(i=!0){if(Te!=="opening"){lt("home").inert=!0,br.close(),Ws("opening"),lt("start").disabled=!0,lt("start").textContent="\u51C6\u5907\u6218\u573A\u2026",i&&(zn=1,Ah=[0,0],ym=lt("format").selectedIndex+1,as=!1,Ff=0);try{let t=Dt==="trial";if(t&&(sn[1]=Ya[zn-1]),gn=await fd({mode:Dt,seed:Dt==="watch"?vr:void 0,levels:Gt&&Dt==="watch"&&!To?Tm():void 0,kinds:sn,variant:t?mm():Dt==="training"&&qe.value?3:lt("map").selectedIndex,level:t?Math.min(2,zn-1):lt("level").selectedIndex}),Gt&&Dt!=="watch"&&(gn.levels=[gn.level,gn.level]),Xa.fill(null),Dt==="watch"&&(vr=void 0,To=!1),gn.styles=t?["balanced",wm[zn-1]]:Hs.map(e=>e.value),kt=gn.state,!us&&Dt==="training"){let e=Gt?1.25:sn[0]==="forge"?2.15:4.4;kt.actors.forEach((n,s)=>{n.x=s?e:-e,n.z=kt.variant===1||kt.variant===3?2:0}),(qe.value==="pierce"||qe.value==="block")&&kt.actors.forEach((n,s)=>{n.x=(s?1:-1)*(qe.value==="pierce"?3.6:2.55),n.z=qe.value==="pierce"?0:2}),qe.value==="wall"&&kt.actors.forEach((n,s)=>{n.x=s?11.3:7.6,n.z=0}),kt.actors[0].energy=100}ei||(ei=rm(lt("world"),lt("overlay"))),lt("home").hidden=!0,lt("hud").hidden=!1,lt("commands").hidden=!1,lt("replayBar").hidden=!0,ei.setQuality(vm),ei.resize(),ei.setup(kt),Zb(),wh(),ei.draw(kt,0,null),Of=structuredClone(kt),hs=[],Lf=performance.now(),wn=!1,Ws("ready"),_r=1.45,Ja(Dt==="training"?"\u8BD5\u3000\u62DB":t?"\u7B2C "+zn+" \u5173 \xB7 "+Oo[mm()]:"\u7B2C "+zn+" \u5C40"),xr("start")}catch(t){Kb(t)}}}lt("start").onclick=()=>{Rf(Gs),Ka()};lt("guide").onclick=()=>lt("book").showModal();Ao(".close,.closeBook").forEach(i=>i.onclick=()=>lt("book").close());var Cm=wd(i=>{vm=i,ei?.setQuality(i),lt("quality").textContent="\u753B\u8D28 \xB7 "+{high:"\u9AD8",medium:"\u5747\u8861",low:"\u8F7B\u91CF"}[i.tier]});lt("quality").onclick=()=>Cm.open();lt("sound").onclick=()=>{Rf(!Gs),lt("sound").textContent=Gs?"\u97F3\u6548 \u5F00":"\u97F3\u6548 \u5173",xr("tap")};lt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{lt("hint").textContent="\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"}};function Rm(i,t,e,n){lt("tag").textContent=i,lt("heading").textContent=t,lt("summary").innerHTML=e,lt("actions").replaceChildren(...n.map(([s,r],o)=>{let a=document.createElement("button");return a.textContent=s,o||(a.className="primary"),a.onclick=r,a})),br.showModal()}var If;function Sr(){if(Te==="pause"){br.close(),Ws(If);return}["ready","fight"].includes(Te)&&(If=Te,Ws("pause"),Rm(Oo[kt.variant]+"\u3000/\u3000\u7B2C "+zn+" \u5C40","\u6682\u65F6\u505C\u624B","<p>\u6062\u590D\u540E\u4ECE\u5F53\u524D\u5E27\u7EE7\u7EED\u3002\u66F4\u6362\u89D2\u8272\u4F1A\u91CD\u7F6E\u672C\u573A\u6BD4\u5206\u3002</p>",[["\u7EE7\u7EED\u5BF9\u51B3",Sr],["\u753B\u8D28\u8BBE\u7F6E",()=>Cm.open()],...Gt?[["\u62DB\u5F0F\u56FE\u9274",()=>kf(Ti.hidden?"spell":Ti.value||"spell")]]:[],["\u64CD\u4F5C\u6307\u5357",()=>lt("book").showModal()],[Gs?"\u5173\u95ED\u97F3\u6548":"\u6253\u5F00\u97F3\u6548",()=>{lt("sound").click(),br.close(),Te=If,Sr()}],["\u91CD\u65B0\u5F00\u59CB",()=>Ka()],["\u8FD4\u56DE\u9009\u89D2",Vf]]))}lt("pause").onclick=Sr;br.oncancel=i=>{i.preventDefault(),Te==="pause"&&Sr()};function Im(){Ws("score");let i=kt.result.winner,t=Dt==="trial";Mo=t?i===1||i===0&&zn===Ya.length:i!==null&&Ah[i]>=ym;let e=i===null?"\u5E73\u5C40":t?i===1?"\u95EF\u5173\u5931\u8D25":Mo?Gt?"\u516D\u5173\u5236\u9738":"\u4E09\u5173\u5236\u9738":"\u901A\u8FC7\u7B2C "+zn+" \u5173":So(i)+" "+Un()[i]+(Mo?" \xB7 \u80DC\u51FA":" \xB7 \u62FF\u4E0B\u4E00\u5C40"),n=(s,r)=>'<div class="line"><span>'+r(kt.actors[0])+"</span><b>"+s+"</b><span>"+r(kt.actors[1])+"</span></div>";Rm(Un()[0]+"\u3000"+Am()+"\u3000"+Un()[1]+"\u3000 /\u3000"+(kt.result.reason==="ko"?"\u51FB\u5012":"\u65F6\u95F4\u5230"),e,n("\u5269\u4F59\u751F\u547D",s=>s.hp)+n("\u4F24\u5BB3",s=>s.stats.damage)+n(Gt?"\u53CD\u5236":"\u5F39\u53CD",s=>Gt?s.stats.counters??0:s.stats.parry)+n(Gt?"\u91CD\u62DB":"\u5FCD\u672F",s=>s.stats.cast)+(Dt==="watch"?'<p class="seed">\u79CD\u5B50 '+kt.seed+"\u3000\xB7\u3000"+So(0)+" \u5BF9 "+So(1)+(gn.levels?"\u3000"+gn.levels.map(s=>Wi[s].name).join(" / "):"")+"</p>":""),[[Mo?"\u518D\u6765\u4E00\u573A":t?i===null?"\u91CD\u8BD5\u672C\u5173":"\u8FDB\u5165\u4E0B\u4E00\u5173":"\u4E0B\u4E00\u5C40",()=>{!Mo&&(!t||i!==null)&&zn++,Ka(Mo)}],["\u51B3\u80DC\u6162\u653E",()=>gm(!0)],["\u56DE\u770B\u672C\u5C40",()=>gm(!1)],["\u8FD4\u56DE\u9009\u89D2",Vf]])}function gm(i){br.close(),Ws("replay"),wn=!0,lt("aimMode").hidden=!0,ni=!1,ls=1,lt("commands").hidden=!0,lt("stick").hidden=!0,lt("replayBar").hidden=!1;for(let t of["frameBack","frameNext","frameTime"])lt(t).hidden=!Gt;lt("seek").max=hs.length,i&&(ls=.5),lt("rate").textContent=ls+"\xD7",lt("play").textContent="\u6682\u505C",ja(i?Math.max(0,hs.length-180):0)}function ja(i){kt=structuredClone(Of);for(let t=0;t<i;t++)Oh(kt,hs[t]);lt("callout").textContent="",Za=0,Gt&&Lm(kt.events),ei.resetEffects(),ei.draw(kt,0,null),wh(),bo=0,lt("seek").value=i}function Gf(i){ni=!0,lt("play").textContent="\u7EE7\u7EED",ja(Math.max(0,Math.min(kt.tick+i,hs.length)))}lt("frameBack").onclick=()=>Gf(-1);lt("frameNext").onclick=()=>Gf(1);lt("seek").oninput=i=>{ni=!0,lt("play").textContent="\u7EE7\u7EED",ja(+i.target.value)};lt("leave").onclick=()=>{wn=!1,ja(hs.length),Im()};lt("play").onclick=()=>{kt.result&&(ja(0),ni=!0),ni=!ni,lt("play").textContent=ni?"\u7EE7\u7EED":"\u6682\u505C"};lt("rate").onclick=()=>{ls=ls===2?.5:ls*2,lt("rate").textContent=ls+"\xD7"};window.addEventListener("keydown",i=>{if(!(i.repeat||lt("book").open||i.target===Ti&&i.code!=="Escape")){if(Gt&&Te==="replay"&&["ArrowRight","ArrowLeft"].includes(i.code)){i.preventDefault(),Gf(i.code==="ArrowRight"?1:-1);return}i.code==="Escape"&&["ready","fight"].includes(Te)&&(i.preventDefault(),Sr()),i.code==="KeyR"&&Dt==="training"&&Te==="fight"&&Ka(),i.code==="KeyT"&&Te==="fight"&&Dt==="training"&&Pm()}});addEventListener("blur",()=>{Tn.clear(),Te==="fight"&&Dt!=="watch"&&Sr()});document.addEventListener("visibilitychange",()=>{document.hidden&&Sr()});function Pm(){as=!as,lt("dummy").ariaPressed=String(as),mn(as?Gt?"\u6728\u6869 \xB7 "+ne(kt.actors[1],Sh()).name:"\u6728\u6869\u5F00\u59CB\u6295\u63B7":"\u6728\u6869\u505C\u6B62\u653B\u51FB")}lt("dummy").onclick=Pm;lt("pace").onclick=()=>{yr=yr===1?.5:yr===.5?.25:1,lt("pace").textContent=yr+"\xD7"};lt("reset").onclick=()=>Ka();Ti.onchange=()=>Ti.blur();var Xa=[{},{}];function Lm(i){let t=i.find(s=>["parry","vault","block","evade","drop","interrupt","backstab","slam","pierce","through","feint"].includes(s.type));if(t){let s={parry:"\u67B6\u53CD\u6210\u529F",vault:"\u817E\u7A7A\u907F\u5F00",block:"\u6B63\u9762\u683C\u6321",evade:"\u95EA\u73B0\u907F\u5F00",drop:"\u51FB\u843D",interrupt:"\u84C4\u529B\u88AB\u6253\u65AD",backstab:"\u80CC\u523A\u547D\u4E2D",slam:"\u649E\u5899",pierce:"\u7A7F\u8FC7\u63A9\u4F53",through:"\u7A7F\u900F\u547D\u4E2D",feint:"\u64A4\u62DB\u8DC3\u5C04"}[t.type];mn(Un()[t.seat]+"\u3000"+s);return}let e=i.find(s=>s.type==="miss"),n=i.find(s=>s.type==="hit"&&s.amount);n?mn(Un()[n.seat]+"\u3000\u547D\u4E2D "+n.amount):e&&mn(Un()[e.seat]+"\u3000"+{cover:"\u63A9\u4F53\u963B\u6321",range:"\u76EE\u6807\u5728\u8303\u56F4\u5916",angle:"\u65B9\u5411\u504F\u79BB",flight:"\u98DE\u5F39\u843D\u7A7A"}[e.reason])}function jb(){if(wn&&kt.result){ni=!0,lt("play").textContent="\u91CD\u64AD";return}let i=wn?hs[kt.tick]:gn.controllers.map((n,s)=>{if(n==="human")return Tn.read(kt,s);if(Dt==="training")return{angle:Math.atan2(kt.actors[0].x-kt.actors[1].x,kt.actors[0].z-kt.actors[1].z),fire:!Gt&&as&&kt.tick%55===0,[Sh()]:Gt&&as&&!kt.actors[1].cd[Sh()]};if(gn.levels)return Xa[s]=dd(kt,s,gn.levels[s],gn.styles[s],Xa[s]);let r=Cf(gn.level);return kt.tick%r===0&&(Xa[s]=om(kt,s,gn.level,gn.styles[s])),Xa[s]});!wn&&Dt!=="training"&&hs.push(i),Oh(kt,i),Tn.end(kt);let t=kt.events,e=Dt==="training"&&Gt?md(kt,t,qe.value):"";if(Dt==="training"){if(Gt&&kt.result)kt=structuredClone(Of),ei.resetEffects();else if(kt.result){for(let n of kt.actors)n.hp=n.maxHp,delete n.comboUntil,delete n.heat,delete n.featherUntil;kt.result=null,kt.tick=0}kt.actors[0].energy=100}Gt&&(Dt==="training"||wn)&&Lm(t);for(let n of t){ei.burst(n,!$a);let s=en[n.kind]?.weapon;Gt?pm(n):xr(n.type==="swing"?n.kind==="breaker"?"hammer":n.kind==="arcanist"?"lens":"cut":n.source==="blade"?"cut":n.type==="throw"&&s?s.shot:n.type),Gt&&n.type==="miss"&&n.seat===0&&["solo","trial"].includes(Dt)&&(n.key==="spell"||n.key==="slash"||n.reason==="cover")&&!t.some(r=>r.type==="evade")&&mn({cover:"\u88AB\u63A9\u4F53\u6321\u4F4F",range:"\u8DDD\u79BB\u4E0D\u591F",angle:"\u65B9\u5411\u504F\u4E86"}[n.reason]??"\u843D\u7A7A"),n.type==="echo"&&mn(Un()[n.seat]+"\u3000\u8FFD\u51FB \xB7 \u9707\u94F8"),n.type==="break"&&n.source==="nest"&&mn(Un()[n.seat]+"\u3000\u62C6\u9664\u7EB8\u5DE2"),n.type==="plume"&&mn("\u7EB8\u9E64\u7834\u5370 \xB7 \u8FFD\u52A0\u4F24\u5BB3"),n.type==="recall"&&mn(Un()[n.seat]+"\u3000"+(en[n.kind].weapon?.recall??"\u56DE\u5203")),Dt==="training"&&n.seat===0&&n.type===Wb[qe.value]&&Ff++,Gt&&["block","slam","backstab","pierce","feint","interrupt"].includes(n.type)&&mn(Un()[n.seat]+"\u3000"+{interrupt:"\u6253\u65AD \xB7 \u5730\u9762\u84C4\u529B",block:Hn(kt.actors[n.seat])?"\u683C\u6321\u6210\u529F \xB7 \u53EF\u76FE\u51B2":"\u683C\u6321\u6210\u529F",slam:"\u649E\u5899 \xB7 \u8FFD\u52A0 12",backstab:"\u80CC\u523A \xB7 \u8FFD\u52A0 21",pierce:"\u7A7F\u900F\u63A9\u4F53 \xB7 \u4F24\u5BB3\u8870\u51CF",feint:"\u64A4\u62DB \xB7 \u8DC3\u5C04"}[n.type]),Gt&&["drop","evade","vault","parry"].includes(n.type)&&mn(Un()[n.seat]+"\u3000"+{drop:"\u51FB\u843D \xB7 \u7A7A\u4E2D\u62DB\u5F0F\u4E2D\u65AD",evade:"\u95EA\u907F",vault:"\u817E\u7A7A\u907F\u5F00",parry:"\u67B6\u53CD\u6210\u529F"}[n.type]),!Gt&&n.type==="parry"&&mn(Un()[n.seat]+"\u3000\u5F39\u53CD \xB7 \u95EA\u6B65\u91CD\u7F6E"),!us&&n.type==="ultimate"&&qb(n),n.type==="ultimate"&&mn(Un()[n.seat]+"\u3000\u5965\u4E49 \xB7 "+en[n.kind].ult),n.type==="heal"&&n.amount&&mn(Un()[n.seat]+"\u3000\u6062\u590D "+n.amount),$a||(n.type==="parry"&&(os=Math.max(os,.044)),n.type==="hit"&&n.amount&&(os=Math.max(os,n.source==="blade"?.036:n.amount>=18?.042:0)))}if(e&&(mn(e),wo=1.3),wn)lt("seek").value=kt.tick,kt.result&&(ni=!0,lt("play").textContent="\u91CD\u64AD");else if(kt.result){let n=kt.result.winner;n!==null&&Ah[n]++,Ws("outro"),_r=1.1,Ja(kt.result.reason==="ko"?"\u51B3\u3000\u80DC":"\u65F6\u3000\u5C3D")}}function Dm(i){let t=Math.max(0,Math.min(.18,(i-Lf)/1e3));if(Lf=i,Te==="ready")_r-=t,_r<=0?(Te="fight",bo=0,Ja(""),xr("start"),mn(Dt==="training"?Gt?Mm(Eo[qe.value]?.[3]??"T \u5207\u6362\u6728\u6869\u91CD\u62DB \xB7 R \u91CD\u5F00"):"T \u952E\u5207\u6362\u6728\u6869\u6295\u63B7 \xB7 \u5965\u4E49\u65E0\u9650":["solo","trial"].includes(Dt)?Gt?cs?"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u70B9\u6309\u51FA\u62DB":bm():"\u5DE6\u952E\u8FDC\u653B \xB7 \u53F3\u952E\u8FD1\u6218 \xB7 Shift \u5F39\u53CD \xB7 \u7A7A\u683C\u95EA\u6B65":"")):_r<.55&&Ja("\u5F00\u3000\u6218");else if(Te==="fight"||Te==="replay"&&!ni){let e=Math.max(0,t-os);if(os=Math.max(0,os-t),e>0)for(bo+=e*(wn?ls:Dt==="training"?yr:1);bo>=Ze&&(Te==="fight"||Te==="replay"&&!ni)&&os<=0;)bo-=Ze,jb();wh()}else Te==="outro"&&(_r-=t,wh(),_r<=0&&Im());if(["fight","outro","ready","replay"].includes(Te)){wo=Math.max(0,wo-t),Za>0&&(!wn||!ni)&&(Za-=t)<=0&&(lt("callout").textContent="");let e=!$a&&(wn||Dt==="watch"||Te==="outro");ei.draw(kt,Te==="replay"&&ni?0:t*(wn?ls:Dt==="training"?yr:1),Tn.target(),e,Jb())}requestAnimationFrame(Dm)}fs();requestAnimationFrame(Dm);
