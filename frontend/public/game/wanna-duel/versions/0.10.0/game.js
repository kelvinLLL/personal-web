var tn=[12.9,7.2],Me=.02,Sn=5,Mn=.42,ci=.86,te=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),xe=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),Pn=(i,t,e)=>({x:i.x+Math.sin(t)*e,z:i.z+Math.cos(t)*e});function bn(i,t){i.x=Math.min(tn[0]-t,Math.max(t-tn[0],i.x)),i.z=Math.min(tn[1]-t,Math.max(t-tn[1],i.z))}function md(i,t,e=0){let n=Math.sin(t),s=Math.cos(t),r=Math.abs(n)<1e-9?1/0:((n>0?1:-1)*(tn[0]-e)-i.x)/n,o=Math.abs(s)<1e-9?1/0:((s>0?1:-1)*(tn[1]-e)-i.z)/s;return Math.max(0,Math.min(r,o))}function Ho(i,t,e,n){let s=e.x-i.x,r=e.z-i.z,o=Math.sin(t),l=Math.cos(t),a=s*o+r*l,c=s*l-r*o,h=n*n-c*c;if(h<=0)return 1/0;let d=Math.sqrt(h);return a+d<=1e-8?1/0:Math.max(0,a-d)}function dl(i,t,e,n,s=0,r){let o=Math.min(n,md(t,e,s));for(let l of i.obstacles)l.hp&&l!==r&&(o=Math.min(o,Ho(t,e,l,l.r+s)));return o}function Ln(i,t,e,n){return Pn(t,e,dl(i,t,e,n,.48))}function wn(i,t,e){let n=te(t,e);return dl(i,t,xe(t,e),n,0,e)<n-1e-7}function vs(i,t,e,n,s,r,o=!1){let l={key:n,angle:s,wind:e.wind,recovery:e.recovery,age:0};if(e.retreat)l.from={x:t.x,z:t.z},l.landing=Ln(i,t,s+Math.PI,e.retreat);else if(e.shape==="cross")o&&(l.manual=!0),l.landing=Ln(i,t,s,Math.min(e.reach,Math.max(0,r)+(o?0:e.beyond)));else if(e.range){if(l.target=Pn(t,s,Math.min(e.range,Math.max(0,r))),bn(l.target,.48),e.shape==="jump"){for(let a of i.obstacles)if(a.hp&&te(l.target,a)<a.r+.48){let c=te(l.target,a)<1e-7?xe(a,t):xe(a,l.target),h=Pn(a,c,a.r+.48);te(t,h)>e.range&&(h=Pn(a,xe(a,t),a.r+.48)),l.target=h,bn(h,.48)}}l.from={x:t.x,z:t.z}}return l}var Wh=i=>i.pierce?.38:.29;function tr(i,t,e,n,s,r,o=-1,l=null){let a=md(t,e),c=Math.min(n,a),h=[];for(let[u,m]of i.obstacles.entries()){if(!m.hp||u===o)continue;let x=Ho(t,e,m,m.r+s);x<=c&&h.push({t:x,cover:u})}if(l){let u=Ho(t,e,l,ci);u<=c&&h.push({t:u,actor:l.seat})}h.sort((u,m)=>u.t-m.t);let d=r&&h[0]?.cover!=null?h.shift():null,f=h[0];return{penetrated:d,end:f,length:f?.t??c,edge:a<=n}}function Wo(i,t,e,n,s){let r=Pn(t,e,Mn),o=tr(i,r,e,n.reach-Mn,Wh(n),n.pierce,-1,s),l=o.length+Mn;return{...o,length:l,steps:Math.max(0,Math.ceil(o.length/((n.speed??15)*Me))-1)}}var on=(i,t,e,n,s,r,o,l={})=>({name:i,shape:t,wind:e,recovery:n,cooldown:s,damage:r,reach:o,...l}),Ur=on("\u95EA\u73B0","flash",0,8,230,0,4.4),_e={duelist:{name:"\u5251\u58EB",title:"\u8FC5\u65A9 \xB7 \u89C1\u62DB\u62C6\u62DB",hp:173,speed:6.25,hint:"\u67B6\u53CD\u80FD\u63A5\u4F4F\u5200\u5251\u3001\u53CD\u5C04\u98DE\u5F39\u3002\u770B\u89C1\u5730\u9762\u91D1\u7EB9\u5C31\u6362\u4F4D\uFF0C\u522B\u786C\u63A5\u3002\u7A81\u523A\u80FD\u6253\u5230\u7A7A\u4E2D\u3002",skills:{fire:on("\u5FEB\u65A9","arc",7,11,23,12,2.95,{arc:1.14}),slash:on("\u67B6\u53CD","guard",20,10,122,14,3.8),spell:on("\u7A81\u523A","line",20,12,139,20,6.4,{width:1.02,travel:4.15,air:!0}),dash:Ur}},breaker:{name:"\u5927\u5251\u58EB",title:"\u8DF3\u5288 \xB7 \u88C2\u5730\u538B\u5236",hp:214,speed:4.95,hint:"\u8DF3\u5288\u817E\u7A7A\u65F6\u80FD\u8D8A\u8FC7\u88C2\u5730\u548C\u843D\u661F\u3002\u88C2\u5730\u65E0\u6CD5\u67B6\u53CD\uFF0C\u843D\u70B9\u9501\u5B9A\u540E\u5C0F\u5FC3\u5BF9\u624B\u7ED5\u80CC\u3002",skills:{fire:on("\u6A2A\u626B","arc",16,16,39,22,3.7,{arc:1.55}),slash:on("\u8DF3\u5288","jump",27,18,190,24,2.7,{range:6.6,ground:!0}),spell:on("\u88C2\u5730","arc",32,23,200,33,5.45,{arc:1.09,ground:!0}),dash:Ur}},arcanist:{name:"\u6CD5\u5E08",title:"\u843D\u661F \xB7 \u5C01\u9501\u843D\u70B9",hp:148,speed:5.15,hint:"\u843D\u661F\u903C\u5BF9\u65B9\u4EA4\u95EA\u3002\u7B49\u5927\u5251\u58EB\u8D77\u8DF3\u65F6\u7528\u65A5\u73AF\u51FB\u843D\uFF0C\u5F39\u9053\u88AB\u67B6\u53CD\u540E\u8BB0\u5F97\u6A2A\u79FB\u3002",skills:{fire:on("\u661F\u5F39","bolt",10,12,34,13,17.5,{air:!0}),slash:on("\u65A5\u73AF","circle",7,12,175,13,4.35,{air:!0}),spell:on("\u843D\u661F","target",37,8,210,29,3.35,{range:12,ground:!0}),dash:Ur}},ranger:{name:"\u5F13\u7BAD\u624B",title:"\u8DC3\u5C04 \xB7 \u62C9\u5F00\u5C04\u7A0B",hp:162,speed:5.65,hint:"\u8DC3\u5C04\u5411\u540E\u817E\u7A7A\u3002\u7A7F\u6797\u7BAD\u80FD\u7A7F\u4E00\u5C42\u63A9\u4F53\uFF0C\u8D77\u624B\u524D\u534A\u6BB5\u53EF\u7528\u8DC3\u5C04\u64A4\u62DB\uFF0C\u4ECD\u6D88\u8017\u51B7\u5374\u3002",skills:{fire:on("\u8F7B\u7BAD","bolt",8,11,29,12,18,{air:!0,speed:19}),slash:on("\u8DC3\u5C04","bolt",20,10,161,12,15,{air:!0,speed:18,retreat:3.8}),spell:on("\u7A7F\u6797\u7BAD","bolt",30,16,172,29,24,{air:!0,speed:24,pierce:!0}),dash:Ur}},shade:{name:"\u523A\u5BA2",title:"\u7A7F\u5F71 \xB7 \u60E9\u7F5A\u80CC\u8EAB",hp:174,speed:6.55,hint:"\u7A7F\u5F71\u5230\u5149\u6807\u4F4D\u7F6E\uFF0C\u843D\u5730\u540E\u56DE\u8EAB\u7784\u51C6\u3002\u8D81\u5BF9\u65B9\u51FA\u62DB\u9501\u5411\u65F6\u80CC\u523A\uFF0C\u6B63\u9762\u4F24\u5BB3\u8F83\u4F4E\u3002\u7A7F\u5F71\u4E0D\u514D\u4F24\u3002",skills:{fire:on("\u5203\u821E","arc",6,9,19,12,2.9,{arc:1.23}),slash:on("\u7A7F\u5F71","cross",15,2,110,0,6.5,{beyond:1.55}),spell:on("\u80CC\u523A","arc",14,10,102,17,3.1,{arc:.95,back:21}),dash:Ur}},warden:{name:"\u76FE\u536B",title:"\u4E3E\u76FE \xB7 \u903C\u5899\u731B\u51FB",hp:217,speed:5.15,hint:"\u4E3E\u76FE\u9501\u5B9A\u6B63\u9762\uFF0C\u6321\u4F4F\u53EF\u63A5\u76FE\u51B2\u3002\u649E\u5899\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u8FD8\u80FD\u6253\u65AD\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u3002",skills:{fire:on("\u9524\u51FB","arc",12,14,31,18,3.25,{arc:1.32}),slash:on("\u4E3E\u76FE","shield",39,10,170,0,1.68,{arc:Math.PI*65/180}),spell:on("\u76FE\u51B2","line",20,16,140,20,6.15,{width:1.2,travel:4.5,shove:2.45,wall:12}),dash:Ur}}},qn=["fire","slash","spell","dash"];function qt(i,t=i.action?.key){return _e[i.kind]?.skills[t]}function Ii(i,t){return Math.cos(xe(i,t)-i.angle)<-.5}function Yn(i,t){let e=qt(i);return e?.shape==="shield"&&i.action.age<e.wind&&Math.cos(i.action.angle-t)>=Math.cos(e.arc)}function Zn(i){let t=qt(i),e=i.action;if(t?.pierce&&e.age<t.wind/2&&!i.cd.slash)return"slash";if(t?.shape==="shield"&&e.blocked&&!i.cd.spell)return"spell"}function Xh(i,t=0){let e=i.action,n=qt(i),s=(e?.age??0)+t;return i.stun>t*Me||i.dash>t*Me?0:!e||s>=e.wind+e.recovery?1:n.shape==="target"&&s>=9?.86:s>=n.wind?.48:n.shape==="jump"||n.retreat||n.shape==="cross"?0:.26}function Ms(i){return!i.stun&&!i.dash&&!i.cd.dash&&(!i.action||i.action.age>i.action.wind)}function Dn(i,t,e,n,s=0){let r=te(i,n),o=xe(i,n)-t.angle;switch(e.shape){case"target":case"jump":return te(t.target,n)<=e.reach+s;case"arc":return r<=e.reach+s&&Math.cos(o)>=Math.cos(e.arc);case"line":return r*Math.cos(o)>=0&&r*Math.cos(o)<=e.reach+s&&Math.abs(r*Math.sin(o))<=e.width+s;default:return r<=e.reach+s}}function gd({event:i,hit:t,smash:e,idOf:n}){function s(f,u,m){u.stats.counters=(u.stats.counters??0)+1,i(f,m,u)}function r(f,u,m,x,p){let g=p??["dash","slash","spell","fire"].find(b=>m[b]&&!u.cd[b]);if(!g)return;let y=qt(u,g),w=m.aimPoints?.[g];w&&(u.angle=xe(u,w));let v=u.angle;if(u.cd[g]=y.cooldown/50,g==="dash"){u.action=null;let b=m.dashAngle??(m.x||m.z?Math.atan2(m.x||0,m.z||0):v),T=Ln(f,u,b,y.reach);i(f,"dash",u,u,1,{angle:b,length:te(u,T)}),u.departure={x:u.x,z:u.z,tick:f.tick},u.dir=b,Object.assign(u,T),u.kx=u.kz=0,u.dash=y.recovery/50;return}let S=u.action=vs(f,u,y,g,v,w?te(u,w):m.distance??x,m.manual);p==="spell"&&(S.reprisal=!0),y.shape==="guard"&&(u.guard=y.wind/50,i(f,"ward",u)),g==="spell"&&u.stats.cast++,i(f,{fire:"throw",slash:"slash",spell:"cast"}[g],u,u,1,{action:g,reprisal:!!S.reprisal})}function o(f,u,m,x){for(let T of qn)u.cd[T]=Math.max(0,Math.round(u.cd[T]*50-1)/50);for(let T of["dash","guard","hit","stun"])u[T]=Math.max(0,Math.round(u[T]*50-1)/50);u.cd.dash||delete u.departure,u.action&&++u.action.age>=u.action.wind+u.action.recovery&&(u.action=null);let p=Zn(u);m.dash&&Ms(u)&&u.action?(Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x,"dash")):p&&m[p]&&!u.stun?(p==="slash"&&i(f,"feint",u),Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x,p)):!u.action&&!u.dash&&!u.stun&&(Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x));let g=u.action,y=qt(u);if(u.height=0,(y?.shape==="jump"||y?.retreat)&&g.age>=Sn-1&&g.age<=g.wind){let T=(g.age-Sn+1)/(g.wind-Sn+1),_=g.landing??g.target;u.x=g.from.x+(_.x-g.from.x)*T,u.z=g.from.z+(_.z-g.from.z)*T,u.height=g.age===g.wind?0:(y.retreat?1.25:2.15)*Math.sin(Math.PI*T),u.kx=u.kz=u.vx=u.vz=0;return}let w=m.x||0,v=m.z||0,S=Xh(u),b=_e[u.kind].speed*S/Math.max(1,Math.hypot(w,v));u.vx=w*b+u.kx,u.vz=v*b+u.kz,u.kx*=.78,u.kz*=.78,u.x+=u.vx/50,u.z+=u.vz/50,bn(u,.48)}function l(f,u,m){return!u.dash&&(!u.height||m.air)?!1:(s(f,u,u.dash?"evade":"vault"),!0)}function a(f,u){u.stats.parry++,u.guard=0,u.action=null,s(f,u,"parry")}function c(f,u,m){return Yn(u,m)?(u.action.blocked=!0,s(f,u,"block"),!0):!1}function h(f,u,m,x,p,g,y){if(["guard","shield","cross"].includes(p.shape))return;if(p.shape==="bolt"){let b=x.angle,T=p.speed??15;i(f,"loose",u,u,1,{action:x.key,heavy:!!p.pierce}),f.shots.push({...Pn(u,b,Mn),seat:u.seat,kind:p.speed?"arrow":"ray",id:n(f),vx:Math.sin(b)*T,vz:Math.cos(b)*T,r:Wh(p),remaining:p.reach-Mn,...p.pierce?{pierce:!0}:{},damage:p.damage});return}let w=x.target??u;i(f,"swing",u,w,p.reach,{action:x.key,angle:x.angle});let v=Dn(u,x,p,m),S=v&&(x.target||!wn(f,u,m));if(S||i(f,"miss",u,m,1,{reason:v?"cover":te(w,m)>p.reach?"range":"angle",key:x.key}),!S&&m.departure&&(m.dash||x.target&&m.departure.tick>=f.tick-x.age)&&Dn(u,x,p,m.departure)&&(x.target||!wn(f,u,m.departure))&&s(f,m,"evade"),S&&!l(f,m,p)){if(!p.ground&&p.shape!=="circle"&&c(f,m,xe(m,u))){x.stopped=!0;return}if(m.guard&&!p.ground&&p.shape!=="circle"){a(f,m);let b=qt(m,"slash");te(u,m)<=b.reach&&t(f,m,u,b.damage,xe(m,u),10,g,"riposte"),u.stun=.28}else{let b=p.shape==="circle",T=b&&m.height>0;T&&(m.action=null,m.height=0,m.stun=.36,s(f,u,"drop"));let _=p.back&&(x.flank||Ii(m,u));_&&i(f,"backstab",u,m),x.reprisal&&i(f,"reprisal",u,m);let A=!1;if(p.shove){qt(m)?.ground&&m.action.age<m.action.wind&&(m.action=null,s(f,u,"interrupt"));let R=xe(u,m),D=Ln(f,m,R,p.shove);A=te(m,D)<p.shove-.025,x.stopAt=Math.max(0,te(u,D)-1.12),y.push([m,D]),A&&i(f,"slam",u,D)}t(f,u,m,p.damage+(T?8:0)+(_?p.back:0)+(A?p.wall:0),xe(w,m),p.shove?0:b?27:p.ground?14:5,g,p.shape)}}}function d(f,u){for(let p of f.actors)if(qt(p)?.back&&p.action.age===0){let g=f.actors[1-p.seat];p.action.flank=Ii(g,p)&&te(p,g)<=qt(p).reach}let m=f.actors.filter(p=>p.action&&p.action.age===p.action.wind),x=[];for(let p of m)h(f,p,f.actors[1-p.seat],p.action,qt(p),u,x);for(let p of m){let g=p.action,y=qt(p);y?.shape==="cross"?(i(f,"cross",p,p,1,{end:g.landing}),Object.assign(p,g.landing)):y?.shove&&!g.stopped&&!p.stun&&!x.some(([w])=>w===p)&&x.push([p,Ln(f,p,g.angle,Math.min(g.stopAt??y.travel,y.travel))])}for(let p of m)qt(p)?.shape==="cross"&&!p.action.manual&&(p.angle=xe(p,f.actors[1-p.seat]),p.action.angle=p.angle);for(let p of m){let g=qt(p);if(!(!g||["bolt","guard","shield","cross"].includes(g.shape)))for(let y of f.obstacles)y.hp&&Dn(p,p.action,g,y,y.r*.7)&&(p.action.target||!wn(f,p,y))&&e(f,p,y,g.damage)}for(let p of m){let g=qt(p);g?.travel&&!g.shove&&!p.stun&&Object.assign(p,Ln(f,p,p.action.angle,g.travel))}for(let[p,g]of x)Object.assign(p,g);for(let p of f.shots){let g=f.actors[p.seat],y=f.actors[1-p.seat],w=Math.atan2(p.vx,p.vz),v=Math.min(p.remaining,Math.hypot(p.vx,p.vz)*Me),S=tr(f,p,w,v,p.r,p.pierce,p.passed,y);if(S.penetrated&&(p.passed=S.penetrated.cover,p.pierce=!1,e(f,g,f.obstacles[p.passed],p.damage),p.damage-=9,i(f,"pierce",g,Pn(p,w,S.penetrated.t))),Object.assign(p,Pn(p,w,S.length)),p.remaining=S.edge?0:p.remaining-S.length,p.passed!=null&&te(p,f.obstacles[p.passed])>=f.obstacles[p.passed].r+p.r&&delete p.passed,S.end?.cover!=null){e(f,g,f.obstacles[S.end.cover],p.damage),i(f,"miss",g,p,1,{reason:"cover"}),p.remaining=0;continue}if(!S.end){p.remaining<=1e-8&&i(f,"miss",g,p,1,{reason:"flight"});continue}if(y.dash){s(f,y,"evade"),p.remaining=0;continue}if(c(f,y,w+Math.PI)){p.remaining=0;continue}if(y.guard){a(f,y),p.seat=y.seat,p.damage+=7,p.remaining=1044*Me;let b=xe(p,g);p.vx=Math.sin(b)*18,p.vz=Math.cos(b)*18}else p.pierce===!1&&i(f,"through",g,y),t(f,g,y,p.damage,w,5,u,"bolt"),p.remaining=0}f.shots=f.shots.filter(p=>p.remaining>1e-8)}return{move:o,resolve:d}}var $i={guild:{title:"\u950B\u5883",subtitle:"EDGEFALL\u3000 /\u3000 DUELISTS",badge:"\u51B3\u6597",atlas:"guild.webp",extraAtlas:"guild-extra.webp",ids:Object.keys(_e),route:["duelist","breaker","arcanist","ranger","warden","shade"],colors:["#158e8c","#b14422","#8456bb","#287649","#882539","#2f628e"]},classic:{title:"\u98CE\u5207",subtitle:"KAZEKIRI\u3000 /\u3000 SHINOBI DUEL",badge:"\u5FCD\u51B3",atlas:"roster.webp",ids:["ember","tide","gale"],route:["ember","gale","tide"],colors:["#a64429","#268289","#a78032"]},echo:{title:"\u8680\u754C",subtitle:"ECLIPSE\u3000 /\u3000 RITUAL DUEL",badge:"\u672F\u6218",atlas:"echo.webp",ids:["prism","forge","flock"],route:["forge","flock","prism"],colors:["#652c7e","#b13d18","#167361"]}};function xd(i,t){let e=t?.split(",").slice(2,4);return e?.length===2&&Object.values($i).find(n=>e.every(s=>n.ids.includes(s)))||(Object.hasOwn($i,i)?$i[i]:$i.guild)}var sn={..._e,ember:{name:"\u8D64\u70EC",element:"\u706B",title:"\u71C3\u70E7\u5C01\u8DEF",spell:"\u71CE\u539F",ult:"\u70EC\u96E8",hint:"\u706B\u7403\u70B8\u5F00\u540E\u7559\u4E0B\u5730\u706B\u3002\u7528\u70C8\u7130\u5C01\u8DEF\uFF0C\u518D\u7528\u624B\u91CC\u5251\u5C01\u4F4F\u51FA\u53E3\u3002",finish:"\u4E09\u5904\u843D\u706B\u8FFD\u51FB\u76EE\u6807\u9644\u8FD1\uFF0C\u843D\u5730\u524D\u6709\u7EA2\u5708\u9884\u8B66\u3002",hp:136,speed:5.3,cd:4.8},tide:{name:"\u6C50\u767D",element:"\u6C34",title:"\u5FA1\u6C34\u53CD\u51FB",spell:"\u65AD\u6F6E",ult:"\u56DE\u6F9C",hint:"\u6C34\u6D6A\u53EF\u4EE5\u622A\u4E0B\u624B\u91CC\u5251\u3002\u79EF\u6C34\u8BA9\u654C\u4EBA\u51CF\u901F\uFF0C\u4E5F\u4F1A\u6251\u706D\u5730\u706B\u3002",finish:"\u516B\u9053\u8F7B\u6D6A\u51FB\u9000\u654C\u4EBA\uFF0C\u6062\u590D 8 \u70B9\u751F\u547D\u3002",hp:114,speed:5.6,cd:4.1},gale:{name:"\u5C9A\u7B20",element:"\u98CE",title:"\u7275\u5F15\u7A81\u88AD",spell:"\u65CB\u5203",ult:"\u98CE\u773C",hint:"\u4E09\u9053\u98CE\u5203\u80FD\u5207\u5F00\u6C34\u6D6A\uFF0C\u649E\u4E0A\u8FB9\u754C\u4F1A\u53CD\u5F39\u4E00\u6B21\u3002",finish:"\u5728\u7784\u51C6\u5904\u5524\u8D77\u98CE\u773C\uFF0C\u505C\u6B62\u7275\u5F15\u540E\u7206\u88C2\uFF0C\u8D8A\u9760\u4E2D\u5FC3\u4F24\u5BB3\u8D8A\u9AD8\u3002",hp:128,speed:6,cd:4.4},prism:{name:"\u66DC\u8861",weapon:{shot:"ray",fire:"\u6676\u67AA",period:.61,reach:3.5,arc:1.08,strike:13,push:16,cycle:.66,recall:"\u8DC3\u8FC1",reload:3.5},tactic:"\u6676\u67AA\u843D\u7A7A\u7559\u4E0B\u661F\u951A\uFF0C\u8DC3\u8FC1\u53EF\u8F6C\u79FB\u5230\u6700\u65B0\u7684\u951A\u70B9\u3002\u661F\u6756\u80FD\u628A\u8FD1\u654C\u51FB\u9000\u3002",element:"\u661F",title:"\u6298\u5149\u63A7\u573A",spell:"\u5F15\u661F\u76D8",ult:"\u8D2F\u65E5\u8F68",hint:"\u661F\u76D8\u7275\u5F15\u76EE\u6807\u5E76\u5438\u6536\u654C\u65B9\u666E\u653B\u5F39\uFF0C\u968F\u540E\u5F15\u7206\u3002",finish:"\u91D1\u7EBF\u84C4\u529B\u540E\u8D2F\u7A7F\u6218\u573A\u3002\u4FA7\u79FB\u8EB2\u907F\uFF0C\u63A9\u4F53\u80FD\u6321\u4E0B\u8FD9\u4E00\u51FB\u3002",melee:"\u661F\u6756",hp:120,speed:5.35,cd:4.6},forge:{name:"\u7089\u94E0",weapon:{shot:"slug",fire:"\u7206\u94F3",period:.58,reach:2.75,arc:1.42,strike:14,push:6,cycle:.48,recall:"\u6CC4\u538B",reload:3.8},tactic:"\u8FD1\u8DDD\u79BB\u7206\u94F3\u6216\u62F3\u51FB\u547D\u4E2D\u79EF\u70ED\u3002\u6EE1\u4E24\u683C\u53EF\u6CC4\u538B\u9707\u9000\u654C\u4EBA\uFF0C\u94F3\u62F3\u540E\u63A5\u94C1\u62F3\u6253\u91CD\u51FB\u3002",element:"\u94F8",title:"\u7A81\u88AD\u8FDE\u62F3",spell:"\u94F3\u62F3",ult:"\u7194\u57CE\u9707",hint:"\u5411\u524D\u51B2\u62F3\u3002\u547D\u4E2D\u540E 0.7 \u79D2\u5185\u63A5\u8FD1\u6218\uFF0C\u89E6\u53D1\u91CD\u51FB\u3002",finish:"\u811A\u4E0B\u9707\u6CE2\u80FD\u9707\u788E\u63A9\u4F53\u3002\u5F39\u53CD\u51B2\u62F3\uFF0C\u6216\u64A4\u51FA\u9707\u5708\u3002",melee:"\u94C1\u62F3",hp:132,speed:5.75,cd:3.6},flock:{name:"\u7EB8\u9E22",weapon:{shot:"feather",fire:"\u53CC\u7FBD",period:.58,reach:2.55,arc:1.67,strike:11,push:5,cycle:.44,recall:"\u5B75\u5316",reload:3.2},tactic:"\u53CC\u7FBD\u4ECE\u4E24\u4FA7\u4EA4\u6C47\u3002\u547D\u4E2D\u9644\u7FBD\u5370\uFF0C\u7EB8\u9E64\u53EF\u7834\u5370\u8FFD\u52A0\u4F24\u5BB3\u3002\u843D\u7A7A\u53EF\u5B75\u5316\u7EB8\u5DE2\u3002",element:"\u7FBD",title:"\u53CC\u7FFC\u5939\u51FB",spell:"\u6298\u7FFC",ult:"\u56DB\u65B9\u9E64\u9635",hint:"\u4ECE\u4E24\u7FFC\u653E\u51FA\u7EB8\u9E64\uFF0C\u98DE\u884C\u65B9\u5411\u5728\u51FA\u5DE2\u65F6\u9501\u5B9A\u3002",finish:"\u56DB\u5EA7\u7EB8\u5DE2\u4EA4\u66FF\u51FA\u51FB\u3002\u8FD1\u6218\u53EF\u62C6\u5DE2\uFF0C\u5F39\u53CD\u80FD\u628A\u7EB8\u9E64\u6253\u56DE\u3002",melee:"\u53CC\u523A",hp:127,speed:5.6,cd:4.3}};var qo=new Set(["lens","rail","hammer","nest"]),_d=new Set([...qo,"punch","echo"]),er=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),Xo=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),yd=(i,t,e)=>Math.abs((i.x-t.x)*Math.cos(e)-(i.z-t.z)*Math.sin(e)),vd=(i,t,e)=>(i.x-t.x)*Math.sin(e)+(i.z-t.z)*Math.cos(e);function pl(i,t){if(i.kind!=="rail")return er(i,t)<i.r;let e=vd(t,i,i.angle);return e>=0&&e<=i.length&&yd(t,i,i.angle)<i.r}function qh(i,t,e,n){let s=n,r;for(let o of i.obstacles){let l=vd(o,t,e),a=yd(o,t,e);if(o.hp<=0||a>=o.r||l<0)continue;let c=l-Math.sqrt(o.r*o.r-a*a);c<s&&(s=c,r=o)}return{length:s,wall:r}}function Md({event:i,zone:t,vec:e,hit:n,smash:s,parry:r,idOf:o}){function l(f,u,m,x){let p=u.angle;switch(u.kind){case"prism":if(x){let g=t(f,u,"rail",u,1.9,.52);g.angle=p,g.length=qh(f,u,p,26).length}else t(f,u,"lens",m,3,.66);break;case"forge":x?t(f,u,"hammer",u,4.65,.62):(u.attack=.34,u.lock=.31,u.fist=!0,u.kx+=Math.sin(p)*45,u.kz+=Math.cos(p)*45,i(f,"punch",u,u,3));break;case"flock":{let g=x?4:2;for(let y=0;y<g;y++){let w=p+Math.PI*(x?.25+y*.5:.5+y),v=e(x?m:u,w,x?5.3:3.1),S=t(f,u,"nest",v,.85,(x?.46:.36)+y*.24);S.angle=Xo(S,m),S.damage=x?13:11}break}default:return!1}return!0}function a(f,u,m,x){if(!u.fist||u.attack>.17||(u.fist=!1,u.stun||u.dash))return;let{wall:p}=qh(f,u,u.angle,3.05),g=er(u,m);if(p&&(!c(u,m)||er(u,p)-p.r<g)){s(f,u,p,38);return}if(!(!c(u,m)||g>3.05||m.dash)){if(m.guard){r(f,m),u.stun=.35;return}n(f,u,m,17,u.angle,3,x,"punch"),u.comboUntil=f.tick+35,u.cd.slash=0}}function c(f,u){return Math.cos(f.angle-Xo(f,u))>.5}function h(f,u,m){for(let x of f.zones)x.kind==="nest"&&x.seat!==u.seat&&x.life>0&&m(x)&&(x.life=0,i(f,"break",u,x,.85,{source:"nest"}))}function d(f,u,m,x,p){if(u.kind==="lens"){let g=er(u,x);if(g<u.r&&!x.dash&&u.life>.24){let y=Xo(x,u),w=Math.min(1,g*2);x.kx+=Math.sin(y)*w,x.kz+=Math.cos(y)*w}}if(!(u.life>0)){if(u.kind==="nest"){let g=Math.min(er(u,x)/17*.65,.2),y=Xo(u,{x:x.x+Math.max(-6,Math.min(6,x.vx))*g,z:x.z+Math.max(-6,Math.min(6,x.vz))*g});f.shots.push({id:o(f),x:u.x,z:u.z,seat:m.seat,kind:"crane",r:.48,life:1.52,damage:u.damage,vx:Math.sin(y)*17,vz:Math.cos(y)*17})}else{let g=Xo(u,x);if(pl(u,x)&&n(f,m,x,{lens:17,rail:32,hammer:Math.round(30-12*er(u,x)/u.r)}[u.kind],u.kind==="rail"?u.angle:g,12,p,u.kind),u.kind==="rail"){let{wall:y}=qh(f,u,u.angle,u.length+.01);y&&s(f,m,y,40)}if(u.kind==="hammer")for(let y of f.obstacles)y.hp>0&&er(u,y)<u.r+y.r&&s(f,m,y,45)}i(f,u.kind,m,u,u.r,{angle:u.angle??m.angle,length:u.length})}}return{cast:l,punch:a,cut:h,step:d}}var Ze=Me,$h=60,Ko=["\u67AB\u5EAD","\u6708\u6E21","\u96EA\u89C1","\u5929\u9645"],sr=[["fire","\u624B\u91CC\u5251",.5],["slash","\u62D4\u5200",.64],["guard","\u5F39\u53CD",1.85],["dash","\u95EA\u6B65",1.55],["spell","\u5FCD\u672F",0],["ult","\u5965\u4E49",0],["recall","\u56DE\u5203",2.4]],Zo=(i,t,e)=>Math.min(e,Math.max(t,i)),Be=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),$n=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),gl=i=>[Math.sin(i),Math.cos(i)],bs=(i,t,e)=>({x:i.x+Math.sin(t)*e,z:i.z+Math.cos(t)*e}),hg=(i,t)=>Math.abs(Math.atan2(Math.sin(i-t),Math.cos(i-t))),Nr=i=>++i.serial,bd=gd({event:ze,hit:ir,smash:Fr,idOf:Nr}),$o=Md({event:ze,zone:nr,vec:bs,hit:ir,smash:Fr,parry:xl,idOf:Nr});function wd(i=["ember","tide"],t=0){if(!Array.isArray(i)||i.length!==2||i.some(s=>typeof s!="string"||!Object.hasOwn(sn,s))||!!_e[i[0]]!=!!_e[i[1]]||!Number.isInteger(t)||!Ko[t])throw Error("\u65E0\u6548\u7684\u6D41\u6D3E\u6216\u573A\u5730");let n=[[[4.6,3.15],[4.6,-3.15]],[[6,-2],[2.1,3.8],[.1,-.1]],[[7.6,3.4],[3,1.9],[3,-4.3]],[[5.7,2.8],[4.1,-3.45],[0,0]]][t].flatMap(([s,r])=>(s<1?[0]:[-1,1]).map(o=>({x:o*s,z:o*r,r:.89,hp:36,maxHp:36})));return{tick:0,serial:0,variant:t,obstacles:n,shots:[],marks:[],zones:[],events:[],pickup:null,result:null,actors:i.map((s,r)=>({kind:s,..._e[s]?{action:null,height:0}:{},seat:r,x:r?8.9:-8.9,z:r?-1:1,vx:0,vz:0,kx:0,kz:0,angle:r?-Math.PI/2:Math.PI/2,hp:sn[s].hp,maxHp:sn[s].hp,energy:18,volley:0,cd:Object.fromEntries(sr.map(([o])=>[o,0])),hit:0,dash:0,guard:0,attack:0,cast:0,stun:0,slow:0,lock:0,stats:{damage:0,parry:0,hit:0,cast:0,heal:0}}))}}function ze(i,t,e,n=e,s=1,r={}){i.events.push({type:t,seat:e.seat,kind:e.kind,x:n.x,z:n.z,angle:e.angle,r:s,...r})}function ml(i,t,e){let n=Be(i,t);if(n>=e)return;let s=n?$n(t,i):i.seat?-Math.PI/2:Math.PI/2;Object.assign(i,bs(t,s,e)),bn(i,.48)}function Td(i,t,e){let n=Math.min(e,t.maxHp-t.hp);t.hp+=n,t.stats.heal+=n,ze(i,"heal",t,t,1,{amount:n})}function Jo(i,t){i.energy=Math.min(100,i.energy+t)}function Fr(i,t,e,n){e.hp<=0||(e.hp=Math.max(0,e.hp-n),ze(i,e.hp?"hit":"break",t,e,e.hp?.5:1.7))}function nr(i,t,e,n,s,r){let o={id:Nr(i),kind:e,seat:t.seat,x:n.x,z:n.z,r:s,life:r,maxLife:r};if(bn(o,0),e==="pool"||e==="fire"){let l=e==="pool"?"fire":"pool";if(i.zones.some(c=>c.life>0&&c.kind===l&&Be(c,o)<c.r+o.r*.7)){for(let c of i.zones)c.kind===l&&Be(c,o)<c.r+o.r*.7&&(c.life=0);if(ze(i,"steam",t,o,2),e==="fire")return}}return i.zones.push(o),o}var ug={ray:[21,.3,11,1.2],slug:[14,.52,12,.61],feather:[16,.24,10,1.55],steel:[16,.32,9,1.55],fire:[12,.65,19,1.35],wave:[13,.95,15,1.3],wind:[15,.49,10,1.35]},Ad=new Set(["steel","ray","slug","feather"]);function Yo(i,t,e,n,s=!1){let[r,o,l,a]=ug[e],[c,h]=gl(n);i.shots.push({id:Nr(i),seat:t.seat,kind:e,...bs(t,n,.42),vx:c*r,vz:h*r,r:o,damage:s?8:l,ripple:s,life:a,ricochet:e==="wind"?1:0})}function fg(i,t,e){for(let c in t.cd)t.cd[c]=Math.max(0,t.cd[c]-Ze);for(let c of["guard","hit","attack","cast","stun","dash","slow","lock","volley"])t[c]=Math.max(0,t[c]-Ze);Jo(t,Ze*1.5);let n=e.x||0,s=e.z||0,r=Math.max(1,Math.hypot(n,s));!t.stun&&!t.dash&&(Number.isFinite(e.angle)&&!t.attack&&(t.angle=e.angle),e.dash&&!t.cd.dash&&(t.dash=.16,t.cd.dash=1.55,t.guard=0,t.lock=.16,t.dir=n||s?Math.atan2(n,s):t.angle,ze(i,"dash",t,t,1,{angle:t.dir})));let o=sn[t.kind].speed*(t.stun?.1:t.slow?.52:t.guard?.68:t.attack?.65:1),[l,a]=gl(t.dir??t.angle);t.vx=t.dash?l*21:n*o/r+t.kx,t.vz=t.dash?a*21:s*o/r+t.kz,t.kx*=.78,t.kz*=.78,t.x+=t.vx*Ze,t.z+=t.vz*Ze,bn(t,.48)}function dg(i,t,e,n){if(t.stun||t.dash||t.guard)return;let s=sn[t.kind];if(e.guard&&!t.cd.guard&&!t.attack){t.guard=.32,t.rewarded=!1,t.guardStart=i.tick,t.cd.guard=1.85,ze(i,"ward",t);return}if(!t.lock){if(e.ult&&t.energy>=100){t.energy=0,t.cast=.36,t.lock=.32;let r=bs(t,t.angle,Zo(e.distance??Be(t,n),1,13));if(ze(i,"ultimate",t,t,3),$o.cast(i,t,r,!0))return;if(t.kind==="ember"){let o=Nr(i);for(let l=-1;l<=1;l++){let a=nr(i,t,"warning",bs(r,t.angle+Math.PI/2,3*l),2.45,.78+l*.14);a.castId=o}}else if(t.kind==="tide"){Td(i,t,8);for(let o=0;o<8;o++)Yo(i,t,"wave",t.angle+Math.PI*o/4,!0)}else nr(i,t,"vortex",r,4.35,1.6)}else if(e.spell&&!t.cd.spell){if(t.cd.spell=s.cd,t.cast=.36,t.lock=.24,t.stats.cast++,ze(i,"cast",t,t,1.5),$o.cast(i,t,bs(t,t.angle,Zo(e.distance??Be(t,n),1,12)),!1))return;if(t.kind==="gale")for(let r of[-.27,0,.27])Yo(i,t,"wind",t.angle+r);else Yo(i,t,t.kind==="ember"?"fire":"wave",t.angle)}else if(e.slash&&!t.cd.slash)t.attack=.24,t.cd.slash=s.weapon?.cycle??.64,t.lock=.23,t.swing=!0,ze(i,"slash",t,t,s.weapon?.reach??2.8);else if(e.fire&&!t.cd.fire){if(s.weapon?.shot==="feather"){let r=bs(t,t.angle,Zo(e.distance??Be(t,n),2,15));for(let o of[-1,1]){let l=bs(t,t.angle+o*Math.PI/2,.66);bn(l,.32),Yo(i,{...l,seat:t.seat},"feather",$n(l,r))}}else Yo(i,t,s.weapon?.shot??"steel",t.angle);t.cd.fire=s.weapon?.period??.5,t.cast=.2,t.lock=.115,ze(i,"throw",t)}}}function ir(i,t,e,n,s,r,o,l){e.dash>0||(o[e.seat]+=n,t.stats.damage+=n,t.kind==="forge"&&["punch","blade","slug"].includes(l)&&(t.heat=Math.min(2,(t.heat??0)+1)),t.stats.hit++,Jo(t,n*.85),Jo(e,n*.56),e.hit=.18,e.kx+=Math.sin(s)*r,e.kz+=Math.cos(s)*r,ze(i,"hit",t,e,n>13?1.5:.85,{amount:n,target:e.seat,source:l}))}function xl(i,t){i.actors[1-t.seat].kind==="flock"&&(i.actors[1-t.seat].featherUntil=0),!t.rewarded&&(t.rewarded=!0,t.stats.parry++,Jo(t,18),t.cd.dash=0,ze(i,"parry",t,t,1.7))}function pg(i,t,e,n){if(!t.swing||t.attack>.17)return;t.swing=!1;let s=sn[t.kind].weapon,r=c=>Be(t,c)<(s?.reach??2.9)&&hg(t.angle,$n(t,c))<(s?.arc??1.35);$o.cut(i,t,r);let o=i.obstacles.filter(c=>c.hp>0&&r(c)),l=o.some(c=>Be(t,c)<Be(t,e)&&Math.abs(Math.sin($n(t,e)-$n(t,c)))*Be(t,c)<c.r);for(let c of o)Fr(i,t,c,23);if(!r(e)||l||e.dash)return;if(e.guard){xl(i,e),t.stun=.35;return}let a=t.comboUntil>=i.tick;a&&(t.comboUntil=0,ze(i,"echo",t,e,2.1)),ir(i,t,e,a?25:s?.strike??16,$n(t,e),a?17:s?.push??11,n,"blade")}function Yh(i,t,e){t.kind==="fire"?(nr(i,e,"fire",t,1.95,3.1),ze(i,"blast",e,t,1.95)):t.kind==="wave"&&!t.ripple&&nr(i,e,"pool",t,2.25,3.5)}function Zh(i,t){if(t.returning||!Ad.has(t.kind))return;let e=i.actors[t.seat].kind;if(e==="forge")return;let n=i.marks.filter(r=>r.seat===t.seat);n.length>=(e==="prism"?1:2)&&i.marks.splice(i.marks.indexOf(n[0]),1);let s={x:t.x-t.vx*Ze,z:t.z-t.vz*Ze};bn(s,.35),i.marks.push({...s,seat:t.seat,life:4})}function Jh(i,t){return t.cd.recall?!1:t.kind==="forge"?t.heat===2:t.kind==="prism"?!!Ed(i,t):i.marks.some(e=>e.seat===t.seat)}function Ed(i,t){let e=i.marks.find(s=>s.seat===t.seat);if(!e)return null;let n={x:e.x,z:e.z};bn(n,.48);for(let s of i.obstacles)s.hp>0&&ml(n,s,s.r+.48);return Be(n,i.actors[1-t.seat])<1.12?null:n}function mg(i,t,e){let n=sn[t.kind].weapon;if(n){if(t.stun||t.guard||t.dash||t.lock||!Jh(i,t))return;let r=i.marks.filter(l=>l.seat===t.seat),o=i.actors[1-t.seat];if(t.kind==="prism")ze(i,"shift",t,t,1.1),Object.assign(t,Ed(i,t)),t.kx=t.kz=0,ze(i,"shift",t,t,1.1);else if(t.kind==="forge"){t.heat=0,ze(i,"vent",t,t,3.9),Be(t,o)<3.9&&!o.dash&&(o.guard?xl(i,o):ir(i,t,o,13,$n(t,o),18,e,"vent"));for(let l of i.obstacles)Be(t,l)<3.9&&Fr(i,t,l,18)}else for(let[l,a]of r.entries()){let c=nr(i,t,"nest",a,.85,.32+.22*l);c.angle=$n(a,o),c.damage=11}t.cd.recall=n.reload,t.lock=.14,t.cast=.24,i.marks=i.marks.filter(l=>l.seat!==t.seat),ze(i,"recall",t);return}let s=i.marks.filter(r=>r.seat===t.seat);if(!(!s.length||t.stun||t.cd.recall)){i.marks=i.marks.filter(r=>r.seat!==t.seat),t.cd.recall=2.4;for(let r of s){let[o,l]=gl($n(r,t));i.shots.push({id:Nr(i),seat:t.seat,kind:"steel",x:r.x,z:r.z,vx:o*20,vz:l*20,r:.36,damage:13,life:Be(r,t)/20+.02,returning:!0})}ze(i,"recall",t)}}function gg(i,t){for(let e of i.shots)e.x+=e.vx*Ze,e.z+=e.vz*Ze,e.life-=Ze;for(let e of i.shots)if(!(e.life<=0||e.kind!=="wind"))for(let n of i.shots)n.seat===e.seat||n.life<=0||n.kind!=="wave"||Be(e,n)>e.r+n.r||(n.life=0,ze(i,"steam",i.actors[e.seat],n,1.4));for(let e of i.shots)if(e.kind==="wave"&&e.life>0){for(let n of i.shots)n.seat===e.seat||n.life<=0||Be(e,n)>e.r+n.r||(n.kind==="fire"||n.kind==="steel")&&(n.life=0,ze(i,"steam",i.actors[e.seat],n,1.4));for(let n of i.zones)n.kind==="fire"&&n.life>0&&Be(n,e)<n.r+e.r&&(n.life=0,ze(i,"steam",i.actors[e.seat],n,n.r))}for(let e of i.shots){if(e.life<=0){e.life<0&&Zh(i,e);continue}let n=i.actors[e.seat],s=i.actors[1-e.seat],r=Math.abs(e.x)>tn[0]-e.r,o=Math.abs(e.z)>tn[1]-e.r;if(r||o){if(e.ricochet){r&&(e.vx*=-1),o&&(e.vz*=-1),bn(e,e.r),e.ricochet--;continue}Zh(i,e),e.life=0,Yh(i,e,n);continue}let l=i.obstacles.find(a=>a.hp>0&&Be(e,a)<a.r+e.r*.7);if(l){Fr(i,n,l,e.damage),Zh(i,e),e.life=0,Yh(i,e,n);continue}if(Be(e,s)<.55+e.r&&!s.dash)if(s.guard){if(e.lastGuard&&e.lastGuard[s.seat]===s.guardStart){e.life=0;continue}e.lastGuard??=[],e.lastGuard[s.seat]=s.guardStart,xl(i,s),e.seat=s.seat,e.returning=!1;let[a,c]=gl($n(s,n)),h=Math.min(24,Math.hypot(e.vx,e.vz)*1.25);e.vx=a*h,e.vz=c*h,e.damage=Math.min(24,e.damage+3),e.life=1.5}else{if(!s.volley){let a=e.kind==="crane"&&n.kind==="flock"&&n.featherUntil>=i.tick;a&&(n.featherUntil=0,ze(i,"plume",n,s,1.6)),e.kind==="feather"&&n.kind==="flock"&&(n.featherUntil=i.tick+90),ir(i,n,s,e.damage+(a?7:0),Math.atan2(e.vx,e.vz),e.kind==="wave"?10:4,t,e.kind),s.volley=.18}e.life=0,Yh(i,e,n)}}i.shots=i.shots.filter(e=>e.life>0)}function xg(i,t){for(let e of i.zones.slice()){if(e.life<=0)continue;e.life-=Ze;let n=i.actors[e.seat],s=i.actors[1-e.seat];if(qo.has(e.kind)){$o.step(i,e,n,s,t);continue}let r=Be(e,s),o=$n(s,e);if(r<e.r&&!s.dash&&(e.kind==="fire"&&i.tick%15===0&&!s.burned&&(ir(i,n,s,3,0,0,t,"fire"),s.burned=!0),e.kind==="pool"&&(s.slow=.32),e.kind==="vortex"&&e.life>.38&&Math.round((e.maxLife-e.life)/Ze)%20===1)){let l=Math.min(21,r*9);s.kx+=Math.sin(o+.24)*l,s.kz+=Math.cos(o+.24)*l}if(e.life<=0&&(e.kind==="warning"||e.kind==="vortex")){r<e.r&&!s.dash&&(e.kind==="vortex"||s.lastRain!==e.castId)&&(e.kind==="warning"&&(s.lastRain=e.castId),ir(i,n,s,e.kind==="warning"?28:Math.round(32-15*r/e.r),o+Math.PI,14,t,e.kind));for(let l of i.obstacles)Be(e,l)<l.r+e.r&&Fr(i,n,l,40);ze(i,"blast",n,e,e.r),e.kind==="warning"&&nr(i,n,"fire",e,e.r,2.8)}}i.zones=i.zones.filter(e=>e.life>0)}function jo(i,t){if(i.result)return;i.tick++,i.events=[];let e=[0,0],[n,s]=i.actors;Be(n,s)>1e-6&&(i.approach=$n(n,s));let r=!!_e[n.kind];if(r){let o=Be(n,s);i.actors.forEach((l,a)=>bd.move(i,l,t[a],o))}else i.actors.forEach((o,l)=>fg(i,o,t[l]));Sd(i,n,s),r?(bd.resolve(i,e),Sd(i,n,s)):_g(i,t,e),yg(i,e,n,s)}function Sd(i,t,e){if(t.height||e.height){for(let n of i.actors)if(!n.height)for(let s of i.obstacles)s.hp>0&&ml(n,s,s.r+.48);return}for(let n=0;n<5;n++){for(let u of i.actors)for(let m of i.obstacles)m.hp>0&&ml(u,m,m.r+.48);let s=Be(t,e);if(t.dash||e.dash||s>=1.12-1e-6)break;let r=s<1e-6?i.approach??Math.PI/2:$n(t,e),o={x:(t.x+e.x)/2,z:(t.z+e.z)/2},l=Math.sin(r)*.56,a=Math.cos(r)*.56,c=tn[0]-.48-Math.abs(l),h=tn[1]-.48-Math.abs(a),d=Zo(o.x,-c,c),f=Zo(o.z,-h,h);t.x=d-l,t.z=f-a,e.x=d+l,e.z=f+a}for(let n of i.actors)for(let s of i.obstacles)s.hp>0&&ml(n,s,s.r+.48)}function _g(i,t,e){let[n,s]=i.actors;i.marks=i.marks.filter(r=>(r.life-=Ze)>0),i.actors.forEach((r,o)=>{t[o].recall&&mg(i,r,e),dg(i,r,t[o],i.actors[1-o])}),i.actors.forEach((r,o)=>{$o.punch(i,r,i.actors[1-o],e),pg(i,r,i.actors[1-o],e)}),i.zones.some(r=>r.kind==="lens")&&(i.shots=i.shots.filter(r=>!Ad.has(r.kind)||!i.zones.some(o=>o.kind==="lens"&&o.seat!==r.seat&&Be(r,o)<=o.r))),gg(i,e),n.burned=s.burned=!1,xg(i,e)}function yg(i,t,e,n){if(i.tick%550===0&&(i.pickup={x:0,z:i.variant===1||i.variant===3?i.tick/550%2?3:-3:0}),i.pickup){let s=i.actors.map(r=>Be(r,i.pickup)<1.08);if(s[0]!==s[1]){let r=s[0]?e:n;Td(i,r,10),Jo(r,20),i.pickup=null}}for(let s=0;s<2;s++){let r=i.actors[s];r.hp=Math.max(0,r.hp-t[s]),r.hp||ze(i,"ko",r,r,2.4)}if(!e.hp||!n.hp||i.tick>=$h/Ze){let s=e.hp*n.maxHp-n.hp*e.maxHp;i.result={winner:s===0?null:s>0?0:1,reason:e.hp*n.hp?"time":"ko"}}}function Cd(i,t,e,n){let[s,r]=i.actors;if(s.kind!=="breaker"||r.kind!=="duelist")return null;let[o,l,a,c]=e,h=te(s,r),d=r.action,f=qt(r),u=d&&d.age<d.wind&&Dn(r,d,f,s)&&!wn(i,r,s);return s.stun?{text:"\u521A\u88AB\u67B6\u53CD \xB7 \u770B\u89C1\u62A4\u5708\u5148\u505C\u624B"}:u&&f.shape==="line"?Ms(s)?{text:"\u7A81\u523A\u80FD\u5BF9\u7A7A \xB7 \u6307\u5411\u4FA7\u9762\u6309"+c+"\u95EA\u5F00"}:{text:"\u79BB\u5F00\u76F4\u7EBF \xB7 "+(n?"\u53F3\u952E\u70B9\u5411\u4E24\u4FA7":"\u6A2A\u5411\u8D70\u4F4D")+"\uFF0C\u522B\u76F4\u7740\u8DF3"}:s.action?s.height?{text:"\u843D\u5730\u540E\u522B\u6025\u7740\u8865\u5200 \xB7 \u5148\u770B\u5251\u58EB\u662F\u5426\u67B6\u53CD"}:s.action.age<s.action.wind?{text:qt(s).name+"\u8D77\u624B\u4E2D \xB7 \u65B9\u5411\u5DF2\u56FA\u5B9A"}:{text:Ms(s)?"\u6536\u62DB\u53EF\u4EE5\u95EA\u73B0 \xB7 \u6307\u5411\u5B89\u5168\u5904\u518D\u6309"+c:"\u6536\u62DB\u65F6\u7EE7\u7EED\u8D70\u4F4D"}:r.guard?!s.cd.spell&&h<=qt(s,"spell").reach&&!wn(i,s,r)?{key:"spell",text:"\u62A4\u5708\u80FD\u53CD\u6A2A\u626B \xB7 \u5BF9\u51C6\u5251\u58EB\u6309"+a+"\u88C2\u5730"}:s.cd.slash?{text:"\u5BF9\u65B9\u6B63\u5728\u67B6\u53CD \xB7 \u7B49\u62A4\u5708\u6D88\u5931\u518D\u6325\u5251"}:{key:"slash",text:"\u8DF3\u5288\u4E0D\u6015\u67B6\u53CD \xB7 \u7784\u51C6\u843D\u70B9\u6309"+l}:wn(i,s,r)?!s.cd.slash&&h<qt(s,"slash").range+1?{key:"slash",text:"\u63A9\u4F53\u6321\u4F4F\u6A2A\u626B \xB7 \u6307\u5411\u53E6\u4E00\u4FA7\u6309"+l+"\u8D8A\u8FC7"}:{text:"\u63A9\u4F53\u6321\u4F4F\u53BB\u8DEF \xB7 "+(n?"\u53F3\u952E\u70B9\u5230\u67F1\u5B50\u4FA7\u9762":"\u4ECE\u4FA7\u9762\u9760\u8FD1")}:u&&f.shape==="arc"&&!s.cd.slash&&d.wind-d.age>=6?{key:"slash",text:"\u5FEB\u65A9\u53EA\u6253\u5730\u9762 \xB7 \u6307\u5411\u4FA7\u540E\u65B9\u6309"+l+"\u8D77\u8DF3"}:h>qt(s,"slash").range+1?{text:(n?"\u53F3\u952E\u70B9\u5730":"WASD \u8D70\u4F4D")+"\u9760\u8FD1 \xB7 \u51C6\u661F\u653E\u5728\u60F3\u843D\u811A\u7684\u7A7A\u5730"}:h>qt(s,"fire").reach?s.cd.slash?{text:"\u5411\u4FA7\u9762\u9760\u8FD1 \xB7 \u4FDD\u6301\u5728\u6A2A\u626B\u5916\u6CBF"}:{key:"slash",text:"\u7784\u51C6\u5BF9\u624B\u811A\u8FB9 \xB7 "+l+"\u8DF3\u5288\uFF0C\u843D\u5730\u518D\u8FFD\u51FB"}:s.cd.fire?{text:"\u62C9\u5F00\u5230\u6A2A\u626B\u5916\u6CBF \xB7 \u4FDD\u7559\u95EA\u73B0\u8EB2\u7A81\u523A"}:Dn(s,t,qt(s,"fire"),r)?h>qt(r,"fire").reach?{key:"fire",text:"\u73B0\u5728\u4F60\u591F\u5F97\u5230\u4ED6 \xB7 \u6309"+o+"\u6A2A\u626B\u540E\u9000\u5F00"}:{key:"fire",text:"\u8D34\u8EAB\u5BB9\u6613\u5403\u5FEB\u65A9 \xB7 "+o+"\u6A2A\u626B\u540E\u62C9\u5F00"}:{key:"fire",text:"\u6A2A\u626B\u6CA1\u5BF9\u51C6 \xB7 \u8BA9\u6247\u9762\u76D6\u4F4F\u5251\u58EB"}}function Rd(i){let t=i.events.find(s=>s.type==="hit"&&s.seat===1&&s.target===0&&s.amount);if(!t)return null;let e=qt(i.actors[1]),n={riposte:"\u666E\u653B\u88AB\u67B6\u53CD\u3002\u770B\u89C1\u62A4\u5708\u5148\u505C\u624B\uFF0C\u6216\u6539\u7528\u5730\u9762\u6280\u3002",line:e?.shove?"\u76FE\u51B2\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u95EA\uFF0C\u522B\u80CC\u9760\u5899\u3002":"\u7A81\u523A\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u8D70\u51FA\u76F4\u7EBF\uFF0C\u817E\u7A7A\u4E5F\u4F1A\u88AB\u523A\u4E2D\u3002",bolt:"\u98DE\u5F39\u547D\u4E2D\u3002\u79BB\u5F00\u5C04\u7EBF\u6216\u7ED5\u5230\u63A9\u4F53\u540E\u3002",circle:"\u65A5\u73AF\u547D\u4E2D\u3002\u5148\u9A97\u51FA\u65A5\u73AF\u518D\u8DF3\u8FDB\u8FD1\u8EAB\u8303\u56F4\u3002",jump:"\u843D\u5730\u9707\u6CE2\u547D\u4E2D\u3002\u63D0\u524D\u79BB\u5F00\u843D\u70B9\u5708\u3002",target:"\u843D\u661F\u547D\u4E2D\u3002\u51FA\u5708\u3001\u95EA\u73B0\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002",arc:e?.ground?"\u88C2\u5730\u547D\u4E2D\u3002\u5730\u9762\u6280\u4E0D\u80FD\u67B6\u53CD\uFF0C\u4FA7\u79FB\u79BB\u5F00\u6247\u9762\u3002":e?.back?"\u80CC\u523A\u547D\u4E2D\u3002\u7559\u5FC3\u7A7F\u5F71\u7684\u843D\u70B9\uFF0C\u56DE\u8EAB\u9632\u5B88\u3002":"\u8FD1\u6218\u547D\u4E2D\u3002\u9000\u5230\u6247\u9762\u5916\uFF0C\u8D81\u5BF9\u65B9\u6536\u62DB\u53CD\u6253\u3002"}[t.source]??"\u63D0\u524D\u89C2\u5BDF\u51FA\u624B\u65B9\u5411\uFF0C\u907F\u5F00\u653B\u51FB\u8303\u56F4\u3002";return{tick:i.tick,damage:t.amount,tip:n}}function Id(i,t,e){let n=Math.max(0,e.tick-125),s=structuredClone(i);for(let r=0;r<n;r++)jo(s,t[r]);return{state:s,bot:n?structuredClone(t[n-1][1]):null,start:n,until:Math.min(t.length,e.tick+25)}}function vg({kinds:i,variant:t,mode:e,seed:n,level:s,levels:r}){let o=e==="watch";return{mode:e,level:s,...r?{levels:r}:{},controllers:[o?"rule":"human",e==="local"?"human":"rule"],state:{...wd(i,t),seed:n??crypto.getRandomValues(new Uint32Array(1))[0],seat:o?null:0}}}async function Pd(i){return vg(i)}var Ji=[{name:"\u5165\u95E8",period:16,directions:4,samples:1,lead:0,error:.26,read:.32},{name:"\u6807\u51C6",period:10,directions:8,samples:2,lead:.45,error:.12,read:.7},{name:"\u9AD8\u624B",period:6,directions:12,samples:3,lead:.76,error:.045,read:.95}],Mg={balanced:[1,.32,1],rush:[.76,.08,.8],kite:[1.23,.67,1],counter:[1.04,.38,1.22]},Kh=(i,t,e)=>{let n=Math.imul(i^Math.imul(t+1,2654435761)^Math.imul(e+1,2246822519),2146121005);return n=Math.imul(n^n>>>16,2221713035),((n^n>>>16)>>>0)/4294967296},jh=i=>i.shape==="guard"||i.shape==="shield";function bg(i,t,e){let n=qt(e),s=e.action,r=null;n&&s.age<n.wind&&!jh(n)&&!["cross","bolt"].includes(n.shape)&&Dn(e,s,n,t,.12)&&(s.target||!wn(i,e,t))&&(r={left:n.wind-s.age,area:n.ground||n.shape==="circle",low:!n.air,from:s.target??e});for(let o of i.shots){if(o.seat===t.seat)continue;let l=Math.atan2(o.vx,o.vz),a=tr(i,o,l,o.remaining,o.r,o.pierce,o.passed,t);if(a.end?.actor==null)continue;let c=a.length/(Math.hypot(o.vx,o.vz)*Me);(!r||c<r.left)&&(r={left:c,area:!1,low:!1,from:o})}return r}function Sg(i,t,e){let n=Math.min(.66,t*Me)*e,s={x:i.x+i.vx*n,z:i.z+i.vz*n};return bn(s,.48),s}function wg(i,t,e,n,s,r,o){let l=qt(t,"fire"),c=(l.shape==="bolt"?8.2:l.reach*.72)*s[0],h=xe(t,e),d=_e[t.kind].speed*n.period*Me,f=-1/0,u;for(let m=0;m<n.directions;m++){let x=h+2*Math.PI*m/n.directions,p=Ln(i,t,x,d),g=te(p,e),y=-Math.abs(g-c)+s[1]*Math.sin(x-h)*r*d;y-=2.5*(d-te(p,t)),i.pickup&&t.hp<t.maxHp-9&&te(i.pickup,t)<4&&(y-=.82*te(p,i.pickup)),o&&o.area&&(y+=1.9*te(p,o.from)),Yn(e,xe(e,t))&&(y-=Yn(e,xe(e,p))?.62:0),y>f&&(u={x:Math.sin(x),z:Math.cos(x)},f=y)}return u}function Tg(i,t,e,n,s,r,o,l,a,c){let h=l&&l.left<=n.wind+2,d=n.retreat||n.shape==="jump",f=h&&l.low&&d&&l.left>Sn&&l.left<=n.wind;if(jh(n))return l&&!l.area&&l.left<=n.wind?76:-1;if(n.shape==="cross"){let S=te(s.landing,e);return wn(i,t,e)||S>3.1||c<1.5||!h&&c<=3.1&&(!e.action||t.cd.spell>.36)?-1:(t.cd.spell?10:26)+(e.action?13:0)+(h?12:0)}if(n.back&&Ii(e,t)&&c<n.reach)return 58;if(n.shape==="circle"&&e.height&&e.action.wind-e.action.age>n.wind&&c<n.reach+1)return 70;if(n.shove&&qt(e)?.ground&&e.action.wind-e.action.age>n.wind&&c<n.reach)return 55;let u=n.shape==="bolt",m=n.retreat?s.landing:t,x=u?Wo(i,m,r,n):null,p=!u&&!s.target&&wn(i,t,e),g=!n.ground&&n.shape!=="circle";if(a&&g&&(e.guard>n.wind*Me||Yn(e,xe(e,t))&&e.action.wind-e.action.age>n.wind))return-2;let y=e.height&&e.action.wind-e.action.age>n.wind&&!n.air,w=0;for(let S of o)if(u){let b=S.x-m.x,T=S.z-m.z,_=b*Math.sin(r)+T*Math.cos(r);_>=0&&_<x.length+.74&&Math.abs(b*Math.cos(r)-T*Math.sin(r))<1.15&&w++}else!p&&!y&&Dn(t,s,n,S,.09)&&w++;let v=w/o.length;return f?83:n.retreat&&c<4.3&&te(m,t)>1.4?32:v?n.damage*(.48+.52*v)+(n.shove&&te(e,Ln(i,e,xe(t,e),n.shove))<n.shove-.03?10:0)-(n.retreat&&c>4.3?9:0):n.travel&&c>n.reach&&c<n.reach+2.7&&!p?5:u&&x.wall&&c<=n.reach?4:p&&c<=n.reach?3:-1}function Ag(i,t,e,n="balanced",s){let r=i.actors[t],o=i.actors[1-t],l=Ji[e],a=Mg[n];if(!l||!a||!_e[r.kind])throw Error("\u65E0\u6548\u7684\u804C\u4E1A\u3001\u6253\u6CD5\u6216\u6863\u4F4D");let c=Math.floor(i.tick/l.period),h=i.seed??0,d=te(r,o),f=xe(r,o),u=Kh(h,c,t),m=(Kh(h^8713,c,t)*2-1)*l.error,x=Kh(h,Math.floor(i.tick/49),t)<.5?-1:1,p=bg(i,r,o),g=u<Math.min(1,l.read*a[2])?p:null,y=wg(i,r,o,l,a,x,g),w=0,v=null,S=Zn(r),b=Math.min(l.period,9),T=r.action?r.action.wind+r.action.recovery-r.action.age:0,_=qt(r,"fire");for(let A of qn){let R=qt(r,A),D=R.wind+(R.shape==="bolt"?d/((R.speed??15)*Me):0),G=[];for(let Z=0;Z<l.samples;Z++)G.push(Sg(o,D,l.lead*(Z+1)/l.samples));let q=G.at(-1),N=(jh(R)&&g?xe(r,g.from):R.shape==="cross"?f:xe(r,q))+m,X=te(r,q),J=vs(i,r,R,A,N,X),H;if(A==="dash"?H=g&&g.left<=l.period+3?62:d>5.3&&d<4.4+_.reach&&_.shape!=="bolt"&&(qt(o,"fire").shape==="bolt"||n==="rush")?6:-1:H=Tg(i,r,o,R,J,N,G,g,e,d),s&&s.options++,!(r.stun>b*Me||r.dash>b*Me||r.cd[A]>b*Me)&&!(r.action&&T>b&&(A==="dash"?!Ms(r):A!==S))&&!(S==="slash"&&!g&&d>4.3)&&H>w&&(w=H,v={...y,angle:N,distance:X,[A]:!0},A==="dash"&&!g&&(v.x=Math.sin(f),v.z=Math.cos(f)),A==="dash"&&g)){let Z=xe(g.from,r)+x*.78;v.x=Math.sin(Z),v.z=Math.cos(Z)}}return s&&(s.decisions++,s.options++,s.projections+=l.samples*4,s.headings+=l.directions),v??{...y,angle:f+m,distance:d}}function Ld(i,t,e,n,s,r){let o=i.actors[t],l=i.actors[1-t];if(!s||i.tick%Ji[e].period===0){let u=Ag(i,t,e,n,r);return{...u,bearingOffset:u.angle-xe(o,l),rangeOffset:u.distance-te(o,l)}}let{x:a,z:c,bearingOffset:h,rangeOffset:d}=s,f={x:a,z:c,bearingOffset:h,rangeOffset:d,angle:xe(o,l)+h,distance:Math.max(0,te(o,l)+d)};return i.tick%Ji[e].period<9?{...s,...f}:f}function Dd(i,t,e=!1,n=["J","K","L","\u7A7A\u683C"]){let[s,r]=i.actors,o=qt(r),l=r.action,a=l?l.wind-l.age:0,c=qt(s,"slash"),h=qt(s,"spell"),d=e?c.name:n[1],f=e?h.name:n[2];if(s.stun)return"";if(t==="block"&&Zn(s)==="spell")return"\u5DF2\u683C\u6321 \xB7 \u73B0\u5728\u6309 "+f+" \u53CD\u51B2";if(t==="flank"&&l&&o.shape==="shield"&&a>0){if(s.action?.key==="spell")return"";if(s.action?.key==="slash"&&s.action.age<s.action.wind)return"\u7A7F\u5F71\u4E2D \xB7 \u9F20\u6807\u79FB\u56DE\u5BF9\u624B\u811A\u4E0B";if(Ii(r,s)&&te(r,s)<=h.reach&&!s.cd.spell)return"\u5DF2\u7ECF\u7ED5\u80CC \xB7 \u63A5 "+f;if(!s.cd.slash&&!wn(i,s,r))return"\u6307\u5411\u5BF9\u624B\u80CC\u540E \xB7 \u6309 "+d+" \u7A7F\u5230\u80CC\u540E"}if(!l||a<=0)return"";if(t==="block"&&o.pierce&&!s.cd.slash)return"\u6B63\u9762\u8FCE\u7BAD \xB7 \u6309 "+d+" \u4E3E\u76FE";if(!Dn(r,l,o,s))return"";if(t==="jump"){if(s.action?.key==="slash")return s.action.wind-s.action.age<=a?"\u8FD9\u6B21\u8DF3\u65E9\u4E86 \xB7 \u4F1A\u5148\u843D\u5730":s.action.age+a<Sn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u8FD8\u6CA1\u79BB\u5730":"\u4FDD\u6301\u817E\u7A7A \xB7 \u7B49\u843D\u661F\u843D\u4E0B";if(s.cd.slash||s.action)return"";if(a>c.wind)return"\u5148\u7B49\u4E00\u7B49 \xB7 \u843D\u661F\u8FD8\u5728\u84C4\u529B";if(a>Sn)return"\u73B0\u5728\u6309 "+d+" \xB7 \u8DF3\u8FC7\u843D\u661F"}return t==="flash"&&!s.cd.dash&&!s.action?"\u6307\u5411\u5708\u5916\u7A7A\u5730 \xB7 \u6309"+(e?"\u95EA\u73B0":"\u7A7A\u683C")+"\u51FA\u5708":t==="parry"&&!s.cd.slash&&!s.action&&a<=c.wind?"\u73B0\u5728\u6309 "+d+" \xB7 \u67B6\u53CD\u7A81\u523A":""}function Ud(i,t,e){let[n]=i.actors;if(!t.find(l=>l.type==="hit"&&l.target===0&&l.amount))return"";let r=qt(n,"slash"),o=n.cd.slash?r.cooldown-Math.round(n.cd.slash/Me):null;return e==="jump"?o!==null&&o<Sn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u79BB\u5730\u9700\u8981 "+(Sn*Me).toFixed(2)+" \u79D2":o!==null&&o>=r.wind?"\u8DF3\u65E9\u4E86 \xB7 \u843D\u661F\u524D\u5DF2\u7740\u5730":"\u843D\u661F\u547D\u4E2D \xB7 \u91D1\u5708\u5C55\u5F00\u4E00\u534A\u65F6\u6309\u8DF3\u5288":e==="parry"?o!==null&&o>=r.wind?"\u67B6\u53CD\u592A\u65E9 \xB7 \u9632\u5FA1\u5DF2\u7ED3\u675F":"\u7A81\u523A\u547D\u4E2D \xB7 \u770B\u5230\u76F4\u7EBF\u518D\u67B6\u53CD":e==="flash"?n.cd.dash?"\u95EA\u73B0\u540E\u4ECD\u5728\u5708\u5185 \xB7 \u6362\u4E2A\u65B9\u5411\u907F\u5F00\u63A9\u4F53":"\u843D\u661F\u547D\u4E2D \xB7 \u8BD5\u7740\u5411\u5708\u5916\u95EA\u73B0":e==="block"?o!==null&&o>=r.wind?"\u4E3E\u76FE\u8FC7\u65E9 \xB7 \u7BAD\u5230\u65F6\u5DF2\u6536\u76FE":n.action?.key==="slash"?"\u7BAD\u4ECE\u4FA7\u540E\u65B9\u6253\u5165 \xB7 \u9762\u5411\u5C04\u624B\u4E3E\u76FE":"\u6CA1\u63A5\u4F4F\u7BAD \xB7 \u7B49\u7EFF\u7EBF\u51FA\u73B0\u518D\u4E3E\u76FE":""}var Qh={duelist:["#81e9d3","M4 20 19 5m-3 0h3v3M6 13l5 5m-6-2-2 2 3 3 2-2"],breaker:["#ffab7f","m4 20 7-7m-4 0 4 4m-1-5L17 4l3 3-7 8z"],arcanist:["#dec0ff","M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"],ranger:["#c9e787","M5 4c10 1 14 5 15 15M5 4l15 15m-15 1L18 7m-5 0h5v5"],shade:["#ff9db6","M4 7c5-3 11-3 16 0-1 7-4 11-8 13-4-2-7-6-8-13zm3 4 3 1m7-1-3 1"],warden:["#a4cbff","M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6zm0 5v8m-4-4h8"]},Nd={duelist:{fire:["\u8D34\u8EAB\u671D\u524D\u5FEB\u65A9\u3002","\u8EAB\u524D\u7684\u77ED\u6247\u9762\u5F88\u5FEB\u4EAE\u8D77\u3002","\u9000\u5230\u6247\u9762\u5916\uFF0C\u6216\u5728\u8FD1\u8EAB\u65F6\u7528\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u67B6\u4F4F\u5200\u5251\u548C\u98DE\u5F39\u3002","\u5251\u58EB\u5468\u8EAB\u4EAE\u8D77\u67B6\u53CD\u7279\u6548\u3002","\u7B49\u67B6\u53CD\u7ED3\u675F\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u5148\u5224\u5B9A\u524D\u65B9\u76F4\u7EBF\uFF0C\u518D\u5411\u524D\u51B2\u3002\u4E5F\u80FD\u51FB\u4E2D\u7A7A\u4E2D\u7684\u5BF9\u624B\u3002","\u76F4\u7EBF\u7A84\u9053\u4EAE\u8D77\uFF0C\u5251\u58EB\u9501\u5B9A\u65B9\u5411\u3002","\u6A2A\u79FB\u79BB\u5F00\u7A84\u9053\u3002\u6B63\u9762\u5E94\u5BF9\u53EF\u4E3E\u76FE\u6216\u67B6\u53CD\u3002"]},breaker:{fire:["\u6A2A\u5411\u6325\u5251\uFF0C\u626B\u8FC7\u9762\u524D\u7684\u4E00\u5927\u7247\u3002","\u524D\u65B9\u5F20\u5F00\u5BBD\u6247\u9762\u3002","\u5F80\u540E\u9000\uFF0C\u8D34\u8EAB\u65F6\u53EF\u4EE5\u7ED5\u80CC\u3002\u8D77\u8DF3\u6216\u67B6\u53CD\u4E5F\u80FD\u907F\u5F00\u3002"],slash:["\u9501\u5B9A\u843D\u70B9\uFF0C\u8DF3\u8FC7\u53BB\u7838\u4E2D\u5708\u5185\u4ECD\u5728\u5730\u4E0A\u7684\u5BF9\u624B\u3002","\u5730\u4E0A\u4EAE\u8D77\u91D1\u5708\uFF0C\u5927\u5251\u58EB\u968F\u540E\u817E\u7A7A\u3002","\u5148\u79BB\u5F00\u91D1\u5708\u3002\u5BF9\u624B\u817E\u7A7A\u540E\uFF0C\u53EF\u7528\u65A5\u73AF\u51FB\u843D\u3002"],spell:["\u84C4\u529B\u540E\u6253\u51FA\u91D1\u8272\u6247\u9762\u3002\u53EA\u6253\u5730\u9762\uFF0C\u53EF\u7A7F\u8FC7\u683C\u6321\u3002","\u91D1\u8272\u6247\u9762\u7684\u4EAE\u8FB9\u5411\u5916\u5C55\u5F00\u3002","\u79BB\u5F00\u6247\u9762\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002\u8D34\u8EAB\u53EF\u7ED5\u5230\u80CC\u540E\u3002"]},arcanist:{fire:["\u6CBF\u7784\u51C6\u65B9\u5411\u53D1\u5C04\u661F\u5F39\uFF0C\u80FD\u6253\u5230\u7A7A\u4E2D\u3002","\u5148\u51FA\u73B0\u7EC6\u957F\u9884\u8B66\u7EBF\uFF0C\u518D\u98DE\u51FA\u4E00\u9897\u661F\u5F39\u3002","\u6A2A\u79FB\u6216\u501F\u63A9\u4F53\u62E6\u4F4F\u661F\u5F39\uFF0C\u67B6\u53CD\u53EF\u628A\u5B83\u5F39\u56DE\u3002"],slash:["\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\u8FF8\u53D1\u5706\u73AF\uFF0C\u63A8\u5F00\u5730\u9762\u654C\u4EBA\u5E76\u51FB\u843D\u7A7A\u4E2D\u654C\u4EBA\u3002","\u6CD5\u5E08\u811A\u8FB9\u4EAE\u8D77\u4E00\u5708\u5149\u3002","\u62C9\u5F00\u8DDD\u79BB\uFF0C\u6216\u5728\u5706\u73AF\u6269\u5F00\u65F6\u95EA\u73B0\u3002\u4E3E\u76FE\u548C\u67B6\u53CD\u90FD\u6321\u4E0D\u4F4F\u3002"],spell:["\u8D77\u624B\u9501\u5B9A\u5730\u9762\uFF0C\u843D\u661F\u8D8A\u8FC7\u63A9\u4F53\u7838\u4E2D\u5708\u5185\u3002","\u91D1\u5708\u51FA\u73B0\u5728\u5730\u4E0A\uFF0C\u76EF\u4F4F\u843D\u70B9\u3002","\u8D76\u5728\u843D\u661F\u524D\u51FA\u5708\u3002\u6765\u4E0D\u53CA\u8D70\u65F6\u7528\u95EA\u73B0\uFF0C\u4E5F\u53EF\u8DF3\u8D77\u6765\u907F\u5F00\u5224\u5B9A\u3002"]},ranger:{fire:["\u5FEB\u901F\u53D1\u5C04\u76F4\u7EBF\u8F7B\u7BAD\uFF0C\u80FD\u6253\u7A7A\u4E2D\u3002","\u6709\u77ED\u6682\u76F4\u7EBF\u9884\u8B66\uFF0C\u968F\u540E\u51FA\u7BAD\u3002","\u6A2A\u79FB\uFF0C\u6216\u8BA9\u63A9\u4F53\u6321\u5728\u4F60\u548C\u5F13\u7BAD\u624B\u4E4B\u95F4\u3002"],slash:["\u5411\u540E\u8DF3\uFF0C\u843D\u5730\u65F6\u671D\u539F\u7784\u51C6\u65B9\u5411\u5C04\u7BAD\u3002","\u540E\u65B9\u51FA\u73B0\u865A\u7EBF\u548C\u843D\u70B9\u5708\u3002","\u79BB\u5F00\u539F\u5148\u7684\u5C04\u7EBF\u3002\u53EF\u4EE5\u7528\u65A5\u73AF\u51FB\u843D\u6B63\u5728\u540E\u8DC3\u7684\u5F13\u7BAD\u624B\u3002"],spell:["\u957F\u8DDD\u79BB\u5C04\u51FB\uFF0C\u7BAD\u53EF\u7A7F\u8FC7\u4E00\u5C42\u63A9\u4F53\u3002","\u51FA\u73B0\u8F83\u957F\u7684\u7EFF\u8272\u76F4\u7EBF\u9884\u8B66\u3002","\u6A2A\u79FB\u79BB\u7EBF\u3002\u53EA\u6709\u4E00\u5C42\u63A9\u4F53\u65F6\uFF0C\u4ECD\u9700\u8981\u8EB2\u7BAD\u6216\u7528\u6B63\u9762\u4E3E\u76FE\u3001\u67B6\u53CD\u3002"]},shade:{fire:["\u8FC5\u901F\u524A\u8FC7\u8EAB\u524D\u4E00\u5C0F\u7247\u6247\u9762\u3002","\u8D34\u8EAB\u65F6\u7559\u5FC3\u523A\u5BA2\u9762\u524D\u7684\u77ED\u6247\u9762\u3002","\u7528\u8EAB\u4F4D\u4FDD\u6301\u8DDD\u79BB\u3002\u8FD1\u8EAB\u4E5F\u53EF\u4EE5\u67B6\u53CD\u3002"],slash:["\u7A7F\u5230\u5149\u6807\u6307\u5B9A\u7684\u4F4D\u7F6E\uFF0C\u81EA\u5DF1\u7784\u51C6\u4E0B\u4E00\u51FB\u3002","\u7EA2\u8272\u843D\u70B9\u5708\u548C\u865A\u7EBF\u6807\u51FA\u7A7F\u5F71\u53BB\u5411\u3002","\u8C03\u6574\u671D\u5411\uFF0C\u522B\u5728\u843D\u70B9\u9644\u8FD1\u7A7A\u6325\u3002\u7A7F\u5F71\u9014\u4E2D\u4ECD\u53EF\u53D7\u4F24\u3002"],spell:["\u8FD1\u8EAB\u51FA\u624B\u3002\u8D77\u624B\u65F6\u4FBF\u5728\u654C\u4EBA\u80CC\u540E\u4E14\u591F\u8FD1\uFF0C\u6216\u547D\u4E2D\u65F6\u5728\u80CC\u540E\uFF0C\u90FD\u6709\u989D\u5916\u4F24\u5BB3\u3002","\u80CC\u523A\u5DF2\u7ECF\u5BF9\u51C6\u80CC\u8EAB\u65F6\uFF0C\u6247\u9762\u4F1A\u6CDB\u7EA2\u3002","\u9762\u5BF9\u523A\u5BA2\u5E76\u79BB\u5F00\u6247\u9762\uFF0C\u6216\u5728\u547D\u4E2D\u65F6\u67B6\u53CD\u3002"]},warden:{fire:["\u5411\u524D\u6325\u9524\uFF0C\u6253\u4E2D\u6247\u9762\u5185\u7684\u5BF9\u624B\u3002","\u76FE\u536B\u8EAB\u524D\u51FA\u73B0\u6247\u9762\u3002","\u5411\u540E\u9000\u6216\u6A2A\u79FB\u7ED5\u80CC\u3002\u5200\u5251\u548C\u9524\u51FB\u90FD\u53EF\u88AB\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u4E3E\u76FE\uFF0C\u62B5\u6321\u6B63\u9762\u5200\u5251\u548C\u98DE\u5F39\u3002","\u6B63\u9762\u4EAE\u8D77\u84DD\u8272\u76FE\u5F27\uFF0C\u6321\u4F4F\u4E4B\u540E\u76FE\u5F27\u53D8\u4EAE\u3002","\u7ED5\u5230\u76FE\u540E\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u6CBF\u76F4\u9053\u51B2\u950B\uFF0C\u628A\u547D\u4E2D\u7684\u654C\u4EBA\u5F80\u524D\u63A8\u3002","\u76FE\u536B\u524D\u65B9\u51FA\u73B0\u76F4\u9053\uFF0C\u6B64\u65F6\u76FE\u4E0D\u518D\u683C\u6321\u3002","\u6A2A\u79FB\u51FA\u76F4\u9053\uFF0C\u9009\u79BB\u5899\u8FDC\u7684\u4E00\u4FA7\u3002\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u4F1A\u88AB\u76FE\u51B2\u6253\u65AD\u3002"]},dash:["\u671D\u5149\u6807\u65B9\u5411\u95EA\u73B0\u3002\u672A\u6307\u5B9A\u76EE\u6807\u70B9\u65F6\u6CBF\u5F53\u524D\u671D\u5411\u3002","\u77AC\u79FB\u65F6\u539F\u5730\u7559\u4E0B\u95EA\u73B0\u75D5\u8FF9\u3002","\u7B49\u5BF9\u624B\u73B0\u8EAB\u3001\u95EA\u907F\u7ED3\u675F\u518D\u51FA\u62DB\uFF0C\u6216\u9884\u5224\u5176\u843D\u811A\u70B9\u3002"]},Eg=.5,Ki=i=>(i*Me).toFixed(2)+" \u79D2",Jn=i=>Number(i.toFixed(2))+" \u7C73",eu=i=>Math.round(2*i*180/Math.PI)+"\xB0",Od=(i,t,e)=>Math.max(t,Math.min(e,i)),tu=["J","K","L","\u7A7A\u683C"];function Cg(i){let{shape:t,wind:e,recovery:n}=i,s=t==="shield"||t==="guard",r=t==="flash",o=t==="bolt",l=i.speed||15,a=o?Math.ceil((i.reach-Mn)/(l*Me)):0,c=e+n,h=Math.max(c,o?e+a:0);return{defense:s,flash:r,bolt:o,speed:l,flight:a,end:h,lock:c}}function Rg(i,t){let[,e,n,s]=t;switch(i.shape){case"guard":return`\u8FD1\u8EAB\u67B6\u53CD\u81EA\u52A8\u56DE\u51FB ${i.damage} \u70B9\u3002\u5F39\u56DE\u98DE\u5F39\u8FFD\u52A0 7 \u70B9\u3002\u67B6\u53CD\u6210\u529F\u53EF\u9A6C\u4E0A\u7528\u4EFB\u610F\u5DF2\u5C31\u7EEA\u7684\u62DB\u5F0F\u3002`;case"shield":return`\u6321\u4F4F\u540E\u53EF\u4EE5\u7528 ${n} \u63A5\u76FE\u51B2\uFF0C\u683C\u6321\u671F\u95F4\u548C\u6536\u62DB\u671F\u95F4\u90FD\u80FD\u63A5\u3002\u76FE\u53EA\u4FDD\u62A4\u6B63\u9762 ${eu(i.arc)}\u3002`;case"flash":return"\u95EA\u73B0\u671F\u95F4\u514D\u4F24\uFF0C\u5899\u548C\u63A9\u4F53\u4F1A\u622A\u77ED\u4F4D\u79FB\u3002\u51FA\u62DB\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u53EF\u7528\u95EA\u73B0\u53D6\u6D88\u5269\u4F59\u6536\u62DB\u3002";case"target":return"\u8D77\u624B 0.18 \u79D2\u540E\u79FB\u52A8\u52A0\u5FEB\uFF0C\u843D\u661F\u4ECD\u4F1A\u6253\u5411\u539F\u5148\u9501\u5B9A\u7684\u843D\u70B9\u3002";case"jump":return`\u8D77\u624B ${Ki(Sn)} \u65F6\u817E\u7A7A\uFF0C\u76F4\u5230\u843D\u5730\u3002\u7A7A\u4E2D\u80FD\u8EB2\u8FC7\u5730\u9762\u6280\u548C\u4E00\u822C\u6325\u780D\uFF0C\u4ECD\u53EF\u80FD\u88AB\u98DE\u5F39\u3001\u7A81\u523A\u6216\u65A5\u73AF\u51FB\u4E2D\u3002`;case"circle":return"\u51FB\u843D\u7A7A\u4E2D\u7684\u5BF9\u624B\u65F6\u8FFD\u52A0 8 \u70B9\u4F24\u5BB3\uFF0C\u5E76\u6253\u65AD\u5BF9\u65B9\u5F53\u524D\u62DB\u5F0F\u3002";case"cross":return`\u628A\u5149\u6807\u653E\u5230\u5BF9\u624B\u8EAB\u540E\uFF0C\u7A7F\u8FC7\u53BB\u540E\u91CD\u65B0\u7784\u51C6\uFF0C\u63A5 ${n} \u80CC\u523A\u3002\u5899\u548C\u63A9\u4F53\u4F1A\u6321\u4F4F\u7A7F\u5F71\u3002`;case"bolt":return i.pierce?`\u7A7F\u7B2C\u4E00\u5C42\u63A9\u4F53\u540E\u5C11\u6253 9 \u70B9\uFF0C\u7B2C\u4E8C\u5C42\u4F1A\u62E6\u7BAD\u3002\u524D ${Ki(i.wind/2)} \u53EF\u7528 ${e} \u8DC3\u5C04\u64A4\u62DB\uFF0C\u4E24\u62DB\u90FD\u8FDB\u51B7\u5374\u3002`:i.retreat?`\u6700\u591A\u540E\u8DC3 ${Jn(i.retreat)}\u3002\u817E\u7A7A\u53EF\u8D8A\u8FC7\u5730\u9762\u6280\uFF0C\u843D\u5730\u624D\u4F1A\u51FA\u7BAD\u3002`:"\u98DE\u5F39\u53EF\u88AB\u5251\u58EB\u5F39\u56DE\uFF0C\u4E5F\u80FD\u88AB\u76FE\u536B\u6B63\u9762\u6321\u4F4F\u3002";default:return i.back?"\u80CC\u540E\u6307\u76EE\u6807\u671D\u5411\u7684\u53CD\u65B9\u5411\uFF0C\u4E24\u4FA7\u5404 60\xB0\u3002\u6B63\u9762\u547D\u4E2D\u4ECD\u6709\u57FA\u7840\u4F24\u5BB3\u3002":i.shove?`\u6700\u591A\u63A8\u5F00\u654C\u4EBA ${Jn(i.shove)}\u3002\u628A\u654C\u4EBA\u649E\u5230\u5899\u6216\u63A9\u4F53\u65F6\u8FFD\u52A0 ${i.wall} \u70B9\u4F24\u5BB3\u3002`:i.ground?"\u5730\u9762\u6280\u53EF\u8D8A\u8FC7\u76FE\u548C\u67B6\u53CD\uFF0C\u817E\u7A7A\u548C\u95EA\u73B0\u53EF\u907F\u5F00\u3002":`\u6765\u4E0D\u53CA\u8D70\u51FA\u8303\u56F4\u65F6\uFF0C\u53EF\u4EE5\u7528 ${s} \u95EA\u73B0\u3002\u4E5F\u53EF\u4EE5\u63D0\u524D\u62C9\u5F00\u8DDD\u79BB\u3002`}}function Ig(i){let{shape:t,reach:e}=i;switch(t){case"guard":return["\u5468\u8EAB\u67B6\u53CD","\u8FD1\u8EAB\u56DE\u51FB "+Jn(e)];case"shield":return["\u6B63\u9762 "+eu(i.arc)];case"target":case"jump":return["\u843D\u70B9\u6700\u8FDC "+Jn(i.range),"\u5224\u5B9A\u534A\u5F84 "+Jn(e)];case"arc":return["\u5224\u5B9A\u534A\u5F84 "+Jn(e),"\u6247\u9762 "+eu(i.arc)];case"line":return["\u5224\u5B9A\u957F "+Jn(e),"\u5224\u5B9A\u5BBD "+Jn(2*i.width),"\u4F4D\u79FB\u6700\u591A "+Jn(i.travel)];case"circle":return["\u5224\u5B9A\u534A\u5F84 "+Jn(e)];case"bolt":return["\u5F39\u5FC3\u6700\u8FDC "+Jn(e),"\u5224\u5B9A\u5BBD "+Jn(2*ci),(i.speed||15)+" \u7C73/\u79D2"];default:return["\u4F4D\u79FB\u6700\u591A "+Jn(e)]}}function Pg(i){return i.shape==="shield"||i.shape==="cross"||i.shape==="flash"?["\u2014","\u65E0\u76F4\u63A5\u4F24\u5BB3"]:i.shape==="guard"?[i.damage,"\u8FD1\u8EAB\u56DE\u51FB"]:i.wall?[i.damage+" / "+(i.damage+i.wall),"\u547D\u4E2D / \u649E\u5899"]:i.back?[i.damage+" / "+(i.damage+i.back),"\u6B63\u9762 / \u80CC\u540E"]:i.pierce?[i.damage+" / "+(i.damage-9),"\u547D\u4E2D / \u7A7F\u63A9\u4F53"]:i.shape==="circle"?[i.damage+" / "+(i.damage+8),"\u547D\u4E2D / \u51FB\u843D"]:[i.damage,"\u4F24\u5BB3"]}function Fd(i,t){let e=i*Math.cos(t),n=i*Math.sin(t);return`M0 0 L${e} ${-n} A${i} ${i} 0 ${t>Math.PI/2?1:0} 1 ${e} ${n} Z`}var Or=(i,t,e,n)=>`<circle cx="${i}" cy="${t}" r="${e}" class="${n}" />`,Qo=(i,t)=>`<line x1="${i}" x2="${t}" y1="0" y2="0" class="gb-route"/>${Or(t,0,.34,"gb-waypoint")}`,Lg=()=>'<circle r="7" class="gb-pawn-halo"/><path d="M8 0 -4-5 -2 0 -4 5Z" class="gb-pawn"/>',Dg=(i,t,e)=>`<g transform="translate(${i} ${t})"><g class="gb-example ${e?"gb-in":"gb-out"}">
    <circle r="7"/><path d="${e?"m-3 0 2 2 4-4":"m-2.5-2.5 5 5m0-5-5 5"}"/>
  </g></g>`;function Ug(i){let{shape:t,reach:e,range:n,arc:s,retreat:r,travel:o,ground:l,pierce:a,width:c}=i,h=0,d=e,f=3.35,u="",m="",x="",p=[];switch(t){case"arc":u=`<path d="${Fd(e,s)}" class="gb-area"/>`,f=Math.max(f,e+.65),p=[[e*.62,.42],[e*.5,e*Math.sin(s)+.48]];break;case"line":u=`<rect x="0" y="${-c}" width="${e}" height="${2*c}" class="gb-area"/>`,m=Qo(.4,o),p=[[e*.77,c*.38],[e*.77,c+.68]];break;case"bolt":{let g=-(r??0);u=`<rect x="${g+Mn-ci}" y="${-ci}" width="${e-Mn+2*ci}"
        height="${2*ci}" rx="${ci}" class="gb-area"/>`,r&&(m=Qo(0,g)),a&&(x=Or(6,0,1.05,"gb-cover")+'<path d="M5.45 .45l.76-.63m-.24 .63 .66-.89" class="gb-axis"/>'),p=[[g+e*.64,ci*.3],[g+e*.64,1.78]],h=g,d=g+e;break}case"circle":u=Or(0,0,e,"gb-area"),h=-e,f=e+1.24,p=[[e*.65,.55],[e*.6,-(e+.15)]];break;case"target":case"jump":u=Or(n,0,e,"gb-area"),m=Qo(0,n),p=[[n+e*.36,.48],[n+e*.36,e+.57]],d=n+e,f=Math.max(f,e+1.4);break;case"guard":u=Or(0,0,e,"gb-area"),h=-e,f=e+1.15,p=[[e*.52,.43],[e+.62,.5]];break;case"shield":{let g=e+.9;u=`<path d="${Fd(g,s)}" class="gb-area"/>`,d=g+.9,p=[[g*.73,.1],[-1.4,-1.5]];break}case"cross":m=Qo(0,e),x=Or(e-i.beyond,0,.42,"gb-dummy");break;case"flash":m=Qo(0,e);break}return{start:h,end:d,vertical:f,area:u,movement:m,landmark:x,sample:p,ground:l}}function Ng(i,t){let{start:e,end:n,vertical:s,area:r,movement:o,landmark:l,sample:a,ground:c}=Ug(i),h=Math.max(1.7,(n-e)*.115),d=Math.min(516/(n-e+h*2),209/(2*s)),f=280-(e+n)*d/2,u=d<22?5:1,m=126;t.innerHTML=`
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
      ${l}
      ${a.map(([x,p],g)=>Dg(x,p,g===0)).join("")}
    </g>
    <g class="gb-ruler-labels" aria-hidden="true">
      <path d="M24 230v8m0-4h${d*u}m0-4v8" class="gb-ruler"/>
      <text x="24" y="223" class="gb-distance">${u} \u7C73</text>
      <path d="M472 234h62m-7-4 7 4-7 4" class="gb-ruler"/>
      <text x="472" y="223" class="gb-distance">\u7784\u51C6\u65B9\u5411</text>
    </g>
    <circle cx="${f}" cy="${m}" r="4.5" class="gb-origin"/>
    <g class="gb-caster">${Lg()}</g>
    <g class="gb-shot">
      <path d="M-21 0H0" class="gb-trail"/>
      <circle r="4.5"/>
    </g>`;for(let x of t.querySelectorAll(".gb-example"))x.setAttribute("transform",`scale(${1/d})`);return{scale:d,shift:f,origin:m,zone:t.querySelector(".gb-area-group"),caster:t.querySelector(".gb-caster"),shot:t.querySelector(".gb-shot")}}function Fg(i,t,e){let{shape:n,wind:s,reach:r,range:o,travel:l,retreat:a,recovery:c}=i,{defense:h,flash:d,bolt:f,flight:u,speed:m,lock:x}=t,p=(n==="jump"||a)&&e>=Sn&&e<s,g=Od((e-Sn+1)/Math.max(1,s-Sn+1),0,1),y=f&&e>=s&&e<s+u,w=0;d&&(w=r),a&&(w=-a*g),n==="jump"&&(w=o*g),n==="cross"&&e>=s&&(w=r),l&&e>=s&&(w=l);let v=e>=x?"\u52A8\u4F5C\u7ED3\u675F":"\u6536\u62DB",S=v;return h?S=e<s?n==="shield"?"\u4E3E\u76FE\u751F\u6548":"\u67B6\u53CD\u751F\u6548":v:d?S=e<c?"\u95EA\u73B0\u514D\u4F24":"\u95EA\u73B0\u7ED3\u675F":p?S="\u817E\u7A7A":e<s?S="\u8D77\u624B":y?S=e===s?"\u53D1\u5C04":"\u98DE\u5F39\u5728\u9014":e===s&&(S=n==="cross"?"\u7A7F\u5F71\u5230\u8FBE":"\u653B\u51FB\u5224\u5B9A"),{x:w,airborne:p,turn:!1,projectile:y,shot:w+Math.min(r,Mn+(1+e-s)*m*Me),active:h?e<s:d?e<c:f?y:e===s,after:h?e>=s:e>s&&!y,label:S}}function Og(i){return i.shape==="guard"?"\u5708\u5185\u67B6\u53CD\u53EF\u56DE\u51FB \xB7 \u5708\u5916\u4ECD\u53EF\u6321\u62DB":i.shape==="shield"?"\u793A\u610F\u6B63\u9762\u683C\u6321\u89D2\u5EA6 \xB7 \u4FA7\u540E\u65B9\u9732\u7A7A":i.shape==="cross"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5706\u70B9\u4E3A\u793A\u4F8B\u5BF9\u624B":i.shape==="flash"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5B9E\u70B9\u4E3A\u8D77\u6B65\u4F4D\u7F6E":"\u4FEF\u89C6\u793A\u610F \xB7 \u2713 \u8303\u56F4\u5185 \xB7 \xD7 \u8303\u56F4\u5916"}var _l;function kd(){if(_l)return _l;let i=document.createElement("dialog");i.className="guild-book",i.setAttribute("aria-labelledby","gb-title"),i.innerHTML=`
    <div class="gb-shell">
      <div class="gb-header">
        <h2 id="gb-title">\u804C\u4E1A\u62DB\u5F0F</h2>
        <button type="button" class="gb-close" aria-label="\u5173\u95ED\u804C\u4E1A\u62DB\u5F0F">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      <div class="gb-classes" role="tablist" aria-label="\u804C\u4E1A">
        ${Object.entries(_e).map(([b,T])=>`
          <button type="button" data-kind="${b}" id="gb-kind-${b}" role="tab" aria-controls="gb-profession" style="--gb-kind:${Qh[b][0]}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Qh[b][1]}"/></svg>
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
    </div>`,document.body.append(i);let t=b=>i.querySelector(b),e=t(".gb-play"),n=t("input"),s=t(".gb-classes"),r=t(".gb-skills"),o,l,a,c,h,d=tu,f=0,u=0,m=0,x=0,p=!1;function g(b){f=Od(b,0,c.end),n.value=f;let T=Fg(a,c,f);t(".gb-figure-state").textContent=T.label,t(".gb-counter").textContent=Ki(f),n.setAttribute("aria-valuetext",Ki(f)+"\uFF0C"+T.label),h.zone.classList.toggle("gb-active",T.active),h.zone.classList.toggle("gb-after",T.after),h.caster.classList.toggle("gb-airborne",!!T.airborne),h.caster.setAttribute("transform",`translate(${h.shift+T.x*h.scale} ${h.origin})${T.turn?" rotate(180)":""}`),h.shot.classList.toggle("gb-flying",T.projectile),h.shot.setAttribute("transform",`translate(${h.shift+T.shot*h.scale} ${h.origin})`)}function y(){cancelAnimationFrame(u),u=0,e.textContent=f>=c?.end?"\u21BB \u91CD\u64AD":"\u25B6 \u6162\u653E"}function w(b){if(!i.open){y();return}m||(m=b);let T=x+Math.floor((b-m)*Eg/(Me*1e3));if(T>c.end){y();return}T!==f&&g(T),u=requestAnimationFrame(w)}function v(b,T,_){y(),o=Object.hasOwn(_e,b)?b:"duelist",l=qn.includes(T)?T:"spell",a=_e[o].skills[l],c=Cg(a),i.style.setProperty("--gb-accent",Qh[o][0]);for(let H of s.children){let Z=H.dataset.kind===o;H.setAttribute("aria-selected",String(Z)),H.tabIndex=Z?0:-1}if(t("#gb-profession").setAttribute("aria-labelledby","gb-kind-"+o),r.childElementCount===0)for(let H of qn){let Z=document.createElement("button");Z.type="button",Z.id="gb-skill-"+H,Z.dataset.key=H,Z.setAttribute("role","tab"),Z.setAttribute("aria-controls","gb-detail"),Z.innerHTML="<kbd></kbd><span></span>",r.append(Z)}for(let[H,Z]of[...r.children].entries()){let k=qn[H]===l;Z.setAttribute("aria-selected",String(k)),Z.tabIndex=k?0:-1,Z.firstElementChild.textContent=d[H],Z.lastElementChild.textContent=_e[o].skills[qn[H]].name}t("#gb-detail").setAttribute("aria-labelledby","gb-skill-"+l),t(".gb-name kbd").textContent=d[qn.indexOf(l)],t(".gb-name h3").textContent=a.name;let[A,R,D]=l==="dash"?Nd.dash:Nd[o][l];t(".gb-intent").textContent=A,t(".gb-tell p").textContent=R,t(".gb-answer p").textContent=D,t(".gb-interactions").textContent=Rg(a,d),t(".gb-figure-legend").textContent=Og(a),t(".gb-measures").innerHTML=Ig(a).map(H=>`<span>${H}</span>`).join("");let G=c.defense?[Ki(a.wind),"\u7ACB\u5373\u751F\u6548"]:c.flash?[Ki(a.recovery),"\u7ACB\u5373\u514D\u4F24"]:[Ki(a.wind),c.bolt?"\u6309\u4E0B\u5230\u51FA\u5F39":"\u6309\u4E0B\u5230\u5224\u5B9A"],q=[Pg(a),G,[Ki(a.cooldown),"\u51B7\u5374"]];c.flash||q.splice(2,0,[Ki(a.recovery),"\u6536\u62DB"]),t(".gb-stats").innerHTML=q.map(([H,Z])=>`<div><strong>${H}</strong><span>${Z}</span></div>`).join(""),h=Ng(a,t(".gb-map")),n.max=c.end;let N=100*a.wind/c.end,X=100*a.recovery/c.end,J=c.flash?[100,0,0]:[N,X,Math.max(0,100-N-X)];t(".gb-segments").style.gridTemplateColumns=J.map(H=>H+"%").join(" "),t(".gb-segments").innerHTML=`<i class="${c.defense||c.flash?"gb-window":"gb-wind"}"></i><i class="gb-recovery"></i><i class="gb-flight"></i>`,p=!0,g(a.wind&&!c.defense?a.wind:0),y(),_&&t(_)?.focus()}function S(b,T,_){b.addEventListener("click",A=>{let R=A.target.closest(T);R&&_(R)}),b.addEventListener("keydown",A=>{let R={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:0,End:0};if(!Object.hasOwn(R,A.key))return;let D=[...b.querySelectorAll(T)],G=D.indexOf(A.target);if(G<0)return;A.preventDefault();let q=(G+R[A.key]+D.length)%D.length;_(D[A.key==="Home"?0:A.key==="End"?D.length-1:q])})}return S(s,"[data-kind]",b=>v(b.dataset.kind,l,"#"+b.id)),S(r,"[data-key]",b=>v(o,b.dataset.key,"#"+b.id)),t(".gb-close").onclick=()=>i.close(),e.onclick=()=>{if(u){y();return}(f>=c.end||p)&&g(0),p=!1,e.textContent="\u2161 \u6682\u505C",x=f,m=0,u=requestAnimationFrame(w)},n.oninput=()=>{p=!1,g(Number(n.value)),y()},i.addEventListener("keydown",b=>b.stopPropagation()),i.addEventListener("keyup",b=>b.stopPropagation()),i.addEventListener("cancel",y),i.addEventListener("close",y),_l={open(b,T="spell",_=tu){d=tu.map((A,R)=>_?.[R]||A),v(b,T),i.open||i.showModal(),i.scrollTop=0,t("#gb-kind-"+o).focus({preventScroll:!0})}},_l}var rr=i=>(i*Me).toFixed(2)+"s",kr=i=>i.shape==="guard"||i.shape==="shield",Bd=i=>i.shape==="bolt"?"\u53D1\u5C04":i.shape==="cross"?"\u6362\u4F4D":i.shape==="jump"?"\u843D\u5730":"\u751F\u6548";function zd(i){if(i.stun)return{label:"\u786C\u76F4",time:i.stun.toFixed(2)+"s",state:"stun",fraction:0};if(i.dash)return{label:"\u95EA\u73B0 \xB7 \u907F\u4F24",time:i.dash.toFixed(2)+"s",state:"active",fraction:i.dash/(qt(i,"dash").recovery*Me)};let t=i.action,e=qt(i);if(!e)return null;let n=t.wind-t.age,s=Zn(i);return n===0&&!kr(e)?{label:e.name+" \xB7 "+Bd(e),state:"active",time:"\u6B64\u523B",fraction:1}:n<=0?s==="spell"?{label:"\u53EF\u63A5\u76FE\u51B2",time:rr(n+t.recovery),state:"chain",fraction:(n+t.recovery)/t.recovery}:{label:Ms(i)?"\u6536\u62DB \xB7 \u53EF\u95EA\u73B0":"\u6536\u62DB",time:rr(n+t.recovery),state:"recover",fraction:(n+t.recovery)/t.recovery}:kr(e)?{label:s==="spell"?"\u683C\u6321 \xB7 \u53EF\u63A5\u76FE\u51B2":e.name+" \xB7 \u9632\u5FA1\u4E2D",time:rr(n),state:s?"chain":"active",fraction:n/t.wind}:{label:e.name+" \xB7 "+(s?"\u53EF\u64A4\u62DB":i.height?"\u817E\u7A7A":Bd(e)),time:rr(n),state:s?"chain":"wind",fraction:t.age/t.wind}}function vl(i,t,e,n,s=!0){let r=i.actors[1-t.seat],o=qt(t,e),l=s?n?.angle??t.angle:t.action.angle,a=s?vs(i,t,o,e,l,n?.distance??o.reach,!0):t.action,c=o.retreat?a.landing:t,h=a.target??c,d={q:a,m:o,center:h,origin:c,preview:s,length:o.reach,landing:a.landing};if(o.shape==="flash"){let f=l;d.landing=Ln(i,t,f,o.reach),d.note="\u79FB\u52A8 "+te(t,d.landing).toFixed(1)+" \u7C73 \xB7 \u907F\u4F24 "+rr(o.recovery)}else if(o.shape==="cross")d.note="\u843D\u70B9 "+te(t,a.landing).toFixed(1)+" \u7C73 \xB7 \u9014\u4E2D\u53EF\u88AB\u547D\u4E2D";else if(o.shape==="bolt"){let f=Wo(i,c,l,o),u=Wo(i,c,l,o,r);d.length=f.length,d.pierce=f.penetrated,d.wall=f.end?.cover!=null,d.inZone=u.end?.actor===r.seat;let m=Math.max(0,a.wind-a.age)+u.steps;d.note=d.inZone?(u.penetrated?"\u7A7F\u900F\u540E ":"\u9884\u8BA1 ")+rr(m)+" \u89E6\u53CA\u76EE\u6807":d.wall?"\u63A9\u4F53\u622A\u65AD":"\u504F\u79BB\u76EE\u6807"}else if(kr(o))d.note=o.shape==="guard"?"\u67B6\u53CD \xB7 \u8FD1\u8EAB\u8FD8\u51FB\u5708":"\u6B63\u9762\u9632\u5FA1 \xB7 \u84DD\u5F27\u5916\u4E0D\u683C\u6321";else{let f=Dn(t,a,o,r),u=f&&!a.target&&wn(i,t,r);d.inZone=f&&!u,d.note=u?"\u63A9\u4F53\u963B\u6321":f?o.back&&Ii(r,t)?"\u80CC\u8EAB \xB7 \u53EF\u8FFD\u52A0\u4F24\u5BB3":"\u76EE\u6807\u5728\u8303\u56F4\u5185":te(h,r)>o.reach?"\u8D85\u51FA\u8303\u56F4":"\u504F\u79BB\u65B9\u5411",o.shape==="jump"&&!d.inZone&&(d.note="\u7A7A\u5730\u843D\u70B9 "+te(t,a.target).toFixed(1)+" \u7C73"),o.travel&&(d.landing=Ln(i,t,l,o.travel),d.inZone&&o.shove&&(d.pushed=Ln(i,r,xe(t,r),o.shove),d.slam=te(r,d.pushed)<o.shove-.025,d.landing=Ln(i,t,l,Math.min(o.travel,Math.max(0,te(t,d.pushed)-1.12))),d.slam&&(d.note="\u9884\u8BA1\u649E\u5899 \xB7 \u8FFD\u52A0 "+o.wall)))}return d.inZone&&(r.height&&!o.air&&(d.note="\u5BF9\u624B\u817E\u7A7A"),!o.ground&&o.shape!=="circle"&&Yn(r,xe(r,c))&&(d.note="\u6B63\u9762\u6709\u76FE")),d}function yl(i,t,e,n,s,r=!0){let[o,l]=t(e.x,.06,e.z),[a,c]=t(n.x,.06,n.z);i.save(),i.strokeStyle=s,i.lineWidth=2.8,r&&i.setLineDash([9,7]),i.beginPath(),i.moveTo(o,l),i.lineTo(a,c),i.stroke(),i.setLineDash([]),i.translate(a,c),i.rotate(Math.atan2(c-l,a-o)),i.beginPath(),i.moveTo(-12,-6),i.lineTo(0,0),i.lineTo(-12,6),i.stroke(),i.restore()}function kg(i,t,e,n,s){let r=n.reach+(n.width??0);if(!t.obstacles.some(l=>l.hp&&te(l,e)<=r+l.r))return;let o=[];for(let l=0;l<80;l++)o.push(l*Math.PI/40);for(let l of t.obstacles)if(l.hp){let a=Math.asin(Math.min(1,l.r/te(e,l)));for(let c of[-1,1]){let h=s-xe(e,l)+c*a;for(let d of[-1e-4,1e-4])o.push((h+d+Math.PI*4)%(Math.PI*2))}}i.beginPath();for(let l of o.sort((a,c)=>a-c)){let a=dl(t,e,s-l,r+.06);i.lineTo(Math.cos(l)*a,Math.sin(l)*a)}i.closePath(),i.clip()}function nu(i,t,e,n,s,r){let{m:o,q:l,center:a,preview:c,landing:h}=e,[d,f]=s(a.x,.04,a.z),u=s(a.x+1,.04,a.z)[0]-d,m=s(a.x,.04,a.z+1)[1]-f,x=c?"#97e5ff":kr(o)?"#88d6ff":o.ground?"#ffbf5b":o.pierce?"#86ffc4":l.flank?"#ff6d9c":t.seat?"#ff816e":"#73f5ff",p=c?0:l.age/l.wind;n.save();let[g,y]=s(-tn[0],.04,-tn[1]),[w,v]=s(tn[0],.04,tn[1]);if(n.beginPath(),n.rect(g,y,w-g,v-y),n.clip(),h){let T=o.shape==="cross"?"#ff6994":x;yl(n,s,t,h,T);let[_,A]=s(h.x,.04,h.z);n.beginPath(),n.ellipse(_,A,u*.48,m*.48,0,0,Math.PI*2),n.strokeStyle=T,n.lineWidth=2.6,n.stroke(),o.shape==="cross"&&!c&&(n.beginPath(),n.ellipse(_,A,u*.64,m*.64,0,-Math.PI/2,(p*2-.5)*Math.PI),n.lineWidth=5,n.strokeStyle="#fff1db",n.stroke())}if(o.shape==="cross"||o.shape==="flash"){n.restore();return}o.shape==="jump"&&yl(n,s,t,a,x),e.pushed&&yl(n,s,i.actors[1-t.seat],e.pushed,e.slam?"#ffe785":"#c4ddff"),n.translate(d,f),n.scale(u,m),n.rotate(Math.PI/2-l.angle);let S=new Path2D,b=e.length;if(o.shape==="arc"||o.shape==="shield")S.moveTo(0,0),S.arc(0,0,b,-o.arc,o.arc),S.closePath();else if(o.shape==="line"||o.shape==="bolt"){let T=o.width??ci;o.shape==="bolt"&&!e.wall?(S.moveTo(Mn,-T),S.lineTo(b,-T),S.arc(b,0,T,-Math.PI/2,Math.PI/2),S.lineTo(Mn,T),S.arc(Mn,0,T,Math.PI/2,3*Math.PI/2),S.closePath()):S.rect(0,-T,b,T*2)}else S.arc(0,0,b,0,Math.PI*2);if(!l.target&&!kr(o)&&o.shape!=="bolt"&&kg(n,i,a,o,l.angle),n.fillStyle=x,n.globalAlpha=c?.085:o.shape==="bolt"?.055:.09+.08*p,n.fill(S),n.globalAlpha=c?.72:.94,n.lineWidth=2.4/u,n.strokeStyle=x,(c||o.shape==="bolt")&&n.setLineDash([.16,.12]),n.stroke(S),n.setLineDash([]),o.ground){n.save(),n.clip(S),n.globalAlpha=.28,n.lineWidth=.036,n.beginPath();for(let T=-2*b;T<2*b;T+=.56){let _=t.seat?-1:1;n.moveTo(T-b*_,-b),n.lineTo(T+b*_,b)}n.stroke(),n.restore()}if(o.shape==="bolt"){let T=e.pierce?e.pierce.t+Mn:b;n.lineWidth=.055,n.beginPath(),n.moveTo(0,0),n.lineTo(T,0),n.stroke(),e.pierce&&(n.setLineDash([.25,.15]),n.beginPath(),n.moveTo(T,0),n.lineTo(b,0),n.stroke(),n.setLineDash([])),e.wall&&(n.strokeStyle="#ff9576",n.lineWidth=.1,n.beginPath(),n.moveTo(b,-.4),n.lineTo(b,.4),n.stroke())}if(!c)if(n.strokeStyle=Zn(t)?"#ffdd78":"#fff8dc",n.globalAlpha=.95,kr(o)){let T=o.arc??Math.PI;n.beginPath(),n.arc(0,0,b,-T,T-2*T*p),n.lineWidth=.1,n.stroke()}else if(o.shape==="bolt"||o.shape==="line"){let T=o.width??ci;n.beginPath(),n.moveTo(b*p,-T),n.lineTo(b*p,T),n.lineWidth=.075,n.stroke()}else p>0&&(n.scale(p,p),n.lineWidth=.067/p,n.stroke(S));if(n.restore(),!c&&o.ground){let T=t.seat?"#ff9276":"#85fff5",_=(t.seat?"P2 ":"P1 ")+o.name,A=Math.max(70,Math.min(n.canvas.width-70,d+(t.seat?1:-1)*Math.min(118,u*b*.68))),R=Math.max(140,Math.min(n.canvas.height-108,f+m*b*.68));n.save(),n.fillStyle="#08161fe8",n.fillRect(A-52,R-16,104,32),n.fillStyle=T,n.fillRect(A-52,R+14,104*(1-p),3),r(_,A,R+6,18,T),n.restore()}if(!c&&e.inZone&&l.wind>=13){let T=i.actors[1-t.seat];if(T.dash||T.height&&!o.air||!o.ground&&o.shape!=="circle"&&(T.guard||Yn(T,xe(T,e.origin))))return;let A=i.actors[1-t.seat],[R,D]=s(A.x,.05,A.z);n.save(),n.strokeStyle="#fff5df",n.fillStyle="#ff644d",n.lineWidth=2,n.beginPath(),n.arc(R+u*.92,D,12,0,2*Math.PI),n.fill(),n.stroke(),n.restore(),r("!",R+u*.92,D+7,18,"#fff")}}function Bg(i,t){let e=i.actors[1-t.seat],n=Math.atan2(t.vx,t.vz),s=Math.hypot(t.vx,t.vz),r=tr(i,t,n,Math.min(t.remaining,s*.65),t.r,t.pierce,t.passed,e);if(r.end?.actor==null)return null;let o=Pn(t,n,r.length),l=Math.max(1,Math.ceil(r.length/(Me*s))),a=e.dash>0||e.guard>0||Yn(e,n+Math.PI);return{at:o,ticks:l,defended:a}}function zg(i,t,e,n){for(let s of i.shots){let r=Bg(i,s);if(!r||r.ticks<3)continue;let[o,l]=e(s.x,1,s.z),[a,c]=e(r.at.x,1,r.at.z),h=r.defended?"#9ddaff":"#ffca87";t.save(),t.beginPath(),t.moveTo(o,l),t.lineTo(a,c),t.setLineDash([8,9]),t.strokeStyle=h,t.lineWidth=2,t.stroke(),t.beginPath(),t.setLineDash([]),t.arc(a,c,6,0,Math.PI*2),t.stroke(),r.ticks>=8&&n("\u7EA6 "+rr(r.ticks),(o+a)/2,(l+c)/2-14,17,h),t.restore()}}function Vd(i,t,e,n,s){zg(i,t,e,n),s&&!i.actors[0].action&&!i.actors[0].dash&&nu(i,i.actors[0],s,t,e,n);for(let r of i.actors){let o=r.action;if(o&&o.age<o.wind)nu(i,r,vl(i,r,o.key,null,!1),t,e,n);else if(o&&o.age===o.wind){let l=i.events.find(a=>a.seat===r.seat&&a.type==="swing");if(l){let a={...r,x:l.x,z:l.z},c=vl(i,a,o.key,null,!1);nu(i,a,{...c,inZone:!1,landing:null,pushed:null},t,e,n)}}r.dash&&r.departure&&yl(t,e,r.departure,r,r.seat?"#ff816e":"#73f5ff")}}var Gd="arena.kazekiri.display.v1",ta=[["shadows","\u573A\u666F\u9634\u5F71"],["particles","\u88C5\u9970\u7C92\u5B50"],["trails","\u88C5\u9970\u62D6\u5C3E"],["shake","\u955C\u5934\u9707\u52A8"],["seals","\u88C5\u9970\u6CD5\u9635"]],iu={low:{label:"\u8F7B\u91CF",detail:"\u4F4E\u5206\u8FA8\u7387",enabled:[]},medium:{label:"\u5747\u8861",detail:"\u4E2D\u7B49\u5206\u8FA8\u7387",enabled:["particles","trails","seals"]},high:{label:"\u9AD8\u753B\u8D28",detail:"\u9AD8\u5206\u8FA8\u7387",enabled:ta.map(([i])=>i)}};function Hd(i){let t=matchMedia("(prefers-reduced-motion: reduce)"),e=m=>{let x={tier:m};for(let[p]of ta)x[p]=iu[m].enabled.includes(p);return t.matches&&(x.shake=!1,x.trails=!1),x},n;try{n=JSON.parse(localStorage.getItem(Gd))}catch{}let s=typeof n?.tier=="string"&&Object.hasOwn(iu,n.tier)?n.tier:"high",r={};for(let[m]of ta)typeof n?.effects?.[m]=="boolean"&&(r[m]=n.effects[m]);let o=document.createElement("dialog");o.id="display-settings",o.setAttribute("aria-labelledby","display-settings-title"),o.setAttribute("aria-describedby","display-settings-note"),o.innerHTML=`
    <div class="display-heading">
      <h2 id="display-settings-title">\u753B\u8D28\u8BBE\u7F6E</h2>
      <button type="button" class="display-close" aria-label="\u5173\u95ED\u753B\u8D28\u8BBE\u7F6E" autofocus>\xD7</button>
    </div>
    <div class="display-options">
      <fieldset class="display-presets">
        <legend>\u753B\u8D28\u9884\u8BBE <span class="display-custom" hidden>\u5DF2\u5FAE\u8C03</span></legend>
        ${Object.entries(iu).map(([m,{label:x,detail:p}])=>`
            <label class="display-preset">
              <input type="radio" name="display-tier" value="${m}" />
              <span class="display-preset-mark" aria-hidden="true"></span>
              <b>${x}</b><span class="display-detail">${p}</span>
            </label>`).join("")}
      </fieldset>
      <fieldset class="display-effects">
        <legend>\u7279\u6548</legend>
        ${ta.map(([m,x])=>`
            <label class="display-effect">
              <span>${x}</span>
              <input type="checkbox" role="switch" name="${m}" />
              <span class="display-switch" aria-hidden="true"></span>
            </label>`).join("")}
      </fieldset>
    </div>
    <p id="display-settings-note">\u51FA\u62DB\u8303\u56F4\u3001\u5F39\u9053\u548C\u547D\u4E2D\u63D0\u793A\u59CB\u7EC8\u53EF\u89C1\u3002</p>
  `;let l=o.querySelectorAll(".display-preset input"),a=o.querySelectorAll(".display-effect input"),c=o.querySelector(".display-custom");function h(){let m=e(s),x={...m,...r};for(let p of l)p.checked=p.value===x.tier;for(let p of a)p.checked=x[p.name];c.hidden=ta.every(([p])=>m[p]===x[p]),i(x)}function d(){try{localStorage.setItem(Gd,JSON.stringify({tier:s,effects:r}))}catch{}h()}for(let m of l)m.addEventListener("click",()=>{s=m.value,r={},d()});for(let m of a)m.addEventListener("change",()=>{let x=m.name;m.checked===e(s)[x]?delete r[x]:r[x]=m.checked,d()});o.querySelector(".display-close").addEventListener("click",()=>o.close());let f=m=>{if(m.target!==o)return!1;let{left:x,right:p,top:g,bottom:y}=o.getBoundingClientRect(),{clientX:w,clientY:v}=m;return w<x||w>p||v<g||v>y},u=!1;return o.addEventListener("pointerdown",m=>{u=f(m)}),o.addEventListener("click",m=>{u&&f(m)&&o.close(),u=!1}),o.addEventListener("keydown",m=>m.stopPropagation()),t.addEventListener("change",h),document.body.append(o),h(),{open(){o.open||o.showModal()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var b0=0,zu=1,S0=2;var mr=1,w0=2,mo=3,Bi=0,On=1,Pe=2,zi=0,Vi=1,si=2,Vu=3,Gu=4,T0=5;var gr=100,A0=101,E0=102,C0=103,R0=104,I0=200,P0=201,L0=202,D0=203,Hu=204,Wu=205,U0=206,N0=207,F0=208,O0=209,k0=210,B0=211,z0=212,V0=213,G0=214,Xl=0,ql=1,Yl=2,eo=3,Zl=4,$l=5,Jl=6,Kl=7,Xu=0,H0=1,W0=2,Mi=0,qu=1,Yu=2,Zu=3,$u=4,Ju=5,Ku=6,ju=7;var Qu=300,Fs=301,xr=302,Ec=303,Cc=304,Va=306,jl=1e3,Li=1001,Ql=1002,fn=1003,X0=1004;var Ga=1005;var mn=1006,Rc=1007;var Os=1008;var Gn=1009,tf=1010,ef=1011,go=1012,Ic=1013,bi=1014,ui=1015,Si=1016,Pc=1017,Lc=1018,xo=1020,nf=35902,sf=35899,rf=1021,of=1022,fi=1023,Ui=1026,ks=1027,Dc=1028,Uc=1029,Bs=1030,Nc=1031;var Fc=1033,Ha=33776,Wa=33777,Xa=33778,qa=33779,Oc=35840,kc=35841,Bc=35842,zc=35843,Vc=36196,Gc=37492,Hc=37496,Wc=37488,Xc=37489,Ya=37490,qc=37491,Yc=37808,Zc=37809,$c=37810,Jc=37811,Kc=37812,jc=37813,Qc=37814,th=37815,eh=37816,nh=37817,ih=37818,sh=37819,rh=37820,oh=37821,ah=36492,lh=36494,ch=36495,hh=36283,uh=36284,Za=36285,fh=36286;var fa=2300,tc=2301,Hl=2302,Cu=2303,Ru=2400,Iu=2401,Pu=2402;var q0=3200;var dh=0,Y0=1,rs="",pn="srgb",da="srgb-linear",pa="linear",Te="srgb";var Wl=7680;var Z0=519,$0=512,J0=513,K0=514,ph=515,j0=516,Q0=517,mh=518,tp=519,ep=35044,wi=35048;var af="300 es",_i=2e3,no=2001;function Vg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function np(){let i=ma("canvas");return i.style.display="block",i}var Wd={},io=null;function lf(...i){let t="THREE."+i.shift();io?io("log",t,...i):console.log(t,...i)}function ip(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=ip(i);let t="THREE."+i.shift();if(io)io("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=ip(i);let t="THREE."+i.shift();if(io)io("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function hr(...i){let t=i.join(" ");t in Wd||(Wd[t]=!0,ee(...i))}function sp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rp={[Xl]:ql,[Yl]:Jl,[Zl]:Kl,[eo]:$l,[ql]:Xl,[Jl]:Yl,[Kl]:Zl,[$l]:eo},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,la=Math.PI/180,so=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function cf(i,t){return(i%t+t)%t}function Hg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wg(i,t,e){return i!==t?(e-i)/(t-i):0}function ca(i,t,e){return(1-e)*i+e*t}function Xg(i,t,e,n){return ca(i,t,1-Math.exp(-e*n))}function qg(i,t=1){return t-Math.abs(cf(i,t*2)-t)}function Yg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $g(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jg(i,t){return i+Math.random()*(t-i)}function Kg(i){return i*(.5-Math.random())}function jg(i){i!==void 0&&(Xd=i);let t=Xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qg(i){return i*la}function t1(i){return i*so}function e1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function n1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function i1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function s1(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*d,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*d,l*c);break;case"ZXZ":i.set(a*d,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*m,a*u,l*c);break;case"YXY":i.set(a*u,l*h,a*m,l*c);break;case"ZYZ":i.set(a*m,a*u,l*h,l*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var _o={DEG2RAD:la,RAD2DEG:so,generateUUID:_r,clamp:he,euclideanModulo:cf,mapLinear:Hg,inverseLerp:Wg,lerp:ca,damp:Xg,pingpong:qg,smoothstep:Yg,smootherstep:Zg,randInt:$g,randFloat:Jg,randFloatSpread:Kg,seededRandom:jg,degToRad:Qg,radToDeg:t1,isPowerOfTwo:e1,ceilPowerOfTwo:n1,floorPowerOfTwo:i1,setQuaternionFromProperEuler:s1,normalize:Un,denormalize:Qr},Tt=class i{static{i.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||a!==f||c!==u||h!==m){let p=a*f+c*u+h*m+d*x;p<0&&(f=-f,u=-u,m=-m,x=-x,p=-p);let g=1-l;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,l=Math.sin(l*y)/w,a=a*g+f*l,c=c*g+u*l,h=h*g+m*l,d=d*g+x*l}else{a=a*g+f*l,c=c*g+u*l,h=h*g+m*l,d=d*g+x*l;let y=1/Math.sqrt(a*a+c*c+h*h+d*d);a*=y,c*=y,h*=y,d*=y}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=l*m+h*d+a*u-c*f,t[e+1]=a*m+h*f+c*d-l*u,t[e+2]=c*m+h*u+l*f-a*d,t[e+3]=h*m-l*d-a*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),d=l(r/2),f=a(n/2),u=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],d=e[10],f=n+l+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-a)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>l&&n>d){let u=2*Math.sqrt(1+n-l-d);this._w=(h-a)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(l>d){let u=2*Math.sqrt(1+l-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+d-n-l);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(a+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{static{i.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),d=2*(r*n-o*e);return this.x=e+a*c+o*d-l*h,this.y=n+a*h+l*c-r*d,this.z=s+a*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new z,qd=new gn,se=class i{static{i.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],y=s[1],w=s[4],v=s[7],S=s[2],b=s[5],T=s[8];return r[0]=o*x+l*y+a*S,r[3]=o*p+l*w+a*b,r[6]=o*g+l*v+a*T,r[1]=c*x+h*y+d*S,r[4]=c*p+h*w+d*b,r[7]=c*g+h*v+d*T,r[2]=f*x+u*y+m*S,r[5]=f*p+u*w+m*b,r[8]=f*g+u*v+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],d=h*o-l*c,f=l*a-h*r,u=c*r-o*a,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*a)*x,t[5]=(s*r-l*e)*x,t[6]=u*x,t[7]=(n*a-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new se,Yd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){let i={enabled:!0,workingColorSpace:da,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[da]:{primaries:t,whitePoint:n,transfer:pa,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var de=r1();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Br,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Br===void 0&&(Br=ma("canvas")),Br.width=t.width,Br.height=t.height;let s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Br}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o1=0,ro=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ou(s[o].image)):r.push(ou(s[o]))}else r=ou(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ou(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var a1=0,au=new z,Nn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=mn,o=Os,l=fi,a=Gn,c=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=_r(),this.name="",this.source=new ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jl:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case Ql:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jl:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case Ql:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Qu;Nn.DEFAULT_ANISOTROPY=1;var We=class i{static{i.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],d=a[8],f=a[1],u=a[5],m=a[9],x=a[2],p=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(u+1)/2,S=(g+1)/2,b=(h+f)/4,T=(d+x)/4,_=(m+p)/4;return w>v&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=T/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s={width:t,height:e,depth:n.depth},r=new Nn(s),o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ro(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends Nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ce=class i{static{i.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,d,f,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,d,f,u,m,x,p)}set(t,e,n,s,r,o,l,a,c,h,d,f,u,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=l*h,x=l*d;e[0]=a*h,e[4]=-a*d,e[8]=c,e[1]=u+m*c,e[5]=f-x*c,e[9]=-l*a,e[2]=x-f*c,e[6]=m+u*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,u=a*d,m=c*h,x=c*d;e[0]=f+x*l,e[4]=m*l-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-l,e[2]=u*l-m,e[6]=x+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,u=a*d,m=c*h,x=c*d;e[0]=f-x*l,e[4]=-o*d,e[8]=m+u*l,e[1]=u+m*l,e[5]=o*h,e[9]=x-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=l*h,x=l*d;e[0]=a*h,e[4]=m*c-u,e[8]=f*c+x,e[1]=a*d,e[5]=x*c+f,e[9]=u*c-m,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,u=o*c,m=l*a,x=l*c;e[0]=a*h,e[4]=x-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*a,u=o*c,m=l*a,x=l*c;e[0]=a*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=l*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(l1,t,c1)}lookAt(t,e,n){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ss.crossVectors(n,Kn),Ss.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ss.crossVectors(n,Kn)),Ss.normalize(),Ml.crossVectors(Kn,Ss),s[0]=Ss.x,s[4]=Ml.x,s[8]=Kn.x,s[1]=Ss.y,s[5]=Ml.y,s[9]=Kn.y,s[2]=Ss.z,s[6]=Ml.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],y=n[3],w=n[7],v=n[11],S=n[15],b=s[0],T=s[4],_=s[8],A=s[12],R=s[1],D=s[5],G=s[9],q=s[13],N=s[2],X=s[6],J=s[10],H=s[14],Z=s[3],k=s[7],P=s[11],F=s[15];return r[0]=o*b+l*R+a*N+c*Z,r[4]=o*T+l*D+a*X+c*k,r[8]=o*_+l*G+a*J+c*P,r[12]=o*A+l*q+a*H+c*F,r[1]=h*b+d*R+f*N+u*Z,r[5]=h*T+d*D+f*X+u*k,r[9]=h*_+d*G+f*J+u*P,r[13]=h*A+d*q+f*H+u*F,r[2]=m*b+x*R+p*N+g*Z,r[6]=m*T+x*D+p*X+g*k,r[10]=m*_+x*G+p*J+g*P,r[14]=m*A+x*q+p*H+g*F,r[3]=y*b+w*R+v*N+S*Z,r[7]=y*T+w*D+v*X+S*k,r[11]=y*_+w*G+v*J+S*P,r[15]=y*A+w*q+v*H+S*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],x=t[7],p=t[11],g=t[15],y=a*u-c*f,w=l*u-c*d,v=l*f-a*d,S=o*u-c*h,b=o*f-a*h,T=o*d-l*h;return e*(x*y-p*w+g*v)-n*(m*y-p*S+g*b)+s*(m*w-x*S+g*T)-r*(m*v-x*b+p*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],x=t[13],p=t[14],g=t[15],y=e*l-n*o,w=e*a-s*o,v=e*c-r*o,S=n*a-s*l,b=n*c-r*l,T=s*c-r*a,_=h*x-d*m,A=h*p-f*m,R=h*g-u*m,D=d*p-f*x,G=d*g-u*x,q=f*g-u*p,N=y*q-w*G+v*D+S*R-b*A+T*_;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return t[0]=(l*q-a*G+c*D)*X,t[1]=(s*G-n*q-r*D)*X,t[2]=(x*T-p*b+g*S)*X,t[3]=(f*b-d*T-u*S)*X,t[4]=(a*R-o*q-c*A)*X,t[5]=(e*q-s*R+r*A)*X,t[6]=(p*v-m*T-g*w)*X,t[7]=(h*T-f*v+u*w)*X,t[8]=(o*G-l*R+c*_)*X,t[9]=(n*R-e*G-r*_)*X,t[10]=(m*b-x*v+g*y)*X,t[11]=(d*v-h*b-u*y)*X,t[12]=(l*A-o*D-a*_)*X,t[13]=(e*D-n*A+s*_)*X,t[14]=(x*w-m*S-p*y)*X,t[15]=(h*S-d*w+f*y)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,d=l+l,f=r*c,u=r*h,m=r*d,x=o*h,p=o*d,g=l*d,y=a*c,w=a*h,v=a*d,S=n.x,b=n.y,T=n.z;return s[0]=(1-(x+g))*S,s[1]=(u+v)*S,s[2]=(m-w)*S,s[3]=0,s[4]=(u-v)*b,s[5]=(1-(f+g))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(m+w)*T,s[9]=(p-y)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=zr.set(s[0],s[1],s[2]).length(),l=zr.set(s[4],s[5],s[6]).length(),a=zr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/l,d=1/a;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=d,mi.elements[9]*=d,mi.elements[10]*=d,e.setFromRotationMatrix(mi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=_i,a=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),m,x;if(a)m=r/(o-r),x=o*r/(o-r);else if(l===_i)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===no)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=_i,a=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s),m,x;if(a)m=1/(o-r),x=o/(o-r);else if(l===_i)m=-2/(o-r),x=-(o+r)/(o-r);else if(l===no)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zr=new z,mi=new Ce,l1=new z(0,0,0),c1=new z(1,1,1),Ss=new z,Ml=new z,Kn=new z,$d=new Ce,Jd=new gn,ss=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ss.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},h1=0,Kd=new z,Vr=new gn,ji=new Ce,bl=new z,ea=new z,u1=new z,f1=new gn,jd=new z(1,0,0),Qd=new z(0,1,0),t0=new z(0,0,1),e0={type:"added"},d1={type:"removed"},Gr={type:"childadded",child:null},lu={type:"childremoved",child:null},Re=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new ss,n=new gn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ce},normalMatrix:{value:new se}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(t,e){return Vr.setFromAxisAngle(t,e),this.quaternion.premultiply(Vr),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(t0,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(t0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bl.copy(t):bl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(ea,bl,this.up):ji.lookAt(bl,ea,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(ji),this.quaternion.premultiply(Vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(e0),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d1),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(e0),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,t,u1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ea,f1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let d=a[c];r(t.shapes,d)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new z(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pe=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},p1={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(p1)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ws={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function cu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=cf(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cu(o,r,t+1/3),this.g=cu(o,r,t),this.b=cu(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=op[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=to(t.r),this.g=to(t.g),this.b=to(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return de.workingToColorSpace(An.copy(this),t),Math.round(he(An.r*255,0,255))*65536+Math.round(he(An.g*255,0,255))*256+Math.round(he(An.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let d=o-l;switch(c=h<=.5?d/(o+l):d/(2-o-l),o){case n:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-n)/d+2;break;case r:a=(n-s)/d+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=pn){de.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ws),this.setHSL(ws.h+t,ws.s+e,ws.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ws),t.getHSL(Sl);let n=ca(ws.h,Sl.h,e),s=ca(ws.s,Sl.s,e),r=ca(ws.l,Sl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Nt;Nt.NAMES=op;var xa=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new z,Qi=new z,hu=new z,ts=new z,Hr=new z,Wr=new z,n0=new z,uu=new z,fu=new z,du=new z,pu=new We,mu=new We,gu=new We,Cs=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),Qi.subVectors(n,e),hu.subVectors(t,e);let o=gi.dot(gi),l=gi.dot(Qi),a=gi.dot(hu),c=Qi.dot(Qi),h=Qi.dot(hu),d=o*c-l*l;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*a-l*h)*f,m=(o*h-l*a)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,ts)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,ts.x),a.addScaledVector(o,ts.y),a.addScaledVector(l,ts.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(t,e),mu.fromBufferAttribute(t,n),gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(pu,r.x),o.addScaledVector(mu,r.y),o.addScaledVector(gu,r.z),o}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),Qi.subVectors(t,e),gi.cross(Qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),gi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Hr.subVectors(s,n),Wr.subVectors(r,n),uu.subVectors(t,n);let a=Hr.dot(uu),c=Wr.dot(uu);if(a<=0&&c<=0)return e.copy(n);fu.subVectors(t,s);let h=Hr.dot(fu),d=Wr.dot(fu);if(h>=0&&d<=h)return e.copy(s);let f=a*d-h*c;if(f<=0&&a>=0&&h<=0)return o=a/(a-h),e.copy(n).addScaledVector(Hr,o);du.subVectors(t,r);let u=Hr.dot(du),m=Wr.dot(du);if(m>=0&&u<=m)return e.copy(r);let x=u*c-a*m;if(x<=0&&c>=0&&m<=0)return l=c/(c-m),e.copy(n).addScaledVector(Wr,l);let p=h*m-u*d;if(p<=0&&d-h>=0&&u-m>=0)return n0.subVectors(r,s),l=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(n0,l);let g=1/(p+x+f);return o=x*g,l=f*g,e.copy(n).addScaledVector(Hr,o).addScaledVector(Wr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wl.copy(n.boundingBox)),wl.applyMatrix4(t.matrixWorld),this.union(wl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),Tl.subVectors(this.max,na),Xr.subVectors(t.a,na),qr.subVectors(t.b,na),Yr.subVectors(t.c,na),Ts.subVectors(qr,Xr),As.subVectors(Yr,qr),or.subVectors(Xr,Yr);let e=[0,-Ts.z,Ts.y,0,-As.z,As.y,0,-or.z,or.y,Ts.z,0,-Ts.x,As.z,0,-As.x,or.z,0,-or.x,-Ts.y,Ts.x,0,-As.y,As.x,0,-or.y,or.x,0];return!xu(e,Xr,qr,Yr,Tl)||(e=[1,0,0,0,1,0,0,0,1],!xu(e,Xr,qr,Yr,Tl))?!1:(Al.crossVectors(Ts,As),e=[Al.x,Al.y,Al.z],xu(e,Xr,qr,Yr,Tl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new z,new z,new z,new z,new z,new z,new z,new z],xi=new z,wl=new Fi,Xr=new z,qr=new z,Yr=new z,Ts=new z,As=new z,or=new z,na=new z,Tl=new z,Al=new z,ar=new z;function xu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ar.fromArray(i,r);let l=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),a=t.dot(ar),c=e.dot(ar),h=n.dot(ar);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var rn=new z,El=new Tt,m1=0,Ne=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ep,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)El.fromBufferAttribute(this,e),El.applyMatrix3(t),this.setXY(e,El.x,El.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix3(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyMatrix4(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.applyNormalMatrix(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rn.fromBufferAttribute(this,e),rn.transformDirection(t),this.setXYZ(e,rn.x,rn.y,rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Un(e,this.array),n=Un(n,this.array),s=Un(s,this.array),r=Un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var _a=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ya=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},g1=new Fi,ia=new z,_u=new z,Rs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):g1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);let e=ia.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_u.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(_u)),this.expandByPoint(ia.copy(t.center).sub(_u))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},x1=0,hi=new Ce,yu=new Re,Zr=new z,jn=new Fi,sa=new Fi,un=new z,ve=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vg(t)?ya:_a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return yu.lookAt(t),yu.updateMatrix(),this.applyMatrix4(yu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];sa.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(jn.min,sa.min),jn.expandByPoint(un),un.addVectors(jn.max,sa.max),jn.expandByPoint(un)):(jn.expandByPoint(sa.min),jn.expandByPoint(sa.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)un.fromBufferAttribute(l,c),a&&(Zr.fromBufferAttribute(t,c),un.add(Zr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[];for(let _=0;_<n.count;_++)l[_]=new z,a[_]=new z;let c=new z,h=new z,d=new z,f=new Tt,u=new Tt,m=new Tt,x=new z,p=new z;function g(_,A,R){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,R),f.fromBufferAttribute(r,_),u.fromBufferAttribute(r,A),m.fromBufferAttribute(r,R),h.sub(c),d.sub(c),u.sub(f),m.sub(f);let D=1/(u.x*m.y-m.x*u.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(D),p.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(D),l[_].add(x),l[A].add(x),l[R].add(x),a[_].add(p),a[A].add(p),a[R].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let _=0,A=y.length;_<A;++_){let R=y[_],D=R.start,G=R.count;for(let q=D,N=D+G;q<N;q+=3)g(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let w=new z,v=new z,S=new z,b=new z;function T(_){S.fromBufferAttribute(s,_),b.copy(S);let A=l[_];w.copy(A),w.sub(S.multiplyScalar(S.dot(A))).normalize(),v.crossVectors(b,A);let D=v.dot(a[_])<0?-1:1;o.setXYZW(_,w.x,w.y,w.z,D)}for(let _=0,A=y.length;_<A;++_){let R=y[_],D=R.start,G=R.count;for(let q=D,N=D+G;q<N;q+=3)T(t.getX(q+0)),T(t.getX(q+1)),T(t.getX(q+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,l=new z,a=new z,c=new z,h=new z,d=new z;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),l.add(h),a.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,d=l.normalized,f=new c.constructor(a.length*h),u=0,m=0;for(let x=0,p=a.length;x<p;x++){l.isInterleavedBufferAttribute?u=a[x]*l.data.stride+l.offset:u=a[x]*h;for(let g=0;g<h;g++)f[m++]=c[u++]}return new Ne(f,h,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,n);a.push(u)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vu=new z,_1=new z,y1=new se,Qn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vu.subVectors(n,e).cross(_1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||y1.getNormalMatrix(t),s=this.coplanarPoint(vu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},v1=0,Is=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Vi,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Wu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new z,Mu=new z,Cl=new z,Rl=new z,va=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mu.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Rl.copy(this.origin).sub(Mu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),l=Rl.dot(this.direction),a=-Rl.dot(Cl),c=Rl.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*a-l,f=o*l-a,m=r*h,d>=0)if(f>=-m)if(f<=m){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*l)+f*(o*d+f+2*a)+c}else f=r,d=Math.max(0,-(o*f+l)),u=-d*d+f*(f+2*a)+c;else f=-r,d=Math.max(0,-(o*f+l)),u=-d*d+f*(f+2*a)+c;else f<=-m?(d=Math.max(0,-(-o*r+l)),f=d>0?-r:Math.min(Math.max(-r,-a),r),u=-d*d+f*(f+2*a)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-a),r),u=f*(f+2*a)+c):(d=Math.max(0,-(o*r+l)),f=d>0?r:Math.min(Math.max(-r,-a),r),u=-d*d+f*(f+2*a)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+l)),u=-d*d+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mu).addScaledVector(Cl,f),u}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(t.min.z-f.z)*d,a=(t.max.z-f.z)*d):(l=(t.max.z-f.z)*d,a=(t.min.z-f.z)*d),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,y=n.y-o.y,w=n.z-o.z,v=Math.abs(a),S=Math.abs(c),b=Math.abs(h),T,_,A,R,D,G,q,N,X,J,H,Z;if(v>=S&&v>=b?(A=a,G=d,X=m,Z=g,a>=0?(T=c,_=h,R=f,D=u,q=x,N=p,J=y,H=w):(T=h,_=c,R=u,D=f,q=p,N=x,J=w,H=y)):S>=b?(A=c,G=f,X=x,Z=y,c>=0?(T=h,_=a,R=u,D=d,q=p,N=m,J=w,H=g):(T=a,_=h,R=d,D=u,q=m,N=p,J=g,H=w)):(A=h,G=u,X=p,Z=w,h>=0?(T=a,_=c,R=d,D=f,q=m,N=x,J=g,H=y):(T=c,_=a,R=f,D=d,q=x,N=m,J=y,H=g)),A===0)return null;let k=T/A,P=_/A,F=1/A,B=R-k*G,tt=D-P*G,Mt=q-k*X,gt=N-P*X,pt=J-k*Z,W=H-P*Z,L=pt*gt-W*Mt,$=B*W-tt*pt,lt=Mt*tt-gt*B;if(s){if(L<0||$<0||lt<0)return null}else if((L<0||$<0||lt<0)&&(L>0||$>0||lt>0))return null;let dt=L+$+lt;if(dt===0)return null;let bt=F*(L*G+$*X+lt*Z);return(dt>0?bt<0:bt>0)?null:this.at(bt/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=Xu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},i0=new Ce,lr=new va,Il=new Rs,s0=new z,Pl=new z,Ll=new z,Dl=new z,bu=new z,Ul=new z,r0=new z,Nl=new z,fe=class extends Re{constructor(t=new ve,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){Ul.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],d=r[a];h!==0&&(bu.fromBufferAttribute(d,t),o?Ul.addScaledVector(bu,h):Ul.addScaledVector(bu.sub(e),h))}e.add(Ul)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),lr.copy(t.ray).recast(t.near),!(Il.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Il,s0)===null||lr.origin.distanceToSquared(s0)>(t.far-t.near)**2))&&(i0.copy(r).invert(),lr.copy(t.ray).applyMatrix4(i0),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,S=w;v<S;v+=3){let b=l.getX(v),T=l.getX(v+1),_=l.getX(v+2);s=Fl(this,g,t,n,c,h,d,b,T,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let y=l.getX(p),w=l.getX(p+1),v=l.getX(p+2);s=Fl(this,o,t,n,c,h,d,y,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,S=w;v<S;v+=3){let b=v,T=v+1,_=v+2;s=Fl(this,g,t,n,c,h,d,b,T,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let y=p,w=p+1,v=p+2;s=Fl(this,o,t,n,c,h,d,y,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function M1(i,t,e,n,s,r,o,l){let a;if(t.side===On?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Bi,l),a===null)return null;Nl.copy(l),Nl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nl);return c<e.near||c>e.far?null:{distance:c,point:Nl.clone(),object:i}}function Fl(i,t,e,n,s,r,o,l,a,c){i.getVertexPosition(l,Pl),i.getVertexPosition(a,Ll),i.getVertexPosition(c,Dl);let h=M1(i,t,e,n,Pl,Ll,Dl,r0);if(h){let d=new z;Cs.getBarycoord(r0,Pl,Ll,Dl,d),s&&(h.uv=Cs.getInterpolatedAttribute(s,l,a,c,d,new Tt)),r&&(h.uv1=Cs.getInterpolatedAttribute(r,l,a,c,d,new Tt)),o&&(h.normal=Cs.getInterpolatedAttribute(o,l,a,c,d,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new z,materialIndex:0};Cs.getNormal(Pl,Ll,Dl,f.normal),h.face=f,h.barycoord=d}return h}var Ma=class extends Nn{constructor(t=null,e=1,n=1,s,r,o,l,a,c=fn,h=fn,d,f){super(null,o,l,a,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lo=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new Ce,o0=new Ce,Ol=[],a0=new Fi,b1=new Ce,ra=new fe,oa=new Rs,ti=class extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),a0.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(a0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$r),oa.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),t.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),o0.multiplyMatrices(n,$r),ra.matrixWorld=o0,ra.raycast(t,Ol);for(let o=0,l=Ol.length;o<l;o++){let a=Ol[o];a.instanceId=r,a.object=this,e.push(a)}Ol.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ma(new Float32Array(s*this.count),s,this.count,Dc,ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cr=new Rs,S1=new Tt(.5,.5),kl=new z,co=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,o=new Qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],x=r[9],p=r[10],g=r[11],y=r[12],w=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,g-m,S-y).normalize(),s[1].setComponents(c+o,u+h,g+m,S+y).normalize(),s[2].setComponents(c+l,u+d,g+x,S+w).normalize(),s[3].setComponents(c-l,u-d,g-x,S-w).normalize(),n)s[4].setComponents(a,f,p,v).normalize(),s[5].setComponents(c-a,u-f,g-p,S-v).normalize();else if(s[4].setComponents(c-a,u-f,g-p,S-v).normalize(),e===_i)s[5].setComponents(c+a,u+f,g+p,S+v).normalize();else if(e===no)s[5].setComponents(a,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=S1.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(kl.x=s.normal.x>0?t.max.x:t.min.x,kl.y=s.normal.y>0?t.max.y:t.min.y,kl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ba=class extends Nn{constructor(t=[],e=Fs,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ur=class extends Nn{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ps=class extends Nn{constructor(t,e,n=bi,s,r,o,l=fn,a=fn,c,h=Ui,d=1){if(h!==Ui&&h!==ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sc=class extends Ps{constructor(t,e=bi,n=Fs,s,r,o=fn,l=fn,a,c=Ui){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sa=class extends Nn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2));function m(x,p,g,y,w,v,S,b,T,_,A){let R=v/T,D=S/_,G=v/2,q=S/2,N=b/2,X=T+1,J=_+1,H=0,Z=0,k=new z;for(let P=0;P<J;P++){let F=P*D-q;for(let B=0;B<X;B++){let tt=B*R-G;k[x]=tt*y,k[p]=F*w,k[g]=N,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[g]=b>0?1:-1,h.push(k.x,k.y,k.z),d.push(B/T),d.push(1-P/_),H+=1}}for(let P=0;P<_;P++)for(let F=0;F<T;F++){let B=f+F+X*P,tt=f+F+X*(P+1),Mt=f+(F+1)+X*(P+1),gt=f+(F+1)+X*P;a.push(B,tt,gt),a.push(tt,Mt,gt),Z+=6}l.addGroup(u,Z,A),u+=Z,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wa=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new z,h=new Tt;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=n+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xn=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,x=[],p=n/2,g=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new jt(d,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(u,2));function y(){let v=new z,S=new z,b=0,T=(e-t)/n;for(let _=0;_<=r;_++){let A=[],R=_/r,D=R*(e-t)+t;for(let G=0;G<=s;G++){let q=G/s,N=q*a+l,X=Math.sin(N),J=Math.cos(N);S.x=D*X,S.y=-R*n+p,S.z=D*J,d.push(S.x,S.y,S.z),v.set(X,T,J).normalize(),f.push(v.x,v.y,v.z),u.push(q,1-R),A.push(m++)}x.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let R=x[A][_],D=x[A+1][_],G=x[A+1][_+1],q=x[A][_+1];(t>0||A!==0)&&(h.push(R,D,q),b+=3),(e>0||A!==r-1)&&(h.push(D,G,q),b+=3)}c.addGroup(g,b,0),g+=b}function w(v){let S=m,b=new Tt,T=new z,_=0,A=v===!0?t:e,R=v===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*R,0),f.push(0,R,0),u.push(.5,.5),m++;let D=m;for(let G=0;G<=s;G++){let N=G/s*a+l,X=Math.cos(N),J=Math.sin(N);T.x=A*J,T.y=p*R,T.z=A*X,d.push(T.x,T.y,T.z),f.push(0,R,0),b.x=X*.5+.5,b.y=J*.5*R+.5,u.push(b.x,b.y),m++}for(let G=0;G<s;G++){let q=S+G,N=D+G;v===!0?h.push(N,N+1,q):h.push(N+1,N,q),_+=3}c.addGroup(g,_,v===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ta=class i extends xn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ho=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let w=new z,v=new z,S=new z;for(let b=0;b<e.length;b+=3)u(e[b+0],w),u(e[b+1],v),u(e[b+2],S),a(w,v,S,y)}function a(y,w,v,S){let b=S+1,T=[];for(let _=0;_<=b;_++){T[_]=[];let A=y.clone().lerp(v,_/b),R=w.clone().lerp(v,_/b),D=b-_;for(let G=0;G<=D;G++)G===0&&_===b?T[_][G]=A:T[_][G]=A.clone().lerp(R,G/D)}for(let _=0;_<b;_++)for(let A=0;A<2*(b-_)-1;A++){let R=Math.floor(A/2);A%2===0?(f(T[_][R+1]),f(T[_+1][R]),f(T[_][R])):(f(T[_][R+1]),f(T[_+1][R+1]),f(T[_+1][R]))}}function c(y){let w=new z;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let y=new z;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=p(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(v,1-S)}m(),d()}function d(){for(let y=0;y<o.length;y+=6){let w=o[y+0],v=o[y+2],S=o[y+4],b=Math.max(w,v,S),T=Math.min(w,v,S);b>.9&&T<.1&&(w<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,w){let v=y*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function m(){let y=new z,w=new z,v=new z,S=new z,b=new Tt,T=new Tt,_=new Tt;for(let A=0,R=0;A<r.length;A+=9,R+=6){y.set(r[A+0],r[A+1],r[A+2]),w.set(r[A+3],r[A+4],r[A+5]),v.set(r[A+6],r[A+7],r[A+8]),b.set(o[R+0],o[R+1]),T.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),S.copy(y).add(w).add(v).divideScalar(3);let D=p(S);x(b,R+0,y,D),x(T,R+2,w,D),x(_,R+4,v,D)}}function x(y,w,v,S){S<0&&y.x===1&&(o[w]=y.x-1),v.x===0&&v.z===0&&(o[w]=S/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Tt:new z);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],l=new z,a=new Ce;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),l.crossVectors(s[u-1],s[u]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(he(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(a.makeRotationAxis(l,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(he(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(a.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},uo=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=a-this.aX,u=c-this.aY;a=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends uo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function hf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,d){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,u=(l-o)/h-(a-o)/(h+d)+(a-l)/d;f*=h,u*=h,s(o,l,f,u)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var l0=new z,c0=new z,Su=new hf,wu=new hf,Tu=new hf,oc=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(c0.subVectors(s[0],s[1]).add(s[0]),c=c0);let d=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(l0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=l0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Su.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,x,p),wu.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,x,p),Tu.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),wu.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Tu.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Su.calc(a),wu.calc(a),Tu.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function h0(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function w1(i,t){let e=1-i;return e*e*t}function T1(i,t){return 2*(1-i)*i*t}function A1(i,t){return i*i*t}function ha(i,t,e,n){return w1(i,t)+T1(i,e)+A1(i,n)}function E1(i,t){let e=1-i;return e*e*e*t}function C1(i,t){let e=1-i;return 3*e*e*i*t}function R1(i,t){return 3*(1-i)*i*i*t}function I1(i,t){return i*i*i*t}function ua(i,t,e,n,s){return E1(i,t)+C1(i,e)+R1(i,n)+I1(i,s)}var Aa=class extends ei{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ua(t,s.x,r.x,o.x,l.x),ua(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends ei{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ua(t,s.x,r.x,o.x,l.x),ua(t,s.y,r.y,o.y,l.y),ua(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends ei{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends ei{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends ei{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(t,s.x,r.x,o.x),ha(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends ei{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(t,s.x,r.x,o.x),ha(t,s.y,r.y,o.y),ha(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(h0(l,a.x,c.x,h.x,d.x),h0(l,a.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:oc,CubicBezierCurve:Aa,CubicBezierCurve3:ac,EllipseCurve:uo,LineCurve:Ea,LineCurve3:lc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:cc,SplineCurve:Ra}),hc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Lu[s.type]().fromJSON(s))}return this}},Ia=class extends hc{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ea(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ca(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new Aa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new uo(t,e,n,s,r,o,l,a);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yi=class extends Ia{constructor(t){super(t),this.uuid=_r(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ia().fromJSON(s))}return this}};function P1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ap(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=F1(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,d=a;for(let f=e;f<s;f+=e){let u=i[f],m=i[f+1];u<l&&(l=u),m<a&&(a=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-l,d-a),c=c!==0?32767/c:0}return Pa(r,o,e,l,a,c,0),o}function ap(i,t,e,n,s){let r;if(s===Y1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=u0(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=u0(o/n|0,i[o],i[o+1],r);return r&&fo(r,r.next)&&(Da(r),r=r.next),r}function fr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(fo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(Da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pa(i,t,e,n,s,r,o){if(!i)return;!o&&r&&V1(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?D1(i,n,s,r):L1(i)){t.push(a.i,i.i,c.i),Da(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=U1(fr(i),t),Pa(i,t,e,n,s,r,2)):o===2&&N1(i,t,e,n,s,r):Pa(fr(i),t,e,n,s,r,1);break}}}function L1(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(l,a,c),f=Math.max(s,r,o),u=Math.max(l,a,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&aa(s,l,r,a,o,c,m.x,m.y)&&Ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function D1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(l,a,c),m=Math.min(h,d,f),x=Math.max(l,a,c),p=Math.max(h,d,f),g=Du(u,m,t,e,n),y=Du(x,p,t,e,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=g&&v&&v.z<=y;){if(w.x>=u&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&aa(l,h,a,d,c,f,w.x,w.y)&&Ye(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&aa(l,h,a,d,c,f,v.x,v.y)&&Ye(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=g;){if(w.x>=u&&w.x<=x&&w.y>=m&&w.y<=p&&w!==s&&w!==o&&aa(l,h,a,d,c,f,w.x,w.y)&&Ye(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&aa(l,h,a,d,c,f,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function U1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!fo(n,s)&&cp(n,e,e.next,s)&&La(n,s)&&La(s,n)&&(t.push(n.i,e.i,s.i),Da(e),Da(e.next),e=i=s),e=e.next}while(e!==i);return fr(e)}function N1(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&W1(o,l)){let a=hp(o,l);o=fr(o,o.next),a=fr(a,a.next),Pa(o,t,e,n,s,r,0),Pa(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function F1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=ap(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(H1(c))}s.sort(O1);for(let r=0;r<s.length;r++)e=k1(s[r],e);return e}function O1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function k1(i,t){let e=B1(i,t);if(!e)return t;let n=hp(e,i);return fr(n,n.next),fr(e,e.next)}function B1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(fo(i,e))return e;do{if(fo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&lp(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);La(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&z1(o,e)))&&(o=e,h=d)}e=e.next}while(e!==l);return o}function z1(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function V1(i,t,e,n){let s=i;do s.z===0&&(s.z=Du(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,G1(s)}function G1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Du(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function H1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lp(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function aa(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&lp(i,t,e,n,s,r,o,l)}function W1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!X1(i,t)&&(La(i,t)&&La(t,i)&&q1(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||fo(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function fo(i,t){return i.x===t.x&&i.y===t.y}function cp(i,t,e,n){let s=zl(Ye(i,t,e)),r=zl(Ye(i,t,n)),o=zl(Ye(e,n,i)),l=zl(Ye(e,n,t));return!!(s!==r&&o!==l||s===0&&Bl(i,e,t)||r===0&&Bl(i,n,t)||o===0&&Bl(e,i,n)||l===0&&Bl(e,t,n))}function Bl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zl(i){return i>0?1:i<0?-1:0}function X1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function La(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function q1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hp(i,t){let e=Uu(i.i,i.x,i.y),n=Uu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function u0(i,t,e,n){let s=Uu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nu=class{static triangulate(t,e,n=2){return P1(t,e,n)}},Di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];f0(t),d0(n,t);let o=t.length;e.forEach(f0);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,d0(n,e[a]);let l=Nu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function f0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function d0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var dr=class i extends ve{constructor(t=new yi([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Z1,w,v=!1,S,b,T,_;if(g){w=g.getSpacedPoints(h),v=!0,f=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,nt),b=new z,T=new z,_=new z}f||(p=0,u=0,m=0,x=0);let A=l.extractPoints(c),R=A.shape,D=A.holes;if(!Di.isClockWise(R)){R=R.reverse();for(let nt=0,ht=D.length;nt<ht;nt++){let it=D[nt];Di.isClockWise(it)&&(D[nt]=it.reverse())}}function q(nt){let it=10000000000000001e-36,rt=nt[0];for(let xt=1;xt<=nt.length;xt++){let ut=xt%nt.length,O=nt[ut],U=O.x-rt.x,Y=O.y-rt.y,I=U*U+Y*Y,At=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(rt.x),Math.abs(rt.y)),Et=it*At*At;if(I<=Et){nt.splice(ut,1),xt--;continue}rt=O}}q(R),D.forEach(q);let N=D.length,X=R;for(let nt=0;nt<N;nt++){let ht=D[nt];R=R.concat(ht)}function J(nt,ht,it){return ht||ie("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ht,it)}let H=R.length;function Z(nt,ht,it){let rt,xt,ut,O=nt.x-ht.x,U=nt.y-ht.y,Y=it.x-nt.x,I=it.y-nt.y,At=O*O+U*U,Et=O*I-U*Y;if(Math.abs(Et)>Number.EPSILON){let E=Math.sqrt(At),M=Math.sqrt(Y*Y+I*I),V=ht.x-U/E,j=ht.y+O/E,et=it.x-I/M,_t=it.y+Y/M,vt=((et-V)*I-(_t-j)*Y)/(O*I-U*Y);rt=V+O*vt-nt.x,xt=j+U*vt-nt.y;let ft=rt*rt+xt*xt;if(ft<=2)return new Tt(rt,xt);ut=Math.sqrt(ft/2)}else{let E=!1;O>Number.EPSILON?Y>Number.EPSILON&&(E=!0):O<-Number.EPSILON?Y<-Number.EPSILON&&(E=!0):Math.sign(U)===Math.sign(I)&&(E=!0),E?(rt=-U,xt=O,ut=Math.sqrt(At)):(rt=O,xt=U,ut=Math.sqrt(At/2))}return new Tt(rt/ut,xt/ut)}let k=[];for(let nt=0,ht=X.length,it=ht-1,rt=nt+1;nt<ht;nt++,it++,rt++)it===ht&&(it=0),rt===ht&&(rt=0),k[nt]=Z(X[nt],X[it],X[rt]);let P=[],F,B=k.concat();for(let nt=0,ht=N;nt<ht;nt++){let it=D[nt];F=[];for(let rt=0,xt=it.length,ut=xt-1,O=rt+1;rt<xt;rt++,ut++,O++)ut===xt&&(ut=0),O===xt&&(O=0),F[rt]=Z(it[rt],it[ut],it[O]);P.push(F),B=B.concat(F)}let tt;if(p===0)tt=Di.triangulateShape(X,D);else{let nt=[],ht=[];for(let it=0;it<p;it++){let rt=it/p,xt=u*Math.cos(rt*Math.PI/2),ut=m*Math.sin(rt*Math.PI/2)+x;for(let O=0,U=X.length;O<U;O++){let Y=J(X[O],k[O],ut);$(Y.x,Y.y,-xt),rt===0&&nt.push(Y)}for(let O=0,U=N;O<U;O++){let Y=D[O];F=P[O];let I=[];for(let At=0,Et=Y.length;At<Et;At++){let E=J(Y[At],F[At],ut);$(E.x,E.y,-xt),rt===0&&I.push(E)}rt===0&&ht.push(I)}}tt=Di.triangulateShape(nt,ht)}let Mt=tt.length,gt=m+x;for(let nt=0;nt<H;nt++){let ht=f?J(R[nt],B[nt],gt):R[nt];v?(T.copy(S.normals[0]).multiplyScalar(ht.x),b.copy(S.binormals[0]).multiplyScalar(ht.y),_.copy(w[0]).add(T).add(b),$(_.x,_.y,_.z)):$(ht.x,ht.y,0)}for(let nt=1;nt<=h;nt++)for(let ht=0;ht<H;ht++){let it=f?J(R[ht],B[ht],gt):R[ht];v?(T.copy(S.normals[nt]).multiplyScalar(it.x),b.copy(S.binormals[nt]).multiplyScalar(it.y),_.copy(w[nt]).add(T).add(b),$(_.x,_.y,_.z)):$(it.x,it.y,d/h*nt)}for(let nt=p-1;nt>=0;nt--){let ht=nt/p,it=u*Math.cos(ht*Math.PI/2),rt=m*Math.sin(ht*Math.PI/2)+x;for(let xt=0,ut=X.length;xt<ut;xt++){let O=J(X[xt],k[xt],rt);$(O.x,O.y,d+it)}for(let xt=0,ut=D.length;xt<ut;xt++){let O=D[xt];F=P[xt];for(let U=0,Y=O.length;U<Y;U++){let I=J(O[U],F[U],rt);v?$(I.x,I.y+w[h-1].y,w[h-1].x+it):$(I.x,I.y,d+it)}}}pt(),W();function pt(){let nt=s.length/3;if(f){let ht=0,it=H*ht;for(let rt=0;rt<Mt;rt++){let xt=tt[rt];lt(xt[2]+it,xt[1]+it,xt[0]+it)}ht=h+p*2,it=H*ht;for(let rt=0;rt<Mt;rt++){let xt=tt[rt];lt(xt[0]+it,xt[1]+it,xt[2]+it)}}else{for(let ht=0;ht<Mt;ht++){let it=tt[ht];lt(it[2],it[1],it[0])}for(let ht=0;ht<Mt;ht++){let it=tt[ht];lt(it[0]+H*h,it[1]+H*h,it[2]+H*h)}}n.addGroup(nt,s.length/3-nt,0)}function W(){let nt=s.length/3,ht=0;L(X,ht),ht+=X.length;for(let it=0,rt=D.length;it<rt;it++){let xt=D[it];L(xt,ht),ht+=xt.length}n.addGroup(nt,s.length/3-nt,1)}function L(nt,ht){let it=nt.length;for(;--it>=0;){let rt=it,xt=it-1;xt<0&&(xt=nt.length-1);for(let ut=0,O=h+p*2;ut<O;ut++){let U=H*ut,Y=H*(ut+1),I=ht+rt+U,At=ht+xt+U,Et=ht+xt+Y,E=ht+rt+Y;dt(I,At,Et,E)}}}function $(nt,ht,it){a.push(nt),a.push(ht),a.push(it)}function lt(nt,ht,it){bt(nt),bt(ht),bt(it);let rt=s.length/3,xt=y.generateTopUV(n,s,rt-3,rt-2,rt-1);wt(xt[0]),wt(xt[1]),wt(xt[2])}function dt(nt,ht,it,rt){bt(nt),bt(ht),bt(rt),bt(ht),bt(it),bt(rt);let xt=s.length/3,ut=y.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);wt(ut[0]),wt(ut[1]),wt(ut[3]),wt(ut[1]),wt(ut[2]),wt(ut[3])}function bt(nt){s.push(a[nt*3+0]),s.push(a[nt*3+1]),s.push(a[nt*3+2])}function wt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return $1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Lu[s.type]().fromJSON(s)),new i(n,t.options)}},Z1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(l,a),new Tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Tt(o,1-a),new Tt(c,1-d),new Tt(f,1-m),new Tt(x,1-g)]:[new Tt(l,1-a),new Tt(h,1-d),new Tt(u,1-m),new Tt(p,1-g)]}};function $1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vi=class i extends ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fn=class i extends ho{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$e=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,d=t/l,f=e/a,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let y=g*f-o;for(let w=0;w<c;w++){let v=w*d-r;m.push(v,-y,0),x.push(0,0,1),p.push(w/l),p.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let w=y+c*g,v=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;u.push(w,v,b),u.push(v,S,b)}this.setIndex(u),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Oi=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],d=t,f=(e-t)/s,u=new z,m=new Tt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;u.x=d*Math.cos(g),u.y=d*Math.sin(g),a.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}d+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let y=g+p,w=y,v=y+n+1,S=y+n+2,b=y+1;l.push(w,v,b),l.push(v,S,b)}}this.setIndex(l),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ua=class i extends ve{constructor(t=new yi([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,m=f.holes;Di.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let y=m[p];Di.isClockWise(y)===!0&&(m[p]=y.reverse())}let x=Di.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let y=m[p];u=u.concat(y)}for(let p=0,g=u.length;p<g;p++){let y=u[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,g=x.length;p<g;p++){let y=x[p],w=y[0]+d,v=y[1]+d,S=y[2]+d;n.push(w,v,S),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return J1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function J1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var pr=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],d=new z,f=new z,u=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let y=[],w=g/n,v=o+w*l,S=t*Math.cos(v),b=Math.sqrt(t*t-S*S),T=0;g===0&&o===0?T=.5/e:g===n&&a===Math.PI&&(T=-.5/e);for(let _=0;_<=e;_++){let A=_/e,R=s+A*r;d.x=-b*Math.cos(R),d.y=S,d.z=b*Math.sin(R),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(A+T,1-w),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let w=h[g][y+1],v=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||o>0)&&u.push(w,v,b),(g!==n-1||a<Math.PI)&&u.push(v,S,b)}this.setIndex(u),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Na=class i extends ho{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ki=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],d=[],f=new z,u=new z,m=new z;for(let x=0;x<=n;x++){let p=o+x/n*l;for(let g=0;g<=s;g++){let y=g/s*r;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,y=(s+1)*(x-1)+p-1,w=(s+1)*(x-1)+p,v=(s+1)*x+p;a.push(g,y,v),a.push(y,w,v)}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(p0(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(p0(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=yr(i[e]);for(let s in n)t[s]=n[s]}return t}function p0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function K1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var up={clone:yr,merge:Cn},j1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=K1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new We().fromArray(s.value);break;case"m3":this.uniforms[n].value=new se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uc=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends Is{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fc=class extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Au(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Iu:r=t,l=2*e-n;break;case Pu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Iu:o=t,a=2*n-e;break;case Pu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,w=(-1-u)*p+(1.5+u)*x+.5*m,v=u*p-u*x;for(let S=0;S!==l;++S)r[S]=g*o[h+S]+y*o[c+S]+w*o[a+S]+v*o[d+S];return r}},mc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*d+o[a+f]*h;return r}},gc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends Ls{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==l;++p)r[p]=o[c+p]*x+o[a+p]*m;return r}let f=l*2,u=t-1;for(let m=0;m!==l;++m){let x=o[c+m],p=o[a+m],g=u*f+m*2,y=d[g],w=d[g+1],v=t*f+m*2,S=h[v],b=h[v+1],T=ex(n,e,y,S,s);r[m]=fp(T,x,w,b,p)}return r}};function fp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ex(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=fp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=tx(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jr(e,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Jr(t.times,Array),values:Jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Au(t.settings)&&(n.settings={inTangents:Jr(t.settings.inTangents,Array),outTangents:Jr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fa:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Hl:e=this.InterpolantFactoryMethodSmooth;break;case Cu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Hl;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Au(this.settings)&&(m0(this.settings.inTangents,t),m0(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){ie("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){ie("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Gg(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Hl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let d=l*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=e[d+m];if(x!==e[f+m]||x!==e[u+m]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let d=l*n,f=o*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Au(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function m0(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=tc;var Ds=class extends ii{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=fa;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};_c.prototype.ValueTypeName="color";var yc=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="number";var vc=class extends Ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)gn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Fa=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ii{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=fa;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends ii{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="vector";var bc=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new bc,Sc=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oa=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ka=class extends Oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eu=new Ce,g0=new z,x0=new z,wc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;g0.setFromMatrixPosition(t.matrixWorld),e.position.copy(g0),x0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(x0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===no||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Eu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vl=new z,Gl=new gn,Pi=new z,Ba=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vl,Gl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Gl,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Vl,Gl,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vl,Gl,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new z,_0=new Tt,y0=new Tt,zn=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Es.x,Es.y).multiplyScalar(-t/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-t/Es.z)}getViewSize(t,e){return this.getViewBounds(t,_0,y0),e.subVectors(y0,_0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ns=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fu=class extends wc{constructor(){super(new Ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends Oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Fu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Kr=-90,jr=1,Tc=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(Kr,jr,t,e);s.layers=this.layers,this.add(s);let r=new zn(Kr,jr,t,e);r.layers=this.layers,this.add(r);let o=new zn(Kr,jr,t,e);o.layers=this.layers,this.add(o);let l=new zn(Kr,jr,t,e);l.layers=this.layers,this.add(l);let a=new zn(Kr,jr,t,e);a.layers=this.layers,this.add(a);let c=new zn(Kr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===no)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ac=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ff="\\[\\]\\.:\\/",nx=new RegExp("["+ff+"]","g"),df="[^"+ff+"]",ix="[^"+ff.replace("\\.","")+"]",sx=/((?:WC+[\/:])*)/.source.replace("WC",df),rx=/(WCOD+)?/.source.replace("WCOD",ix),ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",df),ax=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",df),lx=new RegExp("^"+sx+rx+ox+ax+"$"),cx=["material","materials","bones","map"],Ou=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nx,"")}static parseTrackName(t){let e=lx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Ou;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sS=new Float32Array(1);var v0=new Ce,za=class{constructor(t,e,n=0,s=1/0){this.ray=new va(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return v0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(v0),this}intersectObject(t,e=!0,n=[]){return ku(t,this,n,e),n.sort(M0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ku(t[s],this,n,e);return n.sort(M0),n}};function M0(i,t){return i.distance-t.distance}function ku(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)ku(r[o],t,e,!0)}}var Bu=class i{static{i.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function pf(i,t,e,n){let s=hx(n);switch(e){case rf:return i*t;case Dc:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Nc:return i*t*2/s.components*s.byteLength;case of:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case Fc:return i*t*4/s.components*s.byteLength;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:case zc:return Math.max(i,16)*Math.max(t,8)/4;case Oc:case Bc:return Math.max(i,8)*Math.max(t,8)/2;case Vc:case Gc:case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Ya:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ah:case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hh:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Za:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hx(i){switch(i){case Gn:case tf:return{byteLength:1,components:1};case go:case ef:case Si:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case bi:case Ic:case ui:return{byteLength:4,components:1};case nf:case sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Np(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xx(i){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(a,f),i.bufferData(a,c,h),l.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,a,c){let h=a.array,d=a.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(i.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Gx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,R_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iy=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Uy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,ky=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,Vy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,$y=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:_x,alphahash_pars_fragment:yx,alphamap_fragment:vx,alphamap_pars_fragment:Mx,alphatest_fragment:bx,alphatest_pars_fragment:Sx,aomap_fragment:wx,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Ex,begin_vertex:Cx,beginnormal_vertex:Rx,bsdfs:Ix,iridescence_fragment:Px,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Nx,clipping_planes_vertex:Fx,color_fragment:Ox,color_pars_fragment:kx,color_pars_vertex:Bx,color_vertex:zx,common:Vx,cube_uv_reflection_fragment:Gx,defaultnormal_vertex:Hx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:$x,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:h_,envmap_vertex:t_,fog_vertex:e_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:o_,lights_lambert_fragment:a_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:u_,lights_toon_pars_fragment:f_,lights_phong_fragment:d_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:x_,lights_fragment_maps:__,lights_fragment_end:y_,lightprobes_pars_fragment:v_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:w_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:E_,map_particle_pars_fragment:C_,metalnessmap_fragment:R_,metalnessmap_pars_fragment:I_,morphinstance_vertex:P_,morphcolor_vertex:L_,morphnormal_vertex:D_,morphtarget_pars_vertex:U_,morphtarget_vertex:N_,normal_fragment_begin:F_,normal_fragment_maps:O_,normal_pars_fragment:k_,normal_pars_vertex:B_,normal_vertex:z_,normalmap_pars_fragment:V_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:H_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:Y_,premultiplied_alpha_fragment:Z_,project_vertex:$_,dithering_fragment:J_,dithering_pars_fragment:K_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ey,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:sy,skinning_pars_vertex:ry,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:hy,tonemapping_pars_fragment:uy,transmission_fragment:fy,transmission_pars_fragment:dy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:_y,background_frag:yy,backgroundCube_vert:vy,backgroundCube_frag:My,cube_vert:by,cube_frag:Sy,depth_vert:wy,depth_frag:Ty,distance_vert:Ay,distance_frag:Ey,equirect_vert:Cy,equirect_frag:Ry,linedashed_vert:Iy,linedashed_frag:Py,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Uy,meshlambert_frag:Ny,meshmatcap_vert:Fy,meshmatcap_frag:Oy,meshnormal_vert:ky,meshnormal_frag:By,meshphong_vert:zy,meshphong_frag:Vy,meshphysical_vert:Gy,meshphysical_frag:Hy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:Zy,shadow_frag:$y,sprite_vert:Jy,sprite_frag:Ky},Ft={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Hi={basic:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Cn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Cn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Cn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Nt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Cn([Ft.points,Ft.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Cn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Cn([Ft.common,Ft.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Cn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Cn([Ft.sprite,Ft.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:Cn([Ft.common,Ft.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:Cn([Ft.lights,Ft.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Hi.physical={uniforms:Cn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var gh={r:0,b:0,g:0},jy=new Ce,Fp=new se;Fp.set(-1,0,0,0,1,0,0,0,1);function Qy(i,t,e,n,s,r){let o=new Nt(0),l=s===!0?0:1,a,c,h=null,d=0,f=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=t.get(w,v)}return w}function m(y){let w=!1,v=u(y);v===null?p(o,l):v&&v.isColor&&(p(v,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,w){let v=u(w);v&&(v.isCubeTexture||v.mapping===Va)?(c===void 0&&(c=new fe(new En(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:yr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=de.getTransfer(v.colorSpace)!==Te,(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new fe(new $e(2,2),new Je({name:"BackgroundMaterial",uniforms:yr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=de.getTransfer(v.colorSpace)!==Te,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),a.layers.enableAll(),y.unshift(a,a.geometry,a.material,0,0,null))}function p(y,w){y.getRGB(gh,uf(i)),e.buffers.color.setClear(gh.r,gh.g,gh.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),l=w,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:m,addToRenderList:x,dispose:g}}function tv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(D,G,q,N,X){let J=!1,H=d(D,N,q,G);r!==H&&(r=H,c(r.object)),J=u(D,N,q,X),J&&m(D,N,q,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,v(D,G,q,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function a(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,G,q,N){let X=N.wireframe===!0,J=n[G.id];J===void 0&&(J={},n[G.id]=J);let H=D.isInstancedMesh===!0?D.id:0,Z=J[H];Z===void 0&&(Z={},J[H]=Z);let k=Z[q.id];k===void 0&&(k={},Z[q.id]=k);let P=k[X];return P===void 0&&(P=f(a()),k[X]=P),P}function f(D){let G=[],q=[],N=[];for(let X=0;X<e;X++)G[X]=0,q[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:q,attributeDivisors:N,object:D,attributes:{},index:null}}function u(D,G,q,N){let X=r.attributes,J=G.attributes,H=0,Z=q.getAttributes();for(let k in Z)if(Z[k].location>=0){let F=X[k],B=J[k];if(B===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(B=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(B=D.instanceColor)),F===void 0||F.attribute!==B||B&&F.data!==B.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function m(D,G,q,N){let X={},J=G.attributes,H=0,Z=q.getAttributes();for(let k in Z)if(Z[k].location>=0){let F=J[k];F===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));let B={};B.attribute=F,F&&F.data&&(B.data=F.data),X[k]=B,H++}r.attributes=X,r.attributesNum=H,r.index=N}function x(){let D=r.newAttributes;for(let G=0,q=D.length;G<q;G++)D[G]=0}function p(D){g(D,0)}function g(D,G){let q=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;q[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),X[D]!==G&&(i.vertexAttribDivisor(D,G),X[D]=G)}function y(){let D=r.newAttributes,G=r.enabledAttributes;for(let q=0,N=G.length;q<N;q++)G[q]!==D[q]&&(i.disableVertexAttribArray(q),G[q]=0)}function w(D,G,q,N,X,J,H){H===!0?i.vertexAttribIPointer(D,G,q,X,J):i.vertexAttribPointer(D,G,q,N,X,J)}function v(D,G,q,N){x();let X=N.attributes,J=q.getAttributes(),H=G.defaultAttributeValues;for(let Z in J){let k=J[Z];if(k.location>=0){let P=X[Z];if(P===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(P=D.instanceColor)),P!==void 0){let F=P.normalized,B=P.itemSize,tt=t.get(P);if(tt===void 0)continue;let Mt=tt.buffer,gt=tt.type,pt=tt.bytesPerElement,W=gt===i.INT||gt===i.UNSIGNED_INT||P.gpuType===Ic;if(P.isInterleavedBufferAttribute){let L=P.data,$=L.stride,lt=P.offset;if(L.isInstancedInterleavedBuffer){for(let dt=0;dt<k.locationSize;dt++)g(k.location+dt,L.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let dt=0;dt<k.locationSize;dt++)p(k.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let dt=0;dt<k.locationSize;dt++)w(k.location+dt,B/k.locationSize,gt,F,$*pt,(lt+B/k.locationSize*dt)*pt,W)}else{if(P.isInstancedBufferAttribute){for(let L=0;L<k.locationSize;L++)g(k.location+L,P.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let L=0;L<k.locationSize;L++)p(k.location+L);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let L=0;L<k.locationSize;L++)w(k.location+L,B/k.locationSize,gt,F,B*pt,B/k.locationSize*L*pt,W)}}else if(H!==void 0){let F=H[Z];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(k.location,F);break;case 3:i.vertexAttrib3fv(k.location,F);break;case 4:i.vertexAttrib4fv(k.location,F);break;default:i.vertexAttrib1fv(k.location,F)}}}}y()}function S(){A();for(let D in n){let G=n[D];for(let q in G){let N=G[q];for(let X in N){let J=N[X];for(let H in J)h(J[H].object),delete J[H];delete N[X]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let G=n[D.id];for(let q in G){let N=G[q];for(let X in N){let J=N[X];for(let H in J)h(J[H].object),delete J[H];delete N[X]}}delete n[D.id]}function T(D){for(let G in n){let q=n[G];for(let N in q){let X=q[N];if(X[D.id]===void 0)continue;let J=X[D.id];for(let H in J)h(J[H].object),delete J[H];delete X[D.id]}}}function _(D){for(let G in n){let q=n[G],N=D.isInstancedMesh===!0?D.id:0,X=q[N];if(X!==void 0){for(let J in X){let H=X[J];for(let Z in H)h(H[Z].object),delete H[Z];delete X[J]}delete q[N],Object.keys(q).length===0&&delete n[G]}}}function A(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:A,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function ev(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function nv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==fi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(T){let _=T===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Gn&&T!==ui&&!_&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:S,samples:b}}function iv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Qn,l=new se,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,w=y*4,v=g.clippingState||null;a.value=v,v=h(m,f,w,u);for(let S=0;S!==w;++S)v[S]=e[S];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=a.value,m!==!0||p===null){let g=u+x*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,v=u;w!==x;++w,v+=4)o.copy(d[w]).applyMatrix4(y,l),o.normal.toArray(p,v),p[v+3]=o.constant}a.value=p,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var vo=4,sv=6,rv=20,ov=256,$a=new Ns,pp=new Nt,mf=null,gf=0,xf=0,_f=!1,av=new z,vr=new z,_h=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=av}=r;mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel(),_f=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(mf,gf,xf),this._renderer.xr.enabled=_f,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fs||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel(),_f=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Si,format:fi,colorSpace:da,depthBuffer:!1},s=mp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mp(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=lv(r)),this._blurMaterial=hv(r,t,e),this._ggxMaterial=cv(r,t,e)}return s}_compileMaterial(t){let e=new fe(new ve,t);this._renderer.compile(e,$a)}_sceneToCubeUV(t,e,n,s,r){let a=new zn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(pp),d.toneMapping=Mi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new fe(new En,new Ie({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,g=!1,y=t.background;y?y.isColor&&(p.color.copy(y),t.background=null,g=!0):(p.color.copy(pp),g=!0);for(let w=0;w<6;w++){let v=w%3;v===0?(a.up.set(0,c[w],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[w],r.y,r.z)):v===1?(a.up.set(0,0,c[w]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[w],r.z)):(a.up.set(0,c[w],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[w]));let S=this._cubeSize;yo(s,v*S,w>2?S:0,S,S),d.setRenderTarget(s),g&&d.render(x,a),d.render(t,a)}d.toneMapping=u,d.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Fs||t.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let l=r.uniforms;l.envMap.value=t;let a=this._cubeSize;yo(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(o,$a)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[n];l.material=o;let a=o.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),f=c*1.25,u=d*f,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-vo?n-m+vo:0),g=4*(this._cubeSize-x);a.envMap.value=t.texture,a.roughness.value=u,a.mipInt.value=m-e,yo(r,p,g,3*x,2*x),s.setRenderTarget(r),s.render(l,$a),a.envMap.value=r.texture,a.roughness.value=0,a.mipInt.value=m-n,yo(t,p,g,3*x,2*x),s.setRenderTarget(t),s.render(l,$a)}_blur(t,e,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,o),this._blurPass(r,t,n,n,o)}_blurPass(t,e,n,s,r){let o=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let c=l.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-vo?s-this._lodMax+vo:0),f=4*(this._cubeSize-h);yo(e,d,f,3*h,2*h),o.setRenderTarget(e),o.render(a,$a)}};function lv(i){let t=[],e=[],n=i,s=i-vo+1+sv;for(let r=0;r<s;r++){let o=Math.pow(2,n);t.push(o);let l=1/(o-2),a=-l,c=1+l,h=[a,a,c,a,c,c,a,a,c,c,a,c],d=6,f=6,u=3,m=new Float32Array(u*f*d),x=new Float32Array(u*f*d);for(let g=0;g<d;g++){let y=g%3*2/3-1,w=g>2?0:-1,v=[y,w,0,y+2/3,w,0,y+2/3,w+1,0,y,w,0,y+2/3,w+1,0,y,w+1,0];m.set(v,u*f*g);for(let S=0;S<f;S++){let b=h[S*2]*2-1,T=h[S*2+1]*2-1;g===0?vr.set(1,T,b):g===1?vr.set(-b,1,-T):g===2?vr.set(-b,T,1):g===3?vr.set(-1,T,-b):g===4?vr.set(-b,-1,T):vr.set(b,T,-1),vr.toArray(x,(g*f+S)*u)}}let p=new ve;p.setAttribute("position",new Ne(m,u)),p.setAttribute("outputDirection",new Ne(x,u)),e.push(new fe(p,null)),n>vo&&n--}return{lodMeshes:e,sizeLods:t}}function mp(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cv(i,t,e){return new Je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ov,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function hv(i,t,e){return new Je({name:"SphericalGaussianBlur",defines:{SAMPLES:rv,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function gp(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function xp(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Mh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var yh=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:zi});r.uniforms.tEquirect.value=e;let o=new fe(s,r),l=e.minFilter;return e.minFilter===Os&&(e.minFilter=mn),new Tc(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};function uv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Ec||u===Cc)if(t.has(f)){let m=t.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new yh(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let u=f.mapping,m=u===Ec||u===Cc,x=u===Fs||u===xr;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new _h(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return m&&y&&y.height>0||x&&y&&a(y)?(n===null&&(n=new _h(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function l(f,u){return u===Ec?f.mapping=Fs:u===Cc&&(f.mapping=xr),f}function a(f){let u=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function fv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hr("WebGLRenderer: "+n+" extension not supported."),s}}}function dv(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function a(d){let f=d.attributes;for(let u in f)t.update(f[u],i.ARRAY_BUFFER)}function c(d){let f=[],u=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(u!==null){let y=u.array;x=u.version;for(let w=0,v=y.length;w<v;w+=3){let S=y[w+0],b=y[w+1],T=y[w+2];f.push(S,b,b,T,T,S)}}else{let y=m.array;x=m.version;for(let w=0,v=y.length/3-1;w<v;w+=3){let S=w+0,b=w+1,T=w+2;f.push(S,b,b,T,T,S)}}let p=new(m.count>=65535?ya:_a)(f,1);p.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,p)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:l,update:a,getWireframeAttribute:h}}function pv(i,t,e){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),e.update(f,n,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let p=0;p<u;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function mv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ie("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function gv(i,t,e){let n=new WeakMap,s=new We;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==d){let A=function(){T.dispose(),n.delete(l),l.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let u=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],w=0;u===!0&&(w=1),m===!0&&(w=2),x===!0&&(w=3);let v=l.attributes.position.count*w,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*d),T=new ga(b,v,S,d);T.type=ui,T.needsUpdate=!0;let _=w*4;for(let R=0;R<d;R++){let D=p[R],G=g[R],q=y[R],N=v*S*4*R;for(let X=0;X<D.count;X++){let J=X*_;u===!0&&(s.fromBufferAttribute(D,X),b[N+J+0]=s.x,b[N+J+1]=s.y,b[N+J+2]=s.z,b[N+J+3]=0),m===!0&&(s.fromBufferAttribute(G,X),b[N+J+4]=s.x,b[N+J+5]=s.y,b[N+J+6]=s.z,b[N+J+7]=0),x===!0&&(s.fromBufferAttribute(q,X),b[N+J+8]=s.x,b[N+J+9]=s.y,b[N+J+10]=s.z,b[N+J+11]=q.itemSize===4?s.w:1)}}f={count:d,texture:T,size:new Tt(v,S)},n.set(l,f),l.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=l.morphTargetsRelative?1:1-u;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var _v={[qu]:"LINEAR_TONE_MAPPING",[Yu]:"REINHARD_TONE_MAPPING",[Zu]:"CINEON_TONE_MAPPING",[$u]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function yv(i,t,e,n,s,r){let o=new Vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=new ve;c.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new jt([0,2,0,0,2,0],2));let h=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fe(c,h),f=new Ns(-1,1,1,-1,0,1),u=null,m=null,x=!1,p,g=null,y=[],w=!1;this.setSize=function(v,S){o.setSize(v,S),l!==null&&l.setSize(v,S),a!==null&&a.setSize(v,S);for(let b=0;b<y.length;b++){let T=y[b];T.setSize&&T.setSize(v,S)}},this.setEffects=function(v){y=v,w=y.length>0&&y[0].isRenderPass===!0;let S=o.width,b=o.height;y.length>0&&l===null&&(l=new Vn(S,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}),a=new Vn(S,b,{type:Si,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<y.length;T++){let _=y[T];_.setSize&&_.setSize(S,b)}},this.begin=function(v,S){if(x||v.toneMapping===Mi&&y.length===0)return!1;if(g=S,S!==null){let b=S.width,T=S.height;(o.width!==b||o.height!==T)&&this.setSize(b,T)}return w===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=Mi,!0},this.hasRenderPass=function(){return w},this.end=function(v,S){v.toneMapping=p,x=!0;let b=o,T=l;for(let _=0;_<y.length;_++){let A=y[_];A.enabled!==!1&&(A.render(v,T,b,S),A.needsSwap!==!1&&(b=T,T=T===l?a:l))}if(u!==v.outputColorSpace||m!==v.toneMapping){u=v.outputColorSpace,m=v.toneMapping,h.defines={},de.getTransfer(u)===Te&&(h.defines.SRGB_TRANSFER="");let _=_v[m];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(g),v.render(d,f),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c.dispose(),h.dispose()}}var Op=new Nn,Mf=new Ps(1,1),kp=new ga,Bp=new ic,zp=new ba,_p=[],yp=[],vp=new Float32Array(16),Mp=new Float32Array(9),bp=new Float32Array(4);function bo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bh(i,t){let e=yp[t];e===void 0&&(e=new Int32Array(t),yp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Sv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function wv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;bp.set(n),i.uniformMatrix2fv(this.addr,!1,bp),ln(e,n)}}function Tv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),ln(e,n)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;vp.set(n),i.uniformMatrix4fv(this.addr,!1,vp),ln(e,n)}}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function Pv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Nv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mf.compareFunction=e.isReversedDepthBuffer()?mh:ph,r=Mf):r=Op,e.setTexture2D(t||r,s)}function Fv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bp,s)}function Ov(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zp,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kp,s)}function Bv(i){switch(i){case 5126:return vv;case 35664:return Mv;case 35665:return bv;case 35666:return Sv;case 35674:return wv;case 35675:return Tv;case 35676:return Av;case 5124:case 35670:return Ev;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Iv;case 5125:return Pv;case 36294:return Lv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return kv}}function zv(i,t){i.uniform1fv(this.addr,t)}function Vv(i,t){let e=bo(t,this.size,2);i.uniform2fv(this.addr,e)}function Gv(i,t){let e=bo(t,this.size,3);i.uniform3fv(this.addr,e)}function Hv(i,t){let e=bo(t,this.size,4);i.uniform4fv(this.addr,e)}function Wv(i,t){let e=bo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xv(i,t){let e=bo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qv(i,t){let e=bo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yv(i,t){i.uniform1iv(this.addr,t)}function Zv(i,t){i.uniform2iv(this.addr,t)}function $v(i,t){i.uniform3iv(this.addr,t)}function Jv(i,t){i.uniform4iv(this.addr,t)}function Kv(i,t){i.uniform1uiv(this.addr,t)}function jv(i,t){i.uniform2uiv(this.addr,t)}function Qv(i,t){i.uniform3uiv(this.addr,t)}function tM(i,t){i.uniform4uiv(this.addr,t)}function eM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Mf:o=Op;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function nM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bp,r[o])}function iM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zp,r[o])}function sM(i,t,e){let n=this.cache,s=t.length,r=bh(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kp,r[o])}function rM(i){switch(i){case 5126:return zv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return $v;case 35669:case 35673:return Jv;case 5125:return Kv;case 36294:return jv;case 36295:return Qv;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}var bf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bv(e.type)}},Sf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rM(e.type)}},wf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},yf=/(\w+)(\])?(\[|\.)?/g;function Sp(i,t){i.seq.push(t),i.map[t.id]=t}function oM(i,t,e){let n=i.name,s=n.length;for(yf.lastIndex=0;;){let r=yf.exec(n),o=yf.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Sp(e,c===void 0?new bf(l,i,t):new Sf(l,i,t));break}else{let d=e.map[l];d===void 0&&(d=new wf(l),Sp(e,d)),e=d}}}var Mo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);oM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function wp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var aM=37297,lM=0;function cM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Tp=new se;function hM(i){de._getMatrix(Tp,de.workingColorSpace,i);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ap(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cM(i.getShaderSource(t),l)}else return r}function uM(i,t){let e=hM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var fM={[qu]:"Linear",[Yu]:"Reinhard",[Zu]:"Cineon",[$u]:"ACESFilmic",[Ku]:"AgX",[ju]:"Neutral",[Ju]:"Custom"};function dM(i,t){let e=fM[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xh=new z;function pM(){de.getLuminanceCoefficients(xh);let i=xh.x.toFixed(4),t=xh.y.toFixed(4),e=xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function gM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ka(i){return i!==""}function Ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _M=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tf(i){return i.replace(_M,vM)}var yM=new Map;function vM(i,t){let e=ae[t];if(e===void 0){let n=yM.get(t);if(n!==void 0)e=ae[n],ee('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Tf(e)}var MM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(i){return i.replace(MM,bM)}function bM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var SM={[mr]:"SHADOWMAP_TYPE_PCF",[mo]:"SHADOWMAP_TYPE_VSM"};function wM(i){return SM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TM={[Fs]:"ENVMAP_TYPE_CUBE",[xr]:"ENVMAP_TYPE_CUBE",[Va]:"ENVMAP_TYPE_CUBE_UV"};function AM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":TM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var EM={[xr]:"ENVMAP_MODE_REFRACTION"};function CM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":EM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RM={[Xu]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[W0]:"ENVMAP_BLENDING_ADD"};function IM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":RM[i.combine]||"ENVMAP_BLENDING_NONE"}function PM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function LM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=wM(e),c=AM(e),h=CM(e),d=IM(e),f=PM(e),u=mM(e),m=gM(r),x=s.createProgram(),p,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ka).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ka).join(`
`),g.length>0&&(g+=`
`)):(p=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),g=[Ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?ae.tonemapping_pars_fragment:"",e.toneMapping!==Mi?dM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,uM("linearToOutputTexel",e.outputColorSpace),pM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Tf(o),o=Ep(o,e),o=Cp(o,e),l=Tf(l),l=Ep(l,e),l=Cp(l,e),o=Rp(o),l=Rp(l),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=y+p+o,v=y+g+l,S=wp(s,s.VERTEX_SHADER,w),b=wp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(x)||"",q=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(b)||"",X=G.trim(),J=q.trim(),H=N.trim(),Z=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{let P=Ap(s,S,"vertex"),F=Ap(s,b,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+X+`
`+P+`
`+F)}else X!==""?ee("WebGLProgram: Program Info Log:",X):(J===""||H==="")&&(k=!1);k&&(D.diagnostics={runnable:Z,programLog:X,vertexShader:{log:J,prefix:p},fragmentShader:{log:H,prefix:g}})}s.deleteShader(S),s.deleteShader(b),_=new Mo(s,x),A=xM(s,x)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,aM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var DM=0,Af=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ef(t),e.set(t,n)),n}},Ef=class{constructor(t){this.id=DM++,this.code=t,this.usedTimes=0}};function UM(i){return i===Bs||i===Ya||i===Za}function NM(i,t,e,n,s,r){let o=new oo,l=new Af,a=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return a.add(_),_===0?"uv":`uv${_}`}function x(_,A,R,D,G,q){let N=D.fog,X=G.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=t.get(_.envMap||J,H),k=Z&&Z.mapping===Va?Z.image.height:null,P=u[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&ee("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let F=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,B=F!==void 0?F.length:0,tt=0;X.morphAttributes.position!==void 0&&(tt=1),X.morphAttributes.normal!==void 0&&(tt=2),X.morphAttributes.color!==void 0&&(tt=3);let Mt,gt,pt,W;if(P){let Oe=Hi[P];Mt=Oe.vertexShader,gt=Oe.fragmentShader}else{Mt=_.vertexShader,gt=_.fragmentShader;let Oe=l.getVertexShaderStage(_),Se=l.getFragmentShaderStage(_);l.update(_,Oe,Se),pt=Oe.id,W=Se.id}let L=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),lt=G.isInstancedMesh===!0,dt=G.isBatchedMesh===!0,bt=!!_.map,wt=!!_.matcap,nt=!!Z,ht=!!_.aoMap,it=!!_.lightMap,rt=!!_.bumpMap&&_.wireframe===!1,xt=!!_.normalMap,ut=!!_.displacementMap,O=!!_.emissiveMap,U=!!_.metalnessMap,Y=!!_.roughnessMap,I=_.anisotropy>0,At=_.clearcoat>0,Et=_.dispersion>0,E=_.retroreflectivity>0,M=_.iridescence>0,V=_.sheen>0,j=_.transmission>0,et=I&&!!_.anisotropyMap,_t=At&&!!_.clearcoatMap,vt=At&&!!_.clearcoatNormalMap,ft=At&&!!_.clearcoatRoughnessMap,mt=M&&!!_.iridescenceMap,Ct=M&&!!_.iridescenceThicknessMap,Ht=V&&!!_.sheenColorMap,It=V&&!!_.sheenRoughnessMap,Rt=!!_.specularMap,$t=!!_.specularColorMap,Qt=!!_.specularIntensityMap,re=j&&!!_.transmissionMap,Q=j&&!!_.thicknessMap,Pt=!!_.gradientMap,yt=!!_.alphaMap,Lt=_.alphaTest>0,Bt=!!_.alphaHash,St=!!_.extensions,Kt=Mi;_.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Zt={shaderID:P,shaderType:_.type,shaderName:_.name,vertexShader:Mt,fragmentShader:gt,defines:_.defines,customVertexShaderID:pt,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:dt,batchingColor:dt&&G._colorsTexture!==null,instancing:lt,instancingColor:lt&&G.instanceColor!==null,instancingMorph:lt&&G.morphTexture!==null,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:bt,matcap:wt,envMap:nt,envMapMode:nt&&Z.mapping,envMapCubeUVHeight:k,aoMap:ht,lightMap:it,bumpMap:rt,normalMap:xt,displacementMap:ut,emissiveMap:O,normalMapObjectSpace:xt&&_.normalMapType===Y0,normalMapTangentSpace:xt&&_.normalMapType===dh,packedNormalMap:xt&&_.normalMapType===dh&&UM(_.normalMap.format),metalnessMap:U,roughnessMap:Y,anisotropy:I,anisotropyMap:et,clearcoat:At,clearcoatMap:_t,clearcoatNormalMap:vt,clearcoatRoughnessMap:ft,dispersion:Et,retroreflection:E,iridescence:M,iridescenceMap:mt,iridescenceThicknessMap:Ct,sheen:V,sheenColorMap:Ht,sheenRoughnessMap:It,specularMap:Rt,specularColorMap:$t,specularIntensityMap:Qt,transmission:j,transmissionMap:re,thicknessMap:Q,gradientMap:Pt,opaque:_.transparent===!1&&_.blending===Vi&&_.alphaToCoverage===!1,alphaMap:yt,alphaTest:Lt,alphaHash:Bt,combine:_.combine,mapUv:bt&&m(_.map.channel),aoMapUv:ht&&m(_.aoMap.channel),lightMapUv:it&&m(_.lightMap.channel),bumpMapUv:rt&&m(_.bumpMap.channel),normalMapUv:xt&&m(_.normalMap.channel),displacementMapUv:ut&&m(_.displacementMap.channel),emissiveMapUv:O&&m(_.emissiveMap.channel),metalnessMapUv:U&&m(_.metalnessMap.channel),roughnessMapUv:Y&&m(_.roughnessMap.channel),anisotropyMapUv:et&&m(_.anisotropyMap.channel),clearcoatMapUv:_t&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:vt&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:It&&m(_.sheenRoughnessMap.channel),specularMapUv:Rt&&m(_.specularMap.channel),specularColorMapUv:$t&&m(_.specularColorMap.channel),specularIntensityMapUv:Qt&&m(_.specularIntensityMap.channel),transmissionMapUv:re&&m(_.transmissionMap.channel),thicknessMapUv:Q&&m(_.thicknessMap.channel),alphaMapUv:yt&&m(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(xt||I),vertexNormals:!!X.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(bt||yt),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||X.attributes.normal===void 0&&xt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:$,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:tt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:bt&&_.map.isVideoTexture===!0&&de.getTransfer(_.map.colorSpace)===Te,decodeVideoTextureEmissive:O&&_.emissiveMap.isVideoTexture===!0&&de.getTransfer(_.emissiveMap.colorSpace)===Te,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pe,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:St&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&_.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=a.has(1),Zt.vertexUv2s=a.has(2),Zt.vertexUv3s=a.has(3),a.clear(),Zt}function p(_){let A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)A.push(R),A.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(A,_),y(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function g(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapCubeUVHeight),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.morphAttributeCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function y(_,A){o.disableAll(),A.instancing&&o.enable(0),A.instancingColor&&o.enable(1),A.instancingMorph&&o.enable(2),A.matcap&&o.enable(3),A.envMap&&o.enable(4),A.normalMapObjectSpace&&o.enable(5),A.normalMapTangentSpace&&o.enable(6),A.clearcoat&&o.enable(7),A.iridescence&&o.enable(8),A.alphaTest&&o.enable(9),A.vertexColors&&o.enable(10),A.vertexAlphas&&o.enable(11),A.vertexUv1s&&o.enable(12),A.vertexUv2s&&o.enable(13),A.vertexUv3s&&o.enable(14),A.vertexTangents&&o.enable(15),A.anisotropy&&o.enable(16),A.alphaHash&&o.enable(17),A.batching&&o.enable(18),A.dispersion&&o.enable(19),A.retroreflection&&o.enable(24),A.batchingColor&&o.enable(20),A.gradientMap&&o.enable(21),A.packedNormalMap&&o.enable(22),A.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),A.fog&&o.enable(0),A.useFog&&o.enable(1),A.flatShading&&o.enable(2),A.logarithmicDepthBuffer&&o.enable(3),A.reversedDepthBuffer&&o.enable(4),A.skinning&&o.enable(5),A.morphTargets&&o.enable(6),A.morphNormals&&o.enable(7),A.morphColors&&o.enable(8),A.premultipliedAlpha&&o.enable(9),A.shadowMapEnabled&&o.enable(10),A.doubleSided&&o.enable(11),A.flipSided&&o.enable(12),A.useDepthPacking&&o.enable(13),A.dithering&&o.enable(14),A.transmission&&o.enable(15),A.sheen&&o.enable(16),A.opaque&&o.enable(17),A.pointsUvs&&o.enable(18),A.decodeVideoTexture&&o.enable(19),A.decodeVideoTextureEmissive&&o.enable(20),A.alphaToCoverage&&o.enable(21),A.numLightProbeGrids>0&&o.enable(22),A.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function w(_){let A=u[_.type],R;if(A){let D=Hi[A];R=up.clone(D.uniforms)}else R=_.uniforms;return R}function v(_,A){let R=h.get(A);return R!==void 0?++R.usedTimes:(R=new LM(i,A,_,s),c.push(R),h.set(A,R)),R}function S(_){if(--_.usedTimes===0){let A=c.indexOf(_);c[A]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){l.remove(_)}function T(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:w,acquireProgram:v,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:T}}function FM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function OM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function l(f,u,m,x,p,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=m,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=p,y.group=g),t++,y}function a(f,u,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let w=l(f,u,m,x,p,g);m.transmission>0?n.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(f,u,m,x,p,g){let y=l(f,u,m,x,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,u){e.length>1&&e.sort(f||OM),n.length>1&&n.sort(u||Pp),s.length>1&&s.sort(u||Pp)}function d(){for(let f=t,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function kM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lp,i.set(n,[o])):s>=r.length?(o=new Lp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function BM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Nt};break;case"SpotLight":e={position:new z,direction:new z,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function zM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var VM=0;function GM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function HM(i){let t=new BM,e=zM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Ce,o=new Ce;function l(c){let h=0,d=0,f=0;for(let G=0;G<9;G++)n.probe[G].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,y=0,w=0,v=0,S=0,b=0,T=0,_=0,A=0,R=0;c.sort(GM);for(let G=0,q=c.length;G<q;G++){let N=c[G],X=N.color,J=N.intensity,H=N.distance,Z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Bs?Z=N.shadow.map.texture:Z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=X.r*J,d+=X.g*J,f+=X.b*J;else if(N.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(N.sh.coefficients[k],J);R++}else if(N.isSunLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let P=N.shadow,F=e.get(N);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[m]=F,n.sunShadowMap[m]=Z;let B=P.getViewportCount();for(let tt=0;tt<B;tt++)n.sunShadowMatrix[x+tt]=P.getMatrix(tt),n.sunShadowCascade[x+tt]=P._cascadeData[tt];x+=B,m++}n.sun[u]=k,u++}else if(N.isDirectionalLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let P=N.shadow,F=e.get(N);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=N.shadow.matrix,S++}n.directional[p]=k,p++}else if(N.isSpotLight){let k=t.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(X).multiplyScalar(J),k.distance=H,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,n.spot[y]=k;let P=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,P.updateMatrices(N),N.castShadow&&A++),n.spotLightMatrix[y]=P.matrix,N.castShadow){let F=e.get(N);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=Z,T++}y++}else if(N.isRectAreaLight){let k=t.get(N);k.color.copy(X).multiplyScalar(J),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=k,w++}else if(N.isPointLight){let k=t.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let P=N.shadow,F=e.get(N);F.shadowIntensity=P.intensity,F.shadowBias=P.bias,F.shadowNormalBias=P.normalBias,F.shadowRadius=P.radius,F.shadowMapSize=P.mapSize,F.shadowCameraNear=P.camera.near,F.shadowCameraFar=P.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=N.shadow.matrix,b++}n.point[g]=k,g++}else if(N.isHemisphereLight){let k=t.get(N);k.skyColor.copy(N.color).multiplyScalar(J),k.groundColor.copy(N.groundColor).multiplyScalar(J),n.hemi[v]=k,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let D=n.hash;(D.sunLength!==u||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==w||D.hemiLength!==v||D.numSunShadows!==m||D.numDirectionalShadows!==S||D.numPointShadows!==b||D.numSpotShadows!==T||D.numSpotMaps!==_||D.numLightProbes!==R)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.sunLength=u,D.directionalLength=p,D.pointLength=g,D.spotLength=y,D.rectAreaLength=w,D.hemiLength=v,D.numSunShadows=m,D.numDirectionalShadows=S,D.numPointShadows=b,D.numSpotShadows=T,D.numSpotMaps=_,D.numLightProbes=R,n.version=VM++)}function a(c,h){let d=0,f=0,u=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(v.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:l,setupView:a,state:n}}function Dp(i){let t=new HM(i),e=[],n=[],s=[];function r(f){d.camera=f,e.length=0,n.length=0,s.length=0}function o(f){e.push(f)}function l(f){n.push(f)}function a(f){s.push(f)}function c(){t.setup(e)}function h(f){t.setupView(e,f)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l,pushLightProbeGrid:a}}function WM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Dp(i),t.set(s,[l])):r>=o.length?(l=new Dp(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var XM=`void main() {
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
}`,YM=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],ZM=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Up=new Ce,Ja=new z,vf=new z;function $M(i,t,e){let n=new co,s=new Tt,r=new Tt,o=new We,l=new fc,a=new dc,c={},h=e.maxTextureSize,d={[Bi]:On,[On]:Bi,[Pe]:Pe},f=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:XM,fragmentShader:qM}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mr;let g=this.type;this.render=function(b,T,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===w0&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mr);let A=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),G=i.state;G.setBlending(zi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let q=g!==this.type;q&&T.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=b.length;N<X;N++){let J=b[N],H=J.shadow;if(H===void 0){ee("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||q===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===mo){if(J.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Vn(s.x,s.y,{format:Bs,type:Si,minFilter:mn,magFilter:mn,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new Ps(s.x,s.y,ui),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=Ui,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn}else J.isPointLight?(H.map=new yh(s.x),H.map.depthTexture=new sc(s.x,bi)):(H.map=new Vn(s.x,s.y),H.map.depthTexture=new Ps(s.x,s.y,bi)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=Ui,this.type===mr?(H.map.depthTexture.compareFunction=k?mh:ph,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let P=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,_);for(let F=0;F<P;F++){let B=H.getCamera(F);if(J.isPointLight){let tt=H.camera,Mt=H.matrix,gt=J.distance||tt.far;gt!==tt.far&&(tt.far=gt,tt.updateProjectionMatrix()),Ja.setFromMatrixPosition(J.matrixWorld),tt.position.copy(Ja),vf.copy(tt.position),vf.add(YM[F]),tt.up.copy(ZM[F]),tt.lookAt(vf),tt.updateMatrixWorld(),Mt.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Up.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Up,tt.coordinateSystem,tt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,F),i.clear();else{F===0&&(i.setRenderTarget(H.map),i.clear());let tt=H.getViewport(F);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),G.viewport(o)}n=H.getFrustum(F),v(T,_,B,J,this.type)}H.isPointLightShadow!==!0&&this.type===mo&&y(H,_),H.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(A,R,D)};function y(b,T){let _=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Vn(s.x,s.y,{format:Bs,type:Si}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,_,f,x,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,_,u,x,null)}function w(b,T,_,A){let R=null,D=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=_.isPointLight===!0?a:l,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let G=R.uuid,q=T.uuid,N=c[G];N===void 0&&(N={},c[G]=N);let X=N[q];X===void 0&&(X=R.clone(),N[q]=X,T.addEventListener("dispose",S)),R=X}if(R.visible=T.visible,R.wireframe=T.wireframe,A===mo?R.side=T.shadowSide!==null?T.shadowSide:T.side:R.side=T.shadowSide!==null?T.shadowSide:d[T.side],R.alphaMap=T.alphaMap,R.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,R.map=T.map,R.clipShadows=T.clipShadows,R.clippingPlanes=T.clippingPlanes,R.clipIntersection=T.clipIntersection,R.displacementMap=T.displacementMap,R.displacementScale=T.displacementScale,R.displacementBias=T.displacementBias,R.wireframeLinewidth=T.wireframeLinewidth,R.linewidth=T.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=_}return R}function v(b,T,_,A,R){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===mo)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let q=t.update(b),N=b.material;if(Array.isArray(N)){let X=q.groups;for(let J=0,H=X.length;J<H;J++){let Z=X[J],k=N[Z.materialIndex];if(k&&k.visible){let P=w(b,k,A,R);b.onBeforeShadow(i,b,T,_,q,P,Z),i.renderBufferDirect(_,null,q,P,b,Z),b.onAfterShadow(i,b,T,_,q,P,Z)}}}else if(N.visible){let X=w(b,N,A,R);b.onBeforeShadow(i,b,T,_,q,X,null),i.renderBufferDirect(_,null,q,X,b,null),b.onAfterShadow(i,b,T,_,q,X,null)}}let G=b.children;for(let q=0,N=G.length;q<N;q++)v(G[q],T,_,A,R)}function S(b){b.target.removeEventListener("dispose",S);for(let _ in c){let A=c[_],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function JM(i,t){function e(){let Q=!1,Pt=new We,yt=null,Lt=new We(0,0,0,0);return{setMask:function(Bt){yt!==Bt&&!Q&&(i.colorMask(Bt,Bt,Bt,Bt),yt=Bt)},setLocked:function(Bt){Q=Bt},setClear:function(Bt,St,Kt,Zt,Oe){Oe===!0&&(Bt*=Zt,St*=Zt,Kt*=Zt),Pt.set(Bt,St,Kt,Zt),Lt.equals(Pt)===!1&&(i.clearColor(Bt,St,Kt,Zt),Lt.copy(Pt))},reset:function(){Q=!1,yt=null,Lt.set(-1,0,0,0)}}}function n(){let Q=!1,Pt=!1,yt=null,Lt=null,Bt=null;return{setReversed:function(St){if(Pt!==St){let Kt=t.get("EXT_clip_control");St?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Pt=St;let Zt=Bt;Bt=null,this.setClear(Zt)}},getReversed:function(){return Pt},setTest:function(St){St?L(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(St){yt!==St&&!Q&&(i.depthMask(St),yt=St)},setFunc:function(St){if(Pt&&(St=rp[St]),Lt!==St){switch(St){case Xl:i.depthFunc(i.NEVER);break;case ql:i.depthFunc(i.ALWAYS);break;case Yl:i.depthFunc(i.LESS);break;case eo:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Jl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=St}},setLocked:function(St){Q=St},setClear:function(St){Bt!==St&&(Bt=St,Pt&&(St=1-St),i.clearDepth(St))},reset:function(){Q=!1,yt=null,Lt=null,Bt=null,Pt=!1}}}function s(){let Q=!1,Pt=null,yt=null,Lt=null,Bt=null,St=null,Kt=null,Zt=null,Oe=null;return{setTest:function(Se){Q||(Se?L(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Se){Pt!==Se&&!Q&&(i.stencilMask(Se),Pt=Se)},setFunc:function(Se,pi,Ci){(yt!==Se||Lt!==pi||Bt!==Ci)&&(i.stencilFunc(Se,pi,Ci),yt=Se,Lt=pi,Bt=Ci)},setOp:function(Se,pi,Ci){(St!==Se||Kt!==pi||Zt!==Ci)&&(i.stencilOp(Se,pi,Ci),St=Se,Kt=pi,Zt=Ci)},setLocked:function(Se){Q=Se},setClear:function(Se){Oe!==Se&&(i.clearStencil(Se),Oe=Se)},reset:function(){Q=!1,Pt=null,yt=null,Lt=null,Bt=null,St=null,Kt=null,Zt=null,Oe=null}}}let r=new e,o=new n,l=new s,a=new WeakMap,c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],x=null,p=!1,g=null,y=null,w=null,v=null,S=null,b=null,T=null,_=new Nt(0,0,0),A=0,R=!1,D=null,G=null,q=null,N=null,X=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=Z>=2);let P=null,F={},B=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),Mt=new We().fromArray(B),gt=new We().fromArray(tt);function pt(Q,Pt,yt,Lt){let Bt=new Uint8Array(4),St=i.createTexture();i.bindTexture(Q,St),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<yt;Kt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Pt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return St}let W={};W[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),L(i.DEPTH_TEST),o.setFunc(eo),rt(!1),xt(zu),L(i.CULL_FACE),ht(zi);function L(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function $(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function lt(Q,Pt){return f[Q]!==Pt?(i.bindFramebuffer(Q,Pt),f[Q]=Pt,Q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Pt),Q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function dt(Q,Pt){let yt=m,Lt=!1;if(Q){yt=u.get(Pt),yt===void 0&&(yt=[],u.set(Pt,yt));let Bt=Q.textures;if(yt.length!==Bt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Kt=Bt.length;St<Kt;St++)yt[St]=i.COLOR_ATTACHMENT0+St;yt.length=Bt.length,Lt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(yt)}function bt(Q){return x!==Q?(i.useProgram(Q),x=Q,!0):!1}let wt={[gr]:i.FUNC_ADD,[A0]:i.FUNC_SUBTRACT,[E0]:i.FUNC_REVERSE_SUBTRACT};wt[C0]=i.MIN,wt[R0]=i.MAX;let nt={[I0]:i.ZERO,[P0]:i.ONE,[L0]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[k0]:i.SRC_ALPHA_SATURATE,[F0]:i.DST_COLOR,[U0]:i.DST_ALPHA,[D0]:i.ONE_MINUS_SRC_COLOR,[Wu]:i.ONE_MINUS_SRC_ALPHA,[O0]:i.ONE_MINUS_DST_COLOR,[N0]:i.ONE_MINUS_DST_ALPHA,[B0]:i.CONSTANT_COLOR,[z0]:i.ONE_MINUS_CONSTANT_COLOR,[V0]:i.CONSTANT_ALPHA,[G0]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(Q,Pt,yt,Lt,Bt,St,Kt,Zt,Oe,Se){if(Q===zi){p===!0&&($(i.BLEND),p=!1);return}if(p===!1&&(L(i.BLEND),p=!0),Q!==T0){if(Q!==g||Se!==R){if((y!==gr||S!==gr)&&(i.blendEquation(i.FUNC_ADD),y=gr,S=gr),Se)switch(Q){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",Q);break}w=null,v=null,b=null,T=null,_.set(0,0,0),A=0,g=Q,R=Se}return}Bt=Bt||Pt,St=St||yt,Kt=Kt||Lt,(Pt!==y||Bt!==S)&&(i.blendEquationSeparate(wt[Pt],wt[Bt]),y=Pt,S=Bt),(yt!==w||Lt!==v||St!==b||Kt!==T)&&(i.blendFuncSeparate(nt[yt],nt[Lt],nt[St],nt[Kt]),w=yt,v=Lt,b=St,T=Kt),(Zt.equals(_)===!1||Oe!==A)&&(i.blendColor(Zt.r,Zt.g,Zt.b,Oe),_.copy(Zt),A=Oe),g=Q,R=!1}function it(Q,Pt){Q.side===Pe?$(i.CULL_FACE):L(i.CULL_FACE);let yt=Q.side===On;Pt&&(yt=!yt),rt(yt),Q.blending===Vi&&Q.transparent===!1?ht(zi):ht(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Lt=Q.stencilWrite;l.setTest(Lt),Lt&&(l.setMask(Q.stencilWriteMask),l.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),l.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),O(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?L(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(Q){D!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),D=Q)}function xt(Q){Q!==b0?(L(i.CULL_FACE),Q!==G&&(Q===zu?i.cullFace(i.BACK):Q===S0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),G=Q}function ut(Q){Q!==q&&(H&&i.lineWidth(Q),q=Q)}function O(Q,Pt,yt){Q?(L(i.POLYGON_OFFSET_FILL),(N!==Pt||X!==yt)&&(N=Pt,X=yt,o.getReversed()&&(Pt=-Pt),i.polygonOffset(Pt,yt))):$(i.POLYGON_OFFSET_FILL)}function U(Q){Q?L(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function Y(Q){Q===void 0&&(Q=i.TEXTURE0+J-1),P!==Q&&(i.activeTexture(Q),P=Q)}function I(Q,Pt,yt){yt===void 0&&(P===null?yt=i.TEXTURE0+J-1:yt=P);let Lt=F[yt];Lt===void 0&&(Lt={type:void 0,texture:void 0},F[yt]=Lt),(Lt.type!==Q||Lt.texture!==Pt)&&(P!==yt&&(i.activeTexture(yt),P=yt),i.bindTexture(Q,Pt||W[Q]),Lt.type=Q,Lt.texture=Pt)}function At(){let Q=F[P];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function E(){try{i.compressedTexImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function M(){try{i.texSubImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function V(){try{i.texSubImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function _t(){try{i.texStorage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function vt(){try{i.texStorage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function ft(){try{i.texImage2D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function mt(){try{i.texImage3D(...arguments)}catch(Q){ie("WebGLState:",Q)}}function Ct(Q){return d[Q]!==void 0?d[Q]:i.getParameter(Q)}function Ht(Q,Pt){d[Q]!==Pt&&(i.pixelStorei(Q,Pt),d[Q]=Pt)}function It(Q){Mt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Mt.copy(Q))}function Rt(Q){gt.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),gt.copy(Q))}function $t(Q,Pt){let yt=c.get(Pt);yt===void 0&&(yt=new WeakMap,c.set(Pt,yt));let Lt=yt.get(Q);Lt===void 0&&(Lt=i.getUniformBlockIndex(Pt,Q.name),yt.set(Q,Lt))}function Qt(Q,Pt){let Lt=c.get(Pt).get(Q);a.get(Pt)!==Lt&&(i.uniformBlockBinding(Pt,Lt,Q.__bindingPointIndex),a.set(Pt,Lt))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},P=null,F={},f={},u=new WeakMap,m=[],x=null,p=!1,g=null,y=null,w=null,v=null,S=null,b=null,T=null,_=new Nt(0,0,0),A=0,R=!1,D=null,G=null,q=null,N=null,X=null,Mt.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:L,disable:$,bindFramebuffer:lt,drawBuffers:dt,useProgram:bt,setBlending:ht,setMaterial:it,setFlipSided:rt,setCullFace:xt,setLineWidth:ut,setPolygonOffset:O,setScissorTest:U,activeTexture:Y,bindTexture:I,unbindTexture:At,compressedTexImage2D:Et,compressedTexImage3D:E,texImage2D:ft,texImage3D:mt,pixelStorei:Ht,getParameter:Ct,updateUBOMapping:$t,uniformBlockBinding:Qt,texStorage2D:_t,texStorage3D:vt,texSubImage2D:M,texSubImage3D:V,compressedTexSubImage2D:j,compressedTexSubImage3D:et,scissor:It,viewport:Rt,reset:re}}function KM(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,d=new Set,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,M){return m?new OffscreenCanvas(E,M):ma("canvas")}function p(E,M,V){let j=1,et=Et(E);if((et.width>V||et.height>V)&&(j=V/Math.max(et.width,et.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let _t=Math.floor(j*et.width),vt=Math.floor(j*et.height);f===void 0&&(f=x(_t,vt));let ft=M?x(_t,vt):f;return ft.width=_t,ft.height=vt,ft.getContext("2d").drawImage(E,0,0,_t,vt),ee("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+_t+"x"+vt+")."),ft}else return"data"in E&&ee("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function g(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,M,V,j,et,_t=!1){if(E!==null){if(i[E]!==void 0)return i[E];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let vt;j&&(vt=t.get("EXT_texture_norm16"),vt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ft=M;if(M===i.RED&&(V===i.FLOAT&&(ft=i.R32F),V===i.HALF_FLOAT&&(ft=i.R16F),V===i.UNSIGNED_BYTE&&(ft=i.R8),V===i.UNSIGNED_SHORT&&vt&&(ft=vt.R16_EXT),V===i.SHORT&&vt&&(ft=vt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.R8UI),V===i.UNSIGNED_SHORT&&(ft=i.R16UI),V===i.UNSIGNED_INT&&(ft=i.R32UI),V===i.BYTE&&(ft=i.R8I),V===i.SHORT&&(ft=i.R16I),V===i.INT&&(ft=i.R32I)),M===i.RG&&(V===i.FLOAT&&(ft=i.RG32F),V===i.HALF_FLOAT&&(ft=i.RG16F),V===i.UNSIGNED_BYTE&&(ft=i.RG8),V===i.UNSIGNED_SHORT&&vt&&(ft=vt.RG16_EXT),V===i.SHORT&&vt&&(ft=vt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.RG8UI),V===i.UNSIGNED_SHORT&&(ft=i.RG16UI),V===i.UNSIGNED_INT&&(ft=i.RG32UI),V===i.BYTE&&(ft=i.RG8I),V===i.SHORT&&(ft=i.RG16I),V===i.INT&&(ft=i.RG32I)),M===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),V===i.UNSIGNED_INT&&(ft=i.RGB32UI),V===i.BYTE&&(ft=i.RGB8I),V===i.SHORT&&(ft=i.RGB16I),V===i.INT&&(ft=i.RGB32I)),M===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),V===i.UNSIGNED_INT&&(ft=i.RGBA32UI),V===i.BYTE&&(ft=i.RGBA8I),V===i.SHORT&&(ft=i.RGBA16I),V===i.INT&&(ft=i.RGBA32I)),M===i.RGB&&(V===i.UNSIGNED_SHORT&&vt&&(ft=vt.RGB16_EXT),V===i.SHORT&&vt&&(ft=vt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ft=i.R11F_G11F_B10F)),M===i.RGBA){let mt=_t?pa:de.getTransfer(et);V===i.FLOAT&&(ft=i.RGBA32F),V===i.HALF_FLOAT&&(ft=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ft=mt===Te?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&vt&&(ft=vt.RGBA16_EXT),V===i.SHORT&&vt&&(ft=vt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function S(E,M){let V;return E?M===null||M===bi||M===xo?V=i.DEPTH24_STENCIL8:M===ui?V=i.DEPTH32F_STENCIL8:M===go&&(V=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bi||M===xo?V=i.DEPTH_COMPONENT24:M===ui?V=i.DEPTH_COMPONENT32F:M===go&&(V=i.DEPTH_COMPONENT16),V}function b(E,M){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==fn&&E.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function T(E){let M=E.target;M.removeEventListener("dispose",T),A(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function _(E){let M=E.target;M.removeEventListener("dispose",_),D(M)}function A(E){let M=n.get(E);if(M.__webglInit===void 0)return;let V=E.source,j=u.get(V);if(j){let et=j[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&R(E),Object.keys(j).length===0&&u.delete(V)}n.remove(E)}function R(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let V=E.source,j=u.get(V);delete j[M.__cacheKey],o.memory.textures--}function D(E){let M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let et=0;et<M.__webglFramebuffer[j].length;et++)i.deleteFramebuffer(M.__webglFramebuffer[j][et]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=E.textures;for(let j=0,et=V.length;j<et;j++){let _t=n.get(V[j]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(V[j])}n.remove(E)}let G=0;function q(){G=0}function N(){return G}function X(E){G=E}function J(){let E=G;return E>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,E}function H(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Z(E,M){let V=n.get(E);if(E.isVideoTexture&&I(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let j=E.image;if(j===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,E,M);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+M)}function k(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){$(V,E,M);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+M)}function P(E,M){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){$(V,E,M);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+M)}function F(E,M){let V=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&V.__version!==E.version){lt(V,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+M)}let B={[jl]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Ql]:i.MIRRORED_REPEAT},tt={[fn]:i.NEAREST,[X0]:i.NEAREST_MIPMAP_NEAREST,[Ga]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[Os]:i.LINEAR_MIPMAP_LINEAR},Mt={[$0]:i.NEVER,[tp]:i.ALWAYS,[J0]:i.LESS,[ph]:i.LEQUAL,[K0]:i.EQUAL,[mh]:i.GEQUAL,[j0]:i.GREATER,[Q0]:i.NOTEQUAL};function gt(E,M){if(M.type===ui&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===mn||M.magFilter===Rc||M.magFilter===Ga||M.magFilter===Os||M.minFilter===mn||M.minFilter===Rc||M.minFilter===Ga||M.minFilter===Os)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,B[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,B[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,B[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,tt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,tt[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fn||M.minFilter!==Ga&&M.minFilter!==Os||M.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function pt(E,M){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",T));let j=M.source,et=u.get(j);et===void 0&&(et={},u.set(j,et));let _t=H(M);if(_t!==E.__cacheKey){et[_t]===void 0&&(et[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[_t].usedTimes++;let vt=et[E.__cacheKey];vt!==void 0&&(et[E.__cacheKey].usedTimes--,vt.usedTimes===0&&R(M)),E.__cacheKey=_t,E.__webglTexture=et[_t].texture}return V}function W(E,M,V){return Math.floor(Math.floor(E/V)/M)}function L(E,M,V,j){let _t=E.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,V,j,M.data);else{_t.sort((Ht,It)=>Ht.start-It.start);let vt=0;for(let Ht=1;Ht<_t.length;Ht++){let It=_t[vt],Rt=_t[Ht],$t=It.start+It.count,Qt=W(Rt.start,M.width,4),re=W(It.start,M.width,4);Rt.start<=$t+1&&Qt===re&&W(Rt.start+Rt.count-1,M.width,4)===Qt?It.count=Math.max(It.count,Rt.start+Rt.count-It.start):(++vt,_t[vt]=Rt)}_t.length=vt+1;let ft=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ht=0,It=_t.length;Ht<It;Ht++){let Rt=_t[Ht],$t=Math.floor(Rt.start/4),Qt=Math.ceil(Rt.count/4),re=$t%M.width,Q=Math.floor($t/M.width),Pt=Qt,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,re),e.pixelStorei(i.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(i.TEXTURE_2D,0,re,Q,Pt,yt,V,j,M.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ft),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function $(E,M,V){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);let et=pt(E,M),_t=M.source;e.bindTexture(j,E.__webglTexture,i.TEXTURE0+V);let vt=n.get(_t);if(_t.version!==vt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let yt=de.getPrimaries(de.workingColorSpace),Lt=M.colorSpace===rs?null:de.getPrimaries(M.colorSpace),Bt=M.colorSpace===rs||yt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let mt=p(M.image,!1,s.maxTextureSize);mt=At(M,mt);let Ct=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type),It=v(M.internalFormat,Ct,Ht,M.normalized,M.colorSpace,M.isVideoTexture);gt(j,M);let Rt,$t=M.mipmaps,Qt=M.isVideoTexture!==!0,re=vt.__version===void 0||et===!0,Q=_t.dataReady,Pt=b(M,mt);if(M.isDepthTexture)It=S(M.format===ks,M.type),re&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,It,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,It,mt.width,mt.height,0,Ct,Ht,null));else if(M.isDataTexture)if($t.length>0){Qt&&re&&e.texStorage2D(i.TEXTURE_2D,Pt,It,$t[0].width,$t[0].height);for(let yt=0,Lt=$t.length;yt<Lt;yt++)Rt=$t[yt],Qt?Q&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,Ct,Ht,Rt.data):e.texImage2D(i.TEXTURE_2D,yt,It,Rt.width,Rt.height,0,Ct,Ht,Rt.data);M.generateMipmaps=!1}else Qt?(re&&e.texStorage2D(i.TEXTURE_2D,Pt,It,mt.width,mt.height),Q&&L(M,mt,Ct,Ht)):e.texImage2D(i.TEXTURE_2D,0,It,mt.width,mt.height,0,Ct,Ht,mt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,It,$t[0].width,$t[0].height,mt.depth);for(let yt=0,Lt=$t.length;yt<Lt;yt++)if(Rt=$t[yt],M.format!==fi)if(Ct!==null)if(Qt){if(Q)if(M.layerUpdates.size>0){let Bt=pf(Rt.width,Rt.height,M.format,M.type);for(let St of M.layerUpdates){let Kt=Rt.data.subarray(St*Bt/Rt.data.BYTES_PER_ELEMENT,(St+1)*Bt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,St,Rt.width,Rt.height,1,Ct,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Rt.width,Rt.height,mt.depth,Ct,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,It,Rt.width,Rt.height,mt.depth,0,Rt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Rt.width,Rt.height,mt.depth,Ct,Ht,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,It,Rt.width,Rt.height,mt.depth,0,Ct,Ht,Rt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Qt&&re&&e.texStorage2D(i.TEXTURE_2D,Pt,It,$t[0].width,$t[0].height);for(let yt=0,Lt=$t.length;yt<Lt;yt++)Rt=$t[yt],M.format!==fi?Ct!==null?Qt?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,Ct,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,It,Rt.width,Rt.height,0,Rt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?Q&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Rt.width,Rt.height,Ct,Ht,Rt.data):e.texImage2D(i.TEXTURE_2D,yt,It,Rt.width,Rt.height,0,Ct,Ht,Rt.data)}else if(M.isDataArrayTexture)if(Qt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,It,mt.width,mt.height,mt.depth),Q)if(M.layerUpdates.size>0){let yt=pf(mt.width,mt.height,M.format,M.type);for(let Lt of M.layerUpdates){let Bt=mt.data.subarray(Lt*yt/mt.data.BYTES_PER_ELEMENT,(Lt+1)*yt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,mt.width,mt.height,1,Ct,Ht,Bt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ct,Ht,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,mt.width,mt.height,mt.depth,0,Ct,Ht,mt.data);else if(M.isData3DTexture)Qt?(re&&e.texStorage3D(i.TEXTURE_3D,Pt,It,mt.width,mt.height,mt.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ct,Ht,mt.data)):e.texImage3D(i.TEXTURE_3D,0,It,mt.width,mt.height,mt.depth,0,Ct,Ht,mt.data);else if(M.isFramebufferTexture){if(re)if(Qt)e.texStorage2D(i.TEXTURE_2D,Pt,It,mt.width,mt.height);else{let yt=mt.width,Lt=mt.height;for(let Bt=0;Bt<Pt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,It,yt,Lt,0,Ct,Ht,null),yt>>=1,Lt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),mt.parentNode!==yt){yt.appendChild(mt),d.add(M),yt.onpaint=Lt=>{let Bt=Lt.changedElements;for(let St of d)Bt.includes(St.image)&&(St.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let Bt=i.RGBA,St=i.RGBA,Kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Bt,St,Kt,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if($t.length>0){if(Qt&&re){let yt=Et($t[0]);e.texStorage2D(i.TEXTURE_2D,Pt,It,yt.width,yt.height)}for(let yt=0,Lt=$t.length;yt<Lt;yt++)Rt=$t[yt],Qt?Q&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ct,Ht,Rt):e.texImage2D(i.TEXTURE_2D,yt,It,Ct,Ht,Rt);M.generateMipmaps=!1}else if(Qt){if(re){let yt=Et(mt);e.texStorage2D(i.TEXTURE_2D,Pt,It,yt.width,yt.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ht,mt)}else e.texImage2D(i.TEXTURE_2D,0,It,Ct,Ht,mt);g(M)&&y(j),vt.__version=_t.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function lt(E,M,V){if(M.image.length!==6)return;let j=pt(E,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let _t=n.get(et);if(et.version!==_t.__version||j===!0){e.activeTexture(i.TEXTURE0+V);let vt=de.getPrimaries(de.workingColorSpace),ft=M.colorSpace===rs?null:de.getPrimaries(M.colorSpace),mt=M.colorSpace===rs||vt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ct=M.isCompressedTexture||M.image[0].isCompressedTexture,Ht=M.image[0]&&M.image[0].isDataTexture,It=[];for(let St=0;St<6;St++)!Ct&&!Ht?It[St]=p(M.image[St],!0,s.maxCubemapSize):It[St]=Ht?M.image[St].image:M.image[St],It[St]=At(M,It[St]);let Rt=It[0],$t=r.convert(M.format,M.colorSpace),Qt=r.convert(M.type),re=v(M.internalFormat,$t,Qt,M.normalized,M.colorSpace),Q=M.isVideoTexture!==!0,Pt=_t.__version===void 0||j===!0,yt=et.dataReady,Lt=b(M,Rt);gt(i.TEXTURE_CUBE_MAP,M);let Bt;if(Ct){Q&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,re,Rt.width,Rt.height);for(let St=0;St<6;St++){Bt=It[St].mipmaps;for(let Kt=0;Kt<Bt.length;Kt++){let Zt=Bt[Kt];M.format!==fi?$t!==null?Q?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Zt.width,Zt.height,$t,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,re,Zt.width,Zt.height,0,Zt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Zt.width,Zt.height,$t,Qt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,re,Zt.width,Zt.height,0,$t,Qt,Zt.data)}}}else{if(Bt=M.mipmaps,Q&&Pt){Bt.length>0&&Lt++;let St=Et(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,re,St.width,St.height)}for(let St=0;St<6;St++)if(Ht){Q?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,It[St].width,It[St].height,$t,Qt,It[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,re,It[St].width,It[St].height,0,$t,Qt,It[St].data);for(let Kt=0;Kt<Bt.length;Kt++){let Oe=Bt[Kt].image[St].image;Q?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,Oe.width,Oe.height,$t,Qt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,re,Oe.width,Oe.height,0,$t,Qt,Oe.data)}}else{Q?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,$t,Qt,It[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,re,$t,Qt,It[St]);for(let Kt=0;Kt<Bt.length;Kt++){let Zt=Bt[Kt];Q?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,$t,Qt,Zt.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,re,$t,Qt,Zt.image[St])}}}g(M)&&y(i.TEXTURE_CUBE_MAP),_t.__version=et.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function dt(E,M,V,j,et,_t){let vt=r.convert(V.format,V.colorSpace),ft=r.convert(V.type),mt=v(V.internalFormat,vt,ft,V.normalized,V.colorSpace),Ct=n.get(M),Ht=n.get(V);if(Ht.__renderTarget=M,!Ct.__hasExternalTextures){let It=Math.max(1,M.width>>_t),Rt=Math.max(1,M.height>>_t);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,_t,mt,It,Rt,M.depth,0,vt,ft,null):e.texImage2D(et,_t,mt,It,Rt,0,vt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Y(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,et,Ht.__webglTexture,0,U(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,et,Ht.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(E,M,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let j=M.depthTexture,et=j&&j.isDepthTexture?j.type:null,_t=S(M.stencilBuffer,et),vt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Y(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(M),_t,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(M),_t,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_t,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,E)}else{let j=M.textures;for(let et=0;et<j.length;et++){let _t=j[et],vt=r.convert(_t.format,_t.colorSpace),ft=r.convert(_t.type),mt=v(_t.internalFormat,vt,ft,_t.normalized,_t.colorSpace);Y(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U(M),mt,M.width,M.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,U(M),mt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,mt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(E,M,V){let j=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(M.depthTexture);if(et.__renderTarget=M,(!et.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),j){if(et.__webglInit===void 0&&(et.__webglInit=!0,M.depthTexture.addEventListener("dispose",T)),et.__webglTexture===void 0){et.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),gt(i.TEXTURE_CUBE_MAP,M.depthTexture);let Ct=r.convert(M.depthTexture.format),Ht=r.convert(M.depthTexture.type),It;M.depthTexture.format===Ui?It=i.DEPTH_COMPONENT24:M.depthTexture.format===ks&&(It=i.DEPTH24_STENCIL8);for(let Rt=0;Rt<6;Rt++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,It,M.width,M.height,0,Ct,Ht,null)}}else Z(M.depthTexture,0);let _t=et.__webglTexture,vt=U(M),ft=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,mt=M.depthTexture.format===ks?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ui)Y(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ft,_t,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,ft,_t,0);else if(M.depthTexture.format===ks)Y(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ft,_t,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,ft,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(E){let M=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",et)};j.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=j}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let j=0;j<6;j++)wt(M.__webglFramebuffer[j],E,j);else{let j=E.texture.mipmaps;j&&j.length>0?wt(M.__webglFramebuffer[0],E,0):wt(M.__webglFramebuffer,E,0)}else if(V){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),bt(M.__webglDepthbuffer[j],E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,_t)}}else{let j=E.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),bt(M.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,_t)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(E,M,V){let j=n.get(E);M!==void 0&&dt(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&nt(E)}function it(E){let M=E.texture,V=n.get(E),j=n.get(M);E.addEventListener("dispose",_);let et=E.textures,_t=E.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,o.memory.textures++),_t){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let mt=0;mt<M.mipmaps.length;mt++)V.__webglFramebuffer[ft][mt]=i.createFramebuffer()}else V.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)V.__webglFramebuffer[ft]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ft=0,mt=et.length;ft<mt;ft++){let Ct=n.get(et[ft]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Y(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){let mt=et[ft];V.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let Ct=r.convert(mt.format,mt.colorSpace),Ht=r.convert(mt.type),It=v(mt.internalFormat,Ct,Ht,mt.normalized,mt.colorSpace,E.isXRRenderTarget===!0),Rt=U(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,It,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),gt(i.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)dt(V.__webglFramebuffer[ft][mt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else dt(V.__webglFramebuffer[ft],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(M)&&y(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ft=0,mt=et.length;ft<mt;ft++){let Ct=et[ft],Ht=n.get(Ct),It=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(It=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,Ht.__webglTexture),gt(It,Ct),dt(V.__webglFramebuffer,E,Ct,i.COLOR_ATTACHMENT0+ft,It,0),g(Ct)&&y(It)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ft=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,j.__webglTexture),gt(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)dt(V.__webglFramebuffer[mt],E,M,i.COLOR_ATTACHMENT0,ft,mt);else dt(V.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ft,0);g(M)&&y(ft),e.unbindTexture()}E.depthBuffer&&nt(E)}function rt(E){let M=E.textures;for(let V=0,j=M.length;V<j;V++){let et=M[V];if(g(et)){let _t=w(E),vt=n.get(et).__webglTexture;e.bindTexture(_t,vt),y(_t),e.unbindTexture()}}}let xt=[],ut=[];function O(E){if(E.samples>0){if(Y(E)===!1){let M=E.textures,V=E.width,j=E.height,et=i.COLOR_BUFFER_BIT,_t=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(E),ft=M.length>1;if(ft)for(let Ct=0;Ct<M.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let mt=E.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Ct=0;Ct<M.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);let Ht=n.get(M[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,V,j,0,0,V,j,et,i.NEAREST),a===!0&&(xt.length=0,ut.length=0,xt.push(i.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&(xt.push(_t),ut.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let Ct=0;Ct<M.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Ct]);let Ht=n.get(M[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&a){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function U(E){return Math.min(s.maxSamples,E.samples)}function Y(E){let M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function I(E){let M=o.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function At(E,M){let V=E.colorSpace,j=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==da&&V!==rs&&(de.getTransfer(V)===Te?(j!==fi||et!==Gn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",V)),M}function Et(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=q,this.getTextureUnits=N,this.setTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=P,this.setTextureCube=F,this.rebindTextures=ht,this.setupRenderTarget=it,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Y,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function jM(i,t){function e(n,s=rs){let r,o=de.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tf)return i.BYTE;if(n===ef)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===ui)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===rf)return i.ALPHA;if(n===of)return i.RGB;if(n===fi)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===ks)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Nc)return i.RG_INTEGER;if(n===Fc)return i.RGBA_INTEGER;if(n===Ha||n===Wa||n===Xa||n===qa)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===kc||n===Bc||n===zc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===Ya||n===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Gc)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wc)return r.COMPRESSED_R11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yc||n===Zc||n===$c||n===Jc||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===th)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ih)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ah||n===lh||n===ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ah)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hh||n===uh||n===Za||n===fh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`,Cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:QM,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,d=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",p=new Cf,g={},y=e.getContextAttributes(),w=null,v=null,S=[],b=[],T=new Tt,_=null,A=null,R=new zn;R.viewport=new We;let D=new zn;D.viewport=new We;let G=[R,D],q=new Ac,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let L=S[W];return L===void 0&&(L=new ao,S[W]=L),L.getTargetRaySpace()},this.getControllerGrip=function(W){let L=S[W];return L===void 0&&(L=new ao,S[W]=L),L.getGripSpace()},this.getHand=function(W){let L=S[W];return L===void 0&&(L=new ao,S[W]=L),L.getHandSpace()};function J(W){let L=b.indexOf(W.inputSource);if(L===-1)return;let $=S[L];$!==void 0&&($.update(W.inputSource,W.frame,c||o),$.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let W=0;W<S.length;W++){let L=b[W];L!==null&&(b[W]=null,S[W].disconnect(L))}N=null,X=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(w),u=null,f=null,d=null,s=null,v=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(T.width,T.height,!1),A!==null){let W=A.camera;W.fov=A.fov,W.zoom=A.zoom,W.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,lt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=y.stencil?ks:Ui,lt=y.stencil?xo:bi);let bt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vn(f.textureWidth,f.textureHeight,{format:fi,type:Gn,depthTexture:new Ps(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Vn(u.framebufferWidth,u.framebufferHeight,{format:fi,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(W){for(let L=0;L<W.removed.length;L++){let $=W.removed[L],lt=b.indexOf($);lt>=0&&(b[lt]=null,S[lt].disconnect($))}for(let L=0;L<W.added.length;L++){let $=W.added[L],lt=b.indexOf($);if(lt===-1){for(let bt=0;bt<S.length;bt++)if(bt>=b.length){b.push($),lt=bt;break}else if(b[bt]===null){b[bt]=$,lt=bt;break}if(lt===-1)break}let dt=S[lt];dt&&dt.connect($)}}let k=new z,P=new z;function F(W,L,$){k.setFromMatrixPosition(L.matrixWorld),P.setFromMatrixPosition($.matrixWorld);let lt=k.distanceTo(P),dt=L.projectionMatrix.elements,bt=$.projectionMatrix.elements,wt=dt[14]/(dt[10]-1),nt=dt[14]/(dt[10]+1),ht=(dt[9]+1)/dt[5],it=(dt[9]-1)/dt[5],rt=(dt[8]-1)/dt[0],xt=(bt[8]+1)/bt[0],ut=wt*rt,O=wt*xt,U=lt/(-rt+xt),Y=U*-rt;if(L.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Y),W.translateZ(U),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),dt[10]===-1)W.projectionMatrix.copy(L.projectionMatrix),W.projectionMatrixInverse.copy(L.projectionMatrixInverse);else{let I=wt+U,At=nt+U,Et=ut-Y,E=O+(lt-Y),M=ht*nt/At*I,V=it*nt/At*I;W.projectionMatrix.makePerspective(Et,E,M,V,I,At),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function B(W,L){L===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(L.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let L=W.near,$=W.far;p.texture!==null&&(p.depthNear>0&&(L=p.depthNear),p.depthFar>0&&($=p.depthFar)),q.near=D.near=R.near=L,q.far=D.far=R.far=$,(N!==q.near||X!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,X=q.far),q.layers.mask=W.layers.mask|6,R.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let lt=W.parent,dt=q.cameras;B(q,lt);for(let bt=0;bt<dt.length;bt++)B(dt[bt],lt);dt.length===2?F(q,R,D):q.projectionMatrix.copy(R.projectionMatrix),A===null&&W.isPerspectiveCamera&&(A={camera:W,fov:W.fov,zoom:W.zoom}),tt(W,q,lt)};function tt(W,L,$){$===null?W.matrix.copy(L.matrixWorld):(W.matrix.copy($.matrixWorld),W.matrix.invert(),W.matrix.multiply(L.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(L.projectionMatrix),W.projectionMatrixInverse.copy(L.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=so*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&u===null))return a},this.setFoveation=function(W){a=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(W){return g[W]};let Mt=null;function gt(W,L){if(h=L.getViewerPose(c||o),m=L,h!==null){let $=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let lt=!1;$.length!==q.cameras.length&&(q.cameras.length=0,lt=!0);for(let nt=0;nt<$.length;nt++){let ht=$[nt],it=null;if(u!==null)it=u.getViewport(ht);else{let xt=d.getViewSubImage(f,ht);it=xt.viewport,nt===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let rt=G[nt];rt===void 0&&(rt=new zn,rt.layers.enable(nt),rt.viewport=new We,G[nt]=rt),rt.matrix.fromArray(ht.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(ht.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(it.x,it.y,it.width,it.height),nt===0&&(q.matrix.copy(rt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),lt===!0&&q.cameras.push(rt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let nt=d.getDepthInformation($[0]);nt&&nt.isValid&&nt.texture&&p.init(nt,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let nt=0;nt<$.length;nt++){let ht=$[nt].camera;if(ht){let it=g[ht];it||(it=new Sa,g[ht]=it);let rt=d.getCameraImage(ht);it.sourceTexture=rt}}}}for(let $=0;$<S.length;$++){let lt=b[$],dt=S[$];lt!==null&&dt!==void 0&&dt.update(lt,L,c||o)}Mt&&Mt(W,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),m=null}let pt=new Np;pt.setAnimationLoop(gt),this.setAnimationLoop=function(W){Mt=W},this.dispose=function(){}}},eb=new Ce,Vp=new se;Vp.set(-1,0,0,0,1,0,0,0,1);function nb(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,uf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?a(p,g,y,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===On&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===On&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,v=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Vp),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,y){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===On&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ib(i,t,e,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(v,S){let b=S.program;n.uniformBlockBinding(v,b)}function c(v,S){let b=s[v.id];b===void 0&&(p(v),b=h(v),s[v.id]=b,v.addEventListener("dispose",y));let T=S.program;n.updateUBOMapping(v,T);let _=t.render.frame;r[v.id]!==_&&(f(v),r[v.id]=_)}function h(v){let S=d();v.__bindingPointIndex=S;let b=i.createBuffer(),T=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function d(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let S=s[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,A=b.length;_<A;_++){let R=b[_];if(Array.isArray(R))for(let D=0,G=R.length;D<G;D++)u(R[D],_,D,T);else u(R,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,b,T){if(x(v,S,b,T)===!0){let _=v.__offset,A=v.value;if(Array.isArray(A)){let R=0;for(let D=0;D<A.length;D++){let G=A[D],q=g(G);m(G,v.__data,R),typeof G!="number"&&typeof G!="boolean"&&!G.isMatrix3&&!ArrayBuffer.isView(G)&&(R+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function m(v,S,b){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,b)}function x(v,S,b,T){let _=v.value,A=S+"_"+b;if(T[A]===void 0)return typeof _=="number"||typeof _=="boolean"?T[A]=_:ArrayBuffer.isView(_)?T[A]=_.slice():T[A]=_.clone(),!0;{let R=T[A];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return T[A]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function p(v){let S=v.uniforms,b=0,T=16;for(let A=0,R=S.length;A<R;A++){let D=Array.isArray(S[A])?S[A]:[S[A]];for(let G=0,q=D.length;G<q;G++){let N=D[G],X=Array.isArray(N.value)?N.value:[N.value];for(let J=0,H=X.length;J<H;J++){let Z=X[J],k=g(Z),P=b%T,F=P%k.boundary,B=P+F;b+=F,B!==0&&T-B<k.storage&&(b+=T-B),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=k.storage}}}let _=b%T;return _>0&&(b+=T-_),v.__size=b,v.__cache={},this}function g(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",v),S}function y(v){let S=v.target;S.removeEventListener("dispose",y);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function w(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:a,update:c,dispose:w}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function rb(){return Gi===null&&(Gi=new Ma(sb,16,16,Bs,Si),Gi.name="DFG_LUT",Gi.minFilter=mn,Gi.magFilter=mn,Gi.wrapS=Li,Gi.wrapT=Li,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var vh=class{constructor(t={}){let{canvas:e=np(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=u,p=new Set([Fc,Nc,Uc]),g=new Set([Gn,bi,go,xo,Pc,Lc]),y=new Uint32Array(4),w=new Int32Array(4),v=new z,S=null,b=null,T=[],_=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,G=null,q=null,N=null,X=null;this._outputColorSpace=pn;let J=0,H=0,Z=null,k=-1,P=null,F=new We,B=new We,tt=null,Mt=new Nt(0),gt=0,pt=e.width,W=e.height,L=1,$=null,lt=null,dt=new We(0,0,pt,W),bt=new We(0,0,pt,W),wt=!1,nt=new co,ht=!1,it=!1,rt=new Ce,xt=new z,ut=new We,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},U=!1;function Y(){return Z===null?L:1}let I=n;function At(C,K){return e.getContext(C,K)}let Et,E,M,V,j,et,_t,vt,ft,mt,Ct,Ht,It,Rt,$t,Qt,re,Q,Pt,yt,Lt,Bt,St;try{let C={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Oe,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",pi,!1),I===null){let K="webgl2";if(I=At(K,C),I===null)throw At(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(C){throw e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",pi,!1),ie("WebGLRenderer: "+C.message),C}function Kt(){Et=new fv(I),Et.init(),Lt=new jM(I,Et),E=new nv(I,Et,t,Lt),M=new JM(I,Et),E.reversedDepthBuffer&&f&&M.buffers.depth.setReversed(!0),q=I.createFramebuffer(),N=I.createFramebuffer(),X=I.createFramebuffer(),V=new mv(I),j=new FM,et=new KM(I,Et,M,j,E,Lt,V),_t=new uv(R),vt=new xx(I),Bt=new tv(I,vt),ft=new dv(I,vt,V,Bt),mt=new xv(I,ft,vt,Bt,V),Q=new gv(I,E,et),$t=new iv(j),Ct=new NM(R,_t,Et,E,Bt,$t),Ht=new nb(R,j),It=new kM,Rt=new WM(Et),re=new Qy(R,_t,M,mt,m,a),Qt=new $M(R,mt,E),St=new ib(I,V,E,M),Pt=new ev(I,Et,V),yt=new pv(I,Et,V),V.programs=Ct.programs,R.capabilities=E,R.extensions=Et,R.properties=j,R.renderLists=It,R.shadowMap=Qt,R.state=M,R.info=V}x!==Gn&&(A=new yv(x,e.width,e.height,l,s,r));let Zt=new Rf(R,I);this.xr=Zt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=Et.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Et.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(pt,W,!1))},this.getSize=function(C){return C.set(pt,W)},this.setSize=function(C,K,ct=!0){if(Zt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=C,W=K,e.width=Math.floor(C*L),e.height=Math.floor(K*L),ct===!0&&(e.style.width=C+"px",e.style.height=K+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(pt*L,W*L).floor()},this.setDrawingBufferSize=function(C,K,ct){pt=C,W=K,L=ct,e.width=Math.floor(C*ct),e.height=Math.floor(K*ct),this.setViewport(0,0,C,K)},this.setEffects=function(C){if(x===Gn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let K=0;K<C.length;K++)if(C[K].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,K,ct,ot){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,K,ct,ot),M.viewport(F.copy(dt).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,K,ct,ot){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,K,ct,ot),M.scissor(B.copy(bt).multiplyScalar(L).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(C){M.setScissorTest(wt=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){lt=C},this.getClearColor=function(C){return C.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(C=!0,K=!0,ct=!0){let ot=0;if(C){let at=!1;if(Z!==null){let kt=Z.texture.format;at=p.has(kt)}if(at){let kt=Z.texture.type,Gt=g.has(kt),Ot=re.getClearColor(),Wt=re.getClearAlpha(),Jt=Ot.r,oe=Ot.g,ue=Ot.b;Gt?(y[0]=Jt,y[1]=oe,y[2]=ue,y[3]=Wt,I.clearBufferuiv(I.COLOR,0,y)):(w[0]=Jt,w[1]=oe,w[2]=ue,w[3]=Wt,I.clearBufferiv(I.COLOR,0,w))}else ot|=I.COLOR_BUFFER_BIT}K&&(ot|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(ot|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&I.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),G=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Oe,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",pi,!1),re.dispose(),It.dispose(),Rt.dispose(),j.dispose(),_t.dispose(),mt.dispose(),Bt.dispose(),St.dispose(),Ct.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",od),Zt.removeEventListener("sessionend",ad),Qs.stop()};function Oe(C){C.preventDefault(),lf("WebGLRenderer: Context Lost."),D=!0}function Se(){lf("WebGLRenderer: Context Restored."),D=!1;let C=V.autoReset,K=Qt.enabled,ct=Qt.autoUpdate,ot=Qt.needsUpdate,at=Qt.type;Kt(),V.autoReset=C,Qt.enabled=K,Qt.autoUpdate=ct,Qt.needsUpdate=ot,Qt.type=at}function pi(C){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ci(C){let K=C.target;K.removeEventListener("dispose",Ci),ig(K)}function ig(C){sg(C),j.remove(C)}function sg(C){let K=j.get(C).programs;K!==void 0&&(K.forEach(function(ct){Ct.releaseProgram(ct)}),C.isShaderMaterial&&Ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,ct,ot,at,kt){K===null&&(K=O);let Gt=at.isMesh&&at.matrixWorld.determinantAffine()<0,Ot=ag(C,K,ct,ot,at);M.setMaterial(ot,Gt);let Wt=ct.index,Jt=1;if(ot.wireframe===!0){if(Wt=ft.getWireframeAttribute(ct),Wt===void 0)return;Jt=2}let oe=ct.drawRange,ue=ct.attributes.position,Xt=oe.start*Jt,we=(oe.start+oe.count)*Jt;kt!==null&&(Xt=Math.max(Xt,kt.start*Jt),we=Math.min(we,(kt.start+kt.count)*Jt)),Wt!==null?(Xt=Math.max(Xt,0),we=Math.min(we,Wt.count)):ue!=null&&(Xt=Math.max(Xt,0),we=Math.min(we,ue.count));let nn=we-Xt;if(nn<0||nn===1/0)return;Bt.setup(at,ot,Ot,ct,Wt);let Ve,Ue=Pt;if(Wt!==null&&(Ve=vt.get(Wt),Ue=yt,Ue.setIndex(Ve)),at.isMesh)ot.wireframe===!0?(M.setLineWidth(ot.wireframeLinewidth*Y()),Ue.setMode(I.LINES)):Ue.setMode(I.TRIANGLES);else if(at.isLine){let vn=ot.linewidth;vn===void 0&&(vn=1),M.setLineWidth(vn*Y()),at.isLineSegments?Ue.setMode(I.LINES):at.isLineLoop?Ue.setMode(I.LINE_LOOP):Ue.setMode(I.LINE_STRIP)}else at.isPoints?Ue.setMode(I.POINTS):at.isSprite&&Ue.setMode(I.TRIANGLES);if(at.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Ue.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let vn=at._multiDrawStarts,Vt=at._multiDrawCounts,In=at._multiDrawCount,ye=Wt?vt.get(Wt).bytesPerElement:1,li=j.get(ot).currentProgram.getUniforms();for(let Ri=0;Ri<In;Ri++)li.setValue(I,"_gl_DrawID",Ri),Ue.render(vn[Ri]/ye,Vt[Ri])}else if(at.isInstancedMesh)Ue.renderInstances(Xt,nn,at.count);else if(ct.isInstancedBufferGeometry){let vn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Vt=Math.min(ct.instanceCount,vn);Ue.renderInstances(Xt,nn,Vt)}else Ue.render(Xt,nn)};function rd(C,K,ct,ot){G!==null&&C.isNodeMaterial&&G.setObject(ot,C),ht===!0&&$t.setState(C,ct,!1),C.transparent===!0&&C.side===Pe&&C.forceSinglePass===!1?(C.side=On,C.needsUpdate=!0,fl(C,K,ot),C.side=Bi,C.needsUpdate=!0,fl(C,K,ot),C.side=Pe):fl(C,K,ot)}this.compile=function(C,K,ct=null){ct===null&&(ct=C),G!==null&&G.renderStart(C,K,ct),b=Rt.get(ct),b.init(K),_.push(b),ct.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),C!==ct&&C.traverseVisible(function(at){at.isLight&&at.layers.test(K.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),it=this.localClippingEnabled,ht=$t.init(this.clippingPlanes,it),ht===!0&&$t.setGlobalState(this.clippingPlanes,K),G!==null&&Qt.render(b.state.shadowsArray,ct,K);let ot=new Set;return C.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let kt=at.material;if(kt)if(Array.isArray(kt))for(let Gt=0;Gt<kt.length;Gt++){let Ot=kt[Gt];rd(Ot,ct,K,at),ot.add(Ot)}else rd(kt,ct,K,at),ot.add(kt)}),b=_.pop(),G!==null&&G.renderEnd(),ot},this.compileAsync=function(C,K,ct=null){let ot=this.compile(C,K,ct);return new Promise(at=>{function kt(){if(ot.forEach(function(Gt){let Wt=j.get(Gt).currentProgram;(Wt===void 0||Wt.isReady())&&ot.delete(Gt)}),ot.size===0){at(C);return}setTimeout(kt,10)}Et.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Gh=null;function rg(C){Gh&&Gh(C)}function od(){Qs.stop()}function ad(){Qs.start()}let Qs=new Np;Qs.setAnimationLoop(rg),typeof self<"u"&&Qs.setContext(self),this.setAnimationLoop=function(C){Gh=C,Zt.setAnimationLoop(C),C===null?Qs.stop():Qs.start()},Zt.addEventListener("sessionstart",od),Zt.addEventListener("sessionend",ad),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;G!==null&&G.renderStart(C,K);let ct=Zt.enabled===!0&&Zt.isPresenting===!0,ot=A!==null&&(Z===null||ct)&&A.begin(R,Z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(K),K=Zt.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,K,Z),b=Rt.get(C,_.length),b.init(K),b.state.textureUnits=et.getTextureUnits(),_.push(b),rt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),nt.setFromProjectionMatrix(rt,_i,K.reversedDepth),it=this.localClippingEnabled,ht=$t.init(this.clippingPlanes,it),S=It.get(C,T.length),S.init(),T.push(S),Zt.enabled===!0&&Zt.isPresenting===!0){let Gt=R.xr.getDepthSensingMesh();Gt!==null&&Hh(Gt,K,-1/0,R.sortObjects)}Hh(C,K,0,R.sortObjects),S.finish(),G!==null&&G.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort($,lt),U=Zt.enabled===!1||Zt.isPresenting===!1||Zt.hasDepthSensing()===!1,U&&re.addToRenderList(S,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ht===!0&&$t.beginShadows();let at=b.state.shadowsArray;if(Qt.render(at,C,K),ht===!0&&$t.endShadows(),(ot&&A.hasRenderPass())===!1){let Gt=S.opaque,Ot=S.transmissive;if(b.setupLights(),K.isArrayCamera){let Wt=K.cameras;if(Ot.length>0)for(let Jt=0,oe=Wt.length;Jt<oe;Jt++){let ue=Wt[Jt];cd(Gt,Ot,C,ue)}U&&re.render(C);for(let Jt=0,oe=Wt.length;Jt<oe;Jt++){let ue=Wt[Jt];ld(S,C,ue,ue.viewport)}}else Ot.length>0&&cd(Gt,Ot,C,K),U&&re.render(C),ld(S,C,K)}Z!==null&&H===0&&(et.updateMultisampleRenderTarget(Z),et.updateRenderTargetMipmap(Z)),ot&&A.end(R),C.isScene===!0&&C.onAfterRender(R,C,K),Bt.resetDefaultState(),k=-1,P=null,_.pop(),_.length>0?(b=_[_.length-1],et.setTextureUnits(b.state.textureUnits),ht===!0&&$t.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,T.pop(),T.length>0?S=T[T.length-1]:S=null,G!==null&&G.renderEnd()};function Hh(C,K,ct,ot){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)ct=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLightProbeGrid)b.pushLightProbeGrid(C);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(nt)){ot&&ut.setFromMatrixPosition(C.matrixWorld).applyMatrix4(rt);let Gt=mt.update(C),Ot=C.material;Ot.visible&&S.push(C,Gt,Ot,ct,ut.z,null,K)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(nt))){let Gt=mt.update(C),Ot=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ut.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),ut.copy(Gt.boundingSphere.center)),ut.applyMatrix4(C.matrixWorld).applyMatrix4(rt)),Array.isArray(Ot)){let Wt=Gt.groups;for(let Jt=0,oe=Wt.length;Jt<oe;Jt++){let ue=Wt[Jt],Xt=Ot[ue.materialIndex];Xt&&Xt.visible&&S.push(C,Gt,Xt,ct,ut.z,ue,K)}}else Ot.visible&&S.push(C,Gt,Ot,ct,ut.z,null,K)}}let kt=C.children;for(let Gt=0,Ot=kt.length;Gt<Ot;Gt++)Hh(kt[Gt],K,ct,ot)}function ld(C,K,ct,ot){let{opaque:at,transmissive:kt,transparent:Gt}=C;b.setupLightsView(ct),ht===!0&&$t.setGlobalState(R.clippingPlanes,ct),ot&&M.viewport(F.copy(ot)),at.length>0&&ul(at,K,ct),kt.length>0&&ul(kt,K,ct),Gt.length>0&&ul(Gt,K,ct),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function cd(C,K,ct,ot){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ot.id]===void 0){let Xt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ot.id]=new Vn(1,1,{generateMipmaps:!0,type:Xt?Si:Gn,minFilter:Os,samples:Math.max(4,E.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let kt=b.state.transmissionRenderTarget[ot.id],Gt=ot.viewport||F;kt.setSize(Gt.z*R.transmissionResolutionScale,Gt.w*R.transmissionResolutionScale);let Ot=R.getRenderTarget(),Wt=R.getActiveCubeFace(),Jt=R.getActiveMipmapLevel();R.setRenderTarget(kt),R.getClearColor(Mt),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),U&&re.render(ct);let oe=R.toneMapping;R.toneMapping=Mi;let ue=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),b.setupLightsView(ot),ht===!0&&$t.setGlobalState(R.clippingPlanes,ot),ul(C,ct,ot),et.updateMultisampleRenderTarget(kt),et.updateRenderTargetMipmap(kt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let we=0,nn=K.length;we<nn;we++){let Ve=K[we],{object:Ue,geometry:vn,material:Vt,group:In}=Ve;if(Vt.side===Pe&&Ue.layers.test(ot.layers)){let ye=Vt.side;Vt.side=On,Vt.needsUpdate=!0,hd(Ue,ct,ot,vn,Vt,In),Vt.side=ye,Vt.needsUpdate=!0,Xt=!0}}Xt===!0&&(et.updateMultisampleRenderTarget(kt),et.updateRenderTargetMipmap(kt))}R.setRenderTarget(Ot,Wt,Jt),R.setClearColor(Mt,gt),ue!==void 0&&(ot.viewport=ue),R.toneMapping=oe}function ul(C,K,ct){let ot=K.isScene===!0?K.overrideMaterial:null;for(let at=0,kt=C.length;at<kt;at++){let Gt=C[at],{object:Ot,geometry:Wt,group:Jt}=Gt,oe=Gt.material;oe.allowOverride===!0&&ot!==null&&(oe=ot),Ot.layers.test(ct.layers)&&hd(Ot,K,ct,Wt,oe,Jt)}}function hd(C,K,ct,ot,at,kt){G!==null&&at.isNodeMaterial&&G.setObject(C,at),C.onBeforeRender(R,K,ct,ot,at,kt),C.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),at.onBeforeRender(R,K,ct,ot,C,kt),at.transparent===!0&&at.side===Pe&&at.forceSinglePass===!1?(at.side=On,at.needsUpdate=!0,R.renderBufferDirect(ct,K,ot,at,C,kt),at.side=Bi,at.needsUpdate=!0,R.renderBufferDirect(ct,K,ot,at,C,kt),at.side=Pe):R.renderBufferDirect(ct,K,ot,at,C,kt),C.onAfterRender(R,K,ct,ot,at,kt)}function fl(C,K,ct){K.isScene!==!0&&(K=O);let ot=j.get(C),at=b.state.lights,kt=b.state.shadowsArray,Gt=at.state.version,Ot=Ct.getParameters(C,at.state,kt,K,ct,b.state.lightProbeGridArray),Wt=Ct.getProgramCacheKey(Ot),Jt=ot.programs;ot.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?K.environment:null,ot.fog=K.fog;let oe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ot.envMap=_t.get(C.envMap||ot.environment,oe),ot.envMapRotation=ot.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,Jt===void 0&&(C.addEventListener("dispose",Ci),Jt=new Map,ot.programs=Jt);let ue=Jt.get(Wt);if(ue!==void 0){if(ot.currentProgram===ue&&ot.lightsStateVersion===Gt)return fd(C,Ot),ue}else Ot.uniforms=Ct.getUniforms(C),G!==null&&C.isNodeMaterial&&G.build(C,ct,Ot),C.onBeforeCompile(Ot,R),ue=Ct.acquireProgram(Ot,Wt),Jt.set(Wt,ue),ot.uniforms=Ot.uniforms;let Xt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Xt.clippingPlanes=$t.uniform),fd(C,Ot),ot.needsLights=cg(C),ot.lightsStateVersion=Gt,ot.needsLights&&(Xt.ambientLightColor.value=at.state.ambient,Xt.lightProbe.value=at.state.probe,Xt.sunLights.value=at.state.sun,Xt.sunLightShadows.value=at.state.sunShadow,Xt.directionalLights.value=at.state.directional,Xt.directionalLightShadows.value=at.state.directionalShadow,Xt.spotLights.value=at.state.spot,Xt.spotLightShadows.value=at.state.spotShadow,Xt.rectAreaLights.value=at.state.rectArea,Xt.ltc_1.value=at.state.rectAreaLTC1,Xt.ltc_2.value=at.state.rectAreaLTC2,Xt.pointLights.value=at.state.point,Xt.pointLightShadows.value=at.state.pointShadow,Xt.hemisphereLights.value=at.state.hemi,Xt.sunShadowMatrix.value=at.state.sunShadowMatrix,Xt.sunShadowCascade.value=at.state.sunShadowCascade,Xt.directionalShadowMatrix.value=at.state.directionalShadowMatrix,Xt.spotLightMatrix.value=at.state.spotLightMatrix,Xt.spotLightMap.value=at.state.spotLightMap,Xt.pointShadowMatrix.value=at.state.pointShadowMatrix),ot.lightProbeGrid=b.state.lightProbeGridArray.length>0,ot.currentProgram=ue,ot.uniformsList=null,ue}function ud(C){if(C.uniformsList===null){let K=C.currentProgram.getUniforms();C.uniformsList=Mo.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function fd(C,K){let ct=j.get(C);ct.outputColorSpace=K.outputColorSpace,ct.batching=K.batching,ct.batchingColor=K.batchingColor,ct.instancing=K.instancing,ct.instancingColor=K.instancingColor,ct.instancingMorph=K.instancingMorph,ct.skinning=K.skinning,ct.morphTargets=K.morphTargets,ct.morphNormals=K.morphNormals,ct.morphColors=K.morphColors,ct.morphTargetsCount=K.morphTargetsCount,ct.numClippingPlanes=K.numClippingPlanes,ct.numIntersection=K.numClipIntersection,ct.vertexAlphas=K.vertexAlphas,ct.vertexTangents=K.vertexTangents,ct.toneMapping=K.toneMapping}function og(C,K){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;v.setFromMatrixPosition(K.matrixWorld);for(let ct=0,ot=C.length;ct<ot;ct++){let at=C[ct];if(at.texture!==null&&at.boundingBox.containsPoint(v))return at}return null}function ag(C,K,ct,ot,at){K.isScene!==!0&&(K=O),et.resetTextureUnits();let kt=K.fog,Gt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?K.environment:null,Ot=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:de.workingColorSpace,Wt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Jt=_t.get(ot.envMap||Gt,Wt),oe=ot.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ue=!!ct.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Xt=!!ct.morphAttributes.position,we=!!ct.morphAttributes.normal,nn=!!ct.morphAttributes.color,Ve=Mi;ot.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ve=R.toneMapping);let Ue=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,vn=Ue!==void 0?Ue.length:0,Vt=j.get(ot),In=b.state.lights;if(ht===!0&&(it===!0||C!==P)){let ke=C===P&&ot.id===k;$t.setState(ot,C,ke)}let ye=!1;ot.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==In.state.version||Vt.outputColorSpace!==Ot||at.isBatchedMesh&&Vt.batching===!1||!at.isBatchedMesh&&Vt.batching===!0||at.isBatchedMesh&&Vt.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&Vt.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&Vt.instancing===!1||!at.isInstancedMesh&&Vt.instancing===!0||at.isSkinnedMesh&&Vt.skinning===!1||!at.isSkinnedMesh&&Vt.skinning===!0||at.isInstancedMesh&&Vt.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&Vt.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&Vt.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&Vt.instancingMorph===!1&&at.morphTexture!==null||Vt.envMap!==Jt||ot.fog===!0&&Vt.fog!==kt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==$t.numPlanes||Vt.numIntersection!==$t.numIntersection)||Vt.vertexAlphas!==oe||Vt.vertexTangents!==ue||Vt.morphTargets!==Xt||Vt.morphNormals!==we||Vt.morphColors!==nn||Vt.toneMapping!==Ve||Vt.morphTargetsCount!==vn||!!Vt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ye=!0):(ye=!0,Vt.__version=ot.version);let li=Vt.currentProgram;ye===!0&&(li=fl(ot,K,at),G&&ot.isNodeMaterial&&G.onUpdateProgram(ot,li,Vt));let Ri=!1,xs=!1,Lr=!1,Ee=li.getUniforms(),Qe=Vt.uniforms;if(M.useProgram(li.program)&&(Ri=!0,xs=!0,Lr=!0),ot.id!==k&&(k=ot.id,xs=!0),Vt.needsLights){let ke=og(b.state.lightProbeGridArray,at);Vt.lightProbeGrid!==ke&&(Vt.lightProbeGrid=ke,xs=!0)}if(Ri||P!==C){M.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ee.setValue(I,"projectionMatrix",C.projectionMatrix),Ee.setValue(I,"viewMatrix",C.matrixWorldInverse);let ys=Ee.map.cameraPosition;ys!==void 0&&ys.setValue(I,xt.setFromMatrixPosition(C.matrixWorld)),E.logarithmicDepthBuffer&&Ee.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ee.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),P!==C&&(P=C,xs=!0,Lr=!0)}if(Vt.needsLights&&(In.state.sunShadowMap.length>0&&Ee.setValue(I,"sunShadowMap",In.state.sunShadowMap,et),In.state.directionalShadowMap.length>0&&Ee.setValue(I,"directionalShadowMap",In.state.directionalShadowMap,et),In.state.spotShadowMap.length>0&&Ee.setValue(I,"spotShadowMap",In.state.spotShadowMap,et),In.state.pointShadowMap.length>0&&Ee.setValue(I,"pointShadowMap",In.state.pointShadowMap,et)),at.isSkinnedMesh){Ee.setOptional(I,at,"bindMatrix"),Ee.setOptional(I,at,"bindMatrixInverse");let ke=at.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Ee.setValue(I,"boneTexture",ke.boneTexture,et))}at.isBatchedMesh&&(Ee.setOptional(I,at,"batchingTexture"),Ee.setValue(I,"batchingTexture",at._matricesTexture,et),Ee.setOptional(I,at,"batchingIdTexture"),Ee.setValue(I,"batchingIdTexture",at._indirectTexture,et),Ee.setOptional(I,at,"batchingColorTexture"),at._colorsTexture!==null&&Ee.setValue(I,"batchingColorTexture",at._colorsTexture,et));let _s=ct.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Q.update(at,ct,li),(xs||Vt.receiveShadow!==at.receiveShadow)&&(Vt.receiveShadow=at.receiveShadow,Ee.setValue(I,"receiveShadow",at.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&K.environment!==null&&(Qe.envMapIntensity.value=K.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=rb()),xs){if(Ee.setValue(I,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&lg(Qe,Lr),kt&&ot.fog===!0&&Ht.refreshFogUniforms(Qe,kt),Ht.refreshMaterialUniforms(Qe,ot,L,W,b.state.transmissionRenderTarget[C.id]),Vt.needsLights&&Vt.lightProbeGrid){let ke=Vt.lightProbeGrid;Qe.probesSH.value=ke.texture,Qe.probesMin.value.copy(ke.boundingBox.min),Qe.probesMax.value.copy(ke.boundingBox.max),Qe.probesResolution.value.copy(ke.resolution)}Mo.upload(I,ud(Vt),Qe,et)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Mo.upload(I,ud(Vt),Qe,et),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ee.setValue(I,"center",at.center),Ee.setValue(I,"modelViewMatrix",at.modelViewMatrix),Ee.setValue(I,"normalMatrix",at.normalMatrix),Ee.setValue(I,"modelMatrix",at.matrixWorld),ot.uniformsGroups!==void 0){let ke=ot.uniformsGroups;for(let ys=0,Dr=ke.length;ys<Dr;ys++){let pd=ke[ys];St.update(pd,li),St.bind(pd,li)}}return li}function lg(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.sunLights.needsUpdate=K,C.sunLightShadows.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function cg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(C,K,ct){let ot=j.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),j.get(C.texture).__webglTexture=K,j.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ct,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,K){let ct=j.get(C);ct.__webglFramebuffer=K,ct.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,ct=0){Z=C,J=K,H=ct;let ot=null,at=!1,kt=!1;if(C){let Ot=j.get(C);if(Ot.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(I.FRAMEBUFFER,Ot.__webglFramebuffer),F.copy(C.viewport),B.copy(C.scissor),tt=C.scissorTest,M.viewport(F),M.scissor(B),M.setScissorTest(tt),k=-1;return}else if(Ot.__webglFramebuffer===void 0)et.setupRenderTarget(C);else if(Ot.__hasExternalTextures)et.rebindTextures(C,j.get(C.texture).__webglTexture,j.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let oe=C.depthTexture;if(Ot.__boundDepthTexture!==oe){if(oe!==null&&j.has(oe)&&(C.width!==oe.image.width||C.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(C)}}let Wt=C.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(kt=!0);let Jt=j.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Jt[K])?ot=Jt[K][ct]:ot=Jt[K],at=!0):C.samples>0&&et.useMultisampledRTT(C)===!1?ot=j.get(C).__webglMultisampledFramebuffer:Array.isArray(Jt)?ot=Jt[ct]:ot=Jt,F.copy(C.viewport),B.copy(C.scissor),tt=C.scissorTest}else F.copy(dt).multiplyScalar(L).floor(),B.copy(bt).multiplyScalar(L).floor(),tt=wt;if(ct!==0&&(ot=q),M.bindFramebuffer(I.FRAMEBUFFER,ot)&&M.drawBuffers(C,ot),M.viewport(F),M.scissor(B),M.setScissorTest(tt),at){let Ot=j.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ot.__webglTexture,ct)}else if(kt){let Ot=K;for(let Wt=0;Wt<C.textures.length;Wt++){let Jt=j.get(C.textures[Wt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Wt,Jt.__webglTexture,ct,Ot)}}else if(C!==null&&ct!==0){let Ot=j.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ot.__webglTexture,ct)}k=-1};function dd(C){let K=j.get(C);return(K.__readFormat!==C.format||K.__readType!==C.type)&&(K.__readFormat=C.format,K.__readType=C.type,K.__formatReadable=E.textureFormatReadable(C.format),K.__typeReadable=E.textureTypeReadable(C.type)),K}this.readRenderTargetPixels=function(C,K,ct,ot,at,kt,Gt,Ot=0){if(!(C&&C.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Wt=Wt[Gt]),Wt){M.bindFramebuffer(I.FRAMEBUFFER,Wt);try{let Jt=C.textures[Ot],oe=Jt.format,ue=Jt.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ot);let Xt=dd(Jt);if(Xt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ot&&ct>=0&&ct<=C.height-at&&I.readPixels(K,ct,ot,at,Lt.convert(oe),Lt.convert(ue),kt)}finally{let Jt=Z!==null?j.get(Z).__webglFramebuffer:null;M.bindFramebuffer(I.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(C,K,ct,ot,at,kt,Gt,Ot=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=j.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Wt=Wt[Gt]),Wt)if(K>=0&&K<=C.width-ot&&ct>=0&&ct<=C.height-at){M.bindFramebuffer(I.FRAMEBUFFER,Wt);let Jt=C.textures[Ot],oe=Jt.format,ue=Jt.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ot);let Xt=dd(Jt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,we),I.bufferData(I.PIXEL_PACK_BUFFER,kt.byteLength,I.STREAM_READ),I.readPixels(K,ct,ot,at,Lt.convert(oe),Lt.convert(ue),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let nn=Z!==null?j.get(Z).__webglFramebuffer:null;M.bindFramebuffer(I.FRAMEBUFFER,nn);let Ve=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await sp(I,Ve,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,we),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,kt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(we),I.deleteSync(Ve),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,K=null,ct=0){let ot=Math.pow(2,-ct),at=Math.floor(C.image.width*ot),kt=Math.floor(C.image.height*ot),Gt=K!==null?K.x:0,Ot=K!==null?K.y:0;et.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,ct,0,0,Gt,Ot,at,kt),M.unbindTexture()},this.copyTextureToTexture=function(C,K,ct=null,ot=null,at=0,kt=0){let Gt,Ot,Wt,Jt,oe,ue,Xt,we,nn,Ve=C.isCompressedTexture?C.mipmaps[kt]:C.image;if(ct!==null)Gt=ct.max.x-ct.min.x,Ot=ct.max.y-ct.min.y,Wt=ct.isBox3?ct.max.z-ct.min.z:1,Jt=ct.min.x,oe=ct.min.y,ue=ct.isBox3?ct.min.z:0;else{let Qe=Math.pow(2,-at);Gt=Math.floor(Ve.width*Qe),Ot=Math.floor(Ve.height*Qe),C.isDataArrayTexture?Wt=Ve.depth:C.isData3DTexture?Wt=Math.floor(Ve.depth*Qe):Wt=1,Jt=0,oe=0,ue=0}ot!==null?(Xt=ot.x,we=ot.y,nn=ot.z):(Xt=0,we=0,nn=0);let Ue=Lt.convert(K.format),vn=Lt.convert(K.type),Vt;K.isData3DTexture?(et.setTexture3D(K,0),Vt=I.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(et.setTexture2DArray(K,0),Vt=I.TEXTURE_2D_ARRAY):(et.setTexture2D(K,0),Vt=I.TEXTURE_2D),M.activeTexture(I.TEXTURE0),M.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,K.flipY),M.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),M.pixelStorei(I.UNPACK_ALIGNMENT,K.unpackAlignment);let In=M.getParameter(I.UNPACK_ROW_LENGTH),ye=M.getParameter(I.UNPACK_IMAGE_HEIGHT),li=M.getParameter(I.UNPACK_SKIP_PIXELS),Ri=M.getParameter(I.UNPACK_SKIP_ROWS),xs=M.getParameter(I.UNPACK_SKIP_IMAGES);M.pixelStorei(I.UNPACK_ROW_LENGTH,Ve.width),M.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ve.height),M.pixelStorei(I.UNPACK_SKIP_PIXELS,Jt),M.pixelStorei(I.UNPACK_SKIP_ROWS,oe),M.pixelStorei(I.UNPACK_SKIP_IMAGES,ue);let Lr=C.isDataArrayTexture||C.isData3DTexture,Ee=K.isDataArrayTexture||K.isData3DTexture;if(C.isDepthTexture){let Qe=j.get(C),_s=j.get(K),ke=j.get(Qe.__renderTarget),ys=j.get(_s.__renderTarget);M.bindFramebuffer(I.READ_FRAMEBUFFER,ke.__webglFramebuffer),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let Dr=0;Dr<Wt;Dr++)Lr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,j.get(C).__webglTexture,at,ue+Dr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,j.get(K).__webglTexture,kt,nn+Dr)),I.blitFramebuffer(Jt,oe,Gt,Ot,Xt,we,Gt,Ot,I.DEPTH_BUFFER_BIT,I.NEAREST);M.bindFramebuffer(I.READ_FRAMEBUFFER,null),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(at!==0||C.isRenderTargetTexture||j.has(C)){let Qe=j.get(C),_s=j.get(K);M.bindFramebuffer(I.READ_FRAMEBUFFER,N),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,X);for(let ke=0;ke<Wt;ke++)Lr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qe.__webglTexture,at,ue+ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Qe.__webglTexture,at),Ee?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_s.__webglTexture,kt,nn+ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_s.__webglTexture,kt),at!==0?I.blitFramebuffer(Jt,oe,Gt,Ot,Xt,we,Gt,Ot,I.COLOR_BUFFER_BIT,I.NEAREST):Ee?I.copyTexSubImage3D(Vt,kt,Xt,we,nn+ke,Jt,oe,Gt,Ot):I.copyTexSubImage2D(Vt,kt,Xt,we,Jt,oe,Gt,Ot);M.bindFramebuffer(I.READ_FRAMEBUFFER,null),M.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ee?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(Vt,kt,Xt,we,nn,Gt,Ot,Wt,Ue,vn,Ve.data):K.isCompressedArrayTexture?I.compressedTexSubImage3D(Vt,kt,Xt,we,nn,Gt,Ot,Wt,Ue,Ve.data):I.texSubImage3D(Vt,kt,Xt,we,nn,Gt,Ot,Wt,Ue,vn,Ve):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,kt,Xt,we,Gt,Ot,Ue,vn,Ve.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,kt,Xt,we,Ve.width,Ve.height,Ue,Ve.data):I.texSubImage2D(I.TEXTURE_2D,kt,Xt,we,Gt,Ot,Ue,vn,Ve);M.pixelStorei(I.UNPACK_ROW_LENGTH,In),M.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye),M.pixelStorei(I.UNPACK_SKIP_PIXELS,li),M.pixelStorei(I.UNPACK_SKIP_ROWS,Ri),M.pixelStorei(I.UNPACK_SKIP_IMAGES,xs),kt===0&&K.generateMipmaps&&I.generateMipmap(Vt),M.unbindTexture()},this.initRenderTarget=function(C){j.get(C).__webglFramebuffer===void 0&&et.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?et.setTextureCube(C,0):C.isData3DTexture?et.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?et.setTexture2DArray(C,0):et.setTexture2D(C,0),M.unbindTexture()},this.resetState=function(){J=0,H=0,Z=null,M.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};function zs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new ve,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[f].attributes.position.count}a.setIndex(d)}for(let h in r){let d=Gp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][f]);let m=Gp(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(m)}}}return a}function Gp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new Ne(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=a/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){let x=h.getComponent(f,m);l.setComponent(f+d,m,x)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Hp={duelist:{width:.32,hips:.17,arm:.86,boot:.105,dark:795696,cloth:2312283,armor:3765123,trim:11137756,accent:1166777,light:10878959,skin:14263425,shade:9920086,hair:4466463},breaker:{width:.45,hips:.23,arm:1.28,boot:.145,dark:2432040,cloth:5056824,armor:10045750,trim:16757627,accent:14371367,light:16767138,skin:11827031,shade:6897997,hair:3876661},arcanist:{width:.33,hips:.18,arm:.93,boot:.1,dark:2168120,cloth:4665444,armor:6635664,trim:15385211,accent:11631850,light:16374783,skin:10842713,shade:6439764,hair:14861779},ranger:{width:.28,hips:.174,arm:.82,boot:.096,dark:2108712,cloth:3041085,armor:6657604,trim:15780215,accent:11066465,light:15269800,skin:14854279,shade:12153942,hair:11948073},shade:{width:.265,hips:.152,arm:.83,boot:.092,dark:2168352,cloth:4268076,armor:7417921,trim:13800589,accent:13120854,light:16750753,skin:13276803,shade:8080982,hair:2102561},warden:{width:.405,hips:.218,arm:1.18,boot:.13,dark:1516354,cloth:2506361,armor:4024244,trim:15517308,accent:5410282,light:14543615,skin:11847387,shade:4609652,hair:2437967}},Mr=i=>Math.max(0,Math.min(1,i)),ri=i=>{let t=Mr(i);return t*t*(3-2*t)},Wp=_o.lerp,Yp=new z(0,1,0),ob=new z(0,-1,0);function If(i,t=0,e=0,n=0){let s=new pe;return s.position.set(t,e,n),i.add(s),s}function So(i,t,e,n,s,r,o=0,l=0,a=0){let c=e.index?e.toNonIndexed():e;c!==e&&e.dispose(),c.deleteAttribute("uv"),c.rotateX(o).rotateY(l).rotateZ(a).translate(n,s,r);let h=new Nt(t),d=new Float32Array(3*c.attributes.position.count);for(let f=0;f<d.length;f+=3)h.toArray(d,f);c.setAttribute("color",new Ne(d,3)),i.pieces.push(c)}function He(i,t,e,n,s,r,o,l,a=0,c=0,h=0){So(i,t,new En(r,o,l),e,n,s,a,c,h)}function le(i,t,e,n,s,r,o,l,a=0,c=0,h=0){So(i,t,new vi(1,0).scale(r,o,l),e,n,s,a,c,h)}function Le(i,t,e,n,s,r,o,l,a=1,c=8,h=0){let d=new xn(r,o,l,c).scale(1,1,a);So(i,t,d,e,n,s,0,0,h)}function ce(i,t,e,n,s,r,o=6){let l=new z(...e),a=new z(...n).sub(l),c=new xn(r,s,a.length(),o),h=new gn().setFromUnitVectors(Yp,a.clone().normalize());c.applyQuaternion(h),l.addScaledVector(a,.5),So(i,t,c,l.x,l.y,l.z)}function Fe(i,t,e,n,s,r=0,o=0,l=0){let a=new yi;a.moveTo(...e[0]);for(let h of e.slice(1))a.lineTo(...h);a.closePath();let c=new dr(a,{depth:s,bevelEnabled:!1});So(i,t,c,r,o,n,0,0,l)}function Lf(i,t,e,n,s,r,o,l=0,a=0){So(i,t,new ki(r,o,5,18),e,n,s,l,a)}function as(i,t,e,n,s,r){let o=[[0,r],[r*.68,0],[0,-r],[-r*.68,0]];Fe(i,t.trim,o,s,.02,e,n),le(i,t.light,e,n,s+.027,r*.36,r*.58,r*.24)}function ab(i,t,e){let n=t.width;if(Le(i,t.cloth,0,.335,0,n,n*.63,.59,.72,10),Le(i,t.dark,0,.11,0,n*.73,n*.73,.12,.78,10),Le(i,t.trim,0,.153,0,n*.74,n*.74,.022,.79,10),as(i,t,0,.113,n*.58,.052),e==="breaker"){le(i,t.armor,0,.444,.125,.43,.235,.232);let s=[[-.32,.07],[0,-.032],[.32,.07],[.25,-.01],[0,-.1],[-.25,-.01]];for(let r=0;r<3;r++)Fe(i,r===0?t.trim:t.dark,s,.287,.027,0,.495-r*.09);as(i,t,0,.518,.321,.075),Le(i,t.dark,0,.654,0,.224,.264,.108,.9,10),He(i,t.accent,.05,.009,.27,.222,.285,.04,-.12,0,-.14);return}if(e==="ranger"){Fe(i,t.armor,[[-.262,.59],[.214,.582],[.188,.235],[0,.172],[-.185,.258]],.155,.036),ce(i,6505519,[-.24,.605,.188],[.162,.183,.202],.036,.028),as(i,t,-.11,.477,.215,.045),ce(i,6898734,[-.255,.94,-.257],[.186,.116,-.231],.094,.077,8),ce(i,t.trim,[-.255,.94,-.257],[-.221,.876,-.255],.099,.099,8);for(let s of[-.057,0,.052])ce(i,t.trim,[-.223+s,.884,-.253],[-.389+s,1.194,-.269],.013,.013),le(i,t.light,-.365+s,1.164,-.267,.033,.075,.018,0,0,.49);return}if(e==="shade"){Fe(i,t.armor,[[-.325,.606],[.29,.625],[.259,.482],[.08,.432],[-.275,.512]],.145,.055);for(let s of[-1,1])ce(i,t.dark,[s*.263,.55,.195],[-s*.168,.187,.162],.037,.028),ce(i,t.accent,[s*.25,.523,.22],[-s*.162,.193,.182],.009,.009);return}if(e==="warden"){let s=[[-.358,.572],[-.23,.651],[.23,.651],[.358,.572],[.27,.314],[0,.206],[-.27,.314]];Fe(i,t.skin,s,.17,.12),Fe(i,t.armor,s.map(([r,o])=>[r*.91,o*.86+.054]),.29,.034),as(i,t,0,.494,.329,.123);for(let r of[-1,1])ce(i,t.trim,[r*.311,.52,.32],[0,.283,.322],.015,.015);Le(i,t.skin,0,.646,0,.18,.235,.095,.85,10);return}for(let s of[-1,1]){let r=[s*n*.83,.59],o=[s*(e==="duelist"?-.11:.06),.245];Fe(i,t.armor,[r,[s*n,.515],[s*n*.67,.245],o],.168,.022),ce(i,t.trim,[...r,.195],[...o,.195],.013,.017)}if(e==="duelist")Le(i,t.accent,0,.657,.005,.177,.243,.13,.91,9,-.13),Fe(i,1485994,[[-.22,.062],[.206,.1],[.13,-.045],[.027,-.102],[-.115,-.042]],.166,.06,0,.617),He(i,t.light,.035,.652,.232,.214,.023,.008,0,0,.12);else{Le(i,t.dark,0,.625,0,.153,.223,.106,.92,10),as(i,t,0,.512,.199,.085);for(let s of[-.2,.2])ce(i,t.trim,[s,.555,.187],[s*.72,.417,.218],.011,.009),le(i,t.accent,s*.72,.401,.225,.021,.041,.012)}}function lb(i,t,e){if(e==="warden"){le(i,t.skin,0,.206,.006,.252,.279,.244),le(i,t.armor,0,.311,.029,.259,.189,.242),Fe(i,t.shade,[[-.217,.24],[.217,.24],[.207,.049],[0,-.014],[-.207,.049]],.175,.08),He(i,t.dark,0,.194,.261,.343,.05,.039),He(i,t.light,0,.199,.285,.229,.019,.013);for(let n of[-1,1])ce(i,t.trim,[n*.19,.238,.24],[n*.098,.064,.267],.019,.018),He(i,t.dark,n*.056,.09,.264,.022,.057,.021);Fe(i,t.trim,[[-.036,.25],[0,.306],[.036,.25],[0,.157]],.272,.033),ce(i,t.trim,[0,.408,.107],[0,.526,-.109],.072,.042),le(i,t.accent,0,.509,-.1,.083,.09,.233,-.29);return}if(e==="shade"){Le(i,t.dark,0,-.023,0,.111,.133,.14),le(i,t.armor,0,.197,-.02,.246,.267,.235),le(i,t.cloth,0,.321,-.052,.249,.217,.24,-.19),Fe(i,t.dark,[[-.194,.257],[0,.289],[.194,.257],[.156,.058],[0,.012],[-.156,.058]],.177,.051);for(let n of[-1,1])He(i,t.light,n*.083,.204,.234,.079,.027,.012,0,0,n*.13),ce(i,t.armor,[n*.02,.284,.229],[n*.193,.227,.218],.025,.035);Fe(i,t.accent,[[-.176,.135],[0,.166],[.176,.135],[.126,.072],[0,.035],[-.126,.072]],.222,.036);return}Le(i,t.shade,0,-.036,0,.093,.1,.16),le(i,t.skin,0,.167,.044,.214,.235,.197);for(let n of[-1,1])le(i,t.shade,n*.183,.132,.028,.063,.087,.054),He(i,t.dark,n*.084,.195,.212,.075,.022,.012,0,0,n*.15),He(i,t.trim,n*.085,.196,.222,.021,.015,.007);if(le(i,t.skin,0,.159,.221,.036,.052,.048),le(i,t.hair,0,.263,-.016,.221,.198,.215),e==="ranger")ce(i,t.hair,[-.135,.344,.098],[.17,.183,.136],.09,.007),ce(i,15039033,[-.121,.362,.145],[.143,.215,.178],.038,.005),ce(i,t.hair,[-.137,.306,.108],[-.179,.081,.088],.061,.01),le(i,t.trim,-.187,.104,.125,.026,.041,.02),He(i,10111826,0,.079,.207,.055,.012,.016);else if(e==="duelist")ce(i,t.hair,[.094,.337,.12],[-.206,.126,.145],.112,.006),ce(i,10667476,[.065,.376,.142],[-.181,.164,.166],.039,.004),ce(i,t.hair,[.109,.341,.132],[.21,.217,.106],.084,.01),le(i,t.trim,-.198,.081,.097,.024,.04,.025),Fe(i,t.dark,[[-.177,.024],[.177,.017],[.142,-.052],[0,-.096],[-.12,-.068]],.135,.064,0,.09);else if(e==="breaker"){le(i,t.dark,0,.189,-.02,.265,.291,.235),le(i,t.armor,0,.295,.006,.264,.181,.251),Fe(i,t.dark,[[-.232,.07],[.232,.07],[.194,-.047],[0,-.131],[-.194,-.047]],.17,.091,0,.123),Fe(i,t.trim,[[-.211,.04],[0,0],[.211,.04],[.178,.002],[0,-.042],[-.178,.002]],.248,.023,0,.193),He(i,t.accent,0,.312,.087,.098,.202,.241,-.2);for(let n of[-1,1])He(i,t.light,n*.106,.182,.278,.105,.018,.012,0,0,n*.23),le(i,t.armor,n*.209,.139,.07,.095,.181,.125,0,0,n*.2)}else{le(i,t.hair,0,.062,.153,.135,.083,.093),ce(i,t.hair,[-.022,.075,.18],[-.08,-.183,.155],.095,.008,5);for(let n of[-1,1])ce(i,t.hair,[0,.131,.222],[n*.125,.066,.18],.022,.009);Le(i,t.dark,0,.365,-.008,.448,.475,.045,.87,16,-.1),Le(i,t.trim,0,.381,-.008,.455,.461,.021,.87,16,-.1),Le(i,t.armor,0,.411,-.008,.262,.446,.056,.87,16,-.1),ce(i,t.cloth,[.007,.435,-.01],[.086,.678,-.062],.257,.127,9),ce(i,t.armor,[.083,.675,-.06],[.223,.855,-.122],.125,.006,8),Le(i,t.trim,.014,.46,-.02,.221,.245,.034,.96,10,-.21),as(i,t,-.057,.469,.229,.068)}}function cb(i,t,e,n,s,r){let o=n.arm;if(Le(i,n.cloth,0,-.169,0,o*.135,o*.109,.353),s==="breaker"){le(i,n.armor,r*.033,-.058,.012,.257,.19,.217,0,0,r*.36),le(i,n.trim,r*.092,.053,-.011,.165,.096,.166,0,0,r*.48);for(let l=0;l<2;l++)He(i,n.dark,r*.045,-.136-l*.066,.157,.238-l*.039,.045,.084,0,r*.21,r*.13)}else s==="warden"?(le(i,n.skin,r*.063,-.056,.01,.233,.18,.198,0,0,r*.18),le(i,n.armor,r*.11,-.028,.03,.185,.16,.187,0,0,r*.36),He(i,n.trim,r*.093,-.105,.171,.231,.042,.026,0,0,r*.32),He(t,n.skin,0,-.15,.051,.232,.235,.145)):(le(i,n.armor,r*.024,-.061,.022,o*.181,.124,.145,0,0,r*.27),He(i,n.trim,r*.032,-.087,.129,o*.22,.032,.043,0,0,r*.28));Le(t,n.dark,0,-.16,0,o*.113,o*.082,.317),He(t,n.armor,0,-.146,.091,o*.17,.226,.071),Le(t,n.trim,0,-.25,0,o*.093,o*.092,.035),le(e,s==="arcanist"?n.skin:n.dark,0,-.02,0,o*.09,.081,.087),s!=="arcanist"&&He(e,n.armor,0,-.002,.056,o*.13,.071,.029)}function hb(i,t,e,n,s){Le(i,n.cloth,0,-.206,0,n.boot*1.38,n.boot*1.03,.437,.93),le(t,n.armor,0,-.02,.05,n.boot*1.15,.121,.118),Le(t,n.dark,0,-.214,0,n.boot,n.boot*.84,.415,.96),s==="breaker"||s==="warden"?(Fe(t,s==="warden"?n.skin:n.armor,[[-.125,.02],[.125,.02],[.091,-.289],[0,-.334],[-.091,-.289]],.075,.068,0,-.045),He(t,n.trim,0,-.181,.151,.033,.234,.023)):(He(t,n.armor,0,-.184,.083,.1,.249,.049),Le(t,n.trim,0,-.097,0,n.boot*1.05,n.boot*1.05,.023)),le(e,n.dark,0,-.027,.084,n.boot*1.14,.096,.207),He(e,n.dark,0,-.078,.057,n.boot*1.98,.055,.306),le(e,n.armor,0,-.036,.188,n.boot*1.02,.06,.103)}var br=[0,.898,-.128],Xp={ranger(i,t){let e=[[0,.07,.065],[0,.26,.108],[0,.52,.015],[0,.742,-.203],[0,.82,-.198],br];Le(i,t.dark,0,0,.037,.059,.059,.244);for(let n of[-1,1]){for(let s=1;s<e.length;s++){let r=e[s-1],o=e[s];ce(i,s%2?t.trim:t.armor,[r[0],r[1]*n,r[2]],[o[0],o[1]*n,o[2]],.066-s*.008,.058-s*.008)}le(i,t.light,0,n*br[1],br[2],.038,.037,.042)}},shade(i,t){Le(i,t.dark,0,-.013,0,.041,.041,.237),le(i,t.accent,0,-.15,0,.05,.055,.046),ce(i,t.trim,[-.117,.095,0],[.108,.16,0],.026,.022),Fe(i,16766417,[[-.079,.12],[.088,.127],[.141,.387],[.019,.738],[-.029,.452],[-.088,.351]],-.031,.063),Fe(i,t.armor,[[-.044,.157],[.06,.157],[.106,.395],[.019,.663],[.004,.399]],.032,.013)},warden(i,t){ce(i,t.shade,[0,-.219,0],[0,.624,0],.062,.046),le(i,t.trim,0,-.213,0,.073,.081,.073),Le(i,t.dark,0,-.049,0,.07,.07,.248),Le(i,t.trim,0,.451,0,.105,.075,.083),Le(i,t.skin,0,.584,0,.135,.139,.27,1,8);for(let e=0;e<4;e++){let n=e*Math.PI/2;He(i,t.armor,Math.sin(n)*.113,.589,Math.cos(n)*.113,.145,.225,.115,0,n)}le(i,t.trim,0,.735,0,.109,.078,.109)}};function ub(i,t){let e=[[-.347,.62],[-.253,.728],[.253,.728],[.347,.62],[.32,-.504],[0,-.744],[-.32,-.504]];Fe(i,t.trim,e,.039,.09),Fe(i,t.armor,e.map(([n,s])=>[n*.87,s*.91]),.127,.034),Fe(i,t.cloth,[[-.271,.49],[-.269,-.46],[0,-.655],[.268,-.46],[.268,.49],[0,.592]],.156,.021),as(i,t,0,.196,.176,.187),He(i,t.trim,0,-.244,.184,.061,.462,.018);for(let n of[-1,1]){ce(i,t.skin,[0,-.106,.192],[n*.235,.056,.192],.019,.021);for(let s of[-.454,.47])le(i,t.skin,n*.268,s,.165,.042,.048,.034)}He(i,t.shade,0,0,-.011,.27,.142,.106)}function qp(i,t,e){if(Xp[e]){Xp[e](i,t);return}if(e==="arcanist"){ce(i,t.dark,[0,-.88,0],[0,.975,0],.043,.052),ce(i,t.armor,[0,-.82,.016],[0,.9,.016],.025,.03);for(let a of[-.86,-.42,.15,.9])Le(i,t.trim,0,a,0,.062,.054,.066);Lf(i,t.trim,0,1.145,0,.198,.022),Lf(i,t.trim,0,1.145,0,.151,.015,0,Math.PI/2);for(let a of[-1,1])ce(i,t.trim,[a*.028,.888,0],[a*.158,1.173,0],.031,.015);return}let n=e==="breaker",s=n?.316:.178,r=n?.208:.16;Le(i,t.dark,0,n?-.145:-.029,0,n?.064:.043,n?.058:.045,n?.61:.34);for(let a=0;a<(n?8:4);a++)Le(i,a%2?t.cloth:t.accent,0,.093-a*.068,0,n?.067:.049,n?.067:.049,.028);le(i,t.trim,0,n?-.456:-.208,0,.063,.069,.059);for(let a of[-1,1])ce(i,t.trim,[0,r,0],[a*s,r+(n?.113:-.053),0],n?.066:.041,.025);let o=n?[[-.153,r],[.153,r],[.239,.39],[.215,1.56],[0,1.83],[-.215,1.56],[-.239,.39]]:[[-.051,r],[.054,r],[.046,.75],[.003,1.205],[-.134,1.45],[-.099,1.154],[-.066,.75]],l=n?[[-.111,r],[.111,r],[.165,.4],[.148,1.526],[0,1.76],[-.148,1.526],[-.165,.4]]:[[-.039,r],[.053,r],[.044,.75],[.001,1.197],[-.131,1.441],[-.056,1.172],[-.032,.75]];Fe(i,n?16765332:14483455,o,n?-.059:-.025,n?.118:.05);for(let a of[-1,1]){let c=n?.06:.026;if(Fe(i,n?5650241:3434371,l,a*c+(a<0?-.006:0),.006),n){let h=[[-.023,.45],[.019,.45],[.011,1.536],[0,1.622],[-.012,1.536]];Fe(i,t.accent,h,a*(c+.007),.008);for(let d of[.54,.67,.8])as(i,t,0,d,a*(c+.016),.042)}}}function Yt(i,t,e,{dip:n=0,lean:s=0,turn:r=0,tilt:o=0,step:l=0,offhand:a=null}={}){return{grip:i,free:t,blade:e,dip:n,lean:s,turn:r,tilt:o,step:l,offhand:a}}var Zp={duelist:Yt([.46,.19,.31],[-.45,.3,.08],[1.17,.69,-.13]),breaker:Yt([.395,.43,.27],null,[1.32,1.07,.12],{dip:.032,turn:.11}),arcanist:Yt([.46,.26,.2],[-.36,.27,.18],[.58,1.4,0]),ranger:Yt([.43,.25,.29],[-.39,.27,.17],[.45,1.39,-.32],{turn:.15}),shade:Yt([.42,.25,.29],[-.43,.3,.27],[1.54,-.98,.1],{dip:.09,lean:.19,turn:-.12,offhand:[-1.57,-.94,-.14]}),warden:Yt([.5,.26,.17],[-.43,.29,.36],[.52,1.13,-.18],{dip:.035,turn:-.12,offhand:[-.24,1.41,-.08]})},ja={duelist:{fire:[Yt([.55,.44,-.14],[-.44,.46,.35],[1.92,.38,.16],{turn:.39,tilt:-.09}),Yt([.21,.51,.63],[-.53,.4,-.17],[.01,.16,.12],{lean:.21,turn:-.14,step:.35}),Yt([-.16,.34,.45],[-.51,.25,-.18],[-1.74,.02,.14],{lean:.19,turn:-.51,step:.4})],slash:[Yt([.21,.59,.41],[-.19,.62,.47],[-1.24,.57,.22],{dip:.13,lean:.17,turn:-.25}),Yt([.25,.64,.59],[-.49,.44,.07],[-.02,.32,.34],{lean:.15,step:.3}),Yt([.57,.7,.23],[-.44,.34,-.13],[1.52,.62,.2],{turn:.31,tilt:-.12,step:.26})],spell:[Yt([.43,.36,-.2],[-.25,.53,.47],[.08,.15,-.27],{dip:.13,turn:.4,step:-.16}),Yt([.29,.46,.73],[-.46,.51,-.25],[0,-.045,-.15],{dip:.12,lean:.39,turn:-.14,step:.7}),Yt([.25,.41,.62],[-.45,.4,-.2],[0,-.11,-.1],{dip:.13,lean:.29,turn:-.12,step:.66})]},breaker:{fire:[Yt([.57,.33,-.16],null,[1.97,.17,.3],{dip:.16,turn:.56,tilt:-.08}),Yt([.23,.32,.6],null,[.025,.075,.26],{dip:.095,lean:.24,turn:-.15,step:.42}),Yt([-.22,.36,.44],null,[-1.75,.09,.22],{dip:.12,lean:.24,turn:-.5,step:.39})],slash:[Yt([.27,.91,.12],null,[.1,Math.PI-.85,.03],{dip:.04,lean:-.21,turn:.18,step:-.15}),Yt([.17,.56,.61],null,[-.12,-.24,.1],{dip:.22,lean:.37,turn:-.08,step:.51}),Yt([.13,.27,.61],null,[-.24,-.17,.12],{dip:.22,lean:.32,turn:-.12,step:.53})],spell:[Yt([.22,1.03,-.04],null,[0,Math.PI-.23,-.02],{lean:-.26,turn:.02,step:-.13}),Yt([.19,.44,.61],null,[0,-.15,.11],{dip:.18,lean:.45,turn:.02,step:.58}),Yt([.2,.21,.57],null,[0,-.155,.11],{dip:.23,lean:.29,turn:.02,step:.58})]},arcanist:{fire:[Yt([.42,.29,.03],[-.19,.56,.37],[.2,1.27,0],{dip:.03,turn:.16}),Yt([.3,.37,.58],[-.21,.57,.62],[0,.59,.16],{lean:.17,turn:-.09,step:.23}),Yt([.35,.26,.45],[-.27,.56,.43],[.14,.79,.11],{lean:.085,turn:-.14,step:.13})],slash:[Yt([.32,.42,.38],[-.22,.52,.48],[-1.6,1.08,.35],{dip:.11,lean:.13}),Yt([.34,.53,.45],[-.38,.62,.52],[-1.59,.52,.39],{dip:.16,lean:.23,step:.18}),Yt([.39,.38,.39],[-.33,.48,.41],[-1.34,.92,.32],{dip:.12,lean:.17,step:.14})],spell:[Yt([.37,.91,.15],[-.38,.87,.27],[0,1.43,.04],{lean:-.13,tilt:-.07}),Yt([.39,.43,.53],[-.49,.57,.61],[-.09,.45,.13],{dip:.16,lean:.27,turn:-.07,step:.34}),Yt([.44,.25,.47],[-.55,.43,.37],[.11,.69,.08],{dip:.19,lean:.22,tilt:.08,step:.24})]},ranger:{fire:[Yt([.21,.48,.65],[.08,.54,.08],[-.09,1.49,-.15],{turn:-.09,step:.15}),Yt([.21,.5,.69],[.07,.535,.03],[-.08,1.53,-.13],{turn:-.07,step:.16}),Yt([.22,.47,.66],[-.04,.53,-.16],[-.11,1.57,-.21],{turn:-.12,step:.12})],slash:[Yt([.25,.42,.57],[.09,.49,.09],[-.12,1.43,-.58],{dip:.18,lean:-.29,step:-.48}),Yt([.22,.43,.66],[.05,.51,.04],[-.11,1.48,-.81],{lean:-.32,turn:-.13,tilt:.17,step:-.73}),Yt([.25,.41,.58],[-.15,.57,-.08],[-.1,1.61,-.56],{dip:.16,lean:-.16,tilt:.09,step:-.55})],spell:[Yt([.21,.61,.7],[.16,.654,-.125],[-.09,1.47,-.03],{turn:-.08,lean:.08,step:.31}),Yt([.21,.55,.72],[.16,.608,-.15],[-.07,1.53,-.01],{turn:-.07,lean:.1,step:.4}),Yt([.23,.66,.6],[-.07,.72,-.24],[.12,1.79,.14],{turn:-.22,lean:-.19,step:.53})]},shade:{fire:[Yt([.48,.29,-.04],[-.29,.48,.48],[1.55,.13,.3],{dip:.14,turn:.33,offhand:[-1.47,-.52,.29]}),Yt([.14,.49,.66],[-.39,.29,.36],[-.35,-.12,.3],{dip:.09,lean:.34,turn:-.18,step:.31,offhand:[-1.61,-.37,-.05]}),Yt([-.17,.34,.49],[-.28,.46,.54],[-1.53,-.41,.1],{dip:.1,lean:.27,turn:-.43,step:.37,offhand:[.03,.29,-.36]})],slash:[Yt([.43,.26,.11],[-.4,.28,.34],[1.89,-.41,.13],{dip:.28,lean:.36,turn:.29,step:-.36,offhand:[-1.29,-.41,.16]}),Yt([.54,.25,.04],[-.52,.27,.15],[2.08,-.08,.16],{dip:.28,lean:.7,turn:.04,step:.75,offhand:[-2.05,.02,.22]}),Yt([.39,.28,.47],[-.4,.19,.08],[1.11,-.54,-.12],{dip:.23,lean:.41,turn:-.26,step:.59,offhand:[-2.02,-.26,.17]})],spell:[Yt([.33,.63,-.06],[-.15,.45,.54],[-.18,.08,-.15],{dip:.2,lean:.09,turn:.42,step:-.34,offhand:[-.65,-.41,-.16]}),Yt([.19,.52,.76],[-.2,.46,.62],[.02,-.075,-.13],{dip:.14,lean:.5,turn:-.12,step:.68,offhand:[-.17,-.11,-.1]}),Yt([.22,.38,.64],[-.36,.31,.45],[.13,-.58,-.14],{dip:.19,lean:.43,turn:-.23,step:.64,offhand:[-.71,-.57,.14]})]},warden:{fire:[Yt([.48,.59,-.12],[-.37,.29,.46],[1.55,.69,-.12],{dip:.09,turn:.43,offhand:[-.16,1.54,-.09]}),Yt([.29,.52,.66],[-.43,.31,.38],[.02,.35,-.23],{dip:.11,lean:.26,turn:-.08,step:.38,offhand:[-.37,1.47,.14]}),Yt([-.15,.3,.48],[-.44,.31,.39],[-1.38,.16,.08],{dip:.1,lean:.22,turn:-.41,step:.38,offhand:[.11,1.51,.16]})],slash:[Yt([.5,.29,.06],[-.17,.45,.56],[.57,1.37,-.18],{dip:.16,lean:.13,turn:-.12,step:-.12,offhand:[.13,1.6,.04]}),Yt([.5,.29,.04],[-.16,.47,.61],[.58,1.38,-.19],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]}),Yt([.5,.29,.04],[-.17,.43,.58],[.56,1.36,-.18],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]})],spell:[Yt([.51,.34,-.05],[-.43,.31,.43],[1.06,1.35,.02],{dip:.21,lean:.34,turn:.14,step:-.28,offhand:[-.35,1.41,-.31]}),Yt([.49,.38,.04],[-.18,.35,.7],[1.51,.97,.04],{dip:.18,lean:.49,turn:.12,step:.82,offhand:[-.12,1.82,-.17]}),Yt([.45,.42,.16],[-.18,.3,.65],[1.06,1.17,-.08],{dip:.15,lean:.35,turn:.1,step:.71,offhand:[-.1,1.73,-.15]})]}};function Vs(i,t,e,n){for(let s of["dip","lean","turn","tilt","step"])i[s]=Wp(t[s],e[s],n);for(let s of["grip","free","blade","offhand"])if(i[s])for(let r=0;r<3;r++)i[s][r]=Wp(t[s][r],e[s][r],n)}function fb(i,t,e){let n=Zp[t],s=e.action,r=s&&ja[t][s.key];if(!r){let m=t==="breaker"?ja.breaker.spell[0]:ja[t].slash[0],x=Mr((e.guard??0)/.1);return Vs(i,n,m,x*(t==="breaker"?.35:1)),x}let[o,l,a]=r,c=Math.max(0,s.wind),h=Math.max(0,c-2),d=Math.max(1,s.recovery),f=Math.min(5,Math.max(1,d*.45)),u=s.age;if((t==="duelist"||t==="warden")&&s.key==="slash"){let m=u<c?ri(u/2):1-ri((u-c)/d);return Vs(i,n,o,m),m}return u<h?Vs(i,n,o,ri(u/Math.max(1,h*.78))):u<c?Vs(i,o,l,ri((u-h)/(c-h))):u<c+f?Vs(i,l,a,ri((u-c)/f)):Vs(i,a,n,ri((u-c-f)/Math.max(1,d-f))),u<c+f?1:1-ri((u-c-f)/Math.max(1,d-f))}function Pf(i,t,e,n,s){i.position.copy(t),s.subVectors(e,t),i.scale.y=s.length()/n,i.quaternion.setFromUnitVectors(ob,s.normalize())}function $p(i,t,e){Object.hasOwn(Hp,t)||(t="duelist");let n=Hp[t],s=(Number(e)||0)*2.07,r=If(i),o=If(r),l=[],a=new ni({vertexColors:!0,roughness:.67,metalness:.06}),c=t==="arcanist"?new ni({vertexColors:!0,emissive:13735679,emissiveIntensity:.42,roughness:.28}):null;function h(pt,W,L,$,lt=a){let dt=If(pt,W,L,$);return dt.pieces=[],l.push({part:dt,material:lt}),dt}let d=h(o,0,1.012,0),f=h(d,0,.02,0),u=h(f,0,.727,.035);Le(d,n.dark,0,0,0,n.hips*1.28,n.hips*1.28,.202,.82),ab(f,n,t),lb(u,n,t);let m=[-1,1].map(pt=>{let W=h(f),L=h(f),$=h(f);return cb(W,L,$,n,t,pt),{side:pt,upper:W,lower:L,hand:$}}),x=[-1,1].map(pt=>{let W=h(d,pt*n.hips,-.038,0),L=h(W,0,-.44,0),$=h(L,0,-.43,0);return hb(W,L,$,n,t),{side:pt,upper:W,lower:L,boot:$}}),p=[],g;if(t==="ranger"&&(g=h(u,.08,.303,-.179),le(g,n.trim,0,0,0,.09,.074,.076),ce(g,n.hair,[.01,0,0],[.067,-.1,-.146],.082,.093,8),ce(g,n.hair,[.067,-.1,-.146],[.19,-.252,-.213],.095,.079,8),ce(g,n.hair,[.19,-.252,-.213],[.245,-.475,-.223],.078,.009,8),ce(g,15038008,[.077,-.095,-.077],[.207,-.296,-.154],.03,.008)),t==="duelist"){let pt=h(f,-.146,.656,-.163),W=h(pt,.025,-.434,.016);Fe(pt,n.accent,[[-.105,.03],[.117,.019],[.138,-.23],[.106,-.465],[-.09,-.448]],-.015,.035),Fe(W,n.accent,[[-.118,.03],[.096,.025],[.132,-.26],[.064,-.46],[-.014,-.325],[-.071,-.41]],-.016,.03),ce(pt,n.light,[.077,0,.027],[.108,-.442,.025],.012,.01),ce(W,n.light,[.065,0,.027],[.099,-.272,.024],.011,.008),p.push(pt,W)}else{let pt=t==="arcanist";for(let W of[-1,1]){let L=h(d,W*n.hips*1.02,.068,pt?-.144:.114),$=pt?.755:t==="shade"?.48:t==="ranger"?.349:.412;Fe(L,n.armor,[[-.13,0],[.137,0],[.162,-$*.72],[.089,-$],[-.162,-$*.91]],-.039,.078);for(let lt of[-.046,.046])ce(L,n.trim,[.12,-.022,lt],[.139,-$*.71,lt],.015,.012),ce(L,n.trim,[.139,-$*.71,lt],[.087,-$+.019,lt],.012,.009);if(pt)as(L,n,0,-.61,-.06,.072);else for(let lt=1;lt<4;lt++)He(L,n.dark,0,-lt*.09,.046,.226,.028,.049);p.push(L)}}let y=h(f);y.rotation.order="YXZ",qp(y,n,t);let w;(t==="shade"||t==="warden")&&(w=h(f),w.rotation.order="YXZ",t==="shade"?qp(w,n,t):ub(w,n));let v,S,b,T,_,A=new z(0,0,1);if(t==="ranger"){b=new z,T=new z,_=new z,v=[-1,1].map(pt=>{let W=h(y,br[0],pt*br[1],br[2]);return ce(W,n.light,[0,0,0],[0,-1,0],.008,.008,4),W}),S=h(y),ce(S,n.trim,[0,0,0],[0,0,.915],.015,.012,5),le(S,n.light,0,0,.915,.048,.034,.133);for(let pt of[-1,1])He(S,n.accent,0,pt*.026,.078,.012,.035,.118)}let R,D=t==="shade"?new Ie({vertexColors:!0,transparent:!0,depthWrite:!1}):null;if(D){R=h(r,0,0,0,D);for(let[pt,W,L,$]of[[0,.8,3.6,.15],[-.3,.51,2.8,.12],[.31,1.19,2,.075]])le(R,n.accent,pt,W,-L*.5,$,$*.42,L*.53);R.visible=!1}let G,q;if(t==="arcanist"){G=h(y,0,1.145,0,c),le(G,n.accent,0,0,0,.105,.177,.105),le(G,n.light,0,.042,0,.068,.116,.073,.12,.52),q=h(y,0,1.145,0,c),Lf(q,16243450,0,0,0,.268,.013);for(let[pt,W]of[[.269,0],[0,.269],[-.269,0],[0,-.269]])le(q,n.light,pt,W,0,.043,.045,.019);q.visible=!1}for(let{part:pt,material:W}of l){let L=new fe(zs(pt.pieces),W);L.castShadow=W===a,L.receiveShadow=W===a,pt.add(L);for(let $ of pt.pieces)$.dispose();delete pt.pieces}let N=Yt([0,0,0],t==="breaker"?null:[0,0,0],[0,0,0],{offhand:w?[0,0,0]:null}),X=new z,J=new z,H=new z,Z=new z,k=new z,P,F,B,tt=-1/0;function Mt(pt,W,L=!0){let $=pt.hp<=0;$?P??=W:P=void 0;let lt=$?ri((W-P)/.44):0,dt=Mr(Math.hypot(pt.vx??0,pt.vz??0)/4.5),bt=Mr((pt.dash??0)/.16),wt=Mr((pt.hit??0)/.18),nt=Mr((pt.stun??0)/.25),ht=pt.height??0,it=Mr(ht/.9),rt=W*14.6+s,xt=fb(N,t,pt);if(t==="duelist"){let E=pt.stats?.parry??0;(W<tt||E<F||pt.action||bt)&&(B=void 0),W>=tt&&E>F&&(B=W),F=E,tt=W;let M=W-(B??-1/0);if(!$&&!pt.action&&!bt&&M<.22){let[,V,j]=ja.duelist.slash;xt=1-ri((M-.06)/.16),M<.06?Vs(N,V,j,ri(M/.06)):Vs(N,j,Zp.duelist,1-xt)}}let ut=dt*(1-xt*.73);r.position.set(pt.x,ht,pt.z),r.rotation.y=pt.action?.angle??pt.angle,o.position.set(0,lt*.108,0),o.rotation.set(1.37*lt-wt*.14,0,-.34*lt),d.position.y=1.012+Math.sin(W*4.3+s)*.018+Math.abs(Math.sin(rt))*ut*.05-N.dip-bt*.125-nt*.06,f.rotation.set(N.lean+ut*.19+bt*.4-wt*.21,N.turn-Math.sin(rt)*ut*.14,N.tilt+wt*.2+Math.cos(rt)*ut*.08),u.rotation.set(-ut*.13-bt*.23-N.lean*.44,-N.turn*.65,-f.rotation.z*.48);for(let{side:E,upper:M,lower:V,boot:j}of x){let et=Math.sin(rt)*E;M.rotation.set(-E*.16+et*.75*ut-E*(N.step*.59+bt*.53)-it*(E>0?.82:.29)-N.dip*1.4,E*.1,E*(.07+Math.abs(N.step)*.11)),V.rotation.x=.145+Math.max(0,-et)*.72*ut+bt*.34+it*(E>0?.53:.92)+N.dip*2.15,j.rotation.x=-M.rotation.x*.78-V.rotation.x*.75}for(let[E,M]of p.entries()){let V=Math.sin(W*(7+ut*4)+s-E*1.56);if(t==="duelist")M.rotation.set((E?-.13:1.06+ut*.35+bt*.41)+V*(.14+ut*.15),-N.turn*(E?.79:.57)+V*.14,(E?-.14:.33)+V*.15);else{let j=E?1:-1;M.rotation.set((t==="arcanist"?.29:-.11)+ut*.32+bt*.48+V*.08,-N.turn*.22,j*(.17+it*.3)+V*.07)}}g&&(g.rotation.x=ut*.55+bt*.61+it*.32+Math.sin(W*9)*.09,g.rotation.z=N.turn*.39+Math.cos(rt)*(.06+ut*.22));let[O,U,Y]=N.blade,[I,At,Et]=N.grip;y.position.set(I,At+Math.sin(rt)*ut*.047,Et-bt*(1-xt)*.34),y.rotation.set(Math.PI/2-U-bt*(1-xt)*.48,O,Y),J.copy(Yp).applyQuaternion(y.quaternion);for(let{side:E,upper:M,lower:V,hand:j}of m){k.set(E*n.width,.578,.007),E>0?Z.copy(y.position):N.free?(Z.fromArray(N.free),Z.z+=Math.sin(rt)*ut*.12-bt*(1-xt)*.36):Z.copy(y.position).addScaledVector(J,-.274),J.subVectors(Z,k);let et=J.length();J.normalize();let _t=t==="breaker"?.397:.355,vt=t==="breaker"?.359:.323,ft=Math.max(1,et/(_t+vt-.015)),mt=_t*ft,Ct=vt*ft,Ht=Math.min(mt,(et*et+mt*mt-Ct*Ct)/(2*Math.max(et,Math.abs(mt-Ct)+.001)));if(X.set(E*.84,-.63,-.28),X.addScaledVector(J,-X.dot(J)).normalize(),H.copy(k).addScaledVector(J,Ht).addScaledVector(X,Math.sqrt(Math.max(0,mt*mt-Ht*Ht))),Pf(M,k,H,.353,X),Pf(V,H,Z,.317,X),j.position.copy(Z),j.quaternion.copy(E>0||!N.free?y.quaternion:V.quaternion),E<0&&w){let[It,Rt,$t]=N.offhand;w.position.copy(Z),w.rotation.set(Math.PI/2-Rt,It,$t),j.quaternion.copy(w.quaternion)}}if(v){let E=pt.action,M=!$&&E&&ja.ranger[E.key]&&E.age<E.wind,V=E?ri((E.age-E.wind)/3):1;b.set(0,.027,br[2]-(1-V)*.09),M&&(Z.copy(m[0].hand.position).sub(y.position),S.quaternion.copy(y.quaternion).invert(),Z.applyQuaternion(S.quaternion),b.lerp(Z,ri(E.age/Math.max(1,E.wind*.53))));for(let j of v)Pf(j,j.position,b,1,J);S.visible=!!M,M&&(S.position.copy(b),T.subVectors(_.set(0,.045,.109),b).normalize(),S.quaternion.setFromUnitVectors(A,T),S.scale.z=Math.max(1,b.length()/.75))}if(R){let E=pt.action,M=E?.age-E?.wind;R.visible=L&&!$&&E?.key==="slash"&&M>=0&&M<8,R.visible&&(D.opacity=.6*(1-ri(M/8)),R.scale.set(1+M*.09,1,1))}if(G){let E=pt.action?xt:0;G.rotation.y=W*(.8+E*2.3),G.scale.setScalar(1+E*.16+.055*Math.sin(W*6)),c.emissiveIntensity=.33+E*.53,q.visible=!$&&E>.06&&pt.action?.key!=="fire",q.visible&&(q.rotation.set(W*.39,W*1.8,W*.87),q.scale.setScalar(.73+E*.47))}}function gt(){r.removeFromParent();for(let{part:pt}of l)for(let W of pt.children)W.isMesh&&W.geometry.dispose();a.dispose(),c?.dispose(),D?.dispose()}return{update:Mt,dispose:gt}}var db={ranger:[3717745,16770714,2],shade:[13115737,16759429,2],warden:[4491484,16766327,1],duelist:[2348742,11534322,2],breaker:[16338206,16760643,1],arcanist:[11757823,16771505,0],prism:[12026879,16768902,0],forge:[16730395,16759362,1],flock:[1308090,13762553,2]};function Jp(i){let t=[],e=[];function n(a,c,h,d){for(let f of[a,c,h])t.push(...f),e.push(d)}function s(a,c,h,d,f,u=0){let m=[a-c,0,h],x=[a+c,0,h],p=[a+c+u,0,d],g=[a-c+u,0,d];n(m,x,p,f),n(m,p,g,f)}let r=2*Math.PI;for(let a=0;a<120;a++){let c=a*r/120;s(c,.027,.925,.933,0),s(c,.016,.984,1,1),s(c,.006,.87,a%5?.91:.97,1),a%5===0&&n([c-.086,0,.84],[c+.086,0,.84],[c,0,.66],2),a%10===0&&(s(c,.008,.23,.84,0,.52),s(c,-.008,.23,.84,0,-.52));let h=.52+.4*(a*73%127)/127,d=.3+a*19%37/37;n([c-.022,0,h],[c+.028,0,h+.04],[c+.014,d,h],3)}let o=new ve;o.setAttribute("position",new jt(t,3)),o.setAttribute("tag",new jt(e,1));let l=[0,1].map(()=>{let a=new Je({transparent:!0,depthWrite:!1,side:Pe,blending:si,uniforms:{phase:{value:0},styleId:{value:0},ink:{value:new Nt},edge:{value:new Nt}},vertexShader:`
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
    }`});a.forceSinglePass=!0;let c=new fe(o,a);return c.frustumCulled=!1,c.visible=!1,i.add(c),c});return{start(a){let c=db[a.kind];if(!c)return;let h=l[a.seat],d=h.material.uniforms;h.visible=!0,h.position.set(a.x,0,a.z);let f=a.type==="swing"?Math.min(a.r,3.35):a.kind==="forge"?4.65:3.4;h.scale.set(f,1,f),d.ink.value.setHex(c[0]),d.edge.value.setHex(c[1]),d.styleId.value=c[2],d.phase.value=0},update(a){for(let c of l)if(c.visible){let h=c.material.uniforms.phase;h.value+=a/.92,h.value>=1&&(c.visible=!1)}},reset(){for(let a of l)a.visible=!1}}}var Qa=25.8,tl=14.4,Sh=Math.PI*2,Df=2436153,ls=4805216,Sr=1119004,Uf=9729610,Kp=6939366,jp=15890349;function Qp(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function pb(){let i=document.createElement("canvas");i.width=1536,i.height=864;let t=i.getContext("2d");t.scale(i.width/Qa,i.height/tl),t.translate(Qa/2,tl/2);let e=Qp(5219),n=(a,c,h,d,f)=>{t.fillStyle=a,t.fillRect(c,h,d,f)},s=(a,c,h)=>{t.strokeStyle=a,t.lineWidth=c,t.beginPath(),t.moveTo(...h[0]);for(let d=1;d<h.length;d++)t.lineTo(...h[d]);t.stroke()},r=(a,c,h,d,f=1)=>{t.save(),t.translate(a,c),t.scale(1,f);let u=t.createRadialGradient(0,0,0,0,0,h);u.addColorStop(0,d),u.addColorStop(1,"#00000000"),n(u,-h,-h,h*2,h*2),t.restore()};n("#202734",-13,-7.3,26,14.6),r(1,0,13,"#45536d47",.66),r(-10,-5,5.8,"#36a9b35c",.58),r(11.2,-4,5,"#a5327755",.9),r(-11.8,4.7,4.2,"#2b758b71",.57),r(8.2,7.8,6.7,"#9c40565f",.58);for(let a=0;a<240;a++){let c=e()*26-13,h=e()*14.5-7.25;r(c,h,.3+e()*2.2,a%4===0?"#7492a327":"#090e1927",.08+e()*.48)}for(let a=0;a<18500;a++){let c=e()*26-13,h=e()*14.5-7.25;n(a%3===0?"#bacbd718":"#080d171e",c,h,.011+e()*.061,.007+e()*.017)}for(let[a,c,h]of[[-10.3,-6.85,"#6ae8eb"],[9.7,-6.78,"#ee77ba"],[-12.2,2.1,"#88d7e2"],[11.5,4.9,"#de75aa"],[-6.8,6.7,"#6ae8eb"]]){r(a,c,2.9,h+"46",.62);for(let d=0;d<95;d++){let f=(e()-.65)*2.25,u=.12+Math.abs(f)*.63;t.globalAlpha=Math.pow(e(),3)*.43*(1-Math.min(.95,Math.abs(f)/1.5)),n(h,a+(e()-.5)*u*3.5,c+f,.03+e()*u,.008+e()*.032)}t.globalAlpha=1}for(let a of[-5.87,5.82]){s("#09111eae",.043,[[-13,a],[13,a]]),s("#73808b48",.015,[[-13,a+.04],[13,a+.04]]);for(let c of[-8.1,-2.69,2.72,8.16]){let h=Math.sign(a);s("#09111e8c",.035,[[c,a],[c,a+h*1.5]]),n("#5a657674",c+.13,a+h*.28,.052,.052)}}for(let a of[-11.55,11.55])s("#0b131fc2",.048,[[a,-5.86],[a,5.85]]),s("#62788350",.017,[[a+.045,-5.86],[a+.045,5.85]]);t.strokeStyle="#a58a5674",t.lineWidth=.04,t.strokeRect(-12.72,-7.01,25.44,14.02);for(let a of[-1,1]){for(let c of[-11,11]){let h=a*6.52;n("#131822",c-1.31,h-.23,2.62,.46),t.save(),t.beginPath(),t.rect(c-1.31,h-.23,2.62,.46),t.clip();for(let d=-4;d<=4;d++)s("#bb98598d",.125,[[c+d*.34-.14,h+.28],[c+d*.34+.14,h-.28]]);t.restore()}for(let c of[-2.8,0,2.8]){let h=a*12.16;s("#5f879486",.04,[[h-.19,c-.2],[h,c],[h-.19,c+.2]]),s("#5f879486",.04,[[h+.04,c-.2],[h+.23,c],[h+.04,c+.2]])}}t.save(),t.translate(0,-.24);let o=(a,c,h,d,f)=>{t.strokeStyle=d,t.lineWidth=f,t.beginPath(),t.arc(0,0,a,c,h),t.stroke()};o(3.57,0,Sh,"#649d9c73",.024),o(2.89,0,Sh,"#bb9f6b73",.029);for(let a=0;a<4;a++)o(3.36,.11,Math.PI/2-.11,"#c3a875dc",.048),o(3.44,.26,Math.PI/2-.26,"#7cb4ae96",.02),s("#a5b9aa9c",.043,[[-.19,-3.37],[0,-3.55],[.19,-3.37],[0,-3.19],[-.19,-3.37]]),s("#b29b7592",.026,[[0,-3.68],[0,-4.01],[-.23,-4.24],[0,-4.45],[.23,-4.24],[0,-4.01]]),t.rotate(Math.PI/2);for(let a=0;a<32;a++)s(a%4?"#aba47d73":"#dfbb83aa",.028,[[0,-3.23],[0,a%4?-3.1:-3.02]]),t.rotate(Sh/32);for(let a=0;a<4;a++)t.fillStyle="#417f801c",t.strokeStyle="#89bfada9",t.lineWidth=.037,t.beginPath(),t.moveTo(0,-.36),t.bezierCurveTo(-1.43,-.84,-1.16,-1.77,0,-2.63),t.bezierCurveTo(1.16,-1.77,1.43,-.84,0,-.36),t.fill(),t.stroke(),s("#c8aa76ac",.028,[[0,-.64],[.27,-1.37],[0,-2.18],[-.27,-1.37],[0,-.64]]),t.rotate(Math.PI/2);o(.32,0,Sh,"#bda272be",.032),t.restore();let l=new ur(i);return l.colorSpace=pn,l.anisotropy=4,l}function Gs(){let i=[];function t(e,n,s,r,o,l=0,a=0,c=!0){let h=e.index?e.toNonIndexed():e;h!==e&&e.dispose(),h.rotateZ(a).rotateY(l).translate(s,r,o);let d=h.getAttribute("normal"),f=new Float32Array(d.count*3),u=new Nt(n);for(let m=0;m<d.count;m++){let x=c?.52+.48*Math.max(0,d.getY(m))+.2*Math.max(0,d.getZ(m)):1;f[m*3]=u.r*x,f[m*3+1]=u.g*x,f[m*3+2]=u.b*x}h.setAttribute("color",new Ne(f,3)),h.deleteAttribute("uv"),h.deleteAttribute("normal"),i.push(h)}return{add:t,box:(e,n,s,r,o,l,a,c=0,h=0)=>t(new En(r,o,l),a,e,n,s,c,h),cylinder:(e,n,s,r,o,l,a,c=8)=>t(new xn(r,o,l,c),a,e,n,s,Math.PI/c),finish(){let e=zs(i);for(let n of i)n.dispose();return e}}}function mb(i,t){let e=Qp(611),n=[3285307,2110535,2504014,3746119,1585982],s=[16489393,9100516,15384485,8303568,11045841],r=new Nt;function o(l,a,c,h,d,f,u){let x=c- -18,p=n[f%n.length];i.box(l,-18+x/2,a,h,x,d,p),i.box(l,c+.04,a,h+.1,.14,d+.1,u?2698566:3356751),i.box(l+h*.17,c+.22,a-d*.12,h*.47,.32,d*.54,p),i.box(l-h*.43,c-x/2,a+d/2+.015,.07,x,.055,3617863),f%4===0&&(i.box(l-h*.19,c+.6,a-d*.1,.053,1.25,.055,5720936),t.box(l-h*.19,c+1.21,a-d*.1,.1,.13,.09,14772634));let g=Math.max(2,Math.floor(h/.39)),y=Math.min(10,Math.floor(x/.46));for(let w=0;w<y;w++){let v=c-.27-w*.43;for(let S=0;S<g;S++){if(e()>(u?.51:.64))continue;let b=l+h*((S+.5)/g-.5);r.set(s[Math.floor(e()*s.length)]).multiplyScalar(u?.24+e()*.36:.36+e()*.54);let T=new $e(.08+e()*.11,.063+e()*.073);t.add(T,r,b,v,a+d/2+.017,0,0,!1)}}if(!u&&f%3===1){let w=f%2?7007713:16414904;i.box(l+h*.29,c-.64,a+d/2+.06,.25,.94,.12,4469837);for(let v=0;v<4;v++)t.box(l+h*.29,c-.31-v*.19,a+d/2+.131,.16,.062,.03,w)}if(!u&&f%5===2){let w=f%2?5821914:16082594;t.box(l,c-.13,a+d/2+.08,h*.83,.035,.026,w),t.box(l,c-.24,a+d/2+.08,h*.54,.019,.022,w)}}for(let l=0;l<3;l++)for(let a=0;a<16;a++){let c=-12.1-l*4.7-e()*1.6,h=(a-7.5)*2.43+(e()-.5)*1.1,d=-8.02-l*1.05+(e()-.5)*2,f=((c+.55)*.826-d)/.563;o(h,c,f,1.14+e()*.94,1.1+e()*.95,a+l*16,l>0)}for(let l of[-1,1])for(let a=0;a<9;a++){let c=l*(14.62+e()*1),h=-9.1+a*2.35;o(c,h,-1.3-e()*4,1.62+e(),1.4+e(),a+61,!1)}for(let l=0;l<15;l++){let a=8.42+e()*1.26;o((l-7)*2.67,a,-.12-e()*2.56,1.18+e()*1.2,1.28+e()*.8,l+73,!1)}}function gb(i,t,e){i.box(0,-.9,0,Qa+.4,1.74,tl+.36,2433846),i.box(0,-.24,0,Qa+.58,.23,tl+.54,ls);for(let n of[-1,1]){let s=n*7.31,r=n<0?.68:.43,o=n<0?Kp:jp;i.box(0,.043,s,26.03,.13,.23,Sr),i.box(0,r,s,26.05,.086,.13,Uf),i.box(0,r*.51,s,26.05,.055,.084,1843244);for(let d=-8;d<=8;d++){let f=d*1.59;i.box(f,r*.49,s,.078,r,.089,ls),i.box(f+.33,r+.011,s,.31,.072,.141,Sr),d%2===0&&(t.box(f,-.078,s+n*.181,.91,.026,.045,o),t.box(f,.078,s-n*.16,.48,.017,.039,o))}let l=n*13.02;i.box(l,.42,0,.14,.09,14.68,Uf),i.box(l,.07,0,.23,.16,14.68,Sr);for(let d=-4;d<=4;d++){let f=d*1.61;i.box(l,.23,f,.092,.48,.072,ls),i.box(l,.425,f+.31,.15,.078,.31,Sr),t.box(l-n*.16,.075,f,.04,.024,.49,o)}let a=n*11.94,c=-7.51,h=n<0?1.47:1.24;i.box(a,.01,c,.57,.31,.47,Df),i.box(a,h*.87,c,.066,h*1.76,.066,ls),i.box(a,h*1.27,c,1.1,.049,.061,ls),i.box(a,h*1.58,c,.51,.038,.043,ls),e.box(a,h*1.79,c,.115,.15,.115,n<0?jp:Kp);for(let d of[-1,1])i.box(a+d*.43,h*.55,c,.037,h*1.26,.041,ls,0,d*.44);for(let d=0;d<3;d++){let f=-6.9+d*.36,u=n*(8.73+d*.08);i.box(u,.14,f,2.14,.23,.21,Df),i.box(u,.259,f,2.04,.024,.146,ls);for(let m=-1;m<=1;m++)i.box(u+m*.71,.145,f,.053,.28,.24,Sr)}}}function xb(){let i=Gs(),t=Gs(),e=Gs(),n=Gs(),s=Gs();i.cylinder(0,.079,0,.88,1,.15,Sr),i.cylinder(0,.158,0,.87,.87,.055,Uf),i.cylinder(0,.184,0,.77,.79,.068,Df),t.cylinder(0,.615,0,.59,.71,.85,3420479),t.cylinder(0,1.079,0,.76,.63,.197,ls),t.cylinder(0,1.202,0,.7,.77,.095,2565688),t.cylinder(0,1.238,0,.46,.46,.035,1712177),e.cylinder(0,1.265,0,.38,.38,.024,4357766),e.add(new Fn(.29).scale(.83,1.22,.83),9564650,0,1.49,0,.37);let r=[[-.15,.98],[-.045,.83],[-.09,.65],[.12,.49],[.032,.36]];for(let o=0;o<4;o++){let l=o*Math.PI/2,a=Math.sin(l),c=Math.cos(l);t.box(a*.639,.62,c*.639,.157,.78,.115,Sr,l),e.box(a*.713,.63,c*.713,.041,.46,.024,5556691,l),e.box(a*.551,1.219,c*.551,.28,.052,.043,11298909,l);for(let h=1;h<r.length;h++){let[d,f]=r[h-1],[u,m]=r[h],x=u-d,p=m-f,g=(d+u)*.5+.25,y=(f+m)*.5,w=.58+(1.08-y)*.13;n.box(w*a+g*c,y,w*c-g*a,.058,Math.hypot(x,p)+.065,.07,16098475,l,Math.atan2(-x,p))}}for(let o=0;o<9;o++){let l=o*2.399,a=.11+o*.078;s.add(new vi(.28,0).scale(1.42,.7+o*.027,.73),o%3?3617602:5656673,Math.cos(l)*a,.22+o%4*.035,Math.sin(l)*a,l,.33)}return[i.finish(),t.finish(),e.finish(),n.finish(),s.finish()]}function tm(i,t){let e=new pe;e.name="Night roof",i.add(e);let n=new Ie({vertexColors:!0,toneMapped:!1}),s=n.clone(),r=pb(),o=new Ie({map:r,toneMapped:!1}),l=new Ie({color:2104630,toneMapped:!1}),a=new Set;function c(w,v,S=n){a.add(v);let b=new fe(v,S);return w.add(b),b}let h=c(e,new $e(Qa,tl),o);h.rotation.x=-Math.PI/2;let d=c(e,new $e(96,96),l);d.position.y=-17.91,d.rotation.x=-Math.PI/2;let f=Gs(),u=Gs(),m=Gs();mb(f,u),gb(f,u,m),c(e,f.finish()),c(e,u.finish()),c(e,m.finish(),s);let x=xb(),p=[],g=n.clone();function y(w,v){for(s.color.setScalar(.49+.51*(.5+.5*Math.sin(w*3.7))),g.color.setScalar(.76+.24*Math.sin(w*2.8)**2);p.length<v.length;){let S=new pe;e.add(S),c(S,x[0]);let b=c(S,x[1]),T=c(S,x[2],g),_=c(S,x[3]),A=c(S,x[4]);p.push({group:S,shell:b,energy:T,fractures:_,debris:A})}for(let S=0;S<p.length;S++){let b=p[S],T=v[S];b.group.visible=!!T,T&&(b.group.position.set(T.x,0,T.z),b.group.scale.setScalar(T.r),b.shell.visible=b.energy.visible=T.hp>0,b.fractures.visible=T.hp>0&&T.hp<(T.maxHp||1)*.68,b.debris.visible=T.hp<=0)}}return y(0,t),{update:y,dispose(){e.removeFromParent();for(let w of new Set([...a,...x]))w.dispose();for(let w of[n,g,o,l,s])w.dispose();r.dispose()}}}var wh=64,_b=1,Ti=Math.PI*2,em={arrow:{r:.29,length:2.9,width:.095,ink:1543492,edge:7798704,light:16771738},ray:{r:.3,length:3.4,width:.17,ink:7812052,edge:14721279,light:16768907},slug:{r:.52,length:2.35,width:.27,ink:12987428,edge:16740670,light:16769428},feather:{r:.24,length:2.85,width:.15,ink:30811,edge:5373889,light:15728606}};function Ah(i){let t=[],e=[],n=new Nt;function s(l,a,c,h){n.setHex(h);for(let d of[l,a,c])t.push(...d),e.push(n.r,n.g,n.b)}function r(l,a,c,h,d){s(l,a,c,d),s(l,c,h,d)}i(s,r);let o=new ve;return o.setAttribute("position",new jt(t,3)),o.setAttribute("color",new jt(e,3)),o}function Hs(i,t,e,n=0){return Array.from({length:i},(s,r)=>{let o=r/i*Ti+n;return[Math.cos(o)*t,Math.sin(o)*t,e]})}function yb(){return Ah((i,t)=>{let e=Hs(5,.048,-.88),n=Hs(5,.048,.45);for(let s=0;s<5;s++){let r=(s+1)%5;t(e[s],e[r],n[r],n[s],s%2?16771246:13734464)}for(let s of[-1,1])i([0,0,1],[.22*s,0,.25],[0,.1,.37],16448987),i([0,0,1],[.22*s,0,.25],[0,-.1,.37],9235893),t([0,0,-.46],[.14*s,0,-.65],[.17*s,0,-.96],[0,0,-.8],3928747)})}function vb(){return Ah((i,t)=>{let e=[[.27,0,-.16],[.035,.24,-.14],[-.25,.03,-.17],[-.03,-.16,-.18]],n=[[.19,0,-.53],[.015,.14,-.51],[-.19,0,-.52],[0,-.1,-.56]],s=[15975423,10705654,4661633,7880916],r=[.035,.065,.98],o=[-.035,-.035,-.91];for(let l=0;l<4;l++){let a=(l+1)%4;i(e[l],e[a],r,s[l]),t(n[l],n[a],e[a],e[l],[16765794,14195772,6765143,12481837][l]),i(n[l],n[a],o,s[(l+2)%4])}i([.035,.243,-.14],[.1,.151,-.03],[.037,.081,.88],16777180);for(let l of[-1,1])i([l*.13,.08,-.42],[l*.42,.11,-.65],[l*.23,.03,-.09],16765021),i([l*.13,.08,-.42],[l*.42,.11,-.65],[l*.16,-.11,-.37],6827670)})}function Mb(){return Ah((i,t)=>{let n=[Hs(8,.24,-.62,Ti/16),Hs(8,.37,-.42,Ti/16),Hs(8,.43,-.1,Ti/16),Hs(8,.39,.18,Ti/16),Hs(8,.31,.55,Ti/16),Hs(8,.19,.61,Ti/16)],s=[16755555,16770474,16748367,12993316,10037287,6101795,7609891,15289896];for(let r=0;r<8;r++){let o=(r+1)%8,l=s[r],a=[l,r<3?9316646:5839651,l,r<3?8201243:5314594,l];for(let h=0;h<n.length-1;h++)t(n[h][r],n[h][o],n[h+1][o],n[h+1][r],a[h]);i(n[0][r],n[0][o],[0,0,-.65],16741428),i(n[5][r],n[5][o],[0,0,.68],r<4?16774332:16760909);let c=n[3][r];i([c[0],c[1],-.18],[c[0]*.74,c[1]*.74,.48],[c[0]*1.12,c[1]*1.12,.19],16738103)}})}function bb(){return Ah((i,t)=>{function n(s,r,o){let l=Math.sin(Math.PI*s);return[.47*l-.32*s-r*l,o*l,.71-s*1.49]}for(let s=0;s<16;s++){let r=s/16,o=(s+1)/16,l=n(r,0,.015),a=n(o,0,.015),c=n(r,.13,.08),h=n(o,.13,.08),d=n(r,.29,-.025),f=n(o,.29,-.025),u=n(r,.34,-.018),m=n(o,.34,-.018);t(l,a,h,c,s<7?13041627:7597744),t(c,h,f,d,s%4===2?1549172:492384),t(d,f,m,u,1195832),t(u,m,a,l,1469268),(s===5||s===8||s===11)&&i(n(r,.12,.085),n(o,.29,-.023),n(r,.29,-.023),6806438)}})}var Sb=`
  varying vec2 local;
  void main() {
    local = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,wb=`
  varying vec2 local;
  void main() {
    float shade = 1.0 - smoothstep(.12, 1.0, length(local));
    gl_FragColor = vec4(.013, .006, .025, .58 * shade * shade);
    #include <colorspace_fragment>
  }
`,Tb=`
  attribute vec4 ink;
  varying vec4 paint;
  void main() {
    paint = ink;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ab=`
  varying vec4 paint;
  void main() {
    gl_FragColor = paint;
    #include <colorspace_fragment>
  }
`;function nm(i,t,e,n,s=Vi){let r=new Float32Array(e*12),o=new Float32Array(e*16),l=new Uint16Array(e*6);for(let R=0;R<e;R++){let D=R*4;l.set([D,D+1,D+2,D,D+2,D+3],R*6)}let a=new ve;a.setIndex(new Ne(l,1));let c=new Ne(r,3).setUsage(wi),h=new Ne(o,4).setUsage(wi);a.setAttribute("position",c),a.setAttribute("ink",h),a.setDrawRange(0,0);let d=new Je({vertexShader:Tb,fragmentShader:Ab,side:Pe,blending:s,transparent:!0,depthWrite:!1,forceSinglePass:!0}),f=new fe(a,d);f.name=t,f.frustumCulled=!1,f.renderOrder=n,i.add(f);let u=0,m=0,x=0,p=0,g=1,y=0,w=0,v=1;function S(R,D,G,q,N){m=R,x=D,p=G,w=q,v=N,g=N,y=-q}function b(R,D,G,q,N,X){let J=R*3,H=R*4;r[J]=m+D*g+q*w,r[J+1]=x+G,r[J+2]=p+D*y+q*v,o[H]=N.r,o[H+1]=N.g,o[H+2]=N.b,o[H+3]=X}function T(R,D,G,q,N,X,J,H,Z,k,P,F,B,tt,Mt=tt){if(u>=e)return;let gt=u++*4;b(gt,R,D,G,B,tt),b(gt+1,q,N,X,B,tt),b(gt+2,J,H,Z,B,Mt),b(gt+3,k,P,F,B,Mt)}function _(){a.setDrawRange(0,u*6),c.clearUpdateRanges(),h.clearUpdateRanges(),u>0&&(c.addUpdateRange(0,u*12),h.addUpdateRange(0,u*16),c.needsUpdate=!0,h.needsUpdate=!0),f.visible=u>0,u=0}function A(){a.dispose(),d.dispose()}return{origin:S,quad:T,commit:_,dispose:A}}function Th(i,t,e,n,s,r,o,l,a){let c=r*.24,h=.1,d=-.31,f=o*.16,u=a;for(let m=1;m<=t;m++){let x=m/t,p=r*(.24+.64*x)+Math.sin(x*4.5-e)*s*x,g=.1+Math.sin(x*5.1-e*.7)*s*x*.8+x*.06,y=-.31-x*n,w=o*((1-x)*Math.sin(Math.PI*x)+.13*(1-x)),v=a*(1-x)**.72;i.quad(c-f,h,d,c+f,h+f*.48,d,p+w,g+w*.48,y,p-w,g,y,l,u,v),c=p,h=g,d=y,f=w,u=v}}function Nf(i,t,e,n,s,r,o,l){i.quad(t-s,e,n,t,e+.06*r,n+r,t+s,e,n,t,e-.06*r,n-r,o,l)}function Eb(i,t,e,n,s,r,o,l){for(let a=0;a<r;a++){if(a%5===4)continue;let c=n+a/r*Ti,h=n+(a+.9)/r*Ti,d=Math.cos(c)*t,f=Math.sin(c)*t,u=Math.cos(h)*t,m=Math.sin(h)*t;i.quad(d,f,e+f*.34,d*s,f*s,e+f*.4,u*s,m*s,e+m*.4,u,m,e+m*.34,o,l)}}function im(i){let t=new pe;t.name="Arena projectile trails",i.add(t);function e(S,b,T,_=0){let A=new ti(b,T,wh);return A.name=S,A.count=0,A.frustumCulled=!1,A.renderOrder=_,A.instanceMatrix.setUsage(wi),t.add(A),A}let n=new Ie({vertexColors:!0,side:Pe}),s={arrow:e("Longbow arrow",yb(),n),ray:e("Crystal lance",vb(),n),slug:e("Copper piston",Mb(),n),feather:e("Folded jade knife",bb(),n)},r=Object.values(s),o=new $e(2,2).rotateX(-Math.PI/2),l=new Je({vertexShader:Sb,fragmentShader:wb,transparent:!0,depthWrite:!1}),a=e("Projectile ground shadows",o,l,2),c=nm(t,"Swept projectile ribbons",wh*50,3),h=nm(t,"Projectile shock rings and stars",wh*37,4,si),d=new Re,f=Object.fromEntries(Object.entries(em).map(([S,b])=>[S,{ink:new Nt(b.ink),edge:new Nt(b.edge),light:new Nt(b.light)}])),u=!0,m=!0,x=!0,p=!1;function g(S,b,T,_,A,R,D,G,q){d.position.set(b,T,_),d.rotation.set(0,A,R,"YXZ"),d.scale.set(D,G,q),d.updateMatrix(),S.setMatrixAt(S.count++,d.matrix)}function y(S,b){if(p)return;let T=Number.isFinite(b)?b:0;for(let _ of r)_.count=0;a.count=0;for(let _ of S?.shots??[]){if(a.count>=wh)break;let A=_.kind;if(!Object.hasOwn(s,A))continue;let{x:R,z:D,vx:G,vz:q}=_;if(!Number.isFinite(R)||!Number.isFinite(D)||!Number.isFinite(G)||!Number.isFinite(q))continue;let N=em[A],X=f[A],J=Number.isFinite(_.id)?_.id%997*.618:0,H=Math.atan2(G,q),Z=Math.sin(H),k=Math.cos(H),P=T*(A==="slug"?21:11)+J,F=Number.isFinite(_.r)&&_.r>0?Math.min(1.65,Math.max(.7,_.r/N.r)):1,B=A==="feather"&&_.returning,tt=_b+Math.sin(P*.58)*.065,Mt=A==="ray"?P*.2:Math.sin(P*.78)*(A==="feather"?.36:.12);g(s[A],R,tt,D,H,Mt,F,F,F),g(a,R,.042,D,H,0,F*.53,1,F*(A==="ray"?.97:.76)),c.origin(R,tt,D,Z,k),h.origin(R,tt,D,Z,k);let gt=N.length*(B?1.15:1)*(.91+.09*Math.cos(P));if(m){let lt=u?12:8;Th(c,lt,P,gt,.2,0,N.width*1.7,X.ink,.6),Th(c,lt,P,gt*.91,.2,0,N.width*.72,X.edge,.94),Th(c,lt,P+.7,gt*.79,.27,.52,N.width*.49,X.light,.68),(u||B)&&Th(c,lt,P+2.3,gt*.83,.29,-.29,N.width*.41,X.edge,.86)}if(!x)continue;let pt=Math.pow(.5+.5*Math.sin(P*.81),6),W=A==="ray"?.78:.48,L=.65+pt*.11;Nf(h,.035,.2,W,.038+.075*pt,.25+.26*pt,X.light,L),Nf(h,.035,.2,W,.18+.15*pt,.047+.05*pt,X.light,L);let $=u?13:6;for(let lt=0;lt<$;lt++){let dt=T*(.8+lt%4*.24)+lt*.373+J,bt=dt-Math.floor(dt),wt=(lt%2?1:-1)*(.18+bt*.55)+.12*Math.sin(lt*9),nt=.12+bt*.34*Math.sin(lt*3.54),ht=Math.sin(Math.PI*bt)*(B?.91:.65),it=(.018+lt%3*.014)*(1-bt*.51);Nf(h,wt,nt,-.3-bt*gt,it,it*(2+lt%5),lt%3?X.edge:X.light,ht)}if(A==="slug"){let lt=P/Ti-Math.floor(P/Ti);Eb(h,.46+lt*.49,.36-lt*.67,P*.1,.91,u?22:13,X.light,.78*(1-lt))}}for(let _ of r)_.instanceMatrix.needsUpdate=_.count>0;a.instanceMatrix.needsUpdate=a.count>0,c.commit(),h.commit()}function w(S){u=S.tier==="high",m=S.trails,x=S.particles}function v(){if(!p){p=!0,t.removeFromParent();for(let S of r)S.dispose(),S.geometry.dispose();n.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose(),h.dispose(),t.clear()}}return{update:y,dispose:v,setQuality:w}}var sm={ember:{cloth:2236465,armor:3942711,shadow:1512993,hem:11813943,scarf:15878705,fold:10232350,edge:16754266,gold:16300395,skin:15644820,shade:12023136,hair:2170154,strand:4864844,iris:16755289,width:1.02},tide:{cloth:2437975,armor:3426151,shadow:1515326,hem:6389170,scarf:2677708,fold:2591382,edge:11075568,gold:12840439,skin:16768464,shade:13802396,hair:14937087,strand:11255263,iris:4361182,width:.9},gale:{cloth:2698283,armor:4474171,shadow:1777188,hem:8812878,scarf:14854712,fold:9856038,edge:16767612,gold:14202989,skin:13013869,shade:8410680,hair:2565408,strand:4865836,iris:14134869,width:1.13},prism:{cloth:2497349,armor:3876953,shadow:1642790,hem:13212741,scarf:6109566,fold:3613777,edge:16437361,gold:16499299,skin:7882025,shade:4926503,hair:1317954,strand:2899314,iris:16766293,width:.89},forge:{cloth:3420213,armor:12080686,shadow:2301731,hem:16751447,scarf:11350059,fold:7808545,edge:16740388,gold:16494708,skin:11891270,shade:9129010,hair:2890785,iris:15773285,width:1.27},flock:{cloth:2323812,armor:4764310,shadow:1391677,hem:8840636,scarf:2391154,fold:3055492,edge:10154442,gold:15580252,width:.91}},Of=new z(0,1,0),Cb=new z(0,-1,0),rm=new Nt,cs=_o.clamp,De=_o.lerp,el=i=>i*i*(3-2*i),wo=new Map,Ff=new z,be=new z;function Eh(i,t=0,e=0,n=0){let s=new pe;return s.position.set(t,e,n),i.add(s),s}function wr(i,t,e,n,s,r,o=0,l=0,a=0){let c=t.index?t.toNonIndexed():t.clone();c.deleteAttribute("uv"),o&&c.rotateX(o),l&&c.rotateY(l),a&&c.rotateZ(a),c.translate(n,s,r),rm.setHex(e);let h=c.getAttribute("position"),d=new Float32Array(h.count*3);for(let f=0;f<h.count;f++)rm.toArray(d,f*3);c.setAttribute("color",new Ne(d,3)),i.pieces.push(c)}function ne(i,t,e,n,s,r,o,l,a=0){wo.has("sphere")||wo.set("sphere",new pr(1,12,8));let c=wo.get("sphere").clone().scale(r,o,l);wr(i,c,t,e,n,s,0,0,a),c.dispose()}function cn(i,t,e,n,s,r,o,l,a=0,c=0,h=0){wo.has("box")||wo.set("box",new En(1,1,1));let d=wo.get("box").clone().scale(r,o,l);wr(i,d,t,e,n,s,a,c,h),d.dispose()}function ge(i,t,e,n,s,r,o,l,a=1,c=10,h=0){let d=new xn(r,o,l,c).scale(1,1,a);wr(i,d,t,e,n,s,0,0,h),d.dispose()}function me(i,t,e,n,s,r,o=5,l=1){let a=new z(...e),c=new z(...n),h=c.clone().sub(a),d=h.length(),f=new gn().setFromUnitVectors(Of,h.normalize()),u=new xn(r,s,d,o).scale(1,1,l);u.applyQuaternion(f),a.add(c).multiplyScalar(.5),wr(i,u,t,a.x,a.y,a.z),u.dispose()}function Ke(i,t,e,n,s,r=0,o=0,l=0){let a=new yi;a.moveTo(...e[0]);for(let h of e.slice(1))a.lineTo(...h);a.closePath();let c=new dr(a,{depth:s,bevelEnabled:!1});wr(i,c,t,r,o,n,0,0,l),c.dispose()}function Xs(i,t,e,n,s,r,o,l=0,a=0,c=0){let h=new ki(r,o,5,18);wr(i,h,t,e,n,s,l,a,c),h.dispose()}function Rb(i,t){for(let e of i){let n=new fe(zs(e.pieces),e.lightMaterial??t);n.castShadow=!e.lightMaterial,n.receiveShadow=!0,e.add(n);for(let s of e.pieces)s.dispose();delete e.pieces,delete e.lightMaterial}}function Ib(i,t,e){let n=t,s=n.width;ge(i,n.cloth,0,.37,0,.332*s,.213*s,.52,.66,8),ne(i,n.armor,0,.48,.08,.325*s,.244,.174),ge(i,n.shadow,0,.144,0,.249*s,.256*s,.122,.78,10),ge(i,n.hem,0,.177,0,.257*s,.255*s,.022,.79,10),ge(i,n.fold,0,.103,0,.257*s,.257*s,.022,.79,10);let r=[[-.12,-.038],[-.067,-.072],[.15,.2],[.11,.232]],o=[[.13,-.14],[.165,-.105],[-.134,.223],[-.177,.202]];Ke(i,n.shadow,r,.181,.026,0,.38),Ke(i,n.hem,o,.182,.029,0,.403);for(let a=0;a<3;a++){let c=.25+a*.067;for(let h of[-1,1])cn(i,a===2?n.hem:n.armor,h*.141,c,.206,.149,.046,.037,0,h*.41,h*.07),ne(i,n.gold,h*.128,c+.01,.229,.016,.016,.012)}Ke(i,n.gold,[[0,.054],[.052,0],[0,-.054],[-.052,0]],.202,.026,0,.144),Ke(i,n.fold,[[0,.028],[.028,0],[0,-.028],[-.028,0]],.228,.007,0,.144),ge(i,n.scarf,0,.675,0,.225,.244,.136,.88,10,-.11);let l=[[-.198,.077],[.198,.121],[.159,.016],[.073,-.098],[-.028,-.076],[-.161,-.011]];if(Ke(i,n.scarf,l,.164,.036,0,.627),me(i,n.edge,[-.167,.672,.207],[.165,.715,.207],.015,.009),me(i,n.fold,[-.115,.613,.205],[.114,.65,.207],.017,.009),ne(i,n.scarf,-.202,.667,-.11,.159,.098,.132,-.24),e==="gale"){me(i,n.gold,[-.255,.632,.147],[.201,.224,.207],.029,.027,7);for(let a=0;a<8;a++){let c=a/8;cn(i,n.fold,De(-.248,.203,c),De(.628,.224,c),De(.177,.24,c),.063,.009,.019,0,0,-.25)}}me(i,n.shadow,[.46,-.142,-.234],[-.53,.224,-.247],.055,.047,7),me(i,n.hem,[.42,-.127,-.273],[-.43,.19,-.286],.023,.014,5);for(let a of[.17,.68,.93])ne(i,n.gold,De(.46,-.53,a),De(-.142,.224,a),-.246,.062,.061,.058)}function Pb(i,t,e){ge(i,t.shadow,0,-.03,0,.118,.14,.195),ne(i,t.hair,0,.204,-.031,.283,.321,.245),ne(i,t.skin,0,.176,.038,.247,.273,.225);for(let s of[-1,1])ne(i,t.shade,s*.232,.156,.005,.058,.082,.064,s*.21),ne(i,t.gold,s*.245,.114,.037,.022,.032,.023);let n=[[-.233,.121],[-.143,.099],[0,.144],[.148,.102],[.233,.123],[.204,-.01],[.091,-.105],[-.086,-.104],[-.202,-.007]];ne(i,t.shadow,0,.025,.089,.228,.146,.169),Ke(i,t.shadow,n,.168,.056,0,.021),Ke(i,t.armor,[[-.143,.089],[0,.134],[.142,.078],[.083,.019],[.059,-.051],[-.064,-.051],[-.112,.035]],.213,.049,0,.015);for(let s of[-1,1])me(i,t.hem,[s*.052,-.026,.268],[s*.137,.038,.229],.011,.011),ne(i,t.shadow,s*.108,.225,.231,.099,.052,.026,s*.16),ne(i,16772832,s*.107,.225,.253,.077,.029,.016,s*.17),ne(i,t.iris,s*.105,.227,.268,.025,.029,.009),ne(i,t.shadow,s*.103,.227,.277,.012,.019,.006),ne(i,16774876,s*.104-.009,.238,.279,.008,.009,.005),me(i,t.hair,[s*.041,.267,.257],[s*.178,.299,.217],.021,.025);e!=="gale"&&(ge(i,t.hem,0,.32,0,.266,.273,.083,.91,10,-.11),Ke(i,t.gold,[[-.103,.045],[.108,.033],[.105,-.036],[-.118,-.041]],.241,.014,-.015,.322),Ke(i,t.shadow,[[-.044,-.02],[0,.025],[.043,-.02],[0,-.012]],.256,.006,-.014,.322),e==="ember"?([[[-.179,.346,.095],[-.346,.496,.095],.122],[[-.151,.39,.169],[-.279,.521,.249],.111],[[-.069,.419,.181],[-.109,.565,.268],.104],[[.062,.432,.129],[.158,.594,.14],.108],[[.148,.413,.095],[.31,.519,.152],.137],[[.179,.36,.092],[.295,.28,.194],.12],[[-.177,.353,.131],[-.259,.21,.171],.11]].forEach(([r,o,l],a)=>me(i,a===3?t.strand:t.hair,r,o,l,.003,5,.67)),ne(i,t.hair,0,.425,-.053,.244,.168,.215)):(ne(i,t.hair,0,.407,-.047,.276,.162,.255),me(i,t.hair,[-.072,.41,.177],[-.276,.158,.172],.132,.008,6,.76),me(i,t.strand,[-.136,.398,.191],[-.265,.18,.181],.046,.006,5,.67),me(i,t.hair,[.135,.411,.154],[.266,.207,.145],.129,.008,6,.79),me(i,t.hair,[.205,.34,.012],[.265,.04,.049],.112,.011,6,.81),me(i,t.strand,[-.022,.492,.094],[.155,.385,.228],.045,.007,5,.67)))}function Lb(i,t){let e=Eh(i,0,.362,-.027);e.rotation.x=-.095,e.rotation.z=-.075,e.pieces=[],ge(e,5785395,0,0,0,.552,.562,.049,.94,20),ge(e,11239754,0,.104,0,.27,.551,.184,.94,20),ge(e,14529905,0,.224,0,.08,.272,.062,.94,20),Xs(e,15521175,0,.011,0,.54,.024,Math.PI/2);for(let n of[.121,.183,.258,.326,.398,.466,.512]){let s=n<=.27?De(.255,.196,(n-.08)/.19):De(.196,.012,(n-.27)/.281);Xs(e,n>.3?13344867:15585941,0,s,0,n,.012,Math.PI/2)}for(let n=0;n<20;n++){let s=n*Math.PI/10,r=Math.cos(s),o=Math.sin(s)*.94;me(e,n%2?14728579:9728577,[r*.074,.257,o*.074],[r*.272,.198,o*.272],.008,.009),me(e,n%2?14072445:9531458,[r*.271,.199,o*.271],[r*.543,.018,o*.543],.011,.01)}Xs(e,t.hem,0,.155,0,.333,.016,Math.PI/2);for(let n of[-1,1])me(e,t.gold,[n*.336,.064,.143],[n*.206,-.309,.159],.022,.02,7);return ne(e,t.scarf,-.503,.011,.09,.056,.058,.048),e}function Db(i,t,e,n,s,r){let o=r*.5,l=n===3?[[-o,.015],[o,-.014],[o*.91,-s*.43],[o*.46,-s*.28],[-o*.12,-s],[-o*.73,-s*.54]]:[[-o,.009],[o,-.024],[o*.86,-s*1.08],[-o*.9,-s]];Ke(i,n%2?t.scarf:t.fold,l,-.017,.045),Ke(i,t.scarf,[[-o*.94,.002],[o,-.021],[o*.2,-s*.28],[-o*.67,-s*.85]],.027,.009),me(i,t.edge,[o*.74,-.038,.032],[o*(n===3?.37:.65),-s*.75,.032],.012,.007),e==="ember"&&Ke(i,t.edge,[[-o*.78,-s*.42],[-o*.44,-s*.59],[-o*.74,-s*.78]],.035,.005)}function Ub(i,t,e,n,s,r){ge(i,n.cloth,0,-.17,0,.158,.12,.363,.92,8),ne(i,n.armor,s*.007,-.064,.031,.171,.135,.174);for(let o=0;o<3;o++){let l=-.12-o*.074;cn(i,o===0?n.hem:n.armor,s*.024,l,.105,.249-o*.027,.059,.116,-.07,s*.18,s*.15),cn(i,n.gold,s*.057,l,.172,.018,.025,.008,0,0,s*.15)}r==="gale"&&(ge(i,n.gold,0,-.237,.008,.133,.138,.041,.95,9),ge(i,n.fold,0,-.267,.008,.131,.136,.025,.95,9)),ge(t,n.shadow,0,-.121,0,.116,.084,.291,.95,8),cn(t,n.armor,0,-.129,.083,.153,.21,.065,.05,0,0);for(let o=0;o<3;o++)cn(t,o===1?n.hem:n.fold,0,-.072-o*.067,.122,.174-o*.017,.027,.014,0,0,s*.2);ne(e,n.shadow,0,-.035,.023,.1,.105,.09),ne(e,n.skin,0,-.091,.041,.092,.041,.065),ne(e,n.skin,-s*.072,-.038,.072,.041,.057,.041)}function om(i,t,e,n,s){ge(i,n.cloth,0,-.23,0,.173,.129,.47,.91,8),ne(i,n.shadow,0,-.374,.01,.131,.154,.132);let r=[[-.162,.165],[.159,.124],[.153,-.151],[.09,-.217],[-.114,-.159]];Ke(i,n.armor,r,.109,.058,0,-.145,s*.16);for(let o=0;o<3;o++)cn(i,o===2?n.hem:n.shadow,.009*s,-.103-o*.084,.179,.26-o*.017,.024,.012,0,0,s*.15),ne(i,n.gold,s*.073,-.065-o*.093,.182,.015,.013,.009);ge(t,n.shadow,0,-.184,0,.127,.086,.405,.94,8),ne(t,n.armor,0,-.047,.084,.119,.103,.069),Ke(t,n.hem,[[-.074,.059],[.083,.055],[.059,-.162],[0,-.211],[-.057,-.15]],.076,.033,0,-.128);for(let o=0;o<3;o++)cn(t,o%2?n.shadow:n.armor,0,-.16-o*.054,.099,.174,.024,.069,0,0,s*.16);ne(e,n.shadow,0,-.037,.077,.108,.096,.187),cn(e,n.armor,0,-.083,.071,.207,.055,.321),cn(e,n.hem,0,-.011,.133,.178,.031,.089,-.16,0,s*.2),me(e,n.shadow,[0,-.016,.231],[0,-.074,.265],.014,.012)}function Nb(i,t){ge(i,t.shadow,0,-.026,0,.044,.048,.348,.93,8);for(let s=0;s<5;s++)cn(i,t.scarf,0,-.151+s*.062,.039,.071,.033,.015,0,0,s%2?.42:-.42);ge(i,t.gold,0,-.199,0,.055,.049,.047,.89,7),ge(i,t.gold,0,.162,0,.131,.119,.043,.69,8),ge(i,14995626,0,.208,0,.065,.064,.063,.55,6),Ke(i,6847897,[[-.055,.208],[.052,.208],[.039,.791],[.002,1.28],[-.093,1.475],[-.11,1.276],[-.077,.801]],-.035,.07);let n=[[-.056,.242],[-.021,.242],[-.042,.805],[-.064,1.286],[-.093,1.474],[-.11,1.276],[-.077,.801]];Ke(i,15268863,n,.035,.007),Ke(i,11856114,n,-.042,.007),me(i,13822455,[.052,.23,.037],[.037,.785,.037],.016,.011,5)}function Fb(i,t,e){ge(i,t.cloth,0,.37,0,.334*t.width,.211*t.width,.57,.69,8),ne(i,t.cloth,0,.49,.037,.32*t.width,.224,.192),ge(i,t.scarf,0,.13,0,.259*t.width,.265*t.width,.137,.76,8);for(let n of[-1,1])if(e==="forge")me(i,t.shadow,[n*.269,.62,.174],[n*.099,.179,.213],.064,.051,6),cn(i,t.hem,n*.158,.337,.224,.1,.091,.033,0,0,n*.33);else{let s=e==="prism"?.22:.17;Ke(i,t.armor,[[0,.45],[n*s,.66],[n*.287,.55],[n*.158,.21]],.184,.022),me(i,t.gold,[n*s,.66,.208],[n*.047,.36,.224],.018,.013)}e==="prism"?(Xs(i,t.gold,0,.325,.238,.062,.014),ne(i,t.edge,0,.325,.238,.021,.028,.014)):e==="forge"?(cn(i,t.scarf,.225,.08,.196,.146,.249,.052,.18,.2,-.21),cn(i,t.gold,0,.12,.218,.186,.107,.027,0,0,.11)):Ke(i,t.hem,[[0,.524],[.088,.463],[0,.317],[-.088,.463]],.224,.015)}function hm(i,t,e){ge(i,t.shade,0,-.035,0,.114,.135,.187),ne(i,t.skin,0,.183,.029,e?.216:.258,e?.254:.288,.224),ne(i,t.skin,0,.162,.248,.047,.063,.051);for(let n of[-1,1])ne(i,t.skin,n*(e?.209:.252),.146,.016,.055,.074,.057,n*.2),ne(i,t.shade,n*.103,.221,.23,.071,.029,.026,n*-.16),me(i,t.hair,[n*.045,.256,.251],[n*.157,.278,.212],.018,.013);ne(i,t.shade,0,.076,.237,.064,.016,.021)}function Ob(i,t,e,n,s){hm(i,e,!0);let r=s(i);ne(i,e.hair,0,.287,-.052,.25,.229,.227);let o=n(i,0,.308,-.355);Xs(o,e.gold,0,0,0,.523,.036),Xs(o,e.edge,0,0,0,.437,.018);for(let c=0;c<12;c++){let h=c*Math.PI/6,d=Math.sin(h),f=Math.cos(h),u=c%3===0?.624:.536;me(o,e.gold,[d*.428,f*.428,0],[d*u,f*u,0],.019,.012),c%3===0&&ne(o,e.edge,d*u,f*u,0,.033,.033,.029)}let l=[],a=[];for(let c of[-1,1]){ne(r,e.iris,c*.103,.223,.258,.051,.016,.009,c*-.17),ne(i,e.gold,c*.235,.057,.068,.027,.075,.025,c*.16);for(let f=0;f<2;f++){let u=n(i,c*(.185+f*.049),.33-f*.08,-.075+f*.12),m=.72-f*.13;for(let x=0;x<8;x++){let p=.06-x*.003,g=-x*m/8;ne(u,x%2?e.strand:e.hair,c*(.02*(x%2)+x*.014),g,-x*.009,p,.092,p,c*(x%2?.38:-.36))}ne(u,e.gold,c*.096,-m*.82,-.065,.043,.034,.046),l.push({tail:u,side:c,braid:f})}let h=n(t,c*.145,.14,-.1),d=[[-.12,0],[.12,0],[c*.18,-.67],[-c*.049,-.78],[-c*.162,-.55]];Ke(h,e.armor,d,-.017,.032),me(h,e.gold,[c*.12,0,.018],[c*.18,-.67,.018],.017,.013),me(h,e.gold,[c*.18,-.67,.018],[-c*.049,-.78,.018],.013,.014),a.push({panel:h,side:c})}return(c,h,d,f,u)=>{o.rotation.set(-.72-.1*d,0,.18*c+u);for(let{tail:m,side:x,braid:p}of l)m.rotation.set(.28+h*.78+d*.5,x*.12,x*.07+.15*Math.sin(c*6.2+p));for(let{panel:m,side:x}of a)m.rotation.set(.33+h*.88+d*.62+f*.14,0,x*(.12+.07*Math.sin(c*6)))}}function kb(i,t,e){hm(i,e,!1),ne(i,e.hair,0,.051,.096,.217,.156,.162),ne(i,e.hair,0,.1,.239,.126,.043,.043);for(let n of[-1,1])ne(i,16770507,n*.104,.222,.254,.048,.012,.01,n*-.16),ne(i,e.hair,n*.099,.222,.264,.013,.015,.008),me(t,e.skin,[n*.252,.578,0],[n*.389,.586,.012],.12,.129,8)}function Ws(i,t,e,n,s){let r=new ve;r.setAttribute("position",new jt([...e,...n,...s,...e,...s,...n],3)),r.computeVertexNormals(),wr(i,r,t,0,0,0),r.dispose()}function Bb(i,t,e,n){ne(i,e.cloth,0,.211,-.04,.288,.306,.256),me(i,e.cloth,[0,.374,-.154],[0,.585,-.252],.171,.006,5,.83),ne(i,e.shadow,0,.202,.128,.246,.253,.161),Ke(i,15986660,[[-.21,.337],[0,.401],[.21,.337],[.188,.129],[0,.044],[-.188,.129]],.253,.042);let s=[0,.082,.568],r=[0,.253,.306];for(let l of[-1,1]){let a=[l*.134,.142,.293];Ws(i,l>0?15921641:14081239,r,a,s),Ws(i,12044740,a,[0,.061,.273],s),Ke(i,e.shadow,[[l*.044,.226],[l*.186,.276],[l*.165,.235],[l*.067,.205]],.298,.007),me(i,e.gold,[l*.079,.291,.305],[l*.17,.331,.305],.018,.013)}let o=[-1,1].map(l=>{let a=n(t,l*.177,.576,-.198);for(let c=0;c<4;c++){let h=[l*c*.104,-c*.07,-c*.008],d=[l*(.82-c*.05),-.387-c*.139,-.045],f=[l*(.5-c*.043),-.29-c*.112,.099],u=[l*(.135+c*.093),-.257-c*.071,-.046];Ws(a,e.armor,h,d,f),Ws(a,e.fold,h,f,u),Ws(a,e.shadow,u,f,d),me(a,e.hem,f,d,.012,.004)}return a});return(l,a,c,h,d,f)=>{o.forEach((u,m)=>{let x=m?1:-1,p=.1*Math.sin(l*7+m);u.rotation.set(.83+a*.32+c*.31+f*.29,x*(.12+h*.79-d*.45+p),x*(-.13-.2*f))})}}var am={prism:Ob,forge:kb,flock:Bb};function zb(i,t,e,n,s,r,o){if(r!=="forge"){ge(i,n.cloth,0,-.172,0,.148,.1,.354,.91,8),ge(t,n.armor,0,-.124,0,.108,.089,.285,.91,8),ge(t,n.gold,0,-.236,0,.095,.098,.049,.89,8),ne(i,n.armor,s*.02,-.04,.016,.147,.12,.132),ne(e,r==="prism"?n.skin:n.shadow,0,-.034,.025,.091,.099,.078);return}ne(i,n.skin,0,-.129,0,.173,.229,.148),ne(i,n.shade,0,-.312,0,.115,.104,.117),ge(t,n.shadow,0,-.12,0,.138,.176,.296,.9,8);for(let c=0;c<3;c++)ge(t,c===1?n.hem:n.armor,0,-.05-c*.09,0,.139+c*.018,.153+c*.016,.071,.9,8);cn(e,n.shadow,0,-.09,.07,.39,.253,.285),cn(e,n.armor,0,-.058,.063,.365,.183,.31,.14,0,0);let l=o(e);for(let c=0;c<4;c++){let h=(c-1.5)*.096,d=-.195+.02*Math.abs(c-1.5);cn(e,n.hem,h,d,.091,.084,.156,.285,.08,0,h*.43),cn(e,n.armor,h,d-.054,.12,.076,.043,.219,.08,0,h*.43),me(l,n.edge,[h-.031,d+.035,.237],[h+.015,d-.025,.239],.012,.006)}ne(e,n.armor,-s*.178,-.05,.163,.069,.101,.089,s*.49);let a=[[-.151,.002,.224],[-.06,-.034,.222],[.004,-.011,.219],[.08,-.046,.222],[.152,-.006,.221]];a.slice(1).forEach((c,h)=>me(l,n.edge,a[h],c,.012,.01))}function Vb(i,t,e){ge(i,t.shadow,0,.245,0,.043,.059,.876,.97,7),ge(i,t.gold,0,.31,0,.032,.041,.588,.93,8);for(let n of[-.17,.09,.593])ge(i,t.hem,0,n,0,.058,.055,.057,.9,7);Xs(i,t.gold,0,.73,0,.173,.024),Xs(i,t.gold,0,.73,0,.173,.013,0,Math.PI/2),ne(e(i),t.iris,0,.729,0,.075,.075,.075)}function lm(i,t){ge(i,t.shadow,0,-.04,0,.039,.05,.245,.77,6),cn(i,t.gold,0,.08,0,.145,.039,.069);let e=[-.101,.561,.007],n=[.064,.168,0],s=[-.076,.113,0],r=[.014,.302,.027];Ws(i,14876656,e,n,r),Ws(i,6142374,e,r,s),Ws(i,11790554,n,s,e)}function cm(i,t,e,n){i.position.copy(t),Ff.subVectors(e,t),i.scale.y=Ff.length()/n,i.quaternion.setFromUnitVectors(Cb,Ff.normalize())}function um(i,t,e){let n=sm[t]??sm.ember,s=Object.hasOwn(am,t)?am[t]:void 0,r=t==="forge",o=t==="flock",l=Number.isFinite(Number(e))?Number(e)*2.05:0,a=new ni({vertexColors:!0,roughness:.77,metalness:.07}),c=t==="prism"||r?new Ie({vertexColors:!0}):void 0,h=Eh(i),d=Eh(h),f=[];function u(H,Z,k,P){let F=Eh(H,Z,k,P);return F.pieces=[],f.push(F),F}function m(H){let Z=u(H);return Z.lightMaterial=c,Z}let x=u(d,0,.996,0);ge(x,n.shadow,0,.018,0,.253*n.width,.272*n.width,.203,.76,8);let p=u(x,0,.001,0),g=u(p,0,.774,.03);s?Fb(p,n,t):(Ib(p,n,t),Pb(g,n,t));let y=s?.(g,p,n,u,m),w,v;if(t==="gale"){let H=Lb(g,n);f.push(H),w=u(H,-.501,-.02,.091),me(w,n.gold,[0,0,0],[-.015,-.2,.012],.021,.016),v=u(w,-.015,-.198,.012),ge(v,n.scarf,0,-.078,0,.027,.063,.159,.76,6),ge(v,n.edge,0,-.018,0,.045,.042,.035,.79,7)}else if(!s){w=u(g,0,.456,-.185),ne(w,n.hair,0,.045,-.084,.129,.127,.147),ge(w,n.scarf,0,.056,-.131,.111,.117,.043,1.1,7,-.35),me(w,n.hair,[0,.083,-.165],[.015,-.033,-.351],.121,.071,7);let H=t==="tide"?.37:.25;v=u(w,.015,-.033,-.321),me(v,n.hair,[0,.024,.013],[.042,-.22,-H],.11,.008,7),me(v,n.strand,[.037,.006,.002],[.145,-.122,-H*.89],.063,.002,6),me(v,n.hair,[-.043,.016,.009],[-.112,-.165,-H*1.13],.069,.003,6)}let S=(s?[]:[-1,1]).map((H,Z)=>{let k=p,P=0;return Array.from({length:4},(F,B)=>{let tt=u(k,B===0?-.179+H*.045:0,B===0?.664:-P,B===0?-.171:0);return P=(t==="tide"?.391:.35)*(Z===0?1:.78)*(1-B*.061),Db(tt,n,t,B,P,(.288-B*.035)*(Z===0?1:.81)),k=tt,tt})}),b=[-1,1].map(H=>{let Z=u(p),k=u(p),P=u(p);return s?zb(Z,k,P,n,H,t,m):Ub(Z,k,P,n,H,t),{upper:Z,lower:k,hand:P}}),T=r?void 0:u(b[1].hand,0,-.05,.035),_=o?u(b[0].hand,0,-.05,.035):void 0;o?(lm(T,n),lm(_,n)):t==="prism"?Vb(T,n,m):T&&Nb(T,n);let A=[-1,1].map(H=>{let Z=u(x,H*.151*n.width,-.035,0),k=u(Z,0,-.458,0),P=u(k,0,-.41,0);if(r){let F={...n,armor:n.cloth,hem:6509128,gold:n.armor};om(Z,k,P,F,H)}else om(Z,k,P,n,H);return{thigh:Z,calf:k,boot:P}});Rb(f,a);let R=new z,D=new z,G=new z,q=new z,N=new gn,X;function J(H,Z){let k=Math.hypot(H.vx??0,H.vz??0),P=cs(k/4.7,0,1),F=Z*14.3+l,B=cs((H.dash??0)/.16,0,1),tt=cs((H.hit??0)/.18,0,1),Mt=cs((H.stun??0)/.25,0,1),gt=cs((H.attack??0)/.24,0,1),pt=r&&gt?0:cs((H.cast??0)/.36,0,1),W=cs((H.guard??0)/.32,0,1),L=gt?el(1-gt):0,$=gt?el(Math.min(gt*6,1)):0,lt=pt?Math.min(pt*5,1):0,dt=W?Math.min(W*6,1):0,bt=Math.max($,lt,dt),wt=P*(1-bt*.72),nt=H.hp<=0;nt?X??=Z:X=void 0;let ht=nt?el(cs((Z-X)/.43,0,1)):0;h.position.set(H.x,0,H.z),h.rotation.y=H.angle,d.position.set(ht*.14,.15*ht,0),d.rotation.set(-.18*tt+1.3*ht,0,-.23*ht),x.position.y=.991+.032*Math.sin(Z*4.1)+.073*Math.abs(Math.sin(F))*wt-B*.182-dt*.1-Mt*.12-ht*.17,x.rotation.y=wt*.13*Math.sin(F),p.rotation.set(.23*P+.46*B+.13*dt-tt*.27+Mt*.21,wt*-.14*Math.sin(F)+$*De(r?.46:.86,r?-.4:-.78,L)+lt*.18,wt*.12*Math.cos(F)-$*.11+tt*.22+Mt*.16*Math.sin(Z*40)),g.rotation.set(-.15*P-.31*B-.12*dt+tt*.17,-.17*p.rotation.y,.05*Math.sin(Z*3.9)-p.rotation.z*.53),y?.(Z,P,B,dt,lt,$),w?.rotation.set(-.11*P+.24*B+.15*tt+.17*Math.sin(Z*11+1.1)*Math.max(.2,P),.18*Math.sin(Z*9.8)*Math.max(.2,P),.12*Math.sin(Z*8)),v?.rotation.set(.18*B+.18*Math.sin(Z*11-.8)*Math.max(.2,P),.16*Math.sin(Z*9.8-1.4),.18*Math.sin(Z*8-.75)),S.forEach((it,rt)=>it.forEach((xt,ut)=>{let O=Math.sin(Z*(P?13:8)-ut*1.14+rt*1.65);xt.rotation.set(ut===0?1.08+.53*P+O*.12+B*.29:-.14+O*(.13+P*.18)+.12*B,(rt?-.19:.14)+.21*O+$*(L-.5)*.5,(ut===0?rt?.35:-.36:.03)+O*.17)})),A.forEach(({thigh:it,calf:rt,boot:xt},ut)=>{let O=ut===0?-1:1,U=Math.sin(F+ut*Math.PI);it.rotation.set(-.17*O+U*.86*wt-B*(O>0?-.73:.79)+.35*dt-ht*.41,.03*O,O*(.12+.09*bt)),rt.rotation.x=.135+Math.max(0,-U)*.82*wt+.39*dt+.44*B+ht*.25,xt.rotation.x=-.72*it.rotation.x-.57*rt.rotation.x});for(let it=0;it<b.length;it++){let{upper:rt,lower:xt,hand:ut}=b[it],O=it?1:-1,U=Math.sin(F+it*Math.PI);if(D.set(O*.34*n.width,.604,.015),G.set(O*(.43+.04*wt+.1*B),.286+wt*.079*Math.abs(U),-.023-U*.237*wt-.189*B),R.set(O*(.415+.08*wt+.17*B),.029+.18*wt*Math.abs(U)+it*.05,.17-U*.43*wt-.55*B),r){if(R.lerp(be.set(O*.38,.35,.29-B*.69),.82-wt*.3),gt&&it){let Y=el(cs((.22-H.attack)/.055,0,1));R.lerp(be.set(De(.48,.192,Y),De(.43,.58,Y),De(.08,.86,Y)),$),G.lerp(be.set(De(.53,.31,Y),De(.31,.56,Y),De(-.03,.47,Y)),$)}}else if(o&&gt){let Y=Math.sin(L*Math.PI);R.lerp(be.set(O*De(.61,.17,L),.37+.13*Y,De(-.07,.65,L)),$),G.lerp(be.set(O*De(.47,.34,L),.4,.23*L),$)}else if(gt&&it){let Y=De(-.15,3.05,L);be.set(.08+.57*Math.cos(Y),.47+.19*Math.sin(Y),-.08+.65*Math.sin(Y)),R.lerp(be,$),be.set(.28+.3*Math.cos(Y),.43,.06+.25*Math.sin(Y)),G.lerp(be,$)}if(W&&(be.set(O*(r?.211:.255),r?.646:it?.49:.41,r?.358:.348),R.lerp(be,dt),be.set(O*.455,.34,.079),G.lerp(be,dt)),pt){let Y=el(1-pt);o?be.set(O*De(.19,.78,Y),.57,.47):r?be.set(O*.28,it?.61:.45,it?De(.38,.81,Y):.25):t==="prism"?be.set(O*.28,it?.85:.57,it?.28:De(.4,.85,Y)):be.set(O*(it?.27:De(.16,.28,Y)),it?.42:De(.48,.64,Y),it?.205:De(.21,.76,Y)),R.lerp(be,lt),o?be.set(O*De(.35,.58,Y),.45,.21):r?be.set(O*.37,.42,it?De(.1,.39,Y):.08):t==="prism"?be.set(O*.39,it?.63:.49,it?.1:.31):be.set(O*.42,.42,it?.112:.235),G.lerp(be,lt)}Mt&&(be.set(O*.48,.57,.23),R.lerp(be,Mt*.51)),cm(rt,D,G,.342),cm(xt,G,R,.264),ut.position.copy(R),ut.quaternion.copy(xt.quaternion)}if(q.set(.5+B*.32,.26-P*.51-B*.14,.88-B*2.05),gt){let it=De(-.38,3.3,L);be.set(Math.cos(it),De(.77,-.22,L),Math.sin(it)),q.lerp(be,$)}W&&q.lerp(be.set(-1.16,.7,.23),dt),pt&&q.lerp(be.set(.76,.77,-.22),lt),_&&(N.copy(b[0].hand.quaternion).invert(),be.set(-q.x,q.y,q.z).normalize().applyQuaternion(N),_.quaternion.setFromUnitVectors(Of,be)),T&&(N.copy(b[1].hand.quaternion).invert(),q.normalize().applyQuaternion(N),T.quaternion.setFromUnitVectors(Of,q),T.rotateY(-.35+.85*L)),a.color.setRGB(1,1-tt*.29,1-tt*.4),a.emissive.setRGB(tt*.37,tt*.063,tt*.04)}return{root:h,update:J,dispose(){h.removeFromParent(),h.traverse(H=>{H.isMesh&&H.geometry.dispose()}),a.dispose(),c?.dispose()}}}var nl=25.8,il=14.4,fm=[{floor:"#345454",grout:"#283d40",crest:"#d3ad74",trim:"#9a7050",cliff:"#2d3939",cliffTop:"#464944",shadow:"#1c292d",ravine:"#13272b",clouds:"#8b7769",wood:"#a53d2d",darkWood:"#472929",bark:"#513334",tiles:"#233c3c",leaves:["#ca492b","#e4843f","#96342c","#ad4b30"],gold:"#d99350",paper:"#ffc873",snow:null},{floor:"#273f55",grout:"#1d3143",crest:"#74a5a6",trim:"#638591",cliff:"#222e47",cliffTop:"#394960",shadow:"#192539",ravine:"#0a152b",clouds:"#597997",wood:"#315a70",darkWood:"#252e4d",bark:"#26394d",tiles:"#1e2b4a",leaves:["#5e8092","#426d91","#355674","#746eaa"],gold:"#c79d72",paper:"#ffd293",snow:null},{floor:"#3d5869",grout:"#2c4555",crest:"#b8cbd4",trim:"#8fa5a9",cliff:"#374b61",cliffTop:"#6d8796",shadow:"#263943",ravine:"#233a51",clouds:"#8dabb9",wood:"#865053",darkWood:"#503f4f",bark:"#4f4853",tiles:"#466374",leaves:["#a6c8d8","#e4e9e7","#839fb5","#c3d2dd"],gold:"#bba397",paper:"#ffe0a2",snow:"#c8dce3"}];function pm(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function mm(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ur(n);return s.colorSpace=pn,s.anisotropy=4,s}function Gb(i,t){let e=pm(6217),n=new Nt(i.floor);return mm(1536,864,(s,r,o)=>{s.fillStyle=i.grout,s.fillRect(0,0,r,o);let l=34;for(let h=l,d=0;h<o-l-1;d++){let f=Math.min(o-l-h,43+e()*12);for(let u=l;u<r-l-1;){let m=Math.min(r-l-u,53+e()*(d%2?109:141)),x=n.clone().multiplyScalar(.79+e()*.43);s.fillStyle=x.getStyle();let p=2+e()*5;s.beginPath(),s.moveTo(u+p,h+1),s.lineTo(u+m-4,h+1.5),s.lineTo(u+m-1.5,h+p+1),s.lineTo(u+m-1.8,h+f-5),s.lineTo(u+m-5,h+f-2.3),s.lineTo(u+3,h+f-2),s.lineTo(u+1,h+f-p-1),s.lineTo(u+1.6,h+p),s.closePath(),s.fill(),s.fillStyle="rgba(218,226,207,.09)",s.fillRect(u+p,h+2,m-p-8,1.5),e()<.45&&m>24&&f>10&&(s.strokeStyle="rgba(6,18,24,.21)",s.lineWidth=1,s.beginPath(),s.moveTo(u+m-18,h+f-2),s.lineTo(u+m-21,h+f-9),s.lineTo(u+m-33,h+f-12),s.lineTo(u+m-38,h+f-19),s.stroke()),u+=m}h+=f}let a=s.createRadialGradient(r/2,o/2,70,r/2,o/2,755);a.addColorStop(0,t===1?"#84b2ba32":"#ced3ac26"),a.addColorStop(1,"#080d1963"),s.fillStyle=a,s.fillRect(0,0,r,o);for(let h=0;h<320;h++){let d=e()*r,f=e()*o,u=12+e()*95,m=s.createRadialGradient(d,f,0,d,f,u);m.addColorStop(0,h%4===0?"#aedbc52e":"#24223447"),m.addColorStop(1,"#00000000"),s.fillStyle=m,s.fillRect(d-u,f-u,u*2,u*2)}s.save(),s.translate(r/2,o/2),s.strokeStyle=i.crest,s.fillStyle=i.crest;let c=(h,d,f)=>{s.globalAlpha=d,s.lineWidth=f,s.beginPath(),s.arc(0,0,h,0,Math.PI*2),s.stroke()};c(265,.64,4),c(252,.44,2),c(220,.28,2),c(174,.39,2);for(let h=0;h<24;h++)s.rotate(Math.PI/12),s.globalAlpha=h%6===0?.75:.41,s.beginPath(),s.moveTo(0,-243),s.lineTo(h%6===0?9:4,-233),s.lineTo(0,-225),s.lineTo(h%6===0?-9:-4,-233),s.closePath(),s.fill();for(let h=0;h<6;h++)s.rotate(Math.PI/3),s.globalAlpha=.21,s.beginPath(),s.moveTo(0,-15),s.bezierCurveTo(-108,-49,-49,-119,0,-161),s.bezierCurveTo(49,-119,108,-49,0,-15),s.fill(),s.globalAlpha=.61,s.lineWidth=2.5,s.stroke(),s.beginPath(),s.moveTo(0,-140),s.bezierCurveTo(-18,-113,22,-74,0,-35),s.stroke(),s.beginPath(),s.moveTo(0,-54),s.quadraticCurveTo(30,-81,34,-104),s.moveTo(-1,-79),s.quadraticCurveTo(-30,-93,-29,-112),s.stroke();c(12,.7,3),s.restore(),s.lineWidth=4,s.strokeStyle=i.trim,s.strokeRect(15,15,r-30,o-30),s.globalAlpha=.58,s.lineWidth=1.5,s.strokeRect(25,25,r-50,o-50),s.strokeStyle=i.crest;for(let[h,d,f,u]of[[36,36,1,1],[r-36,36,-1,1],[36,o-36,1,-1],[r-36,o-36,-1,-1]])s.save(),s.translate(h,d),s.scale(f,u),s.lineWidth=4,s.beginPath(),s.moveTo(101,0),s.lineTo(0,0),s.lineTo(0,101),s.moveTo(73,12),s.lineTo(12,12),s.lineTo(12,73),s.moveTo(21,48),s.lineTo(21,21),s.lineTo(48,21),s.stroke(),s.restore();s.globalAlpha=1;for(let h=0;h<53e3;h++){let d=e()*r,f=e()*o;s.fillStyle=h%3===0?"rgba(215,230,222,.1)":"rgba(14,22,24,.13)",s.fillRect(d,f,1+e()*2.5,.7+e()*2)}for(let h=0;h<620;h++){let d=e()*r,f=e()<.5?e()**3*114:o-e()**3*114;s.save(),s.translate(d,f),s.rotate(e()*Math.PI),s.globalAlpha=.12+e()*.66,s.fillStyle=i.leaves[h%4],s.beginPath(),s.ellipse(0,0,1.3+e()*4,.9+e()*2,0,0,Math.PI*2),s.fill(),s.restore()}})}function kf(i){return mm(128,128,t=>{let e=t.createRadialGradient(64,64,3,64,64,62);e.addColorStop(0,i),e.addColorStop(.36,i),e.addColorStop(1,"#00000000"),t.fillStyle=e,t.fillRect(0,0,128,128)})}function To(i){let t=[],e=(a,c,h,d,f,u=1,m=1,x=1,p=0,g=0,y=0)=>{if(a.index){let b=a;a=b.toNonIndexed(),b.dispose()}let w=a.attributes.position.count,v=new Float32Array(w*3),S=new Nt(c);for(let b=0;b<w;b++){let T=.92+Math.floor(b/3)%7*.018;v[b*3]=S.r*T,v[b*3+1]=S.g*T,v[b*3+2]=S.b*T}a.setAttribute("color",new Ne(v,3)),a.deleteAttribute("uv"),a.scale(u,m,x).rotateX(p).rotateY(g).rotateZ(y).translate(h,d,f),t.push(a)};return{paint:e,box:(a,c,h,d,f,u,m,x=0)=>e(new En(1,1,1),m,a,c,h,d,f,u,0,0,x),disc:(a,c,h,d,f,u,m,x=8,p=0)=>e(new xn(d,f,u,x),m,a,c,h,1,1,1,0,p),rock:(a,c,h,d,f,u,m,x,p=0)=>e(new vi(1,p),m,a,c,h,d,f,u,0,x,.14),rod:(a,c,h,d,f,u=7)=>{let m=new z().subVectors(c,a),x=new z().addVectors(a,c).multiplyScalar(.5),p=new xn(h,d,m.length(),u);p.applyQuaternion(new gn().setFromUnitVectors(new z(0,1,0),m.normalize())),e(p,f,x.x,x.y,x.z)},finish:a=>{let c=zs(t);t.forEach(d=>d.dispose());let h=new fe(c,i);return a.add(h),h}}}function Hb(i,t,e){let s=e.wood;for(let r of[-1,1]){let o=2.54*r;i.disc(o,-1.93,-8.4,.39,.61,.37,e.cliffTop),i.disc(o,-1.68,-8.4,.26,.34,.17,e.tiles),i.disc(o,-.48,-8.4,.19,.28,2.38,s,9),i.disc(o,-1.5,-8.4,.277,.283,.08,e.gold,9),i.disc(o,.58,-8.4,.204,.212,.105,e.gold,9),i.box(o,-.05,-8.4+.235,.067,1.92,.018,new Nt(s).multiplyScalar(1.22))}i.box(0,.17,-8.4,6.37,.18,.38,s),i.box(0,.255,-8.4,6.44,.07,.42,e.darkWood),i.box(0,.545,-8.4+.195,.63,.59,.12,e.darkWood),i.box(0,.58,-8.4+.26,.51,.45,.012,e.gold);for(let[r,o,l,a,c]of[[0,.56,.3,.042,0],[0,.67,.27,.037,0],[0,.505,.18,.04,0],[0,.61,.035,.24,0],[-.1,.49,.04,.18,-.64],[.1,.49,.04,.18,.64]])i.box(r,o,-8.4+.27,l,a,.014,e.darkWood,c);for(let r=-9;r<=9;r++){let o=r*.403,l=Math.pow(Math.abs(o/3.6),4)*.34,a=Math.sign(o)*Math.pow(Math.abs(o/3.6),3)*.28;i.box(o,.89+l,-8.4,.43,.23,.59,s,a),i.box(o,1.052+l,-8.4,.43,.2,.89,e.tiles,a),i.rod(new z(o,1.14+l,-8.4-.45),new z(o,1.16+l,-8.4+.45),.041,.039,e.darkWood,7),e.snow&&i.box(o,1.175+l,-8.4-.09,.425,.06,.6,e.snow,a)}for(let r of[-3.44,3.44])i.box(r,.26,-8.4,.065,.5,.065,e.darkWood),Bf(i,t,e,r,-.22,-8.4+.02,.69)}function Bf(i,t,e,n,s,r,o){let l=o*.31;i.disc(n,s-o*.36,r,l*1.13,l*.87,o*.16,e.darkWood,6,Math.PI/6),i.disc(n,s+o*.35,r,l*.47,l*1.4,o*.26,e.tiles,6,Math.PI/6),i.disc(n,s+o*.51,r,l*.16,l*.51,o*.15,e.gold,6,Math.PI/6),t.disc(n,s,r,l,l*.98,o*.55,e.paper,6,Math.PI/6);for(let a=0;a<6;a++){let c=(a/3+.16666666666666666)*Math.PI;i.box(n+Math.sin(c)*l,s,r+Math.cos(c)*l,.033,o*.59,.033,e.darkWood)}}function dm(i,t,e,n,s,r,o,l){let a=(d,f,u)=>new z(n+d*o,s+f*o,r+u*o),c=a(.23*l,1.3,.06),h=a(.08*l,2.2,0);i.rod(a(0,0,0),c,.115*o,.26*o,t.bark),i.rod(c,h,.069*o,.119*o,t.bark);for(let d=0;d<8;d++){let f=d*2.389+e()*.6,u=.46+e()*1.11,m=a(Math.cos(f)*u+l*.28,2.2+e()*.96,Math.sin(f)*u*.83);i.rod(d%2===0?h:c,m,.025*o,.066*o,t.bark,5);for(let x=0;x<6;x++){let p=(e()-.5)*.98*o,g=(e()-.5)*1.15*o;i.rock(m.x+p,m.y+(e()-.3)*.55*o,m.z+g,(.43+e()*.31)*o,(.22+e()*.31)*o,(.43+e()*.32)*o,t.leaves[(d+x)%4],f+x,x%3===0?1:0)}}for(let d=0;d<4;d++){let f=d*Math.PI/2+.4;i.rod(a(0,.24,0),a(Math.cos(f)*.52,-.02,Math.sin(f)*.49),.024*o,.12*o,t.bark,5)}}function Wb(i,t,e,n){let{box:s,rock:r,disc:o,rod:l}=i;s(0,-.56,0,nl+.32,1.09,il+.32,e.cliffTop),s(0,-1.16,0,nl+.07,.25,il+.07,e.shadow),s(0,-.19,0,nl+.46,.26,il+.46,e.tiles),s(0,-.095,0,nl+.53,.14,il+.53,e.cliffTop);for(let a of[-1,1]){for(let c=0;c<18;c++){let h=c*1.55-13.2,d=.6+n()*1.7;r(h,-1.8-d*.67,a*(7.08+n()*.63),1.04+n(),d,.68+n()*.47,c%3===0?e.cliffTop:e.cliff,n()*Math.PI)}for(let c=0;c<9;c++){let h=c*1.85-7.19;r(a*(13.25+n()),-1.7-n()*2,h,.8+n()*1.64,1.4+n()*1.9,1.15+n(),c%3===0?e.cliffTop:e.cliff,n()*Math.PI)}}for(let a of[-1,1]){let c=a*7.79;for(let h=0;h<12;h++){let d=4.45+.71*h;s(a*d,-.146-h*.019,c,.72,.355,.69,e.cliffTop),s(a*d,-.281-h*.02,c,.73,.075,.72,e.tiles)}}for(let a of[-1,1]){let c=a*(a>0?8.05:7.86),h=a>0?-.29:-.82;for(let d of[-1,1])for(let f=0;f<6;f++){let u=d*(4.49+f*1.51);o(u,h,c,.2,.26,.23,e.tiles,4,Math.PI/4),s(u,h+.47,c,.185,1.01,.188,e.wood),s(u,h+.99,c,.235,.092,.225,e.gold),o(u,h+1.085,c,.034,.113,.13,e.darkWood,6),f>0&&(s(u-d*.75,h+.52,c,1.49,.13,.115,e.wood),s(u-d*.75,h+.81,c,1.5,.135,.159,e.wood),s(u-d*.75,h+.89,c,1.49,.044,.19,e.darkWood),s(u-d*.75,h+.66,c,.1,.39,.092,e.darkWood)),(f===0||f===4)&&Bf(i,t,e,u,h+1.25,c,.59)}}for(let a=0;a<12;a++){let c=a<6?-1:1,h=a%6,d=c*(7.47+h*.39),f=-.24-h*.21-(c<0?h*.09:0);s(0,f,d,6.33-h*.13,.36,.54,e.cliffTop),s(0,f+.17,d+.06,6.35-h*.13,.069,.49,e.tiles),s(0,f+.212,d+.11,6.24-h*.13,.024,.07,e.trim)}for(let a of[-1,1]){s(a*3.63,-1.39,-8.42,1.26,.31,2.46,e.cliffTop);for(let h of[5.9*a,10.45*a])o(h,-1.48+.11,-8.53,.28,.34,.22,e.cliffTop,6),s(h,-1.48+.84,-8.53,.091,1.51,.091,e.darkWood),s(h,-1.48+1.58,-8.53,.63,.07,.079,e.gold),s(h,-1.48+1.13,-8.53+.035,.49,.827,.035,e.wood),s(h,-1.48+1.14,-8.53+.06,.08,.67,.011,e.gold),s(h,-1.48+.76,-8.53+.062,.49,.053,.012,e.gold),i.paint(new Fn(1),e.paper,h,-1.48+1.31,-8.53+.075,.12,.12,.035);for(let h=0;h<4;h++){let d=a*(10.3+h*1.35);r(d,-2.08-n()*.9,-8-n()*2.25,1.04+n(),.7+n()*.8,1+n(),e.cliffTop,n()),e.snow&&r(d,-1.29-n()*.45,-8.7,.85,.18,.7,e.snow,n())}for(let h=0;h<2;h++){let d=a*(13.58+h*.34),f=h===0?-3.9:5.8;r(d,-1.64,f,1.32,1.17,1.44,e.cliffTop,n(),1),dm(i,e,n,d,-1.22,f,h===0?.87:.64,a)}dm(i,e,n,a*8.27,-1.9,-9.4,.67,a);let c=new z(a*3.54,-.27,-8.97);for(let h=1;h<10;h++){let d=new z(a*(3.54+h*.87),-.27-Math.sin(h*.35)*.28,-8.97);l(c,d,.023,.023,e.gold,5),h%2===1&&s(d.x,d.y-.14,d.z,.066,.23,.026,e.paper,.23*a),c.copy(d)}}Hb(i,t,e)}function Xb(i,t,e,n,s){let r=kf(t.clouds+"92");n.push(r);let o=new Ie({map:r,transparent:!0,opacity:.36,depthWrite:!1});s.push(o);let l=[[-11,16,17,5],[-2,17,18,5.5],[9,16.8,18,6],[-13,-11.5,15,7],[0,-13,25,7],[14,-12,15,7],[-17,2,13,16],[17,2.8,14,18]],a=new ti(new $e(1,1),o,l.length),c=new Re;for(let[h,[d,f,u,m]]of l.entries())c.position.set(d,-5-e()*.5,f),c.rotation.set(-Math.PI/2,0,0),c.scale.set(u,m,1),c.updateMatrix(),a.setMatrixAt(h,c.matrix);i.add(a)}function qb(i,t,e,n,s){let r=kf(t.paper+"94");n.push(r);let o=new Ie({map:r,blending:si,depthWrite:!1,transparent:!0,opacity:e===1?.74:.36,toneMapped:!1});s.push(o);let l=new ti(new $e(1,1),o,10),a=new Re;a.rotation.x=-Math.PI*.31;let c=0;for(let h of[-1,1]){for(let d of[4.49,10.53])for(let[f,u]of[[.96,8.22],[.43,-7.7]])a.position.set(h*d,f,u),a.scale.set(1.33,1.33,1),a.updateMatrix(),l.setMatrixAt(c++,a.matrix);a.position.set(h*3.44,-.22,-8.21),a.scale.set(1.59,1.59,1),a.updateMatrix(),l.setMatrixAt(c++,a.matrix)}i.add(l)}function Yb(i,t,e){let n=new pe,s=new pe,r=new pe,o=new pe;n.add(s,r),s.add(o);let l=To(t),a=To(t),c=To(t),h=To(e),d=i.cliffTop,f=new Nt(i.cliffTop).lerp(new Nt("#899797"),.36),u=f.clone().multiplyScalar(1.35);l.disc(0,.075,0,.79,.97,.15,d,8,Math.PI/8),l.disc(0,.18,0,.61,.775,.12,u,8,Math.PI/8),l.disc(0,.29,0,.41,.55,.14,f,8,Math.PI/8),l.disc(0,.65,0,.26,.34,.62,f,4,Math.PI/4),l.disc(0,.996,0,.49,.3,.145,d,6,Math.PI/6),l.disc(0,1.08,0,.56,.51,.083,u,6,Math.PI/6),Bf(l,h,i,0,1.41,0,.79);let m=i.snow??u;l.disc(0,1.77,0,.31,.64,.155,m,6,Math.PI/6),l.disc(0,1.94,0,.155,.31,.179,d,6,Math.PI/6),l.rock(0,2.09,0,.112,.13,.112,u,.8);for(let x=0;x<4;x++){let p=x*Math.PI/2;l.paint(new Fn(.085),d,Math.sin(p)*.221,.69,Math.cos(p)*.221,1,1.63,1);let g=[[-.19,.92],[-.06,.81],[-.1,.67],[.046,.52],[.027,.37]];for(let y=1;y<g.length;y++){let w=([v,S])=>new z(v*Math.cos(p)+.257*Math.sin(p),S,.257*Math.cos(p)-v*Math.sin(p));c.rod(w(g[y-1]),w(g[y]),.024,.027,i.shadow,5)}}a.disc(0,.061,0,.86,.95,.12,d,7,.22);for(let x=0;x<7;x++){let p=x*2.399,g=.11+x*.088;a.rock(Math.cos(p)*g,.185-x*.016,Math.sin(p)*g,.265,.195-x*.013,.21,x%2?u:f,p)}return l.finish(s).castShadow=!0,h.finish(s),c.finish(o),a.finish(r),{display:n,standing:s,rubble:r,crack:o,hp:void 0,hit:-100}}function Zb(i,t,e,n,s){let r=e===2?96:61,o=e===2?new Fn(1):new Ua(new yi([new Tt(-.13,0),new Tt(-.05,.046),new Tt(-.06,.1),new Tt(.005,.069),new Tt(.066,.112),new Tt(.061,.045),new Tt(.13,.008),new Tt(.049,-.043),new Tt(.034,-.1),new Tt(-.022,-.053),new Tt(-.086,-.067)])),l=new Ie({side:Pe,transparent:!0,opacity:e===0?.75:.6});s.push(l);let a=new ti(o,l,r);a.instanceMatrix.setUsage(wi),a.frustumCulled=!1,i.add(a);let c=Array.from({length:r},(d,f)=>(a.setColorAt(f,new Nt(t.leaves[f%4])),{x:n()*33,y:n()*4.9,z:n()*20,spin:n()*6.28,speed:.18+n()*.52,size:.29+n()*.71})),h=new Re;return d=>{for(let[f,u]of c.entries()){let m=u.spin+d*u.speed,x=d*(e===2?.4:.58)+Math.sin(m)*.54;h.position.set(-16.5+(u.x+x+33)%33,.06+((u.y-d*u.speed)%4.9+4.9)%4.9,-9.2+u.z+Math.sin(m*.9)*.8),h.rotation.set(m*1.65,m,m*.42),h.scale.setScalar(u.size*(e===2?.035:.88)),h.updateMatrix(),a.setMatrixAt(f,h.matrix)}a.instanceMatrix.needsUpdate=!0}}function gm(i,t,e=0){let n=fm[e]??fm[0],s=pm(8372),r=new pe;r.name="Mountain shrine",i.add(r);let o=[],l=[],a=Gb(n,e);o.push(a);let c=new ni({map:a,roughness:.94,metalness:.015}),h=new ni({roughness:.91,vertexColors:!0,flatShading:!0}),d=new Ie({vertexColors:!0,toneMapped:!1}),f=new Ie({color:n.ravine});l.push(c,h,d,f);let u=new fe(new $e(nl,il),c);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,r.add(u);let m=new fe(new $e(100,100),f);m.rotation.x=-Math.PI/2,m.position.y=-7,r.add(m),Xb(r,n,s,o,l);let x=To(h),p=To(d);Wb(x,p,n,s),x.finish(r).receiveShadow=!0,p.finish(r),qb(r,n,e,o,l);let g=kf("#141a238a"),y=new Ie({map:g,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});o.push(g),l.push(y);let w=new $e(1,1),v=[],S=Zb(r,n,e,s,l);function b(T,_){for(S(T);v.length<_.length;){let A=Yb(n,h,d),R=new fe(w,y);R.rotation.x=-Math.PI/2,R.position.y=.012,A.display.add(R),A.shade=R,r.add(A.display),v.push(A)}for(let[A,R]of v.entries()){let D=_[A];if(R.display.visible=!!D,!D){R.hp=void 0;continue}let{x:G,z:q,r:N,hp:X,maxHp:J}=D,H=X/(J||1);R.hp!==void 0&&X<R.hp&&(R.hit=T),(X>R.hp||T<R.hit)&&(R.hit=-100),R.hp=X,R.display.position.set(G,0,q),R.display.scale.setScalar(N),R.shade.scale.set(2.73,2.3,1),R.shade.position.x=.14,R.shade.position.z=.12,R.standing.visible=X>0,R.rubble.visible=X<=0,R.crack.visible=H<.67;let Z=Math.max(0,1-(T-R.hit)*5);R.standing.rotation.z=Math.sin((T-R.hit)*55)*Z*.1}}return b(0,t),{update:b,dispose(){let T=new Set([w]);r.traverse(_=>{_.geometry&&T.add(_.geometry),_.isInstancedMesh&&_.dispose()});for(let _ of T)_.dispose();for(let _ of l)_.dispose();for(let _ of o)_.dispose();i.remove(r)}}}var sl=Math.PI*2,$b=i=>Math.max(0,Math.min(1,i)),Ch={lens:[10050047,16762202,16777165],rail:[10050047,16762202,16777165],hammer:[14038033,16742443,16773282],punch:[14562577,16748082,16773808],echo:[14562577,16748082,16773808],nest:[2530414,9043921,15400946]},xm={lens:.82,rail:.68,hammer:.92,punch:.53,echo:.61,nest:.56},_m={lens:0,hammer:1,nest:2,rail:3},Jb=24,Kb=Object.fromEntries(Object.entries(Ch).map(([i,t])=>[i,t.map(e=>new Nt(e))])),jb=`
  varying vec2 u;
  void main() {
    u = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Qb=`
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
`;function ym(i,t){let e=t.flatMap(s=>s.flatMap(r=>i[r])),n=new ve;return n.setAttribute("position",new jt(e,3)),n}function t2(i,t){let e=[i.getAttribute("position"),t.getAttribute("position")],n=new Re;n.position.set(.25,.04,-.06),n.rotation.y=.18,n.scale.set(.29,.025,.026),n.updateMatrix();let s=new z,r=[],o=[];for(let[l,a]of[8316348,2132593].entries()){let c=new Nt(a),h=e[l];for(let d=0;d<h.count;d++)s.fromBufferAttribute(h,d),l===1&&s.applyMatrix4(n.matrix),r.push(s.x,s.y,s.z),o.push(c.r,c.g,c.b)}i.setAttribute("position",new jt(r,3)),i.setAttribute("color",new jt(o,3))}function vm(i){let t=new pe;t.name="Echo spell effects",i.add(t);let e=new Map,n=new Map,s=[],r={plane:new $e(1,1),box:new En(1,1,1),gem:new Fn(1,0),chip:new Na(1,0),hoop:new ki(1,.033,6,64).rotateX(Math.PI/2),hex:new ki(1,.045,5,6).rotateX(Math.PI/2),ring:new Oi(.95,1,80).rotateX(-Math.PI/2),beam:new xn(1,1,1,8,1).rotateX(Math.PI/2),bird:ym([[0,.09,.6],[0,.14,.15],[0,.17,-.43],[-.15,0,.01],[.15,0,.01],[0,-.07,-.13],[0,.28,.34]],[[0,1,6],[0,6,3],[0,4,6],[3,6,1],[4,1,6],[1,3,2],[1,2,4],[2,3,5],[2,5,4],[0,5,3],[0,4,5]]),wing:ym([[0,.04,.18],[0,0,-.3],[.37,.08,-.06],[.66,-.035,-.22],[.31,-.09,-.32],[.23,.025,.06]],[[0,5,2],[0,2,1],[1,2,4],[5,3,2],[2,3,4]])};t2(r.wing,r.gem);let o=new Map,l=new Re,a,c=!0,h=!0,d=!0,f=(P=t)=>{let F=new pe;return P.add(F),F};function u(P,F=1,B=!1){return new Ie({color:P,opacity:F,transparent:F<1||B,side:Pe,depthWrite:F===1&&!B,blending:B?si:Vi,toneMapped:!1,forceSinglePass:B})}function m(P,F,B,tt=0,Mt=0,gt=0){let pt=new fe(F,B);return pt.position.set(tt,Mt,gt),P.add(pt),pt}function x(P,F,B,tt){let Mt=new ti(F,B,tt);return Mt.instanceMatrix.setUsage(wi),Mt.frustumCulled=!1,P.add(Mt),Mt}function p(P){return Array.from({length:P},()=>new Re)}function g(P,F){let B=0;for(let tt of F)tt.visible&&(tt.updateMatrix(),P.setMatrixAt(B++,tt.matrix));P.count=B,P.visible=B>0,B>0&&(P.instanceMatrix.needsUpdate=!0)}function y(P,F,B){let[tt,Mt,gt]=Ch[F],pt=m(P,r.plane,new Je({vertexShader:jb,fragmentShader:Qb,transparent:!0,depthWrite:!1,side:Pe,toneMapped:!1,uniforms:{mode:{value:B},clock:{value:0},remaining:{value:1},alpha:{value:1},low:{value:new Nt(tt)},high:{value:new Nt(Mt)},white:{value:new Nt(gt)}}}),0,.045);return pt.rotation.x=-Math.PI/2,pt}function w(P,F=!1){let B=f(P),tt=u(15400946),Mt=u(16777215);Mt.vertexColors=!0,m(B,r.bird,tt);let gt=[-1,1].map(W=>{let L=f(B);return L.scale.x=W,L.position.x=W*.05,m(L,r.wing,Mt),L}),pt;if(F){let W=y(B,"nest",4);pt=W.material;let L=m(B,r.plane,pt);W.position.set(-.17,-.055,-.88),L.position.set(.17,-.055,-.88),W.rotation.set(-Math.PI/2,0,-.15),L.rotation.set(-Math.PI/2,0,.15),W.scale.set(.42,1.52,1),L.scale.copy(W.scale)}return{group:B,wings:gt,tailMaterial:pt}}function v(P,F){P.group.rotation.z=.1*Math.sin(F*8),P.wings.forEach((B,tt)=>{B.rotation.z=(tt?1:-1)*(.24+.61*Math.sin(F*20))}),P.tailMaterial&&(P.tailMaterial.visible=d,P.tailMaterial.uniforms.clock.value=F)}function S(P){let F=f(),B=y(F,P,_m[P]),[,tt,Mt]=Ch[P],gt=f(F),pt=[],W=[],L={lens:8,nest:6,hammer:11,rail:6}[P],$=p(L),lt=P==="hammer"?u(tt,.82,!0):P==="lens"?u(tt,.88,!0):u(Mt,.9,!0),dt=x(gt,P==="hammer"?r.chip:r.gem,lt,L);if(P==="lens"){pt.push(m(gt,r.hoop,u(tt,.91,!0)),m(gt,r.hoop,u(Mt,.72,!0)),m(gt,r.hex,u(11830527,.8,!0)));let bt=m(gt,r.gem,u(Mt,.9,!0));bt.scale.set(.25,.53,.25),pt.push(bt)}else if(P==="nest"){pt.push(m(gt,r.hex,u(tt,.77,!0)));for(let bt=0;bt<3;bt++)W.push(w(gt))}else P==="rail"&&pt.push(m(gt,r.hex,u(tt,.86,!0)));return{node:F,surface:B,details:gt,hoops:pt,shards:$,shardBatch:dt,cranes:W}}function b(P,F,B){let{kind:tt,x:Mt,z:gt,angle:pt=0,r:W=1,length:L=12}=P,$=$b(P.life/Math.max(.01,P.maxLife||1)),lt=1-$,{node:dt,surface:bt,details:wt,hoops:nt,shards:ht,shardBatch:it,cranes:rt}=F;if(dt.position.set(Mt,0,gt),dt.rotation.y=pt,bt.material.uniforms.remaining.value=$,bt.material.uniforms.clock.value=B,bt.scale.set(2*W,tt==="rail"?L:2*W,1),bt.position.z=tt==="rail"?L*.5:0,tt==="lens"){wt.position.y=1.63-.63*lt;let xt=Math.min(W*.67,2.1)*(1-lt*.34);nt[0].rotation.set(.63+Math.sin(B*2)*.23,B*1.3,.38),nt[1].rotation.set(-.58,-B*1.8,-.48),nt[2].rotation.set(.12,B*.96,.07),nt[0].scale.setScalar(xt),nt[1].scale.setScalar(xt*.84),nt[2].scale.setScalar(xt*1.14),nt[3].rotation.set(.22,B*3,.19),ht.forEach((ut,O)=>{let U=O*sl/ht.length-B*(1.4+lt);ut.position.set(Math.sin(U)*xt,.22*Math.sin(U*3),Math.cos(U)*xt),ut.scale.set(.1,.19+lt*.09,.1),ut.rotation.y=U})}else if(tt==="hammer")ht.forEach((xt,ut)=>{let O=ut*sl/ht.length,U=.55+.45*Math.sin(B*17+ut*2),Y=W*(.18+lt*(.52+.21*Math.sin(ut*5)));xt.position.set(Math.sin(O)*Y,.04+lt*.47*U,Math.cos(O)*Y),xt.rotation.set(O,B+ut,U*.73),xt.scale.setScalar(.1+lt*.16*U)});else if(tt==="nest"){wt.position.y=1.09+.09*Math.sin(B*5);let xt=Math.min(1,W*.72);nt[0].scale.setScalar(xt),nt[0].rotation.y=-B*.74,rt.forEach((ut,O)=>{let U=B*(1.15+lt*.8)+O*sl/rt.length;ut.group.position.set(Math.sin(U)*xt,.12+.17*Math.sin(U*2),Math.cos(U)*xt),ut.group.rotation.y=U+Math.PI/2,ut.group.scale.setScalar(.49+lt*.13),v(ut,B+O*.26)}),ht.forEach((ut,O)=>{let U=O*sl/ht.length;ut.visible=(O+1)/ht.length>lt,ut.visible&&(ut.position.set(Math.sin(U)*xt*1.2,-.11,Math.cos(U)*xt*1.2),ut.scale.setScalar(.12))})}else wt.position.y=.66,nt[0].scale.setScalar(Math.min(W,1.12)*(.95-lt*.47)),nt[0].rotation.set(Math.PI/2,0,B*1.8),ht.forEach((xt,ut)=>{let O=B*3+ut*sl/ht.length,U=Math.min(W,1.12)*(.93-lt*.53);xt.position.set(Math.sin(O)*U,Math.cos(O)*U,.03),xt.scale.set(.1,.1,.22+lt*.28),xt.rotation.z=-O});g(it,ht)}function T(P){P.removeFromParent();let F=new Set;P.traverse(B=>{B.material&&F.add(B.material),B.isInstancedMesh&&B.dispose()});for(let B of F)B.dispose()}function _(P,F){let B=o.get(P)?.pop();return B?(t.add(B.node??B.group),B):F()}function A(P,F,B){let tt=o.get(P);tt||(tt=[],o.set(P,tt));let Mt=F.node??F.group;tt.length===B?T(Mt):(Mt.removeFromParent(),tt.push(F))}function R(P,F){for(let[B,tt]of P)F.has(B)||(A(tt.poolKey,tt,tt.poolKey==="crane"?8:2),P.delete(B));F.clear()}function D(P){let[F,B,tt]=Ch[P],Mt=f(),gt=[],pt=p(P==="rail"?8:P==="punch"?4:0),W=[],L=P==="rail"||P==="punch",$=u(B,.72,!0),lt=u(F,.38,!0),dt=u(tt,.96,!0),bt=m(Mt,P==="lens"?r.hex:r.ring,$,0,.073),wt=m(Mt,r.ring,lt,0,.062);if(L){let it=P==="rail"?r.beam:r.gem;for(let rt of[lt,$,dt])gt.push(m(Mt,it,rt));if(P==="punch")pt.forEach((rt,xt)=>rt.rotation.set(.23,.16,xt*.05-.08)),W.push({mesh:x(Mt,r.box,$,4),transforms:pt});else for(let[rt,xt]of[dt,$].entries())W.push({mesh:x(Mt,r.hex,xt,4),transforms:pt.filter((ut,O)=>O%2===rt)})}else for(let it of[lt,$,dt])gt.push(m(Mt,P==="hammer"?r.chip:r.gem,it));let nt=x(Mt,r.chip,u(16777215,.92,!0),P==="rail"?70:40),ht=Array.from({length:nt.count},(it,rt)=>{let xt=rt*2.399963;return nt.setColorAt(rt,Kb[P][rt%3]),{x:Math.sin(xt),z:Math.cos(xt),speed:0,size:0,position:0,lift:0}});return{node:Mt,type:P,line:L,layers:gt,glints:pt,glintBatches:W,ring:bt,outer:wt,dust:nt,debris:ht,bloom:lt,glow:$,flash:dt}}function G(P){A("impact:"+P.type,P,4)}function q(P){let F=P.type;if(!Object.hasOwn(xm,F))return;s.length===Jb&&G(s.shift());let B=_("impact:"+F,()=>D(F));B.start=void 0,B.radius=P.r??(F==="punch"?.8:2.4),B.length=P.length??(F==="rail"?12:3.25),B.node.position.set(P.x,0,P.z),B.node.rotation.y=P.angle??0;let tt=(Mt,gt)=>Math.abs(Math.sin(Mt*47.359+gt*391.6+P.x*.4+P.z*1.3)*5973.108)%1;B.debris.forEach((Mt,gt)=>{Mt.size=.055+tt(gt,1)*.13,Mt.speed=.76+tt(gt,2)*1.03,Mt.position=B.line?tt(gt,3)*B.length:0,Mt.lift=.38+tt(gt,4)*2.1}),s.push(B)}function N(P,F){let{type:B,radius:tt,length:Mt,line:gt,ring:pt,outer:W,glow:L,bloom:$,flash:lt,layers:dt,glints:bt,glintBatches:wt,dust:nt,debris:ht}=P,it=1-(1-F)**3,rt=(1-F)**1.46;L.opacity=.82*rt,$.opacity=.5*rt,lt.opacity=.99*rt**1.68,nt.material.opacity=.86*rt,pt.scale.setScalar((gt?Math.min(tt,1.2):tt)*(.27+it*1.18)),pt.rotation.y=it*.6,W.scale.setScalar((gt?Math.min(tt,1.2):tt)*(.42+it*1.39)),B==="rail"?(dt.forEach((ut,O)=>{let U=tt*[.99,.68,.26][O]*Math.max(.06,1-F*1.21);ut.scale.set(U,U*[.96,.72,.64][O],Mt),ut.position.set(0,.77+O*.03,Mt*.5),ut.rotation.z=.42+it*.31*(O%2?-1:1)}),bt.forEach((ut,O)=>{ut.position.set(0,.78,Mt*((O+.32)/bt.length)),ut.rotation.set(Math.PI/2,0,O*.34+it),ut.scale.setScalar(tt*(.52+Math.sin(F*Math.PI)*.69))})):B==="punch"?(dt.forEach((ut,O)=>{ut.position.set(0,.9+O*.055,Mt*(.4+it*.48)),ut.scale.set(tt*[.97,.69,.43][O]*(.46+rt*.55),.57-O*.14,Mt*(.34-O*.053)),ut.rotation.z=it*.47}),bt.forEach((ut,O)=>{ut.position.set((O-1.5)*.2,1.04+.08*Math.sin(O),Mt*(.54+it*.47)),ut.scale.set(.19*rt,.25*rt,.39*rt)})):dt.forEach((ut,O)=>{let U=B==="hammer"?2.15:B==="lens"?1.78:.84;ut.position.set(0,.21+(1-F)*(.47+O*.09),0),ut.scale.set(tt*(.44-O*.11)*rt,U*(.84-O*.18)*rt,tt*(.47-O*.11)*rt),ut.rotation.set(.12+it*.2,O*.73+it*1.2,-.14)});for(let{mesh:ut,transforms:O}of wt)g(ut,O);if(nt.visible=h,!h)return;nt.count=c?ht.length:B==="rail"?36:24;let xt=Math.sin(F*Math.PI);for(let ut=0;ut<nt.count;ut++){let O=ht[ut],U=tt*it*O.speed;l.position.set(O.x*U,Math.max(.07,.21+xt*O.lift+(gt?.43:0)),gt?O.position+O.z*it*.57:O.z*U),l.rotation.set(ut+F*5,F*7-ut,F*8),l.scale.set(O.size*rt,O.size*rt*1.5,O.size*rt),l.updateMatrix(),nt.setMatrixAt(ut,l.matrix)}nt.instanceMatrix.clearUpdateRanges(),nt.instanceMatrix.addUpdateRange(0,nt.count*16),nt.instanceMatrix.needsUpdate=!0}let X=new Set,J=new Set;function H(P,F){if(Number.isFinite(F)||(F=a??0),a!==void 0&&F<a)for(let B=s.length-1;B>=0;B--)s[B].start!==void 0&&(G(s[B]),s.splice(B,1));a=F;for(let B of P.zones??[]){if(!Object.hasOwn(_m,B.kind)||B.life<=0)continue;let tt=B.kind+":"+B.id;if(X.add(tt),!e.has(tt)){let Mt="zone:"+B.kind,gt=_(Mt,()=>S(B.kind));gt.poolKey=Mt,e.set(tt,gt)}b(B,e.get(tt),F)}R(e,X);for(let B of P.shots??[]){if(B.kind!=="crane")continue;if(J.add(B.id),!n.has(B.id)){let gt=_("crane",()=>w(t,!0));gt.poolKey="crane",n.set(B.id,gt)}let tt=n.get(B.id),Mt=F+(Number(B.id)||0)*.37;tt.group.position.set(B.x,1.04+.13*Math.sin(Mt*9),B.z),tt.group.rotation.y=Math.atan2(B.vx,B.vz),tt.group.scale.setScalar(Math.max(.74,2*(B.r??.4))),v(tt,Mt)}R(n,J);for(let B=s.length-1;B>=0;B--){let tt=s[B];tt.start??=F;let Mt=(F-tt.start)/xm[tt.type];Mt>=1?(G(tt),s.splice(B,1)):N(tt,Mt)}}function Z(){T(t),t.clear();for(let P of o.values())for(let F of P)T(F.node??F.group);o.clear(),e.clear(),n.clear(),s.length=0;for(let P of Object.values(r))P.dispose()}function k(P){c=P.tier==="high",h=P.particles,d=P.trails}return{update:H,burst:q,dispose:Z,setQuality:k}}var Rh=Math.PI*2,Mm=(i,t=0,e=1)=>Math.max(t,Math.min(e,i)),Wi={prism:[9590015,16763984,16773068],forge:[16728097,16747032,16768934],flock:[641685,8912863,15532024],ember:[16737835,16765291,16774092],tide:[1363925,8911850,15925235],gale:[16103751,16771221,16775375],blue:[3054019,10287103,16121855],coral:[14174787,16751217,16772834]},e2={fire:"ember",wave:"tide",wind:"gale"},n2={fire:0,pool:1,vortex:2,warning:3},i2=`
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,s2=`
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
`,r2=`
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
`,o2=`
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
`;function zf(i,t,e){let n=[],s=[],r=[];for(let l=0;l<=e;l++){let a=l/e,c=i(a),h=i(a+.001).sub(c),d=new z(-h.z,0,h.x).normalize().multiplyScalar(t(a)*.5);if(n.push(c.x-d.x,c.y-.035,c.z-d.z),n.push(c.x+d.x,c.y+.035,c.z+d.z),s.push(a,0,a,1),l<e){let f=l*2;r.push(f,f+2,f+1,f+1,f+2,f+3)}}let o=new ve;return o.setAttribute("position",new jt(n,3)),o.setAttribute("uv",new jt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function a2(){let i=[],t=[],e=[[.14,.02,.1],[.17,0,.31],[-.05,.012,.98],[-.21,-.025,.45],[-.1,-.07,.12],[-.018,.085,.42]],n=[[0,1,5,11588569],[1,2,5,16187391],[2,3,5,8036011],[3,4,5,5403007],[4,0,5,14609904],[4,3,2,2701640],[4,2,1,6060678],[4,1,0,7243665]],s=new Nt;for(let o=0;o<4;o++){let l=Math.cos(o*Rh/4),a=Math.sin(o*Rh/4);for(let[c,h,d,f]of n){s.setHex(f);for(let u of[c,h,d]){let[m,x,p]=e[u];i.push(m*l+p*a,x,-m*a+p*l),t.push(s.r,s.g,s.b)}}}let r=new ve;return r.setAttribute("position",new jt(i,3)),r.setAttribute("color",new jt(t,3)),r.computeVertexNormals(),r}function bm(i){let t=new pe;t.name="Combat effects",i.add(t);let e=new Set,n=O=>(e.add(O),O),s=O=>n(new Ie({toneMapped:!1,...O})),r=(O,U)=>n(new Je({vertexShader:i2,fragmentShader:O,uniforms:U,depthWrite:!1,transparent:!0,side:Pe,toneMapped:!1})),o=(O,U)=>r(r2,{color:{value:new Nt(O)},core:{value:new Nt(U)},opacity:{value:1},time:{value:0}});function l(O,U,Y,I=0){let At=new fe(O,U);return At.renderOrder=I,Y.add(At),At}let a=n(new $e(2,2).rotateX(-Math.PI/2)),c=n(new Oi(.89,1,64).rotateX(-Math.PI/2)),h=n(new wa(1,28).rotateX(-Math.PI/2)),d=n(new pr(1,28,16)),f=n(new vi(1,1)),u=n(a2()),m=n(new Oi(.075,.145,18).rotateX(-Math.PI/2)),x=n(new $e(2,2)),p=n(new Fn(1,0)),g=s({color:925739,transparent:!0,opacity:.3,depthWrite:!1}),y=s({vertexColors:!0,side:Pe}),w=s({color:1717312,side:Pe}),v=r(`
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
  `,{color:{value:new Nt(15859711)}});v.blending=si;let S=n(zf(O=>new z(Math.sin(O*Math.PI)*.44,Math.sin(O*Math.PI)*.25,-3+O*3.27),O=>.09+O*.52,30)),b=n(zf(O=>{let U=-1.26+O*2.52;return new z(Math.sin(U),.12+Math.sin(U)*.28,Math.cos(U))},O=>.07+.38*Math.sin(O*Math.PI),32)),T=n(zf(O=>{let U=-1.45+O*2.9,Y=.82+O*.24;return new z(Math.sin(U)*Y,.25+O*.73,Math.cos(U)*Y)},O=>.1+.45*Math.sin(O*Math.PI),42)),_={};for(let[O,[U,Y,I]]of Object.entries(Wi))_[O]={trail:o(U,Y),arc:o(Y,I),core:s({color:I}),rim:s({color:Y}),color:s({color:U}),shadow:s({color:U,transparent:!0,opacity:.21,depthWrite:!1,side:Pe})};let A=[],R=[],D=[],G=[],q=[],N=!0,X=!0,J=0,H=0,Z=0,k=250,P=new ti(p,s({color:16777215}),k);P.frustumCulled=!1,P.instanceMatrix.setUsage(wi),P.count=0,t.add(P);let F=new Re,B=new Nt,tt=new z(0,1,0),Mt=new z;function gt(O,U,Y,I,At,Et,E,M,V,j=7){if(!N)return;let et=H++%k,_t=q[et]??(q[et]={});Object.assign(_t,{x:O,y:U,z:Y,vx:I,vy:At,vz:Et,color:E,life:M,size:V,gravity:j,started:J})}function pt(O,U,Y,I,[At,Et,E],M=.9,V=null){if(N)for(let j=0;j<Y;j++){let et=V==null?Math.random()*Rh:V+(Math.random()-.5)*2.2,_t=I*(.25+Math.random()*.85);gt(O,M,U,Math.sin(et)*_t,1.1+Math.random()*I*.55,Math.cos(et)*_t,[At,Et,E][j%3],.18+Math.random()*.46,.026+Math.random()*.12)}}function W(){let O=new pe;t.add(O);let U=l(h,g,O,1),Y=l(h,_.blue.shadow,O,1),I=new pe,At=new pe,Et=new pe,E=new pe;O.add(I),I.add(At),At.add(Et,E);let M=l(S,_.blue.trail,I,6),V=l(S,_.blue.arc,I,7);V.position.set(-.12,-.11,.08),V.scale.set(.42,.5,.84),l(u,y,Et);let j=l(m,w,Et);j.position.y=.045;let et=l(x,v,Et,12);et.rotation.set(-.95,.18,-.27);let _t=l(f,_.ember.color,E),vt=l(f,_.ember.core,E),ft=l(b,_.ember.arc,E,8),mt=l(b,_.ember.trail,E,7);return{rig:O,shade:U,halo:Y,air:I,model:At,steel:Et,magic:E,wake:M,wakeFine:V,shine:et,body:_t,heart:vt,lip:ft,flare:mt}}function L(){let O=r(s2,{time:{value:0},phase:{value:0},fade:{value:1},color:{value:new Nt}});return{surface:l(a,O,t,3),material:O,lastEmission:-1}}function $(){let O=r(o2,{time:{value:0},opacity:{value:1},color:{value:new Nt(10287103)}});O.side=Bi;let U=l(d,O,t,9),Y=l(c,s({color:10287103,transparent:!0,opacity:.78,depthWrite:!1,side:Pe}),t,4);return{surface:U,underlay:Y,material:O}}function lt(){let O=new pe;t.add(O);let U=l(T,o(16777215,16777215),O,9),Y=l(T,o(16777215,16777215),O,10),I=l(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Pe}),O,5),At=l(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Pe}),O,4),Et=l(x,v,O,11);return{node:O,sweep:U,edge:Y,rim:I,shimmer:At,ray:Et,type:"",duration:0,started:-10}}function dt(O){let{type:U,kind:Y,x:I,z:At,seat:Et}=O,E=O.angle??0,M=O.r??1,V=Object.hasOwn(Wi,Y)?Y:Et===1?"coral":"blue",et=Wi[U==="parry"?"blue":V],_t=Z++%36,vt=G[_t]??(G[_t]=lt()),ft=U==="hit"||U==="break"||U==="ko",mt=U==="slash"||U==="dash",Ct=Math.max(mt?1.35:.68,M);Object.assign(vt,{type:U,started:J,duration:U==="ko"?.83:U==="blast"?.6:U==="steam"?.65:mt?.33:.41,radius:Ct,angle:E}),vt.node.position.set(I,.038,At),vt.node.rotation.y=E,vt.node.visible=!0,vt.sweep.visible=mt,vt.edge.visible=mt,vt.rim.visible=U!=="dash",vt.shimmer.visible=U!=="dash"&&U!=="slash",vt.ray.visible=ft||U==="parry"||U==="cast"||U==="blast",vt.sweep.material.uniforms.color.value.setHex(et[0]),vt.sweep.material.uniforms.core.value.setHex(et[1]),vt.edge.material.uniforms.color.value.setHex(et[1]),vt.edge.material.uniforms.core.value.setHex(et[2]),vt.rim.material.color.setHex(et[1]),vt.shimmer.material.color.setHex(et[0]),vt.sweep.rotation.y=U==="dash"?Math.PI:0,vt.edge.rotation.y=vt.sweep.rotation.y-.12,vt.edge.position.y=.14,vt.ray.position.y=ft?1.1:.62,vt.ray.rotation.set(-.79,-E,.27),U==="steam"?pt(I,At,28,4,[11394266,14151403,16056312],.28):pt(I,At,U==="ko"||U==="blast"?40:U==="parry"?23:mt?15:13,U==="ko"||U==="blast"?7:U==="break"?5.6:4.5,et,mt?.6:.9,U==="slash"?E:null)}function bt(O){let U=0;for(let Y of O.slice(0,48)){let I=A[U]??(A[U]=W());U++;let At=Y.kind==="steel",Et=At?Y.seat===1?"coral":"blue":e2[Y.kind]??"gale",E=_[Et],M=Math.atan2(Y.vx,Y.vz),V=J*(At?18:8)+Y.id,j=1+(At?.012:.11)*Math.sin(V),et=At?Math.max(.62,Y.r*2.2):Math.max(.54,Y.r);if(I.rig.visible=!0,I.rig.position.set(Y.x,0,Y.z),I.rig.rotation.y=M,I.shade.position.set(.14,.034,.055),I.shade.scale.set(et*.95,1,et*.66),I.halo.position.set(0,.032,0),I.halo.scale.set(et*1.26,1,et*.95),I.halo.material=E.shadow,I.air.position.y=j,I.wake.visible=I.wakeFine.visible=X,I.wake.material=E.trail,I.wakeFine.material=E.arc,I.wake.scale.set(At?.67:et*1.2,1,At?.87:1.13),I.wake.rotation.z=Math.sin(V)*.18,I.model.scale.setScalar(et),I.model.rotation.set(0,0,0),I.steel.visible=At,I.magic.visible=!At,At){I.steel.rotation.set(.13+.08*Math.sin(V),V,.19);let _t=Math.pow(Math.abs(Math.sin(V*.42)),11);I.shine.position.set(.023,.079,.76),I.shine.scale.set(.19+_t*.27,.13+_t*.19,1)}else{let _t=Y.kind==="wave",vt=Y.kind==="fire";if(I.body.visible=vt,I.heart.visible=!_t,I.body.material=E.color,I.body.scale.set(.79,.88,1.02),I.body.rotation.set(V*.59,-V*.38,V*.14),I.heart.material=E.core,I.heart.position.set(0,.04,vt?.38:0),I.heart.scale.setScalar(vt?.66:.48),I.heart.rotation.set(V,-V*.54,0),I.lip.material=E.arc,I.lip.scale.set(_t?1.46:.92,1,_t?.77:.89),I.lip.rotation.set(_t?-.3:V*.77,_t?.02:V,.15),I.flare.material=E.trail,I.flare.scale.set(_t?1.25:1.12,1,_t?.68:1),I.flare.position.set(.08,-.09,_t?-.41:-.27),I.flare.rotation.set(_t?-.42:-V*.89,_t?.12:-V,.27),Math.floor(J*40+Y.id)!==I.dustStep){I.dustStep=Math.floor(J*40+Y.id);let[ft,mt]=Wi[Et];gt(Y.x+(Math.random()-.5)*et,j,Y.z,-Y.vx*.22,vt?1.47:.53,-Y.vz*.22,Math.random()>.6?mt:ft,.32,et*.17,vt?-1.5:1.2)}}}for(let Y=U;Y<A.length;Y++)A[Y].rig.visible=!1}function wt(O){let U=0;for(let Y of O.slice(0,22)){let I=R[U]??(R[U]=L());U++;let At=n2[Y.kind],Et=["ember","tide","gale","coral"][At]??"coral",E=Mm(Y.life/(Y.maxLife||1)),M=Y.r||1;if(I.surface.position.set(Y.x,.028,Y.z),I.surface.scale.set(M,1,M),I.surface.visible=!0,I.material.uniforms.phase.value=At??3,I.material.uniforms.time.value=J+Y.id*.57,I.material.uniforms.fade.value=At===3?E:Math.min(1,E*4.8),I.material.uniforms.color.value.setHex(Wi[Et][1]),(At===0||At===2)&&J>I.lastEmission+.044){I.lastEmission=J;for(let V=0;V<3;V++){let j=J*4+Math.random()*Rh,et=M*(.36+Math.random()*.57),_t=At===0?.49:2.25;gt(Y.x+Math.sin(j)*et,.06,Y.z+Math.cos(j)*et,Math.cos(j)*_t,.92+Math.random()*2,-Math.sin(j)*_t,Wi[Et][V],.42+Math.random()*.25,.045+Math.random()*.068,-1.7)}}}for(let Y=U;Y<R.length;Y++)R[Y].surface.visible=!1}function nt(O){for(let U=0;U<O.length;U++){let Y=O[U],I=D[U]??(D[U]=$()),At=Y.guard>0&&Y.hp>0;if(I.surface.visible=At,I.underlay.visible=At,At){let Et=Math.sin(J*25)*.045,E=Y.kind==="gale"?Wi.gale[1]:Wi.blue[1];I.surface.position.set(Y.x,1.06,Y.z),I.surface.scale.set(1.3+Et,1.42+Et,1.3+Et),I.surface.rotation.y=J*2,I.material.uniforms.color.value.setHex(E),I.material.uniforms.opacity.value=.68+Et*2,I.material.uniforms.time.value=J,I.underlay.position.set(Y.x,.04,Y.z),I.underlay.scale.set(1.18+Et,1,1.18+Et),I.underlay.material.color.setHex(E)}if(N&&Y.dash>0&&Y.hp>0&&J>(I.dashStep??-1)+.027){I.dashStep=J;let Et=Y.angle??0,E=Wi[Y.kind]??Wi.blue;for(let M=0;M<6;M++){let V=(Math.random()-.5)*1.4;gt(Y.x+Math.cos(Et)*V,.2+Math.random()*1.4,Y.z-Math.sin(Et)*V,-Math.sin(Et)*12,.4,-Math.cos(Et)*12,E[M%3],.2+Math.random()*.11,.12,0)}}}for(let U=O.length;U<D.length;U++)D[U].surface.visible=!1,D[U].underlay.visible=!1}function ht(){for(let O of G){let U=Mm((J-O.started)/O.duration);if(O.node.visible=U<1,!O.node.visible)continue;let Y=1-(1-U)**3,I=1-U;O.sweep.scale.set(O.radius*(.59+Y*.44),1,O.radius*(.43+Y*.53)),O.edge.scale.set(O.radius*(.61+Y*.48),.95,O.radius*(.46+Y*.56)),O.sweep.material.uniforms.opacity.value=I**1.35,O.edge.material.uniforms.opacity.value=I**1.7*.92,O.sweep.material.uniforms.time.value=J,O.edge.material.uniforms.time.value=J;let At=O.radius*(.29+Y*1.12);O.rim.scale.set(At,1,At),O.shimmer.scale.set(At*.81,1,At*.81),O.rim.material.opacity=I**1.9*.73,O.shimmer.material.opacity=I**1.55*.37,O.shimmer.position.y=.012,O.ray.visible=O.ray.visible&&U<.32,O.ray.scale.setScalar(O.radius*(.1+Math.sin(Math.PI*U*2.6)*.49)),O.node.rotation.y=O.angle+(O.type==="slash"?-.18+Y*.38:0)}}function it(){let O=0;for(let U of q){let Y=J-U.started;if(Y<0||Y>U.life)continue;let I=1-Y/U.life,At=U.size*Math.min(1,I*2.9);F.position.set(U.x+U.vx*Y,Math.max(.044,U.y+U.vy*Y-.5*U.gravity*Y**2),U.z+U.vz*Y),Mt.set(U.vx,U.vy-U.gravity*Y,U.vz).normalize(),F.quaternion.setFromUnitVectors(tt,Mt),F.scale.set(At*.52,At*(1.43+Math.hypot(U.vx,U.vz)*.15),At*.52),F.updateMatrix(),P.setMatrixAt(O,F.matrix),P.setColorAt(O,B.setHex(U.color).multiplyScalar(.43+I*.57)),O++}P.count=O,P.instanceMatrix.needsUpdate=!0,P.instanceColor&&(P.instanceColor.needsUpdate=!0)}function rt(O,U){let Y=Number.isFinite(U)?U:J;if(J===0&&Y>.2){for(let I of G)I.started===0&&(I.started=Y);for(let I of q)I.started===0&&(I.started=Y)}J=Y;for(let I of Object.values(_))I.trail.uniforms.time.value=J,I.arc.uniforms.time.value=J;bt(O.shots??[]),wt(O.zones??[]),nt(O.actors??[]),ht(),it()}function xt(){t.removeFromParent(),P.dispose();for(let O of e)O.dispose();e.clear(),t.clear()}function ut(O){N=O.particles,X=O.trails,N||(q.length=0,H=0,P.count=0)}return{update:rt,burst:dt,dispose:xt,setQuality:ut}}var Sm=[6946806,16741974];function wm(i,t){let e=new vh({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new xa,s=new Ns(-15,15,8.4375,-8.4375,.1,80);n.background=new Nt(1648169);let r=new po(16768941,2.05);r.position.set(-10,17,6),r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:16,bottom:-16,near:1,far:46}),r.shadow.normalBias=.022,r.shadow.bias=-4e-4,r.castShadow=!0;let o=new ka(14872831,11703442,1.85),l=new po(16768423,1.1);l.position.set(5,5,-8),n.add(r,o,l),e.shadowMap.type=mr;let a=t.getContext("2d"),c=im(n),h=Jp(n),d=[],f=[],u=new z,m=new Qn(new z(0,1,0),0),x=new za,p=(L,$=1)=>new Ie({color:L,opacity:$,transparent:!0,depthWrite:!1});function g(L,$,lt,dt){let bt=new fe(new Oi(L,$,48),p(lt,dt));return bt.rotation.x=-Math.PI/2,bt}for(let L=0;L<2;L++){let $=new pe,lt=new fe(new Ta(.17,.34,3),p(Sm[L]));lt.rotation.x=Math.PI/2,lt.position.set(0,.01,1.09);let dt=g(0,.82,789017,.46);dt.scale.y=.76,$.add(dt,g(.82,.88,Sm[L],.94),lt),f.push($),n.add($)}let y=new pe;y.add(g(.57,.63,16768627,.94));let w=new fe(new Fn(.44),new ni({color:16767850,emissive:16752384,emissiveIntensity:.7,flatShading:!0}));y.add(w),n.add(y);let v,S,b,T=-1,_=[],A=0,R=0,D={tier:"high",shadows:!0,seals:!0,particles:!0,trails:!0,shake:!0};function G(){let L=i.clientWidth,$=i.clientHeight,lt=Math.min(devicePixelRatio,{high:1.65,medium:1.25,low:1}[D.tier],{high:1830,medium:1440,low:1120}[D.tier]/Math.max(L,1));e.setSize(Math.max(1,Math.round(L*lt)),Math.max(1,Math.round($*lt)),!1);let dt=Math.max(16.8,29.2*$/L),bt=dt*L/$;s.left=-bt/2,s.right=bt/2,s.top=dt/2,s.bottom=-dt/2,s.updateProjectionMatrix()}function q(L){D=L,L.seals||h.reset(),L.shake||(A=0),c.setQuality(L),b?.setQuality(L),S?.setQuality(L),e.shadowMap.enabled!==L.shadows&&(e.shadowMap.enabled=L.shadows,n.traverse($=>{$.material&&($.material.needsUpdate=!0)})),G()}function N(){h.reset(),S?.dispose(),b?.dispose(),b=vm(n),b.setQuality(D),S=bm(n),S.setQuality(D),_=[],A=0}let X=0,J=0;function H(L){T!==L.variant&&(v?.dispose(),T=L.variant,o.intensity=T===1?1.37:1.85,r.color.set([16768941,12377343,16774632,13818879][T]),r.intensity=T===1?1.49:2.05,v=L.variant===3?tm(n,L.obstacles):gm(n,L.obstacles,L.variant));for(let $ of d)$.dispose();d.splice(0,2,...L.actors.map($=>(_e[$.kind]?$p:um)(n,$.kind,$.seat))),X=0,J=0,s.zoom=1,s.updateProjectionMatrix(),N()}let Z=(L,$,lt)=>(u.set(L,$,lt).project(s),[(1+u.x)*t.width/2,(1-u.y)*t.height/2]),k=0,P=0;function F(L,$){let lt=i.getBoundingClientRect();return x.setFromCamera({x:(L-lt.left)/lt.width*2-1,y:1-($-lt.top)/lt.height*2},s),x.ray.intersectPlane(m,u),{x:u.x-k,z:u.z-P}}let B={interrupt:"\u6253\u65AD",block:"\u683C\u6321",backstab:"\u80CC\u523A",pierce:"\u7A7F\u900F",slam:"\u649E\u5899",feint:"\u64A4\u62DB",vault:"\u817E\u7A7A",drop:"\u51FB\u843D",evade:"\u95EA\u907F",parry:"\u5F39\u53CD",break:"\u7834\u969C",heal:"\u56DE\u751F",steam:"\u84B8\u6C7D",ultimate:"\u5965\u4E49"};function tt(L,$){if((L.type==="ultimate"||L.type==="loose"&&L.heavy||L.type==="swing"&&L.action==="spell")&&D.seals&&$&&h.start(L),_e[L.kind]&&L.action&&["throw","slash","cast"].includes(L.type)||["through","reprisal","miss"].includes(L.type))return;if(L.type==="cross")D.trails&&S.burst({...L,type:"dash"}),S.burst({...L,...L.end,type:"dash"});else if(L.type==="block"||L.type==="slam")S.burst({...L,type:L.type==="block"?"parry":"hit"});else if(L.type==="loose")L.heavy&&S.burst({...L,type:"cast"});else if(L.type==="swing"){let dt=qt(L,L.action);dt.shape==="line"&&dt.shove&&S.burst({...L,type:"dash",r:1.3}),dt.shape==="arc"&&!dt.ground&&S.burst({...L,type:"slash"}),dt.shape==="line"&&!dt.shove&&b.burst({...L,type:"punch",length:dt.reach,r:dt.width}),(dt.ground||dt.shape==="circle")&&b.burst({...L,type:L.kind==="breaker"?"hammer":"lens"})}else L.type==="plume"?b.burst({...L,type:"nest"}):L.type==="vent"||L.type==="shift"?b.burst({...L,type:L.type==="vent"?"hammer":"lens"}):L.type==="slash"&&L.kind==="forge"?b.burst({...L,type:"punch",length:2.3,r:1.35}):_d.has(L.type)?b.burst(L):["throw","ward","heal","ultimate","backstab","pierce","feint"].includes(L.type)||S.burst(L);$&&D.shake&&(A=Math.max(A,{slam:.14,block:.045,backstab:.1,parry:.095,ko:.22,blast:.15,rail:.12,hammer:.19,punch:.08,echo:.16,hit:L.amount>=15?.09:.025}[L.type]||0));let lt=L.source==="nest"?"\u62C6\u5DE2":B[L.type]||(L.amount?"\u2212"+L.amount:"");lt&&_.push({...L,label:lt,life:.66})}function Mt(L,$,lt,dt,bt){a.font="900 "+dt+"px system-ui",a.textAlign="center",a.lineWidth=4,a.lineJoin="round",a.strokeStyle="#12141fb3",a.strokeText(L,$,lt),a.fillStyle=bt,a.fillText(L,$,lt)}let gt={actors:[],shots:[],zones:[]},pt=new Set(["arrow","crane","ray","slug","feather"]);function W(L,$,lt,dt=!1,bt=null,wt=[]){R+=$,A*=Math.exp(-$*18);let nt=Math.sin(R*237)*A,ht=Math.cos(R*283)*A,[it,rt]=L.actors,xt=dt?Math.min(1.54,25/(Math.abs(it.x-rt.x)+7),16/(Math.abs(it.z-rt.z)*.83+6)):1,ut=1-Math.exp(-$*3),O=(U,Y)=>U+(Y-U)*ut;X=O(X,dt?(it.x+rt.x)/2:0),J=O(J,dt?(it.z+rt.z)/2:0),s.zoom=O(s.zoom,Math.max(1,xt)),s.updateProjectionMatrix(),k=nt,P=ht,s.position.set(X+nt,22,14.45+J+ht),s.lookAt(X+nt,0,-.55+J+ht),s.updateMatrixWorld(),v.update(R,L.obstacles),h.update($),gt.shots.length=0,gt.zones.length=0,gt.actors=L.actors;for(let U of L.shots)pt.has(U.kind)||gt.shots.push(U);for(let U of L.zones)qo.has(U.kind)||gt.zones.push(U);S.update(gt,R),b.update(L,R),c.update(L,R);for(let[U,Y]of L.actors.entries())d[U].update(Y,R,D.trails),f[U].visible=Y.hp>0,f[U].position.set(Y.x,.032,Y.z),f[U].rotation.y=Y.angle;y.visible=!!L.pickup,L.pickup&&(y.position.set(L.pickup.x,.05,L.pickup.z),w.position.y=.88+.17*Math.sin(R*5),w.rotation.y=R*2.8),e.render(n,s),a.clearRect(0,0,t.width,t.height),_e[it.kind]&&Vd(L,a,Z,Mt,bt);for(let U of L.zones){if(!["vortex","warning","hammer","lens","nest"].includes(U.kind))continue;let[Y,I]=Z(U.x,.06,U.z),At=Z(U.x+U.r,.06,U.z)[0]-Y,Et=Z(U.x,.06,U.z+U.r)[1]-I;a.save(),a.lineWidth=U.life<.38?5:3,a.strokeStyle=U.life<.38?"#fff9d9":"#ffc76b",a.beginPath(),a.ellipse(Y,I,At,Et,0,-Math.PI/2,Math.PI*(2*U.life/U.maxLife-.5)),a.stroke(),a.restore()}for(let U of L.actors){if(U.hp<=0)continue;let[Y,I]=Z(U.x,_e[U.kind]?3+(U.height||0):2.7,U.z);L.actors[1-U.seat].featherUntil>=L.tick&&Mt("\u7FBD\u5370",Y+56,I+1,17,"#93ffe5");let At=U.seat?"#ff8369":"#61fff3";if(U.guard>0&&!_e[U.kind]){let[Et,E]=Z(U.x,1,U.z);a.save(),a.beginPath(),a.arc(Et,E,t.width*s.zoom*.046,-Math.PI/2,Math.PI*(2*U.guard/.32-.5)),a.lineWidth=4,a.strokeStyle="#ffedaa",a.stroke(),a.restore()}if(a.fillStyle="#091419dd",a.fillRect(Y-33,I-7,66,10),a.fillStyle=At,a.fillRect(Y-31,I-5,62*U.hp/U.maxHp,6),U.kind==="forge"){a.fillStyle=U.heat===2?"#ffd360":"#fa834f";for(let Et=0;Et<(U.heat??0);Et++)a.fillRect(Y-30+Et*32,I+5,28,5)}Mt(U.comboUntil>=L.tick?"\u63A5\u62F3":U.stun?"\u786C\u76F4":U.slow?"\u7F13\u901F":U.guard?"\u53CD":"P"+(U.seat+1),Y,I-13,16,At)}if(wt.length){let U=L.actors[0],Y=wt.at(-1),[I,At]=Z(Y.x,.05,Y.z);a.save(),a.strokeStyle="#8cf1b6",a.lineWidth=3,a.setLineDash([5,9]),a.beginPath(),a.moveTo(...Z(U.x,.05,U.z));for(let Et of wt)a.lineTo(...Z(Et.x,.05,Et.z));a.stroke(),a.setLineDash([]),a.translate(I,At),a.fillStyle="#0e442ca8",a.beginPath(),a.ellipse(0,0,22,16,0,0,2*Math.PI),a.fill(),a.stroke(),a.beginPath(),a.moveTo(-9,-8),a.lineTo(0,2),a.lineTo(9,-8),a.stroke(),a.restore()}if(lt){let[U,Y]=Z(lt.x,.05,lt.z),I=L.actors[0];if(!bt&&!I.action&&!I.dash&&_e[I.kind]){let E=qt(I,"slash").shape==="jump"||qt(I,"slash").shape==="cross"?"slash":qt(I,"spell").shape==="target"?"spell":null;if(E&&!I.cd[E]){let M=qt(I,E),V=Math.atan2(lt.x-I.x,lt.z-I.z),j=vs(L,I,M,E,V,Math.hypot(lt.x-I.x,lt.z-I.z),!0),et=j.target??j.landing;if(Math.hypot(et.x-lt.x,et.z-lt.z)>.48){let[_t,vt]=Z(et.x,.08,et.z);a.save(),a.beginPath(),a.ellipse(_t,vt,21,16,0,0,Math.PI*2),a.strokeStyle="#8af7ed",a.lineWidth=2.8,a.stroke(),Mt(M.name+"\u843D\u70B9",_t,vt+37,17,"#a6fff5"),a.restore()}}}let[At,Et]=Z(I.x,.04,I.z);a.save(),a.lineWidth=1.6,a.strokeStyle="#fff7d999",a.setLineDash([5,9]),a.beginPath(),a.moveTo(At,Et),a.lineTo(U,Y),a.stroke(),a.strokeStyle="#fffbe1",a.setLineDash([]),a.lineWidth=2.4,a.beginPath(),a.arc(U,Y,12,0,Math.PI*2);for(let E=0;E<4;E++){let M=Math.cos(E*Math.PI/2),V=Math.sin(E*Math.PI/2);a.moveTo(U+M*8,Y+V*8),a.lineTo(U+M*19,Y+V*19)}a.stroke(),a.restore()}for(let U of L.marks){let Y=L.actors[U.seat],[I,At]=Z(U.x,.28,U.z),[Et,E]=Z(Y.x,.28,Y.z);if(a.save(),a.globalAlpha=Math.min(.88,U.life*2),a.strokeStyle=U.seat?"#ff957a":"#92fff8",Y.kind==="prism"||Y.kind==="flock")a.strokeStyle=Y.kind==="prism"?"#edbcff":"#8cffe0",a.lineWidth=3,a.beginPath(),a.arc(I,At,20,-Math.PI*.5,Math.PI*(U.life*.5-.5)),a.stroke();else if(!Y.cd.recall){let M=L.actors[1-U.seat],V=Y.x-U.x,j=Y.z-U.z,et=((M.x-U.x)*V+(M.z-U.z)*j)/(V*V+j*j),_t=et>0&&et<1&&Math.hypot(M.x-U.x-et*V,M.z-U.z-et*j)<.91;_t&&(a.strokeStyle="#ffe89b"),a.setLineDash(_t?[10,4]:[4,10]),a.lineWidth=_t?2.6:1.3,a.beginPath(),a.moveTo(I,At),a.lineTo(Et,E),a.stroke()}a.setLineDash([]),a.translate(I,At),a.rotate(R*1.7),a.lineWidth=2.3,a.fillStyle="#15202f",a.beginPath();for(let M=0;M<8;M++){let V=M%2?5:14;a.lineTo(Math.cos(M*Math.PI/4)*V,Math.sin(M*Math.PI/4)*V)}a.closePath(),a.fill(),a.stroke(),a.restore()}if(L.pickup){let[U,Y]=Z(L.pickup.x,1.75,L.pickup.z);Mt("\u56DE\u751F",U,Y,17,"#ffdf86")}for(let U of _){let[Y,I]=Z(U.x,1.95,U.z);a.globalAlpha=Math.min(1,U.life*5),Mt(U.label,Y+12,I-110*(.66-U.life),U.amount?24:31,U.type==="hit"?"#fff7df":"#ffe08a"),U.life-=$}a.globalAlpha=1,_=_.filter(U=>U.life>0)}return new ResizeObserver(G).observe(i),q(D),{setup:H,target:F,burst:tt,draw:W,setQuality:q,resize:G,resetEffects:N}}var oi=(i,t)=>Math.hypot(i.x-t.x,i.z-t.z),kn=(i,t)=>Math.atan2(t.x-i.x,t.z-i.z),qs={balanced:{name:"\u5747\u8861",tip:"\u8FDC\u8FD1\u5207\u6362\uFF0C\u6309\u5C40\u52BF\u4E89\u593A\u8865\u7ED9\u3002"},rush:{name:"\u8FFD\u5200",tip:"\u8D34\u8FD1\u62D4\u5200\uFF0C\u501F\u95EA\u6B65\u8FFD\u51FB\u3002"},kite:{name:"\u6E38\u51FB",tip:"\u6A2A\u79FB\u62C9\u5F00\u8DDD\u79BB\uFF0C\u7528\u98DE\u5203\u538B\u5236\u3002"},counter:{name:"\u53CD\u6253",tip:"\u7559\u5F39\u53CD\u63A5\u62DB\uFF0C\u4F3A\u673A\u6536\u5203\u548C\u8FD1\u8EAB\u60E9\u7F5A\u3002"}},Vf=i=>[16,8,5][i];function Tm(i,t,e=1,n="balanced"){let{actors:s,tick:r,shots:o,zones:l,obstacles:a,pickup:c}=i,h=s[t],d=s[1-t],f=oi(h,d);if(e===-1)return{};let u=Vf(e),m=Math.floor(r/u),x=(i.seed??0)%1009/1009*Math.PI*2,p=Math.sin(r*Ze*1.65+t*2.3+x)>0?1:-1,g=Math.sin(m*2.57+t*3.17+x)*[.34,.13,.035][e],y=Math.min(.52,n==="rush"&&f<3.2?.06:f/16)*[0,.58,.83][e],w=kn(h,{x:d.x+d.vx*y,z:d.z+d.vz*y})+g;if(_e[h.kind])return l2(i,h,d,n,w,f,p,m,e);let v=h.kind==="forge",S=h.kind==="flock",b=h.kind==="prism",T=v?2.3:S?7.6:b?8:h.kind==="gale"?4.6:h.kind==="tide"?7:6,_=Math.cos(r*.039+t+x)>.43,A=n==="rush",R=n==="kite",D=n==="counter",G=D&&(d.stun>0||d.cd.guard>1.3&&!d.guard),q=v&&f>7?4.9:A?h.cd.slash>.25||d.guard?4.6:1.9:R?9.6:D?G?1.65:5.1:_?1.5:T,N=c&&h.hp<h.maxHp-8?c:d,X=o.find(wt=>{if(wt.seat===t)return!1;let nt=h.x-wt.x,ht=h.z-wt.z,it=Math.hypot(wt.vx,wt.vz),rt=(nt*wt.vx+ht*wt.vz)/(it*it);return rt>0&&rt<(D?[.15,.25,.29][e]:[.08,.19,.255][e])&&Math.abs(nt*wt.vz-ht*wt.vx)/it<.75+wt.r}),J=l.some(wt=>wt.seat!==t&&wt.kind!=="nest"&&(wt.kind==="rail"?pl(wt,h):oi(wt,h)<wt.r+.38)),H=l.find(wt=>wt.kind==="nest"&&wt.seat!==t&&oi(wt,h)<2.7&&wt.life>.1),Z=-1/0,k=0,P=0;for(let wt=0;wt<16;wt++){let nt=wt*Math.PI/8,ht=Math.sin(nt),it=Math.cos(nt),rt={x:h.x+ht*1.5,z:h.z+it*1.5};if(Math.min(tn[0]-.48-Math.abs(rt.x),tn[1]-.48-Math.abs(rt.z))<-.05)continue;let ut=-Math.abs(oi(rt,N)-(N===d?q:0));ut+=p*Math.sin(nt-kn(h,d))*(N===d?A?.76:R?1.3:.82:.1),oi(rt,d)<1.1&&f<2.5&&(ut-=3);for(let O of a)O.hp>0&&oi(rt,O)<O.r+.65&&(ut-=5);for(let O of l)O.seat===t||O.kind==="nest"||(O.kind==="rail"?pl(O,rt)&&(ut-=9):oi(O,rt)<O.r+.3&&(ut-=6-oi(O,rt)));X&&(ut+=2*Math.abs(Math.sin(nt-kn(h,X)))),ut>Z&&(k=ht,P=it,Z=ut)}let F=r>=[42,27,17][e],B=F&&(m+t*3)%[6,3,6][e]<(e===0?1:e===1?2:5),tt=!!((B||D&&F&&e>0)&&(X||d.attack>.16&&f<3.2)&&!h.cd.guard),Mt=A||G||!R&&!D&&_,gt=!tt&&(!A||!d.guard&&h.cd.slash<.18)&&F&&Mt&&f>3.9&&f<6.3&&e>0,pt=!tt&&B&&(J||!!X||R&&f<3.1),W=e>0&&i.marks.some(wt=>{if(wt.seat!==t||oi(h,wt)<f)return!1;let nt=kn(h,d)-kn(h,wt);return Math.cos(nt)>0&&Math.abs(Math.sin(nt))*f<.82}),L=i.marks.filter(wt=>wt.seat===t),$=v?h.heat===2&&f<3.7&&!d.guard&&!(h.comboUntil>=r):b?L.length>0&&(J||!!X||f<3)&&oi(L[0],d)>4:S?L.length===2||L.some(wt=>wt.life<1):W;gt&&A&&!h.cd.dash&&!pt&&(k=Math.sin(w),P=Math.cos(w));let lt=!!H&&f>3&&!h.cd.slash&&!X,dt=v&&h.comboUntil>=r&&f<2.95,bt=v?f<6.4&&f>2.3&&!d.guard:S?f<13:f<13&&f>(A&&h.cd.slash>0?1.4:2);return{x:k,z:P,angle:lt?kn(h,H):w,distance:f,recall:$,fire:F&&(!v||f<8.5)&&f>(A?h.cd.slash>.1?1.15:2.7:D?4.2:2.45)&&(!(A||D)||!d.guard)&&(e>0||m%3===0),slash:F&&(lt||dt||f<2.7&&!((D||A)&&d.guard)),guard:tt,dash:!!(pt||gt&&(A||G||B)),spell:F&&bt&&!lt&&!dt&&(e>0||m%5===1),ult:F&&!dt&&!lt&&f<(v?3.8:11)&&h.energy>=100}}function l2(i,t,e,n,s,r,o,l,a){let c=t.kind==="arcanist",h=t.kind==="duelist",d=t.kind==="breaker",f=t.kind==="ranger",u=t.kind==="shade",m=t.kind==="warden",x=n==="kite"?.78:n==="rush"?.07:.31,p=r>(c?n==="rush"?4:8:h?1.95:2.7)?1:c?-.8:.1;(t.stun||t.action)&&(p*=.65);let g={x:Math.sin(s)*p+Math.cos(s)*o*x,z:Math.cos(s)*p-Math.sin(s)*o*x,angle:s,distance:r};if(f||u||m){let T=r>(f?n==="rush"?5:9.5:u?1.65:2.35)?1:f?-.8:.05,_=u&&Yn(e,kn(e,t))?1.15:x;g.x=Math.sin(s)*T+Math.cos(s)*_*o,g.z=Math.cos(s)*T-Math.sin(s)*_*o,(u||m)&&(Math.abs(t.x)>tn[0]-.75&&t.x*g.x>0&&(g.x=-Math.sign(t.x)*.65),Math.abs(t.z)>tn[1]-.75&&t.z*g.z>0&&(g.z=-Math.sign(t.z)*.65)),f&&(Math.abs(t.x)>10&&t.x*g.x>0&&(g.x=-Math.sign(t.x)*.4),Math.abs(t.z)>5.45&&t.z*g.z>0&&(g.z=-Math.sign(t.z)*.4))}for(let b of i.obstacles)if(b.hp&&oi(t,b)<2.27){let T=t.x-b.x,_=t.z-b.z;if(T*g.x+_*g.z<0){let A=Math.sign(T*g.z-_*g.x)||o;g.x=-_*A+.12*T,g.z=T*A+.12*_}}let y=qt(e);if(t.action||t.dash||t.stun){let b=Zn(t);return b==="spell"&&r<5.6?{...g,spell:!0}:b==="slash"&&(r<3.7||y?.ground||e.guard)?{...g,slash:!0}:g}let w=y&&e.action.age<y.wind&&y.wind-e.action.age<=14&&Dn(e,e.action,y,t,.28)&&!["bolt","guard","cross","shield"].includes(y.shape),v=i.shots.some(b=>b.seat!==t.seat&&oi(t,b)<4.3&&(t.x-b.x)*b.vx+(t.z-b.z)*b.vz>0),S=(l+Math.floor(i.seed??0)+t.seat*3)%10<[3,n==="counter"?9:n==="rush"?4:7,10][a];if(c&&e.height&&!t.cd.slash&&r<5.2&&y.wind-e.action.age>7)return{...g,slash:!0};if(u&&Ii(e,t)&&r<3&&!t.cd.spell)return{...g,angle:kn(t,e),spell:!0};if(m&&y?.ground&&!t.cd.spell&&!e.height&&r<5.65&&y.wind-e.action.age>qt(t,"spell").wind)return{...g,spell:!0,angle:kn(t,e)};if(S&&(w||v)){if(m&&!t.cd.slash&&(v||!y.ground&&y.shape!=="circle"))return{...g,angle:kn(t,e),slash:!0};if(f&&!t.cd.slash&&w&&!y.air&&y.wind-e.action.age>4)return{...g,slash:!0};if(u&&!t.cd.slash&&w&&r<4.8&&y.wind-e.action.age>10&&y.shape!=="circle")return{...g,angle:kn(t,e),slash:!0};if(h&&!t.cd.slash&&(!w||!y.ground&&y.shape!=="circle"))return{...g,slash:!0};if(d&&!t.cd.slash&&w&&!y.air&&y.wind-e.action.age>4)return{...g,slash:!0};if(!t.cd.dash)return{...g,dash:!0,x:-Math.sin(s)*.85+o*Math.cos(s),z:-Math.cos(s)*.85-o*Math.sin(s)}}if(f){if(Yn(e,kn(e,t))&&a>0){let b=y.wind-e.action.age,T=t.cd.spell?qt(t,"fire"):qt(t,"spell");if(b>T.wind+Math.max(0,r-1)*50/T.speed-3)return g}if(!t.cd.slash&&r<4.3)return{...g,slash:!0};if(!t.cd.spell&&r<18&&(r>5||e.action)&&!e.guard)return{...g,spell:!0};if(r<17&&!e.guard)return{...g,fire:!0}}else if(u){if(!t.cd.slash&&r<5.85&&(r>3.6||e.action&&t.cd.spell<.35))return{...g,angle:kn(t,e),slash:!0};if(!e.guard&&!Yn(e,kn(e,t))){if(!t.cd.spell&&r<3.15&&(!e.action||t.cd.slash>.4))return{...g,spell:!0};if(r<2.55)return{...g,fire:!0}}if(!t.cd.dash&&r>6&&r<9&&n==="rush")return{...g,dash:!0}}else if(m){if(e.height)return g;if(!t.cd.spell&&r<5.9&&!e.guard&&(r>3||e.action||l%4===0))return{...g,spell:!0};if(r<3.2&&!e.guard)return{...g,fire:!0};if(!t.cd.dash&&r>6&&r<9&&n==="rush")return{...g,dash:!0}}else if(c){if(!t.cd.slash&&r<4.25&&!(e.kind==="breaker"&&!e.cd.slash&&r>2.8))return{...g,slash:!0};if(!t.cd.spell&&r<=12.5){let b=[0,.22,.38][a],T={x:e.x+b*e.vx,z:e.z+b*e.vz};return{...g,spell:!0,angle:kn(t,T),distance:oi(t,T)}}if(r<14)return{...g,fire:!0}}else{if(!t.cd.spell&&r<(h?6.2:4.8)&&(!d||e.action||e.cd.dash>0||l%3===0))return{...g,spell:!0};if(d&&r<7.2&&!t.cd.slash&&(r>3.4||!y))return{...g,slash:!0};if(r<qt(t,"fire").reach+.1)return{...g,fire:!0};if(!t.cd.dash&&r>5.8&&r<7.6&&n==="rush")return{...g,dash:!0}}return g}var Ar=.48,Ih=.015,Gf=16,c2=.045,Tr=Object.freeze({x:0,z:0});function Am(i){let t=i.height?0:Xh(i,1);return(_e[i.kind]?.speed??6.55)*Me*t}function Ao(i){let t={x:i.x,z:i.z};return bn(t,Ar),t}function Hf(i,t,e){let n=t.x-i.x,s=t.z-i.z,r=n*n+s*s;if(!r)return!1;let o=Math.min(1,Math.max(0,((e.x-i.x)*n+(e.z-i.z)*s)/r)),l=i.x+o*n-e.x,a=i.z+o*s-e.z;return l*l+a*a<(e.r+Ar-1e-7)**2}function Eo(i,t,e){return!e.some(n=>Hf(i,t,n))}function h2(i,t,e){let n=Ao(t),s=e.find(l=>te(l,n)<l.r+Ar+Ih);if(!s)return n;let r=xe(i,n),o=Ho(i,r,s,s.r+Ar+Ih);return Number.isFinite(o)?Ao(Pn(i,r,o)):Ao(Pn(s,xe(s,i),s.r+Ar+Ih))}function u2(i){let t=i.flatMap(n=>{let s=(n.r+Ar+Ih)/Math.cos(Math.PI/Gf);return Array.from({length:Gf},(r,o)=>Ao(Pn(n,o*2*Math.PI/Gf,s)))}).filter(n=>i.every(s=>te(n,s)>=s.r+Ar)),e=t.map(()=>[]);for(let n=0;n<t.length;n++)for(let s=n+1;s<t.length;s++){if(!Eo(t[n],t[s],i))continue;let r=te(t[n],t[s]);e[n].push([s,r]),e[s].push([n,r])}return{nodes:t,edges:e}}function f2(i,t,e,n){let{nodes:s,edges:r}=n,o=s.map(()=>!1),l=s.map(u=>Eo(u,t,e)),a=s.map(u=>te(u,t)),c=s.map(u=>Eo(i,u,e)?te(i,u):1/0),h=s.map(()=>-1),d=-1;for(let u=0;u<s.length;u++){let m=-1,x=1/0;for(let p=0;p<s.length;p++)o[p]||c[p]+a[p]>=x||(m=p,x=c[p]+a[p]);if(m<0)break;if(l[m]){d=m;break}o[m]=!0;for(let[p,g]of r[m]){let y=c[m]+g;y>=c[p]||(c[p]=y,h[p]=m)}}if(d<0)return[];let f=[t];for(let u=d;u!==-1;u=h[u])f.push(s[u]);return f.reverse()}function Em(){let i=null,t=null,e=null,n=0,s=[],r=null;function o(){i=t=e=null,n=0}function l(c){!Number.isFinite(c?.x)||!Number.isFinite(c?.z)||i&&te(i,c)<.025||(i={x:c.x,z:c.z},t=null,n=0)}function a(c,h){if(!i)return Tr;let d=c.obstacles.filter(v=>v.hp>0);(d.length!==s.length||d.some((v,S)=>v.x!==s[S].x||v.z!==s[S].z||v.r!==s[S].r))&&(s=d.map(({x:v,z:S,r:b})=>({x:v,z:S,r:b})),r=null,t=null);let u=e&&te(e.position,h)>.28,m=Am(h);if(!m)return Tr;if(e&&(n=(h.x-e.position.x)*e.axes.x+(h.z-e.position.z)*e.axes.z>=.003||u?0:n+1,n>=36))return o(),Tr;if(!t||u||!Eo(h,t.path[0],s)){let v=h2(h,i,s);Eo(h,v,s)?t={goal:v,path:[v]}:(r??=u2(s),t={goal:v,path:f2(h,v,s,r)})}let{goal:x,path:p}=t;if(!p.length||te(h,x)<=c2)return o(),Tr;for(;p.length>1&&Eo(h,p[1],s);)p.shift();let g=p[0],y=Math.max(te(h,g),m),w={x:(g.x-h.x)/y,z:(g.z-h.z)/y};return e={position:{x:h.x,z:h.z},axes:w},w}return{set:l,clear:o,step:a,destination:()=>t?{...t.goal}:null,route:()=>t?.path.map(c=>({...c}))??[]}}function Cm(i,t,e){let n=Math.hypot(e.x,e.z),s=Am(t);if(!n||!s)return e;let r=s/Math.max(1,n),o={x:t.x+e.x*r,z:t.z+e.z*r},l=Ao(o);for(let d of i.obstacles){if(d.hp<=0||!Hf(t,l,d))continue;let f=t.x-d.x,u=t.z-d.z,m=f*f+u*u;if(!m)return Tr;let x=l.x-t.x,p=l.z-t.z,g=Math.min(0,(x*f+p*u)/m);l=Ao({x:l.x-g*f,z:l.z-g*u})}if(l.x===o.x&&l.z===o.z)return e;if(i.obstacles.some(d=>d.hp>0&&Hf(t,l,d)))return Tr;let a={x:(l.x-t.x)/r,z:(l.z-t.z)/r},c=Math.sin(t.angle),h=Math.cos(t.angle);return e.x*c+e.z*h<-1e-7&&a.x*c+a.z*h>1e-7?Tr:a}var di=[["J","K","L","Space","Q","E","F"],["F","G","H","Space","R","T","V"],["J","K","L","Enter","U","I","O"]],d2=120,Rm=180,Lh={wasd:["\u5DE6\u952E","\u53F3\u952E","Shift","\u7A7A\u683C"],point:["\u5DE6\u952E","Q","E","\u7A7A\u683C"]},Im="arena.edgefall.movement";function p2(){try{return globalThis.localStorage?.getItem(Im)==="point"?"point":"wasd"}catch{return"wasd"}}var m2={fire:"mouse0",slash:"mouse2",guard:"ShiftLeft"},Ph={throw:"fire",slash:"slash",ward:"guard",dash:"dash",cast:"spell",ultimate:"ult",recall:"recall"},Wf=i=>i.length===1?"Key"+i:i,Co=i=>i==="Space"?"\u7A7A\u683C":i==="Enter"?"\u56DE\u8F66":i;function Pm(i,t,e,n,s=!1,r=()=>{}){let o=s?p2():"wasd",l=Em(),a=!1,c=new Map,h=new Map,d=()=>s&&o==="point"&&t()!=="local"&&t()!=="watch";function f(k){if(!(!s||t()==="local"||t()==="watch"||!Object.hasOwn(Lh,k))){T(),o=k;try{globalThis.localStorage?.setItem(Im,o)}catch{}r(),i()&&n(d()?"\u53F3\u952E\u70B9\u5730 \xB7 S \u505C\u6B65 \xB7 Q \u804C\u4E1A\u6280 \xB7 E \u91CD\u62DB":"WASD \u79FB\u52A8 \xB7 \u53F3\u952E\u804C\u4E1A\u6280 \xB7 Shift \u91CD\u62DB")}}let u=[null,null],m=null,x=null,p=0,g=0,y=new Set,w=new Map,v=[null,null],S=[new Map,new Map];function b(k){s&&t()!=="local"&&m&&c.set(k,N()),y.add(k),w.set(k,performance.now());let P=t()==="local",F=P&&k==="Enter"?1:0;if(k===Wf(di[P?F+1:0][3])){let B=X(F);v[F]=B.x||B.z?B:null}}function T(){y.clear(),l.clear(),a=!1,c.clear(),h.clear(),u.fill(null),v.fill(null),w.clear();for(let k of S)k.clear();m=null,x=null,p=g=0,D.style.transform=""}window.addEventListener("keydown",k=>{if(!(!i()||k.target?.tagName==="SELECT"||k.metaKey||k.altKey||k.ctrlKey)){if(k.code==="KeyC"&&t()!=="local"){k.repeat||(s?f(d()?"wasd":"point"):(m=null,n("\u81EA\u52A8\u7784\u51C6")));return}if(d()&&k.code==="KeyS"){l.clear(),a=!1;return}k.repeat||b(k.code),(k.code==="Space"||k.key.startsWith("Arrow"))&&k.preventDefault()}}),window.addEventListener("keyup",k=>y.delete(k.code));let _=document.getElementById("world");function A(k){i()&&["solo","training","trial"].includes(t())&&k.pointerType==="mouse"&&(m={x:k.clientX,y:k.clientY},a&&d()&&l.set(N()))}_.onpointermove=A,_.onpointerdown=k=>{s&&i()&&k.pointerType==="touch"&&t()!=="local"&&t()!=="watch"&&(k.preventDefault(),m={x:k.clientX,y:k.clientY})},_.onmousedown=k=>{if(!(!i()||!["solo","training","trial"].includes(t())||k.button>2||k.sourceCapabilities?.firesTouchEvents)){if(k.preventDefault(),m={x:k.clientX,y:k.clientY},k.button===2&&d()){a=!0,l.set(N());return}b("mouse"+k.button)}},_.oncontextmenu=_.onauxclick=k=>k.preventDefault(),window.addEventListener("mouseup",k=>{y.delete("mouse"+k.button),k.button===2&&(a=!1)}),window.addEventListener("pointercancel",k=>{if(k.pointerType==="mouse"){a=!1;for(let P of[0,1,2])y.delete("mouse"+P)}});let R=document.getElementById("stick"),D=R.querySelector("i");function G(k){if(x!==k.pointerId)return;let P=R.getBoundingClientRect(),F=P.width*.5,B=(k.clientX-P.left-F)/F,tt=(k.clientY-P.top-F)/F,Mt=Math.max(1,Math.hypot(B,tt));p=B/Mt,g=tt/Mt,D.style.transform="translate("+p*F*.64+"px,"+g*F*.64+"px)"}R.onpointerdown=k=>{i()&&(R.setPointerCapture(k.pointerId),x=k.pointerId,m=null,l.clear(),G(k))},R.onpointermove=G,R.onlostpointercapture=()=>{x=null,p=g=0,D.style.transform=""};function q(k,P){let F;k.onpointerdown=B=>{i()&&(B.preventDefault(),k.setPointerCapture(B.pointerId),F=k.dataset?.skill&&d()?{fire:"KeyJ",slash:"KeyQ",spell:"KeyE",dash:"Space"}[k.dataset.skill]:Wf(P),b(F))},k.onlostpointercapture=()=>y.delete(F)}let N=()=>m?e.target(m.x,m.y):null;function X(k){let[P,F,B,tt]=k?["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]:["KeyW","KeyA","KeyS","KeyD"];return{x:Number(y.has(tt))-y.has(F)+(k?0:p),z:Number(y.has(B))-y.has(P)+(k?0:g)}}function J(k,P){let F=k.actors[P],B=X(P),tt=!P&&t()!=="local"&&N()||(_e[F.kind]?null:k.actors[1-P]);if(tt)return{...B,angle:Math.atan2(tt.x-F.x,tt.z-F.z),distance:Math.hypot(tt.x-F.x,tt.z-F.z)};let Mt=!d()&&(B.x||B.z);return{...B,angle:Mt?Math.atan2(B.x,B.z):F.angle,distance:30}}function H(k,P){let F=k.actors[P],B=!!_e[F.kind],tt=t()==="local",Mt=di[tt?1+P:0],gt=J(k,P);if(B){gt.manual=!0;let $=d()&&x==null?l.step(k,F):Cm(k,F,gt);gt.x=$.x,gt.z=$.z}let pt=performance.now(),W=S[P],L=F.action;if(u[P]&&u[P].action!==L&&(u[P]=null),sr.forEach(([$],lt)=>{let dt=d()&&$==="spell"?"KeyE":Wf(Mt[lt]),bt=!P&&!tt?d()&&$==="slash"?"KeyQ":m2[$]:void 0;if(B&&!_e[F.kind].skills[$])return;let nt=B&&!tt&&P===0&&$==="spell"?[dt,"KeyL","ShiftLeft","mouse1"]:[dt,bt],ht=-1/0;for(let rt of nt)w.has(rt)&&w.get(rt)>=ht&&(ht=w.get(rt),B&&!tt&&c.has(rt)?h.set($,c.get(rt)):h.delete($));B&&L&&ht>=pt-Rm&&!F.stun&&!F.cd[$]&&(qt(F).shape==="cross"&&$==="spell"||qt(F).travel&&!qt(F).shove&&L.age>=L.wind-2&&$==="slash")&&(u[P]={action:L,id:$});let it=Math.max(ht+(B?Rm:d2),W.get($)??0);it>0&&it>=pt?W.set($,it):W.delete($),gt[$]=u[P]?.id===$||W.has($)||(lt===0||lt===1&&!_e[F.kind])&&(y.has(dt)||y.has(bt))}),B&&gt.fire&&!W.has("fire")&&["dash","spell","slash"].some($=>W.has($)&&F.cd[$]*1e3<=W.get($)-pt+20)&&(gt.fire=!1),B&&!tt){for(let $ of h.keys())!W.has($)&&u[P]?.id!==$&&h.delete($);h.size&&(gt.aimPoints=Object.fromEntries(h))}if(B&&gt.dash){let $=gt.aimPoints?.dash??(!tt&&N());$?gt.dashAngle=Math.atan2($.x-F.x,$.z-F.z):v[P]?gt.dashAngle=Math.atan2(v[P].x,v[P].z):gt.dashAngle=gt.angle}return gt}function Z(k){w.clear(),c.clear();for(let{type:P,seat:F,action:B}of k.events){if(!F&&Ph[P]){h.delete(Ph[P]);let tt=B&&qt(k.actors[F],B);(P==="dash"||tt?.travel||tt?.retreat||tt?.shape==="cross"||tt?.shape==="jump")&&(l.clear(),a=!1)}Ph[P]&&(u[F]=null),S[F]?.delete(Ph[P])}if(k.result){u.fill(null);for(let P of S)P.clear()}}return{clear:T,read:H,connect:q,target:N,end:Z,aim:J,changeMovement:f,clickMove:d,route:()=>d()?l.route():[],labels:()=>Lh[d()?"point":"wasd"],aimMode:()=>d()?"\u53F3\u952E\u79FB\u52A8":"WASD \u79FB\u52A8",queued:(k,P)=>S[k].has(P)||u[k]?.id===P}}var Lm={loose:[990,150,.16,.095,"triangle"],block:[740,260,.22,.15,"square"],slam:[112,29,.36,.21,"triangle"],cross:[530,1580,.16,.068,"sine"],backstab:[1600,164,.14,.12,"triangle"],pierce:[1660,390,.2,.09,"triangle"],feint:[480,230,.12,.065,"sine"],ray:[1350,360,.19,.085,"sine"],slug:[160,33,.24,.24,"triangle"],feather:[640,1420,.13,.044,"triangle"],vent:[148,24,.52,.23,"triangle"],shift:[380,1880,.28,.085,"sine"],lens:[950,160,.3,.09,"sine"],rail:[1410,54,.58,.12,"sawtooth"],punch:[185,48,.23,.21,"triangle"],hammer:[130,29,.82,.26,"triangle"],echo:[320,43,.41,.18,"sawtooth"],nest:[880,540,.2,.064,"sine"],recall:[390,1480,.21,.08,"triangle"],throw:[850,110,.095,.047,"triangle"],cast:[160,720,.23,.08,"triangle"],slash:[520,60,.19,.06,"sawtooth"],cut:[224,40,.16,.23,"triangle"],hit:[132,30,.18,.24,"triangle"],parry:[1550,1070,.48,.115,"sine"],break:[92,30,.28,.14,"square"],dash:[355,80,.145,.06,"triangle"],ward:[641,1100,.21,.05,"sine"],heal:[540,1080,.44,.075,"sine"],ko:[185,32,.8,.25,"sine"],blast:[123,29,.55,.22,"triangle"],steam:[235,860,.19,.05,"triangle"],ultimate:[240,65,.66,.15,"sawtooth"],start:[97,46,.65,.3,"sine"],tap:[780,465,.065,.055,"sine"]},Xe,rl,us=!0;function Uh(i){if(us=i,!i||!window.AudioContext){for(let t of Ro)t.gain.disconnect(),t.source.stop();Ro.clear(),Xe?.suspend();return}if(Xe??=new AudioContext,Xe.resume().catch(()=>{}),!rl){rl=Xe.createBuffer(1,Xe.sampleRate,Xe.sampleRate);let t=rl.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}}function Er(i){if(!us||!Xe||!Lm[i])return;let[t,e,n,s,r]=Lm[i],o=Xe.currentTime,l=Xe.createGain(),a=Xe.createOscillator();if(a.type=r,a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(e,o+n),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(s,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(l).connect(Xe.destination),a.start(),a.stop(o+n),["slash","throw","cut","hit","blast","dash","steam","break","cast"].includes(i)){let c=Xe.createBufferSource(),h=Xe.createBiquadFilter();h.type="lowpass",h.frequency.value=i==="hit"||i==="blast"?820:4200,c.buffer=rl,c.connect(h).connect(l),c.start(),c.stop(o+n)}}var Dm={duelist:{fire:[["air",1820,2750,.055,.045]],slash:[["sine",620,810,.14,.043]],spell:[["air",1060,3090,.13,.11],["triangle",180,420,.13,.05]]},breaker:{fire:[["air",420,700,.15,.085]],slash:[["triangle",158,290,.18,.082],["air",390,920,.18,.085]],spell:[["triangle",190,104,.26,.1],["air",290,740,.24,.098]]},arcanist:{fire:[["sine",350,610,.12,.06]],slash:[["sine",275,555,.095,.075],["air",500,1120,.1,.07]],spell:[["sine",365,590,.27,.09],["sine",546,884,.22,.038]]},ranger:{fire:[["air",940,615,.088,.07]],slash:[["air",840,2100,.16,.12],["sine",355,170,.12,.035]],spell:[["air",720,1280,.27,.13],["triangle",132,244,.22,.055]]},shade:{fire:[["air",2190,3400,.05,.036]],slash:[["sine",265,136,.14,.068],["air",1100,470,.14,.11]],spell:[["air",2700,950,.092,.12],["sine",430,245,.08,.036]]},warden:{fire:[["air",730,510,.12,.09]],slash:[["triangle",355,128,.18,.083],["air",1370,440,.12,.14]],spell:[["triangle",107,197,.23,.082],["air",460,680,.2,.12]]}},g2={duelist:{fire:[["air",2900,1180,.086,.15]],spell:[["air",3250,1320,.14,.19],["triangle",310,140,.11,.068]]},breaker:{fire:[["air",1380,475,.17,.16],["triangle",190,90,.13,.073]],slash:[["air",840,210,.21,.25],["triangle",135,51,.25,.18]],spell:[["air",1e3,280,.26,.25],["triangle",175,46,.3,.18]]},arcanist:{slash:[["sine",720,139,.21,.14],["air",1560,315,.19,.14]],spell:[["air",2360,360,.29,.24],["triangle",202,55,.28,.16]]},shade:{fire:[["air",3780,1900,.086,.13]],spell:[["air",3700,850,.13,.15],["sine",340,153,.095,.071]]},warden:{fire:[["air",920,460,.13,.13],["triangle",173,80,.12,.08]],spell:[["air",1490,500,.19,.2],["triangle",222,100,.16,.11]]}},Ys={arrow:[["triangle",660,290,.086,.085],["air",2900,1110,.11,.12]],chargedArrow:[["triangle",790,275,.16,.12],["air",3650,1580,.16,.18]],bolt:[["sine",820,390,.13,.09],["sine",1100,580,.1,.038]],cross:[["air",630,2420,.13,.19],["sine",240,475,.13,.075]],dash:[["air",3220,1140,.115,.17],["sine",920,270,.14,.095]],cover:[["air",1130,450,.09,.14]],break:[["air",1780,485,.2,.2],["triangle",190,83,.17,.1]],hit:[["triangle",158,64,.13,.145],["air",1150,515,.11,.15]],heavyHit:[["triangle",174,55,.2,.21],["air",1450,435,.15,.2]],block:[["triangle",470,197,.12,.12],["air",1370,465,.15,.21]],parry:[["sine",1090,1230,.19,.14],["sine",1570,1510,.15,.09]],evade:[["air",1480,2670,.085,.082]],vault:[["sine",400,620,.11,.054]],feint:[["air",1560,480,.085,.15]],pierce:[["air",940,2830,.14,.21],["triangle",520,235,.14,.092]],through:[["sine",730,280,.12,.07]],backstab:[["air",3300,560,.15,.19],["triangle",600,109,.115,.13]],reprisalWind:[["triangle",275,392,.13,.1],["air",890,1220,.11,.16]],reprisal:[["triangle",380,149,.125,.092]],drop:[["sine",540,102,.18,.115],["air",1280,440,.16,.16]],interrupt:[["triangle",405,111,.11,.1],["air",1830,402,.12,.17]],slam:[["triangle",112,49,.23,.24],["air",630,225,.19,.21]],ko:[["sine",167,42,.42,.19]]},hs,Ro=new Set,Um=[-1/0,-1/0];function Nm(i,t,e){if(!i)return;hs||(hs=Xe.createDynamicsCompressor(),hs.threshold.value=-12,hs.knee.value=6,hs.ratio.value=12,hs.attack.value=.003,hs.release.value=.08,hs.connect(Xe.destination));let n=Xe.currentTime,s=e?18:12;for(let[r,o,l,a,c]of i){if(Ro.size>=s)break;let h=Xe.createGain(),d={gain:h,windSeat:t,end:n+a};if(r==="air"){let f=Xe.createBufferSource(),u=Xe.createBiquadFilter();u.type="bandpass",u.Q.value=.72,u.frequency.setValueAtTime(o,n),u.frequency.exponentialRampToValueAtTime(l,n+a),f.buffer=rl,f.connect(u).connect(h),Object.assign(d,{source:f,filter:u})}else{let f=Xe.createOscillator();f.type=r,f.frequency.setValueAtTime(o,n),f.frequency.exponentialRampToValueAtTime(l,n+a),f.connect(h),d.source=f}h.connect(hs),h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(c,n+(t===void 0?.007:.023)),h.gain.exponentialRampToValueAtTime(1e-4,n+a),d.source.onended=()=>{d.source.disconnect(),d.filter?.disconnect(),h.disconnect(),Ro.delete(d)},Ro.add(d),d.source.start(n),d.source.stop(d.end)}}function Dh(i){let t=Xe.currentTime;for(let e of Ro){if(e.windSeat!==i)continue;e.windSeat=void 0;let n=Math.min(e.end,t+.012);if(n<=t)continue;let s=e.gain.gain;s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(t):s.cancelScheduledValues(t),s.linearRampToValueAtTime(0,n),e.source.stop(n)}}function Fm(i){if(!us||Xe?.state!=="running"||!Dm[i.kind])return;if(i.type==="throw"||i.type==="slash"||i.type==="cast"){Dh(i.seat);let e=i.reprisal?Ys.reprisalWind:Dm[i.kind][i.action];Nm(e,i.seat,i.type!=="throw");return}(i.type==="swing"||i.type==="loose"||i.type==="cross"||i.type==="feint")&&Dh(i.seat),(i.type==="drop"||i.type==="interrupt"||i.type==="parry")&&Dh(1-i.seat),i.type==="parry"&&Dh(i.seat);let t=Ys[i.type];if(i.type==="swing"&&(t=g2[i.kind]?.[i.action]),i.type==="loose"&&(t=i.kind==="arcanist"?Ys.bolt:i.heavy?Ys.chargedArrow:Ys.arrow),i.type==="hit")if(i.amount===void 0){if(Xe.currentTime-Um[i.seat]<.045)return;Um[i.seat]=Xe.currentTime,t=Ys.cover}else i.amount>=18&&(t=Ys.heavyHit);Nm(t,void 0,i.type!=="swing"&&t!==Ys.cover)}var st=i=>document.getElementById(i),ko=i=>[...document.querySelectorAll(i)],Rr=new URLSearchParams(location.search),ol=Rr.get("spar"),ai=xd(Rr.get("pack"),ol),zt=ai===$i.guild,Fh=zt?qn.map(i=>sr.find(([t])=>i===t)):sr,$f=i=>Fh.map(t=>i[sr.indexOf(t)]),gs=ai===$i.classic,{ids:Ir,colors:x2,route:al}=ai,je=Ir.slice(0,2),_2=zt&&!ol&&Rr.get("lesson")==="breaker";_2&&je.splice(0,2,"breaker","duelist");function Jf(i){let t=Ir.indexOf(i);return'--atlas:url("./'+(t<3?ai.atlas:ai.extraAtlas)+'");--pos:'+t%3*50+"%;--color:"+x2[t]}document.body.dataset.pack=zt?"guild":gs?"classic":"echo";document.body.style.setProperty("--atlas",'url("./'+ai.atlas+'")');document.title=ai.title+" \xB7 Arena";st("title").textContent=st("edition").textContent=ai.title;st("badge").textContent=ai.badge;st("subtitle").textContent=ai.subtitle;st("brand").textContent=zt?"\u804C\u4E1A\u5BF9\u51B3":gs?"\u5FCD\u8005\u5BF9\u51B3":"\u672F\u5F0F\u5BF9\u51B3";st("seal").textContent=ai.title[1];st("previous").textContent=ai===$i.echo?"\u950B\u5883":"\u8680\u754C";st("previous").href=ai===$i.echo?location.pathname+"?pack=guild":location.pathname+"?pack=echo";st("switch").href=gs?location.pathname+"?pack=guild":location.pathname+"?pack=classic";st("switch").textContent=gs?"\u950B\u5883 \u2197":"\u98CE\u5207";st("artsGuide").hidden=gs||zt;st("guildGuide").hidden=!zt;st("oldGuide").hidden=zt;st("legacyAim").hidden=zt;zt||(st("aimHelp").textContent="\u540C\u5C4F\u53CC\u4EBA\u548C\u89E6\u63A7\u81EA\u52A8\u671D\u5411\u5BF9\u624B\u3002");zt&&(st("supply").textContent="\u6062\u590D 10 \u70B9\u751F\u547D\u3002",st("dummy").textContent="\u6728\u6869\u91CD\u62DB");st("classicGuide").hidden=!gs;gs?st("map").options[3].remove():st("map").selectedIndex=3;var Bo={jump:["breaker","arcanist","\u8DF3\u5288\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F \xB7 \u6307\u5411\u4FA7\u9762\uFF0C\u91D1\u5708\u8FC7\u534A\u6309 K"],flash:["duelist","arcanist","\u95EA\u73B0\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F\uFF0C\u91D1\u5708\u5408\u62E2\u524D\u6309\u7A7A\u683C"],parry:["duelist","duelist","\u67B6\u53CD\u63A5\u7A81\u523A","T \u5F00\u542F\u7A81\u523A\uFF0C\u770B\u89C1\u76F4\u7EBF\u6309 K"],pierce:["ranger","duelist","\u7A7F\u6797\u7BAD\u7834\u63A9\u4F53","\u7784\u51C6\u6728\u6869\u6309 Q \u7A7F\u900F\u63A9\u4F53\uFF0C\u518D\u7528 J \u5BF9\u6BD4"],flank:["shade","warden","\u7A7F\u5F71\u7834\u76FE","T \u4E3E\u76FE \xB7 \u6307\u5411\u76FE\u540E\u6309 K \xB7 \u56DE\u8EAB\u7784\u51C6\u6309 Q"],block:["warden","ranger","\u683C\u6321\u53CD\u51B2","T \u653E\u7BAD \xB7 \u9762\u5411\u5C04\u624B\u6309 K \xB7 \u6321\u4F4F\u63A5 Q"],wall:["warden","shade","\u649E\u5899\u8FFD\u51FB","\u7784\u51C6\u6728\u6869\u6309 Q \u649E\u5899\uFF0C\u89C2\u5BDF\u8FFD\u52A0\u4F24\u5BB3"]},y2={jump:"vault",flash:"evade",parry:"parry",pierce:"through",flank:"backstab",block:"reprisal",wall:"slam"},Kf=0,v2={duelist:"\u5148\u9A97\u51FA\u67B6\u53CD\uFF0C\u518D\u8FDB\u653B\u3002\u5730\u9762\u6280\u548C\u65A5\u73AF\u53EF\u4EE5\u76F4\u63A5\u7834\u62DB\u3002",breaker:"\u88C2\u5730\u9501\u4F4F\u671D\u5411\u3002\u7ED5\u5230\u8EAB\u540E\uFF0C\u7559\u610F\u8DF3\u5288\u843D\u70B9\u3002",arcanist:"\u8D70\u51FA\u843D\u661F\u5708\uFF0C\u7B49\u65A5\u73AF\u4EA4\u6389\u518D\u8FD1\u8EAB\u3002",ranger:"\u7EFF\u7EBF\u4EAE\u8D77\u5C31\u6A2A\u79FB\u3002\u4E00\u5C42\u63A9\u4F53\u6321\u4E0D\u4F4F\u7A7F\u6797\u7BAD\u3002",shade:"\u7EA2\u5708\u662F\u7A7F\u5F71\u843D\u70B9\u3002\u8F6C\u8EAB\u76EF\u4F4F\u523A\u5BA2\uFF0C\u522B\u5BF9\u7740\u539F\u5730\u6325\u7A7A\u3002",warden:"\u84DD\u6247\u9762\u53EA\u80FD\u62A4\u6B63\u9762\u3002\u7ED5\u5230\u76FE\u540E\u6216\u7528\u5730\u9762\u6280\u3002"},qe=st("lesson");if(zt)for(let[i,t]of Object.entries(Bo))qe.add(new Option(t[2],i));var qf=Rr.get("drill"),zm=zt&&!ol&&Object.hasOwn(Bo,qf);zm&&(qe.value=qf,je.splice(0,2,...Bo[qf].slice(0,2)));qe.onchange=()=>{qe.value&&(je.splice(0,2,...Bo[qe.value].slice(0,2)),st("map").selectedIndex=3,Rn=0),Zi()};var Oh=()=>qe.value==="flank"?"slash":"spell",Ut=zm?"training":"solo",Rn=0,Dt,Ae="home",Hn,_n,Vm=ko("[data-mode]"),Wn=1,kh=[0,0],Gm=2,Ei=[],Bh,Yf=0,Po=0,fs=0,Zs=0,ll=0,Hm,Lo=1,ds=!1,$s=1,yn=!1,Xn=!1,Io=!1,qi=matchMedia("(pointer:coarse)").matches,cl=matchMedia("(prefers-reduced-motion: reduce)").matches,dn=i=>{st("callout").textContent=i,ll=1.3},en=Pm(()=>Ae==="fight"||Ae==="ready",()=>Ut,{target:(...i)=>Hn.target(...i)},dn,zt,()=>{Ae==="home"?Zi():(Ae==="fight"||Ae==="ready")&&[...td[0].children].forEach((i,t)=>{i.dataset.label=en.labels()[t]})});for(let i of st("inputMode").querySelectorAll("button"))i.onclick=()=>en.changeMovement(i.dataset.control);function jf(i){return Ut==="local"?$f(di[1+i]).map(Co):en.labels()}function Wm(i){if(qi)return i.replace(/按 T|T 开启|T 键切换|T 让/g,"\u70B9\u6728\u6869").replaceAll(" K"," \u804C\u4E1A\u6280").replaceAll(" Q"," \u91CD\u62DB").replaceAll(" J"," \u666E\u653B").replaceAll("\u7A7A\u683C","\u95EA\u73B0");let[t,e,n]=en.labels();return i.replace(/ [KQJ]/g,s=>" "+{K:e,Q:n,J:t}[s[1]])}function Xm(){return en.clickMove()?"\u53F3\u952E\u79FB\u52A8 \xB7 S \u505C\u6B65 \xB7 \u5DE6\u952E\u666E\u653B \xB7 Q \u804C\u4E1A\u6280 \xB7 E \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0":"WASD \u79FB\u52A8 \xB7 \u9F20\u6807\u7784\u51C6 \xB7 \u5DE6\u952E\u666E\u653B \xB7 \u53F3\u952E\u804C\u4E1A\u6280 \xB7 Shift \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0"}var qm=ko(".cutin");function M2(i){let t=qm[i.seat];t.style=Jf(i.kind),t.querySelector("b").textContent=sn[i.kind].ult,t.getAnimations().forEach(e=>e.cancel()),t.animate([{opacity:0,transform:cl?"none":"translateY(-25%)"},{opacity:1,transform:"none",offset:.13},{opacity:1,offset:.68},{opacity:0,transform:cl?"none":"translateY(-10%)"}],{duration:840,easing:"ease-out"})}var Bn=()=>je.map(i=>sn[i].name),b2=zt?kd():null,Ks=!1,hn=null,ps=null,Js=.5,Ai=st("preview"),Nh=null,No=0;st("skillBook").hidden=!zt;function Qf(i="spell"){let t=Ae==="home"?Rn:0;b2.open(je[t],i,jf(t))}st("skillBook").onclick=()=>Qf();st("description").onclick=i=>{let t=i.target.closest("[data-skill]");t&&Qf(t.dataset.skill)};var Ym=["rush","kite","counter","kite","balanced","counter"],Om=()=>[0,1,2,3,1,3][Wn-1],js=[st("blueBot"),st("redBot")];for(let[i,t]of js.entries()){for(let[e,n]of Object.entries(qs))t.add(new Option((i?"\u8D64 \xB7 ":"\u9752 \xB7 ")+n.name,e));t.onchange=Zi}js[0].value="rush";var Cr,zo=st("blueLevel"),zh=st("level");for(let i of Ji)zo.add(new Option("\u9752 \xB7 "+i.name));zo.selectedIndex=1;var Zm=()=>[zo.selectedIndex,zh.selectedIndex],Fo=!1;for(let i of[zo,zh])i.onchange=()=>{Fo=!1,Zi()};if(ol){let[i,t,e,n,s,r]=ol.split(",");if(Object.hasOwn(qs,i)&&Object.hasOwn(qs,t)&&Ir.includes(e)&&Ir.includes(n)&&/^[0-3]$/.test(s)&&Number(s)<st("map").options.length&&/^\d{1,10}$/.test(r)&&Number(r)<=4294967295){Ut="watch",je[0]=e,je[1]=n,js[0].value=i,js[1].value=t,st("map").selectedIndex=Number(s),st("format").selectedIndex=0,Cr=Number(r);let o=Rr.get("tiers");zt&&/^[012],[012]$/.test(o)?[zo.selectedIndex,zh.selectedIndex]=o.split(",").map(Number):zt&&(Fo=!0)}}var Uo=i=>Ut==="watch"?qs[js[i].value].name:i?Ut==="training"?"\u6728\u6869":Ut==="solo"?qs[js[1].value].name:Ut==="trial"?qs[Ym[Wn-1]].name:"P2":"P1",$m=()=>kh.join(" \u2236 "),td=ko(".keys"),Zf=ko(".fighter"),ms=st("panel"),Jm=[["\u5355\u4EBA","WASD"],["\u53CC\u4EBA \xB7 \u9752","WASD"],["\u53CC\u4EBA \xB7 \u8D64","\u65B9\u5411\u952E"]];st("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u8FDC / \u8FD1 / \u53CD</b><b>\u95EA\u6B65</b><b>\u672F / \u5965\u4E49 / \u7279\u6280</b></div>'+Jm.map(([i,t],e)=>'<div class="line"><small>'+i+" "+t+"</small><b>"+di[e].slice(0,3).join(" ")+"</b><b>"+Co(di[e][3])+"</b><b>"+di[e].slice(4).join(" ")+"</b></div>").join("")+"<p>\u5355\u4EBA\u8FD8\u53EF\u7528\u5DE6\u952E\u8FDC\u653B\u3001\u53F3\u952E\u8FD1\u6218\u3001\u5DE6 Shift \u5F39\u53CD\u3002</p>";zt&&(st("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u666E\u653B / \u804C\u4E1A\u6280</b><b>\u91CD\u62DB</b><b>\u95EA\u73B0</b></div>'+Jm.map(([i,t],e)=>{let[n,s,r,o]=e===0?Lh.wasd:$f(di[e]).map(Co);return'<div class="line"><small>'+i+" "+t+"</small><b>"+n+" / "+s+"</b><b>"+r+"</b><b>"+o+"</b></div>"}).join("")+'<div class="line"><small>\u5355\u4EBA \u53F3\u952E\u79FB\u52A8</small><b>\u5DE6\u952E / Q</b><b>E</b><b>\u7A7A\u683C</b></div><p>\u9F20\u6807\u6307\u5411\u54EA\u91CC\u5C31\u671D\u54EA\u91CC\u65BD\u6CD5\uFF0C\u79FB\u52A8\u548C\u7784\u51C6\u72EC\u7ACB\u3002\u6309 C \u5207\u6362\u79FB\u52A8\u65B9\u5F0F\u3002\u70B9\u5730\u6A21\u5F0F\u53EF\u6309\u4F4F\u53F3\u952E\u6539\u8DEF\uFF0CS \u505C\u6B65\u3002\u6309\u4F4F\u5DE6\u952E\u8FDE\u7EED\u666E\u653B\u3002</p>');for(let i of Ir){let t=document.createElement("button");t.className="card",t.style=Jf(i),t.innerHTML="<em></em><strong>"+sn[i].name+"</strong><small>"+sn[i].title+"</small>",t.onclick=()=>{qe.value="",je[Rn]=i,Zi(),Er("tap")},st("cards").append(t)}function Zi(){Vm.forEach(n=>n.ariaPressed=String(n.dataset.mode===Ut)),st("difficulty").hidden=!["solo","watch"].includes(Ut);let i=zt&&Ut==="watch";zo.hidden=!i,st("difficulty").querySelector("label").textContent=i?"\u6863\u4F4D":"\u5BF9\u624B";for(let[n,s]of[...zh.options].entries())s.textContent=(i?"\u8D64 \xB7 ":"")+Ji[n].name;i||(Fo=!1),st("profiles").hidden=st("difficulty").hidden,st("blueBot").hidden=Ut!=="watch",st("mentor").hidden=!zt||Ut!=="solo",st("inputMode").hidden=!zt||qi||Ut==="watch"||Ut==="local";for(let n of st("inputMode").querySelectorAll("button"))n.ariaPressed=String(n.dataset.control==="point"===en.clickMove());let t=Ut==="trial";st("format").parentElement.hidden=t||Ut==="training",qe.parentElement.hidden=!zt||Ut!=="training",st("map").parentElement.hidden=t||Ut==="training"&&!!qe.value,zt&&(st("dummy").textContent=Oh()==="slash"?"\u6728\u6869\u4E3E\u76FE":"\u6728\u6869\u91CD\u62DB"),st("p2").disabled=t,t&&(Rn=0,je[1]=al[0],qe.value="");for(let n=0;n<2;n++){let s=st("p"+(n+1));s.ariaPressed=String(Rn===n),s.textContent=(Rn===n?"\u25C6  ":"")+Uo(n)+"  /  "+Bn()[n],s.onclick=()=>{Rn=n,Zi()}}ko(".card").forEach((n,s)=>{n.ariaPressed=String(Ir[s]===je[Rn]),n.querySelector("em").textContent=[0,1].filter(r=>je[r]===Ir[s]).map(Uo).join(" \xB7 ")});let e=sn[je[Rn]];if(zt){let n=jf(Rn);st("description").innerHTML="<b>"+qn.map((s,r)=>'<button data-skill="'+s+'"><kbd>'+Co(n[r])+"</kbd> "+e.skills[s].name+"</button>").join("")+'<button data-skill="spell" class="open-moves">\u770B\u8303\u56F4\u4E0E\u65F6\u673A \u2197</button></b><p>'+e.hint+'</p><span id="matchtip">\u5BF9\u9635 '+sn[je[1-Rn]].name+"\u3000"+v2[je[1-Rn]]+"</span>"}else st("description").innerHTML="<b>"+(Ut==="local"?di[1+Rn][4]:"Q")+"\u3000"+e.spell+"\u3000\u3000 "+(Ut==="local"?di[1+Rn][5]:"E")+"\u3000"+e.ult+(e.weapon?"\u3000\u3000 "+(Ut==="local"?di[1+Rn][6]:"F")+"\u3000"+e.weapon.recall:"")+"</b><p>"+(e.weapon?"<span>"+e.weapon.fire+" \xB7 "+e.melee+"\u3000"+e.tactic+"</span>":"")+e.hint+" "+e.finish+"</p>";if(st("home").inert=!1,st("start").disabled=!1,st("start").textContent={trial:zt?"\u6311\u6218\u516D\u804C\u4E1A":"\u6311\u6218\u4E09\u5EA7\u5EAD\u9662",training:"\u8FDB\u5165\u7EC3\u4E60",solo:"\u5F00\u59CB\u5BF9\u51B3",local:"\u53CC\u4EBA\u5F00\u6218",watch:"\u5F00\u59CB\u89C2\u6218"}[Ut]+"\u3000 \u2192",st("hint").textContent=t?zt?"\u516D\u573A\u63A5\u529B\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":al.map(n=>sn[n].name).join(" \u2192 ")+"\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":Ut==="training"?"\u968F\u65F6\u6309 T \u5207\u6362\u6728\u6869\u6295\u63B7\u6A21\u5F0F":"\u70B9\u51FB\u5E2D\u4F4D\uFF0C\u518D\u9009\u4E0B\u65B9\u89D2\u8272\u3000\xB7\u3000\u6BCF\u5C40 60 \u79D2",Ut==="solo"&&(st("hint").textContent=qs[js[1].value].tip),Ut==="watch"&&(st("hint").textContent=Cr==null?"\u9009\u62E9\u4E24\u5E2D\u6253\u6CD5\uFF0C\u53EF\u81EA\u7531\u642D\u914D\u89D2\u8272\u3002":"\u590D\u73B0\u573A\u6B21 \xB7 \u79CD\u5B50 "+Cr+" \xB7 \u9996\u5C40\u751F\u6548"),st("hint").hidden=zt&&Ut==="solo",zt&&Ut==="training"&&(st("hint").textContent=je[1]==="arcanist"?je[0]==="breaker"?"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u6DA8\u5230\u4E00\u534A\u6309 K \u8DF3\u5288":"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u95ED\u5408\u524D\u6309\u7A7A\u683C\u95EA\u73B0":je[1]==="duelist"&&je[0]==="duelist"?"T \u5F00\u542F\u7A81\u523A\u3000\xB7\u3000\u770B\u89C1\u76F4\u7EBF\u6309 K \u67B6\u53CD":"T \u8BA9\u5BF9\u624B\u5FAA\u73AF\u91CD\u62DB\u3000\xB7\u3000R \u91CD\u7F6E"),zt&&Ut==="training"&&qe.value&&(st("hint").textContent=Bo[qe.value][3]),i){let n=Zm().map(s=>Ji[s].name);st("hint").textContent=Fo?"\u65E7\u89C2\u6218\u94FE\u63A5 \xB7 \u6539\u52A8\u6863\u4F4D\u53EF\u5207\u6362\u65B0 Bot":n.join(" \u5BF9 ")+(Cr==null?"\u3000\xB7\u3000\u540C\u6863\u5171\u7528\u51B3\u7B56\u9884\u7B97":"\u3000\xB7\u3000\u79CD\u5B50 "+Cr)}zt&&Ut==="training"&&(st("hint").textContent=Wm(st("hint").textContent)),st("helpText").textContent=Ut==="local"?"\u9752\u5E2D WASD\u3000/\u3000\u8D64\u5E2D \u65B9\u5411\u952E\u3000\xB7\u3000\u5404\u81EA\u6309\u65B9\u5411\u7784\u51C6":qi?"\u6A2A\u5C4F\u6E38\u73A9\u3000\xB7\u3000\u5DE6\u4FA7\u79FB\u52A8\uFF0C\u53F3\u4FA7\u51FA\u62DB":zt?Xm():"WASD \u79FB\u52A8\u3000 \xB7\u3000 \u5DE6\u952E\u8FDC\u653B\u3000 \xB7\u3000 \u53F3\u952E\u8FD1\u6218\u3000 \xB7\u3000 \u7A7A\u683C\u95EA\u6B65"}Vm.forEach(i=>i.onclick=()=>{Ut=i.dataset.mode,Wn=1,Zi(),Er("tap")});function Km(){let i=Ut==="local";if(st("drill").hidden=Ut!=="training",st("trainingBar").hidden=!(Ks||hn),st("assistName").textContent=hn?"\u53D7\u51FB\u91CD\u7EC3":"\u5927\u5251\u58EB\u5E26\u7EC3",st("assistPace").textContent=Js+"\xD7",st("exitRetry").hidden=!hn,st("aimMode").hidden=!zt||Ut==="local"||Ut==="watch"||qi,Nh=null,No=0,Ai.hidden=!zt||Ut!=="training",!Ai.hidden){let t={jump:"slash",flash:"dash",parry:"slash",wall:"spell",pierce:"spell",flank:"slash",block:"slash"};Ai.replaceChildren(new Option("\u4E0D\u9884\u89C8",""),...qn.map(e=>new Option("\u9884\u89C8 \xB7 "+qt(Dt.actors[0],e).name,e))),Ai.value=t[qe.value]??"spell"}st("pace").textContent=Lo+"\xD7",st("dummy").ariaPressed=String(ds),st("stick").hidden=!qi||i||Ut==="watch";for(let t=0;t<2;t++){let e=Dt.actors[t],n=sn[e.kind];if(Zf[t].innerHTML='<i class="portrait" style="'+Jf(e.kind)+'"></i><div><b>'+Uo(t)+(_n.levels&&Ut==="watch"?" \xB7 "+Ji[_n.levels[t]].name:"")+"\u3000"+n.name+'</b><output></output><div class="hp"><div class="fill"></div></div><div class="power"><div class="fill"></div></div></div>',zt){let o=document.createElement("div");o.className="phase-meter",o.innerHTML="<i></i><strong></strong><span></span>",Zf[t].lastElementChild.append(o)}let s=td[t];s.hidden=qi&&t===1&&!i&&Ut!=="watch",s.replaceChildren();let r=$f(di[i?t+1:0]);for(let[o,[l,a]]of Fh.entries()){let c=document.createElement("button");c.className="key";let h={spell:n.spell,ult:n.ult,slash:n.melee,fire:n.weapon?.fire,recall:n.weapon?.recall};c.innerHTML="<b></b>"+(n.skills?.[l].name??h[l]??a),c.cap=n.skills?.[l]?.cooldown/50||({fire:n.weapon?.period,slash:n.weapon?.cycle,recall:n.weapon?.reload}[l]??(Fh[o][2]||n.cd)),c.dataset.label=Ut==="watch"||t&&!i?"\xB7":qi&&!i?"\u25C6":zt?jf(t)[o]:Co(r[o]),zt&&(c.dataset.skill=l),zt&&!t&&!i&&Ut!=="watch"&&(c.onpointerenter=d=>{d.pointerType==="mouse"&&(Nh=l)},c.onpointerleave=()=>{Nh=null}),Ut!=="watch"&&(!t||i)?en.connect(c,r[o]):c.style.pointerEvents="none",s.append(c)}}st("round").textContent=Ut==="training"?"\u7EC3\u4E60":Ut==="trial"?"\u7B2C "+Wn+" / "+al.length+" \u5173":Ko[Dt.variant]+"\u3000"+$m()}function Xi(i,t){i.textContent!==String(t)&&(i.textContent=t)}function S2(i,t){let e=i.querySelector(".phase-meter"),n=zd(t);e.hidden=!n,n&&(e.dataset.phase=n.state,e.firstChild.style.transform="scaleX("+n.fraction+")",Xi(e.children[1],n.label),Xi(e.lastChild,n.time))}function w2(){let i=st("readout");if(!zt||yn||Ae!=="fight"||Ut==="local"||Ut==="watch"){i.hidden=!0;return}if(Ut==="training"){let l=ds&&!No?Dd(Dt,qe.value,qi,en.labels()):"";st("coach").hidden=!l,l&&Xi(st("coach"),l)}else st("coach").hidden=!0;let t;if(Ks||hn){let l=qi?["\u6A2A\u626B","\u8DF3\u5288","\u88C2\u5730","\u95EA\u73B0"]:en.labels();t=Cd(Dt,en.aim(Dt,0),l,en.clickMove());let a=t?.text??(hn?ps.tip:"");st("coach").hidden=!a,a&&Xi(st("coach"),a)}let e=Nh||t?.key||Ut==="training"&&Ai.value,n=Dt.actors[0];if(!e||n.action||n.dash||n.stun){i.hidden=!0;return}let s=vl(Dt,n,e,en.aim(Dt,0)),r=s.m,o=["guard","shield","flash"].includes(r.shape)?"\u5373\u65F6":(r.wind*Ze).toFixed(2)+"s "+(r.shape==="bolt"?"\u51FA\u624B":"\u751F\u6548");return i.hidden=!!t,Xi(i,r.name+"\u3000"+o+"\u3000\xB7\u3000"+s.note),s}function hl(){st("aimMode").hidden||Xi(st("aimMode"),en.aimMode()+" \xB7 C"),yn&&(Xi(st("frameTime"),(Dt.tick*Ze).toFixed(2)+"s"),st("frameBack").disabled=Dt.tick===0,st("frameNext").disabled=Dt.tick===Ei.length),Ut==="training"&&Xi(st("record"),zt?qe.value?"\u62C6\u62DB\u6210\u529F "+Kf+" \u6B21":"\u6210\u529F\u53CD\u5236 "+(Dt.actors[0].stats.counters??0)+" \u6B21":"\u6210\u529F\u5F39\u53CD "+Dt.actors[0].stats.parry+" \u6B21"),Xi(st("timer").querySelector("strong"),Ut==="training"?"\u221E":Math.max(0,Math.ceil($h-Dt.tick*Ze)));for(let i=0;i<2;i++){let t=Dt.actors[i],e=Zf[i];zt&&S2(e,t),Xi(e.querySelector("output"),t.hp+" / "+t.maxHp);let n=t.hp*100/t.maxHp+"%";e.querySelector(".hp .fill").style.width=n,e.querySelector(".hp").style.setProperty("--hp",n),e.querySelector(".power .fill").style.width=(zt?100*(1-t.cd.dash*50/qt(t,"dash").cooldown):t.energy)+"%",Fh.forEach(([s],r)=>{let o=td[i].children[r],l=s==="ult",a=s==="recall"&&Jh(Dt,t);if(zt){let f=!yn&&en.queued(i,s);o.classList.toggle("buffered",f),f?o.dataset.feedback=t.cd[s]>.18?"\u51B7\u5374\u4E2D":"\u5F85\u63A5":delete o.dataset.feedback,o.classList.toggle("casting",s===t.action?.key&&t.action.age<t.action.wind||s==="dash"&&t.dash>0),o.classList.toggle("previewing",!i&&Ut==="training"&&Ai.value===s)}let c=o.cap,h=t.cd[s],d=l&&t.energy<100?Math.floor(t.energy)+"%":h>0?(Math.ceil(h*10)/10).toFixed(1):s==="recall"&&t.kind==="forge"&&!a?(t.heat??0)+"/2":o.dataset.label;o.firstChild.textContent!==d&&(o.firstChild.textContent=d),o.style.setProperty("--wait",(l?100-t.energy:h/c*100)+"%"),o.classList.toggle("dim",h>0||s==="recall"&&!a),o.classList.toggle("lit",zt&&Zn(t)===s||l&&t.energy>=100||s==="recall"&&a>0&&!h)})}}function Oo(i){st("announce").hidden=!i,st("announce").textContent=i}function Yi(i){en.clear();for(let t of qm)t.getAnimations().forEach(e=>e.cancel());Ae=i,Po=0,fs=0,Oo(""),st("callout").textContent="",st("coach").hidden=st("readout").hidden=!0,ll=0,No=0}function Vh(){hn=null,Ks=!1,ms.close(),Yi("home"),st("hud").hidden=!0,st("home").hidden=!1,st("error").hidden=!0,yn=!1,Zi()}function T2(i){console.error(i),Vh(),st("error").hidden=!1,st("error").textContent="\u65E0\u6CD5\u8F7D\u5165\u6218\u573A\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL 2 \u652F\u6301\uFF0C\u5237\u65B0\u540E\u91CD\u8BD5\u3002"}async function Vo(i=!0){if(hn=null,ps=null,Ae!=="opening"){st("home").inert=!0,ms.close(),Yi("opening"),st("start").disabled=!0,st("start").textContent="\u51C6\u5907\u6218\u573A\u2026",i&&(Wn=1,kh=[0,0],Gm=Ks?1:st("format").selectedIndex+1,ds=!1,Kf=0);try{let t=Ut==="trial";if(t&&(je[1]=al[Wn-1]),_n=await Pd({mode:Ut,seed:Ut==="watch"?Cr:void 0,levels:zt&&Ut==="watch"&&!Fo?Zm():void 0,kinds:je,variant:t?Om():Ut==="training"&&qe.value?3:st("map").selectedIndex,level:t?Math.min(2,Wn-1):st("level").selectedIndex}),zt&&Ut!=="watch"&&(_n.levels=[_n.level,_n.level]),Do.fill(null),Ut==="watch"&&(Cr=void 0,Fo=!1),_n.styles=t?["balanced",Ym[Wn-1]]:js.map(e=>e.value),Dt=_n.state,!gs&&Ut==="training"){let e=zt?1.25:je[0]==="forge"?2.15:4.4;Dt.actors.forEach((n,s)=>{n.x=s?e:-e,n.z=Dt.variant===1||Dt.variant===3?2:0}),(qe.value==="pierce"||qe.value==="block")&&Dt.actors.forEach((n,s)=>{n.x=(s?1:-1)*(qe.value==="pierce"?3.6:2.55),n.z=qe.value==="pierce"?0:2}),qe.value==="wall"&&Dt.actors.forEach((n,s)=>{n.x=s?11.3:7.6,n.z=0}),Dt.actors[0].energy=100}Hn||(Hn=wm(st("world"),st("overlay"))),st("home").hidden=!0,st("hud").hidden=!1,st("commands").hidden=!1,st("replayBar").hidden=!0,Hn.setQuality(Hm),Hn.resize(),Hn.setup(Dt),Km(),hl(),Hn.draw(Dt,0,null),Bh=structuredClone(Dt),Ei=[],Yf=performance.now(),yn=!1,Yi("ready"),Zs=1.45,Oo(Ks?"\u534A\u901F\u5E26\u7EC3":Ut==="training"?"\u8BD5\u3000\u62DB":t?"\u7B2C "+Wn+" \u5173 \xB7 "+Ko[Om()]:"\u7B2C "+Wn+" \u5C40"),Er("start")}catch(t){T2(t)}}}st("mentor").onclick=()=>{je.splice(0,2,"breaker","duelist"),Rn=0,Zi(),Ks=!0,Js=.5,Uh(us),Vo()};st("assistPace").onclick=()=>{Js=Js===1?.5:1,st("assistPace").textContent=Js+"\xD7"};st("exitRetry").onclick=()=>Qm();st("start").onclick=()=>{Ks=!1,Js=1,Uh(us),Vo()};st("guide").onclick=()=>st("book").showModal();ko(".close,.closeBook").forEach(i=>i.onclick=()=>st("book").close());var jm=Hd(i=>{Hm=i,Hn?.setQuality(i),st("quality").textContent="\u753B\u8D28 \xB7 "+{high:"\u9AD8",medium:"\u5747\u8861",low:"\u8F7B\u91CF"}[i.tier]});st("quality").onclick=()=>jm.open();st("sound").onclick=()=>{Uh(!us),st("sound").textContent=us?"\u97F3\u6548 \u5F00":"\u97F3\u6548 \u5173",Er("tap")};st("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{st("hint").textContent="\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"}};function ed(i,t,e,n){st("tag").textContent=i,st("heading").textContent=t,st("summary").innerHTML=e,st("actions").replaceChildren(...n.map(([s,r],o)=>{let l=document.createElement("button");return l.textContent=s,o||(l.className="primary"),l.onclick=r,l})),ms.showModal()}var Xf;function Pr(){if(Ae==="pause"){ms.close(),Yi(Xf);return}["ready","fight"].includes(Ae)&&(Xf=Ae,Yi("pause"),ed(Ko[Dt.variant]+"\u3000/\u3000\u7B2C "+Wn+" \u5C40","\u6682\u65F6\u505C\u624B","<p>\u6062\u590D\u540E\u4ECE\u5F53\u524D\u5E27\u7EE7\u7EED\u3002\u66F4\u6362\u89D2\u8272\u4F1A\u91CD\u7F6E\u672C\u573A\u6BD4\u5206\u3002</p>",[["\u7EE7\u7EED\u5BF9\u51B3",Pr],["\u753B\u8D28\u8BBE\u7F6E",()=>jm.open()],...zt?[["\u62DB\u5F0F\u56FE\u9274",()=>Qf(Ai.hidden?"spell":Ai.value||"spell")]]:[],["\u64CD\u4F5C\u6307\u5357",()=>st("book").showModal()],[us?"\u5173\u95ED\u97F3\u6548":"\u6253\u5F00\u97F3\u6548",()=>{st("sound").click(),ms.close(),Ae=Xf,Pr()}],hn?["\u91CD\u8BD5\u7247\u6BB5",()=>nd()]:["\u91CD\u65B0\u5F00\u59CB",()=>Vo()],["\u8FD4\u56DE\u9009\u89D2",Vh]]))}st("pause").onclick=Pr;ms.oncancel=i=>{i.preventDefault(),Ae==="pause"&&Pr()};function nd(){ms.close(),hn=Id(Bh,Ei,ps),Dt=hn.state,hn.damage=Dt.actors[1].stats.damage,Do[1]=hn.bot,Js=.5,yn=!1,Xn=!1,st("commands").hidden=!1,st("replayBar").hidden=!0,Hn.resetEffects(),Km(),hl(),Yi("ready"),Zs=1.2,Oo("\u8BD5\u4E00\u6B21")}function Qm(){hn=null,ms.close(),Go(Ei.length),id()}function A2(){let i=Dt.result?.winner===1?"\u518D\u8BD5\u4E00\u6B21":"\u7247\u6BB5\u5B8C\u6210";Yi("score"),ed("\u53D7\u51FB\u91CD\u7EC3\u3000/\u3000\u4E0D\u8BA1\u5165\u6BD4\u5206",i,"<p>\u8FD9\u6B21\u627F\u53D7 "+(Dt.actors[1].stats.damage-hn.damage)+" \u70B9\u4F24\u5BB3\u3002\u539F\u5C40\u6BD4\u5206\u4E0E\u56DE\u653E\u5DF2\u4FDD\u7559\u3002</p>",[["\u518D\u7EC3\u4E00\u6B21",nd],["\u8FD4\u56DE\u539F\u5C40\u7ED3\u7B97",Qm],["\u8FD4\u56DE\u9009\u89D2",Vh]])}function id(){Yi("score");let i=Dt.result.winner,t=Ut==="trial";Io=t?i===1||i===0&&Wn===al.length:i!==null&&kh[i]>=Gm;let e=i===null?"\u5E73\u5C40":t?i===1?"\u95EF\u5173\u5931\u8D25":Io?zt?"\u516D\u5173\u5236\u9738":"\u4E09\u5173\u5236\u9738":"\u901A\u8FC7\u7B2C "+Wn+" \u5173":Uo(i)+" "+Bn()[i]+(Io?" \xB7 \u80DC\u51FA":" \xB7 \u62FF\u4E0B\u4E00\u5C40"),n=(s,r)=>'<div class="line"><span>'+r(Dt.actors[0])+"</span><b>"+s+"</b><span>"+r(Dt.actors[1])+"</span></div>";ed(Bn()[0]+"\u3000"+$m()+"\u3000"+Bn()[1]+"\u3000 /\u3000"+(Dt.result.reason==="ko"?"\u51FB\u5012":"\u65F6\u95F4\u5230"),e,n("\u5269\u4F59\u751F\u547D",s=>s.hp)+n("\u4F24\u5BB3",s=>s.stats.damage)+n(zt?"\u53CD\u5236":"\u5F39\u53CD",s=>zt?s.stats.counters??0:s.stats.parry)+n(zt?"\u91CD\u62DB":"\u5FCD\u672F",s=>s.stats.cast)+(ps?'<p class="lesson-result">\u6700\u540E\u53D7\u51FB \xB7 '+ps.damage+" \u70B9\u3000"+ps.tip+"</p>":"")+(Ut==="watch"?'<p class="seed">\u79CD\u5B50 '+Dt.seed+"\u3000\xB7\u3000"+Uo(0)+" \u5BF9 "+Uo(1)+(_n.levels?"\u3000"+_n.levels.map(s=>Ji[s].name).join(" / "):"")+"</p>":""),[[Io?"\u518D\u6765\u4E00\u573A":t?i===null?"\u91CD\u8BD5\u672C\u5173":"\u8FDB\u5165\u4E0B\u4E00\u5173":"\u4E0B\u4E00\u5C40",()=>{!Io&&(!t||i!==null)&&Wn++,Vo(Io)}],...ps?[["\u56DE\u5230\u53D7\u51FB\u524D\u91CD\u7EC3",nd]]:[],["\u51B3\u80DC\u6162\u653E",()=>km(!0)],["\u56DE\u770B\u672C\u5C40",()=>km(!1)],["\u8FD4\u56DE\u9009\u89D2",Vh]])}function km(i){st("trainingBar").hidden=!0,ms.close(),Yi("replay"),yn=!0,st("aimMode").hidden=!0,Xn=!1,$s=1,st("commands").hidden=!0,st("stick").hidden=!0,st("replayBar").hidden=!1;for(let t of["frameBack","frameNext","frameTime"])st(t).hidden=!zt;st("seek").max=Ei.length,i&&($s=.5),st("rate").textContent=$s+"\xD7",st("play").textContent="\u6682\u505C",Go(i?Math.max(0,Ei.length-180):0)}function Go(i){Dt=structuredClone(Bh);for(let t=0;t<i;t++)jo(Dt,Ei[t]);st("callout").textContent="",ll=0,zt&&eg(Dt.events),Hn.resetEffects(),Hn.draw(Dt,0,null),hl(),Po=0,st("seek").value=i}function sd(i){Xn=!0,st("play").textContent="\u7EE7\u7EED",Go(Math.max(0,Math.min(Dt.tick+i,Ei.length)))}st("frameBack").onclick=()=>sd(-1);st("frameNext").onclick=()=>sd(1);st("seek").oninput=i=>{Xn=!0,st("play").textContent="\u7EE7\u7EED",Go(+i.target.value)};st("leave").onclick=()=>{yn=!1,Go(Ei.length),id()};st("play").onclick=()=>{Dt.result&&(Go(0),Xn=!0),Xn=!Xn,st("play").textContent=Xn?"\u7EE7\u7EED":"\u6682\u505C"};st("rate").onclick=()=>{$s=$s===2?.5:$s*2,st("rate").textContent=$s+"\xD7"};window.addEventListener("keydown",i=>{if(!(i.repeat||st("book").open||i.target===Ai&&i.code!=="Escape")){if(zt&&Ae==="replay"&&["ArrowRight","ArrowLeft"].includes(i.code)){i.preventDefault(),sd(i.code==="ArrowRight"?1:-1);return}i.code==="Escape"&&["ready","fight"].includes(Ae)&&(i.preventDefault(),Pr()),i.code==="KeyR"&&Ut==="training"&&Ae==="fight"&&Vo(),i.code==="KeyT"&&Ae==="fight"&&Ut==="training"&&tg()}});addEventListener("blur",()=>{en.clear(),Ae==="fight"&&Ut!=="watch"&&Pr()});document.addEventListener("visibilitychange",()=>{document.hidden&&Pr()});function tg(){ds=!ds,st("dummy").ariaPressed=String(ds),dn(ds?zt?"\u6728\u6869 \xB7 "+qt(Dt.actors[1],Oh()).name:"\u6728\u6869\u5F00\u59CB\u6295\u63B7":"\u6728\u6869\u505C\u6B62\u653B\u51FB")}st("dummy").onclick=tg;st("pace").onclick=()=>{Lo=Lo===1?.5:Lo===.5?.25:1,st("pace").textContent=Lo+"\xD7"};st("reset").onclick=()=>Vo();Ai.onchange=()=>Ai.blur();var Do=[{},{}];function eg(i){let t=i.find(s=>["parry","vault","block","evade","drop","interrupt","backstab","slam","pierce","through","feint"].includes(s.type));if(t){let s={parry:"\u67B6\u53CD\u6210\u529F",vault:"\u817E\u7A7A\u907F\u5F00",block:"\u6B63\u9762\u683C\u6321",evade:"\u95EA\u73B0\u907F\u5F00",drop:"\u51FB\u843D",interrupt:"\u84C4\u529B\u88AB\u6253\u65AD",backstab:"\u80CC\u523A\u547D\u4E2D",slam:"\u649E\u5899",pierce:"\u7A7F\u8FC7\u63A9\u4F53",through:"\u7A7F\u900F\u547D\u4E2D",feint:"\u64A4\u62DB\u8DC3\u5C04"}[t.type];dn(Bn()[t.seat]+"\u3000"+s);return}let e=i.find(s=>s.type==="miss"),n=i.find(s=>s.type==="hit"&&s.amount);n?dn(Bn()[n.seat]+"\u3000\u547D\u4E2D "+n.amount):e&&e.key==="slash"&&e.kind==="breaker"?dn("\u8DF3\u5288 \xB7 \u843D\u5728\u7A7A\u5730"):e&&dn(Bn()[e.seat]+"\u3000"+{cover:"\u63A9\u4F53\u963B\u6321",range:"\u76EE\u6807\u5728\u8303\u56F4\u5916",angle:"\u65B9\u5411\u504F\u79BB",flight:"\u98DE\u5F39\u843D\u7A7A"}[e.reason])}function E2(){if(yn&&Dt.result){Xn=!0,st("play").textContent="\u91CD\u64AD";return}let i=yn?Ei[Dt.tick]:_n.controllers.map((n,s)=>{if(n==="human")return en.read(Dt,s);if(Ut==="training")return{angle:Math.atan2(Dt.actors[0].x-Dt.actors[1].x,Dt.actors[0].z-Dt.actors[1].z),fire:!zt&&ds&&Dt.tick%55===0,[Oh()]:zt&&ds&&!Dt.actors[1].cd[Oh()]};if(_n.levels)return Do[s]=Ld(Dt,s,_n.levels[s],_n.styles[s],Do[s]);let r=Vf(_n.level);return Dt.tick%r===0&&(Do[s]=Tm(Dt,s,_n.level,_n.styles[s])),Do[s]});!yn&&!hn&&Ut!=="training"&&Ei.push(i),jo(Dt,i),en.end(Dt),!yn&&!hn&&zt&&Ut==="solo"&&(ps=Rd(Dt)??ps);let t=Dt.events,e=Ut==="training"&&zt?Ud(Dt,t,qe.value):"";if(Ut==="training"){if(zt&&Dt.result)Dt=structuredClone(Bh),Hn.resetEffects();else if(Dt.result){for(let n of Dt.actors)n.hp=n.maxHp,delete n.comboUntil,delete n.heat,delete n.featherUntil;Dt.result=null,Dt.tick=0}Dt.actors[0].energy=100}zt&&(Ut==="training"||yn)&&eg(t);for(let n of t){Hn.burst(n,!cl);let s=sn[n.kind]?.weapon;zt?Fm(n):Er(n.type==="swing"?n.kind==="breaker"?"hammer":n.kind==="arcanist"?"lens":"cut":n.source==="blade"?"cut":n.type==="throw"&&s?s.shot:n.type),zt&&n.type==="miss"&&!(n.key==="slash"&&n.kind==="breaker")&&n.seat===0&&["solo","trial"].includes(Ut)&&(n.key==="spell"||n.key==="slash"||n.reason==="cover")&&!t.some(r=>r.type==="evade")&&dn({cover:"\u88AB\u63A9\u4F53\u6321\u4F4F",range:"\u8DDD\u79BB\u4E0D\u591F",angle:"\u65B9\u5411\u504F\u4E86"}[n.reason]??"\u843D\u7A7A"),n.type==="echo"&&dn(Bn()[n.seat]+"\u3000\u8FFD\u51FB \xB7 \u9707\u94F8"),n.type==="break"&&n.source==="nest"&&dn(Bn()[n.seat]+"\u3000\u62C6\u9664\u7EB8\u5DE2"),n.type==="plume"&&dn("\u7EB8\u9E64\u7834\u5370 \xB7 \u8FFD\u52A0\u4F24\u5BB3"),n.type==="recall"&&dn(Bn()[n.seat]+"\u3000"+(sn[n.kind].weapon?.recall??"\u56DE\u5203")),Ut==="training"&&n.seat===0&&n.type===y2[qe.value]&&Kf++,zt&&["block","slam","backstab","pierce","feint","interrupt"].includes(n.type)&&dn(Bn()[n.seat]+"\u3000"+{interrupt:"\u6253\u65AD \xB7 \u5730\u9762\u84C4\u529B",block:Zn(Dt.actors[n.seat])?"\u683C\u6321\u6210\u529F \xB7 \u53EF\u76FE\u51B2":"\u683C\u6321\u6210\u529F",slam:"\u649E\u5899 \xB7 \u8FFD\u52A0 12",backstab:"\u80CC\u523A \xB7 \u8FFD\u52A0 21",pierce:"\u7A7F\u900F\u63A9\u4F53 \xB7 \u4F24\u5BB3\u8870\u51CF",feint:"\u64A4\u62DB \xB7 \u8DC3\u5C04"}[n.type]),zt&&["drop","evade","vault","parry"].includes(n.type)&&dn(Bn()[n.seat]+"\u3000"+{drop:"\u51FB\u843D \xB7 \u7A7A\u4E2D\u62DB\u5F0F\u4E2D\u65AD",evade:"\u95EA\u907F",vault:"\u817E\u7A7A\u907F\u5F00",parry:"\u67B6\u53CD\u6210\u529F"}[n.type]),!zt&&n.type==="parry"&&dn(Bn()[n.seat]+"\u3000\u5F39\u53CD \xB7 \u95EA\u6B65\u91CD\u7F6E"),!gs&&n.type==="ultimate"&&M2(n),n.type==="ultimate"&&dn(Bn()[n.seat]+"\u3000\u5965\u4E49 \xB7 "+sn[n.kind].ult),n.type==="heal"&&n.amount&&dn(Bn()[n.seat]+"\u3000\u6062\u590D "+n.amount),cl||(n.type==="parry"&&(fs=Math.max(fs,.044)),n.type==="hit"&&n.amount&&(fs=Math.max(fs,n.source==="blade"?.036:n.amount>=18?.042:0)))}if(e&&(dn(e),No=1.3),yn)st("seek").value=Dt.tick,Dt.result&&(Xn=!0,st("play").textContent="\u91CD\u64AD");else if(hn&&(Dt.result||Dt.tick>=hn.until))A2();else if(Dt.result){let n=Dt.result.winner;n!==null&&kh[n]++,Yi("outro"),Zs=1.1,Oo(Dt.result.reason==="ko"?"\u51B3\u3000\u80DC":"\u65F6\u3000\u5C3D")}}function Bm(){return yn?$s:hn||Ks?Js:Ut==="training"?Lo:1}function ng(i){let t=Math.max(0,Math.min(.18,(i-Yf)/1e3));if(Yf=i,Ae==="ready")Zs-=t,Zs<=0?(Ae="fight",Po=0,Oo(""),Er("start"),dn(Ut==="training"?zt?Wm(Bo[qe.value]?.[3]??"T \u5207\u6362\u6728\u6869\u91CD\u62DB \xB7 R \u91CD\u5F00"):"T \u952E\u5207\u6362\u6728\u6869\u6295\u63B7 \xB7 \u5965\u4E49\u65E0\u9650":["solo","trial"].includes(Ut)?zt?qi?"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u70B9\u6309\u51FA\u62DB":Xm():"\u5DE6\u952E\u8FDC\u653B \xB7 \u53F3\u952E\u8FD1\u6218 \xB7 Shift \u5F39\u53CD \xB7 \u7A7A\u683C\u95EA\u6B65":"")):Zs<.55&&Oo("\u5F00\u3000\u6218");else if(Ae==="fight"||Ae==="replay"&&!Xn){let e=Math.max(0,t-fs);if(fs=Math.max(0,fs-t),e>0)for(Po+=e*Bm();Po>=Ze&&(Ae==="fight"||Ae==="replay"&&!Xn)&&fs<=0;)Po-=Ze,E2();hl()}else Ae==="outro"&&(Zs-=t,hl(),Zs<=0&&id());if(["fight","outro","ready","replay"].includes(Ae)){No=Math.max(0,No-t),ll>0&&(!yn||!Xn)&&(ll-=t)<=0&&(st("callout").textContent="");let e=!cl&&(yn||Ut==="watch"||Ae==="outro");Hn.draw(Dt,Ae==="replay"&&Xn?0:t*Bm(),en.target(),e,w2(),en.route())}requestAnimationFrame(ng)}zt&&Rr.has("control")&&en.changeMovement(Rr.get("control"));Zi();requestAnimationFrame(ng);
