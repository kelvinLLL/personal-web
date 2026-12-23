var Vr={stone:{name:"\u78D0\u77F3",effect:"\u751F\u547D\u4E0A\u9650 +45"},tide:{name:"\u56DE\u6F6E",effect:"\u6BCF\u6B21\u95EA\u73B0\u6062\u590D 18 \u70B9\u751F\u547D"},echo:{name:"\u53E0\u6D6A",effect:"\u6BCF\u7B2C 3 \u6B21\u547D\u4E2D\u8FFD\u52A0 12 \u70B9\u4F24\u5BB3"},edge:{name:"\u7834\u9635",effect:"\u5BF9\u624B\u534A\u8840\u4EE5\u4E0B\u65F6\u4F24\u5BB3 +6"}};function Ad(i){let e=i&1?["stone","tide"]:["tide","stone"],t=i&2?["edge","echo"]:["echo","edge"];return{stages:[{foe:"duelist",map:0,style:"balanced",choices:[e[0],t[0]]},{foe:i&4?"ranger":"arcanist",map:i&8?2:1,style:"kite",choices:[e[1],t[1]]},{foe:["breaker","warden","shade"][(i>>>4)%3],map:3,style:"rush",choices:[]}],earned:[]}}function Ed(i,e,t){if(e!==i.earned.length||!i.stages[e]?.choices.includes(t))throw Error("\u672C\u5173\u65E0\u6CD5\u9009\u53D6\u8BE5\u7B26\u5370");return{...i,earned:[...i.earned,t]}}function Cd(i,e){i.charms=[...e.earned],i.charms.includes("stone")&&(i.maxHp+=45,i.hp=i.maxHp)}function Rd(i,e){let t=i.charms.includes("echo")&&(i.stats.hit+1)%3===0,n=i.charms.includes("edge")&&e.hp*2<=e.maxHp;return(t?12:0)+(n?6:0)}var nn=[12.9,7.2],vt=.02,Cn=5,An=.42,di=.86,Qe=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),dt=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),yn=(i,e,t)=>({x:i.x+Math.sin(e)*t,z:i.z+Math.cos(e)*t});function En(i,e){i.x=Math.min(nn[0]-e,Math.max(e-nn[0],i.x)),i.z=Math.min(nn[1]-e,Math.max(e-nn[1],i.z))}function Id(i,e,t=0){let n=Math.sin(e),s=Math.cos(e),r=Math.abs(n)<1e-9?1/0:((n>0?1:-1)*(nn[0]-t)-i.x)/n,o=Math.abs(s)<1e-9?1/0:((s>0?1:-1)*(nn[1]-t)-i.z)/s;return Math.max(0,Math.min(r,o))}function jo(i,e,t,n){let s=t.x-i.x,r=t.z-i.z,o=Math.sin(e),l=Math.cos(e),a=s*o+r*l,c=s*l-r*o,h=n*n-c*c;if(h<=0)return 1/0;let d=Math.sqrt(h);return a+d<=1e-8?1/0:Math.max(0,a-d)}function Gr(i,e,t,n,s=0,r){let o=Math.min(n,Id(e,t,s));for(let l of i.obstacles)l.hp&&l!==r&&(o=Math.min(o,jo(e,t,l,l.r+s)));return o}function Nn(i,e,t,n){return yn(e,t,Gr(i,e,t,n,.48))}function vn(i,e,t){let n=Qe(e,t);return Gr(i,e,dt(e,t),n,0,t)<n-1e-7}function ts(i,e,t,n,s,r,o=!1){let l={key:n,angle:s,wind:t.wind,recovery:t.recovery,age:0};if(t.retreat)l.from={x:e.x,z:e.z},l.landing=Nn(i,e,s+Math.PI,t.retreat);else if(t.shape==="cross")o&&(l.manual=!0),l.landing=Nn(i,e,s,Math.min(t.reach,Math.max(0,r)+(o?0:t.beyond)));else if(t.range){if(l.target=yn(e,s,Math.min(t.range,Math.max(0,r))),En(l.target,.48),t.shape==="jump"){for(let a of i.obstacles)if(a.hp&&Qe(l.target,a)<a.r+.48){let c=Qe(l.target,a)<1e-7?dt(a,e):dt(a,l.target),h=yn(a,c,a.r+.48);Qe(e,h)>t.range&&(h=yn(a,dt(a,e),a.r+.48)),l.target=h,En(h,.48)}}l.from={x:e.x,z:e.z}}return l}var nu=i=>i.pierce?.38:.29;function sr(i,e,t,n,s,r,o=-1,l=null){let a=Id(e,t),c=Math.min(n,a),h=[];for(let[u,m]of i.obstacles.entries()){if(!m.hp||u===o)continue;let x=jo(e,t,m,m.r+s);x<=c&&h.push({t:x,cover:u})}if(l){let u=jo(e,t,l,di);u<=c&&h.push({t:u,actor:l.seat})}h.sort((u,m)=>u.t-m.t);let d=r&&h[0]?.cover!=null?h.shift():null,f=h[0];return{penetrated:d,end:f,length:f?.t??c,edge:a<=n}}function Qo(i,e,t,n,s){let r=yn(e,t,An),o=sr(i,r,t,n.reach-An,nu(n),n.pierce,-1,s),l=o.length+An;return{...o,length:l,steps:Math.max(0,Math.ceil(o.length/((n.speed??15)*vt))-1)}}var ln=(i,e,t,n,s,r,o,l={})=>({name:i,shape:e,wind:t,recovery:n,cooldown:s,damage:r,reach:o,...l}),Hr=ln("\u95EA\u73B0","flash",0,8,230,0,4.4),_t={duelist:{name:"\u5251\u58EB",title:"\u8FC5\u65A9 \xB7 \u89C1\u62DB\u62C6\u62DB",hp:173,speed:6.25,hint:"\u67B6\u53CD\u80FD\u63A5\u4F4F\u5200\u5251\u3001\u53CD\u5C04\u98DE\u5F39\u3002\u770B\u89C1\u5730\u9762\u91D1\u7EB9\u5C31\u6362\u4F4D\uFF0C\u522B\u786C\u63A5\u3002\u7A81\u523A\u80FD\u6253\u5230\u7A7A\u4E2D\u3002",skills:{fire:ln("\u5FEB\u65A9","arc",7,11,39,12,2.95,{arc:1.14}),slash:ln("\u67B6\u53CD","guard",20,10,122,14,3.8),spell:ln("\u7A81\u523A","line",20,12,172,20,6.4,{width:1.02,travel:4.15,air:!0}),dash:Hr}},breaker:{name:"\u5927\u5251\u58EB",title:"\u8DF3\u5288 \xB7 \u88C2\u5730\u538B\u5236",hp:214,speed:4.95,hint:"\u8DF3\u5288\u817E\u7A7A\u65F6\u80FD\u8D8A\u8FC7\u88C2\u5730\u548C\u843D\u661F\u3002\u88C2\u5730\u65E0\u6CD5\u67B6\u53CD\uFF0C\u843D\u70B9\u9501\u5B9A\u540E\u5C0F\u5FC3\u5BF9\u624B\u7ED5\u80CC\u3002",skills:{fire:ln("\u6A2A\u626B","arc",16,16,53,22,3.7,{arc:1.55}),slash:ln("\u8DF3\u5288","jump",27,18,221,24,2.7,{range:6.6,near:3.3,ground:!0}),spell:ln("\u88C2\u5730","arc",32,23,255,33,5.45,{arc:1.09,ground:!0}),dash:Hr}},arcanist:{name:"\u6CD5\u5E08",title:"\u843D\u661F \xB7 \u5C01\u9501\u843D\u70B9",hp:148,speed:5.15,hint:"\u843D\u661F\u903C\u5BF9\u65B9\u4EA4\u95EA\u3002\u7B49\u5927\u5251\u58EB\u8D77\u8DF3\u65F6\u7528\u65A5\u73AF\u51FB\u843D\uFF0C\u5F39\u9053\u88AB\u67B6\u53CD\u540E\u8BB0\u5F97\u6A2A\u79FB\u3002",skills:{fire:ln("\u661F\u5F39","bolt",10,12,48,13,17.5,{air:!0}),slash:ln("\u65A5\u73AF","circle",7,12,175,13,4.35,{air:!0}),spell:ln("\u843D\u661F","target",37,8,270,29,3.35,{range:12,near:5.5,ground:!0}),dash:Hr}},ranger:{name:"\u5F13\u7BAD\u624B",title:"\u8DC3\u5C04 \xB7 \u62C9\u5F00\u5C04\u7A0B",hp:162,speed:5.65,hint:"\u8DC3\u5C04\u5411\u540E\u817E\u7A7A\u3002\u7A7F\u6797\u7BAD\u80FD\u7A7F\u4E00\u5C42\u63A9\u4F53\uFF0C\u8D77\u624B\u524D\u534A\u6BB5\u53EF\u7528\u8DC3\u5C04\u64A4\u62DB\uFF0C\u4ECD\u6D88\u8017\u51B7\u5374\u3002",skills:{fire:ln("\u8F7B\u7BAD","bolt",8,11,44,12,18,{air:!0,speed:19}),slash:ln("\u8DC3\u5C04","bolt",20,10,185,12,15,{air:!0,speed:18,retreat:3.8}),spell:ln("\u7A7F\u6797\u7BAD","bolt",30,16,215,29,24,{air:!0,speed:24,pierce:!0}),dash:Hr}},shade:{name:"\u523A\u5BA2",title:"\u7A7F\u5F71 \xB7 \u60E9\u7F5A\u80CC\u8EAB",hp:174,speed:6.55,hint:"\u7A7F\u5F71\u540E\u671D\u53CD\u65B9\u5411\u63A5\u80CC\u523A\u3002\u8D81\u5BF9\u65B9\u51FA\u62DB\u9501\u5411\u65F6\u80CC\u523A\uFF0C\u6B63\u9762\u4F24\u5BB3\u8F83\u4F4E\u3002\u7A7F\u5F71\u4E0D\u514D\u4F24\u3002",skills:{fire:ln("\u5203\u821E","arc",6,9,32,12,2.9,{arc:1.23}),slash:ln("\u7A7F\u5F71","cross",15,2,110,0,6.5,{beyond:1.55,near:4}),spell:ln("\u80CC\u523A","arc",14,10,132,17,3.1,{arc:.95,back:21}),dash:Hr}},warden:{name:"\u76FE\u536B",title:"\u4E3E\u76FE \xB7 \u903C\u5899\u731B\u51FB",hp:217,speed:5.15,hint:"\u4E3E\u76FE\u9501\u5B9A\u6B63\u9762\uFF0C\u6321\u4F4F\u53EF\u63A5\u76FE\u51B2\u3002\u649E\u5899\u8FFD\u52A0\u4F24\u5BB3\uFF0C\u8FD8\u80FD\u6253\u65AD\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u3002",skills:{fire:ln("\u9524\u51FB","arc",12,14,44,18,3.25,{arc:1.32}),slash:ln("\u4E3E\u76FE","shield",39,10,170,0,1.68,{arc:Math.PI*65/180}),spell:ln("\u76FE\u51B2","line",20,16,178,20,6.15,{width:1.2,travel:4.5,shove:2.45,wall:12}),dash:Hr}}},$n=["fire","slash","spell","dash"];function ze(i,e=i.action?.key){return _t[i.kind]?.skills[e]}function ki(i,e){return Math.cos(dt(i,e)-i.angle)<-.5}function Jn(i,e){let t=ze(i);return t?.shape==="shield"&&i.action.age<t.wind&&Math.cos(i.action.angle-e)>=Math.cos(t.arc)}function Kn(i){let e=ze(i),t=i.action;if(e?.pierce&&t.age<e.wind/2&&!i.cd.slash)return"slash";if(e?.shape==="shield"&&t.blocked&&!i.cd.spell)return"spell"}function iu(i,e=0){let t=i.action,n=ze(i),s=(t?.age??0)+e;return i.stun>e*vt||i.dash>e*vt?0:!t||s>=t.wind+t.recovery?1:n.shape==="target"&&s>=9?.86:s>=n.wind?.48:n.shape==="jump"||n.retreat||n.shape==="cross"?0:.26}function As(i){return!i.stun&&!i.dash&&!i.cd.dash&&(!i.action||i.action.age>i.action.wind)}function Fn(i,e,t,n,s=0){let r=Qe(i,n),o=dt(i,n)-e.angle;switch(t.shape){case"target":case"jump":return Qe(e.target,n)<=t.reach+s;case"arc":return r<=t.reach+s&&Math.cos(o)>=Math.cos(t.arc);case"line":return r*Math.cos(o)>=0&&r*Math.cos(o)<=t.reach+s&&Math.abs(r*Math.sin(o))<=t.width+s;default:return r<=t.reach+s}}function Pd({event:i,hit:e,smash:t,idOf:n}){function s(f,u,m){u.stats.counters=(u.stats.counters??0)+1,i(f,m,u)}function r(f,u,m,x,p){let g=p??["dash","slash","spell","fire"].find(y=>m[y]&&!u.cd[y]);if(!g)return;let b=ze(u,g),T=m.aimPoints?.[g];T&&(u.angle=dt(u,T));let v=u.angle;if(u.cd[g]=b.cooldown/50,g==="dash"){u.action=null;let y=m.dashAngle??(m.x||m.z?Math.atan2(m.x||0,m.z||0):v),A=Nn(f,u,y,b.reach);i(f,"dash",u,u,1,{angle:y,length:Qe(u,A)}),u.departure={x:u.x,z:u.z,tick:f.tick},u.dir=y,Object.assign(u,A),u.kx=u.kz=0,u.dash=b.recovery/50;return}let S=u.action=ts(f,u,b,g,v,T?Qe(u,T):m.distance??x,m.manual);p==="spell"&&(S.reprisal=!0),b.shape==="guard"&&(u.guard=b.wind/50,i(f,"ward",u)),g==="spell"&&u.stats.cast++,i(f,{fire:"throw",slash:"slash",spell:"cast"}[g],u,u,1,{action:g,reprisal:!!S.reprisal})}function o(f,u,m,x){for(let A of $n)u.cd[A]=Math.max(0,Math.round(u.cd[A]*50-1)/50);for(let A of["dash","guard","hit","stun"])u[A]=Math.max(0,Math.round(u[A]*50-1)/50);u.cd.dash||delete u.departure,u.action&&++u.action.age>=u.action.wind+u.action.recovery&&(u.action=null);let p=Kn(u);m.dash&&As(u)&&u.action?(Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x,"dash")):p&&m[p]&&!u.stun?(p==="slash"&&i(f,"feint",u),Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x,p)):!u.action&&!u.dash&&!u.stun&&(Number.isFinite(m.angle)&&(u.angle=m.angle),r(f,u,m,x));let g=u.action,b=ze(u);if(u.height=0,(b?.shape==="jump"||b?.retreat)&&g.age>=Cn-1&&g.age<=g.wind){let A=(g.age-Cn+1)/(g.wind-Cn+1),_=g.landing??g.target;u.x=g.from.x+(_.x-g.from.x)*A,u.z=g.from.z+(_.z-g.from.z)*A,u.height=g.age===g.wind?0:(b.retreat?1.25:2.15)*Math.sin(Math.PI*A),u.kx=u.kz=u.vx=u.vz=0;return}let T=m.x||0,v=m.z||0,S=iu(u),y=_t[u.kind].speed*S/Math.max(1,Math.hypot(T,v));u.vx=T*y+u.kx,u.vz=v*y+u.kz,u.kx*=.78,u.kz*=.78,u.x+=u.vx/50,u.z+=u.vz/50,En(u,.48)}function l(f,u,m){return!u.dash&&(!u.height||m.air)?!1:(s(f,u,u.dash?"evade":"vault"),!0)}function a(f,u){u.stats.parry++,u.guard=0,u.action=null,s(f,u,"parry")}function c(f,u,m){return Jn(u,m)?(u.action.blocked=!0,s(f,u,"block"),!0):!1}function h(f,u,m,x,p,g,b){if(["guard","shield","cross"].includes(p.shape))return;if(p.shape==="bolt"){let y=x.angle,A=p.speed??15;i(f,"loose",u,u,1,{action:x.key,heavy:!!p.pierce}),f.shots.push({...yn(u,y,An),seat:u.seat,kind:p.speed?"arrow":"ray",id:n(f),vx:Math.sin(y)*A,vz:Math.cos(y)*A,r:nu(p),remaining:p.reach-An,...p.pierce?{pierce:!0}:{},damage:p.damage});return}let T=x.target??u;i(f,"swing",u,T,p.reach,{action:x.key,angle:x.angle});let v=Fn(u,x,p,m),S=v&&(x.target||!vn(f,u,m));if(S||i(f,"miss",u,m,1,{reason:v?"cover":Qe(T,m)>p.reach?"range":"angle",key:x.key}),!S&&m.departure&&(m.dash||x.target&&m.departure.tick>=f.tick-x.age)&&Fn(u,x,p,m.departure)&&(x.target||!vn(f,u,m.departure))&&s(f,m,"evade"),S&&!l(f,m,p)){if(!p.ground&&p.shape!=="circle"&&c(f,m,dt(m,u))){x.stopped=!0;return}if(m.guard&&!p.ground&&p.shape!=="circle"){a(f,m);let y=ze(m,"slash");Qe(u,m)<=y.reach&&e(f,m,u,y.damage,dt(m,u),10,g,"riposte"),u.stun=.28}else{let y=p.shape==="circle",A=y&&m.height>0;A&&(m.action=null,m.height=0,m.stun=.36,s(f,u,"drop"));let _=p.back&&(x.flank||ki(m,u));_&&i(f,"backstab",u,m),x.reprisal&&i(f,"reprisal",u,m);let E=!1;if(p.shove){ze(m)?.ground&&m.action.age<m.action.wind&&(m.action=null,s(f,u,"interrupt"));let I=dt(u,m),L=Nn(f,m,I,p.shove);E=Qe(m,L)<p.shove-.025,x.stopAt=Math.max(0,Qe(u,L)-1.12),b.push([m,L]),E&&i(f,"slam",u,L)}e(f,u,m,p.damage+(A?8:0)+(_?p.back:0)+(E?p.wall:0),dt(T,m),p.shove?0:y?27:p.ground?14:5,g,p.shape)}}}function d(f,u){for(let p of f.actors)if(ze(p)?.back&&p.action.age===0){let g=f.actors[1-p.seat];p.action.flank=ki(g,p)&&Qe(p,g)<=ze(p).reach}let m=f.actors.filter(p=>p.action&&p.action.age===p.action.wind),x=[];for(let p of m)h(f,p,f.actors[1-p.seat],p.action,ze(p),u,x);for(let p of m){let g=p.action,b=ze(p);b?.shape==="cross"?(i(f,"cross",p,p,1,{end:g.landing}),Object.assign(p,g.landing)):b?.shove&&!g.stopped&&!p.stun&&!x.some(([T])=>T===p)&&x.push([p,Nn(f,p,g.angle,Math.min(g.stopAt??b.travel,b.travel))])}for(let p of m)ze(p)?.shape==="cross"&&!p.action.manual&&(p.angle=dt(p,f.actors[1-p.seat]),p.action.angle=p.angle);for(let p of m){let g=ze(p);if(!(!g||["bolt","guard","shield","cross"].includes(g.shape)))for(let b of f.obstacles)b.hp&&Fn(p,p.action,g,b,b.r*.7)&&(p.action.target||!vn(f,p,b))&&t(f,p,b,g.damage)}for(let p of m){let g=ze(p);g?.travel&&!g.shove&&!p.stun&&Object.assign(p,Nn(f,p,p.action.angle,g.travel))}for(let[p,g]of x)Object.assign(p,g);for(let p of f.shots){let g=f.actors[p.seat],b=f.actors[1-p.seat],T=Math.atan2(p.vx,p.vz),v=Math.min(p.remaining,Math.hypot(p.vx,p.vz)*vt),S=sr(f,p,T,v,p.r,p.pierce,p.passed,b);if(S.penetrated&&(p.passed=S.penetrated.cover,p.pierce=!1,t(f,g,f.obstacles[p.passed],p.damage),p.damage-=9,i(f,"pierce",g,yn(p,T,S.penetrated.t))),Object.assign(p,yn(p,T,S.length)),p.remaining=S.edge?0:p.remaining-S.length,p.passed!=null&&Qe(p,f.obstacles[p.passed])>=f.obstacles[p.passed].r+p.r&&delete p.passed,S.end?.cover!=null){t(f,g,f.obstacles[S.end.cover],p.damage),i(f,"miss",g,p,1,{reason:"cover"}),p.remaining=0;continue}if(!S.end){p.remaining<=1e-8&&i(f,"miss",g,p,1,{reason:"flight"});continue}if(b.dash){s(f,b,"evade"),p.remaining=0;continue}if(c(f,b,T+Math.PI)){p.remaining=0;continue}if(b.guard){a(f,b),p.seat=b.seat,p.damage+=7,p.remaining=1044*vt;let y=dt(p,g);p.vx=Math.sin(y)*18,p.vz=Math.cos(y)*18}else p.pierce===!1&&i(f,"through",g,b),e(f,g,b,p.damage,T,5,u,"bolt"),p.remaining=0}f.shots=f.shots.filter(p=>p.remaining>1e-8)}return{move:o,resolve:d}}var ns={guild:{title:"\u950B\u5883",subtitle:"EDGEFALL\u3000 /\u3000 DUELISTS",badge:"\u51B3\u6597",atlas:"guild.webp",extraAtlas:"guild-extra.webp",ids:Object.keys(_t),route:["duelist","breaker","arcanist","ranger","warden","shade"],colors:["#158e8c","#b14422","#8456bb","#287649","#882539","#2f628e"]},classic:{title:"\u98CE\u5207",subtitle:"KAZEKIRI\u3000 /\u3000 SHINOBI DUEL",badge:"\u5FCD\u51B3",atlas:"roster.webp",ids:["ember","tide","gale"],route:["ember","gale","tide"],colors:["#a64429","#268289","#a78032"]},echo:{title:"\u8680\u754C",subtitle:"ECLIPSE\u3000 /\u3000 RITUAL DUEL",badge:"\u672F\u6218",atlas:"echo.webp",ids:["prism","forge","flock"],route:["forge","flock","prism"],colors:["#652c7e","#b13d18","#167361"]}};function Ld(i,e){let t=e?.split(",").slice(2,4);return t?.length===2&&Object.values(ns).find(n=>t.every(s=>n.ids.includes(s)))||(Object.hasOwn(ns,i)?ns[i]:ns.guild)}var Kt={..._t,ember:{name:"\u8D64\u70EC",element:"\u706B",title:"\u71C3\u70E7\u5C01\u8DEF",spell:"\u71CE\u539F",ult:"\u70EC\u96E8",hint:"\u706B\u7403\u70B8\u5F00\u540E\u7559\u4E0B\u5730\u706B\u3002\u7528\u70C8\u7130\u5C01\u8DEF\uFF0C\u518D\u7528\u624B\u91CC\u5251\u5C01\u4F4F\u51FA\u53E3\u3002",finish:"\u4E09\u5904\u843D\u706B\u8FFD\u51FB\u76EE\u6807\u9644\u8FD1\uFF0C\u843D\u5730\u524D\u6709\u7EA2\u5708\u9884\u8B66\u3002",hp:136,speed:5.3,cd:4.8},tide:{name:"\u6C50\u767D",element:"\u6C34",title:"\u5FA1\u6C34\u53CD\u51FB",spell:"\u65AD\u6F6E",ult:"\u56DE\u6F9C",hint:"\u6C34\u6D6A\u53EF\u4EE5\u622A\u4E0B\u624B\u91CC\u5251\u3002\u79EF\u6C34\u8BA9\u654C\u4EBA\u51CF\u901F\uFF0C\u4E5F\u4F1A\u6251\u706D\u5730\u706B\u3002",finish:"\u516B\u9053\u8F7B\u6D6A\u51FB\u9000\u654C\u4EBA\uFF0C\u6062\u590D 8 \u70B9\u751F\u547D\u3002",hp:114,speed:5.6,cd:4.1},gale:{name:"\u5C9A\u7B20",element:"\u98CE",title:"\u7275\u5F15\u7A81\u88AD",spell:"\u65CB\u5203",ult:"\u98CE\u773C",hint:"\u4E09\u9053\u98CE\u5203\u80FD\u5207\u5F00\u6C34\u6D6A\uFF0C\u649E\u4E0A\u8FB9\u754C\u4F1A\u53CD\u5F39\u4E00\u6B21\u3002",finish:"\u5728\u7784\u51C6\u5904\u5524\u8D77\u98CE\u773C\uFF0C\u505C\u6B62\u7275\u5F15\u540E\u7206\u88C2\uFF0C\u8D8A\u9760\u4E2D\u5FC3\u4F24\u5BB3\u8D8A\u9AD8\u3002",hp:128,speed:6,cd:4.4},prism:{name:"\u66DC\u8861",weapon:{shot:"ray",fire:"\u6676\u67AA",period:.61,reach:3.5,arc:1.08,strike:13,push:16,cycle:.66,recall:"\u8DC3\u8FC1",reload:3.5},tactic:"\u6676\u67AA\u843D\u7A7A\u7559\u4E0B\u661F\u951A\uFF0C\u8DC3\u8FC1\u53EF\u8F6C\u79FB\u5230\u6700\u65B0\u7684\u951A\u70B9\u3002\u661F\u6756\u80FD\u628A\u8FD1\u654C\u51FB\u9000\u3002",element:"\u661F",title:"\u6298\u5149\u63A7\u573A",spell:"\u5F15\u661F\u76D8",ult:"\u8D2F\u65E5\u8F68",hint:"\u661F\u76D8\u7275\u5F15\u76EE\u6807\u5E76\u5438\u6536\u654C\u65B9\u666E\u653B\u5F39\uFF0C\u968F\u540E\u5F15\u7206\u3002",finish:"\u91D1\u7EBF\u84C4\u529B\u540E\u8D2F\u7A7F\u6218\u573A\u3002\u4FA7\u79FB\u8EB2\u907F\uFF0C\u63A9\u4F53\u80FD\u6321\u4E0B\u8FD9\u4E00\u51FB\u3002",melee:"\u661F\u6756",hp:120,speed:5.35,cd:4.6},forge:{name:"\u7089\u94E0",weapon:{shot:"slug",fire:"\u7206\u94F3",period:.58,reach:2.75,arc:1.42,strike:14,push:6,cycle:.48,recall:"\u6CC4\u538B",reload:3.8},tactic:"\u8FD1\u8DDD\u79BB\u7206\u94F3\u6216\u62F3\u51FB\u547D\u4E2D\u79EF\u70ED\u3002\u6EE1\u4E24\u683C\u53EF\u6CC4\u538B\u9707\u9000\u654C\u4EBA\uFF0C\u94F3\u62F3\u540E\u63A5\u94C1\u62F3\u6253\u91CD\u51FB\u3002",element:"\u94F8",title:"\u7A81\u88AD\u8FDE\u62F3",spell:"\u94F3\u62F3",ult:"\u7194\u57CE\u9707",hint:"\u5411\u524D\u51B2\u62F3\u3002\u547D\u4E2D\u540E 0.7 \u79D2\u5185\u63A5\u8FD1\u6218\uFF0C\u89E6\u53D1\u91CD\u51FB\u3002",finish:"\u811A\u4E0B\u9707\u6CE2\u80FD\u9707\u788E\u63A9\u4F53\u3002\u5F39\u53CD\u51B2\u62F3\uFF0C\u6216\u64A4\u51FA\u9707\u5708\u3002",melee:"\u94C1\u62F3",hp:132,speed:5.75,cd:3.6},flock:{name:"\u7EB8\u9E22",weapon:{shot:"feather",fire:"\u53CC\u7FBD",period:.58,reach:2.55,arc:1.67,strike:11,push:5,cycle:.44,recall:"\u5B75\u5316",reload:3.2},tactic:"\u53CC\u7FBD\u4ECE\u4E24\u4FA7\u4EA4\u6C47\u3002\u547D\u4E2D\u9644\u7FBD\u5370\uFF0C\u7EB8\u9E64\u53EF\u7834\u5370\u8FFD\u52A0\u4F24\u5BB3\u3002\u843D\u7A7A\u53EF\u5B75\u5316\u7EB8\u5DE2\u3002",element:"\u7FBD",title:"\u53CC\u7FFC\u5939\u51FB",spell:"\u6298\u7FFC",ult:"\u56DB\u65B9\u9E64\u9635",hint:"\u4ECE\u4E24\u7FFC\u653E\u51FA\u7EB8\u9E64\uFF0C\u98DE\u884C\u65B9\u5411\u5728\u51FA\u5DE2\u65F6\u9501\u5B9A\u3002",finish:"\u56DB\u5EA7\u7EB8\u5DE2\u4EA4\u66FF\u51FA\u51FB\u3002\u8FD1\u6218\u53EF\u62C6\u5DE2\uFF0C\u5F39\u53CD\u80FD\u628A\u7EB8\u9E64\u6253\u56DE\u3002",melee:"\u53CC\u523A",hp:127,speed:5.6,cd:4.3}};var ta=new Set(["lens","rail","hammer","nest"]),Dd=new Set([...ta,"punch","echo"]),rr=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),ea=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),Ud=(i,e,t)=>Math.abs((i.x-e.x)*Math.cos(t)-(i.z-e.z)*Math.sin(t)),Nd=(i,e,t)=>(i.x-e.x)*Math.sin(t)+(i.z-e.z)*Math.cos(t);function wl(i,e){if(i.kind!=="rail")return rr(i,e)<i.r;let t=Nd(e,i,i.angle);return t>=0&&t<=i.length&&Ud(e,i,i.angle)<i.r}function su(i,e,t,n){let s=n,r;for(let o of i.obstacles){let l=Nd(o,e,t),a=Ud(o,e,t);if(o.hp<=0||a>=o.r||l<0)continue;let c=l-Math.sqrt(o.r*o.r-a*a);c<s&&(s=c,r=o)}return{length:s,wall:r}}function Fd({event:i,zone:e,vec:t,hit:n,smash:s,parry:r,idOf:o}){function l(f,u,m,x){let p=u.angle;switch(u.kind){case"prism":if(x){let g=e(f,u,"rail",u,1.9,.52);g.angle=p,g.length=su(f,u,p,26).length}else e(f,u,"lens",m,3,.66);break;case"forge":x?e(f,u,"hammer",u,4.65,.62):(u.attack=.34,u.lock=.31,u.fist=!0,u.kx+=Math.sin(p)*45,u.kz+=Math.cos(p)*45,i(f,"punch",u,u,3));break;case"flock":{let g=x?4:2;for(let b=0;b<g;b++){let T=p+Math.PI*(x?.25+b*.5:.5+b),v=t(x?m:u,T,x?5.3:3.1),S=e(f,u,"nest",v,.85,(x?.46:.36)+b*.24);S.angle=ea(S,m),S.damage=x?13:11}break}default:return!1}return!0}function a(f,u,m,x){if(!u.fist||u.attack>.17||(u.fist=!1,u.stun||u.dash))return;let{wall:p}=su(f,u,u.angle,3.05),g=rr(u,m);if(p&&(!c(u,m)||rr(u,p)-p.r<g)){s(f,u,p,38);return}if(!(!c(u,m)||g>3.05||m.dash)){if(m.guard){r(f,m),u.stun=.35;return}n(f,u,m,17,u.angle,3,x,"punch"),u.comboUntil=f.tick+35,u.cd.slash=0}}function c(f,u){return Math.cos(f.angle-ea(f,u))>.5}function h(f,u,m){for(let x of f.zones)x.kind==="nest"&&x.seat!==u.seat&&x.life>0&&m(x)&&(x.life=0,i(f,"break",u,x,.85,{source:"nest"}))}function d(f,u,m,x,p){if(u.kind==="lens"){let g=rr(u,x);if(g<u.r&&!x.dash&&u.life>.24){let b=ea(x,u),T=Math.min(1,g*2);x.kx+=Math.sin(b)*T,x.kz+=Math.cos(b)*T}}if(!(u.life>0)){if(u.kind==="nest"){let g=Math.min(rr(u,x)/17*.65,.2),b=ea(u,{x:x.x+Math.max(-6,Math.min(6,x.vx))*g,z:x.z+Math.max(-6,Math.min(6,x.vz))*g});f.shots.push({id:o(f),x:u.x,z:u.z,seat:m.seat,kind:"crane",r:.48,life:1.52,damage:u.damage,vx:Math.sin(b)*17,vz:Math.cos(b)*17})}else{let g=ea(u,x);if(wl(u,x)&&n(f,m,x,{lens:17,rail:32,hammer:Math.round(30-12*rr(u,x)/u.r)}[u.kind],u.kind==="rail"?u.angle:g,12,p,u.kind),u.kind==="rail"){let{wall:b}=su(f,u,u.angle,u.length+.01);b&&s(f,m,b,40)}if(u.kind==="hammer")for(let b of f.obstacles)b.hp>0&&rr(u,b)<u.r+b.r&&s(f,m,b,45)}i(f,u.kind,m,u,u.r,{angle:u.angle??m.angle,length:u.length})}}return{cast:l,punch:a,cut:h,step:d}}var qt=vt,au=60,Wr=["\u67AB\u5EAD","\u6708\u6E21","\u96EA\u89C1","\u5929\u9645"],lr=[["fire","\u624B\u91CC\u5251",.5],["slash","\u62D4\u5200",.64],["guard","\u5F39\u53CD",1.85],["dash","\u95EA\u6B65",1.55],["spell","\u5FCD\u672F",0],["ult","\u5965\u4E49",0],["recall","\u56DE\u5203",2.4]],ia=(i,e,t)=>Math.min(t,Math.max(e,i)),zt=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),jn=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),Al=i=>[Math.sin(i),Math.cos(i)],Es=(i,e,t)=>({x:i.x+Math.sin(e)*t,z:i.z+Math.cos(e)*t}),Eg=(i,e)=>Math.abs(Math.atan2(Math.sin(i-e),Math.cos(i-e))),Xr=i=>++i.serial,Od=Pd({event:Vt,hit:ar,smash:qr,idOf:Xr}),sa=Fd({event:Vt,zone:or,vec:Es,hit:ar,smash:qr,parry:El,idOf:Xr});function Bd(i=["ember","tide"],e=0){if(!Array.isArray(i)||i.length!==2||i.some(s=>typeof s!="string"||!Object.hasOwn(Kt,s))||!!_t[i[0]]!=!!_t[i[1]]||!Number.isInteger(e)||!Wr[e])throw Error("\u65E0\u6548\u7684\u6D41\u6D3E\u6216\u573A\u5730");let n=[[[4.6,3.15],[4.6,-3.15]],[[6,-2],[2.1,3.8],[.1,-.1]],[[7.6,3.4],[3,1.9],[3,-4.3]],[[5.7,2.8],[4.1,-3.45],[0,0]]][e].flatMap(([s,r])=>(s<1?[0]:[-1,1]).map(o=>({x:o*s,z:o*r,r:.89,hp:36,maxHp:36})));return{tick:0,serial:0,variant:e,obstacles:n,shots:[],marks:[],zones:[],events:[],pickup:null,result:null,actors:i.map((s,r)=>({kind:s,..._t[s]?{action:null,height:0}:{},seat:r,x:r?8.9:-8.9,z:r?-1:1,vx:0,vz:0,kx:0,kz:0,angle:r?-Math.PI/2:Math.PI/2,hp:Kt[s].hp,maxHp:Kt[s].hp,energy:18,volley:0,cd:Object.fromEntries(lr.map(([o])=>[o,0])),hit:0,dash:0,guard:0,attack:0,cast:0,stun:0,slow:0,lock:0,stats:{damage:0,parry:0,hit:0,cast:0,heal:0}}))}}function Vt(i,e,t,n=t,s=1,r={}){i.events.push({type:e,seat:t.seat,kind:t.kind,x:n.x,z:n.z,angle:t.angle,r:s,...r})}function Tl(i,e,t){let n=zt(i,e);if(n>=t)return;let s=n?jn(e,i):i.seat?-Math.PI/2:Math.PI/2;Object.assign(i,Es(e,s,t)),En(i,.48)}function lu(i,e,t){let n=Math.min(t,e.maxHp-e.hp);e.hp+=n,e.stats.heal+=n,Vt(i,"heal",e,e,1,{amount:n})}function ra(i,e){i.energy=Math.min(100,i.energy+e)}function qr(i,e,t,n){t.hp<=0||(t.hp=Math.max(0,t.hp-n),Vt(i,t.hp?"hit":"break",e,t,t.hp?.5:1.7))}function or(i,e,t,n,s,r){let o={id:Xr(i),kind:t,seat:e.seat,x:n.x,z:n.z,r:s,life:r,maxLife:r};if(En(o,0),t==="pool"||t==="fire"){let l=t==="pool"?"fire":"pool";if(i.zones.some(c=>c.life>0&&c.kind===l&&zt(c,o)<c.r+o.r*.7)){for(let c of i.zones)c.kind===l&&zt(c,o)<c.r+o.r*.7&&(c.life=0);if(Vt(i,"steam",e,o,2),t==="fire")return}}return i.zones.push(o),o}var Cg={ray:[21,.3,11,1.2],slug:[14,.52,12,.61],feather:[16,.24,10,1.55],steel:[16,.32,9,1.55],fire:[12,.65,19,1.35],wave:[13,.95,15,1.3],wind:[15,.49,10,1.35]},zd=new Set(["steel","ray","slug","feather"]);function na(i,e,t,n,s=!1){let[r,o,l,a]=Cg[t],[c,h]=Al(n);i.shots.push({id:Xr(i),seat:e.seat,kind:t,...Es(e,n,.42),vx:c*r,vz:h*r,r:o,damage:s?8:l,ripple:s,life:a,ricochet:t==="wind"?1:0})}function Rg(i,e,t){for(let c in e.cd)e.cd[c]=Math.max(0,e.cd[c]-qt);for(let c of["guard","hit","attack","cast","stun","dash","slow","lock","volley"])e[c]=Math.max(0,e[c]-qt);ra(e,qt*1.5);let n=t.x||0,s=t.z||0,r=Math.max(1,Math.hypot(n,s));!e.stun&&!e.dash&&(Number.isFinite(t.angle)&&!e.attack&&(e.angle=t.angle),t.dash&&!e.cd.dash&&(e.dash=.16,e.cd.dash=1.55,e.guard=0,e.lock=.16,e.dir=n||s?Math.atan2(n,s):e.angle,Vt(i,"dash",e,e,1,{angle:e.dir})));let o=Kt[e.kind].speed*(e.stun?.1:e.slow?.52:e.guard?.68:e.attack?.65:1),[l,a]=Al(e.dir??e.angle);e.vx=e.dash?l*21:n*o/r+e.kx,e.vz=e.dash?a*21:s*o/r+e.kz,e.kx*=.78,e.kz*=.78,e.x+=e.vx*qt,e.z+=e.vz*qt,En(e,.48)}function Ig(i,e,t,n){if(e.stun||e.dash||e.guard)return;let s=Kt[e.kind];if(t.guard&&!e.cd.guard&&!e.attack){e.guard=.32,e.rewarded=!1,e.guardStart=i.tick,e.cd.guard=1.85,Vt(i,"ward",e);return}if(!e.lock){if(t.ult&&e.energy>=100){e.energy=0,e.cast=.36,e.lock=.32;let r=Es(e,e.angle,ia(t.distance??zt(e,n),1,13));if(Vt(i,"ultimate",e,e,3),sa.cast(i,e,r,!0))return;if(e.kind==="ember"){let o=Xr(i);for(let l=-1;l<=1;l++){let a=or(i,e,"warning",Es(r,e.angle+Math.PI/2,3*l),2.45,.78+l*.14);a.castId=o}}else if(e.kind==="tide"){lu(i,e,8);for(let o=0;o<8;o++)na(i,e,"wave",e.angle+Math.PI*o/4,!0)}else or(i,e,"vortex",r,4.35,1.6)}else if(t.spell&&!e.cd.spell){if(e.cd.spell=s.cd,e.cast=.36,e.lock=.24,e.stats.cast++,Vt(i,"cast",e,e,1.5),sa.cast(i,e,Es(e,e.angle,ia(t.distance??zt(e,n),1,12)),!1))return;if(e.kind==="gale")for(let r of[-.27,0,.27])na(i,e,"wind",e.angle+r);else na(i,e,e.kind==="ember"?"fire":"wave",e.angle)}else if(t.slash&&!e.cd.slash)e.attack=.24,e.cd.slash=s.weapon?.cycle??.64,e.lock=.23,e.swing=!0,Vt(i,"slash",e,e,s.weapon?.reach??2.8);else if(t.fire&&!e.cd.fire){if(s.weapon?.shot==="feather"){let r=Es(e,e.angle,ia(t.distance??zt(e,n),2,15));for(let o of[-1,1]){let l=Es(e,e.angle+o*Math.PI/2,.66);En(l,.32),na(i,{...l,seat:e.seat},"feather",jn(l,r))}}else na(i,e,s.weapon?.shot??"steel",e.angle);e.cd.fire=s.weapon?.period??.5,e.cast=.2,e.lock=.115,Vt(i,"throw",e)}}}function ar(i,e,t,n,s,r,o,l){t.dash>0||(e.charms&&(n+=Rd(e,t)),o[t.seat]+=n,e.stats.damage+=n,e.kind==="forge"&&["punch","blade","slug"].includes(l)&&(e.heat=Math.min(2,(e.heat??0)+1)),e.stats.hit++,ra(e,n*.85),ra(t,n*.56),t.hit=.18,t.kx+=Math.sin(s)*r,t.kz+=Math.cos(s)*r,Vt(i,"hit",e,t,n>13?1.5:.85,{amount:n,target:t.seat,source:l}))}function El(i,e){i.actors[1-e.seat].kind==="flock"&&(i.actors[1-e.seat].featherUntil=0),!e.rewarded&&(e.rewarded=!0,e.stats.parry++,ra(e,18),e.cd.dash=0,Vt(i,"parry",e,e,1.7))}function Pg(i,e,t,n){if(!e.swing||e.attack>.17)return;e.swing=!1;let s=Kt[e.kind].weapon,r=c=>zt(e,c)<(s?.reach??2.9)&&Eg(e.angle,jn(e,c))<(s?.arc??1.35);sa.cut(i,e,r);let o=i.obstacles.filter(c=>c.hp>0&&r(c)),l=o.some(c=>zt(e,c)<zt(e,t)&&Math.abs(Math.sin(jn(e,t)-jn(e,c)))*zt(e,c)<c.r);for(let c of o)qr(i,e,c,23);if(!r(t)||l||t.dash)return;if(t.guard){El(i,t),e.stun=.35;return}let a=e.comboUntil>=i.tick;a&&(e.comboUntil=0,Vt(i,"echo",e,t,2.1)),ar(i,e,t,a?25:s?.strike??16,jn(e,t),a?17:s?.push??11,n,"blade")}function ru(i,e,t){e.kind==="fire"?(or(i,t,"fire",e,1.95,3.1),Vt(i,"blast",t,e,1.95)):e.kind==="wave"&&!e.ripple&&or(i,t,"pool",e,2.25,3.5)}function ou(i,e){if(e.returning||!zd.has(e.kind))return;let t=i.actors[e.seat].kind;if(t==="forge")return;let n=i.marks.filter(r=>r.seat===e.seat);n.length>=(t==="prism"?1:2)&&i.marks.splice(i.marks.indexOf(n[0]),1);let s={x:e.x-e.vx*qt,z:e.z-e.vz*qt};En(s,.35),i.marks.push({...s,seat:e.seat,life:4})}function cu(i,e){return e.cd.recall?!1:e.kind==="forge"?e.heat===2:e.kind==="prism"?!!Vd(i,e):i.marks.some(t=>t.seat===e.seat)}function Vd(i,e){let t=i.marks.find(s=>s.seat===e.seat);if(!t)return null;let n={x:t.x,z:t.z};En(n,.48);for(let s of i.obstacles)s.hp>0&&Tl(n,s,s.r+.48);return zt(n,i.actors[1-e.seat])<1.12?null:n}function Lg(i,e,t){let n=Kt[e.kind].weapon;if(n){if(e.stun||e.guard||e.dash||e.lock||!cu(i,e))return;let r=i.marks.filter(l=>l.seat===e.seat),o=i.actors[1-e.seat];if(e.kind==="prism")Vt(i,"shift",e,e,1.1),Object.assign(e,Vd(i,e)),e.kx=e.kz=0,Vt(i,"shift",e,e,1.1);else if(e.kind==="forge"){e.heat=0,Vt(i,"vent",e,e,3.9),zt(e,o)<3.9&&!o.dash&&(o.guard?El(i,o):ar(i,e,o,13,jn(e,o),18,t,"vent"));for(let l of i.obstacles)zt(e,l)<3.9&&qr(i,e,l,18)}else for(let[l,a]of r.entries()){let c=or(i,e,"nest",a,.85,.32+.22*l);c.angle=jn(a,o),c.damage=11}e.cd.recall=n.reload,e.lock=.14,e.cast=.24,i.marks=i.marks.filter(l=>l.seat!==e.seat),Vt(i,"recall",e);return}let s=i.marks.filter(r=>r.seat===e.seat);if(!(!s.length||e.stun||e.cd.recall)){i.marks=i.marks.filter(r=>r.seat!==e.seat),e.cd.recall=2.4;for(let r of s){let[o,l]=Al(jn(r,e));i.shots.push({id:Xr(i),seat:e.seat,kind:"steel",x:r.x,z:r.z,vx:o*20,vz:l*20,r:.36,damage:13,life:zt(r,e)/20+.02,returning:!0})}Vt(i,"recall",e)}}function Dg(i,e){for(let t of i.shots)t.x+=t.vx*qt,t.z+=t.vz*qt,t.life-=qt;for(let t of i.shots)if(!(t.life<=0||t.kind!=="wind"))for(let n of i.shots)n.seat===t.seat||n.life<=0||n.kind!=="wave"||zt(t,n)>t.r+n.r||(n.life=0,Vt(i,"steam",i.actors[t.seat],n,1.4));for(let t of i.shots)if(t.kind==="wave"&&t.life>0){for(let n of i.shots)n.seat===t.seat||n.life<=0||zt(t,n)>t.r+n.r||(n.kind==="fire"||n.kind==="steel")&&(n.life=0,Vt(i,"steam",i.actors[t.seat],n,1.4));for(let n of i.zones)n.kind==="fire"&&n.life>0&&zt(n,t)<n.r+t.r&&(n.life=0,Vt(i,"steam",i.actors[t.seat],n,n.r))}for(let t of i.shots){if(t.life<=0){t.life<0&&ou(i,t);continue}let n=i.actors[t.seat],s=i.actors[1-t.seat],r=Math.abs(t.x)>nn[0]-t.r,o=Math.abs(t.z)>nn[1]-t.r;if(r||o){if(t.ricochet){r&&(t.vx*=-1),o&&(t.vz*=-1),En(t,t.r),t.ricochet--;continue}ou(i,t),t.life=0,ru(i,t,n);continue}let l=i.obstacles.find(a=>a.hp>0&&zt(t,a)<a.r+t.r*.7);if(l){qr(i,n,l,t.damage),ou(i,t),t.life=0,ru(i,t,n);continue}if(zt(t,s)<.55+t.r&&!s.dash)if(s.guard){if(t.lastGuard&&t.lastGuard[s.seat]===s.guardStart){t.life=0;continue}t.lastGuard??=[],t.lastGuard[s.seat]=s.guardStart,El(i,s),t.seat=s.seat,t.returning=!1;let[a,c]=Al(jn(s,n)),h=Math.min(24,Math.hypot(t.vx,t.vz)*1.25);t.vx=a*h,t.vz=c*h,t.damage=Math.min(24,t.damage+3),t.life=1.5}else{if(!s.volley){let a=t.kind==="crane"&&n.kind==="flock"&&n.featherUntil>=i.tick;a&&(n.featherUntil=0,Vt(i,"plume",n,s,1.6)),t.kind==="feather"&&n.kind==="flock"&&(n.featherUntil=i.tick+90),ar(i,n,s,t.damage+(a?7:0),Math.atan2(t.vx,t.vz),t.kind==="wave"?10:4,e,t.kind),s.volley=.18}t.life=0,ru(i,t,n)}}i.shots=i.shots.filter(t=>t.life>0)}function Ug(i,e){for(let t of i.zones.slice()){if(t.life<=0)continue;t.life-=qt;let n=i.actors[t.seat],s=i.actors[1-t.seat];if(ta.has(t.kind)){sa.step(i,t,n,s,e);continue}let r=zt(t,s),o=jn(s,t);if(r<t.r&&!s.dash&&(t.kind==="fire"&&i.tick%15===0&&!s.burned&&(ar(i,n,s,3,0,0,e,"fire"),s.burned=!0),t.kind==="pool"&&(s.slow=.32),t.kind==="vortex"&&t.life>.38&&Math.round((t.maxLife-t.life)/qt)%20===1)){let l=Math.min(21,r*9);s.kx+=Math.sin(o+.24)*l,s.kz+=Math.cos(o+.24)*l}if(t.life<=0&&(t.kind==="warning"||t.kind==="vortex")){r<t.r&&!s.dash&&(t.kind==="vortex"||s.lastRain!==t.castId)&&(t.kind==="warning"&&(s.lastRain=t.castId),ar(i,n,s,t.kind==="warning"?28:Math.round(32-15*r/t.r),o+Math.PI,14,e,t.kind));for(let l of i.obstacles)zt(t,l)<l.r+t.r&&qr(i,n,l,40);Vt(i,"blast",n,t,t.r),t.kind==="warning"&&or(i,n,"fire",t,t.r,2.8)}}i.zones=i.zones.filter(t=>t.life>0)}function oa(i,e){if(i.result)return;i.tick++,i.events=[];let t=[0,0],[n,s]=i.actors;zt(n,s)>1e-6&&(i.approach=jn(n,s));let r=!!_t[n.kind];if(r){let o=zt(n,s);i.actors.forEach((l,a)=>Od.move(i,l,e[a],o))}else i.actors.forEach((o,l)=>Rg(i,o,e[l]));kd(i,n,s),r?(n.charms?.includes("tide")&&i.events.some(o=>o.type==="dash"&&o.seat===0)&&lu(i,n,18),Od.resolve(i,t),kd(i,n,s)):Ng(i,e,t),Fg(i,t,n,s)}function kd(i,e,t){if(e.height||t.height){for(let n of i.actors)if(!n.height)for(let s of i.obstacles)s.hp>0&&Tl(n,s,s.r+.48);return}for(let n=0;n<5;n++){for(let u of i.actors)for(let m of i.obstacles)m.hp>0&&Tl(u,m,m.r+.48);let s=zt(e,t);if(e.dash||t.dash||s>=1.12-1e-6)break;let r=s<1e-6?i.approach??Math.PI/2:jn(e,t),o={x:(e.x+t.x)/2,z:(e.z+t.z)/2},l=Math.sin(r)*.56,a=Math.cos(r)*.56,c=nn[0]-.48-Math.abs(l),h=nn[1]-.48-Math.abs(a),d=ia(o.x,-c,c),f=ia(o.z,-h,h);e.x=d-l,e.z=f-a,t.x=d+l,t.z=f+a}for(let n of i.actors)for(let s of i.obstacles)s.hp>0&&Tl(n,s,s.r+.48)}function Ng(i,e,t){let[n,s]=i.actors;i.marks=i.marks.filter(r=>(r.life-=qt)>0),i.actors.forEach((r,o)=>{e[o].recall&&Lg(i,r,t),Ig(i,r,e[o],i.actors[1-o])}),i.actors.forEach((r,o)=>{sa.punch(i,r,i.actors[1-o],t),Pg(i,r,i.actors[1-o],t)}),i.zones.some(r=>r.kind==="lens")&&(i.shots=i.shots.filter(r=>!zd.has(r.kind)||!i.zones.some(o=>o.kind==="lens"&&o.seat!==r.seat&&zt(r,o)<=o.r))),Dg(i,t),n.burned=s.burned=!1,Ug(i,t)}function Fg(i,e,t,n){if(i.tick%550===0&&(i.pickup={x:0,z:i.variant===1||i.variant===3?i.tick/550%2?3:-3:0}),i.pickup){let s=i.actors.map(r=>zt(r,i.pickup)<1.08);if(s[0]!==s[1]){let r=s[0]?t:n;lu(i,r,10),ra(r,20),i.pickup=null}}for(let s=0;s<2;s++){let r=i.actors[s];r.hp=Math.max(0,r.hp-e[s]),r.hp||Vt(i,"ko",r,r,2.4)}if(!t.hp||!n.hp||i.tick>=au/qt){let s=t.hp*n.maxHp-n.hp*t.maxHp;i.result={winner:s===0?null:s>0?0:1,reason:t.hp*n.hp?"time":"ko"}}}function Gd(i,e,t,n){let[s,r]=i.actors;if(s.kind!=="breaker"||r.kind!=="duelist")return null;let[o,l,a,c]=t,h=Qe(s,r),d=r.action,f=ze(r),u=d&&d.age<d.wind&&Fn(r,d,f,s)&&!vn(i,r,s);return s.stun?{text:"\u521A\u88AB\u67B6\u53CD \xB7 \u770B\u89C1\u62A4\u5708\u5148\u505C\u624B"}:u&&f.shape==="line"?As(s)?{text:"\u7A81\u523A\u80FD\u5BF9\u7A7A \xB7 \u6307\u5411\u4FA7\u9762\u6309"+c+"\u95EA\u5F00"}:{text:"\u79BB\u5F00\u76F4\u7EBF \xB7 "+(n?"\u53F3\u952E\u70B9\u5411\u4E24\u4FA7":"\u6A2A\u5411\u8D70\u4F4D")+"\uFF0C\u522B\u76F4\u7740\u8DF3"}:s.action?s.height?{text:"\u843D\u5730\u540E\u522B\u6025\u7740\u8865\u5200 \xB7 \u5148\u770B\u5251\u58EB\u662F\u5426\u67B6\u53CD"}:s.action.age<s.action.wind?{text:ze(s).name+"\u8D77\u624B\u4E2D \xB7 \u65B9\u5411\u5DF2\u56FA\u5B9A"}:{text:As(s)?"\u6536\u62DB\u53EF\u4EE5\u95EA\u73B0 \xB7 \u6307\u5411\u5B89\u5168\u5904\u518D\u6309"+c:"\u6536\u62DB\u65F6\u7EE7\u7EED\u8D70\u4F4D"}:r.guard?!s.cd.spell&&h<=ze(s,"spell").reach&&!vn(i,s,r)?{key:"spell",text:"\u62A4\u5708\u80FD\u53CD\u6A2A\u626B \xB7 \u5BF9\u51C6\u5251\u58EB\u6309"+a+"\u88C2\u5730"}:s.cd.slash?{text:"\u5BF9\u65B9\u6B63\u5728\u67B6\u53CD \xB7 \u7B49\u62A4\u5708\u6D88\u5931\u518D\u6325\u5251"}:{key:"slash",text:"\u8DF3\u5288\u4E0D\u6015\u67B6\u53CD \xB7 \u7784\u51C6\u843D\u70B9\u6309"+l}:vn(i,s,r)?!s.cd.slash&&h<ze(s,"slash").range+1?{key:"slash",text:"\u63A9\u4F53\u6321\u4F4F\u6A2A\u626B \xB7 \u6307\u5411\u53E6\u4E00\u4FA7\u6309"+l+"\u8D8A\u8FC7"}:{text:"\u63A9\u4F53\u6321\u4F4F\u53BB\u8DEF \xB7 "+(n?"\u53F3\u952E\u70B9\u5230\u67F1\u5B50\u4FA7\u9762":"\u4ECE\u4FA7\u9762\u9760\u8FD1")}:u&&f.shape==="arc"&&!s.cd.slash&&d.wind-d.age>=6?{key:"slash",text:"\u5FEB\u65A9\u53EA\u6253\u5730\u9762 \xB7 \u6307\u5411\u4FA7\u540E\u65B9\u6309"+l+"\u8D77\u8DF3"}:h>ze(s,"slash").range+1?{text:n?"\u53F3\u952E\u70B9\u5730\u9760\u8FD1 \xB7 \u51C6\u661F\u653E\u5728\u60F3\u843D\u811A\u7684\u7A7A\u5730":l==="K"?"WASD \u516B\u5411\u9760\u8FD1 \xB7 \u65B9\u5411\u952E\u63A7\u5236\u671D\u5411":"\u63A8\u52A8\u6447\u6746\u9760\u8FD1\uFF0C\u70B9\u5730\u9009\u62E9\u843D\u70B9"}:h>ze(s,"fire").reach?s.cd.slash?{text:"\u5411\u4FA7\u9762\u9760\u8FD1 \xB7 \u4FDD\u6301\u5728\u6A2A\u626B\u5916\u6CBF"}:{key:"slash",text:l==="K"?"\u9762\u5411\u5251\u58EB \xB7 \u6309\u4F4F\u65B9\u5411\u6309 K \u8FDC\u8DF3\uFF0C\u505C\u6B65\u6309 K \u8FD1\u8DF3":"\u7784\u51C6\u5BF9\u624B\u811A\u8FB9 \xB7 "+l+"\u8DF3\u5288\uFF0C\u843D\u5730\u518D\u8FFD\u51FB"}:s.cd.fire?{text:"\u62C9\u5F00\u5230\u6A2A\u626B\u5916\u6CBF \xB7 \u4FDD\u7559\u95EA\u73B0\u8EB2\u7A81\u523A"}:Fn(s,e,ze(s,"fire"),r)?h>ze(r,"fire").reach?{key:"fire",text:"\u73B0\u5728\u4F60\u591F\u5F97\u5230\u4ED6 \xB7 \u6309"+o+"\u6A2A\u626B\u540E\u9000\u5F00"}:{key:"fire",text:"\u8D34\u8EAB\u5BB9\u6613\u5403\u5FEB\u65A9 \xB7 "+o+"\u6A2A\u626B\u540E\u62C9\u5F00"}:{key:"fire",text:"\u6A2A\u626B\u6CA1\u5BF9\u51C6 \xB7 \u8BA9\u6247\u9762\u76D6\u4F4F\u5251\u58EB"}}function Hd(i){let e=i.events.find(s=>s.type==="hit"&&s.seat===1&&s.target===0&&s.amount);if(!e)return null;let t=ze(i.actors[1]),n={riposte:"\u666E\u653B\u88AB\u67B6\u53CD\u3002\u770B\u89C1\u62A4\u5708\u5148\u505C\u624B\uFF0C\u6216\u6539\u7528\u5730\u9762\u6280\u3002",line:t?.shove?"\u76FE\u51B2\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u95EA\uFF0C\u522B\u80CC\u9760\u5899\u3002":"\u7A81\u523A\u547D\u4E2D\u3002\u5411\u4FA7\u9762\u8D70\u51FA\u76F4\u7EBF\uFF0C\u817E\u7A7A\u4E5F\u4F1A\u88AB\u523A\u4E2D\u3002",bolt:"\u98DE\u5F39\u547D\u4E2D\u3002\u79BB\u5F00\u5C04\u7EBF\u6216\u7ED5\u5230\u63A9\u4F53\u540E\u3002",circle:"\u65A5\u73AF\u547D\u4E2D\u3002\u5148\u9A97\u51FA\u65A5\u73AF\u518D\u8DF3\u8FDB\u8FD1\u8EAB\u8303\u56F4\u3002",jump:"\u843D\u5730\u9707\u6CE2\u547D\u4E2D\u3002\u63D0\u524D\u79BB\u5F00\u843D\u70B9\u5708\u3002",target:"\u843D\u661F\u547D\u4E2D\u3002\u51FA\u5708\u3001\u95EA\u73B0\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002",arc:t?.ground?"\u88C2\u5730\u547D\u4E2D\u3002\u5730\u9762\u6280\u4E0D\u80FD\u67B6\u53CD\uFF0C\u4FA7\u79FB\u79BB\u5F00\u6247\u9762\u3002":t?.back?"\u80CC\u523A\u547D\u4E2D\u3002\u7559\u5FC3\u7A7F\u5F71\u7684\u843D\u70B9\uFF0C\u56DE\u8EAB\u9632\u5B88\u3002":"\u8FD1\u6218\u547D\u4E2D\u3002\u9000\u5230\u6247\u9762\u5916\uFF0C\u8D81\u5BF9\u65B9\u6536\u62DB\u53CD\u6253\u3002"}[e.source]??"\u63D0\u524D\u89C2\u5BDF\u51FA\u624B\u65B9\u5411\uFF0C\u907F\u5F00\u653B\u51FB\u8303\u56F4\u3002";return{tick:i.tick,damage:e.amount,tip:n}}function Wd(i,e,t){let n=Math.max(0,t.tick-125),s=structuredClone(i);for(let r=0;r<n;r++)oa(s,e[r]);return{state:s,bot:n?structuredClone(e[n-1][1]):null,start:n,until:Math.min(e.length,t.tick+25)}}function Og({kinds:i,variant:e,mode:t,seed:n,level:s,levels:r}){let o=t==="watch";return{mode:t,level:s,...r?{levels:r}:{},controllers:[o?"rule":"human",t==="local"?"human":"rule"],state:{...Bd(i,e),seed:n??crypto.getRandomValues(new Uint32Array(1))[0],seat:o?null:0}}}async function Xd(i){return Og(i)}var hr=.48,Cl=.015,hu=16,kg=.045,cr=Object.freeze({x:0,z:0});function qd(i){let e=i.height?0:iu(i,1);return(_t[i.kind]?.speed??6.55)*vt*e}function Yr(i){let e={x:i.x,z:i.z};return En(e,hr),e}function uu(i,e,t){let n=e.x-i.x,s=e.z-i.z,r=n*n+s*s;if(!r)return!1;let o=Math.min(1,Math.max(0,((t.x-i.x)*n+(t.z-i.z)*s)/r)),l=i.x+o*n-t.x,a=i.z+o*s-t.z;return l*l+a*a<(t.r+hr-1e-7)**2}function Zr(i,e,t){return!t.some(n=>uu(i,e,n))}function Bg(i,e,t){let n=Yr(e),s=t.find(l=>Qe(l,n)<l.r+hr+Cl);if(!s)return n;let r=dt(i,n),o=jo(i,r,s,s.r+hr+Cl);return Number.isFinite(o)?Yr(yn(i,r,o)):Yr(yn(s,dt(s,i),s.r+hr+Cl))}function zg(i){let e=i.flatMap(n=>{let s=(n.r+hr+Cl)/Math.cos(Math.PI/hu);return Array.from({length:hu},(r,o)=>Yr(yn(n,o*2*Math.PI/hu,s)))}).filter(n=>i.every(s=>Qe(n,s)>=s.r+hr)),t=e.map(()=>[]);for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){if(!Zr(e[n],e[s],i))continue;let r=Qe(e[n],e[s]);t[n].push([s,r]),t[s].push([n,r])}return{nodes:e,edges:t}}function Vg(i,e,t,n){let{nodes:s,edges:r}=n,o=s.map(()=>!1),l=s.map(u=>Zr(u,e,t)),a=s.map(u=>Qe(u,e)),c=s.map(u=>Zr(i,u,t)?Qe(i,u):1/0),h=s.map(()=>-1),d=-1;for(let u=0;u<s.length;u++){let m=-1,x=1/0;for(let p=0;p<s.length;p++)o[p]||c[p]+a[p]>=x||(m=p,x=c[p]+a[p]);if(m<0)break;if(l[m]){d=m;break}o[m]=!0;for(let[p,g]of r[m]){let b=c[m]+g;b>=c[p]||(c[p]=b,h[p]=m)}}if(d<0)return[];let f=[e];for(let u=d;u!==-1;u=h[u])f.push(s[u]);return f.reverse()}function Rl(){let i=null,e=null,t=null,n=0,s=[],r=null;function o(){i=e=t=null,n=0}function l(c){!Number.isFinite(c?.x)||!Number.isFinite(c?.z)||i&&Qe(i,c)<.025||(i={x:c.x,z:c.z},e=null,n=0)}function a(c,h){if(!i)return cr;let d=c.obstacles.filter(v=>v.hp>0);(d.length!==s.length||d.some((v,S)=>v.x!==s[S].x||v.z!==s[S].z||v.r!==s[S].r))&&(s=d.map(({x:v,z:S,r:y})=>({x:v,z:S,r:y})),r=null,e=null);let u=t&&Qe(t.position,h)>.28,m=qd(h);if(!m)return cr;if(t&&(n=(h.x-t.position.x)*t.axes.x+(h.z-t.position.z)*t.axes.z>=.003||u?0:n+1,n>=36))return o(),cr;if(!e||u||!Zr(h,e.path[0],s)){let v=Bg(h,i,s);Zr(h,v,s)?e={goal:v,path:[v]}:(r??=zg(s),e={goal:v,path:Vg(h,v,s,r)})}let{goal:x,path:p}=e;if(!p.length||Qe(h,x)<=kg)return o(),cr;for(;p.length>1&&Zr(h,p[1],s);)p.shift();let g=p[0],b=Math.max(Qe(h,g),m),T={x:(g.x-h.x)/b,z:(g.z-h.z)/b};return t={position:{x:h.x,z:h.z},axes:T},T}return{set:l,clear:o,step:a,destination:()=>e?{...e.goal}:null,route:()=>e?.path.map(c=>({...c}))??[]}}function Yd(i,e,t){let n=Math.hypot(t.x,t.z),s=qd(e);if(!n||!s)return t;let r=s/Math.max(1,n),o={x:e.x+t.x*r,z:e.z+t.z*r},l=Yr(o);for(let d of i.obstacles){if(d.hp<=0||!uu(e,l,d))continue;let f=e.x-d.x,u=e.z-d.z,m=f*f+u*u;if(!m)return cr;let x=l.x-e.x,p=l.z-e.z,g=Math.min(0,(x*f+p*u)/m);l=Yr({x:l.x-g*f,z:l.z-g*u})}if(l.x===o.x&&l.z===o.z)return t;if(i.obstacles.some(d=>d.hp>0&&uu(e,l,d)))return cr;let a={x:(l.x-e.x)/r,z:(l.z-e.z)/r},c=Math.sin(e.angle),h=Math.cos(e.angle);return t.x*c+t.z*h<-1e-7&&a.x*c+a.z*h>1e-7?cr:a}var fu=[{name:"Level 4",period:16,directions:4,samples:1,lead:0,error:.26,read:.32},{name:"Level 5",period:10,directions:8,samples:2,lead:.45,error:.12,read:.7},{name:"Level 6",period:6,directions:12,samples:3,lead:.76,error:.045,read:.95}],la=fu.length,Qn=[...fu,{name:"Level 1",warning:30,pause:50,stride:16,pace:.72,cadence:3},{name:"Level 2",warning:16,pause:16,powerDelay:4,flank:.48,stride:14,pace:.84,cadence:3},{name:"Level 3",warning:7,pause:6,powerDelay:2,stride:12,pace:.94,cadence:2,flank:.95,technique:!0}],Il=[3,4,5,0,1,2],Zd={balanced:[1,.32,1],rush:[.76,.08,.8],kite:[1.23,.67,1],counter:[1.04,.38,1.22]},$r=(i,e,t)=>{let n=Math.imul(i^Math.imul(e+1,2654435761)^Math.imul(t+1,2246822519),2146121005);return n=Math.imul(n^n>>>16,2221713035),((n^n>>>16)>>>0)/4294967296},aa=i=>i.shape==="guard"||i.shape==="shield";function $d(i,e,t){let n=ze(t),s=t.action,r=null;n&&s.age<n.wind&&!aa(n)&&!["cross","bolt"].includes(n.shape)&&Fn(t,s,n,e,.12)&&(s.target||!vn(i,t,e))&&(r={left:n.wind-s.age,area:n.ground||n.shape==="circle",low:!n.air,from:s.target??t});for(let o of i.shots){if(o.seat===e.seat)continue;let l=Math.atan2(o.vx,o.vz),a=sr(i,o,l,o.remaining,o.r,o.pierce,o.passed,e);if(a.end?.actor==null)continue;let c=a.length/(Math.hypot(o.vx,o.vz)*vt);(!r||c<r.left)&&(r={left:c,area:!1,low:!1,from:o})}return r}function Gg(i,e,t){let n=Math.min(.66,e*vt)*t,s={x:i.x+i.vx*n,z:i.z+i.vz*n};return En(s,.48),s}function Hg(i,e,t,n,s,r,o){let l=ze(e,"fire"),c=(l.shape==="bolt"?8.2:l.reach*.72)*s[0],h=dt(e,t),d=_t[e.kind].speed*n.period*vt,f=-1/0,u;for(let m=0;m<n.directions;m++){let x=h+2*Math.PI*m/n.directions,p=Nn(i,e,x,d),g=Qe(p,t),b=-Math.abs(g-c)+s[1]*Math.sin(x-h)*r*d;b-=2.5*(d-Qe(p,e)),i.pickup&&e.hp<e.maxHp-9&&Qe(i.pickup,e)<4&&(b-=.82*Qe(p,i.pickup)),o&&o.area&&(b+=1.9*Qe(p,o.from)),Jn(t,dt(t,e))&&(b-=Jn(t,dt(t,p))?.62:0),b>f&&(u={x:Math.sin(x),z:Math.cos(x)},f=b)}return u}function Wg(i,e,t,n,s,r,o,l,a,c){let h=l&&l.left<=n.wind+2,d=n.retreat||n.shape==="jump",f=h&&l.low&&d&&l.left>Cn&&l.left<=n.wind;if(aa(n))return l&&!l.area&&l.left<=n.wind?76:-1;if(n.shape==="cross"){let S=Qe(s.landing,t);return vn(i,e,t)||S>3.1||c<1.5||!h&&c<=3.1&&(!t.action||e.cd.spell>.36)?-1:(e.cd.spell?10:26)+(t.action?13:0)+(h?12:0)}if(n.back&&ki(t,e)&&c<n.reach)return 58;if(n.shape==="circle"&&t.height&&t.action.wind-t.action.age>n.wind&&c<n.reach+1)return 70;if(n.shove&&ze(t)?.ground&&t.action.wind-t.action.age>n.wind&&c<n.reach)return 55;let u=n.shape==="bolt",m=n.retreat?s.landing:e,x=u?Qo(i,m,r,n):null,p=!u&&!s.target&&vn(i,e,t),g=!n.ground&&n.shape!=="circle";if(a&&g&&(t.guard>n.wind*vt||Jn(t,dt(t,e))&&t.action.wind-t.action.age>n.wind))return-2;let b=t.height&&t.action.wind-t.action.age>n.wind&&!n.air,T=0;for(let S of o)if(u){let y=S.x-m.x,A=S.z-m.z,_=y*Math.sin(r)+A*Math.cos(r);_>=0&&_<x.length+.74&&Math.abs(y*Math.cos(r)-A*Math.sin(r))<1.15&&T++}else!p&&!b&&Fn(e,s,n,S,.09)&&T++;let v=T/o.length;return f?83:n.retreat&&c<4.3&&Qe(m,e)>1.4?32:v?n.damage*(.48+.52*v)+(n.shove&&Qe(t,Nn(i,t,dt(e,t),n.shove))<n.shove-.03?10:0)-(n.retreat&&c>4.3?9:0):n.travel&&c>n.reach&&c<n.reach+2.7&&!p?5:u&&x.wall&&c<=n.reach?4:p&&c<=n.reach?3:-1}function Xg(i,e,t,n="balanced",s){let r=i.actors[e],o=i.actors[1-e],l=fu[t],a=Zd[n];if(!l||!a||!_t[r.kind])throw Error("\u65E0\u6548\u7684\u804C\u4E1A\u3001\u6253\u6CD5\u6216\u6863\u4F4D");let c=Math.floor(i.tick/l.period),h=i.seed??0,d=Qe(r,o),f=dt(r,o),u=$r(h,c,e),m=($r(h^8713,c,e)*2-1)*l.error,x=$r(h,Math.floor(i.tick/49),e)<.5?-1:1,p=$d(i,r,o),g=u<Math.min(1,l.read*a[2])?p:null,b=Hg(i,r,o,l,a,x,g),T=0,v=null,S=Kn(r),y=Math.min(l.period,9),A=r.action?r.action.wind+r.action.recovery-r.action.age:0,_=ze(r,"fire");for(let E of $n){let I=ze(r,E),L=I.wind+(I.shape==="bolt"?d/((I.speed??15)*vt):0),B=[];for(let X=0;X<l.samples;X++)B.push(Gg(o,L,l.lead*(X+1)/l.samples));let W=B.at(-1),U=(aa(I)&&g?dt(r,g.from):I.shape==="cross"?f:dt(r,W))+m,G=Qe(r,W),Z=ts(i,r,I,E,U,G),V;if(E==="dash"?V=g&&g.left<=l.period+3?62:d>5.3&&d<4.4+_.reach&&_.shape!=="bolt"&&(ze(o,"fire").shape==="bolt"||n==="rush")?6:-1:V=Wg(i,r,o,I,Z,U,B,g,t,d),s&&s.options++,!(r.stun>y*vt||r.dash>y*vt||r.cd[E]>y*vt)&&!(r.action&&A>y&&(E==="dash"?!As(r):E!==S))&&!(S==="slash"&&!g&&d>4.3)&&V>T&&(T=V,v={...b,angle:U,distance:G,[E]:!0},E==="dash"&&!g&&(v.x=Math.sin(f),v.z=Math.cos(f)),E==="dash"&&g)){let X=dt(g.from,r)+x*.78;v.x=Math.sin(X),v.z=Math.cos(X)}}return s&&(s.decisions++,s.options++,s.projections+=l.samples*4,s.headings+=l.directions),v??{...b,angle:f+m,distance:d}}function qg(i,e,t,n,s){let r=i.actors[e],o=i.actors[1-e],{warning:l,pause:a,stride:c}=s,h=n?.count??0,d=ze(r,"fire"),f=ze(r,"slash"),u=Math.max(0,d.damage-13)*(s.powerDelay??0),m=s.technique&&!r.action&&!r.stun&&!r.cd.slash;if(n?.prepare){if(i.tick<n.strikeTick)return n;let{angle:y,distance:A,prepare:_}=n,E=ze(r,_);return{angle:y,distance:A,[_]:!0,count:h+1,restUntil:i.tick+E.wind+E.recovery+a+u+Math.floor(12*$r(i.seed??0,h,e))}}if(m&&aa(f)&&i.tick%16===0){let y=$d(i,r,o);if(y&&!y.area&&y.left<=f.wind&&$r(i.seed??0,i.tick,e)<.62)return{angle:dt(r,y.from),slash:!0,count:h,restUntil:i.tick+f.wind+f.recovery+a}}if(i.tick<n?.restUntil){let y={count:h,angle:n.angle,restUntil:n.restUntil};if(s.flank&&!r.action&&!r.stun&&(s.technique||h%2===0)){let A=$r(i.seed??0,h,e)<.5?1:-1;y.x=Math.cos(y.angle)*A*s.flank,y.z=-Math.sin(y.angle)*A*s.flank}return y}if(i.tick<n?.walkUntil)return n;let x=Qe(r,o),p=dt(r,o),b=(d.shape==="bolt"?6:Math.min(2.2,d.reach*.88))*Math.min(1.1,Zd[t][0]);if(m&&h>=1&&x<5&&!aa(f))return{angle:p,distance:x,slash:!0,count:h,restUntil:i.tick+f.wind+f.recovery+a};let T=ze(r,"spell"),v=s.technique&&!h&&x<=Math.min(8,T.range??T.reach)&&!vn(i,r,o);if(x>b&&!v){let y=p;if(Gr(i,r,p,x,.48)<x-.001){let _=Rl();_.set(o);let E=_.step(i,r);(E.x||E.z)&&(y=Math.atan2(E.x,E.z))}let A=Math.min(s.pace,(x-b+.2)/(_t[r.kind].speed*c*vt));return{count:h,angle:y,x:A*Math.sin(y),z:A*Math.cos(y),walkUntil:i.tick+c}}if(i.tick<50||r.stun||r.action)return{count:h,angle:p};let S=(v||(h+1)%s.cadence===0)&&!r.cd.spell?"spell":"fire";return{count:h,angle:p,distance:x,prepare:S,strikeTick:i.tick+l}}function Jd(i,e,t,n="balanced",s,r){if(Qn[t]?.warning)return qg(i,e,n,s,Qn[t]);let o=i.actors[e],l=i.actors[1-e];if(!s||i.tick%Qn[t].period===0){let u=Xg(i,e,t,n,r);return{...u,bearingOffset:u.angle-dt(o,l),rangeOffset:u.distance-Qe(o,l)}}let{x:a,z:c,bearingOffset:h,rangeOffset:d}=s,f={x:a,z:c,bearingOffset:h,rangeOffset:d,angle:dt(o,l)+h,distance:Math.max(0,Qe(o,l)+d)};return i.tick%Qn[t].period<9?{...s,...f}:f}function Kd(i,e,t=!1,n=["J","K","L","\u7A7A\u683C"]){let[s,r]=i.actors,o=ze(r),l=r.action,a=l?l.wind-l.age:0,c=ze(s,"slash"),h=ze(s,"spell"),d=t?c.name:n[1],f=t?h.name:n[2];if(s.stun)return"";if(e==="block"&&Kn(s)==="spell")return"\u5DF2\u683C\u6321 \xB7 \u73B0\u5728\u6309 "+f+" \u53CD\u51B2";if(e==="flank"&&l&&o.shape==="shield"&&a>0){if(s.action?.key==="spell")return"";if(s.action?.key==="slash"&&s.action.age<s.action.wind)return!t&&d==="K"?"\u7A7F\u5F71\u4E2D \xB7 \u53CD\u65B9\u5411 + L \u80CC\u523A":"\u7A7F\u5F71\u4E2D \xB7 \u91CD\u65B0\u6307\u5411\u5BF9\u624B";if(ki(r,s)&&Qe(r,s)<=h.reach&&!s.cd.spell)return"\u5DF2\u7ECF\u7ED5\u80CC \xB7 \u63A5 "+f;if(!s.cd.slash&&!vn(i,s,r))return!t&&d==="K"?"\u9762\u5411\u5BF9\u624B \xB7 \u505C\u6B65\u6309 K \u7A7F\u5230\u80CC\u540E":"\u6307\u5411\u5BF9\u624B\u80CC\u540E \xB7 \u6309 "+d+" \u7A7F\u5230\u80CC\u540E"}if(!l||a<=0)return"";if(e==="block"&&o.pierce&&!s.cd.slash)return"\u6B63\u9762\u8FCE\u7BAD \xB7 \u6309 "+d+" \u4E3E\u76FE";if(!Fn(r,l,o,s))return"";if(e==="jump"){if(s.action?.key==="slash")return s.action.wind-s.action.age<=a?"\u8FD9\u6B21\u8DF3\u65E9\u4E86 \xB7 \u4F1A\u5148\u843D\u5730":s.action.age+a<Cn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u8FD8\u6CA1\u79BB\u5730":"\u4FDD\u6301\u817E\u7A7A \xB7 \u7B49\u843D\u661F\u843D\u4E0B";if(s.cd.slash||s.action)return"";if(a>c.wind)return"\u5148\u7B49\u4E00\u7B49 \xB7 \u843D\u661F\u8FD8\u5728\u84C4\u529B";if(a>Cn)return"\u73B0\u5728\u6309 "+d+" \xB7 \u8DF3\u8FC7\u843D\u661F"}return e==="flash"&&!s.cd.dash&&!s.action?"\u6307\u5411\u5708\u5916\u7A7A\u5730 \xB7 \u6309"+(t?"\u95EA\u73B0":"\u7A7A\u683C")+"\u51FA\u5708":e==="parry"&&!s.cd.slash&&!s.action&&a<=c.wind?"\u73B0\u5728\u6309 "+d+" \xB7 \u67B6\u53CD\u7A81\u523A":""}function jd(i,e,t){let[n]=i.actors;if(!e.find(l=>l.type==="hit"&&l.target===0&&l.amount))return"";let r=ze(n,"slash"),o=n.cd.slash?r.cooldown-Math.round(n.cd.slash/vt):null;return t==="jump"?o!==null&&o<Cn?"\u8D77\u8DF3\u665A\u4E86 \xB7 \u79BB\u5730\u9700\u8981 "+(Cn*vt).toFixed(2)+" \u79D2":o!==null&&o>=r.wind?"\u8DF3\u65E9\u4E86 \xB7 \u843D\u661F\u524D\u5DF2\u7740\u5730":"\u843D\u661F\u547D\u4E2D \xB7 \u91D1\u5708\u5C55\u5F00\u4E00\u534A\u65F6\u6309\u8DF3\u5288":t==="parry"?o!==null&&o>=r.wind?"\u67B6\u53CD\u592A\u65E9 \xB7 \u9632\u5FA1\u5DF2\u7ED3\u675F":"\u7A81\u523A\u547D\u4E2D \xB7 \u770B\u5230\u76F4\u7EBF\u518D\u67B6\u53CD":t==="flash"?n.cd.dash?"\u95EA\u73B0\u540E\u4ECD\u5728\u5708\u5185 \xB7 \u6362\u4E2A\u65B9\u5411\u907F\u5F00\u63A9\u4F53":"\u843D\u661F\u547D\u4E2D \xB7 \u8BD5\u7740\u5411\u5708\u5916\u95EA\u73B0":t==="block"?o!==null&&o>=r.wind?"\u4E3E\u76FE\u8FC7\u65E9 \xB7 \u7BAD\u5230\u65F6\u5DF2\u6536\u76FE":n.action?.key==="slash"?"\u7BAD\u4ECE\u4FA7\u540E\u65B9\u6253\u5165 \xB7 \u9762\u5411\u5C04\u624B\u4E3E\u76FE":"\u6CA1\u63A5\u4F4F\u7BAD \xB7 \u7B49\u7EFF\u7EBF\u51FA\u73B0\u518D\u4E3E\u76FE":""}var du={duelist:["#81e9d3","M4 20 19 5m-3 0h3v3M6 13l5 5m-6-2-2 2 3 3 2-2"],breaker:["#ffab7f","m4 20 7-7m-4 0 4 4m-1-5L17 4l3 3-7 8z"],arcanist:["#dec0ff","M12 3l2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"],ranger:["#c9e787","M5 4c10 1 14 5 15 15M5 4l15 15m-15 1L18 7m-5 0h5v5"],shade:["#ff9db6","M4 7c5-3 11-3 16 0-1 7-4 11-8 13-4-2-7-6-8-13zm3 4 3 1m7-1-3 1"],warden:["#a4cbff","M12 3 20 6v6c0 4-3 7-8 9-5-2-8-5-8-9V6zm0 5v8m-4-4h8"]},Qd={duelist:{fire:["\u8D34\u8EAB\u671D\u524D\u5FEB\u65A9\u3002","\u8EAB\u524D\u7684\u77ED\u6247\u9762\u5F88\u5FEB\u4EAE\u8D77\u3002","\u9000\u5230\u6247\u9762\u5916\uFF0C\u6216\u5728\u8FD1\u8EAB\u65F6\u7528\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u67B6\u4F4F\u5200\u5251\u548C\u98DE\u5F39\u3002","\u5251\u58EB\u5468\u8EAB\u4EAE\u8D77\u67B6\u53CD\u7279\u6548\u3002","\u7B49\u67B6\u53CD\u7ED3\u675F\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u5148\u5224\u5B9A\u524D\u65B9\u76F4\u7EBF\uFF0C\u518D\u5411\u524D\u51B2\u3002\u4E5F\u80FD\u51FB\u4E2D\u7A7A\u4E2D\u7684\u5BF9\u624B\u3002","\u76F4\u7EBF\u7A84\u9053\u4EAE\u8D77\uFF0C\u5251\u58EB\u9501\u5B9A\u65B9\u5411\u3002","\u6A2A\u79FB\u79BB\u5F00\u7A84\u9053\u3002\u6B63\u9762\u5E94\u5BF9\u53EF\u4E3E\u76FE\u6216\u67B6\u53CD\u3002"]},breaker:{fire:["\u6A2A\u5411\u6325\u5251\uFF0C\u626B\u8FC7\u9762\u524D\u7684\u4E00\u5927\u7247\u3002","\u524D\u65B9\u5F20\u5F00\u5BBD\u6247\u9762\u3002","\u5F80\u540E\u9000\uFF0C\u8D34\u8EAB\u65F6\u53EF\u4EE5\u7ED5\u80CC\u3002\u8D77\u8DF3\u6216\u67B6\u53CD\u4E5F\u80FD\u907F\u5F00\u3002"],slash:["\u9501\u5B9A\u843D\u70B9\uFF0C\u8DF3\u8FC7\u53BB\u7838\u4E2D\u5708\u5185\u4ECD\u5728\u5730\u4E0A\u7684\u5BF9\u624B\u3002","\u5730\u4E0A\u4EAE\u8D77\u91D1\u5708\uFF0C\u5927\u5251\u58EB\u968F\u540E\u817E\u7A7A\u3002","\u5148\u79BB\u5F00\u91D1\u5708\u3002\u5BF9\u624B\u817E\u7A7A\u540E\uFF0C\u53EF\u7528\u65A5\u73AF\u51FB\u843D\u3002"],spell:["\u84C4\u529B\u540E\u6253\u51FA\u91D1\u8272\u6247\u9762\u3002\u53EA\u6253\u5730\u9762\uFF0C\u53EF\u7A7F\u8FC7\u683C\u6321\u3002","\u91D1\u8272\u6247\u9762\u7684\u4EAE\u8FB9\u5411\u5916\u5C55\u5F00\u3002","\u79BB\u5F00\u6247\u9762\u6216\u5728\u5224\u5B9A\u65F6\u817E\u7A7A\u3002\u8D34\u8EAB\u53EF\u7ED5\u5230\u80CC\u540E\u3002"]},arcanist:{fire:["\u6CBF\u7784\u51C6\u65B9\u5411\u53D1\u5C04\u661F\u5F39\uFF0C\u80FD\u6253\u5230\u7A7A\u4E2D\u3002","\u5148\u51FA\u73B0\u7EC6\u957F\u9884\u8B66\u7EBF\uFF0C\u518D\u98DE\u51FA\u4E00\u9897\u661F\u5F39\u3002","\u6A2A\u79FB\u6216\u501F\u63A9\u4F53\u62E6\u4F4F\u661F\u5F39\uFF0C\u67B6\u53CD\u53EF\u628A\u5B83\u5F39\u56DE\u3002"],slash:["\u4EE5\u81EA\u5DF1\u4E3A\u4E2D\u5FC3\u8FF8\u53D1\u5706\u73AF\uFF0C\u63A8\u5F00\u5730\u9762\u654C\u4EBA\u5E76\u51FB\u843D\u7A7A\u4E2D\u654C\u4EBA\u3002","\u6CD5\u5E08\u811A\u8FB9\u4EAE\u8D77\u4E00\u5708\u5149\u3002","\u62C9\u5F00\u8DDD\u79BB\uFF0C\u6216\u5728\u5706\u73AF\u6269\u5F00\u65F6\u95EA\u73B0\u3002\u4E3E\u76FE\u548C\u67B6\u53CD\u90FD\u6321\u4E0D\u4F4F\u3002"],spell:["\u8D77\u624B\u9501\u5B9A\u5730\u9762\uFF0C\u843D\u661F\u8D8A\u8FC7\u63A9\u4F53\u7838\u4E2D\u5708\u5185\u3002","\u91D1\u5708\u51FA\u73B0\u5728\u5730\u4E0A\uFF0C\u76EF\u4F4F\u843D\u70B9\u3002","\u8D76\u5728\u843D\u661F\u524D\u51FA\u5708\u3002\u6765\u4E0D\u53CA\u8D70\u65F6\u7528\u95EA\u73B0\uFF0C\u4E5F\u53EF\u8DF3\u8D77\u6765\u907F\u5F00\u5224\u5B9A\u3002"]},ranger:{fire:["\u5FEB\u901F\u53D1\u5C04\u76F4\u7EBF\u8F7B\u7BAD\uFF0C\u80FD\u6253\u7A7A\u4E2D\u3002","\u6709\u77ED\u6682\u76F4\u7EBF\u9884\u8B66\uFF0C\u968F\u540E\u51FA\u7BAD\u3002","\u6A2A\u79FB\uFF0C\u6216\u8BA9\u63A9\u4F53\u6321\u5728\u4F60\u548C\u5F13\u7BAD\u624B\u4E4B\u95F4\u3002"],slash:["\u5411\u540E\u8DF3\uFF0C\u843D\u5730\u65F6\u671D\u539F\u7784\u51C6\u65B9\u5411\u5C04\u7BAD\u3002","\u540E\u65B9\u51FA\u73B0\u865A\u7EBF\u548C\u843D\u70B9\u5708\u3002","\u79BB\u5F00\u539F\u5148\u7684\u5C04\u7EBF\u3002\u53EF\u4EE5\u7528\u65A5\u73AF\u51FB\u843D\u6B63\u5728\u540E\u8DC3\u7684\u5F13\u7BAD\u624B\u3002"],spell:["\u957F\u8DDD\u79BB\u5C04\u51FB\uFF0C\u7BAD\u53EF\u7A7F\u8FC7\u4E00\u5C42\u63A9\u4F53\u3002","\u51FA\u73B0\u8F83\u957F\u7684\u7EFF\u8272\u76F4\u7EBF\u9884\u8B66\u3002","\u6A2A\u79FB\u79BB\u7EBF\u3002\u53EA\u6709\u4E00\u5C42\u63A9\u4F53\u65F6\uFF0C\u4ECD\u9700\u8981\u8EB2\u7BAD\u6216\u7528\u6B63\u9762\u4E3E\u76FE\u3001\u67B6\u53CD\u3002"]},shade:{fire:["\u8FC5\u901F\u524A\u8FC7\u8EAB\u524D\u4E00\u5C0F\u7247\u6247\u9762\u3002","\u8D34\u8EAB\u65F6\u7559\u5FC3\u523A\u5BA2\u9762\u524D\u7684\u77ED\u6247\u9762\u3002","\u7528\u8EAB\u4F4D\u4FDD\u6301\u8DDD\u79BB\u3002\u8FD1\u8EAB\u4E5F\u53EF\u4EE5\u67B6\u53CD\u3002"],slash:["\u7A7F\u5230\u6307\u5B9A\u7684\u843D\u70B9\uFF0C\u81EA\u5DF1\u7784\u51C6\u4E0B\u4E00\u51FB\u3002","\u7EA2\u8272\u843D\u70B9\u5708\u548C\u865A\u7EBF\u6807\u51FA\u7A7F\u5F71\u53BB\u5411\u3002","\u8C03\u6574\u671D\u5411\uFF0C\u522B\u5728\u843D\u70B9\u9644\u8FD1\u7A7A\u6325\u3002\u7A7F\u5F71\u9014\u4E2D\u4ECD\u53EF\u53D7\u4F24\u3002"],spell:["\u8FD1\u8EAB\u51FA\u624B\u3002\u8D77\u624B\u65F6\u4FBF\u5728\u654C\u4EBA\u80CC\u540E\u4E14\u591F\u8FD1\uFF0C\u6216\u547D\u4E2D\u65F6\u5728\u80CC\u540E\uFF0C\u90FD\u6709\u989D\u5916\u4F24\u5BB3\u3002","\u80CC\u523A\u5DF2\u7ECF\u5BF9\u51C6\u80CC\u8EAB\u65F6\uFF0C\u6247\u9762\u4F1A\u6CDB\u7EA2\u3002","\u9762\u5BF9\u523A\u5BA2\u5E76\u79BB\u5F00\u6247\u9762\uFF0C\u6216\u5728\u547D\u4E2D\u65F6\u67B6\u53CD\u3002"]},warden:{fire:["\u5411\u524D\u6325\u9524\uFF0C\u6253\u4E2D\u6247\u9762\u5185\u7684\u5BF9\u624B\u3002","\u76FE\u536B\u8EAB\u524D\u51FA\u73B0\u6247\u9762\u3002","\u5411\u540E\u9000\u6216\u6A2A\u79FB\u7ED5\u80CC\u3002\u5200\u5251\u548C\u9524\u51FB\u90FD\u53EF\u88AB\u67B6\u53CD\u3002"],slash:["\u6309\u4E0B\u9A6C\u4E0A\u4E3E\u76FE\uFF0C\u62B5\u6321\u6B63\u9762\u5200\u5251\u548C\u98DE\u5F39\u3002","\u6B63\u9762\u4EAE\u8D77\u84DD\u8272\u76FE\u5F27\uFF0C\u6321\u4F4F\u4E4B\u540E\u76FE\u5F27\u53D8\u4EAE\u3002","\u7ED5\u5230\u76FE\u540E\uFF0C\u6216\u7528\u91D1\u8272\u7EB9\u8DEF\u7684\u5730\u9762\u6280\u548C\u65A5\u73AF\u3002"],spell:["\u6CBF\u76F4\u9053\u51B2\u950B\uFF0C\u628A\u547D\u4E2D\u7684\u654C\u4EBA\u5F80\u524D\u63A8\u3002","\u76FE\u536B\u524D\u65B9\u51FA\u73B0\u76F4\u9053\uFF0C\u6B64\u65F6\u76FE\u4E0D\u518D\u683C\u6321\u3002","\u6A2A\u79FB\u51FA\u76F4\u9053\uFF0C\u9009\u79BB\u5899\u8FDC\u7684\u4E00\u4FA7\u3002\u84C4\u529B\u4E2D\u7684\u5730\u9762\u6280\u4F1A\u88AB\u76FE\u51B2\u6253\u65AD\u3002"]},dash:["\u671D\u9009\u5B9A\u65B9\u5411\u95EA\u73B0\u3002\u952E\u76D8\u505C\u6B65\u65F6\u6CBF\u6700\u540E\u671D\u5411\u3002","\u77AC\u79FB\u65F6\u539F\u5730\u7559\u4E0B\u95EA\u73B0\u75D5\u8FF9\u3002","\u7B49\u5BF9\u624B\u73B0\u8EAB\u3001\u95EA\u907F\u7ED3\u675F\u518D\u51FA\u62DB\uFF0C\u6216\u9884\u5224\u5176\u843D\u811A\u70B9\u3002"]},Yg=.5,is=i=>(i*vt).toFixed(2)+" \u79D2",On=i=>Number(i.toFixed(2))+" \u7C73",mu=i=>Math.round(2*i*180/Math.PI)+"\xB0",t0=(i,e,t)=>Math.max(e,Math.min(t,i)),pu=["J","K","L","\u7A7A\u683C"];function Zg(i){let{shape:e,wind:t,recovery:n}=i,s=e==="shield"||e==="guard",r=e==="flash",o=e==="bolt",l=i.speed||15,a=o?Math.ceil((i.reach-An)/(l*vt)):0,c=t+n,h=Math.max(c,o?t+a:0);return{defense:s,flash:r,bolt:o,speed:l,flight:a,end:h,lock:c}}function $g(i,e){let[,t,n,s]=e;if(i.near&&t==="K")return"\u505C\u6B65\u6CBF\u671D\u5411\u65BD\u653E "+On(i.near)+"\uFF0C\u6309\u4F4F\u65B9\u5411\u65BD\u653E "+On(i.range??i.reach)+"\u3002"+(i.shape==="cross"?"\u7A7F\u8FC7\u5BF9\u624B\u540E\u6309\u53CD\u65B9\u5411 + L \u80CC\u523A\u3002":i.shape==="jump"?"\u8D77\u624B 0.10 \u79D2\u540E\u817E\u7A7A\u3002":"\u8D77\u624B\u65F6\u786E\u5B9A\u843D\u70B9\u3002");switch(i.shape){case"guard":return`\u8FD1\u8EAB\u67B6\u53CD\u81EA\u52A8\u56DE\u51FB ${i.damage} \u70B9\u3002\u5F39\u56DE\u98DE\u5F39\u8FFD\u52A0 7 \u70B9\u3002\u67B6\u53CD\u6210\u529F\u53EF\u9A6C\u4E0A\u7528\u4EFB\u610F\u5DF2\u5C31\u7EEA\u7684\u62DB\u5F0F\u3002`;case"shield":return`\u6321\u4F4F\u540E\u53EF\u4EE5\u7528 ${n} \u63A5\u76FE\u51B2\uFF0C\u683C\u6321\u671F\u95F4\u548C\u6536\u62DB\u671F\u95F4\u90FD\u80FD\u63A5\u3002\u76FE\u53EA\u4FDD\u62A4\u6B63\u9762 ${mu(i.arc)}\u3002`;case"flash":return"\u95EA\u73B0\u671F\u95F4\u514D\u4F24\uFF0C\u5899\u548C\u63A9\u4F53\u4F1A\u622A\u77ED\u4F4D\u79FB\u3002\u51FA\u62DB\u5224\u5B9A\u5B8C\u6210\u540E\uFF0C\u53EF\u7528\u95EA\u73B0\u53D6\u6D88\u5269\u4F59\u6536\u62DB\u3002";case"target":return"\u8D77\u624B 0.18 \u79D2\u540E\u79FB\u52A8\u52A0\u5FEB\uFF0C\u843D\u661F\u4ECD\u4F1A\u6253\u5411\u539F\u5148\u9501\u5B9A\u7684\u843D\u70B9\u3002";case"jump":return`\u8D77\u624B ${is(Cn)} \u65F6\u817E\u7A7A\uFF0C\u76F4\u5230\u843D\u5730\u3002\u7A7A\u4E2D\u80FD\u8EB2\u8FC7\u5730\u9762\u6280\u548C\u4E00\u822C\u6325\u780D\uFF0C\u4ECD\u53EF\u80FD\u88AB\u98DE\u5F39\u3001\u7A81\u523A\u6216\u65A5\u73AF\u51FB\u4E2D\u3002`;case"circle":return"\u51FB\u843D\u7A7A\u4E2D\u7684\u5BF9\u624B\u65F6\u8FFD\u52A0 8 \u70B9\u4F24\u5BB3\uFF0C\u5E76\u6253\u65AD\u5BF9\u65B9\u5F53\u524D\u62DB\u5F0F\u3002";case"cross":return`\u628A\u5149\u6807\u653E\u5230\u5BF9\u624B\u8EAB\u540E\uFF0C\u7A7F\u8FC7\u53BB\u540E\u91CD\u65B0\u7784\u51C6\uFF0C\u63A5 ${n} \u80CC\u523A\u3002\u5899\u548C\u63A9\u4F53\u4F1A\u6321\u4F4F\u7A7F\u5F71\u3002`;case"bolt":return i.pierce?`\u7A7F\u7B2C\u4E00\u5C42\u63A9\u4F53\u540E\u5C11\u6253 9 \u70B9\uFF0C\u7B2C\u4E8C\u5C42\u4F1A\u62E6\u7BAD\u3002\u524D ${is(i.wind/2)} \u53EF\u7528 ${t} \u8DC3\u5C04\u64A4\u62DB\uFF0C\u4E24\u62DB\u90FD\u8FDB\u51B7\u5374\u3002`:i.retreat?`\u6700\u591A\u540E\u8DC3 ${On(i.retreat)}\u3002\u817E\u7A7A\u53EF\u8D8A\u8FC7\u5730\u9762\u6280\uFF0C\u843D\u5730\u624D\u4F1A\u51FA\u7BAD\u3002`:"\u98DE\u5F39\u53EF\u88AB\u5251\u58EB\u5F39\u56DE\uFF0C\u4E5F\u80FD\u88AB\u76FE\u536B\u6B63\u9762\u6321\u4F4F\u3002";default:return i.back?"\u80CC\u540E\u6307\u76EE\u6807\u671D\u5411\u7684\u53CD\u65B9\u5411\uFF0C\u4E24\u4FA7\u5404 60\xB0\u3002\u6B63\u9762\u547D\u4E2D\u4ECD\u6709\u57FA\u7840\u4F24\u5BB3\u3002":i.shove?`\u6700\u591A\u63A8\u5F00\u654C\u4EBA ${On(i.shove)}\u3002\u628A\u654C\u4EBA\u649E\u5230\u5899\u6216\u63A9\u4F53\u65F6\u8FFD\u52A0 ${i.wall} \u70B9\u4F24\u5BB3\u3002`:i.ground?"\u5730\u9762\u6280\u53EF\u8D8A\u8FC7\u76FE\u548C\u67B6\u53CD\uFF0C\u817E\u7A7A\u548C\u95EA\u73B0\u53EF\u907F\u5F00\u3002":`\u6765\u4E0D\u53CA\u8D70\u51FA\u8303\u56F4\u65F6\uFF0C\u53EF\u4EE5\u7528 ${s} \u95EA\u73B0\u3002\u4E5F\u53EF\u4EE5\u63D0\u524D\u62C9\u5F00\u8DDD\u79BB\u3002`}}function Jg(i){let{shape:e,reach:t}=i;switch(e){case"guard":return["\u5468\u8EAB\u67B6\u53CD","\u8FD1\u8EAB\u56DE\u51FB "+On(t)];case"shield":return["\u6B63\u9762 "+mu(i.arc)];case"target":case"jump":return["\u843D\u70B9\u6700\u8FDC "+On(i.range),"\u5224\u5B9A\u534A\u5F84 "+On(t)];case"arc":return["\u5224\u5B9A\u534A\u5F84 "+On(t),"\u6247\u9762 "+mu(i.arc)];case"line":return["\u5224\u5B9A\u957F "+On(t),"\u5224\u5B9A\u5BBD "+On(2*i.width),"\u4F4D\u79FB\u6700\u591A "+On(i.travel)];case"circle":return["\u5224\u5B9A\u534A\u5F84 "+On(t)];case"bolt":return["\u5F39\u5FC3\u6700\u8FDC "+On(t),"\u5224\u5B9A\u5BBD "+On(2*di),(i.speed||15)+" \u7C73/\u79D2"];default:return["\u4F4D\u79FB\u6700\u591A "+On(t)]}}function Kg(i){return i.shape==="shield"||i.shape==="cross"||i.shape==="flash"?["\u2014","\u65E0\u76F4\u63A5\u4F24\u5BB3"]:i.shape==="guard"?[i.damage,"\u8FD1\u8EAB\u56DE\u51FB"]:i.wall?[i.damage+" / "+(i.damage+i.wall),"\u547D\u4E2D / \u649E\u5899"]:i.back?[i.damage+" / "+(i.damage+i.back),"\u6B63\u9762 / \u80CC\u540E"]:i.pierce?[i.damage+" / "+(i.damage-9),"\u547D\u4E2D / \u7A7F\u63A9\u4F53"]:i.shape==="circle"?[i.damage+" / "+(i.damage+8),"\u547D\u4E2D / \u51FB\u843D"]:[i.damage,"\u4F24\u5BB3"]}function e0(i,e){let t=i*Math.cos(e),n=i*Math.sin(e);return`M0 0 L${t} ${-n} A${i} ${i} 0 ${e>Math.PI/2?1:0} 1 ${t} ${n} Z`}var Jr=(i,e,t,n)=>`<circle cx="${i}" cy="${e}" r="${t}" class="${n}" />`,ca=(i,e)=>`<line x1="${i}" x2="${e}" y1="0" y2="0" class="gb-route"/>${Jr(e,0,.34,"gb-waypoint")}`,jg=()=>'<circle r="7" class="gb-pawn-halo"/><path d="M8 0 -4-5 -2 0 -4 5Z" class="gb-pawn"/>',Qg=(i,e,t)=>`<g transform="translate(${i} ${e})"><g class="gb-example ${t?"gb-in":"gb-out"}">
    <circle r="7"/><path d="${t?"m-3 0 2 2 4-4":"m-2.5-2.5 5 5m0-5-5 5"}"/>
  </g></g>`;function e1(i){let{shape:e,reach:t,range:n,arc:s,retreat:r,travel:o,ground:l,pierce:a,width:c}=i,h=0,d=t,f=3.35,u="",m="",x="",p=[];switch(e){case"arc":u=`<path d="${e0(t,s)}" class="gb-area"/>`,f=Math.max(f,t+.65),p=[[t*.62,.42],[t*.5,t*Math.sin(s)+.48]];break;case"line":u=`<rect x="0" y="${-c}" width="${t}" height="${2*c}" class="gb-area"/>`,m=ca(.4,o),p=[[t*.77,c*.38],[t*.77,c+.68]];break;case"bolt":{let g=-(r??0);u=`<rect x="${g+An-di}" y="${-di}" width="${t-An+2*di}"
        height="${2*di}" rx="${di}" class="gb-area"/>`,r&&(m=ca(0,g)),a&&(x=Jr(6,0,1.05,"gb-cover")+'<path d="M5.45 .45l.76-.63m-.24 .63 .66-.89" class="gb-axis"/>'),p=[[g+t*.64,di*.3],[g+t*.64,1.78]],h=g,d=g+t;break}case"circle":u=Jr(0,0,t,"gb-area"),h=-t,f=t+1.24,p=[[t*.65,.55],[t*.6,-(t+.15)]];break;case"target":case"jump":u=Jr(n,0,t,"gb-area"),m=ca(0,n),p=[[n+t*.36,.48],[n+t*.36,t+.57]],d=n+t,f=Math.max(f,t+1.4);break;case"guard":u=Jr(0,0,t,"gb-area"),h=-t,f=t+1.15,p=[[t*.52,.43],[t+.62,.5]];break;case"shield":{let g=t+.9;u=`<path d="${e0(g,s)}" class="gb-area"/>`,d=g+.9,p=[[g*.73,.1],[-1.4,-1.5]];break}case"cross":m=ca(0,t),x=Jr(t-i.beyond,0,.42,"gb-dummy");break;case"flash":m=ca(0,t);break}return{start:h,end:d,vertical:f,area:u,movement:m,landmark:x,sample:p,ground:l}}function t1(i,e){let{start:t,end:n,vertical:s,area:r,movement:o,landmark:l,sample:a,ground:c}=e1(i),h=Math.max(1.7,(n-t)*.115),d=Math.min(516/(n-t+h*2),209/(2*s)),f=280-(t+n)*d/2,u=d<22?5:1,m=126;e.innerHTML=`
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
      ${a.map(([x,p],g)=>Qg(x,p,g===0)).join("")}
    </g>
    <g class="gb-ruler-labels" aria-hidden="true">
      <path d="M24 230v8m0-4h${d*u}m0-4v8" class="gb-ruler"/>
      <text x="24" y="223" class="gb-distance">${u} \u7C73</text>
      <path d="M472 234h62m-7-4 7 4-7 4" class="gb-ruler"/>
      <text x="472" y="223" class="gb-distance">\u7784\u51C6\u65B9\u5411</text>
    </g>
    <circle cx="${f}" cy="${m}" r="4.5" class="gb-origin"/>
    <g class="gb-caster">${jg()}</g>
    <g class="gb-shot">
      <path d="M-21 0H0" class="gb-trail"/>
      <circle r="4.5"/>
    </g>`;for(let x of e.querySelectorAll(".gb-example"))x.setAttribute("transform",`scale(${1/d})`);return{scale:d,shift:f,origin:m,zone:e.querySelector(".gb-area-group"),caster:e.querySelector(".gb-caster"),shot:e.querySelector(".gb-shot")}}function n1(i,e,t){let{shape:n,wind:s,reach:r,range:o,travel:l,retreat:a,recovery:c}=i,{defense:h,flash:d,bolt:f,flight:u,speed:m,lock:x}=e,p=(n==="jump"||a)&&t>=Cn&&t<s,g=t0((t-Cn+1)/Math.max(1,s-Cn+1),0,1),b=f&&t>=s&&t<s+u,T=0;d&&(T=r),a&&(T=-a*g),n==="jump"&&(T=o*g),n==="cross"&&t>=s&&(T=r),l&&t>=s&&(T=l);let v=t>=x?"\u52A8\u4F5C\u7ED3\u675F":"\u6536\u62DB",S=v;return h?S=t<s?n==="shield"?"\u4E3E\u76FE\u751F\u6548":"\u67B6\u53CD\u751F\u6548":v:d?S=t<c?"\u95EA\u73B0\u514D\u4F24":"\u95EA\u73B0\u7ED3\u675F":p?S="\u817E\u7A7A":t<s?S="\u8D77\u624B":b?S=t===s?"\u53D1\u5C04":"\u98DE\u5F39\u5728\u9014":t===s&&(S=n==="cross"?"\u7A7F\u5F71\u5230\u8FBE":"\u653B\u51FB\u5224\u5B9A"),{x:T,airborne:p,turn:!1,projectile:b,shot:T+Math.min(r,An+(1+t-s)*m*vt),active:h?t<s:d?t<c:f?b:t===s,after:h?t>=s:t>s&&!b,label:S}}function i1(i){return i.shape==="guard"?"\u5708\u5185\u67B6\u53CD\u53EF\u56DE\u51FB \xB7 \u5708\u5916\u4ECD\u53EF\u6321\u62DB":i.shape==="shield"?"\u793A\u610F\u6B63\u9762\u683C\u6321\u89D2\u5EA6 \xB7 \u4FA7\u540E\u65B9\u9732\u7A7A":i.shape==="cross"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5706\u70B9\u4E3A\u793A\u4F8B\u5BF9\u624B":i.shape==="flash"?"\u865A\u7EBF\u4E3A\u672A\u53D7\u963B\u7684\u4F4D\u79FB \xB7 \u5B9E\u70B9\u4E3A\u8D77\u6B65\u4F4D\u7F6E":"\u4FEF\u89C6\u793A\u610F \xB7 \u2713 \u8303\u56F4\u5185 \xB7 \xD7 \u8303\u56F4\u5916"}var Pl;function n0(){if(Pl)return Pl;let i=document.createElement("dialog");i.className="guild-book",i.setAttribute("aria-labelledby","gb-title"),i.innerHTML=`
    <div class="gb-shell">
      <div class="gb-header">
        <h2 id="gb-title">\u804C\u4E1A\u62DB\u5F0F</h2>
        <button type="button" class="gb-close" aria-label="\u5173\u95ED\u804C\u4E1A\u62DB\u5F0F">
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>
        </button>
      </div>
      <div class="gb-classes" role="tablist" aria-label="\u804C\u4E1A">
        ${Object.entries(_t).map(([y,A])=>`
          <button type="button" data-kind="${y}" id="gb-kind-${y}" role="tab" aria-controls="gb-profession" style="--gb-kind:${du[y][0]}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${du[y][1]}"/></svg>
            <span>${A.name}</span>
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
    </div>`,document.body.append(i);let e=y=>i.querySelector(y),t=e(".gb-play"),n=e("input"),s=e(".gb-classes"),r=e(".gb-skills"),o,l,a,c,h,d=pu,f=0,u=0,m=0,x=0,p=!1;function g(y){f=t0(y,0,c.end),n.value=f;let A=n1(a,c,f);e(".gb-figure-state").textContent=A.label,e(".gb-counter").textContent=is(f),n.setAttribute("aria-valuetext",is(f)+"\uFF0C"+A.label),h.zone.classList.toggle("gb-active",A.active),h.zone.classList.toggle("gb-after",A.after),h.caster.classList.toggle("gb-airborne",!!A.airborne),h.caster.setAttribute("transform",`translate(${h.shift+A.x*h.scale} ${h.origin})${A.turn?" rotate(180)":""}`),h.shot.classList.toggle("gb-flying",A.projectile),h.shot.setAttribute("transform",`translate(${h.shift+A.shot*h.scale} ${h.origin})`)}function b(){cancelAnimationFrame(u),u=0,t.textContent=f>=c?.end?"\u21BB \u91CD\u64AD":"\u25B6 \u6162\u653E"}function T(y){if(!i.open){b();return}m||(m=y);let A=x+Math.floor((y-m)*Yg/(vt*1e3));if(A>c.end){b();return}A!==f&&g(A),u=requestAnimationFrame(T)}function v(y,A,_){b(),o=Object.hasOwn(_t,y)?y:"duelist",l=$n.includes(A)?A:"spell",a=_t[o].skills[l],c=Zg(a),i.style.setProperty("--gb-accent",du[o][0]);for(let V of s.children){let X=V.dataset.kind===o;V.setAttribute("aria-selected",String(X)),V.tabIndex=X?0:-1}if(e("#gb-profession").setAttribute("aria-labelledby","gb-kind-"+o),r.childElementCount===0)for(let V of $n){let X=document.createElement("button");X.type="button",X.id="gb-skill-"+V,X.dataset.key=V,X.setAttribute("role","tab"),X.setAttribute("aria-controls","gb-detail"),X.innerHTML="<kbd></kbd><span></span>",r.append(X)}for(let[V,X]of[...r.children].entries()){let te=$n[V]===l;X.setAttribute("aria-selected",String(te)),X.tabIndex=te?0:-1,X.firstElementChild.textContent=d[V],X.lastElementChild.textContent=_t[o].skills[$n[V]].name}e("#gb-detail").setAttribute("aria-labelledby","gb-skill-"+l),e(".gb-name kbd").textContent=d[$n.indexOf(l)],e(".gb-name h3").textContent=a.name;let[E,I,L]=l==="dash"?Qd.dash:Qd[o][l];e(".gb-intent").textContent=E,e(".gb-tell p").textContent=I,e(".gb-answer p").textContent=L,e(".gb-interactions").textContent=$g(a,d),e(".gb-figure-legend").textContent=i1(a),e(".gb-measures").innerHTML=Jg(a).map(V=>`<span>${V}</span>`).join("");let B=c.defense?[is(a.wind),"\u7ACB\u5373\u751F\u6548"]:c.flash?[is(a.recovery),"\u7ACB\u5373\u514D\u4F24"]:[is(a.wind),c.bolt?"\u6309\u4E0B\u5230\u51FA\u5F39":"\u6309\u4E0B\u5230\u5224\u5B9A"],W=[Kg(a),B,[is(a.cooldown),"\u51B7\u5374"]];c.flash||W.splice(2,0,[is(a.recovery),"\u6536\u62DB"]),e(".gb-stats").innerHTML=W.map(([V,X])=>`<div><strong>${V}</strong><span>${X}</span></div>`).join(""),h=t1(a,e(".gb-map")),n.max=c.end;let U=100*a.wind/c.end,G=100*a.recovery/c.end,Z=c.flash?[100,0,0]:[U,G,Math.max(0,100-U-G)];e(".gb-segments").style.gridTemplateColumns=Z.map(V=>V+"%").join(" "),e(".gb-segments").innerHTML=`<i class="${c.defense||c.flash?"gb-window":"gb-wind"}"></i><i class="gb-recovery"></i><i class="gb-flight"></i>`,p=!0,g(a.wind&&!c.defense?a.wind:0),b(),_&&e(_)?.focus()}function S(y,A,_){y.addEventListener("click",E=>{let I=E.target.closest(A);I&&_(I)}),y.addEventListener("keydown",E=>{let I={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1,Home:0,End:0};if(!Object.hasOwn(I,E.key))return;let L=[...y.querySelectorAll(A)],B=L.indexOf(E.target);if(B<0)return;E.preventDefault();let W=(B+I[E.key]+L.length)%L.length;_(L[E.key==="Home"?0:E.key==="End"?L.length-1:W])})}return S(s,"[data-kind]",y=>v(y.dataset.kind,l,"#"+y.id)),S(r,"[data-key]",y=>v(o,y.dataset.key,"#"+y.id)),e(".gb-close").onclick=()=>i.close(),t.onclick=()=>{if(u){b();return}(f>=c.end||p)&&g(0),p=!1,t.textContent="\u2161 \u6682\u505C",x=f,m=0,u=requestAnimationFrame(T)},n.oninput=()=>{p=!1,g(Number(n.value)),b()},i.addEventListener("keydown",y=>y.stopPropagation()),i.addEventListener("keyup",y=>y.stopPropagation()),i.addEventListener("cancel",b),i.addEventListener("close",b),Pl={open(y,A="spell",_=pu){d=pu.map((E,I)=>_?.[I]||E),v(y,A),i.open||i.showModal(),i.scrollTop=0,e("#gb-kind-"+o).focus({preventScroll:!0})}},Pl}var ur=i=>(i*vt).toFixed(2)+"s",Kr=i=>i.shape==="guard"||i.shape==="shield",i0=i=>i.shape==="bolt"?"\u53D1\u5C04":i.shape==="cross"?"\u6362\u4F4D":i.shape==="jump"?"\u843D\u5730":"\u751F\u6548";function s0(i){if(i.stun)return{label:"\u786C\u76F4",time:i.stun.toFixed(2)+"s",state:"stun",fraction:0};if(i.dash)return{label:"\u95EA\u73B0 \xB7 \u907F\u4F24",time:i.dash.toFixed(2)+"s",state:"active",fraction:i.dash/(ze(i,"dash").recovery*vt)};let e=i.action,t=ze(i);if(!t)return null;let n=e.wind-e.age,s=Kn(i);return n===0&&!Kr(t)?{label:t.name+" \xB7 "+i0(t),state:"active",time:"\u6B64\u523B",fraction:1}:n<=0?s==="spell"?{label:"\u53EF\u63A5\u76FE\u51B2",time:ur(n+e.recovery),state:"chain",fraction:(n+e.recovery)/e.recovery}:{label:As(i)?"\u6536\u62DB \xB7 \u53EF\u95EA\u73B0":"\u6536\u62DB",time:ur(n+e.recovery),state:"recover",fraction:(n+e.recovery)/e.recovery}:Kr(t)?{label:s==="spell"?"\u683C\u6321 \xB7 \u53EF\u63A5\u76FE\u51B2":t.name+" \xB7 \u9632\u5FA1\u4E2D",time:ur(n),state:s?"chain":"active",fraction:n/e.wind}:{label:t.name+" \xB7 "+(s?"\u53EF\u64A4\u62DB":i.height?"\u817E\u7A7A":i0(t)),time:ur(n),state:s?"chain":"wind",fraction:e.age/e.wind}}function ha(i,e,t,n,s=!0){let r=i.actors[1-e.seat],o=ze(e,t),l=s?n?.angle??e.angle:e.action.angle,a=s?ts(i,e,o,t,l,n?.distance??o.reach,!0):e.action,c=o.retreat?a.landing:e,h=a.target??c,d={q:a,m:o,center:h,origin:c,preview:s,length:o.reach,landing:a.landing};if(o.shape==="flash"){let f=l;d.landing=Nn(i,e,f,o.reach),d.note="\u79FB\u52A8 "+Qe(e,d.landing).toFixed(1)+" \u7C73 \xB7 \u907F\u4F24 "+ur(o.recovery)}else if(o.shape==="cross")d.note="\u843D\u70B9 "+Qe(e,a.landing).toFixed(1)+" \u7C73 \xB7 \u9014\u4E2D\u53EF\u88AB\u547D\u4E2D";else if(o.shape==="bolt"){let f=Qo(i,c,l,o),u=Qo(i,c,l,o,r);d.length=f.length,d.pierce=f.penetrated,d.wall=f.end?.cover!=null,d.inZone=u.end?.actor===r.seat;let m=Math.max(0,a.wind-a.age)+u.steps;d.note=d.inZone?(u.penetrated?"\u7A7F\u900F\u540E ":"\u9884\u8BA1 ")+ur(m)+" \u89E6\u53CA\u76EE\u6807":d.wall?"\u63A9\u4F53\u622A\u65AD":"\u504F\u79BB\u76EE\u6807"}else if(Kr(o))d.note=o.shape==="guard"?"\u67B6\u53CD \xB7 \u8FD1\u8EAB\u8FD8\u51FB\u5708":"\u6B63\u9762\u9632\u5FA1 \xB7 \u84DD\u5F27\u5916\u4E0D\u683C\u6321";else{let f=Fn(e,a,o,r),u=f&&!a.target&&vn(i,e,r);d.inZone=f&&!u,d.note=u?"\u63A9\u4F53\u963B\u6321":f?o.back&&ki(r,e)?"\u80CC\u8EAB \xB7 \u53EF\u8FFD\u52A0\u4F24\u5BB3":"\u76EE\u6807\u5728\u8303\u56F4\u5185":Qe(h,r)>o.reach?"\u8D85\u51FA\u8303\u56F4":"\u504F\u79BB\u65B9\u5411",o.shape==="jump"&&!d.inZone&&(d.note="\u7A7A\u5730\u843D\u70B9 "+Qe(e,a.target).toFixed(1)+" \u7C73"),o.travel&&(d.landing=Nn(i,e,l,o.travel),d.inZone&&o.shove&&(d.pushed=Nn(i,r,dt(e,r),o.shove),d.slam=Qe(r,d.pushed)<o.shove-.025,d.landing=Nn(i,e,l,Math.min(o.travel,Math.max(0,Qe(e,d.pushed)-1.12))),d.slam&&(d.note="\u9884\u8BA1\u649E\u5899 \xB7 \u8FFD\u52A0 "+o.wall)))}return d.inZone&&(r.height&&!o.air&&(d.note="\u5BF9\u624B\u817E\u7A7A"),!o.ground&&o.shape!=="circle"&&Jn(r,dt(r,c))&&(d.note="\u6B63\u9762\u6709\u76FE")),d}function Dl(i,e,t,n,s,r=!0){let[o,l]=e(t.x,.06,t.z),[a,c]=e(n.x,.06,n.z);i.save(),i.strokeStyle=s,i.lineWidth=2.8,r&&i.setLineDash([9,7]),i.beginPath(),i.moveTo(o,l),i.lineTo(a,c),i.stroke(),i.setLineDash([]),i.translate(a,c),i.rotate(Math.atan2(c-l,a-o)),i.beginPath(),i.moveTo(-12,-6),i.lineTo(0,0),i.lineTo(-12,6),i.stroke(),i.restore()}function s1(i,e,t,n,s){let r=n.reach+(n.width??0);if(!e.obstacles.some(l=>l.hp&&Qe(l,t)<=r+l.r))return;let o=[];for(let l=0;l<80;l++)o.push(l*Math.PI/40);for(let l of e.obstacles)if(l.hp){let a=Math.asin(Math.min(1,l.r/Qe(t,l)));for(let c of[-1,1]){let h=s-dt(t,l)+c*a;for(let d of[-1e-4,1e-4])o.push((h+d+Math.PI*4)%(Math.PI*2))}}i.beginPath();for(let l of o.sort((a,c)=>a-c)){let a=Gr(e,t,s-l,r+.06);i.lineTo(Math.cos(l)*a,Math.sin(l)*a)}i.closePath(),i.clip()}function Ll(i,e,t,n,s,r){let{m:o,q:l,center:a,preview:c,landing:h}=t,[d,f]=s(a.x,.04,a.z),u=s(a.x+1,.04,a.z)[0]-d,m=s(a.x,.04,a.z+1)[1]-f,x=t.preparing?e.seat?"#ff816e":"#73f5ff":c?"#97e5ff":Kr(o)?"#88d6ff":o.ground?"#ffbf5b":o.pierce?"#86ffc4":l.flank?"#ff6d9c":e.seat?"#ff816e":"#73f5ff",p=c?0:l.age/l.wind;n.save();let[g,b]=s(-nn[0],.04,-nn[1]),[T,v]=s(nn[0],.04,nn[1]);if(n.beginPath(),n.rect(g,b,T-g,v-b),n.clip(),h){let A=o.shape==="cross"?"#ff6994":x;Dl(n,s,e,h,A);let[_,E]=s(h.x,.04,h.z);n.beginPath(),n.ellipse(_,E,u*.48,m*.48,0,0,Math.PI*2),n.strokeStyle=A,n.lineWidth=2.6,n.stroke(),o.shape==="cross"&&!c&&(n.beginPath(),n.ellipse(_,E,u*.64,m*.64,0,-Math.PI/2,(p*2-.5)*Math.PI),n.lineWidth=5,n.strokeStyle="#fff1db",n.stroke())}if(o.shape==="cross"||o.shape==="flash"){n.restore();return}o.shape==="jump"&&Dl(n,s,e,a,x),t.pushed&&Dl(n,s,i.actors[1-e.seat],t.pushed,t.slam?"#ffe785":"#c4ddff"),n.translate(d,f),n.scale(u,m),n.rotate(Math.PI/2-l.angle);let S=new Path2D,y=t.length;if(o.shape==="arc"||o.shape==="shield")S.moveTo(0,0),S.arc(0,0,y,-o.arc,o.arc),S.closePath();else if(o.shape==="line"||o.shape==="bolt"){let A=o.width??di;o.shape==="bolt"&&!t.wall?(S.moveTo(An,-A),S.lineTo(y,-A),S.arc(y,0,A,-Math.PI/2,Math.PI/2),S.lineTo(An,A),S.arc(An,0,A,Math.PI/2,3*Math.PI/2),S.closePath()):S.rect(0,-A,y,A*2)}else S.arc(0,0,y,0,Math.PI*2);if(!l.target&&!Kr(o)&&o.shape!=="bolt"&&s1(n,i,a,o,l.angle),n.fillStyle=x,n.globalAlpha=c?.085:o.shape==="bolt"?.055:.09+.08*p,n.fill(S),n.globalAlpha=c?.72:.94,n.lineWidth=2.4/u,n.strokeStyle=x,(c||o.shape==="bolt")&&n.setLineDash([.16,.12]),n.stroke(S),n.setLineDash([]),o.ground){n.save(),n.clip(S),n.globalAlpha=.28,n.lineWidth=.036,n.beginPath();for(let A=-2*y;A<2*y;A+=.56){let _=e.seat?-1:1;n.moveTo(A-y*_,-y),n.lineTo(A+y*_,y)}n.stroke(),n.restore()}if(o.shape==="bolt"){let A=t.pierce?t.pierce.t+An:y;n.lineWidth=.055,n.beginPath(),n.moveTo(0,0),n.lineTo(A,0),n.stroke(),t.pierce&&(n.setLineDash([.25,.15]),n.beginPath(),n.moveTo(A,0),n.lineTo(y,0),n.stroke(),n.setLineDash([])),t.wall&&(n.strokeStyle="#ff9576",n.lineWidth=.1,n.beginPath(),n.moveTo(y,-.4),n.lineTo(y,.4),n.stroke())}if(!c)if(n.strokeStyle=Kn(e)?"#ffdd78":"#fff8dc",n.globalAlpha=.95,Kr(o)){let A=o.arc??Math.PI;n.beginPath(),n.arc(0,0,y,-A,A-2*A*p),n.lineWidth=.1,n.stroke()}else if(o.shape==="bolt"||o.shape==="line"){let A=o.width??di;n.beginPath(),n.moveTo(y*p,-A),n.lineTo(y*p,A),n.lineWidth=.075,n.stroke()}else p>0&&(n.scale(p,p),n.lineWidth=.067/p,n.stroke(S));if(n.restore(),!c&&o.ground){let A=e.seat?"#ff9276":"#85fff5",_=(e.seat?"P2 ":"P1 ")+o.name,E=Math.max(70,Math.min(n.canvas.width-70,d+(e.seat?1:-1)*Math.min(118,u*y*.68))),I=Math.max(140,Math.min(n.canvas.height-108,f+m*y*.68));n.save(),n.fillStyle="#08161fe8",n.fillRect(E-52,I-16,104,32),n.fillStyle=A,n.fillRect(E-52,I+14,104*(1-p),3),r(_,E,I+6,18,A),n.restore()}if(!c&&t.inZone&&l.wind>=13){let A=i.actors[1-e.seat];if(A.dash||A.height&&!o.air||!o.ground&&o.shape!=="circle"&&(A.guard||Jn(A,dt(A,t.origin))))return;let E=i.actors[1-e.seat],[I,L]=s(E.x,.05,E.z);n.save(),n.strokeStyle="#fff5df",n.fillStyle="#ff644d",n.lineWidth=2,n.beginPath(),n.arc(I+u*.92,L,12,0,2*Math.PI),n.fill(),n.stroke(),n.restore(),r("!",I+u*.92,L+7,18,"#fff")}}function r1(i,e){let t=i.actors[1-e.seat],n=Math.atan2(e.vx,e.vz),s=Math.hypot(e.vx,e.vz),r=sr(i,e,n,Math.min(e.remaining,s*.65),e.r,e.pierce,e.passed,t);if(r.end?.actor==null)return null;let o=yn(e,n,r.length),l=Math.max(1,Math.ceil(r.length/(vt*s))),a=t.dash>0||t.guard>0||Jn(t,n+Math.PI);return{at:o,ticks:l,defended:a}}function o1(i,e,t,n){for(let s of i.shots){let r=r1(i,s);if(!r||r.ticks<3)continue;let[o,l]=t(s.x,1,s.z),[a,c]=t(r.at.x,1,r.at.z),h=r.defended?"#9ddaff":"#ffca87";e.save(),e.beginPath(),e.moveTo(o,l),e.lineTo(a,c),e.setLineDash([8,9]),e.strokeStyle=h,e.lineWidth=2,e.stroke(),e.beginPath(),e.setLineDash([]),e.arc(a,c,6,0,Math.PI*2),e.stroke(),r.ticks>=8&&n("\u7EA6 "+ur(r.ticks),(o+a)/2,(l+c)/2-14,17,h),e.restore()}}function r0(i,e,t,n,s,r){o1(i,e,t,n),s&&!i.actors[0].action&&!i.actors[0].dash&&Ll(i,i.actors[0],s,e,t,n);for(let o of i.actors){let l=o.action,a=r?.[o.seat];if(!l&&!o.stun&&a?.prepare){let c=ha(i,o,a.prepare,a);Ll(i,o,{...c,preparing:!0},e,t,n)}if(l&&l.age<l.wind)Ll(i,o,ha(i,o,l.key,null,!1),e,t,n);else if(l&&l.age===l.wind){let c=i.events.find(h=>h.seat===o.seat&&h.type==="swing");if(c){let h={...o,x:c.x,z:c.z},d=ha(i,h,l.key,null,!1);Ll(i,h,{...d,inZone:!1,landing:null,pushed:null},e,t,n)}}o.dash&&o.departure&&Dl(e,t,o.departure,o,o.seat?"#ff816e":"#73f5ff")}}var o0="arena.kazekiri.display.v1",ua=[["shadows","\u573A\u666F\u9634\u5F71"],["particles","\u88C5\u9970\u7C92\u5B50"],["trails","\u88C5\u9970\u62D6\u5C3E"],["shake","\u955C\u5934\u9707\u52A8"],["seals","\u88C5\u9970\u6CD5\u9635"]],gu={low:{label:"\u8F7B\u91CF",detail:"\u4F4E\u5206\u8FA8\u7387",enabled:[]},medium:{label:"\u5747\u8861",detail:"\u4E2D\u7B49\u5206\u8FA8\u7387",enabled:["particles","trails","seals"]},high:{label:"\u9AD8\u753B\u8D28",detail:"\u9AD8\u5206\u8FA8\u7387",enabled:ua.map(([i])=>i)}};function a0(i){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=m=>{let x={tier:m};for(let[p]of ua)x[p]=gu[m].enabled.includes(p);return e.matches&&(x.shake=!1,x.trails=!1),x},n;try{n=JSON.parse(localStorage.getItem(o0))}catch{}let s=typeof n?.tier=="string"&&Object.hasOwn(gu,n.tier)?n.tier:"high",r={};for(let[m]of ua)typeof n?.effects?.[m]=="boolean"&&(r[m]=n.effects[m]);let o=document.createElement("dialog");o.id="display-settings",o.setAttribute("aria-labelledby","display-settings-title"),o.setAttribute("aria-describedby","display-settings-note"),o.innerHTML=`
    <div class="display-heading">
      <h2 id="display-settings-title">\u753B\u8D28\u8BBE\u7F6E</h2>
      <button type="button" class="display-close" aria-label="\u5173\u95ED\u753B\u8D28\u8BBE\u7F6E" autofocus>\xD7</button>
    </div>
    <div class="display-options">
      <fieldset class="display-presets">
        <legend>\u753B\u8D28\u9884\u8BBE <span class="display-custom" hidden>\u5DF2\u5FAE\u8C03</span></legend>
        ${Object.entries(gu).map(([m,{label:x,detail:p}])=>`
            <label class="display-preset">
              <input type="radio" name="display-tier" value="${m}" />
              <span class="display-preset-mark" aria-hidden="true"></span>
              <b>${x}</b><span class="display-detail">${p}</span>
            </label>`).join("")}
      </fieldset>
      <fieldset class="display-effects">
        <legend>\u7279\u6548</legend>
        ${ua.map(([m,x])=>`
            <label class="display-effect">
              <span>${x}</span>
              <input type="checkbox" role="switch" name="${m}" />
              <span class="display-switch" aria-hidden="true"></span>
            </label>`).join("")}
      </fieldset>
    </div>
    <p id="display-settings-note">\u51FA\u62DB\u8303\u56F4\u3001\u5F39\u9053\u548C\u547D\u4E2D\u63D0\u793A\u59CB\u7EC8\u53EF\u89C1\u3002</p>
  `;let l=o.querySelectorAll(".display-preset input"),a=o.querySelectorAll(".display-effect input"),c=o.querySelector(".display-custom");function h(){let m=t(s),x={...m,...r};for(let p of l)p.checked=p.value===x.tier;for(let p of a)p.checked=x[p.name];c.hidden=ua.every(([p])=>m[p]===x[p]),i(x)}function d(){try{localStorage.setItem(o0,JSON.stringify({tier:s,effects:r}))}catch{}h()}for(let m of l)m.addEventListener("click",()=>{s=m.value,r={},d()});for(let m of a)m.addEventListener("change",()=>{let x=m.name;m.checked===t(s)[x]?delete r[x]:r[x]=m.checked,d()});o.querySelector(".display-close").addEventListener("click",()=>o.close());let f=m=>{if(m.target!==o)return!1;let{left:x,right:p,top:g,bottom:b}=o.getBoundingClientRect(),{clientX:T,clientY:v}=m;return T<x||T>p||v<g||v>b},u=!1;return o.addEventListener("pointerdown",m=>{u=f(m)}),o.addEventListener("click",m=>{u&&f(m)&&o.close(),u=!1}),o.addEventListener("keydown",m=>m.stopPropagation()),e.addEventListener("change",h),document.body.append(o),h(),{open(){o.open||o.showModal()}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var z0=0,Qu=1,V0=2;var Mr=1,G0=2,Co=3,Yi=0,Vn=1,Lt=2,Zi=0,$i=1,ai=2,ef=3,tf=4,H0=5;var br=100,W0=101,X0=102,q0=103,Y0=104,Z0=200,$0=201,J0=202,K0=203,nf=204,sf=205,j0=206,Q0=207,ep=208,tp=209,np=210,ip=211,sp=212,rp=213,op=214,sc=0,rc=1,oc=2,mo=3,ac=4,lc=5,cc=6,hc=7,rf=0,ap=1,lp=2,Ei=0,of=1,af=2,lf=3,cf=4,hf=5,uf=6,ff=7;var df=300,Vs=301,Sr=302,zc=303,Vc=304,ja=306,uc=1e3,zi=1001,fc=1002,mn=1003,cp=1004;var Qa=1005;var bn=1006,Gc=1007;var Gs=1008;var Xn=1009,pf=1010,mf=1011,Ro=1012,Hc=1013,Ci=1014,mi=1015,Ri=1016,Wc=1017,Xc=1018,Io=1020,gf=35902,xf=35899,_f=1021,yf=1022,gi=1023,Gi=1026,Hs=1027,qc=1028,Yc=1029,Ws=1030,Zc=1031;var $c=1033,el=33776,tl=33777,nl=33778,il=33779,Jc=35840,Kc=35841,jc=35842,Qc=35843,eh=36196,th=37492,nh=37496,ih=37488,sh=37489,sl=37490,rh=37491,oh=37808,ah=37809,lh=37810,ch=37811,hh=37812,uh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,_h=37820,yh=37821,vh=36492,Mh=36494,bh=36495,Sh=36283,wh=36284,rl=36285,Th=36286;var Sa=2300,dc=2301,nc=2302,Vu=2303,Gu=2400,Hu=2401,Wu=2402;var hp=3200;var Ah=0,up=1,us="",Mn="srgb",wa="srgb-linear",Ta="linear",Tt="srgb";var ic=7680;var fp=519,dp=512,pp=513,mp=514,Eh=515,gp=516,xp=517,Ch=518,_p=519,yp=35044,Ii=35048;var vf="300 es",wi=2e3,go=2001;function a1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function l1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vp(){let i=Aa("canvas");return i.style.display="block",i}var l0={},xo=null;function Mf(...i){let e="THREE."+i.shift();xo?xo("log",e,...i):console.log(e,...i)}function Mp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=Mp(i);let e="THREE."+i.shift();if(xo)xo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function it(...i){i=Mp(i);let e="THREE."+i.shift();if(xo)xo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gr(...i){let e=i.join(" ");e in l0||(l0[e]=!0,tt(...i))}function bp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sp={[sc]:rc,[oc]:cc,[ac]:hc,[mo]:lc,[rc]:sc,[cc]:oc,[hc]:ac,[lc]:mo},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],c0=1234567,ya=Math.PI/180,_o=180/Math.PI;function wr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function bf(i,e){return(i%e+e)%e}function c1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function h1(i,e,t){return i!==e?(t-i)/(e-i):0}function va(i,e,t){return(1-t)*i+t*e}function u1(i,e,t,n){return va(i,e,1-Math.exp(-t*n))}function f1(i,e=1){return e-Math.abs(bf(i,e*2)-e)}function d1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function p1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function m1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function g1(i,e){return i+Math.random()*(e-i)}function x1(i){return i*(.5-Math.random())}function _1(i){i!==void 0&&(c0=i);let e=c0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function y1(i){return i*ya}function v1(i){return i*_o}function M1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function b1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function S1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function w1(i,e,t,n,s){let r=Math.cos,o=Math.sin,l=r(t/2),a=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),u=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(l*h,a*d,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*d,l*c);break;case"ZXZ":i.set(a*d,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*m,a*u,l*c);break;case"YXY":i.set(a*u,l*h,a*m,l*c);break;case"ZYZ":i.set(a*m,a*u,l*h,l*c);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fo(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:case Uint8ClampedArray:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Po={DEG2RAD:ya,RAD2DEG:_o,generateUUID:wr,clamp:ht,euclideanModulo:bf,mapLinear:c1,inverseLerp:h1,lerp:va,damp:u1,pingpong:f1,smoothstep:d1,smootherstep:p1,randInt:m1,randFloat:g1,randFloatSpread:x1,seededRandom:_1,degToRad:y1,radToDeg:v1,isPowerOfTwo:M1,ceilPowerOfTwo:b1,floorPowerOfTwo:S1,setQuaternionFromProperEuler:w1,normalize:kn,denormalize:fo},Ee=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||a!==f||c!==u||h!==m){let p=a*f+c*u+h*m+d*x;p<0&&(f=-f,u=-u,m=-m,x=-x,p=-p);let g=1-l;if(p<.9995){let b=Math.acos(p),T=Math.sin(b);g=Math.sin(g*b)/T,l=Math.sin(l*b)/T,a=a*g+f*l,c=c*g+u*l,h=h*g+m*l,d=d*g+x*l}else{a=a*g+f*l,c=c*g+u*l,h=h*g+m*l,d=d*g+x*l;let b=1/Math.sqrt(a*a+c*c+h*h+d*d);a*=b,c*=b,h*=b,d*=b}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return e[t]=l*m+h*d+a*u-c*f,e[t+1]=a*m+h*f+c*d-l*u,e[t+2]=c*m+h*u+l*f-a*d,e[t+3]=h*m-l*d-a*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),d=l(r/2),f=a(n/2),u=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],d=t[10],f=n+l+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-a)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>l&&n>d){let u=2*Math.sqrt(1+n-l-d);this._w=(h-a)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(l>d){let u=2*Math.sqrt(1+l-n-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(a+h)/u}else{let u=2*Math.sqrt(1+d-n-l);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(a+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-t;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,t=Math.sin(t*c)/h,this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+s*t,this._z=this._z*a+r*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(h0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(h0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*s-l*n),h=2*(l*t-r*s),d=2*(r*n-o*t);return this.x=t+a*c+o*d-l*h,this.y=n+a*h+l*c-r*d,this.z=s+a*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,a=t.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xu.copy(this).projectOnVector(e),this.sub(xu)}reflect(e){return this.sub(xu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new k,h0=new Sn,st=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c)}set(e,t,n,s,r,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],x=s[0],p=s[3],g=s[6],b=s[1],T=s[4],v=s[7],S=s[2],y=s[5],A=s[8];return r[0]=o*x+l*b+a*S,r[3]=o*p+l*T+a*y,r[6]=o*g+l*v+a*A,r[1]=c*x+h*b+d*S,r[4]=c*p+h*T+d*y,r[7]=c*g+h*v+d*A,r[2]=f*x+u*b+m*S,r[5]=f*p+u*T+m*y,r[8]=f*g+u*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],d=h*o-l*c,f=l*a-h*r,u=c*r-o*a,m=t*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(l*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*a)*x,e[5]=(s*r-l*t)*x,e[6]=u*x,e[7]=(n*a-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-s*c,s*a,-s*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(e,t)),this}rotate(e){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_u=new st,u0=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f0=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T1(){let i={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=po(s.r),s.g=po(s.g),s.b=po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wa]:{primaries:e,whitePoint:n,transfer:Ta,toXYZ:u0,fromXYZ:f0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:u0,fromXYZ:f0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var pt=T1();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jr,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{jr===void 0&&(jr=Aa("canvas")),jr.width=e.width,jr.height=e.height;let s=jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=jr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A1=0,yo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(yu(s[o].image)):r.push(yu(s[o]))}else r=yu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var E1=0,vu=new k,Bn=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zi,s=zi,r=bn,o=Gs,l=gi,a=Xn,c=i.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=wr(),this.name="",this.source=new yo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case uc:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case uc:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=df;Bn.DEFAULT_ANISOTROPY=1;var Yt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,a=e.elements,c=a[0],h=a[4],d=a[8],f=a[1],u=a[5],m=a[9],x=a[2],p=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(u+1)/2,S=(g+1)/2,y=(h+f)/4,A=(d+x)/4,_=(m+p)/4;return T>v&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=y/n,r=A/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=_/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(d-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Bn(s),o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ea=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,a,c,h,d,f,u,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,a,c,h,d,f,u,m,x,p)}set(e,t,n,s,r,o,l,a,c,h,d,f,u,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),o=1/Qr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,m=l*h,x=l*d;t[0]=a*h,t[4]=-a*d,t[8]=c,t[1]=u+m*c,t[5]=f-x*c,t[9]=-l*a,t[2]=x-f*c,t[6]=m+u*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*h,u=a*d,m=c*h,x=c*d;t[0]=f+x*l,t[4]=m*l-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-l,t[2]=u*l-m,t[6]=x+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*h,u=a*d,m=c*h,x=c*d;t[0]=f-x*l,t[4]=-o*d,t[8]=m+u*l,t[1]=u+m*l,t[5]=o*h,t[9]=x-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*h,u=o*d,m=l*h,x=l*d;t[0]=a*h,t[4]=m*c-u,t[8]=f*c+x,t[1]=a*d,t[5]=x*c+f,t[9]=u*c-m,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,u=o*c,m=l*a,x=l*c;t[0]=a*h,t[4]=x-f*d,t[8]=m*d+u,t[1]=d,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=u*d+m,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*a,u=o*c,m=l*a,x=l*c;t[0]=a*h,t[4]=-d,t[8]=c*h,t[1]=f*d+x,t[5]=o*h,t[9]=u*d-m,t[2]=m*d-u,t[6]=l*h,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C1,e,R1)}lookAt(e,t,n){let s=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Cs.crossVectors(n,ei),Cs.lengthSq()===0&&(Math.abs(n.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Cs.crossVectors(n,ei)),Cs.normalize(),Ul.crossVectors(ei,Cs),s[0]=Cs.x,s[4]=Ul.x,s[8]=ei.x,s[1]=Cs.y,s[5]=Ul.y,s[9]=ei.y,s[2]=Cs.z,s[6]=Ul.z,s[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],x=n[6],p=n[10],g=n[14],b=n[3],T=n[7],v=n[11],S=n[15],y=s[0],A=s[4],_=s[8],E=s[12],I=s[1],L=s[5],B=s[9],W=s[13],U=s[2],G=s[6],Z=s[10],V=s[14],X=s[3],te=s[7],D=s[11],z=s[15];return r[0]=o*y+l*I+a*U+c*X,r[4]=o*A+l*L+a*G+c*te,r[8]=o*_+l*B+a*Z+c*D,r[12]=o*E+l*W+a*V+c*z,r[1]=h*y+d*I+f*U+u*X,r[5]=h*A+d*L+f*G+u*te,r[9]=h*_+d*B+f*Z+u*D,r[13]=h*E+d*W+f*V+u*z,r[2]=m*y+x*I+p*U+g*X,r[6]=m*A+x*L+p*G+g*te,r[10]=m*_+x*B+p*Z+g*D,r[14]=m*E+x*W+p*V+g*z,r[3]=b*y+T*I+v*U+S*X,r[7]=b*A+T*L+v*G+S*te,r[11]=b*_+T*B+v*Z+S*D,r[15]=b*E+T*W+v*V+S*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],m=e[3],x=e[7],p=e[11],g=e[15],b=a*u-c*f,T=l*u-c*d,v=l*f-a*d,S=o*u-c*h,y=o*f-a*h,A=o*d-l*h;return t*(x*b-p*T+g*v)-n*(m*b-p*S+g*y)+s*(m*T-x*S+g*A)-r*(m*v-x*y+p*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],a=e[2],c=e[6],h=e[10];return t*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],m=e[12],x=e[13],p=e[14],g=e[15],b=t*l-n*o,T=t*a-s*o,v=t*c-r*o,S=n*a-s*l,y=n*c-r*l,A=s*c-r*a,_=h*x-d*m,E=h*p-f*m,I=h*g-u*m,L=d*p-f*x,B=d*g-u*x,W=f*g-u*p,U=b*W-T*B+v*L+S*I-y*E+A*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return e[0]=(l*W-a*B+c*L)*G,e[1]=(s*B-n*W-r*L)*G,e[2]=(x*A-p*y+g*S)*G,e[3]=(f*y-d*A-u*S)*G,e[4]=(a*I-o*W-c*E)*G,e[5]=(t*W-s*I+r*E)*G,e[6]=(p*v-m*A-g*T)*G,e[7]=(h*A-f*v+u*T)*G,e[8]=(o*B-l*I+c*_)*G,e[9]=(n*I-t*B-r*_)*G,e[10]=(m*y-x*v+g*b)*G,e[11]=(d*v-h*y-u*b)*G,e[12]=(l*E-o*L-a*_)*G,e[13]=(t*L-n*E+s*_)*G,e[14]=(x*T-m*S-p*b)*G,e[15]=(h*S-d*T+f*b)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,a=e.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,a=t._w,c=r+r,h=o+o,d=l+l,f=r*c,u=r*h,m=r*d,x=o*h,p=o*d,g=l*d,b=a*c,T=a*h,v=a*d,S=n.x,y=n.y,A=n.z;return s[0]=(1-(x+g))*S,s[1]=(u+v)*S,s[2]=(m-T)*S,s[3]=0,s[4]=(u-v)*y,s[5]=(1-(f+g))*y,s[6]=(p+b)*y,s[7]=0,s[8]=(m+T)*A,s[9]=(p-b)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Qr.set(s[0],s[1],s[2]).length(),l=Qr.set(s[4],s[5],s[6]).length(),a=Qr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/l,d=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,t.setFromRotationMatrix(Mi),n.x=o,n.y=l,n.z=a,this}makePerspective(e,t,n,s,r,o,l=wi,a=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s),m,x;if(a)m=r/(o-r),x=o*r/(o-r);else if(l===wi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===go)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=wi,a=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),u=-(n+s)/(n-s),m,x;if(a)m=1/(o-r),x=o/(o-r);else if(l===wi)m=-2/(o-r),x=-(o+r)/(o-r);else if(l===go)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qr=new k,Mi=new Rt,C1=new k(0,0,0),R1=new k(1,1,1),Cs=new k,Ul=new k,ei=new k,d0=new Rt,p0=new Sn,hs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return d0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(d0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return p0.setFromEuler(this),this.setFromQuaternion(p0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hs.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I1=0,m0=new k,eo=new Sn,ss=new Rt,Nl=new k,fa=new k,P1=new k,L1=new Sn,g0=new k(1,0,0),x0=new k(0,1,0),_0=new k(0,0,1),y0={type:"added"},D1={type:"removed"},to={type:"childadded",child:null},Mu={type:"childremoved",child:null},It=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new hs,n=new Sn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new st}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.multiply(eo),this}rotateOnWorldAxis(e,t){return eo.setFromAxisAngle(e,t),this.quaternion.premultiply(eo),this}rotateX(e){return this.rotateOnAxis(g0,e)}rotateY(e){return this.rotateOnAxis(x0,e)}rotateZ(e){return this.rotateOnAxis(_0,e)}translateOnAxis(e,t){return m0.copy(e).applyQuaternion(this.quaternion),this.position.add(m0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(g0,e)}translateY(e){return this.translateOnAxis(x0,e)}translateZ(e){return this.translateOnAxis(_0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nl.copy(e):Nl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(fa,Nl,this.up):ss.lookAt(Nl,fa,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(ss),this.quaternion.premultiply(eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(y0),to.child=e,this.dispatchEvent(to),to.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(D1),Mu.child=e,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(y0),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,P1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,L1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let d=a[c];r(e.shapes,d)}else r(e.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(e.materials,this.material[a]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),m=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};It.DEFAULT_UP=new k(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}},U1={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(U1)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function bu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=bf(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bu(o,r,e+1/3),this.g=bu(o,r,e),this.b=bu(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return pt.workingToColorSpace(In.copy(this),e),Math.round(ht(In.r*255,0,255))*65536+Math.round(ht(In.g*255,0,255))*256+Math.round(ht(In.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(In.copy(this),t);let n=In.r,s=In.g,r=In.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let d=o-l;switch(c=h<=.5?d/(o+l):d/(2-o-l),o){case n:a=(s-r)/d+(s<r?6:0);break;case s:a=(r-n)/d+2;break;case r:a=(n-s)/d+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Mn){pt.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,s=In.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(Fl);let n=va(Rs.h,Fl.h,t),s=va(Rs.s,Fl.s,t),r=va(Rs.l,Fl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Fe;Fe.NAMES=wp;var Ca=class extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new k,rs=new k,Su=new k,os=new k,no=new k,io=new k,v0=new k,wu=new k,Tu=new k,Au=new k,Eu=new Yt,Cu=new Yt,Ru=new Yt,Ds=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),rs.subVectors(n,t),Su.subVectors(e,t);let o=bi.dot(bi),l=bi.dot(rs),a=bi.dot(Su),c=rs.dot(rs),h=rs.dot(Su),d=o*c-l*l;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*a-l*h)*f,m=(o*h-l*a)*f;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,l,a){return this.getBarycoord(e,t,n,s,os)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,os.x),a.addScaledVector(o,os.y),a.addScaledVector(l,os.z),a)}static getInterpolatedAttribute(e,t,n,s,r,o){return Eu.setScalar(0),Cu.setScalar(0),Ru.setScalar(0),Eu.fromBufferAttribute(e,t),Cu.fromBufferAttribute(e,n),Ru.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eu,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Ru,r.z),o}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),rs.subVectors(e,t),bi.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),bi.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;no.subVectors(s,n),io.subVectors(r,n),wu.subVectors(e,n);let a=no.dot(wu),c=io.dot(wu);if(a<=0&&c<=0)return t.copy(n);Tu.subVectors(e,s);let h=no.dot(Tu),d=io.dot(Tu);if(h>=0&&d<=h)return t.copy(s);let f=a*d-h*c;if(f<=0&&a>=0&&h<=0)return o=a/(a-h),t.copy(n).addScaledVector(no,o);Au.subVectors(e,r);let u=no.dot(Au),m=io.dot(Au);if(m>=0&&u<=m)return t.copy(r);let x=u*c-a*m;if(x<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(n).addScaledVector(io,l);let p=h*m-u*d;if(p<=0&&d-h>=0&&u-m>=0)return v0.subVectors(r,s),l=(d-h)/(d-h+(u-m)),t.copy(s).addScaledVector(v0,l);let g=1/(p+x+f);return o=x*g,l=f*g,t.copy(n).addScaledVector(no,o).addScaledVector(io,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Wi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ol.copy(n.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),kl.subVectors(this.max,da),so.subVectors(e.a,da),ro.subVectors(e.b,da),oo.subVectors(e.c,da),Is.subVectors(ro,so),Ps.subVectors(oo,ro),fr.subVectors(so,oo);let t=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-fr.z,fr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,fr.z,0,-fr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-fr.y,fr.x,0];return!Iu(t,so,ro,oo,kl)||(t=[1,0,0,0,1,0,0,0,1],!Iu(t,so,ro,oo,kl))?!1:(Bl.crossVectors(Is,Ps),t=[Bl.x,Bl.y,Bl.z],Iu(t,so,ro,oo,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new k,new k,new k,new k,new k,new k,new k,new k],Si=new k,Ol=new Wi,so=new k,ro=new k,oo=new k,Is=new k,Ps=new k,fr=new k,da=new k,kl=new k,Bl=new k,dr=new k;function Iu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let l=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),a=e.dot(dr),c=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var on=new k,zl=new Ee,N1=0,Ft=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yp,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fo(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=kn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fo(t,this.array)),t}setX(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fo(t,this.array)),t}setY(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fo(t,this.array)),t}setW(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),n=kn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),n=kn(n,this.array),s=kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),n=kn(n,this.array),s=kn(s,this.array),r=kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Ra=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},F1=new Wi,pa=new k,Pu=new k,Us=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Pu)),this.expandByPoint(pa.copy(e.center).sub(Pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},O1=0,pi=new Rt,Lu=new It,ao=new k,ti=new Wi,ma=new Wi,pn=new k,Mt=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a1(e)?Ia:Ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return Lu.lookAt(e),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ao).negate(),this.translate(ao.x,ao.y,ao.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];ma.setFromBufferAttribute(l),this.morphTargetsRelative?(pn.addVectors(ti.min,ma.min),ti.expandByPoint(pn),pn.addVectors(ti.max,ma.max),ti.expandByPoint(pn)):(ti.expandByPoint(ma.min),ti.expandByPoint(ma.max))}ti.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)pn.fromBufferAttribute(l,c),a&&(ao.fromBufferAttribute(e,c),pn.add(ao)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[];for(let _=0;_<n.count;_++)l[_]=new k,a[_]=new k;let c=new k,h=new k,d=new k,f=new Ee,u=new Ee,m=new Ee,x=new k,p=new k;function g(_,E,I){c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,_),u.fromBufferAttribute(r,E),m.fromBufferAttribute(r,I),h.sub(c),d.sub(c),u.sub(f),m.sub(f);let L=1/(u.x*m.y-m.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(L),p.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(L),l[_].add(x),l[E].add(x),l[I].add(x),a[_].add(p),a[E].add(p),a[I].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,E=b.length;_<E;++_){let I=b[_],L=I.start,B=I.count;for(let W=L,U=L+B;W<U;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let T=new k,v=new k,S=new k,y=new k;function A(_){S.fromBufferAttribute(s,_),y.copy(S);let E=l[_];T.copy(E),T.sub(S.multiplyScalar(S.dot(E))).normalize(),v.crossVectors(y,E);let L=v.dot(a[_])<0?-1:1;o.setXYZW(_,T.x,T.y,T.z,L)}for(let _=0,E=b.length;_<E;++_){let I=b[_],L=I.start,B=I.count;for(let W=L,U=L+B;W<U;W+=3)A(e.getX(W+0)),A(e.getX(W+1)),A(e.getX(W+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,l=new k,a=new k,c=new k,h=new k,d=new k;if(e)for(let f=0,u=e.count;f<u;f+=3){let m=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),l.add(h),a.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,d=l.normalized,f=new c.constructor(a.length*h),u=0,m=0;for(let x=0,p=a.length;x<p;x++){l.isInterleavedBufferAttribute?u=a[x]*l.data.stride+l.offset:u=a[x]*h;for(let g=0;g<h;g++)f[m++]=c[u++]}return new Ft(f,h,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=e(a,n);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);a.push(u)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(s[a]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Du=new k,k1=new k,B1=new st,ni=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Du.subVectors(n,t).cross(k1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Du),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||B1.getNormalMatrix(e),s=this.coplanarPoint(Du).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},z1=0,Ns=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=$i,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nf,this.blendDst=sf,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ic,this.stencilZFail=ic,this.stencilZPass=ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ls=new k,Uu=new k,Vl=new k,Gl=new k,Pa=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Uu.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Gl.copy(this.origin).sub(Uu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vl),l=Gl.dot(this.direction),a=-Gl.dot(Vl),c=Gl.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*a-l,f=o*l-a,m=r*h,d>=0)if(f>=-m)if(f<=m){let x=1/h;d*=x,f*=x,u=d*(d+o*f+2*l)+f*(o*d+f+2*a)+c}else f=r,d=Math.max(0,-(o*f+l)),u=-d*d+f*(f+2*a)+c;else f=-r,d=Math.max(0,-(o*f+l)),u=-d*d+f*(f+2*a)+c;else f<=-m?(d=Math.max(0,-(-o*r+l)),f=d>0?-r:Math.min(Math.max(-r,-a),r),u=-d*d+f*(f+2*a)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-a),r),u=f*(f+2*a)+c):(d=Math.max(0,-(o*r+l)),f=d>0?r:Math.min(Math.max(-r,-a),r),u=-d*d+f*(f+2*a)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+l)),u=-d*d+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uu).addScaledVector(Vl,f),u}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(l=(e.min.z-f.z)*d,a=(e.max.z-f.z)*d):(l=(e.max.z-f.z)*d,a=(e.min.z-f.z)*d),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,d=e.x-o.x,f=e.y-o.y,u=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=n.x-o.x,b=n.y-o.y,T=n.z-o.z,v=Math.abs(a),S=Math.abs(c),y=Math.abs(h),A,_,E,I,L,B,W,U,G,Z,V,X;if(v>=S&&v>=y?(E=a,B=d,G=m,X=g,a>=0?(A=c,_=h,I=f,L=u,W=x,U=p,Z=b,V=T):(A=h,_=c,I=u,L=f,W=p,U=x,Z=T,V=b)):S>=y?(E=c,B=f,G=x,X=b,c>=0?(A=h,_=a,I=u,L=d,W=p,U=m,Z=T,V=g):(A=a,_=h,I=d,L=u,W=m,U=p,Z=g,V=T)):(E=h,B=u,G=p,X=T,h>=0?(A=a,_=c,I=d,L=f,W=m,U=x,Z=g,V=b):(A=c,_=a,I=f,L=d,W=x,U=m,Z=b,V=g)),E===0)return null;let te=A/E,D=_/E,z=1/E,H=I-te*B,oe=L-D*B,be=W-te*G,q=U-D*G,ee=Z-te*X,N=V-D*X,P=ee*q-N*be,K=H*N-oe*ee,le=be*oe-q*H;if(s){if(P<0||K<0||le<0)return null}else if((P<0||K<0||le<0)&&(P>0||K>0||le>0))return null;let fe=P+K+le;if(fe===0)return null;let Se=z*(P*B+K*G+le*X);return(fe>0?Se<0:Se>0)?null:this.at(Se/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pt=class extends Ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},M0=new Rt,pr=new Pa,Hl=new Us,b0=new k,Wl=new k,Xl=new k,ql=new k,Nu=new k,Yl=new k,S0=new k,Zl=new k,ft=class extends It{constructor(e=new Mt,t=new Pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(r&&l){Yl.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],d=r[a];h!==0&&(Nu.fromBufferAttribute(d,e),o?Yl.addScaledVector(Nu,h):Yl.addScaledVector(Nu.sub(t),h))}t.add(Yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(Hl.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Hl,b0)===null||pr.origin.distanceToSquared(b0)>(e.far-e.near)**2))&&(M0.copy(r).invert(),pr.copy(e.ray).applyMatrix4(M0),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],b=Math.max(p.start,u.start),T=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=b,S=T;v<S;v+=3){let y=l.getX(v),A=l.getX(v+1),_=l.getX(v+2);s=$l(this,g,e,n,c,h,d,y,A,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let b=l.getX(p),T=l.getX(p+1),v=l.getX(p+2);s=$l(this,o,e,n,c,h,d,b,T,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],b=Math.max(p.start,u.start),T=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=b,S=T;v<S;v+=3){let y=v,A=v+1,_=v+2;s=$l(this,g,e,n,c,h,d,y,A,_),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let p=m,g=x;p<g;p+=3){let b=p,T=p+1,v=p+2;s=$l(this,o,e,n,c,h,d,b,T,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function V1(i,e,t,n,s,r,o,l){let a;if(e.side===Vn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,e.side===Yi,l),a===null)return null;Zl.copy(l),Zl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zl);return c<t.near||c>t.far?null:{distance:c,point:Zl.clone(),object:i}}function $l(i,e,t,n,s,r,o,l,a,c){i.getVertexPosition(l,Wl),i.getVertexPosition(a,Xl),i.getVertexPosition(c,ql);let h=V1(i,e,t,n,Wl,Xl,ql,S0);if(h){let d=new k;Ds.getBarycoord(S0,Wl,Xl,ql,d),s&&(h.uv=Ds.getInterpolatedAttribute(s,l,a,c,d,new Ee)),r&&(h.uv1=Ds.getInterpolatedAttribute(r,l,a,c,d,new Ee)),o&&(h.normal=Ds.getInterpolatedAttribute(o,l,a,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new k,materialIndex:0};Ds.getNormal(Wl,Xl,ql,f.normal),h.face=f,h.barycoord=d}return h}var La=class extends Bn{constructor(e=null,t=1,n=1,s,r,o,l,a,c=mn,h=mn,d,f){super(null,o,l,a,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bo=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lo=new Rt,w0=new Rt,Jl=[],T0=new Wi,G1=new Rt,ga=new ft,xa=new Us,ii=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),T0.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(T0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),xa.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(xa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),e.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lo),w0.multiplyMatrices(n,lo),ga.matrixWorld=w0,ga.raycast(e,Jl);for(let o=0,l=Jl.length;o<l;o++){let a=Jl[o];a.instanceId=r,a.object=this,t.push(a)}Jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new La(new Float32Array(s*this.count),s,this.count,qc,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*e;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mr=new Us,H1=new Ee(.5,.5),Kl=new k,So=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,o=new ni){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],x=r[9],p=r[10],g=r[11],b=r[12],T=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,g-m,S-b).normalize(),s[1].setComponents(c+o,u+h,g+m,S+b).normalize(),s[2].setComponents(c+l,u+d,g+x,S+T).normalize(),s[3].setComponents(c-l,u-d,g-x,S-T).normalize(),n)s[4].setComponents(a,f,p,v).normalize(),s[5].setComponents(c-a,u-f,g-p,S-v).normalize();else if(s[4].setComponents(c-a,u-f,g-p,S-v).normalize(),t===wi)s[5].setComponents(c+a,u+f,g+p,S+v).normalize();else if(t===go)s[5].setComponents(a,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=H1.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Kl.x=s.normal.x>0?e.max.x:e.min.x,Kl.y=s.normal.y>0?e.max.y:e.min.y,Kl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Da=class extends Bn{constructor(e=[],t=Vs,n,s,r,o,l,a,c,h){super(e,t,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xr=class extends Bn{constructor(e,t,n,s,r,o,l,a,c){super(e,t,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends Bn{constructor(e,t,n=Ci,s,r,o,l=mn,a=mn,c,h=Gi,d=1){if(h!==Gi&&h!==Hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xc=class extends Fs{constructor(e,t=Ci,n=Vs,s,r,o=mn,l=mn,a,c=Gi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,l,a,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2));function m(x,p,g,b,T,v,S,y,A,_,E){let I=v/A,L=S/_,B=v/2,W=S/2,U=y/2,G=A+1,Z=_+1,V=0,X=0,te=new k;for(let D=0;D<Z;D++){let z=D*L-W;for(let H=0;H<G;H++){let oe=H*I-B;te[x]=oe*b,te[p]=z*T,te[g]=U,c.push(te.x,te.y,te.z),te[x]=0,te[p]=0,te[g]=y>0?1:-1,h.push(te.x,te.y,te.z),d.push(H/A),d.push(1-D/_),V+=1}}for(let D=0;D<_;D++)for(let z=0;z<A;z++){let H=f+z+G*D,oe=f+z+G*(D+1),be=f+(z+1)+G*(D+1),q=f+(z+1)+G*D;a.push(H,oe,q),a.push(oe,be,q),X+=6}l.addGroup(u,X,E),u+=X,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Na=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],a=[],c=new k,h=new Ee;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=n+d/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,a.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wn=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,x=[],p=n/2,g=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new je(d,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(u,2));function b(){let v=new k,S=new k,y=0,A=(t-e)/n;for(let _=0;_<=r;_++){let E=[],I=_/r,L=I*(t-e)+e;for(let B=0;B<=s;B++){let W=B/s,U=W*a+l,G=Math.sin(U),Z=Math.cos(U);S.x=L*G,S.y=-I*n+p,S.z=L*Z,d.push(S.x,S.y,S.z),v.set(G,A,Z).normalize(),f.push(v.x,v.y,v.z),u.push(W,1-I),E.push(m++)}x.push(E)}for(let _=0;_<s;_++)for(let E=0;E<r;E++){let I=x[E][_],L=x[E+1][_],B=x[E+1][_+1],W=x[E][_+1];(e>0||E!==0)&&(h.push(I,L,W),y+=3),(t>0||E!==r-1)&&(h.push(L,B,W),y+=3)}c.addGroup(g,y,0),g+=y}function T(v){let S=m,y=new Ee,A=new k,_=0,E=v===!0?e:t,I=v===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*I,0),f.push(0,I,0),u.push(.5,.5),m++;let L=m;for(let B=0;B<=s;B++){let U=B/s*a+l,G=Math.cos(U),Z=Math.sin(U);A.x=E*Z,A.y=p*I,A.z=E*G,d.push(A.x,A.y,A.z),f.push(0,I,0),y.x=G*.5+.5,y.y=Z*.5*I+.5,u.push(y.x,y.y),m++}for(let B=0;B<s;B++){let W=S+B,U=L+B;v===!0?h.push(U,U+1,W):h.push(U+1,U,W),_+=3}c.addGroup(g,_,v===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class i extends wn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,e,t,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},wo=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let T=new k,v=new k,S=new k;for(let y=0;y<t.length;y+=3)u(t[y+0],T),u(t[y+1],v),u(t[y+2],S),a(T,v,S,b)}function a(b,T,v,S){let y=S+1,A=[];for(let _=0;_<=y;_++){A[_]=[];let E=b.clone().lerp(v,_/y),I=T.clone().lerp(v,_/y),L=y-_;for(let B=0;B<=L;B++)B===0&&_===y?A[_][B]=E:A[_][B]=E.clone().lerp(I,B/L)}for(let _=0;_<y;_++)for(let E=0;E<2*(y-_)-1;E++){let I=Math.floor(E/2);E%2===0?(f(A[_][I+1]),f(A[_+1][I]),f(A[_][I])):(f(A[_][I+1]),f(A[_+1][I+1]),f(A[_+1][I]))}}function c(b){let T=new k;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(b),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let b=new k;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let v=p(b)/2/Math.PI+.5,S=g(b)/Math.PI+.5;o.push(v,1-S)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){let T=o[b+0],v=o[b+2],S=o[b+4],y=Math.max(T,v,S),A=Math.min(T,v,S);y>.9&&A<.1&&(T<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function u(b,T){let v=b*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function m(){let b=new k,T=new k,v=new k,S=new k,y=new Ee,A=new Ee,_=new Ee;for(let E=0,I=0;E<r.length;E+=9,I+=6){b.set(r[E+0],r[E+1],r[E+2]),T.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),y.set(o[I+0],o[I+1]),A.set(o[I+2],o[I+3]),_.set(o[I+4],o[I+5]),S.copy(b).add(T).add(v).divideScalar(3);let L=p(S);x(y,I+0,b,L),x(A,I+2,T,L),x(_,I+4,v,L)}}function x(b,T,v,S){S<0&&b.x===1&&(o[T]=b.x-1),v.x===0&&v.z===0&&(o[T]=S/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=t||(o.isVector2?new Ee:new k);return a.copy(l).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],o=[],l=new k,a=new Rt;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),l.crossVectors(s[u-1],s[u]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(ht(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(a.makeRotationAxis(l,m))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ht(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(a.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},To=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=a-this.aX,u=c-this.aY;a=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(a,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends To{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Sf(){let i=0,e=0,t=0,n=0;function s(r,o,l,a){i=r,e=l,t=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,d){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,u=(l-o)/h-(a-o)/(h+d)+(a-l)/d;f*=h,u*=h,s(o,l,f,u)},calc:function(r){let o=r*r,l=o*r;return i+e*r+t*o+n*l}}}var A0=new k,E0=new k,Fu=new Sf,Ou=new Sf,ku=new Sf,yc=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(E0.subVectors(s[0],s[1]).add(s[0]),c=E0);let d=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(A0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=A0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Fu.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,x,p),Ou.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,x,p),ku.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Fu.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ou.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ku.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Fu.calc(a),Ou.calc(a),ku.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function C0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,l=i*i,a=i*l;return(2*t-2*n+r+o)*a+(-3*t+3*n-2*r-o)*l+r*i+t}function W1(i,e){let t=1-i;return t*t*e}function X1(i,e){return 2*(1-i)*i*e}function q1(i,e){return i*i*e}function Ma(i,e,t,n){return W1(i,e)+X1(i,t)+q1(i,n)}function Y1(i,e){let t=1-i;return t*t*t*e}function Z1(i,e){let t=1-i;return 3*t*t*i*e}function $1(i,e){return 3*(1-i)*i*i*e}function J1(i,e){return i*i*i*e}function ba(i,e,t,n,s){return Y1(i,e)+Z1(i,t)+$1(i,n)+J1(i,s)}var Oa=class extends si{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ba(e,s.x,r.x,o.x,l.x),ba(e,s.y,r.y,o.y,l.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends si{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ba(e,s.x,r.x,o.x,l.x),ba(e,s.y,r.y,o.y,l.y),ba(e,s.z,r.z,o.z,l.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ka=class extends si{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends si{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends si{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends si{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ma(e,s.x,r.x,o.x),Ma(e,s.y,r.y,o.y),Ma(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(C0(l,a.x,c.x,h.x,d.x),C0(l,a.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Xu=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:yc,CubicBezierCurve:Oa,CubicBezierCurve3:vc,EllipseCurve:To,LineCurve:ka,LineCurve3:Mc,QuadraticBezierCurve:Ba,QuadraticBezierCurve3:bc,SplineCurve:za}),Sc=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Xu[s.type]().fromJSON(s))}return this}},Va=class extends Sc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ka(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ba(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let l=new Oa(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+l,t+a,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,l,a),this}absellipse(e,t,n,s,r,o,l,a){let c=new To(e,t,n,s,r,o,l,a);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ti=class extends Va{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Va().fromJSON(s))}return this}};function K1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Tp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=nx(i,e,r,t)),i.length>80*t){l=i[0],a=i[1];let h=l,d=a;for(let f=t;f<s;f+=t){let u=i[f],m=i[f+1];u<l&&(l=u),m<a&&(a=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-l,d-a),c=c!==0?32767/c:0}return Ga(r,o,t,l,a,c,0),o}function Tp(i,e,t,n,s){let r;if(s===dx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=R0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=R0(o/n|0,i[o],i[o+1],r);return r&&Ao(r,r.next)&&(Wa(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ao(t,t.next)||$t(t.prev,t,t.next)===0)){if(Wa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ga(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ax(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?Q1(i,n,s,r):j1(i)){e.push(a.i,i.i,c.i),Wa(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=ex(_r(i),e),Ga(i,e,t,n,s,r,2)):o===2&&tx(i,e,t,n,s,r):Ga(_r(i),e,t,n,s,r,1);break}}}function j1(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,l=e.y,a=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(l,a,c),f=Math.max(s,r,o),u=Math.max(l,a,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&_a(s,l,r,a,o,c,m.x,m.y)&&$t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Q1(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(l,a,c),m=Math.min(h,d,f),x=Math.max(l,a,c),p=Math.max(h,d,f),g=qu(u,m,e,t,n),b=qu(x,p,e,t,n),T=i.prevZ,v=i.nextZ;for(;T&&T.z>=g&&v&&v.z<=b;){if(T.x>=u&&T.x<=x&&T.y>=m&&T.y<=p&&T!==s&&T!==o&&_a(l,h,a,d,c,f,T.x,T.y)&&$t(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&_a(l,h,a,d,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=g;){if(T.x>=u&&T.x<=x&&T.y>=m&&T.y<=p&&T!==s&&T!==o&&_a(l,h,a,d,c,f,T.x,T.y)&&$t(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=b;){if(v.x>=u&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&_a(l,h,a,d,c,f,v.x,v.y)&&$t(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ex(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ao(n,s)&&Ep(n,t,t.next,s)&&Ha(n,s)&&Ha(s,n)&&(e.push(n.i,t.i,s.i),Wa(t),Wa(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function tx(i,e,t,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&hx(o,l)){let a=Cp(o,l);o=_r(o,o.next),a=_r(a,a.next),Ga(o,e,t,n,s,r,0),Ga(a,e,t,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function nx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let l=e[r]*n,a=r<o-1?e[r+1]*n:i.length,c=Tp(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(cx(c))}s.sort(ix);for(let r=0;r<s.length;r++)t=sx(s[r],t);return t}function ix(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function sx(i,e){let t=rx(i,e);if(!t)return e;let n=Cp(t,i);return _r(n,n.next),_r(t,t.next)}function rx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Ao(i,t))return t;do{if(Ao(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Ap(s<c?n:r,s,a,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);Ha(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&ox(o,t)))&&(o=t,h=d)}t=t.next}while(t!==l);return o}function ox(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function ax(i,e,t,n){let s=i;do s.z===0&&(s.z=qu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lx(s)}function lx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,l=0;for(let c=0;c<t&&(l++,o=o.nextZ,!!o);c++);let a=t;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function qu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ap(i,e,t,n,s,r,o,l){return(s-o)*(e-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(t-o)*(e-l)&&(t-o)*(r-l)>=(s-o)*(n-l)}function _a(i,e,t,n,s,r,o,l){return!(i===o&&e===l)&&Ap(i,e,t,n,s,r,o,l)}function hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ux(i,e)&&(Ha(i,e)&&Ha(e,i)&&fx(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Ao(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ao(i,e){return i.x===e.x&&i.y===e.y}function Ep(i,e,t,n){let s=Ql($t(i,e,t)),r=Ql($t(i,e,n)),o=Ql($t(t,n,i)),l=Ql($t(t,n,e));return!!(s!==r&&o!==l||s===0&&jl(i,t,e)||r===0&&jl(i,n,e)||o===0&&jl(t,i,n)||l===0&&jl(t,e,n))}function jl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ql(i){return i>0?1:i<0?-1:0}function ux(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ep(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ha(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function fx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cp(i,e){let t=Yu(i.i,i.x,i.y),n=Yu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function R0(i,e,t,n){let s=Yu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Zu=class{static triangulate(e,t,n=2){return K1(e,t,n)}},Vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];I0(e),P0(n,e);let o=e.length;t.forEach(I0);for(let a=0;a<t.length;a++)s.push(o),o+=t[a].length,P0(n,t[a]);let l=Zu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function I0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function P0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var yr=class i extends Mt{constructor(e=new Ti([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let l=0,a=e.length;l<a;l++){let c=e[l];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(l){let a=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:px,T,v=!1,S,y,A,_;if(g){T=g.getSpacedPoints(h),v=!0,f=!1;let re=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(h,re),y=new k,A=new k,_=new k}f||(p=0,u=0,m=0,x=0);let E=l.extractPoints(c),I=E.shape,L=E.holes;if(!Vi.isClockWise(I)){I=I.reverse();for(let re=0,se=L.length;re<se;re++){let ae=L[re];Vi.isClockWise(ae)&&(L[re]=ae.reverse())}}function W(re){let ae=10000000000000001e-36,ue=re[0];for(let xe=1;xe<=re.length;xe++){let me=xe%re.length,F=re[me],J=F.x-ue.x,ie=F.y-ue.y,w=J*J+ie*ie,ve=Math.max(Math.abs(F.x),Math.abs(F.y),Math.abs(ue.x),Math.abs(ue.y)),we=ae*ve*ve;if(w<=we){re.splice(me,1),xe--;continue}ue=F}}W(I),L.forEach(W);let U=L.length,G=I;for(let re=0;re<U;re++){let se=L[re];I=I.concat(se)}function Z(re,se,ae){return se||it("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(se,ae)}let V=I.length;function X(re,se,ae){let ue,xe,me,F=re.x-se.x,J=re.y-se.y,ie=ae.x-re.x,w=ae.y-re.y,ve=F*F+J*J,we=F*w-J*ie;if(Math.abs(we)>Number.EPSILON){let C=Math.sqrt(ve),M=Math.sqrt(ie*ie+w*w),O=se.x-J/C,Y=se.y+F/C,Q=ae.x-w/M,_e=ae.y+ie/M,ye=((Q-O)*w-(_e-Y)*ie)/(F*w-J*ie);ue=O+F*ye-re.x,xe=Y+J*ye-re.y;let de=ue*ue+xe*xe;if(de<=2)return new Ee(ue,xe);me=Math.sqrt(de/2)}else{let C=!1;F>Number.EPSILON?ie>Number.EPSILON&&(C=!0):F<-Number.EPSILON?ie<-Number.EPSILON&&(C=!0):Math.sign(J)===Math.sign(w)&&(C=!0),C?(ue=-J,xe=F,me=Math.sqrt(ve)):(ue=F,xe=J,me=Math.sqrt(ve/2))}return new Ee(ue/me,xe/me)}let te=[];for(let re=0,se=G.length,ae=se-1,ue=re+1;re<se;re++,ae++,ue++)ae===se&&(ae=0),ue===se&&(ue=0),te[re]=X(G[re],G[ae],G[ue]);let D=[],z,H=te.concat();for(let re=0,se=U;re<se;re++){let ae=L[re];z=[];for(let ue=0,xe=ae.length,me=xe-1,F=ue+1;ue<xe;ue++,me++,F++)me===xe&&(me=0),F===xe&&(F=0),z[ue]=X(ae[ue],ae[me],ae[F]);D.push(z),H=H.concat(z)}let oe;if(p===0)oe=Vi.triangulateShape(G,L);else{let re=[],se=[];for(let ae=0;ae<p;ae++){let ue=ae/p,xe=u*Math.cos(ue*Math.PI/2),me=m*Math.sin(ue*Math.PI/2)+x;for(let F=0,J=G.length;F<J;F++){let ie=Z(G[F],te[F],me);K(ie.x,ie.y,-xe),ue===0&&re.push(ie)}for(let F=0,J=U;F<J;F++){let ie=L[F];z=D[F];let w=[];for(let ve=0,we=ie.length;ve<we;ve++){let C=Z(ie[ve],z[ve],me);K(C.x,C.y,-xe),ue===0&&w.push(C)}ue===0&&se.push(w)}}oe=Vi.triangulateShape(re,se)}let be=oe.length,q=m+x;for(let re=0;re<V;re++){let se=f?Z(I[re],H[re],q):I[re];v?(A.copy(S.normals[0]).multiplyScalar(se.x),y.copy(S.binormals[0]).multiplyScalar(se.y),_.copy(T[0]).add(A).add(y),K(_.x,_.y,_.z)):K(se.x,se.y,0)}for(let re=1;re<=h;re++)for(let se=0;se<V;se++){let ae=f?Z(I[se],H[se],q):I[se];v?(A.copy(S.normals[re]).multiplyScalar(ae.x),y.copy(S.binormals[re]).multiplyScalar(ae.y),_.copy(T[re]).add(A).add(y),K(_.x,_.y,_.z)):K(ae.x,ae.y,d/h*re)}for(let re=p-1;re>=0;re--){let se=re/p,ae=u*Math.cos(se*Math.PI/2),ue=m*Math.sin(se*Math.PI/2)+x;for(let xe=0,me=G.length;xe<me;xe++){let F=Z(G[xe],te[xe],ue);K(F.x,F.y,d+ae)}for(let xe=0,me=L.length;xe<me;xe++){let F=L[xe];z=D[xe];for(let J=0,ie=F.length;J<ie;J++){let w=Z(F[J],z[J],ue);v?K(w.x,w.y+T[h-1].y,T[h-1].x+ae):K(w.x,w.y,d+ae)}}}ee(),N();function ee(){let re=s.length/3;if(f){let se=0,ae=V*se;for(let ue=0;ue<be;ue++){let xe=oe[ue];le(xe[2]+ae,xe[1]+ae,xe[0]+ae)}se=h+p*2,ae=V*se;for(let ue=0;ue<be;ue++){let xe=oe[ue];le(xe[0]+ae,xe[1]+ae,xe[2]+ae)}}else{for(let se=0;se<be;se++){let ae=oe[se];le(ae[2],ae[1],ae[0])}for(let se=0;se<be;se++){let ae=oe[se];le(ae[0]+V*h,ae[1]+V*h,ae[2]+V*h)}}n.addGroup(re,s.length/3-re,0)}function N(){let re=s.length/3,se=0;P(G,se),se+=G.length;for(let ae=0,ue=L.length;ae<ue;ae++){let xe=L[ae];P(xe,se),se+=xe.length}n.addGroup(re,s.length/3-re,1)}function P(re,se){let ae=re.length;for(;--ae>=0;){let ue=ae,xe=ae-1;xe<0&&(xe=re.length-1);for(let me=0,F=h+p*2;me<F;me++){let J=V*me,ie=V*(me+1),w=se+ue+J,ve=se+xe+J,we=se+xe+ie,C=se+ue+ie;fe(w,ve,we,C)}}}function K(re,se,ae){a.push(re),a.push(se),a.push(ae)}function le(re,se,ae){Se(re),Se(se),Se(ae);let ue=s.length/3,xe=b.generateTopUV(n,s,ue-3,ue-2,ue-1);Te(xe[0]),Te(xe[1]),Te(xe[2])}function fe(re,se,ae,ue){Se(re),Se(se),Se(ue),Se(se),Se(ae),Se(ue);let xe=s.length/3,me=b.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);Te(me[0]),Te(me[1]),Te(me[3]),Te(me[1]),Te(me[2]),Te(me[3])}function Se(re){s.push(a[re*3+0]),s.push(a[re*3+1]),s.push(a[re*3+2])}function Te(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let l=t[e.shapes[r]];n.push(l)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Xu[s.type]().fromJSON(s)),new i(n,e.options)}},px={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],l=e[n*3],a=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,o),new Ee(l,a),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],l=e[t*3+1],a=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],u=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Ee(o,1-a),new Ee(c,1-d),new Ee(f,1-m),new Ee(x,1-g)]:[new Ee(l,1-a),new Ee(h,1-d),new Ee(u,1-m),new Ee(p,1-g)]}};function mx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ai=class i extends wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zn=class i extends wo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jt=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,d=e/l,f=t/a,u=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let b=g*f-o;for(let T=0;T<c;T++){let v=T*d-r;m.push(v,-b,0),x.push(0,0,1),p.push(T/l),p.push(1-g/a)}}for(let g=0;g<a;g++)for(let b=0;b<l;b++){let T=b+c*g,v=b+c*(g+1),S=b+1+c*(g+1),y=b+1+c*g;u.push(T,v,y),u.push(v,S,y)}this.setIndex(u),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xi=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],d=e,f=(t-e)/s,u=new k,m=new Ee;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;u.x=d*Math.cos(g),u.y=d*Math.sin(g),a.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/t+1)/2,m.y=(u.y/t+1)/2,h.push(m.x,m.y)}d+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let b=g+p,T=b,v=b+n+1,S=b+n+2,y=b+1;l.push(T,v,y),l.push(v,S,y)}}this.setIndex(l),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xa=class i extends Mt{constructor(e=new Ti([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(o,2));function c(h){let d=s.length/3,f=h.extractPoints(t),u=f.shape,m=f.holes;Vi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=m.length;p<g;p++){let b=m[p];Vi.isClockWise(b)===!0&&(m[p]=b.reverse())}let x=Vi.triangulateShape(u,m);for(let p=0,g=m.length;p<g;p++){let b=m[p];u=u.concat(b)}for(let p=0,g=u.length;p<g;p++){let b=u[p];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let p=0,g=x.length;p<g;p++){let b=x[p],T=b[0]+d,v=b[1]+d,S=b[2]+d;n.push(T,v,S),a+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return gx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function gx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var vr=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],d=new k,f=new k,u=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let b=[],T=g/n,v=o+T*l,S=e*Math.cos(v),y=Math.sqrt(e*e-S*S),A=0;g===0&&o===0?A=.5/t:g===n&&a===Math.PI&&(A=-.5/t);for(let _=0;_<=t;_++){let E=_/t,I=s+E*r;d.x=-y*Math.cos(I),d.y=S,d.z=y*Math.sin(I),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(E+A,1-T),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let T=h[g][b+1],v=h[g][b],S=h[g+1][b],y=h[g+1][b+1];(g!==0||o>0)&&u.push(T,v,y),(g!==n-1||a<Math.PI)&&u.push(v,S,y)}this.setIndex(u),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},qa=class i extends wo{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qi=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],d=[],f=new k,u=new k,m=new k;for(let x=0;x<=n;x++){let p=o+x/n*l;for(let g=0;g<=s;g++){let b=g/s*r;u.x=(e+t*Math.cos(p))*Math.cos(b),u.y=(e+t*Math.cos(p))*Math.sin(b),u.z=t*Math.sin(p),c.push(u.x,u.y,u.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(g/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,b=(s+1)*(x-1)+p-1,T=(s+1)*(x-1)+p,v=(s+1)*x+p;a.push(g,b,v),a.push(b,T,v)}this.setIndex(a),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(L0(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(L0(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function L0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Rp={clone:Tr,merge:Ln},_x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_x,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new st().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wc=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ri=class extends Ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ah,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Tc=class extends Ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends Ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function co(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Bu(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Hu:r=e,l=2*t-n;break;case Wu:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Hu:o=e,a=2*n-t;break;case Wu:o=1,a=n+s[1]-s[0];break;default:o=e-1,a=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,b=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,T=(-1-u)*p+(1.5+u)*x+.5*m,v=u*p-u*x;for(let S=0;S!==l;++S)r[S]=g*o[h+S]+b*o[c+S]+T*o[a+S]+v*o[d+S];return r}},Cc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*d+o[a+f]*h;return r}},Rc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ic=class extends Os{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),x=1-m;for(let p=0;p!==l;++p)r[p]=o[c+p]*x+o[a+p]*m;return r}let f=l*2,u=e-1;for(let m=0;m!==l;++m){let x=o[c+m],p=o[a+m],g=u*f+m*2,b=d[g],T=d[g+1],v=e*f+m*2,S=h[v],y=h[v+1],A=Mx(n,t,b,S,s);r[m]=Ip(A,x,T,y,p)}return r}};function Ip(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Mx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=Ip(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let a=vx(r,e,t,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var oi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=co(t,this.TimeBufferType),this.values=co(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:co(e.times,Array),values:co(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Bu(e.settings)&&(n.settings={inTangents:co(e.settings.inTangents,Array),outTangents:co(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case dc:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break;case Vu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return nc;case this.InterpolantFactoryMethodBezier:return Vu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Bu(this.settings)&&(D0(this.settings.inTangents,e),D0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(it("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(it("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){it("KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){it("KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(s!==void 0&&l1(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){it("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=e.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(s)a=!0;else{let d=l*n,f=d-n,u=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[f+m]||x!==t[u+m]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let d=l*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Bu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function D0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=dc;var ks=class extends oi{constructor(e,t,n){super(e,t,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Sa;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="color";var Lc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="number";var Dc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(s-t),c=e*l;for(let h=c+l;c!==h;c+=4)Sn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Ya=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends oi{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Sa;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="vector";var Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new Nc,Fc=class{constructor(e){this.manager=e!==void 0?e:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Za=class extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$a=class extends Za{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zu=new Rt,U0=new k,N0=new k,Oc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;U0.setFromMatrixPosition(e.matrixWorld),t.position.copy(U0),N0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===go||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(zu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ec=new k,tc=new Sn,Bi=new k,Ja=class extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ec,tc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ls=new k,F0=new Ee,O0=new Ee,Hn=class extends Ja{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,F0,O0),t.subVectors(O0,F0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ya*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,t-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var zs=class extends Ja{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,a=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$u=class extends Oc{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new $u}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ho=-90,uo=1,kc=class extends It{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(ho,uo,e,t);s.layers=this.layers,this.add(s);let r=new Hn(ho,uo,e,t);r.layers=this.layers,this.add(r);let o=new Hn(ho,uo,e,t);o.layers=this.layers,this.add(o);let l=new Hn(ho,uo,e,t);l.layers=this.layers,this.add(l);let a=new Hn(ho,uo,e,t);a.layers=this.layers,this.add(a);let c=new Hn(ho,uo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,a]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Bc=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Tf="\\[\\]\\.:\\/",bx=new RegExp("["+Tf+"]","g"),Af="[^"+Tf+"]",Sx="[^"+Tf.replace("\\.","")+"]",wx=/((?:WC+[\/:])*)/.source.replace("WC",Af),Tx=/(WCOD+)?/.source.replace("WCOD",Sx),Ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Af),Ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Af),Cx=new RegExp("^"+wx+Tx+Ax+Ex+"$"),Rx=["material","materials","bones","map"],Ju=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(e){let t=Cx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){it("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){it("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){it("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){it("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){it("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){it("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;it("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){it("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Ju;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CS=new Float32Array(1);var k0=new Rt,Ka=class{constructor(e,t,n=0,s=1/0){this.ray=new Pa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new vo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return k0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(k0),this}intersectObject(e,t=!0,n=[]){return Ku(e,this,n,t),n.sort(B0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ku(e[s],this,n,t);return n.sort(B0),n}};function B0(i,e){return i.distance-e.distance}function Ku(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Ku(r[o],e,t,!0)}}var ju=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ef(i,e,t,n){let s=Ix(n);switch(t){case _f:return i*e;case qc:return i*e/s.components*s.byteLength;case Yc:return i*e/s.components*s.byteLength;case Ws:return i*e*2/s.components*s.byteLength;case Zc:return i*e*2/s.components*s.byteLength;case yf:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case $c:return i*e*4/s.components*s.byteLength;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:case Qc:return Math.max(i,16)*Math.max(e,8)/4;case Jc:case jc:return Math.max(i,8)*Math.max(e,8)/2;case eh:case th:case ih:case sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nh:case sl:case rh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _h:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case yh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vh:case Mh:case bh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sh:case wh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rl:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ix(i){switch(i){case Xn:case pf:return{byteLength:1,components:1};case Ro:case mf:case Ri:return{byteLength:2,components:1};case Wc:case Xc:return{byteLength:2,components:4};case Ci:case Hc:case mi:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ox(i){let e=new WeakMap;function t(l,a){let c=l.array,h=l.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(a,f),i.bufferData(a,c,h),l.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,a,c){let h=a.array,d=a.updateRanges;if(i.bindBuffer(c,l),d.length===0)i.bufferSubData(c,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){let m=d[f],x=d[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){let x=d[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(i.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var kx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wx=`#ifdef USE_AOMAP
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
#endif`,Xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qx=`#ifdef USE_BATCHING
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
#endif`,Yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kx=`#ifdef USE_IRIDESCENCE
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
#endif`,jx=`#ifdef USE_BUMPMAP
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a_=`#define PI 3.141592653589793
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
} // validated`,l_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c_=`vec3 transformedNormal = objectNormal;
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
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p_="gl_FragColor = linearToOutputTexel( gl_FragColor );",m_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N_=`PhysicalMaterial material;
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
#endif`,F_=`uniform sampler2D dfgLUT;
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
}`,O_=`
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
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
#endif`,B_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z_=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z_=`#if defined( USE_POINTS_UV )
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
#endif`,$_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sy=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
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
}`,Xy=`#if DEPTH_PACKING == 3200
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
}`,qy=`#define DISTANCE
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
}`,Yy=`#define DISTANCE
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
}`,Zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,ov=`#define PHONG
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
}`,av=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,fv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:kx,alphahash_pars_fragment:Bx,alphamap_fragment:zx,alphamap_pars_fragment:Vx,alphatest_fragment:Gx,alphatest_pars_fragment:Hx,aomap_fragment:Wx,aomap_pars_fragment:Xx,batching_pars_vertex:qx,batching_vertex:Yx,begin_vertex:Zx,beginnormal_vertex:$x,bsdfs:Jx,iridescence_fragment:Kx,bumpmap_pars_fragment:jx,clipping_planes_fragment:Qx,clipping_planes_pars_fragment:e_,clipping_planes_pars_vertex:t_,clipping_planes_vertex:n_,color_fragment:i_,color_pars_fragment:s_,color_pars_vertex:r_,color_vertex:o_,common:a_,cube_uv_reflection_fragment:l_,defaultnormal_vertex:c_,displacementmap_pars_vertex:h_,displacementmap_vertex:u_,emissivemap_fragment:f_,emissivemap_pars_fragment:d_,colorspace_fragment:p_,colorspace_pars_fragment:m_,envmap_fragment:g_,envmap_common_pars_fragment:x_,envmap_pars_fragment:__,envmap_pars_vertex:y_,envmap_physical_pars_fragment:I_,envmap_vertex:v_,fog_vertex:M_,fog_pars_vertex:b_,fog_fragment:S_,fog_pars_fragment:w_,gradientmap_pars_fragment:T_,lightmap_pars_fragment:A_,lights_lambert_fragment:E_,lights_lambert_pars_fragment:C_,lights_pars_begin:R_,lights_toon_fragment:P_,lights_toon_pars_fragment:L_,lights_phong_fragment:D_,lights_phong_pars_fragment:U_,lights_physical_fragment:N_,lights_physical_pars_fragment:F_,lights_fragment_begin:O_,lights_fragment_maps:k_,lights_fragment_end:B_,lightprobes_pars_fragment:z_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:G_,logdepthbuf_pars_vertex:H_,logdepthbuf_vertex:W_,map_fragment:X_,map_pars_fragment:q_,map_particle_fragment:Y_,map_particle_pars_fragment:Z_,metalnessmap_fragment:$_,metalnessmap_pars_fragment:J_,morphinstance_vertex:K_,morphcolor_vertex:j_,morphnormal_vertex:Q_,morphtarget_pars_vertex:ey,morphtarget_vertex:ty,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:hy,iridescence_pars_fragment:uy,opaque_fragment:fy,packing:dy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:xy,roughnessmap_fragment:_y,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:My,shadowmap_vertex:by,shadowmask_pars_fragment:Sy,skinbase_vertex:wy,skinning_pars_vertex:Ty,skinning_vertex:Ay,skinnormal_vertex:Ey,specularmap_fragment:Cy,specularmap_pars_fragment:Ry,tonemapping_fragment:Iy,tonemapping_pars_fragment:Py,transmission_fragment:Ly,transmission_pars_fragment:Dy,uv_pars_fragment:Uy,uv_pars_vertex:Ny,uv_vertex:Fy,worldpos_vertex:Oy,background_vert:ky,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:Vy,cube_vert:Gy,cube_frag:Hy,depth_vert:Wy,depth_frag:Xy,distance_vert:qy,distance_frag:Yy,equirect_vert:Zy,equirect_frag:$y,linedashed_vert:Jy,linedashed_frag:Ky,meshbasic_vert:jy,meshbasic_frag:Qy,meshlambert_vert:ev,meshlambert_frag:tv,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:ov,meshphong_frag:av,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:fv,points_frag:dv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},Oe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new k},probesMax:{value:new k},probesResolution:{value:new k}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ki={basic:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Ln([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Ln([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Ln([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Ln([Oe.points,Oe.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Ln([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Ln([Oe.common,Oe.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Ln([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Ln([Oe.sprite,Oe.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Ln([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Ln([Oe.lights,Oe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Ki.physical={uniforms:Ln([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Rh={r:0,b:0,g:0},_v=new Rt,em=new st;em.set(-1,0,0,0,1,0,0,0,1);function yv(i,e,t,n,s,r){let o=new Fe(0),l=s===!0?0:1,a,c,h=null,d=0,f=null;function u(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let v=b.backgroundBlurriness>0;T=e.get(T,v)}return T}function m(b){let T=!1,v=u(b);v===null?p(o,l):v&&v.isColor&&(p(v,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,T){let v=u(T);v&&(v.isCubeTexture||v.mapping===ja)?(c===void 0&&(c=new ft(new Pn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Tr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(em),c.material.toneMapped=pt.getTransfer(v.colorSpace)!==Tt,(h!==v||d!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new ft(new jt(2,2),new Qt({name:"BackgroundMaterial",uniforms:Tr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,a.material.toneMapped=pt.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=v,d=v.version,f=i.toneMapping),a.layers.enableAll(),b.unshift(a,a.geometry,a.material,0,0,null))}function p(b,T){b.getRGB(Rh,wf(i)),t.buffers.color.setClear(Rh.r,Rh.g,Rh.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,T=1){o.set(b),l=T,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(o,l)},render:m,addToRenderList:x,dispose:g}}function vv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(L,B,W,U,G){let Z=!1,V=d(L,U,W,B);r!==V&&(r=V,c(r.object)),Z=u(L,U,W,G),Z&&m(L,U,W,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(L,B,W,U),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function a(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,B,W,U){let G=U.wireframe===!0,Z=n[B.id];Z===void 0&&(Z={},n[B.id]=Z);let V=L.isInstancedMesh===!0?L.id:0,X=Z[V];X===void 0&&(X={},Z[V]=X);let te=X[W.id];te===void 0&&(te={},X[W.id]=te);let D=te[G];return D===void 0&&(D=f(a()),te[G]=D),D}function f(L){let B=[],W=[],U=[];for(let G=0;G<t;G++)B[G]=0,W[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:U,object:L,attributes:{},index:null}}function u(L,B,W,U){let G=r.attributes,Z=B.attributes,V=0,X=W.getAttributes();for(let te in X)if(X[te].location>=0){let z=G[te],H=Z[te];if(H===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),z===void 0||z.attribute!==H||H&&z.data!==H.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function m(L,B,W,U){let G={},Z=B.attributes,V=0,X=W.getAttributes();for(let te in X)if(X[te].location>=0){let z=Z[te];z===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));let H={};H.attribute=z,z&&z.data&&(H.data=z.data),G[te]=H,V++}r.attributes=G,r.attributesNum=V,r.index=U}function x(){let L=r.newAttributes;for(let B=0,W=L.length;B<W;B++)L[B]=0}function p(L){g(L,0)}function g(L,B){let W=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;W[L]=1,U[L]===0&&(i.enableVertexAttribArray(L),U[L]=1),G[L]!==B&&(i.vertexAttribDivisor(L,B),G[L]=B)}function b(){let L=r.newAttributes,B=r.enabledAttributes;for(let W=0,U=B.length;W<U;W++)B[W]!==L[W]&&(i.disableVertexAttribArray(W),B[W]=0)}function T(L,B,W,U,G,Z,V){V===!0?i.vertexAttribIPointer(L,B,W,G,Z):i.vertexAttribPointer(L,B,W,U,G,Z)}function v(L,B,W,U){x();let G=U.attributes,Z=W.getAttributes(),V=B.defaultAttributeValues;for(let X in Z){let te=Z[X];if(te.location>=0){let D=G[X];if(D===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(D=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(D=L.instanceColor)),D!==void 0){let z=D.normalized,H=D.itemSize,oe=e.get(D);if(oe===void 0)continue;let be=oe.buffer,q=oe.type,ee=oe.bytesPerElement,N=q===i.INT||q===i.UNSIGNED_INT||D.gpuType===Hc;if(D.isInterleavedBufferAttribute){let P=D.data,K=P.stride,le=D.offset;if(P.isInstancedInterleavedBuffer){for(let fe=0;fe<te.locationSize;fe++)g(te.location+fe,P.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let fe=0;fe<te.locationSize;fe++)p(te.location+fe);i.bindBuffer(i.ARRAY_BUFFER,be);for(let fe=0;fe<te.locationSize;fe++)T(te.location+fe,H/te.locationSize,q,z,K*ee,(le+H/te.locationSize*fe)*ee,N)}else{if(D.isInstancedBufferAttribute){for(let P=0;P<te.locationSize;P++)g(te.location+P,D.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let P=0;P<te.locationSize;P++)p(te.location+P);i.bindBuffer(i.ARRAY_BUFFER,be);for(let P=0;P<te.locationSize;P++)T(te.location+P,H/te.locationSize,q,z,H*ee,H/te.locationSize*P*ee,N)}}else if(V!==void 0){let z=V[X];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(te.location,z);break;case 3:i.vertexAttrib3fv(te.location,z);break;case 4:i.vertexAttrib4fv(te.location,z);break;default:i.vertexAttrib1fv(te.location,z)}}}}b()}function S(){E();for(let L in n){let B=n[L];for(let W in B){let U=B[W];for(let G in U){let Z=U[G];for(let V in Z)h(Z[V].object),delete Z[V];delete U[G]}}delete n[L]}}function y(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let W in B){let U=B[W];for(let G in U){let Z=U[G];for(let V in Z)h(Z[V].object),delete Z[V];delete U[G]}}delete n[L.id]}function A(L){for(let B in n){let W=n[B];for(let U in W){let G=W[U];if(G[L.id]===void 0)continue;let Z=G[L.id];for(let V in Z)h(Z[V].object),delete Z[V];delete G[L.id]}}}function _(L){for(let B in n){let W=n[B],U=L.isInstancedMesh===!0?L.id:0,G=W[U];if(G!==void 0){for(let Z in G){let V=G[Z];for(let X in V)h(V[X].object),delete V[X];delete G[Z]}delete W[U],Object.keys(W).length===0&&delete n[B]}}}function E(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function Mv(i,e,t){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),t.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),t.update(c,n,h))}function l(a,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function bv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==gi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let _=A===Ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Xn&&A!==mi&&!_&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(tt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:v,maxSamples:S,samples:y}}function Sv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ni,l=new st,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let b=r?0:n,T=b*4,v=g.clippingState||null;a.value=v,v=h(m,f,T,u);for(let S=0;S!==T;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=a.value,m!==!0||p===null){let g=u+x*4,b=f.matrixWorldInverse;l.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,v=u;T!==x;++T,v+=4)o.copy(d[T]).applyMatrix4(b,l),o.normal.toArray(p,v),p[v+3]=o.constant}a.value=p,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Do=4,wv=6,Tv=20,Av=256,ol=new zs,Lp=new Fe,Cf=null,Rf=0,If=0,Pf=!1,Ev=new k,Ar=new k,Ph=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Ev}=r;Cf=this._renderer.getRenderTarget(),Rf=this._renderer.getActiveCubeFace(),If=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,s,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Up(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Cf,Rf,If),this._renderer.xr.enabled=Pf,e.scissorTest=!1,Lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Vs||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cf=this._renderer.getRenderTarget(),Rf=this._renderer.getActiveCubeFace(),If=this._renderer.getActiveMipmapLevel(),Pf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Ri,format:gi,colorSpace:wa,depthBuffer:!1},s=Dp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dp(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Cv(r)),this._blurMaterial=Iv(r,e,t),this._ggxMaterial=Rv(r,e,t)}return s}_compileMaterial(e){let t=new ft(new Mt,e);this._renderer.compile(t,ol)}_sceneToCubeUV(e,t,n,s,r){let a=new Hn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,u=d.toneMapping;d.getClearColor(Lp),d.toneMapping=Ei,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ft(new Pn,new Pt({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,g=!1,b=e.background;b?b.isColor&&(p.color.copy(b),e.background=null,g=!0):(p.color.copy(Lp),g=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(a.up.set(0,c[T],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[T],r.y,r.z)):v===1?(a.up.set(0,0,c[T]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[T],r.z)):(a.up.set(0,c[T],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[T]));let S=this._cubeSize;Lo(s,v*S,T>2?S:0,S,S),d.setRenderTarget(s),g&&d.render(x,a),d.render(e,a)}d.toneMapping=u,d.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Vs||e.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Up());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let l=r.uniforms;l.envMap.value=e;let a=this._cubeSize;Lo(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[n];l.material=o;let a=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),f=c*1.25,u=d*f,{_lodMax:m}=this,x=this._sizeLods[n],p=3*x*(n>m-Do?n-m+Do:0),g=4*(this._cubeSize-x);a.envMap.value=e.texture,a.roughness.value=u,a.mipInt.value=m-t,Lo(r,p,g,3*x,2*x),s.setRenderTarget(r),s.render(l,ol),a.envMap.value=r.texture,a.roughness.value=0,a.mipInt.value=m-n,Lo(e,p,g,3*x,2*x),s.setRenderTarget(e),s.render(l,ol)}_blur(e,t,n,s){let r=this._pingPongRenderTarget,o=Math.min(s,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,n,o),this._blurPass(r,e,n,n,o)}_blurPass(e,t,n,s,r){let o=this._renderer,l=this._blurMaterial,a=this._lodMeshes[s];a.material=l;let c=l.uniforms;c.envMap.value=e.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[s],d=3*h*(s>this._lodMax-Do?s-this._lodMax+Do:0),f=4*(this._cubeSize-h);Lo(t,d,f,3*h,2*h),o.setRenderTarget(t),o.render(a,ol)}};function Cv(i){let e=[],t=[],n=i,s=i-Do+1+wv;for(let r=0;r<s;r++){let o=Math.pow(2,n);e.push(o);let l=1/(o-2),a=-l,c=1+l,h=[a,a,c,a,c,c,a,a,c,c,a,c],d=6,f=6,u=3,m=new Float32Array(u*f*d),x=new Float32Array(u*f*d);for(let g=0;g<d;g++){let b=g%3*2/3-1,T=g>2?0:-1,v=[b,T,0,b+2/3,T,0,b+2/3,T+1,0,b,T,0,b+2/3,T+1,0,b,T+1,0];m.set(v,u*f*g);for(let S=0;S<f;S++){let y=h[S*2]*2-1,A=h[S*2+1]*2-1;g===0?Ar.set(1,A,y):g===1?Ar.set(-y,1,-A):g===2?Ar.set(-y,A,1):g===3?Ar.set(-1,A,-y):g===4?Ar.set(-y,-1,A):Ar.set(y,A,-1),Ar.toArray(x,(g*f+S)*u)}}let p=new Mt;p.setAttribute("position",new Ft(m,u)),p.setAttribute("outputDirection",new Ft(x,u)),t.push(new ft(p,null)),n>Do&&n--}return{lodMeshes:t,sizeLods:e}}function Dp(i,e,t){let n=new Wn(i,e,t);return n.texture.mapping=ja,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Rv(i,e,t){return new Qt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Av,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Iv(i,e,t){return new Qt({name:"SphericalGaussianBlur",defines:{SAMPLES:Tv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Up(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Np(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Uh(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Lh=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Da(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:Zi});r.uniforms.tEquirect.value=t;let o=new ft(s,r),l=t.minFilter;return t.minFilter===Gs&&(t.minFilter=bn),new kc(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function Pv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===zc||u===Vc)if(e.has(f)){let m=e.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Lh(m.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let u=f.mapping,m=u===zc||u===Vc,x=u===Vs||u===Sr;if(m||x){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ph(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let b=f.image;return m&&b&&b.height>0||x&&b&&a(b)?(n===null&&(n=new Ph(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function l(f,u){return u===zc?f.mapping=Vs:u===Vc&&(f.mapping=Sr),f}function a(f){let u=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gr("WebGLRenderer: "+n+" extension not supported."),s}}}function Dv(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function a(d){let f=d.attributes;for(let u in f)e.update(f[u],i.ARRAY_BUFFER)}function c(d){let f=[],u=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(u!==null){let b=u.array;x=u.version;for(let T=0,v=b.length;T<v;T+=3){let S=b[T+0],y=b[T+1],A=b[T+2];f.push(S,y,y,A,A,S)}}else{let b=m.array;x=m.version;for(let T=0,v=b.length/3-1;T<v;T+=3){let S=T+0,y=T+1,A=T+2;f.push(S,y,y,A,A,S)}}let p=new(m.count>=65535?Ia:Ra)(f,1);p.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,p)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&c(d)}else c(d);return r.get(d)}return{get:l,update:a,getWireframeAttribute:h}}function Uv(i,e,t){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,d*o,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let x=0;for(let p=0;p<u;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function Nv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fv(i,e,t){let n=new WeakMap,s=new Yt;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==d){let E=function(){A.dispose(),n.delete(l),l.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let u=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],T=0;u===!0&&(T=1),m===!0&&(T=2),x===!0&&(T=3);let v=l.attributes.position.count*T,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*S*4*d),A=new Ea(y,v,S,d);A.type=mi,A.needsUpdate=!0;let _=T*4;for(let I=0;I<d;I++){let L=p[I],B=g[I],W=b[I],U=v*S*4*I;for(let G=0;G<L.count;G++){let Z=G*_;u===!0&&(s.fromBufferAttribute(L,G),y[U+Z+0]=s.x,y[U+Z+1]=s.y,y[U+Z+2]=s.z,y[U+Z+3]=0),m===!0&&(s.fromBufferAttribute(B,G),y[U+Z+4]=s.x,y[U+Z+5]=s.y,y[U+Z+6]=s.z,y[U+Z+7]=0),x===!0&&(s.fromBufferAttribute(W,G),y[U+Z+8]=s.x,y[U+Z+9]=s.y,y[U+Z+10]=s.z,y[U+Z+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:A,size:new Ee(v,S)},n.set(l,f),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=l.morphTargetsRelative?1:1-u;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ov(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:l}}var kv={[of]:"LINEAR_TONE_MAPPING",[af]:"REINHARD_TONE_MAPPING",[lf]:"CINEON_TONE_MAPPING",[cf]:"ACES_FILMIC_TONE_MAPPING",[uf]:"AGX_TONE_MAPPING",[ff]:"NEUTRAL_TONE_MAPPING",[hf]:"CUSTOM_TONE_MAPPING"};function Bv(i,e,t,n,s,r){let o=new Wn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=new Mt;c.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new je([0,2,0,0,2,0],2));let h=new wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ft(c,h),f=new zs(-1,1,1,-1,0,1),u=null,m=null,x=!1,p,g=null,b=[],T=!1;this.setSize=function(v,S){o.setSize(v,S),l!==null&&l.setSize(v,S),a!==null&&a.setSize(v,S);for(let y=0;y<b.length;y++){let A=b[y];A.setSize&&A.setSize(v,S)}},this.setEffects=function(v){b=v,T=b.length>0&&b[0].isRenderPass===!0;let S=o.width,y=o.height;b.length>0&&l===null&&(l=new Wn(S,y,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),a=new Wn(S,y,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<b.length;A++){let _=b[A];_.setSize&&_.setSize(S,y)}},this.begin=function(v,S){if(x||v.toneMapping===Ei&&b.length===0)return!1;if(g=S,S!==null){let y=S.width,A=S.height;(o.width!==y||o.height!==A)&&this.setSize(y,A)}return T===!1&&v.setRenderTarget(o),p=v.toneMapping,v.toneMapping=Ei,!0},this.hasRenderPass=function(){return T},this.end=function(v,S){v.toneMapping=p,x=!0;let y=o,A=l;for(let _=0;_<b.length;_++){let E=b[_];E.enabled!==!1&&(E.render(v,A,y,S),E.needsSwap!==!1&&(y=A,A=A===l?a:l))}if(u!==v.outputColorSpace||m!==v.toneMapping){u=v.outputColorSpace,m=v.toneMapping,h.defines={},pt.getTransfer(u)===Tt&&(h.defines.SRGB_TRANSFER="");let _=kv[m];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(g),v.render(d,f),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c.dispose(),h.dispose()}}var tm=new Bn,Uf=new Fs(1,1),nm=new Ea,im=new gc,sm=new Da,Fp=[],Op=[],kp=new Float32Array(16),Bp=new Float32Array(9),zp=new Float32Array(4);function No(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fp[s];if(r===void 0&&(r=new Float32Array(s),Fp[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nh(i,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;zp.set(n),i.uniformMatrix2fv(this.addr,!1,zp),hn(t,n)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Bp.set(n),i.uniformMatrix3fv(this.addr,!1,Bp),hn(t,n)}}function qv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),hn(t,n)}}function Yv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function $v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function eM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function tM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=t.isReversedDepthBuffer()?Ch:Eh,r=Uf):r=tm,t.setTexture2D(e||r,s)}function nM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||im,s)}function iM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sm,s)}function sM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nm,s)}function rM(i){switch(i){case 5126:return zv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return $v;case 35669:case 35673:return Jv;case 5125:return Kv;case 36294:return jv;case 36295:return Qv;case 36296:return eM;case 35678:case 36198:case 36298:case 36306:case 35682:return tM;case 35679:case 36299:case 36307:return nM;case 35680:case 36300:case 36308:case 36293:return iM;case 36289:case 36303:case 36311:case 36292:return sM}}function oM(i,e){i.uniform1fv(this.addr,e)}function aM(i,e){let t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function lM(i,e){let t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function cM(i,e){let t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function hM(i,e){let t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uM(i,e){let t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fM(i,e){let t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dM(i,e){i.uniform1iv(this.addr,e)}function pM(i,e){i.uniform2iv(this.addr,e)}function mM(i,e){i.uniform3iv(this.addr,e)}function gM(i,e){i.uniform4iv(this.addr,e)}function xM(i,e){i.uniform1uiv(this.addr,e)}function _M(i,e){i.uniform2uiv(this.addr,e)}function yM(i,e){i.uniform3uiv(this.addr,e)}function vM(i,e){i.uniform4uiv(this.addr,e)}function MM(i,e,t){let n=this.cache,s=e.length,r=Nh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uf:o=tm;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function bM(i,e,t){let n=this.cache,s=e.length,r=Nh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||im,r[o])}function SM(i,e,t){let n=this.cache,s=e.length,r=Nh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sm,r[o])}function wM(i,e,t){let n=this.cache,s=e.length,r=Nh(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nm,r[o])}function TM(i){switch(i){case 5126:return oM;case 35664:return aM;case 35665:return lM;case 35666:return cM;case 35674:return hM;case 35675:return uM;case 35676:return fM;case 5124:case 35670:return dM;case 35667:case 35671:return pM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return xM;case 36294:return _M;case 36295:return yM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return wM}}var Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rM(t.type)}},Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TM(t.type)}},Of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Lf=/(\w+)(\])?(\[|\.)?/g;function Vp(i,e){i.seq.push(e),i.map[e.id]=e}function AM(i,e,t){let n=i.name,s=n.length;for(Lf.lastIndex=0;;){let r=Lf.exec(n),o=Lf.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Vp(t,c===void 0?new Nf(l,i,e):new Ff(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new Of(l),Vp(t,d)),t=d}}}var Uo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),a=e.getUniformLocation(t,l.name);AM(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var EM=37297,CM=0;function RM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var Hp=new st;function IM(i){pt._getMatrix(Hp,pt.workingColorSpace,i);let e=`mat3( ${Hp.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Ta:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+RM(i.getShaderSource(e),l)}else return r}function PM(i,e){let t=IM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var LM={[of]:"Linear",[af]:"Reinhard",[lf]:"Cineon",[cf]:"ACESFilmic",[uf]:"AgX",[ff]:"Neutral",[hf]:"Custom"};function DM(i,e){let t=LM[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ih=new k;function UM(){pt.getLuminanceCoefficients(Ih);let i=Ih.x.toFixed(4),e=Ih.y.toFixed(4),t=Ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ll).join(`
`)}function FM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function OM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function ll(i){return i!==""}function Xp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kM=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(i){return i.replace(kM,zM)}var BM=new Map;function zM(i,e){let t=at[e];if(t===void 0){let n=BM.get(e);if(n!==void 0)t=at[n],tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return kf(t)}var VM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(i){return i.replace(VM,GM)}function GM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var HM={[Mr]:"SHADOWMAP_TYPE_PCF",[Co]:"SHADOWMAP_TYPE_VSM"};function WM(i){return HM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XM={[Vs]:"ENVMAP_TYPE_CUBE",[Sr]:"ENVMAP_TYPE_CUBE",[ja]:"ENVMAP_TYPE_CUBE_UV"};function qM(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":XM[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var YM={[Sr]:"ENVMAP_MODE_REFRACTION"};function ZM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":YM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $M={[rf]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[lp]:"ENVMAP_BLENDING_ADD"};function JM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":$M[i.combine]||"ENVMAP_BLENDING_NONE"}function KM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,a=WM(t),c=qM(t),h=ZM(t),d=JM(t),f=KM(t),u=NM(t),m=FM(r),x=s.createProgram(),p,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ll).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ll).join(`
`),g.length>0&&(g+=`
`)):(p=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ll).join(`
`),g=[Zp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?at.tonemapping_pars_fragment:"",t.toneMapping!==Ei?DM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,PM("linearToOutputTexel",t.outputColorSpace),UM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ll).join(`
`)),o=kf(o),o=Xp(o,t),o=qp(o,t),l=kf(l),l=Xp(l,t),l=qp(l,t),o=Yp(o),l=Yp(l),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=b+p+o,v=b+g+l,S=Gp(s,s.VERTEX_SHADER,T),y=Gp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(L){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(y)||"",G=B.trim(),Z=W.trim(),V=U.trim(),X=!0,te=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,y);else{let D=Wp(s,S,"vertex"),z=Wp(s,y,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+D+`
`+z)}else G!==""?tt("WebGLProgram: Program Info Log:",G):(Z===""||V==="")&&(te=!1);te&&(L.diagnostics={runnable:X,programLog:G,vertexShader:{log:Z,prefix:p},fragmentShader:{log:V,prefix:g}})}s.deleteShader(S),s.deleteShader(y),_=new Uo(s,x),E=OM(s,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,EM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=y,this}var QM=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zf(e),t.set(e,n)),n}},zf=class{constructor(e){this.id=QM++,this.code=e,this.usedTimes=0}};function eb(i){return i===Ws||i===sl||i===rl}function tb(i,e,t,n,s,r){let o=new vo,l=new Bf,a=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f=n.precision,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return a.add(_),_===0?"uv":`uv${_}`}function x(_,E,I,L,B,W){let U=L.fog,G=B.geometry,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||Z,V),te=X&&X.mapping===ja?X.image.height:null,D=u[_.type];_.precision!==null&&(f=n.getMaxPrecision(_.precision),f!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,H=z!==void 0?z.length:0,oe=0;G.morphAttributes.position!==void 0&&(oe=1),G.morphAttributes.normal!==void 0&&(oe=2),G.morphAttributes.color!==void 0&&(oe=3);let be,q,ee,N;if(D){let kt=Ki[D];be=kt.vertexShader,q=kt.fragmentShader}else{be=_.vertexShader,q=_.fragmentShader;let kt=l.getVertexShaderStage(_),St=l.getFragmentShaderStage(_);l.update(_,kt,St),ee=kt.id,N=St.id}let P=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),le=B.isInstancedMesh===!0,fe=B.isBatchedMesh===!0,Se=!!_.map,Te=!!_.matcap,re=!!X,se=!!_.aoMap,ae=!!_.lightMap,ue=!!_.bumpMap&&_.wireframe===!1,xe=!!_.normalMap,me=!!_.displacementMap,F=!!_.emissiveMap,J=!!_.metalnessMap,ie=!!_.roughnessMap,w=_.anisotropy>0,ve=_.clearcoat>0,we=_.dispersion>0,C=_.retroreflectivity>0,M=_.iridescence>0,O=_.sheen>0,Y=_.transmission>0,Q=w&&!!_.anisotropyMap,_e=ve&&!!_.clearcoatMap,ye=ve&&!!_.clearcoatNormalMap,de=ve&&!!_.clearcoatRoughnessMap,ge=M&&!!_.iridescenceMap,Re=M&&!!_.iridescenceThicknessMap,We=O&&!!_.sheenColorMap,Le=O&&!!_.sheenRoughnessMap,Pe=!!_.specularMap,$e=!!_.specularColorMap,et=!!_.specularIntensityMap,rt=Y&&!!_.transmissionMap,j=Y&&!!_.thicknessMap,De=!!_.gradientMap,Me=!!_.alphaMap,Ue=_.alphaTest>0,Ve=!!_.alphaHash,Ae=!!_.extensions,Ke=Ei;_.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let Ze={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:be,fragmentShader:q,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:N,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:fe,batchingColor:fe&&B._colorsTexture!==null,instancing:le,instancingColor:le&&B.instanceColor!==null,instancingMorph:le&&B.morphTexture!==null,outputColorSpace:P===null?i.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Se,matcap:Te,envMap:re,envMapMode:re&&X.mapping,envMapCubeUVHeight:te,aoMap:se,lightMap:ae,bumpMap:ue,normalMap:xe,displacementMap:me,emissiveMap:F,normalMapObjectSpace:xe&&_.normalMapType===up,normalMapTangentSpace:xe&&_.normalMapType===Ah,packedNormalMap:xe&&_.normalMapType===Ah&&eb(_.normalMap.format),metalnessMap:J,roughnessMap:ie,anisotropy:w,anisotropyMap:Q,clearcoat:ve,clearcoatMap:_e,clearcoatNormalMap:ye,clearcoatRoughnessMap:de,dispersion:we,retroreflection:C,iridescence:M,iridescenceMap:ge,iridescenceThicknessMap:Re,sheen:O,sheenColorMap:We,sheenRoughnessMap:Le,specularMap:Pe,specularColorMap:$e,specularIntensityMap:et,transmission:Y,transmissionMap:rt,thicknessMap:j,gradientMap:De,opaque:_.transparent===!1&&_.blending===$i&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ue,alphaHash:Ve,combine:_.combine,mapUv:Se&&m(_.map.channel),aoMapUv:se&&m(_.aoMap.channel),lightMapUv:ae&&m(_.lightMap.channel),bumpMapUv:ue&&m(_.bumpMap.channel),normalMapUv:xe&&m(_.normalMap.channel),displacementMapUv:me&&m(_.displacementMap.channel),emissiveMapUv:F&&m(_.emissiveMap.channel),metalnessMapUv:J&&m(_.metalnessMap.channel),roughnessMapUv:ie&&m(_.roughnessMap.channel),anisotropyMapUv:Q&&m(_.anisotropyMap.channel),clearcoatMapUv:_e&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:We&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Le&&m(_.sheenRoughnessMap.channel),specularMapUv:Pe&&m(_.specularMap.channel),specularColorMapUv:$e&&m(_.specularColorMap.channel),specularIntensityMapUv:et&&m(_.specularIntensityMap.channel),transmissionMapUv:rt&&m(_.transmissionMap.channel),thicknessMapUv:j&&m(_.thicknessMap.channel),alphaMapUv:Me&&m(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(xe||w),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Se||Me),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&xe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:K,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:oe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Se&&_.map.isVideoTexture===!0&&pt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:F&&_.emissiveMap.isVideoTexture===!0&&pt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Lt,flipSided:_.side===Vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ae&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&_.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=a.has(1),Ze.vertexUv2s=a.has(2),Ze.vertexUv3s=a.has(3),a.clear(),Ze}function p(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(E,_),b(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function b(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function T(_){let E=u[_.type],I;if(E){let L=Ki[E];I=Rp.clone(L.uniforms)}else I=_.uniforms;return I}function v(_,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new jM(i,E,_,s),c.push(I),h.set(E,I)),I}function S(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){l.remove(_)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:T,acquireProgram:v,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:A}}function nb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ib(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $p(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function l(f,u,m,x,p,g){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[e]=b):(b.id=f.id,b.object=f,b.geometry=u,b.material=m,b.materialVariant=o(f),b.groupOrder=x,b.renderOrder=f.renderOrder,b.z=p,b.group=g),e++,b}function a(f,u,m,x,p,g,b){b.reversedDepth===!0&&(p=-p);let T=l(f,u,m,x,p,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(f,u,m,x,p,g){let b=l(f,u,m,x,p,g);m.transmission>0?n.unshift(b):m.transparent===!0?s.unshift(b):t.unshift(b)}function h(f,u){t.length>1&&t.sort(f||ib),n.length>1&&n.sort(u||$p),s.length>1&&s.sort(u||$p)}function d(){for(let f=e,u=i.length;f<u;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function sb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jp,i.set(n,[o])):s>=r.length?(o=new Jp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function rb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Fe};break;case"SpotLight":t={position:new k,direction:new k,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function ob(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ab=0;function lb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cb(i){let e=new rb,t=ob(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Rt,o=new Rt;function l(c){let h=0,d=0,f=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let u=0,m=0,x=0,p=0,g=0,b=0,T=0,v=0,S=0,y=0,A=0,_=0,E=0,I=0;c.sort(lb);for(let B=0,W=c.length;B<W;B++){let U=c[B],G=U.color,Z=U.intensity,V=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ws?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*Z,d+=G.g*Z,f+=G.b*Z;else if(U.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(U.sh.coefficients[te],Z);I++}else if(U.isSunLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let D=U.shadow,z=t.get(U);z.shadowIntensity=D.intensity,z.shadowBias=D.bias,z.shadowNormalBias=D.normalBias,z.shadowRadius=D.radius,z.shadowMapSize.copy(D.mapSize).multiply(D.getFrameExtents()),n.sunShadow[m]=z,n.sunShadowMap[m]=X;let H=D.getViewportCount();for(let oe=0;oe<H;oe++)n.sunShadowMatrix[x+oe]=D.getMatrix(oe),n.sunShadowCascade[x+oe]=D._cascadeData[oe];x+=H,m++}n.sun[u]=te,u++}else if(U.isDirectionalLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let D=U.shadow,z=t.get(U);z.shadowIntensity=D.intensity,z.shadowBias=D.bias,z.shadowNormalBias=D.normalBias,z.shadowRadius=D.radius,z.shadowMapSize=D.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=U.shadow.matrix,S++}n.directional[p]=te,p++}else if(U.isSpotLight){let te=e.get(U);te.position.setFromMatrixPosition(U.matrixWorld),te.color.copy(G).multiplyScalar(Z),te.distance=V,te.coneCos=Math.cos(U.angle),te.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),te.decay=U.decay,n.spot[b]=te;let D=U.shadow;if(U.map&&(n.spotLightMap[_]=U.map,_++,D.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[b]=D.matrix,U.castShadow){let z=t.get(U);z.shadowIntensity=D.intensity,z.shadowBias=D.bias,z.shadowNormalBias=D.normalBias,z.shadowRadius=D.radius,z.shadowMapSize=D.mapSize,n.spotShadow[b]=z,n.spotShadowMap[b]=X,A++}b++}else if(U.isRectAreaLight){let te=e.get(U);te.color.copy(G).multiplyScalar(Z),te.halfWidth.set(U.width*.5,0,0),te.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=te,T++}else if(U.isPointLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),te.distance=U.distance,te.decay=U.decay,U.castShadow){let D=U.shadow,z=t.get(U);z.shadowIntensity=D.intensity,z.shadowBias=D.bias,z.shadowNormalBias=D.normalBias,z.shadowRadius=D.radius,z.shadowMapSize=D.mapSize,z.shadowCameraNear=D.camera.near,z.shadowCameraFar=D.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=U.shadow.matrix,y++}n.point[g]=te,g++}else if(U.isHemisphereLight){let te=e.get(U);te.skyColor.copy(U.color).multiplyScalar(Z),te.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[v]=te,v++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.sunLength!==u||L.directionalLength!==p||L.pointLength!==g||L.spotLength!==b||L.rectAreaLength!==T||L.hemiLength!==v||L.numSunShadows!==m||L.numDirectionalShadows!==S||L.numPointShadows!==y||L.numSpotShadows!==A||L.numSpotMaps!==_||L.numLightProbes!==I)&&(n.sun.length=u,n.directional.length=p,n.spot.length=b,n.rectArea.length=T,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+_-E,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,L.sunLength=u,L.directionalLength=p,L.pointLength=g,L.spotLength=b,L.rectAreaLength=T,L.hemiLength=v,L.numSunShadows=m,L.numDirectionalShadows=S,L.numPointShadows=y,L.numSpotShadows=A,L.numSpotMaps=_,L.numLightProbes=I,n.version=ab++)}function a(c,h){let d=0,f=0,u=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let v=c[b];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(v.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:l,setupView:a,state:n}}function Kp(i){let e=new cb(i),t=[],n=[],s=[];function r(f){d.camera=f,t.length=0,n.length=0,s.length=0}function o(f){t.push(f)}function l(f){n.push(f)}function a(f){s.push(f)}function c(){e.setup(t)}function h(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:l,pushLightProbeGrid:a}}function hb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new Kp(i),e.set(s,[l])):r>=o.length?(l=new Kp(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var ub=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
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
}`,db=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],pb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],jp=new Rt,al=new k,Df=new k;function mb(i,e,t){let n=new So,s=new Ee,r=new Ee,o=new Yt,l=new Tc,a=new Ac,c={},h=t.maxTextureSize,d={[Yi]:Vn,[Vn]:Yi,[Lt]:Lt},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:ub,fragmentShader:fb}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(y,A,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===G0&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let E=i.getRenderTarget(),I=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Zi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let W=g!==this.type;W&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=y.length;U<G;U++){let Z=y[U],V=Z.shadow;if(V===void 0){tt("WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let X=V.getFrameExtents();s.multiply(X),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,V.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=te,V.map===null||W===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Co){if(Z.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Wn(s.x,s.y,{format:Ws,type:Ri,minFilter:bn,magFilter:bn,generateMipmaps:!1}),V.map.texture.name=Z.name+".shadowMap",V.map.depthTexture=new Fs(s.x,s.y,mi),V.map.depthTexture.name=Z.name+".shadowMapDepth",V.map.depthTexture.format=Gi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=mn,V.map.depthTexture.magFilter=mn}else Z.isPointLight?(V.map=new Lh(s.x),V.map.depthTexture=new xc(s.x,Ci)):(V.map=new Wn(s.x,s.y),V.map.depthTexture=new Fs(s.x,s.y,Ci)),V.map.depthTexture.name=Z.name+".shadowMap",V.map.depthTexture.format=Gi,this.type===Mr?(V.map.depthTexture.compareFunction=te?Ch:Eh,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=mn,V.map.depthTexture.magFilter=mn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let D=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Z.isPointLight!==!0&&V.updateMatrices(Z,_);for(let z=0;z<D;z++){let H=V.getCamera(z);if(Z.isPointLight){let oe=V.camera,be=V.matrix,q=Z.distance||oe.far;q!==oe.far&&(oe.far=q,oe.updateProjectionMatrix()),al.setFromMatrixPosition(Z.matrixWorld),oe.position.copy(al),Df.copy(oe.position),Df.add(db[z]),oe.up.copy(pb[z]),oe.lookAt(Df),oe.updateMatrixWorld(),be.makeTranslation(-al.x,-al.y,-al.z),jp.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),V._frustum.setFromProjectionMatrix(jp,oe.coordinateSystem,oe.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,z),i.clear();else{z===0&&(i.setRenderTarget(V.map),i.clear());let oe=V.getViewport(z);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),B.viewport(o)}n=V.getFrustum(z),v(A,_,H,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Co&&b(V,_),V.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(E,I,L)};function b(y,A){let _=e.update(x);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new Wn(s.x,s.y,{format:Ws,type:Ri}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(A,null,_,f,x,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(A,null,_,u,x,null)}function T(y,A,_,E){let I=null,L=_.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(L!==void 0)I=L;else if(I=_.isPointLight===!0?a:l,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=I.uuid,W=A.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let G=U[W];G===void 0&&(G=I.clone(),U[W]=G,A.addEventListener("dispose",S)),I=G}if(I.visible=A.visible,I.wireframe=A.wireframe,E===Co?I.side=A.shadowSide!==null?A.shadowSide:A.side:I.side=A.shadowSide!==null?A.shadowSide:d[A.side],I.alphaMap=A.alphaMap,I.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,I.map=A.map,I.clipShadows=A.clipShadows,I.clippingPlanes=A.clippingPlanes,I.clipIntersection=A.clipIntersection,I.displacementMap=A.displacementMap,I.displacementScale=A.displacementScale,I.displacementBias=A.displacementBias,I.wireframeLinewidth=A.wireframeLinewidth,I.linewidth=A.linewidth,_.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let B=i.properties.get(I);B.light=_}return I}function v(y,A,_,E,I){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&I===Co)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,y.matrixWorld);let W=e.update(y),U=y.material;if(Array.isArray(U)){let G=W.groups;for(let Z=0,V=G.length;Z<V;Z++){let X=G[Z],te=U[X.materialIndex];if(te&&te.visible){let D=T(y,te,E,I);y.onBeforeShadow(i,y,A,_,W,D,X),i.renderBufferDirect(_,null,W,D,y,X),y.onAfterShadow(i,y,A,_,W,D,X)}}}else if(U.visible){let G=T(y,U,E,I);y.onBeforeShadow(i,y,A,_,W,G,null),i.renderBufferDirect(_,null,W,G,y,null),y.onAfterShadow(i,y,A,_,W,G,null)}}let B=y.children;for(let W=0,U=B.length;W<U;W++)v(B[W],A,_,E,I)}function S(y){y.target.removeEventListener("dispose",S);for(let _ in c){let E=c[_],I=y.target.uuid;I in E&&(E[I].dispose(),delete E[I])}}}function gb(i,e){function t(){let j=!1,De=new Yt,Me=null,Ue=new Yt(0,0,0,0);return{setMask:function(Ve){Me!==Ve&&!j&&(i.colorMask(Ve,Ve,Ve,Ve),Me=Ve)},setLocked:function(Ve){j=Ve},setClear:function(Ve,Ae,Ke,Ze,kt){kt===!0&&(Ve*=Ze,Ae*=Ze,Ke*=Ze),De.set(Ve,Ae,Ke,Ze),Ue.equals(De)===!1&&(i.clearColor(Ve,Ae,Ke,Ze),Ue.copy(De))},reset:function(){j=!1,Me=null,Ue.set(-1,0,0,0)}}}function n(){let j=!1,De=!1,Me=null,Ue=null,Ve=null;return{setReversed:function(Ae){if(De!==Ae){let Ke=e.get("EXT_clip_control");Ae?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),De=Ae;let Ze=Ve;Ve=null,this.setClear(Ze)}},getReversed:function(){return De},setTest:function(Ae){Ae?P(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Ae){Me!==Ae&&!j&&(i.depthMask(Ae),Me=Ae)},setFunc:function(Ae){if(De&&(Ae=Sp[Ae]),Ue!==Ae){switch(Ae){case sc:i.depthFunc(i.NEVER);break;case rc:i.depthFunc(i.ALWAYS);break;case oc:i.depthFunc(i.LESS);break;case mo:i.depthFunc(i.LEQUAL);break;case ac:i.depthFunc(i.EQUAL);break;case lc:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=Ae}},setLocked:function(Ae){j=Ae},setClear:function(Ae){Ve!==Ae&&(Ve=Ae,De&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){j=!1,Me=null,Ue=null,Ve=null,De=!1}}}function s(){let j=!1,De=null,Me=null,Ue=null,Ve=null,Ae=null,Ke=null,Ze=null,kt=null;return{setTest:function(St){j||(St?P(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(St){De!==St&&!j&&(i.stencilMask(St),De=St)},setFunc:function(St,vi,Fi){(Me!==St||Ue!==vi||Ve!==Fi)&&(i.stencilFunc(St,vi,Fi),Me=St,Ue=vi,Ve=Fi)},setOp:function(St,vi,Fi){(Ae!==St||Ke!==vi||Ze!==Fi)&&(i.stencilOp(St,vi,Fi),Ae=St,Ke=vi,Ze=Fi)},setLocked:function(St){j=St},setClear:function(St){kt!==St&&(i.clearStencil(St),kt=St)},reset:function(){j=!1,De=null,Me=null,Ue=null,Ve=null,Ae=null,Ke=null,Ze=null,kt=null}}}let r=new t,o=new n,l=new s,a=new WeakMap,c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],x=null,p=!1,g=null,b=null,T=null,v=null,S=null,y=null,A=null,_=new Fe(0,0,0),E=0,I=!1,L=null,B=null,W=null,U=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,X=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(te)[1]),V=X>=1):te.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),V=X>=2);let D=null,z={},H=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),be=new Yt().fromArray(H),q=new Yt().fromArray(oe);function ee(j,De,Me,Ue){let Ve=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(j,Ae),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<Me;Ke++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(De,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Ve):i.texImage2D(De+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ve);return Ae}let N={};N[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),P(i.DEPTH_TEST),o.setFunc(mo),ue(!1),xe(Qu),P(i.CULL_FACE),se(Zi);function P(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function K(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function le(j,De){return f[j]!==De?(i.bindFramebuffer(j,De),f[j]=De,j===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=De),j===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=De),!0):!1}function fe(j,De){let Me=m,Ue=!1;if(j){Me=u.get(De),Me===void 0&&(Me=[],u.set(De,Me));let Ve=j.textures;if(Me.length!==Ve.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ke=Ve.length;Ae<Ke;Ae++)Me[Ae]=i.COLOR_ATTACHMENT0+Ae;Me.length=Ve.length,Ue=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Me)}function Se(j){return x!==j?(i.useProgram(j),x=j,!0):!1}let Te={[br]:i.FUNC_ADD,[W0]:i.FUNC_SUBTRACT,[X0]:i.FUNC_REVERSE_SUBTRACT};Te[q0]=i.MIN,Te[Y0]=i.MAX;let re={[Z0]:i.ZERO,[$0]:i.ONE,[J0]:i.SRC_COLOR,[nf]:i.SRC_ALPHA,[np]:i.SRC_ALPHA_SATURATE,[ep]:i.DST_COLOR,[j0]:i.DST_ALPHA,[K0]:i.ONE_MINUS_SRC_COLOR,[sf]:i.ONE_MINUS_SRC_ALPHA,[tp]:i.ONE_MINUS_DST_COLOR,[Q0]:i.ONE_MINUS_DST_ALPHA,[ip]:i.CONSTANT_COLOR,[sp]:i.ONE_MINUS_CONSTANT_COLOR,[rp]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function se(j,De,Me,Ue,Ve,Ae,Ke,Ze,kt,St){if(j===Zi){p===!0&&(K(i.BLEND),p=!1);return}if(p===!1&&(P(i.BLEND),p=!0),j!==H0){if(j!==g||St!==I){if((b!==br||S!==br)&&(i.blendEquation(i.FUNC_ADD),b=br,S=br),St)switch(j){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",j);break}else switch(j){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ef:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tf:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",j);break}T=null,v=null,y=null,A=null,_.set(0,0,0),E=0,g=j,I=St}return}Ve=Ve||De,Ae=Ae||Me,Ke=Ke||Ue,(De!==b||Ve!==S)&&(i.blendEquationSeparate(Te[De],Te[Ve]),b=De,S=Ve),(Me!==T||Ue!==v||Ae!==y||Ke!==A)&&(i.blendFuncSeparate(re[Me],re[Ue],re[Ae],re[Ke]),T=Me,v=Ue,y=Ae,A=Ke),(Ze.equals(_)===!1||kt!==E)&&(i.blendColor(Ze.r,Ze.g,Ze.b,kt),_.copy(Ze),E=kt),g=j,I=!1}function ae(j,De){j.side===Lt?K(i.CULL_FACE):P(i.CULL_FACE);let Me=j.side===Vn;De&&(Me=!Me),ue(Me),j.blending===$i&&j.transparent===!1?se(Zi):se(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);let Ue=j.stencilWrite;l.setTest(Ue),Ue&&(l.setMask(j.stencilWriteMask),l.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),l.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),F(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(j){L!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),L=j)}function xe(j){j!==z0?(P(i.CULL_FACE),j!==B&&(j===Qu?i.cullFace(i.BACK):j===V0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),B=j}function me(j){j!==W&&(V&&i.lineWidth(j),W=j)}function F(j,De,Me){j?(P(i.POLYGON_OFFSET_FILL),(U!==De||G!==Me)&&(U=De,G=Me,o.getReversed()&&(De=-De),i.polygonOffset(De,Me))):K(i.POLYGON_OFFSET_FILL)}function J(j){j?P(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function ie(j){j===void 0&&(j=i.TEXTURE0+Z-1),D!==j&&(i.activeTexture(j),D=j)}function w(j,De,Me){Me===void 0&&(D===null?Me=i.TEXTURE0+Z-1:Me=D);let Ue=z[Me];Ue===void 0&&(Ue={type:void 0,texture:void 0},z[Me]=Ue),(Ue.type!==j||Ue.texture!==De)&&(D!==Me&&(i.activeTexture(Me),D=Me),i.bindTexture(j,De||N[j]),Ue.type=j,Ue.texture=De)}function ve(){let j=z[D];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(j){it("WebGLState:",j)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(j){it("WebGLState:",j)}}function M(){try{i.texSubImage2D(...arguments)}catch(j){it("WebGLState:",j)}}function O(){try{i.texSubImage3D(...arguments)}catch(j){it("WebGLState:",j)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(j){it("WebGLState:",j)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(j){it("WebGLState:",j)}}function _e(){try{i.texStorage2D(...arguments)}catch(j){it("WebGLState:",j)}}function ye(){try{i.texStorage3D(...arguments)}catch(j){it("WebGLState:",j)}}function de(){try{i.texImage2D(...arguments)}catch(j){it("WebGLState:",j)}}function ge(){try{i.texImage3D(...arguments)}catch(j){it("WebGLState:",j)}}function Re(j){return d[j]!==void 0?d[j]:i.getParameter(j)}function We(j,De){d[j]!==De&&(i.pixelStorei(j,De),d[j]=De)}function Le(j){be.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),be.copy(j))}function Pe(j){q.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),q.copy(j))}function $e(j,De){let Me=c.get(De);Me===void 0&&(Me=new WeakMap,c.set(De,Me));let Ue=Me.get(j);Ue===void 0&&(Ue=i.getUniformBlockIndex(De,j.name),Me.set(j,Ue))}function et(j,De){let Ue=c.get(De).get(j);a.get(De)!==Ue&&(i.uniformBlockBinding(De,Ue,j.__bindingPointIndex),a.set(De,Ue))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},D=null,z={},f={},u=new WeakMap,m=[],x=null,p=!1,g=null,b=null,T=null,v=null,S=null,y=null,A=null,_=new Fe(0,0,0),E=0,I=!1,L=null,B=null,W=null,U=null,G=null,be.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:P,disable:K,bindFramebuffer:le,drawBuffers:fe,useProgram:Se,setBlending:se,setMaterial:ae,setFlipSided:ue,setCullFace:xe,setLineWidth:me,setPolygonOffset:F,setScissorTest:J,activeTexture:ie,bindTexture:w,unbindTexture:ve,compressedTexImage2D:we,compressedTexImage3D:C,texImage2D:de,texImage3D:ge,pixelStorei:We,getParameter:Re,updateUBOMapping:$e,uniformBlockBinding:et,texStorage2D:_e,texStorage3D:ye,texSubImage2D:M,texSubImage3D:O,compressedTexSubImage2D:Y,compressedTexSubImage3D:Q,scissor:Le,viewport:Pe,reset:rt}}function xb(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d=new Set,f,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return m?new OffscreenCanvas(C,M):Aa("canvas")}function p(C,M,O){let Y=1,Q=we(C);if((Q.width>O||Q.height>O)&&(Y=O/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _e=Math.floor(Y*Q.width),ye=Math.floor(Y*Q.height);f===void 0&&(f=x(_e,ye));let de=M?x(_e,ye):f;return de.width=_e,de.height=ye,de.getContext("2d").drawImage(C,0,0,_e,ye),tt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+_e+"x"+ye+")."),de}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function g(C){return C.generateMipmaps}function b(C){i.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,M,O,Y,Q,_e=!1){if(C!==null){if(i[C]!==void 0)return i[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;Y&&(ye=e.get("EXT_texture_norm16"),ye||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=M;if(M===i.RED&&(O===i.FLOAT&&(de=i.R32F),O===i.HALF_FLOAT&&(de=i.R16F),O===i.UNSIGNED_BYTE&&(de=i.R8),O===i.UNSIGNED_SHORT&&ye&&(de=ye.R16_EXT),O===i.SHORT&&ye&&(de=ye.R16_SNORM_EXT)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(de=i.R8UI),O===i.UNSIGNED_SHORT&&(de=i.R16UI),O===i.UNSIGNED_INT&&(de=i.R32UI),O===i.BYTE&&(de=i.R8I),O===i.SHORT&&(de=i.R16I),O===i.INT&&(de=i.R32I)),M===i.RG&&(O===i.FLOAT&&(de=i.RG32F),O===i.HALF_FLOAT&&(de=i.RG16F),O===i.UNSIGNED_BYTE&&(de=i.RG8),O===i.UNSIGNED_SHORT&&ye&&(de=ye.RG16_EXT),O===i.SHORT&&ye&&(de=ye.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(de=i.RG8UI),O===i.UNSIGNED_SHORT&&(de=i.RG16UI),O===i.UNSIGNED_INT&&(de=i.RG32UI),O===i.BYTE&&(de=i.RG8I),O===i.SHORT&&(de=i.RG16I),O===i.INT&&(de=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(de=i.RGB8UI),O===i.UNSIGNED_SHORT&&(de=i.RGB16UI),O===i.UNSIGNED_INT&&(de=i.RGB32UI),O===i.BYTE&&(de=i.RGB8I),O===i.SHORT&&(de=i.RGB16I),O===i.INT&&(de=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),O===i.UNSIGNED_INT&&(de=i.RGBA32UI),O===i.BYTE&&(de=i.RGBA8I),O===i.SHORT&&(de=i.RGBA16I),O===i.INT&&(de=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_SHORT&&ye&&(de=ye.RGB16_EXT),O===i.SHORT&&ye&&(de=ye.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),M===i.RGBA){let ge=_e?Ta:pt.getTransfer(Q);O===i.FLOAT&&(de=i.RGBA32F),O===i.HALF_FLOAT&&(de=i.RGBA16F),O===i.UNSIGNED_BYTE&&(de=ge===Tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ye&&(de=ye.RGBA16_EXT),O===i.SHORT&&ye&&(de=ye.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function S(C,M){let O;return C?M===null||M===Ci||M===Io?O=i.DEPTH24_STENCIL8:M===mi?O=i.DEPTH32F_STENCIL8:M===Ro&&(O=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ci||M===Io?O=i.DEPTH_COMPONENT24:M===mi?O=i.DEPTH_COMPONENT32F:M===Ro&&(O=i.DEPTH_COMPONENT16),O}function y(C,M){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==bn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=C.target;M.removeEventListener("dispose",A),E(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function _(C){let M=C.target;M.removeEventListener("dispose",_),L(M)}function E(C){let M=n.get(C);if(M.__webglInit===void 0)return;let O=C.source,Y=u.get(O);if(Y){let Q=Y[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&I(C),Object.keys(Y).length===0&&u.delete(O)}n.remove(C)}function I(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let O=C.source,Y=u.get(O);delete Y[M.__cacheKey],o.memory.textures--}function L(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let Q=0;Q<M.__webglFramebuffer[Y].length;Q++)i.deleteFramebuffer(M.__webglFramebuffer[Y][Q]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=C.textures;for(let Y=0,Q=O.length;Y<Q;Y++){let _e=n.get(O[Y]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(O[Y])}n.remove(C)}let B=0;function W(){B=0}function U(){return B}function G(C){B=C}function Z(){let C=B;return C>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,C}function V(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){let O=n.get(C);if(C.isVideoTexture&&w(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&O.__version!==C.version){let Y=C.image;if(Y===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{K(O,C,M);return}}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function te(C,M){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){K(O,C,M);return}else C.isExternalTexture&&(O.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function D(C,M){let O=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){K(O,C,M);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function z(C,M){let O=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&O.__version!==C.version){le(O,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let H={[uc]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[fc]:i.MIRRORED_REPEAT},oe={[mn]:i.NEAREST,[cp]:i.NEAREST_MIPMAP_NEAREST,[Qa]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Gc]:i.LINEAR_MIPMAP_NEAREST,[Gs]:i.LINEAR_MIPMAP_LINEAR},be={[dp]:i.NEVER,[_p]:i.ALWAYS,[pp]:i.LESS,[Eh]:i.LEQUAL,[mp]:i.EQUAL,[Ch]:i.GEQUAL,[gp]:i.GREATER,[xp]:i.NOTEQUAL};function q(C,M){if(M.type===mi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===bn||M.magFilter===Gc||M.magFilter===Qa||M.magFilter===Gs||M.minFilter===bn||M.minFilter===Gc||M.minFilter===Qa||M.minFilter===Gs)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,H[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,H[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,H[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,oe[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==Qa&&M.minFilter!==Gs||M.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ee(C,M){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));let Y=M.source,Q=u.get(Y);Q===void 0&&(Q={},u.set(Y,Q));let _e=V(M);if(_e!==C.__cacheKey){Q[_e]===void 0&&(Q[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[_e].usedTimes++;let ye=Q[C.__cacheKey];ye!==void 0&&(Q[C.__cacheKey].usedTimes--,ye.usedTimes===0&&I(M)),C.__cacheKey=_e,C.__webglTexture=Q[_e].texture}return O}function N(C,M,O){return Math.floor(Math.floor(C/O)/M)}function P(C,M,O,Y){let _e=C.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,Y,M.data);else{_e.sort((We,Le)=>We.start-Le.start);let ye=0;for(let We=1;We<_e.length;We++){let Le=_e[ye],Pe=_e[We],$e=Le.start+Le.count,et=N(Pe.start,M.width,4),rt=N(Le.start,M.width,4);Pe.start<=$e+1&&et===rt&&N(Pe.start+Pe.count-1,M.width,4)===et?Le.count=Math.max(Le.count,Pe.start+Pe.count-Le.start):(++ye,_e[ye]=Pe)}_e.length=ye+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let We=0,Le=_e.length;We<Le;We++){let Pe=_e[We],$e=Math.floor(Pe.start/4),et=Math.ceil(Pe.count/4),rt=$e%M.width,j=Math.floor($e/M.width),De=et,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),t.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,rt,j,De,Me,O,Y,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function K(C,M,O){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let Q=ee(C,M),_e=M.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+O);let ye=n.get(_e);if(_e.version!==ye.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Me=pt.getPrimaries(pt.workingColorSpace),Ue=M.colorSpace===us?null:pt.getPrimaries(M.colorSpace),Ve=M.colorSpace===us||Me===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ge=p(M.image,!1,s.maxTextureSize);ge=ve(M,ge);let Re=r.convert(M.format,M.colorSpace),We=r.convert(M.type),Le=v(M.internalFormat,Re,We,M.normalized,M.colorSpace,M.isVideoTexture);q(Y,M);let Pe,$e=M.mipmaps,et=M.isVideoTexture!==!0,rt=ye.__version===void 0||Q===!0,j=_e.dataReady,De=y(M,ge);if(M.isDepthTexture)Le=S(M.format===Hs,M.type),rt&&(et?t.texStorage2D(i.TEXTURE_2D,1,Le,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Le,ge.width,ge.height,0,Re,We,null));else if(M.isDataTexture)if($e.length>0){et&&rt&&t.texStorage2D(i.TEXTURE_2D,De,Le,$e[0].width,$e[0].height);for(let Me=0,Ue=$e.length;Me<Ue;Me++)Pe=$e[Me],et?j&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Pe.width,Pe.height,Re,We,Pe.data):t.texImage2D(i.TEXTURE_2D,Me,Le,Pe.width,Pe.height,0,Re,We,Pe.data);M.generateMipmaps=!1}else et?(rt&&t.texStorage2D(i.TEXTURE_2D,De,Le,ge.width,ge.height),j&&P(M,ge,Re,We)):t.texImage2D(i.TEXTURE_2D,0,Le,ge.width,ge.height,0,Re,We,ge.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){et&&rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Le,$e[0].width,$e[0].height,ge.depth);for(let Me=0,Ue=$e.length;Me<Ue;Me++)if(Pe=$e[Me],M.format!==gi)if(Re!==null)if(et){if(j)if(M.layerUpdates.size>0){let Ve=Ef(Pe.width,Pe.height,M.format,M.type);for(let Ae of M.layerUpdates){let Ke=Pe.data.subarray(Ae*Ve/Pe.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,Ae,Pe.width,Pe.height,1,Re,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Pe.width,Pe.height,ge.depth,Re,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,Le,Pe.width,Pe.height,ge.depth,0,Pe.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,Pe.width,Pe.height,ge.depth,Re,We,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,Le,Pe.width,Pe.height,ge.depth,0,Re,We,Pe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{et&&rt&&t.texStorage2D(i.TEXTURE_2D,De,Le,$e[0].width,$e[0].height);for(let Me=0,Ue=$e.length;Me<Ue;Me++)Pe=$e[Me],M.format!==gi?Re!==null?et?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,Pe.width,Pe.height,Re,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,Le,Pe.width,Pe.height,0,Pe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?j&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Pe.width,Pe.height,Re,We,Pe.data):t.texImage2D(i.TEXTURE_2D,Me,Le,Pe.width,Pe.height,0,Re,We,Pe.data)}else if(M.isDataArrayTexture)if(et){if(rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,Le,ge.width,ge.height,ge.depth),j)if(M.layerUpdates.size>0){let Me=Ef(ge.width,ge.height,M.format,M.type);for(let Ue of M.layerUpdates){let Ve=ge.data.subarray(Ue*Me/ge.data.BYTES_PER_ELEMENT,(Ue+1)*Me/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,ge.width,ge.height,1,Re,We,Ve)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,We,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Le,ge.width,ge.height,ge.depth,0,Re,We,ge.data);else if(M.isData3DTexture)et?(rt&&t.texStorage3D(i.TEXTURE_3D,De,Le,ge.width,ge.height,ge.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,We,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Le,ge.width,ge.height,ge.depth,0,Re,We,ge.data);else if(M.isFramebufferTexture){if(rt)if(et)t.texStorage2D(i.TEXTURE_2D,De,Le,ge.width,ge.height);else{let Me=ge.width,Ue=ge.height;for(let Ve=0;Ve<De;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,Le,Me,Ue,0,Re,We,null),Me>>=1,Ue>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),ge.parentNode!==Me){Me.appendChild(ge),d.add(M),Me.onpaint=Ue=>{let Ve=Ue.changedElements;for(let Ae of d)Ve.includes(Ae.image)&&(Ae.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ge);else{let Ve=i.RGBA,Ae=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,Ae,Ke,ge)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if($e.length>0){if(et&&rt){let Me=we($e[0]);t.texStorage2D(i.TEXTURE_2D,De,Le,Me.width,Me.height)}for(let Me=0,Ue=$e.length;Me<Ue;Me++)Pe=$e[Me],et?j&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Re,We,Pe):t.texImage2D(i.TEXTURE_2D,Me,Le,Re,We,Pe);M.generateMipmaps=!1}else if(et){if(rt){let Me=we(ge);t.texStorage2D(i.TEXTURE_2D,De,Le,Me.width,Me.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,We,ge)}else t.texImage2D(i.TEXTURE_2D,0,Le,Re,We,ge);g(M)&&b(Y),ye.__version=_e.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function le(C,M,O){if(M.image.length!==6)return;let Y=ee(C,M),Q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);let _e=n.get(Q);if(Q.version!==_e.__version||Y===!0){t.activeTexture(i.TEXTURE0+O);let ye=pt.getPrimaries(pt.workingColorSpace),de=M.colorSpace===us?null:pt.getPrimaries(M.colorSpace),ge=M.colorSpace===us||ye===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Re=M.isCompressedTexture||M.image[0].isCompressedTexture,We=M.image[0]&&M.image[0].isDataTexture,Le=[];for(let Ae=0;Ae<6;Ae++)!Re&&!We?Le[Ae]=p(M.image[Ae],!0,s.maxCubemapSize):Le[Ae]=We?M.image[Ae].image:M.image[Ae],Le[Ae]=ve(M,Le[Ae]);let Pe=Le[0],$e=r.convert(M.format,M.colorSpace),et=r.convert(M.type),rt=v(M.internalFormat,$e,et,M.normalized,M.colorSpace),j=M.isVideoTexture!==!0,De=_e.__version===void 0||Y===!0,Me=Q.dataReady,Ue=y(M,Pe);q(i.TEXTURE_CUBE_MAP,M);let Ve;if(Re){j&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,rt,Pe.width,Pe.height);for(let Ae=0;Ae<6;Ae++){Ve=Le[Ae].mipmaps;for(let Ke=0;Ke<Ve.length;Ke++){let Ze=Ve[Ke];M.format!==gi?$e!==null?j?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,0,0,Ze.width,Ze.height,$e,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,rt,Ze.width,Ze.height,0,Ze.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,0,0,Ze.width,Ze.height,$e,et,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke,rt,Ze.width,Ze.height,0,$e,et,Ze.data)}}}else{if(Ve=M.mipmaps,j&&De){Ve.length>0&&Ue++;let Ae=we(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,rt,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(We){j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Le[Ae].width,Le[Ae].height,$e,et,Le[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,rt,Le[Ae].width,Le[Ae].height,0,$e,et,Le[Ae].data);for(let Ke=0;Ke<Ve.length;Ke++){let kt=Ve[Ke].image[Ae].image;j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,0,0,kt.width,kt.height,$e,et,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,rt,kt.width,kt.height,0,$e,et,kt.data)}}else{j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,$e,et,Le[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,rt,$e,et,Le[Ae]);for(let Ke=0;Ke<Ve.length;Ke++){let Ze=Ve[Ke];j?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,0,0,$e,et,Ze.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ke+1,rt,$e,et,Ze.image[Ae])}}}g(M)&&b(i.TEXTURE_CUBE_MAP),_e.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function fe(C,M,O,Y,Q,_e){let ye=r.convert(O.format,O.colorSpace),de=r.convert(O.type),ge=v(O.internalFormat,ye,de,O.normalized,O.colorSpace),Re=n.get(M),We=n.get(O);if(We.__renderTarget=M,!Re.__hasExternalTextures){let Le=Math.max(1,M.width>>_e),Pe=Math.max(1,M.height>>_e);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,_e,ge,Le,Pe,M.depth,0,ye,de,null):t.texImage2D(Q,_e,ge,Le,Pe,0,ye,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ie(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,Q,We.__webglTexture,0,J(M)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,Q,We.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let Y=M.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,_e=S(M.stencilBuffer,Q),ye=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J(M),_e,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,J(M),_e,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_e,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,C)}else{let Y=M.textures;for(let Q=0;Q<Y.length;Q++){let _e=Y[Q],ye=r.convert(_e.format,_e.colorSpace),de=r.convert(_e.type),ge=v(_e.internalFormat,ye,de,_e.normalized,_e.colorSpace);ie(M)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J(M),ge,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,J(M),ge,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ge,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,M,O){let Y=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(M.depthTexture);if(Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,M.depthTexture.addEventListener("dispose",A)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),q(i.TEXTURE_CUBE_MAP,M.depthTexture);let Re=r.convert(M.depthTexture.format),We=r.convert(M.depthTexture.type),Le;M.depthTexture.format===Gi?Le=i.DEPTH_COMPONENT24:M.depthTexture.format===Hs&&(Le=i.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Le,M.width,M.height,0,Re,We,null)}}else X(M.depthTexture,0);let _e=Q.__webglTexture,ye=J(M),de=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,ge=M.depthTexture.format===Hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Gi)ie(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,de,_e,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,ge,de,_e,0);else if(M.depthTexture.format===Hs)ie(M)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,de,_e,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,ge,de,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){let M=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=Y}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(O)for(let Y=0;Y<6;Y++)Te(M.__webglFramebuffer[Y],C,Y);else{let Y=C.texture.mipmaps;Y&&Y.length>0?Te(M.__webglFramebuffer[0],C,0):Te(M.__webglFramebuffer,C,0)}else if(O){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),Se(M.__webglDepthbuffer[Y],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,_e)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Se(M.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,_e)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(C,M,O){let Y=n.get(C);M!==void 0&&fe(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&re(C)}function ae(C){let M=C.texture,O=n.get(C),Y=n.get(M);C.addEventListener("dispose",_);let Q=C.textures,_e=C.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),_e){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let ge=0;ge<M.mipmaps.length;ge++)O.__webglFramebuffer[de][ge]=i.createFramebuffer()}else O.__webglFramebuffer[de]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)O.__webglFramebuffer[de]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ye)for(let de=0,ge=Q.length;de<ge;de++){let Re=n.get(Q[de]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ie(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){let ge=Q[de];O.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[de]);let Re=r.convert(ge.format,ge.colorSpace),We=r.convert(ge.type),Le=v(ge.internalFormat,Re,We,ge.normalized,ge.colorSpace,C.isXRRenderTarget===!0),Pe=J(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Le,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,O.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),q(i.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)fe(O.__webglFramebuffer[de][ge],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ge);else fe(O.__webglFramebuffer[de],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(M)&&b(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let de=0,ge=Q.length;de<ge;de++){let Re=Q[de],We=n.get(Re),Le=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Le=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,We.__webglTexture),q(Le,Re),fe(O.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+de,Le,0),g(Re)&&b(Le)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),q(de,M),M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)fe(O.__webglFramebuffer[ge],C,M,i.COLOR_ATTACHMENT0,de,ge);else fe(O.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,de,0);g(M)&&b(de),t.unbindTexture()}C.depthBuffer&&re(C)}function ue(C){let M=C.textures;for(let O=0,Y=M.length;O<Y;O++){let Q=M[O];if(g(Q)){let _e=T(C),ye=n.get(Q).__webglTexture;t.bindTexture(_e,ye),b(_e),t.unbindTexture()}}}let xe=[],me=[];function F(C){if(C.samples>0){if(ie(C)===!1){let M=C.textures,O=C.width,Y=C.height,Q=i.COLOR_BUFFER_BIT,_e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(C),de=M.length>1;if(de)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let ge=C.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Re]);let We=n.get(M[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,Q,i.NEAREST),a===!0&&(xe.length=0,me.length=0,xe.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(xe.push(_e),me.push(_e),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,me)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,ye.__webglColorRenderbuffer[Re]);let We=n.get(M[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&a){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function J(C){return Math.min(s.maxSamples,C.samples)}function ie(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function w(C){let M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function ve(C,M){let O=C.colorSpace,Y=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==wa&&O!==us&&(pt.getTransfer(O)===Tt?(Y!==gi||Q!==Xn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",O)),M}function we(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=W,this.getTextureUnits=U,this.setTextureUnits=G,this.setTexture2D=X,this.setTexture2DArray=te,this.setTexture3D=D,this.setTextureCube=z,this.rebindTextures=se,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ie,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function _b(i,e){function t(n,s=us){let r,o=pt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===Hc)return i.INT;if(n===Ci)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===_f)return i.ALPHA;if(n===yf)return i.RGB;if(n===gi)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===Ws)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===el||n===tl||n===nl||n===il)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Kc||n===jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eh||n===th||n===nh||n===ih||n===sh||n===sl||n===rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eh||n===th)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ih)return r.COMPRESSED_R11_EAC;if(n===sh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sl)return r.COMPRESSED_RG11_EAC;if(n===rh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ah)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ch)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ph)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_h)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vh||n===Mh||n===bh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vh)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===wh||n===rl||n===Th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:yb,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gf=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,d=null,f=null,u=null,m=null,x=typeof XRWebGLBinding<"u",p=new Vf,g={},b=t.getContextAttributes(),T=null,v=null,S=[],y=[],A=new Ee,_=null,E=null,I=new Hn;I.viewport=new Yt;let L=new Hn;L.viewport=new Yt;let B=[I,L],W=new Bc,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let P=S[N];return P===void 0&&(P=new Mo,S[N]=P),P.getTargetRaySpace()},this.getControllerGrip=function(N){let P=S[N];return P===void 0&&(P=new Mo,S[N]=P),P.getGripSpace()},this.getHand=function(N){let P=S[N];return P===void 0&&(P=new Mo,S[N]=P),P.getHandSpace()};function Z(N){let P=y.indexOf(N.inputSource);if(P===-1)return;let K=S[P];K!==void 0&&(K.update(N.inputSource,N.frame,c||o),K.dispatchEvent({type:N.type,data:N.inputSource}))}function V(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let N=0;N<S.length;N++){let P=y[N];P!==null&&(y[N]=null,S[N].disconnect(P))}U=null,G=null,p.reset();for(let N in g)delete g[N];if(e.setRenderTarget(T),u=null,f=null,d=null,s=null,v=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),E!==null){let N=E.camera;N.fov=E.fov,N.zoom=E.zoom,N.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){l=N,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,le=null,fe=null;b.depth&&(fe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=b.stencil?Hs:Gi,le=b.stencil?Io:Ci);let Se={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Wn(f.textureWidth,f.textureHeight,{format:gi,type:Xn,depthTexture:new Fs(f.textureWidth,f.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let K={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Wn(u.framebufferWidth,u.framebufferHeight,{format:gi,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function X(N){for(let P=0;P<N.removed.length;P++){let K=N.removed[P],le=y.indexOf(K);le>=0&&(y[le]=null,S[le].disconnect(K))}for(let P=0;P<N.added.length;P++){let K=N.added[P],le=y.indexOf(K);if(le===-1){for(let Se=0;Se<S.length;Se++)if(Se>=y.length){y.push(K),le=Se;break}else if(y[Se]===null){y[Se]=K,le=Se;break}if(le===-1)break}let fe=S[le];fe&&fe.connect(K)}}let te=new k,D=new k;function z(N,P,K){te.setFromMatrixPosition(P.matrixWorld),D.setFromMatrixPosition(K.matrixWorld);let le=te.distanceTo(D),fe=P.projectionMatrix.elements,Se=K.projectionMatrix.elements,Te=fe[14]/(fe[10]-1),re=fe[14]/(fe[10]+1),se=(fe[9]+1)/fe[5],ae=(fe[9]-1)/fe[5],ue=(fe[8]-1)/fe[0],xe=(Se[8]+1)/Se[0],me=Te*ue,F=Te*xe,J=le/(-ue+xe),ie=J*-ue;if(P.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ie),N.translateZ(J),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),fe[10]===-1)N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse);else{let w=Te+J,ve=re+J,we=me-ie,C=F+(le-ie),M=se*re/ve*w,O=ae*re/ve*w;N.projectionMatrix.makePerspective(we,C,M,O,w,ve),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function H(N,P){P===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(P.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let P=N.near,K=N.far;p.texture!==null&&(p.depthNear>0&&(P=p.depthNear),p.depthFar>0&&(K=p.depthFar)),W.near=L.near=I.near=P,W.far=L.far=I.far=K,(U!==W.near||G!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),U=W.near,G=W.far),W.layers.mask=N.layers.mask|6,I.layers.mask=W.layers.mask&-5,L.layers.mask=W.layers.mask&-3;let le=N.parent,fe=W.cameras;H(W,le);for(let Se=0;Se<fe.length;Se++)H(fe[Se],le);fe.length===2?z(W,I,L):W.projectionMatrix.copy(I.projectionMatrix),E===null&&N.isPerspectiveCamera&&(E={camera:N,fov:N.fov,zoom:N.zoom}),oe(N,W,le)};function oe(N,P,K){K===null?N.matrix.copy(P.matrixWorld):(N.matrix.copy(K.matrixWorld),N.matrix.invert(),N.matrix.multiply(P.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=_o*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&u===null))return a},this.setFoveation=function(N){a=N,f!==null&&(f.fixedFoveation=N),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=N)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(N){return g[N]};let be=null;function q(N,P){if(h=P.getViewerPose(c||o),m=P,h!==null){let K=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let le=!1;K.length!==W.cameras.length&&(W.cameras.length=0,le=!0);for(let re=0;re<K.length;re++){let se=K[re],ae=null;if(u!==null)ae=u.getViewport(se);else{let xe=d.getViewSubImage(f,se);ae=xe.viewport,re===0&&(e.setRenderTargetTextures(v,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(v))}let ue=B[re];ue===void 0&&(ue=new Hn,ue.layers.enable(re),ue.viewport=new Yt,B[re]=ue),ue.matrix.fromArray(se.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(se.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(ae.x,ae.y,ae.width,ae.height),re===0&&(W.matrix.copy(ue.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),le===!0&&W.cameras.push(ue)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let re=d.getDepthInformation(K[0]);re&&re.isValid&&re.texture&&p.init(re,s.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let re=0;re<K.length;re++){let se=K[re].camera;if(se){let ae=g[se];ae||(ae=new Ua,g[se]=ae);let ue=d.getCameraImage(se);ae.sourceTexture=ue}}}}for(let K=0;K<S.length;K++){let le=y[K],fe=S[K];le!==null&&fe!==void 0&&fe.update(le,P,c||o)}be&&be(N,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),m=null}let ee=new Qp;ee.setAnimationLoop(q),this.setAnimationLoop=function(N){be=N},this.dispose=function(){}}},Mb=new Rt,rm=new st;rm.set(-1,0,0,0,1,0,0,0,1);function bb(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,wf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,b,T,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?a(p,g,b,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=e.get(g),T=b.envMap,v=b.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Mb.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(rm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function a(p,g,b,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sb(i,e,t,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(v,S){let y=S.program;n.uniformBlockBinding(v,y)}function c(v,S){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",b));let A=S.program;n.updateUBOMapping(v,A);let _=e.render.frame;r[v.id]!==_&&(f(v),r[v.id]=_)}function h(v){let S=d();v.__bindingPointIndex=S;let y=i.createBuffer(),A=v.__size,_=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function d(){for(let v=0;v<l;v++)if(o.indexOf(v)===-1)return o.push(v),v;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let S=s[v.id],y=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,E=y.length;_<E;_++){let I=y[_];if(Array.isArray(I))for(let L=0,B=I.length;L<B;L++)u(I[L],_,L,A);else u(I,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,S,y,A){if(x(v,S,y,A)===!0){let _=v.__offset,E=v.value;if(Array.isArray(E)){let I=0;for(let L=0;L<E.length;L++){let B=E[L],W=g(B);m(B,v.__data,I),typeof B!="number"&&typeof B!="boolean"&&!B.isMatrix3&&!ArrayBuffer.isView(B)&&(I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(E,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,v.__data)}}function m(v,S,y){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,y)}function x(v,S,y,A){let _=v.value,E=S+"_"+y;if(A[E]===void 0)return typeof _=="number"||typeof _=="boolean"?A[E]=_:ArrayBuffer.isView(_)?A[E]=_.slice():A[E]=_.clone(),!0;{let I=A[E];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return A[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function p(v){let S=v.uniforms,y=0,A=16;for(let E=0,I=S.length;E<I;E++){let L=Array.isArray(S[E])?S[E]:[S[E]];for(let B=0,W=L.length;B<W;B++){let U=L[B],G=Array.isArray(U.value)?U.value:[U.value];for(let Z=0,V=G.length;Z<V;Z++){let X=G[Z],te=g(X),D=y%A,z=D%te.boundary,H=D+z;y+=z,H!==0&&A-H<te.storage&&(y+=A-H),U.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=te.storage}}}let _=y%A;return _>0&&(y+=A-_),v.__size=y,v.__cache={},this}function g(v){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",v),S}function b(v){let S=v.target;S.removeEventListener("dispose",b);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function T(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:a,update:c,dispose:T}}var wb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Tb(){return Ji===null&&(Ji=new La(wb,16,16,Ws,Ri),Ji.name="DFG_LUT",Ji.minFilter=bn,Ji.magFilter=bn,Ji.wrapS=zi,Ji.wrapT=zi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Dh=class{constructor(e={}){let{canvas:t=vp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Xn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=u,p=new Set([$c,Zc,Yc]),g=new Set([Xn,Ci,Ro,Io,Wc,Xc]),b=new Uint32Array(4),T=new Int32Array(4),v=new k,S=null,y=null,A=[],_=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,L=!1,B=null,W=null,U=null,G=null;this._outputColorSpace=Mn;let Z=0,V=0,X=null,te=-1,D=null,z=new Yt,H=new Yt,oe=null,be=new Fe(0),q=0,ee=t.width,N=t.height,P=1,K=null,le=null,fe=new Yt(0,0,ee,N),Se=new Yt(0,0,ee,N),Te=!1,re=new So,se=!1,ae=!1,ue=new Rt,xe=new k,me=new Yt,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function ie(){return X===null?P:1}let w=n;function ve(R,$){return t.getContext(R,$)}let we,C,M,O,Y,Q,_e,ye,de,ge,Re,We,Le,Pe,$e,et,rt,j,De,Me,Ue,Ve,Ae;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",kt,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",vi,!1),w===null){let $="webgl2";if(w=ve($,R),w===null)throw ve($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(R){throw t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",vi,!1),it("WebGLRenderer: "+R.message),R}function Ke(){we=new Lv(w),we.init(),Ue=new _b(w,we),C=new bv(w,we,e,Ue),M=new gb(w,we),C.reversedDepthBuffer&&f&&M.buffers.depth.setReversed(!0),W=w.createFramebuffer(),U=w.createFramebuffer(),G=w.createFramebuffer(),O=new Nv(w),Y=new nb,Q=new xb(w,we,M,Y,C,Ue,O),_e=new Pv(I),ye=new Ox(w),Ve=new vv(w,ye),de=new Dv(w,ye,O,Ve),ge=new Ov(w,de,ye,Ve,O),j=new Fv(w,C,Q),$e=new Sv(Y),Re=new tb(I,_e,we,C,Ve,$e),We=new bb(I,Y),Le=new sb,Pe=new hb(we),rt=new yv(I,_e,M,ge,m,a),et=new mb(I,ge,C),Ae=new Sb(w,O,C,M),De=new Mv(w,we,O),Me=new Uv(w,we,O),O.programs=Re.programs,I.capabilities=C,I.extensions=we,I.properties=Y,I.renderLists=Le,I.shadowMap=et,I.state=M,I.info=O}x!==Xn&&(E=new Bv(x,t.width,t.height,l,s,r));let Ze=new Gf(I,w);this.xr=Ze,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let R=we.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=we.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R!==void 0&&(P=R,this.setSize(ee,N,!1))},this.getSize=function(R){return R.set(ee,N)},this.setSize=function(R,$,pe=!0){if(Ze.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=R,N=$,t.width=Math.floor(R*P),t.height=Math.floor($*P),pe===!0&&(t.style.width=R+"px",t.style.height=$+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(ee*P,N*P).floor()},this.setDrawingBufferSize=function(R,$,pe){ee=R,N=$,P=pe,t.width=Math.floor(R*pe),t.height=Math.floor($*pe),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(x===Xn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(z)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,$,pe,ce){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,$,pe,ce),M.viewport(z.copy(fe).multiplyScalar(P).round())},this.getScissor=function(R){return R.copy(Se)},this.setScissor=function(R,$,pe,ce){R.isVector4?Se.set(R.x,R.y,R.z,R.w):Se.set(R,$,pe,ce),M.scissor(H.copy(Se).multiplyScalar(P).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(R){M.setScissorTest(Te=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){le=R},this.getClearColor=function(R){return R.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,pe=!0){let ce=0;if(R){let he=!1;if(X!==null){let Be=X.texture.format;he=p.has(Be)}if(he){let Be=X.texture.type,He=g.has(Be),ke=rt.getClearColor(),Xe=rt.getClearAlpha(),Je=ke.r,ot=ke.g,ut=ke.b;He?(b[0]=Je,b[1]=ot,b[2]=ut,b[3]=Xe,w.clearBufferuiv(w.COLOR,0,b)):(T[0]=Je,T[1]=ot,T[2]=ut,T[3]=Xe,w.clearBufferiv(w.COLOR,0,T))}else ce|=w.COLOR_BUFFER_BIT}$&&(ce|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(ce|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&w.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",kt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",vi,!1),rt.dispose(),Le.dispose(),Pe.dispose(),Y.dispose(),_e.dispose(),ge.dispose(),Ve.dispose(),Ae.dispose(),Re.dispose(),Ze.dispose(),Ze.removeEventListener("sessionstart",xd),Ze.removeEventListener("sessionend",_d),ir.stop()};function kt(R){R.preventDefault(),Mf("WebGLRenderer: Context Lost."),L=!0}function St(){Mf("WebGLRenderer: Context Restored."),L=!1;let R=O.autoReset,$=et.enabled,pe=et.autoUpdate,ce=et.needsUpdate,he=et.type;Ke(),O.autoReset=R,et.enabled=$,et.autoUpdate=pe,et.needsUpdate=ce,et.type=he}function vi(R){it("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Fi(R){let $=R.target;$.removeEventListener("dispose",Fi),vg($)}function vg(R){Mg(R),Y.remove(R)}function Mg(R){let $=Y.get(R).programs;$!==void 0&&($.forEach(function(pe){Re.releaseProgram(pe)}),R.isShaderMaterial&&Re.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,pe,ce,he,Be){$===null&&($=F);let He=he.isMesh&&he.matrixWorld.determinantAffine()<0,ke=wg(R,$,pe,ce,he);M.setMaterial(ce,He);let Xe=pe.index,Je=1;if(ce.wireframe===!0){if(Xe=de.getWireframeAttribute(pe),Xe===void 0)return;Je=2}let ot=pe.drawRange,ut=pe.attributes.position,qe=ot.start*Je,wt=(ot.start+ot.count)*Je;Be!==null&&(qe=Math.max(qe,Be.start*Je),wt=Math.min(wt,(Be.start+Be.count)*Je)),Xe!==null?(qe=Math.max(qe,0),wt=Math.min(wt,Xe.count)):ut!=null&&(qe=Math.max(qe,0),wt=Math.min(wt,ut.count));let rn=wt-qe;if(rn<0||rn===1/0)return;Ve.setup(he,ce,ke,pe,Xe);let Ht,Nt=De;if(Xe!==null&&(Ht=ye.get(Xe),Nt=Me,Nt.setIndex(Ht)),he.isMesh)ce.wireframe===!0?(M.setLineWidth(ce.wireframeLinewidth*ie()),Nt.setMode(w.LINES)):Nt.setMode(w.TRIANGLES);else if(he.isLine){let Tn=ce.linewidth;Tn===void 0&&(Tn=1),M.setLineWidth(Tn*ie()),he.isLineSegments?Nt.setMode(w.LINES):he.isLineLoop?Nt.setMode(w.LINE_LOOP):Nt.setMode(w.LINE_STRIP)}else he.isPoints?Nt.setMode(w.POINTS):he.isSprite&&Nt.setMode(w.TRIANGLES);if(he.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Nt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let Tn=he._multiDrawStarts,Ge=he._multiDrawCounts,Un=he._multiDrawCount,yt=Xe?ye.get(Xe).bytesPerElement:1,fi=Y.get(ce).currentProgram.getUniforms();for(let Oi=0;Oi<Un;Oi++)fi.setValue(w,"_gl_DrawID",Oi),Nt.render(Tn[Oi]/yt,Ge[Oi])}else if(he.isInstancedMesh)Nt.renderInstances(qe,rn,he.count);else if(pe.isInstancedBufferGeometry){let Tn=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ge=Math.min(pe.instanceCount,Tn);Nt.renderInstances(qe,rn,Ge)}else Nt.render(qe,rn)};function gd(R,$,pe,ce){B!==null&&R.isNodeMaterial&&B.setObject(ce,R),se===!0&&$e.setState(R,pe,!1),R.transparent===!0&&R.side===Lt&&R.forceSinglePass===!1?(R.side=Vn,R.needsUpdate=!0,Sl(R,$,ce),R.side=Yi,R.needsUpdate=!0,Sl(R,$,ce),R.side=Lt):Sl(R,$,ce)}this.compile=function(R,$,pe=null){pe===null&&(pe=R),B!==null&&B.renderStart(R,$,pe),y=Pe.get(pe),y.init($),_.push(y),pe.traverseVisible(function(he){he.isLight&&he.layers.test($.layers)&&(y.pushLight(he),he.castShadow&&y.pushShadow(he))}),R!==pe&&R.traverseVisible(function(he){he.isLight&&he.layers.test($.layers)&&(y.pushLight(he),he.castShadow&&y.pushShadow(he))}),y.setupLights(),B!==null&&B.updateLights(y.state.lightsArray),ae=this.localClippingEnabled,se=$e.init(this.clippingPlanes,ae),se===!0&&$e.setGlobalState(this.clippingPlanes,$),B!==null&&et.render(y.state.shadowsArray,pe,$);let ce=new Set;return R.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Be=he.material;if(Be)if(Array.isArray(Be))for(let He=0;He<Be.length;He++){let ke=Be[He];gd(ke,pe,$,he),ce.add(ke)}else gd(Be,pe,$,he),ce.add(Be)}),y=_.pop(),B!==null&&B.renderEnd(),ce},this.compileAsync=function(R,$,pe=null){let ce=this.compile(R,$,pe);return new Promise(he=>{function Be(){if(ce.forEach(function(He){let Xe=Y.get(He).currentProgram;(Xe===void 0||Xe.isReady())&&ce.delete(He)}),ce.size===0){he(R);return}setTimeout(Be,10)}we.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let eu=null;function bg(R){eu&&eu(R)}function xd(){ir.stop()}function _d(){ir.start()}let ir=new Qp;ir.setAnimationLoop(bg),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(R){eu=R,Ze.setAnimationLoop(R),R===null?ir.stop():ir.start()},Ze.addEventListener("sessionstart",xd),Ze.addEventListener("sessionend",_d),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(R,$);let pe=Ze.enabled===!0&&Ze.isPresenting===!0,ce=E!==null&&(X===null||pe)&&E.begin(I,X);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ze.enabled===!0&&Ze.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(Ze.cameraAutoUpdate===!0&&Ze.updateCamera($),$=Ze.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,$,X),y=Pe.get(R,_.length),y.init($),y.state.textureUnits=Q.getTextureUnits(),_.push(y),ue.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),re.setFromProjectionMatrix(ue,wi,$.reversedDepth),ae=this.localClippingEnabled,se=$e.init(this.clippingPlanes,ae),S=Le.get(R,A.length),S.init(),A.push(S),Ze.enabled===!0&&Ze.isPresenting===!0){let He=I.xr.getDepthSensingMesh();He!==null&&tu(He,$,-1/0,I.sortObjects)}tu(R,$,0,I.sortObjects),S.finish(),B!==null&&B.updateLights(y.state.lightsArray),I.sortObjects===!0&&S.sort(K,le),J=Ze.enabled===!1||Ze.isPresenting===!1||Ze.hasDepthSensing()===!1,J&&rt.addToRenderList(S,R),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),se===!0&&$e.beginShadows();let he=y.state.shadowsArray;if(et.render(he,R,$),se===!0&&$e.endShadows(),(ce&&E.hasRenderPass())===!1){let He=S.opaque,ke=S.transmissive;if(y.setupLights(),$.isArrayCamera){let Xe=$.cameras;if(ke.length>0)for(let Je=0,ot=Xe.length;Je<ot;Je++){let ut=Xe[Je];vd(He,ke,R,ut)}J&&rt.render(R);for(let Je=0,ot=Xe.length;Je<ot;Je++){let ut=Xe[Je];yd(S,R,ut,ut.viewport)}}else ke.length>0&&vd(He,ke,R,$),J&&rt.render(R),yd(S,R,$)}X!==null&&V===0&&(Q.updateMultisampleRenderTarget(X),Q.updateRenderTargetMipmap(X)),ce&&E.end(I),R.isScene===!0&&R.onAfterRender(I,R,$),Ve.resetDefaultState(),te=-1,D=null,_.pop(),_.length>0?(y=_[_.length-1],Q.setTextureUnits(y.state.textureUnits),se===!0&&$e.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,B!==null&&B.renderEnd()};function tu(R,$,pe,ce){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)pe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLightProbeGrid)y.pushLightProbeGrid(R);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||R.intersectsFrustum(re)){ce&&me.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ue);let He=ge.update(R),ke=R.material;ke.visible&&S.push(R,He,ke,pe,me.z,null,$)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||R.intersectsFrustum(re))){let He=ge.update(R),ke=R.material;if(ce&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),me.copy(R.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),me.copy(He.boundingSphere.center)),me.applyMatrix4(R.matrixWorld).applyMatrix4(ue)),Array.isArray(ke)){let Xe=He.groups;for(let Je=0,ot=Xe.length;Je<ot;Je++){let ut=Xe[Je],qe=ke[ut.materialIndex];qe&&qe.visible&&S.push(R,He,qe,pe,me.z,ut,$)}}else ke.visible&&S.push(R,He,ke,pe,me.z,null,$)}}let Be=R.children;for(let He=0,ke=Be.length;He<ke;He++)tu(Be[He],$,pe,ce)}function yd(R,$,pe,ce){let{opaque:he,transmissive:Be,transparent:He}=R;y.setupLightsView(pe),se===!0&&$e.setGlobalState(I.clippingPlanes,pe),ce&&M.viewport(z.copy(ce)),he.length>0&&bl(he,$,pe),Be.length>0&&bl(Be,$,pe),He.length>0&&bl(He,$,pe),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function vd(R,$,pe,ce){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[ce.id]===void 0){let qe=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[ce.id]=new Wn(1,1,{generateMipmaps:!0,type:qe?Ri:Xn,minFilter:Gs,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Be=y.state.transmissionRenderTarget[ce.id],He=ce.viewport||z;Be.setSize(He.z*I.transmissionResolutionScale,He.w*I.transmissionResolutionScale);let ke=I.getRenderTarget(),Xe=I.getActiveCubeFace(),Je=I.getActiveMipmapLevel();I.setRenderTarget(Be),I.getClearColor(be),q=I.getClearAlpha(),q<1&&I.setClearColor(16777215,.5),I.clear(),J&&rt.render(pe);let ot=I.toneMapping;I.toneMapping=Ei;let ut=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),y.setupLightsView(ce),se===!0&&$e.setGlobalState(I.clippingPlanes,ce),bl(R,pe,ce),Q.updateMultisampleRenderTarget(Be),Q.updateRenderTargetMipmap(Be),we.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let wt=0,rn=$.length;wt<rn;wt++){let Ht=$[wt],{object:Nt,geometry:Tn,material:Ge,group:Un}=Ht;if(Ge.side===Lt&&Nt.layers.test(ce.layers)){let yt=Ge.side;Ge.side=Vn,Ge.needsUpdate=!0,Md(Nt,pe,ce,Tn,Ge,Un),Ge.side=yt,Ge.needsUpdate=!0,qe=!0}}qe===!0&&(Q.updateMultisampleRenderTarget(Be),Q.updateRenderTargetMipmap(Be))}I.setRenderTarget(ke,Xe,Je),I.setClearColor(be,q),ut!==void 0&&(ce.viewport=ut),I.toneMapping=ot}function bl(R,$,pe){let ce=$.isScene===!0?$.overrideMaterial:null;for(let he=0,Be=R.length;he<Be;he++){let He=R[he],{object:ke,geometry:Xe,group:Je}=He,ot=He.material;ot.allowOverride===!0&&ce!==null&&(ot=ce),ke.layers.test(pe.layers)&&Md(ke,$,pe,Xe,ot,Je)}}function Md(R,$,pe,ce,he,Be){B!==null&&he.isNodeMaterial&&B.setObject(R,he),R.onBeforeRender(I,$,pe,ce,he,Be),R.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),he.onBeforeRender(I,$,pe,ce,R,Be),he.transparent===!0&&he.side===Lt&&he.forceSinglePass===!1?(he.side=Vn,he.needsUpdate=!0,I.renderBufferDirect(pe,$,ce,he,R,Be),he.side=Yi,he.needsUpdate=!0,I.renderBufferDirect(pe,$,ce,he,R,Be),he.side=Lt):I.renderBufferDirect(pe,$,ce,he,R,Be),R.onAfterRender(I,$,pe,ce,he,Be)}function Sl(R,$,pe){$.isScene!==!0&&($=F);let ce=Y.get(R),he=y.state.lights,Be=y.state.shadowsArray,He=he.state.version,ke=Re.getParameters(R,he.state,Be,$,pe,y.state.lightProbeGridArray),Xe=Re.getProgramCacheKey(ke),Je=ce.programs;ce.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ce.fog=$.fog;let ot=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ce.envMap=_e.get(R.envMap||ce.environment,ot),ce.envMapRotation=ce.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,Je===void 0&&(R.addEventListener("dispose",Fi),Je=new Map,ce.programs=Je);let ut=Je.get(Xe);if(ut!==void 0){if(ce.currentProgram===ut&&ce.lightsStateVersion===He)return Sd(R,ke),ut}else ke.uniforms=Re.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,pe,ke),R.onBeforeCompile(ke,I),ut=Re.acquireProgram(ke,Xe),Je.set(Xe,ut),ce.uniforms=ke.uniforms;let qe=ce.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qe.clippingPlanes=$e.uniform),Sd(R,ke),ce.needsLights=Ag(R),ce.lightsStateVersion=He,ce.needsLights&&(qe.ambientLightColor.value=he.state.ambient,qe.lightProbe.value=he.state.probe,qe.sunLights.value=he.state.sun,qe.sunLightShadows.value=he.state.sunShadow,qe.directionalLights.value=he.state.directional,qe.directionalLightShadows.value=he.state.directionalShadow,qe.spotLights.value=he.state.spot,qe.spotLightShadows.value=he.state.spotShadow,qe.rectAreaLights.value=he.state.rectArea,qe.ltc_1.value=he.state.rectAreaLTC1,qe.ltc_2.value=he.state.rectAreaLTC2,qe.pointLights.value=he.state.point,qe.pointLightShadows.value=he.state.pointShadow,qe.hemisphereLights.value=he.state.hemi,qe.sunShadowMatrix.value=he.state.sunShadowMatrix,qe.sunShadowCascade.value=he.state.sunShadowCascade,qe.directionalShadowMatrix.value=he.state.directionalShadowMatrix,qe.spotLightMatrix.value=he.state.spotLightMatrix,qe.spotLightMap.value=he.state.spotLightMap,qe.pointShadowMatrix.value=he.state.pointShadowMatrix),ce.lightProbeGrid=y.state.lightProbeGridArray.length>0,ce.currentProgram=ut,ce.uniformsList=null,ut}function bd(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=Uo.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Sd(R,$){let pe=Y.get(R);pe.outputColorSpace=$.outputColorSpace,pe.batching=$.batching,pe.batchingColor=$.batchingColor,pe.instancing=$.instancing,pe.instancingColor=$.instancingColor,pe.instancingMorph=$.instancingMorph,pe.skinning=$.skinning,pe.morphTargets=$.morphTargets,pe.morphNormals=$.morphNormals,pe.morphColors=$.morphColors,pe.morphTargetsCount=$.morphTargetsCount,pe.numClippingPlanes=$.numClippingPlanes,pe.numIntersection=$.numClipIntersection,pe.vertexAlphas=$.vertexAlphas,pe.vertexTangents=$.vertexTangents,pe.toneMapping=$.toneMapping}function Sg(R,$){if(R.length===0)return null;if(R.length===1)return R[0].texture!==null?R[0]:null;v.setFromMatrixPosition($.matrixWorld);for(let pe=0,ce=R.length;pe<ce;pe++){let he=R[pe];if(he.texture!==null&&he.boundingBox.containsPoint(v))return he}return null}function wg(R,$,pe,ce,he){$.isScene!==!0&&($=F),Q.resetTextureUnits();let Be=$.fog,He=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?$.environment:null,ke=X===null?I.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:pt.workingColorSpace,Xe=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,Je=_e.get(ce.envMap||He,Xe),ot=ce.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,ut=!!pe.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),qe=!!pe.morphAttributes.position,wt=!!pe.morphAttributes.normal,rn=!!pe.morphAttributes.color,Ht=Ei;ce.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ht=I.toneMapping);let Nt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Tn=Nt!==void 0?Nt.length:0,Ge=Y.get(ce),Un=y.state.lights;if(se===!0&&(ae===!0||R!==D)){let Bt=R===D&&ce.id===te;$e.setState(ce,R,Bt)}let yt=!1;ce.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Un.state.version||Ge.outputColorSpace!==ke||he.isBatchedMesh&&Ge.batching===!1||!he.isBatchedMesh&&Ge.batching===!0||he.isBatchedMesh&&Ge.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&Ge.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&Ge.instancing===!1||!he.isInstancedMesh&&Ge.instancing===!0||he.isSkinnedMesh&&Ge.skinning===!1||!he.isSkinnedMesh&&Ge.skinning===!0||he.isInstancedMesh&&Ge.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Ge.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Ge.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Ge.instancingMorph===!1&&he.morphTexture!==null||Ge.envMap!==Je||ce.fog===!0&&Ge.fog!==Be||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==$e.numPlanes||Ge.numIntersection!==$e.numIntersection)||Ge.vertexAlphas!==ot||Ge.vertexTangents!==ut||Ge.morphTargets!==qe||Ge.morphNormals!==wt||Ge.morphColors!==rn||Ge.toneMapping!==Ht||Ge.morphTargetsCount!==Tn||!!Ge.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(yt=!0):(yt=!0,Ge.__version=ce.version);let fi=Ge.currentProgram;yt===!0&&(fi=Sl(ce,$,he),B&&ce.isNodeMaterial&&B.onUpdateProgram(ce,fi,Ge));let Oi=!1,Ss=!1,Br=!1,Ct=fi.getUniforms(),tn=Ge.uniforms;if(M.useProgram(fi.program)&&(Oi=!0,Ss=!0,Br=!0),ce.id!==te&&(te=ce.id,Ss=!0),Ge.needsLights){let Bt=Sg(y.state.lightProbeGridArray,he);Ge.lightProbeGrid!==Bt&&(Ge.lightProbeGrid=Bt,Ss=!0)}if(Oi||D!==R){M.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ct.setValue(w,"projectionMatrix",R.projectionMatrix),Ct.setValue(w,"viewMatrix",R.matrixWorldInverse);let Ts=Ct.map.cameraPosition;Ts!==void 0&&Ts.setValue(w,xe.setFromMatrixPosition(R.matrixWorld)),C.logarithmicDepthBuffer&&Ct.setValue(w,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Ct.setValue(w,"isOrthographic",R.isOrthographicCamera===!0),D!==R&&(D=R,Ss=!0,Br=!0)}if(Ge.needsLights&&(Un.state.sunShadowMap.length>0&&Ct.setValue(w,"sunShadowMap",Un.state.sunShadowMap,Q),Un.state.directionalShadowMap.length>0&&Ct.setValue(w,"directionalShadowMap",Un.state.directionalShadowMap,Q),Un.state.spotShadowMap.length>0&&Ct.setValue(w,"spotShadowMap",Un.state.spotShadowMap,Q),Un.state.pointShadowMap.length>0&&Ct.setValue(w,"pointShadowMap",Un.state.pointShadowMap,Q)),he.isSkinnedMesh){Ct.setOptional(w,he,"bindMatrix"),Ct.setOptional(w,he,"bindMatrixInverse");let Bt=he.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Ct.setValue(w,"boneTexture",Bt.boneTexture,Q))}he.isBatchedMesh&&(Ct.setOptional(w,he,"batchingTexture"),Ct.setValue(w,"batchingTexture",he._matricesTexture,Q),Ct.setOptional(w,he,"batchingIdTexture"),Ct.setValue(w,"batchingIdTexture",he._indirectTexture,Q),Ct.setOptional(w,he,"batchingColorTexture"),he._colorsTexture!==null&&Ct.setValue(w,"batchingColorTexture",he._colorsTexture,Q));let ws=pe.morphAttributes;if((ws.position!==void 0||ws.normal!==void 0||ws.color!==void 0)&&j.update(he,pe,fi),(Ss||Ge.receiveShadow!==he.receiveShadow)&&(Ge.receiveShadow=he.receiveShadow,Ct.setValue(w,"receiveShadow",he.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&$.environment!==null&&(tn.envMapIntensity.value=$.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Tb()),Ss){if(Ct.setValue(w,"toneMappingExposure",I.toneMappingExposure),Ge.needsLights&&Tg(tn,Br),Be&&ce.fog===!0&&We.refreshFogUniforms(tn,Be),We.refreshMaterialUniforms(tn,ce,P,N,y.state.transmissionRenderTarget[R.id]),Ge.needsLights&&Ge.lightProbeGrid){let Bt=Ge.lightProbeGrid;tn.probesSH.value=Bt.texture,tn.probesMin.value.copy(Bt.boundingBox.min),tn.probesMax.value.copy(Bt.boundingBox.max),tn.probesResolution.value.copy(Bt.resolution)}Uo.upload(w,bd(Ge),tn,Q)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Uo.upload(w,bd(Ge),tn,Q),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Ct.setValue(w,"center",he.center),Ct.setValue(w,"modelViewMatrix",he.modelViewMatrix),Ct.setValue(w,"normalMatrix",he.normalMatrix),Ct.setValue(w,"modelMatrix",he.matrixWorld),ce.uniformsGroups!==void 0){let Bt=ce.uniformsGroups;for(let Ts=0,zr=Bt.length;Ts<zr;Ts++){let Td=Bt[Ts];Ae.update(Td,fi),Ae.bind(Td,fi)}}return fi}function Tg(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Ag(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(R,$,pe){let ce=Y.get(R);ce.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),Y.get(R.texture).__webglTexture=$,Y.get(R.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:pe,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let pe=Y.get(R);pe.__webglFramebuffer=$,pe.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,pe=0){X=R,Z=$,V=pe;let ce=null,he=!1,Be=!1;if(R){let ke=Y.get(R);if(ke.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(w.FRAMEBUFFER,ke.__webglFramebuffer),z.copy(R.viewport),H.copy(R.scissor),oe=R.scissorTest,M.viewport(z),M.scissor(H),M.setScissorTest(oe),te=-1;return}else if(ke.__webglFramebuffer===void 0)Q.setupRenderTarget(R);else if(ke.__hasExternalTextures)Q.rebindTextures(R,Y.get(R.texture).__webglTexture,Y.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ot=R.depthTexture;if(ke.__boundDepthTexture!==ot){if(ot!==null&&Y.has(ot)&&(R.width!==ot.image.width||R.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let Je=Y.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Je[$])?ce=Je[$][pe]:ce=Je[$],he=!0):R.samples>0&&Q.useMultisampledRTT(R)===!1?ce=Y.get(R).__webglMultisampledFramebuffer:Array.isArray(Je)?ce=Je[pe]:ce=Je,z.copy(R.viewport),H.copy(R.scissor),oe=R.scissorTest}else z.copy(fe).multiplyScalar(P).floor(),H.copy(Se).multiplyScalar(P).floor(),oe=Te;if(pe!==0&&(ce=W),M.bindFramebuffer(w.FRAMEBUFFER,ce)&&M.drawBuffers(R,ce),M.viewport(z),M.scissor(H),M.setScissorTest(oe),he){let ke=Y.get(R.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+$,ke.__webglTexture,pe)}else if(Be){let ke=$;for(let Xe=0;Xe<R.textures.length;Xe++){let Je=Y.get(R.textures[Xe]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Xe,Je.__webglTexture,pe,ke)}}else if(R!==null&&pe!==0){let ke=Y.get(R.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ke.__webglTexture,pe)}te=-1};function wd(R){let $=Y.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=C.textureFormatReadable(R.format),$.__typeReadable=C.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,pe,ce,he,Be,He,ke=0){if(!(R&&R.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Xe=Xe[He]),Xe){M.bindFramebuffer(w.FRAMEBUFFER,Xe);try{let Je=R.textures[ke],ot=Je.format,ut=Je.type;R.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ke);let qe=wd(Je);if(qe.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ce&&pe>=0&&pe<=R.height-he&&w.readPixels($,pe,ce,he,Ue.convert(ot),Ue.convert(ut),Be)}finally{let Je=X!==null?Y.get(X).__webglFramebuffer:null;M.bindFramebuffer(w.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(R,$,pe,ce,he,Be,He,ke=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Y.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&He!==void 0&&(Xe=Xe[He]),Xe)if($>=0&&$<=R.width-ce&&pe>=0&&pe<=R.height-he){M.bindFramebuffer(w.FRAMEBUFFER,Xe);let Je=R.textures[ke],ot=Je.format,ut=Je.type;R.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+ke);let qe=wd(Je);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,wt),w.bufferData(w.PIXEL_PACK_BUFFER,Be.byteLength,w.STREAM_READ),w.readPixels($,pe,ce,he,Ue.convert(ot),Ue.convert(ut),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null);let rn=X!==null?Y.get(X).__webglFramebuffer:null;M.bindFramebuffer(w.FRAMEBUFFER,rn);let Ht=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await bp(w,Ht,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,wt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Be),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(wt),w.deleteSync(Ht),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,pe=0){let ce=Math.pow(2,-pe),he=Math.floor(R.image.width*ce),Be=Math.floor(R.image.height*ce),He=$!==null?$.x:0,ke=$!==null?$.y:0;Q.setTexture2D(R,0),w.copyTexSubImage2D(w.TEXTURE_2D,pe,0,0,He,ke,he,Be),M.unbindTexture()},this.copyTextureToTexture=function(R,$,pe=null,ce=null,he=0,Be=0){let He,ke,Xe,Je,ot,ut,qe,wt,rn,Ht=R.isCompressedTexture?R.mipmaps[Be]:R.image;if(pe!==null)He=pe.max.x-pe.min.x,ke=pe.max.y-pe.min.y,Xe=pe.isBox3?pe.max.z-pe.min.z:1,Je=pe.min.x,ot=pe.min.y,ut=pe.isBox3?pe.min.z:0;else{let tn=Math.pow(2,-he);He=Math.floor(Ht.width*tn),ke=Math.floor(Ht.height*tn),R.isDataArrayTexture?Xe=Ht.depth:R.isData3DTexture?Xe=Math.floor(Ht.depth*tn):Xe=1,Je=0,ot=0,ut=0}ce!==null?(qe=ce.x,wt=ce.y,rn=ce.z):(qe=0,wt=0,rn=0);let Nt=Ue.convert($.format),Tn=Ue.convert($.type),Ge;$.isData3DTexture?(Q.setTexture3D($,0),Ge=w.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Q.setTexture2DArray($,0),Ge=w.TEXTURE_2D_ARRAY):(Q.setTexture2D($,0),Ge=w.TEXTURE_2D),M.activeTexture(w.TEXTURE0),M.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,$.flipY),M.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),M.pixelStorei(w.UNPACK_ALIGNMENT,$.unpackAlignment);let Un=M.getParameter(w.UNPACK_ROW_LENGTH),yt=M.getParameter(w.UNPACK_IMAGE_HEIGHT),fi=M.getParameter(w.UNPACK_SKIP_PIXELS),Oi=M.getParameter(w.UNPACK_SKIP_ROWS),Ss=M.getParameter(w.UNPACK_SKIP_IMAGES);M.pixelStorei(w.UNPACK_ROW_LENGTH,Ht.width),M.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ht.height),M.pixelStorei(w.UNPACK_SKIP_PIXELS,Je),M.pixelStorei(w.UNPACK_SKIP_ROWS,ot),M.pixelStorei(w.UNPACK_SKIP_IMAGES,ut);let Br=R.isDataArrayTexture||R.isData3DTexture,Ct=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let tn=Y.get(R),ws=Y.get($),Bt=Y.get(tn.__renderTarget),Ts=Y.get(ws.__renderTarget);M.bindFramebuffer(w.READ_FRAMEBUFFER,Bt.__webglFramebuffer),M.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ts.__webglFramebuffer);for(let zr=0;zr<Xe;zr++)Br&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Y.get(R).__webglTexture,he,ut+zr),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Y.get($).__webglTexture,Be,rn+zr)),w.blitFramebuffer(Je,ot,He,ke,qe,wt,He,ke,w.DEPTH_BUFFER_BIT,w.NEAREST);M.bindFramebuffer(w.READ_FRAMEBUFFER,null),M.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(he!==0||R.isRenderTargetTexture||Y.has(R)){let tn=Y.get(R),ws=Y.get($);M.bindFramebuffer(w.READ_FRAMEBUFFER,U),M.bindFramebuffer(w.DRAW_FRAMEBUFFER,G);for(let Bt=0;Bt<Xe;Bt++)Br?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,tn.__webglTexture,he,ut+Bt):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,tn.__webglTexture,he),Ct?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,ws.__webglTexture,Be,rn+Bt):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,ws.__webglTexture,Be),he!==0?w.blitFramebuffer(Je,ot,He,ke,qe,wt,He,ke,w.COLOR_BUFFER_BIT,w.NEAREST):Ct?w.copyTexSubImage3D(Ge,Be,qe,wt,rn+Bt,Je,ot,He,ke):w.copyTexSubImage2D(Ge,Be,qe,wt,Je,ot,He,ke);M.bindFramebuffer(w.READ_FRAMEBUFFER,null),M.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Ct?R.isDataTexture||R.isData3DTexture?w.texSubImage3D(Ge,Be,qe,wt,rn,He,ke,Xe,Nt,Tn,Ht.data):$.isCompressedArrayTexture?w.compressedTexSubImage3D(Ge,Be,qe,wt,rn,He,ke,Xe,Nt,Ht.data):w.texSubImage3D(Ge,Be,qe,wt,rn,He,ke,Xe,Nt,Tn,Ht):R.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Be,qe,wt,He,ke,Nt,Tn,Ht.data):R.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Be,qe,wt,Ht.width,Ht.height,Nt,Ht.data):w.texSubImage2D(w.TEXTURE_2D,Be,qe,wt,He,ke,Nt,Tn,Ht);M.pixelStorei(w.UNPACK_ROW_LENGTH,Un),M.pixelStorei(w.UNPACK_IMAGE_HEIGHT,yt),M.pixelStorei(w.UNPACK_SKIP_PIXELS,fi),M.pixelStorei(w.UNPACK_SKIP_ROWS,Oi),M.pixelStorei(w.UNPACK_SKIP_IMAGES,Ss),Be===0&&$.generateMipmaps&&w.generateMipmap(Ge),M.unbindTexture()},this.initRenderTarget=function(R){Y.get(R).__webglFramebuffer===void 0&&Q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Q.setTextureCube(R,0):R.isData3DTexture?Q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Q.setTexture2DArray(R,0):Q.setTexture2D(R,0),M.unbindTexture()},this.resetState=function(){Z=0,V=0,X=null,M.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function Xs(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Mt,c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(e){let u;if(t)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,u,h),c+=u}}if(t){let h=0,d=[];for(let f=0;f<i.length;++f){let u=i[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=i[f].attributes.position.count}a.setIndex(d)}for(let h in r){let d=om(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][f]);let m=om(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(m)}}}return a}function om(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),l=new Ft(o,t,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=a/t;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);l.setComponent(f+d,m,x)}}else o.set(h.array,a);a+=h.count*t}return s!==void 0&&(l.gpuType=s),l}var am={duelist:{width:.32,hips:.17,arm:.86,boot:.105,dark:795696,cloth:2312283,armor:3765123,trim:11137756,accent:1166777,light:10878959,skin:14263425,shade:9920086,hair:4466463},breaker:{width:.45,hips:.23,arm:1.28,boot:.145,dark:2432040,cloth:5056824,armor:10045750,trim:16757627,accent:14371367,light:16767138,skin:11827031,shade:6897997,hair:3876661},arcanist:{width:.33,hips:.18,arm:.93,boot:.1,dark:2168120,cloth:4665444,armor:6635664,trim:15385211,accent:11631850,light:16374783,skin:10842713,shade:6439764,hair:14861779},ranger:{width:.28,hips:.174,arm:.82,boot:.096,dark:2108712,cloth:3041085,armor:6657604,trim:15780215,accent:11066465,light:15269800,skin:14854279,shade:12153942,hair:11948073},shade:{width:.265,hips:.152,arm:.83,boot:.092,dark:2168352,cloth:4268076,armor:7417921,trim:13800589,accent:13120854,light:16750753,skin:13276803,shade:8080982,hair:2102561},warden:{width:.405,hips:.218,arm:1.18,boot:.13,dark:1516354,cloth:2506361,armor:4024244,trim:15517308,accent:5410282,light:14543615,skin:11847387,shade:4609652,hair:2437967}},Er=i=>Math.max(0,Math.min(1,i)),li=i=>{let e=Er(i);return e*e*(3-2*e)},lm=Po.lerp,um=new k(0,1,0),Ab=new k(0,-1,0);function Hf(i,e=0,t=0,n=0){let s=new mt;return s.position.set(e,t,n),i.add(s),s}function Fo(i,e,t,n,s,r,o=0,l=0,a=0){let c=t.index?t.toNonIndexed():t;c!==t&&t.dispose(),c.deleteAttribute("uv"),c.rotateX(o).rotateY(l).rotateZ(a).translate(n,s,r);let h=new Fe(e),d=new Float32Array(3*c.attributes.position.count);for(let f=0;f<d.length;f+=3)h.toArray(d,f);c.setAttribute("color",new Ft(d,3)),i.pieces.push(c)}function Xt(i,e,t,n,s,r,o,l,a=0,c=0,h=0){Fo(i,e,new Pn(r,o,l),t,n,s,a,c,h)}function lt(i,e,t,n,s,r,o,l,a=0,c=0,h=0){Fo(i,e,new Ai(1,0).scale(r,o,l),t,n,s,a,c,h)}function Dt(i,e,t,n,s,r,o,l,a=1,c=8,h=0){let d=new wn(r,o,l,c).scale(1,1,a);Fo(i,e,d,t,n,s,0,0,h)}function ct(i,e,t,n,s,r,o=6){let l=new k(...t),a=new k(...n).sub(l),c=new wn(r,s,a.length(),o),h=new Sn().setFromUnitVectors(um,a.clone().normalize());c.applyQuaternion(h),l.addScaledVector(a,.5),Fo(i,e,c,l.x,l.y,l.z)}function Ot(i,e,t,n,s,r=0,o=0,l=0){let a=new Ti;a.moveTo(...t[0]);for(let h of t.slice(1))a.lineTo(...h);a.closePath();let c=new yr(a,{depth:s,bevelEnabled:!1});Fo(i,e,c,r,o,n,0,0,l)}function Xf(i,e,t,n,s,r,o,l=0,a=0){Fo(i,e,new qi(r,o,5,18),t,n,s,l,a)}function ds(i,e,t,n,s,r){let o=[[0,r],[r*.68,0],[0,-r],[-r*.68,0]];Ot(i,e.trim,o,s,.02,t,n),lt(i,e.light,t,n,s+.027,r*.36,r*.58,r*.24)}function Eb(i,e,t){let n=e.width;if(Dt(i,e.cloth,0,.335,0,n,n*.63,.59,.72,10),Dt(i,e.dark,0,.11,0,n*.73,n*.73,.12,.78,10),Dt(i,e.trim,0,.153,0,n*.74,n*.74,.022,.79,10),ds(i,e,0,.113,n*.58,.052),t==="breaker"){lt(i,e.armor,0,.444,.125,.43,.235,.232);let s=[[-.32,.07],[0,-.032],[.32,.07],[.25,-.01],[0,-.1],[-.25,-.01]];for(let r=0;r<3;r++)Ot(i,r===0?e.trim:e.dark,s,.287,.027,0,.495-r*.09);ds(i,e,0,.518,.321,.075),Dt(i,e.dark,0,.654,0,.224,.264,.108,.9,10),Xt(i,e.accent,.05,.009,.27,.222,.285,.04,-.12,0,-.14);return}if(t==="ranger"){Ot(i,e.armor,[[-.262,.59],[.214,.582],[.188,.235],[0,.172],[-.185,.258]],.155,.036),ct(i,6505519,[-.24,.605,.188],[.162,.183,.202],.036,.028),ds(i,e,-.11,.477,.215,.045),ct(i,6898734,[-.255,.94,-.257],[.186,.116,-.231],.094,.077,8),ct(i,e.trim,[-.255,.94,-.257],[-.221,.876,-.255],.099,.099,8);for(let s of[-.057,0,.052])ct(i,e.trim,[-.223+s,.884,-.253],[-.389+s,1.194,-.269],.013,.013),lt(i,e.light,-.365+s,1.164,-.267,.033,.075,.018,0,0,.49);return}if(t==="shade"){Ot(i,e.armor,[[-.325,.606],[.29,.625],[.259,.482],[.08,.432],[-.275,.512]],.145,.055);for(let s of[-1,1])ct(i,e.dark,[s*.263,.55,.195],[-s*.168,.187,.162],.037,.028),ct(i,e.accent,[s*.25,.523,.22],[-s*.162,.193,.182],.009,.009);return}if(t==="warden"){let s=[[-.358,.572],[-.23,.651],[.23,.651],[.358,.572],[.27,.314],[0,.206],[-.27,.314]];Ot(i,e.skin,s,.17,.12),Ot(i,e.armor,s.map(([r,o])=>[r*.91,o*.86+.054]),.29,.034),ds(i,e,0,.494,.329,.123);for(let r of[-1,1])ct(i,e.trim,[r*.311,.52,.32],[0,.283,.322],.015,.015);Dt(i,e.skin,0,.646,0,.18,.235,.095,.85,10);return}for(let s of[-1,1]){let r=[s*n*.83,.59],o=[s*(t==="duelist"?-.11:.06),.245];Ot(i,e.armor,[r,[s*n,.515],[s*n*.67,.245],o],.168,.022),ct(i,e.trim,[...r,.195],[...o,.195],.013,.017)}if(t==="duelist")Dt(i,e.accent,0,.657,.005,.177,.243,.13,.91,9,-.13),Ot(i,1485994,[[-.22,.062],[.206,.1],[.13,-.045],[.027,-.102],[-.115,-.042]],.166,.06,0,.617),Xt(i,e.light,.035,.652,.232,.214,.023,.008,0,0,.12);else{Dt(i,e.dark,0,.625,0,.153,.223,.106,.92,10),ds(i,e,0,.512,.199,.085);for(let s of[-.2,.2])ct(i,e.trim,[s,.555,.187],[s*.72,.417,.218],.011,.009),lt(i,e.accent,s*.72,.401,.225,.021,.041,.012)}}function Cb(i,e,t){if(t==="warden"){lt(i,e.skin,0,.206,.006,.252,.279,.244),lt(i,e.armor,0,.311,.029,.259,.189,.242),Ot(i,e.shade,[[-.217,.24],[.217,.24],[.207,.049],[0,-.014],[-.207,.049]],.175,.08),Xt(i,e.dark,0,.194,.261,.343,.05,.039),Xt(i,e.light,0,.199,.285,.229,.019,.013);for(let n of[-1,1])ct(i,e.trim,[n*.19,.238,.24],[n*.098,.064,.267],.019,.018),Xt(i,e.dark,n*.056,.09,.264,.022,.057,.021);Ot(i,e.trim,[[-.036,.25],[0,.306],[.036,.25],[0,.157]],.272,.033),ct(i,e.trim,[0,.408,.107],[0,.526,-.109],.072,.042),lt(i,e.accent,0,.509,-.1,.083,.09,.233,-.29);return}if(t==="shade"){Dt(i,e.dark,0,-.023,0,.111,.133,.14),lt(i,e.armor,0,.197,-.02,.246,.267,.235),lt(i,e.cloth,0,.321,-.052,.249,.217,.24,-.19),Ot(i,e.dark,[[-.194,.257],[0,.289],[.194,.257],[.156,.058],[0,.012],[-.156,.058]],.177,.051);for(let n of[-1,1])Xt(i,e.light,n*.083,.204,.234,.079,.027,.012,0,0,n*.13),ct(i,e.armor,[n*.02,.284,.229],[n*.193,.227,.218],.025,.035);Ot(i,e.accent,[[-.176,.135],[0,.166],[.176,.135],[.126,.072],[0,.035],[-.126,.072]],.222,.036);return}Dt(i,e.shade,0,-.036,0,.093,.1,.16),lt(i,e.skin,0,.167,.044,.214,.235,.197);for(let n of[-1,1])lt(i,e.shade,n*.183,.132,.028,.063,.087,.054),Xt(i,e.dark,n*.084,.195,.212,.075,.022,.012,0,0,n*.15),Xt(i,e.trim,n*.085,.196,.222,.021,.015,.007);if(lt(i,e.skin,0,.159,.221,.036,.052,.048),lt(i,e.hair,0,.263,-.016,.221,.198,.215),t==="ranger")ct(i,e.hair,[-.135,.344,.098],[.17,.183,.136],.09,.007),ct(i,15039033,[-.121,.362,.145],[.143,.215,.178],.038,.005),ct(i,e.hair,[-.137,.306,.108],[-.179,.081,.088],.061,.01),lt(i,e.trim,-.187,.104,.125,.026,.041,.02),Xt(i,10111826,0,.079,.207,.055,.012,.016);else if(t==="duelist")ct(i,e.hair,[.094,.337,.12],[-.206,.126,.145],.112,.006),ct(i,10667476,[.065,.376,.142],[-.181,.164,.166],.039,.004),ct(i,e.hair,[.109,.341,.132],[.21,.217,.106],.084,.01),lt(i,e.trim,-.198,.081,.097,.024,.04,.025),Ot(i,e.dark,[[-.177,.024],[.177,.017],[.142,-.052],[0,-.096],[-.12,-.068]],.135,.064,0,.09);else if(t==="breaker"){lt(i,e.dark,0,.189,-.02,.265,.291,.235),lt(i,e.armor,0,.295,.006,.264,.181,.251),Ot(i,e.dark,[[-.232,.07],[.232,.07],[.194,-.047],[0,-.131],[-.194,-.047]],.17,.091,0,.123),Ot(i,e.trim,[[-.211,.04],[0,0],[.211,.04],[.178,.002],[0,-.042],[-.178,.002]],.248,.023,0,.193),Xt(i,e.accent,0,.312,.087,.098,.202,.241,-.2);for(let n of[-1,1])Xt(i,e.light,n*.106,.182,.278,.105,.018,.012,0,0,n*.23),lt(i,e.armor,n*.209,.139,.07,.095,.181,.125,0,0,n*.2)}else{lt(i,e.hair,0,.062,.153,.135,.083,.093),ct(i,e.hair,[-.022,.075,.18],[-.08,-.183,.155],.095,.008,5);for(let n of[-1,1])ct(i,e.hair,[0,.131,.222],[n*.125,.066,.18],.022,.009);Dt(i,e.dark,0,.365,-.008,.448,.475,.045,.87,16,-.1),Dt(i,e.trim,0,.381,-.008,.455,.461,.021,.87,16,-.1),Dt(i,e.armor,0,.411,-.008,.262,.446,.056,.87,16,-.1),ct(i,e.cloth,[.007,.435,-.01],[.086,.678,-.062],.257,.127,9),ct(i,e.armor,[.083,.675,-.06],[.223,.855,-.122],.125,.006,8),Dt(i,e.trim,.014,.46,-.02,.221,.245,.034,.96,10,-.21),ds(i,e,-.057,.469,.229,.068)}}function Rb(i,e,t,n,s,r){let o=n.arm;if(Dt(i,n.cloth,0,-.169,0,o*.135,o*.109,.353),s==="breaker"){lt(i,n.armor,r*.033,-.058,.012,.257,.19,.217,0,0,r*.36),lt(i,n.trim,r*.092,.053,-.011,.165,.096,.166,0,0,r*.48);for(let l=0;l<2;l++)Xt(i,n.dark,r*.045,-.136-l*.066,.157,.238-l*.039,.045,.084,0,r*.21,r*.13)}else s==="warden"?(lt(i,n.skin,r*.063,-.056,.01,.233,.18,.198,0,0,r*.18),lt(i,n.armor,r*.11,-.028,.03,.185,.16,.187,0,0,r*.36),Xt(i,n.trim,r*.093,-.105,.171,.231,.042,.026,0,0,r*.32),Xt(e,n.skin,0,-.15,.051,.232,.235,.145)):(lt(i,n.armor,r*.024,-.061,.022,o*.181,.124,.145,0,0,r*.27),Xt(i,n.trim,r*.032,-.087,.129,o*.22,.032,.043,0,0,r*.28));Dt(e,n.dark,0,-.16,0,o*.113,o*.082,.317),Xt(e,n.armor,0,-.146,.091,o*.17,.226,.071),Dt(e,n.trim,0,-.25,0,o*.093,o*.092,.035),lt(t,s==="arcanist"?n.skin:n.dark,0,-.02,0,o*.09,.081,.087),s!=="arcanist"&&Xt(t,n.armor,0,-.002,.056,o*.13,.071,.029)}function Ib(i,e,t,n,s){Dt(i,n.cloth,0,-.206,0,n.boot*1.38,n.boot*1.03,.437,.93),lt(e,n.armor,0,-.02,.05,n.boot*1.15,.121,.118),Dt(e,n.dark,0,-.214,0,n.boot,n.boot*.84,.415,.96),s==="breaker"||s==="warden"?(Ot(e,s==="warden"?n.skin:n.armor,[[-.125,.02],[.125,.02],[.091,-.289],[0,-.334],[-.091,-.289]],.075,.068,0,-.045),Xt(e,n.trim,0,-.181,.151,.033,.234,.023)):(Xt(e,n.armor,0,-.184,.083,.1,.249,.049),Dt(e,n.trim,0,-.097,0,n.boot*1.05,n.boot*1.05,.023)),lt(t,n.dark,0,-.027,.084,n.boot*1.14,.096,.207),Xt(t,n.dark,0,-.078,.057,n.boot*1.98,.055,.306),lt(t,n.armor,0,-.036,.188,n.boot*1.02,.06,.103)}var Cr=[0,.898,-.128],cm={ranger(i,e){let t=[[0,.07,.065],[0,.26,.108],[0,.52,.015],[0,.742,-.203],[0,.82,-.198],Cr];Dt(i,e.dark,0,0,.037,.059,.059,.244);for(let n of[-1,1]){for(let s=1;s<t.length;s++){let r=t[s-1],o=t[s];ct(i,s%2?e.trim:e.armor,[r[0],r[1]*n,r[2]],[o[0],o[1]*n,o[2]],.066-s*.008,.058-s*.008)}lt(i,e.light,0,n*Cr[1],Cr[2],.038,.037,.042)}},shade(i,e){Dt(i,e.dark,0,-.013,0,.041,.041,.237),lt(i,e.accent,0,-.15,0,.05,.055,.046),ct(i,e.trim,[-.117,.095,0],[.108,.16,0],.026,.022),Ot(i,16766417,[[-.079,.12],[.088,.127],[.141,.387],[.019,.738],[-.029,.452],[-.088,.351]],-.031,.063),Ot(i,e.armor,[[-.044,.157],[.06,.157],[.106,.395],[.019,.663],[.004,.399]],.032,.013)},warden(i,e){ct(i,e.shade,[0,-.219,0],[0,.624,0],.062,.046),lt(i,e.trim,0,-.213,0,.073,.081,.073),Dt(i,e.dark,0,-.049,0,.07,.07,.248),Dt(i,e.trim,0,.451,0,.105,.075,.083),Dt(i,e.skin,0,.584,0,.135,.139,.27,1,8);for(let t=0;t<4;t++){let n=t*Math.PI/2;Xt(i,e.armor,Math.sin(n)*.113,.589,Math.cos(n)*.113,.145,.225,.115,0,n)}lt(i,e.trim,0,.735,0,.109,.078,.109)}};function Pb(i,e){let t=[[-.347,.62],[-.253,.728],[.253,.728],[.347,.62],[.32,-.504],[0,-.744],[-.32,-.504]];Ot(i,e.trim,t,.039,.09),Ot(i,e.armor,t.map(([n,s])=>[n*.87,s*.91]),.127,.034),Ot(i,e.cloth,[[-.271,.49],[-.269,-.46],[0,-.655],[.268,-.46],[.268,.49],[0,.592]],.156,.021),ds(i,e,0,.196,.176,.187),Xt(i,e.trim,0,-.244,.184,.061,.462,.018);for(let n of[-1,1]){ct(i,e.skin,[0,-.106,.192],[n*.235,.056,.192],.019,.021);for(let s of[-.454,.47])lt(i,e.skin,n*.268,s,.165,.042,.048,.034)}Xt(i,e.shade,0,0,-.011,.27,.142,.106)}function hm(i,e,t){if(cm[t]){cm[t](i,e);return}if(t==="arcanist"){ct(i,e.dark,[0,-.88,0],[0,.975,0],.043,.052),ct(i,e.armor,[0,-.82,.016],[0,.9,.016],.025,.03);for(let a of[-.86,-.42,.15,.9])Dt(i,e.trim,0,a,0,.062,.054,.066);Xf(i,e.trim,0,1.145,0,.198,.022),Xf(i,e.trim,0,1.145,0,.151,.015,0,Math.PI/2);for(let a of[-1,1])ct(i,e.trim,[a*.028,.888,0],[a*.158,1.173,0],.031,.015);return}let n=t==="breaker",s=n?.316:.178,r=n?.208:.16;Dt(i,e.dark,0,n?-.145:-.029,0,n?.064:.043,n?.058:.045,n?.61:.34);for(let a=0;a<(n?8:4);a++)Dt(i,a%2?e.cloth:e.accent,0,.093-a*.068,0,n?.067:.049,n?.067:.049,.028);lt(i,e.trim,0,n?-.456:-.208,0,.063,.069,.059);for(let a of[-1,1])ct(i,e.trim,[0,r,0],[a*s,r+(n?.113:-.053),0],n?.066:.041,.025);let o=n?[[-.153,r],[.153,r],[.239,.39],[.215,1.56],[0,1.83],[-.215,1.56],[-.239,.39]]:[[-.051,r],[.054,r],[.046,.75],[.003,1.205],[-.134,1.45],[-.099,1.154],[-.066,.75]],l=n?[[-.111,r],[.111,r],[.165,.4],[.148,1.526],[0,1.76],[-.148,1.526],[-.165,.4]]:[[-.039,r],[.053,r],[.044,.75],[.001,1.197],[-.131,1.441],[-.056,1.172],[-.032,.75]];Ot(i,n?16765332:14483455,o,n?-.059:-.025,n?.118:.05);for(let a of[-1,1]){let c=n?.06:.026;if(Ot(i,n?5650241:3434371,l,a*c+(a<0?-.006:0),.006),n){let h=[[-.023,.45],[.019,.45],[.011,1.536],[0,1.622],[-.012,1.536]];Ot(i,e.accent,h,a*(c+.007),.008);for(let d of[.54,.67,.8])ds(i,e,0,d,a*(c+.016),.042)}}}function Ye(i,e,t,{dip:n=0,lean:s=0,turn:r=0,tilt:o=0,step:l=0,offhand:a=null}={}){return{grip:i,free:e,blade:t,dip:n,lean:s,turn:r,tilt:o,step:l,offhand:a}}var fm={duelist:Ye([.46,.19,.31],[-.45,.3,.08],[1.17,.69,-.13]),breaker:Ye([.395,.43,.27],null,[1.32,1.07,.12],{dip:.032,turn:.11}),arcanist:Ye([.46,.26,.2],[-.36,.27,.18],[.58,1.4,0]),ranger:Ye([.43,.25,.29],[-.39,.27,.17],[.45,1.39,-.32],{turn:.15}),shade:Ye([.42,.25,.29],[-.43,.3,.27],[1.54,-.98,.1],{dip:.09,lean:.19,turn:-.12,offhand:[-1.57,-.94,-.14]}),warden:Ye([.5,.26,.17],[-.43,.29,.36],[.52,1.13,-.18],{dip:.035,turn:-.12,offhand:[-.24,1.41,-.08]})},cl={duelist:{fire:[Ye([.55,.44,-.14],[-.44,.46,.35],[1.92,.38,.16],{turn:.39,tilt:-.09}),Ye([.21,.51,.63],[-.53,.4,-.17],[.01,.16,.12],{lean:.21,turn:-.14,step:.35}),Ye([-.16,.34,.45],[-.51,.25,-.18],[-1.74,.02,.14],{lean:.19,turn:-.51,step:.4})],slash:[Ye([.21,.59,.41],[-.19,.62,.47],[-1.24,.57,.22],{dip:.13,lean:.17,turn:-.25}),Ye([.25,.64,.59],[-.49,.44,.07],[-.02,.32,.34],{lean:.15,step:.3}),Ye([.57,.7,.23],[-.44,.34,-.13],[1.52,.62,.2],{turn:.31,tilt:-.12,step:.26})],spell:[Ye([.43,.36,-.2],[-.25,.53,.47],[.08,.15,-.27],{dip:.13,turn:.4,step:-.16}),Ye([.29,.46,.73],[-.46,.51,-.25],[0,-.045,-.15],{dip:.12,lean:.39,turn:-.14,step:.7}),Ye([.25,.41,.62],[-.45,.4,-.2],[0,-.11,-.1],{dip:.13,lean:.29,turn:-.12,step:.66})]},breaker:{fire:[Ye([.57,.33,-.16],null,[1.97,.17,.3],{dip:.16,turn:.56,tilt:-.08}),Ye([.23,.32,.6],null,[.025,.075,.26],{dip:.095,lean:.24,turn:-.15,step:.42}),Ye([-.22,.36,.44],null,[-1.75,.09,.22],{dip:.12,lean:.24,turn:-.5,step:.39})],slash:[Ye([.27,.91,.12],null,[.1,Math.PI-.85,.03],{dip:.04,lean:-.21,turn:.18,step:-.15}),Ye([.17,.56,.61],null,[-.12,-.24,.1],{dip:.22,lean:.37,turn:-.08,step:.51}),Ye([.13,.27,.61],null,[-.24,-.17,.12],{dip:.22,lean:.32,turn:-.12,step:.53})],spell:[Ye([.22,1.03,-.04],null,[0,Math.PI-.23,-.02],{lean:-.26,turn:.02,step:-.13}),Ye([.19,.44,.61],null,[0,-.15,.11],{dip:.18,lean:.45,turn:.02,step:.58}),Ye([.2,.21,.57],null,[0,-.155,.11],{dip:.23,lean:.29,turn:.02,step:.58})]},arcanist:{fire:[Ye([.42,.29,.03],[-.19,.56,.37],[.2,1.27,0],{dip:.03,turn:.16}),Ye([.3,.37,.58],[-.21,.57,.62],[0,.59,.16],{lean:.17,turn:-.09,step:.23}),Ye([.35,.26,.45],[-.27,.56,.43],[.14,.79,.11],{lean:.085,turn:-.14,step:.13})],slash:[Ye([.32,.42,.38],[-.22,.52,.48],[-1.6,1.08,.35],{dip:.11,lean:.13}),Ye([.34,.53,.45],[-.38,.62,.52],[-1.59,.52,.39],{dip:.16,lean:.23,step:.18}),Ye([.39,.38,.39],[-.33,.48,.41],[-1.34,.92,.32],{dip:.12,lean:.17,step:.14})],spell:[Ye([.37,.91,.15],[-.38,.87,.27],[0,1.43,.04],{lean:-.13,tilt:-.07}),Ye([.39,.43,.53],[-.49,.57,.61],[-.09,.45,.13],{dip:.16,lean:.27,turn:-.07,step:.34}),Ye([.44,.25,.47],[-.55,.43,.37],[.11,.69,.08],{dip:.19,lean:.22,tilt:.08,step:.24})]},ranger:{fire:[Ye([.21,.48,.65],[.08,.54,.08],[-.09,1.49,-.15],{turn:-.09,step:.15}),Ye([.21,.5,.69],[.07,.535,.03],[-.08,1.53,-.13],{turn:-.07,step:.16}),Ye([.22,.47,.66],[-.04,.53,-.16],[-.11,1.57,-.21],{turn:-.12,step:.12})],slash:[Ye([.25,.42,.57],[.09,.49,.09],[-.12,1.43,-.58],{dip:.18,lean:-.29,step:-.48}),Ye([.22,.43,.66],[.05,.51,.04],[-.11,1.48,-.81],{lean:-.32,turn:-.13,tilt:.17,step:-.73}),Ye([.25,.41,.58],[-.15,.57,-.08],[-.1,1.61,-.56],{dip:.16,lean:-.16,tilt:.09,step:-.55})],spell:[Ye([.21,.61,.7],[.16,.654,-.125],[-.09,1.47,-.03],{turn:-.08,lean:.08,step:.31}),Ye([.21,.55,.72],[.16,.608,-.15],[-.07,1.53,-.01],{turn:-.07,lean:.1,step:.4}),Ye([.23,.66,.6],[-.07,.72,-.24],[.12,1.79,.14],{turn:-.22,lean:-.19,step:.53})]},shade:{fire:[Ye([.48,.29,-.04],[-.29,.48,.48],[1.55,.13,.3],{dip:.14,turn:.33,offhand:[-1.47,-.52,.29]}),Ye([.14,.49,.66],[-.39,.29,.36],[-.35,-.12,.3],{dip:.09,lean:.34,turn:-.18,step:.31,offhand:[-1.61,-.37,-.05]}),Ye([-.17,.34,.49],[-.28,.46,.54],[-1.53,-.41,.1],{dip:.1,lean:.27,turn:-.43,step:.37,offhand:[.03,.29,-.36]})],slash:[Ye([.43,.26,.11],[-.4,.28,.34],[1.89,-.41,.13],{dip:.28,lean:.36,turn:.29,step:-.36,offhand:[-1.29,-.41,.16]}),Ye([.54,.25,.04],[-.52,.27,.15],[2.08,-.08,.16],{dip:.28,lean:.7,turn:.04,step:.75,offhand:[-2.05,.02,.22]}),Ye([.39,.28,.47],[-.4,.19,.08],[1.11,-.54,-.12],{dip:.23,lean:.41,turn:-.26,step:.59,offhand:[-2.02,-.26,.17]})],spell:[Ye([.33,.63,-.06],[-.15,.45,.54],[-.18,.08,-.15],{dip:.2,lean:.09,turn:.42,step:-.34,offhand:[-.65,-.41,-.16]}),Ye([.19,.52,.76],[-.2,.46,.62],[.02,-.075,-.13],{dip:.14,lean:.5,turn:-.12,step:.68,offhand:[-.17,-.11,-.1]}),Ye([.22,.38,.64],[-.36,.31,.45],[.13,-.58,-.14],{dip:.19,lean:.43,turn:-.23,step:.64,offhand:[-.71,-.57,.14]})]},warden:{fire:[Ye([.48,.59,-.12],[-.37,.29,.46],[1.55,.69,-.12],{dip:.09,turn:.43,offhand:[-.16,1.54,-.09]}),Ye([.29,.52,.66],[-.43,.31,.38],[.02,.35,-.23],{dip:.11,lean:.26,turn:-.08,step:.38,offhand:[-.37,1.47,.14]}),Ye([-.15,.3,.48],[-.44,.31,.39],[-1.38,.16,.08],{dip:.1,lean:.22,turn:-.41,step:.38,offhand:[.11,1.51,.16]})],slash:[Ye([.5,.29,.06],[-.17,.45,.56],[.57,1.37,-.18],{dip:.16,lean:.13,turn:-.12,step:-.12,offhand:[.13,1.6,.04]}),Ye([.5,.29,.04],[-.16,.47,.61],[.58,1.38,-.19],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]}),Ye([.5,.29,.04],[-.17,.43,.58],[.56,1.36,-.18],{dip:.18,lean:.17,turn:-.12,step:-.12,offhand:[.13,1.59,.02]})],spell:[Ye([.51,.34,-.05],[-.43,.31,.43],[1.06,1.35,.02],{dip:.21,lean:.34,turn:.14,step:-.28,offhand:[-.35,1.41,-.31]}),Ye([.49,.38,.04],[-.18,.35,.7],[1.51,.97,.04],{dip:.18,lean:.49,turn:.12,step:.82,offhand:[-.12,1.82,-.17]}),Ye([.45,.42,.16],[-.18,.3,.65],[1.06,1.17,-.08],{dip:.15,lean:.35,turn:.1,step:.71,offhand:[-.1,1.73,-.15]})]}};function qs(i,e,t,n){for(let s of["dip","lean","turn","tilt","step"])i[s]=lm(e[s],t[s],n);for(let s of["grip","free","blade","offhand"])if(i[s])for(let r=0;r<3;r++)i[s][r]=lm(e[s][r],t[s][r],n)}function Lb(i,e,t){let n=fm[e],s=t.action,r=s&&cl[e][s.key];if(!r){let m=e==="breaker"?cl.breaker.spell[0]:cl[e].slash[0],x=Er((t.guard??0)/.1);return qs(i,n,m,x*(e==="breaker"?.35:1)),x}let[o,l,a]=r,c=Math.max(0,s.wind),h=Math.max(0,c-2),d=Math.max(1,s.recovery),f=Math.min(5,Math.max(1,d*.45)),u=s.age;if((e==="duelist"||e==="warden")&&s.key==="slash"){let m=u<c?li(u/2):1-li((u-c)/d);return qs(i,n,o,m),m}return u<h?qs(i,n,o,li(u/Math.max(1,h*.78))):u<c?qs(i,o,l,li((u-h)/(c-h))):u<c+f?qs(i,l,a,li((u-c)/f)):qs(i,a,n,li((u-c-f)/Math.max(1,d-f))),u<c+f?1:1-li((u-c-f)/Math.max(1,d-f))}function Wf(i,e,t,n,s){i.position.copy(e),s.subVectors(t,e),i.scale.y=s.length()/n,i.quaternion.setFromUnitVectors(Ab,s.normalize())}function dm(i,e,t){Object.hasOwn(am,e)||(e="duelist");let n=am[e],s=(Number(t)||0)*2.07,r=Hf(i),o=Hf(r),l=[],a=new ri({vertexColors:!0,roughness:.67,metalness:.06}),c=e==="arcanist"?new ri({vertexColors:!0,emissive:13735679,emissiveIntensity:.42,roughness:.28}):null;function h(ee,N,P,K,le=a){let fe=Hf(ee,N,P,K);return fe.pieces=[],l.push({part:fe,material:le}),fe}let d=h(o,0,1.012,0),f=h(d,0,.02,0),u=h(f,0,.727,.035);Dt(d,n.dark,0,0,0,n.hips*1.28,n.hips*1.28,.202,.82),Eb(f,n,e),Cb(u,n,e);let m=[-1,1].map(ee=>{let N=h(f),P=h(f),K=h(f);return Rb(N,P,K,n,e,ee),{side:ee,upper:N,lower:P,hand:K}}),x=[-1,1].map(ee=>{let N=h(d,ee*n.hips,-.038,0),P=h(N,0,-.44,0),K=h(P,0,-.43,0);return Ib(N,P,K,n,e),{side:ee,upper:N,lower:P,boot:K}}),p=[],g;if(e==="ranger"&&(g=h(u,.08,.303,-.179),lt(g,n.trim,0,0,0,.09,.074,.076),ct(g,n.hair,[.01,0,0],[.067,-.1,-.146],.082,.093,8),ct(g,n.hair,[.067,-.1,-.146],[.19,-.252,-.213],.095,.079,8),ct(g,n.hair,[.19,-.252,-.213],[.245,-.475,-.223],.078,.009,8),ct(g,15038008,[.077,-.095,-.077],[.207,-.296,-.154],.03,.008)),e==="duelist"){let ee=h(f,-.146,.656,-.163),N=h(ee,.025,-.434,.016);Ot(ee,n.accent,[[-.105,.03],[.117,.019],[.138,-.23],[.106,-.465],[-.09,-.448]],-.015,.035),Ot(N,n.accent,[[-.118,.03],[.096,.025],[.132,-.26],[.064,-.46],[-.014,-.325],[-.071,-.41]],-.016,.03),ct(ee,n.light,[.077,0,.027],[.108,-.442,.025],.012,.01),ct(N,n.light,[.065,0,.027],[.099,-.272,.024],.011,.008),p.push(ee,N)}else{let ee=e==="arcanist";for(let N of[-1,1]){let P=h(d,N*n.hips*1.02,.068,ee?-.144:.114),K=ee?.755:e==="shade"?.48:e==="ranger"?.349:.412;Ot(P,n.armor,[[-.13,0],[.137,0],[.162,-K*.72],[.089,-K],[-.162,-K*.91]],-.039,.078);for(let le of[-.046,.046])ct(P,n.trim,[.12,-.022,le],[.139,-K*.71,le],.015,.012),ct(P,n.trim,[.139,-K*.71,le],[.087,-K+.019,le],.012,.009);if(ee)ds(P,n,0,-.61,-.06,.072);else for(let le=1;le<4;le++)Xt(P,n.dark,0,-le*.09,.046,.226,.028,.049);p.push(P)}}let b=h(f);b.rotation.order="YXZ",hm(b,n,e);let T;(e==="shade"||e==="warden")&&(T=h(f),T.rotation.order="YXZ",e==="shade"?hm(T,n,e):Pb(T,n));let v,S,y,A,_,E=new k(0,0,1);if(e==="ranger"){y=new k,A=new k,_=new k,v=[-1,1].map(ee=>{let N=h(b,Cr[0],ee*Cr[1],Cr[2]);return ct(N,n.light,[0,0,0],[0,-1,0],.008,.008,4),N}),S=h(b),ct(S,n.trim,[0,0,0],[0,0,.915],.015,.012,5),lt(S,n.light,0,0,.915,.048,.034,.133);for(let ee of[-1,1])Xt(S,n.accent,0,ee*.026,.078,.012,.035,.118)}let I,L=e==="shade"?new Pt({vertexColors:!0,transparent:!0,depthWrite:!1}):null;if(L){I=h(r,0,0,0,L);for(let[ee,N,P,K]of[[0,.8,3.6,.15],[-.3,.51,2.8,.12],[.31,1.19,2,.075]])lt(I,n.accent,ee,N,-P*.5,K,K*.42,P*.53);I.visible=!1}let B,W;if(e==="arcanist"){B=h(b,0,1.145,0,c),lt(B,n.accent,0,0,0,.105,.177,.105),lt(B,n.light,0,.042,0,.068,.116,.073,.12,.52),W=h(b,0,1.145,0,c),Xf(W,16243450,0,0,0,.268,.013);for(let[ee,N]of[[.269,0],[0,.269],[-.269,0],[0,-.269]])lt(W,n.light,ee,N,0,.043,.045,.019);W.visible=!1}for(let{part:ee,material:N}of l){let P=new ft(Xs(ee.pieces),N);P.castShadow=N===a,P.receiveShadow=N===a,ee.add(P);for(let K of ee.pieces)K.dispose();delete ee.pieces}let U=Ye([0,0,0],e==="breaker"?null:[0,0,0],[0,0,0],{offhand:T?[0,0,0]:null}),G=new k,Z=new k,V=new k,X=new k,te=new k,D,z,H,oe=-1/0;function be(ee,N,P=!0){let K=ee.hp<=0;K?D??=N:D=void 0;let le=K?li((N-D)/.44):0,fe=Er(Math.hypot(ee.vx??0,ee.vz??0)/4.5),Se=Er((ee.dash??0)/.16),Te=Er((ee.hit??0)/.18),re=Er((ee.stun??0)/.25),se=ee.height??0,ae=Er(se/.9),ue=N*14.6+s,xe=Lb(U,e,ee);if(e==="duelist"){let C=ee.stats?.parry??0;(N<oe||C<z||ee.action||Se)&&(H=void 0),N>=oe&&C>z&&(H=N),z=C,oe=N;let M=N-(H??-1/0);if(!K&&!ee.action&&!Se&&M<.22){let[,O,Y]=cl.duelist.slash;xe=1-li((M-.06)/.16),M<.06?qs(U,O,Y,li(M/.06)):qs(U,Y,fm.duelist,1-xe)}}let me=fe*(1-xe*.73);r.position.set(ee.x,se,ee.z),r.rotation.y=ee.action?.angle??ee.angle,o.position.set(0,le*.108,0),o.rotation.set(1.37*le-Te*.14,0,-.34*le),d.position.y=1.012+Math.sin(N*4.3+s)*.018+Math.abs(Math.sin(ue))*me*.05-U.dip-Se*.125-re*.06,f.rotation.set(U.lean+me*.19+Se*.4-Te*.21,U.turn-Math.sin(ue)*me*.14,U.tilt+Te*.2+Math.cos(ue)*me*.08),u.rotation.set(-me*.13-Se*.23-U.lean*.44,-U.turn*.65,-f.rotation.z*.48);for(let{side:C,upper:M,lower:O,boot:Y}of x){let Q=Math.sin(ue)*C;M.rotation.set(-C*.16+Q*.75*me-C*(U.step*.59+Se*.53)-ae*(C>0?.82:.29)-U.dip*1.4,C*.1,C*(.07+Math.abs(U.step)*.11)),O.rotation.x=.145+Math.max(0,-Q)*.72*me+Se*.34+ae*(C>0?.53:.92)+U.dip*2.15,Y.rotation.x=-M.rotation.x*.78-O.rotation.x*.75}for(let[C,M]of p.entries()){let O=Math.sin(N*(7+me*4)+s-C*1.56);if(e==="duelist")M.rotation.set((C?-.13:1.06+me*.35+Se*.41)+O*(.14+me*.15),-U.turn*(C?.79:.57)+O*.14,(C?-.14:.33)+O*.15);else{let Y=C?1:-1;M.rotation.set((e==="arcanist"?.29:-.11)+me*.32+Se*.48+O*.08,-U.turn*.22,Y*(.17+ae*.3)+O*.07)}}g&&(g.rotation.x=me*.55+Se*.61+ae*.32+Math.sin(N*9)*.09,g.rotation.z=U.turn*.39+Math.cos(ue)*(.06+me*.22));let[F,J,ie]=U.blade,[w,ve,we]=U.grip;b.position.set(w,ve+Math.sin(ue)*me*.047,we-Se*(1-xe)*.34),b.rotation.set(Math.PI/2-J-Se*(1-xe)*.48,F,ie),Z.copy(um).applyQuaternion(b.quaternion);for(let{side:C,upper:M,lower:O,hand:Y}of m){te.set(C*n.width,.578,.007),C>0?X.copy(b.position):U.free?(X.fromArray(U.free),X.z+=Math.sin(ue)*me*.12-Se*(1-xe)*.36):X.copy(b.position).addScaledVector(Z,-.274),Z.subVectors(X,te);let Q=Z.length();Z.normalize();let _e=e==="breaker"?.397:.355,ye=e==="breaker"?.359:.323,de=Math.max(1,Q/(_e+ye-.015)),ge=_e*de,Re=ye*de,We=Math.min(ge,(Q*Q+ge*ge-Re*Re)/(2*Math.max(Q,Math.abs(ge-Re)+.001)));if(G.set(C*.84,-.63,-.28),G.addScaledVector(Z,-G.dot(Z)).normalize(),V.copy(te).addScaledVector(Z,We).addScaledVector(G,Math.sqrt(Math.max(0,ge*ge-We*We))),Wf(M,te,V,.353,G),Wf(O,V,X,.317,G),Y.position.copy(X),Y.quaternion.copy(C>0||!U.free?b.quaternion:O.quaternion),C<0&&T){let[Le,Pe,$e]=U.offhand;T.position.copy(X),T.rotation.set(Math.PI/2-Pe,Le,$e),Y.quaternion.copy(T.quaternion)}}if(v){let C=ee.action,M=!K&&C&&cl.ranger[C.key]&&C.age<C.wind,O=C?li((C.age-C.wind)/3):1;y.set(0,.027,Cr[2]-(1-O)*.09),M&&(X.copy(m[0].hand.position).sub(b.position),S.quaternion.copy(b.quaternion).invert(),X.applyQuaternion(S.quaternion),y.lerp(X,li(C.age/Math.max(1,C.wind*.53))));for(let Y of v)Wf(Y,Y.position,y,1,Z);S.visible=!!M,M&&(S.position.copy(y),A.subVectors(_.set(0,.045,.109),y).normalize(),S.quaternion.setFromUnitVectors(E,A),S.scale.z=Math.max(1,y.length()/.75))}if(I){let C=ee.action,M=C?.age-C?.wind;I.visible=P&&!K&&C?.key==="slash"&&M>=0&&M<8,I.visible&&(L.opacity=.6*(1-li(M/8)),I.scale.set(1+M*.09,1,1))}if(B){let C=ee.action?xe:0;B.rotation.y=N*(.8+C*2.3),B.scale.setScalar(1+C*.16+.055*Math.sin(N*6)),c.emissiveIntensity=.33+C*.53,W.visible=!K&&C>.06&&ee.action?.key!=="fire",W.visible&&(W.rotation.set(N*.39,N*1.8,N*.87),W.scale.setScalar(.73+C*.47))}}function q(){r.removeFromParent();for(let{part:ee}of l)for(let N of ee.children)N.isMesh&&N.geometry.dispose();a.dispose(),c?.dispose(),L?.dispose()}return{update:be,dispose:q}}var Db={ranger:[3717745,16770714,2],shade:[13115737,16759429,2],warden:[4491484,16766327,1],duelist:[2348742,11534322,2],breaker:[16338206,16760643,1],arcanist:[11757823,16771505,0],prism:[12026879,16768902,0],forge:[16730395,16759362,1],flock:[1308090,13762553,2]};function pm(i){let e=[],t=[];function n(a,c,h,d){for(let f of[a,c,h])e.push(...f),t.push(d)}function s(a,c,h,d,f,u=0){let m=[a-c,0,h],x=[a+c,0,h],p=[a+c+u,0,d],g=[a-c+u,0,d];n(m,x,p,f),n(m,p,g,f)}let r=2*Math.PI;for(let a=0;a<120;a++){let c=a*r/120;s(c,.027,.925,.933,0),s(c,.016,.984,1,1),s(c,.006,.87,a%5?.91:.97,1),a%5===0&&n([c-.086,0,.84],[c+.086,0,.84],[c,0,.66],2),a%10===0&&(s(c,.008,.23,.84,0,.52),s(c,-.008,.23,.84,0,-.52));let h=.52+.4*(a*73%127)/127,d=.3+a*19%37/37;n([c-.022,0,h],[c+.028,0,h+.04],[c+.014,d,h],3)}let o=new Mt;o.setAttribute("position",new je(e,3)),o.setAttribute("tag",new je(t,1));let l=[0,1].map(()=>{let a=new Qt({transparent:!0,depthWrite:!1,side:Lt,blending:ai,uniforms:{phase:{value:0},styleId:{value:0},ink:{value:new Fe},edge:{value:new Fe}},vertexShader:`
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
    }`});a.forceSinglePass=!0;let c=new ft(o,a);return c.frustumCulled=!1,c.visible=!1,i.add(c),c});return{start(a){let c=Db[a.kind];if(!c)return;let h=l[a.seat],d=h.material.uniforms;h.visible=!0,h.position.set(a.x,0,a.z);let f=a.type==="swing"?Math.min(a.r,3.35):a.kind==="forge"?4.65:3.4;h.scale.set(f,1,f),d.ink.value.setHex(c[0]),d.edge.value.setHex(c[1]),d.styleId.value=c[2],d.phase.value=0},update(a){for(let c of l)if(c.visible){let h=c.material.uniforms.phase;h.value+=a/.92,h.value>=1&&(c.visible=!1)}},reset(){for(let a of l)a.visible=!1}}}var hl=25.8,ul=14.4,Fh=Math.PI*2,qf=2436153,ps=4805216,Rr=1119004,Yf=9729610,mm=6939366,gm=15890349;function xm(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Ub(){let i=document.createElement("canvas");i.width=1536,i.height=864;let e=i.getContext("2d");e.scale(i.width/hl,i.height/ul),e.translate(hl/2,ul/2);let t=xm(5219),n=(a,c,h,d,f)=>{e.fillStyle=a,e.fillRect(c,h,d,f)},s=(a,c,h)=>{e.strokeStyle=a,e.lineWidth=c,e.beginPath(),e.moveTo(...h[0]);for(let d=1;d<h.length;d++)e.lineTo(...h[d]);e.stroke()},r=(a,c,h,d,f=1)=>{e.save(),e.translate(a,c),e.scale(1,f);let u=e.createRadialGradient(0,0,0,0,0,h);u.addColorStop(0,d),u.addColorStop(1,"#00000000"),n(u,-h,-h,h*2,h*2),e.restore()};n("#202734",-13,-7.3,26,14.6),r(1,0,13,"#45536d47",.66),r(-10,-5,5.8,"#36a9b35c",.58),r(11.2,-4,5,"#a5327755",.9),r(-11.8,4.7,4.2,"#2b758b71",.57),r(8.2,7.8,6.7,"#9c40565f",.58);for(let a=0;a<240;a++){let c=t()*26-13,h=t()*14.5-7.25;r(c,h,.3+t()*2.2,a%4===0?"#7492a327":"#090e1927",.08+t()*.48)}for(let a=0;a<18500;a++){let c=t()*26-13,h=t()*14.5-7.25;n(a%3===0?"#bacbd718":"#080d171e",c,h,.011+t()*.061,.007+t()*.017)}for(let[a,c,h]of[[-10.3,-6.85,"#6ae8eb"],[9.7,-6.78,"#ee77ba"],[-12.2,2.1,"#88d7e2"],[11.5,4.9,"#de75aa"],[-6.8,6.7,"#6ae8eb"]]){r(a,c,2.9,h+"46",.62);for(let d=0;d<95;d++){let f=(t()-.65)*2.25,u=.12+Math.abs(f)*.63;e.globalAlpha=Math.pow(t(),3)*.43*(1-Math.min(.95,Math.abs(f)/1.5)),n(h,a+(t()-.5)*u*3.5,c+f,.03+t()*u,.008+t()*.032)}e.globalAlpha=1}for(let a of[-5.87,5.82]){s("#09111eae",.043,[[-13,a],[13,a]]),s("#73808b48",.015,[[-13,a+.04],[13,a+.04]]);for(let c of[-8.1,-2.69,2.72,8.16]){let h=Math.sign(a);s("#09111e8c",.035,[[c,a],[c,a+h*1.5]]),n("#5a657674",c+.13,a+h*.28,.052,.052)}}for(let a of[-11.55,11.55])s("#0b131fc2",.048,[[a,-5.86],[a,5.85]]),s("#62788350",.017,[[a+.045,-5.86],[a+.045,5.85]]);e.strokeStyle="#a58a5674",e.lineWidth=.04,e.strokeRect(-12.72,-7.01,25.44,14.02);for(let a of[-1,1]){for(let c of[-11,11]){let h=a*6.52;n("#131822",c-1.31,h-.23,2.62,.46),e.save(),e.beginPath(),e.rect(c-1.31,h-.23,2.62,.46),e.clip();for(let d=-4;d<=4;d++)s("#bb98598d",.125,[[c+d*.34-.14,h+.28],[c+d*.34+.14,h-.28]]);e.restore()}for(let c of[-2.8,0,2.8]){let h=a*12.16;s("#5f879486",.04,[[h-.19,c-.2],[h,c],[h-.19,c+.2]]),s("#5f879486",.04,[[h+.04,c-.2],[h+.23,c],[h+.04,c+.2]])}}e.save(),e.translate(0,-.24);let o=(a,c,h,d,f)=>{e.strokeStyle=d,e.lineWidth=f,e.beginPath(),e.arc(0,0,a,c,h),e.stroke()};o(3.57,0,Fh,"#649d9c73",.024),o(2.89,0,Fh,"#bb9f6b73",.029);for(let a=0;a<4;a++)o(3.36,.11,Math.PI/2-.11,"#c3a875dc",.048),o(3.44,.26,Math.PI/2-.26,"#7cb4ae96",.02),s("#a5b9aa9c",.043,[[-.19,-3.37],[0,-3.55],[.19,-3.37],[0,-3.19],[-.19,-3.37]]),s("#b29b7592",.026,[[0,-3.68],[0,-4.01],[-.23,-4.24],[0,-4.45],[.23,-4.24],[0,-4.01]]),e.rotate(Math.PI/2);for(let a=0;a<32;a++)s(a%4?"#aba47d73":"#dfbb83aa",.028,[[0,-3.23],[0,a%4?-3.1:-3.02]]),e.rotate(Fh/32);for(let a=0;a<4;a++)e.fillStyle="#417f801c",e.strokeStyle="#89bfada9",e.lineWidth=.037,e.beginPath(),e.moveTo(0,-.36),e.bezierCurveTo(-1.43,-.84,-1.16,-1.77,0,-2.63),e.bezierCurveTo(1.16,-1.77,1.43,-.84,0,-.36),e.fill(),e.stroke(),s("#c8aa76ac",.028,[[0,-.64],[.27,-1.37],[0,-2.18],[-.27,-1.37],[0,-.64]]),e.rotate(Math.PI/2);o(.32,0,Fh,"#bda272be",.032),e.restore();let l=new xr(i);return l.colorSpace=Mn,l.anisotropy=4,l}function Ys(){let i=[];function e(t,n,s,r,o,l=0,a=0,c=!0){let h=t.index?t.toNonIndexed():t;h!==t&&t.dispose(),h.rotateZ(a).rotateY(l).translate(s,r,o);let d=h.getAttribute("normal"),f=new Float32Array(d.count*3),u=new Fe(n);for(let m=0;m<d.count;m++){let x=c?.52+.48*Math.max(0,d.getY(m))+.2*Math.max(0,d.getZ(m)):1;f[m*3]=u.r*x,f[m*3+1]=u.g*x,f[m*3+2]=u.b*x}h.setAttribute("color",new Ft(f,3)),h.deleteAttribute("uv"),h.deleteAttribute("normal"),i.push(h)}return{add:e,box:(t,n,s,r,o,l,a,c=0,h=0)=>e(new Pn(r,o,l),a,t,n,s,c,h),cylinder:(t,n,s,r,o,l,a,c=8)=>e(new wn(r,o,l,c),a,t,n,s,Math.PI/c),finish(){let t=Xs(i);for(let n of i)n.dispose();return t}}}function Nb(i,e){let t=xm(611),n=[3285307,2110535,2504014,3746119,1585982],s=[16489393,9100516,15384485,8303568,11045841],r=new Fe;function o(l,a,c,h,d,f,u){let x=c- -18,p=n[f%n.length];i.box(l,-18+x/2,a,h,x,d,p),i.box(l,c+.04,a,h+.1,.14,d+.1,u?2698566:3356751),i.box(l+h*.17,c+.22,a-d*.12,h*.47,.32,d*.54,p),i.box(l-h*.43,c-x/2,a+d/2+.015,.07,x,.055,3617863),f%4===0&&(i.box(l-h*.19,c+.6,a-d*.1,.053,1.25,.055,5720936),e.box(l-h*.19,c+1.21,a-d*.1,.1,.13,.09,14772634));let g=Math.max(2,Math.floor(h/.39)),b=Math.min(10,Math.floor(x/.46));for(let T=0;T<b;T++){let v=c-.27-T*.43;for(let S=0;S<g;S++){if(t()>(u?.51:.64))continue;let y=l+h*((S+.5)/g-.5);r.set(s[Math.floor(t()*s.length)]).multiplyScalar(u?.24+t()*.36:.36+t()*.54);let A=new jt(.08+t()*.11,.063+t()*.073);e.add(A,r,y,v,a+d/2+.017,0,0,!1)}}if(!u&&f%3===1){let T=f%2?7007713:16414904;i.box(l+h*.29,c-.64,a+d/2+.06,.25,.94,.12,4469837);for(let v=0;v<4;v++)e.box(l+h*.29,c-.31-v*.19,a+d/2+.131,.16,.062,.03,T)}if(!u&&f%5===2){let T=f%2?5821914:16082594;e.box(l,c-.13,a+d/2+.08,h*.83,.035,.026,T),e.box(l,c-.24,a+d/2+.08,h*.54,.019,.022,T)}}for(let l=0;l<3;l++)for(let a=0;a<16;a++){let c=-12.1-l*4.7-t()*1.6,h=(a-7.5)*2.43+(t()-.5)*1.1,d=-8.02-l*1.05+(t()-.5)*2,f=((c+.55)*.826-d)/.563;o(h,c,f,1.14+t()*.94,1.1+t()*.95,a+l*16,l>0)}for(let l of[-1,1])for(let a=0;a<9;a++){let c=l*(14.62+t()*1),h=-9.1+a*2.35;o(c,h,-1.3-t()*4,1.62+t(),1.4+t(),a+61,!1)}for(let l=0;l<15;l++){let a=8.42+t()*1.26;o((l-7)*2.67,a,-.12-t()*2.56,1.18+t()*1.2,1.28+t()*.8,l+73,!1)}}function Fb(i,e,t){i.box(0,-.9,0,hl+.4,1.74,ul+.36,2433846),i.box(0,-.24,0,hl+.58,.23,ul+.54,ps);for(let n of[-1,1]){let s=n*7.31,r=n<0?.68:.43,o=n<0?mm:gm;i.box(0,.043,s,26.03,.13,.23,Rr),i.box(0,r,s,26.05,.086,.13,Yf),i.box(0,r*.51,s,26.05,.055,.084,1843244);for(let d=-8;d<=8;d++){let f=d*1.59;i.box(f,r*.49,s,.078,r,.089,ps),i.box(f+.33,r+.011,s,.31,.072,.141,Rr),d%2===0&&(e.box(f,-.078,s+n*.181,.91,.026,.045,o),e.box(f,.078,s-n*.16,.48,.017,.039,o))}let l=n*13.02;i.box(l,.42,0,.14,.09,14.68,Yf),i.box(l,.07,0,.23,.16,14.68,Rr);for(let d=-4;d<=4;d++){let f=d*1.61;i.box(l,.23,f,.092,.48,.072,ps),i.box(l,.425,f+.31,.15,.078,.31,Rr),e.box(l-n*.16,.075,f,.04,.024,.49,o)}let a=n*11.94,c=-7.51,h=n<0?1.47:1.24;i.box(a,.01,c,.57,.31,.47,qf),i.box(a,h*.87,c,.066,h*1.76,.066,ps),i.box(a,h*1.27,c,1.1,.049,.061,ps),i.box(a,h*1.58,c,.51,.038,.043,ps),t.box(a,h*1.79,c,.115,.15,.115,n<0?gm:mm);for(let d of[-1,1])i.box(a+d*.43,h*.55,c,.037,h*1.26,.041,ps,0,d*.44);for(let d=0;d<3;d++){let f=-6.9+d*.36,u=n*(8.73+d*.08);i.box(u,.14,f,2.14,.23,.21,qf),i.box(u,.259,f,2.04,.024,.146,ps);for(let m=-1;m<=1;m++)i.box(u+m*.71,.145,f,.053,.28,.24,Rr)}}}function Ob(){let i=Ys(),e=Ys(),t=Ys(),n=Ys(),s=Ys();i.cylinder(0,.079,0,.88,1,.15,Rr),i.cylinder(0,.158,0,.87,.87,.055,Yf),i.cylinder(0,.184,0,.77,.79,.068,qf),e.cylinder(0,.615,0,.59,.71,.85,3420479),e.cylinder(0,1.079,0,.76,.63,.197,ps),e.cylinder(0,1.202,0,.7,.77,.095,2565688),e.cylinder(0,1.238,0,.46,.46,.035,1712177),t.cylinder(0,1.265,0,.38,.38,.024,4357766),t.add(new zn(.29).scale(.83,1.22,.83),9564650,0,1.49,0,.37);let r=[[-.15,.98],[-.045,.83],[-.09,.65],[.12,.49],[.032,.36]];for(let o=0;o<4;o++){let l=o*Math.PI/2,a=Math.sin(l),c=Math.cos(l);e.box(a*.639,.62,c*.639,.157,.78,.115,Rr,l),t.box(a*.713,.63,c*.713,.041,.46,.024,5556691,l),t.box(a*.551,1.219,c*.551,.28,.052,.043,11298909,l);for(let h=1;h<r.length;h++){let[d,f]=r[h-1],[u,m]=r[h],x=u-d,p=m-f,g=(d+u)*.5+.25,b=(f+m)*.5,T=.58+(1.08-b)*.13;n.box(T*a+g*c,b,T*c-g*a,.058,Math.hypot(x,p)+.065,.07,16098475,l,Math.atan2(-x,p))}}for(let o=0;o<9;o++){let l=o*2.399,a=.11+o*.078;s.add(new Ai(.28,0).scale(1.42,.7+o*.027,.73),o%3?3617602:5656673,Math.cos(l)*a,.22+o%4*.035,Math.sin(l)*a,l,.33)}return[i.finish(),e.finish(),t.finish(),n.finish(),s.finish()]}function _m(i,e){let t=new mt;t.name="Night roof",i.add(t);let n=new Pt({vertexColors:!0,toneMapped:!1}),s=n.clone(),r=Ub(),o=new Pt({map:r,toneMapped:!1}),l=new Pt({color:2104630,toneMapped:!1}),a=new Set;function c(T,v,S=n){a.add(v);let y=new ft(v,S);return T.add(y),y}let h=c(t,new jt(hl,ul),o);h.rotation.x=-Math.PI/2;let d=c(t,new jt(96,96),l);d.position.y=-17.91,d.rotation.x=-Math.PI/2;let f=Ys(),u=Ys(),m=Ys();Nb(f,u),Fb(f,u,m),c(t,f.finish()),c(t,u.finish()),c(t,m.finish(),s);let x=Ob(),p=[],g=n.clone();function b(T,v){for(s.color.setScalar(.49+.51*(.5+.5*Math.sin(T*3.7))),g.color.setScalar(.76+.24*Math.sin(T*2.8)**2);p.length<v.length;){let S=new mt;t.add(S),c(S,x[0]);let y=c(S,x[1]),A=c(S,x[2],g),_=c(S,x[3]),E=c(S,x[4]);p.push({group:S,shell:y,energy:A,fractures:_,debris:E})}for(let S=0;S<p.length;S++){let y=p[S],A=v[S];y.group.visible=!!A,A&&(y.group.position.set(A.x,0,A.z),y.group.scale.setScalar(A.r),y.shell.visible=y.energy.visible=A.hp>0,y.fractures.visible=A.hp>0&&A.hp<(A.maxHp||1)*.68,y.debris.visible=A.hp<=0)}}return b(0,e),{update:b,dispose(){t.removeFromParent();for(let T of new Set([...a,...x]))T.dispose();for(let T of[n,g,o,l,s])T.dispose();r.dispose()}}}var Oh=64,kb=1,Pi=Math.PI*2,ym={arrow:{r:.29,length:2.9,width:.095,ink:1543492,edge:7798704,light:16771738},ray:{r:.3,length:3.4,width:.17,ink:7812052,edge:14721279,light:16768907},slug:{r:.52,length:2.35,width:.27,ink:12987428,edge:16740670,light:16769428},feather:{r:.24,length:2.85,width:.15,ink:30811,edge:5373889,light:15728606}};function Bh(i){let e=[],t=[],n=new Fe;function s(l,a,c,h){n.setHex(h);for(let d of[l,a,c])e.push(...d),t.push(n.r,n.g,n.b)}function r(l,a,c,h,d){s(l,a,c,d),s(l,c,h,d)}i(s,r);let o=new Mt;return o.setAttribute("position",new je(e,3)),o.setAttribute("color",new je(t,3)),o}function Zs(i,e,t,n=0){return Array.from({length:i},(s,r)=>{let o=r/i*Pi+n;return[Math.cos(o)*e,Math.sin(o)*e,t]})}function Bb(){return Bh((i,e)=>{let t=Zs(5,.048,-.88),n=Zs(5,.048,.45);for(let s=0;s<5;s++){let r=(s+1)%5;e(t[s],t[r],n[r],n[s],s%2?16771246:13734464)}for(let s of[-1,1])i([0,0,1],[.22*s,0,.25],[0,.1,.37],16448987),i([0,0,1],[.22*s,0,.25],[0,-.1,.37],9235893),e([0,0,-.46],[.14*s,0,-.65],[.17*s,0,-.96],[0,0,-.8],3928747)})}function zb(){return Bh((i,e)=>{let t=[[.27,0,-.16],[.035,.24,-.14],[-.25,.03,-.17],[-.03,-.16,-.18]],n=[[.19,0,-.53],[.015,.14,-.51],[-.19,0,-.52],[0,-.1,-.56]],s=[15975423,10705654,4661633,7880916],r=[.035,.065,.98],o=[-.035,-.035,-.91];for(let l=0;l<4;l++){let a=(l+1)%4;i(t[l],t[a],r,s[l]),e(n[l],n[a],t[a],t[l],[16765794,14195772,6765143,12481837][l]),i(n[l],n[a],o,s[(l+2)%4])}i([.035,.243,-.14],[.1,.151,-.03],[.037,.081,.88],16777180);for(let l of[-1,1])i([l*.13,.08,-.42],[l*.42,.11,-.65],[l*.23,.03,-.09],16765021),i([l*.13,.08,-.42],[l*.42,.11,-.65],[l*.16,-.11,-.37],6827670)})}function Vb(){return Bh((i,e)=>{let n=[Zs(8,.24,-.62,Pi/16),Zs(8,.37,-.42,Pi/16),Zs(8,.43,-.1,Pi/16),Zs(8,.39,.18,Pi/16),Zs(8,.31,.55,Pi/16),Zs(8,.19,.61,Pi/16)],s=[16755555,16770474,16748367,12993316,10037287,6101795,7609891,15289896];for(let r=0;r<8;r++){let o=(r+1)%8,l=s[r],a=[l,r<3?9316646:5839651,l,r<3?8201243:5314594,l];for(let h=0;h<n.length-1;h++)e(n[h][r],n[h][o],n[h+1][o],n[h+1][r],a[h]);i(n[0][r],n[0][o],[0,0,-.65],16741428),i(n[5][r],n[5][o],[0,0,.68],r<4?16774332:16760909);let c=n[3][r];i([c[0],c[1],-.18],[c[0]*.74,c[1]*.74,.48],[c[0]*1.12,c[1]*1.12,.19],16738103)}})}function Gb(){return Bh((i,e)=>{function n(s,r,o){let l=Math.sin(Math.PI*s);return[.47*l-.32*s-r*l,o*l,.71-s*1.49]}for(let s=0;s<16;s++){let r=s/16,o=(s+1)/16,l=n(r,0,.015),a=n(o,0,.015),c=n(r,.13,.08),h=n(o,.13,.08),d=n(r,.29,-.025),f=n(o,.29,-.025),u=n(r,.34,-.018),m=n(o,.34,-.018);e(l,a,h,c,s<7?13041627:7597744),e(c,h,f,d,s%4===2?1549172:492384),e(d,f,m,u,1195832),e(u,m,a,l,1469268),(s===5||s===8||s===11)&&i(n(r,.12,.085),n(o,.29,-.023),n(r,.29,-.023),6806438)}})}var Hb=`
  varying vec2 local;
  void main() {
    local = uv * 2.0 - 1.0;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`,Wb=`
  varying vec2 local;
  void main() {
    float shade = 1.0 - smoothstep(.12, 1.0, length(local));
    gl_FragColor = vec4(.013, .006, .025, .58 * shade * shade);
    #include <colorspace_fragment>
  }
`,Xb=`
  attribute vec4 ink;
  varying vec4 paint;
  void main() {
    paint = ink;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,qb=`
  varying vec4 paint;
  void main() {
    gl_FragColor = paint;
    #include <colorspace_fragment>
  }
`;function vm(i,e,t,n,s=$i){let r=new Float32Array(t*12),o=new Float32Array(t*16),l=new Uint16Array(t*6);for(let I=0;I<t;I++){let L=I*4;l.set([L,L+1,L+2,L,L+2,L+3],I*6)}let a=new Mt;a.setIndex(new Ft(l,1));let c=new Ft(r,3).setUsage(Ii),h=new Ft(o,4).setUsage(Ii);a.setAttribute("position",c),a.setAttribute("ink",h),a.setDrawRange(0,0);let d=new Qt({vertexShader:Xb,fragmentShader:qb,side:Lt,blending:s,transparent:!0,depthWrite:!1,forceSinglePass:!0}),f=new ft(a,d);f.name=e,f.frustumCulled=!1,f.renderOrder=n,i.add(f);let u=0,m=0,x=0,p=0,g=1,b=0,T=0,v=1;function S(I,L,B,W,U){m=I,x=L,p=B,T=W,v=U,g=U,b=-W}function y(I,L,B,W,U,G){let Z=I*3,V=I*4;r[Z]=m+L*g+W*T,r[Z+1]=x+B,r[Z+2]=p+L*b+W*v,o[V]=U.r,o[V+1]=U.g,o[V+2]=U.b,o[V+3]=G}function A(I,L,B,W,U,G,Z,V,X,te,D,z,H,oe,be=oe){if(u>=t)return;let q=u++*4;y(q,I,L,B,H,oe),y(q+1,W,U,G,H,oe),y(q+2,Z,V,X,H,be),y(q+3,te,D,z,H,be)}function _(){a.setDrawRange(0,u*6),c.clearUpdateRanges(),h.clearUpdateRanges(),u>0&&(c.addUpdateRange(0,u*12),h.addUpdateRange(0,u*16),c.needsUpdate=!0,h.needsUpdate=!0),f.visible=u>0,u=0}function E(){a.dispose(),d.dispose()}return{origin:S,quad:A,commit:_,dispose:E}}function kh(i,e,t,n,s,r,o,l,a){let c=r*.24,h=.1,d=-.31,f=o*.16,u=a;for(let m=1;m<=e;m++){let x=m/e,p=r*(.24+.64*x)+Math.sin(x*4.5-t)*s*x,g=.1+Math.sin(x*5.1-t*.7)*s*x*.8+x*.06,b=-.31-x*n,T=o*((1-x)*Math.sin(Math.PI*x)+.13*(1-x)),v=a*(1-x)**.72;i.quad(c-f,h,d,c+f,h+f*.48,d,p+T,g+T*.48,b,p-T,g,b,l,u,v),c=p,h=g,d=b,f=T,u=v}}function Zf(i,e,t,n,s,r,o,l){i.quad(e-s,t,n,e,t+.06*r,n+r,e+s,t,n,e,t-.06*r,n-r,o,l)}function Yb(i,e,t,n,s,r,o,l){for(let a=0;a<r;a++){if(a%5===4)continue;let c=n+a/r*Pi,h=n+(a+.9)/r*Pi,d=Math.cos(c)*e,f=Math.sin(c)*e,u=Math.cos(h)*e,m=Math.sin(h)*e;i.quad(d,f,t+f*.34,d*s,f*s,t+f*.4,u*s,m*s,t+m*.4,u,m,t+m*.34,o,l)}}function Mm(i){let e=new mt;e.name="Arena projectile trails",i.add(e);function t(S,y,A,_=0){let E=new ii(y,A,Oh);return E.name=S,E.count=0,E.frustumCulled=!1,E.renderOrder=_,E.instanceMatrix.setUsage(Ii),e.add(E),E}let n=new Pt({vertexColors:!0,side:Lt}),s={arrow:t("Longbow arrow",Bb(),n),ray:t("Crystal lance",zb(),n),slug:t("Copper piston",Vb(),n),feather:t("Folded jade knife",Gb(),n)},r=Object.values(s),o=new jt(2,2).rotateX(-Math.PI/2),l=new Qt({vertexShader:Hb,fragmentShader:Wb,transparent:!0,depthWrite:!1}),a=t("Projectile ground shadows",o,l,2),c=vm(e,"Swept projectile ribbons",Oh*50,3),h=vm(e,"Projectile shock rings and stars",Oh*37,4,ai),d=new It,f=Object.fromEntries(Object.entries(ym).map(([S,y])=>[S,{ink:new Fe(y.ink),edge:new Fe(y.edge),light:new Fe(y.light)}])),u=!0,m=!0,x=!0,p=!1;function g(S,y,A,_,E,I,L,B,W){d.position.set(y,A,_),d.rotation.set(0,E,I,"YXZ"),d.scale.set(L,B,W),d.updateMatrix(),S.setMatrixAt(S.count++,d.matrix)}function b(S,y){if(p)return;let A=Number.isFinite(y)?y:0;for(let _ of r)_.count=0;a.count=0;for(let _ of S?.shots??[]){if(a.count>=Oh)break;let E=_.kind;if(!Object.hasOwn(s,E))continue;let{x:I,z:L,vx:B,vz:W}=_;if(!Number.isFinite(I)||!Number.isFinite(L)||!Number.isFinite(B)||!Number.isFinite(W))continue;let U=ym[E],G=f[E],Z=Number.isFinite(_.id)?_.id%997*.618:0,V=Math.atan2(B,W),X=Math.sin(V),te=Math.cos(V),D=A*(E==="slug"?21:11)+Z,z=Number.isFinite(_.r)&&_.r>0?Math.min(1.65,Math.max(.7,_.r/U.r)):1,H=E==="feather"&&_.returning,oe=kb+Math.sin(D*.58)*.065,be=E==="ray"?D*.2:Math.sin(D*.78)*(E==="feather"?.36:.12);g(s[E],I,oe,L,V,be,z,z,z),g(a,I,.042,L,V,0,z*.53,1,z*(E==="ray"?.97:.76)),c.origin(I,oe,L,X,te),h.origin(I,oe,L,X,te);let q=U.length*(H?1.15:1)*(.91+.09*Math.cos(D));if(m){let le=u?12:8;kh(c,le,D,q,.2,0,U.width*1.7,G.ink,.6),kh(c,le,D,q*.91,.2,0,U.width*.72,G.edge,.94),kh(c,le,D+.7,q*.79,.27,.52,U.width*.49,G.light,.68),(u||H)&&kh(c,le,D+2.3,q*.83,.29,-.29,U.width*.41,G.edge,.86)}if(!x)continue;let ee=Math.pow(.5+.5*Math.sin(D*.81),6),N=E==="ray"?.78:.48,P=.65+ee*.11;Zf(h,.035,.2,N,.038+.075*ee,.25+.26*ee,G.light,P),Zf(h,.035,.2,N,.18+.15*ee,.047+.05*ee,G.light,P);let K=u?13:6;for(let le=0;le<K;le++){let fe=A*(.8+le%4*.24)+le*.373+Z,Se=fe-Math.floor(fe),Te=(le%2?1:-1)*(.18+Se*.55)+.12*Math.sin(le*9),re=.12+Se*.34*Math.sin(le*3.54),se=Math.sin(Math.PI*Se)*(H?.91:.65),ae=(.018+le%3*.014)*(1-Se*.51);Zf(h,Te,re,-.3-Se*q,ae,ae*(2+le%5),le%3?G.edge:G.light,se)}if(E==="slug"){let le=D/Pi-Math.floor(D/Pi);Yb(h,.46+le*.49,.36-le*.67,D*.1,.91,u?22:13,G.light,.78*(1-le))}}for(let _ of r)_.instanceMatrix.needsUpdate=_.count>0;a.instanceMatrix.needsUpdate=a.count>0,c.commit(),h.commit()}function T(S){u=S.tier==="high",m=S.trails,x=S.particles}function v(){if(!p){p=!0,e.removeFromParent();for(let S of r)S.dispose(),S.geometry.dispose();n.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose(),h.dispose(),e.clear()}}return{update:b,dispose:v,setQuality:T}}var bm={ember:{cloth:2236465,armor:3942711,shadow:1512993,hem:11813943,scarf:15878705,fold:10232350,edge:16754266,gold:16300395,skin:15644820,shade:12023136,hair:2170154,strand:4864844,iris:16755289,width:1.02},tide:{cloth:2437975,armor:3426151,shadow:1515326,hem:6389170,scarf:2677708,fold:2591382,edge:11075568,gold:12840439,skin:16768464,shade:13802396,hair:14937087,strand:11255263,iris:4361182,width:.9},gale:{cloth:2698283,armor:4474171,shadow:1777188,hem:8812878,scarf:14854712,fold:9856038,edge:16767612,gold:14202989,skin:13013869,shade:8410680,hair:2565408,strand:4865836,iris:14134869,width:1.13},prism:{cloth:2497349,armor:3876953,shadow:1642790,hem:13212741,scarf:6109566,fold:3613777,edge:16437361,gold:16499299,skin:7882025,shade:4926503,hair:1317954,strand:2899314,iris:16766293,width:.89},forge:{cloth:3420213,armor:12080686,shadow:2301731,hem:16751447,scarf:11350059,fold:7808545,edge:16740388,gold:16494708,skin:11891270,shade:9129010,hair:2890785,iris:15773285,width:1.27},flock:{cloth:2323812,armor:4764310,shadow:1391677,hem:8840636,scarf:2391154,fold:3055492,edge:10154442,gold:15580252,width:.91}},Jf=new k(0,1,0),Zb=new k(0,-1,0),Sm=new Fe,ms=Po.clamp,Ut=Po.lerp,fl=i=>i*i*(3-2*i),Oo=new Map,$f=new k,bt=new k;function zh(i,e=0,t=0,n=0){let s=new mt;return s.position.set(e,t,n),i.add(s),s}function Ir(i,e,t,n,s,r,o=0,l=0,a=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),o&&c.rotateX(o),l&&c.rotateY(l),a&&c.rotateZ(a),c.translate(n,s,r),Sm.setHex(t);let h=c.getAttribute("position"),d=new Float32Array(h.count*3);for(let f=0;f<h.count;f++)Sm.toArray(d,f*3);c.setAttribute("color",new Ft(d,3)),i.pieces.push(c)}function nt(i,e,t,n,s,r,o,l,a=0){Oo.has("sphere")||Oo.set("sphere",new vr(1,12,8));let c=Oo.get("sphere").clone().scale(r,o,l);Ir(i,c,e,t,n,s,0,0,a),c.dispose()}function un(i,e,t,n,s,r,o,l,a=0,c=0,h=0){Oo.has("box")||Oo.set("box",new Pn(1,1,1));let d=Oo.get("box").clone().scale(r,o,l);Ir(i,d,e,t,n,s,a,c,h),d.dispose()}function xt(i,e,t,n,s,r,o,l,a=1,c=10,h=0){let d=new wn(r,o,l,c).scale(1,1,a);Ir(i,d,e,t,n,s,0,0,h),d.dispose()}function gt(i,e,t,n,s,r,o=5,l=1){let a=new k(...t),c=new k(...n),h=c.clone().sub(a),d=h.length(),f=new Sn().setFromUnitVectors(Jf,h.normalize()),u=new wn(r,s,d,o).scale(1,1,l);u.applyQuaternion(f),a.add(c).multiplyScalar(.5),Ir(i,u,e,a.x,a.y,a.z),u.dispose()}function en(i,e,t,n,s,r=0,o=0,l=0){let a=new Ti;a.moveTo(...t[0]);for(let h of t.slice(1))a.lineTo(...h);a.closePath();let c=new yr(a,{depth:s,bevelEnabled:!1});Ir(i,c,e,r,o,n,0,0,l),c.dispose()}function Js(i,e,t,n,s,r,o,l=0,a=0,c=0){let h=new qi(r,o,5,18);Ir(i,h,e,t,n,s,l,a,c),h.dispose()}function $b(i,e){for(let t of i){let n=new ft(Xs(t.pieces),t.lightMaterial??e);n.castShadow=!t.lightMaterial,n.receiveShadow=!0,t.add(n);for(let s of t.pieces)s.dispose();delete t.pieces,delete t.lightMaterial}}function Jb(i,e,t){let n=e,s=n.width;xt(i,n.cloth,0,.37,0,.332*s,.213*s,.52,.66,8),nt(i,n.armor,0,.48,.08,.325*s,.244,.174),xt(i,n.shadow,0,.144,0,.249*s,.256*s,.122,.78,10),xt(i,n.hem,0,.177,0,.257*s,.255*s,.022,.79,10),xt(i,n.fold,0,.103,0,.257*s,.257*s,.022,.79,10);let r=[[-.12,-.038],[-.067,-.072],[.15,.2],[.11,.232]],o=[[.13,-.14],[.165,-.105],[-.134,.223],[-.177,.202]];en(i,n.shadow,r,.181,.026,0,.38),en(i,n.hem,o,.182,.029,0,.403);for(let a=0;a<3;a++){let c=.25+a*.067;for(let h of[-1,1])un(i,a===2?n.hem:n.armor,h*.141,c,.206,.149,.046,.037,0,h*.41,h*.07),nt(i,n.gold,h*.128,c+.01,.229,.016,.016,.012)}en(i,n.gold,[[0,.054],[.052,0],[0,-.054],[-.052,0]],.202,.026,0,.144),en(i,n.fold,[[0,.028],[.028,0],[0,-.028],[-.028,0]],.228,.007,0,.144),xt(i,n.scarf,0,.675,0,.225,.244,.136,.88,10,-.11);let l=[[-.198,.077],[.198,.121],[.159,.016],[.073,-.098],[-.028,-.076],[-.161,-.011]];if(en(i,n.scarf,l,.164,.036,0,.627),gt(i,n.edge,[-.167,.672,.207],[.165,.715,.207],.015,.009),gt(i,n.fold,[-.115,.613,.205],[.114,.65,.207],.017,.009),nt(i,n.scarf,-.202,.667,-.11,.159,.098,.132,-.24),t==="gale"){gt(i,n.gold,[-.255,.632,.147],[.201,.224,.207],.029,.027,7);for(let a=0;a<8;a++){let c=a/8;un(i,n.fold,Ut(-.248,.203,c),Ut(.628,.224,c),Ut(.177,.24,c),.063,.009,.019,0,0,-.25)}}gt(i,n.shadow,[.46,-.142,-.234],[-.53,.224,-.247],.055,.047,7),gt(i,n.hem,[.42,-.127,-.273],[-.43,.19,-.286],.023,.014,5);for(let a of[.17,.68,.93])nt(i,n.gold,Ut(.46,-.53,a),Ut(-.142,.224,a),-.246,.062,.061,.058)}function Kb(i,e,t){xt(i,e.shadow,0,-.03,0,.118,.14,.195),nt(i,e.hair,0,.204,-.031,.283,.321,.245),nt(i,e.skin,0,.176,.038,.247,.273,.225);for(let s of[-1,1])nt(i,e.shade,s*.232,.156,.005,.058,.082,.064,s*.21),nt(i,e.gold,s*.245,.114,.037,.022,.032,.023);let n=[[-.233,.121],[-.143,.099],[0,.144],[.148,.102],[.233,.123],[.204,-.01],[.091,-.105],[-.086,-.104],[-.202,-.007]];nt(i,e.shadow,0,.025,.089,.228,.146,.169),en(i,e.shadow,n,.168,.056,0,.021),en(i,e.armor,[[-.143,.089],[0,.134],[.142,.078],[.083,.019],[.059,-.051],[-.064,-.051],[-.112,.035]],.213,.049,0,.015);for(let s of[-1,1])gt(i,e.hem,[s*.052,-.026,.268],[s*.137,.038,.229],.011,.011),nt(i,e.shadow,s*.108,.225,.231,.099,.052,.026,s*.16),nt(i,16772832,s*.107,.225,.253,.077,.029,.016,s*.17),nt(i,e.iris,s*.105,.227,.268,.025,.029,.009),nt(i,e.shadow,s*.103,.227,.277,.012,.019,.006),nt(i,16774876,s*.104-.009,.238,.279,.008,.009,.005),gt(i,e.hair,[s*.041,.267,.257],[s*.178,.299,.217],.021,.025);t!=="gale"&&(xt(i,e.hem,0,.32,0,.266,.273,.083,.91,10,-.11),en(i,e.gold,[[-.103,.045],[.108,.033],[.105,-.036],[-.118,-.041]],.241,.014,-.015,.322),en(i,e.shadow,[[-.044,-.02],[0,.025],[.043,-.02],[0,-.012]],.256,.006,-.014,.322),t==="ember"?([[[-.179,.346,.095],[-.346,.496,.095],.122],[[-.151,.39,.169],[-.279,.521,.249],.111],[[-.069,.419,.181],[-.109,.565,.268],.104],[[.062,.432,.129],[.158,.594,.14],.108],[[.148,.413,.095],[.31,.519,.152],.137],[[.179,.36,.092],[.295,.28,.194],.12],[[-.177,.353,.131],[-.259,.21,.171],.11]].forEach(([r,o,l],a)=>gt(i,a===3?e.strand:e.hair,r,o,l,.003,5,.67)),nt(i,e.hair,0,.425,-.053,.244,.168,.215)):(nt(i,e.hair,0,.407,-.047,.276,.162,.255),gt(i,e.hair,[-.072,.41,.177],[-.276,.158,.172],.132,.008,6,.76),gt(i,e.strand,[-.136,.398,.191],[-.265,.18,.181],.046,.006,5,.67),gt(i,e.hair,[.135,.411,.154],[.266,.207,.145],.129,.008,6,.79),gt(i,e.hair,[.205,.34,.012],[.265,.04,.049],.112,.011,6,.81),gt(i,e.strand,[-.022,.492,.094],[.155,.385,.228],.045,.007,5,.67)))}function jb(i,e){let t=zh(i,0,.362,-.027);t.rotation.x=-.095,t.rotation.z=-.075,t.pieces=[],xt(t,5785395,0,0,0,.552,.562,.049,.94,20),xt(t,11239754,0,.104,0,.27,.551,.184,.94,20),xt(t,14529905,0,.224,0,.08,.272,.062,.94,20),Js(t,15521175,0,.011,0,.54,.024,Math.PI/2);for(let n of[.121,.183,.258,.326,.398,.466,.512]){let s=n<=.27?Ut(.255,.196,(n-.08)/.19):Ut(.196,.012,(n-.27)/.281);Js(t,n>.3?13344867:15585941,0,s,0,n,.012,Math.PI/2)}for(let n=0;n<20;n++){let s=n*Math.PI/10,r=Math.cos(s),o=Math.sin(s)*.94;gt(t,n%2?14728579:9728577,[r*.074,.257,o*.074],[r*.272,.198,o*.272],.008,.009),gt(t,n%2?14072445:9531458,[r*.271,.199,o*.271],[r*.543,.018,o*.543],.011,.01)}Js(t,e.hem,0,.155,0,.333,.016,Math.PI/2);for(let n of[-1,1])gt(t,e.gold,[n*.336,.064,.143],[n*.206,-.309,.159],.022,.02,7);return nt(t,e.scarf,-.503,.011,.09,.056,.058,.048),t}function Qb(i,e,t,n,s,r){let o=r*.5,l=n===3?[[-o,.015],[o,-.014],[o*.91,-s*.43],[o*.46,-s*.28],[-o*.12,-s],[-o*.73,-s*.54]]:[[-o,.009],[o,-.024],[o*.86,-s*1.08],[-o*.9,-s]];en(i,n%2?e.scarf:e.fold,l,-.017,.045),en(i,e.scarf,[[-o*.94,.002],[o,-.021],[o*.2,-s*.28],[-o*.67,-s*.85]],.027,.009),gt(i,e.edge,[o*.74,-.038,.032],[o*(n===3?.37:.65),-s*.75,.032],.012,.007),t==="ember"&&en(i,e.edge,[[-o*.78,-s*.42],[-o*.44,-s*.59],[-o*.74,-s*.78]],.035,.005)}function e2(i,e,t,n,s,r){xt(i,n.cloth,0,-.17,0,.158,.12,.363,.92,8),nt(i,n.armor,s*.007,-.064,.031,.171,.135,.174);for(let o=0;o<3;o++){let l=-.12-o*.074;un(i,o===0?n.hem:n.armor,s*.024,l,.105,.249-o*.027,.059,.116,-.07,s*.18,s*.15),un(i,n.gold,s*.057,l,.172,.018,.025,.008,0,0,s*.15)}r==="gale"&&(xt(i,n.gold,0,-.237,.008,.133,.138,.041,.95,9),xt(i,n.fold,0,-.267,.008,.131,.136,.025,.95,9)),xt(e,n.shadow,0,-.121,0,.116,.084,.291,.95,8),un(e,n.armor,0,-.129,.083,.153,.21,.065,.05,0,0);for(let o=0;o<3;o++)un(e,o===1?n.hem:n.fold,0,-.072-o*.067,.122,.174-o*.017,.027,.014,0,0,s*.2);nt(t,n.shadow,0,-.035,.023,.1,.105,.09),nt(t,n.skin,0,-.091,.041,.092,.041,.065),nt(t,n.skin,-s*.072,-.038,.072,.041,.057,.041)}function wm(i,e,t,n,s){xt(i,n.cloth,0,-.23,0,.173,.129,.47,.91,8),nt(i,n.shadow,0,-.374,.01,.131,.154,.132);let r=[[-.162,.165],[.159,.124],[.153,-.151],[.09,-.217],[-.114,-.159]];en(i,n.armor,r,.109,.058,0,-.145,s*.16);for(let o=0;o<3;o++)un(i,o===2?n.hem:n.shadow,.009*s,-.103-o*.084,.179,.26-o*.017,.024,.012,0,0,s*.15),nt(i,n.gold,s*.073,-.065-o*.093,.182,.015,.013,.009);xt(e,n.shadow,0,-.184,0,.127,.086,.405,.94,8),nt(e,n.armor,0,-.047,.084,.119,.103,.069),en(e,n.hem,[[-.074,.059],[.083,.055],[.059,-.162],[0,-.211],[-.057,-.15]],.076,.033,0,-.128);for(let o=0;o<3;o++)un(e,o%2?n.shadow:n.armor,0,-.16-o*.054,.099,.174,.024,.069,0,0,s*.16);nt(t,n.shadow,0,-.037,.077,.108,.096,.187),un(t,n.armor,0,-.083,.071,.207,.055,.321),un(t,n.hem,0,-.011,.133,.178,.031,.089,-.16,0,s*.2),gt(t,n.shadow,[0,-.016,.231],[0,-.074,.265],.014,.012)}function t2(i,e){xt(i,e.shadow,0,-.026,0,.044,.048,.348,.93,8);for(let s=0;s<5;s++)un(i,e.scarf,0,-.151+s*.062,.039,.071,.033,.015,0,0,s%2?.42:-.42);xt(i,e.gold,0,-.199,0,.055,.049,.047,.89,7),xt(i,e.gold,0,.162,0,.131,.119,.043,.69,8),xt(i,14995626,0,.208,0,.065,.064,.063,.55,6),en(i,6847897,[[-.055,.208],[.052,.208],[.039,.791],[.002,1.28],[-.093,1.475],[-.11,1.276],[-.077,.801]],-.035,.07);let n=[[-.056,.242],[-.021,.242],[-.042,.805],[-.064,1.286],[-.093,1.474],[-.11,1.276],[-.077,.801]];en(i,15268863,n,.035,.007),en(i,11856114,n,-.042,.007),gt(i,13822455,[.052,.23,.037],[.037,.785,.037],.016,.011,5)}function n2(i,e,t){xt(i,e.cloth,0,.37,0,.334*e.width,.211*e.width,.57,.69,8),nt(i,e.cloth,0,.49,.037,.32*e.width,.224,.192),xt(i,e.scarf,0,.13,0,.259*e.width,.265*e.width,.137,.76,8);for(let n of[-1,1])if(t==="forge")gt(i,e.shadow,[n*.269,.62,.174],[n*.099,.179,.213],.064,.051,6),un(i,e.hem,n*.158,.337,.224,.1,.091,.033,0,0,n*.33);else{let s=t==="prism"?.22:.17;en(i,e.armor,[[0,.45],[n*s,.66],[n*.287,.55],[n*.158,.21]],.184,.022),gt(i,e.gold,[n*s,.66,.208],[n*.047,.36,.224],.018,.013)}t==="prism"?(Js(i,e.gold,0,.325,.238,.062,.014),nt(i,e.edge,0,.325,.238,.021,.028,.014)):t==="forge"?(un(i,e.scarf,.225,.08,.196,.146,.249,.052,.18,.2,-.21),un(i,e.gold,0,.12,.218,.186,.107,.027,0,0,.11)):en(i,e.hem,[[0,.524],[.088,.463],[0,.317],[-.088,.463]],.224,.015)}function Cm(i,e,t){xt(i,e.shade,0,-.035,0,.114,.135,.187),nt(i,e.skin,0,.183,.029,t?.216:.258,t?.254:.288,.224),nt(i,e.skin,0,.162,.248,.047,.063,.051);for(let n of[-1,1])nt(i,e.skin,n*(t?.209:.252),.146,.016,.055,.074,.057,n*.2),nt(i,e.shade,n*.103,.221,.23,.071,.029,.026,n*-.16),gt(i,e.hair,[n*.045,.256,.251],[n*.157,.278,.212],.018,.013);nt(i,e.shade,0,.076,.237,.064,.016,.021)}function i2(i,e,t,n,s){Cm(i,t,!0);let r=s(i);nt(i,t.hair,0,.287,-.052,.25,.229,.227);let o=n(i,0,.308,-.355);Js(o,t.gold,0,0,0,.523,.036),Js(o,t.edge,0,0,0,.437,.018);for(let c=0;c<12;c++){let h=c*Math.PI/6,d=Math.sin(h),f=Math.cos(h),u=c%3===0?.624:.536;gt(o,t.gold,[d*.428,f*.428,0],[d*u,f*u,0],.019,.012),c%3===0&&nt(o,t.edge,d*u,f*u,0,.033,.033,.029)}let l=[],a=[];for(let c of[-1,1]){nt(r,t.iris,c*.103,.223,.258,.051,.016,.009,c*-.17),nt(i,t.gold,c*.235,.057,.068,.027,.075,.025,c*.16);for(let f=0;f<2;f++){let u=n(i,c*(.185+f*.049),.33-f*.08,-.075+f*.12),m=.72-f*.13;for(let x=0;x<8;x++){let p=.06-x*.003,g=-x*m/8;nt(u,x%2?t.strand:t.hair,c*(.02*(x%2)+x*.014),g,-x*.009,p,.092,p,c*(x%2?.38:-.36))}nt(u,t.gold,c*.096,-m*.82,-.065,.043,.034,.046),l.push({tail:u,side:c,braid:f})}let h=n(e,c*.145,.14,-.1),d=[[-.12,0],[.12,0],[c*.18,-.67],[-c*.049,-.78],[-c*.162,-.55]];en(h,t.armor,d,-.017,.032),gt(h,t.gold,[c*.12,0,.018],[c*.18,-.67,.018],.017,.013),gt(h,t.gold,[c*.18,-.67,.018],[-c*.049,-.78,.018],.013,.014),a.push({panel:h,side:c})}return(c,h,d,f,u)=>{o.rotation.set(-.72-.1*d,0,.18*c+u);for(let{tail:m,side:x,braid:p}of l)m.rotation.set(.28+h*.78+d*.5,x*.12,x*.07+.15*Math.sin(c*6.2+p));for(let{panel:m,side:x}of a)m.rotation.set(.33+h*.88+d*.62+f*.14,0,x*(.12+.07*Math.sin(c*6)))}}function s2(i,e,t){Cm(i,t,!1),nt(i,t.hair,0,.051,.096,.217,.156,.162),nt(i,t.hair,0,.1,.239,.126,.043,.043);for(let n of[-1,1])nt(i,16770507,n*.104,.222,.254,.048,.012,.01,n*-.16),nt(i,t.hair,n*.099,.222,.264,.013,.015,.008),gt(e,t.skin,[n*.252,.578,0],[n*.389,.586,.012],.12,.129,8)}function $s(i,e,t,n,s){let r=new Mt;r.setAttribute("position",new je([...t,...n,...s,...t,...s,...n],3)),r.computeVertexNormals(),Ir(i,r,e,0,0,0),r.dispose()}function r2(i,e,t,n){nt(i,t.cloth,0,.211,-.04,.288,.306,.256),gt(i,t.cloth,[0,.374,-.154],[0,.585,-.252],.171,.006,5,.83),nt(i,t.shadow,0,.202,.128,.246,.253,.161),en(i,15986660,[[-.21,.337],[0,.401],[.21,.337],[.188,.129],[0,.044],[-.188,.129]],.253,.042);let s=[0,.082,.568],r=[0,.253,.306];for(let l of[-1,1]){let a=[l*.134,.142,.293];$s(i,l>0?15921641:14081239,r,a,s),$s(i,12044740,a,[0,.061,.273],s),en(i,t.shadow,[[l*.044,.226],[l*.186,.276],[l*.165,.235],[l*.067,.205]],.298,.007),gt(i,t.gold,[l*.079,.291,.305],[l*.17,.331,.305],.018,.013)}let o=[-1,1].map(l=>{let a=n(e,l*.177,.576,-.198);for(let c=0;c<4;c++){let h=[l*c*.104,-c*.07,-c*.008],d=[l*(.82-c*.05),-.387-c*.139,-.045],f=[l*(.5-c*.043),-.29-c*.112,.099],u=[l*(.135+c*.093),-.257-c*.071,-.046];$s(a,t.armor,h,d,f),$s(a,t.fold,h,f,u),$s(a,t.shadow,u,f,d),gt(a,t.hem,f,d,.012,.004)}return a});return(l,a,c,h,d,f)=>{o.forEach((u,m)=>{let x=m?1:-1,p=.1*Math.sin(l*7+m);u.rotation.set(.83+a*.32+c*.31+f*.29,x*(.12+h*.79-d*.45+p),x*(-.13-.2*f))})}}var Tm={prism:i2,forge:s2,flock:r2};function o2(i,e,t,n,s,r,o){if(r!=="forge"){xt(i,n.cloth,0,-.172,0,.148,.1,.354,.91,8),xt(e,n.armor,0,-.124,0,.108,.089,.285,.91,8),xt(e,n.gold,0,-.236,0,.095,.098,.049,.89,8),nt(i,n.armor,s*.02,-.04,.016,.147,.12,.132),nt(t,r==="prism"?n.skin:n.shadow,0,-.034,.025,.091,.099,.078);return}nt(i,n.skin,0,-.129,0,.173,.229,.148),nt(i,n.shade,0,-.312,0,.115,.104,.117),xt(e,n.shadow,0,-.12,0,.138,.176,.296,.9,8);for(let c=0;c<3;c++)xt(e,c===1?n.hem:n.armor,0,-.05-c*.09,0,.139+c*.018,.153+c*.016,.071,.9,8);un(t,n.shadow,0,-.09,.07,.39,.253,.285),un(t,n.armor,0,-.058,.063,.365,.183,.31,.14,0,0);let l=o(t);for(let c=0;c<4;c++){let h=(c-1.5)*.096,d=-.195+.02*Math.abs(c-1.5);un(t,n.hem,h,d,.091,.084,.156,.285,.08,0,h*.43),un(t,n.armor,h,d-.054,.12,.076,.043,.219,.08,0,h*.43),gt(l,n.edge,[h-.031,d+.035,.237],[h+.015,d-.025,.239],.012,.006)}nt(t,n.armor,-s*.178,-.05,.163,.069,.101,.089,s*.49);let a=[[-.151,.002,.224],[-.06,-.034,.222],[.004,-.011,.219],[.08,-.046,.222],[.152,-.006,.221]];a.slice(1).forEach((c,h)=>gt(l,n.edge,a[h],c,.012,.01))}function a2(i,e,t){xt(i,e.shadow,0,.245,0,.043,.059,.876,.97,7),xt(i,e.gold,0,.31,0,.032,.041,.588,.93,8);for(let n of[-.17,.09,.593])xt(i,e.hem,0,n,0,.058,.055,.057,.9,7);Js(i,e.gold,0,.73,0,.173,.024),Js(i,e.gold,0,.73,0,.173,.013,0,Math.PI/2),nt(t(i),e.iris,0,.729,0,.075,.075,.075)}function Am(i,e){xt(i,e.shadow,0,-.04,0,.039,.05,.245,.77,6),un(i,e.gold,0,.08,0,.145,.039,.069);let t=[-.101,.561,.007],n=[.064,.168,0],s=[-.076,.113,0],r=[.014,.302,.027];$s(i,14876656,t,n,r),$s(i,6142374,t,r,s),$s(i,11790554,n,s,t)}function Em(i,e,t,n){i.position.copy(e),$f.subVectors(t,e),i.scale.y=$f.length()/n,i.quaternion.setFromUnitVectors(Zb,$f.normalize())}function Rm(i,e,t){let n=bm[e]??bm.ember,s=Object.hasOwn(Tm,e)?Tm[e]:void 0,r=e==="forge",o=e==="flock",l=Number.isFinite(Number(t))?Number(t)*2.05:0,a=new ri({vertexColors:!0,roughness:.77,metalness:.07}),c=e==="prism"||r?new Pt({vertexColors:!0}):void 0,h=zh(i),d=zh(h),f=[];function u(V,X,te,D){let z=zh(V,X,te,D);return z.pieces=[],f.push(z),z}function m(V){let X=u(V);return X.lightMaterial=c,X}let x=u(d,0,.996,0);xt(x,n.shadow,0,.018,0,.253*n.width,.272*n.width,.203,.76,8);let p=u(x,0,.001,0),g=u(p,0,.774,.03);s?n2(p,n,e):(Jb(p,n,e),Kb(g,n,e));let b=s?.(g,p,n,u,m),T,v;if(e==="gale"){let V=jb(g,n);f.push(V),T=u(V,-.501,-.02,.091),gt(T,n.gold,[0,0,0],[-.015,-.2,.012],.021,.016),v=u(T,-.015,-.198,.012),xt(v,n.scarf,0,-.078,0,.027,.063,.159,.76,6),xt(v,n.edge,0,-.018,0,.045,.042,.035,.79,7)}else if(!s){T=u(g,0,.456,-.185),nt(T,n.hair,0,.045,-.084,.129,.127,.147),xt(T,n.scarf,0,.056,-.131,.111,.117,.043,1.1,7,-.35),gt(T,n.hair,[0,.083,-.165],[.015,-.033,-.351],.121,.071,7);let V=e==="tide"?.37:.25;v=u(T,.015,-.033,-.321),gt(v,n.hair,[0,.024,.013],[.042,-.22,-V],.11,.008,7),gt(v,n.strand,[.037,.006,.002],[.145,-.122,-V*.89],.063,.002,6),gt(v,n.hair,[-.043,.016,.009],[-.112,-.165,-V*1.13],.069,.003,6)}let S=(s?[]:[-1,1]).map((V,X)=>{let te=p,D=0;return Array.from({length:4},(z,H)=>{let oe=u(te,H===0?-.179+V*.045:0,H===0?.664:-D,H===0?-.171:0);return D=(e==="tide"?.391:.35)*(X===0?1:.78)*(1-H*.061),Qb(oe,n,e,H,D,(.288-H*.035)*(X===0?1:.81)),te=oe,oe})}),y=[-1,1].map(V=>{let X=u(p),te=u(p),D=u(p);return s?o2(X,te,D,n,V,e,m):e2(X,te,D,n,V,e),{upper:X,lower:te,hand:D}}),A=r?void 0:u(y[1].hand,0,-.05,.035),_=o?u(y[0].hand,0,-.05,.035):void 0;o?(Am(A,n),Am(_,n)):e==="prism"?a2(A,n,m):A&&t2(A,n);let E=[-1,1].map(V=>{let X=u(x,V*.151*n.width,-.035,0),te=u(X,0,-.458,0),D=u(te,0,-.41,0);if(r){let z={...n,armor:n.cloth,hem:6509128,gold:n.armor};wm(X,te,D,z,V)}else wm(X,te,D,n,V);return{thigh:X,calf:te,boot:D}});$b(f,a);let I=new k,L=new k,B=new k,W=new k,U=new Sn,G;function Z(V,X){let te=Math.hypot(V.vx??0,V.vz??0),D=ms(te/4.7,0,1),z=X*14.3+l,H=ms((V.dash??0)/.16,0,1),oe=ms((V.hit??0)/.18,0,1),be=ms((V.stun??0)/.25,0,1),q=ms((V.attack??0)/.24,0,1),ee=r&&q?0:ms((V.cast??0)/.36,0,1),N=ms((V.guard??0)/.32,0,1),P=q?fl(1-q):0,K=q?fl(Math.min(q*6,1)):0,le=ee?Math.min(ee*5,1):0,fe=N?Math.min(N*6,1):0,Se=Math.max(K,le,fe),Te=D*(1-Se*.72),re=V.hp<=0;re?G??=X:G=void 0;let se=re?fl(ms((X-G)/.43,0,1)):0;h.position.set(V.x,0,V.z),h.rotation.y=V.angle,d.position.set(se*.14,.15*se,0),d.rotation.set(-.18*oe+1.3*se,0,-.23*se),x.position.y=.991+.032*Math.sin(X*4.1)+.073*Math.abs(Math.sin(z))*Te-H*.182-fe*.1-be*.12-se*.17,x.rotation.y=Te*.13*Math.sin(z),p.rotation.set(.23*D+.46*H+.13*fe-oe*.27+be*.21,Te*-.14*Math.sin(z)+K*Ut(r?.46:.86,r?-.4:-.78,P)+le*.18,Te*.12*Math.cos(z)-K*.11+oe*.22+be*.16*Math.sin(X*40)),g.rotation.set(-.15*D-.31*H-.12*fe+oe*.17,-.17*p.rotation.y,.05*Math.sin(X*3.9)-p.rotation.z*.53),b?.(X,D,H,fe,le,K),T?.rotation.set(-.11*D+.24*H+.15*oe+.17*Math.sin(X*11+1.1)*Math.max(.2,D),.18*Math.sin(X*9.8)*Math.max(.2,D),.12*Math.sin(X*8)),v?.rotation.set(.18*H+.18*Math.sin(X*11-.8)*Math.max(.2,D),.16*Math.sin(X*9.8-1.4),.18*Math.sin(X*8-.75)),S.forEach((ae,ue)=>ae.forEach((xe,me)=>{let F=Math.sin(X*(D?13:8)-me*1.14+ue*1.65);xe.rotation.set(me===0?1.08+.53*D+F*.12+H*.29:-.14+F*(.13+D*.18)+.12*H,(ue?-.19:.14)+.21*F+K*(P-.5)*.5,(me===0?ue?.35:-.36:.03)+F*.17)})),E.forEach(({thigh:ae,calf:ue,boot:xe},me)=>{let F=me===0?-1:1,J=Math.sin(z+me*Math.PI);ae.rotation.set(-.17*F+J*.86*Te-H*(F>0?-.73:.79)+.35*fe-se*.41,.03*F,F*(.12+.09*Se)),ue.rotation.x=.135+Math.max(0,-J)*.82*Te+.39*fe+.44*H+se*.25,xe.rotation.x=-.72*ae.rotation.x-.57*ue.rotation.x});for(let ae=0;ae<y.length;ae++){let{upper:ue,lower:xe,hand:me}=y[ae],F=ae?1:-1,J=Math.sin(z+ae*Math.PI);if(L.set(F*.34*n.width,.604,.015),B.set(F*(.43+.04*Te+.1*H),.286+Te*.079*Math.abs(J),-.023-J*.237*Te-.189*H),I.set(F*(.415+.08*Te+.17*H),.029+.18*Te*Math.abs(J)+ae*.05,.17-J*.43*Te-.55*H),r){if(I.lerp(bt.set(F*.38,.35,.29-H*.69),.82-Te*.3),q&&ae){let ie=fl(ms((.22-V.attack)/.055,0,1));I.lerp(bt.set(Ut(.48,.192,ie),Ut(.43,.58,ie),Ut(.08,.86,ie)),K),B.lerp(bt.set(Ut(.53,.31,ie),Ut(.31,.56,ie),Ut(-.03,.47,ie)),K)}}else if(o&&q){let ie=Math.sin(P*Math.PI);I.lerp(bt.set(F*Ut(.61,.17,P),.37+.13*ie,Ut(-.07,.65,P)),K),B.lerp(bt.set(F*Ut(.47,.34,P),.4,.23*P),K)}else if(q&&ae){let ie=Ut(-.15,3.05,P);bt.set(.08+.57*Math.cos(ie),.47+.19*Math.sin(ie),-.08+.65*Math.sin(ie)),I.lerp(bt,K),bt.set(.28+.3*Math.cos(ie),.43,.06+.25*Math.sin(ie)),B.lerp(bt,K)}if(N&&(bt.set(F*(r?.211:.255),r?.646:ae?.49:.41,r?.358:.348),I.lerp(bt,fe),bt.set(F*.455,.34,.079),B.lerp(bt,fe)),ee){let ie=fl(1-ee);o?bt.set(F*Ut(.19,.78,ie),.57,.47):r?bt.set(F*.28,ae?.61:.45,ae?Ut(.38,.81,ie):.25):e==="prism"?bt.set(F*.28,ae?.85:.57,ae?.28:Ut(.4,.85,ie)):bt.set(F*(ae?.27:Ut(.16,.28,ie)),ae?.42:Ut(.48,.64,ie),ae?.205:Ut(.21,.76,ie)),I.lerp(bt,le),o?bt.set(F*Ut(.35,.58,ie),.45,.21):r?bt.set(F*.37,.42,ae?Ut(.1,.39,ie):.08):e==="prism"?bt.set(F*.39,ae?.63:.49,ae?.1:.31):bt.set(F*.42,.42,ae?.112:.235),B.lerp(bt,le)}be&&(bt.set(F*.48,.57,.23),I.lerp(bt,be*.51)),Em(ue,L,B,.342),Em(xe,B,I,.264),me.position.copy(I),me.quaternion.copy(xe.quaternion)}if(W.set(.5+H*.32,.26-D*.51-H*.14,.88-H*2.05),q){let ae=Ut(-.38,3.3,P);bt.set(Math.cos(ae),Ut(.77,-.22,P),Math.sin(ae)),W.lerp(bt,K)}N&&W.lerp(bt.set(-1.16,.7,.23),fe),ee&&W.lerp(bt.set(.76,.77,-.22),le),_&&(U.copy(y[0].hand.quaternion).invert(),bt.set(-W.x,W.y,W.z).normalize().applyQuaternion(U),_.quaternion.setFromUnitVectors(Jf,bt)),A&&(U.copy(y[1].hand.quaternion).invert(),W.normalize().applyQuaternion(U),A.quaternion.setFromUnitVectors(Jf,W),A.rotateY(-.35+.85*P)),a.color.setRGB(1,1-oe*.29,1-oe*.4),a.emissive.setRGB(oe*.37,oe*.063,oe*.04)}return{root:h,update:Z,dispose(){h.removeFromParent(),h.traverse(V=>{V.isMesh&&V.geometry.dispose()}),a.dispose(),c?.dispose()}}}var dl=25.8,pl=14.4,Im=[{floor:"#345454",grout:"#283d40",crest:"#d3ad74",trim:"#9a7050",cliff:"#2d3939",cliffTop:"#464944",shadow:"#1c292d",ravine:"#13272b",clouds:"#8b7769",wood:"#a53d2d",darkWood:"#472929",bark:"#513334",tiles:"#233c3c",leaves:["#ca492b","#e4843f","#96342c","#ad4b30"],gold:"#d99350",paper:"#ffc873",snow:null},{floor:"#273f55",grout:"#1d3143",crest:"#74a5a6",trim:"#638591",cliff:"#222e47",cliffTop:"#394960",shadow:"#192539",ravine:"#0a152b",clouds:"#597997",wood:"#315a70",darkWood:"#252e4d",bark:"#26394d",tiles:"#1e2b4a",leaves:["#5e8092","#426d91","#355674","#746eaa"],gold:"#c79d72",paper:"#ffd293",snow:null},{floor:"#3d5869",grout:"#2c4555",crest:"#b8cbd4",trim:"#8fa5a9",cliff:"#374b61",cliffTop:"#6d8796",shadow:"#263943",ravine:"#233a51",clouds:"#8dabb9",wood:"#865053",darkWood:"#503f4f",bark:"#4f4853",tiles:"#466374",leaves:["#a6c8d8","#e4e9e7","#839fb5","#c3d2dd"],gold:"#bba397",paper:"#ffe0a2",snow:"#c8dce3"}];function Lm(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Dm(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new xr(n);return s.colorSpace=Mn,s.anisotropy=4,s}function l2(i,e){let t=Lm(6217),n=new Fe(i.floor);return Dm(1536,864,(s,r,o)=>{s.fillStyle=i.grout,s.fillRect(0,0,r,o);let l=34;for(let h=l,d=0;h<o-l-1;d++){let f=Math.min(o-l-h,43+t()*12);for(let u=l;u<r-l-1;){let m=Math.min(r-l-u,53+t()*(d%2?109:141)),x=n.clone().multiplyScalar(.79+t()*.43);s.fillStyle=x.getStyle();let p=2+t()*5;s.beginPath(),s.moveTo(u+p,h+1),s.lineTo(u+m-4,h+1.5),s.lineTo(u+m-1.5,h+p+1),s.lineTo(u+m-1.8,h+f-5),s.lineTo(u+m-5,h+f-2.3),s.lineTo(u+3,h+f-2),s.lineTo(u+1,h+f-p-1),s.lineTo(u+1.6,h+p),s.closePath(),s.fill(),s.fillStyle="rgba(218,226,207,.09)",s.fillRect(u+p,h+2,m-p-8,1.5),t()<.45&&m>24&&f>10&&(s.strokeStyle="rgba(6,18,24,.21)",s.lineWidth=1,s.beginPath(),s.moveTo(u+m-18,h+f-2),s.lineTo(u+m-21,h+f-9),s.lineTo(u+m-33,h+f-12),s.lineTo(u+m-38,h+f-19),s.stroke()),u+=m}h+=f}let a=s.createRadialGradient(r/2,o/2,70,r/2,o/2,755);a.addColorStop(0,e===1?"#84b2ba32":"#ced3ac26"),a.addColorStop(1,"#080d1963"),s.fillStyle=a,s.fillRect(0,0,r,o);for(let h=0;h<320;h++){let d=t()*r,f=t()*o,u=12+t()*95,m=s.createRadialGradient(d,f,0,d,f,u);m.addColorStop(0,h%4===0?"#aedbc52e":"#24223447"),m.addColorStop(1,"#00000000"),s.fillStyle=m,s.fillRect(d-u,f-u,u*2,u*2)}s.save(),s.translate(r/2,o/2),s.strokeStyle=i.crest,s.fillStyle=i.crest;let c=(h,d,f)=>{s.globalAlpha=d,s.lineWidth=f,s.beginPath(),s.arc(0,0,h,0,Math.PI*2),s.stroke()};c(265,.64,4),c(252,.44,2),c(220,.28,2),c(174,.39,2);for(let h=0;h<24;h++)s.rotate(Math.PI/12),s.globalAlpha=h%6===0?.75:.41,s.beginPath(),s.moveTo(0,-243),s.lineTo(h%6===0?9:4,-233),s.lineTo(0,-225),s.lineTo(h%6===0?-9:-4,-233),s.closePath(),s.fill();for(let h=0;h<6;h++)s.rotate(Math.PI/3),s.globalAlpha=.21,s.beginPath(),s.moveTo(0,-15),s.bezierCurveTo(-108,-49,-49,-119,0,-161),s.bezierCurveTo(49,-119,108,-49,0,-15),s.fill(),s.globalAlpha=.61,s.lineWidth=2.5,s.stroke(),s.beginPath(),s.moveTo(0,-140),s.bezierCurveTo(-18,-113,22,-74,0,-35),s.stroke(),s.beginPath(),s.moveTo(0,-54),s.quadraticCurveTo(30,-81,34,-104),s.moveTo(-1,-79),s.quadraticCurveTo(-30,-93,-29,-112),s.stroke();c(12,.7,3),s.restore(),s.lineWidth=4,s.strokeStyle=i.trim,s.strokeRect(15,15,r-30,o-30),s.globalAlpha=.58,s.lineWidth=1.5,s.strokeRect(25,25,r-50,o-50),s.strokeStyle=i.crest;for(let[h,d,f,u]of[[36,36,1,1],[r-36,36,-1,1],[36,o-36,1,-1],[r-36,o-36,-1,-1]])s.save(),s.translate(h,d),s.scale(f,u),s.lineWidth=4,s.beginPath(),s.moveTo(101,0),s.lineTo(0,0),s.lineTo(0,101),s.moveTo(73,12),s.lineTo(12,12),s.lineTo(12,73),s.moveTo(21,48),s.lineTo(21,21),s.lineTo(48,21),s.stroke(),s.restore();s.globalAlpha=1;for(let h=0;h<53e3;h++){let d=t()*r,f=t()*o;s.fillStyle=h%3===0?"rgba(215,230,222,.1)":"rgba(14,22,24,.13)",s.fillRect(d,f,1+t()*2.5,.7+t()*2)}for(let h=0;h<620;h++){let d=t()*r,f=t()<.5?t()**3*114:o-t()**3*114;s.save(),s.translate(d,f),s.rotate(t()*Math.PI),s.globalAlpha=.12+t()*.66,s.fillStyle=i.leaves[h%4],s.beginPath(),s.ellipse(0,0,1.3+t()*4,.9+t()*2,0,0,Math.PI*2),s.fill(),s.restore()}})}function Kf(i){return Dm(128,128,e=>{let t=e.createRadialGradient(64,64,3,64,64,62);t.addColorStop(0,i),t.addColorStop(.36,i),t.addColorStop(1,"#00000000"),e.fillStyle=t,e.fillRect(0,0,128,128)})}function ko(i){let e=[],t=(a,c,h,d,f,u=1,m=1,x=1,p=0,g=0,b=0)=>{if(a.index){let y=a;a=y.toNonIndexed(),y.dispose()}let T=a.attributes.position.count,v=new Float32Array(T*3),S=new Fe(c);for(let y=0;y<T;y++){let A=.92+Math.floor(y/3)%7*.018;v[y*3]=S.r*A,v[y*3+1]=S.g*A,v[y*3+2]=S.b*A}a.setAttribute("color",new Ft(v,3)),a.deleteAttribute("uv"),a.scale(u,m,x).rotateX(p).rotateY(g).rotateZ(b).translate(h,d,f),e.push(a)};return{paint:t,box:(a,c,h,d,f,u,m,x=0)=>t(new Pn(1,1,1),m,a,c,h,d,f,u,0,0,x),disc:(a,c,h,d,f,u,m,x=8,p=0)=>t(new wn(d,f,u,x),m,a,c,h,1,1,1,0,p),rock:(a,c,h,d,f,u,m,x,p=0)=>t(new Ai(1,p),m,a,c,h,d,f,u,0,x,.14),rod:(a,c,h,d,f,u=7)=>{let m=new k().subVectors(c,a),x=new k().addVectors(a,c).multiplyScalar(.5),p=new wn(h,d,m.length(),u);p.applyQuaternion(new Sn().setFromUnitVectors(new k(0,1,0),m.normalize())),t(p,f,x.x,x.y,x.z)},finish:a=>{let c=Xs(e);e.forEach(d=>d.dispose());let h=new ft(c,i);return a.add(h),h}}}function c2(i,e,t){let s=t.wood;for(let r of[-1,1]){let o=2.54*r;i.disc(o,-1.93,-8.4,.39,.61,.37,t.cliffTop),i.disc(o,-1.68,-8.4,.26,.34,.17,t.tiles),i.disc(o,-.48,-8.4,.19,.28,2.38,s,9),i.disc(o,-1.5,-8.4,.277,.283,.08,t.gold,9),i.disc(o,.58,-8.4,.204,.212,.105,t.gold,9),i.box(o,-.05,-8.4+.235,.067,1.92,.018,new Fe(s).multiplyScalar(1.22))}i.box(0,.17,-8.4,6.37,.18,.38,s),i.box(0,.255,-8.4,6.44,.07,.42,t.darkWood),i.box(0,.545,-8.4+.195,.63,.59,.12,t.darkWood),i.box(0,.58,-8.4+.26,.51,.45,.012,t.gold);for(let[r,o,l,a,c]of[[0,.56,.3,.042,0],[0,.67,.27,.037,0],[0,.505,.18,.04,0],[0,.61,.035,.24,0],[-.1,.49,.04,.18,-.64],[.1,.49,.04,.18,.64]])i.box(r,o,-8.4+.27,l,a,.014,t.darkWood,c);for(let r=-9;r<=9;r++){let o=r*.403,l=Math.pow(Math.abs(o/3.6),4)*.34,a=Math.sign(o)*Math.pow(Math.abs(o/3.6),3)*.28;i.box(o,.89+l,-8.4,.43,.23,.59,s,a),i.box(o,1.052+l,-8.4,.43,.2,.89,t.tiles,a),i.rod(new k(o,1.14+l,-8.4-.45),new k(o,1.16+l,-8.4+.45),.041,.039,t.darkWood,7),t.snow&&i.box(o,1.175+l,-8.4-.09,.425,.06,.6,t.snow,a)}for(let r of[-3.44,3.44])i.box(r,.26,-8.4,.065,.5,.065,t.darkWood),jf(i,e,t,r,-.22,-8.4+.02,.69)}function jf(i,e,t,n,s,r,o){let l=o*.31;i.disc(n,s-o*.36,r,l*1.13,l*.87,o*.16,t.darkWood,6,Math.PI/6),i.disc(n,s+o*.35,r,l*.47,l*1.4,o*.26,t.tiles,6,Math.PI/6),i.disc(n,s+o*.51,r,l*.16,l*.51,o*.15,t.gold,6,Math.PI/6),e.disc(n,s,r,l,l*.98,o*.55,t.paper,6,Math.PI/6);for(let a=0;a<6;a++){let c=(a/3+.16666666666666666)*Math.PI;i.box(n+Math.sin(c)*l,s,r+Math.cos(c)*l,.033,o*.59,.033,t.darkWood)}}function Pm(i,e,t,n,s,r,o,l){let a=(d,f,u)=>new k(n+d*o,s+f*o,r+u*o),c=a(.23*l,1.3,.06),h=a(.08*l,2.2,0);i.rod(a(0,0,0),c,.115*o,.26*o,e.bark),i.rod(c,h,.069*o,.119*o,e.bark);for(let d=0;d<8;d++){let f=d*2.389+t()*.6,u=.46+t()*1.11,m=a(Math.cos(f)*u+l*.28,2.2+t()*.96,Math.sin(f)*u*.83);i.rod(d%2===0?h:c,m,.025*o,.066*o,e.bark,5);for(let x=0;x<6;x++){let p=(t()-.5)*.98*o,g=(t()-.5)*1.15*o;i.rock(m.x+p,m.y+(t()-.3)*.55*o,m.z+g,(.43+t()*.31)*o,(.22+t()*.31)*o,(.43+t()*.32)*o,e.leaves[(d+x)%4],f+x,x%3===0?1:0)}}for(let d=0;d<4;d++){let f=d*Math.PI/2+.4;i.rod(a(0,.24,0),a(Math.cos(f)*.52,-.02,Math.sin(f)*.49),.024*o,.12*o,e.bark,5)}}function h2(i,e,t,n){let{box:s,rock:r,disc:o,rod:l}=i;s(0,-.56,0,dl+.32,1.09,pl+.32,t.cliffTop),s(0,-1.16,0,dl+.07,.25,pl+.07,t.shadow),s(0,-.19,0,dl+.46,.26,pl+.46,t.tiles),s(0,-.095,0,dl+.53,.14,pl+.53,t.cliffTop);for(let a of[-1,1]){for(let c=0;c<18;c++){let h=c*1.55-13.2,d=.6+n()*1.7;r(h,-1.8-d*.67,a*(7.08+n()*.63),1.04+n(),d,.68+n()*.47,c%3===0?t.cliffTop:t.cliff,n()*Math.PI)}for(let c=0;c<9;c++){let h=c*1.85-7.19;r(a*(13.25+n()),-1.7-n()*2,h,.8+n()*1.64,1.4+n()*1.9,1.15+n(),c%3===0?t.cliffTop:t.cliff,n()*Math.PI)}}for(let a of[-1,1]){let c=a*7.79;for(let h=0;h<12;h++){let d=4.45+.71*h;s(a*d,-.146-h*.019,c,.72,.355,.69,t.cliffTop),s(a*d,-.281-h*.02,c,.73,.075,.72,t.tiles)}}for(let a of[-1,1]){let c=a*(a>0?8.05:7.86),h=a>0?-.29:-.82;for(let d of[-1,1])for(let f=0;f<6;f++){let u=d*(4.49+f*1.51);o(u,h,c,.2,.26,.23,t.tiles,4,Math.PI/4),s(u,h+.47,c,.185,1.01,.188,t.wood),s(u,h+.99,c,.235,.092,.225,t.gold),o(u,h+1.085,c,.034,.113,.13,t.darkWood,6),f>0&&(s(u-d*.75,h+.52,c,1.49,.13,.115,t.wood),s(u-d*.75,h+.81,c,1.5,.135,.159,t.wood),s(u-d*.75,h+.89,c,1.49,.044,.19,t.darkWood),s(u-d*.75,h+.66,c,.1,.39,.092,t.darkWood)),(f===0||f===4)&&jf(i,e,t,u,h+1.25,c,.59)}}for(let a=0;a<12;a++){let c=a<6?-1:1,h=a%6,d=c*(7.47+h*.39),f=-.24-h*.21-(c<0?h*.09:0);s(0,f,d,6.33-h*.13,.36,.54,t.cliffTop),s(0,f+.17,d+.06,6.35-h*.13,.069,.49,t.tiles),s(0,f+.212,d+.11,6.24-h*.13,.024,.07,t.trim)}for(let a of[-1,1]){s(a*3.63,-1.39,-8.42,1.26,.31,2.46,t.cliffTop);for(let h of[5.9*a,10.45*a])o(h,-1.48+.11,-8.53,.28,.34,.22,t.cliffTop,6),s(h,-1.48+.84,-8.53,.091,1.51,.091,t.darkWood),s(h,-1.48+1.58,-8.53,.63,.07,.079,t.gold),s(h,-1.48+1.13,-8.53+.035,.49,.827,.035,t.wood),s(h,-1.48+1.14,-8.53+.06,.08,.67,.011,t.gold),s(h,-1.48+.76,-8.53+.062,.49,.053,.012,t.gold),i.paint(new zn(1),t.paper,h,-1.48+1.31,-8.53+.075,.12,.12,.035);for(let h=0;h<4;h++){let d=a*(10.3+h*1.35);r(d,-2.08-n()*.9,-8-n()*2.25,1.04+n(),.7+n()*.8,1+n(),t.cliffTop,n()),t.snow&&r(d,-1.29-n()*.45,-8.7,.85,.18,.7,t.snow,n())}for(let h=0;h<2;h++){let d=a*(13.58+h*.34),f=h===0?-3.9:5.8;r(d,-1.64,f,1.32,1.17,1.44,t.cliffTop,n(),1),Pm(i,t,n,d,-1.22,f,h===0?.87:.64,a)}Pm(i,t,n,a*8.27,-1.9,-9.4,.67,a);let c=new k(a*3.54,-.27,-8.97);for(let h=1;h<10;h++){let d=new k(a*(3.54+h*.87),-.27-Math.sin(h*.35)*.28,-8.97);l(c,d,.023,.023,t.gold,5),h%2===1&&s(d.x,d.y-.14,d.z,.066,.23,.026,t.paper,.23*a),c.copy(d)}}c2(i,e,t)}function u2(i,e,t,n,s){let r=Kf(e.clouds+"92");n.push(r);let o=new Pt({map:r,transparent:!0,opacity:.36,depthWrite:!1});s.push(o);let l=[[-11,16,17,5],[-2,17,18,5.5],[9,16.8,18,6],[-13,-11.5,15,7],[0,-13,25,7],[14,-12,15,7],[-17,2,13,16],[17,2.8,14,18]],a=new ii(new jt(1,1),o,l.length),c=new It;for(let[h,[d,f,u,m]]of l.entries())c.position.set(d,-5-t()*.5,f),c.rotation.set(-Math.PI/2,0,0),c.scale.set(u,m,1),c.updateMatrix(),a.setMatrixAt(h,c.matrix);i.add(a)}function f2(i,e,t,n,s){let r=Kf(e.paper+"94");n.push(r);let o=new Pt({map:r,blending:ai,depthWrite:!1,transparent:!0,opacity:t===1?.74:.36,toneMapped:!1});s.push(o);let l=new ii(new jt(1,1),o,10),a=new It;a.rotation.x=-Math.PI*.31;let c=0;for(let h of[-1,1]){for(let d of[4.49,10.53])for(let[f,u]of[[.96,8.22],[.43,-7.7]])a.position.set(h*d,f,u),a.scale.set(1.33,1.33,1),a.updateMatrix(),l.setMatrixAt(c++,a.matrix);a.position.set(h*3.44,-.22,-8.21),a.scale.set(1.59,1.59,1),a.updateMatrix(),l.setMatrixAt(c++,a.matrix)}i.add(l)}function d2(i,e,t){let n=new mt,s=new mt,r=new mt,o=new mt;n.add(s,r),s.add(o);let l=ko(e),a=ko(e),c=ko(e),h=ko(t),d=i.cliffTop,f=new Fe(i.cliffTop).lerp(new Fe("#899797"),.36),u=f.clone().multiplyScalar(1.35);l.disc(0,.075,0,.79,.97,.15,d,8,Math.PI/8),l.disc(0,.18,0,.61,.775,.12,u,8,Math.PI/8),l.disc(0,.29,0,.41,.55,.14,f,8,Math.PI/8),l.disc(0,.65,0,.26,.34,.62,f,4,Math.PI/4),l.disc(0,.996,0,.49,.3,.145,d,6,Math.PI/6),l.disc(0,1.08,0,.56,.51,.083,u,6,Math.PI/6),jf(l,h,i,0,1.41,0,.79);let m=i.snow??u;l.disc(0,1.77,0,.31,.64,.155,m,6,Math.PI/6),l.disc(0,1.94,0,.155,.31,.179,d,6,Math.PI/6),l.rock(0,2.09,0,.112,.13,.112,u,.8);for(let x=0;x<4;x++){let p=x*Math.PI/2;l.paint(new zn(.085),d,Math.sin(p)*.221,.69,Math.cos(p)*.221,1,1.63,1);let g=[[-.19,.92],[-.06,.81],[-.1,.67],[.046,.52],[.027,.37]];for(let b=1;b<g.length;b++){let T=([v,S])=>new k(v*Math.cos(p)+.257*Math.sin(p),S,.257*Math.cos(p)-v*Math.sin(p));c.rod(T(g[b-1]),T(g[b]),.024,.027,i.shadow,5)}}a.disc(0,.061,0,.86,.95,.12,d,7,.22);for(let x=0;x<7;x++){let p=x*2.399,g=.11+x*.088;a.rock(Math.cos(p)*g,.185-x*.016,Math.sin(p)*g,.265,.195-x*.013,.21,x%2?u:f,p)}return l.finish(s).castShadow=!0,h.finish(s),c.finish(o),a.finish(r),{display:n,standing:s,rubble:r,crack:o,hp:void 0,hit:-100}}function p2(i,e,t,n,s){let r=t===2?96:61,o=t===2?new zn(1):new Xa(new Ti([new Ee(-.13,0),new Ee(-.05,.046),new Ee(-.06,.1),new Ee(.005,.069),new Ee(.066,.112),new Ee(.061,.045),new Ee(.13,.008),new Ee(.049,-.043),new Ee(.034,-.1),new Ee(-.022,-.053),new Ee(-.086,-.067)])),l=new Pt({side:Lt,transparent:!0,opacity:t===0?.75:.6});s.push(l);let a=new ii(o,l,r);a.instanceMatrix.setUsage(Ii),a.frustumCulled=!1,i.add(a);let c=Array.from({length:r},(d,f)=>(a.setColorAt(f,new Fe(e.leaves[f%4])),{x:n()*33,y:n()*4.9,z:n()*20,spin:n()*6.28,speed:.18+n()*.52,size:.29+n()*.71})),h=new It;return d=>{for(let[f,u]of c.entries()){let m=u.spin+d*u.speed,x=d*(t===2?.4:.58)+Math.sin(m)*.54;h.position.set(-16.5+(u.x+x+33)%33,.06+((u.y-d*u.speed)%4.9+4.9)%4.9,-9.2+u.z+Math.sin(m*.9)*.8),h.rotation.set(m*1.65,m,m*.42),h.scale.setScalar(u.size*(t===2?.035:.88)),h.updateMatrix(),a.setMatrixAt(f,h.matrix)}a.instanceMatrix.needsUpdate=!0}}function Um(i,e,t=0){let n=Im[t]??Im[0],s=Lm(8372),r=new mt;r.name="Mountain shrine",i.add(r);let o=[],l=[],a=l2(n,t);o.push(a);let c=new ri({map:a,roughness:.94,metalness:.015}),h=new ri({roughness:.91,vertexColors:!0,flatShading:!0}),d=new Pt({vertexColors:!0,toneMapped:!1}),f=new Pt({color:n.ravine});l.push(c,h,d,f);let u=new ft(new jt(dl,pl),c);u.rotation.x=-Math.PI/2,u.receiveShadow=!0,r.add(u);let m=new ft(new jt(100,100),f);m.rotation.x=-Math.PI/2,m.position.y=-7,r.add(m),u2(r,n,s,o,l);let x=ko(h),p=ko(d);h2(x,p,n,s),x.finish(r).receiveShadow=!0,p.finish(r),f2(r,n,t,o,l);let g=Kf("#141a238a"),b=new Pt({map:g,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3});o.push(g),l.push(b);let T=new jt(1,1),v=[],S=p2(r,n,t,s,l);function y(A,_){for(S(A);v.length<_.length;){let E=d2(n,h,d),I=new ft(T,b);I.rotation.x=-Math.PI/2,I.position.y=.012,E.display.add(I),E.shade=I,r.add(E.display),v.push(E)}for(let[E,I]of v.entries()){let L=_[E];if(I.display.visible=!!L,!L){I.hp=void 0;continue}let{x:B,z:W,r:U,hp:G,maxHp:Z}=L,V=G/(Z||1);I.hp!==void 0&&G<I.hp&&(I.hit=A),(G>I.hp||A<I.hit)&&(I.hit=-100),I.hp=G,I.display.position.set(B,0,W),I.display.scale.setScalar(U),I.shade.scale.set(2.73,2.3,1),I.shade.position.x=.14,I.shade.position.z=.12,I.standing.visible=G>0,I.rubble.visible=G<=0,I.crack.visible=V<.67;let X=Math.max(0,1-(A-I.hit)*5);I.standing.rotation.z=Math.sin((A-I.hit)*55)*X*.1}}return y(0,e),{update:y,dispose(){let A=new Set([T]);r.traverse(_=>{_.geometry&&A.add(_.geometry),_.isInstancedMesh&&_.dispose()});for(let _ of A)_.dispose();for(let _ of l)_.dispose();for(let _ of o)_.dispose();i.remove(r)}}}var ml=Math.PI*2,m2=i=>Math.max(0,Math.min(1,i)),Vh={lens:[10050047,16762202,16777165],rail:[10050047,16762202,16777165],hammer:[14038033,16742443,16773282],punch:[14562577,16748082,16773808],echo:[14562577,16748082,16773808],nest:[2530414,9043921,15400946]},Nm={lens:.82,rail:.68,hammer:.92,punch:.53,echo:.61,nest:.56},Fm={lens:0,hammer:1,nest:2,rail:3},g2=24,x2=Object.fromEntries(Object.entries(Vh).map(([i,e])=>[i,e.map(t=>new Fe(t))])),_2=`
  varying vec2 u;
  void main() {
    u = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,y2=`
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
`;function Om(i,e){let t=e.flatMap(s=>s.flatMap(r=>i[r])),n=new Mt;return n.setAttribute("position",new je(t,3)),n}function v2(i,e){let t=[i.getAttribute("position"),e.getAttribute("position")],n=new It;n.position.set(.25,.04,-.06),n.rotation.y=.18,n.scale.set(.29,.025,.026),n.updateMatrix();let s=new k,r=[],o=[];for(let[l,a]of[8316348,2132593].entries()){let c=new Fe(a),h=t[l];for(let d=0;d<h.count;d++)s.fromBufferAttribute(h,d),l===1&&s.applyMatrix4(n.matrix),r.push(s.x,s.y,s.z),o.push(c.r,c.g,c.b)}i.setAttribute("position",new je(r,3)),i.setAttribute("color",new je(o,3))}function km(i){let e=new mt;e.name="Echo spell effects",i.add(e);let t=new Map,n=new Map,s=[],r={plane:new jt(1,1),box:new Pn(1,1,1),gem:new zn(1,0),chip:new qa(1,0),hoop:new qi(1,.033,6,64).rotateX(Math.PI/2),hex:new qi(1,.045,5,6).rotateX(Math.PI/2),ring:new Xi(.95,1,80).rotateX(-Math.PI/2),beam:new wn(1,1,1,8,1).rotateX(Math.PI/2),bird:Om([[0,.09,.6],[0,.14,.15],[0,.17,-.43],[-.15,0,.01],[.15,0,.01],[0,-.07,-.13],[0,.28,.34]],[[0,1,6],[0,6,3],[0,4,6],[3,6,1],[4,1,6],[1,3,2],[1,2,4],[2,3,5],[2,5,4],[0,5,3],[0,4,5]]),wing:Om([[0,.04,.18],[0,0,-.3],[.37,.08,-.06],[.66,-.035,-.22],[.31,-.09,-.32],[.23,.025,.06]],[[0,5,2],[0,2,1],[1,2,4],[5,3,2],[2,3,4]])};v2(r.wing,r.gem);let o=new Map,l=new It,a,c=!0,h=!0,d=!0,f=(D=e)=>{let z=new mt;return D.add(z),z};function u(D,z=1,H=!1){return new Pt({color:D,opacity:z,transparent:z<1||H,side:Lt,depthWrite:z===1&&!H,blending:H?ai:$i,toneMapped:!1,forceSinglePass:H})}function m(D,z,H,oe=0,be=0,q=0){let ee=new ft(z,H);return ee.position.set(oe,be,q),D.add(ee),ee}function x(D,z,H,oe){let be=new ii(z,H,oe);return be.instanceMatrix.setUsage(Ii),be.frustumCulled=!1,D.add(be),be}function p(D){return Array.from({length:D},()=>new It)}function g(D,z){let H=0;for(let oe of z)oe.visible&&(oe.updateMatrix(),D.setMatrixAt(H++,oe.matrix));D.count=H,D.visible=H>0,H>0&&(D.instanceMatrix.needsUpdate=!0)}function b(D,z,H){let[oe,be,q]=Vh[z],ee=m(D,r.plane,new Qt({vertexShader:_2,fragmentShader:y2,transparent:!0,depthWrite:!1,side:Lt,toneMapped:!1,uniforms:{mode:{value:H},clock:{value:0},remaining:{value:1},alpha:{value:1},low:{value:new Fe(oe)},high:{value:new Fe(be)},white:{value:new Fe(q)}}}),0,.045);return ee.rotation.x=-Math.PI/2,ee}function T(D,z=!1){let H=f(D),oe=u(15400946),be=u(16777215);be.vertexColors=!0,m(H,r.bird,oe);let q=[-1,1].map(N=>{let P=f(H);return P.scale.x=N,P.position.x=N*.05,m(P,r.wing,be),P}),ee;if(z){let N=b(H,"nest",4);ee=N.material;let P=m(H,r.plane,ee);N.position.set(-.17,-.055,-.88),P.position.set(.17,-.055,-.88),N.rotation.set(-Math.PI/2,0,-.15),P.rotation.set(-Math.PI/2,0,.15),N.scale.set(.42,1.52,1),P.scale.copy(N.scale)}return{group:H,wings:q,tailMaterial:ee}}function v(D,z){D.group.rotation.z=.1*Math.sin(z*8),D.wings.forEach((H,oe)=>{H.rotation.z=(oe?1:-1)*(.24+.61*Math.sin(z*20))}),D.tailMaterial&&(D.tailMaterial.visible=d,D.tailMaterial.uniforms.clock.value=z)}function S(D){let z=f(),H=b(z,D,Fm[D]),[,oe,be]=Vh[D],q=f(z),ee=[],N=[],P={lens:8,nest:6,hammer:11,rail:6}[D],K=p(P),le=D==="hammer"?u(oe,.82,!0):D==="lens"?u(oe,.88,!0):u(be,.9,!0),fe=x(q,D==="hammer"?r.chip:r.gem,le,P);if(D==="lens"){ee.push(m(q,r.hoop,u(oe,.91,!0)),m(q,r.hoop,u(be,.72,!0)),m(q,r.hex,u(11830527,.8,!0)));let Se=m(q,r.gem,u(be,.9,!0));Se.scale.set(.25,.53,.25),ee.push(Se)}else if(D==="nest"){ee.push(m(q,r.hex,u(oe,.77,!0)));for(let Se=0;Se<3;Se++)N.push(T(q))}else D==="rail"&&ee.push(m(q,r.hex,u(oe,.86,!0)));return{node:z,surface:H,details:q,hoops:ee,shards:K,shardBatch:fe,cranes:N}}function y(D,z,H){let{kind:oe,x:be,z:q,angle:ee=0,r:N=1,length:P=12}=D,K=m2(D.life/Math.max(.01,D.maxLife||1)),le=1-K,{node:fe,surface:Se,details:Te,hoops:re,shards:se,shardBatch:ae,cranes:ue}=z;if(fe.position.set(be,0,q),fe.rotation.y=ee,Se.material.uniforms.remaining.value=K,Se.material.uniforms.clock.value=H,Se.scale.set(2*N,oe==="rail"?P:2*N,1),Se.position.z=oe==="rail"?P*.5:0,oe==="lens"){Te.position.y=1.63-.63*le;let xe=Math.min(N*.67,2.1)*(1-le*.34);re[0].rotation.set(.63+Math.sin(H*2)*.23,H*1.3,.38),re[1].rotation.set(-.58,-H*1.8,-.48),re[2].rotation.set(.12,H*.96,.07),re[0].scale.setScalar(xe),re[1].scale.setScalar(xe*.84),re[2].scale.setScalar(xe*1.14),re[3].rotation.set(.22,H*3,.19),se.forEach((me,F)=>{let J=F*ml/se.length-H*(1.4+le);me.position.set(Math.sin(J)*xe,.22*Math.sin(J*3),Math.cos(J)*xe),me.scale.set(.1,.19+le*.09,.1),me.rotation.y=J})}else if(oe==="hammer")se.forEach((xe,me)=>{let F=me*ml/se.length,J=.55+.45*Math.sin(H*17+me*2),ie=N*(.18+le*(.52+.21*Math.sin(me*5)));xe.position.set(Math.sin(F)*ie,.04+le*.47*J,Math.cos(F)*ie),xe.rotation.set(F,H+me,J*.73),xe.scale.setScalar(.1+le*.16*J)});else if(oe==="nest"){Te.position.y=1.09+.09*Math.sin(H*5);let xe=Math.min(1,N*.72);re[0].scale.setScalar(xe),re[0].rotation.y=-H*.74,ue.forEach((me,F)=>{let J=H*(1.15+le*.8)+F*ml/ue.length;me.group.position.set(Math.sin(J)*xe,.12+.17*Math.sin(J*2),Math.cos(J)*xe),me.group.rotation.y=J+Math.PI/2,me.group.scale.setScalar(.49+le*.13),v(me,H+F*.26)}),se.forEach((me,F)=>{let J=F*ml/se.length;me.visible=(F+1)/se.length>le,me.visible&&(me.position.set(Math.sin(J)*xe*1.2,-.11,Math.cos(J)*xe*1.2),me.scale.setScalar(.12))})}else Te.position.y=.66,re[0].scale.setScalar(Math.min(N,1.12)*(.95-le*.47)),re[0].rotation.set(Math.PI/2,0,H*1.8),se.forEach((xe,me)=>{let F=H*3+me*ml/se.length,J=Math.min(N,1.12)*(.93-le*.53);xe.position.set(Math.sin(F)*J,Math.cos(F)*J,.03),xe.scale.set(.1,.1,.22+le*.28),xe.rotation.z=-F});g(ae,se)}function A(D){D.removeFromParent();let z=new Set;D.traverse(H=>{H.material&&z.add(H.material),H.isInstancedMesh&&H.dispose()});for(let H of z)H.dispose()}function _(D,z){let H=o.get(D)?.pop();return H?(e.add(H.node??H.group),H):z()}function E(D,z,H){let oe=o.get(D);oe||(oe=[],o.set(D,oe));let be=z.node??z.group;oe.length===H?A(be):(be.removeFromParent(),oe.push(z))}function I(D,z){for(let[H,oe]of D)z.has(H)||(E(oe.poolKey,oe,oe.poolKey==="crane"?8:2),D.delete(H));z.clear()}function L(D){let[z,H,oe]=Vh[D],be=f(),q=[],ee=p(D==="rail"?8:D==="punch"?4:0),N=[],P=D==="rail"||D==="punch",K=u(H,.72,!0),le=u(z,.38,!0),fe=u(oe,.96,!0),Se=m(be,D==="lens"?r.hex:r.ring,K,0,.073),Te=m(be,r.ring,le,0,.062);if(P){let ae=D==="rail"?r.beam:r.gem;for(let ue of[le,K,fe])q.push(m(be,ae,ue));if(D==="punch")ee.forEach((ue,xe)=>ue.rotation.set(.23,.16,xe*.05-.08)),N.push({mesh:x(be,r.box,K,4),transforms:ee});else for(let[ue,xe]of[fe,K].entries())N.push({mesh:x(be,r.hex,xe,4),transforms:ee.filter((me,F)=>F%2===ue)})}else for(let ae of[le,K,fe])q.push(m(be,D==="hammer"?r.chip:r.gem,ae));let re=x(be,r.chip,u(16777215,.92,!0),D==="rail"?70:40),se=Array.from({length:re.count},(ae,ue)=>{let xe=ue*2.399963;return re.setColorAt(ue,x2[D][ue%3]),{x:Math.sin(xe),z:Math.cos(xe),speed:0,size:0,position:0,lift:0}});return{node:be,type:D,line:P,layers:q,glints:ee,glintBatches:N,ring:Se,outer:Te,dust:re,debris:se,bloom:le,glow:K,flash:fe}}function B(D){E("impact:"+D.type,D,4)}function W(D){let z=D.type;if(!Object.hasOwn(Nm,z))return;s.length===g2&&B(s.shift());let H=_("impact:"+z,()=>L(z));H.start=void 0,H.radius=D.r??(z==="punch"?.8:2.4),H.length=D.length??(z==="rail"?12:3.25),H.node.position.set(D.x,0,D.z),H.node.rotation.y=D.angle??0;let oe=(be,q)=>Math.abs(Math.sin(be*47.359+q*391.6+D.x*.4+D.z*1.3)*5973.108)%1;H.debris.forEach((be,q)=>{be.size=.055+oe(q,1)*.13,be.speed=.76+oe(q,2)*1.03,be.position=H.line?oe(q,3)*H.length:0,be.lift=.38+oe(q,4)*2.1}),s.push(H)}function U(D,z){let{type:H,radius:oe,length:be,line:q,ring:ee,outer:N,glow:P,bloom:K,flash:le,layers:fe,glints:Se,glintBatches:Te,dust:re,debris:se}=D,ae=1-(1-z)**3,ue=(1-z)**1.46;P.opacity=.82*ue,K.opacity=.5*ue,le.opacity=.99*ue**1.68,re.material.opacity=.86*ue,ee.scale.setScalar((q?Math.min(oe,1.2):oe)*(.27+ae*1.18)),ee.rotation.y=ae*.6,N.scale.setScalar((q?Math.min(oe,1.2):oe)*(.42+ae*1.39)),H==="rail"?(fe.forEach((me,F)=>{let J=oe*[.99,.68,.26][F]*Math.max(.06,1-z*1.21);me.scale.set(J,J*[.96,.72,.64][F],be),me.position.set(0,.77+F*.03,be*.5),me.rotation.z=.42+ae*.31*(F%2?-1:1)}),Se.forEach((me,F)=>{me.position.set(0,.78,be*((F+.32)/Se.length)),me.rotation.set(Math.PI/2,0,F*.34+ae),me.scale.setScalar(oe*(.52+Math.sin(z*Math.PI)*.69))})):H==="punch"?(fe.forEach((me,F)=>{me.position.set(0,.9+F*.055,be*(.4+ae*.48)),me.scale.set(oe*[.97,.69,.43][F]*(.46+ue*.55),.57-F*.14,be*(.34-F*.053)),me.rotation.z=ae*.47}),Se.forEach((me,F)=>{me.position.set((F-1.5)*.2,1.04+.08*Math.sin(F),be*(.54+ae*.47)),me.scale.set(.19*ue,.25*ue,.39*ue)})):fe.forEach((me,F)=>{let J=H==="hammer"?2.15:H==="lens"?1.78:.84;me.position.set(0,.21+(1-z)*(.47+F*.09),0),me.scale.set(oe*(.44-F*.11)*ue,J*(.84-F*.18)*ue,oe*(.47-F*.11)*ue),me.rotation.set(.12+ae*.2,F*.73+ae*1.2,-.14)});for(let{mesh:me,transforms:F}of Te)g(me,F);if(re.visible=h,!h)return;re.count=c?se.length:H==="rail"?36:24;let xe=Math.sin(z*Math.PI);for(let me=0;me<re.count;me++){let F=se[me],J=oe*ae*F.speed;l.position.set(F.x*J,Math.max(.07,.21+xe*F.lift+(q?.43:0)),q?F.position+F.z*ae*.57:F.z*J),l.rotation.set(me+z*5,z*7-me,z*8),l.scale.set(F.size*ue,F.size*ue*1.5,F.size*ue),l.updateMatrix(),re.setMatrixAt(me,l.matrix)}re.instanceMatrix.clearUpdateRanges(),re.instanceMatrix.addUpdateRange(0,re.count*16),re.instanceMatrix.needsUpdate=!0}let G=new Set,Z=new Set;function V(D,z){if(Number.isFinite(z)||(z=a??0),a!==void 0&&z<a)for(let H=s.length-1;H>=0;H--)s[H].start!==void 0&&(B(s[H]),s.splice(H,1));a=z;for(let H of D.zones??[]){if(!Object.hasOwn(Fm,H.kind)||H.life<=0)continue;let oe=H.kind+":"+H.id;if(G.add(oe),!t.has(oe)){let be="zone:"+H.kind,q=_(be,()=>S(H.kind));q.poolKey=be,t.set(oe,q)}y(H,t.get(oe),z)}I(t,G);for(let H of D.shots??[]){if(H.kind!=="crane")continue;if(Z.add(H.id),!n.has(H.id)){let q=_("crane",()=>T(e,!0));q.poolKey="crane",n.set(H.id,q)}let oe=n.get(H.id),be=z+(Number(H.id)||0)*.37;oe.group.position.set(H.x,1.04+.13*Math.sin(be*9),H.z),oe.group.rotation.y=Math.atan2(H.vx,H.vz),oe.group.scale.setScalar(Math.max(.74,2*(H.r??.4))),v(oe,be)}I(n,Z);for(let H=s.length-1;H>=0;H--){let oe=s[H];oe.start??=z;let be=(z-oe.start)/Nm[oe.type];be>=1?(B(oe),s.splice(H,1)):U(oe,be)}}function X(){A(e),e.clear();for(let D of o.values())for(let z of D)A(z.node??z.group);o.clear(),t.clear(),n.clear(),s.length=0;for(let D of Object.values(r))D.dispose()}function te(D){c=D.tier==="high",h=D.particles,d=D.trails}return{update:V,burst:W,dispose:X,setQuality:te}}var Gh=Math.PI*2,Bm=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),ji={prism:[9590015,16763984,16773068],forge:[16728097,16747032,16768934],flock:[641685,8912863,15532024],ember:[16737835,16765291,16774092],tide:[1363925,8911850,15925235],gale:[16103751,16771221,16775375],blue:[3054019,10287103,16121855],coral:[14174787,16751217,16772834]},M2={fire:"ember",wave:"tide",wind:"gale"},b2={fire:0,pool:1,vortex:2,warning:3},S2=`
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,w2=`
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
`,T2=`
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
`,A2=`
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
`;function Qf(i,e,t){let n=[],s=[],r=[];for(let l=0;l<=t;l++){let a=l/t,c=i(a),h=i(a+.001).sub(c),d=new k(-h.z,0,h.x).normalize().multiplyScalar(e(a)*.5);if(n.push(c.x-d.x,c.y-.035,c.z-d.z),n.push(c.x+d.x,c.y+.035,c.z+d.z),s.push(a,0,a,1),l<t){let f=l*2;r.push(f,f+2,f+1,f+1,f+2,f+3)}}let o=new Mt;return o.setAttribute("position",new je(n,3)),o.setAttribute("uv",new je(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function E2(){let i=[],e=[],t=[[.14,.02,.1],[.17,0,.31],[-.05,.012,.98],[-.21,-.025,.45],[-.1,-.07,.12],[-.018,.085,.42]],n=[[0,1,5,11588569],[1,2,5,16187391],[2,3,5,8036011],[3,4,5,5403007],[4,0,5,14609904],[4,3,2,2701640],[4,2,1,6060678],[4,1,0,7243665]],s=new Fe;for(let o=0;o<4;o++){let l=Math.cos(o*Gh/4),a=Math.sin(o*Gh/4);for(let[c,h,d,f]of n){s.setHex(f);for(let u of[c,h,d]){let[m,x,p]=t[u];i.push(m*l+p*a,x,-m*a+p*l),e.push(s.r,s.g,s.b)}}}let r=new Mt;return r.setAttribute("position",new je(i,3)),r.setAttribute("color",new je(e,3)),r.computeVertexNormals(),r}function zm(i){let e=new mt;e.name="Combat effects",i.add(e);let t=new Set,n=F=>(t.add(F),F),s=F=>n(new Pt({toneMapped:!1,...F})),r=(F,J)=>n(new Qt({vertexShader:S2,fragmentShader:F,uniforms:J,depthWrite:!1,transparent:!0,side:Lt,toneMapped:!1})),o=(F,J)=>r(T2,{color:{value:new Fe(F)},core:{value:new Fe(J)},opacity:{value:1},time:{value:0}});function l(F,J,ie,w=0){let ve=new ft(F,J);return ve.renderOrder=w,ie.add(ve),ve}let a=n(new jt(2,2).rotateX(-Math.PI/2)),c=n(new Xi(.89,1,64).rotateX(-Math.PI/2)),h=n(new Na(1,28).rotateX(-Math.PI/2)),d=n(new vr(1,28,16)),f=n(new Ai(1,1)),u=n(E2()),m=n(new Xi(.075,.145,18).rotateX(-Math.PI/2)),x=n(new jt(2,2)),p=n(new zn(1,0)),g=s({color:925739,transparent:!0,opacity:.3,depthWrite:!1}),b=s({vertexColors:!0,side:Lt}),T=s({color:1717312,side:Lt}),v=r(`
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
  `,{color:{value:new Fe(15859711)}});v.blending=ai;let S=n(Qf(F=>new k(Math.sin(F*Math.PI)*.44,Math.sin(F*Math.PI)*.25,-3+F*3.27),F=>.09+F*.52,30)),y=n(Qf(F=>{let J=-1.26+F*2.52;return new k(Math.sin(J),.12+Math.sin(J)*.28,Math.cos(J))},F=>.07+.38*Math.sin(F*Math.PI),32)),A=n(Qf(F=>{let J=-1.45+F*2.9,ie=.82+F*.24;return new k(Math.sin(J)*ie,.25+F*.73,Math.cos(J)*ie)},F=>.1+.45*Math.sin(F*Math.PI),42)),_={};for(let[F,[J,ie,w]]of Object.entries(ji))_[F]={trail:o(J,ie),arc:o(ie,w),core:s({color:w}),rim:s({color:ie}),color:s({color:J}),shadow:s({color:J,transparent:!0,opacity:.21,depthWrite:!1,side:Lt})};let E=[],I=[],L=[],B=[],W=[],U=!0,G=!0,Z=0,V=0,X=0,te=250,D=new ii(p,s({color:16777215}),te);D.frustumCulled=!1,D.instanceMatrix.setUsage(Ii),D.count=0,e.add(D);let z=new It,H=new Fe,oe=new k(0,1,0),be=new k;function q(F,J,ie,w,ve,we,C,M,O,Y=7){if(!U)return;let Q=V++%te,_e=W[Q]??(W[Q]={});Object.assign(_e,{x:F,y:J,z:ie,vx:w,vy:ve,vz:we,color:C,life:M,size:O,gravity:Y,started:Z})}function ee(F,J,ie,w,[ve,we,C],M=.9,O=null){if(U)for(let Y=0;Y<ie;Y++){let Q=O==null?Math.random()*Gh:O+(Math.random()-.5)*2.2,_e=w*(.25+Math.random()*.85);q(F,M,J,Math.sin(Q)*_e,1.1+Math.random()*w*.55,Math.cos(Q)*_e,[ve,we,C][Y%3],.18+Math.random()*.46,.026+Math.random()*.12)}}function N(){let F=new mt;e.add(F);let J=l(h,g,F,1),ie=l(h,_.blue.shadow,F,1),w=new mt,ve=new mt,we=new mt,C=new mt;F.add(w),w.add(ve),ve.add(we,C);let M=l(S,_.blue.trail,w,6),O=l(S,_.blue.arc,w,7);O.position.set(-.12,-.11,.08),O.scale.set(.42,.5,.84),l(u,b,we);let Y=l(m,T,we);Y.position.y=.045;let Q=l(x,v,we,12);Q.rotation.set(-.95,.18,-.27);let _e=l(f,_.ember.color,C),ye=l(f,_.ember.core,C),de=l(y,_.ember.arc,C,8),ge=l(y,_.ember.trail,C,7);return{rig:F,shade:J,halo:ie,air:w,model:ve,steel:we,magic:C,wake:M,wakeFine:O,shine:Q,body:_e,heart:ye,lip:de,flare:ge}}function P(){let F=r(w2,{time:{value:0},phase:{value:0},fade:{value:1},color:{value:new Fe}});return{surface:l(a,F,e,3),material:F,lastEmission:-1}}function K(){let F=r(A2,{time:{value:0},opacity:{value:1},color:{value:new Fe(10287103)}});F.side=Yi;let J=l(d,F,e,9),ie=l(c,s({color:10287103,transparent:!0,opacity:.78,depthWrite:!1,side:Lt}),e,4);return{surface:J,underlay:ie,material:F}}function le(){let F=new mt;e.add(F);let J=l(A,o(16777215,16777215),F,9),ie=l(A,o(16777215,16777215),F,10),w=l(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Lt}),F,5),ve=l(c,s({color:16777215,transparent:!0,depthWrite:!1,side:Lt}),F,4),we=l(x,v,F,11);return{node:F,sweep:J,edge:ie,rim:w,shimmer:ve,ray:we,type:"",duration:0,started:-10}}function fe(F){let{type:J,kind:ie,x:w,z:ve,seat:we}=F,C=F.angle??0,M=F.r??1,O=Object.hasOwn(ji,ie)?ie:we===1?"coral":"blue",Q=ji[J==="parry"?"blue":O],_e=X++%36,ye=B[_e]??(B[_e]=le()),de=J==="hit"||J==="break"||J==="ko",ge=J==="slash"||J==="dash",Re=Math.max(ge?1.35:.68,M);Object.assign(ye,{type:J,started:Z,duration:J==="ko"?.83:J==="blast"?.6:J==="steam"?.65:ge?.33:.41,radius:Re,angle:C}),ye.node.position.set(w,.038,ve),ye.node.rotation.y=C,ye.node.visible=!0,ye.sweep.visible=ge,ye.edge.visible=ge,ye.rim.visible=J!=="dash",ye.shimmer.visible=J!=="dash"&&J!=="slash",ye.ray.visible=de||J==="parry"||J==="cast"||J==="blast",ye.sweep.material.uniforms.color.value.setHex(Q[0]),ye.sweep.material.uniforms.core.value.setHex(Q[1]),ye.edge.material.uniforms.color.value.setHex(Q[1]),ye.edge.material.uniforms.core.value.setHex(Q[2]),ye.rim.material.color.setHex(Q[1]),ye.shimmer.material.color.setHex(Q[0]),ye.sweep.rotation.y=J==="dash"?Math.PI:0,ye.edge.rotation.y=ye.sweep.rotation.y-.12,ye.edge.position.y=.14,ye.ray.position.y=de?1.1:.62,ye.ray.rotation.set(-.79,-C,.27),J==="steam"?ee(w,ve,28,4,[11394266,14151403,16056312],.28):ee(w,ve,J==="ko"||J==="blast"?40:J==="parry"?23:ge?15:13,J==="ko"||J==="blast"?7:J==="break"?5.6:4.5,Q,ge?.6:.9,J==="slash"?C:null)}function Se(F){let J=0;for(let ie of F.slice(0,48)){let w=E[J]??(E[J]=N());J++;let ve=ie.kind==="steel",we=ve?ie.seat===1?"coral":"blue":M2[ie.kind]??"gale",C=_[we],M=Math.atan2(ie.vx,ie.vz),O=Z*(ve?18:8)+ie.id,Y=1+(ve?.012:.11)*Math.sin(O),Q=ve?Math.max(.62,ie.r*2.2):Math.max(.54,ie.r);if(w.rig.visible=!0,w.rig.position.set(ie.x,0,ie.z),w.rig.rotation.y=M,w.shade.position.set(.14,.034,.055),w.shade.scale.set(Q*.95,1,Q*.66),w.halo.position.set(0,.032,0),w.halo.scale.set(Q*1.26,1,Q*.95),w.halo.material=C.shadow,w.air.position.y=Y,w.wake.visible=w.wakeFine.visible=G,w.wake.material=C.trail,w.wakeFine.material=C.arc,w.wake.scale.set(ve?.67:Q*1.2,1,ve?.87:1.13),w.wake.rotation.z=Math.sin(O)*.18,w.model.scale.setScalar(Q),w.model.rotation.set(0,0,0),w.steel.visible=ve,w.magic.visible=!ve,ve){w.steel.rotation.set(.13+.08*Math.sin(O),O,.19);let _e=Math.pow(Math.abs(Math.sin(O*.42)),11);w.shine.position.set(.023,.079,.76),w.shine.scale.set(.19+_e*.27,.13+_e*.19,1)}else{let _e=ie.kind==="wave",ye=ie.kind==="fire";if(w.body.visible=ye,w.heart.visible=!_e,w.body.material=C.color,w.body.scale.set(.79,.88,1.02),w.body.rotation.set(O*.59,-O*.38,O*.14),w.heart.material=C.core,w.heart.position.set(0,.04,ye?.38:0),w.heart.scale.setScalar(ye?.66:.48),w.heart.rotation.set(O,-O*.54,0),w.lip.material=C.arc,w.lip.scale.set(_e?1.46:.92,1,_e?.77:.89),w.lip.rotation.set(_e?-.3:O*.77,_e?.02:O,.15),w.flare.material=C.trail,w.flare.scale.set(_e?1.25:1.12,1,_e?.68:1),w.flare.position.set(.08,-.09,_e?-.41:-.27),w.flare.rotation.set(_e?-.42:-O*.89,_e?.12:-O,.27),Math.floor(Z*40+ie.id)!==w.dustStep){w.dustStep=Math.floor(Z*40+ie.id);let[de,ge]=ji[we];q(ie.x+(Math.random()-.5)*Q,Y,ie.z,-ie.vx*.22,ye?1.47:.53,-ie.vz*.22,Math.random()>.6?ge:de,.32,Q*.17,ye?-1.5:1.2)}}}for(let ie=J;ie<E.length;ie++)E[ie].rig.visible=!1}function Te(F){let J=0;for(let ie of F.slice(0,22)){let w=I[J]??(I[J]=P());J++;let ve=b2[ie.kind],we=["ember","tide","gale","coral"][ve]??"coral",C=Bm(ie.life/(ie.maxLife||1)),M=ie.r||1;if(w.surface.position.set(ie.x,.028,ie.z),w.surface.scale.set(M,1,M),w.surface.visible=!0,w.material.uniforms.phase.value=ve??3,w.material.uniforms.time.value=Z+ie.id*.57,w.material.uniforms.fade.value=ve===3?C:Math.min(1,C*4.8),w.material.uniforms.color.value.setHex(ji[we][1]),(ve===0||ve===2)&&Z>w.lastEmission+.044){w.lastEmission=Z;for(let O=0;O<3;O++){let Y=Z*4+Math.random()*Gh,Q=M*(.36+Math.random()*.57),_e=ve===0?.49:2.25;q(ie.x+Math.sin(Y)*Q,.06,ie.z+Math.cos(Y)*Q,Math.cos(Y)*_e,.92+Math.random()*2,-Math.sin(Y)*_e,ji[we][O],.42+Math.random()*.25,.045+Math.random()*.068,-1.7)}}}for(let ie=J;ie<I.length;ie++)I[ie].surface.visible=!1}function re(F){for(let J=0;J<F.length;J++){let ie=F[J],w=L[J]??(L[J]=K()),ve=ie.guard>0&&ie.hp>0;if(w.surface.visible=ve,w.underlay.visible=ve,ve){let we=Math.sin(Z*25)*.045,C=ie.kind==="gale"?ji.gale[1]:ji.blue[1];w.surface.position.set(ie.x,1.06,ie.z),w.surface.scale.set(1.3+we,1.42+we,1.3+we),w.surface.rotation.y=Z*2,w.material.uniforms.color.value.setHex(C),w.material.uniforms.opacity.value=.68+we*2,w.material.uniforms.time.value=Z,w.underlay.position.set(ie.x,.04,ie.z),w.underlay.scale.set(1.18+we,1,1.18+we),w.underlay.material.color.setHex(C)}if(U&&ie.dash>0&&ie.hp>0&&Z>(w.dashStep??-1)+.027){w.dashStep=Z;let we=ie.angle??0,C=ji[ie.kind]??ji.blue;for(let M=0;M<6;M++){let O=(Math.random()-.5)*1.4;q(ie.x+Math.cos(we)*O,.2+Math.random()*1.4,ie.z-Math.sin(we)*O,-Math.sin(we)*12,.4,-Math.cos(we)*12,C[M%3],.2+Math.random()*.11,.12,0)}}}for(let J=F.length;J<L.length;J++)L[J].surface.visible=!1,L[J].underlay.visible=!1}function se(){for(let F of B){let J=Bm((Z-F.started)/F.duration);if(F.node.visible=J<1,!F.node.visible)continue;let ie=1-(1-J)**3,w=1-J;F.sweep.scale.set(F.radius*(.59+ie*.44),1,F.radius*(.43+ie*.53)),F.edge.scale.set(F.radius*(.61+ie*.48),.95,F.radius*(.46+ie*.56)),F.sweep.material.uniforms.opacity.value=w**1.35,F.edge.material.uniforms.opacity.value=w**1.7*.92,F.sweep.material.uniforms.time.value=Z,F.edge.material.uniforms.time.value=Z;let ve=F.radius*(.29+ie*1.12);F.rim.scale.set(ve,1,ve),F.shimmer.scale.set(ve*.81,1,ve*.81),F.rim.material.opacity=w**1.9*.73,F.shimmer.material.opacity=w**1.55*.37,F.shimmer.position.y=.012,F.ray.visible=F.ray.visible&&J<.32,F.ray.scale.setScalar(F.radius*(.1+Math.sin(Math.PI*J*2.6)*.49)),F.node.rotation.y=F.angle+(F.type==="slash"?-.18+ie*.38:0)}}function ae(){let F=0;for(let J of W){let ie=Z-J.started;if(ie<0||ie>J.life)continue;let w=1-ie/J.life,ve=J.size*Math.min(1,w*2.9);z.position.set(J.x+J.vx*ie,Math.max(.044,J.y+J.vy*ie-.5*J.gravity*ie**2),J.z+J.vz*ie),be.set(J.vx,J.vy-J.gravity*ie,J.vz).normalize(),z.quaternion.setFromUnitVectors(oe,be),z.scale.set(ve*.52,ve*(1.43+Math.hypot(J.vx,J.vz)*.15),ve*.52),z.updateMatrix(),D.setMatrixAt(F,z.matrix),D.setColorAt(F,H.setHex(J.color).multiplyScalar(.43+w*.57)),F++}D.count=F,D.instanceMatrix.needsUpdate=!0,D.instanceColor&&(D.instanceColor.needsUpdate=!0)}function ue(F,J){let ie=Number.isFinite(J)?J:Z;if(Z===0&&ie>.2){for(let w of B)w.started===0&&(w.started=ie);for(let w of W)w.started===0&&(w.started=ie)}Z=ie;for(let w of Object.values(_))w.trail.uniforms.time.value=Z,w.arc.uniforms.time.value=Z;Se(F.shots??[]),Te(F.zones??[]),re(F.actors??[]),se(),ae()}function xe(){e.removeFromParent(),D.dispose();for(let F of t)F.dispose();t.clear(),e.clear()}function me(F){U=F.particles,G=F.trails,U||(W.length=0,V=0,D.count=0)}return{update:ue,burst:fe,dispose:xe,setQuality:me}}var Vm=[6946806,16741974];function Gm(i,e){let t=new Dh({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"}),n=new Ca,s=new zs(-15,15,8.4375,-8.4375,.1,80);n.background=new Fe(1648169);let r=new Eo(16768941,2.05);r.position.set(-10,17,6),r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:16,bottom:-16,near:1,far:46}),r.shadow.normalBias=.022,r.shadow.bias=-4e-4,r.castShadow=!0;let o=new $a(14872831,11703442,1.85),l=new Eo(16768423,1.1);l.position.set(5,5,-8),n.add(r,o,l),t.shadowMap.type=Mr;let a=e.getContext("2d"),c=Mm(n),h=pm(n),d=[],f=[],u=new k,m=new ni(new k(0,1,0),0),x=new Ka,p=(P,K=1)=>new Pt({color:P,opacity:K,transparent:!0,depthWrite:!1});function g(P,K,le,fe){let Se=new ft(new Xi(P,K,48),p(le,fe));return Se.rotation.x=-Math.PI/2,Se}for(let P=0;P<2;P++){let K=new mt,le=new ft(new Fa(.17,.34,3),p(Vm[P]));le.rotation.x=Math.PI/2,le.position.set(0,.01,1.09);let fe=g(0,.82,789017,.46);fe.scale.y=.76,K.add(fe,g(.82,.88,Vm[P],.94),le),f.push(K),n.add(K)}let b=new mt;b.add(g(.57,.63,16768627,.94));let T=new ft(new zn(.44),new ri({color:16767850,emissive:16752384,emissiveIntensity:.7,flatShading:!0}));b.add(T),n.add(b);let v,S,y,A=-1,_=[],E=0,I=0,L={tier:"high",shadows:!0,seals:!0,particles:!0,trails:!0,shake:!0};function B(){let P=i.clientWidth,K=i.clientHeight,le=Math.min(devicePixelRatio,{high:1.65,medium:1.25,low:1}[L.tier],{high:1830,medium:1440,low:1120}[L.tier]/Math.max(P,1));t.setSize(Math.max(1,Math.round(P*le)),Math.max(1,Math.round(K*le)),!1);let fe=Math.max(16.8,29.2*K/P),Se=fe*P/K;s.left=-Se/2,s.right=Se/2,s.top=fe/2,s.bottom=-fe/2,s.updateProjectionMatrix()}function W(P){L=P,P.seals||h.reset(),P.shake||(E=0),c.setQuality(P),y?.setQuality(P),S?.setQuality(P),t.shadowMap.enabled!==P.shadows&&(t.shadowMap.enabled=P.shadows,n.traverse(K=>{K.material&&(K.material.needsUpdate=!0)})),B()}function U(){h.reset(),S?.dispose(),y?.dispose(),y=km(n),y.setQuality(L),S=zm(n),S.setQuality(L),_=[],E=0}let G=0,Z=0;function V(P){A!==P.variant&&(v?.dispose(),A=P.variant,o.intensity=A===1?1.37:1.85,r.color.set([16768941,12377343,16774632,13818879][A]),r.intensity=A===1?1.49:2.05,v=P.variant===3?_m(n,P.obstacles):Um(n,P.obstacles,P.variant));for(let K of d)K.dispose();d.splice(0,2,...P.actors.map(K=>(_t[K.kind]?dm:Rm)(n,K.kind,K.seat))),G=0,Z=0,s.zoom=1,s.updateProjectionMatrix(),U()}let X=(P,K,le)=>(u.set(P,K,le).project(s),[(1+u.x)*e.width/2,(1-u.y)*e.height/2]),te=0,D=0;function z(P,K){let le=i.getBoundingClientRect();return x.setFromCamera({x:(P-le.left)/le.width*2-1,y:1-(K-le.top)/le.height*2},s),x.ray.intersectPlane(m,u),{x:u.x-te,z:u.z-D}}let H={interrupt:"\u6253\u65AD",block:"\u683C\u6321",backstab:"\u80CC\u523A",pierce:"\u7A7F\u900F",slam:"\u649E\u5899",feint:"\u64A4\u62DB",vault:"\u817E\u7A7A",drop:"\u51FB\u843D",evade:"\u95EA\u907F",parry:"\u5F39\u53CD",break:"\u7834\u969C",heal:"\u56DE\u751F",steam:"\u84B8\u6C7D",ultimate:"\u5965\u4E49"};function oe(P,K){if((P.type==="ultimate"||P.type==="loose"&&P.heavy||P.type==="swing"&&P.action==="spell")&&L.seals&&K&&h.start(P),_t[P.kind]&&P.action&&["throw","slash","cast"].includes(P.type)||["through","reprisal","miss"].includes(P.type))return;if(P.type==="cross")L.trails&&S.burst({...P,type:"dash"}),S.burst({...P,...P.end,type:"dash"});else if(P.type==="block"||P.type==="slam")S.burst({...P,type:P.type==="block"?"parry":"hit"});else if(P.type==="loose")P.heavy&&S.burst({...P,type:"cast"});else if(P.type==="swing"){let fe=ze(P,P.action);fe.shape==="line"&&fe.shove&&S.burst({...P,type:"dash",r:1.3}),fe.shape==="arc"&&!fe.ground&&S.burst({...P,type:"slash"}),fe.shape==="line"&&!fe.shove&&y.burst({...P,type:"punch",length:fe.reach,r:fe.width}),(fe.ground||fe.shape==="circle")&&y.burst({...P,type:P.kind==="breaker"?"hammer":"lens"})}else P.type==="plume"?y.burst({...P,type:"nest"}):P.type==="vent"||P.type==="shift"?y.burst({...P,type:P.type==="vent"?"hammer":"lens"}):P.type==="slash"&&P.kind==="forge"?y.burst({...P,type:"punch",length:2.3,r:1.35}):Dd.has(P.type)?y.burst(P):["throw","ward","heal","ultimate","backstab","pierce","feint"].includes(P.type)||S.burst(P);K&&L.shake&&(E=Math.max(E,{slam:.14,block:.045,backstab:.1,parry:.095,ko:.22,blast:.15,rail:.12,hammer:.19,punch:.08,echo:.16,hit:P.amount>=15?.09:.025}[P.type]||0));let le=P.source==="nest"?"\u62C6\u5DE2":H[P.type]||(P.amount?"\u2212"+P.amount:"");le&&_.push({...P,label:le,life:.66})}function be(P,K,le,fe,Se){a.font="900 "+fe+"px system-ui",a.textAlign="center",a.lineWidth=4,a.lineJoin="round",a.strokeStyle="#12141fb3",a.strokeText(P,K,le),a.fillStyle=Se,a.fillText(P,K,le)}let q={actors:[],shots:[],zones:[]},ee=new Set(["arrow","crane","ray","slug","feather"]);function N(P,K,le,fe=!1,Se=null,Te=[],re=null,se){I+=K,E*=Math.exp(-K*18);let ae=Math.sin(I*237)*E,ue=Math.cos(I*283)*E,[xe,me]=P.actors,F=fe?Math.min(1.54,25/(Math.abs(xe.x-me.x)+7),16/(Math.abs(xe.z-me.z)*.83+6)):1,J=1-Math.exp(-K*3),ie=(w,ve)=>w+(ve-w)*J;G=ie(G,fe?(xe.x+me.x)/2:0),Z=ie(Z,fe?(xe.z+me.z)/2:0),s.zoom=ie(s.zoom,Math.max(1,F)),s.updateProjectionMatrix(),te=ae,D=ue,s.position.set(G+ae,22,14.45+Z+ue),s.lookAt(G+ae,0,-.55+Z+ue),s.updateMatrixWorld(),v.update(I,P.obstacles),h.update(K),q.shots.length=0,q.zones.length=0,q.actors=P.actors;for(let w of P.shots)ee.has(w.kind)||q.shots.push(w);for(let w of P.zones)ta.has(w.kind)||q.zones.push(w);S.update(q,I),y.update(P,I),c.update(P,I);for(let[w,ve]of P.actors.entries())d[w].update(ve,I,L.trails),f[w].visible=ve.hp>0,f[w].position.set(ve.x,.032,ve.z),f[w].rotation.y=ve.angle;b.visible=!!P.pickup,P.pickup&&(b.position.set(P.pickup.x,.05,P.pickup.z),T.position.y=.88+.17*Math.sin(I*5),T.rotation.y=I*2.8),t.render(n,s),a.clearRect(0,0,e.width,e.height),_t[xe.kind]&&r0(P,a,X,be,Se,se);for(let w of P.zones){if(!["vortex","warning","hammer","lens","nest"].includes(w.kind))continue;let[ve,we]=X(w.x,.06,w.z),C=X(w.x+w.r,.06,w.z)[0]-ve,M=X(w.x,.06,w.z+w.r)[1]-we;a.save(),a.lineWidth=w.life<.38?5:3,a.strokeStyle=w.life<.38?"#fff9d9":"#ffc76b",a.beginPath(),a.ellipse(ve,we,C,M,0,-Math.PI/2,Math.PI*(2*w.life/w.maxLife-.5)),a.stroke(),a.restore()}for(let w of P.actors){if(w.hp<=0)continue;let[ve,we]=X(w.x,_t[w.kind]?3+(w.height||0):2.7,w.z);P.actors[1-w.seat].featherUntil>=P.tick&&be("\u7FBD\u5370",ve+56,we+1,17,"#93ffe5");let C=w.seat?"#ff8369":"#61fff3";if(w.guard>0&&!_t[w.kind]){let[M,O]=X(w.x,1,w.z);a.save(),a.beginPath(),a.arc(M,O,e.width*s.zoom*.046,-Math.PI/2,Math.PI*(2*w.guard/.32-.5)),a.lineWidth=4,a.strokeStyle="#ffedaa",a.stroke(),a.restore()}if(a.fillStyle="#091419dd",a.fillRect(ve-33,we-7,66,10),a.fillStyle=C,a.fillRect(ve-31,we-5,62*w.hp/w.maxHp,6),w.kind==="forge"){a.fillStyle=w.heat===2?"#ffd360":"#fa834f";for(let M=0;M<(w.heat??0);M++)a.fillRect(ve-30+M*32,we+5,28,5)}be(w.comboUntil>=P.tick?"\u63A5\u62F3":w.stun?"\u786C\u76F4":w.slow?"\u7F13\u901F":w.guard?"\u53CD":"P"+(w.seat+1),ve,we-13,16,C)}if(re){let w=P.actors[0],ve=re.angle,we=(M,O=0)=>X(w.x+Math.sin(ve+O)*M,.075,w.z+Math.cos(ve+O)*M);a.save(),a.beginPath(),a.moveTo(...we(1.55)),a.lineTo(...we(1.03,.26)),a.lineTo(...we(1.14)),a.lineTo(...we(1.03,-.26)),a.closePath(),a.lineWidth=3,a.strokeStyle="#06181f",a.stroke(),a.fillStyle="#96fff6",a.fill();let C=ze(w,"slash").near?"slash":ze(w,"spell").near?"spell":null;if(C&&!Se&&!w.action&&!w.stun&&!w.dash&&!w.cd[C]){let M=ze(w,C),O=ts(P,w,M,C,ve,re.distance,!0),Y=O.target??O.landing,[Q,_e]=X(Y.x,.08,Y.z);a.strokeStyle="#88f2e7",a.lineWidth=2.5,a.beginPath(),a.ellipse(Q,_e,15,12,0,0,Math.PI*2),a.stroke(),a.beginPath(),a.arc(Q,_e,3.5,0,Math.PI*2),a.fill(),be(M.name+(re.distance===M.near?" \xB7 \u8FD1":" \xB7 \u8FDC"),Math.max(55,Math.min(Q,e.width-55)),Math.min(_e+35,e.height-100),17,"#a6fff5")}a.restore()}if(Te.length){let w=P.actors[0],ve=Te.at(-1),[we,C]=X(ve.x,.05,ve.z);a.save(),a.strokeStyle="#8cf1b6",a.lineWidth=3,a.setLineDash([5,9]),a.beginPath(),a.moveTo(...X(w.x,.05,w.z));for(let M of Te)a.lineTo(...X(M.x,.05,M.z));a.stroke(),a.setLineDash([]),a.translate(we,C),a.fillStyle="#0e442ca8",a.beginPath(),a.ellipse(0,0,22,16,0,0,2*Math.PI),a.fill(),a.stroke(),a.beginPath(),a.moveTo(-9,-8),a.lineTo(0,2),a.lineTo(9,-8),a.stroke(),a.restore()}if(le){let[w,ve]=X(le.x,.05,le.z),we=P.actors[0];if(!Se&&!we.action&&!we.dash&&_t[we.kind]){let O=ze(we,"slash").shape==="jump"||ze(we,"slash").shape==="cross"?"slash":ze(we,"spell").shape==="target"?"spell":null;if(O&&!we.cd[O]){let Y=ze(we,O),Q=Math.atan2(le.x-we.x,le.z-we.z),_e=ts(P,we,Y,O,Q,Math.hypot(le.x-we.x,le.z-we.z),!0),ye=_e.target??_e.landing;if(Math.hypot(ye.x-le.x,ye.z-le.z)>.48){let[de,ge]=X(ye.x,.08,ye.z);a.save(),a.beginPath(),a.ellipse(de,ge,21,16,0,0,Math.PI*2),a.strokeStyle="#8af7ed",a.lineWidth=2.8,a.stroke(),be(Y.name+"\u843D\u70B9",de,ge+37,17,"#a6fff5"),a.restore()}}}let[C,M]=X(we.x,.04,we.z);a.save(),a.lineWidth=1.6,a.strokeStyle="#fff7d999",a.setLineDash([5,9]),a.beginPath(),a.moveTo(C,M),a.lineTo(w,ve),a.stroke(),a.strokeStyle="#fffbe1",a.setLineDash([]),a.lineWidth=2.4,a.beginPath(),a.arc(w,ve,12,0,Math.PI*2);for(let O=0;O<4;O++){let Y=Math.cos(O*Math.PI/2),Q=Math.sin(O*Math.PI/2);a.moveTo(w+Y*8,ve+Q*8),a.lineTo(w+Y*19,ve+Q*19)}a.stroke(),a.restore()}for(let w of P.marks){let ve=P.actors[w.seat],[we,C]=X(w.x,.28,w.z),[M,O]=X(ve.x,.28,ve.z);if(a.save(),a.globalAlpha=Math.min(.88,w.life*2),a.strokeStyle=w.seat?"#ff957a":"#92fff8",ve.kind==="prism"||ve.kind==="flock")a.strokeStyle=ve.kind==="prism"?"#edbcff":"#8cffe0",a.lineWidth=3,a.beginPath(),a.arc(we,C,20,-Math.PI*.5,Math.PI*(w.life*.5-.5)),a.stroke();else if(!ve.cd.recall){let Y=P.actors[1-w.seat],Q=ve.x-w.x,_e=ve.z-w.z,ye=((Y.x-w.x)*Q+(Y.z-w.z)*_e)/(Q*Q+_e*_e),de=ye>0&&ye<1&&Math.hypot(Y.x-w.x-ye*Q,Y.z-w.z-ye*_e)<.91;de&&(a.strokeStyle="#ffe89b"),a.setLineDash(de?[10,4]:[4,10]),a.lineWidth=de?2.6:1.3,a.beginPath(),a.moveTo(we,C),a.lineTo(M,O),a.stroke()}a.setLineDash([]),a.translate(we,C),a.rotate(I*1.7),a.lineWidth=2.3,a.fillStyle="#15202f",a.beginPath();for(let Y=0;Y<8;Y++){let Q=Y%2?5:14;a.lineTo(Math.cos(Y*Math.PI/4)*Q,Math.sin(Y*Math.PI/4)*Q)}a.closePath(),a.fill(),a.stroke(),a.restore()}if(P.pickup){let[w,ve]=X(P.pickup.x,1.75,P.pickup.z);be("\u56DE\u751F",w,ve,17,"#ffdf86")}for(let w of _){let[ve,we]=X(w.x,1.95,w.z);a.globalAlpha=Math.min(1,w.life*5),be(w.label,ve+12,we-110*(.66-w.life),w.amount?24:31,w.type==="hit"?"#fff7df":"#ffe08a"),w.life-=K}a.globalAlpha=1,_=_.filter(w=>w.life>0)}return new ResizeObserver(B).observe(i),W(L),{setup:V,target:z,burst:oe,draw:N,setQuality:W,resize:B,resetEffects:U}}var ci=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Gn=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),Ks={balanced:{name:"\u5747\u8861",tip:"\u8FDC\u8FD1\u5207\u6362\uFF0C\u6309\u5C40\u52BF\u4E89\u593A\u8865\u7ED9\u3002"},rush:{name:"\u8FFD\u5200",tip:"\u8D34\u8FD1\u62D4\u5200\uFF0C\u501F\u95EA\u6B65\u8FFD\u51FB\u3002"},kite:{name:"\u6E38\u51FB",tip:"\u6A2A\u79FB\u62C9\u5F00\u8DDD\u79BB\uFF0C\u7528\u98DE\u5203\u538B\u5236\u3002"},counter:{name:"\u53CD\u6253",tip:"\u7559\u5F39\u53CD\u63A5\u62DB\uFF0C\u4F3A\u673A\u6536\u5203\u548C\u8FD1\u8EAB\u60E9\u7F5A\u3002"}},ed=i=>[16,8,5][i];function Hm(i,e,t=1,n="balanced"){let{actors:s,tick:r,shots:o,zones:l,obstacles:a,pickup:c}=i,h=s[e],d=s[1-e],f=ci(h,d);if(t===-1)return{};let u=ed(t),m=Math.floor(r/u),x=(i.seed??0)%1009/1009*Math.PI*2,p=Math.sin(r*qt*1.65+e*2.3+x)>0?1:-1,g=Math.sin(m*2.57+e*3.17+x)*[.34,.13,.035][t],b=Math.min(.52,n==="rush"&&f<3.2?.06:f/16)*[0,.58,.83][t],T=Gn(h,{x:d.x+d.vx*b,z:d.z+d.vz*b})+g;if(_t[h.kind])return C2(i,h,d,n,T,f,p,m,t);let v=h.kind==="forge",S=h.kind==="flock",y=h.kind==="prism",A=v?2.3:S?7.6:y?8:h.kind==="gale"?4.6:h.kind==="tide"?7:6,_=Math.cos(r*.039+e+x)>.43,E=n==="rush",I=n==="kite",L=n==="counter",B=L&&(d.stun>0||d.cd.guard>1.3&&!d.guard),W=v&&f>7?4.9:E?h.cd.slash>.25||d.guard?4.6:1.9:I?9.6:L?B?1.65:5.1:_?1.5:A,U=c&&h.hp<h.maxHp-8?c:d,G=o.find(Te=>{if(Te.seat===e)return!1;let re=h.x-Te.x,se=h.z-Te.z,ae=Math.hypot(Te.vx,Te.vz),ue=(re*Te.vx+se*Te.vz)/(ae*ae);return ue>0&&ue<(L?[.15,.25,.29][t]:[.08,.19,.255][t])&&Math.abs(re*Te.vz-se*Te.vx)/ae<.75+Te.r}),Z=l.some(Te=>Te.seat!==e&&Te.kind!=="nest"&&(Te.kind==="rail"?wl(Te,h):ci(Te,h)<Te.r+.38)),V=l.find(Te=>Te.kind==="nest"&&Te.seat!==e&&ci(Te,h)<2.7&&Te.life>.1),X=-1/0,te=0,D=0;for(let Te=0;Te<16;Te++){let re=Te*Math.PI/8,se=Math.sin(re),ae=Math.cos(re),ue={x:h.x+se*1.5,z:h.z+ae*1.5};if(Math.min(nn[0]-.48-Math.abs(ue.x),nn[1]-.48-Math.abs(ue.z))<-.05)continue;let me=-Math.abs(ci(ue,U)-(U===d?W:0));me+=p*Math.sin(re-Gn(h,d))*(U===d?E?.76:I?1.3:.82:.1),ci(ue,d)<1.1&&f<2.5&&(me-=3);for(let F of a)F.hp>0&&ci(ue,F)<F.r+.65&&(me-=5);for(let F of l)F.seat===e||F.kind==="nest"||(F.kind==="rail"?wl(F,ue)&&(me-=9):ci(F,ue)<F.r+.3&&(me-=6-ci(F,ue)));G&&(me+=2*Math.abs(Math.sin(re-Gn(h,G)))),me>X&&(te=se,D=ae,X=me)}let z=r>=[42,27,17][t],H=z&&(m+e*3)%[6,3,6][t]<(t===0?1:t===1?2:5),oe=!!((H||L&&z&&t>0)&&(G||d.attack>.16&&f<3.2)&&!h.cd.guard),be=E||B||!I&&!L&&_,q=!oe&&(!E||!d.guard&&h.cd.slash<.18)&&z&&be&&f>3.9&&f<6.3&&t>0,ee=!oe&&H&&(Z||!!G||I&&f<3.1),N=t>0&&i.marks.some(Te=>{if(Te.seat!==e||ci(h,Te)<f)return!1;let re=Gn(h,d)-Gn(h,Te);return Math.cos(re)>0&&Math.abs(Math.sin(re))*f<.82}),P=i.marks.filter(Te=>Te.seat===e),K=v?h.heat===2&&f<3.7&&!d.guard&&!(h.comboUntil>=r):y?P.length>0&&(Z||!!G||f<3)&&ci(P[0],d)>4:S?P.length===2||P.some(Te=>Te.life<1):N;q&&E&&!h.cd.dash&&!ee&&(te=Math.sin(T),D=Math.cos(T));let le=!!V&&f>3&&!h.cd.slash&&!G,fe=v&&h.comboUntil>=r&&f<2.95,Se=v?f<6.4&&f>2.3&&!d.guard:S?f<13:f<13&&f>(E&&h.cd.slash>0?1.4:2);return{x:te,z:D,angle:le?Gn(h,V):T,distance:f,recall:K,fire:z&&(!v||f<8.5)&&f>(E?h.cd.slash>.1?1.15:2.7:L?4.2:2.45)&&(!(E||L)||!d.guard)&&(t>0||m%3===0),slash:z&&(le||fe||f<2.7&&!((L||E)&&d.guard)),guard:oe,dash:!!(ee||q&&(E||B||H)),spell:z&&Se&&!le&&!fe&&(t>0||m%5===1),ult:z&&!fe&&!le&&f<(v?3.8:11)&&h.energy>=100}}function C2(i,e,t,n,s,r,o,l,a){let c=e.kind==="arcanist",h=e.kind==="duelist",d=e.kind==="breaker",f=e.kind==="ranger",u=e.kind==="shade",m=e.kind==="warden",x=n==="kite"?.78:n==="rush"?.07:.31,p=r>(c?n==="rush"?4:8:h?1.95:2.7)?1:c?-.8:.1;(e.stun||e.action)&&(p*=.65);let g={x:Math.sin(s)*p+Math.cos(s)*o*x,z:Math.cos(s)*p-Math.sin(s)*o*x,angle:s,distance:r};if(f||u||m){let A=r>(f?n==="rush"?5:9.5:u?1.65:2.35)?1:f?-.8:.05,_=u&&Jn(t,Gn(t,e))?1.15:x;g.x=Math.sin(s)*A+Math.cos(s)*_*o,g.z=Math.cos(s)*A-Math.sin(s)*_*o,(u||m)&&(Math.abs(e.x)>nn[0]-.75&&e.x*g.x>0&&(g.x=-Math.sign(e.x)*.65),Math.abs(e.z)>nn[1]-.75&&e.z*g.z>0&&(g.z=-Math.sign(e.z)*.65)),f&&(Math.abs(e.x)>10&&e.x*g.x>0&&(g.x=-Math.sign(e.x)*.4),Math.abs(e.z)>5.45&&e.z*g.z>0&&(g.z=-Math.sign(e.z)*.4))}for(let y of i.obstacles)if(y.hp&&ci(e,y)<2.27){let A=e.x-y.x,_=e.z-y.z;if(A*g.x+_*g.z<0){let E=Math.sign(A*g.z-_*g.x)||o;g.x=-_*E+.12*A,g.z=A*E+.12*_}}let b=ze(t);if(e.action||e.dash||e.stun){let y=Kn(e);return y==="spell"&&r<5.6?{...g,spell:!0}:y==="slash"&&(r<3.7||b?.ground||t.guard)?{...g,slash:!0}:g}let T=b&&t.action.age<b.wind&&b.wind-t.action.age<=14&&Fn(t,t.action,b,e,.28)&&!["bolt","guard","cross","shield"].includes(b.shape),v=i.shots.some(y=>y.seat!==e.seat&&ci(e,y)<4.3&&(e.x-y.x)*y.vx+(e.z-y.z)*y.vz>0),S=(l+Math.floor(i.seed??0)+e.seat*3)%10<[3,n==="counter"?9:n==="rush"?4:7,10][a];if(c&&t.height&&!e.cd.slash&&r<5.2&&b.wind-t.action.age>7)return{...g,slash:!0};if(u&&ki(t,e)&&r<3&&!e.cd.spell)return{...g,angle:Gn(e,t),spell:!0};if(m&&b?.ground&&!e.cd.spell&&!t.height&&r<5.65&&b.wind-t.action.age>ze(e,"spell").wind)return{...g,spell:!0,angle:Gn(e,t)};if(S&&(T||v)){if(m&&!e.cd.slash&&(v||!b.ground&&b.shape!=="circle"))return{...g,angle:Gn(e,t),slash:!0};if(f&&!e.cd.slash&&T&&!b.air&&b.wind-t.action.age>4)return{...g,slash:!0};if(u&&!e.cd.slash&&T&&r<4.8&&b.wind-t.action.age>10&&b.shape!=="circle")return{...g,angle:Gn(e,t),slash:!0};if(h&&!e.cd.slash&&(!T||!b.ground&&b.shape!=="circle"))return{...g,slash:!0};if(d&&!e.cd.slash&&T&&!b.air&&b.wind-t.action.age>4)return{...g,slash:!0};if(!e.cd.dash)return{...g,dash:!0,x:-Math.sin(s)*.85+o*Math.cos(s),z:-Math.cos(s)*.85-o*Math.sin(s)}}if(f){if(Jn(t,Gn(t,e))&&a>0){let y=b.wind-t.action.age,A=e.cd.spell?ze(e,"fire"):ze(e,"spell");if(y>A.wind+Math.max(0,r-1)*50/A.speed-3)return g}if(!e.cd.slash&&r<4.3)return{...g,slash:!0};if(!e.cd.spell&&r<18&&(r>5||t.action)&&!t.guard)return{...g,spell:!0};if(r<17&&!t.guard)return{...g,fire:!0}}else if(u){if(!e.cd.slash&&r<5.85&&(r>3.6||t.action&&e.cd.spell<.35))return{...g,angle:Gn(e,t),slash:!0};if(!t.guard&&!Jn(t,Gn(t,e))){if(!e.cd.spell&&r<3.15&&(!t.action||e.cd.slash>.4))return{...g,spell:!0};if(r<2.55)return{...g,fire:!0}}if(!e.cd.dash&&r>6&&r<9&&n==="rush")return{...g,dash:!0}}else if(m){if(t.height)return g;if(!e.cd.spell&&r<5.9&&!t.guard&&(r>3||t.action||l%4===0))return{...g,spell:!0};if(r<3.2&&!t.guard)return{...g,fire:!0};if(!e.cd.dash&&r>6&&r<9&&n==="rush")return{...g,dash:!0}}else if(c){if(!e.cd.slash&&r<4.25&&!(t.kind==="breaker"&&!t.cd.slash&&r>2.8))return{...g,slash:!0};if(!e.cd.spell&&r<=12.5){let y=[0,.22,.38][a],A={x:t.x+y*t.vx,z:t.z+y*t.vz};return{...g,spell:!0,angle:Gn(e,A),distance:ci(e,A)}}if(r<14)return{...g,fire:!0}}else{if(!e.cd.spell&&r<(h?6.2:4.8)&&(!d||t.action||t.cd.dash>0||l%3===0))return{...g,spell:!0};if(d&&r<7.2&&!e.cd.slash&&(r>3.4||!b))return{...g,slash:!0};if(r<ze(e,"fire").reach+.1)return{...g,fire:!0};if(!e.cd.dash&&r>5.8&&r<7.6&&n==="rush")return{...g,dash:!0}}return g}var xi=[["J","K","L","Space","Q","E","F"],["F","G","H","Space","R","T","V"],["J","K","L","Enter","U","I","O"]],R2=120,Wm=180,Wh={wasd:["J","K","L","\u7A7A\u683C"],point:["\u5DE6\u952E","Q","E","\u7A7A\u683C"]},Xm="arena.edgefall.movement";function I2(){try{return globalThis.localStorage?.getItem(Xm)==="point"?"point":"wasd"}catch{return"wasd"}}var P2={fire:"mouse0",slash:"mouse2",guard:"ShiftLeft"},Hh={throw:"fire",slash:"slash",ward:"guard",dash:"dash",cast:"spell",ultimate:"ult",recall:"recall"},td=i=>i.length===1?"Key"+i:i,Bo=i=>i==="Space"?"\u7A7A\u683C":i==="Enter"?"\u56DE\u8F66":i;function qm(i,e,t,n,s=!1,r=()=>!i(),o=!1){let l=s?I2():"wasd",a=Rl(),c=!1,h=new Map,d=new Map,f=()=>s&&l==="point"&&e()!=="local"&&e()!=="watch",u=()=>s&&!o&&l==="wasd"&&e()!=="local"&&e()!=="watch",m=Math.PI/4,x=null,p=null;function g(q){return q.x||q.z?Math.atan2(q.x,q.z):x}function b(q,ee=!0){if(!(!s||!r()||e()==="local"||e()==="watch"||!Object.hasOwn(Wh,q))&&(W(),l=q,!!ee))try{globalThis.localStorage?.setItem(Xm,l)}catch{}}let T=[null,null],v=null,S=null,y=0,A=0,_=new Set,E=new Map,I=[null,null],L=[new Map,new Map];function B(q){if(_.add(q),u()){let P=z(0);["KeyW","KeyA","KeyS","KeyD"].includes(q)?(x=g(P),p=null):x!==null&&h.set(q,{angle:g(P),far:!!(P.x||P.z)})}else s&&e()!=="local"&&v&&h.set(q,D());E.set(q,performance.now());let ee=e()==="local",N=ee&&q==="Enter"?1:0;if(q===td(xi[ee?N+1:0][3])){let P=z(N);I[N]=P.x||P.z?P:null}}function W(){_.clear(),x=null,p=null,a.clear(),c=!1,h.clear(),d.clear(),T.fill(null),I.fill(null),E.clear();for(let q of L)q.clear();v=null,S=null,y=A=0,V.style.transform=""}window.addEventListener("keydown",q=>{if(!(!i()||q.target?.tagName==="SELECT"||q.metaKey||q.altKey||q.ctrlKey)){if(q.code==="KeyC"){!s&&e()!=="local"&&!q.repeat&&(v=null,n("\u81EA\u52A8\u7784\u51C6"));return}if(f()&&q.code==="KeyS"){a.clear(),c=!1;return}q.repeat||B(q.code),(q.code==="Space"||q.key.startsWith("Arrow"))&&q.preventDefault()}}),window.addEventListener("keyup",q=>{let ee=u()&&_.has(q.code)&&["KeyW","KeyA","KeyS","KeyD"].includes(q.code),N=ee&&z(0);if(_.delete(q.code),!ee)return;let P=z(0);N.x&&N.z&&(p={time:performance.now(),angle:g(N)}),x=P.x||P.z?g(P):p&&performance.now()-p.time<=55?p.angle:g(N)});let U=document.getElementById("world");function G(q){!u()&&i()&&["solo","training","trial"].includes(e())&&q.pointerType==="mouse"&&(v={x:q.clientX,y:q.clientY},c&&f()&&a.set(D()))}U.onpointermove=G,U.onpointerdown=q=>{s&&!u()&&i()&&q.pointerType==="touch"&&e()!=="local"&&e()!=="watch"&&(q.preventDefault(),v={x:q.clientX,y:q.clientY})},U.onmousedown=q=>{if(!(!i()||u()||!["solo","training","trial"].includes(e())||q.button>2||q.sourceCapabilities?.firesTouchEvents)){if(q.preventDefault(),v={x:q.clientX,y:q.clientY},q.button===2&&f()){c=!0,a.set(D());return}B("mouse"+q.button)}},U.oncontextmenu=U.onauxclick=q=>q.preventDefault(),window.addEventListener("mouseup",q=>{_.delete("mouse"+q.button),q.button===2&&(c=!1)}),window.addEventListener("pointercancel",q=>{if(q.pointerType==="mouse"){c=!1;for(let ee of[0,1,2])_.delete("mouse"+ee)}});let Z=document.getElementById("stick"),V=Z.querySelector("i");function X(q){if(S!==q.pointerId)return;let ee=Z.getBoundingClientRect(),N=ee.width*.5,P=(q.clientX-ee.left-N)/N,K=(q.clientY-ee.top-N)/N,le=Math.max(1,Math.hypot(P,K));y=P/le,A=K/le,V.style.transform="translate("+y*N*.64+"px,"+A*N*.64+"px)"}Z.onpointerdown=q=>{i()&&(Z.setPointerCapture(q.pointerId),S=q.pointerId,v=null,a.clear(),X(q))},Z.onpointermove=X,Z.onlostpointercapture=()=>{S=null,y=A=0,V.style.transform=""};function te(q,ee){let N;q.onpointerdown=P=>{!i()||u()||(P.preventDefault(),q.setPointerCapture(P.pointerId),N=q.dataset?.skill&&f()?{fire:"KeyJ",slash:"KeyQ",spell:"KeyE",dash:"Space"}[q.dataset.skill]:td(ee),B(N))},q.onlostpointercapture=()=>_.delete(N)}let D=()=>v?t.target(v.x,v.y):null;function z(q){let[ee,N,P,K]=q?["ArrowUp","ArrowLeft","ArrowDown","ArrowRight"]:["KeyW","KeyA","KeyS","KeyD"];return{x:Number(_.has(K))-_.has(N)+(q?0:y),z:Number(_.has(P))-_.has(ee)+(q?0:A)}}function H(q,ee){let N=q.actors[ee],P=z(ee);if(!ee&&u()){let fe=g(P)??Math.round(N.angle/m)*m,Se=ze(N,"slash").near??ze(N,"spell").near;return{...P,angle:fe,distance:!P.x&&!P.z&&Se||30}}let K=!ee&&e()!=="local"&&D()||(_t[N.kind]?null:q.actors[1-ee]);if(K)return{...P,angle:Math.atan2(K.x-N.x,K.z-N.z),distance:Math.hypot(K.x-N.x,K.z-N.z)};let le=!f()&&(P.x||P.z);return{...P,angle:le?Math.atan2(P.x,P.z):N.angle,distance:30}}function oe(q,ee){let N=q.actors[ee],P=!!_t[N.kind],K=e()==="local",le=xi[K?1+ee:0],fe=H(q,ee);if(P){fe.manual=!0;let se=f()&&S==null?a.step(q,N):Yd(q,N,fe);fe.x=se.x,fe.z=se.z}let Se=performance.now(),Te=L[ee],re=N.action;if(T[ee]&&T[ee].action!==re&&(T[ee]=null),lr.forEach(([se],ae)=>{let ue=f()&&se==="spell"?"KeyE":td(le[ae]),xe=!ee&&!K?f()&&se==="slash"?"KeyQ":P2[se]:void 0;if(P&&!_t[N.kind].skills[se])return;let F=P&&!K&&ee===0&&se==="spell"?[ue,"KeyL","ShiftLeft","mouse1"]:[ue,xe],J=-1/0;for(let w of F)E.has(w)&&E.get(w)>=J&&(J=E.get(w),P&&!K&&h.has(w)?d.set(se,h.get(w)):d.delete(se));P&&re&&J>=Se-Wm&&!N.stun&&!N.cd[se]&&(ze(N).shape==="cross"&&se==="spell"||ze(N).travel&&!ze(N).shove&&re.age>=re.wind-2&&se==="slash")&&(T[ee]={action:re,id:se});let ie=Math.max(J+(P?Wm:R2),Te.get(se)??0);ie>0&&ie>=Se?Te.set(se,ie):Te.delete(se),fe[se]=T[ee]?.id===se||Te.has(se)||(ae===0||ae===1&&!_t[N.kind])&&(_.has(ue)||_.has(xe))}),P&&fe.fire&&!Te.has("fire")&&["dash","spell","slash"].some(se=>Te.has(se)&&N.cd[se]*1e3<=Te.get(se)-Se+20)&&(fe.fire=!1),P&&!K){for(let se of d.keys())!Te.has(se)&&T[ee]?.id!==se&&d.delete(se);if(d.size){fe.aimPoints={};for(let[se,ae]of d)fe.aimPoints[se]=u()?yn(N,ae.angle,ae.far?30:ze(N,se).near??30):ae}}if(P&&fe.dash){let se=fe.aimPoints?.dash??(!K&&D());se?fe.dashAngle=Math.atan2(se.x-N.x,se.z-N.z):I[ee]?fe.dashAngle=Math.atan2(I[ee].x,I[ee].z):fe.dashAngle=fe.angle}return fe}function be(q){E.clear(),h.clear();for(let{type:ee,seat:N,action:P}of q.events){if(!N&&Hh[ee]){d.delete(Hh[ee]);let K=P&&ze(q.actors[N],P);(ee==="dash"||K?.travel||K?.retreat||K?.shape==="cross"||K?.shape==="jump")&&(a.clear(),c=!1)}Hh[ee]&&(T[N]=null),L[N]?.delete(Hh[ee])}if(q.result){T.fill(null);for(let ee of L)ee.clear()}}return{clear:W,read:oe,connect:te,target:D,end:be,aim:H,changeMovement:b,clickMove:f,keyboard:u,route:()=>f()?a.route():[],labels:()=>Wh[f()?"point":"wasd"],aimMode:()=>f()?"\u53F3\u952E\u79FB\u52A8":"WASD \u516B\u5411",queued:(q,ee)=>L[q].has(ee)||T[q]?.id===ee}}var Ym={loose:[990,150,.16,.095,"triangle"],block:[740,260,.22,.15,"square"],slam:[112,29,.36,.21,"triangle"],cross:[530,1580,.16,.068,"sine"],backstab:[1600,164,.14,.12,"triangle"],pierce:[1660,390,.2,.09,"triangle"],feint:[480,230,.12,.065,"sine"],ray:[1350,360,.19,.085,"sine"],slug:[160,33,.24,.24,"triangle"],feather:[640,1420,.13,.044,"triangle"],vent:[148,24,.52,.23,"triangle"],shift:[380,1880,.28,.085,"sine"],lens:[950,160,.3,.09,"sine"],rail:[1410,54,.58,.12,"sawtooth"],punch:[185,48,.23,.21,"triangle"],hammer:[130,29,.82,.26,"triangle"],echo:[320,43,.41,.18,"sawtooth"],nest:[880,540,.2,.064,"sine"],recall:[390,1480,.21,.08,"triangle"],throw:[850,110,.095,.047,"triangle"],cast:[160,720,.23,.08,"triangle"],slash:[520,60,.19,.06,"sawtooth"],cut:[224,40,.16,.23,"triangle"],hit:[132,30,.18,.24,"triangle"],parry:[1550,1070,.48,.115,"sine"],break:[92,30,.28,.14,"square"],dash:[355,80,.145,.06,"triangle"],ward:[641,1100,.21,.05,"sine"],heal:[540,1080,.44,.075,"sine"],ko:[185,32,.8,.25,"sine"],blast:[123,29,.55,.22,"triangle"],steam:[235,860,.19,.05,"triangle"],ultimate:[240,65,.66,.15,"sawtooth"],start:[97,46,.65,.3,"sine"],tap:[780,465,.065,.055,"sine"]},Zt,gl,xs=!0;function qh(i){if(xs=i,!i||!window.AudioContext){for(let e of zo)e.gain.disconnect(),e.source.stop();zo.clear(),Zt?.suspend();return}if(Zt??=new AudioContext,Zt.resume().catch(()=>{}),!gl){gl=Zt.createBuffer(1,Zt.sampleRate,Zt.sampleRate);let e=gl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}}function Pr(i){if(!xs||!Zt||!Ym[i])return;let[e,t,n,s,r]=Ym[i],o=Zt.currentTime,l=Zt.createGain(),a=Zt.createOscillator();if(a.type=r,a.frequency.setValueAtTime(e,o),a.frequency.exponentialRampToValueAtTime(t,o+n),l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(s,o+.008),l.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(l).connect(Zt.destination),a.start(),a.stop(o+n),["slash","throw","cut","hit","blast","dash","steam","break","cast"].includes(i)){let c=Zt.createBufferSource(),h=Zt.createBiquadFilter();h.type="lowpass",h.frequency.value=i==="hit"||i==="blast"?820:4200,c.buffer=gl,c.connect(h).connect(l),c.start(),c.stop(o+n)}}var Zm={duelist:{fire:[["air",1820,2750,.055,.045]],slash:[["sine",620,810,.14,.043]],spell:[["air",1060,3090,.13,.11],["triangle",180,420,.13,.05]]},breaker:{fire:[["air",420,700,.15,.085]],slash:[["triangle",158,290,.18,.082],["air",390,920,.18,.085]],spell:[["triangle",190,104,.26,.1],["air",290,740,.24,.098]]},arcanist:{fire:[["sine",350,610,.12,.06]],slash:[["sine",275,555,.095,.075],["air",500,1120,.1,.07]],spell:[["sine",365,590,.27,.09],["sine",546,884,.22,.038]]},ranger:{fire:[["air",940,615,.088,.07]],slash:[["air",840,2100,.16,.12],["sine",355,170,.12,.035]],spell:[["air",720,1280,.27,.13],["triangle",132,244,.22,.055]]},shade:{fire:[["air",2190,3400,.05,.036]],slash:[["sine",265,136,.14,.068],["air",1100,470,.14,.11]],spell:[["air",2700,950,.092,.12],["sine",430,245,.08,.036]]},warden:{fire:[["air",730,510,.12,.09]],slash:[["triangle",355,128,.18,.083],["air",1370,440,.12,.14]],spell:[["triangle",107,197,.23,.082],["air",460,680,.2,.12]]}},L2={duelist:{fire:[["air",2900,1180,.086,.15]],spell:[["air",3250,1320,.14,.19],["triangle",310,140,.11,.068]]},breaker:{fire:[["air",1380,475,.17,.16],["triangle",190,90,.13,.073]],slash:[["air",840,210,.21,.25],["triangle",135,51,.25,.18]],spell:[["air",1e3,280,.26,.25],["triangle",175,46,.3,.18]]},arcanist:{slash:[["sine",720,139,.21,.14],["air",1560,315,.19,.14]],spell:[["air",2360,360,.29,.24],["triangle",202,55,.28,.16]]},shade:{fire:[["air",3780,1900,.086,.13]],spell:[["air",3700,850,.13,.15],["sine",340,153,.095,.071]]},warden:{fire:[["air",920,460,.13,.13],["triangle",173,80,.12,.08]],spell:[["air",1490,500,.19,.2],["triangle",222,100,.16,.11]]}},js={arrow:[["triangle",660,290,.086,.085],["air",2900,1110,.11,.12]],chargedArrow:[["triangle",790,275,.16,.12],["air",3650,1580,.16,.18]],bolt:[["sine",820,390,.13,.09],["sine",1100,580,.1,.038]],cross:[["air",630,2420,.13,.19],["sine",240,475,.13,.075]],dash:[["air",3220,1140,.115,.17],["sine",920,270,.14,.095]],cover:[["air",1130,450,.09,.14]],break:[["air",1780,485,.2,.2],["triangle",190,83,.17,.1]],hit:[["triangle",158,64,.13,.145],["air",1150,515,.11,.15]],heavyHit:[["triangle",174,55,.2,.21],["air",1450,435,.15,.2]],block:[["triangle",470,197,.12,.12],["air",1370,465,.15,.21]],parry:[["sine",1090,1230,.19,.14],["sine",1570,1510,.15,.09]],evade:[["air",1480,2670,.085,.082]],vault:[["sine",400,620,.11,.054]],feint:[["air",1560,480,.085,.15]],pierce:[["air",940,2830,.14,.21],["triangle",520,235,.14,.092]],through:[["sine",730,280,.12,.07]],backstab:[["air",3300,560,.15,.19],["triangle",600,109,.115,.13]],reprisalWind:[["triangle",275,392,.13,.1],["air",890,1220,.11,.16]],reprisal:[["triangle",380,149,.125,.092]],drop:[["sine",540,102,.18,.115],["air",1280,440,.16,.16]],interrupt:[["triangle",405,111,.11,.1],["air",1830,402,.12,.17]],slam:[["triangle",112,49,.23,.24],["air",630,225,.19,.21]],ko:[["sine",167,42,.42,.19]]},gs,zo=new Set,$m=[-1/0,-1/0];function Jm(i,e,t){if(!i)return;gs||(gs=Zt.createDynamicsCompressor(),gs.threshold.value=-12,gs.knee.value=6,gs.ratio.value=12,gs.attack.value=.003,gs.release.value=.08,gs.connect(Zt.destination));let n=Zt.currentTime,s=t?18:12;for(let[r,o,l,a,c]of i){if(zo.size>=s)break;let h=Zt.createGain(),d={gain:h,windSeat:e,end:n+a};if(r==="air"){let f=Zt.createBufferSource(),u=Zt.createBiquadFilter();u.type="bandpass",u.Q.value=.72,u.frequency.setValueAtTime(o,n),u.frequency.exponentialRampToValueAtTime(l,n+a),f.buffer=gl,f.connect(u).connect(h),Object.assign(d,{source:f,filter:u})}else{let f=Zt.createOscillator();f.type=r,f.frequency.setValueAtTime(o,n),f.frequency.exponentialRampToValueAtTime(l,n+a),f.connect(h),d.source=f}h.connect(gs),h.gain.setValueAtTime(1e-4,n),h.gain.linearRampToValueAtTime(c,n+(e===void 0?.007:.023)),h.gain.exponentialRampToValueAtTime(1e-4,n+a),d.source.onended=()=>{d.source.disconnect(),d.filter?.disconnect(),h.disconnect(),zo.delete(d)},zo.add(d),d.source.start(n),d.source.stop(d.end)}}function Xh(i){let e=Zt.currentTime;for(let t of zo){if(t.windSeat!==i)continue;t.windSeat=void 0;let n=Math.min(t.end,e+.012);if(n<=e)continue;let s=t.gain.gain;s.cancelAndHoldAtTime?s.cancelAndHoldAtTime(e):s.cancelScheduledValues(e),s.linearRampToValueAtTime(0,n),t.source.stop(n)}}function Km(i){if(!xs||Zt?.state!=="running"||!Zm[i.kind])return;if(i.type==="throw"||i.type==="slash"||i.type==="cast"){Xh(i.seat);let t=i.reprisal?js.reprisalWind:Zm[i.kind][i.action];Jm(t,i.seat,i.type!=="throw");return}(i.type==="swing"||i.type==="loose"||i.type==="cross"||i.type==="feint")&&Xh(i.seat),(i.type==="drop"||i.type==="interrupt"||i.type==="parry")&&Xh(1-i.seat),i.type==="parry"&&Xh(i.seat);let e=js[i.type];if(i.type==="swing"&&(e=L2[i.kind]?.[i.action]),i.type==="loose"&&(e=i.kind==="arcanist"?js.bolt:i.heavy?js.chargedArrow:js.arrow),i.type==="hit")if(i.amount===void 0){if(Zt.currentTime-$m[i.seat]<.045)return;$m[i.seat]=Zt.currentTime,e=js.cover}else i.amount>=18&&(e=js.heavyHit);Jm(e,void 0,i.type!=="swing"&&e!==js.cover)}var ne=i=>document.getElementById(i),kr=i=>[...document.querySelectorAll(i)],hi=new URLSearchParams(location.search),Nr=hi.get("spar"),ui=Ld(hi.get("pack"),Nr),Ne=ui===ns.guild,Zh=Ne?$n.map(i=>lr.find(([e])=>i===e)):lr,od=i=>Zh.map(e=>i[lr.indexOf(e)]),bs=ui===ns.classic,{ids:Fr,colors:D2,route:xl}=ui,Jt=Fr.slice(0,2),U2=Ne&&!Nr&&hi.get("lesson")==="breaker";U2&&Jt.splice(0,2,"breaker","duelist");function ad(i){let e=Fr.indexOf(i);return'--atlas:url("./'+(e<3?ui.atlas:ui.extraAtlas)+'");--pos:'+e%3*50+"%;--color:"+D2[e]}document.body.dataset.pack=Ne?"guild":bs?"classic":"echo";document.body.style.setProperty("--atlas",'url("./'+ui.atlas+'")');document.title=ui.title+" \xB7 Arena";ne("title").textContent=ne("edition").textContent=ui.title;ne("badge").textContent=ui.badge;ne("subtitle").textContent=ui.subtitle;ne("brand").textContent=Ne?"\u804C\u4E1A\u5BF9\u51B3":bs?"\u5FCD\u8005\u5BF9\u51B3":"\u672F\u5F0F\u5BF9\u51B3";ne("seal").textContent=ui.title[1];ne("previous").textContent=ui===ns.echo?"\u950B\u5883":"\u8680\u754C";ne("previous").href=ui===ns.echo?location.pathname+"?pack=guild":location.pathname+"?pack=echo";ne("switch").href=bs?location.pathname+"?pack=guild":location.pathname+"?pack=classic";ne("switch").textContent=bs?"\u950B\u5883 \u2197":"\u98CE\u5207";ne("artsGuide").hidden=bs||Ne;ne("guildGuide").hidden=!Ne;ne("oldGuide").hidden=Ne;ne("legacyAim").hidden=Ne;Ne||(ne("aimHelp").textContent="\u540C\u5C4F\u53CC\u4EBA\u548C\u89E6\u63A7\u81EA\u52A8\u671D\u5411\u5BF9\u624B\u3002");Ne&&(ne("supply").textContent="\u6062\u590D 10 \u70B9\u751F\u547D\u3002",ne("dummy").textContent="\u6728\u6869\u91CD\u62DB");ne("classicGuide").hidden=!bs;bs?ne("map").options[3].remove():ne("map").selectedIndex=3;var Jo={jump:["breaker","arcanist","\u8DF3\u5288\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F \xB7 \u6307\u5411\u4FA7\u9762\uFF0C\u91D1\u5708\u8FC7\u534A\u6309 K"],flash:["duelist","arcanist","\u95EA\u73B0\u907F\u843D\u661F","T \u5F00\u542F\u843D\u661F\uFF0C\u91D1\u5708\u5408\u62E2\u524D\u6309\u7A7A\u683C"],parry:["duelist","duelist","\u67B6\u53CD\u63A5\u7A81\u523A","T \u5F00\u542F\u7A81\u523A\uFF0C\u770B\u89C1\u76F4\u7EBF\u6309 K"],pierce:["ranger","duelist","\u7A7F\u6797\u7BAD\u7834\u63A9\u4F53","\u7784\u51C6\u6728\u6869\u6309 Q \u7A7F\u900F\u63A9\u4F53\uFF0C\u518D\u7528 J \u5BF9\u6BD4"],flank:["shade","warden","\u7A7F\u5F71\u7834\u76FE","T \u4E3E\u76FE \xB7 \u6307\u5411\u76FE\u540E\u6309 K \xB7 \u56DE\u8EAB\u7784\u51C6\u6309 Q"],block:["warden","ranger","\u683C\u6321\u53CD\u51B2","T \u653E\u7BAD \xB7 \u9762\u5411\u5C04\u624B\u6309 K \xB7 \u6321\u4F4F\u63A5 Q"],wall:["warden","shade","\u649E\u5899\u8FFD\u51FB","\u7784\u51C6\u6728\u6869\u6309 Q \u649E\u5899\uFF0C\u89C2\u5BDF\u8FFD\u52A0\u4F24\u5BB3"]},N2={jump:"vault",flash:"evade",parry:"parry",pierce:"through",flank:"backstab",block:"reprisal",wall:"slam"},ld=0,F2={duelist:"\u5148\u9A97\u51FA\u67B6\u53CD\uFF0C\u518D\u8FDB\u653B\u3002\u5730\u9762\u6280\u548C\u65A5\u73AF\u53EF\u4EE5\u76F4\u63A5\u7834\u62DB\u3002",breaker:"\u88C2\u5730\u9501\u4F4F\u671D\u5411\u3002\u7ED5\u5230\u8EAB\u540E\uFF0C\u7559\u610F\u8DF3\u5288\u843D\u70B9\u3002",arcanist:"\u8D70\u51FA\u843D\u661F\u5708\uFF0C\u7B49\u65A5\u73AF\u4EA4\u6389\u518D\u8FD1\u8EAB\u3002",ranger:"\u7EFF\u7EBF\u4EAE\u8D77\u5C31\u6A2A\u79FB\u3002\u4E00\u5C42\u63A9\u4F53\u6321\u4E0D\u4F4F\u7A7F\u6797\u7BAD\u3002",shade:"\u7EA2\u5708\u662F\u7A7F\u5F71\u843D\u70B9\u3002\u8F6C\u8EAB\u76EF\u4F4F\u523A\u5BA2\uFF0C\u522B\u5BF9\u7740\u539F\u5730\u6325\u7A7A\u3002",warden:"\u84DD\u6247\u9762\u53EA\u80FD\u62A4\u6B63\u9762\u3002\u7ED5\u5230\u76FE\u540E\u6216\u7528\u5730\u9762\u6280\u3002"},Gt=ne("lesson");if(Ne)for(let[i,e]of Object.entries(Jo))Gt.add(new Option(e[2],i));var id=hi.get("drill"),eg=Ne&&!Nr&&Object.hasOwn(Jo,id);eg&&(Gt.value=id,Jt.splice(0,2,...Jo[id].slice(0,2)));Gt.onchange=()=>{Gt.value&&(Jt.splice(0,2,...Jo[Gt.value].slice(0,2)),ne("map").selectedIndex=3,gn=0),Ni()};var $h=()=>Gt.value==="flank"?"slash":"spell",tg=Ne&&!Nr&&["short","classic"].includes(hi.get("run")),Ie=eg?"training":tg?"trial":"solo",gn=0,Ce,At="home",qn,fn,ng=kr("[data-mode]"),sn=1,Kh=[0,0],ig=2,yi=[],jh,sd=0,Go=0,_s=0,Qs=0,_l=0,sg,Ho=1,ys=!1,er=1,dn=!1,Zn=!1,Vo=!1,_i=matchMedia("(pointer:coarse)").matches,yl=matchMedia("(prefers-reduced-motion: reduce)").matches,xn=i=>{ne("callout").textContent=i,_l=1.3},Et=qm(()=>At==="fight"||At==="ready",()=>Ie,{target:(...i)=>qn.target(...i)},xn,Ne,()=>At==="home",_i);for(let i of ne("inputMode").querySelectorAll("button"))i.onclick=()=>{if(At==="home"){if(Et.changeMovement(i.dataset.control),hi.has("control")){hi.delete("control");let e=new URL(location.href);e.searchParams.delete("control"),history.replaceState(history.state,"",e)}Ni()}};function cd(i){return Ie==="local"?od(xi[1+i]).map(Bo):Et.labels()}function rg(i){if(Et.keyboard()){if(Gt.value==="flank")return"T \u4E3E\u76FE \xB7 \u677E\u5F00\u65B9\u5411\u6309 K\uFF0C\u518D\u6309 A + L \u56DE\u8EAB\u80CC\u523A";if(Gt.value==="jump")return"T \u5F00\u542F\u843D\u661F \xB7 \u91D1\u5708\u8FC7\u534A\u6309 K \u8FD1\u8DF3"}if(_i)return i.replace(/按 T|T 开启|T 键切换|T 让/g,"\u70B9\u6728\u6869").replaceAll(" K"," \u804C\u4E1A\u6280").replaceAll(" Q"," \u91CD\u62DB").replaceAll(" J"," \u666E\u653B").replaceAll("\u7A7A\u683C","\u95EA\u73B0");let[e,t,n]=Et.labels();return i.replace(/ [KQJ]/g,s=>" "+{K:t,Q:n,J:e}[s[1]])}function og(){return Et.clickMove()?"\u53F3\u952E\u79FB\u52A8 \xB7 S \u505C\u6B65 \xB7 \u5DE6\u952E\u666E\u653B \xB7 Q \u804C\u4E1A\u6280 \xB7 E \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0":"WASD \u516B\u5411 \xB7 J \u666E\u653B \xB7 K \u804C\u4E1A\u6280 \xB7 L \u91CD\u62DB \xB7 \u7A7A\u683C\u95EA\u73B0"}var ag=kr(".cutin");function O2(i){let e=ag[i.seat];e.style=ad(i.kind),e.querySelector("b").textContent=Kt[i.kind].ult,e.getAnimations().forEach(t=>t.cancel()),e.animate([{opacity:0,transform:yl?"none":"translateY(-25%)"},{opacity:1,transform:"none",offset:.13},{opacity:1,offset:.68},{opacity:0,transform:yl?"none":"translateY(-10%)"}],{duration:840,easing:"ease-out"})}var Dn=()=>Jt.map(i=>Kt[i].name),k2=Ne?n0():null,Ms=!1,an=null,vs=null,tr=.5,Li=ne("preview"),Yh=null,qo=0;ne("skillBook").hidden=!Ne;function hd(i="spell"){let e=At==="home"?gn:0;k2.open(Jt[e],i,cd(e))}ne("skillBook").onclick=()=>hd();ne("description").onclick=i=>{let e=i.target.closest("[data-skill]");e&&hd(e.dataset.skill)};var B2=["rush","kite","counter","kite","balanced","counter"],ud=ne("path");tg&&(ud.value=hi.get("run"));var Lr=()=>Ne&&Ie==="trial"&&ud.value==="short",_n,Wo=()=>_n?.stages[sn-1],jm=()=>Wo()?.map??[0,1,2,3,1,3][sn-1],lg=()=>Wo()?.style??(Lr()?"balanced":B2[sn-1]),cg=()=>_n.earned.map(i=>Vr[i].name).join(" \xB7 ");ud.onchange=Ni;var nr=[ne("blueBot"),ne("redBot")];for(let[i,e]of nr.entries()){for(let[t,n]of Object.entries(Ks))e.add(new Option((i?"\u8D64 \xB7 ":"\u9752 \xB7 ")+n.name,t));e.onchange=Ni}nr[0].value="rush";var Dr,Yo=ne("blueLevel"),Yn=ne("level");if(Ne){Yn.replaceChildren();for(let t of Il)Yo.add(new Option("\u9752 \xB7 "+Qn[t].name,t)),Yn.add(new Option(Qn[t].name,t));Yo.value="1";let i=hi.get("level"),e=hi.get("tier");Nr?Yn.value="1":(Yn.value=la,/^[1-6]$/.test(i)?Yn.value=Il[Number(i)-1]:/^[012]$/.test(e)&&(Yn.value=e))}var hg=()=>[Number(Yo.value),Number(Yn.value)],Zo=!1;for(let i of[Yo,Yn])i.onchange=()=>{Zo=!1,Ni()};if(Nr){let[i,e,t,n,s,r]=Nr.split(",");if(Object.hasOwn(Ks,i)&&Object.hasOwn(Ks,e)&&Fr.includes(t)&&Fr.includes(n)&&/^[0-3]$/.test(s)&&Number(s)<ne("map").options.length&&/^\d{1,10}$/.test(r)&&Number(r)<=4294967295){Ie="watch",Jt[0]=t,Jt[1]=n,nr[0].value=i,nr[1].value=e,ne("map").selectedIndex=Number(s),ne("format").selectedIndex=0,Dr=Number(r);let o=hi.get("tiers");Ne&&/^[0-5],[0-5]$/.test(o)?[Yo.value,Yn.value]=o.split(","):Ne&&(Zo=!0)}}var Xo=i=>Ie==="watch"?Ks[nr[i].value].name:i?Ie==="training"?"\u6728\u6869":Ie==="solo"?Ks[nr[1].value].name:Ie==="trial"?Ks[lg()].name:"P2":"P1",ug=()=>Kh.join(" \u2236 "),fg=kr(".keys"),rd=kr(".fighter"),Ui=ne("panel"),dg=[["\u5355\u4EBA","WASD"],["\u53CC\u4EBA \xB7 \u9752","WASD"],["\u53CC\u4EBA \xB7 \u8D64","\u65B9\u5411\u952E"]];ne("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u8FDC / \u8FD1 / \u53CD</b><b>\u95EA\u6B65</b><b>\u672F / \u5965\u4E49 / \u7279\u6280</b></div>'+dg.map(([i,e],t)=>'<div class="line"><small>'+i+" "+e+"</small><b>"+xi[t].slice(0,3).join(" ")+"</b><b>"+Bo(xi[t][3])+"</b><b>"+xi[t].slice(4).join(" ")+"</b></div>").join("")+"<p>\u5355\u4EBA\u8FD8\u53EF\u7528\u5DE6\u952E\u8FDC\u653B\u3001\u53F3\u952E\u8FD1\u6218\u3001\u5DE6 Shift \u5F39\u53CD\u3002</p>";Ne&&(ne("bindings").innerHTML='<div class="line"><b>\u79FB\u52A8</b><b>\u666E\u653B / \u804C\u4E1A\u6280</b><b>\u91CD\u62DB</b><b>\u95EA\u73B0</b></div>'+dg.map(([i,e],t)=>{let[n,s,r,o]=t===0?Wh.wasd:od(xi[t]).map(Bo);return'<div class="line"><small>'+i+" "+e+"</small><b>"+n+" / "+s+"</b><b>"+r+"</b><b>"+o+"</b></div>"}).join("")+'<div class="line"><small>\u5355\u4EBA \u53F3\u952E\u79FB\u52A8</small><b>\u5DE6\u952E / Q</b><b>E</b><b>\u7A7A\u683C</b></div><p>WASD \u7EAF\u952E\u76D8\u6A21\u5F0F\u4E0B\uFF0C\u4E24\u952E\u7EC4\u5408\u8D70\u659C\u7EBF\u3002\u505C\u6B65\u4FDD\u7559\u671D\u5411\uFF0C\u6309\u4F4F J \u8FDE\u7EED\u666E\u653B\u3002\u8DF3\u5288\u3001\u7A7F\u5F71\u3001\u843D\u661F\u6309\u4F4F\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002\u53F3\u952E\u70B9\u5730\u6A21\u5F0F\u7528\u9F20\u6807\u7784\u51C6\uFF0C\u53F3\u952E\u6539\u8DEF\uFF0CS \u505C\u6B65\uFF0C\u6309\u4F4F\u5DE6\u952E\u8FDE\u7EED\u666E\u653B\u3002</p>');for(let i of Fr){let e=document.createElement("button");e.className="card",e.style=ad(i),e.innerHTML="<em></em><strong>"+Kt[i].name+"</strong><small>"+Kt[i].title+"</small>",e.onclick=()=>{Gt.value="",Jt[gn]=i,Ni(),Pr("tap")},ne("cards").append(e)}function Ni(){ng.forEach(r=>r.ariaPressed=String(r.dataset.mode===Ie)),ne("difficulty").hidden=!["solo","watch"].includes(Ie);let i=Ne&&Ie==="watch";Yo.hidden=!i,ne("difficulty").querySelector("label").textContent=i?"\u6863\u4F4D":"\u5BF9\u624B";let e=Qn[Yn.value],t=Ne&&Ie==="solo"&&!!e.warning;if(Ne)for(let r of Yn.options)r.textContent=(i?"\u8D64 \xB7 ":"")+Qn[r.value].name+(!i&&Number(r.value)===la?" \xB7 \u966A\u7EC3":"");i||(Zo=!1),ne("profiles").hidden=ne("difficulty").hidden,ne("blueBot").hidden=Ie!=="watch",ne("mentor").hidden=!Ne||Ie!=="solo",ne("inputMode").hidden=!Ne||_i||Ie==="watch"||Ie==="local";for(let r of ne("inputMode").querySelectorAll("button"))r.ariaPressed=String(r.dataset.control==="point"===Et.clickMove());let n=Ie==="trial";ne("format").parentElement.hidden=n||Ie==="training",Gt.parentElement.hidden=!Ne||Ie!=="training",ne("map").parentElement.hidden=n||Ie==="training"&&!!Gt.value,Ne&&(ne("dummy").textContent=$h()==="slash"?"\u6728\u6869\u4E3E\u76FE":"\u6728\u6869\u91CD\u62DB"),ne("pathOption").hidden=!Ne||!n,ne("itinerary").hidden=!Lr(),Lr()&&(ne("itinerary").innerHTML="<span>01\u3000\u5251\u58EB</span><span>02\u3000\u8FDC\u7A0B</span><span>03\u3000\u5B88\u5173</span>"),ne("p2").disabled=n,n&&(gn=0,Jt[1]=xl[0],Gt.value="");for(let r=0;r<2;r++){let o=ne("p"+(r+1));o.ariaPressed=String(gn===r),o.textContent=(gn===r?"\u25C6  ":"")+Xo(r)+"  /  "+Dn()[r],o.onclick=()=>{gn=r,Ni()}}kr(".card").forEach((r,o)=>{r.ariaPressed=String(Fr[o]===Jt[gn]),r.querySelector("em").textContent=[0,1].filter(l=>Jt[l]===Fr[o]).map(Xo).join(" \xB7 ")});let s=Kt[Jt[gn]];if(Ne){let r=cd(gn);ne("description").innerHTML="<b>"+$n.map((o,l)=>'<button data-skill="'+o+'"><kbd>'+Bo(r[l])+"</kbd> "+s.skills[o].name+"</button>").join("")+'<button data-skill="spell" class="open-moves">\u770B\u8303\u56F4\u4E0E\u65F6\u673A \u2197</button></b><p>'+(Et.keyboard()&&["breaker","shade","arcanist"].includes(Jt[gn])?"\u6309\u65B9\u5411\u653E\u8FDC\uFF0C\u677E\u5F00\u653E\u8FD1\u3002":"")+s.hint+'</p><span id="matchtip">\u5BF9\u9635 '+Kt[Jt[1-gn]].name+"\u3000"+(Lr()?"\u6BCF\u5173\u6EE1\u8840\uFF0C\u80DC\u540E\u9009\u4E00\u679A\u7B26\u5370\u3002\u5931\u8D25\u53EF\u91CD\u8BD5\u672C\u5173\u3002":t&&!gn?["\u5148\u8EB2\u5F00\u865A\u7EBF\u8303\u56F4\u3002\u5BF9\u624B\u6536\u62DB\u540E\u4F1A\u505C\u987F 1 \u79D2\u3002","\u9884\u8B66\u7F29\u77ED\uFF0C\u7559\u610F\u5BF9\u65B9\u6536\u62DB\u540E\u7684\u8D70\u4F4D\u3002","\u5BF9\u624B\u4F1A\u4FA7\u79FB\u548C\u4F7F\u7528\u804C\u4E1A\u6280\u3002\u770B\u5230\u9632\u5FA1\u518D\u6362\u62DB\u3002"][Number(Yn.value)-la]:F2[Jt[1-gn]])+"</span>"}else ne("description").innerHTML="<b>"+(Ie==="local"?xi[1+gn][4]:"Q")+"\u3000"+s.spell+"\u3000\u3000 "+(Ie==="local"?xi[1+gn][5]:"E")+"\u3000"+s.ult+(s.weapon?"\u3000\u3000 "+(Ie==="local"?xi[1+gn][6]:"F")+"\u3000"+s.weapon.recall:"")+"</b><p>"+(s.weapon?"<span>"+s.weapon.fire+" \xB7 "+s.melee+"\u3000"+s.tactic+"</span>":"")+s.hint+" "+s.finish+"</p>";if(ne("home").inert=!1,ne("start").disabled=!1,ne("start").textContent={trial:Lr()?"\u5F00\u59CB\u4E09\u5173\u8BD5\u70BC":Ne?"\u6311\u6218\u516D\u804C\u4E1A":"\u6311\u6218\u4E09\u5EA7\u5EAD\u9662",training:"\u8FDB\u5165\u7EC3\u4E60",solo:"\u5F00\u59CB\u5BF9\u51B3",local:"\u53CC\u4EBA\u5F00\u6218",watch:"\u5F00\u59CB\u89C2\u6218"}[Ie]+"\u3000 \u2192",ne("hint").textContent=n?Ne?Lr()?"Level 1 \u2192 2 \u2192 3\u3000\xB7\u3000\u7B26\u5370\u4EC5\u672C\u8F6E\u6709\u6548":"\u516D\u573A\u63A5\u529B\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":xl.map(r=>Kt[r].name).join(" \u2192 ")+"\u3000\xB7\u3000\u6BCF\u5173\u6EE1\u8840\uFF0C\u8D25\u5317\u91CD\u6765":Ie==="training"?"\u968F\u65F6\u6309 T \u5207\u6362\u6728\u6869\u6295\u63B7\u6A21\u5F0F":"\u70B9\u51FB\u5E2D\u4F4D\uFF0C\u518D\u9009\u4E0B\u65B9\u89D2\u8272\u3000\xB7\u3000\u6BCF\u5C40 60 \u79D2",Ie==="solo"&&(ne("hint").textContent=Ks[nr[1].value].tip),Ie==="watch"&&(ne("hint").textContent=Dr==null?"\u9009\u62E9\u4E24\u5E2D\u6253\u6CD5\uFF0C\u53EF\u81EA\u7531\u642D\u914D\u89D2\u8272\u3002":"\u590D\u73B0\u573A\u6B21 \xB7 \u79CD\u5B50 "+Dr+" \xB7 \u9996\u5C40\u751F\u6548"),ne("hint").hidden=Ne&&Ie==="solo",Ne&&Ie==="training"&&(ne("hint").textContent=Jt[1]==="arcanist"?Jt[0]==="breaker"?"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u6DA8\u5230\u4E00\u534A\u6309 K \u8DF3\u5288":"T \u5F00\u542F\u843D\u661F\u3000\xB7\u3000\u91D1\u5708\u95ED\u5408\u524D\u6309\u7A7A\u683C\u95EA\u73B0":Jt[1]==="duelist"&&Jt[0]==="duelist"?"T \u5F00\u542F\u7A81\u523A\u3000\xB7\u3000\u770B\u89C1\u76F4\u7EBF\u6309 K \u67B6\u53CD":"T \u8BA9\u5BF9\u624B\u5FAA\u73AF\u91CD\u62DB\u3000\xB7\u3000R \u91CD\u7F6E"),Ne&&Ie==="training"&&Gt.value&&(ne("hint").textContent=Jo[Gt.value][3]),i){let r=hg().map(o=>Qn[o].name);ne("hint").textContent=Zo?"\u65E7\u89C2\u6218\u94FE\u63A5 \xB7 \u6539\u52A8\u6863\u4F4D\u53EF\u5207\u6362\u65B0 Bot":r.join(" \u5BF9 ")+(Dr==null?"\u3000\xB7\u3000\u540C\u6863\u5171\u7528\u51B3\u7B56\u9884\u7B97":"\u3000\xB7\u3000\u79CD\u5B50 "+Dr)}Ne&&Ie==="training"&&(ne("hint").textContent=rg(ne("hint").textContent)),document.body.dataset.keyboard=String(Et.keyboard()),ne("helpText").textContent=Ie==="local"?"\u9752\u5E2D WASD\u3000/\u3000\u8D64\u5E2D \u65B9\u5411\u952E\u3000\xB7\u3000\u5404\u81EA\u6309\u65B9\u5411\u7784\u51C6":_i?"\u6A2A\u5C4F\u6E38\u73A9\u3000\xB7\u3000\u5DE6\u4FA7\u79FB\u52A8\uFF0C\u53F3\u4FA7\u51FA\u62DB":Ne?(Et.keyboard()?"1\u20136 \u9009\u89D2 \xB7 Enter \u5F00\u6218\u3000 /\u3000 ":"")+og():"WASD \u79FB\u52A8\u3000 \xB7\u3000 \u5DE6\u952E\u8FDC\u653B\u3000 \xB7\u3000 \u53F3\u952E\u8FD1\u6218\u3000 \xB7\u3000 \u7A7A\u683C\u95EA\u6B65"}ng.forEach(i=>i.onclick=()=>{Ie=i.dataset.mode,sn=1,Ni(),Pr("tap")});function pg(){let i=Ie==="local";if(ne("drill").hidden=Ie!=="training",ne("trainingBar").hidden=!(Ms||an),ne("assistName").textContent=an?"\u53D7\u51FB\u91CD\u7EC3":"\u5927\u5251\u58EB\u5E26\u7EC3",ne("assistPace").textContent=tr+"\xD7",ne("exitRetry").hidden=!an,ne("equipped").hidden=!_n?.earned.length,ne("equipped").textContent=_n?cg():"",ne("aimMode").hidden=!Ne||Ie==="local"||Ie==="watch"||_i,Di(ne("aimMode"),Et.aimMode()),Yh=null,qo=0,Li.hidden=!Ne||Ie!=="training",!Li.hidden){let e={jump:"slash",flash:"dash",parry:"slash",wall:"spell",pierce:"spell",flank:"slash",block:"slash"};Li.replaceChildren(new Option("\u4E0D\u9884\u89C8",""),...$n.map(t=>new Option("\u9884\u89C8 \xB7 "+ze(Ce.actors[0],t).name,t))),Li.value=e[Gt.value]??"spell"}ne("pace").textContent=Ho+"\xD7",ne("dummy").ariaPressed=String(ys),ne("stick").hidden=!_i||i||Ie==="watch";for(let e=0;e<2;e++){let t=Ce.actors[e],n=Kt[t.kind];if(rd[e].innerHTML='<i class="portrait" style="'+ad(t.kind)+'"></i><div><b>'+Xo(e)+(fn.levels&&(Ie==="watch"||["solo","trial"].includes(Ie)&&e)?" \xB7 "+Qn[fn.levels[e]].name:"")+"\u3000"+n.name+'</b><output></output><div class="hp"><div class="fill"></div></div><div class="power"><div class="fill"></div></div></div>',Ne){let o=document.createElement("div");o.className="phase-meter",o.innerHTML="<i></i><strong></strong><span></span>",rd[e].lastElementChild.append(o)}let s=fg[e];s.hidden=_i&&e===1&&!i&&Ie!=="watch",s.replaceChildren();let r=od(xi[i?e+1:0]);for(let[o,[l,a]]of Zh.entries()){let c=document.createElement("button");c.className="key";let h={spell:n.spell,ult:n.ult,slash:n.melee,fire:n.weapon?.fire,recall:n.weapon?.recall};c.innerHTML="<b></b>"+(n.skills?.[l].name??h[l]??a),c.cap=n.skills?.[l]?.cooldown/50||({fire:n.weapon?.period,slash:n.weapon?.cycle,recall:n.weapon?.reload}[l]??(Zh[o][2]||n.cd)),c.dataset.label=Ie==="watch"||e&&!i?"\xB7":_i&&!i?"\u25C6":Ne?cd(e)[o]:Bo(r[o]),Ne&&(c.dataset.skill=l),Ne&&!e&&!i&&!Et.keyboard()&&Ie!=="watch"&&(c.onpointerenter=d=>{d.pointerType==="mouse"&&(Yh=l)},c.onpointerleave=()=>{Yh=null}),Et.keyboard()?(c.tabIndex=-1,c.style.pointerEvents="none"):Ie!=="watch"&&(!e||i)?Et.connect(c,r[o]):c.style.pointerEvents="none",s.append(c)}}ne("round").textContent=Ie==="training"?"\u7EC3\u4E60":Ie==="trial"?"\u7B2C "+sn+" / "+(_n?.stages.length??xl.length)+" \u5173":Wr[Ce.variant]+"\u3000"+ug()}function Di(i,e){i.textContent!==String(e)&&(i.textContent=e)}function fd(){return dn?yi[Ce.tick-1]:Ur}function z2(i,e){let t=i.querySelector(".phase-meter"),n=fd()?.[e.seat],s=Qn[fn.levels?.[e.seat]],r=s0(e);if(!r&&n?.prepare){let o=n.strikeTick-Ce.tick+1;r={label:"\u51C6\u5907 \xB7 "+ze(e,n.prepare).name,state:"wind",fraction:1-o/s.warning,time:(o*qt).toFixed(2)+"s"}}if(!r&&n?.restUntil>=Ce.tick){let o=n.restUntil-Ce.tick+1;r={label:s.technique||n.x||n.z?"\u8C03\u6574":"\u505C\u987F",state:"chain",fraction:Math.min(1,o/s.pause),time:(o*qt).toFixed(2)+"s"}}t.hidden=!r,r&&(t.dataset.phase=r.state,t.firstChild.style.transform="scaleX("+r.fraction+")",Di(t.children[1],r.label),Di(t.lastChild,r.time))}function V2(){let i=ne("readout");if(!Ne||dn||At!=="fight"||Ie==="local"||Ie==="watch"){i.hidden=!0;return}if(Ie==="training"){let l=ys&&!qo?Kd(Ce,Gt.value,_i,Et.labels()):"";ne("coach").hidden=!l,l&&Di(ne("coach"),l)}else ne("coach").hidden=!0;let e;if((Ie==="solo"||_n)&&fn.level===la&&!Ms&&!an){let l=fd()?.[1],a=l?.prepare?"\u907F\u5F00\u865A\u7EBF\u8303\u56F4":l?.restUntil>=Ce.tick&&!Ce.actors[1].action&&!Ce.shots.some(c=>c.seat===1)?_i?"\u5BF9\u624B\u505C\u987F \xB7 \u9760\u8FD1\u540E\u70B9\u666E\u653B":"\u5BF9\u624B\u505C\u987F \xB7 \u5BF9\u51C6\u540E\u6309\u4F4F "+Et.labels()[0]:"";ne("coach").hidden=!a,a&&Di(ne("coach"),a)}if(Ms||an){let l=_i?["\u6A2A\u626B","\u8DF3\u5288","\u88C2\u5730","\u95EA\u73B0"]:Et.labels();e=Gd(Ce,Et.aim(Ce,0),l,Et.clickMove());let a=e?.text??(an?vs.tip:"");ne("coach").hidden=!a,a&&Di(ne("coach"),a)}let t=Yh||e?.key||Ie==="training"&&Li.value,n=Ce.actors[0];if(!t||n.action||n.dash||n.stun){i.hidden=!0;return}let s=ha(Ce,n,t,Et.aim(Ce,0)),r=s.m,o=["guard","shield","flash"].includes(r.shape)?"\u5373\u65F6":(r.wind*qt).toFixed(2)+"s "+(r.shape==="bolt"?"\u51FA\u624B":"\u751F\u6548");return i.hidden=!!e,Di(i,r.name+"\u3000"+o+"\u3000\xB7\u3000"+s.note),s}function vl(){dn&&(Di(ne("frameTime"),(Ce.tick*qt).toFixed(2)+"s"),ne("frameBack").disabled=Ce.tick===0,ne("frameNext").disabled=Ce.tick===yi.length),Ie==="training"&&Di(ne("record"),Ne?Gt.value?"\u62C6\u62DB\u6210\u529F "+ld+" \u6B21":"\u6210\u529F\u53CD\u5236 "+(Ce.actors[0].stats.counters??0)+" \u6B21":"\u6210\u529F\u5F39\u53CD "+Ce.actors[0].stats.parry+" \u6B21"),Di(ne("timer").querySelector("strong"),Ie==="training"?"\u221E":Math.max(0,Math.ceil(au-Ce.tick*qt)));for(let i=0;i<2;i++){let e=Ce.actors[i],t=rd[i];Ne&&z2(t,e),Di(t.querySelector("output"),e.hp+" / "+e.maxHp);let n=e.hp*100/e.maxHp+"%";t.querySelector(".hp .fill").style.width=n,t.querySelector(".hp").style.setProperty("--hp",n),t.querySelector(".power .fill").style.width=(Ne?100*(1-e.cd.dash*50/ze(e,"dash").cooldown):e.energy)+"%",Zh.forEach(([s],r)=>{let o=fg[i].children[r],l=s==="ult",a=s==="recall"&&cu(Ce,e);if(Ne){let f=!dn&&Et.queued(i,s);o.classList.toggle("buffered",f),f?o.dataset.feedback=e.cd[s]>.18?"\u51B7\u5374\u4E2D":"\u5F85\u63A5":delete o.dataset.feedback,o.classList.toggle("casting",s===e.action?.key&&e.action.age<e.action.wind||s==="dash"&&e.dash>0),o.classList.toggle("previewing",!i&&Ie==="training"&&Li.value===s)}let c=o.cap,h=e.cd[s],d=l&&e.energy<100?Math.floor(e.energy)+"%":h>0?(Math.ceil(h*10)/10).toFixed(1):s==="recall"&&e.kind==="forge"&&!a?(e.heat??0)+"/2":o.dataset.label;o.firstChild.textContent!==d&&(o.firstChild.textContent=d),o.style.setProperty("--wait",(l?100-e.energy:h/c*100)+"%"),o.classList.toggle("dim",h>0||s==="recall"&&!a),o.classList.toggle("lit",Ne&&Kn(e)===s||l&&e.energy>=100||s==="recall"&&a>0&&!h)})}}function $o(i){ne("announce").hidden=!i,ne("announce").textContent=i}function es(i){Et.clear();for(let e of ag)e.getAnimations().forEach(t=>t.cancel());At=i,Go=0,_s=0,$o(""),ne("callout").textContent="",ne("coach").hidden=ne("readout").hidden=!0,_l=0,qo=0}function Ml(){_n=null,sn=1,an=null,Ms=!1,Ui.close(),es("home"),ne("hud").hidden=!0,ne("home").hidden=!1,ne("error").hidden=!0,dn=!1,Ni()}function G2(i){console.error(i),Ml(),ne("error").hidden=!1,ne("error").textContent="\u65E0\u6CD5\u8F7D\u5165\u6218\u573A\u3002\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u7684 WebGL 2 \u652F\u6301\uFF0C\u5237\u65B0\u540E\u91CD\u8BD5\u3002"}async function Qi(i=!0){if(an=null,vs=null,At!=="opening"){ne("home").inert=!0,Ui.close(),es("opening"),ne("replayBar").hidden=!0,ne("start").disabled=!0,ne("start").textContent="\u51C6\u5907\u6218\u573A\u2026",i&&(sn=1,Kh=[0,0],ig=Ms?1:ne("format").selectedIndex+1,ys=!1,ld=0);try{let e=Ie==="trial";if(i&&(_n=Lr()?Ad(crypto.getRandomValues(new Uint32Array(1))[0]):null),e&&(Jt[1]=Wo()?.foe??xl[sn-1]),fn=await Xd({mode:Ie,seed:Ie==="watch"?Dr:void 0,levels:Ne&&Ie==="watch"&&!Zo?hg():void 0,kinds:Jt,variant:e?jm():Ie==="training"&&Gt.value?3:ne("map").selectedIndex,level:e?_n?Il[sn-1]:Math.min(2,sn-1):Ne?Number(Yn.value):Yn.selectedIndex}),Ne&&Ie!=="watch"&&(fn.levels=[fn.level,fn.level]),Ur.fill(null),Ie==="watch"&&(Dr=void 0,Zo=!1),fn.styles=e?["balanced",lg()]:nr.map(t=>t.value),Ce=fn.state,_n&&Cd(Ce.actors[0],_n),!bs&&Ie==="training"){let t=Ne?1.25:Jt[0]==="forge"?2.15:4.4;Ce.actors.forEach((n,s)=>{n.x=s?t:-t,n.z=Ce.variant===1||Ce.variant===3?2:0}),(Gt.value==="pierce"||Gt.value==="block")&&Ce.actors.forEach((n,s)=>{n.x=(s?1:-1)*(Gt.value==="pierce"?3.6:2.55),n.z=Gt.value==="pierce"?0:2}),Gt.value==="wall"&&Ce.actors.forEach((n,s)=>{n.x=s?11.3:7.6,n.z=0}),Ce.actors[0].energy=100}qn||(qn=Gm(ne("world"),ne("overlay"))),ne("home").hidden=!0,ne("hud").hidden=!1,ne("commands").hidden=!1,ne("replayBar").hidden=!0,qn.setQuality(sg),qn.resize(),qn.setup(Ce),pg(),vl(),qn.draw(Ce,0,null),jh=structuredClone(Ce),yi=[],sd=performance.now(),dn=!1,es("ready"),Qs=1.45,$o(Ms?"\u534A\u901F\u5E26\u7EC3":Ie==="training"?"\u8BD5\u3000\u62DB":e?"\u7B2C "+sn+" \u5173 \xB7 "+Wr[jm()]:"\u7B2C "+sn+" \u5C40"),Pr("start")}catch(e){G2(e)}}}ne("mentor").onclick=()=>{Jt.splice(0,2,"breaker","duelist"),gn=0,Ni(),Ms=!0,tr=.5,qh(xs),Qi()};ne("assistPace").onclick=()=>{tr=tr===1?.5:1,ne("assistPace").textContent=tr+"\xD7"};ne("exitRetry").onclick=()=>gg();ne("start").onclick=()=>{Ms=!1,tr=1,qh(xs),Qi()};ne("guide").onclick=()=>ne("book").showModal();kr(".close,.closeBook").forEach(i=>i.onclick=()=>ne("book").close());var mg=a0(i=>{sg=i,qn?.setQuality(i),ne("quality").textContent="\u753B\u8D28 \xB7 "+{high:"\u9AD8",medium:"\u5747\u8861",low:"\u8F7B\u91CF"}[i.tier]});ne("quality").onclick=()=>mg.open();ne("sound").onclick=()=>{qh(!xs),ne("sound").textContent=xs?"\u97F3\u6548 \u5F00":"\u97F3\u6548 \u5173",Pr("tap")};ne("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ne("hint").textContent="\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F"}};function Qh(i,e,t,n){Ui.classList.remove("run-result"),ne("tag").textContent=i,ne("heading").textContent=e,ne("summary").innerHTML=t,ne("actions").replaceChildren(...n.map(([s,r],o)=>{let l=document.createElement("button");return l.textContent=s,o||(l.className="primary"),l.onclick=r,l})),Ui.showModal()}var nd;function Or(){if(At==="pause"){Ui.close(),es(nd);return}["ready","fight"].includes(At)&&(nd=At,es("pause"),Qh(Wr[Ce.variant]+"\u3000/\u3000\u7B2C "+sn+" \u5C40","\u6682\u65F6\u505C\u624B",_n?"<p>\u91CD\u8BD5\u4FDD\u7559\u7B26\u5370\uFF0C\u8FD4\u56DE\u9009\u89D2\u7ED3\u675F\u672C\u8F6E\u3002</p>"+_n.earned.map(i=>"<p>"+Vr[i].name+"\u3000"+Vr[i].effect+"</p>").join(""):"<p>\u6062\u590D\u540E\u4ECE\u5F53\u524D\u5E27\u7EE7\u7EED\u3002\u66F4\u6362\u89D2\u8272\u4F1A\u91CD\u7F6E\u672C\u573A\u6BD4\u5206\u3002</p>",[["\u7EE7\u7EED\u5BF9\u51B3",Or],["\u753B\u8D28\u8BBE\u7F6E",()=>mg.open()],...Ne?[["\u62DB\u5F0F\u56FE\u9274",()=>hd(Li.hidden?"spell":Li.value||"spell")]]:[],["\u64CD\u4F5C\u6307\u5357",()=>ne("book").showModal()],[xs?"\u5173\u95ED\u97F3\u6548":"\u6253\u5F00\u97F3\u6548",()=>{ne("sound").click(),Ui.close(),At=nd,Or()}],an?["\u91CD\u8BD5\u7247\u6BB5",()=>dd()]:_n?["\u91CD\u8BD5\u672C\u5173",()=>Qi(!1)]:["\u91CD\u65B0\u5F00\u59CB",()=>Qi()],["\u8FD4\u56DE\u9009\u89D2",Ml]]))}ne("pause").onclick=Or;Ui.oncancel=i=>{i.preventDefault(),At==="pause"&&Or()};function dd(){Ui.close(),an=Wd(jh,yi,vs),Ce=an.state,an.damage=Ce.actors[1].stats.damage,Ur[1]=an.bot,tr=.5,dn=!1,Zn=!1,ne("commands").hidden=!1,ne("replayBar").hidden=!0,qn.resetEffects(),pg(),vl(),es("ready"),Qs=1.2,$o("\u8BD5\u4E00\u6B21")}function gg(){an=null,Ui.close(),Ko(yi.length),pd()}function H2(){let i=Ce.result?.winner===1?"\u518D\u8BD5\u4E00\u6B21":"\u7247\u6BB5\u5B8C\u6210";es("score"),Qh("\u53D7\u51FB\u91CD\u7EC3\u3000/\u3000\u4E0D\u8BA1\u5165\u6BD4\u5206",i,"<p>\u8FD9\u6B21\u627F\u53D7 "+(Ce.actors[1].stats.damage-an.damage)+" \u70B9\u4F24\u5BB3\u3002\u539F\u5C40\u6BD4\u5206\u4E0E\u56DE\u653E\u5DF2\u4FDD\u7559\u3002</p>",[["\u518D\u7EC3\u4E00\u6B21",dd],["\u8FD4\u56DE\u539F\u5C40\u7ED3\u7B97",gg],["\u8FD4\u56DE\u9009\u89D2",Ml]])}function W2(i){let e=i===0,t=_n.stages[sn],n=e&&t,s=n?"\u9009\u4E00\u679A\u7B26\u5370\uFF0C\u5E26\u5165\u4E0B\u5173":e?"\u8BD5\u70BC\u901A\u5173":i===null?"\u5E73\u5C40":"\u60DC\u8D25 \xB7 \u518D\u8BD5\u672C\u5173",r=n?"\u4E0B\u5173\u3000"+Wr[t.map]+"\u3000/\u3000"+Kt[t.foe].name+" \xB7 Level "+(sn+1):e?Dn()[0]+"\u3000\xB7\u3000"+cg():"\u6EE1\u8840\u91CD\u8BD5\uFF0C\u4FDD\u7559\u672C\u8F6E\u7B26\u5370",o=n?Wo().choices.map(l=>[Vr[l].name,()=>{_n=Ed(_n,sn-1,l),sn++,Qi(!1)}]):[e?["\u518D\u95EF\u4E00\u8F6E",()=>Qi()]:["\u91CD\u8BD5\u672C\u5173",()=>Qi(!1)]];if(Qh("\u4E09\u5173\u8BD5\u70BC\u3000/\u3000"+sn+" \xB7 "+Kt[Wo().foe].name+"\u3000/\u3000"+(e?"\u80DC":"\u672A\u901A\u8FC7"),s,"<p>"+r+"</p>",[...o,["\u51B3\u80DC\u6162\u653E",()=>Jh(!0)],["\u56DE\u770B\u672C\u5C40",()=>Jh(!1)],["\u8FD4\u56DE\u9009\u89D2",Ml]]),Ui.classList.add("run-result"),n)for(let[l,a]of Wo().choices.entries()){let c=ne("actions").children[l];c.className="charm";let h=document.createElement("span");h.textContent=Vr[a].effect,c.append(h)}}function pd(){es("score");let i=Ce.result.winner;if(_n)return W2(i);let e=Ie==="trial";Vo=e?i===1||i===0&&sn===xl.length:i!==null&&Kh[i]>=ig;let t=i===null?"\u5E73\u5C40":e?i===1?"\u95EF\u5173\u5931\u8D25":Vo?Ne?"\u516D\u5173\u5236\u9738":"\u4E09\u5173\u5236\u9738":"\u901A\u8FC7\u7B2C "+sn+" \u5173":Xo(i)+" "+Dn()[i]+(Vo?" \xB7 \u80DC\u51FA":" \xB7 \u62FF\u4E0B\u4E00\u5C40"),n=(s,r)=>'<div class="line"><span>'+r(Ce.actors[0])+"</span><b>"+s+"</b><span>"+r(Ce.actors[1])+"</span></div>";Qh(Dn()[0]+"\u3000"+ug()+"\u3000"+Dn()[1]+"\u3000 /\u3000"+(Ce.result.reason==="ko"?"\u51FB\u5012":"\u65F6\u95F4\u5230"),t,n("\u5269\u4F59\u751F\u547D",s=>s.hp)+n("\u4F24\u5BB3",s=>s.stats.damage)+n(Ne?"\u53CD\u5236":"\u5F39\u53CD",s=>Ne?s.stats.counters??0:s.stats.parry)+n(Ne?"\u91CD\u62DB":"\u5FCD\u672F",s=>s.stats.cast)+(vs?'<p class="lesson-result">\u6700\u540E\u53D7\u51FB \xB7 '+vs.damage+" \u70B9\u3000"+vs.tip+"</p>":"")+(Ie==="watch"?'<p class="seed">\u79CD\u5B50 '+Ce.seed+"\u3000\xB7\u3000"+Xo(0)+" \u5BF9 "+Xo(1)+(fn.levels?"\u3000"+fn.levels.map(s=>Qn[s].name).join(" / "):"")+"</p>":""),[[Vo?"\u518D\u6765\u4E00\u573A":e?i===null?"\u91CD\u8BD5\u672C\u5173":"\u8FDB\u5165\u4E0B\u4E00\u5173":"\u4E0B\u4E00\u5C40",()=>{!Vo&&(!e||i!==null)&&sn++,Qi(Vo)}],...vs?[["\u56DE\u5230\u53D7\u51FB\u524D\u91CD\u7EC3",dd]]:[],["\u51B3\u80DC\u6162\u653E",()=>Jh(!0)],["\u56DE\u770B\u672C\u5C40",()=>Jh(!1)],["\u8FD4\u56DE\u9009\u89D2",Ml]])}function Jh(i){ne("trainingBar").hidden=!0,Ui.close(),es("replay"),dn=!0,ne("aimMode").hidden=!0,Zn=!1,er=1,ne("commands").hidden=!0,ne("stick").hidden=!0,ne("replayBar").hidden=!1;for(let e of["frameBack","frameNext","frameTime"])ne(e).hidden=!Ne;ne("seek").max=yi.length,i&&(er=.5),ne("rate").textContent=er+"\xD7",ne("play").textContent="\u6682\u505C",Ko(i?Math.max(0,yi.length-180):0)}function Ko(i){Ce=structuredClone(jh);for(let e=0;e<i;e++)oa(Ce,yi[e]);ne("callout").textContent="",_l=0,Ne&&_g(Ce.events),qn.resetEffects(),qn.draw(Ce,0,null),vl(),Go=0,ne("seek").value=i}function md(i){Zn=!0,ne("play").textContent="\u7EE7\u7EED",Ko(Math.max(0,Math.min(Ce.tick+i,yi.length)))}ne("frameBack").onclick=()=>md(-1);ne("frameNext").onclick=()=>md(1);ne("seek").oninput=i=>{Zn=!0,ne("play").textContent="\u7EE7\u7EED",Ko(+i.target.value)};ne("leave").onclick=()=>{dn=!1,Ko(yi.length),pd()};ne("play").onclick=()=>{Ce.result&&(Ko(0),Zn=!0),Zn=!Zn,ne("play").textContent=Zn?"\u7EE7\u7EED":"\u6682\u505C"};ne("rate").onclick=()=>{er=er===2?.5:er*2,ne("rate").textContent=er+"\xD7"};window.addEventListener("keydown",i=>{if(At==="home"&&Et.keyboard()&&!i.repeat&&!i.metaKey&&!i.altKey&&!i.ctrlKey&&!document.querySelector("dialog[open]")&&i.target?.tagName!=="SELECT"){let e=Number(i.code.match(/^Digit([1-6])$/)?.[1]);if(e){kr(".card")[e-1].click(),ne("start").focus();return}if(i.code==="Enter"&&i.target===document.body){i.preventDefault(),ne("start").click();return}}if(!(i.repeat||ne("book").open||i.target===Li&&i.code!=="Escape")){if(Ne&&At==="replay"&&["ArrowRight","ArrowLeft"].includes(i.code)){i.preventDefault(),md(i.code==="ArrowRight"?1:-1);return}i.code==="Escape"&&["ready","fight"].includes(At)&&(i.preventDefault(),Or()),i.code==="KeyR"&&Ie==="training"&&At==="fight"&&Qi(),i.code==="KeyT"&&At==="fight"&&Ie==="training"&&xg()}});addEventListener("blur",()=>{Et.clear(),At==="fight"&&Ie!=="watch"&&Or()});document.addEventListener("visibilitychange",()=>{document.hidden&&Or()});function xg(){ys=!ys,ne("dummy").ariaPressed=String(ys),xn(ys?Ne?"\u6728\u6869 \xB7 "+ze(Ce.actors[1],$h()).name:"\u6728\u6869\u5F00\u59CB\u6295\u63B7":"\u6728\u6869\u505C\u6B62\u653B\u51FB")}ne("dummy").onclick=xg;ne("pace").onclick=()=>{Ho=Ho===1?.5:Ho===.5?.25:1,ne("pace").textContent=Ho+"\xD7"};ne("reset").onclick=()=>Qi();Li.onchange=()=>Li.blur();var Ur=[{},{}];function _g(i){let e=i.find(s=>["parry","vault","block","evade","drop","interrupt","backstab","slam","pierce","through","feint"].includes(s.type));if(e){let s={parry:"\u67B6\u53CD\u6210\u529F",vault:"\u817E\u7A7A\u907F\u5F00",block:"\u6B63\u9762\u683C\u6321",evade:"\u95EA\u73B0\u907F\u5F00",drop:"\u51FB\u843D",interrupt:"\u84C4\u529B\u88AB\u6253\u65AD",backstab:"\u80CC\u523A\u547D\u4E2D",slam:"\u649E\u5899",pierce:"\u7A7F\u8FC7\u63A9\u4F53",through:"\u7A7F\u900F\u547D\u4E2D",feint:"\u64A4\u62DB\u8DC3\u5C04"}[e.type];xn(Dn()[e.seat]+"\u3000"+s);return}let t=i.find(s=>s.type==="miss"),n=i.find(s=>s.type==="hit"&&s.amount);n?xn(Dn()[n.seat]+"\u3000\u547D\u4E2D "+n.amount):t&&t.key==="slash"&&t.kind==="breaker"?xn("\u8DF3\u5288 \xB7 \u843D\u5728\u7A7A\u5730"):t&&xn(Dn()[t.seat]+"\u3000"+{cover:"\u63A9\u4F53\u963B\u6321",range:"\u76EE\u6807\u5728\u8303\u56F4\u5916",angle:"\u65B9\u5411\u504F\u79BB",flight:"\u98DE\u5F39\u843D\u7A7A"}[t.reason])}function X2(){if(dn&&Ce.result){Zn=!0,ne("play").textContent="\u91CD\u64AD";return}let i=dn?yi[Ce.tick]:fn.controllers.map((n,s)=>{if(n==="human")return Et.read(Ce,s);if(Ie==="training")return{angle:Math.atan2(Ce.actors[0].x-Ce.actors[1].x,Ce.actors[0].z-Ce.actors[1].z),fire:!Ne&&ys&&Ce.tick%55===0,[$h()]:Ne&&ys&&!Ce.actors[1].cd[$h()]};if(fn.levels)return Ur[s]=Jd(Ce,s,fn.levels[s],fn.styles[s],Ur[s]);let r=ed(fn.level);return Ce.tick%r===0&&(Ur[s]=Hm(Ce,s,fn.level,fn.styles[s])),Ur[s]});!dn&&!an&&Ie!=="training"&&yi.push(i),oa(Ce,i),Et.end(Ce),!dn&&!an&&Ne&&Ie==="solo"&&(vs=Hd(Ce)??vs);let e=Ce.events,t=Ie==="training"&&Ne?jd(Ce,e,Gt.value):"";if(Ie==="training"){if(Ne&&Ce.result)Ce=structuredClone(jh),qn.resetEffects();else if(Ce.result){for(let n of Ce.actors)n.hp=n.maxHp,delete n.comboUntil,delete n.heat,delete n.featherUntil;Ce.result=null,Ce.tick=0}Ce.actors[0].energy=100}Ne&&(Ie==="training"||dn)&&_g(e);for(let n of e){qn.burst(n,!yl);let s=Kt[n.kind]?.weapon;Ne?Km(n):Pr(n.type==="swing"?n.kind==="breaker"?"hammer":n.kind==="arcanist"?"lens":"cut":n.source==="blade"?"cut":n.type==="throw"&&s?s.shot:n.type),Ne&&n.type==="miss"&&!(n.key==="slash"&&n.kind==="breaker")&&n.seat===0&&["solo","trial"].includes(Ie)&&(n.key==="spell"||n.key==="slash"||n.reason==="cover")&&!e.some(r=>r.type==="evade")&&xn({cover:"\u88AB\u63A9\u4F53\u6321\u4F4F",range:"\u8DDD\u79BB\u4E0D\u591F",angle:"\u65B9\u5411\u504F\u4E86"}[n.reason]??"\u843D\u7A7A"),n.type==="echo"&&xn(Dn()[n.seat]+"\u3000\u8FFD\u51FB \xB7 \u9707\u94F8"),n.type==="break"&&n.source==="nest"&&xn(Dn()[n.seat]+"\u3000\u62C6\u9664\u7EB8\u5DE2"),n.type==="plume"&&xn("\u7EB8\u9E64\u7834\u5370 \xB7 \u8FFD\u52A0\u4F24\u5BB3"),n.type==="recall"&&xn(Dn()[n.seat]+"\u3000"+(Kt[n.kind].weapon?.recall??"\u56DE\u5203")),Ie==="training"&&n.seat===0&&n.type===N2[Gt.value]&&ld++,Ne&&["block","slam","backstab","pierce","feint","interrupt"].includes(n.type)&&xn(Dn()[n.seat]+"\u3000"+{interrupt:"\u6253\u65AD \xB7 \u5730\u9762\u84C4\u529B",block:Kn(Ce.actors[n.seat])?"\u683C\u6321\u6210\u529F \xB7 \u53EF\u76FE\u51B2":"\u683C\u6321\u6210\u529F",slam:"\u649E\u5899 \xB7 \u8FFD\u52A0 12",backstab:"\u80CC\u523A \xB7 \u8FFD\u52A0 21",pierce:"\u7A7F\u900F\u63A9\u4F53 \xB7 \u4F24\u5BB3\u8870\u51CF",feint:"\u64A4\u62DB \xB7 \u8DC3\u5C04"}[n.type]),Ne&&["drop","evade","vault","parry"].includes(n.type)&&xn(Dn()[n.seat]+"\u3000"+{drop:"\u51FB\u843D \xB7 \u7A7A\u4E2D\u62DB\u5F0F\u4E2D\u65AD",evade:"\u95EA\u907F",vault:"\u817E\u7A7A\u907F\u5F00",parry:"\u67B6\u53CD\u6210\u529F"}[n.type]),!Ne&&n.type==="parry"&&xn(Dn()[n.seat]+"\u3000\u5F39\u53CD \xB7 \u95EA\u6B65\u91CD\u7F6E"),!bs&&n.type==="ultimate"&&O2(n),n.type==="ultimate"&&xn(Dn()[n.seat]+"\u3000\u5965\u4E49 \xB7 "+Kt[n.kind].ult),n.type==="heal"&&n.amount&&xn(Dn()[n.seat]+"\u3000\u6062\u590D "+n.amount),yl||(n.type==="parry"&&(_s=Math.max(_s,.044)),n.type==="hit"&&n.amount&&(_s=Math.max(_s,n.source==="blade"?.036:n.amount>=18?.042:0)))}if(t&&(xn(t),qo=1.3),dn)ne("seek").value=Ce.tick,Ce.result&&(Zn=!0,ne("play").textContent="\u91CD\u64AD");else if(an&&(Ce.result||Ce.tick>=an.until))H2();else if(Ce.result){let n=Ce.result.winner;n!==null&&Kh[n]++,es("outro"),Qs=1.1,$o(Ce.result.reason==="ko"?"\u51B3\u3000\u80DC":"\u65F6\u3000\u5C3D")}}function Qm(){return dn?er:an||Ms?tr:Ie==="training"?Ho:1}function yg(i){let e=Math.max(0,Math.min(.18,(i-sd)/1e3));if(sd=i,At==="ready")Qs-=e,Qs<=0?(At="fight",Go=0,$o(""),Pr("start"),xn(Ie==="training"?Ne?rg(Jo[Gt.value]?.[3]??"T \u5207\u6362\u6728\u6869\u91CD\u62DB \xB7 R \u91CD\u5F00"):"T \u952E\u5207\u6362\u6728\u6869\u6295\u63B7 \xB7 \u5965\u4E49\u65E0\u9650":["solo","trial"].includes(Ie)?Ne?_i?"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u70B9\u6309\u51FA\u62DB":og():"\u5DE6\u952E\u8FDC\u653B \xB7 \u53F3\u952E\u8FD1\u6218 \xB7 Shift \u5F39\u53CD \xB7 \u7A7A\u683C\u95EA\u6B65":"")):Qs<.55&&$o("\u5F00\u3000\u6218");else if(At==="fight"||At==="replay"&&!Zn){let t=Math.max(0,e-_s);if(_s=Math.max(0,_s-e),t>0)for(Go+=t*Qm();Go>=qt&&(At==="fight"||At==="replay"&&!Zn)&&_s<=0;)Go-=qt,X2();vl()}else At==="outro"&&(Qs-=e,vl(),Qs<=0&&pd());if(["fight","outro","ready","replay"].includes(At)){qo=Math.max(0,qo-e),_l>0&&(!dn||!Zn)&&(_l-=e)<=0&&(ne("callout").textContent="");let t=!yl&&(dn||Ie==="watch"||At==="outro");qn.draw(Ce,At==="replay"&&Zn?0:e*Qm(),Et.target(),t,V2(),Et.route(),Et.keyboard()&&!dn&&At==="fight"?Et.aim(Ce,0):null,fd())}requestAnimationFrame(yg)}Ne&&hi.has("control")&&Et.changeMovement(hi.get("control"),!1);Ni();requestAnimationFrame(yg);
